import { n as U, A as V, i as $, r as d, j as e, L as p, z as W, B as Y, D as G, E as J, k as Q, a as M, F as X, l as Z } from "./capabilities-Bzo_5_2m.js";
import { m as D, E as H, p as ee, q as se, T as ae, C as o, a as c, M as te, B as y, K as h, s as z, F as u, f as re, l as F } from "./ui-D_vQq_6R.js";
import { A as k } from "./icons-CJVmP92l.js";
import { R as le } from "./RunsTable-Chz06O6V.js";
import { u as ne, S as f } from "./charts-CvTmVyic.js";
import { r as ie, f as I, a as oe, d as N, b as ce } from "./format-fvDJybve.js";
import { F as de, A as me } from "./providers-Bt4mwjKY.js";
import { A as xe } from "./arrow-left-gLgtqGuR.js";
import { C as pe } from "./check-ClcAieMQ.js";
import { A as he } from "./arrow-right-2pJ3hgiu.js";
import { S as ue } from "./save-DgtbZZBo.js";
function Te() {
  const { id: a = "" } = U(), n = V(a), { can: r } = $(), [s, i] = d.useState("profile");
  if (n.isLoading) return /* @__PURE__ */ e.jsx(D, { rows: 10 });
  if (n.error || !n.data) return /* @__PURE__ */ e.jsx(H, { error: n.error ?? "Not found", onRetry: () => n.refetch() });
  const t = n.data;
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsxs("div", { className: "border-b border-line px-4 py-4 md:px-6", children: [
      /* @__PURE__ */ e.jsxs(p, { to: "/agents", className: "inline-flex items-center gap-1 text-xs text-muted hover:text-fg", children: [
        /* @__PURE__ */ e.jsx(xe, { className: "h-3.5 w-3.5" }),
        " Agent roster"
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-4", children: [
        /* @__PURE__ */ e.jsx(k, { icon: t.icon, color: t.avatar_color, size: "lg", running: t.status === "running" }),
        /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
          /* @__PURE__ */ e.jsx("h1", { className: "text-2xl font-normal tracking-tight", children: t.name }),
          /* @__PURE__ */ e.jsxs("div", { className: "mt-1 flex flex-wrap items-center gap-2 text-sm text-muted", children: [
            /* @__PURE__ */ e.jsx("span", { style: { color: t.avatar_color }, children: t.codename }),
            "·",
            /* @__PURE__ */ e.jsx("span", { className: "uppercase", children: t.tier }),
            "·",
            /* @__PURE__ */ e.jsx("span", { className: "capitalize", children: t.category }),
            "·",
            /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ e.jsx(ee, { value: t.enabled ? t.status : "disabled", pulse: t.status === "running" }),
              t.enabled ? t.status : "disabled"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ e.jsx(se, { score: t.health.score, size: 52 }),
          /* @__PURE__ */ e.jsxs("div", { className: "text-xs text-muted", children: [
            /* @__PURE__ */ e.jsx("div", { className: "text-sm capitalize text-fg", children: t.health.status }),
            "health score"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "px-4 md:px-6", children: /* @__PURE__ */ e.jsx(
      ae,
      {
        value: s,
        onChange: i,
        tabs: [
          { value: "profile", label: "Profile" },
          { value: "health", label: "Health & metrics" },
          { value: "runs", label: "Recent runs", count: t.recent_runs.length },
          ...r("agents:read") ? [{ value: "config", label: "Configuration" }] : [],
          ...r("runs:debug") ? [{ value: "prompt", label: "Prompt & tools" }] : []
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsxs("div", { className: "p-4 md:p-6", children: [
      s === "profile" && /* @__PURE__ */ e.jsx(je, { a: t }),
      s === "health" && /* @__PURE__ */ e.jsx(ge, { a: t }),
      s === "runs" && /* @__PURE__ */ e.jsx(o, { children: /* @__PURE__ */ e.jsx(le, { runs: t.recent_runs }) }),
      s === "config" && /* @__PURE__ */ e.jsx(ve, { a: t }),
      s === "prompt" && /* @__PURE__ */ e.jsx(be, { id: t.id })
    ] })
  ] });
}
function je({ a }) {
  const n = W(), r = new Map((n.data ?? []).map((s) => [s.id, s]));
  return /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 xl:grid-cols-[1fr_380px]", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Persona" }),
        /* @__PURE__ */ e.jsxs("div", { className: "px-5 pb-5 pt-2", children: [
          /* @__PURE__ */ e.jsx(te, { children: a.persona }),
          a.responsibilities.length > 0 && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx("div", { className: "label mt-4", children: "Responsibilities" }),
            /* @__PURE__ */ e.jsx("ul", { className: "space-y-1.5", children: a.responsibilities.map((s) => /* @__PURE__ */ e.jsxs("li", { className: "flex gap-2 text-sm", children: [
              /* @__PURE__ */ e.jsx(pe, { className: "mt-0.5 h-4 w-4 shrink-0 text-accent" }),
              s
            ] }, s)) })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Kỹ năng", subtitle: "Loaded on demand through the Strands AgentSkills plugin", right: /* @__PURE__ */ e.jsx(p, { to: "/skills", className: "text-xs text-accent hover:underline", children: "Library" }) }),
        /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-2 p-5 pt-3", children: a.skills.map((s) => /* @__PURE__ */ e.jsx(p, { to: `/skills?open=${s.id}`, className: "rounded-lg border border-line bg-card2/50 px-2.5 py-1.5 text-sm hover:border-accent/40", children: s.name }, s.id)) })
      ] }),
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Tools", subtitle: `${a.tools.length} available. State-changing Wazuh tools are never exposed to agents.` }),
        /* @__PURE__ */ e.jsx("div", { className: "grid gap-x-6 px-5 pb-4 pt-2 md:grid-cols-2", children: a.tools.map((s) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between border-b border-line/60 py-2 text-sm", children: [
          /* @__PURE__ */ e.jsx("span", { className: "truncate font-mono text-[12.5px]", children: s.name }),
          /* @__PURE__ */ e.jsxs("span", { className: "flex gap-1.5", children: [
            /* @__PURE__ */ e.jsx(y, { tone: s.source === "mcp" ? "info" : "neutral", children: s.source }),
            /* @__PURE__ */ e.jsx(y, { tone: s.access === "verify" ? "success" : s.access === "platform" ? "accent" : "neutral", children: s.access })
          ] })
        ] }, s.name)) })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Standards" }),
        /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5 p-5 pt-3", children: a.standards.map((s) => /* @__PURE__ */ e.jsx(p, { to: `/standards?open=${s.id}`, className: "rounded-md border border-info/25 bg-info/5 px-2 py-1 text-xs text-info hover:border-info/50", children: s.name }, s.id)) })
      ] }),
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Handoffs", subtitle: "Agents this one can hand work to in a swarm" }),
        /* @__PURE__ */ e.jsxs("div", { className: "p-5 pt-3", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ e.jsx(k, { icon: a.icon, color: a.avatar_color, size: "sm" }),
            /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: a.codename })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { className: "ml-3 mt-2 space-y-2 border-l border-dashed border-line pl-5", children: [
            a.handoffs.map((s) => {
              const i = r.get(s);
              return /* @__PURE__ */ e.jsxs(p, { to: `/agents/${s}`, className: "flex items-center gap-2 text-sm hover:text-accent", children: [
                /* @__PURE__ */ e.jsx(he, { className: "h-3.5 w-3.5 text-subtle" }),
                i && /* @__PURE__ */ e.jsx(k, { icon: i.icon, color: i.avatar_color, size: "sm" }),
                /* @__PURE__ */ e.jsx("span", { children: (i == null ? void 0 : i.name) ?? s })
              ] }, s);
            }),
            !a.handoffs.length && /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "Terminal agent, no handoffs." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Runtime" }),
        /* @__PURE__ */ e.jsxs("div", { className: "px-5 pb-4 pt-2", children: [
          /* @__PURE__ */ e.jsx(h, { k: "Model", v: /* @__PURE__ */ e.jsxs("span", { className: "font-mono text-xs", children: [
            a.model.provider,
            " · ",
            a.model.model_id
          ] }) }),
          /* @__PURE__ */ e.jsx(h, { k: "Model source", v: a.model.inherited ? "Platform default" : "Agent override" }),
          /* @__PURE__ */ e.jsx(h, { k: "Autonomy cap", v: /* @__PURE__ */ e.jsx("span", { className: "capitalize", children: a.autonomy_cap }) }),
          /* @__PURE__ */ e.jsx(h, { k: "Last run", v: ie(a.health.last_run_at) })
        ] })
      ] })
    ] })
  ] });
}
function ge({ a }) {
  const n = ne(), r = a.health, s = [
    { k: "Runs (24h)", v: I(r.runs_24h) },
    { k: "Error rate", v: oe(r.error_rate, 1, !0) },
    { k: "Avg latency", v: N(r.avg_latency_ms) },
    { k: "p95 latency", v: N(r.p95_latency_ms) },
    { k: "Tokens (24h)", v: I(r.tokens_24h) },
    { k: "Cost (24h)", v: ce(r.cost_24h_usd) }
  ], i = (t) => a.metrics_7d.map((m) => ({ ts: m.day, value: m[t] }));
  return /* @__PURE__ */ e.jsxs("div", { className: "space-y-4", children: [
    /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6", children: s.map((t) => /* @__PURE__ */ e.jsxs(o, { className: "p-4", children: [
      /* @__PURE__ */ e.jsx("div", { className: "text-xs text-muted", children: t.k }),
      /* @__PURE__ */ e.jsx("div", { className: "mt-1 text-xl", children: t.v })
    ] }, t.k)) }),
    r.last_error && /* @__PURE__ */ e.jsxs(o, { className: "border-danger/30 p-4", children: [
      /* @__PURE__ */ e.jsx("div", { className: "text-xs text-danger", children: "Last error" }),
      /* @__PURE__ */ e.jsx("pre", { className: "mt-1 whitespace-pre-wrap break-words font-mono text-xs text-fg/80", children: r.last_error })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 lg:grid-cols-2", children: [
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Runs and errors (7d)" }),
        /* @__PURE__ */ e.jsx("div", { className: "p-3", children: /* @__PURE__ */ e.jsx(f, { series: [{ key: "runs", label: "Runs", color: n.accent, points: i("runs") }, { key: "errors", label: "Errors", color: n.danger, points: i("errors") }] }) })
      ] }),
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Latency and tokens (7d)" }),
        /* @__PURE__ */ e.jsxs("div", { className: "p-3", children: [
          /* @__PURE__ */ e.jsx(f, { series: [{ key: "lat", label: "Avg latency (ms)", color: n.info, points: i("avg_latency_ms") }], valueFormatter: (t) => N(t), height: 105 }),
          /* @__PURE__ */ e.jsx(f, { series: [{ key: "tok", label: "Tokens", color: n.success, points: i("tokens") }], height: 105 })
        ] })
      ] })
    ] })
  ] });
}
function ve({ a }) {
  var E;
  const { can: n } = $(), r = n("agents:write"), s = Y(a.id), i = G(), t = J(), m = Q(), [j, _] = d.useState(a.enabled), [g, w] = d.useState(!a.model.inherited), [S, A] = d.useState(a.model.provider), [C, L] = d.useState(a.model.model_id), [R, T] = d.useState(a.autonomy_cap), [x, P] = d.useState(a.skills.map((l) => l.id)), [v, O] = d.useState("");
  d.useEffect(() => {
    _(a.enabled), w(!a.model.inherited), A(a.model.provider), L(a.model.model_id), T(a.autonomy_cap), P(a.skills.map((l) => l.id));
  }, [a]);
  const B = (E = t.data) != null && E.length ? t.data : de, K = () => s.mutate(
    {
      enabled: j,
      autonomy_cap: R,
      skills: x,
      model_override: g ? { provider: S, model_id: C } : null,
      ...v.trim() ? { system_prompt_extra: v.trim() } : {}
    },
    { onSuccess: () => m.success("Agent updated", a.name), onError: (l) => m.error("Save failed", Z(l)) }
  );
  return /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 xl:grid-cols-2", children: [
    /* @__PURE__ */ e.jsxs(o, { className: "space-y-5 p-5", children: [
      /* @__PURE__ */ e.jsx(z, { checked: j, onChange: _, disabled: !r, label: j ? "Agent enabled" : "Agent disabled" }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(z, { checked: g, onChange: w, disabled: !r, label: "Override platform model" }),
        g && /* @__PURE__ */ e.jsxs("div", { className: "mt-3 grid gap-3 sm:grid-cols-2", children: [
          /* @__PURE__ */ e.jsx(u, { label: "Nhà cung cấp", children: /* @__PURE__ */ e.jsx(re, { value: S, disabled: !r, onChange: A, options: B.map((l) => ({ value: l.id, label: l.label })) }) }),
          /* @__PURE__ */ e.jsx(u, { label: "Model ID", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono text-[13px]", disabled: !r, value: C, onChange: (l) => L(l.target.value) }) })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(u, { label: "Autonomy cap", hint: "The most this agent may do, even if the platform policy allows more.", children: /* @__PURE__ */ e.jsx("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: me.map((l) => /* @__PURE__ */ e.jsx(
        "button",
        {
          disabled: !r,
          onClick: () => T(l.id),
          className: M("rounded-lg border px-2 py-2 text-sm", R === l.id ? "border-accent/60 bg-accent/10 text-accent" : "border-line text-muted hover:text-fg"),
          children: l.label
        },
        l.id
      )) }) }),
      /* @__PURE__ */ e.jsx(u, { label: "Additional instructions", hint: "Appended to the system prompt, e.g. environment-specific context.", children: /* @__PURE__ */ e.jsx("textarea", { className: "textarea font-mono text-[12.5px]", rows: 5, disabled: !r, value: v, onChange: (l) => O(l.target.value), placeholder: "e.g. Hosts in 10.20.0.0/16 are the PCI cardholder environment." }) })
    ] }),
    /* @__PURE__ */ e.jsxs(o, { className: "p-5", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "label", children: [
        "Skills (",
        x.length,
        " selected)"
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "scrollbar-thin max-h-[420px] space-y-1 overflow-y-auto pr-1", children: [
        (i.data ?? []).map((l) => {
          const b = x.includes(l.id);
          return /* @__PURE__ */ e.jsxs("label", { className: M("flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-2", b ? "border-accent/40 bg-accent/5" : "border-line hover:border-subtle/50"), children: [
            /* @__PURE__ */ e.jsx(
              "input",
              {
                type: "checkbox",
                className: "mt-1 accent-[rgb(var(--accent))]",
                disabled: !r,
                checked: b,
                onChange: () => P(b ? x.filter((q) => q !== l.id) : [...x, l.id])
              }
            ),
            /* @__PURE__ */ e.jsxs("span", { className: "min-w-0", children: [
              /* @__PURE__ */ e.jsx("span", { className: "block text-sm", children: l.name }),
              /* @__PURE__ */ e.jsx("span", { className: "block text-xs text-muted", children: l.description })
            ] })
          ] }, l.id);
        }),
        i.isLoading && /* @__PURE__ */ e.jsx(F, {})
      ] }),
      r && /* @__PURE__ */ e.jsx("div", { className: "mt-5 flex justify-end", children: /* @__PURE__ */ e.jsxs("button", { className: "btn-primary", onClick: K, disabled: s.isPending, children: [
        s.isPending ? /* @__PURE__ */ e.jsx(F, { className: "text-black" }) : /* @__PURE__ */ e.jsx(ue, { className: "h-4 w-4" }),
        " Save changes"
      ] }) })
    ] })
  ] });
}
function be({ id: a }) {
  const n = X(a);
  if (n.isLoading) return /* @__PURE__ */ e.jsx(D, {});
  if (n.error || !n.data) return /* @__PURE__ */ e.jsx(H, { error: n.error, onRetry: () => n.refetch() });
  const r = n.data;
  return /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 xl:grid-cols-[1fr_380px]", children: [
    /* @__PURE__ */ e.jsxs(o, { children: [
      /* @__PURE__ */ e.jsx(c, { title: "Composed system prompt", subtitle: `${r.system_prompt.length.toLocaleString()} characters` }),
      /* @__PURE__ */ e.jsx("pre", { className: "scrollbar-thin m-4 max-h-[70vh] overflow-auto whitespace-pre-wrap rounded-lg border border-line bg-deep p-4 font-mono text-[12px] leading-relaxed text-fg/85", children: r.system_prompt })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Skills injected" }),
        /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5 p-5 pt-3", children: r.skills_injected.map((s) => /* @__PURE__ */ e.jsx("span", { className: "chip", children: s }, s)) })
      ] }),
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(c, { title: "Tool specs", subtitle: `${r.tools.length} tools sent to the model` }),
        /* @__PURE__ */ e.jsx("div", { className: "scrollbar-thin max-h-[50vh] overflow-y-auto px-5 pb-4 pt-2", children: r.tools.map((s) => /* @__PURE__ */ e.jsxs("div", { className: "border-b border-line/60 py-2 last:border-0", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ e.jsx("span", { className: "font-mono text-[12.5px]", children: s.name }),
            /* @__PURE__ */ e.jsx(y, { tone: s.source === "mcp" ? "info" : "neutral", children: s.source })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "mt-0.5 line-clamp-2 text-xs text-muted", children: s.description })
        ] }, s.name)) })
      ] })
    ] })
  ] });
}
export {
  Te as default
};
