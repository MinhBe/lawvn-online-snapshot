import { h } from "./dom.js";
import { fetchPersona, selectPersona } from "./persona-client.js";
const roles = [['customer', 'Khách'], ['lawyer', 'Luật sư'], ['admin', 'Quản lý'], ['audit', 'Kiểm thử'], ['soc', 'SOC'], ['dev', 'Dữ liệu']];
function mark(kind) {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    for (const [k, v] of Object.entries({ viewBox: '0 0 24 24', width: '20', height: '20', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }))
        s.setAttribute(k, v);
    const p = document.createElementNS(s.namespaceURI, 'path');
    p.setAttribute('d', kind === 'user' ? 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z' : kind === 'check' ? 'm5 12 4 4L19 6' : 'm9 5 7 7-7 7');
    s.append(p);
    return s;
}
export function guideRoleSwitcher(signal) {
    let current = null, busy = false, granted = [];
    const root = h('div', 'guide-role-footer'), panel = h('div', 'guide-role-popover'), trigger = h('button', 'guide-role-trigger'), message = h('div', 'guide-role-status');
    trigger.type = 'button';
    trigger.id = 'guide-role-trigger';
    panel.id = 'guide-role-popover';
    panel.hidden = true;
    panel.setAttribute('aria-label', 'Chuyển vai trò');
    trigger.setAttribute('aria-label', 'Đổi vai trò');
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-expanded', 'false');
    message.setAttribute('role', 'status');
    const close = (focus = false) => { panel.hidden = true; trigger.setAttribute('aria-expanded', 'false'); if (focus)
        trigger.focus(); };
    const refresh = () => {
        trigger.replaceChildren(mark('user'), h('span', 'guide-role-name', roles.find(([id]) => id === current)?.[1] || 'Đăng nhập'), mark('chevron'));
        panel.replaceChildren(h('div', 'guide-role-title', 'Chuyển vai trò'));
        if (!current) {
            const login = h('a', 'guide-role-option', 'Đăng nhập vào LAWVN');
            login.href = '/';
            panel.append(login);
        }
        for (const [id, label] of roles) {
            const b = h('button', 'guide-role-option');
            b.type = 'button';
            b.dataset.roleChoice = id;
            b.disabled = !granted.includes(id);
            if (b.disabled)
                b.title = 'Vai trò chưa được cấp quyền';
            b.append(mark('user'), h('span', 'guide-role-name', label));
            if (id === current) {
                b.setAttribute('aria-current', 'true');
                b.append(mark('check'));
            }
            b.addEventListener('click', async () => {
                if (busy)
                    return;
                busy = true;
                close();
                trigger.disabled = true;
                trigger.setAttribute('aria-busy', 'true');
                trigger.classList.add('is-switching');
                message.textContent = '';
                try {
                    await selectPersona(id);
                }
                catch {
                    busy = false;
                    trigger.disabled = false;
                    trigger.removeAttribute('aria-busy');
                    trigger.classList.remove('is-switching');
                    message.textContent = 'Không thể chuyển vai trò. Vui lòng thử lại.';
                    trigger.focus();
                }
            });
            panel.append(b);
        }
    };
    refresh();
    const syncPersona = () => void fetchPersona().then(s => { if (!signal.aborted && !busy) {
        const focus = panel.contains(document.activeElement);
        const selected = document.activeElement?.dataset.roleChoice;
        current = s?.role ?? null;
        granted = s?.roles ?? [];
        refresh();
        if (focus)
            (Array.from(panel.querySelectorAll("button")).find(b => b.dataset.roleChoice === selected) || panel.querySelector('button:not(:disabled),a[href]'))?.focus({ preventScroll: true });
    } }).catch(() => { });
    syncPersona();
    trigger.addEventListener('click', () => { if (!panel.hidden) {
        close(true);
        return;
    } panel.hidden = false; trigger.setAttribute('aria-expanded', 'true'); (panel.querySelector('[aria-current="true"]') || panel.querySelector('button:not(:disabled),a[href]'))?.focus({ preventScroll: true }); });
    document.addEventListener('pointerdown', event => { if (!panel.hidden && !root.contains(event.target))
        close(); }, { signal });
    root.addEventListener('keydown', event => {
        if (panel.hidden)
            return;
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            close(true);
            return;
        }
        if (!['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key))
            return;
        const links = Array.from(panel.querySelectorAll('button:not(:disabled), a[href]'));
        if (!links.length)
            return;
        const i = links.indexOf(document.activeElement);
        event.preventDefault();
        links[event.key === 'Home' ? 0 : event.key === 'End' ? links.length - 1 : (i + (event.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length]?.focus();
    });
    window.addEventListener('pageshow', (event) => { if (!event.persisted)
        return; busy = false; trigger.disabled = false; trigger.removeAttribute('aria-busy'); trigger.classList.remove('is-switching'); syncPersona(); }, { signal });
    root.append(panel, message, trigger);
    return root;
}
