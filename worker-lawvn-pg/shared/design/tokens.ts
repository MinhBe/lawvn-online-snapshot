/** V5.5 design tokens. Brand chrome is neutral; semantic colors carry meaning. */
export type Scheme = 'light' | 'dark'
export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info'
export const typography = {ui:'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',mono:'"Roboto Mono", ui-monospace, monospace'} as const
export const radii = {sm:8,control:12,panel:15,pill:999} as const
export const spacing = [4,8,12,16,24,32,48] as const
export const colors = {
light:{bg:'#ffffff',panel:'#f8f8f8',surface:'#ffffff',soft:'#f4f4f5',soft2:'#ededee',line:'#e5e5e7',lineStrong:'#ccccd0',text:'#18181b',secondary:'#44444b',muted:'#686870',primary:'#161617',inverse:'#ffffff',focus:'#52525b',success:'#17643a',warning:'#805411',danger:'#b4232d',high:'#9b471b',info:'#315e91',violet:'#6651a1',shadow:'0 14px 48px rgba(0,0,0,.09)'},
dark:{bg:'#202020',panel:'#171717',surface:'#202020',soft:'#2c2c2c',soft2:'#353535',line:'#3b3b3b',lineStrong:'#55555a',text:'#f3f3f3',secondary:'#d0d0d2',muted:'#a9a9aa',primary:'#f4f4f4',inverse:'#171717',focus:'#d4d4d8',success:'#83cba0',warning:'#e6bd74',danger:'#ffa0a4',high:'#ffb588',info:'#a0bde6',violet:'#c6b7ed',shadow:'0 14px 52px rgba(0,0,0,.3)'}
} as const
export const themeKey='lawvn-theme'
export function readTheme(storage:Pick<Storage,'getItem'>):Scheme{try{return storage.getItem(themeKey)==='dark'?'dark':'light'}catch{return 'light'}}
export function saveTheme(storage:Pick<Storage,'setItem'>,scheme:Scheme):void{try{storage.setItem(themeKey,scheme)}catch{}}
export function serializeTheme():string{
 const css=(scheme:Scheme)=>Object.entries(colors[scheme]).map(([k,v])=>'--lv-'+k.replace(/[A-Z]/g,c=>'-'+c.toLowerCase())+':'+v+';').join('')
 return ':root{--lv-font:'+typography.ui+';--lv-mono:'+typography.mono+';--lv-radius-sm:8px;--lv-radius-control:12px;--lv-radius-panel:15px;--lv-radius-pill:999px;'+css('light')+'}\n:root[data-theme="dark"],.lawvn-v55.vg-dark{'+css('dark')+'}\n.lawvn-v55.vg-light{'+css('light')+'}\n'
}
