import { e as _, r as h, f as y, j as e, L as g, g as k, h as S, i as b, k as $, d as P, l as A } from "./capabilities-Bzo_5_2m.js";
import { P as C, e as T, C as q, f as j, g as R, h as I, i as w, j as N, k as E, l as v, K as i, J as D } from "./ui-D_vQq_6R.js";
import { r as L, c as z } from "./format-fvDJybve.js";
import { S as K } from "./search-D2-TVz-i.js";
import { P as B } from "./play-CQfLtCF3.js";
const U = ["", "critical", "high", "medium", "low", "informational"], W = ["", "new", "triaged", "grouped", "suppressed"];
function Q() {
  const [l, x] = _(), [n, c] = h.useState(l.get("q") ?? ""), u = l.get("severity") ?? "", o = l.get("status") ?? "", d = y({ q: l.get("q") ?? void 0, severity: u, status: o }), [a, t] = h.useState(null), m = (s, r) => {
    const p = new URLSearchParams(l);
    r ? p.set(s, r) : p.delete(s), x(p, { replace: !0 });
  }, f = [
    { key: "ts", header: "Time", cell: (s) => /* @__PURE__ */ e.jsx("span", { className: "whitespace-nowrap text-muted", children: L(s.ts) }), sort: (s) => s.ts },
    { key: "sev", header: "Severity", cell: (s) => /* @__PURE__ */ e.jsx(w, { value: s.severity }), sort: (s) => s.rule_level },
    {
      key: "rule",
      header: "Rule",
      cell: (s) => /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e.jsx("div", { className: "max-w-[420px] truncate", children: s.rule_description }),
        /* @__PURE__ */ e.jsxs("div", { className: "text-[11px] text-subtle", children: [
          "rule ",
          s.rule_id,
          " · level ",
          s.rule_level,
          s.mitre[0] && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            " · ",
            s.mitre[0].technique_id
          ] })
        ] })
      ] }),
      sort: (s) => s.rule_description
    },
    { key: "agent", header: "Endpoint", cell: (s) => /* @__PURE__ */ e.jsx("span", { className: "whitespace-nowrap", children: s.agent_name }), sort: (s) => s.agent_name },
    { key: "src", header: "Source", cell: (s) => /* @__PURE__ */ e.jsx("span", { className: "font-mono text-xs", children: s.src_ip ?? "—" }) },
    { key: "status", header: "Status", cell: (s) => /* @__PURE__ */ e.jsx(N, { value: s.status }), sort: (s) => s.status },
    {
      key: "case",
      header: "Incident",
      cell: (s) => s.case_id ? /* @__PURE__ */ e.jsx(g, { to: `/cases/${s.case_id}`, onClick: (r) => r.stopPropagation(), className: "text-accent hover:underline", children: "view" }) : /* @__PURE__ */ e.jsx("span", { className: "text-subtle", children: "—" })
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(C, { title: "Cảnh báo", subtitle: "Wazuh alerts ingested by polling or webhook" }),
    /* @__PURE__ */ e.jsx(T, { children: /* @__PURE__ */ e.jsxs(q, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-2 border-b border-line p-3", children: [
        /* @__PURE__ */ e.jsxs(
          "form",
          {
            className: "relative min-w-[220px] flex-1",
            onSubmit: (s) => {
              s.preventDefault(), m("q", n.trim());
            },
            children: [
              /* @__PURE__ */ e.jsx(K, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" }),
              /* @__PURE__ */ e.jsx("input", { className: "input pl-9", placeholder: "Search rule, endpoint, IP, user…", value: n, onChange: (s) => c(s.target.value) })
            ]
          }
        ),
        /* @__PURE__ */ e.jsx(j, { className: "w-40", value: u, onChange: (s) => m("severity", s), options: U.map((s) => ({ value: s, label: s || "All severities" })) }),
        /* @__PURE__ */ e.jsx(j, { className: "w-36", value: o, onChange: (s) => m("status", s), options: W.map((s) => ({ value: s, label: s || "All statuses" })) }),
        /* @__PURE__ */ e.jsx("span", { className: "ml-auto text-xs text-muted", children: d.data ? `${d.data.total.toLocaleString()} alerts` : "" })
      ] }),
      /* @__PURE__ */ e.jsx(R, { q: d, children: (s) => /* @__PURE__ */ e.jsx(I, { rows: s.items, columns: f, rowKey: (r) => r.id, onRowClick: (r) => t(r.id), initialSort: { key: "ts", dir: "desc" } }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(J, { id: a, onClose: () => t(null) })
  ] });
}
function J({ id: l, onClose: x }) {
  const n = k(l ?? void 0), c = S(), { can: u } = b(), o = $(), d = P(), a = n.data;
  return /* @__PURE__ */ e.jsxs(
    E,
    {
      open: !!l,
      onClose: x,
      title: (a == null ? void 0 : a.rule_description) ?? "Alert",
      subtitle: a ? `${a.agent_name} · ${z(a.ts)}` : void 0,
      footer: u("workflows:run") && a ? /* @__PURE__ */ e.jsxs(
        "button",
        {
          className: "btn-primary",
          disabled: c.isPending,
          onClick: () => c.mutate(a.id, {
            onSuccess: (t) => {
              o.success("Triage started", `Run ${t.id.slice(0, 8)} is working this alert.`), d(`/runs/${t.id}`);
            },
            onError: (t) => o.error("Couldn't start triage", A(t))
          }),
          children: [
            c.isPending ? /* @__PURE__ */ e.jsx(v, { className: "text-black" }) : /* @__PURE__ */ e.jsx(B, { className: "h-4 w-4" }),
            " Run triage"
          ]
        }
      ) : void 0,
      children: [
        n.isLoading && /* @__PURE__ */ e.jsx(v, {}),
        a && /* @__PURE__ */ e.jsxs("div", { className: "space-y-5", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-2", children: [
            /* @__PURE__ */ e.jsx(w, { value: a.severity }),
            /* @__PURE__ */ e.jsx(N, { value: a.status }),
            a.rule_groups.map((t) => /* @__PURE__ */ e.jsx("span", { className: "chip", children: t }, t))
          ] }),
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx(i, { k: "Rule", v: `${a.rule_id} (level ${a.rule_level})` }),
            /* @__PURE__ */ e.jsx(i, { k: "Endpoint", v: `${a.agent_name} (${a.agent_id})` }),
            /* @__PURE__ */ e.jsx(i, { k: "Source IP", v: a.src_ip ? `${a.src_ip}${a.src_country ? ` · ${a.src_country}` : ""}` : "—" }),
            /* @__PURE__ */ e.jsx(i, { k: "User", v: a.dst_user ?? "—" }),
            /* @__PURE__ */ e.jsx(i, { k: "Wazuh ID", v: /* @__PURE__ */ e.jsx("span", { className: "font-mono text-xs", children: a.wazuh_id }) }),
            a.case_id && /* @__PURE__ */ e.jsx(
              i,
              {
                k: "Incident",
                v: /* @__PURE__ */ e.jsx(g, { to: `/cases/${a.case_id}`, className: "text-accent hover:underline", children: "Open incident" })
              }
            )
          ] }),
          a.mitre.length > 0 && /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "label", children: "MITRE ATT&CK" }),
            /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5", children: a.mitre.map((t) => /* @__PURE__ */ e.jsxs("span", { className: "chip", children: [
              /* @__PURE__ */ e.jsx("span", { className: "font-mono text-accent", children: t.technique_id }),
              " ",
              t.name,
              " · ",
              t.tactic
            ] }, t.technique_id)) })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "label", children: "Raw Wazuh alert" }),
            /* @__PURE__ */ e.jsx(D, { value: a.raw ?? a })
          ] })
        ] })
      ]
    }
  );
}
export {
  Q as default
};
