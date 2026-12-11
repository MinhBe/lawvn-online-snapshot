import type {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {HttpError,reply,requireActor,requireRole,only,str,tx,now,type Ctx,type Actor,type Reply} from './contracts.ts'
import {permitCorpus} from './public-corpus.ts'
import {caseMetadataAllowed,caseContentAllowed} from './cases.ts'
type R=Record<string,any>
type Node={id:string;kind:string;label:string;status:string;at:string|null;table:string;objectId:string;detail?:string}
type Edge={id:string;from:string;to:string;relation:string;table:string;recordId:string}
const staff=['admin','lawyer','soc','audit','dev'] as const
export function migrateParityGraph(d:DatabaseSync){
 d.exec("CREATE UNIQUE INDEX IF NOT EXISTS parity_case_tenant_id ON cases(tenant_id,id); CREATE UNIQUE INDEX IF NOT EXISTS parity_run_tenant_id ON local_runtime_runs(tenant_id,id); CREATE UNIQUE INDEX IF NOT EXISTS parity_user_tenant_id ON users(tenant_id,id); CREATE TABLE IF NOT EXISTS case_run_links(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,case_id TEXT NOT NULL,run_id TEXT NOT NULL,linked_by TEXT NOT NULL,created_at TEXT NOT NULL,UNIQUE(tenant_id,case_id,run_id),FOREIGN KEY(tenant_id,case_id) REFERENCES cases(tenant_id,id),FOREIGN KEY(tenant_id,run_id) REFERENCES local_runtime_runs(tenant_id,id),FOREIGN KEY(tenant_id,linked_by) REFERENCES users(tenant_id,id)); CREATE INDEX IF NOT EXISTS case_run_scope ON case_run_links(tenant_id,case_id,run_id)")
}
function caseRow(d:DatabaseSync,a:Actor,id:string){
 const r=d.prepare('SELECT * FROM cases WHERE tenant_id=? AND id=?').get(a.tenantId,id) as R|undefined
 if(!r||!caseMetadataAllowed(a,r))throw new HttpError(404,'CASE graph not granted')
 return r
}
function runRow(d:DatabaseSync,a:Actor,id:string){
 const r=d.prepare('SELECT * FROM local_runtime_runs WHERE tenant_id=? AND id=? AND owner_id=? AND role=?').get(a.tenantId,id,a.userId,a.role) as R|undefined
 if(!r)throw new HttpError(404,'Run graph not granted')
 try{permitCorpus(a,r.corpus)}catch{throw new HttpError(404,'Run graph not granted')}
 return r
}
function linkRun(c:Ctx){
 const a=requireRole(c,'lawyer','soc','dev'),d=c.db
 only(c.body,['caseId','runId','confirmed'])
 if(c.body.confirmed!==true)throw new HttpError(422,'Explicit CASE/run link confirmation required')
 const ca=caseRow(d,a,str(c.body.caseId,'CASE id',64)),r=runRow(d,a,str(c.body.runId,'run id',64))
 if(ca.handler_id!==a.userId||ca.recipient_role!==a.role||!caseContentAllowed(a,ca)||ca.status!=='working'||!['completed','failed'].includes(r.status))throw new HttpError(403,'Active assigned CASE and own terminal run required')
 const id=randomUUID(),t=now()
 return tx(d,()=>{
  const x=d.prepare('INSERT OR IGNORE INTO case_run_links VALUES(?,?,?,?,?,?)').run(id,a.tenantId,ca.id,r.id,a.userId,t)
  if(Number(x.changes)!==1)throw new HttpError(409,'Run already linked to CASE')
  d.prepare('INSERT INTO business_events VALUES(?,?,?,?,?,?)').run(randomUUID(),a.tenantId,a.userId,ca.id,'CASE_RUN_LINKED',t)
  return reply(201,{id,caseId:ca.id,runId:r.id,createdAt:t})
 })
}
function projection(c:Ctx){
 const d=c.db,a=requireActor(c)
 const caseId=c.query.get('caseId'),runId=c.query.get('runId')
 if(caseId&&runId)throw new HttpError(422,'Select one graph root')
 if(runId)requireRole(c,...staff)
 const nodes=new Map<string,Node>(),edges:Edge[]=[],seenEdges=new Set<string>()
 let truncated=false
 function add(kind:string,oid:string,label:string,status:string,at:string|null,table:string,detail?:string){
  const id=kind+':'+oid
  if(!nodes.has(id)){
   if(nodes.size>=240){truncated=true;return null}
   nodes.set(id,{id,kind,label,status,at,table,objectId:oid,...(detail?{detail}:{})})
  }
  return id
 }
 function edge(from:string|null,to:string|null,relation:string,table:string,recordId:string){
  if(!from||!to||!nodes.has(from)||!nodes.has(to))return
  const id=from+'>'+to+':'+relation
  if(seenEdges.has(id))return
  if(edges.length>=360){truncated=true;return}
  seenEdges.add(id);edges.push({id,from,to,relation,table,recordId})
 }
 function business(parent:string|null,oid:string,types:string){
  if(!parent)return
  const rows=d.prepare("SELECT id,event_type,created_at FROM business_events WHERE tenant_id=? AND object_id=? AND event_type LIKE ? ORDER BY created_at DESC,id LIMIT 12").all(a.tenantId,oid,types) as R[]
  for(const e of rows){if(types==='CASE_%'&&!['CASE_CREATED','CASE_ASSIGNED','CASE_ACCEPTED','CASE_WAITING_REVIEW','CASE_COMPLETED','CASE_RUN_LINKED'].includes(e.event_type))continue;if(e.event_type==='CASE_RUN_LINKED'&&a.role==='customer')continue;edge(parent,add('event',e.id,e.event_type,'recorded',e.created_at,'business_events'),'recorded-event','business_events',e.id)}
 }
 function renderRun(r:R){
  const id=add('run',r.id,'Run '+r.id.slice(0,8),r.status,r.started_at,'local_runtime_runs',r.corpus)
  if(!id)return id
  const p=d.prepare('SELECT id,name,version,created_at FROM agent_profiles WHERE tenant_id=? AND id=? AND owner_id=?').get(a.tenantId,r.profile_id,a.userId) as R|undefined
  if(p)edge(add('profile',p.id,p.name,'configured',p.created_at,'agent_profiles','v'+r.profile_version),id,'executed-run','local_runtime_runs',r.id)
  for(const e of d.prepare('SELECT id,stage,status,created_at FROM local_runtime_events WHERE run_id=? ORDER BY created_at,id LIMIT 20').all(r.id) as R[])edge(id,add('run-event',e.id,e.stage,e.status,e.created_at,'local_runtime_events'),'recorded-stage','local_runtime_events',e.id)
  if(r.answer_id){
   const x=d.prepare('SELECT id,attempt_id,corpus,citations_json,insufficient,created_at FROM grounded_answers WHERE id=? AND tenant_id=? AND actor_id=? AND role=? AND corpus=?').get(r.answer_id,a.tenantId,a.userId,a.role,r.corpus) as R|undefined
   if(x){
    const ans=add('answer',x.id,'Grounded answer',x.insufficient?'insufficient':'answered',x.created_at,'grounded_answers')
    edge(id,ans,'produced-answer','local_runtime_runs',r.id)
    const receipt=d.prepare('SELECT id,provider,requested_model,status,created_at FROM model_attempts WHERE id=? AND tenant_id=? AND actor_id=?').get(x.attempt_id,a.tenantId,a.userId) as R|undefined
    if(receipt)edge(ans,add('receipt',receipt.id,receipt.requested_model,receipt.status,receipt.created_at,'model_attempts',receipt.provider),'model-receipt','grounded_answers',x.id)
    let citations:R[]=[];try{citations=JSON.parse(x.citations_json)}catch{}
    if(Array.isArray(citations))for(const item of citations.slice(0,12)){
     const v=d.prepare('SELECT p.id AS document_id,p.title,c.id,c.provision_ref,c.content_sha256 FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE c.id=? AND p.id=? AND p.corpus=? AND c.content_sha256=?').get(item.chunkId,item.documentId,r.corpus,item.chunkSha256) as R|undefined
     if(v)edge(ans,add('source',v.id,v.title,'reference',null,'public_corpus_chunks',v.provision_ref),'cites-chunk','grounded_answers',x.id)
    }
   }
  }
  return id
 }
 function renderCase(r:R){
  const full=caseContentAllowed(a,r),restricted=!!(r.customer_id||r.restricted_source)
  const id=add('case',r.id,'CASE '+String(r.display_no).padStart(3,'0'),r.status,r.created_at,'cases',r.recipient_role+(!full?' | metadata-only':''))
  if(!id)return id
  business(id,r.id,'CASE_%')
  if(full&&a.role!=='customer'){
   for(const v of d.prepare('SELECT id,title,verification_status,created_at FROM case_evidence WHERE tenant_id=? AND case_id=? ORDER BY created_at DESC,id LIMIT 24').all(a.tenantId,r.id) as R[]){
    const ev=add('evidence',v.id,v.title,v.verification_status,v.created_at,'case_evidence')
    edge(id,ev,'has-evidence','case_evidence',v.id);business(ev,v.id,'EVIDENCE_%')
   }
   // Only run owner in the matching current role can see link contents.
   for(const l of d.prepare('SELECT id,run_id FROM case_run_links WHERE tenant_id=? AND case_id=? AND linked_by=? ORDER BY created_at DESC LIMIT 12').all(a.tenantId,r.id,a.userId) as R[]){
    try{const run=runRow(d,a,l.run_id);edge(id,renderRun(run),'linked-run','case_run_links',l.id)}catch(e){if(!(e instanceof HttpError&&e.status===404))throw e}
   }
  }
  return id
 }
 if(caseId)renderCase(caseRow(d,a,caseId))
 else if(runId){
  const r=runRow(d,a,runId),id=renderRun(r)
  for(const l of d.prepare('SELECT id,case_id FROM case_run_links WHERE tenant_id=? AND run_id=? AND linked_by=? ORDER BY created_at DESC LIMIT 12').all(a.tenantId,r.id,a.userId) as R[]){
   try{const ca=caseRow(d,a,l.case_id);if(caseContentAllowed(a,ca)&&a.role!=='customer')edge(renderCase(ca),id,'linked-run','case_run_links',l.id)}catch(e){if(!(e instanceof HttpError&&e.status===404))throw e}
  }
 }else{
  // SQL filter by tenant before projection; no cross-department unrestricted metadata.
  const cases=d.prepare("SELECT * FROM cases WHERE tenant_id=? AND (?='admin' OR (?='customer' AND customer_id=?) OR (?<>'customer' AND (original_sender_id=? OR handler_id=? OR (recipient_role=? AND (specialization='' OR specialization IN (SELECT value FROM json_each(?))))))) ORDER BY updated_at DESC,id LIMIT 21").all(a.tenantId,a.role,a.role,a.userId,a.role,a.userId,a.userId,a.role,JSON.stringify(a.specializations)) as R[]
  if(cases.length>20)truncated=true
  for(const r of cases.slice(0,20))if(caseMetadataAllowed(a,r))renderCase(r)
  for(const r of cases.slice(0,20))if(r.parent_id&&nodes.has('case:'+r.parent_id)&&nodes.has('case:'+r.id))edge('case:'+r.parent_id,'case:'+r.id,'forwarded-case','cases',r.id)
  if(a.role!=='customer'){
   const runs=d.prepare('SELECT * FROM local_runtime_runs WHERE tenant_id=? AND owner_id=? AND role=? ORDER BY started_at DESC,id LIMIT 13').all(a.tenantId,a.userId,a.role) as R[]
   if(runs.length>12)truncated=true
   for(const r of runs.slice(0,12)){try{permitCorpus(a,r.corpus);renderRun(r)}catch(e){if(!(e instanceof HttpError&&e.status===403))throw e}}
   // Real configuration nodes are not live agents or run events.
   for(const p of d.prepare('SELECT id,name,created_at FROM agent_profiles WHERE tenant_id=? AND owner_id=? ORDER BY created_at DESC LIMIT 20').all(a.tenantId,a.userId) as R[])add('profile',p.id,p.name,'configured',p.created_at,'agent_profiles')
  }
 }
 const list=[...nodes.values()]
 const counts:Record<string,number>={};for(const n of list)counts[n.kind]=(counts[n.kind]||0)+1
 return {schema:'lawvn-runtime-graph-v1',scope:caseId?'case':runId?'run':'recent-authorized-records',nodes:list,edges,counts,truncated,source:'sqlite-observed-records',fixture:false,generatedAt:now()}
}
export function handleParityGraph(c:Ctx):Reply|null{
 if(c.path==='/api/v2/graph'&&c.method==='GET')return reply(200,projection(c))
 if(c.path==='/api/v2/graph/case-run-links'&&c.method==='POST')return linkRun(c)
 return null
}
