// End-to-end check of the 18801 interface contract against a running Worker. LAWVN_BASE=... node tests/ui-18801-e2e.mjs
import assert from 'node:assert/strict'
const base = process.env.LAWVN_BASE, jar = {}
let n = 0
const ok = (name, v) => { assert.ok(v, name); n++; console.log('ok', name) }
async function call(who, method, path, body, origin = new URL(base).origin) {
 const r = await fetch(base + path, {method, redirect: 'manual', headers: {cookie: Object.entries(jar[who] ??= {}).map(x => x.join('=')).join('; '), ...(method === 'GET' ? {} : {origin, 'content-type': 'application/json'})}, body: body && JSON.stringify(body)})
 for (const c of r.headers.getSetCookie()) { const [k, v] = c.split(';')[0].split('='); if (v) jar[who][k] = v; else delete jar[who][k] }
 return r
}
const health = await (await call('x', 'GET', '/healthz')).json()
ok('PostgreSQL connected', health.database === 'postgres' && health.postgres === 'connected')
ok('no session yet', (await call('x', 'GET', '/api/demo/session')).status === 401)
ok('foreign origin refused', (await call('x', 'POST', '/api/demo/session', {role: 'admin'}, 'https://evil.test')).status === 403)
for (const role of ['customer', 'lawyer', 'admin', 'soc', 'audit', 'dev']) {
 const r = await call(role, 'POST', '/api/demo/session', {role})
 ok(role + ' gets both cookies', r.status === 200 && jar[role].lawvn_phase2 && jar[role].lawvn_demo_v1)
 ok(role + ' session agrees', (await (await call(role, 'GET', '/api/demo/session')).json()).role === role)
 const page = await call(role, 'GET', role === 'customer' ? '/customer/' : '/workspace/overview')
 ok(role + ' page opens', page.status === 200 && /<html/i.test(await page.text()))
 if (role !== 'customer') {
  ok(role + ' identity', (await (await call(role, 'GET', '/workspace/api/auth/me')).json()).role_id === 'role-demo-' + role)
  const s = await call(role, 'GET', '/workspace/api/workspace/state')
  const d = await s.json()
  ok(role + ' real library', s.status === 200 && d.identity === 'phase2.5' && d.data.Resources.length > 0)
 }
}
jar.mix = {lawvn_phase2: jar.admin.lawvn_phase2, lawvn_demo_v1: jar.soc.lawvn_demo_v1}
ok('mismatched cookies are no session', (await call('mix', 'GET', '/api/demo/session')).status === 401)
const question = 'Mức hưởng trợ cấp thất nghiệp hằng tháng là bao nhiêu?'
const t0 = Date.now(), chat = await call('customer', 'POST', '/api/chat', {message: question, thread_id: null, history: [], demo: true})
ok('chat streams', chat.headers.get('content-type').startsWith('text/event-stream'))
const ev = (await chat.text()).trim().split('\n\n').map(f => { const [e, d] = f.split('\n'); return [e.slice(7), JSON.parse(d.slice(6))] })
console.log(ev.map(e => e[0]).join(','), Date.now() - t0 + 'ms', JSON.stringify(ev.at(-1)[1]).slice(0, 400))
ok('answer with sources', ev.some(e => e[0] === 'token') && ev.some(e => e[0] === 'section'))
const thread_id = ev[0][1].thread_id
const esc = await call('customer', 'POST', '/api/escalate', {question, thread_id})
const {id} = await esc.json()
ok('escalation created', esc.status === 201 && id)
ok('manager queue shows it', (await (await call('admin', 'GET', '/api/lawcases')).json()).items.some(x => x.id === id && x.status === 'pending'))
const made = await (await call('dev', 'POST', '/workspace/api/workspace/resource', {operation: 'create', kind: 'tests', name: 'E2E ' + Date.now()})).json()
const saved = await (await call('dev', 'POST', '/workspace/api/workspace/resource', {operation: 'save', id: made.ID, version: 1, name: made.Name, content: {text: 'x'}})).json()
ok('resource saved', saved.Version === 2)
ok('sample SOC data still served', (await call('soc', 'GET', '/workspace/api/config/setup-state')).status === 200)
ok('nothing left to write', (await (await call('x', 'GET', '/healthz')).json()).pendingOutbox === 0)
ok('logout', (await call('audit', 'POST', '/workspace/api/auth/logout', {})).status === 200 && !jar.audit.lawvn_demo_v1)
ok('logged out pages redirect', (await call('audit', 'GET', '/workspace/overview')).status === 303)
console.log(n + ' checks passed', JSON.stringify({id, thread_id, resource: made.ID}))
