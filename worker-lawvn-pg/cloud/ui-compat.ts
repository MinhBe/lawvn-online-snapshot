import { createHash } from 'node:crypto'
import type { Actor, Ctx, Reply, Role } from '../phase2/contracts.ts'
import { handleLawCases, isLuatsu, luatsu, openCase, type LawCaseDeps } from './law-cases.ts'

type Fields = Record<string, unknown>
type Handler = (ctx: Ctx) => Reply | null | Promise<Reply | null>
type Citation = { title: string; provisionRef: string; sourceUrl: string }
export type UiCompatDeps = LawCaseDeps & {
  HttpError: new (status: number, message: string) => Error & {status: number}
  handleAuth: Handler
  handleCases: (ctx: Ctx) => Reply | null
  handleData: Handler
  handleReferenceLibrary: Handler
  permitCorpus: (actor: Actor, corpus: 'legal') => void
  validateWorkflow: (definition: unknown) => unknown
  isDemo: (actor: Actor | null) => boolean
  enterDemo?: (c: Ctx, role: Role) => string
  stream?: (work: () => Promise<void>) => Promise<void>
  commit?: () => Promise<void>
  modelStatus?: (db: Ctx['db']) => Promise<{configuredModels: string[]}>
  groundedAnswer: (c: Ctx, corpus: 'legal', question: string, thread: string, message: string) => Promise<{
    status: string; answer: string; citations: Citation[]
  }>
}

class CompatError extends Error {
  readonly status: number
  constructor(status: number, message: string) { super(message); this.status = status }
}
const bad = (status: number, message: string): never => { throw new CompatError(status, message) }
const record = (v: unknown): v is Fields => v !== null && typeof v === 'object' && !Array.isArray(v)
const text = (v: unknown) => typeof v === 'string' ? v : ''
const strings = (v: unknown) => Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : []
function required(v: unknown, label: string, max: number) {
  const s = text(v).trim()
  return s && typeof v === 'string' && v.length <= max ? s : bad(422, `Invalid ${label}`)
}
function object(v: unknown) { return record(v) ? v : bad(400, 'JSON object required') }
function fields(b: Fields, ...keys: string[]) {
  if (Object.keys(b).some(k => !keys.includes(k))) bad(400, 'Unexpected request field')
}
function id(v: unknown) {
  return typeof v === 'string' && /^[a-zA-Z0-9_-]{1,64}$/.test(v) ? v : bad(422, 'Invalid object ID')
}
function actor(c: Ctx, ...roles: Role[]) {
  const a = c.actor ?? bad(401, 'Authentication required')
  if (roles.length && !roles.includes(a.role)) bad(403, 'Permission denied')
  return a
}
const staff = ['lawyer', 'admin', 'soc', 'audit', 'dev'] as const
const roles: readonly Role[] = ['customer', ...staff]
const labels = { lawyer: 'Luật sư', admin: 'Quản lý', soc: 'SOC', audit: 'Kiểm thử', dev: 'Dữ liệu' }
const demoPermissions = Object.fromEntries('cases.read detections.read medic.read platform.read ai_autonomy.read ai_decisions.approve agents.read workflows.read integrations.read reports.read metrics.read'.split(' ').map(p => [p, true]))
const refId = /^ref-[a-f0-9]{48}$/

