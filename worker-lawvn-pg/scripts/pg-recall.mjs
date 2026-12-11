// pg-recall.mjs KEYFILE DB : top-40 of the app's search query against exact cosine order, using stored vectors as queries
import fs from 'node:fs'
import pg from 'pg'
const [file, db] = process.argv.slice(2), u = new URL(fs.readFileSync(file, 'utf8').trim()); u.pathname = '/' + db; u.searchParams.set('sslmode', 'verify-full')
const c = new pg.Client({connectionString: u.href}); await c.connect()
const sql = fs.readFileSync(new URL('../cloud/pg-vector.ts', import.meta.url), 'utf8').match(/const SEARCH = `([\s\S]*?)`/)[1]
for (const corpus of ['legal', 'security']) {
 const qs = (await c.query(`select e.vector::text v, e.model_version m from lawvn_phase25.public_chunk_embeddings e join lawvn_phase25.public_corpus_chunks k on k.id=e.chunk_id join lawvn_phase25.public_corpus_documents d on d.id=k.document_id where d.corpus=$1 order by md5(e.chunk_id) limit 30`, [corpus])).rows
 let hit = 0, want = 0, short = 0; const ms = []
 for (const q of qs) {
  const t = performance.now(), got = (await c.query(sql, [q.v, corpus, q.m, 40])).rows.map(r => r.id); ms.push(performance.now() - t)
  await c.query('begin'); await c.query('set local enable_indexscan=off'); const exact = (await c.query(sql, [q.v, corpus, q.m, 40])).rows.map(r => r.id); await c.query('commit')
  want += exact.length; hit += exact.filter(x => got.includes(x)).length; if (got.length < exact.length) short++
 }
 ms.sort((a, b) => a - b)
 const plan = (await c.query('explain ' + sql, [qs[0].v, corpus, qs[0].m, 40])).rows.map(r => r['QUERY PLAN']).join('\n')
 console.log(corpus, 'queries', qs.length, 'recall@40', (hit / want).toFixed(4), 'short results', short, 'p50 ms', ms[ms.length >> 1].toFixed(0), /hnsw|public_embedding_cosine/.test(plan) ? 'hnsw' : 'exact scan')
}
await c.end()
