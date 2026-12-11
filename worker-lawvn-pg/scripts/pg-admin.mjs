// pg-admin.mjs KEYFILE newdb NAME | dropdb NAME | schema [DB]   (never prints the connection string)
import fs from 'node:fs'
import pg from 'pg'
const [file, op, name] = process.argv.slice(2)
export const url = (db) => { const u = new URL(fs.readFileSync(file, 'utf8').trim()); if (db) u.pathname = '/' + db; u.searchParams.set('sslmode', 'verify-full'); return u.href }
if (name && !/^[a-z0-9_]+$/.test(name)) throw Error('bad name')
const c = new pg.Client({connectionString: url(op === 'schema' ? name : undefined)})
await c.connect()
try {
 if (op === 'newdb') await c.query('CREATE DATABASE ' + name)
 else if (op === 'dropdb') { if (!file.includes('test')) throw Error('test branch only'); await c.query('DROP DATABASE IF EXISTS ' + name + ' WITH (FORCE)') }
 else if (op === 'schema') await c.query(fs.readFileSync(new URL('../cloud/pg/schema.sql', import.meta.url), 'utf8'))
 console.log('ok', op, name || '')
} finally { await c.end() }
