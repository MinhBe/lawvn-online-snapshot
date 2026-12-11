# Đặc tả LawVN đang chạy trên https://lawvn-app.vercel.app (chụp ngày 11/12/2026)

> Tài liệu này được viết hoàn toàn bằng cách **chỉ đọc**: không sửa, không xoá, không deploy gì. Mục đích là để Minh quay lại đối chiếu trước khi làm lại.
> Không chép giá trị khoá hay mật khẩu nào; chỉ ghi tên biến và tên file.
> Nguồn đã đọc: code trên USB `E:\LawVN-Lab\source` (11/12, 07:25–07:45 UTC), trang live mở bằng trình duyệt trong app, endpoint `/healthz` và danh sách deploy Vercel (team eng17).

---

## 0. Tóm tắt 1 phút

Khi gõ `lawvn-app.vercel.app`, request đi qua **3 tầng**:

```
Trình duyệt
  │
  ▼
Vercel project "lawvn-app" (team eng17) ── chỉ là proxy: rewrite /(.*) → Worker lawvn-pg
  │
  ▼
Cloudflare Worker "lawvn-pg" (tài khoản CF 165aminh2001) ── BACKEND THẬT (TypeScript, "Phase 2.5")
  │   • Durable Object "LawvnProduct" (SQLite trong DO, giữ phiên làm việc + cache)
  │   • Neon PostgreSQL + pgvector qua Hyperdrive (DB_BACKEND=postgres): dữ liệu chính
  │   • Workers AI: trả lời bằng @cf/google/gemma-4-26b-a4b-it, nhúng vector bằng @cf/baai/bge-m3
  │   • Assets tĩnh: trang onboarding, màn hình khách (/customer/), bản build UI 18801 (/workspace/...)
  │
  └── service binding "UI18801" → Cloudflare Worker "lawvn-18801"
          • Cloudflare Container (lite, tối đa 1 instance, ngủ sau 30 phút, không có internet)
          • chạy nguyên bản chương trình Go "18801" (`/app/lawvn`) qua cổng `/app/door`
          • cung cấp các trang nhân viên, hướng dẫn "Hiểu hệ thống" và dữ liệu mẫu SOC
```

Kết quả `/healthz` lúc 07:27 UTC 11/12:
`release=LAWVN-phase25-cloud`, `database=postgres (neon-postgresql) connected`, `model=connected`, `legal_rag=hybrid-fts5-pgvector-bge-m3`, `security_rag=hybrid-fts5-pgvector-bge-m3`, `soc=disconnected`, `audit_runtime=local-checks`, `fixture_fallback=false`, `pendingOutbox=0`.

Bản đang chạy là **Worker lawvn-pg, phiên bản e8cf2791, ứng với commit `520b40d`** (theo `CHECKPOINT.md`). Commit sau đó là `e6c1ce7` (WIP) **chưa được deploy**.

---

## 1. Code nằm ở đâu, kèm trạng thái git

| Thành phần | Thư mục (USB E:) | Git | Ghi chú |
|---|---|---|---|
| **Backend + UI đang chạy (Worker lawvn-pg)** | `E:\LawVN-Lab\source\lawvn-phase25-pg-20261208` | nhánh `pg`, HEAD `e6c1ce7` (WIP, chưa deploy); bản live là `520b40d`. Working tree sạch. Remote `origin` trỏ tới thư mục cục bộ `lawvn-phase25-cloud-20261208`, **không có GitHub** | Đây là nơi phát triển tiếp |
| Bản gốc Phase 2.5 trên Workers (trước khi có PG) | `E:\LawVN-Lab\source\lawvn-phase25-cloud-20261208` | `main`, HEAD `39af3c7`, sạch, không có remote | (thư mục khoá cục bộ, không đưa lên) |
| **Worker lawvn-18801 + proxy Vercel** | `E:\LawVN-Lab\source\lawvn-18801-online-20261208` | `main`, HEAD `09cf624` ("Trỏ lawvn-app sang bản PostgreSQL lawvn-pg"), sạch, không có remote | `worker.js`, `wrangler.jsonc`, `Dockerfile`, `app/` (binary Go + UI build sẵn), `src/*.go` (mã Go 18801, khoảng 3.200 dòng), `proxy/main.go` (cổng door), `vercel-proxy/vercel.json` |
| Bản gốc 18801 (chạy local) | `E:\LawVN-Lab\source\lawvn-product-core-v2-vibe\release` (`lawvn-v55-vibe.exe`) | **Không có git** | Nguồn đóng gói vào Container |
| Baseline Phase 2.5 (bản 18805) | `E:\LawVN-Lab\source\lawvn-phase25-unified-20261208` | Không có git (zip + thư mục `candidate`) | `SOURCE_BASELINE.json` trong bản cloud ghi hash của baseline |
| Bản LawVN "cổ điển" (V5.5, API 8011) | `E:\LawVN-Lab\source\lawvn-integrated` | nhánh `demo/interview-agentic`, HEAD `f0d4752` (02/12), **43 file thay đổi chưa commit**; remote `github.com/MinhBe/Legal_AI_Assistant`. Có các worktree `lawvn-forms`, `lawvn-voice`, `lawvn-unified-release-20261208` | Không phải bản đang chạy online |

