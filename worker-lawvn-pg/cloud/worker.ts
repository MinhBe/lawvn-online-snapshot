import {DurableObject} from 'cloudflare:workers'
import {randomUUID, createHash, timingSafeEqual} from 'node:crypto'
import type {DatabaseSync} from 'node:sqlite'
import {HttpError, type Ctx, type Reply} from '../phase2/contracts.ts'
import {migrateAuth, authenticate, handleAuth, provisionLocalAdmin} from '../phase2/auth.ts'
// @ts-ignore bundled as text
import onboardingScript from './onboarding.client.js'
import {allRoles, demoLawyers, enter, isDemo, parseRole} from './demo-roles.ts'
import {migrateCases, handleCases} from '../phase2/cases.ts'
import {migrateData, handleData} from '../phase2/data.ts'
import {migrateIntegration, handleIntegration} from '../phase2/integration.ts'
import {migrateGovernance, handleGovernance} from '../phase2/governance.ts'
import {migrateCaseScope, handleNotifications} from '../phase2/case-scope.ts'
import {guideAsset} from '../phase2/guide.ts'
import {migrateAttachments, handleAttachments} from '../phase2/attachments.ts'
import {migrateBindings, handleBindings} from '../phase2/workflow.ts'
import {migratePublicCorpus, publicCounts, normalize, permitCorpus} from '../phase2/public-corpus.ts'
import {migrateDense, denseReady, runtimeConfig, embedPending} from './overrides/runtime-ml.ts'
import {migrateModelRuntime, handleModelRuntime, modelStatus, groundedAnswer} from './overrides/runtime-model.ts'
import {migrateConnectors, handleRuntimeConnectors, connectorStatus} from '../phase2/runtime-connectors.ts'
import {migrateReferenceLibrary, handleReferenceLibrary} from '../phase2/reference-library.ts'
import {migrateParityGraph, handleParityGraph} from '../phase2/parity-graph.ts'
import {migrateParityFeatures, handleParityFeatures} from '../phase2/parity-features.ts'
import {migrateCloudCTI, createCloudCTI} from '../phase2/cloud-cti.ts'
import {CloudDatabase} from './do-sqlite.ts'
import {PgStore} from './pg-store.ts'
import {validateWorkflow} from '../phase2/workflow.ts'
import {handleUiCompat} from './ui-compat.ts'
import {handleUi18801, type UiEnv} from './ui-18801.ts'

interface Env extends UiEnv {
 DB_BACKEND?: 'sqlite' | 'postgres'
 HYPERDRIVE?: {connectionString: string}
 DEMO_ROLE_SELECT?: string
 ASSETS: Fetcher
 PRODUCT: DurableObjectNamespace<LawvnProduct>
 SETUP_TOKEN?: string
}
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self' blob: data:; frame-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"
const MAX_BODY = 1024 * 1024
const MIGRATIONS = [['auth-r1', migrateAuth], ['cases-r1', migrateCases], ['data-r1', migrateData], ['integration-r1', migrateIntegration], ['governance-r1', migrateGovernance], ['case-scope-r2', migrateCaseScope], ['attachments-r1', migrateAttachments], ['bindings-r1', migrateBindings], ['public-corpus-r1', migratePublicCorpus], ['dense-cloud-r1', migrateDense], ['model-runtime-r1', migrateModelRuntime], ['connectors-r1', migrateConnectors], ['reference-library-r1', migrateReferenceLibrary], ['parity-graph-r1', migrateParityGraph], ['parity-features-r1', migrateParityFeatures], ['cloud-cti-link-r1', migrateCloudCTI]] as const

