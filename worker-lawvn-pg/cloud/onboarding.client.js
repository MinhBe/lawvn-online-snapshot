// First-visit flow from the V5.5 design: welcome, role, language, guide question, workspace.
// Reuses the product's own onboarding markup and styles; the product UI itself is loaded afterwards, unchanged.
const $ = id => document.getElementById(id)
const ICON = {
 scale: 'M12 3v18M5 7h14M4 20h16M7 7 3 15h8L7 7Zm10 0-4 8h8l-4-8Z', globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
 user: 'M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z', doc: 'M5 3h10l4 4v14H5V3Zm9 0v6h5M8 13h8M8 17h8', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5',
 shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Z', folder: 'M3 5h7l2 3h9v12H3V5Z', check: 'm5 12 4 4L19 6', grid: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z',
 clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2', help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.8-12a3 3 0 1 1 4.1 2.7c-.9.4-1.3 1.1-1.3 2.3M12 17h.01',
}
const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON[n]}"/></svg>`
const ROLES = [['customer', 'Khách', 'user'], ['lawyer', 'Luật sư', 'doc'], ['admin', 'Quản lý', 'user'], ['audit', 'Kiểm thử', 'search'], ['soc', 'SOC', 'shield'], ['dev', 'Dữ liệu', 'folder']]
const LANGS = [['vi', 'Tiếng Việt', 'VI', true], ['en', 'English', 'EN', false], ['zh', '中文', '中', false]]
const SYSTEM = ['system', 'Hiểu hệ thống hoạt động thế nào', 'help']
const FEATURES = [['research', 'Tra cứu pháp luật', 'search'], ['contract', 'Kiểm tra hợp đồng', 'doc'], ['draft', 'Soạn văn bản', 'doc'], ['calc', 'Tính quyền lợi', 'grid'], ['watch', 'Theo dõi văn bản mới', 'clock']]
const HOME = {customer: '/customer/', lawyer: '/workspace/kanban', admin: '/workspace/kanban', soc: '/workspace/alerts', audit: '/workspace/assessments', dev: '/workspace/documents'}
const prefs = {role: 'customer', locale: 'vi', guide: ''}
const STEPS = ['welcome', 'role', 'language', 'guide', 'enter']
let toastTimer = 0

function toast(text) {
 const t = $('toast'); t.textContent = text; t.className = 'toast p2-toast'
 clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.add('hide'), 4500)
}
const choice = (cls, key, id, label, sym, on, off = false) => `<button type="button"${off ? ' disabled' : ''} class="${cls}${on ? ' selected' : ''}" aria-pressed="${on}" data-${key}="${id}">${sym}<span class="choice-label">${label}</span><span class="role-check">${on ? icon('check') : ''}</span></button>`
const act = (label, to, cls = 'primary') => `<button type="button" class="${cls}" data-act="${to}">${label}</button>`
const symbol = n => `<span class="choice-symbol">${icon(n)}</span>`

function show(step) {
 $('onboarding').classList.remove('hide'); $('app').classList.add('hide')
 $('onboardLayout').classList.toggle('welcome-screen', step === 'welcome')
 $('onboardProgress').innerHTML = STEPS.map((_, i) => `<span class="${i <= STEPS.indexOf(step) ? 'done' : ''}"></span>`).join('')
 const b = $('onboardBody'), f = $('onboardFooter')
 if (step === 'welcome') {
  b.innerHTML = '<div class="welcome-hand" aria-hidden="true">👋</div><h1>Xin chào, tôi là Trợ lý pháp luật</h1><p>Tôi hỗ trợ tra cứu, rà soát và soạn thảo pháp lý nhanh chóng.</p>'
  f.innerHTML = act('Bắt đầu', 'role')
 } else if (step === 'role') {
  b.innerHTML = `<div class="onboard-mark">${icon('scale')}</div><h1>Bạn muốn trải nghiệm ở vị trí nào?</h1><p>Chọn vai trò để xem giao diện và tính năng phù hợp.</p><div class="role-choice-list" id="onboardRoles">${ROLES.map(([id, n, i]) => choice('role-choice', 'role', id, n, symbol(i), prefs.role === id)).join('')}</div>`
  f.innerHTML = act('Quay lại', 'welcome', 'secondary') + act('Tiếp tục', 'language')
 } else if (step === 'language') {
  b.innerHTML = `<div class="onboard-mark">${icon('globe')}</div><h1>Bạn muốn dùng ngôn ngữ nào?</h1><p>Chọn ngôn ngữ bạn muốn sử dụng.</p><div class="language-wrap">${LANGS.map(([id, n, s, ready]) => choice('language-choice' + (ready ? '' : ' language-unavailable'), 'locale', id, n, `<span class="locale-code">${s}</span>`, prefs.locale === id, !ready)).join('')}</div>`
  f.innerHTML = act('Quay lại', 'role', 'secondary') + act('Tiếp tục', 'guide')
 } else if (step === 'guide') {
  const items = [SYSTEM, ...(prefs.role === 'customer' ? FEATURES : [])]
  if (!items.some(x => x[0] === prefs.guide)) prefs.guide = ''
  b.innerHTML = `<div class="onboard-mark">${icon('help')}</div><h1>Bạn có muốn xem hướng dẫn không?</h1><p>Chọn phần muốn xem trước, hoặc vào thẳng không gian làm việc.</p><div class="feature-choice-list">${items.map(([id, n, i]) => choice('feature-choice', 'guide', id, n, symbol(i), prefs.guide === id)).join('')}</div>`
  f.innerHTML = act('Bỏ qua, vào luôn', 'skip', 'secondary') + act('Xem hướng dẫn', 'enter')
  f.querySelector('.primary').disabled = !prefs.guide
  f.querySelector('.primary').style.opacity = prefs.guide ? '' : '.4'
 }
 b.querySelector('h1')?.scrollIntoView({block: 'nearest'})
}
async function enter() {
 $('onboardProgress').querySelectorAll('span').forEach(x => x.classList.add('done'))
 $('lawvn-role-loading').hidden = false
 try {
  const r = await fetch('/api/auth/role', {method: 'POST', credentials: 'same-origin', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({role: prefs.role})})
  if (!r.ok) throw Error('HTTP ' + r.status)
  try { localStorage.setItem('lawvn-preferences', JSON.stringify({role: prefs.role, locale: 'vi', features: prefs.guide ? [prefs.guide] : []})); localStorage.setItem('lawvn-onboarded', '1') } catch {}
  location.assign(prefs.guide === 'system' ? '/hieu-he-thong/?view=execution#/flow-redecision/1' : prefs.guide ? '/customer/?view=' + prefs.guide : HOME[prefs.role])
 } catch {
  $('lawvn-role-loading').hidden = true
  toast('Chưa mở được không gian làm việc. Bạn tải lại trang rồi thử lại.')
 }
}
$('onboarding').addEventListener('click', e => {
 const t = e.target.closest('button'); if (!t) return
 const d = t.dataset
 if (d.role) { prefs.role = d.role; show('role') }
 else if (d.locale) { prefs.locale = d.locale; show('language') }
 else if (d.guide) { prefs.guide = prefs.guide === d.guide ? '' : d.guide; show('guide') }
 else if (d.act === 'skip') { prefs.guide = ''; void enter() }
 else if (d.act === 'enter') void enter()
 else if (d.act) show(d.act)
})
addEventListener('pageshow', () => { $('lawvn-role-loading').hidden = true })
show('welcome')
