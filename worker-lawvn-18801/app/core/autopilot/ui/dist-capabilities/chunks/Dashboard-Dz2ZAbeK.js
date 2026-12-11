import { c as w, r as u, u as _, j as e, L as p, a as g, b as k, d as C } from "./capabilities-Bzo_5_2m.js";
import { P as S, S as j, E as D, C as r, a as o, b as i, R as A, D as M, c as m, A as T, d as R } from "./ui-D_vQq_6R.js";
import { u as b, L as W, T as E, W as $, D as I } from "./charts-CvTmVyic.js";
import { f as c, a as L, b as P, r as z } from "./format-fvDJybve.js";
import { d as K } from "./Layout-C9O0VMzX.js";
import { S as q, A as H } from "./siren-Dw8bOX89.js";
import { S as f } from "./shield-check-BTHIZumn.js";
import { R as v } from "./radio-ClqBG1r8.js";
import { C as F } from "./clipboard-check-Dbnvy_Rk.js";
import { A as B } from "./arrow-right-2pJ3hgiu.js";
import { B as U } from "./bot-CVC6E2kp.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N = {
  name: "clock",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 6v6l4 2", key: "mmk7yg" }]
  ]
};
N.node;
const y = w(N);
function xe() {
  const [t, a] = u.useState("24h"), l = _(t), s = l.data;
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      S,
      {
        title: "Trung tâm điều phối",
        subtitle: "Kết quả phát hiện, hoạt động Agent và xử lý trong dữ liệu Wazuh",
        right: /* @__PURE__ */ e.jsx(j, { value: t, onChange: a, options: [{ value: "24h", label: "Day" }, { value: "7d", label: "Weekly" }, { value: "30d", label: "Monthly" }] })
      }
    ),
    l.error ? /* @__PURE__ */ e.jsx(D, { error: l.error, onRetry: () => l.refetch() }) : /* @__PURE__ */ e.jsxs("div", { className: "space-y-4 p-4 md:p-6", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 xl:grid-cols-[1fr_380px]", children: [
        /* @__PURE__ */ e.jsx(O, { d: s, range: t }),
        /* @__PURE__ */ e.jsx(X, { d: s })
      ] }),
      /* @__PURE__ */ e.jsx(G, { d: s }),
      /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 xl:grid-cols-2", children: [
        /* @__PURE__ */ e.jsx(J, { d: s }),
        /* @__PURE__ */ e.jsx(Q, { d: s })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 lg:grid-cols-2 xl:grid-cols-3", children: [
        /* @__PURE__ */ e.jsx(V, { d: s }),
        /* @__PURE__ */ e.jsx(Y, { d: s }),
        /* @__PURE__ */ e.jsx(Z, {})
      ] })
    ] })
  ] });
}
function O({ d: t, range: a }) {
  const l = b();
  return /* @__PURE__ */ e.jsxs(r, { glow: !0, className: "overflow-hidden", children: [
    /* @__PURE__ */ e.jsx(
      o,
      {
        title: "Phát hiện và xử lý",
        right: /* @__PURE__ */ e.jsxs("span", { className: "text-xs text-muted", children: [
          a === "24h" ? "Hourly" : "Daily",
          " buckets"
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx("div", { className: "px-5 pt-2", children: /* @__PURE__ */ e.jsx(
      W,
      {
        items: [
          { label: "Alerts", color: l.accent },
          { label: "Incidents", color: l.danger },
          { label: "Actions", color: l.info },
          { label: "Contained", color: l.success }
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsx("div", { className: "px-2 pb-3 pt-2", children: t ? /* @__PURE__ */ e.jsx(E, { data: t.traffic, range: a }) : /* @__PURE__ */ e.jsx(i, { className: "mx-3 h-[290px]" }) })
  ] });
}
function X({ d: t }) {
  const a = t ? [
    { icon: /* @__PURE__ */ e.jsx(q, { className: "h-4 w-4" }), tone: "danger", value: c(t.kpis.incidents.value), label: "Incidents", delta: t.kpis.incidents.delta_pct, goodDown: !0, to: "/cases" },
    { icon: /* @__PURE__ */ e.jsx(f, { className: "h-4 w-4" }), tone: "success", value: c(t.kpis.auto_contained.value), label: "Threats contained", delta: t.kpis.auto_contained.delta_pct, goodDown: !1, to: "/approvals" },
    { icon: /* @__PURE__ */ e.jsx(v, { className: "h-4 w-4" }), tone: "accent", value: c(t.kpis.alerts.value), label: "Alerts", delta: t.kpis.alerts.delta_pct, goodDown: !0, to: "/alerts" },
    { icon: /* @__PURE__ */ e.jsx(y, { className: "h-4 w-4" }), tone: "info", value: `${c(t.kpis.mttr_minutes.value)}m`, label: "Mean time to respond", delta: t.kpis.mttr_minutes.delta_pct, goodDown: !0, to: "/metrics" },
    { icon: /* @__PURE__ */ e.jsx(F, { className: "h-4 w-4" }), tone: "warn", value: c(t.kpis.pending_approvals.value), label: "Pending approvals", delta: null, goodDown: !0, to: "/approvals" }
  ] : [];
  return /* @__PURE__ */ e.jsxs(r, { className: "bg-gradient-to-b from-card to-bg", children: [
    /* @__PURE__ */ e.jsx(o, { title: "Tổng hợp trong kỳ" }),
    /* @__PURE__ */ e.jsxs("div", { className: "px-5 pb-3 pt-2", children: [
      !t && Array.from({ length: 5 }).map((l, s) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-3 border-b border-line/70 py-3.5 last:border-0", children: [
        /* @__PURE__ */ e.jsx(i, { className: "h-10 w-10 rounded-full" }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex-1 space-y-1.5", children: [
          /* @__PURE__ */ e.jsx(i, { className: "h-4 w-20" }),
          /* @__PURE__ */ e.jsx(i, { className: "h-3 w-28" })
        ] })
      ] }, s)),
      a.map((l) => /* @__PURE__ */ e.jsxs(p, { to: l.to, className: "group flex items-center gap-3.5 border-b border-line/70 py-3 last:border-0", children: [
        /* @__PURE__ */ e.jsx(A, { tone: l.tone, children: l.icon }),
        /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-lg leading-tight", children: l.value }),
            l.delta !== null && /* @__PURE__ */ e.jsx(M, { value: l.delta, goodWhenDown: l.goodDown })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "text-sm text-muted", children: l.label })
        ] }),
        /* @__PURE__ */ e.jsx(B, { className: "h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-fg" })
      ] }, l.label))
    ] })
  ] });
}
function G({ d: t }) {
  const a = t == null ? void 0 : t.swarm, l = [
    { label: "Agents active", value: a ? `${a.agents_active}/${a.agents_total}` : "—", icon: U },
    { label: "Runs (24h)", value: a ? c(a.runs_24h) : "—", icon: H },
    { label: "Run success", value: a ? L(a.success_rate, 1, !0) : "—", icon: f },
    { label: "Tokens (24h)", value: a ? c(a.tokens_24h) : "—", icon: v },
    { label: "Model cost (24h)", value: a ? P(a.cost_24h_usd) : "—", icon: y }
  ];
  return /* @__PURE__ */ e.jsx(r, { className: "grid grid-cols-2 divide-line sm:grid-cols-3 lg:grid-cols-5 lg:divide-x", children: l.map((s) => /* @__PURE__ */ e.jsxs(p, { to: "/health", className: "flex items-center gap-3 px-5 py-3.5 hover:bg-card2/40", children: [
    /* @__PURE__ */ e.jsx(s.icon, { className: "h-4 w-4 text-accent" }),
    /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("div", { className: "text-[15px]", children: s.value }),
      /* @__PURE__ */ e.jsx("div", { className: "text-xs text-muted", children: s.label })
    ] })
  ] }, s.label)) });
}
function J({ d: t }) {
  const [a, l] = u.useState("map"), s = (t == null ? void 0 : t.attack_sources) ?? [];
  return /* @__PURE__ */ e.jsxs(r, { children: [
    /* @__PURE__ */ e.jsx(
      o,
      {
        title: "Nguồn tấn công",
        right: /* @__PURE__ */ e.jsx(j, { size: "sm", value: a, onChange: l, options: [{ value: "map", label: "Locations" }, { value: "list", label: "Ranking" }] })
      }
    ),
    /* @__PURE__ */ e.jsx("div", { className: "p-3", children: t ? a === "map" ? s.length ? /* @__PURE__ */ e.jsx($, { points: s.map((n) => ({ key: n.country, label: n.country_name, lat: n.lat, lon: n.lon, value: n.count, pct: n.pct, flag: n.country })), height: 330 }) : /* @__PURE__ */ e.jsx(m, { title: "Không có nguồn bên ngoài", body: "No alerts with a geolocated source IP in this period." }) : /* @__PURE__ */ e.jsxs("div", { className: "space-y-2.5 px-2 py-1", children: [
      s.slice(0, 10).map((n) => {
        var x;
        return /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ e.jsx("span", { children: n.country_name }),
            /* @__PURE__ */ e.jsxs("span", { className: "text-muted", children: [
              c(n.count),
              " · ",
              n.pct.toFixed(1),
              "%"
            ] })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "mt-1 h-1.5 overflow-hidden rounded-full bg-line", children: /* @__PURE__ */ e.jsx("div", { className: "h-full rounded-full bg-accent", style: { width: `${Math.min(100, n.count / Math.max(1, ((x = s[0]) == null ? void 0 : x.count) ?? 1) * 100)}%` } }) })
        ] }, n.country);
      }),
      !s.length && /* @__PURE__ */ e.jsx(m, { title: "Không có nguồn bên ngoài" })
    ] }) : /* @__PURE__ */ e.jsx(i, { className: "h-[320px]" }) })
  ] });
}
function Q({ d: t }) {
  const a = (t == null ? void 0 : t.top_targets) ?? [], l = Math.max(1, ...a.map((s) => s.alerts));
  return /* @__PURE__ */ e.jsxs(r, { children: [
    /* @__PURE__ */ e.jsx(o, { title: "Thiết bị bị nhắm đến nhiều nhất", subtitle: "Agent Wazuh theo số lượng cảnh báo" }),
    /* @__PURE__ */ e.jsx("div", { className: "px-5 pb-4 pt-3", children: t ? a.length ? /* @__PURE__ */ e.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { className: "text-xs text-muted", children: [
        /* @__PURE__ */ e.jsx("th", { className: "pb-2 text-left font-normal", children: "Điểm cuối" }),
        /* @__PURE__ */ e.jsx("th", { className: "pb-2 text-right font-normal", children: "Sự kiện" }),
        /* @__PURE__ */ e.jsx("th", { className: "pb-2 text-right font-normal", children: "Cảnh báo" }),
        /* @__PURE__ */ e.jsx("th", { className: "pb-2 text-right font-normal", children: "Xu hướng" })
      ] }) }),
      /* @__PURE__ */ e.jsx("tbody", { children: a.slice(0, 10).map((s) => /* @__PURE__ */ e.jsxs("tr", { className: "border-t border-line/50", children: [
        /* @__PURE__ */ e.jsx("td", { className: "py-1.5", children: /* @__PURE__ */ e.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ e.jsx("div", { className: "absolute inset-y-0 left-0 rounded bg-card2", style: { width: `${Math.max(18, s.alerts / l * 100)}%` } }),
          /* @__PURE__ */ e.jsxs("div", { className: "relative truncate px-1.5 py-1", children: [
            s.agent_name,
            " ",
            /* @__PURE__ */ e.jsx("span", { className: "text-xs text-subtle", children: s.ip })
          ] })
        ] }) }),
        /* @__PURE__ */ e.jsx("td", { className: "py-1.5 text-right", children: s.incidents > 0 ? /* @__PURE__ */ e.jsx("span", { className: "inline-flex min-w-[26px] justify-center rounded-md border border-danger/30 bg-danger/10 px-1.5 text-xs text-danger", children: s.incidents }) : /* @__PURE__ */ e.jsx("span", { className: "text-subtle", children: "--" }) }),
        /* @__PURE__ */ e.jsx("td", { className: "py-1.5 text-right", children: c(s.alerts) }),
        /* @__PURE__ */ e.jsx("td", { className: g("py-1.5 text-right", s.trend_pct > 0 ? "text-danger" : "text-success"), children: /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-0.5", children: [
          Math.abs(s.trend_pct).toFixed(1),
          "%",
          s.trend_pct > 0 ? /* @__PURE__ */ e.jsx(T, { className: "h-3 w-3" }) : /* @__PURE__ */ e.jsx(R, { className: "h-3 w-3" })
        ] }) })
      ] }, s.agent_id)) })
    ] }) : /* @__PURE__ */ e.jsx(m, { title: "Chưa có đối tượng" }) : /* @__PURE__ */ e.jsx(i, { className: "h-[320px]" }) })
  ] });
}
function V({ d: t }) {
  const a = b(), l = { critical: a.danger, high: a.accent, medium: a.warn, low: a.info, informational: a.subtle }, s = ((t == null ? void 0 : t.severity_breakdown) ?? []).map((n) => ({ name: n.severity, value: n.count, color: l[n.severity] ?? a.subtle }));
  return /* @__PURE__ */ e.jsxs(r, { children: [
    /* @__PURE__ */ e.jsx(o, { title: "Mức độ cảnh báo" }),
    /* @__PURE__ */ e.jsxs("div", { className: "grid grid-cols-[1fr_1fr] items-center gap-2 p-4", children: [
      t ? /* @__PURE__ */ e.jsx(I, { data: s, centerLabel: "alerts" }) : /* @__PURE__ */ e.jsx(i, { className: "h-[180px]" }),
      /* @__PURE__ */ e.jsx("div", { className: "space-y-2", children: s.map((n) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between text-sm", children: [
        /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-2 capitalize text-muted", children: [
          /* @__PURE__ */ e.jsx("span", { className: "h-2 w-2 rounded-full", style: { background: n.color } }),
          n.name === "informational" ? "info" : n.name
        ] }),
        /* @__PURE__ */ e.jsx("span", { children: c(n.value) })
      ] }, n.name)) })
    ] })
  ] });
}
function Y({ d: t }) {
  const a = (t == null ? void 0 : t.mitre_top) ?? [], l = Math.max(1, ...a.map((s) => s.count));
  return /* @__PURE__ */ e.jsxs(r, { children: [
    /* @__PURE__ */ e.jsx(o, { title: "Kỹ thuật MITRE ATT&CK nổi bật" }),
    /* @__PURE__ */ e.jsxs("div", { className: "space-y-3 p-5 pt-4", children: [
      !t && /* @__PURE__ */ e.jsx(i, { className: "h-[170px]" }),
      t && !a.length && /* @__PURE__ */ e.jsx(m, { title: "Chưa ánh xạ kỹ thuật" }),
      a.slice(0, 6).map((s) => /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2 text-sm", children: [
          /* @__PURE__ */ e.jsxs("span", { className: "truncate", children: [
            /* @__PURE__ */ e.jsx("span", { className: "mr-1.5 font-mono text-xs text-accent", children: s.technique_id }),
            s.name
          ] }),
          /* @__PURE__ */ e.jsx("span", { className: "text-muted", children: c(s.count) })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex items-center gap-2", children: [
          /* @__PURE__ */ e.jsx("div", { className: "h-1 flex-1 overflow-hidden rounded-full bg-line", children: /* @__PURE__ */ e.jsx("div", { className: "h-full rounded-full bg-accent/80", style: { width: `${s.count / l * 100}%` } }) }),
          /* @__PURE__ */ e.jsx("span", { className: "w-28 truncate text-right text-[10.5px] text-subtle", children: s.tactic })
        ] })
      ] }, s.technique_id))
    ] })
  ] });
}
function Z() {
  const { events: t, connected: a } = k(), l = C(), s = t.filter((n) => n.type !== "run.step").slice(0, 12);
  return /* @__PURE__ */ e.jsxs(r, { className: "lg:col-span-2 xl:col-span-1", children: [
    /* @__PURE__ */ e.jsx(
      o,
      {
        title: "Hoạt động điều phối",
        right: /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5 text-xs text-muted", children: [
          /* @__PURE__ */ e.jsx("span", { className: g("h-1.5 w-1.5 rounded-full", a ? "animate-pulse bg-success" : "bg-subtle") }),
          a ? "streaming" : "offline"
        ] })
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "scrollbar-thin max-h-[260px] overflow-y-auto px-5 pb-4 pt-2", children: [
      !s.length && /* @__PURE__ */ e.jsx("p", { className: "py-10 text-center text-sm text-muted", children: "Đang chờ hoạt động Agent…" }),
      s.map((n, x) => {
        const d = n.data, h = n.type.startsWith("run.") && typeof d.run_id == "string" ? `/runs/${d.run_id}` : n.type.startsWith("case.") && typeof d.id == "string" ? `/cases/${d.id}` : n.type.startsWith("action.") ? "/approvals" : null;
        return /* @__PURE__ */ e.jsxs(
          "button",
          {
            onClick: () => h && l(h),
            className: "flex w-full items-start gap-3 border-b border-line/50 py-2 text-left last:border-0",
            children: [
              /* @__PURE__ */ e.jsx("span", { className: "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" }),
              /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 text-sm", children: K(n.type, d) }),
              /* @__PURE__ */ e.jsx("span", { className: "shrink-0 text-[11px] text-subtle", children: z(new Date(n.at).toISOString()) })
            ]
          },
          x
        );
      })
    ] })
  ] });
}
export {
  xe as default
};