function json(status: number, body: unknown, headers: Record<string, string> = {}) {
 return new Response(JSON.stringify(body), {status, headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers}})
}
const send = (r: Reply) => json(r.status, r.body, r.headers)
const redirect = (to: string) => new Response(null, {status: 303, headers: {location: to, 'cache-control': 'no-store'}})
function harden(r: Response, requestId: string) {
 const out = new Response(r.body, r)
 out.headers.set('x-request-id', requestId)
 out.headers.set('x-content-type-options', 'nosniff')
 out.headers.set('referrer-policy', 'no-referrer')
 out.headers.set('x-frame-options', 'DENY')
 out.headers.set('content-security-policy', CSP)
 out.headers.set('strict-transport-security', 'max-age=31536000')
 const cookies = out.headers.getSetCookie()
 out.headers.delete('set-cookie')
 for (const c of cookies) out.headers.append('set-cookie', /;\s*secure/i.test(c) ? c : c + '; Secure')
 return out
}
function failure(e: unknown, requestId: string) {
 if (e instanceof HttpError) return json(e.status, {detail: e.message, request_id: requestId})
 console.error('Request failed', requestId, e instanceof Error ? e.name : 'unknown')
 return json(500, {detail: 'Internal service error', request_id: requestId})
}
function cleanPath(req: Request) {
 const url = new URL(req.url)
 let p: string
 try { p = decodeURIComponent(url.pathname) } catch { throw new HttpError(400, 'Invalid URL encoding') }
 if (p.startsWith('//') || p.includes('\\') || p.includes('\0') || p.includes(':') || p.split('/').some(x => x === '.' || x === '..')) throw new HttpError(400, 'Invalid path')
 return {url, p}
}
async function asset(env: Env, req: Request, file: string, cache: string) {
 const r = await env.ASSETS.fetch(new Request(new URL('/' + file, req.url), {method: req.method}))
 if (!r.ok) throw new HttpError(404, 'Asset unavailable')
 const out = new Response(r.body, r)
 out.headers.set('cache-control', cache)
 return out
}
function requireSetupGrant(req: Request, env: Env) {
 const want = env.SETUP_TOKEN || '', got = req.headers.get('x-setup-token') || ''
 const hash = (s: string) => createHash('sha256').update(s).digest()
 if (want.length < 32 || !timingSafeEqual(hash(want), hash(got))) throw new HttpError(403, 'Private service grant not configured')
}
async function readBody(req: Request): Promise<Record<string, unknown>> {
 if (req.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase() !== 'application/json') throw new HttpError(415, 'JSON required')
 if (Number(req.headers.get('content-length') || 0) > MAX_BODY) throw new HttpError(413, 'Request too large')
 const parts: Uint8Array[] = []
 let total = 0
 if (req.body) for await (const part of req.body as unknown as AsyncIterable<Uint8Array>) {
  total += part.length
  if (total > MAX_BODY) throw new HttpError(413, 'Request too large')
  parts.push(part)
 }
 if (!total) return {}
 let v: unknown
 try { v = JSON.parse(Buffer.concat(parts).toString('utf8')) } catch { throw new HttpError(400, 'Malformed JSON') }
 if (!v || Array.isArray(v) || typeof v !== 'object') throw new HttpError(400, 'Object required')
 for (const k of Object.keys(v)) if (k === '__proto__' || k === 'constructor' || k === 'prototype') throw new HttpError(400, 'Invalid property')
 return v as Record<string, unknown>
}

