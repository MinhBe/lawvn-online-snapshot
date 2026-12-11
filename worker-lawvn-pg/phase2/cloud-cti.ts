import type {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {HttpError,reply,requireRole,only,str,tx,now,type Ctx,type Actor,type Reply,type Role} from './contracts.ts'
import {authenticate} from './auth.ts'
import {InfrastructureClient,type Binding,type Provider} from './cloud-infra-client.ts'
type Row=Record<string,any>
export type CloudReadOptions={binding:Binding;tenantId:string;roles:readonly Role[]}
const providers=['cisa-kev','nvd','msrc'] as const
const base='/api/v2/cloud/cti'
export function migrateCloudCTI(d:DatabaseSync){
 d.exec("CREATE UNIQUE INDEX IF NOT EXISTS p25_investigation_scope ON investigations(tenant_id,owner_id,id); CREATE TABLE IF NOT EXISTS cloud_cti_investigation_links(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,owner_id TEXT NOT NULL,investigation_id TEXT NOT NULL,provider TEXT NOT NULL CHECK(provider IN('cisa-kev','nvd','msrc')),source_id TEXT NOT NULL,source_hash TEXT NOT NULL,snapshot_hash TEXT NOT NULL,observed_at TEXT NOT NULL,metadata_json TEXT NOT NULL,correlation_id TEXT NOT NULL,linked_at TEXT NOT NULL,UNIQUE(tenant_id,investigation_id,provider,source_id,source_hash),FOREIGN KEY(tenant_id,owner_id,investigation_id) REFERENCES investigations(tenant_id,owner_id,id)); CREATE INDEX IF NOT EXISTS p25_cti_investigation_links_scope ON cloud_cti_investigation_links(tenant_id,owner_id,investigation_id,linked_at)")
}
function grant(c:Ctx,o:CloudReadOptions|undefined,roles:readonly Role[]){
 const a=requireRole(c,...roles)
 if(!o)throw new HttpError(503,'Private Cloud InfrastructureRead transport not configured')
 if(a.tenantId!==o.tenantId||!o.roles.includes(a.role))throw new HttpError(403,'Cloud scope not granted')
 return a
}
function verifyAfter(c:Ctx,o:CloudReadOptions,a:Actor){
 if(c.signal?.aborted)throw new HttpError(408,'Request cancelled')
 const current=authenticate(c.db,c.cookie)
 if(!current||current.userId!==a.userId||current.tenantId!==a.tenantId||current.role!==a.role||current.tenantId!==o.tenantId||!o.roles.includes(current.role))throw new HttpError(403,'Authority changed')
 return current
}
function ownInvestigation(c:Ctx,a:Actor,id:string){
 const r=c.db.prepare('SELECT id,case_id FROM investigations WHERE tenant_id=? AND owner_id=? AND id=?').get(a.tenantId,a.userId,id) as Row|undefined
 if(!r)throw new HttpError(404,'Investigation not granted')
 if(r.case_id&&!c.db.prepare("SELECT 1 FROM cases WHERE id=? AND tenant_id=? AND handler_id=? AND recipient_role='soc' AND customer_id IS NULL AND status IN('working','waiting_review','completed')").get(r.case_id,a.tenantId,a.userId))throw new HttpError(404,'Investigation CASE no longer granted')
 return r
}
function provider(x:unknown):Provider{
 if(typeof x!=='string'||!providers.includes(x as Provider))throw new HttpError(422,'Invalid CTI provider')
 return x as Provider
}
function cursor(x:unknown){
 if(typeof x!=='string'||!/^[A-Za-z0-9_.:-]{0,128}$/.test(x))throw new HttpError(422,'Invalid CTI cursor')
 return x
}
function limit(x:unknown){
 if(typeof x!=='string'||!/^[1-9]\d{0,2}$/.test(x)||Number(x)>100)throw new HttpError(422,'Invalid CTI limit')
 return Number(x)
}
function strictQuery(q:URLSearchParams,keys:readonly string[]){
 if([...q.keys()].some(k=>!keys.includes(k)||q.getAll(k).length!==1))throw new HttpError(400,'Invalid CTI query')
}
function readResult<T>(r:{kind:string;http:number|null;correlation_id:string;value?:T}){
 if(!('value' in r)||r.kind!=='ok'||r.http!==200)throw new HttpError(503,'Cloud CTI unavailable or not fresh')
 return r.value as T
}
export function createCloudCTI(o?:CloudReadOptions){
 // Configuration only supplied by the authenticated server runtime. Never from browser claims.
 const cfg=o?{binding:o.binding,tenantId:o.tenantId,roles:Object.freeze([...o.roles])}:undefined
 const client=cfg?new InfrastructureClient(cfg.binding,6000):undefined
 return async function(c:Ctx):Promise<Reply|null>{
  if(c.path!==base&&!c.path.startsWith(base+'/'))return null
  const m=c.method,d=c.db,p=c.path
  const roles=['soc','admin','dev'] as const
  // Auth before path/query parsing or external request.
  const a=requireRole(c,...roles)
  const match=p.match(/^\/api\/v2\/cloud\/cti\/investigations\/([^/]+)\/links$/)
  if(match&&m==='GET'){
   requireRole(c,'soc');strictQuery(c.query,[]);ownInvestigation(c,a,match[1])
   const rows=d.prepare('SELECT id,provider,source_id,source_hash,snapshot_hash,observed_at,metadata_json,correlation_id,linked_at FROM cloud_cti_investigation_links WHERE tenant_id=? AND owner_id=? AND investigation_id=? ORDER BY linked_at DESC,id LIMIT 100').all(a.tenantId,a.userId,match[1]) as Row[]
   return reply(200,{items:rows.map(({metadata_json,...x})=>({...x,data:JSON.parse(metadata_json)})),scope:'persisted-public-intelligence-reference',liveDetection:false})
  }
  if(match&&m==='POST'){
   requireRole(c,'soc');strictQuery(c.query,[]);ownInvestigation(c,a,match[1]);only(c.body,['provider','sourceId','sourceHash','snapshotHash','after','limit','confirmed'])
   if(c.body.confirmed!==true)throw new HttpError(422,'Explicit CTI reference confirmation required')
   const pvd=provider(c.body.provider),sourceId=str(c.body.sourceId,'source ID',128),sourceHash=str(c.body.sourceHash,'source hash',64),snapshotHash=str(c.body.snapshotHash,'snapshot hash',64),after=cursor(c.body.after??''),lim=limit(String(c.body.limit??25))
   if(!/^[a-f0-9]{64}$/.test(sourceHash)||!/^[a-f0-9]{64}$/.test(snapshotHash))throw new HttpError(422,'Invalid source fingerprint')
   grant(c,cfg,['soc'])
   const result=await client!.intelligenceRecords(pvd,lim,after)
   const current=verifyAfter(c,cfg!,a),page=readResult(result)
   const x=page.items.find(x=>x.source_id===sourceId&&x.content_sha256===sourceHash)
   if(!x||page.source_snapshot_sha256!==snapshotHash)throw new HttpError(409,'CTI snapshot changed; refresh before linking')
   const id=randomUUID(),t=now()
   return tx(d,()=>{
    ownInvestigation(c,current,match[1])
    const prior=d.prepare('SELECT id FROM cloud_cti_investigation_links WHERE tenant_id=? AND investigation_id=? AND provider=? AND source_id=? AND source_hash=?').get(current.tenantId,match[1],pvd,sourceId,sourceHash) as Row|undefined
    if(prior)return reply(200,{id:prior.id,duplicate:true,source:'external-intelligence',liveDetection:false})
    d.prepare('INSERT INTO cloud_cti_investigation_links VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run(id,current.tenantId,current.userId,match[1],pvd,sourceId,sourceHash,snapshotHash,x.observed_at,JSON.stringify(x.data),result.correlation_id,t)
    d.prepare('INSERT INTO governance_audit VALUES(?,?,?,?,?,?)').run(randomUUID(),current.tenantId,current.userId,match[1],'CTI_REFERENCE_LINKED',t)
    return reply(201,{id,duplicate:false,source:'external-intelligence',liveDetection:false,sourceHash,snapshotHash,correlationId:result.correlation_id})
   })
  }
  if(m!=='GET')throw new HttpError(405,'Cloud CTI read-only')
  if(p===base+'/sources'){
   strictQuery(c.query,[]);grant(c,cfg,roles)
   const r=await client!.intelligenceSources();verifyAfter(c,cfg!,a)
   // Existing SDK verifies source provenance and retains partial status; no stale source claims.
   const v=readResult(r)
   return reply(200,{status:v.status,items:v.items.map(x=>({provider:x.provider,status:x.status,record_count:x.record_count,last_success:x.last_success,last_attempt:x.last_attempt,snapshot_sha256:x.snapshot_sha256,provenance:x.provenance,checkpoint:x.checkpoint,verification:x.verification})),correlationId:r.correlation_id,scope:'private-cloud-cti-read'})
  }
  if(p===base+'/records'){
   strictQuery(c.query,['provider','limit','after'])
   const pvd=provider(c.query.get('provider')),lim=limit(c.query.get('limit')??'25'),after=cursor(c.query.get('after')??'')
   grant(c,cfg,roles)
   const r=await client!.intelligenceRecords(pvd,lim,after);verifyAfter(c,cfg!,a);const v=readResult(r)
   return reply(200,{status:v.status,items:v.items.map(x=>({source_id:x.source_id,provider:x.provider,modified_at:x.modified_at,content_sha256:x.content_sha256,observed_at:x.observed_at,data:x.data,source_trust:x.source_trust})),next_cursor:v.next_cursor,source_snapshot_sha256:v.source_snapshot_sha256,correlationId:r.correlation_id,scope:'private-cloud-cti-read'})
  }
  if(p===base+'/status'){
   strictQuery(c.query,[]);grant(c,cfg,roles)
   const r=await client!.soc();verifyAfter(c,cfg!,a)
   if(r.kind!=='not_ready'||r.http!==503||!('value' in r))throw new HttpError(503,'SOC diagnostic unavailable')
   return reply(503,{...r.value,correlationId:r.correlation_id})
  }
  throw new HttpError(404,'Cloud CTI route unavailable')
 }
}
