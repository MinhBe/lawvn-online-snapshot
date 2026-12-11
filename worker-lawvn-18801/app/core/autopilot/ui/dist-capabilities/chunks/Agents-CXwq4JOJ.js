import { z as i, r, j as e, L as c, a as d } from "./capabilities-Bzo_5_2m.js";
import { P as m, e as x, S as o, g as p, p as h, q as u } from "./ui-D_vQq_6R.js";
import { A as g, W as j } from "./icons-CJVmP92l.js";
import { t as f, f as N, r as v } from "./format-fvDJybve.js";
import { C as b } from "./cpu-Dy6YYteS.js";
const A = ["all", "command", "detect", "investigate", "intel", "respond", "govern"];
function P() {
  const s = i(), [a, l] = r.useState("all");
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      m,
      {
        title: "Danh sách Agent",
        subtitle: "Các Agent chuyên môn trong hệ thống điều phối nguồn",
        right: s.data && /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-4 text-sm text-muted", children: [
          /* @__PURE__ */ e.jsxs("span", { children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-fg", children: s.data.filter((t) => t.enabled).length }),
            " enabled"
          ] }),
          /* @__PURE__ */ e.jsxs("span", { children: [
            /* @__PURE__ */ e.jsx("span", { className: "text-accent", children: s.data.filter((t) => t.status === "running").length }),
            " running"
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ e.jsxs(x, { children: [
      /* @__PURE__ */ e.jsx("div", { className: "scrollbar-thin overflow-x-auto", children: /* @__PURE__ */ e.jsx(o, { size: "sm", value: a, onChange: l, options: A.map((t) => ({ value: t, label: t === "all" ? "All" : f(t) })) }) }),
      /* @__PURE__ */ e.jsx(p, { q: s, children: (t) => /* @__PURE__ */ e.jsx("div", { className: "grid gap-4 md:grid-cols-2 2xl:grid-cols-3", children: t.filter((n) => a === "all" || n.category === a).map((n) => /* @__PURE__ */ e.jsx(w, { a: n }, n.id)) }) })
    ] })
  ] });
}
function w({ a: s }) {
  return /* @__PURE__ */ e.jsxs(c, { to: `/agents/${s.id}`, className: d("card group block p-4 transition hover:border-subtle/60", !s.enabled && "opacity-60"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ e.jsx(g, { icon: s.icon, color: s.avatar_color, running: s.status === "running" }),
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0 flex-1", children: [
        /* @__PURE__ */ e.jsx("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ e.jsx("span", { className: "truncate text-[15px]", children: s.name }) }),
        /* @__PURE__ */ e.jsxs("div", { className: "mt-0.5 flex items-center gap-2 text-xs text-muted", children: [
          /* @__PURE__ */ e.jsx("span", { className: "font-medium", style: { color: s.avatar_color }, children: s.codename }),
          /* @__PURE__ */ e.jsx("span", { children: "·" }),
          /* @__PURE__ */ e.jsx("span", { className: "uppercase", children: s.tier }),
          /* @__PURE__ */ e.jsx("span", { children: "·" }),
          /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ e.jsx(h, { value: s.enabled ? s.status : "disabled", pulse: s.status === "running" }),
            s.enabled ? s.status : "disabled"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(u, { score: s.health.score })
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: "mt-3 line-clamp-2 text-sm text-muted", children: s.description }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-3 flex flex-wrap gap-1", children: [
      s.skills.slice(0, 4).map((a) => /* @__PURE__ */ e.jsx("span", { className: "chip", children: a.name }, a.id)),
      s.skills.length > 4 && /* @__PURE__ */ e.jsxs("span", { className: "chip", children: [
        "+",
        s.skills.length - 4
      ] })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "mt-2 flex flex-wrap gap-1", children: s.standards.slice(0, 3).map((a) => /* @__PURE__ */ e.jsx("span", { className: "inline-flex items-center rounded-md border border-info/25 bg-info/5 px-1.5 py-0.5 text-[10.5px] text-info", children: a.name }, a.id)) }),
    /* @__PURE__ */ e.jsxs("div", { className: "mt-4 flex items-center justify-between border-t border-line/70 pt-3 text-xs text-muted", children: [
      /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ e.jsx(b, { className: "h-3.5 w-3.5" }),
        /* @__PURE__ */ e.jsx("span", { className: "max-w-[160px] truncate", children: s.model.model_id }),
        s.model.inherited && /* @__PURE__ */ e.jsx("span", { className: "text-subtle", children: "(default)" })
      ] }),
      /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e.jsxs("span", { className: "flex items-center gap-1", children: [
          /* @__PURE__ */ e.jsx(j, { className: "h-3.5 w-3.5" }),
          s.tools_count
        ] }),
        /* @__PURE__ */ e.jsxs("span", { children: [
          N(s.health.runs_24h),
          " runs/24h"
        ] }),
        /* @__PURE__ */ e.jsx("span", { className: "hidden sm:inline", children: v(s.health.last_run_at) })
      ] })
    ] })
  ] });
}
export {
  w as AgentCard,
  P as default
};