Toàn bộ chuỗi code của bản online **chỉ nằm trên USB E:**, không có bản nào trên GitHub. Đây là rủi ro lớn nhất hiện nay.

---

## 2. Tầng Vercel (`lawvn-app`)
- Team `eng17`, project `lawvn-app`. Bản production mới nhất là `lawvn-9vbx05kqg-eng17.vercel.app`, tạo lúc 08/12 ~13:52 (+07), trạng thái READY. Hai bản trước đó vẫn còn và có thể rollback.
- Nội dung chỉ gồm `vercel-proxy/`: `public/robots.txt` và `vercel.json` với `rewrites: /(.*) → https://lawvn-pg.165aminh2001.workers.dev/$1`. Không có build và không có code chạy trên Vercel.
- **Rollback nhanh**: đổi rewrite sang `https://lawvn-18801.165aminh2001.workers.dev/$1` (commit `3dbc864` đã từng làm vậy). Kết quả là chỉ còn UI 18801 với dữ liệu mẫu, không còn Neon.

## 3. Worker `lawvn-pg` (backend chính)

### 3.1 Cấu hình (`wrangler.online.jsonc`, deploy bằng `npx wrangler deploy -c wrangler.online.jsonc`)
- `name: lawvn-pg`, `main: dist/worker.js`, build bằng `node scripts/build.mjs`, flag `nodejs_compat`.
- Bindings: `ASSETS` (dist/site), `AI` (Workers AI), Durable Object `PRODUCT` → class `LawvnProduct` (SQLite), `HYPERDRIVE` (id `ccf0f5f0…`, trỏ tới Neon), service `UI18801` → `lawvn-18801`.
- Vars: `MODEL_ENABLED=true`, `MODEL_DAILY_LIMIT=300` (tối đa 300 lượt gọi model mỗi ngày cho toàn hệ thống), `PUBLIC_ORIGINS=https://lawvn-app.vercel.app`, `DB_BACKEND=postgres`, `DEMO_ROLE_SELECT`, `UI_VARIANT=18801`, `UI18801_URL`.
- Secret (chỉ ghi tên): `SETUP_TOKEN`. Đề xuất thêm `DAHL_API_KEY` nhưng **chưa đặt**.
- Có thêm `wrangler.pg.jsonc` (tên `lawvn-app`) và `wrangler.jsonc` (bản DO-SQLite cũ). Hai file này dùng để chạy thử, không phải cấu hình đang chạy.

