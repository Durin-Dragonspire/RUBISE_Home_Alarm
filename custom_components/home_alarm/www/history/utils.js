// ─────────────────────────────────────────────────────────────────────────────
// utils.js — Shared helpers for the native Alarm History panel
// No side-effects; pure data, formatters, and the Lit accessor.
// ─────────────────────────────────────────────────────────────────────────────

import {
  formatDateTime as formatSharedDateTime,
  formatLocalDate as formatSharedLocalDate,
  formatTime as formatSharedTime,
} from "../home_alarm/utils.js?v=34";

// ── Lit accessor ─────────────────────────────────────────────────────────────
// panel.js back-fills window.LitElement / html / css before importing us.
export function getLit() {
  return {
    LitElement: window.LitElement,
    html:       window.html,
    css:        window.css,
  };
}

// ── Date / time formatters ────────────────────────────────────────────────────

const DEFAULT_INTL_LOCALE = "en";

/**
 * Browser Intl APIs only accept real BCP-47 language tags. Home Alarm also
 * supports app-only language/style ids such as "x-pirate", so normalize those
 * to a safe locale before formatting dates.
 */
export function safeIntlLocale(language) {
  const raw = String(language || "").trim();
  if (!raw || raw.startsWith("x-")) return DEFAULT_INTL_LOCALE;
  try {
    return Intl.DateTimeFormat.supportedLocalesOf([raw]).length ? raw : DEFAULT_INTL_LOCALE;
  } catch (_err) {
    return DEFAULT_INTL_LOCALE;
  }
}

export function formatLocalizedDatePart(date, language, options) {
  const locale = safeIntlLocale(language);
  try {
    return date.toLocaleDateString(locale, options);
  } catch (_err) {
    return date.toLocaleDateString(DEFAULT_INTL_LOCALE, options);
  }
}

/** "2026-04-17" from any ISO string */
export function formatDate(isoStr, options = {}) {
  const dateOnly = String(isoStr || "").match(/^(\d{4}-\d{2}-\d{2})(?:T00:00(?::00(?:\.000)?)?)?$/);
  if (dateOnly) return dateOnly[1];
  return formatSharedLocalDate(isoStr, {
    language: options.language,
    locale: options.locale,
    timeZone: options.timeZone,
    isoLike: true,
    fallback: "",
  });
}

/** Enter and Space on a clickable row; keys pressed on a button inside it stay the button's. */
export function rowKey(event, action) {
  if (event.target !== event.currentTarget || (event.key !== "Enter" && event.key !== " ")) return;
  event.preventDefault();
  action();
}

/** "14:35:07" from any ISO string (local time) */
export function formatTime(isoStr, options = {}) {
  return formatSharedTime(isoStr, {
    language: options.language,
    locale: options.locale,
    clockFormat: options.clockFormat,
    timeZone: options.timeZone,
    includeSeconds: options.includeSeconds !== false,
    fallback: "",
  });
}

/**
 * "2026-04-17 · Today" for today, "2026-04-17" otherwise.
 * Primary label is always the real date.
 */
export function formatDateLabel(isoStr, t = null, options = {}) {
  if (!isoStr) return "";
  const tt = t || ((key) => key);
  const dateStr = formatDate(isoStr, options);
  const todayStr = formatDate(new Date(), options);
  if (dateStr && dateStr === todayStr) {
    return dateStr + " · " + tt("history.date.today");
  }
  return dateStr;
}

export function formatDateTime(isoStr, options = {}) {
  return formatSharedDateTime(isoStr, {
    language: options.language,
    locale: options.locale,
    clockFormat: options.clockFormat,
    timeZone: options.timeZone,
    fallback: "",
  });
}

/** "+M:SS" from a total seconds value */
export function formatDuration(secs) {
  if (!secs && secs !== 0) return "+0:00";
  const s = Math.floor(secs);
  const m = Math.floor(s / 60);
  return `+${m}:${String(s % 60).padStart(2, "0")}`;
}

/** "2.3 days" or "< 1 day" from avg_days float */
export function formatAvgDays(avgDays, t = null) {
  const tt = t || ((key) => key);
  if (!avgDays && avgDays !== 0) return "—";
  if (avgDays < 1) return tt("history.heatmap.lessThanOneDay");
  return tt("history.heatmap.avgDays", { count: avgDays.toFixed(1) });
}

// ── Display labels ───────────────────────────────────────────────────────────

const DEFAULT_TRANSLATOR = (key) => key;

const MODE_KEYS = new Set([
  "disarmed",
  "armed_home",
  "armed_away",
  "armed_night",
  "armed_vacation",
  "armed_custom_bypass",
  "triggered",
  "pending",
  "arming",
]);

const CONTEXT_KEYS = new Set(["instant", "triggered"]);

const SENSOR_TYPE_KEYS = new Set([
  "door", "contact", "window", "pir", "motion", "rf", "remote",
  "vibration", "smoke", "co", "water", "unknown",
]);

