export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";
import "./context_help_button.js?v=6";
import "./context_help_dialog.js?v=15";
import { submitDialogMutation } from "./dialog_commit.js?v=4";

import {
  ALERT_ONLY_ZONE,
  classifyManagedSensorSource,
  formatDateTime,
  formatModeLabel,
  formatSensorSource,
  formatSensorType,
  formatZoneLabel,
  formatApiError,
  isHiddenZone,
  getLit,
} from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";
import "./mqtt_sensor_wizard.js?v=10";
import { modePolicySummary, sensorModePolicy, typeCanTriggerAlarm } from "./zone_policy.js?v=6";

const { LitElement, html, css } = getLit();

const SENSOR_TYPES = [
  { value: "pir",       label: "Motion (PIR)" },
  { value: "door",      label: "Door" },
  { value: "contact",   label: "Contact" },
  { value: "window",    label: "Window" },
  { value: "rf",        label: "RF Signal" },
  { value: "remote",    label: "Remote / Button" },
  { value: "vibration", label: "Vibration" },
  { value: "smoke",     label: "Smoke" },
  { value: "co",        label: "CO" },
  { value: "water",     label: "Water" },
  { value: "unknown",   label: "Unknown" },
];

const BINDING_KIND_LABELS = {
  rf_bridge_event: "RF Bridge",
  ha_entity_state: "Entity Binding",
  manual:          "Manual only",
  mqtt_state:      "MQTT state topic",
  mqtt_event:      "MQTT sensor_event",
  mqtt_sensor_event: "MQTT sensor_event",
};

const EVENTS = ["motion", "contact", "signal", "vibration", "smoke", "co", "water", "activity"];
const MQTT_TEXT_PAYLOAD_FIELDS = [
  "open_payloads",
  "closed_payloads",
  "active_payloads",
  "inactive_payloads",
  "wet_payloads",
  "dry_payloads",
  "detected_payloads",
  "clear_payloads",
];
const MQTT_DEFAULT_MAPPINGS = {
  pir: { active_payloads: "ON", inactive_payloads: "OFF" },
  motion: { active_payloads: "ON", inactive_payloads: "OFF" },
  door: { open_payloads: "OPEN", closed_payloads: "CLOSED" },
  contact: { open_payloads: "OPEN", closed_payloads: "CLOSED" },
  window: { open_payloads: "OPEN", closed_payloads: "CLOSED" },
  water: { wet_payloads: "WET", dry_payloads: "DRY" },
  smoke: { detected_payloads: "DETECTED", clear_payloads: "CLEAR" },
  co: { detected_payloads: "DETECTED", clear_payloads: "CLEAR" },
  vibration: { detected_payloads: "DETECTED", clear_payloads: "CLEAR" },
  remote: { active_payloads: "ON", inactive_payloads: "OFF" },
  unknown: { active_payloads: "ON", inactive_payloads: "OFF" },
};

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

