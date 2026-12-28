export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";

import { formatApiError, formatDateTime, formatLocalDate, formatNotificationGroupLabel, formatTime, getLit } from "../utils.js?v=34";
import { notificationPeople, notificationTargetAppKey, notificationTargetCatalog, notificationTargetDisplayName, notificationTargetEntries } from "../notification_targets_ui.js?v=4";
import mobileSetupLabels from "../mobile_setup_labels.js?v=1";
import { submitDialogMutation } from "./dialog_commit.js?v=4";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";

// How a triggered alarm looks on a RUBISE app device (mirrors HA's defaults).
const ALARM_PRESENTATION_STYLES = ["notification", "full_screen"];
const ALARM_PRESENTATION_SOUNDS = ["default", "alarm", "notification", "vibrate", "silent"];
// How a RUBISE phone confirms protected alarm buttons (mirrors notification_targets).
const ACTION_INPUT_METHODS = ["device_unlock", "pin_keypad", "pin_reply"];
const defaultActionInput = (usageProfile) =>
  usageProfile === "shared_alarm_interface" ? "pin_keypad" : "device_unlock";
function defaultAlarmPresentation(usageProfile) {
  return usageProfile === "shared_alarm_interface"
    ? { style: "full_screen", sound: "alarm", persistent: true, repeat_sound: true }
    : { style: "notification", sound: "default", persistent: false, repeat_sound: false };
}

const { LitElement, html, css } = getLit();

// All possible notification event types. `inherits` events follow another
// rule until they get their own (mirrors _RULE_EVENT_ALIASES on the server).
const EVENT_TYPES = [
  { key: "alarm_triggered", labelKey: "notifications.eventTypes.alarm_triggered" },
  { key: "alarm_still_triggered_reminder", labelKey: "notifications.eventTypes.alarm_still_triggered_reminder", inherits: "alarm_triggered" },
  { key: "entry_delay_started", labelKey: "notifications.eventTypes.entry_delay_started" },
  { key: "alarm_armed",     labelKey: "notifications.eventTypes.alarm_armed" },
  { key: "alarm_disarmed",  labelKey: "notifications.eventTypes.alarm_disarmed" },
  { key: "armed_with_open_sensors", labelKey: "notifications.eventTypes.armed_with_open_sensors" },
  { key: "failed_pin",      labelKey: "notifications.eventTypes.failed_pin" },
  { key: "locked_out",      labelKey: "notifications.eventTypes.locked_out" },
  { key: "sensor_anomaly",  labelKey: "notifications.eventTypes.sensor_anomaly" },
  { key: "sensor_offline",  labelKey: "notifications.eventTypes.sensor_offline", inherits: "sensor_anomaly" },
  { key: "sensor_battery_low", labelKey: "notifications.eventTypes.sensor_battery_low", inherits: "sensor_anomaly" },
  { key: "sensor_tamper",   labelKey: "notifications.eventTypes.sensor_tamper", inherits: "sensor_anomaly" },
  { key: "sos_triggered",   labelKey: "notifications.eventTypes.sos_triggered" },
];

// Mirrors _DEFAULT_RULES on the server.
const DEFAULT_RULES = {
  alarm_triggered: { enabled: true, target: { groups: ["all"], devices: [] } },
  alarm_still_triggered_reminder: { enabled: true, target: { groups: ["all"], devices: [] } },
  entry_delay_started: { enabled: true, target: { groups: ["all"], devices: [] } },
  sensor_anomaly: { enabled: true, target: { groups: ["security_admin"], devices: [] } },
  armed_with_open_sensors: { enabled: true, target: { groups: ["all"], devices: [] } },
};

// Mirrors notification_subscriptions.py: what a phone may change per event.
const SAFETY_EVENTS = new Set(["alarm_triggered", "alarm_still_triggered_reminder", "entry_delay_started", "sos_triggered"]);
const OPT_IN_POLICIES = ["anyone", "admins", "none"];
const defaultEventPolicy = (key) => ({
  locked: SAFETY_EVENTS.has(key),
  opt_in: key === "failed_pin" || key === "locked_out" ? "admins" : "anyone",
  ring_through: key === "sos_triggered",
});

// Notification groups (known built-in groups)
const BUILTIN_GROUPS = [
  { key: "all",            labelKey: "notifications.groups.builtin.all" },
  { key: "security_admin", labelKey: "notifications.groups.builtin.securityAdmin" },
];
const BUILTIN_GROUP_KEYS = new Set(BUILTIN_GROUPS.map(g => g.key));

function prettyGroupName(key) {
  return String(key || "").replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
}

