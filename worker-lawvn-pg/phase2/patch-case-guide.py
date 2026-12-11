from pathlib import Path
import re,json,hashlib
S=Path(__file__).resolve().parent.parent
def edit(rel,fn):
 p=S/rel;s=p.read_text(encoding='utf-8');n=fn(s);assert n!=s,rel;p.write_text(n,encoding='utf-8');print('PATCH',rel,flush=True)
def once(s,a,b):
 assert s.count(a)==1,(a[:90],s.count(a));return s.replace(a,b,1)
def cases(s):
 s=once(s,"import {randomUUID} from 'node:crypto'","import {randomUUID} from 'node:crypto'\nimport {captureCaseContext,readCaseContext,appendCaseReply,notifyEvent} from './case-scope.ts'")
 s=once(s,".run(randomUUID(),a.tenantId,kind,id,t)}",".run(randomUUID(),a.tenantId,kind,id,t);notifyEvent(d,a,id,kind)}")
 s=once(s," event(d,a,id,'CASE_CREATED')"," if(v.customerId&&v.conversationId)captureCaseContext(d,a,id,v.conversationId)\n event(d,a,id,'CASE_CREATED')")
 s=once(s,"messages:r.conversation_id?listMessages(d,a.tenantId,r.conversation_id):[]","...(r.conversation_id?readCaseContext(d,a,r.id,r.conversation_id):{contextStatus:'not-applicable',messages:[]})")
 s=once(s,"const mid=addMessage(d,a,r.conversation_id,g.content);","const mid=addMessage(d,a,r.conversation_id,g.content);appendCaseReply(d,r.id,mid);")
 s=once(s,"(week=? OR status IN('pending','assigned','working','waiting_review')) ORDER BY created_at DESC LIMIT 1000\").all(a.tenantId,week)","(week=? OR (week<? AND status IN('pending','assigned','working','waiting_review'))) AND (?<>'customer' OR customer_id=?) ORDER BY created_at DESC LIMIT 1000\").all(a.tenantId,week,week,a.role,a.userId)")
 s=once(s,"SELECT * FROM tasks WHERE tenant_id=? ORDER BY created_at DESC LIMIT 500').all(a.tenantId)","SELECT * FROM tasks WHERE tenant_id=? AND (?=\\'admin\\' OR original_sender_id=? OR (recipient_role=? AND (recipient_id IS NULL OR recipient_id=?))) ORDER BY created_at DESC LIMIT 500').all(a.tenantId,a.role,a.userId,a.role,a.userId)")
 # Filter before LIMIT, preserving role + specialization semantics.
 s=once(s,"WHERE tenant_id=? AND status IN('pending','assigned') ORDER BY created_at DESC LIMIT 500\").all(a.tenantId)","WHERE tenant_id=? AND status IN('pending','assigned') AND (?='admin' OR (recipient_role=? AND (handler_id IS NULL OR handler_id=?) AND (specialization='' OR specialization IN (SELECT value FROM json_each(?))))) ORDER BY created_at DESC LIMIT 500\").all(a.tenantId,a.role,a.role,a.userId,JSON.stringify(a.specializations))")
 # Conversation title and owner access. Deletion prohibited for CASE-linked data.
 a=" const conv=p.match(/^\\/api\\/v2\\/conversations\\/([^/]+)\\/messages$/)"
 b=""" const cvDetail=p.match(/^\\/api\\/v2\\/conversations\\/([^/]+)$/)
 if(cvDetail){
  const cv=conversation(d,a,cvDetail[1])
  if(m==='PATCH'){
   only(c.body,['title']);const title=str(c.body.title,'title',200)
   return tx(d,()=>{d.prepare('UPDATE conversations SET title=? WHERE id=? AND tenant_id=? AND owner_id=?').run(title,cv.id,a.tenantId,a.userId);event(d,a,cv.id,'CONVERSATION_RENAMED');return reply(200,{id:cv.id,title})})
  }
  if(m==='DELETE'){
   only(c.body,['confirmed']);if(c.body.confirmed!==true)throw new HttpError(422,'Explicit confirmation required')
   return tx(d,()=>{if(d.prepare('SELECT id FROM cases WHERE tenant_id=? AND conversation_id=?').get(a.tenantId,cv.id))throw new HttpError(409,'Conversation retained for CASE history')
    d.prepare('DELETE FROM messages WHERE tenant_id=? AND conversation_id=?').run(a.tenantId,cv.id)
    d.prepare('DELETE FROM conversations WHERE id=? AND tenant_id=? AND owner_id=?').run(cv.id,a.tenantId,a.userId);event(d,a,cv.id,'CONVERSATION_DELETED');return reply(200,{id:cv.id,deleted:true})})
  }
 }
"""+a
 s=once(s,a,b)
 return s
