import { c as f, t as T, r as m, j as e, a as N, z as W, G as A, i as J, J as q, k, l as S, K as B, d as D } from "./capabilities-Bzo_5_2m.js";
import { P as E, e as $, g as _, B as G, C as g, a as b, s as F, F as x, f as v, u as I, l as C, t as L } from "./ui-D_vQq_6R.js";
import { D as H } from "./Graph-D3exrgPF.js";
import { R as w } from "./RunsTable-Chz06O6V.js";
import { a as Q, r as K } from "./format-fvDJybve.js";
import { P } from "./play-CQfLtCF3.js";
import { S as U } from "./save-DgtbZZBo.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O = {
  name: "git-branch",
  size: 24,
  node: [
    ["path", { d: "M15 6a9 9 0 0 0-9 9V3", key: "1cii5b" }],
    ["circle", { cx: "18", cy: "6", r: "3", key: "1h7g24" }],
    ["circle", { cx: "6", cy: "18", r: "3", key: "fqmcym" }]
  ]
};
O.node;
const V = f(O);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M = {
  name: "waypoints",
  size: 24,
  node: [
    ["path", { d: "m10.586 5.414-5.172 5.172", key: "4mc350" }],
    ["path", { d: "m18.586 13.414-5.172 5.172", key: "8c96vv" }],
    ["path", { d: "M6 12h12", key: "8npq4p" }],
    ["circle", { cx: "12", cy: "20", r: "2", key: "144qzu" }],
    ["circle", { cx: "12", cy: "4", r: "2", key: "muu5ef" }],
    ["circle", { cx: "20", cy: "12", r: "2", key: "1xzzfp" }],
    ["circle", { cx: "4", cy: "12", r: "2", key: "1hvhnz" }]
  ]
};
M.node;
const X = f(M);
function ie() {
  var o;
  const s = T(), [i, c] = m.useState(null);
  m.useEffect(() => {
    var l;
    !i && ((l = s.data) != null && l.length) && c(s.data[0].id);
  }, [s.data, i]);
  const d = (o = s.data) == null ? void 0 : o.find((l) => l.id === i);
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(E, { title: "Quy trình", subtitle: "Quy trình nguồn dạng đồ thị và chuyển giao Agent" }),
    /* @__PURE__ */ e.jsx($, { children: /* @__PURE__ */ e.jsx(_, { q: s, children: (l) => /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 xl:grid-cols-[320px_1fr]", children: [
      /* @__PURE__ */ e.jsx("div", { className: "space-y-2", children: l.map((n) => /* @__PURE__ */ e.jsxs(
        "button",
        {
          onClick: () => c(n.id),
          className: N("card block w-full p-4 text-left transition", i === n.id ? "border-accent/50 ring-1 ring-accent/20" : "hover:border-subtle/60"),
          children: [
            /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
              /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-2 text-sm", children: [
                n.mode === "swarm" ? /* @__PURE__ */ e.jsx(X, { className: "h-4 w-4 text-accent" }) : /* @__PURE__ */ e.jsx(V, { className: "h-4 w-4 text-info" }),
                n.name
              ] }),
              !n.enabled && /* @__PURE__ */ e.jsx(G, { children: "off" })
            ] }),
            /* @__PURE__ */ e.jsx("p", { className: "mt-1.5 line-clamp-2 text-xs text-muted", children: n.description }),
            /* @__PURE__ */ e.jsxs("div", { className: "mt-2 flex gap-3 text-[11px] text-subtle", children: [
              /* @__PURE__ */ e.jsx("span", { children: n.trigger.type }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                n.runs_7d,
                " runs/7d"
              ] }),
              /* @__PURE__ */ e.jsxs("span", { children: [
                Q(n.success_rate, 0, !0),
                " success"
              ] })
            ] })
          ]
        },
        n.id
      )) }),
      d && /* @__PURE__ */ e.jsx(Y, { wf: d }, d.id)
    ] }) }) })
  ] });
}
function Y({ wf: s }) {
  var j;
  const i = W(), c = m.useMemo(() => new Map((i.data ?? []).map((a) => [a.id, a])), [i.data]), d = A({ workflow_id: s.id, limit: 10 }), { can: o } = J(), l = q(), n = k(), [u, p] = m.useState(s.enabled), [t, r] = m.useState(s.trigger), [R, y] = m.useState(!1), h = o("workflows:write"), z = u !== s.enabled || JSON.stringify(t) !== JSON.stringify(s.trigger);
  return /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 space-y-4", children: [
    /* @__PURE__ */ e.jsxs(g, { glow: !0, children: [
      /* @__PURE__ */ e.jsx(
        b,
        {
          title: s.name,
          subtitle: `${s.mode === "swarm" ? "Swarm: agents hand off autonomously" : "Graph: deterministic DAG"} · entry ${((j = c.get(s.entry_agent)) == null ? void 0 : j.codename) ?? s.entry_agent} · last run ${K(s.last_run_at)}`,
          right: o("workflows:run") && /* @__PURE__ */ e.jsxs("button", { className: "btn-primary", onClick: () => y(!0), disabled: !s.enabled, children: [
            /* @__PURE__ */ e.jsx(P, { className: "h-4 w-4" }),
            " Chạy"
          ] })
        }
      ),
      /* @__PURE__ */ e.jsx("p", { className: "px-5 pt-2 text-sm text-muted", children: s.description }),
      /* @__PURE__ */ e.jsx("div", { className: "p-4", children: /* @__PURE__ */ e.jsx(H, { steps: s.steps, agents: c, entry: s.entry_agent, mode: s.mode }) })
    ] }),
    /* @__PURE__ */ e.jsxs(g, { className: "p-5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
        /* @__PURE__ */ e.jsx("h3", { className: "text-[15px]", children: "Điều kiện kích hoạt" }),
        /* @__PURE__ */ e.jsx(F, { checked: u, onChange: p, disabled: !h, label: u ? "Đang bật" : "Đã tắt" })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 md:grid-cols-3", children: [
        /* @__PURE__ */ e.jsx(x, { label: "Loại", children: /* @__PURE__ */ e.jsx(
          v,
          {
            value: t.type,
            disabled: !h,
            onChange: (a) => r({ ...t, type: a }),
            options: [
              { value: "alert", label: "On new alert" },
              { value: "schedule", label: "On schedule" },
              { value: "manual", label: "Manual only" }
            ]
          }
        ) }),
        t.type === "alert" && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(x, { label: "Mức độ tối thiểu", children: /* @__PURE__ */ e.jsx(
            v,
            {
              value: t.severity_min ?? "high",
              disabled: !h,
              onChange: (a) => r({ ...t, severity_min: a }),
              options: ["low", "medium", "high", "critical"].map((a) => ({ value: a, label: a }))
            }
          ) }),
          /* @__PURE__ */ e.jsx(x, { label: "Nhóm quy tắc (tùy chọn)", children: /* @__PURE__ */ e.jsx(I, { value: t.rule_groups ?? [], disabled: !h, onChange: (a) => r({ ...t, rule_groups: a }), placeholder: "authentication_failed…" }) })
        ] }),
        t.type === "schedule" && /* @__PURE__ */ e.jsx(x, { label: "Biểu thức Cron", hint: "UTC, e.g. 0 */6 * * *", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono", disabled: !h, value: t.cron ?? "", onChange: (a) => r({ ...t, cron: a.target.value }) }) })
      ] }),
      h && z && /* @__PURE__ */ e.jsx("div", { className: "mt-4 flex justify-end", children: /* @__PURE__ */ e.jsxs(
        "button",
        {
          className: "btn-primary",
          disabled: l.isPending,
          onClick: () => l.mutate({ id: s.id, body: { enabled: u, trigger: t } }, { onSuccess: () => n.success("Workflow saved"), onError: (a) => n.error("Save failed", S(a)) }),
          children: [
            l.isPending ? /* @__PURE__ */ e.jsx(C, { className: "text-black" }) : /* @__PURE__ */ e.jsx(U, { className: "h-4 w-4" }),
            " Lưu"
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ e.jsxs(g, { children: [
      /* @__PURE__ */ e.jsx(b, { title: "Phiên chạy gần đây" }),
      /* @__PURE__ */ e.jsx("div", { className: "pt-2", children: /* @__PURE__ */ e.jsx(_, { q: d, children: (a) => /* @__PURE__ */ e.jsx(w, { runs: a.items }) }) })
    ] }),
    /* @__PURE__ */ e.jsx(Z, { wf: s, open: R, onClose: () => y(!1) })
  ] });
}
function Z({ wf: s, open: i, onClose: c }) {
  const d = B(), o = k(), l = D(), n = s.trigger.type === "alert" ? { alert_id: "", note: "Leave alert_id empty to let the entry agent pull the latest high-severity alerts from Wazuh." } : s.trigger.type === "schedule" ? { scope: "all-agents", lookback: "24h" } : { case_id: "", instructions: "" }, [u, p] = m.useState(JSON.stringify(n, null, 2));
  let t = null;
  try {
    const r = JSON.parse(u);
    t = r && typeof r == "object" && !Array.isArray(r) ? r : null;
  } catch {
    t = null;
  }
  return /* @__PURE__ */ e.jsx(
    L,
    {
      open: i,
      onClose: c,
      title: `Run ${s.name}`,
      footer: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("button", { className: "btn-secondary", onClick: c, children: "Hủy" }),
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            className: "btn-primary",
            disabled: !t || d.isPending,
            onClick: () => t && d.mutate(
              { id: s.id, input: t },
              {
                onSuccess: (r) => {
                  o.success("Run started", s.name), c(), l(`/runs/${r.id}`);
                },
                onError: (r) => o.error("Couldn't start run", S(r))
              }
            ),
            children: [
              d.isPending ? /* @__PURE__ */ e.jsx(C, { className: "text-black" }) : /* @__PURE__ */ e.jsx(P, { className: "h-4 w-4" }),
              " Bắt đầu phiên chạy"
            ]
          }
        )
      ] }),
      children: /* @__PURE__ */ e.jsx(x, { label: "Đầu vào (JSON)", hint: t ? "Passed to the entry agent." : "Invalid JSON object.", children: /* @__PURE__ */ e.jsx("textarea", { className: N("textarea min-h-[180px] font-mono text-[12.5px]", !t && "border-danger/50"), value: u, onChange: (r) => p(r.target.value) }) })
    }
  );
}
export {
  ie as default
};
