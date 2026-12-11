import {Buffer} from 'node:buffer'
import {randomUUID} from 'node:crypto'

const TABLES = [
 'tenants', 'users', 'user_roles', 'sessions', 'login_attempts', 'auth_audit',
 'conversations', 'messages', 'cases', 'case_sequences', 'tasks', 'private_attachments',
 'case_attachment_grants', 'case_context_messages', 'case_context_scope', 'case_evidence',
 'guest_messages', 'notifications', 'business_events', 'outbox', 'automation_receipts',
 'assessments', 'investigations', 'cloud_cti_investigation_links', 'local_audit_receipts',
 'agent_allocations', 'agent_profiles', 'resources', 'resource_versions', 'agent_profile_bindings',
 'reference_library', 'reference_library_versions', 'resource_lineage', 'generated_forms',
 'personal_memory', 'governance_audit', 'data_audit', 'documents', 'model_attempts',
 'grounded_answers', 'contract_reviews', 'local_runtime_runs', 'local_runtime_events',
 'case_run_links', 'retrieval_traces', 'public_corpus_imports', 'public_corpus_documents',
 'public_corpus_chunks', 'public_chunk_embeddings', 'legal_watches', 'legal_watch_checks',
 'intelligence_channels', 'collector_receipts', 'soc_alerts',
] as const

type Value = string | number | bigint | Uint8Array | null
type Row = Record<string, unknown>
type Name = typeof TABLES[number]
type Table = {name: Name; columns: string[]; keys: string[]}
interface SQLite {
 exec(sql: string): void
 transaction<T>(work: () => T): T
 prepare(sql: string): {
  all(...params: Value[]): Row[]
  get(...params: Value[]): Row | undefined
  run(...params: Value[]): unknown
 }
}
export interface PgConnection {
 query(sql: string, params?: Value[]): Promise<{rows: Row[]}>
 end(): Promise<void>
}
type OpenPg = () => Promise<PgConnection>
type Options = {connectionString?: string; openPg?: OpenPg; normalize: (s: string) => string}
const PAGE = 16
const BATCH_BYTES = 1_048_576
const DIM = 1024
const quote = (id: string) => `"${id.replaceAll('"', '""')}"`
const names = (columns: string[]) => columns.map(quote).join(',')
const pgTable = (name: Name) => `lawvn_phase25.${quote(name)}`
const META = 'lawvn_phase25.store_meta'
const unavailable = () => new Error('PostgreSQL store unavailable')
class OwnerMismatch extends Error { constructor() { super('PostgreSQL owner mismatch') } }

// NOTE(2026-12-08): PostgreSQL text cannot contain NUL. Escape the marker too so SQLite text round-trips without collisions.
const textToPg = (v: Value) => typeof v === 'string' ? v.replace(/[\x00\x01]/g, c => c === '\x00' ? '\x01n' : '\x01s') : v
const textFromPg = (v: string) => v.replace(/\x01[ns]/g, c => c === '\x01n' ? '\x00' : '\x01')

export async function openPgClient(connectionString: string): Promise<PgConnection> {
 const {Client} = await import('pg')
 const client = new Client({connectionString, connectionTimeoutMillis: 5_000, query_timeout: 30_000})
 client.on('error', () => {})
 try { await client.connect(); return client }
 catch { try { await client.end() } catch {} throw unavailable() }
}

async function withPg<T>(open: OpenPg, work: (pg: PgConnection) => Promise<T>): Promise<T> {
 let pg: PgConnection | undefined
 try { pg = await open(); return await work(pg) }
 catch (e) { throw e instanceof OwnerMismatch ? e : unavailable() }
 finally { if (pg) try { await pg.end() } catch {} }
}

async function inPg<T>(pg: PgConnection, begin: string, work: () => Promise<T>): Promise<T> {
 await pg.query(begin)
 try {
  const result = await work()
  await pg.query('COMMIT')
  return result
 } catch (e) {
  try { await pg.query('ROLLBACK') } catch {}
  throw e
 }
}

function vectorToPg(b: Uint8Array) {
 if (b.byteLength !== DIM * 4) throw unavailable()
 const input = new DataView(b.buffer, b.byteOffset, b.byteLength)
 const wire = Buffer.allocUnsafe(4 + b.byteLength)
 wire.writeUInt16BE(DIM, 0)
 wire.writeUInt16BE(0, 2)
 for (let i = 0; i < DIM * 4; i += 4) wire.writeUInt32BE(input.getUint32(i, true), i + 4)
 return wire
}