function json(body: unknown, status = 200, extra?: Record<string, string>) {
  return new Response(JSON.stringify(body), {status, headers: {'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra}})
}
const ctx = (c: Ctx, method: string, path: string, body: Fields = {}): Ctx => ({...c, method, path, body, query: new URLSearchParams()})
function checked(reply: Reply | null) {
  const r = reply ?? bad(503, 'Product capability unavailable')
  if (r.status >= 400) bad(r.status, r.status >= 500 ? 'Product service unavailable' : text(record(r.body) ? r.body.detail : undefined) || 'Product request refused')
  return r
}
const call = async (h: Handler, c: Ctx) => checked(await h(c))
const row = async (h: Handler, c: Ctx) => object((await call(h, c)).body)
const items = async (h: Handler, c: Ctx) => ((await row(h, c)).items as Fields[])
const sessionId = (cookie: string) => {
  const token = /(?:^|;\s*)lawvn_phase2=([a-f0-9]{64})(?:;|$)/.exec(cookie)?.[1] ?? bad(401, 'No valid demo session')
  return createHash('sha256').update('lawvn:18801:public-session-id:').update(token).digest('hex')
}
function failure(e: unknown, d: UiCompatDeps) {
  return e instanceof CompatError || e instanceof d.HttpError ? {status: e.status, detail: e.status >= 500 ? 'Product service unavailable' : e.message}
    : {status: 500, detail: 'Internal service error'}
}

function events(c: Ctx, d: UiCompatDeps, run: (emit: (event: string, data: Fields) => void) => Promise<void>) {
  const enc = new TextEncoder()
  let cancelled = false
  const stream = new ReadableStream<Uint8Array>({
    start(controller) {
      const emit = (event: string, data: Fields) => {
        if (!cancelled) controller.enqueue(enc.encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`))
      }
      // NOTE(2026-12-08): the Worker's own flush runs before this work ends, so nothing is shown until its writes are in PostgreSQL.
      const work = () => run(emit).catch(async e => { await d.commit?.(); throw e })
      void (d.stream ? d.stream(work) : work()).catch(e => emit('error', {message: failure(e, d).detail, request_id: c.requestId}))
        .finally(() => { if (!cancelled) controller.close() })
    },
    cancel() { cancelled = true },
  })
  return new Response(stream, {headers: {'content-type': 'text/event-stream; charset=utf-8', 'cache-control': 'no-store'}})
}

async function chat(c: Ctx, d: UiCompatDeps) {
  const b = c.body
  fields(b, 'message', 'thread_id', 'history', 'demo')
  const question = required(b.message, 'message', 1000)
  if (isLuatsu(question)) {
    actor(c)
    const thread = b.thread_id == null || b.thread_id === '' ? '' : id(b.thread_id)
    const answer = luatsu(c, d, question, thread)
    return events(c, d, async emit => { await d.commit?.(); emit('token', {text: answer}) })
  }
  d.permitCorpus(actor(c), 'legal')
  if (b.history !== undefined && (!Array.isArray(b.history) || b.history.some(m => !record(m) || !['user', 'assistant'].includes(text(m.role)) || typeof m.content !== 'string')) || b.demo !== undefined && typeof b.demo !== 'boolean') bad(422, 'Invalid chat body')
  let thread = b.thread_id == null || b.thread_id === '' ? '' : id(b.thread_id)
  const conv = '/api/v2/conversations'
  let message: string
  try {
    if (!thread) thread = id((await row(d.handleCases, ctx(c, 'POST', conv, {title: question.slice(0, 200)}))).id)
    message = id((await row(d.handleCases, ctx(c, 'POST', `${conv}/${thread}/messages`, {content: question}))).id)
  } catch (e) {
    if (failure(e, d).status < 500) throw e
    return events(c, d, async () => { throw e })
  }
  return events(c, d, async emit => {
    emit('start', {thread_id: thread})
    emit('step', {label: 'Đang tra cứu văn bản'})
    const result = await d.groundedAnswer(c, 'legal', question, thread, message)
    await d.commit?.()
    if (result.status !== 'answered' && result.status !== 'insufficient') bad(502, 'Grounded response unavailable')
    if (!result.answer || result.status === 'answered' && !result.citations.length) bad(502, 'Grounded response unavailable')
    const answer = result.status === 'insufficient' && !result.answer.includes('Không đủ căn cứ') ? `Không đủ căn cứ. ${result.answer}` : result.answer
    emit('token', {text: answer})
    if (result.citations.length) emit('section', {citations: result.citations.map(c => ({...c, display: [c.title, c.provisionRef, c.sourceUrl].filter(Boolean).join(' · ')}))})
  })
}

const asContent = (v: unknown): Fields => {
  const s = text(v)
  if (s.trimStart().startsWith('{')) {
    try { const parsed: unknown = JSON.parse(s); if (record(parsed)) return parsed } catch { return {text: s} }
  }
  return {text: s}
}
const writeContent = (v: unknown) => JSON.stringify(object(v))
const defaultContent = (kind: string, name: string) => kind !== 'workflows' ? {text: ''} : {
  goal: name, steps: [{id: 'step-1', name: 'Kiểm tra đầu vào', agent: '', dependsOn: [], skills: [], prompts: [], model: '', mcp: [], tools: [], permissions: 'read-only'}],
  references: [], stop: 'Dừng khi đủ bằng chứng hoặc vượt giới hạn', approval: 'policy', output: 'JSON có bằng chứng', maxSteps: 20,
}
function decodeResource(r: Fields, history: Fields[], parent?: Fields) {
  const lineage = record(r.lineage) ? r.lineage : null
  return {ID: r.id, Kind: r.kind, Scope: r.scope, Name: r.name, Description: r.description, Source: r.sourceType,
    ParentID: parent?.id ?? '', ParentVersion: parent?.version ?? 0, ReferenceLineage: lineage,
    Version: r.version, Content: asContent(r.content), History: history.slice().reverse().map(v => ({Version: v.version, At: v.createdAt ?? r.createdAt ?? '', Name: v.name, Description: v.description, Content: asContent(v.content)}))}
}
function readResource(c: Ctx, d: UiCompatDeps, rid: string) {
  const base = refId.test(rid) ? '/api/v2/reference-library/' : '/api/v2/resources/'
  const handler = refId.test(rid) ? d.handleReferenceLibrary : d.handleData
  return { detail: () => row(handler, ctx(c, 'GET', base + rid)), history: () => items(handler, ctx(c, 'GET', `${base}${rid}/versions`)) }
}
const agentsFor = (c: Ctx, d: UiCompatDeps) => items(d.handleData, ctx(c, 'GET', '/api/v2/agent-profiles'))
async function workspaceState(c: Ctx, d: UiCompatDeps) {
  const [own, library, channels, agents, models] = await Promise.all([
    items(d.handleData, ctx(c, 'GET', '/api/v2/resources')),
    items(d.handleReferenceLibrary, ctx(c, 'GET', '/api/v2/reference-library')),
    items(d.handleData, ctx(c, 'GET', '/api/v2/intelligence/channels')),
    agentsFor(c, d),
    d.modelStatus?.(c.db),
  ])
  const Resources = []
  for (const r of [...own, ...library]) {
    if (r.kind === 'standards') continue
    const history = await readResource(c, d, id(r.id)).history()
    const current = history.find(v => v.version === r.version) ?? bad(409, 'Resource version changed; reload')
    Resources.push(decodeResource({...r, content: current.content}, history))
  }
  const Channels = channels.map(ch => ({ID: ch.id, Name: ch.name, Topic: ch.topic, Goal: '', Keywords: ch.keywords, URL: ch.url,
    Publisher: '', Method: '', Filter: '', Interval: ch.interval_minutes, AlertThreshold: 0, Enabled: ch.enabled === 1,
    Version: ch.version, NextAt: '', LastAt: '', History: [], AlertCondition: ch.alert_condition}))
  return json({data: {Resources, Channels, Briefs: [], Collections: [], Audit: [], Seq: 0},
    options: {agents: agents.map(a => ({id: a.id, name: a.name})), vigilAgents: [], models: (models?.configuredModels ?? []).map(id => ({id, name: id})),
      tools: [], mcp: [], standards: library.filter(r => r.kind === 'standards').map(r => ({id: r.id, name: r.name}))}, simulation: false, identity: 'phase2.5'})
}

async function workflowErrors(c: Ctx, d: UiCompatDeps, v: Fields) {
  if (v.format !== undefined) {
    try { d.validateWorkflow(v); return [] } catch (e) { if (e instanceof d.HttpError) return [e.message]; throw e }
  }
  const errors: string[] = []
  for (const key of ['goal', 'stop', 'approval', 'output']) if (!text(v[key]).trim()) errors.push(`Thiếu trường: ${key}`)
  if (!['policy', 'manual', 'always'].includes(text(v.approval))) errors.push('Chế độ phê duyệt không hợp lệ')
  if (!Array.isArray(v.steps) || !v.steps.length || v.steps.length > 64 || !v.steps.every(record)) return [...errors, 'Cần 1 đến 64 bước hợp lệ']
  if (typeof v.maxSteps !== 'number' || !Number.isInteger(v.maxSteps) || v.maxSteps < v.steps.length || v.maxSteps > 1000) errors.push('Giới hạn bước không hợp lệ')
  const agents = new Set((await agentsFor(c, d)).map(a => a.id))
  const steps = new Map<string, Fields>()
  const refs = new Set(strings(v.references))
  for (const step of v.steps) {
    const key = text(step.id)
    if (!key || steps.has(key)) errors.push(`ID bước thiếu hoặc trùng: ${key}`)
    steps.set(key, step)
    if (!text(step.name).trim()) errors.push(`Bước thiếu tên: ${key}`)
    if (!agents.has(text(step.agent))) errors.push(`Agent chưa được chọn hoặc không tồn tại: ${key}`)
    if (!['read-only', 'policy-gated'].includes(text(step.permissions))) errors.push(`Quyền công cụ không hợp lệ: ${key}`)
    for (const ref of [...strings(step.skills), ...strings(step.prompts)]) refs.add(ref)
  }
  const visiting = new Set<string>(), done = new Set<string>()
  function visit(key: string) {
    if (done.has(key)) return
    if (visiting.has(key)) { errors.push(`Phụ thuộc vòng tại ${key}`); return }
    const s = steps.get(key)
    if (!s) { errors.push(`Bước phụ thuộc không tồn tại: ${key}`); return }
    visiting.add(key)
    for (const dep of strings(s.dependsOn)) visit(dep)
    visiting.delete(key); done.add(key)
  }
  for (const key of steps.keys()) visit(key)
  if (errors.length) return errors
  const versions = new Map<string, Fields[]>()
  for (const ref of refs) {
    const m = /^([a-zA-Z0-9_-]{1,64})@([1-9]\d*)$/.exec(ref)
    if (!m) { errors.push(`Tham chiếu thiếu phiên bản: ${ref}`); continue }
    try {
      let history = versions.get(m[1])
      if (!history) { history = await readResource(c, d, m[1]).history(); versions.set(m[1], history) }
      if (history.some(v => v.version === Number(m[2]))) continue
    } catch (e) { if (failure(e, d).status !== 404) throw e }
    errors.push(`Tham chiếu không tồn tại: ${ref}`)
  }
  return errors
}

async function resource(c: Ctx, d: UiCompatDeps) {
  const b = c.body, base = '/api/v2/resources'
  fields(b, 'operation', 'kind', 'id', 'name', 'description', 'content', 'version', 'restoreVersion')
  if (b.operation === 'validate') return json({errors: await workflowErrors(c, d, object(b.content)), simulation: true})
  if (b.operation === 'create' || b.operation === 'clone') {
    const rid = b.operation === 'clone' ? id(b.id) : ''
    const parent = rid ? await readResource(c, d, rid).detail() : undefined
    const kind = text(parent?.kind ?? b.kind)
    const name = required(b.name ?? (parent ? `${text(parent.name).slice(0, 145)} - bản cá nhân` : undefined), 'resource name', 160)
    const description = parent?.description ?? b.description
    const body = {kind, name, description, ...(parent ? {sourceResourceId: rid} : {content: writeContent(b.content === undefined ? defaultContent(kind, name) : b.content)})}
    const h = refId.test(rid) ? d.handleReferenceLibrary : d.handleData
    const r = await row(h, ctx(c, 'POST', base, body))
    return json(decodeResource(r, await readResource(c, d, id(r.id)).history(), parent), 201)
  }
  if (b.operation !== 'save' && b.operation !== 'restore') bad(400, 'Unknown resource operation')
  const rid = id(b.id), readers = readResource(c, d, rid), old = await readers.detail()
  if (old.scope !== 'custom') bad(403, 'Mẫu thư viện chỉ đọc; hãy sao chép sang Tùy chỉnh')
  if (b.version !== old.version) bad(409, 'Phiên bản đã thay đổi; tải lại trước khi lưu')
  let r: Fields
  if (b.operation === 'save') {
    const content = object(b.content)
    if (old.kind === 'workflows') {
      const errors = await workflowErrors(c, d, content)
      if (errors.length) return json({detail: 'Quy trình chưa hợp lệ', errors}, 422)
    }
    r = await row(d.handleData, ctx(c, 'PATCH', `${base}/${rid}`, {expectedVersion: b.version, name: required(b.name, 'resource name', 160), description: b.description, content: writeContent(content)}))
  } else {
    r = await row(d.handleData, ctx(c, 'POST', `${base}/${rid}/restore`, {expectedVersion: b.version, version: b.restoreVersion}))
  }
  return json(decodeResource(r, await readers.history()))
}

export async function handleUiCompat(c: Ctx, d: UiCompatDeps): Promise<Response | null> {
  const p = c.path.startsWith('/workspace/api/') ? c.path.slice('/workspace'.length) : c.path
  const m = c.method
  const lawcase = /^\/api\/(?:lawcases(?:\/[^/]+)?|v2\/cases\/[^/]+\/accept)$/.test(p)
  const escalation = /^\/api\/escalations\/([a-zA-Z0-9_-]{1,64})$/.exec(p)
  const auth = p === '/api/auth/me' && m === 'GET' || (p === '/api/auth/refresh' || p === '/api/auth/logout') && m === 'POST'
  if (!auth && !escalation && !lawcase && !['/api/demo/session', '/api/chat', '/api/escalate', '/api/review/cases', '/api/workspace/state', '/api/workspace/resource'].includes(p)) return null
  if (p === '/api/chat' && m !== 'POST') return null
  try {
    c = {...c, path: p, body: object(c.body)}
    const b = c.body
    if (lawcase) {
      const r = await handleLawCases(c, d)
      return r && json(r.body, r.status, r.headers)
    }
    if (p === '/api/chat') {
      if (Object.hasOwn(b, 'corpus') || Object.hasOwn(b, 'question')) {
        if (['message', 'thread_id', 'history', 'demo'].some(k => Object.hasOwn(b, k))) bad(400, 'Mixed chat contracts')
        return null
      }
      return await chat(c, d)
    }
    if (p === '/api/demo/session') {
      if (!d.enterDemo) return json({detail: 'Demo role selection disabled'}, 410)
      if (m === 'GET') {
        if (!c.actor || !d.isDemo(c.actor)) bad(401, 'No valid demo session')
        return json({role: c.actor!.role, mode: 'local-simulation', session_id: sessionId(c.cookie)})
      }
      if (m !== 'POST') bad(405, 'Method not allowed')
      if (c.actor && !d.isDemo(c.actor)) bad(403, 'A private session cannot enter the public demo')
      fields(b, 'role')
      const role = b.role as Role
      if (!roles.includes(role)) bad(400, 'Unknown demo role')
      const cookie = d.enterDemo(c, role)
      return json({role, mode: 'local-simulation', session_id: sessionId(cookie)}, 200, {'set-cookie': cookie})
    }
    if (auth) {
      if (!c.actor || c.actor.role === 'customer') bad(p.endsWith('/logout') ? 403 : 401, 'Valid staff session required')
      const a = actor(c, ...staff), demo = d.isDemo(a)
      const r = await call(d.handleAuth, c)
      if (p !== '/api/auth/me') return json({success: true, simulation: demo}, r.status, r.headers)
      if (!demo) return json({...object(r.body), simulation: false}, r.status, r.headers)
      return json({user_id: `${sessionId(c.cookie)}-${a.role}`, username: `demo-${a.role}`, email: 'demo@localhost', full_name: `${labels[a.role as keyof typeof labels]} (Demo)`, role_id: `role-demo-${a.role}`, is_active: true, is_verified: true, mfa_enabled: false, last_login: null, login_count: 1, permissions: demoPermissions, simulation: true})
    }
    if (p === '/api/escalate' && m === 'POST') {
      actor(c, 'customer'); fields(b, 'question', 'thread_id')
      const question = required(b.question, 'question', 1000), thread = id(b.thread_id)
      const messages = await items(d.handleCases, ctx(c, 'GET', `/api/v2/conversations/${thread}/messages`))
      if (!messages.some(m => m.sourceType === 'human-created' && m.authorId === c.actor!.userId && m.content === question)) bad(422, 'Question is not an owned turn of this conversation')
      const r = openCase(c, d, question)
      return json({id: r.id}, 201)
    }
    if (p === '/api/review/cases' && m === 'GET') {
      actor(c, 'admin', 'lawyer')
      if (c.query.get('status') !== 'pending') bad(422, 'Only pending review is supported')
      const {cases} = await row(d.handleCases, ctx(c, 'GET', '/api/v2/inbox'))
      return json((cases as Fields[]).filter(r => r.status === 'pending' && r.recipientRole === 'lawyer' && r.originalSenderId === null && r.parentId === null)
        .map(r => ({id: r.id, question: r.content ?? r.title, source: 'user', created_at: r.createdAt})))
    }
    if (escalation && m === 'PATCH') {
      actor(c, 'lawyer'); fields(b, 'status', 'reply')
      if (b.status === 'denied') bad(409, 'Phase 2.5 has no customer-case denial transition')
      if (b.status !== 'approved') bad(422, 'Invalid escalation status')
      const content = required(b.reply, 'reply', 20000), path = `/api/v2/cases/${escalation[1]}/guest`
      const guest = (method: string, route: string, body?: Fields) => object(checked(d.handleCases(ctx(c, method, route, body))).body)
      const prior = guest('GET', path).items as Fields[]
      if (prior.some(r => r.status === 'delivered-in-app')) bad(409, 'A reply has already been delivered')
      const draft = prior.find(r => r.status === 'draft' && r.content === content) ?? guest('POST', path, {content})
      guest('POST', `${path}/${id(draft.id)}/send`, {content, confirmed: true})
      return json({id: escalation[1], status: 'approved'})
    }
    if (p === '/api/workspace/state' && m === 'GET') { actor(c, ...staff); return await workspaceState(c, d) }
    if (p === '/api/workspace/resource' && m === 'POST') { actor(c, ...staff); return await resource(c, d) }
    return json({detail: 'Method not allowed'}, 405)
  } catch (e) {
    const {status, detail} = failure(e, d)
    return json({detail, request_id: c.requestId}, status)
  }
}
