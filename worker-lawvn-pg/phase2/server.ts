import http, {type IncomingMessage,type ServerResponse} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {randomUUID} from 'node:crypto'
import {HttpError,reply,type Ctx,type Reply} from './contracts.ts'
import {migrateAuth,authenticate,handleAuth,provisionLocalAdmin} from './auth.ts'
import {migrateCases,handleCases} from './cases.ts'
import {migrateData,handleData} from './data.ts'
import {migrateIntegration,handleIntegration} from './integration.ts'
import {migrateGovernance,handleGovernance} from './governance.ts'
import {migrateCaseScope,handleNotifications} from './case-scope.ts'
import {guideAsset} from './guide.ts'
import {migrateAttachments,handleAttachments} from './attachments.ts'
import {migrateBindings,handleBindings} from './workflow.ts'
import {migratePublicCorpus,publicCounts} from './public-corpus.ts'
import {migrateDense,denseReady,runtimeConfig,shutdownML} from './runtime-ml.ts'
import {migrateModelRuntime,handleModelRuntime,modelStatus} from './runtime-model.ts'
import {migrateConnectors,handleRuntimeConnectors,connectorStatus} from './runtime-connectors.ts'
import {migrateReferenceLibrary,handleReferenceLibrary} from './reference-library.ts'
import {migrateParityGraph,handleParityGraph} from './parity-graph.ts'
import {migrateParityFeatures,handleParityFeatures} from './parity-features.ts'
import {migrateCloudCTI,createCloudCTI,type CloudReadOptions} from './cloud-cti.ts'

