import { d as n, j as s } from "./capabilities-Bzo_5_2m.js";
import { h as c, j as d } from "./ui-D_vQq_6R.js";
import { r as i, d as m, f as x, b as u } from "./format-fvDJybve.js";
function j({ runs: a, hideCase: r }) {
  const l = n(), o = [
    { key: "started", header: "Started", cell: (e) => /* @__PURE__ */ s.jsx("span", { className: "whitespace-nowrap text-muted", children: i(e.started_at) }), sort: (e) => e.started_at },
    {
      key: "wf",
      header: "Workflow",
      cell: (e) => /* @__PURE__ */ s.jsxs("div", { children: [
        /* @__PURE__ */ s.jsx("div", { className: "whitespace-nowrap", children: e.workflow_name }),
        /* @__PURE__ */ s.jsxs("div", { className: "text-[11px] text-subtle", children: [
          e.mode,
          " · ",
          e.trigger
        ] })
      ] }),
      sort: (e) => e.workflow_name
    },
    { key: "status", header: "Status", cell: (e) => /* @__PURE__ */ s.jsx(d, { value: e.status }), sort: (e) => e.status },
    {
      key: "agents",
      header: "Agents",
      cell: (e) => /* @__PURE__ */ s.jsxs("div", { className: "flex max-w-[260px] flex-wrap gap-1", children: [
        e.agents.slice(0, 4).map((t) => /* @__PURE__ */ s.jsx("span", { className: "chip", children: t }, t)),
        e.agents.length > 4 && /* @__PURE__ */ s.jsxs("span", { className: "chip", children: [
          "+",
          e.agents.length - 4
        ] })
      ] })
    },
    ...r ? [] : [{ key: "case", header: "Incident", cell: (e) => /* @__PURE__ */ s.jsx("span", { className: "font-mono text-xs text-muted", children: e.case_number ?? "—" }) }],
    { key: "dur", header: "Duration", cell: (e) => m(e.duration_ms), sort: (e) => e.duration_ms ?? 0 },
    { key: "tools", header: "Tool calls", cell: (e) => e.tool_calls, sort: (e) => e.tool_calls },
    { key: "tokens", header: "Tokens", cell: (e) => x(e.tokens_in + e.tokens_out), sort: (e) => e.tokens_in + e.tokens_out },
    { key: "cost", header: "Cost", cell: (e) => u(e.cost_usd), sort: (e) => e.cost_usd },
    { key: "err", header: "Errors", cell: (e) => e.errors ? /* @__PURE__ */ s.jsx("span", { className: "text-danger", children: e.errors }) : /* @__PURE__ */ s.jsx("span", { className: "text-subtle", children: "0" }), sort: (e) => e.errors }
  ];
  return /* @__PURE__ */ s.jsx(c, { rows: a, columns: o, rowKey: (e) => e.id, onRowClick: (e) => l(`/runs/${e.id}`), initialSort: { key: "started", dir: "desc" }, empty: /* @__PURE__ */ s.jsx("p", { className: "p-8 text-center text-sm text-muted", children: "No runs yet." }) });
}
export {
  j as R
};
