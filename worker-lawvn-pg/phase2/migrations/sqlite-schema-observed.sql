-- Observed SQLite schema; local candidate only
CREATE INDEX cases_scope ON cases(tenant_id,week,status,handler_id);

CREATE INDEX documents_scope ON documents(tenant_id,corpus,classification);

CREATE INDEX messages_conversation ON messages(conversation_id,created_at);

CREATE INDEX notification_scope ON notifications(tenant_id,recipient_id,required_role,read_at,created_at);

CREATE INDEX private_attachment_owner ON private_attachments(tenant_id,owner_id,created_at);

CREATE INDEX sessions_user ON sessions(user_id);

CREATE INDEX task_scope ON tasks(tenant_id,status,recipient_role,recipient_id);

CREATE TABLE agent_allocations(tenant_id TEXT NOT NULL REFERENCES tenants(id),user_id TEXT NOT NULL REFERENCES users(id),worker_limit INTEGER NOT NULL,budget_minor INTEGER NOT NULL,currency TEXT NOT NULL,model_allowlist_json TEXT NOT NULL,tool_allowlist_json TEXT NOT NULL,version INTEGER NOT NULL,updated_by TEXT NOT NULL REFERENCES users(id),updated_at TEXT NOT NULL,PRIMARY KEY(tenant_id,user_id));

CREATE TABLE agent_profile_bindings(profile_id TEXT NOT NULL REFERENCES agent_profiles(id),resource_id TEXT NOT NULL,resource_version INTEGER NOT NULL,PRIMARY KEY(profile_id,resource_id),FOREIGN KEY(resource_id,resource_version) REFERENCES resource_versions(resource_id,version));

CREATE TABLE agent_profiles(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,owner_id TEXT NOT NULL,name TEXT NOT NULL,agent_type TEXT NOT NULL CHECK(agent_type IN('personal_orchestrator','stateless_worker')),instructions TEXT NOT NULL,version INTEGER NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);

CREATE TABLE assessments(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,owner_id TEXT NOT NULL,case_id TEXT REFERENCES cases(id),title TEXT NOT NULL,scope TEXT NOT NULL,authorization TEXT NOT NULL,evidence TEXT NOT NULL,report TEXT NOT NULL,status TEXT NOT NULL,version INTEGER NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);

