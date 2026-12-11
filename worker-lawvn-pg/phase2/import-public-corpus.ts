import fs from 'node:fs'
import path from 'node:path'
import {pathToFileURL} from 'node:url'
import type {DatabaseSync} from 'node:sqlite'
import {openDatabase} from './server.ts'
import {importCorpus,sha,type PublicDoc,type PublicChunk} from './public-corpus.ts'
type R=Record<string,any>
const read=(p:string,max=32*1024*1024)=>{if(fs.statSync(p).size>max)throw Error('Source exceeds import size limit');return fs.readFileSync(p)}
const lines=(b:Buffer)=>b.toString('utf8').split(/\r?\n/).filter(l=>l.trim()).map(l=>({row:JSON.parse(l) as R,hash:sha(l)}))
function url(v:unknown){try{const u=new URL(String(v));return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}}
const text=(v:unknown,f='')=>typeof v==='string'&&v.trim()?v:f
export function loadReferenceCorpus(db:DatabaseSync,docFile:string,chunkFile:string,kevFile:string){
 const docBytes=read(docFile),chunkBytes=read(chunkFile),kevBytes=read(kevFile)
 const rawDocs=lines(docBytes),rawChunks=lines(chunkBytes),kev=JSON.parse(kevBytes.toString('utf8'))
 const titles=new Map(rawChunks.map(({row})=>[row.doc_id,text(row.doc_title)]))
 const docs:PublicDoc[]=rawDocs.map(({row:x,hash})=>{
  const r=x.record||{},id=text(x.document_id)
  const refs=(Array.isArray(r.source_references)?r.source_references:[]).map((y:R)=>({sourceId:y.source_id,sourceLocator:y.source_locator,url:url(y.source_url)})).filter((y:R)=>y.url)
  const observations=(Array.isArray(x.v7_source_observations)?x.v7_source_observations:[]).map((y:R)=>({url:url(y.source_url),sha256:y.sha256,textSha256:y.text_sha256,observedAt:y.observed_at,status:y.status})).filter((y:R)=>y.url)
  return {externalId:id,title:text(r.document_title,titles.get(id)||text(r.document_number,id)),url:refs[0]?.url||observations[0]?.url||'',metadata:{documentNumber:r.document_number,canonicalDocumentId:r.document_id,documentType:r.document_type,issuedDate:r.issued_date,issuingAuthority:r.issuing_authority,originalVerificationStatus:r.verification_status,originalQualityStatus:r.quality_status,sourceReferences:refs,observations,sourceRowSha256:hash,sourceKind:'existing-lawvn-corpus',legalAccuracyNotCertified:true,originalRecordId:r.record_id},quality:text(r.quality_status,'UNREVIEWED'),effective:text(r.legal_status,'UNKNOWN'),recordHash:hash}
 })
 const chunks:PublicChunk[]=rawChunks.map(({row:x,hash})=>({externalId:text(x.chunk_id),docExternalId:text(x.doc_id),ref:text(x.provision_ref),content:text(x.text),quality:text(x.quality_status,'UNREVIEWED'),effective:text(x.effective_status,'unknown'),metadata:{sourceRowSha256:hash,effectiveFrom:x.effective_from,effectiveUntil:x.effective_until,observedCurrentOn:x.observed_current_on,supersededBy:x.superseded_by,sources:x.sources}}))
 if(!Array.isArray(kev.vulnerabilities)||kev.count!==kev.vulnerabilities.length||!kev.catalogVersion)throw Error('Invalid CISA KEV source')
 const secDocs:PublicDoc[]=[],secChunks:PublicChunk[]=[]
 for(const x of kev.vulnerabilities){
  const id=text(x.cveID);if(!/^CVE-\d{4}-\d{4,}$/.test(id))throw Error('Invalid CVE identity')
  const title=id+' — '+text(x.vulnerabilityName)
  const hash=sha(JSON.stringify(x))
  const src='https://www.cisa.gov/known-exploited-vulnerabilities-catalog'
  const metadata={catalogVersion:kev.catalogVersion,cveId:id,vendorProject:x.vendorProject,product:x.product,dateAdded:x.dateAdded,dueDate:x.dueDate,knownRansomwareCampaignUse:x.knownRansomwareCampaignUse,sourceKind:'CISA-KEV',sourceRecordSha256:hash}
  secDocs.push({externalId:id,title,url:src,metadata,quality:'CISA_KEV_SOURCE',effective:'catalog-listed',recordHash:hash})
  secChunks.push({externalId:id,docExternalId:id,ref:id,content:[id,x.vendorProject,x.product,x.vulnerabilityName,x.shortDescription,x.requiredAction].filter(v=>typeof v==='string').join('\n'),metadata:{sourceRecordSha256:hash},quality:'CISA_KEV_SOURCE',effective:'catalog-listed'})
 }
 return {legal:importCorpus(db,'legal','LAWVN V7 existing source-derived corpus',sha(docBytes),sha(chunkBytes),docs,chunks),security:importCorpus(db,'security','CISA KEV '+kev.catalogVersion,sha(kevBytes),sha(kevBytes),secDocs,secChunks)}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
 const [dbPath,doc,chunk,kev]=process.argv.slice(2)
 if(!dbPath||!doc||!chunk||!kev)throw Error('Usage: node phase2/import-public-corpus.ts DB CANONICAL_DOCUMENTS.jsonl chunks.jsonl KEV.json')
 if(!fs.existsSync(dbPath))throw Error('Existing operational or test DB required; no implicit creation')
 const db=openDatabase(dbPath)
 try{console.log(JSON.stringify(loadReferenceCorpus(db,doc,chunk,kev),null,2));console.log('INTEGRITY',db.prepare('PRAGMA quick_check').get())}finally{db.close()}
}
