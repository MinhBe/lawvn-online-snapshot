import type {DatabaseSync} from 'node:sqlite'
import {randomUUID,createHash} from 'node:crypto'
import {HttpError,reply,requireActor,requireRole,str,only,tx,now,type Ctx,type Reply} from './contracts.ts'
import {runtimeConfig,recheck,denseCount} from './runtime-ml.ts'
import {groundedAnswer} from './runtime-model.ts'
import {storeRenderedForm} from './parity-features.ts'
import {permitCorpus,publicCounts,type Corpus} from './public-corpus.ts'
type R=Record<string,any>
const KEV=['https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json','https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json']
const sha=(s:Buffer|string)=>createHash('sha256').update(s).digest('hex')
export function migrateConnectors(d:DatabaseSync){
 d.exec("CREATE TABLE IF NOT EXISTS local_runtime_runs(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),role TEXT NOT NULL,profile_id TEXT NOT NULL REFERENCES agent_profiles(id),profile_version INTEGER NOT NULL,corpus TEXT NOT NULL,question_sha256 TEXT NOT NULL,bindings_json TEXT NOT NULL,status TEXT NOT NULL,answer_id TEXT REFERENCES grounded_answers(id),started_at TEXT NOT NULL,finished_at TEXT,error_code TEXT); CREATE TABLE IF NOT EXISTS local_runtime_events(id TEXT PRIMARY KEY,run_id TEXT NOT NULL REFERENCES local_runtime_runs(id),stage TEXT NOT NULL,status TEXT NOT NULL,detail_json TEXT NOT NULL,created_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS local_audit_receipts(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),actor_id TEXT NOT NULL REFERENCES users(id),assessment_id TEXT NOT NULL REFERENCES assessments(id),status TEXT NOT NULL,evidence_json TEXT NOT NULL,created_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS collector_receipts(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),actor_id TEXT NOT NULL REFERENCES users(id),channel_id TEXT NOT NULL REFERENCES intelligence_channels(id),url TEXT NOT NULL,source_sha256 TEXT NOT NULL,catalog_version TEXT NOT NULL,record_count INTEGER NOT NULL,created_at TEXT NOT NULL)")
}
function confirmed(c:Ctx){if(c.body.confirmed!==true)throw new HttpError(422,'Explicit confirmation required')}
function own(d:DatabaseSync,table:'agent_profiles'|'assessments'|'intelligence_channels',c:Ctx,id:string){const a=requireActor(c);const r=d.prepare('SELECT * FROM '+table+' WHERE id=? AND tenant_id=? AND owner_id=?').get(id,a.tenantId,a.userId) as R|undefined;if(!r)throw new HttpError(404,'Object not granted');return r}
function loopback(name:string,port:number,prefix:string){
 const raw=process.env[name];if(!raw)return null
 try{const u=new URL(raw);if(u.protocol!=='http:'||u.hostname!=='127.0.0.1'||Number(u.port)!==port||u.username||u.password||u.search||u.hash||!u.pathname.startsWith(prefix)||u.pathname.includes('..'))return null;return u.href}catch{return null}
}
const n8nUrl=()=>loopback('LAWVN_N8N_WEBHOOK',5678,'/webhook/')
const socUrl=()=>loopback('LAWVN_SOC_ALERTS_URL',18820,'/api/')
export function connectorStatus(d:DatabaseSync){
 return {agentRuntime:runtimeConfig?'configured':'disconnected',audit:runtimeConfig?'local-checks':'disconnected',collector:runtimeConfig?'public-kev':'disconnected',forms:runtimeConfig?'local-template-renderer':'disconnected',n8n:n8nUrl()&&process.env.LAWVN_N8N_TOKEN?'configured':'disconnected',soc:socUrl()&&process.env.LAWVN_SOC_TENANT&&process.env.LAWVN_SOC_TOKEN?'configured':'disconnected'}
}
async function boundedJSON(url:string,opts:RequestInit,max=1_000_000,timeout=15000){
 const r=await fetch(url,{...opts,redirect:'error',signal:AbortSignal.timeout(timeout)})
 if(!r.ok||!r.body)throw new HttpError(503,'Connector unavailable')
 const reader=r.body.getReader(),parts:Uint8Array[]=[];let n=0
 try{while(true){const x=await reader.read();if(x.done)break;n+=x.value.length;if(n>max)throw new HttpError(502,'Connector response exceeds limit');parts.push(x.value)}}finally{await reader.cancel().catch(()=>{})}
 const raw=Buffer.concat(parts);return {value:JSON.parse(raw.toString('utf8')),sha256:sha(raw)}
}
const activeRuns=new Set<string>()
function event(d:DatabaseSync,id:string,stage:string,status:string,detail:unknown={}){d.prepare('INSERT INTO local_runtime_events VALUES(?,?,?,?,?,?)').run(randomUUID(),id,stage,status,JSON.stringify(detail),now())}
async function agentRun(c:Ctx){
 const a=requireRole(c,'lawyer','soc','dev'),d=c.db
 only(c.body,['profileId','corpus','question','confirmed']);confirmed(c)
 const cp=c.body.corpus;if(cp!=='legal'&&cp!=='security')throw new HttpError(422,'Invalid corpus');permitCorpus(a,cp)
 if(!runtimeConfig)throw new HttpError(503,'Local Agent Runtime unavailable')
 const profile=own(d,'agent_profiles',c,str(c.body.profileId,'profile ID',64)),q=str(c.body.question,'question',1000)
 const alloc=d.prepare('SELECT * FROM agent_allocations WHERE tenant_id=? AND user_id=?').get(a.tenantId,a.userId) as R|undefined
 if(!alloc||alloc.worker_limit<1||!JSON.parse(alloc.model_allowlist_json).includes(runtimeConfig.ollamaModel)||!['retrieval:'+cp,'model:local'].every(x=>JSON.parse(alloc.tool_allowlist_json).includes(x)))throw new HttpError(403,'Manager must grant worker, model and corpus tools')
 const key=a.tenantId+':'+a.userId;if(activeRuns.has(key))throw new HttpError(429,'Agent already running')
 const bindings=d.prepare("SELECT r.id,r.kind,b.resource_version AS version FROM agent_profile_bindings b JOIN resources r ON r.id=b.resource_id JOIN resource_versions v ON v.resource_id=b.resource_id AND v.version=b.resource_version WHERE b.profile_id=? AND r.tenant_id=? AND (r.owner_id=? OR r.scope='library') AND (?<>'lawyer' OR NOT EXISTS(SELECT 1 FROM resource_lineage l JOIN reference_library q ON q.id=l.reference_id WHERE l.resource_id=r.id AND q.domain='security')) ORDER BY r.id").all(profile.id,a.tenantId,a.userId,a.role)
 const id=randomUUID(),start=now()
 tx(d,()=>{d.prepare('INSERT INTO local_runtime_runs VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,a.role,profile.id,profile.version,cp,sha(q),JSON.stringify(bindings),'running',null,start,null,null);event(d,id,'authority','passed',{role:a.role,scope:cp,profileVersion:profile.version,allocationVersion:alloc.version})})
 activeRuns.add(key)
 try{
  event(d,id,'grounded-local-rag','started')
  const guard=()=>{const latest=d.prepare('SELECT version FROM agent_allocations WHERE tenant_id=? AND user_id=?').get(a.tenantId,a.userId) as R|undefined;const current=own(d,'agent_profiles',c,profile.id);if(!latest||latest.version!==alloc.version||current.version!==profile.version)throw new HttpError(403,'Run authority changed')}
  const ans=await groundedAnswer(c,cp,q,'','',guard)
  const b=recheck(c);permitCorpus(b,cp)
  const latest=d.prepare('SELECT * FROM agent_allocations WHERE tenant_id=? AND user_id=?').get(b.tenantId,b.userId) as R|undefined
  if(!latest||latest.version!==alloc.version)throw new HttpError(403,'Allocation changed during execution')
  tx(d,()=>{event(d,id,'grounded-local-rag','finished',{answerId:ans.id||null,model:ans.model,receipt:ans.receipt?.id||null,retrieval:ans.retrieval||null});d.prepare("UPDATE local_runtime_runs SET status='completed',answer_id=?,finished_at=? WHERE id=?").run(ans.id||null,now(),id)})
  return reply(201,{id,status:'completed',scope:'bounded read-only grounded RAG worker',profileId:profile.id,profileVersion:profile.version,bindings,configurationOnlyBindings:true,answer:ans})
 }catch(e){tx(d,()=>{event(d,id,'grounded-local-rag','failed');d.prepare("UPDATE local_runtime_runs SET status='failed',error_code=?,finished_at=? WHERE id=?").run(e instanceof HttpError?String(e.status):'500',now(),id)});throw e}
 finally{activeRuns.delete(key)}
}
export async function handleRuntimeConnectors(c:Ctx):Promise<Reply|null>{
 const p=c.path,m=c.method,d=c.db
 if(!runtimeConfig)return null
 if(p==='/api/v2/runs'){
  const a=requireRole(c,'lawyer','admin','soc','audit','dev')
  if(m==='POST')return agentRun(c)
  if(m==='GET')return reply(200,{runtimeStatus:'local-read-only',items:(d.prepare('SELECT id,profile_id,profile_version,corpus,status,answer_id,started_at,finished_at,error_code FROM local_runtime_runs WHERE tenant_id=? AND owner_id=? AND role=? ORDER BY started_at DESC LIMIT 100').all(a.tenantId,a.userId,a.role) as R[]),scope:'own current role only'})
 }
 const run=p.match(/^\/api\/v2\/runs\/([^/]+)$/)
 if(run&&m==='GET'){
  const a=requireRole(c,'lawyer','admin','soc','audit','dev'),r=d.prepare('SELECT id,profile_id,profile_version,corpus,status,answer_id,started_at,finished_at,error_code FROM local_runtime_runs WHERE id=? AND tenant_id=? AND owner_id=? AND role=?').get(run[1],a.tenantId,a.userId,a.role)
  if(!r)throw new HttpError(404,'Run not granted')
  return reply(200,{...r,events:d.prepare('SELECT stage,status,detail_json,created_at FROM local_runtime_events WHERE run_id=? ORDER BY created_at,id LIMIT 100').all(run[1])})
 }
 if(p==='/api/v2/runtime/audit/checks'){
  const a=requireRole(c,'audit')
  if(m==='GET')return reply(200,{items:d.prepare('SELECT id,assessment_id,status,evidence_json,created_at FROM local_audit_receipts WHERE tenant_id=? AND actor_id=? ORDER BY created_at DESC LIMIT 100').all(a.tenantId,a.userId)})
  if(m==='POST'){
   only(c.body,['assessmentId','confirmed']);confirmed(c);const r=own(d,'assessments',c,str(c.body.assessmentId,'assessment ID',64))
   if(!r.authorization||!r.scope)throw new HttpError(403,'Recorded scope and authorization required')
   // Fixed checks of this local application only, no user-controlled targets or scans.
   const started=performance.now(),quick=(d.prepare('PRAGMA quick_check(1)').get() as R).quick_check==='ok',fk=d.prepare('PRAGMA foreign_key_check').all().length===0
   const legal=publicCounts(d,'legal').chunks===denseCount(d,'legal'),security=publicCounts(d,'security').chunks===denseCount(d,'security')
   const evidence={scope:'local LAWVN database integrity only',checks:[{name:'sqlite-quick-check',pass:quick},{name:'foreign-key-check',pass:fk},{name:'legal-vector-coverage',pass:legal},{name:'security-vector-coverage',pass:security}],latencyMs:performance.now()-started}
   const id=randomUUID(),status=quick&&fk&&legal&&security?'passed':'failed'
   d.prepare('INSERT INTO local_audit_receipts VALUES(?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,r.id,status,JSON.stringify(evidence),now())
   return reply(201,{id,status,evidence})
  }
 }
 if(p==='/api/v2/runtime/collector'){
  const a=requireRole(c,'soc','dev')
  if(m==='GET')return reply(200,{items:d.prepare('SELECT id,channel_id,url,source_sha256,catalog_version,record_count,created_at FROM collector_receipts WHERE tenant_id=? AND actor_id=? ORDER BY created_at DESC LIMIT 100').all(a.tenantId,a.userId)})
  if(m==='POST'){
   only(c.body,['channelId','confirmed']);confirmed(c);const ch=own(d,'intelligence_channels',c,str(c.body.channelId,'channel ID',64))
   if(!ch.enabled||!KEV.includes(ch.url))throw new HttpError(403,'Only explicitly enabled public KEV feed supported; arbitrary URL denied')
   const r=await boundedJSON(ch.url,{headers:{'user-agent':'LAWVN public reference collector/1.0'}},16*1024*1024,20000),v=r.value
   if(!Array.isArray(v.vulnerabilities)||v.vulnerabilities.length!==v.count||typeof v.catalogVersion!=='string'||v.vulnerabilities.some((x:R)=>!/^CVE-\d{4}-\d{4,}$/.test(x.cveID)))throw new HttpError(502,'Invalid KEV catalog')
   const b=recheck(c),latest=own(d,'intelligence_channels',c,ch.id);if(b.role!==a.role||!latest.enabled||latest.url!==ch.url||latest.version!==ch.version)throw new HttpError(403,'Channel authority changed')
   const id=randomUUID();d.prepare('INSERT INTO collector_receipts VALUES(?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,ch.id,ch.url,r.sha256,v.catalogVersion,v.count,now())
   return reply(201,{id,count:v.count,catalogVersion:v.catalogVersion,sha256:r.sha256,sourceUrl:ch.url,scope:'public reference collection only; not SOC alerts; no automatic corpus promotion'})
  }
 }
 if(p==='/api/v2/runtime/forms'&&m==='GET'){
  const a=requireRole(c,'customer','lawyer','dev')
  const rows=d.prepare("SELECT r.id,r.name,r.version,v.content FROM resources r JOIN resource_versions v ON v.resource_id=r.id AND v.version=r.version WHERE r.tenant_id=? AND r.kind='forms' AND r.scope='library' ORDER BY r.name LIMIT 100").all(a.tenantId) as R[]
  const items=rows.flatMap(x=>{try{const v=JSON.parse(x.content);return v.format==='lawvn-form-v1'&&typeof v.template==='string'&&Array.isArray(v.fields)?[{id:x.id,name:x.name,version:x.version,fields:v.fields}]:[]}catch{return []}})
  return reply(200,{items,renderer:'local text template; published library only'})
 }
 if(p==='/api/v2/runtime/forms/render'&&m==='POST'){
  const a=requireRole(c,'customer','lawyer','dev');only(c.body,['id','version','values','confirmed']);confirmed(c)
  const id=str(c.body.id,'form ID',64),version=c.body.version
  const r=d.prepare("SELECT r.name,v.content FROM resources r JOIN resource_versions v ON v.resource_id=r.id AND v.version=? WHERE r.id=? AND r.tenant_id=? AND r.kind='forms' AND r.scope='library'").get(typeof version==='number'&&Number.isInteger(version)?version:-1,id,a.tenantId) as R|undefined
  if(!r)throw new HttpError(404,'Form not granted')
  let v:R;try{v=JSON.parse(r.content)}catch{throw new HttpError(422,'Invalid form template')}
  if(v.format!=='lawvn-form-v1'||typeof v.template!=='string'||v.template.length>20000||!Array.isArray(v.fields)||v.fields.length>50||v.fields.some((x:unknown)=>typeof x!=='string'||!/^[a-zA-Z][a-zA-Z0-9_]{0,39}$/.test(x)))throw new HttpError(422,'Unsupported form format')
  const values=c.body.values;if(!values||typeof values!=='object'||Array.isArray(values))throw new HttpError(422,'Form values required')
  const map=values as Record<string,unknown>;only(map,v.fields);for(const field of v.fields)str(map[field],field,2000)
  const rendered=v.template.replace(/\{\{([a-zA-Z][a-zA-Z0-9_]{0,39})\}\}/g,(_:string,key:string)=>{if(!v.fields.includes(key))throw new HttpError(422,'Undeclared form placeholder');return String(map[key])})
  if(rendered.length>100000)throw new HttpError(422,'Rendered form exceeds limit')
  // No auto publication or external delivery.
  return reply(200,{id,version,title:r.name,content:rendered,...storeRenderedForm(c,id,Number(version),r.name,rendered),sourceType:'rendered-local-form',verification:'requires-user-review'})
 }
 if(p==='/api/v2/runtime/n8n/deliver'&&m==='POST'){
  const a=requireRole(c,'admin');only(c.body,['eventId','confirmed']);confirmed(c)
  const url=n8nUrl(),token=process.env.LAWVN_N8N_TOKEN
  if(!url||!token)throw new HttpError(503,'Authorized n8n webhook not configured')
  const id=str(c.body.eventId,'event ID',64)
  const row=d.prepare('SELECT id,event_type,object_id,created_at,delivery_status FROM outbox WHERE id=? AND tenant_id=?').get(id,a.tenantId) as R|undefined
  if(!row)throw new HttpError(404,'Event not granted')
  if(row.delivery_status!=='pending')throw new HttpError(409,'Event already delivered or requires reconciliation')
  const changed=d.prepare("UPDATE outbox SET delivery_status='delivering' WHERE id=? AND tenant_id=? AND delivery_status='pending'").run(id,a.tenantId)
  if(Number(changed.changes)!==1)throw new HttpError(409,'Concurrent delivery')
  try{
   const r=(await boundedJSON(url,{method:'POST',headers:{authorization:'Bearer '+token,'content-type':'application/json','idempotency-key':id},body:JSON.stringify({eventId:id,eventType:row.event_type,objectId:row.object_id,createdAt:row.created_at})})).value
   if(r.eventId!==id||typeof r.executionId!=='string'||!r.executionId||r.executionId.length>200||r.status!=='success'||!Number.isFinite(Date.parse(r.finishedAt)))throw new HttpError(502,'Unverified n8n execution receipt')
   recheck(c)
   tx(d,()=>{d.prepare('INSERT INTO automation_receipts VALUES(?,?,?,?,?)').run(randomUUID(),id,r.executionId,r.status,r.finishedAt);d.prepare("UPDATE outbox SET delivery_status='delivered' WHERE id=? AND tenant_id=?").run(id,a.tenantId)})
   return reply(200,{eventId:id,executionId:r.executionId,status:r.status,finishedAt:r.finishedAt})
  }catch{d.prepare("UPDATE outbox SET delivery_status='unknown' WHERE id=? AND tenant_id=? AND delivery_status='delivering'").run(id,a.tenantId);throw new HttpError(503,'Delivery not confirmed; reconcile before retry')}
 }
 if(p==='/api/v2/runtime/soc/sync'&&m==='POST'){
  const a=requireRole(c,'soc');only(c.body,['confirmed']);confirmed(c)
  const url=socUrl(),token=process.env.LAWVN_SOC_TOKEN
  if(!url||!token||process.env.LAWVN_SOC_TENANT!==a.tenantId)throw new HttpError(503,'Authorized tenant SOC source not configured')
  const r=(await boundedJSON(url,{headers:{authorization:'Bearer '+token}})).value
  if(!Array.isArray(r.items)||r.items.length>500)throw new HttpError(502,'Invalid alert batch')
  const alerts=r.items.map((x:R)=>{if(typeof x.externalId!=='string'||!x.externalId||x.externalId.length>200||typeof x.source!=='string'||!x.source||x.source.length>100||!Number.isFinite(Date.parse(x.observedAt)))throw new HttpError(502,'Invalid alert identity');return {id:x.externalId,source:x.source,observedAt:new Date(x.observedAt).toISOString(),correlationId:typeof x.correlationId==='string'?x.correlationId.slice(0,200):x.externalId}})
  recheck(c)
  const inserted=tx(d,()=>{let n=0;const q=d.prepare('INSERT OR IGNORE INTO soc_alerts VALUES(?,?,?,?,?,?,?,?)');for(const x of alerts)n+=Number(q.run(randomUUID(),a.tenantId,x.source,x.id,x.correlationId,x.observedAt,now(),null).changes);return n})
  return reply(200,{received:alerts.length,inserted,scope:'authorized read-only SOC intake; no SOAR action'})
 }
 return null
}
