import {openDatabase,createLawvnServer} from '../server.ts'
import {provisionLocalAdmin} from '../auth.ts'
import fs from 'node:fs';import os from 'node:os';import path from 'node:path'
import {randomBytes,createHash} from 'node:crypto';import {once} from 'node:events';import assert from 'node:assert/strict'
const source=process.argv[2],out=process.argv[3];assert(source&&out&&process.env.LAWVN_RUNTIME_CONFIG)
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'lawvn-parity-qa-')),dbPath=path.join(temp,'test.sqlite');fs.copyFileSync(source,dbPath)
const pass=randomBytes(20).toString('hex'),marker='PRIVATE_'+randomBytes(8).toString('hex'),cookies={},results=[],timings=[]
let db,server,base
const hash=s=>createHash('sha256').update(s).digest('hex')
async function start(){db=openDatabase(dbPath);server=createLawvnServer(db);server.listen(0,'127.0.0.1');await once(server,'listening');base='http://127.0.0.1:'+server.address().port}
async function close(){if(server){await new Promise(r=>server.close(r));server=null}if(db){db.close();db=null}}
async function req(u,url,status=200,m='GET',b){
 const t=performance.now(),r=await fetch(base+url,{method:m,headers:{...(cookies[u]?{cookie:cookies[u]}:{}),...(m==='GET'?{}:{origin:base,'content-type':'application/json'})},...(m==='GET'?{}:{body:JSON.stringify(b||{})})})
 const v=await r.json();if(r.headers.get('set-cookie'))cookies[u]=r.headers.get('set-cookie').split(';')[0];assert.equal(r.status,status,u+' '+m+' '+url+' '+JSON.stringify(v).slice(0,500));return {v,ms:performance.now()-t}
}
function check(name,ok){assert.ok(ok,name);results.push(name);console.log('PASS',name)}
async function login(n,t='a'){await req(n,'/api/auth/login',200,'POST',{tenantId:t,username:n,password:pass})}
async function add(n,role,t='a',specializations=[]){const v=(await req(t==='a'?'manager':'othermanager','/api/v2/admin/users',201,'POST',{username:n,password:pass,displayName:'Isolated QA',department:role,roles:[role],specializations})).v;await login(n,t);return v}
function graphIntegrity(g){
 const ids=new Set(g.nodes.map(x=>x.id))
 return g.schema==='lawvn-runtime-graph-v1'&&!g.fixture&&g.source==='sqlite-observed-records'&&ids.size===g.nodes.length&&g.edges.every(e=>ids.has(e.from)&&ids.has(e.to))&&g.nodes.every(n=>!!n.table&&!!n.objectId)
}
try{
 await start();provisionLocalAdmin(db,{tenantId:'a',username:'manager',displayName:'Isolated QA',password:pass});provisionLocalAdmin(db,{tenantId:'b',username:'othermanager',displayName:'Isolated QA',password:pass});await login('manager');await login('othermanager','b')
 const customer=await add('customer','customer'),lawyer=await add('lawyer','lawyer','a',['labor']);await add('peer','lawyer','a',['labor']);await add('soc','soc');await add('audit','audit');await add('data','dev');await add('othercustomer','customer','b')
 const all=(await req('manager','/api/v2/reference-library')).v.items,law=(await req('lawyer','/api/v2/reference-library')).v.items
 check('72 upstream reference records available with role scope',all.length===72&&law.length===5&&law.every(x=>x.domain==='general'))
 check('reference version rows exact',db.prepare('SELECT count(*) AS n FROM reference_library_versions').get().n===72)
 const skill=all.find(x=>x.kind==='skills'),form=all.find(x=>x.kind==='forms'),workflow=all.find(x=>x.kind==='workflows')
 const detail=(await req('data','/api/v2/reference-library/'+skill.id)).v
 check('source content checksum and pinned upstream commit',hash(detail.content)===detail.contentSha256&&detail.provenance.commit==='07da85f90cf7696f0e4783d5302980e12b268e59'&&detail.approvalStatus==='reference-only')
 const def=JSON.parse((await req('manager','/api/v2/reference-library/'+workflow.id)).v.content)
 check('upstream workflow definition contains no fake run counters',def.format==='upstream-definition-v1'&&def.execution==='reference-only'&&!('runs_7d' in def.definition)&&!('last_run_at' in def.definition))
 await req('customer','/api/v2/reference-library',403);await req('lawyer','/api/v2/reference-library/'+skill.id,404);await req('data','/api/v2/reference-library/'+skill.id,405,'PATCH',{})
 check('reference read scope and immutability',true)
 await req('data','/api/v2/reference-library/'+skill.id+'/publish',403,'POST',{confirmed:true})
 await req('manager','/api/v2/reference-library/'+skill.id+'/publish',422,'POST',{confirmed:false})
 const pub=(await req('manager','/api/v2/reference-library/'+skill.id+'/publish',201,'POST',{confirmed:true})).v
 const again=(await req('manager','/api/v2/reference-library/'+skill.id+'/publish',201,'POST',{confirmed:true})).v
 check('manager publication idempotent with lineage',pub.id===again.id&&again.alreadyPublished&&pub.lineage.referenceId===skill.id)
 await req('lawyer','/api/v2/resources/'+pub.id,404);await req('othermanager','/api/v2/resources/'+pub.id,404)
 check('published security resource still role/tenant scoped',(await req('lawyer','/api/v2/resources?scope=library')).v.items.every(x=>x.id!==pub.id))
 const cloned=(await req('data','/api/v2/resources',201,'POST',{kind:'skills',name:'Isolated clone',description:'QA',sourceResourceId:skill.id})).v
 check('clone retains source/version/hash',cloned.lineage.referenceId===skill.id&&cloned.lineage.referenceContentSha256===skill.contentSha256&&cloned.version===1)
 await req('lawyer','/api/v2/resources',404,'POST',{kind:'skills',name:'No',description:'',sourceResourceId:skill.id})
 const publishedForm=(await req('manager','/api/v2/reference-library/'+form.id+'/publish',201,'POST',{confirmed:true})).v
 const formList=(await req('customer','/api/v2/runtime/forms')).v.items
 check('manager publishes actual reference form for customer',formList.some(x=>x.id===publishedForm.id&&x.fields.length===6))
 const values={goal:'QA goal',input:'Input',result:marker,evidence:'QA evidence',limitations:'Test only',next_action:'Review'}
 const rendered=(await req('customer','/api/v2/runtime/forms/render',200,'POST',{id:publishedForm.id,version:1,values,confirmed:true})).v
 check('real generated form stored with exact hash',rendered.recordId&&hash(rendered.content)===rendered.sha256&&rendered.content.includes(marker))
 check('owner can reopen generated form',(await req('customer','/api/v2/generated-forms/'+rendered.recordId)).v.content===rendered.content)
 await req('manager','/api/v2/generated-forms',403);await req('lawyer','/api/v2/generated-forms/'+rendered.recordId,404);await req('othercustomer','/api/v2/generated-forms/'+rendered.recordId,404)
 check('generated form ownership and tenant isolation',true)
 const ldoc=(await req('customer','/api/v2/reference-documents?corpus=legal&limit=1')).v.items[0],sdoc=(await req('soc','/api/v2/reference-documents?corpus=security&limit=1')).v.items[0]
 await req('customer','/api/v2/legal-watches',404,'POST',{documentId:sdoc.id,confirmed:true})
 const watch=(await req('customer','/api/v2/legal-watches',201,'POST',{documentId:ldoc.id,confirmed:true})).v
 await req('customer','/api/v2/legal-watches',409,'POST',{documentId:ldoc.id,confirmed:true})
 const checked=(await req('customer','/api/v2/legal-watches/'+watch.id+'/check',200,'POST',{})).v
 check('watch computes actual persisted local hash',checked.lastCheck.status==='unchanged'&&checked.initialSha256===checked.document.sha256&&checked.lastCheck.sha256===checked.initialSha256)
 check('watch history contains two real receipts',(await req('customer','/api/v2/legal-watches/'+watch.id+'/history')).v.items.length===2)
 await req('othercustomer','/api/v2/legal-watches/'+watch.id+'/history',404);await req('soc','/api/v2/legal-watches',403)
 check('watch legal and owner scope enforced',true)
 const empty=(await req('manager','/api/v2/graph')).v
 check('empty graph does not fabricate nodes',empty.nodes.length===0&&empty.edges.length===0&&!empty.fixture)
 const cv=(await req('customer','/api/v2/conversations',201,'POST',{title:'Isolated QA'})).v
 await req('customer','/api/v2/conversations/'+cv.id+'/messages',201,'POST',{content:marker})
 const ca=(await req('customer','/api/v2/customer/escalations',201,'POST',{conversationId:cv.id,title:marker,content:marker,specialization:'labor',confirmed:true})).v
 const cp='/api/v2/cases/'+ca.id
 await req('manager',cp+'/assign',200,'POST',{handlerId:lawyer.id});await req('lawyer',cp+'/accept',200,'POST',{})
 const ev=(await req('lawyer',cp+'/evidence',201,'POST',{title:marker,content:'Isolated QA evidence',sourceUrl:'https://example.invalid/evidence'})).v
 check('same-tenant cross-role case metadata removed',(await req('soc','/api/v2/cases')).v.items.every(x=>x.id!==ca.id))
 const g=(await req('lawyer','/api/v2/graph?caseId='+ca.id)).v
 check('actual CASE, Evidence and Event rows connected',graphIntegrity(g)&&g.nodes.some(n=>n.table==='case_evidence'&&n.objectId===ev.id)&&g.edges.some(e=>e.relation==='has-evidence'&&e.recordId===ev.id)&&g.nodes.some(n=>n.label==='CASE_ACCEPTED'))
 const mgr=(await req('manager','/api/v2/graph?caseId='+ca.id)).v,cg=(await req('customer','/api/v2/graph?caseId='+ca.id)).v
 check('restricted manager/customer graph hides private evidence',[mgr,cg].every(x=>!x.nodes.some(n=>n.kind==='evidence')&&!JSON.stringify(x).includes(marker)))
 await req('peer','/api/v2/graph?caseId='+ca.id,404);await req('soc','/api/v2/graph?caseId='+ca.id,404);await req('othermanager','/api/v2/graph?caseId='+ca.id,404)
 check('graph wrong owner role tenant denied',true)
 const profile=(await req('lawyer','/api/v2/agent-profiles',201,'POST',{name:'Isolated RAG worker',agentType:'stateless_worker',instructions:'Read-only QA'})).v
 await req('lawyer','/api/v2/profile-bindings/'+profile.id,404,'PUT',{expectedVersion:profile.version,bindings:[{resourceId:pub.id,resourceVersion:1}]})
 await req('manager','/api/v2/admin/agent-allocations/'+lawyer.id,200,'PUT',{workerLimit:1,budgetMinor:0,currency:'USD',modelAllowlist:['qwen2.5:7b'],toolAllowlist:['retrieval:legal','model:local'],expectedVersion:0})
 const run=await req('lawyer','/api/v2/runs',201,'POST',{profileId:profile.id,corpus:'legal',question:'Điều 13 Bộ luật Lao động quy định gì về hợp đồng lao động?',confirmed:true});timings.push({name:'actual-agent-run',ms:run.ms})
 check('actual local agent model receipt',run.v.status==='completed'&&run.v.answer.receipt.inputTokens>0&&run.v.answer.receipt.outputTokens>0)
 const rg=(await req('lawyer','/api/v2/graph?runId='+run.v.id)).v
 check('actual agent graph contains run/profile/events/answer/receipt',graphIntegrity(rg)&&['run','profile','run-event','answer','receipt'].every(k=>rg.nodes.some(n=>n.kind===k)))
 check('citation graph only stored legal chunks',rg.nodes.filter(n=>n.kind==='source').every(n=>!!db.prepare("SELECT c.id FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE c.id=? AND p.corpus='legal'").get(n.objectId)))
 await req('peer','/api/v2/graph?runId='+run.v.id,404);await req('manager','/api/v2/graph?runId='+run.v.id,404)
 await req('lawyer','/api/v2/graph/case-run-links',422,'POST',{caseId:ca.id,runId:run.v.id,confirmed:false})
 const link=(await req('lawyer','/api/v2/graph/case-run-links',201,'POST',{caseId:ca.id,runId:run.v.id,confirmed:true})).v
 await req('lawyer','/api/v2/graph/case-run-links',409,'POST',{caseId:ca.id,runId:run.v.id,confirmed:true})
 const linked=(await req('lawyer','/api/v2/graph?caseId='+ca.id)).v
 check('explicit persisted case-run relation',graphIntegrity(linked)&&linked.edges.some(e=>e.table==='case_run_links'&&e.recordId===link.id&&e.from==='case:'+ca.id&&e.to==='run:'+run.v.id))
 check('restricted manager graph cannot read linked run',!(await req('manager','/api/v2/graph?caseId='+ca.id)).v.nodes.some(n=>n.kind==='run'))
 await req('customer','/api/v2/contract-reviews',422,'POST',{title:'Clause',clause:'Hợp đồng lao động',question:'Cần xác minh gì?',confirmed:false})
 await req('soc','/api/v2/contract-reviews',403)
 const review=await req('customer','/api/v2/contract-reviews',201,'POST',{title:'Isolated clause review',clause:'Hợp đồng lao động ghi nhận công việc có trả lương và chịu sự quản lý của người sử dụng lao động.',question:'Điều 13 Bộ luật Lao động quy định gì về hợp đồng lao động?',confirmed:true});timings.push({name:'actual-contract-review',ms:review.ms})
 check('contract review persisted genuine local result',['completed','insufficient'].includes(review.v.status)&&review.v.answer&&db.prepare("SELECT count(*) AS n FROM model_attempts WHERE status='success' AND provider='ollama-local'").get().n===2)
 await req('lawyer','/api/v2/contract-reviews/'+review.v.id,404);await req('othercustomer','/api/v2/contract-reviews/'+review.v.id,404)
 check('contract results private by owner/tenant',true)
 await close();await start()
 check('restart preserves form/watch/contract/graph links',(await req('customer','/api/v2/generated-forms/'+rendered.recordId)).v.sha256===rendered.sha256&&(await req('customer','/api/v2/legal-watches')).v.items.some(x=>x.id===watch.id)&&(await req('customer','/api/v2/contract-reviews/'+review.v.id)).v.status===review.v.status&&(await req('lawyer','/api/v2/graph?caseId='+ca.id)).v.edges.some(e=>e.recordId===link.id))
 check('database integrity and foreign keys',db.prepare('PRAGMA quick_check').get().quick_check==='ok'&&db.prepare('PRAGMA foreign_key_check').all().length===0)
 fs.writeFileSync(out,JSON.stringify({pass:results.length,fail:0,results,timings,scope:'Isolated clone with actual SQLite source catalog and real local model inference. No operational writes.'},null,2))
 console.log('SUMMARY',results.length,'PASS',JSON.stringify(timings))
}catch(e){fs.writeFileSync(out,JSON.stringify({pass:results.length,fail:1,results,timings,error:String(e)},null,2));throw e}
finally{await close();fs.rmSync(temp,{recursive:true,force:true})}