export class LawvnProduct extends DurableObject<Env> {
 private db: DatabaseSync
 private cti = createCloudCTI(undefined)
 private pgStore?: PgStore
 private pgReady?: Promise<void>
 private pgRequests = 0
 constructor(ctx: DurableObjectState, env: Env) {
  super(ctx, env)
  const db = new CloudDatabase(ctx.storage)
  this.db = db as unknown as DatabaseSync
  db.exec('CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL)')
  for (const [name, fn] of MIGRATIONS) {
   if (db.prepare('SELECT name FROM schema_migrations WHERE name=?').get(name)) continue
   db.transaction(() => {
    fn(this.db)
    db.prepare('INSERT INTO schema_migrations(name,applied_at) VALUES(?,?)').run(name, new Date().toISOString())
   })
  }
  if (env.DB_BACKEND === 'postgres') this.pgStore = new PgStore(db, {connectionString: env.HYPERDRIVE?.connectionString, normalize})
 }
 async fetch(req: Request): Promise<Response> {
  const requestId = randomUUID()
  if (!this.pgStore) { try { return harden(await this.route(req, requestId), requestId) } catch (e) { return harden(failure(e, requestId), requestId) } }
  const health = (() => { try { return ['GET', 'HEAD'].includes(req.method) && cleanPath(req).p === '/healthz' } catch { return false } })()
  let response: Response
  this.pgRequests++
  try {
   await this.armPgRetry()
   await this.initializePg()
   await this.pgStore.flush()
   if (health) await this.pgStore.probe()
   try { response = await this.route(req, requestId) } catch (e) { response = failure(e, requestId) }
   await this.pgStore.flush()
  } catch { response = json(503, {detail: 'Database unavailable', request_id: requestId, ...(health ? {status: 'degraded', ...this.pgHealth(false)} : {})}) }
  finally { this.pgRequests-- }
  return harden(response, requestId)
 }
 private async armPgRetry() {
  const storage = this.ctx.storage
  if (await storage.getAlarm() === null) await storage.setAlarm(Date.now() + 10_000)
 }
 private initializePg() {
  return this.pgReady ??= this.pgStore!.hydrate().catch(error => { this.pgReady = undefined; throw error })
 }
 async alarm() {
  if (!this.pgStore) return
  try { await this.initializePg(); await this.pgStore.flush() }
  catch { await this.armPgRetry(); return }
  if (this.pgRequests) await this.armPgRetry()
 }
 private pgHealth(connected: boolean) {
  return {database: 'postgres', database_scope: 'neon-postgresql', cloud_database: connected ? 'connected' : 'disconnected', postgres: connected ? 'connected' : 'unavailable', ...this.pgStore!.status()}
 }
 private async route(req: Request, requestId: string): Promise<Response> {
  const db = this.db
  const {url, p: raw} = cleanPath(req)
  let p = raw
  const method = req.method, read = method === 'GET' || method === 'HEAD', origin = url.origin
  if (p.startsWith('/internal/setup/') && method === 'POST') return this.setup(req, p.slice('/internal/setup/'.length))
  if (!read && !['POST', 'PATCH', 'PUT', 'DELETE'].includes(method)) throw new HttpError(405, 'Method not allowed')
  if (!read && ![origin, ...(this.env.PUBLIC_ORIGINS || '').split(',').filter(Boolean)].includes(req.headers.get('origin') || '')) throw new HttpError(403, 'Same-origin request required')
  if (p === '/healthz' && read) {
   const rag = (cp: 'legal' | 'security') => denseReady(db, cp) ? (this.pgStore ? 'hybrid-fts5-pgvector-bge-m3' : 'hybrid-fts5-bge-m3') : publicCounts(db, cp).chunks ? 'fts5' : 'empty'
   return json(200, {status: 'ok', release: 'LAWVN-phase25-cloud', mode: 'cloud', ...(this.pgStore ? this.pgHealth(true) : {database: 'sqlite', database_scope: 'cloudflare-durable-object', cloud_database: 'connected', postgres: 'not-used'}), model: runtimeConfig ? (await modelStatus(db)).status : 'disconnected', legal_rag: rag('legal'), security_rag: rag('security'), soc: connectorStatus(db).soc, audit_runtime: connectorStatus(db).audit, fixture_fallback: false})
  }
  const cookie = req.headers.get('cookie') || ''
  const actor = authenticate(db, cookie)
  if (p.startsWith('/workspace/api/')) p = p.slice('/workspace'.length)
  if (p.startsWith('/api/') || p.startsWith('/internal/')) {
   if (p === '/api/demo/session' && this.env.UI_VARIANT !== '18801') return json(410, {detail: 'Unrestricted persona switching removed'})
   if (p.startsWith('/internal/')) throw new HttpError(403, 'Private service grant not configured')
   const body = read ? {} : await readBody(req)
   const current = read ? actor : authenticate(db, cookie)
   const c: Ctx = {db, method, path: p, query: url.searchParams, body, actor: current, cookie, origin, requestId, signal: req.signal}
   if (this.env.UI_VARIANT === '18801') {
    const compat = await handleUiCompat(c, {HttpError, handleAuth, handleCases, handleData, handleReferenceLibrary, groundedAnswer, permitCorpus, validateWorkflow, isDemo, demoLawyers, modelStatus,
     enterLawyer: this.env.DEMO_ROLE_SELECT === 'true' ? (c, id) => (db as unknown as CloudDatabase).transaction(() => enter(db, 'lawyer', c.cookie, id)) : undefined,
     commit: this.pgStore && (() => this.pgStore!.flush()),
     stream: async work => { this.pgRequests++; try { await work() } finally { this.pgRequests-- } },
     enterDemo: this.env.DEMO_ROLE_SELECT === 'true' ? (c, r) => (db as unknown as CloudDatabase).transaction(() => enter(db, r, c.cookie)) : undefined})
    if (compat) return compat
   }
   if (this.env.DEMO_ROLE_SELECT === 'true' && current && isDemo(current) && p === '/api/auth/role' && method === 'POST') {
    const next = parseRole(body.role)
    const set = (db as unknown as CloudDatabase).transaction(() => enter(db, next, cookie))
    return json(200, {role: next, roles: allRoles()}, {'set-cookie': set})
   }
   const auth = await handleAuth(c)
   if (auth && this.env.DEMO_ROLE_SELECT === 'true' && isDemo(current) && p === '/api/auth/session' && auth.status === 200) return send({...auth, body: {...auth.body as object, roles: allRoles()}})
   if (auth) return send(auth)
   if (!current) throw new HttpError(401, 'Authentication required')
   for (const h of [this.cti, handleReferenceLibrary, handleParityGraph, handleParityFeatures, handleModelRuntime, handleRuntimeConnectors, handleCases, handleData, handleGovernance, handleNotifications, handleAttachments, handleBindings, handleIntegration]) {
    const out = await h(c)
    if (out) return send(out)
   }
   return json(503, {status: 'disconnected', detail: 'This capability has no authorized runtime connection', request_id: requestId})
  }
  if (!read) throw new HttpError(405, 'Method not allowed')
  if (p === '/' || p === '/customer' || p === '/customer/') {
   // Only reached in role-select mode. Accounts from other tenants keep their normal pages.
   const page = () => asset(this.env, req, 'product/phase2.html', 'no-store')
   if (actor && (!isDemo(actor) || p !== '/')) return page()
   if (p !== '/') return redirect('/')
   const set = (db as unknown as CloudDatabase).transaction(() => enter(db, 'customer', cookie))
   const src = await page(), html = await src.text(), own = html.replace(/\/components\/phase2-ui\.js\?v=[0-9a-f]+/, '/components/onboarding.js')
   if (read && method === 'GET' && own === html) throw new HttpError(500, 'Onboarding entry not found in page')
   const out = new Response(method === 'HEAD' ? null : own, {headers: {'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store'}})
   out.headers.append('set-cookie', set)
   return out
  }
  if (p.startsWith('/workspace/')) {
   if (!actor || actor.role === 'customer') return redirect('/')
   if (p.includes('.')) throw new HttpError(404, 'Asset unavailable')
   return asset(this.env, req, 'product/phase2.html', 'no-store')
  }
  throw new HttpError(404, 'Not found')
 }
 // One-time operator setup. Closed unless SETUP_TOKEN exists; remove the secret after setup.
 private async setup(req: Request, op: string): Promise<Response> {
  requireSetupGrant(req, this.env)
  const b = await readBody(req), db = this.db
  if (op === 'provision') return json(201, {status: 'provisioned', user_id: provisionLocalAdmin(db, b as never)})
  if (op === 'embed') return json(200, await embedPending(db, 40))
  if (op === 'seed') {
   const cols: Record<string, number> = {public_corpus_imports: 8, public_corpus_documents: 10, public_corpus_chunks: 10, reference_library: 10, reference_library_versions: 6}
   const table = String(b.table), rows = b.rows as unknown[][]
   if (!Object.hasOwn(cols, table) || !Array.isArray(rows) || rows.some(r => !Array.isArray(r) || r.length !== cols[table])) throw new HttpError(422, 'Invalid seed batch')
   const inserted = (db as unknown as CloudDatabase).transaction(() => {
    let n = 0
    const ins = db.prepare('INSERT OR IGNORE INTO ' + table + ' VALUES(' + Array(cols[table]).fill('?').join(',') + ')')
    for (const r of rows) {
     if (Number(ins.run(...r as never[]).changes) !== 1) continue
     n++
     if (table === 'public_corpus_chunks') {
      const d = db.prepare('SELECT corpus,title,external_id FROM public_corpus_documents WHERE id=?').get(r[1] as string) as Record<string, string>
      if (createHash('sha256').update(String(r[5])).digest('hex') !== r[6]) throw new HttpError(422, 'Chunk checksum mismatch')
      db.prepare('INSERT INTO ' + (d.corpus === 'legal' ? 'public_legal_fts' : 'public_security_fts') + '(chunk_id,title,content,reference) VALUES(?,?,?,?)').run(r[0] as string, normalize(d.title), normalize(String(r[5])), normalize(r[4] + ' ' + d.external_id))
     }
    }
    return n
   })
   return json(200, {table, received: rows.length, inserted})
  }
  throw new HttpError(404, 'Not found')
 }
}

