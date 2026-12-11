from pathlib import Path
def edit(path,fn):
 p=Path(path); s=p.read_text(encoding='utf-8'); p.write_text(fn(s),encoding='utf-8')
edit('phase2/server.ts',lambda s:s.replace("import {migrateIntegration,handleIntegration} from './integration.ts'","import {migrateIntegration,handleIntegration} from './integration.ts'\nimport {migrateGovernance,handleGovernance} from './governance.ts'").replace("['integration-r1',migrateIntegration]","['integration-r1',migrateIntegration],['governance-r1',migrateGovernance]").replace("[handleCases,handleData,handleIntegration]","[handleCases,handleData,handleGovernance,handleIntegration]"))
edit('phase2/auth.ts',lambda s:s.replace("&&p!=='/api/v2/admin/audit'","&&p!=='/api/v2/admin/audit'&&!/^\\/api\\/v2\\/admin\\/agent-allocations(?:\\/|$)/.test(p)"))
edit('phase2/cases.ts',lambda s:s.replace("if(!full(a,r)||a.role==='admin'&&r.customer_id)","if(a.role==='customer'||!full(a,r)||a.role==='admin'&&r.customer_id)").replace("(send))?)?$/)","(send|draft))?)?$/)").replace("  if(cm[3]&&cm[4]==='send'&&m==='POST'){","  if(cm[3]&&cm[4]==='draft'&&m==='PATCH'){\n   only(c.body,['content','expectedContent']);const updated=str(c.body.content,'content',20000),expected=str(c.body.expectedContent,'expected content',20000)\n   return tx(d,()=>{const q=d.prepare(\"UPDATE guest_messages SET content=? WHERE id=? AND tenant_id=? AND case_id=? AND author_id=? AND status='draft' AND content=?\").run(updated,cm[3],a.tenantId,r.id,a.userId,expected);if(Number(q.changes)!==1)throw new HttpError(409,'Draft not granted or content changed');event(d,a,cm[3],'GUEST_DRAFT_UPDATED');return reply(200,{id:cm[3],status:'draft'})})\n  }\n  if(cm[3]&&cm[4]==='send'&&m==='POST'){"))
def data(s):
 anchor=" const rm=p.match("
 i=s.index(anchor)
 s=s[:i]+''' if(p==='/api/v2/resources/library'&&m==='POST'){
  requireRole(c,'admin');only(c.body,['kind','name','description','content','confirmed'])
  if(c.body.confirmed!==true)throw new HttpError(422,'Explicit shared template publication required')
  const k=kind(c.body.kind),name=str(c.body.name,'name',200),description=str(c.body.description,'description',2000,true),content=str(c.body.content,'template content',100000),id=randomUUID(),t=now()
  return tx(d,()=>{d.prepare('INSERT INTO resources VALUES(?,?,?,?,?,?,?,?,?,?,?,?)').run(id,a.tenantId,a.userId,k,'library',name,description,1,'human-created','unverified',t,t);d.prepare('INSERT INTO resource_versions VALUES(?,?,?,?,?,?,?)').run(id,1,content,name,description,a.userId,t);audit(d,a,id,'SHARED_TEMPLATE_PUBLISHED');return reply(201,resView(d,resRow(d,a,id),true))})
 }
'''+s[i:]
 i=s.index(" if(p==='/api/v2/retrieval'&&m==='GET')")
 s=s[:i]+''' const doc=p.match(/^\\/api\\/v2\\/documents\\/([^/]+)$/)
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
'''+s[i:]
 return s
edit('phase2/data.ts',data)
