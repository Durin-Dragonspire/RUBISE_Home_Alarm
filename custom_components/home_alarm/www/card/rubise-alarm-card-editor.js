import { DEFAULT_CONFIG, normalizeCardSize, sanitizeConfig } from "./rubise-alarm-card-helpers.js?v=19";
import { CARD_LANGUAGE_AUTO, cardLanguageOptions } from "./rubise-alarm-card-i18n.js?v=67";
import {
  createTranslator,
  normalizePanelLanguage,
} from "../home_alarm/i18n/index.js?v=265";

const SIZE_PRESETS = [50, 75, 90, 100, 110, 120, 150, 200, 250];
const LAYOUT_OPTIONS = ["auto", "compact", "standard", "wall", "monitor"];
const THEME_OPTIONS = ["auto", "rubise", "merlot", "blue", "noir", "red", "gold", "green", "pink"];
const GLOW_OPTIONS = ["auto", "off", "soft", "full"];
const KEYPAD_MODES = ["auto", "always", "hidden"];
const KEYPAD_SIZES = ["auto", "small", "medium", "large", "xl"];
const KEYPAD_DENSITIES = ["auto", "compact", "balanced", "comfortable"];
const PIN_PROMPTS = ["system", "always", "on_reject"];
const LIMIT_OPTIONS = ["auto", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const ACTIVITY_TIME_FORMATS = ["elapsed", "clock", "both"];
const MORE_VIEW_MODES = ["takeover", "dialog"];
const HIDDEN_GESTURES = ["disabled", "corner_top_left", "corner_top_right", "corner_bottom_left", "corner_bottom_right", "hold_disarm", "hold_pin_button"];
const HIDDEN_PIN_BUTTONS = ["0","1","2","3","4","5","6","7","8","9","clear","enter"];

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

class RubiseAlarmCardEditor extends HTMLElement {
  setConfig(config) {
    const next = sanitizeConfig(config || {});
    // Home Assistant hands back each change this editor reports; drawing the
    // form again would take the focus out of the field in use.
    if (this._config && JSON.stringify(next) === JSON.stringify(this._config)) return;
    this._config = next;
    this._render();
  }

  // Set on every state change in the house. The form only depends on the
  // language, and drawing it again would close open lists and lose typed text.
  set hass(hass) {
    const first = !this._hass;
    const languageChanged = this._hass?.language !== hass?.language;
    this._hass = hass;
    if (first || languageChanged) this._render();
  }

  _t() {
    return createTranslator(normalizePanelLanguage(this._hass?.language || "en"));
  }

  _changed(patch) {
    this._config = sanitizeConfig({ ...this._config, ...patch });
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: this._config },
      bubbles: true,
      composed: true,
    }));
    this._render();
  }

  _select(key, options, label, value, labelFor = option => option) {
    return `
      <label>${label}<select data-key="${key}">
        ${options.map(option => `<option value="${escapeHtml(option)}" ${String(value) === String(option) ? "selected" : ""}>${escapeHtml(labelFor(option))}</option>`).join("")}
      </select></label>
    `;
  }

  _toggle(key, label, value) {
    return `<div class="row"><span>${label}</span><input type="checkbox" data-key="${key}" ${value !== false ? "checked" : ""}></div>`;
  }

  // "auto" follows the default set in the RUBISE panel.
  _autoToggle(key, label, value) {
    const t = this._t();
    const labels = { auto: t("system.ui.clockFormat.options.auto"), true: t("common.yes"), false: t("common.no") };
    return this._select(key, ["auto", "true", "false"], label, value, option => labels[option]);
  }

  _autoNumber(key, label, value, min, max) {
    const auto = this._t()("system.ui.clockFormat.options.auto");
    return `<label>${label}<input type="number" min="${min}" max="${max}" step="1" data-key="${key}" value="${value === "auto" ? "" : escapeHtml(value)}" placeholder="${escapeHtml(auto)}"></label>`;
  }

  _fieldValue(el) {
    if (el.type === "checkbox") return el.checked;
    if (el.type === "number") {
      const text = String(el.value).trim();
      return text === "" || !Number.isFinite(Number(text)) ? DEFAULT_CONFIG[el.dataset.key] : Number(text);
    }
    if (el.tagName === "SELECT" && (el.value === "true" || el.value === "false")) return el.value === "true";
    return el.value;
  }

  _render() {
    if (!this._config) return;
    const c = this._config;
    const t = this._t();
    const auto = t("system.ui.clockFormat.options.auto");
    const sizeValue = normalizeCardSize(c.size, 100);
    const sizeIsPreset = SIZE_PRESETS.includes(sizeValue);
    const sizeMode = this._sizeMode || (c.size !== "auto" && !sizeIsPreset ? "custom" : "preset");
    const layoutLabel = value => value === "wall"
      ? t("overviewCard.settings.layout.options.wallPanel")
      : t(`overviewCard.settings.layout.options.${value}`);
    const themeLabel = value => value === "auto" ? auto : t(`overviewCard.settings.theme.options.${value}`);
    const glowLabel = value => value === "auto" ? auto : t(`overviewCard.settings.themeGlow.options.${value}`);
    const keypadModeLabel = value => t(`overviewCard.settings.keypadMode.options.${value}`);
    const keypadSizeLabel = value => t(`overviewCard.keypad.size.${value}`);
    const densityLabel = value => value === "auto" ? auto : t(`overviewCard.keypad.density.${value}`);
    const promptLabel = value => t(`overviewCard.settings.pinPrompt.options.${value === "on_reject" ? "onReject" : value}`);
    const limitLabel = value => value === "auto" ? auto : value;
    const activityTimeLabel = value => t(`card.editor.activityTimeFormat.${value}`);
    const moreViewLabel = value => t(`card.editor.moreViewMode.${value}`);
    const languageOptions = cardLanguageOptions();
    const languageLabel = value => {
      if (value === CARD_LANGUAGE_AUTO) return t("card.editor.language.auto");
      const option = languageOptions.find(item => item.id === value);
      return option?.label || value;
    };
    const gestureKey = value => ({
      corner_top_left: "cornerTopLeft",
      corner_top_right: "cornerTopRight",
      corner_bottom_left: "cornerBottomLeft",
      corner_bottom_right: "cornerBottomRight",
      hold_disarm: "holdDisarm",
      hold_pin_button: "holdPinButton",
      disabled: "disabled",
    }[value] || "disabled");
    const gestureLabel = value => t(`card.editor.hiddenAction.gestures.${gestureKey(value)}`);

    // Advanced settings sit in closed sections; a section whose settings differ
    // from the defaults is marked so nothing is hidden by surprise.
    this._openSections = this._openSections || new Set();
    const isChanged = keys => keys.some(key => c[key] !== undefined && String(c[key]) !== String(DEFAULT_CONFIG[key]));
    const section = (id, title, keys, body) => `
        <details class="group" data-section="${id}" ${this._openSections.has(id) ? "open" : ""}>
          <summary><span>${title}</span>${isChanged(keys) ? `<span class="changed">${t("overviewCard.editor.changed")}</span>` : ""}</summary>
          <div class="group-body">${body}</div>
        </details>`;

    this.innerHTML = `
      <style>
        .form{display:grid;gap:14px;padding:12px}
        label{display:grid;gap:5px;font-size:13px;color:var(--secondary-text-color)}
        input,select{min-height:40px;border:1px solid var(--divider-color);border-radius:8px;padding:0 10px;background:var(--primary-background-color);color:var(--primary-text-color)}
        .row{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:40px;font-size:13px;color:var(--secondary-text-color)}
        .section{font-weight:700;color:var(--primary-text-color);margin-top:8px;padding-top:8px;border-top:1px solid var(--divider-color)}
        .section:first-of-type{border-top:0;margin-top:0;padding-top:0}
        .hint{font-size:12px;color:var(--secondary-text-color);margin-top:-6px;line-height:1.35}
        .group{border:1px solid var(--divider-color);border-radius:10px;overflow:hidden}
        .group summary{display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:44px;padding:0 12px;cursor:pointer;font-weight:700;color:var(--primary-text-color)}
        .group summary::-webkit-details-marker{display:none}
        .group summary{list-style:none}
        .group summary span:first-child{flex:1}
        .group summary::after{content:"";width:8px;height:8px;border-right:2px solid var(--secondary-text-color);border-bottom:2px solid var(--secondary-text-color);transform:rotate(45deg);margin:0 4px 4px 0;flex:0 0 auto}
        .group[open] summary::after{transform:rotate(225deg);margin:4px 4px 0 0}
        .group summary:focus-visible{outline:2px solid var(--primary-color);outline-offset:-2px}
        .group-body{display:grid;gap:14px;padding:12px;border-top:1px solid var(--divider-color)}
        .changed{font-size:11px;font-weight:600;padding:2px 8px;border-radius:999px;background:var(--secondary-background-color);color:var(--secondary-text-color)}
      </style>
      <div class="form">
        <div class="section">${t("overviewCard.editor.general")}</div>
        <label>${t("overviewCard.editor.entity")}<input data-key="entity" value="${escapeHtml(c.entity || "")}" placeholder="alarm_control_panel.home_alarm"></label>
        <label>${t("overviewCard.editor.name")}<input data-key="name" maxlength="128" value="${escapeHtml(c.name || "")}" placeholder="RUBISE Home Alarm"></label>
        ${this._select("language", languageOptions.map(option => option.id), t("card.editor.language.label"), c.language || CARD_LANGUAGE_AUTO, languageLabel)}
        <div class="hint">${t("card.editor.language.description")}</div>

        <div class="section">${t("overviewCard.editor.everyday")}</div>
        ${this._select("theme", THEME_OPTIONS, t("overviewCard.editor.theme"), c.theme, themeLabel)}
        ${this._select("theme_glow", GLOW_OPTIONS, t("overviewCard.editor.themeGlow"), c.theme_glow, glowLabel)}
        ${this._select("layout", LAYOUT_OPTIONS, t("overviewCard.settings.layout.label"), c.layout, layoutLabel)}
        <label>${t("overviewCard.editor.size")}<select data-size-preset>
          <option value="auto" ${sizeMode !== "custom" && c.size === "auto" ? "selected" : ""}>${auto}</option>
          ${SIZE_PRESETS.map(value => `<option value="${value}" ${sizeMode !== "custom" && c.size !== "auto" && sizeValue === value ? "selected" : ""}>${t("overviewCard.settings.size.percent", { value })}</option>`).join("")}
          <option value="custom" ${sizeMode === "custom" ? "selected" : ""}>${t("overviewCard.editor.custom")}</option>
        </select></label>
        ${sizeMode === "custom" ? `<label>${t("overviewCard.editor.customSize")}<input type="number" min="50" max="250" step="0.1" data-key="size" value="${sizeValue}"></label>` : ""}
        <div class="hint">${t("overviewCard.settings.size.description")}</div>
        ${this._select("keypad_mode", KEYPAD_MODES, t("overviewCard.editor.keypadMode"), c.keypad_mode, keypadModeLabel)}
        ${this._select("recent_activity_limit", LIMIT_OPTIONS, t("overviewCard.editor.recentActivityLimit"), c.recent_activity_limit, limitLabel)}

        ${section("appearance", t("overviewCard.editor.appearance"), ["match_theme_elements", "show_header_icon", "icon_url"], `
        ${this._autoToggle("match_theme_elements", t("overviewCard.editor.matchThemeElements"), c.match_theme_elements)}
        ${this._autoToggle("show_header_icon", t("overviewCard.editor.showHeaderIcon"), c.show_header_icon)}
        <label>${t("card.editor.iconUrl.label")}<input data-key="icon_url" value="${escapeHtml(c.icon_url || "")}" placeholder="/local/my_logo.png"></label>
        <div class="hint">${t("card.editor.iconUrl.description")}</div>
        `)}

        ${section("content", t("overviewCard.editor.content"), ["active_sensor_limit", "activity_time_format", "more_view_mode", "show_sensor_source", "show_sensor_duration", "fast_feedback", "unavailable_grace_seconds"], `
        ${this._select("active_sensor_limit", LIMIT_OPTIONS, t("overviewCard.editor.activeSensorLimit"), c.active_sensor_limit, limitLabel)}
        ${this._select("activity_time_format", ACTIVITY_TIME_FORMATS, t("card.editor.activityTimeFormat.label"), c.activity_time_format, activityTimeLabel)}
        ${this._select("more_view_mode", MORE_VIEW_MODES, t("card.editor.moreViewMode.label"), c.more_view_mode, moreViewLabel)}
        ${this._autoToggle("show_sensor_source", t("overviewCard.settings.showSensorSource.label"), c.show_sensor_source)}
        ${this._autoToggle("show_sensor_duration", t("overviewCard.settings.showSensorDuration.label"), c.show_sensor_duration)}
        ${this._autoToggle("fast_feedback", t("overviewCard.settings.fastFeedback.label"), c.fast_feedback)}
        ${this._autoNumber("unavailable_grace_seconds", t("overviewCard.settings.unavailableGrace.label"), c.unavailable_grace_seconds, 0, 30)}
        <div class="hint">${t("overviewCard.settings.unavailableGrace.description")}</div>
        `)}

        ${section("keypad", t("overviewCard.editor.keypadPin"), ["keypad_button_size", "keypad_density", "pin_prompt_arm", "pin_prompt_disarm", "pin_takeover_enabled", "pin_takeover_timeout"], `
        ${this._select("keypad_button_size", KEYPAD_SIZES, t("overviewCard.editor.keypadButtonSize"), c.keypad_button_size, keypadSizeLabel)}
        ${this._select("keypad_density", KEYPAD_DENSITIES, t("overviewCard.editor.keypadDensity"), c.keypad_density, densityLabel)}
        ${this._select("pin_prompt_arm", PIN_PROMPTS, t("overviewCard.settings.pinPromptArm.label"), c.pin_prompt_arm, promptLabel)}
        ${this._select("pin_prompt_disarm", PIN_PROMPTS, t("overviewCard.settings.pinPromptDisarm.label"), c.pin_prompt_disarm, promptLabel)}
        ${this._autoToggle("pin_takeover_enabled", t("overviewCard.editor.pinTakeoverEnabled"), c.pin_takeover_enabled)}
        ${this._autoNumber("pin_takeover_timeout", t("overviewCard.editor.pinTakeoverTimeout"), c.pin_takeover_timeout, 10, 120)}
        `)}

        ${section("sos", t("overviewCard.settings.sos.title"), ["show_sos_incidents", "show_duress_incidents", "show_sos_acknowledge", "show_sos_clear", "show_sos_button", "sos_button_hold_seconds"], `
        <div class="hint">${t("overviewCard.settings.sos.description")}</div>
        ${this._autoToggle("show_sos_incidents", t("overviewCard.settings.sos.showSosIncidents.label"), c.show_sos_incidents)}
        <div class="hint">${t("overviewCard.settings.sos.showSosIncidents.description")}</div>
        ${this._autoToggle("show_duress_incidents", t("overviewCard.settings.sos.showDuressIncidents.label"), c.show_duress_incidents)}
        <div class="hint">${t("overviewCard.settings.sos.showDuressIncidents.description")}</div>
        ${this._autoToggle("show_sos_acknowledge", t("overviewCard.settings.sos.showAcknowledge.label"), c.show_sos_acknowledge)}
        ${this._autoToggle("show_sos_clear", t("overviewCard.settings.sos.showClear.label"), c.show_sos_clear)}
        ${this._autoToggle("show_sos_button", t("overviewCard.settings.sos.showButton.label"), c.show_sos_button)}
        <div class="hint">${t("overviewCard.settings.sos.showButton.description")}</div>
        ${this._autoNumber("sos_button_hold_seconds", t("overviewCard.settings.sos.holdSeconds.label"), c.sos_button_hold_seconds, 2, 10)}
        <div class="hint">${t("overviewCard.settings.sos.holdSeconds.description")}</div>
        `)}

        ${section("hidden", t("card.editor.hiddenAction.title"), ["hidden_action_enabled", "hidden_action_gesture", "hidden_action_hold_seconds", "hidden_action_pin_button", "hidden_action_confirm"], `
        <div class="hint">${t("card.editor.hiddenAction.description")}</div>
        ${this._toggle("hidden_action_enabled", t("card.editor.hiddenAction.enabled"), c.hidden_action_enabled)}
        ${this._select("hidden_action_gesture", HIDDEN_GESTURES, t("card.editor.hiddenAction.gesture"), c.hidden_action_gesture, gestureLabel)}
        <label>${t("card.editor.hiddenAction.holdSeconds")}<input type="number" min="2" max="10" step="1" data-key="hidden_action_hold_seconds" value="${c.hidden_action_hold_seconds || 3}"></label>
        ${c.hidden_action_gesture === "hold_pin_button" ? this._select("hidden_action_pin_button", HIDDEN_PIN_BUTTONS, t("card.editor.hiddenAction.pinButton"), c.hidden_action_pin_button || "0", value => value) : ""}
        ${this._toggle("hidden_action_confirm", t("card.editor.hiddenAction.confirm"), c.hidden_action_confirm)}
        ${c.hidden_action_gesture === "hold_disarm" ? `<div class="hint">${t("card.editor.hiddenAction.disarmWarning")}</div>` : ""}
        `)}
      </div>
    `;

    this.querySelectorAll("details[data-section]").forEach(el => {
      el.addEventListener("toggle", () => {
        if (el.open) this._openSections.add(el.dataset.section);
        else this._openSections.delete(el.dataset.section);
      });
    });
    this.querySelectorAll("[data-key]").forEach(el => {
      el.onchange = () => {
        const key = el.dataset.key;
        this._changed({ [key]: this._fieldValue(el) });
      };
    });
    this.querySelector("[data-size-preset]")?.addEventListener("change", event => {
      const value = event.target.value;
      if (value === "custom") {
        this._sizeMode = "custom";
        this._render();
        return;
      }
      this._sizeMode = "preset";
      this._changed({ size: value === "auto" ? "auto" : Number(value) });
    });
  }
}

if (!customElements.get("rubise-alarm-card-editor")) {
  customElements.define("rubise-alarm-card-editor", RubiseAlarmCardEditor);
}
