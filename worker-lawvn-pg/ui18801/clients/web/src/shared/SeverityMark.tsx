import './kit.css'

const WORD = { critical: 'Nghiêm trọng', high: 'Cao (High)', medium: 'Trung bình (Medium)', low: 'Thấp (Low)' } as const

/** A case's priority as a coloured square and its word. */
export function SeverityMark({ level, className }: { level: string; className?: string }) {
  const known = level in WORD
  return (
    <span className={`sev-mark ${known ? level : 'unknown'}${className ? ` ${className}` : ''}`} title={known ? `${WORD[level as keyof typeof WORD]} priority` : 'Chưa rõ mức độ'}>
      <span className="sev-box" aria-hidden="true" />
      {known ? WORD[level as keyof typeof WORD] : 'Chưa rõ'}
    </span>
  )
}
