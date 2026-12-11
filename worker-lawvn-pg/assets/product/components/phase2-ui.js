import { renderRuntimeGraph, renderGraph } from './graph-ui.js';
const el = (id) => document.getElementById(id);
const labels = { customer: 'Khách', lawyer: 'Luật sư', admin: 'Quản lý', audit: 'Kiểm thử', soc: 'SOC', dev: 'Dữ liệu' };
const specs = [['labor', 'Tranh chấp lao động, hợp đồng'], ['insurance', 'Bảo hiểm'], ['maternity', 'Thai sản và chế độ lao động']];
const roleOpts = Object.entries(labels).filter(([k]) => k !== 'customer');
const kinds = { skills: 'Kỹ năng', workflows: 'Quy trình', prompts: 'Lời nhắc', forms: 'Biểu mẫu', policies: 'Chính sách', playbooks: 'Kịch bản phản ứng', criteria: 'Tiêu chí đánh giá', tests: 'Tập kiểm thử' };
const stateLabels = { available: 'Sẵn sàng', configured: 'Đã cấu hình', 'local-checks': 'Kiểm thử local', 'public-kev': 'Nguồn KEV công khai', 'local-template-renderer': 'Tạo biểu mẫu local', pending: 'Chờ tiếp nhận', assigned: 'Đã phân công', working: 'Đang xử lý', waiting_review: 'Chờ duyệt', completed: 'Hoàn tất', approved: 'Đã duyệt', rejected: 'Từ chối', draft: 'Bản nháp', 'delivered-in-app': 'Đã gửi trong hệ thống', disconnected: 'Chưa kết nối', unverified: 'Chưa xác minh', connected: 'Đã kết nối' };
const pathIcons = { help: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.8-12a3 3 0 1 1 4.1 2.7c-.9.4-1.3 1.1-1.3 2.3M12 17h.01', bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 8-3 9h18c0-1-3-2-3-9M10 21h4', user: 'M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10Z', chat: 'M4 5h16v12H9l-5 4V5Z M8 9h8M8 13h6', search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5', doc: 'M5 3h10l4 4v14H5V3Zm9 0v6h5M8 13h8M8 17h8', folder: 'M3 5h7l2 3h9v12H3V5Z', grid: 'M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z', chevron: 'm9 5 7 7-7 7', panel: 'M3 4h18v16H3zM10 4v16', menu: 'M4 6h16M4 12h16M4 18h16', sun: 'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2m12 12 2 2M20 4l-2 2M6 18l-2 2', moon: 'M20 15a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z', plus: 'M12 5v14M5 12h14', send: 'M12 20V4M5 11l7-7 7 7', bolt: 'm13 2-9 12h7l-1 8 10-13h-7Z', shield: 'M12 3 4 6v6c0 5 3 8 8 10 5-2 8-5 8-10V6l-8-3Z', check: 'm5 12 4 4L19 6', clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v6l4 2', logout: 'M4 4h9v16H4zM11 12h10m-4-4 4 4-4 4' };
function N(tag, cls = '', text) { const n = document.createElement(tag); if (cls)
    n.className = cls; if (text !== undefined)
    n.textContent = text; return n; }
function icon(name) { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'icon'); s.setAttribute('aria-hidden', 'true'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor'); s.setAttribute('stroke-width', '1.8'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); const p = document.createElementNS(s.namespaceURI, 'path'); p.setAttribute('d', pathIcons[name] || pathIcons.doc); s.append(p); return s; }
function B(text, fn, cls = 'p2-btn') { const b = N('button', cls, text); b.type = 'button'; b.onclick = () => { void Promise.resolve(fn()).catch(e => notify(e instanceof Error ? e.message : 'Thao tác thất bại', true)); }; return b; }
function empty(text = 'Chưa có dữ liệu.') { return N('div', 'p2-empty', text); }
function notice(text) { return N('p', 'p2-notice', text); }
function badge(text) { return N('span', 'p2-badge', stateLabels[text] || text); }
function clear(n) { n.replaceChildren(); return n; }
let session = null, view = 'chat', args = new URLSearchParams(), rootOpen = 'work', groupOpen = new Set(['work-cases', 'agent-auto', 'data-cases', 'soc', 'gov']), chatId = '', week = '', seq = 0, toastTimer = 0;
let toast = N('div');
function notify(text, error = false) { toast.textContent = text; toast.className = 'toast p2-toast' + (error ? ' p2-error' : ''); clearTimeout(toastTimer); toastTimer = window.setTimeout(() => toast.classList.add('hide'), 6000); }
async function api(p, method = 'GET', body) {
    const r = await fetch(p, { method, credentials: 'same-origin', cache: 'no-store', ...(method === 'GET' ? {} : { headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body ?? {}) }) });
    const d = await r.json().catch(() => ({ detail: 'Phản hồi không hợp lệ' }));
    if (!r.ok)
        throw new Error(d.detail || ('HTTP ' + r.status));
    return d;
}
function form(fields, submitLabel, fn) {
    const f = N('form', 'p2-form'), controls = {};
    for (const item of fields) {
        const row = N('label', 'p2-field');
        row.append(N('span', '', item.label));
        let input;
        if (item.type === 'select') {
            const select = N('select');
            for (const [value, label] of item.options || []) {
                const o = N('option', '', label);
                o.value = value;
                select.append(o);
            }
            input = select;
        }
        else if (item.type === 'textarea') {
            input = N('textarea');
            input.rows = 4;
        }
        else {
            input = N('input');
            input.type = item.type || 'text';
            if (item.type === 'checkbox')
                input.checked = !!item.value;
            if (item.type === 'number')
                input.min = '0';
            if (item.type === 'password') {
                input.autocomplete = 'new-password';
                input.minLength = 12;
            }
        }
        input.name = item.key;
        if (item.value !== undefined && item.type !== 'checkbox')
            input.value = String(item.value);
        input.required = item.required !== false && item.type !== 'checkbox';
        row.append(input);
        controls[item.key] = input;
        f.append(row);
    }
    const msg = N('p', 'p2-form-error');
    msg.setAttribute('role', 'alert');
    const b = N('button', 'p2-btn primary', submitLabel);
    b.type = 'submit';
    f.append(msg, b);
    f.onsubmit = async (e) => {
        e.preventDefault();
        b.disabled = true;
        msg.textContent = '';
        const d = {};
        for (const i of fields) {
            const input = controls[i.key];
            d[i.key] = i.type === 'checkbox' ? input.checked : i.type === 'number' ? Number(input.value) : input.value;
        }
        try {
            await fn(d);
            for (const i of fields)
                if (i.type === 'password')
                    controls[i.key].value = '';
        }
        catch (x) {
            msg.textContent = x instanceof Error ? x.message : 'Thao tác thất bại';
        }
        finally {
            b.disabled = false;
        }
    };
    return f;
}
function panel(title, ...children) { const s = N('section', 'p2-panel'); s.append(N('h2', '', title), ...children); return s; }
function record(title, body, actions = []) { const r = N('article', 'p2-record'); r.append(N('strong', '', title)); if (body)
    r.append(N('div', 'p2-copy', body)); if (actions.length) {
    const a = N('div', 'p2-actions');
    a.append(...actions);
    r.append(a);
} return r; }
function pathFor(role, sub) { return role === 'customer' ? '/customer/' + (sub && sub !== 'chat' ? '?view=' + encodeURIComponent(sub) : '') : '/workspace/' + (sub || { lawyer: 'kanban', admin: 'kanban', soc: 'alerts', audit: 'assessments', dev: 'documents' }[role] || 'kanban'); }
function route() {
    if (!session)
        return;
    const p = location.pathname.split('/').filter(Boolean);
    const q = new URLSearchParams(location.search);
    if (session.role === 'customer') {
        view = q.get('view') || 'chat';
        q.delete('view');
    }
    else {
        const alias = { 'soc-cases': 'kanban', 'soc-review': 'review', 'soc-ready': 'execution-ready', 'soc-evidence': 'evidence-graph', 'home': 'overview', 'review': 'review', 'soc-history': 'history', 'core-events': 'history', 'cap-audit': 'audit-history', 'core-resources': 'resources', 'core-intel': 'intelligence', 'triage': 'inbox', 'cap-alerts': 'alerts', 'detections': 'detections', 'dashboard': 'overview', 'cap-swarm': 'graph', 'soc-flow': 'graph', 'cap-runs': 'runs', 'metrics': 'overview', 'cap-metrics': 'telemetry', 'health': 'status', 'cap-health': 'status', 'medic': 'health-review', 'cap-playground': 'agents', 'cap-evals': 'evals', 'report': 'report', 'supervisory': 'supervisory', 'soc-assistant': 'memory', 'cases': 'investigations', 'cap-cases': 'graph', 'cap-agents': 'agents', 'cap-standards': 'standards', 'settings': 'status', 'cap-users': 'employees', 'cap-command': 'overview', 'cap-approvals': 'review', 'cap-settings': 'status', 'cap-roles': 'employees', 'cap-api-tokens': 'employees', 'cap-account': 'employees', 'soc-intel': 'intelligence' };
        const resourceAlias = { 'workflows': ['workflows', 'library'], 'cap-workflows': ['workflows', 'library'], 'cap-skills': ['skills', q.get('scope') === 'custom' ? 'custom' : 'library'], 'soc-library': ['prompts', 'custom'], 'soc-policies': ['policies', 'library'], 'cap-policy': ['policies', 'library'], 'soc-playbooks': ['playbooks', 'library'] };
        const resource = resourceAlias[p[1]];
        if (resource) {
            view = 'resources';
            q.set('kind', resource[0]);
            q.set('scope', resource[1]);
        }
        else
            view = alias[p[1]] || p[1] || 'kanban';
        if (p[1] === 'core-intel' && q.get('view') === 'history')
            view = 'collector-history';
    }
    args = q;
    rootOpen = ['agents', 'intelligence', 'runs', 'telemetry', 'status', 'memory', 'overview', 'graph', 'collector-history', 'evals', 'report', 'health-review', 'supervisory', 'execution-ready'].includes(view) ? 'auto' : ['resources', 'documents', 'retrieval', 'traces', 'access'].includes(view) ? 'data' : 'work';
    if (view === 'resources')
        groupOpen.add('resource-' + (args.get('kind') || 'skills'));
}
function go(v, q = {}) {
    if (!session)
        return;
    const url = new URL(pathFor(session.role, v), location.origin);
    for (const [k, x] of Object.entries(q))
        url.searchParams.set(k, x);
    history.pushState({}, '', url.pathname + url.search);
    route();
    closeDrawer();
    void render();
}
window.addEventListener('popstate', () => { route(); void render(); });
const titleMap = { notifications: 'Thông báo', attachments: 'Tài liệu cá nhân', chat: 'Chat', research: 'Tra cứu pháp luật', contract: 'Kiểm tra hợp đồng', draft: 'Soạn văn bản', calc: 'Công cụ tính', watch: 'Theo dõi văn bản', mycases: 'Hồ sơ của tôi', escalate: 'Yêu cầu luật sư', kanban: 'Enterprise Kanban', inbox: 'Hộp thư chờ xử lý', tasks: 'Yêu cầu nội bộ', case: 'Hồ sơ công việc', employees: 'Nhân viên và phân quyền', alerts: 'Cảnh báo', assessments: 'Kiểm thử và báo cáo', agents: 'Danh sách Agent', intelligence: 'Thông tin tình báo', runs: 'Phiên chạy và truy vết', telemetry: 'Chỉ số vận hành', status: 'Kết nối hệ thống', resources: 'Tài nguyên', documents: 'Kho tài liệu', retrieval: 'Truy xuất dữ liệu', traces: 'Retrieval Trace', investigations: 'Điều tra SOC', memory: 'Personal Memory', allocations: 'Phân bổ Worker', access: 'Department Access Control', standards: 'Tiêu chuẩn', overview: 'Tổng quan hoạt động', graph: 'Sơ đồ điều phối', review: 'Chờ phê duyệt', history: 'Lịch sử thực thi', 'evidence-graph': 'Quan hệ bằng chứng', 'audit-history': 'Nhật ký hoạt động', 'collector-history': 'Lịch sử thu thập', 'execution-ready': 'Sẵn sàng thực thi', 'health-review': 'Sức khỏe và điểm mù', detections: 'Phát hiện', evals: 'Đánh giá', report: 'Báo cáo vận hành', supervisory: 'Đề xuất hiệu chỉnh', policy: 'Chính sách', forms: 'Biểu mẫu' };
function navLink(v, label, ico, q = {}, nested = false) { const active = view === v && Object.entries(q).every(([k, x]) => args.get(k) === x); const b = B('', () => go(v, q), 'nav-link' + (active ? ' active' : '') + (nested ? ' p2-leaf' : '')); b.append(icon(ico), N('span', 'nav-text', label)); if (active)
    b.setAttribute('aria-current', 'page'); return b; }
