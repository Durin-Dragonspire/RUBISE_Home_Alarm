export {};

import "./rubise_button.js?v=5";
import { findAlarmEntityId, getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();

const OVERVIEW_CARD_LIMITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const OVERVIEW_CARD_SIZE_PRESETS = [50, 75, 90, 100, 110, 120, 150, 200, 250];
const OVERVIEW_CARD_KEYPAD_MODES = ["auto", "always", "hidden"];
const OVERVIEW_CARD_KEYPAD_BUTTON_SIZES = ["auto", "small", "medium", "large", "xl"];
const OVERVIEW_CARD_KEYPAD_DENSITIES = ["compact", "balanced", "comfortable"];
const OVERVIEW_CARD_LAYOUTS = ["auto", "compact", "standard", "monitor", "wall_panel"];
const OVERVIEW_CARD_PIN_PROMPTS = ["system", "always", "on_reject"];
const OVERVIEW_CARD_THEMES = ["rubise", "merlot", "blue", "noir", "red", "gold", "green", "pink"];
const OVERVIEW_CARD_GLOW_LEVELS = ["off", "soft", "full"];
const OVERVIEW_LAYOUT_DEFAULTS = {
  compact: { active_sensor_limit: 0, recent_activity_limit: 0, keypad_mode: "auto", keypad_density: "compact" },
  standard: { active_sensor_limit: 0, recent_activity_limit: 1, keypad_mode: "always", keypad_density: "balanced" },
  monitor: { active_sensor_limit: 5, recent_activity_limit: 5, keypad_mode: "auto", keypad_density: "compact" },
  wall_panel: { active_sensor_limit: 3, recent_activity_limit: 3, keypad_mode: "always", keypad_density: "comfortable" },
  auto: { active_sensor_limit: 0, recent_activity_limit: 1, keypad_mode: "always", keypad_density: "balanced" },
};
const DEFAULT_OVERVIEW_CARD = {
  size: 100,
  active_sensor_limit: 0,
  recent_activity_limit: 1,
  keypad_mode: "always",
  pin_prompt_arm: "system",
  pin_prompt_disarm: "system",
  fast_feedback: true,
  pin_takeover_enabled: true,
  pin_takeover_timeout: 30,
  keypad_button_size: "auto",
  keypad_density: "balanced",
  theme: "rubise",
  match_theme_elements: true,
  show_header_icon: true,
  theme_glow: "soft",
  show_sensor_source: true,
  show_sensor_duration: true,
  layout: "standard",
  show_sos_incidents: true,
  show_duress_incidents: false,
  show_sos_button: false,
  sos_button_hold_seconds: 3,
  show_sos_acknowledge: true,
  show_sos_clear: true,
};

function normalizeOverviewLimit(value, fallback = 3) {
  const parsed = Number(value);
  if (!Number.isInteger(parsed)) return fallback;
  return Math.min(10, Math.max(0, parsed));
}

function normalizeOverviewSize(value, fallback = 100) {
  if (typeof value === "boolean") return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  const clamped = Math.min(250, Math.max(50, parsed));
  return Number(clamped.toFixed(2));
}

function normalizeOverviewChoice(value, allowed, fallback) {
  const normalized = String(value || "").trim().toLowerCase();
  return allowed.includes(normalized) ? normalized : fallback;
}

class HomeAlarmCardSettings extends LitElement {
  static properties = {
    hass:                    { attribute: false },
    config:                  { attribute: false },
    t:                       { attribute: false },
    language:                { attribute: false },
    clockFormat:             { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _smartCardStatus:        { state: true },
    _smartCardBusy:          { state: true },
    _smartCardMessage:       { state: true },
    _smartCardStatusLoaded:  { state: true },
    _smartCardStatusLoading: { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; }
    :host *, :host *::before, :host *::after { box-sizing: border-box; }
    ha-card {
      display: block;
      margin-bottom: var(--rubise-space-4);
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      overflow: hidden;
    }

    /* ── Page header ────────────────────────────────────────── */

    /* ── Cards ──────────────────────────────────────────────── */
    .section-title {
      font: var(--rubise-font-card-title);
      color: var(--rubise-text);
      padding: var(--rubise-space-4) var(--rubise-space-5) 2px;
    }
    .card-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      padding-right: var(--rubise-space-5);
      min-width: 0;
    }
    .card-head .section-title { padding-right: 0; }
    .card-head .status-pill { margin-top: var(--rubise-space-4); }
    .card-intro {
      display: grid;
      gap: 4px;
      padding: 6px var(--rubise-space-5) var(--rubise-space-3);
    }
    .field-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border-soft);
      gap: var(--rubise-space-4);
      min-width: 0;
    }
    .field-row > div:first-child { min-width: 0; flex: 1; display: grid; gap: 2px; }
    .field-label { font: var(--rubise-font-label); color: var(--rubise-text); }
    .field-desc  { font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .info-key {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .info-value { font: var(--rubise-font-meta); color: var(--rubise-text); }
    .status-pill {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      padding: 2px 10px;
      border-radius: var(--rubise-radius-pill);
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
      white-space: nowrap;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      flex: 0 0 auto;
    }
    .status-pill.success { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .warning-row {
      margin: 0 var(--rubise-space-5) var(--rubise-space-3);
      padding: 10px 14px;
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-warning-tint);
      color: var(--rubise-warning-text);
      font: var(--rubise-font-meta);
      font-weight: 500;
    }
    .button-row {
      display: flex;
      gap: var(--rubise-space-2);
      align-items: center;
      flex-wrap: wrap;
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      background: var(--rubise-surface-inset);
    }
    select.ha-select { min-width: 190px; }
    .ha-input {
      width: 110px;
      min-height: 42px;
      background: var(--rubise-surface-2);
      color: var(--rubise-text);
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      padding: 8px 12px;
      font: inherit;
      font-size: 14px;
      text-align: right;
    }
    .ha-input:focus {
      outline: none;
      border-color: var(--rubise-accent);
      box-shadow: 0 0 0 1px var(--rubise-accent);
    }
    .setup-profile-title {
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
    }
    .resource-card {
      margin: 0 var(--rubise-space-5) var(--rubise-space-4);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-radius: var(--rubise-radius-sm);
      border: 1px solid var(--rubise-border-soft);
      background: var(--rubise-surface-inset);
      display: grid;
      gap: 6px;
    }
    .resource-url {
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 12.5px;
      word-break: break-word;
      color: var(--rubise-text);
    }

    /* ── Collapsible sections ───────────────────────────────── */
    .manual-details,
    .advanced-details { min-width: 0; }
    .advanced-details {
      margin-bottom: var(--rubise-space-4);
      border-radius: var(--rubise-radius-lg);
      overflow: hidden;
      background: var(--rubise-surface);
    }
    .manual-details summary,
    .advanced-details summary {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-3);
      cursor: pointer;
      list-style: none;
      padding: var(--rubise-space-4) var(--rubise-space-5);
      transition: background var(--rubise-transition);
    }
    .manual-details summary:hover,
    .advanced-details summary:hover { background: var(--rubise-surface-inset); }
    .manual-details summary:focus-visible,
    .advanced-details summary:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--rubise-accent); }
    .manual-details summary::-webkit-details-marker,
    .advanced-details summary::-webkit-details-marker { display: none; }
    .summary-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }
    .summary-icon ha-icon { --mdc-icon-size: 20px; }
    .summary-copy { min-width: 0; display: grid; gap: 2px; }
    .summary-chevron {
      --mdc-icon-size: 22px;
      color: var(--rubise-text-3);
      transition: transform var(--rubise-transition);
    }
    details[open] > summary .summary-chevron { transform: rotate(180deg); }
    .manual-content {
      border-top: 1px solid var(--rubise-border);
      padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5);
      display: grid;
      gap: var(--rubise-space-3);
    }
    .manual-block {
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-radius: var(--rubise-radius-md);
      border: 1px solid var(--rubise-border-soft);
      background: var(--rubise-surface-inset);
      display: grid;
      gap: var(--rubise-space-2);
      min-width: 0;
    }
    .manual-block-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
    }
    .manual-code {
      margin: 0;
      padding: var(--rubise-space-3);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      border: 1px solid var(--rubise-border-soft);
      white-space: pre-wrap;
      word-break: break-word;
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 12px;
      line-height: 1.5;
      color: var(--rubise-text);
    }
    .advanced-content {
      border-top: 1px solid var(--rubise-border);
      padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-2);
      background: var(--rubise-surface-inset);
    }
    .changed-pill { margin-left: var(--rubise-space-2); vertical-align: middle; }
    .advanced-note {
      margin-bottom: var(--rubise-space-4);
      padding: 10px 14px;
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .advanced-content ha-card {
      border: 1px solid var(--rubise-border-soft);
      box-shadow: none;
    }
    @media (max-width: 640px) {
      .section-title, .card-intro, .resource-card, .warning-row, .button-row,
      .manual-details summary, .advanced-details summary, .manual-content, .advanced-content { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .resource-card, .warning-row { margin-left: var(--rubise-space-4); margin-right: var(--rubise-space-4); }
      .card-head { padding-right: var(--rubise-space-4); }
      .field-row { flex-direction: column; align-items: stretch; padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      select.ha-select, .ha-input { width: 100%; min-width: 0; }
    }

  `);

  shouldUpdate(changed) {
    return !(changed.size === 1 && changed.has("hass") && this._smartCardStatusLoaded);
  }

  updated(changed) {
    if (
      changed.has("hass") &&
      this.hass &&
      !this._smartCardStatusLoaded &&
      !this._smartCardStatusLoading
    ) {
      this._loadSmartCardStatus({ initial: true });
    }
  }

  _dispatch(section, data) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true,
      composed: true,
      detail: { section, data },
    }));
  }

  _overviewCardSettings() {
    const raw = this.config?.ui?.overview_card;
    const settings = raw && typeof raw === "object" ? raw : {};
    return {
      ...DEFAULT_OVERVIEW_CARD,
      ...settings,
      size: normalizeOverviewSize(settings.size, DEFAULT_OVERVIEW_CARD.size),
      active_sensor_limit: normalizeOverviewLimit(settings.active_sensor_limit, DEFAULT_OVERVIEW_CARD.active_sensor_limit),
      recent_activity_limit: normalizeOverviewLimit(settings.recent_activity_limit, DEFAULT_OVERVIEW_CARD.recent_activity_limit),
      keypad_mode: normalizeOverviewChoice(settings.keypad_mode, OVERVIEW_CARD_KEYPAD_MODES, DEFAULT_OVERVIEW_CARD.keypad_mode),
      keypad_button_size: normalizeOverviewChoice(settings.keypad_button_size, OVERVIEW_CARD_KEYPAD_BUTTON_SIZES, DEFAULT_OVERVIEW_CARD.keypad_button_size),
      keypad_density: normalizeOverviewChoice(settings.keypad_density, OVERVIEW_CARD_KEYPAD_DENSITIES, DEFAULT_OVERVIEW_CARD.keypad_density),
      layout: normalizeOverviewChoice(settings.layout, OVERVIEW_CARD_LAYOUTS, DEFAULT_OVERVIEW_CARD.layout),
      theme: normalizeOverviewChoice(settings.theme, OVERVIEW_CARD_THEMES, DEFAULT_OVERVIEW_CARD.theme),
      pin_prompt_arm: normalizeOverviewChoice(settings.pin_prompt_arm, OVERVIEW_CARD_PIN_PROMPTS, DEFAULT_OVERVIEW_CARD.pin_prompt_arm),
      pin_prompt_disarm: normalizeOverviewChoice(settings.pin_prompt_disarm, OVERVIEW_CARD_PIN_PROMPTS, DEFAULT_OVERVIEW_CARD.pin_prompt_disarm),
      fast_feedback: settings.fast_feedback !== false,
      pin_takeover_enabled: settings.pin_takeover_enabled !== false,
      pin_takeover_timeout: Math.min(120, Math.max(10, Number.parseInt(settings.pin_takeover_timeout ?? DEFAULT_OVERVIEW_CARD.pin_takeover_timeout, 10) || DEFAULT_OVERVIEW_CARD.pin_takeover_timeout)),
      match_theme_elements: settings.match_theme_elements !== false,
      show_header_icon: settings.show_header_icon !== false,
      theme_glow: settings.theme_glow === true ? "soft" : settings.theme_glow === false ? "off" : normalizeOverviewChoice(settings.theme_glow, OVERVIEW_CARD_GLOW_LEVELS, DEFAULT_OVERVIEW_CARD.theme_glow),
      show_sensor_source: settings.show_sensor_source !== false,
      show_sensor_duration: settings.show_sensor_duration !== false,
      show_sos_incidents: settings.show_sos_incidents !== false,
      show_duress_incidents: settings.show_duress_incidents === true,
      show_sos_button: settings.show_sos_button === true,
      sos_button_hold_seconds: Math.min(10, Math.max(2, Number.parseInt(settings.sos_button_hold_seconds ?? DEFAULT_OVERVIEW_CARD.sos_button_hold_seconds, 10) || DEFAULT_OVERVIEW_CARD.sos_button_hold_seconds)),
      show_sos_acknowledge: settings.show_sos_acknowledge !== false,
      show_sos_clear: settings.show_sos_clear !== false,
    };
  }

  _updateOverviewCard(patch) {
    this._dispatch("ui", { overview_card: patch });
  }

  _updateOverviewLayout(layoutValue) {
    const layout = normalizeOverviewChoice(layoutValue, OVERVIEW_CARD_LAYOUTS, DEFAULT_OVERVIEW_CARD.layout);
    const current = this._overviewCardSettings();
    const currentLayoutDefaults = OVERVIEW_LAYOUT_DEFAULTS[current.layout] || OVERVIEW_LAYOUT_DEFAULTS.standard;
    const nextLayoutDefaults = OVERVIEW_LAYOUT_DEFAULTS[layout] || OVERVIEW_LAYOUT_DEFAULTS.standard;
    const patch = { layout };
    if (current.active_sensor_limit === currentLayoutDefaults.active_sensor_limit) {
      patch.active_sensor_limit = nextLayoutDefaults.active_sensor_limit;
    }
    if (current.recent_activity_limit === currentLayoutDefaults.recent_activity_limit) {
      patch.recent_activity_limit = nextLayoutDefaults.recent_activity_limit;
    }
    if (current.keypad_mode === currentLayoutDefaults.keypad_mode) {
      patch.keypad_mode = nextLayoutDefaults.keypad_mode;
    }
    if (current.keypad_density === currentLayoutDefaults.keypad_density) {
      patch.keypad_density = nextLayoutDefaults.keypad_density;
    }
    this._updateOverviewCard(patch);
  }

  async _loadSmartCardStatus(options = {}) {
    if (!this.hass) return;
    const force = Boolean(options.force);
    const preserveMessage = Boolean(options.preserveMessage);
    const silentBusy = Boolean(options.silentBusy);

    if (this._smartCardStatusLoading) return;
    if (this._smartCardStatusLoaded && !force) return;

    this._smartCardStatusLoading = true;
    if (!silentBusy) this._smartCardBusy = true;
    try {
      this._smartCardStatus = await this.hass.callApi("GET", "home_alarm/smart_card_setup/status");
      this._smartCardStatusLoaded = true;
      if (!preserveMessage) this._smartCardMessage = null;
    } catch (err) {
      this._smartCardStatusLoaded = true;
      this._smartCardMessage = err?.message || "statusFailed";
      this._smartCardStatus = {
        resource: { status: "unknown" },
        manual: {},
        warnings: ["statusFailed"],
      };
    } finally {
      this._smartCardStatusLoading = false;
      if (!silentBusy) this._smartCardBusy = false;
    }
  }

  async _smartCardAction(path, body = {}, messageKey = null) {
    if (!this.hass) return;
    this._smartCardBusy = true;
    try {
      const result = await this.hass.callApi("POST", `home_alarm/smart_card_setup/${path}`, body);
      await this._loadSmartCardStatus({ force: true, preserveMessage: true, silentBusy: true });
      this._smartCardMessage = (result?.ok === false ? result.warnings?.[0] : messageKey) || result?.message || result?.status || "ok";
    } catch (err) {
      this._smartCardMessage = err?.message || "actionFailed";
    } finally {
      this._smartCardBusy = false;
    }
  }

  async _copySmartCardText(text) {
    try {
      await navigator.clipboard.writeText(text || "");
      this._smartCardMessage = "copied";
    } catch (err) {
      this._smartCardMessage = "copyFailed";
    }
  }

  _smartCardKeyPart(value) {
    return String(value || "unknown").replace(/_([a-z])/g, (_, char) => char.toUpperCase());
  }

  _smartCardStatusLabel(area, status) {
    const t = this.t || ((key) => key);
    if (area === "resource" && String(status || "") === "needs_reload") {
      return t("alarmCard.smartSetup.resource.registered");
    }
    const normalized = String(status || "") === "needs_reload"
      ? "reloadRequired"
      : this._smartCardKeyPart(status);
    const key = area === "resource"
      ? `alarmCard.smartSetup.resource.${normalized}`
      : `system.smartCardSetup.${area}.${normalized}`;
    const translated = t(key);
    return translated === key ? String(status || "unknown") : translated;
  }

  _smartCardResultLabel(value) {
    const t = this.t || ((key) => key);
    if (!value) return "";
    const normalized = this._smartCardKeyPart(value);
    const key = `system.smartCardSetup.result.${normalized}`;
    const translated = t(key);
    return translated === key ? String(value) : translated;
  }

  _manualResourceUrl() {
    const status = this._smartCardStatus || {};
    const manual = status.manual || {};
    const resource = status.resource || {};
    return manual.resource_url || resource.url || "/home_alarm_static/card/rubise-alarm-card.js";
  }

  _cardTemplateYaml(template) {
    const entity = findAlarmEntityId(this.hass);
    const templates = {
      standard: [
        "type: custom:rubise-alarm-card",
        `entity: ${entity}`,
        "name: RUBISE Home Alarm",
        "layout: standard",
        "size: 100",
        "theme: auto",
        "match_theme_elements: true",
        "show_header_icon: true",
        "keypad_mode: always",
        "pin_takeover_enabled: true",
        "pin_takeover_timeout: 30",
        "activity_time_format: elapsed",
        "more_view_mode: takeover",
        "active_sensor_limit: 0",
        "recent_activity_limit: 1",
        "fast_feedback: true",
        "show_sensor_source: true",
        "show_sensor_duration: true",
      ],
      mobile: [
        "type: custom:rubise-alarm-card",
        `entity: ${entity}`,
        "name: RUBISE Mobile Alarm",
        "layout: compact",
        "size: 90",
        "theme: auto",
        "match_theme_elements: true",
        "show_header_icon: true",
        "keypad_mode: auto",
        "pin_takeover_enabled: true",
        "pin_takeover_timeout: 30",
        "keypad_button_size: auto",
        "keypad_density: compact",
        "activity_time_format: elapsed",
        "more_view_mode: takeover",
        "active_sensor_limit: 0",
        "recent_activity_limit: 0",
        "fast_feedback: true",
      ],
      wall: [
        "type: custom:rubise-alarm-card",
        `entity: ${entity}`,
        "name: RUBISE Wall Panel",
        "layout: wall",
        "size: 140",
        "theme: blue",
        "match_theme_elements: true",
        "show_header_icon: true",
        "keypad_mode: always",
        "pin_takeover_enabled: true",
        "pin_takeover_timeout: 45",
        "keypad_button_size: large",
        "keypad_density: comfortable",
        "activity_time_format: both",
        "more_view_mode: takeover",
        "active_sensor_limit: 3",
        "recent_activity_limit: 3",
        "fast_feedback: true",
      ],
      monitor: [
        "type: custom:rubise-alarm-card",
        `entity: ${entity}`,
        "name: RUBISE Sensor Monitor",
        "layout: monitor",
        "size: 100",
        "theme: noir",
        "match_theme_elements: true",
        "show_header_icon: true",
        "keypad_mode: auto",
        "pin_takeover_enabled: true",
        "pin_takeover_timeout: 30",
        "keypad_button_size: auto",
        "keypad_density: compact",
        "activity_time_format: clock",
        "more_view_mode: takeover",
        "active_sensor_limit: 8",
        "recent_activity_limit: 8",
        "show_sensor_source: true",
        "show_sensor_duration: true",
      ],
      compatibility: [
        "type: custom:rubise-alarm-card",
        `entity: ${entity}`,
        "name: RUBISE Home Alarm",
        "layout: standard",
        "size: 100",
        "theme: auto",
        "match_theme_elements: true",
        "show_header_icon: true",
        "keypad_mode: always",
        "pin_takeover_enabled: true",
        "activity_time_format: elapsed",
        "more_view_mode: takeover",
        "recent_activity_limit: 1",
        "active_sensor_limit: 0",
      ],
    };
    return `${(templates[template] || templates.standard).join("\n")}\n`;
  }

  _renderTemplates() {
    const t = this.t || ((key) => key);
    const templates = ["standard", "mobile", "wall", "monitor", "compatibility"];
    return html`
      <ha-card>
        <details class="manual-details">
          <summary>
            <div class="summary-icon" aria-hidden="true"><ha-icon icon="mdi:code-braces"></ha-icon></div>
            <div class="summary-copy">
              <div class="setup-profile-title">${t("alarmCard.templates.title")}</div>
              <div class="field-desc">${t("alarmCard.templates.description")}</div>
            </div>
            <ha-icon class="summary-chevron" icon="mdi:chevron-down" aria-hidden="true"></ha-icon>
          </summary>
          <div class="manual-content">
            ${templates.map(template => {
              const yaml = this._cardTemplateYaml(template);
              return html`
                <div class="manual-block">
                  <div class="manual-block-head">
                    <div class="setup-profile-title">${t(`alarmCard.templates.${template}`)}</div>
                    <rubise-button dense outlined @click=${() => this._copySmartCardText(yaml)}>${t("alarmCard.templates.copy")}</rubise-button>
                  </div>
                  <pre class="manual-code">${yaml}</pre>
                </div>
              `;
            })}
          </div>
        </details>
      </ha-card>
    `;
  }

  // Settings are grouped so the everyday ones stay visible and the rest sit in
  // closed sections. Every setting appears exactly once.
  _overviewSectionChanged(overviewCard, keys) {
    const layoutDefaults = OVERVIEW_LAYOUT_DEFAULTS[overviewCard.layout] || OVERVIEW_LAYOUT_DEFAULTS.standard;
    const defaults = { ...DEFAULT_OVERVIEW_CARD, ...layoutDefaults };
    return keys.some(key => overviewCard[key] !== defaults[key]);
  }

  _renderSettingsSection(overviewCard, { icon, title, description, keys }, rows) {
    const t = this.t || ((key) => key);
    const changed = this._overviewSectionChanged(overviewCard, keys);
    return html`
      <details class="advanced-details">
        <summary>
          <div class="summary-icon" aria-hidden="true"><ha-icon icon=${icon}></ha-icon></div>
          <div class="summary-copy">
            <div class="setup-profile-title">${title}${changed ? html` <span class="status-pill changed-pill">${t("overviewCard.editor.changed")}</span>` : ""}</div>
            <div class="field-desc">${description}</div>
          </div>
          <ha-icon class="summary-chevron" icon="mdi:chevron-down" aria-hidden="true"></ha-icon>
        </summary>
        <div class="advanced-content">
          <ha-card>${rows}</ha-card>
        </div>
      </details>
    `;
  }

  _renderGlobalFallback(overviewCard) {
    return html`
      ${this._renderEveryday(overviewCard)}
      ${this._renderAppearanceSection(overviewCard)}
      ${this._renderContentSection(overviewCard)}
      ${this._renderKeypadSection(overviewCard)}
      ${this._renderSosSection(overviewCard)}
    `;
  }

  _renderEveryday(overviewCard) {
    const t = this.t || ((key) => key);
    return html`
      <ha-card>
        <div class="section-title">${t("overviewCard.editor.everyday")}</div>
        <div class="field-row"><div class="field-desc">${t("alarmCard.everyday.description")}</div></div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.theme.label")}</div><div class="field-desc">${t("overviewCard.settings.theme.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ theme: e.target.value })}>
            ${OVERVIEW_CARD_THEMES.map(theme => html`<option value=${theme} ?selected=${overviewCard.theme === theme}>${t(`overviewCard.settings.theme.options.${theme}`)}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.themeGlow.label")}</div><div class="field-desc">${t("overviewCard.settings.themeGlow.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ theme_glow: e.target.value })}>
            ${OVERVIEW_CARD_GLOW_LEVELS.map(level => html`<option value=${level} ?selected=${overviewCard.theme_glow === level}>${t(`overviewCard.settings.themeGlow.options.${level}`)}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.layout.label")}</div><div class="field-desc">${t("overviewCard.settings.layout.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewLayout(e.target.value)}>
            ${OVERVIEW_CARD_LAYOUTS.map(layout => html`<option value=${layout} ?selected=${overviewCard.layout === layout}>${t(`overviewCard.settings.layout.options.${layout === "wall_panel" ? "wallPanel" : layout}`)}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.size.label")}</div><div class="field-desc">${t("overviewCard.settings.size.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ size: Number(e.target.value) })}>
            ${OVERVIEW_CARD_SIZE_PRESETS.includes(overviewCard.size) ? "" : html`<option value=${overviewCard.size} selected>${t("overviewCard.settings.size.percent", { value: overviewCard.size })}</option>`}
            ${OVERVIEW_CARD_SIZE_PRESETS.map(size => html`<option value=${size} ?selected=${overviewCard.size === size}>${t("overviewCard.settings.size.percent", { value: size })}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.keypadMode.label")}</div><div class="field-desc">${t("overviewCard.settings.keypadMode.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ keypad_mode: e.target.value })}>
            ${OVERVIEW_CARD_KEYPAD_MODES.map(mode => html`<option value=${mode} ?selected=${overviewCard.keypad_mode === mode}>${t(`overviewCard.settings.keypadMode.options.${mode}`)}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.recentActivityLimit.label")}</div><div class="field-desc">${t("overviewCard.settings.recentActivityLimit.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ recent_activity_limit: Number(e.target.value) })}>
            ${OVERVIEW_CARD_LIMITS.map(limit => html`<option value=${limit} ?selected=${overviewCard.recent_activity_limit === limit}>${limit}</option>`)}
          </select>
        </div>
      </ha-card>
    `;
  }

  _renderAppearanceSection(overviewCard) {
    const t = this.t || ((key) => key);
    return this._renderSettingsSection(overviewCard, {
      icon: "mdi:palette-outline",
      title: t("overviewCard.editor.appearance"),
      description: t("alarmCard.sections.appearance.description"),
      keys: ["match_theme_elements", "show_header_icon"],
    }, html`
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.matchThemeElements.label")}</div><div class="field-desc">${t("overviewCard.settings.matchThemeElements.description")}</div></div>
          <ha-switch .checked=${overviewCard.match_theme_elements} @change=${e => this._updateOverviewCard({ match_theme_elements: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.showHeaderIcon.label")}</div><div class="field-desc">${t("overviewCard.settings.showHeaderIcon.description")}</div></div>
          <ha-switch .checked=${overviewCard.show_header_icon} @change=${e => this._updateOverviewCard({ show_header_icon: e.target.checked })}></ha-switch>
        </div>
    `);
  }

  _renderContentSection(overviewCard) {
    const t = this.t || ((key) => key);
    return this._renderSettingsSection(overviewCard, {
      icon: "mdi:format-list-bulleted",
      title: t("overviewCard.editor.content"),
      description: t("alarmCard.sections.content.description"),
      keys: ["active_sensor_limit", "show_sensor_source", "show_sensor_duration", "fast_feedback"],
    }, html`
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.activeSensorLimit.label")}</div><div class="field-desc">${t("overviewCard.settings.activeSensorLimit.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ active_sensor_limit: Number(e.target.value) })}>
            ${OVERVIEW_CARD_LIMITS.map(limit => html`<option value=${limit} ?selected=${overviewCard.active_sensor_limit === limit}>${limit}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.showSensorSource.label")}</div></div>
          <ha-switch .checked=${overviewCard.show_sensor_source} @change=${e => this._updateOverviewCard({ show_sensor_source: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.showSensorDuration.label")}</div></div>
          <ha-switch .checked=${overviewCard.show_sensor_duration} @change=${e => this._updateOverviewCard({ show_sensor_duration: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.fastFeedback.label")}</div><div class="field-desc">${t("overviewCard.settings.fastFeedback.description")}</div></div>
          <ha-switch .checked=${overviewCard.fast_feedback} @change=${e => this._updateOverviewCard({ fast_feedback: e.target.checked })}></ha-switch>
        </div>
    `);
  }

  _renderKeypadSection(overviewCard) {
    const t = this.t || ((key) => key);
    return this._renderSettingsSection(overviewCard, {
      icon: "mdi:dialpad",
      title: t("overviewCard.editor.keypadPin"),
      description: t("alarmCard.sections.keypad.description"),
      keys: ["keypad_button_size", "keypad_density", "pin_prompt_arm", "pin_prompt_disarm", "pin_takeover_enabled", "pin_takeover_timeout"],
    }, html`
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.keypadButtonSize.label")}</div><div class="field-desc">${t("overviewCard.settings.keypadButtonSize.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ keypad_button_size: e.target.value })}>
            ${OVERVIEW_CARD_KEYPAD_BUTTON_SIZES.map(size => html`<option value=${size} ?selected=${overviewCard.keypad_button_size === size}>${t(`overviewCard.keypad.size.${size}`)}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.keypadDensity.label")}</div><div class="field-desc">${t("overviewCard.settings.keypadDensity.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ keypad_density: e.target.value })}>
            ${OVERVIEW_CARD_KEYPAD_DENSITIES.map(density => html`<option value=${density} ?selected=${overviewCard.keypad_density === density}>${t(`overviewCard.keypad.density.${density}`)}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.pinPromptArm.label")}</div><div class="field-desc">${t("overviewCard.settings.pinPromptArm.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ pin_prompt_arm: e.target.value })}>
            ${OVERVIEW_CARD_PIN_PROMPTS.map(mode => html`<option value=${mode} ?selected=${overviewCard.pin_prompt_arm === mode}>${t(`overviewCard.settings.pinPrompt.options.${mode === "on_reject" ? "onReject" : mode}`)}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.pinPromptDisarm.label")}</div><div class="field-desc">${t("overviewCard.settings.pinPromptDisarm.description")}</div></div>
          <select class="ha-select" @change=${e => this._updateOverviewCard({ pin_prompt_disarm: e.target.value })}>
            ${OVERVIEW_CARD_PIN_PROMPTS.map(mode => html`<option value=${mode} ?selected=${overviewCard.pin_prompt_disarm === mode}>${t(`overviewCard.settings.pinPrompt.options.${mode === "on_reject" ? "onReject" : mode}`)}</option>`)}
          </select>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.pinTakeoverEnabled.label")}</div><div class="field-desc">${t("overviewCard.settings.pinTakeoverEnabled.description")}</div></div>
          <ha-switch .checked=${overviewCard.pin_takeover_enabled} @change=${e => this._updateOverviewCard({ pin_takeover_enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.pinTakeoverTimeout.label")}</div><div class="field-desc">${t("overviewCard.settings.pinTakeoverTimeout.description")}</div></div>
          <input class="ha-input" type="number" min="10" max="120" step="1" .value=${String(overviewCard.pin_takeover_timeout)} @change=${e => this._updateOverviewCard({ pin_takeover_timeout: Number(e.target.value) })}>
        </div>
    `);
  }

  _renderSosSection(overviewCard) {
    const t = this.t || ((key) => key);
    return this._renderSettingsSection(overviewCard, {
      icon: "mdi:alarm-light-outline",
      title: t("overviewCard.settings.sos.title"),
      description: t("overviewCard.settings.sos.description"),
      keys: ["show_sos_incidents", "show_duress_incidents", "show_sos_acknowledge", "show_sos_clear", "show_sos_button", "sos_button_hold_seconds"],
    }, html`
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.sos.showSosIncidents.label")}</div><div class="field-desc">${t("overviewCard.settings.sos.showSosIncidents.description")}</div></div>
          <ha-switch .checked=${overviewCard.show_sos_incidents} @change=${e => this._updateOverviewCard({ show_sos_incidents: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.sos.showDuressIncidents.label")}</div><div class="field-desc">${t("overviewCard.settings.sos.showDuressIncidents.description")}</div></div>
          <ha-switch .checked=${overviewCard.show_duress_incidents} @change=${e => this._updateOverviewCard({ show_duress_incidents: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.sos.showAcknowledge.label")}</div><div class="field-desc">${t("overviewCard.settings.sos.showAcknowledge.description")}</div></div>
          <ha-switch .checked=${overviewCard.show_sos_acknowledge} @change=${e => this._updateOverviewCard({ show_sos_acknowledge: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.sos.showClear.label")}</div><div class="field-desc">${t("overviewCard.settings.sos.showClear.description")}</div></div>
          <ha-switch .checked=${overviewCard.show_sos_clear} @change=${e => this._updateOverviewCard({ show_sos_clear: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.sos.showButton.label")}</div><div class="field-desc">${t("overviewCard.settings.sos.showButton.description")}</div></div>
          <ha-switch .checked=${overviewCard.show_sos_button} @change=${e => this._updateOverviewCard({ show_sos_button: e.target.checked })}></ha-switch>
        </div>
        <div class="field-row">
          <div><div class="field-label">${t("overviewCard.settings.sos.holdSeconds.label")}</div><div class="field-desc">${t("overviewCard.settings.sos.holdSeconds.description")}</div></div>
          <input class="ha-input" type="number" min="2" max="10" step="1" .value=${String(overviewCard.sos_button_hold_seconds)} @change=${e => this._updateOverviewCard({ sos_button_hold_seconds: Number(e.target.value) })}>
        </div>
    `);
  }

  _renderSmartCardSetup() {
    const t = this.t || ((key) => key);
    const status = this._smartCardStatus || {};
    const resource = status.resource || {};
    const warnings = Array.isArray(status.warnings) ? status.warnings : [];
    const busy = Boolean(this._smartCardBusy);
    const lastResult = typeof status.last_result === "string"
      ? status.last_result
      : status.last_result?.message || status.last_result?.status;
    const messageKey = this._smartCardMessage || lastResult;
    const isRegistrationMessage = ["resourceRegistered", "resource_registered", "registered", "updated"].includes(String(messageKey || ""));
    const message = isRegistrationMessage ? "" : this._smartCardResultLabel(messageKey);
    const resourceUrl = this._manualResourceUrl();
    const installed = Boolean(resource.installed) || ["installed", "needs_reload"].includes(String(resource.status || ""));
    const reloadNeeded = resource.needs_reload === true || String(resource.status || "") === "needs_reload" || ["resourceRegistered", "updated", "registered", "reloadRequired"].includes(this._smartCardMessage);
    const resourceStatusText = installed
      ? t("alarmCard.smartSetup.resource.registered")
      : this._smartCardStatusLabel("resource", resource.status);

    return html`
      <ha-card>
        <div class="card-head">
          <div class="section-title">${t("alarmCard.header.title")}</div>
          <span class="status-pill ${installed ? "success" : ""}">${resourceStatusText}</span>
        </div>
        <div class="card-intro">
          <div class="field-desc">${t("alarmCard.header.description")}</div>
          <div class="field-desc">${t("alarmCard.header.guidance")}</div>
        </div>
        <div class="resource-card">
          <div class="info-key">${t("alarmCard.smartSetup.resource.title")}</div>
          <div class="resource-url">${resourceUrl}</div>
        </div>
        ${message ? html`<div class="warning-row">${message}</div>` : ""}
        ${reloadNeeded ? html`<div class="warning-row">${t("alarmCard.smartSetup.resource.reloadNotice")}</div>` : ""}
        ${warnings.map(warning => html`<div class="warning-row">${this._smartCardResultLabel(warning)}</div>`)}
        <div class="button-row">
          <rubise-button outlined ?disabled=${busy} @click=${() => this._loadSmartCardStatus({ force: true })}>${t("alarmCard.smartSetup.resource.check")}</rubise-button>
          ${installed
            ? html`<span class="info-key">${t("alarmCard.smartSetup.resource.registered")}</span>`
            : html`<rubise-button outlined ?disabled=${busy} @click=${() => this._smartCardAction("register_resource", {}, "resourceRegistered")}>${t("alarmCard.smartSetup.resource.register")}</rubise-button>`}
          <rubise-button outlined @click=${() => this._copySmartCardText(resourceUrl)}>${t("alarmCard.smartSetup.manual.copyResource")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  render() {
    if (!this.config) return html``;
    const overviewCard = this._overviewCardSettings();
    const t = this.t || ((key) => key);
    return html`
      <header class="feature-header">
        <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:credit-card-outline"></ha-icon></div>
        <div class="feature-copy">
          <h1>${t("tabs.alarmCard")}</h1>
          <p class="feature-subtitle">${t("tabs.help.alarmCard")}</p>
        </div>
      </header>
      ${this._renderSmartCardSetup()}
      ${this._renderGlobalFallback(overviewCard)}
      ${this._renderTemplates()}
    `;
  }
}

customElements.define("ha-alarm-card-settings", HomeAlarmCardSettings);
