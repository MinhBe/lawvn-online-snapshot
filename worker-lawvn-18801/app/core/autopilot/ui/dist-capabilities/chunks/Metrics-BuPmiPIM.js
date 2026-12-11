import { r as g, z as y, j as s, V as f } from "./capabilities-Bzo_5_2m.js";
import { P as k, f as p, S as A, e as E, C as j, a as b, b as v, E as T } from "./ui-D_vQq_6R.js";
import { u as w, S as C } from "./charts-CvTmVyic.js";
import { f as d, d as M, b as P } from "./format-fvDJybve.js";
const h = [
  { id: "runs", label: "Runs", fmt: (e) => d(e), color: "accent" },
  { id: "tokens", label: "Tokens", fmt: (e) => d(e), color: "info" },
  { id: "latency", label: "Avg latency", fmt: (e) => M(e), color: "warn" },
  { id: "errors", label: "Errors", fmt: (e) => d(e), color: "danger" },
  { id: "cost", label: "Model cost", fmt: (e) => P(e), color: "success" },
  { id: "tool_calls", label: "Tool calls", fmt: (e) => d(e), color: "accent" }
], u = ["#ff8127", "#4f6bff", "#22c55e", "#ef4444", "#eab308", "#a855f7", "#14b8a6", "#ec4899", "#f97316", "#38bdf8", "#84cc16", "#f43f5e"];
function B() {
  const [e, n] = g.useState("24h"), [o, t] = g.useState(""), r = y();
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(
      k,
      {
        title: "Chỉ số",
        subtitle: "Thông lượng, độ trễ, lỗi và chi phí. Xuất chỉ số tại /metrics cho Prometheus.",
        right: /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
          /* @__PURE__ */ s.jsx(p, { className: "w-48", value: o, onChange: t, options: [{ value: "", label: "All agents" }, ...(r.data ?? []).map((l) => ({ value: l.id, label: l.codename }))] }),
          /* @__PURE__ */ s.jsx(A, { value: e, onChange: n, options: [{ value: "24h", label: "24h" }, { value: "7d", label: "7d" }] })
        ] })
      }
    ),
    /* @__PURE__ */ s.jsxs(E, { children: [
      /* @__PURE__ */ s.jsx("div", { className: "grid gap-4 xl:grid-cols-2", children: h.map((l) => /* @__PURE__ */ s.jsx(_, { metric: l, range: e, agent: o }, l.id)) }),
      /* @__PURE__ */ s.jsx(R, { range: e })
    ] })
  ] });
}
function _({ metric: e, range: n, agent: o }) {
  var i, m, x;
  const t = f(e.id, n, o || void 0), r = w(), l = (((i = t.data) == null ? void 0 : i.points) ?? []).reduce((N, S) => N + S.value, 0), c = (m = t.data) != null && m.points.length ? l / t.data.points.length : 0, a = e.id === "latency" ? e.fmt(c) : e.fmt(l);
  return /* @__PURE__ */ s.jsxs(j, { glow: !0, children: [
    /* @__PURE__ */ s.jsx(b, { title: e.label, right: /* @__PURE__ */ s.jsx("span", { className: "text-lg", children: t.data ? a : "—" }) }),
    /* @__PURE__ */ s.jsx("div", { className: "p-3", children: t.isLoading ? /* @__PURE__ */ s.jsx(v, { className: "h-[200px]" }) : t.error ? /* @__PURE__ */ s.jsx(T, { error: t.error }) : /* @__PURE__ */ s.jsx(C, { series: [{ key: e.id, label: e.label, color: r[e.color], points: ((x = t.data) == null ? void 0 : x.points) ?? [] }], valueFormatter: e.fmt, height: 200 }) })
  ] });
}
function R({ range: e }) {
  var c;
  const [n, o] = g.useState("tokens"), t = f(n, e), r = h.find((a) => a.id === n), l = (((c = t.data) == null ? void 0 : c.by_agent) ?? []).map((a, i) => ({ key: a.agent_id.replace(/[^a-z0-9]/gi, "_"), label: a.agent_id, color: u[i % u.length], points: a.points }));
  return /* @__PURE__ */ s.jsxs(j, { children: [
    /* @__PURE__ */ s.jsx(
      b,
      {
        title: "Theo Agent",
        subtitle: "Khối lượng và chi phí của từng Agent",
        right: /* @__PURE__ */ s.jsx(p, { className: "w-40", value: n, onChange: (a) => o(a), options: h.map((a) => ({ value: a.id, label: a.label })) })
      }
    ),
    /* @__PURE__ */ s.jsxs("div", { className: "p-3", children: [
      t.isLoading ? /* @__PURE__ */ s.jsx(v, { className: "h-[280px]" }) : l.length ? /* @__PURE__ */ s.jsx(C, { series: l, valueFormatter: r.fmt, height: 280, area: !1 }) : /* @__PURE__ */ s.jsx("p", { className: "py-16 text-center text-sm text-muted", children: "Chưa có dữ liệu theo Agent." }),
      /* @__PURE__ */ s.jsx("div", { className: "flex flex-wrap gap-3 px-3 pb-2 text-xs text-muted", children: l.map((a) => /* @__PURE__ */ s.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ s.jsx("span", { className: "h-2 w-2 rounded-full", style: { background: a.color } }),
        a.label
      ] }, a.key)) })
    ] })
  ] });
}
export {
  B as default
};