class HomeAlarmSensors extends LitElement {
  static properties = {
    hass:            { attribute: false },
    config:          { attribute: false },
    t:               { attribute: false },
    language:        { attribute: false },
    clockFormat:     { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _dialog:         { state: true },
    _form:           { state: true },
    _saving:         { state: true },
    _error:          { state: true },
    _unmanagedOpen:  { state: true },
    _confirmText:    { state: true },
    _bindingDialog:  { state: true },
    _bindingForm:    { state: true },
    _bindingError:   { state: true },
    _missingEntity:  { state: true },
    _extDialog:      { state: true },
    _extForm:        { state: true },
    _extSaving:      { state: true },
    _extError:       { state: true },
    _actionMessage:  { state: true },
    _helpOpen:       { state: true },
    _helpTopic:      { state: true },
    _sensorSearch:   { state: true },
    _sourceFilter:   { state: true },
    _statusFilter:   { state: true },
    _expandedGroups: { state: true },
    _expandedSensors:{ state: true },
    _mqttWizard:     { state: true },
    _mqttDeviceHealth: { state: true },
    _mqttRecent:     { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; min-width: 0; max-width: 100%; overflow-x: clip; }
    ha-card { margin-bottom: var(--rubise-space-4); border-radius: var(--rubise-radius-lg); }
    :host > ha-alert { margin-bottom: var(--rubise-space-3); }

    /* ── Legacy list surfaces (dialogs and secondary views) ─── */
    .section-title {
      font: var(--rubise-font-eyebrow); letter-spacing: 0.06em; text-transform: uppercase;
      color: var(--rubise-text-2); padding: var(--rubise-space-2) var(--rubise-space-4) var(--rubise-space-1);
    }
    .section-desc { padding: 2px var(--rubise-space-4) var(--rubise-space-3); font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .sensor-row {
      display: flex; align-items: center; gap: var(--rubise-space-3); flex-wrap: wrap;
      padding: var(--rubise-space-3) var(--rubise-space-4); border-top: 1px solid var(--rubise-border);
    }
    .sensor-info { flex: 1; min-width: 0; }
    .sensor-name { font: var(--rubise-font-label); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .sensor-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; }
    .row-detail { display: block; margin-top: 3px; overflow-wrap: anywhere; }
    .actions { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
    .add-row { display: flex; gap: var(--rubise-space-2); justify-content: flex-end; padding: var(--rubise-space-2) var(--rubise-space-4) var(--rubise-space-4); flex-wrap: wrap; }
    .source-warning {
      margin: 0 var(--rubise-space-4) var(--rubise-space-3);
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-warning-tint);
      color: var(--rubise-text);
      font: var(--rubise-font-meta);
      display: flex; align-items: flex-start; gap: var(--rubise-space-2);
    }
    .source-warning ha-icon { --mdc-icon-size: 18px; color: var(--rubise-warning-text); flex: 0 0 auto; }
    .unmanaged-toggle {
      display: flex; align-items: center; gap: var(--rubise-space-2); padding: var(--rubise-space-3) var(--rubise-space-4);
      cursor: pointer; font: var(--rubise-font-meta); color: var(--rubise-text-2); border-top: 1px solid var(--rubise-border);
    }
    .unmanaged-toggle:hover { color: var(--rubise-text); }
    .empty-row { padding: var(--rubise-space-4); font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .section-help {
      display: inline-flex; align-items: center; gap: 6px; margin: 0 var(--rubise-space-4) var(--rubise-space-3); padding: 5px 9px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-xs);
      color: var(--rubise-accent-text); background: transparent; font: inherit; font-size: 12px; cursor: pointer;
    }
    .section-help:hover { border-color: var(--rubise-accent); background: var(--rubise-accent-tint); }
    .section-help:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .section-help ha-icon { --mdc-icon-size: 18px; }

    /* ── Badges ─────────────────────────────────────────────── */
    .badge {
      display: inline-flex; align-items: center; min-height: 20px; padding: 1px 8px;
      border-radius: var(--rubise-radius-pill); font-size: 11px; font-weight: 600; letter-spacing: 0.02em;
      line-height: 1.2; white-space: nowrap;
    }
    .badge-type { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .badge-disabled { background: var(--rubise-neutral-tint); color: var(--rubise-text-2); }
    .badge-unmanaged { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .badge-source { background: var(--rubise-info-tint); color: var(--rubise-info-text); margin-left: 2px; }
    .badge-source.rf { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .badge-source.mqtt { background: color-mix(in srgb, var(--accent-color, var(--rubise-info)) 14%, transparent); color: color-mix(in srgb, var(--accent-color, var(--rubise-info)) 75%, var(--rubise-text)); }
    .badge-source.ha { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .badge-source.custom { background: var(--rubise-neutral-tint); color: var(--rubise-text-2); }

    /* ── Dialog primitives ──────────────────────────────────── */
    .dialog-form { display: flex; flex-direction: column; gap: var(--rubise-space-4); min-width: 0; }
    select.ha-select { width: 100%; }
    ha-alert { margin: 0; display: block; }
    .dialog-actions {
      display: flex; justify-content: flex-end; gap: var(--rubise-space-2); flex-wrap: wrap;
      padding-top: var(--rubise-space-4); border-top: 1px solid var(--rubise-border);
    }
    .field-row {
      display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3);
      padding: var(--rubise-space-2) 0;
    }
    .field-label { font: var(--rubise-font-label); color: var(--rubise-text); }
    .bindings-section { margin-top: 4px; }
    .advanced-section {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      padding: var(--rubise-space-2) var(--rubise-space-3);
      background: var(--rubise-surface-inset);
    }
    .advanced-section summary {
      cursor: pointer; font: var(--rubise-font-eyebrow); letter-spacing: 0.06em; text-transform: uppercase;
      color: var(--rubise-text-2); padding: 4px 0;
    }
    .advanced-section__body { display: grid; gap: var(--rubise-space-3); margin-top: var(--rubise-space-3); }
    .advanced-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-3); }
    @media (max-width: 560px) { .advanced-grid { grid-template-columns: 1fr; } }
    .bindings-title {
      font: var(--rubise-font-eyebrow); letter-spacing: 0.06em; text-transform: uppercase;
      color: var(--rubise-text-2); margin-bottom: 6px;
    }
    .binding-row { display: flex; align-items: center; gap: var(--rubise-space-2); padding: 6px 0; border-bottom: 1px solid var(--rubise-border); }
    .binding-info { flex: 1; font-size: 13px; }
    .binding-entity { font-size: 11.5px; color: var(--rubise-text-2); }
    .confirm-input-row { display: flex; flex-direction: column; gap: 4px; }
    .confirm-label { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .danger-btn { --mdc-theme-primary: var(--rubise-danger); }
    .danger-btn[raised] { --mdc-theme-on-primary: #fff; }

    /* ── Modern manager ─────────────────────────────────────── */
    .sensor-manager { display: grid; gap: var(--rubise-space-4); min-width: 0; max-width: 100%; overflow-x: clip; }
    .guided-test-action {
      display: inline-flex; align-items: center; justify-content: center; gap: 7px; min-height: 38px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); padding: 0 12px;
      color: var(--rubise-text); background: var(--rubise-surface); font: inherit; font-size: 13.5px; font-weight: 600; cursor: pointer;
      transition: background var(--rubise-transition), border-color var(--rubise-transition);
    }
    .guided-test-action.primary { border-color: color-mix(in srgb, var(--rubise-accent) 40%, var(--rubise-border)); color: var(--rubise-accent-text); background: var(--rubise-accent-tint); }
    .guided-test-action:hover { border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border)); background: color-mix(in srgb, var(--rubise-accent) 8%, var(--rubise-surface)); }
    .guided-test-action ha-icon { --mdc-icon-size: 18px; }

    /* Menus */
    .add-menu, .action-menu { position: relative; }
    .add-menu summary, .action-menu summary {
      list-style: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 4px;
      min-height: 38px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); padding: 0 12px;
      color: var(--rubise-text); background: var(--rubise-surface); font-weight: 600; font-size: 13.5px;
      transition: background var(--rubise-transition), border-color var(--rubise-transition);
    }
    .add-menu summary { background: var(--rubise-accent); border-color: var(--rubise-accent); color: var(--rubise-on-accent); }
    .add-menu summary ha-icon { --mdc-icon-size: 18px; }
    .action-menu summary { min-width: 38px; padding: 0; color: var(--rubise-text-2); }
    .action-menu summary ha-icon { --mdc-icon-size: 20px; }
    .add-menu summary::-webkit-details-marker, .action-menu summary::-webkit-details-marker { display: none; }
    .add-menu[open] summary, .add-menu summary:hover { filter: brightness(1.08); }
    .action-menu[open] summary, .action-menu summary:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .menu-popover {
      position: absolute; z-index: 10; right: 0; top: calc(100% + 6px); width: max-content; min-width: 220px;
      display: grid; padding: 6px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface); box-shadow: var(--rubise-shadow-md);
    }
    .menu-popover button {
      border: 0; border-radius: var(--rubise-radius-xs); padding: 9px 12px; text-align: left; cursor: pointer;
      color: var(--rubise-text); background: transparent; font: inherit; font-size: 13.5px;
    }
    .menu-popover button:hover, .menu-popover button:focus-visible { background: var(--rubise-neutral-tint); outline: none; }
    .menu-popover button.danger { color: var(--rubise-danger-text); }

    /* Summary + tools */
    .summary-strip {
      display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); overflow: hidden;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg); background: var(--rubise-surface);
    }
    .summary-item { display: grid; gap: 3px; padding: var(--rubise-space-3) var(--rubise-space-4); border-right: 1px solid var(--rubise-border); min-width: 0; }
    .summary-item:last-child { border-right: 0; }
    .summary-value { color: var(--rubise-text); font-size: 22px; font-weight: 600; line-height: 1.15; font-variant-numeric: tabular-nums; }
    .summary-label { font: var(--rubise-font-eyebrow); letter-spacing: 0.05em; text-transform: uppercase; color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .sensor-tools {
      display: grid; grid-template-columns: 1fr; gap: var(--rubise-space-3);
      padding: var(--rubise-space-4); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
    }
    .filter-stack { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-2); flex-wrap: wrap; }
    .filter-chips { display: flex; gap: 6px; flex-wrap: wrap; }
    .filter-chip {
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill); padding: 7px 12px;
      color: var(--rubise-text-2); background: transparent; cursor: pointer; font: inherit; font-size: 13px; font-weight: 500;
      transition: background var(--rubise-transition), color var(--rubise-transition), border-color var(--rubise-transition);
    }
    .filter-chip:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .filter-chip[selected] { color: var(--rubise-accent-text); background: var(--rubise-accent-tint); border-color: color-mix(in srgb, var(--rubise-accent) 45%, transparent); font-weight: 600; }
    .status-select { min-width: 170px; width: auto; }

    /* Source groups */
    .source-group { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg); background: var(--rubise-surface); overflow: visible; }
    .source-header {
      width: 100%; display: grid; grid-template-columns: auto minmax(0, 1fr) auto auto; gap: var(--rubise-space-3);
      align-items: center; padding: var(--rubise-space-4) var(--rubise-space-5); border: 0; color: var(--rubise-text);
      background: transparent; text-align: left; cursor: pointer; font: inherit; border-radius: var(--rubise-radius-lg);
    }
    .source-header:hover { background: var(--rubise-neutral-tint); }
    .source-header[aria-expanded="true"] { border-bottom-left-radius: 0; border-bottom-right-radius: 0; }
    .source-header:focus-visible, .filter-chip:focus-visible, .add-menu summary:focus-visible, .action-menu summary:focus-visible, .guided-test-action:focus-visible {
      outline: none; box-shadow: var(--rubise-focus-ring);
    }
    .source-icon {
      color: var(--rubise-accent-text); --mdc-icon-size: 22px;
      width: 40px; height: 40px; display: inline-flex; align-items: center; justify-content: center;
      border-radius: var(--rubise-radius-sm); background: var(--rubise-accent-tint);
    }
    .source-header > ha-icon:last-child { color: var(--rubise-text-2); }
    .source-title { font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .source-description { margin-top: 2px; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .source-counts { display: flex; gap: 6px; flex-wrap: wrap; justify-content: flex-end; }
    .count-badge, .status-badge {
      display: inline-flex; align-items: center; min-height: 22px; border-radius: var(--rubise-radius-pill); padding: 2px 9px;
      background: var(--rubise-neutral-tint); color: var(--rubise-text-2); font-size: 11.5px; font-weight: 600; white-space: nowrap;
    }
    .count-badge.warning, .status-badge.warning { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .group-toolbar { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; padding: 0 var(--rubise-space-5) var(--rubise-space-3) calc(var(--rubise-space-5) + 52px); }
    .group-body { border-top: 1px solid var(--rubise-border); }

    /* Sensor cards */
    .sensor-card { border-bottom: 1px solid var(--rubise-border); min-width: 0; }
    .sensor-card:last-child { border-bottom: 0; }
    .sensor-card.disabled { opacity: .68; }
    .sensor-card.needs-attention { box-shadow: inset 3px 0 var(--rubise-warning); }
    .sensor-card-head {
      display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-5); min-width: 0;
    }
    .sensor-card-icon {
      --mdc-icon-size: 22px; color: var(--rubise-text-2);
      width: 40px; height: 40px; display: inline-flex; align-items: center; justify-content: center;
      border-radius: var(--rubise-radius-sm); background: var(--rubise-neutral-tint);
    }
    .sensor-primary { min-width: 0; display: grid; gap: 3px; }
    .sensor-title-row { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
    .sensor-title-row h3 { margin: 0; font: var(--rubise-font-label); font-weight: 600; overflow-wrap: anywhere; }
    .sensor-line { font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .sensor-card-actions { display: flex; align-items: center; justify-content: flex-end; gap: 6px; flex-wrap: wrap; }
    .expand-button {
      min-width: 38px; min-height: 38px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text-2); background: transparent; cursor: pointer; display: inline-grid; place-items: center;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .expand-button:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .expand-button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .sensor-card-details {
      padding: var(--rubise-space-4) var(--rubise-space-5); display: grid; gap: var(--rubise-space-3);
      background: var(--rubise-surface-inset); border-top: 1px solid var(--rubise-border);
    }
    .detail-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--rubise-space-3); }
    .detail-panel { border: 1px solid var(--rubise-border-soft); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3) var(--rubise-space-4); min-width: 0; background: var(--rubise-surface); }
    .detail-panel h4 { margin: 0 0 var(--rubise-space-2); font: var(--rubise-font-eyebrow); letter-spacing: 0.06em; text-transform: uppercase; color: var(--rubise-text-2); }
    .detail-list { display: grid; grid-template-columns: minmax(110px, auto) 1fr; gap: 6px var(--rubise-space-3); margin: 0; font: var(--rubise-font-meta); font-size: 13px; }
    .detail-list dt { color: var(--rubise-text-2); }
    .detail-list dd { margin: 0; overflow-wrap: anywhere; color: var(--rubise-text); }
    .management-actions { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; align-items: center; }
    .empty-state { padding: var(--rubise-space-5) var(--rubise-space-4); text-align: center; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .empty-state strong { display: block; color: var(--rubise-text); font: var(--rubise-font-label); font-weight: 600; margin-bottom: 4px; }
    .unmanaged-card, .mapping-card {
      display: grid; grid-template-columns: auto minmax(0,1fr) auto; gap: var(--rubise-space-3); align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-5); border-bottom: 1px solid var(--rubise-border);
    }
    .unmanaged-card > ha-icon, .mapping-card > ha-icon {
      --mdc-icon-size: 22px; color: var(--rubise-text-2);
      width: 40px; height: 40px; display: inline-flex; align-items: center; justify-content: center;
      border-radius: var(--rubise-radius-sm); background: var(--rubise-neutral-tint);
    }
    .unmanaged-card > div, .mapping-card > div { min-width: 0; display: grid; gap: 3px; }
    .unmanaged-card:last-child, .mapping-card:last-child { border-bottom: 0; }
    .technical { font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace); font-size: 12px; overflow-wrap: anywhere; }
    .warning-line { color: var(--rubise-warning-text); }
    .recent-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
    .recent-list li { display: flex; gap: var(--rubise-space-2); justify-content: space-between; align-items: center; flex-wrap: wrap; border-top: 1px solid var(--rubise-border); padding-top: 4px; }
    .visually-hidden { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }

    /* ── Responsive ─────────────────────────────────────────── */
    @media (max-width: 960px) {
      .summary-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .summary-item:nth-child(3) { border-right: 0; }
      .summary-item:nth-child(-n+3) { border-bottom: 1px solid var(--rubise-border); }
      .filter-stack { justify-content: flex-start; }
      .detail-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 700px) {
      .source-header, .sensor-card-head, .unmanaged-card, .mapping-card { grid-template-columns: 1fr; }
      .sensor-card-actions, .source-counts { justify-content: flex-start; }
      .source-header { gap: 7px; }
      .source-icon { display: none; }
      .source-header > ha-icon:last-child { display: none; }
      .group-toolbar { padding-left: var(--rubise-space-4); }
      .sensor-card-head, .sensor-card-details, .source-header, .unmanaged-card, .mapping-card { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      /* Anchor menus to the button row: beside the button they run off a phone screen. */
      .add-menu, .action-menu { position: static; }
      .header-actions, .sensor-card-actions { position: relative; }
      .menu-popover { left: 0; right: auto; max-width: min(280px, calc(100vw - 48px)); }
    }
    @media (max-width: 480px) {
      .summary-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .summary-item, .summary-item:nth-child(3) { border-right: 1px solid var(--rubise-border); border-bottom: 1px solid var(--rubise-border); }
      .summary-item:nth-child(even) { border-right: 0; }
      .summary-item:nth-last-child(-n+2) { border-bottom: 0; }
      .filter-stack, .filter-chips, .management-actions { align-items: stretch; }
      .filter-chip { flex: 1 1 auto; }
      .status-select { width: 100%; }
    }

  `);

  constructor() {
    super();
    this._dialog        = null;
    this._form          = {};
    this._saving        = false;
    this._error         = null;
    this._unmanagedOpen = false;
    this._confirmText   = "";
    this._bindingDialog = null;
    this._bindingForm   = {};
    this._bindingError  = null;
    this._missingEntity = null;
    this._extDialog     = null;
    this._extForm       = {};
    this._extSaving     = false;
    this._extError      = null;
    this._actionMessage = null;
    this._helpOpen      = false;
    this._helpTopic     = "overview";
    this._sensorSearch  = "";
    this._sourceFilter  = "all";
    this._statusFilter  = "all";
    this._expandedGroups = new Set();
    this._groupsChosen = false;
    this._expandedSensors = new Set();
    this._mqttWizard = null;
    this._mqttDeviceHealth = {};
    this._mqttRecent = {};
    this._mqttHealthLoadedAt = 0;
  }

  willUpdate(changed) {
    super.willUpdate?.(changed);
    if (!this._groupsChosen && changed.has("config")) this._openFirstUsedGroup();
  }

  // Once, so no group opens or closes by itself after that.
  _openFirstUsedGroup() {
    const sensors = Object.values(this.config?.sensor_manager?.sensors ?? {});
    const used = this._modernSourceGroups(sensors).find(group => group.sensors.length);
    if (!used) return;
    this._groupsChosen = true;
    this._expandedGroups = new Set([used.key]);
  }

  updated(changed) {
    super.updated?.(changed);
    if (changed.has("config")) this._loadMqttHealth();
  }

  requestPanelRefresh() {
    this.requestUpdate();
  }

  _dispatch(section, data, options = {}) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true, detail: { section, data, ...options },
    }));
  }

  _closeDialog() {
    this._dialog = null; this._form = {}; this._error = null;
    this._saving = false; this._confirmText = "";
  }

  _patchForm(patch) { this._form = { ...this._form, ...patch }; }

  _retainedPolicy(form, prefix = "") {
    return form[`${prefix}retained_policy`] || (form[`${prefix}ignore_retained`] === false && form[`${prefix}retained_can_trigger_alarm`] ? "trigger" : "ignore");
  }

  _notifyToast(message) {
    this.dispatchEvent(new CustomEvent("hass-notification", {
      detail: { message },
      bubbles: true,
      composed: true,
    }));
  }

  _retainedSelector(form, prefix = "") {
    const t = this.t || (key => key);
    return html`<label>${t("mqttReliability.retainedPolicy")}
      <select class="ha-select" @change=${e => {
        const policy = e.target.value;
        const patch = { [`${prefix}retained_policy`]: policy, [`${prefix}ignore_retained`]: policy === "ignore", [`${prefix}retained_can_trigger_alarm`]: policy === "trigger" };
        if (prefix) this._patchForm(patch); else this._patchBindingForm(patch);
      }}>
        ${["ignore", "state_only", "trigger"].map(policy => html`<option value=${policy} ?selected=${this._retainedPolicy(form, prefix) === policy}>${t(`mqttReliability.${policy}`)}</option>`)}
      </select>
    </label>`;
  }

  _defaultActivityCoalescingOverride(sensor = null) {
    const override = sensor?.activity_coalescing || {};
    return {
      mode: override.mode || "default",
      gap_seconds: override.gap_seconds ?? 5,
      max_session_seconds: override.max_session_seconds ?? 10,
    };
  }

  _activityCoalescingFormPatch(sensor = null) {
    const override = this._defaultActivityCoalescingOverride(sensor);
    return {
      coalescing_mode: override.mode,
      coalescing_gap_seconds: override.gap_seconds,
      coalescing_max_session_seconds: override.max_session_seconds,
    };
  }

  _activityCoalescingOverrideFromForm() {
    const f = this._form || {};
    const mode = String(f.coalescing_mode || "default").trim().toLowerCase();
    return {
      mode: ["default", "enabled", "disabled"].includes(mode) ? mode : "default",
      gap_seconds: Number(f.coalescing_gap_seconds || 5),
      max_session_seconds: Number(f.coalescing_max_session_seconds || 10),
    };
  }

  _mqttMappingDefaults(sensorType = "unknown") {
    const empty = Object.fromEntries(MQTT_TEXT_PAYLOAD_FIELDS.map(key => [key, ""]));
    return { ...empty, ...(MQTT_DEFAULT_MAPPINGS[sensorType] || MQTT_DEFAULT_MAPPINGS.unknown) };
  }

  _openHelp(event, topic = "overview") {
    this._helpReturnTarget = event?.currentTarget || null;
    this._helpReturnScrollY = window.scrollY;
    this._helpTopic = topic;
    this._helpOpen = true;
  }

  /** Why a sensor wasn't saved. Someone else may have deleted it meanwhile. */
  _saveErrorText(error) {
    const t = this.t || ((key) => key);
    const reason = formatApiError(error, t("errors.saveFailed"));
    return reason === "sensor_not_found" ? t("devices.errors.sensorNotFound") : reason;
  }

  async openGuidedTest(view = "setup") {
    try {
      const module = await import("./guided_test_dialog.js?v=16");
      await module.openGuidedTestDialog({ hass: this.hass, t: this.t, language: this.language, clockFormat: this.clockFormat, view });
    } catch (error) {
      this._error = formatApiError(error, (this.t || ((key) => key))("errors.actionFailed"));
      this.requestUpdate();
    }
  }

  _closeHelp() {
    const target = this._helpReturnTarget;
    const scrollY = this._helpReturnScrollY;
    this._helpOpen = false;
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: "auto" });
      target?.focus?.();
    });
  }

  _helpLink(topic, key) {
    const t = this.t || ((value) => value);
    return html`
      <button type="button" class="section-help" @click=${(event) => this._openHelp(event, topic)}>
        <ha-icon icon="mdi:help-circle-outline"></ha-icon>${t(key)}
      </button>
    `;
  }

  _helpContext() {
    const sensors = Object.values(this.config?.sensor_manager?.sensors ?? {});
    const managedIds = new Set(sensors.map((sensor) => sensor.sensor_id));
    const assigned = new Set(Object.values(this.config?.zones ?? {}).flatMap((zone) => zone?.sensors ?? []));
    const alertOnly = new Set(this.config?.zones?.[ALERT_ONLY_ZONE]?.sensors ?? []);
    const stats = this.config?.sensor_stats ?? {};
    return {
      snapshot: {
        managed: sensors.length,
        enabled: sensors.filter((sensor) => sensor.enabled !== false).length,
        alertOnly: sensors.filter((sensor) => alertOnly.has(sensor.sensor_id)).length,
        unassigned: sensors.filter((sensor) => !assigned.has(sensor.sensor_id)).length,
        unmanaged: Object.keys(stats).filter((id) => !managedIds.has(id)).length,
        externalMappings: (this.config?.sensor_manager?.external_event_sources ?? []).length,
      },
    };
  }

  _defaultBindingForm(kind = "ha_entity_state") {
    return {
      kind,
      enabled: true,
      entity_id: "",
      active_states: "on",
      topic: "",
      payload_format: "text",
      qos: 1,
      ignore_retained: true,
      retained_can_trigger_alarm: false,
      retained_policy: "ignore",
      ...this._mqttMappingDefaults(this._form?.sensor_type || this._dialog?.sensor?.sensor_type),
      case_sensitive: true,
      trim_whitespace: true,
      normalize_line_endings: true,
      strip_surrounding_quotes: false,
      unknown_payload_policy: "reject_keep_state",
      json_sensor_id_path: "id",
      json_state_path: "state",
      json_event_path: "event",
      json_name_path: "name",
      match_sensor_id: "",
    };
  }

  _patchBindingForm(patch) {
    this._bindingForm = { ...this._bindingForm, ...patch };
  }

  _csvToList(value) {
    return String(value ?? "")
      .split(",")
      .map(item => item.trim())
      .filter(Boolean);
  }

  _bindingListText(values) {
    return Array.isArray(values) ? values.join(", ") : "";
  }

  _normalizeMappingValue(value, form) {
    let result = String(value ?? "");
    if (form.normalize_line_endings !== false) result = result.replace(/\r\n?/g, "\n");
    if (form.trim_whitespace !== false) result = result.trim();
    if (form.strip_surrounding_quotes && result.length >= 2 && result[0] === result.at(-1) && ["'", '"'].includes(result[0])) result = result.slice(1, -1);
    return form.case_sensitive === false ? result.toLocaleLowerCase() : result;
  }

  _mappingOverlap(form, mappings) {
    const normalize = value => this._normalizeMappingValue(value, form);
    const activeFields = ["open_payloads", "active_payloads", "wet_payloads", "detected_payloads"];
    const inactiveFields = ["closed_payloads", "inactive_payloads", "dry_payloads", "clear_payloads"];
    const values = fields => new Set(fields.flatMap(field => mappings[field] || []).map(normalize));
    const active = values(activeFields);
    return [...values(inactiveFields)].filter(value => active.has(value));
  }

  _mappingListsForType(sensorType, activeValues, inactiveValues) {
    const result = Object.fromEntries(MQTT_TEXT_PAYLOAD_FIELDS.map(key => [key, []]));
    const type = String(sensorType || "unknown");
    if (["door", "contact", "window"].includes(type)) {
      result.open_payloads = activeValues;
      result.closed_payloads = inactiveValues;
    } else if (type === "water") {
      result.wet_payloads = activeValues;
      result.dry_payloads = inactiveValues;
    } else if (["smoke", "co", "vibration"].includes(type)) {
      result.detected_payloads = activeValues;
      result.clear_payloads = inactiveValues;
    } else {
      result.active_payloads = activeValues;
      result.inactive_payloads = inactiveValues;
    }
    return result;
  }

  _bindingSummary(binding, t) {
    if (!binding || typeof binding !== "object") return "";
    if (binding.kind === "ha_entity_state") return binding.config?.entity_id || "";
    if (binding.kind === "mqtt_state") {
      const topic = binding.config?.topic || "";
      const format = binding.config?.payload_format || "text";
      return topic ? `${topic} · ${format}` : format;
    }
    return "";
  }

  _sensorSource(sensor) {
    return classifyManagedSensorSource(sensor);
  }

  _canonicalDeleteSource(sensor) {
    const source = this._sensorSource(sensor);
    return source === "custom" || source === "unknown" ? "rubise_internal" : source;
  }

  _sourceBadge(source) {
    const label = formatSensorSource({ origin: source }, this.t);
    const cssClass = source === "integrated_rf_bridge" || source === "external_rf_bridge"
      ? "rf"
      : source === "mqtt"
        ? "mqtt"
        : source === "ha_entity"
          ? "ha"
          : "custom";
    return html`<span class=${`badge badge-source ${cssClass}`}>${label}</span>`;
  }

  _isAlertOnlySensor(sensorId) {
    const zone = this.config?.zones?.[ALERT_ONLY_ZONE];
    return Array.isArray(zone?.sensors) && zone.sensors.includes(sensorId);
  }

  _firstBinding(sensor, kind) {
    return (sensor.bindings ?? []).find(binding => binding?.kind === kind);
  }

  _openDevices() {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab: "devices", section: "inputs" },
    }));
  }

  _openRfBridge() {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab: "rf_bridge" },
    }));
  }

  _buildMqttBindingFromAddForm(t) {
    const f = this._form;
    const topic = String(f.mqtt_topic || "").trim();
    if (!topic) {
      this._error = t("sensors.bindings.validation.topicRequired");
      return null;
    }
    if (topic.includes("+") || topic.includes("#")) {
      this._error = t("sensors.bindings.validation.wildcardsNotSupported");
      return null;
    }
    const qos = Number(f.mqtt_qos);
    if (![0, 1, 2].includes(qos)) {
      this._error = t("sensors.bindings.validation.invalidQos");
      return null;
    }
    const payloadFormat = String(f.mqtt_payload_format || "text");
    const activePayloads = this._csvToList(f.mqtt_active_payloads);
    const inactivePayloads = this._csvToList(f.mqtt_inactive_payloads);
    if (payloadFormat === "text" && activePayloads.length === 0 && inactivePayloads.length === 0) {
      this._error = t("sensors.bindings.validation.payloadMappingRequired");
      return null;
    }
    if (payloadFormat === "json" && !String(f.mqtt_json_state_path || "").trim()) {
      this._error = t("sensors.bindings.validation.jsonStatePathRequired");
      return null;
    }
    const sensorId = String(f.sensor_id || "").trim();
    const textMappings = this._mappingListsForType(f.sensor_type, activePayloads, inactivePayloads);
    const config = {
      topic,
      payload_format: payloadFormat,
      qos,
      ignore_retained: f.mqtt_ignore_retained !== false,
      retained_can_trigger_alarm: Boolean(f.mqtt_retained_can_trigger_alarm),
      retained_policy: this._retainedPolicy(f, "mqtt_"),
      case_sensitive: true,
      trim_whitespace: true,
      normalize_line_endings: true,
      strip_surrounding_quotes: false,
      unknown_payload_policy: "reject_keep_state",
      ...textMappings,
    };
    if (payloadFormat === "json") {
      config.json_state_path = String(f.mqtt_json_state_path || "state").trim();
      const sensorPath = String(f.mqtt_json_sensor_id_path || "").trim();
      if (sensorPath) config.json_sensor_id_path = sensorPath;
      if (sensorPath) config.match_sensor_id = sensorId;
    }
    return {
      kind: "mqtt_state",
      enabled: true,
      id: `mqtt_${slugify(sensorId || "sensor")}_state`,
      config,
    };
  }

  _buildHaEntityBindingFromAddForm(t) {
    const entityId = String(this._form.ha_entity_id || "").trim();
    if (!entityId) {
      this._error = t("sensors.bindings.validation.entityIdRequired");
      return null;
    }
    if (!entityId.startsWith("binary_sensor.")) {
      this._error = t("sensors.validation.binarySensorRequired");
      return null;
    }
    this._error = null;
    if (this._askAboutMissingEntity(entityId)) return null;
    return {
      kind: "ha_entity_state",
      enabled: true,
      config: {
        entity_id: entityId,
        active_states: this._csvToList(this._form.ha_active_states || "on"),
      },
    };
  }

  // An entity can be missing because of a typing mistake, or because its integration
  // hasn't loaded yet. The first Save shows a warning, the second one saves it anyway.
  _askAboutMissingEntity(entityId) {
    const states = this.hass?.states;
    if (!states || states[entityId] || this._missingEntity === entityId) return false;
    this._missingEntity = entityId;
    return true;
  }

  _missingEntityShown(typed) {
    const entityId = String(typed || "").trim();
    return Boolean(entityId) && this._missingEntity === entityId && !this.hass?.states?.[entityId];
  }

  _renderMissingEntity(typed) {
    if (!this._missingEntityShown(typed)) return "";
    const t = this.t || ((key) => key);
    return html`<ha-alert alert-type="warning" role="alert">${t("sensors.bindings.entityMissing", { entity: String(typed).trim() })}</ha-alert>`;
  }

  // ── Open dialogs ─────────────────────────────────────────────────

  _openAdd(source = "custom", preset = {}) {
    const sensorId = preset.sensor_id || "";
    this._missingEntity = null;
    this._dialog = { mode: "add", source };
    this._form = {
      sensor_id: sensorId,
      sensor_name: preset.sensor_name || "",
      sensor_type: preset.sensor_type || "pir",
      enabled: true,
      origin: source,
      mqtt_input_mode: "state_topic",
      mqtt_topic: sensorId ? `test/${sensorId}/state` : "",
      mqtt_payload_format: "text",
      mqtt_qos: 1,
      mqtt_ignore_retained: true,
      mqtt_retained_can_trigger_alarm: false,
      mqtt_retained_policy: "ignore",
      mqtt_active_payloads: (MQTT_DEFAULT_MAPPINGS[preset.sensor_type || "pir"]?.active_payloads || MQTT_DEFAULT_MAPPINGS[preset.sensor_type || "pir"]?.open_payloads || MQTT_DEFAULT_MAPPINGS[preset.sensor_type || "pir"]?.wet_payloads || MQTT_DEFAULT_MAPPINGS[preset.sensor_type || "pir"]?.detected_payloads || "ON"),
      mqtt_inactive_payloads: (MQTT_DEFAULT_MAPPINGS[preset.sensor_type || "pir"]?.inactive_payloads || MQTT_DEFAULT_MAPPINGS[preset.sensor_type || "pir"]?.closed_payloads || MQTT_DEFAULT_MAPPINGS[preset.sensor_type || "pir"]?.dry_payloads || MQTT_DEFAULT_MAPPINGS[preset.sensor_type || "pir"]?.clear_payloads || "OFF"),
      mqtt_json_state_path: "state",
      mqtt_json_sensor_id_path: "",
      ha_entity_id: "",
      ha_active_states: "on",
    };
    this._error = null; this._saving = false;
  }

  _openEdit(sensor) {
    this._dialog = { mode: "edit", sensor };
    this._form = {
      sensor_name: sensor.sensor_name,
      sensor_type: sensor.sensor_type,
      enabled: sensor.enabled !== false,
      bindings: JSON.parse(JSON.stringify(sensor.bindings ?? [])),
      ...this._activityCoalescingFormPatch(sensor),
    };
    this._error = null; this._saving = false;
  }

  _openInject(sensor) {
    this._dialog = { mode: "inject", sensor };
    this._form = { event: "activity", state: "", alarm_state: "" };
    this._error = null; this._saving = false;
  }

  _openResetStats(sensor) {
    this._dialog = { mode: "reset_stats", sensor };
    this._error = null; this._saving = false;
  }

  _openClearHistory(sensor) {
    this._dialog = { mode: "clear_history", sensor };
    this._confirmText = "";
    this._error = null; this._saving = false;
  }

  _openDelete(sensor) {
    this._dialog = { mode: "delete", sensor };
    this._form = {};
    this._confirmText = "";
    this._error = null; this._saving = false;
  }

  _deleteDependencies(sensor) {
    const sensorId = sensor?.sensor_id;
    const zones = Object.values(this.config?.zones || {})
      .filter(zone => (zone?.sensors || []).includes(sensorId)).length;
    const modes = Object.values(this.config?.modes || {})
      .reduce((count, mode) => count + ["sensors", "sensor_ids", "excluded_sensors"]
        .filter(field => (mode?.[field] || []).includes(sensorId)).length, 0);
    const alertRules = (this.config?.notifications?.sensor_alerts?.rules || [])
      .filter(rule => (rule?.sensor_ids || rule?.sensors || []).includes(sensorId) || rule?.sensor_id === sensorId).length;
    const referencesSensor = value => {
      if (Array.isArray(value)) return value.some(referencesSensor);
      if (value && typeof value === "object") return Object.values(value).some(referencesSensor);
      return value === sensorId;
    };
    const recipes = this.config?.sensor_manager?.recipes || {};
    const recipeRules = Object.values(recipes).reduce((count, group) => {
      const rules = Array.isArray(group) ? group : group?.rules;
      return count + (Array.isArray(rules) ? rules.filter(referencesSensor).length : 0);
    }, 0);
    return {
      bindings: (sensor?.bindings || []).length,
      memberships: zones + modes,
      rules: alertRules + recipeRules,
    };
  }

  _openPromote(sensorId, stats, source = "custom") {
    const slug = slugify(stats.sensor_name || sensorId);
    this._openAdd(source, {
      sensor_id:   slug || sensorId,
      sensor_name: stats.sensor_name || sensorId,
      sensor_type: stats.sensor_type || "unknown",
    });
  }

  // ── Binding sub-dialog ───────────────────────────────────────────

  _openAddBinding() {
    this._bindingDialog = { mode: "add" };
    this._bindingForm = this._defaultBindingForm("ha_entity_state");
    this._bindingError = null;
    this._missingEntity = null;
  }

  _openEditBinding(index, binding) {
    const config = binding?.config || {};
    this._bindingDialog = { mode: "edit", index };
    this._bindingForm = {
      ...this._defaultBindingForm(binding?.kind || "mqtt_state"),
      ...config,
      kind: binding?.kind || "mqtt_state",
      enabled: binding?.enabled !== false,
      ...Object.fromEntries(MQTT_TEXT_PAYLOAD_FIELDS.map(key => [key, this._bindingListText(config[key])])),
      active_states: this._bindingListText(config.active_states),
      match_sensor_id: Array.isArray(config.match_sensor_id) ? config.match_sensor_id.join(", ") : (config.match_sensor_id ?? ""),
      retrigger_seconds: config.retrigger_seconds ?? "",
      auto_clear_seconds: config.auto_clear_seconds ?? "",
      supervision_hours: config.supervision_hours ?? "",
    };
    this._bindingError = null;
    this._missingEntity = null;
  }

  _closeBindingDialog() {
    this._bindingDialog = null;
    this._bindingForm = {};
    this._bindingError = null;
  }

  _saveBinding() {
    const t = this.t || ((key) => key);
    const kind = String(this._bindingForm.kind || "ha_entity_state");
    const binding = { kind, enabled: this._bindingForm.enabled !== false, config: {} };
    if (kind === "ha_entity_state") {
      const entityId = String(this._bindingForm.entity_id || "").trim();
      if (!entityId) {
        this._bindingError = t("sensors.bindings.validation.entityIdRequired");
        return;
      }
      this._bindingError = null;
      if (this._askAboutMissingEntity(entityId)) return;
      binding.config = {
        entity_id: entityId,
        active_states: this._csvToList(this._bindingForm.active_states || "on"),
      };
    } else if (kind === "mqtt_state") {
      const topic = String(this._bindingForm.topic || "").trim();
      if (!topic) {
        this._bindingError = t("sensors.bindings.validation.topicRequired");
        return;
      }
      if (topic.includes("+") || topic.includes("#")) {
        this._bindingError = t("sensors.bindings.validation.wildcardsNotSupported");
        return;
      }
      const qos = Number(this._bindingForm.qos);
      if (![0, 1, 2].includes(qos)) {
        this._bindingError = t("sensors.bindings.validation.invalidQos");
        return;
      }
      const payloadFormat = String(this._bindingForm.payload_format || "text");
      const textMappings = Object.fromEntries(
        MQTT_TEXT_PAYLOAD_FIELDS.map(key => [key, this._csvToList(this._bindingForm[key])])
      );
      const overlap = this._mappingOverlap(this._bindingForm, textMappings);
      if (overlap.length) {
        this._bindingError = t("sensors.bindings.validation.payloadMappingOverlap", { values: overlap.join(", ") });
        return;
      }
      if (payloadFormat === "text" && !Object.values(textMappings).some(values => values.length > 0)) {
        this._bindingError = t("sensors.bindings.validation.payloadMappingRequired");
        return;
      }
      if (payloadFormat === "json" && !String(this._bindingForm.json_state_path || "").trim()) {
        this._bindingError = t("sensors.bindings.validation.jsonStatePathRequired");
        return;
      }

      const numbers = {};
      for (const [key, max] of [["retrigger_seconds", 3600], ["auto_clear_seconds", 3600], ["supervision_hours", 720]]) {
        const raw = String(this._bindingForm[key] ?? "").trim();
        if (!raw) continue;
        const value = Number(raw);
        if (!Number.isInteger(value) || value < 0 || value > max) {
          this._bindingError = t("sensors.bindings.validation.invalidNumber", { max });
          return;
        }
        numbers[key] = value;
      }
      // Editing keeps what the form does not show (availability, battery,
      // tamper and preset fields set by the guided setup).
      const previousConfig = this._bindingDialog?.mode === "edit"
        ? { ...((this._form.bindings ?? [])[this._bindingDialog.index]?.config ?? {}) }
        : {};
      for (const key of ["retrigger_seconds", "auto_clear_seconds", "supervision_hours"]) delete previousConfig[key];
      binding.id = `mqtt_${slugify(this._dialog?.sensor?.sensor_id || "binding")}_${Date.now().toString(36)}`;
      binding.config = {
        ...previousConfig,
        ...numbers,
        topic,
        payload_format: payloadFormat,
        qos,
        ignore_retained: this._bindingForm.ignore_retained !== false,
        retained_can_trigger_alarm: Boolean(this._bindingForm.retained_can_trigger_alarm),
        retained_policy: this._retainedPolicy(this._bindingForm),
        case_sensitive: this._bindingForm.case_sensitive !== false,
        trim_whitespace: this._bindingForm.trim_whitespace !== false,
        normalize_line_endings: this._bindingForm.normalize_line_endings !== false,
        strip_surrounding_quotes: Boolean(this._bindingForm.strip_surrounding_quotes),
        unknown_payload_policy: String(this._bindingForm.unknown_payload_policy || "reject_keep_state"),
        ...textMappings,
      };
      [
        "json_sensor_id_path",
        "json_state_path",
        "json_event_path",
        "json_name_path",
      ].forEach(key => {
        const value = String(this._bindingForm[key] || "").trim();
        if (value) binding.config[key] = value;
        else delete binding.config[key];
      });
      // Several IDs (an RF door's open and closed codes) are a list.
      const matchIds = this._csvToList(this._bindingForm.match_sensor_id);
      if (matchIds.length > 1) binding.config.match_sensor_id = matchIds;
      else if (matchIds.length === 1) binding.config.match_sensor_id = matchIds[0];
      else delete binding.config.match_sensor_id;
    }
    const bindings = [...(this._form.bindings ?? [])];
    if (this._bindingDialog?.mode === "edit") {
      binding.id = bindings[this._bindingDialog.index]?.id || binding.id;
      bindings[this._bindingDialog.index] = binding;
    } else {
      bindings.push(binding);
    }
    this._form = { ...this._form, bindings };
    this._closeBindingDialog();
  }

  _removeBinding(idx) {
    const bindings = (this._form.bindings ?? []).filter((_, i) => i !== idx);
    this._form = { ...this._form, bindings };
  }

  // ── Save handlers ────────────────────────────────────────────────

  _saveAdd() {
    if (this._saving) return;
    const { sensor_id, sensor_name, sensor_type, enabled } = this._form;
    const t = this.t || ((key) => key);
    if (!sensor_id.trim()) { this._error = t("sensors.validation.sensorIdRequired"); return; }
    if (!/^[a-z0-9_]+$/.test(sensor_id)) { this._error = t("sensors.validation.sensorIdFormat"); return; }
    if (!sensor_name.trim()) { this._error = t("sensors.validation.sensorNameRequired"); return; }
    const existing = this.config?.sensor_manager?.sensors ?? {};
    if (existing[sensor_id]) { this._error = t("sensors.validation.sensorIdExists"); return; }
    const source = this._dialog?.source || this._form.origin || "custom";
    const payload = {
      sensor_id,
      sensor_name: sensor_name.trim(),
      sensor_type,
      enabled,
      bindings: [],
      origin: source === "ha_entity" ? "ha_entity" : source === "mqtt" ? "mqtt" : "custom",
    };
    if (source === "mqtt") {
      if (this._form.mqtt_input_mode === "state_topic") {
        const binding = this._buildMqttBindingFromAddForm(t);
        if (!binding) return;
        payload.bindings = [binding];
      } else {
        payload.origin_detail = "generic_sensor_event";
      }
    } else if (source === "ha_entity") {
      const binding = this._buildHaEntityBindingFromAddForm(t);
      if (!binding) return;
      payload.bindings = [binding];
    }
    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._error = this._saveErrorText(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("sensor_manager_add", payload, {
          onError,
          onDiscard: () => { this._saving = false; onDiscard?.(); },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _saveEdit() {
    if (this._saving) return;
    const { sensor_name, sensor_type, enabled, bindings } = this._form;
    const t = this.t || ((key) => key);
    if (!sensor_name.trim()) { this._error = t("sensors.validation.sensorNameRequired"); return; }
    const patch = {
      sensor_name: sensor_name.trim(),
      sensor_type,
      enabled,
      bindings,
      activity_coalescing: this._activityCoalescingOverrideFromForm(),
    };
    const currentSource = this._sensorSource(this._dialog.sensor);
    if (currentSource === "camera") {
      delete patch.bindings;
      delete patch.sensor_type;
    }
    if (currentSource === "custom" || currentSource === "unknown") {
      if ((bindings ?? []).some(binding => ["mqtt_state", "mqtt_event", "mqtt_sensor_event"].includes(binding?.kind))) {
        patch.origin = "mqtt";
      } else if ((bindings ?? []).some(binding => binding?.kind === "ha_entity_state")) {
        patch.origin = "ha_entity";
      }
    }
    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    const sensor = this._dialog.sensor;
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._error = this._saveErrorText(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("sensor_manager_edit", {
          sensor_id: sensor.sensor_id,
          sensor_instance_id: sensor.sensor_instance_id,
          revision: sensor.revision,
          patch,
        }, {
          scope: {
            type: "sensor",
            sensorId: sensor.sensor_id,
            sensorInstanceId: sensor.sensor_instance_id,
          },
          onError,
          onDiscard: () => { this._saving = false; onDiscard?.(); },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  async _saveInject() {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    const sensorName = this._dialog.sensor.sensor_name || this._dialog.sensor.sensor_id;
    this._saving = true; this._error = null;
    const { event, state, alarm_state } = this._form;
    const body = { sensor_id: this._dialog.sensor.sensor_id, event };
    if (state)       body.state = state;
    if (alarm_state) body.alarm_state = alarm_state;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/sensor/inject", body);
      if (result?.status !== "accepted" || result?.sensor_id !== body.sensor_id) {
        throw new Error(result?.error || result?.reason || t("sensors.validation.injectFailed"));
      }
      this._closeDialog();
      this._notifyToast(t("sensors.actions.injectAccepted", {
        name: sensorName,
      }));
    } catch (e) {
      this._error = formatApiError(e, t("sensors.validation.injectFailed"));
      this._saving = false;
    }
  }

  _saveResetStats() {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    const sensorId = this._dialog.sensor.sensor_id;
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._error = this._saveErrorText(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("sensor_manager_reset_stats", { sensor_id: sensorId }, {
          onError,
          onDiscard: () => { this._saving = false; onDiscard?.(); },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _saveClearHistory() {
    if (this._confirmText !== this._dialog.sensor.sensor_name) {
      const t = this.t || ((key) => key);
      this._error = t("sensors.validation.nameDoesNotMatch");
      return;
    }
    if (this._saving) return;
    const t = this.t || ((key) => key);
    this._error = null;
    this._saving = true;
    const draft = {
      dialog: this._dialog,
      form: { ...this._form },
      error: this._error,
      confirmText: this._confirmText,
    };
    const sensorId = this._dialog.sensor.sensor_id;
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._confirmText = remembered?.confirmText ?? this._confirmText;
        this._saving = false;
        this._error = this._saveErrorText(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("sensor_manager_clear_history", {
          sensor_id: sensorId, confirmed: true,
        }, {
          onError,
          onDiscard: () => { this._saving = false; onDiscard?.(); },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _saveDelete() {
    if (this._saving) return;
    const sensor = this._dialog.sensor;
    const t = this.t || ((key) => key);
    const scope = {
      type: "sensor",
      sensorId: sensor.sensor_id,
      sensorInstanceId: sensor.sensor_instance_id,
    };
    this.dispatchEvent(new CustomEvent("invalidate-save-scope", {
      bubbles: true, composed: true, detail: scope,
    }));
    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        const reason = formatApiError(error, "");
        this._error = reason.includes("sensor_instance_mismatch") || reason.includes("stale_instance_revision")
          ? t("sensors.delete.instanceMismatch") : t("sensors.delete.failed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("sensor_manager_delete", {
          sensor_id: sensor.sensor_id,
          sensor_instance_id: sensor.sensor_instance_id,
          revision: sensor.revision,
          source: this._canonicalDeleteSource(sensor),
          confirm: true,
        }, {
          scope,
          onSuccess: (result) => {
            this._saving = false;
            this._actionMessage = t("sensors.delete.success", {
              name: sensor.sensor_name,
              id: result?.response?.sensor_id || sensor.sensor_id,
            });
          },
          onError,
          onDiscard: () => { this._saving = false; onDiscard?.(); },
        });
      },
    });
  }

  // ── Render helpers ───────────────────────────────────────────────

  _typeBadge(type) {
    const label = formatSensorType(type, this.t);
    return html`<span class="badge badge-type">${label}</span>`;
  }

  _sensorDetails(s, source) {
    const t = this.t || ((key) => key);
    const mqttBinding = this._firstBinding(s, "mqtt_state");
    const entityBinding = this._firstBinding(s, "ha_entity_state");
    const rfBinding = this._firstBinding(s, "rf_bridge_event");
    if (source === "mqtt") {
      if (mqttBinding) {
        return html`<span class="row-detail">${t("sensors.bindings.topic")}: ${mqttBinding.config?.topic || t("common.none")} · ${t("sensors.details.format")}: ${mqttBinding.config?.payload_format || "text"}</span>`;
      }
      if (s.origin_detail === "generic_sensor_event") {
        return html`<span class="row-detail">${t("sensors.details.genericMqttSensorEvent")}</span>`;
      }
    }
    if (source === "ha_entity" && entityBinding) {
      return html`<span class="row-detail">${t("sensors.details.entity")}: ${entityBinding.config?.entity_id || t("common.none")} · ${t("sensors.bindings.activeStates")}: ${(entityBinding.config?.active_states || ["on"]).join(", ")}</span>`;
    }
    if ((source === "integrated_rf_bridge" || source === "external_rf_bridge") && rfBinding) {
      return html`<span class="row-detail">${t("sensors.details.rfBridgeBinding")}</span>`;
    }
    return html``;
  }

  _rfExposureBadge(sensorSource) {
    if (sensorSource !== "integrated_rf_bridge") return html``;
    const t = this.t || ((key) => key);
    const exposed = Boolean(this.config?.rf_bridge?.create_binary_sensors);
    return html`
      <span class="badge badge-disabled" style="margin-left:4px">
        ${t(exposed ? "sensors.badges.haEntityExposed" : "sensors.badges.internalOnly")}
      </span>
    `;
  }

  _renderSensorRow(s, source = null) {
    const t = this.t || ((key) => key);
    const sensorSource = source || this._sensorSource(s);
    return html`
      <div class="sensor-row">
        <ha-icon icon="mdi:motion-sensor" style="color:var(--rubise-text-2);--mdc-icon-size:32px"></ha-icon>
        <div class="sensor-info">
          <div class="sensor-name">${s.sensor_name}</div>
          <div class="sensor-meta">
            ${this._typeBadge(s.sensor_type)}
            ${this._sourceBadge(sensorSource)}
            ${this._rfExposureBadge(sensorSource)}
            ${this._isAlertOnlySensor(s.sensor_id) ? html`<span class="badge badge-disabled" style="margin-left:4px">${t("sensorAlerts.alertOnly.badge")}</span>` : ""}
            ${s.enabled === false ? html`<span class="badge badge-disabled" style="margin-left:4px">${t("common.disabled")}</span>` : ""}
            &nbsp;·&nbsp; ${(s.bindings ?? []).length} ${t("common.bindings")}
            &nbsp;·&nbsp; ${t("common.id")}: ${s.sensor_id}
            ${this._sensorDetails(s, sensorSource)}
          </div>
        </div>
        <div class="actions">
          <rubise-button outlined @click=${() => this._openEdit(s)}>${t("common.edit")}</rubise-button>
          ${sensorSource === "mqtt" ? html`<rubise-button outlined @click=${() => this._openEdit(s)}>${t("sensors.actions.configureMqttBinding")}</rubise-button>` : ""}
          ${sensorSource === "ha_entity" ? html`<rubise-button outlined @click=${() => this._openEdit(s)}>${t("sensors.actions.configureEntityBinding")}</rubise-button>` : ""}
          <rubise-button outlined @click=${() => this._openInject(s)}>${t("sensors.inject")}</rubise-button>
          <rubise-button outlined @click=${() => this._openResetStats(s)}>${t("sensors.resetStats")}</rubise-button>
          <rubise-button outlined class="danger-btn" @click=${() => this._openClearHistory(s)}>${t("sensors.clearHistory")}</rubise-button>
          <rubise-button outlined class="danger-btn" @click=${() => this._openDelete(s)}>${t("common.delete")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderSensorList() {
    const t = this.t || ((key) => key);
    const all = Object.values(this.config?.sensor_manager?.sensors ?? {});
    const bySource = {
      integrated_rf_bridge: [],
      external_rf_bridge: [],
      mqtt: [],
      ha_entity: [],
      camera: [],
      custom: [],
      unknown: [],
    };
    all.forEach(sensor => {
      const source = this._sensorSource(sensor);
      (bySource[source] || bySource.custom).push(sensor);
    });
    const integratedRfList = bySource.integrated_rf_bridge;
    const mqttList = bySource.mqtt;
    const haEntityList = bySource.ha_entity;
    const cameraList = bySource.camera;
    const customList = [...bySource.external_rf_bridge, ...bySource.custom, ...bySource.unknown];
    const rfEnabled = Boolean(this.config?.rf_bridge?.enabled);
    const mqttCfg = this.config?.mqtt ?? {};
    const mqttActive = Boolean(mqttCfg.enabled && mqttCfg.sensor_bindings?.enabled);

    return html`
      ${rfEnabled || integratedRfList.length > 0 ? html`
        <ha-card>
          <div class="section-title">${t("sensors.sections.integratedRfBridge")}</div>
          <div class="section-desc">${t("sensors.sections.integratedRfBridgeDesc")}</div>
          ${this._helpLink("rf", "sensors.help.links.rf")}
          ${!rfEnabled && integratedRfList.length > 0 ? html`<div class="source-warning"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${t("sensors.warnings.rfBridgeDisabled")}</span></div>` : ""}
          ${integratedRfList.length === 0 ? html`<div class="empty-row">${t("sensors.empty.noRfBridgeSensors")}</div>` : ""}
          ${integratedRfList.map(s => this._renderSensorRow(s, "integrated_rf_bridge"))}
          <div class="add-row">
            <rubise-button outlined @click=${this._openRfBridge}>${t("sensors.actions.openRfBridge")}</rubise-button>
          </div>
        </ha-card>
      ` : ""}

      ${mqttCfg.enabled || mqttList.length > 0 ? html`
        <ha-card>
          <div class="section-title">${t("sensors.sections.mqtt")}</div>
          <div class="section-desc">${t("sensors.sections.mqttDesc")}</div>
          ${this._helpLink("mqtt", "sensors.help.links.mqtt")}
          ${!mqttActive && mqttList.length > 0 ? html`<div class="source-warning"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${t("sensors.warnings.mqttDisabled")}</span></div>` : ""}
          ${mqttList.length === 0 ? html`<div class="empty-row">${t("sensors.empty.noMqttSensors")}</div>` : ""}
          ${mqttList.map(s => this._renderSensorRow(s, "mqtt"))}
          <div class="add-row">
            <rubise-button raised @click=${() => this._openMqttWizard()}>${t("sensors.actions.addMqttSensor")}</rubise-button>
          </div>
        </ha-card>
      ` : ""}

      <ha-card>
        <div class="section-title">${t("sensors.sections.haEntity")}</div>
        <div class="section-desc">${t("sensors.sections.haEntityDesc")}</div>
        ${this._helpLink("ha", "sensors.help.links.ha")}
        ${haEntityList.length === 0 ? html`<div class="empty-row">${t("sensors.empty.noHaEntitySensors")}</div>` : ""}
        ${haEntityList.map(s => this._renderSensorRow(s, "ha_entity"))}
        <div class="add-row">
          <rubise-button outlined @click=${this._openDevices}>${t("sensors.actions.addFromDevices")}</rubise-button>
          <rubise-button raised @click=${() => this._openAdd("ha_entity")}>${t("sensors.actions.addHaEntitySensor")}</rubise-button>
        </div>
      </ha-card>

      ${cameraList.length ? html`<ha-card>
        <div class="section-title">${t("cameras.alarmSensors")}</div>
        ${cameraList.map(s => this._renderSensorRow(s, "camera"))}
        <div class="add-row"><rubise-button outlined @click=${() => this.dispatchEvent(new CustomEvent("navigate-tab", { bubbles:true, composed:true, detail:{ tab:"devices", section:"cameras" } }))}>${t("cameras.title")}</rubise-button></div>
      </ha-card>` : ""}

      <ha-card>
        <div class="section-title">${t("sensors.sections.custom")}</div>
        <div class="section-desc">${t("sensors.sections.customDesc")}</div>
        ${this._helpLink("custom", "sensors.help.links.custom")}
        ${customList.length === 0 ? html`<div class="empty-row">${t("sensors.empty.noCustomSensors")}</div>` : ""}
        ${customList.map(s => this._renderSensorRow(s))}
        <div class="add-row">
          <rubise-button raised @click=${() => this._openAdd("custom")}>${t("sensors.actions.addCustomSensor")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  _renderUnmanaged() {
    const managed = this.config?.sensor_manager?.sensors ?? {};
    const stats   = this.config?.sensor_stats ?? {};
    const unmanaged = Object.entries(stats).filter(([id]) => !managed[id]);
    if (unmanaged.length === 0) return html``;
    const t = this.t || ((key) => key);
    return html`
      <ha-card>
        <div class="unmanaged-toggle" @click=${() => { this._unmanagedOpen = !this._unmanagedOpen; }}>
          <ha-icon icon=${this._unmanagedOpen ? "mdi:chevron-down" : "mdi:chevron-right"}></ha-icon>
          ${t("sensors.sections.unmanaged")} (${unmanaged.length}) - ${t("sensors.sections.unmanagedDesc")}
        </div>
        ${this._helpLink("unmanaged", "sensors.help.links.unmanaged")}
        ${this._unmanagedOpen ? unmanaged.map(([id, s]) => html`
          <div class="sensor-row">
            <ha-icon icon="mdi:motion-sensor" style="color:var(--rubise-text-2);--mdc-icon-size:32px"></ha-icon>
            <div class="sensor-info">
              <div class="sensor-name">${s.sensor_name || id}</div>
              <div class="sensor-meta">
                <span class="badge badge-unmanaged">${t("sensors.unmanagedBadge")}</span>
                &nbsp;·&nbsp; ${formatSensorType(s.sensor_type, t)}
                &nbsp;·&nbsp; ${t("sensors.lastSeen")}: ${s.last_seen
                  ? formatDateTime(s.last_seen, {
                      language: this.language,
                      clockFormat: this.clockFormat,
                      timeZone: this.hass?.config?.time_zone,
                      fallback: s.last_seen,
                    })
                  : t("common.never")}
                ${s.source_type || s.source ? html`<span class="row-detail">${t("sensors.details.sourceHint")}: ${s.source_type || s.source}</span>` : ""}
              </div>
            </div>
            <div class="actions">
              <rubise-button outlined @click=${() => this._openPromote(id, s, "custom")}>${t("sensors.actions.promoteToCustom")}</rubise-button>
              <rubise-button outlined @click=${() => this._openPromote(id, s, "mqtt")}>${t("sensors.actions.promoteToMqtt")}</rubise-button>
              <rubise-button outlined @click=${() => this._openPromote(id, s, "ha_entity")}>${t("sensors.actions.promoteToHaEntity")}</rubise-button>
            </div>
          </div>
        `) : ""}
      </ha-card>
    `;
  }

  // ── Dialogs ──────────────────────────────────────────────────────

  _renderAddDialog() {
    if (!this._dialog || this._dialog.mode !== "add") return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    const source = this._dialog.source || "custom";
    const heading = source === "mqtt"
      ? t("sensors.actions.addMqttSensor")
      : source === "ha_entity"
        ? t("sensors.actions.addHaEntitySensor")
        : t("sensors.actions.addCustomSensor");
    return html`
      <rubise-dialog open icon="mdi:motion-sensor" heading=${heading} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("sensors.fields.sensorId")} autofocus
            helper=${t("sensors.fields.sensorIdHelp")}
            .value=${f.sensor_id ?? ""}
            @input=${e => {
              const sensor_id = slugify(e.target.value);
              const patch = { sensor_id };
              if (source === "mqtt" && !this._form._mqtt_topic_touched) {
                patch.mqtt_topic = sensor_id ? `test/${sensor_id}/state` : "";
              }
              this._patchForm(patch);
            }}
          ></rubise-textfield>
          <rubise-textfield
            label=${t("sensors.fields.displayName")}
            .value=${f.sensor_name ?? ""}
            @input=${e => this._patchForm({ sensor_name: e.target.value, _name_touched: true })}
          ></rubise-textfield>
          <label class="rubise-select-label"><span>${t("sensors.fields.sensorType")}</span><select class="ha-select"
            @change=${e => {
              const defaults = MQTT_DEFAULT_MAPPINGS[e.target.value] || MQTT_DEFAULT_MAPPINGS.unknown;
              this._patchForm({
                sensor_type: e.target.value,
                mqtt_active_payloads: defaults.active_payloads || defaults.open_payloads || defaults.wet_payloads || defaults.detected_payloads || "ON",
                mqtt_inactive_payloads: defaults.inactive_payloads || defaults.closed_payloads || defaults.dry_payloads || defaults.clear_payloads || "OFF",
              });
            }}
          >
            ${SENSOR_TYPES.map(type => html`<option value=${type.value} ?selected=${(f.sensor_type ?? "pir") === type.value}>${formatSensorType(type.value, t)}</option>`)}
          </select></label>
          <div class="rubise-switch-row">
            <span class="rubise-row__label">${t("sensors.modern.details.participation")}</span>
            <ha-switch .checked=${f.enabled !== false} @change=${e => this._patchForm({ enabled: e.target.checked })}></ha-switch>
          </div>
          ${source === "mqtt" ? html`
            <ha-alert alert-type="info">${t("sensors.sections.mqttDesc")}</ha-alert>
            <select class="ha-select" @change=${e => this._patchForm({ mqtt_input_mode: e.target.value })}>
              <option value="state_topic" ?selected=${(f.mqtt_input_mode ?? "state_topic") === "state_topic"}>${t("sensors.fields.mqttPerSensorTopic")}</option>
              <option value="generic_sensor_event" ?selected=${f.mqtt_input_mode === "generic_sensor_event"}>${t("sensors.fields.mqttGenericSensorEvent")}</option>
            </select>
            ${f.mqtt_input_mode === "generic_sensor_event" ? html`
              <ha-alert alert-type="info">${t("sensors.fields.mqttGenericSensorEventHelp")}</ha-alert>
            ` : html`
              <rubise-textfield
                label=${t("sensors.bindings.topic")}
                helper=${t("sensors.bindings.topicHelp")}
                .value=${f.mqtt_topic ?? ""}
                @input=${e => this._patchForm({ mqtt_topic: e.target.value, _mqtt_topic_touched: true })}
              ></rubise-textfield>
              <select class="ha-select" @change=${e => this._patchForm({ mqtt_payload_format: e.target.value })}>
                <option value="text" ?selected=${(f.mqtt_payload_format ?? "text") === "text"}>${t("sensors.bindings.payloadFormatText")}</option>
                <option value="json" ?selected=${f.mqtt_payload_format === "json"}>${t("sensors.bindings.payloadFormatJson")}</option>
              </select>
              <rubise-textfield
                label=${t("sensors.bindings.qos")}
                type="number"
                min="0"
                max="2"
                .value=${String(f.mqtt_qos ?? 1)}
                @input=${e => this._patchForm({ mqtt_qos: e.target.value })}
              ></rubise-textfield>
              <rubise-textfield
                label=${t("sensors.fields.activeOpenPayloads")}
                .value=${f.mqtt_active_payloads ?? ""}
                @input=${e => this._patchForm({ mqtt_active_payloads: e.target.value })}
              ></rubise-textfield>
              <rubise-textfield
                label=${t("sensors.fields.inactiveClosedPayloads")}
                .value=${f.mqtt_inactive_payloads ?? ""}
                @input=${e => this._patchForm({ mqtt_inactive_payloads: e.target.value })}
              ></rubise-textfield>
              ${f.mqtt_payload_format === "json" ? html`
                <rubise-textfield
                  label=${t("sensors.bindings.jsonStatePath")}
                  .value=${f.mqtt_json_state_path ?? ""}
                  @input=${e => this._patchForm({ mqtt_json_state_path: e.target.value })}
                ></rubise-textfield>
                <rubise-textfield
                  label=${t("sensors.bindings.jsonSensorIdPath")}
                  .value=${f.mqtt_json_sensor_id_path ?? ""}
                  @input=${e => this._patchForm({ mqtt_json_sensor_id_path: e.target.value })}
                ></rubise-textfield>
              ` : ""}
              ${this._retainedSelector(f, "mqtt_")}
            `}
          ` : ""}
          ${source === "ha_entity" ? html`
            <ha-alert alert-type="info">${t("sensors.sections.haEntityDesc")}</ha-alert>
            <rubise-textfield
              label=${t("sensors.bindings.entityId")}
              helper=${t("sensors.fields.binarySensorEntityHelp")}
              .value=${f.ha_entity_id ?? ""}
              @input=${e => this._patchForm({ ha_entity_id: e.target.value })}
            ></rubise-textfield>
            ${this._renderMissingEntity(f.ha_entity_id)}
            <rubise-textfield
              label=${t("sensors.bindings.activeStates")}
              helper=${t("sensors.bindings.activeStatesHelp")}
              .value=${f.ha_active_states ?? "on"}
              @input=${e => this._patchForm({ ha_active_states: e.target.value })}
            ></rubise-textfield>
          ` : ""}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveAdd}>
              ${this._saving ? t("common.adding")
                : source === "ha_entity" && this._missingEntityShown(f.ha_entity_id) ? t("notifications.messageEditor.warnings.saveAnyway")
                  : t("common.add")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderEditDialog() {
    if (!this._dialog || this._dialog.mode !== "edit") return html``;
    const f      = this._form;
    const sensor = this._dialog.sensor;
    const bindings = f.bindings ?? [];
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:motion-sensor" heading=${`${t("common.edit")} - ${sensor.sensor_name}`} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("sensors.fields.displayName")} autofocus
            .value=${f.sensor_name ?? ""}
            @input=${e => this._patchForm({ sensor_name: e.target.value })}
          ></rubise-textfield>
          ${this._sensorSource(sensor) !== "camera" ? html`<label class="rubise-select-label"><span>${t("sensors.fields.sensorType")}</span><select class="ha-select"
            @change=${e => this._patchForm({ sensor_type: e.target.value })}
          >
            ${SENSOR_TYPES.map(type => html`<option value=${type.value} ?selected=${(f.sensor_type ?? sensor.sensor_type) === type.value}>${formatSensorType(type.value, t)}</option>`)}
          </select></label>` : ""}
          <div class="rubise-switch-row">
            <span class="rubise-row__label">${t("sensors.modern.details.participation")}</span>
            <ha-switch .checked=${f.enabled !== false} @change=${e => this._patchForm({ enabled: e.target.checked })}></ha-switch>
          </div>

          <details class="advanced-section">
            <summary>${t("activityCoalescing.sensor.title")}</summary>
            <div class="advanced-section__body">
              <div class="field-desc">${t("activityCoalescing.sensor.description")}</div>
              <select class="ha-select" @change=${e => this._patchForm({ coalescing_mode: e.target.value })}>
                <option value="default" ?selected=${(f.coalescing_mode || "default") === "default"}>${t("activityCoalescing.sensor.modes.default")}</option>
                <option value="enabled" ?selected=${f.coalescing_mode === "enabled"}>${t("activityCoalescing.sensor.modes.enabled")}</option>
                <option value="disabled" ?selected=${f.coalescing_mode === "disabled"}>${t("activityCoalescing.sensor.modes.disabled")}</option>
              </select>
              <div class="advanced-grid">
                <rubise-textfield
                  type="number"
                  min="1"
                  max="300"
                  label=${t("activityCoalescing.fields.gapSeconds")}
                  helper=${t("activityCoalescing.fields.gapSecondsHelp")}
                  .value=${String(f.coalescing_gap_seconds ?? 5)}
                  @input=${e => this._patchForm({ coalescing_gap_seconds: e.target.value })}
                ></rubise-textfield>
                <rubise-textfield
                  type="number"
                  min="1"
                  max="3600"
                  label=${t("activityCoalescing.fields.maxSessionSeconds")}
                  helper=${t("activityCoalescing.fields.maxSessionSecondsHelp")}
                  .value=${String(f.coalescing_max_session_seconds ?? 10)}
                  @input=${e => this._patchForm({ coalescing_max_session_seconds: e.target.value })}
                ></rubise-textfield>
              </div>
            </div>
          </details>

          ${this._sensorSource(sensor) !== "camera" ? html`<div class="bindings-section">
            <div class="bindings-title">${t("sensors.bindings.entityBindings")}</div>
            <div class="section-desc" style="padding:0 0 8px">
              ${t("sensors.bindings.removeKeepsSensor")}
            </div>
            ${bindings.length === 0 ? html`<div style="font-size:12px;color:var(--rubise-text-2)">${t("sensors.bindings.noBindings")}</div>` : ""}
            ${bindings.map((b, i) => html`
              <div class="binding-row">
                <div class="binding-info">
                  <div>${t(`sensors.bindings.kinds.${b.kind}`) !== `sensors.bindings.kinds.${b.kind}` ? t(`sensors.bindings.kinds.${b.kind}`) : (BINDING_KIND_LABELS[b.kind] ?? b.kind)}</div>
                  ${this._bindingSummary(b, t) ? html`<div class="binding-entity">${this._bindingSummary(b, t)}</div>` : ""}
                </div>
                <div class="row-actions">
                  <rubise-button outlined @click=${() => this._openEditBinding(i, b)}>${t("common.edit")}</rubise-button>
                  <rubise-button outlined @click=${() => this._removeBinding(i)}>${t("common.remove")}</rubise-button>
                </div>
              </div>
            `)}
            <div style="margin-top:8px">
              <rubise-button outlined @click=${this._openAddBinding}>+ ${t("sensors.bindings.addBinding")}</rubise-button>
            </div>
          </div>` : ""}

          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveEdit}>
              ${this._saving ? t("common.saving") : t("common.save")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
      ${this._renderBindingDialog()}
    `;
  }

  _renderBindingDialog() {
    if (!this._bindingDialog || !["add", "edit"].includes(this._bindingDialog.mode)) return html``;
    const f = this._bindingForm;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:motion-sensor" heading=${this._bindingDialog.mode === "edit" ? t("sensors.bindings.editBinding") : t("sensors.bindings.addBinding")} @closed=${this._closeBindingDialog}>
        <div class="dialog-form">
          ${this._bindingError ? html`<ha-alert alert-type="error">${this._bindingError}</ha-alert>` : ""}
          <select class="ha-select" ?disabled=${this._bindingDialog.mode === "edit"}
            @change=${e => { this._bindingForm = this._defaultBindingForm(e.target.value); this._bindingError = null; }}
          >
            <option value="ha_entity_state" ?selected=${f.kind === "ha_entity_state"}>${t("sensors.bindings.entityBinding")}</option>
            <option value="mqtt_state" ?selected=${f.kind === "mqtt_state"}>${t("sensors.bindings.mqttStateTopic")}</option>
            <option value="rf_bridge_event" ?selected=${f.kind === "rf_bridge_event"}>${t("sensors.bindings.rfBridgeEvent")}</option>
            <option value="manual"          ?selected=${f.kind === "manual"}>${t("sensors.bindings.manualOnly")}</option>
          </select>
          ${f.kind === "ha_entity_state" ? html`
            <rubise-textfield
              label=${t("sensors.bindings.entityId")} autofocus helper="e.g. binary_sensor.front_door"
              .value=${f.entity_id ?? ""}
              @input=${e => { this._bindingForm = { ...this._bindingForm, entity_id: e.target.value }; }}
            ></rubise-textfield>
            ${this._renderMissingEntity(f.entity_id)}
            <rubise-textfield
              label=${t("sensors.bindings.activeStates")} helper=${t("sensors.bindings.activeStatesHelp")}
              .value=${f.active_states ?? "on"}
              @input=${e => { this._patchBindingForm({ active_states: e.target.value }); }}
            ></rubise-textfield>
          ` : ""}
          ${f.kind === "mqtt_state" ? html`
            <ha-alert alert-type="info">${t("sensors.bindings.mqttHelp")}</ha-alert>
            <div class="rubise-switch-row">
              <span class="rubise-row__label">${t("sensors.bindings.enableBinding")}</span>
              <ha-switch .checked=${f.enabled !== false} @change=${e => this._patchBindingForm({ enabled: e.target.checked })}></ha-switch>
            </div>
            <rubise-textfield
              label=${t("sensors.bindings.topic")} autofocus
              helper=${t("sensors.bindings.topicHelp")}
              .value=${f.topic ?? ""}
              @input=${e => this._patchBindingForm({ topic: e.target.value })}
            ></rubise-textfield>
            <select class="ha-select" @change=${e => this._patchBindingForm({ payload_format: e.target.value })}>
              <option value="text" ?selected=${(f.payload_format ?? "text") === "text"}>${t("sensors.bindings.payloadFormatText")}</option>
              <option value="json" ?selected=${f.payload_format === "json"}>${t("sensors.bindings.payloadFormatJson")}</option>
            </select>
            <rubise-textfield
              label=${t("sensors.bindings.qos")}
              type="number"
              min="0"
              max="2"
              .value=${String(f.qos ?? 1)}
              @input=${e => this._patchBindingForm({ qos: e.target.value })}
            ></rubise-textfield>
            ${this._retainedSelector(f)}
            ${f.payload_format === "json" ? html`
              <rubise-textfield
                label=${t("sensors.bindings.jsonStatePath")}
                helper=${t("sensors.bindings.jsonStatePathHelp")}
                .value=${f.json_state_path ?? ""}
                @input=${e => this._patchBindingForm({ json_state_path: e.target.value })}
              ></rubise-textfield>
              <rubise-textfield
                label=${t("sensors.bindings.jsonSensorIdPath")}
                helper=${t("sensors.bindings.jsonSensorIdPathHelp")}
                .value=${f.json_sensor_id_path ?? ""}
                @input=${e => this._patchBindingForm({ json_sensor_id_path: e.target.value })}
              ></rubise-textfield>
              <rubise-textfield
                label=${t("sensors.bindings.jsonEventPath")}
                helper=${t("sensors.bindings.jsonEventPathHelp")}
                .value=${f.json_event_path ?? ""}
                @input=${e => this._patchBindingForm({ json_event_path: e.target.value })}
              ></rubise-textfield>
              <rubise-textfield
                label=${t("sensors.bindings.jsonNamePath")}
                helper=${t("sensors.bindings.jsonNamePathHelp")}
                .value=${f.json_name_path ?? ""}
                @input=${e => this._patchBindingForm({ json_name_path: e.target.value })}
              ></rubise-textfield>
              <rubise-textfield
                label=${t("sensors.bindings.matchSensorId")}
                helper=${t("sensors.bindings.matchSensorIdHelp")}
                .value=${f.match_sensor_id ?? ""}
                @input=${e => this._patchBindingForm({ match_sensor_id: e.target.value })}
              ></rubise-textfield>
            ` : html`
              <rubise-textfield label=${t("sensors.bindings.openPayloads")} .value=${f.open_payloads ?? ""} @input=${e => this._patchBindingForm({ open_payloads: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("sensors.bindings.closedPayloads")} .value=${f.closed_payloads ?? ""} @input=${e => this._patchBindingForm({ closed_payloads: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("sensors.bindings.activePayloads")} .value=${f.active_payloads ?? ""} @input=${e => this._patchBindingForm({ active_payloads: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("sensors.bindings.inactivePayloads")} .value=${f.inactive_payloads ?? ""} @input=${e => this._patchBindingForm({ inactive_payloads: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("sensors.bindings.wetPayloads")} .value=${f.wet_payloads ?? ""} @input=${e => this._patchBindingForm({ wet_payloads: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("sensors.bindings.dryPayloads")} .value=${f.dry_payloads ?? ""} @input=${e => this._patchBindingForm({ dry_payloads: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("sensors.bindings.detectedPayloads")} .value=${f.detected_payloads ?? ""} @input=${e => this._patchBindingForm({ detected_payloads: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("sensors.bindings.clearPayloads")} .value=${f.clear_payloads ?? ""} @input=${e => this._patchBindingForm({ clear_payloads: e.target.value })}></rubise-textfield>
            `}
            <div class="bindings-title">${t("sensors.bindings.normalization")}</div>
            ${[
              ["trim_whitespace", "trimWhitespace"],
              ["normalize_line_endings", "normalizeLineEndings"],
              ["case_sensitive", "caseSensitive"],
              ["strip_surrounding_quotes", "stripSurroundingQuotes"],
            ].map(([field, key]) => html`
              <div style="display:flex;align-items:center;justify-content:space-between;gap:16px">
                <div>
                  <div style="font-size:14px">${t(`sensors.bindings.${key}`)}</div>
                  <div style="font-size:12px;color:var(--rubise-text-2)">${t(`sensors.bindings.${key}Help`)}</div>
                </div>
                <ha-switch .checked=${Boolean(f[field])} @change=${e => this._patchBindingForm({ [field]: e.target.checked })}></ha-switch>
              </div>
            `)}
            <div class="bindings-title">${t("sensors.bindings.burstAndHealth")}</div>
            <rubise-textfield type="number" min="0" max="3600" label=${t("sensors.bindings.retriggerSeconds")} helper=${t("sensors.bindings.retriggerSecondsHelp")}
              .value=${String(f.retrigger_seconds ?? "")} @input=${e => this._patchBindingForm({ retrigger_seconds: e.target.value })}></rubise-textfield>
            <rubise-textfield type="number" min="0" max="3600" label=${t("sensors.bindings.autoClearSeconds")} helper=${t("sensors.bindings.autoClearSecondsHelp")}
              .value=${String(f.auto_clear_seconds ?? "")} @input=${e => this._patchBindingForm({ auto_clear_seconds: e.target.value })}></rubise-textfield>
            <rubise-textfield type="number" min="0" max="720" label=${t("sensors.bindings.supervisionHours")} helper=${t("sensors.bindings.supervisionHoursHelp")}
              .value=${String(f.supervision_hours ?? "")} @input=${e => this._patchBindingForm({ supervision_hours: e.target.value })}></rubise-textfield>
            ${f.availability?.topic || f.battery_path || f.battery_low_path || f.battery_ok_path || f.tamper_path ? html`
              <div class="row-detail">${t("sensors.bindings.presetHealth", {
                fields: [
                  f.availability?.topic ? t("mqttWizard.healthParts.availability") : "",
                  f.battery_path || f.battery_low_path || f.battery_ok_path ? t("mqttWizard.healthParts.battery") : "",
                  f.tamper_path ? t("mqttWizard.healthParts.tamper") : "",
                  f.signal_path ? t("mqttWizard.healthParts.signal") : "",
                ].filter(Boolean).join(", "),
              })}</div>` : ""}
            <label class="field-label">${t("sensors.bindings.unknownPayloadPolicy")}</label>
            <select class="ha-select" @change=${e => this._patchBindingForm({ unknown_payload_policy: e.target.value })}>
              <option value="reject_keep_state" ?selected=${(f.unknown_payload_policy || "reject_keep_state") === "reject_keep_state"}>${t("sensors.bindings.rejectKeepState")}</option>
            </select>
            <ha-alert alert-type="warning">${t("sensors.bindings.retainedWarning")}</ha-alert>
          ` : ""}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeBindingDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised @click=${this._saveBinding}>${f.kind === "ha_entity_state" && this._missingEntityShown(f.entity_id) ? t("notifications.messageEditor.warnings.saveAnyway")
              : this._bindingDialog.mode === "edit" ? t("common.save") : t("common.add")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderInjectDialog() {
    if (!this._dialog || this._dialog.mode !== "inject") return html``;
    const f      = this._form;
    const sensor = this._dialog.sensor;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:motion-sensor" heading=${`${t("sensors.dialogs.injectEvent")} - ${sensor.sensor_name}`} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <ha-alert alert-type="info">
            ${t("sensors.dialogs.injectHelp")}
          </ha-alert>
          <select class="ha-select"
            @change=${e => this._patchForm({ event: e.target.value })}
          >
            ${EVENTS.map(ev => html`<option value=${ev} ?selected=${(f.event ?? "activity") === ev}>${ev}</option>`)}
          </select>
          <rubise-textfield
            label=${t("sensors.fields.stateOverride")} helper=${t("sensors.fields.stateOverrideHelp")}
            .value=${f.state ?? ""}
            @input=${e => this._patchForm({ state: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${t("sensors.fields.alarmStateOverride")} helper=${t("sensors.fields.alarmStateOverrideHelp")}
            .value=${f.alarm_state ?? ""}
            @input=${e => this._patchForm({ alarm_state: e.target.value })}
          ></rubise-textfield>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveInject}>
              ${this._saving ? t("sensors.actions.injecting") : t("sensors.inject")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderResetStatsDialog() {
    if (!this._dialog || this._dialog.mode !== "reset_stats") return html``;
    const sensor = this._dialog.sensor;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${`${t("sensors.resetStats")} - ${sensor.sensor_name}`} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <ha-alert alert-type="warning">
            ${t("sensors.dialogs.resetStatsHelp", { name: sensor.sensor_name })}
          </ha-alert>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised @click=${this._saveResetStats}>${t("sensors.resetStats")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderClearHistoryDialog() {
    if (!this._dialog || this._dialog.mode !== "clear_history") return html``;
    const sensor = this._dialog.sensor;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${`${t("sensors.clearHistory")} - ${sensor.sensor_name}`} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <ha-alert alert-type="error">
            ${t("sensors.dialogs.clearHistoryWarning")}
          </ha-alert>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <div class="confirm-input-row">
            <div class="confirm-label">${t("sensors.dialogs.typeSensorNameToConfirm")}: <strong>${sensor.sensor_name}</strong></div>
            <rubise-textfield
              label=${t("sensors.fields.sensorName")}
              .value=${this._confirmText}
              @input=${e => { this._confirmText = e.target.value; }}
              autofocus
            ></rubise-textfield>
          </div>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised class="danger-btn" @click=${this._saveClearHistory}>
              ${t("sensors.actions.clearAllHistory")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderDeleteDialog() {
    if (!this._dialog || this._dialog.mode !== "delete") return html``;
    const sensor = this._dialog.sensor;
    const t = this.t || ((key) => key);
    const dependencies = this._deleteDependencies(sensor);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${`${t("sensors.dialogs.deleteSensor")} - ${sensor.sensor_name}`} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <ha-alert alert-type="warning">
            ${t("sensors.delete.description", { name: sensor.sensor_name, id: sensor.sensor_id })}
          </ha-alert>
          <div class="advanced-section">
            <div class="bindings-title">${t("sensors.delete.dependencies")}</div>
            <div>${t("sensors.delete.bindingsRemoved", { count: dependencies.bindings })}</div>
            <div>${t("sensors.delete.membershipsRemoved", { count: dependencies.memberships })}</div>
            <div>${t("sensors.delete.rulesDisabled", { count: dependencies.rules })}</div>
            <div style="margin-top:8px">${t("sensors.delete.historyPreserved")}</div>
            <div>${t("sensors.delete.releaseId", { id: sensor.sensor_id })}</div>
          </div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised class="danger-btn" ?disabled=${this._saving} @click=${this._saveDelete}>
              ${this._saving ? t("common.saving") : t("sensors.delete.confirm")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  // ── External Event Sources ───────────────────────────────────────

  _extUuid() { return Math.random().toString(36).slice(2, 10); }

  // rf_bridge_sensor_event fields the user can map from their external event
  static _EXT_FIELDS = [
    { key: "sensor_id",   label: "sensor_id",   required: true,  noteKey: "sensors.externalSources.notes.sensorId" },
    { key: "sensor_name", label: "sensor_name",  required: false, noteKey: "sensors.externalSources.notes.sensorName" },
    { key: "sensor_type", label: "sensor_type",  required: false, note: "pir / door / contact / window / smoke / co / water / vibration / rf" },
    { key: "state",       label: "state",        required: false, noteKey: "sensors.externalSources.notes.state" },
    { key: "ts",          label: "ts",           required: false, noteKey: "sensors.externalSources.notes.time" },
    { key: "alarm_state", label: "alarm_state",  required: false, noteKey: "sensors.fields.alarmStateOverrideHelp" },
    { key: "variant",     label: "variant",      required: false, noteKey: "sensors.externalSources.notes.unused" },
    { key: "confidence",  label: "confidence",   required: false, noteKey: "sensors.externalSources.notes.unused" },
    { key: "bridges",     label: "bridges",      required: false, noteKey: "sensors.externalSources.notes.unused" },
  ];

  _openAddExtSource() {
    this._extDialog = { mode: "add" };
    this._extForm   = { label: "", event_type: "", enabled: true };
    HomeAlarmSensors._EXT_FIELDS.forEach(f => { this._extForm[`map_${f.key}`] = ""; });
    this._extError  = null; this._extSaving = false;
  }

  _openEditExtSource(src) {
    this._extDialog = { mode: "edit", id: src.id };
    const m = src.field_mappings ?? {};
    this._extForm = { label: src.label ?? "", event_type: src.event_type ?? "", enabled: src.enabled !== false };
    HomeAlarmSensors._EXT_FIELDS.forEach(f => { this._extForm[`map_${f.key}`] = m[f.key] ?? ""; });
    this._extError  = null; this._extSaving = false;
  }

  _closeExtDialog() { this._extDialog = null; this._extForm = {}; this._extError = null; this._extSaving = false; }
  _patchExtForm(patch) { this._extForm = { ...this._extForm, ...patch }; }

  _buildExtSource(id) {
    const f = this._extForm;
    // Store null for blank fields — backend treats null as "not mapped, use safe fallback"
    const mappings = {};
    HomeAlarmSensors._EXT_FIELDS.forEach(({ key }) => {
      mappings[key] = f[`map_${key}`]?.trim() || null;
    });
    return { id, label: f.label.trim(), event_type: f.event_type.trim(), enabled: f.enabled, field_mappings: mappings };
  }

  _saveExtSource() {
    if (this._extSaving) return;
    const f = this._extForm;
    const t = this.t || ((key) => key);
    if (!f.label.trim())      { this._extError = t("sensors.validation.labelRequired"); return; }
    if (!f.event_type.trim()) { this._extError = t("sensors.validation.eventTypeRequired"); return; }
    if (!f.map_sensor_id)     { this._extError = t("sensors.validation.sensorIdMappingRequired"); return; }

    const sources = JSON.parse(JSON.stringify(
      this.config?.sensor_manager?.external_event_sources ?? []
    ));
    // A reopened add keeps its id so a retried Save replaces instead of duplicating.
    const id = this._extDialog.id || this._extUuid();
    this._extDialog = { ...this._extDialog, id };
    const record = this._buildExtSource(id);
    const idx = sources.findIndex(s => s.id === id);
    if (idx >= 0) sources[idx] = record; else sources.push(record);

    this._extError = null;
    this._extSaving = true;
    const draft = { extDialog: { ...this._extDialog, id }, extForm: { ...this._extForm } };
    submitDialogMutation({
      draft,
      close: () => this._closeExtDialog(),
      reopen: (remembered, error) => {
        this._extDialog = remembered?.extDialog ?? this._extDialog;
        this._extForm = remembered?.extForm ? { ...remembered.extForm } : this._extForm;
        this._extSaving = false;
        this._extError = formatApiError(error, t("errors.saveFailed"));
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("external_event_sources", sources, {
          onError,
          onDiscard: () => { this._extSaving = false; onDiscard?.(); },
          onSuccess: () => { this._extSaving = false; },
        });
      },
    });
  }

  _toggleExtEnabled(src) {
    if (this._extSaving) return;
    const t = this.t || ((key) => key);
    const previous = JSON.parse(JSON.stringify(
      this.config?.sensor_manager?.external_event_sources ?? []
    ));
    const sources = JSON.parse(JSON.stringify(previous));
    const idx = sources.findIndex(s => s.id === src.id);
    if (idx < 0) return;
    sources[idx].enabled = !sources[idx].enabled;
    this._extSaving = true;
    this._extError = null;
    this._dispatch("external_event_sources", sources, {
      onSuccess: () => { this._extSaving = false; },
      onError: (error) => {
        this._extSaving = false;
        this._extError = formatApiError(error, t("errors.saveFailed"));
      },
      onDiscard: () => { this._extSaving = false; },
    });
  }

  async _deleteExtSource(src) {
    if (this._extSaving) return;
    const t = this.t || ((key) => key);
    if (!await rubiseConfirm(this, t("common.deleteConfirm", { name: src.label || src.id }))) return;
    const previous = this.config?.sensor_manager?.external_event_sources ?? [];
    const sources = previous.filter(s => s.id !== src.id);
    this._extSaving = true;
    this._extError = null;
    this._dispatch("external_event_sources", sources, {
      onSuccess: () => { this._extSaving = false; },
      onError: (error) => {
        this._extSaving = false;
        this._extError = formatApiError(error, t("errors.saveFailed"));
      },
      onDiscard: () => { this._extSaving = false; },
    });
  }

  _renderExtSourcesSection() {
    const t = this.t || ((key) => key);
    const sources = this.config?.sensor_manager?.external_event_sources ?? [];
    return html`
      <ha-card>
        <div class="section-title">${t("sensors.sections.externalNormalization")}</div>
        <div style="padding:6px 16px 10px;font-size:12px;color:var(--rubise-text-2)">
          ${t("sensors.sections.externalNormalizationDesc")}
        </div>
        ${this._helpLink("externalEvents", "sensors.help.links.externalEvents")}
        ${this._extError && !this._extDialog ? html`<div style="padding:0 16px 8px"><ha-alert alert-type="error">${this._extError}</ha-alert></div>` : ""}
        ${sources.length === 0 ? html`<div class="empty-row">${t("sensors.noExternalEventSources")}</div>` : ""}
        ${sources.map(src => html`
          <div class="sensor-row">
            <ha-icon icon="mdi:webhook" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
            <div class="sensor-info">
              <div class="sensor-name">${src.label}</div>
              <div class="sensor-meta">
                ${t("sensors.fields.eventType")}: <strong>${src.event_type}</strong>
                &nbsp;·&nbsp;
                ${t("sensors.fields.maps")}: ${Object.entries(src.field_mappings ?? {}).filter(([,v]) => v !== null).map(([k,v]) => `${k}←${v}`).join(", ") || t("common.none")}
              </div>
            </div>
            <div class="actions">
              <ha-switch .checked=${src.enabled !== false} ?disabled=${this._extSaving} @change=${() => this._toggleExtEnabled(src)}></ha-switch>
              <rubise-button outlined ?disabled=${this._extSaving} @click=${() => this._openEditExtSource(src)}>${t("common.edit")}</rubise-button>
              <rubise-button outlined class="danger-btn" ?disabled=${this._extSaving} @click=${() => this._deleteExtSource(src)}>${t("common.delete")}</rubise-button>
            </div>
          </div>
        `)}
        <div class="add-row">
          <rubise-button raised @click=${this._openAddExtSource}>${t("common.add")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  _renderExtSourceDialog() {
    const isAdd  = this._extDialog?.mode === "add";
    const isEdit = this._extDialog?.mode === "edit";
    if (!isAdd && !isEdit) return html``;
    const f = this._extForm;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:motion-sensor" heading=${isAdd ? t("sensors.externalSources.add") : t("sensors.externalSources.edit")} @closed=${this._closeExtDialog}>
        <div class="dialog-form" style="max-width:580px">
          ${this._extError ? html`<ha-alert alert-type="error">${this._extError}</ha-alert>` : ""}

          <rubise-textfield label=${t("sensors.fields.label")} autofocus
            .value=${f.label ?? ""}
            @input=${e => this._patchExtForm({ label: e.target.value })}
          ></rubise-textfield>

          <rubise-textfield label=${t("sensors.fields.haEventType")}
            helper="The event_type your system fires, e.g. mymanager_sensor_event"
            .value=${f.event_type ?? ""}
            @input=${e => this._patchExtForm({ event_type: e.target.value })}
          ></rubise-textfield>

          <div style="font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--rubise-text-2);margin-top:8px">
            Field mappings — name of the key in your event.data that holds each value
          </div>
          <div style="font-size:11px;color:var(--rubise-text-2);margin-bottom:4px">
            Leave blank to pass null. The pipeline handles null gracefully for every optional field.
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;align-items:start">
            ${HomeAlarmSensors._EXT_FIELDS.map(field => html`
              <div style="display:flex;flex-direction:column;gap:2px">
                <div style="font-size:13px;font-weight:500">
                  ${field.label}${field.required ? html` <span style="color:var(--rubise-danger,#f44336)">*</span>` : ""}
                </div>
                <div style="font-size:11px;color:var(--rubise-text-2)">${field.noteKey ? t(field.noteKey) : field.note}</div>
              </div>
              <rubise-textfield
                .placeholder=${"your event field name"}
                .value=${f[`map_${field.key}`] ?? ""}
                @input=${e => this._patchExtForm({ [`map_${field.key}`]: e.target.value })}
              ></rubise-textfield>
            `)}
          </div>

          <div class="rubise-switch-row">
            <span class="rubise-row__label">${t("common.enabledLabel")}</span>
            <ha-switch .checked=${f.enabled !== false} @change=${e => this._patchExtForm({ enabled: e.target.checked })}></ha-switch>
          </div>

          <div class="dialog-actions">
            <rubise-button @click=${this._closeExtDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._extSaving} @click=${this._saveExtSource}>
              ${this._extSaving ? t("common.saving") : isAdd ? t("common.add") : t("common.save")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  // Modern Sensor Manager is presentation-only. All mutations continue through
  // the existing dialogs and dispatch/API handlers above.
  _navigateTab(tab) {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab },
    }));
  }

  // Opens one sensor when another tab links to it (for example Devices).
  async focusSensor({ sensorId = "", entityId = "" } = {}) {
    const sensors = Object.values(this.config?.sensor_manager?.sensors ?? {});
    const sensor = sensors.find(item => sensorId && item.sensor_id === sensorId)
      || sensors.find(item => entityId && (item.bindings ?? []).some(binding => binding?.config?.entity_id === entityId));
    if (!sensor) return;
    this._sourceFilter = "all";
    this._groupsChosen = true;
    this._expandedGroups = new Set([...this._expandedGroups, this._sensorSource(sensor)]);
    this._expandedSensors = new Set([...this._expandedSensors, sensor.sensor_id]);
    await this.updateComplete;
    const card = [...this.renderRoot.querySelectorAll("article.sensor-card")]
      .find(node => node.dataset.sensorId === sensor.sensor_id);
    card?.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  _toggleModernGroup(key) {
    this._groupsChosen = true;
    const next = new Set(this._expandedGroups);
    next.has(key) ? next.delete(key) : next.add(key);
    this._expandedGroups = next;
  }

  _toggleModernSensor(sensorId) {
    const next = new Set(this._expandedSensors);
    next.has(sensorId) ? next.delete(sensorId) : next.add(sensorId);
    this._expandedSensors = next;
    if (next.has(sensorId) && this._mqttDeviceHealth?.[sensorId]) {
      this._loadMqttHealth(true);
      this._loadMqttRecent(sensorId);
    }
  }

  // ── MQTT guided setup and health ─────────────────────────────────

  _openMqttWizard(mode = "") {
    this._mqttWizard = { mode };
  }

  _closeMqttWizard() {
    this._mqttWizard = null;
    this._loadMqttHealth(true);
  }

  /** The form for typing a topic yourself, also opened from MQTT Manager. */
  openManualMqtt() {
    this._mqttWizard = null;
    this._openAdd("mqtt");
  }

  _mqttInputReady() {
    const mqtt = this.config?.mqtt ?? {};
    return Boolean(mqtt.enabled && mqtt.sensor_bindings?.enabled);
  }

  _turnOnMqttInput() {
    this._dispatch("mqtt", { enabled: true, sensor_bindings: { enabled: true } });
  }

  async _loadMqttHealth(force = false) {
    if (!this.hass || !this.config?.mqtt?.enabled) return;
    const hasMqtt = Object.values(this.config?.sensor_manager?.sensors ?? {})
      .some(sensor => (sensor?.bindings ?? []).some(binding => binding?.kind === "mqtt_state"));
    if (!hasMqtt) return;
    const now = Date.now();
    if (!force && now - this._mqttHealthLoadedAt < 10000) return;
    this._mqttHealthLoadedAt = now;
    try {
      const response = await this.hass.callApi("GET", "home_alarm/mqtt/diagnostics/bindings");
      const health = {};
      for (const row of response?.bindings ?? []) {
        if (!row?.sensor_id || health[row.sensor_id]) continue;
        health[row.sensor_id] = {
          ...(row.device_health ?? {}),
          binding_id: row.binding_id,
          subscribed: Boolean(row.subscribed),
          runtime: row.runtime ?? {},
        };
      }
      this._mqttDeviceHealth = health;
    } catch (_) {
      // Health is extra information; the sensor list works without it.
    }
  }

  async _loadMqttRecent(sensorId) {
    const bindingId = this._mqttDeviceHealth?.[sensorId]?.binding_id;
    if (!bindingId || !this.hass) return;
    try {
      const response = await this.hass.callApi("GET", "home_alarm/mqtt/diagnostics/events?limit=200");
      const events = (response?.events ?? []).filter(event => event?.binding_id === bindingId).slice(0, 5);
      this._mqttRecent = { ...this._mqttRecent, [sensorId]: events };
    } catch (_) {
      this._mqttRecent = { ...this._mqttRecent, [sensorId]: [] };
    }
  }

  async _listenMqttSensor(sensorId) {
    const t = this.t || (key => key);
    const bindingId = this._mqttDeviceHealth?.[sensorId]?.binding_id;
    if (!bindingId) return;
    try {
      await this.hass.callApi("POST", "home_alarm/mqtt/diagnostics/listen", {
        scope: "selected_binding", binding_id: bindingId, duration_minutes: 2,
      });
      this._notifyToast(t("sensors.mqttHealth.listening"));
      for (const delay of [3000, 8000, 15000, 30000]) {
        setTimeout(() => this._loadMqttRecent(sensorId), delay);
      }
    } catch (error) {
      this._error = formatApiError(error, t("sensors.mqttHealth.listenFailed"));
    }
  }

  _mqttLastSeen(value) {
    const t = this.t || (key => key);
    if (!value) return t("common.never");
    return formatDateTime(value, { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone, fallback: value });
  }

  _mqttHealthChips(sensor) {
    const t = this.t || (key => key);
    const device = this._mqttDeviceHealth?.[sensor.sensor_id];
    if (!device) return html``;
    const chips = [];
    if (device.online === false) chips.push(html`<span class="status-badge warning">${t("sensors.mqttHealth.offline")}</span>`);
    else if (device.online === true) chips.push(html`<span class="status-badge">${t("sensors.mqttHealth.online")}</span>`);
    if (device.silent) chips.push(html`<span class="status-badge warning">${t("sensors.mqttHealth.silent")}</span>`);
    if (device.battery_low) chips.push(html`<span class="status-badge warning">${t("sensors.mqttHealth.batteryLow", { value: device.battery ?? "?" })}</span>`);
    else if (device.battery !== null && device.battery !== undefined) chips.push(html`<span class="status-badge">${t("sensors.mqttHealth.battery", { value: device.battery })}</span>`);
    if (device.tamper) chips.push(html`<span class="status-badge warning">${t("sensors.mqttHealth.tamper")}</span>`);
    if (device.live_state) chips.push(html`<span class="status-badge">${t("sensors.mqttHealth.state", { value: device.live_state })}</span>`);
    return chips.length ? html`<div class="sensor-line">${chips}</div>` : html``;
  }

  _renderMqttHealthPanel(sensor) {
    const t = this.t || (key => key);
    const device = this._mqttDeviceHealth?.[sensor.sensor_id];
    if (!device) return html``;
    const recent = this._mqttRecent?.[sensor.sensor_id];
    const reason = event => event?.reason ? t(`mqtt.diagnostics.reasons.${event.reason}`) : t(`mqtt.diagnostics.results.${event?.result || "observed"}`);
    return html`<section class="detail-panel">
      <h4>${t("sensors.mqttHealth.title")}</h4>
      <dl class="detail-list">
        <dt>${t("sensors.mqttHealth.lastMessage")}</dt><dd>${this._mqttLastSeen(device.last_seen)}</dd>
        <dt>${t("sensors.mqttHealth.connection")}</dt><dd>${device.online === false ? t("sensors.mqttHealth.offline") : device.online === true ? t("sensors.mqttHealth.online") : device.has_availability ? t("sensors.mqttHealth.unknown") : t("sensors.mqttHealth.notReported")}</dd>
        ${device.battery !== null && device.battery !== undefined ? html`<dt>${t("sensors.mqttHealth.batteryLabel")}</dt><dd>${device.battery}%</dd>` : ""}
        ${device.signal !== null && device.signal !== undefined ? html`<dt>${t("sensors.mqttHealth.signal")}</dt><dd>${device.signal}</dd>` : ""}
        <dt>${t("sensors.mqttHealth.subscribed")}</dt><dd>${device.subscribed ? t("common.yes") : t("common.no")}</dd>
      </dl>
      <h4>${t("sensors.mqttHealth.recent")}</h4>
      ${recent === undefined ? html`<div class="sensor-line">${t("common.loading")}</div>` : recent.length ? html`<ul class="recent-list">${recent.map(event => html`<li>
        <span class="technical">${event.payload_preview_safe ?? event.payload_preview ?? ""}</span>
        <span class=${event.result === "rejected" ? "status-badge warning" : "status-badge"}>${reason(event)}</span>
      </li>`)}</ul>` : html`<div class="sensor-line">${t("sensors.mqttHealth.noRecent")}</div>`}
      <div class="management-actions">
        <rubise-button outlined @click=${() => this._listenMqttSensor(sensor.sensor_id)}>${t("sensors.mqttHealth.listen")}</rubise-button>
        <rubise-button outlined @click=${() => this._loadMqttRecent(sensor.sensor_id)}>${t("sensors.mqttHealth.refresh")}</rubise-button>
      </div>
    </section>`;
  }

  _normalZoneEntries() {
    return Object.entries(this.config?.zones ?? {}).filter(([key, zone]) => !isHiddenZone(key, zone));
  }

  _sensorZones(sensorId) {
    return this._normalZoneEntries()
      .filter(([, zone]) => (zone?.sensors ?? []).includes(sensorId))
      .map(([key, zone]) => ({ key, label: formatZoneLabel(key, zone, this.t) }));
  }

  _sensorZone(sensorId) {
    const memberships = this._sensorZones(sensorId);
    if (memberships.length) {
      return {
        key: memberships[0].key,
        label: memberships.map(zone => zone.label).join(" · "),
        memberships,
      };
    }
    // Alert-only and SOS sources live in hidden system zones on purpose; like
    // the Zones tab, show that zone instead of calling them unassigned.
    const [systemKey, systemZone] = Object.entries(this.config?.zones ?? {})
      .find(([key, zone]) => isHiddenZone(key, zone) && (zone?.sensors ?? []).includes(sensorId)) ?? [];
    return systemKey ? {
      key: systemKey,
      label: formatZoneLabel(systemKey, systemZone, this.t),
      memberships: [],
      system: true,
    } : {
      key: "_unassigned",
      label: formatZoneLabel("_unassigned", null, this.t),
      memberships: [],
    };
  }

  _modeLabelsForSensor(sensorId) {
    const zoneKeys = this._sensorZones(sensorId).map(zone => zone.key);
    const candidateKeys = zoneKeys.length ? zoneKeys : ["_unassigned"];
    return Object.entries(this.config?.modes ?? {})
      .filter(([, mode]) => mode?.enabled !== false)
      .filter(([, mode]) => !(mode?.excluded_sensors ?? []).includes(sensorId))
      .filter(([, mode]) => candidateKeys.some(zoneKey => mode?.zones?.[zoneKey] !== false))
      .map(([key]) => formatModeLabel(key, this.config, this.t));
  }

  _sensorIcon(type) {
    return ({
      door: "mdi:door", contact: "mdi:door-closed", window: "mdi:window-closed",
      pir: "mdi:motion-sensor", motion: "mdi:motion-sensor", vibration: "mdi:vibrate",
      camera: "mdi:cctv",
      smoke: "mdi:smoke-detector", co: "mdi:molecule-co", water: "mdi:water-alert",
      remote: "mdi:remote", rf: "mdi:access-point",
    })[String(type || "unknown").toLowerCase()] || "mdi:shield-search";
  }

  _sensorHealth(sensor, source = this._sensorSource(sensor)) {
    const zone = this._sensorZone(sensor.sensor_id);
    const bindings = Array.isArray(sensor.bindings) ? sensor.bindings : [];
    const enabledBindings = bindings.filter(binding => binding?.enabled !== false);
    const mqttConfig = this.config?.mqtt ?? {};
    const entityBinding = this._firstBinding(sensor, "ha_entity_state");
    const entityId = entityBinding?.config?.entity_id;
    const entityState = entityId ? this.hass?.states?.[entityId] : null;
    const unknownType = !sensor.sensor_type || sensor.sensor_type === "unknown";
    const sourceUnavailable =
      (source === "integrated_rf_bridge" && !this.config?.rf_bridge?.enabled) ||
      (source === "mqtt" && !(mqttConfig.enabled && mqttConfig.sensor_bindings?.enabled !== false)) ||
      (source === "ha_entity" && entityId && (!entityState || ["unknown", "unavailable"].includes(entityState.state)));
    const missingBinding =
      (source === "mqtt" && sensor.origin_detail !== "generic_sensor_event" && !bindings.some(binding => binding?.kind === "mqtt_state")) ||
      (source === "ha_entity" && !entityBinding);
    const alertOnly = this._isAlertOnlySensor(sensor.sensor_id);
    const unassigned = zone.memberships.length === 0 && !zone.system;
    const device = source === "mqtt" ? this._mqttDeviceHealth?.[sensor.sensor_id] : null;
    const deviceIssue = Boolean(device && (device.online === false || device.battery_low || device.tamper || device.silent));
    const needsAttention = unknownType || sourceUnavailable || missingBinding || deviceIssue || (sensor.enabled !== false && unassigned);
    return { zone, enabledBindings, entityId, entityState, unknownType, sourceUnavailable, missingBinding, deviceIssue, alertOnly, unassigned, needsAttention };
  }

  _sensorSearchValue(sensor, source) {
    const health = this._sensorHealth(sensor, source);
    const bindings = sensor.bindings ?? [];
    const technical = bindings.flatMap(binding => [binding?.config?.entity_id, binding?.config?.topic]).filter(Boolean);
    return [sensor.sensor_name, sensor.sensor_id, sensor.sensor_type, formatSensorSource({ origin: source }, this.t), health.zone.label, ...technical]
      .join(" ").toLocaleLowerCase();
  }

  _matchesModernSensor(sensor, source) {
    if (this._sourceFilter !== "all" && this._sourceFilter !== source) return false;
    const health = this._sensorHealth(sensor, source);
    if (this._statusFilter === "enabled" && sensor.enabled === false) return false;
    if (this._statusFilter === "disabled" && sensor.enabled !== false) return false;
    if (this._statusFilter === "alert_only" && !health.alertOnly) return false;
    if (this._statusFilter === "unassigned" && !health.unassigned) return false;
    if (this._statusFilter === "needs_attention" && !health.needsAttention) return false;
    const query = this._sensorSearch.trim().toLocaleLowerCase();
    return !query || this._sensorSearchValue(sensor, source).includes(query);
  }

  _managedSensorSummary(sensors) {
    const health = sensors.map(sensor => this._sensorHealth(sensor));
    return {
      total: sensors.length,
      enabled: sensors.filter(sensor => sensor.enabled !== false).length,
      disabled: sensors.filter(sensor => sensor.enabled === false).length,
      unassigned: health.filter(item => item.unassigned).length,
      alertOnly: health.filter(item => item.alertOnly).length,
      attention: health.filter(item => item.needsAttention).length,
    };
  }

  _renderModernHeader() {
    const t = this.t || (key => key);
    return html`
      <header class="feature-header">
        <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:motion-sensor"></ha-icon></div>
        <div class="feature-copy">
          <h1>${t("sensors.modern.title")}</h1>
          <p class="feature-subtitle">${t("sensors.modern.subtitle")}</p>
        </div>
        <div class="header-actions">
          <button type="button" class="guided-test-action primary" @click=${() => this.openGuidedTest("setup")}>
            <ha-icon icon="mdi:clipboard-check-outline"></ha-icon>${t("sensors.guidedTest.actions.run")}
          </button>
          <button type="button" class="guided-test-action" @click=${() => this.openGuidedTest("reports")}>
            <ha-icon icon="mdi:history"></ha-icon>${t("sensors.guidedTest.actions.sessions")}
          </button>
          <rubise-context-help-button label=${t("sensors.help.openAria")} @click=${event => this._openHelp(event, "overview")}></rubise-context-help-button>
          <details class="add-menu">
            <summary><ha-icon icon="mdi:plus"></ha-icon>&nbsp;${t("sensors.modern.addSensor")}</summary>
            <div class="menu-popover">
              <button type="button" @click=${this._openDevices}>${t("sensors.modern.addFromHa")}</button>
              <button type="button" @click=${() => this._openMqttWizard()}>${t("sensors.modern.addMqtt")}</button>
              <button type="button" @click=${() => this._openAdd("custom")}>${t("sensors.modern.addCustom")}</button>
              <button type="button" @click=${this._openRfBridge}>${t("sensors.modern.pairRf")}</button>
            </div>
          </details>
        </div>
      </header>`;
  }

  _renderModernSummary(sensors) {
    const t = this.t || (key => key);
    const summary = this._managedSensorSummary(sensors);
    const values = [
      [summary.total, "total"], [summary.enabled, "enabled"], [summary.disabled, "disabled"],
      [summary.unassigned, "unassigned"], [summary.alertOnly, "alertOnly"], [summary.attention, "attention"],
    ];
    return html`<div class="summary-strip" aria-label=${t("sensors.modern.summary.label")}>
      ${values.map(([value, key]) => html`<div class="summary-item"><span class="summary-value">${value}</span><span class="summary-label">${t(`sensors.modern.summary.${key}`)}</span></div>`)}
    </div>`;
  }

  _renderModernFilters() {
    const t = this.t || (key => key);
    const sources = ["all", "integrated_rf_bridge", "mqtt", "ha_entity", "camera", "custom", "unmanaged", "event_mappings"];
    return html`<div class="sensor-tools">
      <rubise-textfield
        type="search"
        label=${t("sensors.modern.search")}
        .value=${this._sensorSearch}
        @input=${event => { this._sensorSearch = event.target.value; }}>
        <ha-icon slot="prefix" icon="mdi:magnify"></ha-icon>
      </rubise-textfield>
      <div class="filter-stack">
        <div class="filter-chips" role="group" aria-label=${t("sensors.modern.filters.source")}>
          ${sources.map(source => html`<button type="button" class="filter-chip" ?selected=${this._sourceFilter === source} @click=${() => { this._sourceFilter = source; }}>${t(`sensors.modern.filters.${source}`)}</button>`)}
        </div>
        <label>
          <span class="visually-hidden">${t("sensors.modern.filters.status")}</span>
          <select class="ha-select status-select" .value=${this._statusFilter} @change=${event => { this._statusFilter = event.target.value; }}>
            ${["all", "enabled", "disabled", "alert_only", "unassigned", "needs_attention"].map(status => html`<option value=${status} ?selected=${String(status) === String(this._statusFilter)}>${t(`sensors.modern.status.${status}`)}</option>`)}
          </select>
        </label>
      </div>
    </div>`;
  }

  _modernSourceGroups(sensors) {
    const buckets = { integrated_rf_bridge: [], mqtt: [], ha_entity: [], camera: [], custom: [] };
    for (const sensor of sensors) {
      const source = this._sensorSource(sensor);
      const key = source === "external_rf_bridge" || source === "unknown" ? "custom" : source;
      (buckets[key] ?? buckets.custom).push(sensor);
    }
    return [
      { key: "integrated_rf_bridge", icon: "mdi:access-point", sensors: buckets.integrated_rf_bridge },
      { key: "mqtt", icon: "mdi:message-text-outline", sensors: buckets.mqtt },
      { key: "ha_entity", icon: "mdi:home-assistant", sensors: buckets.ha_entity },
      { key: "camera", icon: "mdi:cctv", sensors: buckets.camera },
      { key: "custom", icon: "mdi:tune-variant", sensors: buckets.custom },
    ];
  }

  _renderModernGroupToolbar(key) {
    const t = this.t || (value => value);
    if (key === "integrated_rf_bridge") return html`<div class="group-toolbar"><rubise-button outlined @click=${this._openRfBridge}>${t("sensors.modern.actions.openRf")}</rubise-button><rubise-button outlined @click=${this._openRfBridge}>${t("sensors.modern.pairRf")}</rubise-button></div>`;
    if (key === "mqtt") return html`${this._mqttInputReady() ? "" : html`<div class="source-warning"><ha-icon icon="mdi:alert-outline"></ha-icon><span>${t("sensors.mqttHealth.inputOff")}</span><rubise-button outlined @click=${this._turnOnMqttInput}>${t("sensors.mqttHealth.turnOn")}</rubise-button></div>`}<div class="group-toolbar"><rubise-button outlined @click=${() => this._openMqttWizard()}>${t("sensors.modern.addMqtt")}</rubise-button><rubise-button outlined @click=${() => this._openMqttWizard("zigbee2mqtt_import")}>${t("sensors.mqttHealth.importZigbee2mqtt")}</rubise-button><rubise-button outlined @click=${() => this._navigateTab("mqtt_manager")}>${t("sensors.modern.actions.openMqtt")}</rubise-button></div>`;
    if (key === "ha_entity") return html`<div class="group-toolbar"><rubise-button outlined @click=${this._openDevices}>${t("sensors.modern.addFromHa")}</rubise-button></div>`;
    if (key === "camera") return html`<div class="group-toolbar"><rubise-button outlined @click=${() => this.dispatchEvent(new CustomEvent("navigate-tab", { bubbles:true, composed:true, detail:{ tab:"devices", section:"cameras" } }))}>${t("cameras.title")}</rubise-button></div>`;
    return html`<div class="group-toolbar"><rubise-button outlined @click=${() => this._openAdd("custom")}>${t("sensors.modern.addCustom")}</rubise-button></div>`;
  }

  async _splitCameraChannel(camera, channel) {
    if (this._saving) return;
    this._saving = true;
    this._error = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/cameras", {
        action:"split_channel", camera_id:camera.camera_id, channel_id:channel.channel_id,
      });
      if (result?.result !== "ok") throw new Error(result?.reason || "camera_save_failed");
      const owner = result.camera?.channels?.[channel.channel_id]?.sensor_id;
      if (!owner || owner === channel.sensor_id) throw new Error("camera_split_unconfirmed");
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles:true, composed:true }));
      const refreshed = await this.hass.callApi("GET", "home_alarm/cameras");
      const persisted = refreshed?.runtime?.cameras?.find(item => item.camera_id === camera.camera_id)
        ?.channels?.[channel.channel_id]?.sensor_id;
      if (persisted !== owner) throw new Error("camera_refresh_failed");
      this._notifyToast((this.t || (key => key))("sensors.modern.actions.channelSplit"));
    } catch (error) {
      this._error = formatApiError(error, (this.t || (key => key))("errors.saveFailed"));
    } finally {
      this._saving = false;
    }
  }

  _renderModernSensorCard(sensor, source) {
    const t = this.t || (key => key);
    const health = this._sensorHealth(sensor, source);
    const expanded = this._expandedSensors.has(sensor.sensor_id);
    const stats = this.config?.sensor_stats?.[sensor.sensor_id] ?? {};
    const binding = this._firstBinding(sensor, "mqtt_state") || this._firstBinding(sensor, "ha_entity_state");
    const lastSeen = stats.last_seen ? formatDateTime(stats.last_seen, { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone, fallback: stats.last_seen }) : t("common.never");
    const modeSummary = modePolicySummary(sensorModePolicy(this.config, sensor.sensor_id), t, key => formatModeLabel(key, this.config, t));
    const unassignedActive = health.unassigned && !health.alertOnly && sensor.enabled !== false && typeCanTriggerAlarm(sensor.sensor_type);
    const entityState = health.entityState?.state;
    const healthKey = health.sourceUnavailable ? "sourceUnavailable" : health.missingBinding ? "missingBinding" : health.deviceIssue ? "deviceIssue" : source === "ha_entity" && entityState ? "available" : health.enabledBindings.length ? "healthy" : "manual";
    const camera = source === "camera" ? this.config?.camera_registry?.cameras?.[sensor.origin_detail] : null;
    const cameraChannels = camera ? Object.values(camera.channels || {}).filter(channel => channel.sensor_id === sensor.sensor_id) : [];
    return html`<article data-sensor-id=${sensor.sensor_id} class=${`sensor-card ${sensor.enabled === false ? "disabled" : ""} ${health.needsAttention ? "needs-attention" : ""}`}>
      <div class="sensor-card-head">
        <ha-icon class="sensor-card-icon" icon=${this._sensorIcon(sensor.sensor_type)}></ha-icon>
        <div class="sensor-primary">
          <div class="sensor-title-row"><h3>${sensor.sensor_name || sensor.sensor_id}</h3>${this._typeBadge(sensor.sensor_type)}${this._sourceBadge(source)}${health.alertOnly ? html`<span class="status-badge">${t("sensors.modern.badges.alertOnly")}</span>` : health.unassigned ? html`<span class="status-badge warning">${t("sensors.modern.badges.unassigned")}</span>` : sensor.enabled === false ? html`<span class="status-badge">${t("common.disabled")}</span>` : ""}</div>
          <div class="sensor-line">${health.zone.label} · ${sensor.enabled === false ? t("common.disabled") : t("common.enabled")} · ${t(`sensors.modern.health.${healthKey}`)}</div>
          ${unassignedActive ? html`<div class="sensor-line warning-line">${t("zonePolicy.unassignedWarning")}</div>` : ""}
          ${sensor.zone_source === "auto" && !health.unassigned ? html`<div class="sensor-line">${t("zonePolicy.autoZone", { sensor: sensor.sensor_name || sensor.sensor_id, zone: health.zone.label })}</div>` : ""}
          ${source === "mqtt" ? this._mqttHealthChips(sensor) : ""}
          <div class="sensor-line technical">${binding?.config?.topic || binding?.config?.entity_id || `${t("common.id")}: ${sensor.sensor_id}`} · ${t("sensors.modern.lastActivity", { value: lastSeen })}</div>
        </div>
        <div class="sensor-card-actions">
          ${source === "integrated_rf_bridge" ? html`<rubise-button outlined @click=${this._openRfBridge}>${t("sensors.modern.actions.configure")}</rubise-button>` : ""}
          <rubise-button outlined @click=${() => this._openEdit(sensor)}>${t("common.edit")}</rubise-button>
          <details class="action-menu"><summary aria-label=${t("sensors.modern.actions.more")}><ha-icon icon="mdi:dots-vertical"></ha-icon></summary><div class="menu-popover">
            <button type="button" @click=${() => this._openInject(sensor)}>${t("sensors.inject")}</button>
            <button type="button" @click=${() => this._openResetStats(sensor)}>${t("sensors.resetStats")}</button>
            <button type="button" class="danger" @click=${() => this._openClearHistory(sensor)}>${t("sensors.clearHistory")}</button>
            <button type="button" class="danger" @click=${() => this._openDelete(sensor)}>${t("common.delete")}</button>
          </div></details>
          <button type="button" class="expand-button" aria-expanded=${expanded ? "true" : "false"} aria-label=${t(expanded ? "sensors.modern.actions.collapse" : "sensors.modern.actions.expand")} @click=${() => this._toggleModernSensor(sensor.sensor_id)}><ha-icon icon=${expanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon></button>
        </div>
      </div>
      ${expanded ? html`<div class="sensor-card-details">
        ${health.needsAttention && !["available", "healthy", "manual"].includes(healthKey) ? html`<ha-alert alert-type="warning">${t(`sensors.modern.health.${healthKey}`)}</ha-alert>` : ""}
        <div class="detail-grid">
          <section class="detail-panel"><h4>${t("sensors.modern.details.identity")}</h4><dl class="detail-list"><dt>${t("sensors.fields.displayName")}</dt><dd>${sensor.sensor_name}</dd><dt>${t("sensors.fields.sensorId")}</dt><dd class="technical">${sensor.sensor_id}</dd><dt>${t("sensors.fields.sensorType")}</dt><dd>${formatSensorType(sensor.sensor_type, t)}</dd><dt>${t("sensors.modern.details.participation")}</dt><dd>${sensor.enabled === false ? t("common.disabled") : t("common.enabled")}</dd><dt>${t("sensors.modern.details.origin")}</dt><dd>${formatSensorSource({ origin: source }, t)}</dd></dl></section>
          <section class="detail-panel"><h4>${t("sensors.modern.details.sourceBinding")}</h4><dl class="detail-list"><dt>${t("sensors.modern.details.bindings")}</dt><dd>${(sensor.bindings ?? []).length}</dd><dt>${t("sensors.modern.details.bindingHealth")}</dt><dd>${t(`sensors.modern.health.${healthKey}`)}</dd>${binding?.config?.topic ? html`<dt>${t("sensors.bindings.topic")}</dt><dd class="technical">${binding.config.topic}</dd>` : ""}${health.entityId ? html`<dt>${t("sensors.details.entity")}</dt><dd class="technical">${health.entityId}</dd><dt>${t("sensors.modern.details.currentState")}</dt><dd>${entityState || t("common.unavailable")}</dd>` : ""}</dl></section>
          <section class="detail-panel"><h4>${t("sensors.modern.details.zoneModes")}</h4><dl class="detail-list"><dt>${t("sensors.modern.details.zone")}</dt><dd>${health.zone.label}</dd><dt>${t("sensors.modern.details.activeModes")}</dt><dd>${modeSummary || t("common.none")}</dd><dt>${t("sensors.lastSeen")}</dt><dd>${lastSeen}</dd><dt>${t("sensors.modern.details.policy")}</dt><dd>${health.alertOnly ? t("sensors.modern.badges.alertOnly") : t("sensors.modern.details.normalPolicy")}</dd></dl></section>
        </div>
        ${source === "mqtt" ? this._renderMqttHealthPanel(sensor) : ""}
        <div class="management-actions"><rubise-button outlined @click=${() => this._navigateTab("zones")}>${t("sensors.modern.actions.openZones")}</rubise-button><rubise-button outlined @click=${() => this._navigateTab("modes")}>${t("sensors.modern.actions.openModes")}</rubise-button><rubise-button outlined @click=${() => this._navigateTab("sensor_alerts")}>${t("sensors.modern.actions.openAlerts")}</rubise-button></div>
        ${cameraChannels.length ? html`<div class="management-actions">${cameraChannels.map(channel => html`<div>${channel.name || channel.detection_type} · ${channel.alarm_enabled ? t("cameras.useForAlarm") : channel.alert_enabled ? t("cameras.useForAlerts") : t("cameras.advertisedOnly")}${cameraChannels.length > 1 ? html` <rubise-button outlined ?disabled=${this._saving} @click=${() => this._splitCameraChannel(camera, channel)}>${t("sensors.modern.actions.splitCameraChannel")}</rubise-button>` : ""}</div>`)}</div>` : ""}
      </div>` : ""}
    </article>`;
  }

  _renderModernManagedGroup(group) {
    const t = this.t || (key => key);
    const visible = group.sensors.filter(sensor => this._matchesModernSensor(sensor, group.key));
    if (this._sourceFilter !== "all" && this._sourceFilter !== group.key) return html``;
    const attention = group.sensors.filter(sensor => this._sensorHealth(sensor, group.key).needsAttention).length;
    const open = Boolean(this._sensorSearch.trim()) || this._expandedGroups.has(group.key);
    return html`<section class="source-group">
      <button type="button" class="source-header" aria-expanded=${open ? "true" : "false"} @click=${() => this._toggleModernGroup(group.key)}>
        <ha-icon class="source-icon" icon=${group.icon}></ha-icon><div><div class="source-title">${t(`sensors.modern.groups.${group.key}.title`)}</div><div class="source-description">${t(`sensors.modern.groups.${group.key}.description`)}</div></div>
        <div class="source-counts"><span class="count-badge">${t("sensors.modern.groups.count", { count: visible.length })}</span>${attention ? html`<span class="count-badge warning">${t("sensors.modern.groups.attention", { count: attention })}</span>` : ""}</div><ha-icon icon=${open ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
      </button>
      ${open ? html`${this._renderModernGroupToolbar(group.key)}<div class="group-body">${visible.length ? visible.map(sensor => this._renderModernSensorCard(sensor, group.key)) : html`<div class="empty-state"><strong>${t("sensors.modern.empty.noMatchesTitle")}</strong>${t("sensors.modern.empty.noMatches")}</div>`}</div>` : ""}
    </section>`;
  }

  _renderModernUnmanagedGroup() {
    if (!["all", "unmanaged"].includes(this._sourceFilter)) return html``;
    const t = this.t || (key => key);
    const managed = this.config?.sensor_manager?.sensors ?? {};
    const query = this._sensorSearch.trim().toLocaleLowerCase();
    const records = Object.entries(this.config?.sensor_stats ?? {}).filter(([id, stat]) => !managed[id] && (!query || [id, stat.sensor_name, stat.sensor_type, stat.source, stat.source_type].join(" ").toLocaleLowerCase().includes(query)));
    const open = Boolean(query) || this._expandedGroups.has("unmanaged");
    return html`<section class="source-group"><button type="button" class="source-header" aria-expanded=${open ? "true" : "false"} @click=${() => this._toggleModernGroup("unmanaged")}><ha-icon class="source-icon" icon="mdi:database-alert-outline"></ha-icon><div><div class="source-title">${t("sensors.modern.groups.unmanaged.title")}</div><div class="source-description">${t("sensors.modern.groups.unmanaged.description")}</div></div><div class="source-counts"><span class="count-badge">${t("sensors.modern.groups.count", { count: records.length })}</span></div><ha-icon icon=${open ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon></button>${open ? html`<div class="group-body">${records.length ? records.map(([id, stat]) => html`<article class="unmanaged-card"><ha-icon icon=${this._sensorIcon(stat.sensor_type)}></ha-icon><div><div class="sensor-title-row"><h3>${stat.sensor_name || id}</h3><span class="status-badge warning">${t("sensors.unmanagedBadge")}</span></div><div class="sensor-line technical">${id} · ${formatSensorType(stat.sensor_type, t)} · ${t("sensors.lastSeen")}: ${stat.last_seen ? formatDateTime(stat.last_seen, { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone, fallback: stat.last_seen }) : t("common.never")}</div></div><div class="sensor-card-actions"><rubise-button outlined @click=${() => this._openPromote(id, stat, "custom")}>${t("sensors.actions.promoteToCustom")}</rubise-button><details class="action-menu"><summary aria-label=${t("sensors.modern.actions.more")}><ha-icon icon="mdi:dots-vertical"></ha-icon></summary><div class="menu-popover"><button type="button" @click=${() => this._openPromote(id, stat, "mqtt")}>${t("sensors.actions.promoteToMqtt")}</button><button type="button" @click=${() => this._openPromote(id, stat, "ha_entity")}>${t("sensors.actions.promoteToHaEntity")}</button></div></details></div></article>`) : html`<div class="empty-state">${t("sensors.modern.empty.noUnmanaged")}</div>`}</div>` : ""}</section>`;
  }

  _renderModernMappingsGroup() {
    if (!["all", "event_mappings"].includes(this._sourceFilter)) return html``;
    const t = this.t || (key => key);
    const query = this._sensorSearch.trim().toLocaleLowerCase();
    const mappings = (this.config?.sensor_manager?.external_event_sources ?? []).filter(source => !query || [source.label, source.event_type, source.id].join(" ").toLocaleLowerCase().includes(query));
    const open = Boolean(query) || this._expandedGroups.has("event_mappings");
    return html`<section class="source-group"><button type="button" class="source-header" aria-expanded=${open ? "true" : "false"} @click=${() => this._toggleModernGroup("event_mappings")}><ha-icon class="source-icon" icon="mdi:webhook"></ha-icon><div><div class="source-title">${t("sensors.modern.groups.event_mappings.title")}</div><div class="source-description">${t("sensors.modern.groups.event_mappings.description")}</div></div><div class="source-counts"><span class="count-badge">${t("sensors.modern.groups.count", { count: mappings.length })}</span></div><ha-icon icon=${open ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon></button>${open ? html`<div class="group-toolbar"><rubise-button outlined @click=${this._openAddExtSource}>${t("sensors.modern.actions.addMapping")}</rubise-button></div><div class="group-body">${mappings.length ? mappings.map(source => html`<article class="mapping-card"><ha-icon icon="mdi:webhook"></ha-icon><div><div class="sensor-title-row"><h3>${source.label}</h3><span class="status-badge">${source.enabled === false ? t("common.disabled") : t("common.enabled")}</span></div><div class="sensor-line technical">${source.event_type} · ${t("sensors.fields.maps")}: ${Object.values(source.field_mappings ?? {}).filter(Boolean).length}</div></div><div class="sensor-card-actions"><ha-switch .checked=${source.enabled !== false} @change=${() => this._toggleExtEnabled(source)}></ha-switch><rubise-button outlined @click=${() => this._openEditExtSource(source)}>${t("common.edit")}</rubise-button><details class="action-menu"><summary aria-label=${t("sensors.modern.actions.more")}><ha-icon icon="mdi:dots-vertical"></ha-icon></summary><div class="menu-popover"><button type="button" class="danger" @click=${() => this._deleteExtSource(source)}>${t("common.delete")}</button></div></details></div></article>`) : html`<div class="empty-state">${t("sensors.modern.empty.noMappings")}</div>`}</div>` : ""}</section>`;
  }

  _renderModernSensorManager() {
    const sensors = Object.values(this.config?.sensor_manager?.sensors ?? {}).sort((left, right) => String(left.sensor_name || left.sensor_id).localeCompare(String(right.sensor_name || right.sensor_id)));
    return html`<div class="sensor-manager">${this._renderModernHeader()}${this._renderModernSummary(sensors)}${this._renderModernFilters()}${this._modernSourceGroups(sensors).map(group => this._renderModernManagedGroup(group))}${this._renderModernUnmanagedGroup()}${this._renderModernMappingsGroup()}</div>`;
  }

  render() {
    if (!this.config) return html``;
    return html`
      ${this._error && !this._dialog ? html`<ha-alert alert-type="error" role="alert">${this._error}</ha-alert>` : ""}
      ${this._renderModernSensorManager()}
      ${this._actionMessage ? html`
        <ha-alert alert-type="success" @closed=${() => { this._actionMessage = null; }}>
          ${this._actionMessage}
        </ha-alert>
      ` : ""}
      ${this._renderAddDialog()}
      ${this._renderEditDialog()}
      ${this._renderInjectDialog()}
      ${this._renderResetStatsDialog()}
      ${this._renderClearHistoryDialog()}
      ${this._renderDeleteDialog()}
      ${this._renderExtSourceDialog()}
      ${this._mqttWizard ? html`<rubise-mqtt-sensor-wizard
        open
        start-mode=${this._mqttWizard.mode || ""}
        .hass=${this.hass}
        .config=${this.config}
        .t=${this.t}
        @mqtt-wizard-closed=${this._closeMqttWizard}
        @mqtt-wizard-walk-test=${() => this.openGuidedTest("setup")}
        @mqtt-wizard-advanced=${this.openManualMqtt}></rubise-mqtt-sensor-wizard>` : ""}
      ${this._helpOpen ? html`
        <rubise-context-help-dialog
          section="sensors"
          .config=${this.config}
          .context=${this._helpContext()}
          .t=${this.t}
          .initialTopic=${this._helpTopic}
          @context-help-close=${this._closeHelp}>
        </rubise-context-help-dialog>
      ` : ""}
    `;
  }
}

customElements.define("ha-alarm-sensors", HomeAlarmSensors);