function navGroup(key, label, ico, children) { const wrapper = N('div', 'p2-nav-group'), b = B('', () => { groupOpen.has(key) ? groupOpen.delete(key) : groupOpen.add(key); navigation(); }, 'nav-link p2-group'); b.append(icon(ico), N('span', 'nav-text', label), N('span', 'p2-nav-chevron', groupOpen.has(key) ? '⌄' : '›')); b.setAttribute('aria-expanded', String(groupOpen.has(key))); wrapper.append(b); if (groupOpen.has(key)) {
    const inner = N('div', 'p2-leaves');
    inner.append(...children());
    wrapper.append(inner);
} return wrapper; }
function navRoot(key, label, ico, children) { const wrap = N('div', 'p2-nav-root'), b = B('', () => { rootOpen = rootOpen === key ? '' : key; navigation(); }, 'nav-link p2-root' + (rootOpen === key ? ' active' : '')); b.append(icon(ico), N('span', 'nav-text', label), N('span', 'p2-nav-chevron', rootOpen === key ? '⌄' : '›')); b.setAttribute('aria-expanded', String(rootOpen === key)); wrap.append(b); if (rootOpen === key)
    wrap.append(...children()); return wrap; }
function navigation() {
    const n = clear(el('navLinks'));
    if (!session)
        return;
    const r = session.role;
    if (r === 'customer') {
        for (const [v, i] of [['chat', 'chat'], ['research', 'search'], ['contract', 'doc'], ['draft', 'doc'], ['calc', 'grid'], ['watch', 'clock'], ['mycases', 'folder']])
            n.append(navLink(v, titleMap[v], i));
        el('recentsLabel').parentElement.classList.remove('hide');
        el('recents').classList.remove('hide');
        document.querySelector('.sidebar-divider')?.classList.remove('hide');
    }
    else {
        el('recentsLabel').parentElement.classList.add('hide');
        el('recents').classList.add('hide');
        document.querySelector('.sidebar-divider')?.classList.add('hide');
        n.append(navRoot('work', 'Khung làm việc', 'shield', () => [
            navGroup('work-cases', 'Hồ sơ và công việc', 'folder', () => [navLink('kanban', 'Enterprise Kanban', 'grid', {}, true), navLink('inbox', 'Hộp thư chờ xử lý', 'clock', {}, true), navLink('tasks', 'TASK nội bộ', 'doc', {}, true)]),
            ...(r === 'admin' ? [navGroup('approvals', 'Phê duyệt', 'check', () => [navLink('review', 'Chờ phê duyệt', 'check', {}, true), navLink('execution-ready', 'Sẵn sàng thực thi', 'bolt', {}, true), navLink('evidence-graph', 'Quan hệ bằng chứng', 'search', {}, true)])] : []),
            navGroup('monitor', 'Giám sát', 'grid', () => [navLink('overview', 'Tổng quan hoạt động', 'grid', {}, true), navLink('graph', 'Sơ đồ dữ liệu', 'bolt', {}, true)]),
            navGroup('history', 'Lịch sử', 'clock', () => [navLink('history', 'Lịch sử thực thi', 'clock', {}, true), navLink('audit-history', 'Nhật ký hoạt động', 'doc', {}, true)]),
            ...(r === 'admin' ? [navGroup('gov', 'Quản trị doanh nghiệp', 'user', () => [navLink('employees', 'Nhân viên và phân quyền', 'user', {}, true), navLink('allocations', 'Phân bổ Worker', 'grid', {}, true), navLink('telemetry', 'Chỉ số vận hành', 'grid', {}, true), navLink('status', 'Kết nối hệ thống', 'shield', {}, true)])] : []),
            ...(r === 'soc' ? [navGroup('soc', 'Giám sát và điều tra', 'shield', () => [navLink('alerts', 'Cảnh báo', 'clock', {}, true), navLink('investigations', 'Hồ sơ điều tra', 'folder', {}, true), navLink('retrieval', 'Tra cứu an ninh', 'search', { corpus: 'security' }, true)])] : []),
            ...(r === 'audit' ? [navLink('assessments', 'Kiểm thử và báo cáo', 'doc')] : []),
            ...(r === 'lawyer' ? [navLink('retrieval', 'Legal Research', 'search', { corpus: 'legal' }), navLink('resources', 'Biểu mẫu', 'doc', { kind: 'forms', scope: 'library' })] : []),
            ...(r === 'dev' ? [navLink('documents', 'Kho tài liệu', 'folder'), navLink('retrieval', 'Retrieval Observability', 'search'), navLink('traces', 'Retrieval Trace', 'clock')] : [])
        ]));
        n.append(navRoot('auto', 'Tự động hóa', 'bolt', () => [
            navGroup('agent-auto', 'Agent và điều phối', 'bolt', () => [navLink('agents', 'Agent Profile', 'user', {}, true), navLink('graph', 'Sơ đồ điều phối', 'grid', {}, true), navLink('runs', 'Phiên chạy và truy vết', 'clock', {}, true), navLink('memory', 'Personal Memory', 'doc', {}, true)]),
            navGroup('intel', 'Thông tin tình báo', 'search', () => [navLink('intelligence', 'Thiết lập kênh thu thập', 'folder', {}, true), ...(['soc', 'dev'].includes(r) ? [navLink('collector-history', 'Lịch sử thu thập', 'clock', {}, true)] : [])]),
            navGroup('observability', 'Vận hành và đánh giá', 'grid', () => [navLink('overview', 'Chỉ số hồ sơ', 'grid', {}, true), navLink('health-review', 'Sức khỏe và điểm mù', 'shield', {}, true), navLink('evals', 'Tập kiểm thử', 'check', {}, true), navLink('report', 'Báo cáo vận hành', 'doc', {}, true)]),
            ...(r === 'admin' || r === 'dev' ? [navLink('telemetry', 'Chỉ số vận hành', 'grid')] : []), navLink('status', 'Kết nối hệ thống', 'shield')
        ]));
        n.append(navRoot('data', 'Khung dữ liệu', 'folder', () => [
            navGroup('data-cases', 'Hồ sơ và lịch sử', 'folder', () => [navLink('kanban', 'Hồ sơ công việc', 'folder', {}, true)]),
            navGroup('data-agents', 'Agent', 'user', () => [navLink('agents', 'Danh sách Agent', 'user', {}, true)]),
            ...Object.entries(kinds).map(([k, label]) => navGroup('resource-' + k, label, 'doc', () => [navLink('resources', 'Thư viện', 'doc', { kind: k, scope: 'library' }, true), navLink('resources', 'Tùy chỉnh', 'doc', { kind: k, scope: 'custom' }, true)])),
            ...(r === 'dev' ? [navGroup('data-rag', 'Dữ liệu và RAG', 'search', () => [navLink('documents', 'Kho tài liệu', 'folder', {}, true), navLink('retrieval', 'Truy xuất dữ liệu', 'search', {}, true), navLink('traces', 'Retrieval Trace', 'clock', {}, true), navLink('access', 'Department Access', 'shield', {}, true)])] : []),
            navLink('standards', 'Tiêu chuẩn', 'doc'), navLink('status', 'Tài nguyên và kết nối', 'grid')
        ]));
    }
}
function closeMenus() { el('accountMenu').classList.add('hide'); el('accountToggle').setAttribute('aria-expanded', 'false'); }
function closeDrawer() { el('sidebar').classList.remove('mobile-open'); el('drawerBackdrop').classList.remove('on'); }
function toggleDrawer() { el('sidebar').classList.toggle('mobile-open'); el('drawerBackdrop').classList.toggle('on'); }
function setTheme(theme) { document.documentElement.dataset.theme = theme; localStorage.setItem('lawvn-theme', theme); clear(el('themeBtn')).append(icon(theme === 'dark' ? 'sun' : 'moon')); }
async function switchGrantedRole(r) {
    if (!session || !session.roles.includes(r)) {
        notify('Vai trò chưa được cấp quyền.', true);
        return;
    }
    if (r === session.role) {
        location.assign(pathFor(r));
        return;
    }
    el('lawvn-role-loading').hidden = false;
    closeMenus();
    try {
        const next = await api('/api/auth/role', 'POST', { role: r });
        location.assign(pathFor(next.role));
    }
    catch (e) {
        el('lawvn-role-loading').hidden = true;
        throw e;
    }
}
function roleGrid() {
    if (!session)
        return;
    closeMenus();
    closeDrawer();
    const current = session.role, granted = new Set(session.roles);
    el('app').classList.add('hide');
    el('onboarding').classList.remove('hide');
    el('onboardLayout').classList.remove('welcome-screen');
    const body = clear(el('onboardBody')), footer = clear(el('onboardFooter'));
    const mark = N('div', 'onboard-mark');
    mark.append(icon('user'));
    body.append(mark, N('h1', '', 'Bạn muốn sử dụng hệ thống với vai trò nào?'), N('p', '', 'Chọn vai trò được cấp quyền để mở không gian làm việc.'));
    const grid = N('div', 'role-choice-list');
    grid.id = 'onboardRoles';
    const roleIcons = { customer: 'user', lawyer: 'doc', admin: 'user', audit: 'search', soc: 'shield', dev: 'folder' };
    for (const r of Object.keys(labels)) {
        const tile = B('', async () => { if (r === current) {
            exit();
            return;
        } await switchGrantedRole(r); }, 'role-choice' + (r === current ? ' selected' : ''));
        tile.dataset.role = r;
        tile.disabled = !granted.has(r);
        tile.setAttribute('aria-pressed', String(r === current));
        if (tile.disabled)
            tile.title = 'Vai trò chưa được cấp quyền';
        const symbol = N('span', 'choice-symbol');
        symbol.append(icon(roleIcons[r]));
        const mark = N('span', 'role-check');
        if (r === current)
            mark.append(icon('check'));
        tile.append(symbol, N('span', 'choice-label', labels[r]), mark);
        grid.append(tile);
    }
    const exit = () => { clear(footer); el('onboarding').classList.add('hide'); el('app').classList.remove('hide'); el('accountToggle').focus(); };
    body.append(grid);
    footer.append(B('Quay lại', exit, 'secondary'));
    grid.querySelector('[aria-pressed="true"]')?.focus({ preventScroll: true });
}
function account() {
    if (!session)
        return;
    const b = clear(el('accountToggle'));
    b.append(icon('user'), N('span', 'account-name', labels[session.role]), icon('chevron'));
    const m = clear(el('accountMenu'));
    m.append(N('div', 'popover-title', session.displayName), N('div', 'popover-title', 'Vai trò được cấp'));
    for (const r of session.roles) {
        const x = B('', () => switchGrantedRole(r), 'popover-item');
        x.append(icon('user'), N('span', '', labels[r]), ...(r === session.role ? [icon('check')] : []));
        m.append(x);
    }
    m.append(N('div', 'popover-sep'), B('Chọn vai trò', roleGrid, 'popover-item'), B('Đăng xuất', async () => { await api('/api/auth/logout', 'POST', {}); location.assign('/'); }, 'popover-item'));
}
function loginScreen(message = '') {
    session = null;
    clear(el('onboardFooter'));
    el('app').classList.add('hide');
    el('onboarding').classList.remove('hide');
    const n = clear(el('onboardBody'));
    n.append(N('div', 'p2-login-logo'), N('h1', '', 'Trợ lý pháp luật'), N('p', '', 'Đăng nhập bằng tài khoản đã được cấp quyền.'));
    n.append(form([{ key: 'tenantId', label: 'Đơn vị', value: '', required: false }, { key: 'username', label: 'Tài khoản' }, { key: 'password', label: 'Mật khẩu', type: 'password' }], 'Đăng nhập', async (d) => { const s = await api('/api/auth/login', 'POST', d); location.assign(pathFor(s.role)); }));
    n.append(B('Tìm hiểu về hệ thống Agentic', () => location.assign('/hieu-he-thong/?view=execution#/flow-redecision/1'), 'p2-btn'));
    if (message)
        n.append(notice(message));
    n.append(N('p', 'p2-init-hint', 'Lần đầu cài đặt local: quản trị viên khởi tạo tài khoản bằng INIT-ADMIN.ps1.'));
}
function shell() {
    el('onboarding').classList.add('hide');
    el('app').classList.remove('hide');
    account();
    navigation();
    void updateNotificationBadge();
}
async function refreshRecents() {
    if (session?.role !== 'customer')
        return;
    const d = await api('/api/v2/conversations');
    const n = clear(el('recents'));
    if (!d.items.length)
        n.append(N('div', 'sidebar-label', 'Chưa có cuộc trò chuyện'));
    for (const c of d.items) {
        const row = N('div', 'p2-recent-row'), open = B(c.title, () => { chatId = c.id; go('chat'); }, 'recent-link');
        const edit = B('…', () => { const p = panel('Quản lý hội thoại', form([{ key: 'title', label: 'Tên hội thoại', value: c.title }], 'Đổi tên', async (x) => { await api('/api/v2/conversations/' + c.id, 'PATCH', x); void render(); }), B('Xóa hội thoại', async () => { if (!confirm('Xóa hội thoại này? Hội thoại đã liên kết CASE không thể xóa.'))
            return; await api('/api/v2/conversations/' + c.id, 'DELETE', { confirmed: true }); if (chatId === c.id)
            chatId = ''; go('chat'); })); el('workspacePage').classList.remove('hide'); el('chatShell').classList.add('hide'); clear(el('workspacePage')).append(p); }, 'p2-recent-more');
        edit.setAttribute('aria-label', 'Quản lý ' + c.title);
        row.append(open, edit);
        n.append(row);
    }
}
async function showChat() {
    el('workspacePage').classList.add('hide');
    el('chatShell').classList.remove('hide');
    el('suggestionArea').classList.add('hide');
    el('heroHeading').textContent = 'Xin chào! Tôi là trợ lý pháp luật';
    el('heroSub').textContent = 'Nhập yêu cầu của bạn hoặc /luatsu để gửi hồ sơ tới luật sư.';
    const model = await api('/api/v2/models/status').catch(() => ({ status: 'disconnected' }));
    el('composerHelp').textContent = ['available', 'connected'].includes(model.status) ? 'Tra cứu và tổng hợp nguồn pháp luật bằng Model local.' : 'Tin nhắn được lưu; Model local chưa sẵn sàng.';
    if (!chatId) {
        el('chatIntro').classList.remove('hide');
        el('chatFeed').classList.add('hide');
    }
    else {
        const d = await api('/api/v2/conversations/' + encodeURIComponent(chatId) + '/messages');
        const feed = clear(el('chatFeed'));
        el('chatIntro').classList.add('hide');
        feed.classList.remove('hide');
        if (!d.items.length)
            feed.append(empty('Chưa có tin nhắn.'));
        for (const m of d.items) {
            const row = N('div', 'p2-message' + (m.sourceType !== 'model-generated' && m.authorId === session?.userId ? ' own' : ''));
            row.append(N('small', '', m.sourceType === 'model-generated' ? 'Trợ lý pháp luật' : m.authorId === session?.userId ? 'Bạn' : 'Luật sư'), N('div', 'p2-copy', m.content));
            feed.append(row);
        }
        el('chatView').scrollTop = el('chatView').scrollHeight;
    }
    await refreshRecents();
}
async function ensureChat(title) { if (!chatId) {
    const x = await api('/api/v2/conversations', 'POST', { title: title.slice(0, 80) || 'Cuộc trò chuyện mới' });
    chatId = x.id;
} return chatId; }
async function sendMessage() {
    const input = el('messageInput'), t = input.value.trim();
    if (!t)
        return;
    if (t === '/luatsu' || t.startsWith('/luatsu ')) {
        await ensureChat('Yêu cầu luật sư');
        input.value = '';
        go('escalate');
        return;
    }
    if (t === '/form' || t === '/bieumau') {
        go('draft');
        return;
    }
    const b = el('sendBtn');
    if (b.disabled)
        return;
    b.disabled = true;
    try {
        const id = await ensureChat(t);
        const msg = await api('/api/v2/conversations/' + id + '/messages', 'POST', { content: t });
        input.value = '';
        await showChat();
        const model = await api('/api/v2/models/status').catch(() => null);
        if (t.length <= 1000 && model && ['available', 'connected'].includes(model.status)) {
            el('composerHelp').textContent = 'Đang tra cứu nguồn pháp luật…';
            try {
                await api('/api/chat', 'POST', { corpus: 'legal', question: t, conversationId: id, messageId: msg.id, confirmed: true });
                if (chatId === id && view === 'chat')
                    await showChat();
            }
            catch (e) {
                notify(String(e), true);
                if (view === 'chat')
                    el('composerHelp').textContent = 'Không tạo được phản hồi từ Model. Tin nhắn đã được lưu.';
            }
        }
    }
    finally {
        b.disabled = false;
    }
}
async function escalation(page) {
    const cid = await ensureChat('Yêu cầu luật sư');
    page.append(panel('Gửi yêu cầu luật sư', notice('Nội dung yêu cầu và tối đa 1.000 tin nhắn gần nhất hiện có trong hội thoại chỉ được cấp cho luật sư đúng chuyên môn sau khi tiếp nhận. Tin nhắn phát sinh sau đó không tự động được chia sẻ.'), form([{ key: 'specialization', label: 'Chuyên môn', type: 'select', options: specs }, { key: 'title', label: 'Tiêu đề' }, { key: 'content', label: 'Nội dung yêu cầu', type: 'textarea' }, { key: 'confirmed', label: 'Tôi xác nhận gửi yêu cầu và phạm vi hội thoại hiện tại', type: 'checkbox' }], 'Tạo CASE', async (d) => { await api('/api/v2/customer/escalations', 'POST', { ...d, conversationId: cid }); notify('Đã tạo CASE'); go('mycases'); })));
}
async function kanban(page, customer = false, inbox = false) {
    const query = week ? '?week=' + encodeURIComponent(week) : '';
    const data = inbox ? await api('/api/v2/inbox') : await api('/api/v2/cases' + query), rows = (inbox ? data.cases : data.items).filter((x) => !args.get('status') || x.status === args.get('status'));
    const top = N('div', 'p2-toolbar');
    if (!customer && !inbox) {
        const w = N('input');
        w.type = 'week';
        w.value = data.week;
        w.setAttribute('aria-label', 'Tuần CASE');
        w.onchange = () => { week = w.value; void render(); };
        top.append(N('span', '', data.week), w);
    }
    if (session?.role === 'admin' && !customer && !inbox)
        top.append(B('Tạo CASE', () => { const p = panel('Giao công việc', form([{ key: 'recipientRole', label: 'Phòng ban', type: 'select', options: roleOpts }, { key: 'title', label: 'Tiêu đề' }, { key: 'content', label: 'Nội dung', type: 'textarea' }, { key: 'priority', label: 'Ưu tiên', type: 'select', options: [['normal', 'Bình thường'], ['high', 'Cao'], ['low', 'Thấp']] }, { key: 'specialization', label: 'Chuyên môn (luật sư)', type: 'select', required: false, options: [['', 'Không chỉ định'], ...specs] }], 'Lưu CASE', async (d) => { await api('/api/v2/cases', 'POST', d); notify('Đã lưu CASE'); void render(); })); page.prepend(p); }, 'p2-btn primary'));
    page.append(top);
    const card = (c) => { const actions = [B('Sơ đồ', () => go('graph', { caseId: c.id }))]; if (c.canViewContent)
        actions.push(B('Mở hồ sơ', () => go('case', { id: c.id }))); if (c.canAccept)
        actions.push(B('Tiếp nhận', async () => { await api('/api/v2/cases/' + c.id + '/accept', 'POST', {}); notify('Đã tiếp nhận'); go('case', { id: c.id }); }, 'p2-btn primary')); if (session?.role === 'admin' && c.status === 'pending' && !c.handlerId)
        actions.push(B('Phân công', async () => { const users = await api('/api/v2/admin/users'); const opts = users.items.filter((u) => !u.disabled && u.roles.includes(c.recipientRole) && (!c.specialization || u.specializations.includes(c.specialization))).map((u) => [u.id, u.displayName]); if (!opts.length) {
            notify('Chưa có nhân viên phù hợp', true);
            return;
        } page.prepend(panel('Phân công ' + c.code, form([{ key: 'handlerId', label: 'Người xử lý', type: 'select', options: opts }], 'Xác nhận', async (d) => { await api('/api/v2/cases/' + c.id + '/assign', 'POST', d); void render(); }))); })); if (session?.role === 'admin' && c.status === 'waiting_review')
        actions.push(B('Duyệt hoàn tất', async () => { if (confirm('Phê duyệt hoàn tất CASE?')) {
            await api('/api/v2/cases/' + c.id + '/status', 'POST', { status: 'completed' });
            void render();
        } })); const x = record(c.code + ' · ' + c.title, [labels[c.recipientRole] || c.department, c.createdAt?.slice(0, 10), c.handlerId ? 'Đã có người xử lý' : 'Chưa có người xử lý'].filter(Boolean).join(' · '), actions); x.prepend(badge(c.status)); return x; };
    if (customer || inbox) {
        const s = panel(customer ? 'Hồ sơ của tôi' : 'CASE cần xử lý');
        if (!rows.length)
            s.append(empty());
        for (const c of rows)
            s.append(card(c));
        page.append(s);
    }
    else {
        const board = N('div', 'p2-kanban');
        for (const status of ['pending', 'assigned', 'working', 'waiting_review', 'completed']) {
            const col = N('section', 'p2-column'), rr = rows.filter(c => c.status === status);
            col.append(N('h3', '', stateLabels[status] + ' · ' + rr.length));
            if (!rr.length)
                col.append(empty());
            for (const c of rr)
                col.append(card(c));
            board.append(col);
        }
        page.append(board);
    }
    if (inbox) {
        const s = panel('TASK đang chờ');
        for (const t of data.tasks || [])
            s.append(taskCard(t));
        if (!data.tasks?.length)
            s.append(empty());
        page.append(s);
    }
}
function taskCard(t) {
    const actions = [];
    if (session?.role === 'admin' && t.status === 'pending') {
        actions.push(B('Duyệt thành CASE', async () => { if (confirm('Chính thức hóa TASK này thành CASE?')) {
            await api('/api/v2/tasks/' + t.id + '/approve', 'POST', {});
            notify('Đã tạo CASE');
            void render();
        } }, 'p2-btn primary'), B('Từ chối', async () => { if (confirm('Từ chối TASK này?')) {
            await api('/api/v2/tasks/' + t.id + '/reject', 'POST', {});
            void render();
        } }));
    }
    const x = record(t.title, labels[t.recipientRole] + ' · ' + (t.content ?? 'Nội dung được hạn chế') + (t.createdCaseId ? '\nĐã tạo CASE liên kết' : ''), actions);
    x.prepend(badge(t.status));
    return x;
}
async function tasks(page) {
    const d = await api('/api/v2/tasks');
    page.append(panel('Gửi yêu cầu nội bộ', form([{ key: 'recipientRole', label: 'Người nhận theo vai trò', type: 'select', options: roleOpts, value: args.get('recipientRole') || 'lawyer' }, { key: 'title', label: 'Tiêu đề' }, { key: 'content', label: 'Lời giao việc nguyên văn', type: 'textarea' }, { key: 'sourceCaseId', label: 'CASE nguồn (nếu có)', value: args.get('sourceCaseId') || '', required: false }], 'Gửi TASK', async (x) => { if (!x.sourceCaseId)
        delete x.sourceCaseId; await api('/api/v2/tasks', 'POST', x); notify('Đã lưu TASK'); void render(); })));
    const s = panel('Danh sách TASK');
    if (!d.items.length)
        s.append(empty());
    for (const t of d.items)
        s.append(taskCard(t));
    page.append(s);
}
async function casePage(page) {
    const id = args.get('id');
    if (!id)
        throw Error('Chưa chọn CASE');
    const c = await api('/api/v2/cases/' + id), s = panel(c.code + ' · ' + c.title, badge(c.status), N('div', 'p2-copy', c.content || ''));
    for (const m of c.messages || [])
        s.append(record(m.authorId === session?.userId ? 'Bạn' : 'Nội dung hội thoại', m.content));
    if (c.status === 'working' && c.handlerId === session?.userId) {
        s.append(B('Gửi xét duyệt', async () => { await api('/api/v2/cases/' + id + '/status', 'POST', { status: 'waiting_review' }); void render(); }));
        s.append(B('Chuyển yêu cầu nội bộ', () => go('tasks', { sourceCaseId: id })));
    }
    s.append(B('Xem quan hệ CASE', () => go('graph', { caseId: id })));
    page.append(s);
    if (c.contextStatus === 'legacy-unavailable')
        s.append(notice('Hồ sơ cũ chưa có snapshot hội thoại được cấp phép. Không tự động mở lịch sử hội thoại.'));
    if (c.recipientRole === 'lawyer' && (session?.role === 'customer' || session?.role === 'lawyer'))
        await caseFiles(page, id);
    if (session?.role === 'customer')
        return;
    const ev = await api('/api/v2/cases/' + id + '/evidence'), e = panel('Evidence');
    if (!ev.items.length)
        e.append(empty());
    for (const x of ev.items)
        e.append(record(x.title, x.content, [badge(x.verificationStatus)]));
    e.append(form([{ key: 'title', label: 'Tên bằng chứng' }, { key: 'content', label: 'Quan sát thủ công', type: 'textarea' }, { key: 'sourceUrl', label: 'Nguồn HTTPS', required: false }], 'Lưu Evidence', async (x) => { await api('/api/v2/cases/' + id + '/evidence', 'POST', x); void render(); }));
    page.append(e);
    if (session?.role === 'lawyer' && c.status === 'working' && c.handlerId === session.userId) {
        const g = await api('/api/v2/cases/' + id + '/guest').catch(() => null);
        if (g) {
            const p = panel('Giao tiếp khách hàng /guest', form([{ key: 'content', label: 'Nội dung phản hồi', type: 'textarea' }], 'Lưu bản nháp', async (x) => { await api('/api/v2/cases/' + id + '/guest', 'POST', x); void render(); }));
            for (const x of g.items)
                p.append(record(stateLabels[x.status] || x.status, x.content, x.status === 'draft' ? [B('Chỉnh sửa', () => p.append(form([{ key: 'content', label: 'Nội dung chỉnh sửa', type: 'textarea', value: x.content }], 'Cập nhật', async (y) => { await api('/api/v2/cases/' + id + '/guest/' + x.id + '/draft', 'PATCH', { ...y, expectedContent: x.content }); void render(); }))), B('Duyệt và gửi', async () => { if (confirm('Gửi đúng nội dung này tới khách hàng trong CASE?\n\n' + x.content)) {
                        await api('/api/v2/cases/' + id + '/guest/' + x.id + '/send', 'POST', { confirmed: true, content: x.content });
                        void render();
                    } }, 'p2-btn primary')] : []));
            page.append(p);
        }
    }
}
async function employees(page) {
    const d = await api('/api/v2/admin/users');
    const p = panel('Cấp tài khoản và quyền', form([{ key: 'username', label: 'Tài khoản' }, { key: 'displayName', label: 'Tên hiển thị' }, { key: 'password', label: 'Mật khẩu ban đầu (ít nhất 12 ký tự)', type: 'password' }, { key: 'role', label: 'Vai trò', type: 'select', options: Object.entries(labels).filter(([k]) => k !== 'admin') }, { key: 'department', label: 'Phòng ban' }, { key: 'specialization', label: 'Chuyên môn luật sư', type: 'select', options: [['', 'Không chỉ định'], ...specs], required: false }], 'Tạo tài khoản', async (x) => { await api('/api/v2/admin/users', 'POST', { username: x.username, password: x.password, displayName: x.displayName, department: x.department, roles: [x.role], specializations: x.role === 'lawyer' && x.specialization ? [x.specialization] : [] }); notify('Đã tạo tài khoản'); void render(); }));
    page.append(p);
    const s = panel('Nhân viên');
    for (const u of d.items) {
        s.append(record(u.displayName + ' · ' + u.roles.map((r) => labels[r]).join(', '), u.department + (u.disabled ? ' · Đã đình chỉ' : ''), u.id === session?.userId || u.roles.includes('admin') ? [] : [B(u.disabled ? 'Khôi phục' : 'Đình chỉ', async () => { if (confirm('Xác nhận thay đổi quyền truy cập?')) {
                await api('/api/v2/admin/users/' + u.id, 'PATCH', { disabled: !u.disabled });
                void render();
            } }), B('Cập nhật quyền', () => { page.prepend(panel('Cập nhật ' + u.displayName, form([{ key: 'role', label: 'Vai trò', type: 'select', options: u.roles.includes('customer') ? [['customer', 'Khách hàng']] : roleOpts.filter(([k]) => k !== 'admin'), value: u.roles[0] }, { key: 'specialization', label: 'Chuyên môn luật sư', type: 'select', options: [['', 'Không chỉ định'], ...specs], value: u.specializations[0] || '', required: false }], 'Lưu quyền', async (x) => { await api('/api/v2/admin/users/' + u.id, 'PATCH', { roles: [x.role], specializations: x.role === 'lawyer' && x.specialization ? [x.specialization] : [] }); void render(); }))); })]));
    }
    page.append(s);
}
function workflowBuilder() {
    const p = panel('Thiết kế Workflow', notice('Cấu hình các bước, dependency và tiêu chí; chưa kết nối Runtime.'));
    const steps = [];
    const list = N('div');
    const draw = () => { clear(list); for (const [i, x] of steps.entries())
        list.append(record(x.id + ' · ' + x.title, 'Dependency: ' + (x.dependsOn.join(', ') || 'Không') + '\\nTiêu chí: ' + x.criteria.join('; '), [B('Bỏ bước', () => { steps.splice(i, 1); draw(); })])); };
    p.append(list, form([{ key: 'id', label: 'Mã bước (không dấu, không khoảng trắng)' }, { key: 'title', label: 'Tên bước' }, { key: 'instructions', label: 'Hướng dẫn', type: 'textarea' }, { key: 'dependsOn', label: 'Mã bước phụ thuộc, cách nhau bởi dấu phẩy', required: false }, { key: 'criteria', label: 'Tiêu chí nghiệm thu, mỗi dòng một tiêu chí', type: 'textarea' }], 'Thêm bước', async (x) => { if (steps.some(y => y.id === x.id))
        throw Error('Mã bước đã tồn tại'); steps.push({ id: String(x.id), title: String(x.title), instructions: String(x.instructions), dependsOn: x.dependsOn.split(',').map((y) => y.trim()).filter(Boolean), criteria: x.criteria.split('\\n').map((y) => y.trim()).filter(Boolean) }); draw(); }), form([{ key: 'name', label: 'Tên Workflow' }, { key: 'description', label: 'Mô tả', required: false }], 'Lưu Workflow', async (x) => { if (!steps.length)
        throw Error('Chưa có bước'); await api('/api/v2/resources', 'POST', { kind: 'workflows', ...x, content: JSON.stringify({ format: 'lawvn-workflow-v1', steps }) }); void render(); }));
    return p;
}
async function resources(page) {
    const k = args.get('kind') || 'skills', scope = args.get('scope') || 'library', d = await api('/api/v2/resources?kind=' + encodeURIComponent(k) + '&scope=' + encodeURIComponent(scope));
    const toolbar = N('div', 'p2-toolbar');
    toolbar.append(B('Thư viện', () => go('resources', { kind: k, scope: 'library' }), scope === 'library' ? 'p2-btn primary' : 'p2-btn'), B('Tùy chỉnh', () => go('resources', { kind: k, scope: 'custom' }), scope === 'custom' ? 'p2-btn primary' : 'p2-btn'));
    page.append(toolbar);
    if (scope === 'library')
        await referenceCatalogPage(page, k);
    const s = panel(kinds[k] + ' · ' + (scope === 'library' ? 'Thư viện của đơn vị' : 'Tùy chỉnh'));
    if (!d.items.length)
        s.append(empty(scope === 'library' ? 'Chưa có tài nguyên thư viện được nhập và duyệt.' : 'Chưa có tài nguyên cá nhân.'));
    for (const x of d.items)
        s.append(record(x.name, 'Phiên bản ' + x.version + ' · ' + (stateLabels[x.approvalStatus] || x.approvalStatus), [B('Chi tiết', async () => { const o = await api('/api/v2/resources/' + x.id), h = await api('/api/v2/resources/' + x.id + '/versions'); const box = panel(o.name, N('div', 'p2-copy', o.content)); if (o.lineage)
                box.append(provenanceDetails(o.lineage.provenance, o.lineage.referenceContentSha256)); if (scope === 'custom') {
                box.append(form([{ key: 'name', label: 'Tên', value: o.name }, { key: 'description', label: 'Mô tả', value: o.description, required: false }, { key: 'content', label: 'Nội dung', type: 'textarea', value: o.content }], 'Lưu phiên bản', async (y) => { await api('/api/v2/resources/' + o.id, 'PATCH', { ...y, expectedVersion: o.version }); void render(); }));
                for (const v of h.items)
                    box.append(record('Version ' + v.version, v.content, [B('Khôi phục phiên bản', async () => { await api('/api/v2/resources/' + o.id + '/restore', 'POST', { expectedVersion: o.version, version: v.version }); void render(); })]));
            }
            else
                box.append(B('Tạo bản tùy chỉnh', async () => { await api('/api/v2/resources', 'POST', { kind: k, name: o.name + ' (bản cá nhân)', description: o.description, sourceResourceId: o.id }); go('resources', { kind: k, scope: 'custom' }); })); page.prepend(box); })]));
    if (scope === 'library' && session?.role === 'admin')
        s.append(form([{ key: 'name', label: 'Tên mẫu dùng chung' }, { key: 'description', label: 'Mô tả', required: false }, { key: 'content', label: 'Nội dung mẫu (không chứa dữ liệu riêng tư)', type: 'textarea' }, { key: 'confirmed', label: 'Xác nhận chia sẻ cấu hình với đơn vị', type: 'checkbox' }], 'Thêm mẫu thư viện', async (x) => { await api('/api/v2/resources/library', 'POST', { ...x, kind: k }); void render(); }));
    if (scope === 'custom' && k === 'workflows')
        s.append(workflowBuilder());
    if (scope === 'custom')
        s.append(form([{ key: 'name', label: 'Tên tài nguyên' }, { key: 'description', label: 'Mô tả', required: false }, { key: 'content', label: 'Nội dung cấu hình', type: 'textarea' }], 'Tạo phiên bản 1', async (x) => { await api('/api/v2/resources', 'POST', { ...x, kind: k }); void render(); }));
    page.append(s);
}
async function referenceDetail(page, id, offset = 0, chunkId = '') {
    const d = await api(chunkId ? '/api/v2/reference-chunks/' + encodeURIComponent(chunkId) : '/api/v2/reference-documents/' + encodeURIComponent(id) + '?offset=' + offset + '&limit=30');
    const p = panel(d.title, notice('Mã gốc: ' + d.externalId + ' · ' + d.totalChunks + ' đoạn · ' + d.verificationStatus), notice('Nguồn: ' + (d.sourceUrl || 'Chưa có URL trong hồ sơ gốc')), B('Quay lại', () => void render()));
    if (chunkId)
        p.append(B('Xem toàn bộ tài liệu', () => referenceDetail(page, id)));
    for (const x of d.items)
        p.append(record(x.provisionRef || ('Đoạn ' + x.ordinal), x.content + '\\n' + x.effectiveStatus + ' · ' + x.verificationStatus));
    const nav = N('div', 'p2-actions');
    if (!chunkId && offset > 0)
        nav.append(B('Trang trước', () => referenceDetail(page, id, Math.max(0, offset - 30))));
    if (!chunkId && offset + d.items.length < d.totalChunks)
        nav.append(B('Trang sau', () => referenceDetail(page, id, offset + 30)));
    p.append(nav);
    clear(page).append(p);
}
async function referenceList(page, cp, offset = 0) {
    const d = await api('/api/v2/reference-documents?corpus=' + cp + '&offset=' + offset + '&limit=50');
    const p = panel('Kho tham chiếu ' + (cp === 'legal' ? 'pháp luật' : 'an ninh'), notice(d.documents + ' tài liệu · ' + d.chunks + ' đoạn được lập chỉ mục. Dữ liệu nguồn nhập, chỉ đọc.'));
    for (const x of d.items)
        p.append(record(x.title, x.externalId + ' · ' + x.verificationStatus, [B('Xem nội dung', () => referenceDetail(page, x.id))]));
    if (offset > 0)
        p.append(B('Trang trước', () => referenceList(page, cp, Math.max(0, offset - 50))));
    if (offset + d.items.length < d.documents)
        p.append(B('Trang sau', () => referenceList(page, cp, offset + 50)));
    const old = page.querySelector('#public-reference-panel');
    p.id = 'public-reference-panel';
    if (old)
        old.replaceWith(p);
    else
        page.append(p);
}
async function documents(page) {
    const cp = args.get('corpus') || 'legal', d = await api('/api/v2/documents?corpus=' + cp);
    page.append(panel('Dual RAG', notice('Legal và Security tách corpus. Kho tham chiếu nhập chỉ đọc; tài liệu tự tạo riêng theo tenant vẫn ở staging/unverified.'), B('Legal RAG', () => go('documents', { corpus: 'legal' })), B('Security RAG', () => go('documents', { corpus: 'security' })), form([{ key: 'title', label: 'Tên tài liệu' }, { key: 'sourceUrl', label: 'URL nguồn HTTPS' }, { key: 'content', label: 'Nội dung tài liệu', type: 'textarea' }, { key: 'metadata', label: 'Metadata (JSON)', type: 'textarea', value: '{}' }], 'Lưu tài liệu', async (x) => { let md; try {
        md = JSON.parse(x.metadata);
    }
    catch {
        throw Error('Metadata phải là JSON hợp lệ');
    } await api('/api/v2/documents', 'POST', { title: x.title, sourceUrl: x.sourceUrl, content: x.content, metadata: md, corpus: cp }); void render(); })));
    const s = panel('Tài liệu · ' + cp);
    for (const x of d.items)
        s.append(record(x.title, x.sourceUrl + '\n' + x.classification + ' · ' + x.effectiveStatus, [B('Chỉnh metadata', () => page.prepend(panel(x.title, form([{ key: 'sourceUrl', label: 'URL nguồn', value: x.sourceUrl }, { key: 'metadata', label: 'Metadata JSON', type: 'textarea', value: JSON.stringify(x.metadata, null, 2) }], 'Cập nhật', async (y) => { await api('/api/v2/documents/' + x.id, 'PATCH', { sourceUrl: y.sourceUrl, metadata: JSON.parse(y.metadata), expectedSha256: x.sha256 }); void render(); }))))]));
    if (!d.items.length)
        s.append(empty());
    page.append(s);
    await referenceList(page, cp);
}
async function retrieval(page, cp) {
    if (!session || !['customer', 'lawyer', 'soc', 'dev'].includes(session.role))
        throw Error('Không có quyền truy xuất corpus.');
    const allowed = session.role === 'dev' ? [['legal', 'Pháp luật'], ['security', 'An toàn thông tin']] : session.role === 'soc' ? [['security', 'An toàn thông tin']] : [['legal', 'Pháp luật']];
    const selected = allowed.find(x => x[0] === (cp || args.get('corpus')))?.[0] || allowed[0][0];
    const results = panel('Kết quả truy xuất', empty('Nhập truy vấn để tìm kiếm.'));
    const fields = [...(allowed.length > 1 ? [{ key: 'corpus', label: 'Kho dữ liệu', type: 'select', options: allowed, value: selected }] : []), { key: 'q', label: 'Từ khóa hoặc câu hỏi' }];
    const scope = allowed.length === 1 ? notice('Kho truy xuất: ' + allowed[0][1]) : notice('Chọn kho dữ liệu theo quyền được cấp.');
    const model = await api('/api/v2/models/status').catch(() => ({ status: 'disconnected' }));
    page.append(panel('Tra cứu', scope, form(fields, 'Tìm kiếm', async (x) => {
        const corpus = allowed.length === 1 ? selected : x.corpus;
        const d = await api('/api/v2/retrieval?corpus=' + corpus + '&q=' + encodeURIComponent(x.q));
        results.replaceChildren(N('h2', '', 'Kết quả · ' + d.count));
        if (!d.items.length)
            results.append(empty('Không có nguồn phù hợp đã được phép.'));
        for (const y of d.items) {
            const actions = [];
            if (y.sourceType === 'imported-public-reference')
                actions.push(B('Xem tài liệu', () => referenceDetail(page, y.id, 0, y.chunkId || '')));
            results.append(record(y.title + (y.provisionRef ? ' · ' + y.provisionRef : ''), y.content + '\\nNguồn: ' + (y.sourceUrl || 'Chưa có URL trong hồ sơ gốc') + '\\n' + y.verificationStatus, actions));
        }
        results.append(notice('Trace: ' + d.traceId + ' · ' + d.method + ' · ' + Math.round(d.latencyMs) + ' ms · ' + (d.rerankerStatus || '')));
        if (['available', 'connected'].includes(model.status) && d.items.length)
            results.prepend(B('Tổng hợp bằng Model local', async () => { const ans = await api('/api/chat', 'POST', { corpus, question: x.q, confirmed: true }); const p = panel('Tổng hợp nguồn tham chiếu', N('div', 'p2-copy', ans.answer)); for (const y of ans.citations || [])
                p.append(record(y.ref + ' · ' + y.title, y.provisionRef + '\\n' + y.sourceUrl, [B('Xem tài liệu', () => referenceDetail(page, y.documentId, 0, y.chunkId))])); results.prepend(p); }, 'p2-btn primary'));
    })), results);
}
async function traces(page) { const d = await api('/api/v2/retrieval-traces'); const s = panel('Retrieval Trace'); for (const x of d.items)
    s.append(record(x.corpus + ' · ' + x.method, x.query + ' · ' + x.resultCount + ' kết quả · ' + Number(x.latencyMs).toFixed(2) + ' ms\n' + x.documentIds)); if (!d.items.length)
    s.append(empty()); page.append(s); }
