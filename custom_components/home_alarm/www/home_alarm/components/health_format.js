// Display formatting for System Health provider summaries and metrics.
// Providers report raw values (booleans, alarm states, byte counts); these helpers
// turn them into localized, human-readable text for the Overview and System tabs.
import { formatAlarmState } from "../utils.js?v=31";

const titleCase = (value) => String(value || "")
  .replace(/[_-]+/g, " ")
  .replace(/\b\w/g, (char) => char.toUpperCase());

// translate(key, vars, fallback) must return the fallback when the key is missing.
function yesNo(value, translate) {
  return translate(value ? "common.yes" : "common.no", {}, value ? "Yes" : "No");
}

function alarmState(value, t) {
  const state = String(value || "").trim().replace(/\s+/g, "_");
  const label = formatAlarmState(state, t);
  return label && label !== state ? label : titleCase(state);
}

export function formatBytes(value) {
  const bytes = Number(value) || 0;
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB", "TB"];
  let size = bytes / 1024;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size >= 10 ? Math.round(size) : size.toFixed(1)} ${units[unit]}`;
}

export function formatHealthArgs(args, translate, t) {
  const values = {};
  for (const [key, value] of Object.entries(args || {})) {
    if (typeof value === "boolean") values[key] = yesNo(value, translate);
    else if (key === "state") values[key] = alarmState(value, t);
    else if (key === "status") values[key] = translate(`sensors.guidedTest.status.${value}`, {}, titleCase(value));
    else values[key] = value;
  }
  return values;
}

export function formatHealthMetricValue(key, value, translate, t) {
  if (typeof value === "boolean") return yesNo(value, translate);
  if (value === null || value === undefined || value === "") return "—";
  if (key === "state") return alarmState(value, t);
  if (/_bytes$/.test(key)) return formatBytes(value);
  if (/_seconds$/.test(key)) return `${Number(value) < 10 ? Number(value).toFixed(1) : Math.round(Number(value))} s`;
  if (/_ms$/.test(key)) return `${Math.round(Number(value) || 0)} ms`;
  return value;
}
