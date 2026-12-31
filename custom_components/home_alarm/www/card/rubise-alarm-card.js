import {
  actionRequiresPin,
  commandForMode,
  createLocalCountdown,
  findAlarmEntity,
  formatActivityTime,
  formatCountdown,
  getCountdownRemaining,
  normalizeCardSize,
  modeForCommand,
  normalizeThemeGlow,
  requestId,
  resolveOptimisticDisplayState,
  resolveLayout,
  sanitizeConfig,
  secondsRemaining,
  targetStateForCommand,
} from "./rubise-alarm-card-helpers.js?v=19";
import { CARD_CSS } from "./rubise-alarm-card-styles.js?v=27";
import "./rubise-alarm-card-editor.js?v=66";
import { formatTime } from "../home_alarm/utils.js?v=34";
import { heartguard } from "../home_alarm/components/rubise_brand.js?v=1";
import {
  createCardTranslator,
  resolveArmActionLabel,
  resolveCardLanguage,
  resolveModeDisplayLabel,
  resolveSensorSourceLabel,
  resolveSensorStateLabel,
  resolveSensorTypeLabel,
  resolveStateDisplayLabel,
} from "./rubise-alarm-card-i18n.js?v=67";

const Lit = window.LitElement
  ? { LitElement: window.LitElement, html: window.html, css: window.css }
  : {};
const LitElement = Lit.LitElement || Object.getPrototypeOf(customElements.get("ha-card"));
const html = Lit.html || window.html || ((strings, ...values) => ({ _$litType$: 1, strings, values }));
const cssTag = Lit.css || window.css;

function cssFromString(text) {
  if (!cssTag) return undefined;
  const strings = [text];
  strings.raw = [text];
  return cssTag(strings);
}

const CARD_STYLES = cssFromString(CARD_CSS);
const LAYOUT_DEFAULTS = {
  compact: { active_sensor_limit: 0, recent_activity_limit: 0, keypad_mode: "auto", keypad_density: "compact" },
  standard: { active_sensor_limit: 0, recent_activity_limit: 1, keypad_mode: "always", keypad_density: "balanced" },
  monitor: { active_sensor_limit: 5, recent_activity_limit: 5, keypad_mode: "auto", keypad_density: "compact" },
  wall: { active_sensor_limit: 3, recent_activity_limit: 3, keypad_mode: "always", keypad_density: "comfortable" },
};
const PIN_PROMPT_OPTIONS = new Set(["system", "always", "on_reject"]);
const CARD_THEME_OPTIONS = new Set(["rubise", "merlot", "blue", "noir", "red", "gold", "green", "pink"]);
const KEYPAD_SIZE_OPTIONS = new Set(["auto", "small", "medium", "large", "xl", "custom"]);
const KEYPAD_DENSITY_OPTIONS = new Set(["compact", "balanced", "comfortable"]);
const KEYPAD_SIZE_PRESETS = { small: 48, medium: 56, large: 68, xl: 82 };
const ACTIVITY_TIME_FORMATS = new Set(["elapsed", "clock", "both"]);
const MORE_VIEW_MODES = new Set(["takeover", "dialog"]);
const SOS_TOGGLE_DEFAULTS = {
  show_sos_incidents: true,
  show_duress_incidents: false,
  show_sos_button: false,
  show_sos_acknowledge: true,
  show_sos_clear: true,
};
const SOS_BUTTON_HOLD_DEFAULT = 3;
// Smaller differences are network delay and the whole-second server time.
const CLOCK_OFFSET_TOLERANCE_MS = 1500;
const CONTACT_CHECK_WARNING = "overviewCard.openSensors.verificationFailed";
const HIDDEN_GESTURES = new Set([
  "corner_top_left",
  "corner_top_right",
  "corner_bottom_left",
  "corner_bottom_right",
  "hold_disarm",
  "hold_pin_button",
  "visible_sos_button",
  "disabled",
]);
const HIDDEN_PIN_BUTTONS = new Set(["0","1","2","3","4","5","6","7","8","9","clear","enter"]);
const OVERVIEW_CACHE_KEYS = new Set([
  "theme",
  "match_theme_elements",
  "size",
  "show_header_icon",
  "theme_glow",
  "layout",
  "keypad_mode",
  "pin_prompt_arm",
  "pin_prompt_disarm",
  "pin_takeover_enabled",
  "pin_takeover_timeout",
  "keypad_button_size",
  "keypad_density",
  "unavailable_grace_seconds",
  "show_sos_incidents",
  "show_duress_incidents",
  "show_sos_button",
  "sos_button_hold_seconds",
  "show_sos_acknowledge",
  "show_sos_clear",
]);

class RubiseAlarmCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _status: { state: true },
    _error: { state: true },
    _feedback: { state: true },
    _pin: { state: true },
    _layout: { state: true },
    _now: { state: true },
    _pendingCommand: { state: true },
    _selectedCommand: { state: true },
    _countdown: { state: true },
    _pinTakeover: { state: true },
    _moreView: { state: true },
    _hiddenActionConfirm: { state: true },
    _openSensorPrompt: { state: true },
    _resolvedIconUrl: { state: true },
    _staleDisplay: { state: true },
  };

  static styles = CARD_STYLES ? [CARD_STYLES] : [];

  constructor() {
    super();
    this._updatesGeneration = 0;
    this._updatesConnection = null;
    this._statusRequestGeneration = 0;
    this._statusRequest = null;
    this._clockOffset = 0;
    this._statusLoadedAt = 0;
  }

  static getConfigElement() {
    return document.createElement("rubise-alarm-card-editor");
  }

  static getStubConfig(hass) {
    return {
      type: "custom:rubise-alarm-card",
      entity: findAlarmEntity(hass, "alarm_control_panel.home_alarm") || "alarm_control_panel.home_alarm",
      layout: "auto",
    };
  }

  setConfig(config) {
    const previousEntity = this._config?.entity || "";
    this._config = sanitizeConfig(config || {});
    this._pin = "";
    if (previousEntity && previousEntity !== this._config.entity) {
      this._status = null;
      this._lastGoodStatus = null;
      this._lastGoodEntityState = null;
      this._lastGoodEntityId = null;
      this._entityUnavailableSince = null;
      this._statusUnavailableSince = null;
      this._staleDisplay = false;
    } else if (!this._status && this._lastGoodStatus) {
      this._status = this._lastGoodStatus;
    } else if (!this._status) {
      this._status = null;
    }
    this._error = null;
    this._selectedCommand = null;
    this._pendingCommand = null;
    this._pinTakeover = null;
    this._openSensorPrompt = null;
    this._moreView = null;
    this._lastCredentialFeedbackId = "";
    this._hiddenActionConfirm = null;
    this._countdown = null;
    this._countdownSignature = "";
    this._resetIconProbe();
    this._statusRequestGeneration += 1;
    this._statusRequest = null;
    if (this.isConnected) {
      void this._loadStatus();
      void this._setupUpdates();
    }
  }

  willUpdate(changedProps) {
    if (changedProps.has("hass") || changedProps.has("_config")) {
      this._refreshEntityCache();
    }
    if (this._feedback?.key === CONTACT_CHECK_WARNING && this._effectiveStatus()?.open_sensor_check_failed) {
      clearTimeout(this._feedbackTimer);
      this._feedback = null;
    }
  }

  connectedCallback() {
    super.connectedCallback();
    this._setupResize();
    this._startClock();
    this._loadStatus();
    this._setupUpdates();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._updatesGeneration += 1;
    this._statusRequestGeneration += 1;
    this._statusRequest = null;
    this._updatesConnection = null;
    this._clearPin();
    this._unsubEvents?.();
    this._unsubEvents = null;
    clearInterval(this._pollTimer);
    clearInterval(this._clockTimer);
    clearTimeout(this._pinTimer);
    clearTimeout(this._refreshTimer);
    clearTimeout(this._feedbackTimer);
    clearTimeout(this._takeoverCloseTimer);
    clearTimeout(this._hiddenActionTimer);
    clearTimeout(this._hiddenActionConfirmTimer);
    clearTimeout(this._hiddenActionClickGuardTimer);
    this._resizeObserver?.disconnect();
    this._pendingCommand = null;
    this._selectedCommand = null;
    this._pinTakeover = null;
    this._openSensorPrompt = null;
    this._moreView = null;
    this._hiddenActionConfirm = null;
    this._countdown = null;
  }

  getCardSize() {
    const base = this._layout === "compact" ? 4 : this._layout === "wall" ? 9 : 6;
    const scale = Math.min(2, Math.max(0.75, this._cardScale()));
    return Math.max(3, Math.round(base * scale));
  }

  getGridOptions() {
    // The card grows with its keypad, countdowns and activity, so let a
    // sections view size the row from the content; a fixed row count let the
    // keypad spill over the cards below it.
    return { rows: "auto", columns: this._layout === "compact" ? 6 : 12 };
  }

  _fallbackStyles() {
    return CARD_STYLES ? html`` : html`<style>${CARD_CSS}</style>`;
  }

  _t(key, vars) {
    return createCardTranslator(this._config, this.hass, this._effectiveStatus())(key, vars);
  }

  _language() {
    return resolveCardLanguage(this._config, this.hass, this._effectiveStatus());
  }

  _clockFormat() {
    return this._effectiveStatus()?.clock_format || "auto";
  }

  _formatTime(value, fallback = "") {
    return formatTime(value, {
      clockFormat: this._clockFormat(),
      language: this._language(),
      timeZone: this.hass?.config?.time_zone,
      fallback,
    });
  }

  _durationLabel(seconds) {
    const total = Math.max(0, Math.floor(Number(seconds) || 0));
    const minutes = Math.floor(total / 60);
    const secs = total % 60;
    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  _serverNow() {
    return (this._now || Date.now()) + this._clockOffset;
  }

  // Tablets often run a little fast or slow, so times that Home Assistant sent
  // are compared with its clock instead of this device's.
  _syncServerClock(serverTime, requestedAt, receivedAt = Date.now()) {
    const server = Date.parse(String(serverTime || ""));
    if (!Number.isFinite(server)) return;
    const measured = server - (requestedAt + receivedAt) / 2;
    if (Math.abs(measured - this._clockOffset) > CLOCK_OFFSET_TOLERANCE_MS) this._clockOffset = Math.round(measured);
  }

  _elapsedSince(value) {
    if (!value) return "";
    const ts = new Date(value).getTime();
    if (!Number.isFinite(ts)) return "";
    return this._durationLabel(Math.max(0, (this._serverNow() - ts) / 1000));
  }

  _settingLimit(key, legacyKey, fallback) {
    const layoutFallback = this._layoutDefaults()?.[key] ?? fallback;
    const cardValue = this._config?.[key];
    const legacyValue = legacyKey ? this._config?.[legacyKey] : undefined;
    const statusValue = this._statusOverviewSetting(key, layoutFallback);
    const raw = cardValue !== undefined && cardValue !== "auto"
      ? cardValue
      : legacyValue !== undefined && legacyValue !== "auto"
        ? legacyValue
        : statusValue;
    const parsed = Number(raw);
    if (!Number.isInteger(parsed)) return layoutFallback;
    return Math.min(10, Math.max(0, parsed));
  }

  _overviewSetting(key, fallback) {
    return this._resolveCardSetting(key, fallback);
  }

  _resolveCardSetting(key, fallback) {
    const cardValue = this._config?.[key];
    if (cardValue !== undefined && cardValue !== "auto") return cardValue;
    const statusValue = this._statusOverviewSetting(key, fallback);
    if (statusValue !== undefined) return statusValue;
    const cachedValue = this._cachedOverviewSetting(key);
    return cachedValue === undefined ? fallback : cachedValue;
  }

  _statusOverviewSetting(key, fallback) {
    const settings = this._status?.overview_card;
    if (!settings || typeof settings !== "object" || settings[key] === undefined) return undefined;
    const statusLayout = settings.layout === "wall_panel" ? "wall" : settings.layout;
    const cardLayout = this._config?.layout === "wall_panel" ? "wall" : this._config?.layout;
    const perCardLayout = cardLayout && cardLayout !== "auto" && cardLayout !== statusLayout;
    const standardDefaults = LAYOUT_DEFAULTS.standard;
    if (perCardLayout && Object.prototype.hasOwnProperty.call(standardDefaults, key) && settings[key] === standardDefaults[key]) {
      return fallback;
    }
    return settings[key];
  }

  _cachedOverviewSetting(key) {
    if (!OVERVIEW_CACHE_KEYS.has(key)) return undefined;
    try {
      const raw = localStorage.getItem(`rubise_alarm_card_${key}`);
      if (raw === null || raw === "") return undefined;
      if (key === "theme") {
        const theme = String(raw).trim().toLowerCase();
        return CARD_THEME_OPTIONS.has(theme) ? theme : undefined;
      }
      if (key === "size") return normalizeCardSize(raw, 100);
      if (key === "match_theme_elements" || key === "show_header_icon" || key === "pin_takeover_enabled") return raw !== "false";
      if (key === "theme_glow") return normalizeThemeGlow(raw, undefined);
      if (key === "pin_takeover_timeout") {
        const timeout = Number.parseInt(raw, 10);
        return Number.isFinite(timeout) ? Math.min(120, Math.max(10, timeout)) : undefined;
      }
      if (key === "unavailable_grace_seconds") {
        const grace = Number.parseInt(raw, 10);
        return Number.isFinite(grace) ? Math.min(30, Math.max(0, grace)) : undefined;
      }
      if (key in SOS_TOGGLE_DEFAULTS) return raw === "true" ? true : raw === "false" ? false : undefined;
      if (key === "sos_button_hold_seconds") {
        const hold = Number.parseInt(raw, 10);
        return Number.isFinite(hold) ? Math.min(10, Math.max(2, hold)) : undefined;
      }
      if (key === "layout") return ["auto", "compact", "standard", "monitor", "wall", "wall_panel"].includes(raw) ? raw : undefined;
      if (key === "keypad_mode") return ["auto", "always", "hidden"].includes(raw) ? raw : undefined;
      if (key === "pin_prompt_arm" || key === "pin_prompt_disarm") return PIN_PROMPT_OPTIONS.has(raw) ? raw : undefined;
      if (key === "keypad_button_size") return KEYPAD_SIZE_OPTIONS.has(raw) ? raw : undefined;
      if (key === "keypad_density") return KEYPAD_DENSITY_OPTIONS.has(raw) ? raw : undefined;
    } catch (err) {
      return undefined;
    }
    return undefined;
  }

  _cacheOverviewSettings(status = this._status) {
    const settings = status?.overview_card;
    if (!settings || typeof settings !== "object") return;
    try {
      for (const key of OVERVIEW_CACHE_KEYS) {
        const value = settings[key];
        if (value !== undefined && value !== null) {
          localStorage.setItem(`rubise_alarm_card_${key}`, String(value));
        }
      }
    } catch (err) {
      // localStorage may be unavailable in private/restricted browser contexts.
    }
  }

  _layoutDefaults() {
    return LAYOUT_DEFAULTS[this._layout || "standard"] || LAYOUT_DEFAULTS.standard;
  }

  _activeSensorLimit() {
    if (this._config?.show_active_sensors === false) return 0;
    return this._settingLimit("active_sensor_limit", null, this._layoutDefaults().active_sensor_limit);
  }

  _showHistoryButton() {
    // The button opens the Alarm History panel, so it is shown only while that panel is on.
    if (!this._config?.show_history_button) return false;
    return this._effectiveStatus()?.capabilities?.history_panel === true;
  }

  _recentActivityLimit() {
    if (this._config?.show_recent_sensors === false) return 0;
    return this._settingLimit("recent_activity_limit", "recent_sensor_count", this._layoutDefaults().recent_activity_limit);
  }

  _pinPromptSetting(key) {
    const value = String(this._overviewSetting(key, "system") || "system").trim().toLowerCase();
    return PIN_PROMPT_OPTIONS.has(value) ? value : "system";
  }

  _pinPromptSettings() {
    return {
      pin_prompt_arm: this._pinPromptSetting("pin_prompt_arm"),
      pin_prompt_disarm: this._pinPromptSetting("pin_prompt_disarm"),
    };
  }

  _showSensorSource() {
    return this._overviewSetting("show_sensor_source", true) !== false;
  }

  _showSensorDuration() {
    return this._overviewSetting("show_sensor_duration", true) !== false;
  }

  _fastFeedbackEnabled() {
    return this._overviewSetting("fast_feedback", true) !== false;
  }

  _unavailableGraceSeconds() {
    const raw = Number.parseInt(this._overviewSetting("unavailable_grace_seconds", 3), 10);
    return Number.isFinite(raw) ? Math.min(30, Math.max(0, raw)) : 3;
  }

  _sosSetting(key) {
    const value = this._overviewSetting(key, SOS_TOGGLE_DEFAULTS[key]);
    return typeof value === "boolean" ? value : SOS_TOGGLE_DEFAULTS[key];
  }

  _sosButtonHoldSeconds() {
    const value = Number(this._overviewSetting("sos_button_hold_seconds", SOS_BUTTON_HOLD_DEFAULT));
    return Number.isFinite(value) ? value : SOS_BUTTON_HOLD_DEFAULT;
  }

  _pinTakeoverEnabled() {
    return this._overviewSetting("pin_takeover_enabled", true) !== false;
  }

  _pinTakeoverTimeout() {
    const raw = Number.parseInt(this._overviewSetting("pin_takeover_timeout", 30), 10);
    return Number.isFinite(raw) ? Math.min(120, Math.max(10, raw)) : 30;
  }

  _keypadDensity() {
    const value = String(this._overviewSetting("keypad_density", this._layoutDefaults().keypad_density || "balanced") || "balanced").trim().toLowerCase();
    return KEYPAD_DENSITY_OPTIONS.has(value) ? value : "balanced";
  }

  _keypadButtonSize() {
    const value = String(this._overviewSetting("keypad_button_size", "auto") || "auto").trim().toLowerCase();
    return KEYPAD_SIZE_OPTIONS.has(value) ? value : "auto";
  }

  _keypadBaseSize(layout = this._layout || "standard") {
    const configured = this._keypadButtonSize();
    if (configured !== "auto" && configured !== "custom") return KEYPAD_SIZE_PRESETS[configured] || 60;
    return {
      compact: 54,
      monitor: 54,
      wall: 76,
      standard: 60,
    }[layout] || 60;
  }

  _keypadGapBase() {
    return {
      compact: 8,
      balanced: 12,
      comfortable: 16,
    }[this._keypadDensity()] || 12;
  }

  _cardSize() {
    return normalizeCardSize(this._overviewSetting("size", 100), 100);
  }

  _cardScale() {
    return this._cardSize() / 100;
  }

  _scaledPx(base, min, max) {
    const value = base * this._cardScale();
    return `${Math.min(max, Math.max(min, value)).toFixed(2)}px`;
  }

  _scaledRem(base, min, max) {
    const value = base * this._cardScale();
    return `${Math.min(max, Math.max(min, value)).toFixed(3)}rem`;
  }

  _cardScaleStyle(layout = this._layout || "standard") {
    const scale = this._cardScale();
    const maxWidthBase = layout === "compact" ? 500 : layout === "wall" ? 640 : layout === "monitor" ? 620 : 560;
    const keySize = this._keypadBaseSize(layout);
    const keyGap = this._keypadGapBase();
    const density = this._keypadDensity();
    return [
      `--sac-scale:${scale}`,
      `--sac-keypad-density:${density}`,
      `--sac-card-max-width:${this._scaledPx(maxWidthBase, 320, 1280)}`,
      `--sac-actions-width:${this._scaledPx(520, 280, 920)}`,
      `--sac-card-padding:${this._scaledPx(layout === "compact" ? 16 : layout === "wall" ? 24 : 20, 12, 56)}`,
      `--sac-card-gap:${this._scaledPx(layout === "compact" ? 13 : layout === "wall" ? 22 : 16, 10, 48)}`,
      `--sac-header-gap:${this._scaledPx(14, 10, 30)}`,
      `--sac-brand-gap:${this._scaledPx(13, 10, 28)}`,
      `--sac-header-icon-size:${this._scaledPx(46, 38, 88)}`,
      `--sac-title-size:${this._scaledRem(layout === "compact" ? 1.18 : 1.32, 1.0, 2.2)}`,
      `--sac-subtitle-size:${this._scaledRem(0.9, 0.78, 1.25)}`,
      `--sac-pill-height:${this._scaledPx(36, 32, 58)}`,
      `--sac-pill-padding:${this._scaledPx(14, 12, 24)}`,
      `--sac-action-height:${this._scaledPx(layout === "wall" ? 68 : 56, 44, 118)}`,
      `--sac-action-font-size:${this._scaledRem(layout === "wall" ? 1.22 : 1.05, 0.94, 1.72)}`,
      `--sac-action-gap:${this._scaledPx(14, 10, 32)}`,
      `--sac-pin-height:${this._scaledPx(density === "compact" ? 40 : density === "comfortable" ? 50 : 44, 36, 78)}`,
      `--sac-key-size:${this._scaledPx(keySize, 44, 120)}`,
      `--sac-key-gap:${this._scaledPx(keyGap, 6, 28)}`,
      `--sac-key-font-size:${this._scaledRem(1.38, 1.12, 2.2)}`,
      `--sac-activity-padding:${this._scaledPx(14, 12, 30)}`,
      `--sac-activity-icon-size:${this._scaledPx(42, 36, 76)}`,
    ].join(";");
  }

  _cardTheme() {
    const value = String(this._overviewSetting("theme", "rubise") || "rubise").trim().toLowerCase();
    return CARD_THEME_OPTIONS.has(value) ? value : "rubise";
  }

  _matchThemeElements() {
    return this._overviewSetting("match_theme_elements", true) !== false;
  }

  _themeGlow() {
    return normalizeThemeGlow(this._overviewSetting("theme_glow", "soft"), "soft");
  }

  _showHeaderIcon() {
    return this._overviewSetting("show_header_icon", true) !== false;
  }

  _cardTitle() {
    const raw = String(this._config?.name || "").trim();
    return raw ? raw.slice(0, 128) : this._t("card.title");
  }

  _activityTimeFormat() {
    const value = String(this._overviewSetting("activity_time_format", "elapsed") || "elapsed").trim().toLowerCase();
    return ACTIVITY_TIME_FORMATS.has(value) ? value : "elapsed";
  }

  _moreViewMode() {
    const value = String(this._overviewSetting("more_view_mode", "takeover") || "takeover").trim().toLowerCase();
    return MORE_VIEW_MODES.has(value) ? value : "takeover";
  }

  _resetIconProbe() {
    this._iconProbeKey = "";
    this._iconProbeRunning = false;
    this._resolvedIconUrl = "";
  }

  _iconCandidates() {
    const configured = String(this._config?.icon_url || "").trim();
    // Only probe an icon the user configured; no default icon file ships, so
    // probing defaults only produced 404s on every load.
    return configured ? [configured] : [];
  }

  _ensureHeaderIconProbe() {
    if (!this._showHeaderIcon()) return;
    const candidates = this._iconCandidates();
    if (!candidates.length) return;
    const key = candidates.join("|");
    if (this._iconProbeKey === key || this._iconProbeRunning) return;
    this._iconProbeKey = key;
    this._iconProbeRunning = true;
    this._resolvedIconUrl = "";
    this._probeHeaderIcon(candidates);
  }

  _probeHeaderIcon(candidates, index = 0) {
    if (index >= candidates.length) {
      this._iconProbeRunning = false;
      this._resolvedIconUrl = "";
      return;
    }
    const url = candidates[index];
    const image = new Image();
    image.onload = () => {
      this._iconProbeRunning = false;
      this._resolvedIconUrl = url;
    };
    image.onerror = () => this._probeHeaderIcon(candidates, index + 1);
    image.src = url;
  }

  _renderHeaderIcon() {
    if (!this._showHeaderIcon()) return html``;
    this._ensureHeaderIconProbe();
    return html`
      <div class="sac-header-icon sac-brand-icon" aria-hidden="true">
        ${this._resolvedIconUrl
          ? html`<img class="sac-brand-image" src=${this._resolvedIconUrl} alt="">`
          : heartguard(html)}
      </div>
    `;
  }

  _colorMode() {
    if (typeof this.hass?.themes?.darkMode === "boolean") {
      return this.hass.themes.darkMode ? "dark" : "light";
    }
    if (window.matchMedia?.("(prefers-color-scheme: light)")?.matches) return "light";
    return "dark";
  }

  _setupResize() {
    if (this._resizeObserver) return;
    this._resizeObserver = new ResizeObserver(entries => {
      const width = entries[0]?.contentRect?.width || this.offsetWidth;
      this._layout = resolveLayout(this._layoutConfig(), width, window);
    });
    this._resizeObserver.observe(this);
  }

  _layoutConfig() {
    const config = this._config || {};
    const configuredLayout = config.layout && config.layout !== "auto"
      ? config.layout
      : (this._status?.overview_card?.layout || this._lastGoodStatus?.overview_card?.layout);
    const layout = configuredLayout === "wall_panel" ? "wall" : configuredLayout;
    return { ...config, layout: layout || "auto" };
  }

  _startClock() {
    clearInterval(this._clockTimer);
    this._now = Date.now();
    this._clockTimer = setInterval(() => {
      this._now = Date.now();
      const status = this._effectiveStatus();
      const timer = status?.timers;
      const lock = status?.lockout;
      const localDone = this._countdown && getCountdownRemaining(this._countdown, this._now) === 0;
      if (localDone && !this._countdown.refreshQueued) {
        this._countdown = { ...this._countdown, refreshQueued: true };
        this._scheduleRefresh(250);
      }
      if ((timer?.ends_at && secondsRemaining(timer.ends_at, this._serverNow()) === 0) || (lock?.ends_at && secondsRemaining(lock.ends_at, this._serverNow()) === 0)) {
        this._scheduleRefresh(250);
      }
      this._expireVisualState();
    }, 1000);
  }

  async _setupUpdates() {
    if (!this.hass?.connection || !this._config) return;
    const connection = this.hass.connection;
    const generation = ++this._updatesGeneration;
    this._updatesConnection = connection;
    this._unsubEvents?.();
    this._unsubEvents = null;
    clearInterval(this._pollTimer);
    const mode = this._config.update_mode;
    // Home Assistant only lets administrators subscribe, and logs an error for anyone else.
    const refused = mode === "auto" && this.hass.user?.is_admin === false;
    if (mode !== "polling" && !refused) {
      try {
        const unsubscribe = await connection.subscribeEvents(
          event => this._handleCardUpdateEvent(event),
          "home_alarm_card_update",
        );
        if (
          generation !== this._updatesGeneration
          || !this.isConnected
          || this._updatesConnection !== connection
        ) {
          unsubscribe?.();
          return;
        }
        this._unsubEvents = unsubscribe;
      } catch (err) {
        if (generation !== this._updatesGeneration || !this.isConnected) return;
        if (mode === "events") this._feedback = { type: "warn", message: this._t("card.messages.eventsUnavailable") };
      }
    }
    if (generation !== this._updatesGeneration || !this.isConnected) return;
    if (mode === "polling" || (mode === "auto" && !this._unsubEvents)) {
      this._pollTimer = setInterval(() => this._loadStatus(), this._dynamicPollMs());
    }
  }

  _scheduleRefresh(delay = 250) {
    clearTimeout(this._refreshTimer);
    this._refreshTimer = setTimeout(() => this._loadStatus(), delay);
  }

  _handleCardUpdateEvent(event) {
    const data = event?.data || event || {};
    const state = data.new_state || data.state || "";
    if (state) this._applyImmediateAlarmState(state, data);
    if (data.credential_auth) {
      const current = this._effectiveStatus() || {};
      const next = { ...current, credential_auth: data.credential_auth };
      this._status = next;
      this._lastGoodStatus = { ...(this._lastGoodStatus || {}), credential_auth: data.credential_auth };
    }
    if (data.credential_feedback) {
      const current = this._effectiveStatus() || {};
      this._status = { ...current, credential_feedback: data.credential_feedback };
      this._lastGoodStatus = { ...(this._lastGoodStatus || {}), credential_feedback: data.credential_feedback };
    }
    this._applyCredentialFeedback(data.credential_feedback);
    this._scheduleRefresh(data.reason === "state_changed" ? 50 : 150);
  }

  updated(changedProps) {
    const previousHass = changedProps.get("hass");
    if (
      changedProps.has("hass")
      && previousHass
      && previousHass.connection !== this.hass?.connection
      && this.isConnected
    ) {
      void this._loadStatus();
      void this._setupUpdates();
    }
  }

  _applyCredentialFeedback(feedback) {
    if (!feedback?.feedback_id || feedback.feedback_id === this._lastCredentialFeedbackId) return;
    const expiresAt = Date.parse(String(feedback.expires_at || ""));
    if (!Number.isFinite(expiresAt) || expiresAt <= this._serverNow()) return;
    this._lastCredentialFeedbackId = feedback.feedback_id;
    this._setFeedback(
      "success",
      "card.credentialAuth.ready",
      { user: feedback.user_name || this._t("common.unknown") },
      Math.max(500, expiresAt - this._serverNow()),
    );
  }

  _dynamicPollMs() {
    const status = this._effectiveStatus();
    if (!status) return 10000;
    if (status?.timers?.kind || status?.lockout?.active || ["pending", "triggered"].includes(status.state)) return 1000;
    return 7000;
  }

  _isUsableAlarmState(state) {
    const value = String(state || "").trim().toLowerCase();
    return Boolean(value && !["unknown", "unavailable", "none"].includes(value));
  }

  _isUsableStatus(status) {
    return Boolean(status?.available !== false && this._isUsableAlarmState(status?.state));
  }

  _markStatusUnavailable() {
    if (!this._statusUnavailableSince) {
      this._statusUnavailableSince = Date.now();
    }
  }

  _clearStatusUnavailable() {
    this._statusUnavailableSince = null;
    this._staleDisplay = false;
  }

  _withinUnavailableGrace(since = this._statusUnavailableSince) {
    const graceMs = this._unavailableGraceSeconds() * 1000;
    if (!since || graceMs <= 0) return false;
    return Date.now() - since <= graceMs;
  }

  // The alarm entity, or null when it has no real state. Home Assistant keeps
  // the last states while the connection is down, so those don't count.
  _liveEntity() {
    if (!this.hass || this.hass.connected === false) return null;
    const entityId = findAlarmEntity(this.hass, this._config?.entity);
    const entityState = entityId ? this.hass.states?.[entityId] : null;
    return this._usableEntityState(entityState) ? { entityId, entityState } : null;
  }

  _canUseLastKnownStatus() {
    if (!this._lastGoodStatus || this._unavailableGraceSeconds() <= 0) return false;
    // A live entity keeps the last status current even when a refresh fails.
    if (this._liveEntity()) return true;
    return this._withinUnavailableGrace(this._entityUnavailableSince || this._statusUnavailableSince);
  }

  _unavailableStatus() {
    return { ...(this._lastGoodStatus || {}), available: false, state: "unavailable", stale: false, timers: {} };
  }

  _effectiveStatus() {
    if (this._isUsableStatus(this._status) || this._status?.stale) return this._status;
    if (this._canUseLastKnownStatus()) {
      return {
        ...this._lastGoodStatus,
        stale: true,
        stale_since: this._statusUnavailableSince || this._entityUnavailableSince || null,
      };
    }
    return this._status;
  }

  _applyLastKnownStatus() {
    if (!this._canUseLastKnownStatus()) return false;
    this._status = {
      ...this._lastGoodStatus,
      stale: true,
      stale_since: this._statusUnavailableSince || this._entityUnavailableSince || Date.now(),
    };
    this._staleDisplay = true;
    this._error = null;
    return true;
  }

  _expireLastKnownStatusIfNeeded() {
    if (!this._staleDisplay) return;
    if (this._canUseLastKnownStatus()) return;
    this._staleDisplay = false;
    this._status = this._unavailableStatus();
    this._syncCountdown(this._status);
  }

  _expireLastKnownEntityIfNeeded() {
    if (!this._entityUnavailableSince || this._liveEntity()) return;
    if (this._withinUnavailableGrace(this._entityUnavailableSince)) return;
    if (this.hass?.connected !== false) {
      // Without an entity, a status loaded since then is still the alarm's own.
      if (!this._lastGoodEntityState || this._statusLoadedAt >= this._entityUnavailableSince) return;
    }
    if (this._isUsableStatus(this._status) || this._status?.stale) {
      this._status = this._unavailableStatus();
      this._staleDisplay = false;
      this._syncCountdown(this._status);
    }
  }

  _usableEntityState(entityState) {
    return Boolean(entityState && this._isUsableAlarmState(entityState.state));
  }

  _stateDisplayName(state) {
    const value = String(state || "").trim();
    if (!value) return "Unknown";
    return value
      .split("_")
      .filter(Boolean)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ");
  }

  // A command or PIN question left on the screen belongs to the earlier state.
  _dropOutdatedPrompts(previousState, nextState) {
    if (!previousState || !nextState || previousState === nextState) return;
    this._openSensorPrompt = null;
    if (!this._pinTakeover?.active) this._selectedCommand = null;
  }

  _applyImmediateAlarmState(state, source = {}) {
    const nextState = String(state || "").trim();
    if (!this._isUsableAlarmState(nextState)) return false;
    const current = this._effectiveStatus() || this._lastGoodStatus || {};
    const currentState = String(current.state || "");
    const mode = source.mode
      || source.attributes?.mode
      || source.attributes?.armed_mode
      || (nextState.startsWith("armed_") ? nextState : current.mode)
      || current.last_armed
      || "";
    const hasModes = Array.isArray(current.available_modes) && current.available_modes.length > 0;
    const next = {
      ...current,
      available: true,
      partial: !hasModes,
      stale: false,
      state: nextState,
      mode,
      display_state: this._stateDisplayName(nextState),
      entity_id: source.entity_id || current.entity_id || this._lastGoodEntityId || this._config?.entity || "",
      server_time: source.ts || source.last_changed || source.last_updated || new Date().toISOString(),
    };
    if (source.old_state && source.old_state !== nextState) next.previous_state = source.old_state;
    const liveTimer = this._liveTimerFromSource(nextState, source, current);
    if (liveTimer) {
      next.timers = liveTimer;
    }
    if (nextState === "disarmed") {
      next.timers = {};
      if (next.trigger) next.trigger = { ...next.trigger, active: false };
    } else if (!liveTimer && !["pending", "arming"].includes(nextState) && !String(nextState).startsWith("arming")) {
      next.timers = next.timers || {};
    }
    if (currentState === nextState && this._isUsableStatus(this._status)) {
      this._lastGoodStatus = { ...this._lastGoodStatus, ...next };
      this._status = { ...this._status, ...next };
      this._syncCountdown(this._status);
      this._reconcilePendingCommand(this._status);
      return false;
    }
    this._dropOutdatedPrompts(currentState, nextState);
    this._status = next;
    this._lastGoodStatus = next;
    this._clearStatusUnavailable();
    this._syncCountdown(next);
    this._reconcilePendingCommand(next);
    return true;
  }

  _overlayStatusWithLiveEntity(status) {
    if (!status || typeof status !== "object") return status;
    const entityId = findAlarmEntity(this.hass, this._config?.entity);
    const entityState = entityId ? this.hass?.states?.[entityId] : null;
    if (!this._usableEntityState(entityState)) return status;
    const liveState = String(entityState.state || "").trim();
    if (!liveState || liveState === status.state) {
      return {
        ...status,
        available: status.available !== false,
        entity_id: status.entity_id || entityId,
      };
    }
    const currentState = String(this._status?.state || "");
    const cardAlreadySawLiveState = currentState === liveState || this._lastGoodStatus?.state === liveState;
    const noUsableStatusYet = !this._isUsableStatus(this._status) && !this._isUsableStatus(this._lastGoodStatus);
    const pendingMatchesLiveState = this._pendingCommand && this._statusMatchesPending({ state: liveState }, this._pendingCommand);
    if (!cardAlreadySawLiveState && !noUsableStatusYet && !pendingMatchesLiveState) {
      return status;
    }
    const mode = entityState.attributes?.mode
      || entityState.attributes?.armed_mode
      || (liveState.startsWith("armed_") ? liveState : status.mode)
      || status.last_armed
      || "";
    const next = {
      ...status,
      available: true,
      stale: false,
      state: liveState,
      mode,
      display_state: this._stateDisplayName(liveState),
      entity_id: status.entity_id || entityId,
      server_time: entityState.last_updated || entityState.last_changed || status.server_time || new Date().toISOString(),
    };
    const liveTimer = this._liveTimerFromSource(liveState, {
      attributes: entityState.attributes || {},
      last_changed: entityState.last_changed,
      last_updated: entityState.last_updated,
      source: "ha_entity",
    }, status);
    if (liveTimer) next.timers = liveTimer;
    if (liveState === "disarmed") {
      next.timers = {};
      if (next.trigger) next.trigger = { ...next.trigger, active: false };
    }
    return next;
  }

  _refreshEntityCache() {
    if (!this.hass || !this._config) {
      if (this._lastGoodEntityState && !this._entityUnavailableSince) {
        this._entityUnavailableSince = Date.now();
      }
      return;
    }
    const live = this._liveEntity();
    if (live) {
      const { entityId, entityState } = live;
      const wasEntityUnavailable = Boolean(this._entityUnavailableSince);
      this._lastGoodEntityId = entityId;
      this._lastGoodEntityState = entityState;
      this._entityUnavailableSince = null;
      this._applyImmediateAlarmState(entityState.state, {
        entity_id: entityId,
        last_changed: entityState.last_changed,
        last_updated: entityState.last_updated,
        attributes: entityState.attributes || {},
        source: "ha_entity",
      });
      if (wasEntityUnavailable && !this._statusUnavailableSince && this._lastGoodStatus && !this._isUsableStatus(this._status)) {
        this._status = this._lastGoodStatus;
      }
      // Timers, sensors and incidents may have changed meanwhile.
      if (wasEntityUnavailable && this.isConnected) this._scheduleRefresh(100);
      return;
    }
    if (!this._entityUnavailableSince) {
      this._entityUnavailableSince = Date.now();
    }
  }

  _resolveDisplayEntity() {
    const entityId = findAlarmEntity(this.hass, this._config?.entity);
    const entityState = entityId ? this.hass?.states?.[entityId] : null;
    if (this._liveEntity()) {
      return { entityId, entityState, stale: false, unavailable: false };
    }
    const fallbackId = this._lastGoodEntityId || this._config?.entity || entityId || "";
    if (this._lastGoodEntityState && this._withinUnavailableGrace(this._entityUnavailableSince)) {
      return {
        entityId: fallbackId,
        entityState: this._lastGoodEntityState,
        stale: true,
        unavailable: false,
      };
    }
    return {
      entityId: fallbackId,
      entityState,
      stale: false,
      unavailable: true,
    };
  }

  async _loadStatus() {
    if (!this.hass) return;
    const hass = this.hass;
    const connection = hass.connection;
    const entity = this._config?.entity || "";
    const currentRequest = this._statusRequest;
    if (
      currentRequest
      && currentRequest.connection === connection
      && currentRequest.entity === entity
    ) {
      return currentRequest.promise;
    }
    const generation = ++this._statusRequestGeneration;
    const request = {
      connection,
      entity,
      promise: hass.callApi("GET", "home_alarm/card/status?include_health=0"),
    };
    this._statusRequest = request;
    const requestedAt = Date.now();
    try {
      const apiStatus = await request.promise;
      if (
        generation !== this._statusRequestGeneration
        || !this.isConnected
        || this.hass?.connection !== connection
        || (this._config?.entity || "") !== entity
      ) return;
      this._syncServerClock(apiStatus?.server_time, requestedAt);
      const status = this._overlayStatusWithLiveEntity(apiStatus);
      this._applyCredentialFeedback(status?.credential_feedback);
      if (this._isUsableStatus(status)) {
        this._dropOutdatedPrompts(this._lastGoodStatus?.state, status.state);
        this._statusLoadedAt = Date.now();
        this._lastGoodStatus = status;
        this._status = status;
        this._clearStatusUnavailable();
        this._cacheOverviewSettings(status);
        this._layout = resolveLayout(this._layoutConfig(), this.offsetWidth, window);
        this._syncCountdown(status);
        this._reconcilePendingCommand(status);
        return;
      }
      this._markStatusUnavailable();
      if (this._applyLastKnownStatus()) {
        this._layout = resolveLayout(this._layoutConfig(), this.offsetWidth, window);
        this._syncCountdown(this._status);
        this._reconcilePendingCommand(this._status);
        return;
      }
      this._status = status;
      this._staleDisplay = false;
      this._error = null;
      this._layout = resolveLayout(this._layoutConfig(), this.offsetWidth, window);
      this._syncCountdown(status);
      this._reconcilePendingCommand(status);
    } catch (err) {
      if (
        generation !== this._statusRequestGeneration
        || !this.isConnected
        || this.hass?.connection !== connection
        || (this._config?.entity || "") !== entity
      ) return;
      this._markStatusUnavailable();
      if (this._applyLastKnownStatus()) {
        this._layout = resolveLayout(this._layoutConfig(), this.offsetWidth, window);
        this._syncCountdown(this._status);
        this._reconcilePendingCommand(this._status);
        return;
      }
      this._staleDisplay = false;
      this._error = err?.message || this._t("card.messages.configError");
    } finally {
      if (this._statusRequest === request) this._statusRequest = null;
    }
  }

  _timerTargetState(timer, status = this._status) {
    if (timer?.kind === "exit_delay") {
      const mode = status?.mode || this._pendingCommand?.targetState;
      return String(mode || "").startsWith("armed_") ? mode : this._pendingCommand?.targetState || null;
    }
    if (timer?.kind === "entry_delay") return "triggered";
    return null;
  }

  _liveTimerFromSource(state, source = {}, current = {}) {
    const nextState = String(state || "");
    const attrs = source.attributes || {};
    const phase = String(source.phase || attrs.phase || "").toLowerCase();
    let kind = "";
    if (phase === "exit" || nextState === "arming" || nextState.startsWith("arming")) {
      kind = "exit_delay";
    } else if (phase === "entry" || nextState === "pending") {
      kind = "entry_delay";
    }
    if (!kind) return null;
    const rawRemaining = source.remaining_seconds ?? attrs.remaining_seconds ?? source.remaining;
    const remaining = Number(rawRemaining);
    const endsAt = source.ends_at || source.endsAt || source.deadline || "";
    if ((!Number.isFinite(remaining) || remaining <= 0) && !endsAt) return null;
    const mode = source.mode
      || attrs.mode
      || attrs.armed_mode
      || current.mode
      || this._pendingCommand?.targetState
      || "";
    const modeConfig = (current.available_modes || []).find(item => item.id === mode);
    const configuredTotal = kind === "exit_delay" ? modeConfig?.exit_delay : modeConfig?.entry_delay;
    const safeRemaining = Math.max(0, Math.ceil(Number.isFinite(remaining) ? remaining : 0));
    const total = Math.max(Number(configuredTotal || 0), safeRemaining, Number(current.timers?.total || 0), 1);
    return {
      kind,
      remaining: safeRemaining,
      total,
      started_at: null,
      ends_at: endsAt || null,
    };
  }

  _syncCountdown(status = this._status) {
    const lock = status?.lockout?.active
      ? { ...status.lockout, kind: "lockout", total: status.lockout.remaining }
      : null;
    const timer = lock || status?.timers;
    // Counting down to nothing: without auto-reset the alarm stays triggered.
    if (!timer?.kind || (timer.kind === "trigger_timeout" && timer.resets === false)) {
      this._countdown = null;
      this._countdownSignature = "";
      return;
    }
    const targetState = this._timerTargetState(timer, status);
    const signature = [
      timer.kind,
      timer.ends_at || "",
      timer.remaining ?? "",
      timer.total ?? "",
      targetState || "",
      timer.ends_at ? this._clockOffset : "",
    ].join("|");
    if (signature === this._countdownSignature) return;
    this._countdown = createLocalCountdown({ ...timer, targetState }, {
      now: Date.now(),
      targetState,
      clockOffset: this._clockOffset,
    });
    this._countdownSignature = signature;
  }

  _startCommandCountdown(command) {
    // The card must not guess alarm delay timing. Real timers arrive from the
    // alarm entity/card status payload and are synchronized in _syncCountdown().
  }

  _statusMatchesPending(status, pending = this._pendingCommand) {
    if (!status || !pending) return false;
    const state = String(status.state || "");
    if (pending.command === "disarm") return state === "disarmed";
    if (!pending.targetState || !String(pending.command || "").startsWith("arm_")) return false;
    if (state === pending.targetState) return true;
    const timerTarget = this._timerTargetState(status.timers, status);
    if (status.timers?.kind === "exit_delay" && (!timerTarget || timerTarget === pending.targetState)) return true;
    return state === "arming" || state.startsWith("arming");
  }

  _commandAlreadyLiveAccepted(command) {
    const pending = this._pendingCommand;
    return Boolean(pending?.accepted && pending.command === command && pending.liveAccepted);
  }

  _acceptPendingFromObservedState(status = this._status, source = {}) {
    const pending = this._pendingCommand;
    if (!pending || pending.rejected || !this._statusMatchesPending(status, pending)) return false;
    const now = Date.now();
    const result = {
      command: pending.command,
      request_id: pending.id,
      state: status?.state,
      reason: source.reason || source.source || "live_state",
      timestamp: source.ts || source.last_updated || source.last_changed || new Date(now).toISOString(),
    };
    if (!pending.accepted) {
      this._markCommandAccepted(result, pending.command, { liveAccepted: true });
      this._selectedCommand = null;
      this._clearPin();
      this._setFeedback("success", this._acceptedFeedbackKey(pending.command, result), {}, 1500);
      if (this._pinTakeover?.active && this._pinTakeover.action === pending.command) {
        this._updatePinTakeover({
          status: "accepted",
          pin: "",
          error: null,
          acceptedKey: this._acceptedFeedbackKey(pending.command, result),
        });
        this._closePinTakeoverAfterSuccess(pending.command);
      }
    } else if (pending.liveAccepted) {
      this._pendingCommand = {
        ...pending,
        expiresAt: Math.max(Number(pending.expiresAt || 0), now + 900),
      };
    }
    if (!status?.timers?.kind && pending.command === "disarm") {
      this._countdown = null;
      this._countdownSignature = "";
    }
    return true;
  }

  _reconcilePendingCommand(status = this._status) {
    const pending = this._pendingCommand;
    if (!pending) return;
    const now = Date.now();
    if (!status?.available || status.state === "unavailable") {
      if (this._staleDisplay && this._lastGoodStatus) return;
      this._pendingCommand = null;
      return;
    }
    if (this._statusMatchesPending(status, pending)) {
      this._acceptPendingFromObservedState(status, { source: "status_reconcile" });
      return;
    }
    if (pending.expiresAt && pending.expiresAt <= now) {
      this._pendingCommand = null;
      if (!status?.timers?.kind) {
        this._countdown = null;
        this._countdownSignature = "";
      }
    }
  }

  _expireVisualState() {
    const now = Date.now();
    if (this._feedback?.expiresAt && this._feedback.expiresAt <= now) {
      this._feedback = null;
      clearTimeout(this._feedbackTimer);
    }
    if (this._pendingCommand?.expiresAt && this._pendingCommand.expiresAt <= now) {
      this._pendingCommand = null;
      if (!this._effectiveStatus()?.timers?.kind) {
        this._countdown = null;
        this._countdownSignature = "";
      }
    }
    if (this._pinTakeover?.active && this._pinTakeover.expiresAt <= now && !["sending", "accepted", "cancelled", "expired"].includes(this._pinTakeover.status)) {
      this._cancelPinTakeover("timeout");
    }
    if (this._hiddenActionConfirm?.expiresAt && this._hiddenActionConfirm.expiresAt <= now) {
      this._hiddenActionConfirm = null;
    }
    if (this._openSensorPrompt?.expiresAt && this._openSensorPrompt.expiresAt <= now) {
      this._cancelOpenSensorPrompt();
    }
    this._expireLastKnownStatusIfNeeded();
    this._expireLastKnownEntityIfNeeded();
  }

  _clearPin() {
    this._pin = "";
    clearTimeout(this._pinTimer);
  }

  _appendPin(value) {
    if (this._hiddenActionHoldTriggered) {
      this._hiddenActionHoldTriggered = false;
      return;
    }
    if (this._feedback?.type === "error") this._feedback = null;
    this._pin = `${this._pin || ""}${value}`.replace(/\D/g, "").slice(0, 12);
    this._startPinTimer();
  }

  _typePin(value) {
    if (this._feedback?.type === "error") this._feedback = null;
    this._pin = String(value || "").replace(/\D/g, "").slice(0, 12);
    this._startPinTimer();
  }

  // Half-typed digits and the command they were for don't stay on the screen
  // for the next person.
  _startPinTimer() {
    clearTimeout(this._pinTimer);
    this._pinTimer = setTimeout(() => {
      this._clearPin();
      if (!this._pinTakeover?.active) this._selectedCommand = null;
    }, this._config.pin_clear_timeout);
  }

  _backspacePin() {
    if (this._feedback?.type === "error") this._feedback = null;
    this._pin = (this._pin || "").slice(0, -1);
    this._startPinTimer();
  }

  _setFeedback(type, key, vars = {}, durationMs = 0) {
    clearTimeout(this._feedbackTimer);
    this._feedback = {
      type,
      key,
      message: this._t(key, vars),
      expiresAt: durationMs ? Date.now() + durationMs : null,
    };
    if (durationMs) {
      this._feedbackTimer = setTimeout(() => {
        if (this._feedback?.expiresAt && this._feedback.expiresAt <= Date.now()) {
          this._feedback = null;
        }
      }, durationMs + 50);
    }
  }

  _takeoverRemaining() {
    if (!this._pinTakeover?.expiresAt) return 0;
    return Math.max(0, Math.ceil((this._pinTakeover.expiresAt - (this._now || Date.now())) / 1000));
  }

  _startPinTakeover(command, error = null) {
    const now = Date.now();
    const timeout = this._pinTakeoverTimeout();
    clearTimeout(this._takeoverCloseTimer);
    this._selectedCommand = command;
    this._pinTakeover = {
      active: true,
      action: command,
      actionLabel: this._commandLabel(command),
      pin: "",
      startedAt: now,
      expiresAt: now + (timeout * 1000),
      status: error ? "rejected" : "input",
      error,
    };
  }

  _updatePinTakeover(patch) {
    if (!this._pinTakeover) return;
    this._pinTakeover = { ...this._pinTakeover, ...patch };
  }

  _appendTakeoverPin(value) {
    if (!this._pinTakeover) return;
    if (this._hiddenActionHoldTriggered) {
      this._hiddenActionHoldTriggered = false;
      return;
    }
    const pin = `${this._pinTakeover.pin || ""}${value}`.replace(/\D/g, "").slice(0, 12);
    this._updatePinTakeover({ pin, status: "input", error: null });
  }

  _backspaceTakeoverPin() {
    if (!this._pinTakeover) return;
    this._updatePinTakeover({
      pin: (this._pinTakeover.pin || "").slice(0, -1),
      status: "input",
      error: null,
    });
  }

  async _recordPinTakeoverCancel(reason) {
    const action = this._pinTakeover?.action;
    if (!action || !this.hass) return;
    try {
      await this.hass.callApi("POST", "home_alarm/card/pin_cancelled", {
        action,
        reason,
        entity_id: this._resolveDisplayEntity().entityId || findAlarmEntity(this.hass, this._config?.entity) || "alarm_control_panel.home_alarm",
      });
    } catch (err) {
      // Cancellation logging is informational only; never block the user flow.
    }
  }

  async _cancelPinTakeover(reason = "user_cancelled") {
    if (!this._pinTakeover) return;
    const messageKey = reason === "timeout" ? "overviewCard.takeover.expired" : "overviewCard.takeover.cancelled";
    this._updatePinTakeover({ status: reason === "timeout" ? "expired" : "cancelled", error: null, pin: "" });
    await this._recordPinTakeoverCancel(reason);
    this._selectedCommand = null;
    clearTimeout(this._takeoverCloseTimer);
    this._takeoverCloseTimer = setTimeout(() => {
      this._pinTakeover = null;
      this._setFeedback("pending", messageKey, {}, 1200);
    }, 350);
  }

  _closePinTakeoverAfterSuccess(command) {
    clearTimeout(this._takeoverCloseTimer);
    this._takeoverCloseTimer = setTimeout(() => {
      this._pinTakeover = null;
      this._selectedCommand = null;
      if (this._fastFeedbackEnabled()) this._scheduleRefresh(350);
    }, 1200);
  }

  _createPendingCommand(command, id = requestId()) {
    const targetState = targetStateForCommand(command);
    const isArming = String(command || "").startsWith("arm_");
    const now = Date.now();
    return {
      id,
      command,
      requestedState: isArming ? "arming" : targetState || this._effectiveStatus()?.state || "unknown",
      requestedMode: modeForCommand(command),
      targetState,
      startedAt: now,
      accepted: false,
      rejected: false,
      messageKey: null,
      expiresAt: now + 10000,
    };
  }

  _commandInFlight() {
    return Boolean(this._pendingCommand && !this._pendingCommand.accepted && !this._pendingCommand.rejected);
  }

  _markCommandAccepted(result, command, options = {}) {
    if (result?.sos_control_action) {
      this._pendingCommand = null;
      return;
    }
    const pending = this._pendingCommand || this._createPendingCommand(command, result?.request_id);
    this._pendingCommand = {
      ...pending,
      accepted: true,
      rejected: false,
      messageKey: this._acceptedFeedbackKey(command, result),
      liveAccepted: Boolean(options.liveAccepted || pending.liveAccepted),
      expiresAt: Date.now() + Number(options.expiresMs || 10000),
    };
  }

  _markCommandRejected(result, command) {
    const pending = this._pendingCommand || this._createPendingCommand(command, result?.request_id);
    this._pendingCommand = {
      ...pending,
      accepted: false,
      rejected: true,
      messageKey: this._rejectionFeedbackKey(result?.reason),
      expiresAt: Date.now() + 1800,
    };
  }

  _executeCardCommand(command, code, id, gesture = "", extra = {}) {
    return this.hass.callApi("POST", "home_alarm/card/command", {
      command,
      code,
      source: "lovelace_card",
      request_id: id,
      gesture,
      open_sensor_prompt: true,
      ...extra,
    });
  }

  _openSensorNames(sensors = []) {
    return sensors
      .map(sensor => (sensor?.state === "unavailable"
        ? this._t("overviewCard.openSensors.unavailableSensor", { name: sensor?.name || sensor?.sensor_id || "?" })
        : (sensor?.name || sensor?.sensor_id || "?")))
      .join(", ");
  }

  _showOpenSensorPrompt(command, code, result) {
    this._pendingCommand = null;
    this._selectedCommand = null;
    this._openSensorPrompt = {
      command,
      code,
      sensors: Array.isArray(result.open_sensors) ? result.open_sensors : [],
      armedPolicy: result.armed_policy || "bypass",
      expiresAt: Date.now() + this._pinTakeoverTimeout() * 1000,
    };
  }

  _cancelOpenSensorPrompt() {
    this._openSensorPrompt = null;
    this._setFeedback("pending", "overviewCard.openSensors.cancelled", {}, 2500);
  }

  _confirmOpenSensorPrompt() {
    const prompt = this._openSensorPrompt;
    if (!prompt) return;
    this._openSensorPrompt = null;
    this._sendCommand(prompt.command, { force: true, code: prompt.code, confirmOpenSensors: true });
  }

  async _sendCommand(command, { force = false, gesture = "", code: codeOverride = null, confirmOpenSensors = false } = {}) {
    if (this._commandInFlight()) return;
    if (!force && this._actionRequiresPin(command) && !this._pin) {
      if (this._pinTakeoverEnabled()) {
        this._startPinTakeover(command);
      } else {
        this._selectedCommand = command;
        this._startPinTimer();
        this._setFeedback("error", "overviewCard.feedback.codeRequired");
      }
      return;
    }
    const code = codeOverride ?? (this._pin || "");
    const id = requestId();
    this._pendingCommand = this._createPendingCommand(command, id);
    try {
      const result = await this._executeCardCommand(
        command, code, id, gesture, confirmOpenSensors ? { confirm_open_sensors: true } : {},
      );
      this._clearPin();
      const alreadyLiveAccepted = this._commandAlreadyLiveAccepted(command);
      if (!result.accepted && result.reason === "open_sensors" && Array.isArray(result.open_sensors)) {
        this._showOpenSensorPrompt(command, code, result);
        return;
      }
      if (result.accepted) {
        this._selectedCommand = null;
        if (!alreadyLiveAccepted) this._markCommandAccepted(result, command);
        if (result.state) {
          this._applyImmediateAlarmState(result.state, {
            command,
            request_id: result.request_id,
            ts: result.timestamp,
            source: "command_result",
          });
        }
        const openWarning = Array.isArray(result.open_sensor_warning) && result.open_sensor_warning.length
          ? { sensors: this._openSensorNames(result.open_sensor_warning) }
          : null;
        if (this._fastFeedbackEnabled()) {
          if (!alreadyLiveAccepted) {
            this._startCommandCountdown(command);
            if (openWarning) {
              this._setFeedback("warn", "overviewCard.openSensors.armingWithOpen", openWarning, 8000);
            } else {
              this._setFeedback("success", this._acceptedFeedbackKey(command, result), {}, 1500);
            }
          }
          this._scheduleRefresh(350);
        } else {
          if (openWarning) {
            this._setFeedback("warn", "overviewCard.openSensors.armingWithOpen", openWarning, 8000);
          } else {
            this._setFeedback("success", this._acceptedFeedbackKey(command, result), {}, 1200);
          }
          await this._loadStatus();
        }
        if (result.open_sensor_check_failed) {
          this._setFeedback("warn", CONTACT_CHECK_WARNING, {}, 8000);
        }
      } else if (["missing_code", "invalid_code", "lockout_active"].includes(result.reason)) {
        if (alreadyLiveAccepted && this._statusMatchesPending(this._effectiveStatus(), this._pendingCommand)) {
          this._scheduleRefresh(350);
          return;
        }
        if (result.reason === "missing_code" && this._pinTakeoverEnabled()) {
          this._pendingCommand = null;
          this._startPinTakeover(command, "overviewCard.feedback.codeRequired");
          return;
        }
        this._selectedCommand = command;
        this._startPinTimer();
        this._markCommandRejected(result, command);
        this._setFeedback("error", this._rejectionFeedbackKey(result.reason), this._rejectionFeedbackVars(result));
        await this._loadStatus();
      } else {
        if (alreadyLiveAccepted && this._statusMatchesPending(this._effectiveStatus(), this._pendingCommand)) {
          this._scheduleRefresh(350);
          return;
        }
        this._selectedCommand = null;
        this._markCommandRejected(result, command);
        this._setFeedback("error", this._rejectionFeedbackKey(result.reason), this._rejectionFeedbackVars(result));
        await this._loadStatus();
      }
    } catch (err) {
      this._clearPin();
      this._pendingCommand = null;
      if (this._staleDisplay || !this.hass?.connection || this.hass.connected === false) {
        this._setFeedback("error", "overviewCard.unavailable.commandNotSent");
      } else if (err?.message) {
        this._feedback = { type: "error", message: err.message, expiresAt: null };
      } else {
        this._setFeedback("error", "overviewCard.feedback.commandRejected");
      }
    }
  }

  _submitPin() {
    if (this._hiddenActionHoldTriggered) {
      this._hiddenActionHoldTriggered = false;
      return;
    }
    this._sendCommand(this._selectedCommand || "disarm");
  }

  async _submitTakeoverPin() {
    if (this._hiddenActionHoldTriggered) {
      this._hiddenActionHoldTriggered = false;
      return;
    }
    const takeover = this._pinTakeover;
    if (!takeover?.action || takeover.status === "sending") return;
    if (!takeover.pin) {
      this._updatePinTakeover({ status: "rejected", error: "overviewCard.takeover.invalidPin" });
      return;
    }
    const command = takeover.action;
    const id = requestId();
    this._pendingCommand = this._createPendingCommand(command, id);
    this._updatePinTakeover({ status: "sending", error: null });
    try {
      const result = await this._executeCardCommand(command, takeover.pin, id, "");
      const alreadyLiveAccepted = this._commandAlreadyLiveAccepted(command);
      if (!result.accepted && result.reason === "open_sensors" && Array.isArray(result.open_sensors)) {
        this._pinTakeover = null;
        this._showOpenSensorPrompt(command, takeover.pin, result);
        return;
      }
      if (result.accepted) {
        if (!alreadyLiveAccepted) this._markCommandAccepted(result, command);
        if (result.state) {
          this._applyImmediateAlarmState(result.state, {
            command,
            request_id: result.request_id,
            ts: result.timestamp,
            source: "command_result",
          });
        }
        if (!alreadyLiveAccepted || this._pinTakeover?.active) {
          this._updatePinTakeover({
            status: "accepted",
            pin: "",
            error: null,
            acceptedKey: this._acceptedFeedbackKey(command, result),
          });
        }
        if (this._fastFeedbackEnabled()) {
          if (!alreadyLiveAccepted) this._startCommandCountdown(command);
        } else {
          await this._loadStatus();
        }
        this._closePinTakeoverAfterSuccess(command);
        if (result.open_sensor_check_failed) {
          this._setFeedback("warn", CONTACT_CHECK_WARNING, {}, 8000);
        }
        return;
      }
      if (alreadyLiveAccepted && this._statusMatchesPending(this._effectiveStatus(), this._pendingCommand)) {
        this._closePinTakeoverAfterSuccess(command);
        this._scheduleRefresh(350);
        return;
      }
      this._markCommandRejected(result, command);
      const error = {
        missing_code: "overviewCard.feedback.codeRequired",
        invalid_code: "overviewCard.takeover.invalidPin",
        lockout_active: "overviewCard.takeover.lockedOut",
        open_sensors: "overviewCard.feedback.cannotArmOpenSensors",
        not_allowed: "overviewCard.feedback.commandNotAllowed",
        command_not_allowed: "overviewCard.feedback.commandNotAllowed",
        unavailable: "overviewCard.feedback.alarmUnavailable",
        no_active_sos_incident: "overviewCard.sos.noActiveIncident",
        sos_control_rejected: "overviewCard.feedback.commandRejected",
      }[result.reason] || "overviewCard.takeover.commandRejected";
      this._updatePinTakeover({
        status: "rejected",
        pin: "",
        error: error || "overviewCard.takeover.commandRejected",
      });
      await this._loadStatus();
    } catch (err) {
      this._pendingCommand = null;
      this._updatePinTakeover({
        status: "rejected",
        pin: "",
        error: (this._staleDisplay || !this.hass?.connection || this.hass.connected === false)
          ? "overviewCard.unavailable.commandNotSent"
          : "overviewCard.takeover.commandRejected",
      });
    }
  }

  _acceptedFeedbackKey(command, result = {}) {
    if (result?.sos_control_result === "acknowledged" || result?.sos_control_result === "already_acknowledged") {
      return "overviewCard.feedback.sosAcknowledged";
    }
    if (result?.sos_control_result === "cleared") {
      return "overviewCard.feedback.sosCleared";
    }
    if (result?.sos_control_action) {
      return "overviewCard.feedback.accepted";
    }
    return {
      arm_home: "overviewCard.feedback.armingHome",
      arm_away: "overviewCard.feedback.armingAway",
      arm_night: "overviewCard.feedback.armingNight",
      arm_vacation: "overviewCard.feedback.armingVacation",
      arm_custom_bypass: "overviewCard.feedback.armingCustom",
      disarm: "overviewCard.feedback.disarmed",
    }[command] || "overviewCard.feedback.accepted";
  }

  _rejectionFeedbackKey(reason) {
    const map = {
      invalid_code: "overviewCard.feedback.invalidCode",
      missing_code: "overviewCard.feedback.codeRequired",
      lockout_active: "overviewCard.feedback.lockedOut",
      command_not_allowed: "overviewCard.feedback.commandNotAllowed",
      not_allowed: "overviewCard.feedback.commandNotAllowed",
      mode_disabled: "overviewCard.feedback.commandNotAllowed",
      permission_denied: "overviewCard.feedback.commandNotAllowed",
      open_sensors: "overviewCard.feedback.cannotArmOpenSensors",
      invalid_payload: "overviewCard.feedback.commandRejected",
      unavailable: "overviewCard.feedback.alarmUnavailable",
      no_active_sos_incident: "overviewCard.sos.noActiveIncident",
      sos_control_rejected: "overviewCard.feedback.commandRejected",
    };
    return map[reason] || "overviewCard.feedback.commandRejected";
  }

  _rejectionFeedbackVars(result = {}) {
    const seconds = Number(result.lockout_remaining || this._effectiveStatus()?.lockout?.remaining || 0);
    return seconds > 0 ? { time: this._durationLabel(seconds) } : { time: "" };
  }

  _countdownDisplay() {
    const countdown = this._countdown;
    if (!countdown?.kind) return null;
    const remaining = getCountdownRemaining(countdown, this._now || Date.now());
    return {
      ...countdown,
      remaining,
      total: Math.max(Number(countdown.durationSec || countdown.remainingAtReceiveSec || remaining) || 0, remaining, 1),
    };
  }

  _baseDisplayState() {
    const status = this._effectiveStatus();
    const state = status?.state || "unknown";
    if (status?.lockout?.active) return "lockout";
    return state;
  }

  _displayState() {
    const countdown = this._countdownDisplay();
    if (countdown?.kind === "exit_delay") {
      return countdown.remaining > 0 ? "arming" : this._baseDisplayState();
    }
    if (countdown?.kind === "entry_delay") {
      return countdown.remaining > 0 ? "pending" : this._baseDisplayState();
    }
    if (countdown?.kind === "lockout" && countdown.remaining > 0) return "lockout";
    if (this._fastFeedbackEnabled() && this._pendingCommand && !this._pendingCommand.rejected) {
      return resolveOptimisticDisplayState(this._baseDisplayState(), this._pendingCommand, this._countdown, this._now || Date.now());
    }
    return this._baseDisplayState();
  }

  _stateClassForState(state) {
    if (state === "lockout") return "lockout";
    if (state === "disarmed") return "disarmed";
    if (state === "triggered") return "triggered";
    if (state === "pending") return "pending";
    if (String(state).startsWith("arming")) return "arming";
    if (String(state).startsWith("armed")) return "armed";
    return "unavailable";
  }

  _stateClass() {
    return this._stateClassForState(this._displayState());
  }

  _stateCssClass() {
    const stateClass = this._stateClass();
    return stateClass === "lockout" ? "locked-out" : stateClass;
  }

  _modeMetadata(modeKey, status = this._effectiveStatus()) {
    const key = String(modeKey || "");
    if (!key) return {};
    const pools = [
      status?.available_modes,
      this._lastGoodStatus?.available_modes,
    ];
    for (const modes of pools) {
      if (!Array.isArray(modes)) continue;
      const match = modes.find(mode => mode?.id === key);
      if (match) return match;
    }
    if (status?.mode === key) {
      return {
        id: key,
        label: status.mode_label,
        label_source: status.mode_label_source,
        display_label_override: status.mode_display_label_override,
      };
    }
    return { id: key };
  }

  _modeDisplayLabel(modeKey, mode = null) {
    return resolveModeDisplayLabel(modeKey, this._language(), mode || this._modeMetadata(modeKey));
  }

  _stateTitle() {
    const s = this._effectiveStatus();
    if (!s) return this._t("card.states.unavailable");
    const countdown = this._countdownDisplay();
    const lockRemaining = countdown?.kind === "lockout" ? countdown.remaining : (secondsRemaining(s.lockout?.ends_at) || s.lockout?.remaining || 0);
    if (s.lockout?.active) return `${this._t("card.messages.pinLocked")} - ${lockRemaining}s`;
    if (countdown?.kind === "exit_delay" && countdown.remaining > 0) return `${this._t("card.states.arming")} - ${countdown.remaining}s`;
    if (countdown?.kind === "entry_delay" && countdown.remaining > 0) return `${this._t("card.states.pending")} - ${countdown.remaining}s`;
    if (s.state === "triggered") {
      const first = s.trigger?.sensors?.[0]?.name;
      return first ? `${this._t("card.states.triggered")} - ${first}` : this._t("card.states.triggered");
    }
    const displayState = this._displayState();
    return resolveStateDisplayLabel(displayState, this._language(), this._modeMetadata(displayState)) || s.display_state || displayState;
  }

  _stateLabel() {
    const s = this._effectiveStatus();
    if (!s) return this._t("card.states.unavailable");
    const displayState = this._displayState();
    if (displayState === "lockout") return this._t("card.states.lockedOut");
    if (displayState === "arming") return this._t("card.states.arming");
    if (displayState === "pending") return this._t("card.states.pending");
    return resolveStateDisplayLabel(displayState, this._language(), this._modeMetadata(displayState)) || s.display_state || displayState || this._t("card.states.unknown");
  }

  _stateIcon() {
    const cls = this._stateClass();
    if (cls === "disarmed") return "mdi:shield-off-outline";
    if (cls === "armed") return "mdi:shield-lock-outline";
    if (cls === "arming" || cls === "pending") return "mdi:timer-sand";
    if (cls === "triggered") return "mdi:alarm-light-outline";
    if (cls === "lockout") return "mdi:lock-alert-outline";
    return "mdi:alert-circle-outline";
  }

  _dynamicSubtitle() {
    return this._subtitleModel().text;
  }

  _subtitleModel() {
    const s = this._effectiveStatus();
    const time = this._formatTime(s?.server_time || Date.now());
    if (!s) {
      const text = this._t("card.status.stateUnavailable");
      return { kind: "text", text };
    }
    const countdown = this._countdownDisplay();

    const lockRemaining = countdown?.kind === "lockout" ? countdown.remaining : (secondsRemaining(s.lockout?.ends_at) || s.lockout?.remaining || 0);
    if (s.lockout?.active) {
      const text = this._t("card.status.lockedOutRemaining", { time: this._durationLabel(lockRemaining) });
      return { kind: "text", text };
    }

    if (countdown?.kind === "exit_delay") {
      if (countdown.remaining > 0) {
        const text = this._t("card.status.exitDelay", { time: formatCountdown(countdown.remaining) });
        return { kind: "text", text };
      }
      if (!String(s.state || "").startsWith("armed")) {
        const text = this._t("card.states.arming");
        return { kind: "text", text };
      }
      const text = this._t("card.status.protected");
      return { kind: "text", text };
    }
    if (countdown?.kind === "entry_delay") {
      if (countdown.remaining > 0) {
        const text = this._t("card.status.entryDelay", { time: formatCountdown(countdown.remaining) });
        return { kind: "text", text };
      }
      if (s.state !== "triggered") {
        const text = this._t("card.states.pending");
        return { kind: "text", text };
      }
      const text = this._t("overviewCard.feedback.triggering");
      return { kind: "text", text };
    }

    if (this._fastFeedbackEnabled() && this._pendingCommand && !this._pendingCommand.rejected) {
      if (!this._pendingCommand.accepted) {
        const text = this._t("overviewCard.feedback.sending");
        return { kind: "text", text };
      }
      const target = this._pendingCommand.targetState;
      if (target === "disarmed") {
        if (s.state !== "disarmed") {
          const text = this._t("overviewCard.feedback.sending");
          return { kind: "text", text };
        }
        const text = this._t("card.status.ready");
        return { kind: "text", text };
      }
      if (String(target || "").startsWith("armed")) {
        if (!String(s.state || "").startsWith("armed")) {
          const text = this._t("card.states.arming");
          return { kind: "text", text };
        }
        const text = this._t("card.status.protected");
        return { kind: "text", text };
      }
    }

    if (s.state === "triggered") {
      const first = s.trigger?.sensors?.[0];
      const elapsed = this._elapsedSince(first?.ts);
      if (first?.name) {
        const text = `${first.name}${elapsed ? ` - ${elapsed}` : ""}`;
        return { kind: "triggered", text, name: first.name, elapsed };
      }
      const text = this._t("card.status.alarmTriggered");
      return { kind: "text", text };
    }

    if (String(s.state || "").startsWith("armed")) {
      const status = this._t("card.status.protected");
      return { kind: "status", time, status, text: `${time} - ${status}` };
    }

    if (s.state === "disarmed") {
      const activeCount = (s.active_sensors || []).length;
      const recent = (s.recent_sensors || [])[0];
      if (!["monitor", "wall"].includes(this._layout) && recent?.name) {
        const label = this._t("card.status.lastActivityLabel");
        const shortLabel = this._t("card.status.lastActivityShortLabel");
        const text = `${time} - ${this._t("card.status.lastActivity", { sensor: recent.name })}`;
        return { kind: "activity", time, label, shortLabel, name: recent.name, text };
      }
      if (activeCount > 0) {
        const status = this._t("card.status.activeSensors", { count: activeCount });
        return { kind: "status", time, status, text: `${time} - ${status}` };
      }
      const status = this._t("card.status.ready");
      return { kind: "status", time, status, text: `${time} - ${status}` };
    }

    const status = this._t("card.status.stateUnavailable");
    return { kind: "status", time, status, text: `${time} - ${status}` };
  }

  _renderHeaderSubtitle() {
    const model = this._subtitleModel();
    if (model.kind === "activity") {
      return html`
        <div class="sac-subtitle" title=${model.text} aria-label=${model.text}>
          <span class="sac-subtitle-time">${model.time}</span>
          <span class="sac-subtitle-separator">·</span>
          <span class="sac-subtitle-activity">
            <span class="sac-subtitle-activity-label">
              <span class="sac-label-full">${model.label}</span>
              <span class="sac-label-short">${model.shortLabel}</span>
            </span>
            <span class="sac-subtitle-activity-name" title=${model.name} aria-label=${model.name}>${model.name}</span>
          </span>
        </div>
      `;
    }
    if (model.kind === "status") {
      return html`
        <div class="sac-subtitle" title=${model.text} aria-label=${model.text}>
          <span class="sac-subtitle-time">${model.time}</span>
          <span class="sac-subtitle-separator">·</span>
          <span class="sac-subtitle-status">${model.status}</span>
        </div>
      `;
    }
    if (model.kind === "triggered") {
      return html`
        <div class="sac-subtitle" title=${model.text} aria-label=${model.text}>
          <span class="sac-subtitle-activity sac-subtitle-triggered">
            <span class="sac-subtitle-activity-name" title=${model.name} aria-label=${model.name}>${model.name}</span>
          </span>
          ${model.elapsed ? html`
            <span class="sac-subtitle-separator">·</span>
            <span class="sac-subtitle-time">${model.elapsed}</span>
          ` : ""}
        </div>
      `;
    }
    return html`<div class="sac-subtitle" title=${model.text} aria-label=${model.text}>${model.text}</div>`;
  }

  _renderStaleNotice(entityStale = false) {
    if (!this._staleDisplay && !entityStale) return html``;
    return html`
      <div class="sac-banner sac-banner-stale">
        <ha-icon icon="mdi:wifi-refresh"></ha-icon>
        <span>${this._t("overviewCard.unavailable.reconnectingLastKnown")}</span>
      </div>
    `;
  }

  _actionLabelForMode(mode) {
    return resolveArmActionLabel(mode?.id, this._language(), mode) || mode?.label || mode?.id || "";
  }

  _renderCountdown() {
    const timer = this._countdownDisplay();
    const remaining = timer?.remaining || 0;
    if (!this._config.show_countdown || !timer?.kind || !remaining) return html``;
    const total = Math.max(Number(timer.total || remaining), remaining, 1);
    const pct = Math.max(0, Math.min(100, (remaining / total) * 100));
    return html`
      <div class="sac-section">
        <div class="sac-section-title">${this._t(`card.timers.${timer.kind}`)} - ${formatCountdown(remaining)}</div>
        <div class="sac-countdown-bar"><div style="width:${pct}%"></div></div>
      </div>
    `;
  }

  _actionState(command) {
    const pending = this._pendingCommand;
    if (!pending || pending.command !== command) return "idle";
    if (pending.rejected) return "rejected";
    if (pending.accepted) return "accepted";
    return "sending";
  }

  _actionButtonLabel(command, label) {
    const state = this._actionState(command);
    if (state === "sending") return `${label} ...`;
    if (state === "accepted") return `${label} OK`;
    if (state === "rejected") return `${label} !`;
    return label;
  }

  _actionIcon(command) {
    return {
      arm_home: "mdi:home-outline",
      arm_away: "mdi:walk",
      arm_night: "mdi:weather-night",
      arm_vacation: "mdi:palm-tree",
      arm_custom_bypass: "mdi:shield-half-full",
      disarm: this._stateClass() === "triggered" ? "mdi:alarm-light-outline" : "mdi:shield-off-outline",
    }[command] || "mdi:shield-outline";
  }

  _renderActionButton(command, label, tone) {
    const state = this._actionState(command);
    const disabled = this._commandInFlight() && this._pendingCommand?.command !== command;
    const classes = `sac-action sac-action-${tone} sac-action-${state}`;
    const safetyHandlers = command === "disarm"
      ? {
          pointerdown: e => this._startHiddenActionHold(e, "hold_disarm"),
          pointerup: () => this._cancelHiddenActionHold(),
          pointerleave: () => this._cancelHiddenActionHold(),
        }
      : {};
    return html`
      <button
        class=${classes}
        ?disabled=${disabled}
        @pointerdown=${safetyHandlers.pointerdown}
        @pointerup=${safetyHandlers.pointerup}
        @pointerleave=${safetyHandlers.pointerleave}
        @click=${() => {
          if (this._hiddenActionHoldTriggered) {
            this._hiddenActionHoldTriggered = false;
            return;
          }
          this._sendCommand(command);
        }}
      >
        <ha-icon class="sac-action-icon" icon=${this._actionIcon(command)}></ha-icon>
        <span>${this._actionButtonLabel(command, label)}</span>
      </button>
    `;
  }

  _alarmActionAttributes(status = this._effectiveStatus()) {
    const displayEntity = this._resolveDisplayEntity();
    return {
      ...(displayEntity.entityState?.attributes || {}),
      ...(status?.attributes || {}),
      pin_policy: status?.pin_policy,
      backend_pin_policy: status?.backend_pin_policy,
      action_pin_requirements: status?.action_pin_requirements || status?.capabilities?.action_pin_requirements,
    };
  }

  _actionRequiresPin(command, status = this._effectiveStatus()) {
    const credentialAuth = this._activeCredentialAuth(status);
    if (credentialAuth?.active && Array.isArray(credentialAuth.allowed_actions)
      && credentialAuth.allowed_actions.includes(command)) return false;
    return actionRequiresPin(
      command,
      status?.state || this._displayState(),
      this._pinPromptSettings(),
      this._alarmActionAttributes(status),
      status || {},
    );
  }

  _availableModes(status = this._effectiveStatus()) {
    const modes = Array.isArray(status?.available_modes)
      ? status.available_modes
      : Array.isArray(this._lastGoodStatus?.available_modes)
        ? this._lastGoodStatus.available_modes
        : [];
    return modes
      .filter(mode => mode?.enabled !== false)
      .map(mode => ({ ...mode, command: commandForMode(mode.id) }))
      .filter(mode => mode.command);
  }

  _visibleActions(status = this._effectiveStatus()) {
    if (!status || !this._isUsableAlarmState(status.state)) return [];
    const pendingArmSend = this._fastFeedbackEnabled()
      && this._pendingCommand
      && !this._pendingCommand.accepted
      && !this._pendingCommand.rejected
      && String(this._pendingCommand.command || "").startsWith("arm_");
    const displayState = pendingArmSend ? (status?.state || "unknown") : this._displayState();
    const armed = displayState && displayState !== "disarmed" && displayState !== "unknown" && displayState !== "unavailable";
    if (armed) {
      return [{
        command: "disarm",
        label: this._t("card.actions.disarm"),
        tone: "danger",
        requiresPin: this._actionRequiresPin("disarm", status),
      }];
    }
    return this._availableModes(status).map(mode => ({
      command: mode.command,
      label: this._actionLabelForMode(mode),
      tone: "primary",
      requiresPin: this._actionRequiresPin(mode.command, status),
    }));
  }

  _renderActions() {
    const status = this._effectiveStatus();
    const modes = this._availableModes(status);
    const controlsAllowed = true;
    if (!controlsAllowed) return html``;
    if (!modes.length && status?.state === "disarmed" && !status?.partial) {
      return html`<div class="sac-banner sac-banner-warn">${this._t("card.messages.noModesEnabled")}</div>`;
    }
    const actions = this._visibleActions(status);
    if (!actions.length) return html``;
    return html`
      <div class="sac-actions">
        ${actions.map(action => this._renderActionButton(action.command, action.label, action.tone))}
      </div>
    `;
  }

  _pinMode() {
    const status = this._effectiveStatus();
    const hasContext = this._isUsableStatus(status) || status?.stale;
    if (!hasContext && !this._selectedCommand && !this._pin && !this._pinTakeover?.active) return "hidden";
    if (this._config.pin_entry_mode === "keypad") return "keypad";
    if (this._config.pin_entry_mode === "text") return "text";
    if (this._config.pin_entry_mode === "hidden_until_needed" && !this._selectedCommand && !this._pin) return "hidden";
    const systemMode = this._overviewSetting("keypad_mode", this._layoutDefaults().keypad_mode);
    const visibleActionNeedsPin = this._visibleActions(status).some(action => action.requiresPin);
    const sosPromptVisible = Boolean(this._sosControlPinPrompt(status));
    if (systemMode === "always") return "keypad";
    if (systemMode === "hidden" && !this._selectedCommand && !this._pin) return "hidden";
    if (
      systemMode === "auto"
      && !this._selectedCommand
      && !this._pin
      && !visibleActionNeedsPin
      && !sosPromptVisible
      && status?.state !== "triggered"
      && !status?.lockout?.active
    ) return "hidden";
    if (this._layout === "wall") return "keypad";
    return "keypad";
  }

  _sosControlPinPrompt(status = this._effectiveStatus()) {
    const incident = status?.sos_incident;
    const control = incident?.control_pin || {};
    if (!incident?.active || !control.enabled) return "";
    const silent = incident.profile === "duress" || ["silent_duress", "silent_disarm"].includes(incident.behavior);
    if (silent) return this._t("overviewCard.pin.sosControlGeneric");
    const mode = String(control.mode || "disabled");
    if (mode === "acknowledge") return this._t("overviewCard.pin.sosControlAcknowledge");
    if (mode === "clear") return this._t("overviewCard.pin.sosControlClear");
    if (mode === "acknowledge_then_clear") return this._t("overviewCard.pin.sosControlAcknowledgeThenClear");
    return "";
  }

  _visibleSosIncident(status = this._effectiveStatus()) {
    const incident = status?.sos_incident;
    if (!incident?.active) return null;
    const visibility = String(incident.visibility || "").toLowerCase();
    const profile = String(incident.profile || incident.incident_type || "").toLowerCase();
    const behavior = String(incident.behavior || "").toLowerCase();
    const discreet = visibility === "discreet" || profile === "duress" || ["silent_duress", "silent_disarm"].includes(behavior);
    if (discreet && !this._sosSetting("show_duress_incidents")) return null;
    if (!discreet && !this._sosSetting("show_sos_incidents")) return null;
    return { ...incident, discreet };
  }

  _sosIncidentTitle(incident) {
    if (incident?.discreet) return this._t("overviewCard.sos.duressTitle");
    return this._t("overviewCard.sos.title");
  }

  _sosIncidentSubtitle(incident) {
    const parts = [];
    const behavior = String(incident?.behavior || "").toLowerCase();
    if (behavior) {
      const key = `overviewCard.sos.behaviors.${behavior}`;
      const label = this._t(key);
      parts.push(label && label !== key ? label : behavior.replace(/_/g, " "));
    }
    if (incident?.acknowledged) parts.push(this._t("overviewCard.sos.acknowledged"));
    else parts.push(this._t("overviewCard.sos.active"));
    const activeFor = incident?.active_for_seconds
      ? this._durationLabel(incident.active_for_seconds)
      : this._elapsedSince(incident?.created_at);
    if (activeFor) parts.push(this._t("overviewCard.sos.activeFor", { time: activeFor }));
    return parts.filter(Boolean).join(" · ");
  }

  _sosIncidentSource(incident) {
    const source = String(incident?.source || incident?.source_type || "").trim();
    if (!source) return "";
    return this._t("overviewCard.sos.source", { source });
  }

  _sosActionRequiresPin(action, incident = this._visibleSosIncident()) {
    if (!incident) return false;
    return action === "acknowledge"
      ? Boolean(incident.acknowledge_requires_pin)
      : Boolean(incident.clear_requires_pin);
  }

  async _sendSosIncidentCommand(action) {
    const incident = this._visibleSosIncident();
    if (!incident) return;
    const command = action === "acknowledge" ? "sos_acknowledge" : "sos_clear";
    if (this._sosActionRequiresPin(action, incident)) {
      this._startPinTakeover(command);
      return;
    }
    const id = requestId();
    try {
      const result = await this._executeCardCommand(command, "", id, "");
      if (result?.accepted) {
        this._markCommandAccepted(result, command);
        this._setFeedback("success", this._acceptedFeedbackKey(command, result), {}, 1600);
        this._scheduleRefresh(250);
      } else {
        this._markCommandRejected(result, command);
        if (result?.reason === "missing_code" && this._pinTakeoverEnabled()) {
          this._startPinTakeover(command, "overviewCard.feedback.codeRequired");
          return;
        }
        this._setFeedback("error", this._rejectionFeedbackKey(result?.reason), this._rejectionFeedbackVars(result || {}));
        this._scheduleRefresh(500);
      }
    } catch (err) {
      this._setFeedback("error", "overviewCard.feedback.commandRejected");
    }
  }

  _visibleSosButtonAction() {
    if (!this._sosSetting("show_sos_button")) return null;
    return this._normalizeHiddenAction({
      enabled: true,
      type: "sos",
      gesture: "visible_sos_button",
      profile: "sos",
      behavior: "loud_panic",
      hold_seconds: this._sosButtonHoldSeconds(),
      confirm: true,
    });
  }

  _startVisibleSosHold(event) {
    const action = this._visibleSosButtonAction();
    if (!action) return;
    this._startHiddenActionHold(event, "visible_sos_button");
  }

  _renderSosIncidentBanner() {
    const incident = this._visibleSosIncident();
    if (!incident) return html``;
    const canAcknowledge = this._sosSetting("show_sos_acknowledge") && incident.can_acknowledge;
    const canClear = this._sosSetting("show_sos_clear") && incident.can_clear;
    return html`
      <section class="sac-sos-banner ${incident.discreet ? "sac-sos-discreet" : "sac-sos-visible"}" aria-live="polite">
        <div class="sac-sos-icon"><ha-icon icon=${incident.discreet ? "mdi:shield-lock-outline" : "mdi:alarm-light-outline"}></ha-icon></div>
        <div class="sac-sos-main">
          <div class="sac-sos-title">${this._sosIncidentTitle(incident)}</div>
          <div class="sac-sos-meta">${this._sosIncidentSubtitle(incident)}</div>
          ${this._sosIncidentSource(incident) ? html`<div class="sac-sos-source">${this._sosIncidentSource(incident)}</div>` : ""}
        </div>
        ${(canAcknowledge || canClear) ? html`
          <div class="sac-sos-actions">
            ${canAcknowledge ? html`
              <button class="sac-history-button" @click=${() => this._sendSosIncidentCommand("acknowledge")}>
                ${this._t(incident.acknowledge_requires_pin ? "overviewCard.sos.acknowledgeWithPin" : "overviewCard.sos.acknowledge")}
              </button>
            ` : ""}
            ${canClear ? html`
              <button class="sac-history-button sac-sos-clear" @click=${() => this._sendSosIncidentCommand("clear")}>
                ${this._t(incident.clear_requires_pin ? "overviewCard.sos.clearWithPin" : "overviewCard.sos.clear")}
              </button>
            ` : ""}
          </div>
        ` : ""}
      </section>
    `;
  }

  _renderVisibleSosButton() {
    const action = this._visibleSosButtonAction();
    if (!action) return html``;
    return html`
      <button
        class="sac-visible-sos-button"
        aria-label=${this._t("overviewCard.sos.buttonAria")}
        @pointerdown=${event => this._startVisibleSosHold(event)}
        @pointerup=${() => this._cancelHiddenActionHold()}
        @pointerleave=${() => this._cancelHiddenActionHold()}
        @pointercancel=${() => this._cancelHiddenActionHold()}
      >
        <ha-icon icon="mdi:alarm-light-outline"></ha-icon>
        <span>${this._t("overviewCard.sos.button")}</span>
        <small>${this._t("overviewCard.sos.buttonHold", { seconds: action.holdSeconds })}</small>
      </button>
    `;
  }

  _renderPin() {
    const mode = this._pinMode();
    if (mode === "hidden") return html``;
    const value = this._config.mask_pin ? "*".repeat((this._pin || "").length) : this._pin;
    const sosControlLabel = this._sosControlPinPrompt();
    const actionLabel = sosControlLabel || (this._selectedCommand
      ? this._t("card.pin.enterCodeForAction", { action: this._commandLabel(this._selectedCommand) })
      : this._t("card.pin.enterCode"));
    if (mode === "text") {
      return html`
        <div class="sac-pin">
          <label class="sac-pin-label">${actionLabel}</label>
          <input class="sac-pin-input" inputmode="numeric" autocomplete="off" placeholder=${this._t("card.pin.code")} .value=${this._pin || ""} type=${this._config.mask_pin ? "password" : "text"} @input=${e => this._typePin(e.target.value)} @keydown=${e => { if (e.key === "Enter") this._submitPin(); }}>
        </div>
      `;
    }
    return html`
      <div class="sac-pin">
        <div class="sac-pin-label">${actionLabel}</div>
        <div class="sac-pin-display">${value || this._t("card.pin.code")}</div>
        <div class="sac-keypad">
          ${["1","2","3","4","5","6","7","8","9"].map(n => {
            const handlers = this._hiddenPinHandlers(n);
            return html`<button class="sac-key" aria-label=${n} @pointerdown=${handlers.pointerdown} @pointerup=${handlers.pointerup} @pointerleave=${handlers.pointerleave} @click=${() => this._appendPin(n)}>${n}</button>`;
          })}
          <button class="sac-key" aria-label=${this._t("card.actions.clear")} @pointerdown=${this._hiddenPinHandlers("clear").pointerdown} @pointerup=${this._hiddenPinHandlers("clear").pointerup} @pointerleave=${this._hiddenPinHandlers("clear").pointerleave} @click=${() => {
            if (this._hiddenActionHoldTriggered) {
              this._hiddenActionHoldTriggered = false;
              return;
            }
            this._clearPin();
          }}>C</button>
          <button class="sac-key" aria-label="0" @pointerdown=${this._hiddenPinHandlers("0").pointerdown} @pointerup=${this._hiddenPinHandlers("0").pointerup} @pointerleave=${this._hiddenPinHandlers("0").pointerleave} @click=${() => this._appendPin("0")}>0</button>
          <button class="sac-key sac-key-enter" aria-label=${this._t("card.actions.enter")} @pointerdown=${this._hiddenPinHandlers("enter").pointerdown} @pointerup=${this._hiddenPinHandlers("enter").pointerup} @pointerleave=${this._hiddenPinHandlers("enter").pointerleave} @click=${() => this._submitPin()}>OK</button>
        </div>
      </div>
    `;
  }

  _renderPinTakeover() {
    const takeover = this._pinTakeover;
    if (!takeover?.active) return html``;
    const value = this._config.mask_pin ? "*".repeat((takeover.pin || "").length) : takeover.pin;
    const seconds = this._takeoverRemaining();
    const acceptedKey = takeover.acceptedKey || this._acceptedFeedbackKey(takeover.action);
    const busy = takeover.status === "sending";
    const accepted = takeover.status === "accepted";
    const closed = takeover.status === "cancelled" || takeover.status === "expired";
    const locked = takeover.error === "overviewCard.takeover.lockedOut";
    const message = takeover.error
      ? this._t(takeover.error, this._rejectionFeedbackVars({}))
      : closed
        ? this._t(takeover.status === "expired" ? "overviewCard.takeover.expired" : "overviewCard.takeover.cancelled")
        : "";
    return html`
      <section class="sac-takeover" aria-live="polite">
        ${accepted ? html`
          <div class="sac-takeover-success">
            <div class="sac-takeover-success-icon">OK</div>
            <div class="sac-takeover-title">${this._t("overviewCard.takeover.accepted")}</div>
            <div class="sac-takeover-copy">${this._t(acceptedKey)}</div>
          </div>
        ` : html`
          <div class="sac-takeover-head">
            <div>
              <div class="sac-takeover-title">${this._t("overviewCard.takeover.title")}</div>
              <div class="sac-takeover-copy">${this._t("overviewCard.takeover.prompt", { action: takeover.actionLabel })}</div>
            </div>
            <button class="sac-history-button sac-takeover-close" @click=${() => this._cancelPinTakeover("user_cancelled")}>
              ${this._t("overviewCard.takeover.cancel")}
            </button>
          </div>
          ${message ? html`<div class="sac-feedback sac-feedback-${takeover.error ? "error" : "pending"}">${message}</div>` : ""}
          <div class="sac-pin sac-pin-takeover">
            <div class="sac-pin-display">${value || this._t("card.pin.code")}</div>
            <div class="sac-keypad sac-keypad-takeover">
              ${["1","2","3","4","5","6","7","8","9"].map(n => {
                const handlers = this._hiddenPinHandlers(n);
                return html`
                  <button class="sac-key" aria-label=${n} ?disabled=${busy || closed || locked} @pointerdown=${handlers.pointerdown} @pointerup=${handlers.pointerup} @pointerleave=${handlers.pointerleave} @click=${() => this._appendTakeoverPin(n)}>${n}</button>
                `;
              })}
              <button class="sac-key sac-key-cancel" ?disabled=${busy} @pointerdown=${this._hiddenPinHandlers("clear").pointerdown} @pointerup=${this._hiddenPinHandlers("clear").pointerup} @pointerleave=${this._hiddenPinHandlers("clear").pointerleave} @click=${() => {
                if (this._hiddenActionHoldTriggered) {
                  this._hiddenActionHoldTriggered = false;
                  return;
                }
                this._cancelPinTakeover("user_cancelled");
              }}>${this._t("overviewCard.takeover.cancel")}</button>
              <button class="sac-key" aria-label="0" ?disabled=${busy || closed || locked} @pointerdown=${this._hiddenPinHandlers("0").pointerdown} @pointerup=${this._hiddenPinHandlers("0").pointerup} @pointerleave=${this._hiddenPinHandlers("0").pointerleave} @click=${() => this._appendTakeoverPin("0")}>0</button>
              <button class="sac-key sac-key-enter" ?disabled=${busy || closed || locked} @pointerdown=${this._hiddenPinHandlers("enter").pointerdown} @pointerup=${this._hiddenPinHandlers("enter").pointerup} @pointerleave=${this._hiddenPinHandlers("enter").pointerleave} @click=${() => this._submitTakeoverPin()}>
                ${busy ? this._t("overviewCard.feedback.sending") : this._t("overviewCard.takeover.ok")}
              </button>
            </div>
          </div>
          <div class="sac-takeover-time">${this._t("overviewCard.takeover.timeout", { seconds })}</div>
        `}
      </section>
    `;
  }

  _renderOpenSensorPrompt() {
    const prompt = this._openSensorPrompt;
    if (!prompt) return html``;
    const consequence = prompt.armedPolicy === "violation"
      ? "overviewCard.openSensors.consequenceViolation"
      : "overviewCard.openSensors.consequenceBypass";
    return html`
      <section class="sac-hidden-confirm sac-open-sensor-prompt" role="alertdialog" aria-live="assertive">
        <div>
          <div class="sac-takeover-title">
            <ha-icon icon="mdi:door-open"></ha-icon>
            ${this._t("overviewCard.openSensors.title", { count: prompt.sensors.length })}
          </div>
          <div class="sac-takeover-copy sac-open-sensor-list">${this._openSensorNames(prompt.sensors)}</div>
          <div class="sac-sensor-meta">${this._t(consequence)}</div>
        </div>
        <div class="sac-hidden-confirm-actions">
          <button class="sac-history-button" @click=${() => this._cancelOpenSensorPrompt()}>
            ${this._t("overviewCard.openSensors.cancel")}
          </button>
          <button class="sac-history-button sac-hidden-confirm-primary" @click=${() => this._confirmOpenSensorPrompt()}>
            ${this._t("overviewCard.openSensors.armAnyway")}
          </button>
        </div>
      </section>
    `;
  }

  _renderOpenSensorBypass() {
    const status = this._effectiveStatus();
    const bypassed = status?.open_sensor_bypass;
    return html`
      ${status?.open_sensor_check_failed ? html`
        <div class="sac-open-sensor-bypass" aria-live="polite">
          <ha-icon icon="mdi:door-open"></ha-icon>
          <span>${this._t(CONTACT_CHECK_WARNING)}</span>
        </div>
      ` : ""}
      ${Array.isArray(bypassed) && bypassed.length ? html`<div class="sac-open-sensor-bypass" aria-live="polite">
        <ha-icon icon="mdi:door-open"></ha-icon>
        <span>${this._t("overviewCard.openSensors.bypassed", { sensors: this._openSensorNames(bypassed) })}</span>
      </div>` : ""}
    `;
  }

  _renderHiddenActionConfirm() {
    const action = this._hiddenActionConfirm;
    if (!action) return html``;
    return html`
      <section class="sac-hidden-confirm" aria-live="polite">
        <div>
          <div class="sac-takeover-title">${this._t("card.hiddenAction.ready")}</div>
          <div class="sac-takeover-copy">${this._t("card.hiddenAction.prompt")}</div>
        </div>
        <div class="sac-hidden-confirm-actions">
          <button class="sac-history-button" @click=${() => this._cancelHiddenActionConfirm()}>
            ${this._t("card.hiddenAction.cancel")}
          </button>
          <button class="sac-history-button sac-hidden-confirm-primary" @click=${() => this._triggerHiddenAction(action)}>
            ${this._t("card.hiddenAction.confirm")}
          </button>
        </div>
      </section>
    `;
  }

  _commandLabel(command) {
    const targetMode = modeForCommand(command);
    if (targetMode) return resolveArmActionLabel(targetMode, this._language(), this._modeMetadata(targetMode));
    const map = {
      disarm: "card.actions.disarm",
      sos_acknowledge: "overviewCard.sos.acknowledgeCommand",
      sos_clear: "overviewCard.sos.clearCommand",
    };
    return this._t(map[command] || "card.actions.enter");
  }

  _sensorMeta(sensor) {
    const language = this._language();
    const parts = [
      resolveSensorStateLabel(sensor.state || sensor.event, language),
      resolveSensorTypeLabel(sensor.type, language),
      sensor.zone,
    ];
    if (Number(sensor.repeat_count || 0) > 1) {
      parts.push(this._t("activityCoalescing.card.repeatCount", { count: sensor.repeat_count }));
    }
    if (this._showSensorSource()) parts.push(resolveSensorSourceLabel(sensor.source, language));
    return parts.filter(Boolean).join(" - ");
  }

  _sensorTime(sensor) {
    if (!this._showSensorDuration()) return "";
    return formatActivityTime(sensor.ts || sensor.last_changed, {
      mode: this._activityTimeFormat(),
      now: this._serverNow(),
      clockFormat: this._clockFormat(),
      language: this._language(),
      timeZone: this.hass?.config?.time_zone,
      fallback: "\u2014",
    });
  }

  _sensorIcon(sensor) {
    const type = String(sensor?.type || sensor?.state || sensor?.event || "").toLowerCase();
    if (type.includes("door") || type.includes("contact") || type.includes("opening")) return "mdi:door-open";
    if (type.includes("window")) return "mdi:window-open";
    if (type.includes("motion") || type.includes("pir") || type.includes("occupancy")) return "mdi:motion-sensor";
    if (type.includes("tamper")) return "mdi:shield-alert-outline";
    if (type.includes("battery")) return "mdi:battery-alert-variant-outline";
    return "mdi:access-point";
  }

  _sortedActiveSensors() {
    const status = this._effectiveStatus();
    const sensors = [...(status?.active_sensors || [])];
    const triggered = new Set((status?.trigger?.sensors || []).map(item => item.sensor_id));
    return sensors.sort((a, b) => {
      const at = triggered.has(a.sensor_id) ? 0 : 1;
      const bt = triggered.has(b.sensor_id) ? 0 : 1;
      if (at !== bt) return at - bt;
      return new Date(b.ts || b.last_changed || 0).getTime() - new Date(a.ts || a.last_changed || 0).getTime();
    });
  }

  _openMoreView(kind) {
    const normalized = kind === "active" ? "active" : "activity";
    const status = this._effectiveStatus();
    const sensors = normalized === "active"
      ? this._sortedActiveSensors()
      : [...(status?.recent_sensors || [])];
    this._moreView = {
      kind: normalized,
      mode: this._moreViewMode(),
      openedAt: Date.now(),
      count: sensors.length,
    };
  }

  _closeMoreView() {
    this._moreView = null;
  }

  _renderSensorRow(sensor, sectionKind = "activity") {
    return html`
      <div class="sac-sensor-row">
        <div class="sac-sensor-avatar">
          <ha-icon icon=${this._sensorIcon(sensor)}></ha-icon>
        </div>
        <div class="sac-sensor-main">
          <div class="sac-sensor-name">${sensor.name || sensor.sensor_id || "\u2014"}</div>
          <div class="sac-sensor-meta">${this._sensorMeta(sensor)}</div>
        </div>
        <div class="sac-sensor-side">
          <div class="sac-sensor-time">${this._sensorTime(sensor)}</div>
          <span class="sac-sensor-dot"></span>
        </div>
      </div>
    `;
  }

  _renderMoreView() {
    const view = this._moreView;
    if (!view) return html``;
    const isActive = view.kind === "active";
    const sensors = isActive ? this._sortedActiveSensors() : [...(this._effectiveStatus()?.recent_sensors || [])];
    const title = this._t(isActive ? "card.more.activeSensorsTitle" : "card.more.recentActivityTitle");
    const latest = sensors[0]?.ts || sensors[0]?.last_changed;
    const subtitleParts = [this._t("card.more.count", { count: sensors.length })];
    const latestLabel = latest ? this._sensorTime(sensors[0]) : "";
    if (latestLabel && latestLabel !== "\u2014") subtitleParts.push(latestLabel);
    return html`
      <section class="sac-more-view sac-more-view-${view.kind}">
        <div class="sac-takeover-head">
          <div>
            <div class="sac-takeover-title">${title}</div>
            <div class="sac-takeover-copy">${subtitleParts.join(" \u00b7 ")}</div>
          </div>
          <button class="sac-history-button sac-takeover-close" @click=${() => this._closeMoreView()}>
            <ha-icon icon="mdi:arrow-left"></ha-icon>
            <span>${this._t("card.more.back")}</span>
          </button>
        </div>
        <div class="sac-more-list">
          ${sensors.length ? sensors.map(sensor => this._renderSensorRow(sensor, view.kind)) : html`
            <div class="sac-empty">${this._t(isActive ? "card.sensors.noneActive" : "card.sensors.noRecentActivity")}</div>
          `}
        </div>
        <button class="sac-history-button sac-more-close" @click=${() => this._closeMoreView()}>
          ${this._t("card.more.close")}
        </button>
      </section>
    `;
  }

  _renderSensors(titleKey, emptyKey, sensors, limit, sectionKind = "activity") {
    if (!limit) return html``;
    if (!sensors?.length) {
      return html`
        <section class="sac-section sac-sensor-section sac-sensor-section-${sectionKind}">
          <div class="sac-section-title">
            <ha-icon icon=${sectionKind === "active" ? "mdi:motion-sensor" : "mdi:pulse"}></ha-icon>
            <span>${this._t(titleKey)}</span>
          </div>
          <div class="sac-empty">${this._t(emptyKey)}</div>
        </section>
      `;
    }
    const visible = sensors.slice(0, limit);
    const more = Math.max(0, sensors.length - visible.length);
    return html`
      <section class="sac-section sac-sensor-section sac-sensor-section-${sectionKind}">
        <div class="sac-section-title">
          <ha-icon icon=${sectionKind === "active" ? "mdi:motion-sensor" : "mdi:pulse"}></ha-icon>
          <span>${this._t(titleKey)}</span>
        </div>
        ${visible.map(s => this._renderSensorRow(s, sectionKind))}
        ${more ? html`
          <button class="sac-more-row" @click=${() => this._openMoreView(sectionKind)}>
            <span>${this._t("card.sensors.more", { count: more })}</span>
            <span>${this._t("card.more.showAll")}</span>
          </button>
        ` : ""}
      </section>
    `;
  }

  _recentLimit() {
    if (this._config.recent_sensor_count !== "auto") return Number(this._config.recent_sensor_count) || 5;
    if (this._layout === "compact") return 2;
    if (this._layout === "monitor") return 10;
    if (this._layout === "wall") return 5;
    return 5;
  }

  _renderSourceHealth() {
    const status = this._effectiveStatus();
    if (!this._config.show_source_health || !status?.source_health) return html``;
    const h = status.source_health;
    return html`
      <div class="sac-section">
        <div class="sac-section-title">${this._t("card.messages.sourceHealth")}</div>
        <div class="sac-health-row">
          <span>MQTT ${h.mqtt || "unknown"} - RF Bridge ${h.rf_bridge || "unknown"} - ${h.esphome_panels || 0} panels</span>
        </div>
      </div>
    `;
  }

  _normalizeHiddenAction(action = {}) {
    const gesture = String(action.hidden_action_gesture ?? action.gesture ?? "disabled").trim().toLowerCase();
    const pinButton = String(action.hidden_action_pin_button ?? action.pin_button ?? "0").trim().toLowerCase();
    const holdSeconds = Number(action.hidden_action_hold_seconds ?? action.hold_seconds ?? 3);
    const profile = String(action.hidden_action_profile ?? action.profile ?? "duress").trim().toLowerCase();
    const behavior = String(
      action.hidden_action_behavior
      ?? action.behavior
      ?? (profile === "sos" ? "loud_panic" : "silent_duress")
    ).trim().toLowerCase();
    return {
      enabled: action.hidden_action_enabled === true || action.enabled === true,
      type: String(action.hidden_action_type ?? action.type ?? "sos").trim().toLowerCase() === "sos" ? "sos" : "sos",
      gesture: HIDDEN_GESTURES.has(gesture) ? gesture : "disabled",
      holdSeconds: Number.isFinite(holdSeconds) ? Math.min(10, Math.max(2, Math.round(holdSeconds))) : 3,
      pinButton: HIDDEN_PIN_BUTTONS.has(pinButton) ? pinButton : "0",
      confirm: action.hidden_action_confirm !== false && action.confirm !== false,
      profile: profile === "sos" ? "sos" : "duress",
      behavior: ["silent_duress", "loud_panic", "incident_only", "trigger_alarm", "silent_disarm", "standalone_sos"].includes(behavior)
        ? behavior
        : (profile === "sos" ? "loud_panic" : "silent_duress"),
    };
  }

  _hiddenActionsForGesture(gesture, pinButton = null) {
    const actions = [];
    if (Array.isArray(this._config?.hidden_actions)) {
      actions.push(...this._config.hidden_actions);
    }
    if (this._config?.hidden_action_enabled) {
      actions.push({
        enabled: true,
        type: this._config.hidden_action_type,
        profile: this._config.hidden_action_profile,
        behavior: this._config.hidden_action_behavior,
        gesture: this._config.hidden_action_gesture,
        hold_seconds: this._config.hidden_action_hold_seconds,
        pin_button: this._config.hidden_action_pin_button,
        confirm: this._config.hidden_action_confirm,
      });
    }
    if (this._config?.sos?.enabled) {
      const legacyGesture = {
        long_press_disarm: "hold_disarm",
        long_press_title: "corner_top_left",
        hidden_corner: "corner_bottom_right",
      }[this._config.sos.gesture] || "disabled";
      actions.push({
        enabled: true,
        type: "sos",
        profile: this._config.sos.profile,
        behavior: this._config.sos.behavior,
        gesture: legacyGesture,
        hold_seconds: this._config.sos.hold_seconds,
        confirm: false,
      });
    }
    if (this._sosSetting("show_sos_button")) {
      actions.push({
        enabled: true,
        type: "sos",
        profile: "sos",
        behavior: "loud_panic",
        gesture: "visible_sos_button",
        hold_seconds: this._sosButtonHoldSeconds(),
        confirm: true,
      });
    }
    return actions
      .map(action => this._normalizeHiddenAction(action))
      .filter(action => action.enabled && action.gesture === gesture && action.gesture !== "disabled")
      .filter(action => gesture !== "hold_pin_button" || !pinButton || action.pinButton === pinButton);
  }

  _startHiddenActionHold(event, gesture, pinButton = null) {
    const [action] = this._hiddenActionsForGesture(gesture, pinButton);
    if (!action) return false;
    this._hiddenActionHoldTriggered = false;
    clearTimeout(this._hiddenActionTimer);
    this._hiddenActionTimer = setTimeout(() => {
      this._hiddenActionHoldTriggered = ["hold_disarm", "hold_pin_button"].includes(action.gesture);
      clearTimeout(this._hiddenActionClickGuardTimer);
      if (this._hiddenActionHoldTriggered) {
        this._hiddenActionClickGuardTimer = setTimeout(() => {
          this._hiddenActionHoldTriggered = false;
        }, 1500);
      }
      this._completeHiddenActionHold(action);
    }, action.holdSeconds * 1000);
    return true;
  }

  _cancelHiddenActionHold() {
    clearTimeout(this._hiddenActionTimer);
    if (!this._hiddenActionHoldTriggered) this._hiddenActionHoldTriggered = false;
  }

  _completeHiddenActionHold(action) {
    if (action.confirm) {
      clearTimeout(this._hiddenActionConfirmTimer);
      this._hiddenActionConfirm = {
        ...action,
        expiresAt: Date.now() + 10000,
      };
      this._hiddenActionConfirmTimer = setTimeout(() => {
        this._hiddenActionConfirm = null;
      }, 10000);
      return;
    }
    this._triggerHiddenAction(action);
  }

  async _triggerHiddenAction(action = this._hiddenActionConfirm) {
    if (!action || action.type !== "sos" || !this.hass) return;
    this._hiddenActionConfirm = null;
    clearTimeout(this._hiddenActionConfirmTimer);
    try {
      const result = await this._executeCardCommand("sos", "", requestId(), action.gesture, {
        profile: action.profile,
        behavior: action.behavior,
        card_name: this._config?.name || "RUBISE Home Alarm",
      });
      if (result?.accepted) {
        this._setFeedback("success", "card.hiddenAction.sent", {}, 1800);
        this._scheduleRefresh(500);
      } else {
        this._setFeedback("error", "card.hiddenAction.failed");
      }
    } catch (_err) {
      this._setFeedback("error", "card.hiddenAction.failed");
    }
  }

  _cancelHiddenActionConfirm() {
    this._hiddenActionConfirm = null;
    clearTimeout(this._hiddenActionConfirmTimer);
  }

  _hiddenPinHandlers(button) {
    const normalized = String(button || "").toLowerCase();
    if (!this._hiddenActionsForGesture("hold_pin_button", normalized).length) return {};
    return {
      pointerdown: e => this._startHiddenActionHold(e, "hold_pin_button", normalized),
      pointerup: () => this._cancelHiddenActionHold(),
      pointerleave: () => this._cancelHiddenActionHold(),
    };
  }

  _renderHiddenGestureTargets() {
    const corners = ["corner_top_left", "corner_top_right", "corner_bottom_left", "corner_bottom_right"];
    return html`
      ${corners.map(gesture => this._hiddenActionsForGesture(gesture).length ? html`
        <button
          class="sac-hidden-corner sac-hidden-${gesture.replaceAll("_", "-")}"
          aria-hidden="true"
          tabindex="-1"
          @pointerdown=${e => this._startHiddenActionHold(e, gesture)}
          @pointerup=${() => this._cancelHiddenActionHold()}
          @pointerleave=${() => this._cancelHiddenActionHold()}
          @pointercancel=${() => this._cancelHiddenActionHold()}
        ></button>
      ` : "")}
    `;
  }

  _renderFeedback() {
    if (!this._feedback || !this._config.show_user_feedback) return html``;
    if (this._feedback.expiresAt && this._feedback.expiresAt <= Date.now()) return html``;
    const type = this._feedback.type || "pending";
    const cssType = type === "success" || type === "ok"
      ? "success"
      : type === "error" ? "error" : type === "warn" ? "warn" : "pending";
    return html`<div class="sac-feedback sac-feedback-${cssType}">${this._feedback.message}</div>`;
  }

  _renderCredentialAuth() {
    const auth = this._activeCredentialAuth();
    const feedback = this._activeCredentialFeedback();
    if (!auth?.active && !feedback) return html``;
    const userName = auth?.user_name || feedback?.user_name || this._t("common.unknown");
    return html`
      <div class="sac-credential-auth" aria-live="polite">
        <ha-icon icon="mdi:account-check-outline"></ha-icon>
        <div>
          <strong>${this._t("card.credentialAuth.ready", { user: userName })}</strong>
          <span>${auth?.active ? this._t("card.credentialAuth.nextAction") : this._t("card.messages.commandAccepted")}</span>
        </div>
      </div>
    `;
  }

  _activeCredentialAuth(status = this._effectiveStatus()) {
    const auth = status?.credential_auth;
    if (!auth?.active) return null;
    const expiresAt = Date.parse(String(auth.expires_at || ""));
    if (!Number.isFinite(expiresAt) || expiresAt <= this._serverNow()) return null;
    return auth;
  }

  _activeCredentialFeedback(status = this._effectiveStatus()) {
    const feedback = status?.credential_feedback;
    if (!feedback?.feedback_id) return null;
    const expiresAt = Date.parse(String(feedback.expires_at || ""));
    if (!Number.isFinite(expiresAt) || expiresAt <= this._serverNow()) return null;
    return feedback;
  }

  _renderControlBlock() {
    return html`
      ${this._renderVisibleSosButton()}
      ${this._renderCredentialAuth()}
      ${this._renderActions()}
      ${this._renderFeedback()}
      ${this._renderPin()}
    `;
  }

  _renderActiveSection(activeLimit) {
    return this._renderSensors("card.sections.activeSensors", "card.sensors.noneActive", this._sortedActiveSensors(), activeLimit, "active");
  }

  _renderRecentSection(recentLimit) {
    return this._renderSensors("card.sections.recentActivity", "card.sensors.noRecentActivity", this._effectiveStatus()?.recent_sensors || [], recentLimit, "activity");
  }

  _renderMonitorSummary(activeLimit, recentLimit) {
    const status = this._effectiveStatus();
    const activeCount = (status?.active_sensors || []).length;
    const recentCount = (status?.recent_sensors || []).length;
    return html`
      <div class="sac-monitor-summary">
        <span>${this._t("overviewCard.layouts.monitorLabel")}</span>
        <span>${this._t("card.status.activeSensors", { count: activeCount })}</span>
        <span>${this._t("overviewCard.layouts.recentCount", { count: recentCount })}</span>
      </div>
    `;
  }

  _renderCardBody(layout, activeLimit, recentLimit) {
    if (this._pinTakeover?.active) return this._renderPinTakeover();
    if (this._moreView) return this._renderMoreView();
    if (layout === "monitor") {
      return html`
        ${this._renderMonitorSummary(activeLimit, recentLimit)}
        ${this._renderActiveSection(activeLimit)}
        ${this._renderRecentSection(recentLimit)}
        <div class="sac-monitor-controls">
          ${this._renderControlBlock()}
        </div>
      `;
    }
    if (layout === "wall") {
      return html`
        <div class="sac-wall-grid">
          <div class="sac-wall-left">
            ${this._renderVisibleSosButton()}
            ${this._renderCredentialAuth()}
            ${this._renderActions()}
            ${this._renderFeedback()}
            ${this._renderActiveSection(activeLimit)}
          </div>
          <div class="sac-wall-right">
            ${this._renderPin()}
          </div>
        </div>
        ${this._renderRecentSection(recentLimit)}
      `;
    }
    return html`
      ${this._renderControlBlock()}
      ${this._renderActiveSection(activeLimit)}
      ${this._renderRecentSection(recentLimit)}
    `;
  }

  _navigateInternal(path) {
    try {
      window.history.pushState(null, "", path);
      window.dispatchEvent(new Event("location-changed"));
    } catch (_err) {
      window.location.assign(path);
    }
  }

  _openHistoryPanel(event) {
    event?.preventDefault?.();
    event?.stopPropagation?.();
    this._navigateInternal("/alarm-history");
  }

  render() {
    const displayEntity = this._resolveDisplayEntity();
    const entity = displayEntity.entityId;
    const status = this._effectiveStatus();
    const hasUsableContext = this._isUsableStatus(status) || Boolean(status?.stale);
    const layout = this._layout || "standard";
    const controls = this._config?.monitor_controls ? "sac-controls" : "";
    if (!entity || (displayEntity.unavailable && !hasUsableContext)) {
      const message = this._config?.entity
        ? this._t("overviewCard.unavailable.stateUnavailable")
        : this._t("card.messages.configError");
      return html`${this._fallbackStyles()}<ha-card class="sac-ha-card"><div class="sac-card"><div class="sac-banner sac-banner-error">${message}</div></div></ha-card>`;
    }
    const stateClass = this._stateCssClass();
    const activeLimit = this._activeSensorLimit();
    const recentLimit = this._recentActivityLimit();
    const theme = this._cardTheme();
    const mode = this._colorMode();
    const matchClass = this._matchThemeElements() ? "sac-match-theme" : "sac-functional-controls";
    const iconClass = this._showHeaderIcon() ? "sac-has-header-icon" : "sac-no-header-icon";
    const glowClass = `sac-glow-${this._themeGlow()}`;
    return html`
      ${this._fallbackStyles()}
      <ha-card class="sac-ha-card sac-layout-${layout} ${controls}">
        <div class="sac-card sac-theme-${theme} sac-mode-${mode} ${matchClass} ${iconClass} ${glowClass}" style=${this._cardScaleStyle(layout)}>
          <header class="sac-header">
            <div class="sac-header-main">
              <div class="sac-header-brand sac-brand">
                ${this._renderHeaderIcon()}
                <div class="sac-header-copy sac-brand-copy">
                  <div class="sac-title">
                    ${this._cardTitle()}
                  </div>
                  ${this._renderHeaderSubtitle()}
                </div>
              </div>
            </div>
            <div class="sac-header-controls sac-header-actions">
              <span class="sac-state-pill sac-state-${stateClass}">
                <ha-icon class="sac-state-icon" icon=${this._stateIcon()}></ha-icon>
                <span>${this._stateLabel()}</span>
              </span>
              ${this._showHistoryButton() ? html`
                <button class="sac-history-button" @click=${event => this._openHistoryPanel(event)} aria-label=${this._t("card.actions.history")}>
                  <ha-icon icon="mdi:history"></ha-icon>
                  <span>${this._t("card.actions.history")}</span>
                </button>
              ` : ""}
            </div>
          </header>
          ${this._error ? html`<div class="sac-banner sac-banner-error">${this._error}</div>` : ""}
          ${this._renderStaleNotice(displayEntity.stale || status?.stale)}
          ${this._renderSosIncidentBanner()}
          ${this._renderCountdown()}
          ${this._renderHiddenActionConfirm()}
          ${this._renderOpenSensorPrompt()}
          ${this._renderOpenSensorBypass()}
          ${this._renderCardBody(layout, activeLimit, recentLimit)}
          ${this._renderSourceHealth()}
          ${this._config.sos?.enabled && this._config.sos?.show_hint ? html`<div class="sac-sensor-meta">${this._t("card.messages.safetyGestureEnabled")}</div>` : ""}
          ${this._renderHiddenGestureTargets()}
        </div>
      </ha-card>
    `;
  }
}

if (!customElements.get("rubise-alarm-card")) {
  customElements.define("rubise-alarm-card", RubiseAlarmCard);
}

// Dashboards saved before the RUBISE rebrand use "custom:spike-alarm-card".
// The alias keeps them rendering; it is not offered in the card picker.
if (!customElements.get("spike-alarm-card")) {
  customElements.define("spike-alarm-card", class extends RubiseAlarmCard {});
}

window.customCards = window.customCards || [];
window.customCards.push({
  type: "rubise-alarm-card",
  name: "RUBISE Alarm Card",
  description: "Runtime alarm control and monitoring for RUBISE Home Alarm.",
});
