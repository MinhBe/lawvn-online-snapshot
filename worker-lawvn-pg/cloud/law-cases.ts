// Customer request flow for the 18801 UI: customer types /luatsu -> manager assigns a lawyer -> that lawyer accepts, replies and hands back.
// Everything goes through the product's own case handlers; this file only adds "a lawyer may accept only after the manager assigned the case".
import type {Ctx, Reply} from '../phase2/contracts.ts'
type Fields = Record<string, any>
export type LawCaseDeps = {
 HttpError: new (status: number, message: string) => Error & {status: number}
 handleAuth: (c: Ctx) => Reply | null | Promise<Reply | null>
 handleCases: (c: Ctx) => Reply | null
 isDemo: (a: Ctx['actor']) => boolean
 demoLawyers: (db: Ctx['db']) => {id: string; name: string}[]
 enterLawyer?: (c: Ctx, id: string) => string
}
const STATUS: Record<string, string> = {pending: 'Chờ quản lý phân công', assigned: 'Đã giao luật sư, chờ tiếp nhận', working: 'Luật sư đang xử lý', waiting_review: 'Luật sư đã xử lý, chờ quản lý xác nhận', completed: 'Đã hoàn tất'}
const at = (c: Ctx, method: string, path: string, body: Fields = {}): Ctx => ({...c, method, path, body, query: new URLSearchParams()})
function run(c: Ctx, d: LawCaseDeps, method: string, path: string, body?: Fields): Fields {
 const r = d.handleCases(at(c, method, path, body))
 if (!r) throw new d.HttpError(503, 'Product capability unavailable')
 if (r.status >= 400) throw new d.HttpError(r.status, String((r.body as Fields)?.detail || 'Product request refused'))
 return r.body as Fields
}
// The 18801 UI has no field for the specialty. Several matches: the most specific one first. No match: labor.
export function specialization(question: string) {
 const q = question.toLocaleLowerCase('vi').normalize('NFC')
 return /thai sản|mang thai|nghỉ sinh/u.test(q) ? 'maternity' : /bảo hiểm|bhxh|bhyt|bhtn/u.test(q) ? 'insurance' : 'labor'
}
// Shares only this one question with the case, never the rest of the chat.
export function openCase(c: Ctx, d: LawCaseDeps, question: string): Fields {
 const title = 'Câu hỏi cần luật sư xem xét', conv = run(c, d, 'POST', '/api/v2/conversations', {title}).id
 run(c, d, 'POST', `/api/v2/conversations/${conv}/messages`, {content: question})
 return run(c, d, 'POST', '/api/v2/customer/escalations', {conversationId: conv, specialization: specialization(question), title, content: question, confirmed: true})
}
const requests = (c: Ctx, d: LawCaseDeps): Fields[] => run(c, d, 'GET', '/api/v2/cases').items.filter((r: Fields) => r.recipientRole === 'lawyer' && r.originalSenderId === null && r.parentId === null)

// The command works at any position in the message: "/luatsu ...", "... /luatsu".
const COMMAND = /(?<!\S)\/luatsu(?![^\s.,;:!?])/gi
export const isLuatsu = (message: string) => message.search(COMMAND) >= 0
export function luatsu(c: Ctx, d: LawCaseDeps, message: string, thread: string): string {
 if (c.actor?.role !== 'customer') return 'Lệnh /luatsu dành cho khách. Quản lý và luật sư mở mục "Yêu cầu luật sư" ở thanh bên.'
 let text = message.replace(COMMAND, ' ').replace(/^[\s.,;:!?]+|\s+$/g, '').replace(/[ 	]{2,}/g, ' ')
 if (/^[0-9a-f]{8}$/i.test(text)) {
  const found = run(c, d, 'GET', '/api/v2/cases').items.filter((r: Fields) => r.id.startsWith(text.toLowerCase()))
  if (found.length !== 1) return `Không tìm thấy hồ sơ ${text}.`
  const full = run(c, d, 'GET', '/api/v2/cases/' + found[0].id)
  const replies = full.messages.filter((m: Fields) => m.authorId !== c.actor!.userId).map((m: Fields) => 'Luật sư trả lời: ' + m.content)
  return [`Hồ sơ ${text.toLowerCase()}: ${STATUS[full.status] || full.status}.`, ...(replies.length ? replies : ['Chưa có câu trả lời từ luật sư.'])].join('\n\n')
 }
 if (!text && thread) text = run(c, d, 'GET', `/api/v2/conversations/${thread}/messages`).items.filter((m: Fields) => m.sourceType === 'human-created' && m.authorId === c.actor!.userId).at(-1)?.content || ''
 if (!text) return 'Hãy gõ /luatsu kèm nội dung cần luật sư xử lý. Ví dụ: /luatsu Công ty nợ lương tôi 2 tháng.'
 const code = String(openCase(c, d, text).id).slice(0, 8)
 return `Đã chuyển yêu cầu tới quản lý để phân công luật sư.\n\nNội dung: ${text}\nMã hồ sơ: ${code}\n\nGõ /luatsu ${code} để xem trạng thái và câu trả lời.`
}

