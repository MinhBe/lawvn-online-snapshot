import type {DatabaseSync} from 'node:sqlite'
import {createHash} from 'node:crypto'
import {HttpError,now,tx,type Actor} from './contracts.ts'
type Row=Record<string,any>
export type Corpus='legal'|'security'
export function normalize(s:string):string{return s.normalize('NFD').replace(/\p{M}/gu,'').replace(/[đĐ]/g,'d').toLowerCase()}
export function sha(s:string|Buffer):string{return createHash('sha256').update(s).digest('hex')}
export function migratePublicCorpus(d:DatabaseSync){
 d.exec("CREATE TABLE public_corpus_imports(id TEXT PRIMARY KEY,corpus TEXT NOT NULL CHECK(corpus IN('legal','security')),source_name TEXT NOT NULL,source_sha256 TEXT NOT NULL,chunk_source_sha256 TEXT NOT NULL,imported_at TEXT NOT NULL,document_count INTEGER NOT NULL,chunk_count INTEGER NOT NULL,UNIQUE(corpus,source_sha256,chunk_source_sha256)); CREATE TABLE public_corpus_documents(id TEXT PRIMARY KEY,corpus TEXT NOT NULL CHECK(corpus IN('legal','security')),external_id TEXT NOT NULL,title TEXT NOT NULL,source_url TEXT NOT NULL,metadata_json TEXT NOT NULL,quality_status TEXT NOT NULL,effective_status TEXT NOT NULL,source_record_sha256 TEXT NOT NULL,import_id TEXT NOT NULL REFERENCES public_corpus_imports(id),UNIQUE(corpus,external_id)); CREATE TABLE public_corpus_chunks(id TEXT PRIMARY KEY,document_id TEXT NOT NULL REFERENCES public_corpus_documents(id),external_id TEXT NOT NULL,ordinal INTEGER NOT NULL,provision_ref TEXT NOT NULL,content TEXT NOT NULL,content_sha256 TEXT NOT NULL,metadata_json TEXT NOT NULL,effective_status TEXT NOT NULL,quality_status TEXT NOT NULL,UNIQUE(document_id,external_id)); CREATE INDEX public_doc_scope ON public_corpus_documents(corpus,id); CREATE INDEX public_chunk_doc ON public_corpus_chunks(document_id,ordinal); CREATE VIRTUAL TABLE public_legal_fts USING fts5(chunk_id UNINDEXED,title,content,reference,tokenize='unicode61 remove_diacritics 2'); CREATE VIRTUAL TABLE public_security_fts USING fts5(chunk_id UNINDEXED,title,content,reference,tokenize='unicode61 remove_diacritics 2');")
}
export function permitCorpus(a:Actor,cp:Corpus){if(a.role==='dev'||cp==='legal'&&['customer','lawyer'].includes(a.role)||cp==='security'&&a.role==='soc')return;throw new HttpError(403,'Corpus access not granted')}
const tbl=(cp:Corpus)=>cp==='legal'?'public_legal_fts':'public_security_fts'
function docView(r:Row){return {id:r.id,corpus:r.corpus,title:r.title,sourceUrl:r.source_url,classification:'public-reference',verificationStatus:r.quality_status,effectiveStatus:r.effective_status,sha256:r.source_record_sha256,metadata:JSON.parse(r.metadata_json),sourceType:'imported-public-reference',externalId:r.external_id}}
export function publicCounts(d:DatabaseSync,cp:Corpus){const r=d.prepare("SELECT count(*) AS documents,(SELECT count(*) FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE p.corpus=?) AS chunks FROM public_corpus_documents WHERE corpus=?").get(cp,cp) as Row;return {documents:Number(r.documents),chunks:Number(r.chunks)}}
export function listPublicDocs(d:DatabaseSync,a:Actor,cp:Corpus,offset=0,limit=50){permitCorpus(a,cp);const rows=d.prepare("SELECT * FROM public_corpus_documents WHERE corpus=? ORDER BY title COLLATE NOCASE,id LIMIT ? OFFSET ?").all(cp,limit,offset) as Row[];return {items:rows.map(docView),...publicCounts(d,cp),offset,limit}}
export function getPublicDoc(d:DatabaseSync,a:Actor,id:string,offset=0,limit=30){const r=d.prepare('SELECT * FROM public_corpus_documents WHERE id=?').get(id) as Row|undefined;if(!r)throw new HttpError(404,'Reference not found');try{permitCorpus(a,r.corpus)}catch{throw new HttpError(404,'Reference not found')};const chunks=d.prepare('SELECT id,external_id,ordinal,provision_ref,content,content_sha256,metadata_json,effective_status,quality_status FROM public_corpus_chunks WHERE document_id=? ORDER BY ordinal,id LIMIT ? OFFSET ?').all(id,limit,offset) as Row[];return {...docView(r),items:chunks.map(c=>({id:c.id,externalId:c.external_id,ordinal:c.ordinal,provisionRef:c.provision_ref,content:c.content,sha256:c.content_sha256,metadata:JSON.parse(c.metadata_json),effectiveStatus:c.effective_status,verificationStatus:c.quality_status})),offset,limit,totalChunks:Number((d.prepare('SELECT count(*) AS n FROM public_corpus_chunks WHERE document_id=?').get(id) as Row).n)}}
export function getReferenceChunk(d:DatabaseSync,a:Actor,id:string){
 const r=d.prepare('SELECT c.document_id,c.ordinal,p.corpus FROM public_corpus_chunks c JOIN public_corpus_documents p ON p.id=c.document_id WHERE c.id=?').get(id) as Row|undefined
 if(!r)throw new HttpError(404,'Reference not found')
 try{permitCorpus(a,r.corpus)}catch{throw new HttpError(404,'Reference not found')}
 const v=getPublicDoc(d,a,r.document_id,r.ordinal-1,1)
 if(v.items[0]?.id!==id)throw new HttpError(409,'Reference ordinal mismatch')
 return v
}
export function searchPublic(d:DatabaseSync,a:Actor,cp:Corpus,q:string,limit=20){
 permitCorpus(a,cp)
 const terms=[...new Set(normalize(q).match(/[\p{L}\p{N}]+/gu)||[])].slice(0,20)
 if(!terms.length)return {items:[],matchMode:'empty'}
 const f=tbl(cp),sql="SELECT c.id AS chunk_id,c.external_id AS chunk_external_id,c.provision_ref,c.content,c.content_sha256,c.metadata_json AS chunk_metadata,c.effective_status AS chunk_effective,c.quality_status AS chunk_quality,p.*,bm25("+f+",0,3,1,4) AS score FROM "+f+" JOIN public_corpus_chunks c ON c.id="+f+".chunk_id JOIN public_corpus_documents p ON p.id=c.document_id WHERE "+f+" MATCH ? AND p.corpus=? ORDER BY score,c.id LIMIT ?"
 const quoted=terms.map(t=>'"'+t+'"')
 let rows=d.prepare(sql).all(quoted.join(' AND '),cp,limit) as Row[],matchMode='all-terms'
 if(!rows.length&&quoted.length>1){rows=d.prepare(sql).all(quoted.join(' OR '),cp,limit) as Row[];matchMode='any-term-fallback'}
 return {matchMode,items:rows.map(r=>({...docView(r),chunkId:r.chunk_id,chunkExternalId:r.chunk_external_id,provisionRef:r.provision_ref,content:r.content,chunkSha256:r.content_sha256,chunkMetadata:JSON.parse(r.chunk_metadata),effectiveStatus:r.chunk_effective,verificationStatus:r.chunk_quality,score:r.score,excerptOnly:true}))}
}
export type PublicDoc={externalId:string;title:string;url:string;metadata:unknown;quality:string;effective:string;recordHash:string}
export type PublicChunk={externalId:string;docExternalId:string;ref:string;content:string;metadata:unknown;quality:string;effective:string}
export function importCorpus(d:DatabaseSync,cp:Corpus,sourceName:string,sourceHash:string,chunkHash:string,docs:PublicDoc[],chunks:PublicChunk[]){
 const importId=sha(cp+':'+sourceHash+':'+chunkHash)
 const old=d.prepare('SELECT document_count,chunk_count FROM public_corpus_imports WHERE id=?').get(importId) as Row|undefined
 if(old)return {id:importId,documents:old.document_count,chunks:old.chunk_count,alreadyImported:true}
 if(publicCounts(d,cp).documents)throw Error('Corpus already installed; use reviewed version migration instead of overwrite')
 const ids=new Map<string,string>();for(const x of docs){if(!x.externalId||ids.has(x.externalId)||!x.title)throw Error('Invalid document identity');ids.set(x.externalId,'ref-'+sha(cp+':'+x.externalId))}
 const unique=new Set<string>();for(const x of chunks){if(!ids.has(x.docExternalId)||!x.content.trim()||!x.externalId||unique.has(x.externalId))throw Error('Invalid or duplicate chunk');unique.add(x.externalId)}
 return tx(d,()=>{
  d.prepare('INSERT INTO public_corpus_imports VALUES(?,?,?,?,?,?,?,?)').run(importId,cp,sourceName,sourceHash,chunkHash,now(),docs.length,chunks.length)
  const insDoc=d.prepare('INSERT INTO public_corpus_documents VALUES(?,?,?,?,?,?,?,?,?,?)'),insChunk=d.prepare('INSERT INTO public_corpus_chunks VALUES(?,?,?,?,?,?,?,?,?,?)'),insFts=d.prepare('INSERT INTO '+tbl(cp)+'(chunk_id,title,content,reference) VALUES(?,?,?,?)')
  const titles=new Map(docs.map(x=>[x.externalId,x.title])),ord=new Map<string,number>()
  for(const x of docs)insDoc.run(ids.get(x.externalId)!,cp,x.externalId,x.title,x.url,JSON.stringify(x.metadata),x.quality,x.effective,x.recordHash,importId)
  for(const x of chunks){const docId=ids.get(x.docExternalId)!,id='chunk-'+sha(cp+':'+x.externalId),n=(ord.get(docId)||0)+1;ord.set(docId,n);insChunk.run(id,docId,x.externalId,n,x.ref,x.content,sha(x.content),JSON.stringify(x.metadata),x.effective,x.quality);insFts.run(id,normalize(titles.get(x.docExternalId)!),normalize(x.content),normalize(x.ref+' '+x.docExternalId))}
  return {id:importId,documents:docs.length,chunks:chunks.length,alreadyImported:false}
 })
}