export default {
 async fetch(req: Request, env: Env): Promise<Response> {
  const requestId = randomUUID()
  try {
   const {url, p} = cleanPath(req)
   const read = req.method === 'GET' || req.method === 'HEAD'
   if (url.protocol === 'http:' && !['localhost', '127.0.0.1'].includes(url.hostname)) { url.protocol = 'https:'; return harden(redirect(url.href), requestId) }
   if (env.UI_VARIANT === '18801' && !p.startsWith('/internal/')) return await handleUi18801(req, env, p, r => env.PRODUCT.get(env.PRODUCT.idFromName('primary')).fetch(r))
   if (read) {
    if (env.DEMO_ROLE_SELECT !== 'true' && (p === '/' || p === '/customer' || p === '/customer/')) return harden(await asset(env, req, 'product/phase2.html', 'no-store'), requestId)
    if (p === '/components/onboarding.js' && env.DEMO_ROLE_SELECT === 'true') return harden(new Response(req.method === 'HEAD' ? null : onboardingScript as string, {headers: {'content-type': 'text/javascript; charset=utf-8', 'cache-control': 'no-store'}}), requestId)
    if (p.startsWith('/components/')) {
     if (!/^\/components\/(?:v55-[a-z-]+\.css|theme-tokens\.css|loading\.css|phase2\.css|phase2-ui\.js|graph-ui\.js|parity-ui\.css)$/.test(p)) throw new HttpError(404, 'Legacy asset disabled')
     return harden(await asset(env, req, 'product' + p, 'private, max-age=300'), requestId)
    }
    if (p === '/workspace') return harden(redirect('/workspace/'), requestId)
    if (p === '/hieu-he-thong') return harden(redirect('/hieu-he-thong/' + url.search), requestId)
    if (p.startsWith('/hieu-he-thong/')) {
     const name = guideAsset(p.slice('/hieu-he-thong/'.length))
     if (!name) throw new HttpError(404, 'Guide asset unavailable')
     return harden(await asset(env, req, 'explainer/hieu-he-thong/' + name, 'no-store'), requestId)
    }
   }
   if (p.startsWith('/internal/setup/')) {
    if (req.method !== 'POST') throw new HttpError(403, 'Private service grant not configured')
    requireSetupGrant(req, env)
   }
   return await env.PRODUCT.get(env.PRODUCT.idFromName('primary')).fetch(req)
  } catch (e) { return harden(failure(e, requestId), requestId) }
 }
} satisfies ExportedHandler<Env>
