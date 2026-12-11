import { c, R as g, z as j, d as y, j as s, a as r } from "./capabilities-Bzo_5_2m.js";
import { P as _, e as k, g as n, C as a, p as v, a as N, h as w, q as f, j as b } from "./ui-D_vQq_6R.js";
import { A } from "./icons-CJVmP92l.js";
import { d as l, f as h, a as S, b as C, r as z } from "./format-fvDJybve.js";
import { T as q } from "./timer-C12fH_f1.js";
import { C as H } from "./cpu-Dy6YYteS.js";
import { P, S as R } from "./server-C2VnUK4d.js";
import { A as T } from "./siren-Dw8bOX89.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const i = {
  name: "database",
  size: 24,
  node: [
    ["ellipse", { cx: "12", cy: "5", rx: "9", ry: "3", key: "msslwz" }],
    ["path", { d: "M3 5V19A9 3 0 0 0 21 19V5", key: "1wlel7" }],
    ["path", { d: "M3 12A9 3 0 0 0 21 12", key: "mv7ke4" }]
  ]
};
i.node;
const D = c(i);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const d = {
  name: "webhook",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2",
        key: "q3hayz"
      }
    ],
    ["path", { d: "m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06", key: "1go1hn" }],
    ["path", { d: "m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8", key: "qlwsc0" }]
  ]
};
d.node;
const M = c(d), I = { api: R, database: D, wazuh_mcp: P, model: H, scheduler: q, ingestion: M };
function Q() {
  const o = g(), m = j(), x = y(), u = [
    {
      key: "agent",
      header: "Agent",
      cell: (e) => /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ s.jsx(A, { icon: e.icon, color: e.avatar_color, size: "sm", running: e.status === "running" }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("div", { className: "whitespace-nowrap", children: e.codename }),
          /* @__PURE__ */ s.jsx("div", { className: "text-[11px] text-subtle", children: e.name })
        ] })
      ] }),
      sort: (e) => e.codename
    },
    { key: "score", header: "Health", cell: (e) => /* @__PURE__ */ s.jsx(f, { score: e.health.score, size: 34, stroke: 3 }), sort: (e) => e.health.score },
    { key: "status", header: "Status", cell: (e) => /* @__PURE__ */ s.jsx(b, { value: e.enabled ? e.health.status : "disabled" }), sort: (e) => e.health.status },
    { key: "runs", header: "Runs 24h", cell: (e) => h(e.health.runs_24h), sort: (e) => e.health.runs_24h },
    { key: "err", header: "Error rate", cell: (e) => /* @__PURE__ */ s.jsx("span", { className: r(e.health.error_rate > 0.1 && "text-danger"), children: S(e.health.error_rate, 1, !0) }), sort: (e) => e.health.error_rate },
    { key: "avg", header: "Avg latency", cell: (e) => l(e.health.avg_latency_ms), sort: (e) => e.health.avg_latency_ms },
    { key: "p95", header: "p95", cell: (e) => l(e.health.p95_latency_ms), sort: (e) => e.health.p95_latency_ms },
    { key: "tok", header: "Tokens 24h", cell: (e) => h(e.health.tokens_24h), sort: (e) => e.health.tokens_24h },
    { key: "cost", header: "Cost 24h", cell: (e) => C(e.health.cost_24h_usd), sort: (e) => e.health.cost_24h_usd },
    { key: "last", header: "Last run", cell: (e) => /* @__PURE__ */ s.jsx("span", { className: "whitespace-nowrap text-muted", children: z(e.health.last_run_at) }), sort: (e) => e.health.last_run_at ?? "" },
    {
      key: "lasterr",
      header: "Last error",
      cell: (e) => e.health.last_error ? /* @__PURE__ */ s.jsx("span", { className: "line-clamp-1 max-w-[220px] text-xs text-danger", title: e.health.last_error, children: e.health.last_error }) : /* @__PURE__ */ s.jsx("span", { className: "text-subtle", children: "—" })
    }
  ];
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(_, { title: "Sức khỏe Agent", subtitle: "Thành phần nền tảng, độ tin cậy, độ trễ và chi phí theo Agent" }),
    /* @__PURE__ */ s.jsxs(k, { children: [
      /* @__PURE__ */ s.jsx(n, { q: o, children: (e) => /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("div", { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6", children: e.components.map((t) => {
          const p = I[t.id] ?? T;
          return /* @__PURE__ */ s.jsxs(a, { className: "p-4", children: [
            /* @__PURE__ */ s.jsxs("div", { className: "flex items-center justify-between", children: [
              /* @__PURE__ */ s.jsx(p, { className: "h-4 w-4 text-muted" }),
              /* @__PURE__ */ s.jsx(v, { value: t.status, pulse: t.status === "down" })
            ] }),
            /* @__PURE__ */ s.jsx("div", { className: "mt-3 text-sm", children: t.name }),
            /* @__PURE__ */ s.jsxs("div", { className: "mt-0.5 flex items-center gap-2 text-xs", children: [
              /* @__PURE__ */ s.jsx("span", { className: r(t.status === "healthy" ? "text-success" : t.status === "degraded" ? "text-warn" : t.status === "down" ? "text-danger" : "text-muted"), children: t.status }),
              t.latency_ms !== null && /* @__PURE__ */ s.jsx("span", { className: "text-subtle", children: l(t.latency_ms) })
            ] }),
            /* @__PURE__ */ s.jsx("div", { className: "mt-2 line-clamp-2 text-[11px] text-subtle", title: t.detail, children: t.detail })
          ] }, t.id);
        }) }),
        /* @__PURE__ */ s.jsx("div", { className: "grid grid-cols-2 gap-3 lg:grid-cols-4", children: [
          { k: "Agents", v: e.swarm.agents_total },
          { k: "Healthy agents", v: e.swarm.agents_healthy },
          { k: "Runs in progress", v: e.swarm.runs_running },
          { k: "Queue depth", v: e.swarm.queue_depth }
        ].map((t) => /* @__PURE__ */ s.jsxs(a, { className: "p-4", children: [
          /* @__PURE__ */ s.jsx("div", { className: "text-xs text-muted", children: t.k }),
          /* @__PURE__ */ s.jsx("div", { className: "mt-1 text-2xl font-light", children: t.v })
        ] }, t.k)) })
      ] }) }),
      /* @__PURE__ */ s.jsxs(a, { children: [
        /* @__PURE__ */ s.jsx(N, { title: "Sức khỏe từng Agent", subtitle: "Điểm tổng hợp tỷ lệ lỗi, độ trễ và thời gian gần nhất" }),
        /* @__PURE__ */ s.jsx("div", { className: "pt-2", children: /* @__PURE__ */ s.jsx(n, { q: m, children: (e) => /* @__PURE__ */ s.jsx(w, { rows: e, columns: u, rowKey: (t) => t.id, onRowClick: (t) => x(`/agents/${t.id}`), initialSort: { key: "score", dir: "asc" } }) }) })
      ] })
    ] })
  ] });
}
export {
  Q as default
};
