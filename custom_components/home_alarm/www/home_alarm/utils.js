export {};

// ─────────────────────────────────────────────────────────────
// Mode label map — never display raw armed_* keys in the UI
// ─────────────────────────────────────────────────────────────
export const MODE_LABELS = {
  disarmed:            "Disarmed",
  arming_home:         "Arming Home",
  arming_away:         "Arming Away",
  armed_home:          "Home",
  armed_away:          "Away",
  armed_night:         "Night",
  armed_vacation:      "Vacation",
  armed_custom_bypass: "Custom Bypass",
  pending:             "Pending",
  triggered:           "Triggered",
};

export const ARM_MODES = [
  { key: "armed_home",          label: "Home",          service: "arm_home" },
  { key: "armed_away",          label: "Away",          service: "arm_away" },
  { key: "armed_night",         label: "Night",         service: "arm_night" },
  { key: "armed_vacation",      label: "Vacation",      service: "arm_vacation" },
  { key: "armed_custom_bypass", label: "Custom Bypass", service: "arm_custom_bypass" },
];

export const ROLE_LABELS = { admin: "Admin", user: "User", guest: "Guest" };
export const SOS_ZONE = "_sos";
export const ALERT_ONLY_ZONE = "__alert_only__";

/** Return a stable user-facing message for HA API and ordinary errors. */
export function formatApiError(error, fallback = "Unexpected error") {
  const queue = [error?.body?.error, error?.body?.message, error?.error, error?.message, error];
  const seen = new Set();
  while (queue.length) {
    const value = queue.shift();
    if (typeof value === "string" && value.trim() && value.trim() !== "[object Object]") {
      return value.trim();
    }
    if (!value || typeof value !== "object" || seen.has(value)) continue;
    seen.add(value);
    for (const key of ["message", "reason", "code", "error", "detail"]) {
      if (value[key] !== undefined) queue.push(value[key]);
    }
  }
  return fallback;
}

/**
 * Translate structured API failures without exposing arbitrary exception text.
 * Only stable machine-readable codes are eligible for display; network and
 * server exception messages may contain implementation or private details.
 */
export function formatLocalizedApiError(error, t, fallbackKey = "errors.unexpected") {
  const translate = typeof t === "function" ? t : ((key) => key);
  let body = error?.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch (_error) { body = null; }
  }
  const candidates = [
    body?.error,
    body?.reason,
    body?.code,
    error?.error,
    error?.reason,
    error?.code,
  ];
  for (const candidate of candidates) {
    if (typeof candidate !== "string") continue;
    const code = candidate.trim();
    if (!/^[a-z][a-z0-9_.-]{0,119}$/i.test(code)) continue;
    for (const key of [code, `errors.${code}`]) {
      const translated = translate(key);
      if (translated && translated !== key) return translated;
    }
  }
  const fallback = translate(fallbackKey);
  const fallbackText = fallback && fallback !== fallbackKey ? fallback : "Unexpected error";
  // Untranslated server sentences (validation detail) are still more useful
  // than a bare "Save failed", so append them.
  const detail = [body?.message, body?.error]
    .find(value => typeof value === "string" && /\s/.test(value.trim()) && value.trim().length <= 200);
  return detail && detail.trim() !== fallbackText ? `${fallbackText}: ${detail.trim()}` : fallbackText;
}

export const ALARM_STATES = [
  { value: "triggered",           label: "Alarm Triggered" },
  { value: "armed_home",          label: "Armed: Home" },
  { value: "armed_away",          label: "Armed: Away" },
  { value: "armed_night",         label: "Armed: Night" },
  { value: "armed_vacation",      label: "Armed: Vacation" },
  { value: "armed_custom_bypass", label: "Armed: Custom Bypass" },
  { value: "disarmed",            label: "Disarmed" },
  { value: "pending",             label: "Pending" },
  { value: "sos_triggered",       label: "SOS / Duress Triggered" },
  { value: "sos_cleared",         label: "SOS / Duress Cleared" },
];

