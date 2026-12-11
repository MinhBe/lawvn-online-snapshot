import { d as O, r as E, j as e } from "./capabilities-Bzo_5_2m.js";
import { i as W } from "./icons-CJVmP92l.js";
function z({ agents: c, height: k = 560, highlight: j }) {
  const $ = O(), [y, u] = E.useState(null), g = 1e3, n = 640, d = E.useMemo(() => {
    const t = c.filter((s) => s.category === "command"), i = c.filter((s) => s.category !== "command"), a = ["detect", "investigate", "intel", "respond", "govern"];
    i.sort((s, m) => a.indexOf(s.category) - a.indexOf(m.category));
    const l = /* @__PURE__ */ new Map();
    t.forEach((s, m) => l.set(s.id, { x: g / 2 + (m - (t.length - 1) / 2) * 120, y: n / 2 }));
    const f = Math.min(g, n) / 2 - 80;
    return i.forEach((s, m) => {
      const v = m / Math.max(1, i.length) * Math.PI * 2 - Math.PI / 2;
      l.set(s.id, { x: g / 2 + Math.cos(v) * f * 1.35, y: n / 2 + Math.sin(v) * f });
    }), l;
  }, [c]), r = y ?? j ?? null, x = c.flatMap((t) => t.handoffs.filter((i) => d.has(i)).map((i) => ({ from: t.id, to: i })));
  return /* @__PURE__ */ e.jsxs("svg", { viewBox: `0 0 ${g} ${n}`, className: "w-full", style: { height: k }, preserveAspectRatio: "xMidYMid meet", children: [
    /* @__PURE__ */ e.jsxs("defs", { children: [
      /* @__PURE__ */ e.jsx("marker", { id: "arrow", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse", children: /* @__PURE__ */ e.jsx("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "rgb(var(--muted) / 0.6)" }) }),
      /* @__PURE__ */ e.jsx("marker", { id: "arrowHot", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse", children: /* @__PURE__ */ e.jsx("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "rgb(var(--accent))" }) }),
      /* @__PURE__ */ e.jsxs("radialGradient", { id: "bgGlow", children: [
        /* @__PURE__ */ e.jsx("stop", { offset: "0%", stopColor: "rgb(var(--glow))", stopOpacity: "0.12" }),
        /* @__PURE__ */ e.jsx("stop", { offset: "100%", stopColor: "rgb(var(--glow))", stopOpacity: "0" })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("ellipse", { cx: g / 2, cy: n / 2, rx: g / 2.2, ry: n / 2.3, fill: "url(#bgGlow)" }),
    x.map((t, i) => {
      const a = d.get(t.from), l = d.get(t.to), f = r && (t.from === r || t.to === r), s = l.x - a.x, m = l.y - a.y, v = Math.hypot(s, m) || 1, b = 32, w = a.x + s / v * b, o = a.y + m / v * b, h = l.x - s / v * (b + 4), p = l.y - m / v * (b + 4), M = (w + h) / 2 - m * 0.08, N = (o + p) / 2 + s * 0.08;
      return /* @__PURE__ */ e.jsx(
        "path",
        {
          d: `M ${w} ${o} Q ${M} ${N} ${h} ${p}`,
          fill: "none",
          stroke: f ? "rgb(var(--accent))" : "rgb(var(--muted) / 0.35)",
          strokeWidth: f ? 1.8 : 1.2,
          opacity: r && !f ? 0.35 : 1,
          markerEnd: f ? "url(#arrowHot)" : "url(#arrow)"
        },
        i
      );
    }),
    c.map((t) => {
      const i = d.get(t.id);
      if (!i) return null;
      const a = W(t.icon), l = t.status === "running", f = r && r !== t.id && !x.some((s) => s.from === r && s.to === t.id || s.to === r && s.from === t.id);
      return /* @__PURE__ */ e.jsxs(
        "g",
        {
          transform: `translate(${i.x},${i.y})`,
          className: "cursor-pointer",
          opacity: f ? 0.4 : t.enabled ? 1 : 0.45,
          onMouseEnter: () => u(t.id),
          onMouseLeave: () => u(null),
          onClick: () => $(`/agents/${t.id}`),
          children: [
            l && /* @__PURE__ */ e.jsxs("circle", { r: 30, fill: "none", stroke: t.avatar_color, strokeWidth: 2, children: [
              /* @__PURE__ */ e.jsx("animate", { attributeName: "r", values: "28;42", dur: "1.6s", repeatCount: "indefinite" }),
              /* @__PURE__ */ e.jsx("animate", { attributeName: "opacity", values: "0.7;0", dur: "1.6s", repeatCount: "indefinite" })
            ] }),
            /* @__PURE__ */ e.jsx("circle", { r: 28, fill: "rgb(var(--card))", stroke: t.avatar_color, strokeOpacity: 0.55, strokeWidth: 1.4 }),
            /* @__PURE__ */ e.jsx("circle", { r: 28, fill: t.avatar_color, fillOpacity: 0.1 }),
            /* @__PURE__ */ e.jsx("foreignObject", { x: -11, y: -11, width: 22, height: 22, children: /* @__PURE__ */ e.jsx(a, { style: { color: t.avatar_color, width: 22, height: 22 } }) }),
            /* @__PURE__ */ e.jsx("text", { y: 46, textAnchor: "middle", fontSize: 13, fill: "rgb(var(--fg))", children: t.codename }),
            /* @__PURE__ */ e.jsx("text", { y: 62, textAnchor: "middle", fontSize: 10.5, fill: "rgb(var(--muted))", children: t.name.length > 30 ? t.name.slice(0, 29) + "…" : t.name }),
            /* @__PURE__ */ e.jsx("circle", { cx: 20, cy: -20, r: 5, fill: l ? "rgb(var(--accent))" : t.status === "error" ? "rgb(var(--danger))" : t.enabled ? "rgb(var(--success))" : "rgb(var(--subtle))", stroke: "rgb(var(--card))", strokeWidth: 2 })
          ]
        },
        t.id
      );
    })
  ] });
}
function S({ steps: c, agents: k, entry: j, mode: $ }) {
  const y = E.useMemo(() => {
    var w;
    const n = new Map(c.map((o) => [o.id, o])), d = new Map(c.map((o) => [o.id, 0]));
    c.forEach((o) => o.next.forEach((h) => n.has(h) && d.set(h, (d.get(h) ?? 0) + 1)));
    const r = /* @__PURE__ */ new Map(), x = c.filter((o) => (d.get(o.id) ?? 0) === 0 || o.agent_id === j), t = (x.length ? x : c.slice(0, 1)).map((o) => o.id);
    t.forEach((o) => r.set(o, 0));
    let i = 0;
    for (; t.length && i++ < 500; ) {
      const o = t.shift(), h = r.get(o) ?? 0;
      for (const p of ((w = n.get(o)) == null ? void 0 : w.next) ?? [])
        n.has(p) && (!r.has(p) || r.get(p) < h + 1 && h + 1 < c.length) && (r.set(p, h + 1), t.push(p));
    }
    c.forEach((o) => !r.has(o.id) && r.set(o.id, 0));
    const a = /* @__PURE__ */ new Map();
    c.forEach((o) => {
      const h = r.get(o.id);
      a.set(h, [...a.get(h) ?? [], o.id]);
    });
    const l = 210, f = 96, s = Math.max(1, ...[...a.values()].map((o) => o.length)), m = /* @__PURE__ */ new Map();
    [...a.entries()].forEach(([o, h]) => {
      h.forEach((p, M) => {
        m.set(p, { x: 20 + o * l, y: 20 + (M + (s - h.length) / 2) * f });
      });
    });
    const v = 20 + (Math.max(0, ...a.keys()) + 1) * l, b = 20 + s * f;
    return { pos: m, width: v, height: b, byId: n };
  }, [c, j, $]), u = 170, g = 58;
  return /* @__PURE__ */ e.jsx("div", { className: "scrollbar-thin overflow-x-auto", children: /* @__PURE__ */ e.jsxs("svg", { width: y.width, height: y.height, className: "min-w-full", children: [
    /* @__PURE__ */ e.jsx("defs", { children: /* @__PURE__ */ e.jsx("marker", { id: "dagArrow", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "7", markerHeight: "7", orient: "auto-start-reverse", children: /* @__PURE__ */ e.jsx("path", { d: "M 0 0 L 10 5 L 0 10 z", fill: "rgb(var(--accent) / .7)" }) }) }),
    c.flatMap(
      (n) => n.next.filter((d) => y.pos.has(d)).map((d) => {
        const r = y.pos.get(n.id), x = y.pos.get(d), t = x.x <= r.x, i = r.x + u, a = r.y + g / 2, l = x.x, f = x.y + g / 2, s = t ? `M ${r.x + u / 2} ${r.y + g} C ${r.x + u / 2} ${r.y + g + 40}, ${x.x + u / 2} ${x.y + g + 40}, ${x.x + u / 2} ${x.y + g + 2}` : `M ${i} ${a} C ${i + 40} ${a}, ${l - 40} ${f}, ${l - 2} ${f}`;
        return /* @__PURE__ */ e.jsx("path", { d: s, fill: "none", stroke: "rgb(var(--accent) / .45)", strokeWidth: 1.4, strokeDasharray: $ === "swarm" ? "4 4" : void 0, markerEnd: "url(#dagArrow)" }, `${n.id}-${d}`);
      })
    ),
    c.map((n) => {
      const d = y.pos.get(n.id), r = k.get(n.agent_id), x = W(r == null ? void 0 : r.icon), t = (r == null ? void 0 : r.avatar_color) ?? "rgb(var(--accent))", i = n.agent_id === j;
      return /* @__PURE__ */ e.jsxs("g", { transform: `translate(${d.x},${d.y})`, children: [
        /* @__PURE__ */ e.jsx("rect", { width: u, height: g, rx: 12, fill: "rgb(var(--card2))", stroke: i ? "rgb(var(--accent))" : "rgb(var(--line))", strokeWidth: i ? 1.5 : 1 }),
        /* @__PURE__ */ e.jsx("rect", { x: 10, y: 14, width: 30, height: 30, rx: 8, fill: t, fillOpacity: 0.12, stroke: t, strokeOpacity: 0.35 }),
        /* @__PURE__ */ e.jsx("foreignObject", { x: 17, y: 21, width: 16, height: 16, children: /* @__PURE__ */ e.jsx(x, { style: { color: t, width: 16, height: 16 } }) }),
        /* @__PURE__ */ e.jsx("text", { x: 50, y: 26, fontSize: 12.5, fill: "rgb(var(--fg))", children: n.label.length > 17 ? n.label.slice(0, 16) + "…" : n.label }),
        /* @__PURE__ */ e.jsxs("text", { x: 50, y: 43, fontSize: 10.5, fill: "rgb(var(--muted))", children: [
          ((r == null ? void 0 : r.codename) ?? n.agent_id).slice(0, 18),
          n.condition ? " · if" : ""
        ] }),
        i && /* @__PURE__ */ e.jsx("text", { x: u - 10, y: 14, fontSize: 9, textAnchor: "end", fill: "rgb(var(--accent))", children: "ENTRY" })
      ] }, n.id);
    })
  ] }) });
}
export {
  S as D,
  z as S
};
