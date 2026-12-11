// Cloud runtime: Workers AI embeddings (bge-m3) + FTS5, fused with RRF.
// Replaces the local Python/ONNX process. Retrieval ACL checks are unchanged.
import {env} from 'cloudflare:workers'
import type {DatabaseSync} from 'node:sqlite'
import {HttpError,type Ctx,type Actor} from './contracts.ts'
import {authenticate} from './auth.ts'
import {permitCorpus,publicCounts,searchPublic,normalize,type Corpus} from './public-corpus.ts'
import {createPgVectorStore,type PgVectorEnv,type VectorHit} from '../pg-vector.ts'
type CloudEnv={AI:{run(model:string,input:unknown):Promise<any>};MODEL_ENABLED?:string;MODEL_DAILY_LIMIT?:string;DB_BACKEND?:'sqlite'|'postgres';HYPERDRIVE?:PgVectorEnv['HYPERDRIVE']}
export const cloudEnv=env as unknown as CloudEnv
export const EMBED_MODEL='@cf/baai/bge-m3'
export const CHAT_MODEL='@cf/google/gemma-4-26b-a4b-it'
const DIM=1024
const pgVectors=cloudEnv.DB_BACKEND==='postgres'&&cloudEnv.HYPERDRIVE?createPgVectorStore({HYPERDRIVE:cloudEnv.HYPERDRIVE},EMBED_MODEL):null
// Field name kept for compatibility with existing callers; the value is the Workers AI model id.
export const runtimeConfig:{ollamaModel:string}|null=cloudEnv.MODEL_ENABLED==='true'?{ollamaModel:CHAT_MODEL}:null
export function migrateDense(d:DatabaseSync){
 d.exec("CREATE TABLE IF NOT EXISTS public_chunk_embeddings(chunk_id TEXT PRIMARY KEY REFERENCES public_corpus_chunks(id),model_version TEXT NOT NULL,content_sha256 TEXT NOT NULL,dim INTEGER NOT NULL CHECK(dim=1024),vector BLOB NOT NULL CHECK(length(vector)=4096),created_at TEXT NOT NULL);CREATE INDEX IF NOT EXISTS public_embedding_version ON public_chunk_embeddings(model_version,chunk_id)")
}
export function denseCount(d:DatabaseSync,cp:Corpus){
 const r=d.prepare("SELECT count(*) AS n FROM public_chunk_embeddings e JOIN public_corpus_chunks c ON c.id=e.chunk_id JOIN public_corpus_documents p ON p.id=c.document_id WHERE p.corpus=? AND e.model_version=? AND e.content_sha256=c.content_sha256 AND e.dim=1024").get(cp,EMBED_MODEL) as {n:number}
 return Number(r.n)
}
export function denseReady(d:DatabaseSync,cp:Corpus){const n=publicCounts(d,cp).chunks;return !!runtimeConfig&&n>0&&denseCount(d,cp)===n}
export function recheck(c:Ctx):Actor{
 if(c.signal?.aborted)throw new HttpError(408,'Request cancelled')
 const a=c.actor,b=authenticate(c.db,c.cookie)
 if(!a||!b||a.tenantId!==b.tenantId||a.userId!==b.userId||a.role!==b.role)throw new HttpError(403,'Session authority changed')
 return b
}
export function shutdownML(){}
let lastEmbeddingAt:string|null=null,lastFailureAt:string|null=null
const index=new Map<Corpus,{id:string;v:Float32Array}[]>()
export async function embed(texts:string[]):Promise<Float32Array[]>{
 try{
  const r=await cloudEnv.AI.run(EMBED_MODEL,{text:texts})
  const data=r?.data as number[][]
  if(!Array.isArray(data)||data.length!==texts.length)throw Error('Invalid embedding response')
  const out=data.map(x=>{
   if(!Array.isArray(x)||x.length!==DIM||!x.every(Number.isFinite))throw Error('Invalid vector')
   const v=Float32Array.from(x);let n=0;for(const f of v)n+=f*f;n=Math.sqrt(n);if(!n)throw Error('Zero vector')
   for(let i=0;i<DIM;i++)v[i]/=n
   return v
  })
  lastEmbeddingAt=new Date().toISOString();return out
 }catch(e){lastFailureAt=new Date().toISOString();throw e}
}
export async function embedPending(d:DatabaseSync,batch:number){
 const rows=d.prepare('SELECT c.id,c.content,c.content_sha256,c.provision_ref,p.title FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE NOT EXISTS(SELECT 1 FROM public_chunk_embeddings e WHERE e.chunk_id=c.id) ORDER BY c.id LIMIT ?').all(batch) as Row[]
 if(rows.length){
  const vs=await embed(rows.map(r=>(r.title+'\n'+r.provision_ref+'\n'+r.content).slice(0,6000)))
  const ins=d.prepare('INSERT OR IGNORE INTO public_chunk_embeddings VALUES(?,?,?,?,?,?)')
  rows.forEach((r,i)=>ins.run(r.id,EMBED_MODEL,r.content_sha256,DIM,new Uint8Array(vs[i].buffer),new Date().toISOString()))
  index.clear()
 }
 const n=d.prepare('SELECT (SELECT count(*) FROM public_corpus_chunks) AS chunks,(SELECT count(*) FROM public_chunk_embeddings) AS embedded').get() as Row
 return {done:rows.length,chunks:Number(n.chunks),embedded:Number(n.embedded)}
}
export function mlStatus(d:DatabaseSync,cp:Corpus){return {embedding:denseReady(d,cp)?'indexed':runtimeConfig?'incomplete':'disconnected',indexedChunks:denseCount(d,cp),embeddingModel:runtimeConfig?EMBED_MODEL:null,reranker:'disconnected',rerankerModel:null,lastEmbeddingAt,lastRerankerAt:null,lastFailureAt}}
type Row=Record<string,any>
type Ranked=ReturnType<typeof searchPublic>['items'][number]&{denseScore?:number;rrfScore?:number;rankMethod?:string}
function loadChunk(d:DatabaseSync,cp:Corpus,id:string):Ranked|null{
 const r=d.prepare("SELECT c.id AS chunk_id,c.external_id AS chunk_external_id,c.provision_ref,c.content,c.content_sha256,c.metadata_json AS chunk_metadata,c.effective_status AS chunk_effective,c.quality_status AS chunk_quality,p.* FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE c.id=? AND p.corpus=?").get(id,cp) as Row|undefined
 if(!r)return null
 return {id:r.id,corpus:r.corpus,title:r.title,sourceUrl:r.source_url,classification:'public-reference',verificationStatus:r.chunk_quality,effectiveStatus:r.chunk_effective,sha256:r.source_record_sha256,metadata:JSON.parse(r.metadata_json),sourceType:'imported-public-reference',externalId:r.external_id,chunkId:r.chunk_id,chunkExternalId:r.chunk_external_id,provisionRef:r.provision_ref,content:r.content,chunkSha256:r.content_sha256,chunkMetadata:JSON.parse(r.chunk_metadata),score:0,excerptOnly:true}
}
function vectors(d:DatabaseSync,cp:Corpus){
 let v=index.get(cp)
 if(!v){
  v=[]
  for(const r of d.prepare("SELECT e.chunk_id,e.vector FROM public_chunk_embeddings e JOIN public_corpus_chunks c ON c.id=e.chunk_id JOIN public_corpus_documents p ON p.id=c.document_id WHERE p.corpus=? AND e.model_version=? AND e.content_sha256=c.content_sha256 AND e.dim=1024").iterate(cp,EMBED_MODEL) as Iterable<Row>){
   const b=r.vector as Uint8Array;v.push({id:r.chunk_id,v:new Float32Array(b.slice().buffer)})
  }
  index.set(cp,v)
 }
 return v
}
// Legal validity on the current date in Viet Nam. Repealed or expired provisions never reach search results or the model.
export function validity(x:{effectiveStatus:string;chunkMetadata:any},documentStatus:string,today=new Date(Date.now()+7*3600e3).toISOString().slice(0,10)):'expired'|'future'|'usable'{
 const m=x.chunkMetadata||{}
 if(x.effectiveStatus==='superseded'||m.effectiveUntil&&m.effectiveUntil<=today||/^(EXPIRED|REPEALED|REPLACED|HISTORICAL)/.test(documentStatus))return 'expired'
 return m.effectiveFrom&&m.effectiveFrom>today?'future':'usable'
}
export async function hybridSearch(c:Ctx,cp:Corpus,q:string,limit:number){
 const d=c.db,a=recheck(c);permitCorpus(a,cp)
 const docStatus=d.prepare('SELECT effective_status AS s FROM public_corpus_documents WHERE id=?')
 const usable=(x:Ranked)=>cp!=='legal'||validity(x,String((docStatus.get(x.id) as Row|undefined)?.s||''))!=='expired'
 const lex=searchPublic(d,a,cp,q,Math.max(limit,40)+(cp==='legal'?80:0));lex.items=lex.items.filter(usable).slice(0,Math.max(limit,40))
 const plain=()=>({items:lex.items.slice(0,limit) as Ranked[],matchMode:lex.matchMode,method:'fts5-bm25',embeddingStatus:runtimeConfig?'incomplete-or-unavailable':'disconnected',rerankerStatus:'not-run',reranked:0})
 if(!denseReady(d,cp)||!normalize(q).match(/[\p{L}\p{N}]/u))return plain()
 let vec:Float32Array
 try{vec=(await embed([q]))[0]}catch{if(cloudEnv.DB_BACKEND==='postgres')permitCorpus(recheck(c),cp);return plain()}
 permitCorpus(recheck(c),cp)
 let dense:{id:string;score:number}[]
 if(cloudEnv.DB_BACKEND==='postgres'){
  if(!pgVectors)return plain()
  let hits:VectorHit[]
  try{hits=await pgVectors.searchVectors(cp,vec,Math.max(limit,40))}catch{permitCorpus(recheck(c),cp);return plain()}
  permitCorpus(recheck(c),cp)
  const current=d.prepare('SELECT 1 FROM public_chunk_embeddings e JOIN public_corpus_chunks c ON c.id=e.chunk_id JOIN public_corpus_documents p ON p.id=c.document_id WHERE c.id=? AND c.content_sha256=? AND p.corpus=? AND e.model_version=? AND e.content_sha256=c.content_sha256')
  dense=hits.filter(x=>current.get(x.id,x.contentSha256,cp,EMBED_MODEL))
 }else{
  dense=vectors(d,cp).map(x=>{let s=0;for(let i=0;i<DIM;i++)s+=vec[i]*x.v[i];return {id:x.id,score:s}})
  dense.sort((x,y)=>y.score-x.score||x.id.localeCompare(y.id))
 }
 const cand=new Map<string,{item:Ranked;rrf:number}>()
 const get=(id:string,item?:Ranked)=>{let v=cand.get(id);if(!v){const x=item||loadChunk(d,cp,id);if(!x||!usable(x))return null;v={item:x,rrf:0};cand.set(id,v)}return v}
 lex.items.forEach((x,i)=>{const v=get(x.chunkId,x);if(v)v.rrf+=1/(60+i+1)})
 dense.slice(0,Math.max(limit,40)).forEach((x,i)=>{const v=get(x.id);if(v){v.rrf+=1/(60+i+1);v.item.denseScore=x.score}})
 const items=[...cand.values()].sort((x,y)=>y.rrf-x.rrf||x.item.chunkId.localeCompare(y.item.chunkId)).map(x=>({...x.item,rrfScore:x.rrf,rankMethod:'rrf'})) as Ranked[]
 const exact=q.trim().toUpperCase()
 if(/^CVE-\d{4}-\d{4,}$/.test(exact))items.sort((x,y)=>Number(y.externalId.toUpperCase()===exact)-Number(x.externalId.toUpperCase()===exact))
 return {items:items.slice(0,limit),matchMode:'hybrid',method:'hybrid-fts5-bge-m3-rrf',embeddingStatus:'workers-ai-bge-m3',rerankerStatus:'not-run',reranked:0}
}
