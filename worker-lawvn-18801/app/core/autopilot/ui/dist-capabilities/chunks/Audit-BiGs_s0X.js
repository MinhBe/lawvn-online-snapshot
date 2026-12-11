import { c as k, r as s, a2 as f, j as e } from "./capabilities-Bzo_5_2m.js";
import { P as g, e as w, C as b, f as N, g as S, h as A, k as C, K as c, J as D } from "./ui-D_vQq_6R.js";
import { c as d, r as T } from "./format-fvDJybve.js";
import { S as I } from "./search-D2-TVz-i.js";
import { U as L } from "./user-GXuT2ozZ.js";
import { B as M } from "./bot-CVC6E2kp.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const m = {
  name: "cog",
  size: 24,
  node: [
    ["path", { d: "M11 10.27 7 3.34", key: "16pf9h" }],
    ["path", { d: "m11 13.73-4 6.93", key: "794ttg" }],
    ["path", { d: "M12 22v-2", key: "1osdcq" }],
    ["path", { d: "M12 2v2", key: "tus03m" }],
    ["path", { d: "M14 12h8", key: "4f43i9" }],
    ["path", { d: "m17 20.66-1-1.73", key: "eq3orb" }],
    ["path", { d: "m17 3.34-1 1.73", key: "2wel8s" }],
    ["path", { d: "M2 12h2", key: "1t8f8n" }],
    ["path", { d: "m20.66 17-1.73-1", key: "sg0v6f" }],
    ["path", { d: "m20.66 7-1.73 1", key: "1ow05n" }],
    ["path", { d: "m3.34 17 1.73-1", key: "nuk764" }],
    ["path", { d: "m3.34 7 1.73 1", key: "1ulond" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ["circle", { cx: "12", cy: "12", r: "8", key: "46899m" }]
  ]
};
m.node;
const P = k(m);
function U() {
  const [r, p] = s.useState(""), [n, x] = s.useState(""), [o, h] = s.useState(""), [l, u] = s.useState({ actor: "", action: "" }), y = f({ actor: l.actor || void 0, action: l.action || void 0, since: o ? new Date(Date.now() - Number(o) * 36e5).toISOString() : void 0 }), [a, i] = s.useState(null), j = [
    { key: "ts", header: "Time", cell: (t) => /* @__PURE__ */ e.jsx("span", { className: "whitespace-nowrap text-muted", children: d(t.ts) }), sort: (t) => t.ts },
    {
      key: "actor",
      header: "Actor",
      cell: (t) => /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-2 whitespace-nowrap", children: [
        t.actor.type === "user" ? /* @__PURE__ */ e.jsx(L, { className: "h-3.5 w-3.5 text-muted" }) : t.actor.type === "agent" ? /* @__PURE__ */ e.jsx(M, { className: "h-3.5 w-3.5 text-accent" }) : /* @__PURE__ */ e.jsx(P, { className: "h-3.5 w-3.5 text-info" }),
        t.actor.name
      ] }),
      sort: (t) => t.actor.name
    },
    { key: "action", header: "Action", cell: (t) => /* @__PURE__ */ e.jsx("span", { className: "font-mono text-xs", children: t.action }), sort: (t) => t.action },
    { key: "target", header: "Target", cell: (t) => /* @__PURE__ */ e.jsx("span", { className: "line-clamp-1 max-w-[320px]", children: t.target }) },
    { key: "ip", header: "IP", cell: (t) => /* @__PURE__ */ e.jsx("span", { className: "font-mono text-xs text-muted", children: t.ip ?? "—" }) }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(g, { title: "Audit Log", subtitle: "Immutable record of every human, agent and system action" }),
    /* @__PURE__ */ e.jsx(w, { children: /* @__PURE__ */ e.jsxs(b, { children: [
      /* @__PURE__ */ e.jsxs(
        "form",
        {
          className: "flex flex-wrap items-center gap-2 border-b border-line p-3",
          onSubmit: (t) => {
            t.preventDefault(), u({ actor: r.trim(), action: n.trim() });
          },
          children: [
            /* @__PURE__ */ e.jsxs("div", { className: "relative min-w-[180px] flex-1", children: [
              /* @__PURE__ */ e.jsx(I, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" }),
              /* @__PURE__ */ e.jsx("input", { className: "input pl-9", placeholder: "Actor", value: r, onChange: (t) => p(t.target.value) })
            ] }),
            /* @__PURE__ */ e.jsx("input", { className: "input max-w-[220px]", placeholder: "Action (e.g. action.approved)", value: n, onChange: (t) => x(t.target.value) }),
            /* @__PURE__ */ e.jsx(N, { className: "w-36", value: o, onChange: h, options: [{ value: "", label: "All time" }, { value: "1", label: "Last hour" }, { value: "24", label: "Last 24h" }, { value: "168", label: "Last 7 days" }] }),
            /* @__PURE__ */ e.jsx("button", { className: "btn-secondary", children: "Apply" })
          ]
        }
      ),
      /* @__PURE__ */ e.jsx(S, { q: y, children: (t) => /* @__PURE__ */ e.jsx(A, { rows: t.items, columns: j, rowKey: (v) => v.id, onRowClick: i, initialSort: { key: "ts", dir: "desc" } }) })
    ] }) }),
    /* @__PURE__ */ e.jsx(C, { open: !!a, onClose: () => i(null), title: (a == null ? void 0 : a.action) ?? "", subtitle: a ? T(a.ts) : void 0, children: a && /* @__PURE__ */ e.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx(c, { k: "Time", v: d(a.ts) }),
        /* @__PURE__ */ e.jsx(c, { k: "Actor", v: `${a.actor.name} (${a.actor.type})` }),
        /* @__PURE__ */ e.jsx(c, { k: "Target", v: a.target }),
        /* @__PURE__ */ e.jsx(c, { k: "Source IP", v: a.ip ?? "—" })
      ] }),
      /* @__PURE__ */ e.jsx(D, { value: a.detail })
    ] }) })
  ] });
}
export {
  U as default
};