const USER_ACTION_KEYS = new Set([
  "arm_home",
  "arm_away",
  "arm_night",
  "arm_vacation",
  "arm_custom_bypass",
  "disarm",
  "set_pin",
  "set_delays",
  "failed_pin",
  "locked_out",
  "locked",
  "command_pin_cancelled",
  "history_purge_recoverable",
  "history_cleanup",
  "history_restore",
  "history_recovery_deleted",
  "history_settings_update",
]);

const RESULT_KEYS = new Set(["success", "failure", "blocked", "warn", "cancelled"]);

const TIMELINE_TYPE_KEYS = new Set(["trigger", "trigger_event", "sensor", "user", "system"]);

function translator(t) {
  return t || DEFAULT_TRANSLATOR;
}

export function humanizeToken(value, t = null) {
  const tt = translator(t);
  const raw = String(value || "").trim();
  if (!raw) return tt("history.common.unknown");
  return raw
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .replace(/\b\w/g, match => match.toUpperCase());
}

export function formatModeLabel(mode, t = null) {
  const tt = translator(t);
  const raw = String(mode || "").trim();
  if (!raw) return tt("history.common.unknownMode");
  if (MODE_KEYS.has(raw)) return tt(`history.modes.${raw}`);
  return raw;
}

export function formatContextLabel(context, t = null) {
  const tt = translator(t);
  const raw = String(context || "").trim();
  if (!raw) return "—";
  if (CONTEXT_KEYS.has(raw)) return tt(`history.contexts.${raw}`);
  return raw;
}

export function formatSensorTypeLabel(type, t = null) {
  const tt = translator(t);
  const raw = String(type || "").trim();
  if (!raw) return "—";
  if (SENSOR_TYPE_KEYS.has(raw)) return tt(`sensorTypes.${raw}`);
  return raw;
}

export function formatSensorEventLabel(event, t = null) {
  const tt = translator(t);
  const raw = String(event || "").trim();
  if (!raw) return "—";
  if (SENSOR_TYPE_KEYS.has(raw)) return tt(`sensorTypes.${raw}`);
  return raw;
}

export function formatUserActionLabel(action, t = null) {
  const tt = translator(t);
  const raw = String(action || "").trim();
  if (!raw) return tt("history.common.unknownAction");
  const key = `history.actions.${raw}`;
  if (USER_ACTION_KEYS.has(raw) || (typeof tt.has === "function" && tt.has(key))) return tt(key);
  return /^[a-z0-9]+(_[a-z0-9]+)*$/.test(raw) ? humanizeToken(raw, t) : raw;
}

const SENSOR_STATE_KEYS = new Set(["open", "closed", "detected", "clear", "motion"]);

export function formatSensorStateLabel(state, t = null) {
  const raw = String(state || "").trim();
  return SENSOR_STATE_KEYS.has(raw) ? translator(t)(`card.sensorStates.${raw}`) : raw;
}

/** What a timeline row is called, in the panel's language. The server's own
 * title is English and carries stored codes such as "armed_home". */
export function timelineTitle(item, t = null) {
  const tt = translator(t);
  const d = item?.data ?? {};
  if (item?.type === "trigger" && d.initial_sensor) return d.initial_sensor;
  if (item?.type === "sensor") {
    const name = d.sensor_name || d.sensor_id;
    if (name) return d.state ? `${name} → ${formatSensorStateLabel(d.state, t)}` : `${name} (${formatSensorTypeLabel(d.event, t)})`;
  }
  if (item?.type === "user" && d.action) {
    const who = d.user_name || d.ha_user_name || tt("credentialManager.labels.unknownUser");
    return `${who} — ${formatUserActionLabel(d.action, t)}`;
  }
  return item?.title ?? "";
}

export function formatResultLabel(result, t = null) {
  const tt = translator(t);
  const raw = String(result || "").trim();
  if (!raw) return "—";
  if (RESULT_KEYS.has(raw)) return tt(`history.results.${raw}`);
  return raw;
}

export function formatTimelineTypeLabel(type, t = null) {
  const tt = translator(t);
  const raw = String(type || "").trim();
  if (!raw) return tt("history.common.unknown");
  if (TIMELINE_TYPE_KEYS.has(raw)) return tt(`history.timeline.types.${raw}`);
  return humanizeToken(raw, t);
}

export function countLabel(count, singularKey, pluralKey, t = null) {
  const tt = translator(t);
  return tt(Number(count) === 1 ? singularKey : pluralKey, { count });
}

// ── Grouping helpers ──────────────────────────────────────────────────────────

/**
 * Group an array of items by local date string ("YYYY-MM-DD").
 * Returns a Map<dateStr, item[]> ordered newest-first.
 */
export function groupByLocalDate(items, tsKey = "ts", options = {}) {
  const map = new Map();
  for (const item of items) {
    const key = formatDate(item[tsKey], options);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(item);
  }
  // Sort keys newest-first
  return new Map([...map.entries()].sort((a, b) => b[0].localeCompare(a[0])));
}

