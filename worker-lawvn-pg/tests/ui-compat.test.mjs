import assert from 'node:assert/strict'
import { test } from 'node:test'
import { DatabaseSync } from 'node:sqlite'
import { handleUiCompat } from '../cloud/ui-compat.ts'
import { HttpError, tx } from '../phase2/contracts.ts'
import { authenticate, handleAuth, migrateAuth } from '../phase2/auth.ts'
import { handleCases, migrateCases } from '../phase2/cases.ts'
import { migrateCaseScope } from '../phase2/case-scope.ts'
import { handleData, migrateData } from '../phase2/data.ts'
import { handleReferenceLibrary, installReferenceLibrary, migrateReferenceLibrary } from '../phase2/reference-library.ts'
import { permitCorpus } from '../phase2/public-corpus.ts'
import { validateWorkflow } from '../phase2/workflow.ts'
import { demoLawyers, enter, isDemo } from '../cloud/demo-roles.ts'
import { createHash, randomUUID } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const cookieOf = r => r.headers.get('set-cookie').split(';')[0]
function fixture(t) {
  const db = new DatabaseSync(':memory:')
  t.after(() => db.close())
  for (const migrate of [migrateAuth, migrateCases, migrateCaseScope, migrateData, migrateReferenceLibrary]) migrate(db)
  const deps = { HttpError, handleAuth, handleCases, handleData, handleReferenceLibrary, permitCorpus, validateWorkflow, isDemo, demoLawyers,
    enterLawyer: (c, id) => tx(db, () => enter(db, 'lawyer', c.cookie, id)),
    enterDemo: (c, role) => tx(db, () => enter(db, role, c.cookie)),
    groundedAnswer: async (c, corpus, question, thread, message) => {
      assert.equal(corpus, 'legal')
      const row = db.prepare('SELECT content FROM messages WHERE id=? AND conversation_id=? AND author_id=?').get(message, thread, c.actor.userId)
      assert.equal(row?.content, question)
      if (question === 'model failure') throw new HttpError(503, 'Model failed')
      const insufficient = question === 'unknown'
      const answer = insufficient ? 'Nguồn hiện có chưa đủ.' : 'Trả lời có căn cứ.'
      db.prepare('INSERT INTO messages VALUES(?,?,?,?,?,?,?)').run(randomUUID(), c.actor.tenantId, thread, c.actor.userId, answer, 'model-generated', new Date().toISOString())
      return { status: insufficient ? 'insufficient' : 'answered', answer, citations: insufficient ? [] : [{ title: 'Luật Lao động', provisionRef: 'Điều 1', sourceUrl: 'https://example.test/law' }] }
    },
  }
  const call = (path, method = 'GET', body = {}, cookie = '') => {
    const url = new URL(path, 'https://example.test')
    return handleUiCompat({ db, method, path: url.pathname, query: url.searchParams, body, actor: authenticate(db, cookie), cookie, origin: url.origin, requestId: randomUUID() }, deps)
  }
  const login = async role => cookieOf(await call('/api/demo/session', 'POST', { role }))
  return { db, call, login, deps }
}
const events = async r => {
  assert.match(r.headers.get('content-type'), /^text\/event-stream/)
  return (await r.text()).trim().split('\n\n').map(frame => {
    const [event, data] = frame.split('\n')
    return [event.slice(7), JSON.parse(data.slice(6))]
  })
}

