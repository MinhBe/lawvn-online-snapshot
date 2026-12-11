import type {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import {createHash,randomUUID} from 'node:crypto'
import {HttpError,reply,requireRole,str,only,tx,now,type Actor,type Ctx,type Reply} from './contracts.ts'
import {validateResourceContent} from './workflow.ts'
type R=Record<string,any>
const staff=['admin','lawyer','soc','audit','dev'] as const
const kinds=['skills','workflows','prompts','forms','policies','playbooks','criteria','tests','standards']
const digest=(s:string|Buffer)=>createHash('sha256').update(s).digest('hex')
export function migrateReferenceLibrary(d:DatabaseSync){
 d.exec("CREATE TABLE IF NOT EXISTS reference_library(id TEXT PRIMARY KEY,external_id TEXT NOT NULL,kind TEXT NOT NULL,domain TEXT NOT NULL CHECK(domain IN('general','security')),name TEXT NOT NULL,description TEXT NOT NULL,version INTEGER NOT NULL CHECK(version>0),source_sha256 TEXT NOT NULL,provenance_json TEXT NOT NULL,imported_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS reference_library_versions(resource_id TEXT NOT NULL REFERENCES reference_library(id),version INTEGER NOT NULL,content TEXT NOT NULL,content_sha256 TEXT NOT NULL,name TEXT NOT NULL,description TEXT NOT NULL,PRIMARY KEY(resource_id,version)); CREATE TABLE IF NOT EXISTS resource_lineage(resource_id TEXT PRIMARY KEY REFERENCES resources(id),reference_id TEXT NOT NULL,reference_version INTEGER NOT NULL,reference_content_sha256 TEXT NOT NULL,provenance_json TEXT NOT NULL,created_at TEXT NOT NULL,FOREIGN KEY(reference_id,reference_version) REFERENCES reference_library_versions(resource_id,version)); CREATE INDEX IF NOT EXISTS reference_library_kind ON reference_library(kind,domain,name);")
}
export function installReferenceLibrary(d:DatabaseSync,file:string,expectedSha:string){
 const b=fs.readFileSync(file);if(b.length>4*1024*1024||digest(b)!==expectedSha)throw Error('Catalog checksum mismatch')
 const raw=JSON.parse(b.toString('utf8'));if(raw.format!=='lawvn-reference-catalog-v1'||!Array.isArray(raw.items)||raw.items.length>1000)throw Error('Invalid catalog')
 const seen=new Set<string>()
 for(const x of raw.items){
  if(!/^ref-[a-f0-9]{48}$/.test(x.id)||seen.has(x.id)||!kinds.includes(x.kind)||!['general','security'].includes(x.domain)||x.version!==1||typeof x.name!=='string'||!x.name.trim()||x.name.length>200||typeof x.description!=='string'||x.description.length>2000||typeof x.content!=='string'||!x.content.trim()||x.content.length>100000||digest(x.content)!==x.contentSha256||!x.provenance||!['LAWVN-baseline','Wazuh-Autopilot'].includes(x.provenance.repository)||!/^[a-f0-9]{64}$/.test(x.provenance.sourceSha256))throw Error('Invalid reference definition')
  if(x.provenance.path.includes('..')||x.provenance.path.includes('\\')||x.provenance.path.startsWith('/'))throw Error('Invalid source path')
  seen.add(x.id);validateResourceContent(x.kind,x.content)
 }
 return tx(d,()=>{
  const put=d.prepare('INSERT INTO reference_library VALUES(?,?,?,?,?,?,?,?,?,?)'),version=d.prepare('INSERT INTO reference_library_versions VALUES(?,?,?,?,?,?)')
  let inserted=0
  for(const x of raw.items){
   const old=d.prepare('SELECT l.*,v.content_sha256 FROM reference_library l JOIN reference_library_versions v ON v.resource_id=l.id AND v.version=l.version WHERE l.id=?').get(x.id) as R|undefined
   if(old){if(old.content_sha256!==x.contentSha256||old.version!==x.version||old.provenance_json!==JSON.stringify(x.provenance))throw Error('Reference changed; explicit version migration required');continue}
   put.run(x.id,x.externalId,x.kind,x.domain,x.name,x.description,x.version,x.provenance.sourceSha256,JSON.stringify(x.provenance),now())
   version.run(x.id,x.version,x.content,x.contentSha256,x.name,x.description);inserted++
  }
  return {items:raw.items.length,inserted,unchanged:raw.items.length-inserted,sha256:expectedSha}
 })
}
const securityRoles=['admin','soc','audit','dev']
function mayRead(a:Actor,r:R){return a.role!=='customer'&&(r.domain==='general'||securityRoles.includes(a.role))}
function recordView(r:R){return {id:r.id,kind:r.kind,scope:'library',name:r.name,description:r.description,version:r.version,sourceType:'source-reference',approvalStatus:'reference-only',domain:r.domain,provenance:JSON.parse(r.provenance_json),contentSha256:r.content_sha256,createdAt:r.imported_at,updatedAt:r.imported_at}}
export function referenceList(d:DatabaseSync,a:Actor,kind:string|null=null){
 if(kind&&!kinds.includes(kind))throw new HttpError(422,'Invalid reference kind')
 if(!staff.includes(a.role as typeof staff[number]))throw new HttpError(403,'Staff reference library only')
 return (d.prepare("SELECT l.*,v.content_sha256 FROM reference_library l JOIN reference_library_versions v ON v.resource_id=l.id AND v.version=l.version WHERE (?='' OR l.kind=?) AND (l.domain='general' OR ?=1) ORDER BY l.kind,l.name,l.id LIMIT 500").all(kind||'',kind||'',securityRoles.includes(a.role)?1:0) as R[]).map(recordView)
}
function lookup(d:DatabaseSync,a:Actor,id:string){
 const r=d.prepare('SELECT l.*,v.content,v.content_sha256 FROM reference_library l JOIN reference_library_versions v ON v.resource_id=l.id AND v.version=l.version WHERE l.id=?').get(id) as R|undefined
 if(!r||!mayRead(a,r))throw new HttpError(404,'Reference not granted')
 return r
}
export function resourceLineage(d:DatabaseSync,id:string){const r=d.prepare('SELECT reference_id AS referenceId,reference_version AS referenceVersion,reference_content_sha256 AS referenceContentSha256,provenance_json FROM resource_lineage WHERE resource_id=?').get(id) as R|undefined;return r?{referenceId:r.referenceId,referenceVersion:r.referenceVersion,referenceContentSha256:r.referenceContentSha256,provenance:JSON.parse(r.provenance_json)}:null}
export function copyReference(d:DatabaseSync,a:Actor,id:string,scope:'custom'|'library',name?:string,desc?:string){
 const r=lookup(d,a,id)
 if(r.kind==='standards')throw new HttpError(422,'Standard references are immutable')
 if(scope==='library'&&a.role!=='admin')throw new HttpError(403,'Manager publication required')
 const newId=randomUUID(),t=now(),n=name||r.name,description=desc??r.description
 return tx(d,()=>{
  // No model/tool execution follows publication. User must separately review and grant.
  if(scope==='library'){
   const prior=d.prepare("SELECT x.id FROM resources x JOIN resource_lineage l ON l.resource_id=x.id WHERE x.tenant_id=? AND x.scope='library' AND l.reference_id=? AND l.reference_version=?").get(a.tenantId,id,r.version) as R|undefined
   if(prior)return {id:prior.id,kind:r.kind,scope,version:r.version,alreadyPublished:true,sourceType:'source-reference',approvalStatus:'unverified'}
  }
  d.prepare('INSERT INTO resources VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run(newId,a.tenantId,a.userId,r.kind,scope,n,description,r.version,'source-reference','unverified',t,t)
  d.prepare('INSERT INTO resource_versions VALUES(?,?,?,?,?,?,?)').run(newId,r.version,r.content,n,description,a.userId,t)
  d.prepare('INSERT INTO resource_lineage VALUES(?,?,?,?,?,?)').run(newId,id,r.version,r.content_sha256,r.provenance_json,t)
  d.prepare('INSERT INTO data_audit VALUES(?,?,?,?,?,?)').run(randomUUID(),a.tenantId,a.userId,newId,scope==='library'?'REFERENCE_PUBLISHED':'REFERENCE_CLONED',t)
  return {id:newId,kind:r.kind,scope,name:n,description,version:r.version,sourceType:'source-reference',approvalStatus:'unverified',content:r.content,lineage:resourceLineage(d,newId)}
 })
}
export function handleReferenceLibrary(c:Ctx):Reply|null{
 const p=c.path,m=c.method,d=c.db
 if(p==='/api/v2/reference-library'&&m==='GET'){const a=requireRole(c,...staff);return reply(200,{items:referenceList(d,a,c.query.get('kind')),scope:'read-only-source-reference',execution:'not-authorized'})}
 const match=p.match(/^\/api\/v2\/(?:reference-library|resources)\/(ref-[a-f0-9]{48})(?:\/(versions|publish))?$/)
 if(match){
  const a=requireRole(c,...staff),r=lookup(d,a,match[1])
  if(m==='GET'&&!match[2])return reply(200,{...recordView(r),content:r.content,execution:'reference-only'})
  if(m==='GET'&&match[2]==='versions')return reply(200,{items:d.prepare('SELECT version,content,name,description,content_sha256 AS contentSha256 FROM reference_library_versions WHERE resource_id=? ORDER BY version DESC').all(r.id)})
  if(m==='POST'&&match[2]==='publish'){requireRole(c,'admin');only(c.body,['confirmed']);if(c.body.confirmed!==true)throw new HttpError(422,'Explicit reference publication required');return reply(201,copyReference(d,a,r.id,'library'))}
  throw new HttpError(405,'Reference definitions are immutable')
 }
 if(p==='/api/v2/resources'&&m==='POST'&&typeof c.body.sourceResourceId==='string'&&/^ref-[a-f0-9]{48}$/.test(c.body.sourceResourceId)){
  const a=requireRole(c,...staff);only(c.body,['kind','name','description','sourceResourceId'])
  const r=lookup(d,a,c.body.sourceResourceId);if(r.kind!==c.body.kind)throw new HttpError(422,'Resource kind mismatch')
  return reply(201,copyReference(d,a,r.id,'custom',str(c.body.name,'name',200),str(c.body.description,'description',2000,true)))
 }
 return null
}
