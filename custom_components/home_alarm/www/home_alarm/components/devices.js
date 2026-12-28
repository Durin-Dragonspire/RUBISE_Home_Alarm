export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";
import "./context_help_button.js?v=6";
import "./context_help_dialog.js?v=15";
import "./cameras.js?v=20";
import { submitDialogMutation, stableOperation } from "./dialog_commit.js?v=4";

import { formatAvailability, formatDateTime, formatLocalizedApiError, formatSensorType, getLit, matchesWords, SEARCH_FROM, searchWords } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";
import {
  needsProtectionChoice, protectionChoiceStyles, protectionPayload, renderProtectionChoice, suggestedPlacementKey,
} from "./protection_choice.js?v=3";

const { LitElement, html, css } = getLit();

const SENSOR_TYPES = [
  "pir", "door", "contact", "window", "rf", "vibration", "smoke", "co", "water", "unknown",
];

// Maps HA device_class → default sensor_type
const DC_TO_TYPE = {
  door: "door", opening: "door", garage_door: "door", window: "window",
  motion: "pir", occupancy: "pir", presence: "pir",
  smoke: "smoke", moisture: "water", vibration: "vibration",
  gas: "co", carbon_monoxide: "co",
};

const RECOMMENDED_BINARY_DEVICE_CLASSES = new Set([
  "door", "window", "opening", "garage_door", "motion", "occupancy",
  "vibration", "smoke", "moisture", "gas", "carbon_monoxide",
  "tamper", "lock", "sound", "problem", "safety",
]);

const DEVICE_CLASS_HELP = [
  ["door", "devices.deviceClasses.door.label", "devices.deviceClasses.door.description"],
  ["window", "devices.deviceClasses.window.label", "devices.deviceClasses.window.description"],
  ["opening", "devices.deviceClasses.opening.label", "devices.deviceClasses.opening.description"],
  ["motion", "devices.deviceClasses.motion.label", "devices.deviceClasses.motion.description"],
  ["occupancy", "devices.deviceClasses.occupancy.label", "devices.deviceClasses.occupancy.description"],
  ["vibration", "devices.deviceClasses.vibration.label", "devices.deviceClasses.vibration.description"],
  ["smoke", "devices.deviceClasses.smoke.label", "devices.deviceClasses.smoke.description"],
  ["moisture", "devices.deviceClasses.moisture.label", "devices.deviceClasses.moisture.description"],
  ["gas", "devices.deviceClasses.gas.label", "devices.deviceClasses.gas.description"],
  ["carbon_monoxide", "devices.deviceClasses.carbonMonoxide.label", "devices.deviceClasses.carbonMonoxide.description"],
  ["tamper", "devices.deviceClasses.tamper.label", "devices.deviceClasses.tamper.description"],
  ["battery", "devices.deviceClasses.battery.label", "devices.deviceClasses.battery.description"],
  ["unknown", "devices.deviceClasses.unknown.label", "devices.deviceClasses.unknown.description"],
];

const ACTION_DOMAIN_HELP = [
  ["light", "devices.actionDomains.light.label", "devices.actionDomains.light.description"],
  ["switch", "devices.actionDomains.switch.label", "devices.actionDomains.switch.description"],
  ["button", "devices.actionDomains.button.label", "devices.actionDomains.button.description"],
  ["script", "devices.actionDomains.script.label", "devices.actionDomains.script.description"],
  ["scene", "devices.actionDomains.scene.label", "devices.actionDomains.scene.description"],
  ["siren", "devices.actionDomains.siren.label", "devices.actionDomains.siren.description"],
  ["select", "devices.actionDomains.select.label", "devices.actionDomains.select.description"],
  ["number", "devices.actionDomains.number.label", "devices.actionDomains.number.description"],
];

const NOTIFICATION_MODES = ["silent", "vibrate", "sound"];
const NOTIFICATION_SEVERITIES = ["info", "warning", "critical", "emergency"];
function normalizeNotificationMode(value, fallback = "sound") {
  const mode = String(value || "").trim().toLowerCase();
  return NOTIFICATION_MODES.includes(mode) ? mode : fallback;
}

function defaultSeverityModes(settings = {}) {
  const base = normalizeNotificationMode(settings.notification_mode || settings.mode, "vibrate");
  // Follows the device's usual mode, never louder, so "Reset defaults" does
  // not set a Vibrate or Silent phone to ring.
  return { info: "silent", warning: base, critical: base, emergency: base };
}

function effectiveSeverityModes(settings = {}) {
  const defaults = defaultSeverityModes(settings);
  const overrides = settings.severity_modes || {};
  return Object.fromEntries(NOTIFICATION_SEVERITIES.map(severity => [
    severity,
    normalizeNotificationMode(overrides[severity], defaults[severity]),
  ]));
}

function effectiveOverrideSeverities(settings = {}) {
  const defaults = { info: false, warning: false, critical: false, emergency: true };
  const overrides = settings.override_severities || {};
  return Object.fromEntries(NOTIFICATION_SEVERITIES.map(severity => [
    severity,
    Boolean(overrides[severity] ?? defaults[severity]),
  ]));
}