test('demo session uses an opaque ID; staff refresh rotates and logout invalidates it', async t => {
  const { call } = fixture(t)
  assert.equal((await call('/api/demo/session')).status, 401)
  assert.equal((await call('/api/demo/session', 'POST', { role: 'root' })).status, 400)
  const selected = await call('/api/demo/session', 'POST', { role: 'lawyer' })
  const first = cookieOf(selected), body = await selected.json()
  assert.equal(body.mode, 'local-simulation')
  assert.equal(body.role, 'lawyer')
  assert.ok(body.session_id && !first.includes(body.session_id))
  assert.deepEqual(await (await call('/workspace/api/demo/session', 'GET', {}, first)).json(), body)
  const me = await (await call('/api/auth/me', 'GET', {}, first)).json()
  assert.equal(me.role_id, 'role-demo-lawyer')
  assert.equal(me.permissions['cases.read'], true)
  const refreshed = await call('/api/auth/refresh', 'POST', {}, first)
  assert.deepEqual(await refreshed.json(), { success: true, simulation: true })
  assert.equal((await call('/api/auth/me', 'GET', {}, first)).status, 401)
  const second = cookieOf(refreshed)
  assert.equal((await call('/api/auth/logout', 'POST', {}, second)).status, 200)
  assert.equal((await call('/api/auth/me', 'GET', {}, second)).status, 401)
})

test('chat streams grounded citations, persists the turn and rejects another actor’s thread', async t => {
  const { db, call, login } = fixture(t)
  const customer = await login('customer'), lawyer = await login('lawyer'), audit = await login('audit')
  assert.equal(await call('/api/chat', 'POST', { corpus: 'legal', question: 'native', confirmed: true }, customer), null)
  assert.equal((await call('/api/chat', 'POST', [], customer)).status, 400)
  assert.equal((await call('/api/chat', 'POST', { message: 42 }, customer)).status, 422)
  assert.equal((await call('/api/chat', 'POST', { message: 'x' }, audit)).status, 403)
  const e = await events(await call('/api/chat', 'POST', { message: 'hợp đồng lao động', thread_id: null, history: [], demo: true }, customer))
  assert.deepEqual(e.map(([name]) => name), ['start', 'step', 'token', 'section'])
  const thread = e[0][1].thread_id
  assert.equal(e[2][1].text, 'Trả lời có căn cứ.')
  assert.match(e[3][1].citations[0].display, /Luật Lao động.*Điều 1/)
  assert.equal((await call('/api/chat', 'POST', { message: 'foreign', thread_id: thread }, lawyer)).status, 404)
  const weak = await events(await call('/api/chat', 'POST', { message: 'unknown', thread_id: thread }, customer))
  assert.equal(weak[0][1].thread_id, thread)
  assert.match(weak.at(-1)[1].text, /Không đủ căn cứ/)
  const failed = await events(await call('/api/chat', 'POST', { message: 'model failure', thread_id: thread }, customer))
  assert.deepEqual(failed.map(([name]) => name), ['start', 'step', 'error'])
  const messages = db.prepare('SELECT content,source_type FROM messages WHERE conversation_id=? ORDER BY rowid').all(thread)
  assert.deepEqual(messages.map(m => [m.content, m.source_type]), [['hợp đồng lao động','human-created'],['Trả lời có căn cứ.','model-generated'],['unknown','human-created'],['Nguồn hiện có chưa đủ.','model-generated'],['model failure','human-created']])
})