### 3.2 Cấu trúc code (khoảng 3.500 dòng TS trong `cloud/` + `phase2/`)
| File | Vai trò |
|---|---|
| `cloud/worker.ts` | Điểm vào: Worker + Durable Object, header bảo mật (CSP, HSTS, X-Frame DENY, cookie Secure), chặn path lạ, giới hạn body 1 MB, chạy migration, chặn `/setup` nếu không có `SETUP_TOKEN` |
| `cloud/ui-18801.ts` | Ghép UI 18801: API "thật" (`/api/v2/*`, `/api/chat`, `/api/lawcases`, `/api/auth/*`…) do sản phẩm xử lý; trang, hướng dẫn và dữ liệu mẫu SOC lấy từ Worker 18801. Dùng 2 cookie: `lawvn_phase2` (sản phẩm) và `lawvn_demo_v1` (18801) |
| `cloud/ui-compat.ts` | Chuyển đổi API giữa UI 18801 và backend Phase 2.5 (chat, nguồn trích dẫn, `/luatsu`) |
| `cloud/law-cases.ts` | Luồng **/luatsu**: khách gửi yêu cầu → quản lý chọn luật sư → luật sư nhận, trả lời rồi bàn giao lại |
| `cloud/demo-roles.ts` | Demo không cần mật khẩu: tenant `demo-public`, mỗi vai một tài khoản, có 3 luật sư demo (chuyên bảo hiểm, thai sản, lao động), phiên 8 giờ |
| `cloud/onboarding.client.js` | Màn chào → chọn vai → chọn ngôn ngữ → hỏi có xem hướng dẫn không |
| `cloud/pg-store.ts`, `cloud/pg/schema.sql`, `cloud/pg-vector.ts` | Lưu xuống Neon trước khi trả lời, tìm kiếm bằng pgvector |
| `cloud/do-sqlite.ts` | SQLite trong Durable Object (cache và tương thích ngược) |
| `cloud/overrides/runtime-model.ts` | Gọi Workers AI, ép đầu ra JSON có trích dẫn (`grounded_answer`), timeout 90 giây, mỗi lúc chỉ 1 lượt, có giới hạn theo ngày, ghi `model_attempts`, trả lời "Không tìm thấy nguồn…" khi không có nguồn |
| `cloud/overrides/runtime-ml.ts` | Nhúng bge-m3, tìm kiếm lai FTS5 + vector; `validity()` để lọc luật hết hiệu lực (đã viết nhưng chưa dùng) |
| `cloud/polish.ts` | Bước dùng DAHL sửa văn phong (**chưa được nối vào**) |
| `phase2/*.ts` | Các module của sản phẩm Phase 2.5: auth, cases, data, integration, governance, case-scope, attachments, workflow, public-corpus, reference-library, parity-graph/features, cloud-cti, runtime-connectors, guide |
| `ui18801/clients/web` | Mã nguồn React/Vite/Tailwind của UI nhân viên. Đây là fork của **Vigil SOC console** (open source, nhãn đã đổi sang LawVN) cộng thêm màn hình "Yêu cầu luật sư" (`unified/LawCases.tsx`). Build bằng `node scripts/build-ui.mjs` |
| `shared/`, `assets/` | Design token, persona client, bản build tĩnh (product, explainer) |
| `tests/*.mjs` | `pg-store.test`, `ui-compat.test`, `polish.test`, `ui-18801-e2e`, `api-e2e-cloud`, `ai-questions`, `role-select`, `model-smoke` |
| `scripts/` | `build.mjs`, `build-ui.mjs`, `dev-pg.sh` (chạy local với nhánh Neon), `pg-admin/compare/recall.mjs`, `seed.py`, `omp_*.py` (dùng OMP để làm Phase 2) |
| `TAO-ADMIN.ps1` | Script tạo tài khoản quản trị (dùng SETUP_TOKEN) |

### 3.3 Cơ sở dữ liệu (Neon, `cloud/pg/schema.sql`, 54 bảng)
Các nhóm bảng:
- **Người dùng và phiên**: tenants, users, user_roles, sessions, login_attempts, auth_audit.
- **Hội thoại**: conversations, messages, guest_messages, notifications.
- **Hồ sơ vụ việc**: cases, case_sequences, tasks, case_evidence, case_context_*, private_attachments, case_attachment_grants.
- **AI/RAG**: model_attempts, grounded_answers, retrieval_traces, documents, public_corpus_imports/documents/chunks, public_chunk_embeddings, reference_library(+versions), contract_reviews, generated_forms, personal_memory.
- **Quản trị và kiểm toán**: governance_audit, data_audit, business_events, outbox, automation_receipts, assessments, local_audit_receipts, resources(+versions, lineage), agent_profiles/allocations/bindings.
- **SOC/CTI**: investigations, cloud_cti_investigation_links, intelligence_channels, collector_receipts, soc_alerts, legal_watches, legal_watch_checks, local_runtime_runs/events, case_run_links.
- Project Neon: `lawvn-phase25` (Singapore), nhánh chính là `main`. Theo ghi chú cũ, project Neon "RAG" cũ vẫn chờ Minh quyết có xoá hay không.

