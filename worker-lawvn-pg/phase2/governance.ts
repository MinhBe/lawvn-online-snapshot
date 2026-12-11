import type {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {HttpError,reply,requireActor,requireRole,str,only,tx,now,type Ctx,type Actor,type Reply} from './contracts.ts'
type Row=Record<string,any>
const staff=['lawyer','admin','soc','audit','dev'] as const
export function migrateGovernance(db:DatabaseSync){
 db.exec("CREATE TABLE IF NOT EXISTS investigations(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),case_id TEXT REFERENCES cases(id),title TEXT NOT NULL,scope TEXT NOT NULL,hypothesis TEXT NOT NULL,evidence TEXT NOT NULL,verdict TEXT NOT NULL,version INTEGER NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS personal_memory(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),title TEXT NOT NULL,content TEXT NOT NULL,version INTEGER NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS agent_allocations(tenant_id TEXT NOT NULL REFERENCES tenants(id),user_id TEXT NOT NULL REFERENCES users(id),worker_limit INTEGER NOT NULL,budget_minor INTEGER NOT NULL,currency TEXT NOT NULL,model_allowlist_json TEXT NOT NULL,tool_allowlist_json TEXT NOT NULL,version INTEGER NOT NULL,updated_by TEXT NOT NULL REFERENCES users(id),updated_at TEXT NOT NULL,PRIMARY KEY(tenant_id,user_id)); CREATE TABLE IF NOT EXISTS governance_audit(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,object_id TEXT NOT NULL,event_type TEXT NOT NULL,created_at TEXT NOT NULL);")
}
function audit(d:DatabaseSync,a:Actor,id:string,event:string){d.prepare('INSERT INTO governance_audit VALUES(?,?,?,?,?,?)').run(randomUUID(),a.tenantId,a.userId,id,event,now())}
function view(r:Row){const {tenant_id,owner_id,...v}=r;return v}
function own(d:DatabaseSync,a:Actor,t:'investigations'|'personal_memory',id:string){const r=d.prepare('SELECT * FROM '+t+' WHERE id=? AND tenant_id=? AND owner_id=?').get(id,a.tenantId,a.userId) as Row|undefined;if(!r)throw new HttpError(404,'Object not granted');return r}
function integer(v:unknown,label:string,max:number){if(typeof v!=='number'||!Number.isSafeInteger(v)||v<0||v>max)throw new HttpError(422,'Invalid '+label);return v}
function allowlist(v:unknown,label:string){if(!Array.isArray(v)||v.length>100)throw new HttpError(422,'Invalid '+label);return [...new Set(v.map(x=>str(x,label,160)))]}
function assignedSocCase(d:DatabaseSync,a:Actor,id:string){if(id&&!d.prepare("SELECT id FROM cases WHERE id=? AND tenant_id=? AND recipient_role='soc' AND handler_id=? AND status IN('working','waiting_review','completed') AND customer_id IS NULL").get(id,a.tenantId,a.userId))throw new HttpError(403,'SOC CASE assignment required')}
export function handleGovernance(c:Ctx):Reply|null{
 const p=c.path,m=c.method,d=c.db
 if(!/^\/api\/v2\/(?:soc\/investigations|personal-memory|admin\/agent-allocations|agent-allocation|department-access)(?:\/|$)/.test(p))return null
 const a=requireActor(c)
 if(p==='/api/v2/soc/investigations'){
  requireRole(c,'soc')
  if(m==='GET')return reply(200,{runtimeStatus:'disconnected',items:(d.prepare('SELECT * FROM investigations WHERE tenant_id=? AND owner_id=? ORDER BY updated_at DESC').all(a.tenantId,a.userId) as Row[]).map(view)})
  if(m==='POST'){
   only(c.body,['caseId','title','scope','hypothesis','evidence','verdict']);const id=randomUUID(),t=now(),cid=str(c.body.caseId,'case',64,true);assignedSocCase(d,a,cid)
   const title=str(c.body.title,'title',200),scope=str(c.body.scope,'scope',8000),h=str(c.body.hypothesis,'hypothesis',10000,true),e=str(c.body.evidence,'evidence',20000,true),v=str(c.body.verdict,'verdict',10000,true)
   return tx(d,()=>{d.prepare('INSERT INTO investigations VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,cid||null,title,scope,h,e,v,1,'human-created',t,t);audit(d,a,id,'INVESTIGATION_CREATED');return reply(201,view(own(d,a,'investigations',id)))})
  }
 }
 const im=p.match(/^\/api\/v2\/soc\/investigations\/([^/]+)$/)
 if(im){
  requireRole(c,'soc');const r=own(d,a,'investigations',im[1]);if(m==='GET')return reply(200,view(r))
  if(m==='PATCH'){only(c.body,['expectedVersion','hypothesis','evidence','verdict']);if(c.body.expectedVersion!==r.version)throw new HttpError(409,'Version conflict')
   const h=c.body.hypothesis===undefined?r.hypothesis:str(c.body.hypothesis,'hypothesis',10000,true),e=c.body.evidence===undefined?r.evidence:str(c.body.evidence,'evidence',20000,true),v=c.body.verdict===undefined?r.verdict:str(c.body.verdict,'verdict',10000,true)
   return tx(d,()=>{d.prepare('UPDATE investigations SET hypothesis=?,evidence=?,verdict=?,version=version+1,updated_at=? WHERE id=? AND tenant_id=? AND owner_id=? AND version=?').run(h,e,v,now(),r.id,a.tenantId,a.userId,r.version);audit(d,a,r.id,'INVESTIGATION_UPDATED');return reply(200,view(own(d,a,'investigations',r.id)))})
  }
 }
 if(p==='/api/v2/personal-memory'){
  requireRole(c,...staff)
  if(m==='GET')return reply(200,{items:(d.prepare('SELECT * FROM personal_memory WHERE tenant_id=? AND owner_id=? ORDER BY updated_at DESC').all(a.tenantId,a.userId) as Row[]).map(view),learningRuntime:'disconnected'})
  if(m==='POST'){only(c.body,['title','content']);const id=randomUUID(),t=now(),title=str(c.body.title,'title',200),content=str(c.body.content,'content',20000);return tx(d,()=>{d.prepare('INSERT INTO personal_memory VALUES(?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,title,content,1,'human-created',t,t);audit(d,a,id,'PERSONAL_MEMORY_CREATED');return reply(201,view(own(d,a,'personal_memory',id)))})}
 }
 const pm=p.match(/^\/api\/v2\/personal-memory\/([^/]+)$/)
 if(pm){requireRole(c,...staff);const r=own(d,a,'personal_memory',pm[1]);if(m==='GET')return reply(200,view(r))
  if(m==='PATCH'){only(c.body,['expectedVersion','title','content']);if(c.body.expectedVersion!==r.version)throw new HttpError(409,'Version conflict')
   const title=c.body.title===undefined?r.title:str(c.body.title,'title',200),content=c.body.content===undefined?r.content:str(c.body.content,'content',20000)
   return tx(d,()=>{d.prepare('UPDATE personal_memory SET title=?,content=?,version=version+1,updated_at=? WHERE id=? AND tenant_id=? AND owner_id=? AND version=?').run(title,content,now(),r.id,a.tenantId,a.userId,r.version);audit(d,a,r.id,'PERSONAL_MEMORY_UPDATED');return reply(200,view(own(d,a,'personal_memory',r.id)))})
  }
 }
 if(p==='/api/v2/department-access'&&m==='GET'){
  requireRole(c,'dev','admin');return reply(200,{items:d.prepare("SELECT u.department,ur.role,count(DISTINCT u.id) AS grantedUsers FROM users u JOIN user_roles ur ON ur.user_id=u.id WHERE u.tenant_id=? AND u.disabled=0 AND ur.role<>'customer' GROUP BY u.department,ur.role ORDER BY u.department,ur.role").all(a.tenantId),scope:'aggregate read-only'})
 }
 function allocation(r:Row){return {userId:r.user_id,workerLimit:r.worker_limit,budgetMinor:r.budget_minor,currency:r.currency,modelAllowlist:JSON.parse(r.model_allowlist_json),toolAllowlist:JSON.parse(r.tool_allowlist_json),version:r.version,updatedAt:r.updated_at,runtimeStatus:'disconnected',enforcedAtExecution:false}}
 if(p==='/api/v2/agent-allocation'&&m==='GET'){
  requireRole(c,...staff);const r=d.prepare('SELECT * FROM agent_allocations WHERE tenant_id=? AND user_id=?').get(a.tenantId,a.userId) as Row|undefined;return reply(200,{allocation:r?allocation(r):null,runtimeStatus:'disconnected'})
 }
 if(p==='/api/v2/admin/agent-allocations'&&m==='GET'){requireRole(c,'admin');return reply(200,{items:(d.prepare('SELECT * FROM agent_allocations WHERE tenant_id=? ORDER BY updated_at DESC').all(a.tenantId) as Row[]).map(allocation),runtimeStatus:'disconnected'})}
 const al=p.match(/^\/api\/v2\/admin\/agent-allocations\/([^/]+)$/)
 if(al&&m==='PUT'){
  requireRole(c,'admin');const uid=al[1];only(c.body,['workerLimit','budgetMinor','currency','modelAllowlist','toolAllowlist','expectedVersion'])
  if(!d.prepare("SELECT u.id FROM users u JOIN user_roles r ON r.user_id=u.id WHERE u.id=? AND u.tenant_id=? AND u.disabled=0 AND r.role<>'customer'").get(uid,a.tenantId))throw new HttpError(404,'Staff target not granted')
  const w=integer(c.body.workerLimit,'worker limit',100),b=integer(c.body.budgetMinor,'budget',1e12),currency=str(c.body.currency,'currency',3).toUpperCase()
  if(!/^[A-Z]{3}$/.test(currency))throw new HttpError(422,'Invalid currency')
  const models=allowlist(c.body.modelAllowlist,'model'),tools=allowlist(c.body.toolAllowlist,'tool'),expected=integer(c.body.expectedVersion,'version',1e9)
  return tx(d,()=>{const old=d.prepare('SELECT version FROM agent_allocations WHERE tenant_id=? AND user_id=?').get(a.tenantId,uid) as Row|undefined
   if((old?.version||0)!==expected)throw new HttpError(409,'Version conflict')
   d.prepare('INSERT INTO agent_allocations VALUES(?,?,?,?,?,?,?,?,?,?) ON CONFLICT(tenant_id,user_id) DO UPDATE SET worker_limit=excluded.worker_limit,budget_minor=excluded.budget_minor,currency=excluded.currency,model_allowlist_json=excluded.model_allowlist_json,tool_allowlist_json=excluded.tool_allowlist_json,version=excluded.version,updated_by=excluded.updated_by,updated_at=excluded.updated_at').run(a.tenantId,uid,w,b,currency,JSON.stringify(models),JSON.stringify(tools),expected+1,a.userId,now())
   audit(d,a,uid,'ALLOCATION_CONFIGURED');return reply(200,allocation(d.prepare('SELECT * FROM agent_allocations WHERE tenant_id=? AND user_id=?').get(a.tenantId,uid) as Row))})
 }
 return reply(405,{detail:'Method not available'})
}
