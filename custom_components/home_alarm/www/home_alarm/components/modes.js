export {};

import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";
import "./context_help_button.js?v=6";
import "./context_help_dialog.js?v=15";

import { MODE_LABELS, ARM_MODES, formatModeLabel, formatZone, formatZoneLabel, formatTriggerType, allKnownSensors, visibleZoneEntries, getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();

class HomeAlarmModes extends LitElement {
  static properties = {
    hass:                    { attribute: false },
    config:                  { attribute: false },
    t:                       { attribute: false },
    language:                { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _error:                 { state: true },
    _saving:                { state: true },
    _sensorExceptionSearch: { state: true },
    _expanded:              { state: true },
    _helpOpen:              { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; overflow-x: hidden; }
    ha-card { margin: 0; overflow: hidden; border-radius: var(--rubise-radius-lg); }

    /* ── Page header ────────────────────────────────────────── */
    .card-actions {
      display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap;
      justify-content: flex-end;
    }

    /* ── Summary strip ──────────────────────────────────────── */
    .summary-strip {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      background: var(--rubise-surface);
    }
    .summary-item {
      display: grid;
      gap: 3px;
      padding: var(--rubise-space-4) var(--rubise-space-5);
      border-right: 1px solid var(--rubise-border);
      min-width: 0;
    }
    .summary-item:last-child { border-right: 0; }
    .summary-value {
      display: block;
      font-size: 22px;
      font-weight: 600;
      line-height: 1.15;
      color: var(--rubise-text);
      font-variant-numeric: tabular-nums;
    }
    .summary-label {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }

    /* ── Mode cards ─────────────────────────────────────────── */
    .modes-grid { display: grid; gap: var(--rubise-space-3); margin-top: var(--rubise-space-4); }
    ha-card.mode-card {
      transition: opacity var(--rubise-transition), border-color var(--rubise-transition);
    }
    ha-card.mode-card.disabled { opacity: .68; }
    ha-card.mode-card.attention {
      border-color: color-mix(in srgb, var(--rubise-warning) 45%, var(--rubise-border));
    }
    .modern-card-head {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-4) var(--rubise-space-5);
    }
    .mode-symbol {
      width: 44px; height: 44px;
      display: grid; place-items: center;
      color: var(--rubise-accent-text);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-accent-tint);
    }
    ha-card.mode-card.disabled .mode-symbol { color: var(--rubise-text-2); background: var(--rubise-neutral-tint); }
    .mode-symbol ha-icon { --mdc-icon-size: 24px; }
    .mode-title { min-width: 0; }
    .mode-title h2 {
      margin: 0;
      font: var(--rubise-font-card-title);
      font-size: 17px;
      color: var(--rubise-text);
      overflow-wrap: anywhere;
    }
    .mode-subtitle {
      margin-top: 2px;
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }
    .mode-badges { display: flex; gap: 6px; flex-wrap: wrap; margin-top: var(--rubise-space-2); }
    .mode-badge {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      padding: 2px 10px;
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
    }
    .mode-badge.primary { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .mode-badge.attention { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .expand-button {
      width: 38px; height: 38px;
      display: grid; place-items: center;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text-2);
      background: transparent;
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .expand-button:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .expand-button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }

    /* ── Expanded editor ────────────────────────────────────── */
    .modern-mode-detail {
      padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      background: var(--rubise-surface-inset);
      display: grid;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .modern-mode-detail > ha-alert { margin: 0; }
    .editor-section {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface);
      overflow: hidden;
      min-width: 0;
    }
    .editor-heading {
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-bottom: 1px solid var(--rubise-border);
      display: grid;
      gap: 2px;
    }
    .editor-heading h3 { margin: 0; font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .editor-heading p { margin: 0; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .editor-content { padding: var(--rubise-space-4); min-width: 0; }
    .editor-content.flush { padding: 0; }

    .identity-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(220px, .65fr);
      gap: var(--rubise-space-4);
    }
    .identity-field { display: grid; gap: var(--rubise-space-2); min-width: 0; align-content: start; }
    .identity-field rubise-textfield, .identity-field select { width: 100%; box-sizing: border-box; }
    .field-label { font: var(--rubise-font-label); color: var(--rubise-text); }
    .field-desc { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .mode-label-control { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; }
    .mode-label-control rubise-textfield { flex: 1 1 180px; min-width: 0; }
    .mode-label-reset {
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      padding: 8px 12px;
      background: transparent;
      color: var(--rubise-accent-text);
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      white-space: nowrap;
    }
    .mode-label-reset:hover { border-color: var(--rubise-accent); background: var(--rubise-accent-tint); }

    /* Rows */
    .field-row,
    .mode-setting-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-3) var(--rubise-space-4);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border);
      min-width: 0;
    }
    .editor-content.flush > .field-row:first-child,
    .editor-content.flush > .mode-setting-row:first-child,
    .editor-content.flush > .info-note + .field-row { border-top: 0; }
    .field-row > div:first-child,
    .mode-setting-copy { min-width: 0; display: grid; gap: 2px; }
    .mode-setting-title { font: var(--rubise-font-label); color: var(--rubise-text); }
    .mode-setting-description { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .mode-setting-control {
      display: inline-flex;
      align-items: center;
      gap: var(--rubise-space-2);
      color: var(--rubise-text-2);
      font-size: 13px;
      flex-shrink: 0;
      justify-content: flex-end;
    }
    .mode-number-input {
      box-sizing: border-box;
      width: 96px;
      min-width: 96px;
      min-height: 42px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      padding: 8px 10px;
      background: var(--rubise-surface-2);
      color: var(--rubise-text);
      font: inherit;
      font-variant-numeric: tabular-nums;
    }
    .mode-number-input:focus { outline: none; border-color: var(--rubise-accent); box-shadow: 0 0 0 1px var(--rubise-accent); }
    .mode-number-input:disabled { opacity: 0.55; cursor: not-allowed; }
    .zone-edit { display: flex; align-items: center; gap: var(--rubise-space-2); justify-content: flex-end; flex-wrap: wrap; }
    .info-note {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-2);
      margin: var(--rubise-space-3) var(--rubise-space-4) 0;
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-accent-tint);
      color: var(--rubise-accent-text);
      font: var(--rubise-font-meta);
    }
    .editor-content ha-alert { margin: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4); }

    /* Protection rows */
    .zone-row.modern-protection {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-2);
      border-bottom: 1px solid var(--rubise-border);
      padding: var(--rubise-space-2) var(--rubise-space-4) var(--rubise-space-2) var(--rubise-space-2);
      background: transparent;
      cursor: pointer;
    }
    .zone-row.modern-protection:last-child { border-bottom: 0; }
    .zone-row.modern-protection:hover { background: var(--rubise-neutral-tint); }
    .zone-copy { min-width: 0; display: grid; gap: 1px; }
    .zone-name { font: var(--rubise-font-label); color: var(--rubise-text); overflow-wrap: anywhere; }
    .zone-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .zone-delay-label { font: var(--rubise-font-meta); color: var(--rubise-text-2); white-space: nowrap; }
    .unassigned-row { background: color-mix(in srgb, var(--rubise-warning) 7%, transparent) !important; }
    .empty-box { padding: var(--rubise-space-4); color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .attention-box { margin: 0 var(--rubise-space-4) var(--rubise-space-4); }

    /* Timing metrics */
    .summary-metrics {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(112px, 1fr));
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-4);
      border-bottom: 1px solid var(--rubise-border);
    }
    .summary-metric {
      min-width: 0;
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      border: 1px solid var(--rubise-border-soft);
      padding: var(--rubise-space-2) var(--rubise-space-3);
    }
    .summary-metric-value { font-size: 18px; font-weight: 600; line-height: 1.15; color: var(--rubise-text); font-variant-numeric: tabular-nums; }
    .summary-metric-label {
      margin-top: 3px;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }

    /* Impact */
    .impact-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--rubise-space-2); }
    .impact-item {
      padding: var(--rubise-space-3);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      min-width: 0;
    }
    .impact-item strong { display: block; font-size: 20px; font-weight: 600; line-height: 1.15; color: var(--rubise-text); font-variant-numeric: tabular-nums; }
    .impact-item span { font: var(--rubise-font-meta); color: var(--rubise-text-2); }

    /* Exceptions */
    .sensor-search { width: calc(100% - 2 * var(--rubise-space-4)); margin: var(--rubise-space-4) var(--rubise-space-4) var(--rubise-space-3); }
    .exception-groups { display: grid; gap: var(--rubise-space-2); margin: 0 var(--rubise-space-4) var(--rubise-space-4); }
    .exception-group { border: 1px solid var(--rubise-border-soft); border-radius: var(--rubise-radius-sm); overflow: hidden; }
    .exception-group-title {
      padding: 7px 12px;
      background: var(--rubise-surface-inset);
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .sensor-row {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      font-size: 13px;
      padding: 4px 8px 4px 2px;
      border-top: 1px solid var(--rubise-border);
      cursor: pointer;
    }
    .sensor-row:hover { background: var(--rubise-neutral-tint); }
    .open-sensor-policy { margin: var(--rubise-space-4) 0; padding-bottom: var(--rubise-space-3); }
    .open-sensor-policy .editor-heading h3 { display: flex; align-items: center; gap: var(--rubise-space-2); }
    .open-sensor-policy .editor-heading ha-icon { --mdc-icon-size: 18px; color: var(--rubise-text-2); }
    .policy-group { display: grid; gap: var(--rubise-space-2); padding: var(--rubise-space-3) var(--rubise-space-4) 0; }
    .policy-choice {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      cursor: pointer;
    }
    .policy-choice.selected { border-color: var(--rubise-accent); background: var(--rubise-accent-tint); }
    .policy-choice input { margin-top: 3px; accent-color: var(--rubise-accent); }
    .policy-choice-copy { display: grid; gap: 2px; min-width: 0; }
    .exception-group .sensor-row:first-of-type { border-top: 0; }
    .exception-copy { display: grid; min-width: 0; }
    .exception-meta { font-size: 11.5px; color: var(--rubise-text-2); overflow-wrap: anywhere; }

    /* ── Responsive ─────────────────────────────────────────── */
    @media (max-width: 900px) {
      .summary-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .summary-item:nth-child(3) { border-right: 0; }
      .summary-item:nth-child(-n+3) { border-bottom: 1px solid var(--rubise-border); }
      .identity-grid { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 760px) {
      .summary-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .summary-item { border-bottom: 1px solid var(--rubise-border); padding: var(--rubise-space-3) var(--rubise-space-4); }
      .summary-item:nth-child(2n) { border-right: 0; }
      .summary-item:last-child { border-bottom: 0; }
      .modern-card-head { grid-template-columns: auto minmax(0, 1fr); align-items: start; }
      .card-actions { grid-column: 1 / -1; justify-content: flex-end; width: 100%; }
      .impact-grid { grid-template-columns: minmax(0, 1fr); }
      .zone-row.modern-protection { grid-template-columns: auto minmax(0, 1fr); }
      .zone-row.modern-protection .zone-delay-label { grid-column: 2; white-space: normal; }
      .field-row,
      .mode-setting-row { grid-template-columns: 1fr; }
      .field-row select.ha-select,
      .field-row rubise-textfield,
      .zone-edit,
      .mode-setting-control { width: 100%; justify-content: flex-start; }
    }
    @media (max-width: 480px) {
      .modern-card-head, .modern-mode-detail, .editor-content { padding: var(--rubise-space-4); }
      .editor-content.flush { padding: 0; }
      .card-actions rubise-button { flex: 1 1 auto; }
    }

  `);

  constructor() {
    super();
    this._expanded = new Set();
  }

  _toggleExpanded(key) {
    const expanded = new Set(this._expanded);
    expanded.has(key) ? expanded.delete(key) : expanded.add(key);
    this._expanded = expanded;
  }

  _sensorExceptionSearch = {};

  _getModeData(key) {
    return { ...(this.config?.modes?.[key] ?? {}) };
  }

  _patchMode(key, patch) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail: { section: "modes", data: { [key]: patch }, reload: false },
    }));
  }

  _patchArmingPolicy(patch) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail: { section: "arming_policy", data: patch, reload: false },
    }));
  }

  _armingPolicy() {
    const policy = this.config?.arming_policy ?? {};
    return {
      open_sensor_prompt: policy.open_sensor_prompt === "warn" ? "warn" : "confirm",
      open_sensor_armed: policy.open_sensor_armed === "violation" ? "violation" : "bypass",
    };
  }

  // Door, window, garage door and other open/close contacts (mirrors open_sensors.py).
  _isContactSensor(sensorId) {
    const managed = this.config?.sensor_manager?.sensors?.[sensorId];
    const type = String(managed?.sensor_type ?? "").toLowerCase();
    return ["door", "window", "contact", "garage_door", "garage", "opening"].includes(type);
  }

  _toggleAllowedOpenSensor(key, sensorId) {
    const allowed = [...(this._getModeData(key).allow_open_sensors ?? [])];
    const updated = allowed.includes(sensorId)
      ? allowed.filter(id => id !== sensorId)
      : [...allowed, sensorId];
    this._patchMode(key, { allow_open_sensors: updated });
  }

  _renderArmingPolicy() {
    const t = this.t || ((key) => key);
    const policy = this._armingPolicy();
    const choice = (name, value, field) => html`
      <label class="policy-choice ${policy[field] === value ? "selected" : ""}">
        <input
          type="radio"
          name=${name}
          .checked=${policy[field] === value}
          @change=${() => this._patchArmingPolicy({ [field]: value })}
        />
        <span class="policy-choice-copy">
          <span class="field-label">${t(`modes.openSensors.${field === "open_sensor_prompt" ? "prompt" : "armed"}.${value}`)}</span>
          <span class="field-desc">${t(`modes.openSensors.${field === "open_sensor_prompt" ? "prompt" : "armed"}.${value}Help`)}</span>
        </span>
      </label>
    `;
    return html`
      <ha-card class="rubise-card open-sensor-policy">
        <div class="editor-heading">
          <h3><ha-icon icon="mdi:door-open"></ha-icon> ${t("modes.openSensors.title")}</h3>
          <p>${t("modes.openSensors.description")}</p>
        </div>
        <div class="policy-group" role="radiogroup" aria-label=${t("modes.openSensors.promptLabel")}>
          <div class="field-label">${t("modes.openSensors.promptLabel")}</div>
          ${choice("open-sensor-prompt", "confirm", "open_sensor_prompt")}
          ${choice("open-sensor-prompt", "warn", "open_sensor_prompt")}
        </div>
        <div class="policy-group" role="radiogroup" aria-label=${t("modes.openSensors.armedLabel")}>
          <div class="field-label">${t("modes.openSensors.armedLabel")}</div>
          ${choice("open-sensor-armed", "bypass", "open_sensor_armed")}
          ${choice("open-sensor-armed", "violation", "open_sensor_armed")}
        </div>
        <div class="info-note">${t("modes.openSensors.unattendedNote")}</div>
      </ha-card>
    `;
  }

  // ─────────────────────────────────────────────────────────────
  // Zones helpers
  // ─────────────────────────────────────────────────────────────
  _allZoneKeys() {
    const zones = this.config?.zones ?? {};
    const keys  = visibleZoneEntries(zones).map(([key]) => key);
    const assigned = new Set(Object.values(zones).flatMap(z => z.sensors || []));
    const hasUnassigned = allKnownSensors(this.config).some(sensor => !assigned.has(sensor.id));
    if (hasUnassigned) keys.push("_unassigned");
    return keys;
  }

  _unassignedLabel() {
    const t = this.t || ((key) => key);
    const zones = this.config?.zones ?? {};
    const assigned = new Set(Object.values(zones).flatMap(z => z.sensors || []));
    const count = allKnownSensors(this.config).filter(sensor => !assigned.has(sensor.id)).length;
    return `${formatZoneLabel("_unassigned", null, t)} (${t("zones.sensorCount", { count })})`;
  }

  // Storage schema: zones is a dict { zoneKey: bool }
  // A zone is active if zones[zoneKey] is true (or absent = default true)
  _isZoneActive(modeData, zoneKey) {
    const zonesMap = modeData.zones;
    if (!zonesMap || typeof zonesMap !== "object") return true; // default: all active
    // If the key exists explicitly use it; otherwise default true
    return zonesMap[zoneKey] !== false;
  }

  _toggleZone(key, zoneKey, currentlyActive) {
    const modeData = this._getModeData(key);
    const allZones = this._allZoneKeys();

    // Materialise current zones dict
    let zonesMap = {};
    if (modeData.zones && typeof modeData.zones === "object") {
      zonesMap = { ...modeData.zones };
    } else {
      // Default: all active
      allZones.forEach(z => { zonesMap[z] = true; });
    }

    zonesMap[zoneKey] = !currentlyActive;

    // Clean up trigger delays for deactivated zones
    const delays = { ...(modeData.zone_trigger_delays ?? {}) };
    if (currentlyActive && zoneKey in delays) {
      // A settings patch cannot remove a key; -1 follows the mode's own delay.
      delays[zoneKey] = -1;
    }

    this._patchMode(key, { zones: zonesMap, zone_trigger_delays: delays });
  }

  _setZoneDelay(key, zoneKey, value) {
    const modeData = this._getModeData(key);
    const delays   = { ...(modeData.zone_trigger_delays ?? {}) };
    const num      = parseInt(value, 10);
    delays[zoneKey] = isNaN(num) ? -1 : Math.max(-1, Math.min(3600, num));
    this._error = "";
    this._patchMode(key, { zone_trigger_delays: delays });
  }

  _setZoneCustomDelay(key, zoneKey, value) {
    const t = this.t || ((key) => key);
    const num = parseInt(value, 10);
    if (!Number.isFinite(num) || num < 1 || num > 3600) {
      this._error = t("modes.zoneDelays.validation.invalid");
      return;
    }
    this._error = "";
    this._setZoneDelay(key, zoneKey, num);
  }

  _setModeSeconds(key, field, value, fallback, max, min = 0) {
    const num = parseInt(value, 10);
    this._error = "";
    this._patchMode(key, { [field]: Math.max(min, Math.min(max, isNaN(num) ? fallback : num)) });
  }

  _setModeLabel(key, value) {
    const trimmed = String(value ?? "").trim().slice(0, 64);
    this._patchMode(key, {
      label: trimmed,
      label_source: trimmed ? "custom" : "translated_default",
    });
  }

  _resetModeLabel(key) {
    this._patchMode(key, { label: "", label_source: "translated_default" });
  }

  _zoneDelayKind(value) {
    const num = parseInt(value, 10);
    if (isNaN(num) || num < 0) return "default";
    if (num === 0) return "instant";
    return "custom";
  }

  _zoneDelaySummary(value, modeData = {}) {
    const t = this.t || ((key) => key);
    const kind = this._zoneDelayKind(value);
    if (kind === "instant") return t("modes.zoneDelays.summary.instant");
    if (kind === "custom") {
      return t("modes.zoneDelays.summary.custom", { seconds: String(parseInt(value, 10) || 0) });
    }
    return (modeData.trigger_type ?? "instant") === "entry"
      ? t("modes.zoneDelays.summary.default")
      : t("modes.zoneDelays.summary.instant");
  }

  _setZoneDelayKind(key, zoneKey, kind) {
    if (kind === "instant") {
      this._setZoneDelay(key, zoneKey, 0);
      return;
    }
    if (kind === "custom") {
      const modeData = this._getModeData(key);
      const current = modeData.zone_trigger_delays?.[zoneKey];
      const seconds = parseInt(current, 10);
      this._setZoneDelay(key, zoneKey, Number.isFinite(seconds) && seconds > 0 ? seconds : (modeData.entry_delay ?? 30));
      return;
    }
    this._setZoneDelay(key, zoneKey, -1);
  }

  _delaySummary(modeData) {
    const t = this.t || ((key) => key);
    const exitDelay = Number(modeData.exit_delay ?? 0);
    const entryDelay = Number(modeData.entry_delay ?? 30);
    const timeout = Number(modeData.trigger_delay ?? 300);
    const timeoutText = modeData.watchdog_retrigger === true
      ? `${timeout}s`
      : t("modes.delays.stayTriggeredUntilDisarmed");
    return t("modes.delays.summary", { exit: String(exitDelay), entry: String(entryDelay), timeout: timeoutText });
  }

  _timingMetrics(modeData) {
    const t = this.t || ((key) => key);
    return [
      { label: t("modes.delays.exitDelay"), value: `${Number(modeData.exit_delay ?? 0)}s` },
      { label: t("modes.delays.entryDelay"), value: `${Number(modeData.entry_delay ?? 30)}s` },
      {
        label: t("modes.delays.triggerTimeout"),
        value: modeData.watchdog_retrigger === true
          ? `${Number(modeData.trigger_delay ?? 300)}s`
          : t("modes.delays.untilDisarmed"),
      },
      { label: t("modes.delays.autoReset"), value: modeData.watchdog_retrigger === true ? t("common.yes") : t("common.no") },
    ];
  }

  _activeZones(modeData, allZones) {
    return allZones.filter(zoneKey => this._isZoneActive(modeData, zoneKey));
  }

  _zoneDelayCounts(modeData, allZones) {
    const delays = modeData.zone_trigger_delays ?? {};
    const activeZones = this._activeZones(modeData, allZones);
    const custom = activeZones.filter(zoneKey => this._zoneDelayKind(delays[zoneKey] ?? -1) === "custom").length;
    const instant = activeZones.filter(zoneKey => this._zoneDelayKind(delays[zoneKey] ?? -1) === "instant").length;
    const modeDelay = Math.max(0, activeZones.length - custom - instant);
    return { active: activeZones.length, custom, instant, modeDelay };
  }

  _countLabel(count, singular, plural = `${singular}s`) {
    return `${count} ${count === 1 ? singular : plural}`;
  }

  _countLabelFromTranslated(count, translatedLabel) {
    const label = String(translatedLabel ?? "").toLowerCase();
    const singular = label.endsWith("s") ? label.slice(0, -1) : label;
    return `${count} ${count === 1 ? singular : label}`;
  }

  _modeHeaderChips(modeData, allZones, excluded) {
    const t = this.t || ((key) => key);
    const counts = this._zoneDelayCounts(modeData, allZones);
    const chips = [
      { text: formatTriggerType(modeData.trigger_type ?? "instant", t), primary: true },
      { text: this._countLabelFromTranslated(counts.active, t("modes.fields.activeZonesAndDelays")) },
    ];
    if (counts.custom) {
      chips.push({ text: this._countLabel(counts.custom, t("modes.zoneDelays.custom").toLowerCase()) });
    }
    if (excluded.length) {
      chips.push({ text: this._countLabelFromTranslated(excluded.length, t("modes.fields.excludedSensors")) });
    }
    return chips;
  }

  _modeNotificationSeverity(modeData) {
    const value = String(modeData?.notification_severity ?? "device_default").trim().toLowerCase();
    return ["device_default", "info", "warning", "critical", "emergency"].includes(value)
      ? value
      : "device_default";
  }

  _modeNotificationSeverityLabel(value) {
    const t = this.t || ((key) => key);
    return t(`modes.notificationSeverity.options.${value || "device_default"}`);
  }

  _zoneDelayOverrideSummary(modeData, allZones) {
    const t = this.t || ((key) => key);
    const { modeDelay: modeDelayCount, instant: instantCount, custom: customCount } = this._zoneDelayCounts(modeData, allZones);
    const parts = [];
    if (modeDelayCount) parts.push(`${modeDelayCount} ${t("modes.zoneDelays.summary.default").toLowerCase()}`);
    if (instantCount) parts.push(`${instantCount} ${t("modes.zoneDelays.summary.instant").toLowerCase()}`);
    if (customCount) parts.push(`${customCount} ${t("modes.zoneDelays.custom").toLowerCase()}`);
    return parts.join(" · ") || t("modes.zoneDelays.inactive");
  }

  _sensorExceptionSummary(count) {
    const t = this.t || ((key) => key);
    return this._countLabelFromTranslated(count, t("modes.fields.excludedSensors"));
  }

  _toggleExcludedSensor(key, sensorId) {
    const modeData  = this._getModeData(key);
    const excluded  = [...(modeData.excluded_sensors ?? [])];
    const updated   = excluded.includes(sensorId)
      ? excluded.filter(s => s !== sensorId)
      : [...excluded, sensorId];
    this._patchMode(key, { excluded_sensors: updated });
  }

  _setSensorExceptionSearch(modeKey, value) {
    this._sensorExceptionSearch = {
      ...(this._sensorExceptionSearch ?? {}),
      [modeKey]: String(value ?? ""),
    };
  }

  _modeIcon(key) {
    return ({
      armed_home: "mdi:shield-home-outline",
      armed_away: "mdi:shield-lock-outline",
      armed_night: "mdi:weather-night",
      armed_vacation: "mdi:airplane",
      armed_custom_bypass: "mdi:shield-half-full",
    })[key] ?? "mdi:shield-outline";
  }

  _zoneSensorIds(zoneKey) {
    if (zoneKey !== "_unassigned") return this.config?.zones?.[zoneKey]?.sensors ?? [];
    const assigned = new Set(visibleZoneEntries(this.config?.zones ?? {}).flatMap(([, zone]) => zone.sensors ?? []));
    return allKnownSensors(this.config).map(sensor => sensor.id).filter(sensorId => !assigned.has(sensorId));
  }

  _activeSensorIds(modeData, allZones = this._allZoneKeys()) {
    return new Set(this._activeZones(modeData, allZones).flatMap(zoneKey => this._zoneSensorIds(zoneKey)));
  }

  _modeImpact(modeData, allZones, excluded) {
    const activeSensorIds = this._activeSensorIds(modeData, allZones);
    const excludedSet = new Set(excluded);
    return {
      activeZones: this._activeZones(modeData, allZones).length,
      potentiallyProtected: [...activeSensorIds].filter(sensorId => !excludedSet.has(sensorId)).length,
      excludedActive: [...activeSensorIds].filter(sensorId => excludedSet.has(sensorId)).length,
    };
  }

  _sensorGroups(sensors) {
    const t = this.t || ((key) => key);
    const zones = visibleZoneEntries(this.config?.zones ?? {});
    const groups = new Map(zones.map(([key, zone]) => [key, {
      key,
      label: formatZone(this.config?.zones ?? {}, key, this.config?.sensor_stats ?? {}, t),
      sensors: [],
    }]));
    groups.set("__shared__", { key: "__shared__", label: t("modes.sharedZones"), sensors: [] });
    groups.set("_unassigned", { key: "_unassigned", label: this._unassignedLabel(), sensors: [] });
    for (const sensor of sensors) {
      const owners = zones.filter(([, zone]) => (zone.sensors ?? []).includes(sensor.id));
      const groupKey = owners.length > 1 ? "__shared__" : (owners[0]?.[0] ?? "_unassigned");
      const group = groups.get(groupKey);
      group.sensors.push({
        ...sensor,
        membershipLabels: owners.map(([key]) => formatZone(this.config?.zones ?? {}, key, this.config?.sensor_stats ?? {}, t)),
      });
    }
    return [...groups.values()].filter(group => group.sensors.length);
  }

  _renderSummary() {
    const t = this.t || ((key) => key);
    const modes = ARM_MODES.map(({ key }) => this._getModeData(key));
    const enabledModes = modes.filter(mode => mode.enabled !== false);
    const allZones = this._allZoneKeys();
    const zonesUsed = new Set(enabledModes.flatMap(mode => this._activeZones(mode, allZones))).size;
    const customDelays = modes.reduce((count, mode) => count + Object.values(mode.zone_trigger_delays ?? {})
      .filter(value => Number(value) > 0).length, 0);
    const exceptions = modes.reduce((count, mode) => count + (mode.excluded_sensors ?? []).length, 0);
    const entries = [
      [modes.length, t("modes.summary.modes")],
      [enabledModes.length, t("modes.summary.enabled")],
      [zonesUsed, t("modes.summary.zonesUsed")],
      [customDelays, t("modes.summary.customDelays")],
      [exceptions, t("modes.summary.exceptions")],
    ];
    return html`
      <div class="summary-strip" aria-label=${t("modes.summary.label")}>
        ${entries.map(([value, label]) => html`
          <div class="summary-item"><span class="summary-value">${value}</span><span class="summary-label">${label}</span></div>
        `)}
      </div>
    `;
  }

  _renderNumberSetting({ label, description, value, min, max, disabled = false, onChange }) {
    return html`
      <div class="mode-setting-row">
        <div class="mode-setting-copy">
          <div class="mode-setting-title">${label}</div>
          <div class="mode-setting-description">${description}</div>
        </div>
        <div class="mode-setting-control">
          <input
            class="mode-number-input"
            type="number"
            min=${String(min)}
            max=${String(max)}
            .value=${String(value ?? 0)}
            ?disabled=${disabled}
            @change=${e => onChange(e.target.value)}
          />
          <span>s</span>
        </div>
      </div>
    `;
  }

  // ─────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────
  _renderModeCard(armMode) {
    const key = armMode.key;
    const modeData = this._getModeData(key);
    const enabled = modeData.enabled !== false;
    const allZones = this._allZoneKeys();
    const activeZones = this._activeZones(modeData, allZones);
    const sensorOptions = allKnownSensors(this.config, { t: this.t, managedOnly: true });
    const excluded = modeData.excluded_sensors ?? [];
    const t = this.t || ((translationKey) => translationKey);
    const defaultLabel = MODE_LABELS[key] ?? key;
    const configuredLabel = String(modeData.label ?? "");
    const labelValue = (modeData.label_source === "custom" || (configuredLabel && configuredLabel !== defaultLabel && configuredLabel !== key))
      ? configuredLabel
      : "";
    const isExpanded = this._expanded.has(key);
    const detailId = `mode-detail-${String(key).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    const delays = this._zoneDelayCounts(modeData, allZones);
    const includesUnassigned = activeZones.includes("_unassigned");
    const hasAttention = activeZones.length === 0 || includesUnassigned;
    const timingMetrics = this._timingMetrics(modeData);
    const impact = this._modeImpact(modeData, allZones, excluded);
    const sensorSearch = String(this._sensorExceptionSearch?.[key] ?? "").toLowerCase();
    const filteredSensors = sensorOptions.filter(sensor => !sensorSearch
      || String(sensor.label ?? "").toLowerCase().includes(sensorSearch)
      || String(sensor.id ?? "").toLowerCase().includes(sensorSearch));
    const sensorGroups = this._sensorGroups(filteredSensors);
    const activeSensorIds = this._activeSensorIds(modeData, allZones);
    const thirdBadge = activeZones.length === 0
      ? [t("modes.card.noProtectedZones"), "attention"]
      : includesUnassigned
        ? [t("modes.card.includesUnassigned"), "attention"]
        : delays.custom
          ? [t("modes.card.customDelayCount", { count: delays.custom }), ""]
          : [t("modes.card.exceptionCount", { count: excluded.length }), ""];
    const notificationSeverity = this._modeNotificationSeverity(modeData);
    const allowedOpen = modeData.allow_open_sensors ?? [];
    const contactSensors = sensorOptions.filter(sensor => this._isContactSensor(sensor.id));

    return html`
      <ha-card class="mode-card ${enabled ? "" : "disabled"} ${hasAttention ? "attention" : ""}">
        <div class="modern-card-head">
          <div class="mode-symbol"><ha-icon icon=${this._modeIcon(key)}></ha-icon></div>
          <div class="mode-title">
            <h2>${formatModeLabel(key, this.config, t)}</h2>
            <div class="mode-subtitle">${this._delaySummary(modeData)}</div>
            <div class="mode-badges">
              <span class="mode-badge primary">${formatTriggerType(modeData.trigger_type ?? "instant", t)}</span>
              <span class="mode-badge">${t("modes.card.zoneCount", { count: activeZones.length })}</span>
              <span class="mode-badge ${thirdBadge[1]}">${thirdBadge[0]}</span>
              <span class="mode-badge">${t("modes.notificationSeverity.cardSummary", { severity: this._modeNotificationSeverityLabel(notificationSeverity) })}</span>
            </div>
          </div>
          <div class="card-actions">
            <ha-switch
              title=${t("modes.enabled")}
              aria-label=${`${formatModeLabel(key, this.config, t)}: ${t("modes.enabled")}`}
              .checked=${enabled}
              @change=${event => this._patchMode(key, { enabled: event.target.checked })}
            ></ha-switch>
            ${isExpanded ? "" : html`<rubise-button outlined @click=${() => this._toggleExpanded(key)}>${t("common.edit")}</rubise-button>`}
            <button
              class="expand-button"
              title=${isExpanded ? t("modes.collapse") : t("modes.expand")}
              aria-label=${isExpanded ? t("modes.collapse") : t("modes.expand")}
              aria-expanded=${String(isExpanded)}
              aria-controls=${detailId}
              @click=${() => this._toggleExpanded(key)}
            ><ha-icon icon=${isExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon></button>
          </div>
        </div>

        ${isExpanded ? html`
          <div class="modern-mode-detail" id=${detailId}>
            ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}

            <section class="editor-section">
              <div class="editor-heading"><h3>${t("modes.sections.identity")}</h3><p>${t("modes.sections.identityHelp")}</p></div>
              <div class="editor-content identity-grid">
                <div class="identity-field">
                  <div><div class="field-label">${t("modes.fields.modeLabel")}</div><div class="field-desc">${t("modes.fields.modeLabelDescription")}</div></div>
                  <div class="mode-label-control">
                    <rubise-textfield class="label-field" maxlength="64" .placeholder=${formatModeLabel(key, this.config, t)} .value=${labelValue} @change=${event => this._setModeLabel(key, event.target.value)}></rubise-textfield>
                    ${labelValue ? html`<button class="mode-label-reset" type="button" @click=${() => this._resetModeLabel(key)}>${t("modes.fields.useTranslatedDefault")}</button>` : ""}
                  </div>
                </div>
                <div class="identity-field">
                  <div><div class="field-label">${t("modes.fields.triggerType")}</div><div class="field-desc">${t("modes.fields.triggerTypeDescription")}</div></div>
                  <select class="ha-select" @change=${event => this._patchMode(key, { trigger_type: event.target.value })}>
                    <option value="instant" ?selected=${(modeData.trigger_type ?? "instant") === "instant"}>${formatTriggerType("instant", t)}</option>
                    <option value="entry" ?selected=${(modeData.trigger_type ?? "instant") === "entry"}>${formatTriggerType("entry", t)}</option>
                  </select>
                </div>
              </div>
            </section>

            <section class="editor-section">
              <div class="editor-heading"><h3>${t("modes.sections.protection")}</h3><p>${t("modes.fields.zoneDelayDescription")}</p></div>
              <div class="editor-content flush">
                ${allZones.length ? allZones.map(zoneKey => {
                  const isActive = this._isZoneActive(modeData, zoneKey);
                  const zoneName = zoneKey === "_unassigned" ? this._unassignedLabel() : formatZone(this.config?.zones ?? {}, zoneKey, this.config?.sensor_stats ?? {}, t);
                  const sensorCount = this._zoneSensorIds(zoneKey).length;
                  const delayVal = (modeData.zone_trigger_delays ?? {})[zoneKey] ?? -1;
                  return html`
                    <label class="zone-row modern-protection ${zoneKey === "_unassigned" ? "unassigned-row" : ""}">
                      <ha-checkbox .checked=${isActive} @change=${() => this._toggleZone(key, zoneKey, isActive)}></ha-checkbox>
                      <span class="zone-copy"><span class="zone-name">${zoneName}</span><span class="zone-meta">${t("modes.card.sensorCount", { count: sensorCount })}${sensorCount ? "" : ` · ${t("modes.card.emptyZone")}`}</span></span>
                      <span class="zone-delay-label">${isActive ? this._zoneDelaySummary(delayVal, modeData) : t("modes.zoneDelays.inactive")}</span>
                    </label>
                  `;
                }) : html`<div class="empty-box">${t("modes.card.noZonesConfigured")}</div>`}
              </div>
              ${activeZones.length ? "" : html`<ha-alert class="attention-box" alert-type="warning">${t("modes.card.noProtectedZonesHelp")}</ha-alert>`}
              ${includesUnassigned ? html`<ha-alert class="attention-box" alert-type="warning">${t("modes.card.unassignedWarning")}</ha-alert>` : ""}
            </section>

            <section class="editor-section">
              <div class="editor-heading"><h3>${t("modes.sections.timing")}</h3><p>${t("modes.delays.edit")}</p></div>
              <div class="summary-metrics">
                ${timingMetrics.map(metric => html`<div class="summary-metric"><div class="summary-metric-value">${metric.value}</div><div class="summary-metric-label">${metric.label}</div></div>`)}
              </div>
              <div class="editor-content flush">
                ${this._renderNumberSetting({ label: t("modes.delays.exitDelay"), description: t("modes.fields.exitDelayDescription"), value: modeData.exit_delay ?? 0, min: 0, max: 3600, onChange: value => this._setModeSeconds(key, "exit_delay", value, 0, 3600) })}
                ${this._renderNumberSetting({ label: t("modes.delays.entryDelay"), description: t("modes.fields.entryDelaySeconds"), value: modeData.entry_delay ?? 30, min: 0, max: 3600, onChange: value => this._setModeSeconds(key, "entry_delay", value, 30, 3600) })}
                <div class="field-row"><div><div class="field-label">${t("modes.delays.autoReset")}</div><div class="field-desc">${t("modes.fields.autoResetDescription")}</div></div><ha-switch .checked=${modeData.watchdog_retrigger === true} @change=${event => this._patchMode(key, { watchdog_retrigger: event.target.checked })}></ha-switch></div>
                ${this._renderNumberSetting({ label: t("modes.delays.triggerTimeout"), description: modeData.watchdog_retrigger === true ? t("modes.fields.triggerTimeoutDescription") : t("modes.delays.stayTriggeredUntilDisarmed"), value: modeData.trigger_delay ?? 300, min: 1, max: 86400, disabled: modeData.watchdog_retrigger !== true, onChange: value => this._setModeSeconds(key, "trigger_delay", value, 300, 86400, 1) })}
              </div>
            </section>

            <section class="editor-section">
              <div class="editor-heading"><h3>${t("modes.sections.notifications")}</h3><p>${t("modes.sections.notificationsHelp")}</p></div>
              <div class="editor-content flush">
                <div class="field-row">
                  <div>
                    <div class="field-label">${t("modes.notificationSeverity.label")}</div>
                    <div class="field-desc" id=${`mode-notification-severity-help-${key}`}>${t("modes.notificationSeverity.description")}</div>
                  </div>
                  <select
                    class="ha-select"
                    aria-label=${t("modes.notificationSeverity.label")}
                    aria-describedby=${`mode-notification-severity-help-${key}`}
                    @change=${event => this._patchMode(key, { notification_severity: event.target.value })}
                  >
                    ${["device_default", "info", "warning", "critical", "emergency"].map(value => html`
                      <option value=${value} ?selected=${notificationSeverity === value}>${this._modeNotificationSeverityLabel(value)}</option>
                    `)}
                  </select>
                </div>
                <ha-alert alert-type="info">${t(`modes.notificationSeverity.help.${notificationSeverity}`)}</ha-alert>
              </div>
            </section>

            <section class="editor-section">
              <div class="editor-heading"><h3>${t("modes.sections.zoneDelays")}</h3><p>${t("modes.zoneDelays.description")}</p></div>
              <div class="editor-content flush">
                <div class="info-note">${t("modes.zoneDelays.sharedSensorHelp")}</div>
                ${activeZones.length ? activeZones.map(zoneKey => {
                  const zoneName = zoneKey === "_unassigned" ? this._unassignedLabel() : formatZone(this.config?.zones ?? {}, zoneKey, this.config?.sensor_stats ?? {}, t);
                  const delayVal = (modeData.zone_trigger_delays ?? {})[zoneKey] ?? -1;
                  const delayKind = this._zoneDelayKind(delayVal);
                  return html`
                    <div class="field-row"><div><div class="field-label">${zoneName}</div><div class="field-desc">${this._zoneDelaySummary(delayVal, modeData)}</div></div><div class="zone-edit">
                      <select class="ha-select" title=${t("modes.zoneDelays.title")} @change=${event => this._setZoneDelayKind(key, zoneKey, event.target.value)}>
                        <option value="default" ?selected=${delayKind === "default"}>${t("modes.zoneDelays.useModeDefault")}</option>
                        <option value="instant" ?selected=${delayKind === "instant"}>${t("modes.zoneDelays.instant")}</option>
                        <option value="custom" ?selected=${delayKind === "custom"}>${t("modes.zoneDelays.custom")}</option>
                      </select>
                      ${delayKind === "custom" ? html`<span class="mode-setting-control compact"><input class="mode-number-input" type="number" min="1" max="3600" title=${t("modes.zoneDelays.customSeconds")} .value=${String(delayVal > 0 ? delayVal : (modeData.entry_delay ?? 30))} @change=${event => this._setZoneCustomDelay(key, zoneKey, event.target.value)} /><span>s</span></span>` : ""}
                    </div></div>
                  `;
                }) : html`<div class="empty-box">${t("modes.card.activateZoneForDelay")}</div>`}
              </div>
            </section>

            <section class="editor-section">
              <div class="editor-heading"><h3>${t("modes.sections.exceptions")}</h3><p>${t("modes.fields.excludedSensorsDescription")}</p></div>
              <div class="editor-content flush">
                ${sensorOptions.length ? html`
                  <rubise-textfield class="sensor-search" .placeholder=${t("common.search")} .value=${this._sensorExceptionSearch?.[key] ?? ""} @input=${event => this._setSensorExceptionSearch(key, event.target.value)}></rubise-textfield>
                  <div class="exception-groups">
                    ${sensorGroups.map(group => html`<div class="exception-group"><div class="exception-group-title">${group.label}</div>${group.sensors.map(sensor => {
                      const managed = this.config?.sensor_manager?.sensors?.[sensor.id];
                      const redundant = excluded.includes(sensor.id) && !activeSensorIds.has(sensor.id);
                       const membershipText = sensor.membershipLabels?.length > 1 ? ` · ${sensor.membershipLabels.join(", ")}` : "";
                       // No mode can exclude a sensor in an Always on zone.
                       const alwaysOn = Object.values(this.config?.zones ?? {}).some(zone => zone?.always_on === true && (zone.sensors ?? []).includes(sensor.id));
                       return html`<label class="sensor-row"><ha-checkbox .checked=${excluded.includes(sensor.id) && !alwaysOn} ?disabled=${alwaysOn} @change=${() => this._toggleExcludedSensor(key, sensor.id)}></ha-checkbox><span class="exception-copy"><span>${sensor.label}</span><span class="exception-meta">${sensor.id}${membershipText}${managed?.enabled === false ? ` · ${t("common.disabled")}` : ""}${alwaysOn ? ` · ${t("modes.card.alwaysOnSensor")}` : ""}${redundant && !alwaysOn ? ` · ${t("modes.card.redundantException")}` : ""}</span></span></label>`;
                    })}</div>`)}
                  </div>
                ` : html`<div class="empty-box">${t("modes.card.noSensorsConfigured")}</div>`}
              </div>
            </section>

            <section class="editor-section">
              <div class="editor-heading"><h3>${t("modes.openSensors.allowedTitle")}</h3><p>${t("modes.openSensors.allowedDescription")}</p></div>
              <div class="editor-content flush">
                ${contactSensors.length ? contactSensors.map(sensor => html`
                  <label class="sensor-row">
                    <ha-checkbox .checked=${allowedOpen.includes(sensor.id)} @change=${() => this._toggleAllowedOpenSensor(key, sensor.id)}></ha-checkbox>
                    <span class="exception-copy"><span>${sensor.label}</span><span class="exception-meta">${sensor.id}${activeSensorIds.has(sensor.id) ? "" : ` · ${t("modes.openSensors.notProtectedInMode")}`}</span></span>
                  </label>
                `) : html`<div class="empty-box">${t("modes.openSensors.noContacts")}</div>`}
              </div>
            </section>

            <section class="editor-section">
              <div class="editor-heading"><h3>${t("modes.sections.impact")}</h3><p>${t("modes.sections.impactHelp")}</p></div>
              <div class="editor-content impact-grid">
                <div class="impact-item"><strong>${impact.activeZones}</strong><span>${t("modes.summary.zonesUsed")}</span></div>
                <div class="impact-item"><strong>${impact.potentiallyProtected}</strong><span>${t("modes.card.potentiallyProtected")}</span></div>
                <div class="impact-item"><strong>${impact.excludedActive}</strong><span>${t("modes.card.activeExceptions")}</span></div>
              </div>
            </section>
          </div>
        ` : ""}
      </ha-card>
    `;
  }

  render() {
    if (!this.config) return html``;
    const t = this.t || ((key) => key);

    return html`
      <header class="feature-header">
        <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:shield-lock"></ha-icon></div>
        <div class="feature-copy"><h1>${t("modes.title")}</h1><p class="feature-subtitle">${t("modes.subtitle")}</p></div>
        <div class="header-actions"><rubise-context-help-button label=${t("help.modes.title")} @click=${this._openHelp}></rubise-context-help-button></div>
      </header>
      <ha-card class="rubise-card">
        ${this._renderSummary()}
      </ha-card>
      ${this._renderArmingPolicy()}
      <div class="modes-grid">${ARM_MODES.map(mode => this._renderModeCard(mode))}</div>
      ${this._helpOpen ? html`
        <rubise-context-help-dialog
          section="modes"
          .config=${this.config}
          .t=${this.t}
          @context-help-close=${this._closeHelp}
        ></rubise-context-help-dialog>
      ` : ""}
    `;
  }

  _openHelp(event) {
    this._helpTrigger = event?.currentTarget ?? null;
    this._helpOpen = true;
  }

  _closeHelp() {
    this._helpOpen = false;
    requestAnimationFrame(() => this._helpTrigger?.focus());
  }
}

if (!customElements.get("ha-alarm-modes")) {
  customElements.define("ha-alarm-modes", HomeAlarmModes);
}
