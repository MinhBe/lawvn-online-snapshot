import type {DatabaseSync} from 'node:sqlite'
import {randomUUID,createHash} from 'node:crypto'
import {HttpError,reply,requireActor,str,only,tx,now,type Actor,type Ctx,type Reply} from './contracts.ts'
type Row=Record<string,any>
const MAX_FILE=512*1024,MAX_OWNER=32*1024*1024,MAX_FILES=256
const allowed:Record<string,string>={txt:'text/plain',md:'text/markdown',pdf:'application/pdf',docx:'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}
export function migrateAttachments(d:DatabaseSync){
 d.exec("CREATE TABLE IF NOT EXISTS private_attachments(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),name TEXT NOT NULL,mime TEXT NOT NULL,size_bytes INTEGER NOT NULL CHECK(size_bytes>0 AND size_bytes<=524288),sha256 TEXT NOT NULL,data BLOB NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL); CREATE INDEX IF NOT EXISTS private_attachment_owner ON private_attachments(tenant_id,owner_id,created_at); CREATE TABLE IF NOT EXISTS case_attachment_grants(case_id TEXT NOT NULL REFERENCES cases(id),attachment_id TEXT NOT NULL REFERENCES private_attachments(id),granted_by TEXT NOT NULL REFERENCES users(id),granted_at TEXT NOT NULL,PRIMARY KEY(case_id,attachment_id));")
}
function own(d:DatabaseSync,a:Actor,id:string,includeData=false){
 const cols=includeData?'*':'id,name,mime,size_bytes,sha256,source_type,created_at'
 const x=d.prepare('SELECT '+cols+' FROM private_attachments WHERE id=? AND tenant_id=? AND owner_id=?').get(id,a.tenantId,a.userId) as Row|undefined
 if(!x)throw new HttpError(404,'Attachment not granted')
 return x
}
function view(r:Row){return {id:r.id,name:r.name,mime:r.mime,sizeBytes:r.size_bytes,sha256:r.sha256,sourceType:r.source_type,verificationStatus:'unverified',createdAt:r.created_at}}
function payload(r:Row){return {...view(r),base64:Buffer.from(r.data as Uint8Array).toString('base64')}}
function caseAllowed(d:DatabaseSync,a:Actor,id:string){
 const r=d.prepare('SELECT id,customer_id,handler_id,recipient_role,specialization,status FROM cases WHERE id=? AND tenant_id=?').get(id,a.tenantId) as Row|undefined
 if(!r||!r.customer_id)throw new HttpError(404,'CASE attachment scope not granted')
 if(a.role==='customer'&&r.customer_id===a.userId)return r
 if(a.role==='lawyer'&&r.handler_id===a.userId&&r.recipient_role==='lawyer'&&(!r.specialization||a.specializations.includes(r.specialization))&&['working','waiting_review','completed'].includes(r.status))return r
 throw new HttpError(404,'CASE attachment scope not granted')
}
function audit(d:DatabaseSync,a:Actor,id:string,event:string){d.prepare('INSERT INTO business_events VALUES(?,?,?,?,?,?)').run(randomUUID(),a.tenantId,a.userId,id,event,now())}
export function handleAttachments(c:Ctx):Reply|null{
 const p=c.path,m=c.method,d=c.db
 if(!/^\/api\/v2\/(?:attachments|case-files)(?:\/|$)/.test(p))return null
 const a=requireActor(c)
 if(p==='/api/v2/attachments'){
  if(m==='GET')return reply(200,{items:(d.prepare('SELECT id,name,mime,size_bytes,sha256,source_type,created_at FROM private_attachments WHERE tenant_id=? AND owner_id=? ORDER BY created_at DESC LIMIT 256').all(a.tenantId,a.userId) as Row[]).map(view),maxFileBytes:MAX_FILE,maxOwnerBytes:MAX_OWNER})
  if(m==='POST'){
   only(c.body,['name','base64']);const name=str(c.body.name,'filename',180)
   if(/[/\\:\u0000-\u001f\u007f]/.test(name)||name==='.'||name==='..'||name.endsWith('.'))throw new HttpError(422,'Invalid filename')
   const ext=name.split('.').pop()?.toLowerCase()||'',mime=allowed[ext]
   if(!Object.hasOwn(allowed,ext))throw new HttpError(422,'Only PDF, DOCX, TXT and MD accepted')
   const b64=str(c.body.base64,'base64',Math.ceil(MAX_FILE/3)*4)
   if(!/^[A-Za-z0-9+/]+={0,2}$/.test(b64)||b64.length%4!==0)throw new HttpError(422,'Invalid base64')
   const data=Buffer.from(b64,'base64')
   if(!data.length||data.length>MAX_FILE||data.toString('base64')!==b64)throw new HttpError(422,'Attachment size or encoding invalid')
   if(ext==='pdf'&&data.subarray(0,5).toString()!=='%PDF-')throw new HttpError(422,'PDF signature required')
   if(ext==='docx'&&data.subarray(0,4).toString('hex')!=='504b0304')throw new HttpError(422,'ZIP signature required; format not verified')
   if(ext==='txt'||ext==='md'){try{if(data.includes(0))throw Error('NUL');new TextDecoder('utf-8',{fatal:true}).decode(data)}catch{throw new HttpError(422,'UTF-8 text required')}}
   return tx(d,()=>{const q=d.prepare('SELECT count(*) AS n,COALESCE(sum(size_bytes),0) AS bytes FROM private_attachments WHERE tenant_id=? AND owner_id=?').get(a.tenantId,a.userId) as Row
    if(q.n>=MAX_FILES||q.bytes+data.length>MAX_OWNER)throw new HttpError(413,'Owner attachment quota exceeded')
    const id=randomUUID();d.prepare('INSERT INTO private_attachments VALUES(?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,name,mime,data.length,createHash('sha256').update(data).digest('hex'),data,'imported',now());audit(d,a,id,'ATTACHMENT_IMPORTED')
    return reply(201,view(own(d,a,id)))
   })
  }
 }
 const file=p.match(/^\/api\/v2\/attachments\/([^/]+)$/)
 if(file&&m==='GET')return reply(200,payload(own(d,a,file[1],true)))
 if(file&&m==='DELETE'){
  only(c.body,['confirmed']);if(c.body.confirmed!==true)throw new HttpError(422,'Explicit confirmation required')
  const x=own(d,a,file[1])
  return tx(d,()=>{if(d.prepare('SELECT case_id FROM case_attachment_grants WHERE attachment_id=?').get(x.id))throw new HttpError(409,'Attachment retained for CASE history')
   d.prepare('DELETE FROM private_attachments WHERE id=? AND tenant_id=? AND owner_id=?').run(x.id,a.tenantId,a.userId);audit(d,a,x.id,'ATTACHMENT_DELETED');return reply(200,{id:x.id,deleted:true})})
 }
 const cm=p.match(/^\/api\/v2\/case-files\/([^/]+)(?:\/([^/]+))?$/)
 if(cm){
  const r=caseAllowed(d,a,cm[1])
  if(!cm[2]&&m==='GET')return reply(200,{items:(d.prepare('SELECT f.id,f.name,f.mime,f.size_bytes,f.sha256,f.source_type,f.created_at FROM case_attachment_grants g JOIN private_attachments f ON f.id=g.attachment_id WHERE g.case_id=? AND f.tenant_id=? AND f.owner_id=? ORDER BY g.granted_at DESC LIMIT 256').all(r.id,a.tenantId,r.customer_id) as Row[]).map(view)})
  if(!cm[2]&&m==='POST'){
   if(a.role!=='customer'||!['pending','assigned','working'].includes(r.status))throw new HttpError(403,'Explicit customer grant required for active CASE')
   only(c.body,['attachmentId','confirmed']);if(c.body.confirmed!==true)throw new HttpError(422,'Explicit CASE document sharing required')
   const f=own(d,a,str(c.body.attachmentId,'attachment',64))
   return tx(d,()=>{const x=d.prepare('INSERT OR IGNORE INTO case_attachment_grants VALUES(?,?,?,?)').run(r.id,f.id,a.userId,now());if(Number(x.changes)!==1)throw new HttpError(409,'Already granted');audit(d,a,f.id,'CASE_ATTACHMENT_GRANTED');return reply(201,view(f))})
  }
  if(cm[2]&&m==='GET'){const f=d.prepare('SELECT f.* FROM case_attachment_grants g JOIN private_attachments f ON f.id=g.attachment_id WHERE g.case_id=? AND f.id=? AND f.tenant_id=? AND f.owner_id=?').get(r.id,cm[2],a.tenantId,r.customer_id) as Row|undefined;if(!f)throw new HttpError(404,'Attachment not granted');return reply(200,payload(f))}
 }
 return reply(405,{detail:'Attachment method unavailable'})
}
