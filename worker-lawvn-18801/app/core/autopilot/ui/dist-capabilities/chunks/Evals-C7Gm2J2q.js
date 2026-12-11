import { N as f, z as _, r as h, j as s, a as v, O as y, P as C, Q as w, i as S, k, l as E, C as P } from "./capabilities-Bzo_5_2m.js";
import { P as A, e as M, g as R, C as x, c as $, a as p, l as q, j as B, v as H } from "./ui-D_vQq_6R.js";
import { u as z, S as F } from "./charts-CvTmVyic.js";
import { A as K } from "./icons-CJVmP92l.js";
import { r as N, a as m } from "./format-fvDJybve.js";
import { F as O } from "./flask-conical-DMJRvsiY.js";
import { P as T } from "./play-CQfLtCF3.js";
import { C as X } from "./circle-x-bdr8R4Fd.js";
function ss() {
  const t = f(), l = _(), [a, c] = h.useState(null);
  h.useEffect(() => {
    var n;
    !a && ((n = t.data) != null && n.length) && c(t.data[0].id);
  }, [t.data, a]);
  const u = new Map((l.data ?? []).map((n) => [n.id, n]));
  return /* @__PURE__ */ s.jsxs("div", { children: [
    /* @__PURE__ */ s.jsx(A, { title: "Đánh giá", subtitle: "Đánh giá Agent trước khi triển khai: lựa chọn công cụ, đầu ra và mức đạt mục tiêu" }),
    /* @__PURE__ */ s.jsx(M, { children: /* @__PURE__ */ s.jsx(R, { q: t, isEmpty: (n) => !n.length, empty: /* @__PURE__ */ s.jsx(x, { children: /* @__PURE__ */ s.jsx($, { icon: /* @__PURE__ */ s.jsx(O, { className: "h-5 w-5" }), title: "Chưa có tập đánh giá" }) }), children: (n) => /* @__PURE__ */ s.jsxs("div", { className: "grid gap-4 xl:grid-cols-[340px_1fr]", children: [
      /* @__PURE__ */ s.jsx("div", { className: "space-y-2", children: n.map((i) => {
        const o = u.get(i.agent_id);
        return /* @__PURE__ */ s.jsxs(
          "button",
          {
            onClick: () => c(i.id),
            className: v("card flex w-full items-center gap-3 p-4 text-left transition", a === i.id ? "border-accent/50 ring-1 ring-accent/20" : "hover:border-subtle/60"),
            children: [
              o && /* @__PURE__ */ s.jsx(K, { icon: o.icon, color: o.avatar_color, size: "sm" }),
              /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 flex-1", children: [
                /* @__PURE__ */ s.jsx("div", { className: "truncate text-sm", children: i.name }),
                /* @__PURE__ */ s.jsxs("div", { className: "text-[11px] text-muted", children: [
                  i.cases,
                  " cases · ",
                  N(i.last_run_at)
                ] })
              ] }),
              /* @__PURE__ */ s.jsx(D, { score: i.last_score })
            ]
          },
          i.id
        );
      }) }),
      a && /* @__PURE__ */ s.jsx(I, { id: a })
    ] }) }) })
  ] });
}
function D({ score: t }) {
  if (t == null) return /* @__PURE__ */ s.jsx("span", { className: "text-xs text-subtle", children: "—" });
  const l = t >= 0.85 ? "text-success border-success/30 bg-success/10" : t >= 0.6 ? "text-warn border-warn/30 bg-warn/10" : "text-danger border-danger/30 bg-danger/10";
  return /* @__PURE__ */ s.jsx("span", { className: v("rounded-md border px-2 py-0.5 text-xs", l), children: m(t, 0, !0) });
}
function I({ id: t }) {
  var g;
  const l = y(t), a = C(t), c = w(), { can: u } = S(), n = k(), i = z(), o = h.useMemo(() => {
    var r;
    return [...((r = a.data) == null ? void 0 : r.items) ?? []].sort((d, b) => b.started_at.localeCompare(d.started_at));
  }, [a.data]), e = o[0], j = [...o].reverse().filter((r) => r.overall_score !== null).map((r) => ({ ts: r.started_at, value: Math.round((r.overall_score ?? 0) * 100) }));
  return /* @__PURE__ */ s.jsxs("div", { className: "min-w-0 space-y-4", children: [
    /* @__PURE__ */ s.jsxs(x, { children: [
      /* @__PURE__ */ s.jsx(
        p,
        {
          title: ((g = l.data) == null ? void 0 : g.name) ?? "Suite",
          subtitle: l.data ? `Agent ${l.data.agent_id} · evaluators: ${l.data.evaluators.join(", ")}` : void 0,
          right: u("evals:run") && /* @__PURE__ */ s.jsxs(
            "button",
            {
              className: "btn-primary",
              disabled: c.isPending || (e == null ? void 0 : e.status) === "running",
              onClick: () => c.mutate(t, { onSuccess: () => n.success("Eval started"), onError: (r) => n.error("Couldn't start eval", E(r)) }),
              children: [
                c.isPending || (e == null ? void 0 : e.status) === "running" ? /* @__PURE__ */ s.jsx(q, { className: "text-black" }) : /* @__PURE__ */ s.jsx(T, { className: "h-4 w-4" }),
                " Chạy tập kiểm thử"
              ]
            }
          )
        }
      ),
      /* @__PURE__ */ s.jsxs("div", { className: "grid gap-4 p-5 md:grid-cols-[1fr_1.4fr]", children: [
        /* @__PURE__ */ s.jsxs("div", { className: "space-y-3", children: [
          /* @__PURE__ */ s.jsx("div", { className: "text-xs text-muted", children: "Điểm gần nhất" }),
          /* @__PURE__ */ s.jsx("div", { className: "text-4xl font-light", children: (e == null ? void 0 : e.overall_score) !== null && (e == null ? void 0 : e.overall_score) !== void 0 ? m(e.overall_score, 0, !0) : "—" }),
          /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted", children: [
            e && /* @__PURE__ */ s.jsx(B, { value: e.status }),
            (e == null ? void 0 : e.pass_rate) !== null && (e == null ? void 0 : e.pass_rate) !== void 0 && /* @__PURE__ */ s.jsxs("span", { children: [
              m(e.pass_rate, 0, !0),
              " trường hợp đạt"
            ] })
          ] }),
          /* @__PURE__ */ s.jsx(H, { value: ((e == null ? void 0 : e.overall_score) ?? 0) * 100, tone: ((e == null ? void 0 : e.overall_score) ?? 0) >= 0.85 ? "success" : "accent" })
        ] }),
        /* @__PURE__ */ s.jsxs("div", { children: [
          /* @__PURE__ */ s.jsx("div", { className: "mb-1 text-xs text-muted", children: "Xu hướng điểm" }),
          j.length > 1 ? /* @__PURE__ */ s.jsx(F, { series: [{ key: "s", label: "Score %", color: i.accent, points: j }], height: 140 }) : /* @__PURE__ */ s.jsx("p", { className: "py-10 text-center text-xs text-subtle", children: "Chạy tập kiểm thử nhiều lần để xem xu hướng." })
        ] })
      ] })
    ] }),
    e && /* @__PURE__ */ s.jsx(L, { run: e }),
    l.data && /* @__PURE__ */ s.jsxs(x, { children: [
      /* @__PURE__ */ s.jsx(p, { title: "Ca kiểm thử", subtitle: `${l.data.cases.length} cases` }),
      /* @__PURE__ */ s.jsx("div", { className: "px-5 pb-4 pt-2", children: l.data.cases.map((r) => /* @__PURE__ */ s.jsxs("div", { className: "border-b border-line/60 py-3 last:border-0", children: [
        /* @__PURE__ */ s.jsx("div", { className: "text-sm", children: r.name }),
        /* @__PURE__ */ s.jsx("div", { className: "mt-0.5 text-xs text-muted", children: r.input }),
        /* @__PURE__ */ s.jsxs("div", { className: "mt-1.5 flex flex-wrap gap-1", children: [
          r.expected_tools.map((d) => /* @__PURE__ */ s.jsxs("span", { className: "chip font-mono", children: [
            "calls ",
            d
          ] }, d)),
          r.expected_contains.map((d) => /* @__PURE__ */ s.jsxs("span", { className: "chip", children: [
            "mentions “",
            d,
            "”"
          ] }, d))
        ] })
      ] }, r.name)) })
    ] })
  ] });
}
function L({ run: t }) {
  const l = Array.from(new Set(t.results.flatMap((a) => Object.keys(a.evaluator_scores))));
  return /* @__PURE__ */ s.jsxs(x, { children: [
    /* @__PURE__ */ s.jsx(p, { title: "Kết quả gần nhất", subtitle: `Started ${N(t.started_at)}` }),
    /* @__PURE__ */ s.jsxs("div", { className: "scrollbar-thin overflow-x-auto p-2", children: [
      !t.results.length && /* @__PURE__ */ s.jsx("p", { className: "p-6 text-center text-sm text-muted", children: t.status === "running" ? "Running…" : "No results." }),
      t.results.length > 0 && /* @__PURE__ */ s.jsxs("table", { className: "w-full min-w-[640px]", children: [
        /* @__PURE__ */ s.jsx("thead", { children: /* @__PURE__ */ s.jsxs("tr", { className: "border-b border-line", children: [
          /* @__PURE__ */ s.jsx("th", { className: "th", children: "Hồ sơ" }),
          /* @__PURE__ */ s.jsx("th", { className: "th", children: "Kết quả" }),
          l.map((a) => /* @__PURE__ */ s.jsx("th", { className: "th", children: a }, a)),
          /* @__PURE__ */ s.jsx("th", { className: "th", children: "Lý do" })
        ] }) }),
        /* @__PURE__ */ s.jsx("tbody", { children: t.results.map((a) => /* @__PURE__ */ s.jsxs("tr", { className: "border-b border-line/60 align-top last:border-0", children: [
          /* @__PURE__ */ s.jsx("td", { className: "td", children: a.case }),
          /* @__PURE__ */ s.jsx("td", { className: "td", children: a.passed ? /* @__PURE__ */ s.jsx(P, { className: "h-4 w-4 text-success" }) : /* @__PURE__ */ s.jsx(X, { className: "h-4 w-4 text-danger" }) }),
          l.map((c) => /* @__PURE__ */ s.jsx("td", { className: "td", children: a.evaluator_scores[c] !== void 0 ? m(a.evaluator_scores[c], 0, !0) : "—" }, c)),
          /* @__PURE__ */ s.jsx("td", { className: "td max-w-[360px] text-xs text-muted", children: a.reason })
        ] }, a.case)) })
      ] })
    ] })
  ] });
}
export {
  ss as default
};
