function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined)
        node.textContent = text;
    if (className)
        node.className = className;
    return node;
}
export function renderGraph(graph) {
    const panel = element('section', undefined, 'p2-panel p2-graph');
    panel.append(element('h2', graph.title));
    if (!graph.nodes.length) {
        panel.append(element('p', 'Chưa có dữ liệu để hiển thị sơ đồ.', 'p2-empty'));
        return panel;
    }
    const nodes = new Map(graph.nodes.map(node => [node.id, node]));
    const outgoing = new Map();
    for (const { from, to, label } of graph.edges) {
        const target = nodes.get(to);
        if (!nodes.has(from) || !target)
            continue;
        let links = outgoing.get(from);
        if (!links) {
            links = element('ul', undefined, 'p2-graph-links');
            links.setAttribute('role', 'list');
            outgoing.set(from, links);
        }
        const edge = element('li');
        const arrow = element('span', '→', 'p2-graph-arrow');
        arrow.setAttribute('aria-hidden', 'true');
        const description = element('div');
        description.append(element('strong', `Đến: ${target.label}`), element('div', label, 'p2-notice'));
        edge.append(arrow, description);
        links.append(edge);
    }
    const list = element('ul', undefined, 'p2-graph-nodes');
    list.setAttribute('role', 'list');
    for (const node of nodes.values()) {
        const row = element('li', undefined, 'p2-record p2-graph-node');
        const identity = element('div', undefined, 'p2-graph-identity');
        identity.append(element('strong', node.label));
        if (node.status)
            identity.append(element('span', node.status, 'p2-badge'));
        if (node.detail)
            identity.append(element('div', node.detail, 'p2-copy'));
        row.append(identity);
        const links = outgoing.get(node.id);
        if (links)
            row.append(links);
        list.append(row);
    }
    if (!outgoing.size)
        panel.append(element('p', 'Không có liên kết để hiển thị.', 'p2-notice'));
    panel.append(list);
    return panel;
}
const NS = 'http://www.w3.org/2000/svg';
function svgNode(name, attrs = {}) { const e = document.createElementNS(NS, name); for (const [k, v] of Object.entries(attrs))
    e.setAttribute(k, String(v)); return e; }
