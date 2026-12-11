/** Type-checked V5.5 feature primitives. Legacy renderers delegate to this public seam. */
namespace LawVNProduct {
 export type Scheme='light'|'dark'
 export type Attachment={file:File;url:string|null}
 export type SafeStorage=Pick<Storage,'getItem'|'setItem'|'removeItem'>
 export interface Preferences{role:string;locale:'vi'|'en'|'zh';features:string[]}
 export function applyTheme(theme:unknown,store:SafeStorage,root:HTMLElement,meta:HTMLMetaElement|null):Scheme{
  const scheme:Scheme=theme==='dark'?'dark':'light'
  root.dataset.theme=scheme
  try{store.setItem('lawvn-theme',scheme)}catch{}
  if(meta)meta.content=scheme==='dark'?'#202020':'#ffffff'
  return scheme
 }
 export function restorePreferences(store:SafeStorage,roles:readonly string[]):Preferences|null{
  try{
   const input:unknown=JSON.parse(store.getItem('lawvn-preferences')||'null')
   if(!input||typeof input!=='object')return null
   const v=input as Record<string,unknown>
   const old=typeof v.role==='string'?v.role:''
   const role=['anonymous','guest','guest_vip','user'].includes(old)?'customer':old
   if(!roles.includes(role))return null
   return {role,locale:v.locale==='en'||v.locale==='zh'?v.locale:'vi',features:Array.isArray(v.features)?v.features.filter((x):x is string=>typeof x==='string'):[]}
  }catch{return null}
 }
 export function fitComposer(e:HTMLTextAreaElement,max=165):void{e.style.height='34px';e.style.height=Math.min(e.scrollHeight,max)+'px'}
 export function calendarDays(from:string,to:string):number|null{
  if(!/^\d{4}-\d{2}-\d{2}$/.test(from)||!/^\d{4}-\d{2}-\d{2}$/.test(to))return null
  const a=Date.parse(from+'T00:00:00Z'),b=Date.parse(to+'T00:00:00Z')
  if(!Number.isFinite(a)||!Number.isFinite(b)||new Date(a).toISOString().slice(0,10)!==from||new Date(b).toISOString().slice(0,10)!==to)return null
  return Math.round((b-a)/86400000)
 }
 export function appendAttachments(target:Attachment[],files:Iterable<File>,makeURL:(file:File)=>string,limit=8):{added:number;truncated:boolean}{
  let added=0;let truncated=false
  for(const file of files){if(target.length>=limit){truncated=true;break}const url=/^(audio|image|video)\//.test(file.type)?makeURL(file):null;target.push({file,url});added++}
  return {added,truncated}
 }
 export function releaseAttachments(files:readonly Attachment[],revoke:(url:string)=>void):void{for(const a of files)if(a.url)revoke(a.url)}
}
