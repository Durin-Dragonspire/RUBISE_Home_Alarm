export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";

import { formatApiError, formatDateTime, formatModeLabel, getLit, normalizeClockFormat } from "../utils.js?v=34";
import { submitDialogMutation } from "./dialog_commit.js?v=4";
import { rubiseStyles } from "./ui_theme.js?v=7";
import { formatHealthArgs } from "./health_format.js?v=5";
import { heartguard, wordmark } from "./rubise_brand.js?v=1";

const { LitElement, html, css } = getLit();

const PANEL_TABS = [
  { id: "overview", labelKey: "tabs.overview", helpKey: "tabs.help.overview", icon: "mdi:home", protected: true },
  { id: "users", labelKey: "tabs.users", helpKey: "tabs.help.users", icon: "mdi:account-multiple" },
  { id: "credential_manager", labelKey: "users.credentialsManager.title", helpKey: "users.credentialsManager.subtitle", icon: "mdi:key-chain" },
  { id: "modes", labelKey: "tabs.modes", helpKey: "tabs.help.modes", icon: "mdi:shield-lock" },
  { id: "zones", labelKey: "tabs.zones", helpKey: "tabs.help.zones", icon: "mdi:map-marker-multiple" },
  { id: "sensors", labelKey: "tabs.sensors", helpKey: "tabs.help.sensors", icon: "mdi:motion-sensor" },
  { id: "sensor_alerts", labelKey: "tabs.sensorAlerts", helpKey: "tabs.help.sensorAlerts", icon: "mdi:alert-circle" },
  { id: "sos", labelKey: "tabs.sos", helpKey: "tabs.help.sos", icon: "mdi:shield-alert" },
  { id: "notifications", labelKey: "tabs.notifications", helpKey: "tabs.help.notifications", icon: "mdi:bell" },
  { id: "devices", labelKey: "tabs.devices", helpKey: "tabs.help.devices", icon: "mdi:devices" },
  { id: "recipes", labelKey: "tabs.recipes", helpKey: "tabs.help.recipes", icon: "mdi:auto-fix" },
  { id: "mqtt_manager", labelKey: "tabs.mqttManager", helpKey: "tabs.help.mqttManager", icon: "mdi:message-processing-outline" },
  { id: "rf_bridge", labelKey: "tabs.rfBridge", helpKey: "tabs.help.rfBridge", icon: "mdi:radio-tower" },
  { id: "esphome_manager", labelKey: "tabs.esphomeManager", helpKey: "tabs.help.esphomeManager", icon: "mdi:chip" },
  { id: "alarm_card", labelKey: "tabs.alarmCard", helpKey: "tabs.help.alarmCard", icon: "mdi:credit-card-outline" },
  { id: "history", labelKey: "history.title", helpKey: "history.subtitle", icon: "mdi:history" },
  { id: "system", labelKey: "tabs.system", helpKey: "tabs.help.system", icon: "mdi:cog", protected: true },
];

const HISTORY_THEMES = ["blue", "noir", "red", "gold", "green", "pink", "barebones"];
const HISTORY_THEME_ALIASES = { black: "noir", wine: "red" };
const HISTORY_UI_ELEMENTS = ["semantic", "themed"];
const ACTIVITY_COALESCING_TYPES = ["pir", "motion", "door", "contact", "window", "generic"];
const BACKUP_SECTIONS = [
  "users",
  "credentials",
  "zones",
  "modes",
  "sensors",
  "sensor_alerts",
  "notifications",
  "notification_templates",
  "escalation",
  "recipes",
  "smart_arm_triggers",
  "sos_duress",
  "rf_bridge",
  "esphome_manager",
  "mqtt",
  "alarm_card",
  "history",
  "device_capabilities",
  "resource_lifecycle",
  "mobile_app",
  "system",
];
const BACKUP_SCOPES = ["full", "core", "rf_bridge", "notifications", "recipes", "sos_duress", "esphome_manager", "mqtt", "ui", "custom"];
const BACKUP_RESTORE_MODES = ["selective", "merge_safe", "full_replace"];
const AUDIT_CATEGORIES = [
  "users",
  "modes",
  "zones",
  "sensors",
  "sensor_alerts",
  "notifications",
  "notification_templates",
  "recipes",
  "smart_arm_triggers",
  "sos_duress",
  "rf_bridge",
  "esphome",
  "mqtt",
  "alarm_card",
  "system",
  "config_lock",
  "backup_restore",
  "guided_setup",
  "history",
  "audit_log",
  "device_capability_registry",
];
const AUDIT_RETENTION_OPTIONS = [30, 90, 180, 365, 0];
const AUDIT_MAX_ENTRY_OPTIONS = [500, 1000, 2000, 5000];

function backupKey(id) {
  return String(id || "").replace(/_([a-z])/g, (_, char) => char.toUpperCase());
}

function normalizeHistoryTheme(value) {
  const raw = String(value || "").trim().toLowerCase();
  const normalized = HISTORY_THEME_ALIASES[raw] || raw;
  return HISTORY_THEMES.includes(normalized) ? normalized : "blue";
}

function normalizeHistoryUiElements(value) {
  const normalized = String(value || "").trim().toLowerCase();
  return HISTORY_UI_ELEMENTS.includes(normalized) ? normalized : "semantic";
}

class HomeAlarmSystem extends LitElement {
  static properties = {
    hass:                    { attribute: false },
    config:                  { attribute: false },
    t:                       { attribute: false },
    language:                { attribute: false },
    clockFormat:             { attribute: false },
    supportedPanelLanguages: { attribute: false },
    integrationVersion:      { attribute: false },
    saveStatus:              { attribute: false },
    syncStatus:              { attribute: false },
    _syncDiagnosticsCopied:  { state: true },
    _configLockMode:         { state: true },
    _configLockAdminPin:     { state: true },
    _configLockPassword:     { state: true },
    _configLockConfirm:      { state: true },
    _configLockError:        { state: true },
    _configLockSaving:       { state: true },
    _backupMode:             { state: true },
    _backupScope:            { state: true },
    _backupName:             { state: true },
    _backupNote:             { state: true },
    _backupIncludeHistory:   { state: true },
    _backupIncludeAudit:     { state: true },
    _backupIncludeSos:       { state: true },
    _backupIncludeRfEvidence:{ state: true },
    _backupSections:         { state: true },
    _backupArchiveBase64:    { state: true },
    _backupImportFileName:   { state: true },
    _backupStatus:           { state: true },
    _backupValidation:       { state: true },
    _backupCompare:          { state: true },
    _backupRestoreMode:      { state: true },
    _backupRestoreSections:  { state: true },
    _backupConfirmation:     { state: true },
    _backupAdminPin:         { state: true },
    _backupBusy:             { state: true },
    _backupError:            { state: true },
    _backupResult:           { state: true },
    _recoveryConfirmation:   { state: true },
    _recoveryAdminPin:       { state: true },
    _recoverySelectedId:     { state: true },
    _fingerprintVaultMode:   { state: true },
    _pushServices:           { state: true },
    _pushServicesBusy:       { state: true },
    _pushServicesError:      { state: true },
    _pushServicesMessage:    { state: true },
    _pushServicesFiles:      { state: true },
    _fingerprintVaultBusy:   { state: true },
    _fingerprintVaultError:  { state: true },
    _fingerprintVaultResult: { state: true },
    _fingerprintVaultPreview:{ state: true },
    _fingerprintVaultPassphrase: { state: true },
    _fingerprintVaultAcknowledged: { state: true },
    _systemHealth:           { state: true },
    _systemHealthBusy:       { state: true },
    _systemHealthError:      { state: true },
    _storageHealth:          { state: true },
    _storageHealthBusy:      { state: true },
    _storageHealthError:     { state: true },
    _auditOpen:              { state: true },
    _auditEntries:           { state: true },
    _auditSettings:          { state: true },
    _auditFilters:           { state: true },
    _auditSelectedEntry:     { state: true },
    _auditBusy:              { state: true },
    _auditError:             { state: true },
    _auditMessage:           { state: true },
    _activityCoalescingEditType: { state: true },
    _activeArea:             { state: true },
    _systemHelpOpen:         { state: true },
  };

  constructor() {
    super();
    this._activeArea = "interface";
    this._systemHelpOpen = false;
    this._syncDiagnosticsCopied = false;
    this._systemHealth = null;
    this._systemHealthBusy = false;
    this._systemHealthError = "";
    this._systemHealthEventUnsubs = [];
    this._systemHealthRefreshTimer = null;
    this._systemHealthConnection = null;
    this._systemHealthSubscribing = false;
    this._systemHealthConnected = false;
    this._systemHealthRefreshQueued = false;
    this._fingerprintVaultMode = "";
    this._fingerprintVaultBusy = false;
    this._fingerprintVaultError = "";
    this._fingerprintVaultResult = null;
    this._fingerprintVaultPreview = null;
    this._fingerprintVaultPassphrase = "";
    this._fingerprintVaultAcknowledged = false;
    this._backupIncludeHistory = false;
    this._backupIncludeAudit = false;
    this._backupIncludeSos = false;
    this._backupIncludeRfEvidence = false;
    this._viewGeneration = 0;
    this._viewConnected = false;
    this._backupStatusRequestId = 0;
    this._storageHealthRequestId = 0;
    this._auditRequestId = 0;
  }

  connectedCallback() {
    super.connectedCallback();
    this._viewConnected = true;
    this._viewGeneration += 1;
    this._systemHealthConnected = true;
    this._subscribeSystemHealthEvents();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._viewConnected = false;
    this._viewGeneration += 1;
    this._backupStatusRequestId += 1;
    this._storageHealthRequestId += 1;
    this._auditRequestId += 1;
    this._backupBusy = false;
    this._fingerprintVaultBusy = false;
    this._storageHealthBusy = false;
    this._auditBusy = false;
    this._systemHealthConnected = false;
    this._systemHealthRefreshQueued = false;
    this._systemHealthConnection = null;
    clearTimeout(this._systemHealthRefreshTimer);
    this._systemHealthRefreshTimer = null;
    for (const unsubscribe of this._systemHealthEventUnsubs.splice(0)) {
      try { unsubscribe?.(); } catch (_err) { /* connection already closed */ }
    }
  }

  updated(changed) {
    if (changed.has("hass") && this.hass) {
      this._subscribeSystemHealthEvents();
    }
    if (changed.has("config") && changed.get("config") && this._systemHealth) {
      this._scheduleSystemHealthRefresh();
    }
    // The restore buttons can be far below this message.
    if ((changed.has("_backupError") && this._backupError) || (changed.has("_backupResult") && this._backupResult)) {
      this.renderRoot.querySelector("#backup-status")?.scrollIntoView({ block: "nearest" });
    }
  }

