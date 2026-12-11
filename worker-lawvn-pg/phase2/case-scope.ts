import type {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {HttpError,reply,requireActor,str,only,tx,now,type Actor,type Ctx,type Reply} from './contracts.ts'
type R=Record<string,any>
export function migrateCaseScope(d:DatabaseSync){
 d.exec("CREATE TABLE IF NOT EXISTS case_context_messages(case_id TEXT NOT NULL REFERENCES cases(id), message_id TEXT NOT NULL REFERENCES messages(id), PRIMARY KEY(case_id,message_id)); CREATE TABLE IF NOT EXISTS case_context_scope(case_id TEXT PRIMARY KEY REFERENCES cases(id), captured_at TEXT NOT NULL, message_count INTEGER NOT NULL); CREATE TABLE IF NOT EXISTS notifications(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),recipient_id TEXT NOT NULL REFERENCES users(id),required_role TEXT NOT NULL,event_type TEXT NOT NULL,object_type TEXT NOT NULL,object_id TEXT NOT NULL,created_at TEXT NOT NULL,read_at TEXT); CREATE INDEX IF NOT EXISTS notification_scope ON notifications(tenant_id,recipient_id,required_role,read_at,created_at);")
}
// Only capture messages present in the explicitly confirmed conversation at escalation.
// Never reconstruct old grants from today's conversation during migration.
export function captureCaseContext(d:DatabaseSync,a:Actor,caseId:string,conversationId:string){
 d.prepare("INSERT INTO case_context_messages SELECT ?,m.id FROM messages m JOIN conversations cv ON cv.id=m.conversation_id AND cv.tenant_id=m.tenant_id WHERE cv.id=? AND cv.tenant_id=? AND cv.owner_id=? ORDER BY m.created_at DESC,m.id DESC LIMIT 1000").run(caseId,conversationId,a.tenantId,a.userId)
 const count=Number((d.prepare('SELECT count(*) AS n FROM case_context_messages WHERE case_id=?').get(caseId) as R).n)
 d.prepare('INSERT INTO case_context_scope VALUES(?,?,?)').run(caseId,now(),count)
}
export function readCaseContext(d:DatabaseSync,a:Actor,caseId:string,conversationId:string){
 const scope=d.prepare('SELECT captured_at,message_count FROM case_context_scope WHERE case_id=?').get(caseId) as R|undefined
 const messages=(d.prepare("SELECT m.id,m.author_id,m.content,m.source_type,m.created_at FROM case_context_messages s JOIN messages m ON m.id=s.message_id WHERE s.case_id=? AND m.tenant_id=? AND m.conversation_id=? ORDER BY m.created_at,m.id LIMIT 2000").all(caseId,a.tenantId,conversationId) as R[]).map(m=>({id:m.id,authorId:m.author_id,content:m.content,sourceType:m.source_type,createdAt:m.created_at}))
 return {contextStatus:scope?'confirmed-snapshot':'legacy-unavailable',capturedAt:scope?.captured_at??null,messageCount:scope?.message_count??0,messages}
}
export function appendCaseReply(d:DatabaseSync,caseId:string,messageId:string){
 // Existing cases without a capture record remain closed to original chat history.
 d.prepare('INSERT INTO case_context_messages VALUES(?,?)').run(caseId,messageId)
}
export function notifyEvent(d:DatabaseSync,a:Actor,id:string,kind:string){
 const type=kind.startsWith('CASE_')?'case':kind.startsWith('TASK_')?'task':kind==='GUEST_MESSAGE_SENT'?'guest':null
 if(!type)return
 let obj:R|undefined
 if(type==='case')obj=d.prepare('SELECT * FROM cases WHERE id=? AND tenant_id=?').get(id,a.tenantId) as R|undefined
 if(type==='task')obj=d.prepare('SELECT * FROM tasks WHERE id=? AND tenant_id=?').get(id,a.tenantId) as R|undefined
 if(type==='guest')obj=d.prepare('SELECT c.* FROM guest_messages g JOIN cases c ON c.id=g.case_id AND c.tenant_id=g.tenant_id WHERE g.id=? AND g.tenant_id=?').get(id,a.tenantId) as R|undefined
 if(!obj)return
 // Derive all recipients from tenant-scoped grants, not request parameters.
 // No title, content, customer ID or other private data is persisted in notification payload.
 const recipients=d.prepare("SELECT u.id,u.specializations,r.role FROM users u JOIN user_roles r ON r.user_id=u.id WHERE u.tenant_id=? AND u.disabled=0").all(a.tenantId) as R[]
 const insert=d.prepare('INSERT INTO notifications VALUES(?,?,?,?,?,?,?,?,NULL)')
 for(const r of recipients){
  if(r.id===a.userId)continue
  let match=false
  if(type==='guest')match=r.role==='customer'&&r.id===obj.customer_id
  else if(type==='task')match=r.role==='admin'||(r.role===obj.recipient_role&&(!obj.recipient_id||r.id===obj.recipient_id))||(r.id===obj.original_sender_id&&r.role!=='customer'&&kind!=='TASK_CREATED')
  else{
   const sp:string[]=JSON.parse(r.specializations||'[]')
   match=r.role==='admin'||(r.role==='customer'&&r.id===obj.customer_id)||(r.role===obj.recipient_role&&(!obj.specialization||sp.includes(obj.specialization))&&(!obj.handler_id||obj.handler_id===r.id))
  }
  if(match)insert.run(randomUUID(),a.tenantId,r.id,r.role,kind,type==='guest'?'case':type,obj.id,now())
 }
}
// Recheck role/ownership at read time. Stale notification metadata must not
// disclose an object after assignment or specialization changes.
function canSee(d:DatabaseSync,a:Actor,n:R){
 if(n.object_type==='case'){
  const c=d.prepare('SELECT customer_id,handler_id,recipient_role,specialization FROM cases WHERE id=? AND tenant_id=?').get(n.object_id,a.tenantId) as R|undefined
  if(!c)return false
  if(a.role==='customer')return c.customer_id===a.userId
  if(a.role==='admin')return true
  return c.recipient_role===a.role&&(!c.specialization||a.specializations.includes(c.specialization))&&(!c.handler_id||c.handler_id===a.userId)
 }
 if(n.object_type==='task'){
  const t=d.prepare('SELECT original_sender_id,recipient_role,recipient_id FROM tasks WHERE id=? AND tenant_id=?').get(n.object_id,a.tenantId) as R|undefined
  return !!t&&a.role!=='customer'&&(a.role==='admin'||t.original_sender_id===a.userId||(t.recipient_role===a.role&&(!t.recipient_id||t.recipient_id===a.userId)))
 }
 return false
}
export function handleNotifications(c:Ctx):Reply|null{
 const p=c.path,m=c.method,d=c.db
 if(!/^\/api\/v2\/notifications(?:\/|$)/.test(p))return null
 const a=requireActor(c)
 if(p==='/api/v2/notifications'&&m==='GET'){
  const rows=(d.prepare('SELECT id,event_type,object_type,object_id,created_at,read_at FROM notifications WHERE tenant_id=? AND recipient_id=? AND required_role=? ORDER BY created_at DESC,id DESC LIMIT 200').all(a.tenantId,a.userId,a.role) as R[]).filter(n=>canSee(d,a,n))
  return reply(200,{items:rows.map(n=>({id:n.id,eventType:n.event_type,objectType:n.object_type,objectId:n.object_id,createdAt:n.created_at,readAt:n.read_at})),unread:rows.filter(n=>!n.read_at).length,limit:200})
 }
 const id=p.match(/^\/api\/v2\/notifications\/([^/]+)\/read$/)
 if(id&&m==='POST'){
  only(c.body,[])
  const n=d.prepare('SELECT * FROM notifications WHERE id=? AND tenant_id=? AND recipient_id=? AND required_role=?').get(id[1],a.tenantId,a.userId,a.role) as R|undefined
  if(!n||!canSee(d,a,n))throw new HttpError(404,'Notification not granted')
  return tx(d,()=>{d.prepare('UPDATE notifications SET read_at=COALESCE(read_at,?) WHERE id=? AND tenant_id=? AND recipient_id=? AND required_role=?').run(now(),n.id,a.tenantId,a.userId,a.role);return reply(200,{id:n.id,read:true})})
 }
 return reply(405,{detail:'Notification method not available'})
}
