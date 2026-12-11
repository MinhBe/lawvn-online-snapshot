import type {DatabaseSync} from 'node:sqlite'
import {randomUUID,createHash} from 'node:crypto'
import {HttpError,reply,requireRole,str,only,tx,now,type Ctx,type Reply} from './contracts.ts'
import {groundedAnswer} from './runtime-model.ts'
import {recheck} from './runtime-ml.ts'
import {permitCorpus} from './public-corpus.ts'
type R=Record<string,any>
const hash=(x:string)=>createHash('sha256').update(x).digest('hex')
export function migrateParityFeatures(d:DatabaseSync){
 d.exec("CREATE TABLE IF NOT EXISTS generated_forms(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),role TEXT NOT NULL,template_id TEXT NOT NULL,template_version INTEGER NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,content_sha256 TEXT NOT NULL,created_at TEXT NOT NULL,FOREIGN KEY(template_id,template_version) REFERENCES resource_versions(resource_id,version)); CREATE INDEX IF NOT EXISTS generated_forms_scope ON generated_forms(tenant_id,owner_id,role,created_at); CREATE TABLE IF NOT EXISTS contract_reviews(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),role TEXT NOT NULL,title TEXT NOT NULL,clause TEXT NOT NULL,question TEXT NOT NULL,status TEXT NOT NULL,answer_id TEXT REFERENCES grounded_answers(id),created_at TEXT NOT NULL,finished_at TEXT); CREATE INDEX IF NOT EXISTS contract_review_scope ON contract_reviews(tenant_id,owner_id,role,created_at); CREATE TABLE IF NOT EXISTS legal_watches(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),role TEXT NOT NULL,document_id TEXT NOT NULL REFERENCES public_corpus_documents(id),initial_sha256 TEXT NOT NULL,created_at TEXT NOT NULL,UNIQUE(tenant_id,owner_id,role,document_id)); CREATE TABLE IF NOT EXISTS legal_watch_checks(id TEXT PRIMARY KEY,watch_id TEXT NOT NULL REFERENCES legal_watches(id) ON DELETE CASCADE,content_sha256 TEXT NOT NULL,status TEXT NOT NULL,checked_at TEXT NOT NULL); CREATE INDEX IF NOT EXISTS watch_check_scope ON legal_watch_checks(watch_id,checked_at)")
}
export function storeRenderedForm(c:Ctx,id:string,version:number,title:string,content:string){
 const a=requireRole(c,'customer','lawyer','dev'),recordId=randomUUID(),sha256=hash(content),createdAt=now()
 c.db.prepare('INSERT INTO generated_forms VALUES(?,?,?,?,?,?,?,?,?,?)').run(recordId,a.tenantId,a.userId,a.role,id,version,title,content,sha256,createdAt)
 return {recordId,createdAt,sha256}
}
function asForm(r:R){return {id:r.id,templateId:r.template_id,templateVersion:r.template_version,title:r.title,content:r.content,sha256:r.content_sha256,createdAt:r.created_at}}
function formRow(c:Ctx,id:string){const a=requireRole(c,'customer','lawyer','dev'),r=c.db.prepare('SELECT * FROM generated_forms WHERE id=? AND tenant_id=? AND owner_id=? AND role=?').get(id,a.tenantId,a.userId,a.role) as R|undefined;if(!r)throw new HttpError(404,'Generated form not granted');return r}
function legalDoc(c:Ctx,id:string){
 const a=requireRole(c,'customer','lawyer');permitCorpus(a,'legal')
 const doc=c.db.prepare("SELECT id,title,source_url,source_record_sha256,effective_status,quality_status FROM public_corpus_documents WHERE id=? AND corpus='legal'").get(id) as R|undefined
 if(!doc)throw new HttpError(404,'Legal document not granted')
 // Include chunk IDs and content hashes in deterministic content snapshot; no network call.
 const h=createHash('sha256').update(doc.source_record_sha256)
 for(const v of c.db.prepare('SELECT id,content_sha256 FROM public_corpus_chunks WHERE document_id=? ORDER BY ordinal,id').iterate(id) as Iterable<R>)h.update('\n'+v.id+':'+v.content_sha256)
 return {id:doc.id,title:doc.title,sourceUrl:doc.source_url,effectiveStatus:doc.effective_status,verificationStatus:doc.quality_status,sha256:h.digest('hex')}
}
function watchRow(c:Ctx,id:string){
 const a=requireRole(c,'customer','lawyer'),r=c.db.prepare('SELECT * FROM legal_watches WHERE id=? AND tenant_id=? AND owner_id=? AND role=?').get(id,a.tenantId,a.userId,a.role) as R|undefined
 if(!r)throw new HttpError(404,'Watch not granted')
 return r
}
function watchView(c:Ctx,r:R){
 const last=c.db.prepare('SELECT id,content_sha256 AS sha256,status,checked_at AS checkedAt FROM legal_watch_checks WHERE watch_id=? ORDER BY checked_at DESC,id DESC LIMIT 1').get(r.id)??null
 return {id:r.id,document:legalDoc(c,r.document_id),initialSha256:r.initial_sha256,createdAt:r.created_at,lastCheck:last,scope:'local-reference-snapshot-only'}
}
function contractRow(c:Ctx,id:string){
 const a=requireRole(c,'customer','lawyer'),r=c.db.prepare('SELECT * FROM contract_reviews WHERE id=? AND tenant_id=? AND owner_id=? AND role=?').get(id,a.tenantId,a.userId,a.role) as R|undefined
 if(!r)throw new HttpError(404,'Contract review not granted');return r
}
function contractView(c:Ctx,r:R,detail=false){
 const a=requireRole(c,'customer','lawyer'),base={id:r.id,title:r.title,status:r.status,createdAt:r.created_at,finishedAt:r.finished_at,verification:'reference-only'}
 if(!detail)return base
 const answer=r.answer_id?c.db.prepare('SELECT answer,citations_json,insufficient FROM grounded_answers WHERE id=? AND tenant_id=? AND actor_id=? AND role=? AND corpus=?').get(r.answer_id,a.tenantId,a.userId,a.role,'legal') as R|undefined:null
 return {...base,clause:r.clause,question:r.question,answer:answer?.answer??null,citations:answer?JSON.parse(answer.citations_json):[],insufficient:answer?!!answer.insufficient:null}
}
export async function handleParityFeatures(c:Ctx):Promise<Reply|null>{
 const p=c.path,m=c.method,d=c.db
 if(p==='/api/v2/generated-forms'&&m==='GET'){
  const a=requireRole(c,'customer','lawyer','dev');return reply(200,{items:(d.prepare('SELECT * FROM generated_forms WHERE tenant_id=? AND owner_id=? AND role=? ORDER BY created_at DESC LIMIT 100').all(a.tenantId,a.userId,a.role) as R[]).map(asForm)})
 }
 const fm=p.match(/^\/api\/v2\/generated-forms\/([^/]+)$/)
 if(fm&&m==='GET')return reply(200,asForm(formRow(c,fm[1])))
 if(p==='/api/v2/contract-reviews'){
  const a=requireRole(c,'customer','lawyer')
  if(m==='GET')return reply(200,{items:(d.prepare('SELECT * FROM contract_reviews WHERE tenant_id=? AND owner_id=? AND role=? ORDER BY created_at DESC LIMIT 100').all(a.tenantId,a.userId,a.role) as R[]).map(x=>contractView(c,x))})
  if(m==='POST'){
   only(c.body,['title','clause','question','confirmed'])
   if(c.body.confirmed!==true)throw new HttpError(422,'Explicit local clause review confirmation required')
   const title=str(c.body.title,'title',200),clause=str(c.body.clause,'clause',650),q=str(c.body.question,'question',200),id=randomUUID(),started=now()
   const input='Kiểm tra điều khoản hợp đồng sau theo nguồn pháp luật được cung cấp, nêu điểm cần xác minh, không kết luận thay luật sư.\nĐiều khoản: '+clause+'\nVấn đề: '+q
   d.prepare('INSERT INTO contract_reviews VALUES(?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,a.role,title,clause,q,'running',null,started,null)
   try{
    const ans=await groundedAnswer(c,'legal',input)
    recheck(c)
    d.prepare('UPDATE contract_reviews SET status=?,answer_id=?,finished_at=? WHERE id=? AND tenant_id=? AND owner_id=?').run(ans.status==='answered'?'completed':'insufficient',ans.id||null,now(),id,a.tenantId,a.userId)
    return reply(201,contractView(c,contractRow(c,id),true))
   }catch(e){d.prepare("UPDATE contract_reviews SET status='failed',finished_at=? WHERE id=? AND tenant_id=? AND owner_id=?").run(now(),id,a.tenantId,a.userId);throw e}
  }
 }
 const cm=p.match(/^\/api\/v2\/contract-reviews\/([^/]+)$/)
 if(cm&&m==='GET')return reply(200,contractView(c,contractRow(c,cm[1]),true))
 if(p==='/api/v2/legal-watches'){
  const a=requireRole(c,'customer','lawyer')
  if(m==='GET')return reply(200,{items:(d.prepare('SELECT * FROM legal_watches WHERE tenant_id=? AND owner_id=? AND role=? ORDER BY created_at DESC LIMIT 100').all(a.tenantId,a.userId,a.role) as R[]).map(x=>watchView(c,x)),scope:'local-reference-snapshot-only'})
  if(m==='POST'){
   only(c.body,['documentId','confirmed']);if(c.body.confirmed!==true)throw new HttpError(422,'Explicit watch confirmation required')
   const doc=legalDoc(c,str(c.body.documentId,'document ID',100)),id=randomUUID(),t=now()
   return tx(d,()=>{const x=d.prepare('INSERT OR IGNORE INTO legal_watches VALUES(?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,a.role,doc.id,doc.sha256,t)
    if(Number(x.changes)!==1)throw new HttpError(409,'Document already watched')
    d.prepare('INSERT INTO legal_watch_checks VALUES(?,?,?,?,?)').run(randomUUID(),id,doc.sha256,'baseline',t)
    return reply(201,watchView(c,watchRow(c,id)))})
  }
 }
 const wm=p.match(/^\/api\/v2\/legal-watches\/([^/]+)(?:\/(check|history))?$/)
 if(wm){
  const r=watchRow(c,wm[1])
  if(wm[2]==='history'&&m==='GET')return reply(200,{items:d.prepare('SELECT id,content_sha256 AS sha256,status,checked_at AS checkedAt FROM legal_watch_checks WHERE watch_id=? ORDER BY checked_at DESC,id DESC LIMIT 100').all(r.id)})
  if(wm[2]==='check'&&m==='POST'){
   only(c.body,[]);const doc=legalDoc(c,r.document_id),status=doc.sha256===r.initial_sha256?'unchanged':'changed-from-baseline'
   d.prepare('INSERT INTO legal_watch_checks VALUES(?,?,?,?,?)').run(randomUUID(),r.id,doc.sha256,status,now())
   return reply(200,watchView(c,r))
  }
  if(!wm[2]&&m==='DELETE'){only(c.body,['confirmed']);if(c.body.confirmed!==true)throw new HttpError(422,'Explicit removal confirmation required');d.prepare('DELETE FROM legal_watches WHERE id=?').run(r.id);return reply(200,{id:r.id,deleted:true})}
 }
 return null
}