function vectorFromPg(hex: string) {
 const wire = Buffer.from(hex, 'hex')
 if (wire.length !== DIM * 4 + 4 || wire.readUInt16BE(0) !== DIM || wire.readUInt16BE(2) !== 0) throw unavailable()
 const local = Buffer.allocUnsafe(DIM * 4)
 for (let i = 0; i < local.length; i += 4) local.writeUInt32LE(wire.readUInt32BE(i + 4), i)
 return local
}

function upsertSuffix(t: Table) {
 const nonkeys = t.columns.filter(col => !t.keys.includes(col))
 return `ON CONFLICT (${names(t.keys)}) DO ${nonkeys.length ? 'UPDATE SET ' + nonkeys.map(c => `${quote(c)}=excluded.${quote(c)}`).join(',') : 'NOTHING'}`
}

function byteSize(v: Value) {
 return 4 + (typeof v === 'string' ? Buffer.byteLength(v) : v instanceof Uint8Array ? v.byteLength : 24)
}

async function writeBatches(rows: Value[][], write: (rows: Value[][]) => Promise<unknown>) {
 let bytes = 0, from = 0
 for (let i = 0; i < rows.length; i++) {
  const n = rows[i].reduce((total, v) => total + byteSize(v), 0)
  if (i > from && bytes + n > BATCH_BYTES) { await write(rows.slice(from, i)); from = i; bytes = 0 }
  bytes += n
 }
 if (from < rows.length) await write(rows.slice(from))
}

export class PgStore {
 private readonly tables: Table[]
 private readonly openPg: OpenPg
 private readonly owner: string
 private queue: Promise<unknown> = Promise.resolve()

 private readonly db: SQLite
 private readonly options: Options

 constructor(db: SQLite, options: Options) {
  this.db = db
  this.options = options
  this.openPg = options.openPg ?? (() => options.connectionString ? openPgClient(options.connectionString) : Promise.reject(unavailable()))
  this.tables = TABLES.map(name => {
   const info = db.prepare(`PRAGMA table_info(${quote(name)})`).all() as {name: string; pk: number}[]
   const keys = info.filter(c => c.pk > 0).sort((a, b) => a.pk - b.pk).map(c => c.name)
   if (!keys.length) throw unavailable()
   return {name, columns: info.map(c => c.name), keys}
  })
  this.owner = db.transaction(() => {
   db.exec("CREATE TABLE IF NOT EXISTS pg_local (singleton INTEGER PRIMARY KEY CHECK(singleton=1), owner_id TEXT NOT NULL, mode TEXT NOT NULL, last_flush_at TEXT)")
   db.exec('CREATE TABLE IF NOT EXISTS pg_outbox (seq INTEGER PRIMARY KEY AUTOINCREMENT, table_name TEXT NOT NULL, key_json TEXT NOT NULL)')
   db.exec('CREATE INDEX IF NOT EXISTS pg_outbox_keys ON pg_outbox(table_name,key_json,seq)')
   db.prepare("INSERT INTO pg_local VALUES (1, ?, 'new', NULL) ON CONFLICT(singleton) DO NOTHING").run(randomUUID())
   for (const t of this.tables) this.capture(t)
   return this.local().owner_id
  })
 }

 private local() {
  return this.db.prepare('SELECT owner_id,mode,last_flush_at FROM pg_local WHERE singleton=1').get() as {owner_id: string; mode: 'new' | 'hydrating' | 'ready'; last_flush_at: string | null}
 }

 private capture(t: Table) {
  const key = (ref: string) => `json_array(${t.keys.map(k => `${ref}.${quote(k)}`).join(',')})`
  const enqueue = (ref: string) => `INSERT INTO pg_outbox(table_name,key_json) SELECT '${t.name}',${key(ref)}`
  const changed = t.keys.map(k => `OLD.${quote(k)} IS NOT NEW.${quote(k)}`).join(' OR ')
  for (const [event, statements] of [
   ['INSERT', enqueue('NEW')], ['DELETE', enqueue('OLD')],
   ['UPDATE', `${enqueue('OLD')} WHERE ${changed}; ${enqueue('NEW')}`],
  ]) this.db.exec(`CREATE TRIGGER IF NOT EXISTS ${quote(`pg_capture_${t.name}_${event}`)} AFTER ${event} ON ${quote(t.name)}
   WHEN (SELECT mode FROM pg_local WHERE singleton=1) <> 'hydrating' BEGIN ${statements}; END`)
 }