  static styles = rubiseStyles(css`
    :host {
      display: block;
      box-sizing: border-box;
      color: var(--rubise-text);
    }
    *, *::before, *::after { box-sizing: border-box; }

    .system-shell {
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      gap: var(--rubise-space-4);
      min-width: 0;
    }

    /* ── Page header ─────────────────────────────────────────── */
    .system-help-trigger {
      width: 38px;
      height: 38px;
      flex: 0 0 38px;
      display: inline-grid;
      place-items: center;
      padding: 0;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      color: var(--rubise-text-2);
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition), border-color var(--rubise-transition);
    }
    .system-help-trigger:hover,
    .system-help-trigger[aria-expanded="true"] {
      border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border));
      background: var(--rubise-accent-tint);
      color: var(--rubise-accent-text);
    }
    .system-help-trigger:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .system-help-trigger ha-icon { --mdc-icon-size: 20px; }

    /* ── Area navigation (segmented) ─────────────────────────── */
    .system-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 4px;
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      border: 1px solid var(--rubise-border-soft);
      width: fit-content;
      max-width: 100%;
    }
    .system-nav button {
      min-height: 38px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 0;
      border-radius: var(--rubise-radius-sm);
      padding: 0 14px;
      color: var(--rubise-text-2);
      background: transparent;
      font: inherit;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .system-nav button ha-icon { --mdc-icon-size: 18px; }
    .system-nav button:hover { color: var(--rubise-text); background: var(--rubise-surface-hover); }
    .system-nav button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .system-nav button[aria-selected="true"] {
      color: var(--rubise-accent-text);
      background: var(--rubise-surface);
      box-shadow: var(--rubise-shadow-sm);
    }
    .system-help {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid color-mix(in srgb, var(--rubise-accent) 30%, var(--rubise-border));
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-accent-tint);
      color: var(--rubise-text);
      font: var(--rubise-font-meta);
    }
    .system-help ha-icon { --mdc-icon-size: 18px; color: var(--rubise-accent-text); flex: 0 0 auto; margin-top: 1px; }
    .system-help strong { display: block; font: var(--rubise-font-label); font-weight: 600; margin-bottom: 2px; }
    .system-help > div { min-width: 0; }
    .system-help > div > div { color: var(--rubise-text-2); }

    .system-area { min-width: 0; display: grid; gap: var(--rubise-space-4); }
    .system-area.interface { display: flex; flex-direction: column; gap: var(--rubise-space-4); }
    .system-area.interface .ui-settings-card { order: 1; }
    .system-area.interface .panel-tabs-card { order: 2; }
    .system-area.interface .sidebar-panels-card { order: 3; }
    .system-area.interface .history-appearance-card { order: 4; }

    /* ── Cards ───────────────────────────────────────────────── */
    ha-card {
      margin: 0;
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      overflow: hidden;
      min-width: 0;
    }
    .section-title {
      font: var(--rubise-font-card-title);
      color: var(--rubise-text);
      padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-1);
      overflow-wrap: anywhere;
    }
    .section-desc,
    .panel-tabs-description {
      padding: 0 var(--rubise-space-5) var(--rubise-space-4);
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }

    /* ── Rows ────────────────────────────────────────────────── */
    .field-row,
    .info-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3) var(--rubise-space-4);
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      min-width: 0;
    }
    .field-row > div:first-child { min-width: 0; flex: 1; }
    .field-label { font: var(--rubise-font-label); color: var(--rubise-text); flex: 1; overflow-wrap: anywhere; }
    .field-desc  { font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .field-desc + .field-desc { margin-top: 4px; }
    .info-key   { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .credit-row {
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }
    .credit-row a { color: inherit; }
    /* RUBISE emblem and wordmark above the system facts. Decorative: the
       Integration row below names the product for screen readers. */
    .brand-block {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-2) var(--rubise-space-5) var(--rubise-space-4);
      color: var(--rubise-text);
      min-width: 0;
    }
    .brand-block .rubise-heartguard { width: 48px; height: 48px; flex: 0 0 auto; display: block; }
    .brand-copy { display: grid; gap: 6px; min-width: 0; }
    .brand-copy .rubise-wordmark { width: 120px; height: auto; display: block; }
    .brand-descriptor { font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .info-value { font: var(--rubise-font-label); color: var(--rubise-text); text-align: right; overflow-wrap: anywhere; font-variant-numeric: tabular-nums; }
    .badge-always-on {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      padding: 2px 10px;
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-success-tint);
      color: var(--rubise-success-text);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }
    .button-row {
      display: flex;
      gap: var(--rubise-space-2);
      align-items: center;
      flex-wrap: wrap;
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
    }
    .reload-row {
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      flex-wrap: wrap;
      font: var(--rubise-font-meta);
    }
    .warning-row {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin: var(--rubise-space-3) var(--rubise-space-5);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-radius: var(--rubise-radius-sm);
      border: 1px solid color-mix(in srgb, var(--rubise-warning) 35%, var(--rubise-border));
      background: var(--rubise-warning-tint);
      color: var(--rubise-warning-text);
      font: var(--rubise-font-meta);
    }
    .warning-row strong { color: var(--rubise-text); }
    .warning-row .button-row { padding: 4px 0 0; border-top: 0; }

    /* ── Stats ───────────────────────────────────────────────── */
    .stat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-2) var(--rubise-space-5) var(--rubise-space-5);
    }
    .stat-cell {
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      border: 1px solid var(--rubise-border-soft);
      text-align: left;
    }
    .stat-value {
      font-size: 24px;
      font-weight: 600;
      color: var(--rubise-text);
      line-height: 1.15;
      font-variant-numeric: tabular-nums;
    }
    .stat-label {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      margin-top: 4px;
    }

    /* ── System health registry ──────────────────────────────── */
    .system-health-list { display: grid; gap: var(--rubise-space-2); padding: 0 var(--rubise-space-5) var(--rubise-space-5); }
    .system-health-row {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      cursor: pointer;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .system-health-row:hover {
      border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border));
      background: color-mix(in srgb, var(--rubise-accent) 6%, var(--rubise-surface-inset));
    }
    .system-health-row:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .system-health-row > ha-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
      --mdc-icon-size: 20px;
    }
    .system-health-copy { min-width: 0; }
    .system-health-title { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .system-health-summary { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; overflow-wrap: anywhere; }
    .system-health-state {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      padding: 2px 10px;
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      white-space: nowrap;
    }
    .system-health-state.degraded, .system-health-state.unknown { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .system-health-state.critical { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .system-health-state.healthy { background: var(--rubise-success-tint); color: var(--rubise-success-text); }

    /* ── Storage health ──────────────────────────────────────── */
    .storage-health-summary {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: var(--rubise-space-2);
      padding: 0 var(--rubise-space-5) var(--rubise-space-3);
    }
    .storage-health-summary .info-row {
      flex-direction: column;
      align-items: flex-start;
      gap: 4px;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      min-width: 0;
    }
    .storage-health-summary .info-key { font: var(--rubise-font-eyebrow); letter-spacing: 0.04em; text-transform: uppercase; }
    .storage-health-summary .info-value { text-align: left; }
    .storage-health-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-success-text);
    }
    .storage-health-status ha-icon { --mdc-icon-size: 18px; }
    .storage-health-status.invalid { color: var(--rubise-danger-text); }
    .storage-health-codes {
      padding: var(--rubise-space-2) var(--rubise-space-5) var(--rubise-space-3);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      overflow-wrap: anywhere;
    }
    .storage-health-issues {
      display: grid;
      gap: var(--rubise-space-2);
      padding: 0 var(--rubise-space-5) var(--rubise-space-3);
    }
    .storage-health-issue {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid color-mix(in srgb, var(--rubise-warning) 35%, var(--rubise-border));
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-warning-tint);
    }
    .storage-health-issue.error {
      border-color: color-mix(in srgb, var(--rubise-danger) 35%, var(--rubise-border));
      background: var(--rubise-danger-tint);
    }
    .storage-health-issue ha-icon { color: var(--rubise-warning-text); --mdc-icon-size: 20px; margin-top: 1px; }
    .storage-health-issue.error ha-icon { color: var(--rubise-danger-text); }
    .storage-health-issue-main { min-width: 0; }
    .storage-health-issue-title { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .storage-health-issue-copy,
    .storage-health-issue-action { margin-top: 4px; color: var(--rubise-text-2); font: var(--rubise-font-meta); overflow-wrap: anywhere; }
    .storage-health-issue-action strong { color: var(--rubise-text); }
    .storage-health-issue-code {
      margin-top: 6px;
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 11.5px;
      line-height: 1.35;
      color: var(--rubise-text-3);
      overflow-wrap: anywhere;
    }

    /* ── Inputs ──────────────────────────────────────────────── */
    .field-input { width: 110px; }
    .topic-input { width: min(420px, 48vw); }
    .sources-input { width: min(320px, 42vw); }
    select.ha-select { min-width: 190px; max-width: 100%; }
    .app-access-control { width: 280px; max-width: 100%; min-width: 0; }
    .app-access-control select { width: 100%; }
    .app-access-control .field-desc { margin-top: 6px; }
    .activity-coalescing-number input,
    .config-lock-field input,
    .backup-field textarea,
    .backup-field input,
    .audit-field input {
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      min-height: 40px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      padding: 8px 12px;
      color: var(--rubise-text);
      background: var(--rubise-surface-2);
      font: inherit;
      font-size: 14px;
    }
    .activity-coalescing-number input:focus,
    .config-lock-field input:focus,
    .backup-field textarea:focus,
    .backup-field input:focus,
    .audit-field input:focus {
      outline: none;
      border-color: var(--rubise-accent);
      box-shadow: 0 0 0 1px var(--rubise-accent);
    }
    .backup-field textarea {
      min-height: 150px;
      resize: vertical;
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 12.5px;
      line-height: 1.45;
    }
    .backup-field label,
    .backup-check label,
    .config-lock-field label,
    .audit-field label {
      display: block;
      margin-bottom: 6px;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .backup-check {
      display: flex;
      gap: var(--rubise-space-2);
      align-items: flex-start;
      min-width: 0;
      font: var(--rubise-font-body);
      color: var(--rubise-text);
    }
    .backup-check label { text-transform: none; letter-spacing: 0; font: var(--rubise-font-body); color: var(--rubise-text); margin: 0; }
    .backup-check input { margin-top: 3px; flex: 0 0 auto; accent-color: var(--rubise-accent); }

    /* ── Activity coalescing ─────────────────────────────────── */
    .activity-policy-card {
      margin: 0 var(--rubise-space-5) var(--rubise-space-4);
      padding: var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      display: grid;
      gap: var(--rubise-space-3);
    }
    .activity-policy-grid,
    .activity-edit-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: var(--rubise-space-3);
      align-items: start;
    }
    .activity-overrides { border-top: 1px solid var(--rubise-border); }
    .activity-overrides__title {
      padding: var(--rubise-space-4) var(--rubise-space-5) 2px;
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
    }
    .activity-overrides__desc {
      padding: 0 var(--rubise-space-5) var(--rubise-space-3);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .activity-override-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      min-width: 0;
    }
    .activity-override-row__main { min-width: 0; display: grid; gap: 6px; }
    .activity-override-row__meta { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; }
    .activity-coalescing-number { display: grid; gap: 6px; min-width: 0; }
    .activity-coalescing-number__label { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .activity-coalescing-number__help { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .activity-coalescing-number select { box-sizing: border-box; width: 100%; min-width: 0; }
    .activity-policy-note,
    .activity-edit-note { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .activity-edit-panel {
      grid-column: 1 / -1;
      margin-top: 4px;
      padding: var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface);
      display: grid;
      gap: var(--rubise-space-3);
    }
    .activity-edit-actions { display: flex; gap: var(--rubise-space-2); justify-content: flex-end; flex-wrap: wrap; }
    .activity-status-pill {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      max-width: 100%;
      min-height: 24px;
      padding: 2px 10px;
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
    }
    .activity-status-pill.enabled { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .activity-status-pill.custom { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }

    /* ── Guided setup ────────────────────────────────────────── */
    .guided-setup-card {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-4) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
    }
    .guided-setup-icon {
      width: 40px;
      height: 40px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }
    .guided-setup-icon ha-icon { --mdc-icon-size: 22px; }
    .guided-setup-copy { min-width: 0; }
    .guided-setup-title { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .guided-setup-meta { margin-top: 2px; font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }

    /* ── Config lock ─────────────────────────────────────────── */
    .config-lock-card,
    .backup-card,
    .panel-tabs-card { padding-bottom: 0; }
    .config-lock-summary,
    .backup-intro {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
    }
    .config-lock-status {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 26px;
      border-radius: var(--rubise-radius-pill);
      padding: 2px 12px;
      font-size: 12px;
      font-weight: 700;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      white-space: nowrap;
    }
    .config-lock-status.enabled { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .config-lock-editor,
    .backup-panel,
    .audit-panel {
      margin: 0 var(--rubise-space-5) var(--rubise-space-4);
      padding: var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
    }
    .config-lock-form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: var(--rubise-space-3);
      align-items: end;
    }
    .config-lock-error {
      margin-top: var(--rubise-space-3);
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-danger-tint);
      color: var(--rubise-danger-text);
      font: var(--rubise-font-meta);
    }

    /* ── Backup & restore ────────────────────────────────────── */
    .backup-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: var(--rubise-space-3);
      align-items: start;
    }
    .backup-section-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: var(--rubise-space-2);
      margin-top: var(--rubise-space-3);
    }
    .backup-message {
      margin: var(--rubise-space-3) var(--rubise-space-5) 0;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      border: 1px solid var(--rubise-border-soft);
      color: var(--rubise-text);
      font: var(--rubise-font-meta);
      overflow-wrap: anywhere;
    }
    .backup-message strong { color: var(--rubise-text); }
    .backup-panel .backup-message,
    .audit-panel .backup-message,
    .config-lock-editor .backup-message { margin-left: 0; margin-right: 0; background: var(--rubise-surface); }
    .backup-panel .backup-message:not(:last-child) { margin-bottom: var(--rubise-space-3); }
    .backup-message.error {
      border-color: color-mix(in srgb, var(--rubise-danger) 35%, var(--rubise-border));
      background: var(--rubise-danger-tint);
      color: var(--rubise-danger-text);
    }
    .backup-message.success {
      border-color: color-mix(in srgb, var(--rubise-success) 35%, var(--rubise-border));
      background: var(--rubise-success-tint);
      color: var(--rubise-success-text);
    }
    .backup-message.warning {
      border-color: color-mix(in srgb, var(--rubise-warning-text) 35%, var(--rubise-border));
      background: var(--rubise-warning-tint);
      color: var(--rubise-warning-text);
    }
    .backup-message + .button-row { margin-top: 0; }
    ha-card > .backup-message:last-child { margin-bottom: var(--rubise-space-4); }
    .backup-summary-list,
    .backup-compare-list { display: grid; gap: var(--rubise-space-2); margin-top: var(--rubise-space-3); }
    .backup-summary-row,
    .backup-compare-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      min-width: 0;
    }
    .backup-row-title {
      display: block;
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .backup-summary-row .backup-row-title { white-space: normal; }
    .backup-row-copy { display: grid; gap: 2px; min-width: 0; }
    .backup-row-meta { display: block; margin-top: 2px; font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .backup-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 24px;
      border-radius: var(--rubise-radius-pill);
      padding: 2px 10px;
      font-size: 11.5px;
      font-weight: 700;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      white-space: nowrap;
    }
    .backup-badge.warning { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .backup-badge.error { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .backup-danger {
      margin-top: var(--rubise-space-3);
      padding: var(--rubise-space-4);
      border: 1px solid color-mix(in srgb, var(--rubise-warning) 40%, var(--rubise-border));
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-warning-tint);
      color: var(--rubise-text);
    }
    .backup-danger .field-desc,
    .backup-danger .backup-check { color: var(--rubise-text); }

    /* ── Push services ───────────────────────────────────────── */
    #push-services > .backup-message { margin-top: 0; margin-bottom: var(--rubise-space-4); }
    .push-setup {
      display: grid;
      gap: var(--rubise-space-3);
      padding: 0 var(--rubise-space-5) var(--rubise-space-4);
    }
    .push-files {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
      gap: var(--rubise-space-3);
    }
    .push-file {
      position: relative;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      min-height: 56px;
      padding: var(--rubise-space-2) var(--rubise-space-4);
      border: 1px dashed var(--rubise-border-strong);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      cursor: pointer;
    }
    .push-file:hover { border-color: var(--rubise-accent); background: var(--rubise-surface-hover); }
    .push-file:focus-within { box-shadow: var(--rubise-focus-ring); }
    .push-file.chosen { border-style: solid; }
    .push-file input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: pointer; }
    .push-file ha-icon { --mdc-icon-size: 20px; color: var(--rubise-text-2); }
    .push-file ha-icon.action { color: var(--rubise-accent-text); }
    .push-file.chosen ha-icon.action { color: var(--rubise-success-text); }
    .push-setup-actions { display: flex; flex-wrap: wrap; align-items: center; gap: var(--rubise-space-3); }
    .push-phones-title { padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-2); border-top: 1px solid var(--rubise-border); }
    .push-phone { display: flex; align-items: center; gap: var(--rubise-space-2); min-width: 0; overflow-wrap: anywhere; }
    .push-phone ha-icon { --mdc-icon-size: 18px; flex: 0 0 auto; }
    .push-phone-service { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: var(--rubise-space-2); }

    /* ── Audit log ───────────────────────────────────────────── */
    .audit-toolbar,
    .audit-settings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: var(--rubise-space-3);
      align-items: end;
    }
    .audit-panel details { margin-top: var(--rubise-space-3); }
    .audit-panel summary {
      cursor: pointer;
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      padding: 6px 0;
      list-style: none;
    }
    .audit-panel summary::-webkit-details-marker { display: none; }
    .audit-panel summary::before {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      margin: 0 10px 2px 2px;
      border-right: 2px solid var(--rubise-text-2);
      border-bottom: 2px solid var(--rubise-text-2);
      transform: rotate(-45deg);
      transition: transform var(--rubise-transition);
    }
    .audit-panel details[open] > summary::before { transform: rotate(45deg); }
    .audit-list { display: grid; gap: var(--rubise-space-2); margin-top: var(--rubise-space-3); }
    .audit-entry {
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
    }
    .audit-entry-head {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: start;
    }
    .audit-summary { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); overflow-wrap: anywhere; }
    .audit-meta { margin-top: 3px; font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .audit-details { margin-top: var(--rubise-space-3); padding-top: var(--rubise-space-3); border-top: 1px solid var(--rubise-border); }
    .audit-change {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: 7px 0;
      font: var(--rubise-font-meta);
      color: var(--rubise-text);
      border-bottom: 1px solid var(--rubise-border-soft);
    }
    .audit-change:last-child { border-bottom: none; }
    .audit-change-value {
      color: var(--rubise-text-2);
      text-align: right;
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 12px;
      overflow-wrap: anywhere;
    }

    /* ── Panel tabs visibility ───────────────────────────────── */
    .panel-tabs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: var(--rubise-space-2);
      padding: 0 var(--rubise-space-5) var(--rubise-space-5);
    }
    .panel-tab-row {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      min-width: 0;
    }
    .panel-tab-row > ha-icon {
      width: 34px;
      height: 34px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-text-2);
      background: var(--rubise-neutral-tint);
      --mdc-icon-size: 18px;
    }
    .panel-tab-row > div { min-width: 0; }
    .panel-tab-title {
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .panel-tab-help { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; }

    /* ── Buttons ─────────────────────────────────────────────── */
    rubise-button ha-icon,
    ha-button ha-icon { --mdc-icon-size: 16px; }

    /* ── Responsive ──────────────────────────────────────────── */
    @media (max-width: 700px) {
      .system-nav { width: 100%; }
      .system-nav button { flex: 1 1 auto; justify-content: center; }
      .section-title,
      .section-desc,
      .panel-tabs-description,
      .field-row,
      .info-row,
      .button-row,
      .reload-row,
      .storage-health-codes,
      .activity-overrides__title,
      .activity-overrides__desc,
      .activity-override-row,
      .config-lock-summary,
      .backup-intro,
      .push-setup,
      .push-phones-title,
      .guided-setup-card { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .stat-grid,
      .system-health-list,
      .storage-health-summary,
      .storage-health-issues,
      .panel-tabs-grid { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .activity-policy-card,
      .config-lock-editor,
      .backup-panel,
      .audit-panel,
      .warning-row,
      .backup-message { margin-left: var(--rubise-space-4); margin-right: var(--rubise-space-4); }
      .field-row,
      .info-row {
        align-items: stretch;
        flex-direction: column;
      }
      .info-value { text-align: left; }
      .push-phone-service { justify-content: flex-start; }
      #push-services .field-row { flex-direction: row; align-items: center; }
      .field-row > select,
      .field-row > rubise-textfield,
      .field-row > mwc-textfield,
      .field-row > ha-textfield,
      .topic-input,
      .sources-input {
        width: 100%;
        max-width: none;
      }
    }
    @media (max-width: 640px) {
      .activity-override-row { grid-template-columns: 1fr; }
      .activity-edit-actions { justify-content: flex-start; }
      .guided-setup-card { grid-template-columns: auto minmax(0, 1fr); }
      .guided-setup-card rubise-button { grid-column: 1 / -1; justify-self: start; }
      .config-lock-summary { grid-template-columns: 1fr; }
      .config-lock-summary .button-row { padding: 0; border-top: none; }
      .backup-intro,
      .backup-summary-row,
      .backup-compare-row,
      .audit-entry-head,
      .audit-change { grid-template-columns: 1fr; }
      .audit-change-value { text-align: left; }
      .backup-intro .button-row { padding: 0; border-top: none; }
      .system-health-row { grid-template-columns: auto minmax(0, 1fr); }
      .system-health-state { grid-column: 2; justify-self: start; }
    }

  `);



  openSection(section) {
    const requested = String(section || "").trim();
    const area = ({
      ui_panels: "interface",
      interface: "interface",
      history: "interface",
      activity: "activity",
      security: "security",
      storage_health: "security",
      backup_recovery: "security",
      diagnostics: "diagnostics",
      system_health: "diagnostics",
      panel_sync: "diagnostics",
    })[requested] || requested;
    if (["interface", "activity", "security", "diagnostics"].includes(area)) {
      this._activeArea = area;
    }
  }