// Returns null when the path is not part of this flow.
export async function handleLawCases(c: Ctx, d: LawCaseDeps): Promise<{status: number; body: unknown; headers?: Record<string, string>} | null> {
 const a = c.actor, direct = /^\/api\/v2\/cases\/([^/]+)\/accept$/.exec(c.path)
 if (direct && c.method === 'POST' && a?.role === 'lawyer') {
  if (requests(c, d).some(r => r.id === direct[1] && r.handlerId !== a.userId)) throw new d.HttpError(403, 'Hồ sơ chưa được quản lý giao cho bạn')
  return null
 }
 const m = /^\/api\/lawcases(?:\/([a-zA-Z0-9_-]{1,64}))?$/.exec(c.path)
 if (!m) return null
 if (!a) throw new d.HttpError(401, 'Authentication required')
 if (a.role !== 'admin' && a.role !== 'lawyer') throw new d.HttpError(403, 'Chỉ quản lý và luật sư dùng được mục này')
 const id = m[1], b = c.body as Fields
 if (c.method === 'GET' && !id) {
  let lawyers: Fields[] = d.isDemo(a) ? d.demoLawyers(c.db) : []
  if (a.role === 'admin') {
   const users = await d.handleAuth(at(c, 'GET', '/api/v2/admin/users'))
   lawyers = ((users?.body as Fields)?.items || []).filter((u: Fields) => !u.disabled && u.roles.includes('lawyer')).map((u: Fields) => ({id: u.id, name: u.displayName, specializations: u.specializations}))
  }
  const items = requests(c, d).filter(r => a.role === 'admin' || r.handlerId === a.userId)
  return {status: 200, body: {role: a.role, me: a.userId, lawyers, canSwitch: a.role === 'lawyer' && !!d.enterLawyer && d.isDemo(a),
   items: items.map(r => ({id: r.id, code: String(r.id).slice(0, 8), status: r.status, statusLabel: STATUS[r.status] || r.status, specialization: r.specialization, handlerId: r.handlerId, createdAt: r.createdAt, updatedAt: r.updatedAt, content: r.content}))}}
 }
 if (c.method === 'GET') {
  const r = run(c, d, 'GET', '/api/v2/cases/' + id)
  return {status: 200, body: {id: r.id, messages: r.messages.map((x: Fields) => ({id: x.id, content: x.content, createdAt: x.createdAt, from: x.authorId === a.userId ? 'lawyer' : 'customer'}))}}
 }
 if (c.method !== 'POST') throw new d.HttpError(405, 'Method not allowed')
 if (!id) {
  if (b.operation !== 'switch' || a.role !== 'lawyer' || !d.enterLawyer || !d.isDemo(a)) throw new d.HttpError(403, 'Permission denied')
  if (!d.demoLawyers(c.db).some(x => x.id === b.lawyerId)) throw new d.HttpError(422, 'Unknown lawyer')
  return {status: 200, body: {ok: true}, headers: {'set-cookie': d.enterLawyer(c, b.lawyerId)}}
 }
 const r = requests(c, d).find(x => x.id === id), path = '/api/v2/cases/' + id
 if (!r) throw new d.HttpError(404, 'Không tìm thấy hồ sơ')
 if (a.role === 'admin') {
  if (b.operation === 'assign') run(c, d, 'POST', path + '/assign', {handlerId: b.lawyerId})
  else if (b.operation === 'complete') run(c, d, 'POST', path + '/status', {status: 'completed'})
  else throw new d.HttpError(422, 'Unknown operation')
 } else {
  if (r.handlerId !== a.userId) throw new d.HttpError(403, 'Hồ sơ chưa được quản lý giao cho bạn')
  if (b.operation === 'accept') run(c, d, 'POST', path + '/accept')
  else if (b.operation === 'reply') {
   const draft = run(c, d, 'POST', path + '/guest', {content: b.content})
   run(c, d, 'POST', `${path}/guest/${draft.id}/send`, {content: b.content.trim(), confirmed: true})
  } else if (b.operation === 'finish') run(c, d, 'POST', path + '/status', {status: 'waiting_review'})
  else throw new d.HttpError(422, 'Unknown operation')
 }
 return {status: 200, body: {ok: true}}
}
