import {
  createTranslator,
  loadCatalog,
  normalizePanelLanguage,
  SUPPORTED_PANEL_LANGUAGES,
} from "./i18n/index.js?v=260";
import { ConfigMutationCoordinator } from "./components/config_mutation_coordinator.js?v=16";
import { PanelStateCoordinator } from "./components/panel_state_coordinator.js?v=11";
import {
  findAlarmEntityId, formatLocalizedApiError, formatModeLabel, formatZoneLabel, normalizeClockFormat,
} from "./utils.js?v=33";
import { isOwnedPanelRuntimeError } from "./components/panel_error_boundary.js?v=1";
import { rubiseStyles } from "./components/ui_theme.js?v=6";
import { heartguard, splitBrandTitle, wordmark } from "./components/rubise_brand.js?v=1";
import {
  completeQueuedMutation,
  isDefinitiveRejection,
  isDialogOwnedCallback,
  pendingFor,
} from "./components/dialog_commit.js?v=4";

export {};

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

const OPERATIONAL_PANEL_WRITES = [
  /^home_alarm\/config\/editing_grant$/,
  /^home_alarm\/companion_devices$/,
  /^home_alarm\/audit_log\/export$/,
  /^home_alarm\/backup\/(?:compare|export|validate)$/,
  /^home_alarm\/credential_(?:activity|policy_test|scan_test)$/,
  /^home_alarm\/credentials\/(?:enroll\/(?:preflight|start|cancel)|fingerprint_status|tag_enrollment\/(?:start|cancel))$/,
  /^home_alarm\/device_capabilities\/(?:refresh|test)$/,
  /^home_alarm\/(?:discover_devices|esphome_manager\/(?:discover|infer_role|reload_bridge))$/,
  /^home_alarm\/esphome_builder\/gpio_plan$/,
  /^home_alarm\/rf_bridge\/(?:pairing\/start|sensors\/import\/validate)$/,
  /^home_alarm\/(?:guided_test|reload)$/,
  /^home_alarm\/mqtt\/diagnostics\//,
  /^home_alarm\/mqtt\/(?:learn|bindings\/preview)$/,
  /^home_alarm\/recipes\/test$/,
  /^home_alarm\/smart_arm_triggers\/(?:pending\/cancel|[^/]+\/(?:test|test_arm))$/,
  /^home_alarm\/location_aware_arming\/(?:test|simulate_departure|request_location_refresh|test_reliability|[^/]+\/(?:test_arm|reset_episode))$/,
  /^home_alarm\/sensor_alerts\/(?:test|clear_recent)$/,
  /^home_alarm\/sensor\/inject$/,
  /^home_alarm\/setup_wizard\/test_(?:notification|action)$/,
  /^home_alarm\/sos\/safe_test$/,
  /^home_alarm\/notification_templates\/(?:preview|test)$/,
  /^home_alarm\/notifications\/(?:device_lifecycle\/preview|test_device)$/,
  /^home_alarm\/notifications\/html5\/(?:recheck|reload|registration_ready)$/,
  /^home_alarm\/transition\/recover$/,
  /^home_alarm\/escalation\/test_(?:event|notification)$/,
  /^home_alarm\/lifecycle\/preview$/,
  /^home_alarm\/mqtt\/(?:reload|test_publish|discovery\/(?:publish|clear))$/,
];

function panelWriteKind(method, path, body) {
  const normalizedMethod = String(method || "GET").toUpperCase();
  if (!["POST", "PUT", "PATCH", "DELETE"].includes(normalizedMethod)) return "read";
  const normalizedPath = String(path || "").split("?", 1)[0].replace(/^\/+/, "");
  // The recipient preview uses POST to carry unsaved choices.
  if (normalizedMethod === "POST" && normalizedPath === "home_alarm/sos/recipient_check") return "read";
  if (
    ["home_alarm/esphome_builder/validate", "home_alarm/esphome_builder/generate"].includes(normalizedPath)
    && !String(body?.id || "").trim()
  ) return "command";
  const action = String(body?.action || "").trim().toLowerCase();
  if (
    normalizedPath === "home_alarm/credential_activity"
    && action === "settings"
  ) return "configuration";
  if (
    normalizedPath === "home_alarm/credentials/fingerprint_module"
    && ["preview", "detect", "inventory", "restore_credentials_preview"].includes(action)
  ) return "command";
  if (
    normalizedPath === "home_alarm/credentials"
    && action === "test_identity"
  ) return "command";
  if (
    normalizedPath === "home_alarm/credential_readers"
    && [
      "discover_ha_tag_readers",
      "discover_esphome_readers",
      "test_effective_policy",
    ].includes(action)
  ) return "command";
  if (
    normalizedPath === "home_alarm/rf_bridge/sensors/delete"
    && action === "preview"
  ) return "command";
  if (OPERATIONAL_PANEL_WRITES.some(pattern => pattern.test(normalizedPath))) return "command";
  if (body instanceof FormData) return "command";
  return "configuration";
}

function immutableApiPayload(body) {
  if (!body || typeof body !== "object") return {};
  if (typeof structuredClone === "function") return structuredClone(body);
  return JSON.parse(JSON.stringify(body));
}

// ─────────────────────────────────────────────────────────────
// Set the custom element tag name synchronously.
// HA reads window.customPanelElement immediately after import()
// resolves, before any async work completes.
// ─────────────────────────────────────────────────────────────
window.customPanelElement = "home-alarm-panel";

