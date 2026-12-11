import { i as d, k as m, r as u, j as s, M as h, l as j } from "./capabilities-Bzo_5_2m.js";
import { P as g, e as f, C as p, K as r, F as l, l as w } from "./ui-D_vQq_6R.js";
import { r as v } from "./format-fvDJybve.js";
function k() {
  const { user: t } = d(), o = m(), [e, n] = u.useState({ current: "", next: "", confirm: "" }), [c, i] = u.useState(!1), x = e.current && e.next.length >= 10 && e.next === e.confirm;
  return t ? /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(g, { title: "Tài khoản", subtitle: "Your profile and password" }),
    /* @__PURE__ */ s.jsxs(f, { className: "max-w-3xl", children: [
      /* @__PURE__ */ s.jsxs(p, { className: "p-5", children: [
        /* @__PURE__ */ s.jsx(r, { k: "Name", v: t.name }),
        /* @__PURE__ */ s.jsx(r, { k: "Email", v: t.email }),
        /* @__PURE__ */ s.jsx(r, { k: "Role", v: t.role_label }),
        /* @__PURE__ */ s.jsx(r, { k: "Last login", v: v(t.last_login_at) }),
        /* @__PURE__ */ s.jsx(r, { k: "Permissions", v: /* @__PURE__ */ s.jsxs("span", { className: "text-xs text-muted", children: [
          t.permissions.length,
          " granted"
        ] }) })
      ] }),
      /* @__PURE__ */ s.jsxs(p, { className: "space-y-4 p-5", children: [
        /* @__PURE__ */ s.jsx("h3", { className: "text-[15px]", children: "Change password" }),
        /* @__PURE__ */ s.jsx(l, { label: "Current password", children: /* @__PURE__ */ s.jsx("input", { className: "input", type: "password", value: e.current, onChange: (a) => n({ ...e, current: a.target.value }) }) }),
        /* @__PURE__ */ s.jsx(l, { label: "Mật khẩu mới", hint: "At least 10 characters.", children: /* @__PURE__ */ s.jsx("input", { className: "input", type: "password", value: e.next, onChange: (a) => n({ ...e, next: a.target.value }) }) }),
        /* @__PURE__ */ s.jsx(l, { label: "Confirm new password", children: /* @__PURE__ */ s.jsx("input", { className: "input", type: "password", value: e.confirm, onChange: (a) => n({ ...e, confirm: a.target.value }) }) }),
        /* @__PURE__ */ s.jsxs(
          "button",
          {
            className: "btn-primary",
            disabled: !x || c,
            onClick: async () => {
              i(!0);
              try {
                await h.post("/auth/change-password", { current_password: e.current, new_password: e.next }), o.success("Password changed"), n({ current: "", next: "", confirm: "" });
              } catch (a) {
                o.error("Couldn't change password", j(a));
              } finally {
                i(!1);
              }
            },
            children: [
              c && /* @__PURE__ */ s.jsx(w, { className: "text-black" }),
              " Update password"
            ]
          }
        )
      ] })
    ] })
  ] }) : null;
}
export {
  k as default
};
