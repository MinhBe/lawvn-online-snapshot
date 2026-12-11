import { c as _, n as L, o as M, r as p, j as e, i as b, p as U, q, k as N, L as T, a as A, T as E, s as F, l as w, t as I, v as z, d as B } from "./capabilities-Bzo_5_2m.js";
import { m as W, E as H, T as O, C as o, c as y, f as j, l as R, i as $, j as V, a as u, M as g, h as K, n as G } from "./ui-D_vQq_6R.js";
import { A as J } from "./ActionCard-1wsgDraM.js";
import { R as Q } from "./RunsTable-Chz06O6V.js";
import { r as k, a as X, c as S } from "./format-fvDJybve.js";
import { C } from "./clipboard-check-Dbnvy_Rk.js";
import { A as Y } from "./arrow-left-gLgtqGuR.js";
import { R as f } from "./radio-ClqBG1r8.js";
import { B as v } from "./bot-CVC6E2kp.js";
import { S as Z } from "./send-DhJjDT9H.js";
import { P as ee } from "./play-CQfLtCF3.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const P = {
  name: "message-square",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
        key: "18887p"
      }
    ]
  ]
};
P.node;
const se = _(P);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D = {
  name: "user-round",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "8", r: "5", key: "1hypcn" }],
    ["path", { d: "M20 21a8 8 0 0 0-16 0", key: "rfgkzh" }]
  ],
  aliases: ["user-2"]
};
D.node;
const te = _(D), ae = ["open", "triage", "investigating", "contained", "resolved", "closed", "false_positive"], ne = ["critical", "high", "medium", "low", "informational"];
function ye() {
  const { id: s = "" } = L(), i = M(s), [t, n] = p.useState("overview");
  if (i.isLoading) return /* @__PURE__ */ e.jsx(W, { rows: 10 });
  if (i.error || !i.data) return /* @__PURE__ */ e.jsx(H, { error: i.error ?? "Not found", onRetry: () => i.refetch() });
  const a = i.data;
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ie, { c: a }),
    /* @__PURE__ */ e.jsx("div", { className: "px-4 md:px-6", children: /* @__PURE__ */ e.jsx(
      O,
      {
        value: t,
        onChange: n,
        tabs: [
          { value: "overview", label: "Overview" },
          { value: "timeline", label: "Timeline", count: a.timeline.length },
          { value: "findings", label: "Findings", count: a.findings.length },
          { value: "actions", label: "Actions", count: a.actions.length },
          { value: "runs", label: "Agent runs", count: a.runs.length },
          { value: "alerts", label: "Alerts", count: a.alerts.length }
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 p-4 md:p-6 xl:grid-cols-[1fr_340px]", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 space-y-4", children: [
        t === "overview" && /* @__PURE__ */ e.jsx(re, { c: a, onTab: n }),
        t === "timeline" && /* @__PURE__ */ e.jsx(ce, { c: a }),
        t === "findings" && /* @__PURE__ */ e.jsx(de, { c: a }),
        t === "actions" && /* @__PURE__ */ e.jsx("div", { className: "space-y-3", children: a.actions.length ? a.actions.map((d) => /* @__PURE__ */ e.jsx(J, { a: d, compact: !0 }, d.id)) : /* @__PURE__ */ e.jsx(o, { children: /* @__PURE__ */ e.jsx(y, { icon: /* @__PURE__ */ e.jsx(C, { className: "h-5 w-5" }), title: "No response actions", body: "The response planner hasn't proposed any actions for this incident." }) }) }),
        t === "runs" && /* @__PURE__ */ e.jsx(o, { children: /* @__PURE__ */ e.jsx(Q, { runs: a.runs, hideCase: !0 }) }),
        t === "alerts" && /* @__PURE__ */ e.jsx(oe, { alerts: a.alerts })
      ] }),
      /* @__PURE__ */ e.jsx(me, { c: a })
    ] })
  ] });
}
function ie({ c: s }) {
  var m, x;
  const { can: i } = b(), t = U(s.id), n = q(), a = N(), d = i("cases:write"), r = (l) => t.mutate(l, { onSuccess: () => a.success("Incident updated"), onError: (c) => a.error("Update failed", w(c)) });
  return /* @__PURE__ */ e.jsxs("div", { className: "border-b border-line px-4 py-4 md:px-6", children: [
    /* @__PURE__ */ e.jsxs(T, { to: "/cases", className: "inline-flex items-center gap-1 text-xs text-muted hover:text-fg", children: [
      /* @__PURE__ */ e.jsx(Y, { className: "h-3.5 w-3.5" }),
      " Sự kiện"
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-2 flex flex-wrap items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted", children: [
          /* @__PURE__ */ e.jsx("span", { className: "font-mono", children: s.number }),
          "·",
          /* @__PURE__ */ e.jsxs("span", { children: [
            "opened ",
            k(s.created_at)
          ] }),
          "·",
          /* @__PURE__ */ e.jsxs("span", { children: [
            "confidence ",
            X(s.confidence, 0, !0)
          ] })
        ] }),
        /* @__PURE__ */ e.jsx("h1", { className: "mt-1 text-2xl font-normal tracking-tight", children: s.title })
      ] }),
      /* @__PURE__ */ e.jsx(le, { caseId: s.id })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-3 flex flex-wrap items-center gap-3", children: d ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(j, { className: "w-40", value: s.severity, onChange: (l) => r({ severity: l }), options: ne.map((l) => ({ value: l, label: `Severity: ${l}` })) }),
      /* @__PURE__ */ e.jsx(j, { className: "w-48", value: s.status, onChange: (l) => r({ status: l }), options: ae.map((l) => ({ value: l, label: `Status: ${l.replace("_", " ")}` })) }),
      /* @__PURE__ */ e.jsx(
        j,
        {
          className: "w-52",
          value: ((m = s.assignee) == null ? void 0 : m.id) ?? "",
          onChange: (l) => r({ assignee_id: l || null }),
          options: [{ value: "", label: "Unassigned" }, ...(n.data ?? []).map((l) => ({ value: l.id, label: l.name })), ...s.assignee && !(n.data ?? []).some((l) => {
            var c;
            return l.id === ((c = s.assignee) == null ? void 0 : c.id);
          }) ? [{ value: s.assignee.id, label: s.assignee.name }] : []]
        }
      ),
      t.isPending && /* @__PURE__ */ e.jsx(R, {})
    ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx($, { value: s.severity }),
      /* @__PURE__ */ e.jsx(V, { value: s.status }),
      /* @__PURE__ */ e.jsx("span", { className: "text-sm text-muted", children: ((x = s.assignee) == null ? void 0 : x.name) ?? "Unassigned" })
    ] }) })
  ] });
}
function le({ caseId: s }) {
  var l;
  const { can: i } = b(), t = I(), n = z(s), a = N(), d = B(), [r, m] = p.useState(!1), x = p.useRef(null);
  return p.useEffect(() => {
    if (!r) return;
    const c = (h) => x.current && !x.current.contains(h.target) && m(!1);
    return document.addEventListener("mousedown", c), () => document.removeEventListener("mousedown", c);
  }, [r]), i("workflows:run") ? /* @__PURE__ */ e.jsxs("div", { className: "relative", ref: x, children: [
    /* @__PURE__ */ e.jsxs("button", { className: "btn-primary", onClick: () => m(!r), disabled: n.isPending, children: [
      n.isPending ? /* @__PURE__ */ e.jsx(R, { className: "text-black" }) : /* @__PURE__ */ e.jsx(ee, { className: "h-4 w-4" }),
      " Run workflow ",
      /* @__PURE__ */ e.jsx(G, { className: "h-4 w-4" })
    ] }),
    r && /* @__PURE__ */ e.jsxs("div", { className: "card absolute right-0 top-11 z-40 w-72 bg-card p-1.5 shadow-2xl", children: [
      (t.data ?? []).filter((c) => c.enabled).map((c) => /* @__PURE__ */ e.jsxs(
        "button",
        {
          className: "w-full rounded-md px-3 py-2 text-left hover:bg-card2",
          onClick: () => {
            m(!1), n.mutate(c.id, {
              onSuccess: (h) => {
                a.success("Workflow started", c.name), d(`/runs/${h.id}`);
              },
              onError: (h) => a.error("Couldn't start workflow", w(h))
            });
          },
          children: [
            /* @__PURE__ */ e.jsx("div", { className: "text-sm", children: c.name }),
            /* @__PURE__ */ e.jsxs("div", { className: "text-[11px] text-muted", children: [
              c.mode,
              " · entry ",
              c.entry_agent
            ] })
          ]
        },
        c.id
      )),
      !((l = t.data) != null && l.length) && /* @__PURE__ */ e.jsx("div", { className: "px-3 py-3 text-sm text-muted", children: "No workflows available." })
    ] })
  ] }) : null;
}
function re({ c: s, onTab: i }) {
  const t = { attacker: "text-danger", victim: "text-accent", observed: "text-muted" };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs(o, { children: [
      /* @__PURE__ */ e.jsx(u, { title: "Tóm tắt" }),
      /* @__PURE__ */ e.jsxs("div", { className: "px-5 pb-5 pt-2", children: [
        /* @__PURE__ */ e.jsx(g, { children: s.summary }),
        s.mitre.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "mt-4 flex flex-wrap gap-1.5", children: s.mitre.map((n) => /* @__PURE__ */ e.jsxs("span", { className: "chip", children: [
          /* @__PURE__ */ e.jsx("span", { className: "font-mono text-accent", children: n.technique_id }),
          " ",
          n.name,
          /* @__PURE__ */ e.jsxs("span", { className: "text-subtle", children: [
            "· ",
            n.tactic
          ] })
        ] }, n.technique_id)) })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(u, { title: "Thực thể", subtitle: `${s.entities.length} extracted` }),
        /* @__PURE__ */ e.jsxs("div", { className: "px-5 pb-4 pt-2", children: [
          !s.entities.length && /* @__PURE__ */ e.jsx("p", { className: "py-4 text-sm text-muted", children: "No entities." }),
          s.entities.map((n, a) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between gap-3 border-b border-line/60 py-2 text-sm last:border-0", children: [
            /* @__PURE__ */ e.jsxs("span", { className: "flex min-w-0 items-center gap-2", children: [
              /* @__PURE__ */ e.jsx("span", { className: "chip w-16 justify-center", children: n.type }),
              /* @__PURE__ */ e.jsx("span", { className: "truncate font-mono text-[13px]", children: n.value })
            ] }),
            /* @__PURE__ */ e.jsx("span", { className: A("text-xs", t[n.role]), children: n.role })
          ] }, a))
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(u, { title: "At a glance" }),
        /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-3 p-5 pt-3", children: [
          { icon: f, label: "Alerts", v: s.alert_count, t: "alerts" },
          { icon: E, label: "Findings", v: s.findings.length, t: "findings" },
          { icon: C, label: "Pending actions", v: s.pending_actions, t: "actions" },
          { icon: v, label: "Agents involved", v: s.agents_involved.length, t: "runs" }
        ].map((n) => /* @__PURE__ */ e.jsxs("button", { onClick: () => i(n.t), className: "rounded-lg border border-line bg-card2/40 p-3 text-left hover:border-subtle/60", children: [
          /* @__PURE__ */ e.jsx(n.icon, { className: "h-4 w-4 text-accent" }),
          /* @__PURE__ */ e.jsx("div", { className: "mt-2 text-xl", children: n.v }),
          /* @__PURE__ */ e.jsx("div", { className: "text-xs text-muted", children: n.label })
        ] }, n.label)) }),
        /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5 px-5 pb-5", children: s.agents_involved.map((n) => /* @__PURE__ */ e.jsxs(T, { to: `/agents/${n}`, className: "chip hover:text-fg", children: [
          /* @__PURE__ */ e.jsx(v, { className: "h-3 w-3" }),
          " ",
          n
        ] }, n)) })
      ] })
    ] }),
    s.findings[0] && /* @__PURE__ */ e.jsxs(o, { children: [
      /* @__PURE__ */ e.jsx(u, { title: `Latest finding · ${s.findings[0].title}`, subtitle: `${s.findings[0].agent} · ${k(s.findings[0].created_at)}` }),
      /* @__PURE__ */ e.jsx("div", { className: "px-5 pb-5 pt-2", children: /* @__PURE__ */ e.jsx(g, { children: s.findings[0].body_md }) })
    ] })
  ] });
}
function ce({ c: s }) {
  const i = { alert: f, agent: v, action: C, comment: se, status: E }, t = { alert: "text-accent", agent: "text-info", action: "text-success", comment: "text-muted", status: "text-warn" }, n = [...s.timeline].sort((a, d) => d.ts.localeCompare(a.ts));
  return /* @__PURE__ */ e.jsxs(o, { className: "p-5", children: [
    !n.length && /* @__PURE__ */ e.jsx(y, { title: "No timeline events" }),
    /* @__PURE__ */ e.jsx("ol", { className: "relative ml-3 border-l border-line", children: n.map((a, d) => {
      const r = i[a.kind] ?? f;
      return /* @__PURE__ */ e.jsxs("li", { className: "mb-5 ml-5 last:mb-0", children: [
        /* @__PURE__ */ e.jsx("span", { className: "absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full border border-line bg-card", children: /* @__PURE__ */ e.jsx(r, { className: A("h-3.5 w-3.5", t[a.kind]) }) }),
        /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap items-baseline gap-2", children: /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: a.text }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "mt-0.5 text-[11px] text-subtle", children: [
          a.actor,
          " · ",
          S(a.ts)
        ] })
      ] }, d);
    }) })
  ] });
}
function de({ c: s }) {
  return s.findings.length ? /* @__PURE__ */ e.jsx("div", { className: "space-y-3", children: s.findings.map((i) => /* @__PURE__ */ e.jsxs(o, { children: [
    /* @__PURE__ */ e.jsx(u, { title: i.title, subtitle: `${i.agent} · ${S(i.created_at)}` }),
    /* @__PURE__ */ e.jsxs("div", { className: "px-5 pb-5 pt-2", children: [
      /* @__PURE__ */ e.jsx(g, { children: i.body_md }),
      i.standard_refs.length > 0 && /* @__PURE__ */ e.jsx("div", { className: "mt-3 flex flex-wrap gap-1.5", children: i.standard_refs.map((t) => /* @__PURE__ */ e.jsx("span", { className: "chip font-mono", children: t }, t)) })
    ] })
  ] }, i.id)) }) : /* @__PURE__ */ e.jsx(o, { children: /* @__PURE__ */ e.jsx(y, { title: "No findings yet", body: "Agents record findings as they investigate." }) });
}
function oe({ alerts: s }) {
  const i = [
    { key: "ts", header: "Time", cell: (t) => S(t.ts), sort: (t) => t.ts },
    { key: "sev", header: "Severity", cell: (t) => /* @__PURE__ */ e.jsx($, { value: t.severity }) },
    { key: "rule", header: "Rule", cell: (t) => /* @__PURE__ */ e.jsx("span", { className: "line-clamp-1", children: t.rule_description }) },
    { key: "agent", header: "Endpoint", cell: (t) => t.agent_name },
    { key: "src", header: "Source", cell: (t) => /* @__PURE__ */ e.jsx("span", { className: "font-mono text-xs", children: t.src_ip ?? "—" }) }
  ];
  return /* @__PURE__ */ e.jsx(o, { children: /* @__PURE__ */ e.jsx(K, { rows: s, columns: i, rowKey: (t) => t.id, initialSort: { key: "ts", dir: "desc" } }) });
}
function me({ c: s }) {
  const { can: i } = b(), t = F(s.id), n = N(), [a, d] = p.useState("");
  return /* @__PURE__ */ e.jsxs(o, { className: "h-fit xl:sticky xl:top-4", children: [
    /* @__PURE__ */ e.jsx(u, { title: "Discussion", subtitle: `${s.comments.length} comments` }),
    /* @__PURE__ */ e.jsxs("div", { className: "scrollbar-thin max-h-[420px] space-y-3 overflow-y-auto px-5 py-3", children: [
      !s.comments.length && /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "No comments yet." }),
      s.comments.map((r) => /* @__PURE__ */ e.jsxs("div", { className: "flex gap-2.5", children: [
        /* @__PURE__ */ e.jsx("span", { className: "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-card2", children: /* @__PURE__ */ e.jsx(te, { className: "h-3.5 w-3.5 text-muted" }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "text-xs", children: [
            r.author.name,
            " ",
            /* @__PURE__ */ e.jsxs("span", { className: "text-subtle", children: [
              "· ",
              k(r.created_at)
            ] })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "mt-0.5 whitespace-pre-wrap break-words text-sm text-fg/90", children: r.body })
        ] })
      ] }, r.id))
    ] }),
    i("cases:write") && /* @__PURE__ */ e.jsxs(
      "form",
      {
        className: "flex items-end gap-2 border-t border-line p-3",
        onSubmit: (r) => {
          r.preventDefault(), a.trim() && t.mutate(a.trim(), { onSuccess: () => d(""), onError: (m) => n.error("Comment failed", w(m)) });
        },
        children: [
          /* @__PURE__ */ e.jsx("textarea", { className: "textarea min-h-[38px]", rows: 2, placeholder: "Add a note for the team…", value: a, onChange: (r) => d(r.target.value) }),
          /* @__PURE__ */ e.jsx("button", { className: "btn-primary h-[38px] px-3", disabled: t.isPending || !a.trim(), "aria-label": "Send", children: /* @__PURE__ */ e.jsx(Z, { className: "h-4 w-4" }) })
        ]
      }
    )
  ] });
}
export {
  ye as default
};
