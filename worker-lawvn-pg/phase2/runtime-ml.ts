import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {spawn,type ChildProcessWithoutNullStreams} from 'node:child_process'
import readline from 'node:readline'
import {randomUUID} from 'node:crypto'
import type {DatabaseSync} from 'node:sqlite'
import {HttpError,type Ctx,type Actor} from './contracts.ts'
import {authenticate} from './auth.ts'
import {permitCorpus,publicCounts,searchPublic,normalize,type Corpus} from './public-corpus.ts'
export const EMBED_MODEL='multilingual-e5-small:q8:f80102d3f2a1:0b44a9d7b51c:mean-prefix-256-v1'
export const RERANK_MODEL='bge-reranker-v2-m3:q8:912fc1215c2d:max256'
type Config={python:string;e5Dir:string;rerankDir:string;ollamaModel:string;ollamaDigest:string}
function config():Config|null{
 const f=process.env.LAWVN_RUNTIME_CONFIG;if(!f)return null
 const c=JSON.parse(fs.readFileSync(f,'utf8').replace(/^\uFEFF/,''))
 if(![c.python,c.e5Dir,c.rerankDir].every((x:unknown)=>typeof x==='string'&&path.isAbsolute(x))||c.ollamaModel!=='qwen2.5:7b'||!/^[a-f0-9]{64}$/.test(c.ollamaDigest))throw Error('Invalid trusted runtime configuration')
 return c
}
export const runtimeConfig=config()
export function migrateDense(d:DatabaseSync){
 d.exec("CREATE TABLE IF NOT EXISTS public_chunk_embeddings(chunk_id TEXT PRIMARY KEY REFERENCES public_corpus_chunks(id),model_version TEXT NOT NULL,content_sha256 TEXT NOT NULL,dim INTEGER NOT NULL CHECK(dim=384),vector BLOB NOT NULL CHECK(length(vector)=1536),created_at TEXT NOT NULL);CREATE INDEX IF NOT EXISTS public_embedding_version ON public_chunk_embeddings(model_version,chunk_id)")
}
export function denseCount(d:DatabaseSync,cp:Corpus){
 const r=d.prepare("SELECT count(*) AS n FROM public_chunk_embeddings e JOIN public_corpus_chunks c ON c.id=e.chunk_id JOIN public_corpus_documents p ON p.id=c.document_id WHERE p.corpus=? AND e.model_version=? AND e.content_sha256=c.content_sha256 AND e.dim=384").get(cp,EMBED_MODEL) as {n:number}
 return Number(r.n)
}
export function denseReady(d:DatabaseSync,cp:Corpus){const n=publicCounts(d,cp).chunks;return !!runtimeConfig&&n>0&&denseCount(d,cp)===n}
export function recheck(c:Ctx):Actor{
 if(c.signal?.aborted)throw new HttpError(408,'Request cancelled')
 const a=c.actor,b=authenticate(c.db,c.cookie)
 if(!a||!b||a.tenantId!==b.tenantId||a.userId!==b.userId||a.role!==b.role)throw new HttpError(403,'Session authority changed')
 return b
}
type MReply={id?:string;model?:string;ready?:boolean;vector?:number[];scores?:number[];error?:string}
let worker:ChildProcessWithoutNullStreams|null=null,ready:Promise<void>|null=null
let settleReady:(()=>void)|null=null,failReady:((e:Error)=>void)|null=null
const pending=new Map<string,{resolve:(v:MReply)=>void;reject:(e:Error)=>void;timer:ReturnType<typeof setTimeout>}>()
let lastEmbeddingAt:string|null=null,lastRerankerAt:string|null=null,lastFailureAt:string|null=null
let queue=Promise.resolve(),queued=0,idle:ReturnType<typeof setTimeout>|null=null
export function shutdownML(){
 if(idle){clearTimeout(idle);idle=null}
 const p=worker;worker=null;ready=null;settleReady=null
 failReady?.(Error('ML worker closed'));failReady=null
 for(const x of pending.values()){clearTimeout(x.timer);x.reject(Error('ML worker closed'))}
 pending.clear();if(p&&!p.killed)p.kill()
}
async function launch(){
 if(worker&&ready)return ready
 if(!runtimeConfig)throw Error('Local ML not configured')
 const env:NodeJS.ProcessEnv={}
 for(const k of ['SystemRoot','WINDIR','PATH','TEMP','TMP','USERPROFILE','LOCALAPPDATA','APPDATA','HOMEDRIVE','HOMEPATH','SYSTEMDRIVE','COMSPEC','PATHEXT'])if(process.env[k])env[k]=process.env[k]
 Object.assign(env,{PYTHONUTF8:'1',PYTHONUNBUFFERED:'1',LAWVN_E5_DIR:runtimeConfig.e5Dir,LAWVN_RERANK_DIR:runtimeConfig.rerankDir})
 const p=spawn(runtimeConfig.python,['-u',fileURLToPath(new URL('./embedding-runtime.py',import.meta.url)),'serve'],{env,windowsHide:true,stdio:['pipe','pipe','pipe']})
 worker=p
 ready=new Promise<void>((resolve,reject)=>{settleReady=resolve;failReady=reject})
 const timer=setTimeout(()=>{if(worker===p)shutdownML()},25000);timer.unref()
 p.stderr.resume() // Do not log user inputs or raw provider text.
 p.on('error',()=>{clearTimeout(timer);if(worker===p)shutdownML()})
 p.on('exit',()=>{clearTimeout(timer);if(worker===p)shutdownML()})
 p.stdin.on('error',()=>{if(worker===p)shutdownML()})
 readline.createInterface({input:p.stdout,crlfDelay:Infinity}).on('line',line=>{
  if(worker!==p)return
  try{
   if(line.length>30000)throw Error('Oversized ML response')
   const x=JSON.parse(line) as MReply
   if(x.ready&&x.model===EMBED_MODEL){clearTimeout(timer);settleReady?.();settleReady=null;failReady=null;return}
   if(!x.id)return
   const r=pending.get(x.id);if(!r)return
   pending.delete(x.id);clearTimeout(r.timer)
   if(x.error)r.reject(Error('ML inference failed'));else r.resolve(x)
  }catch{shutdownML()}
 })
 return ready
}
async function callML(op:'embed'|'rerank',query:string,passages?:string[]):Promise<MReply>{
 if(queued>=6)throw new HttpError(429,'Local ML queue full')
 queued++
 const run=async()=>{
  if(idle){clearTimeout(idle);idle=null}
  await launch()
  const id=randomUUID()
  try{
   const out=await new Promise<MReply>((resolve,reject)=>{
    const timer=setTimeout(()=>{pending.delete(id);reject(Error('ML inference timeout'));shutdownML()},45000)
    pending.set(id,{resolve,reject,timer})
    worker!.stdin.write(JSON.stringify({id,op,query,...(passages?{passages}:{})})+'\n')
   })
   if(op==='embed')lastEmbeddingAt=new Date().toISOString();else lastRerankerAt=new Date().toISOString()
   return out
  }finally{idle=setTimeout(()=>{if(!queued)shutdownML()},45000);idle.unref()}
 }
 const job=queue.then(run,run)
 queue=job.then(()=>{},()=>{})
 try{return await job}catch(e){lastFailureAt=new Date().toISOString();throw e}finally{queued--}
}
export function mlStatus(d:DatabaseSync,cp:Corpus){return {embedding:denseReady(d,cp)?'indexed':runtimeConfig?'incomplete':'disconnected',indexedChunks:denseCount(d,cp),embeddingModel:runtimeConfig?EMBED_MODEL:null,reranker:runtimeConfig?(lastRerankerAt?'verified':'configured'):'disconnected',rerankerModel:runtimeConfig?RERANK_MODEL:null,lastEmbeddingAt,lastRerankerAt,lastFailureAt}}
type Row=Record<string,any>
type Ranked=ReturnType<typeof searchPublic>['items'][number]&{denseScore?:number;rrfScore?:number;rerankScore?:number;rankMethod?:string}
function loadChunk(d:DatabaseSync,cp:Corpus,id:string):Ranked|null{
 const r=d.prepare("SELECT c.id AS chunk_id,c.external_id AS chunk_external_id,c.provision_ref,c.content,c.content_sha256,c.metadata_json AS chunk_metadata,c.effective_status AS chunk_effective,c.quality_status AS chunk_quality,p.* FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE c.id=? AND p.corpus=?").get(id,cp) as Row|undefined
 if(!r)return null
 return {id:r.id,corpus:r.corpus,title:r.title,sourceUrl:r.source_url,classification:'public-reference',verificationStatus:r.chunk_quality,effectiveStatus:r.chunk_effective,sha256:r.source_record_sha256,metadata:JSON.parse(r.metadata_json),sourceType:'imported-public-reference',externalId:r.external_id,chunkId:r.chunk_id,chunkExternalId:r.chunk_external_id,provisionRef:r.provision_ref,content:r.content,chunkSha256:r.content_sha256,chunkMetadata:JSON.parse(r.chunk_metadata),score:0,excerptOnly:true}
}
export async function hybridSearch(c:Ctx,cp:Corpus,q:string,limit:number){
 const d=c.db,a=recheck(c);permitCorpus(a,cp)
 const lex=searchPublic(d,a,cp,q,Math.max(limit,40))
 const plain=()=>({items:lex.items.slice(0,limit) as Ranked[],matchMode:lex.matchMode,method:'fts5-bm25',embeddingStatus:runtimeConfig?'incomplete-or-unavailable':'disconnected',rerankerStatus:'not-run',reranked:0})
 if(!denseReady(d,cp)||!normalize(q).match(/[\p{L}\p{N}]/u))return plain()
 let vec:number[]
 try{
  const e=await callML('embed',q);if(e.model!==EMBED_MODEL||!Array.isArray(e.vector)||e.vector.length!==384||!e.vector.every(Number.isFinite))throw Error('Invalid vector')
  vec=e.vector
 }catch{return plain()}
 permitCorpus(recheck(c),cp)
 // ACL/corpus and content-version filters run in SQL before any similarity score.
 if(denseCount(d,cp)>50000)throw new HttpError(503,'Exact vector scan capacity exceeded; index upgrade required')
 const rows=d.prepare("SELECT e.chunk_id,e.vector FROM public_chunk_embeddings e JOIN public_corpus_chunks c ON c.id=e.chunk_id JOIN public_corpus_documents p ON p.id=c.document_id WHERE p.corpus=? AND e.model_version=? AND e.content_sha256=c.content_sha256 AND e.dim=384 ORDER BY e.chunk_id").iterate(cp,EMBED_MODEL) as Iterable<Row>
 const dense:{id:string;score:number}[]=[]
 for(const r of rows){
  const b=Buffer.from(r.vector as Uint8Array);if(b.length!==1536)continue
  let score=0;for(let i=0;i<384;i++)score+=vec[i]*b.readFloatLE(i*4)
  if(Number.isFinite(score))dense.push({id:r.chunk_id,score})
 }
 dense.sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id))
 const candidates=new Map<string,{item:Ranked;rrf:number}>()
 const get=(id:string,item?:Ranked)=>{let v=candidates.get(id);if(!v){const x=item||loadChunk(d,cp,id);if(!x)return null;v={item:x,rrf:0};candidates.set(id,v)}return v}
 lex.items.forEach((x,i)=>{const v=get(x.chunkId,x);if(v)v.rrf+=1/(60+i+1)})
 dense.slice(0,Math.max(limit,40)).forEach((x,i)=>{const v=get(x.id);if(v){v.rrf+=1/(60+i+1);v.item.denseScore=x.score}})
 const merged=[...candidates.values()].sort((x,y)=>y.rrf-x.rrf||x.item.chunkId.localeCompare(y.item.chunkId)).map(x=>({...x.item,rrfScore:x.rrf,rankMethod:'rrf'}))
 const n=Math.min(16,merged.length),top=merged.slice(0,n)
 let rerankerStatus='not-run',reranked=0
 if(n){
  try{
   const r=await callML('rerank',q,top.map(x=>(x.title+'\n'+x.provisionRef+'\n'+x.content).slice(0,12000)))
   if(r.model!==RERANK_MODEL||!Array.isArray(r.scores)||r.scores.length!==n||!r.scores.every(Number.isFinite))throw Error('Invalid reranker result')
   top.forEach((x,i)=>{(x as Ranked).rerankScore=r.scores![i];x.rankMethod='cross-encoder'})
   top.sort((a,b)=>(b as Ranked).rerankScore!-(a as Ranked).rerankScore!||b.rrfScore-a.rrfScore||a.chunkId.localeCompare(b.chunkId))
   rerankerStatus='bge-cross-encoder';reranked=n
  }catch{rerankerStatus='unavailable-rrf-retained'}
 }
 permitCorpus(recheck(c),cp)
 const items:Ranked[]=[...top,...merged.slice(n)]
 // Exact source IDs outrank semantic similarity, especially CVE IDs.
 const exact=q.trim().toUpperCase()
 if(/^CVE-\d{4}-\d{4,}$/.test(exact))items.sort((a,b)=>Number(b.externalId.toUpperCase()===exact)-Number(a.externalId.toUpperCase()===exact))
 return {items:items.slice(0,limit),matchMode:'hybrid',method:'hybrid-fts5-e5'+(reranked?'-bge':'-rrf'),embeddingStatus:'e5-onnx',rerankerStatus,reranked}
}
