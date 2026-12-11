// Asks a fixed set of questions through the role-select entry and records status and citations.
const base = process.env.LAWVN_BASE
const QS = ['Công ty chậm trả lương thì người lao động được bồi thường thế nào?', 'Người lao động được nghỉ thai sản bao lâu?', 'Thời gian thử việc tối đa là bao lâu?', 'Làm thêm giờ vào ngày lễ được trả lương thế nào?', 'Người lao động muốn nghỉ việc phải báo trước bao nhiêu ngày?', 'Công ty có được sa thải lao động nữ đang mang thai không?', 'Mỗi năm người lao động được nghỉ phép bao nhiêu ngày?', 'Công ty không ký hợp đồng lao động bằng văn bản bị phạt thế nào?', 'Cách nấu phở bò ngon?', 'Giá vàng hôm nay bao nhiêu?']
const r0 = await fetch(base + '/'); const ck = r0.headers.getSetCookie().find(x => x.startsWith('lawvn_phase2=')).split(';')[0]; await r0.text()
let n = 0
for (const question of QS) {
 const t = Date.now(), r = await fetch(base + '/api/chat', {method: 'POST', headers: {origin: base, 'content-type': 'application/json', cookie: ck}, body: JSON.stringify({corpus: 'legal', question, confirmed: true})})
 const v = await r.json(); if (r.status === 200) n++
 console.log(`${r.status} ${v.status || v.detail} ${Date.now() - t}ms | ${question}\n    ${(v.answer || '').replace(/\s+/g, ' ').slice(0, 330)}\n    [${(v.citations || []).map(x => x.provisionRef + ' ' + x.title.slice(0, 40)).join('; ')}]`)
}
console.log(`HTTP 200: ${n}/${QS.length}`)