async function assessments(page) { const d = await api('/api/v2/assessments'); page.append(panel('Tạo hồ sơ kiểm thử', notice('Hồ sơ nhập thủ công và kiểm tra integrity local là hai nguồn evidence riêng.'), form([{ key: 'title', label: 'Tiêu đề' }, { key: 'caseId', label: 'CASE được giao (ID)', required: false }, { key: 'scope', label: 'Phạm vi', type: 'textarea' }, { key: 'authorization', label: 'Căn cứ cấp phép', type: 'textarea' }, { key: 'evidence', label: 'Evidence thủ công', type: 'textarea', required: false }, { key: 'report', label: 'Báo cáo', type: 'textarea', required: false }], 'Lưu hồ sơ kiểm thử', async (x) => { await api('/api/v2/assessments', 'POST', x); void render(); }))); const s = panel('Danh sách hồ sơ kiểm thử'); if (!d.items.length)
    s.append(empty()); for (const a of d.items)
    s.append(record(a.title, a.scope + '\n' + a.evidence + '\n' + a.report, [B('Kiểm tra integrity local', async () => { if (confirm('Chạy kiểm tra read-only của LAWVN?')) {
            const r = await api('/api/v2/runtime/audit/checks', 'POST', { assessmentId: a.id, confirmed: true });
            page.prepend(panel('Kết quả kiểm tra local', record(r.status, JSON.stringify(r.evidence, null, 2))));
        } }), B('Chỉnh sửa', () => page.prepend(panel(a.title, form([{ key: 'evidence', label: 'Evidence', type: 'textarea', value: a.evidence, required: false }, { key: 'report', label: 'Báo cáo', type: 'textarea', value: a.report, required: false }], 'Lưu', async (x) => { await api('/api/v2/assessments/' + a.id, 'PATCH', { ...x, expectedVersion: a.version }); void render(); }))))])); page.append(s); }
