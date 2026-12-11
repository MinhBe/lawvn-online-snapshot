import { useCallback, useEffect, useState } from 'react'
import './unified.css'
// Customer requests sent with /luatsu: the manager assigns a lawyer, that lawyer accepts and handles the case. Real data, not the sample SOC records.
type Item = { id: string; code: string; status: string; statusLabel: string; specialization: string; handlerId: string | null; createdAt: string; content: string | null }
type Lawyer = { id: string; name: string; specializations?: string[] }
type State = { role: 'admin' | 'lawyer'; me: string; lawyers: Lawyer[]; canSwitch: boolean; items: Item[] }
type Message = { id: string; content: string; createdAt: string; from: 'lawyer' | 'customer' }
const SPEC: Record<string, string> = { insurance: 'Bảo hiểm', maternity: 'Thai sản', labor: 'Lao động' }
const TONE: Record<string, string> = { pending: 'high', assigned: 'medium', working: 'medium', waiting_review: 'medium', completed: 'low' }
const time = (s: string) => new Date(s).toLocaleString('vi-VN', { dateStyle: 'short', timeStyle: 'short' })
async function api<T>(path: string, body?: object): Promise<T> {
  const r = await fetch('/api/lawcases' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : { cache: 'no-store' })
  const x = await r.json()
  if (!r.ok) throw Error(x.detail || 'Không tải được dữ liệu')
  return x
}
export function LawCases() {
  const [data, setData] = useState<State>(), [err, setErr] = useState(''), [busy, setBusy] = useState(false)
  const [filter, setFilter] = useState('all'), [selected, setSelected] = useState(''), [lawyer, setLawyer] = useState(''), [reply, setReply] = useState(''), [messages, setMessages] = useState<Message[]>([])
  const load = useCallback(() => api<State>('').then(x => setData(x)).catch(e => setErr(e.message)), [])
  useEffect(() => { void load(); const t = window.setInterval(() => void load(), 10000); return () => clearInterval(t) }, [load])
  const rows = data?.items.filter(x => filter === 'all' || x.status === filter) ?? [], item = rows.find(x => x.id === selected) ?? rows[0]
  const id = item?.id ?? '', readable = data?.role === 'lawyer' && !!item && item.content !== null, stamp = item?.status
  const loadMessages = useCallback(() => readable ? api<{ messages: Message[] }>('/' + id).then(x => setMessages(x.messages)).catch(e => setErr(e.message)) : Promise.resolve(setMessages([])), [id, readable])
  useEffect(() => { void loadMessages() }, [loadMessages, stamp])
  useEffect(() => { setLawyer(''); setReply('') }, [id])
  if (!data) return <div className={err ? 'law-error' : 'law-empty'}>{err || 'Đang tải hồ sơ…'}</div>
  const act = async (path: string, body: object) => {
    setBusy(true); setErr('')
    try { await api(path, body); setReply(''); await load(); await loadMessages() } catch (e) { setErr(e instanceof Error ? e.message : String(e)) } finally { setBusy(false) }
  }
  const name = (x: string | null) => data.lawyers.find(l => l.id === x)?.name ?? (x ? 'Luật sư' : 'Chưa giao')
  const kpis: [string, string][] = data.role === 'admin' ? [['pending', 'Chờ phân công'], ['assigned', 'Chờ luật sư nhận'], ['working', 'Đang xử lý'], ['waiting_review', 'Chờ xác nhận']] : [['assigned', 'Mới được giao'], ['working', 'Đang xử lý'], ['waiting_review', 'Chờ quản lý xác nhận'], ['completed', 'Hoàn tất']]
  return <div className="law-page">
    {err && <div className="law-error" role="alert">{err}</div>}
    {data.canSwitch && <label className="law-field">Đang làm việc với tư cách<select aria-label="Chọn luật sư" value={data.me} disabled={busy} onChange={e => void act('', { operation: 'switch', lawyerId: e.target.value })}>{data.lawyers.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}</select></label>}
    <div className="law-kpis">{kpis.map(([k, label]) => <button key={k} className={'law-kpi ' + (filter === k ? 'active' : '')} onClick={() => setFilter(filter === k ? 'all' : k)}><small>{label}</small><strong>{data.items.filter(x => x.status === k).length}</strong></button>)}</div>
    <div className="law-split">
      <section className="law-panel"><header><div><h2>{data.role === 'admin' ? 'Yêu cầu từ khách' : 'Hồ sơ được giao cho tôi'}</h2><p>Khách gửi bằng lệnh /luatsu</p></div></header><div className="law-panel-body">
        {rows.length ? rows.map(x => <button key={x.id} className={'law-list-row ' + (x.id === id ? 'active' : '')} onClick={() => setSelected(x.id)}><span><b>Hồ sơ {x.code}</b><small>{SPEC[x.specialization] ?? 'Chung'} · {time(x.createdAt)}{data.role === 'admin' ? ' · ' + name(x.handlerId) : ''}</small></span><span className={'law-risk ' + (TONE[x.status] ?? '')}><i />{x.statusLabel}</span></button>) : <div className="law-empty">Chưa có hồ sơ nào.</div>}
      </div></section>
      {item && <section className="law-panel"><header><div><h2>Hồ sơ {item.code}</h2><p>{item.statusLabel}</p></div></header><div className="law-panel-body">
        {data.role === 'admin' ? <>
          <div className="law-callout">Lĩnh vực: {SPEC[item.specialization] ?? 'Chung'}. Nội dung của khách chỉ mở cho luật sư đã nhận hồ sơ.</div>
          <p className="law-sub">Luật sư phụ trách: {name(item.handlerId)}</p>
          {item.status === 'pending' && <><label className="law-field">Chuyển cho luật sư<select aria-label="Chuyển cho luật sư" value={lawyer} onChange={e => setLawyer(e.target.value)}><option value="">Chọn luật sư…</option>{data.lawyers.map(l => <option key={l.id} value={l.id}>{l.name}{l.specializations?.length ? ' · ' + l.specializations.map(s => SPEC[s] ?? s).join(', ') : ''}</option>)}</select></label>
            <div className="law-actions"><button className="btn primary" disabled={busy || !lawyer} onClick={() => void act('/' + id, { operation: 'assign', lawyerId: lawyer })}>Chuyển hồ sơ</button></div></>}
          {item.status === 'waiting_review' && <div className="law-actions"><button className="btn primary" disabled={busy} onClick={() => void act('/' + id, { operation: 'complete' })}>Xác nhận hoàn tất</button></div>}
        </> : <>
          {item.status === 'assigned' && <><div className="law-callout">Quản lý đã giao hồ sơ này cho bạn. Tiếp nhận để xem nội dung của khách.</div><div className="law-actions"><button className="btn primary" disabled={busy} onClick={() => void act('/' + id, { operation: 'accept' })}>Tiếp nhận hồ sơ</button></div></>}
          {messages.map(m => <div key={m.id} className="law-callout"><b>{m.from === 'lawyer' ? 'Luật sư' : 'Khách'}</b> · {time(m.createdAt)}<div style={{ whiteSpace: 'pre-wrap', marginTop: 4 }}>{m.content}</div></div>)}
          {item.status === 'working' && <><label className="law-field">Trả lời khách<textarea aria-label="Trả lời khách" rows={5} maxLength={20000} value={reply} onChange={e => setReply(e.target.value)} placeholder="Nội dung gửi cho khách…" /></label>
            <div className="law-actions"><button className="btn primary" disabled={busy || !reply.trim()} onClick={() => void act('/' + id, { operation: 'reply', content: reply })}>Gửi cho khách</button><button className="btn" disabled={busy || !messages.some(m => m.from === 'lawyer')} onClick={() => void act('/' + id, { operation: 'finish' })}>Đã xử lý xong</button></div></>}
        </>}
      </div></section>}
    </div>
  </div>
}
