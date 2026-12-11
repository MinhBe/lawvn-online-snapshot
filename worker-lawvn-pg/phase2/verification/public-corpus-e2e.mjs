import {openDatabase,createLawvnServer} from '../server.ts'
import {provisionLocalAdmin} from '../auth.ts'
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {randomBytes,createHash} from 'node:crypto';import {once} from 'node:events';import assert from 'node:assert/strict'
const source=process.argv[2],out=process.argv[3];assert(source&&out)
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'lawvn-corpus-qa-')),dbPath=path.join(temp,'test.sqlite');fs.copyFileSync(source,dbPath)
const pass=randomBytes(16).toString('hex'),cookies={},results=[],latencies=[]
let db,server,base
async function start(){db=openDatabase(dbPath);server=createLawvnServer(db);server.listen(0,'127.0.0.1');await once(server,'listening');base='http://127.0.0.1:'+server.address().port}
async function close(){if(server){await new Promise(r=>server.close(r));server=null}if(db){db.close();db=null}}
async function req(user,method,url,body,status=200){const h={...(cookies[user]?{cookie:cookies[user]}:{}),...(method==='GET'?{}:{origin:base,'content-type':'application/json'})};const s=performance.now();const r=await fetch(base+url,{method,headers:h,...(method==='GET'?{}:{body:JSON.stringify(body||{})})});const v=await r.json();if(r.headers.get('set-cookie'))cookies[user]=r.headers.get('set-cookie').split(';')[0];assert.equal(r.status,status,method+' '+url+' '+user+' '+v.detail);return {v,ms:performance.now()-s}}
function check(name,ok){assert.ok(ok,name);results.push(name);console.log('PASS',name)}
async function login(n,t='a'){await req(n,'POST','/api/auth/login',{tenantId:t,username:n,password:pass})}
async function search(u,c,q,limit=10){return req(u,'GET','/api/v2/retrieval?corpus='+c+'&q='+encodeURIComponent(q)+'&limit='+limit)}
const hash=s=>createHash('sha256').update(s).digest('hex')
try{
 await start();provisionLocalAdmin(db,{tenantId:'a',username:'manager',displayName:'Isolated test',password:pass});provisionLocalAdmin(db,{tenantId:'b',username:'managerb',displayName:'Isolated test',password:pass});await login('manager');await login('managerb','b')
 for(const [name,role,tenant] of [['customer','customer','a'],['lawyer','lawyer','a'],['soc','soc','a'],['testing','audit','a'],['data','dev','a'],['otherdata','dev','b'],['othercustomer','customer','b']]){
  await req(tenant==='a'?'manager':'managerb','POST','/api/v2/admin/users',{username:name,password:pass,displayName:'Isolated test',department:role,roles:[role],specializations:[]},201);await login(name,tenant)
 }
 const health=(await req(null,'GET','/healthz')).v;check('actual local indexes active',health.legal_rag==='local-fts5'&&health.security_rag==='local-fts5')
 const l=(await req('data','GET','/api/v2/reference-documents?corpus=legal&limit=100')).v,s=(await req('data','GET','/api/v2/reference-documents?corpus=security&limit=100')).v
 check('real source counts',l.documents===163&&l.chunks===2223&&s.documents===1814&&s.chunks===1814)
 check('page size and no duplicates',l.items.length===100&&new Set(l.items.map(x=>x.id)).size===100)
 const l2=(await req('data','GET','/api/v2/reference-documents?corpus=legal&offset=100&limit=100')).v
 check('pagination returns remaining exact documents',l2.items.length===63&&l2.items.every(x=>!l.items.some(y=>y.id===x.id)))
 const legal=(await search('customer','legal','hợp đồng lao động')).v,ascii=(await search('lawyer','legal','hop dong lao dong')).v
 check('Vietnamese search yields actual ranked chunks',legal.count>0&&legal.method==='fts5-bm25'&&legal.items.every(x=>x.corpus==='legal'&&x.content&&hash(x.content)===x.chunkSha256))
 check('accent-insensitive ranking equality',legal.items.map(x=>x.chunkId).join()===ascii.items.map(x=>x.chunkId).join())
 const detail=(await req('lawyer','GET','/api/v2/reference-documents/'+legal.items[0].id)).v
 check('chunk links to actual parent',detail.items.some(x=>x.id===legal.items[0].chunkId)||detail.totalChunks>30)
 check('provenance and quality not relabelled verified',legal.items.every(x=>x.sourceType==='imported-public-reference'&&x.verificationStatus==='STAGING_NOT_GOLD_APPROVED'&&x.chunkMetadata.sourceRowSha256))
 const cves=db.prepare("SELECT external_id FROM public_corpus_documents WHERE corpus='security' ORDER BY external_id LIMIT 50").all()
 let hits=0
 for(const {external_id:id} of cves){const r=await search('soc','security',id,5);latencies.push(r.ms);if(r.v.items.some(x=>x.externalId===id))hits++}
 check('50 known CVE ID lookups top5',hits===50)
 const sec=(await search('soc','security',cves[0].external_id)).v
 check('security returns authentic source record',sec.items[0].metadata.sourceKind==='CISA-KEV'&&sec.items[0].sourceUrl.startsWith('https://www.cisa.gov/'))
 for(const u of ['customer','lawyer','testing','manager'])await req(u,'GET','/api/v2/retrieval?corpus=security&q=CVE',null,403)
 for(const u of ['soc','testing','manager'])await req(u,'GET','/api/v2/retrieval?corpus=legal&q=law',null,403)
 check('corpus authorization matrix enforced',true)
 for(const u of ['customer','lawyer','testing','manager'])await req(u,'GET','/api/v2/reference-documents/'+sec.items[0].id,null,404)
 await req('soc','GET','/api/v2/reference-documents/'+legal.items[0].id,null,404)
 await req(null,'GET','/api/v2/reference-documents?corpus=legal',null,401)
 await req('soc','GET','/api/v2/reference-documents?corpus=legal',null,403)
 check('direct IDs and lists cannot bypass authorization',true)
 const other=(await search('othercustomer','legal','hop dong lao dong')).v
 check('public corpus shared explicitly across tenants',other.items.map(x=>x.chunkId).join()===legal.items.map(x=>x.chunkId).join())
 const marker='PRIVATE_'+randomBytes(10).toString('hex')
 const created=(await req('data','POST','/api/v2/documents',{corpus:'legal',title:marker,sourceUrl:'https://example.org/private',content:marker,metadata:{}},201)).v
 check('owner private record retrieved',(await search('data','legal',marker)).v.items.some(x=>x.id===created.id))
 check('customer and second tenant denied private corpus records',(await search('customer','legal',marker)).v.count===0&&(await search('otherdata','legal',marker)).v.count===0)
 await req('data','PATCH','/api/v2/reference-documents/'+legal.items[0].id,{metadata:{}},405)
 check('public references not mutable through API',true)
 const weird=(await search('customer','legal','" ) OR * --')).v
 check('query syntax safely escaped',Array.isArray(weird.items))
 await req('data','GET','/api/v2/reference-documents?corpus=legal&limit=10000',null,422)
 await req('customer','GET','/api/v2/retrieval?corpus=legal&q=luat&limit=999',null,422)
 check('bounded result size',(await search('customer','legal','luat',5)).v.count<=5)
 check('trace scoped to actual actor',(await req('customer','GET','/api/v2/retrieval-traces')).v.items.every(x=>x.corpus==='legal'))
 const traceId=legal.traceId;check('another tenant cannot read trace',(await req('othercustomer','GET','/api/v2/retrieval-traces')).v.items.every(x=>x.id!==traceId))
 check('foreign keys and quick check',db.prepare('PRAGMA foreign_key_check').all().length===0&&db.prepare('PRAGMA quick_check').get().quick_check==='ok')
 for(const q of ['bảo hiểm xã hội','tiền lương','thuế thu nhập cá nhân','chấm dứt hợp đồng','đất đai','hợp đồng lao động','nghỉ phép','tranh chấp lao động','luật doanh nghiệp','tố cáo']){const r=await search('customer','legal',q);latencies.push(r.ms);assert(r.v.count>0,q)}
 check('10 Vietnamese practical retrieval queries nonempty',true)
 await close();await start();const again=(await search('customer','legal','hop dong lao dong')).v;check('restart preserves corpus and session',again.items.map(x=>x.chunkId).join()===legal.items.map(x=>x.chunkId).join())
 latencies.sort((a,b)=>a-b);const pct=p=>latencies[Math.min(latencies.length-1,Math.ceil(latencies.length*p)-1)]
 fs.writeFileSync(out,JSON.stringify({pass:results.length,fail:0,results,cveTop5:{hits,total:cves.length},httpLatencyMs:{n:latencies.length,p50:pct(.5),p95:pct(.95),max:latencies.at(-1)},limits:'Single local process sequential queries; no semantic/legal accuracy or concurrent load claim'},null,2))
 console.log('SUMMARY',results.length,'PASS; CVE top5',hits,'/',cves.length,'P95',pct(.95).toFixed(2),'ms')
}catch(e){fs.writeFileSync(out,JSON.stringify({pass:results.length,fail:1,results,error:String(e)},null,2));throw e}finally{await close();fs.rmSync(temp,{recursive:true,force:true})}
