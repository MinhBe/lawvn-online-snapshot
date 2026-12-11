import type {DatabaseSync} from 'node:sqlite'
import {randomUUID,createHash} from 'node:crypto'
import {validateResourceContent} from './workflow.ts'
import {resourceLineage} from './reference-library.ts'
import {hybridSearch,runtimeConfig,recheck} from './runtime-ml.ts'
import {permitCorpus,publicCounts,listPublicDocs,getPublicDoc,getReferenceChunk,searchPublic,type Corpus} from './public-corpus.ts'
import {HttpError,reply,requireActor,requireRole,str,only,tx,now,type Actor,type Ctx,type Reply} from './contracts.ts'
type Row=Record<string,any>
const kinds=['skills','workflows','prompts','forms','policies','playbooks','criteria','tests']
const staff=['lawyer','admin','soc','audit','dev'] as const
export function migrateData(db:DatabaseSync){
 db.exec(`
 CREATE TABLE IF NOT EXISTS resources(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),kind TEXT NOT NULL,scope TEXT NOT NULL CHECK(scope IN('library','custom')),name TEXT NOT NULL,description TEXT NOT NULL,version INTEGER NOT NULL,source_type TEXT NOT NULL,approval_status TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS resource_versions(resource_id TEXT NOT NULL REFERENCES resources(id),version INTEGER NOT NULL,content TEXT NOT NULL,name TEXT NOT NULL,description TEXT NOT NULL,author_id TEXT NOT NULL,created_at TEXT NOT NULL,PRIMARY KEY(resource_id,version));
 CREATE TABLE IF NOT EXISTS documents(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),corpus TEXT NOT NULL CHECK(corpus IN('legal','security')),title TEXT NOT NULL,source_url TEXT NOT NULL,content TEXT NOT NULL,classification TEXT NOT NULL,verification_status TEXT NOT NULL,effective_status TEXT NOT NULL,content_sha256 TEXT NOT NULL,metadata_json TEXT NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS documents_scope ON documents(tenant_id,corpus,classification);
 CREATE TABLE IF NOT EXISTS retrieval_traces(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,corpus TEXT NOT NULL,query TEXT NOT NULL,method TEXT NOT NULL,document_ids TEXT NOT NULL,result_count INTEGER NOT NULL,latency_ms REAL NOT NULL,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS intelligence_channels(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,owner_id TEXT NOT NULL,name TEXT NOT NULL,topic TEXT NOT NULL,keywords TEXT NOT NULL,url TEXT NOT NULL,interval_minutes INTEGER NOT NULL,alert_condition TEXT NOT NULL,enabled INTEGER NOT NULL,version INTEGER NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS assessments(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,owner_id TEXT NOT NULL,case_id TEXT REFERENCES cases(id),title TEXT NOT NULL,scope TEXT NOT NULL,authorization TEXT NOT NULL,evidence TEXT NOT NULL,report TEXT NOT NULL,status TEXT NOT NULL,version INTEGER NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS agent_profiles(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,owner_id TEXT NOT NULL,name TEXT NOT NULL,agent_type TEXT NOT NULL CHECK(agent_type IN('personal_orchestrator','stateless_worker')),instructions TEXT NOT NULL,version INTEGER NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS data_audit(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,object_id TEXT NOT NULL,event_type TEXT NOT NULL,created_at TEXT NOT NULL);
`)
}
function audit(d:DatabaseSync,a:Actor,id:string,event:string){d.prepare('INSERT INTO data_audit VALUES(?,?,?,?,?,?)').run(randomUUID(),a.tenantId,a.userId,id,event,now())}
function kind(v:unknown){const k=str(v,'kind',30);if(!kinds.includes(k))throw new HttpError(422,'Invalid resource kind');return k}
function version(v:unknown){if(typeof v!=='number'||!Number.isInteger(v)||v<1)throw new HttpError(422,'Expected current version');return v}
function url(v:unknown,optional=false){const raw=str(v,'source URL',1200,optional);if(!raw)return '';let u:URL;try{u=new URL(raw)}catch{throw new HttpError(422,'Invalid URL')}if(u.protocol!=='https:'||u.username||u.password)throw new HttpError(422,'HTTPS URL without credentials required');return u.href}
function resRow(d:DatabaseSync,a:Actor,id:string,write=false){
 const r=d.prepare("SELECT * FROM resources WHERE id=? AND tenant_id=? AND (owner_id=? OR scope='library')").get(id,a.tenantId,a.userId) as Row|undefined
 if(!r||write&&(r.owner_id!==a.userId||r.scope!=='custom'))throw new HttpError(404,'Resource not granted')
 if(a.role==='lawyer'&&d.prepare("SELECT 1 FROM resource_lineage x JOIN reference_library l ON l.id=x.reference_id WHERE x.resource_id=? AND l.domain='security'").get(r.id))throw new HttpError(404,'Resource not granted')
 return r
}
function resView(d:DatabaseSync,r:Row,include=false){
 const x={id:r.id,kind:r.kind,scope:r.scope,name:r.name,description:r.description,version:r.version,sourceType:r.source_type,approvalStatus:r.approval_status,lineage:resourceLineage(d,r.id),createdAt:r.created_at,updatedAt:r.updated_at}
 if(!include)return x
 const v=d.prepare('SELECT content FROM resource_versions WHERE resource_id=? AND version=?').get(r.id,r.version) as Row
 return {...x,content:v.content}
}
function corpus(v:unknown):Corpus{if(v!=='legal'&&v!=='security')throw new HttpError(422,'Invalid corpus');return v}
function corpusGate(a:Actor,c:Corpus){permitCorpus(a,c)}
function bounded(v:string|null,def:number,max:number){if(v===null)return def;if(!/^\d{1,7}$/.test(v)||Number(v)>max)throw new HttpError(422,'Invalid pagination');return Number(v)}
function docView(r:Row,content=false){return {id:r.id,corpus:r.corpus,title:r.title,sourceUrl:r.source_url,classification:r.classification,verificationStatus:r.verification_status,effectiveStatus:r.effective_status,sha256:r.content_sha256,metadata:JSON.parse(r.metadata_json),sourceType:r.source_type,createdAt:r.created_at,...(content?{content:r.content}:{})}}
function own(d:DatabaseSync,a:Actor,table:'intelligence_channels'|'assessments'|'agent_profiles',id:string){
 const r=d.prepare('SELECT * FROM '+table+' WHERE id=? AND tenant_id=? AND owner_id=?').get(id,a.tenantId,a.userId) as Row|undefined
 if(!r)throw new HttpError(404,'Object not granted');return r
}
function publicOwn(r:Row){const {tenant_id,owner_id,...v}=r;return v}
function type(v:unknown){if(v!=='personal_orchestrator'&&v!=='stateless_worker')throw new HttpError(422,'Only two agent types supported');return v}
export async function handleData(c:Ctx):Promise<Reply|null>{
 const p=c.path,m=c.method,d=c.db
 if(!/^\/api\/v2\/(resources|reference-documents|reference-chunks|documents|retrieval|intelligence\/channels|assessments|agent-profiles|runs|retrieval-traces)(?:\/|$)/.test(p))return null
 const a=requireActor(c)
 if(p==='/api/v2/resources'){
  requireRole(c,...staff)
  if(m==='GET'){
   const k=c.query.get('kind'),scope=c.query.get('scope');if(k)kind(k);if(scope&&!['library','custom'].includes(scope))throw new HttpError(422,'Invalid scope')
   const rows=d.prepare("SELECT * FROM resources WHERE tenant_id=? AND (owner_id=? OR scope='library') AND (?='' OR kind=?) AND (?='' OR scope=?) ORDER BY updated_at DESC LIMIT 500").all(a.tenantId,a.userId,k||'',k||'',scope||'',scope||'') as Row[]
   return reply(200,{items:rows.filter(r=>a.role!=='lawyer'||!d.prepare("SELECT 1 FROM resource_lineage x JOIN reference_library l ON l.id=x.reference_id WHERE x.resource_id=? AND l.domain='security'").get(r.id)).map(r=>resView(d,r))})
  }
  if(m==='POST'){
   only(c.body,['kind','name','description','content','sourceResourceId']);const k=kind(c.body.kind),name=str(c.body.name,'name',200),desc=str(c.body.description,'description',2000,true),id=randomUUID(),t=now()
   const parent=c.body.sourceResourceId?resRow(d,a,str(c.body.sourceResourceId,'source resource',64)):null
   if(parent&&parent.kind!==k)throw new HttpError(422,'Resource kind mismatch')
   const content=c.body.content===undefined&&parent?(resView(d,parent,true) as Row).content:str(c.body.content,'content',100000)
   validateResourceContent(k,content)
   return tx(d,()=>{d.prepare('INSERT INTO resources VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,k,'custom',name,desc,1,'human-created','unverified',t,t);d.prepare('INSERT INTO resource_versions VALUES(?,?,?,?,?,?,?)').run(id,1,content,name,desc,a.userId,t);if(parent)d.prepare('INSERT INTO resource_lineage SELECT ?,reference_id,reference_version,reference_content_sha256,provenance_json,? FROM resource_lineage WHERE resource_id=?').run(id,t,parent.id);audit(d,a,id,parent?'RESOURCE_CLONED':'RESOURCE_CREATED');return reply(201,resView(d,resRow(d,a,id),true))})
  }
 }
 if(p==='/api/v2/resources/library'&&m==='POST'){
  requireRole(c,'admin');only(c.body,['kind','name','description','content','confirmed'])
  if(c.body.confirmed!==true)throw new HttpError(422,'Explicit shared template publication required')
  const k=kind(c.body.kind),name=str(c.body.name,'name',200),description=str(c.body.description,'description',2000,true),content=str(c.body.content,'template content',100000),id=randomUUID(),t=now()
  validateResourceContent(k,content)
  return tx(d,()=>{d.prepare('INSERT INTO resources VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,k,'library',name,description,1,'human-created','unverified',t,t);d.prepare('INSERT INTO resource_versions VALUES(?,?,?,?,?,?,?)').run(id,1,content,name,description,a.userId,t);audit(d,a,id,'SHARED_TEMPLATE_PUBLISHED');return reply(201,resView(d,resRow(d,a,id),true))})
 }
 const rm=p.match(/^\/api\/v2\/resources\/([^/]+)(?:\/(versions|restore))?$/)
 if(rm){
  requireRole(c,...staff);const r=resRow(d,a,rm[1],m!=='GET')
  if(m==='GET'&&!rm[2])return reply(200,resView(d,r,true))
  if(m==='GET'&&rm[2]==='versions')return reply(200,{items:d.prepare('SELECT version,content,name,description,created_at AS createdAt FROM resource_versions WHERE resource_id=? ORDER BY version DESC').all(r.id)})
  if(m==='PATCH'&&!rm[2]||m==='POST'&&rm[2]==='restore'){
   const restore=rm[2]==='restore';only(c.body,restore?['expectedVersion','version']:['expectedVersion','name','description','content'])
   const expected=version(c.body.expectedVersion);if(expected!==r.version)throw new HttpError(409,'Version conflict')
   const old=d.prepare('SELECT * FROM resource_versions WHERE resource_id=? AND version=?').get(r.id,restore?version(c.body.version):r.version) as Row|undefined
   if(!old)throw new HttpError(404,'Version not found')
   const name=restore?old.name:c.body.name===undefined?r.name:str(c.body.name,'name',200),desc=restore?old.description:c.body.description===undefined?r.description:str(c.body.description,'description',2000,true),content=restore?old.content:c.body.content===undefined?old.content:str(c.body.content,'content',100000),next=expected+1,t=now()
   validateResourceContent(r.kind,content)
   return tx(d,()=>{const result=d.prepare("UPDATE resources SET name=?,description=?,version=?,updated_at=?,approval_status='unverified' WHERE id=? AND tenant_id=? AND owner_id=? AND version=?").run(name,desc,next,t,r.id,a.tenantId,a.userId,expected);if(Number(result.changes)!==1)throw new HttpError(409,'Version conflict');d.prepare('INSERT INTO resource_versions VALUES(?,?,?,?,?,?,?)').run(r.id,next,content,name,desc,a.userId,t);audit(d,a,r.id,restore?'RESOURCE_RESTORED':'RESOURCE_UPDATED');return reply(200,resView(d,resRow(d,a,r.id),true))})
  }
 }
 if(p==='/api/v2/reference-documents'&&m==='GET'){
  const cp=corpus(c.query.get('corpus')),offset=bounded(c.query.get('offset'),0,100000),limit=Math.max(1,bounded(c.query.get('limit'),50,100))
  return reply(200,listPublicDocs(d,a,cp,offset,limit))
 }
 const chunk=p.match(/^\/api\/v2\/reference-chunks\/([^/]+)$/)
 if(chunk&&m==='GET')return reply(200,getReferenceChunk(d,a,chunk[1]))
 const ref=p.match(/^\/api\/v2\/reference-documents\/([^/]+)$/)
 if(ref&&m==='GET')return reply(200,getPublicDoc(d,a,ref[1],bounded(c.query.get('offset'),0,100000),Math.max(1,bounded(c.query.get('limit'),30,50))))
 if(p==='/api/v2/documents'){
  if(m==='GET'){
   const cp=corpus(c.query.get('corpus'));corpusGate(a,cp)
   const rows=d.prepare("SELECT id,corpus,title,source_url,classification,verification_status,effective_status,content_sha256,metadata_json,source_type,created_at FROM documents WHERE tenant_id=? AND corpus=? AND (?='dev' AND owner_id=? OR classification='public-approved' AND verification_status='verified') ORDER BY created_at DESC LIMIT 500").all(a.tenantId,cp,a.role,a.userId) as Row[]
   return reply(200,{items:rows.map(r=>docView(r)),publicReference:publicCounts(d,cp)})
  }
  if(m==='POST'){
   requireRole(c,'dev');only(c.body,['corpus','title','sourceUrl','content','metadata'])
   const cp=corpus(c.body.corpus),title=str(c.body.title,'title',200),src=url(c.body.sourceUrl),content=str(c.body.content,'content',500000),id=randomUUID()
   const md=c.body.metadata??{};if(!md||typeof md!=='object'||Array.isArray(md))throw new HttpError(422,'Metadata object required')
   const metadata=JSON.stringify(md);if(metadata.length>20000)throw new HttpError(422,'Metadata too large')
   return tx(d,()=>{d.prepare('INSERT INTO documents VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,cp,title,src,content,'staging/unverified','unverified','unverified',createHash('sha256').update(content).digest('hex'),metadata,'human-created',now());audit(d,a,id,'DOCUMENT_CREATED');return reply(201,docView(d.prepare('SELECT * FROM documents WHERE id=? AND tenant_id=?').get(id,a.tenantId) as Row))})
  }
 }
 const doc=p.match(/^\/api\/v2\/documents\/([^/]+)$/)
 if(doc&&m==='PATCH'){
  requireRole(c,'dev');only(c.body,['metadata','sourceUrl','expectedSha256'])
  const x=d.prepare('SELECT * FROM documents WHERE id=? AND tenant_id=? AND owner_id=?').get(doc[1],a.tenantId,a.userId) as Row|undefined
  if(!x)throw new HttpError(404,'Document not granted')
  if(x.content_sha256!==c.body.expectedSha256)throw new HttpError(409,'Document revision conflict')
  const md=c.body.metadata;if(!md||typeof md!=='object'||Array.isArray(md))throw new HttpError(422,'Metadata object required')
  const serialized=JSON.stringify(md);if(serialized.length>20000)throw new HttpError(422,'Metadata too large')
  const src=c.body.sourceUrl===undefined?x.source_url:url(c.body.sourceUrl)
  return tx(d,()=>{d.prepare("UPDATE documents SET source_url=?,metadata_json=?,classification='staging/unverified',verification_status='unverified',effective_status='unverified' WHERE id=? AND tenant_id=? AND owner_id=?").run(src,serialized,x.id,a.tenantId,a.userId);audit(d,a,x.id,'DOCUMENT_METADATA_UPDATED');return reply(200,docView(d.prepare('SELECT * FROM documents WHERE id=? AND tenant_id=?').get(x.id,a.tenantId) as Row))})
 }
 if(p==='/api/v2/retrieval'&&m==='GET'){
  const cp=corpus(c.query.get('corpus'));corpusGate(a,cp);const q=str(c.query.get('q'),'query',200),start=performance.now()
  // Tenant-owned/approved records remain SQL-scoped. Public references have separate hybrid indices.

  const limit=Math.max(1,bounded(c.query.get('limit'),20,50)),pub=runtimeConfig?await hybridSearch(c,cp,q,limit):{...searchPublic(d,a,cp,q,limit),method:'fts5-bm25',embeddingStatus:'disconnected',rerankerStatus:'not-run',reranked:0}
  if(runtimeConfig)corpusGate(recheck(c),cp)
  const rows=d.prepare("SELECT id,corpus,title,source_url,substr(content,1,20000) AS content,length(content) AS content_length,classification,verification_status,effective_status,content_sha256,metadata_json,source_type,created_at FROM documents WHERE tenant_id=? AND corpus=? AND (?='dev' AND owner_id=? OR classification='public-approved' AND verification_status='verified') AND (instr(lower(title),lower(?))>0 OR instr(lower(content),lower(?))>0) ORDER BY created_at DESC LIMIT 50").all(a.tenantId,cp,a.role,a.userId,q,q) as Row[]
  const local=rows.map(r=>({...docView(r,true),excerptOnly:r.content_length>20000}))
  const items=(runtimeConfig?[...local,...pub.items]:[...pub.items,...local]).slice(0,limit)
  const method=pub.items.length?(items.some(r=>r.sourceType!=='imported-public-reference')?pub.method+'+tenant-keyword':pub.method):'keyword-substring'
  const elapsed=performance.now()-start,id=randomUUID()
  d.prepare('INSERT INTO retrieval_traces VALUES(?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,cp,q,method,JSON.stringify([...new Set(items.map(r=>r.id))]),items.length,elapsed,now())
  return reply(200,{traceId:id,method,matchMode:pub.matchMode,embeddingStatus:pub.embeddingStatus,rerankerStatus:pub.rerankerStatus,reranked:pub.reranked,items,count:items.length,latencyMs:elapsed,publicReference:publicCounts(d,cp)})

 }
 if(p==='/api/v2/retrieval-traces'&&m==='GET'){
  requireRole(c,'dev','lawyer','soc','customer');return reply(200,{items:d.prepare('SELECT id,corpus,query,method,document_ids AS documentIds,result_count AS resultCount,latency_ms AS latencyMs,created_at AS createdAt FROM retrieval_traces WHERE tenant_id=? AND actor_id=? AND (?=\'dev\' OR corpus=?) ORDER BY created_at DESC LIMIT 500').all(a.tenantId,a.userId,a.role,a.role==='soc'?'security':'legal')})
 }
 if(p==='/api/v2/intelligence/channels'){
  requireRole(c,...staff)
  if(m==='GET')return reply(200,{collectorStatus:'disconnected',items:(d.prepare('SELECT * FROM intelligence_channels WHERE tenant_id=? AND owner_id=? ORDER BY updated_at DESC').all(a.tenantId,a.userId) as Row[]).map(publicOwn)})
  if(m==='POST'){
   only(c.body,['name','topic','keywords','url','intervalMinutes','alertCondition','enabled'])
   const n=Number(c.body.intervalMinutes);if(!Number.isInteger(n)||n<15||n>10080||typeof c.body.enabled!=='boolean')throw new HttpError(422,'Invalid collection settings')
   const id=randomUUID(),t=now(),name=str(c.body.name,'name',200),topic=str(c.body.topic,'topic',1000),keywords=str(c.body.keywords,'keywords',2000,true),u=url(c.body.url),cond=str(c.body.alertCondition,'alert condition',2000,true)
   return tx(d,()=>{d.prepare('INSERT INTO intelligence_channels VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,name,topic,keywords,u,n,cond,c.body.enabled?1:0,1,t,t);audit(d,a,id,'CHANNEL_CONFIG_CREATED');return reply(201,{...publicOwn(own(d,a,'intelligence_channels',id)),collectorStatus:'disconnected'})})
  }
 }
 const ch=p.match(/^\/api\/v2\/intelligence\/channels\/([^/]+)$/)
 if(ch&&m==='PATCH'){
  requireRole(c,...staff);const r=own(d,a,'intelligence_channels',ch[1]);only(c.body,['enabled','expectedVersion']);if(typeof c.body.enabled!=='boolean'||version(c.body.expectedVersion)!==r.version)throw new HttpError(409,'Invalid update or version conflict')
  return tx(d,()=>{d.prepare('UPDATE intelligence_channels SET enabled=?,version=version+1,updated_at=? WHERE id=? AND tenant_id=? AND owner_id=? AND version=?').run(c.body.enabled?1:0,now(),r.id,a.tenantId,a.userId,r.version);audit(d,a,r.id,'CHANNEL_CONFIG_UPDATED');return reply(200,{...publicOwn(own(d,a,'intelligence_channels',r.id)),collectorStatus:'disconnected'})})
 }
 if(p==='/api/v2/assessments'){
  requireRole(c,'audit')
  if(m==='GET')return reply(200,{runtimeStatus:'disconnected',items:(d.prepare('SELECT * FROM assessments WHERE tenant_id=? AND owner_id=? ORDER BY updated_at DESC').all(a.tenantId,a.userId) as Row[]).map(publicOwn)})
  if(m==='POST'){
   only(c.body,['caseId','title','scope','authorization','evidence','report']);const cid=str(c.body.caseId,'case',64,true)
   if(cid&&!d.prepare("SELECT id FROM cases WHERE id=? AND tenant_id=? AND handler_id=? AND recipient_role='audit' AND status IN('working','waiting_review','completed')").get(cid,a.tenantId,a.userId))throw new HttpError(403,'CASE assignment required')
   const id=randomUUID(),t=now()
   const title=str(c.body.title,'title',200),scope=str(c.body.scope,'scope',8000),auth=str(c.body.authorization,'authorization',8000),evidence=str(c.body.evidence,'evidence',20000,true),report=str(c.body.report,'report',20000,true)
   return tx(d,()=>{d.prepare('INSERT INTO assessments VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,cid||null,title,scope,auth,evidence,report,'draft',1,'human-created',t,t);audit(d,a,id,'ASSESSMENT_CREATED');return reply(201,publicOwn(own(d,a,'assessments',id)))})
  }
 }
 const as=p.match(/^\/api\/v2\/assessments\/([^/]+)$/)
 if(as&&m==='PATCH'){
  requireRole(c,'audit');const r=own(d,a,'assessments',as[1]);only(c.body,['expectedVersion','evidence','report']);if(version(c.body.expectedVersion)!==r.version)throw new HttpError(409,'Version conflict')
  const e=c.body.evidence===undefined?r.evidence:str(c.body.evidence,'evidence',20000,true),rep=c.body.report===undefined?r.report:str(c.body.report,'report',20000,true)
  return tx(d,()=>{d.prepare('UPDATE assessments SET evidence=?,report=?,version=version+1,updated_at=? WHERE id=? AND tenant_id=? AND owner_id=? AND version=?').run(e,rep,now(),r.id,a.tenantId,a.userId,r.version);audit(d,a,r.id,'ASSESSMENT_UPDATED');return reply(200,publicOwn(own(d,a,'assessments',r.id)))})
 }
 if(p==='/api/v2/agent-profiles'){
  requireRole(c,...staff)
  if(m==='GET')return reply(200,{runtimeStatus:'disconnected',items:(d.prepare('SELECT * FROM agent_profiles WHERE tenant_id=? AND owner_id=? ORDER BY updated_at DESC').all(a.tenantId,a.userId) as Row[]).map(publicOwn)})
  if(m==='POST'){
   only(c.body,['name','agentType','instructions']);const id=randomUUID(),t=now(),n=str(c.body.name,'name',200),at=type(c.body.agentType),i=str(c.body.instructions,'instructions',20000)
   return tx(d,()=>{d.prepare('INSERT INTO agent_profiles VALUES(?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,n,at,i,1,t,t);audit(d,a,id,'AGENT_PROFILE_CREATED');return reply(201,publicOwn(own(d,a,'agent_profiles',id)))})
  }
 }
 const ap=p.match(/^\/api\/v2\/agent-profiles\/([^/]+)$/)
 if(ap&&m==='PATCH'){
  requireRole(c,...staff);const r=own(d,a,'agent_profiles',ap[1]);only(c.body,['expectedVersion','name','instructions']);if(version(c.body.expectedVersion)!==r.version)throw new HttpError(409,'Version conflict')
  const n=c.body.name===undefined?r.name:str(c.body.name,'name',200),i=c.body.instructions===undefined?r.instructions:str(c.body.instructions,'instructions',20000)
  return tx(d,()=>{d.prepare('UPDATE agent_profiles SET name=?,instructions=?,version=version+1,updated_at=? WHERE id=? AND tenant_id=? AND owner_id=? AND version=?').run(n,i,now(),r.id,a.tenantId,a.userId,r.version);audit(d,a,r.id,'AGENT_PROFILE_UPDATED');return reply(200,publicOwn(own(d,a,'agent_profiles',r.id)))})
 }
 if(p==='/api/v2/runs'){requireRole(c,...staff);return reply(503,{status:'disconnected',detail:'Agent runtime not connected; no generated runs'})}
 return reply(405,{detail:'Method or capability unavailable'})
}