// ── Icon / color maps ─────────────────────────────────────────────────────────

export const TYPE_COLORS = {
  trigger:       "#ef4444",
  trigger_event: "#f97316",
  sensor:        "#3b82f6",
  user:          "#10b981",
};

export const TYPE_ICONS = {
  trigger:       "🔴",
  trigger_event: "🟠",
  sensor:        "🔵",
  user:          "🟢",
};

export const ACTION_ICONS = {
  arm_home:          "🏠",
  arm_away:          "🚗",
  arm_night:         "🌙",
  arm_vacation:      "✈️",
  arm_custom_bypass: "🔓",
  disarm:            "✅",
  set_pin:           "🔑",
  set_delays:        "⏱️",
  failed_pin:        "❌",
  locked:            "🔒",
  history_purge_recoverable: "♻",
  history_cleanup:   "🧹",
  history_restore:   "↩",
  history_recovery_deleted: "✕",
  history_settings_update: "⚙",
};

// ── CSV export ────────────────────────────────────────────────────────────────

export const INTERNAL_HISTORY_DIAGNOSTIC_ACTIONS = new Set([
  "location_aware_location_refresh_requested",
  "location_aware_location_refresh_no_timely_response",
  "location_aware_location_refresh_completed",
]);

export function isInternalHistoryDiagnostic(entryOrAction) {
  const action = typeof entryOrAction === "string" ? entryOrAction : entryOrAction?.action;
  return INTERNAL_HISTORY_DIAGNOSTIC_ACTIONS.has(action);
}

/**
 * Trigger a browser CSV download.
 * @param {string}   filename  e.g. "alarm_timeline.csv"
 * @param {string[]} headers   column names
 * @param {any[][]}  rows      2D array of values
 */
export function exportCSV(filename, headers, rows) {
  const esc  = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = [
    headers.map(esc).join(","),
    ...rows.map(r => r.map(esc).join(",")),
  ];
  const blob = new Blob([lines.join("\n")], { type: "text/csv" });
  const url  = URL.createObjectURL(blob);
  const a    = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ── Per-view CSV builders ─────────────────────────────────────────────────────

export function exportTimelineCSV(timelineData, t = null) {
  const tt = translator(t);
  exportCSV("alarm_timeline.csv",
    [tt("history.csv.ts"), tt("history.csv.type"), tt("history.csv.title")],
    timelineData
      .filter(i => !isInternalHistoryDiagnostic(i?.data))
      .map(i => [i.ts, i.type, i.title])
  );
}

export function exportAlarmsCSV(triggersData, t = null) {
  const tt = translator(t);
  const rows = [];
  for (const t of triggersData) {
    if (!t.events || t.events.length === 0) {
      rows.push([t.start, t.mode, t.initial_sensor, "", "", "", ""]);
    } else {
      for (const ev of t.events) {
        rows.push([t.start, t.mode, t.initial_sensor, ev.ts, ev.sensor, ev.zone ?? "", ev.context ?? ""]);
      }
    }
  }
  exportCSV("alarm_triggers.csv",
    [
      tt("history.csv.start"),
      tt("history.csv.mode"),
      tt("history.csv.initialSensor"),
      tt("history.csv.eventTs"),
      tt("history.csv.eventSensor"),
      tt("history.csv.zone"),
      tt("history.csv.context"),
    ],
    rows
  );
}

export function exportSensorsCSV(activityData, t = null) {
  const tt = translator(t);
  const rows = [];
  for (const [day, entries] of Object.entries(activityData)) {
    for (const e of entries) {
      rows.push([day, e.ts, e.sensor_id, e.sensor_name, e.sensor_type, e.event, e.state ?? "", e.mode ?? ""]);
    }
  }
  exportCSV("alarm_sensors.csv",
    [
      tt("history.csv.day"),
      tt("history.csv.ts"),
      tt("history.csv.sensorId"),
      tt("history.csv.sensorName"),
      tt("history.csv.sensorType"),
      tt("history.csv.event"),
      tt("history.csv.state"),
      tt("history.csv.mode"),
    ],
    rows
  );
}

export function exportUsersCSV(userActivityData, t = null) {
  const tt = translator(t);
  const rows = [];
  for (const [day, entries] of Object.entries(userActivityData)) {
    for (const e of entries) {
      if (isInternalHistoryDiagnostic(e)) continue;
      rows.push([day, e.ts, e.user_id, e.user_name, e.action, e.result, e.details ?? ""]);
    }
  }
  exportCSV("alarm_users.csv",
    [
      tt("history.csv.day"),
      tt("history.csv.ts"),
      tt("history.csv.userId"),
      tt("history.csv.userName"),
      tt("history.csv.action"),
      tt("history.csv.result"),
      tt("history.csv.details"),
    ],
    rows
  );
}
