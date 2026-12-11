import { x as y, _, $ as f, i as C, k as w, r as g, j as e, l as S } from "./capabilities-Bzo_5_2m.js";
import { m as k, E as P, P as A, l as T, e as E, C as o, a as M, B as R, r as I, f as L, s as x, F as d, u } from "./ui-D_vQq_6R.js";
import { A as D } from "./Setup-Da17E6uV.js";
import { S as F } from "./save-DgtbZZBo.js";
import { S as q } from "./shield-alert-DnWMijHc.js";
function O() {
  const r = y(), j = _(), m = f(), { can: b } = C(), p = w(), n = b("policy:write"), [t, l] = g.useState(null);
  if (g.useEffect(() => {
    r.data && l(structuredClone(r.data));
  }, [r.data]), r.isLoading || !t && !r.error) return /* @__PURE__ */ e.jsx(k, { rows: 10 });
  if (r.error || !t) return /* @__PURE__ */ e.jsx(P, { error: r.error, onRetry: () => r.refetch() });
  const N = JSON.stringify(t) !== JSON.stringify(r.data), v = new Map((j.data ?? []).map((s) => [s.type, s])), h = (s, i) => l({ ...t, action_rules: t.action_rules.map((a, c) => c === s ? { ...a, ...i } : a) });
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      A,
      {
        title: "Chính sách tự chủ",
        subtitle: "Giới hạn tự chủ theo từng hành động và đối tượng",
        right: n && /* @__PURE__ */ e.jsxs("button", { className: "btn-primary", disabled: !N || m.isPending, onClick: () => m.mutate(t, { onSuccess: () => p.success("Policy saved"), onError: (s) => p.error("Save failed", S(s)) }), children: [
          m.isPending ? /* @__PURE__ */ e.jsx(T, { className: "text-black" }) : /* @__PURE__ */ e.jsx(F, { className: "h-4 w-4" }),
          " Lưu chính sách"
        ] })
      }
    ),
    /* @__PURE__ */ e.jsxs(E, { children: [
      /* @__PURE__ */ e.jsxs(o, { className: "p-5", children: [
        /* @__PURE__ */ e.jsx("h3", { className: "mb-1 text-[15px]", children: "Mức tự chủ của nền tảng" }),
        /* @__PURE__ */ e.jsx("p", { className: "mb-4 text-sm text-muted", children: "Agent chỉ đề xuất; chính sách xác định người phê duyệt và tác nhân thực thi." }),
        /* @__PURE__ */ e.jsx(D, { value: t.autonomy_level, onChange: (s) => l({ ...t, autonomy_level: s }), disabled: !n })
      ] }),
      /* @__PURE__ */ e.jsxs(o, { children: [
        /* @__PURE__ */ e.jsx(M, { title: "Quy tắc theo hành động", subtitle: "Thiết lập mức kiểm soát riêng cho từng hành động" }),
        /* @__PURE__ */ e.jsx("div", { className: "scrollbar-thin overflow-x-auto p-2", children: /* @__PURE__ */ e.jsxs("table", { className: "w-full min-w-[860px]", children: [
          /* @__PURE__ */ e.jsx("thead", { children: /* @__PURE__ */ e.jsxs("tr", { className: "border-b border-line", children: [
            /* @__PURE__ */ e.jsx("th", { className: "th", children: "Hành động" }),
            /* @__PURE__ */ e.jsx("th", { className: "th", children: "Rủi ro" }),
            /* @__PURE__ */ e.jsx("th", { className: "th", children: "Mức tự chủ" }),
            /* @__PURE__ */ e.jsx("th", { className: "th w-[220px]", children: "Độ tin cậy tối thiểu" }),
            /* @__PURE__ */ e.jsx("th", { className: "th", children: "Tối đa mỗi giờ" }),
            /* @__PURE__ */ e.jsx("th", { className: "th", children: "Đang bật" })
          ] }) }),
          /* @__PURE__ */ e.jsx("tbody", { children: t.action_rules.map((s, i) => {
            const a = v.get(s.type);
            return /* @__PURE__ */ e.jsxs("tr", { className: "border-b border-line/60 last:border-0", children: [
              /* @__PURE__ */ e.jsxs("td", { className: "td", children: [
                /* @__PURE__ */ e.jsx("div", { children: (a == null ? void 0 : a.label) ?? s.type }),
                /* @__PURE__ */ e.jsxs("div", { className: "text-[11px] text-subtle", children: [
                  /* @__PURE__ */ e.jsx("span", { className: "font-mono", children: (a == null ? void 0 : a.mcp_tool) ?? s.type }),
                  (a == null ? void 0 : a.d3fend) && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
                    " · D3FEND ",
                    a.d3fend
                  ] }),
                  a && !a.reversible && /* @__PURE__ */ e.jsx("span", { className: "text-warn", children: " · irreversible" })
                ] })
              ] }),
              /* @__PURE__ */ e.jsx("td", { className: "td", children: a ? /* @__PURE__ */ e.jsx(R, { tone: I[a.risk] ?? "neutral", children: a.risk }) : "—" }),
              /* @__PURE__ */ e.jsx("td", { className: "td", children: /* @__PURE__ */ e.jsx(
                L,
                {
                  className: "w-40",
                  value: s.autonomy,
                  disabled: !n,
                  onChange: (c) => h(i, { autonomy: c }),
                  options: [
                    { value: "inherit", label: "Inherit platform" },
                    { value: "manual", label: "Manual (L1)" },
                    { value: "supervised", label: "Supervised (L2)" },
                    { value: "autonomous", label: "Autonomous (L3)" }
                  ]
                }
              ) }),
              /* @__PURE__ */ e.jsx("td", { className: "td", children: /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ e.jsx("input", { type: "range", min: 0.5, max: 1, step: 0.01, value: s.min_confidence, disabled: !n, onChange: (c) => h(i, { min_confidence: Number(c.target.value) }), className: "w-32 accent-[rgb(var(--accent))]" }),
                /* @__PURE__ */ e.jsxs("span", { className: "w-10 text-sm", children: [
                  Math.round(s.min_confidence * 100),
                  "%"
                ] })
              ] }) }),
              /* @__PURE__ */ e.jsx("td", { className: "td", children: /* @__PURE__ */ e.jsx("input", { className: "input w-20", type: "number", min: 0, value: s.max_per_hour, disabled: !n, onChange: (c) => h(i, { max_per_hour: Number(c.target.value) }) }) }),
              /* @__PURE__ */ e.jsx("td", { className: "td", children: /* @__PURE__ */ e.jsx(x, { checked: s.enabled, disabled: !n, onChange: (c) => h(i, { enabled: c }) }) })
            ] }, s.type);
          }) })
        ] }) })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "grid gap-4 xl:grid-cols-2", children: [
        /* @__PURE__ */ e.jsxs(o, { className: "space-y-4 p-5", children: [
          /* @__PURE__ */ e.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ e.jsx(q, { className: "h-4 w-4 text-accent" }),
            /* @__PURE__ */ e.jsx("h3", { className: "text-[15px]", children: "Đối tượng được bảo vệ" })
          ] }),
          /* @__PURE__ */ e.jsx("p", { className: "text-sm text-muted", children: "Không tự động thực thi với đối tượng này; luôn cần con người." }),
          /* @__PURE__ */ e.jsx(d, { label: "Địa chỉ IP / CIDR", children: /* @__PURE__ */ e.jsx(u, { value: t.protected_targets.ips, disabled: !n, onChange: (s) => l({ ...t, protected_targets: { ...t.protected_targets, ips: s } }), placeholder: "10.0.0.1, 10.10.0.0/16" }) }),
          /* @__PURE__ */ e.jsx(d, { label: "Tên máy chủ", children: /* @__PURE__ */ e.jsx(u, { value: t.protected_targets.hosts, disabled: !n, onChange: (s) => l({ ...t, protected_targets: { ...t.protected_targets, hosts: s } }), placeholder: "dc01, wazuh-manager" }) }),
          /* @__PURE__ */ e.jsx(d, { label: "Người dùng", children: /* @__PURE__ */ e.jsx(u, { value: t.protected_targets.users, disabled: !n, onChange: (s) => l({ ...t, protected_targets: { ...t.protected_targets, users: s } }), placeholder: "root, Administrator" }) }),
          /* @__PURE__ */ e.jsx(d, { label: "ID Agent Wazuh", children: /* @__PURE__ */ e.jsx(u, { value: t.protected_targets.agent_ids, disabled: !n, onChange: (s) => l({ ...t, protected_targets: { ...t.protected_targets, agent_ids: s } }), placeholder: "000" }) })
        ] }),
        /* @__PURE__ */ e.jsxs(o, { className: "space-y-5 p-5", children: [
          /* @__PURE__ */ e.jsx("h3", { className: "text-[15px]", children: "Kiểm soát phê duyệt" }),
          /* @__PURE__ */ e.jsx(d, { label: "Thời hạn phê duyệt (phút)", hint: "Đề xuất hết hạn nếu không được phê duyệt đúng hạn.", children: /* @__PURE__ */ e.jsx("input", { className: "input w-32", type: "number", min: 5, value: t.approval_expiry_minutes, disabled: !n, onChange: (s) => l({ ...t, approval_expiry_minutes: Number(s.target.value) }) }) }),
          /* @__PURE__ */ e.jsx(x, { checked: t.require_two_person, disabled: !n, onChange: (s) => l({ ...t, require_two_person: s }), label: "Quy tắc hai người: người phê duyệt không đồng thời thực thi" }),
          /* @__PURE__ */ e.jsx(x, { checked: t.business_hours_only, disabled: !n, onChange: (s) => l({ ...t, business_hours_only: s }), label: "Chỉ tự chủ trong giờ làm việc" })
        ] })
      ] })
    ] })
  ] });
}
export {
  O as default
};