### 3.4 Model
- **Đang chạy**: Workers AI `@cf/google/gemma-4-26b-a4b-it`, temperature 0, tối đa 2.500 token, JSON schema bắt buộc kèm trích dẫn; embedding là `@cf/baai/bge-m3`.
- **Chưa nối**: DAHL `zai-org/GLM-5.3-Flash` (endpoint inference.dahl.global) để sửa văn phong.
- **Kế hoạch**: DAHL GLM làm model chính, Workers AI làm dự phòng, Unicorn-R3 (GGUF Q4_K_M ở `E:\LawVN-Lab\models\unicorn-r3-gguf`, kernel Kaggle v6) để sau.

## 4. Worker `lawvn-18801` (Container chạy bản 18801 nguyên trạng)
- `worker.js`: class `Lawvn18801 extends Container`, cổng 8080, `sleepAfter 30m`, `enableInternet false`, `PUBLIC_ORIGINS` gồm lawvn-app và workers.dev; thêm cờ `Secure` cho cookie.
- `wrangler.jsonc`: container `lite`, `max_instances 1`, Durable Object `APP`.
- `Dockerfile` dùng `FROM scratch`, chép `app/` vào image và chạy `/app/door`. `door` (Go, `proxy/main.go`) khởi động `/app/lawvn` ở `127.0.0.1:18801` rồi chuyển tiếp request, đổi Host/Origin để chương trình gốc chấp nhận.
- `app/core/`: bản build của 3 UI dựng từ mã nguồn mở **Vigil** (`vigil/clients/web/build`), **Autopilot** (`autopilot/ui/dist-capabilities`) và fixture dữ liệu mẫu (`vigil.json`, `autopilot.json`, `autopilot-source-catalog.json`). Trong `src/main.go` còn nhắc tới `soctalk` (cổng 18777).
- `app/explainer/hieu-he-thong/`: trang hướng dẫn "Hiểu hệ thống" gồm khoảng 70 bài (char-* và flow-*: agentic core, HITL, RAG retrieval, SOC investigation, khách → luật sư…).
- `app/product/`: UI sản phẩm V5.5 (CSS v55-*, `cloud-v55.js`).
- Toàn bộ dữ liệu ở đây là **dữ liệu tổng hợp/mẫu**, không có DB.

## 5. Tính năng và màn hình (đã kiểm trên trang live 11/12)
1. **Màn chào**: "Xin chào, tôi là Trợ lý pháp luật" → nút Bắt đầu.
2. **Chọn vai** (6 vai, không cần đăng nhập): Khách, Luật sư, Quản lý, Kiểm thử, SOC, Dữ liệu.
3. **Chọn ngôn ngữ**: Tiếng Việt; English và 中文 bị làm mờ, không chọn được (commit `39af3c7`).
4. **Có xem hướng dẫn không**: Có → trang "Hiểu hệ thống"; Không → vào không gian làm việc.
5. Mỗi vai vào một trang (`onboarding.client.js`):
   - Khách → `/customer/`: menu Chat, Tra cứu pháp luật, Kiểm tra hợp đồng, Soạn văn bản, Công cụ tính, Theo dõi văn bản mới, Gần đây. Có các câu gợi ý ("Thời gian thử việc tối đa là bao lâu?", "Kiểm tra hợp đồng lao động", "Quyền lợi khi nghỉ việc", "Soạn đơn xin nghỉ việc", "Tìm quy định đang có hiệu lực", "Tính số ngày giữa hai mốc").
   - Luật sư và Quản lý → `/workspace/kanban`. Thanh bên có mục "Yêu cầu luật sư"; quản lý phân công, luật sư nhận việc.
   - Kiểm thử → `/workspace/assessments`; SOC → `/workspace/alerts`; Dữ liệu → `/workspace/documents`.
   - Nhóm "workspace" là UI 18801, có các màn (theo `ui18801/src/screens`): settings, setup, detections, workflows, cases, report, dashboard, medic, overview, supervisory, review, metrics, health.
