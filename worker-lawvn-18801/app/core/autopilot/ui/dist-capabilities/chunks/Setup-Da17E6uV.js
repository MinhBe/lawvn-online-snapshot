import { j as s, a, C as d } from "./capabilities-Bzo_5_2m.js";
import { A as l } from "./providers-Bt4mwjKY.js";
import { C as c } from "./circle-x-bdr8R4Fd.js";
function m({ r: e }) {
  return /* @__PURE__ */ s.jsxs("div", { className: a("rounded-lg border p-3 text-sm", e.ok ? "border-success/30 bg-success/5" : "border-danger/30 bg-danger/5"), children: [
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
      e.ok ? /* @__PURE__ */ s.jsx(d, { className: "h-4 w-4 text-success" }) : /* @__PURE__ */ s.jsx(c, { className: "h-4 w-4 text-danger" }),
      e.ok ? `Connected in ${e.latency_ms}ms` : "Connection failed",
      e.version && /* @__PURE__ */ s.jsx("span", { className: "chip", children: e.version })
    ] }),
    e.ok ? /* @__PURE__ */ s.jsxs("div", { className: "mt-2 grid grid-cols-2 gap-2 text-xs text-muted sm:grid-cols-4", children: [
      /* @__PURE__ */ s.jsxs("span", { children: [
        e.tools_total,
        " tools"
      ] }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        e.tools_read,
        " read"
      ] }),
      /* @__PURE__ */ s.jsxs("span", { children: [
        e.tools_write,
        " write"
      ] }),
      /* @__PURE__ */ s.jsx("span", { className: e.write_scope ? "text-success" : "text-warn", children: e.write_scope ? "wazuh:write granted" : "read-only key" })
    ] }) : /* @__PURE__ */ s.jsx("div", { className: "mt-1 break-words text-xs text-muted", children: e.error }),
    e.ok && !e.write_scope && /* @__PURE__ */ s.jsx("div", { className: "mt-2 text-xs text-warn", children: "Response actions can't execute with a read-only key. Agents can still triage and propose actions." })
  ] });
}
function p({ r: e }) {
  return /* @__PURE__ */ s.jsxs("div", { className: a("rounded-lg border p-3 text-sm", e.ok ? "border-success/30 bg-success/5" : "border-danger/30 bg-danger/5"), children: [
    /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
      e.ok ? /* @__PURE__ */ s.jsx(d, { className: "h-4 w-4 text-success" }) : /* @__PURE__ */ s.jsx(c, { className: "h-4 w-4 text-danger" }),
      e.ok ? `${e.provider} · ${e.model_id} responded in ${e.latency_ms}ms` : "Model test failed"
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "mt-1 break-words text-xs text-muted", children: e.ok ? `“${e.sample}”` : e.error })
  ] });
}
function g({ value: e, onChange: n, disabled: r }) {
  return /* @__PURE__ */ s.jsx("div", { className: "grid gap-2 sm:grid-cols-2", children: l.map((t) => /* @__PURE__ */ s.jsxs(
    "button",
    {
      disabled: r,
      onClick: () => n(t.id),
      className: a(
        "rounded-xl border p-4 text-left transition disabled:cursor-not-allowed",
        e === t.id ? "border-accent/60 bg-accent/5 ring-1 ring-accent/30" : "border-line bg-card2/40 hover:border-subtle/60"
      ),
      children: [
        /* @__PURE__ */ s.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ s.jsx("span", { className: a("rounded-md px-1.5 py-0.5 text-[10px] font-semibold", e === t.id ? "bg-accent text-black" : "bg-line text-muted"), children: t.tag }),
          /* @__PURE__ */ s.jsx("span", { className: "text-sm", children: t.label }),
          t.id === "recommend" && /* @__PURE__ */ s.jsx("span", { className: "chip ml-auto", children: "default" })
        ] }),
        /* @__PURE__ */ s.jsx("p", { className: "mt-1.5 text-xs leading-relaxed text-muted", children: t.desc })
      ]
    },
    t.id
  )) });
}
export {
  g as A,
  p as M,
  m as W
};