const typeLabels = { 'case': 'CASE', 'profile': 'Agent Profile', 'run': 'Agent Run', 'evidence': 'Evidence', 'event': 'Business Event', 'run-event': 'Run Event', 'answer': 'Answer', 'receipt': 'Model Receipt', 'source': 'Citation' };
const relationLabels = { 'recorded-event': 'Sự kiện ghi nhận', 'has-evidence': 'Bằng chứng', 'recorded-stage': 'Bước đã ghi nhận', 'linked-run': 'Run được gắn', 'executed-run': 'Phiên thực thi', 'produced-answer': 'Sinh phản hồi', 'model-receipt': 'Receipt', 'cites-chunk': 'Trích dẫn', 'forwarded-case': 'Chuyển tiếp CASE' };
export function renderRuntimeGraph(data, open) {
    if (data.schema !== 'lawvn-runtime-graph-v1' || data.fixture !== false || !Array.isArray(data.nodes) || !Array.isArray(data.edges))
        throw Error('Graph response invalid');
    const panel = element('section', undefined, 'p2-panel p2-runtime-graph');
    const toolbar = element('div', undefined, 'p2-graph-toolbar');
    toolbar.append(element('h2', 'Sơ đồ dữ liệu và thực thi'));
    const source = element('span', data.nodes.length + ' nút · ' + data.edges.length + ' quan hệ', 'p2-badge');
    toolbar.append(source);
    panel.append(toolbar);
    const legend = element('div', undefined, 'p2-graph-legend');
    for (const [kind, count] of Object.entries(data.counts || {}))
        legend.append(element('span', (typeLabels[kind] || kind) + ' · ' + count, 'p2-badge'));
    panel.append(legend);
    if (!data.nodes.length) {
        panel.append(element('p', 'Chưa có CASE hoặc Agent Run được cấp quyền. Sơ đồ sẽ xuất hiện sau khi có thao tác thực tế.', 'p2-empty'));
        return panel;
    }
    if (data.truncated)
        panel.append(element('p', 'Đang hiển thị tập bản ghi gần nhất có giới hạn. Mở từng CASE hoặc Run để xem chi tiết.', 'p2-notice'));
    const groups = [['case', 'profile'], ['run', 'evidence'], ['answer', 'run-event', 'event'], ['source', 'receipt']];
    const rank = (x) => Math.max(0, groups.findIndex(a => a.includes(x)));
    const positions = new Map(), colCounts = [0, 0, 0, 0], colWidth = 246, w = 4 * colWidth + 24;
    // Bounded layout: rows follow persisted DTO order, not invented execution chronology.
    for (const n of data.nodes) {
        const col = rank(n.kind), i = colCounts[col]++;
        positions.set(n.id, { x: 18 + col * colWidth, y: 52 + i * 84, node: n });
    }
    const h = Math.max(230, Math.max(...colCounts) * 84 + 68);
    const scroller = element('div', undefined, 'p2-graph-canvas');
    scroller.tabIndex = 0;
    scroller.setAttribute('aria-label', 'Sơ đồ quan hệ có thể cuộn');
    const svg = svgNode('svg', { viewBox: '0 0 ' + w + ' ' + h, width: w, height: h, role: 'group', 'aria-label': 'Quan hệ thực tế từ SQLite' });
    const defs = svgNode('defs'), marker = svgNode('marker', { id: 'runtime-edge-arrow-' + Math.random().toString(16).slice(2), markerWidth: 7, markerHeight: 7, refX: 6, refY: 3, orient: 'auto' });
    const arrowId = marker.getAttribute('id');
    marker.append(svgNode('path', { d: 'M0 0L6 3L0 6Z', fill: 'currentColor' }));
    defs.append(marker);
    svg.append(defs);
    for (const [i, label] of ['Hồ sơ / cấu hình', 'Thực thi / bằng chứng', 'Kết quả / sự kiện', 'Nguồn / receipt'].entries()) {
        const t = svgNode('text', { x: 18 + i * colWidth, y: 26, class: 'p2-graph-col-label' });
        t.textContent = label;
        svg.append(t);
    }
    for (const e of data.edges) {
        const a = positions.get(e.from), b = positions.get(e.to);
        if (!a || !b)
            continue;
        let path;
        if (a.x === b.x) {
            path = 'M' + (a.x + 216) + ' ' + (a.y + 31) + ' C' + (a.x + 238) + ' ' + (a.y + 31) + ' ' + (b.x + 238) + ' ' + (b.y + 31) + ' ' + (b.x + 216) + ' ' + (b.y + 31);
        }
        else {
            const forward = b.x > a.x, ax = a.x + (forward ? 216 : 0), bx = b.x + (forward ? 0 : 216), m = (ax + bx) / 2;
            path = 'M' + ax + ' ' + (a.y + 31) + ' C' + m + ' ' + (a.y + 31) + ' ' + m + ' ' + (b.y + 31) + ' ' + bx + ' ' + (b.y + 31);
        }
        const p = svgNode('path', { d: path, class: 'p2-graph-line', 'marker-end': 'url(#' + arrowId + ')' });
        const t = svgNode('title');
        t.textContent = relationLabels[e.relation] || e.relation;
        p.append(t);
        svg.append(p);
    }
    const inspector = element('aside', undefined, 'p2-graph-inspector');
    inspector.append(element('h3', 'Chi tiết nút'), element('p', 'Chọn một nút để xem nguồn bản ghi và quan hệ.', 'p2-notice'));
    const select = (n) => {
        inspector.replaceChildren(element('h3', n.label), element('span', typeLabels[n.kind] || n.kind, 'p2-badge'), element('div', n.status || '', 'p2-notice'));
        inspector.append(element('div', 'Bảng: ' + n.table + '\nID: ' + n.objectId + (n.at ? '\nThời gian: ' + n.at : '') + (n.detail ? '\n' + n.detail : ''), 'p2-copy'));
        const list = element('ul', undefined, 'p2-graph-inspector-links');
        for (const e of data.edges.filter(e => e.from === n.id || e.to === n.id)) {
            const target = positions.get(e.from === n.id ? e.to : e.from)?.node;
            if (target)
                list.append(element('li', (relationLabels[e.relation] || e.relation) + ' · ' + target.label));
        }
        if (list.childElementCount)
            inspector.append(list);
        if (['case', 'run', 'source', 'profile'].includes(n.kind) && !(n.kind === 'case' && n.detail?.includes('metadata-only'))) {
            const b = element('button', 'Mở bản ghi', 'p2-btn');
            b.type = 'button';
            b.onclick = () => open(n);
            inspector.append(b);
        }
        svg.querySelectorAll('[data-selected]').forEach(e => e.removeAttribute('data-selected'));
        for (const g of svg.querySelectorAll('[data-node-id]'))
            if (g.getAttribute('data-node-id') === n.id)
                g.setAttribute('data-selected', 'true');
    };
    for (const { x, y, node: n } of positions.values()) {
        const g = svgNode('g', { transform: 'translate(' + x + ' ' + y + ')', class: 'p2-graph-svg-node', tabindex: 0, role: 'button', 'aria-label': n.label + ' ' + n.status, 'data-node-id': n.id });
        g.append(svgNode('rect', { x: 0, y: 0, width: 216, height: 62, rx: 10, class: 'p2-graph-card' }));
        const t = svgNode('text', { x: 12, y: 17, class: 'p2-graph-node-type' });
        t.textContent = typeLabels[n.kind] || n.kind;
        const a = svgNode('text', { x: 12, y: 35, class: 'p2-graph-node-title' });
        a.textContent = n.label.length > 28 ? n.label.slice(0, 27) + '…' : n.label;
        const b = svgNode('text', { x: 12, y: 51, class: 'p2-graph-node-status' });
        b.textContent = n.status.slice(0, 30);
        const title = svgNode('title');
        title.textContent = n.label + ' · ' + n.status;
        g.append(t, a, b, title);
        g.addEventListener('click', () => select(n));
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            select(n);
        } });
        svg.append(g);
    }
    scroller.append(svg);
    const layout = element('div', undefined, 'p2-graph-layout');
    layout.append(scroller, inspector);
    panel.append(layout);
    const zoom = element('div', undefined, 'p2-actions');
    for (const [label, z] of [['−', .75], ['100%', 1], ['+', 1.25]]) {
        const b = element('button', label, 'p2-btn');
        b.type = 'button';
        b.setAttribute('aria-label', 'Tỷ lệ ' + Math.round(z * 100) + '%');
        b.onclick = () => { svg.setAttribute('width', String(Math.round(w * z))); svg.setAttribute('height', String(Math.round(h * z))); };
        zoom.append(b);
    }
    toolbar.append(zoom);
    const details = element('details');
    details.append(element('summary', 'Danh sách quan hệ'), renderGraph({ title: 'Quan hệ từ bản ghi nguồn', nodes: data.nodes.map(n => ({ ...n, detail: n.detail || n.table })), edges: data.edges.map(e => ({ from: e.from, to: e.to, label: relationLabels[e.relation] || e.relation })) }));
    panel.append(details);
    return panel;
}