6. **Chat có trích dẫn**: chỉ trả lời khi có nguồn trong kho; mỗi câu trả lời có danh sách nguồn (ref · tiêu đề · điều khoản · URL).
7. **/luatsu**: khách gõ `/luatsu <nội dung>` → nhận mã hồ sơ → quản lý chọn luật sư → luật sư xử lý. Bản live chỉ nhận lệnh khi `/luatsu` đứng **đầu câu**; bản đặt được ở bất kỳ vị trí nào nằm trong `e6c1ce7`, chưa deploy.
8. Mục "Gần đây" lưu lịch sử chat theo phiên.

> Trong lần đọc này, mình chỉ đi hết luồng của vai **Khách** trên live. Các màn của nhân viên được mô tả theo code, chưa bấm thử từng màn.

## 6. Deploy và rollback
- **Deploy lawvn-pg**: `node scripts/build-ui.mjs` → `npx wrangler deploy -c wrangler.online.jsonc` → kiểm bằng `LAWVN_BASE=https://lawvn-app.vercel.app node tests/ui-18801-e2e.mjs`.
- **Deploy lawvn-18801**: `npx wrangler deploy` trong `lawvn-18801-online-20261208` (cần Docker để build image).
- **Deploy Vercel**: `vercel deploy --prod` trong `vercel-proxy/` (project lawvn-app, team eng17).
- **Rollback**: (1) Vercel → promote bản cũ hoặc đổi rewrite sang `lawvn-18801`; (2) Cloudflare → rollback version của Worker; (3) DB → nhánh Neon.
- Phải chạy trên máy có USB E:. Không có CI.

## 7. Việc đang dở và vấn đề tồn đọng
**Đã viết nhưng chưa deploy (commit `e6c1ce7`, theo `CHECKPOINT.md`)**
1. `/luatsu` ở bất kỳ vị trí nào trong câu: chưa có test.
2. Lọc luật hết hiệu lực (ví dụ BLLĐ 2012 Điều 27) và luật chưa có hiệu lực (399/2026/NĐ-CP, áp dụng từ 01/01/2027): `validity()` chưa được dùng.
3. Bước DAHL sửa văn phong cho mọi câu trả lời (quy tắc của Minh): `polish.ts` đã có, 3/3 test giả đạt, **chưa nối** vào `groundedAnswer`, chưa đặt secret.
4. Câu kiểm tra "Thời gian thử việc tối đa" phải có đủ 180/60/30 ngày và 6 ngày làm việc, không được trích 10/2012/QH13.
5. Đưa số hiệu văn bản vào tiêu đề nguồn và gộp các căn cứ theo văn bản.

**Rủi ro và nợ kỹ thuật**
- Code chỉ nằm trên USB E: (hay bị rớt), có 3 repo git rời rạc, không có GitHub, không có CI.
- Ba lớp Worker/Container/Vercel nối nhau nên khó debug; UI 18801 là fork của Vigil (cần ghi đúng giấy phép/NOTICE nếu công khai; báo cáo emergency cũng ghi "public source/license clearance not established").
- Vai SOC và CTI vẫn hiện nhưng `soc=disconnected` (dữ liệu mẫu).
- Giới hạn 300 lượt model mỗi ngày cho toàn bộ người dùng; mỗi lúc chỉ 1 lượt (người thứ hai nhận 429 "Model is busy").
- Container 18801 ngủ sau 30 phút nên lần mở đầu tiên chậm.
- Demo dùng chung một tenant `demo-public`, nên mọi khách nhìn thấy cùng một không gian.