const DEFAULT_MODE_LABELS = {
  disarmed:            "Disarmed",
  armed_home:          "Home",
  armed_away:          "Away",
  armed_night:         "Night",
  armed_vacation:      "Vacation",
  armed_custom_bypass: "Custom Bypass",
  triggered:           "Triggered",
  pending:             "Pending",
  arming:              "Arming",
  arming_home:         "Arming Home",
  arming_away:         "Arming Away",
  sos_triggered:       "SOS / Duress Triggered",
  sos_cleared:         "SOS / Duress Cleared",
};

const DEFAULT_ZONE_NAMES = {
  entrance:  "Entrance",
  perimeter: "Perimeter",
  interior:  "Interior",
  [ALERT_ONLY_ZONE]: "Alert-only sensors",
};

function _t(t) {
  return typeof t === "function" ? t : ((key) => key);
}

function _translateOr(t, key, fallback) {
  const tt = _t(t);
  const value = tt(key);
  return value && value !== key ? value : fallback;
}

const SUPPORTED_CLOCK_FORMATS = new Set(["auto", "12h", "24h"]);
const DEFAULT_INTL_LOCALE = "en";

function _safeIntlLocale(value) {
  const raw = String(value || "").trim();
  if (!raw || raw.startsWith("x-")) return null;
  try {
    return Intl.DateTimeFormat.supportedLocalesOf([raw]).length ? raw : null;
  } catch (_err) {
    return null;
  }
}

function _browserLocale() {
  if (typeof navigator !== "undefined") {
    const languages = Array.isArray(navigator.languages) ? navigator.languages : [];
    for (const candidate of languages) {
      const locale = _safeIntlLocale(candidate);
      if (locale) return locale;
    }
    return _safeIntlLocale(navigator.language);
  }
  return null;
}

function _displayLocale(language, locale) {
  return _safeIntlLocale(language) || _safeIntlLocale(locale) || _browserLocale() || DEFAULT_INTL_LOCALE;
}

function _autoClockLocale(language, locale) {
  return _safeIntlLocale(locale) || _browserLocale() || _safeIntlLocale(language) || DEFAULT_INTL_LOCALE;
}

function _buildFormatterOptions(options = {}, { hour12, includeDate = false } = {}) {
  const formatterOptions = includeDate
    ? {
        year: options.year || "numeric",
        month: options.month || "2-digit",
        day: options.day || "2-digit",
      }
    : {};

  if (options.weekday) formatterOptions.weekday = options.weekday;
  formatterOptions.hour = options.hour || (hour12 ? "numeric" : "2-digit");
  formatterOptions.minute = options.minute || "2-digit";
  if (options.includeSeconds) formatterOptions.second = options.second || "2-digit";
  formatterOptions.hour12 = hour12;
  if (options.timeZone) formatterOptions.timeZone = options.timeZone;
  return formatterOptions;
}

function _formatDateFromParts(parts, separator = "-") {
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;
  if (!year || !month || !day) return null;
  return `${year}${separator}${month}${separator}${day}`;
}

function _parseClockValue(value) {
  const match = String(value || "").trim().match(/^(\d{1,2}):(\d{2})(?::(\d{2}))?$/);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const second = Number(match[3] || 0);
  if (
    !Number.isInteger(hour) || !Number.isInteger(minute) || !Number.isInteger(second) ||
    hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59
  ) {
    return null;
  }
  return { hour, minute, second };
}

