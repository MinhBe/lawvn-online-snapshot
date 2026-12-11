import type {DatabaseSync} from 'node:sqlite'
import {publicCounts} from './public-corpus.ts'
import {mlStatus,denseReady,runtimeConfig} from './runtime-ml.ts'
import {modelStatus} from './runtime-model.ts'
import {connectorStatus} from './runtime-connectors.ts'
import {HttpError,reply,requireActor,requireRole,type Ctx,type Reply} from './contracts.ts'
export type ModelRequest={requestId:string;task:'triage'|'reasoning';messages:ReadonlyArray<{role:'system'|'user'|'assistant';content:string}>;timeoutMs:number;schema?:unknown}
export type ModelReceipt={provider:string;requestedModel:string;reportedModel:string|null;inputTokens:number|null;outputTokens:number|null;cacheTokens:number|null;latencyMs:number;cost:null|{amount:number;currency:string;priceSource:string};providerReceiptId:string|null}
export interface ModelGateway {invoke(request:ModelRequest,signal:AbortSignal):Promise<{output:unknown;receipt:ModelReceipt}>}
export interface AutomationConnector {deliver(event:{id:string;tenantId:string;eventType:string;objectId:string;createdAt:string},signal:AbortSignal):Promise<{executionId:string;status:string;finishedAt:string}>}
export interface SocReadConnector {listAlerts(scope:{tenantId:string;cursor?:string},signal:AbortSignal):Promise<{items:unknown[];cursor?:string}>}
// Explicitly no configured adapters. An interface is not a connected service.
export function migrateIntegration(db:DatabaseSync){
 db.exec("CREATE TABLE IF NOT EXISTS model_attempts(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,request_id TEXT NOT NULL,provider TEXT NOT NULL,requested_model TEXT NOT NULL,reported_model TEXT,input_tokens INTEGER,output_tokens INTEGER,cache_tokens INTEGER,latency_ms REAL NOT NULL,cost_amount REAL,currency TEXT,price_source TEXT,provider_receipt_id TEXT,status TEXT NOT NULL,created_at TEXT NOT NULL); CREATE TABLE IF NOT EXISTS soc_alerts(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,source TEXT NOT NULL,external_id TEXT NOT NULL,correlation_id TEXT NOT NULL,observed_at TEXT NOT NULL,received_at TEXT NOT NULL,evidence_ref TEXT,UNIQUE(tenant_id,source,external_id)); CREATE TABLE IF NOT EXISTS automation_receipts(id TEXT PRIMARY KEY,event_id TEXT NOT NULL REFERENCES outbox(id),execution_id TEXT NOT NULL,status TEXT NOT NULL,finished_at TEXT NOT NULL,UNIQUE(event_id,execution_id));")
}
const disconnected=(name:string)=>reply(503,{status:'disconnected',detail:name+' has no configured authorized connector'})
export async function handleIntegration(c:Ctx):Promise<Reply|null>{
 const p=c.path,m=c.method,a=requireActor(c)
 if(p==='/api/v2/integrations/status'&&m==='GET'){
  const connectors=connectorStatus(c.db),model=await modelStatus(c.db)
  const all={database:{status:'connected',engine:'SQLite',scope:'local-only'},cloudDatabase:{status:'disconnected'},model,legal:{status:publicCounts(c.db,'legal').chunks?'connected':'empty',localSearch:denseReady(c.db,'legal')?'hybrid-fts5-e5-bge':'fts5-bm25',...mlStatus(c.db,'legal'),...publicCounts(c.db,'legal')},security:{status:publicCounts(c.db,'security').chunks?'connected':'empty',localSearch:denseReady(c.db,'security')?'hybrid-fts5-e5-bge':'fts5-bm25',...mlStatus(c.db,'security'),...publicCounts(c.db,'security')},forms:{status:connectors.forms},soc:{status:connectors.soc},audit:{status:connectors.audit},n8n:{status:connectors.n8n},collector:{status:connectors.collector},agentRuntime:{status:connectors.agentRuntime}}
  const allowed=a.role==='customer'||a.role==='lawyer'?['database','cloudDatabase','model','legal','forms','agentRuntime']:a.role==='soc'?['database','cloudDatabase','model','security','soc','n8n','collector','agentRuntime']:a.role==='audit'?['database','cloudDatabase','model','audit','agentRuntime']:Object.keys(all)
  return reply(200,{items:Object.entries(all).filter(([k])=>allowed.includes(k)).map(([name,v])=>({name,...v}))})
 }
 if(p==='/api/v2/models/status'&&m==='GET')return reply(200,await modelStatus(c.db))
 if(p==='/api/v2/telemetry'&&m==='GET'){
  requireRole(c,'admin','dev')
  const t=c.db.prepare("SELECT count(*) AS attempts,sum(input_tokens) AS inputTokens,sum(output_tokens) AS outputTokens,sum(cache_tokens) AS cacheTokens,avg(CASE WHEN status='success' THEN latency_ms END) AS latencyMs,count(CASE WHEN status='success' THEN 1 END) AS successes,count(input_tokens) AS measuredInput,count(output_tokens) AS measuredOutput FROM model_attempts WHERE tenant_id=?").get(a.tenantId)
  return reply(200,{...t,providerStatus:(await modelStatus(c.db)).status,cost:null,note:'Aggregate measured receipts only; null indicates unavailable measurements'})
 }
 if(p==='/api/v2/automation/outbox'&&m==='GET'){
  requireRole(c,'admin');return reply(200,{connectorStatus:connectorStatus(c.db).n8n,items:c.db.prepare('SELECT id,event_type AS eventType,object_id AS objectId,created_at AS createdAt,delivery_status AS deliveryStatus FROM outbox WHERE tenant_id=? ORDER BY created_at DESC LIMIT 1000').all(a.tenantId)})
 }
 if(p==='/api/v2/admin/audit'&&m==='GET'){requireRole(c,'admin');return reply(200,{items:c.db.prepare('SELECT id,actor_id AS actorId,object_id AS objectId,event AS eventType,created_at AS createdAt FROM auth_audit WHERE tenant_id=? ORDER BY created_at DESC LIMIT 500').all(a.tenantId)})}
 if(/^\/api\/(?:v2\/soc\/|v1\/soc\/|v2\/siem(?:\/|$)|v2\/soar(?:\/|$)|siem(?:\/|$)|soar(?:\/|$))/.test(p)){
  requireRole(c,'soc')
  if(p==='/api/v2/soc/alerts'&&m==='GET')return reply(200,{connectorStatus:connectorStatus(c.db).soc,items:c.db.prepare('SELECT id,source,external_id AS externalId,correlation_id AS correlationId,observed_at AS observedAt,received_at AS receivedAt,evidence_ref AS evidenceRef FROM soc_alerts WHERE tenant_id=? ORDER BY received_at DESC LIMIT 500').all(a.tenantId)})
  return disconnected('SOC/SIEM/SOAR runtime')
 }
 if(p.startsWith('/api/security/')){requireRole(c,'soc','dev');return disconnected('Security retrieval connector')}
 if(p==='/api/chat'||p.startsWith('/api/legal/')||p.startsWith('/api/forms/')){
  requireRole(c,'customer','lawyer','dev');return disconnected(p==='/api/chat'?'Model Gateway':p.startsWith('/api/legal/')?'Legal RAG':'Forms')
 }
 if(/^\/api\/v2\/(?:execution-receipts|model-attempts|automation\/receipts|token-usage|metrics\/write)(?:\/|$)/.test(p))throw new HttpError(403,'Only trusted runtime adapters may record receipts')
 return null
}
