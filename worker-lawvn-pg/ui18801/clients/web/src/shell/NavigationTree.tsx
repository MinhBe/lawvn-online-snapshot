import { useEffect, useMemo, useState } from 'react'
import { Icon } from '../shared/icons'
import type { NavItem } from './consoleNav'
import { NAV_TREE, ALIASES, isActive, TREE_PREFS, RESET_TREE, type Leaf, type Workspace } from './navigationSchema'
import './navigationTree.css'
type Props={items:NavItem[];current:string;search:string;valid:boolean;userId?:string;collapsed:boolean;onExpand:()=>void;onGo:(key:string,options?:{search?:string})=>void;needsYou:number;openCases:number}
type Open={root:string;groups:string[]}
function read(key:string):Open{try{const v=JSON.parse(localStorage.getItem(key)??'{}');return{root:typeof v.root==='string'?v.root:'',groups:Array.isArray(v.groups)?v.groups.filter((x:unknown)=>typeof x==='string'):[]}}catch{return{root:'',groups:[]}}}
function count(p:Props,l:Leaf){return l.route==='home'?p.needsYou:l.route==='cases'?p.openCases:0}
export default function NavigationTree(p:Props){
 const storage=TREE_PREFS+'.'+(p.userId??'local-demo')
 const [open,setOpen]=useState<Open>(()=>read(storage))
 const tree=useMemo(()=>{
  const byKey=new Map(p.items.map(item=>[item[2],item]))
  const configured=new Set([...Object.keys(ALIASES),...NAV_TREE.flatMap(w=>w.groups.flatMap(g=>g.leaves.map(l=>l.route)))])
  const result:Workspace[]=NAV_TREE.map(w=>({...w,groups:w.groups.map(g=>({...g,leaves:g.leaves.filter(l=>byKey.has(l.route))})).filter(g=>g.leaves.length)}))
  const extra=p.items.filter(item=>!configured.has(item[2])).map(([icon,label,route])=>({id:route,route,label,icon}))
  if(extra.length)result[2].groups.push({id:'extensions',label:'Mở rộng',icon:'fork',leaves:extra})
  return result.filter(w=>w.groups.length)
 },[p.items])
 const active=tree.flatMap(w=>w.groups.map(g=>({w,g}))).find(({g})=>p.valid&&g.leaves.some(l=>isActive(l,p.current,p.search)))
 const wid=active?.w.id,gid=active?.g.id
 const routeToken=p.current+'|'+['scope','kind','view'].map(k=>new URLSearchParams(p.search).get(k)??'').join('|')
 useEffect(()=>{if(wid&&gid)setOpen(o=>({root:wid,groups:[...new Set([...o.groups,wid+'/'+gid])]}))},[wid,gid,routeToken])
 useEffect(()=>{try{localStorage.setItem(storage,JSON.stringify(open))}catch{/* private mode */}},[storage,open])
 useEffect(()=>{const reset=()=>setOpen({root:wid??'',groups:wid&&gid?[wid+'/'+gid]:[]});window.addEventListener(RESET_TREE,reset);return()=>window.removeEventListener(RESET_TREE,reset)},[wid,gid])
 const toggle=(key:string)=>setOpen(o=>({...o,groups:o.groups.includes(key)?o.groups.filter(k=>k!==key):[...o.groups,key]}))
 return <div className="law-nav-tree" data-testid="law-nav-tree">
  {tree.map(w=><section key={w.id} className="law-nav-workspace" data-workspace={w.id}>
   <button className={'law-nav-folder law-nav-root'+(wid===w.id?' contains-active':'')} type="button" title={w.label} aria-label={w.label} aria-expanded={!p.collapsed&&open.root===w.id} onClick={()=>{setOpen(o=>({...o,root:p.collapsed?w.id:o.root===w.id?'':w.id}));if(p.collapsed)p.onExpand()}}>
    <span className={'law-nav-symbol '+w.id}><Icon name={w.icon} size={17}/></span>{!p.collapsed&&<><span className="law-nav-label">{w.label}</span><Icon name={open.root===w.id?'chevD':'chevR'} size={13}/></>}
   </button>
   {!p.collapsed&&open.root===w.id&&<div className="law-nav-groups">{w.groups.map(g=>{const key=w.id+'/'+g.id,expanded=open.groups.includes(key);return <div className="law-nav-group" key={key}>
    <button className={'law-nav-folder law-nav-group-button'+(wid===w.id&&gid===g.id?' contains-active':'')} type="button" aria-expanded={expanded} aria-label={'Nhóm '+g.label} onClick={()=>toggle(key)}><Icon name={g.icon} size={15}/><span className="law-nav-label">{g.label}</span><Icon name={expanded?'chevD':'chevR'} size={12}/></button>
    {expanded&&<div className="law-nav-leaves">{g.leaves.map(l=>{const selected=p.valid&&isActive(l,p.current,p.search),n=count(p,l);return <button key={l.id} type="button" title={l.label} data-nav-route={l.route} data-nav-view={l.id} className={'law-nav-leaf'+(selected?' active':'')} aria-current={selected?'page':undefined} onClick={()=>p.onGo(l.route,{search:l.search??''})}><Icon name={l.icon} size={14}/><span className="law-nav-label">{l.label}</span>{n>0&&<span className="law-nav-count">{Math.min(n,99)}{n>99?'+':''}</span>}</button>})}</div>}
   </div>})}</div>}
  </section>)}
 </div>
}