test('escalation keeps pending customer content private and uses lawyer reply authority', async t => {
  const { db, call, login } = fixture(t)
  const customer = await login('customer'), admin = await login('admin'), dev = await login('dev'), lawyer = await login('lawyer')
  const question = 'Xin hỏi về hợp đồng lao động'
  const [[, start]] = await events(await call('/api/chat', 'POST', { message: question }, customer))
  const body = { question, thread_id: start.thread_id }
  assert.equal((await call('/api/escalate', 'POST', body, lawyer)).status, 403)
  assert.equal((await call('/api/escalate', 'POST', { ...body, question: 'unknown topic' }, customer)).status, 422)
  const made = await call('/api/escalate', 'POST', body, customer)
  assert.equal(made.status, 201)
  const { id } = await made.json()
  const linked = db.prepare('SELECT conversation_id FROM cases WHERE id=?').get(id).conversation_id
  assert.notEqual(linked, start.thread_id)
  assert.deepEqual(db.prepare('SELECT content FROM messages WHERE conversation_id=?').all(linked).map(m => m.content), [question])
  const queue = '/api/review/cases?status=pending'
  const rows = await (await call(queue, 'GET', {}, admin)).json()
  assert.deepEqual(rows.map(x => [x.id, x.source, x.question]), [[id, 'user', 'Hồ sơ 001']])
  assert.equal((await call(queue, 'GET', {}, dev)).status, 403)
  const decide = '/api/escalations/' + id
  const approval = { status: 'approved', reply: 'Phản hồi chuyên gia' }
  assert.equal((await call(decide, 'PATCH', approval, admin)).status, 403)
  assert.equal((await call(decide, 'PATCH', approval, dev)).status, 403)
  assert.equal((await call(decide, 'PATCH', { status: 'denied', reply: '' }, lawyer)).status, 409)
  assert.equal((await call(decide, 'PATCH', approval, lawyer)).status, 404)
  handleCases({ db, method: 'POST', path: '/api/v2/cases/' + id + '/accept', query: new URLSearchParams(), body: {}, actor: authenticate(db, lawyer), cookie: lawyer, origin: 'https://example.test', requestId: randomUUID() })
  assert.equal((await call(decide, 'PATCH', approval, lawyer)).status, 200)
  assert.equal(db.prepare('SELECT status FROM guest_messages WHERE case_id=?').get(id).status, 'delivered-in-app')
})

test('workspace exposes real library, real channel settings, revisions and scoped writes', async t => {
  const { db, call, login } = fixture(t)
  const owner = await login('dev'), other = await login('lawyer'), customer = await login('customer')
  const catalog = fileURLToPath(new URL('../phase2/reference-catalog.json', import.meta.url))
  installReferenceLibrary(db, catalog, createHash('sha256').update(readFileSync(catalog)).digest('hex'))
  const actor = authenticate(db, owner)
  await handleData({ db, method: 'POST', path: '/api/v2/intelligence/channels', actor, query: new URLSearchParams(), body: { name: 'Nguồn', topic: 'Luật', url: 'https://example.test/feed', intervalMinutes: 30, enabled: true }, cookie: owner, origin: 'https://example.test', requestId: randomUUID() })
  const state = async cookie => (await call('/api/workspace/state', 'GET', {}, cookie)).json()
  const post = (body, cookie = owner) => call('/api/workspace/resource', 'POST', body, cookie)
  assert.equal((await call('/api/workspace/state', 'GET', {}, customer)).status, 403)
  const initial = await state(owner)
  const reference = initial.data.Resources.find(r => r.ID.startsWith('ref-') && r.Kind === 'tests')
  assert.ok(reference?.History.length)
  assert.equal(initial.data.Channels[0].Interval, 30)
  assert.equal((await state(other)).data.Channels.length, 0)
  const created = await post({ operation: 'create', kind: 'tests', name: 'One' })
  assert.equal(created.status, 201)
  const r = await created.json()
  assert.deepEqual(r.Content, { text: '' })
  const clone = await (await post({ operation: 'clone', id: reference.ID })).json()
  assert.equal(clone.ParentID, reference.ID)
  assert.deepEqual(clone.Content, reference.Content)
  const save = { operation: 'save', id: r.ID, version: 1, name: 'Two', content: { text: 'updated' } }
  assert.equal((await post(save, other)).status, 404)
  assert.equal((await post({ ...save, content: [] })).status, 400)
  assert.equal((await (await post(save)).json()).Version, 2)
  assert.equal((await post(save)).status, 409)
  const restored = await (await post({ operation: 'restore', id: r.ID, version: 2, restoreVersion: 1 })).json()
  assert.equal(restored.Name, 'One')
  assert.deepEqual(restored.History.map(x => x.Version), [1, 2, 3])
  const step = { id: 'a', title: 'Review', instructions: 'Read', dependsOn: [], criteria: ['Present'] }
  const content = { format: 'lawvn-workflow-v1', steps: [step] }
  assert.deepEqual((await (await post({ operation: 'validate', content })).json()).errors, [])
  step.dependsOn = ['a']
  assert.match((await (await post({ operation: 'validate', content })).json()).errors[0], /cycle/)
})