CREATE TABLE auth_audit(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT,object_id TEXT,event TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE automation_receipts(id TEXT PRIMARY KEY,event_id TEXT NOT NULL REFERENCES outbox(id),execution_id TEXT NOT NULL,status TEXT NOT NULL,finished_at TEXT NOT NULL,UNIQUE(event_id,execution_id));

CREATE TABLE business_events(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,object_id TEXT NOT NULL,event_type TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE case_attachment_grants(case_id TEXT NOT NULL REFERENCES cases(id),attachment_id TEXT NOT NULL REFERENCES private_attachments(id),granted_by TEXT NOT NULL REFERENCES users(id),granted_at TEXT NOT NULL,PRIMARY KEY(case_id,attachment_id));

CREATE TABLE case_context_messages(case_id TEXT NOT NULL REFERENCES cases(id), message_id TEXT NOT NULL REFERENCES messages(id), PRIMARY KEY(case_id,message_id));

CREATE TABLE case_context_scope(case_id TEXT PRIMARY KEY REFERENCES cases(id), captured_at TEXT NOT NULL, message_count INTEGER NOT NULL);

CREATE TABLE case_evidence(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,case_id TEXT NOT NULL REFERENCES cases(id),author_id TEXT NOT NULL REFERENCES users(id),title TEXT NOT NULL,content TEXT NOT NULL,source_url TEXT NOT NULL,source_type TEXT NOT NULL,verification_status TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE case_sequences(tenant_id TEXT NOT NULL,week TEXT NOT NULL,seq INTEGER NOT NULL,PRIMARY KEY(tenant_id,week));

CREATE TABLE cases(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),week TEXT NOT NULL,display_no INTEGER NOT NULL,department TEXT NOT NULL,recipient_role TEXT NOT NULL,specialization TEXT NOT NULL,title TEXT NOT NULL,content TEXT NOT NULL,priority TEXT NOT NULL,status TEXT NOT NULL,original_sender_id TEXT NOT NULL REFERENCES users(id),customer_id TEXT REFERENCES users(id),conversation_id TEXT REFERENCES conversations(id),handler_id TEXT REFERENCES users(id),parent_id TEXT REFERENCES cases(id),restricted_source INTEGER NOT NULL DEFAULT 0,source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL,UNIQUE(tenant_id,week,display_no));

CREATE TABLE conversations(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),title TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE data_audit(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,object_id TEXT NOT NULL,event_type TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE documents(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),corpus TEXT NOT NULL CHECK(corpus IN('legal','security')),title TEXT NOT NULL,source_url TEXT NOT NULL,content TEXT NOT NULL,classification TEXT NOT NULL,verification_status TEXT NOT NULL,effective_status TEXT NOT NULL,content_sha256 TEXT NOT NULL,metadata_json TEXT NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE governance_audit(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,object_id TEXT NOT NULL,event_type TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE guest_messages(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,case_id TEXT NOT NULL REFERENCES cases(id),author_id TEXT NOT NULL REFERENCES users(id),content TEXT NOT NULL,status TEXT NOT NULL,approved_by TEXT REFERENCES users(id),approved_at TEXT,delivered_message_id TEXT REFERENCES messages(id),created_at TEXT NOT NULL);

CREATE TABLE intelligence_channels(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,owner_id TEXT NOT NULL,name TEXT NOT NULL,topic TEXT NOT NULL,keywords TEXT NOT NULL,url TEXT NOT NULL,interval_minutes INTEGER NOT NULL,alert_condition TEXT NOT NULL,enabled INTEGER NOT NULL,version INTEGER NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);

CREATE TABLE investigations(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),case_id TEXT REFERENCES cases(id),title TEXT NOT NULL,scope TEXT NOT NULL,hypothesis TEXT NOT NULL,evidence TEXT NOT NULL,verdict TEXT NOT NULL,version INTEGER NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);

CREATE TABLE login_attempts(key_hash TEXT PRIMARY KEY,failures INTEGER NOT NULL,window_start INTEGER NOT NULL);

CREATE TABLE messages(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,conversation_id TEXT NOT NULL REFERENCES conversations(id),author_id TEXT NOT NULL REFERENCES users(id),content TEXT NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE model_attempts(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,request_id TEXT NOT NULL,provider TEXT NOT NULL,requested_model TEXT NOT NULL,reported_model TEXT,input_tokens INTEGER,output_tokens INTEGER,cache_tokens INTEGER,latency_ms REAL NOT NULL,cost_amount REAL,currency TEXT,price_source TEXT,provider_receipt_id TEXT,status TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE notifications(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),recipient_id TEXT NOT NULL REFERENCES users(id),required_role TEXT NOT NULL,event_type TEXT NOT NULL,object_type TEXT NOT NULL,object_id TEXT NOT NULL,created_at TEXT NOT NULL,read_at TEXT);

CREATE TABLE outbox(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,event_type TEXT NOT NULL,object_id TEXT NOT NULL,created_at TEXT NOT NULL,delivery_status TEXT NOT NULL DEFAULT 'pending');

CREATE TABLE personal_memory(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),title TEXT NOT NULL,content TEXT NOT NULL,version INTEGER NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);

CREATE TABLE private_attachments(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),name TEXT NOT NULL,mime TEXT NOT NULL,size_bytes INTEGER NOT NULL CHECK(size_bytes>0 AND size_bytes<=524288),sha256 TEXT NOT NULL,data BLOB NOT NULL,source_type TEXT NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE resource_versions(resource_id TEXT NOT NULL REFERENCES resources(id),version INTEGER NOT NULL,content TEXT NOT NULL,name TEXT NOT NULL,description TEXT NOT NULL,author_id TEXT NOT NULL,created_at TEXT NOT NULL,PRIMARY KEY(resource_id,version));

CREATE TABLE resources(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),owner_id TEXT NOT NULL REFERENCES users(id),kind TEXT NOT NULL,scope TEXT NOT NULL CHECK(scope IN('library','custom')),name TEXT NOT NULL,description TEXT NOT NULL,version INTEGER NOT NULL,source_type TEXT NOT NULL,approval_status TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);

CREATE TABLE retrieval_traces(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,actor_id TEXT NOT NULL,corpus TEXT NOT NULL,query TEXT NOT NULL,method TEXT NOT NULL,document_ids TEXT NOT NULL,result_count INTEGER NOT NULL,latency_ms REAL NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE schema_migrations (name TEXT PRIMARY KEY, applied_at TEXT NOT NULL);

CREATE TABLE sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,active_role TEXT NOT NULL,expires_at INTEGER NOT NULL,created_at TEXT NOT NULL);

CREATE TABLE soc_alerts(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL,source TEXT NOT NULL,external_id TEXT NOT NULL,correlation_id TEXT NOT NULL,observed_at TEXT NOT NULL,received_at TEXT NOT NULL,evidence_ref TEXT,UNIQUE(tenant_id,source,external_id));

CREATE TABLE tasks(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),original_sender_id TEXT NOT NULL REFERENCES users(id),recipient_role TEXT NOT NULL,recipient_id TEXT REFERENCES users(id),title TEXT NOT NULL,content TEXT NOT NULL,source_case_id TEXT REFERENCES cases(id),restricted_source INTEGER NOT NULL DEFAULT 0,status TEXT NOT NULL,created_case_id TEXT REFERENCES cases(id),decided_by TEXT REFERENCES users(id),source_type TEXT NOT NULL,created_at TEXT NOT NULL,updated_at TEXT NOT NULL);

CREATE TABLE tenants(id TEXT PRIMARY KEY,name TEXT NOT NULL);

CREATE TABLE user_roles(user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,role TEXT NOT NULL CHECK(role IN('customer','lawyer','admin','soc','audit','dev')),PRIMARY KEY(user_id,role));

CREATE TABLE users(id TEXT PRIMARY KEY,tenant_id TEXT NOT NULL REFERENCES tenants(id),username TEXT NOT NULL,display_name TEXT NOT NULL,department TEXT NOT NULL,specializations TEXT NOT NULL,disabled INTEGER NOT NULL DEFAULT 0 CHECK(disabled IN(0,1)),password_hash TEXT NOT NULL,created_at TEXT NOT NULL,last_login TEXT,login_count INTEGER NOT NULL DEFAULT 0,UNIQUE(tenant_id,username));
