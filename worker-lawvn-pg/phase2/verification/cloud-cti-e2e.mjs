import {getPlatformProxy} from 'file:///C:/Users/Admin/AppData/Local/npm-cache/_npx/d77349f55c2be1c0/node_modules/wrangler/wrangler-dist/cli.js'
import {openDatabase,createLawvnServer} from '../server.ts'
import {provisionLocalAdmin} from '../auth.ts'
import {randomBytes} from 'node:crypto'
import {once} from 'node:events'
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import assert from 'node:assert/strict'
const out=process.argv[2];assert(out,'report path required')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'lawvn25-cti-'))
const dbpath=path.join(dir,'isolated.sqlite'),pw=randomBytes(24).toString('hex')+'Aa1!',cookies={},checks=[]
let db,server,proxy,base,calls=0,headersClean=true
async function req(user,url,status=200,method='GET',body){
 const r=await fetch(base+url,{method,headers:{...(cookies[user]?{cookie:cookies[user]}:{}),...(method==='GET'?{}:{origin:base,'content-type':'application/json'})},...(method==='GET'?{}:{body:JSON.stringify(body||{})})})
 if(r.headers.get('set-cookie'))cookies[user]=r.headers.get('set-cookie').split(';')[0]
 const v=await r.json();assert.equal(r.status,status,user+' '+url+' HTTP '+r.status);return v
}
function check(name,ok,details={}){assert.ok(ok,name);checks.push({name,pass:true,...details});console.log('PASS',name)}
async function login(n,t='phase25-test-a'){await req(n,'/api/auth/login',200,'POST',{tenantId:t,username:n,password:pw})}
async function add(n,role,manager='manager',tenant='phase25-test-a'){
 const x=await req(manager,'/api/v2/admin/users',201,'POST',{username:n,password:pw,displayName:'Isolated integration test',roles:[role],department:role,specializations:[]})
 await login(n,tenant);return x
}
async function closeServer(){if(server){await new Promise(r=>server.close(r));server=null}}
async function start(opts){server=createLawvnServer(db,undefined,opts);server.listen(0,'127.0.0.1');await once(server,'listening');base='http://127.0.0.1:'+server.address().port}
const root='/api/v2/cloud/cti'
try{
 db=openDatabase(dbpath)
 provisionLocalAdmin(db,{tenantId:'phase25-test-a',username:'manager',displayName:'Isolated integration test',password:pw})
 provisionLocalAdmin(db,{tenantId:'phase25-test-b',username:'managerb',displayName:'Isolated integration test',password:pw})
 await start()
 await login('manager');await login('managerb','phase25-test-b')
 const soc=await add('soc','soc');await add('peer','soc');await add('customer','customer');await add('lawyer','lawyer');await add('data','dev');await add('audit','audit');await add('outsider','soc','managerb','phase25-test-b')
 await req('soc',root+'/sources',503);check('unconfigured private transport fails closed',true)
 await closeServer()
 // The handoff explicitly supplies this existing private developer probe.
 // No deployment, external model, container startup, or user/business data is forwarded.
 proxy=await getPlatformProxy({configPath:'E:/LawVN-Lab/source/lawvn-cloudflare-20261208/phase2-goal-20261208-r3/wrangler.remote-probe.jsonc',persist:false})
 const transport={fetch(r){calls++;headersClean&&=r.method==='GET'&&r.body===null&&[...r.headers.keys()].every(k=>k==='x-correlation-id')&&new URL(r.url).origin==='https://lawvn-internal.invalid';return proxy.env.INFRA.fetch(r)}}
 const opts={binding:transport,tenantId:'phase25-test-a',roles:['soc','admin','dev']}
 await start(opts)
 async function denied(n,url,status,m='GET',b){const before=calls;await req(n,url,status,m,b);assert.equal(calls,before)}
 await denied('anon',root+'/sources',401)
 for(const n of ['customer','lawyer','audit','outsider'])await denied(n,root+'/sources',403)
 check('anonymous customer lawyer audit cross-tenant denied before binding',true)
 await denied('soc',root+'/records?provider=nvd&tenantId=phase25-test-b',400)
 await denied('soc',root+'/records?provider=nvd&provider=msrc',400)
 await denied('soc',root+'/records?provider=unknown',422)
 await denied('soc',root+'/sources',405,'POST',{})
 check('query injection/unknown provider/write denied before binding',true)
 const a=await req('soc',root+'/sources')
 check('current Product IAM to actual Cloud D1 source list',a.items.length===3&&a.items.every(x=>x.provenance.length>0)&&!!a.correlationId,{sources:a.items.map(x=>({provider:x.provider,record_count:x.record_count,last_success:x.last_success,verification:x.verification})),correlationId:a.correlationId})
 let chosen
 for(const p of ['cisa-kev','nvd','msrc']){
  const t=performance.now(),r=await req('soc',root+'/records?provider='+p+'&limit=2')
  check('actual remote '+p+' record page',r.items.length>0&&r.items.every(x=>x.provider===p&&/^[a-f0-9]{64}$/.test(x.content_sha256))&&/^[a-f0-9]{64}$/.test(r.source_snapshot_sha256),{ms:Math.round(performance.now()-t),count:r.items.length,correlationId:r.correlationId})
  if(p==='cisa-kev')chosen=r
 }
 const status=await req('soc',root+'/status',503)
 check('historical smoke remains disconnected canonical gateway',status.verified_live_ingestion===false&&status.scope==='historical_smoke_not_authoritative_CASE')
 const inv=await req('soc','/api/v2/soc/investigations',201,'POST',{title:'Isolated integration test',scope:'Test-only public reference link'})
 const endpoint=root+'/investigations/'+inv.id+'/links',record=chosen.items[0]
 const b={provider:'cisa-kev',sourceId:record.source_id,sourceHash:record.content_sha256,snapshotHash:chosen.source_snapshot_sha256,limit:2,after:'',confirmed:true}
 await denied('peer',endpoint,404,'POST',b);await denied('outsider',endpoint,404,'POST',b);await denied('customer',endpoint,403,'POST',b);await denied('manager',endpoint,403,'POST',b);await denied('soc',endpoint,422,'POST',{...b,confirmed:false})
 check('only own SOC investigation can accept explicit reference link',true)
 await req('soc',endpoint,409,'POST',{...b,sourceHash:'0'.repeat(64)})
 check('wrong fingerprint rejected before persistence',db.prepare('SELECT count(*) AS n FROM cloud_cti_investigation_links').get().n===0)
 const link=await req('soc',endpoint,201,'POST',b)
 const dup=await req('soc',endpoint,200,'POST',b)
 check('actual D1 public record linked once with source hash',link.id===dup.id&&dup.duplicate===true&&link.liveDetection===false&&db.prepare('SELECT count(*) AS n FROM cloud_cti_investigation_links').get().n===1)
 const saved=await req('soc',endpoint)
 check('persisted source metadata/correlation readback',saved.items[0].source_hash===record.content_sha256&&saved.items[0].snapshot_hash===chosen.source_snapshot_sha256&&saved.items[0].correlation_id===link.correlationId&&saved.liveDetection===false)
 await req('peer',endpoint,404);await req('outsider',endpoint,404)
 check('stored reference owner and tenant scope',true)
 await closeServer();db.close();db=openDatabase(dbpath);await start(opts)
 check('link survives restart',(await req('soc',endpoint)).items[0].id===link.id)
 await req('manager','/api/v2/admin/users/'+soc.id,200,'PATCH',{disabled:true})
 await denied('soc',root+'/sources',401)
 check('revoked session stops before Cloud binding',true)
 check('no user identity headers/cookie/payload forwarded to private binding',headersClean,{bindingCalls:calls})
 check('FK integrity',db.prepare('PRAGMA foreign_key_check').all().length===0&&db.prepare('PRAGMA quick_check').get().quick_check==='ok')
 fs.writeFileSync(out,JSON.stringify({at:new Date().toISOString(),pass:checks.length,fail:0,scope:'current Product local candidate, real existing Cloud InfrastructureRead developer binding, isolated SQLite test accounts only; no deployed Product or PG/OPA runtime claim',checks,bindingCalls:calls},null,2))
 console.log('SUMMARY',checks.length,'PASS')
}catch(e){fs.writeFileSync(out,JSON.stringify({at:new Date().toISOString(),pass:checks.length,fail:1,checks,error:String(e).slice(0,300),bindingCalls:calls},null,2));console.error('BLOCKED',e?.name,String(e?.message).slice(0,300));process.exitCode=1}
finally{await closeServer();if(proxy)await proxy.dispose();if(db)db.close();fs.rmSync(dir,{recursive:true,force:true})}
