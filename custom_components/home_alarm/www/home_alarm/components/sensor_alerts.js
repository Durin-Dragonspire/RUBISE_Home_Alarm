export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./rubise_dialog.js?v=6";
import { formatApiError, formatLocalDate, formatNotificationGroupLabel, formatTime, getLit } from "../utils.js?v=34";
import { notificationTargetCatalog } from "../notification_targets_ui.js?v=4";
import deviceAlertLabels from "../device_alert_labels.js?v=3";
import "./context_help_button.js?v=6";
import "./context_help_dialog.js?v=16";
import { alertTarget } from "./protection_choice.js?v=3";
import { submitDialogMutation } from "./dialog_commit.js?v=4";
import { rubiseStyles } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();

const ALERT_ONLY_ZONE = "__alert_only__";
const MANAGED_SOURCE = "managed_sensor";
const MONITORING_SOURCE = "monitoring_binary_sensor";
const ZONE_SOURCE = "zone";
const SCHEDULE_DAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

function clone(value) {
  return JSON.parse(JSON.stringify(value || {}));
}

function slugify(value) {
  return String(value || "sensor_alert").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "sensor_alert";
}

function titleCase(value) {
  return String(value || "").replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function sourceLabel(value) {
  const key = String(value || "").toLowerCase();
  if (key.includes("rf")) return "RF Bridge";
  if (key.includes("mqtt")) return "MQTT";
  if (key === "ha_entity" || key === "ha") return "HA";
  if (key === "rubise") return "RUBISE";
  if (key === "custom") return "Custom";
  return value ? titleCase(value) : "HA";
}

function unique(values) {
  return [...new Set((values || []).map(v => String(v || "").trim()).filter(Boolean))];
}

function isMonitoringSource(value) {
  return String(value || "").trim() === "binary_sensor" || String(value || "").trim() === MONITORING_SOURCE;
}

function isZoneSource(value) {
  return String(value || "").trim() === ZONE_SOURCE;
}

function normalizeSource(value) {
  if (isZoneSource(value)) return ZONE_SOURCE;
  return isMonitoringSource(value) ? MONITORING_SOURCE : MANAGED_SOURCE;
}

function normalizeRuleSelection(rule, source) {
  const value = rule && typeof rule === "object" ? rule : {};
  const merge = (...collections) => unique(
    collections.flatMap(collection => Array.isArray(collection) ? collection : []),
  );
  if (isZoneSource(source)) {
    return { sensors: [], entities: [], zones: merge(value.zone_ids, value.zones) };
  }
  if (isMonitoringSource(source)) {
    return { sensors: [], entities: merge(value.entity_ids, value.entities, value.sensor_ids), zones: [] };
  }
  return { sensors: merge(value.sensor_ids, value.sensors), entities: [], zones: [] };
}

function normalizeSchedule(schedule) {
  const value = schedule && typeof schedule === "object" ? schedule : {};
  const mode = ["always", "scheduled", "disabled"].includes(String(value.mode || "").toLowerCase())
    ? String(value.mode || "").toLowerCase()
    : "always";
  const windows = Array.isArray(value.windows) ? value.windows : [];
  return {
    mode,
    timezone: "",
    windows: windows.length ? windows.map(win => ({
      start: win.start || "22:00",
      end: win.end || "06:00",
      days: unique(win.days || SCHEDULE_DAYS),
    })) : [{ start: "22:00", end: "06:00", days: [...SCHEDULE_DAYS] }],
  };
}

function isValidTime(value) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(value || ""));
}

const SEVERITY_ORDER = ["info", "warning", "critical", "emergency"];
const SEVERITY_RANK = Object.fromEntries(SEVERITY_ORDER.map((value, index) => [value, index]));
const BINARY_SEVERITY_BY_CLASS = {
  motion: "warning",
  occupancy: "warning",
  presence: "warning",
  door: "warning",
  window: "warning",
  opening: "warning",
  garage_door: "warning",
  battery: "warning",
  connectivity: "warning",
  sound: "warning",
  vibration: "warning",
  moisture: "critical",
  tamper: "critical",
  problem: "critical",
  safety: "critical",
  heat: "critical",
  cold: "critical",
  smoke: "emergency",
  carbon_monoxide: "emergency",
  gas: "emergency",
};
const MANAGED_SEVERITY_BY_TYPE = {
  remote: "info",
  button: "info",
  pir: "warning",
  motion: "warning",
  occupancy: "warning",
  presence: "warning",
  door: "warning",
  contact: "warning",
  window: "warning",
  opening: "warning",
  garage_door: "warning",
  battery: "warning",
  connectivity: "warning",
  vibration: "warning",
  sound: "warning",
  water: "critical",
  leak: "critical",
  moisture: "critical",
  tamper: "critical",
  problem: "critical",
  safety: "critical",
  heat: "critical",
  cold: "critical",
  smoke: "emergency",
  co: "emergency",
  carbon_monoxide: "emergency",
  gas: "emergency",
};

function normalizeSeverity(value) {
  const severity = String(value || "").trim().toLowerCase();
  return SEVERITY_ORDER.includes(severity) ? severity : "warning";
}

function highestSeverity(values) {
  let current = "warning";
  for (const value of values || []) {
    const severity = normalizeSeverity(value);
    if ((SEVERITY_RANK[severity] ?? 1) > (SEVERITY_RANK[current] ?? 1)) current = severity;
  }
  return current;
}

