import { c as g, i as R, y as $, k as P, r as f, j as e, L as A, C as E, a as L, l as T } from "./capabilities-Bzo_5_2m.js";
import { r as i, a as D } from "./format-fvDJybve.js";
import { B as b, r as M, j as S, J as j, o as d } from "./ui-D_vQq_6R.js";
import { Z as z } from "./zap-5x4hQPl8.js";
import { T as B } from "./timer-C12fH_f1.js";
import { C as F } from "./check-ClcAieMQ.js";
import { P as q } from "./play-CQfLtCF3.js";
import { R as O } from "./rotate-ccw-CQbAZgHH.js";
import { C as V } from "./circle-x-bdr8R4Fd.js";
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v = {
  name: "ban",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M4.929 4.929 19.07 19.071", key: "196cmz" }]
  ]
};
v.node;
const I = g(v);
/**
 * @license lucide-react v1.47.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y = {
  name: "circle-question-mark",
  size: 24,
  node: [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
    ["path", { d: "M12 17h.01", key: "p32p05" }]
  ],
  aliases: ["help-circle", "circle-help"]
};
y.node;
const J = g(y);
function ee({ a: s, compact: m }) {
  const { can: x } = R(), o = $(), u = P(), [c, a] = f.useState(null), [p, N] = f.useState(!1), l = (t, h) => {
    const _ = t === "reject" ? { reason: h } : t === "approve" ? { note: h || void 0 } : void 0;
    o.mutate(
      { id: s.id, op: t, body: _ },
      {
        onSuccess: (r) => {
          u.success(`Action ${t === "execute" ? "executed" : t === "rollback" ? "rolled back" : t + "d"}`, `${r.label} → ${r.target} is now ${r.status.replace("_", " ")}`), a(null);
        },
        onError: (r) => {
          u.error(`Couldn't ${t} action`, T(r)), a(null);
        }
      }
    );
  }, k = s.status === "proposed" && x("actions:approve"), C = s.status === "approved" && x("actions:execute"), w = ["executed", "verified"].includes(s.status) && x("actions:execute"), n = s.verification;
  return /* @__PURE__ */ e.jsxs("div", { className: L("rounded-xl border border-line bg-card2/40 p-4", s.status === "proposed" && "border-accent/30"), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "min-w-0", children: [
        /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
          /* @__PURE__ */ e.jsx("span", { className: "text-[15px]", children: s.label }),
          /* @__PURE__ */ e.jsx("span", { className: "rounded-md border border-line bg-deep px-1.5 py-0.5 font-mono text-xs", children: s.target }),
          /* @__PURE__ */ e.jsxs(b, { tone: M[s.risk] ?? "neutral", children: [
            s.risk,
            " risk"
          ] }),
          /* @__PURE__ */ e.jsx(S, { value: s.status }),
          s.auto_approved && /* @__PURE__ */ e.jsxs(b, { tone: "info", children: [
            /* @__PURE__ */ e.jsx(z, { className: "h-3 w-3" }),
            " auto"
          ] })
        ] }),
        /* @__PURE__ */ e.jsxs("div", { className: "mt-1 text-xs text-muted", children: [
          !m && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
            /* @__PURE__ */ e.jsx(A, { to: `/cases/${s.case_id}`, className: "text-accent hover:underline", children: s.case_number }),
            " ",
            "·",
            " "
          ] }),
          "proposed by ",
          /* @__PURE__ */ e.jsx("span", { className: "text-fg/80", children: s.proposed_by }),
          " · ",
          i(s.created_at),
          " · confidence ",
          D(s.confidence, 0, !0),
          " · ",
          s.autonomy,
          s.status === "proposed" && s.expires_at && /* @__PURE__ */ e.jsxs("span", { className: "ml-1 inline-flex items-center gap-1 text-warn", children: [
            /* @__PURE__ */ e.jsx(B, { className: "h-3 w-3" }),
            " expires ",
            i(s.expires_at)
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "flex flex-wrap gap-2", children: [
        k && /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          /* @__PURE__ */ e.jsxs("button", { className: "btn-secondary btn-sm", onClick: () => a("reject"), children: [
            /* @__PURE__ */ e.jsx(I, { className: "h-3.5 w-3.5" }),
            " Từ chối"
          ] }),
          /* @__PURE__ */ e.jsxs("button", { className: "btn-success btn-sm", onClick: () => a("approve"), children: [
            /* @__PURE__ */ e.jsx(F, { className: "h-3.5 w-3.5" }),
            " Chờ phê duyệt"
          ] })
        ] }),
        C && /* @__PURE__ */ e.jsxs("button", { className: "btn-primary btn-sm", onClick: () => a("execute"), children: [
          /* @__PURE__ */ e.jsx(q, { className: "h-3.5 w-3.5" }),
          " Execute"
        ] }),
        w && /* @__PURE__ */ e.jsxs("button", { className: "btn-secondary btn-sm", onClick: () => a("rollback"), children: [
          /* @__PURE__ */ e.jsx(O, { className: "h-3.5 w-3.5" }),
          " Roll back"
        ] })
      ] })
    ] }),
    s.rationale && /* @__PURE__ */ e.jsx("p", { className: "mt-3 text-sm leading-relaxed text-fg/85", children: s.rationale }),
    (s.approved_by || s.executed_at || n) && /* @__PURE__ */ e.jsxs("div", { className: "mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted", children: [
      s.approved_by && /* @__PURE__ */ e.jsxs("span", { children: [
        "Approved by ",
        s.approved_by.name,
        " ",
        i(s.approved_at)
      ] }),
      s.executed_at && /* @__PURE__ */ e.jsxs("span", { children: [
        "Executed ",
        i(s.executed_at),
        s.executed_by ? ` by ${typeof s.executed_by == "string" ? s.executed_by : s.executed_by.name}` : ""
      ] }),
      n && /* @__PURE__ */ e.jsxs("span", { className: "inline-flex items-center gap-1", children: [
        n.verified === !0 && /* @__PURE__ */ e.jsx(E, { className: "h-3.5 w-3.5 text-success" }),
        n.verified === !1 && /* @__PURE__ */ e.jsx(V, { className: "h-3.5 w-3.5 text-danger" }),
        n.verified === null && /* @__PURE__ */ e.jsx(J, { className: "h-3.5 w-3.5 text-warn" }),
        n.verified === !0 ? "Verified on host" : n.verified === !1 ? "Verification failed" : "Unverified",
        n.note && /* @__PURE__ */ e.jsxs("span", { className: "text-subtle", children: [
          "· ",
          n.note
        ] })
      ] })
    ] }),
    !m && (Object.keys(s.params ?? {}).length > 0 || Object.keys(s.result ?? {}).length > 0) && /* @__PURE__ */ e.jsxs("div", { className: "mt-3", children: [
      /* @__PURE__ */ e.jsxs("button", { className: "text-xs text-muted hover:text-fg", onClick: () => N(!p), children: [
        p ? "Hide" : "Show",
        " parameters & result"
      ] }),
      p && /* @__PURE__ */ e.jsxs("div", { className: "mt-2 grid gap-2 md:grid-cols-2", children: [
        /* @__PURE__ */ e.jsx(j, { value: s.params }),
        /* @__PURE__ */ e.jsx(j, { value: s.result })
      ] })
    ] }),
    /* @__PURE__ */ e.jsx(
      d,
      {
        open: c === "approve",
        onClose: () => a(null),
        onConfirm: (t) => l("approve", t),
        loading: o.isPending,
        title: `Approve ${s.label}?`,
        tone: "success",
        confirmLabel: "Approve",
        requireReason: void 0,
        body: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          "Tier 1 approval for ",
          /* @__PURE__ */ e.jsx("span", { className: "font-mono text-fg", children: s.target }),
          ". Depending on the autonomy policy the platform may execute it right away."
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(
      d,
      {
        open: c === "reject",
        onClose: () => a(null),
        onConfirm: (t) => l("reject", t),
        loading: o.isPending,
        title: `Reject ${s.label}?`,
        tone: "danger",
        confirmLabel: "Reject",
        requireReason: "Reason (recorded in the audit log and fed back to the agent)"
      }
    ),
    /* @__PURE__ */ e.jsx(
      d,
      {
        open: c === "execute",
        onClose: () => a(null),
        onConfirm: (t) => l("execute", t),
        loading: o.isPending,
        title: `Execute ${s.label}?`,
        confirmLabel: "Execute now",
        body: /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
          "Phiên chạy ",
          /* @__PURE__ */ e.jsx("span", { className: "font-mono text-fg", children: s.type }),
          " against ",
          /* @__PURE__ */ e.jsx("span", { className: "font-mono text-fg", children: s.target }),
          " through the Wazuh MCP server, then runs the verification check."
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx(
      d,
      {
        open: c === "rollback",
        onClose: () => a(null),
        onConfirm: (t) => l("rollback", t),
        loading: o.isPending,
        title: `Roll back ${s.label}?`,
        tone: "danger",
        confirmLabel: "Roll back",
        body: "Runs the rollback tool for this action (e.g. unblock the IP, unisolate the host)."
      }
    )
  ] });
}
export {
  ee as A
};