test('/luatsu goes to the manager, who assigns a chosen lawyer, who accepts, replies and hands back', async t => {
  const { call, login } = fixture(t)
  const customer = await login('customer'), admin = await login('admin'), soc = await login('soc')
  let lawyer = await login('lawyer')
  const say = async (message, thread_id) => (await events(await call('/api/chat', 'POST', { message, thread_id }, customer))).find(e => e[0] === 'token')[1].text
  const list = async cookie => (await call('/api/lawcases', 'GET', {}, cookie)).json()
  const act = (id, body, cookie) => call('/api/lawcases/' + id, 'POST', body, cookie)
  assert.match(await say('/luatsu'), /Hãy gõ \/luatsu kèm nội dung/)
  const code = /Mã hồ sơ: ([0-9a-f]{8})/.exec(await say('/luatsu Công ty nợ lương tôi 2 tháng'))[1]
  assert.match(await say('/luatsu ' + code), /Chờ quản lý phân công/)
  const [[, { thread_id }]] = await events(await call('/api/chat', 'POST', { message: 'Câu hỏi trước đó' }, customer))
  assert.match(await say('/luatsu', thread_id), /Nội dung: Câu hỏi trước đó/)
  assert.equal((await call('/api/lawcases', 'GET', {}, soc)).status, 403)
  assert.equal((await call('/api/lawcases', 'GET', {}, customer)).status, 403)
  const queue = await list(admin), item = queue.items.find(x => x.code === code)
  assert.equal(queue.lawyers.length, 3)
  assert.equal(item.content, null)
  assert.equal((await list(lawyer)).items.length, 0)
  assert.equal((await act(item.id, { operation: 'accept' }, lawyer)).status, 403)
  assert.equal((await call('/api/v2/cases/' + item.id + '/accept', 'POST', {}, lawyer)).status, 403)
  assert.equal((await act(item.id, { operation: 'assign', lawyerId: queue.lawyers[0].id }, lawyer)).status, 403)
  const chosen = queue.lawyers.find(l => l.name === 'Luật sư demo 2').id
  assert.equal((await act(item.id, { operation: 'assign', lawyerId: chosen }, admin)).status, 200)
  assert.equal((await list(lawyer)).items.length, 0)
  assert.equal((await call('/api/lawcases', 'POST', { operation: 'switch', lawyerId: 'demo-public-admin' }, lawyer)).status, 422)
  lawyer = cookieOf(await call('/api/lawcases', 'POST', { operation: 'switch', lawyerId: chosen }, lawyer))
  assert.deepEqual((await list(lawyer)).items.map(x => [x.code, x.status]), [[code, 'assigned']])
  assert.equal((await act(item.id, { operation: 'accept' }, lawyer)).status, 200)
  assert.equal((await (await call('/api/lawcases/' + item.id, 'GET', {}, lawyer)).json()).messages[0].content, 'Công ty nợ lương tôi 2 tháng')
  assert.equal((await act(item.id, { operation: 'reply', content: ' Bạn gửi đơn yêu cầu công ty trả lương. ' }, lawyer)).status, 200)
  assert.match(await say('/luatsu ' + code), /Luật sư đang xử lý[\s\S]*Bạn gửi đơn yêu cầu/)
  assert.equal((await act(item.id, { operation: 'finish' }, lawyer)).status, 200)
  assert.equal((await act(item.id, { operation: 'complete' }, admin)).status, 200)
  assert.match(await say('/luatsu ' + code), /Đã hoàn tất/)
})
