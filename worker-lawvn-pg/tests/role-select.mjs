// Walks the public role-select entry: every role opens, data flows between roles, no password involved.
import assert from 'node:assert/strict'
const base = process.env.LAWVN_BASE, ask = process.env.ASK === '1'
let ck = ''
async function q(m, p, b) {
 const r = await fetch(base + p, {method: m, redirect: 'manual', headers: {...(m === 'GET' ? {} : {origin: base, 'content-type': 'application/json'}), ...(ck ? {cookie: ck} : {})}, ...(m === 'GET' ? {} : {body: JSON.stringify(b)})})
 const s = r.headers.getSetCookie().find(x => x.startsWith('lawvn_phase2=')); if (s) ck = s.split(';')[0]
 const t = await r.text(); let v = null; try { v = JSON.parse(t) } catch {}
 return {s: r.status, v, loc: r.headers.get('location'), html: t.startsWith('<!doctype')}
}
const ok = (n, c) => { assert.ok(c, n); console.log('PASS', n) }
let r = await q('GET', '/customer/'); ok('page without a session returns to the welcome screen', r.s === 303 && r.loc === '/')
r = await q('GET', '/'); ok('welcome page opens without password', r.s === 200 && r.html && ck)
r = await q('GET', '/api/auth/session'); ok('six roles offered', r.s === 200 && r.v.role === 'customer' && r.v.roles.length === 6)
if (ask) {
 const t = Date.now(); r = await q('POST', '/api/chat', {corpus: 'legal', question: 'Người lao động được nghỉ thai sản bao lâu?', confirmed: true})
 console.log('AI', r.s, Date.now() - t, 'ms', JSON.stringify({status: r.v?.status, detail: r.v?.detail, answer: r.v?.answer, cites: (r.v?.citations || []).map(x => x.provisionRef)}))
 ok('AI answers with citation', r.s === 200 && r.v.status === 'answered' && r.v.citations.length)
}
for (const role of ['lawyer', 'admin', 'audit', 'soc', 'dev', 'customer']) {
 r = await q('POST', '/api/auth/role', {role}); ok('switch to ' + role, r.s === 200 && r.v.role === role)
 const s = await q('GET', '/api/auth/session'); ok(role + ' session active', s.v.role === role && s.v.roles.length === 6)
 const c = await q('GET', '/api/v2/cases'); ok(role + ' can list work', c.s === 200)
 const w = await q('GET', '/workspace/kanban'); ok(role + ' page access', role === 'customer' ? w.s === 303 : w.s === 200 && w.html)
 const u = await q('GET', '/api/v2/admin/users'); ok(role + ' admin boundary', role === 'admin' ? u.s === 200 && u.v.items.every(x => x.id.startsWith('demo-public-') || !x.roles.includes('admin')) : u.s === 403)
}
r = await q('POST', '/api/auth/role', {role: 'root'}); ok('unknown role refused', r.s === 422)
r = await q('POST', '/api/auth/login', {tenantId: 'demo-public', username: 'demo-public-admin', password: 'any-password-123'}); ok('demo account has no password login', r.s === 401)
r = await q('POST', '/api/auth/logout', {}); ok('leave', r.s === 200)
console.log('DONE')