async function agents(page) { const d = await api('/api/v2/agent-profiles'); page.append(panel('Agent Profile', notice('Agent Profile lưu cấu hình. Phiên chạy RAG local yêu cầu cấp quyền Worker, Model và kho dữ liệu từ Quản lý.'), form([{ key: 'name', label: 'Tên Agent' }, { key: 'agentType', label: 'Loại Agent', type: 'select', options: [['personal_orchestrator', 'Personal Adaptive Orchestrator'], ['stateless_worker', 'Stateless Single Agent Worker']] }, { key: 'instructions', label: 'Hướng dẫn và Task Contract', type: 'textarea' }], 'Lưu Agent Profile', async (x) => { await api('/api/v2/agent-profiles', 'POST', x); void render(); }))); const p = panel('Danh sách Agent'); for (const x of d.items)
    p.append(record(x.name, x.agent_type + ' · v' + x.version + '\n' + x.instructions, [...(['lawyer', 'soc', 'dev'].includes(session?.role || '') ? [B('Chạy truy xuất', () => page.prepend(panel('Chạy ' + x.name, form([{ key: 'corpus', label: 'Kho dữ liệu', type: 'select', options: session?.role === 'dev' ? [['legal', 'Pháp luật'], ['security', 'An toàn thông tin']] : session?.role === 'soc' ? [['security', 'An toàn thông tin']] : [['legal', 'Pháp luật']] }, { key: 'question', label: 'Câu hỏi' }, { key: 'confirmed', label: 'Xác nhận chạy local chỉ đọc', type: 'checkbox' }], 'Chạy Agent', async (y) => { const r = await api('/api/v2/runs', 'POST', { ...y, profileId: x.id }); page.prepend(panel('Kết quả thực thi', N('div', 'p2-copy', r.answer.answer), record('Run ID', r.id))); }))))] : []), B('Gắn tài nguyên', async () => { const [v, r] = await Promise.all([api('/api/v2/profile-bindings/' + x.id), api('/api/v2/resources')]); const box = panel('Tài nguyên đã gắn · ' + x.name, notice('Ghim phiên bản cấu hình; không cấp quyền thực thi.')); const selected = new Map(v.items.map((y) => [y.resourceId, y.resourceVersion])); for (const y of r.items) {
            const l = N('label', 'p2-binding-option'), ck = N('input');
            ck.type = 'checkbox';
            ck.checked = selected.has(y.id);
            ck.onchange = () => ck.checked ? selected.set(y.id, y.version) : selected.delete(y.id);
            l.append(ck, N('span', '', y.name + ' · ' + y.kind + ' · v' + (selected.get(y.id) ?? y.version)));
            box.append(l);
        } box.append(B('Lưu phiên bản tài nguyên', async () => { await api('/api/v2/profile-bindings/' + x.id, 'PUT', { expectedVersion: v.profileVersion, bindings: [...selected].map(([resourceId, resourceVersion]) => ({ resourceId, resourceVersion })) }); void render(); }, 'p2-btn primary')); page.prepend(box); })])); if (!d.items.length)
    p.append(empty()); page.append(p); }
