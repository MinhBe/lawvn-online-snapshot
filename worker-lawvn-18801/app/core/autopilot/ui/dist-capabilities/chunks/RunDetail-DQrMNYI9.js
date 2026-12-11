import { c as A, n as P, r as f, S as I, j as e, a as g, i as H, U as J, k as K, d as F, L as R, l as $ } from "./capabilities-Bzo_5_2m.js";
import { m as U, E as z, C as N, T as B, M as V, J as E, j as M, w as W, n as X, a as G, K as C } from "./ui-D_vQq_6R.js";
import { d as k, f as _, b as Q, c as L, r as Y } from "./format-fvDJybve.js";
import { A as Z } from "./arrow-left-gLgtqGuR.js";
import { R as ee } from "./rotate-ccw-CQbAZgHH.js";
import { A as se } from "./arrow-right-2pJ3hgiu.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O = {
  name: "square",
  size: 24,
  node: [["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }]]
};
O.node;
const te = A(O), T = {
  run: "bg-subtle",
  agent: "bg-accent",
  model: "bg-info",
  tool: "bg-success",
  handoff: "bg-warn",
  guardrail: "bg-danger"
}, ae = {
  run: "text-muted",
  agent: "text-accent",
  model: "text-info",
  tool: "text-success",
  handoff: "text-warn",
  guardrail: "text-danger"
};
function ue() {
  const { id: t = "" } = P(), [o, d] = f.useState(!0), r = I(t, o);
  f.useEffect(() => {
    r.data && d(r.data.status === "running" || r.data.status === "queued");
  }, [r.data]);
  const [c, l] = f.useState("trace");
  if (r.isLoading) return /* @__PURE__ */ e.jsx(U, { rows: 10 });
  if (r.error || !r.data) return /* @__PURE__ */ e.jsx(z, { error: r.error ?? "Not found", onRetry: () => r.refetch() });
  const n = r.data;
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(ne, { r: n }),
    /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-3 px-4 pt-4 md:grid-cols-4 md:px-6 xl:grid-cols-7", children: [
      { k: "Duration", v: k(n.duration_ms) },
      { k: "Agents", v: n.agents.length },
      { k: "Spans", v: n.spans.length },
      { k: "Tool calls", v: n.tool_calls },
      { k: "Tokens in / out", v: `${_(n.tokens_in)} / ${_(n.tokens_out)}` },
      { k: "Cost", v: Q(n.cost_usd) },
      { k: "Errors", v: n.errors }
    ].map((x) => /* @__PURE__ */ e.jsxs(N, { className: "p-3", children: [
      /* @__PURE__ */ e.jsx("div", { className: "text-[11px] text-muted", children: x.k }),
      /* @__PURE__ */ e.jsx("div", { className: g("mt-0.5 text-lg", x.k === "Errors" && n.errors > 0 && "text-danger"), children: x.v })
    ] }, x.k)) }),
    /* @__PURE__ */ e.jsx("div", { className: "px-4 pt-2 md:px-6", children: /* @__PURE__ */ e.jsx(
      B,
      {
        value: c,
        onChange: l,
        tabs: [
          { value: "trace", label: "Trace", count: n.spans.length },
          { value: "output", label: "Output" },
          { value: "input", label: "Input" }
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsxs("div", { className: "p-4 md:p-6", children: [
      c === "trace" && /* @__PURE__ */ e.jsx(re, { r: n }),
      c === "output" && /* @__PURE__ */ e.jsx(N, { className: "p-5", children: /* @__PURE__ */ e.jsx(V, { children: n.output_md ?? (n.status === "running" ? "_Run in progress…_" : null) }) }),
      c === "input" && /* @__PURE__ */ e.jsx(E, { value: n.input })
    ] })
  ] });
}
function ne({ r: t }) {
  const { can: o } = H(), d = J(), r = K(), c = F();
  return /* @__PURE__ */ e.jsxs("div", { className: "border-b border-line px-4 py-4 md:px-6", children: [
    /* @__PURE__ */ e.jsxs(R, { to: "/runs", className: "inline-flex items-center gap-1 text-xs text-muted hover:text-fg", children: [
      /* @__PURE__ */ e.jsx(Z, { className: "h-3.5 w-3.5" }),
      " Phiên chạy"
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-2 flex flex-wrap items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted", children: [
          /* @__PURE__ */ e.jsx("span", { className: "font-mono", children: t.id.slice(0, 12) }),
          "·",
          /* @__PURE__ */ e.jsx("span", { children: t.mode }),
          "·",
          /* @__PURE__ */ e.jsx("span", { children: t.trigger }),
          "·",
          /* @__PURE__ */ e.jsx("span", { children: L(t.started_at) }),
          t.case_id && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            "·",
            /* @__PURE__ */ e.jsx(R, { to: `/cases/${t.case_id}`, className: "text-accent hover:underline", children: t.case_number })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("h1", { className: "mt-1 flex items-center gap-3 text-2xl font-normal tracking-tight", children: [
          t.workflow_name,
          " ",
          /* @__PURE__ */ e.jsx(M, { value: t.status })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex gap-2", children: [
        (t.status === "running" || t.status === "queued") && /* @__PURE__ */ e.jsxs(
          "button",
          {
            className: "btn-danger",
            disabled: d.isPending,
            onClick: () => d.mutate({ id: t.id, op: "cancel" }, { onSuccess: () => r.info("Cancel requested"), onError: (l) => r.error("Cancel failed", $(l)) }),
            children: [
              /* @__PURE__ */ e.jsx(te, { className: "h-4 w-4" }),
              " Hủy"
            ]
          }
        ),
        o("runs:debug") && t.status !== "running" && /* @__PURE__ */ e.jsxs(
          "button",
          {
            className: "btn-secondary",
            disabled: d.isPending,
            onClick: () => d.mutate(
              { id: t.id, op: "replay" },
              {
                onSuccess: (l) => {
                  r.success("Replay started"), c(`/runs/${l.id}`);
                },
                onError: (l) => r.error("Replay failed", $(l))
              }
            ),
            children: [
              /* @__PURE__ */ e.jsx(ee, { className: "h-4 w-4" }),
              " Phát lại"
            ]
          }
        )
      ] })
    ] }),
    t.handoffs.length > 0 && /* @__PURE__ */ e.jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-1.5 text-xs", children: [
      /* @__PURE__ */ e.jsx("span", { className: "text-muted", children: "Handoffs:" }),
      /* @__PURE__ */ e.jsx("span", { className: "chip", children: t.handoffs[0].from }),
      t.handoffs.map((l, n) => /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5", title: l.reason, children: [
        /* @__PURE__ */ e.jsx(se, { className: "h-3 w-3 text-subtle" }),
        /* @__PURE__ */ e.jsx("span", { className: "chip text-accent", children: l.to })
      ] }, n))
    ] })
  ] });
}
function re({ r: t }) {
  const [o, d] = f.useState(/* @__PURE__ */ new Set()), [r, c] = f.useState(null), { rows: l, t0: n, total: x } = f.useMemo(() => {
    const s = t.spans, u = /* @__PURE__ */ new Map(), y = new Set(s.map((i) => i.id));
    for (const i of s) {
      const m = i.parent_id && y.has(i.parent_id) ? i.parent_id : null;
      u.set(m, [...u.get(m) ?? [], i]);
    }
    u.forEach((i) => i.sort((m, h) => m.started_at.localeCompare(h.started_at)));
    const S = [], j = (i, m) => {
      for (const h of u.get(i) ?? []) {
        const q = u.get(h.id) ?? [];
        S.push({ span: h, depth: m, hasChildren: q.length > 0 }), o.has(h.id) || j(h.id, m + 1);
      }
    };
    j(null, 0);
    const v = s.map((i) => new Date(i.started_at).getTime()), w = s.map((i) => new Date(i.started_at).getTime() + (i.duration_ms || 0)), b = v.length ? Math.min(...v) : Date.now(), p = w.length ? Math.max(...w) : b + 1;
    return { rows: S, t0: b, total: Math.max(1, p - b) };
  }, [t.spans, o]), a = t.spans.find((s) => s.id === r) ?? null;
  return t.spans.length ? /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 2xl:grid-cols-[1fr_420px]", children: [
    /* @__PURE__ */ e.jsxs(N, { className: "overflow-hidden", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-4 border-b border-line px-4 py-2.5 text-[11px] text-muted", children: [
        Object.keys(T).map((s) => /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5", children: [
          /* @__PURE__ */ e.jsx("span", { className: g("h-2 w-2 rounded-sm", T[s]) }),
          s
        ] }, s)),
        /* @__PURE__ */ e.jsxs("span", { className: "ml-auto", children: [
          "total ",
          k(x)
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("div", { className: "scrollbar-thin max-h-[68vh] overflow-auto", children: l.map(({ span: s, depth: u, hasChildren: y }) => {
        const j = (new Date(s.started_at).getTime() - n) / x * 100, v = Math.max(0.4, (s.duration_ms || 0) / x * 100);
        return /* @__PURE__ */ e.jsxs(
          "div",
          {
            onClick: () => c(s.id),
            className: g("grid cursor-pointer grid-cols-[minmax(240px,38%)_1fr] items-center border-b border-line/40 text-sm hover:bg-card2/50", r === s.id && "bg-card2"),
            children: [
              /* @__PURE__ */ e.jsxs("div", { className: "flex min-w-0 items-center gap-1.5 py-1.5 pr-2", style: { paddingLeft: 10 + u * 16 }, children: [
                y ? /* @__PURE__ */ e.jsx(
                  "button",
                  {
                    className: "text-subtle hover:text-fg",
                    onClick: (w) => {
                      w.stopPropagation(), d((b) => {
                        const p = new Set(b);
                        return p.has(s.id) ? p.delete(s.id) : p.add(s.id), p;
                      });
                    },
                    children: o.has(s.id) ? /* @__PURE__ */ e.jsx(W, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e.jsx(X, { className: "h-3.5 w-3.5" })
                  }
                ) : /* @__PURE__ */ e.jsx("span", { className: "w-3.5" }),
                /* @__PURE__ */ e.jsx("span", { className: g("text-[10px] uppercase", ae[s.kind]), children: s.kind }),
                /* @__PURE__ */ e.jsx("span", { className: g("truncate font-mono text-[12px]", s.status !== "ok" && (s.status === "error" ? "text-danger" : "text-warn")), children: s.name })
              ] }),
              /* @__PURE__ */ e.jsxs("div", { className: "relative h-7 pr-3", children: [
                /* @__PURE__ */ e.jsx(
                  "div",
                  {
                    className: g("absolute top-1/2 h-2.5 -translate-y-1/2 rounded-sm", T[s.kind], s.status === "error" && "bg-danger", s.status === "blocked" && "bg-warn"),
                    style: { left: `${j}%`, width: `${v}%`, opacity: 0.85 }
                  }
                ),
                /* @__PURE__ */ e.jsx("span", { className: "absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-[10.5px] text-muted", style: { left: `calc(${Math.min(j + v, 88)}% + 6px)` }, children: k(s.duration_ms) })
              ] })
            ]
          },
          s.id
        );
      }) })
    ] }),
    /* @__PURE__ */ e.jsx(N, { className: "h-fit 2xl:sticky 2xl:top-4", children: a ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(G, { title: /* @__PURE__ */ e.jsx("span", { className: "font-mono text-sm", children: a.name }), subtitle: `${a.kind}${a.agent_id ? ` · ${a.agent_id}` : ""}`, right: /* @__PURE__ */ e.jsx(M, { value: a.status }) }),
      /* @__PURE__ */ e.jsxs("div", { className: "space-y-4 p-5 pt-3", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx(C, { k: "Started", v: `${L(a.started_at)} (${Y(a.started_at)})` }),
          /* @__PURE__ */ e.jsx(C, { k: "Duration", v: k(a.duration_ms) }),
          (a.tokens_in > 0 || a.tokens_out > 0) && /* @__PURE__ */ e.jsx(C, { k: "Tokens in / out", v: `${_(a.tokens_in)} / ${_(a.tokens_out)}` })
        ] }),
        a.error && /* @__PURE__ */ e.jsxs("div", { className: "rounded-lg border border-danger/30 bg-danger/5 p-3", children: [
          /* @__PURE__ */ e.jsx("div", { className: "text-xs text-danger", children: "Error" }),
          /* @__PURE__ */ e.jsx("pre", { className: "mt-1 whitespace-pre-wrap break-words font-mono text-[11.5px]", children: a.error })
        ] }),
        a.input_preview && /* @__PURE__ */ e.jsx(D, { label: "Đầu vào", text: a.input_preview }),
        a.output_preview && /* @__PURE__ */ e.jsx(D, { label: "Đầu ra", text: a.output_preview }),
        Object.keys(a.attributes ?? {}).length > 0 && /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("div", { className: "label", children: "Attributes" }),
          /* @__PURE__ */ e.jsx(E, { value: a.attributes, maxHeight: "max-h-[260px]" })
        ] })
      ] })
    ] }) : /* @__PURE__ */ e.jsx("p", { className: "p-8 text-center text-sm text-muted", children: "Select a span to inspect its input, output and attributes." }) })
  ] }) : /* @__PURE__ */ e.jsx(N, { className: "p-10 text-center text-sm text-muted", children: t.status === "running" || t.status === "queued" ? "Waiting for the first span…" : "This run recorded no spans." });
}
function D({ label: t, text: o }) {
  let d = o;
  try {
    d = JSON.stringify(JSON.parse(o), null, 2);
  } catch {
  }
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx("div", { className: "label", children: t }),
    /* @__PURE__ */ e.jsx("pre", { className: "scrollbar-thin max-h-[240px] overflow-auto whitespace-pre-wrap break-words rounded-lg border border-line bg-deep p-3 font-mono text-[11.5px] text-fg/85", children: d })
  ] });
}
export {
  ue as default
};