function _coerceDate(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value;
  }
  if (typeof value === "number") {
    const millis = value > 1e12 ? value : value * 1000;
    const date = new Date(millis);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  const raw = String(value || "").trim();
  if (!raw) return null;
  const date = new Date(raw);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function normalizeClockFormat(value) {
  const normalized = String(value || "").trim().toLowerCase();
  return SUPPORTED_CLOCK_FORMATS.has(normalized) ? normalized : "auto";
}

export function shouldUse12HourClock(clockFormat, language, locale) {
  const normalized = normalizeClockFormat(clockFormat);
  if (normalized === "12h") return true;
  if (normalized === "24h") return false;
  const detectionLocale = _autoClockLocale(language, locale);
  try {
    const parts = new Intl.DateTimeFormat(detectionLocale, {
      hour: "numeric",
      timeZone: "UTC",
    }).formatToParts(new Date(Date.UTC(2020, 0, 1, 13, 0, 0)));
    return parts.some((part) => part.type === "dayPeriod");
  } catch (_err) {
    return false;
  }
}

export function formatTime(value, options = {}) {
  const fallback = options.fallback ?? "";
  const locale = _displayLocale(options.language, options.locale);
  const hour12 = shouldUse12HourClock(options.clockFormat, options.language, options.locale);
  const parsedClock = typeof value === "string" ? _parseClockValue(value) : null;

  try {
    if (parsedClock) {
      const date = new Date(Date.UTC(2020, 0, 1, parsedClock.hour, parsedClock.minute, parsedClock.second));
      return new Intl.DateTimeFormat(locale, {
        ..._buildFormatterOptions(options, { hour12 }),
        timeZone: options.timeZone || "UTC",
      }).format(date);
    }

    const date = _coerceDate(value);
    if (!date) return fallback;
    return new Intl.DateTimeFormat(locale, _buildFormatterOptions(options, {
      hour12,
    })).format(date);
  } catch (_err) {
    return fallback || String(value || "");
  }
}

export function formatDateTime(value, options = {}) {
  const fallback = options.fallback ?? "";
  const locale = _displayLocale(options.language, options.locale);
  const hour12 = shouldUse12HourClock(options.clockFormat, options.language, options.locale);
  const date = _coerceDate(value);
  if (!date) return fallback;
  try {
    return new Intl.DateTimeFormat(locale, _buildFormatterOptions(options, {
      hour12,
      includeDate: true,
    })).format(date);
  } catch (_err) {
    return fallback || String(value || "");
  }
}

export function formatLocalDate(value, options = {}) {
  const fallback = options.fallback ?? "";
  const locale = _displayLocale(options.language, options.locale);
  const date = _coerceDate(value);
  if (!date) return fallback;
  try {
    const formatter = new Intl.DateTimeFormat(locale, {
      timeZone: options.timeZone,
      year: options.year || "numeric",
      month: options.month || "2-digit",
      day: options.day || "2-digit",
    });
    if (options.isoLike === true) {
      const parts = formatter.formatToParts(date);
      return _formatDateFromParts(parts) || formatter.format(date);
    }
    return formatter.format(date);
  } catch (_err) {
    return fallback || String(value || "");
  }
}

export function formatTimeRange(start, end, options = {}) {
  const startLabel = formatTime(start, options);
  const endLabel = formatTime(end, options);
  if (startLabel && endLabel) return `${startLabel} → ${endLabel}`;
  return startLabel || endLabel || (options.fallback ?? "");
}

export function formatModeLabel(modeKey, config, t) {
  const mode = config?.modes?.[modeKey] || {};
  const configured = mode.label;
  const defaultLabel = DEFAULT_MODE_LABELS[modeKey];
  if (configured && (mode.label_source === "custom" || configured !== defaultLabel)) {
    return configured;
  }
  return _translateOr(t, `modes.labels.${modeKey}`, defaultLabel || modeKey);
}

export function formatAlarmState(state, t) {
  return _translateOr(t, `common.states.${state}`, DEFAULT_MODE_LABELS[state] || state);
}

export function formatUserRole(role, t) {
  return _translateOr(t, `users.roles.${role}`, ROLE_LABELS[role] || role);
}

export function formatNotificationGroupLabel(groupId, group, t) {
  if (groupId === "all") return _translateOr(t, "notifications.groups.builtin.all", "All devices");
  if (groupId === "security_admin") return _translateOr(t, "notifications.groups.builtin.securityAdmin", "Security Admin");
  return group?.name || group?.label || groupId;
}

export function formatZoneLabel(zoneKey, zone, t) {
  if (zoneKey === "_unassigned") {
    return _translateOr(t, "zones.builtin.unassigned", "Unassigned");
  }
  if (zoneKey === ALERT_ONLY_ZONE) {
    return _translateOr(t, "sensorAlerts.alertOnly.zoneName", "Alert-only sensors");
  }
  const storedName = zone?.name || zoneKey;
  const defaultName = DEFAULT_ZONE_NAMES[zoneKey];
  if (defaultName && storedName === defaultName) {
    return _translateOr(t, `zones.builtin.${zoneKey}`, defaultName);
  }
  return storedName;
}

/** A list longer than this gets its own search box. */
export const SEARCH_FROM = 12;

export function searchWords(text) {
  return String(text || "").toLocaleLowerCase().split(/\s+/).filter(Boolean);
}

export function matchesWords(words, values) {
  const haystack = values.filter(Boolean).join(" ").toLocaleLowerCase();
  return words.every(word => haystack.includes(word));
}

export function formatSensorType(sensorType, t) {
  const key = String(sensorType || "unknown").toLowerCase();
  return _translateOr(t, `sensorTypes.${key}`, key || "unknown");
}

export function classifyManagedSensorSource(sensor = {}) {
  const origin = String(sensor.origin || sensor.source || "").trim().toLowerCase();
  if (origin === "camera") return "camera";
  if (origin === "integrated_rf_bridge" || origin === "rf_bridge_internal") return "integrated_rf_bridge";
  if (origin === "external_rf_bridge" || origin === "rf_bridge_external" || origin === "rf_bridge") return "external_rf_bridge";
  if (origin === "mqtt" || origin === "mqtt_manager" || origin === "mqtt_sensor_event") return "mqtt";
  if (origin === "ha_entity" || origin === "home_assistant_entity" || origin === "ha_entity_state") return "ha_entity";
  if (origin === "custom" || origin === "manual" || origin === "external_event") return "custom";
  if (origin === "unknown") return "unknown";

  const bindings = Array.isArray(sensor.bindings) ? sensor.bindings : [];
  for (const binding of bindings) {
    if (!binding || typeof binding !== "object") continue;
    const kind = String(binding.kind || "").trim().toLowerCase();
    const source = String(binding.config?.source || "").trim().toLowerCase();

    if (kind === "rf_bridge_event") {
      if (source === "external" || source === "standalone") return "external_rf_bridge";
      return "integrated_rf_bridge";
    }
    if (kind === "mqtt_state" || kind === "mqtt_event" || kind === "mqtt_sensor_event") return "mqtt";
    if (kind === "ha_entity_state") return "ha_entity";
    if (kind === "camera_detection") return "camera";
  }

  return "custom";
}

export function formatSensorSource(sensor, t) {
  const source = classifyManagedSensorSource(sensor);
  const i18nKey = {
    integrated_rf_bridge: "integratedRfBridge",
    external_rf_bridge: "externalRfBridge",
    mqtt: "mqtt",
    ha_entity: "haEntity",
    camera: "camera",
    custom: "custom",
    unknown: "unknown",
    unmanaged: "unmanaged",
  }[source] || source;
  const fallback = {
    integrated_rf_bridge: "RF Bridge internal",
    external_rf_bridge: "RF Bridge external",
    mqtt: "MQTT",
    ha_entity: "HA Entity",
    camera: "Camera",
    custom: "Custom",
    unknown: "Unknown",
    unmanaged: "Unmanaged",
  }[source] || source;
  return _translateOr(t, `sensorSources.${i18nKey}`, fallback);
}

export function formatTriggerType(triggerType, t) {
  const key = String(triggerType || "instant").toLowerCase();
  return _translateOr(t, `modes.triggerTypes.${key}`, key || "instant");
}

export function formatBooleanLabel(value, t) {
  return value ? _translateOr(t, "common.yes", "Yes") : _translateOr(t, "common.no", "No");
}

export function formatEnabledState(value, t) {
  return value
    ? _translateOr(t, "common.enabled", "enabled")
    : _translateOr(t, "common.disabled", "disabled");
}

export function formatAvailability(value, t) {
  return value
    ? _translateOr(t, "common.available", "available")
    : _translateOr(t, "common.unavailable", "unavailable");
}

/** "Front Door (door)" from a managed sensor record */
export function formatManagedSensor(sensor, t) {
  if (!sensor) return "";
  const type = sensor.sensor_type ? ` (${formatSensorType(sensor.sensor_type, t)})` : "";
  return `${sensor.sensor_name}${type}`;
}

export function isHiddenZone(zoneKey, zone) {
  return zoneKey === SOS_ZONE || zoneKey === ALERT_ONLY_ZONE || (zone && zone.hidden === true) || (zone && zone.system === "sos") || (zone && zone.system === "alert_only");
}

export function visibleZoneEntries(zones) {
  return Object.entries(zones || {}).filter(([key, zone]) => !isHiddenZone(key, zone));
}

export function formatAnySensor(config, sensorId, t) {
  const managed = config && config.sensor_manager && config.sensor_manager.sensors
    ? config.sensor_manager.sensors[sensorId]
    : null;
  if (managed) return formatManagedSensor(managed, t) || sensorId;
  return formatSensor(config && config.sensor_stats, sensorId);
}

export function allKnownSensors(config, opts = {}) {
  const includeSos = opts.includeSos === true;
  const stats = (config && config.sensor_stats) || {};
  const managed = (config && config.sensor_manager && config.sensor_manager.sensors) || {};
  const zones = (config && config.zones) || {};
  const sosZone = zones[SOS_ZONE] || {};
  const alertOnlyZone = zones[ALERT_ONLY_ZONE] || {};
  const sosSensors = new Set(sosZone.sensors || []);
  const alertOnlySensors = new Set(alertOnlyZone.sensors || []);
  // managedOnly: only sensors the backend accepts in zones and mode settings.
  const ids = new Set(opts.managedOnly === true ? Object.keys(managed) : [...Object.keys(stats), ...Object.keys(managed)]);
  return [...ids]
    .filter(id => includeSos || !sosSensors.has(id))
    .filter(id => opts.includeAlertOnly === true || !alertOnlySensors.has(id))
    .map(id => ({ id, label: formatAnySensor(config, id, opts.t) }))
    .sort((a, b) => a.label.localeCompare(b.label));
}

// ─────────────────────────────────────────────────────────────
// Sensor formatting
// ─────────────────────────────────────────────────────────────

/** "Hall PIR (sensor_4)" from sensor_stats entry */
export function formatSensor(sensorStats, sensorId) {
  const stat = sensorStats ? sensorStats[sensorId] : null;
  if (!stat) return sensorId;
  const name = stat.sensor_name || sensorId;
  return name === sensorId ? sensorId : `${name} (${sensorId})`;
}

// ─────────────────────────────────────────────────────────────
// Zone formatting
// ─────────────────────────────────────────────────────────────

/** Zone display name, with Unassigned fallback including sensor count */
export function formatZone(zones, zoneKey, sensorStats, t) {
  if (zoneKey === "_unassigned") {
    const assigned = new Set(
      Object.values(zones || {}).flatMap(z => z.sensors || [])
    );
    const count = Object.keys(sensorStats || {}).filter(id => !assigned.has(id)).length;
    const countLabel = _t(t)("zones.sensorCount", { count });
    return `${formatZoneLabel(zoneKey, null, t)} (${countLabel && countLabel !== "zones.sensorCount" ? countLabel : `${count} sensors`})`;
  }
  const zone = zones ? zones[zoneKey] : null;
  return formatZoneLabel(zoneKey, zone, t);
}

/** Count sensors assigned to a named zone (not _unassigned) */
export function zoneSensorCount(zone) {
  return ((zone && zone.sensors) || []).length;
}

/** Sensors in sensor_stats not assigned to any named zone */
export function unassignedSensors(zones, sensorStats) {
  const assigned = new Set(
    Object.values(zones || {}).flatMap(z => z.sensors || [])
  );
  return Object.keys(sensorStats || {}).filter(id => !assigned.has(id));
}

// ─────────────────────────────────────────────────────────────
// Notification target resolution (for preview)
// ─────────────────────────────────────────────────────────────

export function resolveTargetNames(target, notifications, t) {
  const devices = (notifications && notifications.devices) || {};
  const groups  = (notifications && notifications.groups) || {};
  const names = [];

  for (const g of ((target && target.groups) || [])) {
    const groupLabels = (notifications && notifications.group_labels) || {};
    names.push(formatNotificationGroupLabel(g, { label: groupLabels[g] }, t));
  }
  for (const did of ((target && target.devices) || [])) {
    names.push((devices[did] && devices[did].name) || did);
  }
  return names.length ? names.join(", ") : _translateOr(t, "notifications.nobody", "Nobody");
}

// ─────────────────────────────────────────────────────────────
// Lit helpers — safe access to HA's built-in Lit
// ─────────────────────────────────────────────────────────────

// The alarm entity can be renamed; its registry platform cannot.
export function findAlarmEntityId(hass) {
  const fallback = "alarm_control_panel.home_alarm";
  if (hass?.states?.[fallback]) return fallback;
  return Object.values(hass?.entities || {}).find(entity =>
    entity?.platform === "home_alarm" && String(entity.entity_id || "").startsWith("alarm_control_panel.")
  )?.entity_id || fallback;
}

const ROW_LABELS = ".field-label, .selector-label, .toggle-label, .row-label, .setting-label, .label, label, strong, b, h2, h3, h4";
const plainText = node => (node?.textContent || "").replace(/\s+/g, " ").trim();
const autoNames = new WeakMap();

// The label a sighted person reads beside a control: the last one before it.
function rowLabel(control) {
  let row = control.parentElement;
  for (let depth = 0; row && depth < 4; depth += 1, row = row.parentElement) {
    const before = [...row.querySelectorAll(ROW_LABELS)].filter(label => !label.contains(control)
      && label.compareDocumentPosition(control) & Node.DOCUMENT_POSITION_FOLLOWING && plainText(label));
    if (before.length) return plainText(before[before.length - 1]).slice(0, 120);
  }
  return "";
}

// Screen readers announce Home Assistant's switch without a name, whatever title or
// text stands beside it, and a bare select the same. Say the label of their row.
export function nameControls(root) {
  for (const control of root?.querySelectorAll?.("ha-switch, ha-checkbox, rubise-textfield, select, input:not([type=hidden]), textarea") || []) {
    const isHa = control.localName.includes("-");
    const own = control.getAttribute("aria-label");
    if (control.localName === "rubise-textfield" && control.label) continue;
    if (!isHa && ((own && own !== autoNames.get(control)) || control.labels?.length
      || control.title || control.getAttribute("aria-labelledby"))) continue;
    const name = (isHa && (own || plainText(control.closest("label")?.querySelector(ROW_LABELS)) || plainText(control.closest("label")) || control.title)) || rowLabel(control);
    if (!name || autoNames.get(control) === name) continue;
    autoNames.set(control, name);
    if (isHa) {
      control.accessibleLabel = name;
      // Home Assistant before 2026.12 has no such property, only its inner input.
      Promise.resolve(control.updateComplete).then(() =>
        control.shadowRoot?.querySelector?.("input")?.setAttribute("aria-label", autoNames.get(control)));
    } else control.setAttribute("aria-label", name);
  }
}

let namingElement;
function namingLitElement() {
  const base = window.LitElement;
  if (base && Object.getPrototypeOf(namingElement || {}) !== base) {
    namingElement = class extends base {
      constructor() {
        super();
        this.addController?.({ hostUpdated: () => nameControls(this.renderRoot) });
      }
    };
  }
  return namingElement || base;
}

export function getLit() {
  // window globals are back-filled by panel.js before any component is imported,
  // so by the time this runs they will always be set.
  return {
    LitElement: namingLitElement(),
    html:       window.html,
    css:        window.css,
  };
}
