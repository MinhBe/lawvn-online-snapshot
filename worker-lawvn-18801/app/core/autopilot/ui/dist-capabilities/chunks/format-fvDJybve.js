function a(e, t = 1) {
  if (e == null || Number.isNaN(e)) return "—";
  const r = Math.abs(e);
  return r >= 1e9 ? `${i((e / 1e9).toFixed(t))}B` : r >= 1e6 ? `${i((e / 1e6).toFixed(t + 1))}M` : r >= 1e3 ? `${i((e / 1e3).toFixed(t))}K` : Number.isInteger(e) ? String(e) : i(e.toFixed(t));
}
function i(e) {
  return e.includes(".") ? e.replace(/\.?0+$/, "") : e;
}
function f(e, t = 1, r = !1) {
  if (e == null || Number.isNaN(e)) return "—";
  const o = r ? e * 100 : e;
  return `${i(o.toFixed(t))}%`;
}
function c(e) {
  return e == null ? "—" : e < 0.01 && e > 0 ? "<$0.01" : `$${e >= 100 ? a(e) : e.toFixed(2)}`;
}
function s(e) {
  if (e == null) return "—";
  if (e < 1e3) return `${Math.round(e)}ms`;
  if (e < 6e4) return `${i((e / 1e3).toFixed(1))}s`;
  const t = Math.floor(e / 6e4), r = Math.round(e % 6e4 / 1e3);
  return `${t}m ${r}s`;
}
function d(e) {
  if (!e) return "never";
  const t = new Date(e).getTime();
  if (Number.isNaN(t)) return "—";
  const r = (Date.now() - t) / 1e3, o = r < 0, u = Math.abs(r);
  let n;
  if (u < 45) n = "just now";
  else if (u < 3600) n = `${Math.round(u / 60)}m`;
  else if (u < 86400) n = `${Math.round(u / 3600)}h`;
  else if (u < 86400 * 30) n = `${Math.round(u / 86400)}d`;
  else return new Date(e).toLocaleDateString();
  return n === "just now" ? n : o ? `in ${n}` : `${n} ago`;
}
function l(e) {
  if (!e) return "—";
  const t = new Date(e);
  return Number.isNaN(t.getTime()) ? "—" : t.toLocaleString(void 0, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
}
function $(e) {
  return e.replace(/[_-]+/g, " ").replace(/\b\w/g, (t) => t.toUpperCase());
}
export {
  f as a,
  c as b,
  l as c,
  s as d,
  a as f,
  d as r,
  $ as t
};
