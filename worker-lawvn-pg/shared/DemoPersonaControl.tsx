import { useEffect, useState } from 'react'
import { fetchPersona, selectPersona, roleLabels, type DemoRole } from './persona-client'

export default function DemoPersonaControl() {
  const [role, setRole] = useState<DemoRole | ''>('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    fetchPersona().then(p => { if (active) setRole(p?.role ?? '') }).catch(() => { if (active) setError('Không tải được phiên demo') })
    return () => { active = false }
  }, [])
  const change = async (next: DemoRole) => {
    setBusy(true); setError('')
    try { await selectPersona(next) } catch { setError('Không chuyển được nhân vật'); setBusy(false) }
  }
  return <div className="lawvn-demo-persona" style={{display:'flex',alignItems:'center',gap:6,minWidth:0}}>
    <select aria-label="Nhân vật demo" title="Chuyển nhân vật demo nội bộ" value={role} disabled={busy} onChange={e=>void change(e.target.value as DemoRole)} style={{maxWidth:'min(24vw,160px)',border:'1px solid currentColor',borderRadius:6,padding:'4px 6px',background:'transparent',color:'inherit',font:'inherit'}}>
      <option value="" disabled>Nhân vật</option>
      {Object.entries(roleLabels).map(([id,label])=><option key={id} value={id}>{label}</option>)}
    </select>
    <a href="/hieu-he-thong/" title="Hiểu về hệ thống" aria-label="Hiểu về hệ thống" style={{fontSize:12,color:'inherit',whiteSpace:'nowrap'}}>Hệ thống</a>
    {error && <span role="alert" title={error} style={{fontSize:11}}>Lỗi phiên</span>}
  </div>
}
