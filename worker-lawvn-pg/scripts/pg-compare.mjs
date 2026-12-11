// pg-compare.mjs KEYFILE DB SQLITE_FILE : row counts and content digests, local working copy against PostgreSQL
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {DatabaseSync} from 'node:sqlite'
import pg from 'pg'
const [file, db, lite] = process.argv.slice(2), u = new URL(fs.readFileSync(file, 'utf8').trim()); u.pathname = '/' + db; u.searchParams.set('sslmode', 'verify-full')
const c = new pg.Client({connectionString: u.href}), d = new DatabaseSync(lite, {readOnly: true}); await c.connect()
const tables = (await c.query("select table_name t from information_schema.tables where table_schema='lawvn_phase25' and table_name<>'store_meta' order by 1")).rows.map(r => r.t)
const norm = v => v === null ? null : v instanceof Uint8Array ? Buffer.from(v).toString('hex') : typeof v === 'number' || typeof v === 'bigint' ? String(v) : v
let bad = 0, total = 0
for (const t of tables) {
 const info = d.prepare(`PRAGMA table_info("${t}")`).all(), cols = info.map(x => x.name)
 const vec = t === 'public_chunk_embeddings'
 const a = d.prepare(`select * from "${t}"`).all().map(r => JSON.stringify(cols.map(k => { if (vec && k === 'vector') { const b = Buffer.from(r[k]); b.swap32(); return b.toString('hex') } return norm(r[k]) })))
 const b = (await c.query(`select ${cols.map(k => vec && k === 'vector' ? `substr(encode(vector_send(vector),'hex'),9) as vector` : `"${k}"`).join(',')} from lawvn_phase25."${t}"`)).rows.map(r => JSON.stringify(cols.map(k => norm(r[k]))))
 const h = x => createHash('sha256').update(x.sort().join('\n')).digest('hex'), same = a.length === b.length && h(a) === h(b)
 total += a.length; if (!same) { bad++; console.log('DIFF', t, a.length, b.length) }
}
console.log(bad ? 'MISMATCH' : 'IDENTICAL', tables.length, 'tables', total, 'rows'); await c.end(); process.exit(bad ? 1 : 0)
