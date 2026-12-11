import { z as j, G as f, b, r as h, j as s, L as u } from "./capabilities-Bzo_5_2m.js";
import { P as v, e as y, C as n, g as N, a as i, p as C } from "./ui-D_vQq_6R.js";
import { S as A } from "./Graph-D3exrgPF.js";
import { A as S } from "./icons-CJVmP92l.js";
import { d as w } from "./Layout-C9O0VMzX.js";
import { t as k, r as E } from "./format-fvDJybve.js";
function G() {
  var x, m, p;
  const d = j(), r = f({ status: "running" }), { events: l } = b(), [g, c] = h.useState(null), o = h.useMemo(() => l.filter((e) => e.type === "run.step" && (e.data.kind === "handoff" || e.data.to)).slice(0, 15), [l]);
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(v, { title: "Sơ đồ điều phối", subtitle: "Quan hệ chuyển giao công việc giữa các Agent. Chọn Agent để xem kết nối." }),
    /* @__PURE__ */ s.jsx(y, { children: /* @__PURE__ */ s.jsxs("div", { className: "grid gap-4 xl:grid-cols-[1fr_320px]", children: [
      /* @__PURE__ */ s.jsx(n, { glow: !0, className: "p-2", children: /* @__PURE__ */ s.jsx(N, { q: d, children: (e) => /* @__PURE__ */ s.jsx(A, { agents: e, highlight: g }) }) }),
      /* @__PURE__ */ s.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ s.jsxs(n, { children: [
          /* @__PURE__ */ s.jsx(i, { title: "Theo chức năng" }),
          /* @__PURE__ */ s.jsx("div", { className: "px-4 pb-4 pt-2", children: Object.entries(
            (d.data ?? []).reduce((e, a) => {
              var t;
              return (e[t = a.category] ?? (e[t] = [])).push(a), e;
            }, {})
          ).map(([e, a]) => /* @__PURE__ */ s.jsxs("div", { className: "mb-3 last:mb-0", children: [
            /* @__PURE__ */ s.jsx("div", { className: "mb-1 text-[11px] text-subtle", children: k(e) }),
            a == null ? void 0 : a.map((t) => /* @__PURE__ */ s.jsxs(
              u,
              {
                to: `/agents/${t.id}`,
                onMouseEnter: () => c(t.id),
                onMouseLeave: () => c(null),
                className: "flex items-center gap-2.5 rounded-lg px-2 py-1.5 hover:bg-card2",
                children: [
                  /* @__PURE__ */ s.jsx(S, { icon: t.icon, color: t.avatar_color, size: "sm", running: t.status === "running" }),
                  /* @__PURE__ */ s.jsx("span", { className: "min-w-0 flex-1 truncate text-sm", children: t.codename }),
                  /* @__PURE__ */ s.jsx(C, { value: t.enabled ? t.status : "disabled", pulse: t.status === "running" })
                ]
              },
              t.id
            ))
          ] }, e)) })
        ] }),
        /* @__PURE__ */ s.jsxs(n, { children: [
          /* @__PURE__ */ s.jsx(i, { title: "Phiên đang chạy", subtitle: `${((x = r.data) == null ? void 0 : x.total) ?? 0} running` }),
          /* @__PURE__ */ s.jsxs("div", { className: "px-4 pb-4 pt-2", children: [
            (((m = r.data) == null ? void 0 : m.items) ?? []).slice(0, 6).map((e) => /* @__PURE__ */ s.jsxs(u, { to: `/runs/${e.id}`, className: "block rounded-lg px-2 py-1.5 hover:bg-card2", children: [
              /* @__PURE__ */ s.jsx("div", { className: "text-sm", children: e.workflow_name }),
              /* @__PURE__ */ s.jsxs("div", { className: "text-[11px] text-muted", children: [
                e.agents.join(" → "),
                " · ",
                E(e.started_at)
              ] })
            ] }, e.id)),
            !((p = r.data) != null && p.items.length) && /* @__PURE__ */ s.jsx("p", { className: "py-3 text-sm text-muted", children: "Chưa có hoạt động điều phối." })
          ] })
        ] }),
        /* @__PURE__ */ s.jsxs(n, { children: [
          /* @__PURE__ */ s.jsx(i, { title: "Chuyển giao gần đây" }),
          /* @__PURE__ */ s.jsxs("div", { className: "px-4 pb-4 pt-2", children: [
            o.map((e, a) => /* @__PURE__ */ s.jsx("div", { className: "border-b border-line/50 py-1.5 text-xs last:border-0", children: typeof e.data.from == "string" && typeof e.data.to == "string" ? /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
              /* @__PURE__ */ s.jsx("span", { className: "text-fg", children: e.data.from }),
              " → ",
              /* @__PURE__ */ s.jsx("span", { className: "text-accent", children: e.data.to })
            ] }) : w(e.type, e.data) }, a)),
            !o.length && /* @__PURE__ */ s.jsx("p", { className: "py-2 text-sm text-muted", children: "Chưa có chuyển giao." })
          ] })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  G as default
};