async function cloudCTIPage(page) {
    if (!session || !['soc', 'admin', 'dev'].includes(session.role))
        return;
    const p = panel('Cloud CTI', notice('Nguồn D1 công khai qua private InfrastructureRead. Không phải SIEM alert hoặc xác minh khai thác.'));
    page.append(p);
    try {
        const d = await api('/api/v2/cloud/cti/sources');
        for (const x of d.items)
            p.append(record(x.provider, x.verification + ' · ' + (x.record_count ?? '—') + ' hồ sơ · ' + (x.last_success || 'Chưa xác minh'), [B('Đọc bản ghi', () => loadRecords(x.provider, ''))]));
        p.append(notice('Correlation: ' + d.correlationId));
    }
    catch (e) {
        p.append(notice('Cloud CTI chưa kết nối được hoặc chưa có quyền đọc. Không dùng kết quả thay thế.'));
        return;
    }
    async function loadRecords(provider, after) {
        const q = new URLSearchParams({ provider, limit: '25', after }), r = await api('/api/v2/cloud/cti/records?' + q), z = panel(provider + ' · Nguồn Cloud', notice('Snapshot SHA-256: ' + r.source_snapshot_sha256 + ' · Correlation: ' + r.correlationId));
        for (const x of r.items) {
            const actions = [];
            if (session?.role === 'soc')
                actions.push(B('Gắn vào Investigation', async () => {
                    const list = await api('/api/v2/soc/investigations'), opts = list.items.map((v) => [v.id, v.title]);
                    if (!opts.length) {
                        notify('Tạo hồ sơ điều tra được cấp quyền trước.', true);
                        return;
                    }
                    page.prepend(panel('Tham chiếu ' + x.source_id, form([{ key: 'investigationId', label: 'Investigation', type: 'select', options: opts }, { key: 'confirmed', label: 'Xác nhận lưu tham chiếu công khai', type: 'checkbox' }], 'Lưu liên kết', async (y) => {
                        const a = await api('/api/v2/cloud/cti/investigations/' + encodeURIComponent(y.investigationId) + '/links', 'POST', { provider, sourceId: x.source_id, sourceHash: x.content_sha256, snapshotHash: r.source_snapshot_sha256, after, limit: 25, confirmed: y.confirmed });
                        notify(a.duplicate ? 'Tham chiếu đã tồn tại.' : 'Đã lưu liên kết nguồn CTI.');
                        go('investigations');
                    })));
                }));
            z.append(record(x.source_id, JSON.stringify(x.data, null, 2) + '\n' + x.observed_at + '\nSHA-256: ' + x.content_sha256, actions));
        }
        if (!r.items.length)
            z.append(empty('Không có bản ghi trong trang nguồn này.'));
        if (r.next_cursor)
            z.append(B('Trang sau', () => loadRecords(provider, r.next_cursor)));
        page.prepend(z);
    }
}
async function ctiLinks(page, id) {
    const d = await api('/api/v2/cloud/cti/investigations/' + encodeURIComponent(id) + '/links'), p = panel('Tham chiếu Cloud CTI đã lưu', notice('External intelligence; không phải bằng chứng native detection.'));
    for (const x of d.items)
        p.append(record(x.provider + ' · ' + x.source_id, JSON.stringify(x.data, null, 2) + '\nNguồn: ' + x.source_hash + '\nSnapshot: ' + x.snapshot_hash + '\nCorrelation: ' + x.correlation_id + '\n' + x.linked_at));
    if (!d.items.length)
        p.append(empty());
    page.prepend(p);
}
async function intel(page) { const d = await api('/api/v2/intelligence/channels'); page.append(panel('Thiết lập kênh thu thập', notice('Kênh được lưu theo chủ sở hữu. Collector hiện hỗ trợ thu thập danh mục CISA KEV công khai theo yêu cầu.'), form([{ key: 'name', label: 'Tên kênh' }, { key: 'topic', label: 'Chủ đề' }, { key: 'keywords', label: 'Từ khóa', required: false }, { key: 'url', label: 'URL HTTPS' }, { key: 'intervalMinutes', label: 'Chu kỳ (phút)', type: 'number', value: 60 }, { key: 'alertCondition', label: 'Điều kiện cảnh báo', required: false }, { key: 'enabled', label: 'Bật kênh', type: 'checkbox', value: true }], 'Lưu cấu hình', async (x) => { await api('/api/v2/intelligence/channels', 'POST', x); void render(); }))); const s = panel('Kênh của tôi'); for (const x of d.items)
    s.append(record(x.name, x.url + ' · ' + x.interval_minutes + ' phút', [...(['dev', 'soc'].includes(session?.role || '') && x.enabled ? [B('Thu thập ngay', async () => { const r = await api('/api/v2/runtime/collector', 'POST', { channelId: x.id, confirmed: true }); page.prepend(panel('Receipt nguồn công khai', record(r.catalogVersion, r.count + ' hồ sơ · ' + r.sha256))); })] : []), B(x.enabled ? 'Tắt kênh' : 'Bật kênh', async () => { await api('/api/v2/intelligence/channels/' + x.id, 'PATCH', { enabled: !x.enabled, expectedVersion: x.version }); void render(); })])); if (!d.items.length)
    s.append(empty()); page.append(s); }