 private serial<T>(work: () => Promise<T>) {
  const result = this.queue.then(work)
  this.queue = result.catch(() => {})
  return result
 }

 private async hasPgRows(pg: PgConnection) {
  const checks = this.tables.map(t => `EXISTS(SELECT 1 FROM ${pgTable(t.name)})`).join(' OR ')
  return (await pg.query(`SELECT ${checks} AS present`)).rows[0].present === true
 }

 private async checkOwner(pg: PgConnection, claim = false, lock = true) {
  const sql = `SELECT owner_id FROM ${META} WHERE singleton=1${lock ? ' FOR UPDATE' : ''}`
  let found = (await pg.query(sql)).rows[0]
  if (!found && claim && !await this.hasPgRows(pg)) {
   await pg.query(`INSERT INTO ${META}(singleton,owner_id) VALUES(1,$1) ON CONFLICT(singleton) DO NOTHING`, [this.owner])
   found = (await pg.query(sql)).rows[0]
  }
  if (found?.owner_id !== this.owner) throw new OwnerMismatch()
 }

 probe() { return withPg(this.openPg, pg => this.checkOwner(pg, false, false)) }

 status() {
  const {n} = this.db.prepare('SELECT count(*) AS n FROM pg_outbox').get()!
  return {pendingOutbox: Number(n), lastFlushAt: this.local().last_flush_at}
 }

 private watermark() {
  return Number(this.db.prepare('SELECT coalesce(max(seq),0) AS n FROM pg_outbox').get()!.n)
 }

 hydrate() {
  return this.serial(() => withPg(this.openPg, async pg => {
   await inPg(pg, 'BEGIN', () => this.checkOwner(pg, true))
   await inPg(pg, 'BEGIN ISOLATION LEVEL REPEATABLE READ', async () => {
    await this.checkOwner(pg)
    const {mode} = this.local()
    const hasLocal = this.tables.some(t => this.db.prepare(`SELECT 1 FROM ${quote(t.name)} LIMIT 1`).get())
    if (mode === 'ready' && (hasLocal || this.watermark())) return
    const hasRemote = await this.hasPgRows(pg)
    if (mode === 'hydrating' || (!hasLocal && hasRemote)) {
     if (!hasRemote || this.watermark()) throw unavailable()
     this.db.transaction(() => {
      this.db.exec("UPDATE pg_local SET mode='hydrating' WHERE singleton=1")
      this.db.exec('DELETE FROM public_legal_fts')
      this.db.exec('DELETE FROM public_security_fts')
     })
     for (const t of this.tables) await this.load(pg, t)
    } else if (mode === 'new' && hasLocal) {
     if (hasRemote) throw unavailable()
     this.backfill()
    }
   })
   this.db.exec("UPDATE pg_local SET mode='ready' WHERE singleton=1 AND mode<>'ready'")
  }))
 }

 private backfill() {
  this.db.transaction(() => {
   for (const t of this.tables) this.db.exec(`INSERT INTO pg_outbox(table_name,key_json)
    SELECT '${t.name}',json_array(${names(t.keys)}) FROM ${quote(t.name)}
    WHERE json_array(${names(t.keys)}) NOT IN (SELECT key_json FROM pg_outbox WHERE table_name='${t.name}')`)
   this.db.exec("UPDATE pg_local SET mode='ready' WHERE singleton=1")
  })
 }

 private async *pages(pg: PgConnection, t: Table, projection: string) {
  let after: Value[] = []
  const keys = names(t.keys)
  for (;;) {
   const filter = after.length ? ` WHERE (${keys}) > (${after.map((_, i) => `$${i + 1}`).join(',')})` : ''
   const {rows} = await pg.query(`SELECT ${projection} FROM ${pgTable(t.name)}${filter} ORDER BY ${keys} LIMIT ${PAGE}`, after)
   if (!rows.length) return
   yield rows
   if (rows.length < PAGE) return
   after = t.keys.map(k => rows[rows.length - 1][k] as Value)
  }
 }