function titleCase(value) {
  return String(value || "")
    .replace(/[_.-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, c => c.toUpperCase());
}

function deepMergeObject(base = {}, patch = {}) {
  const output = Array.isArray(base) ? [...base] : { ...(base && typeof base === "object" ? base : {}) };
  if (!patch || typeof patch !== "object" || Array.isArray(patch)) return output;
  Object.entries(patch).forEach(([key, value]) => {
    if (
      value &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      output[key] &&
      typeof output[key] === "object" &&
      !Array.isArray(output[key])
    ) {
      output[key] = deepMergeObject(output[key], value);
    } else {
      output[key] = Array.isArray(value) ? [...value] : value;
    }
  });
  return output;
}

const NOTIFICATION_MODES = ["silent", "vibrate", "sound"];
const SEVERITY_LEVELS = ["info", "warning", "critical", "emergency"];
const NOTIFICATION_OVERRIDE_PROFILES = ["critical", "android_alarm_stream", "ios_critical"];
const NOTIFICATION_PLATFORM_OVERRIDES = ["auto", "android", "ios", "unknown"];
const RUBISE_CLOUD_TITLE_BYTES = 128;
const RUBISE_CLOUD_BODY_BYTES = 512;
const TEMPLATE_DELIVERY_BEHAVIORS = ["inherit", "device_default", "info", "warning", "critical", "emergency", "rule_severity"];
const TEMPLATE_RECEIPT_POLICIES = ["inherit", "request", "disabled"];
const TEMPLATE_ACTION_LABELS = [
  "open",
  "silence",
  "open_rubise",
  "disarm",
  "disarm_with_pin",
  "acknowledge",
  "clear",
  "clear_with_pin",
];

function normalizeNotificationMode(value, fallback = "sound") {
  const mode = String(value || "").trim().toLowerCase();
  if (mode === "critical") return "sound";
  return NOTIFICATION_MODES.includes(mode) ? mode : fallback;
}

// Defaults follow the device's usual mode and are never louder than it, so
// "Reset defaults" does not set a Vibrate or Silent phone to ring.
function defaultSeverityModes(settings = {}) {
  const baseMode = normalizeNotificationMode(settings.notification_mode || settings.mode, "vibrate");
  return {
    info: "silent",
    warning: baseMode,
    critical: baseMode,
    emergency: baseMode,
  };
}

function effectiveSeverityModes(settings = {}) {
  const defaults = defaultSeverityModes(settings);
  const overrides = settings.severity_modes || {};
  return Object.fromEntries(
    SEVERITY_LEVELS.map((severity) => [
      severity,
      normalizeNotificationMode(overrides[severity], defaults[severity]),
    ]),
  );
}

function defaultOverrideSeverities() {
  return {
    info: false,
    warning: false,
    critical: false,
    emergency: true,
  };
}

function effectiveOverrideSeverities(settings = {}) {
  const defaults = defaultOverrideSeverities();
  const overrides = settings.override_severities || {};
  return Object.fromEntries(
    SEVERITY_LEVELS.map((severity) => [
      severity,
      Boolean(overrides[severity] ?? defaults[severity]),
    ]),
  );
}

function normalizeOverrideProfile(value, fallback = "critical") {
  const profile = String(value || "").trim().toLowerCase();
  return NOTIFICATION_OVERRIDE_PROFILES.includes(profile) ? profile : fallback;
}

function normalizePlatformValue(value, fallback = "unknown", allowAuto = false) {
  const platform = String(value || "").trim().toLowerCase();
  const allowed = allowAuto
    ? NOTIFICATION_PLATFORM_OVERRIDES
    : ["android", "ios", "unknown"];
  return allowed.includes(platform) ? platform : fallback;
}

function notificationPlatformInfo(device = {}) {
  const settings = device.settings || {};
  const runtime = device.runtime || {};
  const platformOverride = normalizePlatformValue(settings.platform_override, "auto", true);
  const detectedPlatform = normalizePlatformValue(
    runtime.detected_platform || device.detected_platform || device.mobile_app_platform || device.platform || device.os,
    "unknown",
  );
  const detectedSource = (() => {
    const raw = String(runtime.detected_platform_source || device.detected_platform_source || "unknown").trim();
    return [
      "manual",
      "mobile_app_device_info",
      "mobile_app_entities",
      "service_name",
      "unknown",
    ].includes(raw) ? raw : "unknown";
  })();
  const detectedConfidence = (() => {
    const raw = String(runtime.detected_platform_confidence || device.detected_platform_confidence || "low").trim().toLowerCase();
    return ["high", "medium", "low"].includes(raw) ? raw : "low";
  })();
  const effectivePlatform = platformOverride === "auto"
    ? (["android", "ios"].includes(detectedPlatform) ? detectedPlatform : "unknown")
    : platformOverride;
  const source = platformOverride === "auto"
    ? (effectivePlatform === "unknown" ? "unknown" : detectedSource)
    : "manual";
  const confidence = platformOverride === "auto"
    ? (effectivePlatform === "unknown" ? "low" : detectedConfidence)
    : "high";
  return {
    platformOverride,
    detectedPlatform,
    detectedSource,
    detectedConfidence,
    effectivePlatform,
    source,
    confidence,
  };
}

// Minimal fallback only. The config API normally provides the full shared
// language/style registry from notification_i18n.py.
const FALLBACK_NOTIFICATION_LANGUAGES = [
  { id: "en", label: "English", nativeLabel: "English", category: "official", aliases: [] },
];

class HomeAlarmNotifications extends LitElement {
  static properties = {
    hass:             { attribute: false },
    config:           { attribute: false },
    t:                { attribute: false },
    language:         { attribute: false },
    clockFormat:      { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _error:           { state: true },
    _saving:          { state: true },
    _section:         { state: true },  // "general" | "devices" | "groups" | "rules" | "escalation" | "actionable" | "messageEditor" | "history" | "help"
    _deviceLangEdits: { state: true },  // { [did]: pendingLangKey }
    _localNotificationPatch: { state: true },
    _localEscalationPatch: { state: true },
    _groupDialog:     { state: true },
    _groupMemberDrafts: { state: true },
    _groupForm:       { state: true },
    _groupError:      { state: true },
    _groupSaving:     { state: true },
    _testingDeviceId: { state: true },
    _deviceTestResults: { state: true },
    _templateData:    { state: true },
    _subscriptionRows: { state: true },  // { [did]: rows from notifications/device_subscriptions }
    _templateLoading: { state: true },
    _templateScope:   { state: true },
    _templateLanguage:{ state: true },
    _templateDeviceId:{ state: true },
    _templateEvent:   { state: true },
    _templateDraft:   { state: true },
    _templateBaselineDraft: { state: true },
    _templateIgnoredWarnings: { state: true },
    _templateBaselineIgnoredWarnings: { state: true },
    _templateValidation: { state: true },
    _templatePreview: { state: true },
    _templatePreviewLoading: { state: true },
    _placeholderDialog: { state: true },
    _placeholderSearch: { state: true },
    _placeholderField: { state: true },
    _templateSaving:  { state: true },
    _templateTesting: { state: true },
    _templateTestError: { state: true },
    _templateTestResult: { state: true },
    _templateTestTarget: { state: true },
    _templateImportText: { state: true },
    _templateImportError: { state: true },
    _templateUnsavedDialog: { state: true },
    _historyData:     { state: true },
    _historyLoading:  { state: true },
    _historyLoadingAll: { state: true },
    _historyError:    { state: true },
    _historyFilters:  { state: true },
    _historyDetail:   { state: true },
    _historySaving:   { state: true },
    _helpReady:       { state: true },
    _helpLoading:     { state: true },
    _helpError:       { state: true },
    _helpMetadata:    { state: true },
    _helpSection:     { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; min-width: 0; }
    ha-card { margin-bottom: var(--rubise-space-4); }
    .notifications-shell { display: grid; gap: var(--rubise-space-4); min-width: 0; }

    /* ── Page header (shared pattern) ─────────────────────────── */
    .notifications-header { display: grid; gap: var(--rubise-space-4); min-width: 0; padding: var(--rubise-space-2) 0 0; }
    .notifications-header > .feature-header { padding: 0; }
    .notifications-state {
      flex: 0 0 auto; padding: 3px 10px; border-radius: var(--rubise-radius-pill);
      background: var(--rubise-success-tint); color: var(--rubise-success-text);
      font: var(--rubise-font-eyebrow); letter-spacing: .05em; text-transform: uppercase; line-height: 18px; white-space: nowrap;
    }
    .notifications-state.off { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .notifications-summary {
      display: grid; grid-template-columns: repeat(4, minmax(0, 1fr));
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg); overflow: hidden;
      background: var(--rubise-surface); box-shadow: var(--rubise-shadow-sm);
    }
    .notifications-summary-item { display: grid; gap: 3px; min-width: 0; padding: var(--rubise-space-3) var(--rubise-space-4); border-left: 1px solid var(--rubise-border); }
    .notifications-summary-item:first-child { border-left: 0; }
    .notifications-summary-item strong { font-size: 20px; font-weight: 700; line-height: 1.1; color: var(--rubise-text); overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
    .notifications-summary-item span { color: var(--rubise-text-2); font: var(--rubise-font-eyebrow); letter-spacing: .05em; text-transform: uppercase; }

    /* ── Section tabs ─────────────────────────────────────────── */
    .tab-bar {
      display: flex; flex-wrap: wrap; gap: 4px; padding: 4px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-inset);
      overflow-x: visible; min-width: 0;
    }
    .tab-btn {
      display: inline-flex; align-items: center; gap: 7px; min-height: 36px; padding: 6px 13px;
      border: 0; border-radius: var(--rubise-radius-sm); background: transparent; cursor: pointer;
      font: var(--rubise-font-label); color: var(--rubise-text-2); white-space: nowrap; transition: var(--rubise-transition);
    }
    .tab-btn ha-icon { --mdc-icon-size: 18px; }
    .tab-btn:hover { color: var(--rubise-text); }
    .tab-btn.active { color: var(--rubise-accent-text); background: var(--rubise-surface); box-shadow: var(--rubise-shadow-sm); }
    .tab-btn:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .tab-content {
      min-width: 0; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface); overflow: hidden; box-shadow: var(--rubise-shadow-sm);
    }
    .notifications-content > .field-row:first-child,
    .notifications-content > .device-row:first-child,
    .notifications-content > .group-row:first-child,
    .notifications-content > .rule-row:first-child { border-top: 0; }

    /* ── Generic rows & fields ────────────────────────────────── */
    .section-title { font: var(--rubise-font-card-title); color: var(--rubise-text); padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-2); }
    .field-row { display: flex; align-items: center; justify-content: space-between; padding: var(--rubise-space-3) var(--rubise-space-5); border-top: 1px solid var(--rubise-border); gap: var(--rubise-space-3); }
    .field-label { font: var(--rubise-font-label); color: var(--rubise-text); flex: 1; }
    .field-desc { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; }
    select.ha-select { min-width: 130px; }
    .device-row, .group-row, .rule-row {
      display: flex; align-items: center; gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-5); border-top: 1px solid var(--rubise-border);
    }
    .device-info { flex: 1; min-width: 0; }
    .device-name, .group-name, .rule-event { font: var(--rubise-font-label); color: var(--rubise-text); }
    .group-name, .rule-event { flex: 1; }
    .device-meta, .rule-target { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .group-actions { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }
    .rules-page { display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-4); border-top: 1px solid var(--rubise-border); }
    .rules-header { display: grid; gap: 4px; }
    .rules-header h2, .rules-card h3 { margin: 0; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .rules-card { display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-4); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); }
    .rules-card .rule-row { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3); background: var(--rubise-surface); }
    .rule-target-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; width: 100%; padding-top: 6px; }
    .reminder-policy-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: var(--rubise-space-3); }
    .reminder-policy-option { display: flex; justify-content: space-between; align-items: flex-start; gap: var(--rubise-space-3); padding: var(--rubise-space-3); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface); }
    .tag-list { display: flex; flex-wrap: wrap; gap: 4px; }
    .tag { background: var(--rubise-neutral-tint); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill); padding: 1px 8px; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    ha-alert { margin: 4px var(--rubise-space-4) var(--rubise-space-2); display: block; }
    .notifications-shell > ha-alert { margin: 0; }
    .section-help-link {
      display: flex; align-items: center; gap: 10px; margin: 0; padding: 11px 12px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md);
      background: var(--rubise-accent-tint); color: var(--rubise-text-2); min-width: 0; font: var(--rubise-font-meta);
    }
    .section-help-link ha-icon { color: var(--rubise-accent-text); flex: 0 0 auto; }
    .section-help-copy { flex: 1; min-width: 0; overflow-wrap: anywhere; }
    .section-help-link button { border: 0; background: transparent; color: var(--rubise-accent-text); font: var(--rubise-font-label); cursor: pointer; padding: 6px 8px; border-radius: var(--rubise-radius-sm); }
    .section-help-link button:hover { background: var(--rubise-accent-tint-strong); }
    .section-help-link button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .check-row { display: flex; align-items: center; gap: 8px; padding: 4px 0; font: var(--rubise-font-body); color: var(--rubise-text); }
    .devices-in-group { display: flex; flex-wrap: wrap; gap: 4px; padding: 4px 0 4px 32px; }
    .devices-in-group:has(.check-row) { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 280px), 1fr)); gap: 2px 16px; }
    .group-dialog { display: flex; flex-direction: column; gap: var(--rubise-space-3); padding: 0; min-width: min(320px, 100%); max-width: 520px; }
    .dialog-actions { display: flex; justify-content: flex-end; gap: var(--rubise-space-2); padding: var(--rubise-space-4) 0 0; border-top: 1px solid var(--rubise-border); margin-top: 4px; }
    .empty-state { padding: var(--rubise-space-4); color: var(--rubise-text-2); font: var(--rubise-font-body); }
    .info-note {
      display: flex; align-items: flex-start; gap: 8px; margin: 10px var(--rubise-space-4); padding: 10px 12px;
      border: 1px solid transparent; border-radius: var(--rubise-radius-md); background: var(--rubise-accent-tint);
      color: var(--rubise-text-2); font: var(--rubise-font-meta);
    }
    .info-note ha-icon { --mdc-icon-size: 18px; color: var(--rubise-accent-text); flex: 0 0 auto; }
    .severity-card { display: grid; gap: 8px; width: min(100%, 460px); }
    .override-card { display: grid; gap: 10px; width: min(100%, 560px); }
    .severity-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .severity-grid { display: grid; gap: 8px; }
    .severity-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(130px, 180px); gap: 10px; align-items: center; }
    .severity-label { font: var(--rubise-font-label); color: var(--rubise-text); }
    .check-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 6px 12px; }
    .shortcut-section { display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-4); border-top: 1px solid var(--rubise-border); }
    .shortcut-title { font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .shortcut-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: var(--rubise-space-3); }
    .shortcut-card {
      display: grid; gap: 8px; align-content: start; padding: var(--rubise-space-4);
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); cursor: pointer; transition: var(--rubise-transition);
    }
    .shortcut-card:hover { border-color: var(--rubise-accent); background: var(--rubise-accent-tint); }
    .shortcut-card-title { font: var(--rubise-font-label); color: var(--rubise-text); }
    .shortcut-card-desc { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .test-details { display: grid; gap: 8px; padding: 10px 12px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); }
    .test-details-title { font: var(--rubise-font-label); color: var(--rubise-text); }
    .test-details-grid { display: grid; gap: 6px; }
    .test-details-row { display: grid; grid-template-columns: minmax(0, 150px) minmax(0, 1fr); gap: 10px; align-items: start; }
    .test-details-label { font: var(--rubise-font-meta); color: var(--rubise-text-2); font-weight: 500; }
    .test-details-value { font: var(--rubise-font-meta); color: var(--rubise-text); overflow-wrap: anywhere; }
    .payload-preview {
      margin: 0; padding: 10px 12px; border-radius: var(--rubise-radius-md); background: var(--rubise-surface); border: 1px solid var(--rubise-border);
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Consolas, monospace); font-size: 12px; line-height: 1.45; white-space: pre-wrap; overflow-wrap: anywhere; color: var(--rubise-text);
    }

    /* ── Message editor ───────────────────────────────────────── */
    .template-editor { display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-4); border-top: 1px solid var(--rubise-border); }
    .template-toolbar { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: var(--rubise-space-3); align-items: end; }
    .template-scope { display: flex; gap: 8px; flex-wrap: wrap; }
    .template-scope button {
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill); padding: 6px 12px;
      background: var(--rubise-surface-2); color: var(--rubise-text-2); cursor: pointer; font: var(--rubise-font-label); transition: var(--rubise-transition);
    }
    .template-scope button:hover { color: var(--rubise-text); }
    .template-scope button.active { border-color: transparent; background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .template-status { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    .template-manager { display: grid; grid-template-columns: minmax(220px, 310px) minmax(0, 1fr); gap: var(--rubise-space-3); align-items: start; }
    .template-list { display: grid; gap: 8px; max-height: 620px; overflow: auto; padding-right: 2px; }
    .template-list-item {
      display: grid; gap: 4px; text-align: left; width: 100%; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md);
      padding: 10px 12px; background: var(--rubise-surface); color: var(--rubise-text); cursor: pointer; font: inherit; transition: var(--rubise-transition);
    }
    .template-list-item:hover { border-color: var(--rubise-border-strong); background: var(--rubise-surface-hover); }
    .template-list-item.active { border-color: var(--rubise-accent); box-shadow: inset 3px 0 0 var(--rubise-accent); background: var(--rubise-accent-tint); }
    .template-list-title { font: var(--rubise-font-label); overflow-wrap: anywhere; }
    .template-list-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .template-detail { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--rubise-space-3); min-width: 0; align-items: start; }
    .template-selection-card, .template-event-card, .template-compose-card, .template-advanced-card { grid-column: 1; }
    .template-preview-card { grid-column: 1; grid-row: auto; position: static; }
    .template-preview-card .preview-grid { grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); }
    .template-import-card { margin: 0; }
    .template-transfer-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-3); margin-top: var(--rubise-space-3); }
    .template-transfer-panel { display: grid; gap: 10px; min-width: 0; padding: var(--rubise-space-4); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface); align-content: start; }
    .template-transfer-title { display: flex; align-items: center; gap: 8px; min-width: 0; font: var(--rubise-font-label); color: var(--rubise-text); }
    .template-transfer-title ha-icon { color: var(--rubise-accent-text); }
    .template-detail-head { display: flex; justify-content: space-between; gap: var(--rubise-space-3); align-items: flex-start; flex-wrap: wrap; }
    .template-detail-title { margin: 0; font: var(--rubise-font-card-title); font-size: 17px; color: var(--rubise-text); }
    .template-detail-actions { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
    .template-reset-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 10px; }
    .fallback-steps { margin: 8px 0 0; padding-left: 20px; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .event-option-desc { margin-top: 4px; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .validation-card { display: grid; gap: 8px; padding: 10px 12px; border-radius: var(--rubise-radius-md); border: 1px solid var(--rubise-border); background: var(--rubise-surface); }
    .validation-card.error { border-color: transparent; background: var(--rubise-danger-tint); }
    .validation-card.warning { border-color: transparent; background: var(--rubise-warning-tint); }
    .validation-card.suggestion { border-color: transparent; background: var(--rubise-accent-tint); }
    .validation-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .template-card { display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-4); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); }
    .template-card h3 { margin: 0; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .template-field-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--rubise-space-3); align-items: start; }
    .delivery-behavior-card { display: grid; gap: 8px; padding: var(--rubise-space-3); border-radius: var(--rubise-radius-md); border: 1px solid var(--rubise-border); background: var(--rubise-surface); }
    .template-textarea {
      width: 100%; min-height: 118px; resize: vertical; box-sizing: border-box; padding: 10px 12px;
      border-radius: var(--rubise-radius-sm); border: 1px solid var(--rubise-border); background: var(--rubise-surface-inset); color: var(--rubise-text);
      font: inherit; line-height: 1.45; transition: var(--rubise-transition);
    }
    .template-textarea:focus { outline: none; border-color: var(--rubise-accent); box-shadow: var(--rubise-focus-ring); }
    .template-textarea.mono { font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Consolas, monospace); font-size: 12px; }
    .placeholder-list { display: flex; flex-wrap: wrap; gap: 6px; }
    .placeholder-group { display: grid; gap: 6px; padding: 10px 0; border-top: 1px solid var(--rubise-border); }
    .placeholder-group:first-of-type { border-top: 0; padding-top: 0; }
    .placeholder-chip {
      padding: 3px 8px; border-radius: var(--rubise-radius-pill); border: 1px solid var(--rubise-border); background: var(--rubise-surface);
      color: var(--rubise-text); font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Consolas, monospace); font-size: 12px; cursor: pointer; transition: var(--rubise-transition);
    }
    .placeholder-chip:hover { border-color: var(--rubise-accent); color: var(--rubise-accent-text); background: var(--rubise-accent-tint); }
    .preview-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: var(--rubise-space-3); }
    .preview-box {
      display: grid; gap: 8px; padding: var(--rubise-space-4); border-radius: var(--rubise-radius-md); border: 1px solid var(--rubise-border);
      background: radial-gradient(circle at 0% 0%, var(--rubise-accent-tint), transparent 55%), var(--rubise-surface); box-shadow: var(--rubise-shadow-sm);
    }
    .preview-title { font: var(--rubise-font-label); color: var(--rubise-text); }
    .preview-subtitle { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .preview-message { white-space: pre-wrap; overflow-wrap: anywhere; font: var(--rubise-font-body); color: var(--rubise-text); }
    .preview-live-status { color: var(--rubise-accent-text); font: var(--rubise-font-meta); font-weight: 600; }
    .placeholder-dialog { display: grid; gap: var(--rubise-space-3); width: min(720px, calc(100vw - 64px)); padding: 0; box-sizing: border-box; }
    .placeholder-browser { min-height: 180px; max-height: 430px; overflow: auto; padding-right: 4px; }
    .placeholder-browser-item { display: inline-flex; align-items: center; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill); background: var(--rubise-surface); }
    .placeholder-browser-item .placeholder-chip { border: 0; background: transparent; }
    .placeholder-browser-item mwc-icon-button { --mdc-icon-button-size: 30px; --mdc-icon-size: 16px; }
    .template-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }
    .validation-list { display: grid; gap: 4px; color: var(--rubise-danger-text); font: var(--rubise-font-meta); }
    .warning-list { display: grid; gap: 4px; color: var(--rubise-warning-text); font: var(--rubise-font-meta); }

    /* ── Escalation ───────────────────────────────────────────── */
    .escalation-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4); }
    .escalation-card { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); padding: var(--rubise-space-4); display: grid; gap: var(--rubise-space-3); }
    .escalation-card-head { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--rubise-space-3); }
    .escalation-field { display: grid; gap: 6px; min-width: 0; align-content: start; }
    .escalation-input {
      box-sizing: border-box; width: 100%; min-width: 0; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm);
      padding: 9px 10px; min-height: 40px; color: var(--rubise-text); background: var(--rubise-surface-inset); font: inherit; line-height: 1.3; transition: var(--rubise-transition);
    }
    .escalation-input:focus { outline: none; border-color: var(--rubise-accent); box-shadow: var(--rubise-focus-ring); }
    .escalation-input[disabled] { opacity: .6; cursor: not-allowed; }
    .escalation-two { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: start; }
    .escalation-field > select.ha-select { box-sizing: border-box; width: 100%; min-height: 40px; }
    .rubise-cut-warning { color: var(--rubise-warning-text); }
    .rubise-test-preview { margin-top: 8px; padding: 8px 10px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); display: grid; gap: 4px; }
    .target-picker { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px; padding: 8px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); background: var(--rubise-surface); }
    .escalation-actions { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }

    /* ── Actionable ───────────────────────────────────────────── */
    .actionable-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: var(--rubise-space-3); padding: var(--rubise-space-4); }
    .actionable-card { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-4); background: var(--rubise-surface-2); display: flex; flex-direction: column; gap: var(--rubise-space-3); min-width: 0; }
    .actionable-card h3 { margin: 0; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .actionable-option { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center; }
    .actionable-stack { display: flex; flex-direction: column; gap: 8px; }
    .actionable-note { padding: 10px 12px; border-radius: var(--rubise-radius-md); border: 1px solid var(--rubise-border); background: var(--rubise-surface); color: var(--rubise-text-2); font: var(--rubise-font-meta); }

    /* ── History ──────────────────────────────────────────────── */
    .history-page { display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-4); border-top: 1px solid var(--rubise-border); }
    .history-head { display: grid; gap: 6px; }
    .history-head h2 { margin: 0; font: var(--rubise-font-card-title); font-size: 17px; color: var(--rubise-text); }
    .history-toolbar, .history-filters, .history-actions { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .history-toolbar { justify-content: space-between; }
    .history-select { display: grid; gap: 4px; min-width: 160px; }
    .history-select label { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .history-date-range { display: grid; grid-template-columns: repeat(2, minmax(160px, 1fr)); gap: 10px; width: min(100%, 430px); }
    .history-date-range label { display: grid; gap: 4px; min-width: 0; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .history-date-input {
      width: 100%; min-width: 0; box-sizing: border-box; padding: 9px 12px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset); color: var(--rubise-text); font: inherit; color-scheme: dark light;
    }
    .history-date-input:focus { outline: none; border-color: var(--rubise-accent); box-shadow: var(--rubise-focus-ring); }
    .history-pagination { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    .history-summary { display: flex; flex-wrap: wrap; gap: 8px; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .history-pill { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill); padding: 3px 9px; background: var(--rubise-neutral-tint); min-width: 0; }
    .template-card label, .template-card select, .template-card rubise-textfield, .template-card textarea, .delivery-behavior-card, .preview-box { min-width: 0; max-width: 100%; box-sizing: border-box; }
    .template-card .field-label, .template-card .field-desc, .template-card h3, .template-card summary { overflow-wrap: anywhere; }
    .history-table { display: grid; gap: 0; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow-x: auto; overflow-y: hidden; }
    .history-row, .history-table-head {
      display: grid; grid-template-columns: 140px 140px minmax(190px, 1fr) minmax(190px, 1fr) minmax(260px, 1.5fr) minmax(160px, .9fr) 110px;
      gap: var(--rubise-space-3); align-items: center; padding: var(--rubise-space-3); border-top: 1px solid var(--rubise-border); min-width: 1200px;
    }
    .history-table-head { border-top: 0; background: var(--rubise-surface-inset); color: var(--rubise-text-2); font: var(--rubise-font-eyebrow); letter-spacing: .05em; text-transform: uppercase; }
    .history-row { background: var(--rubise-surface); font: var(--rubise-font-body); color: var(--rubise-text); }
    .history-row > div { min-width: 0; overflow-wrap: anywhere; }
    .history-row-main { font-weight: 600; }
    .history-row-sub { color: var(--rubise-text-2); font: var(--rubise-font-meta); margin-top: 2px; }
    .history-status {
      display: inline-flex; align-items: center; width: fit-content; border-radius: var(--rubise-radius-pill); padding: 2px 9px;
      font: var(--rubise-font-eyebrow); letter-spacing: .04em; text-transform: uppercase; line-height: 18px; background: var(--rubise-neutral-tint); color: var(--rubise-text-2);
    }
    .history-status.accepted { color: var(--rubise-success-text); background: var(--rubise-success-tint); }
    .history-status.failed { color: var(--rubise-danger-text); background: var(--rubise-danger-tint); }
    .history-status.skipped { color: var(--rubise-warning-text); background: var(--rubise-warning-tint); }
    .history-status.pending { color: var(--rubise-accent-text); background: var(--rubise-accent-tint); }
    .history-status.interrupted { color: var(--rubise-text-2); }
    .history-detail-grid { display: grid; grid-template-columns: minmax(140px, .6fr) minmax(0, 1fr); gap: 8px 14px; padding: 8px 0; min-width: min(680px, calc(100vw - 64px)); }
    .history-detail-label { color: var(--rubise-text-2); font: var(--rubise-font-eyebrow); letter-spacing: .04em; text-transform: uppercase; }
    .history-detail-value { font: var(--rubise-font-body); color: var(--rubise-text); min-width: 0; overflow-wrap: anywhere; }
    .history-preview { padding: 10px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); white-space: pre-wrap; }

    /* ── Responsive ───────────────────────────────────────────── */
    @media (max-width: 1100px) {
      .history-row, .history-table-head { grid-template-columns: 1fr; min-width: 0; }
      .history-table-head { display: none; }
      .history-table { overflow: hidden; }
    }
    @media (max-width: 820px) {
      .notifications-summary { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .notifications-summary-item { border-top: 1px solid var(--rubise-border); }
      .notifications-summary-item:nth-child(-n + 2) { border-top: 0; }
      .notifications-summary-item:nth-child(odd) { border-left: 0; }
      .template-manager { grid-template-columns: 1fr; }
      .template-list { max-height: 280px; }
      .template-transfer-grid { grid-template-columns: 1fr; }
      .tab-bar { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: thin; }
    }
    @media (max-width: 640px) {
      .notifications-summary { grid-template-columns: 1fr; }
      .notifications-summary-item, .notifications-summary-item:nth-child(-n + 2) { border-left: 0; border-top: 1px solid var(--rubise-border); }
      .notifications-summary-item:first-child { border-top: 0; }
      .tab-btn { min-height: 34px; padding: 6px 11px; }
      .placeholder-dialog { width: calc(100vw - 32px); }
      .severity-row { grid-template-columns: 1fr; }
      .severity-card { width: 100%; }
      .test-details-row { grid-template-columns: 1fr; }
      .template-field-grid { grid-template-columns: 1fr; }
      .template-manager { grid-template-columns: 1fr; }
      .template-list { max-height: 320px; }
      .template-detail-actions { justify-content: flex-start; }
      .escalation-two { grid-template-columns: 1fr; }
      .actionable-option { grid-template-columns: 1fr; }
      .history-row, .history-table-head { grid-template-columns: 1fr; min-width: 0; }
      .history-table-head { display: none; }
      .history-detail-grid { grid-template-columns: 1fr; min-width: 0; }
      .history-date-range { grid-template-columns: 1fr; }
    }

  `);

  constructor() {
    super();
    this._section = "general";
    this._localNotificationPatch = {};
    this._localEscalationPatch = {};
    this._deviceLangEdits = {};
    this._discovered = false;  // guard - discover only once per panel mount
    this._discovering = false;
    this._discoverySummary = null;
    this._discoveryError = "";
    this._groupDialog = null;
    this._groupForm = {};
    this._groupError = null;
    this._groupSaving = false;
    this._testingDeviceId = null;
    this._deviceTestResults = {};
    this._templateData = null;
    this._templateLoading = false;
    this._templateScope = "language";
    this._templateLanguage = "en";
    this._templateDeviceId = "";
    this._templateEvent = "alarm_triggered";
    this._templateDraft = { title: "", message: "", subtitle: "", image: "", actions: {} };
    this._templateBaselineDraft = {};
    this._templateIgnoredWarnings = [];
    this._templateBaselineIgnoredWarnings = [];
    this._templateValidation = null;
    this._templatePreview = null;
    this._templatePreviewLoading = false;
    this._templatePreviewTimer = null;
    this._templatePreviewSequence = 0;
    this._placeholderDialog = false;
    this._placeholderSearch = "";
    this._placeholderField = "message";
    this._templateInputElement = null;
    this._templateSaving = false;
    this._templateTesting = false;
    this._templateTestResult = null;
    this._templateTestTarget = "";
    this._templateImportText = "";
    this._templateImportError = null;
    this._templateUnsavedDialog = null;
    this._historyData = null;
    this._historyLoading = false;
    this._historyLoadingAll = false;
    this._historyError = null;
    this._historyFilters = {
      days: "1",
      start: "",
      end: "",
      device_id: "",
      group_id: "",
      result: "",
      category: "",
    };
    this._historyDetail = null;
    this._historySaving = false;
    this._helpReady = false;
    this._helpLoading = false;
    this._helpError = "";
    this._helpMetadata = null;
    this._helpSection = "overview";
  }

  connectedCallback() {
    super.connectedCallback();
    // Mirror the options-flow behaviour: scan for new mobile_app devices the
    // first time this component is mounted (i.e. when the user opens the tab).
    if (!this._discovered && this.hass) {
      this._discovered = true;
      this._discoverDevices();
    }
  }

  updated(changedProperties) {
    // hass may arrive after connectedCallback — run discover once it's ready.
    if (changedProperties.has("hass") && this.hass && !this._discovered) {
      this._discovered = true;
      this._discoverDevices();
    }
    if (changedProperties.has("config")) {
      this._localNotificationPatch = {};
      this._localEscalationPatch = {};
    }
  }

  async _discoverDevices() {
    if (this._discovering || !this.hass) return;
    this._discovering = true;
    this._discoveryError = "";
    this.requestUpdate();
    try {
      const res = await this.hass.callApi("POST", "home_alarm/discover_devices");
      this._discoverySummary = res || {};
      if ((res?.added ?? 0) > 0 || (res?.changed ?? 0) > 0) {
        // New devices found - ask parent panel to reload config so they appear.
        this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
      }
    } catch (error) {
      this._discoveryError = formatApiError(error, "Notification discovery failed");
    } finally {
      this._discovering = false;
      this.requestUpdate();
    }
  }

  requestPanelRefresh() {
    this.requestUpdate();
    if (!this._discovered && this.hass) {
      this._discovered = true;
      return this._discoverDevices();
    }
    return Promise.resolve();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._templatePreviewTimer);
  }

  get _notif() {
    return deepMergeObject(this.config?.notifications ?? {}, this._localNotificationPatch ?? {});
  }
  get _notificationLanguages() {
    return this.config?.notification_languages ?? FALLBACK_NOTIFICATION_LANGUAGES;
  }

  _normalizeNotificationLanguageId(languageId) {
    const value = String(languageId || "").trim();
    const options = this._notificationLanguages;
    const direct = options.find(item => item.id === value);
    if (direct) return direct.id;
    const alias = options.find(item => (item.aliases || []).includes(value));
    return alias ? alias.id : "en";
  }

  _commitNotificationPatch(data) {
    this._localNotificationPatch = deepMergeObject(this._localNotificationPatch ?? {}, data);
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail: { section: "notifications", data, reload: false },
    }));
  }

  _patchNotif(patch) {
    // Deep-patch preview helper (not sent to API - API does deep merge on backend)
    this._commitNotificationPatch(patch);
  }

  _notifyToast(message) {
    this.dispatchEvent(new CustomEvent("hass-notification", {
      detail: { message },
      bubbles: true,
      composed: true,
    }));
  }

  _dispatchConfig(section, data, options = {}) {
    const detail = { section, data, ...options };
    if (Object.prototype.hasOwnProperty.call(options, "pin")) detail.pin = options.pin;
    if (Object.prototype.hasOwnProperty.call(options, "reload")) detail.reload = options.reload;
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail,
    }));
  }

  _groupLabel(key) {
    const t = this.t || ((value) => value);
    const labels = this._notif.group_labels ?? {};
    const builtin = BUILTIN_GROUPS.find(g => g.key === key);
    if (builtin) return formatNotificationGroupLabel(key, null, t);
    return labels[key] ?? prettyGroupName(key);
  }

  _groupOptions() {
    const groups = this._notif.groups ?? {};
    const custom = Object.keys(groups)
      .filter(g => !BUILTIN_GROUP_KEYS.has(g))
      .sort((a, b) => this._groupLabel(a).localeCompare(this._groupLabel(b)));
    return [
      ...BUILTIN_GROUPS.map(group => ({ key: group.key, label: this._groupLabel(group.key) })),
      ...custom.map(key => ({ key, label: this._groupLabel(key) })),
    ];
  }

  _openAddGroup() {
    this._groupDialog = { mode: "add" };
    this._groupForm = { label: "", key: "", devices: [] };
    this._groupError = null;
    this._groupSaving = false;
  }

  _openEditGroup(key) {
    this._groupDialog = { mode: "edit", key };
    this._groupForm = {
      label: this._groupLabel(key),
      key,
      devices: [...(this._notif.groups?.[key] ?? [])],
      self_join: this._notif.group_metadata?.[key]?.self_join === true,
    };
    this._groupError = null;
    this._groupSaving = false;
  }

  _closeGroupDialog() {
    this._groupDialog = null;
    this._groupForm = {};
    this._groupError = null;
  }

  _patchGroupForm(patch) {
    this._groupForm = { ...this._groupForm, ...patch };
  }

  _toggleGroupFormDevice(deviceId) {
    const current = [...(this._groupForm.devices ?? [])];
    const updated = current.includes(deviceId)
      ? current.filter(d => d !== deviceId)
      : [...current, deviceId];
    this._patchGroupForm({ devices: updated });
  }

  _slugifyGroupKey(label) {
    const ascii = String(label || "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^A-Za-z0-9_]+/g, "_")
      .replace(/^_+|_+$/g, "")
      .toLowerCase();
    return ascii || "group";
  }

  _saveGroupDialog() {
    if (this._groupSaving) return;
    const f = this._groupForm;
    const label = String(f.label || "").trim();
    if (!label) {
      const t = this.t || ((key) => key);
      this._groupError = t("notifications.groupNameRequired");
      return;
    }
    const action = this._groupDialog?.mode === "edit" ? "patch" : "add";
    let key = String(f.key || "").trim();
    if (action === "add" && !key) {
      key = this._slugifyGroupKey(label);
      this._groupForm = { ...this._groupForm, key };
    }
    const payload = {
      action,
      label,
      devices: [...(this._groupForm.devices ?? [])],
    };
    if (action === "add" || action === "patch") payload.key = key;
    if (!BUILTIN_GROUP_KEYS.has(key || f.key)) payload.self_join = f.self_join === true;
    this._groupSaving = true;
    this._groupError = null;
    const draft = {
      groupDialog: this._groupDialog,
      groupForm: { ...this._groupForm, key, devices: [...(this._groupForm.devices ?? [])] },
      groupError: this._groupError,
    };
    submitDialogMutation({
      draft,
      close: () => this._closeGroupDialog(),
      reopen: (remembered, error) => {
        this._groupDialog = remembered?.groupDialog ?? this._groupDialog;
        this._groupForm = remembered?.groupForm
          ? { ...remembered.groupForm, devices: [...(remembered.groupForm.devices ?? [])] }
          : this._groupForm;
        this._groupSaving = false;
        this._groupError = formatApiError(error, (this.t || ((key) => key))("errors.saveFailed"));
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatchConfig("notification_groups", payload, {
          onError,
          onDiscard: () => { this._groupSaving = false; },
          onSuccess: () => { this._groupSaving = false; },
        });
      },
    });
  }

  _groupMembers(key) {
    return this._groupMemberDrafts?.[key]?.devices ?? this._notif.groups?.[key] ?? [];
  }

  // Each save carries the whole list, so a tick must build on the ones still
  // being saved, not on the last confirmed configuration.
  _toggleGroupMember(key, deviceId, checked) {
    const current = this._groupMembers(key).filter(id => id !== deviceId);
    const draft = { devices: checked ? [...current, deviceId] : current };
    this._groupMemberDrafts = { ...(this._groupMemberDrafts || {}), [key]: draft };
    const settle = () => {
      if (this._groupMemberDrafts?.[key] !== draft) return;
      const { [key]: _settled, ...rest } = this._groupMemberDrafts;
      this._groupMemberDrafts = rest;
    };
    this._dispatchConfig("notification_groups", {
      action: "patch",
      key,
      devices: draft.devices,
    }, { onSuccess: settle, onError: settle, onDiscard: settle });
  }

  async _removeGroup(key) {
    const t = this.t || ((value) => value);
    if (!await rubiseConfirm(this, t("common.deleteConfirm", { name: this._groupLabel(key) }), { danger: true })) return;
    this._dispatchConfig("notification_groups", { action: "remove", key });
  }

  // ─────────────────────────────────────────────────────────────
  // Sub-sections
  // ─────────────────────────────────────────────────────────────
  _renderTabBar() {
    const t = this.t || ((key) => key);
    const tabs = [
      { id: "general",  labelKey: "notifications.general.label", icon: "mdi:view-dashboard-outline" },
      { id: "groups",   labelKey: "notifications.groupTab", icon: "mdi:account-multiple-outline" },
      { id: "rules",    labelKey: "notifications.rules", icon: "mdi:routes" },
      { id: "escalation", labelKey: "escalation.title", icon: "mdi:arrow-up-bold-hexagon-outline" },
      { id: "actionable", labelKey: "notifications.actionable.title", icon: "mdi:gesture-tap-button" },
      { id: "messageEditor", labelKey: "notifications.messageEditor.title", icon: "mdi:message-text-outline" },
      { id: "history", labelKey: "notifications.history.title", icon: "mdi:history" },
      { id: "help", labelKey: "notificationsHelp.tab", icon: "mdi:help-circle-outline" },
    ];
    return html`
      <div class="tab-bar" role="tablist" aria-label=${t("notifications.title")}>
        ${tabs.map(tab => html`
          <button
            class="tab-btn ${this._section === tab.id ? "active" : ""}"
            role="tab"
            aria-selected=${String(this._section === tab.id)}
            @click=${() => this._openSection(tab.id)}
          ><ha-icon icon=${tab.icon}></ha-icon><span>${t(tab.labelKey)}</span></button>
        `)}
      </div>
    `;
  }

  _notificationSummaryItems() {
    const t = this.t || ((key) => key);
    const notifications = this._notif;
    const devices = Object.values(notifications.devices || {}).filter(device => device?.lifecycle_state !== "excluded");
    const enabledDevices = devices.filter(device => device?.enabled === true).length;
    const groups = this._groupOptions().length;
    const rules = Object.values(notifications.rules || {}).filter(Boolean).length;
    const { alarm, sos } = this._escalationConfig();
    const escalation = [alarm, sos]
      .filter(item => item?.enabled === true).length;
    return [
      { value: String(enabledDevices), label: t("notifications.devices.label") },
      { value: String(groups), label: t("notifications.groupTab") },
      { value: String(rules), label: t("notifications.rules") },
      { value: String(escalation), label: t("escalation.title") },
    ];
  }

  _openSection(section, helpSection = "") {
    if (section === "reminder") section = "rules";
    if (section === "devices") {
      this.dispatchEvent(new CustomEvent("navigate-tab", {
        bubbles: true,
        composed: true,
        detail: { tab: "devices", section: "mobile" },
      }));
      return;
    }
    if (this._section === "messageEditor" && section !== "messageEditor" && this._templateHasUnsavedChanges()) {
      this._templateUnsavedDialog = {
        action: () => {
          this._loadTemplateDraft();
          this._openSection(section, helpSection);
        },
      };
      return;
    }
    if (section === "help" && helpSection) this._helpSection = helpSection;
    this._section = section;
    if (section === "messageEditor") this._loadTemplateData();
    if (section === "history") this._loadNotificationHistory(true);
    if (section === "help") this._loadNotificationHelp();
  }

  async _loadNotificationHelp() {
    if (this._helpLoading) return;
    this._helpLoading = true;
    this._helpError = "";
    try {
      await import("./notification_help.js?v=8");
      this._helpReady = true;
    } catch (err) {
      this._helpReady = false;
      this._helpError = err?.message || "help_module_unavailable";
      this._helpLoading = false;
      return;
    }

    try {
      if (!this._templateData && this.hass) {
        this._templateData = await this.hass.callApi("GET", "home_alarm/notification_templates");
      }
      const data = this._templateData || {};
      this._helpMetadata = {
        event_types: Array.isArray(data.event_types) ? data.event_types : [],
        contexts: data.contexts || {},
        delivery_behaviors: Array.isArray(data.delivery_behaviors) ? data.delivery_behaviors : [],
        receipt_policies: Array.isArray(data.receipt_policies) ? data.receipt_policies : [],
        limits: data.limits || {},
        severities: [...SEVERITY_LEVELS],
        notification_modes: [...NOTIFICATION_MODES],
        actionable_actions: [...TEMPLATE_ACTION_LABELS],
        actionable_display_modes: ["compatibility", "replace_per_incident", "clear_then_replace"],
        history_results: ["accepted", "failed", "skipped", "pending", "interrupted"],
      };
    } catch (err) {
      this._helpMetadata = null;
      this._helpError = err?.body?.message || err?.message || "help_metadata_unavailable";
    } finally {
      this._helpLoading = false;
    }
  }

  _renderNotificationHelp() {
    const t = this.t || ((key) => key);
    if (this._helpLoading && !this._helpReady) {
      return html`<div class="empty-state">${t("common.loading")}</div>`;
    }
    if (!this._helpReady) {
      return html`
        <div class="empty-state">
          <ha-alert alert-type="warning">
            ${t("notificationsHelp.unavailable")} ${t("notificationsHelp.deliveryUnaffected")}
          </ha-alert>
          <rubise-button @click=${() => this._loadNotificationHelp()}>${t("common.retry")}</rubise-button>
        </div>
      `;
    }
    return html`
      <home-alarm-notification-help
        .t=${this.t}
        .metadata=${this._helpMetadata}
        .metadataError=${this._helpError}
        .initialSection=${this._helpSection}
      ></home-alarm-notification-help>
    `;
  }

  _renderSectionHelpLink() {
    const t = this.t || ((key) => key);
    const sectionMap = {
      general: "general",
      devices: "devices",
      groups: "groups",
      rules: "rules",
      escalation: "escalation",
      actionable: "actionable",
      messageEditor: "editor",
      history: "history",
    };
    const target = sectionMap[this._section];
    if (!target) return html``;
    return html`
      <div class="section-help-link">
        <ha-icon icon="mdi:help-circle-outline"></ha-icon>
        <div class="section-help-copy">${t("notificationsHelp.context.description")}</div>
        <button @click=${() => this._openSection("help", target)}>
          ${t("notificationsHelp.context.open", { section: t(`notificationsHelp.sections.${target}`) })}
        </button>
      </div>
    `;
  }
  async _loadTemplateData() {
    if (!this.hass || this._templateLoading) return;
    this._templateLoading = true;
    try {
      const data = await this.hass.callApi("GET", "home_alarm/notification_templates");
      this._templateData = data;
      const languages = data.notification_languages || this._notificationLanguages || [];
      if (!languages.some(item => item.id === this._templateLanguage)) {
        this._templateLanguage = languages[0]?.id || "en";
      }
      const events = data.event_types || [];
      if (!events.some(item => item.id === this._templateEvent)) {
        this._templateEvent = events[0]?.id || "alarm_triggered";
      }
      const deviceOptions = this._templateDeviceOptions();
      if (!deviceOptions.some(item => item.id === this._templateDeviceId)) {
        this._templateDeviceId = deviceOptions[0]?.id || "";
      }
      this._loadTemplateDraft();
    } catch (err) {
      this._error = err?.body?.message || err?.message || (this.t || ((key) => key))("notifications.messageEditor.loadFailed");
    } finally {
      this._templateLoading = false;
    }
  }

  _templateLanguageOverrides() {
    return this._templateData?.templates?.language_overrides
      || this._templateData?.templates?.overrides
      || {};
  }

  _templateDeviceOverrides() {
    return this._templateData?.templates?.device_overrides || {};
  }

  _languageLabel(languageId) {
    const id = this._normalizeNotificationLanguageId(languageId);
    const match = (this._templateData?.notification_languages || this._notificationLanguages || [])
      .find(item => item.id === id);
    return match?.nativeLabel || match?.label || id;
  }

  _deviceTemplateLanguage(device) {
    return this._normalizeNotificationLanguageId(device?.settings?.language || device?.language || "en");
  }

  _templateDeviceOptions() {
    const t = this.t || ((key) => key);
    return this._notificationTargetRows().map(row => ({
      id: row.id,
      name: notificationTargetDisplayName(row, t),
      enabled: row.enabled,
      language: this._deviceTemplateLanguage(row.target),
      device: row.target,
      target: row,
    }));
  }

  _selectedTemplateDevice() {
    return this._templateDeviceOptions().find(item => item.id === this._templateDeviceId) || null;
  }

  _effectiveTemplateLanguage() {
    if (this._templateScope === "device") {
      return this._selectedTemplateDevice()?.language || this._templateLanguage || "en";
    }
    return this._templateLanguage || "en";
  }

  _templateOverride(language = this._effectiveTemplateLanguage(), eventType = this._templateEvent, scope = this._templateScope, deviceId = this._templateDeviceId) {
    if (scope === "device") {
      return this._templateDeviceOverrides()?.[deviceId]?.[eventType] || null;
    }
    return this._templateLanguageOverrides()?.[language]?.[eventType] || null;
  }

  _templateInheritedOverride(language = this._effectiveTemplateLanguage(), eventType = this._templateEvent) {
    return this._templateLanguageOverrides()?.[language]?.[eventType] || null;
  }

  _templateWarningScopeKey(scope = this._templateScope, language = this._effectiveTemplateLanguage(), eventType = this._templateEvent, deviceId = this._templateDeviceId) {
    return scope === "device"
      ? `device:${String(deviceId || "").trim()}:${eventType}`
      : `language:${language}:${eventType}`;
  }

  _storedIgnoredTemplateWarnings(scope = this._templateScope, language = this._effectiveTemplateLanguage(), eventType = this._templateEvent, deviceId = this._templateDeviceId) {
    const key = this._templateWarningScopeKey(scope, language, eventType, deviceId);
    const values = this._templateData?.templates?.ignored_warnings?.[key];
    return Array.isArray(values) ? values.filter(Boolean) : [];
  }

  _templateOverrideCountForLanguage(language) {
    return Object.keys(this._templateLanguageOverrides()?.[language] || {}).length;
  }

  _templateOverrideCountForDevice(deviceId) {
    return Object.keys(this._templateDeviceOverrides()?.[deviceId] || {}).length;
  }

  _devicesUsingLanguage(language) {
    return this._notificationTargetRows()
      .filter(row => this._deviceTemplateLanguage(row.target) === language)
      .length;
  }

  _templateDraftSignature(value = this._cleanTemplateDraft()) {
    return JSON.stringify(value || {});
  }

  _templateIgnoredSignature(values = this._templateIgnoredWarnings) {
    return JSON.stringify([...(values || [])].filter(Boolean).sort());
  }

  _templateHasUnsavedChanges() {
    return this._templateDraftSignature() !== this._templateDraftSignature(this._templateBaselineDraft)
      || this._templateIgnoredSignature() !== this._templateIgnoredSignature(this._templateBaselineIgnoredWarnings);
  }

  _templateDefault(language = this._templateLanguage, eventType = this._templateEvent) {
    return this._templateData?.defaults?.[language]?.[eventType]
      || this._templateData?.defaults?.en?.[eventType]
      || {};
  }

  _templateEventMeta(eventType = this._templateEvent) {
    return (this._templateData?.event_types || []).find(event => event.id === eventType) || {};
  }

  _templateEventContext(eventType = this._templateEvent) {
    return this._templateData?.contexts?.[eventType] || {};
  }

  _templateSupportsRuleSeverity(eventType = this._templateEvent) {
    const event = this._templateEventMeta(eventType);
    const ctx = this._templateEventContext(eventType);
    return Boolean(event.supports_rule_severity || ctx.supports_rule_severity);
  }

  _templateDeliveryOptions(eventType = this._templateEvent) {
    const event = this._templateEventMeta(eventType);
    const ctx = this._templateEventContext(eventType);
    const source = Array.isArray(event.delivery_behaviors) && event.delivery_behaviors.length
      ? event.delivery_behaviors
      : Array.isArray(ctx.delivery_behaviors) && ctx.delivery_behaviors.length
        ? ctx.delivery_behaviors
        : TEMPLATE_DELIVERY_BEHAVIORS;
    const allowed = new Set(source.filter(item => TEMPLATE_DELIVERY_BEHAVIORS.includes(item)));
    const ordered = ["inherit", "device_default", "info", "warning", "critical", "emergency"]
      .filter(item => item === "inherit" || allowed.has(item));
    if (this._templateSupportsRuleSeverity(eventType) && allowed.has("rule_severity")) {
      ordered.push("rule_severity");
    }
    return ordered.length ? ordered : ["inherit", "device_default", "info", "warning", "critical", "emergency"];
  }

  _normalizeTemplateDeliveryBehavior(value, eventType = this._templateEvent) {
    const behavior = String(value || "inherit").trim();
    const options = this._templateDeliveryOptions(eventType);
    return options.includes(behavior) ? behavior : "inherit";
  }

  _setTemplateDeliveryBehavior(value) {
    this._templatePreview = null;
    this._templateTestResult = null;
    this._setTemplateDraft({
      delivery_behavior: this._normalizeTemplateDeliveryBehavior(value),
    });
  }

  _normalizeTemplateReceiptPolicy(value) {
    const policy = String(value || "inherit").trim();
    return TEMPLATE_RECEIPT_POLICIES.includes(policy) ? policy : "inherit";
  }

  _setTemplateReceiptPolicy(value) {
    this._templatePreview = null;
    this._templateTestResult = null;
    this._setTemplateDraft({
      receipt_policy: this._normalizeTemplateReceiptPolicy(value),
    });
  }

  _templateDeliveryLabel(value) {
    const t = this.t || ((key) => key);
    const id = String(value || "device_default").trim();
    const key = `notifications.messageEditor.delivery.options.${id}`;
    const label = t(key);
    return label === key ? titleCase(id) : label;
  }

  _templateDeliveryBehaviorLabel(value) {
    const t = this.t || ((key) => key);
    const id = String(value || "device_default").trim();
    const key = `notifications.messageEditor.delivery.behavior.${id}`;
    const label = t(key);
    if (label !== key) return label;
    const fallback = `notifications.messageEditor.delivery.options.${id}`;
    const optionLabel = t(fallback);
    return optionLabel === fallback ? titleCase(id) : optionLabel;
  }

  _templateDeliveryDescription(value) {
    const t = this.t || ((key) => key);
    const id = String(value || "device_default").trim();
    const key = `notifications.messageEditor.delivery.optionDescriptions.${id}`;
    const label = t(key);
    return label === key ? "" : label;
  }

  _templateDeliverySourceLabel(value, context = {}) {
    const t = this.t || ((key) => key);
    const id = String(value || "event_default").trim();
    if (id === "language_override" && context.languageLabel) {
      return t("notifications.messageEditor.delivery.source.languageOverrideNamed", { language: context.languageLabel });
    }
    if (id === "device_override" && context.deviceName) {
      return t("notifications.messageEditor.delivery.source.deviceOverrideNamed", { device: context.deviceName });
    }
    const key = `notifications.messageEditor.delivery.source.${id}`;
    const label = t(key);
    if (label !== key) return label;
    const legacyKey = `notifications.messageEditor.delivery.sources.${id}`;
    const legacyLabel = t(legacyKey);
    return legacyLabel === legacyKey ? titleCase(id) : legacyLabel;
  }

  _getDeliveryBehaviorOptionLabel(value, context = {}) {
    const t = this.t || ((key) => key);
    const id = String(value || "inherit").trim();
    if (id !== "inherit") {
      return this._templateDeliveryLabel(id);
    }
    const eventDefault = context.eventDefaultDeliveryBehavior || "device_default";
    const resolved = context.resolvedDeliveryBehavior || eventDefault;
    const source = context.resolvedDeliverySource || "event_default";
    const behavior = this._templateDeliveryBehaviorLabel(context.scopeType === "device" ? resolved : eventDefault);
    if (context.scopeType === "device") {
      return t("notifications.messageEditor.delivery.useInheritedWithValue", { behavior: behavior, source: this._templateDeliverySourceLabel(source, context) });
    }
    return t("notifications.messageEditor.delivery.useEventDefaultWithValue", { behavior: behavior });
  }

  _templateDeliveryRecommendationKey(eventType = this._templateEvent) {
    const id = String(eventType || "");
    if (id === "sensor_alert" || id === "zone_alert" || id.includes("sensor_alert")) {
      return "sensorAlert";
    }
    if (id.includes("sos") || id.includes("duress")) {
      return "sos";
    }
    if (id.startsWith("alarm_") || id.startsWith("entry_delay") || id.includes("still_triggered")) {
      return "alarm";
    }
    return "general";
  }

  _templateDeliveryRecommendation(eventType = this._templateEvent) {
    const t = this.t || ((key) => key);
    const key = `notifications.messageEditor.delivery.recommendations.${this._templateDeliveryRecommendationKey(eventType)}`;
    const label = t(key);
    return label === key ? "" : label;
  }

  _templateDeliveryResultText(delivery = {}) {
    const t = this.t || ((key) => key);
    const behavior = this._templateDeliveryBehaviorLabel(delivery.effective_behavior || delivery.behavior || "device_default");
    const source = this._templateDeliverySourceLabel(delivery.source || "event_default", delivery);
    return t("notifications.messageEditor.delivery.resolved", { behavior: behavior, source: source });
  }

  _loadTemplateDraft() {
    const language = this._effectiveTemplateLanguage();
    const ownOverride = this._templateOverride(language);
    const current = ownOverride || (
      this._templateScope === "device" ? this._templateInheritedOverride(language) : null
    ) || this._templateDefault(language);
    const draft = {
      title: current.title || "",
      message: current.message || "",
      subtitle: current.subtitle || "",
      image: current.image || "",
      delivery_behavior: this._normalizeTemplateDeliveryBehavior(ownOverride?.delivery_behavior || "inherit"),
      receipt_policy: this._normalizeTemplateReceiptPolicy(ownOverride?.receipt_policy || "inherit"),
      actions: Object.fromEntries(
        TEMPLATE_ACTION_LABELS.map(action => [action, current.actions?.[action] || ""]),
      ),
    };
    this._templateDraft = draft;
    this._templateBaselineDraft = this._cleanTemplateDraftFrom(draft);
    const ignored = this._storedIgnoredTemplateWarnings();
    this._templateIgnoredWarnings = [...ignored];
    this._templateBaselineIgnoredWarnings = [...ignored];
    this._templateValidation = null;
    this._templatePreview = null;
    this._templateTestResult = null;
    // Without this the preview shows "{mode_label}" until something is typed.
    this._scheduleTemplatePreview({ saved: true });
  }

  _templateRequestPayload() {
    const language = this._effectiveTemplateLanguage();
    return {
      override_scope: this._templateScope,
      language,
      ...(this._templateScope === "device" ? { device_id: this._templateDeviceId } : {}),
      event_type: this._templateEvent,
    };
  }

  _setTemplateDraft(patch) {
    this._templateDraft = {
      ...(this._templateDraft || {}),
      ...patch,
    };
    this._templatePreview = null;
    this._templateTestResult = null;
    this._scheduleTemplatePreview();
  }

  _setTemplateActionDraft(action, value) {
    this._templateDraft = {
      ...(this._templateDraft || {}),
      actions: {
        ...((this._templateDraft || {}).actions || {}),
        [action]: value,
      },
    };
    this._templatePreview = null;
    this._templateTestResult = null;
    this._scheduleTemplatePreview();
  }

  _scheduleTemplatePreview(options = {}) {
    clearTimeout(this._templatePreviewTimer);
    if (!this.hass || !this._templateData || this._section !== "messageEditor") return;
    this._templatePreviewTimer = setTimeout(() => this._previewTemplate({ live: true, ...options }), 450);
  }

  _cleanTemplateDraft() {
    return this._cleanTemplateDraftFrom(this._templateDraft);
  }

  _cleanTemplateDraftFrom(draft = {}) {
    const clean = {};
    for (const field of ["title", "message", "subtitle", "image"]) {
      const value = String(draft[field] || "").trim();
      if (value) clean[field] = value;
    }
    const deliveryBehavior = this._normalizeTemplateDeliveryBehavior(draft.delivery_behavior);
    if (deliveryBehavior && deliveryBehavior !== "inherit") {
      clean.delivery_behavior = deliveryBehavior;
    }
    const receiptPolicy = this._normalizeTemplateReceiptPolicy(draft.receipt_policy);
    if (receiptPolicy && receiptPolicy !== "inherit") {
      clean.receipt_policy = receiptPolicy;
    }
    const actions = {};
    for (const action of TEMPLATE_ACTION_LABELS) {
      const value = String(draft.actions?.[action] || "").trim();
      if (value) actions[action] = value;
    }
    if (Object.keys(actions).length) clean.actions = actions;
    return clean;
  }

  hasUnsavedDraft() {
    return this._section === "messageEditor" && Boolean(this._templateData) && this._templateHasUnsavedChanges();
  }

  discardUnsavedDraft() {
    if (this._templateData) this._loadTemplateDraft();
  }

  _changeTemplateSelection(action) {
    if (!this._templateHasUnsavedChanges()) {
      action();
      return;
    }
    this._templateUnsavedDialog = { action };
  }

  async _resolveTemplateUnsavedDialog(mode) {
    const dialog = this._templateUnsavedDialog;
    if (!dialog) return;
    if (mode === "cancel") {
      this._templateUnsavedDialog = null;
      return;
    }
    if (mode === "save") {
      const ok = await this._saveTemplate({ silent: true });
      if (!ok) return;
    }
    const action = dialog.action;
    this._templateUnsavedDialog = null;
    if (typeof action === "function") action();
  }

  async _saveTemplateEnabled(enabled) {
    if (!this.hass) return;
    try {
      const data = await this.hass.callApi("POST", "home_alarm/notification_templates", { enabled });
      this._templateData = data;
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (err) {
      this._error = err?.body?.message || err?.message || (this.t || ((key) => key))("notifications.messageEditor.updateFailed");
    }
  }

  async _saveTemplate(options = {}) {
    if (!this.hass || this._templateSaving) return false;
    this._templateSaving = true;
    this._templateValidation = null;
    try {
      const data = await this.hass.callApi("POST", "home_alarm/notification_templates", {
        ...this._templateRequestPayload(),
        template: this._cleanTemplateDraft(),
        ignored_warnings: this._templateIgnoredWarnings || [],
      });
      this._templateData = data;
      this._loadTemplateDraft();
      if (!options.silent) this._notifyToast((this.t || ((key) => key))("notifications.messageEditor.saved"));
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
      return true;
    } catch (err) {
      const body = err?.body || {};
      this._templateValidation = body.errors || body.warnings ? body : { errors: [{ reason: err?.message || "save_failed" }] };
      return false;
    } finally {
      this._templateSaving = false;
    }
  }

  async _previewTemplate(options = {}) {
    if (!this.hass) return;
    const sequence = ++this._templatePreviewSequence;
    this._templatePreviewLoading = true;
    this._templateValidation = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/notification_templates/preview", {
        ...this._templateRequestPayload(),
        // Nothing typed and nothing saved: show what is really sent now.
        template: options.saved && !this._templateOverride(this._effectiveTemplateLanguage()) ? {} : this._cleanTemplateDraft(),
        ignored_warnings: this._templateIgnoredWarnings || [],
      });
      if (sequence !== this._templatePreviewSequence) return;
      this._templatePreview = result;
      this._templateValidation = options.saved ? null : result.validation || null;
    } catch (err) {
      if (sequence !== this._templatePreviewSequence) return;
      const body = err?.body || {};
      this._templatePreview = null;
      this._templateValidation = body.errors || body.warnings ? body : { errors: [{ reason: err?.message || "preview_failed" }] };
      if (!options.live) this._error = null;
    } finally {
      if (sequence === this._templatePreviewSequence) this._templatePreviewLoading = false;
    }
  }

  async _resetTemplate(scope) {
    if (!this.hass) return;
    const t = this.t || ((key) => key);
    if (!(await rubiseConfirm(this, t(scope === "all" ? "notifications.messageEditor.confirmReset.allBody" : "notifications.messageEditor.confirmReset.body"), { danger: true }))) {
      return;
    }
    try {
      const data = await this.hass.callApi("POST", "home_alarm/notification_templates/reset", {
        ...this._templateRequestPayload(),
        reset_scope: scope,
      });
      this._templateData = data;
      this._loadTemplateDraft();
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (err) {
      this._error = err?.body?.message || err?.message || (this.t || ((key) => key))("notifications.messageEditor.resetFailed");
    }
  }

  async _sendTemplateTest() {
    if (!this.hass || this._templateTesting) return;
    const selectedTarget = this._templateTestTarget || (
      this._templateScope === "device" && this._templateDeviceId ? `device:${this._templateDeviceId}` : ""
    );
    const [kind, id] = String(selectedTarget || "").split(":", 2);
    this._templateTestError = "";
    if (!kind || !id) {
      this._templateTestError = (this.t || ((key) => key))("notifications.messageEditor.validation.target_required");
      return;
    }
    this._templateTesting = true;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/notification_templates/test", {
        override_scope: this._templateScope,
        language: this._effectiveTemplateLanguage(),
        event_type: this._templateEvent,
        ...(this._templateScope === "device" ? { template_device_id: this._templateDeviceId } : {}),
        template: this._cleanTemplateDraft(),
        ignored_warnings: this._templateIgnoredWarnings || [],
        ...(kind === "device" ? { device_id: id } : { group_id: id }),
      });
      this._templateTestResult = result;
      this._notifyToast((this.t || ((key) => key))("notifications.messageEditor.testSent"));
    } catch (err) {
      const body = err?.body || {};
      if (body.errors || body.warnings) this._templateValidation = body;
      else this._templateTestError = err?.message || (this.t || ((key) => key))("notifications.messageEditor.testFailed");
    } finally {
      this._templateTesting = false;
    }
  }

  _trackTemplateInput(field, element) {
    this._placeholderField = field || "message";
    this._templateInputElement = element?.shadowRoot?.querySelector?.("input, textarea") || element || null;
  }

  _openPlaceholderDialog(field = "message", element = null) {
    this._trackTemplateInput(field, element);
    this._placeholderSearch = "";
    this._placeholderDialog = true;
  }

  _insertTemplatePlaceholder(placeholder, field = this._placeholderField || "message") {
    const token = `{${placeholder}}`;
    const current = String((this._templateDraft || {})[field] || "");
    const element = this._templateInputElement;
    const start = element && Number.isInteger(element.selectionStart) ? element.selectionStart : current.length;
    const end = element && Number.isInteger(element.selectionEnd) ? element.selectionEnd : start;
    const next = `${current.slice(0, start)}${token}${current.slice(end)}`;
    this._setTemplateDraft({ [field]: next });
    this._placeholderDialog = false;
    queueMicrotask(() => {
      try {
        element?.focus?.();
        element?.setSelectionRange?.(start + token.length, start + token.length);
      } catch (_) { /* Selection support varies by control implementation. */ }
    });
  }

  _ignoreTemplateWarning(warning) {
    const warningId = warning?.warning_id || this._warningIdForTemplateItem(warning);
    if (!warningId) return;
    this._templateIgnoredWarnings = [...new Set([...(this._templateIgnoredWarnings || []), warningId])];
    this._templateValidation = this._filterIgnoredTemplateWarnings(this._templateValidation);
  }

  _warningIdForTemplateItem(item) {
    const reason = item?.reason || "";
    if (reason === "missing_recommended_placeholder") {
      const placeholder = Array.isArray(item?.placeholders) ? item.placeholders[0] : item?.placeholder;
      return placeholder ? `missing_placeholder:${placeholder}` : reason;
    }
    if (reason === "raw_enum_placeholder") {
      return `raw_enum_placeholder:${item?.placeholder || item?.replacement || "unknown"}`;
    }
    return reason;
  }

  _filterIgnoredTemplateWarnings(validation) {
    if (!validation) return validation;
    const ignored = new Set(this._templateIgnoredWarnings || []);
    const ignoredItems = [];
    const warnings = (validation.warnings || []).filter((item) => {
      const warningId = item?.warning_id || this._warningIdForTemplateItem(item);
      if (ignored.has(warningId)) {
        ignoredItems.push({ ...item, warning_id: warningId });
        return false;
      }
      return true;
    });
    return { ...validation, warnings, ignored_warnings: ignoredItems };
  }

  async _exportTemplates() {
    if (!this.hass) return;
    try {
      const result = await this.hass.callApi("GET", "home_alarm/notification_templates/export");
      const blob = new Blob([JSON.stringify(result.message_templates || {}, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "rubise-notification-templates.json";
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      this._templateImportError = err?.body?.message || err?.message || (this.t || ((key) => key))("notifications.messageEditor.exportFailed");
    }
  }

  async _importTemplates() {
    if (!this.hass) return;
    this._templateImportError = null;
    let parsed;
    try {
      parsed = JSON.parse(this._templateImportText || "{}");
    } catch (_) {
      this._templateImportError = (this.t || ((key) => key))("notifications.messageEditor.importInvalidJson");
      return;
    }
    try {
      const data = await this.hass.callApi("POST", "home_alarm/notification_templates/import", {
        message_templates: parsed,
        replace: true,
      });
      this._templateData = data;
      this._loadTemplateDraft();
      this._templateImportText = "";
      this._notifyToast((this.t || ((key) => key))("notifications.messageEditor.importSucceeded"));
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (err) {
      this._templateImportError = err?.body?.message || err?.message || (this.t || ((key) => key))("notifications.messageEditor.importFailed");
    }
  }

  async _sendVolumeOverrideTest(deviceId) {
    if (!this.hass || !deviceId || this._testingDeviceId) return;
    this._testingDeviceId = deviceId;
    this._error = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/notifications/test_device", {
        device_id: deviceId,
        severity: "emergency",
      });
      this._deviceTestResults = {
        ...this._deviceTestResults,
        [deviceId]: result,
      };
      this._notifyToast((this.t || ((key) => key))("notifications.devices.volumeOverride.testSent"));
    } catch (err) {
      const t = this.t || ((key) => key);
      this._error = `${t("notifications.devices.volumeOverride.testFailed")} ${err?.body?.message || err?.message || ""}`.trim();
    } finally {
      this._testingDeviceId = null;
    }
  }

  _renderGeneral() {
    const t = this.t || ((key) => key);
    const n = this._notif;
    const shortcuts = [
      {
        id: "devices",
        titleKey: "notifications.general.shortcuts.devices.title",
        descKey: "notifications.general.shortcuts.devices.description",
        actionKey: "notifications.general.shortcuts.devices.action",
      },
      {
        id: "groups",
        titleKey: "notifications.general.shortcuts.groups.title",
        descKey: "notifications.general.shortcuts.groups.description",
        actionKey: "notifications.general.shortcuts.groups.action",
      },
      {
        id: "rules",
        titleKey: "notifications.general.shortcuts.rules.title",
        descKey: "notifications.general.shortcuts.rules.description",
        actionKey: "notifications.general.shortcuts.rules.action",
      },
      {
        id: "escalation",
        titleKey: "notifications.general.shortcuts.escalation.title",
        descKey: "notifications.general.shortcuts.escalation.description",
        actionKey: "notifications.general.shortcuts.escalation.action",
      },
      {
        id: "messageEditor",
        titleKey: "notifications.general.shortcuts.messageEditor.title",
        descKey: "notifications.general.shortcuts.messageEditor.description",
        actionKey: "notifications.general.shortcuts.messageEditor.action",
      },
      {
        id: "reminder",
        titleKey: "notifications.general.shortcuts.reminder.title",
        descKey: "notifications.general.shortcuts.reminder.description",
        actionKey: "notifications.general.shortcuts.reminder.action",
      },
    ];
    return html`
      <div class="field-row">
        <div>
          <div class="field-label">${t("notifications.enableNotifications")}</div>
          <div class="field-desc">${t("notifications.enableNotificationsHelp")}</div>
        </div>
        <ha-switch
          .checked=${n.enabled !== false}
          @change=${e => this._patchNotif({ enabled: e.target.checked })}
        ></ha-switch>
      </div>
      <div class="shortcut-section">
        <div class="shortcut-title">${t("notifications.general.shortcuts.title")}</div>
        <div class="shortcut-grid">
          ${shortcuts.map((shortcut) => html`
            <div class="shortcut-card" role="button" tabindex="0" @click=${() => this._openSection(shortcut.id)} @keydown=${(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                this._openSection(shortcut.id);
              }
            }}>
              <div class="shortcut-card-title">${t(shortcut.titleKey)}</div>
              <div class="shortcut-card-desc">${t(shortcut.descKey)}</div>
              <div>
                <rubise-button outlined @click=${(e) => {
                  e.stopPropagation();
                  this._openSection(shortcut.id);
                }}>${t(shortcut.actionKey)}</rubise-button>
              </div>
            </div>
          `)}
        </div>
      </div>
    `;
  }

  _targetType(did, dev) {
    const raw = dev?.target_type || dev?.type || (did.startsWith("mobile_app_") ? "mobile_app" : "legacy_notify_service");
    if (raw === "custom_event") return "event_output";
    if (raw === "notify_service") return "legacy_notify_service";
    return raw;
  }

  _notificationTargetRows() {
    return notificationTargetCatalog(this._notif, this.config?.users || []);
  }

  _notificationTargetEntries() {
    return notificationTargetEntries(this._notif, this.config?.users || []);
  }

  _renderNotificationTargetLabel(id, device) {
    const t = this.t || ((key) => key);
    const row = device?._notificationTarget;
    const readinessKey = {
      ready: "notifications.targets.status.ready",
      disabled: "notifications.targets.status.disabled",
      needs_attention: "notifications.targets.status.needs_attention",
    }[row?.readiness] || "notifications.targets.status.needs_attention";
    return html`
      <span>
        ${device?.name || device?.service || id}
        ${notificationTargetAppKey(row) ? html`<span class="tag">${t(`notifications.targets.${notificationTargetAppKey(row)}`)}</span>` : ""}
        ${row?.assignedUserName ? html`<span class="field-desc">${row.assignedUserName}</span>` : ""}
        ${row?.readiness && row.readiness !== "ready"
          ? html`<span class="field-desc">(${t(readinessKey)})</span>`
          : ""}
      </span>
    `;
  }

  _renderDevices() {
    const t = this.t || ((key) => key);
    const devices = this._notif.devices ?? {};
    const entries = this._notificationTargetEntries();

    const NOTIF_MODES = [
      { key: "silent",  labelKey: "notifications.modes.silent" },
      { key: "vibrate", labelKey: "notifications.modes.vibrate" },
      { key: "sound",   labelKey: "notifications.modes.sound" },
    ];
    const ESC_MODES = [
      { key: "",        labelKey: "notifications.sameAsNotificationMode" },
      { key: "silent",  labelKey: "notifications.modes.silent" },
      { key: "vibrate", labelKey: "notifications.modes.vibrate" },
      { key: "sound",   labelKey: "notifications.modes.sound" },
    ];
    const OVERRIDE_PROFILES = [
      { key: "critical", labelKey: "notifications.devices.volumeOverride.profileCritical" },
      { key: "android_alarm_stream", labelKey: "notifications.devices.volumeOverride.profileAndroidAlarmStream" },
      { key: "ios_critical", labelKey: "notifications.devices.volumeOverride.profileIosCritical" },
    ];
    const PLATFORM_OVERRIDES = [
      { key: "auto", labelKey: "notifications.devices.platform.auto" },
      { key: "android", labelKey: "notifications.devices.platform.android" },
      { key: "ios", labelKey: "notifications.devices.platform.ios" },
      { key: "unknown", labelKey: "notifications.devices.platform.unknown" },
    ];
    const languageOptions = this._notificationLanguages;
    const officialLanguages = languageOptions.filter(lang => lang.category !== "fun");
    const funLanguages = languageOptions.filter(lang => lang.category === "fun");
    const renderLanguageOptions = (items, selected) => items.map(l => html`
      <option value=${l.id} ?selected=${selected === l.id}>
        ${l.nativeLabel || l.label || l.id}
      </option>
    `);
    const stringifyPayloadPreview = (payload) => {
      if (!payload || typeof payload !== "object") return "";
      try {
        return JSON.stringify(payload, null, 2);
      } catch (_) {
        return String(payload);
      }
    };
    const overrideProfileLabel = (profile) => {
      const key = normalizeOverrideProfile(profile, "critical");
      return t(
        key === "android_alarm_stream"
          ? "notifications.devices.volumeOverride.profileAndroidAlarmStream"
          : key === "ios_critical"
            ? "notifications.devices.volumeOverride.profileIosCritical"
            : "notifications.devices.volumeOverride.profileCritical",
      );
    };
    const safeLabel = (key, fallback) => {
      const label = t(key);
      return label === key ? fallback : label;
    };
    const severityLabel = (severity) => {
      const id = String(severity || "warning").trim().toLowerCase();
      return safeLabel(`notifications.devices.severity.${id}`, titleCase(id));
    };
    const platformLabel = (platform) => {
      const id = normalizePlatformValue(platform, "unknown", true);
      return safeLabel(`notifications.devices.platform.${id}`, titleCase(id));
    };
    const platformSourceLabel = (source) => {
      const id = String(source || "unknown").trim().toLowerCase();
      return safeLabel(`notifications.devices.platform.sources.${id}`, titleCase(id));
    };
    const platformConfidenceLabel = (value) => {
      const id = String(value || "unknown").trim().toLowerCase();
      return safeLabel(`notifications.devices.platform.confidence.${id}`, titleCase(id));
    };

    return html`
      <ha-card style="margin-bottom:16px">
        <div class="card-content">
          <div class="section-title">${t("notificationsHelp.content.transportDiscoveryTitle")}</div>
          <p>${t("notificationsHelp.content.transportDiscoveryBody")}</p>
          <ha-alert alert-type="info">${t("notificationsHelp.content.html5TransportBody")}</ha-alert>
          ${this._discoveryError ? html`<ha-alert alert-type="error">${this._discoveryError}</ha-alert>` : ""}
          <rubise-button outlined @click=${this._discoverDevices} ?disabled=${this._discovering}>
            ${this._discovering ? t("devices.actions.scanning") : t("devices.actions.refreshMobileDevices")}
          </rubise-button>
        </div>
      </ha-card>
      ${entries.length === 0 ? html`<div class="empty-state">${t("notifications.noTargets")}</div>` : ""}
      ${entries.map(([did, dev]) => {
        const settings  = dev.settings  ?? {};
        const esc       = dev.escalation ?? {};
        const savedLang  = settings.language ?? dev.language ?? "en";
        const pendingLang = this._deviceLangEdits[did];
        const displayLang = this._normalizeNotificationLanguageId(pendingLang ?? savedLang);
        const isDirty     = pendingLang !== undefined && pendingLang !== savedLang;
        const notifMode   = normalizeNotificationMode(settings.notification_mode, "sound");
        const receiptTracking = String(settings.receipt_tracking || "automatic");
        const lockScreenPrivacy = String(settings.lock_screen_privacy || "full");
        const alarmDefaults = defaultAlarmPresentation(dev.rubise_usage_profile);
        const savedAlarm = settings.alarm_presentation && typeof settings.alarm_presentation === "object"
          ? settings.alarm_presentation : null;
        const alarmPresentation = { ...alarmDefaults, ...(savedAlarm || {}) };
        const actionInput = ACTION_INPUT_METHODS.includes(settings.action_input)
          ? settings.action_input : defaultActionInput(dev.rubise_usage_profile);
        const patchAlarm = (key, value) => this._patchNotif({ devices: { [did]: { settings: {
          alarm_presentation: { ...alarmPresentation, [key]: value },
        } } } });
        const severityModes = effectiveSeverityModes(settings);
        const overrideAllowed = settings.allow_volume_override === true;
        const overrideSeverities = effectiveOverrideSeverities(settings);
        const overrideProfile = normalizeOverrideProfile(settings.override_profile, "critical");
        const escEnabled  = esc.enabled  === true;
        const escInterval = esc.interval_seconds ?? 30;
        const escRepeats  = esc.max_repeats ?? 0;
        const escMode     = esc.mode_override ?? "";
        const targetType  = this._targetType(did, dev);
        const isEvent     = targetType === "event_output";
        const isMobile    = targetType === "mobile_app" || targetType === "rubise_native_app";
        const targetIcon  = ({
          event_output: "mdi:export-variant",
          html5_push: "mdi:web",
          notify_entity: "mdi:message-badge-outline",
          legacy_notify_service: "mdi:bell-outline",
          mobile_app: "mdi:cellphone",
          rubise_native_app: "mdi:shield-cellphone",
        })[targetType] || "mdi:bell-outline";
        const available   = isEvent ? true : dev.available === true;
        const platformInfo = notificationPlatformInfo({ ...dev, settings });
        const platform    = platformInfo.effectivePlatform;
        const testing     = this._testingDeviceId === did;
        const lastTest    = this._deviceTestResults?.[did];
        const lastPolicy  = lastTest?.policy || {};
        const payloadData = lastTest?.payload_preview?.data;
        const mismatchWarning = (
          (overrideProfile === "android_alarm_stream" && platform === "ios")
          || (overrideProfile === "ios_critical" && platform === "android")
        );

        return html`
          <div class="device-row" style="flex-wrap:wrap;align-items:flex-start">
            <ha-icon icon=${targetIcon} style="--mdc-icon-size:24px;color:var(--rubise-text-2);margin-top:2px"></ha-icon>
            <div class="device-info">
              <div class="device-name">${this._renderNotificationTargetLabel(did, dev)}</div>
              <div class="device-meta">
                ${isEvent ? html`${t("notifications.customEventMeta", { event: dev.event_type ?? did })}` : html`${t("common.id")}: ${did}`}
                · ${dev.enabled === true ? t("common.enabled") : t("common.disabled")}
                · ${available ? t("common.available") : t("common.unavailable")}
              </div>
            </div>
          </div>
          <!-- Language -->
          <div class="field-row" style="padding-left:40px">
            <div class="field-label">${t("notifications.notificationLanguage")}</div>
            <select class="ha-select"
              @change=${e => {
                const val = e.target.value;
                if (val) this._deviceLangEdits = { ...this._deviceLangEdits, [did]: val };
              }}
            >
              ${officialLanguages.length ? html`
                <optgroup label=${t("system.officialLanguages")}>
                  ${renderLanguageOptions(officialLanguages, displayLang)}
                </optgroup>
              ` : ""}
              ${funLanguages.length ? html`
                <optgroup label=${t("system.funStyles")}>
                  ${renderLanguageOptions(funLanguages, displayLang)}
                </optgroup>
              ` : ""}
            </select>
            ${isDirty ? html`
              <rubise-button raised style="margin-left:8px" @click=${() => {
                const lang = this._deviceLangEdits[did];
                this._patchNotif({ devices: { [did]: { settings: { language: lang } } } });
                const edits = { ...this._deviceLangEdits };
                delete edits[did];
                this._deviceLangEdits = edits;
              }}>${t("common.save")}</rubise-button>
            ` : ""}
          </div>
          ${isEvent ? html`
            <div class="field-row" style="padding-left:40px">
              <div>
                <div class="field-label">${t("notifications.delivery")}</div>
                <div class="field-desc">${t("notifications.deliveryHelp")}</div>
              </div>
            </div>
          ` : !isMobile ? html`
            <div class="field-row" style="padding-left:40px;align-items:flex-start">
              <div>
                <div class="field-label">${t("notifications.compatibility.capabilitiesTitle")}</div>
                <div class="field-desc">${t("notifications.compatibility.capabilitiesHelp")}</div>
                <div class="devices-in-group" style="padding-left:0;margin-top:8px">
                  ${Object.entries(dev.capabilities || {}).map(([capability, support]) => html`
                    <span class="tag">${capability.replaceAll("_", " ")}: ${support.replaceAll("_", " ")}</span>
                  `)}
                </div>
              </div>
            </div>
          ` : html`
            <!-- Notification mode -->
            <div class="field-row" style="padding-left:40px">
              <div>
                <div class="field-label">${t("notifications.devices.defaultMode")}</div>
                <div class="field-desc">${t("notifications.devices.defaultModeHelp")}</div>
                <div class="field-desc">${t("notifications.devices.defaultModeClarification")}</div>
              </div>
              <select class="ha-select"
                @change=${e => this._patchNotif({ devices: { [did]: { settings: { notification_mode: e.target.value } } } })}
              >
                ${NOTIF_MODES.map(m => html`<option value=${m.key} ?selected=${notifMode === m.key}>${t(m.labelKey)}</option>`)}
              </select>
            </div>
            <div class="field-row" style="padding-left:40px">
              <div>
                <div class="field-label">${t("notifications.devices.receipts.title")}</div>
                <div class="field-desc">${t("notifications.devices.receipts.description")}</div>
              </div>
              <select class="ha-select"
                @change=${e => this._patchNotif({ devices: { [did]: { settings: { receipt_tracking: e.target.value } } } })}
              >
                ${["automatic", "request", "disabled"].map(policy => html`
                  <option value=${policy} ?selected=${receiptTracking === policy}>
                    ${t(`notifications.devices.receipts.${policy}`)}
                  </option>
                `)}
              </select>
            </div>
            ${targetType === "rubise_native_app" || targetType === "mobile_app" ? html`
              <div class="field-row" style="padding-left:40px" data-lock-screen-privacy=${did}>
                <div>
                  <div class="field-label">${t("notifications.devices.lockScreenPrivacy.title")}</div>
                  <div class="field-desc">${t("notifications.devices.lockScreenPrivacy.description")}</div>
                  <div class="field-desc">${t(targetType === "mobile_app"
                    ? "notifications.devices.lockScreenPrivacy.companionNote"
                    : "notifications.devices.lockScreenPrivacy.duress")}</div>
                </div>
                <select class="ha-select"
                  @change=${e => this._patchNotif({ devices: { [did]: { settings: { lock_screen_privacy: e.target.value } } } })}
                >
                  ${["full", "hide_sensitive", "generic", "hide_names"].map(mode => html`
                    <option value=${mode} ?selected=${lockScreenPrivacy === mode}>
                      ${t(`notifications.devices.lockScreenPrivacy.${mode}`)}
                    </option>
                  `)}
                </select>
              </div>
            ` : ""}
            ${targetType === "rubise_native_app" ? html`
              <div class="field-row" style="padding-left:40px;align-items:flex-start" data-alarm-presentation=${did}>
                <div>
                  <div class="field-label">${t("notifications.devices.alarmPresentation.title")}</div>
                  <div class="field-desc">${t("notifications.devices.alarmPresentation.description")}</div>
                  <div class="field-desc">${t(dev.rubise_usage_profile === "shared_alarm_interface"
                    ? "notifications.devices.alarmPresentation.defaultsPanel"
                    : "notifications.devices.alarmPresentation.defaultsPersonal")}</div>
                </div>
                <div style="display:flex;flex-direction:column;gap:6px;min-width:220px">
                  <label class="field-desc">${t("notifications.devices.alarmPresentation.style")}
                    <select class="ha-select" data-alarm-field="style"
                      @change=${e => patchAlarm("style", e.target.value)}>
                      ${ALARM_PRESENTATION_STYLES.map(style => html`
                        <option value=${style} ?selected=${alarmPresentation.style === style}>
                          ${t(`notifications.devices.alarmPresentation.styles.${style}`)}
                        </option>
                      `)}
                    </select>
                  </label>
                  <label class="field-desc">${t("notifications.devices.alarmPresentation.sound")}
                    <select class="ha-select" data-alarm-field="sound"
                      @change=${e => patchAlarm("sound", e.target.value)}>
                      ${ALARM_PRESENTATION_SOUNDS.map(sound => html`
                        <option value=${sound} ?selected=${alarmPresentation.sound === sound}>
                          ${t(`notifications.devices.alarmPresentation.sounds.${sound}`)}
                        </option>
                      `)}
                    </select>
                  </label>
                  <label class="field-desc">
                    <input type="checkbox" data-alarm-field="persistent" .checked=${alarmPresentation.persistent === true}
                      @change=${e => patchAlarm("persistent", e.target.checked)}>
                    ${t("notifications.devices.alarmPresentation.persistent")}
                  </label>
                  <label class="field-desc">
                    <input type="checkbox" data-alarm-field="repeat_sound" .checked=${alarmPresentation.repeat_sound === true}
                      @change=${e => patchAlarm("repeat_sound", e.target.checked)}>
                    ${t("notifications.devices.alarmPresentation.repeatSound")}
                  </label>
                  ${savedAlarm ? html`
                    <rubise-button dense outlined data-alarm-field="reset"
                      @click=${() => this._patchNotif({ devices: { [did]: { settings: { alarm_presentation: null } } } })}>
                      ${t("notifications.devices.alarmPresentation.reset")}
                    </rubise-button>
                  ` : ""}
                </div>
              </div>
              <div class="field-row" style="padding-left:40px;align-items:flex-start" data-action-input=${did}>
                <div>
                  <div class="field-label">${t("notifications.devices.actionInput.title")}</div>
                  <div class="field-desc">${t("notifications.devices.actionInput.description")}</div>
                  ${dev.rubise_device_secure === false && actionInput === "device_unlock" ? html`
                    <div class="field-desc">${t("notifications.devices.actionInput.noScreenLock")}</div>
                  ` : ""}
                </div>
                <select class="ha-select" data-action-input-field style="min-width:220px"
                  @change=${e => this._patchNotif({ devices: { [did]: { settings: { action_input: e.target.value } } } })}>
                  ${ACTION_INPUT_METHODS.map(method => html`
                    <option value=${method} ?selected=${actionInput === method}>
                      ${t(`notifications.devices.actionInput.methods.${method}`)}
                    </option>
                  `)}
                </select>
              </div>
            ` : ""}
            ${dev.rubise_presentation?.mode === "phone_settings_v1" ? html`
              <div class="field-row" style="padding-left:40px" data-phone-settings=${did}>
                <div>
                  <div class="field-label">${t("notifications.devices.phoneSettings.title")}</div>
                  <div class="field-desc">${(dev.rubise_presentation.settings_seq ?? -1) >= (dev.settings_seq ?? 0)
                    ? t("notifications.devices.phoneSettings.upToDate")
                    : t("notifications.devices.phoneSettings.waiting")}</div>
                </div>
              </div>
            ` : ""}
            ${this._renderDeviceSubscriptions(did)}
            <div class="field-row" style="padding-left:40px;align-items:flex-start">
              <div class="severity-card">
                <div class="severity-head">
                  <div>
                    <div class="field-label">${t("notifications.devices.severityBehavior.title")}</div>
                    <div class="field-desc">${t("notifications.devices.severityBehavior.description")}</div>
                    <div class="field-desc">${t("notifications.devices.severityBehavior.osWarning")}</div>
                  </div>
                  <rubise-button dense outlined @click=${() => this._patchNotif({
                    devices: {
                      [did]: {
                        settings: {
                          severity_modes: defaultSeverityModes({ notification_mode: notifMode }),
                        },
                      },
                    },
                  })}>${t("notifications.devices.severityBehavior.resetDefaults")}</rubise-button>
                </div>
                <div class="severity-grid">
                  ${SEVERITY_LEVELS.map(severity => html`
                    <div class="severity-row">
                      <div class="severity-label">${severityLabel(severity)}</div>
                      <select
                        class="ha-select"
                        @change=${e => this._patchNotif({
                          devices: {
                            [did]: {
                              settings: {
                                severity_modes: {
                                  [severity]: e.target.value,
                                },
                              },
                            },
                          },
                        })}
                      >
                        ${NOTIF_MODES.map(mode => html`
                          <option value=${mode.key} ?selected=${severityModes[severity] === mode.key}>
                            ${t(mode.labelKey)}
                          </option>
                        `)}
                      </select>
                    </div>
                  `)}
                </div>
              </div>
            </div>
            <div class="field-row" style="padding-left:40px;align-items:flex-start">
              <div class="override-card">
                <div>
                  <div class="field-label">${t("notifications.devices.volumeOverride.title")}</div>
                  <div class="field-desc">${t("notifications.devices.volumeOverride.description")}</div>
                  <div class="field-desc">${t("notifications.devices.volumeOverride.warning")}</div>
                </div>
                <label class="check-row">
                  <ha-checkbox
                    .checked=${overrideAllowed}
                    @change=${e => this._patchNotif({
                      devices: {
                        [did]: {
                          settings: {
                            allow_volume_override: e.target.checked,
                          },
                        },
                      },
                    })}
                  ></ha-checkbox>
                  ${t("notifications.devices.volumeOverride.allow")}
                </label>
                ${overrideAllowed ? html`
                  <div>
                    <div class="field-label">${t("notifications.devices.volumeOverride.severities")}</div>
                    <div class="check-grid">
                      ${SEVERITY_LEVELS.map(severity => html`
                        <label class="check-row">
                          <ha-checkbox
                            .checked=${overrideSeverities[severity] === true}
                            @change=${e => this._patchNotif({
                              devices: {
                                [did]: {
                                  settings: {
                                    override_severities: {
                                      [severity]: e.target.checked,
                                    },
                                  },
                                },
                              },
                            })}
                          ></ha-checkbox>
                          ${severityLabel(severity)}
                        </label>
                      `)}
                    </div>
                  </div>
                  <div class="severity-row">
                    <div class="severity-label">${t("notifications.devices.volumeOverride.profile")}</div>
                    <select
                      class="ha-select"
                      @change=${e => this._patchNotif({
                        devices: {
                          [did]: {
                            settings: {
                              override_profile: e.target.value,
                            },
                          },
                        },
                      })}
                    >
                      ${OVERRIDE_PROFILES.map(profileOption => html`
                        <option value=${profileOption.key} ?selected=${overrideProfile === profileOption.key}>
                          ${t(profileOption.labelKey)}
                        </option>
                      `)}
                    </select>
                  </div>
                  <div class="test-details">
                    <div class="test-details-title">${t("notifications.devices.platform.title")}</div>
                    <div class="test-details-grid">
                      <div class="test-details-row">
                        <div class="test-details-label">${t("notifications.devices.platform.detected")}</div>
                        <div class="test-details-value">${platformLabel(platformInfo.detectedPlatform)}</div>
                      </div>
                      <div class="test-details-row">
                        <div class="test-details-label">${t("notifications.devices.platform.effective")}</div>
                        <div class="test-details-value">${platformLabel(platformInfo.effectivePlatform)}</div>
                      </div>
                      <div class="test-details-row">
                        <div class="test-details-label">${t("notifications.devices.platform.source")}</div>
                        <div class="test-details-value">${platformSourceLabel(platformInfo.detectedSource)}</div>
                      </div>
                      <div class="test-details-row">
                        <div class="test-details-label">${t("notifications.devices.platform.confidence.label")}</div>
                        <div class="test-details-value">${platformConfidenceLabel(platformInfo.detectedConfidence)}</div>
                      </div>
                      <div class="test-details-row">
                        <div class="test-details-label">${t("notifications.devices.platform.override")}</div>
                        <div class="test-details-value">
                          <select
                            class="ha-select"
                            @change=${e => this._patchNotif({
                              devices: {
                                [did]: {
                                  settings: {
                                    platform_override: e.target.value,
                                  },
                                },
                              },
                            })}
                          >
                            ${PLATFORM_OVERRIDES.map(option => html`
                              <option value=${option.key} ?selected=${platformInfo.platformOverride === option.key}>
                                ${t(option.labelKey)}
                              </option>
                            `)}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div class="field-desc">${t("notifications.devices.platform.help")}</div>
                    ${platformInfo.effectivePlatform === "android" ? html`
                      <div class="field-desc">${t("notifications.devices.platform.detectedAndroidRecommendation")}</div>
                    ` : platformInfo.effectivePlatform === "ios" ? html`
                      <div class="field-desc">${t("notifications.devices.platform.detectedIosRecommendation")}</div>
                    ` : html`
                      <div class="field-desc">${t("notifications.devices.platform.unknownWarning")}</div>
                      ${overrideProfile === "critical" ? html`
                        <div class="field-desc">${t("notifications.devices.volumeOverride.platformUnknownChooseProfile")}</div>
                      ` : ""}
                    `}
                    ${mismatchWarning ? html`
                      <div class="field-desc">${t("notifications.devices.platform.profileMismatchWarning")}</div>
                    ` : ""}
                  </div>
                  <div>
                    <rubise-button
                      dense
                      outlined
                      ?disabled=${testing}
                      @click=${() => this._sendVolumeOverrideTest(did)}
                    >${testing ? `${t("common.loading")}...` : t("notifications.devices.volumeOverride.test")}</rubise-button>
                  </div>
                  ${lastTest ? html`
                    <div class="test-details">
                      <div class="test-details-title">${t("notifications.devices.volumeOverride.lastTest")}</div>
                      <div class="test-details-grid">
                        <div class="test-details-row">
                          <div class="test-details-label">${t("notifications.devices.volumeOverride.effectiveMode")}</div>
                          <div class="test-details-value">${t(`notifications.modes.${lastPolicy.mode || "vibrate"}`)}</div>
                        </div>
                        <div class="test-details-row">
                          <div class="test-details-label">${t("notifications.devices.volumeOverride.overrideActive")}</div>
                          <div class="test-details-value">${lastPolicy.override ? t("common.yes") : t("common.no")}</div>
                        </div>
                        <div class="test-details-row">
                          <div class="test-details-label">${t("notifications.devices.volumeOverride.profile")}</div>
                          <div class="test-details-value">${overrideProfileLabel(lastPolicy.applied_override_profile || lastPolicy.override_profile || "critical")}</div>
                        </div>
                        <div class="test-details-row">
                          <div class="test-details-label">${t("notifications.devices.platform.effective")}</div>
                          <div class="test-details-value">${platformLabel(lastPolicy.effective_platform || "unknown")}</div>
                        </div>
                        <div class="test-details-row">
                          <div class="test-details-label">${t("notifications.devices.volumeOverride.service")}</div>
                          <div class="test-details-value">${lastTest.service || "-"}</div>
                        </div>
                        ${lastPolicy.warning ? html`
                          <div class="test-details-row">
                            <div class="test-details-label">${severityLabel("warning")}</div>
                            <div class="test-details-value">${lastPolicy.warning}</div>
                          </div>
                        ` : ""}
                        <div class="test-details-row">
                          <div class="test-details-label">${t("notifications.devices.volumeOverride.payloadPreview")}</div>
                          <div class="test-details-value">
                            <pre class="payload-preview">${stringifyPayloadPreview(payloadData)}</pre>
                          </div>
                        </div>
                      </div>
                    </div>
                  ` : ""}
                ` : ""}
              </div>
            </div>
          `}
          <!-- Escalation -->
          <div class="field-row" style="padding-left:40px">
            <div>
              <div class="field-label">${t("notifications.escalation")}</div>
              <div class="field-desc">${t("notifications.escalationHelp")}</div>
            </div>
            <ha-switch
              .checked=${escEnabled}
              @change=${e => this._patchNotif({ devices: { [did]: { escalation: { enabled: e.target.checked } } } })}
            ></ha-switch>
          </div>
          ${escEnabled ? html`
            <div class="field-row" style="padding-left:40px">
              <div class="field-label">${t("notifications.repeatInterval")}</div>
              <rubise-textfield
                type="number"
                min="10"
                max="3600"
                style="width:80px"
                .value=${String(escInterval)}
                @change=${e => this._patchNotif({ devices: { [did]: { escalation: { interval_seconds: parseInt(e.target.value, 10) || 30 } } } })}
              ></rubise-textfield>
            </div>
            <div class="field-row" style="padding-left:40px">
              <div>
                <div class="field-label">${t("notifications.maxRepeats")}</div>
                <div class="field-desc">${t("notifications.maxRepeatsHelp")}</div>
              </div>
              <rubise-textfield
                type="number"
                min="0"
                max="100"
                style="width:80px"
                .value=${String(escRepeats)}
                @change=${e => this._patchNotif({ devices: { [did]: { escalation: { max_repeats: parseInt(e.target.value, 10) || 0 } } } })}
              ></rubise-textfield>
            </div>
            <div class="field-row" style="padding-left:40px">
              <div class="field-label">${t("notifications.escalationOverride")}</div>
              <select class="ha-select"
                @change=${e => this._patchNotif({ devices: { [did]: { escalation: { mode_override: e.target.value || null } } } })}
              >
                ${ESC_MODES.map(m => html`<option value=${m.key} ?selected=${escMode === m.key}>${t(m.labelKey)}</option>`)}
              </select>
            </div>
          ` : ""}
        `;
      })}
    `;
  }

  _renderGroups() {
    const t = this.t || ((key) => key);
    const groups  = this._notif.groups ?? {};
    const devices = this._notif.devices ?? {};
    const deviceList = this._notificationTargetEntries();
    const enabledDeviceIds = deviceList.filter(([, dev]) => dev.enabled === true).map(([did]) => did);
    const groupOptions = this._groupOptions();

    return html`
      <div class="field-row">
        <rubise-textfield type="number" min="0" max="100"
          label=${(mobileSetupLabels[this.language] || mobileSetupLabels.en).mobileGroupCreationLimit}
          .value=${String(this._notif.mobile_group_creation_limit ?? 5)}
          @change=${e => {
            const limit = Number(e.target.value);
            if (e.target.value === "" || !Number.isInteger(limit) || limit < 0 || limit > 100) {
              e.target.value = String(this._notif.mobile_group_creation_limit ?? 5);
              this._error = t("sensors.bindings.validation.invalidNumber", {max: 100});
              return;
            }
            this._error = null;
            this._dispatchConfig("notification_groups", {action: "settings", mobile_group_creation_limit: limit});
          }}></rubise-textfield>
      </div>
      ${groupOptions.map(g => {
        const isAll = g.key === "all";
        const isBuiltin = BUILTIN_GROUP_KEYS.has(g.key);
        const members = isAll ? enabledDeviceIds : this._groupMembers(g.key);
        return html`
          <div class="group-row" style="align-items:flex-start;flex-wrap:wrap">
            <div style="flex:1">
              <div class="group-name">${g.label}</div>
              <div class="field-desc">
                ${isAll
                  ? t("notifications.virtualAllHelp")
                  : isBuiltin
                    ? t("notifications.builtInGroupHelp")
                    : t("notifications.customGroupHelp")
                }
              </div>
              <div class="devices-in-group">
                ${isAll
                  ? deviceList
                      .filter(([, dev]) => dev.enabled === true)
                      .map(([did, dev]) => html`
                        <span class="tag">${this._renderNotificationTargetLabel(did, dev)}</span>
                      `)
                  : deviceList.map(([did, dev]) => html`
                      <label class="check-row">
                        <ha-checkbox
                          .checked=${members.includes(did)}
                          @change=${e => this._toggleGroupMember(g.key, did, e.target.checked)}
                        ></ha-checkbox>
                        ${this._renderNotificationTargetLabel(did, dev)}
                      </label>
                    `)
                }
                ${deviceList.length === 0 ? html`<span style="font-size:12px;color:var(--rubise-text-2)">${t("notifications.noDevices")}</span>` : ""}
                ${isAll && enabledDeviceIds.length === 0 && deviceList.length > 0
                  ? html`<span style="font-size:12px;color:var(--rubise-text-2)">${t("notifications.noEnabledDevices")}</span>`
                  : ""}
              </div>
            </div>
            <div class="group-actions">
              ${!isAll ? html`<rubise-button outlined @click=${() => this._openEditGroup(g.key)}>${t("common.edit")}</rubise-button>` : ""}
              ${!isBuiltin ? html`
                <rubise-button outlined style="--mdc-theme-primary:var(--rubise-danger,#f44336)" @click=${() => this._removeGroup(g.key)}>${t("common.delete")}</rubise-button>
              ` : ""}
            </div>
          </div>
        `;
      })}
      <div class="field-row">
          <div>
          <div class="field-label">${t("notifications.customGroups")}</div>
          <div class="field-desc">${t("notifications.customGroupsHelp")}</div>
        </div>
        <rubise-button outlined @click=${this._openAddGroup}>${t("notifications.addGroup")}</rubise-button>
      </div>
      ${this._renderGroupDialog()}
    `;
  }

  _renderGroupDialog() {
    if (!this._groupDialog) return html``;
    const t = this.t || ((key) => key);
    const f = this._groupForm ?? {};
    const deviceList = this._notificationTargetEntries();
    const isEdit = this._groupDialog.mode === "edit";
    const isBuiltin = BUILTIN_GROUP_KEYS.has(f.key);
    return html`
      <rubise-dialog open icon="mdi:bell" heading="${isEdit ? t("notifications.editGroup") : t("notifications.addNotificationGroup")}" @closed=${this._closeGroupDialog}>
        <div class="group-dialog">
          ${this._groupError ? html`<ha-alert alert-type="error">${this._groupError}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("notifications.groupName")}
            .value=${f.label ?? ""}
            ?disabled=${isBuiltin}
            @input=${e => this._patchGroupForm({ label: e.target.value })}
          ></rubise-textfield>
          ${isEdit && !isBuiltin ? html`
            <div class="field-desc">${t("notifications.internalKey")}: <code>${f.key}</code></div>
          ` : ""}
          ${isBuiltin ? html`
            <div class="field-desc">${t("notifications.builtInFixedKey")}</div>
          ` : ""}
          ${!isBuiltin ? html`<label class="check-row">
            <ha-checkbox .checked=${f.self_join === true}
              @change=${e => this._patchGroupForm({self_join: e.target.checked})}></ha-checkbox>
            ${(mobileSetupLabels[this.language] || mobileSetupLabels.en).mobileSelfJoin}
          </label>` : ""}
          <div>
            <div class="field-label">${t("notifications.members")}</div>
            <div class="devices-in-group" style="padding-left:0">
              ${deviceList.map(([did, dev]) => html`
                <label class="check-row">
                  <ha-checkbox
                    .checked=${(f.devices ?? []).includes(did)}
                    @change=${() => this._toggleGroupFormDevice(did)}
                  ></ha-checkbox>
                  ${this._renderNotificationTargetLabel(did, dev)}
                </label>
              `)}
              ${deviceList.length === 0 ? html`<span class="field-desc">${t("notifications.noTargetsConfigured")}</span>` : ""}
            </div>
          </div>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeGroupDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._groupSaving} @click=${this._saveGroupDialog}>
              ${this._groupSaving ? t("common.saving") : t("common.save")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderRules() {
    const t = this.t || ((key) => key);
    const rules   = this._notif.rules ?? {};
    const devices = this._notif.devices ?? {};
    const groupOptions = this._groupOptions();
    const deviceOptions = this._notificationTargetEntries();

    const targetLabel = (target) => {
      const names = [];
      for (const g of target?.groups ?? []) {
        names.push(this._groupLabel(g));
      }
      for (const did of target?.devices ?? []) {
        names.push(devices[did]?.name ?? did);
      }
      return names.length ? names.join(", ") : t("notifications.nobody");
    };

    const policies = this._notif.event_policies ?? {};
    const asRule = (raw) => Array.isArray(raw) ? { enabled: raw.length > 0, target: { groups: raw, devices: [] } } : raw;
    const eventRows = EVENT_TYPES.map(et => {
        // Support both legacy list format and new object format
        const raw     = rules[et.key];
        const inherited = raw == null && Boolean(et.inherits);
        const fallback = (inherited ? (rules[et.inherits] ?? DEFAULT_RULES[et.inherits]) : null)
                      ?? DEFAULT_RULES[et.key]
                      ?? { enabled: false, target: { groups: [], devices: [] } };
        const rule    = asRule(raw ?? fallback);
        const target  = rule.target ?? {};
        const enabled = rule.enabled !== false;
        const label   = targetLabel(target);
        const policy  = { ...defaultEventPolicy(et.key), ...(policies[et.key] ?? {}) };
        const patchPolicy = (change) => this._patchNotif({ event_policies: { [et.key]: change } });

        return html`
          <div class="rule-row" style="flex-wrap:wrap" data-rule=${et.key}>
            <div style="flex:1;min-width:120px">
              <div class="rule-event">${t(et.labelKey)}</div>
              <div class="rule-target">${enabled ? label : t("notifications.disabled")}</div>
              ${inherited ? html`
                <div class="field-desc" data-rule-inherits>
                  ${t("notifications.rulesPanel.followsRule", { rule: t(`notifications.eventTypes.${et.inherits}`) })}
                </div>
              ` : ""}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span style="font-size:12px;color:var(--rubise-text-2)">${t("notifications.enabled")}</span>
              <ha-switch
                .checked=${enabled}
                @change=${e => this._patchNotif({ rules: { [et.key]: { ...rule, enabled: e.target.checked } } })}
              ></ha-switch>
            </div>
            <div class="rule-target-grid">
              <div>
                <div class="field-label">${t("notifications.notifyGroups")}</div>
                ${groupOptions.map(g => {
                  const targetGroups = target.groups ?? [];
                  return html`
                    <label class="check-row">
                      <ha-checkbox
                        .checked=${targetGroups.includes(g.key)}
                        @change=${e => {
                          const current = [...targetGroups];
                          const updated = e.target.checked
                            ? [...current, g.key]
                            : current.filter(x => x !== g.key);
                          this._patchNotif({ rules: { [et.key]: { ...rule, target: { ...target, groups: updated } } } });
                        }}
                      ></ha-checkbox>
                      ${g.label}
                    </label>
                  `;
                })}
              </div>
              <div>
                <div class="field-label">${t("notifications.individualDevices")}</div>
                ${deviceOptions.length ? deviceOptions.map(([deviceId, dev]) => {
                  const targetDevices = target.devices ?? [];
                  return html`
                    <label class="check-row">
                      <ha-checkbox
                        .checked=${targetDevices.includes(deviceId)}
                        @change=${e => {
                          const current = [...targetDevices];
                          const updated = e.target.checked
                            ? [...current, deviceId]
                            : current.filter(x => x !== deviceId);
                          this._patchNotif({ rules: { [et.key]: { ...rule, target: { ...target, devices: updated } } } });
                        }}
                      ></ha-checkbox>
                      ${this._renderNotificationTargetLabel(deviceId, dev)}
                    </label>
                  `;
                }) : html`<div class="field-desc">${t("notifications.noDevices")}</div>`}
              </div>
            </div>
            <div class="rule-policy" data-event-policy=${et.key}
              style="flex-basis:100%;display:flex;flex-wrap:wrap;gap:8px 20px;align-items:center">
              <div class="field-label" style="flex-basis:100%">${t("notifications.rulesPanel.phoneChoices")}</div>
              ${SAFETY_EVENTS.has(et.key) ? html`
                <span class="tag" data-safety-lock>${t("notifications.rulesPanel.safetyLocked")}</span>
              ` : html`
                <label class="check-row">
                  <ha-checkbox data-policy-locked .checked=${policy.locked === true}
                    @change=${e => patchPolicy({ locked: e.target.checked })}></ha-checkbox>
                  ${t("notifications.rulesPanel.alwaysOn")}
                </label>
              `}
              <label class="check-row">
                ${t("notifications.rulesPanel.whoCanTurnOn")}
                <select class="ha-select" data-policy-opt-in
                  @change=${e => patchPolicy({ opt_in: e.target.value })}>
                  ${OPT_IN_POLICIES.map(choice => html`
                    <option value=${choice} ?selected=${policy.opt_in === choice}>
                      ${t(`notifications.rulesPanel.optIn.${choice}`)}
                    </option>
                  `)}
                </select>
              </label>
              <label class="check-row" title=${t("notifications.rulesPanel.ringThroughHelp")}>
                <ha-checkbox data-policy-ring-through .checked=${policy.ring_through === true}
                  @change=${e => patchPolicy({ ring_through: e.target.checked })}></ha-checkbox>
                ${t("notifications.rulesPanel.ringThrough")}
              </label>
            </div>
          </div>
        `;
    });

    return html`
      <div class="rules-page">
        <div class="rules-header">
          <h2>${t("notifications.rulesPanel.title")}</h2>
          <div class="field-desc">${t("notifications.rulesPanel.description")}</div>
        </div>
        <section class="rules-card">
          <div>
            <h3>${t("notifications.rulesPanel.eventRouting")}</h3>
            <div class="field-desc">${t("notifications.ruleHelp")}</div>
          </div>
          ${eventRows}
        </section>
        <section class="rules-card">
          <div>
            <h3>${t("notifications.rulesPanel.repeatPolicies")}</h3>
            <div class="field-desc">${t("notifications.rulesPanel.reminderPolicyDescription")}</div>
          </div>
          <div class="info-note" style="margin:0">
            <ha-icon icon="mdi:bell-repeat-outline"></ha-icon>
            <span>${t("notifications.rulesPanel.remindersAreFollowUps")}</span>
          </div>
          ${this._renderReminderPolicy()}
        </section>
        <section class="rules-card">
          <div>
            <h3>${t("notifications.rulesPanel.diagnostics")}</h3>
            <div class="field-desc">${t("notifications.rulesPanel.diagnosticsDescription")}</div>
          </div>
          <div class="tag-list">
            <span class="tag">${t("notifications.rulesPanel.routingCount", { count: String(EVENT_TYPES.length) })}</span>
            <span class="tag">${t("notifications.rulesPanel.enabledDevicesCount", { count: String(deviceOptions.filter(([, dev]) => dev?.enabled === true).length) })}</span>
          </div>
        </section>
      </div>
    `;
  }

  async _loadDeviceSubscriptions(did) {
    try {
      const data = await this.hass.callApi(
        "GET", `home_alarm/notifications/device_subscriptions?device_id=${encodeURIComponent(did)}`);
      this._subscriptionRows = { ...(this._subscriptionRows ?? {}), [did]: data?.devices?.[did] ?? [] };
    } catch (_err) {
      this._subscriptionRows = { ...(this._subscriptionRows ?? {}), [did]: null };
    }
  }

  _setDeviceSubscription(did, key, on) {
    this._patchNotif({ devices: { [did]: { settings: { subscriptions: { [key]: on } } } } });
    // The server works out the effect (groups, locks, policies); read it back.
    setTimeout(() => this._loadDeviceSubscriptions(did), 600);
  }

  // A rule reaches a phone through a group, directly, or as "user:<id>" because
  // its person was chosen.
  _viaLabel(via) {
    const value = String(via || "");
    if (!value.startsWith("user:")) return this._groupLabel(value);
    const userId = value.slice(5);
    const user = (this.config?.users || []).find(item => String(item?.id) === userId);
    const t = this.t || ((key) => key);
    return t("notifications.devices.receives.viaPerson", { name: user?.name || userId });
  }

  // Cloud delivery to RUBISE phones keeps 128 bytes of title and 512 of body.
  _rubiseCloudCuts(rendered) {
    const bytes = (value) => new TextEncoder().encode(String(value || "")).length;
    return {
      title: bytes(rendered?.title) > RUBISE_CLOUD_TITLE_BYTES,
      message: bytes(rendered?.message) > RUBISE_CLOUD_BODY_BYTES,
    };
  }

  _renderRubiseTestPreview(item) {
    const t = this.t || ((key) => key);
    const preview = item.rubise_preview || {};
    const row = this._notificationTargetRows().find(entry => entry.id === item.device_id);
    const severity = ["emergency", "critical", "high"].includes(preview.severity) ? preview.severity : "app_default";
    return html`
      <div class="rubise-test-preview">
        <div class="field-label">${t("notifications.messageEditor.rubise.previewTitle", { device: row ? notificationTargetDisplayName(row, t) : item.device_id })}</div>
        <div><strong>${preview.title}</strong></div>
        ${preview.subtitle ? html`<div class="field-desc">${preview.subtitle}</div>` : ""}
        <div style="white-space:pre-line">${preview.body}</div>
        <div class="field-desc">${t("notifications.messageEditor.rubise.previewSeverity", { severity: t(`notifications.messageEditor.rubise.severity.${severity}`) })}</div>
        ${preview.cloud_title_cut ? html`<div class="field-desc rubise-cut-warning">${t("notifications.messageEditor.rubise.titleCut")}</div>` : ""}
        ${preview.cloud_body_cut ? html`<div class="field-desc rubise-cut-warning">${t("notifications.messageEditor.rubise.bodyCut")}</div>` : ""}
      </div>
    `;
  }

  _renderDeviceSubscriptions(did) {
    const t = this.t || ((key) => key);
    const rows = this._subscriptionRows?.[did];
    const reason = (row) => {
      if (row.reason === "groups") {
        return row.via.includes("direct") && row.via.length === 1
          ? t("notifications.devices.receives.reasons.direct")
          : t("notifications.devices.receives.reasons.groups", { groups: row.via.filter(v => v !== "direct").map(v => this._viaLabel(v)).join(", ") });
      }
      if (row.key === "sensor_alert" && row.targeted) {
        return t("notifications.devices.receives.reasons.sensorRules", { rules: row.via.join(", ") });
      }
      return t(`notifications.devices.receives.reasons.${row.reason}`);
    };
    return html`
      <details class="field-row" style="padding-left:40px;display:block" data-device-subscriptions=${did}
        @toggle=${e => { if (e.target.open && rows === undefined) this._loadDeviceSubscriptions(did); }}>
        <summary class="field-label" style="cursor:pointer">${t("notifications.devices.receives.title")}</summary>
        <div class="field-desc">${t("notifications.devices.receives.description")}</div>
        ${rows === undefined ? html`<div class="field-desc">${t("common.loading")}</div>`
          : rows === null ? html`<div class="field-desc">${t("notifications.devices.receives.loadFailed")}</div>`
          : rows.map(row => html`
            <div class="check-row" style="justify-content:space-between" data-subscription=${row.key}>
              <div>
                <div>${t(`notifications.eventTypes.${row.key}`)}</div>
                <div class="field-desc">${reason(row)}</div>
              </div>
              <ha-switch .checked=${row.on} .disabled=${!row.changeable}
                @change=${e => this._setDeviceSubscription(did, row.key, e.target.checked)}></ha-switch>
            </div>
          `)}
        <div class="check-row" style="justify-content:space-between" data-skip-own-actions=${did}>
          <div>
            <div>${t("notifications.devices.receives.skipOwnActions")}</div>
            <div class="field-desc">${t("notifications.devices.receives.skipOwnActionsHelp")}</div>
          </div>
          <ha-switch .checked=${this._notif.devices?.[did]?.settings?.skip_own_actions === true}
            @change=${e => this._patchNotif({ devices: { [did]: { settings: { skip_own_actions: e.target.checked } } } })}></ha-switch>
        </div>
      </details>
    `;
  }

  _renderReminderPolicy() {
    const t = this.t || ((key) => key);
    const reminder          = this._notif.reminder ?? {};
    const actionable        = this._notif.actionable ?? {};
    const enabled           = reminder.enabled === true;
    const delaySeconds      = reminder.delay_seconds ?? 300;
    const requireNewEvent   = reminder.require_new_event !== false;
    const useWatchdogDelay  = reminder.use_watchdog_delay !== false;
    const actionableAllowed = reminder.actionable_reminder !== false;
    const actionableActive  = actionable.enabled === true && actionable.alarm?.enabled === true && actionableAllowed;

    return html`
      <div class="reminder-policy-grid">
        <label class="reminder-policy-option">
          <span>
            <span class="field-label">${t("notifications.reminderPanel.stillTriggered.title")}</span>
            <span class="field-desc">${t("notifications.reminderPanel.stillTriggered.description")}</span>
          </span>
          <ha-switch
            .checked=${enabled}
            @change=${e => this._patchNotif({ reminder: { enabled: e.target.checked } })}
          ></ha-switch>
        </label>
        <label class="reminder-policy-option">
          <span>
            <span class="field-label">${t("notifications.reminderPanel.requireNewSensorEvent")}</span>
            <span class="field-desc">${t("notifications.reminderPanel.requireNewSensorEventDescription")}</span>
            <span class="field-desc">${t("notifications.reminderPanel.activityGateDescription")}</span>
          </span>
          <ha-switch
            .checked=${requireNewEvent}
            .disabled=${!enabled}
            @change=${e => this._patchNotif({ reminder: { require_new_event: e.target.checked } })}
          ></ha-switch>
        </label>
        <label class="reminder-policy-option">
          <span>
            <span class="field-label">${t("notifications.reminderPanel.useWatchdogDelay")}</span>
            <span class="field-desc">${t("notifications.reminderPanel.useWatchdogDelayDescription")}</span>
          </span>
          <ha-switch
            .checked=${useWatchdogDelay}
            .disabled=${!enabled}
            @change=${e => this._patchNotif({ reminder: { use_watchdog_delay: e.target.checked } })}
          ></ha-switch>
        </label>
        <label class="reminder-policy-option">
          <span>
            <span class="field-label">${t("notifications.reminderPanel.actionableReminder")}</span>
            <span class="field-desc">${t(actionableActive ? "notifications.reminderPanel.actionableReminderActive" : "notifications.reminderPanel.actionableReminderDescription")}</span>
          </span>
          <ha-switch
            .checked=${actionableAllowed}
            .disabled=${!enabled}
            @change=${e => this._patchNotif({ reminder: { actionable_reminder: e.target.checked } })}
          ></ha-switch>
        </label>
      </div>
      ${enabled && !useWatchdogDelay ? html`
        <label class="field-row" style="padding-left:0;padding-right:0">
          <span>
            <span class="field-label">${t("notifications.reminderPanel.customDelay")}</span>
            <span class="field-desc">${t("notifications.reminderPanel.customDelayDescription")}</span>
          </span>
          <input
            class="escalation-input"
            type="number"
            min="10"
            max="3600"
            .value=${String(delaySeconds)}
            @change=${e => this._patchNotif({ reminder: { delay_seconds: Math.max(10, Math.min(3600, parseInt(e.target.value, 10) || 300)) } })}
          />
        </label>
      ` : ""}
    `;
  }

  _escalationConfig() {
    const fallbackKind = (kind) => ({
      enabled: false,
      delay_seconds: 600,
      targets: { groups: [], devices: [] },
      severity: "emergency",
      repeat_enabled: false,
      repeat_interval_seconds: 600,
      max_repeats: 0,
      fire_event: true,
      event_name: kind === "sos" ? "rubise_home_alarm_sos_escalated" : "rubise_home_alarm_alarm_escalated",
      ...(kind === "sos" ? { stop_when_acknowledged: false } : {}),
    });
    const esc = deepMergeObject(this.config?.escalation || {}, this._localEscalationPatch || {});
    return {
      alarm: { ...fallbackKind("alarm"), ...(esc.alarm || {}), targets: { ...fallbackKind("alarm").targets, ...(esc.alarm?.targets || {}) } },
      sos: { ...fallbackKind("sos"), ...(esc.sos || {}), targets: { ...fallbackKind("sos").targets, ...(esc.sos?.targets || {}) } },
      runtime: esc.runtime || {},
    };
  }

  _commitEscalationPatch(data) {
    this._localEscalationPatch = deepMergeObject(this._localEscalationPatch ?? {}, data);
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true,
      composed: true,
      detail: { section: "escalation", data, reload: false },
    }));
  }

  _patchEscalation(kind, patch) {
    this._commitEscalationPatch({ [kind]: patch });
  }

  _toggleEscalationTarget(kind, targetType, id, checked) {
    const cfg = this._escalationConfig()[kind] || {};
    const targets = cfg.targets || { groups: [], devices: [], users: [] };
    const current = Array.isArray(targets[targetType]) ? [...targets[targetType]] : [];
    const updated = checked
      ? Array.from(new Set([...current, id]))
      : current.filter(item => item !== id);
    this._patchEscalation(kind, { targets: { ...targets, [targetType]: updated } });
  }

  async _testEscalation(kind, eventOnly = false) {
    const t = this.t || ((key) => key);
    try {
      const endpoint = eventOnly ? "home_alarm/escalation/test_event" : "home_alarm/escalation/test_notification";
      const result = await this.hass.callApi("POST", endpoint, { kind });
      this._notifyToast(t("escalation.test.success"));
      this._error = null;
      return result;
    } catch (err) {
      this._error = `${t("escalation.test.failed")} ${err?.body?.message || err?.message || ""}`.trim();
      return null;
    }
  }

  _renderEscalationTargetPicker(kind, cfg) {
    const t = this.t || ((key) => key);
    const groups = this._groupOptions();
    const devices = this._notificationTargetEntries();
    const selectedGroups = new Set(cfg.targets?.groups || []);
    const selectedDevices = new Set(cfg.targets?.devices || []);
    const selectedUsers = new Set(cfg.targets?.users || []);
    const people = notificationPeople(this.config?.users || [], this._notificationTargetRows());
    return html`
      <div class="escalation-field">
        <div class="field-label">${t("escalation.targets")}</div>
        <div class="field-desc">${t("escalation.targetsHelp")}</div>
        <div class="target-picker">
          <div>
            <div class="field-label">${t("escalation.people")}</div>
            ${people.length ? people.map(person => html`
              <label class="check-row">
                <ha-checkbox
                  .checked=${selectedUsers.has(person.id)}
                  @change=${e => this._toggleEscalationTarget(kind, "users", person.id, e.target.checked)}
                ></ha-checkbox>
                <span>
                  ${person.name}
                  <span class="field-desc">${person.devices.length
                    ? person.devices.map(row => notificationTargetDisplayName({ ...row, assignedUserName: "" }, t)).join(", ")
                    : t("sos.notifications.personNoPhone")}</span>
                </span>
              </label>
            `) : html`<div class="field-desc">${t("sos.notifications.noPeople")}</div>`}
          </div>
          <div>
            <div class="field-label">${t("escalation.groups")}</div>
            ${groups.map(group => html`
              <label class="check-row">
                <ha-checkbox
                  .checked=${selectedGroups.has(group.key)}
                  @change=${e => this._toggleEscalationTarget(kind, "groups", group.key, e.target.checked)}
                ></ha-checkbox>
                ${group.label}
              </label>
            `)}
          </div>
          <div>
            <div class="field-label">${t("escalation.devices")}</div>
            ${devices.length ? devices.map(([id, dev]) => html`
              <label class="check-row">
                <ha-checkbox
                  .checked=${selectedDevices.has(id)}
                  @change=${e => this._toggleEscalationTarget(kind, "devices", id, e.target.checked)}
                ></ha-checkbox>
                ${this._renderNotificationTargetLabel(id, dev)}
              </label>
            `) : html`<div class="field-desc">${t("notifications.noDevices")}</div>`}
          </div>
        </div>
      </div>
    `;
  }

  // Auto-reset ends the alarm, and with it an escalation that is still waiting.
  _modesResettingBeforeEscalation(cfg) {
    if (cfg.enabled !== true) return [];
    return Object.entries(this.config?.modes || {})
      .filter(([, mode]) => mode?.enabled === true && mode.watchdog_retrigger === true
        && Number(mode.trigger_delay ?? 300) <= Number(cfg.delay_seconds || 600))
      .map(([id]) => this._historyModeLabel(id));
  }

  _renderEscalationCard(kind, cfg) {
    const t = this.t || ((key) => key);
    const isSos = kind === "sos";
    const severityLabel = (severity) => t(`notifications.devices.severity.${severity}`) || severity;
    const resettingModes = isSos ? [] : this._modesResettingBeforeEscalation(cfg);
    return html`
      <div class="escalation-card">
        <div class="escalation-card-head">
          <div>
            <div class="field-label">${t(isSos ? "escalation.sos.title" : "escalation.alarm.title")}</div>
            <div class="field-desc">${t(isSos ? "escalation.sos.description" : "escalation.alarm.description")}</div>
          </div>
          <ha-switch
            .checked=${cfg.enabled === true}
            @change=${e => this._patchEscalation(kind, { enabled: e.target.checked })}
          ></ha-switch>
        </div>
        ${isSos ? html`<ha-alert alert-type="warning">${t("escalation.warning.silentDuress")}</ha-alert>` : ""}
        ${resettingModes.length ? html`<ha-alert alert-type="warning">${t("escalation.warning.autoReset", { modes: resettingModes.join(", ") })}</ha-alert>` : ""}
        <div class="field-desc">${t(isSos ? "escalation.sos.flowHelp" : "escalation.alarm.flowHelp")}</div>
        <div class="escalation-two">
          <label class="escalation-field">
            <div class="field-label">${t("escalation.delay.label")}</div>
            <input
              class="escalation-input"
              type="number"
              min="60"
              .value=${String(cfg.delay_seconds || 600)}
              @change=${e => this._patchEscalation(kind, { delay_seconds: Math.max(60, parseInt(e.target.value, 10) || 600) })}
            />
            <div class="field-desc">${t("escalation.delay.default")}</div>
          </label>
          <label class="escalation-field">
            <div class="field-label">${t("escalation.severity")}</div>
            <select class="ha-select" @change=${e => this._patchEscalation(kind, { severity: e.target.value })}>
              ${SEVERITY_LEVELS.map(severity => html`
                <option value=${severity} ?selected=${cfg.severity === severity}>${severityLabel(severity)}</option>
              `)}
            </select>
          </label>
        </div>
        ${this._renderEscalationTargetPicker(kind, cfg)}
        <div class="escalation-two">
          <label class="check-row">
            <ha-checkbox
              .checked=${cfg.fire_event !== false}
              @change=${e => this._patchEscalation(kind, { fire_event: e.target.checked })}
            ></ha-checkbox>
            ${t("escalation.fireEvent")}
          </label>
          ${isSos ? html`
            <label class="check-row">
              <ha-checkbox
                .checked=${cfg.stop_when_acknowledged === true}
                @change=${e => this._patchEscalation(kind, { stop_when_acknowledged: e.target.checked })}
              ></ha-checkbox>
              ${t("escalation.stopWhenAcknowledged")}
            </label>
          ` : ""}
        </div>
        <label class="escalation-field">
          <div class="field-label">${t("escalation.eventName")}</div>
          <input
            class="escalation-input"
            type="text"
            .value=${cfg.event_name || ""}
            ?disabled=${cfg.fire_event === false}
            @change=${e => this._patchEscalation(kind, { event_name: e.target.value })}
          />
          <div class="field-desc">${t("escalation.eventHelp")}</div>
        </label>
        <div class="escalation-two">
          <label class="check-row">
            <ha-checkbox
              .checked=${cfg.repeat_enabled === true}
              @change=${e => this._patchEscalation(kind, { repeat_enabled: e.target.checked })}
            ></ha-checkbox>
            ${t("escalation.repeat.enabled")}
          </label>
          <label class="escalation-field">
            <div class="field-label">${t("escalation.repeat.interval")}</div>
            <input
              class="escalation-input"
              type="number"
              min="60"
              .value=${String(cfg.repeat_interval_seconds || 600)}
              @change=${e => this._patchEscalation(kind, { repeat_interval_seconds: Math.max(60, parseInt(e.target.value, 10) || 600) })}
            />
          </label>
        </div>
        <label class="escalation-field">
          <div class="field-label">${t("escalation.repeat.maxRepeats")}</div>
          <input
            class="escalation-input"
            type="number"
            min="0"
            .value=${String(cfg.max_repeats || 0)}
            @change=${e => this._patchEscalation(kind, { max_repeats: Math.max(0, parseInt(e.target.value, 10) || 0) })}
          />
          <div class="field-desc">${t("escalation.repeat.maxRepeatsHelp")}</div>
        </label>
        <div class="escalation-actions">
          <rubise-button outlined @click=${() => this._testEscalation(kind, false)}>
            ${t(isSos ? "escalation.test.sosNotification" : "escalation.test.alarmNotification")}
          </rubise-button>
          <rubise-button outlined @click=${() => this._testEscalation(kind, true)}>
            ${t("escalation.test.event")}
          </rubise-button>
        </div>
      </div>
    `;
  }

  _renderEscalation() {
    const t = this.t || ((key) => key);
    const cfg = this._escalationConfig();
    return html`
      <div class="info-note">
        <ha-icon icon="mdi:alert-decagram-outline"></ha-icon>
        <span>${t("escalation.description")}</span>
      </div>
      <ha-alert alert-type="warning">
        <strong>${t("escalation.warning.title")}</strong><br>
        ${t("escalation.warning.body")}
      </ha-alert>
      <div class="escalation-grid">
        ${this._renderEscalationCard("alarm", cfg.alarm)}
        ${this._renderEscalationCard("sos", cfg.sos)}
      </div>
    `;
  }

  _renderActionable() {
    const t = this.t || ((key) => key);
    const cfg = this._notif.actionable || {};
    const alarm = cfg.alarm || {};
    const entryDelay = cfg.entry_delay || {};
    const sos = cfg.sos || {};
    const confirmations = cfg.confirmations || {};
    const enabled = cfg.enabled === true;
    const displayMode = cfg.display_mode || "compatibility";
    const displayModes = ["compatibility", "replace_per_incident", "clear_then_replace"];
    const protectedPolicy = cfg.default_protected_action_policy || "rubise_pin";
    const protectedPolicies = ["rubise_pin", "secure_device", "secure_device_with_pin_fallback"];
    const devices = this._notif.devices || {};
    const trusted = new Set(Array.isArray(sos.trusted_clear_devices) ? sos.trusted_clear_devices : []);
    const mobileDevices = this._notificationTargetEntries()
      .filter(([, dev]) => {
        const service = String(dev?.service || "").replace(/^notify\./, "");
        return dev?.target_type === "mobile_app"
          || dev?.target_type === "rubise_native_app"
          || service.startsWith("mobile_app_");
      })
      .sort(([aId, a], [bId, b]) => String(a?.name || aId).localeCompare(String(b?.name || bId)));
    const patchActionable = (patch) => this._patchNotif({ actionable: patch });
    const patchAlarm = (patch) => patchActionable({ alarm: patch });
    const patchEntryDelay = (patch) => patchActionable({ entry_delay: patch });
    const patchSos = (patch) => patchActionable({ sos: patch });
    const patchConfirmations = (patch) => patchActionable({ confirmations: patch });
    const expirationField = (value, patch, disabled) => html`
      <label class="actionable-option">
        <span>
          <span class="field-label">${t("notifications.actionable.expiration")}</span>
          <span class="field-desc">${t("notifications.actionable.expirationHelp")}</span>
        </span>
        <rubise-textfield
          type="number"
          min="0"
          max="604800"
          step="60"
          .value=${String(Number.isInteger(Number(value)) ? Number(value) : 0)}
          .disabled=${disabled}
          @change=${e => {
            const parsed = Number.parseInt(e.target.value, 10);
            patch({ action_expiration_seconds: Number.isFinite(parsed) ? parsed : 0 });
          }}
        ></rubise-textfield>
      </label>
    `;
    const updateTrusted = (deviceId, checked) => {
      const next = new Set(trusted);
      if (checked) next.add(deviceId);
      else next.delete(deviceId);
      patchSos({ trusted_clear_devices: [...next] });
    };

    return html`
      <div class="info-note">
        <ha-icon icon="mdi:gesture-tap-button"></ha-icon>
        <span>${t("notifications.actionable.description")}</span>
      </div>
      <ha-alert alert-type="info">${t("notifications.actionable.defaultOff")}</ha-alert>
      <div class="field-row">
        <div>
          <div class="field-label">${t("notifications.actionable.enable")}</div>
          <div class="field-desc">${t("notifications.actionable.enableHelp")}</div>
        </div>
        <ha-switch
          .checked=${enabled}
          @change=${e => patchActionable({ enabled: e.target.checked })}
        ></ha-switch>
      </div>
      <div class="actionable-card">
        <h3>${t("notifications.actionable.secureDevice.title")}</h3>
        <div class="field-desc">${t("notifications.actionable.secureDevice.description")}</div>
        <label class="actionable-option">
          <span><span class="field-label">${t("notifications.actionable.secureDevice.globalPolicy")}</span><span class="field-desc">${t(`notifications.actionable.secureDevice.policyHelp.${protectedPolicy}`)}</span></span>
          <select class="ha-select" .value=${protectedPolicy} @change=${e => patchActionable({ default_protected_action_policy: e.target.value })}>
            ${protectedPolicies.map(policy => html`<option value=${policy} ?selected=${String(policy) === String(protectedPolicy)}>${t(`notifications.actionable.secureDevice.policies.${policy}`)}</option>`)}
          </select>
        </label>
        <div class="actionable-stack">${mobileDevices.map(([deviceId, device]) => {
          const security = device?.companion_security || {};
          const assignedUser = (this.config?.users || []).find(user => user.id === security.assigned_user_id);
          return html`<div class="actionable-option">
            <span><span class="field-label">${this._renderNotificationTargetLabel(deviceId, device)}</span><span class="field-desc">${assignedUser?.name || t("notifications.actionable.secureDevice.unassigned")} · ${t(`notifications.actionable.secureDevice.profiles.${security.usage_profile || "notification_only"}`)}</span></span>
            <span class="badge ${security.secure_action_enabled ? "badge-ok" : "badge-muted"}">${security.secure_action_enabled ? t("notifications.actionable.secureDevice.configured") : t("notifications.actionable.secureDevice.notConfigured")}</span>
          </div>`;
        })}</div>
        <rubise-button outlined icon="mdi:cellphone-key" @click=${() => this.dispatchEvent(new CustomEvent("navigate-tab", { bubbles: true, composed: true, detail: { tab: "credential_manager", innerTab: "companion" } }))}>${t("notifications.actionable.secureDevice.openCredentialManager")}</rubise-button>
        <ha-alert alert-type="info">${t("notifications.actionable.secureDevice.sosUnchanged")}</ha-alert>
      </div>
      <div class="field-row">
        <div>
          <div class="field-label">${t("notifications.actionable.openUri")}</div>
          <div class="field-desc">${t("notifications.actionable.openUriHelp")}</div>
        </div>
        <rubise-textfield
          .value=${cfg.open_rubise_uri || "/lovelace"}
          @change=${e => patchActionable({ open_rubise_uri: e.target.value || "/lovelace" })}
        ></rubise-textfield>
      </div>
      <div class="actionable-card">
        <h3>${t("notifications.actionable.display.title")}</h3>
        <div class="field-desc">${t("notifications.actionable.display.description")}</div>
        <label class="actionable-option">
          <span>
            <span class="field-label">${t("notifications.actionable.display.mode")}</span>
            <span class="field-desc">${t(`notifications.actionable.display.${displayMode}Description`)}</span>
          </span>
          <select
            class="ha-select"
            @change=${e => patchActionable({ display_mode: e.target.value })}
          >
            ${displayModes.map(mode => html`
              <option value=${mode} ?selected=${displayMode === mode}>
                ${t(`notifications.actionable.display.${mode}`)}
              </option>
            `)}
          </select>
        </label>
        <div class="actionable-stack">
          ${displayModes.map(mode => html`
            <div class="field-desc">
              <strong>${t(`notifications.actionable.display.${mode}`)}:</strong>
              ${t(`notifications.actionable.display.${mode}Description`)}
            </div>
          `)}
        </div>
        <ha-alert alert-type="info">${t("notifications.actionable.display.warning")}</ha-alert>
      </div>
      <div class="actionable-grid">
        <div class="actionable-card">
          <h3>${t("notifications.actionable.alarm.title")}</h3>
          <div class="field-desc">${t("notifications.actionable.alarm.description")}</div>
          <label class="actionable-option">
            <span>
              <span class="field-label">${t("notifications.actionable.alarm.enable")}</span>
              <span class="field-desc">${t("notifications.actionable.alarm.enableHelp")}</span>
            </span>
            <ha-switch
              .checked=${alarm.enabled === true}
              .disabled=${!enabled}
              @change=${e => patchAlarm({ enabled: e.target.checked })}
            ></ha-switch>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${alarm.show_disarm_with_pin !== false}
              .disabled=${!enabled || alarm.enabled !== true}
              @change=${e => patchAlarm({ show_disarm_with_pin: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.alarm.disarmWithPin")}</span>
          </label>
          ${[["show_silence_siren", "silenceSiren"], ["show_false_alarm", "falseAlarm"]].map(([key, label]) => html`
            <label class="check-row">
              <ha-checkbox
                .checked=${alarm[key] !== false}
                .disabled=${!enabled || alarm.enabled !== true}
                data-actionable-alarm=${key}
                @change=${e => patchAlarm({ [key]: e.target.checked })}
              ></ha-checkbox>
              <span>${t(`notifications.actionable.alarm.${label}`)}</span>
            </label>
          `)}
          <label class="check-row">
            <ha-checkbox
              .checked=${alarm.show_open_rubise !== false}
              .disabled=${!enabled || alarm.enabled !== true}
              @change=${e => patchAlarm({ show_open_rubise: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.openRubise")}</span>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${alarm.show_actions_on_reminders !== false}
              .disabled=${!enabled || alarm.enabled !== true}
              @change=${e => patchAlarm({ show_actions_on_reminders: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.alarm.reminderActions")}</span>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${alarm.require_device_unlock !== false}
              .disabled=${!enabled || alarm.enabled !== true}
              @change=${e => patchAlarm({ require_device_unlock: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.requireUnlock")}</span>
          </label>
          ${expirationField(
            alarm.action_expiration_seconds,
            patchAlarm,
            !enabled || alarm.enabled !== true,
          )}
          <div class="actionable-note">${t("notifications.actionable.alarm.pinSafety")}</div>
        </div>

        <div class="actionable-card">
          <h3>${t("notifications.actionable.entryDelay.title")}</h3>
          <div class="field-desc">${t("notifications.actionable.entryDelay.description")}</div>
          <label class="actionable-option">
            <span>
              <span class="field-label">${t("notifications.actionable.entryDelay.enable")}</span>
              <span class="field-desc">${t("notifications.actionable.entryDelay.enableHelp")}</span>
            </span>
            <ha-switch
              .checked=${entryDelay.enabled === true}
              .disabled=${!enabled}
              @change=${e => patchEntryDelay({ enabled: e.target.checked })}
            ></ha-switch>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${entryDelay.show_disarm_with_pin !== false}
              .disabled=${!enabled || entryDelay.enabled !== true}
              @change=${e => patchEntryDelay({ show_disarm_with_pin: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.entryDelay.disarmWithPin")}</span>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${entryDelay.show_open_rubise !== false}
              .disabled=${!enabled || entryDelay.enabled !== true}
              @change=${e => patchEntryDelay({ show_open_rubise: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.openRubise")}</span>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${entryDelay.require_device_unlock !== false}
              .disabled=${!enabled || entryDelay.enabled !== true}
              @change=${e => patchEntryDelay({ require_device_unlock: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.requireUnlock")}</span>
          </label>
          ${expirationField(
            entryDelay.action_expiration_seconds,
            patchEntryDelay,
            !enabled || entryDelay.enabled !== true,
          )}
          <div class="actionable-note">${t("notifications.actionable.entryDelay.pinSafety")}</div>
        </div>

        <div class="actionable-card">
          <h3>${t("notifications.actionable.sos.title")}</h3>
          <div class="field-desc">${t("notifications.actionable.sos.description")}</div>
          <label class="actionable-option">
            <span>
              <span class="field-label">${t("notifications.actionable.sos.enable")}</span>
              <span class="field-desc">${t("notifications.actionable.sos.enableHelp")}</span>
            </span>
            <ha-switch
              .checked=${sos.enabled === true}
              .disabled=${!enabled}
              @change=${e => patchSos({ enabled: e.target.checked })}
            ></ha-switch>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${sos.show_acknowledge !== false}
              .disabled=${!enabled || sos.enabled !== true}
              @change=${e => patchSos({ show_acknowledge: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.sos.acknowledge")}</span>
          </label>
          <label class="actionable-option">
            <span>
              <span class="field-label">${t("notifications.actionable.sos.acknowledgePolicy")}</span>
              <span class="field-desc">${t("notifications.actionable.sos.acknowledgePolicyHelp")}</span>
            </span>
            <select
              class="ha-select"
              .disabled=${!enabled || sos.enabled !== true || sos.show_acknowledge === false}
              @change=${e => patchSos({ acknowledge_policy: e.target.value })}
            >
              ${["no_pin", "admin_pin", "disabled"].map(policy => html`
                <option value=${policy} ?selected=${(sos.acknowledge_policy || "no_pin") === policy}>
                  ${t(`notifications.actionable.policies.${policy}`)}
                </option>
              `)}
            </select>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${sos.show_clear !== false}
              .disabled=${!enabled || sos.enabled !== true}
              @change=${e => patchSos({ show_clear: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.sos.clear")}</span>
          </label>
          <label class="actionable-option">
            <span>
              <span class="field-label">${t("notifications.actionable.sos.clearPolicy")}</span>
              <span class="field-desc">${t("notifications.actionable.sos.clearPolicyHelp")}</span>
            </span>
            <select
              class="ha-select"
              .disabled=${!enabled || sos.enabled !== true || sos.show_clear === false}
              @change=${e => patchSos({ clear_policy: e.target.value })}
            >
              ${["admin_pin", "trusted_device_no_pin", "disabled"].map(policy => html`
                <option value=${policy} ?selected=${(sos.clear_policy || "admin_pin") === policy}>
                  ${t(`notifications.actionable.policies.${policy}`)}
                </option>
              `)}
            </select>
          </label>
          ${(sos.clear_policy || "admin_pin") === "trusted_device_no_pin" ? html`
            <div class="actionable-stack">
              <div>
                <div class="field-label">${t("notifications.actionable.sos.trustedDevices")}</div>
                <div class="field-desc">${t("notifications.actionable.sos.trustedDevicesHelp")}</div>
              </div>
              ${mobileDevices.length ? mobileDevices.map(([deviceId, dev]) => html`
                <label class="check-row">
                  <ha-checkbox
                    .checked=${trusted.has(deviceId)}
                    .disabled=${!enabled || sos.enabled !== true}
                    @change=${e => updateTrusted(deviceId, e.target.checked)}
                  ></ha-checkbox>
                  <span>${this._renderNotificationTargetLabel(deviceId, dev)}</span>
                </label>
              `) : html`<div class="field-desc">${t("notifications.actionable.sos.noMobileDevices")}</div>`}
            </div>
          ` : ""}
          <label class="check-row">
            <ha-checkbox
              .checked=${sos.show_open_rubise !== false}
              .disabled=${!enabled || sos.enabled !== true}
              @change=${e => patchSos({ show_open_rubise: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.openRubise")}</span>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${sos.show_actions_on_reminders !== false}
              .disabled=${!enabled || sos.enabled !== true}
              @change=${e => patchSos({ show_actions_on_reminders: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.sos.reminderActions")}</span>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${sos.require_device_unlock !== false}
              .disabled=${!enabled || sos.enabled !== true}
              @change=${e => patchSos({ require_device_unlock: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.requireUnlock")}</span>
          </label>
          ${expirationField(
            sos.action_expiration_seconds,
            patchSos,
            !enabled || sos.enabled !== true,
          )}
          <div class="actionable-note">${t("notifications.actionable.sos.safety")}</div>
        </div>

        <div class="actionable-card">
          <h3>${t("notifications.actionable.confirmations.title")}</h3>
          <div class="field-desc">${t("notifications.actionable.confirmations.description")}</div>
          <label class="actionable-option">
            <span>
              <span class="field-label">${t("notifications.actionable.confirmations.enable")}</span>
              <span class="field-desc">${t("notifications.actionable.confirmations.enableHelp")}</span>
            </span>
            <ha-switch
              .checked=${confirmations.enabled !== false}
              .disabled=${!enabled}
              @change=${e => patchConfirmations({ enabled: e.target.checked })}
            ></ha-switch>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${confirmations.accepted !== false}
              .disabled=${!enabled || confirmations.enabled === false}
              @change=${e => patchConfirmations({ accepted: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.confirmations.accepted")}</span>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${confirmations.rejected !== false}
              .disabled=${!enabled || confirmations.enabled === false}
              @change=${e => patchConfirmations({ rejected: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.confirmations.rejected")}</span>
          </label>
          <label class="check-row">
            <ha-checkbox
              .checked=${confirmations.expired !== false}
              .disabled=${!enabled || confirmations.enabled === false}
              @change=${e => patchConfirmations({ expired: e.target.checked })}
            ></ha-checkbox>
            <span>${t("notifications.actionable.confirmations.expired")}</span>
          </label>
          <label class="actionable-option">
            <span>
              <span class="field-label">${t("notifications.actionable.confirmations.silentDuressStyle")}</span>
              <span class="field-desc">${t("notifications.actionable.confirmations.silentDuressStyleHelp")}</span>
            </span>
            <select
              class="ha-select"
              .disabled=${!enabled || confirmations.enabled === false}
              @change=${e => patchConfirmations({ silent_duress_style: e.target.value })}
            >
              ${["none", "generic", "full"].map(style => html`
                <option value=${style} ?selected=${(confirmations.silent_duress_style || "generic") === style}>
                  ${t(`notifications.actionable.confirmations.styles.${style}`)}
                </option>
              `)}
            </select>
          </label>
          <div class="actionable-note">${t("notifications.actionable.confirmations.bestEffort")}</div>
        </div>
      </div>
    `;
  }

  _renderReminder() {
    const t = this.t || ((key) => key);
    const reminder          = this._notif.reminder ?? {};
    const enabled           = reminder.enabled === true;
    const delaySeconds      = reminder.delay_seconds ?? 300;
    const requireNewEvent   = reminder.require_new_event !== false;
    const useWatchdogDelay  = reminder.use_watchdog_delay !== false;

    return html`
      <div class="field-row">
        <div>
          <div class="field-label">${t("notifications.stillTriggeredReminder")}</div>
          <div class="field-desc">${t("notifications.stillTriggeredReminderHelp")}</div>
        </div>
        <ha-switch
          .checked=${enabled}
          @change=${e => this._patchNotif({ reminder: { enabled: e.target.checked } })}
        ></ha-switch>
      </div>
      ${enabled ? html`
        <div class="field-row">
          <div>
            <div class="field-label">${t("notifications.requireNewSensorEvent")}</div>
            <div class="field-desc">${t("notifications.requireNewSensorEventHelp")}</div>
            <div class="field-desc">${t("notifications.reminderPanel.activityGateDescription")}</div>
          </div>
          <ha-switch
            .checked=${requireNewEvent}
            @change=${e => this._patchNotif({ reminder: { require_new_event: e.target.checked } })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("notifications.useWatchdogDelay")}</div>
            <div class="field-desc">${t("notifications.useWatchdogDelayHelp")}</div>
          </div>
          <ha-switch
            .checked=${useWatchdogDelay}
            @change=${e => this._patchNotif({ reminder: { use_watchdog_delay: e.target.checked } })}
          ></ha-switch>
        </div>
        ${!useWatchdogDelay ? html`
          <div class="field-row">
            <div class="field-label">${t("notifications.customDelay")}</div>
            <rubise-textfield
              type="number"
              min="10"
              max="3600"
              style="width:90px"
              .value=${String(delaySeconds)}
              @change=${e => this._patchNotif({ reminder: { delay_seconds: Math.max(1, parseInt(e.target.value, 10) || 300) } })}
            ></rubise-textfield>
          </div>
        ` : ""}
      ` : ""}
    `;
  }

  _renderTemplateValidation() {
    const t = this.t || ((key) => key);
    const validation = this._filterIgnoredTemplateWarnings(this._templateValidation);
    if (!validation) return html``;
    const uniqueItems = (items = []) => {
      const seen = new Set();
      return items.filter(item => {
        const id = item?.warning_id || [
          item?.reason || "invalid",
          item?.placeholder || "",
          ...(Array.isArray(item?.placeholders) ? item.placeholders : []),
          item?.replacement || "",
          item?.limit || "",
        ].join(":");
        if (seen.has(id)) return false;
        seen.add(id);
        return true;
      });
    };
    const errors = uniqueItems(validation.errors || []);
    const warnings = uniqueItems(validation.warnings || []);
    const describe = (item, type = "error") => {
      const reason = item?.reason || "invalid";
      if (reason === "missing_recommended_placeholder") {
        const placeholder = Array.isArray(item?.placeholders) ? item.placeholders[0] : item?.placeholder;
        return {
          title: t("notifications.messageEditor.warnings.missingPlaceholder.title", { placeholder: `{${placeholder || "alarm_state"}}` }),
          body: t("notifications.messageEditor.warnings.missingPlaceholder.description"),
          placeholder,
        };
      }
      if (reason === "critical_terms_missing") {
        return {
          title: t("notifications.messageEditor.warnings.emergencyClarity.title"),
          body: t("notifications.messageEditor.warnings.emergencyClarity.description"),
          placeholder: "incident_type",
        };
      }
      if (reason === "raw_enum_placeholder") {
        const raw = item?.placeholder || "mode";
        const replacement = item?.replacement || `${raw}_label`;
        return {
          title: t("notifications.messageEditor.warnings.rawEnumPlaceholder.title", { placeholder: `{${raw}}` }),
          body: t("notifications.messageEditor.warnings.rawEnumPlaceholder.description", { placeholder: `{${raw}}`, replacement: `{${replacement}}` }),
          placeholder: replacement,
        };
      }
      const key = `notifications.messageEditor.validation.${reason}`;
      const label = t(key);
      let base = label === key ? titleCase(reason) : label;
      if (item?.placeholder) base = `${base}: {${item.placeholder}}`;
      if (item?.limit) base = `${base} (${item.limit})`;
      if (Array.isArray(item?.placeholders)) base = `${base}: ${item.placeholders.map(p => `{${p}}`).join(", ")}`;
      return {
        title: type === "error" ? t("notifications.messageEditor.validation.errorTitle") : t("notifications.messageEditor.warnings.title"),
        body: base,
        placeholder: item?.placeholder,
      };
    };
    const renderItem = (item, type) => {
      const info = describe(item, type);
      const placeholder = info.placeholder;
      return html`
        <div class="validation-card ${type}">
          <div class="field-label">${info.title}</div>
          <div class="field-desc">${info.body}</div>
          ${type !== "error" ? html`
            <div class="validation-actions">
              ${placeholder ? html`
                <rubise-button outlined @click=${() => this._insertTemplatePlaceholder(placeholder)}>
                  ${t("notifications.messageEditor.warnings.insertPlaceholder", { placeholder: `{${placeholder}}` })}
                </rubise-button>
              ` : ""}
              <rubise-button outlined @click=${() => this._ignoreTemplateWarning(item)}>
                ${t("notifications.messageEditor.warnings.ignoreForTemplate")}
              </rubise-button>
              <rubise-button outlined @click=${() => this._saveTemplate()}>
                ${t("notifications.messageEditor.warnings.saveAnyway")}
              </rubise-button>
            </div>
          ` : ""}
        </div>
      `;
    };
    return html`
      ${errors.length ? html`
        <div class="validation-list">
          ${errors.map(item => renderItem(item, "error"))}
        </div>
      ` : ""}
      ${warnings.length ? html`
        <div class="warning-list">
          ${warnings.map(item => renderItem(item, item?.level === "suggestion" ? "suggestion" : "warning"))}
        </div>
      ` : ""}
    `;
  }

  _renderTemplatePreviewBox(title, result) {
    const t = this.t || ((key) => key);
    const rendered = result?.rendered || {};
    const fallback = result?.fallback || {};
    const delivery = result?.delivery || {};
    const fallbackValues = Object.values(fallback).filter(Boolean);
    const status = fallbackValues.includes("custom")
      ? "custom"
      : fallbackValues.includes("language_default")
        ? "languageDefault"
        : fallbackValues.includes("english_default")
          ? "englishDefault"
          : "hardcoded";
    return html`
      <div class="preview-box">
        <div class="field-label">${title}</div>
        <div class="preview-title">${rendered.title || "-"}</div>
        ${rendered.subtitle ? html`<div class="preview-subtitle">${rendered.subtitle}</div>` : ""}
        <div class="preview-message">${rendered.message || "-"}</div>
        ${rendered.image ? html`<div class="field-desc">${t("notifications.messageEditor.imagePreview", { path: rendered.image })}</div>` : ""}
        <div class="field-desc">${t(`notifications.messageEditor.fallback.${status}`)}</div>
        ${delivery.behavior ? html`
          <div class="field-desc">
            ${t("notifications.messageEditor.delivery.preview", { behavior: this._templateDeliveryBehaviorLabel(delivery.effective_behavior || delivery.behavior), source: this._templateDeliverySourceLabel(delivery.source) })}
          </div>
        ` : ""}
      </div>
    `;
  }

  _renderMessageEditor() {
    const t = this.t || ((key) => key);
    if (!this._templateData && !this._templateLoading) {
      queueMicrotask(() => this._loadTemplateData());
    }
    if (this._templateLoading && !this._templateData) {
      return html`<div class="empty-state">${t("common.loading")}...</div>`;
    }
    const data = this._templateData || {};
    const languages = data.notification_languages || this._notificationLanguages || [];
    const events = data.event_types || [];
    const currentEvent = events.find(event => event.id === this._templateEvent) || events[0] || {};
    const currentEventId = currentEvent.id || this._templateEvent || "";
    const ctx = data.contexts?.[currentEventId] || {};
    const placeholders = ctx.placeholders || [];
    const placeholderGroups = ctx.placeholder_groups || currentEvent.placeholder_groups || {};
    const placeholderGroupEntries = Object.entries(placeholderGroups)
      .map(([group, names]) => [group, Array.isArray(names) ? names : []])
      .filter(([, names]) => names.length);
    const visiblePlaceholderGroups = placeholderGroupEntries.length
      ? placeholderGroupEntries
      : [["other", placeholders]];
    const draft = this._templateDraft || {};
    const deliveryOptions = this._templateDeliveryOptions(currentEventId);
    const draftDeliveryBehavior = this._normalizeTemplateDeliveryBehavior(draft.delivery_behavior, currentEventId);
    const draftReceiptPolicy = this._normalizeTemplateReceiptPolicy(draft.receipt_policy);
    const ruleSeverityHidden = String(draft.delivery_behavior || "").trim() === "rule_severity"
      && !this._templateSupportsRuleSeverity(currentEventId);
    const modeAwareDeliveryEvent = new Set([
      "alarm_triggered",
      "alarm_triggered_actionable",
      "alarm_still_triggered_reminder",
      "alarm_still_triggered_reminder_actionable",
    ]).has(currentEventId);
    const devices = this._notif.devices || {};
    const deviceOptions = this._templateDeviceOptions();
    const selectedDevice = this._selectedTemplateDevice();
    const effectiveLanguage = this._effectiveTemplateLanguage();
    const affectedDeviceCount = this._notificationTargetRows()
      .filter(row => this._deviceTemplateLanguage(row.target) === this._templateLanguage)
      .length;
    const groups = this._groupOptions();
    const enabled = data.templates?.enabled !== false;
    const hasScopeOverride = Boolean(this._templateOverride(effectiveLanguage));
    const hasLanguageOverride = Boolean(this._templateInheritedOverride(effectiveLanguage));
    const hasCustom = hasScopeOverride || (this._templateScope === "device" && hasLanguageOverride);
    const selectedStatusKey = this._templateScope === "device"
      ? (hasScopeOverride
        ? (hasLanguageOverride ? "deviceAndLanguageOverride" : "deviceOverride")
        : (hasLanguageOverride ? "inheritsLanguageOverride" : "usingDefault"))
      : (hasScopeOverride ? "languageOverride" : "usingDefault");
    const dirty = this._templateHasUnsavedChanges();
    const defaultPreview = this._templatePreview?.default || {
      rendered: this._templateDefault(effectiveLanguage),
      fallback: { title: "language_default", message: "language_default" },
    };
    const inheritedDeliveryBehavior = this._templateScope === "device"
      ? this._templateInheritedOverride(effectiveLanguage)?.delivery_behavior
      : "";
    const inheritedDeliverySource = inheritedDeliveryBehavior ? "language_override" : "event_default";
    const inheritedDeliveryDefault = inheritedDeliveryBehavior || currentEvent.default_delivery_behavior || "device_default";
    const usesModeSeverityInheritance = modeAwareDeliveryEvent
      && draftDeliveryBehavior === "inherit"
      && !inheritedDeliveryBehavior;
    const draftDeliverySource = draftDeliveryBehavior === "inherit" ? inheritedDeliverySource : `${this._templateScope}_override`;
    const draftResolvedDelivery = draftDeliveryBehavior === "inherit" ? inheritedDeliveryDefault : draftDeliveryBehavior;
    const customPreview = this._templatePreview?.custom || {
      rendered: draft,
      fallback: hasCustom ? { title: "custom", message: "custom" } : { title: "language_default", message: "language_default" },
      delivery: {
        behavior: draftResolvedDelivery,
        effective_behavior: draftResolvedDelivery,
        source: draftDeliverySource,
        event_default: currentEvent.default_delivery_behavior || "device_default",
      },
    };
    const resolvedDelivery = customPreview.delivery || defaultPreview.delivery || {};
    const effectiveDeliveryBehavior = resolvedDelivery.effective_behavior
      || resolvedDelivery.behavior
      || draftResolvedDelivery
      || currentEvent.default_delivery_behavior
      || ctx.default_delivery_behavior
      || "device_default";
    const effectiveDeliverySource = resolvedDelivery.source || draftDeliverySource || "event_default";
    const deliveryLabelContext = {
      eventType: currentEventId,
      scopeType: this._templateScope,
      selectedLanguage: effectiveLanguage,
      selectedLanguageLabel: this._languageLabel(effectiveLanguage),
      languageLabel: this._languageLabel(effectiveLanguage),
      selectedDeviceId: this._templateDeviceId,
      selectedDeviceName: selectedDevice?.name || this._templateDeviceId,
      deviceName: selectedDevice?.name || this._templateDeviceId,
      resolvedDeliveryBehavior: effectiveDeliveryBehavior,
      resolvedDeliverySource: effectiveDeliverySource,
      eventDefaultDeliveryBehavior: currentEvent.default_delivery_behavior || ctx.default_delivery_behavior || "device_default",
      supportsRuleSeverity: this._templateSupportsRuleSeverity(currentEventId),
    };
    const targetOptions = [
      ...groups.map(group => ({ value: `group:${group.key}`, label: `${t("notifications.groupTab")}: ${group.label}` })),
      ...this._notificationTargetRows().map(row => ({ value: `device:${row.id}`, label: `${t("notifications.devices.label")}: ${notificationTargetDisplayName(row, t)}` })),
    ];
    // A RUBISE phone shows the same text but decides sound and channel itself.
    const editingRubiseDevice = this._templateScope === "device" && selectedDevice?.target?.isRubiseApp === true;
    const cloudCut = this._rubiseCloudCuts(customPreview.rendered || draft);
    const activeTestTarget = this._templateTestTarget || (
      this._templateScope === "device" && this._templateDeviceId ? `device:${this._templateDeviceId}` : ""
    );
    const previewTargetId = activeTestTarget.startsWith("device:")
      ? activeTestTarget.slice("device:".length)
      : (this._templateScope === "device" ? this._templateDeviceId : "");
    const previewTarget = previewTargetId ? devices[previewTargetId] : null;
    const previewCapabilities = previewTarget?.capabilities && typeof previewTarget.capabilities === "object"
      ? Object.entries(previewTarget.capabilities)
      : [];
    const templateTestTargets = Array.isArray(this._templateTestResult?.targets)
      ? this._templateTestResult.targets
      : [];
    const templateTestDelivery = this._templateTestResult?.delivery || templateTestTargets[0]?.delivery || {};
    const templateTestPolicy = this._templateTestResult?.policy || templateTestTargets[0]?.policy || {};
    const templateTestMode = templateTestPolicy.mode || templateTestTargets[0]?.effective_mode || "";
    const hasEventDescriptionId = currentEventId && currentEventId !== "undefined";
    const eventDescription = hasEventDescriptionId
      ? (() => {
          const eventDescriptionKey = `notifications.messageEventDescriptions.${currentEventId}`;
          const translated = t(eventDescriptionKey);
          return translated === eventDescriptionKey
            ? t("notifications.messageEditor.eventType.defaultDescription")
            : translated;
        })()
      : t("notifications.messageEditor.eventType.defaultDescription");
    const selectedName = this._templateScope === "device"
      ? (selectedDevice?.name || this._templateDeviceId || t("notifications.messageEditor.mode.deviceTemplates"))
      : this._languageLabel(this._templateLanguage);
    const saveLabel = this._templateScope === "device"
      ? t("notifications.messageEditor.actions.saveDeviceOverride")
      : t("notifications.messageEditor.actions.saveLanguageOverride");
    const selectedMeta = this._templateScope === "device"
      ? (selectedDevice
        ? `${this._languageLabel(selectedDevice.language)} · ${selectedDevice.enabled ? t("notifications.enabled") : t("notifications.disabled")}`
        : t("notifications.messageEditor.errors.noDevices"))
      : t("notifications.messageEditor.language.impact", { count: String(affectedDeviceCount) });
    const languageList = languages.map(lang => {
      const count = this._templateOverrideCountForLanguage(lang.id);
      const deviceCount = this._devicesUsingLanguage(lang.id);
      return { ...lang, customCount: count, deviceCount };
    });
    const deviceList = deviceOptions.map(item => ({
      ...item,
      customCount: this._templateOverrideCountForDevice(item.id),
      hasLanguageOverride: Boolean(this._templateInheritedOverride(item.language)),
    }));

    return html`
      <div class="template-editor">
        <div class="info-note">
          <ha-icon icon="mdi:message-text-lock-outline"></ha-icon>
          <span>${t("notifications.messageEditor.description")}</span>
        </div>
        <div class="field-row" style="padding:0;border-top:0">
          <div>
            <div class="field-label">${t("notifications.messageEditor.enableCustomTemplates")}</div>
            <div class="field-desc">${t("notifications.messageEditor.enableCustomTemplatesHelp")}</div>
          </div>
          <ha-switch
            .checked=${enabled}
            @change=${e => this._saveTemplateEnabled(e.target.checked)}
          ></ha-switch>
        </div>

        <div>
          <div class="field-label">${t("notifications.messageEditor.scope.label")}</div>
          <div class="template-scope" role="group" aria-label=${t("notifications.messageEditor.scope.label")}>
            <button
              class=${this._templateScope === "language" ? "active" : ""}
              @click=${() => this._changeTemplateSelection(() => {
                this._templateScope = "language";
                this._loadTemplateDraft();
              })}
            >${t("notifications.messageEditor.mode.languageTemplates")}</button>
            <button
              class=${this._templateScope === "device" ? "active" : ""}
              @click=${() => this._changeTemplateSelection(() => {
                this._templateScope = "device";
                const options = this._templateDeviceOptions();
                if (!this._templateDeviceId && options.length) this._templateDeviceId = options[0].id;
                this._loadTemplateDraft();
              })}
            >${t("notifications.messageEditor.mode.deviceTemplates")}</button>
          </div>
        </div>

        <div class="template-manager">
          <div class="template-card">
            <h3>${this._templateScope === "device" ? t("notifications.messageEditor.deviceList.title") : t("notifications.messageEditor.languageList.title")}</h3>
            <div class="template-list">
              ${this._templateScope === "device" ? (
                deviceList.length ? deviceList.map(device => html`
                  <button
                    class="template-list-item ${this._templateDeviceId === device.id ? "active" : ""}"
                    @click=${() => this._changeTemplateSelection(() => {
                      this._templateDeviceId = device.id;
                      this._loadTemplateDraft();
                    })}
                  >
                    <span class="template-list-title">${device.name}</span>
                    <span class="template-list-meta">${this._languageLabel(device.language)} · ${device.enabled ? t("notifications.enabled") : t("notifications.disabled")}</span>
                    <span class="template-list-meta">${device.customCount ? t("notifications.messageEditor.deviceList.customCount", { count: String(device.customCount) }) : t("notifications.messageEditor.deviceList.usingInherited")}</span>
                    <span class="template-list-meta">${device.hasLanguageOverride ? t("notifications.messageEditor.status.languageOverrideAvailable") : device.id}</span>
                  </button>
                `) : html`<div class="empty-state">${t("notifications.messageEditor.errors.noDevices")}</div>`
              ) : languageList.map(lang => html`
                <button
                  class="template-list-item ${this._templateLanguage === lang.id ? "active" : ""}"
                  @click=${() => this._changeTemplateSelection(() => {
                    this._templateLanguage = lang.id;
                    this._loadTemplateDraft();
                  })}
                >
                  <span class="template-list-title">${lang.nativeLabel || lang.label || lang.id}</span>
                  <span class="template-list-meta">${lang.id} · ${t("notifications.messageEditor.languageList.deviceCount", { count: String(lang.deviceCount) })}</span>
                  <span class="template-list-meta">${lang.customCount ? t("notifications.messageEditor.languageList.customCount", { count: String(lang.customCount) }) : t("notifications.messageEditor.languageList.usingDefaults")}</span>
                </button>
              `)}
            </div>
          </div>

          <div class="template-detail">
            <div class="template-card template-selection-card">
              <div class="template-detail-head">
                <div>
                  <h3 class="template-detail-title">${selectedName}</h3>
                  <div class="field-desc">${selectedMeta}</div>
                </div>
                <div class="template-detail-actions">
                  ${dirty ? html`<span class="tag">${t("notifications.messageEditor.status.unsavedChanges")}</span>` : ""}
                  <span class="tag">${t(`notifications.messageEditor.status.${selectedStatusKey}`)}</span>
                </div>
              </div>
              <details>
                <summary class="field-label">${t("notifications.messageEditor.fallbackOrder.view")}</summary>
                <ol class="fallback-steps">
                  <li>${t("notifications.messageEditor.fallbackOrder.deviceOverride")}</li>
                  <li>${t("notifications.messageEditor.fallbackOrder.languageOverride")}</li>
                  <li>${t("notifications.messageEditor.fallbackOrder.languageDefault")}</li>
                  <li>${t("notifications.messageEditor.fallbackOrder.englishDefault")}</li>
                  <li>${t("notifications.messageEditor.fallbackOrder.emergencyFallback")}</li>
                </ol>
              </details>
              ${this._templateScope === "device" && selectedDevice && hasLanguageOverride && !hasScopeOverride ? html`
                <div class="field-desc">${t("notifications.messageEditor.device.inheritsLanguage", { language: this._languageLabel(selectedDevice.language) })}</div>
              ` : ""}
            </div>

            ${currentEvent.active === false ? html`
              <ha-alert alert-type="info">${t("notifications.messageEditor.futureReady")}</ha-alert>
            ` : ""}
            ${currentEvent.text_fallbacks?.length ? html`
              <div class="field-desc">${t("notifications.messageEditor.textFallback", { event: t(events.find(event => event.id === currentEvent.text_fallbacks[0])?.label_key || currentEvent.text_fallbacks[0]) })}</div>
            ` : ""}
            ${String(this._templateEvent).includes("sos") || String(this._templateEvent).includes("duress") || this._templateEvent === "alarm_triggered" ? html`
              <ha-alert alert-type="warning">${t("notifications.messageEditor.emergencyWarning")}</ha-alert>
            ` : ""}

            <div class="template-card template-event-card">
              <label>
                <div class="field-label">${t("notifications.messageEditor.eventType.label")}</div>
                <select class="ha-select" @change=${e => this._changeTemplateSelection(() => {
                  this._templateEvent = e.target.value;
                  this._loadTemplateDraft();
                })}>
                  ${events.map(event => html`
                    <option value=${event.id} ?selected=${this._templateEvent === event.id}>
                      ${t(event.label_key)}
                    </option>
                  `)}
                </select>
                <div class="event-option-desc">${eventDescription}</div>
              </label>
            </div>

            <div class="template-card template-compose-card">
              <h3>${t("notifications.messageEditor.editor")}</h3>
              <div class="delivery-behavior-card">
                <label>
                  <div class="field-label">${t("notifications.messageEditor.delivery.title")}</div>
                  <select
                    class="ha-select"
                    @change=${e => this._setTemplateDeliveryBehavior(e.target.value)}
                  >
                    ${deliveryOptions.map(option => html`
                      <option value=${option} ?selected=${draftDeliveryBehavior === option}>
                        ${this._getDeliveryBehaviorOptionLabel(option, deliveryLabelContext)}
                      </option>
                    `)}
                  </select>
                </label>
                <div class="field-desc">${this._templateDeliveryDescription(draftDeliveryBehavior) || t("notifications.messageEditor.delivery.description")}</div>
                <div class="field-desc">
                  ${t("notifications.messageEditor.delivery.selected", { behavior: this._getDeliveryBehaviorOptionLabel(draftDeliveryBehavior, deliveryLabelContext) })}
                </div>
                ${!usesModeSeverityInheritance ? html`
                  <div class="field-desc">${this._templateDeliveryRecommendation(currentEventId)}</div>
                ` : ""}
                ${modeAwareDeliveryEvent ? html`
                  <ha-alert alert-type="info">${t("notifications.messageEditor.delivery.modeSeverityInheritance")}</ha-alert>
                ` : ""}
                ${ruleSeverityHidden ? html`
                  <div class="field-desc">${t("notifications.messageEditor.delivery.ruleSeverityUnavailable")}</div>
                ` : ""}
                ${!usesModeSeverityInheritance ? html`
                  <div class="field-desc">${t("notifications.messageEditor.delivery.effective", { behavior: this._templateDeliveryBehaviorLabel(effectiveDeliveryBehavior) })}</div>
                  <div class="field-desc">${t("notifications.messageEditor.delivery.sourceLabel", { source: this._templateDeliverySourceLabel(effectiveDeliverySource, deliveryLabelContext) })}</div>
                ` : ""}
                ${editingRubiseDevice ? html`
                  <ha-alert alert-type="info" class="rubise-delivery-note">${t("notifications.messageEditor.rubise.deviceDeliveryNote")}</ha-alert>
                ` : ""}
                <details>
                  <summary class="field-label">${t("notifications.messageEditor.delivery.guideTitle")}</summary>
                  <div class="field-desc" style="margin-top:8px">${t("notifications.messageEditor.delivery.guide")}</div>
                  <div class="field-desc" style="margin-top:8px"><strong>${t("notifications.targets.companionApp")}:</strong> ${t("notifications.messageEditor.rubise.companionBehavior")}</div>
                  <div class="field-desc" style="margin-top:8px"><strong>${t("notifications.targets.rubiseApp")}:</strong> ${t("notifications.messageEditor.rubise.appBehavior")}</div>
                </details>
                <label style="display:block;margin-top:12px">
                  <div class="field-label">${t("notifications.messageEditor.delivery.receipts.title")}</div>
                  <select
                    class="ha-select"
                    @change=${e => this._setTemplateReceiptPolicy(e.target.value)}
                  >
                    ${TEMPLATE_RECEIPT_POLICIES.map(policy => html`
                      <option value=${policy} ?selected=${draftReceiptPolicy === policy}>
                        ${t(`notifications.messageEditor.delivery.receipts.${policy}`)}
                      </option>
                    `)}
                  </select>
                </label>
                <div class="field-desc">${t("notifications.messageEditor.delivery.receipts.description")}</div>
              </div>
              <div class="template-field-grid">
                <rubise-textfield
                  label=${t("notifications.messageEditor.titleTemplate.label")}
                  .value=${draft.title || ""}
                  @focus=${e => this._trackTemplateInput("title", e.currentTarget)}
                  @input=${e => this._setTemplateDraft({ title: e.target.value })}
                ></rubise-textfield>
                <rubise-textfield
                  label=${t("notifications.messageEditor.subtitleField")}
                  .value=${draft.subtitle || ""}
                  @focus=${e => this._trackTemplateInput("subtitle", e.currentTarget)}
                  @input=${e => this._setTemplateDraft({ subtitle: e.target.value })}
                ></rubise-textfield>
              </div>
              <label>
                <div class="field-label">${t("notifications.messageEditor.bodyTemplate.label")}</div>
                <textarea
                  class="template-textarea"
                  .value=${draft.message || ""}
                  @focus=${e => this._trackTemplateInput("message", e.currentTarget)}
                  @input=${e => this._setTemplateDraft({ message: e.target.value })}
                ></textarea>
              </label>
              <div class="field-desc rubise-length-hint">${t("notifications.messageEditor.rubise.lengthHint")}</div>
              ${cloudCut.title ? html`<div class="field-desc rubise-cut-warning">${t("notifications.messageEditor.rubise.titleCut")}</div>` : ""}
              ${cloudCut.message ? html`<div class="field-desc rubise-cut-warning">${t("notifications.messageEditor.rubise.bodyCut")}</div>` : ""}
              <div class="field-desc">${t("notifications.messageEditor.rubise.speechNote")}</div>
              <div class="field-desc">${t("notifications.messageEditor.rubise.lockScreenNote")}</div>
              <label>
                <div class="field-label">${t("notifications.messageEditor.imageField")}</div>
                <rubise-textfield
                  .value=${draft.image || ""}
                  placeholder="/api/camera_proxy/camera.front_door"
                  @input=${e => this._setTemplateDraft({ image: e.target.value })}
                ></rubise-textfield>
                <div class="field-desc">${t("notifications.messageEditor.imageHelp")}</div>
              </label>
              <div class="template-actions">
                <rubise-button outlined @click=${() => this._openPlaceholderDialog(this._placeholderField || "message", this._templateInputElement)}>
                  <ha-icon icon="mdi:code-braces"></ha-icon>
                  ${t("notifications.messageEditor.placeholders.title")}
                </rubise-button>
              </div>
              <details>
                <summary class="field-label">${t("notifications.messageEditor.advancedActions")}</summary>
                <div class="field-desc" style="margin-top:8px">${t("notifications.messageEditor.actionLabelsHelp")}</div>
                <div class="field-desc">${t("notifications.messageEditor.rubise.actionLengthHint")}</div>
                <div class="template-field-grid" style="margin-top:10px">
                  ${TEMPLATE_ACTION_LABELS.map(action => html`
                    <rubise-textfield
                      label=${t(`notifications.messageEditor.actionLabels.${action}`)}
                      .value=${draft.actions?.[action] || ""}
                      @input=${e => this._setTemplateActionDraft(action, e.target.value)}
                    ></rubise-textfield>
                  `)}
                </div>
              </details>
              ${this._renderTemplateValidation()}
              <div class="template-detail-actions">
                <rubise-button raised ?disabled=${this._templateSaving} @click=${() => this._saveTemplate()}>
                  ${this._templateSaving ? `${t("common.loading")}...` : saveLabel}
                </rubise-button>
              </div>
            </div>

            <div class="template-card template-preview-card">
              <h3>${t("notifications.messageEditor.preview.title")}</h3>
              ${this._templatePreviewLoading ? html`<div class="preview-live-status">${t("common.loading")}...</div>` : ""}
              ${previewTarget ? html`
                <div class="field-desc">
                  <strong>${previewTarget.name || previewTargetId}</strong>
                  · ${this._targetType(previewTargetId, previewTarget).replaceAll("_", " ")}
                </div>
                <div class="field-desc">${t("notifications.compatibility.capabilitiesHelp")}</div>
                <div class="chip-row" aria-label=${t("notifications.compatibility.capabilitiesTitle")}>
                  ${previewCapabilities.map(([capability, support]) => html`
                    <span class="tag">${capability.replaceAll("_", " ")}: ${String(support).replaceAll("_", " ")}</span>
                  `)}
                </div>
              ` : ""}
              <div class="preview-grid">
                ${this._renderTemplatePreviewBox(this._templateScope === "device" ? t("notifications.messageEditor.inheritedPreview") : t("notifications.messageEditor.defaultPreview"), defaultPreview)}
                ${this._renderTemplatePreviewBox(this._templateScope === "device" ? t("notifications.messageEditor.devicePreview") : t("notifications.messageEditor.customPreview"), customPreview)}
              </div>
            </div>

            <div class="template-card template-advanced-card">
              <h3>${t("notifications.messageEditor.sendTest")}</h3>
              <div class="field-desc">${t("notifications.messageEditor.testHelp")}</div>
              <div class="template-toolbar">
                <label>
                  <div class="field-label">${t("notifications.messageEditor.testTarget")}</div>
                  <select class="ha-select" @change=${e => { this._templateTestTarget = e.target.value; this._templateTestError = ""; }}>
                    <option value="" ?selected=${!activeTestTarget}>${t("notifications.messageEditor.selectTarget")}</option>
                    ${targetOptions.map(option => html`
                      <option value=${option.value} ?selected=${activeTestTarget === option.value}>${option.label}</option>
                    `)}
                  </select>
                </label>
                <div class="template-actions">
                  <rubise-button raised ?disabled=${this._templateTesting} @click=${() => this._sendTemplateTest()}>
                    ${this._templateTesting ? `${t("common.loading")}...` : t("notifications.messageEditor.actions.test")}
                  </rubise-button>
                </div>
              </div>
              ${this._templateTestError ? html`<ha-alert alert-type="error">${this._templateTestError}</ha-alert>` : ""}
              ${this._templateTestResult ? html`
                <div class="field-desc">
                  ${t("notifications.messageEditor.delivery.testResult", { behavior: this._templateDeliveryBehaviorLabel(templateTestDelivery.effective_behavior || templateTestDelivery.behavior || "device_default"), source: this._templateDeliverySourceLabel(templateTestDelivery.source || "event_default"), mode: templateTestMode ? titleCase(templateTestMode) : "-", override: templateTestPolicy.override ? t("common.yes") : t("common.no") })}
                </div>
                ${templateTestTargets.filter(item => item?.rubise_preview).map(item => this._renderRubiseTestPreview(item))}
              ` : ""}
            </div>

            <details class="template-card template-advanced-card">
              <summary class="field-label">${t("notifications.messageEditor.resetOptions")}</summary>
              <div class="field-desc" style="margin-top:8px">${t("notifications.messageEditor.resetOptionsHelp")}</div>
              <div class="template-reset-actions">
                <rubise-button outlined @click=${() => this._resetTemplate("event")}>${t("notifications.messageEditor.actions.resetThisEvent")}</rubise-button>
                <rubise-button outlined @click=${() => this._resetTemplate(this._templateScope === "device" ? "device" : "language")}>
                  ${this._templateScope === "device" ? t("notifications.messageEditor.actions.resetSelectedDevice") : t("notifications.messageEditor.actions.resetSelectedLanguage")}
                </rubise-button>
                <rubise-button outlined @click=${() => this._resetTemplate("all")}>${t("notifications.messageEditor.actions.resetAllCustomTemplates")}</rubise-button>
              </div>
            </details>
          </div>
        </div>

        <details class="template-card template-import-card">
          <summary class="field-label">${t("notifications.messageEditor.importExport")}</summary>
          <div class="field-desc" style="margin-top:8px">${t("notifications.messageEditor.importExportHelp")}</div>
          <div class="template-transfer-grid">
            <section class="template-transfer-panel">
              <div class="template-transfer-title">
                <ha-icon icon="mdi:download"></ha-icon>
                <span>${t("notifications.messageEditor.exportTemplates")}</span>
              </div>
              <div class="field-desc">${t("notifications.messageEditor.importExportHelp")}</div>
              <div class="template-actions">
                <rubise-button raised @click=${() => this._exportTemplates()}>${t("notifications.messageEditor.exportTemplates")}</rubise-button>
              </div>
            </section>
            <section class="template-transfer-panel">
              <div class="template-transfer-title">
                <ha-icon icon="mdi:upload"></ha-icon>
                <span>${t("notifications.messageEditor.importTemplates")}</span>
              </div>
              <label style="display:grid;gap:6px">
                <div class="field-label">${t("notifications.messageEditor.importJson")}</div>
                <textarea
                  class="template-textarea mono"
                  .value=${this._templateImportText || ""}
                  @input=${e => { this._templateImportText = e.target.value; }}
                ></textarea>
              </label>
              ${this._templateImportError ? html`<div class="validation-list">${this._templateImportError}</div>` : ""}
              <div class="template-actions">
                <rubise-button raised @click=${() => this._importTemplates()}>${t("notifications.messageEditor.importTemplates")}</rubise-button>
              </div>
            </section>
          </div>
        </details>
        ${this._renderPlaceholderDialog(visiblePlaceholderGroups)}
        ${this._renderTemplateUnsavedDialog()}
      </div>
    `;
  }

  _renderTemplateUnsavedDialog() {
    const t = this.t || ((key) => key);
    if (!this._templateUnsavedDialog) return html``;
    return html`
      <rubise-dialog open icon="mdi:bell" heading=${t("notifications.messageEditor.unsaved.title")} @closed=${() => this._resolveTemplateUnsavedDialog("cancel")}>
        <div class="group-dialog">
          <div class="field-desc">${t("notifications.messageEditor.unsaved.body")}</div>
          <div class="dialog-actions">
            <rubise-button @click=${() => this._resolveTemplateUnsavedDialog("cancel")}>
              ${t("notifications.messageEditor.unsaved.cancel")}
            </rubise-button>
            <rubise-button outlined @click=${() => this._resolveTemplateUnsavedDialog("discard")}>
              ${t("notifications.messageEditor.unsaved.discard")}
            </rubise-button>
            <rubise-button raised ?disabled=${this._templateSaving} @click=${() => this._resolveTemplateUnsavedDialog("save")}>
              ${this._templateSaving ? `${t("common.loading")}...` : t("notifications.messageEditor.unsaved.save")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderPlaceholderDialog(groups = []) {
    if (!this._placeholderDialog) return html``;
    const t = this.t || ((key) => key);
    const search = String(this._placeholderSearch || "").trim().toLowerCase();
    const filteredGroups = groups
      .map(([group, names]) => [group, (names || []).filter(name => !search || String(name).toLowerCase().includes(search))])
      .filter(([, names]) => names.length);
    const fieldOptions = [
      ["title", t("notifications.messageEditor.titleTemplate.label")],
      ["subtitle", t("notifications.messageEditor.subtitleField")],
      ["message", t("notifications.messageEditor.bodyTemplate.label")],
    ];
    return html`
      <rubise-dialog
        open
        heading=${t("notifications.messageEditor.placeholders.title")}
        @closed=${() => { this._placeholderDialog = false; }}
      >
        <div class="placeholder-dialog">
          <div class="field-desc">${t("notifications.messageEditor.placeholders.description")}</div>
          <div class="template-scope" role="group" aria-label=${t("notifications.messageEditor.placeholders.title")}>
            ${fieldOptions.map(([field, label]) => html`
              <button
                class=${this._placeholderField === field ? "active" : ""}
                @click=${() => { this._placeholderField = field; this._templateInputElement = null; }}
              >${label}</button>
            `)}
          </div>
          <rubise-textfield
            label=${t("common.search")}
            .value=${this._placeholderSearch || ""}
            @input=${event => { this._placeholderSearch = event.target.value; }}
          ></rubise-textfield>
          <div class="placeholder-browser">
            ${filteredGroups.length ? filteredGroups.map(([group, names]) => {
              const labelKey = `notifications.messageEditor.placeholders.${group}`;
              const helpKey = `notifications.messageEditor.placeholders.${group}Help`;
              const label = t(labelKey);
              const help = t(helpKey);
              return html`
                <section class="placeholder-group">
                  <div class="field-label">${label === labelKey ? titleCase(group) : label}</div>
                  ${help !== helpKey ? html`<div class="field-desc">${help}</div>` : ""}
                  <div class="placeholder-list">
                    ${names.map(name => html`
                      <span class="placeholder-browser-item">
                        <button class="placeholder-chip" @click=${() => this._insertTemplatePlaceholder(name)}>{${name}}</button>
                        <mwc-icon-button
                          icon="content_copy"
                          title=${t("common.copy")}
                          @click=${async () => {
                            await navigator.clipboard?.writeText(`{${name}}`);
                            this._notifyToast(t("common.copied"));
                          }}
                        ></mwc-icon-button>
                      </span>
                    `)}
                  </div>
                </section>
              `;
            }) : html`<div class="empty-state">${t("notifications.history.noMatches")}</div>`}
          </div>
          <div class="dialog-actions">
            <rubise-button @click=${() => { this._placeholderDialog = false; }}>${t("common.close")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _historyTimeOptions() {
    const t = this.t || ((key) => key);
    return [
      { value: "1", label: t("notifications.history.last24Hours") },
      { value: "2", label: t("notifications.history.last2Days") },
      { value: "3", label: t("notifications.history.last3Days") },
      { value: "7", label: t("notifications.history.last7Days") },
      { value: "custom", label: t("notifications.history.customRange") },
    ];
  }

  _historyLocalDate(value = new Date()) {
    return formatLocalDate(value, {
      language: "en-CA",
      timeZone: this.hass?.config?.time_zone,
      isoLike: true,
      fallback: "",
    });
  }

  _historyCustomRangeDefaults() {
    const retentionDays = Math.max(1, Math.min(7, Number(this._historyData?.retention_days || 7)));
    const end = this._historyLocalDate(new Date());
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(end);
    if (!match) return { start: end, end };
    // Date-only arithmetic belongs to the HA calendar, not the browser's
    // timezone. UTC noon keeps the calculation clear of local DST gaps.
    const anchor = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 12));
    anchor.setUTCDate(anchor.getUTCDate() - Math.max(0, retentionDays - 1));
    const start = `${anchor.getUTCFullYear()}-${String(anchor.getUTCMonth() + 1).padStart(2, "0")}-${String(anchor.getUTCDate()).padStart(2, "0")}`;
    return { start, end };
  }

  _setHistoryTimeRange(days) {
    if (days !== "custom") {
      this._patchHistoryFilters({ days, start: "", end: "" });
      return;
    }
    const defaults = this._historyCustomRangeDefaults();
    this._patchHistoryFilters({
      days,
      start: this._historyFilters?.start || defaults.start,
      end: this._historyFilters?.end || defaults.end,
    });
  }

  _historyCategoryLabel(category) {
    const t = this.t || ((key) => key);
    const key = `notifications.history.category.${category || "system"}`;
    const label = t(key);
    return label === key ? String(category || "system") : label;
  }

  _historyStatusLabel(status) {
    const t = this.t || ((key) => key);
    const id = String(status || "pending");
    const key = `notifications.history.status.${id}`;
    const label = t(key);
    return label === key ? id : label;
  }

  _historyMetadataLabel(namespace, value) {
    const t = this.t || ((key) => key);
    const id = String(value || "").trim();
    if (!id) return "";
    const key = `notifications.history.${namespace}.${id}`;
    const label = t(key);
    return label === key ? id.replaceAll("_", " ") : label;
  }

  _historyModeLabel(mode) {
    const t = this.t || ((key) => key);
    const id = String(mode || "").trim();
    if (!id) return "";
    const configured = String(this.config?.modes?.[id]?.label || "").trim();
    if (configured) return configured;
    const key = `modes.labels.${id}`;
    const label = t(key);
    return label === key ? titleCase(id) : label;
  }

  _historyDeviceDeliveryLabel(record) {
    const t = this.t || ((key) => key);
    const status = String(record?.device_delivery_status || "not_available");
    const key = `notifications.history.deviceDelivery.${status}`;
    let label = t(key);
    if (label === key) label = status;
    if (status === "confirmed" && record?.device_delivered_at) {
      label = `${label} · ${this._historyDate(record.device_delivered_at)}`;
    }
    if (record?.device_delivery_source) {
      label = `${label} · ${record.device_delivery_source}`;
    }
    if (record?.device_delivery_message) {
      label = `${label} · ${record.device_delivery_message}`;
    }
    return label;
  }

  _historyReceiptLabel(record) {
    const t = this.t || ((key) => key);
    const state = String(record?.receipt_state || "not_requested");
    const key = `notifications.history.receiptState.${state}`;
    let label = t(key);
    if (label === key) label = state;
    if ((state === "receipt_confirmed" || state === "receipt_confirmed_late") && record?.receipt_confirmed_at) {
      label = `${label} · ${this._historyDate(record.receipt_confirmed_at)}`;
      if (record?.receipt_match_type) {
        const matchKey = `notifications.history.receiptMatch.${record.receipt_match_type}`;
        const matchLabel = t(matchKey);
        label = `${label} · ${matchLabel === matchKey ? record.receipt_match_type : matchLabel}`;
      }
    } else if (state === "awaiting_receipt" && record?.receipt_threshold_at) {
      label = `${label} · ${t("notifications.history.receiptUntil", { time: this._historyShortDate(record.receipt_threshold_at) })}`;
    } else if (state === "receipt_event_unmatched" && record?.receipt_last_event_reason) {
      const reasonKey = `notifications.history.receiptDiagnosticReasons.${record.receipt_last_event_reason}`;
      const reasonLabel = t(reasonKey);
      label = `${label} · ${reasonLabel === reasonKey ? record.receipt_last_event_reason : reasonLabel}`;
    }
    return label;
  }

  _historyInteractionLabel(record) {
    const t = this.t || ((key) => key);
    const state = String(record?.interaction_state || "none");
    const key = `notifications.history.interactionState.${state}`;
    let label = t(key);
    if (label === key) label = state;
    if (state !== "none" && record?.interaction_action_label) {
      label = `${label} · ${record.interaction_action_label}`;
    }
    if (state !== "none" && record?.interaction_at) {
      label = `${label} · ${this._historyDate(record.interaction_at)}`;
    }
    return label;
  }

  _historyReason(record) {
    const t = this.t || ((key) => key);
    const key = record?.reason_key || "notifications.history.reason.system";
    const label = t(key, record?.reason_params || {});
    if (label && label !== key) return label;
    return record?.event_type || t("notifications.history.reason.system");
  }

  _historyDate(value) {
    if (!value) return "";
    return formatDateTime(value, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      includeSeconds: true,
      fallback: String(value),
    });
  }

  _historyShortDate(value) {
    if (!value) return "";
    return formatTime(value, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      includeSeconds: true,
      fallback: String(value),
    });
  }

  _patchHistoryFilters(patch) {
    this._historyFilters = { ...(this._historyFilters || {}), ...(patch || {}) };
    this._loadNotificationHistory(true);
  }

  _historyQueryParams({ cursor = "", limit = 100 } = {}) {
    const filters = this._historyFilters || {};
    const params = new URLSearchParams();
    if (filters.days === "custom") {
      if (filters.start) params.set("start_date", filters.start);
      if (filters.end) params.set("end_date", filters.end);
    } else {
      params.set("days", filters.days || "1");
    }
    params.set("limit", String(limit));
    for (const key of ["device_id", "group_id", "result", "category"]) {
      if (filters[key]) params.set(key, filters[key]);
    }
    if (cursor) params.set("cursor", cursor);
    return params;
  }

  async _loadNotificationHistory(reset = false) {
    // A changed filter replaces a request in flight; "load more" waits for it.
    if (!this.hass || (this._historyLoading && !reset)) return;
    const request = this._historyRequest = (this._historyRequest || 0) + 1;
    this._historyLoading = true;
    this._historyLoadingAll = false;
    this._historyError = null;
    try {
      const params = this._historyQueryParams({
        cursor: !reset ? this._historyData?.next_cursor || "" : "",
        limit: 100,
      });
      const data = await this.hass.callApi("GET", `home_alarm/notification_history?${params.toString()}`);
      if (request !== this._historyRequest) return;
      if (!data?.ok) {
        this._historyError = (this.t || ((key) => key))("notifications.history.historyUnavailable");
        this._historyData = data || { records: [] };
        return;
      }
      this._historyData = (!reset && this._historyData?.records?.length)
        ? { ...data, records: [...this._historyData.records, ...(data.records || [])] }
        : data;
    } catch (err) {
      if (request !== this._historyRequest) return;
      this._historyError = err?.body?.message || err?.message || (this.t || ((key) => key))("notifications.history.historyUnavailable");
    } finally {
      if (request === this._historyRequest) this._historyLoading = false;
    }
  }

  async _loadAllNotificationHistory() {
    if (!this.hass || this._historyLoading) return;
    const request = this._historyRequest = (this._historyRequest || 0) + 1;
    this._historyLoading = true;
    this._historyLoadingAll = true;
    this._historyError = null;
    try {
      let cursor = "";
      let records = [];
      let latest = null;
      do {
        const params = this._historyQueryParams({ cursor, limit: 200 });
        const data = await this.hass.callApi("GET", `home_alarm/notification_history?${params.toString()}`);
        if (request !== this._historyRequest) return;
        if (!data?.ok) throw new Error((this.t || ((key) => key))("notifications.history.historyUnavailable"));
        records = [...records, ...(data.records || [])];
        latest = data;
        cursor = data.next_cursor || "";
      } while (cursor);
      this._historyData = { ...(latest || {}), records, next_cursor: null };
    } catch (err) {
      if (request !== this._historyRequest) return;
      this._historyError = err?.body?.message || err?.message || (this.t || ((key) => key))("notifications.history.historyUnavailable");
    } finally {
      if (request === this._historyRequest) {
        this._historyLoadingAll = false;
        this._historyLoading = false;
      }
    }
  }

  async _saveHistorySettings(patch) {
    if (!this.hass) return;
    const t = this.t || ((key) => key);
    this._historySaving = true;
    this._dispatchConfig("notification_history_settings", patch, {
      onSuccess: async () => {
        this._notifyToast(t("notifications.history.settingsSaved"));
        await this._loadNotificationHistory(true);
        this._historySaving = false;
      },
      onError: (err) => {
        this._historyError = err?.body?.message || err?.message || t("notifications.history.settingsFailed");
        this._historySaving = false;
      },
      onDiscard: () => { this._historySaving = false; },
    });
  }

  async _clearNotificationHistory() {
    const t = this.t || ((key) => key);
    if (!await rubiseConfirm(this, t("notifications.history.clearHistoryConfirm"))) return;
    this._historySaving = true;
    try {
      await this.hass.callApi("POST", "home_alarm/notification_history/clear", {});
      this._notifyToast(t("notifications.history.clearHistoryDone"));
      await this._loadNotificationHistory(true);
    } catch (err) {
      this._historyError = err?.body?.message || err?.message || t("notifications.history.clearHistoryFailed");
    } finally {
      this._historySaving = false;
    }
  }

  _renderHistorySelect(label, value, options, onChange) {
    return html`
      <div class="history-select">
        <label>${label}</label>
        <select class="ha-select" .value=${value || ""} @change=${(ev) => onChange(ev.target.value)}>
          ${options.map(option => html`
            <option value=${option.value} ?selected=${String(value || "") === String(option.value)}>${option.label}</option>
          `)}
        </select>
      </div>
    `;
  }

  _historyHasFilters() {
    const f = this._historyFilters || {};
    return Boolean(f.days === "custom" || f.device_id || f.group_id || f.result || f.category);
  }

  _renderNotificationHistory() {
    const t = this.t || ((key) => key);
    const data = this._historyData || {};
    const filters = this._historyFilters || {};
    const records = data.records || [];
    const summary = data.summary || {};
    const deviceOptions = [
      { value: "", label: t("notifications.history.allDevices") },
      ...((data.devices || []).map(item => ({ value: item.id, label: item.name || item.id }))),
    ];
    const groupOptions = [
      { value: "", label: t("notifications.history.allGroups") },
      ...((data.groups || []).map(item => ({ value: item.id, label: item.name || item.id }))),
    ];
    const resultOptions = [
      { value: "", label: t("notifications.history.allResults") },
      ...(["accepted", "failed", "skipped", "pending", "interrupted"].map(id => ({
        value: id,
        label: this._historyStatusLabel(id),
      }))),
    ];
    const categoryIds = data.categories || ["alarm_lifecycle", "actionable_alarm", "sos_duress", "sensor_alerts", "temporary_access", "phone_departure", "system", "test"];
    const categoryOptions = [
      { value: "", label: t("notifications.history.allCategories") },
      ...categoryIds.map(id => ({ value: id, label: this._historyCategoryLabel(id) })),
    ];
    const retention = Number(data.retention_days || 7);
    const totalRecords = Object.values(summary).reduce((total, count) => total + (Number(count) || 0), 0);
    const rangeLabel = this._historyTimeOptions().find(option => option.value === filters.days)?.label
      || t("notifications.history.last24Hours");
    const showAllLabel = String(t("common.showAll", { count: totalRecords }))
      .replace("{{count}}", String(totalRecords))
      .replace("{count}", String(totalRecords));
    return html`
      <div class="history-page">
        <div class="history-head">
          <h2>${t("notifications.history.heading")}</h2>
          <div class="field-desc">${t("notifications.history.description")}</div>
        </div>

        <div class="history-toolbar">
          <div class="history-actions">
            ${this._renderHistorySelect(
              t("notifications.history.retention"),
              String(retention),
              [1, 2, 3, 4, 5, 6, 7].map(days => ({ value: String(days), label: t("notifications.history.retentionDays", { days }) })),
              (value) => this._saveHistorySettings({ retention_days: Number(value) }),
            )}
            <rubise-textfield
              label=${t("notifications.history.receiptThreshold")}
              type="number"
              min="5"
              max="60"
              step="1"
              .value=${String(data.receipt_threshold_minutes || 15)}
              helper=${t("notifications.history.receiptThresholdHelp")}
              @change=${(ev) => this._saveHistorySettings({ receipt_threshold_minutes: Number(ev.target.value) || 15 })}
            ></rubise-textfield>
            <label class="check-row" style="padding:0">
              <ha-switch
                .checked=${!!data.store_message_preview}
                ?disabled=${this._historySaving}
                @change=${(ev) => this._saveHistorySettings({ store_message_preview: ev.target.checked })}
              ></ha-switch>
              <span>
                <span class="field-label">${t("notifications.history.storeMessagePreview")}</span>
                <span class="field-desc">${t("notifications.history.storeMessagePreviewWarning")}</span>
              </span>
            </label>
          </div>
          <div class="history-actions">
            <rubise-button outlined @click=${() => this._loadNotificationHistory(true)} ?disabled=${this._historyLoading}>
              ${this._historyLoading ? `${t("common.loading")}...` : t("notifications.history.retry")}
            </rubise-button>
            <rubise-button outlined @click=${() => this._clearNotificationHistory()} ?disabled=${this._historySaving}>
              ${t("notifications.history.clearHistory")}
            </rubise-button>
          </div>
        </div>

        <div class="history-summary">
          <span class="history-pill">${rangeLabel}</span>
          ${["accepted", "failed", "skipped", "pending", "interrupted"].map(status => html`
            <span class="history-pill">${summary[status] || 0} ${this._historyStatusLabel(status)}</span>
          `)}
        </div>

        <div class="history-filters">
          ${this._renderHistorySelect(t("notifications.history.timeRange"), filters.days, this._historyTimeOptions(), (value) => this._setHistoryTimeRange(value))}
          ${filters.days === "custom" ? html`
            <div class="history-date-range">
              <label>
                <span>${t("recipes.smartArm.fields.from")}</span>
                <input
                  class="history-date-input"
                  type="date"
                  .value=${filters.start || ""}
                  max=${filters.end || this._historyLocalDate()}
                  @change=${event => this._patchHistoryFilters({ start: event.target.value })}
                >
              </label>
              <label>
                <span>${t("recipes.smartArm.fields.to")}</span>
                <input
                  class="history-date-input"
                  type="date"
                  .value=${filters.end || ""}
                  min=${filters.start || ""}
                  max=${this._historyLocalDate()}
                  @change=${event => this._patchHistoryFilters({ end: event.target.value })}
                >
              </label>
            </div>
          ` : ""}
          ${this._renderHistorySelect(t("notifications.history.destinationDevice"), filters.device_id, deviceOptions, (value) => this._patchHistoryFilters({ device_id: value }))}
          ${this._renderHistorySelect(t("notifications.history.destinationGroup"), filters.group_id, groupOptions, (value) => this._patchHistoryFilters({ group_id: value }))}
          ${this._renderHistorySelect(t("notifications.history.result"), filters.result, resultOptions, (value) => this._patchHistoryFilters({ result: value }))}
          ${this._renderHistorySelect(t("notifications.history.categoryFilter"), filters.category, categoryOptions, (value) => this._patchHistoryFilters({ category: value }))}
          <rubise-button outlined @click=${() => this._patchHistoryFilters({ days: "1", start: "", end: "", device_id: "", group_id: "", result: "", category: "" })}>
            ${t("notifications.history.clearFilters")}
          </rubise-button>
        </div>

        ${this._historyError ? html`<ha-alert alert-type="error">${this._historyError}</ha-alert>` : ""}
        ${(data.receipt_diagnostics || []).length ? html`
          <ha-alert alert-type="warning">
            ${t("notifications.history.receiptDiagnosticsTitle")}
            ${" "}
            ${t(`notifications.history.receiptDiagnosticReasons.${data.receipt_diagnostics[0].reason}`) === `notifications.history.receiptDiagnosticReasons.${data.receipt_diagnostics[0].reason}`
              ? data.receipt_diagnostics[0].reason
              : t(`notifications.history.receiptDiagnosticReasons.${data.receipt_diagnostics[0].reason}`)}
          </ha-alert>
        ` : ""}

        ${records.length ? html`
          <div class="history-table">
            <div class="history-table-head">
              <div>${t("notifications.history.column.time")}</div>
              <div>${t("notifications.history.column.result")}</div>
              <div>${t("notifications.history.column.delivery")}</div>
              <div>${t("notifications.history.column.destination")}</div>
              <div>${t("notifications.history.column.reason")}</div>
              <div>${t("notifications.history.column.category")}</div>
              <div>${t("notifications.history.column.details")}</div>
            </div>
            ${records.map(record => this._renderHistoryRow(record))}
          </div>
          ${data.next_cursor ? html`
            <div class="history-pagination">
              <rubise-button outlined @click=${() => this._loadNotificationHistory(false)} ?disabled=${this._historyLoading}>
                ${this._historyLoading ? `${t("common.loading")}...` : t("notifications.history.loadMore")}
              </rubise-button>
              <rubise-button raised @click=${() => this._loadAllNotificationHistory()} ?disabled=${this._historyLoading}>
                ${this._historyLoadingAll ? `${t("common.loading")}...` : showAllLabel}
              </rubise-button>
            </div>
          ` : ""}
        ` : html`
          <div class="empty-state">
            ${this._historyLoading ? `${t("common.loading")}...` : t(this._historyHasFilters() ? "notifications.history.noMatches" : "notifications.history.noRecords")}
          </div>
        `}

        ${this._renderHistoryDetailDialog()}
      </div>
    `;
  }

  _renderHistoryRow(record) {
    const t = this.t || ((key) => key);
    const status = String(record.status || "pending");
    const interactionState = String(record.interaction_state || "none");
    const viaGroup = record.requested_target_type === "group" && record.requested_target_name;
    const lifecycleHint = record.ha_accepted_at
      ? t("notifications.history.acceptedAt", { time: this._historyShortDate(record.ha_accepted_at) })
      : record.send_attempted_at
        ? t("notifications.history.sentAt", { time: this._historyShortDate(record.send_attempted_at) })
        : status === "skipped"
          ? t("notifications.history.notSent")
          : "";
    return html`
      <div class="history-row">
        <div>
          <div class="history-row-main">${this._historyShortDate(record.created_at)}</div>
          <div class="history-row-sub">${this._historyDate(record.created_at)}</div>
        </div>
        <div>
          <span class="history-status ${status}">${this._historyStatusLabel(status)}</span>
          ${lifecycleHint ? html`<div class="history-row-sub">${lifecycleHint}</div>` : ""}
        </div>
        <div>
          <div class="history-row-main">${this._historyReceiptLabel(record)}</div>
          <div class="history-row-sub">${this._historyDeviceDeliveryLabel(record)}</div>
          ${interactionState !== "none" ? html`<div class="history-row-sub">${this._historyInteractionLabel(record)}</div>` : ""}
        </div>
        <div>
          <div class="history-row-main">${record.resolved_device_name || record.resolved_device_id || t("notifications.history.unknownDestination")}</div>
          ${viaGroup ? html`<div class="history-row-sub">${t("notifications.history.viaGroup", { group: record.requested_target_name })}</div>` : ""}
        </div>
        <div>
          <div class="history-row-main">${this._historyReason(record)}</div>
          <div class="history-row-sub">${record.event_type || ""}</div>
        </div>
        <div>${this._historyCategoryLabel(record.category)}</div>
        <div><rubise-button dense @click=${() => { this._historyDetail = record; }}>${t("notifications.history.viewDetails")}</rubise-button></div>
      </div>
    `;
  }

  _renderHistoryDetailDialog() {
    if (!this._historyDetail) return html``;
    const t = this.t || ((key) => key);
    const record = this._historyDetail;
    const status = String(record.status || "pending");
    const rows = [
      [t("notifications.history.detail.result"), this._historyStatusLabel(status)],
      [t("notifications.history.detail.time"), this._historyDate(record.created_at)],
      [t("notifications.history.detail.sendAttemptedAt"), record.send_attempted_at ? this._historyDate(record.send_attempted_at) : t("notifications.history.notSent")],
      [t("notifications.history.detail.haAcceptedAt"), record.ha_accepted_at ? this._historyDate(record.ha_accepted_at) : t("notifications.history.notAccepted")],
      [t("notifications.history.detail.deviceDelivery"), this._historyDeviceDeliveryLabel(record)],
      [t("notifications.history.detail.receipt"), this._historyReceiptLabel(record)],
      [t("notifications.history.detail.interaction"), this._historyInteractionLabel(record)],
      [t("notifications.history.detail.destination"), record.resolved_device_name || record.resolved_device_id || ""],
      [t("notifications.history.detail.originalRoute"), record.requested_target_type === "group" ? record.requested_target_name : t("notifications.history.directDevice")],
      [t("notifications.history.detail.category"), this._historyCategoryLabel(record.category)],
      [t("notifications.history.detail.reason"), this._historyReason(record)],
      [t("notifications.history.detail.severity"), record.severity || t("notifications.history.defaultSeverity")],
      [t("notifications.history.detail.deliveryBehavior"), record.delivery_behavior || "device_default"],
      [t("notifications.history.detail.alarmMode"), this._historyModeLabel(record.alarm_mode_key)],
      [t("notifications.history.detail.modeNotificationSeverity"), this._historyMetadataLabel("deliveryBehavior", record.mode_notification_severity)],
      [t("notifications.history.detail.requestedDeliveryBehavior"), this._historyMetadataLabel("deliveryBehavior", record.requested_delivery_behavior)],
      [t("notifications.history.detail.effectiveDeliveryBehavior"), this._historyMetadataLabel("deliveryBehavior", record.effective_delivery_behavior)],
      [t("notifications.history.detail.effectiveNotificationMode"), this._historyMetadataLabel("notificationMode", record.effective_notification_mode)],
      [t("notifications.history.detail.deliveryResolutionSource"), this._historyMetadataLabel("resolutionSource", record.delivery_resolution_source)],
      [t("notifications.history.detail.messageEditorScope"), this._historyMetadataLabel("messageEditorScope", record.message_editor_scope)],
      [t("notifications.history.detail.language"), this._languageLabel(record.language || "en")],
      [t("notifications.history.detail.actionable"), record.actionable ? t("common.yes") : t("common.no")],
      [t("notifications.history.detail.availableActions"), (record.action_labels || []).join(", ") || t("common.none")],
      [t("notifications.history.detail.authorizationMethod"), record.authorization_method ? t(`notifications.history.authorizationMethods.${record.authorization_method}`) : ""],
      [t("notifications.history.detail.authorizationResult"), record.authorization_result ? t(`notifications.history.authorizationResults.${record.authorization_result}`) : ""],
      [t("notifications.history.detail.authorizationReason"), record.authorization_reason || ""],
      [t("notifications.history.detail.assignedUser"), (this.config?.users || []).find(user => user.id === record.assigned_user_id)?.name || ""],
      [t("notifications.history.detail.sourceEvent"), record.event_type || ""],
    ];
    if (record.failure_message_safe) rows.push([t("notifications.history.detail.failureReason"), record.failure_message_safe]);
    const visibleRows = rows.filter(([, value]) => value !== "" && value !== null && value !== undefined);
    return html`
      <rubise-dialog open icon="mdi:bell" heading=${t("notifications.history.detailTitle", { status: this._historyStatusLabel(status) })} @closed=${() => { this._historyDetail = null; }}>
        <div class="group-dialog" style="max-width:760px">
          <div class="history-detail-grid">
            ${visibleRows.map(([label, value]) => html`
              <div class="history-detail-label">${label}</div>
              <div class="history-detail-value">${value}</div>
            `)}
            ${record.message_preview ? html`
              <div class="history-detail-label">${t("notifications.history.detail.messagePreview")}</div>
              <div class="history-detail-value">
                <div class="history-preview">
                  ${record.message_preview.title ? html`<strong>${record.message_preview.title}</strong><br>` : ""}
                  ${record.message_preview.subtitle ? html`${record.message_preview.subtitle}<br>` : ""}
                  ${record.message_preview.message || ""}
                </div>
              </div>
            ` : ""}
          </div>
          <div class="dialog-actions">
            <rubise-button @click=${() => { this._historyDetail = null; }}>${t("common.close")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  render() {
    if (!this.config) return html``;
    const t = this.t || ((key) => key);

    const sectionRenderers = {
      general: () => this._renderGeneral(),
      groups: () => this._renderGroups(),
      rules: () => this._renderRules(),
      escalation: () => this._renderEscalation(),
      actionable: () => this._renderActionable(),
      reminder: () => this._renderRules(),
      messageEditor: () => this._renderMessageEditor(),
      history: () => this._renderNotificationHistory(),
      help: () => this._renderNotificationHelp(),
    };
    const sectionContent = (sectionRenderers[this._section] || sectionRenderers.general)();
    const summaryItems = this._notificationSummaryItems();
    const dependencyIssues = Object.values(this.config?.notifications?.devices || {}).reduce((count, device) => {
      if (device?.lifecycle_state !== "excluded") return count;
      const bindings = Array.isArray(device?.exclusion_recovery?.bindings) ? device.exclusion_recovery.bindings : [];
      return count + bindings.filter(item => ["notification_group", "notification_rule", "escalation_policy"].includes(item?.kind)).length;
    }, 0);
    return html`
      <section class="notifications-shell">
        ${dependencyIssues ? html`<ha-alert alert-type="warning">
          ${t("notificationDependencyHealth.notifications", { count: dependencyIssues })}
          <rubise-button dense @click=${() => this.dispatchEvent(new CustomEvent("navigate-tab", { bubbles: true, composed: true, detail: { tab: "devices", section: "mobile" } }))}>${t("notificationDependencyHealth.action")}</rubise-button>
        </ha-alert>` : ""}
        <div class="notifications-header">
          <header class="feature-header">
            <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:bell"></ha-icon></div>
            <div class="feature-copy">
              <h1>${t("notifications.title")}</h1>
              <p class="feature-subtitle">${t("notifications.enableNotificationsHelp")}</p>
            </div>
            <div class="header-actions">
              <span class="notifications-state ${this._notif.enabled === false ? "off" : "on"}">
                ${this._notif.enabled === false ? t("notifications.disabled") : t("notifications.enabled")}
              </span>
            </div>
          </header>
          <div class="notifications-summary" aria-label=${t("notifications.title")}>
            ${summaryItems.map(item => html`
              <div class="notifications-summary-item">
                <strong>${item.value}</strong>
                <span>${item.label}</span>
              </div>
            `)}
          </div>
        </div>
        ${this._renderTabBar()}
        <div class="tab-content notifications-content">${sectionContent}</div>
        ${this._section !== "help" ? this._renderSectionHelpLink() : ""}
        ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
      </section>
    `;
  }
}

customElements.define("ha-alarm-notifications", HomeAlarmNotifications);
