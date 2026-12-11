import type {DatabaseSync} from 'node:sqlite'
import {HttpError,reply,requireRole,str,only,tx,now,type Ctx,type Reply} from './contracts.ts'
import {randomUUID} from 'node:crypto'
type Row=Record<string,any>
export type WorkflowStep={id:string;title:string;instructions:string;dependsOn:string[];criteria:string[]}
export type WorkflowGraph={format:'lawvn-workflow-v1';steps:WorkflowStep[]}
export function validateWorkflow(v:unknown):WorkflowGraph{
 if(!v||typeof v!=='object'||Array.isArray(v))throw new HttpError(422,'Workflow object required')
 const g=v as Record<string,unknown>;only(g,['format','steps'])
 if(g.format!=='lawvn-workflow-v1'||!Array.isArray(g.steps)||g.steps.length<1||g.steps.length>100)throw new HttpError(422,'Workflow must contain 1-100 steps')
 const ids=new Set<string>()
 const steps=g.steps.map((raw:unknown)=>{
  if(!raw||typeof raw!=='object'||Array.isArray(raw))throw new HttpError(422,'Invalid workflow step')
  const s=raw as Record<string,unknown>;only(s,['id','title','instructions','dependsOn','criteria'])
  const id=str(s.id,'step id',64);if(!/^[a-zA-Z0-9_-]+$/.test(id)||ids.has(id))throw new HttpError(422,'Invalid or duplicate step ID');ids.add(id)
  if(!Array.isArray(s.dependsOn)||s.dependsOn.length>100||!Array.isArray(s.criteria)||s.criteria.length<1||s.criteria.length>20)throw new HttpError(422,'Dependencies and evaluation criteria required')
  const dependsOn=[...new Set(s.dependsOn.map(x=>str(x,'dependency',64)))];const criteria=s.criteria.map(x=>str(x,'criterion',1000))
  return {id,title:str(s.title,'step title',200),instructions:str(s.instructions,'instructions',10000),dependsOn,criteria}
 })
 const by=new Map(steps.map(s=>[s.id,s])),visiting=new Set<string>(),done=new Set<string>()
 function visit(id:string){if(done.has(id))return;if(visiting.has(id))throw new HttpError(422,'Workflow dependency cycle');const s=by.get(id);if(!s)throw new HttpError(422,'Unknown dependency');visiting.add(id);s.dependsOn.forEach(visit);visiting.delete(id);done.add(id)}
 steps.forEach(s=>visit(s.id));return {format:'lawvn-workflow-v1',steps}
}
// Legacy plain-text workflow configurations are retained. Only this explicit
// graph format is validated as a graph; neither is executable without runtime.
export function validateResourceContent(kind:string,content:string):void{
 if(kind!=='workflows')return
 let v:unknown;try{v=JSON.parse(content)}catch{return}
 if(v&&typeof v==='object'&&(v as Row).format==='lawvn-workflow-v1')validateWorkflow(v)
}
export function migrateBindings(d:DatabaseSync){
 d.exec("CREATE TABLE IF NOT EXISTS agent_profile_bindings(profile_id TEXT NOT NULL REFERENCES agent_profiles(id),resource_id TEXT NOT NULL,resource_version INTEGER NOT NULL,PRIMARY KEY(profile_id,resource_id),FOREIGN KEY(resource_id,resource_version) REFERENCES resource_versions(resource_id,version));")
}
export function handleBindings(c:Ctx):Reply|null{
 const m=c.path.match(/^\/api\/v2\/profile-bindings\/([^/]+)$/);if(!m)return null
 const a=requireRole(c,'lawyer','admin','soc','audit','dev'),d=c.db
 const profile=d.prepare('SELECT id,version FROM agent_profiles WHERE id=? AND tenant_id=? AND owner_id=?').get(m[1],a.tenantId,a.userId) as Row|undefined
 if(!profile)throw new HttpError(404,'Profile not granted')
 const list=()=>d.prepare("SELECT b.resource_id AS resourceId,b.resource_version AS resourceVersion,r.kind,v.name,r.approval_status AS approvalStatus FROM agent_profile_bindings b JOIN resources r ON r.id=b.resource_id JOIN resource_versions v ON v.resource_id=b.resource_id AND v.version=b.resource_version WHERE b.profile_id=? AND r.tenant_id=? AND (r.owner_id=? OR r.scope='library') AND (?<>'lawyer' OR NOT EXISTS(SELECT 1 FROM resource_lineage l JOIN reference_library q ON q.id=l.reference_id WHERE l.resource_id=r.id AND q.domain='security')) ORDER BY r.kind,v.name LIMIT 100").all(profile.id,a.tenantId,a.userId,a.role)
 if(c.method==='GET')return reply(200,{profileId:profile.id,profileVersion:profile.version,items:list(),runtimeStatus:'disconnected',enforcedAtExecution:false})
 if(c.method==='PUT'){
  only(c.body,['expectedVersion','bindings']);if(c.body.expectedVersion!==profile.version)throw new HttpError(409,'Profile version conflict')
  if(!Array.isArray(c.body.bindings)||c.body.bindings.length>100)throw new HttpError(422,'Bindings array required')
  const ids=new Set<string>(),bindings=c.body.bindings.map(x=>{
   if(!x||typeof x!=='object'||Array.isArray(x))throw new HttpError(422,'Invalid binding')
   const v=x as Record<string,unknown>;only(v,['resourceId','resourceVersion']);const id=str(v.resourceId,'resource',64),ver=v.resourceVersion
   if(ids.has(id)||typeof ver!=='number'||!Number.isInteger(ver)||ver<1)throw new HttpError(422,'Invalid pinned version');ids.add(id)
   const r=d.prepare("SELECT r.id FROM resources r JOIN resource_versions rv ON rv.resource_id=r.id WHERE r.id=? AND r.tenant_id=? AND (r.owner_id=? OR r.scope='library') AND rv.version=? AND (?<>'lawyer' OR NOT EXISTS(SELECT 1 FROM resource_lineage l JOIN reference_library q ON q.id=l.reference_id WHERE l.resource_id=r.id AND q.domain='security'))").get(id,a.tenantId,a.userId,ver,a.role)
   if(!r)throw new HttpError(404,'Resource version not granted')
   return {id,ver}
  })
  return tx(d,()=>{const q=d.prepare('UPDATE agent_profiles SET version=version+1,updated_at=? WHERE id=? AND tenant_id=? AND owner_id=? AND version=?').run(now(),profile.id,a.tenantId,a.userId,profile.version);if(Number(q.changes)!==1)throw new HttpError(409,'Profile version conflict')
   d.prepare('DELETE FROM agent_profile_bindings WHERE profile_id=?').run(profile.id);const ins=d.prepare('INSERT INTO agent_profile_bindings VALUES(?,?,?)');for(const b of bindings)ins.run(profile.id,b.id,b.ver)
   d.prepare('INSERT INTO data_audit VALUES(?,?,?,?,?,?)').run(randomUUID(),a.tenantId,a.userId,profile.id,'PROFILE_BINDINGS_CONFIGURED',now())
   return reply(200,{profileId:profile.id,profileVersion:profile.version+1,items:list(),runtimeStatus:'disconnected',enforcedAtExecution:false})
  })
 }
 return reply(405,{detail:'Method unavailable'})
}
