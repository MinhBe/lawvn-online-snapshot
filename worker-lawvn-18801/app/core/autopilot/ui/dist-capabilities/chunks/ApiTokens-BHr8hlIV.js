import { c as p, a8 as T, a6 as _, a9 as S, aa as P, k as M, r as c, j as a, l as j } from "./capabilities-Bzo_5_2m.js";
import { P as E, e as R, C as A, g as I, h as z, c as D, t as V, F as x, f as F, l as H, o as $ } from "./ui-D_vQq_6R.js";
import { r as K, c as L } from "./format-fvDJybve.js";
import { P as O } from "./plus-CugySDYe.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b = {
  name: "copy",
  size: 24,
  node: [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }]
  ]
};
b.node;
const q = p(b);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const f = {
  name: "key-round",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
        key: "1s6t7t"
      }
    ],
    ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
  ]
};
f.node;
const B = p(f);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g = {
  name: "trash",
  size: 24,
  node: [
    ["path", { d: "M10 11v6", key: "nco0om" }],
    ["path", { d: "M14 11v6", key: "outv1u" }],
    ["path", { d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", key: "miytrc" }],
    ["path", { d: "M3 6h18", key: "d0wm0j" }],
    ["path", { d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", key: "e791ji" }]
  ],
  aliases: ["trash-2"]
};
g.node;
const W = p(g);
function X() {
  const v = T(), u = _(), d = S(), y = P(), n = M(), [C, r] = c.useState(!1), [s, l] = c.useState({ name: "", role: "analyst", expires_days: 90 }), [o, m] = c.useState(null), [t, h] = c.useState(null), N = [
    { key: "name", header: "Name", cell: (e) => e.name, sort: (e) => e.name },
    { key: "prefix", header: "Token", cell: (e) => /* @__PURE__ */ a.jsxs("span", { className: "font-mono text-xs text-muted", children: [
      e.prefix,
      "…"
    ] }) },
    { key: "role", header: "Role", cell: (e) => {
      var i, k;
      return ((k = (i = u.data) == null ? void 0 : i.find((w) => w.id === e.role)) == null ? void 0 : k.label) ?? e.role;
    } },
    { key: "created", header: "Created", cell: (e) => /* @__PURE__ */ a.jsx("span", { className: "text-muted", children: K(e.created_at) }), sort: (e) => e.created_at },
    { key: "exp", header: "Expires", cell: (e) => /* @__PURE__ */ a.jsx("span", { className: "text-muted", children: e.expires_at ? L(e.expires_at) : "never" }), sort: (e) => e.expires_at ?? "" },
    {
      key: "x",
      header: "",
      cell: (e) => /* @__PURE__ */ a.jsx("button", { className: "btn-ghost btn-sm hover:text-danger", onClick: () => h(e), children: /* @__PURE__ */ a.jsx(W, { className: "h-3.5 w-3.5" }) })
    }
  ];
  return /* @__PURE__ */ a.jsxs("div", { children: [
    /* @__PURE__ */ a.jsx(
      E,
      {
        title: "API Tokens",
        subtitle: "Service credentials for SOAR, SIEM forwarders and CI, scoped by role",
        right: /* @__PURE__ */ a.jsxs("button", { className: "btn-primary", onClick: () => r(!0), children: [
          /* @__PURE__ */ a.jsx(O, { className: "h-4 w-4" }),
          " New token"
        ] })
      }
    ),
    /* @__PURE__ */ a.jsx(R, { children: /* @__PURE__ */ a.jsx(A, { children: /* @__PURE__ */ a.jsx(I, { q: v, isEmpty: (e) => !e.length, empty: /* @__PURE__ */ a.jsx(D, { icon: /* @__PURE__ */ a.jsx(B, { className: "h-5 w-5" }), title: "No API tokens", body: "Create one for integrations such as the Wazuh webhook forwarder." }), children: (e) => /* @__PURE__ */ a.jsx(z, { rows: e, columns: N, rowKey: (i) => i.id }) }) }) }),
    /* @__PURE__ */ a.jsx(
      V,
      {
        open: C,
        onClose: () => {
          r(!1), m(null);
        },
        title: o ? "Token created" : "New API token",
        footer: o ? /* @__PURE__ */ a.jsx("button", { className: "btn-primary", onClick: () => {
          r(!1), m(null);
        }, children: "Hoàn tất" }) : /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
          /* @__PURE__ */ a.jsx("button", { className: "btn-secondary", onClick: () => r(!1), children: "Hủy" }),
          /* @__PURE__ */ a.jsxs(
            "button",
            {
              className: "btn-primary",
              disabled: !s.name.trim() || d.isPending,
              onClick: () => d.mutate(
                { ...s, name: s.name.trim() },
                { onSuccess: (e) => {
                  m(e), l({ name: "", role: "analyst", expires_days: 90 });
                }, onError: (e) => n.error("Couldn't create token", j(e)) }
              ),
              children: [
                d.isPending && /* @__PURE__ */ a.jsx(H, { className: "text-black" }),
                " Tạo mới"
              ]
            }
          )
        ] }),
        children: o ? /* @__PURE__ */ a.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ a.jsx("p", { className: "text-sm text-muted", children: "Copy this token now. It won't be shown again." }),
          /* @__PURE__ */ a.jsxs("div", { className: "flex items-center gap-2 rounded-lg border border-line bg-deep p-3", children: [
            /* @__PURE__ */ a.jsx("code", { className: "flex-1 break-all font-mono text-xs", children: o.token }),
            /* @__PURE__ */ a.jsx(
              "button",
              {
                className: "btn-ghost btn-sm",
                onClick: () => {
                  var e;
                  (e = navigator.clipboard) == null || e.writeText(o.token ?? "").then(() => n.success("Copied"), () => n.error("Copy failed"));
                },
                children: /* @__PURE__ */ a.jsx(q, { className: "h-3.5 w-3.5" })
              }
            )
          ] })
        ] }) : /* @__PURE__ */ a.jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ a.jsx(x, { label: "Tên", children: /* @__PURE__ */ a.jsx("input", { className: "input", value: s.name, onChange: (e) => l({ ...s, name: e.target.value }), placeholder: "wazuh-webhook-forwarder" }) }),
          /* @__PURE__ */ a.jsx(x, { label: "Vai trò", children: /* @__PURE__ */ a.jsx(F, { value: s.role, onChange: (e) => l({ ...s, role: e }), options: (u.data ?? []).map((e) => ({ value: e.id, label: e.label })) }) }),
          /* @__PURE__ */ a.jsx(x, { label: "Expires in (days)", hint: "0 = never (not recommended)", children: /* @__PURE__ */ a.jsx("input", { className: "input w-32", type: "number", min: 0, value: s.expires_days, onChange: (e) => l({ ...s, expires_days: Number(e.target.value) }) }) })
        ] })
      }
    ),
    /* @__PURE__ */ a.jsx(
      $,
      {
        open: !!t,
        onClose: () => h(null),
        tone: "danger",
        loading: y.isPending,
        title: `Revoke ${t == null ? void 0 : t.name}?`,
        body: "Integrations using this token stop working immediately.",
        confirmLabel: "Revoke",
        onConfirm: () => t && y.mutate(t.id, { onSuccess: () => {
          n.success("Token revoked"), h(null);
        }, onError: (e) => n.error("Revoke failed", j(e)) })
      }
    )
  ] });
}
export {
  X as default
};
