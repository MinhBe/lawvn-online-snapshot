import { r as d, w as r, x as y, j as e, L as j } from "./capabilities-Bzo_5_2m.js";
import { P as f, T as b, e as g, f as A, g as N, C as w, c as C } from "./ui-D_vQq_6R.js";
import { A as S } from "./ActionCard-1wsgDraM.js";
import { A as T } from "./providers-Bt4mwjKY.js";
import { S as q } from "./shield-check-BTHIZumn.js";
import { C as E } from "./clipboard-check-Dbnvy_Rk.js";
const k = ["", "executed", "verified", "failed", "rejected", "rolled_back", "expired"];
function Y() {
  var n, c;
  const [s, u] = d.useState("queue"), [o, m] = d.useState(""), l = r({ status: "proposed" }), p = r({ status: "approved" }), h = r({ status: o || void 0 }), x = y(), i = T.find((t) => {
    var a;
    return t.id === ((a = x.data) == null ? void 0 : a.autonomy_level);
  }), v = s === "queue" ? l : s === "approved" ? p : h;
  return /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx(
      f,
      {
        title: "Approvals",
        subtitle: "Response actions proposed by the swarm. Two-tier: approve, then execute.",
        right: i && /* @__PURE__ */ e.jsxs(j, { to: "/policy", className: "btn-secondary", children: [
          /* @__PURE__ */ e.jsx(q, { className: "h-4 w-4 text-accent" }),
          " Autonomy: ",
          i.label,
          " (",
          i.tag,
          ")"
        ] })
      }
    ),
    /* @__PURE__ */ e.jsx("div", { className: "px-4 md:px-6", children: /* @__PURE__ */ e.jsx(
      b,
      {
        value: s,
        onChange: u,
        tabs: [
          { value: "queue", label: "Awaiting approval", count: (n = l.data) == null ? void 0 : n.total },
          { value: "approved", label: "Ready to execute", count: (c = p.data) == null ? void 0 : c.total },
          { value: "history", label: "History" }
        ]
      }
    ) }),
    /* @__PURE__ */ e.jsxs(g, { children: [
      s === "history" && /* @__PURE__ */ e.jsx("div", { className: "flex justify-end", children: /* @__PURE__ */ e.jsx(A, { className: "w-48", value: o, onChange: m, options: k.map((t) => ({ value: t, label: t ? t.replace("_", " ") : "All outcomes" })) }) }),
      /* @__PURE__ */ e.jsx(
        N,
        {
          q: v,
          isEmpty: (t) => !t.items.filter((a) => s !== "history" || !["proposed", "approved"].includes(a.status) || !!o).length,
          empty: /* @__PURE__ */ e.jsx(w, { children: /* @__PURE__ */ e.jsx(
            C,
            {
              icon: /* @__PURE__ */ e.jsx(E, { className: "h-5 w-5" }),
              title: s === "queue" ? "Nothing awaiting approval" : s === "approved" ? "Nothing waiting to execute" : "No history yet",
              body: s === "queue" ? "When the response planner proposes an action, it lands here for Tier 1 approval." : void 0
            }
          ) }),
          children: (t) => /* @__PURE__ */ e.jsx("div", { className: "space-y-3", children: t.items.filter((a) => s !== "history" || !!o || !["proposed", "approved"].includes(a.status)).map((a) => /* @__PURE__ */ e.jsx(S, { a }, a.id)) })
        }
      )
    ] })
  ] });
}
export {
  Y as default
};
