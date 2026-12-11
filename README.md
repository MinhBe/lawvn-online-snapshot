# LawVN — bản chụp code đang chạy trên lawvn-app.vercel.app (11/12/2026)

Đây là **bản chụp chỉ để đọc**, không kèm lịch sử git, tạo ra để phân tích và làm lại sản phẩm. Repo gốc vẫn nằm trên máy của chủ dự án.

## Kiến trúc
```
Trình duyệt → Vercel "lawvn-app" (chỉ rewrite) → Cloudflare Worker "lawvn-pg" (backend thật)
                                              └─ service binding → Worker "lawvn-18801" (Container chạy chương trình Go 18801 nguyên bản)
```

| Thư mục | Nguồn | Commit |
|---|---|---|
| `worker-lawvn-pg/` | Backend TypeScript Phase 2.5: Durable Object SQLite + Neon PostgreSQL/pgvector qua Hyperdrive, Workers AI (gemma-4-26b-a4b-it, bge-m3); UI nhân viên `ui18801/` (fork từ Vigil SOC console); onboarding; luồng `/luatsu` | nhánh `pg` @ `520b40d` — **đúng bản đang chạy live** (Cloudflare Worker lawvn-pg version e8cf2791). Phần WIP sau đó (`e6c1ce7`: /luatsu ở mọi vị trí, lọc hiệu lực, DAHL polish) không có trong repo này |
| `worker-lawvn-18801/` | Worker + Container cho bản 18801: `worker.js`, `wrangler.jsonc`, `Dockerfile`, mã Go `src/`, cổng `proxy/`, UI build sẵn `app/`, cấu hình proxy Vercel `vercel-proxy/` | `main` @ `09cf624` |

## Những gì đã bị loại khỏi bản chụp
- Binary Go (`app/door`, `app/lawvn`) — có thể build lại từ `src/` và `proxy/`.
- Mọi file nằm ngoài git: `keys/`, `.dev.vars`, `.wrangler/`, `node_modules/`, báo cáo gitleaks, `local.exe`.
- Không chứa khoá, token hay mật khẩu nào. Đã quét bằng gitleaks 8.30.1: tất cả kết quả đều là báo nhầm (mã hash sha256, khoá i18n dạng `"key":"pubsub/07/fr"`, placeholder như `ghp_...`).

## Bên thứ ba
- UI trong `ui18801/` và `app/core/vigil` dựng từ **Vigil** (Apache-2.0) — xem `THIRD_PARTY/vigil-LICENSE-Apache-2.0.txt`.
- `app/core/autopilot` dựng từ **Wazuh-Autopilot** (MIT) — xem `THIRD_PARTY/wazuh-autopilot-LICENSE-MIT.txt`.

## Tài liệu đi kèm
- `docs/DAC-TA-LAWVN-ONLINE-2026-12-11.md` — đặc tả toàn bộ hệ thống, cách deploy/rollback, các việc còn dang dở.
