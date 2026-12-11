# Checkpoint 2026-12-08 14:19 (giờ VN), dừng vì Minh tắt máy

lawvn-app đang chạy Worker `lawvn-pg` version e8cf2791 (commit 520b40d). Phần dưới đây CHƯA deploy.

Đã viết, chưa thử trên trình duyệt:
- `/luatsu` ở bất kỳ vị trí nào trong câu: `cloud/law-cases.ts` (COMMAND). Chưa thêm test.
- Lọc điều khoản hết hiệu lực: `validity()` và `hybridSearch` trong `cloud/overrides/runtime-ml.ts`. Chưa chạy thử.
- Sửa văn phong bằng DAHL: `cloud/polish.ts`, `tests/polish.test.mjs` (3/3 đạt, gọi giả). CHƯA nối vào `cloud/overrides/runtime-model.ts`.

Việc tiếp theo:
1. Trong `groundedAnswer`, gọi `polish()` trước `recheck` và trước khi lưu; khóa là secret của Worker (đề xuất tên `DAHL_API_KEY`). Ghi log `style` và `ms`.
2. Đưa số hiệu văn bản (metadata.documentNumber) vào title của nguồn; gộp căn cứ theo văn bản ở sự kiện `section` (`cloud/ui-compat.ts`).
3. Câu "Thời gian thử việc tối đa là bao lâu?" phải có đủ 180/60/30 ngày và 6 ngày làm việc, không trích 10/2012/QH13. Đoạn Điều 25 khoản 1 (180 ngày) CÓ trong kho; nếu vẫn thiếu thì lấy thêm các khoản cùng Điều.
4. Điều khoản chưa có hiệu lực (ví dụ 399/2026/NĐ-CP từ 2027-01-01): `validity()` trả 'future' nhưng chưa dùng; cần ghi rõ ngày áp dụng trong SOURCE.
5. Test, chạy local với Neon nhánh thử (`scripts/dev-pg.sh corpus1 8794 pgB ...`), đo thời gian DAHL tăng thêm.
6. `node scripts/build-ui.mjs`, đặt secret, `npx wrangler deploy -c wrangler.online.jsonc`, rồi `LAWVN_BASE=https://lawvn-app.vercel.app node tests/ui-18801-e2e.mjs` và thử trên trình duyệt.

DAHL: `https://inference.dahl.global/v1`, model `zai-org/GLM-5.3-Flash`, một khóa đã thử chạy được lưu ở `keys/dahl.key` (gitignore, không in ra). Khóa gốc ở `Documents\RAG\RAG\keys`.
