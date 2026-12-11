import { a0 as c, e as d, j as e, a1 as i } from "./capabilities-Bzo_5_2m.js";
import { P as o, e as x, g as h, v as m, k as p, l as u, C as j, h as g } from "./ui-D_vQq_6R.js";
import { E as v } from "./external-link-BKSU42sa.js";
function y() {
  const n = c(), [l, r] = d(), t = l.get("open");
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(o, { title: "Standards", subtitle: "Industry frameworks the swarm's agents and skills are grounded in, and how much of each they cover" }),
    /* @__PURE__ */ e.jsx(x, { children: /* @__PURE__ */ e.jsx(h, { q: n, children: (s) => /* @__PURE__ */ e.jsx("div", { className: "grid gap-4 md:grid-cols-2 2xl:grid-cols-3", children: s.map((a) => /* @__PURE__ */ e.jsxs("button", { onClick: () => r({ open: a.id }), className: "card p-5 text-left transition hover:border-subtle/60", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("div", { className: "text-[15px]", children: a.name }),
          /* @__PURE__ */ e.jsx("div", { className: "text-xs text-muted", children: a.publisher })
        ] }),
        /* @__PURE__ */ e.jsxs("span", { className: "text-2xl font-light", children: [
          Math.round(a.coverage_pct),
          "%"
        ] })
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "mt-2 line-clamp-2 text-sm text-muted", children: a.description }),
      /* @__PURE__ */ e.jsx(m, { value: a.coverage_pct, className: "mt-4", tone: a.coverage_pct >= 70 ? "success" : "accent" }),
      /* @__PURE__ */ e.jsxs("div", { className: "mt-2 flex justify-between text-[11px] text-subtle", children: [
        /* @__PURE__ */ e.jsxs("span", { children: [
          a.controls_mapped,
          " controls mapped"
        ] }),
        /* @__PURE__ */ e.jsxs("span", { children: [
          a.agents.length,
          " agents · ",
          a.skills.length,
          " kỹ năng"
        ] })
      ] })
    ] }, a.id)) }) }) }),
    /* @__PURE__ */ e.jsx(f, { id: t, onClose: () => r({}) })
  ] });
}
function f({ id: n, onClose: l }) {
  const r = i(n ?? void 0), t = r.data;
  return /* @__PURE__ */ e.jsxs(p, { open: !!n, onClose: l, width: "max-w-3xl", title: (t == null ? void 0 : t.name) ?? "Standard", subtitle: t ? `${t.publisher} · ${Math.round(t.coverage_pct)}% coverage` : void 0, children: [
    r.isLoading && /* @__PURE__ */ e.jsx(u, {}),
    t && /* @__PURE__ */ e.jsxs("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: t.description }),
      t.url && /* @__PURE__ */ e.jsxs("a", { href: t.url, target: "_blank", rel: "noreferrer", className: "inline-flex items-center gap-1 text-sm text-accent hover:underline", children: [
        "Tham chiếu ",
        /* @__PURE__ */ e.jsx(v, { className: "h-3.5 w-3.5" })
      ] }),
      /* @__PURE__ */ e.jsx(j, { children: /* @__PURE__ */ e.jsx(
        g,
        {
          rows: t.controls,
          rowKey: (s) => s.id,
          dense: !0,
          columns: [
            { key: "id", header: "Control", cell: (s) => /* @__PURE__ */ e.jsx("span", { className: "whitespace-nowrap font-mono text-xs text-accent", children: s.id }), sort: (s) => s.id },
            { key: "title", header: "Title", cell: (s) => s.title },
            {
              key: "cov",
              header: "Covered by",
              cell: (s) => s.covered_by.length ? /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1", children: s.covered_by.map((a) => /* @__PURE__ */ e.jsx("span", { className: "chip", children: a }, a)) }) : /* @__PURE__ */ e.jsx("span", { className: "text-xs text-warn", children: "gap" }),
              sort: (s) => s.covered_by.length
            },
            { key: "ev", header: "Evidence", cell: (s) => s.evidence_count, sort: (s) => s.evidence_count }
          ]
        }
      ) })
    ] })
  ] });
}
export {
  y as default
};
