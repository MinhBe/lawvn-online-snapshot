const clamp = (x, lo, hi, f) => typeof x === "number" && Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : f;
const obj = (x) => x !== null && typeof x === "object" && !Array.isArray(x) ? x : null;
function expand(path, limit = 32) {
    if (!Array.isArray(path) || path.length === 0)
        return [];
    let routes = [[]];
    for (const item of path) {
        const choices = (Array.isArray(item) ? item : [item]).filter((s) => typeof s === "string" && s.length > 0);
        if (!choices.length)
            return [];
        routes = routes.flatMap(p => choices.map(s => [...p, s])).slice(0, limit);
    }
    return routes;
}
export function planTraffic(scene) {
    const tracks = [], diagnostics = [];
    const links = scene.links ?? {};
    for (const [fi, raw] of (scene.flows ?? []).entries()) {
        const flow = obj(raw);
        if (!flow)
            continue;
        const rate = clamp(flow.rate, 0, 20, 1);
        if (rate <= 0)
            continue;
        const routeEntries = Array.isArray(flow.routes) ? flow.routes : [{ path: flow.route }];
        const paths = [];
        for (const entry of routeEntries) {
            const record = obj(entry);
            const branches = expand(record?.path ?? entry);
            for (const [bi, ids] of branches.entries()) {
                const specified = Array.isArray(flow.weights) ? flow.weights[bi] : undefined;
                const weight = clamp(record?.weight ?? specified, 0, 100, 1);
                paths.push({ ids, weight, kind: typeof record?.kind === "string" ? record.kind : typeof flow.kind === "string" ? flow.kind : "req" });
            }
        }
        const sum = paths.reduce((n, p) => n + p.weight, 0);
        for (const [pi, p] of paths.entries()) {
            if (!p.weight || sum <= 0)
                continue;
            const legs = [];
            let previous;
            for (const id of p.ids) {
                const link = links[id];
                if (!link) {
                    diagnostics.push("flow " + fi + " missing link " + id);
                    continue;
                }
                if (link.style === "off" || link.style === "cut")
                    continue;
                const reverse = previous !== undefined && previous !== null && link.to === previous && link.from !== previous;
                legs.push({ linkId: id, reverse });
                previous = reverse ? link.from : link.to;
            }
            if (!legs.length)
                continue;
            const pattern = Array.isArray(flow.pattern) ? flow.pattern.filter((x) => typeof x === "string").slice(0, 12) : [];
            const kinds = pattern.length ? pattern : [p.kind];
            const branchRate = flow.fanout === true ? rate : rate * p.weight / sum;
            for (const [ki, kind] of kinds.entries()) {
                if (tracks.length >= 256) {
                    diagnostics.push("track budget reached");
                    return { tracks, diagnostics };
                }
                tracks.push({ legs, kind, rate: branchRate / kinds.length, speed: clamp(flow.speed, .1, 8, 1), holdMs: clamp(flow.hold, 0, 20, 0) * 1000, bounce: flow.bounce === true, phase: flow.fanout === true ? ki / kinds.length : (pi / Math.max(paths.length, 1) + ki / kinds.length) % 1 });
            }
        }
    }
    return { tracks, diagnostics: [...new Set(diagnostics)] };
}
export const TRAFFIC_COLORS = Object.freeze({ req: "#4c9fe6", res: "#d99a3d", ping: "#a78bfa", slow: "#efb041", heavy: "#5c7cfa", push: "#d3869b", mine: "#6c9a4f", write: "#9657cf", kill: "#dc6562", msg: "#58adab", poison: "#bd4e65", empty: "#9d9a93" });
