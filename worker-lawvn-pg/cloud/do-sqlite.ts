// Adapter: exposes the subset of node:sqlite DatabaseSync used by phase2/*.ts
// on top of Durable Object SQLite storage (also synchronous, also durable).
type Val = string | number | null | ArrayBuffer
function bind(v: unknown): Val {
 if (v === null || typeof v === 'string' || typeof v === 'number') return v
 if (typeof v === 'bigint') return Number(v)
 if (ArrayBuffer.isView(v)) return (v.buffer as ArrayBuffer).slice(v.byteOffset, v.byteOffset + v.byteLength)
 if (v instanceof ArrayBuffer) return v
 throw new TypeError('Unsupported SQLite parameter')
}
function row(r: Record<string, unknown>) {
 for (const k in r) if (r[k] instanceof ArrayBuffer) r[k] = new Uint8Array(r[k] as ArrayBuffer)
 return r
}
export class CloudDatabase {
 private storage: DurableObjectStorage
 constructor(storage: DurableObjectStorage) { this.storage = storage }
 exec(sql: string) {
  if (/^\s*(BEGIN|COMMIT|ROLLBACK|SAVEPOINT|RELEASE)\b/i.test(sql)) throw Error('Use transaction()')
  this.storage.sql.exec(sql)
 }
 transaction<T>(fn: () => T): T { return this.storage.transactionSync(fn) }
 prepare(sql: string) {
  const s = this.storage.sql
  const run = (a: unknown[]) => s.exec(sql, ...a.map(bind))
  return {
   get: (...a: unknown[]) => { const r = run(a).toArray()[0]; return r ? row(r) : undefined },
   all: (...a: unknown[]) => run(a).toArray().map(row),
   iterate: function* (...a: unknown[]) { for (const r of run(a)) yield row(r) },
   run: (...a: unknown[]) => {
    run(a).toArray()
    return { changes: Number(s.exec('SELECT changes() AS n').one().n), lastInsertRowid: 0 }
   }
  }
 }
 close() {}
}
