import { j as e, a3 as C, a4 as k, i as T, k as y, r as b, l as v, a as N, E as z, M as j } from "./capabilities-Bzo_5_2m.js";
import { F as i, m as P, E as M, P as L, l as O, T as E, f as R, s as S, C as W, L as f, u as A } from "./ui-D_vQq_6R.js";
import { a as F, F as I } from "./providers-Bt4mwjKY.js";
import { W as B, M as U } from "./Setup-Da17E6uV.js";
import { S as D } from "./save-DgtbZZBo.js";
import { P as q, S as J } from "./server-C2VnUK4d.js";
import { C as w } from "./cpu-Dy6YYteS.js";
import { S as G } from "./send-DhJjDT9H.js";
function K({
  value: n,
  onChange: u,
  provider: r,
  disabled: d,
  showTuning: c
}) {
  const m = (r == null ? void 0 : r.fields) ?? ["model_id"];
  if (!m.length && !c)
    return /* @__PURE__ */ e.jsx("p", { className: "text-xs text-muted", children: "No configuration needed. The demo model runs in-process with scripted SOC behavior." });
  const s = (o, a) => u({ ...n, [o]: a });
  return /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
    m.map((o) => {
      const a = F[o] ?? { label: o }, h = n[o];
      return /* @__PURE__ */ e.jsx(i, { label: a.label, children: /* @__PURE__ */ e.jsx(
        "input",
        {
          className: "input font-mono text-[13px]",
          type: a.secret ? "password" : "text",
          disabled: d,
          value: h == null ? "" : String(h),
          placeholder: a.placeholder ?? ((r == null ? void 0 : r.defaults[o]) !== void 0 ? String(r.defaults[o]) : ""),
          onChange: (l) => s(o, o === "context_window" ? Number(l.target.value) : l.target.value)
        }
      ) }, o);
    }),
    c && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
      /* @__PURE__ */ e.jsx(i, { label: "Temperature", hint: "Lower is more deterministic. 0.1–0.3 suits SOC work.", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", step: "0.05", min: 0, max: 1, disabled: d, value: n.temperature, onChange: (o) => s("temperature", Number(o.target.value)) }) }),
      /* @__PURE__ */ e.jsx(i, { label: "Max output tokens", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 256, step: 256, disabled: d, value: n.max_tokens, onChange: (o) => s("max_tokens", Number(o.target.value)) }) }),
      /* @__PURE__ */ e.jsx(i, { label: "Price per 1M input tokens (USD)", hint: "Used for cost estimates.", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", step: "0.01", min: 0, disabled: d, value: n.price_in_per_mtok, onChange: (o) => s("price_in_per_mtok", Number(o.target.value)) }) }),
      /* @__PURE__ */ e.jsx(i, { label: "Price per 1M output tokens (USD)", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", step: "0.01", min: 0, disabled: d, value: n.price_out_per_mtok, onChange: (o) => s("price_out_per_mtok", Number(o.target.value)) }) })
    ] })
  ] });
}
const H = ["alerts", "agents", "vulnerabilities", "analysis", "compliance", "system", "response", "web_search"], V = ["critical_case", "approval_needed", "action_failed", "action_executed", "run_failed"];
function le() {
  const n = C(), u = k(), { can: r } = T(), d = y(), [c, m] = b.useState("general"), [s, o] = b.useState(null);
  if (b.useEffect(() => {
    n.data && o(structuredClone(n.data));
  }, [n.data]), n.isLoading || !s && !n.error) return /* @__PURE__ */ e.jsx(P, { rows: 10 });
  if (n.error || !s) return /* @__PURE__ */ e.jsx(M, { error: n.error, onRetry: () => n.refetch() });
  const a = r("settings:write"), h = JSON.stringify(s) !== JSON.stringify(n.data), l = (t, p) => o({ ...s, [t]: { ...s[t], ...p } }), x = () => {
    const t = {};
    Object.keys(s).forEach((p) => {
      var _;
      JSON.stringify(s[p]) !== JSON.stringify((_ = n.data) == null ? void 0 : _[p]) && (t[p] = s[p]);
    }), u.mutate(t, { onSuccess: () => d.success("Settings saved"), onError: (p) => d.error("Save failed", v(p)) });
  };
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      L,
      {
        title: "Cấu hình",
        subtitle: "Configure integrations, models, ingestion and swarm limits",
        right: a && /* @__PURE__ */ e.jsxs("button", { className: "btn-primary", disabled: !h || u.isPending, onClick: x, children: [
          u.isPending ? /* @__PURE__ */ e.jsx(O, { className: "text-black" }) : /* @__PURE__ */ e.jsx(D, { className: "h-4 w-4" }),
          " Save changes"
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx("div", { className: "px-4 md:px-6", children: /* @__PURE__ */ e.jsx(
      E,
      {
        value: c,
        onChange: m,
        tabs: [
          { value: "general", label: "General" },
          { value: "wazuh", label: "Wazuh MCP" },
          { value: "models", label: "Models" },
          { value: "ingestion", label: "Ingestion" },
          { value: "notifications", label: "Notifications" },
          { value: "observability", label: "Observability" },
          { value: "swarm", label: "Swarm limits" }
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsxs("div", { className: "max-w-4xl space-y-4 p-4 md:p-6", children: [
      c === "general" && /* @__PURE__ */ e.jsxs(g, { title: "Organization", children: [
        /* @__PURE__ */ e.jsx(i, { label: "Organization name", children: /* @__PURE__ */ e.jsx("input", { className: "input", disabled: !a, value: s.org.name, onChange: (t) => l("org", { name: t.target.value }) }) }),
        /* @__PURE__ */ e.jsx(i, { label: "Timezone", hint: "IANA name, used for reports and business-hours rules.", children: /* @__PURE__ */ e.jsx("input", { className: "input", disabled: !a, value: s.org.timezone, onChange: (t) => l("org", { timezone: t.target.value }), placeholder: "UTC" }) }),
        /* @__PURE__ */ e.jsx(i, { label: "Logo initials", children: /* @__PURE__ */ e.jsx("input", { className: "input w-24", maxLength: 3, disabled: !a, value: s.org.logo_initials, onChange: (t) => l("org", { logo_initials: t.target.value }) }) })
      ] }),
      c === "wazuh" && /* @__PURE__ */ e.jsx(X, { s, set: l, editable: a }),
      c === "models" && /* @__PURE__ */ e.jsx(Y, { s, set: l, editable: a }),
      c === "ingestion" && /* @__PURE__ */ e.jsxs(g, { title: "Alert ingestion", desc: "Pull alerts from Wazuh through the MCP server, receive them by webhook, or both.", children: [
        /* @__PURE__ */ e.jsx(i, { label: "Mode", children: /* @__PURE__ */ e.jsx(
          R,
          {
            disabled: !a,
            value: s.ingestion.mode,
            onChange: (t) => l("ingestion", { mode: t }),
            options: [
              { value: "poll", label: "Poll via MCP (get_wazuh_alerts)" },
              { value: "webhook", label: "Webhook (POST /api/v1/ingest/wazuh)" },
              { value: "both", label: "Both" }
            ]
          }
        ) }),
        /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
          /* @__PURE__ */ e.jsx(i, { label: "Poll interval (seconds)", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 15, disabled: !a, value: s.ingestion.poll_interval_s, onChange: (t) => l("ingestion", { poll_interval_s: Number(t.target.value) }) }) }),
          /* @__PURE__ */ e.jsx(i, { label: "Minimum Wazuh rule level", hint: "Alerts below this level are ignored.", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 0, max: 15, disabled: !a, value: s.ingestion.min_level, onChange: (t) => l("ingestion", { min_level: Number(t.target.value) }) }) }),
          /* @__PURE__ */ e.jsx(i, { label: "Dedup window (minutes)", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 0, disabled: !a, value: s.ingestion.dedup_window_min, onChange: (t) => l("ingestion", { dedup_window_min: Number(t.target.value) }) }) }),
          /* @__PURE__ */ e.jsx(i, { label: "Case grouping window (minutes)", hint: "Related alerts within this window join the same incident.", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 0, disabled: !a, value: s.ingestion.group_window_min, onChange: (t) => l("ingestion", { group_window_min: Number(t.target.value) }) }) })
        ] }),
        /* @__PURE__ */ e.jsx(i, { label: "Webhook ingest key", hint: "Send as the X-Autopilot-Ingest-Key header from your Wazuh integration script.", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono", disabled: !a, value: s.ingestion.ingest_key, onChange: (t) => l("ingestion", { ingest_key: t.target.value }) }) })
      ] }),
      c === "notifications" && /* @__PURE__ */ e.jsx($, { s, set: l, editable: a }),
      c === "observability" && /* @__PURE__ */ e.jsxs(g, { title: "Observability", desc: "Strands emits OpenTelemetry spans for every agent, model call and tool call.", children: [
        /* @__PURE__ */ e.jsx(i, { label: "OTLP endpoint", hint: "e.g. http://otel-collector:4318. Leave empty to keep traces in the platform only.", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono", disabled: !a, value: s.observability.otlp_endpoint, onChange: (t) => l("observability", { otlp_endpoint: t.target.value }) }) }),
        /* @__PURE__ */ e.jsx(i, { label: "OTLP headers", hint: "key1=value1,key2=value2", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono", disabled: !a, value: s.observability.otlp_headers, onChange: (t) => l("observability", { otlp_headers: t.target.value }) }) }),
        /* @__PURE__ */ e.jsx(S, { checked: s.observability.prometheus_enabled, disabled: !a, onChange: (t) => l("observability", { prometheus_enabled: t }), label: "Expose Prometheus metrics at /metrics" }),
        /* @__PURE__ */ e.jsx(i, { label: "Trace retention (days)", children: /* @__PURE__ */ e.jsx("input", { className: "input w-32", type: "number", min: 1, disabled: !a, value: s.observability.trace_retention_days, onChange: (t) => l("observability", { trace_retention_days: Number(t.target.value) }) }) })
      ] }),
      c === "swarm" && /* @__PURE__ */ e.jsx(g, { title: "Swarm limits", desc: "Guardrails on multi-agent execution (Strands Swarm / Graph settings).", children: /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsx(i, { label: "Max handoffs per run", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 1, disabled: !a, value: s.swarm.max_handoffs, onChange: (t) => l("swarm", { max_handoffs: Number(t.target.value) }) }) }),
        /* @__PURE__ */ e.jsx(i, { label: "Max iterations per run", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 1, disabled: !a, value: s.swarm.max_iterations, onChange: (t) => l("swarm", { max_iterations: Number(t.target.value) }) }) }),
        /* @__PURE__ */ e.jsx(i, { label: "Run timeout (seconds)", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 30, disabled: !a, value: s.swarm.execution_timeout_s, onChange: (t) => l("swarm", { execution_timeout_s: Number(t.target.value) }) }) }),
        /* @__PURE__ */ e.jsx(i, { label: "Per-agent timeout (seconds)", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 10, disabled: !a, value: s.swarm.node_timeout_s, onChange: (t) => l("swarm", { node_timeout_s: Number(t.target.value) }) }) }),
        /* @__PURE__ */ e.jsx(i, { label: "Max concurrent runs", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 1, disabled: !a, value: s.swarm.max_concurrent_runs, onChange: (t) => l("swarm", { max_concurrent_runs: Number(t.target.value) }) }) })
      ] }) })
    ] })
  ] });
}
function g({ title: n, desc: u, children: r }) {
  return /* @__PURE__ */ e.jsxs(W, { className: "space-y-4 p-5", children: [
    /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("h3", { className: "text-[15px]", children: n }),
      u && /* @__PURE__ */ e.jsx("p", { className: "mt-0.5 text-sm text-muted", children: u })
    ] }),
    r
  ] });
}
function X({ s: n, set: u, editable: r }) {
  const [d, c] = b.useState(null), [m, s] = b.useState(!1), o = async () => {
    s(!0), c(null);
    try {
      c(await j.post("/settings/test/wazuh", n.wazuh));
    } catch (a) {
      c({ ok: !1, latency_ms: 0, tools_total: 0, tools_read: 0, tools_write: 0, write_scope: !1, version: "", error: v(a) });
    } finally {
      s(!1);
    }
  };
  return /* @__PURE__ */ e.jsxs(g, { title: "Wazuh MCP Server", desc: "gensecaihq/Wazuh-MCP-Server over Streamable HTTP. The API key is exchanged for a JWT at /auth/token.", children: [
    /* @__PURE__ */ e.jsx(i, { label: "Base URL", hint: "Without /mcp", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono", disabled: !r, value: n.wazuh.mcp_url, onChange: (a) => u("wazuh", { mcp_url: a.target.value }) }) }),
    /* @__PURE__ */ e.jsx(i, { label: "Khóa API", hint: "Leave the masked value to keep the current key. Needs wazuh:write scope to execute actions.", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono", type: "password", disabled: !r, value: n.wazuh.api_key, onChange: (a) => u("wazuh", { api_key: a.target.value }) }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ e.jsx(i, { label: "Request timeout (seconds)", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "number", min: 5, disabled: !r, value: n.wazuh.request_timeout_s, onChange: (a) => u("wazuh", { request_timeout_s: Number(a.target.value) }) }) }),
      /* @__PURE__ */ e.jsx("div", { className: "flex items-end pb-2", children: /* @__PURE__ */ e.jsx(S, { checked: n.wazuh.verify_tls, disabled: !r, onChange: (a) => u("wazuh", { verify_tls: a }), label: "Verify TLS certificate" }) })
    ] }),
    /* @__PURE__ */ e.jsx(i, { label: "Toolsets exposed to agents", hint: "Smaller toolsets improve tool selection on local models. State-changing response tools are never given to agents; the platform executor uses them after approval.", children: /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-2", children: H.map((a) => {
      const h = n.wazuh.toolsets.includes(a);
      return /* @__PURE__ */ e.jsx(
        "button",
        {
          disabled: !r,
          onClick: () => u("wazuh", { toolsets: h ? n.wazuh.toolsets.filter((l) => l !== a) : [...n.wazuh.toolsets, a] }),
          className: N("rounded-lg border px-3 py-1.5 text-sm", h ? "border-accent/50 bg-accent/10 text-accent" : "border-line text-muted hover:text-fg"),
          children: a
        },
        a
      );
    }) }) }),
    /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsxs("button", { className: "btn-secondary", onClick: o, disabled: m, children: [
      m ? /* @__PURE__ */ e.jsx(f, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ e.jsx(q, { className: "h-4 w-4" }),
      " Test connection"
    ] }) }),
    d && /* @__PURE__ */ e.jsx(B, { r: d })
  ] });
}
function Y({ s: n, set: u, editable: r }) {
  var x;
  const d = z(), c = (x = d.data) != null && x.length ? d.data : I, [m, s] = b.useState(null), [o, a] = b.useState(!1), h = c.find((t) => t.id === n.model.provider), l = async () => {
    a(!0), s(null);
    try {
      s(await j.post("/settings/test/model", { provider: n.model.provider, model_id: n.model.model_id }));
    } catch (t) {
      s({ ok: !1, latency_ms: 0, provider: n.model.provider, model_id: n.model.model_id, sample: "", error: v(t) });
    } finally {
      a(!1);
    }
  };
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsx(g, { title: "Default model provider", desc: "Used by every agent without an override. Save before testing a new provider.", children: /* @__PURE__ */ e.jsx("div", { className: "grid gap-2 sm:grid-cols-2 lg:grid-cols-3", children: c.map((t) => /* @__PURE__ */ e.jsxs(
      "button",
      {
        disabled: !r,
        onClick: () => u("model", { provider: t.id, ...t.defaults }),
        className: N("rounded-xl border p-3 text-left transition", n.model.provider === t.id ? "border-accent/60 bg-accent/5 ring-1 ring-accent/30" : "border-line bg-card2/40 hover:border-subtle/60"),
        children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
            t.local ? /* @__PURE__ */ e.jsx(J, { className: "h-4 w-4 text-info" }) : /* @__PURE__ */ e.jsx(w, { className: "h-4 w-4 text-accent" }),
            /* @__PURE__ */ e.jsx("span", { className: "text-sm", children: t.label })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "mt-1 line-clamp-2 text-xs text-muted", children: t.description })
        ]
      },
      t.id
    )) }) }),
    /* @__PURE__ */ e.jsxs(g, { title: `${(h == null ? void 0 : h.label) ?? n.model.provider} configuration`, children: [
      /* @__PURE__ */ e.jsx(K, { value: n.model, onChange: (t) => u("model", t), provider: h, disabled: !r, showTuning: !0 }),
      /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsxs("button", { className: "btn-secondary", onClick: l, disabled: o, children: [
        o ? /* @__PURE__ */ e.jsx(f, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ e.jsx(w, { className: "h-4 w-4" }),
        " Test model"
      ] }) }),
      m && /* @__PURE__ */ e.jsx(U, { r: m })
    ] })
  ] });
}
function $({ s: n, set: u, editable: r }) {
  const d = y(), [c, m] = b.useState(!1);
  return /* @__PURE__ */ e.jsxs(g, { title: "Thông báo", desc: "Tell the team when something needs a human.", children: [
    /* @__PURE__ */ e.jsx(i, { label: "Slack incoming webhook URL", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono", type: "password", disabled: !r, value: n.notifications.slack_webhook_url, onChange: (s) => u("notifications", { slack_webhook_url: s.target.value }), placeholder: "https://hooks.slack.com/services/…" }) }),
    /* @__PURE__ */ e.jsx(i, { label: "Email recipients", hint: "Comma-separated", children: /* @__PURE__ */ e.jsx("input", { className: "input", disabled: !r, value: n.notifications.email_to, onChange: (s) => u("notifications", { email_to: s.target.value }) }) }),
    /* @__PURE__ */ e.jsx(i, { label: "Notify on", children: /* @__PURE__ */ e.jsx(
      A,
      {
        value: n.notifications.notify_on,
        disabled: !r,
        onChange: (s) => u("notifications", { notify_on: s }),
        placeholder: V.filter((s) => !n.notifications.notify_on.includes(s)).join(", ")
      }
    ) }),
    /* @__PURE__ */ e.jsx("div", { children: /* @__PURE__ */ e.jsxs(
      "button",
      {
        className: "btn-secondary",
        disabled: c,
        onClick: async () => {
          m(!0);
          try {
            const s = await j.post("/settings/test/notifications");
            s.ok ? d.success("Test notification sent") : d.error("Test failed", s.error);
          } catch (s) {
            d.error("Test failed", v(s));
          } finally {
            m(!1);
          }
        },
        children: [
          c ? /* @__PURE__ */ e.jsx(f, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ e.jsx(G, { className: "h-4 w-4" }),
          " Send test"
        ]
      }
    ) })
  ] });
}
export {
  le as default
};
