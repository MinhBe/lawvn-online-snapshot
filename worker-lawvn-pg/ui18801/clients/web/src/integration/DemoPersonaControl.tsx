import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react'
import { fetchPersona, selectPersona, roleLabels, type DemoRole } from './persona-client'
import { Icon } from '../shared/icons'

const order: DemoRole[] = ['customer', 'lawyer', 'admin', 'audit', 'soc', 'dev']
const labels: Record<DemoRole, string> = { ...roleLabels, customer: 'Khách', admin: 'Quản lý' }

export default function DemoPersonaControl({ collapsed = false }: { collapsed?: boolean }) {
  const [role, setRole] = useState<DemoRole | ''>('')
  const [busy, setBusy] = useState(false)
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const id = useId()
  useEffect(() => {
    let live = true
    fetchPersona().then(s => { if (live) setRole(s?.role ?? '') })
      .catch(() => { if (live) setError('Không tải được phiên demo') })
    return () => { live = false }
  }, [])
  const close = (restore = false) => {
    setOpen(false)
    if (restore) trigger.current?.focus()
  }
  useEffect(() => {
    if (!open) return
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', outside)
    const target = panel.current?.querySelector<HTMLButtonElement>('[aria-current="true"]') ?? panel.current?.querySelector<HTMLButtonElement>('button')
    target?.focus()
    return () => document.removeEventListener('pointerdown', outside)
  }, [open])
  async function change(next: DemoRole) {
    if (busy) return
    if (next === role) { close(true); return }
    setBusy(true)
    setError('')
    try { await selectPersona(next) }
    catch { setError('Không chuyển được vai trò. Thử lại.'); setBusy(false) }
  }
  function keys(e: KeyboardEvent<HTMLDivElement>) {
    if (!open) return
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(true); return }
    if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return
    const buttons = Array.from(panel.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? [])
    if (!buttons.length) return
    e.preventDefault()
    const i = buttons.indexOf(document.activeElement as HTMLButtonElement)
    const next = e.key === 'Home' ? 0 : e.key === 'End' ? buttons.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length
    buttons[next]?.focus()
  }
  return <div className="lv-role-footer" ref={root} onKeyDown={keys}>
    <button ref={trigger} type="button" className="lv-role-trigger" data-testid="law-role-trigger" aria-label="Đổi vai trò" aria-expanded={open} aria-controls={id} title={role ? labels[role] : 'Chọn vai trò'} onClick={() => open ? close(true) : setOpen(true)}>
      <Icon name="user" size={22}/>
      {!collapsed && <><span className="lv-role-name">{role ? labels[role] : 'Vai trò'}</span><Icon name="chevR" size={18}/></>}
    </button>
    {open && <div id={id} className="lv-role-popover" ref={panel} aria-label="Chọn vai trò" aria-busy={busy}>
      <div className="lv-role-title">Chuyển vai trò</div>
      {order.map(r => <button type="button" key={r} data-role-choice={r} aria-current={role === r ? 'true' : undefined} disabled={busy} className="lv-role-choice" onClick={() => void change(r)}>
        <Icon name="user" size={18}/><span>{labels[r]}</span>{role === r && <Icon name="check" size={16}/>}
      </button>)}
      {error && <p role="alert" className="lv-role-error">{error}</p>}
    </div>}
    {!open && error && <span role="status" className="lv-role-error" title={error}>{collapsed ? '!' : error}</span>}
  </div>
}