edit('phase2/cases.ts',cases)
def server(s):
 s=once(s,"import {migrateGovernance,handleGovernance} from './governance.ts'","import {migrateGovernance,handleGovernance} from './governance.ts'\nimport {migrateCaseScope,handleNotifications} from './case-scope.ts'\nimport {guideAsset} from './guide.ts'")
 s=once(s,"['governance-r1',migrateGovernance]]","['governance-r1',migrateGovernance],['case-scope-r2',migrateCaseScope]]")
 # Existing migration recording becomes atomic; new migration additive. No data seeding.
 s=once(s,"    fn(db)\n    db.prepare('INSERT INTO schema_migrations(name,applied_at) VALUES(?,?)').run(name,new Date().toISOString())","    db.exec('BEGIN IMMEDIATE')\n    try{fn(db);db.prepare('INSERT INTO schema_migrations(name,applied_at) VALUES(?,?)').run(name,new Date().toISOString());db.exec('COMMIT')}catch(e){db.exec('ROLLBACK');throw e}")
 s=once(s,"[handleCases,handleData,handleGovernance,handleIntegration]","[handleCases,handleData,handleGovernance,handleNotifications,handleIntegration]")
 s=once(s,"   // Legacy capability assets and Explainer remain source artifacts, not operational routes.","""   if(p==='/hieu-he-thong'){redirect(res,'/hieu-he-thong/'+url.search);return}
   if(p.startsWith('/hieu-he-thong/')){
    // Guide content contains only reviewed instructional assets. Session and
    // privileges are resolved by the same operational authentication API.
    const name=guideAsset(p.slice('/hieu-he-thong/'.length))
    if(!name)throw new HttpError(404,'Guide asset unavailable')
    res.setHeader('cache-control','no-store')
    staticFile(res,req,path.join(root,'explainer','hieu-he-thong'),name);return
   }
   // Legacy capability assets remain source artifacts, not operational routes.""")
 s=once(s,"res.setHeader('cache-control',html?'no-store':'private, max-age=300')","res.setHeader('cache-control',html||base.endsWith('hieu-he-thong')?'no-store':'private, max-age=300')")
 s=once(s,"release:'LAWVN-phase2-local'","release:'LAWVN-phase2-unified'")
 return s
edit('phase2/server.ts',server)
# Strict allowlist from verified accepted guide: no arbitrary path access or raw files.
G=S/'explainer/hieu-he-thong'
files={p.name:p.name for p in G.iterdir() if p.is_file() and p.suffix in ('.html','.js','.css')};files['']='index.html';files['api/course']='data.json'
for p in (G/'lessons').glob('*.json'):files['api/lessons/'+p.stem]='lessons/'+p.name
for p in (G/'assets').iterdir():
 if p.is_file() and p.suffix in ('.css','.woff2','.woff','.ttf'):files['assets/'+p.name]='assets/'+p.name
