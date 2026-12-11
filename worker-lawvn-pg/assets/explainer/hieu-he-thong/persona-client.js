export const roleLabels = { customer: 'Khách', lawyer: 'Luật sư', admin: 'Quản lý', soc: 'SOC', audit: 'Kiểm thử', dev: 'Dữ liệu' };
export const workspaceRoutes = { customer: '/customer/', lawyer: '/workspace/kanban', admin: '/workspace/kanban', soc: '/workspace/alerts', audit: '/workspace/assessments', dev: '/workspace/documents' };
export function isDemoRole(v) { return typeof v === 'string' && Object.hasOwn(roleLabels, v); }
export async function fetchPersona() {
    const r = await fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store' });
    if (r.status === 401)
        return null;
    if (!r.ok)
        throw Error('Session unavailable');
    const d = await r.json();
    if (!isDemoRole(d.role) || !Array.isArray(d.roles) || !d.roles.every(isDemoRole) || !d.roles.includes(d.role))
        throw Error('Invalid session');
    return { role: d.role, roles: d.roles };
}
export async function selectPersona(role) {
    const s = await fetchPersona();
    if (!s || !s.roles.includes(role))
        throw Error('Permission denied');
    if (s.role !== role) {
        const r = await fetch('/api/auth/role', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ role }) });
        if (!r.ok)
            throw Error('Role unavailable');
        const next = await r.json();
        if (next.role !== role)
            throw Error('Session mismatch');
    }
    window.location.assign(workspaceRoutes[role]);
}