 private async load(pg: PgConnection, t: Table) {
  const projection = t.columns.map(c => t.name === 'public_chunk_embeddings' && c === 'vector'
   ? "encode(public.vector_send(vector),'hex') AS vector" : quote(c)).join(',')
  const put = this.db.prepare(`INSERT INTO ${quote(t.name)} (${names(t.columns)}) VALUES (${t.columns.map(() => '?').join(',')}) ${upsertSuffix(t)}`)
  for await (const rows of this.pages(pg, t, projection)) this.db.transaction(() => {
   for (const row of rows) {
    put.run(...t.columns.map(c => {
     const v = row[c] as Value
     if (t.name === 'cases' && c === 'parent_id') return null
     if (t.name === 'public_chunk_embeddings' && c === 'vector') return vectorFromPg(v as string)
     return typeof v === 'string' ? textFromPg(v) : v
    }))
    if (t.name === 'public_corpus_chunks') this.indexChunk(row)
   }
  })
  if (t.name === 'cases') {
   const link = this.db.prepare('UPDATE cases SET parent_id=? WHERE id=?')
   for await (const rows of this.pages(pg, t, 'id,parent_id')) this.db.transaction(() => {
    for (const row of rows) if (row.parent_id !== null) link.run(textFromPg(row.parent_id as string), textFromPg(row.id as string))
   })
  }
 }

 private indexChunk(row: Row) {
  const doc = this.db.prepare('SELECT corpus,title,external_id FROM public_corpus_documents WHERE id=?').get(textFromPg(row.document_id as string))!
  const index = doc.corpus === 'legal' ? 'public_legal_fts' : 'public_security_fts'
  const {normalize} = this.options
  this.db.prepare(`INSERT INTO ${index}(chunk_id,title,content,reference) VALUES(?,?,?,?)`)
   .run(textFromPg(row.id as string), normalize(doc.title as string), normalize(textFromPg(row.content as string)), normalize(`${textFromPg(row.provision_ref as string)} ${doc.external_id}`))
 }

 flush() {
  return this.serial(async () => {
   if (!this.watermark()) return
   await withPg(this.openPg, async pg => {
    for (;;) {
     const max = this.watermark()
     const changed = Symbol()
     try {
      await inPg(pg, 'BEGIN', async () => {
       await this.checkOwner(pg)
       for (let i = this.tables.length - 1; i >= 0; i--) await this.apply(pg, this.tables[i], max, true)
       for (const t of this.tables) await this.apply(pg, t, max, false)
       // NOTE(2026-12-08): Local readers are paged across awaits. A later SQLite write invalidates the snapshot before COMMIT.
       if (this.watermark() !== max) throw changed
      })
     } catch (e) { if (e === changed) continue; throw e }
     this.db.transaction(() => {
      this.db.prepare('DELETE FROM pg_outbox WHERE seq<=?').run(max)
      this.db.prepare('UPDATE pg_local SET last_flush_at=? WHERE singleton=1').run(new Date().toISOString())
     })
     return
    }
   })
  })
 }

 private async apply(pg: PgConnection, t: Table, max: number, deleting: boolean) {
  const read = this.db.prepare(`SELECT ${deleting ? '1' : names(t.columns)} FROM ${quote(t.name)} WHERE ${t.keys.map(k => `${quote(k)}=?`).join(' AND ')}`)
  const page = this.db.prepare('SELECT DISTINCT key_json FROM pg_outbox WHERE table_name=? AND seq<=? AND key_json>? ORDER BY key_json LIMIT ?')
  let after = ''
  for (;;) {
   const keys = page.all(t.name, max, after, PAGE) as {key_json: string}[]
   if (!keys.length) return
   const rows: Value[][] = []
   for (const {key_json} of keys) {
    const key = JSON.parse(key_json) as Value[]
    const row = read.get(...key)
    if (!row && deleting) rows.push(key.map(textToPg))
    if (row && !deleting) rows.push(t.columns.map(c => {
     const v = row[c] as Value
     if (v instanceof Uint8Array) return t.name === 'public_chunk_embeddings' && c === 'vector'
      ? vectorToPg(v) : Buffer.from(v.buffer, v.byteOffset, v.byteLength)
     return textToPg(v)
    }))
   }
   await writeBatches(rows, batch => {
    let pos = 0
    const columns = deleting ? t.keys : t.columns
    const values = batch.map(() => `(${columns.map(c => `$${++pos}${t.name === 'public_chunk_embeddings' && c === 'vector' ? '::public.vector' : ''}`).join(',')})`).join(',')
    const target = pgTable(t.name)
    return pg.query(deleting
     ? `DELETE FROM ${target} WHERE (${names(t.keys)}) IN (${values})`
     : `INSERT INTO ${target} (${names(t.columns)}) VALUES ${values} ${upsertSuffix(t)}`, batch.flat())
   })
   if (keys.length < PAGE) return
   after = keys[keys.length - 1].key_json
  }
 }
}