## 8. Gợi ý khi làm lại
1. Gom về **một repo GitHub** (monorepo: `worker/`, `ui/`, `db/`, `tests/`), tách bí mật ra khỏi thư mục code.
2. Giảm từ 3 tầng xuống 1–2 tầng: bỏ Container 18801 bằng cách build UI thành tĩnh rồi phục vụ thẳng từ Worker; Vercel chỉ giữ tên miền (hoặc gắn domain thẳng vào Cloudflare).
3. Giữ những phần đã chạy tốt: trả lời bắt buộc có trích dẫn (JSON schema), "không có nguồn thì không trả lời", lưu vào DB trước khi trả lời, tìm kiếm lai FTS + pgvector, header bảo mật, luồng /luatsu, onboarding 4 bước, schema 54 bảng (dùng làm đặc tả dữ liệu).
4. Đưa vào lõi ngay từ đầu: lọc hiệu lực văn bản, sửa văn phong bằng DAHL có dự phòng, và bộ câu hỏi chuẩn (golden set) làm cổng trước mỗi lần deploy.
5. Quyết định rõ có giữ phần SOC/CTI trong sản phẩm luật hay tách riêng.

---

## Phụ lục A — Kết quả quét ổ E:\ (chỉ đọc)
Ở gốc ổ có: `LawVN-Lab\`, `app\data`, `.pnpm-store`. Trong `E:\LawVN-Lab\` có các thư mục: DockerDesktopWSL, apps (DBeaver, cloudflared), artifacts, backups (dump DB, overlay zip V5.5), cache (HF/npm/torch/uv), data (LAWVN-PUBLIC-BATCH-*), envs (agent/ai/analytics/data/deep), experiments/interview-demo, handover/forms-2026-12-02, infrastructure/security-platform, locks, logs, models (phowhisper-small-ct2, semantic-e5-small, unicorn-kaggle-llm-only, unicorn-r3-gguf), services (local-p0-b01), storage/qdrant, temp, **source** (45 mục).

**Repo git trong `source\`**
| Thư mục | Nhánh | HEAD | Remote |
|---|---|---|---|
| lawvn-18801-online-20261208 | main | 09cf624 (08/12) | không có |
| lawvn-phase25-cloud-20261208 | main | 39af3c7 (08/12) | không có |
| lawvn-phase25-pg-20261208 | pg | e6c1ce7 (08/12, WIP) | thư mục cục bộ phase25-cloud |
| lawvn-integrated | demo/interview-agentic | f0d4752 (02/12), 43 thay đổi chưa commit | github MinhBe/Legal_AI_Assistant |
| lawvn-forms, lawvn-voice, lawvn-unified-release-20261208 | worktree của lawvn-integrated | | |
| design-to-scale-pinned-2a12f89 | detached | 2a12f89 | (repo bên thứ ba) |
| Wazuh-Autopilot, shuffle-soc-automation, soctalk, vigil, wazuh-opencti | main | bản upstream | GitHub bên thứ ba (tham khảo SOC) |

**Không có git** (sản phẩm của các lượt chạy OMP/Pi 06–08/12, gồm báo cáo, contract, bản build): autonomous-audit-research, lawvn-audit-fixture-20261207, lawvn-cloud-20261208, lawvn-cloudflare-20261208, lawvn-composable-prototype-20261207, lawvn-core-v3-20261208, lawvn-course-kit-20261207, lawvn-demo1-20261206, lawvn-explainer-18804-handoff / -v25, lawvn-interactive-vector, lawvn-phase2-unified, lawvn-phase25-unified (baseline 18805), lawvn-product-core-v1, **lawvn-product-core-v2-vibe** (bản gốc 18801), lawvn-product-explainer, lawvn-product-phase2, lawvn-selected-repo-ui, lawvn-soc-composable / -consolidated / -unified, lawvn-uae-demo-v5, lawvn-uae-source-review, lawvn-uae-v6, lawvn-unified-emergency, lawvn-v55-audit, lawvn-vector-atlas, lawvn-vector-refine, pi-goal-0.1.7-review, **pi-multilane-capability-20261208** (OMP, xem bản đặc tả Pi Factory), soc-ui-lab-20261207, `New folder`.
