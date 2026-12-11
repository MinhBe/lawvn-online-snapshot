import { c as m, a6 as x, j as s, r as h, a as p } from "./capabilities-Bzo_5_2m.js";
import { P as u, e as j, g, C as n } from "./ui-D_vQq_6R.js";
import { C as w } from "./check-ClcAieMQ.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const l = {
  name: "minus",
  size: 24,
  node: [["path", { d: "M5 12h14", key: "1ays0h" }]]
};
l.node;
const b = m(l), N = "dashboard:read alerts:read alerts:ingest cases:read cases:write actions:read actions:propose actions:approve actions:execute agents:read agents:write skills:read skills:write workflows:read workflows:write workflows:run runs:read runs:debug playground:use evals:read evals:run standards:read policy:read policy:write settings:read settings:write users:manage audit:read".split(" ");
function k() {
  const c = x();
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(u, { title: "Roles & RBAC", subtitle: "What each role can see and do. Roles are built in. Assign them under Users." }),
    /* @__PURE__ */ s.jsx(j, { children: /* @__PURE__ */ s.jsx(g, { q: c, children: (t) => {
      const r = Array.from(/* @__PURE__ */ new Set([...N, ...t.flatMap((e) => e.permissions.filter((a) => a !== "*"))])), d = Array.from(new Set(r.map((e) => e.split(":")[0]))), o = (e, a) => e.includes("*") || e.includes(a);
      return /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
        /* @__PURE__ */ s.jsx("div", { className: "grid gap-3 md:grid-cols-2 xl:grid-cols-5", children: t.map((e) => /* @__PURE__ */ s.jsxs(n, { className: "p-4", children: [
          /* @__PURE__ */ s.jsx("div", { className: "text-sm", children: e.label }),
          /* @__PURE__ */ s.jsx("div", { className: "font-mono text-[11px] text-subtle", children: e.id }),
          /* @__PURE__ */ s.jsx("p", { className: "mt-2 text-xs text-muted", children: e.description }),
          /* @__PURE__ */ s.jsx("div", { className: "mt-3 text-[11px] text-accent", children: e.permissions.includes("*") ? "all permissions" : `${e.permissions.length} permissions` })
        ] }, e.id)) }),
        /* @__PURE__ */ s.jsx(n, { children: /* @__PURE__ */ s.jsx("div", { className: "scrollbar-thin overflow-x-auto", children: /* @__PURE__ */ s.jsxs("table", { className: "w-full min-w-[760px]", children: [
          /* @__PURE__ */ s.jsx("thead", { className: "sticky top-0 bg-card", children: /* @__PURE__ */ s.jsxs("tr", { className: "border-b border-line", children: [
            /* @__PURE__ */ s.jsx("th", { className: "th", children: "Permission" }),
            t.map((e) => /* @__PURE__ */ s.jsx("th", { className: "th text-center", children: e.label }, e.id))
          ] }) }),
          /* @__PURE__ */ s.jsx("tbody", { children: d.map((e) => /* @__PURE__ */ s.jsxs(h.Fragment, { children: [
            /* @__PURE__ */ s.jsx("tr", { className: "bg-card2/40", children: /* @__PURE__ */ s.jsx("td", { colSpan: t.length + 1, className: "px-3 py-1.5 text-[11px] uppercase tracking-wide text-subtle", children: e }) }),
            r.filter((a) => a.startsWith(`${e}:`)).map((a) => /* @__PURE__ */ s.jsxs("tr", { className: "border-b border-line/50", children: [
              /* @__PURE__ */ s.jsx("td", { className: "td font-mono text-xs", children: a }),
              t.map((i) => /* @__PURE__ */ s.jsx("td", { className: "td text-center", children: o(i.permissions, a) ? /* @__PURE__ */ s.jsx(w, { className: "mx-auto h-4 w-4 text-success" }) : /* @__PURE__ */ s.jsx(b, { className: p("mx-auto h-4 w-4 text-line") }) }, i.id))
            ] }, a))
          ] }, e)) })
        ] }) }) })
      ] });
    } }) })
  ] });
}
export {
  k as default
};
