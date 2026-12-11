import { c as $, z as P, b as z, k as O, r as n, M as k, j as e, L as q, a as g, l as B } from "./capabilities-Bzo_5_2m.js";
import { P as F, f as U, s as W, C as A, c as G, M as H, L as J, J as K } from "./ui-D_vQq_6R.js";
import { A as V, W as Q } from "./icons-CJVmP92l.js";
import { d as X } from "./format-fvDJybve.js";
import { F as Y } from "./flask-conical-DMJRvsiY.js";
import { R as Z } from "./rotate-ccw-CQbAZgHH.js";
import { E as ee } from "./external-link-BKSU42sa.js";
import { U as se } from "./user-GXuT2ozZ.js";
import { B as te } from "./bot-CVC6E2kp.js";
import { S as ae } from "./send-DhJjDT9H.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L = {
  name: "square-terminal",
  size: 24,
  node: [
    ["path", { d: "m7 11 2-2-2-2", key: "1lz0vl" }],
    ["path", { d: "M11 13h4", key: "1p7l4v" }],
    ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }]
  ],
  aliases: ["terminal-square"]
};
L.node;
const ne = $(L), re = [
  "Pull the last 20 level 10+ alerts and triage them.",
  "Which agents are disconnected, and is that suspicious?",
  "Investigate failed SSH logins on web-prod-01 in the last 24h.",
  "Propose containment for brute force from 203.0.113.45."
];
function ge() {
  var M;
  const r = P(), { subscribe: u } = z(), N = O(), [a, c] = n.useState(""), [x, i] = n.useState(!0), [d, _] = n.useState(null), [p, b] = n.useState([]), [f, j] = n.useState([]), [y, E] = n.useState(null), [m, h] = n.useState(!1), [w, I] = n.useState(""), C = n.useRef(null), R = n.useRef(null);
  n.useEffect(() => {
    var s, t;
    !a && ((s = r.data) != null && s.length) && c(((t = r.data.find((l) => l.category === "command")) == null ? void 0 : t.id) ?? r.data[0].id);
  }, [r.data, a]), n.useEffect(() => {
    R.current = y;
  }, [y]), n.useEffect(
    () => u((s) => {
      const t = typeof s.data.run_id == "string" ? s.data.run_id : null;
      if (!(!t || t !== R.current) && (s.type === "run.step" && j((l) => [...l, s]), s.type === "run.finished")) {
        const l = typeof s.data.output_md == "string" ? s.data.output_md : "", D = typeof s.data.status == "string" ? s.data.status : "completed";
        b((S) => [...S, { role: "assistant", content: l || (D === "failed" ? `Run failed: ${String(s.data.error ?? "unknown error")}` : "(no output)"), ts: (/* @__PURE__ */ new Date()).toISOString() }]), j((S) => [...S, s]), h(!1);
      }
    }),
    [u]
  ), n.useEffect(() => {
    var s;
    return (s = C.current) == null ? void 0 : s.scrollIntoView({ behavior: "smooth" });
  }, [p, m]), n.useEffect(() => {
    if (!m || !d) return;
    const s = window.setInterval(async () => {
      try {
        const t = await k.get(`/playground/sessions/${d}`), l = t.messages[t.messages.length - 1];
        l && l.role === "assistant" && t.messages.length > p.length && (b(t.messages), h(!1));
      } catch {
      }
    }, 4e3);
    return () => clearInterval(s);
  }, [m, d, p.length]);
  const T = () => {
    _(null), b([]), j([]), E(null), h(!1);
  }, v = async (s) => {
    if (!(!s.trim() || !a)) {
      I(""), h(!0), j([]), b((t) => [...t, { role: "user", content: s.trim(), ts: (/* @__PURE__ */ new Date()).toISOString() }]);
      try {
        let t = d;
        t || (t = (await k.post("/playground/sessions", { agent_id: a, dry_run: x })).session_id, _(t));
        const l = await k.post(`/playground/sessions/${t}/messages`, { content: s.trim() });
        E(l.run_id);
      } catch (t) {
        h(!1), N.error("Message failed", B(t));
      }
    }
  }, o = (M = r.data) == null ? void 0 : M.find((s) => s.id === a);
  return /* @__PURE__ */ e.jsxs("div", { className: "flex h-full flex-col", children: [
    /* @__PURE__ */ e.jsx(
      F,
      {
        title: "Playground",
        subtitle: "Talk to a single agent and watch every model call, tool call and handoff as it happens",
        right: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(
            U,
            {
              className: "w-60",
              value: a,
              disabled: !!d,
              onChange: c,
              options: (r.data ?? []).map((s) => ({ value: s.id, label: `${s.codename} · ${s.name}` }))
            }
          ),
          /* @__PURE__ */ e.jsx(W, { checked: x, onChange: i, disabled: !!d, label: /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ e.jsx(Y, { className: "h-3.5 w-3.5" }),
            " Chạy thử"
          ] }) }),
          /* @__PURE__ */ e.jsxs("button", { className: "btn-secondary", onClick: T, children: [
            /* @__PURE__ */ e.jsx(Z, { className: "h-4 w-4" }),
            " New session"
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "grid min-h-0 flex-1 gap-4 p-4 md:p-6 xl:grid-cols-[1fr_440px]", children: [
      /* @__PURE__ */ e.jsxs(A, { className: "flex min-h-[520px] flex-col", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-3 border-b border-line px-4 py-3", children: [
          o && /* @__PURE__ */ e.jsx(V, { icon: o.icon, color: o.avatar_color, size: "sm", running: m }),
          /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
            /* @__PURE__ */ e.jsx("div", { className: "text-sm", children: (o == null ? void 0 : o.name) ?? "Select an agent" }),
            /* @__PURE__ */ e.jsx("div", { className: "text-[11px] text-muted", children: x ? "Dry run: action tools and state-changing platform tools are stubbed" : "Live: platform tools write to real cases and proposals" })
          ] }),
          y && /* @__PURE__ */ e.jsxs(q, { to: `/runs/${y}`, className: "btn-ghost btn-sm", children: [
            "Trace ",
            /* @__PURE__ */ e.jsx(ee, { className: "h-3.5 w-3.5" })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "scrollbar-thin flex-1 space-y-4 overflow-y-auto p-4", children: [
          !p.length && /* @__PURE__ */ e.jsxs("div", { className: "py-10", children: [
            /* @__PURE__ */ e.jsx(G, { icon: /* @__PURE__ */ e.jsx(ne, { className: "h-5 w-5" }), title: "Start a conversation", body: "Try one of these prompts, or write your own." }),
            /* @__PURE__ */ e.jsx("div", { className: "mx-auto grid max-w-2xl gap-2 sm:grid-cols-2", children: re.map((s) => /* @__PURE__ */ e.jsx("button", { onClick: () => v(s), className: "rounded-lg border border-line bg-card2/40 p-3 text-left text-sm text-muted hover:border-accent/40 hover:text-fg", children: s }, s)) })
          ] }),
          p.map((s, t) => /* @__PURE__ */ e.jsxs("div", { className: g("flex gap-3", s.role === "user" && "flex-row-reverse"), children: [
            /* @__PURE__ */ e.jsx("span", { className: g("flex h-7 w-7 shrink-0 items-center justify-center rounded-full border", s.role === "user" ? "border-line bg-card2" : "border-accent/30 bg-accent/10 text-accent"), children: s.role === "user" ? /* @__PURE__ */ e.jsx(se, { className: "h-3.5 w-3.5 text-muted" }) : s.role === "tool" ? /* @__PURE__ */ e.jsx(Q, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ e.jsx(te, { className: "h-3.5 w-3.5" }) }),
            /* @__PURE__ */ e.jsx("div", { className: g("max-w-[85%] rounded-xl border px-4 py-3", s.role === "user" ? "border-line bg-card2" : "border-line bg-deep/40"), children: s.role === "user" ? /* @__PURE__ */ e.jsx("p", { className: "whitespace-pre-wrap text-sm", children: s.content }) : /* @__PURE__ */ e.jsx(H, { children: s.content }) })
          ] }, t)),
          m && /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted", children: [
            /* @__PURE__ */ e.jsx(J, { className: "h-4 w-4 animate-spin text-accent" }),
            " ",
            (o == null ? void 0 : o.codename) ?? "Agent",
            " is working… ",
            f.length ? `(${f.length} steps)` : ""
          ] }),
          /* @__PURE__ */ e.jsx("div", { ref: C })
        ] }),
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "flex items-end gap-2 border-t border-line p-3",
            onSubmit: (s) => {
              s.preventDefault(), v(w);
            },
            children: [
              /* @__PURE__ */ e.jsx(
                "textarea",
                {
                  className: "textarea min-h-[42px]",
                  rows: 2,
                  placeholder: "Ask the agent to investigate, hunt or explain…",
                  value: w,
                  onChange: (s) => I(s.target.value),
                  onKeyDown: (s) => {
                    s.key === "Enter" && !s.shiftKey && (s.preventDefault(), v(w));
                  }
                }
              ),
              /* @__PURE__ */ e.jsx("button", { className: "btn-primary h-[42px]", disabled: m || !w.trim() || !a, children: /* @__PURE__ */ e.jsx(ae, { className: "h-4 w-4" }) })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs(A, { className: "flex min-h-[520px] flex-col", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between border-b border-line px-4 py-3", children: [
          /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: "Event stream" }),
          /* @__PURE__ */ e.jsxs("span", { className: "text-[11px] text-muted", children: [
            f.length,
            " events"
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "scrollbar-thin flex-1 space-y-2 overflow-y-auto p-3", children: [
          !f.length && /* @__PURE__ */ e.jsx("p", { className: "py-10 text-center text-sm text-muted", children: "Model calls, tool calls and handoffs appear here live." }),
          f.map((s, t) => /* @__PURE__ */ e.jsx(le, { e: s }, t))
        ] })
      ] })
    ] })
  ] });
}
function le({ e: r }) {
  const [u, N] = n.useState(!1), a = r.data, c = String(a.kind ?? (r.type === "run.finished" ? "finished" : "step")), x = c === "tool" ? "text-info border-info/30 bg-info/5" : c === "model" ? "text-accent border-accent/30 bg-accent/5" : c === "handoff" ? "text-success border-success/30 bg-success/5" : c === "guardrail" ? "text-warn border-warn/30 bg-warn/5" : "text-muted border-line bg-card2", i = typeof a.status == "string" ? a.status : null;
  return /* @__PURE__ */ e.jsxs("div", { className: "rounded-lg border border-line bg-deep/40", children: [
    /* @__PURE__ */ e.jsxs("button", { className: "flex w-full items-center gap-2 px-3 py-2 text-left", onClick: () => N(!u), children: [
      /* @__PURE__ */ e.jsx("span", { className: g("rounded border px-1.5 py-0.5 text-[10px] uppercase", x), children: c }),
      /* @__PURE__ */ e.jsx("span", { className: "min-w-0 flex-1 truncate font-mono text-[12px]", children: String(a.name ?? a.agent_id ?? r.type) }),
      typeof a.duration_ms == "number" && /* @__PURE__ */ e.jsx("span", { className: "text-[11px] text-subtle", children: X(a.duration_ms) }),
      i && i !== "ok" && /* @__PURE__ */ e.jsx("span", { className: g("text-[11px]", i === "error" || i === "failed" ? "text-danger" : "text-warn"), children: i })
    ] }),
    u && /* @__PURE__ */ e.jsx("div", { className: "border-t border-line p-2", children: /* @__PURE__ */ e.jsx(K, { value: a }) })
  ] });
}
export {
  ge as default
};
