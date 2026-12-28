export {};

import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";

import {
  ARM_MODES,
  formatDateTime,
  formatLocalizedApiError,
  formatModeLabel,
  formatZone,
  getLit,
  visibleZoneEntries,
} from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import { heartguard, stackedLockup } from "./rubise_brand.js?v=1";

const { LitElement, html, css } = getLit();

const STEPS = [
  { id: "welcome", tab: "overview", icon: "mdi:map-check-outline", actionKey: "openOverview" },
  { id: "users", tab: "users", icon: "mdi:account-key", actionKey: "openUsers" },
  { id: "sensors_guide", tab: "sensors", icon: "mdi:motion-sensor", actionKey: "openSensors" },
  { id: "zones", tab: "zones", icon: "mdi:map-marker-multiple", actionKey: "openZones" },
  { id: "modes", tab: "modes", icon: "mdi:shield-lock", actionKey: "openModes" },
  { id: "notifications", tab: "notifications", icon: "mdi:bell", actionKey: "openNotifications" },
  { id: "mobile", tab: "devices", icon: "mdi:cellphone-link", actionKey: "openMobileDevices" },
  { id: "notification_test", tab: "notifications", icon: "mdi:bell-check", actionKey: "openNotifications" },
  { id: "sos", tab: "sos", icon: "mdi:shield-alert", actionKey: "openSos" },
  { id: "history_card", tab: "alarm_card", icon: "mdi:credit-card-outline", actionKey: "openAlarmCard" },
  { id: "devices", tab: "devices", icon: "mdi:devices", actionKey: "openDevices" },
  { id: "review", tab: "overview", icon: "mdi:clipboard-check-outline", actionKey: "openOverview" },
];

const SEVERITIES = ["warning", "critical", "emergency"];
const ROLES = ["admin", "user", "guest"];
const SOS_BEHAVIORS = ["silent_duress", "loud_panic", "incident_only", "trigger_alarm"];
// The sensors step keeps its stored ID but reads like the others.
const stepTextId = id => (id === "sensors_guide" ? "sensors" : id);
const CORE_REVIEW_STEPS = ["users", "sensors_guide", "zones", "modes", "notifications", "mobile", "notification_test", "sos", "history_card", "devices"];
const OPTIONAL_REVIEW_TABS = [
  "sensors",
  "sensor_alerts",
  "recipes",
  "rf_bridge",
  "mqtt_manager",
  "esphome_manager",
];
const TAB_DESCRIPTION_IDS = [
  "overview",
  "users",
  "modes",
  "zones",
  "sensors",
  "sensor_alerts",
  "sos",
  "notifications",
  "recipes",
  "devices",
  "mqtt_manager",
  "rf_bridge",
  "esphome_manager",
  "alarm_card",
  "system",
];
const MODE_KEYS = ARM_MODES?.length ? ARM_MODES.map((item) => item.key || item).filter(Boolean) : [
  "armed_home",
  "armed_away",
  "armed_night",
  "armed_vacation",
];

function slugify(value, fallback = "item") {
  const slug = String(value || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return slug || fallback;
}

function safeNumber(value, fallback = 0, min = 0, max = 86400) {
  const num = Number.parseInt(value, 10);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, num));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value ?? null));
}

