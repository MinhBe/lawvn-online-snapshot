import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {resolve, sep} from 'node:path'
import {pathToFileURL} from 'node:url'
import {test} from 'node:test'

const url = process.env.TEST_PG_URL

test('write-through and recovery against disposable PostgreSQL with pgvector', {skip: !url && 'TEST_PG_URL is unset'}, async t => {
 const {DatabaseSync} = await import('node:sqlite')
 const {Client} = await import('pg')
 const {PgStore, openPgClient} = await import('../cloud/pg-store.ts')
 const {createPgVectorStore} = await import('../cloud/pg-vector.ts')
 const phase = process.env.TEST_PHASE2_DIR
  ? pathToFileURL(resolve(process.env.TEST_PHASE2_DIR) + sep)
  : new URL('../phase2/', import.meta.url)
 const modules = [
  ['auth','migrateAuth'], ['cases','migrateCases'], ['data','migrateData'],
  ['integration','migrateIntegration'], ['governance','migrateGovernance'], ['case-scope','migrateCaseScope'],
  ['attachments','migrateAttachments'], ['workflow','migrateBindings'], ['public-corpus','migratePublicCorpus'],
  ['runtime-model','migrateModelRuntime'], ['runtime-connectors','migrateConnectors'],
  ['reference-library','migrateReferenceLibrary'], ['parity-graph','migrateParityGraph'],
  ['parity-features','migrateParityFeatures'], ['cloud-cti','migrateCloudCTI'],
 ]
 const migrations = await Promise.all(modules.map(async ([file, name]) => (await import(new URL(file + '.ts', phase)))[name]))
 const {normalize} = await import(new URL('public-corpus.ts', phase))
 const admin = new Client({connectionString: url})
 await admin.connect()
 t.after(() => admin.end())
 assert.equal((await admin.query("SELECT to_regnamespace('lawvn_phase25') AS existing")).rows[0].existing, null,
  'Use an empty disposable database; the test will not reset an existing schema')
 const ddl = await readFile(new URL('../cloud/pg/schema.sql', import.meta.url), 'utf8')
 await admin.query(ddl)
 await admin.query(ddl)
 const query = async (sql, args) => (await admin.query(sql, args)).rows
 const row = async (table, id) => (await query(`SELECT * FROM lawvn_phase25.${table} WHERE id=$1`, [id]))[0]

 let outage = false, block
 const openPg = async () => {
  if (outage) throw new Error('secret diagnostic must not escape')
  const conn = await openPgClient(url)
  return {
   async query(sql, params) {
    if (block && sql === 'COMMIT') {
     const {entered, release} = block
     block = undefined
     entered()
     await release
    }
    return conn.query(sql, params)
   },
   end: () => conn.end(),
  }
 }
 function local(owner) {
  const db = new DatabaseSync(':memory:')
  t.after(() => db.close())
  for (const migrate of migrations) migrate(db)
  db.exec("CREATE TABLE public_chunk_embeddings(chunk_id TEXT PRIMARY KEY REFERENCES public_corpus_chunks(id),model_version TEXT NOT NULL,content_sha256 TEXT NOT NULL,dim INTEGER NOT NULL CHECK(dim=1024),vector BLOB NOT NULL CHECK(length(vector)=4096),created_at TEXT NOT NULL)")
  if (owner) {
   db.exec('CREATE TABLE pg_local (singleton INTEGER PRIMARY KEY, owner_id TEXT NOT NULL, mode TEXT NOT NULL, last_flush_at TEXT)')
   db.prepare("INSERT INTO pg_local VALUES (1, ?, 'new', NULL)").run(owner)
  }
  const sqlite = {
   exec: sql => db.exec(sql), prepare: sql => db.prepare(sql),
   transaction(fn) {
    db.exec('BEGIN')
    try { const value = fn(); db.exec('COMMIT'); return value }
    catch (error) { db.exec('ROLLBACK'); throw error }
   },
  }
  return {db, store: new PgStore(sqlite, {openPg, normalize})}
 }
 const {db, store} = local()
 const user = (id, username) => db.prepare("INSERT INTO users (id,tenant_id,username,display_name,department,specializations,password_hash,created_at) VALUES (?,'t',?,'Demo','','[]','test-hash','now')").run(id, username)
 db.exec("INSERT INTO tenants VALUES ('t','Tenant')")
 user('u', 'alice')
 await t.test('backfill commits only once and captures subsequent writes', async () => {
  await store.hydrate()
  assert.equal(await row('users','u'), undefined)
  await store.flush()
  assert.equal((await row('users','u')).password_hash, 'test-hash')
  assert.equal(store.status().pendingOutbox, 0)
  assert.ok(store.status().lastFlushAt)
  db.exec("INSERT INTO user_roles VALUES ('u','customer'); INSERT INTO sessions VALUES ('token','u','customer',42,'now'); INSERT INTO login_attempts VALUES ('a',1,10)")
  await store.flush()
  assert.deepEqual(await query('SELECT token_hash FROM lawvn_phase25.sessions'), [{token_hash:'token'}])
  assert.deepEqual(await query('SELECT key_hash FROM lawvn_phase25.login_attempts'), [{key_hash:'a'}])
 })
 await t.test('a rolled-back SQLite write never enters the PostgreSQL transaction', async () => {
  db.exec('BEGIN')
  user('rolled-back', 'rolled-back')
  db.exec('ROLLBACK')
  assert.equal(store.status().pendingOutbox, 0)
  await store.flush()
  assert.equal(await row('users','rolled-back'), undefined)
 })
 await t.test('cascade delete and reuse of secondary unique key in the same flush', async () => {
  outage = true
  db.exec("DELETE FROM users WHERE id='u'")
  user('v', 'alice')
  assert.equal(store.status().pendingOutbox, 4)
  await assert.rejects(store.flush(), {message: 'PostgreSQL store unavailable'})
  assert.equal((await row('users','u')).username, 'alice')
  assert.equal(store.status().pendingOutbox, 4)
  outage = false
  await store.flush()
  assert.equal(await row('users','u'), undefined)
  assert.equal((await row('users','v')).username, 'alice')
  assert.deepEqual(await query('SELECT * FROM lawvn_phase25.user_roles'), [])
  assert.deepEqual(await query('SELECT * FROM lawvn_phase25.sessions'), [])
 })
 await t.test('reconciles both ends of a primary key update', async () => {
  db.exec("UPDATE users SET id='w' WHERE id='v'")
  await store.flush()
  assert.equal(await row('users','v'), undefined)
  assert.equal((await row('users','w')).username, 'alice')
 })
 await t.test('concurrent flush includes a write arriving while another flush is active', async () => {
  let entered, release
  const started = new Promise(resolve => { entered = resolve })
  block = {entered, release: new Promise(resolve => { release = resolve })}
  user('first','first')
  const a = store.flush()
  await Promise.race([started, a])
  user('second','second')
  const b = store.flush()
  release()
  await Promise.all([a,b])
  assert.equal((await row('users','first')).username, 'first')
  assert.equal((await row('users','second')).username, 'second')
  assert.equal(store.status().pendingOutbox, 0)
 })
 await t.test('foreign owner cannot bootstrap or flush', async () => {
  const foreign = local()
  await assert.rejects(foreign.store.hydrate(), {message:'PostgreSQL owner mismatch'})
  foreign.db.exec("INSERT INTO tenants VALUES ('foreign','Foreign')")
  await assert.rejects(foreign.store.flush(), {message:'PostgreSQL owner mismatch'})
  assert.equal(await row('tenants','foreign'), undefined)
  assert.equal(foreign.store.status().pendingOutbox, 1)
 })
 await t.test('replicates CTI links against the scoped investigation foreign key', async () => {
  db.exec("INSERT INTO investigations VALUES ('i','t','w',NULL,'Title','Scope','Hypothesis','[]','open',1,'local','now','now')")
  db.exec("INSERT INTO cloud_cti_investigation_links VALUES ('link','t','w','i','cisa-kev','source','hash','snapshot','now','{}','corr','now')")
  await store.flush()
  assert.equal((await row('cloud_cti_investigation_links','link')).investigation_id, 'i')
 })
 await t.test('hydrates FTS and preserves signed-zero, subnormal and normal Float32 bits', async () => {
  db.exec("INSERT INTO public_corpus_imports VALUES ('import','legal','sample','src','chunks','now',1,1); INSERT INTO public_corpus_documents VALUES ('doc','legal','LAW-01','Điều luật','https://example.invalid','{}','verified','effective','doc-hash','import'); INSERT INTO public_corpus_chunks VALUES ('chunk','doc','part',1,'Điều 1','Nội dung','chunk-hash','{}','effective','verified')")
  const vector = Buffer.alloc(4096)
  for (const [i,bits] of [0x80000000, 0x00000001, 0x807fffff, 0x3eaaaaab, 0xbf000001].entries()) vector.writeUInt32LE(bits, i * 4)
  db.prepare("INSERT INTO public_chunk_embeddings VALUES ('chunk','model','chunk-hash',1024,?,'now')").run(vector)
  const blob = Buffer.from([0, 255, 128, 13])
  db.prepare("INSERT INTO private_attachments VALUES ('a','t','w','sample','application/octet-stream',4,'hash',?,'local','now')").run(blob)
  db.prepare("UPDATE tenants SET name=? WHERE id='t'").run('A\x01n')
  await store.flush()
  const search = createPgVectorStore({HYPERDRIVE:{connectionString:url}}, 'model')
  const needle = new Float32Array(1024)
  needle[3] = 1
  assert.equal((await search.searchVectors('legal', needle, 5))[0].id, 'chunk')
  assert.deepEqual(await search.searchVectors('security', needle, 5), [])
  const {owner_id} = db.prepare('SELECT owner_id FROM pg_local').get()
  const restored = local(owner_id)
  await restored.store.hydrate()
  assert.deepEqual(Buffer.from(restored.db.prepare("SELECT vector FROM public_chunk_embeddings WHERE chunk_id='chunk'").get().vector), vector)
  assert.deepEqual(Buffer.from(restored.db.prepare("SELECT data FROM private_attachments WHERE id='a'").get().data), blob)
  assert.equal(restored.db.prepare("SELECT hex(name) AS bytes FROM tenants WHERE id='t'").get().bytes, '41016E')
  assert.equal(restored.db.prepare("SELECT chunk_id FROM public_legal_fts WHERE public_legal_fts MATCH 'dieu'").get().chunk_id, 'chunk')
  assert.equal(restored.store.status().pendingOutbox, 0)
 })
})
