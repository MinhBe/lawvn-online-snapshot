import assert from 'node:assert/strict'
import { test } from 'node:test'
import { polish, refused, stripTags } from '../cloud/polish.ts'
const A = 'Tối đa 60 ngày với cao đẳng trở lên (S1, S4). Tối đa sáu ngày làm việc với việc khác [S2]. Không áp dụng khoản 1 Điều 25.'
const B = stripTags(A)
test('source tags are removed', () => assert.equal(B, 'Tối đa 60 ngày với cao đẳng trở lên. Tối đa sáu ngày làm việc với việc khác. Không áp dụng khoản 1 Điều 25.'))
test('a rewrite may change words but not content', () => {
  assert.equal(refused(B, '- Việc cần cao đẳng trở lên: tối đa 60 ngày.\n- Các việc khác: tối đa 6 ngày làm việc.\nKhông áp dụng khoản 1 Điều 25.'), '')
  assert.equal(refused(B, B.replace('60', '90')), 'numbers')
  assert.equal(refused(B, B.replace('60 ngày', '6 ngày').replace('sáu ngày', '60 ngày')), 'numbers')
  assert.equal(refused(B, B.replace('60 ngày', '60 tháng')), 'numbers')
  assert.equal(refused(B, B.replace('khoản 1 Điều 25', 'điểm 1 Điều 25')), 'references')
  assert.equal(refused(B, B.replace('Không áp dụng', 'Áp dụng')), 'negation')
  assert.equal(refused(B, B.replace(/tối đa/gi, 'khoảng')), 'limits')
})
test('every failure keeps the original wording', async () => {
  const reply = content => async () => Response.json({ choices: [{ message: { content } }] })
  assert.equal((await polish(A, 'k', reply(B.replace('60', '90')))).text, B)
  assert.deepEqual([(await polish(A, 'k', async () => new Response('', { status: 429 }))).style, (await polish(A, 'k', async () => { throw Error('x') })).style, (await polish(A, undefined)).style], ['http-429', 'failed', 'off'])
  let sent
  const ok = await polish(A, 'k', async (u, i) => { sent = JSON.parse(i.body); return reply('Với việc khác thì cũng vậy. ' + B)() })
  assert.equal(ok.style, 'rewritten'); assert.equal(sent.messages[1].content, 'TEXT:\n' + B)
})