class HomeAlarmSensorAlerts extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    t: { attribute: false },
    language: { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _status: { state: true },
    _deviceStatus: { state: true },
    _deviceFilter: { state: true },
    _deviceStateFilter: { state: true },
    _entities: { state: true },
    _loading: { state: true },
    _error: { state: true },
    _feedback: { state: true },
    _dialog: { state: true },
    _form: { state: true },
    _editing: { state: true },
    _saving: { state: true },
    _testingRuleIds: { state: true },
    _sensorSearch: { state: true },
    _sensorDraft: { state: true },
    _zoneDraft: { state: true },
    _targetDraft: { state: true },
    _confirmMove: { state: true },
    _activeTab: { state: true },
    _helpOpen: { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; max-width: 100%; overflow-x: hidden; }
    ha-card { margin-bottom: var(--rubise-space-4); overflow: hidden; border-radius: var(--rubise-radius-lg); }
    ha-alert { display: block; margin: 0 0 var(--rubise-space-3); }

    /* ── Page header ────────────────────────────────────────── */

    /* ── Control card ───────────────────────────────────────── */
    .toolbar {
      display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-5);
    }
    .device-rule-filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-5); }
    .toolbar-actions { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; justify-content: flex-end; }
    .enable-block { display: inline-flex; align-items: center; gap: var(--rubise-space-3); color: var(--rubise-text); font: var(--rubise-font-label); cursor: pointer; }
    .tabs {
      display: flex; gap: var(--rubise-space-1); padding: var(--rubise-space-2) var(--rubise-space-3);
      border-top: 1px solid var(--rubise-border); overflow-x: auto; scrollbar-width: none; background: var(--rubise-surface-inset);
    }
    .tabs::-webkit-scrollbar { display: none; }
    .tab {
      border: 1px solid transparent; border-radius: var(--rubise-radius-sm); padding: 8px 14px;
      background: transparent; color: var(--rubise-text-2); cursor: pointer; white-space: nowrap;
      font: inherit; font-size: 13px; font-weight: 500;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .tab:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .tab:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .tab.active { background: var(--rubise-accent-tint); border-color: color-mix(in srgb, var(--rubise-accent) 28%, transparent); color: var(--rubise-accent-text); font-weight: 600; }
    .tabs rubise-context-help-button { margin-inline-start: auto; align-self: center; }

    /* ── Lists ──────────────────────────────────────────────── */
    .section-title {
      padding: var(--rubise-space-3) var(--rubise-space-5) var(--rubise-space-2);
      font: var(--rubise-font-eyebrow); letter-spacing: 0.06em; text-transform: uppercase; color: var(--rubise-text-2);
    }
    .section-head {
      display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-5) var(--rubise-space-2); border-top: 1px solid var(--rubise-border);
    }
    ha-card > .section-head:first-child { border-top: 0; }
    .section-head .section-title { padding: 0; border: 0; }
    .section-actions { display: flex; gap: var(--rubise-space-2); align-items: center; flex-wrap: wrap; justify-content: flex-end; }
    .row {
      display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-5); border-top: 1px solid var(--rubise-border);
    }
    .row:hover { background: var(--rubise-neutral-tint); }
    .name { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); min-width: 0; overflow-wrap: anywhere; }
    .meta { margin-top: 3px; font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .actions { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; align-items: center; }
    .badge {
      display: inline-flex; align-items: center; min-height: 20px; border-radius: var(--rubise-radius-pill); padding: 1px 8px;
      font-size: 11px; font-weight: 600; letter-spacing: 0.02em; background: var(--rubise-neutral-tint); color: var(--rubise-text-2);
      margin-right: 4px; white-space: nowrap;
    }
    .badge.info { background: var(--rubise-info-tint); color: var(--rubise-info-text); }
    .badge.warning { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .badge.critical { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .badge.emergency { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); border: 1px solid color-mix(in srgb, var(--rubise-danger) 45%, transparent); }
    .badge.alert-only { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .badge.empty-zone { color: var(--rubise-warning-text); border: 1px solid color-mix(in srgb, var(--rubise-warning) 45%, transparent); }
    .badge.source { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .badge.schedule { color: var(--rubise-text-2); }
    .empty { padding: var(--rubise-space-5); color: var(--rubise-text-2); font: var(--rubise-font-meta); font-size: 13px; }
    .empty strong { display: block; color: var(--rubise-text); font: var(--rubise-font-card-title); margin-bottom: 4px; }
    .info-box { padding: var(--rubise-space-3) var(--rubise-space-5); color: var(--rubise-text-2); font: var(--rubise-font-meta); border-top: 1px solid var(--rubise-border); }

    /* ── Modals ─────────────────────────────────────────────── */
    rubise-dialog.alert-dialog .modal-body { padding: 0; overflow: visible; }
    rubise-dialog.alert-dialog > .modal-subtitle { margin: 0 0 var(--rubise-space-3); font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .modal-backdrop {
      position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 24px 12px;
      background: color-mix(in srgb, #000 45%, transparent); box-sizing: border-box; overflow: hidden;
    }
    .modal {
      width: min(680px, calc(100vw - 24px)); max-width: calc(100vw - 24px); max-height: calc(100vh - 48px);
      display: grid; grid-template-rows: auto minmax(0,1fr) auto; overflow: hidden;
      border-radius: var(--rubise-radius-lg); background: var(--rubise-surface); color: var(--rubise-text);
      border: 1px solid var(--rubise-border); box-shadow: var(--rubise-shadow-md); box-sizing: border-box;
    }
    .modal.narrow { width: min(560px, calc(100vw - 24px)); }
    .modal, .modal * { min-width: 0; box-sizing: border-box; }
    .modal-head { padding: var(--rubise-space-5) var(--rubise-space-5) var(--rubise-space-3); border-bottom: 1px solid var(--rubise-border); display: grid; gap: 3px; }
    .modal-title { font: var(--rubise-font-card-title); font-size: 18px; }
    .modal-subtitle { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .modal-body { padding: var(--rubise-space-4) var(--rubise-space-5); overflow-y: auto; overflow-x: hidden; display: grid; gap: var(--rubise-space-4); }
    .modal-body ha-alert { margin: 0; }
    .modal-actions {
      display: flex; justify-content: space-between; gap: var(--rubise-space-2); padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border); background: var(--rubise-surface-inset); flex-wrap: wrap;
    }
    .field { display: grid; gap: 5px; }
    .field-label { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .field-help { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    select, input {
      width: 100%; box-sizing: border-box; min-height: 42px;
      background: var(--rubise-surface-2); color: var(--rubise-text);
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-xs); padding: 8px 12px; font: inherit;
    }
    select:focus, input:focus { outline: none; border-color: var(--rubise-accent); box-shadow: 0 0 0 1px var(--rubise-accent); }
    input[type="checkbox"], input[type="radio"] { min-height: 0; width: auto; accent-color: var(--rubise-accent); }
    .selector-line {
      display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-4); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
    }
    .selector-label { font: var(--rubise-font-label); font-weight: 600; overflow-wrap: anywhere; }
    .selector-count { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; overflow-wrap: anywhere; }
    .summary-box, .warning-box { padding: var(--rubise-space-3) var(--rubise-space-4); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-inset); font: var(--rubise-font-body); font-size: 13.5px; }
    .warning-box { background: var(--rubise-warning-tint); color: var(--rubise-text); border: 1px solid color-mix(in srgb, var(--rubise-warning) 40%, transparent); }
    .picker-groups { display: grid; gap: var(--rubise-space-3); }
    details.picker-group { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow: hidden; max-width: 100%; }
    details.picker-group summary {
      cursor: pointer; padding: var(--rubise-space-3) var(--rubise-space-4); font: var(--rubise-font-label); font-weight: 600;
      background: var(--rubise-surface-inset); white-space: normal; overflow-wrap: anywhere;
    }
    .pick-row {
      display: grid; grid-template-columns: auto minmax(0,1fr); gap: var(--rubise-space-3); align-items: start;
      padding: var(--rubise-space-3) var(--rubise-space-4); border-top: 1px solid var(--rubise-border); cursor: pointer;
    }
    .pick-row:hover { background: var(--rubise-neutral-tint); }
    .pick-row input { width: auto; margin-top: 3px; }
    .pick-title { font: var(--rubise-font-label); font-weight: 600; overflow-wrap: anywhere; }
    .pick-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; overflow-wrap: anywhere; }
    .target-section { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow: hidden; }
    .target-section-title {
      padding: var(--rubise-space-2) var(--rubise-space-4); background: var(--rubise-surface-inset); color: var(--rubise-text-2);
      font: var(--rubise-font-eyebrow); letter-spacing: 0.06em; text-transform: uppercase;
    }
    .schedule-grid, .settings-grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: var(--rubise-space-3); }
    .recent-settings {
      display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-inset);
    }
    .recent-settings-title { font: var(--rubise-font-label); font-weight: 600; }
    .recent-settings-description { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .day-grid { display: flex; flex-wrap: wrap; gap: 7px; }
    .day-chip {
      display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill); font-size: 12.5px; cursor: pointer;
    }
    .day-chip:hover { background: var(--rubise-neutral-tint); }
    .day-chip input { width: auto; margin: 0; }
    .validation { color: var(--rubise-danger-text); font: var(--rubise-font-meta); }
    details.advanced { border: 1px solid var(--rubise-border-soft); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3) var(--rubise-space-4); background: var(--rubise-surface-inset); }
    details.advanced summary { cursor: pointer; font: var(--rubise-font-eyebrow); letter-spacing: 0.06em; text-transform: uppercase; color: var(--rubise-text-2); }
    .advanced-body { display: grid; gap: var(--rubise-space-3); margin-top: var(--rubise-space-3); }

    @media (max-width: 640px) {
      .modal-backdrop { padding: 12px 6px; }
      .modal, .modal.narrow { width: calc(100vw - 12px); max-width: calc(100vw - 12px); max-height: calc(100vh - 24px); }
      .modal-head, .modal-body, .modal-actions { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .toolbar, .row, .selector-line { grid-template-columns: 1fr; align-items: stretch; }
      .toolbar, .row, .section-head, .section-title, .info-box, .empty { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .schedule-grid, .settings-grid { grid-template-columns: 1fr; }
      .toolbar { display: grid; }
      .section-head { display: grid; }
      .section-actions { justify-content: flex-start; }
      .toolbar-actions, .actions { justify-content: flex-start; }
      .modal-actions { justify-content: stretch; }
      .modal-actions rubise-button { flex: 1 1 auto; }
    }

  `);

  constructor() {
    super();
    this._status = null;
    this._entities = null;
    this._loading = false;
    this._error = null;
    this._feedback = null;
    this._dialog = null;
    this._form = {};
    this._editing = false;
    this._saving = false;
    this._testingRuleIds = new Set();
    this._sensorSearch = "";
    this._sensorDraft = { sensors: [], entities: [] };
    this._zoneDraft = { zones: [] };
    this._targetDraft = { groups: [], devices: [] };
    this._confirmMove = null;
    this._activeTab = "rules";
    this._helpOpen = false;
    this._helpTrigger = null;
    this._helpScrollY = null;
  }

  _openHelp(event) {
    this._helpTrigger = event?.currentTarget || null;
    this._helpScrollY = window.scrollY;
    this._helpOpen = true;
  }

  _closeHelp() {
    this._helpOpen = false;
    const scrollY = this._helpScrollY;
    requestAnimationFrame(() => {
      if (Number.isFinite(scrollY)) window.scrollTo({ top: scrollY, behavior: "auto" });
      this._helpTrigger?.focus?.();
    });
  }

  _handleHelpLocal(event) {
    const tab = event?.detail?.tab;
    if (["rules", "device", "active", "settings"].includes(tab)) this._activeTab = tab;
  }

  connectedCallback() {
    super.connectedCallback();
    this.requestPanelRefresh("connect");
  }

  requestPanelRefresh() {
    this._load();
  }

  async _load() {
    if (!this.hass || this._loading) return;
    this._loading = true;
    this._error = null;
    try {
      const [status, entities] = await Promise.all([
        this.hass.callApi("GET", "home_alarm/sensor_alerts"),
        this.hass.callApi("GET", "home_alarm/sensor_alerts/entities"),
      ]);
      this._status = status;
      this._entities = entities;
      if (this._activeTab === "device") await this._loadDeviceRules();
    } catch (err) {
      this._error = this._errorMessage(err);
    } finally {
      this._loading = false;
    }
  }

  _navigateTab(tab) {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab },
    }));
  }
  _t(key, vars = {}) {
    const t = this.t || ((name) => name);
    return t(key, vars);
  }

  _errorMessage(err) {
    const code = formatApiError(err, "");
    const deviceKey = {
      device_alert_revision_conflict: "deviceAlertsConflict",
      device_alert_request_conflict: "deviceAlertsConflict",
      device_alert_source_unavailable: "deviceAlertsSourceError",
      invalid_device_alert_sources: "deviceAlertsSourceError",
      invalid_schedule_window: "deviceAlertsScheduleError",
      invalid_cooldown: "deviceAlertsCooldownError",
      device_alert_expiry_must_be_future: "deviceAlertsExpires",
      sensor_alert_expiry_must_be_future: "deviceAlertsExpires",
      invalid_sensor_alert_expiry: "deviceAlertsExpires",
    }[code];
    if (deviceKey) return this._deviceAlertLabel(deviceKey);
    const key = `sensorAlerts.errors.${code}`;
    const translated = this._t(key);
    return translated === key ? code : translated;
  }
  _deviceAlertLabel(key) {
    const language = String(this.language || this.hass?.locale?.language || "en").replace("_", "-");
    return (deviceAlertLabels[language] || deviceAlertLabels[language.split("-")[0]] || deviceAlertLabels.en)[key];
  }

  async _loadDeviceRules() {
    try {
      this._deviceStatus = await this.hass.callApi("GET", "home_alarm/device_sensor_alerts");
    } catch (error) { this._error = this._errorMessage(error); }
  }

  async _deviceMutation(operation, rule) {
    const configuration = Object.fromEntries([
      "name", "enabled", "source_type", "sensor_ids", "zone_ids", "severity",
      "cooldown_seconds", "schedule", "expires_at", "expires_at_local",
    ].filter(key => Object.hasOwn(rule, key)).map(key => [key, rule[key]]));
    const body = {operation, rule_id: rule.id, expected_revision: rule.revision,
      ...(operation === "update" ? {configuration} : {})};
    const key = JSON.stringify(body);
    this._deviceRequests ||= new Map();
    if (!this._deviceRequests.has(key)) this._deviceRequests.set(key, crypto.randomUUID());
    const result = await this.hass.callApi("POST", "home_alarm/device_sensor_alerts", {
      ...body, request_id: this._deviceRequests.get(key),
    });
    this._deviceRequests.delete(key);
    await this._loadDeviceRules();
    return result;
  }

  _expiryLocal(iso) {
    if (!iso) return "";
    const date = new Date(iso);
    if (Number.isNaN(date.valueOf())) return "";
    const parts = new Intl.DateTimeFormat("en-CA", {timeZone: this.hass?.config?.time_zone || "UTC",
      year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23"}).formatToParts(date);
    const values = Object.fromEntries(parts.map(part => [part.type, part.value]));
    return `${values.year}-${values.month}-${values.day}T${values.hour}:${values.minute}`;
  }

  _renderDeviceRules() {
    const rules = this._deviceStatus?.rules || [];
    const devices = [...new Map(rules.map(rule => [rule.owner_device_id, rule.device_name])).entries()];
    return html`<ha-card>
      <div class="section-head">
        <div class="section-title">${this._deviceAlertLabel("deviceAlertsRules")}</div>
        <div class="section-actions"><rubise-button dense @click=${this._loadDeviceRules}>${this._t("common.refresh")}</rubise-button></div>
      </div>
      <div class="info-box">${this._t("sensorAlerts.deviceRules.help")}</div>
      <div class="device-rule-filters">
        <label class="rubise-select-label"><span>${this._t("sensorAlerts.fields.devices")}</span>
        <select class="ha-select" .value=${this._deviceFilter || ""}
          @change=${event => { this._deviceFilter = event.target.value; }}>
          <option value="">${this._t("common.all")}</option>
          ${devices.map(([id, name]) => html`<option value=${id} ?selected=${String(id) === String(this._deviceFilter || "")}>${name}</option>`)}
        </select></label>
        <label class="rubise-select-label"><span>${this._t("sensorAlerts.deviceRules.status")}</span>
        <select class="ha-select" .value=${this._deviceStateFilter || ""}
          @change=${event => { this._deviceStateFilter = event.target.value; }}>
          <option value="">${this._t("common.all")}</option>
          ${Object.entries({active: "deviceAlertsActive", disabled: "deviceAlertsDisabled", expired: "deviceAlertsExpired", needs_attention: "deviceAlertsAttention"})
            .map(([value, label]) => html`<option value=${value} ?selected=${String(value) === String(this._deviceStateFilter || "")}>${this._deviceAlertLabel(label)}</option>`)}
        </select></label>
      </div>
      ${rules.filter(rule => (!this._deviceFilter || rule.owner_device_id === this._deviceFilter) &&
        (!this._deviceStateFilter || rule.state === this._deviceStateFilter)).map(rule => html`
        <div class="rule-row">
          <div><strong>${rule.name}</strong><div>${rule.device_name}</div>
            <span class="badge">${this._deviceAlertLabel(({active: "deviceAlertsActive", disabled: "deviceAlertsDisabled", expired: "deviceAlertsExpired", needs_attention: "deviceAlertsAttention"})[rule.state] || "deviceAlertsAttention")}</span>
          </div>
          <div class="toolbar-actions">
            <ha-switch .checked=${rule.enabled === true} ?disabled=${this._saving || Boolean(this._dialog)}
              aria-label=${this._t("sensorAlerts.fields.ruleEnabled")}
              @change=${event => this._toggleRule(rule, event.target.checked)}></ha-switch>
            <rubise-button ?disabled=${this._saving} @click=${() => this._openEdit(rule)}>${this._t("sensorAlerts.actions.edit")}</rubise-button>
            <rubise-button ?disabled=${this._testingRuleIds.has(rule.id) || rule.state === "expired"}
              @click=${() => this._testRule(rule)}>${this._t("sensorAlerts.actions.test")}</rubise-button>
            <rubise-button ?disabled=${this._saving} @click=${() => this._deleteRule(rule)}>${this._t("sensorAlerts.actions.delete")}</rubise-button>
          </div>
        </div>`)}
      ${rules.length ? "" : html`<div class="empty">${this._t("sensorAlerts.deviceRules.empty")}</div>`}
    </ha-card>`;
  }

  _testDeliveryErrorMessage(err) {
    let body = err?.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (_) { body = {}; }
    }
    // The rule itself cannot deliver, so nothing was sent.
    if (body?.sent === false || body?.error === "device_alert_disabled") {
      return this._t("sensorAlerts.testNotSent");
    }
    const code = String(body?.primary_failure_code || "");
    const failedTargetId = String(
      (Array.isArray(body?.results)
        ? body.results.find(item => item?.outcome === "failed")?.target_id
        : "") || "",
    );
    const withTarget = message => failedTargetId
      ? `${this._deviceLabel(failedTargetId)}: ${message}`
      : message;
    const existing = key => {
      const value = this._t(key);
      return value === key ? "" : value;
    };
    if (
      code === "device_disabled"
      || code.startsWith("rubise_native_device_")
      || code === "rubise_native_registration_unlinked"
    ) {
      return withTarget(
        existing("devices.notificationDevices.readinessChecks.target_enabled.help")
          || this._errorMessage(err),
      );
    }
    if (
      code === "mobile_registration_missing"
      || code === "mobile_registration_ambiguous"
      || code === "rubise_native_notify_service_unavailable"
      || code === "rubise_native_notify_name_shared"
      || code === "rubise_native_device_offline"
      || code === "rubise_native_delivery_rejected"
      || code === "rubise_native_timeout"
      || code === "rubise_native_transmission_failed"
      || code === "rubise_native_unreachable_failed"
    ) {
      return withTarget(
        existing("devices.notificationDevices.readinessChecks.target_available.help")
          || this._errorMessage(err),
      );
    }
    return withTarget(this._errorMessage(err));
  }

  _notificationConfig() {
    return this.config?.notifications || {};
  }

  _groups() {
    const notif = this._notificationConfig();
    const groups = notif.groups || {};
    const labels = notif.group_labels || {};
    return Object.entries(groups).map(([id, members]) => ({
      id,
      label: formatNotificationGroupLabel(id, { label: labels[id], name: labels[id] }, this.t),
      count: Array.isArray(members) ? members.length : 0,
    }));
  }

  _devices() {
    return notificationTargetCatalog(
      this._notificationConfig(),
      this.config?.users || [],
    ).filter(row => row.target?.lifecycle_state !== "excluded")
    .map(row => ({
      id: row.id,
      label: row.label,
      enabled: row.enabled,
      type: row.type,
      isRubiseApp: row.isRubiseApp,
      readiness: row.readiness,
      assignedUserName: row.assignedUserName,
    }));
  }

  _targetStatusLabel(device) {
    const key = {
      ready: "notifications.targets.status.ready",
      disabled: "notifications.targets.status.disabled",
      needs_attention: "notifications.targets.status.needs_attention",
    }[device?.readiness] || "notifications.targets.status.needs_attention";
    return this._t(key);
  }

  _groupLabel(id) {
    const notif = this._notificationConfig();
    return formatNotificationGroupLabel(id, { label: notif.group_labels?.[id], name: notif.group_labels?.[id] }, this.t);
  }

  _deviceLabel(id) {
    const dev = this._notificationConfig().devices?.[id];
    return dev?.name || id;
  }

  _targetLabel(target = {}) {
    const labels = [
      ...(target.groups || []).map(id => this._groupLabel(id)),
      ...(target.devices || []).map(id => this._deviceLabel(id)),
    ];
    return labels.length ? labels.join(", ") : this._t("sensorAlerts.validation.selectTarget");
  }

  _recentAlertSettings() {
    const settings = this._status?.settings || {};
    const recent = settings.recent_alerts && typeof settings.recent_alerts === "object"
      ? settings.recent_alerts
      : {};
    return {
      max_entries: Number(recent.max_entries ?? 100),
      retention_days: Number(recent.retention_days ?? 30),
    };
  }

  _formatRecentAlertTime(value) {
    const raw = String(value || "").trim();
    if (!raw) return this._t("common.unknown");
    const date = new Date(raw);
    if (Number.isNaN(date.getTime())) return this._t("common.unknown");
    const locale = this.language || undefined;
    const timeZone = this.hass?.config?.time_zone;
    const now = new Date();
    const dateKey = formatLocalDate(date, { language: locale, timeZone, isoLike: true, fallback: "" });
    const nowKey = formatLocalDate(now, { language: locale, timeZone, isoLike: true, fallback: "" });
    const dayNumber = value => Date.parse(`${value}T12:00:00Z`);
    const dayDelta = Math.round((dayNumber(nowKey) - dayNumber(dateKey)) / 86400000);
    const time = formatTime(date, {
      language: locale,
      clockFormat: this.clockFormat,
      timeZone,
      fallback: this._t("common.unknown"),
    });
    if (dayDelta === 0) return this._t("sensorAlerts.recent.timeToday", { time });
    if (dayDelta === 1) return this._t("sensorAlerts.recent.timeYesterday", { time });
    const day = formatLocalDate(date, {
      language: locale,
      timeZone,
      month: "short",
      day: "numeric",
      fallback: this._t("common.unknown"),
    });
    return this._t("sensorAlerts.recent.timeDate", { date: day, time });
  }

  _defaultSettings() {
    return this._status?.settings || {};
  }

  _allManagedCandidates() {
    const managed = this._entities?.managed || {};
    return Object.values(managed).flat();
  }

  _allBinaryCandidates() {
    const binary = this._entities?.binary || {};
    return Object.values(binary).flat();
  }

  _allZones() {
    return Array.isArray(this._entities?.zones) ? this._entities.zones : [];
  }

  _managedById(sensorId) {
    return this._allManagedCandidates().find(row => row.sensor_id === sensorId);
  }

  _binaryByEntity(entityId) {
    return this._allBinaryCandidates().find(row => row.entity_id === entityId);
  }

  _zoneById(zoneId) {
    return this._allZones().find(row => row.zone_id === zoneId);
  }

  _sourceName() {
    return isZoneSource(this._form.source)
      ? this._t("sensorAlerts.sources.zone")
      : isMonitoringSource(this._form.source)
      ? this._t("sensorAlerts.sources.binary")
      : this._t("sensorAlerts.sources.managed");
  }

  _sourceDescription(source) {
    if (isZoneSource(source)) return this._t("sensorAlerts.sourceDescriptions.zone");
    if (isMonitoringSource(source)) return this._t("sensorAlerts.sourceDescriptions.binary");
    return this._t("sensorAlerts.sourceDescriptions.managed");
  }

  _selectionDescription(source) {
    if (isZoneSource(source)) return this._t("sensorAlerts.selection.zonesHelp");
    if (isMonitoringSource(source)) return this._t("sensorAlerts.selection.binaryHelp");
    return this._t("sensorAlerts.selection.managedHelp");
  }

  _scheduleDescription(mode) {
    const normalized = ["always", "scheduled", "disabled"].includes(String(mode || "").toLowerCase())
      ? String(mode || "").toLowerCase()
      : "always";
    return this._t(`sensorAlerts.scheduleDescriptions.${normalized}`);
  }

  _selectedSensorNames() {
    if (isZoneSource(this._form.source)) {
      const zones = (this._form.zones || []).map(id => this._zoneById(id)?.name || id);
      if (zones.length <= 2) return zones.join(", ");
      return this._t("sensorAlerts.summary.zoneCount", { count: zones.length });
    }
    const ids = isMonitoringSource(this._form.source) ? (this._form.entities || []) : (this._form.sensors || []);
    const names = ids.map(id => {
      const row = isMonitoringSource(this._form.source) ? this._binaryByEntity(id) : this._managedById(id);
      return row?.friendly_name || id;
    });
    if (names.length <= 2) return names.join(", ");
    return this._t("sensorAlerts.summary.sensorCount", { count: names.length });
  }

  _severityLabel(value) {
    return this._t(`sensorAlerts.severity.${normalizeSeverity(value)}`);
  }

  _severityBadgeLabel(value) {
    return this._severityLabel(value);
  }

  _inferSeverityFromSelection(source, selection = {}) {
    if (isMonitoringSource(source)) {
      const classes = (selection.entities || []).map(entityId => {
        const row = this._binaryByEntity(entityId);
        return String(row?.device_class || "unknown").toLowerCase();
      });
      return highestSeverity(classes.map(deviceClass => BINARY_SEVERITY_BY_CLASS[deviceClass] || "warning"));
    }
    const types = (selection.sensors || []).map(sensorId => {
      const row = this._managedById(sensorId);
      return String(row?.sensor_type || "unknown").toLowerCase();
    });
    return highestSeverity(types.map(sensorType => MANAGED_SEVERITY_BY_TYPE[sensorType] || "warning"));
  }

  _setSeverity(value) {
    this._patchForm({
      severity: normalizeSeverity(value),
      severity_auto: false,
    });
  }

  _summary() {
    const sensors = this._selectedSensorNames() || this._t("sensorAlerts.summary.noSensorsSelected");
    const targets = this._targetLabel(this._form.target || {});
    const severity = this._severityLabel(this._form.severity || "warning");
    return isMonitoringSource(this._form.source)
      ? this._t("sensorAlerts.summary.binarySensorWithSeverity", { sensors, targets, severity })
      : isZoneSource(this._form.source)
      ? this._t("sensorAlerts.summary.zoneWithSeverity", { sensors, targets, severity })
      : this._t("sensorAlerts.summary.managedSensorWithSeverity", { sensors, targets, severity });
  }

  _validForm() {
    const hasName = String(this._form.name || "").trim();
    const source = normalizeSource(this._form.source || MANAGED_SOURCE);
    const hasSensors = isZoneSource(this._form.source)
      ? (this._form.zones || []).length > 0
      : isMonitoringSource(this._form.source)
      ? (this._form.entities || []).length > 0
      : (this._form.sensors || []).length > 0;
    const target = this._form.target || {};
    const hasTargets = (target.groups || []).length > 0 || (target.devices || []).length > 0;
    const cooldown = Number(this._form.cooldown_seconds ?? 60);
    return Boolean(
      hasName &&
      [MANAGED_SOURCE, MONITORING_SOURCE, ZONE_SOURCE].includes(source) &&
      hasSensors &&
      hasTargets &&
      SEVERITY_ORDER.includes(normalizeSeverity(this._form.severity)) &&
      Number.isFinite(cooldown) && cooldown >= 0 && cooldown <= 86400 &&
      this._scheduleValid(this._form.schedule)
    );
  }

  _formErrors() {
    const errors = [];
    if (!String(this._form.name || "").trim()) errors.push(this._t("sensorAlerts.validation.ruleNameRequired"));
    const hasSensors = isZoneSource(this._form.source)
      ? (this._form.zones || []).length > 0
      : isMonitoringSource(this._form.source)
      ? (this._form.entities || []).length > 0
      : (this._form.sensors || []).length > 0;
    if (!hasSensors) errors.push(this._t(isZoneSource(this._form.source) ? "sensorAlerts.validation.selectZone" : "sensorAlerts.validation.selectSensor"));
    const target = this._form.target || {};
    if (!this._form.owner_device_id && !(target.groups || []).length && !(target.devices || []).length) errors.push(this._t("sensorAlerts.validation.selectTarget"));
    const cooldown = Number(this._form.cooldown_seconds ?? 60);
    if (!Number.isFinite(cooldown) || cooldown < 0 || cooldown > 86400) errors.push(this._t("sensorAlerts.validation.invalidCooldown"));
    if (!this._scheduleValid(this._form.schedule)) errors.push(this._t("sensorAlerts.validation.invalidSchedule"));
    return errors;
  }

  _scheduleValid(scheduleValue) {
    const schedule = normalizeSchedule(scheduleValue);
    if (schedule.mode !== "scheduled") return true;
    const win = schedule.windows[0] || {};
    return Boolean(isValidTime(win.start) && isValidTime(win.end) && (win.days || []).length);
  }

  _defaultTarget() {
    const groups = this._groups();
    let defaultGroup = this._defaultSettings().default_group;
    // Security Admin has nobody in it until an administrator has a phone.
    if ((defaultGroup || "security_admin") === "security_admin" && alertTarget(this.config).group === "all"
      && groups.some(group => group.id === "all")) defaultGroup = "all";
    if (defaultGroup && groups.some(group => group.id === defaultGroup)) return { groups: [defaultGroup], devices: [] };
    if (groups.some(group => group.id === "security_admin")) return { groups: ["security_admin"], devices: [] };
    if (groups.some(group => group.id === "all")) return { groups: ["all"], devices: [] };
    if (groups.length) return { groups: [groups[0].id], devices: [] };
    const enabledDevice = this._devices().find(device => device.enabled);
    return { groups: [], devices: enabledDevice ? [enabledDevice.id] : [] };
  }

  _defaultSchedule() {
    return normalizeSchedule({
      mode: "always",
      timezone: "",
      windows: [],
    });
  }

  _openAdd() {
    const settings = this._defaultSettings();
    this._editing = false;
    this._form = {
      id: "",
      name: "",
      enabled: true,
      source: MANAGED_SOURCE,
      sensors: [],
      entities: [],
      zones: [],
      event_types: ["any"],
      camera_channel_filters: {},
      active_states: ["on"],
      clear_states: ["off"],
      schedule: this._defaultSchedule(),
      cooldown_seconds: Number(settings.default_cooldown_seconds ?? 60),
      target: this._defaultTarget(),
      severity: normalizeSeverity(settings.default_severity || "warning"),
      severity_auto: true,
      mode_filter: { enabled: false, modes: [] },
      alert_only: false,
    };
    this._dialog = "rule";
    this._feedback = null;
  }

  _openEdit(rule) {
    const source = normalizeSource(this._ruleSource(rule));
    const selection = normalizeRuleSelection(rule, source);
    const sensors = selection.sensors;
    const entities = selection.entities;
    const zones = selection.zones;
    const allAlertOnly = source === MANAGED_SOURCE && sensors.length > 0 && sensors.every(id => this._managedById(id)?.zone_key === ALERT_ONLY_ZONE);
    this._editing = true;
    this._form = {
      id: rule.id || "",
      owner_device_id: rule.owner_device_id,
      revision: rule.revision,
      expires_at: rule.expires_at || null,
      name: rule.name || rule.label || "",
      enabled: rule.enabled !== false,
      source,
      sensors,
      entities,
      zones,
      event_types: unique(rule.event_types || ["any"]),
      camera_channel_filters: clone(rule.camera_channel_filters || {}),
      active_states: unique(rule.active_states || ["on"]),
      clear_states: unique(rule.clear_states || ["off"]),
      schedule: normalizeSchedule(rule.schedule),
      cooldown_seconds: Number(rule.cooldown_seconds ?? 60),
      target: clone(rule.targets || rule.target || this._defaultTarget()),
      severity: normalizeSeverity(rule.severity || this._inferSeverityFromSelection(source, { sensors, entities })),
      severity_auto: false,
      fire_ha_event: rule.fire_ha_event !== false,
      mode_filter: clone(rule.mode_filter || { enabled: false, modes: [] }),
      alert_only: allAlertOnly,
    };
    this._dialog = "rule";
    this._feedback = null;
  }

  _closeDialog() {
    this._dialog = null;
    this._sensorDraft = { sensors: [], entities: [] };
    this._zoneDraft = { zones: [] };
    this._targetDraft = { groups: [], devices: [] };
    this._sensorSearch = "";
    this._confirmMove = null;
    this._saving = false;
  }

  _patchForm(patch) {
    this._form = { ...this._form, ...patch };
  }

  _changeSource(source) {
    const normalized = normalizeSource(source);
    if (normalized === this._form.source) return;
    this._patchForm({
      source: normalized,
      sensors: [],
      entities: [],
      zones: [],
      severity: "warning",
      severity_auto: true,
      alert_only: false,
    });
  }

  _openSensorPicker() {
    this._sensorDraft = {
      sensors: [...(this._form.sensors || [])],
      entities: [...(this._form.entities || [])],
    };
    this._sensorSearch = "";
    this._dialog = "sensors";
  }

  _openZonePicker() {
    this._zoneDraft = { zones: [...(this._form.zones || [])] };
    this._sensorSearch = "";
    this._dialog = "zones";
  }

  _openTargetPicker() {
    this._targetDraft = clone(this._form.target || { groups: [], devices: [] });
    this._dialog = "targets";
  }

  _toggleDraftSensor(id) {
    if (isMonitoringSource(this._form.source)) {
      const current = new Set(this._sensorDraft.entities || []);
      current.has(id) ? current.delete(id) : current.add(id);
      this._sensorDraft = { ...this._sensorDraft, entities: [...current] };
    } else {
      const current = new Set(this._sensorDraft.sensors || []);
      current.has(id) ? current.delete(id) : current.add(id);
      this._sensorDraft = { ...this._sensorDraft, sensors: [...current] };
    }
  }

  _toggleDraftZone(id) {
    const current = new Set(this._zoneDraft.zones || []);
    current.has(id) ? current.delete(id) : current.add(id);
    this._zoneDraft = { zones: [...current] };
  }

  _saveSensorSelection() {
    const next = {
      sensors: [...(this._sensorDraft.sensors || [])],
      entities: [...(this._sensorDraft.entities || [])],
    };
    if (this._form.severity_auto !== false) {
      next.severity = this._inferSeverityFromSelection(this._form.source, next);
      next.severity_auto = true;
    }
    this._patchForm(next);
    this._dialog = "rule";
  }

  _saveZoneSelection() {
    this._patchForm({ zones: [...(this._zoneDraft.zones || [])] });
    this._dialog = "rule";
  }

  _toggleDraftTarget(kind, id) {
    const current = new Set(this._targetDraft[kind] || []);
    current.has(id) ? current.delete(id) : current.add(id);
    this._targetDraft = { ...this._targetDraft, [kind]: [...current] };
  }

  _saveTargets() {
    this._patchForm({ target: clone(this._targetDraft) });
    this._dialog = "rule";
  }

  async _toggleEnabled() {
    if (this._saving || this._dialog) return;
    const previous = this._status?.enabled !== false;
    const next = !previous;
    this._status = { ...(this._status || {}), enabled: next };
    this._saving = true;
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true,
      composed: true,
      detail: {
        section: "sensor_alerts",
        data: { enabled: next },
        onSuccess: () => { this._saving = false; },
        onError: () => {
          this._status = { ...(this._status || {}), enabled: previous };
          this._saving = false;
        },
        onDiscard: () => {
          this._status = { ...(this._status || {}), enabled: previous };
          this._saving = false;
        },
      },
    }));
  }

  async _toggleRule(rule, enabled) {
    if (this._saving || this._dialog) return;
    await this._saveRuleQuiet({ ...rule, enabled });
  }

  async _saveRuleQuiet(rule) {
    this._error = null;
    this._saving = true;
    try {
      if (rule.owner_device_id) {
        await this._deviceMutation("update", rule);
        await this._load();
        return;
      }
      await new Promise((resolve, reject) => {
        this.dispatchEvent(new CustomEvent("config-update", {
          bubbles: true,
          composed: true,
          detail: {
            section: "sensor_alerts",
            data: { action: "upsert_rule", rule },
            command: true,
            onSuccess: resolve,
            onError: reject,
            onDiscard: () => reject(Object.assign(new Error("discarded"), { discarded: true })),
          },
        }));
      });
      await this._load();
    } catch (error) {
      if (!error?.discarded) this._error = this._errorMessage(error);
    } finally {
      this._saving = false;
    }
  }

  async _saveRule(confirmMove = false) {
    if (!this._validForm() || this._saving) return;
    const baseId = this._form.id || `alert_${slugify(this._form.name)}_${Date.now().toString(36)}`;
    this._form = { ...this._form, id: baseId };
    const rule = {
      id: baseId,
      name: String(this._form.name || "").trim(),
      enabled: this._form.enabled !== false,
      source: normalizeSource(this._form.source),
      source_type: isZoneSource(this._form.source) ? "zone" : "sensor",
      cooldown_seconds: Number(this._form.cooldown_seconds || 0),
      severity: normalizeSeverity(this._form.severity || "warning"),
      target: clone(this._form.target || {}),
      targets: clone(this._form.target || {}),
      schedule: normalizeSchedule(this._form.schedule),
      mode_filter: clone(this._form.mode_filter || { enabled: false, modes: [] }),
      fire_ha_event: this._form.fire_ha_event !== false,
      expires_at: this._form.expires_at || null,
      ...(Object.hasOwn(this._form, "expires_at_local") ? {expires_at_local: this._form.expires_at_local} : {}),
      ...(this._form.owner_device_id ? {owner_device_id: this._form.owner_device_id, revision: this._form.revision} : {}),
    };
    if (isZoneSource(rule.source)) {
      rule.zone_ids = unique(this._form.zones || []);
      rule.zones = unique(this._form.zones || []);
      rule.source = MANAGED_SOURCE;
    } else if (isMonitoringSource(rule.source)) {
      rule.entities = unique(this._form.entities || []);
      rule.entity_ids = unique(this._form.entities || []);
      rule.sensor_ids = unique(this._form.entities || []);
      rule.active_states = unique(this._form.active_states || ["on"]);
      rule.clear_states = unique(this._form.clear_states || ["off"]);
    } else {
      rule.sensors = unique(this._form.sensors || []);
      rule.sensor_ids = unique(this._form.sensors || []);
      rule.event_types = unique(this._form.event_types || ["any"]);
      rule.camera_channel_filters = Object.fromEntries(Object.entries(this._form.camera_channel_filters || {})
        .filter(([sensorId]) => rule.sensor_ids.includes(sensorId)));
    }
    await this._saveRulePayload(rule, {
      alert_only: this._form.source === MANAGED_SOURCE && this._form.alert_only,
      confirm_move_from_zones: confirmMove,
    });
  }

  async _saveRulePayload(rule, options = {}) {
    this._error = null;
    if (rule?.id && this._form) {
      this._form = { ...this._form, id: rule.id };
    }
    this._saving = true;
    const draft = {
      dialog: this._dialog,
      form: this._form ? clone({ ...this._form, id: rule.id }) : { id: rule.id },
      error: this._error,
      confirmMove: this._confirmMove,
      sensorDraft: this._sensorDraft ? clone(this._sensorDraft) : undefined,
      zoneDraft: this._zoneDraft ? clone(this._zoneDraft) : undefined,
      targetDraft: this._targetDraft ? clone(this._targetDraft) : undefined,
    };
    const reopen = (remembered, error) => {
      this._dialog = remembered?.dialog ?? "rule";
      this._form = remembered?.form ? clone(remembered.form) : this._form;
      if (remembered?.sensorDraft) this._sensorDraft = clone(remembered.sensorDraft);
      if (remembered?.zoneDraft) this._zoneDraft = clone(remembered.zoneDraft);
      if (remembered?.targetDraft) this._targetDraft = clone(remembered.targetDraft);
      this._saving = false;
      this._handleRuleSaveError(error);
    };
    const close = () => { this._closeDialog(); };

    if (rule.owner_device_id) {
      void submitDialogMutation({
        draft,
        close,
        reopen,
        dispatch: () => this._deviceMutation("update", rule).then(async () => {
          this._saving = false;
          this._feedback = options.quiet ? null : this._t("sensorAlerts.saved");
          try {
            await this._load();
          } catch (error) {
            this._error = this._errorMessage(error);
          }
        }),
      }).catch(() => {});
      return;
    }
    const data = { action: "upsert_rule", rule };
    if (Object.prototype.hasOwnProperty.call(options, "alert_only")) data.alert_only = options.alert_only;
    if (options.confirm_move_from_zones) data.confirm_move_from_zones = true;
    submitDialogMutation({
      draft,
      close,
      reopen,
      dispatch: ({ onError, onDiscard }) => {
        this.dispatchEvent(new CustomEvent("config-update", {
          bubbles: true,
          composed: true,
          detail: {
            section: "sensor_alerts",
            data,
            command: true,
            onSuccess: async () => {
              this._saving = false;
              this._feedback = options.quiet ? null : this._t("sensorAlerts.saved");
              await this._load();
            },
            onError,
            onDiscard: () => { this._saving = false; },
          },
        }));
      },
    });
  }

  _handleRuleSaveError(err) {
    const message = formatApiError(err);
    if (message === "confirm_move_from_zones_required" || err?.body?.error === "confirm_move_from_zones_required") {
      this._confirmMove = err.body || { sensors: [] };
      this._dialog = "confirm";
    } else {
      this._error = this._errorMessage(err);
    }
  }

  async _deleteRule(rule) {
    if (!(await rubiseConfirm(this, this._t("sensorAlerts.confirmDelete"), { danger: true }))) return;
    this._saving = true;
    if (rule.owner_device_id) {
      try {
        await this._deviceMutation("delete", rule);
        await this._load();
      } catch (err) {
        this._error = this._errorMessage(err);
      } finally {
        this._saving = false;
      }
      return;
    }
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true,
      composed: true,
      detail: {
        section: "sensor_alerts",
        data: { action: "delete_rule", id: rule.id },
        command: true,
        onSuccess: async () => {
          this._saving = false;
          await this._load();
        },
        onError: err => {
          this._saving = false;
          this._error = this._errorMessage(err);
        },
        onDiscard: () => { this._saving = false; },
      },
    }));
  }

  async _testRule(rule) {
    if (this._testingRuleIds.has(rule.id)) return;
    this._testingRuleIds = new Set([...this._testingRuleIds, rule.id]);
    this._feedback = null;
    this._error = null;
    try {
      if (rule.owner_device_id) {
        await this._deviceMutation("test", rule);
        this._feedback = `${this._t("sensorAlerts.actions.test")} · ${this._t("common.states.pending")}`;
        return;
      }
      const result = await this.hass.callApi("POST", "home_alarm/sensor_alerts/test", { id: rule.id });
      this._feedback = result?.uncertain
        ? this._t("sensorAlerts.testOutcomeUnknown", {
            accepted: Number(result.accepted_count || 0),
            uncertain: Number(result.uncertain_count || 0),
          })
        : result?.partial
        ? this._t("sensorAlerts.testPartial", {
            accepted: Number(result.accepted_count || 0),
            failed: Number(result.failed_count || 0),
          })
        : result?.would_fire_now === false
        ? this._t("sensorAlerts.testWouldNotFireNow")
        : this._t("sensorAlerts.alertSentCount", {
            count: Number(result?.accepted_count || result?.target_count || 0),
          });
    } catch (err) {
      this._error = this._testDeliveryErrorMessage(err);
    } finally {
      const pending = new Set(this._testingRuleIds);
      pending.delete(rule.id);
      this._testingRuleIds = pending;
    }
  }

  _renderRulesBySource(source) {
    const rules = (this._status?.rules || []).filter(rule => {
      return this._ruleSource(rule) === source;
    });
    if (!rules.length) return html``;
    const title = isMonitoringSource(source)
      ? this._t("sensorAlerts.sections.binary")
      : this._t("sensorAlerts.sections.managed");
    return html`
      <ha-card>
        <div class="section-title">${title}</div>
        ${rules.map(rule => this._renderRuleRow(rule, source))}
      </ha-card>
    `;
  }

  _ruleLifecycleState(rule) {
    const suspension = rule?.dependency_suspension;
    if (rule?.expires_at && (!Number.isFinite(Date.parse(rule.expires_at)) || Date.parse(rule.expires_at) <= Date.now())) return "expired";
    if (rule?.enabled === false) return "user_disabled";
    if (suspension?.requires_manual_retarget) return "needs_attention";
    if (suspension) return "temporarily_suspended";
    return "enabled";
  }

  _renderRuleLifecycleSection(state, rules) {
    if (!rules.length) return html``;
    return html`
      <ha-card>
        <div class="section-title">${state === "expired" ? this._deviceAlertLabel("deviceAlertsExpired") : this._t(`sensorAlerts.lifecycle.sections.${state}`)}</div>
        ${state === "expired" ? "" : html`<div class="info-box">${this._t(`sensorAlerts.lifecycle.descriptions.${state}`)}</div>`}
        ${rules.map(rule => this._renderRuleRow(rule, this._ruleSource(rule)))}
      </ha-card>
    `;
  }

  _renderRulesList() {
    const rules = this._status?.rules || [];
    if (!rules.length) return html`
      <ha-card>
        <div class="section-head">
          <div class="section-title">${this._t("sensorAlerts.tabs.rules")}</div>
          <div class="section-actions">
            <rubise-button dense @click=${() => this.requestPanelRefresh("manual")} title=${this._t("sensorAlerts.actions.refreshHelp")}>${this._t("common.refresh")}</rubise-button>
          </div>
        </div>
        <div class="info-box">${this._t("sensorAlerts.help.rulesIntro")}</div>
      </ha-card>
      ${this._renderEmpty()}
    `;
    const states = ["enabled", "temporarily_suspended", "user_disabled", "expired", "needs_attention"];
    return html`
      <ha-card>
        <div class="section-head">
          <div class="section-title">${this._t("sensorAlerts.tabs.rules")}</div>
          <div class="section-actions">
            <rubise-button dense @click=${() => this.requestPanelRefresh("manual")} title=${this._t("sensorAlerts.actions.refreshHelp")}>${this._t("common.refresh")}</rubise-button>
          </div>
        </div>
        <div class="info-box">${this._t("sensorAlerts.help.rulesIntro")}</div>
      </ha-card>
      ${states.map(state => this._renderRuleLifecycleSection(state, rules.filter(rule => this._ruleLifecycleState(rule) === state)))}
    `;
  }
  _renderActiveAlerts() {
    const alerts = this._status?.recent_alerts || [];
    return html`
      <ha-card>
        <div class="section-head">
          <div class="section-title">${this._t("sensorAlerts.tabs.active")}</div>
          <div class="section-actions">
            <rubise-button dense ?disabled=${!alerts.length} @click=${this._clearRecentAlerts}>
              ${this._t("sensorAlerts.recent.clear")}
            </rubise-button>
          </div>
        </div>
        <div class="info-box">${this._t("sensorAlerts.help.recentAlerts")}</div>
        ${alerts.length ? alerts.map(alert => html`
          <div class="row">
            <div>
              <div class="name">${alert.rule_name || alert.rule_id || this._t("sensorAlerts.title")}</div>
              <div class="meta">
                ${(alert.sensor_name || alert.sensor_id || "")}
                ${alert.zone_names?.length ? ` · ${alert.zone_names.join(", ")}` : ""}
                · ${this._severityLabel(alert.severity)}
                · ${this._targetLabel(alert.targets || {})}
                · ${this._formatRecentAlertTime(alert.ts)}
              </div>
            </div>
          </div>
        `) : html`
          <div class="empty">
            <strong>${this._t("sensorAlerts.empty.noRecentAlertsTitle")}</strong>
            ${this._t("sensorAlerts.empty.noRecentAlertsBody")}
          </div>
        `}
      </ha-card>
    `;
  }

  async _updateSettings(patch) {
    const previous = this._status?.settings || {};
    const settings = { ...previous, ...patch };
    this._status = { ...(this._status || {}), settings };
    const restore = () => {
      // Undo only this edit; a later one may already be on screen.
      const current = { ...(this._status?.settings || {}) };
      for (const key of Object.keys(patch)) {
        if (current[key] === settings[key]) current[key] = previous[key];
      }
      this._status = { ...(this._status || {}), settings: current };
    };
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true,
      composed: true,
      detail: {
        section: "sensor_alerts",
        data: { settings },
        onError: error => {
          restore();
          this._error = this._errorMessage(error);
        },
        onDiscard: restore,
      },
    }));
  }

  _updateRecentAlertSetting(field, value) {
    const raw = String(value ?? "").trim();
    if (!raw) {
      this._error = this._t("sensorAlerts.recent.invalidSettings");
      return;
    }
    const number = Number(raw);
    const limits = field === "max_entries"
      ? { min: 10, max: 1000 }
      : { min: 1, max: 365 };
    if (!Number.isInteger(number) || number < limits.min || number > limits.max) {
      this._error = this._t("sensorAlerts.recent.invalidSettings");
      return;
    }
    this._error = null;
    const current = this._recentAlertSettings();
    this._updateSettings({ recent_alerts: { ...current, [field]: number } });
  }

  async _clearRecentAlerts() {
    const alerts = this._status?.recent_alerts || [];
    if (!alerts.length) return;
    if (!await rubiseConfirm(this, this._t("sensorAlerts.recent.clearConfirmBody"))) return;
    this._error = null;
    try {
      const status = await this.hass.callApi("POST", "home_alarm/sensor_alerts/clear_recent", {});
      this._status = status;
      this._feedback = this._t("sensorAlerts.recent.clearSuccess");
    } catch (err) {
      this._error = this._errorMessage(err);
    }
  }

  _renderSettings() {
    const settings = this._status?.settings || {};
    const recentSettings = this._recentAlertSettings();
    return html`
      <ha-card>
        <div class="section-title">${this._t("sensorAlerts.tabs.settings")}</div>
        <div class="modal-body">
          <div class="summary-box">${this._t("sensorAlerts.settings.description")}</div>
          <div class="settings-grid">
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.fields.defaultGroup")}</div>
              <select class="ha-select" .value=${settings.default_group || "security_admin"} @change=${e => this._updateSettings({ default_group: e.target.value })}>
                ${this._groups().map(group => html`<option value=${group.id} ?selected=${String(group.id) === String(settings.default_group || "security_admin")}>${group.label}</option>`)}
              </select>
              <div class="field-help">${this._t("sensorAlerts.settings.defaultGroupHelp")}</div>
            </div>
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.settings.defaultSeverity")}</div>
              <select class="ha-select" .value=${normalizeSeverity(settings.default_severity || "warning")} @change=${e => this._updateSettings({ default_severity: e.target.value })}>
                ${SEVERITY_ORDER.map(severity => html`<option value=${severity} ?selected=${String(severity) === String(normalizeSeverity(settings.default_severity || "warning"))}>${this._severityLabel(severity)}</option>`)}
              </select>
              <div class="field-help">${this._t("sensorAlerts.settings.defaultSeverityHelp")}</div>
            </div>
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.settings.defaultCooldown")}</div>
              <input type="number" min="0" max="86400" .value=${String(settings.default_cooldown_seconds ?? 60)} @change=${e => this._updateSettings({ default_cooldown_seconds: Number(e.target.value || 0) })}>
              <div class="field-help">${this._t("sensorAlerts.settings.defaultCooldownHelp")}</div>
            </div>
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.schedule.timezone")}</div>
              <div class="field-help">${this._t("recipes.time.automaticTimezone", { timezone: this.hass?.config?.time_zone || "UTC" })}</div>
            </div>
          </div>
          <div class="recent-settings">
            <div>
              <div class="recent-settings-title">${this._t("sensorAlerts.recent.retentionTitle")}</div>
              <div class="recent-settings-description">${this._t("sensorAlerts.recent.retentionDescription")}</div>
              <div class="field-help">${this._t("sensorAlerts.recent.notAlarmHistory")}</div>
            </div>
            <div class="settings-grid">
              <div class="field">
                <div class="field-label">${this._t("sensorAlerts.recent.retentionDays")}</div>
                <input
                  type="number"
                  min="1"
                  max="365"
                  .value=${String(recentSettings.retention_days)}
                  @change=${e => this._updateRecentAlertSetting("retention_days", e.target.value)}
                >
                <div class="field-help">${this._t("sensorAlerts.recent.retentionDaysHelp")}</div>
              </div>
              <div class="field">
                <div class="field-label">${this._t("sensorAlerts.recent.maxEntries")}</div>
                <input
                  type="number"
                  min="10"
                  max="1000"
                  .value=${String(recentSettings.max_entries)}
                  @change=${e => this._updateRecentAlertSetting("max_entries", e.target.value)}
                >
                <div class="field-help">${this._t("sensorAlerts.recent.maxEntriesHelp")}</div>
              </div>
            </div>
          </div>
          <label class="selector-line">
            <div>
              <div class="selector-label">${this._t("sensorAlerts.fields.fireEvents")}</div>
              <div class="selector-count">${this._t("sensorAlerts.settings.fireEventsHelp")}</div>
            </div>
            <ha-switch .checked=${settings.fire_events !== false} @change=${e => this._updateSettings({ fire_events: e.target.checked })}></ha-switch>
          </label>
        </div>
      </ha-card>
    `;
  }

  _ruleSource(rule) {
    const merge = (...collections) => unique(
      collections.flatMap(collection => Array.isArray(collection) ? collection : []),
    );
    const zoneIds = merge(rule?.zone_ids, rule?.zones);
    const entityIds = merge(rule?.entity_ids, rule?.entities);
    const sensorIds = merge(rule?.sensor_ids, rule?.sensors);
    if (rule?.source_type === "zone" || rule?.type === "zone" || isZoneSource(rule?.source) || zoneIds.length) return ZONE_SOURCE;
    if (isMonitoringSource(rule?.source) || rule?.type === "binary_sensor" || entityIds.length) return MONITORING_SOURCE;
    if (rule?.source === MANAGED_SOURCE || rule?.type === "sensor" || sensorIds.length) return MANAGED_SOURCE;
    return "unsupported";
  }

  _scheduleLabel(rule) {
    const schedule = normalizeSchedule(rule.schedule);
    if (schedule.mode === "disabled") return this._t("sensorAlerts.schedule.disabled");
    if (schedule.mode !== "scheduled") return this._t("sensorAlerts.schedule.always");
    const win = schedule.windows[0] || {};
    return this._t("sensorAlerts.schedule.scheduledRange", { start: win.start || "--:--", end: win.end || "--:--" });
  }

  _sourceBadge(source) {
    if (source === ZONE_SOURCE) return this._t("sensorAlerts.sourceTypes.zoneRule");
    if (isMonitoringSource(source)) return this._t("sensorAlerts.sourceTypes.binaryRule");
    return this._t("sensorAlerts.sourceTypes.sensorRule");
  }

  _selectionLabel(rule, source) {
    const selection = normalizeRuleSelection(rule, source);
    if (source === ZONE_SOURCE) {
      const names = selection.zones.map(id => this._zoneById(id)?.name || id);
      if (names.length <= 2) return names.join(", ");
      return this._t("sensorAlerts.summary.zoneCount", { count: names.length });
    }
    if (isMonitoringSource(source)) {
      const names = selection.entities.map(id => this._binaryByEntity(id)?.friendly_name || id);
      if (names.length <= 2) return names.join(", ");
      return this._t("sensorAlerts.summary.sensorCount", { count: names.length });
    }
    const names = selection.sensors.map(id => this._managedById(id)?.friendly_name || id);
    if (names.length <= 2) return names.join(", ");
    return this._t("sensorAlerts.summary.sensorCount", { count: names.length });
  }

  _linkedReactionLabels(ruleId) {
    const reactions = this.config?.sensor_manager?.recipes?.alarm_reactions;
    return (Array.isArray(reactions) ? reactions : [])
      .filter(reaction => reaction && Array.isArray(reaction.sensor_alert_rule_ids)
        && reaction.sensor_alert_rule_ids.includes(ruleId))
      .map(reaction => reaction.label || reaction.id);
  }

  _renderRuleRow(rule, source) {
    const targetLabel = this._targetLabel(rule.targets || rule.target || {});
    const ruleSensors = normalizeRuleSelection(rule, source).sensors;
    const isAlertOnly = source === MANAGED_SOURCE && ruleSensors.some(id => this._managedById(id)?.zone_key === ALERT_ONLY_ZONE);
    const severity = normalizeSeverity(rule.severity || "warning");
    const selectionLabel = this._selectionLabel(rule, source);
    const warnings = Array.isArray(rule.warnings) ? rule.warnings : [];
    const suspension = rule.dependency_suspension && typeof rule.dependency_suspension === "object" ? rule.dependency_suspension : null;
    const missingNames = (suspension?.missing_target_ids || []).map(id => this._deviceLabel(id));
    const isTesting = this._testingRuleIds.has(rule.id);
    const linkedReactions = rule.owner_device_id ? [] : this._linkedReactionLabels(rule.id);
    return html`
      <div class="row">
        <div>
          <div class="name">
            ${rule.name || rule.id}
            <span class="badge source">${this._sourceBadge(source)}</span>
            <span class="badge ${severity}">${this._severityBadgeLabel(severity)}</span>
            <span class="badge schedule">${this._scheduleLabel(rule)}</span>
            ${isAlertOnly ? html`<span class="badge alert-only">${this._t("sensorAlerts.alertOnly.badge")}</span>` : ""}
            ${suspension ? html`<span class="badge empty-zone">${this._t(suspension.requires_manual_retarget ? "sensorAlerts.lifecycle.badges.needsAttention" : "sensorAlerts.lifecycle.badges.suspended")}</span>` : ""}
            ${warnings.includes("zone_has_no_sensors") ? html`<span class="badge empty-zone">${this._t("sensorAlerts.zonePicker.emptyBadge")}</span>` : ""}
          </div>
          <div class="meta">
            ${selectionLabel} · ${targetLabel} · ${this._t("sensorAlerts.fields.cooldown")} ${Number(rule.cooldown_seconds ?? 0)}s
            ${warnings.includes("zone_has_no_sensors") ? html`<br>${this._t("sensorAlerts.zonePicker.emptyWarning")}` : ""}
            ${suspension && !missingNames.length && !(suspension.missing_sensor_ids || []).length && !suspension.requires_manual_retarget
              ? html`<br>${this._t("sensorAlerts.lifecycle.noPhone")}`
              : suspension ? html`<br>${this._t("sensorAlerts.lifecycle.blockedBy", { devices: missingNames.join(", ") || this._t("sensorAlerts.lifecycle.unknownDevice") })}` : ""}
            ${linkedReactions.length ? html`<br><span class="linked-reactions">${this._t("sensorAlerts.reactions.runs", { reactions: linkedReactions.join(", ") })}</span>` : ""}
          </div>
        </div>
        <div class="actions">
          <ha-switch
            aria-label=${`${rule.name || rule.id}: ${this._t("sensorAlerts.fields.ruleEnabled")}`}
            .checked=${rule.enabled !== false}
            ?disabled=${this._saving || Boolean(this._dialog)}
            @change=${e => this._toggleRule(rule, e.target.checked)}
          ></ha-switch>
          <rubise-button
            dense
            aria-busy=${isTesting ? "true" : "false"}
            ?disabled=${Boolean(suspension) || isTesting}
            @click=${() => this._testRule(rule)}
          >${this._t("sensorAlerts.actions.test")}${isTesting ? "…" : ""}</rubise-button>
          ${suspension ? html`<rubise-button dense @click=${() => this._navigateTab("devices")}>${this._t("sensorAlerts.lifecycle.openDevices")}</rubise-button>` : ""}
          <rubise-button dense @click=${() => this._openEdit(rule)}>${this._t("common.edit")}</rubise-button>
          <rubise-button dense @click=${() => this._deleteRule(rule)}>${this._t("common.delete")}</rubise-button>
        </div>
      </div>
    `;
  }

  _sourceNameFor(source) {
    if (source === ZONE_SOURCE) return this._t("sensorAlerts.sources.zoneShort");
    return isMonitoringSource(source) ? this._t("sensorAlerts.sources.binaryShort") : this._t("sensorAlerts.sources.managedShort");
  }

  _renderEmpty() {
    return html`
      <ha-card>
        <div class="empty">
          <strong>${this._t("sensorAlerts.empty.noRulesTitle")}</strong>
          ${this._t("sensorAlerts.empty.noRulesBody")}
          <div style="margin-top:12px">
            <rubise-button raised @click=${this._openAdd}>${this._t("sensorAlerts.actions.addSensorAlert")}</rubise-button>
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderMain() {
    const activeTab = this._activeTab || "rules";
    return html`
      <header class="feature-header">
        <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:alert-circle"></ha-icon></div>
        <div class="feature-copy">
          <h1>${this._t("sensorAlerts.title")}</h1>
          <p class="feature-subtitle">${this._t("sensorAlerts.description")}</p>
        </div>
        <div class="header-actions">
          <rubise-context-help-button
            label=${this._t("help.sensorAlerts.openAria")}
            @click=${this._openHelp}
          ></rubise-context-help-button>
          ${activeTab === "device" ? "" : html`
            <rubise-button raised @click=${this._openAdd}>
              <ha-icon slot="icon" icon="mdi:plus"></ha-icon>${this._t("sensorAlerts.actions.addSensorAlert")}
            </rubise-button>
          `}
        </div>
      </header>
      <ha-card class="rubise-card">
        <div class="toolbar" style=${activeTab === "device" ? "display:none" : ""}>
          <label class="enable-block">
            <ha-switch
              .checked=${this._status?.enabled !== false}
              ?disabled=${this._saving || Boolean(this._dialog)}
              @change=${this._toggleEnabled}
            ></ha-switch>
            ${this._t("sensorAlerts.enable")}
          </label>
          <div class="toolbar-actions">
            <span class="rubise-pill ${this._status?.enabled !== false ? "rubise-pill--success" : ""}">
              ${this._status?.enabled !== false ? this._t("common.enabled") : this._t("common.disabled")}
            </span>
          </div>
        </div>
        <div class="tabs" role="tablist">
          ${["rules", "device", "active", "settings"].map(tab => html`
            <button class="tab ${activeTab === tab ? "active" : ""}" role="tab" aria-selected=${activeTab === tab ? "true" : "false"} @click=${() => { this._activeTab = tab; if (tab === "device") this._loadDeviceRules(); if (tab === "active") this._load(); }}>
              ${tab === "device" ? this._deviceAlertLabel("deviceAlertsRules") : this._t(`sensorAlerts.tabs.${tab}`)}
            </button>
          `)}
        </div>
      </ha-card>
      ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
      ${this._feedback ? html`<ha-alert alert-type="success">${this._feedback}</ha-alert>` : ""}
      ${activeTab === "device" ? this._renderDeviceRules() : activeTab === "active" ? this._renderActiveAlerts() : activeTab === "settings" ? this._renderSettings() : this._renderRulesList()}
    `;
  }

  _renderRuleDialog() {
    if (this._dialog !== "rule") return html``;
    const errors = this._formErrors();
    const selectedCount = isZoneSource(this._form.source)
      ? (this._form.zones || []).length
      : isMonitoringSource(this._form.source)
      ? (this._form.entities || []).length
      : (this._form.sensors || []).length;
    const target = this._form.target || {};
    const targetCount = (target.groups || []).length + (target.devices || []).length;
    const schedule = normalizeSchedule(this._form.schedule);
    const win = schedule.windows[0] || { start: "22:00", end: "06:00", days: [...SCHEDULE_DAYS] };
    return html`
      <rubise-dialog open class="alert-dialog" icon="mdi:bell-alert-outline" heading=${this._editing ? this._t("sensorAlerts.dialog.editTitle") : this._t("sensorAlerts.dialog.addTitle")} @closed=${this._closeDialog}>
        <div class="modal-subtitle">${this._t("sensorAlerts.dialog.subtitle")}</div>
          <div class="modal-body">
            ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.fields.ruleName")}</div>
              <input .value=${this._form.name || ""} @input=${e => this._patchForm({ name: e.target.value })}>
            </div>
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.fields.source")}</div>
              <select class="ha-select" .value=${this._form.source || MANAGED_SOURCE} @change=${e => this._changeSource(e.target.value)}>
                <option value=${MANAGED_SOURCE}>${this._t("sensorAlerts.sources.managed")}</option>
                <option value=${ZONE_SOURCE}>${this._t("sensorAlerts.sources.zone")}</option>
                ${this._form.owner_device_id ? "" : html`<option value=${MONITORING_SOURCE}>${this._t("sensorAlerts.sources.binary")}</option>`}
              </select>
              <div class="field-help">${this._sourceDescription(this._form.source)}</div>
            </div>
            <div class="selector-line">
              <div>
                <div class="selector-label">${isZoneSource(this._form.source) ? this._t("sensorAlerts.fields.zones") : this._t("sensorAlerts.fields.sensors")}</div>
                <div class="selector-count">${selectedCount ? this._selectedSensorNames() : this._selectionDescription(this._form.source)}</div>
              </div>
              <rubise-button outlined @click=${isZoneSource(this._form.source) ? this._openZonePicker : this._openSensorPicker}>
                ${isZoneSource(this._form.source) ? this._t("sensorAlerts.actions.selectZones") : this._t("sensorAlerts.actions.selectSensors")}
              </rubise-button>
            </div>
            ${this._form.source === MANAGED_SOURCE && !this._form.owner_device_id ? (this._form.sensors || []).flatMap(sensorId =>
              Object.values(this.config?.camera_registry?.cameras || {}).flatMap(camera => {
                const channels = Object.values(camera.channels || {}).filter(channel => channel.sensor_id === sensorId);
                if (!channels.length) return [];
                const selected = this._form.camera_channel_filters?.[sensorId] || channels.map(channel => channel.channel_id);
                return html`<div class="field"><div class="field-label">${camera.name} · ${this._t("sensorAlerts.cameraChannels")}</div>
                  ${channels.map(channel => html`<label class="selector-line"><span>${channel.name || channel.detection_type}</span>
                    <input type="checkbox" .checked=${selected.includes(channel.channel_id)} @change=${event => {
                      const next = new Set(selected);
                      event.target.checked ? next.add(channel.channel_id) : next.delete(channel.channel_id);
                      this._patchForm({ camera_channel_filters: { ...(this._form.camera_channel_filters || {}), [sensorId]: [...next] } });
                    }}></label>`)}
                </div>`;
              })) : ""}
            <div class="selector-line">
              <div>
                <div class="selector-label">${this._t("sensorAlerts.fields.notify")}</div>
                <div class="selector-count">${this._form.owner_device_id || (targetCount ? this._targetLabel(target) : this._t("sensorAlerts.validation.selectTarget"))}</div>
              </div>
              ${this._form.owner_device_id ? html`<span>${this._form.owner_device_id}</span>` : html`<rubise-button outlined @click=${this._openTargetPicker}>${this._t("sensorAlerts.actions.selectTargets")}</rubise-button>`}
            </div>
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.fields.schedule")}</div>
              <select class="ha-select" .value=${schedule.mode} @change=${e => this._patchForm({ schedule: { ...schedule, mode: e.target.value } })}>
                <option value="always">${this._t("sensorAlerts.schedule.always")}</option>
                <option value="scheduled">${this._t("sensorAlerts.schedule.scheduled")}</option>
                <option value="disabled">${this._t("sensorAlerts.schedule.disabled")}</option>
              </select>
              <div class="field-help">${this._scheduleDescription(schedule.mode)}</div>
              ${schedule.mode === "scheduled" ? html`
                <div class="schedule-grid">
                  <div class="field">
                    <div class="field-label">${this._t("sensorAlerts.schedule.from")}</div>
                    <input type="time" .value=${win.start} @change=${e => this._patchForm({ schedule: { ...schedule, windows: [{ ...win, start: e.target.value }, ...schedule.windows.slice(1)] } })}>
                  </div>
                  <div class="field">
                    <div class="field-label">${this._t("sensorAlerts.schedule.to")}</div>
                    <input type="time" .value=${win.end} @change=${e => this._patchForm({ schedule: { ...schedule, windows: [{ ...win, end: e.target.value }, ...schedule.windows.slice(1)] } })}>
                  </div>
                </div>
                <div class="field-help">${this._t("sensorAlerts.schedule.overnightHelp")}</div>
                <div class="day-grid">
                  ${SCHEDULE_DAYS.map(day => {
                    const selected = new Set(win.days || []);
                    return html`
                      <label class="day-chip">
                        <input type="checkbox" .checked=${selected.has(day)} @change=${e => {
                          const next = new Set(win.days || []);
                          e.target.checked ? next.add(day) : next.delete(day);
                          this._patchForm({ schedule: { ...schedule, windows: [{ ...win, days: [...next] }, ...schedule.windows.slice(1)] } });
                        }}>
                        ${this._t(`history.calendar.weekdays.${day}`)}
                      </label>
                    `;
                  })}
                </div>
                ${schedule.windows.slice(1).map((window, index) => html`
                  <div class="toolbar">
                    <span>${window.start} - ${window.end} · ${window.days.map(day => this._t(`history.calendar.weekdays.${day}`)).join(", ")}</span>
                    <rubise-button @click=${() => {
                      const windows = [...schedule.windows];
                      [windows[0], windows[index + 1]] = [windows[index + 1], windows[0]];
                      this._patchForm({schedule: {...schedule, windows}});
                    }}>${this._t("sensorAlerts.actions.edit")}</rubise-button>
                    <rubise-button @click=${() => this._patchForm({schedule: {...schedule,
                      windows: schedule.windows.filter((_, i) => i !== index + 1)}})}>${this._t("sensorAlerts.actions.delete")}</rubise-button>
                  </div>`)}
                <rubise-button ?disabled=${schedule.windows.length >= 32}
                  @click=${() => this._patchForm({schedule: {...schedule, windows: [...schedule.windows, {...win, days: [...win.days]}]}})}>
                  ${this._deviceAlertLabel("deviceAlertsAdd")}
                </rubise-button>
              ` : ""}
            </div>
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.fields.severity")}</div>
              <select class="ha-select" .value=${normalizeSeverity(this._form.severity || "warning")} @change=${e => this._setSeverity(e.target.value)}>
                ${SEVERITY_ORDER.filter(severity => !this._form.owner_device_id || ["info", "warning", "critical"].includes(severity)).map(severity => html`<option value=${severity} ?selected=${String(severity) === String(normalizeSeverity(this._form.severity || "warning"))}>${this._severityLabel(severity)}</option>`)}
              </select>
              <div class="field-help">${this._t("sensorAlerts.help.severityBehavior")}</div>
            </div>
            <div class="field">
              <div class="field-label">${this._t("sensorAlerts.fields.cooldown")}</div>
              ${this._form.owner_device_id ? html`<input type="number" min="0" max="86400" step="1"
                aria-label=${this._t("sensorAlerts.fields.cooldown")}
                .value=${String(this._form.cooldown_seconds ?? 300)}
                @input=${event => this._patchForm({cooldown_seconds: Number(event.target.value)})}>` : html`
              <select class="ha-select" .value=${String(this._form.cooldown_seconds ?? 60)} @change=${e => this._patchForm({ cooldown_seconds: Number(e.target.value) })}>
                <option value="0">${this._t("sensorAlerts.cooldowns.none")}</option>
                <option value="30">30s</option>
                <option value="60">60s</option>
                <option value="300">5m</option>
                <option value="900">15m</option>
                <option value="3600">1h</option>
              </select>`}
            </div>
            <div class="field">
              <label>${this._deviceAlertLabel("deviceAlertsExpires")} (${this.hass?.config?.time_zone || "UTC"})
                <input type="datetime-local" .value=${this._form.expires_at_local ?? this._expiryLocal(this._form.expires_at)}
                  @change=${event => this._patchForm({expires_at_local: event.target.value})}>
              </label>
            </div>
            ${!this._form.owner_device_id && this._form.source === MANAGED_SOURCE ? html`
              <label class="selector-line">
                <div>
                  <div class="selector-label">${this._t("sensorAlerts.alertOnly.label")}</div>
                  <div class="selector-count">${this._t("sensorAlerts.alertOnly.help")}</div>
                  <div class="field-help">${this._t("sensorAlerts.alertOnly.secondaryHelp")}</div>
                </div>
                <ha-checkbox .checked=${Boolean(this._form.alert_only)} @change=${e => this._patchForm({ alert_only: e.target.checked })}></ha-checkbox>
              </label>
              ${!this._form.alert_only ? html`<div class="field-help">${this._t("sensorAlerts.alertOnly.unassignWhenUnchecked")}</div>` : ""}
            ` : ""}
            <details class="advanced" style=${this._form.owner_device_id ? "display:none" : ""}>
              <summary>${this._t("sensorAlerts.fields.modeFilter")}</summary>
              <div class="advanced-body">
                <label class="enable-block">
                  <ha-switch .checked=${Boolean(this._form.mode_filter?.enabled)} @change=${e => this._patchForm({ mode_filter: { ...(this._form.mode_filter || {}), enabled: e.target.checked } })}></ha-switch>
                  ${this._t("sensorAlerts.fields.onlySpecificModes")}
                </label>
                ${this._modeFilterOptions().map(([mode, cfg]) => {
                  const selected = new Set(this._form.mode_filter?.modes || []);
                  return html`
                    <label class="pick-row">
                      <input type="checkbox" .checked=${selected.has(mode)} @change=${e => {
                        const next = new Set(this._form.mode_filter?.modes || []);
                        e.target.checked ? next.add(mode) : next.delete(mode);
                        this._patchForm({ mode_filter: { ...(this._form.mode_filter || {}), modes: [...next] } });
                      }}>
                      <span>${cfg.label || mode}</span>
                    </label>
                  `;
                })}
              </div>
            </details>
            <div class="summary-box">${this._summary()}</div>
            ${errors.length ? html`<div class="validation">${errors.join(" ")}</div>` : ""}
          </div>
            <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${this._t("common.cancel")}</rubise-button>
            <rubise-button slot="primaryAction" raised aria-busy=${this._saving ? "true" : "false"} ?disabled=${!this._validForm() || this._saving} @click=${() => this._saveRule(false)}>
              ${this._saving ? this._t("common.saving") : this._editing ? this._t("common.save") : this._t("sensorAlerts.actions.addRuleShort")}
            </rubise-button>
      </rubise-dialog>
    `;
  }

  _modeFilterOptions() {
    // Rules can be limited to Disarmed, which is not one of the arm modes.
    const armed = Object.entries(this.config?.modes || {}).filter(([mode]) => mode !== "disarmed");
    return [["disarmed", { label: this._t("common.states.disarmed") }], ...armed];
  }

  _filterRows(rows) {
    const query = String(this._sensorSearch || "").trim().toLowerCase();
    if (!query) return rows;
    return rows.filter(row => {
      const text = [
        row.friendly_name,
        row.name,
        row.sensor_id,
        row.zone_id,
        row.entity_id,
        row.sensor_type,
        row.device_class,
        row.source,
        row.state,
      ].join(" ").toLowerCase();
      return text.includes(query);
    });
  }

  _renderPickerGroup(label, rows, open = false) {
    const filtered = this._filterRows(rows || []);
    if (!filtered.length) return html``;
    return html`
      <details class="picker-group" ?open=${open}>
        <summary>${label} (${filtered.length})</summary>
        ${filtered.map(row => this._renderSensorRow(row))}
      </details>
    `;
  }

  _renderSensorRow(row) {
    const id = isMonitoringSource(this._form.source) ? row.entity_id : row.sensor_id;
    const selected = isMonitoringSource(this._form.source)
      ? (this._sensorDraft.entities || []).includes(id)
      : (this._sensorDraft.sensors || []).includes(id);
    const descriptor = isMonitoringSource(this._form.source)
      ? [row.device_class || this._t("sensorAlerts.fields.unknownBinaryClass"), row.state || "unknown", sourceLabel(row.source)].join(" · ")
      : [row.sensor_type || "unknown", sourceLabel(row.source), row.zone_name || this._t("zones.builtin.unassigned")].join(" · ");
    return html`
      <label class="pick-row">
        <input type="checkbox" .checked=${selected} @change=${() => this._toggleDraftSensor(id)}>
        <span>
          <span class="pick-title">${row.friendly_name || id}</span>
          <span class="pick-meta">${descriptor}${row.alert_only ? ` · ${this._t("sensorAlerts.alertOnly.badge")}` : ""}</span>
        </span>
      </label>
    `;
  }

  _missingSensorSelections() {
    const monitoring = isMonitoringSource(this._form.source);
    const selected = monitoring ? (this._sensorDraft.entities || []) : (this._sensorDraft.sensors || []);
    const known = new Set(
      (monitoring ? this._allBinaryCandidates() : this._allManagedCandidates())
        .map(row => monitoring ? row.entity_id : row.sensor_id)
        .filter(Boolean),
    );
    return selected.filter(id => !known.has(id));
  }

  _renderSensorPicker() {
    if (this._dialog !== "sensors") return html``;
    const groups = isMonitoringSource(this._form.source)
      ? [
          [this._t("sensorAlerts.discovery.recommendedBinary"), this._entities?.binary?.recommended || [], true],
          [this._t("sensorAlerts.discovery.securityBinary"), this._entities?.binary?.security || [], false],
          [this._t("sensorAlerts.discovery.deviceHealthBinary"), this._entities?.binary?.device_health || [], false],
          [this._t("sensorAlerts.discovery.otherBinary"), this._entities?.binary?.other || [], false],
        ]
      : [
          [this._t("sensorAlerts.discovery.recommendedManaged"), this._entities?.managed?.recommended || [], true],
          [this._t("sensorAlerts.discovery.rfBridge"), this._entities?.managed?.rf_bridge || [], false],
          [this._t("sensorAlerts.discovery.mqtt"), this._entities?.managed?.mqtt || [], false],
          [this._t("sensorAlerts.discovery.haEntity"), this._entities?.managed?.ha_entity || [], false],
          [this._t("sensorAlerts.discovery.custom"), this._entities?.managed?.custom || [], false],
        ];
    const count = isMonitoringSource(this._form.source) ? (this._sensorDraft.entities || []).length : (this._sensorDraft.sensors || []).length;
    return html`
      <rubise-dialog open class="alert-dialog" icon="mdi:motion-sensor" heading=${isMonitoringSource(this._form.source) ? this._t("sensorAlerts.dialog.selectMonitoringSensorsTitle") : this._t("sensorAlerts.dialog.selectSensorsTitle")} @closed=${() => { this._dialog = "rule"; }}>
          <div class="modal-body">
            ${isMonitoringSource(this._form.source) ? html`
              <div class="field-help">${this._t("sensorAlerts.help.safetyBinarySensor")}</div>
              <div class="field-help">${this._t("sensorAlerts.help.numericSensorsUnsupported")}</div>
            ` : ""}
            <input placeholder=${isMonitoringSource(this._form.source) ? this._t("sensorAlerts.fields.searchMonitoringSensors") : this._t("sensorAlerts.fields.searchSensors")} .value=${this._sensorSearch} @input=${e => { this._sensorSearch = e.target.value; }}>
            <div class="picker-groups">
              ${this._missingSensorSelections().length ? html`
                <details class="picker-group" open>
                  <summary>${this._t("sensorAlerts.selection.missingSaved")} (${this._missingSensorSelections().length})</summary>
                  ${this._missingSensorSelections().map(id => html`
                    <label class="pick-row">
                      <input type="checkbox" .checked=${true} @change=${() => this._toggleDraftSensor(id)}>
                      <span>
                        <span class="pick-title">${id}</span>
                        <span class="pick-meta">${this._t("sensorAlerts.selection.missingSavedHelp")}</span>
                      </span>
                    </label>
                  `)}
                </details>
              ` : ""}
              ${groups.map(([label, rows, open]) => this._renderPickerGroup(label, rows, open))}
            </div>
          </div>
            <rubise-button slot="secondaryAction" @click=${() => { this._dialog = "rule"; }}>${this._t("common.cancel")}</rubise-button>
            <rubise-button slot="primaryAction" raised @click=${this._saveSensorSelection}>${this._t("sensorAlerts.actions.saveSelection")} (${count})</rubise-button>
      </rubise-dialog>
    `;
  }

  _renderZonePicker() {
    if (this._dialog !== "zones") return html``;
    const zones = this._filterRows(this._allZones());
    const count = (this._zoneDraft.zones || []).length;
    return html`
      <rubise-dialog open class="alert-dialog" icon="mdi:map-marker-radius-outline" heading=${this._t("sensorAlerts.zonePicker.title")} @closed=${() => { this._dialog = "rule"; }}>
        <div class="modal-subtitle">${this._t("sensorAlerts.zonePicker.subtitle")}</div>
          <div class="modal-body">
            <input placeholder=${this._t("sensorAlerts.fields.searchZones")} .value=${this._sensorSearch} @input=${e => { this._sensorSearch = e.target.value; }}>
            <div class="picker-groups">
              <details class="picker-group" open>
                <summary>${this._t("sensorAlerts.fields.zones")} (${zones.length})</summary>
                ${zones.map(zone => {
                  const selected = (this._zoneDraft.zones || []).includes(zone.zone_id);
                  return html`
                    <label class="pick-row">
                      <input type="checkbox" .checked=${selected} @change=${() => this._toggleDraftZone(zone.zone_id)}>
                      <span>
                        <span class="pick-title">${zone.name || zone.zone_id}</span>
                        <span class="pick-meta">
                          ${this._t("sensorAlerts.zonePicker.sensorCount", { count: Number(zone.sensor_count || 0) })}
                          ${zone.empty ? ` · ${this._t("sensorAlerts.zonePicker.emptyWarning")}` : ""}
                        </span>
                      </span>
                    </label>
                  `;
                })}
              </details>
            </div>
          </div>
            <rubise-button slot="secondaryAction" @click=${() => { this._dialog = "rule"; }}>${this._t("common.cancel")}</rubise-button>
            <rubise-button slot="primaryAction" raised @click=${this._saveZoneSelection}>${this._t("sensorAlerts.actions.saveSelection")} (${count})</rubise-button>
      </rubise-dialog>
    `;
  }


  _renderTargetsPicker() {
    if (this._dialog !== "targets") return html``;
    const targetCount = (this._targetDraft.groups || []).length + (this._targetDraft.devices || []).length;
    return html`
      <rubise-dialog open class="alert-dialog" icon="mdi:send-outline" heading=${this._t("sensorAlerts.dialog.selectTargetsTitle")} @closed=${() => { this._dialog = "rule"; }}>
          <div class="modal-body">
            <div class="target-section">
              <div class="target-section-title">${this._t("sensorAlerts.fields.groups")}</div>
              ${this._groups().map(group => html`
                <label class="pick-row">
                  <input type="checkbox" .checked=${(this._targetDraft.groups || []).includes(group.id)} @change=${() => this._toggleDraftTarget("groups", group.id)}>
                  <span>
                    <span class="pick-title">${group.label}</span>
                    <span class="pick-meta">${group.count} ${this._t("sensorAlerts.fields.devices")}</span>
                  </span>
                </label>
              `)}
            </div>
            <div class="target-section">
              <div class="target-section-title">${this._t("sensorAlerts.fields.devices")}</div>
              ${this._devices().map(device => html`
                <label class="pick-row">
                  <input type="checkbox" .checked=${(this._targetDraft.devices || []).includes(device.id)} @change=${() => this._toggleDraftTarget("devices", device.id)}>
                  <span>
                    <span class="pick-title">
                      ${device.label}
                      ${device.isRubiseApp ? html`<span class="badge source">${this._t("notifications.targets.rubiseApp")}</span>` : ""}
                    </span>
                    <span class="pick-meta">
                      ${this._targetStatusLabel(device)}
                      ${device.assignedUserName ? ` - ${this._t("notifications.targets.assignedUser", { user: device.assignedUserName })}` : ""}
                    </span>
                  </span>
                </label>
              `)}
            </div>
          </div>
            <rubise-button slot="secondaryAction" @click=${() => { this._dialog = "rule"; }}>${this._t("common.cancel")}</rubise-button>
            <rubise-button slot="primaryAction" raised @click=${this._saveTargets}>${this._t("sensorAlerts.actions.saveTargets")} (${targetCount})</rubise-button>
      </rubise-dialog>
    `;
  }

  _renderConfirmMove() {
    if (this._dialog !== "confirm") return html``;
    const sensors = this._confirmMove?.sensors || [];
    return html`
      <rubise-dialog open class="alert-dialog" icon="mdi:shield-alert-outline" heading=${this._t("sensorAlerts.alertOnly.confirmTitle")} @closed=${() => { this._dialog = "rule"; this._confirmMove = null; }}>
          <div class="modal-body">
            <div class="warning-box">${this._t("sensorAlerts.alertOnly.confirmMessage")}</div>
            ${sensors.map(item => html`<div class="meta">${item.sensor_id} · ${item.zone_name || item.zone_key}</div>`)}
          </div>
            <rubise-button slot="secondaryAction" @click=${() => { this._dialog = "rule"; this._confirmMove = null; }}>${this._t("common.cancel")}</rubise-button>
            <rubise-button slot="primaryAction" raised @click=${() => this._saveRule(true)}>${this._t("sensorAlerts.alertOnly.confirmMove")}</rubise-button>
      </rubise-dialog>
    `;
  }

  render() {
    if (!this.hass) return html``;
    return html`
      ${this._renderMain()}
      ${this._renderRuleDialog()}
      ${this._renderSensorPicker()}
      ${this._renderZonePicker()}
      ${this._renderTargetsPicker()}
      ${this._renderConfirmMove()}
      ${this._helpOpen ? html`
        <rubise-context-help-dialog
          section="sensorAlerts"
          .config=${this.config}
          .context=${this._status}
          .t=${this.t}
          @context-help-close=${this._closeHelp}
          @context-help-local=${this._handleHelpLocal}
        ></rubise-context-help-dialog>
      ` : ""}
    `;
  }
}

if (!customElements.get("ha-alarm-sensor-alerts")) {
  customElements.define("ha-alarm-sensor-alerts", HomeAlarmSensorAlerts);
}
