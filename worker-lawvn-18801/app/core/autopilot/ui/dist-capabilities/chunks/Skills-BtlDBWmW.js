import { c as _, D as L, e as P, r as d, i as v, j as e, H as M, I as y, k as N, l as k } from "./capabilities-Bzo_5_2m.js";
import { P as T, e as D, S as F, g as z, B as A, k as E, l as f, F as h, M as I, t as $, f as H } from "./ui-D_vQq_6R.js";
import { t as S, r as B } from "./format-fvDJybve.js";
import { P as q } from "./plus-CugySDYe.js";
import { S as K } from "./search-D2-TVz-i.js";
import { S as R } from "./save-DgtbZZBo.js";
import { P as U } from "./pencil-Di2_Y8Dl.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const w = {
  name: "sparkles",
  size: 24,
  node: [
    [
      "path",
      {
        d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
        key: "1s2grr"
      }
    ],
    ["path", { d: "M20 2v4", key: "1rf3ol" }],
    ["path", { d: "M22 4h-4", key: "gwowj6" }],
    ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }]
  ],
  aliases: ["stars"]
};
w.node;
const W = _(w), C = ["all", "detection", "investigation", "response", "intel", "vulnerability", "compliance", "reporting", "safety"];
function se() {
  const m = L(), [o, r] = P(), [c, t] = d.useState("all"), [i, u] = d.useState(""), [a, g] = d.useState(!1), { can: j } = v(), b = o.get("open"), x = o.get("scope") === "custom", l = (s) => {
    const p = new URLSearchParams(o);
    s ? p.set("open", s) : p.delete("open"), r(p);
  }, n = d.useMemo(
    () => (m.data ?? []).filter(
      (s) => (x ? !s.builtin : s.builtin) && (c === "all" || s.category === c) && (!i || `${s.name} ${s.description} ${s.id}`.toLowerCase().includes(i.toLowerCase()))
    ),
    [m.data, c, i, x]
  );
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      T,
      {
        title: x ? "Custom Skills" : "Skill Library",
        subtitle: "Tài liệu SKILL.md nạp theo nhu cầu và ánh xạ tiêu chuẩn",
        right: j("skills:write") && /* @__PURE__ */ e.jsxs("button", { className: "btn-primary", onClick: () => g(!0), children: [
          /* @__PURE__ */ e.jsx(q, { className: "h-4 w-4" }),
          " Thêm kỹ năng"
        ] })
      }
    ),
    /* @__PURE__ */ e.jsxs(D, { children: [
      /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-3", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "relative w-full max-w-xs", children: [
          /* @__PURE__ */ e.jsx(K, { className: "absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle" }),
          /* @__PURE__ */ e.jsx("input", { className: "input pl-9", placeholder: "Tìm kỹ năng…", value: i, onChange: (s) => u(s.target.value) })
        ] }),
        /* @__PURE__ */ e.jsx("div", { className: "scrollbar-thin max-w-full overflow-x-auto", children: /* @__PURE__ */ e.jsx(F, { size: "sm", value: c, onChange: t, options: C.map((s) => ({ value: s, label: s === "all" ? "All" : S(s) })) }) })
      ] }),
      /* @__PURE__ */ e.jsx(z, { q: m, children: () => /* @__PURE__ */ e.jsxs("div", { className: "grid gap-3 md:grid-cols-2 2xl:grid-cols-3", children: [
        n.length === 0 && /* @__PURE__ */ e.jsx("p", { className: "p-4 text-sm text-muted", children: x ? "No custom skills. Use New skill to add a local simulation skill." : "No matching built-in skills." }),
        n.map((s) => /* @__PURE__ */ e.jsxs("button", { onClick: () => l(s.id), className: "card p-4 text-left transition hover:border-subtle/60", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
            /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
              /* @__PURE__ */ e.jsx(W, { className: "h-4 w-4 text-accent" }),
              /* @__PURE__ */ e.jsx("span", { className: "text-[15px]", children: s.name })
            ] }),
            /* @__PURE__ */ e.jsx(A, { children: s.category })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "mt-2 line-clamp-2 text-sm text-muted", children: s.description }),
          /* @__PURE__ */ e.jsx("div", { className: "mt-3 flex flex-wrap gap-1", children: s.standards.slice(0, 3).map((p) => /* @__PURE__ */ e.jsx("span", { className: "rounded-md border border-info/25 bg-info/5 px-1.5 py-0.5 text-[10.5px] text-info", children: p.name }, p.id)) }),
          /* @__PURE__ */ e.jsxs("div", { className: "mt-3 flex items-center justify-between border-t border-line/70 pt-2.5 text-[11px] text-subtle", children: [
            /* @__PURE__ */ e.jsxs("span", { children: [
              "used by ",
              s.used_by.length,
              " agent",
              s.used_by.length === 1 ? "" : "s"
            ] }),
            /* @__PURE__ */ e.jsxs("span", { children: [
              s.builtin ? "built-in" : "custom",
              " · ",
              B(s.updated_at)
            ] })
          ] })
        ] }, s.id))
      ] }) })
    ] }),
    /* @__PURE__ */ e.jsx(G, { id: b, onClose: () => l(null) }),
    /* @__PURE__ */ e.jsx(J, { open: a, onClose: () => g(!1) })
  ] });
}
function G({ id: m, onClose: o }) {
  const r = M(m ?? void 0), c = y(), { can: t } = v(), i = N(), [u, a] = d.useState(!1), [g, j] = d.useState(""), [b, x] = d.useState("");
  d.useEffect(() => {
    a(!1), r.data && (j(r.data.body_md ?? ""), x(r.data.description));
  }, [r.data]);
  const l = r.data;
  return /* @__PURE__ */ e.jsxs(
    E,
    {
      open: !!m,
      onClose: o,
      width: "max-w-3xl",
      title: (l == null ? void 0 : l.name) ?? "Skill",
      subtitle: l ? `${l.id} · ${l.category}` : void 0,
      footer: l && t("skills:write") ? u ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("button", { className: "btn-secondary", onClick: () => a(!1), children: "Hủy" }),
        /* @__PURE__ */ e.jsxs(
          "button",
          {
            className: "btn-primary",
            disabled: c.isPending,
            onClick: () => c.mutate(
              { id: l.id, body: { description: b, body_md: g } },
              { onSuccess: () => {
                i.success("Skill saved"), a(!1), r.refetch();
              }, onError: (n) => i.error("Save failed", k(n)) }
            ),
            children: [
              c.isPending ? /* @__PURE__ */ e.jsx(f, { className: "text-black" }) : /* @__PURE__ */ e.jsx(R, { className: "h-4 w-4" }),
              " Lưu"
            ]
          }
        )
      ] }) : /* @__PURE__ */ e.jsxs("button", { className: "btn-secondary", onClick: () => a(!0), children: [
        /* @__PURE__ */ e.jsx(U, { className: "h-4 w-4" }),
        " Chỉnh sửa"
      ] }) : void 0,
      children: [
        r.isLoading && /* @__PURE__ */ e.jsx(f, {}),
        l && /* @__PURE__ */ e.jsx("div", { className: "space-y-4", children: u ? /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx(h, { label: "Mô tả dùng khi Agent chọn kỹ năng", children: /* @__PURE__ */ e.jsx("textarea", { className: "textarea", rows: 2, value: b, onChange: (n) => x(n.target.value) }) }),
          /* @__PURE__ */ e.jsx(h, { label: "Nội dung SKILL.md (Markdown)", children: /* @__PURE__ */ e.jsx("textarea", { className: "textarea min-h-[50vh] font-mono text-[12.5px]", value: g, onChange: (n) => j(n.target.value) }) })
        ] }) : /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: l.description }),
          /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1.5", children: l.standards.map((n) => /* @__PURE__ */ e.jsx("span", { className: "rounded-md border border-info/25 bg-info/5 px-2 py-0.5 text-xs text-info", children: n.name }, n.id)) }),
          l.tools.length > 0 && /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "label", children: "Công cụ tham chiếu" }),
            /* @__PURE__ */ e.jsx("div", { className: "flex flex-wrap gap-1", children: l.tools.map((n) => /* @__PURE__ */ e.jsx("span", { className: "chip font-mono", children: n }, n)) })
          ] }),
          /* @__PURE__ */ e.jsxs("div", { children: [
            /* @__PURE__ */ e.jsx("div", { className: "label", children: "Sử dụng bởi" }),
            /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-1", children: [
              l.used_by.map((n) => /* @__PURE__ */ e.jsx("span", { className: "chip", children: n }, n)),
              !l.used_by.length && /* @__PURE__ */ e.jsx("span", { className: "text-sm text-muted", children: "Chưa có Agent" })
            ] })
          ] }),
          /* @__PURE__ */ e.jsx("div", { className: "rounded-xl border border-line bg-deep/50 p-5", children: /* @__PURE__ */ e.jsx(I, { children: l.body_md }) })
        ] }) })
      ]
    }
  );
}
function J({ open: m, onClose: o }) {
  const r = y(), c = N(), [t, i] = d.useState({ id: "", name: "", description: "", category: "investigation", body_md: `# Skill

## When to use

## Procedure

1. 
` }), u = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/.test(t.id) && t.name && t.description;
  return /* @__PURE__ */ e.jsx(
    $,
    {
      open: m,
      onClose: o,
      width: "max-w-2xl",
      title: "Thêm kỹ năng",
      footer: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
        /* @__PURE__ */ e.jsx("button", { className: "btn-secondary", onClick: o, children: "Hủy" }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            className: "btn-primary",
            disabled: !u || r.isPending,
            onClick: () => r.mutate(
              { id: t.id, create: !0, body: { name: t.name, description: t.description, category: t.category, body_md: t.body_md, standards: [] } },
              { onSuccess: () => {
                c.success("Skill created"), o();
              }, onError: (a) => c.error("Create failed", k(a)) }
            ),
            children: "Tạo mới"
          }
        )
      ] }),
      children: /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 sm:grid-cols-2", children: [
        /* @__PURE__ */ e.jsx(h, { label: "ID", hint: "lowercase-with-hyphens, matches the SKILL.md name", children: /* @__PURE__ */ e.jsx("input", { className: "input font-mono", value: t.id, onChange: (a) => i({ ...t, id: a.target.value }), placeholder: "ransomware-response" }) }),
        /* @__PURE__ */ e.jsx(h, { label: "Tên", children: /* @__PURE__ */ e.jsx("input", { className: "input", value: t.name, onChange: (a) => i({ ...t, name: a.target.value }) }) }),
        /* @__PURE__ */ e.jsx(h, { label: "Danh mục", children: /* @__PURE__ */ e.jsx(H, { value: t.category, onChange: (a) => i({ ...t, category: a }), options: C.filter((a) => a !== "all").map((a) => ({ value: a, label: S(a) })) }) }),
        /* @__PURE__ */ e.jsx(h, { label: "Mô tả", className: "sm:col-span-2", children: /* @__PURE__ */ e.jsx("input", { className: "input", value: t.description, onChange: (a) => i({ ...t, description: a.target.value }) }) }),
        /* @__PURE__ */ e.jsx(h, { label: "Hướng dẫn (Markdown)", className: "sm:col-span-2", children: /* @__PURE__ */ e.jsx("textarea", { className: "textarea min-h-[220px] font-mono text-[12.5px]", value: t.body_md, onChange: (a) => i({ ...t, body_md: a.target.value }) }) })
      ] })
    }
  );
}
export {
  se as default
};
