export const roleLabels = { customer: 'Khách hàng', lawyer: 'Luật sư', admin: 'Manager', soc: 'SOC', audit: 'Audit', dev: 'Data/Developer' };
export const workspaceRoutes = {
    customer: '/customer/', lawyer: '/workspace/soc-cases', admin: '/workspace/soc-review',
    soc: '/workspace/overview', audit: '/workspace/cap-audit', dev: '/workspace/core-resources?kind=tests&scope=library'
};
export function isDemoRole(value) { return typeof value === 'string' && Object.prototype.hasOwnProperty.call(roleLabels, value); }
export async function fetchPersona() {
    const r = await fetch('/api/demo/session', { credentials: 'same-origin', cache: 'no-store' });
    if (r.status === 401)
        return null;
    if (!r.ok)
        throw new Error('Session unavailable');
    const d = await r.json();
    if (!isDemoRole(d.role) || d.mode !== 'local-simulation' || typeof d.session_id !== 'string')
        throw new Error('Invalid session');
    return d;
}
export async function selectPersona(role) {
    if (!isDemoRole(role))
        throw new Error('Invalid role');
    const r = await fetch('/api/demo/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, credentials: 'same-origin', body: JSON.stringify({ role }) });
    if (!r.ok)
        throw new Error('Session unavailable');
    const d = await r.json();
    if (d.role !== role || d.mode !== 'local-simulation')
        throw new Error('Session mismatch');
    window.location.assign(workspaceRoutes[role]);
}
