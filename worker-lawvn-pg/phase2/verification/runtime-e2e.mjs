import {openDatabase,createLawvnServer} from '../server.ts'
import {provisionLocalAdmin} from '../auth.ts'
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {randomBytes,createHash} from 'node:crypto';import {once} from 'node:events';import assert from 'node:assert/strict'
const src=process.argv[2],out=process.argv[3];assert(src&&out&&process.env.LAWVN_RUNTIME_CONFIG)
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'lawvn-runtime-qa-')),dbFile=path.join(temp,'runtime.sqlite');fs.copyFileSync(src,dbFile)
const pass=randomBytes(20).toString('hex'),cookies={},results=[],times=[],hash=s=>createHash('sha256').update(s).digest('hex')
let db,server,base
async function start(){db=openDatabase(dbFile);server=createLawvnServer(db);server.listen(0,'127.0.0.1');await once(server,'listening');base='http://127.0.0.1:'+server.address().port}
async function close(){if(server){await new Promise(r=>server.close(r));server=null}if(db){db.close();db=null}}
async function req(user,method,url,body,status=200){
 const t=performance.now(),r=await fetch(base+url,{method,headers:{...(cookies[user]?{cookie:cookies[user]}:{}),...(method==='GET'?{}:{origin:base,'content-type':'application/json'})},...(method==='GET'?{}:{body:JSON.stringify(body||{})})})
 const v=await r.json();if(r.headers.get('set-cookie'))cookies[user]=r.headers.get('set-cookie').split(';')[0]
 assert.equal(r.status,status,method+' '+url+' '+user+' '+v.detail);return {v,ms:performance.now()-t}
}
function check(n,x){assert.ok(x,n);results.push(n);console.log('PASS',n)}
async function login(n,t='a'){await req(n,'POST','/api/auth/login',{tenantId:t,username:n,password:pass})}
async function search(u,c,q,limit=5){return req(u,'GET','/api/v2/retrieval?corpus='+c+'&q='+encodeURIComponent(q)+'&limit='+limit)}
async function createUser(m,n,role,t){const r=(await req(m,'POST','/api/v2/admin/users',{username:n,password:pass,displayName:'Isolated QA',department:role,roles:[role],specializations:[]},201)).v;await login(n,t);return r}
try{
 await start();provisionLocalAdmin(db,{tenantId:'a',username:'manager',displayName:'Isolated QA',password:pass});provisionLocalAdmin(db,{tenantId:'b',username:'managerb',displayName:'Isolated QA',password:pass});await login('manager');await login('managerb','b')
 const cust=await createUser('manager','customer','customer','a'),law=await createUser('manager','lawyer','lawyer','a');await createUser('manager','soc','soc','a');await createUser('manager','audit','audit','a');await createUser('manager','data','dev','a');await createUser('managerb','othercustomer','customer','b')
 const h=(await req(null,'GET','/healthz')).v;check('both dense indices ready',h.legal_rag==='local-hybrid-e5-bge'&&h.security_rag==='local-hybrid-e5-bge'&&h.fixture_fallback===false)
 const counts=db.prepare("SELECT p.corpus,count(*) AS n FROM public_chunk_embeddings e JOIN public_corpus_chunks c ON c.id=e.chunk_id JOIN public_corpus_documents p ON p.id=c.document_id WHERE e.content_sha256=c.content_sha256 GROUP BY p.corpus").all()
 check('4037 persisted real vectors',counts.reduce((a,x)=>a+x.n,0)===4037)
 const vectors=db.prepare('SELECT vector,dim FROM public_chunk_embeddings LIMIT 50').all()
 check('384D finite normalized float32 vectors',vectors.every(r=>{const b=Buffer.from(r.vector);let n=0;for(let i=0;i<384;i++){const f=b.readFloatLE(i*4);if(!Number.isFinite(f))return false;n+=f*f}return r.dim===384&&Math.abs(n-1)<1e-4}))
 const before=db.prepare('SELECT count(*) AS n FROM model_attempts').get().n
 for(const u of ['customer','lawyer','audit','manager']){await req(u,'GET','/api/v2/retrieval?corpus=security&q=CVE',null,403);await req(u,'POST','/api/chat',{corpus:'security',question:'CVE',confirmed:true},403)}
 await req('soc','POST','/api/chat',{corpus:'legal',question:'law',confirmed:true},403)
 await req(null,'POST','/api/chat',{corpus:'legal',question:'law',confirmed:true},401)
 check('RBAC denies before model attempts',db.prepare('SELECT count(*) AS n FROM model_attempts').get().n===before)
 const q='Điều 13 Bộ luật Lao động quy định gì về hợp đồng lao động?'
 const legal=await search('customer','legal',q);times.push({name:'legal-cold',ms:legal.ms})
 check('real hybrid E5 and BGE stages',legal.v.method==='hybrid-fts5-e5-bge'&&legal.v.embeddingStatus==='e5-onnx'&&legal.v.rerankerStatus==='bge-cross-encoder'&&legal.v.reranked>0)
 check('only legal sources and finite reranking scores',legal.v.items.length===5&&legal.v.items.every(x=>x.corpus==='legal'&&hash(x.content)===x.chunkSha256&&Number.isFinite(x.rerankScore)))
 const source=db.prepare('SELECT p.id,c.id AS chunkId,c.content_sha256 FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE c.id=?').get(legal.v.items[0].chunkId)
 check('citation resolves exact persisted chunk',source.id===legal.v.items[0].id&&source.content_sha256===legal.v.items[0].chunkSha256)
 const exact=(await req('customer','GET','/api/v2/reference-chunks/'+legal.v.items[0].chunkId)).v
 check('exact cited chunk hydration',exact.items.length===1&&exact.items[0].id===legal.v.items[0].chunkId&&exact.id===legal.v.items[0].id)
 const cve=db.prepare("SELECT external_id FROM public_corpus_documents WHERE corpus='security' ORDER BY external_id LIMIT 1").get().external_id
 const sec=await search('soc','security',cve);times.push({name:'security-warm',ms:sec.ms})
 check('actual CISA exact code ranked first',sec.v.items[0].externalId===cve&&sec.v.method==='hybrid-fts5-e5-bge')
 await req('customer','GET','/api/v2/reference-documents/'+sec.v.items[0].id,null,404)
 await req('customer','GET','/api/v2/reference-chunks/'+sec.v.items[0].chunkId,null,404)
 check('customer cannot hydrate security document or chunk',true)
 const other=await search('othercustomer','legal',q);times.push({name:'legal-warm',ms:other.ms})
 check('authorized shared public corpus stable',other.v.items.map(x=>x.chunkId).join()===legal.v.items.map(x=>x.chunkId).join())
 const marker='PRIVATE_'+randomBytes(10).toString('hex')
 const privateDoc=(await req('data','POST','/api/v2/documents',{corpus:'legal',title:marker,sourceUrl:'https://example.org/private',content:marker,metadata:{}},201)).v
 const owner=await search('data','legal',marker,1)
 check('owner exact private search not drowned out by public vectors',owner.v.items[0].id===privateDoc.id)
 const denied=await search('customer','legal',marker,1)
 check('private chunk never returned to customer',denied.v.items.every(x=>x.id!==privateDoc.id))
 const cv=(await req('customer','POST','/api/v2/conversations',{title:'Isolated model QA'},201)).v
 const msg=(await req('customer','POST','/api/v2/conversations/'+cv.id+'/messages',{content:q},201)).v
 await req('othercustomer','POST','/api/chat',{corpus:'legal',question:q,conversationId:cv.id,messageId:msg.id,confirmed:true},404)
 await req('customer','POST','/api/chat',{corpus:'legal',question:q,confirmed:false},422)
 check('confirmation and conversation ownership enforced',true)
 const answer=await req('customer','POST','/api/chat',{corpus:'legal',question:q,conversationId:cv.id,messageId:msg.id,confirmed:true});times.push({name:'grounded-model',ms:answer.ms})
 const ans=answer.v
 check('actual local Qwen inference',ans.model==='qwen2.5:7b'&&ans.receipt.provider==='ollama-local'&&ans.receipt.inputTokens>0&&ans.receipt.outputTokens>0)
 check('grounded model response and citation gate',ans.status==='answered'&&ans.citations.length>0&&ans.citations.every(x=>{const row=db.prepare("SELECT p.corpus,c.content_sha256 FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE c.id=? AND p.id=?").get(x.chunkId,x.documentId);return row?.corpus==='legal'&&row.content_sha256===x.chunkSha256}))
 const messages=(await req('customer','GET','/api/v2/conversations/'+cv.id+'/messages')).v
 check('actual model-generated message persisted',messages.items.some(x=>x.sourceType==='model-generated'&&x.content.includes(ans.answer)))
 check('different tenant cannot view answer',(await req('othercustomer','GET','/api/v2/grounded-answers')).v.items.length===0)
 const telemetry=(await req('manager','GET','/api/v2/telemetry')).v
 check('real measured receipt telemetry',telemetry.attempts===1&&telemetry.inputTokens===ans.receipt.inputTokens&&telemetry.outputTokens===ans.receipt.outputTokens&&telemetry.cost===null)
 await req('data','POST','/api/v2/model-attempts',{tokens:1},403)
 const p=(await req('lawyer','POST','/api/v2/agent-profiles',{name:'Isolated QA worker',agentType:'stateless_worker',instructions:'Read legal reference only'},201)).v
 const rr={profileId:p.id,corpus:'legal',question:'Hợp đồng lao động là gì?',confirmed:true}
 await req('lawyer','POST','/api/v2/runs',rr,403)
 await req('manager','PUT','/api/v2/admin/agent-allocations/'+law.id,{workerLimit:1,budgetMinor:0,currency:'USD',modelAllowlist:['qwen2.5:7b'],toolAllowlist:['retrieval:legal','model:local'],expectedVersion:0})
 const run=await req('lawyer','POST','/api/v2/runs',rr,201);times.push({name:'agent-run',ms:run.ms})
 check('actual granted read-only agent runtime',run.v.status==='completed'&&run.v.answer.receipt.inputTokens>0)
 const detail=(await req('lawyer','GET','/api/v2/runs/'+run.v.id)).v
 check('runtime event chain persisted',detail.events.some(x=>x.stage==='grounded-local-rag'&&x.status==='finished'))
 await req('data','GET','/api/v2/runs/'+run.v.id,null,404)
 await req('customer','GET','/api/v2/runs',null,403)
 check('agent run owner and role isolation',true)
 const assessment=(await req('audit','POST','/api/v2/assessments',{title:'Local integrity QA',scope:'Local LAWVN database',authorization:'Isolated test approved',evidence:'',report:''},201)).v
 const aud=(await req('audit','POST','/api/v2/runtime/audit/checks',{assessmentId:assessment.id,confirmed:true},201)).v
 check('real local audit checks',aud.status==='passed'&&aud.evidence.checks.length===4&&aud.evidence.checks.every(x=>x.pass))
 await req('customer','POST','/api/v2/runtime/audit/checks',{assessmentId:assessment.id,confirmed:true},403)
 const channel=(await req('data','POST','/api/v2/intelligence/channels',{name:'CISA KEV',topic:'security',keywords:'CVE',url:'https://raw.githubusercontent.com/cisagov/kev-data/main/known_exploited_vulnerabilities.json',intervalMinutes:60,alertCondition:'',enabled:true},201)).v
 const collection=await req('data','POST','/api/v2/runtime/collector',{channelId:channel.id,confirmed:true},201);times.push({name:'actual-public-collector',ms:collection.ms})
 check('actual public KEV download receipt',collection.v.count>1000&&/^[a-f0-9]{64}$/.test(collection.v.sha256))
 const blocked=(await req('data','POST','/api/v2/intelligence/channels',{name:'Unauthorized',topic:'security',keywords:'',url:'https://example.org/feed',intervalMinutes:60,alertCondition:'',enabled:true},201)).v
 await req('data','POST','/api/v2/runtime/collector',{channelId:blocked.id,confirmed:true},403)
 check('collector arbitrary URL denied',true)
 const template={kind:'forms',name:'Isolated form QA',description:'Test-only form',content:JSON.stringify({format:'lawvn-form-v1',fields:['name'],template:'Tên: {{name}}'}),confirmed:true}
 const form=(await req('manager','POST','/api/v2/resources/library',template,201)).v
 const rendered=(await req('customer','POST','/api/v2/runtime/forms/render',{id:form.id,version:form.version,values:{name:'Test'},confirmed:true})).v
 check('actual template renderer output',rendered.content==='Tên: Test'&&hash(rendered.content)===rendered.sha256)
 await req('othercustomer','POST','/api/v2/runtime/forms/render',{id:form.id,version:form.version,values:{name:'Test'},confirmed:true},404)
 await req('manager','POST','/api/v2/runtime/n8n/deliver',{eventId:'no-config',confirmed:true},503)
 await req('soc','POST','/api/v2/runtime/soc/sync',{confirmed:true},503)
 await req('customer','POST','/api/v2/runtime/soc/sync',{confirmed:true},403)
 check('unconfigured connectors fail closed',true)
 check('no fabricated automation or SOC receipts',db.prepare('SELECT count(*) AS n FROM automation_receipts').get().n===0&&db.prepare('SELECT count(*) AS n FROM soc_alerts').get().n===0)
 await close();await start()
 const persisted=(await req('customer','GET','/api/v2/grounded-answers')).v.items
 check('model receipts survive restart',persisted.some(x=>x.id===ans.id)&&db.prepare('SELECT count(*) AS n FROM model_attempts').get().n===2)
 check('index and DB integrity',db.prepare('PRAGMA quick_check').get().quick_check==='ok'&&db.prepare('PRAGMA foreign_key_check').all().length===0)
 fs.writeFileSync(out,JSON.stringify({pass:results.length,fail:0,results,timingsMs:times,modelReceipt:ans.receipt,model:ans.model,citations:ans.citations.length,collector:{count:collection.v.count,sha256:collection.v.sha256},limitations:'Sequential actual local HTTP assertions; not legal accuracy/load/production external runtime test'},null,2))
 console.log('SUMMARY',results.length,'PASS',JSON.stringify(times))
}catch(e){fs.writeFileSync(out,JSON.stringify({pass:results.length,fail:1,results,timingsMs:times,error:String(e)},null,2));throw e}
finally{await close();fs.rmSync(temp,{recursive:true,force:true})}
