import { e as x, G as g, t as f, z as h, j as s } from "./capabilities-Bzo_5_2m.js";
import { P as w, e as j, C as v, f as o, g as b } from "./ui-D_vQq_6R.js";
import { R as P } from "./RunsTable-Chz06O6V.js";
function A() {
  const [a, i] = x(), r = a.get("status") ?? "", c = a.get("workflow_id") ?? "", u = a.get("agent_id") ?? "", t = g({ status: r, workflow_id: c, agent_id: u }), m = f(), p = h(), l = (e, d) => {
    const n = new URLSearchParams(a);
    d ? n.set(e, d) : n.delete(e), i(n, { replace: !0 });
  };
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(w, { title: "Phiên chạy và truy vết", subtitle: "Lịch sử phiên chạy và dấu vết từng bước" }),
    /* @__PURE__ */ s.jsx(j, { children: /* @__PURE__ */ s.jsxs(v, { children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-2 border-b border-line p-3", children: [
        /* @__PURE__ */ s.jsx(o, { className: "w-40", value: r, onChange: (e) => l("status", e), options: ["", "queued", "running", "completed", "failed", "cancelled"].map((e) => ({ value: e, label: e || "All statuses" })) }),
        /* @__PURE__ */ s.jsx(o, { className: "w-56", value: c, onChange: (e) => l("workflow_id", e), options: [{ value: "", label: "All workflows" }, ...(m.data ?? []).map((e) => ({ value: e.id, label: e.name }))] }),
        /* @__PURE__ */ s.jsx(o, { className: "w-48", value: u, onChange: (e) => l("agent_id", e), options: [{ value: "", label: "All agents" }, ...(p.data ?? []).map((e) => ({ value: e.id, label: e.codename }))] }),
        /* @__PURE__ */ s.jsx("span", { className: "ml-auto text-xs text-muted", children: t.data ? `${t.data.total} runs` : "" })
      ] }),
      /* @__PURE__ */ s.jsx(b, { q: t, children: (e) => /* @__PURE__ */ s.jsx(P, { runs: e.items }) })
    ] }) })
  ] });
}
export {
  A as default
};