// ─────────────────────────────────────────────────────────────
// Everything else runs inside an async IIFE so that:
//   1. Module evaluation NEVER throws (prevents HA's "e is undefined" crash)
//   2. Lit globals (window.LitElement etc.) are read lazily, after HA
//      has had a chance to set them
//   3. Component files are loaded via dynamic import so a 404 on any
//      single file produces a clear console error, not a silent blank
// ─────────────────────────────────────────────────────────────
(async () => {

  // ── Acquire Lit ─────────────────────────────────────────────────
  // Strategy (in order):
  //   1. window globals  — set by old HA (≤ 2022).
  //   2. ha-card proto   — ha-card directly extends LitElement in HA source;
  //                        Object.getPrototypeOf gives us the real class.
  //   3. html / css      — built as minimal duck-type polyfills that satisfy
  //                        the internal contracts LitElement checks at runtime:
  //                        _$litType$:1 for TemplateResult, _$cssResult$:true
  //                        + .styleSheet for CSSResult.
  let LitElement = window.LitElement;
  let html       = window.html;
  let css        = window.css;

  if (!LitElement) {
    // ha-card is always defined before any panel renders
    await customElements.whenDefined("ha-card");
    LitElement = Object.getPrototypeOf(customElements.get("ha-card"));
  }

  if (!html || !css) {
    // html: returns the TemplateResult shape that LitElement's renderer recognises
    html = (strings, ...values) => ({ _$litType$: 1, strings, values });

    // HA 2026.6 wraps CSSStyleSheet.replaceSync() to translate :state() and
    // immediately calls text.replace(). Always pass a string, even when a
    // component supplies an empty or partially missing template segment.
    const createCompatibleStyleSheet = (text) => {
      const sheetText = String(text ?? "");
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(sheetText);
      return sheet;
    };

    // css: returns a CSSResult-compatible object (duck-typed, not instanceof)
    css = (strings, ...values) => {
      const segment = (index) => String(strings?.[index] ?? strings?.raw?.[index] ?? "");
      let t = segment(0);
      for (let i = 0; i < values.length; i++) {
        const v = values[i];
        t += (v != null && v.cssText !== undefined ? v.cssText : String(v == null ? "" : v)) + segment(i + 1);
      }
      let _sheet;
      return {
        cssText: t,
        _$cssResult$: true,
        get styleSheet() {
          if (!_sheet) _sheet = createCompatibleStyleSheet(t);
          return _sheet;
        },
      };
    };
  }

  // Back-fill globals so component files (which call getLit()) see the same instances
  window.LitElement = LitElement;
  window.html       = html;
  window.css        = css;

  // Panel-owned button used by every tab (HA no longer ships mwc-button).
  void import("./components/rubise_button.js?v=4").catch(err => {
    console.error("[HomeAlarm] Failed to load RUBISE button:", err);
  });

  // Form controls are not needed for the shell or Overview. Start fetching
  // them now, but never hold first paint behind an optional editor dependency.
  void import("./components/form_controls.js?v=11").catch(err => {
    console.error("[HomeAlarm] Failed to load RUBISE form controls:", err);
  });

  // ── Tab component imports (side-effect: register custom elements) ──
  // Import independently so one bad optional tab cannot blank the whole panel.
  const COMPONENT_IMPORTS = [
    { id: "overview", url: "./components/overview.js?v=56" },
    { id: "users", url: "./components/users.js?v=128" },
    { id: "credential_manager", url: "./components/users.js?v=128" },
    { id: "modes", url: "./components/modes.js?v=53" },
    { id: "zones", url: "./components/zones.js?v=47" },
    { id: "notifications", url: "./components/notifications.js?v=99" },
    { id: "sensor_alerts", url: "./components/sensor_alerts.js?v=61" },
    { id: "sos", url: "./components/sos.js?v=106" },
    { id: "mqtt_manager", url: "./components/mqtt_manager.js?v=38" },
    { id: "alarm_card", url: "./components/alarm_card.js?v=16" },
    { id: "history", url: "../history/view.js?v=26" },
    { id: "system", url: "./components/system.js?v=85" },
    { id: "sensors", url: "./components/sensors.js?v=109" },
    { id: "rf_bridge", url: "./components/rf_bridge.js?v=51" },
    { id: "devices", url: "./components/devices.js?v=112" },
    { id: "recipes", url: "./components/recipes.js?v=59" },
    { id: "esphome_builder", url: "./components/esphome_builder.js?v=80" },
    { id: "esphome_manager", url: "./components/esphome_manager.js?v=47" },
    { id: "setup_wizard", url: "./components/setup_wizard.js?v=22" },
  ];
  const COMPONENT_IMPORT_ERRORS = {};
  const COMPONENT_IMPORT_PROMISES = new Map();

  function componentImportItems(tabId) {
    const ids = tabId === "esphome_manager"
      ? new Set(["esphome_manager", "esphome_builder"])
      : new Set([tabId]);
    return COMPONENT_IMPORTS.filter(item => ids.has(item.id));
  }

  async function loadComponentImport(item, retry = false) {
    if (!item) return false;
    if (!retry && COMPONENT_IMPORT_PROMISES.has(item.id)) {
      return COMPONENT_IMPORT_PROMISES.get(item.id);
    }
    const task = (async () => {
      const url = retry ? `${item.url}${item.url.includes("?") ? "&" : "?"}retry=${Date.now()}` : item.url;
      try {
        await import(url);
        delete COMPONENT_IMPORT_ERRORS[item.id];
        return true;
      } catch (err) {
        COMPONENT_IMPORT_ERRORS[item.id] = err;
        console.error(`[HomeAlarm] Failed to load ${item.id} component from ${item.url}:`, err);
        return false;
      }
    })();
    if (!retry) COMPONENT_IMPORT_PROMISES.set(item.id, task);
    const loaded = await task;
    if (!loaded) COMPONENT_IMPORT_PROMISES.delete(item.id);
    return loaded;
  }

  async function ensureComponentImports(tabId, retry = false) {
    const items = componentImportItems(tabId);
    if (!items.length) return false;
    const results = await Promise.all(items.map(item => loadComponentImport(item, retry)));
    return results.every(Boolean);
  }

  const WARMUP_PRIORITY = [
    "system", "notifications", "devices", "sensors", "users", "modes", "zones",
    "sensor_alerts", "sos", "recipes", "alarm_card",
    "mqtt_manager", "rf_bridge", "esphome_manager", "setup_wizard",
  ];
  const MODULE_PRELOADS = new Set();
  const BACKGROUND_IMPORT_QUEUE = [];
  const BACKGROUND_IMPORT_QUEUED = new Set();
  let backgroundImportRunning = false;
  let foregroundImportCount = 0;

  function modulePreload(tabIds) {
    if (typeof document === "undefined") return;
    for (const tabId of tabIds) {
      for (const item of componentImportItems(tabId)) {
        const definition = TABS.find(tab => tab.id === item.id);
        if (MODULE_PRELOADS.has(item.id) || (definition?.tag && customElements.get(definition.tag))) continue;
        MODULE_PRELOADS.add(item.id);
        const link = document.createElement("link");
        link.rel = "modulepreload";
        link.href = new URL(item.url, import.meta.url).href;
        document.head.appendChild(link);
      }
    }
  }

  function scheduleIdle(callback) {
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(callback, { timeout: 600 });
    } else {
      window.setTimeout(() => callback({ timeRemaining: () => 8 }), 32);
    }
  }

  function removeBackgroundImport(tabId) {
    BACKGROUND_IMPORT_QUEUED.delete(tabId);
    for (let index = BACKGROUND_IMPORT_QUEUE.length - 1; index >= 0; index -= 1) {
      if (BACKGROUND_IMPORT_QUEUE[index] === tabId) BACKGROUND_IMPORT_QUEUE.splice(index, 1);
    }
  }

  function runBackgroundImportQueue() {
    if (backgroundImportRunning || !BACKGROUND_IMPORT_QUEUE.length) return;
    backgroundImportRunning = true;
    const runNext = () => {
      if (!BACKGROUND_IMPORT_QUEUE.length) {
        backgroundImportRunning = false;
        return;
      }
      scheduleIdle(() => {
        if (!BACKGROUND_IMPORT_QUEUE.length) {
          backgroundImportRunning = false;
          return;
        }
        if (foregroundImportCount > 0) {
          window.setTimeout(runNext, 32);
          return;
        }
        const tabId = BACKGROUND_IMPORT_QUEUE.shift();
        BACKGROUND_IMPORT_QUEUED.delete(tabId);
        void ensureComponentImports(tabId).finally(runNext);
      });
    };
    runNext();
  }

  function scheduleComponentWarmup(tabIds) {
    for (const tabId of tabIds) {
      const needsImport = componentImportItems(tabId).some(item => {
        const definition = TABS.find(tab => tab.id === item.id);
        return !definition || !customElements.get(definition.tag);
      });
      if (
        !BACKGROUND_IMPORT_QUEUED.has(tabId)
        && needsImport
      ) {
        BACKGROUND_IMPORT_QUEUE.push(tabId);
        BACKGROUND_IMPORT_QUEUED.add(tabId);
      }
    }
    runBackgroundImportQueue();
  }

  async function loadForegroundComponentImports(tabId, retry = false) {
    // History is opened on demand and must not hold up the config tab queue.
    if (tabId === "history") return ensureComponentImports(tabId, retry);
    removeBackgroundImport(tabId);
    foregroundImportCount += 1;
    try {
      return await ensureComponentImports(tabId, retry);
    } finally {
      foregroundImportCount = Math.max(0, foregroundImportCount - 1);
      runBackgroundImportQueue();
    }
  }

  // ── Tab definitions ──────────────────────────────────────────────
  const TABS = [
    { id: "overview",       labelKey: "tabs.overview",       icon: "mdi:home",               tag: "ha-alarm-overview" },
    { id: "users",          labelKey: "tabs.users",          icon: "mdi:account-multiple",   tag: "ha-alarm-users" },
    { id: "credential_manager", labelKey: "users.credentialsManager.title", icon: "mdi:key-chain", tag: "ha-alarm-users" },
    { id: "modes",          labelKey: "tabs.modes",          icon: "mdi:shield-lock",        tag: "ha-alarm-modes" },
    { id: "zones",          labelKey: "tabs.zones",          icon: "mdi:map-marker-multiple", tag: "ha-alarm-zones" },
    { id: "sensors",        labelKey: "tabs.sensors",        icon: "mdi:motion-sensor",      tag: "ha-alarm-sensors" },
    { id: "sensor_alerts",  labelKey: "tabs.sensorAlerts",   icon: "mdi:alert-circle",       tag: "ha-alarm-sensor-alerts" },
    { id: "sos",            labelKey: "tabs.sos",            icon: "mdi:shield-alert",       tag: "ha-alarm-sos" },
    { id: "notifications",  labelKey: "tabs.notifications",  icon: "mdi:bell",               tag: "ha-alarm-notifications" },
    { id: "devices",        labelKey: "tabs.devices",        icon: "mdi:devices",            tag: "ha-alarm-devices" },
    { id: "recipes",        labelKey: "tabs.recipes",        icon: "mdi:auto-fix",           tag: "ha-alarm-recipes" },
    { id: "mqtt_manager",   labelKey: "tabs.mqttManager",    icon: "mdi:message-processing-outline", tag: "ha-alarm-mqtt-manager" },
    { id: "rf_bridge",      labelKey: "tabs.rfBridge",       icon: "mdi:radio-tower",        tag: "ha-alarm-rf-bridge" },
    { id: "esphome_manager", labelKey: "tabs.esphomeManager", icon: "mdi:chip",               tag: "ha-alarm-esphome-manager" },
    { id: "alarm_card",     labelKey: "tabs.alarmCard",      icon: "mdi:credit-card-outline", tag: "ha-alarm-card-settings" },
    { id: "history",        labelKey: "history.title",       icon: "mdi:history",            tag: "home-alarm-history" },
    { id: "system",         labelKey: "tabs.system",         icon: "mdi:cog",                tag: "ha-alarm-system" },
  ];

  const TAB_REGISTRY_CACHE_KEY = "rubise_home_alarm_panel_tab_registry_v1";
  const LAST_TAB_CACHE_KEY = "rubise_home_alarm_panel_last_tab_v1";
  const TAB_PREFERENCES_DEADLINE_MS = 300;
  const ALWAYS_VISIBLE_TAB_IDS = new Set(["overview", "system"]);
  const OPEN_DIALOG_SELECTOR = [
    "[role='dialog']",
    "rubise-dialog[open]",
    "ha-dialog[open]",
    "mwc-dialog[open]",
    "dialog[open]",
    ".dialog.open",
    ".modal.open",
    ".config-lock-backdrop",
    ".location-map-dialog",
  ].join(",");

  function normalizedVisibleTabIds(ui) {
    const hidden = new Set(
      Array.isArray(ui.hidden_tabs)
        ? ui.hidden_tabs.filter(id => TABS.some(tab => tab.id === id) && !ALWAYS_VISIBLE_TAB_IDS.has(id))
        : [],
    );
    if (ui.history_tab_enabled !== true) hidden.add("history");
    return TABS.filter(tab => ALWAYS_VISIBLE_TAB_IDS.has(tab.id) || !hidden.has(tab.id)).map(tab => tab.id);
  }

  function readCachedTabRegistry() {
    try {
      const parsed = JSON.parse(window.localStorage.getItem(TAB_REGISTRY_CACHE_KEY) || "null");
      if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.visible_tabs)) return null;
      const known = new Set(TABS.map(tab => tab.id));
      const visibleTabs = parsed.visible_tabs.filter(id => known.has(id) && id !== "history");
      for (const required of ALWAYS_VISIBLE_TAB_IDS) {
        if (!visibleTabs.includes(required)) visibleTabs.push(required);
      }
      if (!visibleTabs.length) return null;
      return {
        visibleTabs: new Set(visibleTabs),
        revision: Number(parsed.revision || 0),
      };
    } catch (_err) {
      // Storage can be blocked in private/restricted browser contexts.
      return null;
    }
  }

  function writeCachedTabRegistry(visibleTabs, revision = 0) {
    try {
      window.localStorage.setItem(TAB_REGISTRY_CACHE_KEY, JSON.stringify({
        version: 1,
        visible_tabs: TABS.map(tab => tab.id).filter(id => visibleTabs.has(id)),
        revision: Number(revision || 0),
        updated_at: new Date().toISOString(),
      }));
    } catch (_err) {
      // Navigation remains functional without persistent browser storage.
    }
  }

  function readLastTabId() {
    try {
      const tabId = window.localStorage.getItem(LAST_TAB_CACHE_KEY);
      return TABS.some(tab => tab.id === tabId) ? tabId : null;
    } catch (_err) {
      return null;
    }
  }

  function writeLastTabId(tabId) {
    try {
      if (TABS.some(tab => tab.id === tabId)) {
        window.localStorage.setItem(LAST_TAB_CACHE_KEY, tabId);
      }
    } catch (_err) {
      // Predictive warmup is optional when browser storage is unavailable.
    }
  }

  // ── Root panel component ─────────────────────────────────────────
  class HomeAlarmPanel extends LitElement {
    static properties = {
      hass:          { attribute: false },
      narrow:        { type: Boolean },
      _config:       { state: true },
      _bootstrapConfig: { state: true },
      _tab:          { state: true },
      _loading:      { state: true },
      _error:        { state: true },
      _reloadBanner: { state: true },
      _setupWizardOpen: { state: true },
      _configLockDialog: { state: true },
      _configLockSecret: { state: true },
      _configLockDialogError: { state: true },
      _saveStatus: { state: true },
      _syncStatus: { state: true },
      _transitionRecovery: { state: true },
      _adminPinPrompt: { state: true },
      _pendingTab: { state: true },
      _navigationFallbackVisible: { state: true },
      _navigationVisibleTabIds: { state: true },
      _overviewStatusSnapshot: { state: true },
    };

    static styles = rubiseStyles(css`
      :host {
        display: block;
        height: 100%;
        background: var(--rubise-page-bg);
        color: var(--rubise-text);
        overflow-x: hidden;
      }
      .panel-header {
        display: flex;
        align-items: center;
        gap: var(--rubise-space-3);
        padding: var(--rubise-space-5) var(--rubise-space-5) 0;
        min-width: 0;
      }
      .panel-brand {
        width: 40px;
        height: 40px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--rubise-text);
        flex: 0 0 auto;
      }
      .panel-brand svg { width: 40px; height: 40px; display: block; }
      .panel-title {
        font: var(--rubise-font-page-title);
        font-size: 21px;
        color: var(--rubise-text);
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .panel-lockup {
        display: flex;
        align-items: center;
        gap: var(--rubise-space-3);
        min-width: 0;
      }
      /* The drawn RUBISE lettering, kept at or above its 96 px minimum width. */
      .panel-wordmark {
        display: block;
        flex: 0 0 auto;
        width: 106px;
        color: var(--rubise-text);
      }
      .panel-wordmark svg { display: block; width: 100%; height: auto; }
      .panel-lockup-divider {
        flex: 0 0 auto;
        width: 1px;
        height: 22px;
        background: var(--rubise-border-strong);
      }
      .panel-descriptor {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .panel-sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        overflow: hidden;
        clip: rect(0 0 0 0);
        white-space: nowrap;
        border: 0;
      }
      .tab-bar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        overflow-x: visible;
        border-bottom: 1px solid var(--rubise-border);
        margin-top: var(--rubise-space-3);
        padding: 0 var(--rubise-space-3) var(--rubise-space-2);
        gap: var(--rubise-space-1);
        scrollbar-width: none;
      }
      .tab-bar::-webkit-scrollbar { display: none; }
      .tab-btn {
        display: flex;
        align-items: center;
        gap: 7px;
        padding: 8px 12px;
        min-width: 0;
        max-width: 300px;
        flex: 0 1 auto;
        border: 1px solid transparent;
        border-radius: var(--rubise-radius-sm);
        background: none;
        cursor: pointer;
        font: inherit;
        font-size: 13px;
        font-weight: 500;
        color: var(--rubise-text-2);
        white-space: nowrap;
        transition: color var(--rubise-transition), background var(--rubise-transition), border-color var(--rubise-transition);
      }
      .tab-btn:hover {
        color: var(--rubise-text);
        background: var(--rubise-neutral-tint);
      }
      .tab-btn:focus-visible {
        outline: none;
        box-shadow: var(--rubise-focus-ring);
      }
      .tab-btn.active {
        color: var(--rubise-accent-text);
        background: var(--rubise-accent-tint);
        border-color: color-mix(in srgb, var(--rubise-accent) 28%, transparent);
        font-weight: 600;
      }
      .tab-btn[aria-busy="true"] { opacity: 0.7; }
      .tab-btn ha-icon {
        --mdc-icon-size: 17px;
        flex: 0 0 auto;
      }
      .tab-label {
        display: block;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .tab-content {
        padding: var(--rubise-space-5);
        max-width: 960px;
        box-sizing: border-box;
      }
      .tab-content--wide {
        max-width: 1600px;
      }
      .save-status {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--rubise-space-3);
        margin: var(--rubise-space-3) var(--rubise-space-5) 0;
        padding: var(--rubise-space-2) var(--rubise-space-3);
        border: 1px solid var(--rubise-border);
        border-radius: var(--rubise-radius-md);
        background: var(--rubise-surface);
        color: var(--rubise-text-2);
        font: var(--rubise-font-meta);
        font-size: 13px;
        max-width: calc(960px - 2 * var(--rubise-space-5));
        box-sizing: border-box;
      }
      .save-status--failed,
      .save-status--unlock {
        border-color: color-mix(in srgb, var(--rubise-danger) 45%, var(--rubise-border));
        background: var(--rubise-danger-tint);
        color: var(--rubise-text);
      }
      .save-status--dirty,
      .save-status--paused {
        border-color: color-mix(in srgb, var(--rubise-warning) 45%, var(--rubise-border));
        background: var(--rubise-warning-tint);
        color: var(--rubise-text);
      }
      .save-status__main {
        display: flex;
        align-items: center;
        gap: var(--rubise-space-2);
        min-width: 0;
        flex: 1 1 auto;
      }
      .save-status__main ha-icon {
        --mdc-icon-size: 18px;
        flex: 0 0 auto;
      }
      .save-status__text {
        min-width: 0;
        overflow-wrap: anywhere;
      }
      .save-status__actions {
        display: flex;
        align-items: center;
        gap: var(--rubise-space-2);
        flex-wrap: wrap;
        justify-content: flex-end;
      }
      .save-status__grant {
        display: inline-flex;
        align-items: center;
        gap: var(--rubise-space-2);
        min-width: 0;
        flex-wrap: wrap;
      }
      .save-status__history {
        position: relative;
      }
      .save-status__history summary {
        cursor: pointer;
        list-style: none;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 4px 8px;
        border-radius: var(--rubise-radius-xs);
        color: var(--rubise-text-2);
        font-size: 12px;
        font-weight: 600;
        white-space: nowrap;
      }
      .save-status__history summary::-webkit-details-marker { display: none; }
      .save-status__history summary:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
      .save-status__history-list {
        position: absolute;
        top: calc(100% + 6px);
        right: 0;
        z-index: 10;
        max-height: 240px;
        overflow: auto;
        width: min(600px, 80vw);
        padding: var(--rubise-space-2);
        display: grid;
        gap: 4px;
        border-radius: var(--rubise-radius-md);
        background: var(--rubise-surface);
        border: 1px solid var(--rubise-border);
        box-shadow: var(--rubise-shadow-md);
        color: var(--rubise-text-2);
      }
      .save-status__history-list .save-status__text {
        display: flex;
        justify-content: space-between;
        gap: var(--rubise-space-3);
        padding: 4px 6px;
        border-radius: var(--rubise-radius-xs);
      }
      .save-status__history-list .save-status__text:nth-child(odd) { background: var(--rubise-surface-inset); }
      .loading-wrap {
        display: flex;
        justify-content: center;
        padding: 48px;
      }
      ha-alert {
        margin: var(--rubise-space-3) var(--rubise-space-5) 0;
        display: block;
        max-width: calc(960px - 2 * var(--rubise-space-5));
      }
      .auto-zone-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--rubise-space-1) var(--rubise-space-3); }
      .auto-zone-row select {
        font: inherit; color: var(--primary-text-color); background: var(--card-background-color);
        border: 1px solid var(--divider-color); border-radius: 8px; padding: 6px 8px; max-width: 100%;
      }
      .alert-actions { display: flex; align-items: center; gap: var(--rubise-space-2); white-space: nowrap; }
      .recovery-card__body { padding: var(--rubise-space-4); display: grid; gap: var(--rubise-space-3); }
      .recovery-card__body ha-alert { margin: 0; max-width: none; }
      .recovery-card__message { margin-top: 6px; }
      .config-lock-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        background: color-mix(in srgb, #000 48%, transparent);
      }
      .config-lock-dialog {
        width: min(440px, 100%);
        border-radius: var(--rubise-radius-lg);
        background: var(--rubise-surface);
        color: var(--rubise-text);
        box-shadow: var(--rubise-shadow-md);
        border: 1px solid var(--rubise-border);
        overflow: hidden;
      }
      .config-lock-dialog__header {
        display: flex;
        gap: var(--rubise-space-3);
        align-items: center;
        padding: var(--rubise-space-5) var(--rubise-space-5) var(--rubise-space-2);
      }
      .config-lock-dialog__header ha-icon {
        color: var(--rubise-warning-text);
        background: var(--rubise-warning-tint);
        border-radius: var(--rubise-radius-sm);
        padding: 7px;
        --mdc-icon-size: 22px;
      }
      .config-lock-dialog__title {
        font: var(--rubise-font-card-title);
        font-size: 17px;
      }
      .config-lock-dialog__body {
        padding: 0 var(--rubise-space-5) var(--rubise-space-5);
      }
      .config-lock-dialog__description {
        color: var(--rubise-text-2);
        font: var(--rubise-font-body);
        font-size: 13.5px;
        margin-bottom: var(--rubise-space-4);
      }
      .config-lock-dialog__input {
        box-sizing: border-box;
        width: 100%;
        min-height: 42px;
        border: 1px solid var(--rubise-border);
        border-radius: var(--rubise-radius-xs);
        padding: 10px 12px;
        color: var(--rubise-text);
        background: var(--rubise-surface-2);
        font: inherit;
      }
      .config-lock-dialog__input:focus {
        outline: none;
        border-color: var(--rubise-accent);
        box-shadow: 0 0 0 1px var(--rubise-accent);
      }
      .config-lock-dialog__error {
        margin-top: var(--rubise-space-2);
        color: var(--rubise-danger-text);
        font-size: 13px;
        line-height: 1.35;
      }
      .config-lock-dialog__actions {
        display: flex;
        gap: var(--rubise-space-2);
        justify-content: flex-end;
        flex-wrap: wrap;
        padding: var(--rubise-space-3) var(--rubise-space-5);
        border-top: 1px solid var(--rubise-border);
        background: var(--rubise-surface-inset);
      }
      @media (max-width: 900px) {
        .tab-btn {
          padding: 8px 10px;
        }
      }
      @media (max-width: 640px) {
        .panel-header {
          padding: var(--rubise-space-4) var(--rubise-space-4) 0;
        }
        .panel-title {
          font-size: 19px;
        }
        .panel-wordmark { width: 96px; }
        .tab-bar {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(70px, 1fr));
          align-items: stretch;
          padding: 0 var(--rubise-space-2) var(--rubise-space-2);
          gap: 2px;
        }
        .tab-btn {
          flex-direction: column;
          gap: 3px;
          max-width: none;
          min-height: 44px;
          padding: 6px 2px;
        }
        .tab-label {
          max-width: 100%;
          font-size: 11px;
          line-height: 1.15;
          text-align: center;
          white-space: normal;
          hyphens: auto;
          overflow-wrap: anywhere;
        }
        .tab-content {
          padding: var(--rubise-space-3);
        }
        .save-status,
        ha-alert {
          margin-left: var(--rubise-space-3);
          margin-right: var(--rubise-space-3);
        }
        .save-status {
          align-items: flex-start;
          flex-direction: column;
        }
        .save-status__actions {
          justify-content: flex-start;
        }
      }

    `);

    constructor() {
      super();
      this._hassReady = false;
      this._panelLifecycleGeneration = 0;
      this._initialHassUpdatePending = false;
      this._bootstrapConfig = null;
      this._overviewStatusPromise = null;
      this._overviewStatusSnapshot = null;
      this._activeTabRenderError = null;
      this._panelFatalError = null;
      this._setupWizardOpen = false;
      this._hassWasUnavailable = false;
      this._saveStatus = { state: "saved", dirtyCount: 0, pendingSections: [] };
      this._syncStatus = { state: "stale", reason: "startup", revision: 0 };
      this._transitionRecovery = null;
      this._pendingTab = null;
      this._transitionRecoveryUnsub = null;
      this._transitionRecoverySubscriptionGeneration = 0;
      this._loadingTabIds = new Set();
      // Recipe mutations remain responsive in the UI but execute in one
      // revision-ordered lane. Home Alarm configuration has one canonical
      // revision, so concurrent record requests would otherwise race even
      // when they affect different recipes.
      this._recipeMutationTail = Promise.resolve();
      // Completed edits and explicit mutations share the same canonical
      // revision. Serialize both so a fast command cannot race a configuration
      // commit that is already in flight with the same base revision.
      this._configWriteTail = Promise.resolve();
      this._configWritesInFlight = 0;
      this._directWriteError = "";
      this._panelCommandTail = Promise.resolve();
      this._configEditPanelId = Array.from(crypto.getRandomValues(new Uint8Array(16)),
        byte => byte.toString(16).padStart(2, "0")).join("");
      this._editingGrant = null;
      this._editingGrantPromise = null;
      const cachedTabRegistry = readCachedTabRegistry();
      this._navigationVisibleTabIds = cachedTabRegistry?.visibleTabs || null;
      this._navigationFallbackVisible = false;
      this._navigationAuthoritativeRevision = -1;
      this._navigationPreferencesPromise = null;
      this._lastTabId = readLastTabId();
      this._saveCoordinator = new ConfigMutationCoordinator({
        getConfig: () => this._config || {},
        applyLocalPatch: (section, data, options) => this._applyLocalConfigPatch(section, data, options),
        saveSection: (payload) => this._saveConfigSection(payload),
        refreshConfig: (options = {}) => this._reloadConfigSafely(options),
        isRejected: isDefinitiveRejection,
        onStatusChange: (status) => {
          if (status.lastSavedAt && status.lastSavedAt !== this._saveStatus?.lastSavedAt) {
            this._directWriteError = "";
          }
          this._saveStatus = status;
          // A newer external revision may arrive while a local save is in
          // flight. markCommitted runs before the save coordinator removes
          // its dirty keys, so reconcile once the final key is actually gone.
          if (!status.dirtyCount) {
            queueMicrotask(() => this._stateCoordinator?.resolveConflict?.());
          }
          this.requestUpdate();
        },
      });
      this._stateCoordinator = new PanelStateCoordinator({
        fetchConfig: () => this.hass.callApi("GET", "home_alarm/config"),
        fetchStatus: () => this.hass.callApi("GET", "home_alarm/sync/status"),
        applySnapshot: (snapshot) => this._applyConfigSnapshot(snapshot),
        // Direct component writes never enter the queue; a live snapshot
        // must still wait until their commit response is adopted.
        getDirtySections: () => {
          const sections = this._saveStatus?.pendingSections || [];
          return this._configWritesInFlight > 0 ? [...sections, "config_write"] : sections;
        },
        onStatusChange: (status) => {
          this._syncStatus = status;
          this.requestUpdate();
        },
      });
      this._handleDocumentVisibility = () => {
        this._stateCoordinator.visibilityChanged(document.hidden, {
          runtimeRefresh: () => this._refreshActiveRuntimeView("visibility"),
        });
      };
      this._handleWindowOnline = () => {
        void this._stateCoordinator.subscribe(this.hass?.connection);
        this._stateCoordinator.setOnline(true, {
          runtimeRefresh: () => this._refreshActiveRuntimeView("online"),
        });
      };
      this._handleWindowOffline = () => {
        this._hassWasUnavailable = true;
        this._stateCoordinator.setOnline(false);
        this.requestUpdate();
      };
      this._handleBeforeUnload = (event) => {
        // Unresolved operations stay in memory and require an explicit retry.
        // Warn before navigation; never submit a configuration write here.
        // Dialogs close before their write is acknowledged, so an accepted but
        // unconfirmed write must also block a silent unload.
        if (!this._hasWorkAtRisk()) return;
        event.preventDefault();
        event.returnValue = "";
      };
      this._dialogDraftTouched = false;
      this._handleDraftInput = (event) => {
        const path = event.composedPath?.() || [];
        if (path.some(node => typeof node?.matches === "function" && node.matches(OPEN_DIALOG_SELECTOR))) {
          this._dialogDraftTouched = true;
        }
      };
      // Home Assistant swaps panels without unloading the page, so
      // beforeunload never fires. Capture-phase link clicks and sidebar
      // panel switches (data-panel) can still be cancelled.
      this._handleLeaveClick = (event) => {
        if (event.defaultPrevented || event.button !== 0
          || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        const path = event.composedPath?.() || [];
        const anchor = path.find(node => node?.tagName === "A" && node.hasAttribute?.("href"));
        if (anchor) {
          if ((anchor.target && anchor.target !== "_self") || anchor.hasAttribute("download")) return;
          let url;
          try {
            url = new URL(anchor.href, window.location.href);
          } catch (_) {
            return;
          }
          if (url.origin !== window.location.origin || this._isOwnPanelPath(url.pathname)) return;
        } else {
          // Only HA sidebar panel switches. Do not match profile/overflow
          // menus that also use ha-md-list-item / paper-icon-item.
          const navItem = path.find(node =>
            typeof node?.getAttribute === "function" && node.hasAttribute("data-panel")
          );
          if (!navItem) return;
          const targetPanel = String(navItem.getAttribute("data-panel") || "").trim();
          const own = String(this.panel?.url_path || this._panelBasePath || "").trim();
          if (!targetPanel || (own && targetPanel === own)) return;
        }
        if (!this._hasWorkAtRisk()) return;
        if (window.confirm(this._t()("settingsSave.leaveConfirm"))) return;
        event.preventDefault();
        event.stopImmediatePropagation();
      };
    }

    _isOwnPanelPath(pathname) {
      const base = `/${this.panel?.url_path || this._panelBasePath || ""}`;
      return base !== "/" && (pathname === base || pathname.startsWith(`${base}/`));
    }

    _hasUnsavedDialogDraft() {
      if (!this._dialogDraftTouched) return false;
      if (this._hasOpenDialogInTree(this.renderRoot)) return true;
      this._dialogDraftTouched = false;
      return false;
    }

    _collectDraftHosts(root = this.renderRoot, depth = 0, out = []) {
      if (!root || depth > 6) return out;
      try {
        const nodes = root.querySelectorAll?.("*") || [];
        for (const node of nodes) {
          if (typeof node?.hasUnsavedDraft === "function") out.push(node);
          if (node?.shadowRoot) this._collectDraftHosts(node.shadowRoot, depth + 1, out);
        }
      } catch (_) {
        return out;
      }
      return out;
    }

    _hasUnsavedPageDraft() {
      return this._collectDraftHosts().some((host) => {
        try {
          return host.hasUnsavedDraft() === true;
        } catch (_) {
          return false;
        }
      });
    }

    _discardPageDrafts() {
      for (const host of this._collectDraftHosts()) {
        try {
          host.discardUnsavedDraft?.();
        } catch (_) {
          /* ignore host discard failures */
        }
      }
    }

    _hasWorkAtRisk() {
      return (
        this._hasUnconfirmedConfigWork()
        || this._hasUnsavedDialogDraft()
        || this._hasUnsavedPageDraft()
      );
    }

    connectedCallback() {
      super.connectedCallback();
      if (!this._checkboxLabelClick) {
        // A click on a checkbox row's text should toggle it like clicking the box; the
        // native label activation does not reach ha-checkbox reliably.
        this._checkboxLabelClick = (event) => {
          const path = event.composedPath();
          const label = path.find(node => node?.tagName === "LABEL" && node.querySelector?.(":scope > ha-checkbox"));
          if (!label) return;
          const box = label.querySelector(":scope > ha-checkbox");
          if (path.includes(box)) return;
          if (path.some(node => node !== label && node?.matches?.("a,button,input,select,textarea,ha-switch,ha-checkbox"))) return;
          if (box.disabled) return;
          event.preventDefault();
          box.click();
        };
      }
      this.addEventListener("click", this._checkboxLabelClick);
      if (!this._nameUnlabelledControl) {
        // Many rows pair a bare ha-switch/ha-checkbox with a text sibling. Give the control
        // an accessible name from that row the first time it receives focus.
        this._nameUnlabelledControl = (event) => {
          const path = event.composedPath();
          const host = path.find(node => node?.matches?.("ha-switch, ha-checkbox, input[role=switch], input[type=checkbox]"));
          if (!host || host.getAttribute("aria-label") || host.getAttribute("aria-labelledby")) return;
          let node = host;
          let text = "";
          for (let depth = 0; node && depth < 6 && !text; depth += 1) {
            node = node.parentElement || node.getRootNode?.().host || null;
            if (!node) break;
            const labelled = node.querySelector?.(".field-label, .label, .toggle-label, .title, strong");
            const raw = (labelled || (node.tagName === "LABEL" ? node : null))?.textContent || "";
            text = raw.replace(/\s+/g, " ").trim();
          }
          if (!text) return;
          host.setAttribute("aria-label", text.slice(0, 120));
          const inner = path[0];
          if (inner !== host && inner?.setAttribute && !inner.getAttribute("aria-label")) inner.setAttribute("aria-label", text.slice(0, 120));
        };
      }
      this.addEventListener("focusin", this._nameUnlabelledControl);
      const lifecycleGeneration = ++this._panelLifecycleGeneration;
      this._saveCoordinator?.connect?.();
      this._transitionRecoverySubscriptionGeneration += 1;
      this._tab = "overview";
      void this._loadTabComponents("overview");
      if (!this._navigationVisibleTabIds) {
        this._navigationPreferencesTimer = window.setTimeout(() => {
          this._navigationPreferencesTimer = null;
          if (!this._navigationVisibleTabIds) {
            this._navigationFallbackVisible = true;
            this.requestUpdate();
          }
        }, TAB_PREFERENCES_DEADLINE_MS);
      }

      // Global error boundary for unexpected JS crashes in child components
      this._globalErrorHandler = (e) => {
        if (!isOwnedPanelRuntimeError(e, this)) return;
        const message = this._t()("errors.unexpected");
        this._activeTabRenderError = {
          tab: this._tab,
          message,
        };
        console.error("[HomeAlarm] Panel render/runtime error:", e?.error || e);
        this.requestUpdate();
      };
      window.addEventListener("error", this._globalErrorHandler);
      document.addEventListener("visibilitychange", this._handleDocumentVisibility);
      window.addEventListener("online", this._handleWindowOnline);
      window.addEventListener("offline", this._handleWindowOffline);
      window.addEventListener("beforeunload", this._handleBeforeUnload);
      window.addEventListener("click", this._handleLeaveClick, true);
      for (const type of ["input", "change", "value-changed", "selected-changed"]) {
        this.addEventListener(type, this._handleDraftInput, true);
      }
      this._panelBasePath = window.location.pathname.split("/")[1] || "";

      // A panel element can be detached while its initial request is pending
      // and later reattached without receiving a new hass assignment. Resume
      // that interrupted bootstrap explicitly on the new lifecycle.
      if (this.hass && this._hassReady) {
        queueMicrotask(() => {
          if (!this.isConnected || lifecycleGeneration !== this._panelLifecycleGeneration) return;
          if (typeof navigator === "undefined" || navigator.onLine !== false) {
            void this._stateCoordinator.subscribe(this.hass?.connection);
            this._stateCoordinator.setOnline(true, {
              runtimeRefresh: () => this._refreshActiveRuntimeView("panel_reconnect"),
            });
          } else {
            this._stateCoordinator.setOnline(false);
          }
          if (!this._config && !this._configLoadPromise) void this._loadConfig().catch(() => {});
        });
      }

      // _loadConfig() is NOT called here — this.hass is not yet set by HA
      // at connectedCallback time.  See updated() below.
    }

    disconnectedCallback() {
      this.removeEventListener("click", this._checkboxLabelClick);
      this.removeEventListener("focusin", this._nameUnlabelledControl);
      this._editingGrant = null;
      clearTimeout(this._editingGrantTimer);
      this._panelLifecycleGeneration += 1;
      // Edits the user already saved keep draining after Home Assistant
      // detaches the panel; only an idle queue disconnects immediately.
      // Failed or conflicted items need this UI and stay parked until reattach.
      // Specialized / section writes share _configWriteTail and must finish
      // adopting their response before disconnect clears coordinators.
      const coordinator = this._saveCoordinator;
      const drain = Promise.resolve(this._configWriteTail)
        .catch(() => null)
        .then(() => (coordinator?.hasPendingWork ? coordinator.flush() : null))
        .finally(() => { if (!this.isConnected) coordinator?.disconnect?.(); });
      window.removeEventListener("click", this._handleLeaveClick, true);
      for (const type of ["input", "change", "value-changed", "selected-changed"]) {
        this.removeEventListener(type, this._handleDraftInput, true);
      }
      window.removeEventListener("error", this._globalErrorHandler);
      document.removeEventListener("visibilitychange", this._handleDocumentVisibility);
      window.removeEventListener("online", this._handleWindowOnline);
      window.removeEventListener("offline", this._handleWindowOffline);
      window.removeEventListener("beforeunload", this._handleBeforeUnload);
      clearTimeout(this._navigationPreferencesTimer);
      this._navigationPreferencesTimer = null;
      void drain;
      this._stateCoordinator?.disconnect?.();
      this._transitionRecoverySubscriptionGeneration += 1;
      if (this._transitionRecoveryUnsub) {
        try {
          this._transitionRecoveryUnsub();
        } catch (error) {
          console.debug("[HomeAlarm] Transition recovery unsubscribe failed during teardown", error);
        }
        this._transitionRecoveryUnsub = null;
      }
      this._cancelConfigLockDialog?.();
      super.disconnectedCallback();
    }


    _initializeHass() {
      if (!this.hass || this._hassReady) return;
      this._hassReady = true;
      this._initialHassUpdatePending = true;
      // HA's own language is a strong predictor of the stored panel language.
      void loadCatalog(normalizePanelLanguage(this.hass.language)).catch(() => {});
      void this._loadNavigationPreferences();
      this._overviewStatusPromise = this.hass
        .callApi("GET", "home_alarm/card/status")
        .then(status => this._adoptOverviewStatus(status))
        .catch(() => null);
      this._applyOverviewBootstrap({
        state: this.hass.states?.[findAlarmEntityId(this.hass)]?.state || "unknown",
        language: this.hass.language || "en",
        clock_format: "auto",
      });
      this._schedulePostPaintWarmup();
      void this._loadConfig().catch(() => {});
    }

    updated(changedProperties) {
      if (changedProperties.has("hass")) {
        if (!this.hass) {
          this._hassWasUnavailable = true;
        } else if (this._initialHassUpdatePending) {
          this._initialHassUpdatePending = false;
        } else if (this.hass.connected === false) {
          // Home Assistant keeps the object while its websocket is down, and
          // changes made meanwhile raise no event this panel will ever see.
          this._hassWasUnavailable = true;
        } else if (this._hassWasUnavailable) {
          this._hassWasUnavailable = false;
          void this._stateCoordinator.subscribe(this.hass?.connection);
          this._stateCoordinator.setOnline(true, {
            runtimeRefresh: () => this._refreshActiveRuntimeView("hass_reconnect"),
          });
        } else if (this._hassReady) {
          this._stateCoordinator.noteRuntimeUpdate(
            () => this._refreshActiveRuntimeView("hass_update")
          );
        }
      }
      if (changedProperties.has("_config") || changedProperties.has("_tab")) {
        this._ensureVisibleTab();
      }
    }

    willUpdate(_changedProperties) {
      // Lit invokes willUpdate before updated. Perform the one-time bootstrap
      // here so the first render already has the lightweight Overview model.
      this._initializeHass();
    }

    _language() {
      return normalizePanelLanguage(
        this._config?.ui?.language
        ?? this._bootstrapConfig?.ui?.language
        ?? this.hass?.language
        ?? "en"
      );
    }

    _t() {
      return createTranslator(this._language());
    }

    _clockFormat() {
      return normalizeClockFormat(this._config?.ui?.clock_format ?? "auto");
    }


    _hiddenTabs() {
      const hiddenTabs = this._config?.ui?.hidden_tabs;
      return new Set(Array.isArray(hiddenTabs) ? hiddenTabs : []);
    }

    _visibleTabs() {
      if (this._navigationVisibleTabIds) {
        return TABS.filter(tab => this._navigationVisibleTabIds.has(tab.id));
      }
      if (this._navigationFallbackVisible) return TABS.filter(tab => tab.id !== "history");
      return TABS.filter(tab => tab.id === "overview");
    }

    _firstVisibleTab() {
      const visibleTabs = this._visibleTabs();
      return visibleTabs.find(tab => tab.id === "overview")?.id
        || visibleTabs[0]?.id
        || "system";
    }

    _isVisibleTab(tabId) {
      return this._visibleTabs().some(tab => tab.id === tabId);
    }

    _normalizeTabId(tabId) {
      if (TABS.some(tab => tab.id === tabId) && this._isVisibleTab(tabId)) {
        return tabId;
      }
      return this._firstVisibleTab();
    }

    _ensureVisibleTab() {
      const nextTab = this._normalizeTabId(this._tab);
      if (nextTab !== this._tab) {
        this._tab = nextTab;
      }
    }

    _applyNavigationPreferences(payload) {
      const ui = payload?.ui && typeof payload.ui === "object" ? payload.ui : {};
      const revision = Number(payload?._sync?.revision ?? payload?.revision ?? 0);
      if (this._navigationAuthoritativeRevision >= 0 && revision < this._navigationAuthoritativeRevision) {
        return;
      }
      this._navigationAuthoritativeRevision = revision;
      this._navigationVisibleTabIds = new Set(normalizedVisibleTabIds(ui));
      this._navigationFallbackVisible = false;
      clearTimeout(this._navigationPreferencesTimer);
      this._navigationPreferencesTimer = null;
      writeCachedTabRegistry(this._navigationVisibleTabIds, revision);
      this._ensureVisibleTab();
      this.requestUpdate();
    }

    async _loadNavigationPreferences() {
      if (!this.hass) return null;
      if (this._navigationPreferencesPromise) return this._navigationPreferencesPromise;
      const task = this.hass.callApi("GET", "home_alarm/panel/preferences")
        .then(payload => {
          this._applyNavigationPreferences(payload);
          return payload;
        })
        .catch(() => {
          if (!this._navigationVisibleTabIds) {
            this._navigationFallbackVisible = true;
            clearTimeout(this._navigationPreferencesTimer);
            this._navigationPreferencesTimer = null;
            this.requestUpdate();
          }
          return null;
        });
      this._navigationPreferencesPromise = task;
      try {
        return await task;
      } finally {
        if (this._navigationPreferencesPromise === task) this._navigationPreferencesPromise = null;
      }
    }

    _protectedHass() {
      if (!this.hass) return this.hass;
      if (this._protectedHassBase === this.hass && this._protectedHassInstance) {
        return this._protectedHassInstance;
      }
      const wrapped = Object.create(this.hass);
      wrapped.callApi = (method, path, body) => this._callComponentApi(method, path, body);
      this._protectedHassBase = this.hass;
      this._protectedHassInstance = wrapped;
      return wrapped;
    }

    _callComponentApi(method, path, body) {
      const kind = panelWriteKind(method, path, body);
      if (kind === "read") {
        return this._callApiWithConfigLock(method, path, body);
      }
      if (kind === "command") {
        const run = this._panelCommandTail
          .catch(() => null)
          .then(() => this._callApiWithConfigLock(method, path, body));
        this._panelCommandTail = run.catch(() => null);
        return run;
      }

      const immutableBody = immutableApiPayload(body);
      const operationId = immutableBody.operation_id
        || this._stateCoordinator.createOperationId("specialized");
      const requestIntent = {
        ...immutableBody,
        panel_write_contract: 1,
        operation_id: operationId,
      };
      return this._runConfigWrite(async () => {
        // Capture the implicit baseline only when this request reaches the
        // serialized write lane. A preceding operation from this same panel
        // may have advanced the canonical revision while this call waited.
        // Explicit dialog baselines remain immutable and still conflict.
        const requestBody = {
          ...requestIntent,
          base_revision: immutableBody.base_revision
            ?? this._stateCoordinator?.revision
            ?? 0,
        };
        this._isSaving = true;
        this.requestUpdate();
        let response;
        try {
          response = await this._callApiWithConfigLock(method, path, requestBody);
          if (response?.replayed) {
            response = await this._rehydrateSpecializedReplay(path, response);
          }
          this._adoptSaveResponse(response, {
            operationId,
            section: response?.commit?.affected_domains?.[0] || path,
          });
          if ([
            "failed", "partial_failure", "outcome_unknown", "unavailable", "disabled",
          ].includes(response?.runtime_application?.status)) {
            this._saveStatus = {
              ...(this._saveStatus || {}),
              state: "runtimeDegraded",
              lastSavedAt: Date.now(),
            };
          }
          this._directWriteError = "";
          return response;
        } catch (error) {
          const responseWasLost = !Number(error?.status || error?.status_code || 0);
          if (responseWasLost || error?.body?.code === "config_save_response_not_authoritative") {
            const outcome = await this._resolveConfigOperation(operationId);
            if (outcome?.status === "committed") {
              await this._reloadConfigSafely({
                allowDirty: true,
                reason: "specialized_save_response_recovery",
              });
              this._saveCoordinator?.reapplyPending?.();
              this._directWriteError = "";
              return this._rehydrateSpecializedReplay(path, {
                result: "ok",
                replayed: true,
                commit: {
                  operation_id: operationId,
                  committed_revision: outcome.committed_revision,
                  replayed: true,
                },
                ...(outcome.outcome || {}),
              });
            }
          }
          if (error?.body?.code === "stale_config_revision") {
            this._stateCoordinator?.noteStaleWrite?.(error.body, {
              domains: this._syncDomainsForSection(path),
            });
          } else {
            this._directWriteError = formatLocalizedApiError(error, this._t(), "errors.saveFailed");
          }
          throw error;
        } finally {
          this._isSaving = false;
          this.requestUpdate();
        }
      });
    }

    _resolveConfigOperation(operationId) {
      return this.hass.callApi(
        "GET",
        `home_alarm/config/operations/${encodeURIComponent(operationId)}`
      ).catch(() => null);
    }

    async _rehydrateSpecializedReplay(path, replay) {
      const normalizedPath = String(path || "").split("?", 1)[0].replace(/^\/+/, "");
      let readPath = null;
      if (normalizedPath === "home_alarm/esphome_builder/module") {
        readPath = "home_alarm/esphome_builder";
      } else if (normalizedPath === "home_alarm/esphome_manager/device") {
        readPath = "home_alarm/esphome_manager/devices";
      } else if (normalizedPath === "home_alarm/credential_readers") {
        readPath = "home_alarm/credential_readers";
      } else if (normalizedPath.startsWith("home_alarm/device_capabilities/")) {
        readPath = "home_alarm/device_capabilities";
      } else if (normalizedPath.startsWith("home_alarm/rf_bridge/")) {
        readPath = "home_alarm/rf_bridge/sensors";
      }
      if (!readPath) return replay;
      const current = await this.hass.callApi("GET", readPath).catch(() => null);
      return current && typeof current === "object"
        ? { ...current, ...replay }
        : replay;
    }

    _parseApiError(error) {
      let body = error?.body;
      if (typeof body === "string") {
        try { body = JSON.parse(body); } catch (_) { body = { message: body }; }
      }
      if (!body || typeof body !== "object") body = {};
      return {
        status: error?.status_code || error?.status || body.status || 0,
        code: body.code || body.error || error?.error || "",
        message: body.message || body.error || error?.message || "",
        body,
      };
    }

    _isConfigLockError(error) {
      const info = this._parseApiError(error);
      return info.status === 423
        || info.code === "config_locked"
        || info.code === "config_lock_invalid_secret"
        || info.code === "config_lock_locked_out";
    }

    _bodyWithConfigLockAuthorization(body, secret) {
      const authorization = { secret, method: "auto" };
      if (!body || typeof body !== "object" || body instanceof FormData) {
        return { config_lock_authorization: authorization };
      }
      return {
        ...body,
        config_lock_authorization: authorization,
      };
    }

    async _callApiWithConfigLock(method, path, body) {
      const normalizedMethod = String(method || "GET").toUpperCase();
      if (!["POST", "PUT", "PATCH", "DELETE"].includes(normalizedMethod)) {
        return this.hass.callApi(method, path, body);
      }
      if (path === "home_alarm/config/update") body = { ...(body || {}), panel_write_contract: 1 };
      try {
        return await this.hass.callApi(method, path, this._withEditingGrant(body));
      } catch (error) {
        if (!this._isConfigLockError(error)) throw error;
        if (this._parseApiError(error).code === "config_lock_locked_out") throw error;
        let lastError = error;
        for (let attempt = 0; attempt < 3; attempt += 1) {
          try {
            await this._obtainEditingGrant(lastError);
            return await this.hass.callApi(
              method,
              path,
              this._withEditingGrant(body)
            );
          } catch (retryError) {
            if (!this._isConfigLockError(retryError)) throw retryError;
            if (this._parseApiError(retryError).code === "config_lock_locked_out") throw retryError;
            lastError = retryError;
          }
        }
        throw lastError;
      }
    }

    _withEditingGrant(body) {
      if (!this._editingGrant || Date.parse(this._editingGrant.expires_at) <= Date.now()) return body;
      return { ...(body || {}), config_lock_authorization: {
        grant: this._editingGrant.grant, panel_id: this._configEditPanelId,
      } };
    }

    _obtainEditingGrant(error) {
      if (this._editingGrantPromise) return this._editingGrantPromise;
      const generation = this._panelLifecycleGeneration;
      this._editingGrantPromise = (async () => {
        const secret = await this._promptConfigLockAuthorization(error);
        if (!secret) throw new Error("config_unlock_cancelled");
        const result = await this.hass.callApi("POST", "home_alarm/config/editing_grant", {
          action: "unlock", panel_id: this._configEditPanelId,
          config_lock_authorization: { secret, method: "auto" },
        });
        if (!this.isConnected || generation !== this._panelLifecycleGeneration) throw new Error("panel_disconnected");
        this._editingGrant = result;
        clearTimeout(this._editingGrantTimer);
        this._editingGrantTimer = setTimeout(() => {
          this._editingGrant = null;
          this.requestUpdate();
        }, Math.max(0, Date.parse(result.expires_at) - Date.now()));
        this.requestUpdate();
      })().finally(() => { this._editingGrantPromise = null; });
      return this._editingGrantPromise;
    }

    async _lockEditing() {
      this._editingGrant = null;
      clearTimeout(this._editingGrantTimer);
      this.requestUpdate();
      await this.hass.callApi("POST", "home_alarm/config/editing_grant", {
        action: "revoke", panel_id: this._configEditPanelId,
      });
    }

    _promptConfigLockAuthorization(error) {
      const info = this._parseApiError(error);
      return new Promise((resolve) => {
        this._configLockSecret = "";
        this._configLockDialogError = info.code === "config_lock_invalid_secret"
          ? this._t()("configLock.dialog.invalidSecret")
          : info.code === "config_lock_locked_out"
            ? this._t()("configLock.dialog.lockedOut", { seconds: info.body?.retry_after || 60 })
            : "";
        this._configLockDialog = { resolve, info };
        this.requestUpdate();
      });
    }

    _cancelConfigLockDialog() {
      const dialog = this._configLockDialog;
      this._configLockDialog = null;
      this._configLockSecret = "";
      this._configLockDialogError = "";
      dialog?.resolve?.(null);
    }

    _submitConfigLockDialog() {
      const secret = String(this._configLockSecret || "");
      if (!secret) return;
      const dialog = this._configLockDialog;
      this._configLockDialog = null;
      this._configLockSecret = "";
      this._configLockDialogError = "";
      dialog?.resolve?.(secret);
    }

    async _loadConfig() {
      if (this._configLoadPromise) return this._configLoadPromise;
      const lifecycleGeneration = this._panelLifecycleGeneration;
      this._configLoadPromise = this._loadConfigNow(lifecycleGeneration);
      try {
        return await this._configLoadPromise;
      } finally {
        this._configLoadPromise = null;
        if (
          this.isConnected
          && !this._config
          && lifecycleGeneration !== this._panelLifecycleGeneration
        ) {
          queueMicrotask(() => void this._loadConfig().catch(() => {}));
        }
      }
    }

    _applyConfigSnapshot(snapshot) {
      if (!snapshot || typeof snapshot !== "object") return;
      this._applyNavigationPreferences(snapshot);
      const previous = this._config && typeof this._config === "object" ? this._config : null;
      const next = { ...snapshot };
      // Commit-scope snapshots omit heavy derived fields. Keep the last known
      // values so list UIs do not flash empty while a full reconcile is pending.
      if (previous) {
        for (const key of [
          "sensor_stats",
          "setup_wizard_readiness",
          "device_capability_registry",
        ]) {
          if (!Object.prototype.hasOwnProperty.call(next, key) && previous[key] != null) {
            next[key] = previous[key];
          }
        }
        // A reset, clear-history, or delete changed the omitted stats; the
        // preserved copy is only a placeholder until a full snapshot lands.
        if (
          !Object.prototype.hasOwnProperty.call(snapshot, "sensor_stats")
          && snapshot.sensor_stats_revision !== previous.sensor_stats_revision
        ) {
          next.sensor_stats_revision = previous.sensor_stats_revision;
          void this._configWriteTail.then(
            () => this._reloadConfigSafely({
              reason: "sensor_stats_changed",
              allowDirty: true,
            }),
          );
        }
      }
      this._config = next;
      this._bootstrapConfig = null;
      void loadCatalog(normalizePanelLanguage(snapshot?.ui?.language)).then(() => this.requestUpdate());
      this._panelFatalError = null;
      this._ensureVisibleTab();
      this.requestUpdate();
    }

    _applyOverviewBootstrap(status) {
      if (!status || typeof status !== "object" || this._config || !this.isConnected) return;
      this._bootstrapConfig = {
        __overview_bootstrap: true,
        state: status.state,
        ui: {
          language: status.language || this.hass?.language || "en",
          clock_format: status.clock_format || "auto",
          hidden_tabs: [],
        },
        ui_panels: {},
        setup_wizard: { dismissed_at: "overview_bootstrap" },
      };
      this._loading = false;
      this.requestUpdate();
    }

    _adoptOverviewStatus(status) {
      if (!status || typeof status !== "object") return this._overviewStatusSnapshot;
      const current = this._overviewStatusSnapshot;
      const currentHealth = current?.system_health;
      const nextHealth = status.system_health;
      const currentRevision = Number(currentHealth?.revision || 0);
      const nextRevision = Number(nextHealth?.revision || 0);
      const health = nextHealth && nextRevision >= currentRevision ? nextHealth : currentHealth;
      const merged = health ? { ...status, system_health: health } : status;
      this._overviewStatusSnapshot = merged;
      this._applyOverviewBootstrap(merged);
      return merged;
    }

    _handleOverviewStatusUpdate(event) {
      const status = this._adoptOverviewStatus(event?.detail?.status);
      if (status) this._overviewStatusPromise = Promise.resolve(status);
    }

    async _loadConfigNow(lifecycleGeneration = this._panelLifecycleGeneration) {
      this._loading = !this._bootstrapConfig;
      this._error = null;
      const overviewStatus = this._overviewStatusPromise
        || this.hass.callApi("GET", "home_alarm/card/status")
          .then(status => this._adoptOverviewStatus(status))
          .catch(() => null);
      this._overviewStatusPromise = overviewStatus;
      void overviewStatus.then(status => {
        this._adoptOverviewStatus(status);
        if (status) this._schedulePostPaintWarmup();
      });
      try {
        const snapshot = await this.hass.callApi("GET", "home_alarm/config");
        if (!this.isConnected || lifecycleGeneration !== this._panelLifecycleGeneration) {
          return null;
        }
        // An online/subscription race may have already advanced the
        // coordinator while the initial request was in flight. Apply this
        // payload only if its revision is still authoritative.
        if (this._stateCoordinator.adoptSnapshot(snapshot, { reason: "initial_load" })) {
          this._applyConfigSnapshot(snapshot);
        }
        // The snapshot is sufficient to render the panel. Catalog completion,
        // live synchronization, and transition recovery are independent
        // enhancements and must not extend the first-paint critical path.
        this._loading = false;
        this._schedulePostPaintWarmup();
        void Promise.allSettled([
          loadCatalog(normalizePanelLanguage(snapshot?.ui?.language))
            .then(() => this.requestUpdate()),
          this._stateCoordinator.subscribe(this.hass?.connection),
          this._subscribeTransitionRecovery(),
        ]);
        return snapshot;
      } catch (e) {
        if (this.isConnected && lifecycleGeneration === this._panelLifecycleGeneration) {
          this._panelFatalError = {
            reason: "config_load_failed",
            message: formatLocalizedApiError(e, this._t(), "errors.loadConfig"),
          };
        }
        throw e;
      } finally {
        if (lifecycleGeneration === this._panelLifecycleGeneration) {
          this._loading = false;
        }
      }
    }

    _reloadConfigSafely(event = null) {
      const detail = event?.detail && typeof event.detail === "object"
        ? event.detail
        : event && typeof event === "object"
          ? event
          : {};
      const onComplete = typeof detail.onComplete === "function" ? detail.onComplete : null;
      return this._stateCoordinator.reconcile({
        reason: String(detail.reason || "explicit_reload"),
        domains: Array.isArray(detail.domains) ? detail.domains : [],
        force: true,
        allowDirty: detail.allowDirty === true,
      }).then(snapshot => {
        // allowDirty reloads replace _config wholesale; restore optimistic
        // queue drafts that reconcile intentionally left alone.
        if (snapshot && this._saveCoordinator?.hasPendingWork) {
          this._saveCoordinator.reapplyPending();
        }
        onComplete?.(snapshot, null);
        return snapshot;
      }).catch(e => {
        this._error = e?.message || this._t()("errors.loadConfig");
        onComplete?.(null, e);
        return null;
      });
    }
    async _handleResolveSyncConflict(event) {
      const discardLocal = Boolean(event?.detail?.discardLocal);
      if (discardLocal) {
        // Do not erase the only recoverable copy of local intent until the
        // authoritative conflict snapshot has actually arrived and applied.
        const snapshot = await this._stateCoordinator.resolveConflict({ discardLocal: true });
        if (snapshot) await this._saveCoordinator.discard({ refresh: false });
        return;
      }
      const snapshot = await this._stateCoordinator.resolveConflict({ rebaseLocal: true });
      if (snapshot) this._saveCoordinator.rebasePending(snapshot);
    }

    _refreshActiveRuntimeView(reason = "runtime_update") {
      this._ensureVisibleTab();
      this._activeTabRenderError = null;
      // Without a configuration the failed first load is still what the user
      // needs to see; a routine state update must not swap it for a spinner.
      if (this._config) this._panelFatalError = null;
      const tab = TABS.find(item => item.id === this._tab);
      const child = tab && this.renderRoot ? this.renderRoot.querySelector(tab.tag) : null;
      child?.requestUpdate?.();
      this.requestUpdate();
      return reason;
    }

    async _subscribeTransitionRecovery() {
      if (this._transitionRecoveryUnsub || !this.hass?.connection?.subscribeEvents) return;
      const generation = this._transitionRecoverySubscriptionGeneration;
      let unsubscribe;
      try {
        unsubscribe = await this.hass.connection.subscribeEvents((event) => {
          this._transitionRecovery = event?.data || { code: "alarm_state_recovered" };
          this.requestUpdate();
        }, "home_alarm_transition_recovered");
      } catch (_) {
        return;
      }
      if (generation !== this._transitionRecoverySubscriptionGeneration || !this.isConnected) {
        try { unsubscribe?.(); } catch (_) { /* best effort */ }
        return;
      }
      this._transitionRecoveryUnsub = unsubscribe;
      try {
        const status = await this.hass.callApi("GET", "home_alarm/card/status");
        const recovered = status?.transition?.last_recovered_transition;
        if (recovered) this._transitionRecovery = recovered;
      } catch (_) {
        // Recovery events remain live even when this optional initial probe fails.
      }
    }

    _isPlainObject(value) {
      return Boolean(value) && typeof value === "object" && !Array.isArray(value);
    }

    _isImmediateConfigUpdate(section, data, pin = undefined, options = {}) {
      const normalized = String(section || "");
      if (options?.immediate === true) return true;
      if (pin !== undefined) return true;
      if (!this._isPlainObject(data)) return true;
      // Only proven patch contracts may be automatically rebased. Commands
      // retain their explicit payload and are never automatically repeated.
      const patchSections = new Set([
        "activity_coalescing",
        "arming_policy",
        "compatibility",
        "escalation",
        "modes",
        "mqtt",
        "notifications",
        "notification_history_settings",
        "audit_log_settings",
        "recipes_smart_arm_triggers",
        "rf_bridge_settings",
        "sensor_alerts",
        "ui",
        "ui_panels",
        "zones",
      ]);
      return !patchSections.has(normalized);
    }

    _hasOpenDialogInTree(root, depth = 0) {
      if (!root || depth > 4) return false;
      try {
        if (root.querySelector?.(OPEN_DIALOG_SELECTOR)) return true;
        const nodes = root.querySelectorAll?.("*") || [];
        for (const node of nodes) {
          if (node.shadowRoot && this._hasOpenDialogInTree(node.shadowRoot, depth + 1)) {
            return true;
          }
        }
      } catch (_) {
        return false;
      }
      return false;
    }


    _enqueueConfigMutation(section, data, pin = undefined, options = {}) {
      const onSuccess = typeof options?.onSuccess === "function" ? options.onSuccess : null;
      const onError = typeof options?.onError === "function" ? options.onError : null;
      const saveOptions = { ...options };
      saveOptions.domains = this._syncDomainsForSection(section);
      delete saveOptions.onSuccess;
      delete saveOptions.onError;
      delete saveOptions.flushNow;
      saveOptions.onRetrySuccess = onSuccess;
      saveOptions.onRetryError = onError;
      // The backend validates and replaces this complete aggregate. Sending
      // only changed leaves would reset rules, profiles, or enablement flags.
      if (section === "recipes_smart_arm_triggers") {
        saveOptions.atomicSection = true;
      }
      if (isDialogOwnedCallback(onError)) saveOptions.dialogOwned = true;
      const finish = (result) => {
        try {
          completeQueuedMutation(result, {
            onSuccess,
            onError,
            wholesale: Boolean(saveOptions.command || saveOptions.atomicSection || result?.error?.pinRefused),
            withdraw: (operationId) => {
              // Without a caller to show it, the reason would vanish with the
              // withdrawn save.
              if (!onError) this._error = this._saveErrorMessage(result.error);
              // Drop synchronously before reopen so chip Retry cannot race.
              this._saveCoordinator.dropFailed(operationId);
              void this._saveCoordinator.withdrawFailed(operationId);
            },
          });
        } catch (callbackError) {
          console.error("[HomeAlarm] Config update completion callback failed:", callbackError);
        }
        return result;
      };
      const immediate = this._isImmediateConfigUpdate(section, data, pin, options);
      if (immediate) {
        saveOptions.command = true;
      }
      const completion = this._saveCoordinator.enqueue({ section, data, pin, options: saveOptions }).then(finish);
      if (options?.flushNow) {
        void this._saveCoordinator.flush();
      }
      void completion;
      return completion;
    }

    _applyLocalConfigPatch(section, data) {
      if (!this._config) return false;
      if (section === "notifications") {
        this._config = {
          ...this._config,
          notifications: deepMergeObject(this._config.notifications || {}, data || {}),
        };
        this.requestUpdate();
        return true;
      }
      if (section === "escalation") {
        this._config = {
          ...this._config,
          escalation: deepMergeObject(this._config.escalation || {}, data || {}),
        };
        this.requestUpdate();
        return true;
      }
      if (section === "modes") {
        this._config = {
          ...this._config,
          modes: deepMergeObject(this._config.modes || {}, data || {}),
        };
        this.requestUpdate();
        return true;
      }
      if (section === "zones") {
        this._config = {
          ...this._config,
          zones: deepMergeObject(this._config.zones || {}, data || {}),
        };
        this.requestUpdate();
        return true;
      }
      if (section === "sensor_alerts") {
        this._config = {
          ...this._config,
          notifications: {
            ...(this._config.notifications || {}),
            sensor_alerts: deepMergeObject(
              this._config.notifications?.sensor_alerts || {},
              data || {},
            ),
          },
        };
        this.requestUpdate();
        return true;
      }
      if (section === "notification_history_settings" || section === "audit_log_settings") {
        this._config = {
          ...this._config,
          [section]: deepMergeObject(this._config[section] || {}, data || {}),
        };
        this.requestUpdate();
        return true;
      }
      if (section === "recipes_smart_arm_triggers") {
        const replacement = data && typeof data === "object"
          ? JSON.parse(JSON.stringify(data))
          : {};
        this._config = {
          ...this._config,
          sensor_manager: {
            ...(this._config.sensor_manager || {}),
            recipes: {
              ...(this._config.sensor_manager?.recipes || {}),
              // This endpoint validates and replaces the complete aggregate.
              // The optimistic model must use the identical contract so a
              // removed property cannot linger only in the browser.
              smart_arm_triggers: replacement,
            },
          },
        };
        this.requestUpdate();
        return true;
      }
      if (section === "rf_bridge_settings") {
        this._config = {
          ...this._config,
          rf_bridge: deepMergeObject(this._config.rf_bridge || {}, data || {}),
        };
        this.requestUpdate();
        return true;
      }
      const recipeListSections = {
        recipes_alarm_reactions: "alarm_reactions",
        recipes_vacation_schedules: "vacation_schedules",
        recipes_action_schedules: "action_schedules",
        recipes_alarm_schedules: "alarm_schedules",
      };
      if (recipeListSections[section]) {
        this._config = {
          ...this._config,
          sensor_manager: {
            ...(this._config.sensor_manager || {}),
            recipes: {
              ...(this._config.sensor_manager?.recipes || {}),
              [recipeListSections[section]]: Array.isArray(data) ? [...data] : data,
            },
          },
        };
        this.requestUpdate();
        return true;
      }
      const directMergeSections = new Set([
        "activity_coalescing",
        "arming_policy",
        "compatibility",
        "device_capabilities",
        "external_event_sources",
        "mqtt",
        "ui",
        "ui_panels",
      ]);
      if (directMergeSections.has(section)) {
        this._config = {
          ...this._config,
          [section]: deepMergeObject(this._config[section] || {}, data || {}),
        };
        if (section === "ui" && (Array.isArray(data?.hidden_tabs) || data?.history_tab_enabled !== undefined)) {
          this._navigationVisibleTabIds = new Set(normalizedVisibleTabIds(this._config.ui));
          this._navigationFallbackVisible = false;
          writeCachedTabRegistry(
            this._navigationVisibleTabIds,
            this._config?._sync?.revision || this._navigationAuthoritativeRevision,
          );
          this._ensureVisibleTab();
        }
        if (section === "ui" && data?.language) {
          void loadCatalog(normalizePanelLanguage(data.language)).then(() => this.requestUpdate());
        }
        this.requestUpdate();
        return true;
      }
      return false;
    }

    _syncDomainsForSection(section) {
      const value = String(section || "");
      const exact = {
        modes: "modes", arming_policy: "modes", zones: "zones", zones_delete: "zones",
        notifications: "notifications", escalation: "notifications",
        sensor_alerts: "sensor_alerts", mqtt: "mqtt", rf_bridge_settings: "rf_bridge",
        notification_history_settings: "notifications", audit_log_settings: "system",
        esphome_manager: "esphome", esphome_builder: "esphome", ui: "system",
        compatibility: "system", config_lock: "system", security: "system",
      };
      if (exact[value]) return [exact[value]];
      const prefixes = [
        ["users", "users"], ["credential", "users"], ["sensor_manager", "sensors"],
        ["recipes", "recipes"], ["security_sos", "sos"], ["notification", "notifications"],
        ["rf_bridge", "rf_bridge"], ["esphome", "esphome"], ["mqtt", "mqtt"],
        ["action_targets", "devices"], ["external_event_sources", "devices"],
      ];
      return [prefixes.find(([prefix]) => value.startsWith(prefix))?.[1] || "system"];
    }

    _adoptSaveResponse(response, { operationId, section } = {}) {
      const responseRevision = Number(response?.sync?.revision || response?._sync?.revision || 0);
      const snapshotRevision = Number(response?.snapshot?._sync?.revision || 0);
      if (
        !response
        || typeof response !== "object"
        || !responseRevision
        || !response.snapshot
        || typeof response.snapshot !== "object"
        || !snapshotRevision
        || snapshotRevision !== responseRevision
      ) {
        const error = new Error("config_save_response_not_authoritative");
        error.body = { code: "config_save_response_not_authoritative" };
        throw error;
      }
      const accepted = this._stateCoordinator?.markCommitted?.(response, {
        operationId,
        domains: this._syncDomainsForSection(section),
      });
      if (accepted !== false && response?.snapshot && typeof response.snapshot === "object") {
        this._applyConfigSnapshot(response.snapshot);
        // A user can continue editing while this request is in flight. The
        // committed snapshot is authoritative for the saved payload, but must
        // not visually erase newer pending values.
        this._saveCoordinator?.reapplyPending?.({ excludeOperationId: operationId });
      }
      return response;
    }

    _runConfigWrite(operation) {
      this._configWritesInFlight += 1;
      this.requestUpdate();
      const run = this._configWriteTail
        .catch(() => null)
        .then(() => operation())
        .finally(() => {
          this._configWritesInFlight = Math.max(0, this._configWritesInFlight - 1);
          if (!this._configWritesInFlight) {
            queueMicrotask(() => this._stateCoordinator?.resolveConflict?.());
          }
          this.requestUpdate();
        });
      this._configWriteTail = run.catch(() => null);
      return run;
    }

    _hasUnconfirmedConfigWork() {
      return Boolean(this._saveCoordinator?.hasPendingWork || this._configWritesInFlight > 0);
    }

    async _saveConfigSection(payload = {}) {
      if (payload.options?.command) {
        return this._runConfigWrite(() => this._updateConfigNow(
          payload.section, payload.data, payload.pin,
          { ...payload.options, operationId: payload.operationId },
        ));
      }
      return this._runConfigWrite(() => this._saveConfigSectionNow(payload));
    }

    async _saveConfigSectionNow({ section, data, pin, options = {}, operationId, reason = "completed_edit" } = {}) {
      if (section === "ui_panels") {
        this._reloadBanner = true;
      }
      this._error = null;
      this._isSaving = true;
      operationId ||= this._stateCoordinator.createOperationId("config-edit");
      try {
        const body = {
          section,
          data,
          operation_id: operationId,
          base_revision: this._stateCoordinator?.revision ?? 0,
        };
        if (pin) body.pin = pin;
        const response = await this._callApiWithConfigLock("POST", "home_alarm/config/update", body);
        this._adoptSaveResponse(response, { operationId, section });
        return response;
      } catch (error) {
        if (error?.body?.code === "stale_config_revision") {
          this._stateCoordinator?.noteStaleWrite?.(error.body, {
            domains: this._syncDomainsForSection(section),
          });
        }
        const adminPin = await this._adminPinForRetry(error, pin, options);
        if (adminPin) {
          return await this._saveConfigSectionNow({
            section, data, pin: adminPin, options, operationId, reason,
          });
        }
        // Without an accepted PIN this edit can never be saved. Mark it so the
        // queue drops it and the page returns to the stored value.
        if (!options.dialogOwned && this._isPinRefusal(error)) error.pinRefused = true;
        throw error;
      } finally {
        this._isSaving = false;
      }
    }


    _isAdminPinRequired(error) {
      const code = String(error?.body?.code || error?.body?.error || error?.code || "");
      return code === "admin_pin_required" || code === "pin_required" || code.includes("PIN required");
    }

    _isPinRefusal(error) {
      return this._isAdminPinRequired(error)
        || ["Invalid PIN", "locked"].includes(String(error?.body?.error || ""));
    }

    /** Ask for the admin PIN when the server wants one and none was sent. */
    async _adminPinForRetry(error, pin, options = {}) {
      // A closed dialog reopens with its PIN field on this rejection; a prompt
      // on top of it would appear with no context.
      if (pin || options.dialogOwned || !this._isAdminPinRequired(error)) return null;
      return this._promptAdminPin();
    }

    _saveErrorMessage(error) {
      const t = this._t();
      if (this._isAdminPinRequired(error)) return t("errors.adminPinNotEntered");
      if (String(error?.body?.error || "") === "Invalid PIN") return t("errors.adminPinWrong");
      return formatLocalizedApiError(error, t, "errors.saveFailed");
    }

    async _updateConfig(section, data, pin = undefined, options = {}) {
      return this._runConfigWrite(() => this._updateConfigNow(section, data, pin, options));
    }

    async _updateConfigNow(section, data, pin = undefined, options = {}) {
      if (section === "ui_panels") {
        this._reloadBanner = true;
      }
      this._error = null;
      this._isSaving = true;
      const operationId = options.operationId || this._stateCoordinator.createOperationId("save");
      try {
        const body = {
          section,
          data,
          operation_id: operationId,
          base_revision: this._stateCoordinator?.revision ?? 0,
        };
        if (pin) body.pin = pin;
        const response = await this._callApiWithConfigLock("POST", "home_alarm/config/update", body);
        if (response?.audit_projection === "pending") {
          this._error = this._t()("configLock.auditPending");
          // Commit still landed; adopt revision/snapshot before the chip shows
          // the audit warning so later writes do not race a stale baseline.
          this._adoptSaveResponse(response, { operationId, section });
          this._saveStatus = { ...(this._saveStatus || {}), state: "auditPending", lastError: this._error };
          return { ok: true, committed: true, auditPending: true, response };
        }
        if (response?.setup_code_unavailable) this._error = this._t()("configLock.setupCodeUnavailable");
        this._adoptSaveResponse(response, { operationId, section });
        return { ok: true, response };
      } catch (e) {
        const responseWasLost = !Number(e?.status || e?.status_code || 0);
        if (responseWasLost || e?.body?.code === "config_save_response_not_authoritative") {
          try {
            const outcome = await this._resolveConfigOperation(operationId);
            if (outcome?.status !== "committed") throw e;
            const snapshot = await this._reloadConfigSafely({
              allowDirty: true,
              reason: "save_response_recovery",
            });
            this._saveCoordinator?.reapplyPending?.({ excludeOperationId: operationId });
            if (snapshot && typeof snapshot === "object") {
              return { ok: true, response: null, reconciled: true };
            }
          } catch (_) {
            // Fall through to the normal visible failure path. The operation
            // may have reached storage, so a later revision reconciliation can
            // still recover it without repeating the mutation automatically.
          }
        }
        if (e?.body?.code === "stale_config_revision") {
          this._stateCoordinator?.noteStaleWrite?.(e.body, {
            domains: this._syncDomainsForSection(section),
          });
        }
        const adminPin = await this._adminPinForRetry(e, pin, options);
        if (adminPin) {
          return await this._updateConfigNow(section, data, adminPin, options);
        }
        this._error = this._saveErrorMessage(e);
        return { ok: false, error: e };
      } finally {
        this._isSaving = false;
      }
    }

    _handleConfigUpdate(e) {
      const { section, data, pin, reload } = e.detail;
      const options = { ...e.detail, reload };
      delete options.section;
      delete options.data;
      delete options.pin;
      if (options.invalidateScope) {
        this._saveCoordinator?.invalidateScope?.(options.invalidateScope);
        delete options.invalidateScope;
      }
      this._enqueueConfigMutation(section, data, pin, options);
    }

    _handleInvalidateSaveScope(e) {
      this._saveCoordinator?.invalidateScope?.(e?.detail || {});
    }

    async _loadTabComponents(tabId, retry = false) {
      const id = String(tabId || "");
      if (!id) return false;
      this._loadingTabIds.add(id);
      this.requestUpdate();
      try {
        return await loadForegroundComponentImports(id, retry);
      } finally {
        this._loadingTabIds.delete(id);
        this.requestUpdate();
      }
    }

    _warmTab(tabId) {
      const id = this._normalizeTabId(tabId);
      if (id !== "history") modulePreload([id]);
    }

    _schedulePostPaintWarmup() {
      if (this._postPaintWarmupScheduled) return;
      this._postPaintWarmupScheduled = true;
      void ensureComponentImports("overview").finally(() => {
        requestAnimationFrame(() => requestAnimationFrame(() => {
          const visibleIds = new Set(
            (this._config ? this._visibleTabs() : TABS).map(tab => tab.id),
          );
          const orderedIds = [
            ...(this._lastTabId && this._lastTabId !== "history" ? [this._lastTabId] : []),
            ...WARMUP_PRIORITY,
          ].filter((id, index, values) => visibleIds.has(id) && values.indexOf(id) === index);
          // Load every panel progressively, one module group per idle turn.
          // Only resource-hint the next likely destination; the rest remain
          // low-impact background work until promoted by an actual click.
          modulePreload(orderedIds.slice(0, 1));
          scheduleComponentWarmup(orderedIds);
        }));
      });
    }

    async _setTab(tabId) {
      const nextTab = this._normalizeTabId(tabId);
      if (nextTab === this._tab) {
        this._pendingTab = null;
        return true;
      }
      // Saves in progress belong to the panel and continue on any tab; only a
      // draft that lives inside the current tab would be lost.
      if (this._hasUnsavedDialogDraft() || this._hasUnsavedPageDraft()) {
        if (!(await this._confirm("settingsSave.leaveConfirm"))) return false;
        this._dialogDraftTouched = false;
        this._discardPageDrafts();
      }
      const definition = TABS.find(tab => tab.id === nextTab);
      this._lastTabId = nextTab;
      writeLastTabId(nextTab);
      this._tab = nextTab;
      this._pendingTab = definition && !customElements.get(definition.tag) ? nextTab : null;
      this.requestUpdate();
      if (!this._pendingTab) return true;
      return this._loadTabComponents(nextTab).then(loaded => {
        if (this._pendingTab === nextTab) this._pendingTab = null;
        return loaded;
      });
    }

    async _confirm(key, vars = {}) {
      const t = this._t();
      // Loaded here, not at the top: it needs the Lit globals set up in this file.
      const { rubiseConfirm } = await import("./components/confirm_dialog.js?v=5");
      return rubiseConfirm(this, t(key, vars), {
        title: t("common.confirm"),
        confirmLabel: t("common.confirm"),
        cancelLabel: t("common.cancel"),
      });
    }

    _handleNavigateTab(e) {
      const tabId = e?.detail?.tab;
      if (TABS.some(tab => tab.id === tabId)) {
        const requestedSection = e?.detail?.section;
        const openAfterTab = (runner) => {
          void this._setTab(tabId).then(accepted => {
            if (!accepted) return;
            void this._loadTabComponents(tabId).then(loaded => {
              if (!loaded) return;
              requestAnimationFrame(() => requestAnimationFrame(() => {
                runner();
              }));
            });
          });
        };
        if (tabId === "sensors" && (e?.detail?.focusEntityId || e?.detail?.focusSensorId)) {
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-sensors")?.focusSensor?.({
              entityId: e.detail.focusEntityId,
              sensorId: e.detail.focusSensorId,
            });
          });
          return;
        }
        if (tabId === "sensors" && e?.detail?.action === "guided_test") {
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-sensors")?.openGuidedTest?.("setup");
          });
          return;
        }
        if (tabId === "sensors" && e?.detail?.action === "add_mqtt") {
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-sensors")?.openManualMqtt?.();
          });
          return;
        }
        if (tabId === "notifications" && requestedSection) {
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-notifications")?._openSection?.(requestedSection);
          });
          return;
        }
        if (tabId === "zones" && requestedSection === "unassigned") {
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-zones")?.openUnassigned?.();
          });
          return;
        }
        if (tabId === "devices" && requestedSection) {
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-devices")?.openSection?.(requestedSection);
          });
          return;
        }
        if (tabId === "recipes" && requestedSection) {
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-recipes")?.openSection?.(requestedSection);
          });
          return;
        }
        if (tabId === "system" && (requestedSection || e?.detail?.action)) {
          const systemSection = requestedSection || e.detail.action;
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-system")?.openSection?.(systemSection);
          });
          return;
        }
        if (tabId === "mqtt_manager" && (requestedSection || e?.detail?.reader_id || e?.detail?.focus_reader)) {
          const readerId = e?.detail?.reader_id;
          openAfterTab(() => {
            const mqtt = this.renderRoot.querySelector("ha-alarm-mqtt-manager");
            if (requestedSection) {
              mqtt?.openSection?.(requestedSection);
            } else if (readerId || e?.detail?.focus_reader) {
              mqtt?.openCredentialReader?.(readerId);
            }
          });
          return;
        }
        if (tabId === "credential_manager" && e?.detail?.innerTab) {
          const innerTab = e.detail.innerTab;
          const fingerprintAdoption = e.detail.fingerprintAdoption;
          openAfterTab(() => {
            const component = this.renderRoot.querySelector("ha-alarm-users");
            component?.openCredentialManagerTab?.(innerTab);
            if (fingerprintAdoption) {
              component?.openFingerprintAdoption?.(fingerprintAdoption);
            }
          });
          return;
        }
        if (tabId === "esphome_manager" && (e?.detail?.targetId || e?.detail?.managed_device_id)) {
          const targetId = e.detail.targetId || e.detail.managed_device_id;
          openAfterTab(() => {
            this.renderRoot.querySelector("ha-alarm-esphome-manager")?.openManagedDevice?.(targetId);
          });
          return;
        }
        if (tabId === "esphome_manager" && e?.detail?.subtab === "builder") {
          const workflow = e.detail.fingerprint_workflow || {
            builder_module_id: e.detail.module_id,
          };
          openAfterTab(() => {
            this.renderRoot
              .querySelector("ha-alarm-esphome-manager")
              ?.openFingerprintWorkflow?.(workflow);
          });
          return;
        }
        void this._setTab(tabId);
        if (e?.target?.localName === "ha-alarm-setup-wizard") {
          this._setupWizardOpen = false;
        }
      }
    }

    async _openSetupWizard() {
      if (await this._loadTabComponents("setup_wizard")) {
        this._setupWizardOpen = true;
      }
    }

    _closeSetupWizard() {
      this._setupWizardOpen = false;
    }

    async _handleSetupWizardChanged() {
      this._setupWizardOpen = false;
      await this._stateCoordinator.reconcile({ reason: "setup_wizard_complete", force: true }).catch(e => {
        this._panelFatalError = {
          reason: "config_reconcile_failed",
          message: this._sanitizeErrorMessage(e),
        };
      });
    }

    async _handleSetupWizardConfigChanged(e) {
      if (e?.detail?.config) {
        if (this._stateCoordinator.adoptSnapshot(e.detail.config, { reason: "setup_wizard_save" })) {
          this._applyConfigSnapshot(e.detail.config);
          this._saveCoordinator?.reapplyPending?.();
        }
        return;
      }
      await this._stateCoordinator.reconcile({ reason: "setup_wizard_change", force: true }).catch(err => {
        this._error = this._sanitizeErrorMessage(err);
      });
    }

    _sanitizeErrorMessage(error) {
      return formatLocalizedApiError(error, this._t(), "errors.unexpected");
    }

    async _retryActiveSection() {
      this._error = null;
      this._panelFatalError = null;
      this._activeTabRenderError = null;
      const retryTab = this._tab;
      await this._loadTabComponents(retryTab, true);
      if (retryTab === "history" && this._config) return;
      if (this.hass && !this._config) {
        await this._loadConfig().catch(() => {});
      } else if (this.hass) {
        await this._stateCoordinator.reconcile({ reason: "section_retry", force: true }).catch(e => {
          this._panelFatalError = {
            reason: "config_reconcile_failed",
            message: this._sanitizeErrorMessage(e),
          };
        });
      }
      this.requestUpdate();
      await this.updateComplete;
      await Promise.resolve(this._refreshActiveRuntimeView("retry")).catch(e => {
        this._activeTabRenderError = {
          tab: this._tab,
          message: this._sanitizeErrorMessage(e),
        };
      });
    }

    _renderRecoveryCard({ titleKey, message, tabId } = {}) {
      const t = this._t();
      const tab = TABS.find(item => item.id === (tabId || this._tab));
      const tabLabel = tab ? t(tab.labelKey) : t("errors.activeTabUnavailable");
      return html`
        <ha-card class="rubise-card">
          <div class="recovery-card__body">
            <ha-alert alert-type="error" .title=${t(titleKey || "errors.sectionFailedToRender")}>
              <div>${tabLabel}</div>
              ${message ? html`<div class="recovery-card__message">${message}</div>` : ""}
            </ha-alert>
            <div class="rubise-actions" style="justify-content:flex-start">
              <rubise-button outlined @click=${() => this._retryActiveSection()}>
                ${t("errors.retry")}
              </rubise-button>
              <rubise-button outlined @click=${() => window.location.reload()}>
                ${t("errors.reloadPanel")}
              </rubise-button>
            </div>
          </div>
        </ha-card>
      `;
    }

    // Masked admin PIN prompt for saves the backend protects with an admin PIN.
    // Resolves with the entered PIN, or null when cancelled.
    _promptAdminPin() {
      this._adminPinPrompt?.resolve?.(null);
      return new Promise((resolve) => {
        this._adminPinPrompt = { resolve, value: "" };
        this.updateComplete.then(() => {
          this.renderRoot?.querySelector(".admin-pin-prompt input")?.focus();
        });
      });
    }

    _finishAdminPinPrompt(submit) {
      const prompt = this._adminPinPrompt;
      if (!prompt) return;
      this._adminPinPrompt = null;
      prompt.resolve(submit ? String(prompt.value || "").trim() || null : null);
    }

    _renderAdminPinPrompt(t) {
      const prompt = this._adminPinPrompt;
      if (!prompt) return "";
      return html`
        <div class="config-lock-backdrop admin-pin-prompt"
          @click=${(e) => { if (e.target === e.currentTarget) this._finishAdminPinPrompt(false); }}
          @keydown=${(e) => { if (e.key === "Escape") { e.stopPropagation(); this._finishAdminPinPrompt(false); } }}>
          <div class="config-lock-dialog" role="dialog" aria-modal="true" aria-label=${t("errors.adminPinTitle")}>
            <div class="config-lock-dialog__header">
              <ha-icon icon="mdi:shield-key-outline"></ha-icon>
              <div class="config-lock-dialog__title">${t("errors.adminPinTitle")}</div>
            </div>
            <div class="config-lock-dialog__body">
              <div class="config-lock-dialog__description">${t("errors.adminPinRequired")}</div>
              <input
                class="config-lock-dialog__input"
                type="password"
                inputmode="numeric"
                autocomplete="off"
                aria-label=${t("users.adminPin")}
                placeholder=${t("users.adminPin")}
                .value=${prompt.value || ""}
                @input=${(e) => { this._adminPinPrompt = { ...prompt, value: e.target.value }; }}
                @keydown=${(e) => { if (e.key === "Enter" && String(e.target.value || "").trim()) this._finishAdminPinPrompt(true); }}
              />
            </div>
            <div class="config-lock-dialog__actions">
              <rubise-button @click=${() => this._finishAdminPinPrompt(false)}>${t("common.cancel")}</rubise-button>
              <rubise-button raised ?disabled=${!String(prompt.value || "").trim()} @click=${() => this._finishAdminPinPrompt(true)}>
                ${t("common.continue")}
              </rubise-button>
            </div>
          </div>
        </div>
      `;
    }

    _renderConfigLockDialog(t) {
      if (!this._configLockDialog) return "";
      return html`
        <div class="config-lock-backdrop" @click=${(e) => {
          if (e.target === e.currentTarget) this._cancelConfigLockDialog();
        }}>
          <div class="config-lock-dialog" role="dialog" aria-modal="true" aria-label=${t("configLock.dialog.title")}>
            <div class="config-lock-dialog__header">
              <ha-icon icon="mdi:lock-alert"></ha-icon>
              <div class="config-lock-dialog__title">${t("configLock.dialog.title")}</div>
            </div>
            <div class="config-lock-dialog__body">
              <div class="config-lock-dialog__description">
                ${t("configLock.dialog.description")}
              </div>
              <input
                class="config-lock-dialog__input"
                type="password"
                autocomplete="current-password"
                .value=${this._configLockSecret || ""}
                placeholder=${t("configLock.dialog.placeholder")}
                @input=${(e) => { this._configLockSecret = e.target.value; }}
                @keydown=${(e) => { if (e.key === "Enter") this._submitConfigLockDialog(); }}
              />
              ${this._configLockDialogError ? html`
                <div class="config-lock-dialog__error">${this._configLockDialogError}</div>
              ` : ""}
            </div>
            <div class="config-lock-dialog__actions">
              <rubise-button @click=${this._cancelConfigLockDialog}>${t("common.cancel")}</rubise-button>
              <rubise-button raised ?disabled=${!this._configLockSecret} @click=${this._submitConfigLockDialog}>
                ${t("configLock.dialog.authorize")}
              </rubise-button>
            </div>
          </div>
        </div>
      `;
    }

    // Config section ids are API names; show them as readable words.
    _sectionLabel(section) {
      const acronyms = { sos: "SOS", rf: "RF", mqtt: "MQTT", esphome: "ESPHome", pin: "PIN", ha: "HA", ui: "UI", id: "ID" };
      const words = String(section || "").split("_").filter(Boolean).map(w => acronyms[w] || w);
      if (!words.length) return "";
      const text = words.join(" ");
      return text.charAt(0).toUpperCase() + text.slice(1);
    }

    /** What a save changed, by the names the user gave rather than by ID. */
    _operationSubject(operation, t) {
      const config = this._config || {};
      const nameOf = id => {
        if (config.zones?.[id]) return formatZoneLabel(id, config.zones[id], t);
        if (config.modes?.[id]) return formatModeLabel(id, config, t);
        const user = Array.isArray(config.users) ? config.users.find(item => String(item?.id) === id) : null;
        return config.sensor_manager?.sensors?.[id]?.sensor_name
          || config.notifications?.devices?.[id]?.name
          || user?.name || "";
      };
      const labels = (operation.fields || []).map(field => {
        const parts = String(field).split(".");
        const names = parts.map(nameOf).filter(Boolean);
        return names.length ? names.join(", ") : this._sectionLabel(parts[parts.length - 1]);
      });
      return [this._sectionLabel(operation.section), [...new Set(labels.filter(Boolean))].join(", ")]
        .filter(Boolean).join(": ");
    }

    _autoZonedSensors() {
      const zones = this._config?.zones ?? {};
      return Object.entries(this._config?.sensor_manager?.sensors ?? {})
        .filter(([, sensor]) => sensor?.zone_source === "auto")
        .map(([id, sensor]) => ({
          id, name: sensor.sensor_name || id,
          zoneKey: Object.keys(zones).find(key => !key.startsWith("_") && zones[key]?.sensors?.includes(id)),
        }))
        .filter(item => item.zoneKey);
    }

    /** RUBISE put these sensors in a zone by itself, so say where they went. */
    _renderAutoZoneNotice(t) {
      const sensors = this._autoZonedSensors();
      if (!sensors.length) return "";
      return html`
        <ha-alert class="auto-zone-notice" alert-type="info">
          ${sensors.map(item => html`<div class="auto-zone-row">
            <span>${t("zonePolicy.autoZone", {
              sensor: item.name, zone: formatZoneLabel(item.zoneKey, this._config.zones[item.zoneKey], t),
            })}</span>
            <select aria-label=${`${t("zonePolicy.changeZone")}: ${item.name}`}
              @change=${event => this._moveAutoZonedSensor(item, event.target.value)}>
              <option value="" selected>${t("zonePolicy.changeZone")}</option>
              ${Object.entries(this._config.zones).filter(([key]) => !key.startsWith("_") && key !== item.zoneKey)
                .map(([key, zone]) => html`<option value=${key}>${formatZoneLabel(key, zone, t)}</option>`)}
            </select>
          </div>`)}
          <rubise-button slot="action" @click=${() => {
            for (const item of sensors) {
              this._enqueueConfigMutation("sensor_manager_edit", { sensor_id: item.id, patch: { zone_source: "user" } });
            }
          }}>${t("common.ok")}</rubise-button>
        </ha-alert>`;
    }

    _moveAutoZonedSensor(item, target) {
      const zones = this._config?.zones ?? {};
      if (!target || !zones[target]) return;
      const members = key => zones[key]?.sensors ?? [];
      this._enqueueConfigMutation("zones", {
        [item.zoneKey]: { sensors: members(item.zoneKey).filter(id => id !== item.id) },
        [target]: { sensors: [...new Set([...members(target), item.id])] },
      });
    }

    _renderSaveStatus(t) {
      const status = this._saveStatus || { state: "saved", dirtyCount: 0 };
      const settledState = status.state || "saved";
      // States that need a user action keep their label and buttons even while
      // another write is in flight; everything else reads as Saving.
      const actionState = ["failed", "conflict", "unlock", "discardFailed"].includes(settledState);
      let state = settledState;
      if (this._configWritesInFlight > 0 && !actionState) state = "saving";
      else if (this._directWriteError && ["saved", "runtimeDegraded"].includes(settledState)) {
        state = "directFailed";
      }
      if (state === "saved" && !status.dirtyCount && !status.lastSavedAt && !this._editingGrant) return "";

      const count = Number(status.dirtyCount || 0);
      let icon = "mdi:content-save-check-outline";
      let className = "save-status";
      let message = t("settingsSave.saved");
      if (state === "dirty") {
        icon = "mdi:content-save-edit-outline";
        className += " save-status--dirty";
        message = t("settingsSave.unsaved", { count });
      } else if (state === "saving") {
        icon = "mdi:loading";
        message = t("settingsSave.saving");
      } else if (state === "failed" || state === "conflict") {
        icon = "mdi:alert-circle-outline";
        className += " save-status--failed";
        message = status.lastError
          ? t("settingsSave.failedWithReason", { reason: status.lastError })
          : t("settingsSave.failed");
      } else if (state === "directFailed") {
        icon = "mdi:alert-circle-outline";
        className += " save-status--failed";
        message = t("settingsSave.failedWithReason", { reason: this._directWriteError });
      } else if (state === "discardFailed") {
        icon = "mdi:alert-circle-outline";
        className += " save-status--failed";
        message = status.lastError
          ? t("settingsSave.failedWithReason", { reason: status.lastError })
          : t("settingsSave.failed");
      } else if (state === "unlock") {
        icon = "mdi:lock-alert-outline";
        className += " save-status--unlock";
        message = t("settingsSave.configLockRequired");
      } else if (state === "auditPending") {
        icon = "mdi:alert-circle-outline";
        className += " save-status--failed";
        message = t("configLock.auditPending");
      } else if (state === "runtimeDegraded") {
        icon = "mdi:alert-circle-outline";
        message = t("configLock.runtimeDegraded");
      }
      const showDiscard = count > 0 && state !== "saving";
      const showRetry = ["failed", "offline", "unlock", "discardFailed"].includes(state);
      return html`
        <div class=${className} role="status" aria-live="polite">
          ${this._editingGrant ? html`
            <div class="save-status__grant">
              <rubise-button dense @click=${() => this._lockEditing()}>
                <ha-icon slot="icon" icon="mdi:lock-outline"></ha-icon>${t("configLock.lockNow")}
              </rubise-button>
              <span>${t("configLock.editingUntil", { time: new Date(this._editingGrant.expires_at).toLocaleTimeString() })}</span>
            </div>
          ` : ""}
          <div class="save-status__main">
            <ha-icon icon=${icon}></ha-icon>
            <div class="save-status__text">${message}</div>
          </div>
          <details class="save-status__history">
            <summary><ha-icon icon="mdi:history" style="--mdc-icon-size:15px"></ha-icon>${t("configLock.editHistory")}</summary>
            <div class="save-status__history-list">
          ${(status.operations || []).map(operation => html`
            <div class="save-status__text">
              <span>${this._operationSubject(operation, t)}</span>
              <span> - ${operation.state === "saved" ? t("settingsSave.saved") :
                operation.state === "auditPending" ? t("configLock.auditPending") :
                operation.state === "runtimeDegraded" ? t("configLock.runtimeDegraded") :
                operation.state === "conflict" ? t("settingsSave.conflict") :
                ["queued", "saving"].includes(operation.state) ? t("settingsSave.saving") : t("settingsSave.failed")}</span>
            </div>
          `)}
            </div>
          </details>
          ${(status.operations || []).filter(operation => operation.state === "conflict").map(operation => html`
            <div class="save-status__actions">
              <span>${this._operationSubject(operation, t)}</span>
              <rubise-button @click=${() => this._saveCoordinator.resolveOperation(operation.operationId, false)}>
                ${t("configLock.useCurrent")}
              </rubise-button>
              <rubise-button @click=${() => this._saveCoordinator.resolveOperation(operation.operationId, true)}>
                ${t("configLock.applyMine")}
              </rubise-button>
            </div>
          `)}
          ${showDiscard || showRetry ? html`
            <div class="save-status__actions">
              ${showRetry ? html`
                <rubise-button dense @click=${() => state === "discardFailed"
                  ? this._saveCoordinator.discard()
                  : this._saveCoordinator.retry()}>
                  ${t("settingsSave.retry")}
                </rubise-button>
              ` : ""}
              ${showDiscard ? html`
                <rubise-button dense @click=${async () => {
                  if (count > 1 && !(await this._confirm("settingsSave.discardConfirm", { count }))) return;
                  void this._saveCoordinator.discard();
                }}>
                  ${t("settingsSave.discard")}
                </rubise-button>
              ` : ""}
            </div>
          ` : ""}
        </div>
      `;
    }

    _renderTabContent() {
      const renderConfig = this._config || this._bootstrapConfig;
      if (!renderConfig) {
        return html`<div class="loading-wrap" role="status"><ha-circular-progress active></ha-circular-progress></div>`;
      }
      if (!this._isVisibleTab(this._tab)) {
        queueMicrotask(() => this._ensureVisibleTab());
        return this._renderRecoveryCard({
          titleKey: "errors.activeTabUnavailable",
          message: this._t()("errors.activeTabUnavailable"),
          tabId: this._tab,
        });
      }
      const language = this._language();
      const clockFormat = this._clockFormat();
      const t = createTranslator(language);
      const childHass = this._protectedHass();
      if (this._panelFatalError && (this._config || this._tab !== "overview")) {
        return this._renderRecoveryCard({
          titleKey: "errors.configReloadFailed",
          message: this._panelFatalError.message,
        });
      }
      if (this._activeTabRenderError?.tab === this._tab) {
        return this._renderRecoveryCard({
          titleKey: "errors.sectionFailedToRender",
          message: this._activeTabRenderError.message,
          tabId: this._activeTabRenderError.tab,
        });
      }
      const importError = this._tab === "esphome_manager"
        ? COMPONENT_IMPORT_ERRORS.esphome_manager || COMPONENT_IMPORT_ERRORS.esphome_builder
        : COMPONENT_IMPORT_ERRORS[this._tab];
      if (importError) {
        return this._renderRecoveryCard({
          titleKey: "errors.sectionFailedToLoad",
          message: this._sanitizeErrorMessage(importError),
        });
      }
      const tabDefinition = TABS.find(item => item.id === this._tab);
      if (tabDefinition && !customElements.get(tabDefinition.tag)) {
        if (!this._loadingTabIds.has(this._tab)) {
          queueMicrotask(() => { void this._loadTabComponents(this._tab); });
        }
        return html`<div class="loading-wrap"><ha-circular-progress active></ha-circular-progress></div>`;
      }
      if (!this._config && this._tab !== "overview") {
        return html`<div class="loading-wrap" role="status"><ha-circular-progress active></ha-circular-progress></div>`;
      }
      // Lit does NOT support dynamic tag names — each case must be a literal string.
      try {
        switch (this._tab) {
          case "overview":
            return html`<ha-alarm-overview
            .hass=${childHass} .config=${renderConfig}
            .saveStatus=${this._saveStatus}
            .initialStatus=${this._overviewStatusSnapshot}
            .initialStatusPromise=${this._overviewStatusPromise}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
            @resolve-sync-conflict=${this._handleResolveSyncConflict}
            @open-setup-wizard=${this._openSetupWizard}
            @setup-wizard-dismissed=${this._handleSetupWizardChanged}
            @overview-status-update=${this._handleOverviewStatusUpdate}
          ></ha-alarm-overview>`;
        case "users":
          return html`<ha-alarm-users
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .credentialManagerMode=${false}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-users>`;
        case "credential_manager":
          return html`<ha-alarm-users
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .credentialManagerMode=${true}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-users>`;
        case "modes":
          return html`<ha-alarm-modes
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-modes>`;
        case "zones":
          return html`<ha-alarm-zones
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-zones>`;
        case "notifications":
          return html`<ha-alarm-notifications
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-notifications>`;
        case "sensor_alerts":
          return html`<ha-alarm-sensor-alerts
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-sensor-alerts>`;
        case "sos":
          return html`<ha-alarm-sos
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-sos>`;
        case "sensors":
          return html`<ha-alarm-sensors
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-sensors>`;
        case "mqtt_manager":
          return html`<ha-alarm-mqtt-manager
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-mqtt-manager>`;
        case "rf_bridge":
          return html`<ha-alarm-rf-bridge
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-rf-bridge>`;
        case "devices":
          return html`<ha-alarm-devices
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-devices>`;
        case "recipes":
          return html`<ha-alarm-recipes
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-recipes>`;
        case "esphome_manager":
          return html`<ha-alarm-esphome-manager
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-esphome-manager>`;
        case "alarm_card":
          return html`<ha-alarm-card-settings
            .hass=${childHass} .config=${this._config}
            .saveStatus=${this._saveStatus}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            @config-update=${this._handleConfigUpdate}
            @reload-config=${this._reloadConfigSafely}
          ></ha-alarm-card-settings>`;
        case "history":
          return html`<home-alarm-history embedded .hass=${this.hass} .narrow=${this.narrow}></home-alarm-history>`;
        case "system":
          return html`<ha-alarm-system
            .hass=${childHass} .config=${this._config}
            .t=${t} .language=${language} .clockFormat=${clockFormat} .supportedPanelLanguages=${SUPPORTED_PANEL_LANGUAGES}
            .integrationVersion=${String(this.panel?.config?.rubise_version || "")}
            .saveStatus=${this._saveStatus}
            .syncStatus=${this._syncStatus}
            @config-update=${this._handleConfigUpdate}
            @invalidate-save-scope=${this._handleInvalidateSaveScope}
            @reload-config=${this._reloadConfigSafely}
            @resolve-sync-conflict=${this._handleResolveSyncConflict}
            @open-setup-wizard=${this._openSetupWizard}
          ></ha-alarm-system>`;
        default:
          return html``;
      }
      } catch (e) {
        this._activeTabRenderError = {
          tab: this._tab,
          message: this._sanitizeErrorMessage(e),
        };
        console.error("[HomeAlarm] Panel section render failed:", e);
        return this._renderRecoveryCard({
          titleKey: "errors.sectionFailedToRender",
          message: this._activeTabRenderError.message,
        });
      }
    }

    // The drawn RUBISE wordmark, a divider and the rest of the translated title
    // ("Home Alarm"). Screen readers get the full title once. A catalog whose
    // title does not start with RUBISE keeps the plain text title.
    _renderPanelTitle(title) {
      const parts = splitBrandTitle(title);
      if (!parts) return html`<span class="panel-title">${title}</span>`;
      return html`<span class="panel-title">
        <span class="panel-sr-only">${title}</span>
        <span class="panel-lockup" aria-hidden="true">
          <span class="panel-wordmark">${wordmark(html)}</span>
          <span class="panel-lockup-divider"></span>
          <span class="panel-descriptor">${parts.rest}</span>
        </span>
      </span>`;
    }

    render() {
      const language = this._language();
      const t = createTranslator(language);
      const childHass = this._protectedHass();
      const errorBanner = this._error
        ? html`<ha-alert alert-type="error" .title=${t("common.error")}>${this._error}</ha-alert>`
        : "";
      // The lightweight Overview still shows the alarm when the settings could
      // not be loaded; every other tab gets the full recovery card.
      const overviewOnly = !this._config && this._bootstrapConfig && this._tab === "overview";
      const loadFailedBanner = this._panelFatalError && overviewOnly
        ? html`
            <ha-alert alert-type="error" .title=${t("errors.configReloadFailed")}>
              ${this._panelFatalError.message}
              <rubise-button slot="action" @click=${() => this._retryActiveSection()}>${t("settingsSave.retry")}</rubise-button>
            </ha-alert>
          `
        : "";
      const reloadBanner = this._reloadBanner
        ? html`
            <ha-alert alert-type="warning">
              ${t("system.reloadIntegrationHelp")}
              <rubise-button slot="action" @click=${() => location.reload()}>${t("common.reload")}</rubise-button>
            </ha-alert>
          `
        : "";
      const transitionRecoveryBanner = this._transitionRecovery
        ? (() => {
            const title = t("errors.transitionRecovered.title");
            const message = t("errors.transitionRecovered.message");
            return html`
              <ha-alert alert-type="warning" .title=${title}>
                ${message}
                <span slot="action" class="alert-actions">
                  <rubise-button @click=${() => this._setTab("system")}>${t("tabs.system")}</rubise-button>
                  <rubise-button @click=${() => { this._transitionRecovery = null; }}>${t("common.close")}</rubise-button>
                </span>
              </ha-alert>
            `;
          })()
        : "";
      const bodyContent = this._loading
        ? html`<div class="loading-wrap"><ha-circular-progress active></ha-circular-progress></div>`
        : this._panelFatalError && !this._config && !overviewOnly
          ? html`<div class="tab-content">${this._renderRecoveryCard({
              titleKey: "errors.configReloadFailed",
              message: this._panelFatalError.message,
            })}</div>`
        : html`<div class=${`tab-content ${["esphome_manager", "history"].includes(this._tab) ? "tab-content--wide" : ""}`}>${this._renderTabContent()}</div>`;
      const visibleTabs = this._visibleTabs();
      return html`
        <div @navigate-tab=${this._handleNavigateTab}>
          <div class="panel-header">
            <span class="panel-brand" aria-hidden="true">${heartguard(html)}</span>
            ${this._renderPanelTitle(t("app.title"))}
          </div>

          ${errorBanner}

          ${loadFailedBanner}

          ${reloadBanner}

          ${transitionRecoveryBanner}

          <div class="tab-bar" lang=${language.startsWith("x-") ? "en" : language}>
            ${visibleTabs.map(tab => {
              const label = t(tab.labelKey);
              return html`
              <button
                class="tab-btn ${this._tab === tab.id ? "active" : ""}"
                title=${label}
                aria-label=${label}
                aria-busy=${this._pendingTab === tab.id ? "true" : "false"}
                @pointerenter=${() => this._warmTab(tab.id)}
                @focus=${() => this._warmTab(tab.id)}
                @touchstart=${() => this._warmTab(tab.id)}
                @click=${() => this._setTab(tab.id)}
              >
                <ha-icon icon=${tab.icon}></ha-icon>
                <span class="tab-label">${label}</span>
              </button>
            `})}
          </div>

          ${this._renderSaveStatus(t)}

          ${this._renderAutoZoneNotice(t)}

          ${bodyContent}
          ${this._config && customElements.get("ha-alarm-setup-wizard") ? html`
            <ha-alarm-setup-wizard
              .open=${this._setupWizardOpen}
              .hass=${childHass}
              .config=${this._config}
              .t=${t}
              .language=${language}
              .clockFormat=${this._clockFormat()}
              @config-update=${this._handleConfigUpdate}
              @close-setup-wizard=${this._closeSetupWizard}
              @setup-wizard-complete=${this._handleSetupWizardChanged}
              @setup-wizard-config-changed=${this._handleSetupWizardConfigChanged}
              @navigate-tab=${this._handleNavigateTab}
            ></ha-alarm-setup-wizard>
          ` : ""}
          ${this._renderConfigLockDialog(t)}
          ${this._renderAdminPinPrompt(t)}
        </div>
      `;
    }
  }

  if (!customElements.get("home-alarm-panel")) {
    customElements.define("home-alarm-panel", HomeAlarmPanel);
  }

})().catch(err => {
  // ── Fallback: always define the element so HA doesn't hang waiting ──
  const t = createTranslator("en");
  console.error("[HomeAlarm] Panel failed to initialise:", err);
  if (!customElements.get("home-alarm-panel")) {
    customElements.define(
      "home-alarm-panel",
      class extends HTMLElement {
        connectedCallback() {
          this.style.cssText =
            "display:block;padding:24px;font-family:var(--paper-font-body1_-_font-family,sans-serif)";
          this.textContent = "";
          const message = document.createElement("p");
          message.style.cssText = "color:var(--rubise-danger-text,red);font-weight:500";
          message.textContent = t("app.panelFailed");
          const details = document.createElement("pre");
          details.style.cssText = "white-space:pre-wrap;font-size:12px;opacity:.8";
          details.textContent = String(err);
          this.append(message, details);
        }
      }
    );
  }
});