assert len([k for k in files if k.startswith('api/lessons/')])==75
(S/'phase2/guide.ts').write_text("const guideFiles:Readonly<Record<string,string>>="+json.dumps(files,indent=2)+"\nexport function guideAsset(rel:string):string|null{return Object.hasOwn(guideFiles,rel)?guideFiles[rel]:null}\n",encoding='utf-8')
# Operational client: exact same visual guide, real backend grants only.
(S/'explainer/src/persona-client.ts').write_text("""export const roleLabels={customer:'Khách',lawyer:'Luật sư',admin:'Quản lý',soc:'SOC',audit:'Kiểm thử',dev:'Dữ liệu'} as const
export type DemoRole=keyof typeof roleLabels
export interface PersonaSession{role:DemoRole;roles:DemoRole[]}
export const workspaceRoutes:Record<DemoRole,string>={customer:'/customer/',lawyer:'/workspace/kanban',admin:'/workspace/kanban',soc:'/workspace/alerts',audit:'/workspace/assessments',dev:'/workspace/documents'}
export function isDemoRole(v:unknown):v is DemoRole{return typeof v==='string'&&Object.hasOwn(roleLabels,v)}
export async function fetchPersona():Promise<PersonaSession|null>{
 const r=await fetch('/api/auth/session',{credentials:'same-origin',cache:'no-store'})
 if(r.status===401)return null
 if(!r.ok)throw Error('Session unavailable')
 const d=await r.json()
 if(!isDemoRole(d.role)||!Array.isArray(d.roles)||!d.roles.every(isDemoRole)||!d.roles.includes(d.role))throw Error('Invalid session')
 return {role:d.role,roles:d.roles}
}
export async function selectPersona(role:DemoRole):Promise<void>{
 const s=await fetchPersona();if(!s||!s.roles.includes(role))throw Error('Permission denied')
 if(s.role!==role){
  const r=await fetch('/api/auth/role',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',body:JSON.stringify({role})})
  if(!r.ok)throw Error('Role unavailable')
  const next=await r.json();if(next.role!==role)throw Error('Session mismatch')
 }
 window.location.assign(workspaceRoutes[role])
}
""",encoding='utf-8')
def guide(s):
 s=once(s,"let current:DemoRole|null=null,busy=false;","let current:DemoRole|null=null,busy=false,granted:DemoRole[]=[];")
 s=once(s,"roles.find(([id])=>id===current)?.[1]||(hint?'Đã chọn: '+roles.find(([id])=>id===hint)?.[1]:'Chọn vai trò')","roles.find(([id])=>id===current)?.[1]||'Đăng nhập'")
 s=once(s,"for(const [id,label] of roles){","if(!current){const login=h('a','guide-role-option','Đăng nhập vào LAWVN');login.href='/';panel.append(login)}\n  for(const [id,label] of roles){")
 s=once(s,"b.type='button';b.dataset.roleChoice=id;","b.type='button';b.dataset.roleChoice=id;b.disabled=!granted.includes(id);if(b.disabled)b.title='Vai trò chưa được cấp quyền';")
 s=once(s,"current=s?.role??null;refresh();","current=s?.role??null;granted=s?.roles??[];refresh();")
 s=once(s,".querySelectorAll('button'));const i=",".querySelectorAll('button:not(:disabled), a[href]'));if(!links.length)return;const i=")
 s=s.replace("panel.querySelector(\"button\")","panel.querySelector<HTMLElement>('button:not(:disabled),a[href]')").replace("panel.querySelector<HTMLElement>('button')","panel.querySelector<HTMLElement>('button:not(:disabled),a[href]')")
 # Remove dead role query hint completely; URL is never a grant.
 s=s.replace(" const value=new URLSearchParams(location.search).get('role');\n const hint:DemoRole|null=isDemoRole(value)?value:null;\n","").replace("fetchPersona, selectPersona, isDemoRole, type DemoRole","fetchPersona, selectPersona, type DemoRole")
 return s
edit('explainer/src/guide-role.ts',guide)
edit('explainer/src/guide-role.css',lambda s:s+"\n.guide-role-option:disabled{opacity:.45;cursor:not-allowed}.guide-role-option:disabled:hover{background:transparent}\n")
print('CASE_AND_GUIDE_PATCHED',flush=True)
