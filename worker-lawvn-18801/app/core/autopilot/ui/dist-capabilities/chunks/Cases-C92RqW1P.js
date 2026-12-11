import { c as u, e as S, r as m, m as _, d as C, j as s, L as q, a as A } from "./capabilities-Bzo_5_2m.js";
import { P as M, S as P, e as z, C as B, f as p, g as D, h as L, i as v, j as g } from "./ui-D_vQq_6R.js";
import { a as E, r as j } from "./format-fvDJybve.js";
import { S as T } from "./search-D2-TVz-i.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f = {
  name: "columns-3",
  size: 24,
  node: [
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
    ["path", { d: "M9 3v18", key: "fh3hqa" }],
    ["path", { d: "M15 3v18", key: "14nvp0" }]
  ],
  aliases: ["panels-left-right"]
};
f.node;
const U = u(f);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b = {
  name: "list",
  size: 24,
  node: [
    ["path", { d: "M3 5h.01", key: "18ugdj" }],
    ["path", { d: "M3 12h.01", key: "nlz23k" }],
    ["path", { d: "M3 19h.01", key: "noohij" }],
    ["path", { d: "M8 5h13", key: "1pao27" }],
    ["path", { d: "M8 12h13", key: "1za7za" }],
    ["path", { d: "M8 19h13", key: "m83p4d" }]
  ]
};
b.node;
const I = u(b), h = ["open", "triage", "investigating", "contained", "resolved", "closed", "false_positive"], R = ["open", "triage", "investigating", "contained", "resolved"];
function V() {
  const [n, i] = S(), [l, t] = m.useState(n.get("q") ?? ""), [r, y] = m.useState("table"), o = n.get("status") ?? "", x = n.get("severity") ?? "", N = _({ q: n.get("q") ?? void 0, status: o, severity: x }), w = C(), c = (e, a) => {
    const d = new URLSearchParams(n);
    a ? d.set(e, a) : d.delete(e), i(d, { replace: !0 });
  }, k = [
    { key: "num", header: "ID", cell: (e) => /* @__PURE__ */ s.jsx("span", { className: "font-mono text-xs text-muted", children: e.number }), sort: (e) => e.number },
    {
      key: "title",
      header: "Incident",
      cell: (e) => /* @__PURE__ */ s.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ s.jsx("div", { className: "max-w-[440px] truncate", children: e.title }),
        /* @__PURE__ */ s.jsx("div", { className: "mt-0.5 flex flex-wrap gap-1", children: e.mitre.slice(0, 3).map((a) => /* @__PURE__ */ s.jsx("span", { className: "font-mono text-[10.5px] text-subtle", children: a.technique_id }, a.technique_id)) })
      ] }),
      sort: (e) => e.title
    },
    { key: "sev", header: "Severity", cell: (e) => /* @__PURE__ */ s.jsx(v, { value: e.severity }), sort: (e) => ["informational", "low", "medium", "high", "critical"].indexOf(e.severity) },
    { key: "status", header: "Status", cell: (e) => /* @__PURE__ */ s.jsx(g, { value: e.status }), sort: (e) => h.indexOf(e.status) },
    { key: "conf", header: "Confidence", cell: (e) => E(e.confidence, 0, !0), sort: (e) => e.confidence },
    { key: "alerts", header: "Alerts", cell: (e) => e.alert_count, sort: (e) => e.alert_count },
    {
      key: "pending",
      header: "Actions",
      cell: (e) => e.pending_actions ? /* @__PURE__ */ s.jsxs("span", { className: "rounded-md border border-accent/30 bg-accent/10 px-1.5 text-xs text-accent", children: [
        e.pending_actions,
        " pending"
      ] }) : /* @__PURE__ */ s.jsx("span", { className: "text-subtle", children: "—" }),
      sort: (e) => e.pending_actions
    },
    { key: "assignee", header: "Assignee", cell: (e) => {
      var a;
      return ((a = e.assignee) == null ? void 0 : a.name) ?? /* @__PURE__ */ s.jsx("span", { className: "text-subtle", children: "Unassigned" });
    } },
    { key: "updated", header: "Updated", cell: (e) => /* @__PURE__ */ s.jsx("span", { className: "whitespace-nowrap text-muted", children: j(e.updated_at) }), sort: (e) => e.updated_at }
  ];
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(
      M,
      {
        title: "Sự kiện",
        subtitle: "Cases opened by the swarm from correlated Wazuh alerts",
        right: /* @__PURE__ */ s.jsx(
          P,
          {
            value: r,
            onChange: y,
            options: [
              { value: "table", label: /* @__PURE__ */ s.jsx(I, { className: "h-4 w-4" }) },
              { value: "board", label: /* @__PURE__ */ s.jsx(U, { className: "h-4 w-4" }) }
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ s.jsx(z, { children: /* @__PURE__ */ s.jsxs(B, { children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex flex-wrap items-center gap-2 border-b border-line p-3", children: [
        /* @__PURE__ */ s.jsxs(
          "form",
          {
            className: "relative min-w-[220px] flex-1",
            onSubmit: (e) => {
              e.preventDefault(), c("q", l.trim());
            },
            children: [
              /* @__PURE__ */ s.jsx(T, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" }),
              /* @__PURE__ */ s.jsx("input", { className: "input pl-9", placeholder: "Search incidents…", value: l, onChange: (e) => t(e.target.value) })
            ]
          }
        ),
        /* @__PURE__ */ s.jsx(p, { className: "w-40", value: x, onChange: (e) => c("severity", e), options: ["", "critical", "high", "medium", "low"].map((e) => ({ value: e, label: e || "All severities" })) }),
        r === "table" && /* @__PURE__ */ s.jsx(p, { className: "w-40", value: o, onChange: (e) => c("status", e), options: ["", ...h].map((e) => ({ value: e, label: e ? e.replace("_", " ") : "All statuses" })) })
      ] }),
      /* @__PURE__ */ s.jsx(D, { q: N, children: (e) => r === "table" ? /* @__PURE__ */ s.jsx(L, { rows: e.items, columns: k, rowKey: (a) => a.id, onRowClick: (a) => w(`/cases/${a.id}`), initialSort: { key: "updated", dir: "desc" } }) : /* @__PURE__ */ s.jsx($, { cases: e.items }) })
    ] }) })
  ] });
}
function $({ cases: n }) {
  return /* @__PURE__ */ s.jsx("div", { className: "scrollbar-thin grid auto-cols-[minmax(250px,1fr)] grid-flow-col gap-3 overflow-x-auto p-3", children: R.map((i) => {
    const l = n.filter((t) => t.status === i);
    return /* @__PURE__ */ s.jsxs("div", { className: "rounded-xl border border-line bg-deep/40", children: [
      /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between px-3 py-2.5", children: [
        /* @__PURE__ */ s.jsx(g, { value: i }),
        /* @__PURE__ */ s.jsx("span", { className: "text-xs text-muted", children: l.length })
      ] }),
      /* @__PURE__ */ s.jsxs("div", { className: "space-y-2 p-2 pt-0", children: [
        l.map((t) => /* @__PURE__ */ s.jsxs(q, { to: `/cases/${t.id}`, className: A("block rounded-lg border border-line bg-card p-3 transition hover:border-subtle/60"), children: [
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ s.jsx("span", { className: "font-mono text-[11px] text-muted", children: t.number }),
            /* @__PURE__ */ s.jsx(v, { value: t.severity })
          ] }),
          /* @__PURE__ */ s.jsx("div", { className: "mt-1.5 line-clamp-2 text-sm", children: t.title }),
          /* @__PURE__ */ s.jsxs("div", { className: "mt-2 flex items-center justify-between text-[11px] text-subtle", children: [
            /* @__PURE__ */ s.jsxs("span", { children: [
              t.alert_count,
              " alerts"
            ] }),
            /* @__PURE__ */ s.jsx("span", { children: j(t.updated_at) })
          ] }),
          t.pending_actions > 0 && /* @__PURE__ */ s.jsxs("div", { className: "mt-2 text-[11px] text-accent", children: [
            t.pending_actions,
            " action(s) awaiting approval"
          ] })
        ] }, t.id)),
        !l.length && /* @__PURE__ */ s.jsx("div", { className: "py-6 text-center text-xs text-subtle", children: "Empty" })
      ] })
    ] }, i);
  }) });
}
export {
  V as default
};
