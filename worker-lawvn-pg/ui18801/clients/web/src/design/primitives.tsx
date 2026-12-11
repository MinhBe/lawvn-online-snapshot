import type { ButtonHTMLAttributes, HTMLAttributes, SelectHTMLAttributes, ReactNode } from 'react'
export function Surface({children,className='',...props}:HTMLAttributes<HTMLDivElement>){return <div {...props} className={'lv-surface '+className}>{children}</div>}
export function Action({children,className='',variant='quiet',...props}:ButtonHTMLAttributes<HTMLButtonElement>&{variant?:'quiet'|'primary'|'outline'}){return <button type="button" {...props} className={'lv-action lv-action--'+variant+' '+className}>{children}</button>}
export function SelectControl({children,className='',...props}:SelectHTMLAttributes<HTMLSelectElement>){return <select {...props} className={'lv-select '+className}>{children}</select>}
export function StatusPill({tone='neutral',children}:{tone?:'neutral'|'success'|'warning'|'danger'|'info';children:ReactNode}){return <span className={'lv-status lv-status--'+tone}>{children}</span>}
export function ResponsiveGroup({children,className='',...props}:HTMLAttributes<HTMLDivElement>){return <div {...props} className={'lv-responsive-group '+className}>{children}</div>}
