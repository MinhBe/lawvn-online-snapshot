import type {DatabaseSync} from 'node:sqlite'
import {randomUUID} from 'node:crypto'
import {captureCaseContext,readCaseContext,appendCaseReply,notifyEvent} from './case-scope.ts'
import {HttpError,reply,requireActor,requireRole,str,role,only,tx,now,safeJson,type Actor,type Ctx,type Role,type Reply} from './contracts.ts'
type Row=Record<string,any>
const specs=['insurance','maternity','labor']
const staff:Role[]=['lawyer','admin','soc','audit','dev']
export function migrateCases(db:DatabaseSync){
 db.exec(`
 CREATE TABLE IF NOT EXISTS conversations(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),title TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS messages(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,conversation_id TEXT NOT NULL REFERENCES conversations(id),author_id TEXT NOT NULL REFERENCES users(id),content TEXT NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS messages_conversation ON messages(conversation_id,created_at);
 CREATE TABLE IF NOT EXISTS case_sequences(tenant_id TEXT NOT NULL,week TEXT NOT NULL,seq INTEGER NOT NULL,PRIMARY KEY(tenant_id,week));
 CREATE TABLE IF NOT EXISTS cases(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),week TEXT NOT NULL,display_no INTEGER NOT NULL,department TEXT NOT NULL,recipient_role TEXT NOT NULL,specialization TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,priority TEXT NOT NULL,status TEXT NOT NULL,original_sender_id TEXT NOT NULL REFERENCES users(id),customer_id TEXT REFERENCES users(id),conversation_id TEXT REFERENCES conversations(id),handler_id TEXT REFERENCES users(id),parent_id TEXT REFERENCES cases(id),restricted_source INTEGER NOT NULL DEFAULT 0,source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL,UNIQUE(tenant_id,week,display_no));
 CREATE INDEX IF NOT EXISTS cases_scope ON cases(tenant_id,week,status,handler_id);
 CREATE TABLE IF NOT EXISTS tasks(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),original_sender_id TEXT NOT NULL REFERENCES users(id),recipient_role TEXT NOT NULL,recipient_id TEXT REFERENCES users(id),title TEXT NOT NULL,content TEXT NOT NULL,source_case_id TEXT REFERENCES cases(id),restricted_source INTEGER NOT NULL DEFAULT 0,status TEXT NOT NULL,created_case_id TEXT REFERENCES cases(id),decided_by TEXT REFERENCES users(id),source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);
 CREATE INDEX IF NOT EXISTS task_scope ON tasks(tenant_id,status,recipient_role,recipient_id);
 CREATE TABLE IF NOT EXISTS case_evidence(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,case_id TEXT NOT NULL REFERENCES cases(id),author_id TEXT NOT NULL REFERENCES users(id),title TEXT NOT NULL,content TEXT NOT NULL,source_url TEXT NOT NULL,source_type TEXT NOT NULL,verification_status TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS guest_messages(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,case_id TEXT NOT NULL REFERENCES cases(id),author_id TEXT NOT NULL REFERENCES users(id),content TEXT NOT NULL,status TEXT NOT NULL,approved_by TEXT REFERENCES users(id),approved_at TEXT,delivered_message_id TEXT REFERENCES messages(id),created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS business_events(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,object_id TEXT NOT NULL,event_type TEXT NOT NULL,created_at TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS outbox(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,event_type TEXT NOT NULL,object_id TEXT NOT NULL,created_at TEXT NOT NULL,delivery_status TEXT NOT NULL DEFAULT 'pending');
`)
}
function weekOf(date=new Date()){
 // ISO week in Asia/Bangkok, UTC arithmetic on the shifted local calendar.
 const b=new Date(date.getTime()+7*3600000);const d=new Date(Date.UTC(b.getUTCFullYear(),b.getUTCMonth(),b.getUTCDate()));const day=d.getUTCDay()||7
 d.setUTCDate(d.getUTCDate()+4-day);const y=d.getUTCFullYear(),n=Math.ceil((((d.getTime()-Date.UTC(y,0,1))/86400000)+1)/7)
 return y+'-W'+String(n).padStart(2,'0')
}
function event(d:DatabaseSync,a:Actor,id:string,kind:string){const t=now();d.prepare('INSERT INTO business_events VALUES(?,?,?,?,?,?)').run(randomUUID(),a.tenantId,a.userId,id,kind,t);d.prepare('INSERT INTO outbox(id,tenant_id,event_type,object_id,created_at) VALUES(?,?,?,?,?)').run(randomUUID(),a.tenantId,kind,id,t);notifyEvent(d,a,id,kind)}
function getCase(d:DatabaseSync,a:Actor,id:string):Row{
 const r=d.prepare('SELECT * FROM cases WHERE id=? AND tenant_id=?').get(id,a.tenantId) as Row|undefined
 if(!r||a.role==='customer'&&r.customer_id!==a.userId)throw new HttpError(404,'CASE not found')
 return r
}
function eligible(a:Actor,r:Row){return a.role===r.recipient_role&&(!r.specialization||a.specializations.includes(r.specialization))}
function full(a:Actor,r:Row){
 if(a.role==='customer')return r.customer_id===a.userId
 if(r.customer_id||r.restricted_source)return a.role!=='admin'&&r.handler_id===a.userId&&eligible(a,r)&&['working','waiting_review','completed'].includes(r.status)
 return (a.role==='admin'||(r.handler_id===a.userId&&eligible(a,r)&&['working','waiting_review','completed'].includes(r.status))||r.original_sender_id===a.userId)
}
export function caseContentAllowed(a:Actor,r:Row){return full(a,r)}
export function caseMetadataAllowed(a:Actor,r:Row){
 if(r.tenant_id!==a.tenantId)return false
 if(a.role==='admin')return true
 if(a.role==='customer')return r.customer_id===a.userId
 if(r.original_sender_id===a.userId&&!r.customer_id)return true
 return eligible(a,r)&&(!r.handler_id||r.handler_id===a.userId)
}
function meta(a:Actor,r:Row){const allowed=full(a,r);return {id:r.id,week:r.week,code:'CASE '+String(r.display_no).padStart(3,'0'),department:r.department,recipientRole:r.recipient_role,specialization:r.specialization,handlerId:r.handler_id,status:r.status,priority:r.priority,createdAt:r.created_at,updatedAt:r.updated_at,parentId:r.parent_id,originalSenderId:r.customer_id||r.restricted_source?null:r.original_sender_id,sourceType:r.source_type,canAccept:eligible(a,r)&&(['pending','assigned'].includes(r.status))&&(!r.handler_id||r.handler_id===a.userId),canViewContent:allowed,...(allowed?{title:r.title,content:r.content}:{title:'Hồ sơ '+String(r.display_no).padStart(3,'0'),content:null})}}
function assignedUser(d:DatabaseSync,a:Actor,id:string,rr:Role,specialization=''){
 const u=d.prepare('SELECT u.id,u.specializations FROM users u JOIN user_roles g ON g.user_id=u.id WHERE u.id=? AND u.tenant_id=? AND u.disabled=0 AND g.role=?').get(id,a.tenantId,rr) as Row|undefined
 if(!u||specialization&&!safeJson<string[]>(u.specializations,[]).includes(specialization))throw new HttpError(422,'Assignee not eligible')
 return id
}
function priority(v:unknown){if(v===undefined)return 'normal';if(typeof v!=='string'||!['low','normal','high'].includes(v))throw new HttpError(422,'Invalid priority');return v}
function newCase(d:DatabaseSync,a:Actor,v:{recipientRole:Role;specialization?:string;title:string;content:string;priority:string;senderId:string;customerId?:string|null;conversationId?:string|null;handlerId?:string|null;parentId?:string|null;restricted?:boolean}){
 const id=randomUUID(),week=weekOf(),t=now()
 d.prepare('INSERT INTO case_sequences VALUES(?,?,1) ON CONFLICT(tenant_id,week) DO UPDATE SET seq=seq+1').run(a.tenantId,week)
 const seq=(d.prepare('SELECT seq FROM case_sequences WHERE tenant_id=? AND week=?').get(a.tenantId,week) as Row).seq
 d.prepare('INSERT INTO cases VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,week,seq,v.recipientRole,v.recipientRole,v.specialization||'',v.title,v.content,v.priority,v.handlerId?'assigned':'pending',v.senderId,v.customerId||null,v.conversationId||null,v.handlerId||null,v.parentId||null,v.restricted?1:0,'human-created',t,t)
 if(v.customerId&&v.conversationId)captureCaseContext(d,a,id,v.conversationId)
 event(d,a,id,'CASE_CREATED')
 return getCase(d,a,id)
}
function taskCanRead(a:Actor,t:Row){return a.role==='admin'||t.original_sender_id===a.userId||(a.role===t.recipient_role&&(!t.recipient_id||t.recipient_id===a.userId))}
function taskView(a:Actor,t:Row){
 const allowed=!t.restricted_source||t.original_sender_id===a.userId
 return {id:t.id,recipientRole:t.recipient_role,recipientId:t.recipient_id,originalSenderId:t.original_sender_id,sourceCaseId:t.source_case_id,status:t.status,createdCaseId:t.created_case_id,createdAt:t.created_at,updatedAt:t.updated_at,title:allowed?t.title:'Yêu cầu hạn chế',content:allowed?t.content:null,sourceType:t.source_type}
}
function getTask(d:DatabaseSync,a:Actor,id:string){const r=d.prepare('SELECT * FROM tasks WHERE id=? AND tenant_id=?').get(id,a.tenantId) as Row|undefined;if(!r||!taskCanRead(a,r))throw new HttpError(404,'TASK not found');return r}
function listTasks(d:DatabaseSync,a:Actor){if(a.role==='customer')throw new HttpError(403,'Staff only');return (d.prepare('SELECT * FROM tasks WHERE tenant_id=? AND (?=\'admin\' OR original_sender_id=? OR (recipient_role=? AND (recipient_id IS NULL OR recipient_id=?))) ORDER BY created_at DESC LIMIT 500').all(a.tenantId,a.role,a.userId,a.role,a.userId) as Row[]).filter(t=>taskCanRead(a,t)).map(t=>taskView(a,t))}
function createTask(c:Ctx,a:Actor,sourceId?:string){
 only(c.body,['recipientRole','recipientId','title','content','sourceCaseId'])
 const rr=role(c.body.recipientRole);if(!staff.includes(rr))throw new HttpError(422,'Staff recipient required')
 const id=randomUUID(),rid=c.body.recipientId?assignedUser(c.db,a,str(c.body.recipientId,'recipient',64),rr):null
 const sid=sourceId||(c.body.sourceCaseId?str(c.body.sourceCaseId,'source case',64):null)
 if(sourceId&&c.body.sourceCaseId&&c.body.sourceCaseId!==sourceId)throw new HttpError(422,'Conflicting source')
 const src=sid?getCase(c.db,a,sid):null
 if(src&&!full(a,src))throw new HttpError(403,'Source CASE content not granted')
 const title=str(c.body.title,'title',200),body=str(c.body.content,'content',20000),t=now()
 return tx(c.db,()=>{c.db.prepare('INSERT INTO tasks VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,rr,rid,title,body,sid,src&&(src.customer_id||src.restricted_source)?1:0,'pending',null,null,'human-created',t,t);event(c.db,a,id,'TASK_CREATED');return reply(201,taskView(a,getTask(c.db,a,id)))})
}
function conversation(d:DatabaseSync,a:Actor,id:string){const x=d.prepare('SELECT * FROM conversations WHERE id=? AND tenant_id=? AND owner_id=?').get(id,a.tenantId,a.userId) as Row|undefined;if(!x)throw new HttpError(404,'Conversation not found');return x}
function listMessages(d:DatabaseSync,tenant:string,id:string){return (d.prepare('SELECT id,author_id,content,source_type,created_at FROM messages WHERE tenant_id=? AND conversation_id=? ORDER BY created_at,id LIMIT 1000').all(tenant,id) as Row[]).map(m=>({id:m.id,authorId:m.author_id,content:m.content,sourceType:m.source_type,createdAt:m.created_at}))}
function addMessage(d:DatabaseSync,a:Actor,id:string,content:string){const mid=randomUUID();d.prepare('INSERT INTO messages VALUES(?,?,?,?,?,?,?)').run(mid,a.tenantId,id,a.userId,content,'human-created',now());return mid}
export function handleCases(c:Ctx):Reply|null{
 const p=c.path,m=c.method,d=c.db
 if(!/^\/api\/v2\/(cases|tasks|conversations|customer\/escalations|inbox)(?:\/|$)/.test(p))return null
 const a=requireActor(c)
 if(p==='/api/v2/cases'&&m==='GET'){
  const week=c.query.get('week')||weekOf();if(!/^\d{4}-W(?:0[1-9]|[1-4]\d|5[0-3])$/.test(week))throw new HttpError(422,'Invalid week')
  const rs=d.prepare("SELECT * FROM cases WHERE tenant_id=? AND (week=? OR (week<? AND status IN('pending','assigned','working','waiting_review'))) AND (?<>'customer' OR customer_id=?) ORDER BY created_at DESC LIMIT 1000").all(a.tenantId,week,week,a.role,a.userId) as Row[]
  return reply(200,{week,items:rs.filter(r=>caseMetadataAllowed(a,r)).map(r=>meta(a,r))})
 }
 if(p==='/api/v2/cases'&&m==='POST'){
  requireRole(c,'admin');only(c.body,['recipientRole','specialization','title','content','priority','handlerId'])
  const rr=role(c.body.recipientRole);if(!staff.includes(rr))throw new HttpError(422,'Staff recipient required')
  const sp=str(c.body.specialization,'specialization',30,true)
  if(sp&&(!specs.includes(sp)||rr!=='lawyer'))throw new HttpError(422,'Invalid specialization')
  const hid=c.body.handlerId?assignedUser(d,a,str(c.body.handlerId,'handler',64),rr,sp):null
  return tx(d,()=>reply(201,meta(a,newCase(d,a,{recipientRole:rr,specialization:sp,title:str(c.body.title,'title',200),content:str(c.body.content,'content',20000),priority:priority(c.body.priority),senderId:a.userId,handlerId:hid}))))
 }
 if(p==='/api/v2/customer/escalations'&&m==='POST'){
  requireRole(c,'customer');only(c.body,['conversationId','specialization','title','content','confirmed'])
  if(c.body.confirmed!==true)throw new HttpError(422,'Explicit escalation confirmation required')
  const cv=conversation(d,a,str(c.body.conversationId,'conversation',64)),sp=str(c.body.specialization,'specialization',30)
  if(!specs.includes(sp))throw new HttpError(422,'Invalid specialization')
  return tx(d,()=>reply(201,meta(a,newCase(d,a,{recipientRole:'lawyer',specialization:sp,title:str(c.body.title,'title',200),content:str(c.body.content,'content',20000),priority:'normal',senderId:a.userId,customerId:a.userId,conversationId:cv.id}))))
 }
 if(p==='/api/v2/tasks'){
  requireRole(c,...staff);if(m==='GET')return reply(200,{items:listTasks(d,a)});if(m==='POST')return createTask(c,a)
 }
 if(p==='/api/v2/inbox'&&m==='GET'){
  requireRole(c,...staff)
  const cases=(d.prepare("SELECT * FROM cases WHERE tenant_id=? AND status IN('pending','assigned') AND (?='admin' OR (recipient_role=? AND (handler_id IS NULL OR handler_id=?) AND (specialization='' OR specialization IN (SELECT value FROM json_each(?))))) ORDER BY created_at DESC LIMIT 500").all(a.tenantId,a.role,a.role,a.userId,JSON.stringify(a.specializations)) as Row[]).filter(r=>a.role==='admin'||eligible(a,r)&&(!r.handler_id||r.handler_id===a.userId)).map(r=>meta(a,r))
  return reply(200,{cases,tasks:listTasks(d,a).filter(t=>t.status==='pending')})
 }
 const task=p.match(/^\/api\/v2\/tasks\/([^/]+)(?:\/(approve|reject))?$/)
 if(task){
  const t=getTask(d,a,task[1]);if(!task[2]&&m==='GET')return reply(200,taskView(a,t))
  if(task[2]&&m==='POST'){
   requireRole(c,'admin');only(c.body,task[2]==='approve'?['specialization','priority']:[])
   return tx(d,()=>{
    const cur=getTask(d,a,t.id);if(cur.status!=='pending')throw new HttpError(409,'TASK already decided')
    let cid=null
    if(task[2]==='approve'){
     const rr=cur.recipient_role as Role,sp=str(c.body.specialization,'specialization',30,true)
     if(sp&&(!specs.includes(sp)||rr!=='lawyer'))throw new HttpError(422,'Invalid specialization')
     if(cur.recipient_id)assignedUser(d,a,cur.recipient_id,rr,sp)
     const r=newCase(d,a,{recipientRole:rr,specialization:sp,title:cur.restricted_source?'Hồ sơ chuyển tiếp hạn chế':cur.title,content:cur.restricted_source?'':cur.content,priority:priority(c.body.priority),senderId:cur.original_sender_id,handlerId:cur.recipient_id,parentId:cur.source_case_id,restricted:!!cur.restricted_source});cid=r.id
    }
    d.prepare('UPDATE tasks SET status=?,created_case_id=?,decided_by=?,updated_at=? WHERE id=? AND tenant_id=? AND status=?').run(task[2]==='approve'?'approved':'rejected',cid,a.userId,now(),cur.id,a.tenantId,'pending')
    event(d,a,cur.id,task[2]==='approve'?'TASK_APPROVED':'TASK_REJECTED');return reply(200,taskView(a,getTask(d,a,cur.id)))
   })
  }
 }
 if(p==='/api/v2/conversations'){
  if(m==='GET')return reply(200,{items:d.prepare('SELECT id,title,created_at AS createdAt FROM conversations WHERE tenant_id=? AND owner_id=? ORDER BY created_at DESC LIMIT 500').all(a.tenantId,a.userId)})
  if(m==='POST'){
   only(c.body,['title']);const id=randomUUID(),title=str(c.body.title,'title',200)
   return tx(d,()=>{d.prepare('INSERT INTO conversations VALUES(?,?,?,?,?)').run(id,a.tenantId,a.userId,title,now());event(d,a,id,'CONVERSATION_CREATED');return reply(201,{id,title})})
  }
 }
 const cvDetail=p.match(/^\/api\/v2\/conversations\/([^/]+)$/)
 if(cvDetail){
  const cv=conversation(d,a,cvDetail[1])
  if(m==='PATCH'){
   only(c.body,['title']);const title=str(c.body.title,'title',200)
   return tx(d,()=>{d.prepare('UPDATE conversations SET title=? WHERE id=? AND tenant_id=? AND owner_id=?').run(title,cv.id,a.tenantId,a.userId);event(d,a,cv.id,'CONVERSATION_RENAMED');return reply(200,{id:cv.id,title})})
  }
  if(m==='DELETE'){
   only(c.body,['confirmed']);if(c.body.confirmed!==true)throw new HttpError(422,'Explicit confirmation required')
   return tx(d,()=>{if(d.prepare('SELECT id FROM cases WHERE tenant_id=? AND conversation_id=?').get(a.tenantId,cv.id))throw new HttpError(409,'Conversation retained for CASE history')
    d.prepare('DELETE FROM grounded_answers WHERE tenant_id=? AND conversation_id=? AND actor_id=?').run(a.tenantId,cv.id,a.userId)
    d.prepare('DELETE FROM messages WHERE tenant_id=? AND conversation_id=?').run(a.tenantId,cv.id)
    d.prepare('DELETE FROM conversations WHERE id=? AND tenant_id=? AND owner_id=?').run(cv.id,a.tenantId,a.userId);event(d,a,cv.id,'CONVERSATION_DELETED');return reply(200,{id:cv.id,deleted:true})})
  }
 }
 const conv=p.match(/^\/api\/v2\/conversations\/([^/]+)\/messages$/)
 if(conv){const cv=conversation(d,a,conv[1]);if(m==='GET')return reply(200,{items:listMessages(d,a.tenantId,cv.id)});if(m==='POST'){only(c.body,['content']);const content=str(c.body.content,'content',20000);return tx(d,()=>{const id=addMessage(d,a,cv.id,content);event(d,a,id,'MESSAGE_CREATED');return reply(201,{id,sourceType:'human-created',modelStatus:'disconnected'})})}}
 const cm=p.match(/^\/api\/v2\/cases\/([^/]+)(?:\/(accept|assign|status|forward|evidence|guest)(?:\/([^/]+)\/(send|draft))?)?$/)
 if(!cm)return reply(404,{detail:'Route not found'})
 const r=getCase(d,a,cm[1]),op=cm[2]
 if(!op&&m==='GET'){
  if(!full(a,r))throw new HttpError(404,'CASE detail not granted')
  return reply(200,{...meta(a,r),...(r.conversation_id?readCaseContext(d,a,r.id,r.conversation_id):{contextStatus:'not-applicable',messages:[]})})
 }
 if(op==='accept'&&m==='POST'){
  requireRole(c,...staff);only(c.body,[])
  if(!eligible(a,r))throw new HttpError(403,'Specialization or department not granted')
  return tx(d,()=>{const x=d.prepare("UPDATE cases SET handler_id=?,status='working',updated_at=? WHERE id=? AND tenant_id=? AND status IN('pending','assigned') AND (handler_id IS NULL OR handler_id=?)").run(a.userId,now(),r.id,a.tenantId,a.userId);if(Number(x.changes)!==1)throw new HttpError(409,'CASE already assigned');event(d,a,r.id,'CASE_ACCEPTED');return reply(200,meta(a,getCase(d,a,r.id)))})
 }
 if(op==='assign'&&m==='POST'){
  requireRole(c,'admin');only(c.body,['handlerId']);const hid=assignedUser(d,a,str(c.body.handlerId,'handler',64),r.recipient_role,r.specialization)
  return tx(d,()=>{const x=d.prepare("UPDATE cases SET handler_id=?,status='assigned',updated_at=? WHERE id=? AND tenant_id=? AND status='pending' AND handler_id IS NULL").run(hid,now(),r.id,a.tenantId);if(Number(x.changes)!==1)throw new HttpError(409,'CASE already assigned');event(d,a,r.id,'CASE_ASSIGNED');return reply(200,meta(a,getCase(d,a,r.id)))})
 }
 if(op==='status'&&m==='POST'){
  only(c.body,['status']);const next=str(c.body.status,'status',30)
  if(!(r.handler_id===a.userId&&eligible(a,r)&&r.status==='working'&&next==='waiting_review')&&!(a.role==='admin'&&r.status==='waiting_review'&&next==='completed'))throw new HttpError(403,'Transition not permitted')
  return tx(d,()=>{const x=d.prepare('UPDATE cases SET status=?,updated_at=? WHERE id=? AND tenant_id=? AND status=?').run(next,now(),r.id,a.tenantId,r.status);if(Number(x.changes)!==1)throw new HttpError(409,'State changed');event(d,a,r.id,'CASE_'+next.toUpperCase());return reply(200,meta(a,getCase(d,a,r.id)))})
 }
 if(op==='forward'&&m==='POST'){requireRole(c,...staff);if(r.handler_id!==a.userId||!eligible(a,r)||!full(a,r))throw new HttpError(403,'CASE forwarding not granted');return createTask(c,a,r.id)}
 if(op==='evidence'){
  if(a.role==='customer'||!full(a,r)||a.role==='admin'&&r.customer_id)throw new HttpError(404,'Evidence not granted')
  if(m==='GET')return reply(200,{items:d.prepare('SELECT id,author_id AS authorId,title,content,source_url AS sourceUrl,source_type AS sourceType,verification_status AS verificationStatus,created_at AS createdAt FROM case_evidence WHERE tenant_id=? AND case_id=? ORDER BY created_at').all(a.tenantId,r.id)})
  if(m==='POST'){
   only(c.body,['title','content','sourceUrl']);const title=str(c.body.title,'title',200),content=str(c.body.content,'content',20000),url=str(c.body.sourceUrl,'source URL',1000,true),id=randomUUID()
   if(url){let u:URL;try{u=new URL(url)}catch{throw new HttpError(422,'Invalid URL')}if(u.protocol!=='https:'||u.username||u.password)throw new HttpError(422,'HTTPS source required')}
   return tx(d,()=>{d.prepare('INSERT INTO case_evidence VALUES(?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,r.id,a.userId,title,content,url,'human-created','unverified',now());event(d,a,id,'EVIDENCE_ADDED');return reply(201,{id,verificationStatus:'unverified',sourceType:'human-created'})})
  }
 }
 if(op==='guest'){
  requireRole(c,'lawyer')
  if(!r.customer_id||!r.conversation_id||r.handler_id!==a.userId||!full(a,r)||r.status!=='working')throw new HttpError(404,'Guest communication not granted')
  if(!cm[3]&&m==='GET')return reply(200,{items:d.prepare('SELECT id,content,status,approved_by AS approvedBy,approved_at AS approvedAt,delivered_message_id AS deliveredMessageId,created_at AS createdAt FROM guest_messages WHERE tenant_id=? AND case_id=? AND author_id=? ORDER BY created_at').all(a.tenantId,r.id,a.userId)})
  if(!cm[3]&&m==='POST'){only(c.body,['content']);const id=randomUUID(),content=str(c.body.content,'content',20000);return tx(d,()=>{d.prepare('INSERT INTO guest_messages(id,tenant_id,case_id,author_id,content,status,created_at) VALUES(?,?,?,?,?,?,?)').run(id,a.tenantId,r.id,a.userId,content,'draft',now());event(d,a,id,'GUEST_DRAFT_CREATED');return reply(201,{id,status:'draft'})})}
  if(cm[3]&&cm[4]==='draft'&&m==='PATCH'){
   only(c.body,['content','expectedContent']);const updated=str(c.body.content,'content',20000),expected=str(c.body.expectedContent,'expected content',20000)
   return tx(d,()=>{const q=d.prepare("UPDATE guest_messages SET content=? WHERE id=? AND tenant_id=? AND case_id=? AND author_id=? AND status='draft' AND content=?").run(updated,cm[3],a.tenantId,r.id,a.userId,expected);if(Number(q.changes)!==1)throw new HttpError(409,'Draft not granted or content changed');event(d,a,cm[3],'GUEST_DRAFT_UPDATED');return reply(200,{id:cm[3],status:'draft'})})
  }
  if(cm[3]&&cm[4]==='send'&&m==='POST'){
   only(c.body,['confirmed','content']);if(c.body.confirmed!==true)throw new HttpError(422,'Explicit confirmation required')
   const approved=str(c.body.content,'approved content',20000)
   return tx(d,()=>{const g=d.prepare('SELECT * FROM guest_messages WHERE id=? AND tenant_id=? AND case_id=? AND author_id=?').get(cm[3],a.tenantId,r.id,a.userId) as Row|undefined;if(!g)throw new HttpError(404,'Draft not found');if(g.status!=='draft'||g.content!==approved)throw new HttpError(409,'Draft or approved content changed');const mid=addMessage(d,a,r.conversation_id,g.content);appendCaseReply(d,r.id,mid);d.prepare("UPDATE guest_messages SET status='delivered-in-app',approved_by=?,approved_at=?,delivered_message_id=? WHERE id=? AND status='draft'").run(a.userId,now(),mid,g.id);event(d,a,g.id,'GUEST_MESSAGE_SENT');return reply(200,{id:g.id,status:'delivered-in-app',messageId:mid})})
  }
 }
 return reply(405,{detail:'Method or capability unavailable'})
}