const notificationLabels = { CASE_CREATED: 'CASE mới', CASE_ASSIGNED: 'CASE được phân công', CASE_ACCEPTED: 'CASE đã tiếp nhận', CASE_WAITING_REVIEW: 'CASE chờ duyệt', CASE_COMPLETED: 'CASE hoàn tất', TASK_CREATED: 'Yêu cầu nội bộ mới', TASK_APPROVED: 'TASK đã được duyệt', TASK_REJECTED: 'TASK bị từ chối', GUEST_MESSAGE_SENT: 'Có phản hồi từ luật sư' };
async function updateNotificationBadge() { if (!session)
    return; try {
    const d = await api('/api/v2/notifications');
    const b = el('notificationBtn');
    b.dataset.unread = d.unread ? String(d.unread) : '';
    b.setAttribute('aria-label', 'Thông báo' + (d.unread ? ' · ' + d.unread + ' chưa đọc' : ''));
}
catch {
    el('notificationBtn').dataset.unread = '';
} }
async function notifications(page) {
    const d = await api('/api/v2/notifications'), p = panel('Thông báo', notice('Thông báo từ sự kiện nghiệp vụ đã lưu. Đánh dấu đọc không thay đổi CASE hay TASK.'));
    if (!d.items.length)
        p.append(empty());
    for (const x of d.items)
        p.append(record(notificationLabels[x.eventType] || x.eventType, (x.readAt ? 'Đã đọc' : 'Chưa đọc') + ' · ' + new Date(x.createdAt).toLocaleString('vi-VN'), [B('Mở', () => go(x.objectType === 'case' ? (session?.role === 'customer' ? 'mycases' : 'kanban') : 'tasks')), ...(!x.readAt ? [B('Đánh dấu đã đọc', async () => { await api('/api/v2/notifications/' + x.id + '/read', 'POST', {}); void render(); })] : [])]));
    page.append(p);
}
async function downloadFile(endpoint) { const x = await api(endpoint), raw = atob(x.base64), bytes = Uint8Array.from(raw, c => c.charCodeAt(0)); const url = URL.createObjectURL(new Blob([bytes], { type: 'application/octet-stream' })); const a = N('a'); a.href = url; a.download = x.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
async function attachments(page) {
    const d = await api('/api/v2/attachments'), p = panel('Tài liệu cá nhân', notice('Tệp riêng tư, chưa xác minh nội dung. Không tự gửi sang Model, RAG hoặc CASE. PDF/DOCX/TXT/MD, tối đa 512 KiB/tệp.'));
    const f = N('input');
    f.type = 'file';
    f.accept = '.pdf,.docx,.txt,.md';
    f.setAttribute('aria-label', 'Chọn tài liệu');
    p.append(f, B('Tải lên', async () => { const file = f.files?.[0]; if (!file || file.size < 1 || file.size > d.maxFileBytes)
        throw Error('Chọn tệp hợp lệ không quá 512 KiB'); const b = new Uint8Array(await file.arrayBuffer()); let raw = ''; for (let i = 0; i < b.length; i += 8192)
        raw += String.fromCharCode(...b.subarray(i, i + 8192)); await api('/api/v2/attachments', 'POST', { name: file.name, base64: btoa(raw) }); void render(); }));
    for (const x of d.items)
        p.append(record(x.name, x.sizeBytes + ' byte · ' + x.sha256, [B('Tải xuống', () => downloadFile('/api/v2/attachments/' + x.id)), B('Xóa', async () => { if (confirm('Xóa tài liệu chưa liên kết CASE?')) {
                await api('/api/v2/attachments/' + x.id, 'DELETE', { confirmed: true });
                void render();
            } })]));
    if (!d.items.length)
        p.append(empty());
    page.append(p);
}
async function caseFiles(page, id) {
    const d = await api('/api/v2/case-files/' + id).catch(() => null);
    if (!d)
        return;
    const p = panel('Tài liệu được cấp trong CASE', notice('Chỉ chia sẻ tài liệu đã xác nhận. Không kế thừa quyền khi chuyển tiếp CASE.'));
    for (const x of d.items)
        p.append(record(x.name, x.sizeBytes + ' byte · Chưa xác minh', [B('Tải xuống', () => downloadFile('/api/v2/case-files/' + id + '/' + x.id))]));
    if (!d.items.length)
        p.append(empty());
    if (session?.role === 'customer') {
        const own = await api('/api/v2/attachments'), granted = new Set(d.items.map((x) => x.id));
        const opts = own.items.filter((x) => !granted.has(x.id)).map((x) => [x.id, x.name]);
        p.append(B('Quản lý tài liệu', () => go('attachments')));
        if (opts.length)
            p.append(form([{ key: 'attachmentId', label: 'Tài liệu', type: 'select', options: opts }, { key: 'confirmed', label: 'Xác nhận cấp tài liệu cho luật sư được giao CASE', type: 'checkbox' }], 'Chia sẻ tài liệu', async (x) => { await api('/api/v2/case-files/' + id, 'POST', x); void render(); }));
    }
    page.append(p);
}
async function runtimeRuns(page) {
    const d = await api('/api/v2/runs'), p = panel('Phiên chạy thực tế', notice('Chỉ hiển thị phiên chạy của bạn trong vai trò hiện tại. Không sinh topology hoặc bước giả.'));
    for (const r of d.items)
        p.append(record(r.id, r.status + ' · ' + r.corpus + ' · ' + r.started_at, [B('Xem truy vết', () => go('graph', { runId: r.id })), ...(['lawyer', 'soc', 'dev'].includes(session?.role || '') && ['completed', 'failed'].includes(r.status) ? [B('Gắn vào CASE', async () => { const cs = await api('/api/v2/cases'); const opts = cs.items.filter((x) => x.handlerId === session?.userId && x.canViewContent && x.status === 'working').map((x) => [x.id, x.code + ' · ' + x.title]); if (!opts.length) {
                    notify('Chưa có CASE đang xử lý được cấp quyền.', true);
                    return;
                } page.prepend(panel('Gắn Run vào CASE', form([{ key: 'caseId', label: 'CASE', type: 'select', options: opts }, { key: 'confirmed', label: 'Xác nhận quan hệ', type: 'checkbox' }], 'Lưu liên kết', async (x) => { await api('/api/v2/graph/case-run-links', 'POST', { ...x, runId: r.id }); go('graph', { caseId: x.caseId }); }))); })] : [])]));
    if (!d.items.length)
        p.append(empty('Chưa có phiên chạy thực tế.'));
    page.append(p);
}
async function formsPage(page) {
    const d = await api('/api/v2/runtime/forms'), p = panel('Biểu mẫu', notice('Chỉ sử dụng mẫu thư viện do Quản lý cấp. Nội dung được điền tại máy này, cần kiểm tra trước khi sử dụng.'));
    for (const x of d.items)
        p.append(record(x.name, 'Phiên bản ' + x.version, [B('Điền biểu mẫu', () => page.prepend(panel(x.name, form([...x.fields.map((name) => ({ key: name, label: name, type: 'textarea' })), { key: 'confirmed', label: 'Xác nhận tạo văn bản local', type: 'checkbox' }], 'Tạo văn bản', async (y) => { const { confirmed, ...values } = y; const r = await api('/api/v2/runtime/forms/render', 'POST', { id: x.id, version: x.version, values, confirmed }); const o = renderedFormPanel({ ...r, id: r.recordId }); page.prepend(o); }))))]));
    if (!d.items.length)
        p.append(empty('Chưa có biểu mẫu thư viện phù hợp được Quản lý cấp.'));
    page.append(p);
    const history = await api('/api/v2/generated-forms'), h = panel('Văn bản đã tạo');
    for (const x of history.items)
        h.append(record(x.title, x.createdAt, [B('Mở văn bản', async () => page.prepend(renderedFormPanel(await api('/api/v2/generated-forms/' + x.id))))]));
    if (!history.items.length)
        h.append(empty());
    page.append(h);
}
async function status(page) {
    const d = await api('/api/v2/integrations/status'), p = panel('Trạng thái tích hợp');
    const names = { database: 'Database', cloudDatabase: 'Cloud Database', model: 'Model Gateway', legal: 'Legal RAG', security: 'Security RAG', forms: 'Biểu mẫu', soc: 'SOC Gateway', audit: 'Kiểm thử', n8n: 'n8n', collector: 'Collector', agentRuntime: 'Agent Runtime' };
    for (const x of d.items) {
        const row = N('div', 'p2-status-row');
        row.append(N('strong', '', names[x.name] || x.name), badge(x.status));
        p.append(row);
        if (x.indexedChunks !== undefined)
            p.append(notice(x.indexedChunks + '/' + x.chunks + ' vector · ' + x.embedding + ' · ' + x.reranker));
    }
    page.append(p);
    if (session?.role === 'admin') {
        const out = await api('/api/v2/automation/outbox');
        const e = panel('Outbox', notice('n8n: ' + (stateLabels[out.connectorStatus] || out.connectorStatus)));
        for (const x of out.items)
            e.append(record(x.eventType, x.deliveryStatus + ' · ' + x.createdAt, out.connectorStatus === 'configured' && x.deliveryStatus === 'pending' ? [B('Gửi sự kiện', async () => { if (confirm('Xác nhận gửi metadata sự kiện vào n8n?')) {
                    await api('/api/v2/runtime/n8n/deliver', 'POST', { eventId: x.id, confirmed: true });
                    void render();
                } })] : []));
        if (!out.items.length)
            e.append(empty());
        page.append(e);
    }
}
async function alerts(page) { const d = await api('/api/v2/soc/alerts'); const s = panel('SOC Alert Intake', notice('SOC Gateway ' + (stateLabels[d.connectorStatus] || d.connectorStatus))); if (d.connectorStatus === 'configured')
    s.append(B('Đồng bộ cảnh báo', async () => { if (confirm('Đồng bộ nguồn SOC chỉ đọc đã cấu hình?')) {
        await api('/api/v2/runtime/soc/sync', 'POST', { confirmed: true });
        void render();
    } })); if (!d.items.length)
    s.append(empty('Chưa có Alert từ nguồn được cấp phép.')); for (const a of d.items)
    s.append(record(a.externalId, a.source + ' · ' + a.observedAt)); page.append(s); }
async function investigations(page) {
    const d = await api('/api/v2/soc/investigations');
    page.append(panel('Điều tra thủ công', notice('Nguồn human-created. Không phải Alert SIEM hay kết quả xác minh tự động.'), form([{ key: 'caseId', label: 'ID CASE SOC được giao (nếu có)', required: false }, { key: 'title', label: 'Tên cuộc điều tra' }, { key: 'scope', label: 'Phạm vi', type: 'textarea' }, { key: 'hypothesis', label: 'Giả thuyết', type: 'textarea', required: false }, { key: 'evidence', label: 'Evidence', type: 'textarea', required: false }, { key: 'verdict', label: 'Kết luận thủ công', type: 'textarea', required: false }], 'Lưu hồ sơ điều tra', async (x) => { await api('/api/v2/soc/investigations', 'POST', x); void render(); })));
    const p = panel('Investigation');
    if (!d.items.length)
        p.append(empty());
    for (const x of d.items)
        p.append(record(x.title, x.scope + '\\n' + x.hypothesis + '\\n' + x.evidence + '\\n' + x.verdict, [B('Tham chiếu CTI', () => ctiLinks(page, x.id)), B('Chỉnh sửa', () => page.prepend(panel(x.title, form([{ key: 'hypothesis', label: 'Giả thuyết', type: 'textarea', value: x.hypothesis, required: false }, { key: 'evidence', label: 'Evidence', type: 'textarea', value: x.evidence, required: false }, { key: 'verdict', label: 'Kết luận thủ công', type: 'textarea', value: x.verdict, required: false }], 'Lưu', async (y) => { await api('/api/v2/soc/investigations/' + x.id, 'PATCH', { ...y, expectedVersion: x.version }); void render(); }))))]));
    page.append(p);
}
async function memory(page) {
    const d = await api('/api/v2/personal-memory');
    page.append(panel('Personal Memory', notice('Ghi chú do bạn tạo. Learning runtime chưa kết nối; người khác không được đọc.'), form([{ key: 'title', label: 'Tên ghi nhớ' }, { key: 'content', label: 'Nội dung', type: 'textarea' }], 'Lưu', async (x) => { await api('/api/v2/personal-memory', 'POST', x); void render(); })));
    const p = panel('Ghi nhớ của tôi');
    if (!d.items.length)
        p.append(empty());
    for (const x of d.items)
        p.append(record(x.title, x.content, [B('Chỉnh sửa', () => page.prepend(panel(x.title, form([{ key: 'title', label: 'Tên', value: x.title }, { key: 'content', label: 'Nội dung', type: 'textarea', value: x.content }], 'Lưu', async (y) => { await api('/api/v2/personal-memory/' + x.id, 'PATCH', { ...y, expectedVersion: x.version }); void render(); }))))]));
    page.append(p);
}
async function allocations(page) {
    const [users, d] = await Promise.all([api('/api/v2/admin/users'), api('/api/v2/admin/agent-allocations')]);
    const p = panel('Phân bổ Agent', notice('Worker runtime kiểm tra quyền Model, Tool và số Worker tối thiểu. Ngân sách và lịch điều phối đầy đủ chưa thực thi. Không nhập API key hoặc secret.'));
    for (const u of users.items.filter((x) => !x.disabled && !x.roles.includes('customer'))) {
        const old = d.items.find((x) => x.userId === u.id);
        p.append(record(u.displayName, old ? 'Worker limit: ' + old.workerLimit + ' · Budget: ' + old.budgetMinor + ' ' + old.currency + ' (minor units)' : 'Chưa cấp tài nguyên', [B('Cấu hình', () => page.prepend(panel(u.displayName, form([{ key: 'workerLimit', label: 'Giới hạn Worker', type: 'number', value: old?.workerLimit || 0 }, { key: 'budgetMinor', label: 'Ngân sách (đơn vị tiền nhỏ nhất)', type: 'number', value: old?.budgetMinor || 0 }, { key: 'currency', label: 'Mã tiền tệ', value: old?.currency || 'USD' }, { key: 'modelAllowlist', label: 'Model IDs (JSON array)', type: 'textarea', value: JSON.stringify(old?.modelAllowlist || []) }, { key: 'toolAllowlist', label: 'Tool IDs (JSON array)', type: 'textarea', value: JSON.stringify(old?.toolAllowlist || []) }], 'Lưu giới hạn', async (x) => { await api('/api/v2/admin/agent-allocations/' + u.id, 'PUT', { ...x, modelAllowlist: JSON.parse(x.modelAllowlist), toolAllowlist: JSON.parse(x.toolAllowlist), expectedVersion: old?.version || 0 }); void render(); }))))]));
    }
    page.append(p);
}
async function access(page) { const d = await api('/api/v2/department-access'); const p = panel('Department Access Control', notice('Read-only · tổng hợp quyền đã cấp, không có nội dung riêng tư.')); for (const x of d.items)
    p.append(record(x.department + ' · ' + (labels[x.role] || x.role), String(x.grantedUsers))); if (!d.items.length)
    p.append(empty()); page.append(p); }
async function telemetry(page) { const d = await api('/api/v2/telemetry'); page.append(panel('Chỉ số đo thực tế', record('Model attempts', String(d.attempts)), record('Token', d.inputTokens === null ? 'Chưa có receipt' : String(d.inputTokens) + ' input'), record('Latency', d.latencyMs === null ? 'Chưa có phép đo' : String(d.latencyMs)), record('API Cost', d.cost === null ? 'Chưa có dữ liệu chi phí' : String(d.cost)))); }
function slash(t) { if (!session)
    return; const map = { '/law': 'lawyer', '/soc': 'soc', '/audit': 'audit', '/data': 'dev', '/manager': 'admin' }; if (t in map) {
    go('tasks', { recipientRole: map[t] });
    return;
} const resource = { '/prompt': 'prompts', '/workflow': 'workflows', '/skill': 'skills', '/form': 'forms', '/bieumau': 'forms' }; if (t in resource) {
    go('resources', { kind: resource[t], scope: 'custom' });
    return;
} if (t === '/guest' && view === 'case') {
    void render();
    return;
} notify('Chọn CASE hoặc lệnh phù hợp với quyền đã cấp.', true); }
function provenanceDetails(p, sha) {
    const d = N('details', 'p2-source-details');
    d.append(N('summary', '', 'Nguồn và phiên bản'), N('div', '', 'Repository: ' + String(p.repository || '') + '\nCommit: ' + String(p.commit || 'Local baseline snapshot') + '\nFile: ' + String(p.path || '') + '\nSHA-256 nguồn: ' + String(p.sourceSha256 || '') + '\nSHA-256 nội dung: ' + String(sha || '') + '\nChuyển đổi: ' + String(p.transform || '') + (p.originalResourceId ? '\nID gốc: ' + p.originalResourceId + ' · v' + p.originalVersion : '')));
    return d;
}
function definitionGraph(content) {
    try {
        const v = JSON.parse(content), steps = v.format === 'upstream-definition-v1' ? v.definition?.steps : v.format === 'lawvn-workflow-v1' ? v.steps : null;
        if (!Array.isArray(steps) || !steps.length)
            return null;
        const nodes = steps.map((x) => ({ id: String(x.id), label: String(x.label || x.title || x.id), status: 'configuration', detail: String(x.agent_id || '') }));
        const edges = steps.flatMap((x) => Array.isArray(x.next) ? x.next.map((n) => ({ from: String(x.id), to: n, label: 'Cấu hình chuyển bước' })) : Array.isArray(x.dependsOn) ? x.dependsOn.map((n) => ({ from: n, to: String(x.id), label: 'Phụ thuộc' })) : []);
        return renderGraph({ title: 'Sơ đồ cấu hình · chưa thực thi', nodes, edges });
    }
    catch {
        return null;
    }
}
async function referenceCatalogPage(page, k) {
    const d = await api('/api/v2/reference-library?kind=' + encodeURIComponent(k));
    const p = panel('Thư viện nguồn', notice('Nguồn đã đối chiếu với code gốc. Chỉ đọc; chưa phải chính sách, kết quả kiểm thử hay quyền thực thi của đơn vị.'));
    const list = N('div', 'p2-reference-grid');
    for (const x of d.items) {
        const card = record(x.name, x.description, [B('Chi tiết', async () => {
                const o = await api('/api/v2/reference-library/' + x.id), v = panel(o.name, badge('reference-only'), provenanceDetails(o.provenance, o.contentSha256), N('div', 'p2-copy', o.content));
                const graph = definitionGraph(o.content);
                if (graph)
                    v.append(graph);
                v.append(B('Tạo bản tùy chỉnh', async () => { await api('/api/v2/resources', 'POST', { kind: k, name: o.name + ' (bản cá nhân)', description: o.description, sourceResourceId: o.id }); go('resources', { kind: k, scope: 'custom' }); }));
                if (session?.role === 'admin')
                    v.append(B('Cấp vào thư viện đơn vị', async () => { if (confirm('Cấp bản tham chiếu vào thư viện đơn vị? Không tự cấp quyền thực thi.')) {
                        await api('/api/v2/reference-library/' + x.id + '/publish', 'POST', { confirmed: true });
                        void render();
                    } }, 'p2-btn primary'));
                page.prepend(v);
            })]);
        card.prepend(badge(x.provenance.repository + ' · v' + x.version));
        list.append(card);
    }
    if (!d.items.length)
        p.append(empty('Không có nguồn tham chiếu thuộc quyền hiện tại.'));
    else
        p.append(list);
    page.append(p);
}
function renderedFormPanel(r) {
    return panel(r.title, notice('Văn bản đã lưu · ' + (r.sha256 || '') + ' · Cần người dùng kiểm tra.'), N('div', 'p2-copy', r.content), B('Sao chép', () => navigator.clipboard.writeText(r.content)), B('Tải văn bản TXT', () => downloadText(r.title + '.txt', r.content)));
}
function downloadText(name, value) {
    const u = URL.createObjectURL(new Blob([value], { type: 'text/plain;charset=utf-8' })), a = N('a');
    a.href = u;
    a.download = name.replace(/[\\/:*?"<>|]/g, '_').slice(0, 150);
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 1000);
}
async function contractPage(page) {
    if (!session || !['customer', 'lawyer'].includes(session.role))
        throw Error('Không có quyền kiểm tra hợp đồng pháp luật.');
    const p = panel('Kiểm tra điều khoản', notice('Nhập tối đa 650 ký tự điều khoản, 200 ký tự vấn đề. Dùng Model local và nguồn pháp luật tham chiếu; không thay thế thẩm định hợp đồng đầy đủ.'));
    const f = form([{ key: 'title', label: 'Tên hồ sơ' }, { key: 'clause', label: 'Điều khoản hợp đồng (tối đa 650 ký tự)', type: 'textarea' }, { key: 'question', label: 'Vấn đề cần kiểm tra (tối đa 200 ký tự)' }, { key: 'confirmed', label: 'Xác nhận phân tích local và lưu kết quả', type: 'checkbox' }], 'Kiểm tra', async (x) => { const result = await api('/api/v2/contract-reviews', 'POST', x); page.prepend(contractDetail(page, result)); void refresh(); });
    f.querySelector('[name=clause]').maxLength = 650;
    f.querySelector('[name=question]').maxLength = 200;
    p.append(f);
    page.append(p);
    const list = panel('Hồ sơ đã kiểm tra');
    const refresh = async () => { const d = await api('/api/v2/contract-reviews'); list.replaceChildren(N('h2', '', 'Hồ sơ đã kiểm tra')); for (const r of d.items)
        list.append(record(r.title, r.status + ' · ' + r.createdAt, [B('Mở kết quả', async () => page.prepend(contractDetail(page, await api('/api/v2/contract-reviews/' + r.id))))])); if (!d.items.length)
        list.append(empty()); };
    await refresh();
    page.append(list);
}
function contractDetail(page, r) {
    const p = panel(r.title, badge(r.status), notice('Điều khoản đã gửi'), N('div', 'p2-copy', r.clause || ''), notice('Vấn đề: ' + (r.question || '')), N('div', 'p2-copy', r.answer || 'Chưa có kết quả Model hợp lệ.'));
    for (const x of r.citations || [])
        p.append(record(x.ref + ' · ' + x.title, x.provisionRef + ' · ' + x.sourceUrl, [B('Xem nguồn', () => referenceDetail(page, x.documentId, 0, x.chunkId))]));
    return p;
}
async function watchPage(page) {
    const d = await api('/api/v2/legal-watches'), p = panel('Theo dõi văn bản', notice('Theo dõi fingerprint của văn bản trong kho local. Không tự kiểm tra website, không xác nhận văn bản còn hiệu lực.'));
    const choices = N('div');
    p.append(form([{ key: 'q', label: 'Tìm tiêu đề văn bản' }], 'Tìm văn bản', async (x) => {
        const v = await api('/api/v2/reference-documents?corpus=legal&limit=100'), matches = v.items.filter((r) => String(r.title).toLocaleLowerCase('vi').includes(String(x.q).toLocaleLowerCase('vi')));
        // Include later pages, bounded by the actual 163-document catalogue.
        for (let offset = 100; offset < v.documents && offset < 10000; offset += 100) {
            const a = await api('/api/v2/reference-documents?corpus=legal&limit=100&offset=' + offset);
            matches.push(...a.items.filter((r) => String(r.title).toLocaleLowerCase('vi').includes(String(x.q).toLocaleLowerCase('vi'))));
        }
        choices.replaceChildren();
        for (const r of matches.slice(0, 50))
            choices.append(record(r.title, r.externalId, [B('Theo dõi', async () => { await api('/api/v2/legal-watches', 'POST', { documentId: r.id, confirmed: true }); void render(); })]));
        if (!matches.length)
            choices.append(empty('Không tìm thấy tiêu đề phù hợp.'));
    }), choices);
    page.append(p);
    const list = panel('Danh sách theo dõi');
    for (const x of d.items)
        list.append(record(x.document.title, (x.lastCheck?.status || 'baseline') + ' · ' + (x.lastCheck?.checkedAt || x.createdAt), [B('Kiểm tra kho local', async () => { await api('/api/v2/legal-watches/' + x.id + '/check', 'POST', {}); void render(); }), B('Lịch sử', async () => { const h = await api('/api/v2/legal-watches/' + x.id + '/history'), z = panel(x.document.title); for (const r of h.items)
                z.append(record(r.status, r.checkedAt + '\n' + r.sha256)); page.prepend(z); }), B('Xem tài liệu', () => referenceDetail(page, x.document.id)), B('Bỏ theo dõi', async () => { if (confirm('Bỏ theo dõi văn bản này?')) {
                await api('/api/v2/legal-watches/' + x.id, 'DELETE', { confirmed: true });
                void render();
            } })]));
    if (!d.items.length)
        list.append(empty());
    page.append(list);
}
async function standardsPage(page) {
    const d = await api('/api/v2/reference-library?kind=standards'), p = panel('Danh mục tiêu chuẩn', notice('Các mục lấy từ danh mục upstream. Không phải chứng nhận tuân thủ, không hiển thị điểm coverage giả.'));
    const grid = N('div', 'p2-reference-grid');
    for (const x of d.items)
        grid.append(record(x.name, x.description, [B('Xem controls', async () => { const o = await api('/api/v2/reference-library/' + x.id), v = JSON.parse(o.content), q = panel(o.name, provenanceDetails(o.provenance, o.contentSha256), notice(v.publisher + ' · ' + v.url)); for (const [id, label] of v.controls || [])
                q.append(record(id, label)); page.prepend(q); })]));
    if (!d.items.length)
        p.append(empty('Không có danh mục tiêu chuẩn được cấp quyền.'));
    else
        p.append(grid);
    page.append(p);
}
function graphOpen(page, n) {
    if (n.kind === 'case')
        go('case', { id: n.objectId });
    else if (n.kind === 'run')
        go('graph', { runId: n.objectId });
    else if (n.kind === 'profile')
        go('agents');
    else if (n.kind === 'source')
        void api('/api/v2/reference-chunks/' + encodeURIComponent(n.objectId)).then(x => referenceDetail(page, x.id, 0, n.objectId)).catch(e => notify(String(e), true));
}
async function graphPage(page) {
    const q = new URLSearchParams();
    for (const k of ['caseId', 'runId']) {
        const x = args.get(k);
        if (x)
            q.set(k, x);
    }
    const d = await api('/api/v2/graph?' + q);
    page.append(panel('Quan hệ đã ghi nhận', notice('Chỉ hiển thị bản ghi và liên kết có thật, trong phạm vi được cấp quyền.'), B('Tất cả bản ghi được phép', () => go('graph'))), renderRuntimeGraph(d, n => graphOpen(page, n)));
}
function metricGrid(d) {
    const box = N('div', 'p2-metric-grid');
    for (const [key, label] of [['case', 'CASE'], ['profile', 'Agent Profile'], ['run', 'Agent Run'], ['evidence', 'Evidence'], ['event', 'Business Event'], ['run-event', 'Run Event'], ['source', 'Citation']]) {
        const x = N('article', 'p2-metric');
        x.append(N('span', 'p2-notice', label), N('strong', 'p2-metric-value', String(d.counts[key] || 0)));
        box.append(x);
    }
    return box;
}
async function overviewPage(page, report = false) {
    const d = await api('/api/v2/graph'), p = panel(report ? 'Báo cáo theo bản ghi được phép' : 'Tổng quan hoạt động', notice('Tập gần nhất được cấp quyền; không phải tổng toàn hệ thống.'), metricGrid(d));
    if (report)
        p.append(B('Xuất dữ liệu quan hệ JSON', () => downloadText('lawvn-runtime-graph.json', JSON.stringify(d, null, 2))));
    page.append(p, renderRuntimeGraph(d, n => graphOpen(page, n)));
    const statuses = await api('/api/v2/integrations/status'), q = panel('Nguồn và dịch vụ');
    for (const x of statuses.items) {
        const r = N('div', 'p2-status-row');
        r.append(N('strong', '', x.name), badge(x.status));
        q.append(r);
    }
    page.append(q);
}
async function historyPage(page, auditOnly = false) {
    const d = await api('/api/v2/graph'), p = panel('Sự kiện được cấp quyền', notice('Các sự kiện xuất phát từ CASE/Evidence/Run thực tế, không suy diễn chuỗi hành động.'));
    for (const n of [...d.nodes].filter(n => ['event', 'run-event'].includes(n.kind)).sort((a, b) => String(b.at).localeCompare(String(a.at))))
        p.append(record(n.label, n.status + ' · ' + n.at + '\n' + n.table + ' · ' + n.objectId));
    if (!p.querySelector('.p2-record'))
        p.append(empty());
    page.append(p);
    if (auditOnly && session?.role === 'admin') {
        const a = await api('/api/v2/admin/audit'), q = panel('Nhật ký cấp quyền');
        for (const x of a.items)
            q.append(record(x.eventType, x.createdAt + ' · ' + x.objectId));
        if (!a.items.length)
            q.append(empty());
        page.append(q);
    }
    if (auditOnly && session?.role === 'audit') {
        const a = await api('/api/v2/runtime/audit/checks'), q = panel('Receipt kiểm thử local');
        for (const x of a.items)
            q.append(record(x.status, x.created_at + '\n' + x.evidence_json));
        if (!a.items.length)
            q.append(empty());
        page.append(q);
    }
}
async function collectorHistory(page) {
    if (!session || !['soc', 'dev'].includes(session.role))
        throw Error('Không có quyền thu thập.');
    const d = await api('/api/v2/runtime/collector'), p = panel('Receipt thu thập nguồn công khai');
    for (const x of d.items)
        p.append(record(x.catalog_version, x.record_count + ' hồ sơ · ' + x.created_at + '\n' + x.url + '\n' + x.source_sha256));
    if (!d.items.length)
        p.append(empty());
    page.append(p);
}
async function evalsPage(page) {
    page.append(panel('Đánh giá và tập kiểm thử', notice('Các tập upstream là định nghĩa tham chiếu, chưa có engine đánh giá tự động. Kết quả kiểm thử local được ghi nhận riêng.')));
    await referenceCatalogPage(page, 'tests');
    if (session?.role === 'audit') {
        const d = await api('/api/v2/runtime/audit/checks'), p = panel('Kết quả integrity local');
        for (const x of d.items)
            p.append(record(x.status, x.created_at + '\n' + x.evidence_json));
        if (!d.items.length)
            p.append(empty());
        page.append(p);
    }
}
async function runtimeBoundaryPage(page, v) {
    const notes = { 'execution-ready': 'Chưa có quyền thực thi hành động SOAR hoặc connector được xác nhận. CASE chờ duyệt chỉ là trạng thái nghiệp vụ.', 'detections': 'Chưa có nguồn detection thực từ SIEM. Không sinh rule, alert hoặc kết quả phát hiện giả.', 'health-review': 'Trạng thái runtime lấy từ connector hiện có. Giám sát tự động điểm mù và tự sửa chưa được nối.', 'supervisory': 'Chưa có bộ sinh đề xuất hiệu chỉnh tự động từ phiên thực thi. Chỉ có trạng thái và receipt thật.' };
    page.append(panel(titleMap[v] || v, notice(notes[v] || 'Chưa kết nối runtime tương ứng.'), B('Xem trạng thái nguồn', () => go('status')), B('Xem quan hệ hoạt động', () => go('graph'))));
}
async function render() {
    if (!session)
        return;
    void updateNotificationBadge();
    const n = ++seq;
    navigation();
    el('headerTitle').textContent = titleMap[view] || 'Không gian làm việc';
    const cmd = el('p2-command');
    cmd.classList.toggle('hide', session.role === 'customer');
    if (view === 'chat' && session.role === 'customer') {
        try {
            await showChat();
        }
        catch (e) {
            notify(String(e), true);
        }
        return;
    }
    el('chatShell').classList.add('hide');
    const page = el('workspacePage');
    page.classList.remove('hide');
    clear(page);
    const body = N('div', 'p2-page');
    page.append(body);
    body.append(N('h1', 'p2-heading', titleMap[view] || 'Chức năng'));
    try {
        if (session.role === 'customer' && !['research', 'contract', 'draft', 'calc', 'watch', 'mycases', 'escalate', 'case', 'notifications', 'attachments', 'graph'].includes(view))
            throw Error('Không có quyền truy cập Workspace nhân viên.');
        if (view === 'notifications')
            await notifications(body);
        else if (view === 'attachments')
            await attachments(body);
        else if (view === 'escalate')
            await escalation(body);
        else if (view === 'mycases')
            await kanban(body, true);
        else if (view === 'kanban')
            await kanban(body);
        else if (view === 'inbox')
            await kanban(body, false, true);
        else if (view === 'tasks')
            await tasks(body);
        else if (view === 'case')
            await casePage(body);
        else if (view === 'employees')
            await employees(body);
        else if (view === 'resources')
            await resources(body);
        else if (view === 'documents')
            await documents(body);
        else if (view === 'retrieval' || view === 'research')
            await retrieval(body, view === 'research' ? 'legal' : undefined);
        else if (view === 'traces')
            await traces(body);
        else if (view === 'assessments')
            await assessments(body);
        else if (view === 'agents')
            await agents(body);
        else if (view === 'runs')
            await runtimeRuns(body);
        else if (view === 'draft' || view === 'forms')
            await formsPage(body);
        else if (view === 'contract')
            await contractPage(body);
        else if (view === 'watch')
            await watchPage(body);
        else if (view === 'standards')
            await standardsPage(body);
        else if (view === 'graph' || view === 'evidence-graph')
            await graphPage(body);
        else if (view === 'overview' || view === 'report')
            await overviewPage(body, view === 'report');
        else if (view === 'history' || view === 'audit-history')
            await historyPage(body, view === 'audit-history');
        else if (view === 'collector-history')
            await collectorHistory(body);
        else if (view === 'review') {
            args.set('status', 'waiting_review');
            await kanban(body);
        }
        else if (view === 'evals')
            await evalsPage(body);
        else if (['execution-ready', 'detections', 'health-review', 'supervisory'].includes(view))
            await runtimeBoundaryPage(body, view);
        else if (view === 'intelligence') {
            await intel(body);
            await cloudCTIPage(body);
        }
        else if (view === 'alerts')
            await alerts(body);
        else if (view === 'investigations')
            await investigations(body);
        else if (view === 'memory')
            await memory(body);
        else if (view === 'allocations')
            await allocations(body);
        else if (view === 'access')
            await access(body);
        else if (view === 'telemetry')
            await telemetry(body);
        else if (view === 'status')
            await status(body);
        else if (view === 'calc') {
            body.append(panel('Tính khoảng thời gian', form([{ key: 'start', label: 'Ngày bắt đầu (YYYY-MM-DD)' }, { key: 'end', label: 'Ngày kết thúc (YYYY-MM-DD)' }], 'Tính', async (x) => { const a = Date.parse(x.start + 'T00:00:00Z'), b = Date.parse(x.end + 'T00:00:00Z'); if (!Number.isFinite(a) || !Number.isFinite(b) || b < a)
                throw Error('Ngày không hợp lệ'); notify('Khoảng thời gian: ' + ((b - a) / 86400000) + ' ngày. Không phải kết luận pháp lý.'); })));
        }
        else
            body.append(panel(titleMap[view] || 'Chức năng', empty('Chưa kết nối runtime hoặc chưa được cấp quyền.')));
    }
    catch (e) {
        if (n === seq)
            body.append(N('p', 'p2-error', e instanceof Error ? e.message : 'Không tải được dữ liệu'));
    }
}
function setup() {
    toast = el('toast');
    const theme = localStorage.getItem('lawvn-theme') === 'dark' ? 'dark' : 'light';
    setTheme(theme);
    clear(el('collapseBtn')).append(icon('panel'));
    clear(el('mobileMenuBtn')).append(icon('menu'));
    clear(el('newChatBtn')).append(icon('plus'));
    clear(el('sendBtn')).append(icon('send'));
    clear(el('fullBtn')).append(icon('grid'));
    el('fullBtn').onclick = () => { void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { }); };
    clear(el('systemGuideBtn')).append(icon('help'));
    el('systemGuideBtn').onclick = () => location.assign('/hieu-he-thong/?view=execution#/flow-redecision/1');
    clear(el('notificationBtn')).append(icon('bell'));
    el('notificationBtn').onclick = () => go('notifications');
    el('themeBtn').onclick = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
    el('collapseBtn').onclick = () => { if (innerWidth <= 840)
        closeDrawer();
    else
        el('sidebar').classList.toggle('collapsed'); };
    el('mobileMenuBtn').onclick = toggleDrawer;
    el('drawerBackdrop').onclick = closeDrawer;
    el('accountToggle').onclick = () => { const m = el('accountMenu'); m.classList.toggle('hide'); el('accountToggle').setAttribute('aria-expanded', String(!m.classList.contains('hide'))); };
    document.addEventListener('pointerdown', e => { if (!e.target.closest('.sidebar-bottom'))
        closeMenus(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') {
        closeMenus();
        closeDrawer();
    } });
    el('newChatBtn').onclick = () => { chatId = ''; go('chat'); };
    el('sendBtn').onclick = () => void sendMessage().catch(e => notify(e.message, true));
    el('messageInput').addEventListener('keydown', e => { const k = e; if (k.key === 'Enter' && !k.shiftKey && !k.isComposing) {
        k.preventDefault();
        void sendMessage().catch(x => notify(x.message, true));
    } });
    clear(el('attachBtn')).append(icon('doc'));
    el('attachBtn').onclick = () => go('attachments');
    el('attachBtn').title = 'Tài liệu cá nhân';
    for (const id of ['toolBtn', 'micBtn']) {
        const b = el(id);
        b.disabled = true;
        b.title = 'Chưa kết nối';
        b.classList.add('hide');
    }
    const cmd = el('p2-command');
    cmd.onkeydown = e => { if (e.key === 'Enter') {
        slash(cmd.value.trim());
        cmd.value = '';
    } };
}
async function boot() { setup(); try {
    session = await api('/api/auth/session');
    if (!session)
        throw Error('Session unavailable');
    if (session.role === 'customer' && location.pathname.startsWith('/workspace')) {
        location.replace('/customer/');
        return;
    }
    if (session.role !== 'customer' && !location.pathname.startsWith('/workspace')) {
        location.replace(pathFor(session.role));
        return;
    }
    route();
    shell();
    void render();
    if (new URLSearchParams(location.search).get('choose') === 'role')
        roleGrid();
}
catch {
    loginScreen();
} }
void boot();
