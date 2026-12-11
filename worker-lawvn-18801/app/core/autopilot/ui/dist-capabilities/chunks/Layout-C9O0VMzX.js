import "./capabilities-Bzo_5_2m.js";
function s(n, e) {
  const t = (r) => typeof e[r] == "string" || typeof e[r] == "number" ? String(e[r]) : "";
  switch (n) {
    case "case.created":
      return `New incident ${t("number")} ${t("title")}`.trim();
    case "case.updated":
      return `Incident ${t("number") || t("id")} updated${t("status") ? ` → ${t("status")}` : ""}`;
    case "action.created":
      return `Action proposed: ${t("label") || t("type")} ${t("target")}`.trim();
    case "action.updated":
      return `Action ${t("label") || t("type")} ${t("status")}`.trim();
    case "run.started":
      return `Run started: ${t("workflow_name") || t("workflow_id") || t("agent_id")}`;
    case "run.finished":
      return `Run ${t("status") || "finished"}: ${t("workflow_name") || t("workflow_id") || t("run_id")}`;
    case "run.step":
      return `${t("agent_id") || "agent"} · ${t("kind") || "step"} ${t("name")}`.trim();
    case "alert.ingested":
      return `Alert: ${t("rule_description") || t("count") + " ingested"}`;
    case "agent.status":
      return `${t("agent_id")} is ${t("status")}`;
    default:
      return n;
  }
}
export {
  s as d
};
