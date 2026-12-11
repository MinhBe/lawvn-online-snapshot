// Server-side client for the existing private Cloudflare InfrastructureRead binding.
// This is transport validation, NOT authentication or authorization. Do not bundle in a browser.
export type Provider="cisa-kev"|"nvd"|"msrc";
export type Binding={fetch(request:Request):Promise<Response>};
type JsonObject=Record<string,unknown>;
type Source={provider:Provider;status:string;record_count:number|null;last_success:string|null;last_attempt:string|null;last_error:string|null;snapshot_sha256:string|null;provenance:{url:string;sha256:string}[];checkpoint:string|null;verification:"verified_fresh"|"stale_or_failed"|"unverified"};
type CTIRecord={source_id:string;provider:Provider;modified_at:string|null;content_sha256:string;observed_at:string;data:Record<string,string|null>;source_trust:"untrusted_public_source_metadata"};
export type Result<T>={kind:"ok"|"not_ready";http:200|503;value:T;correlation_id:string}|{kind:"unavailable"|"rejected";http:number|null;code:string;retryable:boolean;correlation_id:string};
const ORIGIN="https://lawvn-internal.invalid", LIMIT=256*1024;
const providers:Provider[]=["cisa-kev","nvd","msrc"];
const isObj=(x:unknown):x is JsonObject=>typeof x==="object"&&x!==null&&!Array.isArray(x);
const isString=(x:unknown,max=256):x is string=>typeof x==="string"&&x.length<=max;
const hash=(x:unknown):x is string=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x);
const date=(x:unknown):x is string=>isString(x,40)&&Number.isFinite(Date.parse(x));
const nullable=(x:unknown,check:(v:unknown)=>boolean)=>x===null||check(x);
function provider(x:unknown):x is Provider{return providers.includes(x as Provider);}
function provenance(p:Provider,v:unknown):boolean{
 if(!isObj(v)||!isString(v.url,1024)||!hash(v.sha256))return false;
 try{const u=new URL(v.url);if(u.protocol!=="https:"||u.username||u.password||u.hash)return false;
  if(p==="cisa-kev")return u.origin==="https://raw.githubusercontent.com"&&u.pathname==="/cisagov/kev-data/develop/known_exploited_vulnerabilities.json"&&!u.search;
  if(p==="msrc")return u.origin==="https://api.msrc.microsoft.com"&&u.pathname==="/cvrf/v3.0/updates"&&!u.search;
  const keys=["lastModStartDate","lastModEndDate","startIndex","resultsPerPage"];
  return u.origin==="https://services.nvd.nist.gov"&&u.pathname==="/rest/json/cves/2.0"&&[...u.searchParams.keys()].length===4&&keys.every(k=>u.searchParams.getAll(k).length===1);
 }catch{return false;}
}
function source(x:unknown):x is Source{
 if(!isObj(x)||!provider(x.provider)||!isString(x.status)||!nullable(x.record_count,v=>Number.isSafeInteger(v)&&Number(v)>=0)||!nullable(x.last_success,date)||!nullable(x.last_attempt,date)||!nullable(x.last_error,v=>isString(v,256))||!nullable(x.snapshot_sha256,hash)||!nullable(x.checkpoint,date)||!Array.isArray(x.provenance)||x.provenance.length>8||!x.provenance.every(v=>provenance(x.provider as Provider,v)))return false;
 if(!["verified_fresh","stale_or_failed","unverified"].includes(String(x.verification)))return false;
 return x.verification!=="verified_fresh"||(x.status==="public_source_validated"&&date(x.last_success)&&hash(x.snapshot_sha256)&&x.provenance.length>0&&typeof x.record_count==="number");
}
function sources(x:unknown):x is Source[]{return Array.isArray(x)&&x.length===3&&x.every(source)&&new Set(x.map(v=>v.provider)).size===3;}
function record(x:unknown,p:Provider):x is CTIRecord{
 if(!isObj(x)||x.provider!==p||!isString(x.source_id,128)||!x.source_id||!nullable(x.modified_at,date)||!hash(x.content_sha256)||!date(x.observed_at)||x.source_trust!=="untrusted_public_source_metadata"||!isObj(x.data))return false;
 const allowed=p==="cisa-kev"?["vendor","product","date_added","due_date","known_ransomware"]:p==="nvd"?["published","status"]:["published","title","severity"];
 return Object.entries(x.data).every(([k,v])=>allowed.includes(k)&&nullable(v,q=>isString(q,2048)));
}
async function readBounded(r:Response):Promise<unknown>{
 if(!(r.headers.get("content-type")??"").toLowerCase().startsWith("application/json"))throw Error("content-type");
 const length=r.headers.get("content-length");if(length&&Number(length)>LIMIT)throw Error("response-limit");
 if(!r.body)throw Error("empty-response");
 const reader=r.body.getReader();let n=0;const chunks:Uint8Array[]=[];
 try{while(true){const a=await reader.read();if(a.done)break;n+=a.value.byteLength;if(n>LIMIT){await reader.cancel();throw Error("response-limit");}chunks.push(a.value);}}
 finally{reader.releaseLock();}
 const bytes=new Uint8Array(n);let off=0;for(const c of chunks){bytes.set(c,off);off+=c.length;}return JSON.parse(new TextDecoder("utf-8",{fatal:true}).decode(bytes));
}
export class InfrastructureClient{
 private readonly binding:Binding; private readonly timeoutMs:number; constructor(binding:Binding,timeoutMs=4000){this.binding=binding;this.timeoutMs=timeoutMs;if(!binding||typeof binding.fetch!=="function"||!Number.isSafeInteger(timeoutMs)||timeoutMs<100||timeoutMs>10000)throw Error("invalid binding configuration");}
 private async get<T>(path:string,validate:(x:unknown,status:number)=>x is T):Promise<Result<T>>{
  const id=crypto.randomUUID(),controller=new AbortController();let timer:ReturnType<typeof setTimeout>|undefined;
  const unavailable=(code:string,http:number|null=null):Result<T>=>({kind:"unavailable",http,code,retryable:true,correlation_id:id});
  try{
   const work=async():Promise<Result<T>>=>{
    const r=await this.binding.fetch(new Request(ORIGIN+path,{method:"GET",headers:{"X-Correlation-ID":id},signal:controller.signal,redirect:"manual"}));
    if(r.headers.get("X-Correlation-ID")!==id||r.headers.get("Cache-Control")!=="no-store")return unavailable("INVALID_RESPONSE_HEADERS",r.status);
    if(r.status>=300&&r.status<400)return unavailable("REDIRECT_REJECTED",r.status);
    const body=await readBounded(r);
    if(isObj(body)&&isObj(body.error)){
     const e=body.error;if(!isString(e.code,80)||!/^[A-Z0-9_]+$/.test(e.code)||typeof e.retryable!=="boolean"||body.correlation_id!==id||r.status<400)return unavailable("INVALID_ERROR_ENVELOPE",r.status);
     return {kind:r.status>=500?"unavailable":"rejected",http:r.status,code:e.code,retryable:e.retryable,correlation_id:id};
    }
    if((r.status!==200&&r.status!==503)||!validate(body,r.status))return unavailable("INVALID_RESPONSE_SCHEMA",r.status);
    if(isObj(body)&&"correlation_id" in body&&body.correlation_id!==id)return unavailable("INVALID_BODY_CORRELATION",r.status);
    return {kind:r.status===200?"ok":"not_ready",http:r.status,value:body,correlation_id:id};
   };
   const deadline=new Promise<Result<T>>(resolve=>{timer=setTimeout(()=>{controller.abort();resolve(unavailable("DEPENDENCY_TIMEOUT"));},this.timeoutMs);});
   return await Promise.race([work(),deadline]);
  }catch{return unavailable("DEPENDENCY_UNAVAILABLE");}
  finally{if(timer)clearTimeout(timer);}
 }
 live(){return this.get("/v1/health/live",(x,s):x is {status:"live";contract:"lawvn-infra-v1";database:"D1";scope:"edge_only"}=>s===200&&isObj(x)&&x.status==="live"&&x.contract==="lawvn-infra-v1"&&x.database==="D1"&&x.scope==="edge_only");}
 readiness(){return this.get("/v1/health/ready",(x,s):x is {status:"partial";ready:false;components:JsonObject;correlation_id:string}=>s===503&&isObj(x)&&x.status==="partial"&&x.ready===false&&isObj(x.components)&&x.components.edge_database==="online"&&sources(x.components.intelligence)&&isString(x.correlation_id,128));}
 intelligenceSources(){return this.get("/v1/intelligence/sources",(x,s):x is {status:string;items:Source[];correlation_id:string}=>isObj(x)&&sources(x.items)&&isString(x.correlation_id,128)&&(s===200?x.status==="ready"||x.status==="partial":x.status==="unavailable"));}
 intelligenceRecords(p:Provider,limit=25,after=""){
  if(!provider(p)||!Number.isSafeInteger(limit)||limit<1||limit>100||!(/^[A-Za-z0-9_.:-]{0,128}$/.test(after)))throw Error("invalid query");
  const q=new URLSearchParams({provider:p,limit:String(limit)});if(after)q.set("after",after);
  return this.get("/v1/intelligence/records?"+q.toString(),(x,s):x is {status:"verified_source";items:CTIRecord[];next_cursor:string|null;source_snapshot_sha256:string;correlation_id:string}=>s===200&&isObj(x)&&x.status==="verified_source"&&Array.isArray(x.items)&&x.items.length<=limit&&x.items.every(a=>record(a,p))&&nullable(x.next_cursor,v=>isString(v,128))&&hash(x.source_snapshot_sha256)&&isString(x.correlation_id,128));
 }
 policy(){return this.get("/v1/policy/status",(x,s):x is {status:string;observed_at:string|null;revision:string|null;scope:"health_probe_only_not_Product_authorization";verified:boolean}=>isObj(x)&&x.scope==="health_probe_only_not_Product_authorization"&&nullable(x.observed_at,date)&&nullable(x.revision,v=>isString(v,128))&&(s===200?x.verified===true&&x.status==="default_deny_verified":x.verified===false&&x.status==="unverified_or_stale"));}
 soc(){return this.get("/v1/soc/status",(x,s):x is {status:"canonical_gateway_disconnected";native_smoke_evidence_count:number;verified_live_ingestion:false;scope:"historical_smoke_not_authoritative_CASE"}=>s===503&&isObj(x)&&x.status==="canonical_gateway_disconnected"&&Number.isSafeInteger(x.native_smoke_evidence_count)&&Number(x.native_smoke_evidence_count)>=0&&x.verified_live_ingestion===false&&x.scope==="historical_smoke_not_authoritative_CASE");}
}
// Blocked services deliberately do not expose callable client methods until Product IAM
// and the upstream runtime are verified. See contracts/API_CONTRACTS.json for their interfaces.