const rootDefault=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..')
const mimes:Record<string,string>={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.json':'application/json; charset=utf-8','.ttf':'font/ttf'}
const CSP="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; media-src 'self' blob: data:; frame-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"
export function openDatabase(filename:string):DatabaseSync{
 if(filename!==':memory:')fs.mkdirSync(path.dirname(path.resolve(filename)),{recursive:true,mode:0o700})
 const db=new DatabaseSync(filename)
 try{
  db.exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; PRAGMA synchronous=FULL;')
  db.exec('CREATE TABLE IF NOT EXISTS schema_migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL)')
  for(const [name,fn] of [['auth-r1',migrateAuth],['cases-r1',migrateCases],['data-r1',migrateData],['integration-r1',migrateIntegration],['governance-r1',migrateGovernance],['case-scope-r2',migrateCaseScope],['attachments-r1',migrateAttachments],['bindings-r1',migrateBindings],['public-corpus-r1',migratePublicCorpus],['dense-r1',migrateDense],['model-runtime-r1',migrateModelRuntime],['connectors-r1',migrateConnectors],['reference-library-r1',migrateReferenceLibrary],['parity-graph-r1',migrateParityGraph],['parity-features-r1',migrateParityFeatures],['cloud-cti-link-r1',migrateCloudCTI]] as const){
   if(!db.prepare('SELECT name FROM schema_migrations WHERE name=?').get(name)){
    db.exec('BEGIN IMMEDIATE')
    try{fn(db);db.prepare('INSERT INTO schema_migrations(name,applied_at) VALUES(?,?)').run(name,new Date().toISOString());db.exec('COMMIT')}catch(e){db.exec('ROLLBACK');throw e}
   }
  }
  return db
 }catch(e){db.close();throw e}
}
function json(res:ServerResponse,status:number,data:unknown,headers:Record<string,string>={}){
 if(res.headersSent)return
 res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store',...headers})
 res.end(JSON.stringify(data))
}
function send(res:ServerResponse,r:Reply){json(res,r.status,r.body,r.headers)}
function redirect(res:ServerResponse,to:string){res.writeHead(303,{'location':to,'cache-control':'no-store'});res.end()}
function safeFile(base:string,name:string):string|null{
 if(!name||name.includes('\0')||name.includes('\\')||name.includes(':')||name.split('/').some(x=>!x||x==='.'||x==='..'||x.startsWith('.')))return null
 try{
  const realBase=fs.realpathSync(base),file=fs.realpathSync(path.resolve(realBase,name))
  if(!file.startsWith(realBase+path.sep)||!fs.statSync(file).isFile())return null
  return file
 }catch{return null}
}
function staticFile(res:ServerResponse,req:IncomingMessage,base:string,name:string,workspaceHtml=false){
 const f=safeFile(base,name);if(!f){json(res,404,{detail:'Asset unavailable'});return}
 const type=mimes[path.extname(f).toLowerCase()];if(!type){json(res,404,{detail:'Asset type unavailable'});return}
 const html=name.endsWith('.html');res.setHeader('content-type',type)
 res.setHeader('cache-control',html||base.endsWith('hieu-he-thong')?'no-store':'private, max-age=300')
 if(workspaceHtml){
  const body=fs.readFileSync(f,'utf8').replace('<head>','<head><base href="/workspace/"><meta name="vigil-base-path" content="/workspace">')
  res.end(req.method==='HEAD'?undefined:body);return
 }
 if(req.method==='HEAD'){res.end();return}
 const stream=fs.createReadStream(f);stream.on('error',()=>res.destroy());stream.pipe(res)
}
async function readBody(req:IncomingMessage):Promise<Record<string,unknown>>{
 const cl=Number(req.headers['content-length']||0)
 if(!Number.isFinite(cl)||cl<0||cl>1024*1024)throw new HttpError(413,'Request too large')
 if(!(req.headers['content-type']||'').toLowerCase().startsWith('application/json'))throw new HttpError(415,'JSON required')
 const chunks:Buffer[]=[];let total=0
 for await(const part of req){const b=Buffer.from(part);total+=b.length;if(total>1024*1024)throw new HttpError(413,'Request too large');chunks.push(b)}
 if(total===0)return {}
 let v:unknown;try{v=JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{throw new HttpError(400,'Malformed JSON')}
 if(!v||Array.isArray(v)||typeof v!=='object')throw new HttpError(400,'Object required')
 for(const k of Object.keys(v))if(k==='__proto__'||k==='constructor'||k==='prototype')throw new HttpError(400,'Invalid property')
 return v as Record<string,unknown>
}
export function createLawvnServer(db:DatabaseSync,root=rootDefault,cloudRead?:CloudReadOptions){
 const cloudCTI=createCloudCTI(cloudRead)
 let server:http.Server
 server=http.createServer(async(req,res)=>{
  const requestId=randomUUID(),abort=new AbortController();res.once('close',()=>{if(!res.writableEnded)abort.abort()});res.setHeader('x-request-id',requestId);res.setHeader('x-content-type-options','nosniff');res.setHeader('referrer-policy','no-referrer');res.setHeader('x-frame-options','DENY');res.setHeader('content-security-policy',CSP)
  try{
   const addr=server.address(),port=typeof addr==='object'&&addr?addr.port:0
   const host=req.headers.host||'',method=req.method||'GET',origin='http://'+host
   if(req.socket.remoteAddress!=='127.0.0.1'||!['127.0.0.1:'+port,'localhost:'+port].includes(host))throw new HttpError(403,'Loopback only')
   if(!req.url||!req.url.startsWith('/')||req.url.startsWith('//')||req.url.includes('\\'))throw new HttpError(400,'Invalid URL')
   const rawPath=req.url.split('?')[0];let decodedPath:string;try{decodedPath=decodeURIComponent(rawPath)}catch{throw new HttpError(400,'Invalid URL encoding')}
   if(decodedPath.split('/').some(x=>x==='.'||x==='..')||decodedPath.includes('\\')||decodedPath.includes('\0'))throw new HttpError(400,'Invalid path')
   const url=new URL(req.url,origin);let p:string;try{p=decodeURIComponent(url.pathname)}catch{throw new HttpError(400,'Invalid URL encoding')}
   if(p.includes('\\')||p.includes('\0')||p.split('/').includes('..')||p.includes(':'))throw new HttpError(400,'Invalid path')
   const read=method==='GET'||method==='HEAD'
   if(!read&&!['POST','PATCH','PUT','DELETE'].includes(method))throw new HttpError(405,'Method not allowed')
   if(!read&&req.headers.origin!==origin)throw new HttpError(403,'Same-origin request required')
   if(p==='/healthz'&&read){json(res,200,{status:'ok',release:'LAWVN-phase2-unified',mode:'local-operational',database:'sqlite',database_scope:'local-only',cloud_database:'disconnected',model:runtimeConfig?(await modelStatus(db)).status:'disconnected',legal_rag:denseReady(db,'legal')?'local-hybrid-e5-bge':publicCounts(db,'legal').chunks?'local-fts5':'empty',security_rag:denseReady(db,'security')?'local-hybrid-e5-bge':publicCounts(db,'security').chunks?'local-fts5':'empty',soc:connectorStatus(db).soc,audit_runtime:connectorStatus(db).audit,fixture_fallback:false});return}
   const cookie=req.headers.cookie||''
   const actor=authenticate(db,cookie)
   if(p.startsWith('/workspace/api/'))p=p.slice('/workspace'.length)
   if(p.startsWith('/api/')||p.startsWith('/internal/')){
    if(p==='/api/demo/session'){json(res,410,{detail:'Unrestricted persona switching removed'});return}
    if(p.startsWith('/internal/'))throw new HttpError(403,'Private service grant not configured')
    const body=read?{}:await readBody(req)
    const currentActor=read?actor:authenticate(db,cookie)
    const c:Ctx={db,method,path:p,query:url.searchParams,body,actor:currentActor,cookie,origin,requestId,signal:abort.signal}
    const auth=await handleAuth(c);if(auth){send(res,auth);return}
    if(!currentActor)throw new HttpError(401,'Authentication required')
    for(const handler of [cloudCTI,handleReferenceLibrary,handleParityGraph,handleParityFeatures,handleModelRuntime,handleRuntimeConnectors,handleCases,handleData,handleGovernance,handleNotifications,handleAttachments,handleBindings,handleIntegration]){
     const out=await handler(c);if(out){send(res,out);return}
    }
    // No compatibility fall-through into Vigil/Autopilot fixtures, old Go runtime, or synthetic projections.
    json(res,503,{status:'disconnected',detail:'This capability has no authorized runtime connection',request_id:requestId});return
   }
   if(!read)throw new HttpError(405,'Method not allowed')
   if(p==='/'||p==='/customer'||p==='/customer/'){staticFile(res,req,path.join(root,'product'),'phase2.html');return}
   if(p.startsWith('/components/')){
    if(!/^\/components\/(?:v55-[a-z-]+\.css|theme-tokens\.css|loading\.css|phase2\.css|phase2-ui\.js|graph-ui\.js|parity-ui\.css)$/.test(p))throw new HttpError(404,'Legacy asset disabled')
    staticFile(res,req,path.join(root,'product'),p.slice(1));return
   }
   if(p==='/workspace'){redirect(res,'/workspace/');return}
   if(p.startsWith('/workspace/')){
    if(!actor||actor.role==='customer'){redirect(res,'/');return}
    const rel=p.slice('/workspace/'.length)
    if(rel.includes('.'))throw new HttpError(404,'Asset unavailable')
    staticFile(res,req,path.join(root,'product'),'phase2.html');return
   }
   if(p==='/hieu-he-thong'){redirect(res,'/hieu-he-thong/'+url.search);return}
   if(p.startsWith('/hieu-he-thong/')){
    // Guide content contains only reviewed instructional assets. Session and
    // privileges are resolved by the same operational authentication API.
    const name=guideAsset(p.slice('/hieu-he-thong/'.length))
    if(!name)throw new HttpError(404,'Guide asset unavailable')
    res.setHeader('cache-control','no-store')
    staticFile(res,req,path.join(root,'explainer','hieu-he-thong'),name);return
   }
   // Legacy capability assets remain source artifacts, not operational routes.
   throw new HttpError(404,'Not found')
  }catch(e){
   if(e instanceof HttpError){json(res,e.status,{detail:e.message,request_id:requestId});return}
   // No user inputs, raw errors, secrets, or sensitive records in logs.
   console.error('Request failed',requestId,e instanceof Error?e.name:'unknown')
   json(res,500,{detail:'Internal service error',request_id:requestId})
  }
 })
 server.on('close',shutdownML)
 server.requestTimeout=15000;server.headersTimeout=5000;server.keepAliveTimeout=5000
 return server
}
const isMain=process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)
if(isMain){
 const dbPath=path.resolve(process.env.LAWVN_PHASE2_DB||path.join(rootDefault,'private-state','lawvn-phase2.sqlite'))
 const port=Number(process.env.LAWVN_PHASE2_PORT||18805)
 // Validate scope before any writable DB open or migration. CLI is confined to
 // its own private-state directory; tests use the explicit in-process API.
 const allowed=path.resolve(rootDefault,'private-state')
 if(!Number.isInteger(port)||port<1024||port>65535||port===18801||!dbPath.startsWith(allowed+path.sep)||path.basename(dbPath)!=='lawvn-phase2.sqlite')throw Error('Invalid operational startup scope')
 if(fs.existsSync(allowed)&&fs.realpathSync(allowed)!==allowed)throw Error('Aliased private-state directory')
 if(fs.existsSync(dbPath)&&fs.realpathSync(dbPath)!==dbPath)throw Error('Aliased database path')
 const db=openDatabase(dbPath)
 if(process.argv[2]==='--provision-admin'){
  try{
   const input=JSON.parse(fs.readFileSync(0,'utf8').replace(/^\uFEFF/,''))
   const id=provisionLocalAdmin(db,input)
   console.log(JSON.stringify({status:'provisioned',user_id:id}))
  }catch(e){console.error('Provisioning failed:',e instanceof HttpError?e.message:'Invalid input or existing tenant');process.exitCode=1}
  finally{db.close()}
 }else{
  const server=createLawvnServer(db)
  server.listen(port,'127.0.0.1',()=>console.log('LAWVN Phase2 local http://127.0.0.1:'+port+' (no live cloud fallback)'))
  const close=()=>server.close(()=>{db.close();process.exit(0)})
  process.on('SIGINT',close);process.on('SIGTERM',close)
 }
}
