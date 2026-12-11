import { c as k, q as N, r as h, a5 as C, k as y, i as S, j as e, l as g, a6 as P, a7 as U } from "./capabilities-Bzo_5_2m.js";
import { P as _, e as E, C as D, g as R, h as T, o as A, B as F, j as B, t as I, F as x, f as L, s as M, l as q } from "./ui-D_vQq_6R.js";
import { r as z } from "./format-fvDJybve.js";
import { P as H } from "./plus-CugySDYe.js";
import { P as K } from "./pencil-Di2_Y8Dl.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const b = {
  name: "user-x",
  size: 24,
  node: [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["line", { x1: "17", x2: "22", y1: "8", y2: "13", key: "3nzzx3" }],
    ["line", { x1: "22", x2: "17", y1: "8", y2: "13", key: "1swrse" }]
  ]
};
b.node;
const $ = k(b);
function W() {
  const r = N(), [m, c] = h.useState(null), [i, d] = h.useState(null), n = C(), t = y(), { user: s } = S(), o = [
    {
      key: "name",
      header: "User",
      cell: (a) => /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2.5", children: [
        /* @__PURE__ */ e.jsx("span", { className: "flex h-8 w-8 items-center justify-center rounded-full border border-line bg-card2 text-xs", children: a.avatar_initials }),
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsxs("div", { children: [
            a.name,
            " ",
            a.id === (s == null ? void 0 : s.id) && /* @__PURE__ */ e.jsx("span", { className: "text-xs text-subtle", children: "(you)" })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "text-xs text-muted", children: a.email })
        ] })
      ] }),
      sort: (a) => a.name
    },
    { key: "role", header: "Role", cell: (a) => /* @__PURE__ */ e.jsx(F, { tone: a.role === "admin" ? "accent" : "neutral", children: a.role_label }), sort: (a) => a.role },
    { key: "status", header: "Status", cell: (a) => /* @__PURE__ */ e.jsx(B, { value: a.active ? "healthy" : "disabled" }), sort: (a) => a.active ? 1 : 0 },
    { key: "last", header: "Last login", cell: (a) => /* @__PURE__ */ e.jsx("span", { className: "text-muted", children: z(a.last_login_at) }), sort: (a) => a.last_login_at ?? "" },
    {
      key: "act",
      header: "",
      cell: (a) => /* @__PURE__ */ e.jsxs("div", { className: "flex justify-end gap-1", children: [
        /* @__PURE__ */ e.jsx("button", { className: "btn-ghost btn-sm", onClick: () => c(a), children: /* @__PURE__ */ e.jsx(K, { className: "h-3.5 w-3.5" }) }),
        a.id !== (s == null ? void 0 : s.id) && /* @__PURE__ */ e.jsx("button", { className: "btn-ghost btn-sm hover:text-danger", onClick: () => d(a), children: /* @__PURE__ */ e.jsx($, { className: "h-3.5 w-3.5" }) })
      ] })
    }
  ];
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      _,
      {
        title: "Người dùng",
        subtitle: "People who can sign in, and what their role lets them do",
        right: /* @__PURE__ */ e.jsxs("button", { className: "btn-primary", onClick: () => c("new"), children: [
          /* @__PURE__ */ e.jsx(H, { className: "h-4 w-4" }),
          " Invite user"
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(E, { children: /* @__PURE__ */ e.jsx(D, { children: /* @__PURE__ */ e.jsx(R, { q: r, children: (a) => /* @__PURE__ */ e.jsx(T, { rows: a, columns: o, rowKey: (u) => u.id, initialSort: { key: "name", dir: "asc" } }) }) }) }),
    /* @__PURE__ */ e.jsx(O, { user: m, onClose: () => c(null) }),
    /* @__PURE__ */ e.jsx(
      A,
      {
        open: !!i,
        onClose: () => d(null),
        loading: n.isPending,
        tone: "danger",
        title: `Remove ${i == null ? void 0 : i.name}?`,
        body: "They lose access immediately. Their audit history is kept.",
        confirmLabel: "Remove user",
        onConfirm: () => i && n.mutate(i.id, {
          onSuccess: () => {
            t.success("User removed"), d(null);
          },
          onError: (a) => t.error("Couldn't remove user", g(a))
        })
      }
    )
  ] });
}
function O({ user: r, onClose: m }) {
  var v;
  const c = P(), i = U(), d = y(), n = r === "new", t = r && r !== "new" ? r : null, [s, o] = h.useState({ name: "", email: "", role: "analyst", password: "", active: !0 }), [a, u] = h.useState(null), j = r === null ? null : n ? "new" : (t == null ? void 0 : t.id) ?? null;
  j !== a && (u(j), o({ name: (t == null ? void 0 : t.name) ?? "", email: (t == null ? void 0 : t.email) ?? "", role: (t == null ? void 0 : t.role) ?? "analyst", password: "", active: (t == null ? void 0 : t.active) ?? !0 }));
  const w = s.name.trim() && (!n || /\S+@\S+\.\S+/.test(s.email) && s.password.length >= 10) && (!s.password || s.password.length >= 10), p = (v = c.data) == null ? void 0 : v.find((l) => l.id === s.role);
  return /* @__PURE__ */ e.jsx(
    I,
    {
      open: !!r,
      onClose: m,
      title: n ? "Invite user" : `Edit ${t == null ? void 0 : t.name}`,
      footer: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("button", { className: "btn-secondary", onClick: m, children: "Hủy" }),
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            className: "btn-primary",
            disabled: !w || i.isPending,
            onClick: () => {
              const l = n ? { name: s.name.trim(), email: s.email.trim(), role: s.role, password: s.password } : { name: s.name.trim(), role: s.role, active: s.active };
              !n && s.password && (l.password = s.password), i.mutate(
                { id: t == null ? void 0 : t.id, body: l },
                {
                  onSuccess: () => {
                    d.success(n ? "User created" : "User updated"), m();
                  },
                  onError: (f) => d.error("Save failed", g(f))
                }
              );
            },
            children: [
              i.isPending && /* @__PURE__ */ e.jsx(q, { className: "text-black" }),
              " ",
              n ? "Create user" : "Lưu"
            ]
          }
        )
      ] }),
      children: /* @__PURE__ */ e.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ e.jsx(x, { label: "Full name", children: /* @__PURE__ */ e.jsx("input", { className: "input", value: s.name, onChange: (l) => o({ ...s, name: l.target.value }) }) }),
        /* @__PURE__ */ e.jsx(x, { label: "Email", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "email", disabled: !n, value: s.email, onChange: (l) => o({ ...s, email: l.target.value }) }) }),
        /* @__PURE__ */ e.jsx(x, { label: "Vai trò", hint: p == null ? void 0 : p.description, children: /* @__PURE__ */ e.jsx(L, { value: s.role, onChange: (l) => o({ ...s, role: l }), options: (c.data ?? [{ id: "analyst", label: "SOC Analyst" }]).map((l) => ({ value: l.id, label: l.label })) }) }),
        /* @__PURE__ */ e.jsx(x, { label: n ? "Initial password" : "Reset password (optional)", hint: "At least 10 characters.", children: /* @__PURE__ */ e.jsx("input", { className: "input", type: "password", value: s.password, onChange: (l) => o({ ...s, password: l.target.value }) }) }),
        !n && /* @__PURE__ */ e.jsx(M, { checked: s.active, onChange: (l) => o({ ...s, active: l }), label: s.active ? "Active" : "Deactivated" })
      ] })
    }
  );
}
export {
  W as default
};