  _dispatch(section, data, options = {}) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail: { section, data, ...options },
    }));
  }

  _dispatchWithPin(section, data, pin, options = {}) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true,
      composed: true,
      detail: { section, data, pin, ...options },
    }));
  }

  _configLock() {
    return this.config?.config_lock || {
      enabled: false,
      password_set: false,
      admin_pin_available: false,
      failed_attempts: 0,
    };
  }

  _openConfigLockEditor(mode) {
    this._configLockMode = mode;
    this._configLockAdminPin = "";
    this._configLockPassword = "";
    this._configLockConfirm = "";
    this._configLockError = "";
    this._configLockSaving = false;
  }

  _closeConfigLockEditor() {
    this._configLockMode = "";
    this._configLockAdminPin = "";
    this._configLockPassword = "";
    this._configLockConfirm = "";
    this._configLockError = "";
    this._configLockSaving = false;
  }

  hasUnsavedDraft() {
    return !!(this._configLockMode || this._configLockSaving);
  }

  discardUnsavedDraft() {
    this._closeConfigLockEditor();
  }

  _submitConfigLockEditor() {
    if (this._configLockSaving) return;
    const t = this.t || ((key) => key);
    const mode = this._configLockMode;
    const adminPin = String(this._configLockAdminPin || "");
    const password = String(this._configLockPassword || "");
    const confirm = String(this._configLockConfirm || "");
    if (!mode) return;
    if (!adminPin) {
      this._configLockError = t("configLock.system.errors.adminPinRequired");
      return;
    }
    const data = { action: mode };
    if (mode === "enable" || mode === "change_password") {
      if (password && password !== confirm) {
        this._configLockError = t("configLock.system.errors.passwordMismatch");
        return;
      }
      data.password = password;
      data.confirm_password = confirm;
    }
    this._configLockSaving = true;
    const draft = {
      mode,
      adminPin,
      password,
      confirm,
      error: this._configLockError,
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeConfigLockEditor(); },
      reopen: (remembered, error) => {
        this._configLockMode = remembered?.mode || mode;
        this._configLockAdminPin = remembered?.adminPin || "";
        this._configLockPassword = remembered?.password || "";
        this._configLockConfirm = remembered?.confirm || "";
        this._configLockSaving = false;
        this._configLockError = formatApiError(
          error,
          t("errors.saveFailed"),
        );
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatchWithPin("config_lock", data, adminPin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._configLockSaving = false; },
          onSuccess: () => { this._configLockSaving = false; },
        });
      },
    });
  }

  _renderConfigLockEditor() {
    if (!this._configLockMode) return "";
    const t = this.t || ((key) => key);
    const mode = this._configLockMode;
    const showPassword = mode === "enable" || mode === "change_password";
    return html`
      <div class="config-lock-editor">
        <div class="field-desc" style="margin-bottom:10px">
          ${t(`configLock.system.editor.${mode}`)}
        </div>
        <div class="config-lock-form-grid">
          <div class="config-lock-field">
            <label>${t("configLock.system.adminPin")}</label>
            <input
              type="password"
              autocomplete="current-password"
              .value=${this._configLockAdminPin || ""}
              @input=${(e) => { this._configLockAdminPin = e.target.value; }}
            />
          </div>
          ${showPassword ? html`
            <div class="config-lock-field">
              <label>${t("configLock.system.password")}</label>
              <input
                type="password"
                autocomplete="new-password"
                .value=${this._configLockPassword || ""}
                @input=${(e) => { this._configLockPassword = e.target.value; }}
              />
            </div>
            <div class="config-lock-field">
              <label>${t("configLock.system.confirmPassword")}</label>
              <input
                type="password"
                autocomplete="new-password"
                .value=${this._configLockConfirm || ""}
                @input=${(e) => { this._configLockConfirm = e.target.value; }}
                @keydown=${(e) => { if (e.key === "Enter") this._submitConfigLockEditor(); }}
              />
            </div>
          ` : ""}
        </div>
        ${this._configLockError ? html`
          <div class="config-lock-error">${this._configLockError}</div>
        ` : ""}
        <div class="button-row" style="padding:12px 0 0;border-top:none">
          <rubise-button raised ?disabled=${this._configLockSaving} @click=${this._submitConfigLockEditor}>
            ${this._configLockSaving ? t("common.saving") : t("common.save")}
          </rubise-button>
          <rubise-button ?disabled=${this._configLockSaving} @click=${this._closeConfigLockEditor}>
            ${t("common.cancel")}
          </rubise-button>
        </div>
      </div>
    `;
  }

  _renderConfigLock() {
    const t = this.t || ((key) => key);
    const lock = this._configLock();
    const enabled = Boolean(lock.enabled);
    return html`
      <ha-card class="config-lock-card">
        <div class="section-title">${t("configLock.system.title")}</div>
        <div class="config-lock-summary">
          <div>
            <div class="field-label">${t("configLock.system.heading")}</div>
            <div class="field-desc">${t("configLock.system.description")}</div>
          </div>
          <span class="config-lock-status ${enabled ? "enabled" : ""}">
            ${enabled ? t("configLock.status.enabled") : t("configLock.status.disabled")}
          </span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("configLock.system.passwordStatus")}</span>
          <span class="info-value">${lock.password_set ? t("configLock.status.passwordSet") : t("configLock.status.adminPinOnly")}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("configLock.system.lastAuthorized")}</span>
          <span class="info-value">${lock.last_authorized_at ? this._formatTimestamp(lock.last_authorized_at) : t("system.guidedSetup.never")}</span>
        </div>
        ${lock.lockout_until ? html`
          <div class="warning-row">${t("configLock.system.lockoutUntil", { time: this._formatTimestamp(lock.lockout_until) })}</div>
        ` : ""}
        ${!lock.admin_pin_available && !lock.password_set ? html`
          <div class="warning-row">${t("configLock.system.noAuthorizer")}</div>
        ` : ""}
        <div class="button-row">
          ${enabled ? html`
            <rubise-button outlined @click=${() => this._openConfigLockEditor("change_password")}>
              ${t("configLock.system.changePassword")}
            </rubise-button>
            <rubise-button outlined @click=${() => this._openConfigLockEditor("disable")}>
              ${t("configLock.system.disable")}
            </rubise-button>
          ` : html`
            <rubise-button raised @click=${() => this._openConfigLockEditor("enable")}>
              ${t("configLock.system.enable")}
            </rubise-button>
            <rubise-button outlined @click=${() => this._openConfigLockEditor("change_password")}>
              ${lock.password_set ? t("configLock.system.changePassword") : t("configLock.system.setPassword")}
            </rubise-button>
          `}
        </div>
        ${this._renderConfigLockEditor()}
      </ha-card>
    `;
  }

  _closeBackupMode() {
    if (this._backupBusy) return;
    this._backupMode = "";
    this._backupError = "";
    this._backupResult = null;
  }

  _toggleBackupSection(section, checked) {
    if (this._backupBusy) return;
    const selected = new Set(this._backupSelectedSections());
    if (checked) selected.add(section);
    else selected.delete(section);
    this._backupSections = [...selected].filter(id => BACKUP_SECTIONS.includes(id));
  }

  _toggleRestoreSection(section, checked) {
    if (this._backupBusy) return;
    const selected = new Set(this._backupRestoreSelectedSections());
    if (checked) selected.add(section);
    else selected.delete(section);
    this._backupRestoreSections = [...selected].filter(id => BACKUP_SECTIONS.includes(id));
    this._backupCompare = null;
  }

  _backupSectionLabel(section) {
    const t = this.t || ((key) => key);
    return t(`backup.sections.${backupKey(section)}`);
  }

  _backupApiError(error) {
    const t = this.t || ((key) => key);
    let body = error?.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (_err) { return body || error?.message || t("backup.errors.requestFailed"); }
    }
    if (body && typeof body === "object") {
      // Backup endpoints answer {ok:false, errors:[{code, message}]}.
      const first = Array.isArray(body.errors) ? body.errors.find(item => item?.message || item?.code) : null;
      const text = first?.message || body.message || body.error || body.code || first?.code;
      if (typeof text === "string" && text.trim()) return text.trim();
    }
    return error?.message || t("backup.errors.requestFailed");
  }

  _renderBackupSectionChecks({ restore = false } = {}) {
    const selected = new Set(restore ? this._backupRestoreSelectedSections() : this._backupSelectedSections());
    const handler = restore ? this._toggleRestoreSection : this._toggleBackupSection;
    return html`
      <div class="backup-section-grid">
        ${BACKUP_SECTIONS.map(section => html`
          <label class="backup-check">
            <input
              type="checkbox"
              ?disabled=${this._backupBusy}
              .checked=${selected.has(section)}
              @change=${(e) => handler.call(this, section, e.target.checked)}
            />
            <span>${this._backupSectionLabel(section)}</span>
          </label>
        `)}
      </div>
    `;
  }

  _renderBackupMessages(result) {
    if (!result) return "";
    const t = this.t || ((key) => key);
    const warnings = Array.isArray(result.warnings) ? result.warnings : [];
    const errors = Array.isArray(result.errors) ? result.errors : Array.isArray(result.blocking_errors) ? result.blocking_errors : [];
    return html`
      ${errors.length ? html`
        <div class="backup-message error">
          <strong>${t("backup.summary.errors")}</strong>
          <div>${errors.map(item => item.message || item.code || String(item)).join(" ")}</div>
        </div>
      ` : ""}
      ${warnings.length ? html`
        <div class="backup-message">
          <strong>${t("backup.summary.warnings")}</strong>
          <div>${warnings.map(item => item.message || item.code || String(item)).join(" ")}</div>
        </div>
      ` : ""}
    `;
  }

  _backupText(key, fallback, params = {}) {
    const value = (this.t || ((item) => item))(key, params);
    if (value && value !== key) return value;
    return Object.entries(params).reduce((text, [name, replacement]) => text
      .replaceAll(`{{${name}}}`, String(replacement))
      .replaceAll(`{${name}}`, String(replacement)), fallback);
  }

  _viewRequestIsCurrent(generation, connection = null) {
    return this._viewConnected
      && this._viewGeneration === generation
      && (!connection || this.hass?.connection === connection);
  }

  _assertSuccessfulApiResult(result, fallback) {
    const failedStatus = ["failed", "error", "partial_failure", "outcome_unknown", "unavailable"]
      .includes(String(result?.result || result?.status || "").toLowerCase());
    if (!result || result?.ok !== true || failedStatus) {
      const firstError = Array.isArray(result?.errors) ? result.errors[0] : null;
      throw new Error(firstError?.message || firstError?.code || result?.reason || result?.error || fallback);
    }
    return result;
  }

  _queueBackupStatus() {
    if (this._backupStatusQueued || this._backupStatus || !this.hass) return;
    this._backupStatusQueued = true;
    queueMicrotask(async () => {
      try {
        await this._loadBackupStatus();
      } finally {
        this._backupStatusQueued = false;
      }
    });
  }

  _queueSystemHealth(force = false) {
    if (this._systemHealthQueued) {
      if (force) this._systemHealthRefreshQueued = true;
      return;
    }
    if ((!force && this._systemHealth) || !this.hass) return;
    const hass = this.hass;
    const connection = hass.connection;
    this._systemHealthQueued = true;
    queueMicrotask(async () => {
      try {
        const status = await hass.callApi("GET", "home_alarm/card/status");
        if (
          !this._systemHealthConnected
          || this.hass?.connection !== connection
        ) return;
        this._systemHealth = status?.system_health || null;
        this._systemHealthError = "";
      } catch (error) {
        if (this._systemHealthConnected && this.hass?.connection === connection) {
          this._systemHealthError = error?.message || this._backupText("errors.sectionFailedToLoad", "System health is temporarily unavailable.");
        }
      } finally {
        this._systemHealthQueued = false;
        this._systemHealthBusy = false;
        if (this._systemHealthRefreshQueued && this._systemHealthConnected) {
          this._systemHealthRefreshQueued = false;
          this._queueSystemHealth(true);
        }
      }
    });
  }

  _scheduleSystemHealthRefresh() {
    if (!this._systemHealth || this._systemHealthRefreshTimer) return;
    this._systemHealthRefreshTimer = setTimeout(() => {
      this._systemHealthRefreshTimer = null;
      this._queueSystemHealth(true);
    }, 250);
  }

  async _subscribeSystemHealthEvents() {
    const connection = this.hass?.connection;
    if (!connection?.subscribeEvents) return;
    if (this._systemHealthConnection && this._systemHealthConnection !== connection) {
      for (const unsubscribe of this._systemHealthEventUnsubs.splice(0)) {
        try { unsubscribe?.(); } catch (_err) { /* old connection already closed */ }
      }
      // A pending subscription belongs to the old connection. Its completion
      // path will immediately unsubscribe itself when it observes the token
      // mismatch, while the replacement connection may subscribe now.
      this._systemHealthSubscribing = false;
    }
    if (
      this._systemHealthConnection === connection
      && (this._systemHealthEventUnsubs.length || this._systemHealthSubscribing)
    ) return;
    this._systemHealthConnection = connection;
    this._systemHealthSubscribing = true;
    try {
      const unsubscribe = await connection.subscribeEvents(
        () => this._scheduleSystemHealthRefresh(),
        "home_alarm_system_health_changed",
      );
      if (typeof unsubscribe === "function") {
        if (this._systemHealthConnected && this._systemHealthConnection === connection) {
          this._systemHealthEventUnsubs.push(unsubscribe);
        } else {
          try { unsubscribe(); } catch (_err) { /* connection already closed */ }
        }
      }
    } catch (_err) {
      // Config changes still provide a bounded reconnect fallback.
    } finally {
      if (this._systemHealthConnection === connection) this._systemHealthSubscribing = false;
    }
  }

  _openSystemHealthAction(action = {}) {
    const section = action.section || null;
    const detail = {
      tab: action.panel || "system",
      action: section,
      targetId: action.target_id || null,
    };
    // Panel deep-links for devices/notifications/recipes read detail.section.
    // Keep action too for guided_test and system openSection fallbacks.
    if (typeof section === "string" && section && section !== "guided_test") {
      detail.section = section;
    }
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      detail,
      bubbles: true,
      composed: true,
    }));
  }

  _renderSystemHealthRegistry() {
    this._queueSystemHealth();
    const t = this.t || ((key) => key);
    const providers = this._systemHealth?.all_providers || [];
    return html`
      <ha-card id="system-health-registry">
        <div class="section-title">${t("overview.health.title")}</div>
        <div class="section-desc">${t("overview.registry.description")}</div>
        ${this._systemHealthError ? html`<div class="backup-message error">${this._systemHealthError}</div>` : ""}
        ${providers.length ? html`
          <div class="system-health-list">
            ${providers.map((provider) => html`
              <div class="system-health-row" role="button" tabindex="0"
                @click=${() => this._openSystemHealthAction(provider.action)}
                @keydown=${(event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); this._openSystemHealthAction(provider.action); } }}>
                <ha-icon icon=${provider.icon || "mdi:shield-check-outline"}></ha-icon>
                <div class="system-health-copy">
                  <div class="system-health-title">${t(`overview.registry.providers.${provider.health_id}`)}</div>
                  <div class="system-health-summary">${t(provider.summary_key, formatHealthArgs(provider.summary_args, (key, vars, fallback) => { const value = t(key, vars); return value && value !== key ? value : fallback; }, t))}</div>
                </div>
                <span class="system-health-state ${provider.state}">${t(`overview.registry.states.${provider.state}`)}</span>
              </div>
            `)}
          </div>
        ` : html`<div class="section-desc">${t("overview.registry.loading")}</div>`}
      </ha-card>
    `;
  }
  _queueStorageHealth() {
    if (this._storageHealthQueued || this._storageHealth || !this.hass) return;
    this._storageHealthQueued = true;
    queueMicrotask(async () => {
      try {
        await this._loadStorageHealth(false);
      } finally {
        this._storageHealthQueued = false;
      }
    });
  }

  async _loadStorageHealth(validate = false) {
    const requestId = ++this._storageHealthRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._storageHealthBusy = true;
    this._storageHealthError = "";
    try {
      const result = await this.hass.callApi(
        validate ? "POST" : "GET",
        validate ? "home_alarm/storage_health/validate" : "home_alarm/storage_health",
      );
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._storageHealthRequestId) return;
      this._storageHealth = result;
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection) && requestId === this._storageHealthRequestId) {
        this._storageHealthError = error?.message || this._backupText("system.storageHealth.loadFailed", "Storage health is temporarily unavailable.");
      }
    } finally {
      if (requestId === this._storageHealthRequestId) this._storageHealthBusy = false;
    }
  }

  async _recoverAlarmTransition() {
    if (this._storageHealthBusy) return;
    this._storageHealthBusy = true;
    this._storageHealthError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/transition/recover");
      this._assertSuccessfulApiResult(result, "Alarm transition recovery failed.");
      await this._loadStorageHealth(false);
    } catch (error) {
      this._storageHealthError = error?.message
        || this._backupText("system.storageHealth.transitionRecoveryFailed", "The alarm state could not be recovered.");
    } finally {
      this._storageHealthBusy = false;
    }
  }

  async _removeMigrationRecovery() {
    if (this._storageHealthBusy) return;
    const confirmation = "REMOVE MIGRATION RECOVERY";
    if (!(await rubiseConfirm(this, this._backupText("system.storageHealth.removeRecoveryPrompt", "This permanently removes the retained pre-migration recovery copy."), {
      danger: true,
      requirePhrase: confirmation,
    }))) return;
    this._storageHealthBusy = true;
    this._storageHealthError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/storage_health/migration_recovery/remove", { confirmation });
      this._assertSuccessfulApiResult(result, "Migration recovery removal failed.");
      await this._loadStorageHealth(false);
    } catch (error) {
      this._storageHealthError = error?.message || this._backupText("system.storageHealth.removeRecoveryFailed", "The migration recovery copy could not be removed.");
    } finally {
      this._storageHealthBusy = false;
    }
  }

  _downloadStorageHealthDiagnostics() {
    const payload = this._storageHealth;
    if (!payload) return;
    const safePayload = {
      generated_at: new Date().toISOString(),
      health: payload.health || {},
      validation: payload.validation || {},
      last_migration: payload.last_migration || null,
      runtime: payload.runtime || {},
      storage_layout: payload.storage_layout || {},
      capacity: payload.capacity || {},
      pending_mutations: {
        history_count: Number(payload.write_circuit?.pending_mutation_count || 0),
        history_estimated_bytes: Number(payload.write_circuit?.pending_mutation_estimated_bytes || 0),
        rf_count: Number(payload.write_circuit?.rf_learning?.pending_mutation_count || 0),
        rf_estimated_bytes: Number(payload.write_circuit?.rf_learning?.pending_mutation_estimated_bytes || 0),
      },
      persistence_timings: Array.isArray(payload.persistence_timings)
        ? payload.persistence_timings.slice(-50)
        : [],
      canonical_startup_writes: false,
      in_memory_defaults: Array.isArray(payload.in_memory_defaults) ? payload.in_memory_defaults : [],
    };
    const blob = new Blob([JSON.stringify(safePayload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `rubise-storage-health-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }

  _storageIssueCategory(item = {}) {
    const code = String(item.code || item.category || "").toLowerCase();
    let key = "general";
    if (/schema|version|migration|legacy/.test(code)) key = "schema";
    else if (/corrupt|json|parse|invalid_store|malformed/.test(code)) key = "integrity";
    else if (/orphan|unknown|unreferenced|retired/.test(code)) key = "orphaned";
    else if (/permission|write|read|access|io/.test(code)) key = "access";
    return {
      key,
      label: this._backupText(`system.storageHealth.categories.${key}`, "Storage validation"),
    };
  }

  _storageIssueGuidance(item = {}) {
    const { key } = this._storageIssueCategory(item);
    return this._backupText(
      `system.storageHealth.guidance.${key}`,
      "Download safe diagnostics and review the validation details before making storage changes.",
    );
  }

  _renderStorageIssue(item, severity) {
    const category = this._storageIssueCategory(item);
    const code = String(item?.code || item?.reason || "unknown_issue");
    const description = String(item?.message || item?.description || this._backupText("system.storageHealth.unknownIssue", "RUBISE found a storage condition that needs review."));
    return html`
      <div class="storage-health-issue ${severity}">
        <ha-icon icon=${severity === "error" ? "mdi:alert-circle" : "mdi:alert-outline"}></ha-icon>
        <div class="storage-health-issue-main">
          <div class="storage-health-issue-title">${category.label}</div>
          <div class="storage-health-issue-copy">${description}</div>
          <div class="storage-health-issue-action"><strong>${this._backupText("system.storageHealth.recommended", "Recommended")}:</strong> ${this._storageIssueGuidance(item)}</div>
          <div class="storage-health-issue-code">${severity.toUpperCase()} · ${code}</div>
        </div>
      </div>
    `;
  }
  _renderStorageHealth() {
    this._queueStorageHealth();
    const payload = this._storageHealth || {};
    const health = payload.health || {};
    const validation = payload.validation || {};
    const valid = health.valid === true;
    const errors = Array.isArray(validation.errors) ? validation.errors : [];
    const warnings = Array.isArray(validation.warnings) ? validation.warnings : [];
    const migration = payload.last_migration;
    const layout = payload.storage_layout || {};
    const capacity = payload.capacity || {};
    const writes = payload.write_circuit || {};
    const pendingCount = Number(writes.pending_mutation_count || 0) + Number(writes.rf_learning?.pending_mutation_count || 0);
    const pendingBytes = Number(writes.pending_mutation_estimated_bytes || 0) + Number(writes.rf_learning?.pending_mutation_estimated_bytes || 0);
    const formatBytes = (value) => `${(Number(value || 0) / 1048576).toFixed(2)} MiB`;
    const migrationRecovery = layout.recovery || {};
    const transition = payload.runtime?.alarm_transition || {};
    const transitionState = String(transition.current_state || "");
    const canRecoverTransition = transitionState === "arming_home" || transitionState === "arming_away";
    const recoveryLabel = this._backupText("system.storageHealth.recoverAlarmState", "Recover alarm state");
    const recoveryDescription = this._backupText("system.storageHealth.recoverAlarmStateHelp", "The alarm is in an arming transition. This resumes its timer or completes an expired transition; it never arms before the deadline.");
    return html`
      <ha-card>
        <div class="section-title">${this._backupText("system.storageHealth.title", "Storage health")}</div>
        <div class="section-desc">${this._backupText("system.storageHealth.description", "Read-only validation of RUBISE live storage. Validation never rewrites, resets, or migrates data.")}</div>
        <div class="storage-health-summary">
          <div class="info-row"><span class="info-key">${this._backupText("system.storageHealth.status", "Status")}</span><span class="storage-health-status ${valid ? "" : "invalid"}"><ha-icon icon=${valid ? "mdi:check-circle" : "mdi:alert-circle"}></ha-icon>${valid ? this._backupText("system.storageHealth.valid", "Valid") : this._backupText("system.storageHealth.needsAttention", "Needs attention")}</span></div>
          <div class="info-row"><span class="info-key">${this._backupText("system.storageHealth.schema", "Schema")}</span><span class="info-value">${health.schema_version ?? "—"} / ${health.current_schema_version ?? "—"}</span></div>
          <div class="info-row"><span class="info-key">${this._backupText("system.storageHealth.classification", "Classification")}</span><span class="info-value">${health.classification || "—"}</span></div>
          <div class="info-row"><span class="info-key">${this._backupText("system.storageHealth.issues", "Issues")}</span><span class="info-value">${errors.length} / ${warnings.length}</span></div>
          <div class="info-row"><span class="info-key">${this._backupText("system.storageHealth.layout", "Storage layout")}</span><span class="info-value">${layout.version || "—"}</span></div>
          <div class="info-row"><span class="info-key">${this._backupText("system.storageHealth.migrationRecovery", "Pre-migration recovery")}</span><span class="info-value">${migrationRecovery.present ? this._backupText("system.storageHealth.retained", "Retained") : this._backupText("system.storageHealth.notPresent", "Not present")}</span></div>
        </div>
        ${migration ? html`<div class="storage-health-codes">${this._backupText("system.storageHealth.lastMigration", "Last legacy bridge")}: ${migration.committed ? this._backupText("system.storageHealth.committed", "Committed and verified") : this._backupText("system.storageHealth.notCommitted", "Not committed")}</div>` : ""}
        <div class="storage-health-codes">${this._backupText("system.storageHealth.pendingMutations", "Pending {count}; estimated size {bytes}", { count: pendingCount, bytes: formatBytes(pendingBytes) })}</div>
        ${capacity.available ? html`
          <div class="storage-health-codes">${this._backupText("system.storageHealth.capacityUsage", "Storage {used}; recovery {recovery}; free {free}", { used: formatBytes(capacity.storage_bytes), recovery: formatBytes(capacity.recovery_archive_bytes), free: formatBytes(capacity.disk_free_bytes) })}</div>
          <div class="storage-health-codes">${this._backupText("system.storageHealth.capacityForecast", "Journal growth {daily}/day; reserve runway {days} days (no reclamation)", { daily: formatBytes(capacity.journal_bytes_per_day_no_reclamation), days: capacity.days_until_reserve_no_reclamation ?? "?" })}</div>
          ${capacity.warning ? html`<div class="backup-message error">${this._backupText("system.storageHealth.capacityWarning", "Storage may reach its journal reserve within 7 days.")}</div>` : ""}
        ` : html`<div class="storage-health-codes">${this._backupText("system.storageHealth.capacityUsage", "Storage {used}; recovery {recovery}; free {free}", { used: "?", recovery: "?", free: "?" })}</div>`}
        ${errors.length || warnings.length ? html`<div class="storage-health-issues">${errors.map(item => this._renderStorageIssue(item, "error"))}${warnings.map(item => this._renderStorageIssue(item, "warning"))}</div>` : ""}
        ${canRecoverTransition ? html`
          <div class="backup-message">
            <strong>${recoveryLabel}</strong>
            <div>${recoveryDescription}</div>
            <div class="storage-health-codes">${transitionState} · ${transition.task_status || "unknown"} · ${transition.remaining_seconds ?? 0}s</div>
          </div>
        ` : ""}
        ${this._storageHealthError ? html`<div class="backup-message error">${this._storageHealthError}</div>` : ""}
        <div class="button-row">
          <rubise-button outlined ?disabled=${this._storageHealthBusy} @click=${() => this._loadStorageHealth(true)}><ha-icon icon="mdi:database-check-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${this._backupText("system.storageHealth.validate", "Validate now")}</rubise-button>
          <rubise-button outlined ?disabled=${!this._storageHealth} @click=${this._downloadStorageHealthDiagnostics}><ha-icon icon="mdi:download" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${this._backupText("system.storageHealth.downloadDiagnostics", "Download safe diagnostics")}</rubise-button>
          <rubise-button outlined @click=${() => this.renderRoot.querySelector("#backup-restore")?.scrollIntoView({ behavior: "smooth", block: "start" })}>${this._backupText("system.storageHealth.openRecovery", "Open backup and recovery")}</rubise-button>
          ${migrationRecovery.present && migrationRecovery.removable ? html`<rubise-button outlined ?disabled=${this._storageHealthBusy} @click=${this._removeMigrationRecovery}><ha-icon icon="mdi:delete-lock-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${this._backupText("system.storageHealth.removeMigrationRecovery", "Remove migration recovery")}</rubise-button>` : ""}
          ${canRecoverTransition ? html`<rubise-button raised ?disabled=${this._storageHealthBusy} @click=${this._recoverAlarmTransition}><ha-icon icon="mdi:shield-refresh" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${recoveryLabel}</rubise-button>` : ""}
        </div>
      </ha-card>
    `;
  }

  async _loadBackupStatus() {
    const requestId = ++this._backupStatusRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    try {
      const result = await this.hass.callApi("GET", "home_alarm/backup/status");
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._backupStatusRequestId) return;
      this._backupStatus = result;
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection) && requestId === this._backupStatusRequestId) {
        this._backupError = this._backupApiError(error);
      }
    }
  }

  _openBackupMode(mode) {
    if (this._backupBusy) return;
    this._backupMode = mode;
    this._backupScope = this._backupScope || "full";
    this._backupRestoreMode = this._backupRestoreMode || "selective";
    this._backupError = "";
    this._backupResult = null;
    if (mode === "import") {
      this._backupArchiveBase64 = "";
      this._backupImportFileName = "";
      this._backupValidation = null;
      this._backupCompare = null;
      this._backupRestoreSections = [];
      this._backupConfirmation = "";
    }
    this._loadBackupStatus();
  }

  _backupSelectedSections() {
    const available = Array.isArray(this._backupStatus?.sections) ? this._backupStatus.sections : BACKUP_SECTIONS;
    if (Array.isArray(this._backupSections) && (this._backupScope === "custom" || this._backupSections.length)) {
      return this._backupSections.filter(id => available.includes(id));
    }
    const scoped = this._backupStatus?.scopes?.[this._backupScope || "full"];
    return Array.isArray(scoped) && scoped.length ? scoped : [...available];
  }

  _backupRestoreSelectedSections() {
    const available = Array.isArray(this._backupValidation?.sections) ? this._backupValidation.sections : [];
    if (Array.isArray(this._backupRestoreSections)) {
      return this._backupRestoreSections.filter(id => available.includes(id));
    }
    return [...available];
  }

  _setBackupScope(value) {
    this._backupScope = value;
    const scoped = this._backupStatus?.scopes?.[value];
    this._backupSections = value === "custom" ? this._backupSelectedSections() : (Array.isArray(scoped) ? [...scoped] : []);
  }

  _backupPayload() {
    const scope = this._backupScope || "full";
    const payload = {
      scope,
      name: String(this._backupName || "").trim(),
      note: String(this._backupNote || "").trim(),
      include_history: this._backupIncludeHistory === true,
      include_audit_log: this._backupIncludeAudit === true,
      include_sos_incidents: this._backupIncludeSos === true,
      include_rf_evidence: this._backupIncludeRfEvidence === true,
    };
    if (scope === "custom") payload.sections = this._backupSelectedSections();
    return payload;
  }

  _base64ToBytes(value) {
    const binary = atob(String(value || ""));
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
    return bytes;
  }

  _arrayBufferToBase64(buffer) {
    const bytes = new Uint8Array(buffer);
    const chunkSize = 0x8000;
    let binary = "";
    for (let offset = 0; offset < bytes.length; offset += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(offset, offset + chunkSize));
    }
    return btoa(binary);
  }

  async _downloadBackup() {
    if (this._backupBusy) return;
    this._backupBusy = true;
    this._backupError = "";
    this._backupResult = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/backup/export", this._backupPayload());
      if (!response?.archive_base64) throw new Error(this._backupText("backup.errors.exportMissingBackup", "The backup archive was not returned."));
      const blob = new Blob([this._base64ToBytes(response.archive_base64)], { type: "application/zip" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = response.filename || "rubise_home_alarm.rubisebackup";
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      const capacity = response.import_compatibility;
      const fits = capacity?.fits_import_limits === true && !capacity.near_limit_warning;
      const capacityKey = capacity?.fits_import_limits === false ? "importIncompatible"
        : capacity?.fits_import_limits !== true ? "importUnknown"
        : capacity.near_limit_warning ? "importNearLimit" : "importFits";
      const capacityFallback = { importFits: "Export fits importer limits.",
        importNearLimit: "Export fits but is near an importer size limit.",
        importIncompatible: "Export does not meet the current importer limits or schema.",
        importUnknown: "Export compatibility is unknown because the HTTP limit is unavailable." };
      this._backupResult = { type: capacity && !fits ? "warning" : "success", message: capacity
        ? this._backupText(`backup.results.${capacityKey}`, capacityFallback[capacityKey])
        : this._backupText("backup.results.exportReady", "Portable backup ready.") };
    } catch (error) {
      this._backupError = this._backupApiError(error);
    } finally {
      this._backupBusy = false;
    }
  }

  async _readBackupFile(event) {
    if (this._backupBusy) return;
    const file = event?.target?.files?.[0];
    if (!file) return;
    const limit = Number(this._backupStatus?.max_archive_bytes || 10 * 1024 * 1024);
    if (file.size > limit) {
      this._backupError = this._backupText("backup.errors.archiveTooLarge", "The selected backup exceeds the 10 MB limit.");
      return;
    }
    this._backupBusy = true;
    this._backupError = "";
    try {
      this._backupArchiveBase64 = this._arrayBufferToBase64(await file.arrayBuffer());
      this._backupImportFileName = file.name;
      this._backupValidation = null;
      this._backupCompare = null;
      this._backupRestoreSections = [];
      this._backupResult = { type: "success", message: this._backupText("backup.results.fileLoaded", `Loaded ${file.name}.`, { name: file.name }) };
    } catch (_error) {
      this._backupError = this._backupText("backup.errors.fileReadFailed", "The backup file could not be read.");
    } finally {
      this._backupBusy = false;
    }
  }

  async _validateBackupImport() {
    if (this._backupBusy) return;
    if (!this._backupArchiveBase64) {
      this._backupError = this._backupText("backup.errors.archiveRequired", "Choose a .rubisebackup file first.");
      return;
    }
    this._backupBusy = true;
    this._backupError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/backup/validate", { archive_base64: this._backupArchiveBase64 });
      this._backupValidation = result;
      this._backupCompare = null;
      this._backupRestoreSections = result?.ok && Array.isArray(result.sections) ? [...result.sections] : [];
    } catch (error) {
      this._backupError = this._backupApiError(error);
    } finally {
      this._backupBusy = false;
    }
  }

  async _compareBackupImport() {
    if (this._backupBusy) return;
    if (!this._backupValidation?.ok) return;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    const sections = this._backupRestoreSelectedSections();
    const mode = this._backupRestoreMode || "selective";
    const archive = this._backupArchiveBase64;
    this._backupBusy = true;
    this._backupError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/backup/compare", {
        archive_base64: archive,
        sections,
        mode,
      });
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      if (archive !== this._backupArchiveBase64 || mode !== (this._backupRestoreMode || "selective") ||
          JSON.stringify(sections) !== JSON.stringify(this._backupRestoreSelectedSections())) return;
      if (result?.ok !== false || !Array.isArray(result.blocking_errors)) {
        this._assertSuccessfulApiResult(result, "Backup comparison failed.");
      }
      this._backupCompare = result;
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection)) {
        this._backupCompare = null;
        this._backupError = this._backupApiError(error);
      }
    } finally {
      if (this._viewGeneration === generation) this._backupBusy = false;
    }
  }

  async _applyBackupRestore() {
    if (this._backupBusy) return;
    const plan = this._backupCompare;
    if (!plan?.ok || !plan.plan_id || !plan.plan_checksum) {
      this._backupError = this._backupText("backup.errors.previewRequired", "Preview the restore again before applying it.");
      return;
    }
    if (String(this._backupConfirmation || "").trim().toUpperCase() !== "RESTORE") {
      this._backupError = this._backupText("backup.restore.confirmationRequired", "Type RESTORE to continue.");
      return;
    }
    if (this._backupRestoreNeedsPin() && !this._backupAdminPin) {
      this._backupError = this._backupText("configLock.system.errors.adminPinRequired", "Enter an admin PIN.");
      return;
    }
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._backupBusy = true;
    this._backupError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/backup/restore", {
        plan_id: plan.plan_id,
        plan_checksum: plan.plan_checksum,
        confirmation: "RESTORE",
        ...(this._backupRestoreNeedsPin() && this._backupAdminPin ? { admin_pin: String(this._backupAdminPin) } : {}),
      });
      this._backupAdminPin = "";
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._assertSuccessfulApiResult(result, "Backup restore failed.");
      await this._loadBackupStatus();
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._backupResult = this._backupRestoreResult(result, this._backupText(
        "backup.results.restoreComplete", "Restore completed successfully.", { count: result?.restored_sections?.length || 0 },
      ));
      this._backupCompare = null;
      this.dispatchEvent(new CustomEvent("backup-restored", { bubbles: true, composed: true, detail: { result } }));
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection)) this._backupError = this._backupApiError(error);
    } finally {
      if (this._viewGeneration === generation) this._backupBusy = false;
    }
  }

  async _createRecoverySnapshot() {
    if (this._backupBusy) return;
    if (String(this._recoveryConfirmation || "").trim().toUpperCase() !== "CREATE") {
      this._backupError = this._backupText("backup.recovery.createConfirmation", "Type CREATE to make a local recovery snapshot.");
      return;
    }
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._backupBusy = true;
    this._backupError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/backup/recovery/create", { confirmation: "CREATE" });
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._assertSuccessfulApiResult(result, "Recovery snapshot creation failed.");
      await this._loadBackupStatus();
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._recoveryConfirmation = "";
      this._backupResult = { type: "success", message: this._backupText("backup.recovery.created", "Local recovery snapshot created.") };
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection)) this._backupError = this._backupApiError(error);
    } finally {
      if (this._viewGeneration === generation) this._backupBusy = false;
    }
  }

  async _restoreRecoverySnapshot() {
    if (this._backupBusy) return;
    if (!this._recoverySelectedId || String(this._recoveryConfirmation || "").trim().toUpperCase() !== "RESTORE") {
      this._backupError = this._backupText("backup.recovery.restoreConfirmation", "Select a snapshot and type RESTORE to recover it.");
      return;
    }
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._backupBusy = true;
    this._backupError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/backup/recovery/restore", {
        snapshot_id: this._recoverySelectedId,
        confirmation: "RESTORE",
        ...(this._recoveryAdminPin ? { admin_pin: String(this._recoveryAdminPin) } : {}),
      });
      this._recoveryAdminPin = "";
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._assertSuccessfulApiResult(result, "Recovery snapshot restore failed.");
      await this._loadBackupStatus();
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._recoveryConfirmation = "";
      this._backupResult = this._backupRestoreResult(result, this._backupText(
        "backup.recovery.restored", "Local recovery snapshot restored.",
      ));
      this.dispatchEvent(new CustomEvent("backup-restored", { bubbles: true, composed: true, detail: { result } }));
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection)) this._backupError = this._backupApiError(error);
    } finally {
      if (this._viewGeneration === generation) this._backupBusy = false;
    }
  }

  _backupRestoreResult(result, successMessage) {
    if (result?.post_restore_persistence === "degraded") {
      return { type: "warning", message: this._backupText(
        "backup.results.restoreCleanupWarning", "Restore completed. Some follow-up storage work needs attention.",
      ) };
    }
    return { type: "success", message: successMessage };
  }

  _renderBackupSummary(result) {
    if (!result) return "";
    return html`
      <div class="backup-message ${result.ok ? "success" : "error"}">
<strong>${result.ok ? this._backupText("backup.summary.valid", "Backup archive is valid.") : this._backupText("backup.summary.invalid", "Backup archive is invalid.")}</strong>
        ${result.metadata?.name ? html`<div class="backup-row-title">${result.metadata.name}</div>` : ""}
        ${result.metadata?.note ? html`<div class="backup-row-meta">${result.metadata.note}</div>` : ""}
        ${result.metadata?.created_at ? html`<div class="backup-row-meta">${this._formatTimestamp(result.metadata.created_at)}</div>` : ""}
        ${Array.isArray(result.sections) ? html`<div class="backup-row-meta">${result.sections.map(section => this._backupSectionLabel(section)).join(" · ")}</div>` : ""}
      </div>
      ${this._renderBackupMessages(result)}
    `;
  }

  _renderBackupCompare() {
    const result = this._backupCompare;
    if (!result?.sections) return "";
    return html`
      <div class="backup-message ${result.ok && result.safe_state?.safe ? "success" : "error"}">
        <strong>${result.ok ? this._backupText("backup.compare.ready", "Restore plan is ready.") : this._backupText("backup.compare.blocked", "Restore plan is blocked.")}</strong>
        <div class="backup-row-meta">${this._backupText("backup.compare.revisionBound", "This plan is bound to the current configuration and expires shortly.")}</div>
      </div>
      <div class="backup-compare-list">
        ${Object.entries(result.sections).map(([section, detail]) => html`
          <div class="backup-compare-row">
            <div><div class="backup-row-title">${this._backupSectionLabel(section)}</div><div class="backup-row-meta">${this._backupText("backup.compare.diff", `Add ${detail.added || 0}, change ${detail.changed || 0}, remove ${detail.removed || 0}.`, { added: detail.added || 0, changed: detail.changed || 0, removed: detail.removed || 0 })}</div></div>
            <span class="backup-badge ${(detail.warnings || []).length ? "warning" : ""}">${detail.status || "changed"}</span>
          </div>
        `)}
      </div>
      ${this._renderBackupMessages(result)}
    `;
  }

  _renderBackupExportPanel() {
    const scope = this._backupScope || "full";
    return html`
      <div class="backup-panel">
        <div class="backup-grid">
          <div class="backup-field">
            <label>${this._backupText("backup.export.scope", "Backup scope")}</label>
            <select class="ha-select" @change=${(event) => this._setBackupScope(event.target.value)}>
              ${BACKUP_SCOPES.map(id => html`<option value=${id} ?selected=${scope === id}>${this._backupText(`backup.exportScope.${backupKey(id)}`, id.replaceAll("_", " "))}</option>`)}
            </select>
          </div>
          <div class="backup-field">
            <label>${this._backupText("backup.export.name", "Backup name")}</label>
            <input maxlength="80" .value=${this._backupName || ""} @input=${(event) => { this._backupName = event.target.value; }} placeholder=${this._backupText("backup.export.namePlaceholder", "Before major configuration change")} />
          </div>
          <div class="backup-field">
            <label>${this._backupText("backup.export.note", "Optional note")}</label>
            <input maxlength="240" .value=${this._backupNote || ""} @input=${(event) => { this._backupNote = event.target.value; }} placeholder=${this._backupText("backup.export.notePlaceholder", "Describe why this backup was created")} />
          </div>
        </div>
        <div class="backup-message">${this._backupText("backup.options.secretSafety", "Portable backups exclude secrets, runtime state, incidents, and location data. Credential metadata is restored disabled and must be relinked.")}</div>
        <div class="backup-grid">
          <label class="backup-summary-row"><span><span class="backup-row-title">${this._backupText("backup.options.includeHistory", "Include activity/history records")}</span><span class="backup-row-meta">${this._backupText("backup.options.includeHistoryDetail", "Adds retained activity, alarm incidents, notification delivery, and coordinate-free departure history.")}</span></span><input type="checkbox" .checked=${this._backupIncludeHistory} @change=${(event) => { this._backupIncludeHistory = event.target.checked; }} /></label>
          <label class="backup-summary-row"><span><span class="backup-row-title">${this._backupText("backup.options.includeAuditLog", "Include Configuration Audit Log")}</span><span class="backup-row-meta">${this._backupText("backup.options.includeAuditDetail", "Adds the redacted administrator configuration audit section.")}</span></span><input type="checkbox" .checked=${this._backupIncludeAudit} @change=${(event) => { this._backupIncludeAudit = event.target.checked; }} /></label>
          <label class="backup-summary-row"><span><span class="backup-row-title">${this._backupText("backup.options.includeSosIncidents", "Include SOS incident UI records")}</span><span class="backup-row-meta">${this._backupText("backup.options.includeSosDetail", "Adds retained incident records after portable secret filtering.")}</span></span><input type="checkbox" .checked=${this._backupIncludeSos} @change=${(event) => { this._backupIncludeSos = event.target.checked; }} /></label>
          <label class="backup-summary-row"><span><span class="backup-row-title">${this._backupText("backup.options.includeRfEvidence", "Include RF Bridge evidence and pairing reviews")}</span><span class="backup-row-meta">${this._backupText("backup.options.includeRfDetail", "Adds retained pairing reviews and RF bursts.")}</span></span><input type="checkbox" .checked=${this._backupIncludeRfEvidence} @change=${(event) => { this._backupIncludeRfEvidence = event.target.checked; }} /></label>
        </div>
        ${scope === "custom" ? this._renderBackupSectionChecks() : ""}
        <div class="button-row" style="padding:12px 0 0;border-top:none">
          <rubise-button raised ?disabled=${this._backupBusy} @click=${this._downloadBackup}>${this._backupText("backup.actions.download", "Download .rubisebackup")}</rubise-button>
          <rubise-button @click=${this._closeBackupMode}>${this._backupText("common.cancel", "Cancel")}</rubise-button>
        </div>
      </div>
    `;
  }

  // The restore plan says whether its sections can affect disarming or SOS.
  _backupRestoreNeedsPin() {
    return this._backupCompare?.requires_admin_pin === true;
  }

  _renderAdminPinField(property) {
    return html`<div class="backup-field"><label>${this._backupText("users.adminPin", "Admin PIN")}</label><input type="password" inputmode="numeric" autocomplete="off" .value=${this[property] || ""} @input=${(event) => { this[property] = event.target.value; }} /></div>`;
  }

  _renderBackupImportPanel() {
    const canApply = Boolean(this._backupCompare?.ok && this._backupCompare?.safe_state?.safe && String(this._backupConfirmation || "").trim().toUpperCase() === "RESTORE");
    return html`
      <div class="backup-panel">
        <div class="backup-field">
          <label>${this._backupText("backup.import.file", "Portable backup file")}</label>
          <input type="file" accept=".rubisebackup,.spikebackup,application/zip" @change=${this._readBackupFile} />
          <div class="field-desc" style="margin-top:6px">${this._backupImportFileName || this._backupText("backup.import.fileHelp", "Choose a RUBISE .rubisebackup archive. Its contents are validated before comparison.")}</div>
        </div>
        <div class="button-row" style="padding:12px 0 0;border-top:none">
          <rubise-button outlined ?disabled=${this._backupBusy || !this._backupArchiveBase64} @click=${this._validateBackupImport}>${this._backupText("backup.actions.validate", "Validate archive")}</rubise-button>
          <rubise-button @click=${this._closeBackupMode}>${this._backupText("common.cancel", "Cancel")}</rubise-button>
        </div>
        ${this._backupValidation ? this._renderBackupSummary(this._backupValidation) : ""}
        ${this._backupValidation?.ok ? html`
          <div class="backup-danger">
            <div class="backup-row-title">${this._backupText("backup.restore.title", "Restore configuration")}</div>
            <div class="backup-row-meta">${this._backupText("backup.restore.description", "Choose sections, preview all changes, then authorize the exact restore plan.")}</div>
            <div class="backup-grid" style="margin-top:12px">
              <div class="backup-field"><label>${this._backupText("backup.restore.mode.label", "Restore mode")}</label><select class="ha-select" @change=${(event) => { this._backupRestoreMode = event.target.value; this._backupCompare = null; }}>${BACKUP_RESTORE_MODES.map(mode => html`<option value=${mode} ?selected=${(this._backupRestoreMode || "selective") === mode}>${this._backupText(`backup.restore.mode.${backupKey(mode)}`, mode.replaceAll("_", " "))}</option>`)}</select></div>
              <div class="backup-field"><label>${this._backupText("backup.restore.confirm.label", "Confirmation")}</label><input type="text" autocomplete="off" .value=${this._backupConfirmation || ""} @input=${(event) => { this._backupConfirmation = event.target.value; }} placeholder="RESTORE" /></div>
              ${this._backupRestoreNeedsPin() ? this._renderAdminPinField("_backupAdminPin") : ""}
            </div>
            ${this._renderBackupSectionChecks({ restore: true })}
            <div class="button-row" style="padding:12px 0 0;border-top:none">
              <rubise-button outlined ?disabled=${this._backupBusy || !this._backupRestoreSelectedSections().length} @click=${this._compareBackupImport}>${this._backupText("backup.actions.previewRestore", "Create restore plan")}</rubise-button>
              <rubise-button raised ?disabled=${this._backupBusy || !canApply} @click=${this._applyBackupRestore}>${this._backupText("backup.actions.applyRestore", "Apply planned restore")}</rubise-button>
            </div>
          </div>
        ` : ""}
        ${this._renderBackupCompare()}
      </div>
    `;
  }

  _renderRecoverySnapshots() {
    const snapshots = Array.isArray(this._backupStatus?.recovery_snapshots) ? this._backupStatus.recovery_snapshots : [];
    return html`
      <div class="backup-panel">
        <div class="backup-row-title">${this._backupText("backup.recovery.title", "Local recovery snapshots")}</div>
        <div class="backup-row-meta">${this._backupText("backup.recovery.description", "Private, exact same-install snapshots. They never leave Home Assistant and are not downloadable.")}</div>
        ${snapshots.length ? html`<div class="backup-summary-list">${snapshots.map(snapshot => html`
          <label class="backup-summary-row">
            <span class="backup-row-copy"><span class="backup-row-title">${this._formatTimestamp(snapshot.created_at)}</span><span class="backup-row-meta">${this._backupText(`system.recovery.reasons.${snapshot.reason || "recovery"}`, String(snapshot.reason || "recovery").replace(/_/g, " "))} · ${Math.ceil(Number(snapshot.size_bytes || 0) / 1024)} KB</span></span>
            <input type="radio" name="recovery-snapshot" .checked=${this._recoverySelectedId === snapshot.id} @change=${() => { this._recoverySelectedId = snapshot.id; }} />
          </label>
        `)}</div>` : html`<div class="backup-message">${this._backupText("backup.recovery.empty", "No local recovery snapshots are available.")}</div>`}
        <div class="backup-grid" style="margin-top:12px">
          <div class="backup-field"><label>${this._backupText("backup.recovery.confirmation", "Type CREATE for a new snapshot, or RESTORE for the selected snapshot")}</label><input type="text" autocomplete="off" .value=${this._recoveryConfirmation || ""} @input=${(event) => { this._recoveryConfirmation = event.target.value; }} /></div>
          ${this._backupStatus?.recovery_requires_admin_pin && this._recoverySelectedId ? this._renderAdminPinField("_recoveryAdminPin") : ""}
        </div>
        <div class="button-row" style="padding:12px 0 0;border-top:none">
          <rubise-button outlined ?disabled=${this._backupBusy} @click=${this._createRecoverySnapshot}>${this._backupText("backup.recovery.create", "Create local snapshot")}</rubise-button>
          <rubise-button outlined ?disabled=${this._backupBusy || !this._recoverySelectedId} @click=${this._restoreRecoverySnapshot}>${this._backupText("backup.recovery.restore", "Restore selected snapshot")}</rubise-button>
        </div>
      </div>
    `;
  }

  _openFingerprintVaultRecovery(mode) {
    this._fingerprintVaultMode = mode;
    this._fingerprintVaultBusy = false;
    this._fingerprintVaultError = "";
    this._fingerprintVaultResult = null;
    this._fingerprintVaultPreview = null;
    this._fingerprintVaultPassphrase = "";
    this._fingerprintVaultAcknowledged = false;
  }

  _closeFingerprintVaultRecovery() {
    if (this._fingerprintVaultBusy) return;
    this._openFingerprintVaultRecovery("");
  }

  async _readFingerprintRecoveryJson(selector) {
    const file = this.renderRoot.querySelector(selector)?.files?.[0];
    if (!file) throw new Error(this._backupText("fingerprintVault.errors.fileRequired", "Choose every required recovery file."));
    if (file.size > 4 * 1024 * 1024) {
      throw new Error(this._backupText("fingerprintVault.errors.fileTooLarge", "Fingerprint recovery files must be 4 MB or smaller."));
    }
    return JSON.parse(await file.text());
  }

  async _previewFingerprintVaultRaw() {
    if (this._fingerprintVaultBusy) return;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._fingerprintVaultBusy = true;
    this._fingerprintVaultError = "";
    this._fingerprintVaultPreview = null;
    try {
      const [keyFile, vaultFile] = await Promise.all([
        this._readFingerprintRecoveryJson("#fingerprint-vault-key-file"),
        this._readFingerprintRecoveryJson("#fingerprint-vault-data-file"),
      ]);
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      const response = await this.hass.callApi("POST", "home_alarm/system/fingerprint_vault", {
        action: "preview_raw",
        key_file: keyFile,
        vault_file: vaultFile,
      });
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._assertSuccessfulApiResult(response, "Fingerprint recovery preview failed.");
      if (!response?.preview?.operation_id) throw new Error("Fingerprint recovery preview was not returned.");
      this._fingerprintVaultPreview = response.preview;
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection)) this._fingerprintVaultError = this._backupApiError(error);
    } finally {
      if (this._viewGeneration === generation) this._fingerprintVaultBusy = false;
    }
  }

  async _previewFingerprintVaultPackage() {
    if (this._fingerprintVaultBusy) return;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    const passphrase = String(this._fingerprintVaultPassphrase || "");
    this._fingerprintVaultPassphrase = "";
    this._fingerprintVaultBusy = true;
    this._fingerprintVaultError = "";
    this._fingerprintVaultPreview = null;
    try {
      const packageFile = await this._readFingerprintRecoveryJson("#fingerprint-vault-package-file");
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      const response = await this.hass.callApi("POST", "home_alarm/system/fingerprint_vault", {
        action: "preview_package",
        package: packageFile,
        passphrase,
      });
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._assertSuccessfulApiResult(response, "Fingerprint package preview failed.");
      if (!response?.preview?.operation_id) throw new Error("Fingerprint recovery preview was not returned.");
      this._fingerprintVaultPreview = response.preview;
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection)) this._fingerprintVaultError = this._backupApiError(error);
    } finally {
      if (this._viewGeneration === generation) this._fingerprintVaultBusy = false;
    }
  }

  async _applyFingerprintVaultRecovery() {
    const preview = this._fingerprintVaultPreview;
    if (!preview?.operation_id || !this._fingerprintVaultAcknowledged || this._fingerprintVaultBusy) return;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._fingerprintVaultBusy = true;
    this._fingerprintVaultError = "";
    try {
      const response = await this.hass.callApi("POST", "home_alarm/system/fingerprint_vault", {
        action: "apply",
        operation_id: preview.operation_id,
        confirm_recovery: true,
      });
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._assertSuccessfulApiResult(response, "Fingerprint recovery failed.");
      if (!response?.recovery) throw new Error("Fingerprint recovery result was not returned.");
      this._fingerprintVaultResult = response?.recovery || {};
      this._fingerprintVaultPreview = null;
      this._fingerprintVaultAcknowledged = false;
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection)) this._fingerprintVaultError = this._backupApiError(error);
    } finally {
      if (this._viewGeneration === generation) this._fingerprintVaultBusy = false;
    }
  }

  async _exportFingerprintVaultPackage() {
    if (!this._fingerprintVaultAcknowledged || this._fingerprintVaultBusy) return;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    const passphrase = String(this._fingerprintVaultPassphrase || "");
    this._fingerprintVaultPassphrase = "";
    this._fingerprintVaultBusy = true;
    this._fingerprintVaultError = "";
    try {
      const response = await this.hass.callApi("POST", "home_alarm/system/fingerprint_vault", {
        action: "export_package",
        passphrase,
        confirm_reusable_material: true,
      });
      if (!this._viewRequestIsCurrent(generation, connection)) return;
      this._assertSuccessfulApiResult(response, "Fingerprint recovery export failed.");
      if (!response?.package || typeof response.package !== "object") {
        throw new Error("Fingerprint recovery package was not returned.");
      }
      const blob = new Blob([JSON.stringify(response.package, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "rubise-fingerprint-vault-recovery.json";
      link.click();
      URL.revokeObjectURL(url);
      this._fingerprintVaultResult = { exported: true };
      this._fingerprintVaultAcknowledged = false;
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection)) this._fingerprintVaultError = this._backupApiError(error);
    } finally {
      if (this._viewGeneration === generation) this._fingerprintVaultBusy = false;
    }
  }

  _queuePushServices() {
    if (this._pushServicesQueued || this._pushServices || this._pushServicesError || !this.hass) return;
    this._pushServicesQueued = true;
    queueMicrotask(async () => {
      try {
        await this._loadPushServices();
      } finally {
        this._pushServicesQueued = false;
      }
    });
  }

  async _loadPushServices() {
    const generation = this._viewGeneration;
    try {
      const result = await this.hass.callApi("GET", "home_alarm/system/push_services");
      if (generation !== this._viewGeneration) return;
      this._pushServices = result;
      this._pushServicesError = "";
    } catch (error) {
      if (generation !== this._viewGeneration) return;
      this._pushServicesError = this._pushServicesErrorText(error);
    }
  }

  _pushServicesErrorText(error) {
    const code = String(error?.body?.message || error?.body?.error || error?.message || "");
    const text = (key, fallback) => this._backupText(`system.pushServices.errors.${key}`, fallback);
    if (code.includes("home_firebase_project_mismatch")) return text("projectMismatch", "The two files belong to different Firebase projects.");
    if (code.includes("home_firebase_key_invalid")) return text("keyInvalid", "That isn't a Firebase service-account key file.");
    if (code.includes("home_firebase_client_invalid")) return text("clientInvalid", "That google-services.json has no Android app for eu.rubise.homealarm.");
    if (code.includes("home_firebase_refused")) return text("keyRefused", "Google refused this key. Check that it's still active and may send with Firebase Cloud Messaging.");
    if (code.includes("home_firebase_unreachable")) return text("googleUnreachable", "Google couldn't check this key, so nothing was changed. Check Home Assistant's internet connection and try again.");
    return text("failed", "Push services could not be changed. Try again.");
  }

  async _pushServicesAction(body, message) {
    if (this._pushServicesBusy) return;
    const generation = this._viewGeneration;
    this._pushServicesBusy = true;
    this._pushServicesError = "";
    this._pushServicesMessage = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/system/push_services", body);
      if (generation !== this._viewGeneration) return;
      this._pushServices = result;
      this._pushServicesMessage = message;
      if (body.action === "set_home_firebase") this._pushServicesFiles = {};
    } catch (error) {
      if (generation !== this._viewGeneration) return;
      this._pushServicesError = this._pushServicesErrorText(error);
    } finally {
      this._pushServicesBusy = false;
    }
  }

  async _readPushServicesJson(file) {
    if (!file) throw new Error(this._backupText("system.pushServices.errors.filesRequired", "Choose both files."));
    if (file.size > 64 * 1024) throw new Error(this._backupText("system.pushServices.errors.fileTooLarge", "These files are never larger than 64 KB."));
    return JSON.parse(await file.text());
  }

  async _savePushServicesFirebase() {
    let serviceAccount;
    let googleServices;
    try {
      [serviceAccount, googleServices] = await Promise.all([
        this._readPushServicesJson(this._pushServicesFiles?.key),
        this._readPushServicesJson(this._pushServicesFiles?.client),
      ]);
    } catch (error) {
      this._pushServicesError = error instanceof SyntaxError
        ? this._backupText("system.pushServices.errors.notJson", "One of the files isn't valid JSON.")
        : error.message;
      return;
    }
    await this._pushServicesAction(
      { action: "set_home_firebase", service_account: serviceAccount, google_services: googleServices },
      this._backupText("system.pushServices.saved", "Saved. Phones can now choose this home's Firebase project."),
    );
  }

  _renderPushServicesFile(kind, icon, label) {
    const file = this._pushServicesFiles?.[kind];
    return html`
      <label class="push-file ${file ? "chosen" : ""}">
        <ha-icon icon=${icon}></ha-icon>
        <span>
          <span class="backup-row-title">${label}</span>
          ${file ? html`<span class="backup-row-meta">${file.name}</span>` : ""}
        </span>
        <ha-icon class="action" icon=${file ? "mdi:check-circle" : "mdi:upload"}></ha-icon>
        <input id="push-services-${kind}-file" type="file" accept="application/json,.json" ?disabled=${this._pushServicesBusy} @change=${(event) => { this._pushServicesFiles = { ...this._pushServicesFiles, [kind]: event.target.files?.[0] }; }} />
      </label>
    `;
  }

  async _setUnifiedPushAllowed(toggle, message) {
    await this._pushServicesAction({ action: "set_unifiedpush", allowed: toggle.checked }, message);
    // A failed save leaves the setting as it was, so put the switch back too.
    toggle.checked = this._pushServices?.unifiedpush_allowed !== false;
  }

  _renderPushServices() {
    this._queuePushServices();
    const text = (key, fallback, params = {}) => this._backupText(`system.pushServices.${key}`, fallback, params);
    const status = this._pushServices;
    const home = status?.home_firebase;
    const phones = Array.isArray(status?.phones) ? status.phones : [];
    const filesChosen = Boolean(this._pushServicesFiles?.key && this._pushServicesFiles?.client);
    const serviceName = (value) => ({
      rubise_cloud: text("service.rubiseCloud", "RUBISE cloud"),
      home_firebase: text("service.homeFirebase", "This home's Firebase project"),
      unifiedpush: text("service.unifiedpush", "UnifiedPush"),
      local_only: text("service.localOnly", "Local only"),
    })[value] || value;
    return html`
      <ha-card id="push-services" class="backup-card">
        <div class="section-title">${text("title", "Push services")}</div>
        <div class="section-desc">${text("description", "How cloud alerts reach phones when RUBISE isn't connected to Home Assistant. Each phone chooses under Settings > Delivery. Alerts are end-to-end encrypted whichever service carries them.")}</div>
        ${this._pushServicesError ? html`<div class="backup-message error" role="alert">${this._pushServicesError}</div>` : ""}
        ${this._pushServicesMessage ? html`<div class="backup-message success" role="status" aria-live="polite">${this._pushServicesMessage}</div>` : ""}
        <div class="field-row">
          <div>
            <div class="field-label">${text("homeFirebase.title", "This home's Firebase project")}</div>
            <div class="field-desc">${text("homeFirebase.description", "Home Assistant sends alerts through your own Firebase project, with no RUBISE gateway in between. Google still carries them.")}</div>
          </div>
          ${home ? html`<rubise-button outlined ?disabled=${this._pushServicesBusy} @click=${() => this._pushServicesAction({ action: "remove_home_firebase" }, text("removed", "Removed. Phones using it fall back to Local only until they choose another service."))}>${text("homeFirebase.remove", "Remove")}</rubise-button>` : ""}
        </div>
        ${home ? html`
          <div class="info-row"><span class="info-key">${text("homeFirebase.project", "Project")}</span><span class="info-value">${home.project_id}</span></div>
          <div class="info-row"><span class="info-key">${text("homeFirebase.sender", "Sends as")}</span><span class="info-value">${home.client_email}</span></div>
        ` : html`
          <div class="push-setup">
            <div class="push-files">
              ${this._renderPushServicesFile("key", "mdi:key-variant", text("homeFirebase.keyFile", "Service-account key (JSON)"))}
              ${this._renderPushServicesFile("client", "mdi:code-json", text("homeFirebase.clientFile", "google-services.json"))}
            </div>
            <div class="field-desc">${text("homeFirebase.keyWarning", "The service-account key can send notifications as your project. Home Assistant keeps it private and never shows it again or includes it in backups.")}</div>
            <div class="push-setup-actions">
              <rubise-button raised ?disabled=${this._pushServicesBusy || !filesChosen} @click=${() => this._savePushServicesFirebase()}>${text("homeFirebase.save", "Use this project")}</rubise-button>
              ${filesChosen ? "" : html`<span class="field-desc">${text("errors.filesRequired", "Choose both files.")}</span>`}
            </div>
          </div>
        `}
        <div class="field-row">
          <div>
            <div class="field-label">${text("unifiedpush.title", "Allow UnifiedPush")}</div>
            <div class="field-desc">${text("unifiedpush.description", "Phones can use a UnifiedPush distributor such as ntfy, so no Google service carries alerts. Its address must use https.")}</div>
          </div>
          <ha-switch
            aria-label=${text("unifiedpush.title", "Allow UnifiedPush")}
            .checked=${status?.unifiedpush_allowed !== false}
            .disabled=${!status || Boolean(this._pushServicesBusy)}
            @change=${(event) => this._setUnifiedPushAllowed(event.target, text("updated", "Updated."))}
          ></ha-switch>
        </div>
        ${phones.length ? html`
          <div class="field-label push-phones-title">${text("phones.title", "Phones")}</div>
          ${phones.map((phone) => html`
            <div class="info-row">
              <span class="info-key push-phone"><ha-icon icon="mdi:cellphone"></ha-icon>${phone.name || phone.device_id}</span>
              <span class="info-value push-phone-service">${serviceName(phone.push_service)}${phone.available ? "" : html`<span class="backup-badge warning">${text("phones.unavailable", "not available in this home")}</span>`}</span>
            </div>
          `)}
        ` : ""}
      </ha-card>
    `;
  }

  _renderFingerprintVaultRecovery() {
    const mode = this._fingerprintVaultMode;
    const preview = this._fingerprintVaultPreview;
    const text = (key, fallback, params = {}) => this._backupText(`fingerprintVault.${key}`, fallback, params);
    return html`
      <div class="backup-panel backup-danger">
        <div class="backup-row-title">${text("title", "Fingerprint vault recovery")}</div>
        <div class="backup-row-meta">${text("description", "Recover reusable Grow module authorization material separately from ordinary portable backups.")}</div>
        <div class="backup-message">${text("warning", "This material can authorize protected fingerprint modules. Store exported packages offline and never include them in diagnostics or ordinary backups.")}</div>
        <div class="button-row" style="padding:0;border-top:none">
          <rubise-button outlined @click=${() => this._openFingerprintVaultRecovery("raw")}>${text("actions.raw", "Restore raw vault and key")}</rubise-button>
          <rubise-button outlined @click=${() => this._openFingerprintVaultRecovery("package")}>${text("actions.package", "Import encrypted package")}</rubise-button>
          <rubise-button outlined @click=${() => this._openFingerprintVaultRecovery("export")}>${text("actions.export", "Export encrypted package")}</rubise-button>
        </div>
        ${mode ? html`
          <div class="backup-grid" style="margin-top:12px">
            ${mode === "raw" ? html`
              <div class="backup-field"><label>${text("raw.key", "Raw fingerprint vault key file")}</label><input id="fingerprint-vault-key-file" type="file" accept="application/json,.json" /></div>
              <div class="backup-field"><label>${text("raw.vault", "Raw fingerprint vault file")}</label><input id="fingerprint-vault-data-file" type="file" accept="application/json,.json" /></div>
            ` : ""}
            ${mode === "package" ? html`
              <div class="backup-field"><label>${text("package.file", "Encrypted recovery package")}</label><input id="fingerprint-vault-package-file" type="file" accept="application/json,.json" /></div>
              <div class="backup-field"><label>${text("package.passphrase", "Recovery package passphrase")}</label><input type="password" autocomplete="new-password" .value=${this._fingerprintVaultPassphrase || ""} @input=${event => { this._fingerprintVaultPassphrase = event.target.value; }} /></div>
            ` : ""}
            ${mode === "export" ? html`
              <div class="backup-field"><label>${text("package.newPassphrase", "New recovery package passphrase")}</label><input type="password" minlength="12" autocomplete="new-password" .value=${this._fingerprintVaultPassphrase || ""} @input=${event => { this._fingerprintVaultPassphrase = event.target.value; }} /></div>
            ` : ""}
          </div>
          ${preview ? html`<div class="backup-message success" role="status" aria-live="polite">
            ${text("preview", "Matched {{matched}}, conflicts {{conflicts}}, ignored {{ignored}}.", {
              matched: preview.matched_entries || 0,
              conflicts: preview.preserved_conflicts || 0,
              ignored: preview.ignored_entries || 0,
            })}
          </div>` : ""}
          ${this._fingerprintVaultError ? html`<div class="backup-message error" role="alert">${this._fingerprintVaultError}</div>` : ""}
          ${this._fingerprintVaultResult ? html`<div class="backup-message success" role="status">${this._fingerprintVaultResult.exported
            ? text("exported", "Encrypted fingerprint recovery package downloaded.")
            : text("restored", "Missing matching vault entries restored. Every affected reader now requires fresh live verification.")}</div>` : ""}
          ${(preview || mode === "export") ? html`<label class="backup-check"><input type="checkbox" .checked=${this._fingerprintVaultAcknowledged} @change=${event => { this._fingerprintVaultAcknowledged = event.target.checked; }}><span>${text("acknowledgement", "I understand this operation handles reusable module authorization material.")}</span></label>` : ""}
          <div class="button-row" style="padding:0;border-top:none">
            ${mode === "raw" && !preview ? html`<rubise-button raised ?disabled=${this._fingerprintVaultBusy} @click=${this._previewFingerprintVaultRaw}>${text("actions.preview", "Preview recovery")}</rubise-button>` : ""}
            ${mode === "package" && !preview ? html`<rubise-button raised ?disabled=${this._fingerprintVaultBusy || !this._fingerprintVaultPassphrase} @click=${this._previewFingerprintVaultPackage}>${text("actions.preview", "Preview recovery")}</rubise-button>` : ""}
            ${preview ? html`<rubise-button raised ?disabled=${this._fingerprintVaultBusy || !this._fingerprintVaultAcknowledged} @click=${this._applyFingerprintVaultRecovery}>${text("actions.apply", "Restore matching entries")}</rubise-button>` : ""}
            ${mode === "export" ? html`<rubise-button raised ?disabled=${this._fingerprintVaultBusy || !this._fingerprintVaultAcknowledged || (this._fingerprintVaultPassphrase || "").length < 12} @click=${this._exportFingerprintVaultPackage}>${text("actions.download", "Download encrypted package")}</rubise-button>` : ""}
            <rubise-button ?disabled=${this._fingerprintVaultBusy} @click=${this._closeFingerprintVaultRecovery}>${this._backupText("common.cancel", "Cancel")}</rubise-button>
          </div>
        ` : ""}
      </div>
    `;
  }

  _renderBackupRestore() {
    this._queueBackupStatus();
    const safe = this._backupStatus?.safe_state;
    return html`
      <ha-card id="backup-restore" class="backup-card">
        <div class="section-title">${this._backupText("backup.title", "Backup / Restore")}</div>
        <div class="backup-intro">
          <div><div class="field-label">${this._backupText("backup.heading", "System backup and recovery")}</div><div class="field-desc">${this._backupText("backup.description", "Create portable configuration archives, compare restores, and recover this installation safely.")}</div></div>
          <div class="button-row" style="padding:0;border-top:none"><rubise-button outlined @click=${() => this._openBackupMode("export")}><ha-icon icon="mdi:download" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${this._backupText("backup.actions.createBackup", "Create backup")}</rubise-button><rubise-button outlined @click=${() => this._openBackupMode("import")}><ha-icon icon="mdi:upload" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${this._backupText("backup.actions.importBackup", "Import backup")}</rubise-button></div>
        </div>
        <div class="info-row"><span class="info-key">${this._backupText("backup.safety.title", "Restore readiness")}</span><span class="info-value">${safe ? (safe.safe ? this._backupText("backup.safety.ready", "Ready: alarm and security workflows are idle.") : this._backupText("backup.safety.blocked", `Blocked: ${safe.blockers.join(", ")}.`, { blockers: safe.blockers.join(", ") })) : this._backupText("common.loading", "Loading...")}</span></div>
        ${this._backupError ? html`<div class="backup-message error" id="backup-status" role="alert">${this._backupError}</div>` : ""}
        ${this._backupResult ? html`<div class="backup-message ${this._backupResult.type || ""}" id=${this._backupError ? "backup-result" : "backup-status"} role="status">${this._backupResult.message}</div>` : ""}
        ${this._backupMode === "export" ? this._renderBackupExportPanel() : ""}
        ${this._backupMode === "import" ? this._renderBackupImportPanel() : ""}
        ${this._renderRecoverySnapshots()}
        ${this._renderFingerprintVaultRecovery()}
      </ha-card>
    `;
  }

  _auditFiltersValue() {
    return this._auditFilters && typeof this._auditFilters === "object" ? this._auditFilters : {};
  }

  async _openAuditLog() {
    this._auditOpen = !this._auditOpen;
    if (!this._auditOpen) {
      this._auditRequestId += 1;
      this._auditBusy = false;
      return;
    }
    if (this._auditOpen && !Array.isArray(this._auditEntries)) {
      await this._loadAuditLog();
    }
  }

  _setAuditFilter(key, value) {
    this._auditFilters = {
      ...this._auditFiltersValue(),
      [key]: value,
    };
  }

  async _loadAuditLog() {
    const t = this.t || ((key) => key);
    const requestId = ++this._auditRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._auditBusy = true;
    this._auditError = "";
    this._auditMessage = "";
    try {
      const filters = this._auditFiltersValue();
      const query = new URLSearchParams();
      for (const [key, value] of Object.entries(filters)) {
        if (value !== undefined && value !== null && String(value).trim() !== "") {
          query.set(key, value);
        }
      }
      query.set("limit", filters.limit || "100");
      const result = await this.hass.callApi("GET", `home_alarm/audit_log?${query.toString()}`);
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._auditRequestId || !this._auditOpen) return;
      this._auditEntries = Array.isArray(result.entries) ? result.entries : [];
      this._auditSettings = result.settings || {};
      this._auditMessage = t("auditLog.loaded", { count: this._auditEntries.length });
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection) && requestId === this._auditRequestId && this._auditOpen) {
        this._auditError = error?.message || t("auditLog.errors.loadFailed");
      }
    } finally {
      if (requestId === this._auditRequestId) this._auditBusy = false;
    }
  }

  async _exportAuditLog(format = "json") {
    if (this._auditBusy) return;
    const t = this.t || ((key) => key);
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._auditBusy = true;
    this._auditError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/audit_log/export", {
        format,
        filters: this._auditFiltersValue(),
      });
      if (!this._viewRequestIsCurrent(generation, connection) || !this._auditOpen) return;
      const content = format === "csv"
        ? result.content || ""
        : JSON.stringify(result.entries || [], null, 2);
      const blob = new Blob([content], { type: format === "csv" ? "text/csv" : "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `rubise_home_alarm_audit_log.${format === "csv" ? "csv" : "json"}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
      this._auditMessage = t("auditLog.exported");
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection) && this._auditOpen) {
        this._auditError = error?.message || t("auditLog.errors.exportFailed");
      }
    } finally {
      if (this._viewGeneration === generation) this._auditBusy = false;
    }
  }

  async _saveAuditSettings() {
    if (this._auditBusy) return;
    const t = this.t || ((key) => key);
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    const settings = this._auditSettings || {};
    this._auditBusy = true;
    this._auditError = "";
    this._dispatch("audit_log_settings", {
        enabled: Boolean(settings.enabled),
        retention_days: Number(settings.retention_days ?? 180),
        max_entries: Number(settings.max_entries ?? 2000),
      }, {
        immediate: true,
        onSuccess: (result) => {
          if (!this._viewRequestIsCurrent(generation, connection) || !this._auditOpen) return;
          this._auditSettings = result?.response?.settings || settings;
          this._auditMessage = t("auditLog.settings.saved");
          this._auditBusy = false;
        },
        onError: (error) => {
          if (!this._viewRequestIsCurrent(generation, connection) || !this._auditOpen) return;
          this._auditError = error?.message || t("auditLog.errors.settingsFailed");
          this._auditBusy = false;
        },
        onDiscard: () => { this._auditBusy = false; },
      });
  }

  async _purgeAuditLog() {
    if (this._auditBusy) return;
    const t = this.t || ((key) => key);
    if (!(await rubiseConfirm(this, t("auditLog.confirmPurge"), { danger: true }))) return;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._auditBusy = true;
    this._auditError = "";
    try {
      const result = await this.hass.callApi("POST", "home_alarm/audit_log/purge", {
        older_than_days: Number(this._auditSettings?.retention_days ?? 180) || null,
      });
      if (!this._viewRequestIsCurrent(generation, connection) || !this._auditOpen) return;
      this._assertSuccessfulApiResult(result, "Audit log purge failed.");
      this._auditMessage = t("auditLog.purged", { count: result.purged || 0 });
      await this._loadAuditLog();
    } catch (error) {
      if (this._viewRequestIsCurrent(generation, connection) && this._auditOpen) {
        this._auditError = error?.message || t("auditLog.errors.purgeFailed");
      }
    } finally {
      if (this._viewGeneration === generation) this._auditBusy = false;
    }
  }

  _auditCategoryLabel(category) {
    const t = this.t || ((key) => key);
    return t(`auditLog.categories.${backupKey(category)}`);
  }

  _renderAuditEntry(entry) {
    const t = this.t || ((key) => key);
    const actor = entry.actor || {};
    const target = entry.target || {};
    const selected = this._auditSelectedEntry === entry.id;
    const changes = Array.isArray(entry.changes) ? entry.changes : [];
    const actorName = actor.alarm_user_name || actor.ha_user_name || t("auditLog.actor.system");
    return html`
      <div class="audit-entry">
        <div class="audit-entry-head">
          <div>
            <div class="audit-summary">${entry.summary || t("auditLog.summary.updated")}</div>
            <div class="audit-meta">
              ${this._formatTimestamp(entry.created_at)} · ${actorName} · ${this._auditCategoryLabel(entry.category)}
              ${target.name || target.id ? html` · ${target.name || target.id}` : ""}
            </div>
          </div>
          <rubise-button dense @click=${() => { this._auditSelectedEntry = selected ? "" : entry.id; }}>
            ${selected ? t("auditLog.actions.hideDetails") : t("auditLog.actions.viewDetails")}
          </rubise-button>
        </div>
        ${selected ? html`
          <div class="audit-details">
            <div class="audit-meta">
              ${t("auditLog.details.action")}: ${entry.action || "updated"} ·
              ${t("auditLog.details.method")}: ${actor.method || "ui"}
            </div>
            ${changes.length ? changes.map(change => html`
              <div class="audit-change">
                <div>
                  <strong>${change.label || change.path}</strong>
                  <div class="audit-meta">${change.path || ""}</div>
                </div>
                <div class="audit-change-value">
                  ${change.sensitive
                    ? t("auditLog.sensitive.changed")
                    : html`${change.before_display ?? ""} &rarr; ${change.after_display ?? ""}`}
                </div>
              </div>
            `) : html`<div class="audit-meta">${t("auditLog.details.noFieldChanges")}</div>`}
          </div>
        ` : ""}
      </div>
    `;
  }

  _renderAuditLog() {
    const t = this.t || ((key) => key);
    const filters = this._auditFiltersValue();
    const settings = this._auditSettings || { enabled: true, retention_days: 180, max_entries: 2000 };
    return html`
      <ha-card>
        <div class="section-title">${t("auditLog.title")}</div>
        <div class="backup-intro">
          <div>
            <div class="field-label">${t("auditLog.heading")}</div>
            <div class="field-desc">${t("auditLog.description")}</div>
          </div>
          <div class="button-row" style="padding:0;border-top:none">
            <rubise-button outlined @click=${this._openAuditLog}>
              <ha-icon icon="mdi:clipboard-text-clock-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
              ${this._auditOpen ? t("auditLog.close") : t("auditLog.open")}
            </rubise-button>
          </div>
        </div>
        ${this._auditOpen ? html`
          <div class="audit-panel">
            <div class="audit-toolbar">
              <div class="audit-field">
                <label>${t("auditLog.filters.category")}</label>
                <select class="ha-select" @change=${(e) => this._setAuditFilter("category", e.target.value)}>
                  <option value="" ?selected=${!filters.category}>${t("common.all")}</option>
                  ${AUDIT_CATEGORIES.map(category => html`
                    <option value=${category} ?selected=${filters.category === category}>${this._auditCategoryLabel(category)}</option>
                  `)}
                </select>
              </div>
              <div class="audit-field">
                <label>${t("auditLog.filters.actor")}</label>
                <input .value=${filters.actor || ""} @input=${(e) => this._setAuditFilter("actor", e.target.value)} />
              </div>
              <div class="audit-field">
                <label>${t("auditLog.filters.search")}</label>
                <input .value=${filters.search || ""} @input=${(e) => this._setAuditFilter("search", e.target.value)} />
              </div>
            </div>
            <div class="button-row" style="padding:12px 0 0;border-top:none">
              <rubise-button outlined ?disabled=${this._auditBusy} @click=${this._loadAuditLog}>${t("auditLog.actions.refresh")}</rubise-button>
              <rubise-button outlined ?disabled=${this._auditBusy} @click=${() => this._exportAuditLog("json")}>${t("auditLog.actions.exportJson")}</rubise-button>
              <rubise-button outlined ?disabled=${this._auditBusy} @click=${() => this._exportAuditLog("csv")}>${t("auditLog.actions.exportCsv")}</rubise-button>
            </div>
            ${this._auditError ? html`<div class="backup-message error">${this._auditError}</div>` : ""}
            ${this._auditMessage ? html`<div class="backup-message">${this._auditMessage}</div>` : ""}
            <details style="margin-top:12px">
              <summary class="backup-row-title">${t("auditLog.settings.title")}</summary>
              <div class="audit-settings-grid" style="margin-top:12px">
                <label class="backup-check">
                  <input
                    type="checkbox"
                    .checked=${Boolean(settings.enabled)}
                    @change=${(e) => { this._auditSettings = { ...settings, enabled: e.target.checked }; }}
                  />
                  <span>${t("auditLog.settings.enabled")}</span>
                </label>
                <div class="audit-field">
                  <label>${t("auditLog.settings.retentionDays")}</label>
                  <select class="ha-select" @change=${(e) => { this._auditSettings = { ...settings, retention_days: Number(e.target.value) }; }}>
                    ${AUDIT_RETENTION_OPTIONS.map(value => html`
                      <option value=${value} ?selected=${Number(settings.retention_days ?? 180) === value}>
                        ${value === 0 ? t("auditLog.retention.forever") : t("auditLog.retention.days", { days: value })}
                      </option>
                    `)}
                  </select>
                </div>
                <div class="audit-field">
                  <label>${t("auditLog.settings.maxEntries")}</label>
                  <select class="ha-select" @change=${(e) => { this._auditSettings = { ...settings, max_entries: Number(e.target.value) }; }}>
                    ${AUDIT_MAX_ENTRY_OPTIONS.map(value => html`
                      <option value=${value} ?selected=${Number(settings.max_entries ?? 2000) === value}>${value}</option>
                    `)}
                  </select>
                </div>
              </div>
              <div class="button-row" style="padding:12px 0 0;border-top:none">
                <rubise-button raised ?disabled=${this._auditBusy} @click=${this._saveAuditSettings}>${t("common.save")}</rubise-button>
                <rubise-button outlined ?disabled=${this._auditBusy} @click=${this._purgeAuditLog}>${t("auditLog.actions.purge")}</rubise-button>
              </div>
            </details>
            <div class="audit-list">
              ${Array.isArray(this._auditEntries) && this._auditEntries.length
                ? this._auditEntries.map(entry => this._renderAuditEntry(entry))
                : html`<div class="backup-message">${t("auditLog.empty")}</div>`}
            </div>
          </div>
        ` : ""}
      </ha-card>
    `;
  }

  _openSetupWizard() {
    this.dispatchEvent(new CustomEvent("open-setup-wizard", {
      bubbles: true,
      composed: true,
    }));
  }

  _renderSafetyDisclaimer(t) {
    const notice = this.config?.safety_disclaimer;
    if (!notice || typeof notice !== "object") return "";
    const url = typeof notice.url === "string" && notice.url.startsWith("https://") ? notice.url : "";
    const label = notice.accepted
      ? t("system.disclaimerAccepted", {
        date: this._formatTimestamp(notice.accepted_at),
        version: String(notice.accepted_version || ""),
      })
      : t("system.disclaimerNotAccepted");
    return html`
      <div class="info-row">
        <span class="info-key">${t("system.safetyDisclaimer")}</span>
        <span class="info-value">${url
          ? html`<a href=${url} target="_blank" rel="noopener noreferrer">${label}</a>`
          : label}</span>
      </div>
    `;
  }

  _formatTimestamp(value) {
    if (!value) return (this.t || ((key) => key))("system.guidedSetup.never");
    return formatDateTime(value, {
      language: this.language,
      clockFormat: this.clockFormat || this.config?.ui?.clock_format || "auto",
      fallback: String(value),
    });
  }

  _renderGuidedSetup() {
    const t = this.t || ((key) => key);
    const setup = this.config?.setup_wizard || {};
    return html`
      <ha-card>
        <div class="section-title">${t("system.guidedSetup.title")}</div>
        <div class="guided-setup-card">
          <div class="guided-setup-icon">
            <ha-icon icon="mdi:clipboard-check-outline"></ha-icon>
          </div>
          <div class="guided-setup-copy">
            <div class="guided-setup-title">${t("system.guidedSetup.heading")}</div>
            <div class="guided-setup-meta">${t("system.guidedSetup.description")}</div>
            <div class="guided-setup-meta">
              ${t("system.guidedSetup.lastCompleted", {
                time: setup.completed_at ? this._formatTimestamp(setup.completed_at) : t("system.guidedSetup.never"),
              })}
            </div>
          </div>
          <rubise-button raised @click=${this._openSetupWizard}>
            ${t("system.guidedSetup.run")}
          </rubise-button>
        </div>
      </ha-card>
    `;
  }


  _toggleHistoryPanel(e) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail: {
        section: "ui_panels",
        data:    { history_panel_enabled: e.target.checked },
      },
    }));
  }

  _updatePanelLanguage(e) {
    this._dispatch("ui", { language: e.target.value });
  }

  _updateClockFormat(e) {
    this._dispatch("ui", { clock_format: e.target.value });
  }

  _restorePhoneDepartureReliabilityWarning() {
    this._dispatch("ui", {
      ui_warnings: {
        ...(this.config?.ui?.ui_warnings || {}),
        phone_departure_reliability_warning_dismissed: false,
      },
    });
  }

  _updateHistoryTheme(e) {
    this._dispatch("ui", { history: { theme: normalizeHistoryTheme(e.target.value) } });
  }

  _updateHistoryUiElements(e) {
    this._dispatch("ui", {
      history: { theme_ui_elements: normalizeHistoryUiElements(e.target.value) },
    });
  }

  _activityCoalescing() {
    const defaults = {
      enabled: true,
      view_mode: "grouped",
      defaults: { gap_seconds: 5, max_session_seconds: 10 },
      types: {
        pir: { enabled: true, mode: "default", gap_seconds: 5, max_session_seconds: 10, effective_gap_seconds: 5, effective_max_session_seconds: 10 },
        motion: { enabled: true, mode: "default", gap_seconds: 5, max_session_seconds: 10, effective_gap_seconds: 5, effective_max_session_seconds: 10 },
        door: { enabled: false, mode: "disabled", gap_seconds: 5, max_session_seconds: 10, effective_gap_seconds: 5, effective_max_session_seconds: 10 },
        contact: { enabled: false, mode: "disabled", gap_seconds: 5, max_session_seconds: 10, effective_gap_seconds: 5, effective_max_session_seconds: 10 },
        window: { enabled: false, mode: "disabled", gap_seconds: 5, max_session_seconds: 10, effective_gap_seconds: 5, effective_max_session_seconds: 10 },
        generic: { enabled: false, mode: "disabled", gap_seconds: 5, max_session_seconds: 10, effective_gap_seconds: 5, effective_max_session_seconds: 10 },
      },
      sensor_overrides: {},
    };
    const current = this.config?.activity_coalescing || {};
    const defaultTiming = { ...defaults.defaults, ...(current.defaults || {}) };
    const types = {};
    ACTIVITY_COALESCING_TYPES.forEach((type) => {
      const fallback = defaults.types[type];
      const source = current.types?.[type] || {};
      const explicitMode = ["default", "custom", "disabled"].includes(source.mode) ? source.mode : "";
      const legacyEnabled = source.enabled !== undefined ? Boolean(source.enabled) : fallback.enabled;
      const customTiming = (
        Number(source.gap_seconds ?? fallback.gap_seconds) !== Number(defaultTiming.gap_seconds)
        || Number(source.max_session_seconds ?? fallback.max_session_seconds) !== Number(defaultTiming.max_session_seconds)
      );
      const mode = explicitMode || (legacyEnabled ? (customTiming ? "custom" : "default") : "disabled");
      const gap = Number(source.gap_seconds ?? fallback.gap_seconds ?? defaultTiming.gap_seconds) || defaultTiming.gap_seconds;
      const maxSession = Number(source.max_session_seconds ?? fallback.max_session_seconds ?? defaultTiming.max_session_seconds) || defaultTiming.max_session_seconds;
      types[type] = {
        ...fallback,
        ...source,
        mode,
        enabled: mode !== "disabled",
        gap_seconds: gap,
        max_session_seconds: maxSession,
        effective_gap_seconds: Number(source.effective_gap_seconds ?? (mode === "custom" ? gap : defaultTiming.gap_seconds)) || defaultTiming.gap_seconds,
        effective_max_session_seconds: Number(source.effective_max_session_seconds ?? (mode === "custom" ? maxSession : defaultTiming.max_session_seconds)) || defaultTiming.max_session_seconds,
      };
    });
    return {
      ...defaults,
      ...current,
      defaults: defaultTiming,
      types,
      sensor_overrides: current.sensor_overrides || {},
    };
  }

  _updateActivityCoalescing(patch) {
    const current = this._activityCoalescing();
    this._dispatch("activity_coalescing", { ...current, ...patch });
  }

  _updateActivityCoalescingDefaults(patch) {
    const current = this._activityCoalescing();
    this._dispatch("activity_coalescing", {
      ...current,
      defaults: { ...(current.defaults || {}), ...patch },
    });
  }

  _updateActivityCoalescingType(type, patch) {
    const current = this._activityCoalescing();
    const existing = current.types?.[type] || {};
    this._dispatch("activity_coalescing", {
      ...current,
      types: {
        ...(current.types || {}),
        [type]: { ...existing, ...patch },
      },
    });
  }

  _activityTypeMode(settings) {
    const mode = String(settings?.mode || "").trim().toLowerCase();
    if (["default", "custom", "disabled"].includes(mode)) return mode;
    return settings?.enabled === false ? "disabled" : "default";
  }

  _activityTypeStatus(settings) {
    const t = this.t || ((key) => key);
    const mode = this._activityTypeMode(settings);
    if (mode === "disabled") return t("activityCoalescing.status.disabled");
    if (mode === "custom") return t("activityCoalescing.status.custom");
    return t("activityCoalescing.status.default");
  }

  _activityTimingValue(value, fallback) {
    const number = Number(value);
    return Number.isFinite(number) && number > 0 ? number : fallback;
  }

  _renderActivityNumberField({ labelKey, helpKey, value, min, max, onChange }) {
    const t = this.t || ((key) => key);
    return html`
      <label class="activity-coalescing-number">
        <span class="activity-coalescing-number__label">${t(labelKey)}</span>
        <input
          type="number"
          min=${String(min)}
          max=${String(max)}
          step="1"
          .value=${String(value)}
          @change=${(event) => onChange(Number(event.target.value || value))}
        />
        <span class="activity-coalescing-number__help">${t(helpKey)}</span>
      </label>
    `;
  }

  _renderActivityTypeEditor(type, settings, defaults) {
    const t = this.t || ((key) => key);
    const mode = this._activityTypeMode(settings);
    return html`
      <div class="activity-edit-panel">
        <div class="activity-edit-grid">
          <label class="activity-coalescing-number">
            <span class="activity-coalescing-number__label">${t("activityCoalescing.override.policy")}</span>
            <select
              class="ha-select"
              .value=${mode}
              @change=${(event) => {
                const nextMode = event.target.value;
                this._updateActivityCoalescingType(type, {
                  mode: nextMode,
                  enabled: nextMode !== "disabled",
                });
              }}
            >
              <option value="default">${t("activityCoalescing.override.modes.default")}</option>
              <option value="custom">${t("activityCoalescing.override.modes.custom")}</option>
              <option value="disabled">${t("activityCoalescing.override.modes.disabled")}</option>
            </select>
          </label>
          ${mode === "custom" ? html`
            ${this._renderActivityNumberField({
              labelKey: "activityCoalescing.fields.gapSeconds",
              helpKey: "activityCoalescing.fields.gapSecondsHelp",
              value: this._activityTimingValue(settings.gap_seconds, defaults.gap_seconds),
              min: 1,
              max: 300,
              onChange: (value) => this._updateActivityCoalescingType(type, {
                gap_seconds: value,
                max_session_seconds: Math.max(this._activityTimingValue(settings.max_session_seconds, defaults.max_session_seconds), value),
              }),
            })}
            ${this._renderActivityNumberField({
              labelKey: "activityCoalescing.fields.maxSessionSeconds",
              helpKey: "activityCoalescing.fields.maxSessionSecondsHelp",
              value: this._activityTimingValue(settings.max_session_seconds, defaults.max_session_seconds),
              min: 1,
              max: 3600,
              onChange: (value) => this._updateActivityCoalescingType(type, {
                max_session_seconds: value,
                gap_seconds: Math.min(this._activityTimingValue(settings.gap_seconds, defaults.gap_seconds), value),
              }),
            })}
          ` : html`
            <div class="activity-edit-note">
              ${mode === "disabled"
                ? t("activityCoalescing.override.disabledDescription")
                : t("activityCoalescing.override.defaultDescription", {
                    gap: defaults.gap_seconds,
                    max: defaults.max_session_seconds,
                  })}
            </div>
          `}
        </div>
        <div class="activity-edit-actions">
          <rubise-button
            dense
            @click=${() => this._updateActivityCoalescingType(type, {
              mode: "default",
              enabled: true,
              gap_seconds: defaults.gap_seconds,
              max_session_seconds: defaults.max_session_seconds,
            })}
          >
            ${t("activityCoalescing.override.reset")}
          </rubise-button>
          <rubise-button dense raised @click=${() => { this._activityCoalescingEditType = ""; }}>
            ${t("activityCoalescing.override.done")}
          </rubise-button>
        </div>
      </div>
    `;
  }

  _renderActivityCoalescing() {
    const t = this.t || ((key) => key);
    const config = this._activityCoalescing();
    const defaults = config.defaults || { gap_seconds: 5, max_session_seconds: 10 };
    return html`
      <ha-card>
        <div class="section-title">${t("activityCoalescing.system.title")}</div>
        <div class="section-desc">${t("activityCoalescing.system.description")}</div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("activityCoalescing.system.enabled.label")}</div>
            <div class="field-desc">${t("activityCoalescing.system.enabled.description")}</div>
          </div>
          <ha-switch
            .checked=${config.enabled !== false}
            @change=${(event) => this._updateActivityCoalescing({ enabled: event.target.checked })}
          ></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("activityCoalescing.system.viewMode.label")}</div>
            <div class="field-desc">${t("activityCoalescing.system.viewMode.description")}</div>
          </div>
          <select class="ha-select" @change=${(event) => this._updateActivityCoalescing({ view_mode: event.target.value })}>
            <option value="grouped" ?selected=${(config.view_mode || "grouped") === "grouped"}>
              ${t("activityCoalescing.viewModes.grouped")}
            </option>
            <option value="raw" ?selected=${config.view_mode === "raw"}>
              ${t("activityCoalescing.viewModes.raw")}
            </option>
          </select>
        </div>

        <div class="activity-policy-card">
          <div>
            <div class="field-label">${t("activityCoalescing.defaults.title")}</div>
            <div class="activity-policy-note">${t("activityCoalescing.defaults.description")}</div>
          </div>
          <div class="activity-policy-grid">
            ${this._renderActivityNumberField({
              labelKey: "activityCoalescing.fields.gapSeconds",
              helpKey: "activityCoalescing.fields.gapSecondsHelp",
              value: defaults.gap_seconds,
              min: 1,
              max: 300,
              onChange: (value) => this._updateActivityCoalescingDefaults({
                gap_seconds: value,
                max_session_seconds: Math.max(this._activityTimingValue(defaults.max_session_seconds, 10), value),
              }),
            })}
            ${this._renderActivityNumberField({
              labelKey: "activityCoalescing.fields.maxSessionSeconds",
              helpKey: "activityCoalescing.fields.maxSessionSecondsHelp",
              value: defaults.max_session_seconds,
              min: 1,
              max: 3600,
              onChange: (value) => this._updateActivityCoalescingDefaults({
                max_session_seconds: value,
                gap_seconds: Math.min(this._activityTimingValue(defaults.gap_seconds, 5), value),
              }),
            })}
          </div>
        </div>

        <div class="activity-overrides">
          <div class="activity-overrides__title">${t("activityCoalescing.overrides.title")}</div>
          <div class="activity-overrides__desc">${t("activityCoalescing.overrides.description")}</div>
          ${ACTIVITY_COALESCING_TYPES.map((type) => {
            const settings = config.types?.[type] || {};
            const mode = this._activityTypeMode(settings);
            const isEditing = this._activityCoalescingEditType === type;
            return html`
              <div class="activity-override-row">
                <div class="activity-override-row__main">
                  <div>
                    <div class="field-label">${t(`activityCoalescing.types.${type}`)}</div>
                    <div class="field-desc">${t(`activityCoalescing.typeHelp.${type}`)}</div>
                  </div>
                  <div class="activity-override-row__meta">
                    <span class="activity-status-pill ${mode !== "disabled" ? "enabled" : ""}">
                      ${mode === "disabled" ? t("activityCoalescing.status.disabled") : t("activityCoalescing.status.enabled")}
                    </span>
                    <span class="activity-status-pill ${mode === "custom" ? "custom" : ""}">
                      ${this._activityTypeStatus(settings)}
                    </span>
                    ${mode !== "disabled" ? html`
                      <span class="activity-policy-note">
                        ${t("activityCoalescing.overrides.effectiveTiming", {
                          gap: settings.effective_gap_seconds ?? defaults.gap_seconds,
                          max: settings.effective_max_session_seconds ?? defaults.max_session_seconds,
                        })}
                      </span>
                    ` : ""}
                  </div>
                </div>
                <rubise-button dense @click=${() => { this._activityCoalescingEditType = isEditing ? "" : type; }}>
                  ${isEditing ? t("activityCoalescing.override.close") : t("activityCoalescing.override.edit")}
                </rubise-button>
                ${isEditing ? this._renderActivityTypeEditor(type, settings, defaults) : ""}
              </div>
            `;
          })}
        </div>
      </ha-card>
    `;
  }

  _updateHiddenTab(tabId, visible) {
    const tab = PANEL_TABS.find(item => item.id === tabId);
    if (!tab || tab.protected) return;
    if (tabId === "history") {
      this._dispatch("ui", { history_tab_enabled: visible });
      return;
    }
    const hiddenTabs = this._getHiddenTabs();
    if (visible) hiddenTabs.delete(tabId);
    else hiddenTabs.add(tabId);
    this._dispatch("ui", { hidden_tabs: PANEL_TABS
      .filter(item => hiddenTabs.has(item.id) && !item.protected)
      .map(item => item.id)
    });
  }

  _getHiddenTabs() {
    const hiddenTabs = this.config?.ui?.hidden_tabs;
    if (!Array.isArray(hiddenTabs)) return new Set();
    return new Set(
      hiddenTabs
        .map(id => String(id || "").trim())
        .filter(Boolean)
    );
  }

  _rfBridgeConfig() {
    return this.config?.rf_bridge ?? {
      enabled: false,
      emit_compat_events: false,
      create_binary_sensors: false,
      settings: {},
    };
  }

  _mqttConfig() {
    return this.config?.mqtt ?? {};
  }

  _mqttStatus() {
    return this.config?.mqtt_status ?? {
      enabled: Boolean(this._mqttConfig().enabled),
      available: false,
      subscriptions: 0,
      last_error: "mqtt_manager_unavailable",
    };
  }

  _openMqttManager() {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab: "mqtt_manager" },
    }));
  }

  _openDevices() {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab: "devices" },
    }));
  }

  _openAlarmCard() {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab: "alarm_card" },
    }));
  }

  async _refreshDeviceCapabilities() {
    if (!this.hass) return;
    try {
      await this.hass.callApi("POST", "home_alarm/device_capabilities/refresh", {});
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (_) {
      // Devices tab shows detailed registry errors; keep this shortcut quiet.
    }
  }

  _renderDeviceCapabilities() {
    const t = this.t || ((key) => key);
    const summary = this.config?.device_capability_registry?.summary || {};
    return html`
      <ha-card>
        <div class="section-title">${t("deviceCapabilities.title")}</div>
        <div class="guided-setup-card">
          <div class="guided-setup-icon"><ha-icon icon="mdi:gesture-tap-button"></ha-icon></div>
          <div class="guided-setup-copy">
            <div class="guided-setup-title">${t("deviceCapabilities.system.heading")}</div>
            <div class="guided-setup-meta">
              ${t("deviceCapabilities.system.summary", {
                registered: summary.registered_targets || 0,
                available: summary.available_entities || 0,
                untested: summary.untested_targets || 0,
                unavailable: summary.unavailable_registered_targets || 0,
              })}
            </div>
          </div>
          <div class="button-row" style="padding:0;border-top:0">
            <rubise-button outlined @click=${this._openDevices}>${t("deviceCapabilities.open")}</rubise-button>
            <rubise-button outlined @click=${this._refreshDeviceCapabilities}>${t("deviceCapabilities.refresh")}</rubise-button>
          </div>
        </div>
      </ha-card>
    `;
  }

  _compatibilityConfig() {
    return this.config?.compatibility?.external_platforms ?? {
      alarm_entity_id: "alarm_control_panel.home_alarm",
      pin_policy: "arm_without_pin",
      code_arm_required: false,
      code_format: "number",
      supported_modes: [],
    };
  }

  _updateExternalPlatformPinPolicy(e) {
    this._dispatch("compatibility", {
      external_platforms: {
        pin_policy: e.target.value,
      },
    });
  }

  _updateRfBridge(patch) {
    this._dispatch("rf_bridge_settings", {
      ...patch,
      ...(patch.settings ? { settings: { ...patch.settings } } : {}),
    });
  }

  _renderRFBridgeSettings() {
    const t = this.t || ((key) => key);
    const rf = this._rfBridgeConfig();
    const settings = rf.settings ?? {};
    const mqtt = this._mqttConfig();
    const mqttBinaryDiscoveryEnabled = Boolean(
      mqtt.enabled && mqtt.discovery?.enabled && mqtt.discovery?.publish_binary_sensors
    );

    return html`
      <ha-card>
        <div class="section-title">${t("system.integratedRfBridge")}</div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.integratedRfBridgeEnabled")}</div>
            <div class="field-desc">${t("system.integratedRfBridgeEnabledHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(rf.enabled)}
            @change=${e => this._updateRfBridge({ enabled: e.target.checked })}
          ></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.emitCompatRfBridgeEvents")}</div>
            <div class="field-desc">${t("system.emitCompatRfBridgeEventsHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(rf.emit_compat_events)}
            @change=${e => this._updateRfBridge({ emit_compat_events: e.target.checked })}
          ></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("rfBridge.settings.exposeBinarySensors.label")}</div>
            <div class="field-desc">${t("rfBridge.settings.exposeBinarySensors.description")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(rf.create_binary_sensors)}
            @change=${e => this._updateRfBridge({ create_binary_sensors: e.target.checked })}
          ></ha-switch>
        </div>
        ${mqttBinaryDiscoveryEnabled ? html`
          <div class="warning-row">${t("rfBridge.settings.exposeBinarySensors.warningDuplicateAvoidance")}</div>
        ` : ""}

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.pairingWindowSeconds")}</div>
            <div class="field-desc">${t("system.pairingWindowSecondsHelp")}</div>
          </div>
          <rubise-textfield
            class="field-input"
            type="number"
            min="10"
            max="180"
            .value=${String(settings.pairing_window_seconds ?? 30)}
            @change=${e => this._updateRfBridge({ settings: { pairing_window_seconds: Number(e.target.value || 30) } })}
          ></rubise-textfield>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.pairingSafetyEnabled")}</div>
            <div class="field-desc">${t("system.pairingSafetyEnabledHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(settings.pairing_safety_window_enabled ?? true)}
            @change=${e => this._updateRfBridge({ settings: { pairing_safety_window_enabled: e.target.checked } })}
          ></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.pairingSafetySeconds")}</div>
            <div class="field-desc">${t("system.pairingSafetySecondsHelp")}</div>
          </div>
          <rubise-textfield
            class="field-input"
            type="number"
            min="0"
            step="0.5"
            .value=${String(settings.pairing_safety_window_sec ?? 4)}
            @change=${e => this._updateRfBridge({ settings: { pairing_safety_window_sec: Number(e.target.value || 0) } })}
          ></rubise-textfield>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.maxStoredBursts")}</div>
            <div class="field-desc">${t("system.maxStoredBurstsHelp")}</div>
          </div>
          <rubise-textfield
            class="field-input"
            type="number"
            min="10"
            max="200"
            .value=${String(Math.min(200, settings.max_stored_bursts ?? 200))}
            @change=${e => this._updateRfBridge({ settings: { max_stored_bursts: Number(e.target.value || 200) } })}
          ></rubise-textfield>
        </div>

        <div class="info-row">
          <span class="info-key">${t("system.integratedRuntime")}</span>
          <span class="info-value">${rf.integrated_runtime_active ? t("common.active") : t("common.inactive")}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("system.pairedRfSensors")}</span>
          <span class="info-value">${rf.paired_sensor_count ?? 0}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("system.storedBursts")}</span>
          <span class="info-value">${rf.stored_burst_count ?? 0}</span>
        </div>
      </ha-card>
    `;
  }

  _renderStats() {
    const t = this.t || ((key) => key);
    const zones   = this.config?.zones ?? {};
    const sensors = this.config?.sensor_manager?.sensors ?? {};
    const sa      = this.config?.notifications?.sensor_alerts ?? {};
    const rules   = sa.rules ?? [];
    const users   = this.config?.users ?? [];

    const zoneCount   = Object.keys(zones).length;
    const sensorCount = Object.keys(sensors).length;
    const ruleCount   = rules.length;
    const userCount   = users.length;

    return html`
      <ha-card>
        <div class="section-title">${t("system.statistics")}</div>
        <div class="stat-grid">
          <div class="stat-cell">
            <div class="stat-value">${sensorCount}</div>
            <div class="stat-label">${t("system.sensors")}</div>
          </div>
          <div class="stat-cell">
            <div class="stat-value">${zoneCount}</div>
            <div class="stat-label">${t("system.zones")}</div>
          </div>
          <div class="stat-cell">
            <div class="stat-value">${ruleCount}</div>
            <div class="stat-label">${t("system.alertRules")}</div>
          </div>
          <div class="stat-cell">
            <div class="stat-value">${userCount}</div>
            <div class="stat-label">${t("system.users")}</div>
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderMQTTShortcut() {
    const t = this.t || ((key) => key);
    const mqtt = this._mqttConfig();
    const status = this._mqttStatus();
    const statusLabel = status.available ? t("mqtt.status.available") : (
      mqtt.enabled ? t("mqtt.status.unavailable") : t("mqtt.status.disabled")
    );

    return html`
      <ha-card>
        <div class="section-title">${t("mqttManager.title")}</div>
        <div class="info-row">
          <span class="info-key">${t("mqttManager.status.bridge")}</span>
          <span class="info-value">${statusLabel}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("mqttManager.status.baseTopic")}</span>
          <span class="info-value">${mqtt.base_topic ?? "home_alarm"}</span>
        </div>
        <div class="button-row">
          <rubise-button outlined @click=${this._openMqttManager}>
            <ha-icon icon="mdi:message-processing-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
            ${t("mqttManager.actions.openMqttManager")}
          </rubise-button>
        </div>
      </ha-card>
    `;
  }

  _renderPanels() {
    const t = this.t || ((key) => key);
    const historyEnabled   = this.config?.ui_panels?.history_panel_enabled ?? false;
    const appAccess = this.config?.ui_panels?.app_access || "elevation";
    const allowUsersConfig = this.config?.ui_panels?.app_allow_users_config === true;
    const allowUsersHistory = this.config?.ui_panels?.app_allow_users_history === true;
    const hideDisabledModes = this.config?.ui?.hide_disabled_modes !== false;
    const currentLanguage = this.language || this.config?.ui?.language || "en";
    const clockFormat = normalizeClockFormat(this.clockFormat || this.config?.ui?.clock_format || "auto");
    const phoneDepartureReliabilityWarningDismissed =
      this.config?.ui?.ui_warnings?.phone_departure_reliability_warning_dismissed === true;
    const historyTheme = normalizeHistoryTheme(this.config?.ui?.history?.theme);
    const historyUiElements = normalizeHistoryUiElements(this.config?.ui?.history?.theme_ui_elements);
    const supportedLanguages = this.supportedPanelLanguages ?? [];
    const selectedLanguage = supportedLanguages.find(lang =>
      lang.id === currentLanguage || (lang.aliases || []).includes(currentLanguage)
    )?.id || currentLanguage;
    const officialLanguages = supportedLanguages.filter(lang => lang.category !== "fun");
    const funLanguages = supportedLanguages.filter(lang => lang.category === "fun");
    const selectedMeta = supportedLanguages.find(lang => lang.id === selectedLanguage);
    const renderLanguageOptions = (items) => items.map(lang => html`
      <option value=${lang.id} ?selected=${selectedLanguage === lang.id}>
        ${lang.nativeLabel || lang.label || lang.id}
      </option>
    `);

    return html`
      <ha-card class="ui-settings-card">
        <div class="section-title">${t("system.uiSettings")}</div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.panelLanguage")}</div>
            <div class="field-desc">${t("system.panelLanguageHelp")}</div>
          </div>
          <select class="ha-select" @change=${this._updatePanelLanguage}>
            ${officialLanguages.length ? html`
              <optgroup label=${t("system.officialLanguages")}>
                ${renderLanguageOptions(officialLanguages)}
              </optgroup>
            ` : ""}
            ${funLanguages.length ? html`
              <optgroup label=${t("system.funStyles")}>
                ${renderLanguageOptions(funLanguages)}
              </optgroup>
            ` : ""}
          </select>
        </div>
        ${selectedMeta ? html`
          <div class="field-row language-detail-row">
            <div>
              <div class="field-desc">
                ${t("system.selectedLanguage", { language: selectedMeta.nativeLabel || selectedMeta.label || selectedMeta.id })}
              </div>
              ${String(selectedMeta.id || "").startsWith("x-") ? html`<div class="field-desc">${t("system.description", { description: selectedMeta.description || "—" })}</div>` : ""}
              ${selectedMeta.styleGuide ? html`<div class="field-desc">${selectedMeta.styleGuide}</div>` : ""}
            </div>
          </div>
        ` : ""}

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.ui.clockFormat.label")}</div>
            <div class="field-desc">${t("system.ui.clockFormat.description")}</div>
          </div>
          <select class="ha-select" @change=${this._updateClockFormat}>
            <option value="auto" ?selected=${clockFormat === "auto"}>${t("system.ui.clockFormat.options.auto")}</option>
            <option value="24h" ?selected=${clockFormat === "24h"}>${t("system.ui.clockFormat.options.24h")}</option>
            <option value="12h" ?selected=${clockFormat === "12h"}>${t("system.ui.clockFormat.options.12h")}</option>
          </select>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.hideDisabledArmModes")}</div>
            <div class="field-desc">${t("system.hideDisabledArmModesHelp")}</div>
          </div>
          <ha-switch
            .checked=${hideDisabledModes}
            @change=${e => this._dispatch("ui", { hide_disabled_modes: e.target.checked })}
          ></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.warnings.phoneDepartureReliability")}</div>
            <div class="field-desc">${t("system.warnings.phoneDepartureReliabilityHelp")}</div>
          </div>
          <rubise-button
            outlined
            ?disabled=${!phoneDepartureReliabilityWarningDismissed}
            @click=${this._restorePhoneDepartureReliabilityWarning}
          >
            ${t("system.warnings.showPhoneDepartureReliabilityAgain")}
          </rubise-button>
        </div>
      </ha-card>
      <ha-card class="history-appearance-card">
        <div class="section-title">${t("system.historyAppearance.title")}</div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("system.historyAppearance.theme.label")}</div>
            <div class="field-desc">${t("system.historyAppearance.theme.description")}</div>
          </div>
          <select class="ha-select" @change=${this._updateHistoryTheme}>
            ${HISTORY_THEMES.map(theme => html`
              <option value=${theme} ?selected=${historyTheme === theme}>
                ${t(`system.historyAppearance.theme.options.${theme}`)}
              </option>
            `)}
          </select>
        </div>
        <div class="field-row">
          <div>
            <div class="field-desc">
              ${t(`system.historyAppearance.theme.optionDescriptions.${historyTheme}`)}
            </div>
            <div class="field-desc">${t("system.historyAppearance.note")}</div>
          </div>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("system.historyAppearance.themeUiElements.label")}</div>
            <div class="field-desc">${t("system.historyAppearance.themeUiElements.description")}</div>
          </div>
          <select class="ha-select" @change=${this._updateHistoryUiElements}>
            ${HISTORY_UI_ELEMENTS.map(mode => html`
              <option value=${mode} ?selected=${historyUiElements === mode}>
                ${t(`system.historyAppearance.themeUiElements.options.${mode}`)}
              </option>
            `)}
          </select>
        </div>
        <div class="field-row">
          <div>
            <div class="field-desc">
              ${t(`system.historyAppearance.themeUiElements.optionDescriptions.${historyUiElements}`)}
            </div>
          </div>
        </div>
      </ha-card>

      <ha-card class="sidebar-panels-card">
        <div class="section-title">${t("system.sidebarPanels")}</div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.appAccess.label")}</div>
            <div class="field-desc">${t(allowUsersHistory ? "system.appAccess.historyUsersHelp" : allowUsersConfig ? "system.appAccess.usersHelp" : "system.appAccess.help")}</div>
          </div>
          <div class="app-access-control">
            <select class="ha-select" aria-label=${t("system.appAccess.label")}
              @change=${e => this._dispatch("ui_panels", { app_access: e.target.value })}>
              ${["all", "elevation", "disabled"].map(mode => html`
                <option value=${mode} ?selected=${appAccess === mode}>${t(`system.appAccess.options.${mode}`)}</option>
              `)}
            </select>
            <div class="field-desc">${t(`system.appAccess.optionDescriptions.${appAccess}`)}</div>
          </div>
        </div>

        <div class="field-row app-users-config-row">
          <div>
            <div class="field-label">${t("system.appAccess.allowUsers")}</div>
            <div class="field-desc">${t("system.appAccess.configLockRecommendation")}</div>
          </div>
          <ha-switch
            aria-label=${t("system.appAccess.allowUsers")}
            .checked=${allowUsersConfig}
            @change=${e => this._dispatch("ui_panels", { app_allow_users_config: e.target.checked })}
          ></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.configurationPanel")}</div>
            <div class="field-desc">${t("system.configurationPanelHelp")}</div>
          </div>
          <span class="badge-always-on">${t("system.alwaysOn")}</span>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.alarmHistoryPanel")}</div>
            <div class="field-desc">${t("system.reloadIntegrationHelp")}</div>
          </div>
          <ha-switch
            .checked=${historyEnabled}
            @change=${this._toggleHistoryPanel}
          ></ha-switch>
        </div>

        <div class="field-row app-users-history-row">
          <div>
            <div class="field-label">${t("system.appAccess.allowUsersHistory")}</div>
            <div class="field-desc">${t("system.appAccess.historyUsersHelp")}</div>
            ${!historyEnabled ? html`<div class="field-desc">${t("system.alarmHistoryPanel")}: ${t("system.appAccess.options.disabled")}</div>` : ""}
          </div>
          <ha-switch
            aria-label=${t("system.appAccess.allowUsersHistory")}
            .checked=${allowUsersHistory}
            .disabled=${!historyEnabled}
            @change=${e => this._dispatch("ui_panels", { app_allow_users_history: e.target.checked })}
          ></ha-switch>
        </div>

        <div class="reload-row" style="display:flex;align-items:center;gap:12px">
          <rubise-button outlined @click=${this._reloadIntegration}>
            <ha-icon icon="mdi:refresh" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
            ${t("system.reloadIntegration")}
          </rubise-button>
          <span style="font-size:12px;color:var(--rubise-text-2)">
            ${t("system.reloadPanelVisibility")}
          </span>
        </div>
      </ha-card>
    `;
  }


  _renderPanelTabs() {
    const t = this.t || ((key) => key);
    let hiddenTabs = new Set();
    try {
      hiddenTabs = this._getHiddenTabs();
    } catch (err) {
      console.warn("[home_alarm] Failed to read hidden tabs", err);
    }

    return html`
      <ha-card class="panel-tabs-card">
        <div class="section-title">${t("system.panelTabs.title")}</div>
        <div class="panel-tabs-description">${t("system.panelTabs.description")}</div>
        <div class="panel-tabs-grid">
          ${PANEL_TABS.map(tab => {
            const visible = tab.id === "history" ? this.config?.ui?.history_tab_enabled === true : tab.protected || !hiddenTabs.has(tab.id);
            return html`
              <div class="panel-tab-row">
                <ha-icon icon=${tab.icon}></ha-icon>
                <div>
                  <div class="panel-tab-title">${t(tab.labelKey)}</div>
                  <div class="panel-tab-help">
                    ${tab.protected ? t("system.panelTabs.alwaysVisible") : t(tab.helpKey)}
                  </div>
                </div>
                <ha-switch
                  aria-label=${t(tab.labelKey)}
                  .checked=${visible}
                  ?disabled=${tab.protected}
                  @change=${e => this._updateHiddenTab(tab.id, e.target.checked)}
                ></ha-switch>
              </div>
            `;
          })}
        </div>
      </ha-card>
    `;
  }

  _renderExternalPlatforms() {
    const t = this.t || ((key) => key);
    const compatibility = this._compatibilityConfig();
    const policy = compatibility.pin_policy || "arm_without_pin";
    const supportedModes = Array.isArray(compatibility.supported_modes)
      ? compatibility.supported_modes
      : [];
    const modeSummary = supportedModes.length
      ? supportedModes.map(modeKey => formatModeLabel(modeKey, this.config, t)).join(" • ")
      : t("common.none");

    return html`
      <ha-card>
        <div class="section-title">${t("system.externalPlatforms.title")}</div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("system.externalPlatforms.pinPolicy")}</div>
            <div class="field-desc">${t("system.externalPlatforms.pinPolicyHelp")}</div>
          </div>
          <select class="ha-select" @change=${this._updateExternalPlatformPinPolicy}>
            <option value="arm_without_pin" ?selected=${policy === "arm_without_pin"}>
              ${t("system.externalPlatforms.policies.armWithoutPin")}
            </option>
            <option value="always_require_pin" ?selected=${policy === "always_require_pin"}>
              ${t("system.externalPlatforms.policies.alwaysRequirePin")}
            </option>
            <option value="no_pin_required" ?selected=${policy === "no_pin_required"}>
              ${t("system.externalPlatforms.policies.noPinRequired")}
            </option>
          </select>
        </div>

        <div class="info-row">
          <span class="info-key">${t("system.externalPlatforms.alarmEntity")}</span>
          <span class="info-value">${compatibility.alarm_entity_id ?? "alarm_control_panel.home_alarm"}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("system.externalPlatforms.codeRequiredForArming")}</span>
          <span class="info-value">${compatibility.code_arm_required ? t("common.yes") : t("common.no")}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("system.externalPlatforms.enabledModes")}</span>
          <span class="info-value">${modeSummary}</span>
        </div>
        <div class="field-row">
          <div class="field-desc">${t("system.externalPlatforms.configureInHomeAssistant")}</div>
        </div>

        ${policy === "no_pin_required" ? html`
          <div class="warning-row">${t("system.externalPlatforms.noPinWarning")}</div>
        ` : ""}
      </ha-card>
    `;
  }

  async _reloadIntegration() {
    const t = this.t || ((key) => key);
    try {
      const result = await this.hass.callApi("POST", "home_alarm/reload");
      if (result?.result !== "ok") throw new Error(result?.reason || t("errors.reloadFailed"));
      location.reload();
    } catch (e) {
      this.dispatchEvent(new CustomEvent("show-error", {
        bubbles: true, composed: true,
        detail: { message: e.message || t("errors.reloadFailed") },
      }));
    }
  }

  async _copySyncDiagnostics() {
    const status = this.syncStatus || {};
    const safe = {
      state: String(status.state || "stale"),
      reason: String(status.reason || ""),
      revision: Number(status.revision || 0),
      domain_revisions: { ...(status.domainRevisions || {}) },
      last_checked_at: Number(status.lastCheckedAt || 0) || null,
      last_reconciled_at: Number(status.lastReconciledAt || 0) || null,
      runtime_sequence: Number(status.runtimeSequence || 0),
      online: status.online !== false,
      conflict_domains: Array.isArray(status.conflictDomains) ? status.conflictDomains : [],
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(safe, null, 2));
      this._syncDiagnosticsCopied = true;
      setTimeout(() => { this._syncDiagnosticsCopied = false; }, 1800);
    } catch (_) {
      this.dispatchEvent(new CustomEvent("show-error", {
        bubbles: true,
        composed: true,
        detail: { message: this._backupText("system.sync.copyFailed", "Could not copy synchronization diagnostics.") },
      }));
    }
  }

  _renderPanelSynchronization() {
    const status = this.syncStatus || {};
    const state = String(status.state || "stale");
    const language = this.language || this.hass?.locale?.language || "en";
    const formatTimestamp = value => value
      ? formatDateTime(new Date(Number(value)), {
          language,
          locale: this.hass?.locale,
          clockFormat: this.clockFormat,
          timeZone: this.hass?.config?.time_zone,
          fallback: this._backupText("system.sync.notAvailable", "Not available"),
        })
      : this._backupText("system.sync.notAvailable", "Not available");
    const conflictDomains = Array.isArray(status.conflictDomains) ? status.conflictDomains : [];
    const stateLabel = this._backupText(`system.sync.states.${state}`, state.replaceAll("_", " "));

    return html`
      <ha-card>
        <div class="section-title">${this._backupText("system.sync.title", "Panel synchronization")}</div>
        <div class="field-row">
          <div class="field-desc">
            ${this._backupText(
              "system.sync.description",
              "Keeps configuration and live alarm state current without reloading the panel or discarding local edits."
            )}
          </div>
        </div>
        ${state === "conflict" ? html`
          <div class="warning-row">
            <strong>${this._backupText("system.sync.conflictTitle", "External changes detected")}</strong>
            <div>${this._backupText(
              "system.sync.conflictDescription",
              "This panel has unsaved edits. Keep local edits rebases them onto the newer server configuration; discard removes them."
            )}</div>
            ${conflictDomains.length ? html`<div>${conflictDomains.join(", ")}</div>` : ""}
            <div class="button-row">
              <ha-button @click=${() => this.dispatchEvent(new CustomEvent("resolve-sync-conflict", {
                bubbles: true, composed: true, detail: { discardLocal: false },
              }))}>${this._backupText("system.sync.keepLocal", "Keep local edits")}</ha-button>
              <ha-button @click=${() => this.dispatchEvent(new CustomEvent("resolve-sync-conflict", {
                bubbles: true, composed: true, detail: { discardLocal: true },
              }))}>${this._backupText("system.sync.discardLocal", "Discard local edits and synchronize")}</ha-button>
            </div>
          </div>
        ` : ""}
        <div class="info-row">
          <span class="info-key">${this._backupText("system.sync.status", "Status")}</span>
          <span class="info-value">${stateLabel}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${this._backupText("system.sync.connection", "Connection")}</span>
          <span class="info-value">${status.online === false
            ? this._backupText("system.sync.offline", "Offline")
            : this._backupText("system.sync.online", "Online")}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${this._backupText("system.sync.revision", "Configuration revision")}</span>
          <span class="info-value">${Number(status.revision || 0)}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${this._backupText("system.sync.lastChecked", "Last revision check")}</span>
          <span class="info-value">${formatTimestamp(status.lastCheckedAt)}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${this._backupText("system.sync.lastReconciled", "Last reconciliation")}</span>
          <span class="info-value">${formatTimestamp(status.lastReconciledAt)}</span>
        </div>
        <div class="button-row">
          <ha-button @click=${() => this.dispatchEvent(new CustomEvent("reload-config", {
            bubbles: true, composed: true, detail: { reason: "system_manual_reconcile" },
          }))}>${this._backupText("system.sync.reconcileNow", "Synchronize now")}</ha-button>
          <ha-button @click=${this._copySyncDiagnostics}>
            ${this._syncDiagnosticsCopied
              ? this._backupText("system.sync.copied", "Copied")
              : this._backupText("system.sync.copyDiagnostics", "Copy safe diagnostics")}
          </ha-button>
        </div>
      </ha-card>
    `;
  }
  _renderInfo() {
    const t = this.t || ((key) => key);
    const haVersion = this.hass?.config?.version ?? "—";
    const state     = this.config?.state ?? "—";

    return html`
      <ha-card>
        <div class="section-title">${t("system.systemInfo")}</div>
        <div class="brand-block" aria-hidden="true">
          ${heartguard(html)}
          <div class="brand-copy">
            ${wordmark(html)}
            <span class="brand-descriptor">Home Alarm${this.integrationVersion ? ` · ${this.integrationVersion}` : ""}</span>
          </div>
        </div>
        <div class="info-row">
          <span class="info-key">${t("system.haVersion")}</span>
          <span class="info-value">${haVersion}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("system.alarmState")}</span>
          <span class="info-value">${t(`common.states.${state}`)}</span>
        </div>
        <div class="info-row">
          <span class="info-key">${t("system.integration")}</span>
          <span class="info-value">RUBISE Home Alarm${this.integrationVersion ? ` ${this.integrationVersion}` : ""}</span>
        </div>
        ${this._renderSafetyDisclaimer(t)}
        <div class="credit-row">
          © 2026 Durin-Dragonspire ·
          <a href="https://www.gnu.org/licenses/agpl-3.0.html" target="_blank" rel="noopener noreferrer">AGPL-3.0</a> ·
          <a href="https://rubise.eu/" target="_blank" rel="noopener noreferrer">rubise.eu</a>
        </div>
      </ha-card>
    `;
  }

  _renderSystemArea() {
    switch (this._activeArea || "interface") {
      case "activity":
        return html`
          ${this._renderActivityCoalescing()}
          ${this._renderExternalPlatforms()}
        `;
      case "security":
        return html`
          ${this._renderConfigLock()}
          ${this._renderBackupRestore()}
          ${this._renderPushServices()}
          ${this._renderStorageHealth()}
          ${this._renderAuditLog()}
        `;
      case "diagnostics":
        return html`
          ${this._renderSystemHealthRegistry()}
          ${this._renderGuidedSetup()}
          ${this._renderDeviceCapabilities()}
          ${this._renderPanelSynchronization()}
          ${this._renderInfo()}
          ${this._renderStats()}
        `;
      case "interface":
      default:
        return html`
          ${this._renderPanels()}
          ${this._renderPanelTabs()}
        `;
    }
  }

  render() {
    if (!this.config) return html``;
    const t = this.t || ((key) => key);
    const areas = [
      { id: "interface", icon: "mdi:monitor-dashboard", label: t("system.navigation.interface") },
      { id: "activity", icon: "mdi:history", label: t("system.navigation.activitySaving") },
      { id: "security", icon: "mdi:shield-lock-outline", label: t("system.navigation.securityRecovery") },
      { id: "diagnostics", icon: "mdi:stethoscope", label: t("system.navigation.systemDiagnostics") },
    ];
    const activeArea = this._activeArea || "interface";
    return html`
      <div class="system-shell">
        <header class="feature-header">
          <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:cog"></ha-icon></div>
          <div class="feature-copy">
            <h1>${t("tabs.system")}</h1>
            <p class="feature-subtitle">${t("system.subtitle")}</p>
          </div>
          <div class="header-actions">
            <button
              type="button"
              class="system-help-trigger"
              aria-label=${t("help.shared.action")}
              title=${t("help.shared.action")}
              aria-expanded=${this._systemHelpOpen ? "true" : "false"}
              @click=${() => { this._systemHelpOpen = !this._systemHelpOpen; }}
            >
              <ha-icon icon="mdi:help-circle-outline"></ha-icon>
            </button>
          </div>
        </header>
        <nav class="system-nav" role="tablist" aria-label=${t("system.navigation.label")}>
          ${areas.map(area => html`
            <button type="button" role="tab" data-area=${area.id} aria-selected=${activeArea === area.id ? "true" : "false"} @click=${() => { this._activeArea = area.id; }}>
              <ha-icon icon=${area.icon}></ha-icon>
              <span>${area.label}</span>
            </button>
          `)}
        </nav>
        ${this._systemHelpOpen ? html`
          <div class="system-help">
            <ha-icon icon="mdi:information-outline"></ha-icon>
            <div>
              <strong>${t("system.help.title")}</strong>
              <div>${t("system.help.description")}</div>
            </div>
          </div>
        ` : ""}
        <section class="system-area ${activeArea}" aria-live="polite">${this._renderSystemArea()}</section>
      </div>
    `;
  }
}

customElements.define("ha-alarm-system", HomeAlarmSystem);