class HomeAlarmSetupWizard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    t: { attribute: false },
    language: { attribute: false },
    clockFormat: { attribute: false },
    open: { type: Boolean, reflect: true },
    _payload: { state: true },
    _localConfig: { state: true },
    _forms: { state: true },
    _stepIndex: { state: true },
    _loading: { state: true },
    _error: { state: true },
    _savedMessage: { state: true },
    _testTarget: { state: true },
    _testSeverity: { state: true },
  };

  static styles = rubiseStyles(css`
    :host {
      position: fixed;
      inset: 0;
      z-index: 10000;
      display: none;
      color: var(--rubise-text);
      font: var(--rubise-font-body);
    }
    :host([open]) { display: block; }
    *, *::before, *::after { box-sizing: border-box; }
    .backdrop {
      position: absolute;
      inset: 0;
      background: color-mix(in srgb, #000 58%, transparent);
      backdrop-filter: blur(2px);
    }
    .panel {
      position: absolute;
      inset: 24px;
      max-width: 1120px;
      margin: 0 auto;
      display: grid;
      grid-template-rows: auto auto minmax(0, 1fr) auto;
      border-radius: var(--rubise-radius-lg);
      border: 1px solid var(--rubise-border-soft);
      background: var(--rubise-surface);
      color: var(--rubise-text);
      overflow: hidden;
      box-shadow: var(--rubise-shadow-md), 0 24px 64px color-mix(in srgb, #000 30%, transparent);
    }

    /* ── Header / footer ────────────────────────────────────── */
    .header,
    .footer {
      padding: var(--rubise-space-4) var(--rubise-space-6);
      border-bottom: 1px solid var(--rubise-border);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .header { padding-top: var(--rubise-space-5); padding-bottom: var(--rubise-space-4); }
    .header > div:first-child { display: flex; align-items: center; gap: var(--rubise-space-4); min-width: 0; }
    .header-icon {
      width: 44px;
      height: 44px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-text);
      flex: 0 0 auto;
    }
    .header-icon svg { width: 44px; height: 44px; display: block; }
    /* The RUBISE stacked lockup on the welcome step. */
    .welcome-brand {
      display: flex;
      justify-content: center;
      padding: var(--rubise-space-2) 0 var(--rubise-space-4);
      color: var(--rubise-text);
    }
    .welcome-brand svg { width: 132px; height: auto; display: block; }
    .header-copy { min-width: 0; display: grid; gap: 2px; }
    .footer {
      border-top: 1px solid var(--rubise-border);
      border-bottom: 0;
      flex-wrap: wrap;
      background: var(--rubise-surface-inset);
    }
    .title { font: var(--rubise-font-page-title); color: var(--rubise-text); }
    .description,
    .muted { color: var(--rubise-text-2); font: var(--rubise-font-meta); }

    /* ── Step strip ─────────────────────────────────────────── */
    .step-strip {
      display: flex;
      gap: 4px;
      padding: var(--rubise-space-3) var(--rubise-space-6);
      border-bottom: 1px solid var(--rubise-border);
      overflow-x: auto;
      scrollbar-width: thin;
    }
    .step-dot {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      border: 1px solid transparent;
      border-radius: var(--rubise-radius-pill);
      padding: 7px 12px 7px 8px;
      background: transparent;
      color: var(--rubise-text-2);
      white-space: nowrap;
      font: inherit;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition), border-color var(--rubise-transition);
    }
    .step-dot::before {
      content: attr(data-step);
      display: inline-grid;
      place-items: center;
      width: 22px;
      height: 22px;
      border-radius: 50%;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font-size: 11px;
      font-weight: 700;
    }
    .step-dot:hover { background: var(--rubise-surface-hover); color: var(--rubise-text); }
    .step-dot:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .step-dot.active {
      color: var(--rubise-accent-text);
      border-color: color-mix(in srgb, var(--rubise-accent) 40%, var(--rubise-border));
      background: var(--rubise-accent-tint);
    }
    .step-dot.active::before { background: var(--rubise-accent); color: var(--rubise-on-accent); }
    .step-dot.done::before { background: var(--rubise-success-tint); color: var(--rubise-success-text); }

    /* ── Content ────────────────────────────────────────────── */
    .content {
      overflow: auto;
      min-width: 0;
      padding: var(--rubise-space-5) var(--rubise-space-6);
      display: grid;
      gap: var(--rubise-space-4);
      align-content: start;
    }
    .step-head {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--rubise-space-4);
      align-items: center;
    }
    .step-head > div:last-child { min-width: 0; display: grid; gap: 2px; }
    .step-icon {
      width: 48px;
      height: 48px;
      border-radius: var(--rubise-radius-md);
      display: grid;
      place-items: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }
    .step-icon ha-icon { --mdc-icon-size: 26px; }
    .step-head .muted { font: var(--rubise-font-eyebrow); letter-spacing: 0.05em; text-transform: uppercase; }
    .step-title { font: var(--rubise-font-card-title); font-size: 18px; color: var(--rubise-text); }

    /* ── Cards ──────────────────────────────────────────────── */
    .readiness-card,
    .helper-card,
    .test-card,
    .setup-card {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      padding: var(--rubise-space-4);
      min-width: 0;
    }
    .readiness-card {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: start;
    }
    .readiness-grid,
    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: var(--rubise-space-3);
    }
    .badge {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      border-radius: var(--rubise-radius-pill);
      padding: 2px 10px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      white-space: nowrap;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
    }
    .badge.ready { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .badge.warning { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .badge.missing { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .badge.optional,
    .badge.skipped { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: var(--rubise-space-2);
      margin-top: var(--rubise-space-3);
    }
    .metric {
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      border: 1px solid var(--rubise-border-soft);
      min-width: 0;
    }
    .metric-value {
      font-weight: 600;
      font-size: 20px;
      line-height: 1.15;
      color: var(--rubise-text);
      overflow-wrap: anywhere;
      font-variant-numeric: tabular-nums;
    }
    .metric-label {
      margin-top: 2px;
      color: var(--rubise-text-2);
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      overflow-wrap: anywhere;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
      align-items: center;
    }

    /* ── Forms ──────────────────────────────────────────────── */
    .field-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: var(--rubise-space-3);
      align-items: end;
    }
    .guided-form-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
      gap: var(--rubise-space-3);
      align-items: end;
      min-width: 0;
    }
    .guided-form-grid rubise-textfield,
    .guided-form-grid select,
    .guided-form-grid textarea { width: 100%; min-width: 0; }
    .field-grid.compact { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }
    label.field,
    .field {
      display: grid;
      gap: 6px;
      color: var(--rubise-text-2);
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      min-width: 0;
    }
    .field-copy { display: grid; gap: 2px; min-width: 0; text-transform: none; letter-spacing: 0; }
    .field-label { color: var(--rubise-text); font: var(--rubise-font-label); }
    .field-copy .description { text-transform: none; letter-spacing: 0; }
    select,
    textarea,
    input.native-input {
      width: 100%;
      min-height: 40px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      padding: 8px 12px;
      color: var(--rubise-text);
      background: var(--rubise-surface-2);
      font: inherit;
      font-size: 14px;
      text-transform: none;
      letter-spacing: 0;
    }
    select {
      padding-right: 36px;
      background-image: linear-gradient(45deg, transparent 50%, var(--rubise-text-2) 50%),
        linear-gradient(135deg, var(--rubise-text-2) 50%, transparent 50%);
      background-position: calc(100% - 18px) 50%, calc(100% - 13px) 50%;
      background-size: 5px 5px, 5px 5px;
      background-repeat: no-repeat;
      appearance: none;
      -webkit-appearance: none;
      cursor: pointer;
    }
    select:focus, textarea:focus, input.native-input:focus {
      outline: none;
      border-color: var(--rubise-accent);
      box-shadow: 0 0 0 1px var(--rubise-accent);
    }
    textarea {
      min-height: 92px;
      resize: vertical;
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace);
      font-size: 12.5px;
      line-height: 1.5;
    }
    rubise-textfield { width: 100%; }
    .toggle-row,
    .list-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) 0;
      border-top: 1px solid var(--rubise-border);
      min-width: 0;
    }
    .list-row:first-child,
    .toggle-row:first-child { border-top: 0; }
    .list-main { min-width: 0; display: grid; gap: 3px; }
    .list-title { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); overflow-wrap: anywhere; }
    .chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
      align-items: center;
    }
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 32px;
      border-radius: var(--rubise-radius-pill);
      border: 1px solid var(--rubise-border);
      padding: 5px 12px;
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      cursor: pointer;
      transition: border-color var(--rubise-transition), background var(--rubise-transition), color var(--rubise-transition);
    }
    .chip:hover { border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border)); }
    .chip:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .chip.selected {
      color: var(--rubise-accent-text);
      border-color: color-mix(in srgb, var(--rubise-accent) 55%, var(--rubise-border));
      background: var(--rubise-accent-tint);
    }
    .section-title {
      color: var(--rubise-text-2);
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      margin-bottom: var(--rubise-space-2);
    }

    /* ── Notes ──────────────────────────────────────────────── */
    .inline-note {
      border: 1px solid color-mix(in srgb, var(--rubise-accent) 30%, var(--rubise-border));
      background: var(--rubise-accent-tint);
      color: var(--rubise-text);
      border-radius: var(--rubise-radius-sm);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      font: var(--rubise-font-meta);
    }
    .success-note {
      border-color: color-mix(in srgb, var(--rubise-success) 35%, var(--rubise-border));
      background: var(--rubise-success-tint);
    }
    .danger-note {
      border-color: color-mix(in srgb, var(--rubise-warning) 35%, var(--rubise-border));
      background: var(--rubise-warning-tint);
    }
    .warning-strip {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--rubise-space-3);
      align-items: start;
      border: 1px solid color-mix(in srgb, var(--rubise-warning) 35%, var(--rubise-border));
      background: var(--rubise-warning-tint);
      color: var(--rubise-text);
      border-radius: var(--rubise-radius-sm);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      font: var(--rubise-font-meta);
    }
    .warning-strip ha-icon { color: var(--rubise-warning-text); --mdc-icon-size: 20px; margin-top: 1px; }

    /* ── Review ─────────────────────────────────────────────── */
    .sos-pin-summary,
    .behavior-guide,
    .review-section { display: grid; gap: var(--rubise-space-3); }
    .behavior-card,
    .tab-info-card,
    .optional-card {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      min-width: 0;
    }
    .tab-info-card { display: grid; gap: 4px; }
    .optional-card {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: start;
    }
    .review-meta {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
      align-items: center;
      margin-top: 6px;
    }
    .review-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: var(--rubise-space-3);
    }
    details.advanced {
      border-top: 1px solid var(--rubise-border);
      padding-top: var(--rubise-space-3);
    }
    details.advanced summary {
      cursor: pointer;
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      list-style: none;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    details.advanced summary::-webkit-details-marker { display: none; }
    details.advanced summary::before {
      content: "";
      width: 7px;
      height: 7px;
      border-right: 2px solid var(--rubise-text-2);
      border-bottom: 2px solid var(--rubise-text-2);
      transform: rotate(-45deg);
      transition: transform var(--rubise-transition);
      margin: 0 4px 2px 2px;
    }
    details.advanced[open] summary::before { transform: rotate(45deg); }
    ha-alert { display: block; }

    @media (max-width: 720px) {
      .panel { inset: 0; border-radius: 0; border: 0; }
      .header, .footer { align-items: flex-start; flex-direction: column; padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .step-strip { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .content { padding: var(--rubise-space-4); }
      .readiness-card { grid-template-columns: 1fr; }
      .actions { width: 100%; }
      .actions rubise-button { flex: 1 1 140px; }
      .toggle-row, .list-row { align-items: flex-start; flex-direction: column; }
      .optional-card { grid-template-columns: 1fr; }
    }
    @media (prefers-reduced-motion: reduce) {
      .backdrop { backdrop-filter: none; }
      .step-dot, .chip, details.advanced summary::before { transition: none; }
    }

  `);

  constructor() {
    super();
    this.open = false;
    this._payload = null;
    this._localConfig = null;
    this._forms = null;
    this._stepIndex = 0;
    this._loading = false;
    this._error = "";
    this._savedMessage = "";
    this._testTarget = "";
    this._testSeverity = "warning";
  }

  updated(changed) {
    if (changed.has("open") && this.open) {
      this._startOrLoad();
    }
    if ((changed.has("config") || changed.has("open")) && this.open) {
      this._ensureForms();
    }
  }

  _cfg() {
    return this._localConfig || this.config || {};
  }

  _t(key, vars) {
    const t = this.t || ((keyPath) => keyPath);
    return t(key, vars);
  }

  async _call(method, path, body) {
    if (!this.hass) throw new Error("Home Assistant is not ready");
    return this.hass.callApi(method, path, body);
  }

  async _startOrLoad() {
    if (this._loading) return;
    this._loading = true;
    this._error = "";
    try {
      const payload = await this._call("POST", "home_alarm/setup_wizard/start", {});
      this._payload = payload;
      this._localConfig = this.config || null;
      const lastStep = payload?.state?.last_step;
      const foundIndex = STEPS.findIndex((step) => step.id === lastStep);
      this._stepIndex = foundIndex >= 0 ? foundIndex : 0;
      this._ensureForms(true);
      this._ensureTestTarget();
    } catch (err) {
      this._error = this._errorText(err, "setupWizard.errors.loadFailed");
    } finally {
      this._loading = false;
    }
  }

  _close() {
    this.dispatchEvent(new CustomEvent("close-setup-wizard", { bubbles: true, composed: true }));
  }

  _currentStep() {
    return STEPS[this._stepIndex] || STEPS[0];
  }

  _readiness(stepId) {
    return this._payload?.readiness?.[stepId] || this._cfg()?.setup_wizard_readiness?.[stepId] || null;
  }

  async _reloadWizardPayload() {
    this._payload = await this._call("GET", "home_alarm/setup_wizard");
    this._ensureTestTarget();
  }

  async _reloadPanelConfig() {
    try {
      this._localConfig = await this._call("GET", "home_alarm/config");
      this._ensureForms();
      this.dispatchEvent(new CustomEvent("setup-wizard-config-changed", {
        detail: { config: this._localConfig },
        bubbles: true,
        composed: true,
      }));
    } catch (_err) {
      this._localConfig = this._localConfig || this.config || null;
    }
  }

  async _saveConfig(section, data, pin = "") {
    this._loading = true;
    this._error = "";
    this._savedMessage = "";
    return new Promise((resolve) => {
      const handleSuccess = async (result) => {
        const snapshot = result?.response?.snapshot;
        if (snapshot && typeof snapshot === "object") {
          // Only the saved form is refreshed, by its own save action; the
          // others may hold edits that have not been saved yet.
          this._localConfig = snapshot;
          this.dispatchEvent(new CustomEvent("setup-wizard-config-changed", {
            detail: { config: snapshot },
            bubbles: true,
            composed: true,
          }));
        }
        try {
          await this._reloadWizardPayload();
        } catch (error) {
          console.debug("[HomeAlarm] Setup Wizard refresh failed after committed save", error);
        }
        this._savedMessage = this._t("setupWizard.saved");
        this._loading = false;
        resolve(true);
      };
      const handleError = (err) => {
        this._error = this._errorText(err, "setupWizard.errors.saveFailed");
        this._loading = false;
        resolve(false);
      };
      this.dispatchEvent(new CustomEvent("config-update", {
        bubbles: true,
        composed: true,
        detail: {
          section,
          data,
          pin: pin || undefined,
          onSuccess: (result) => { void handleSuccess(result); },
          onError: handleError,
          onDiscard: () => {
            this._loading = false;
            resolve(false);
          },
        },
      }));
    });
  }

  async _markStep(stepId, skipped = false) {
    this._payload = await this._call("POST", "home_alarm/setup_wizard/step", { step: stepId, skipped });
  }

  async _rememberStep(stepId) {
    this._payload = await this._call("POST", "home_alarm/setup_wizard/start", { step: stepId });
  }

  async _rememberStepWithFeedback(stepId) {
    try {
      await this._rememberStep(stepId);
      return true;
    } catch (err) {
      this._error = this._errorText(err, "setupWizard.errors.saveFailed");
      return false;
    }
  }

  _errorText(error, fallbackKey) {
    return formatLocalizedApiError(error, (key) => this._t(key), fallbackKey);
  }

  async _openStep(index) {
    // Messages belong to the step that caused them.
    this._error = "";
    this._savedMessage = "";
    this._stepIndex = Math.max(0, Math.min(STEPS.length - 1, index));
    await this._rememberStepWithFeedback(this._currentStep().id);
  }

  async _back() {
    await this._openStep(this._stepIndex - 1);
  }

  async _next() {
    const step = this._currentStep();
    this._loading = true;
    this._error = "";
    this._savedMessage = "";
    try {
      if (step.id !== "review") {
        await this._markStep(step.id, false);
      }
      this._stepIndex = Math.min(STEPS.length - 1, this._stepIndex + 1);
      await this._rememberStep(this._currentStep().id);
    } catch (err) {
      this._error = this._errorText(err, "setupWizard.errors.saveFailed");
    } finally {
      this._loading = false;
    }
  }

  async _skip() {
    const step = this._currentStep();
    this._loading = true;
    this._error = "";
    this._savedMessage = "";
    try {
      await this._markStep(step.id, true);
      this._stepIndex = Math.min(STEPS.length - 1, this._stepIndex + 1);
      await this._rememberStep(this._currentStep().id);
    } catch (err) {
      this._error = this._errorText(err, "setupWizard.errors.saveFailed");
    } finally {
      this._loading = false;
    }
  }

  async _finish() {
    this._loading = true;
    this._error = "";
    try {
      this._payload = await this._call("POST", "home_alarm/setup_wizard/complete", {});
      this.dispatchEvent(new CustomEvent("setup-wizard-complete", {
        detail: this._payload,
        bubbles: true,
        composed: true,
      }));
    } catch (err) {
      this._error = this._errorText(err, "setupWizard.errors.saveFailed");
    } finally {
      this._loading = false;
    }
  }

  _navigate(tab, options = {}) {
    const detail = { tab };
    if (options && typeof options === "object") {
      if (options.section) detail.section = options.section;
      if (options.action) detail.action = options.action;
      if (options.innerTab) detail.innerTab = options.innerTab;
    }
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      detail,
      bubbles: true,
      composed: true,
    }));
  }

  _historyAvailable() {
    const cfg = this._cfg();
    return cfg.ui?.history_tab_enabled === true || cfg.ui_panels?.history_panel_enabled === true;
  }

  _openHistory() {
    if (this._cfg().ui?.history_tab_enabled === true) return this._navigate("history");
    if (typeof window === "undefined") return;
    window.history.pushState(null, "", "/alarm-history");
    window.dispatchEvent(new Event("location-changed"));
  }

  _patchForm(formKey, patch) {
    this._forms = {
      ...(this._forms || {}),
      [formKey]: {
        ...((this._forms || {})[formKey] || {}),
        ...patch,
      },
    };
  }

  _ensureForms(force = false) {
    if (this._forms && !force) return;
    const cfg = this._cfg();
    const firstUser = (cfg.users || [])[0] || null;
    const firstZone = visibleZoneEntries(cfg.zones || {})[0] || null;
    const firstMode = MODE_KEYS.find((key) => cfg.modes?.[key]) || MODE_KEYS[0];
    const modeData = clone(cfg.modes?.[firstMode] || {}) || {};
    const sos = this._sosConfig();
    this._forms = {
      user: firstUser ? this._userFormFromRecord(firstUser) : {
        mode: "new",
        user_id: "",
        name: "",
        role: "admin",
        enabled: true,
        admin_pin: "",
        new_pin: "",
        confirm_pin: "",
      },
      zone: firstZone ? this._zoneFormFromRecord(firstZone[0], firstZone[1]) : {
        zone_key: "__new",
        name: "",
        sensors: [],
      },
      mode: {
        mode_key: firstMode,
        enabled: modeData.enabled !== false,
        label: modeData.label || "",
        trigger_type: modeData.trigger_type || "instant",
        exit_delay: String(modeData.exit_delay ?? 0),
        entry_delay: String(modeData.entry_delay ?? 30),
        zones: { ...(modeData.zones || {}) },
      },
      notification: {
        enabled: cfg.notifications?.enabled !== false,
        notify_service: "",
        notify_name: "",
        notify_enabled: true,
        language: this.language || "en",
        group_name: "",
        group_devices: [],
      },
      sos: {
        enabled: !!sos.enabled,
        duress_pin_enabled: sos.duress_pin_enabled !== false,
        sos_pin_enabled: !!sos.sos_pin_enabled,
        duress_behavior: sos.duress_behavior || "silent_duress",
        sos_behavior: sos.sos_behavior || "loud_panic",
        confirm_default_pin: !!sos.confirm_default_pin,
        admin_pin: "",
      },
      history: {
        history_panel_enabled: cfg.ui_panels?.history_panel_enabled === true,
        resource_url: cfg.ui?.smart_card_setup?.resource_url || "",
      },
    };
  }

  _userFormFromRecord(user) {
    return {
      mode: "existing",
      user_id: user?.id || "",
      name: user?.name || "",
      role: user?.role || "user",
      enabled: user?.enabled !== false,
      admin_pin: "",
      new_pin: "",
      confirm_pin: "",
    };
  }

  _zoneFormFromRecord(zoneKey, zone) {
    return {
      zone_key: zoneKey || "__new",
      name: zone?.name || zoneKey || "",
      sensors: [...(zone?.sensors || [])],
    };
  }

  _setUserSelection(userId) {
    if (userId === "__new") {
      this._patchForm("user", {
        mode: "new",
        user_id: "",
        name: "",
        role: "admin",
        enabled: true,
        admin_pin: "",
        new_pin: "",
        confirm_pin: "",
      });
      return;
    }
    const user = (this._cfg().users || []).find((item) => item.id === userId);
    if (user) this._patchForm("user", this._userFormFromRecord(user));
  }

  _setZoneSelection(zoneKey) {
    if (zoneKey === "__new") {
      this._patchForm("zone", { zone_key: "__new", name: "", sensors: [] });
      return;
    }
    const zone = this._cfg().zones?.[zoneKey];
    this._patchForm("zone", this._zoneFormFromRecord(zoneKey, zone));
  }

  _setModeSelection(modeKey) {
    const cfg = this._cfg();
    const modeData = clone(cfg.modes?.[modeKey] || {}) || {};
    this._patchForm("mode", {
      mode_key: modeKey,
      enabled: modeData.enabled !== false,
      label: modeData.label || "",
      trigger_type: modeData.trigger_type || "instant",
      exit_delay: String(modeData.exit_delay ?? 0),
      entry_delay: String(modeData.entry_delay ?? 30),
      zones: { ...(modeData.zones || {}) },
    });
  }

  _zoneEntries() {
    return visibleZoneEntries(this._cfg().zones || {});
  }

  _managedSensorEntries() {
    return Object.entries(this._cfg().sensor_manager?.sensors || {});
  }

  _actionTargets() {
    const targets = this._cfg().sensor_manager?.action_targets;
    return Array.isArray(targets) ? targets : [];
  }

  _isCompanionNotifyDevice(deviceId, device = {}) {
    return (
      String(device?.target_type || "") === "rubise_native_app"
      || String(device?.source || "") === "rubise_registration"
      || String(deviceId || "").startsWith("rubise_app_")
    );
  }

  _companionNotifyDevices() {
    return this._notificationDevices().filter(([id, device]) => this._isCompanionNotifyDevice(id, device));
  }

  _mobileRegistrationRows() {
    const rows = this._cfg().mobile_app_devices;
    return Array.isArray(rows) ? rows.filter((row) => row && typeof row === "object") : [];
  }

  _pendingMobileRegistrations() {
    return this._mobileRegistrationRows().filter((row) => {
      const status = String(row.status || "pending");
      return status === "pending" || status === "pending_admin_review";
    });
  }

  _activeMobileRegistrations() {
    return this._mobileRegistrationRows().filter((row) => String(row.status || "") === "active");
  }

  _managedCameras() {
    const cameras = this._cfg().camera_registry?.cameras;
    if (!cameras || typeof cameras !== "object") return [];
    return Object.entries(cameras).filter(([, camera]) => camera && typeof camera === "object");
  }

  _notificationDevices() {
    return Object.entries(this._cfg().notifications?.devices || {});
  }

  _notificationGroups() {
    return Object.entries(this._cfg().notifications?.groups || {});
  }

  _sosConfig() {
    return this._cfg().security?.sos || {};
  }

  _sosNotificationTargetSummary() {
    const sos = this._sosConfig();
    const targets = sos.notification_targets || {};
    const groups = Array.isArray(targets.groups) ? targets.groups.length : 0;
    const devices = Array.isArray(targets.devices) ? targets.devices.length : 0;
    if (groups || devices) {
      return this._t("setupWizard.sos.targetsConfigured", { groups, devices });
    }
    const notifDevices = this._deviceOptions().filter((item) => !item.disabled).length;
    return notifDevices
      ? this._t("setupWizard.sos.inheritsNotificationTargets", { count: notifDevices })
      : this._t("setupWizard.sos.noNotificationTargets");
  }

  _behaviorLabel(value) {
    return this._t(`sos.behaviors.${value || "incident_only"}.label`);
  }

  _behaviorDescription(value) {
    return this._t(`sos.behaviors.${value || "incident_only"}.description`);
  }

  _reviewedTabs() {
    const tabs = this._payload?.state?.reviewed_tabs || this._cfg().setup_wizard?.reviewed_tabs || {};
    return tabs && typeof tabs === "object" ? tabs : {};
  }

  async _markReviewedTab(tab, navigate = false) {
    this._loading = true;
    this._error = "";
    try {
      this._payload = await this._call("POST", "home_alarm/setup_wizard/step", {
        step: "review",
        reviewed_tab: tab,
      });
      await this._reloadPanelConfig();
      if (navigate) this._navigate(tab);
    } catch (err) {
      this._error = this._errorText(err, "setupWizard.errors.saveFailed");
    } finally {
      this._loading = false;
    }
  }

  _deviceOptions() {
    return this._notificationDevices()
      .filter(([, dev]) => dev && typeof dev === "object")
      .map(([id, dev]) => ({
        type: "device",
        id,
        label: `${dev.name || id} - ${dev.enabled === false ? this._t("common.disabled") : this._t("common.enabled")}`,
        disabled: dev.enabled === false,
      }));
  }

  _groupOptions() {
    const labels = this._cfg().notifications?.group_labels || {};
    return this._notificationGroups()
      .filter(([, members]) => Array.isArray(members) && members.length)
      .map(([id, members]) => ({
        type: "group",
        id,
        label: `${labels[id] || id} - ${members.length}`,
        disabled: false,
      }));
  }

  _targetOptions() {
    return [...this._deviceOptions(), ...this._groupOptions()];
  }

  _ensureTestTarget() {
    if (this._testTarget) return;
    const first = this._targetOptions().find((item) => !item.disabled);
    if (first) this._testTarget = `${first.type}:${first.id}`;
  }

  _formatTimestamp(value) {
    if (!value) return this._t("common.never");
    return formatDateTime(value, {
      language: this.language,
      clockFormat: this.clockFormat || "auto",
      fallback: String(value),
    });
  }

  _formatMetricValue(value) {
    if (typeof value === "boolean") return value ? this._t("common.yes") : this._t("common.no");
    if (Array.isArray(value)) return value.length ? value.join(", ") : this._t("common.none");
    if (value && typeof value === "object") {
      if (value.skipped) return this._t("setupWizard.status.skipped");
      if (value.ok !== undefined) return value.ok ? this._t("setupWizard.status.ready") : this._t("setupWizard.status.warning");
      if (value.tested_at) return this._formatTimestamp(value.tested_at);
      return this._t("common.available");
    }
    return value ?? 0;
  }

  _readinessSummary(item) {
    const status = item?.status || "warning";
    return this._t(`setupWizard.readiness.${status}`);
  }

  _renderMetric(key, value) {
    return html`
      <div class="metric">
        <div class="metric-value">${this._formatMetricValue(value)}</div>
        <div class="metric-label">${this._t(`setupWizard.metrics.${key}`)}</div>
      </div>
    `;
  }

  _renderReadiness(stepId, compact = false) {
    const item = this._readiness(stepId);
    if (!item) return html`<div class="readiness-card">${this._t("setupWizard.loading")}</div>`;
    const status = item.status || "warning";
    const details = item.details || {};
    return html`
      <div class="readiness-card">
        <div>
          <div class="step-title">${this._t(`setupWizard.steps.${stepTextId(stepId)}.title`)}</div>
          <div class="muted">${this._readinessSummary(item)}</div>
          ${compact ? "" : html`
            <div class="details">
              ${Object.entries(details).slice(0, 6).map(([key, value]) => this._renderMetric(key, value))}
            </div>
          `}
        </div>
        <span class="badge ${status}">${this._t(`setupWizard.status.${status}`)}</span>
      </div>
    `;
  }

  _renderExistingList(titleKey, rows) {
    return html`
      <div class="setup-card">
        <div class="section-title">${this._t(titleKey)}</div>
        ${rows.length ? rows.map((row) => html`
          <div class="list-row">
            <div class="list-main">
              <div class="list-title">${row.title}</div>
              <div class="muted">${row.meta}</div>
            </div>
            ${row.badge ? html`<span class="badge ${row.badgeClass || ""}">${row.badge}</span>` : ""}
            ${row.action || ""}
          </div>
        `) : html`<div class="muted">${this._t("setupWizard.empty.noneYet")}</div>`}
      </div>
    `;
  }

  _toggleArray(value, item) {
    const list = Array.isArray(value) ? value : [];
    return list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item];
  }

  _toggleZoneSensor(sensorId) {
    const current = this._forms?.zone?.sensors || [];
    this._patchForm("zone", { sensors: this._toggleArray(current, sensorId) });
  }

  _toggleNotificationGroupDevice(deviceId) {
    const current = this._forms?.notification?.group_devices || [];
    this._patchForm("notification", { group_devices: this._toggleArray(current, deviceId) });
  }

  _toggleModeZone(zoneKey) {
    const zones = { ...(this._forms?.mode?.zones || {}) };
    zones[zoneKey] = zones[zoneKey] !== true;
    this._patchForm("mode", { zones });
  }

  async _saveUser() {
    const f = this._forms?.user || {};
    const hasAdmin = (this._cfg().users || []).some((user) => user?.role === "admin" && user?.enabled !== false);
    if (!String(f.name || "").trim()) { this._error = this._t("setupWizard.errors.nameRequired"); return; }
    if (!ROLES.includes(f.role)) { this._error = this._t("validation.invalid"); return; }
    if (f.mode === "new") {
      if (!String(f.new_pin || "")) { this._error = this._t("setupWizard.errors.pinRequired"); return; }
      if (String(f.new_pin || "") !== String(f.confirm_pin || "")) { this._error = this._t("setupWizard.errors.pinMismatch"); return; }
      if (hasAdmin && !String(f.admin_pin || "")) { this._error = this._t("setupWizard.errors.adminPinRequired"); return; }
      const known = new Set((this._cfg().users || []).map((user) => user.id));
      const added = await this._saveConfig("users_add", {
        name: String(f.name || "").trim(),
        role: f.role,
        new_pin: String(f.new_pin || ""),
      }, String(f.admin_pin || ""));
      if (added) {
        const created = (this._cfg().users || []).find((user) => !known.has(user.id));
        this._setUserSelection(created?.id || "__new");
      }
      return;
    }
    if (!f.user_id) { this._error = this._t("setupWizard.errors.userRequired"); return; }
    const adminPin = String(f.admin_pin || "");
    if (String(f.new_pin || "")) {
      if (String(f.new_pin || "") !== String(f.confirm_pin || "")) { this._error = this._t("setupWizard.errors.pinMismatch"); return; }
      if (!adminPin) { this._error = this._t("setupWizard.errors.adminPinRequired"); return; }
    }
    const profileOk = await this._saveConfig("users_edit", {
      id: f.user_id,
      name: String(f.name || "").trim(),
      role: f.role,
      enabled: f.enabled !== false,
    }, adminPin);
    if (!profileOk) return;
    if (String(f.new_pin || "")) {
      const pinOk = await this._saveConfig("users_set_pin", {
        user_id: f.user_id,
        new_pin: String(f.new_pin || ""),
      }, adminPin);
      if (!pinOk) return;
    }
    this._setUserSelection(f.user_id);
  }

  async _saveZone() {
    const f = this._forms?.zone || {};
    const name = String(f.name || "").trim();
    if (!name) { this._error = this._t("setupWizard.errors.zoneNameRequired"); return; }
    const cfg = this._cfg();
    const zones = clone(cfg.zones || {}) || {};
    let zoneKey = f.zone_key === "__new" ? slugify(name, "zone") : f.zone_key;
    if (f.zone_key === "__new" && zones[zoneKey]) zoneKey = `${zoneKey}_${Date.now().toString(36)}`;
    const selectedSensors = Array.isArray(f.sensors) ? f.sensors : [];
    for (const [key, zone] of Object.entries(zones)) {
      if (!zone || typeof zone !== "object") continue;
      zone.sensors = (zone.sensors || []).filter((sensorId) => !selectedSensors.includes(sensorId));
    }
    zones[zoneKey] = { ...(zones[zoneKey] || {}), name, sensors: selectedSensors };
    if (await this._saveConfig("zones", zones)) this._setZoneSelection(zoneKey);
  }

  async _saveMode() {
    const f = this._forms?.mode || {};
    const modeKey = f.mode_key || MODE_KEYS[0];
    const current = clone(this._cfg().modes?.[modeKey] || {}) || {};
    const patch = {
      ...current,
      enabled: f.enabled !== false,
      label: String(f.label || "").trim(),
      label_source: String(f.label || "").trim() ? "custom" : "translated_default",
      trigger_type: f.trigger_type === "entry" ? "entry" : "instant",
      exit_delay: safeNumber(f.exit_delay, current.exit_delay ?? 0, 0, 3600),
      entry_delay: safeNumber(f.entry_delay, current.entry_delay ?? 30, 0, 3600),
      zones: { ...(f.zones || {}) },
    };
    if (await this._saveConfig("modes", { [modeKey]: patch })) this._setModeSelection(modeKey);
  }

  async _saveNotificationEnabled() {
    await this._saveConfig("notifications", { enabled: this._forms?.notification?.enabled !== false });
  }

  async _enableNotifyDevice(deviceId) {
    const ok = await this._saveConfig("notification_devices", {
      action: "patch",
      device_id: deviceId,
      patch: { enabled: true },
    });
    if (ok) this._ensureTestTarget();
  }

  async _saveNotifyDevice() {
    const f = this._forms?.notification || {};
    const service = String(f.notify_service || "").trim().replace(/^notify\./, "");
    if (!service) { this._error = this._t("setupWizard.errors.notifyServiceRequired"); return; }
    const ok = await this._saveConfig("notification_devices", {
      action: "upsert_notify",
      service,
      name: String(f.notify_name || "").trim(),
      enabled: f.notify_enabled !== false,
    });
    if (ok && f.language) {
      await this._saveConfig("notification_devices", {
        action: "patch",
        device_id: service,
        patch: { language: f.language },
      });
    }
    if (ok) this._patchForm("notification", { notify_service: "", notify_name: "", notify_enabled: true });
  }

  async _saveNotificationGroup() {
    const f = this._forms?.notification || {};
    const label = String(f.group_name || "").trim();
    if (!label) { this._error = this._t("setupWizard.errors.groupNameRequired"); return; }
    const ok = await this._saveConfig("notification_groups", {
      action: "add",
      label,
      devices: Array.isArray(f.group_devices) ? f.group_devices : [],
    });
    if (ok) this._patchForm("notification", { group_name: "", group_devices: [] });
  }

  async _sendNotificationTest() {
    const [targetType, ...idParts] = String(this._testTarget || "").split(":");
    const targetId = idParts.join(":");
    if (!targetType || !targetId) return;
    this._loading = true;
    this._error = "";
    try {
      this._payload = await this._call("POST", "home_alarm/setup_wizard/test_notification", {
        target_type: targetType,
        target_id: targetId,
        severity: this._testSeverity,
      });
      await this._reloadPanelConfig();
    } catch (err) {
      this._error = this._errorText(err, "setupWizard.errors.testFailed");
    } finally {
      this._loading = false;
    }
  }

  async _saveSosBasics() {
    const f = this._forms?.sos || {};
    const current = this._sosConfig();
    const ok = await this._saveConfig("security_sos", {
      enabled: !!f.enabled,
      duress_pin_enabled: f.duress_pin_enabled !== false,
      pin_enabled: f.duress_pin_enabled !== false,
      sos_pin_enabled: !!f.sos_pin_enabled,
      duress_behavior: f.duress_behavior || current.duress_behavior || "silent_duress",
      sos_behavior: f.sos_behavior || current.sos_behavior || "loud_panic",
      confirm_default_pin: !!f.confirm_default_pin,
      notification_targets: current.notification_targets || { groups: [], devices: [] },
      notification_settings: current.notification_settings || {},
      incident_policy: current.incident_policy || {},
      require_admin_to_clear: current.require_admin_to_clear !== false,
      log_to_history: current.log_to_history !== false,
      allow_lockout_bypass: current.allow_lockout_bypass !== false,
      silent_success: current.silent_success !== false,
    }, String(f.admin_pin || ""));
    if (ok) {
      const next = this._sosConfig();
      this._patchForm("sos", {
        enabled: !!next.enabled,
        duress_pin_enabled: next.duress_pin_enabled !== false,
        sos_pin_enabled: !!next.sos_pin_enabled,
        duress_behavior: next.duress_behavior || "silent_duress",
        sos_behavior: next.sos_behavior || "loud_panic",
        confirm_default_pin: !!next.confirm_default_pin,
        admin_pin: "",
      });
    }
  }

  async _saveHistoryCard() {
    const f = this._forms?.history || {};
    const ok = await this._saveConfig("ui_panels", { history_panel_enabled: f.history_panel_enabled === true });
    if (ok && String(f.resource_url || "").trim()) {
      const ui = clone(this._cfg().ui || {}) || {};
      ui.smart_card_setup = {
        ...(ui.smart_card_setup || {}),
        resource_url: String(f.resource_url || "").trim(),
      };
      await this._saveConfig("ui", ui);
    }
  }

  _renderWelcome() {
    const cfg = this._cfg();
    const summary = {
      users: (cfg.users || []).length,
      normal_zones: this._zoneEntries().length,
      enabled_modes: MODE_KEYS.filter((key) => cfg.modes?.[key]?.enabled !== false).length,
      enabled_devices: this._deviceOptions().filter((item) => !item.disabled).length,
      companion_devices: this._companionNotifyDevices().length,
      managed_cameras: this._managedCameras().length,
      sos_enabled: !!cfg.security?.sos?.enabled,
      history_enabled: this._historyAvailable(),
      smart_card_ready: Boolean(cfg.ui?.smart_card_setup?.resource_registered || cfg.ui?.smart_card_setup?.resource_url),
    };
    return html`
      <div class="welcome-brand">${stackedLockup(html, { label: this._t("app.title") })}</div>
      <div class="helper-card">
        <div class="step-title">${this._t("setupWizard.welcome.title")}</div>
        <div class="description">${this._t("setupWizard.welcome.description")}</div>
        <div class="details">
          ${Object.entries(summary).map(([key, value]) => this._renderMetric(key, value))}
        </div>
      </div>
      <div class="inline-note">${this._t("setupWizard.welcome.principle")}</div>
    `;
  }

  _renderUsers() {
    const f = this._forms?.user || {};
    const users = this._cfg().users || [];
    const hasAdmin = users.some((user) => user?.role === "admin" && user?.enabled !== false);
    return html`
      ${this._renderReadiness("users")}
      ${this._renderExistingList("setupWizard.lists.users", users.map((user) => ({
        title: user.name || user.id,
        meta: `${this._t(`users.roles.${user.role || "user"}`)} - ${user.enabled === false ? this._t("common.disabled") : this._t("common.enabled")}`,
        badge: user.pin_configured === false ? this._t("setupWizard.status.warning") : this._t("setupWizard.status.ready"),
        badgeClass: user.pin_configured === false ? "warning" : "ready",
      })))}
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.users.title")}</div>
        ${f.role === "admin" ? html`
          <div class="warning-strip">${this._t("users.modern.adminManagementNote")}</div>
        ` : ""}
        <div class="guided-form-grid">
          <label class="field">
            <span>${this._t("setupWizard.fields.userToEdit")}</span>
            <select .value=${f.mode === "new" ? "__new" : f.user_id} @change=${(e) => this._setUserSelection(e.target.value)}>
              <option value="__new">${this._t("setupWizard.fields.createNewUser")}</option>
              ${users.map((user) => html`<option value=${user.id} ?selected=${String(user.id) === String(f.mode === "new" ? "__new" : f.user_id)}>${user.name || user.id}</option>`)}
            </select>
          </label>
          <rubise-textfield
            label=${this._t("setupWizard.fields.userName")}
            .value=${f.name || ""}
            @input=${(e) => this._patchForm("user", { name: e.target.value })}
          ></rubise-textfield>
          <label class="field">
            <span>${this._t("setupWizard.fields.role")}</span>
            <select .value=${f.role || "user"} @change=${(e) => this._patchForm("user", { role: e.target.value })}>
              ${ROLES.map((role) => html`<option value=${role} ?selected=${String(role) === String(f.role || "user")}>${this._t(`users.roles.${role}`)}</option>`)}
            </select>
          </label>
        </div>
        <div class="toggle-row">
          <div class="field-copy">
            <div class="field-label">${this._t("setupWizard.fields.userEnabled")}</div>
            <div class="muted">${this._t("setupWizard.direct.users.enabledHelp")}</div>
          </div>
          <ha-switch .checked=${f.enabled !== false} @change=${(e) => this._patchForm("user", { enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="guided-form-grid">
          <rubise-textfield
            label=${this._t("setupWizard.fields.pin")}
            type="password"
            autocomplete="new-password"
            .value=${f.new_pin || ""}
            @input=${(e) => this._patchForm("user", { new_pin: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${this._t("setupWizard.fields.confirmPin")}
            type="password"
            autocomplete="new-password"
            .value=${f.confirm_pin || ""}
            @input=${(e) => this._patchForm("user", { confirm_pin: e.target.value })}
          ></rubise-textfield>
          ${hasAdmin ? html`
            <rubise-textfield
              label=${this._t("setupWizard.fields.adminPin")}
              type="password"
              autocomplete="current-password"
              helper=${this._t("setupWizard.direct.users.adminPinHelp")}
              .value=${f.admin_pin || ""}
              @input=${(e) => this._patchForm("user", { admin_pin: e.target.value })}
            ></rubise-textfield>
          ` : html`<div class="inline-note">${this._t("setupWizard.direct.users.firstAdminHelp")}</div>`}
        </div>
        <div class="actions">
          <rubise-button raised ?disabled=${this._loading} @click=${() => this._saveUser()}>
            ${f.mode === "new" ? this._t("setupWizard.actions.saveUser") : this._t("setupWizard.actions.updateUser")}
          </rubise-button>
          <rubise-button outlined @click=${() => this._navigate("users")}>${this._t("setupWizard.actions.openUsers")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderZones() {
    const f = this._forms?.zone || {};
    const zones = this._zoneEntries();
    const sensors = this._managedSensorEntries();
    const templates = [
      { key: "entrance", nameKey: "setupWizard.direct.zones.templates.entrance" },
      { key: "perimeter", nameKey: "setupWizard.direct.zones.templates.perimeter" },
      { key: "interior", nameKey: "setupWizard.direct.zones.templates.interior" },
      { key: "garage", nameKey: "setupWizard.direct.zones.templates.garage" },
      { key: "outdoor", nameKey: "setupWizard.direct.zones.templates.outdoor" },
    ];
    return html`
      ${this._renderReadiness("zones")}
      ${this._renderExistingList("setupWizard.lists.zones", zones.map(([key, zone]) => ({
        title: zone.name || key,
        meta: this._t("zones.sensorCount", { count: (zone.sensors || []).length }),
      })))}
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.zones.title")}</div>
        <div class="chip-row">
          ${templates.map((item) => html`
            <button class="chip" @click=${() => this._patchForm("zone", { zone_key: "__new", name: this._t(item.nameKey), sensors: f.zone_key === "__new" ? (f.sensors || []) : [] })}>${this._t(item.nameKey)}</button>
          `)}
        </div>
        <div class="guided-form-grid">
          <label class="field">
            <span>${this._t("setupWizard.fields.zoneToEdit")}</span>
            <select .value=${f.zone_key || "__new"} @change=${(e) => this._setZoneSelection(e.target.value)}>
              <option value="__new">${this._t("setupWizard.fields.createNewZone")}</option>
              ${zones.map(([key, zone]) => html`<option value=${key} ?selected=${String(key) === String(f.zone_key || "__new")}>${zone.name || key}</option>`)}
            </select>
          </label>
          <rubise-textfield
            label=${this._t("setupWizard.fields.zoneName")}
            .value=${f.name || ""}
            @input=${(e) => this._patchForm("zone", { name: e.target.value })}
          ></rubise-textfield>
        </div>
        <details class="advanced">
          <summary>${this._t("setupWizard.fields.zoneSensors")}</summary>
          <div class="chip-row" style="margin-top:10px">
            ${sensors.length ? sensors.map(([sensorId, sensor]) => html`
              <button
                class=${`chip ${(f.sensors || []).includes(sensorId) ? "selected" : ""}`}
                @click=${() => this._toggleZoneSensor(sensorId)}
              >
                ${sensor.sensor_name || sensorId}
              </button>
            `) : html`<span class="muted">${this._t("setupWizard.empty.noSensors")}</span>`}
          </div>
        </details>
        ${sensors.length ? "" : html`
          <div class="warning-strip" style="margin-top:12px">
            <ha-icon icon="mdi:motion-sensor-off"></ha-icon>
            <div>
              ${this._t("setupWizard.empty.noSensors")}
              <div class="actions">
                <rubise-button outlined @click=${() => this._navigate("sensors")}>${this._t("sensors.addSensor")}</rubise-button>
              </div>
            </div>
          </div>
        `}
        <div class="actions">
          <rubise-button raised ?disabled=${this._loading} @click=${() => this._saveZone()}>${this._t("setupWizard.actions.saveZone")}</rubise-button>
          <rubise-button outlined @click=${() => this._navigate("zones")}>${this._t("setupWizard.actions.openZones")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderModes() {
    const f = this._forms?.mode || {};
    const zones = this._zoneEntries();
    const modeKey = f.mode_key || MODE_KEYS[0];
    return html`
      ${this._renderReadiness("modes")}
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.modes.title")}</div>
        <div class="field-grid compact">
          <label class="field">
            <span>${this._t("setupWizard.fields.armMode")}</span>
            <select .value=${modeKey} @change=${(e) => this._setModeSelection(e.target.value)}>
              ${MODE_KEYS.map((key) => html`<option value=${key} ?selected=${String(key) === String(modeKey)}>${formatModeLabel(key, this._cfg(), this.t)}</option>`)}
            </select>
          </label>
          <rubise-textfield
            label=${this._t("setupWizard.fields.modeLabel")}
            .value=${f.label || ""}
            @input=${(e) => this._patchForm("mode", { label: e.target.value })}
          ></rubise-textfield>
          <label class="field">
            <span>${this._t("setupWizard.fields.triggerType")}</span>
            <select .value=${f.trigger_type || "instant"} @change=${(e) => this._patchForm("mode", { trigger_type: e.target.value })}>
              <option value="instant">${this._t("modes.triggerTypes.instant")}</option>
              <option value="entry">${this._t("modes.triggerTypes.entry")}</option>
            </select>
          </label>
          <rubise-textfield
            label=${this._t("setupWizard.fields.exitDelay")}
            type="number"
            min="0"
            max="3600"
            suffix="s"
            .value=${String(f.exit_delay ?? "0")}
            @input=${(e) => this._patchForm("mode", { exit_delay: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${this._t("setupWizard.fields.entryDelay")}
            type="number"
            min="0"
            max="3600"
            suffix="s"
            .value=${String(f.entry_delay ?? "30")}
            @input=${(e) => this._patchForm("mode", { entry_delay: e.target.value })}
          ></rubise-textfield>
        </div>
        <div class="toggle-row">
          <div class="field-copy">
            <div class="field-label">${this._t("setupWizard.fields.modeEnabled")}</div>
            <div class="muted">${this._t("setupWizard.direct.modes.enabledHelp")}</div>
          </div>
          <ha-switch .checked=${f.enabled !== false} @change=${(e) => this._patchForm("mode", { enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="section-title">${this._t("setupWizard.fields.activeZones")}</div>
        <div class="chip-row">
          ${zones.length ? zones.map(([zoneKey, zone]) => html`
            <button
              class=${`chip ${f.zones?.[zoneKey] === true ? "selected" : ""}`}
              @click=${() => this._toggleModeZone(zoneKey)}
            >
              ${formatZone(this._cfg().zones || {}, zoneKey, this._cfg().sensor_stats || {}, this.t)}
            </button>
          `) : html`<span class="muted">${this._t("setupWizard.empty.noZones")}</span>`}
        </div>
        <details class="advanced">
          <summary>${this._t("setupWizard.direct.modes.advancedTitle")}</summary>
          <div class="muted" style="margin-top:8px">${this._t("setupWizard.direct.modes.advancedHelp")}</div>
          <div class="actions" style="margin-top:10px">
            <rubise-button outlined @click=${() => this._navigate("modes")}>${this._t("setupWizard.actions.openModes")}</rubise-button>
          </div>
        </details>
        <div class="actions">
          <rubise-button raised ?disabled=${this._loading} @click=${() => this._saveMode()}>${this._t("setupWizard.actions.saveMode")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderNotifications() {
    const f = this._forms?.notification || {};
    const devices = this._notificationDevices();
    const groups = this._notificationGroups();
    const languages = this._cfg().notification_languages || [];
    return html`
      ${this._renderReadiness("notifications")}
      <div class="inline-note">${this._t("setupWizard.direct.notifications.explanation")}</div>
      ${this._renderExistingList("setupWizard.lists.notificationTargets", devices.map(([id, dev]) => ({
        title: dev.name || id,
        meta: `${id} - ${dev.available === false ? this._t("common.unavailable") : this._t("common.available")}`,
        badge: dev.enabled === false ? this._t("common.disabled") : this._t("common.enabled"),
        badgeClass: dev.enabled === false ? "warning" : "ready",
        action: dev.enabled === false ? html`
          <rubise-button outlined ?disabled=${this._loading}
            aria-label=${`${this._t("common.enable")} ${dev.name || id}`}
            @click=${() => this._enableNotifyDevice(id)}
          >${this._t("common.enable")}</rubise-button>` : "",
      })))}
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.notifications.targetTitle")}</div>
        <div class="toggle-row">
          <div class="field-copy">
            <div class="field-label">${this._t("setupWizard.fields.notificationsEnabled")}</div>
            <div class="muted">${this._t("setupWizard.direct.notifications.enabledHelp")}</div>
          </div>
          <ha-switch .checked=${f.enabled !== false} @change=${(e) => this._patchForm("notification", { enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="actions">
          <rubise-button outlined ?disabled=${this._loading} @click=${() => this._saveNotificationEnabled()}>${this._t("common.save")}</rubise-button>
        </div>
        <div class="field-grid">
          <rubise-textfield
            label=${this._t("setupWizard.fields.notifyService")}
            placeholder="notify.living_room"
            helper=${this._t("setupWizard.fields.notifyServiceHelper")}
            .value=${f.notify_service || ""}
            @input=${(e) => this._patchForm("notification", { notify_service: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${this._t("setupWizard.fields.notifyName")}
            .value=${f.notify_name || ""}
            @input=${(e) => this._patchForm("notification", { notify_name: e.target.value })}
          ></rubise-textfield>
          <label class="field">
            <span>${this._t("setupWizard.fields.notificationLanguage")}</span>
            <select .value=${f.language || this.language || "en"} @change=${(e) => this._patchForm("notification", { language: e.target.value })}>
              ${languages.length ? languages.map((lang) => html`
                <option value=${lang.id || lang.value} ?selected=${String(lang.id || lang.value) === String(f.language || this.language || "en")}>${lang.label || lang.nativeLabel || lang.id}</option>
              `) : html`<option value=${this.language || "en"} ?selected=${String(this.language || "en") === String(f.language || this.language || "en")}>${this.language || "en"}</option>`}
            </select>
          </label>
        </div>
        <div class="toggle-row">
          <div class="field-copy">
            <div class="field-label">${this._t("setupWizard.fields.targetEnabled")}</div>
            <div class="muted">${this._t("setupWizard.direct.notifications.targetEnabledHelp")}</div>
          </div>
          <ha-switch .checked=${f.notify_enabled !== false} @change=${(e) => this._patchForm("notification", { notify_enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="actions">
          <rubise-button raised ?disabled=${this._loading} @click=${() => this._saveNotifyDevice()}>${this._t("setupWizard.actions.saveNotifyTarget")}</rubise-button>
          <rubise-button outlined @click=${() => this._navigate("notifications")}>${this._t("setupWizard.actions.openNotifications")}</rubise-button>
        </div>
      </div>
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.notifications.groupTitle")}</div>
        <div class="field-grid">
          <rubise-textfield
            label=${this._t("setupWizard.fields.groupName")}
            .value=${f.group_name || ""}
            @input=${(e) => this._patchForm("notification", { group_name: e.target.value })}
          ></rubise-textfield>
        </div>
        <div class="chip-row">
          ${devices.length ? devices.map(([id, dev]) => html`
            <button
              class=${`chip ${(f.group_devices || []).includes(id) ? "selected" : ""}`}
              @click=${() => this._toggleNotificationGroupDevice(id)}
            >
              ${dev.name || id}
            </button>
          `) : html`<span class="muted">${this._t("setupWizard.empty.noNotificationTargets")}</span>`}
        </div>
        <div class="muted" style="margin-top:8px">
          ${groups.length ? this._t("setupWizard.direct.notifications.groupsExisting", { count: groups.length }) : this._t("setupWizard.direct.notifications.groupsEmpty")}
        </div>
        <div class="actions">
          <rubise-button raised ?disabled=${this._loading || !devices.length} @click=${() => this._saveNotificationGroup()}>${this._t("setupWizard.actions.saveNotificationGroup")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderNotificationTest() {
    const options = this._targetOptions();
    this._ensureTestTarget();
    const result = this._payload?.state?.notification_test || this._payload?.readiness?.notification_test?.details;
    return html`
      ${this._renderReadiness("notification_test")}
      <div class="test-card">
        <div class="field-grid">
          <label class="field">
            <span>${this._t("setupWizard.fields.testTarget")}</span>
            <select .value=${this._testTarget} @change=${(e) => { this._testTarget = e.target.value; }}>
              ${options.length ? options.map((item) => html`
                <option value=${`${item.type}:${item.id}`} ?selected=${String(`${item.type}:${item.id}`) === String(this._testTarget)} ?disabled=${item.disabled}>${item.label}</option>
              `) : html`<option value="">${this._t("setupWizard.empty.noNotificationTargets")}</option>`}
            </select>
          </label>
          <label class="field">
            <span>${this._t("setupWizard.fields.severity")}</span>
            <select .value=${this._testSeverity} @change=${(e) => { this._testSeverity = e.target.value; }}>
              ${SEVERITIES.map((severity) => html`
                <option value=${severity} ?selected=${String(severity) === String(this._testSeverity)}>${this._t(`severity.${severity}`)}</option>
              `)}
            </select>
          </label>
          <div class="actions">
            <rubise-button raised ?disabled=${!options.length || this._loading} @click=${() => this._sendNotificationTest()}>
              ${this._t("setupWizard.actions.sendTestNotification")}
            </rubise-button>
            <rubise-button outlined @click=${() => this._navigate("notifications")}>
              ${this._t("setupWizard.actions.openNotifications")}
            </rubise-button>
          </div>
        </div>
        <div class="muted" style="margin-top:10px">
          ${result?.tested_at
            ? this._t("setupWizard.testResult", {
                status: result.ok ? this._t("setupWizard.status.ready") : this._t("setupWizard.status.warning"),
                time: this._formatTimestamp(result.tested_at),
              })
            : this._t("setupWizard.steps.notification_test.helper")}
        </div>
      </div>
    `;
  }

  _renderBehaviorSelect(labelKey, formKey, value) {
    return html`
      <label class="field">
        <span>${this._t(labelKey)}</span>
        <select .value=${value} @change=${(e) => this._patchForm("sos", { [formKey]: e.target.value })}>
          ${SOS_BEHAVIORS.map((behavior) => html`
            <option value=${behavior} ?selected=${String(behavior) === String(value)}>${this._behaviorLabel(behavior)}</option>
          `)}
        </select>
      </label>
    `;
  }

  _renderSosDuress() {
    const f = this._forms?.sos || {};
    const sos = this._sosConfig();
    const duressDefault = sos.default_duress_pin_label || "••••••";
    const sosDefault = sos.default_sos_pin_label || "••••••";
    const showDefaultWarning = (
      (f.duress_pin_enabled !== false && sos.duress_pin_is_default)
      || (!!f.sos_pin_enabled && sos.sos_pin_is_default)
    );
    return html`
      ${this._renderReadiness("sos")}
      <div class="setup-card">
        <div class="inline-note">${this._t("setupWizard.sos.explanation")}</div>
        <div class="toggle-row">
          <div class="field-copy">
            <div class="field-label">${this._t("setupWizard.fields.sosEnabled")}</div>
            <div class="muted">${this._t("setupWizard.sos.enabledHelp")}</div>
          </div>
          <ha-switch .checked=${!!f.enabled} @change=${(e) => this._patchForm("sos", { enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="sos-pin-summary">
          <div class="toggle-row">
            <div class="field-copy">
              <div class="field-label">${this._t("sos.pins.duressTitle")}</div>
              <div class="muted">${this._t("setupWizard.sos.duressPinHelp", { pin: duressDefault })}</div>
            </div>
            <div class="actions">
              <ha-switch
                .checked=${f.duress_pin_enabled !== false}
                @change=${(e) => this._patchForm("sos", { duress_pin_enabled: e.target.checked })}
              ></ha-switch>
              <rubise-button outlined @click=${() => this._navigate("sos")}>${this._t("setupWizard.actions.openSos")}</rubise-button>
            </div>
          </div>
          <div class="toggle-row">
            <div class="field-copy">
              <div class="field-label">${this._t("sos.pins.sosTitle")}</div>
              <div class="muted">${this._t("setupWizard.sos.sosPinHelp", { pin: sosDefault })}</div>
            </div>
            <div class="actions">
              <ha-switch
                .checked=${!!f.sos_pin_enabled}
                @change=${(e) => this._patchForm("sos", { sos_pin_enabled: e.target.checked })}
              ></ha-switch>
              <rubise-button outlined @click=${() => this._navigate("sos")}>${this._t("setupWizard.actions.openSos")}</rubise-button>
            </div>
          </div>
        </div>
        ${showDefaultWarning ? html`
          <div class="warning-strip">
            <ha-icon icon="mdi:alert-outline"></ha-icon>
            <div>
              <div>${this._t("setupWizard.sos.defaultPinWarning")}</div>
              <label class="chip" style="margin-top:10px">
                <ha-checkbox
                  .checked=${!!f.confirm_default_pin}
                  @change=${(e) => this._patchForm("sos", { confirm_default_pin: e.target.checked })}
                ></ha-checkbox>
                <span>${this._t("sos.pins.confirmDefaultPin")}</span>
              </label>
            </div>
          </div>
        ` : ""}
        <div class="guided-form-grid">
          ${this._renderBehaviorSelect("setupWizard.fields.defaultDuressBehavior", "duress_behavior", f.duress_behavior || "silent_duress")}
          ${this._renderBehaviorSelect("setupWizard.fields.defaultSosBehavior", "sos_behavior", f.sos_behavior || "loud_panic")}
          <rubise-textfield
            label=${this._t("setupWizard.fields.adminPin")}
            type="password"
            autocomplete="current-password"
            helper=${this._t("setupWizard.sos.adminPinHelp")}
            .value=${f.admin_pin || ""}
            @input=${(e) => this._patchForm("sos", { admin_pin: e.target.value })}
          ></rubise-textfield>
        </div>
        <div class="behavior-guide">
          <div class="section-title">${this._t("setupWizard.sos.behaviorGuide")}</div>
          ${SOS_BEHAVIORS.map((behavior) => html`
            <div class="behavior-card">
              <div class="list-title">${this._behaviorLabel(behavior)}</div>
              <div class="muted">${this._behaviorDescription(behavior)}</div>
            </div>
          `)}
        </div>
        <div class="inline-note">${this._sosNotificationTargetSummary()}</div>
        <div class="actions">
          <rubise-button raised ?disabled=${this._loading} @click=${() => this._saveSosBasics()}>${this._t("setupWizard.actions.saveSos")}</rubise-button>
          <rubise-button outlined @click=${() => this._navigate("sos")}>${this._t("setupWizard.actions.openSos")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderHistoryCard() {
    const f = this._forms?.history || {};
    return html`
      ${this._renderReadiness("history_card")}
      <div class="setup-card">
        <div class="inline-note">${this._t("setupWizard.direct.history.explanation")}</div>
        <div class="toggle-row">
          <div class="field-copy">
            <div class="field-label">${this._t("setupWizard.fields.historyPanel")}</div>
            <div class="muted">${this._t("setupWizard.direct.history.historyHelp")}</div>
          </div>
          <ha-switch .checked=${f.history_panel_enabled === true} @change=${(e) => this._patchForm("history", { history_panel_enabled: e.target.checked })}></ha-switch>
        </div>
        <rubise-textfield
          label=${this._t("setupWizard.fields.cardResourceUrl")}
          helper=${this._t("setupWizard.direct.history.cardHelp")}
          .value=${f.resource_url || ""}
          @input=${(e) => this._patchForm("history", { resource_url: e.target.value })}
        ></rubise-textfield>
        <div class="actions">
          <rubise-button raised ?disabled=${this._loading} @click=${() => this._saveHistoryCard()}>${this._t("setupWizard.actions.saveHistoryCard")}</rubise-button>
          <rubise-button outlined @click=${() => this._navigate("alarm_card")}>${this._t("setupWizard.actions.openAlarmCard")}</rubise-button>
          ${this._historyAvailable() ? html`
            <rubise-button outlined @click=${() => this._openHistory()}>${this._t("setupWizard.actions.openHistory")}</rubise-button>
          ` : ""}
        </div>
      </div>
    `;
  }

  _optionalTabStatus(tab) {
    const cfg = this._cfg();
    const reviewed = Boolean(this._reviewedTabs()[tab]);
    let configured = false;
    let available = true;
    let detailKey = "setupWizard.review.optionalDetails.available";
    if (tab === "sensors") {
      const sensors = this._managedSensorEntries().length;
      configured = sensors > 0;
      detailKey = configured ? "setupWizard.review.optionalDetails.configured" : "setupWizard.review.optionalDetails.notConfigured";
    } else if (tab === "sensor_alerts") {
      const rules = cfg.sensor_manager?.sensor_alert_rules || cfg.sensor_alerts?.rules || cfg.sensor_manager?.alert_rules || [];
      configured = Array.isArray(rules) ? rules.length > 0 : Object.keys(rules || {}).length > 0;
      detailKey = configured ? "setupWizard.review.optionalDetails.configured" : "setupWizard.review.optionalDetails.notConfigured";
    } else if (tab === "recipes") {
      const recipes = cfg.sensor_manager?.recipes || {};
      const count = [
        ...(recipes.alarm_reactions || []),
        ...(recipes.action_schedules || []),
        ...(recipes.vacation_schedules || []),
        ...(recipes.alarm_schedules || []),
      ].length;
      configured = count > 0;
      detailKey = configured ? "setupWizard.review.optionalDetails.configured" : "setupWizard.review.optionalDetails.notConfigured";
    } else if (tab === "rf_bridge") {
      const rf = cfg.rf_bridge || {};
      configured = !!rf.enabled || Number(rf.paired_count || rf.paired_sensors || rf.paired || 0) > 0;
      available = !!rf.enabled || configured || rf.available !== false;
      detailKey = configured ? "setupWizard.review.optionalDetails.configured" : (available ? "setupWizard.review.optionalDetails.available" : "setupWizard.review.optionalDetails.disabled");
    } else if (tab === "mqtt_manager") {
      configured = !!cfg.mqtt?.enabled;
      available = cfg.mqtt_status?.available !== false || configured;
      detailKey = configured ? "setupWizard.review.optionalDetails.configured" : (available ? "setupWizard.review.optionalDetails.available" : "setupWizard.review.optionalDetails.disabled");
    } else if (tab === "esphome_manager") {
      const devices = cfg.esphome_manager?.devices || {};
      configured = Object.keys(devices || {}).length > 0;
      available = cfg.esphome_manager !== undefined;
      detailKey = configured ? "setupWizard.review.optionalDetails.configured" : (available ? "setupWizard.review.optionalDetails.available" : "setupWizard.review.optionalDetails.disabled");
    }
    const status = configured ? "configured" : reviewed ? "reviewed" : available ? "notReviewed" : "disabled";
    return { status, detailKey };
  }

  _renderOptionalReviewCard(tab) {
    const { status, detailKey } = this._optionalTabStatus(tab);
    return html`
      <div class="optional-card">
        <div>
          <div class="list-title">${this._t(`setupWizard.review.tabs.${tab}.title`)}</div>
          <div class="muted">${this._t(`setupWizard.review.tabs.${tab}.description`)}</div>
          <div class="review-meta">
            <span class="badge ${status === "disabled" ? "optional" : status === "notReviewed" ? "warning" : "ready"}">
              ${this._t(`setupWizard.review.status.${status}`)}
            </span>
            <span class="muted">${this._t(detailKey)}</span>
          </div>
        </div>
        <div class="actions">
          <rubise-button outlined @click=${() => this._markReviewedTab(tab, true)}>
            ${this._t("setupWizard.actions.openTab")}
          </rubise-button>
          <rubise-button outlined @click=${() => this._markReviewedTab(tab, false)}>
            ${this._t("setupWizard.actions.markReviewed")}
          </rubise-button>
        </div>
      </div>
    `;
  }


  _renderMobile() {
    const companions = this._companionNotifyDevices();
    const pending = this._pendingMobileRegistrations();
    const active = this._activeMobileRegistrations();
    return html`
      ${this._renderReadiness("mobile")}
      <div class="inline-note">${this._t("setupWizard.direct.mobile.explanation")}</div>
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.mobile.statusTitle")}</div>
        <div class="details">
          ${this._renderMetric("companion_devices", companions.length)}
          ${this._renderMetric("pending_registrations", pending.length)}
          ${this._renderMetric("active_registrations", active.length)}
        </div>
        ${companions.length ? this._renderExistingList("setupWizard.lists.companionTargets", companions.map(([id, device]) => ({
          title: device.name || id,
          meta: id,
          badge: device.enabled === false ? this._t("common.disabled") : this._t("common.enabled"),
          badgeClass: device.enabled === false ? "warning" : "ready",
        }))) : html`<div class="muted">${this._t("setupWizard.direct.mobile.empty")}</div>`}
        ${pending.length ? html`
          <div class="warning-strip" style="margin-top:12px">
            <ha-icon icon="mdi:cellphone-arrow-down"></ha-icon>
            <div>${this._t("setupWizard.direct.mobile.pendingHelp", { count: pending.length })}</div>
          </div>
        ` : ""}
        <div class="muted" style="margin-top:12px">${this._t("setupWizard.direct.mobile.helper")}</div>
        <div class="actions">
          <rubise-button raised @click=${() => this._navigate("devices", { section: "mobile" })}>
            ${this._t("setupWizard.actions.openMobileDevices")}
          </rubise-button>
          <rubise-button outlined @click=${() => this._navigate("users")}>
            ${this._t("setupWizard.actions.openUsers")}
          </rubise-button>
        </div>
      </div>
    `;
  }

  _renderDevicesStep() {
    const cameras = this._managedCameras();
    const actions = this._actionTargets();
    const companions = this._companionNotifyDevices();
    return html`
      ${this._renderReadiness("devices")}
      <div class="inline-note">${this._t("setupWizard.direct.devices.explanation")}</div>
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.devices.hubTitle")}</div>
        <div class="muted">${this._t("setupWizard.direct.devices.hubBody")}</div>
        <div class="details" style="margin-top:12px">
          ${this._renderMetric("companion_devices", companions.length)}
          ${this._renderMetric("managed_cameras", cameras.length)}
          ${this._renderMetric("action_targets", actions.length)}
        </div>
      </div>
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.devices.camerasTitle")}</div>
        <div class="muted">${this._t("setupWizard.direct.devices.camerasBody")}</div>
        ${cameras.length ? this._renderExistingList("setupWizard.lists.cameras", cameras.map(([id, camera]) => ({
          title: camera.name || id,
          meta: camera.source_kind || camera.lifecycle || id,
          badge: camera.lifecycle === "managed" ? this._t("common.enabled") : (camera.lifecycle || this._t("setupWizard.status.optional")),
          badgeClass: camera.lifecycle === "managed" ? "ready" : "optional",
        }))) : html`<div class="muted" style="margin-top:8px">${this._t("setupWizard.direct.devices.camerasEmpty")}</div>`}
        <div class="actions">
          <rubise-button raised @click=${() => this._navigate("devices", { section: "cameras" })}>
            ${this._t("setupWizard.actions.openCameras")}
          </rubise-button>
          <rubise-button outlined @click=${() => this._navigate("devices", { section: "outputs" })}>
            ${this._t("setupWizard.actions.openAlarmActions")}
          </rubise-button>
          <rubise-button outlined @click=${() => this._navigate("devices")}>
            ${this._t("setupWizard.actions.openDevices")}
          </rubise-button>
        </div>
      </div>
    `;
  }

  _renderSensorsGuide() {
    const sensors = this._managedSensorEntries().length;
    return html`
      ${this._renderReadiness("sensors_guide")}
      <div class="helper-card">
        <div class="step-title">${this._t("setupWizard.direct.sensorsGuide.title")}</div>
        <div class="description">${this._t("setupWizard.direct.sensorsGuide.description")}</div>
        <div class="details">
          ${this._renderMetric("managed", sensors)}
        </div>
      </div>
      <div class="setup-card">
        <div class="section-title">${this._t("setupWizard.direct.sensorsGuide.pathsTitle")}</div>
        <div class="review-grid">
          ${["sensors", "rf_bridge", "mqtt_manager", "esphome_manager", "cameras"].map((key) => html`
            <div class="tab-info-card">
              <div class="list-title">${this._t(`setupWizard.direct.sensorsGuide.paths.${key}.title`)}</div>
              <div class="muted">${this._t(`setupWizard.direct.sensorsGuide.paths.${key}.body`)}</div>
            </div>
          `)}
        </div>
        <div class="inline-note" style="margin-top:12px">${this._t("setupWizard.direct.sensorsGuide.assignReminder")}</div>
        <div class="actions">
          <rubise-button raised @click=${() => this._navigate("sensors")}>${this._t("setupWizard.actions.openSensors")}</rubise-button>
          <rubise-button outlined @click=${() => this._navigate("rf_bridge")}>${this._t("setupWizard.actions.openRfBridge")}</rubise-button>
          <rubise-button outlined @click=${() => this._navigate("mqtt_manager")}>${this._t("setupWizard.actions.openMqttManager")}</rubise-button>
          <rubise-button outlined @click=${() => this._navigate("esphome_manager")}>${this._t("setupWizard.actions.openEsphomeManager")}</rubise-button>
          <rubise-button outlined @click=${() => this._navigate("devices", { section: "cameras" })}>${this._t("setupWizard.actions.openCameras")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderReview() {
    return html`
      <div class="review-section">
        <div class="section-title">${this._t("setupWizard.review.coreTitle")}</div>
        <div class="readiness-grid">
          ${CORE_REVIEW_STEPS.map((stepId) => this._renderReadiness(stepId, true))}
        </div>
      </div>
      <div class="helper-card">
        <div class="step-title">${this._t(`setupWizard.overall.${this._payload?.summary?.overall_status || "warning"}.title`)}</div>
        <div class="muted">${this._t(`setupWizard.overall.${this._payload?.summary?.overall_status || "warning"}.description`)}</div>
      </div>
      <div class="review-section">
        <div>
          <div class="section-title">${this._t("setupWizard.review.optionalTitle")}</div>
          <div class="muted">${this._t("setupWizard.review.optionalDescription")}</div>
        </div>
        <div class="review-grid">
          ${OPTIONAL_REVIEW_TABS.map((tab) => this._renderOptionalReviewCard(tab))}
        </div>
      </div>
      <div class="review-section">
        <div>
          <div class="section-title">${this._t("setupWizard.review.tabGuideTitle")}</div>
          <div class="muted">${this._t("setupWizard.review.tabGuideDescription")}</div>
        </div>
        <div class="review-grid">
          ${TAB_DESCRIPTION_IDS.map((tab) => html`
            <div class="tab-info-card">
              <div class="list-title">${this._t(`setupWizard.review.tabs.${tab}.title`)}</div>
              <div class="muted">${this._t(`setupWizard.review.tabs.${tab}.description`)}</div>
            </div>
          `)}
        </div>
      </div>
    `;
  }

  _renderStepBody(step) {
    this._ensureForms();
    const renderers = {
      welcome: () => this._renderWelcome(),
      users: () => this._renderUsers(),
      zones: () => this._renderZones(),
      modes: () => this._renderModes(),
      notifications: () => this._renderNotifications(),
      mobile: () => this._renderMobile(),
      notification_test: () => this._renderNotificationTest(),
      sos: () => this._renderSosDuress(),
      history_card: () => this._renderHistoryCard(),
      devices: () => this._renderDevicesStep(),
      sensors_guide: () => this._renderSensorsGuide(),
      review: () => this._renderReview(),
    };
    return html`
      ${renderers[step.id]?.() || ""}
      ${!["welcome", "review", "mobile", "devices", "sensors_guide", "notification_test"].includes(step.id) ? html`
        <div class="actions">
          <rubise-button outlined @click=${() => this._navigate(step.tab)}>
            ${this._t(`setupWizard.actions.${step.actionKey}`)}
          </rubise-button>
        </div>
      ` : ""}
    `;
  }

  render() {
    if (!this.open) return html``;
    const step = this._currentStep();
    return html`
      <div class="backdrop" @click=${() => this._close()}></div>
      <section class="panel" role="dialog" aria-modal="true" aria-label=${this._t("setupWizard.title")}>
        <div class="header">
          <div>
            <div class="header-icon" aria-hidden="true">${heartguard(html)}</div>
            <div class="header-copy">
              <div class="title">${this._t("setupWizard.title")}</div>
              <div class="description">${this._t("setupWizard.description")}</div>
            </div>
          </div>
          <rubise-button outlined @click=${() => this._close()}>${this._t("setupWizard.exit")}</rubise-button>
        </div>
        <div class="step-strip" role="tablist">
          ${STEPS.map((item, index) => html`
            <button
              type="button"
              role="tab"
              class=${`step-dot ${index === this._stepIndex ? "active" : ""} ${index < this._stepIndex ? "done" : ""}`}
              data-step=${index + 1}
              aria-selected=${index === this._stepIndex ? "true" : "false"}
              @click=${() => { void this._openStep(index); }}
            >
              ${this._t(`setupWizard.steps.${stepTextId(item.id)}.short`)}
            </button>
          `)}
        </div>
        <div class="content">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          ${this._savedMessage ? html`<div class="inline-note success-note">${this._savedMessage}</div>` : ""}
          <div class="step-head">
            <div class="step-icon"><ha-icon icon=${step.icon}></ha-icon></div>
            <div>
              <div class="muted">${this._t("setupWizard.stepProgress", { current: this._stepIndex + 1, total: STEPS.length })}</div>
              <div class="step-title">${this._t(`setupWizard.steps.${stepTextId(step.id)}.title`)}</div>
              <div class="description">${this._t(`setupWizard.steps.${stepTextId(step.id)}.description`)}</div>
            </div>
          </div>
          ${this._loading && !this._payload ? html`<div class="readiness-card">${this._t("setupWizard.loading")}</div>` : this._renderStepBody(step)}
        </div>
        <div class="footer">
          <div class="muted">
            ${this._payload?.state?.completed_at
              ? this._t("setupWizard.lastCompleted", { time: this._formatTimestamp(this._payload.state.completed_at) })
              : this._t("setupWizard.notCompleted")}
          </div>
          <div class="actions">
            <rubise-button outlined ?disabled=${this._stepIndex === 0 || this._loading} @click=${() => this._back()}>
              ${this._t("setupWizard.back")}
            </rubise-button>
            ${step.id !== "review" ? html`
              <rubise-button outlined ?disabled=${this._loading} @click=${() => this._skip()}>
                ${this._t("setupWizard.skip")}
              </rubise-button>
              <rubise-button raised ?disabled=${this._loading} @click=${() => this._next()}>
                ${this._t("setupWizard.next")}
              </rubise-button>
            ` : html`
              <rubise-button outlined ?disabled=${this._loading} @click=${() => this._navigate("overview")}>
                ${this._t("setupWizard.actions.openOverview")}
              </rubise-button>
              <rubise-button raised ?disabled=${this._loading} @click=${() => this._finish()}>
                ${this._t("setupWizard.finish")}
              </rubise-button>
            `}
          </div>
        </div>
      </section>
    `;
  }
}

if (!customElements.get("ha-alarm-setup-wizard")) {
  customElements.define("ha-alarm-setup-wizard", HomeAlarmSetupWizard);
}