function slugify(str) {
  return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

function freeSensorId(name, sensors) {
  const base = `${slugify(name).replace(/_ext$/, "") || "sensor"}`;
  let candidate = `${base}_ext`;
  for (let count = 2; sensors?.[candidate]; count += 1) candidate = `${base}_${count}_ext`;
  return candidate;
}

class HomeAlarmDevices extends LitElement {
  static properties = {
    hass:              { attribute: false },
    config:            { attribute: false },
    t:                 { attribute: false },
    language:          { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _entities:         { state: true },
    _entitySearch:     { state: true },
    _loading:          { state: true },
    _error:            { state: true },
    _bindDialog:       { state: true },
    _bindForm:         { state: true },
    _saving:           { state: true },
    _bindError:        { state: true },
    _section:          { state: true },
    _customTgtDialog:  { state: true },
    _customTgtForm:    { state: true },
    _customTgtSaving:  { state: true },
    _customEvtDialog:  { state: true },
    _customEvtForm:    { state: true },
    _customError:      { state: true },
    _evtSrcDialog:     { state: true },
    _evtSrcForm:       { state: true },
    _evtSrcError:      { state: true },
    _evtSrcSaving:     { state: true },
    _mobileDiscovering:{ state: true },
    _manualNotifyDialog:{ state: true },
    _manualNotifyForm: { state: true },
    _customNotifDialog:{ state: true },
    _customNotifForm:  { state: true },
    _notifDeviceError: { state: true },
    _capRegistry:      { state: true },
    _capLoading:       { state: true },
    _capError:         { state: true },
    _capTestResult:    { state: true },
    _notificationRuntime: { state: true },
    _html5Candidates:  { state: true },
    _html5RepairDialog:{ state: true },
    _html5RepairBusy:  { state: true },
    _html5RepairError: { state: true },
    _html5RepairMessage:{ state: true },
    _html5ReplacementEntityId:{ state: true },
    _removingNotificationDevices: { state: true },
    _notificationRemoveDialog: { state: true },
    _notificationRestoreDialog: { state: true },
    _notificationPurgeDialog: { state: true },
    _notificationLifecycleFeedback: { state: true },
    _notificationLifecycleError: { state: true },
    _notificationSetupDialog: { state: true },
    _notificationSetupStep: { state: true },
    _notificationSetupForm: { state: true },
    _notificationSetupBusy: { state: true },
    _notificationSetupError: { state: true },
    _notificationTestDialog: { state: true },
    _notificationTestBusy: { state: true },
    _notificationTestResult: { state: true },
    _notificationReadinessBusy: { state: true },
    _notificationReadinessResult: { state: true },
    _notificationSetupVerified: { state: true },
    _companionDevices: { state: true },
    _mobileAppDevices: { state: true },
    _mobileAppDevicesLoading: { state: true },
    _registrationDialog: { state: true },
    _registrationBusy: { state: true },
    _registrationSelection: { state: true },
    _registrationFeedback: { state: true },
    _registrationError: { state: true },
    _registrationSettings: { state: true },
    _registrationSettingsBusy: { state: true },
    _haCleanupBusy: { state: true },
    _haCleanupMessage: { state: true },
    _registrationHistoryPage: { state: true },
    _registrationHistoryTotal: { state: true },
    _entityCleanupBusy: { state: true },
    _entityCleanupFeedback: { state: true },
    _registerTargetBusy: { state: true },
    _lifecycleCatalog: { state: true },
    _lifecycleLoading: { state: true },
    _lifecycleError: { state: true },
    _lifecycleView: { state: true },
    _lifecycleSelection: { state: true },
    _lifecycleBusy: { state: true },
    _lifecyclePreview: { state: true },
    _lifecycleNotice: { state: true },
    _lifecycleRestoreFollowup: { state: true },
    _lifecycleRestoreReview: { state: true },
    _helpOpen:         { state: true },
    _helpTopic:        { state: true },
  };

  static styles = rubiseStyles(css`
    ${protectionChoiceStyles}
    :host { display: block; min-width: 0; }
    ha-card { margin-bottom: var(--rubise-space-4); }

    /* ── Page header (shared pattern) ─────────────────────────── */

    /* ── Section navigation ───────────────────────────────────── */
    .section-toolbar { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3); flex-wrap: wrap; margin-bottom: var(--rubise-space-4); min-width: 0; }
    .section-nav {
      display: flex; gap: 4px; flex-wrap: wrap; padding: 4px; min-width: 0;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-inset);
    }
    .nav-btn {
      padding: 7px 14px; border: none; border-radius: var(--rubise-radius-sm); cursor: pointer;
      font: var(--rubise-font-label); background: transparent; color: var(--rubise-text-2); transition: var(--rubise-transition);
    }
    .nav-btn:hover { color: var(--rubise-text); }
    .nav-btn.active { background: var(--rubise-surface); color: var(--rubise-accent-text); box-shadow: var(--rubise-shadow-sm); }
    .nav-btn:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .toolbar { display: flex; align-items: center; justify-content: space-between; padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-1); gap: var(--rubise-space-2); flex-wrap: wrap; }
    .toolbar-actions { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; }

    /* ── Generic list rows ────────────────────────────────────── */
    .section-title { font: var(--rubise-font-card-title); color: var(--rubise-text); padding: var(--rubise-space-4) var(--rubise-space-4) var(--rubise-space-2); }
    .entity-row { display: flex; align-items: center; gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4); border-top: 1px solid var(--rubise-border); flex-wrap: wrap; }
    .entity-info { flex: 1; min-width: 0; }
    .entity-name { font: var(--rubise-font-label); color: var(--rubise-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .entity-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; overflow-wrap: anywhere; }
    .badge, .state-pill {
      display: inline-flex; align-items: center; padding: 2px 8px; border-radius: var(--rubise-radius-pill);
      font: var(--rubise-font-eyebrow); letter-spacing: .04em; text-transform: uppercase; line-height: 16px;
      background: var(--rubise-neutral-tint); color: var(--rubise-text-2); border: 1px solid transparent; white-space: nowrap;
    }
    .badge-input { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .badge-output { background: var(--rubise-info-tint); color: var(--rubise-info-text); }
    .badge-event, .badge-warn { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .badge-managed { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .badge-muted { border-color: var(--rubise-border); }
    .badge-app { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .state-pill { text-transform: none; letter-spacing: 0; font: var(--rubise-font-meta); border-color: var(--rubise-border); margin-left: 4px; }
    .loading-wrap { display: flex; justify-content: center; padding: 48px; }
    .empty-row { padding: var(--rubise-space-4); font: var(--rubise-font-body); color: var(--rubise-text-2); }
    .note { padding: var(--rubise-space-2) var(--rubise-space-4) var(--rubise-space-3); font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .intro-card { padding: var(--rubise-space-4); font: var(--rubise-font-body); color: var(--rubise-text-2); border-top: 1px solid var(--rubise-border); }
    .help-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--rubise-space-2); padding: var(--rubise-space-2) var(--rubise-space-4) var(--rubise-space-4); }
    .help-item { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3); background: var(--rubise-surface-2); }
    .help-label { font: var(--rubise-font-label); color: var(--rubise-text); }
    .help-copy { margin-top: 4px; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .bind-field { display: grid; gap: 4px; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    details.group-box { border-top: 1px solid var(--rubise-border); background: var(--rubise-surface-2); }
    details.group-box summary {
      list-style: none; cursor: pointer; padding: var(--rubise-space-3) var(--rubise-space-4);
      display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3);
      color: var(--rubise-text); font: var(--rubise-font-label);
    }
    details.group-box summary::-webkit-details-marker { display: none; }
    details.group-box summary:hover { background: var(--rubise-surface-hover); }
    .summary-meta { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .add-row { display: flex; gap: var(--rubise-space-2); justify-content: flex-end; padding: var(--rubise-space-2) var(--rubise-space-4) var(--rubise-space-4); flex-wrap: wrap; }

    /* ── Dialogs ──────────────────────────────────────────────── */
    .dialog-form { display: flex; flex-direction: column; gap: var(--rubise-space-3); padding: 0; min-width: min(320px, 100%); max-width: 560px; }
    ha-alert { margin: 4px 0; display: block; }
    .dialog-actions { display: flex; justify-content: flex-end; gap: var(--rubise-space-2); padding: var(--rubise-space-4) 0 0; border-top: 1px solid var(--rubise-border); margin-top: 4px; }
    .field-row { display: flex; align-items: center; justify-content: space-between; padding: 6px 0; gap: var(--rubise-space-3); }
    .field-label { font: var(--rubise-font-label); color: var(--rubise-text); }
    .field-desc { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; overflow-wrap: anywhere; }
    .radio-group { display: flex; gap: var(--rubise-space-3); flex-wrap: wrap; }
    .radio-label { display: flex; align-items: center; gap: 6px; font: var(--rubise-font-body); color: var(--rubise-text); cursor: pointer; }
    .radio-label input { accent-color: var(--rubise-accent); }
    .danger-btn { --mdc-theme-primary: var(--rubise-danger); }
    .targets-actions { display: flex; gap: 6px; align-items: center; flex-wrap: wrap; }

    /* ── Capability summary ───────────────────────────────────── */
    .cap-summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: var(--rubise-space-2); padding: var(--rubise-space-2) var(--rubise-space-4) var(--rubise-space-4); }
    .cap-summary-card { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3); background: var(--rubise-surface-2); }
    .cap-summary-value { font-size: 22px; font-weight: 700; color: var(--rubise-text); line-height: 1.1; font-variant-numeric: tabular-nums; }
    .cap-summary-label { margin-top: 4px; font: var(--rubise-font-eyebrow); letter-spacing: .05em; color: var(--rubise-text-2); text-transform: uppercase; }
    .cap-action-list, .cap-warning-list { display: flex; gap: 4px; flex-wrap: wrap; margin-top: 6px; }
    .cap-action-chip { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill); padding: 2px 8px; font: var(--rubise-font-meta); color: var(--rubise-text-2); background: var(--rubise-surface); }
    .cap-details { margin-top: 6px; font: var(--rubise-font-meta); color: var(--rubise-text-2); }

    /* ── Lifecycle center ─────────────────────────────────────── */
    .lifecycle-filters, .lifecycle-batch { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; align-items: center; padding: var(--rubise-space-3) var(--rubise-space-4); }
    .lifecycle-row { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center; padding: var(--rubise-space-3) var(--rubise-space-4); border-top: 1px solid var(--rubise-border); }
    .lifecycle-row[aria-busy="true"] { opacity: .65; }
    .lifecycle-row.lifecycle-restored { border-left: 3px solid var(--rubise-warning); padding-left: 13px; }
    .lifecycle-actions { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
    .lifecycle-restore-followup { margin: var(--rubise-space-2) var(--rubise-space-4); }
    .lifecycle-restore-followup rubise-button { margin-top: var(--rubise-space-2); }
    .lifecycle-dialog { box-sizing: border-box; width: min(680px, calc(100vw - 32px)); max-width: 100%; overflow-x: hidden; padding: 0; }
    .lifecycle-summary { display: grid; gap: var(--rubise-space-2); margin: var(--rubise-space-3) 0; }
    .lifecycle-summary > div { padding: 10px 12px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow-wrap: anywhere; background: var(--rubise-surface-2); }

    /* ── Notification devices ─────────────────────────────────── */
    .notification-hero { padding: var(--rubise-space-4); display: grid; gap: var(--rubise-space-3); }
    .notification-hero-head { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--rubise-space-4); flex-wrap: wrap; }
    .notification-hero h2 { margin: 0 0 4px; font: var(--rubise-font-card-title); font-size: 17px; color: var(--rubise-text); }
    .notification-summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: var(--rubise-space-2); }
    .notification-stat { padding: var(--rubise-space-3); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .notification-stat strong { display: block; font-size: 20px; font-weight: 700; color: var(--rubise-text); line-height: 1.1; margin-bottom: 3px; }
    .notification-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 360px), 1fr)); gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4); }
    .notification-grid .entity-row { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); align-items: flex-start; padding: var(--rubise-space-4); background: var(--rubise-surface); }
    .notification-grid .targets-actions { width: 100%; justify-content: flex-end; border-top: 1px solid var(--rubise-border); padding-top: 10px; }
    .registration-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 380px), 1fr)); gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4); }
    .registration-card { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-4); display: grid; gap: 10px; min-width: 0; background: var(--rubise-surface); }
    .registration-head { display: flex; align-items: flex-start; gap: 10px; min-width: 0; }
    .registration-head .entity-info { min-width: 0; }
    .registration-actions { display: flex; flex-wrap: wrap; align-items: center; align-content: flex-start; justify-content: flex-end; gap: 6px; border-top: 1px solid var(--rubise-border); padding-top: 10px; }
    .registration-select { display: flex; align-items: center; gap: var(--rubise-space-2); }
    .registration-meta { display: grid; gap: 3px; font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .registration-dialog { box-sizing: border-box; width: min(620px, calc(100vw - 32px)); max-width: 100%; padding: 0; }
    .setup-dialog { box-sizing: border-box; width: min(760px, calc(100vw - 32px)); max-width: 100%; overflow-x:hidden; }
    .setup-dialog .dialog-content { overflow-x:hidden; padding: 0 2px; }
    .setup-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--rubise-space-2); margin: var(--rubise-space-4) 0; }
    .setup-step { display: flex; align-items: center; gap: var(--rubise-space-2); min-width: 0; color: var(--rubise-text-2); font: var(--rubise-font-meta); font-weight: 600; }
    .setup-step::before {
      content: attr(data-step); display: grid; place-items: center; width: 26px; height: 26px; flex: 0 0 26px; border-radius: 50%;
      border: 1px solid var(--rubise-border-strong); background: var(--rubise-surface-2); font-size: 12px; font-weight: 700;
    }
    .setup-step.active { color: var(--rubise-accent-text); }
    .setup-step.active::before { color: var(--rubise-on-accent); background: var(--rubise-accent); border-color: transparent; }
    .setup-step.complete::before { content: "✓"; color: var(--rubise-on-accent); background: var(--rubise-success); border-color: transparent; }
    .setup-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-3); }
    .setup-section { grid-column: 1 / -1; padding: var(--rubise-space-3); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); }
    .setup-section h3 { margin: 0 0 10px; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .setup-field { min-width: 0; display: grid; gap: 5px; }
    .setup-field > span { font: var(--rubise-font-label); color: var(--rubise-text); }
    .setup-field > small { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .setup-field > span, .setup-field > small { min-width: 0; max-width: 100%; overflow-wrap: anywhere; word-break: break-word; }
    .setup-essentials-grid { display:grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr)); gap: var(--rubise-space-3); align-items: start; }
    .setup-registration-block { grid-column:1 / -1; min-width: 0; padding: var(--rubise-space-3); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface); overflow: hidden; }
    .setup-registration-control { min-width: 0; display: grid; gap: 7px; }
    .setup-registration-control > span, .setup-registration-control > small { min-width: 0; max-width: 100%; overflow-wrap: anywhere; word-break: break-word; }
    .setup-registration-control select { box-sizing: border-box; width: 100%; min-width: 0; text-overflow: ellipsis; }
    .setup-registration-help { display: block; max-width: 100%; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .setup-identity-field { min-width: 0; }
    .setup-toggle > * { min-width: 0; }
    .setup-toggle > ha-switch, .setup-toggle > rubise-button { flex: 0 0 auto; }
    .setup-toggle rubise-button { white-space: nowrap; }
    .setup-field select, .setup-field input {
      box-sizing: border-box; width: 100%; min-width: 0; min-height: 40px; padding: 8px 12px; color: var(--rubise-text);
      background: var(--rubise-surface-inset); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); font: inherit;
    }
    .setup-field select:focus, .setup-field input:focus { outline: none; border-color: var(--rubise-accent); box-shadow: var(--rubise-focus-ring); }
    .setup-toggle { display: flex; justify-content: space-between; align-items: center; gap: var(--rubise-space-3); }
    .setup-severity-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-2); }
    .setup-severity-row { display: grid; grid-template-columns: minmax(90px, 1fr) minmax(120px, 1fr); align-items: center; gap: 10px; }
    .setup-check-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-2); margin-top: var(--rubise-space-2); }
    .setup-check { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .setup-advanced { grid-column: 1 / -1; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow: hidden; }
    .setup-advanced > summary { cursor: pointer; padding: 13px; font: var(--rubise-font-label); color: var(--rubise-accent-text); background: var(--rubise-surface-2); }
    .setup-advanced-body { padding: var(--rubise-space-3); }
    .readiness-list { display: grid; gap: 7px; margin-top: var(--rubise-space-3); }
    .readiness-item { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--rubise-space-2); align-items: start; font: var(--rubise-font-body); color: var(--rubise-text); }
    .readiness-item ha-icon { --mdc-icon-size: 18px; }
    .readiness-item.pass ha-icon { color: var(--rubise-success-text); }
    .readiness-item.fail ha-icon { color: var(--rubise-warning-text); }
    .companion-summary { display: flex; flex-wrap: wrap; gap: 6px 12px; margin-top: 7px; }
    .companion-summary span { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    /* setup actions use rubise-dialog action slots */
    .notification-details { margin-top: var(--rubise-space-2); }
    .notification-details summary { cursor: pointer; color: var(--rubise-accent-text); font: var(--rubise-font-meta); font-weight: 600; }
    .notification-details-body { display: flex; gap: 6px; flex-wrap: wrap; padding-top: var(--rubise-space-2); }
    .add-target-menu { position: relative; }
    .add-target-menu summary {
      cursor: pointer; list-style: none; border: 1px solid var(--rubise-border-strong); color: var(--rubise-accent-text);
      border-radius: var(--rubise-radius-sm); padding: 8px 13px; font: var(--rubise-font-label); background: var(--rubise-surface); transition: var(--rubise-transition);
    }
    .add-target-menu summary:hover { background: var(--rubise-accent-tint); border-color: var(--rubise-accent); }
    .add-target-menu summary::-webkit-details-marker { display: none; }
    .add-target-options { display: flex; flex-wrap: wrap; gap: 6px; margin-top: var(--rubise-space-2); }
    .test-result { margin-top: var(--rubise-space-3); overflow-wrap: anywhere; }

    /* ── Responsive ───────────────────────────────────────────── */
    @media (max-width: 700px) {
      .lifecycle-row { grid-template-columns: auto minmax(0, 1fr); }
      .lifecycle-actions { grid-column: 1 / -1; justify-content: flex-start; }
      .setup-grid, .setup-essentials-grid { grid-template-columns:1fr; }
      .setup-registration-block { grid-column:1; padding: 10px; }
      .setup-severity-grid, .setup-check-grid { grid-template-columns: 1fr; }
      .notification-grid { grid-template-columns: 1fr; padding: var(--rubise-space-2); }
      /* The text gets the line beside the 28px icon; buttons go below it. */
      .entity-row > .entity-info { flex-basis: calc(100% - 28px - var(--rubise-space-3)); }
      .entity-row .entity-name { white-space: normal; overflow-wrap: anywhere; }
    }

  `);

  constructor() {
    super();
    this._entities        = null;
    this._entitySearch    = "";
    this._loading         = false;
    this._error           = null;
    this._bindDialog      = null;
    this._bindForm        = {};
    this._saving          = false;
    this._bindError       = null;
    this._section         = "mobile";
    this._customTgtDialog = false;
    this._customTgtForm   = { entity_id: "", friendly_name: "" };
    this._customTgtSaving = false;
    this._customEvtDialog = false;
    this._customEvtForm   = { event_type: "", label: "" };
    this._customError     = null;
    this._evtSrcDialog    = false;
    this._evtSrcForm      = {};
    this._evtSrcError     = null;
    this._evtSrcSaving    = false;
    this._mobileDiscovering = false;
    this._mobileSetupRevision = 0;
    this._manualNotifyDialog = false;
    this._manualNotifyForm = { target_type: "legacy_notify_service", service: "", entity_id: "", name: "", enabled: false, payload_profile: "title_message" };
    this._customNotifDialog = false;
    this._customNotifForm = {
      event_type: "",
      name: "",
      event_data: "{}",
      event_output_mode: "routed_target",
      payload_preset: "standard",
    };
    this._notifDeviceError = null;
    this._mobileDiscovered = false;
    this._capRegistry = null;
    this._capLoading = false;
    this._capError = null;
    this._capTestResult = null;
    this._removingNotificationDevices = new Set();
    this._notificationRemoveDialog = null;
    this._notificationRestoreDialog = null;
    this._notificationPurgeDialog = null;
    this._notificationLifecycleFeedback = null;
    this._notificationLifecycleError = null;
    this._notificationSetupDialog = null;
    this._notificationSetupStep = 1;
    this._notificationSetupForm = {};
    this._notificationSetupBusy = false;
    this._notificationSetupError = null;
    this._notificationTestDialog = null;
    this._notificationTestBusy = false;
    this._notificationTestResult = null;
    this._notificationReadinessBusy = false;
    this._notificationReadinessResult = null;
    this._notificationSetupVerified = false;
    this._companionDevices = [];
    this._mobileAppDevices = [];
    this._mobileAppDevicesLoading = false;
    this._mobileAppDevicesRequestId = 0;
    this._mobileAppDevicesPromise = null;
    this._mobileAppDevicesRefreshQueued = false;
    this._companionDevicesRequestId = 0;
    this._registrationSettings = null;
    this._registrationSettingsBusy = false;
    this._haCleanupBusy = false;
    this._haCleanupMessage = "";
    this._registrationHistoryPage = 0;
    this._registrationHistoryTotal = 0;
    this._registrationDialog = null;
    this._registrationBusy = new Set();
    this._registrationSelection = new Set();
    this._registrationFeedback = null;
    this._registrationError = null;
    this._entityCleanupBusy = new Set();
    this._entityCleanupFeedback = null;
    this._registerTargetBusy = new Set();
    this._lifecycleCatalog = null;
    this._lifecycleLoading = false;
    this._lifecycleError = null;
    this._lifecycleView = "active";
    this._lifecycleSelection = new Set();
    this._lifecycleBusy = new Set();
    this._lifecyclePreview = null;
    this._lifecycleNotice = null;
    this._lifecycleRestoreFollowup = null;
    this._lifecycleCatalogRequest = 0;
    this._lifecycleMutationGeneration = 0;
    this._entityLifecycleRefreshTimer = null;
    this._notificationRuntime = {};
    this._html5Candidates = [];
    this._html5RepairDialog = null;
    this._html5RepairBusy = false;
    this._html5RepairError = null;
    this._html5RepairMessage = null;
    this._html5ReplacementEntityId = "";
    this._helpOpen = false;
    this._helpTopic = "overview";
    this._helpReturnTarget = null;
    this._helpReturnScrollY = 0;
  }

  connectedCallback() {
    super.connectedCallback();
    this._hydrateMobileCatalogs();
    this._discover();
    this._loadCapabilities();
    this._loadLifecycleCatalog();
  }

  updated(changedProperties) {
    if (changedProperties.has("config")) {
      this._applyConfigMobileRegistrations();
      const previous = changedProperties.get("config");
      if (previous === undefined || previous?._sync?.revision !== this.config?._sync?.revision) {
        void this._loadMobileAppDevices();
      }
    }
    if (changedProperties.has("hass") && this.hass && !this._entities && !this._loading) {
      this._discover();
    }
    if (changedProperties.has("hass") && this.hass && !this._mobileDiscovered) {
      this._mobileDiscovered = true;
      this._hydrateMobileCatalogs();
    }
    if (changedProperties.has("hass") && this.hass && !this._capRegistry && !this._capLoading) {
      this._loadCapabilities();
    }
    if (changedProperties.has("hass") && this.hass && !this._lifecycleCatalog && !this._lifecycleLoading) {
      this._loadLifecycleCatalog();
    }
  }

  _applyConfigMobileRegistrations() {
    const rows = this.config?.mobile_app_devices;
    if (!Array.isArray(rows)) return;
    if (!rows.length && (this._mobileAppDevices || []).length) return;
    const byId = new Map((this._mobileAppDevices || []).map(row => [String(row?.mobile_device_id || ""), row]));
    rows.forEach(row => {
      const id = String(row?.mobile_device_id || "");
      if (id) byId.set(id, row);
    });
    this._mobileAppDevices = [...byId.values()].filter(row => row?.mobile_device_id);
  }

  async _discover() {
    if (!this.hass) return;
    if (this._loading) return;
    this._loading = true;
    this._error   = null;
    try {
      this._entities = await this.hass.callApi("GET", "home_alarm/discover_entities");
    } catch (e) {
      this._error = this._apiErrorMessage(e, (this.t || (key => key))("errors.actionFailed"));
    } finally {
      this._loading = false;
    }
  }

  async requestPanelRefresh() {
    await this._discover();
    await this._discoverMobileDevices();
    await this._loadCapabilities();
    await this._loadLifecycleCatalog();
  }

  _helpTopicForSection(section = this._section) {
    return ({
      inputs: "alarmSensors",
      outputs: "alarmActions",
      events: "eventSources",
      mobile: "notificationDevices",
      cameras: "overview",
      lifecycle: "overview",
    })[section] || "overview";
  }

  _openDevicesHelp(event) {
    this._helpReturnTarget = event?.currentTarget || null;
    this._helpReturnScrollY = window.scrollY;
    this._helpTopic = this._helpTopicForSection();
    this._helpOpen = true;
  }

  _closeDevicesHelp() {
    const target = this._helpReturnTarget;
    const scrollY = this._helpReturnScrollY;
    this._helpOpen = false;
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: "auto" });
      target?.focus?.();
    });
  }

  _handleDevicesHelpLocal(event) {
    const section = String(event?.detail?.tab || "");
    if (["inputs", "cameras", "outputs", "events", "mobile", "lifecycle"].includes(section)) {
      this._section = section;
      if (section === "mobile") this._hydrateMobileCatalogs();
    }
  }

  _dispatch(section, data, options = {}) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true, detail: { section, data, ...options },
    }));
  }

  async _loadLifecycleCatalog({ force = false } = {}) {
    if (!this.hass || (this._lifecycleLoading && !force)) return;
    if (!force && (this._lifecycleBusy.size || this._lifecyclePreview?.applying)) return;
    const requestId = ++this._lifecycleCatalogRequest;
    const mutationGeneration = this._lifecycleMutationGeneration;
    this._lifecycleLoading = true;
    this._lifecycleError = null;
    try {
      const catalog = await this.hass.callApi("GET", "home_alarm/lifecycle/catalog");
      if (requestId !== this._lifecycleCatalogRequest || mutationGeneration !== this._lifecycleMutationGeneration) return;
      this._lifecycleCatalog = catalog;
      const valid = new Set((this._lifecycleCatalog?.resources || []).map(row => row.resource_key));
      this._lifecycleSelection = new Set([...this._lifecycleSelection].filter(key => valid.has(key)));
    } catch (error) {
      if (requestId === this._lifecycleCatalogRequest) {
        this._lifecycleError = this._apiErrorMessage(error, (this.t || (key => key))("errors.actionFailed"));
      }
    } finally {
      if (requestId === this._lifecycleCatalogRequest) this._lifecycleLoading = false;
    }
  }

  _toggleLifecycleSelection(key, checked) {
    const next = new Set(this._lifecycleSelection);
    checked ? next.add(key) : next.delete(key);
    this._lifecycleSelection = next;
  }

  _lifecycleRows() {
    const rows = this._lifecycleCatalog?.resources || [];
    if (this._lifecycleView === "needs_attention") {
      return rows.filter(row => row.dependency_health === "needs_attention");
    }
    return rows.filter(row => row.lifecycle_state === this._lifecycleView);
  }

  async _callLifecycleApi(path, payload, timeoutMs = 20000) {
    let timer;
    try {
      return await Promise.race([
        this.hass.callApi("POST", path, payload),
        new Promise((_, reject) => {
          timer = window.setTimeout(() => reject(new Error("lifecycle_request_timeout")), timeoutMs);
        }),
      ]);
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  }

  async _previewLifecycle(action, rows) {
    if (!this.hass || !rows?.length) return;
    const operations = rows.map(row => ({
      resource_type: row.resource_type,
      resource_id: row.resource_id,
      action,
      expected_revision: row.revision,
    }));
    const keys = rows.map(row => row.resource_key);
    if (keys.some(key => this._lifecycleBusy.has(key)) || this._lifecyclePreview) return;
    this._lifecycleBusy = new Set([...this._lifecycleBusy, ...keys]);
    this._lifecycleError = null;
    this._lifecycleNotice = null;
    try {
      const preview = await this._callLifecycleApi("home_alarm/lifecycle/preview", { operations });
      this._lifecyclePreview = { action, rows, keys, preview, applying: false };
    } catch (error) {
      this._lifecycleError = this._lifecycleErrorMessage(error);
    } finally {
      this._lifecycleBusy = new Set([...this._lifecycleBusy].filter(key => !keys.includes(key)));
    }
  }

  _enableRestoredLifecycleResources() {
    const followup = this._lifecycleRestoreFollowup;
    if (!followup?.keys?.length) return;
    const keys = new Set(followup.keys);
    const rows = (this._lifecycleCatalog?.resources || []).filter(row =>
      keys.has(row.resource_key)
      && row.lifecycle_state === "active"
      && !row.enabled
      && (row.allowed_operations || []).includes("enable")
    );
    if (!rows.length) {
      this._lifecycleRestoreFollowup = null;
      return;
    }
    this._previewLifecycle("enable", rows);
  }

  async _applyLifecyclePreview() {
    const dialog = this._lifecyclePreview;
    if (!dialog?.preview?.preview_token || dialog.applying) return;
    this._lifecyclePreview = { ...dialog, applying: true };
    this._lifecycleBusy = new Set([...this._lifecycleBusy, ...dialog.keys]);
    try {
      const result = await this._callLifecycleApi("home_alarm/lifecycle/apply", {
        preview_token: dialog.preview.preview_token,
        confirmed: true,
      });
      this._lifecycleMutationGeneration += 1;
      this._lifecycleCatalogRequest += 1;
      this._lifecycleCatalog = result?.catalog || this._lifecycleCatalog;
      this._lifecycleSelection = new Set();
      this._lifecyclePreview = null;
      if (dialog.action === "restore") {
        this._lifecycleView = "active";
        this._lifecycleRestoreFollowup = { keys: [...dialog.keys] };
        this._lifecycleRestoreReview = { rows: dialog.rows, results: result?.results || [] };
        this._lifecycleNotice = null;
      } else {
        if (dialog.action === "enable" && this._lifecycleRestoreFollowup) {
          const enabledKeys = new Set(dialog.keys);
          const remaining = this._lifecycleRestoreFollowup.keys.filter(key => !enabledKeys.has(key));
          this._lifecycleRestoreFollowup = remaining.length ? { keys: remaining } : null;
        }
        this._lifecycleNotice = (this.t || (key => key))("common.saved");
      }
    } catch (error) {
      const code = this._apiErrorCode(error);
      const stale = new Set([
        "lifecycle_preview_stale", "lifecycle_preview_expired",
        "lifecycle_preview_invalid", "lifecycle_resource_revision_stale",
      ]).has(code);
      const uncertain = code === "lifecycle_request_timeout";
      this._lifecyclePreview = stale || uncertain ? null : { ...dialog, applying: false };
      this._lifecycleError = stale
        ? (this.t || (key => key))("common.conflict")
        : this._lifecycleErrorMessage(error);
      if (uncertain) {
        this._lifecycleError = "The lifecycle request did not return in time. Its result may already be saved; refresh the catalog before retrying.";
      }
      if (stale || uncertain) await this._loadLifecycleCatalog({ force: true });
    } finally {
      this._lifecycleBusy = new Set([...this._lifecycleBusy].filter(key => !dialog.keys.includes(key)));
    }
  }

  _hydrateMobileCatalogs({ force = false } = {}) {
    this._applyConfigMobileRegistrations();
    void this._loadMobileAppDevices({ force });
    void this._loadCompanionDevices();
  }

  async _discoverMobileDevices() {
    if (!this.hass) return;
    this._hydrateMobileCatalogs();
    if (this._mobileDiscovering) return;
    this._mobileDiscovering = true;
    this._mobileDiscovered = true;
    try {
      const res = await this._timeoutPromise(
        this.hass.callApi("POST", "home_alarm/discover_devices"),
        15000,
        "mobile_discover_timeout",
      );
      this._notificationRuntime = res?.targets || {};
      this._html5Candidates = Array.isArray(res?.html5_candidates) ? res.html5_candidates : [];
      if ((res?.added ?? 0) > 0 || (res?.changed ?? 0) > 0) {
        this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
      }
    } catch (_) {
      // Non-fatal. App registrations and manual notification targets still load.
    } finally {
      this._mobileDiscovering = false;
      this._hydrateMobileCatalogs({ force: true });
    }
  }

  openSection(section) {
    const requested = String(section || "").trim();
    const normalized = ({
      alarm_sensors: "inputs",
      alarm_actions: "outputs",
      event_sources: "events",
      notification_devices: "mobile",
      mobile: "mobile",
      inputs: "inputs",
      cameras: "cameras",
      outputs: "outputs",
      events: "events",
      lifecycle: "lifecycle",
    })[requested];
    if (!normalized) return;
    this._section = normalized;
    if (normalized === "mobile") this._hydrateMobileCatalogs();
    if (normalized === "lifecycle") void this._loadLifecycleCatalog();
  }

  _timeoutPromise(promise, timeoutMs, code) {
    let timer;
    return Promise.race([
      Promise.resolve(promise).finally(() => { if (timer) window.clearTimeout(timer); }),
      new Promise((_, reject) => {
        timer = window.setTimeout(() => {
          const error = new Error(code);
          error.code = code;
          reject(error);
        }, timeoutMs);
      }),
    ]);
  }

  async _fetchMobileRegistrationRows({ historyPage = 0 } = {}) {
    const rowsFrom = value => (Array.isArray(value) ? value.filter(row => row?.mobile_device_id) : []);
    const resultFrom = value => ({
      rows: rowsFrom(value?.mobile_devices),
      registrationSettings: value?.registration_settings || null,
      historyTotal: value?.registration_history
        ? Number(value.registration_history.total || 0)
        : null,
    });
    if (this.hass?.connection?.sendMessagePromise) {
      try {
        const result = await this._timeoutPromise(
          this.hass.connection.sendMessagePromise({
            type: "home_alarm/mobile/admin_device_catalog",
            history_cursor: String(Math.max(0, historyPage) * 12),
            history_limit: 12,
          }),
          8000,
          "mobile_app_devices_timeout",
        );
        if (Array.isArray(result?.mobile_devices)) return resultFrom(result);
      } catch (_) {
        // Fall through to HTTP. Older backends may not expose the websocket catalog.
      }
    }
    const paths = ["home_alarm/mobile_app_devices", "home_alarm/companion_devices"];
    let lastError = null;
    for (const path of paths) {
      try {
        const response = await this._timeoutPromise(
          this.hass.callApi("GET", path === "home_alarm/mobile_app_devices"
            ? `${path}?history_cursor=${Math.max(0, historyPage) * 12}&history_limit=12`
            : path),
          8000,
          "mobile_app_devices_timeout",
        );
        const rows = rowsFrom(response?.mobile_devices);
        if (rows.length || path === "home_alarm/mobile_app_devices") {
          return resultFrom(response);
        }
      } catch (error) {
        lastError = error;
      }
    }
    if (lastError) throw lastError;
    return { rows: [], registrationSettings: null, historyTotal: null };
  }

  async _loadMobileAppDevices({ force = false, historyPage = this._registrationHistoryPage } = {}) {
    this._applyConfigMobileRegistrations();
    if (!this.hass) {
      this._mobileAppDevicesLoading = false;
      return;
    }
    if (this._mobileAppDevicesPromise && !force) {
      this._mobileAppDevicesRefreshQueued = true;
      return this._mobileAppDevicesPromise;
    }
    const requestId = ++this._mobileAppDevicesRequestId;
    this._mobileAppDevicesLoading = !(this._mobileAppDevices || []).length;
    const run = (async () => {
      try {
        const result = await this._fetchMobileRegistrationRows({ historyPage });
        if (requestId !== this._mobileAppDevicesRequestId) return;
        const rows = result?.rows;
        if (result?.registrationSettings) this._registrationSettings = result.registrationSettings;
        if (result?.historyTotal != null) this._registrationHistoryTotal = result.historyTotal;
        if (Array.isArray(rows) && (rows.length || !(this._mobileAppDevices || []).length)) {
          this._mobileAppDevices = rows;
        }
        this._registrationError = null;
      } catch (error) {
        if (requestId !== this._mobileAppDevicesRequestId) return;
        this._applyConfigMobileRegistrations();
        if (!(this._mobileAppDevices || []).length) {
          this._registrationError = this._apiErrorMessage(
            error,
            (this.t || (key => key))("devices.notificationDevices.registrations.manageFailed"),
          );
        }
      } finally {
        if (requestId === this._mobileAppDevicesRequestId) {
          this._mobileAppDevicesLoading = false;
          this._mobileAppDevicesPromise = null;
          if (this._mobileAppDevicesRefreshQueued) {
            this._mobileAppDevicesRefreshQueued = false;
            void this._loadMobileAppDevices({ force: true });
          }
        }
      }
    })();
    this._mobileAppDevicesPromise = run;
    return run;
  }

  async _loadCompanionDevices() {
    this._applyConfigMobileRegistrations();
    if (!this.hass) return;
    const requestId = ++this._companionDevicesRequestId;
    try {
      const response = await this.hass.callApi("GET", "home_alarm/companion_devices");
      if (requestId !== this._companionDevicesRequestId) return;
      this._adoptMobileSetupRevision(response);
      this._companionDevices = Array.isArray(response?.devices) ? response.devices : [];
      const rows = Array.isArray(response?.mobile_devices) ? response.mobile_devices : [];
      if (rows.length) this._mobileAppDevices = rows;
      this._registrationError = null;
    } catch (error) {
      if (requestId !== this._companionDevicesRequestId) return;
      this._applyConfigMobileRegistrations();
      if (!(this._mobileAppDevices || []).length) {
        this._registrationError = this._apiErrorMessage(
          error,
          (this.t || (key => key))("devices.notificationDevices.registrations.manageFailed"),
        );
      }
    }
  }

  async _loadCapabilities() {
    if (!this.hass || this._capLoading) return;
    this._capLoading = true;
    this._capError = null;
    try {
      this._capRegistry = await this.hass.callApi("GET", "home_alarm/device_capabilities");
    } catch (err) {
      this._capError = this._apiErrorMessage(err, (this.t || (key => key))("errors.actionFailed"));
    } finally {
      this._capLoading = false;
    }
  }

  async _refreshCapabilities() {
    if (!this.hass) return;
    this._capLoading = true;
    this._capError = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/device_capabilities/refresh", {});
      this._capRegistry = result?.registry || result;
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (err) {
      this._capError = this._apiErrorMessage(err, (this.t || (key => key))("errors.actionFailed"));
    } finally {
      this._capLoading = false;
    }
  }

  _registryPayload() {
    return this._capRegistry || this.config?.device_capability_registry || {};
  }

  _capabilityActions(capability) {
    const actions = capability?.actions;
    if (Array.isArray(actions)) return actions.filter(action => action?.supported !== false);
    const map = capability?.capabilities;
    return map && typeof map === "object" ? Object.values(map).filter(action => action?.supported !== false) : [];
  }

  _capActionLabel(action) {
    const t = this.t || ((key) => key);
    return t(action?.label_key || `deviceCapabilities.capabilities.${action?.id || action?.service || "manualService"}`);
  }

  _capWarningLabel(id) {
    const t = this.t || ((key) => key);
    const key = `deviceCapabilities.warnings.${String(id || "").replace(/_([a-z])/g, (_, c) => c.toUpperCase())}`;
    const translated = t(key);
    return translated && translated !== key ? translated : String(id || "").replace(/_/g, " ");
  }

  _capStatusLabel(available) {
    const t = this.t || ((key) => key);
    return available ? t("deviceCapabilities.status.available") : t("deviceCapabilities.status.unavailable");
  }

  _emitReloadConfig() {
    this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
  }

  async _testCapabilityTarget(target, actionId = null, confirmed = false) {
    const t = this.t || ((key) => key);
    if (!target?.entity_id) return;
    this._capTestResult = { id: target.id || target.entity_id, pending: true };
    try {
      const result = await this.hass.callApi("POST", "home_alarm/device_capabilities/test", {
        target_id: target.id,
        entity_id: target.entity_id,
        action_id: actionId || target.preferred_action || "turn_on",
        confirm_risky: confirmed,
      });
      this._capRegistry = result?.registry || this._capRegistry;
      this._capTestResult = { id: target.id || target.entity_id, ok: Boolean(result?.ok), message: result?.test?.result || "" };
      this._emitReloadConfig();
    } catch (err) {
      const body = typeof err?.body === "string" ? (() => { try { return JSON.parse(err.body); } catch (_) { return {}; } })() : (err?.body || {});
      if ((body?.error || err?.error) === "confirmation_required" && !confirmed) {
        const warnings = (body?.warnings || []).map(id => this._capWarningLabel(id)).join(", ");
        const text = warnings ? `${t("deviceCapabilities.test.confirmRisky")} ${warnings}` : t("deviceCapabilities.test.confirmRisky");
        if (await rubiseConfirm(this, text)) {
          return this._testCapabilityTarget(target, actionId, true);
        }
      }
      this._capTestResult = { id: target.id || target.entity_id, ok: false, message: this._apiErrorMessage(err) };
    }
  }

  _patchNotificationDevice(device_id, patch, options = {}) {
    this._dispatch("notification_devices", {
      action: "patch",
      device_id,
      patch,
    }, options);
  }

  _companionForTarget(deviceId, dev = null) {
    if (!this._isCompanionSecurityTarget(deviceId, dev)) return null;
    const catalog = (this._companionDevices || []).find(row => row?.target_id === deviceId) || null;
    const stored = dev?.companion_security && typeof dev.companion_security === "object"
      ? dev.companion_security
      : null;
    if (!catalog && !stored) return null;
    // The notification-device snapshot is the durable source of truth for
    // assignment and policy. The independently loaded Companion catalog adds
    // readiness data, but must never make a saved assignment appear empty
    // while that request is pending or after a transient catalog failure.
    return {
      ...(catalog || {}),
      ...(stored || {}),
      target_id: deviceId,
      readiness: stored?.setup_readiness || catalog?.readiness || stored?.readiness || null,
    };
  }

  _companionSetupState(deviceId, dev) {
    const source = this._companionForTarget(deviceId, dev) || {};
    const users = Array.isArray(this.config?.users) ? this.config.users : Object.values(this.config?.users || {});
    const assignedUser = users.find(user => String(user?.id || "") === String(source.assigned_user_id || ""));
    const companion = {
      ...source,
      assigned_user_name: source.assigned_user_name || assignedUser?.name || "",
    };
    const profile = companion.usage_profile || "notification_only";
    const assigned = Boolean(companion.assigned_user_id);
    const deliveryReady = dev?.enabled === true && dev?.available === true;
    const isRubiseApp = this._isRubiseAppTarget(deviceId, dev);
    const linkedNative = (this._mobileAppDevices || []).find(row => row?.mobile_device_id === companion.rubise_mobile_device_id);
    const pendingNative = (this._mobileAppDevices || []).some(row => row?.status === "pending" && !row?.native_target_id);
    const nativeAuthorityReady = isRubiseApp
      ? (linkedNative ? linkedNative.status === "active" : !pendingNative)
      : true;
    const configured = nativeAuthorityReady && (profile === "notification_only"
      ? dev?.enabled === true
      : profile === "shared_alarm_interface"
        ? dev?.enabled === true && assigned
        : dev?.enabled === true && assigned && companion.secure_action_enabled === true);
    const ready = profile === "personal"
      ? companion.readiness?.ready === true
      : configured && deliveryReady;
    return {
      companion,
      profile,
      configured,
      ready,
      status: !configured ? "setupRequired" : ready ? "ready" : "needsAttention",
    };
  }

  _readinessCheckRows(readiness = this._notificationReadinessResult) {
    const checks = readiness?.checks;
    if (!checks || typeof checks !== "object") return [];
    return [
      "target_active",
      "target_enabled",
      "target_available",
      "user_assigned",
      "user_access",
      "personal_profile",
      "secure_action_enabled",
      "capability_supported",
      "restore_reconciled",
    ].filter(key => Object.hasOwn(checks, key)).map(key => ({
      key,
      passed: checks[key] === true,
    }));
  }

  _notificationSetupIsValid(form, isRubiseApp) {
    const isCompanionSecurity = isRubiseApp
      || this._isCompanionSecurityTarget(this._notificationSetupDialog?.deviceId, this._notificationSetupDialog?.dev)
      || Boolean(this._notificationSetupDialog?.companion);
    if (!isCompanionSecurity) return true;
    const profile = form.usage_profile || "notification_only";
    const pendingRegistrations = this._notificationSetupDialog?.availableNativeDevices || [];
    if (isRubiseApp && pendingRegistrations.some(row => row?.status === "pending" && !row?.native_target_id) && !form.mobile_device_id) {
      this._notificationSetupError = (this.t || (key => key))("devices.notificationDevices.setup.appRegistrationRequired");
      return false;
    }
    const requiresUser = isRubiseApp ? profile === "personal" : (profile !== "notification_only" || form.mobile_device_id);
    if (requiresUser && !String(form.assigned_user_id || "").trim()) {
      this._notificationSetupError = (this.t || (key => key))("devices.notificationDevices.setup.userRequired");
      return false;
    }
    return true;
  }

  _openNotificationSetup(deviceId, dev, returnTarget = null, registration = null) {
    const settings = dev?.settings || {};
    const escalation = dev?.escalation || {};
    const rubiseSetupRequested = this._isRubiseAppTarget(deviceId, dev)
      || Boolean(String(registration?.mobile_device_id || "").trim());
    const companion = this._companionForTarget(deviceId, dev)
      || (rubiseSetupRequested
        ? { rubise_mobile_device_id: registration?.mobile_device_id || "" }
        : this._isOfficialCompanionTarget(deviceId, dev) ? {} : null);
    const assignedUserId = String(companion?.assigned_user_id || "").trim();
    const storedProfile = String(companion?.usage_profile || "").trim();
    const usageProfile = ["personal", "shared_alarm_interface", "notification_only"].includes(storedProfile)
      ? ((assignedUserId || storedProfile !== "notification_only") ? storedProfile : "personal")
      : "personal";
    const availableNativeDevices = rubiseSetupRequested ? (this._mobileAppDevices || []).filter(row => (
      row?.status !== "revoked"
      && (
        row?.mobile_device_id === companion?.rubise_mobile_device_id
        || row?.native_target_id === deviceId
        || (Array.isArray(row?.eligible_target_ids) && row.eligible_target_ids.includes(deviceId))
      )
    )) : [];
    const unlinkedNativeDevices = availableNativeDevices.filter(row => !row?.native_target_id);
    const defaultMobileDeviceId = companion?.rubise_mobile_device_id
      || (unlinkedNativeDevices.length === 1 ? unlinkedNativeDevices[0].mobile_device_id : "");
    const hasStoredAssignment = Boolean(assignedUserId);
    const defaultSecurityPolicy = usageProfile === "personal"
      ? "secure_device"
      : usageProfile === "shared_alarm_interface" ? "rubise_pin" : "inherit";
    this._notificationSetupDialog = {
      deviceId, dev, companion, availableNativeDevices, returnTarget,
      rubiseSetupRequested,
      baseState: {
        notification: {
          enabled: dev?.enabled === true,
          settings: JSON.parse(JSON.stringify(settings)),
          escalation: JSON.parse(JSON.stringify(escalation)),
        },
        security: {
          assigned_user_id: assignedUserId,
          usage_profile: usageProfile,
          secure_action_enabled: usageProfile === "personal" && companion?.secure_action_enabled === true,
          default_policy: String(companion?.default_policy || (usageProfile === "personal" ? "secure_device" : usageProfile === "shared_alarm_interface" ? "rubise_pin" : "inherit")),
          pin_fallback: companion?.pin_fallback === true,
          action_overrides: JSON.parse(JSON.stringify(companion?.action_overrides || {})),
        },
      },
    };
    this._notificationSetupStep = 1;
    this._notificationSetupForm = {
      enabled: dev?.delivery_preference_configured === false
        ? true
        : dev?.enabled !== false,
      language: settings.language || dev?.language || this.language || "en",
      notification_mode: settings.notification_mode || "sound",
      severity_modes: effectiveSeverityModes(settings),
      receipt_tracking: settings.receipt_tracking || "automatic",
      allow_volume_override: settings.allow_volume_override === true,
      override_profile: settings.override_profile || "critical",
      override_severities: effectiveOverrideSeverities(settings),
      platform_override: settings.platform_override || "auto",
      escalation_enabled: escalation.enabled === true,
      escalation_interval: Number(escalation.interval_seconds || 30),
      escalation_repeats: Number(escalation.max_repeats || 0),
      escalation_mode: escalation.mode_override || "",
      assigned_user_id: assignedUserId,
      mobile_device_id: defaultMobileDeviceId,
      usage_profile: usageProfile,
      secure_action_enabled: usageProfile === "personal"
        && (hasStoredAssignment ? companion?.secure_action_enabled === true : true),
      default_policy: String(companion?.default_policy || defaultSecurityPolicy),
      pin_fallback: companion?.pin_fallback === true,
      action_overrides: JSON.parse(JSON.stringify(companion?.action_overrides || {})),
    };
    this._notificationSetupVerified = false;
    this._notificationSetupError = null;
    this._notificationReadinessResult = companion?.readiness || null;
  }

  _patchNotificationSetup(patch) {
    this._notificationSetupForm = { ...(this._notificationSetupForm || {}), ...patch };
    const readinessFields = new Set([
      "enabled",
      "assigned_user_id",
      "mobile_device_id",
      "usage_profile",
      "secure_action_enabled",
      "default_policy",
      "pin_fallback",
      "action_overrides",
    ]);
    if (Object.keys(patch || {}).some(key => readinessFields.has(key))) {
      // Readiness describes persisted authority. Do not keep presenting an old
      // failure (for example, "Delivery enabled") after the matching draft
      // value has changed but has not been committed yet.
      this._notificationReadinessResult = null;
      this._notificationSetupVerified = false;
    }
  }

  _adoptMobileSetupRevision(payload) {
    const revision = Number(payload?.sync?.revision || payload?._sync?.revision || 0);
    if (!Number.isSafeInteger(revision) || revision <= 0) return 0;
    this._mobileSetupRevision = revision;
    return revision;
  }

  _mobileSetupBaseRevision() {
    const tracked = Number(this._mobileSetupRevision || 0);
    const rendered = Number(this.config?._sync?.revision || 0);
    return Math.max(
      Number.isSafeInteger(tracked) ? tracked : 0,
      Number.isSafeInteger(rendered) ? rendered : 0,
    );
  }

  _closeNotificationSetup() {
    if (this._notificationSetupBusy) return;
    const returnTarget = this._notificationSetupDialog?.returnTarget;
    this._notificationSetupDialog = null;
    this._notificationSetupStep = 1;
    this._notificationSetupError = null;
    if (returnTarget?.focus) requestAnimationFrame(() => returnTarget.focus());
  }

  _reconcileNotificationSetupConfig() {
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (snapshot, error = null) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        error ? reject(error) : resolve(snapshot);
      };
      const timer = window.setTimeout(() => finish(null, new Error("config_reconciliation_timeout")), 15000);
      this.dispatchEvent(new CustomEvent("reload-config", {
        bubbles: true,
        composed: true,
        detail: {
          reason: "companion_setup_commit",
          domains: ["notifications", "mobile_app", "users"],
          allowDirty: true,
          onComplete: (snapshot, error) => finish(snapshot, error || (!snapshot ? new Error("config_reconciliation_failed") : null)),
        },
      }));
    });
  }

  _notificationSecurityPayload(form = {}) {
    const profile = String(form.usage_profile || "personal");
    const personal = profile === "personal";
    return {
      assigned_user_id: String(form.assigned_user_id || ""),
      usage_profile: profile,
      secure_action_enabled: personal && form.secure_action_enabled === true,
      default_policy: String(
        form.default_policy
        || (personal ? "secure_device" : profile === "shared_alarm_interface" ? "rubise_pin" : "inherit"),
      ),
      pin_fallback: personal && form.pin_fallback === true,
      action_overrides: personal
        ? JSON.parse(JSON.stringify(form.action_overrides || {}))
        : {},
    };
  }

  async _saveNotificationSetup() {
    const dialog = this._notificationSetupDialog;
    const form = this._notificationSetupForm || {};
    if (!dialog || this._notificationSetupBusy) return;
    const isRubiseApp = this._isRubiseAppTarget(dialog.deviceId, dialog.dev) || dialog.rubiseSetupRequested === true;
    const isCompanionSecurity = isRubiseApp
      || this._isOfficialCompanionTarget(dialog.deviceId, dialog.dev)
      || Boolean(dialog.companion);
    this._notificationSetupError = null;
    this._notificationSetupVerified = false;
    if (!this._notificationSetupIsValid(form, isRubiseApp)) return;

    this._notificationSetupBusy = true;
    let completedStage = "validation";
    try {
      const companion = dialog.companion || {};
      const securityChanged = (
        isCompanionSecurity && (
          (isRubiseApp && String(form.mobile_device_id || "") !== String(companion.rubise_mobile_device_id || ""))
          || String(form.assigned_user_id || "") !== String(companion.assigned_user_id || "")
          || (form.assigned_user_id && String(form.usage_profile || "personal") !== String(companion.usage_profile || "personal"))
          || (form.assigned_user_id && Boolean(form.secure_action_enabled) !== Boolean(companion.secure_action_enabled))
          || (form.assigned_user_id && String(form.default_policy || "inherit") !== String(companion.default_policy || "inherit"))
          || (form.assigned_user_id && Boolean(form.pin_fallback) !== Boolean(companion.pin_fallback))
          || (form.assigned_user_id && JSON.stringify(form.action_overrides || {}) !== JSON.stringify(companion.action_overrides || {}))
        )
      );
      const securityPayload = {
        action: form.assigned_user_id ? "configure" : "unassign",
        target_id: dialog.deviceId,
        confirmed: true,
        mobile_device_id: form.mobile_device_id || undefined,
      };
      if (form.assigned_user_id) {
        Object.assign(securityPayload, this._notificationSecurityPayload(form));
      }
      const notificationPayload = {
        enabled: form.enabled === true,
        settings: {
          language: form.language || "en",
          notification_mode: form.notification_mode || "sound",
          severity_modes: { ...(form.severity_modes || {}) },
          receipt_tracking: form.receipt_tracking || "automatic",
          allow_volume_override: form.allow_volume_override === true,
          override_profile: form.override_profile || "critical",
          override_severities: { ...(form.override_severities || {}) },
          platform_override: form.platform_override || "auto",
        },
        escalation: {
          enabled: form.escalation_enabled === true,
          interval_seconds: Math.max(10, Math.min(3600, Number(form.escalation_interval) || 30)),
          max_repeats: Math.max(0, Math.min(100, Number(form.escalation_repeats) || 0)),
          mode_override: form.escalation_mode || null,
        },
      };
      const savedDevice = {
        ...dialog.dev,
        ...notificationPayload,
      };

      if (isRubiseApp && form.mobile_device_id) {
        const roleRequest = dialog.availableNativeDevices?.find(
          row => row.mobile_device_id === form.mobile_device_id,
        )?.role_request;
        const setupPayload = () => ({
          target_id: dialog.deviceId,
          mobile_device_id: form.mobile_device_id,
          base_revision: this._mobileSetupBaseRevision(),
          confirmed: true,
          base_state: dialog.baseState,
          notification: notificationPayload,
          security: this._notificationSecurityPayload(form),
          role_request_id: roleRequest?.status === "pending_approval"
            && roleRequest.requested_role === form.usage_profile ? roleRequest.request_id : undefined,
        });
        let response;
        try {
          response = await this.hass.callApi("POST", "home_alarm/companion_devices/setup", setupPayload());
        } catch (error) {
          if (this._apiErrorCode(error) !== "stale_config_revision") throw error;
          const staleBody = this._apiErrorBody(error);
          const conflicts = Array.isArray(staleBody?.conflicting_fields)
            ? staleBody.conflicting_fields.filter(value => typeof value === "string").slice(0, 20)
            : [];
          if (conflicts.length) {
            this._adoptMobileSetupRevision(staleBody);
            if (staleBody?.current_state && typeof staleBody.current_state === "object") {
              this._notificationSetupDialog = {
                ...dialog,
                baseState: JSON.parse(JSON.stringify(staleBody.current_state)),
              };
            }
            this._notificationSetupError = (this.t || (key => key))(
              "devices.notificationDevices.setup.staleConflict",
              { fields: conflicts.join(", ") },
            );
            return;
          }
          // The 409 response is the narrowest authoritative source for this
          // retry. A broad panel reconciliation may intentionally decline to
          // apply while local edits are dirty, which previously caused the
          // exact same stale revision to be submitted twice. Reconcile only as
          // a compatibility fallback for older integrations without `sync`.
          if (!this._adoptMobileSetupRevision(staleBody)) {
            try {
              const snapshot = await this._reconcileNotificationSetupConfig();
              this._adoptMobileSetupRevision(snapshot || this.config);
            } catch (_) {
              this._adoptMobileSetupRevision(this.config);
            }
          }
          response = await this.hass.callApi("POST", "home_alarm/companion_devices/setup", setupPayload());
        }
        this._adoptMobileSetupRevision(response);
        completedStage = response?.stage || "commit";
        const registration = response?.registration;
        const savedCompanion = (response?.devices || []).find(row => (
          row?.target_id === dialog.deviceId
          || row?.rubise_mobile_device_id === form.mobile_device_id
        ));
        const registrationVerified = (
          registration?.mobile_device_id === form.mobile_device_id
          && registration?.status === "active"
          && String(registration?.assigned_user_id || "") === String(form.assigned_user_id || "")
          && registration?.native_target_id === dialog.deviceId
          && (
            !savedCompanion
            || (
              savedCompanion.rubise_mobile_device_id === form.mobile_device_id
              && savedCompanion.assigned_user_id === form.assigned_user_id
            )
          )
        );
        if (!registrationVerified) {
          const error = new Error("companion_setup_verification_failed");
          error.body = { code: "companion_setup_verification_failed", stage: "verification" };
          throw error;
        }
        this._companionDevices = Array.isArray(response.devices) ? response.devices : this._companionDevices;
        this._mobileAppDevices = Array.isArray(response.mobile_devices) ? response.mobile_devices : this._mobileAppDevices;
        this._notificationReadinessResult = response.readiness || savedCompanion?.readiness || null;
        this._notificationSetupDialog = { ...dialog, dev: savedDevice, companion: savedCompanion };
        // The endpoint response is authoritative. Reconciliation is only a
        // background cache refresh and must not keep a committed workflow
        // stuck in "Saving and verifying".
        void this._reconcileNotificationSetupConfig().catch(() => {});
        completedStage = "verified";
      } else {
        await new Promise((resolve, reject) => {
          this._dispatch("notifications", { devices: { [dialog.deviceId]: notificationPayload } }, {
            immediate: true,
            flushNow: true,
            onSuccess: resolve,
            onError: reject,
            onDiscard: error => reject(error || new Error("discarded")),
          });
        });
        completedStage = "notification";
        this._notificationSetupDialog = { ...dialog, dev: savedDevice };
        if (securityChanged) {
          const response = await this.hass.callApi("POST", "home_alarm/companion_devices/security", securityPayload);
          completedStage = "security";
          this._companionDevices = Array.isArray(response?.devices) ? response.devices : this._companionDevices;
          this._mobileAppDevices = Array.isArray(response?.mobile_devices) ? response.mobile_devices : this._mobileAppDevices;
          const savedCompanion = (this._companionDevices || []).find(row => row?.target_id === dialog.deviceId);
          if (savedCompanion) {
            this._notificationSetupDialog = { ...this._notificationSetupDialog, companion: savedCompanion };
            this._notificationReadinessResult = savedCompanion.readiness || this._notificationReadinessResult;
          }
          void this._reconcileNotificationSetupConfig().catch(() => {});
        }
      }

      if (isCompanionSecurity) {
        const readiness = this._notificationReadinessResult
          || await this._checkNotificationReadiness({ reportError: false });
        if (!readiness) {
          this._notificationSetupError = (this.t || (key => key))("devices.notificationDevices.setup.savedVerificationFailed");
          return;
        }
      }
      this._notificationSetupVerified = true;
      this._notificationLifecycleFeedback = { action: "configured" };
    } catch (error) {
      const code = this._apiErrorCode(error);
      if (code === "stale_config_revision") {
        try {
          await this._reconcileNotificationSetupConfig();
        } catch (_) {
          // The original revision conflict remains the actionable error.
        }
      }
      await this._loadCompanionDevices();
      const refreshed = this._companionForTarget(dialog.deviceId, dialog.dev);
      if (this._notificationSetupDialog && refreshed) {
        this._notificationSetupDialog = { ...this._notificationSetupDialog, companion: refreshed };
      }
      const stage = String(this._apiErrorBody(error)?.stage || completedStage || "save");
      const message = this._apiErrorMessage(error, (this.t || (key => key))("devices.notificationDevices.setup.saveFailed"));
      this._notificationSetupError = code === "stale_config_revision"
        ? (this.t || (key => key))("common.conflict")
        : `${stage}: ${code && code !== message ? `${code} — ${message}` : message}`;
    } finally {
      this._notificationSetupBusy = false;
    }
  }
  _openNotificationTest(deviceId, dev) {
    this._notificationTestDialog = { deviceId, dev, severity: "info", testKind: "plain" };
    this._notificationTestResult = null;
  }

  async _runNotificationTest() {
    const dialog = this._notificationTestDialog;
    if (!dialog || this._notificationTestBusy) return;
    this._notificationTestBusy = true;
    this._notificationTestResult = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/notifications/test_device", {
        device_id: dialog.deviceId,
        severity: dialog.severity || "info",
        test_kind: dialog.testKind || "plain",
      });
      const t = this.t || (key => key);
      const confirmed = result?.device_confirmed === true || result?.browser_confirmed === true;
      const receiptExpected = result?.receipt_supported === true;
      this._notificationTestResult = {
        ok: confirmed || (!receiptExpected && result?.transport_accepted !== false),
        warning: receiptExpected && !confirmed,
        message: confirmed
          ? t("devices.notificationDevices.setup.testConfirmed")
          : receiptExpected
            ? t("devices.notificationDevices.setup.testUnconfirmed")
            : t("devices.notificationDevices.setup.testAccepted"),
        result,
      };
    } catch (error) {
      const body = this._apiErrorBody(error);
      this._notificationTestResult = {
        ok: false,
        turnedOff: String(body?.error || body?.code || "") === "notifications_disabled",
        message: this._notificationTestFailureMessage(error),
      };
    } finally {
      this._notificationTestBusy = false;
    }
  }

  _turnOnNotifications() {
    this._dispatch("notifications", { enabled: true }, {
      flushNow: true,
      onSuccess: () => { this._notificationTestResult = null; },
    });
  }

  _notificationTestFailureMessage(error) {
    const body = this._apiErrorBody(error);
    const code = String(body?.primary_failure_code || body?.error || body?.code || "");
    const t = this.t || (key => key);
    const translated = key => {
      const value = t(key);
      return value && value !== key ? value : "";
    };
    if (code === "device_disabled") {
      return translated("devices.notificationDevices.readinessChecks.target_enabled.help")
        || "Enable Receive RUBISE alerts on this device, then save and test again.";
    }
    if (
      code.startsWith("rubise_native_device_")
      || code === "rubise_native_registration_unlinked"
    ) {
      return translated("devices.notificationDevices.registrations.noTarget")
        || "Complete this app registration before testing notifications.";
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
      return translated("devices.notificationDevices.readinessChecks.target_available.help")
        || "Open RUBISE on the device and repair its Home Assistant notification registration.";
    }
    if (code === "notification_transport_outcome_unknown") {
      return translated("devices.notificationDevices.setup.testUnconfirmed")
        || "The send result was not confirmed. Check the device and try again.";
    }
    return this._apiErrorMessage(
      error,
      translated("setupWizard.errors.testFailed") || "Test failed",
    );
  }

  async _checkNotificationReadiness({ reportError = true } = {}) {
    const dialog = this._notificationSetupDialog;
    const targetId = dialog?.deviceId || dialog?.companion?.target_id;
    if (!targetId || this._notificationReadinessBusy) return null;
    this._notificationReadinessBusy = true;
    if (reportError) this._notificationSetupError = null;
    try {
      const response = await this._timeoutPromise(
        this.hass.callApi("POST", "home_alarm/companion_devices", { target_id: targetId }),
        8000,
        "companion_readiness_timeout",
      );
      this._notificationReadinessResult = response?.readiness || null;
      this._companionDevices = (this._companionDevices || []).map(row => row.target_id === targetId
        ? { ...row, readiness: response?.readiness || row.readiness }
        : row);
      if (this._notificationSetupDialog) {
        this._notificationSetupDialog = {
          ...this._notificationSetupDialog,
          companion: {
            ...(this._notificationSetupDialog.companion || {}),
            target_id: targetId,
            readiness: response?.readiness || null,
          },
        };
      }
      return response?.readiness || null;
    } catch (error) {
      if (reportError) {
        this._notificationSetupError = this._apiErrorMessage(error, (this.t || (key => key))("errors.actionFailed"));
      }
      return null;
    } finally {
      this._notificationReadinessBusy = false;
    }
  }

  async _loadNotificationLifecyclePreview(action, deviceId, dev, property) {
    if (!this.hass || this._removingNotificationDevices.has(deviceId)) return;
    this._notificationLifecycleError = null;
    this[property] = { action, deviceId, dev, loading: true, preview: null };
    try {
      const result = await this.hass.callApi("POST", "home_alarm/notifications/device_lifecycle/preview", {
        action,
        device_id: deviceId,
      });
      if (this[property]?.deviceId === deviceId) {
        this[property] = { ...this[property], loading: false, preview: result?.preview || null };
      }
    } catch (error) {
      if (this[property]?.deviceId === deviceId) {
        this[property] = { ...this[property], loading: false, previewError: this._apiErrorMessage(error, (this.t || (key => key))("errors.actionFailed")) };
      }
    }
  }

  disconnectedCallback() {
    if (this._entityLifecycleRefreshTimer) {
      clearTimeout(this._entityLifecycleRefreshTimer);
      this._entityLifecycleRefreshTimer = null;
    }
    super.disconnectedCallback();
  }

  _removeNotificationDevice(deviceId, dev) {
    return this._loadNotificationLifecyclePreview("exclude", deviceId, dev, "_notificationRemoveDialog");
  }

  _restoreNotificationDevice(deviceId, dev) {
    return this._loadNotificationLifecyclePreview("restore", deviceId, dev, "_notificationRestoreDialog");
  }

  _purgeNotificationDevice(deviceId, dev) {
    return this._loadNotificationLifecyclePreview("purge", deviceId, dev, "_notificationPurgeDialog");
  }

  _closeNotificationRemoveDialog() {
    if (this._notificationRemoveDialog?.busy) return;
    this._notificationRemoveDialog = null;
  }

  _closeNotificationRestoreDialog() {
    if (this._notificationRestoreDialog?.busy) return;
    this._notificationRestoreDialog = null;
  }

  _closeNotificationPurgeDialog() {
    if (this._notificationPurgeDialog?.busy) return;
    this._notificationPurgeDialog = null;
  }

  _finishNotificationLifecycle(property, deviceId, response, action) {
    const next = new Set(this._removingNotificationDevices);
    next.delete(deviceId);
    this._removingNotificationDevices = next;
    this[property] = null;
    this._notificationLifecycleFeedback = {
      action,
      count: Object.values(response?.detached_references || {}).reduce((sum, value) => sum + (Number(value) || 0), 0),
      restored: response?.restored_bindings?.length || 0,
      conflicts: response?.conflicts?.length || 0,
      manual: response?.manual_dependencies?.length || 0,
      deviceId,
      restoredOff: action === "restored" && response?.enabled !== true,
    };
    this._notificationLifecycleError = null;
  }

  _turnOnRestoredNotificationDevice(deviceId) {
    const feedback = this._notificationLifecycleFeedback;
    if (!feedback?.restoredOff || feedback.deviceId !== deviceId
      || this._removingNotificationDevices.has(deviceId)) return;
    this._removingNotificationDevices = new Set([...this._removingNotificationDevices, deviceId]);
    this._notificationLifecycleError = null;
    const finish = () => {
      if (this._removingNotificationDevices.has(deviceId)) {
        const next = new Set(this._removingNotificationDevices);
        next.delete(deviceId);
        this._removingNotificationDevices = next;
      }
      return this._notificationLifecycleFeedback === feedback;
    };
    submitDialogMutation({
      reopen: (_, error) => {
        if (finish()) {
          this._notificationLifecycleError = this._apiErrorMessage(error, (this.t || (k => k))("devices.errors.lifecycleFailed"));
        }
      },
      dispatch: ({ onError }) => this._patchNotificationDevice(deviceId, { enabled: true }, {
        immediate: true,
        flushNow: true,
        onError,
        onDiscard: finish,
        onSuccess: () => {
          if (finish()) {
            this._notificationLifecycleFeedback = { ...feedback, restoredOff: false };
            this._notificationLifecycleError = null;
          }
        },
      }),
    });
  }

  _failNotificationLifecycle(property, dialog, deviceId, error, fallback) {
    const next = new Set(this._removingNotificationDevices);
    next.delete(deviceId);
    this._removingNotificationDevices = next;
    this[property] = { ...dialog, busy: false };
    if (error || fallback) {
      this._notificationLifecycleError = this._apiErrorMessage(error, fallback);
    }
  }

  _confirmNotificationLifecycle(property, action, successAction) {
    const dialog = this[property];
    if (!dialog?.preview || dialog.loading || dialog.previewError || this._removingNotificationDevices.has(dialog.deviceId)) return;
    const deviceId = dialog.deviceId;
    this._removingNotificationDevices = new Set([...this._removingNotificationDevices, deviceId]);
    this[property] = { ...dialog, busy: true };
    this._notificationLifecycleError = null;
    this._dispatch("notification_devices", { action, device_id: deviceId }, {
      immediate: true,
      flushNow: true,
      onSuccess: result => this._finishNotificationLifecycle(property, deviceId, result?.response || result || {}, successAction),
      onError: error => this._failNotificationLifecycle(property, dialog, deviceId, error, (this.t || (k => k))("devices.errors.lifecycleFailed")),
      onDiscard: () => this._failNotificationLifecycle(property, dialog, deviceId, null, ""),
    });
  }

  _confirmNotificationDeviceRemoval() {
    this._confirmNotificationLifecycle("_notificationRemoveDialog", "exclude", "excluded");
  }

  _confirmNotificationDeviceRestore() {
    this._confirmNotificationLifecycle("_notificationRestoreDialog", "restore", "restored");
  }

  _confirmNotificationDevicePurge() {
    this._confirmNotificationLifecycle("_notificationPurgeDialog", "purge", "purged");
  }

  _renderNotificationLifecyclePreview(dialog) {
    const t = this.t || (key => key);
    if (dialog.loading) return html`<div class="loading-wrap"><ha-circular-progress active></ha-circular-progress></div>`;
    if (dialog.previewError) return html`<ha-alert alert-type="error">${dialog.previewError}</ha-alert>`;
    const preview = dialog.preview || {};
    const recoverable = preview.recoverable_bindings || preview.restored_bindings || preview.discarded_recovery?.bindings || [];
    const manual = preview.manual_dependencies || preview.discarded_recovery?.manual_dependencies || [];
    const affected = preview.affected_sensor_alert_rule_ids || preview.discarded_recovery?.affected_sensor_alert_rule_ids || [];
    const conflicts = preview.conflicts || [];
    return html`
      <div class="intro-card">
        <strong>${t("devices.notificationDevices.lifecycle.preview.automatic")}</strong>
        <div class="field-desc">${t("devices.notificationDevices.lifecycle.preview.routeCount", { count: recoverable.length })}</div>
      </div>
      ${affected.length ? html`<ha-alert alert-type="warning">${t("devices.notificationDevices.lifecycle.preview.sensorAlerts", { count: affected.length })}</ha-alert>` : ""}
      ${manual.length ? html`<ha-alert alert-type="warning"><strong>${t("devices.notificationDevices.lifecycle.preview.manual")}</strong><br>${manual.map(item => `${item.kind}: ${item.owner_id}`).join(", ")}</ha-alert>` : ""}
      ${conflicts.length ? html`<ha-alert alert-type="error">${t("devices.notificationDevices.lifecycle.preview.conflicts", { count: conflicts.length })}</ha-alert>` : ""}
    `;
  }
  _renderNotificationPurgeDialog() {
    const dialog = this._notificationPurgeDialog;
    if (!dialog) return "";
    const t = this.t || (key => key);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" @closed=${this._closeNotificationPurgeDialog}>
        <h2 slot="heading" id="notification-purge-title">${t("devices.notificationDevices.lifecycle.purgeDialog.title")}</h2>
        <div class="dialog-body" role="alertdialog" aria-labelledby="notification-purge-title" aria-describedby="notification-purge-description">
          <p><strong>${dialog.dev?.name || dialog.deviceId}</strong></p>
          ${this._renderNotificationLifecyclePreview(dialog)}
          <div id="notification-purge-description">
            <p>${t("devices.notificationDevices.lifecycle.purgeDialog.warning")}</p>
            <p>${t("devices.notificationDevices.lifecycle.purgeDialog.history")}</p>
            <p>${t("devices.notificationDevices.lifecycle.purgeDialog.homeAssistant")}</p>
            <p>${t("devices.notificationDevices.lifecycle.purgeDialog.suppression")}</p>
          </div>
          ${this._notificationLifecycleError ? html`<ha-alert alert-type="error">${this._notificationLifecycleError}</ha-alert>` : ""}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeNotificationPurgeDialog} ?disabled=${dialog.busy}>${t("common.cancel")}</rubise-button>
            <rubise-button raised class="danger-btn" @click=${this._confirmNotificationDevicePurge} ?disabled=${dialog.busy || dialog.loading || !dialog.preview || Boolean(dialog.previewError)}>
              ${dialog.busy ? `${t("common.loading")}...` : t("devices.notificationDevices.actions.deletePermanently")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }
  _renderNotificationRestoreDialog() {
    const dialog = this._notificationRestoreDialog;
    if (!dialog) return "";
    const t = this.t || (key => key);
    return html`
      <rubise-dialog open icon="mdi:bell-outline" @closed=${this._closeNotificationRestoreDialog}>
        <h2 slot="heading" id="notification-restore-title">${t("devices.notificationDevices.lifecycle.restoreDialog.title")}</h2>
        <div class="dialog-body" role="alertdialog" aria-labelledby="notification-restore-title" aria-describedby="notification-restore-description">
          <p><strong>${dialog.dev?.name || dialog.deviceId}</strong></p>
          ${this._renderNotificationLifecyclePreview(dialog)}
          <div id="notification-restore-description">
            <p>${t("devices.notificationDevices.lifecycle.restoreDialog.disabled")}</p>
            <p>${t("devices.notificationDevices.lifecycle.restoreDialog.manual")}</p>
          </div>
          ${this._notificationLifecycleError ? html`<ha-alert alert-type="error">${this._notificationLifecycleError}</ha-alert>` : ""}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeNotificationRestoreDialog} ?disabled=${dialog.busy}>${t("common.cancel")}</rubise-button>
            <rubise-button raised @click=${this._confirmNotificationDeviceRestore} ?disabled=${dialog.busy || dialog.loading || !dialog.preview || Boolean(dialog.previewError)}>
              ${dialog.busy ? `${t("common.loading")}...` : t("devices.notificationDevices.actions.restore")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }
  _renderNotificationRemoveDialog() {
    const dialog = this._notificationRemoveDialog;
    if (!dialog) return "";
    const t = this.t || (key => key);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" @closed=${this._closeNotificationRemoveDialog}>
        <h2 slot="heading" id="notification-remove-title">${t("devices.notificationDevices.lifecycle.dialog.title")}</h2>
        <div class="dialog-body" role="alertdialog" aria-labelledby="notification-remove-title" aria-describedby="notification-remove-description">
          <p><strong>${dialog.dev?.name || dialog.deviceId}</strong></p>
          ${this._renderNotificationLifecyclePreview(dialog)}
          <div id="notification-remove-description">
            <p>${t("devices.notificationDevices.lifecycle.dialog.detach")}</p>
            <p>${t("devices.notificationDevices.lifecycle.dialog.discovery")}</p>
            <p>${t("devices.notificationDevices.lifecycle.dialog.homeAssistant")}</p>
            <p>${t("devices.notificationDevices.lifecycle.dialog.restore")}</p>
          </div>
          ${this._notificationLifecycleError ? html`<ha-alert alert-type="error">${this._notificationLifecycleError}</ha-alert>` : ""}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeNotificationRemoveDialog} ?disabled=${dialog.busy}>${t("common.cancel")}</rubise-button>
            <rubise-button raised class="danger-btn" @click=${this._confirmNotificationDeviceRemoval} ?disabled=${dialog.busy || dialog.loading || !dialog.preview || Boolean(dialog.previewError)}>
              ${dialog.busy ? `${t("common.loading")}...` : t("devices.notificationDevices.actions.removeFromRubise")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }
  // ── Bind input entity as sensor ───────────────────────────────────

  _openManualNotify() {
    this._manualNotifyDialog = true;
    this._manualNotifyForm = {
      target_type: "legacy_notify_service",
      service: "",
      entity_id: "",
      name: "",
      enabled: false,
      payload_profile: "title_message",
    };
    this._notifDeviceError = null;
    this._saving = false;
  }

  _closeManualNotify() {
    this._manualNotifyDialog = false;
    this._notifDeviceError = null;
    this._saving = false;
  }

  _patchManualNotify(patch) {
    this._manualNotifyForm = { ...this._manualNotifyForm, ...patch };
  }

  _saveManualNotify() {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    const f = this._manualNotifyForm;
    const targetType = f.target_type || "legacy_notify_service";
    const entityId = (f.entity_id || "").trim();
    const service = (f.service || "").trim();
    if ((targetType === "notify_entity" || targetType === "html5_push") ? !entityId : !service) {
      this._notifDeviceError = targetType === "notify_entity" || targetType === "html5_push" ? t("devices.errors.notifyEntityRequired") : t("devices.errors.notifyServiceRequired");
      return;
    }
    this._saving = true;
    const draft = {
      form: { ...this._manualNotifyForm },
      error: this._notifDeviceError,
    };
    const payload = {
      action: "upsert_target",
      target_type: targetType,
      service,
      entity_id: entityId,
      name: (f.name || "").trim(),
      enabled: !!f.enabled,
      payload_profile: f.payload_profile || "title_message",
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeManualNotify(); },
      reopen: (remembered, error) => {
        this._manualNotifyDialog = true;
        this._manualNotifyForm = remembered?.form
          ? { ...remembered.form }
          : this._manualNotifyForm;
        this._saving = false;
        this._notifDeviceError = this._apiErrorMessage(error, (this.t || (k => k))("errors.saveFailed"));
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("notification_devices", payload, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _openCustomNotificationEvent(deviceId = "", dev = null) {
    // Lit passes the DOM event to an unwrapped event handler. Never allow that
    // object to become a persistent target ID when opening the create dialog.
    if (typeof deviceId !== "string") {
      deviceId = "";
      dev = null;
    }
    this._customNotifDialog = true;
    this._customNotifForm = {
      id: String(deviceId || ""),
      event_type: String(dev?.event_type || ""),
      name: String(dev?.name || ""),
      event_data: JSON.stringify(dev?.event_data || {}, null, 2),
      event_output_mode: dev?.event_output_mode || dev?.output_mode || "routed_target",
      payload_preset: dev?.payload_preset || "standard",
    };
    this._notifDeviceError = null;
    this._saving = false;
  }

  _closeCustomNotificationEvent() {
    this._customNotifDialog = false;
    this._notifDeviceError = null;
    this._saving = false;
  }

  _patchCustomNotificationEvent(patch) {
    this._customNotifForm = { ...this._customNotifForm, ...patch };
    this._notifDeviceError = null;
  }

  _customNotificationEventValidation() {
    const f = this._customNotifForm || {};
    const eventType = String(f.event_type || "").trim();
    if (!eventType) return { valid: false, error: (this.t || (k => k))("devices.errors.eventTypeRequired") };
    if (!/^[A-Za-z0-9_]+$/.test(eventType)) {
      return { valid: false, error: (this.t || (key => key))("devices.errors.eventTypeFormat") };
    }
    if (!["routed_target", "notification_mirror"].includes(f.event_output_mode)) {
      return { valid: false, error: (this.t || (key => key))("validation.invalid") };
    }
    if (!["compact", "standard", "full_safe", "custom_fields", "custom_payload"].includes(f.payload_preset)) {
      return { valid: false, error: (this.t || (key => key))("validation.invalid") };
    }
    const raw = String(f.event_data || "").trim();
    if (!raw) return { valid: true, eventData: {} };
    try {
      const eventData = JSON.parse(raw);
      if (!eventData || typeof eventData !== "object" || Array.isArray(eventData)) {
        return { valid: false, error: (this.t || (key => key))("recipes.validation.invalidJson") };
      }
      return { valid: true, eventData };
    } catch (_) {
      return { valid: false, error: (this.t || (key => key))("recipes.validation.invalidJson") };
    }
  }

  _mintEventOutputId() {
    return "evt_" + (
      (globalThis.crypto?.randomUUID?.() || "").replace(/-/g, "").slice(0, 10)
      || Math.random().toString(36).slice(2, 12)
    );
  }

  _saveCustomNotificationEvent() {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    const f = this._customNotifForm;
    const validation = this._customNotificationEventValidation();
    if (!validation.valid) {
      this._notifDeviceError = validation.error;
      return;
    }
    const createdId = String(f.id || "").trim() || this._mintEventOutputId();
    this._customNotifForm = { ...f, id: createdId };
    this._saving = true;
    const draft = {
      form: { ...this._customNotifForm },
      error: this._notifDeviceError,
    };
    const payload = {
      action: "upsert_event_output",
      id: createdId,
      target_type: "event_output",
      event_type: String(f.event_type || "").trim(),
      name: (f.name || "").trim(),
      event_data: validation.eventData,
      event_output_mode: f.event_output_mode || "routed_target",
      payload_preset: f.payload_preset || "standard",
      enabled: true,
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeCustomNotificationEvent(); },
      reopen: (remembered, error) => {
        this._customNotifDialog = true;
        this._customNotifForm = remembered?.form
          ? { ...remembered.form }
          : this._customNotifForm;
        this._saving = false;
        this._notifDeviceError = this._apiErrorMessage(error, (this.t || (k => k))("errors.saveFailed"));
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("notification_devices", payload, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _openBind(entity) {
    const managed     = Object.values(this.config?.sensor_manager?.sensors ?? {});
    this._bindDialog = { entity };
    this._bindForm = {
      mode:             "new",
      manual_entity_id: "",
      sensor_id:        "",
      sensor_name:      entity?.friendly_name ?? "",
      sensor_type:      DC_TO_TYPE[entity?.device_class] ?? "unknown",
      device_class:     entity?.device_class ?? "",
      existing_id:      managed[0]?.sensor_id ?? "",
      active_states:    "on",
      placement:        "none",
      // Fields the user changed; the others keep following the name and type.
      chosen:           {},
    };
    this._patchBind({});
    this._bindError = null;
    this._saving    = false;
  }

  _closeBind() {
    this._bindDialog = null;
    this._bindForm = {};
    this._bindError = null;
    this._saving = false;
  }

  _bindFailed(error) {
    this._bindError = this._apiErrorMessage(error, (this.t || (k => k))("devices.errors.bindingFailed"));
    this._saving = false;
  }

  _patchBind(patch, chosenField = null) {
    const form = { ...this._bindForm, ...patch };
    form.chosen = chosenField ? { ...form.chosen, [chosenField]: true } : form.chosen ?? {};
    if (!form.chosen.sensor_id) {
      form.sensor_id = freeSensorId(form.sensor_name, this.config?.sensor_manager?.sensors);
    }
    if (!form.chosen.placement) {
      form.placement = suggestedPlacementKey(this.config, form.sensor_type, form.sensor_name, form.device_class);
    }
    this._bindForm = form;
  }

  _patchBindEntity(entityId) {
    const attributes = this.hass?.states?.[entityId.trim()]?.attributes;
    const { chosen = {} } = this._bindForm;
    this._patchBind({
      manual_entity_id: entityId,
      device_class: attributes?.device_class ?? "",
      ...(attributes?.friendly_name && !chosen.sensor_name ? { sensor_name: attributes.friendly_name } : {}),
      ...(attributes && !chosen.sensor_type ? { sensor_type: DC_TO_TYPE[attributes.device_class] ?? "unknown" } : {}),
    });
  }

  _saveBind() {
    if (this._saving) return;
    const f = this._bindForm;
    const entity_id = this._bindDialog.entity?.entity_id
      || (f.manual_entity_id || "").trim();
    if (!entity_id) { this._bindError = (this.t || (k => k))("devices.errors.entityIdRequired"); return; }
    const binding = {
      kind: "ha_entity_state",
      config: {
        entity_id,
        active_states: (f.active_states || "on").split(",").map(s => s.trim()).filter(Boolean),
      },
    };
    this._saving = true;
    const draft = {
      bindDialog: this._bindDialog,
      bindForm: { ...this._bindForm },
      bindError: this._bindError,
    };
    const reopen = (remembered, error) => {
      this._bindDialog = remembered?.bindDialog ?? this._bindDialog;
      this._bindForm = remembered?.bindForm ? { ...remembered.bindForm } : this._bindForm;
      this._saving = false;
      this._bindFailed(error);
    };
    const close = () => { this._closeBind(); };

    if (f.mode === "existing") {
      const sid = f.existing_id;
      if (!sid) { this._bindError = (this.t || (k => k))("devices.errors.selectExistingSensor"); this._saving = false; return; }
      const existing = this.config?.sensor_manager?.sensors?.[sid];
      if (!existing) { this._bindError = (this.t || (k => k))("devices.errors.sensorNotFound"); this._saving = false; return; }
      const newBindings = [...(existing.bindings ?? []), binding];
      const patch = { bindings: newBindings };
      if (!existing.origin || existing.origin === "custom" || existing.origin === "manual") {
        patch.origin = "ha_entity";
      }
      submitDialogMutation({
        draft,
        close,
        reopen,
        dispatch: ({ onError, onDiscard }) => {
          this._dispatch("sensor_manager_edit", { sensor_id: sid, patch }, {
            onError,
            onDiscard: () => { this._saving = false; },
            onSuccess: () => { this._saving = false; },
          });
        },
      });
    } else {
      if (!f.sensor_id.trim()) { this._bindError = (this.t || (k => k))("devices.errors.sensorIdRequired"); this._saving = false; return; }
      if (!/^[a-z0-9_]+$/.test(f.sensor_id)) { this._bindError = (this.t || (k => k))("devices.errors.sensorIdFormat"); this._saving = false; return; }
      if (!f.sensor_name.trim()) { this._bindError = (this.t || (k => k))("devices.errors.sensorNameRequired"); this._saving = false; return; }
      const existing = this.config?.sensor_manager?.sensors ?? {};
      if (existing[f.sensor_id]) { this._bindError = (this.t || (k => k))("devices.errors.sensorIdExists"); this._saving = false; return; }
      const payload = {
        sensor_id:   f.sensor_id,
        sensor_name: f.sensor_name.trim(),
        sensor_type: f.sensor_type,
        enabled:     true,
        bindings:    [binding],
        origin:      "ha_entity",
        ...(needsProtectionChoice(f.sensor_type) ? { protection: protectionPayload(f.placement) } : {}),
      };
      submitDialogMutation({
        draft,
        close,
        reopen,
        dispatch: ({ onError, onDiscard }) => {
          this._dispatch("sensor_manager_add", payload, {
            onError,
            onDiscard: () => { this._saving = false; },
            onSuccess: () => { this._saving = false; },
          });
        },
      });
    }
  }

  // ── Action target registration (from discovered entities) ─────────

  _registeredTargetIds() {
    const registered = this._registryPayload()?.registered_targets;
    if (Array.isArray(registered)) {
      return new Set(registered.filter(t => t?.entity_id).map(t => t.entity_id));
    }
    return new Set(
      (this.config?.sensor_manager?.action_targets ?? [])
        .filter(t => t.entity_id)
        .map(t => t.entity_id)
    );
  }

  _mintTargetId() {
    return "tgt_" + (
      (globalThis.crypto?.randomUUID?.() || "").replace(/-/g, "").slice(0, 8)
      || Math.random().toString(36).slice(2, 10)
    );
  }

  async _registerAsTarget(entity) {
    if (!entity?.entity_id) return;
    const entityId = entity.entity_id;
    if (this._registerTargetBusy.has(entityId)) return;
    this._capError = null;
    const pending = this._pendingTargetByEntity?.[entityId] || {};
    const id = pending.id || this._mintTargetId();
    const intent = {
      id,
      entity_id:     entityId,
      friendly_name: entity.friendly_name || entity.name || entityId,
      name:          entity.friendly_name || entity.name || entityId,
      domain:        entity.domain || entityId.split(".")[0],
      category:      entity.category || entity.domain || entityId.split(".")[0],
      preferred_action: this._capabilityActions(entity).find(action => action.recommended !== false)?.id || "turn_on",
      auto_added:    true,
    };
    const operation = stableOperation(pending.operation, intent);
    this._pendingTargetByEntity = {
      ...(this._pendingTargetByEntity || {}),
      [entityId]: { id, operation },
    };
    this._registerTargetBusy = new Set([...this._registerTargetBusy, entityId]);
    try {
      const result = await this.hass.callApi("POST", "home_alarm/device_capabilities/register_target", {
        ...intent,
        operation_id: operation.operationId,
      });
      this._capRegistry = result?.registry || this._capRegistry;
      const next = { ...(this._pendingTargetByEntity || {}) };
      delete next[entityId];
      this._pendingTargetByEntity = next;
      this._emitReloadConfig();
    } catch (err) {
      this._capError = this._apiErrorMessage(err);
    } finally {
      const nextBusy = new Set(this._registerTargetBusy);
      nextBusy.delete(entityId);
      this._registerTargetBusy = nextBusy;
    }
  }

  async _unregisterTarget(idOrEntityId) {
    const registered = this._registryPayload()?.registered_targets || this.config?.sensor_manager?.action_targets || [];
    const list = Array.isArray(registered) ? registered : Object.values(registered);
    const target = list.find(t => t?.id === idOrEntityId || t?.entity_id === idOrEntityId);
    const name = target?.friendly_name || target?.label || target?.name || target?.entity_id || idOrEntityId;
    if (!(await rubiseConfirm(this, (this.t || (key => key))("common.deleteConfirm", { name }), { danger: true }))) return;
    if (!target?.id) {
      const targets = (this.config?.sensor_manager?.action_targets ?? [])
        .filter(t => t.id !== idOrEntityId && t.entity_id !== idOrEntityId);
      this._dispatch("action_targets", targets);
      return;
    }
    this._capError = null;
    try {
      const result = await this.hass.callApi("DELETE", `home_alarm/device_capabilities/target/${encodeURIComponent(target.id)}`, {});
      this._capRegistry = result?.registry || this._capRegistry;
      this._emitReloadConfig();
    } catch (err) {
      this._capError = this._apiErrorMessage(err, (this.t || (key => key))("errors.actionFailed"));
    }
  }

  _entityCleanupKey(category, entityId) {
    return `${category}:${entityId}`;
  }

  _entityIsUnavailable(entity) {
    const state = String(entity?.state || "").toLowerCase();
    return entity?.available === false || state === "unavailable" || state === "unknown";
  }

  async _cleanupDiscoveredEntity(category, entity, action = null) {
    const entityId = String(entity?.entity_id || "").trim();
    if (!entityId) return;
    const t = this.t || ((key) => key);
    const operation = action || "exclude";
    if (operation === "exclude" || operation === "purge") {
      const warning = operation === "purge"
        ? [
            t("devices.entityLifecycle.purgeTitle"),
            t("devices.entityLifecycle.purgeWarning"),
            t("devices.entityLifecycle.homeAssistantUnchanged"),
          ].join("\n\n")
        : [
            // Hiding an entity that was never added has nothing to detach.
            ...(category === "alarm_sensor" && !this._boundEntityIds().has(entityId)
              ? [] : [t("devices.entityLifecycle.excludeWarning")]),
            t("devices.notificationDevices.lifecycle.dialog.discovery"),
            t("devices.entityLifecycle.homeAssistantUnchanged"),
          ].join("\n\n");
      if (!(await rubiseConfirm(this, warning, { danger: true }))) return;
    }
    const key = this._entityCleanupKey(category, entityId);
    if (this._entityCleanupBusy.has(key)) return;
    this._entityCleanupBusy = new Set([...this._entityCleanupBusy, key]);
    this._entityCleanupFeedback = null;
    this._capError = null;
    this._error = null;
    try {
      const result = await this.hass.callApi(
        "POST",
        "home_alarm/device_capabilities/discovery_lifecycle",
        {
          action: operation,
          category,
          entity_id: entityId,
          name: entity?.name || entity?.friendly_name || entityId,
        },
      );
      if (result?.registry) this._capRegistry = result.registry;
      this._applyEntityLifecycleResult(category, entity, operation, result);
      this._entityCleanupFeedback = {
        action: operation,
        entityId,
        detached: Object.values(result?.detached || {}).reduce(
          (sum, value) => sum + (Number(value) || 0), 0,
        ),
      };
    } catch (error) {
      const message = this._apiErrorMessage(error, (this.t || (key => key))("errors.actionFailed"));
      if (category === "action_target") this._capError = message;
      else this._error = message;
    } finally {
      const next = new Set(this._entityCleanupBusy);
      next.delete(key);
      this._entityCleanupBusy = next;
      if (next.size === 0) this._queueEntityLifecycleRefresh();
    }
  }

  _applyEntityLifecycleResult(category, entity, operation, result) {
    const entityId = String(entity?.entity_id || "").trim();
    const listKey = ({
      alarm_sensor: "inputs",
      action_target: "outputs",
      event_source: "events",
    })[category];
    const current = this._entities && typeof this._entities === "object" ? this._entities : {};
    const exclusions = {
      ...(current.excluded_entities && typeof current.excluded_entities === "object"
        ? current.excluded_entities
        : {}),
    };
    const categoryRecords = {
      ...(exclusions[category] && typeof exclusions[category] === "object"
        ? exclusions[category]
        : {}),
    };
    if (operation === "exclude") {
      categoryRecords[entityId] = result?.record || {
        entity_id: entityId,
        category,
        name: entity?.name || entity?.friendly_name || entityId,
      };
    } else {
      delete categoryRecords[entityId];
    }
    exclusions[category] = categoryRecords;
    const next = { ...current, excluded_entities: exclusions };
    if (listKey && operation === "exclude") {
      next[listKey] = (Array.isArray(current[listKey]) ? current[listKey] : [])
        .filter(item => item?.entity_id !== entityId);
    }
    this._entities = next;
  }

  _queueEntityLifecycleRefresh() {
    if (!this.hass) return;
    if (this._entityLifecycleRefreshTimer) clearTimeout(this._entityLifecycleRefreshTimer);
    this._entityLifecycleRefreshTimer = setTimeout(async () => {
      this._entityLifecycleRefreshTimer = null;
      if (this._entityCleanupBusy.size > 0) {
        this._queueEntityLifecycleRefresh();
        return;
      }
      try {
        const [entities, registry] = await Promise.all([
          this.hass.callApi("GET", "home_alarm/discover_entities"),
          this.hass.callApi("GET", "home_alarm/device_capabilities"),
        ]);
        this._entities = entities;
        this._capRegistry = registry;
      } catch (_) {
        // The committed row update remains usable. Manual Refresh can retry a
        // failed background reconciliation without blocking more cleanup work.
      }
    }, 250);
  }

  _excludedEntities(category) {
    const discovery = this._entities?.excluded_entities?.[category];
    // The capability registry's flat excluded_entities payload is explicitly
    // action-target-only. Alarm sensors and event sources come from the
    // category-keyed discovery payload; merging the flat action list into
    // those tabs creates rows that cannot be restored or purged there.
    const storedCategory = this.config?.device_capability_registry
      ?.discovery_exclusions?.[category];
    const registry = category === "action_target"
      ? (this._registryPayload()?.excluded_entities || storedCategory)
      : (discovery === undefined ? storedCategory : {});
    const records = {
      ...(registry && typeof registry === "object" ? registry : {}),
      ...(discovery && typeof discovery === "object" ? discovery : {}),
    };
    return Object.values(records && typeof records === "object" ? records : {})
      .filter(record => record?.entity_id)
      .sort((left, right) => String(left.name || left.entity_id).localeCompare(String(right.name || right.entity_id)));
  }

  _renderExcludedEntities(category) {
    const items = this._excludedEntities(category);
    if (!items.length) return html``;
    const t = this.t || ((key) => key);
    return html`
      <ha-card>
        <div class="section-title">${t("devices.notificationDevices.lifecycle.removedTitle")}</div>
        <div class="note">${t("devices.notificationDevices.lifecycle.dialog.discovery")}</div>
        ${items.map(item => {
          const key = this._entityCleanupKey(category, item.entity_id);
          return html`
            <div class="entity-row">
              <ha-icon icon="mdi:eye-off-outline" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
              <div class="entity-info">
                <div class="entity-name">${item.name || item.entity_id}</div>
                <div class="entity-meta">${item.entity_id}</div>
              </div>
              <rubise-button outlined ?disabled=${this._entityCleanupBusy.has(key)}
                @click=${() => this._cleanupDiscoveredEntity(category, item, "restore")}>
                ${t("devices.notificationDevices.actions.restore")}
              </rubise-button>
              <rubise-button outlined class="danger-btn" ?disabled=${this._entityCleanupBusy.has(key)}
                @click=${() => this._cleanupDiscoveredEntity(category, item, "purge")}>
                ${t("devices.notificationDevices.actions.deletePermanently")}
              </rubise-button>
            </div>
          `;
        })}
      </ha-card>
    `;
  }

  // ── Custom target dialog ──────────────────────────────────────────

  _openCustomTarget() {
    this._customTgtDialog = true;
    this._customTgtForm   = { entity_id: "", friendly_name: "" };
    this._customError     = null;
    this._customTgtSaving = false;
  }

  _closeCustomTarget() {
    this._customTgtDialog = false;
    this._customError = null;
    this._customTgtSaving = false;
  }

  _patchCustomTgt(patch) { this._customTgtForm = { ...this._customTgtForm, ...patch }; }

  async _saveCustomTarget() {
    if (this._customTgtSaving) return;
    const f = this._customTgtForm;
    const eid = (f.entity_id || "").trim();
    if (!eid) { this._customError = (this.t || (k => k))("devices.errors.entityIdRequired"); return; }
    const registered = this._registryPayload()?.registered_targets || this.config?.sensor_manager?.action_targets || [];
    const list = Array.isArray(registered) ? registered : Object.values(registered);
    if (list.find(t => t?.entity_id === eid)) {
      this._customError = (this.t || (key => key))("devices.errors.alreadyRegistered"); return;
    }
    // Try to pull friendly_name from live state if not provided
    const liveState = this.hass?.states?.[eid];
    const name = (f.friendly_name || "").trim()
      || liveState?.attributes?.friendly_name
      || eid;
    const id = f.id || this._mintTargetId();
    const intent = {
      id,
      entity_id:     eid,
      friendly_name: name,
      name,
      domain:        eid.split(".")[0],
      category:      eid.split(".")[0],
      preferred_action: "turn_on",
      auto_added:    false,
    };
    const operation = stableOperation(f.operation, intent);
    this._customTgtForm = { ...f, id, operation };
    this._customTgtSaving = true;
    this._customError = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/device_capabilities/register_target", {
        ...intent,
        operation_id: operation.operationId,
      });
      this._capRegistry = result?.registry || this._capRegistry;
      this._closeCustomTarget();
      this._emitReloadConfig();
    } catch (err) {
      this._customError = this._apiErrorMessage(err);
      this._customTgtSaving = false;
    }
  }

  // ── Custom event target dialog ────────────────────────────────────

  _mintEventTargetId() {
    return "evt_" + (
      (globalThis.crypto?.randomUUID?.() || "").replace(/-/g, "").slice(0, 10)
      || Math.random().toString(36).slice(2, 12)
    );
  }

  _openCustomEvent() {
    this._customEvtDialog = true;
    this._customEvtForm   = { event_type: "", label: "" };
    this._customError     = null;
    this._saving = false;
  }

  _closeCustomEvent() {
    this._customEvtDialog = false;
    this._customError = null;
    this._saving = false;
  }

  _patchCustomEvt(patch) { this._customEvtForm = { ...this._customEvtForm, ...patch }; }

  _saveCustomEvent() {
    if (this._saving) return;
    const f = this._customEvtForm;
    const evtType = (f.event_type || "").trim();
    if (!evtType) { this._customError = (this.t || (k => k))("devices.errors.eventTypeRequired"); return; }
    const targets = JSON.parse(JSON.stringify(this.config?.sensor_manager?.action_targets ?? []));
    if (targets.find(t => t.type === "event" && t.event_type === evtType && t.id !== f.id)) {
      this._customError = (this.t || (key => key))("devices.errors.alreadyRegistered"); return;
    }
    const id = String(f.id || "").trim() || this._mintEventTargetId();
    const label = (f.label || "").trim() || evtType;
    const entry = {
      id,
      type:          "event",
      event_type:    evtType,
      friendly_name: label,
      label,
    };
    this._customEvtForm = { ...f, id };
    this._saving = true;
    const draft = {
      form: { ...this._customEvtForm },
      error: this._customError,
    };
    const index = targets.findIndex(t => t.id === id || (t.type === "event" && t.event_type === evtType));
    if (index >= 0) targets[index] = entry;
    else targets.push(entry);
    submitDialogMutation({
      draft,
      close: () => { this._closeCustomEvent(); },
      reopen: (remembered, error) => {
        this._customEvtDialog = true;
        this._customEvtForm = remembered?.form
          ? { ...remembered.form }
          : this._customEvtForm;
        this._saving = false;
        this._customError = this._apiErrorMessage(error, (this.t || (k => k))("errors.saveFailed"));
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("action_targets", targets, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  // ── Event entity → Sensor Source dialog ──────────────────────────

  _mintAdapterId() {
    return "adp_" + (
      (globalThis.crypto?.randomUUID?.() || "").replace(/-/g, "").slice(0, 10)
      || Math.random().toString(36).slice(2, 12)
    );
  }

  _openEvtSrc(entity) {
    const managed     = Object.values(this.config?.sensor_manager?.sensors ?? {});
    const guessedName = entity?.friendly_name ?? "";
    const guessedId   = freeSensorId(guessedName || "event_sensor", this.config?.sensor_manager?.sensors);
    // Derive available event_types from live HA state if entity is known
    const liveAttrs   = entity?.entity_id ? this.hass?.states?.[entity.entity_id]?.attributes ?? {} : {};
    const knownTypes  = liveAttrs.event_types ?? [];

    this._evtSrcDialog = true;
    this._evtSrcForm   = {
      entity_id:        entity?.entity_id ?? "",
      label:            guessedName,
      mode:             "new",
      sensor_id:        guessedId,
      sensor_name:      guessedName,
      sensor_type:      "pir",
      existing_id:      managed[0]?.sensor_id ?? "",
      known_evt_types:  knownTypes,
      selected_evt_types: {},
      custom_evt_types: "",
    };
    this._evtSrcError   = null;
    this._evtSrcSaving  = false;
  }

  _closeEvtSrc() {
    this._evtSrcDialog = false;
    this._evtSrcForm = {};
    this._evtSrcError = null;
    this._evtSrcSaving = false;
  }

  _patchEvtSrc(patch) { this._evtSrcForm = { ...this._evtSrcForm, ...patch }; }

  _saveEvtSrc() {
    if (this._evtSrcSaving) return;
    const f         = this._evtSrcForm;
    const entity_id = (f.entity_id || "").trim();
    if (!entity_id) { this._evtSrcError = (this.t || (k => k))("devices.errors.entityIdRequired"); return; }

    let targetSensorId;
    let createSensor = null;
    if (f.mode === "new") {
      if (!f.sensor_id?.trim())                   { this._evtSrcError = (this.t || (k => k))("devices.errors.sensorIdRequired"); return; }
      if (!/^[a-z0-9_]+$/.test(f.sensor_id))      { this._evtSrcError = (this.t || (k => k))("devices.errors.sensorIdFormat"); return; }
      if (!f.sensor_name?.trim())                  { this._evtSrcError = (this.t || (k => k))("devices.errors.sensorNameRequired"); return; }
      if ((this.config?.sensor_manager?.sensors ?? {})[f.sensor_id]) {
        this._evtSrcError = (this.t || (k => k))("devices.errors.sensorIdExists"); return;
      }
      targetSensorId = f.sensor_id;
      createSensor = {
        sensor_id:   f.sensor_id,
        sensor_name: f.sensor_name.trim(),
        sensor_type: f.sensor_type || "pir",
        enabled:     true,
        bindings:    [],
      };
    } else {
      targetSensorId = f.existing_id;
      if (!targetSensorId) { this._evtSrcError = (this.t || (key => key))("devices.errors.selectExistingSensor"); return; }
    }

    // Build event_types filter: checked known types + any custom ones typed in
    const checkedTypes = Object.entries(f.selected_evt_types ?? {})
      .filter(([, v]) => v).map(([k]) => k);
    const customTypes  = (f.custom_evt_types || "").split(",").map(s => s.trim()).filter(Boolean);
    const eventTypes   = [...new Set([...checkedTypes, ...customTypes])];
    const adapterId = String(f.adapter_id || "").trim() || this._mintAdapterId();
    this._evtSrcForm = { ...f, adapter_id: adapterId };
    this._evtSrcSaving = true;
    this._evtSrcError = null;

    const adapters = JSON.parse(JSON.stringify(
      this.config?.sensor_manager?.recipes?.input_adapters ?? []
    ));
    const adapter = {
      id:               adapterId,
      label:            (f.label || entity_id).trim(),
      enabled:          true,
      entity_id,
      active_states:    [],
      event_types:      eventTypes,
      target_sensor_id: targetSensorId,
      event_override:   null,
    };
    const adapterIndex = adapters.findIndex(item => item?.id === adapterId);
    if (adapterIndex >= 0) adapters[adapterIndex] = adapter;
    else adapters.push(adapter);

    const draft = {
      form: { ...this._evtSrcForm },
      error: this._evtSrcError,
    };
    const dispatchAdapters = ({ onError, onDiscard }) => {
      this._dispatch("recipes_input_adapters", adapters, {
        flushNow: true,
        onError,
        onDiscard: () => { this._evtSrcSaving = false; onDiscard?.(); },
        onSuccess: () => { this._evtSrcSaving = false; },
      });
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeEvtSrc(); },
      reopen: (remembered, error) => {
        this._evtSrcDialog = true;
        const form = remembered?.form ? { ...remembered.form } : this._evtSrcForm;
        // Sensor create may already have committed when the adapter write
        // fails; prefer an adapter-only retry against that sensor id.
        if (
          form.mode === "new"
          && form.sensor_id
          && this.config?.sensor_manager?.sensors?.[form.sensor_id]
        ) {
          form.mode = "existing";
          form.existing_id = form.sensor_id;
        }
        this._evtSrcForm = form;
        this._evtSrcSaving = false;
        this._evtSrcError = this._apiErrorMessage(error, (this.t || (k => k))("errors.saveFailed"));
      },
      dispatch: ({ onError, onDiscard }) => {
        if (createSensor) {
          this._dispatch("sensor_manager_add", createSensor, {
            flushNow: true,
            onError,
            onDiscard: () => { this._evtSrcSaving = false; onDiscard?.(); },
            onSuccess: () => dispatchAdapters({ onError, onDiscard }),
          });
          return;
        }
        dispatchAdapters({ onError, onDiscard });
      },
    });
  }

  // ── Render helpers ────────────────────────────────────────────────

  _boundEntityIds() {
    return new Set(
      Object.values(this.config?.sensor_manager?.sensors ?? {})
        .flatMap(s => (s.bindings ?? [])
          .filter(b => b.kind === "ha_entity_state" && b.config?.entity_id)
          .map(b => b.config.entity_id)
        )
    );
  }

  _lifecycleLabel(kind, value) {
    const t = this.t || ((key) => key);
    const key = `devices.lifecycle.${kind}.${value}`;
    const label = t(key);
    return label && label !== key ? label : String(value || "");
  }

  _navigateTab(tab, extra = {}) {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab, ...extra },
    }));
  }

  _entitySearchText(entity) {
    return [
      entity?.entity_id,
      entity?.friendly_name,
      entity?.unique_id,
      entity?.platform,
      entity?.integration,
      entity?.manufacturer,
      entity?.model,
      entity?.device_name,
    ].filter(Boolean).join(" ").toLowerCase();
  }

  _sourceClassification(entity) {
    return entity?.source_classification && typeof entity.source_classification === "object"
      ? entity.source_classification
      : null;
  }

  _classifyDiscoveredBinarySensor(entity) {
    if (this._boundEntityIds().has(entity.entity_id)) return "connected";
    if (entity?.rubise_rf_bridge_entity) return "rubise_rf_bridge_binary";
    const classification = this._sourceClassification(entity);
    if (classification?.source_managed) return "source_managed";
    // Sensors of an active RUBISE app registration (battery, background work,
    // ...) are app telemetry, never recommended alarm sensors.
    if (entity?.rubise_app_entity === true) return "rubise_entity";
    const text = this._entitySearchText(entity);
    if (text.includes("rubise_home_alarm") || text.includes("rubise home alarm") || text.includes("home_alarm")) {
      return "rubise_entity";
    }
    const dc = String(entity.device_class || "").toLowerCase();
    if (RECOMMENDED_BINARY_DEVICE_CLASSES.has(dc)) return "recommended";
    return "other";
  }

  _splitAlarmSensorEntities(items) {
    const groups = {
      connected: [],
      recommended: [],
      rubise_rf_bridge: [],
      rubise_entity: [],
      source_managed: [],
      other: [],
    };
    for (const entity of items) {
      const bucket = this._classifyDiscoveredBinarySensor(entity);
      if (bucket === "rubise_rf_bridge_binary") {
        groups.rubise_rf_bridge.push({ ...entity, _sourceBucket: bucket });
      } else if (bucket === "source_managed") {
        groups.source_managed.push({ ...entity, _sourceBucket: bucket });
      } else {
        groups[bucket]?.push(entity);
      }
    }
    return groups;
  }

  _renderHelpGrid(items) {
    const t = this.t || ((key) => key);
    return html`
      <div class="help-grid">
        ${items.map(([, labelKey, descKey]) => html`
          <div class="help-item">
            <div class="help-label">${t(labelKey)}</div>
            <div class="help-copy">${t(descKey)}</div>
          </div>
        `)}
      </div>
    `;
  }

  _sourceBadge(entity) {
    const t = this.t || ((key) => key);
    const source = this._sourceClassification(entity)?.source;
    const bucket = entity?._sourceBucket || this._classifyDiscoveredBinarySensor(entity);
    if (source === "mqtt") return html`<span class="badge badge-muted">${t("devices.sourceManaged.badges.mqtt")}</span>`;
    if (source === "integrated_rf_bridge") return html`<span class="badge badge-muted">${t("devices.sourceManaged.badges.rfBridge")}</span>`;
    if (source === "external_rf_bridge") return html`<span class="badge badge-muted">${t("devices.sourceManaged.badges.externalRfBridge")}</span>`;
    if (source === "ha_entity") return html`<span class="badge badge-muted">${t("devices.sourceManaged.badges.haEntity")}</span>`;
    if (source === "rubise_internal") return html`<span class="badge badge-muted">${t("devices.sourceManaged.badges.rubiseInternal")}</span>`;
    if (source === "unknown") return html`<span class="badge badge-muted">${t("devices.sourceManaged.badges.unknown")}</span>`;
    if (entity?._sourceBucket === "rubise_entity") return html`<span class="badge badge-muted">${t("devices.sourceManaged.badges.rubiseInternal")}</span>`;
    if (bucket === "connected") return html`<span class="badge badge-managed">${t("devices.badges.connected")}</span>`;
    return html``;
  }

  _sourceManagedAction(entity) {
    const t = this.t || ((key) => key);
    const classification = this._sourceClassification(entity) || {};
    const manager = classification.manager || null;
    const source = classification.source || "unknown";
    const labelKey = {
      mqtt: "devices.sourceManaged.actions.manageMqtt",
      integrated_rf_bridge: "devices.sourceManaged.actions.manageRfBridge",
      external_rf_bridge: "devices.sourceManaged.actions.manageRfBridge",
      ha_entity: "devices.sourceManaged.actions.manageSensors",
      rubise_internal: "devices.sourceManaged.actions.internalSource",
      unknown: "devices.sourceManaged.actions.unknownSource",
    }[source] || "devices.sourceManaged.actions.unknownSource";
    const targetTab = {
      mqtt: "mqtt_manager",
      rf_bridge: "rf_bridge",
      sensors: "sensors",
    }[manager];

    if (targetTab) {
      return html`<rubise-button outlined @click=${() => this._navigateTab(targetTab)}>${t(labelKey)}</rubise-button>`;
    }
    return html`<rubise-button outlined disabled>${t(labelKey)}</rubise-button>`;
  }

  _renderEntityRow(entity, showBind, options = {}) {
    const t = this.t || ((key) => key);
    const dc      = entity.device_class ? ` · ${entity.device_class}` : "";
    const isBound = showBind && this._boundEntityIds().has(entity.entity_id);
    const action = options.action || "bind";
    const cleanupKey = this._entityCleanupKey("alarm_sensor", entity.entity_id);
    return html`
      <div class="entity-row">
        <ha-icon icon="mdi:chip" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
        <div class="entity-info">
          <div class="entity-name">${entity.friendly_name}</div>
          <div class="entity-meta">
            ${entity.entity_id}${dc}
            <span class="state-pill">${entity.state}</span>
          </div>
        </div>
        ${options.badge ? options.badge : ""}
        ${showBind
          ? isBound
            ? html`<rubise-button outlined @click=${() => this._navigateTab("sensors", { focusEntityId: entity.entity_id })}>${t("devices.alarmSensors.actions.manageInSensors")}</rubise-button>`
            : html`<rubise-button outlined @click=${() => this._openBind(entity)}>${action === "other" ? t("devices.alarmSensors.actions.addAsAlarmSensor") : t("devices.alarmSensors.actions.addAsAlarmSensor")}</rubise-button>`
          : ""}
        ${options.staticAction ? options.staticAction : ""}
        ${showBind ? html`
          <rubise-button outlined class=${isBound ? "danger-btn" : ""} ?disabled=${this._entityCleanupBusy.has(cleanupKey)}
            @click=${() => this._cleanupDiscoveredEntity("alarm_sensor", entity)}>
            ${isBound ? t("devices.notificationDevices.actions.removeFromRubise") : t("common.hide")}
          </rubise-button>
        ` : ""}
      </div>
    `;
  }

  _isRubiseOwnedTarget(deviceId, dev) {
    const raw = String(dev?.target_type || dev?.type || "").trim().toLowerCase();
    return raw === "rubise_native_app"
      || String(dev?.source || "").trim() === "rubise_registration"
      || String(deviceId || "").startsWith("rubise_app_");
  }

  _isOfficialCompanionTarget(deviceId, dev) {
    if (this._isRubiseOwnedTarget(deviceId, dev)) return false;
    const type = this._notificationTargetType(deviceId, dev);
    return type === "mobile_app" || String(deviceId || "").startsWith("mobile_app_");
  }

  _isCompanionSecurityTarget(deviceId, dev) {
    return this._isRubiseAppTarget(deviceId, dev) || this._isOfficialCompanionTarget(deviceId, dev);
  }

  _isRubiseAppTarget(deviceId, dev) {
    const raw = String(dev?.target_type || dev?.type || "").trim().toLowerCase();
    const registrationId = String(dev?.rubise_mobile_device_id || "").trim();
    const registrationStatus = String(dev?.rubise_mobile_status || "active").trim().toLowerCase();
    if (raw !== "rubise_native_app" || !registrationId || registrationStatus === "revoked") return false;
    const registration = (this._mobileAppDevices || []).find(row => (
      String(row?.mobile_device_id || "") === registrationId
      && String(row?.native_target_id || "") === String(deviceId || "")
      && String(row?.status || "").toLowerCase() !== "revoked"
      && row?.link_verified === true
    ));
    return Boolean(registration);
  }

  _notificationTargetType(deviceId, dev) {
    const raw = dev?.target_type || dev?.type || (deviceId.startsWith("mobile_app_") ? "mobile_app" : "legacy_notify_service");
    if (raw === "custom_event") return "event_output";
    if (raw === "notify_service") return "legacy_notify_service";
    if (raw === "rubise_native_app") return "mobile_app";
    return raw;
  }

  _notificationTargetLabel(type) {
    const t = this.t || ((key) => key);
    return ({
      mobile_app: t("notifications.compatibility.targetTypes.mobileApp"),
      html5_push: t("notifications.compatibility.targetTypes.html5Push"),
      notify_entity: t("notifications.compatibility.targetTypes.notifyEntity"),
      legacy_notify_service: t("notifications.compatibility.targetTypes.legacyNotifyService"),
      event_output: t("notifications.compatibility.targetTypes.eventOutput"),
    })[type] || t("notifications.compatibility.targetTypes.generic");
  }

  _html5StatusLabel(status) {
    const t = this.t || ((key) => key);
    return ({
      available: t("devices.notificationDevices.html5.status.available"),
      temporarily_unavailable: t("devices.notificationDevices.html5.status.temporarilyUnavailable"),
      subscription_expired: t("devices.notificationDevices.html5.status.subscriptionExpired"),
      registration_removed: t("devices.notificationDevices.html5.status.registrationRemoved"),
      entity_missing: t("devices.notificationDevices.html5.status.entityMissing"),
      disabled: t("devices.notificationDevices.html5.status.disabled"),
      pending_reload: t("devices.notificationDevices.html5.status.pendingReload"),
      replacement_available: t("devices.notificationDevices.html5.status.replacementAvailable"),
      unknown: t("devices.notificationDevices.html5.status.unknown"),
    })[status] || t("devices.notificationDevices.html5.status.unknown");
  }

  _html5StatusReason(runtime) {
    const t = this.t || ((key) => key);
    return ({
      available: t("devices.notificationDevices.html5.reason.available"),
      temporarily_unavailable: t("devices.notificationDevices.html5.reason.temporarilyUnavailable"),
      subscription_expired: t("devices.notificationDevices.html5.reason.subscriptionExpired"),
      registration_removed: t("devices.notificationDevices.html5.reason.registrationRemoved"),
      entity_missing: t("devices.notificationDevices.html5.reason.entityMissing"),
      disabled: t("devices.notificationDevices.html5.reason.disabled"),
      pending_reload: t("devices.notificationDevices.html5.reason.pendingReload"),
      replacement_available: t("devices.notificationDevices.html5.reason.replacementAvailable"),
      unknown: t("devices.notificationDevices.html5.reason.unknown"),
    })[String(runtime?.status || "unknown")] || t("devices.notificationDevices.html5.reason.unknown");
  }

  _openHtml5Repair(deviceId, dev) {
    const runtime = this._notificationRuntime?.[deviceId] || {};
    const candidates = runtime.candidates?.length ? runtime.candidates : this._html5Candidates;
    this._html5RepairDialog = { deviceId, dev, runtime, candidates };
    this._html5ReplacementEntityId = candidates.find(item => item.available)?.entity_id || "";
    this._html5RepairError = null;
    this._html5RepairMessage = null;
  }

  _closeHtml5Repair() {
    if (this._html5RepairBusy) return;
    this._html5RepairDialog = null;
  }

  _apiErrorMessage(error, fallback = null) {
    const message = formatLocalizedApiError(error, this.t, "errors.unexpected");
    const unexpected = (this.t || (key => key))("errors.unexpected");
    return fallback && (message === unexpected || message === "Unexpected error")
      ? fallback
      : message;
  }

  _apiErrorBody(error) {
    let body = error?.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (_) { body = {}; }
    }
    return body && typeof body === "object" ? body : {};
  }

  _apiErrorCode(error) {
    if (String(error?.message || error) === "lifecycle_request_timeout") return "lifecycle_request_timeout";
    const body = this._apiErrorBody(error);
    return String(body?.code || body?.error || error?.error || error?.code || "");
  }
  async _runHtml5Recovery(endpoint, body = {}) {
    if (!this.hass || this._html5RepairBusy) return null;
    this._html5RepairBusy = true;
    this._html5RepairError = null;
    this._html5RepairMessage = null;
    try {
      const result = await this.hass.callApi("POST", `home_alarm/notifications/html5/${endpoint}`, body);
      const summary = result?.summary || result;
      this._notificationRuntime = summary?.targets || this._notificationRuntime;
      this._html5Candidates = summary?.html5_candidates || this._html5Candidates;
      const t = this.t || ((key) => key);
      this._html5RepairMessage = endpoint === "replace"
        ? t("devices.notificationDevices.html5.feedback.replaced")
        : endpoint === "registration_ready"
          ? t("devices.notificationDevices.html5.feedback.registrationReady")
          : endpoint === "reload" && result?.reloaded
            ? t("devices.notificationDevices.html5.feedback.reloaded")
            : endpoint === "reload"
              ? t("devices.notificationDevices.html5.feedback.reloadUnavailable", { path: result?.manual_path || t("devices.notificationDevices.html5.manualPath") })
              : t("devices.notificationDevices.html5.feedback.rechecked");
      if (this._html5RepairDialog) {
        const deviceId = this._html5RepairDialog.deviceId;
        const runtime = this._notificationRuntime?.[deviceId] || this._html5RepairDialog.runtime;
        this._html5RepairDialog = { ...this._html5RepairDialog, runtime, candidates: runtime?.candidates || this._html5Candidates };
      }
      if (endpoint === "replace") {
        this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
      }
      return result;
    } catch (err) {
      this._html5RepairError = this._apiErrorMessage(err, "HTML5 recovery failed");
      return null;
    } finally {
      this._html5RepairBusy = false;
    }
  }

  async _testHtml5Target(deviceId) {
    if (!this.hass || this._html5RepairBusy) return;
    this._html5RepairBusy = true;
    this._html5RepairError = null;
    this._html5RepairMessage = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/notifications/test_device", { device_id: deviceId, severity: "info" });
      const t = this.t || ((key) => key);
      this._html5RepairMessage = result?.browser_confirmed
        ? t("devices.notificationDevices.html5.feedback.testConfirmed")
        : t("devices.notificationDevices.html5.feedback.testUnconfirmed");
    } catch (err) {
      this._html5RepairError = this._apiErrorMessage(err, (this.t || (key => key))("deviceCapabilities.test.failed"));
    } finally {
      this._html5RepairBusy = false;
    }
  }

  async _adoptHtml5Target(entityId) {
    if (!this.hass || this._html5RepairBusy || !entityId) return;
    this._html5RepairBusy = true;
    this._html5RepairError = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/notifications/html5/adopt", { entity_id: entityId });
      const summary = result?.summary || {};
      this._notificationRuntime = summary.targets || this._notificationRuntime;
      this._html5Candidates = summary.html5_candidates || [];
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (err) {
      this._html5RepairError = this._apiErrorMessage(err);
    } finally {
      this._html5RepairBusy = false;
    }
  }

  _renderNotificationTargetRow(deviceId, dev, { removable = false, removed = false } = {}) {
    const type = this._notificationTargetType(deviceId, dev);
    const isEvent = type === "event_output";
    const service = dev.service || deviceId;
    const html5Runtime = type === "html5_push" ? (this._notificationRuntime?.[deviceId] || {}) : null;
    const removedEntityState = removed && dev.entity_id ? this.hass?.states?.[dev.entity_id] : null;
    const runtimeStatus = String(removed && type === "html5_push"
      ? (removedEntityState ? (removedEntityState.state === "unavailable" ? "temporarily_unavailable" : "available") : "entity_missing")
      : (html5Runtime?.status || "unknown"));
    const available = isEvent ? true : type === "html5_push" ? runtimeStatus === "available" : dev.available === true;
    const icon = ({
      event_output: "mdi:export-variant",
      html5_push: "mdi:web",
      notify_entity: "mdi:message-badge-outline",
      legacy_notify_service: "mdi:bell-outline",
      mobile_app: "mdi:cellphone",
    })[type] || "mdi:bell-outline";
    const capabilityCount = Object.values(dev.capabilities || {}).filter(value => value === "supported").length;
    const removing = this._removingNotificationDevices.has(deviceId);
    const isRubiseApp = this._isRubiseAppTarget(deviceId, dev);
    const isCompanionSecurity = isRubiseApp || this._isOfficialCompanionTarget(deviceId, dev);
    const companionState = isCompanionSecurity ? this._companionSetupState(deviceId, dev) : null;
    const availabilityReason = type === "html5_push" ? String(html5Runtime?.reason || "") : String(dev.availability_reason || "");
    const t = this.t || ((key) => key);
    const removedAt = dev.excluded_at
      ? formatDateTime(dev.excluded_at, {
          language: this.language,
          clockFormat: this.clockFormat,
          timeZone: this.hass?.config?.time_zone,
          fallback: t("devices.notificationDevices.lifecycle.notAvailable"),
        })
      : t("devices.notificationDevices.lifecycle.notAvailable");
    return html`
      <div class="entity-row">
        <ha-icon icon=${icon} style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
        <div class="entity-info">
          <div class="entity-name">${dev.name || deviceId}</div>
          <div class="entity-meta">
            ${isRubiseApp ? html`<span class="badge badge-app">${t("devices.notificationDevices.appLabel")}</span><span class="badge ${companionState.ready ? "badge-managed" : "badge-warn"}" style="margin-left:4px">${t(`devices.notificationDevices.status.${companionState.status}`)}</span><br />` : ""}
            ${isEvent
              ? html`${this._notificationTargetLabel(type)}: ${dev.event_type || (this.t || (k => k))("devices.dialogs.missingEventType")}`
              : html`${this._notificationTargetLabel(type)} · ${dev.entity_id || `notify.${service}`}`
            }
            <span class="badge ${available ? "badge-managed" : "badge-warn"}" style="margin-left:6px">
              ${type === "html5_push" ? this._html5StatusLabel(runtimeStatus) : formatAvailability(available, t)}
            </span>
            ${dev.auto_discovered ? html`<span class="badge badge-muted" style="margin-left:4px">${t("devices.badges.autoDiscovered")}</span>` : ""}
            ${capabilityCount ? html`<span class="badge badge-muted" style="margin-left:4px">${t("notifications.compatibility.capabilityCount", { count: capabilityCount })}</span>` : ""}
          </div>
          ${removed ? html`<div class="field-desc">${t("devices.notificationDevices.lifecycle.removedAt", { time: removedAt })} · ${t("devices.notificationDevices.lifecycle.stableId", { id: deviceId })}</div>` : ""}
          ${companionState ? html`<div class="companion-summary">
            <span>${t("devices.notificationDevices.summary.user", { user: companionState.companion.assigned_user_name || t("devices.notificationDevices.setup.unassigned") })}</span>
            <span>${t("devices.notificationDevices.summary.profile", { profile: t(`devices.notificationDevices.companionSecurity.profiles.${companionState.profile}`) })}</span>
            <span>${t("devices.notificationDevices.summary.delivery", { status: dev.enabled === true ? t("common.enabled") : t("common.disabled") })}</span>
            <span>${t("devices.notificationDevices.summary.secureActions", { status: companionState.companion.secure_action_enabled ? t("devices.notificationDevices.companionSecurity.configured") : t("devices.notificationDevices.companionSecurity.notConfigured") })}</span>
          </div>` : ""}
          ${type === "html5_push" ? html`
            <div class="field-desc">${this._html5StatusReason(html5Runtime)}</div>
            ${html5Runtime?.last_delivery_failure_at ? html`<div class="field-desc">${t("devices.notificationDevices.html5.lastFailure", { time: html5Runtime.last_delivery_failure_at })}</div>` : ""}
          ` : isEvent ? html`
            <div class="field-desc">
              ${t("notifications.compatibility.eventOutputSummary", {
                mode: dev.event_output_mode || dev.output_mode || "routed_target",
                preset: dev.payload_preset || "standard",
              })}
            </div>
          ` : !available ? html`
            <div class="field-desc">
              ${availabilityReason === "subscription_expired"
                ? "This browser push subscription expired. Open Home Assistant in that browser, allow notifications, and register browser push again. The target remains saved."
                : availabilityReason === "entity_unavailable"
                  ? "This notification entity is currently unavailable. Check its integration or re-register the browser subscription. The target remains saved."
                  : availabilityReason === "send_service_missing"
                    ? "Home Assistant's notify send service is unavailable. The target remains saved for when the service returns."
                    : "Home Assistant does not currently expose this notification target. The target remains saved for when it returns."}
            </div>
          ` : ""}
          ${Object.keys(dev.capabilities || {}).length ? html`<details class="notification-details">
            <summary>${t("notifications.compatibility.capabilitiesTitle")}</summary>
            <div class="notification-details-body">
              ${Object.entries(dev.capabilities || {}).map(([capability, support]) => html`<span class="badge badge-muted">${capability.replaceAll("_", " ")}: ${String(support).replaceAll("_", " ")}</span>`)}
            </div>
          </details>` : ""}
        </div>
        <div class="targets-actions">
          ${removed ? html`
            <rubise-button outlined ?disabled=${removing} aria-label=${t("devices.notificationDevices.actions.restore")} @click=${() => this._restoreNotificationDevice(deviceId, dev)}>
              ${removing ? `${t("common.loading")}...` : t("devices.notificationDevices.actions.restore")}
            </rubise-button>            <rubise-button outlined class="danger-btn" ?disabled=${removing} aria-label=${t("devices.notificationDevices.actions.deletePermanently")} @click=${() => this._purgeNotificationDevice(deviceId, dev)}>
              ${t("devices.notificationDevices.actions.deletePermanently")}
            </rubise-button>
          ` : html`
            <rubise-button ?raised=${isCompanionSecurity} ?outlined=${!isCompanionSecurity} icon="mdi:tune-variant" @click=${event => this._openNotificationSetup(deviceId, dev, event.currentTarget)}>
              ${isCompanionSecurity ? t(`devices.notificationDevices.actions.${companionState.configured ? "manage" : "completeSetup"}`) : t("common.edit")}
            </rubise-button>
            ${!isRubiseApp ? html`<span class="field-desc">${t("common.enabled")}</span><ha-switch aria-label=${`${dev.name || deviceId}: ${t("common.enabled")}`} .checked=${dev.enabled === true} ?disabled=${removing} @change=${e => this._patchNotificationDevice(deviceId, { enabled: e.target.checked })}></ha-switch>` : ""}
            <rubise-button outlined icon="mdi:send-check-outline" ?disabled=${!available || dev.enabled !== true} @click=${() => this._openNotificationTest(deviceId, dev)}>${t("deviceCapabilities.actions.test")}</rubise-button>
            ${type === "html5_push" ? html`
              <rubise-button outlined @click=${() => this._openHtml5Repair(deviceId, dev)}>${t("devices.notificationDevices.html5.actions.repair")}</rubise-button>
            ` : isEvent ? html`
              <rubise-button outlined @click=${() => this._openCustomNotificationEvent(deviceId, dev)}>${t("devices.notificationDevices.actions.editEventTarget")}</rubise-button>
            ` : ""}
            ${removable ? html`
              <rubise-button outlined class="danger-btn" ?disabled=${removing} aria-label=${t("devices.notificationDevices.actions.removeFromRubise")} @click=${() => this._removeNotificationDevice(deviceId, dev)}>
                ${removing ? `${t("common.loading")}...` : t("devices.notificationDevices.actions.removeFromRubise")}
              </rubise-button>
            ` : ""}
          `}
        </div>
      </div>
    `;
  }

  _renderNotificationSetupDialog() {
    const dialog = this._notificationSetupDialog;
    if (!dialog) return "";
    const form = this._notificationSetupForm || {};
    const t = this.t || (key => key);
    const setupText = (key, fallback) => {
      const value = t(key);
      return !value || value === key ? fallback : value;
    };
    const type = this._notificationTargetType(dialog.deviceId, dialog.dev);
    const isRubiseApp = this._isRubiseAppTarget(dialog.deviceId, dialog.dev) || dialog.rubiseSetupRequested === true;
    const guidedSetup = isRubiseApp || Boolean(dialog.companion);
    const setupStep = guidedSetup ? Math.max(1, Math.min(3, Number(this._notificationSetupStep || 1))) : 2;
    const languages = Array.isArray(this.supportedPanelLanguages)
      ? this.supportedPanelLanguages
      : Object.keys(this.supportedPanelLanguages || { en: "English" });
    const officialLanguages = languages.filter(item => typeof item === "string" || item?.category !== "fun");
    const funLanguages = languages.filter(item => typeof item !== "string" && item?.category === "fun");
    const renderLanguageOptions = items => items.map(item => {
      const id = typeof item === "string" ? item : item?.id;
      const label = typeof item === "string" ? item : (item?.nativeLabel || item?.label || item?.id);
      return html`<option value=${id} ?selected=${form.language === id}>${label}</option>`;
    });
    const users = Array.isArray(this.config?.users) ? this.config.users : Object.values(this.config?.users || {});
    const securityEnabled = form.usage_profile === "personal";
    const nativeDevices = Array.isArray(dialog.availableNativeDevices) ? dialog.availableNativeDevices : [];
    const readiness = this._notificationReadinessResult;
    const readinessRows = this._readinessCheckRows(readiness).filter(row => (
      securityEnabled
      || ["target_active", "target_enabled", "target_available"].includes(row.key)
      || (form.usage_profile === "shared_alarm_interface" && ["user_assigned", "user_access"].includes(row.key))
    ));
    const profileReady = securityEnabled
      ? readiness?.ready === true
      : form.enabled === true
        && readiness?.checks?.target_active === true
        && readiness?.checks?.target_enabled === true
        && readiness?.checks?.target_available === true
        && (form.usage_profile === "notification_only"
          || (readiness?.checks?.user_assigned === true && readiness?.checks?.user_access === true));

    const deliverySettings = html`
      <div class="setup-grid">
        <label class="setup-field"><span>${t("notifications.notificationLanguage")}</span><select .value=${form.language} @change=${e => this._patchNotificationSetup({ language: e.target.value })}>
          ${officialLanguages.length ? html`<optgroup label=${t("system.officialLanguages")}>${renderLanguageOptions(officialLanguages)}</optgroup>` : ""}
          ${funLanguages.length ? html`<optgroup label=${t("system.funStyles")}>${renderLanguageOptions(funLanguages)}</optgroup>` : ""}
        </select></label>
        <label class="setup-field"><span>${t("notifications.devices.defaultMode")}</span><select .value=${form.notification_mode} @change=${e => this._patchNotificationSetup({ notification_mode: e.target.value })}>
          ${NOTIFICATION_MODES.map(value => html`<option value=${value} ?selected=${String(value) === String(form.notification_mode)}>${t(`notifications.modes.${value}`)}</option>`)}
        </select></label>
        <div class="setup-section">
          <div class="setup-toggle"><div><h3>${t("notifications.devices.severityBehavior.title")}</h3><div class="field-desc">${t("notifications.devices.severityBehavior.description")}</div></div>
            <rubise-button outlined dense @click=${() => this._patchNotificationSetup({ severity_modes: defaultSeverityModes({ notification_mode: form.notification_mode }) })}>${t("notifications.devices.severityBehavior.resetDefaults")}</rubise-button>
          </div>
          <div class="setup-severity-grid" style="margin-top:10px">${NOTIFICATION_SEVERITIES.map(severity => html`<label class="setup-severity-row"><span>${t(`notifications.devices.severity.${severity}`)}</span><select .value=${form.severity_modes?.[severity]} @change=${event => this._patchNotificationSetup({ severity_modes: { ...(form.severity_modes || {}), [severity]: event.target.value } })}>${NOTIFICATION_MODES.map(mode => html`<option value=${mode} ?selected=${String(mode) === String(form.severity_modes?.[severity])}>${t(`notifications.modes.${mode}`)}</option>`)}</select></label>`)}</div>
        </div>
        <label class="setup-field"><span>${t("notifications.devices.receipts.title")}</span><select .value=${form.receipt_tracking} @change=${e => this._patchNotificationSetup({ receipt_tracking: e.target.value })}>
          ${["automatic", "request", "disabled"].map(value => html`<option value=${value} ?selected=${String(value) === String(form.receipt_tracking)}>${t(`notifications.devices.receipts.${value}`)}</option>`)}
        </select></label>
        <label class="setup-field"><span>${t("notifications.devices.platform.override")}</span><select .value=${form.platform_override} @change=${e => this._patchNotificationSetup({ platform_override: e.target.value })}>
          ${["auto", "android", "ios", "unknown"].map(value => html`<option value=${value} ?selected=${String(value) === String(form.platform_override)}>${t(`notifications.devices.platform.${value}`)}</option>`)}
        </select></label>
        <div class="setup-section">
          <h3>${t("notifications.devices.volumeOverride.title")}</h3>
          <div class="setup-toggle"><span>${t("notifications.devices.volumeOverride.allow")}</span><ha-switch .checked=${form.allow_volume_override === true} @change=${e => this._patchNotificationSetup({ allow_volume_override: e.target.checked })}></ha-switch></div>
          ${form.allow_volume_override ? html`<div class="field-desc">${t("notifications.devices.volumeOverride.warning")}</div><div class="setup-check-grid">${NOTIFICATION_SEVERITIES.map(severity => html`<label class="setup-check"><ha-checkbox .checked=${form.override_severities?.[severity] === true} @change=${event => this._patchNotificationSetup({ override_severities: { ...(form.override_severities || {}), [severity]: event.target.checked } })}></ha-checkbox><span>${t(`notifications.devices.severity.${severity}`)}</span></label>`)}</div><label class="setup-field" style="margin-top:10px"><span>${t("notifications.devices.volumeOverride.profile")}</span><select .value=${form.override_profile} @change=${e => this._patchNotificationSetup({ override_profile: e.target.value })}>
            <option value="critical">${t("notifications.devices.volumeOverride.profileCritical")}</option>
            <option value="android_alarm_stream">${t("notifications.devices.volumeOverride.profileAndroidAlarmStream")}</option>
            <option value="ios_critical">${t("notifications.devices.volumeOverride.profileIosCritical")}</option>
          </select></label>` : ""}
        </div>
        <div class="setup-section">
          <h3>${t("notifications.escalation")}</h3>
          <div class="setup-toggle"><span>${t("notifications.escalationHelp")}</span><ha-switch .checked=${form.escalation_enabled === true} @change=${e => this._patchNotificationSetup({ escalation_enabled: e.target.checked })}></ha-switch></div>
          ${form.escalation_enabled ? html`<div class="setup-grid">
            <label class="setup-field"><span>${t("notifications.repeatInterval")}</span><input type="number" min="10" max="3600" .value=${String(form.escalation_interval)} @change=${e => this._patchNotificationSetup({ escalation_interval: e.target.value })}></label>
            <label class="setup-field"><span>${t("notifications.maxRepeats")}</span><input type="number" min="0" max="100" .value=${String(form.escalation_repeats)} @change=${e => this._patchNotificationSetup({ escalation_repeats: e.target.value })}></label>
            <label class="setup-field"><span>${t("notifications.escalationOverride")}</span><select .value=${form.escalation_mode || ""} @change=${e => this._patchNotificationSetup({ escalation_mode: e.target.value })}><option value="">${t("devices.notificationDevices.setup.useDeviceDefault")}</option>${NOTIFICATION_MODES.map(mode => html`<option value=${mode} ?selected=${String(mode) === String(form.escalation_mode || "")}>${t(`notifications.modes.${mode}`)}</option>`)}</select></label>
          </div>` : ""}
        </div>
      </div>
    `;

    return html`
      <rubise-dialog open icon="mdi:bell-outline" @closed=${this._closeNotificationSetup}>
        <h2 slot="heading">${isRubiseApp ? t("devices.notificationDevices.setup.appTitle") : t("devices.notificationDevices.setup.title")}</h2>
        <div class="setup-dialog">
          <div class="field-desc">${dialog.dev?.name || dialog.deviceId} · ${this._notificationTargetLabel(type)}</div>
          ${guidedSetup ? html`<div class="setup-steps" role="list" aria-label=${t("devices.notificationDevices.setup.progressLabel")}>
            ${[
              [1, t("devices.notificationDevices.setup.identityStep")],
              [2, t("devices.notificationDevices.setup.alertsStep")],
              [3, t("devices.notificationDevices.setup.reviewStep")],
            ].map(([number, label]) => html`<div role="listitem" data-step=${number} class="setup-step ${setupStep === number ? "active" : setupStep > number ? "complete" : ""}"><span>${label}</span></div>`)}
          </div>` : ""}
          <div class="dialog-content">
            ${this._notificationSetupError ? html`<ha-alert alert-type="error">${this._notificationSetupError}</ha-alert>` : ""}
            ${this._notificationSetupVerified ? html`<ha-alert alert-type=${profileReady ? "success" : "warning"}>${profileReady ? t("devices.notificationDevices.setup.verifiedReady") : t("devices.notificationDevices.setup.verifiedAttention")}</ha-alert>` : ""}
            <div class="setup-grid">
              ${(!guidedSetup || setupStep === 2) ? html`<div class="setup-section setup-toggle">
                <div><h3>${t("devices.notificationDevices.setup.delivery")}</h3><div class="field-desc">${t("devices.notificationDevices.setup.deliveryHelp")}</div></div>
                <ha-switch .checked=${form.enabled === true} @change=${e => this._patchNotificationSetup({ enabled: e.target.checked })}></ha-switch>
              </div>` : ""}

              ${dialog.companion && (!guidedSetup || setupStep === 1) ? html`
                <div class="setup-section">
                  <h3>${t("devices.notificationDevices.setup.essentials")}</h3>
                  <div class="setup-essentials-grid">
                    ${isRubiseApp && nativeDevices.length ? html`<div class="setup-registration-block">
                      <label class="setup-registration-control"><span>${setupText("devices.notificationDevices.setup.appRegistration", "App registration")}</span><select .value=${form.mobile_device_id || ""} @change=${e => this._patchNotificationSetup({ mobile_device_id: e.target.value })}>
                        <option value="">${setupText("devices.notificationDevices.setup.selectAppRegistration", "Choose an app registration")}</option>
                        ${nativeDevices.map(item => html`<option value=${item.mobile_device_id} ?selected=${String(item.mobile_device_id) === String(form.mobile_device_id || "")}>${this._registrationDisplayName(item)} · ${item.short_id || String(item.mobile_device_id).slice(-8)} · ${t(`devices.notificationDevices.registrations.status.${this._registrationStatusKey(item)}`)} · ${item.app_version || "—"} · ${this._registrationTimestamp(item.last_seen_at)}</option>`)}
                        </select>
                        <small class="setup-registration-help">${setupText("devices.notificationDevices.setup.appRegistrationHelp", "Choose the registration ID shown by the RUBISE App on the device you are setting up.")}</small>
                      </label>
                    </div>` : ""}
                    <label class="setup-field setup-identity-field"><span>${t("devices.notificationDevices.setup.assignedUser")}</span><select .value=${form.assigned_user_id || ""} @change=${e => this._patchNotificationSetup({ assigned_user_id: e.target.value })}>
                      <option value="" ?selected=${!form.assigned_user_id}>${t("devices.notificationDevices.setup.unassigned")}</option>
                      ${users.map(user => html`<option value=${user.id} ?selected=${String(form.assigned_user_id || "") === String(user.id)}>${user.name}</option>`)}
                    </select></label>
                    <label class="setup-field setup-identity-field"><span>${t("devices.notificationDevices.setup.usageProfile")}</span><select .value=${form.usage_profile || "personal"} @change=${e => { const profile = e.target.value; this._patchNotificationSetup({ usage_profile: profile, secure_action_enabled: profile === "personal", default_policy: profile === "personal" ? "secure_device" : profile === "shared_alarm_interface" ? "rubise_pin" : "inherit", pin_fallback: false, action_overrides: {} }); }}>
                      ${["personal", "shared_alarm_interface", "notification_only"].map(value => html`<option value=${value} ?selected=${form.usage_profile === value}>${t(`devices.notificationDevices.companionSecurity.profiles.${value}`)}</option>`)}
                    </select></label>
                  </div>
                  <div class="field-desc" style="margin-top:12px">${form.usage_profile === "personal" ? t("credentialManager.companion.secureApprovalHelp") : t(`devices.notificationDevices.companionSecurity.profiles.${form.usage_profile || "notification_only"}`)}</div>
                </div>
              ` : ""}
              ${dialog.companion && (!guidedSetup || setupStep === 3) ? html`
                <div class="setup-section">
                  <div class="setup-toggle"><div><h3>${t("devices.notificationDevices.setup.readiness")}</h3><div class="field-desc">${securityEnabled ? t("devices.notificationDevices.setup.readinessHelp") : t("devices.notificationDevices.setup.deliveryReadinessHelp")}</div></div>${this._notificationSetupVerified ? html`<rubise-button outlined ?disabled=${this._notificationReadinessBusy} @click=${() => this._checkNotificationReadiness()}>${this._notificationReadinessBusy ? t("common.loading") : t("credentialManager.companion.check")}</rubise-button>` : ""}</div>
                  ${readinessRows.length ? html`<div class="readiness-list">${readinessRows.map(row => html`<div class="readiness-item ${row.passed ? "pass" : "fail"}"><ha-icon icon=${row.passed ? "mdi:check-circle" : "mdi:alert-circle-outline"}></ha-icon><div><strong>${t(`devices.notificationDevices.readinessChecks.${row.key}.label`)}</strong>${!row.passed ? html`<div class="field-desc">${t(`devices.notificationDevices.readinessChecks.${row.key}.help`)}</div>` : ""}</div></div>`)}</div>` : html`<div class="field-desc" style="margin-top:10px">${t("devices.notificationDevices.setup.readinessNotChecked")}</div>`}
                </div>
              ` : ""}

              ${(!guidedSetup || setupStep === 2) ? html`<details class="setup-advanced" ?open=${!isRubiseApp}>
                <summary>${t("devices.notificationDevices.setup.advanced")}</summary>
                <div class="setup-advanced-body">
                  ${deliverySettings}
                </div>
              </details>` : ""}
            </div>
          </div>
        </div>
        <rubise-button slot="secondaryAction" ?disabled=${this._notificationSetupBusy} @click=${this._closeNotificationSetup}>${this._notificationSetupVerified ? t("common.close") : t("common.cancel")}</rubise-button>
        ${guidedSetup && setupStep > 1 && !this._notificationSetupVerified ? html`<rubise-button slot="secondaryAction" outlined ?disabled=${this._notificationSetupBusy} @click=${() => { this._notificationSetupStep = setupStep - 1; this._notificationSetupError = null; }}>${t("devices.notificationDevices.setup.previous")}</rubise-button>` : ""}
        ${guidedSetup && setupStep < 3 ? html`<rubise-button slot="primaryAction" raised ?disabled=${this._notificationSetupBusy} @click=${() => {
          if (setupStep === 1 && !this._notificationSetupIsValid(form, isRubiseApp)) return;
          this._notificationSetupError = null;
          this._notificationSetupStep = setupStep + 1;
        }}>${t("devices.notificationDevices.setup.next")}</rubise-button>` : ""}
        ${this._notificationSetupVerified && (isRubiseApp || dialog.companion) ? html`<rubise-button slot="secondaryAction" outlined icon="mdi:send-check-outline" ?disabled=${!form.enabled || dialog.dev?.available !== true} @click=${() => { const latest = this._notificationSetupDialog; this._notificationSetupDialog = null; this._openNotificationTest(latest.deviceId, latest.dev); }}>${t("devices.notificationDevices.setup.sendTest")}</rubise-button>` : ""}
        ${(!guidedSetup || setupStep === 3) ? html`<rubise-button slot="primaryAction" raised ?disabled=${this._notificationSetupBusy} @click=${this._saveNotificationSetup}>${this._notificationSetupBusy ? t("devices.notificationDevices.setup.savingAndVerifying") : (isRubiseApp || dialog.companion) ? t("devices.notificationDevices.setup.saveAndVerify") : t("common.save")}</rubise-button>` : ""}
      </rubise-dialog>`;
  }

  _renderNotificationTestDialog() {
    const dialog = this._notificationTestDialog;
    if (!dialog) return "";
    const t = this.t || (key => key);
    return html`<rubise-dialog open icon="mdi:send-check-outline" @closed=${() => { if (!this._notificationTestBusy) this._notificationTestDialog = null; }}>
      <h2 slot="heading">${t("devices.notificationDevices.setup.testTitle")}</h2>
      <div class="setup-dialog">
        <p class="field-desc">${dialog.dev?.name || dialog.deviceId}</p>
        <label class="setup-field"><span>${t("devices.notificationDevices.setup.testKind")}</span><select .value=${dialog.testKind || "plain"} @change=${e => { this._notificationTestDialog = { ...dialog, testKind: e.target.value }; }}>
          <option value="plain">${t("devices.notificationDevices.setup.testPlain")}</option>
          <option value="actionable">${t("devices.notificationDevices.setup.testActionable")}</option>
        </select><small>${dialog.testKind === "actionable" ? t("devices.notificationDevices.setup.testActionableHelp") : t("devices.notificationDevices.setup.testPlainHelp")}</small></label>
        <label class="setup-field"><span>${t("devices.notificationDevices.setup.testSeverity")}</span><select .value=${dialog.severity} @change=${e => { this._notificationTestDialog = { ...dialog, severity: e.target.value }; }}>
          ${NOTIFICATION_SEVERITIES.map(value => html`<option value=${value} ?selected=${String(value) === String(dialog.severity)}>${t(`notifications.devices.severity.${value}`)}</option>`)}
        </select></label>
        ${this._notificationTestResult ? html`<ha-alert class="test-result" alert-type=${this._notificationTestResult.warning ? "warning" : this._notificationTestResult.ok ? "success" : "error"}>
          ${this._notificationTestResult.message}
          ${this._notificationTestResult.turnedOff ? html`<rubise-button slot="action" @click=${this._turnOnNotifications}>${t("common.enable")}</rubise-button>` : ""}
        </ha-alert>` : ""}
        ${this._notificationTestResult?.result ? html`<div class="setup-section" style="margin-top:12px"><div class="setup-grid">
          <div><strong>${t("devices.notificationDevices.setup.transport")}</strong><div class="field-desc">${this._notificationTestResult.result.transport || "-"}</div></div>
          <div><strong>${t("devices.notificationDevices.setup.receipt")}</strong><div class="field-desc">${this._notificationTestResult.result.receipt_state || "-"}</div></div>
          <div><strong>${t("devices.notificationDevices.setup.effectiveMode")}</strong><div class="field-desc">${this._notificationTestResult.result.policy?.mode || "-"}</div></div>
          <div><strong>${t("devices.notificationDevices.setup.overrideApplied")}</strong><div class="field-desc">${this._notificationTestResult.result.policy?.override ? t("common.yes") : t("common.no")}</div></div>
        </div></div>` : ""}
        <div class="dialog-actions"><rubise-button ?disabled=${this._notificationTestBusy} @click=${() => { this._notificationTestDialog = null; }}>${t("common.close")}</rubise-button><rubise-button raised ?disabled=${this._notificationTestBusy} @click=${this._runNotificationTest}>${this._notificationTestBusy ? t("common.loading") : t("devices.notificationDevices.setup.sendTest")}</rubise-button></div>
      </div>
    </rubise-dialog>`;
  }

  _renderHtml5RepairDialog() {
    const dialog = this._html5RepairDialog;
    if (!dialog) return "";
    const runtime = dialog.runtime || {};
    const candidates = Array.isArray(dialog.candidates) ? dialog.candidates : [];
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:wrench-outline" @closed=${this._closeHtml5Repair}>
        <h2 slot="heading">${t("devices.notificationDevices.html5.repair.title")}</h2>
        <div class="dialog-body" style="width:min(720px,calc(100vw - 48px));max-width:100%;box-sizing:border-box">
          <p class="field-desc">${dialog.dev?.name || dialog.deviceId}</p>
          <ha-alert alert-type=${runtime.status === "available" ? "success" : "warning"}>
            <strong>${this._html5StatusLabel(runtime.status)}</strong><br />
            ${this._html5StatusReason(runtime)}
          </ha-alert>

          <div class="intro-card" style="margin-top:16px">
            <strong>${t("devices.notificationDevices.html5.repair.stepsTitle")}</strong>
            <ol>
              <li>${t("devices.notificationDevices.html5.repair.stepOpen")}</li>
              <li>${t("devices.notificationDevices.html5.repair.stepRegister")}</li>
              <li>${t("devices.notificationDevices.html5.repair.stepRecheck")}</li>
            </ol>
            ${t("devices.notificationDevices.html5.repair.manualPath", { path: t("devices.notificationDevices.html5.manualPath") })}
          </div>

          <div class="form-field" style="margin-top:16px">
            <label>${t("devices.notificationDevices.html5.repair.endpoint")}</label>
            <select .value=${this._html5ReplacementEntityId} @change=${event => { this._html5ReplacementEntityId = event.target.value; }}>
              <option value="">${t("devices.notificationDevices.html5.repair.chooseReplacement")}</option>
              ${candidates.map(candidate => html`
                <option value=${candidate.entity_id} ?selected=${String(candidate.entity_id) === String(this._html5ReplacementEntityId)}>${candidate.name} · ${candidate.available ? t("devices.notificationDevices.html5.candidates.available") : candidate.reason}</option>
              `)}
            </select>
            <div class="field-desc">${t("devices.notificationDevices.html5.repair.preserveReferences")}</div>
          </div>

          ${this._html5RepairError ? html`<ha-alert alert-type="error">${this._html5RepairError}</ha-alert>` : ""}
          ${this._html5RepairMessage ? html`<ha-alert alert-type="success">${this._html5RepairMessage}</ha-alert>` : ""}

          <div class="dialog-actions" style="flex-wrap:wrap">
            <rubise-button @click=${this._closeHtml5Repair} ?disabled=${this._html5RepairBusy}>${t("common.close")}</rubise-button>
            <rubise-button outlined @click=${() => this._runHtml5Recovery("registration_ready", { target_id: dialog.deviceId })} ?disabled=${this._html5RepairBusy}>${t("devices.notificationDevices.html5.actions.registrationReady")}</rubise-button>
            <rubise-button outlined @click=${() => this._runHtml5Recovery("recheck")} ?disabled=${this._html5RepairBusy}>${t("devices.notificationDevices.html5.actions.recheck")}</rubise-button>
            ${runtime.reload_available ? html`<rubise-button outlined @click=${() => this._runHtml5Recovery("reload", { target_id: dialog.deviceId })} ?disabled=${this._html5RepairBusy}>${t("devices.notificationDevices.html5.actions.reload")}</rubise-button>` : ""}
            <rubise-button outlined @click=${() => this._testHtml5Target(dialog.deviceId)} ?disabled=${this._html5RepairBusy || runtime.status !== "available" || dialog.dev?.enabled !== true}>${t("devices.notificationDevices.html5.actions.sendTest")}</rubise-button>
            <rubise-button raised @click=${() => this._runHtml5Recovery("replace", { target_id: dialog.deviceId, replacement_entity_id: this._html5ReplacementEntityId })} ?disabled=${this._html5RepairBusy || !this._html5ReplacementEntityId}>${t("devices.notificationDevices.html5.actions.useReplacement")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _registrationDisplayName(row) {
    return String(row?.display_name || row?.reported_device_name || row?.mobile_device_id || "RUBISE App");
  }

  _registrationStatusKey(row) {
    return ["pending", "active", "signed_out", "disabled", "revoked"].includes(row?.status)
      ? row.status : "pending";
  }

  _registrationTimestamp(value) {
    const t = this.t || (key => key);
    return value ? formatDateTime(value, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      fallback: t("devices.notificationDevices.lifecycle.notAvailable"),
    }) : t("devices.notificationDevices.lifecycle.notAvailable");
  }

  _registrationRelativeTimestamp(value) {
    const parsed = Date.parse(value || "");
    if (!Number.isFinite(parsed)) return this._registrationTimestamp(value);
    const elapsedSeconds = Math.max(0, Math.round((Date.now() - parsed) / 1000));
    const [amount, unit] = elapsedSeconds < 60
      ? [-elapsedSeconds, "second"]
      : elapsedSeconds < 3600
        ? [-Math.floor(elapsedSeconds / 60), "minute"]
        : elapsedSeconds < 86400
          ? [-Math.floor(elapsedSeconds / 3600), "hour"]
          : [-Math.floor(elapsedSeconds / 86400), "day"];
    try {
      return new Intl.RelativeTimeFormat(this.language || undefined, { numeric: "auto" }).format(amount, unit);
    } catch (_) {
      return this._registrationTimestamp(value);
    }
  }

  _registrationPresentationStatus(row) {
    const status = this._registrationStatusKey(row);
    if (row?.takeover_pending === true) return "needsAttention";
    if (status === "pending") return "setupRequired";
    if (status === "signed_out") return "signedOut";
    if (status === "disabled") return "disabled";
    if (status === "revoked") return "revoked";
    const linked = this._registrationTarget(row);
    if (!linked) {
      return status === "active"
        && (row?.effective_role || row?.usage_profile) === "shared_alarm_interface"
        ? "ready" : "needsAttention";
    }
    if (linked.dev?.available !== true) return "offline";
    return linked.dev?.enabled === true ? "ready" : "needsAttention";
  }

  _registrationTarget(row) {
    const targetId = String(row?.native_target_id || "");
    const dev = this.config?.notifications?.devices?.[targetId];
    return targetId && row?.link_verified === true && dev?.lifecycle_state !== "excluded"
      ? { targetId, dev }
      : null;
  }

  // The device a revoked phone took notifications over from, while it is
  // still excluded or switched off. Bringing it back uses the normal restore
  // (with its preview) or the normal enable switch.
  _replacedTargetOffer(row) {
    const targetId = String(row?.replaced_target_id || "");
    const dev = targetId ? this.config?.notifications?.devices?.[targetId] : null;
    if (!dev) return null;
    if (dev.lifecycle_state === "excluded") return { targetId, dev, action: "restore" };
    if (dev.enabled !== true) return { targetId, dev, action: "enable" };
    return null;
  }

  _registrationTargetCandidates(row) {
    const devices = this.config?.notifications?.devices || {};
    const eligible = new Set(Array.isArray(row?.eligible_target_ids) ? row.eligible_target_ids : []);
    return [...eligible].map(targetId => {
      const summary = (this._companionDevices || []).find(item => item?.target_id === targetId);
      const dev = devices[targetId] || (summary ? {
        name: summary.display_name,
        enabled: summary.enabled === true,
        available: summary.available === true,
        lifecycle_state: summary.lifecycle_state || "active",
        target_type: "rubise_native_app",
        service: "mobile_app",
        rubise_mobile_device_id: summary.rubise_mobile_device_id,
        rubise_mobile_status: summary.rubise_mobile_status || row?.status || "pending",
        settings: {},
        escalation: {},
      } : null);
      if (!dev || dev.lifecycle_state === "excluded" || this._notificationTargetType(targetId, dev) !== "mobile_app") return null;
      const companion = this._companionForTarget(targetId, dev) || summary;
      return !companion?.rubise_mobile_device_id || companion.rubise_mobile_device_id === row?.mobile_device_id
        ? [targetId, dev] : null;
    }).filter(Boolean);
  }
  _toggleRegistrationSelection(deviceId, selected) {
    const next = new Set(this._registrationSelection || []);
    if (selected) next.add(deviceId); else next.delete(deviceId);
    this._registrationSelection = next;
  }

  async _ensureRegistrationSetupTarget(row) {
    if (!this.hass || !row?.mobile_device_id) return null;
    this._registrationBusy = new Set([...this._registrationBusy, row.mobile_device_id]);
    this._registrationError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/mobile_app_devices/ensure_setup_target", {
        mobile_device_id: row.mobile_device_id,
      });
      this._companionDevices = Array.isArray(response?.devices) ? response.devices : this._companionDevices;
      this._mobileAppDevices = Array.isArray(response?.mobile_devices) ? response.mobile_devices : this._mobileAppDevices;
      try {
        await this._reconcileNotificationSetupConfig();
      } catch (_) {
        // The ensure call already persisted the setup target. Continue with
        // the returned catalog if the panel snapshot is still catching up.
      }
      if (Number(response?.sync?.revision) > 0) {
        this._mobileSetupRevision = Number(response.sync.revision);
      }
      const catalogRow = (this._mobileAppDevices || []).find(item => (
        item?.mobile_device_id === row.mobile_device_id
      )) || row;
      const targetId = String(response?.target_id || catalogRow?.native_target_id || "");
      const stored = this.config?.notifications?.devices?.[targetId];
      const dev = stored && stored.lifecycle_state !== "excluded"
        ? stored
        : (response?.target && targetId ? response.target : null);
      return { row: catalogRow, targetId, dev };
    } catch (error) {
      this._registrationError = this._apiErrorMessage(
        error,
        (this.t || (key => key))("devices.notificationDevices.registrations.noTarget"),
      );
      await this._loadMobileAppDevices({ force: true });
      return null;
    } finally {
      this._registrationBusy = new Set([...this._registrationBusy].filter(id => id !== row.mobile_device_id));
    }
  }

  async _openRegistrationSetup(row, targetId = "") {
    const linked = this._registrationTarget(row);
    if (linked) {
      this._openNotificationSetup(linked.targetId, linked.dev, null, row);
      this._patchNotificationSetup({ mobile_device_id: row.mobile_device_id });
      return;
    }
    let candidates = this._registrationTargetCandidates(row);
    if (!candidates.length) {
      this._registrationError = null;
      await this._loadMobileAppDevices({ force: true });
      const ensured = await this._ensureRegistrationSetupTarget(row);
      if (!ensured) return;
      row = ensured.row || row;
      if (ensured.targetId && ensured.dev) {
        this._registrationDialog = null;
        this._openNotificationSetup(ensured.targetId, ensured.dev, null, row);
        this._patchNotificationSetup({ mobile_device_id: row.mobile_device_id });
        return;
      }
      candidates = this._registrationTargetCandidates(row);
    }
    const selected = targetId
      ? candidates.find(([candidateId]) => candidateId === targetId)
      : candidates.length === 1 ? candidates[0] : null;
    if (selected) {
      this._registrationDialog = null;
      this._openNotificationSetup(selected[0], selected[1], null, row);
      this._patchNotificationSetup({ mobile_device_id: row.mobile_device_id });
      return;
    }
    if (!candidates.length) {
      this._registrationError = (this.t || (key => key))("devices.notificationDevices.registrations.noTarget");
      return;
    }
    this._registrationDialog = {
      kind: "select_target",
      row,
      targetId: candidates[0][0],
      candidates,
    };
  }

  async _approveRegistrationWithoutNotifications(row) {
    const request = row?.role_request;
    if (!this.hass || !row?.mobile_device_id
      || request?.status !== "pending_approval"
      || request?.requested_role !== "shared_alarm_interface"
      || this._registrationBusy.has(row.mobile_device_id)) return false;
    this._registrationBusy = new Set([...this._registrationBusy, row.mobile_device_id]);
    this._registrationError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/companion_devices/setup", {
        target_id: "",
        mobile_device_id: row.mobile_device_id,
        base_revision: this._mobileSetupBaseRevision(),
        confirmed: true,
        base_state: {},
        notification: {},
        security: {
          assigned_user_id: null,
          usage_profile: "shared_alarm_interface",
          secure_action_enabled: false,
          default_policy: "rubise_pin",
          pin_fallback: false,
          action_overrides: {},
        },
        role_request_id: request.request_id,
      });
      const registration = response?.registration;
      if (registration?.mobile_device_id !== row.mobile_device_id
        || registration?.status !== "active"
        || registration?.usage_profile !== "shared_alarm_interface"
        || registration?.assigned_user_id
        || registration?.native_target_id) {
        throw new Error("companion_setup_verification_failed");
      }
      this._adoptMobileSetupRevision(response);
      this._mobileAppDevices = Array.isArray(response?.mobile_devices)
        ? response.mobile_devices : this._mobileAppDevices;
      this._registrationFeedback = { action: "approve_targetless_panel", count: 1 };
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
      return true;
    } catch (error) {
      this._adoptMobileSetupRevision(this._apiErrorBody(error));
      this._registrationError = this._apiErrorMessage(
        error,
        (this.t || (key => key))("devices.notificationDevices.registrations.manageFailed"),
      );
      await this._loadMobileAppDevices({ force: true });
      return false;
    } finally {
      this._registrationBusy = new Set(
        [...this._registrationBusy].filter(id => id !== row.mobile_device_id),
      );
    }
  }
  _openRegistrationAlias(row) {
    this._registrationDialog = {
      kind: "alias",
      row,
      alias: String(row?.admin_alias || ""),
    };
  }

  _openRegistrationRevoke(rows) {
    const values = (Array.isArray(rows) ? rows : [rows]).filter(Boolean);
    if (!values.length) return;
    this._registrationDialog = { kind: "revoke", rows: values };
  }

  _openRegistrationForget(rows) {
    const values = (Array.isArray(rows) ? rows : [rows]).filter(Boolean);
    if (!values.length) return;
    this._registrationDialog = { kind: "forget", rows: values };
  }

  _openRegistrationTakeover(row, decision) {
    if (!row?.takeover_pending || !["approve_takeover", "reject_takeover"].includes(decision)) return;
    this._registrationDialog = { kind: decision, row };
  }

  async _denyRegistrationRole(row) {
    if (row?.role_request?.status !== "pending_approval") return;
    const t = this.t || (key => key);
    if (!await rubiseConfirm(this, t("devices.notificationDevices.registrations.denyRoleConfirm", {
      role: t(`devices.notificationDevices.companionSecurity.profiles.${row.role_request.requested_role}`),
    }))) return;
    await this._manageRegistrations("deny_role_request", row, { confirmed: true });
  }

  async _manageRegistrations(action, rows, { alias = undefined, confirmed = false } = {}) {
    const values = (Array.isArray(rows) ? rows : [rows]).filter(Boolean);
    const ids = values.map(row => row.mobile_device_id);
    if (!this.hass || !ids.length || ids.some(id => this._registrationBusy.has(id))) return false;
    this._registrationBusy = new Set([...this._registrationBusy, ...ids]);
    this._registrationError = null;
    this._registrationFeedback = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/mobile_app_devices/manage", {
        action,
        mobile_device_ids: ids,
        ...(action === "deny_role_request" ? {
          role_request_id: values[0].role_request?.request_id,
          base_security_epoch: values[0].security_epoch,
        } : {}),
        ...(alias !== undefined ? { alias } : {}),
        ...(confirmed ? { confirmed: true } : {}),
      });
      this._companionDevices = Array.isArray(response?.devices) ? response.devices : this._companionDevices;
      this._mobileAppDevices = Array.isArray(response?.mobile_devices) ? response.mobile_devices : this._mobileAppDevices;
      const valid = new Set((this._mobileAppDevices || []).filter(row => row.status === "pending" && !row.native_target_id).map(row => row.mobile_device_id));
      this._registrationSelection = new Set([...this._registrationSelection].filter(id => valid.has(id)));
      this._registrationFeedback = { action, count: Number(response?.affected || ids.length) };
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
      return true;
    } catch (error) {
      this._registrationError = this._apiErrorMessage(error, (this.t || (key => key))("devices.notificationDevices.registrations.manageFailed"));
      await this._loadCompanionDevices();
      return false;
    } finally {
      this._registrationBusy = new Set([...this._registrationBusy].filter(id => !ids.includes(id)));
    }
  }

  async _setSosButton(row, enable) {
    if (!enable) return this._manageRegistrations("sos_button_off", row);
    if (row?.sos_button_eligible !== true) return false;
    const t = this.t || (key => key);
    if (!await rubiseConfirm(this, t("devices.notificationDevices.registrations.sosButton.confirm"))) return false;
    return this._manageRegistrations("sos_button_on", row, { confirmed: true });
  }

  _renderSosButtonControl(row, busy) {
    if (row?.sos_button_eligible !== true) return "";
    const t = this.t || (key => key);
    const enabled = row.sos_button_enabled === true;
    const hidden = enabled && this.config?.security?.sos?.enabled !== true;
    return html`
      <div class="registration-actions">
        <div class="entity-info">
          <div class="entity-name">${t("devices.notificationDevices.registrations.sosButton.title")}: ${enabled ? t("common.enabled") : t("common.disabled")}</div>
          <div class="field-desc">${t("devices.notificationDevices.registrations.sosButton.limit")}</div>
          ${hidden ? html`<div class="field-desc">${t("devices.notificationDevices.registrations.sosButton.hiddenUntilOn")}</div>` : ""}
        </div>
        <rubise-button outlined ?disabled=${busy} @click=${() => this._setSosButton(row, !enabled)}>${t(enabled ? "deviceCapabilities.capabilities.turnOff" : "deviceCapabilities.capabilities.turnOn")}</rubise-button>
      </div>
    `;
  }

  async _submitRegistrationDialog() {
    const dialog = this._registrationDialog;
    if (!dialog) return;
    if (dialog.kind === "select_target") {
      this._openRegistrationSetup(dialog.row, dialog.targetId);
      return;
    }
    const action = ["forget", "approve_takeover", "reject_takeover"].includes(dialog.kind)
      ? dialog.kind
      : "revoke";
    const ok = dialog.kind === "alias"
      ? await this._manageRegistrations("set_alias", dialog.row, { alias: dialog.alias })
      : await this._manageRegistrations(action, dialog.rows || dialog.row, { confirmed: true });
    if (ok) this._registrationDialog = null;
  }

  async _saveRegistrationSettings(inactiveDays, retentionDays) {
    if (!this.hass || this._registrationSettingsBusy) return;
    const t = this.t || (key => key);
    const nextInactiveDays = Number(inactiveDays);
    const nextRetentionDays = Number(retentionDays);
    this._registrationSettingsBusy = true;
    this._registrationError = null;
    try {
      const currentInactiveDays = Number(this._registrationSettings?.inactive_days || 10);
      if (nextInactiveDays < currentInactiveDays) {
        const preview = await this.hass.callApi(
          "GET",
          `home_alarm/mobile_app_devices/registration_settings?inactive_days=${encodeURIComponent(nextInactiveDays)}`,
        );
        const affected = Number(preview?.preview?.affected || 0);
        if (affected > 0 && !await rubiseConfirm(this, t("devices.notificationDevices.registrations.retentionConfirm", { count: affected, days: nextInactiveDays }))) {
          return;
        }
      }
      const response = await this.hass.callApi(
        "POST",
        "home_alarm/mobile_app_devices/registration_settings",
        {
          inactive_days: nextInactiveDays,
          revoked_retention_days: nextRetentionDays,
          confirmed: true,
        },
      );
      this._registrationSettings = response?.settings || this._registrationSettings;
      await this._loadMobileAppDevices({ force: true });
    } catch (error) {
      this._registrationError = this._apiErrorMessage(error, t("devices.notificationDevices.registrations.manageFailed"));
    } finally {
      this._registrationSettingsBusy = false;
      this._registrationHistoryPage = 0;
    }
  }
  async _cleanupHaAppDevices() {
    if (!this.hass || this._haCleanupBusy) return;
    const t = this.t || (key => key);
    this._haCleanupBusy = true;
    this._haCleanupMessage = "";
    this._registrationError = null;
    try {
      const preview = await this.hass.callApi("GET", "home_alarm/mobile_app_devices/ha_cleanup");
      const stale = Array.isArray(preview?.stale) ? preview.stale : [];
      if (!stale.length) {
        this._haCleanupMessage = t("devices.notificationDevices.registrations.haCleanupNone");
        return;
      }
      const names = stale.map(item => item.device_name || item.entry_id).join(", ");
      if (!await rubiseConfirm(this, t("devices.notificationDevices.registrations.haCleanupConfirm", { count: stale.length, names }))) return;
      const result = await this.hass.callApi("POST", "home_alarm/mobile_app_devices/ha_cleanup", { confirmed: true });
      const removed = Array.isArray(result?.removed) ? result.removed.length : 0;
      this._haCleanupMessage = t("devices.notificationDevices.registrations.haCleanupDone", { count: removed });
    } catch (error) {
      this._registrationError = this._apiErrorMessage(error, t("devices.notificationDevices.registrations.manageFailed"));
    } finally {
      this._haCleanupBusy = false;
    }
  }

  _renderRegistrationCard(row, { revoked = false } = {}) {
    const t = this.t || (key => key);
    const status = this._registrationStatusKey(row);
    const presentationStatus = this._registrationPresentationStatus(row);
    const busy = this._registrationBusy.has(row.mobile_device_id);
    const linked = this._registrationTarget(row);
    const selectable = status === "pending" && !row.native_target_id;
    const setupRequired = presentationStatus === "setupRequired";
    const needsSetup = setupRequired || (status === "active" && !linked);
    const showPrimaryCta = setupRequired
      || presentationStatus === "needsAttention"
      || presentationStatus === "offline"
      || (status === "active" && !!linked);
    const primaryLabel = needsSetup
      ? t("devices.notificationDevices.actions.completeSetup")
      : t("devices.notificationDevices.registrations.manageTarget");
    const notificationReady = linked?.dev?.enabled === true && linked?.dev?.available === true;
    return html`
      <article class="registration-card" aria-busy=${busy}>
        <div class="registration-head">
          ${selectable ? html`<label class="registration-select"><input type="checkbox" aria-label=${t("devices.notificationDevices.registrations.select", { name: this._registrationDisplayName(row) })} .checked=${this._registrationSelection.has(row.mobile_device_id)} ?disabled=${busy} @change=${event => this._toggleRegistrationSelection(row.mobile_device_id, event.target.checked)}></label>` : html`<ha-icon icon=${row.platform === "ios" ? "mdi:apple-ios" : "mdi:android"} style="color:var(--rubise-accent-text);--mdc-icon-size:30px"></ha-icon>`}
          <div class="entity-info">
            <div class="entity-name">${this._registrationDisplayName(row)}</div>
            <div class="entity-meta"><span class="badge badge-app">${t("devices.notificationDevices.appLabel")}</span><span class="badge ${presentationStatus === "ready" ? "badge-managed" : presentationStatus === "revoked" || presentationStatus === "disabled" ? "badge-muted" : "badge-warn"}" style="margin-left:4px">${presentationStatus === "revoked" ? t("devices.notificationDevices.registrations.status.revoked") : t(`devices.notificationDevices.registrations.${presentationStatus}`)}</span></div>
            ${row.admin_alias ? html`<div class="field-desc">${t("devices.notificationDevices.registrations.reportedName", { name: row.reported_device_name })}</div>` : ""}
          </div>
        </div>
        <div class="registration-meta">
          <span>${t("devices.notificationDevices.registrations.platformVersion", { platform: row.platform, version: row.app_version || "—" })}</span>
          <span>${t("devices.notificationDevices.registrations.effectiveRole", { role: t(`devices.notificationDevices.companionSecurity.profiles.${row.effective_role || row.usage_profile || "personal"}`) })}</span>
          <span>${t("devices.notificationDevices.registrations.lastTrustedActivity", { time: this._registrationRelativeTimestamp(row.last_trusted_activity_at || row.last_seen_at) })}</span>
          ${!revoked ? html`<span>${notificationReady ? t("devices.notificationDevices.registrations.notificationReady") : t("devices.notificationDevices.registrations.notificationPaused")}</span>` : html`<span>${t("devices.notificationDevices.registrations.revokedAt", { time: this._registrationTimestamp(row.revoked_at || row.updated_at) })}</span><span>${t("devices.notificationDevices.registrations.revocationReason", { reason: row.revocation_reason || "manual" })}</span>`}
        </div>
        ${row.controls_paused === true && row.role_request?.status === "pending_approval" ? html`
          <ha-alert alert-type="warning">${t("devices.notificationDevices.registrations.roleRequestPending", {
            role: t(`devices.notificationDevices.companionSecurity.profiles.${row.role_request.requested_role}`),
          })}</ha-alert>
          <rubise-button outlined ?disabled=${busy} @click=${() => this._denyRegistrationRole(row)}>${t("devices.notificationDevices.registrations.denyRoleRequest")}</rubise-button>
          ${row.role_request.requested_role === "shared_alarm_interface" && !linked ? html`<rubise-button raised ?disabled=${busy} @click=${() => this._approveRegistrationWithoutNotifications(row)}>${t("devices.notificationDevices.registrations.approveWithoutNotifications")}</rubise-button>` : ""}
        ` : ""}
        ${!revoked && row.notify_name_conflict ? html`
          <ha-alert alert-type="warning">${t("devices.notificationDevices.registrations.notifyNameConflict", { service: row.notify_name_conflict })}</ha-alert>
        ` : ""}
        ${revoked ? (offer => offer ? html`
          <ha-alert alert-type="warning">
            ${t("devices.notificationDevices.registrations.replacedTargetOff", { name: offer.dev.name || offer.targetId })}
            <rubise-button raised slot="action" ?disabled=${busy || this._removingNotificationDevices.has(offer.targetId)} @click=${() => offer.action === "restore"
              ? this._restoreNotificationDevice(offer.targetId, offer.dev)
              : this._patchNotificationDevice(offer.targetId, { enabled: true })}>${t("devices.notificationDevices.registrations.bringBackReplaced", { name: offer.dev.name || offer.targetId })}</rubise-button>
          </ha-alert>
        ` : "")(this._replacedTargetOffer(row)) : ""}
        ${!revoked ? this._renderSosButtonControl(row, busy) : ""}
        ${!revoked ? html`
          <div class="registration-actions">
            ${showPrimaryCta ? html`<rubise-button raised ?disabled=${busy} @click=${() => this._openRegistrationSetup(row)}>${primaryLabel}</rubise-button>` : ""}
            <details class="add-target-menu"><summary role="button" tabindex="0">${t("devices.notificationDevices.registrations.manageRegistration")}</summary><div class="add-target-options">
              <rubise-button outlined ?disabled=${busy} @click=${() => this._openRegistrationAlias(row)}>${t("devices.notificationDevices.registrations.rename")}</rubise-button>
              ${status === "disabled" ? html`<rubise-button outlined ?disabled=${busy} @click=${() => this._manageRegistrations("enable", row)}>${t("devices.notificationDevices.registrations.enable")}</rubise-button>` : status !== "signed_out" ? html`<rubise-button outlined ?disabled=${busy} @click=${() => this._manageRegistrations("disable", row)}>${t("devices.notificationDevices.registrations.disable")}</rubise-button>` : ""}
              <rubise-button outlined class="danger-btn" ?disabled=${busy} @click=${() => this._openRegistrationRevoke(row)}>${t("devices.notificationDevices.registrations.revoke")}</rubise-button>
            </div></details>
          </div>
          <details class="group-box"><summary>${t("devices.notificationDevices.registrations.advancedDiagnostics")}</summary><div class="registration-meta">
            <span>${t("devices.notificationDevices.registrations.stableId", { id: row.short_id || String(row.mobile_device_id).slice(-8) })}</span>
            <span>${t("devices.notificationDevices.registrations.assignedUser", { user: row.assigned_user_name || t("devices.notificationDevices.setup.unassigned") })}</span>
            <span>${t("devices.notificationDevices.registrations.linkedTarget", { target: row.notification_target_name || t("devices.notificationDevices.registrations.notLinked") })}</span>
            ${row.takeover_pending === true ? html`
              <ha-alert alert-type="warning">${t("devices.notificationDevices.registrations.takeoverPending", { time: this._registrationTimestamp(row.takeover_requested_at) })}</ha-alert>
              <div class="registration-actions">
                <rubise-button raised ?disabled=${busy} @click=${() => this._openRegistrationTakeover(row, "approve_takeover")}>${t("devices.notificationDevices.registrations.approveTakeover")}</rubise-button>
                <rubise-button outlined ?disabled=${busy} @click=${() => this._openRegistrationTakeover(row, "reject_takeover")}>${t("devices.notificationDevices.registrations.rejectTakeover")}</rubise-button>
              </div>
            ` : ""}
            ${row.orphaned_transport === true ? html`<span>${t("devices.notificationDevices.registrations.orphanedTransport")}</span>` : ""}
          </div></details>
        ` : html`<div class="registration-actions"><rubise-button outlined class="danger-btn" ?disabled=${busy} @click=${() => this._openRegistrationForget(row)}>${t("devices.notificationDevices.actions.deletePermanently")}</rubise-button></div>`}
      </article>
    `;
  }

  _renderRegistrationManager() {
    const t = this.t || (key => key);
    const registrations = Array.isArray(this._mobileAppDevices) ? this._mobileAppDevices : [];
    const current = registrations.filter(row => row.status !== "revoked");
    const revoked = registrations.filter(row => row.status === "revoked");
    const historyPageSize = 12;
    const historyPageCount = Math.max(1, Math.ceil(Number(this._registrationHistoryTotal || revoked.length) / historyPageSize));
    const historyPage = Math.max(0, Math.min(historyPageCount - 1, Number(this._registrationHistoryPage || 0)));
    const visibleRevoked = historyPage > 0 || Number(this._registrationHistoryTotal || 0) > revoked.length
      ? revoked
      : revoked.slice(0, historyPageSize);
    const selected = current.filter(row => this._registrationSelection.has(row.mobile_device_id));
    const settings = this._registrationSettings || { inactive_days: 10, revoked_retention_days: 30 };
    return html`
      <ha-card>
        <div class="section-title">${t("devices.notificationDevices.registrations.title")}</div>
        <div class="note">${t("devices.notificationDevices.registrations.description")}</div>
        ${this._registrationError ? html`<ha-alert alert-type="error">${this._registrationError}</ha-alert>` : ""}
        ${this._registrationFeedback ? html`<ha-alert alert-type="success">${this._registrationFeedback.action === "forget" ? t("devices.notificationDevices.lifecycle.feedback.purged") : t(`devices.notificationDevices.registrations.feedback.${this._registrationFeedback.action}`, { count: this._registrationFeedback.count })}</ha-alert>` : ""}
        ${selected.length ? html`<div class="add-row"><strong>${t("devices.notificationDevices.registrations.selected", { count: selected.length })}</strong><rubise-button class="danger-btn" outlined @click=${() => this._openRegistrationRevoke(selected)}>${t("devices.notificationDevices.registrations.revokeSelected")}</rubise-button></div>` : ""}
        ${current.length ? html`<div class="registration-grid">${current.map(row => this._renderRegistrationCard(row))}</div>` : html`<div class="empty-row">${this._mobileAppDevicesLoading ? t("common.loading") : t("devices.notificationDevices.registrations.empty")}</div>`}
        ${!this._mobileAppDevicesLoading ? html`<div class="add-row"><rubise-button outlined @click=${() => this._loadMobileAppDevices({ force: true })}>${t("common.refresh")}</rubise-button></div>` : ""}
      </ha-card>
      <ha-card>
        <details class="group-box">
          <summary><span>${t("devices.notificationDevices.registrations.revokedTitle")}</span><span class="summary-meta">${revoked.length}</span></summary>
          <div class="note">${t("devices.notificationDevices.registrations.revokedDescription")}</div>
          <div class="setup-grid">
            <label class="setup-field"><span>${t("devices.notificationDevices.registrations.inactiveExpiry")}</span><input id="registration-inactive-days" type="number" min="1" max="365" .value=${String(settings.inactive_days || 10)}></label>
            <label class="setup-field"><span>${t("devices.notificationDevices.registrations.revokedRetention")}</span><input id="registration-retention-days" type="number" min="7" max="365" .value=${String(settings.revoked_retention_days || 30)}></label>
          </div>
          <div class="note">${t("devices.notificationDevices.registrations.retentionHelp")}</div>
          <div class="add-row"><rubise-button outlined ?disabled=${this._registrationSettingsBusy} @click=${() => this._saveRegistrationSettings(this.renderRoot.querySelector("#registration-inactive-days")?.value, this.renderRoot.querySelector("#registration-retention-days")?.value)}>${t("devices.notificationDevices.registrations.saveRetention")}</rubise-button></div>
          <div class="note">${t("devices.notificationDevices.registrations.haCleanupHelp")}</div>
          <div class="add-row"><rubise-button outlined ?disabled=${this._haCleanupBusy} @click=${() => this._cleanupHaAppDevices()}>${t("devices.notificationDevices.registrations.haCleanup")}</rubise-button>${this._haCleanupMessage ? html`<span class="summary-meta">${this._haCleanupMessage}</span>` : ""}</div>
          ${revoked.length ? html`
            <div class="registration-grid">${visibleRevoked.map(row => this._renderRegistrationCard(row, { revoked: true }))}</div>
            ${historyPageCount > 1 ? html`<div class="add-row">
              <span class="summary-meta">${t("devices.notificationDevices.registrations.historyPage", { page: historyPage + 1, pages: historyPageCount })}</span>
              <rubise-button outlined ?disabled=${historyPage === 0 || this._mobileAppDevicesLoading} @click=${() => { this._registrationHistoryPage = historyPage - 1; void this._loadMobileAppDevices({ force: true, historyPage: historyPage - 1 }); }}>${t("devices.notificationDevices.setup.previous")}</rubise-button>
              <rubise-button outlined ?disabled=${historyPage + 1 >= historyPageCount || this._mobileAppDevicesLoading} @click=${() => { this._registrationHistoryPage = historyPage + 1; void this._loadMobileAppDevices({ force: true, historyPage: historyPage + 1 }); }}>${t("devices.notificationDevices.setup.next")}</rubise-button>
            </div>` : ""}
          ` : html`<div class="empty-row">${t("devices.notificationDevices.registrations.noRevoked")}</div>`}
        </details>
      </ha-card>
    `;
  }
  _renderRegistrationDialog() {
    const dialog = this._registrationDialog;
    if (!dialog) return "";
    const t = this.t || (key => key);
    const rows = dialog.rows || (dialog.row ? [dialog.row] : []);
    const busy = rows.some(row => this._registrationBusy.has(row.mobile_device_id));
    const title = dialog.kind === "alias"
      ? t("devices.notificationDevices.registrations.renameTitle")
      : dialog.kind === "select_target"
        ? t("devices.notificationDevices.registrations.selectTargetTitle")
        : dialog.kind === "approve_takeover"
          ? t("devices.notificationDevices.registrations.approveTakeoverTitle")
          : dialog.kind === "reject_takeover"
            ? t("devices.notificationDevices.registrations.rejectTakeoverTitle")
        : dialog.kind === "forget"
          ? t("devices.notificationDevices.actions.deletePermanently")
          : t("devices.notificationDevices.registrations.revokeTitle", { count: rows.length });
    const destructive = dialog.kind === "forget" || !["alias", "select_target", "approve_takeover", "reject_takeover"].includes(dialog.kind);
    return html`<rubise-dialog open icon=${destructive ? "mdi:alert-outline" : "mdi:cellphone-link"} tone=${destructive ? "danger" : ""} @closed=${() => { if (!busy) this._registrationDialog = null; }}>
      <h2 slot="heading">${title}</h2>
      <div class="registration-dialog">
        ${dialog.kind === "alias" ? html`
          <label class="setup-field"><span>${t("devices.notificationDevices.registrations.alias")}</span><input maxlength="80" .value=${dialog.alias || ""} @input=${event => { this._registrationDialog = { ...dialog, alias: event.target.value }; }}><small>${t("devices.notificationDevices.registrations.aliasHelp")}</small></label>
        ` : dialog.kind === "select_target" ? html`
          <p>${t("devices.notificationDevices.registrations.selectTargetHelp", { name: this._registrationDisplayName(dialog.row) })}</p>
          <label class="setup-field"><span>${t("devices.notificationDevices.registrations.notificationTarget")}</span><select .value=${dialog.targetId} @change=${event => { this._registrationDialog = { ...dialog, targetId: event.target.value }; }}>${dialog.candidates.map(([targetId, dev]) => html`<option value=${targetId} ?selected=${String(targetId) === String(dialog.targetId)}>${dev.name || targetId}</option>`)}</select></label>
        ` : ["approve_takeover", "reject_takeover"].includes(dialog.kind) ? html`
          <ha-alert alert-type=${dialog.kind === "approve_takeover" ? "warning" : "info"}>
            ${t(`devices.notificationDevices.registrations.${dialog.kind === "approve_takeover" ? "approveTakeoverWarning" : "rejectTakeoverWarning"}`)}
          </ha-alert>
          <div class="registration-meta">${rows.map(row => html`<strong>${this._registrationDisplayName(row)} · ${row.short_id}</strong>`)}</div>
        ` : html`
          <ha-alert alert-type="warning">${t("devices.notificationDevices.registrations.revokeWarning", { count: rows.length })}</ha-alert>
          <p>${t("devices.notificationDevices.registrations.haRegistrationRemains")}</p>
          <div class="registration-meta">${rows.map(row => html`<strong>${this._registrationDisplayName(row)} · ${row.short_id}</strong>`)}</div>
        `}
        <div class="dialog-actions">
          <rubise-button ?disabled=${busy} @click=${() => { this._registrationDialog = null; }}>${t("common.cancel")}</rubise-button>
          <rubise-button raised class=${["revoke", "forget", "reject_takeover"].includes(dialog.kind) ? "danger-btn" : ""} ?disabled=${busy || (dialog.kind === "select_target" && !dialog.targetId)} @click=${this._submitRegistrationDialog}>${busy ? t("common.saving") : dialog.kind === "revoke" ? t("devices.notificationDevices.registrations.confirmRevoke") : dialog.kind === "forget" ? t("devices.notificationDevices.actions.deletePermanently") : dialog.kind === "approve_takeover" ? t("devices.notificationDevices.registrations.approveTakeover") : dialog.kind === "reject_takeover" ? t("devices.notificationDevices.registrations.rejectTakeover") : t("common.save")}</rubise-button>
        </div>
      </div>
    </rubise-dialog>`;
  }
  _renderMobileDevices() {
    const t = this.t || ((key) => key);
    const devices = this.config?.notifications?.devices ?? {};
    const entries = Object.entries(devices);
    const active = entries.filter(([, dev]) => dev?.lifecycle_state !== "excluded");
    const excluded = entries.filter(([, dev]) => dev?.lifecycle_state === "excluded");
    const companions = active.filter(([id, dev]) => (
      (this._notificationTargetType(id, dev) === "mobile_app" || String(id).startsWith("mobile_app_"))
      && !this._isRubiseOwnedTarget(id, dev)
    ));
    const browsers = active.filter(([id, dev]) => this._notificationTargetType(id, dev) === "html5_push");
    const services = active.filter(([id, dev]) => !["mobile_app", "html5_push", "event_output"].includes(this._notificationTargetType(id, dev)));
    const events = active.filter(([id, dev]) => this._notificationTargetType(id, dev) === "event_output");
    const feedback = this._notificationLifecycleFeedback;
    const enabledCount = active.filter(([, dev]) => dev?.enabled === true).length;
    const availableCount = active.filter(([id, dev]) => {
      const type = this._notificationTargetType(id, dev);
      return type === "event_output" || (type === "html5_push" ? this._notificationRuntime?.[id]?.status === "available" : dev?.available === true);
    }).length;

    return html`
      <ha-card class="notification-hero">
        <div class="notification-hero-head"><div><h2>${t("devices.notificationDevices.title")}</h2><div class="field-desc">${t("devices.notificationDevices.description")}</div></div>
          <div class="toolbar-actions"><rubise-button outlined icon="mdi:refresh" @click=${this._discoverMobileDevices} ?disabled=${this._mobileDiscovering}>${this._mobileDiscovering ? t("devices.actions.scanning") : t("common.refresh")}</rubise-button><details class="add-target-menu"><summary role="button" tabindex="0">${t("devices.notificationDevices.setup.addTarget")}</summary><div class="add-target-options"><rubise-button outlined @click=${this._openManualNotify}>${t("devices.notificationDevices.actions.addManualNotifyService")}</rubise-button><rubise-button outlined @click=${() => this._openCustomNotificationEvent()}>${t("devices.notificationDevices.actions.addCustomEventTarget")}</rubise-button></div></details><rubise-button outlined icon="mdi:help-circle-outline" aria-label=${t("help.devices.openAria")} @click=${this._openDevicesHelp}>${t("common.help")}</rubise-button></div>
        </div>
        <div class="notification-summary">
          <div class="notification-stat"><strong>${active.length}</strong>${t("devices.notificationDevices.setup.total")}</div>
          <div class="notification-stat"><strong>${enabledCount}</strong>${t("common.enabled")}</div>
          <div class="notification-stat"><strong>${availableCount}</strong>${t("common.available")}</div>
          <div class="notification-stat"><strong>${excluded.length}</strong>${t("devices.notificationDevices.lifecycle.removedTitle")}</div>
        </div>
        ${feedback ? html`<ha-alert alert-type="success">
          ${feedback.action === "configured"
            ? t("common.saved")
            : feedback.action === "excluded"
            ? t("devices.notificationDevices.lifecycle.feedback.removed", { count: feedback.count })
            : feedback.action === "purged"
              ? t("devices.notificationDevices.lifecycle.feedback.purged")
              : t("devices.notificationDevices.lifecycle.feedback.restored", { restored: feedback.restored, conflicts: feedback.conflicts, manual: feedback.manual })}
        </ha-alert>` : ""}
        ${feedback?.restoredOff && feedback.deviceId ? html`<ha-alert alert-type="warning">
          ${t("devices.notificationDevices.lifecycle.feedback.restoredStillOff")}
          <rubise-button raised slot="action" ?disabled=${this._removingNotificationDevices.has(feedback.deviceId)} @click=${() => this._turnOnRestoredNotificationDevice(feedback.deviceId)}>${t("devices.notificationDevices.lifecycle.feedback.turnOn")}</rubise-button>
        </ha-alert>` : ""}
        ${this._notificationLifecycleError && !this._notificationRemoveDialog && !this._notificationRestoreDialog && !this._notificationPurgeDialog ? html`<ha-alert alert-type="error">${this._notificationLifecycleError}</ha-alert>` : ""}
      </ha-card>

      ${this._renderRegistrationManager()}

      <ha-card>
        <div class="section-title">${t("devices.notificationDevices.setup.companionDevices")}</div>
        ${companions.length === 0 ? html`<div class="empty-row">${t("devices.empty.noMobileDevices")}</div>` : html`<div class="notification-grid">${companions.map(([id, dev]) => this._renderNotificationTargetRow(id, dev, { removable: true }))}</div>`}
      </ha-card>

      <ha-card>
        <div class="section-title">${t("devices.notificationDevices.setup.browserPush")}</div>
        ${browsers.length === 0 ? html`<div class="empty-row">${t("devices.notificationDevices.setup.noBrowserPush")}</div>` : html`<div class="notification-grid">${browsers.map(([id, dev]) => this._renderNotificationTargetRow(id, dev, { removable: true }))}</div>`}
        ${this._html5Candidates.length ? html`
          <div class="section-subtitle" style="margin:16px 16px 8px">${t("devices.notificationDevices.html5.candidates.title")}</div>
          <div class="note">${t("devices.notificationDevices.html5.candidates.description")}</div>
          ${this._html5Candidates.map(candidate => html`
            <div class="entity-row">
              <ha-icon icon="mdi:web-plus" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
              <div class="entity-info">
                <div class="entity-name">${candidate.name}</div>
                <div class="entity-meta">${candidate.entity_id}</div>
                <div class="field-desc">${candidate.available ? t("devices.notificationDevices.html5.candidates.available") : this._html5StatusLabel(candidate.reason)}</div>
              </div>
              <div class="targets-actions">
                <rubise-button outlined ?disabled=${this._html5RepairBusy || !candidate.available} @click=${() => this._adoptHtml5Target(candidate.entity_id)}>${t("devices.notificationDevices.html5.actions.addTarget")}</rubise-button>
              </div>
            </div>
          `)}
        ` : ""}
      </ha-card>

      <ha-card>
        <div class="section-title">${t("devices.notificationDevices.setup.otherServices")}</div>
        <div class="note">${t("devices.notes.manualNotify")}</div>
        ${services.length === 0 ? html`<div class="empty-row">${t("devices.empty.noManualDevices")}</div>` : html`<div class="notification-grid">${services.map(([id, dev]) => this._renderNotificationTargetRow(id, dev, { removable: true }))}</div>`}
        <div class="add-row"><rubise-button outlined @click=${this._openManualNotify}>+ ${t("devices.notificationDevices.actions.addManualNotifyService")}</rubise-button></div>
      </ha-card>

      <ha-card>
        <div class="section-title">${t("devices.notificationDevices.sections.customEvents")}</div>
        <div class="note">${t("devices.notes.customEventTargets")}</div>
        ${events.length === 0 ? html`<div class="empty-row">${t("devices.empty.noCustomEventTargets")}</div>` : ""}
        ${events.length ? html`<div class="notification-grid">${events.map(([id, dev]) => this._renderNotificationTargetRow(id, dev, { removable: true }))}</div>` : ""}
        <div class="add-row"><rubise-button outlined @click=${() => this._openCustomNotificationEvent()}>+ ${t("devices.notificationDevices.actions.addCustomEventTarget")}</rubise-button></div>
      </ha-card>

      <ha-card><details class="group-box">
        <summary><span>${t("devices.notificationDevices.lifecycle.removedTitle")}</span><span class="summary-meta">${excluded.length}</span></summary>
        <div class="note">${t("devices.notificationDevices.lifecycle.removedDescription")}</div>
        ${excluded.length === 0 ? html`<div class="empty-row">${t("devices.notificationDevices.lifecycle.empty")}</div>` : html`<div class="notification-grid">${excluded.map(([id, dev]) => this._renderNotificationTargetRow(id, dev, { removed: true }))}</div>`}
      </details></ha-card>
    `;
  }
  /** Search box above a long list of entities. Short lists don't need one. */
  _renderEntitySearch(items, label) {
    if (items.length <= SEARCH_FROM) return "";
    return html`<ha-card><div class="add-row">
      <rubise-textfield
        type="search"
        style="flex:1 1 260px"
        label=${label}
        .value=${this._entitySearch}
        @input=${event => { this._entitySearch = event.target.value; }}></rubise-textfield>
    </div></ha-card>`;
  }

  _searchedEntities(items) {
    const words = items.length > SEARCH_FROM ? searchWords(this._entitySearch) : [];
    return words.length
      ? items.filter(item => matchesWords(words, [item.name, item.friendly_name, item.entity_id, item.device_class]))
      : items;
  }

  _renderInputs() {
    const t = this.t || ((key) => key);
    const allItems = this._entities?.inputs ?? [];
    const items = this._searchedEntities(allItems);
    const searching = items !== allItems;
    const groups = this._splitAlarmSensorEntities(items);
    const sourceManaged = groups.source_managed;
    const noVisible = groups.connected.length === 0
      && groups.recommended.length === 0
      && groups.rubise_rf_bridge.length === 0
      && groups.rubise_entity.length === 0
      && sourceManaged.length === 0
      && groups.other.length === 0;

    return html`
      <ha-card>
        <div class="section-title">${t("devices.alarmSensors.title")}</div>
        <div class="note">${t("devices.alarmSensors.description")}</div>
        <details class="group-box">
          <summary><span>${t("devices.alarmSensors.typesHelp")}</span></summary>
          ${this._renderHelpGrid(DEVICE_CLASS_HELP)}
        </details>
      </ha-card>

      ${this._renderEntitySearch(allItems, t("sensors.modern.search"))}

      ${noVisible ? html`
        <ha-card><div class="empty-row">${t(searching ? "sensors.modern.empty.noMatchesTitle" : "devices.empty.noBinarySensors")}</div></ha-card>
      ` : ""}

      <ha-card>
        <div class="section-title">${t("devices.alarmSensors.sections.connected")}</div>
        ${groups.connected.length === 0 ? html`<div class="empty-row">${t("devices.alarmSensors.empty.noConnected")}</div>` : ""}
        ${groups.connected.map(e => this._renderEntityRow(e, true, {
          badge: html`<span class="badge badge-managed">${t("devices.badges.connected")}</span>`,
        }))}
      </ha-card>

      <ha-card>
        <div class="section-title">${t("devices.alarmSensors.sections.recommended")}</div>
        <div class="note">${t("devices.alarmSensors.recommendedDescription")}</div>
        ${groups.recommended.length === 0 ? html`<div class="empty-row">${t("devices.alarmSensors.empty.noRecommended")}</div>` : ""}
        ${groups.recommended.map(e => this._renderEntityRow(e, true))}
      </ha-card>

      ${groups.rubise_entity.length > 0 ? html`
        <ha-card>
          <details class="group-box" ?open=${searching}>
            <summary>
              <span>${t("devices.alarmSensors.sections.rubiseEntities")}</span>
              <span class="summary-meta">${groups.rubise_entity.length}</span>
            </summary>
            <div class="note">${t("devices.alarmSensors.rubiseEntitiesDescription")}</div>
            ${groups.rubise_entity.map(e => this._renderEntityRow(e, false, {
              badge: this._sourceBadge(e),
              staticAction: html`<rubise-button outlined @click=${() => this._navigateTab("sensors")}>${t("devices.alarmSensors.actions.viewInSensors")}</rubise-button>`,
            }))}
          </details>
        </ha-card>
      ` : ""}

      ${groups.rubise_rf_bridge.length > 0 ? html`
        <ha-card>
          <details class="group-box" ?open=${searching}>
            <summary>
              <span>${t("devices.sections.rubiseRfBridgeBinarySensors")}</span>
              <span class="summary-meta">${groups.rubise_rf_bridge.length}</span>
            </summary>
            <div class="note">${t("devices.help.rubiseRfBridgeBinarySensors")}</div>
            ${groups.rubise_rf_bridge.map(e => this._renderEntityRow(e, false, {
              badge: this._sourceBadge(e),
              staticAction: this._sourceManagedAction(e),
            }))}
          </details>
        </ha-card>
      ` : ""}

      ${sourceManaged.length > 0 ? html`
        <ha-card>
          <details class="group-box" ?open=${searching}>
            <summary>
              <span>${t("devices.sourceManaged.title")}</span>
              <span class="summary-meta">${sourceManaged.length}</span>
            </summary>
            <div class="note">${t("devices.sourceManaged.description")}</div>
            ${sourceManaged.map(e => this._renderEntityRow(e, false, {
              badge: this._sourceBadge(e),
              staticAction: this._sourceManagedAction(e),
            }))}
          </details>
        </ha-card>
      ` : ""}

      <ha-card>
        <div class="section-title">${t("devices.alarmSensors.sections.other")}</div>
        <div class="note">${t("devices.alarmSensors.otherDescription")}</div>
        ${groups.other.length === 0 ? html`<div class="empty-row">${t("devices.alarmSensors.empty.noOther")}</div>` : ""}
        ${groups.other.map(e => this._renderEntityRow(e, true))}
      </ha-card>

      <ha-card>
        <div class="section-title">${t("devices.alarmSensors.sections.manual")}</div>
        <div class="note">${t("devices.alarmSensors.manualDescription")}</div>
        <div class="add-row">
          <rubise-button raised @click=${() => this._openBind(null)}>+ ${t("devices.alarmSensors.actions.addManualAlarmSensor")}</rubise-button>
        </div>
      </ha-card>
      ${this._renderExcludedEntities("alarm_sensor")}
    `;
  }

  _renderOutputs() {
    const t = this.t || ((key) => key);
    const registry = this._registryPayload();
    const discoveredItems = Array.isArray(registry.entities) && registry.entities.length
      ? registry.entities
      : (this._entities?.outputs ?? []);
    const registeredIds   = this._registeredTargetIds();
    const registryTargets = registry.registered_targets;
    const allTargets      = Array.isArray(registryTargets)
      ? registryTargets
      : (this.config?.sensor_manager?.action_targets ?? []);
    const summary = registry.summary || this.config?.device_capability_registry?.summary || {};
    const statItems = [
      ["registered_targets", "deviceCapabilities.summary.registeredTargets"],
      ["available_entities", "deviceCapabilities.summary.availableEntities"],
      ["untested_targets", "deviceCapabilities.summary.untestedTargets"],
      ["unavailable_registered_targets", "deviceCapabilities.summary.unavailableTargets"],
    ];

    return html`
      <ha-card>
        <div class="toolbar">
          <div>
            <div class="section-title" style="padding:0">${t("deviceCapabilities.title")}</div>
            <div class="field-desc">${t("deviceCapabilities.description")}</div>
          </div>
          <rubise-button outlined ?disabled=${this._capLoading} @click=${this._refreshCapabilities}>
            ${t("deviceCapabilities.actions.refresh")}
          </rubise-button>
        </div>
        ${this._capError ? html`<ha-alert alert-type="error">${this._capError}</ha-alert>` : ""}
        <div class="cap-summary-grid">
          ${statItems.map(([key, labelKey]) => html`
            <div class="cap-summary-card">
              <div class="cap-summary-value">${summary[key] ?? 0}</div>
              <div class="cap-summary-label">${t(labelKey)}</div>
            </div>
          `)}
        </div>
        ${this._renderHelpGrid(ACTION_DOMAIN_HELP)}
      </ha-card>

      <!-- Registered Targets section — all items in action_targets -->
      <ha-card>
        <div class="section-title">${t("deviceCapabilities.sections.registered")}</div>
        <div class="note">${t("deviceCapabilities.sections.registeredDescription")}</div>
        ${allTargets.length === 0 ? html`<div class="empty-row">${t("devices.empty.noRegisteredTargets")}</div>` : ""}
        ${allTargets.map(target => {
          const isEvt    = target.type === "event";
          const capability = target.capability || discoveredItems.find(item => item.entity_id === target.entity_id);
          const liveState = !isEvt && target.entity_id ? this.hass?.states?.[target.entity_id] : null;
          const actions = this._capabilityActions(capability);
          const warnings = target.warnings || capability?.warnings || [];
          const test = this._capTestResult?.id === (target.id || target.entity_id) ? this._capTestResult : null;
          return html`
            <div class="entity-row">
              <ha-icon
                icon="${isEvt ? "mdi:bell-ring" : "mdi:gesture-tap-button"}"
                style="color:var(--rubise-text-2);--mdc-icon-size:28px">
              </ha-icon>
              <div class="entity-info">
                <div class="entity-name">${target.name || target.friendly_name || target.entity_id || target.event_type}</div>
                <div class="entity-meta">
                  ${isEvt
                    ? html`<span class="badge badge-event">${t("devices.labels.customEvent")}</span>&nbsp;${target.event_type}`
                    : html`${target.entity_id}${liveState ? html`<span class="state-pill">${liveState.state}</span>` : ""}<span class="state-pill">${this._capStatusLabel(target.available !== false && Boolean(capability || liveState))}</span>`
                  }
                </div>
                ${!isEvt && actions.length ? html`
                  <div class="cap-action-list">
                    ${actions.slice(0, 6).map(action => html`<span class="cap-action-chip">${this._capActionLabel(action)}</span>`)}
                  </div>
                ` : ""}
                ${!isEvt && warnings.length ? html`
                  <div class="cap-warning-list">
                    ${warnings.slice(0, 4).map(warn => html`<span class="badge badge-warn">${this._capWarningLabel(warn)}</span>`)}
                  </div>
                ` : ""}
                ${target.last_tested_at || test ? html`
                  <div class="cap-details">
                    ${test?.pending ? t("deviceCapabilities.test.testing") : ""}
                    ${test && !test.pending ? `${t(test.ok ? "deviceCapabilities.test.success" : "deviceCapabilities.test.failed")}${test.message ? ` · ${test.message}` : ""}` : ""}
                    ${!test && target.last_tested_at ? `${t("deviceCapabilities.fields.lastTested")}: ${target.last_tested_at}` : ""}
                  </div>
                ` : ""}
              </div>
              <div class="targets-actions">
                ${!isEvt ? html`
                  <rubise-button outlined @click=${() => this._testCapabilityTarget(target)}>
                    ${t("deviceCapabilities.actions.test")}
                  </rubise-button>
                ` : ""}
                <rubise-button outlined @click=${() => this._navigateTab("recipes")}>
                  ${t("devices.actionTargets.actions.useInRecipes")}
                </rubise-button>
                <rubise-button outlined class="danger-btn"
                  @click=${() => target.entity_id
                    ? this._cleanupDiscoveredEntity("action_target", target)
                    : this._unregisterTarget(target.id)}>
                  ${t("common.remove")}
                </rubise-button>
              </div>
            </div>
          `;
        })}
      </ha-card>

      <!-- Discovered entities — register with one click -->
      ${this._renderEntitySearch(discoveredItems, t("common.search"))}
      <ha-card>
        <div class="section-title">${t("deviceCapabilities.sections.available")}</div>
        <div class="note">${t("deviceCapabilities.sections.availableDescription")}</div>
        ${discoveredItems.length === 0 ? html`<div class="empty-row">${t("devices.empty.noOutputEntities")}</div>` : ""}
        ${this._searchedEntities(discoveredItems).map(e => {
          const isReg = registeredIds.has(e.entity_id);
          const actions = this._capabilityActions(e);
          const warnings = e.warnings || [];
          return html`
            <div class="entity-row">
              <ha-icon icon="mdi:chip" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
              <div class="entity-info">
                <div class="entity-name">${e.name || e.friendly_name}</div>
                <div class="entity-meta">
                  ${e.entity_id}${e.domain ? ` · ${e.domain}` : ""}${e.device_class ? ` · ${e.device_class}` : ""}
                  <span class="state-pill">${e.state}</span>
                </div>
                ${actions.length ? html`
                  <div class="cap-action-list">
                    ${actions.slice(0, 6).map(action => html`<span class="cap-action-chip">${this._capActionLabel(action)}</span>`)}
                  </div>
                ` : ""}
                ${warnings.length ? html`
                  <div class="cap-warning-list">
                    ${warnings.slice(0, 3).map(warn => html`<span class="badge badge-warn">${this._capWarningLabel(warn)}</span>`)}
                  </div>
                ` : ""}
              </div>
              ${isReg
                ? html`<span class="badge badge-managed">${t("devices.badges.connected")}</span>`
                : html`
                    <rubise-button outlined
                      ?disabled=${this._registerTargetBusy.has(e.entity_id)}
                      @click=${() => this._registerAsTarget(e)}>${t("deviceCapabilities.actions.registerTarget")}</rubise-button>
                    <rubise-button outlined class="danger-btn"
                      ?disabled=${this._entityCleanupBusy.has(this._entityCleanupKey("action_target", e.entity_id))}
                      @click=${() => this._cleanupDiscoveredEntity("action_target", e)}>
                      ${t("devices.notificationDevices.actions.removeFromRubise")}
                    </rubise-button>
                  `
              }
            </div>
          `;
        })}
      </ha-card>
      ${this._renderExcludedEntities("action_target")}

      <ha-card>
        <div class="section-title">${t("deviceCapabilities.sections.manual")}</div>
        <div class="note">${t("deviceCapabilities.sections.manualDescription")}</div>
        <div class="add-row">
          <rubise-button outlined @click=${() => this._openCustomTarget()}>+ ${t("devices.actionTargets.actions.addManualActionDevice")}</rubise-button>
          <rubise-button outlined @click=${() => this._openCustomEvent()}>+ ${t("devices.actions.customEvent")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  _isEvtEntityBound(entity_id) {
    return (this.config?.sensor_manager?.recipes?.input_adapters ?? [])
      .some(a => a.entity_id === entity_id);
  }

  _renderEvents() {
    const t = this.t || ((key) => key);
    const items = this._entities?.events ?? [];
    const connected = items.filter(e => this._isEvtEntityBound(e.entity_id));
    const available = items.filter(e => !this._isEvtEntityBound(e.entity_id));
    const renderEventRow = (e, isBound) => {
      const attrs       = this.hass?.states?.[e.entity_id]?.attributes ?? {};
      const evtTypes    = attrs.event_types ?? [];
      const lastEvtType = attrs.event_type ?? "";
      return html`
        <div class="entity-row">
          <ha-icon icon="mdi:gesture-tap" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
          <div class="entity-info">
            <div class="entity-name">${e.friendly_name}</div>
            <div class="entity-meta">
              ${e.entity_id}
              ${evtTypes.length ? html`&nbsp;·&nbsp;${t("devices.eventSources.typesLabel")}: <em>${evtTypes.join(", ")}</em>` : ""}
              ${lastEvtType ? html`<span class="state-pill">${t("devices.eventSources.lastLabel")}: ${lastEvtType}</span>` : ""}
            </div>
          </div>
          ${isBound
            ? html`<rubise-button outlined @click=${() => this._navigateTab("sensors")}>${t("devices.eventSources.actions.manageNormalization")}</rubise-button>`
            : html`<rubise-button outlined @click=${() => this._openEvtSrc(e)}>${t("devices.eventSources.actions.addEventSource")}</rubise-button>`
          }
          <rubise-button outlined class="danger-btn"
            ?disabled=${this._entityCleanupBusy.has(this._entityCleanupKey("event_source", e.entity_id))}
            @click=${() => this._cleanupDiscoveredEntity("event_source", e)}>
            ${t("devices.notificationDevices.actions.removeFromRubise")}
          </rubise-button>
        </div>
      `;
    };
    return html`
      <ha-card>
        <div class="section-title">${t("devices.eventSources.title")}</div>
        <div class="note">
          ${t("devices.eventSources.description")}
        </div>
        <div class="intro-card">${t("devices.eventSources.help")}</div>
      </ha-card>

      <ha-card>
        <div class="section-title">${t("devices.eventSources.sections.connected")}</div>
        ${connected.length === 0 ? html`<div class="empty-row">${t("devices.empty.noConnectedEventSources")}</div>` : ""}
        ${connected.map(e => renderEventRow(e, true))}
      </ha-card>

      <ha-card>
        <div class="section-title">${t("devices.eventSources.sections.available")}</div>
        ${available.length === 0 ? html`<div class="empty-row">${t("devices.empty.noEventEntities")}</div>` : ""}
        ${available.map(e => renderEventRow(e, false))}
      </ha-card>

      <ha-card>
        <div class="section-title">${t("devices.eventSources.sections.manual")}</div>
        <div class="add-row">
          <rubise-button outlined @click=${() => this._openEvtSrc(null)}>+ ${t("devices.eventSources.actions.addManualEventSource")}</rubise-button>
        </div>
      </ha-card>
      ${this._renderExcludedEntities("event_source")}
    `;
  }

  // ── Dialogs ───────────────────────────────────────────────────────

  _renderManualNotifyDialog() {
    if (!this._manualNotifyDialog) return html``;
    const t = this.t || ((key) => key);
    const f = this._manualNotifyForm;
    const targetType = f.target_type || "legacy_notify_service";
    const isEntity = targetType === "notify_entity" || targetType === "html5_push";
    const service = (f.service || "").trim().replace(/^notify\./, "");
    const entityKey = (f.entity_id || "").trim();
    const exists = isEntity
      ? (entityKey ? this.config?.notifications?.devices?.[entityKey] : null)
      : (service ? this.config?.notifications?.devices?.[service] : null);
    return html`
      <rubise-dialog open icon="mdi:bell-outline" heading=${exists ? t("common.edit") : t("notifications.compatibility.addTarget")} @closed=${this._closeManualNotify}>
        <div class="dialog-form">
          ${this._notifDeviceError ? html`<ha-alert alert-type="error">${this._notifDeviceError}</ha-alert>` : ""}
          <label class="field-label">${t("notifications.compatibility.targetType")}</label>
          <select class="ha-select" @change=${e => this._patchManualNotify({ target_type: e.target.value })}>
            <option value="legacy_notify_service" ?selected=${targetType === "legacy_notify_service"}>${t("notifications.compatibility.targetTypes.legacyNotifyService")}</option>
            <option value="notify_entity" ?selected=${targetType === "notify_entity"}>${t("notifications.compatibility.targetTypes.notifyEntity")}</option>
            <option value="html5_push" ?selected=${targetType === "html5_push"}>${t("notifications.compatibility.targetTypes.html5Push")}</option>
          </select>
          ${isEntity ? html`
            <rubise-textfield
              label=${t("notifications.compatibility.targetTypes.notifyEntity")} autofocus placeholder="notify.browser_name"
              helper=${t("devices.dialogs.notifyEntityHelp")}
              .value=${f.entity_id ?? ""}
              @input=${e => this._patchManualNotify({ entity_id: e.target.value })}
            ></rubise-textfield>
          ` : html`
            <rubise-textfield
              label=${t("devices.dialogs.notifyService")} autofocus placeholder="notify.house_display"
              helper=${t("devices.dialogs.notifyServiceHelp")}
              .value=${f.service ?? ""}
              @input=${e => this._patchManualNotify({ service: e.target.value })}
            ></rubise-textfield>
            <label class="field-label">${t("notifications.compatibility.payloadProfile")}</label>
            <select class="ha-select" @change=${e => this._patchManualNotify({ payload_profile: e.target.value })}>
              <option value="basic_message" ?selected=${f.payload_profile === "basic_message"}>${t("devices.dialogs.payloadProfiles.basicMessage")}</option>
              <option value="title_message" ?selected=${f.payload_profile === "title_message"}>${t("devices.dialogs.payloadProfiles.titleMessage")}</option>
              <option value="mobile_app_compatibility" ?selected=${f.payload_profile === "mobile_app_compatibility"}>${t("devices.dialogs.payloadProfiles.mobileApp")}</option>
              <option value="custom_data" ?selected=${f.payload_profile === "custom_data"}>${t("devices.dialogs.payloadProfiles.customData")}</option>
            </select>
          `}
          ${exists ? html`
            <div class="field-desc">${t("devices.dialogs.targetExists")}</div>
          ` : ""}
          <rubise-textfield
            label=${t("devices.dialogs.displayNameOptional")}
            helper=${t("devices.dialogs.displayNameHelp")}
            .value=${f.name ?? ""}
            @input=${e => this._patchManualNotify({ name: e.target.value })}
          ></rubise-textfield>
          <label class="radio-label">
            <ha-checkbox
              .checked=${f.enabled === true}
              @change=${e => this._patchManualNotify({ enabled: e.target.checked })}
            ></ha-checkbox>
            ${t("devices.dialogs.enableTargetNow")}
          </label>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeManualNotify}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveManualNotify}>${exists ? t("common.save") : t("notifications.compatibility.addTarget")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderCustomNotificationEventDialog() {
    if (!this._customNotifDialog) return html``;
    const f = this._customNotifForm;
    const t = this.t || ((key) => key);
    const validation = this._customNotificationEventValidation();
    return html`
      <rubise-dialog
        open
        heading=${f.id ? `${t("common.edit")} ${t("notifications.compatibility.targetTypes.eventOutput")}` : t("notifications.compatibility.addEventOutput")}
        @closed=${this._closeCustomNotificationEvent}
      >
        <div class="dialog-form">
          ${this._notifDeviceError ? html`<ha-alert alert-type="error">${this._notifDeviceError}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("devices.dialogs.eventType")} autofocus placeholder="home_alarm_custom_notification"
            helper=${t("devices.dialogs.eventTypeHelp")}
            required
            .value=${f.event_type ?? ""}
            @input=${e => this._patchCustomNotificationEvent({ event_type: e.target.value })}
          ></rubise-textfield>
          <label class="field-label">${t("notifications.compatibility.outputMode")}</label>
          <select class="ha-select" required @change=${e => this._patchCustomNotificationEvent({ event_output_mode: e.target.value })}>
            <option value="routed_target" ?selected=${f.event_output_mode === "routed_target"}>${t("devices.dialogs.outputModes.routedTarget")}</option>
            <option value="notification_mirror" ?selected=${f.event_output_mode === "notification_mirror"}>${t("devices.dialogs.outputModes.notificationMirror")}</option>
          </select>
          <label class="field-label">${t("notifications.compatibility.payloadPreset")}</label>
          <select class="ha-select" @change=${e => this._patchCustomNotificationEvent({ payload_preset: e.target.value })}>
            ${["compact", "standard", "full_safe", "custom_fields", "custom_payload"].map(preset => html`
              <option value=${preset} ?selected=${f.payload_preset === preset}>${t(`devices.dialogs.payloadPresets.${preset}`)}</option>
            `)}
          </select>
          <rubise-textfield
            label=${t("devices.dialogs.displayNameOptional")}
            helper=${t("devices.dialogs.displayNamePickerHelp")}
            .value=${f.name ?? ""}
            @input=${e => this._patchCustomNotificationEvent({ name: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${t("devices.dialogs.staticEventData")}
            helper=${t("devices.dialogs.staticEventDataHelp")}
            .value=${f.event_data ?? "{}"}
            @input=${e => this._patchCustomNotificationEvent({ event_data: e.target.value })}
          ></rubise-textfield>
          <div class="field-desc">
            ${t("notifications.compatibility.eventOutputPrivacy")}
          </div>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeCustomNotificationEvent}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${!validation.valid || this._saving} @click=${this._saveCustomNotificationEvent}>
              ${this._saving ? t("common.saving") : (f.id ? t("common.save") : t("notifications.compatibility.addTarget"))}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderBindDialog() {
    const t = this.t || ((key) => key);
    if (!this._bindDialog) return html``;
    const entity  = this._bindDialog.entity;
    const f       = this._bindForm;
    const managed = Object.values(this.config?.sensor_manager?.sensors ?? {});
    const manualEid = (f.manual_entity_id || "").trim();
    const liveManual = manualEid ? this.hass?.states?.[manualEid] : null;

    return html`
      <rubise-dialog open icon="mdi:devices" heading=${entity ? `${t("devices.alarmSensors.actions.addAsAlarmSensor")}: ${entity.friendly_name}` : t("devices.dialogs.addAlarmInput")} @closed=${this._closeBind}>
        <div class="dialog-form">
          ${this._bindError ? html`<ha-alert alert-type="error">${this._bindError}</ha-alert>` : ""}
          <div>
            ${entity ? html`
              <div style="font-size:13px;color:var(--rubise-text-2);margin-bottom:8px">
                ${t("devices.dialogs.entityLabel")}: <strong>${entity.entity_id}</strong> (${entity.state})
              </div>
            ` : html`
              <rubise-textfield
                label=${t("devices.dialogs.entityId")} autofocus placeholder="binary_sensor.front_door"
                helper=${t("devices.dialogs.entityIdHelp")}
                .value=${f.manual_entity_id ?? ""}
                @input=${e => this._patchBindEntity(e.target.value)}
              ></rubise-textfield>
              ${liveManual ? html`
                <div style="font-size:12px;color:var(--rubise-text-2);margin-top:-8px">
                  ${t("devices.dialogs.entityFound", { name: liveManual.attributes?.friendly_name || manualEid, state: liveManual.state })}
                </div>
              ` : manualEid ? html`
                <div style="font-size:12px;color:var(--rubise-warning-text);margin-top:-8px">${t("devices.dialogs.entityNotFound")}</div>
              ` : ""}
            `}
            <div class="radio-group">
              <label class="radio-label">
                <input type="radio" name="bind-mode" value="new" ?checked=${f.mode === "new"}
                  @change=${() => this._patchBind({ mode: "new" })} />
                ${t("devices.dialogs.createNewSensor")}
              </label>
              ${managed.length > 0 ? html`
                <label class="radio-label">
                  <input type="radio" name="bind-mode" value="existing" ?checked=${f.mode === "existing"}
                    @change=${() => this._patchBind({ mode: "existing" })} />
                  ${t("devices.dialogs.linkExistingSensor")}
                </label>
              ` : ""}
            </div>
          </div>

          ${f.mode === "new" ? html`
            <rubise-textfield
              label=${t("sensors.fields.displayName")}
              .value=${f.sensor_name ?? ""}
              @input=${e => this._patchBind({ sensor_name: e.target.value }, "sensor_name")}
            ></rubise-textfield>
            <label class="bind-field">
              <span>${t("sensors.fields.sensorType")}</span>
              <select class="ha-select" .value=${f.sensor_type}
                @change=${e => this._patchBind({ sensor_type: e.target.value }, "sensor_type")}>
                ${SENSOR_TYPES.map(type => html`<option value=${type} ?selected=${f.sensor_type === type}>${formatSensorType(type, this.t || (key => key))}</option>`)}
              </select>
            </label>
            ${needsProtectionChoice(f.sensor_type) ? renderProtectionChoice({
              config: this.config, t, sensorType: f.sensor_type, sensorName: f.sensor_name, deviceClass: f.device_class,
              value: f.placement, label: t("mqttWizard.steps.protect"),
              onChange: key => this._patchBind({ placement: key }, "placement"),
            }) : ""}
          ` : html`
            <select class="ha-select" @change=${e => this._patchBind({ existing_id: e.target.value })}>
              <option value="">${t("devices.dialogs.selectSensor")}</option>
              ${managed.map(s => html`<option value=${s.sensor_id} ?selected=${f.existing_id === s.sensor_id}>${s.sensor_name}</option>`)}
            </select>
          `}

          <details class="group-box">
            <summary><span>${t("mqttWizard.fields.advanced")}</span></summary>
            <div class="dialog-form">
              ${f.mode === "new" ? html`
                <rubise-textfield
                  label=${t("sensors.fields.sensorId")}
                  helper=${t("mqttWizard.fields.sensorIdHelp")}
                  .value=${f.sensor_id ?? ""}
                  @input=${e => this._patchBind({ sensor_id: e.target.value }, "sensor_id")}
                ></rubise-textfield>
              ` : ""}
              <rubise-textfield
                label=${t("devices.dialogs.activeStates")} helper=${t("devices.dialogs.activeStatesHelp")}
                .value=${f.active_states ?? "on"}
                @input=${e => this._patchBind({ active_states: e.target.value })}
              ></rubise-textfield>
            </div>
          </details>

          <div class="dialog-actions">
            <rubise-button @click=${this._closeBind}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveBind}>
              ${this._saving ? t("common.saving") : f.mode === "new" ? t("sensors.addSensor") : t("devices.dialogs.bind")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderCustomTargetDialog() {
    const t = this.t || ((key) => key);
    if (!this._customTgtDialog) return html``;
    const f = this._customTgtForm;
    const liveState = f.entity_id ? this.hass?.states?.[f.entity_id] : null;
    return html`
      <rubise-dialog open icon="mdi:devices" heading=${t("devices.dialogs.addCustomTarget")} @closed=${this._closeCustomTarget}>
        <div class="dialog-form">
          ${this._customError ? html`<ha-alert alert-type="error">${this._customError}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("devices.dialogs.entityId")} autofocus placeholder="light.my_light"
            helper=${t("devices.dialogs.customTargetEntityHelp")}
            .value=${f.entity_id ?? ""}
            @input=${e => this._patchCustomTgt({ entity_id: e.target.value })}
          ></rubise-textfield>
          ${liveState ? html`
            <div style="font-size:12px;color:var(--rubise-text-2)">
              ${t("devices.dialogs.entityFound", { name: liveState.attributes?.friendly_name || f.entity_id, state: liveState.state })}
            </div>
          ` : f.entity_id ? html`
            <div style="font-size:12px;color:var(--rubise-warning-text)">${t("devices.dialogs.entityNotFound")}</div>
          ` : ""}
          <rubise-textfield
            label=${t("devices.dialogs.displayNameOptional")}
            helper=${t("devices.dialogs.customTargetNameHelp")}
            .value=${f.friendly_name ?? ""}
            @input=${e => this._patchCustomTgt({ friendly_name: e.target.value })}
          ></rubise-textfield>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeCustomTarget}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._customTgtSaving} @click=${this._saveCustomTarget}>
              ${this._customTgtSaving ? t("common.saving") : t("devices.dialogs.addTarget")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderCustomEventDialog() {
    const t = this.t || ((key) => key);
    if (!this._customEvtDialog) return html``;
    const f = this._customEvtForm;
    return html`
      <rubise-dialog open icon="mdi:devices" heading=${t("devices.dialogs.addCustomEvent")} @closed=${this._closeCustomEvent}>
        <div class="dialog-form">
          ${this._customError ? html`<ha-alert alert-type="error">${this._customError}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("devices.dialogs.eventType")} autofocus placeholder="my_custom_event"
            helper=${t("devices.dialogs.customEventTypeHelp")}
            .value=${f.event_type ?? ""}
            @input=${e => this._patchCustomEvt({ event_type: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${t("devices.dialogs.displayNameOptional")}
            helper=${t("devices.dialogs.customEventNameHelp")}
            .value=${f.label ?? ""}
            @input=${e => this._patchCustomEvt({ label: e.target.value })}
          ></rubise-textfield>
          <div style="font-size:12px;color:var(--rubise-text-2)">
            ${t("devices.dialogs.customEventIntro")}
          </div>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeCustomEvent}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveCustomEvent}>
              ${this._saving ? t("common.saving") : t("devices.dialogs.addEvent")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderEvtSrcDialog() {
    const t = this.t || ((key) => key);
    if (!this._evtSrcDialog) return html``;
    const f       = this._evtSrcForm;
    const managed = Object.values(this.config?.sensor_manager?.sensors ?? {});
    const liveState = f.entity_id ? this.hass?.states?.[f.entity_id] : null;
    const knownTypes = f.known_evt_types ?? [];

    return html`
      <rubise-dialog open icon="mdi:devices" heading=${t("devices.dialogs.addSensorSource")} @closed=${this._closeEvtSrc}>
        <div class="dialog-form">
          ${this._evtSrcError ? html`<ha-alert alert-type="error">${this._evtSrcError}</ha-alert>` : ""}

          <rubise-textfield label=${t("devices.dialogs.entityId")} placeholder="event.my_button"
            .value=${f.entity_id ?? ""}
            @input=${e => {
              const eid = e.target.value;
              const live = eid ? this.hass?.states?.[eid] : null;
              const kt   = live?.attributes?.event_types ?? [];
              this._patchEvtSrc({ entity_id: eid, known_evt_types: kt, selected_evt_types: {} });
            }}
          ></rubise-textfield>
          ${liveState ? html`
            <div style="font-size:12px;color:var(--rubise-text-2);margin-top:-8px">
              ${t("devices.dialogs.entityFoundName", { name: liveState.attributes?.friendly_name || f.entity_id })}
            </div>
          ` : f.entity_id ? html`
            <div style="font-size:12px;color:var(--rubise-warning-text);margin-top:-8px">${t("devices.dialogs.entityNotFound")}</div>
          ` : ""}

          <rubise-textfield label=${t("devices.dialogs.label")}
            .value=${f.label ?? ""}
            @input=${e => this._patchEvtSrc({ label: e.target.value })}
          ></rubise-textfield>

          <div>
            <div style="font-size:12px;color:var(--rubise-text-2);margin-bottom:6px">
              ${t("devices.dialogs.eventTypesFilter")}
            </div>
            ${knownTypes.length ? html`
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px">
                ${knownTypes.map(t => html`
                  <label style="display:flex;align-items:center;gap:4px;font-size:13px;cursor:pointer">
                    <input type="checkbox"
                      .checked=${!!(f.selected_evt_types ?? {})[t]}
                      @change=${e => this._patchEvtSrc({
                        selected_evt_types: { ...(f.selected_evt_types ?? {}), [t]: e.target.checked }
                      })} />
                    ${t}
                  </label>
                `)}
              </div>
            ` : ""}
            <rubise-textfield label=${t("devices.dialogs.customEventTypes")}
              placeholder="press, double_press"
              .value=${f.custom_evt_types ?? ""}
              @input=${e => this._patchEvtSrc({ custom_evt_types: e.target.value })}
            ></rubise-textfield>
          </div>

          <div>
            <div style="font-size:12px;color:var(--rubise-text-2);margin-bottom:6px">${t("devices.dialogs.targetSensor")}:</div>
            <div class="radio-group" style="margin-bottom:8px">
              <label class="radio-label">
                <input type="radio" name="evtsrc-mode" value="new" ?checked=${f.mode === "new"}
                  @change=${() => this._patchEvtSrc({ mode: "new" })} />
                ${t("devices.dialogs.createNewSensor")}
              </label>
              ${managed.length > 0 ? html`
                <label class="radio-label">
                  <input type="radio" name="evtsrc-mode" value="existing" ?checked=${f.mode === "existing"}
                    @change=${() => this._patchEvtSrc({ mode: "existing" })} />
                  ${t("devices.dialogs.linkExistingSensor")}
                </label>
              ` : ""}
            </div>
            ${f.mode === "new" ? html`
              <div style="display:flex;flex-direction:column;gap:10px">
                <rubise-textfield label=${t("sensors.fields.sensorId")} helper=${t("mqttWizard.fields.sensorIdHelp")}
                  .value=${f.sensor_id ?? ""}
                  @input=${e => this._patchEvtSrc({ sensor_id: e.target.value })}></rubise-textfield>
                <rubise-textfield label=${t("sensors.fields.displayName")}
                  .value=${f.sensor_name ?? ""}
                  @input=${e => this._patchEvtSrc({ sensor_name: e.target.value })}></rubise-textfield>
                <select class="ha-select" @change=${e => this._patchEvtSrc({ sensor_type: e.target.value })}>
                  ${SENSOR_TYPES.map(type => html`<option value=${type} ?selected=${f.sensor_type === type}>${formatSensorType(type, this.t || (key => key))}</option>`)}
                </select>
              </div>
            ` : html`
              <select class="ha-select" @change=${e => this._patchEvtSrc({ existing_id: e.target.value })}>
                <option value="">${t("devices.dialogs.selectSensor")}</option>
                ${managed.map(s => html`<option value=${s.sensor_id} ?selected=${f.existing_id === s.sensor_id}>${s.sensor_name}</option>`)}
              </select>
            `}
          </div>

          <div class="dialog-actions">
            <rubise-button @click=${this._closeEvtSrc}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._evtSrcSaving} @click=${this._saveEvtSrc}>
              ${this._evtSrcSaving ? t("common.saving") : t("devices.dialogs.addSensorSource")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderLifecycleCenter() {
    const t = this.t || (key => key);
    const rows = this._lifecycleRows();
    const selected = rows.filter(row => this._lifecycleSelection.has(row.resource_key));
    const actionForView = ({ active: "exclude", excluded: "restore", suppressed: "forget" })[this._lifecycleView];
    return html`
      <ha-card>
        <div class="section-title">${t("devices.lifecycle.title")}</div>
        <div class="note">${t("devices.lifecycle.description")}</div>
        ${this._lifecycleError ? html`<ha-alert alert-type="error">${this._lifecycleError}</ha-alert>` : ""}
        ${this._lifecycleNotice ? html`<ha-alert alert-type="success">${this._lifecycleNotice}</ha-alert>` : ""}
        ${this._lifecycleRestoreFollowup ? html`
          <ha-alert class="lifecycle-restore-followup" alert-type="warning">
            <strong>${t("common.saved")}</strong>
            <div>${t("devices.lifecycle.confirm.restore")}</div>
            ${(this._lifecycleRestoreReview?.results || []).map((result, index) => {
              const notes = this._lifecycleReviewNotes(result);
              return notes.length ? html`
                <div class="entity-meta">
                  <strong>${this._lifecycleRestoreReview.rows[index]?.name || result.resource_key}</strong>
                  ${notes.map(note => html`<div>${note}</div>`)}
                </div>
              ` : "";
            })}
            <rubise-button raised
              ?disabled=${Boolean(this._lifecyclePreview) || this._lifecycleBusy.size > 0}
              @click=${this._enableRestoredLifecycleResources}>
              ${t("devices.lifecycle.actions.enable")}
            </rubise-button>
          </ha-alert>
        ` : ""}
        <div class="lifecycle-filters" role="tablist" aria-label=${t("devices.lifecycle.viewsLabel")}>
          ${["active", "excluded", "suppressed", "needs_attention"].map(view => html`
            <button class="nav-btn ${this._lifecycleView === view ? "active" : ""}"
              role="tab" aria-selected=${this._lifecycleView === view}
              @click=${() => { this._lifecycleView = view; this._lifecycleSelection = new Set(); }}>
              ${t(`devices.lifecycle.views.${view}`)}
              (${this._lifecycleCatalog?.counts?.[view] || 0})
            </button>
          `)}
          <rubise-button outlined @click=${() => this._loadLifecycleCatalog()} ?disabled=${this._lifecycleLoading || this._lifecycleBusy.size > 0 || Boolean(this._lifecyclePreview)}>
            ${this._lifecycleLoading ? t("common.loading") : t("common.refresh")}
          </rubise-button>
        </div>
        ${selected.length && actionForView ? html`
          <div class="lifecycle-batch">
            <strong>${t("devices.lifecycle.selected", { count: selected.length })}</strong>
            <rubise-button raised ?disabled=${selected.some(row => this._lifecycleBusy.has(row.resource_key)) || Boolean(this._lifecyclePreview)} @click=${() => this._previewLifecycle(actionForView, selected)}>
              ${t(`devices.lifecycle.actions.${actionForView}`)}
            </rubise-button>
            ${this._lifecycleView === "excluded" ? html`
              <rubise-button class="danger-btn" ?disabled=${selected.some(row => this._lifecycleBusy.has(row.resource_key)) || Boolean(this._lifecyclePreview)} @click=${() => this._previewLifecycle("purge", selected)}>
                ${t("devices.lifecycle.actions.purge")}
              </rubise-button>
            ` : ""}
          </div>
        ` : ""}
        ${this._lifecycleLoading && !this._lifecycleCatalog ? html`
          <div class="loading-wrap"><ha-circular-progress active></ha-circular-progress></div>
        ` : rows.length ? rows.map(row => {
          const busy = this._lifecycleBusy.has(row.resource_key);
          const restored = this._lifecycleRestoreFollowup?.keys?.includes(row.resource_key);
          return html`
            <div class="lifecycle-row ${restored ? "lifecycle-restored" : ""}" aria-busy=${busy}>
              <input type="checkbox" aria-label=${t("devices.lifecycle.selectResource", { name: row.name })}
                .checked=${this._lifecycleSelection.has(row.resource_key)}
                ?disabled=${busy || Boolean(this._lifecyclePreview)}
                @change=${event => this._toggleLifecycleSelection(row.resource_key, event.target.checked)} />
              <div class="entity-info">
                <div class="entity-name">${row.name}</div>
                <div class="entity-meta">
                  ${t(`devices.lifecycle.types.${row.resource_type}`)} · ${this._lifecycleLabel("providers", row.source_provider || "manual")} · ${this._lifecycleLabel("availability", row.availability || "unknown")}
                </div>
                <span class="badge badge-muted">${t(`devices.lifecycle.views.${row.lifecycle_state}`)}</span>
                ${row.dependency_health === "needs_attention" ? html`<span class="badge badge-warn">${t("devices.lifecycle.views.needs_attention")}</span>` : ""}
              </div>
              <div class="lifecycle-actions">
                ${(row.allowed_operations || []).map(action => html`
                  <rubise-button ?disabled=${busy || Boolean(this._lifecyclePreview)} class=${action === "purge" || action === "forget" ? "danger-btn" : ""}
                    @click=${() => this._previewLifecycle(action, [row])}>
                    ${t(`devices.lifecycle.actions.${action}`)}
                  </rubise-button>
                `)}
              </div>
            </div>
          `;
        }) : html`<div class="empty-row">${t("devices.lifecycle.empty")}</div>`}
      </ha-card>
    `;
  }

  /** What a lifecycle result leaves for the administrator to check or redo. */
  _lifecycleReviewNotes(result) {
    const t = this.t || (key => key);
    const notes = [];
    const sosUses = Number(result?.detached?.sos_sources || result?.removed?.sos_sources || 0);
    if (sosUses) notes.push(t("devices.lifecycle.sosUse", { count: sosUses }));
    const conflicts = result?.conflicts || [];
    if (conflicts.length) {
      const rules = this.config?.notifications?.sensor_alerts?.rules || [];
      const owners = conflicts.map(item => {
        const id = String(item?.owner_id || "");
        return (item?.kind === "sensor_alert" && rules.find(rule => rule?.id === id)?.name) || id;
      }).filter(name => name && !name.startsWith("index:"));
      const text = t("devices.notificationDevices.lifecycle.preview.conflicts", { count: conflicts.length });
      notes.push(owners.length ? `${text} (${[...new Set(owners)].join(", ")})` : text);
    }
    // "Enable the sensor first" is already part of the restore text.
    const manual = (result?.manual_dependencies || []).filter(item => item?.reason !== "enable_sensor_before_resume");
    if (manual.length) {
      notes.push(`${t("devices.notificationDevices.lifecycle.preview.manual")}: ${manual.length}`);
    }
    return notes;
  }

  _lifecycleErrorMessage(error) {
    const t = this.t || (key => key);
    return this._apiErrorCode(error) === "lifecycle_recovery_unavailable"
      ? t("devices.lifecycle.recoveryUnavailable", {
          purge: t("devices.lifecycle.actions.purge"),
          forget: t("devices.lifecycle.actions.forget"),
          suppressed: t("devices.lifecycle.views.suppressed"),
        })
      : this._apiErrorMessage(error, t("errors.actionFailed"));
  }

  _renderLifecyclePreviewDialog() {
    const dialog = this._lifecyclePreview;
    if (!dialog) return html``;
    const t = this.t || (key => key);
    return html`
      <rubise-dialog open icon="mdi:devices" heading=${t("devices.lifecycle.previewTitle")}
        @closed=${() => { if (!dialog.applying) this._lifecyclePreview = null; }}>
        <div class="lifecycle-dialog">
          <p>${t("devices.lifecycle.previewDescription", { action: t(`devices.lifecycle.actions.${dialog.action}`), count: dialog.rows.length })}</p>
          <div class="lifecycle-summary">
            ${(dialog.preview?.results || []).map((result, index) => html`
              <div>
                <strong>${dialog.rows[index]?.name || result.resource_key}</strong><br />
                <span class="entity-meta">${t(`devices.lifecycle.actions.${result.action}`)}</span>
                ${this._lifecycleReviewNotes(result).map(note => html`<div class="entity-meta">${note}</div>`)}
              </div>
            `)}
          </div>
          <ha-alert alert-type=${["restore", "purge", "forget"].includes(dialog.action) ? "warning" : "info"}>
            ${t(`devices.lifecycle.confirm.${dialog.action}`)}
          </ha-alert>
          <div class="dialog-actions">
            <rubise-button ?disabled=${dialog.applying} @click=${() => { this._lifecyclePreview = null; }}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${dialog.applying} @click=${this._applyLifecyclePreview}>
              ${dialog.applying ? t("common.saving") : t("common.confirm")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  render() {
    const t = this.t || ((key) => key);
    return html`
      <header class="feature-header">
        <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:devices"></ha-icon></div>
        <div class="feature-copy">
          <h1>${t("devices.title")}</h1>
          <p class="feature-subtitle">${t("devices.intro.body")}</p>
        </div>
      </header>
      <div class="section-toolbar">
        <div class="section-nav" role="tablist" aria-label=${t("devices.title")}>
          <button class="nav-btn ${this._section === "mobile"  ? "active" : ""}" role="tab" aria-selected=${String(this._section === "mobile")} @click=${() => { this._section = "mobile"; this._hydrateMobileCatalogs(); }}>${t("devices.tabs.notificationDevices")}</button>
          <button class="nav-btn ${this._section === "inputs"  ? "active" : ""}" role="tab" aria-selected=${String(this._section === "inputs")} @click=${() => { this._section = "inputs";  }}>${t("devices.tabs.alarmSensors")}</button>
          <button class="nav-btn ${this._section === "cameras" ? "active" : ""}" role="tab" aria-selected=${String(this._section === "cameras")} @click=${() => { this._section = "cameras"; }}>${t("cameras.title")}</button>
          <button class="nav-btn ${this._section === "outputs" ? "active" : ""}" role="tab" aria-selected=${String(this._section === "outputs")} @click=${() => { this._section = "outputs"; }}>${t("devices.tabs.alarmActions")}</button>
          <button class="nav-btn ${this._section === "events"  ? "active" : ""}" role="tab" aria-selected=${String(this._section === "events")} @click=${() => { this._section = "events";  }}>${t("devices.tabs.eventSources")}</button>
          <button class="nav-btn ${this._section === "lifecycle" ? "active" : ""}" role="tab" aria-selected=${String(this._section === "lifecycle")} @click=${() => { this._section = "lifecycle"; this._loadLifecycleCatalog(); }}>${t("devices.tabs.lifecycle")}</button>
        </div>
        <div class="header-actions">
          <rubise-context-help-button label=${t("help.devices.openAria")} @click=${this._openDevicesHelp}></rubise-context-help-button>
          <rubise-button outlined icon="mdi:refresh" @click=${() => { this._discover(); this._discoverMobileDevices(); }} ?disabled=${this._loading || this._mobileDiscovering}>
            ${this._loading ? t("common.loading") : t("common.refresh")}
          </rubise-button>
        </div>
      </div>

      ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
      ${this._entityCleanupFeedback ? html`
        <ha-alert alert-type="success">
          ${this._entityCleanupFeedback.action === "restore"
            ? t("devices.entityLifecycle.restoredFeedback")
            : this._entityCleanupFeedback.action === "purge"
              ? t("devices.entityLifecycle.purgedFeedback")
            : t("devices.entityLifecycle.excludedFeedback", {
                count: this._entityCleanupFeedback.detached || 0,
              })}
        </ha-alert>
      ` : ""}
      ${this._section === "lifecycle"
        ? this._renderLifecycleCenter()
        : this._section === "cameras"
          ? html`<ha-alarm-cameras .hass=${this.hass} .config=${this.config} .t=${this.t} @reload-config=${() => this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }))}></ha-alarm-cameras>`
        : html`${this._section !== "mobile" && this._loading && !this._entities ?
            html`<div class="loading-wrap"><ha-circular-progress active></ha-circular-progress></div>`
            : html`
                ${this._section === "inputs"  ? this._renderInputs()  : ""}
                ${this._section === "outputs" ? this._renderOutputs() : ""}
                ${this._section === "events"  ? this._renderEvents()  : ""}
                ${this._section === "mobile"  ? this._renderMobileDevices() : ""}
              `}`}
      ${this._renderManualNotifyDialog()}
      ${this._renderCustomNotificationEventDialog()}
      ${this._renderBindDialog()}
      ${this._renderCustomTargetDialog()}
      ${this._renderCustomEventDialog()}
      ${this._renderEvtSrcDialog()}
      ${this._renderHtml5RepairDialog()}
      ${this._renderRegistrationDialog()}
      ${this._renderNotificationSetupDialog()}
      ${this._renderNotificationTestDialog()}
      ${this._renderNotificationRemoveDialog()}
      ${this._renderNotificationRestoreDialog()}
      ${this._renderNotificationPurgeDialog()}
      ${this._renderLifecyclePreviewDialog()}
      ${this._helpOpen ? html`
        <rubise-context-help-dialog
          section=${this._section === "cameras" ? "cameras" : "devices"}
          .config=${this.config}
          .context=${{ activeSection: this._section, entities: this._entities, capabilities: this._capRegistry }}
          .t=${this.t}
          .initialTopic=${this._helpTopic}
          @context-help-close=${this._closeDevicesHelp}
          @context-help-local=${this._handleDevicesHelpLocal}>
        </rubise-context-help-dialog>
      ` : ""}
    `;
  }
}

customElements.define("ha-alarm-devices", HomeAlarmDevices);
