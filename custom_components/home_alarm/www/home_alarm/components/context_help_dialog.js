export {};

import { ARM_MODES, allKnownSensors, visibleZoneEntries, getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();

const HELP_SECTIONS = {
  users: ["overview", "roles", "credentials", "temporary", "lockout", "examples", "testing", "troubleshooting"],
  modes: ["overview", "types", "settings", "evaluation", "zones", "examples", "testing", "troubleshooting"],
  zones: ["overview", "unassigned", "membership", "modeImpact", "behavior", "examples", "testing", "troubleshooting"],
  sensorAlerts: [
    "overview", "comparison", "sources", "creating", "targets", "schedules", "cooldown",
    "alertOnly", "recent", "settings", "events", "tutorials", "uses", "edgeCases",
    "testing", "troubleshooting", "limits",
  ],
  sosDuress: [
    "overview", "separation", "comparison", "behaviors", "pins", "lifecycle",
    "notifications", "incidentControl", "sources", "smartCard", "hardware", "events",
    "uses", "unsafeUses", "setup", "testing", "edgeCases", "troubleshooting", "security",
  ],
  recipes: [
    "overview", "haAutomations", "actions", "scheduleConcepts", "alarmScheduler",
    "smartArm", "phoneDeparture", "alarmReactions", "actionSchedules", "vacationSchedules",
    "tests", "statusResults", "examples", "connections", "edgeCases", "safeTesting",
    "troubleshooting", "limits", "tags",
  ],
  devices: [
    "overview", "discovery", "compatibility", "alarmSensors", "alarmActions",
    "eventSources", "notificationDevices", "manualFallbacks", "customEvents",
    "unsupportedData", "statesTesting", "examples", "edgeCases", "safeTesting",
    "troubleshooting", "limits",
  ],
  cameras: ["overview", "personOnly", "sources", "onvif", "media", "alerts", "testing", "recovery", "privacy"],
  sensors: [
    "overview", "pipeline", "identity", "sources", "controls", "states",
    "rf", "mqtt", "ha", "custom", "unmanaged", "externalEvents",
    "zonesModes", "alerts", "sosRecipes", "history", "testing", "useCases",
    "bestPractices", "edgeCases", "troubleshooting", "security",
  ],
};

const RELATED_TABS = {
  users: ["sos", "devices", "mqtt_manager", "esphome_manager", "system"],
  modes: ["zones", "sensors", "alarm_card", "notifications"],
  zones: ["modes", "sensors", "alarm_card"],
  sensorAlerts: [
    { local: "rules", label: "help.sensorAlerts.related.rules" },
    { local: "active", label: "help.sensorAlerts.related.recent" },
    { local: "settings", label: "help.sensorAlerts.related.settings" },
    { tab: "sensors", label: "help.sensorAlerts.related.sensors" },
    { tab: "zones", label: "help.sensorAlerts.related.zones" },
    { tab: "notifications", label: "help.sensorAlerts.related.notifications" },
    { tab: "notifications", section: "history", label: "help.sensorAlerts.related.history" },
    { tab: "notifications", section: "messageEditor", label: "help.sensorAlerts.related.messageEditor" },
  ],
  sosDuress: [
    { tab: "devices", section: "mobile", label: "help.sosDuress.related.devices" },
    { tab: "notifications", section: "messageEditor", label: "help.sosDuress.related.messageEditor" },
    { tab: "notifications", section: "history", label: "help.sosDuress.related.history" },
    { tab: "alarm_card", label: "help.sosDuress.related.alarmCard" },
    { tab: "esphome_manager", label: "help.sosDuress.related.esphome" },
    { tab: "users", label: "help.sosDuress.related.users" },
    { tab: "system", label: "help.sosDuress.related.system" },
    { path: "/alarm-history", label: "help.sosDuress.related.alarmHistory" },
  ],
  recipes: [
    { local: "alarm_scheduler", label: "help.recipes.related.alarmScheduler" },
    { local: "smart_arm", label: "help.recipes.related.smartArm" },
    { local: "phone_departure_setup", label: "help.recipes.related.phoneDeparture" },
    { local: "reactions", label: "help.recipes.related.alarmReactions" },
    { local: "action_schedules", label: "help.recipes.related.actionSchedules" },
    { local: "vacation_schedules", label: "help.recipes.related.vacationSchedules" },
    { local: "tags", label: "help.recipes.related.tags" },
    { tab: "modes", label: "help.recipes.related.modes" },
    { tab: "sensors", label: "help.recipes.related.sensors" },
    { tab: "notifications", section: "history", label: "help.recipes.related.notificationHistory" },
    { path: "/alarm-history", label: "help.recipes.related.alarmHistory" },
  ],
  devices: [
    { local: "inputs", label: "help.devices.related.alarmSensors" },
    { local: "outputs", label: "help.devices.related.alarmActions" },
    { local: "events", label: "help.devices.related.eventSources" },
    { local: "mobile", label: "help.devices.related.notificationDevices" },
    { tab: "sensors", label: "help.devices.related.sensors" },
    { tab: "sensor_alerts", label: "help.devices.related.sensorAlerts" },
    { tab: "recipes", label: "help.devices.related.recipes" },
    { tab: "notifications", label: "help.devices.related.notifications" },
    { tab: "mqtt_manager", label: "help.devices.related.mqtt" },
    { tab: "rf_bridge", label: "help.devices.related.rfBridge" },
    { tab: "esphome_manager", label: "help.devices.related.esphome" },
  ],
  cameras: [
    { tab: "devices", section: "cameras", label: "help.cameras.related.cameras" },
    { tab: "sensors", label: "help.cameras.related.sensors" },
    { tab: "zones", label: "help.cameras.related.zones" },
    { tab: "modes", label: "help.cameras.related.modes" },
    { tab: "sensor_alerts", label: "help.cameras.related.alerts" },
  ],
  sensors: [
    { tab: "devices", section: "inputs", label: "help.sensors.related.devices" },
    { tab: "rf_bridge", label: "help.sensors.related.rfBridge" },
    { tab: "mqtt_manager", section: "sensors", label: "help.sensors.related.mqtt" },
    { tab: "mqtt_manager", section: "diagnostics", label: "help.sensors.related.mqttDiagnostics" },
    { tab: "zones", label: "help.sensors.related.zones" },
    { tab: "modes", label: "help.sensors.related.modes" },
    { tab: "sensor_alerts", label: "help.sensors.related.sensorAlerts" },
    { tab: "sos", label: "help.sensors.related.sos" },
    { tab: "recipes", section: "smart_arm", label: "help.sensors.related.recipes" },
    { path: "/alarm-history", label: "help.sensors.related.history" },
  ],
};

const SECTION_ICONS = {
  users: "mdi:account-multiple",
  modes: "mdi:shield-lock",
  zones: "mdi:map-marker-multiple",
  sensorAlerts: "mdi:alert-circle",
  sosDuress: "mdi:shield-alert",
  recipes: "mdi:auto-fix",
  devices: "mdi:devices",
  cameras: "mdi:cctv",
  sensors: "mdi:motion-sensor",
};

class RubiseContextHelpDialog extends LitElement {
  static properties = {
    section: { type: String },
    config: { attribute: false },
    context: { attribute: false },
    t: { attribute: false },
    initialTopic: { type: String },
  };

  static styles = rubiseStyles(css`
    :host { display: contents; }
    *, *::before, *::after { box-sizing: border-box; }
    .backdrop {
      position: fixed;
      inset: 0;
      z-index: 1100;
      display: grid;
      place-items: center;
      padding: 24px;
      background: color-mix(in srgb, #000 58%, transparent);
      backdrop-filter: blur(2px);
    }
    .dialog {
      width: min(960px, calc(100vw - 48px));
      max-width: 100%;
      max-height: calc(100vh - 48px);
      min-width: 0;
      display: grid;
      grid-template-rows: auto minmax(0, 1fr);
      overflow: hidden;
      color: var(--rubise-text);
      background: var(--rubise-surface);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-lg);
      box-shadow: var(--rubise-shadow-md), 0 24px 64px color-mix(in srgb, #000 30%, transparent);
    }

    /* ── Header ─────────────────────────────────────────────── */
    .header {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-4);
      min-width: 0;
      padding: var(--rubise-space-5) var(--rubise-space-6);
      border-bottom: 1px solid var(--rubise-border);
      background: var(--rubise-surface);
    }
    .header-icon {
      width: 44px;
      height: 44px;
      border-radius: var(--rubise-radius-md);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
      flex: 0 0 auto;
    }
    .header-icon ha-icon { --mdc-icon-size: 24px; }
    .header-copy { min-width: 0; display: grid; gap: 2px; }
    h2, h3, p { margin: 0; }
    h2 { font: var(--rubise-font-page-title); color: var(--rubise-text); overflow-wrap: anywhere; }
    .intro {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }
    .icon-button {
      width: 38px;
      height: 38px;
      flex: 0 0 38px;
      display: inline-grid;
      place-items: center;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text-2);
      background: var(--rubise-surface);
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition), border-color var(--rubise-transition);
    }
    .icon-button ha-icon { --mdc-icon-size: 20px; }
    .icon-button:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    button:focus-visible, summary:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }

    /* ── Body ───────────────────────────────────────────────── */
    .body {
      min-width: 0;
      overflow-y: auto;
      overflow-x: hidden;
      padding: var(--rubise-space-5) var(--rubise-space-6) var(--rubise-space-6);
      overscroll-behavior: contain;
      background: var(--rubise-surface);
    }
    .toc, .related {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
    }
    .toc { margin-bottom: var(--rubise-space-4); }
    .toc button, .related button {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-height: 34px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-pill);
      padding: 6px 12px;
      color: var(--rubise-text);
      background: var(--rubise-surface-inset);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      cursor: pointer;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .toc button:hover, .related button:hover {
      border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border));
      background: color-mix(in srgb, var(--rubise-accent) 8%, var(--rubise-surface-inset));
    }
    .related button::after {
      content: "";
      display: inline-block;
      width: 6px;
      height: 6px;
      border-right: 1.5px solid var(--rubise-text-2);
      border-top: 1.5px solid var(--rubise-text-2);
      transform: rotate(45deg);
      margin-left: 2px;
    }
    .banner {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: var(--rubise-space-3);
      align-items: start;
      margin-bottom: var(--rubise-space-4);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-radius: var(--rubise-radius-sm);
      border: 1px solid color-mix(in srgb, var(--rubise-info) 30%, var(--rubise-border));
      background: var(--rubise-info-tint);
      color: var(--rubise-text);
      font: var(--rubise-font-meta);
      overflow-wrap: anywhere;
    }
    .banner ha-icon { --mdc-icon-size: 18px; color: var(--rubise-info-text); margin-top: 1px; }
    .banner.warning {
      border-color: color-mix(in srgb, var(--rubise-warning) 35%, var(--rubise-border));
      background: var(--rubise-warning-tint);
    }
    .banner.warning ha-icon { color: var(--rubise-warning-text); }
    .snapshot {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: var(--rubise-space-2);
      margin-bottom: var(--rubise-space-5);
    }
    .metric {
      min-width: 0;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
    }
    .metric-value {
      font-size: 22px;
      font-weight: 600;
      line-height: 1.15;
      color: var(--rubise-text);
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }
    .metric-label {
      margin-top: 4px;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }

    /* ── Sections ───────────────────────────────────────────── */
    details {
      min-width: 0;
      margin-bottom: var(--rubise-space-2);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface);
      overflow: hidden;
      transition: border-color var(--rubise-transition);
    }
    details[open] { border-color: color-mix(in srgb, var(--rubise-accent) 30%, var(--rubise-border)); }
    summary {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-3);
      min-width: 0;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      cursor: pointer;
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      list-style: none;
      transition: background var(--rubise-transition);
    }
    summary:hover { background: var(--rubise-surface-inset); }
    summary::-webkit-details-marker { display: none; }
    summary::before {
      content: "";
      flex: 0 0 auto;
      width: 8px;
      height: 8px;
      margin: 0 6px 0 4px;
      border-right: 2px solid var(--rubise-accent);
      border-bottom: 2px solid var(--rubise-accent);
      transform: rotate(-45deg);
      transition: transform var(--rubise-transition);
    }
    details[open] summary::before { transform: rotate(45deg); }
    .section-content {
      min-width: 0;
      padding: 0 var(--rubise-space-4) var(--rubise-space-4) 38px;
      color: var(--rubise-text-2);
      font: var(--rubise-font-body);
      overflow-wrap: anywhere;
    }
    .section-content p + p { margin-top: 10px; }
    ul, ol { margin: 10px 0 0; padding-left: 22px; }
    li + li { margin-top: 6px; }
    .example {
      margin-top: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-left: 3px solid var(--rubise-accent);
      background: var(--rubise-accent-tint);
      color: var(--rubise-text);
      border-radius: 0 var(--rubise-radius-sm) var(--rubise-radius-sm) 0;
    }
    .related-wrap {
      margin-top: var(--rubise-space-5);
      padding-top: var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border);
    }
    .related-wrap h3 { margin-bottom: var(--rubise-space-3); font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .footer-note { margin-top: var(--rubise-space-4); color: var(--rubise-text-3); font: var(--rubise-font-meta); }

    @media (max-width: 720px) {
      .backdrop { padding: 12px; place-items: stretch center; }
      .dialog { width: min(100%, calc(100vw - 24px)); max-height: calc(100vh - 24px); }
      .header { padding: var(--rubise-space-4); grid-template-columns: auto minmax(0, 1fr) auto; }
      .header-icon { width: 38px; height: 38px; }
      .body { padding: var(--rubise-space-4) var(--rubise-space-4) var(--rubise-space-5); }
      .snapshot { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .section-content { padding-left: var(--rubise-space-4); }
    }
    @media (max-width: 420px) {
      .snapshot { grid-template-columns: 1fr; }
      .toc button, .related button { width: 100%; text-align: left; border-radius: var(--rubise-radius-sm); }
    }
    @media (prefers-reduced-motion: reduce) {
      .backdrop { backdrop-filter: none; }
      details, summary, summary::before, .icon-button, .toc button, .related button { transition: none; }
    }

  `);

  connectedCallback() {
    super.connectedCallback();
    this._keydown = (event) => this._handleKeydown(event);
    window.addEventListener("keydown", this._keydown);
    this.updateComplete.then(() => this.renderRoot.querySelector(".close-button")?.focus());
  }

  firstUpdated() {
    const topic = String(this.initialTopic || "");
    const target = topic ? this.renderRoot.getElementById(`help-${topic}`) : null;
    if (!target) return;
    target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }

  disconnectedCallback() {
    window.removeEventListener("keydown", this._keydown);
    super.disconnectedCallback();
  }

  _text(key, params = {}) {
    const fullKey = String(key || "").startsWith("help.") ? String(key) : `help.${key}`;
    return (this.t || ((value) => value))(fullKey, params);
  }

  _hasText(key) {
    const fullKey = String(key || "").startsWith("help.") ? String(key) : `help.${key}`;
    return typeof this.t?.has === "function" ? this.t.has(fullKey) : false;
  }

  _close() {
    this.dispatchEvent(new CustomEvent("context-help-close", { bubbles: true, composed: true }));
  }

  _handleKeydown(event) {
    if (event.key === "Escape") {
      event.preventDefault();
      this._close();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...this.renderRoot.querySelectorAll("button, summary, [href], [tabindex]:not([tabindex='-1'])")]
      .filter((node) => !node.disabled && node.getClientRects().length);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && this.renderRoot.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && this.renderRoot.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  _scrollTo(id) {
    this.renderRoot.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  _navigate(tab, section = null) {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab, section },
    }));
    this._close();
  }

  _navigateRelated(item) {
    if (typeof item === "string") {
      this._navigate(item);
      return;
    }
    if (item?.local) {
      this.dispatchEvent(new CustomEvent("context-help-local", {
        bubbles: true,
        composed: true,
        detail: { tab: item.local },
      }));
      this._close();
      return;
    }
    if (item?.path) {
      try {
        window.history.pushState(null, "", item.path);
        window.dispatchEvent(new Event("location-changed"));
      } catch (_error) {
        this.dispatchEvent(new CustomEvent("navigate-tab", {
          bubbles: true,
          composed: true,
          detail: { tab: "overview" },
        }));
      }
      this._close();
      return;
    }
    this._navigate(item?.tab, item?.section || null);
  }

  _snapshot() {
    if (this.section === "users") {
      const users = Array.isArray(this.config?.users) ? this.config.users : [];
      return [
        [users.length, "help.users.snapshot.total"],
        [users.filter((user) => user.enabled !== false).length, "help.users.snapshot.enabled"],
        [users.filter((user) => user.temporary_access?.enabled).length, "help.users.snapshot.temporary"],
        [this.config?.security?.pin_lockout?.enabled === false ? this._text("shared.off") : this._text("shared.on"), "help.users.snapshot.lockout"],
      ];
    }
    if (this.section === "modes") {
      const modes = this.config?.modes ?? {};
      return [
        [ARM_MODES.length, "help.modes.snapshot.total"],
        [ARM_MODES.filter((mode) => modes[mode]?.enabled !== false).length, "help.modes.snapshot.enabled"],
        [visibleZoneEntries(this.config?.zones ?? {}).length, "help.modes.snapshot.zones"],
        [allKnownSensors(this.config).length, "help.modes.snapshot.sensors"],
      ];
    }
    if (this.section === "sensorAlerts") {
      const rules = Array.isArray(this.context?.rules) ? this.context.rules : [];
      const recent = Array.isArray(this.context?.recent_alerts) ? this.context.recent_alerts : [];
      const settings = this.context?.settings || {};
      return [
        [rules.length, "help.sensorAlerts.snapshot.total"],
        [rules.filter((rule) => rule?.enabled !== false).length, "help.sensorAlerts.snapshot.enabled"],
        [rules.filter((rule) => rule?.schedule?.mode === "scheduled").length, "help.sensorAlerts.snapshot.scheduled"],
        [rules.filter((rule) => rule?.enabled === false || rule?.schedule?.mode === "disabled").length, "help.sensorAlerts.snapshot.disabled"],
        [recent.length, "help.sensorAlerts.snapshot.recent"],
        [this._text(`sensorAlerts.severity.${String(settings.default_severity || "warning").toLowerCase()}`), "help.sensorAlerts.snapshot.severity"],
      ];
    }
    if (this.section === "sosDuress") {
      const sos = this.config?.security?.sos ?? {};
      const runtime = this.context ?? this.config?.security_runtime ?? {};
      const targets = sos.notification_targets ?? {};
      const settings = sos.notification_settings ?? {};
      const sources = Array.isArray(sos.trigger_sources) ? sos.trigger_sources : [];
      const targetCount = (targets.groups?.length ?? 0) + (targets.devices?.length ?? 0);
      const incidentState = runtime.sos_active
        ? this._text(`sos.status.${runtime.sos_incident_state === "acknowledged" ? "acknowledged" : "active"}`)
        : this._text("sos.status.ready");
      return [
        [sos.enabled ? this._text("shared.on") : this._text("shared.off"), "help.sosDuress.snapshot.enabled"],
        [incidentState, "help.sosDuress.snapshot.incident"],
        [targetCount, "help.sosDuress.snapshot.targets"],
        [sources.filter((source) => source?.enabled !== false).length, "help.sosDuress.snapshot.sources"],
        [this._text(`sos.repeat.${String(settings.repeat_until || "cleared")}`), "help.sosDuress.snapshot.repeat"],
        [settings.escalation_enabled ? this._text("shared.on") : this._text("shared.off"), "help.sosDuress.snapshot.escalation"],
      ];
    }
    if (this.section === "recipes") {
      const recipes = this.config?.sensor_manager?.recipes ?? {};
      const countEnabled = (items) => (Array.isArray(items) ? items : []).filter((item) => item?.enabled !== false).length;
      const smartArm = recipes.smart_arm_triggers ?? {};
      return [
        [countEnabled(recipes.alarm_schedules), "help.recipes.snapshot.alarmSchedules"],
        [countEnabled(smartArm.rules), "help.recipes.snapshot.smartArm"],
        [countEnabled(recipes.alarm_reactions), "help.recipes.snapshot.reactions"],
        [countEnabled(recipes.action_schedules), "help.recipes.snapshot.actionSchedules"],
        [countEnabled(recipes.vacation_schedules), "help.recipes.snapshot.vacationSchedules"],
        [this._text(`recipes.snapshotTabs.${this.context?.activeSection || "alarm_scheduler"}`), "help.recipes.snapshot.current"],
      ];
    }
    if (this.section === "devices") {
      const entities = this.context?.entities ?? {};
      const inputs = Array.isArray(entities.inputs) ? entities.inputs : [];
      const outputs = Array.isArray(entities.outputs) ? entities.outputs : [];
      const events = Array.isArray(entities.events) ? entities.events : [];
      const devices = this.config?.notifications?.devices;
      const notificationCount = Array.isArray(devices)
        ? devices.length
        : (devices && typeof devices === "object" ? Object.keys(devices).length : 0);
      return [
        [inputs.length, "help.devices.snapshot.inputs"],
        [outputs.length, "help.devices.snapshot.outputs"],
        [events.length, "help.devices.snapshot.events"],
        [notificationCount, "help.devices.snapshot.notifications"],
        [this._text(`devices.snapshotTabs.${this.context?.activeSection || "inputs"}`), "help.devices.snapshot.current"],
      ];
    }
    if (this.section === "cameras") {
      const cameras = Object.values(this.config?.camera_registry?.cameras || {});
      return [
        [cameras.filter(camera => camera.lifecycle === "managed").length, "help.cameras.snapshot.managed"],
        [cameras.reduce((count, camera) => count + Object.values(camera.channels || {}).filter(channel =>
          channel.alarm_enabled ?? channel.destination === "alarm_sensor").length, 0), "help.cameras.snapshot.alarm"],
        [cameras.reduce((count, camera) => count + Object.values(camera.channels || {}).filter(channel =>
          channel.alert_enabled ?? ["alert_only", "alarm_sensor"].includes(channel.destination)).length, 0), "help.cameras.snapshot.alerts"],
      ];
    }
    if (this.section === "sensors") {
      const snapshot = this.context?.snapshot || {};
      return [
        [snapshot.managed ?? 0, "help.sensors.snapshot.managed"],
        [snapshot.enabled ?? 0, "help.sensors.snapshot.enabled"],
        [snapshot.alertOnly ?? 0, "help.sensors.snapshot.alertOnly"],
        [snapshot.unassigned ?? 0, "help.sensors.snapshot.unassigned"],
        [snapshot.unmanaged ?? 0, "help.sensors.snapshot.unmanaged"],
        [snapshot.externalMappings ?? 0, "help.sensors.snapshot.externalMappings"],
      ];
    }
    const zones = visibleZoneEntries(this.config?.zones ?? {});
    const assigned = new Set(zones.flatMap(([, zone]) => zone.sensors ?? []));
    const sensors = allKnownSensors(this.config, { t: this.t });
    return [
      [zones.length, "help.zones.snapshot.named"],
      [zones.filter(([, zone]) => !(zone.sensors ?? []).length).length, "help.zones.snapshot.empty"],
      [assigned.size, "help.zones.snapshot.assigned"],
      [sensors.filter((sensor) => !assigned.has(sensor.id)).length, "help.zones.snapshot.unassigned"],
    ];
  }

  _sectionBody(sectionId) {
    const base = `${this.section}.sections.${sectionId}`;
    const bullets = [];
    for (let index = 1; index <= 10; index += 1) {
      const key = `${base}.bullet${index}`;
      if (this._hasText(key)) bullets.push(this._text(key));
    }
    const paragraph2Key = `${base}.body2`;
    const paragraph2 = this._hasText(paragraph2Key) ? this._text(paragraph2Key) : "";
    const exampleKey = `${base}.example`;
    const example = this._hasText(exampleKey) ? this._text(exampleKey) : "";
    const warningKey = `${base}.warning`;
    const warning = this._hasText(warningKey) ? this._text(warningKey) : "";
    return html`
      <p>${this._text(`${base}.body`)}</p>
      ${paragraph2 ? html`<p>${paragraph2}</p>` : ""}
      ${bullets.length ? html`<ul>${bullets.map((item) => html`<li>${item}</li>`)}</ul>` : ""}
      ${warning ? html`
        <div class="banner warning" style="margin-top:12px;margin-bottom:0">
          <ha-icon icon="mdi:alert-outline"></ha-icon><span>${warning}</span>
        </div>
      ` : ""}
      ${example ? html`<div class="example">${example}</div>` : ""}
    `;
  }

  render() {
    const section = HELP_SECTIONS[this.section] ? this.section : "users";
    const sections = HELP_SECTIONS[section];
    const titleId = `context-help-${section}-title`;
    return html`
      <div class="backdrop" @mousedown=${(event) => { if (event.target === event.currentTarget) this._close(); }}>
        <section class="dialog" role="dialog" aria-modal="true" aria-labelledby=${titleId}>
          <header class="header">
            <div class="header-icon" aria-hidden="true"><ha-icon icon=${SECTION_ICONS[section] || "mdi:help-circle-outline"}></ha-icon></div>
            <div class="header-copy">
              <h2 id=${titleId}>${this._text(`${section}.title`)}</h2>
              <p class="intro">${this._text(`${section}.intro`)}</p>
            </div>
            <button class="icon-button close-button" title=${this._text("shared.close")} aria-label=${this._text("shared.close")} @click=${this._close}>
              <ha-icon icon="mdi:close"></ha-icon>
            </button>
          </header>
          <div class="body">
            <nav class="toc" aria-label=${this._text("shared.contents")}>
              ${sections.map((id) => html`<button @click=${() => this._scrollTo(`help-${id}`)}>${this._text(`${section}.sections.${id}.title`)}</button>`)}
            </nav>
            <div class="banner">
              <ha-icon icon="mdi:information-outline"></ha-icon>
              <span>${this._text(`${section}.safetyNote`)}</span>
            </div>
            ${section === "zones" ? html`
              <div class="banner warning">
                <ha-icon icon="mdi:alert-outline"></ha-icon>
                <span>${this._text("help.zones.modeReviewWarning")}</span>
              </div>
            ` : ""}
            <div class="snapshot" aria-label=${this._text("shared.currentSnapshot")}>
              ${this._snapshot().map(([value, key]) => html`
                <div class="metric"><div class="metric-value">${value}</div><div class="metric-label">${this._text(key)}</div></div>
              `)}
            </div>
            ${sections.map((id, index) => html`
              <details id=${`help-${id}`} ?open=${index === 0}>
                <summary>${this._text(`${section}.sections.${id}.title`)}</summary>
                <div class="section-content">${this._sectionBody(id)}</div>
              </details>
            `)}
            <div class="related-wrap">
              <h3>${this._text("shared.related")}</h3>
              <div class="related">
                ${RELATED_TABS[section].map((item) => html`
                  <button @click=${() => this._navigateRelated(item)}>
                    ${typeof item === "string" ? this._text(`shared.open.${item}`) : this._text(item.label)}
                  </button>
                `)}
              </div>
              <p class="footer-note">${this._text("shared.readOnly")}</p>
            </div>
          </div>
        </section>
      </div>
    `;
  }
}

if (!customElements.get("rubise-context-help-dialog")) {
  customElements.define("rubise-context-help-dialog", RubiseContextHelpDialog);
}
