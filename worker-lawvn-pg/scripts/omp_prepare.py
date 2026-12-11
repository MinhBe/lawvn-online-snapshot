from pathlib import Path
import json,shutil,subprocess,hashlib
W=Path(__file__).resolve().parent.parent;R=W.parent;K=R/'pi-multilane-capability-20261208';J=W/'omp-run';J.mkdir()
OLD=R/'lawvn-phase25-unified-20261208'
def put(p,s):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s,encoding='utf8')
goal="""# GLOBAL GOAL: LAWVN Phase 2.5 demo online at lawvn-app
Owner instruction (2026-12-08): the new version must not be deleted or changed in any way; only wire it up. So ref/phase2 and ref/assets are FROZEN. All work is glue: adapters, config, deploy wiring, database connection. No product rewrite, no UI edits.
Target: live demo on Cloudflare Workers, plus Neon PostgreSQL with pgvector.

## Current state (verified by the controller)
- ref/cloud/worker.ts runs the unmodified product inside one SQLite Durable Object on Workers; ref/cloud/overrides replaces same-named product modules at bundle time (ref/scripts/build.mjs). The existing API regression passes 186/186 on workerd.
- Product code calls a synchronous SQLite API. Workers PostgreSQL drivers are async, so PostgreSQL cannot replace the primary store without rewriting product code, which the owner forbids. PostgreSQL/pgvector is therefore attached beside it: vector search and a one-way mirror.
- Neon credentials are not available yet. Read them only from the Hyperdrive binding at runtime (env.HYPERDRIVE.connectionString). Never look for credentials.

## Rules
- Write only in ws/out and ws/RESULT.md. ref is read-only. No network, deploy, installs, credentials, private-state, or other processes.
- TypeScript for new code. Small, direct code; no speculative features. State limits honestly; no fake PASS. The shell may be denied in headless mode: then still deliver code and tests and say they were not executed; the controller runs them.
- Read catalog-parts/part-01.md to part-07.md, choose suitable skills, read their full bodies (VERIFIED_SKILL_BUNDLE.md is a starting set), log IDs/paths/hashes in RESULT.md.
- Use native task/wait for independent subtasks, start with at most 2 concurrent specialists, ceiling 20, no child-of-child. Collect every child result.
- Model lock openai-codex/gpt-6.2-sol medium. On provider limits back off; never switch account or model.
- RESULT.md: what was delivered, how to wire it in (exact files and bindings), test commands, what was and was not executed, blockers.
"""
lanes={
'b1':(['SK215','SK136','local-1'],"pgvector search glue. Deliver out/pg-vector.ts (uses the npm 'pg' Client with env.HYPERDRIVE.connectionString, one client per request), out/pgvector.sql (extension, table for chunk_id, corpus, content_sha256, model_version, vector(1024), HNSW cosine index) and out/pg-vector.test.mjs. API: upsertVectors(rows) and searchVectors(corpus, queryVector, limit) returning {id,score}[]. Corpus filter must be in SQL. Show the exact small change to ref/cloud/overrides/runtime-ml.ts (as out/runtime-ml.patch) so hybridSearch uses pgvector when HYPERDRIVE exists and falls back to the in-object index on error, reporting which one was used."),
'b2':(['SK227','SK215','local-13'],"One-way mirror from the Durable Object SQLite to PostgreSQL. Deliver out/pg-mirror.ts: full and incremental sync of the product tables to the schema in ref/postgres-schema.sql in FK order, batched, idempotent upserts with deletes handled, driven by a Durable Object alarm, with a status record (last success, rows per table, last error class). Exclude FTS tables, sessions, login_attempts and password_hash values (mirror a fixed placeholder where NOT NULL). Product requests must never wait on or fail because of the mirror. Include out/pg-mirror.test.mjs with a fake pg client, and wiring notes for ref/cloud/worker.ts."),
'b3':(['local-35','SK263','SK140'],"Security review of the public deployment glue: ref/cloud/*.ts, ref/wrangler.jsonc, ref/scripts. Check the setup endpoint and token, origin allowlist when served through a Vercel rewrite at https://lawvn-app.vercel.app, cookie scope, header handling, body limits, path handling, asset allowlist versus run_worker_first, login lockout abuse, model cost abuse. Deliver out/FINDINGS.md (severity, file:line, concrete failure, minimal fix) and out/security.test.mjs, which runs against LAWVN_BASE over HTTP without accounts. Fix proposals as out/security.patch touching ref/cloud or config only."),
'b4':(['local-1','SK193','SK190'],"CTI glue. The product already has createCloudCTI(options) in ref/phase2/cloud-cti.ts and ref/phase2/cloud-infra-client.ts. Deliver out/cti-binding.ts: an in-Worker Binding (fetch(Request)) that serves exactly the read contract the client expects, from a D1 binding named CTI_DB. Derive the D1 schema only from ref/cti; if it is not determinable, say exactly which fields are unknown. Read-only, fail closed, labels historical data as historical, no fabricated alerts. Include out/cti-binding.test.mjs and wiring notes. State plainly that Wazuh and OpenCTI are not live."),
'b5':(['local-1','SK190','local-35'],"Model gateway and RAG glue review: ref/cloud/overrides/runtime-ml.ts and runtime-model.ts versus the originals in ref/phase2. Confirm ACL checks, receipts, citation validation and conversation ownership are preserved; list every behaviour difference. Deliver out/PARITY.md, out/runtime.patch with minimal fixes for real defects only, and out/rag-questions.json: 30 Vietnamese labour-law questions with the expected provision references, taken only from ref/legal-sample.json, plus 5 out-of-scope questions. Deliver out/rag-eval.mjs that logs in with LAWVN_USER/LAWVN_PASS/LAWVN_TENANT env values against LAWVN_BASE and reports hit@5 and answer/insufficient rates."),
'personal':(['local-6','SK114','SK219','local-4'],"Independent acceptance. Deliver out/acceptance.mjs: HTTP checks against LAWVN_BASE that need no account (health fields, product page and every referenced asset load, guide course and lessons load, protected routes return 401/403/303, setup endpoint closed, security headers, deep links) and out/browser-smoke.mjs using playwright for login page render and console errors. Deliver out/vercel.json for a rewrite-only Vercel project that forwards every path on lawvn-app.vercel.app to https://lawvn-app.165aminh2001.workers.dev, and analyse in RESULT.md whether cookies, redirects, Origin and CSP work through it. Deliver out/ACCEPTANCE.md mapping each target (HTTPS frontend, backend independent of the PC, persistence, Legal RAG, model, IAM/RBAC, OPA, Wazuh/CTI/OpenCTI, CASE/Evidence, rollback) to evidence or NOT MET."),
}
put(J/'GLOBAL_GOAL.md',goal);put(J/'concurrency.yml','task:\n  maxConcurrency: 20\n  maxRecursionDepth: 1\n')
put(J/'DAG.json',json.dumps({'wave1':list(lanes),'then':'controller runs tests, integrates accepted patches, deploys','lanes':{k:v[1] for k,v in lanes.items()}},ensure_ascii=False,indent=1))
import sqlite3
c=sqlite3.connect('file:'+(OLD/'stage.sqlite').as_posix()+'?mode=ro',uri=True)
sample=[dict(zip(('title','provisionRef','content'),r)) for r in c.execute("select p.title,c.provision_ref,c.content from public_corpus_chunks c join public_corpus_documents p on p.id=c.document_id where p.corpus='legal' and p.title like 'Bộ luật Lao động%' order by c.id limit 400")]
CF=R/'lawvn-cloudflare-20261208'
for l,(ids,task) in lanes.items():
    ws=J/'lanes'/l/'ws';ev=J/'lanes'/l/'evidence';(ws/'out').mkdir(parents=True);ev.mkdir()
    for d in ('phase2','cloud','scripts','tests'):shutil.copytree(W/d,ws/'ref'/d)
    shutil.copy2(W/'wrangler.jsonc',ws/'ref/wrangler.jsonc')
    shutil.copy2(OLD/'candidate/phase25/database/postgres-schema.sql',ws/'ref/postgres-schema.sql')
    if l=='b5':put(ws/'ref/legal-sample.json',json.dumps(sample,ensure_ascii=False,indent=0))
    if l=='personal':shutil.copytree(W/'assets/product',ws/'ref/assets/product')
    if l=='b4':
        for rel in ['phase2-rework-20261208-r2/handoff/src/infra-client.ts','phase2-integration-20261208/infra-api.ts','phase2-integration-20261208/contracts/API_CONTRACTS.json','phase2-integration-20261208/INFRASTRUCTURE_HANDOFF.md','soc-case-priority-r4/opencti.ts','soc-case-priority-r4/opencti-schema.sql']:
            if (CF/rel).is_file():(ws/'ref/cti'/rel).parent.mkdir(parents=True,exist_ok=True);shutil.copy2(CF/rel,ws/'ref/cti'/rel)
    shutil.copytree(K/'catalog-parts',ws/'catalog-parts')
    rec=json.loads(subprocess.run(['node',str(K/'attach-skills.ts'),*ids],capture_output=True,text=True,encoding='utf8',check=True).stdout)
    shutil.copy2(rec['output'],ws/'VERIFIED_SKILL_BUNDLE.md');put(ev/'bundle-receipt.json',json.dumps(rec))
    put(ws/'GOAL_CONTRACT.md',goal);put(ws/'TASK.md',task+'\nOwnership: only out/ and RESULT.md. Keep it fast: this is an urgent demo.\n')
    print('READY',l,len(sample) if l=='b5' else '')
s=(OLD/'launch.py').read_text(encoding='utf8')
for a,b in [("/'omp-components'","/'omp-run'"),('omp-components[\\\\/]lanes','omp-run[\\\\/]lanes'),("lawvn-phase25-unified-20261208","lawvn-phase25-cloud-20261208"),("Path(__file__).resolve().parent/","Path(__file__).resolve().parent.parent/"),("LAWVN Phase2.5 unified cloud candidate","LAWVN Phase2.5 online at lawvn-app")]:
    assert a in s,a;s=s.replace(a,b)
put(W/'scripts/omp_launch.py',s)
