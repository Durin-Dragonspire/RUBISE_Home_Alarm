export {};

import "./rubise_button.js?v=5";
import {
  findAlarmEntityId,
  formatAlarmState,
  formatDateTime,
  formatSensorSource,
  getLit,
} from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import { formatHealthArgs, formatHealthMetricValue } from "./health_format.js?v=5";

const { LitElement, html, css } = getLit();

const STATE_TONE = {
  disarmed: "ok",
  armed_home: "info",
  armed_away: "info",
  armed_night: "info",
  armed_vacation: "info",
  armed_custom_bypass: "info",
  arming_home: "warn",
  arming_away: "warn",
  pending: "warn",
  triggered: "critical",
  sos_triggered: "critical",
};

const QUICK_LINKS = [
  { tab: "sensors", key: "sensors", icon: "mdi:motion-sensor" },
  { tab: "sensor_alerts", key: "sensorAlerts", icon: "mdi:alert-circle-outline" },
  { tab: "notifications", key: "notifications", icon: "mdi:bell-outline" },
  { tab: "rf_bridge", key: "rfBridge", icon: "mdi:radio-tower" },
  { tab: "esphome_manager", key: "esphomeManager", icon: "mdi:chip" },
  { tab: "recipes", key: "recipes", icon: "mdi:auto-fix" },
  { tab: "alarm_card", key: "alarmCard", icon: "mdi:credit-card-outline" },
];

const OVERVIEW_HEALTH_CATEGORIES = ["core_protection", "communications", "automation"];
const OVERVIEW_HEALTH_PRIORITY = {
  core_protection: ["protection_coverage", "sensors", "sos_duress"],
  communications: ["notifications", "esphome", "mqtt", "rf_bridge"],
  automation: ["recipes", "sensor_alerts", "phone_departure", "capability_registry"],
};
const DISMISSED_HEALTH_STORAGE_KEY = "rubise_home_alarm.overview.dismissed_health.v1";

function countObject(value) {
  return value && typeof value === "object" ? Object.keys(value).length : 0;
}

function countList(value) {
  return Array.isArray(value) ? value.length : 0;
}

function titleCase(value) {
  return String(value || "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function stableSerialize(value) {
  if (Array.isArray(value)) return value.map(stableSerialize);
  if (!value || typeof value !== "object") return value;
  return Object.keys(value).sort().reduce((result, key) => {
    result[key] = stableSerialize(value[key]);
    return result;
  }, {});
}

function shortFingerprint(value) {
  const text = JSON.stringify(stableSerialize(value));
  let hash = 2166136261;
  for (let index = 0; index < text.length; index += 1) {
    hash ^= text.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

class HomeAlarmOverview extends LitElement {
  static properties = {
    hass:                    { attribute: false },
    config:                  { attribute: false },
    t:                       { attribute: false },
    language:                { attribute: false },
    clockFormat:             { attribute: false },
    supportedPanelLanguages: { attribute: false },
    initialStatus:            { attribute: false },
    initialStatusPromise:     { attribute: false },
    _cardStatus:             { state: true },
    _cardStatusLoaded:       { state: true },
    _cardStatusLoading:      { state: true },
    _setupPromptDismissedLocal: { state: true },
    _dismissedHealthIssues:    { state: true },
    _healthState:              { state: true },
  };

  static styles = rubiseStyles(css`
    :host {
      display: block;
    }

    ha-card {
      margin-bottom: 0;
      overflow: hidden;
      border-radius: var(--rubise-radius-lg);
    }

    .overview-shell {
      display: flex;
      flex-direction: column;
      gap: var(--rubise-space-4);
    }

    /* ── Hero ───────────────────────────────────────────────── */
    .status-hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-5) var(--rubise-space-6);
      align-items: center;
      background:
        radial-gradient(120% 140% at 100% 0%, var(--rubise-accent-tint) 0%, transparent 55%),
        var(--rubise-surface);
    }

    .hero-main {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: var(--rubise-space-2);
    }

    .eyebrow {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }

    .state-line {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-3);
      flex-wrap: wrap;
      min-width: 0;
    }

    .state-pill,
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      border-radius: var(--rubise-radius-pill);
      font-size: 12px;
      font-weight: 600;
      line-height: 1;
      white-space: nowrap;
    }

    .state-pill {
      padding: 8px 12px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-on-accent);
      background: var(--rubise-text-2);
    }
    .state-pill.ok { background: var(--rubise-success); }
    .state-pill.info { background: var(--rubise-accent); }
    .state-pill.warn { background: var(--rubise-warning); }
    .state-pill.critical { background: var(--rubise-danger); }

    .status-pill {
      padding: 6px 10px;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      align-self: flex-start;
    }
    .status-pill.ok { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .status-pill.info { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .status-pill.warn { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .status-pill.critical { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }

    .hero-title {
      font-size: 24px;
      font-weight: 600;
      line-height: 1.15;
      letter-spacing: -0.01em;
      color: var(--rubise-text);
      overflow-wrap: anywhere;
    }

    .hero-subtitle {
      font: var(--rubise-font-body);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
      max-width: 60ch;
    }

    .last-activity {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      font-size: 13px;
      min-width: 0;
      margin-top: 2px;
    }

    .last-activity ha-icon {
      --mdc-icon-size: 18px;
      color: var(--rubise-accent-text);
      flex: 0 0 auto;
    }

    .last-activity span {
      min-width: 0;
      overflow-wrap: anywhere;
    }

    .hero-actions,
    .quick-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
      justify-content: flex-end;
    }

    .hero-actions { flex-direction: column; align-items: stretch; }
    .hero-actions rubise-button { --mdc-button-horizontal-padding: 14px; }

    /* ── Setup prompt ───────────────────────────────────────── */
    .setup-prompt {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: var(--rubise-space-3) var(--rubise-space-4);
      align-items: center;
      padding: var(--rubise-space-4) var(--rubise-space-5);
      min-width: 0;
      border-left: 3px solid var(--rubise-accent);
    }

    .setup-prompt-icon {
      width: 40px;
      height: 40px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
      flex: 0 0 auto;
    }

    .setup-prompt-icon ha-icon {
      --mdc-icon-size: 22px;
    }

    .setup-prompt-copy { min-width: 0; display: grid; gap: 2px; }

    .setup-prompt-title {
      font: var(--rubise-font-card-title);
      font-size: 15px;
      color: var(--rubise-text);
    }

    .setup-prompt-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
      justify-content: flex-end;
    }

    /* ── Section cards ──────────────────────────────────────── */
    .section-card {
      padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5);
      display: grid;
      gap: var(--rubise-space-4);
    }

    .section-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      min-width: 0;
    }

    .section-header > div:first-child { min-width: 0; display: grid; gap: 2px; }

    .section-title {
      font: var(--rubise-font-card-title);
      color: var(--rubise-text);
    }

    .section-description {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }

    .section-header-action {
      display: flex;
      justify-content: flex-end;
      flex: 0 0 auto;
    }

    /* ── Health ─────────────────────────────────────────────── */
    .health-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--rubise-space-3);
    }

    .health-categories {
      display: flex;
      flex-direction: column;
      gap: var(--rubise-space-4);
    }

    .health-category-title {
      margin: 0 0 var(--rubise-space-2);
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }

    .health-details {
      border-top: 1px solid var(--rubise-border);
      padding-top: var(--rubise-space-3);
    }

    .health-details summary {
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 10px;
      margin-bottom: var(--rubise-space-3);
      border-radius: var(--rubise-radius-xs);
      color: var(--rubise-text-2);
      font-size: 13px;
      font-weight: 600;
      list-style: none;
    }
    .health-details summary::-webkit-details-marker { display: none; }
    .health-details summary::before {
      content: "";
      width: 6px;
      height: 6px;
      border-right: 2px solid currentColor;
      border-bottom: 2px solid currentColor;
      transform: rotate(-45deg);
      transition: transform var(--rubise-transition);
      margin-right: 2px;
    }
    .health-details[open] summary::before { transform: rotate(45deg); }
    .health-details summary:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }

    .health-category-empty {
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      padding: 2px 0;
    }

    .health-card,
    .attention-item,
    .activity-row {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }

    .health-card {
      padding: var(--rubise-space-4);
      cursor: pointer;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: var(--rubise-space-3);
    }

    .health-card:hover,
    .attention-item:hover,
    .activity-row.clickable:hover,
    .shortcut-chip:hover {
      border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border));
      background: color-mix(in srgb, var(--rubise-accent) 6%, var(--rubise-surface-inset));
    }

    .health-card:focus-visible,
    .attention-item:focus-visible,
    .activity-row.clickable:focus-visible,
    .shortcut-chip:focus-visible {
      outline: none;
      box-shadow: var(--rubise-focus-ring);
    }

    .health-header {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-3);
      min-width: 0;
    }

    .health-icon,
    .attention-icon,
    .activity-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }

    .health-icon ha-icon,
    .attention-icon ha-icon,
    .activity-icon ha-icon {
      --mdc-icon-size: 20px;
    }

    .health-copy,
    .attention-copy,
    .activity-copy {
      min-width: 0;
      flex: 1;
      display: grid;
      gap: 2px;
    }

    .health-title,
    .attention-title,
    .activity-title {
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      overflow-wrap: anywhere;
    }

    .health-subtitle,
    .attention-description,
    .activity-meta {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }

    .attention-details {
      display: flex;
      flex-direction: column;
      gap: 3px;
      margin-top: 6px;
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }

    .attention-detail strong {
      color: var(--rubise-text);
      font-weight: 600;
    }

    .metric-row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--rubise-space-2);
    }

    .metric {
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      border: 1px solid var(--rubise-border-soft);
      min-width: 0;
    }

    .metric-value {
      font-size: 20px;
      font-weight: 600;
      line-height: 1.15;
      color: var(--rubise-text);
      font-variant-numeric: tabular-nums;
    }

    .metric-label {
      margin-top: 3px;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      color: var(--rubise-text-2);
      text-transform: uppercase;
      overflow-wrap: anywhere;
    }

    /* ── Attention & activity lists ─────────────────────────── */
    .attention-list,
    .activity-list {
      display: flex;
      flex-direction: column;
      gap: var(--rubise-space-2);
    }

    .attention-item,
    .activity-row {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      cursor: pointer;
      min-width: 0;
    }

    .attention-item.info .attention-icon {
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }

    .attention-item.warning .attention-icon {
      color: var(--rubise-warning-text);
      background: var(--rubise-warning-tint);
    }

    .attention-item.critical .attention-icon {
      color: var(--rubise-danger-text);
      background: var(--rubise-danger-tint);
    }

    .attention-action {
      color: var(--rubise-accent-text);
      font-size: 12px;
      font-weight: 600;
      white-space: nowrap;
    }

    .attention-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--rubise-space-1);
      flex-wrap: wrap;
    }

    .attention-actions rubise-button {
      --mdc-button-horizontal-padding: 10px;
    }

    .attention-actions ha-icon,
    .section-header-action ha-icon,
    .hero-actions ha-icon {
      --mdc-icon-size: 17px;
    }

    .activity-time {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      white-space: nowrap;
      align-self: start;
      font-variant-numeric: tabular-nums;
    }

    .empty-state {
      padding: var(--rubise-space-4);
      border: 1px dashed var(--rubise-border);
      border-radius: var(--rubise-radius-md);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      font-size: 13px;
    }

    /* ── Quick actions ──────────────────────────────────────── */
    .quick-actions { justify-content: flex-start; }

    .shortcut-chip {
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 14px 8px 11px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }

    .shortcut-chip ha-icon {
      --mdc-icon-size: 17px;
      color: var(--rubise-accent-text);
    }

    @media (max-width: 900px) {
      .health-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 720px) {
      .status-hero {
        grid-template-columns: 1fr;
        padding: var(--rubise-space-5);
      }

      .setup-prompt {
        grid-template-columns: auto minmax(0, 1fr);
      }

      .setup-prompt-actions {
        grid-column: 1 / -1;
        justify-content: flex-start;
      }

      .hero-actions {
        flex-direction: row;
        justify-content: flex-start;
      }

      .attention-item,
      .activity-row {
        grid-template-columns: auto minmax(0, 1fr);
      }

      .attention-action,
      .attention-actions,
      .activity-time {
        grid-column: 2;
        justify-self: start;
      }
    }

    @media (max-width: 520px) {
      .status-hero,
      .section-card,
      .setup-prompt {
        padding-left: var(--rubise-space-4);
        padding-right: var(--rubise-space-4);
      }

      .hero-title { font-size: 21px; }

      .health-grid {
        grid-template-columns: 1fr;
      }

      .metric-row {
        grid-template-columns: 1fr 1fr;
      }

      .hero-actions rubise-button,
      .quick-actions rubise-button {
        flex: 1 1 150px;
      }
    }

  `);

  constructor() {
    super();
    this._cardStatus = null;
    this._cardStatusLoaded = false;
    this._cardStatusLoading = false;
    this._healthState = {
      status: "uninitialized",
      snapshot: null,
      revision: null,
      receivedAt: null,
      stale: false,
      error: null,
    };
    this._setupPromptDismissedLocal = false;
    this._dismissedHealthIssues = this._loadDismissedHealthIssues();
    this._statusRefreshTimer = null;
    this._eventUnsubs = [];
    this._statusSubscriptionPromise = null;
    this._statusSubscriptionGeneration = 0;
    this._statusConnection = null;
    this._statusRequestGeneration = 0;
    this._statusRefreshQueued = false;
    this._lastHealthRuntimeFingerprint = "";
    this._healthBootstrapProbeDone = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._adoptCardStatus(this.initialStatus, { notify: false });
    this._subscribeStatusEvents();
    if (!this._cardStatusLoaded && !this._cardStatusLoading && this.hass) {
      this._loadCardStatus();
    }
    // Status events are missed while another tab is open, so the cached status
    // may be old. Show it at once, then ask the server.
    if (this._cardStatus) this._scheduleStatusRefresh();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._statusSubscriptionGeneration += 1;
    this._statusRequestGeneration += 1;
    this._statusSubscriptionPromise = null;
    this._statusConnection = null;
    this._statusRefreshQueued = false;
    this._cardStatusLoading = false;
    clearTimeout(this._statusRefreshTimer);
    this._statusRefreshTimer = null;
    for (const unsubscribe of this._eventUnsubs.splice(0)) {
      try { unsubscribe?.(); } catch (_err) { /* connection already closed */ }
    }
  }

  updated(changed) {
    if (changed.has("initialStatus")) {
      this._adoptCardStatus(this.initialStatus, { notify: false });
    }
    if (changed.has("hass") && this.hass) {
      if (this._statusConnection && this._statusConnection !== this.hass.connection) {
        this._statusSubscriptionGeneration += 1;
        for (const unsubscribe of this._eventUnsubs.splice(0)) {
          try { unsubscribe?.(); } catch (_err) { /* old connection closed */ }
        }
        this._statusSubscriptionPromise = null;
        this._statusConnection = null;
        this._statusRequestGeneration += 1;
        this._cardStatusLoading = false;
        this._scheduleStatusRefresh();
      }
      if (!this._cardStatusLoaded && !this._cardStatusLoading) {
        this._loadCardStatus();
      } else {
        const fingerprint = this._runtimeHealthFingerprint();
        if (fingerprint !== this._lastHealthRuntimeFingerprint) {
          this._lastHealthRuntimeFingerprint = fingerprint;
          this._scheduleStatusRefresh();
        }
      }
      if (!this._eventUnsubs.length) this._subscribeStatusEvents();
    }
    if (changed.has("config") && changed.get("config") && this._cardStatusLoaded) {
      this._scheduleStatusRefresh();
    }
  }

  async _subscribeStatusEvents() {
    const connection = this.hass?.connection;
    if (!connection?.subscribeEvents || this._eventUnsubs.length) return null;
    if (this._statusSubscriptionPromise) return this._statusSubscriptionPromise;
    this._statusConnection = connection;
    const generation = ++this._statusSubscriptionGeneration;
    const task = (async () => {
      const subscriptions = [];
      for (const eventType of ["home_alarm_card_update", "home_alarm_system_health_changed"]) {
        try {
          const unsubscribe = await connection.subscribeEvents(
          (event) => {
            if (eventType === "home_alarm_system_health_changed") {
              const revision = Number(event?.data?.revision || 0);
              if (revision && revision <= Number(this._cardStatus?.system_health?.revision || 0)) return;
            }
            this._scheduleStatusRefresh();
          },
          eventType,
          );
          if (typeof unsubscribe === "function") subscriptions.push(unsubscribe);
        } catch (_err) {
          // Config and focused entity fingerprints remain a safe fallback.
        }
      }
      if (
        generation !== this._statusSubscriptionGeneration
        || this._statusConnection !== connection
        || !this.isConnected
      ) {
        subscriptions.forEach(unsubscribe => {
          try { unsubscribe(); } catch (_err) { /* connection already closed */ }
        });
        return null;
      }
      this._eventUnsubs.push(...subscriptions);
      return subscriptions;
    })().finally(() => {
      if (this._statusSubscriptionPromise === task) this._statusSubscriptionPromise = null;
    });
    this._statusSubscriptionPromise = task;
    return task;
  }

  _runtimeHealthFingerprint() {
    const alarmId = this._cardStatus?.entity_id || findAlarmEntityId(this.hass);
    const parts = [this.hass?.states?.[alarmId]?.state || "unknown"];
    const devices = this.config?.notifications?.devices || {};
    for (const [targetId, target] of Object.entries(devices)) {
      if (target?.enabled !== true || target?.lifecycle_state === "excluded") continue;
      const entityId = target?.entity_id;
      parts.push(`${targetId}:${entityId ? (this.hass?.states?.[entityId]?.state || "missing") : (target?.available ?? "unknown")}`);
    }
    return parts.sort().join("|");
  }

  _scheduleStatusRefresh(delay = 250) {
    clearTimeout(this._statusRefreshTimer);
    this._statusRefreshTimer = setTimeout(() => {
      this._statusRefreshTimer = null;
      this._loadCardStatus(true);
    }, delay);
  }

  _validHealthSnapshot(snapshot) {
    return Boolean(snapshot && typeof snapshot === "object" && Array.isArray(snapshot.providers));
  }

  _adoptCardStatus(next, { notify = true } = {}) {
    if (!next || typeof next !== "object") return false;
    const currentHealth = this._healthState.snapshot;
    const nextHealth = this._validHealthSnapshot(next.system_health) ? next.system_health : null;
    const currentRevision = Number(this._healthState.revision || 0);
    const nextRevision = Number(nextHealth?.revision || 0);
    const acceptedHealth = nextHealth && nextRevision >= currentRevision ? nextHealth : currentHealth;
    this._cardStatus = acceptedHealth ? { ...next, system_health: acceptedHealth } : next;
    if (acceptedHealth) {
      this._healthState = {
        status: "ready",
        snapshot: acceptedHealth,
        revision: Number(acceptedHealth.revision || 0),
        receivedAt: Date.now(),
        stale: false,
        error: null,
      };
    }
    this._lastHealthRuntimeFingerprint = this._runtimeHealthFingerprint();
    if (notify) {
      this.dispatchEvent(new CustomEvent("overview-status-update", {
        detail: { status: this._cardStatus },
        bubbles: true,
        composed: true,
      }));
    }
    return true;
  }

  async _loadCardStatus(force = false) {
    if (!this.hass) return;
    if (this._cardStatusLoading) {
      if (force) this._statusRefreshQueued = true;
      return;
    }
    if (this._cardStatusLoaded && !force) return;
    const hass = this.hass;
    const connection = hass.connection;
    const generation = ++this._statusRequestGeneration;
    this._cardStatusLoading = true;
    if (this._healthState.snapshot) {
      this._healthState = { ...this._healthState, status: "refreshing", stale: true, error: null };
    }
    try {
      let next = force ? null : (this.initialStatus || null);
      if (!force && this.initialStatusPromise) {
        next = next || await this.initialStatusPromise;
      }
      if (next) this._adoptCardStatus(next);
      if (force || !this._validHealthSnapshot(next?.system_health)) {
        next = await hass.callApi("GET", "home_alarm/card/status");
      }
      if (
        generation !== this._statusRequestGeneration
        || !this.isConnected
        || this.hass?.connection !== connection
      ) return;
      this._adoptCardStatus(next);
      if (!this._healthState.snapshot && !this._healthBootstrapProbeDone) {
        this._healthBootstrapProbeDone = true;
        this._scheduleStatusRefresh(750);
      }
    } catch (_err) {
      if (generation !== this._statusRequestGeneration || !this.isConnected) return;
      // Preserve the last known snapshot during a transient reconnect.
      if (!this._cardStatus) this._cardStatus = null;
      this._healthState = {
        ...this._healthState,
        status: "failed",
        stale: Boolean(this._healthState.snapshot),
        error: "status_unavailable",
      };
    } finally {
      if (generation === this._statusRequestGeneration) {
        this._cardStatusLoaded = true;
        this._cardStatusLoading = false;
        if (this._statusRefreshQueued && this.isConnected) {
          this._statusRefreshQueued = false;
          this._scheduleStatusRefresh();
        }
      }
    }
  }
  get _state() {
    return this._cardStatus?.state || this.config?.state || "unknown";
  }

  _t(key, vars) {
    const t = this.t || ((keyPath) => keyPath);
    return t(key, vars);
  }

  _localized(key, vars = {}, fallback = "") {
    const value = this._t(key, vars);
    return value && value !== key ? value : (fallback || titleCase(String(key).split(".").pop()));
  }

  _loadDismissedHealthIssues() {
    if (typeof window === "undefined") return {};
    try {
      const parsed = JSON.parse(window.localStorage.getItem(DISMISSED_HEALTH_STORAGE_KEY) || "{}");
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
    } catch (_error) {
      return {};
    }
  }

  _saveDismissedHealthIssues(next) {
    this._dismissedHealthIssues = { ...next };
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(DISMISSED_HEALTH_STORAGE_KEY, JSON.stringify(this._dismissedHealthIssues));
    } catch (_error) {
      // Private browsing or storage policy can make localStorage unavailable.
    }
  }

  _providerForIssue(issue) {
    return (this._healthSnapshot()?.all_providers || []).find(
      (provider) => (provider.issues || []).some((candidate) => candidate.issue_id === issue.issue_id),
    ) || null;
  }

  _issueFingerprint(issue, provider = this._providerForIssue(issue)) {
    return shortFingerprint({
      issue: {
        issue_id: issue.issue_id,
        severity: issue.severity,
        title_key: issue.title_key,
        title_args: issue.title_args,
        description_key: issue.description_key,
        description_args: issue.description_args,
        impact_key: issue.impact_key,
        impact_args: issue.impact_args,
        action: issue.action,
      },
      provider: provider ? {
        health_id: provider.health_id,
        state: provider.state,
        enabled: provider.enabled,
        relevant: provider.relevant,
        summary_args: provider.summary_args,
        metrics: provider.metrics,
      } : null,
    });
  }

  _dismissHealthIssue(item, event) {
    event?.stopPropagation();
    this._saveDismissedHealthIssues({
      ...this._dismissedHealthIssues,
      [item.issueId]: item.fingerprint,
    });
  }

  _showDismissedHealthIssues(event) {
    event?.stopPropagation();
    this._saveDismissedHealthIssues({});
  }

  _navigate(tab, action = null, targetId = null) {
    const detail = { tab, action, targetId };
    if (typeof action === "string" && action && action !== "guided_test") {
      detail.section = action;
    }
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      detail,
      bubbles: true,
      composed: true,
    }));
  }

  _navigateHealthAction(action = {}) {
    this._navigate(action.panel || "system", action.section || null, action.target_id || null);
  }
  _historyAvailable() {
    return this.config?.ui?.history_tab_enabled === true || this.config?.ui_panels?.history_panel_enabled === true;
  }

  _enableHistory() {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail: { section: "ui", data: { history_tab_enabled: true }, flushNow: true },
    }));
  }

  _openHistory() {
    if (this.config?.ui?.history_tab_enabled === true) return this._navigate("history");
    if (typeof window === "undefined") return;
    window.history.pushState(null, "", "/alarm-history");
    window.dispatchEvent(new Event("location-changed"));
  }

  _openSetupWizard() {
    this.dispatchEvent(new CustomEvent("open-setup-wizard", {
      bubbles: true,
      composed: true,
    }));
  }

  async _dismissSetupWizardPrompt() {
    this._setupPromptDismissedLocal = true;
    try {
      await this.hass?.callApi("POST", "home_alarm/setup_wizard/dismiss", {});
      this.dispatchEvent(new CustomEvent("setup-wizard-dismissed", {
        bubbles: true,
        composed: true,
      }));
    } catch (_err) {
      this._setupPromptDismissedLocal = false;
    }
  }

  _showSetupPrompt() {
    const setup = this.config?.setup_wizard || {};
    return !this._setupPromptDismissedLocal && !setup.completed_at && !setup.dismissed_at;
  }

  _hiddenTabs() {
    const hidden = this.config?.ui?.hidden_tabs;
    return new Set(Array.isArray(hidden) ? hidden : []);
  }

  _isTabVisible(tab) {
    return tab === "overview" || tab === "system" || !this._hiddenTabs().has(tab);
  }

  _availableQuickLinks() {
    return QUICK_LINKS.filter((link) => {
      if (!this._isTabVisible(link.tab)) return false;
      if (link.tab === "rf_bridge") return this._hasRfBridgeData();
      if (link.tab === "esphome_manager") return this._hasEspHomeData();
      return true;
    });
  }

  _countLabel(key, count) {
    return this._t(key, { count });
  }

  _hasRfBridgeData() {
    const rf = this.config?.rf_bridge;
    if (!rf || typeof rf !== "object") return false;
    return Boolean(
      rf.enabled ||
      rf.integrated_runtime_active ||
      rf.paired_sensor_count ||
      rf.stored_burst_count ||
      countObject(rf.paired_sensors)
    );
  }

  _hasEspHomeData() {
    const manager = this.config?.esphome_manager;
    if (!manager || typeof manager !== "object") return false;
    return Boolean(countObject(manager.devices) || countList(manager.modules));
  }

  _formatActivityTime(value) {
    if (!value) return this._t("overview.activity.unknownTime");
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return this._t("overview.activity.unknownTime");
    const diffSeconds = Math.max(0, Math.round((Date.now() - date.getTime()) / 1000));
    if (diffSeconds < 60) return this._t("overview.activity.justNow");
    const minutes = Math.floor(diffSeconds / 60);
    if (minutes < 60) return this._t("overview.activity.minutesAgo", { count: minutes });
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return this._t("overview.activity.hoursAgo", { count: hours });
    return formatDateTime(value, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      fallback: this._t("overview.activity.unknownTime"),
    });
  }

  _sensorSourceLabel(item) {
    const sensorId = item?.sensor_id;
    const managed = sensorId ? this.config?.sensor_manager?.sensors?.[sensorId] : null;
    if (managed) return formatSensorSource(managed, this.t);
    return titleCase(item?.source || item?.type || item?.event || "");
  }

  _activityRows() {
    const recent = this._cardStatus?.recent_sensors;
    return Array.isArray(recent) ? recent.slice(0, 5) : [];
  }

  _lastActivity() {
    return this._activityRows()[0] || null;
  }

  _stateSubtitle() {
    const state = this._state;
    const timers = this._cardStatus?.timers ?? {};
    const remaining = Number(timers.remaining || 0);
    const triggerSensor = this._cardStatus?.trigger?.sensors?.[0];
    if (state === "triggered") {
      return triggerSensor?.name
        ? this._t("overview.hero.triggeredBy", { sensor: triggerSensor.name })
        : this._t("overview.hero.triggered");
    }
    if (timers.kind === "exit_delay" && remaining > 0) {
      return this._t("overview.hero.exitDelay", { seconds: remaining });
    }
    if (timers.kind === "entry_delay" && remaining > 0) {
      return this._t("overview.hero.entryDelay", { seconds: remaining });
    }
    if (state === "pending" || String(state).startsWith("arming_")) {
      return this._t("overview.hero.pending");
    }
    if (state === "disarmed") return this._t("overview.hero.ready");
    if (String(state).startsWith("armed_")) return this._t("overview.hero.protected");
    return this._t("overview.hero.waiting");
  }

  _healthSnapshot() {
    return this._healthState.snapshot;
  }

  _providerTone(provider) {
    return ({ ok: "ok", info: "info", warning: "warn", critical: "critical", unknown: "neutral" })[provider?.severity] || "neutral";
  }

  _providerTitle(provider) {
    return this._localized(
      `overview.registry.providers.${provider.health_id}`,
      {},
      titleCase(provider.health_id),
    );
  }

  _healthSummary(provider) {
    return this._localized(
      provider.summary_key || "overview.registry.summary.unknown",
      formatHealthArgs(provider.summary_args, (key, vars, fallback) => this._localized(key, vars, fallback), this._t.bind(this)),
      this._localized("overview.registry.summary.unknown", {}, "Health is currently unknown"),
    );
  }

  _healthEvidenceReason(issue) {
    const evidence = issue?.evidence;
    if (!evidence || typeof evidence !== "object") return "";
    // evidence.source is an internal code; the provider name is translated.
    const source = evidence.provider ? this._providerTitle({ health_id: evidence.provider }) : "";
    const observed = evidence.latest_observed_at
      ? formatDateTime(evidence.latest_observed_at, {
        language: this.language,
        clockFormat: this.clockFormat,
        timeZone: this.hass?.config?.time_zone,
        fallback: "",
      })
      : "";
    const confirmations = Number(evidence.confirmation_count || 0);
    return [source, observed, confirmations > 1 ? `${confirmations}/2` : ""]
      .filter(Boolean)
      .join(" | ");
  }

  _issueArgs(args) {
    const values = { ...(args || {}) };
    // Notification rule keys are shown with their notification event label.
    if (values.rule) values.rule = this._localized(`notifications.eventTypes.${values.rule}`, {}, String(values.rule));
    return values;
  }

  _attentionItems(includeDismissed = false) {
    return (this._healthSnapshot()?.issues || []).map((issue) => {
      const provider = this._providerForIssue(issue);
      const fingerprint = this._issueFingerprint(issue, provider);
      return {
        issueId: issue.issue_id,
        fingerprint,
        dismissed: this._dismissedHealthIssues?.[issue.issue_id] === fingerprint,
        severity: issue.severity === "warning" ? "warning" : (issue.severity || "info"),
        icon: provider?.icon || (issue.severity === "critical" ? "mdi:alert-octagon-outline" : "mdi:alert-circle-outline"),
        title: this._localized(issue.title_key, this._issueArgs(issue.title_args), titleCase(issue.issue_id)),
        description: this._localized(issue.description_key, this._issueArgs(issue.description_args), provider ? this._providerTitle(provider) : ""),
        reason: this._healthEvidenceReason(issue),
        impact: this._localized(issue.impact_key, this._issueArgs(issue.impact_args), ""),
        action: this._localized("overview.registry.openConfiguration", {}, "Review configuration"),
        healthAction: issue.action || { panel: "system", section: "system_health" },
      };
    }).filter((item) => includeDismissed || !item.dismissed);
  }

  _healthCards(providers = this._healthSnapshot()?.providers || []) {
    return providers.map((provider) => ({
      healthId: provider.health_id,
      category: provider.category,
      icon: provider.icon || "mdi:shield-check-outline",
      title: this._providerTitle(provider),
      subtitle: this._healthSummary(provider),
      tone: this._providerTone(provider),
      state: provider.state,
      enabled: provider.enabled,
      relevant: provider.relevant,
      metrics: (provider.metrics || []).map((metric) => ({
        value: formatHealthMetricValue(
          metric.key,
          metric.value,
          (key, vars, fallback) => this._localized(key, vars, fallback),
          this._t.bind(this),
        ),
        label: this._localized(`overview.registry.metrics.${metric.key}`, {}, titleCase(metric.key)),
      })),
      action: provider.action || { panel: "system", section: "system_health" },
    }));
  }
  _renderHero() {
    const state = this._state;
    const tone = STATE_TONE[state] || "neutral";
    const stateLabel = formatAlarmState(state, this.t);
    const lastActivity = this._lastActivity();
    const isBootstrap = this.config?.__overview_bootstrap === true;
    return html`
      <ha-card>
        <div class="status-hero">
          <div class="hero-main">
            <div class="eyebrow">${this._t("overview.hero.title")}</div>
            <div class="state-line">
              <span class="state-pill ${tone}">
                <ha-icon icon="mdi:shield-home-outline" style="--mdc-icon-size:15px"></ha-icon>
                ${stateLabel}
              </span>
              <span class="hero-title">${this._stateSubtitle()}</span>
            </div>
            <div class="hero-subtitle">${this._t("overview.hero.description")}</div>
            <div class="last-activity">
              <ha-icon icon="mdi:history"></ha-icon>
              <span>
                ${lastActivity
                  ? this._t("overview.hero.lastActivity", {
                      sensor: lastActivity.name || lastActivity.sensor_id || this._t("common.unknown"),
                      time: this._formatActivityTime(lastActivity.ts || lastActivity.last_changed),
                    })
                  : this._t("overview.hero.noActivity")}
              </span>
            </div>
          </div>
          <div class="hero-actions">
            ${this._isTabVisible("alarm_card") ? html`
              <rubise-button outlined @click=${() => this._navigate("alarm_card")}>
                <ha-icon slot="icon" icon="mdi:shield-home-outline"></ha-icon>
                ${this._t("overview.actions.openAlarmCard")}
              </rubise-button>
            ` : ""}
            ${isBootstrap ? "" : this._historyAvailable() ? html`
              <rubise-button outlined @click=${this._openHistory}>
                <ha-icon slot="icon" icon="mdi:history"></ha-icon>
                ${this._t("overview.actions.openHistory")}
              </rubise-button>
            ` : html`
              <rubise-button outlined @click=${this._enableHistory}>
                <ha-icon slot="icon" icon="mdi:history"></ha-icon>
                ${this._t("overview.actions.enableHistory")}
              </rubise-button>
            `}
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderSetupPrompt() {
    if (!this._showSetupPrompt()) return "";
    return html`
      <ha-card>
        <div class="setup-prompt">
          <div class="setup-prompt-icon">
            <ha-icon icon="mdi:clipboard-check-outline"></ha-icon>
          </div>
          <div class="setup-prompt-copy">
            <div class="setup-prompt-title">${this._t("setupWizard.overviewPrompt.title")}</div>
            <div class="section-description">${this._t("setupWizard.overviewPrompt.description")}</div>
          </div>
          <div class="setup-prompt-actions">
            <rubise-button raised @click=${this._openSetupWizard}>
              ${this._t("setupWizard.overviewPrompt.start")}
            </rubise-button>
            <rubise-button outlined @click=${this._dismissSetupWizardPrompt}>
              ${this._t("setupWizard.overviewPrompt.dismiss")}
            </rubise-button>
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderHealthCard(card) {
    return html`
      <div
        class="health-card"
        role="button"
        tabindex="0"
        @click=${() => this._navigateHealthAction(card.action)}
        @keydown=${(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            this._navigateHealthAction(card.action);
          }
        }}
      >
        <div class="health-header">
          <div class="health-icon"><ha-icon icon=${card.icon}></ha-icon></div>
          <div class="health-copy">
            <div class="health-title">${card.title}</div>
            <div class="health-subtitle">${card.subtitle}</div>
          </div>
        </div>
        <span class="status-pill ${card.tone || ""}">
          ${this._localized(`overview.registry.states.${card.state || "unknown"}`, {}, titleCase(card.state))}
        </span>
        <div class="metric-row">
          ${card.metrics.map((metric) => html`
            <div class="metric">
              <div class="metric-value">${metric.value}</div>
              <div class="metric-label">${metric.label}</div>
            </div>
          `)}
        </div>
      </div>
    `;
  }

  _renderHealth() {
    const snapshot = this._healthSnapshot();
    if (!snapshot) {
      if (this._healthState.status !== "failed") return "";
      return html`
        <ha-card>
          <div class="section-card">
            <div class="section-header">
              <div>
                <div class="section-title">${this._t("overview.health.title")}</div>
                <div class="section-description">${this._t("common.unavailable")}</div>
              </div>
              <ha-button size="s" @click=${() => this._loadCardStatus(true)}>${this._t("common.retry")}</ha-button>
            </div>
          </div>
        </ha-card>
      `;
    }
    const visibleCards = this._healthCards(snapshot.providers || []);
    const detailCandidates = this._healthCards(snapshot.all_providers || snapshot.providers || []);
    if (!detailCandidates.length) return "";

    const mainCards = [];
    for (const category of OVERVIEW_HEALTH_CATEGORIES) {
      const candidates = visibleCards.filter(
        (card) => card.category === category
          && card.state !== "disabled"
          && card.state !== "not_configured"
          && (card.relevant !== false || ["critical", "warn", "neutral"].includes(card.tone)),
      );
      const priority = OVERVIEW_HEALTH_PRIORITY[category] || [];
      candidates.sort((left, right) => {
        const leftIndex = priority.indexOf(left.healthId);
        const rightIndex = priority.indexOf(right.healthId);
        return (leftIndex < 0 ? 999 : leftIndex) - (rightIndex < 0 ? 999 : rightIndex);
      });
      mainCards.push(...candidates.slice(0, 3));
    }
    const mainIds = new Set(mainCards.map((card) => card.healthId));
    const detailCards = detailCandidates.filter((card) => !mainIds.has(card.healthId));

    const renderGroups = (items, categories, showEmpty = false) => html`
      <div class="health-categories">
        ${categories.map((category) => {
          const group = items.filter((card) => card.category === category);
          if (!group.length && !showEmpty) return "";
          return html`
            <section aria-labelledby=${`health-category-${category}`}>
              <h3 id=${`health-category-${category}`} class="health-category-title">
                ${this._localized(`overview.registry.categories.${category}`, {}, titleCase(category))}
              </h3>
              ${group.length
                ? html`<div class="health-grid">${group.map((card) => this._renderHealthCard(card))}</div>`
                : html`<div class="health-category-empty">${this._localized("overview.registry.noConfigured", {}, "No configured systems")}</div>`}
            </section>
          `;
        })}
      </div>
    `;
    return html`
      <ha-card>
        <div class="section-card">
          <div class="section-header">
            <div>
              <div class="section-title">${this._t("overview.health.title")}</div>
              <div class="section-description">${this._t("overview.registry.description")}</div>
            </div>
          </div>
          ${renderGroups(mainCards, OVERVIEW_HEALTH_CATEGORIES)}
          ${detailCards.length ? html`
            <details class="health-details">
              <summary>${this._localized("overview.registry.details", { count: detailCards.length }, `Details (${detailCards.length})`)}</summary>
              ${renderGroups(detailCards, ["core_protection", "communications", "automation", "integrity"])}
            </details>
          ` : ""}
        </div>
      </ha-card>
    `;
  }
  _renderAttention() {
    const items = this._attentionItems();
    const dismissed = this._attentionItems(true).filter((item) => item.dismissed);
    if (!items.length && !dismissed.length) return "";
    return html`
      <ha-card>
        <div class="section-card">
          <div class="section-header">
            <div>
              <div class="section-title">${this._t("overview.attention.title")}</div>
              <div class="section-description">${this._t("overview.attention.description")}</div>
            </div>
            ${dismissed.length ? html`
              <div class="section-header-action">
                <rubise-button outlined @click=${this._showDismissedHealthIssues}>
                  <ha-icon slot="icon" icon="mdi:eye-outline"></ha-icon>
                  ${this._localized("overview.attention.showDismissed", { count: dismissed.length }, `Show dismissed (${dismissed.length})`)}
                </rubise-button>
              </div>
            ` : ""}
          </div>
          ${items.length ? html`<div class="attention-list">
            ${items.map((item) => html`
              <div
                class="attention-item ${item.severity || "info"}"
                role="button"
                tabindex="0"
                @click=${() => this._navigateHealthAction(item.healthAction)}
                @keydown=${(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    this._navigateHealthAction(item.healthAction);
                  }
                }}
              >
                <div class="attention-icon"><ha-icon icon=${item.icon}></ha-icon></div>
                <div class="attention-copy">
                  <div class="attention-title">${item.title}</div>
                  <div class="attention-description">${item.description}</div>
                  ${(item.reason || item.impact) ? html`
                    <div class="attention-details">
                      ${item.reason ? html`
                        <div class="attention-detail">
                          <strong>${this._t("overview.attention.labels.reason")}</strong>
                          ${item.reason}
                        </div>
                      ` : ""}
                      ${item.impact ? html`
                        <div class="attention-detail">
                          <strong>${this._t("overview.attention.labels.impact")}</strong>
                          ${item.impact}
                        </div>
                      ` : ""}
                    </div>
                  ` : ""}
                </div>
                <div class="attention-actions">
                  <rubise-button
                    dense
                    @click=${(event) => {
                      event.stopPropagation();
                      this._navigateHealthAction(item.healthAction);
                    }}
                  >
                    <ha-icon slot="icon" icon="mdi:arrow-right"></ha-icon>
                    ${item.action}
                  </rubise-button>
                  <rubise-button
                    dense
                    aria-label=${this._localized("overview.attention.dismissAria", { title: item.title }, `Dismiss ${item.title}`)}
                    @click=${(event) => this._dismissHealthIssue(item, event)}
                  >
                    <ha-icon slot="icon" icon="mdi:close"></ha-icon>
                    ${this._localized("overview.attention.dismiss", {}, "Dismiss")}
                  </rubise-button>
                </div>
              </div>
            `)}
          </div>` : html`
            <div class="empty-state">
              ${this._localized("overview.attention.dismissedDescription", {}, "Current notices are dismissed. They will return if the related health state changes.")}
            </div>
          `}
        </div>
      </ha-card>
    `;
  }

  _renderRecentActivity() {
    const rows = this._activityRows();
    return html`
      <ha-card>
        <div class="section-card">
          <div class="section-header">
            <div>
              <div class="section-title">${this._t("overview.activity.title")}</div>
              <div class="section-description">${this._t("overview.activity.description")}</div>
            </div>
          </div>
          ${rows.length ? html`
            <div class="activity-list">
              ${rows.map((item) => html`
                <div
                  class="activity-row clickable"
                  role="button"
                  tabindex="0"
                  @click=${() => this._navigate("sensors")}
                  @keydown=${(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      this._navigate("sensors");
                    }
                  }}
                >
                  <div class="activity-icon"><ha-icon icon="mdi:motion-sensor"></ha-icon></div>
                  <div class="activity-copy">
                    <div class="activity-title">${item.name || item.sensor_id || this._t("common.unknown")}</div>
                    <div class="activity-meta">
                      ${[
                        titleCase(item.event || item.state || item.type),
                        Number(item.repeat_count || 0) > 1
                          ? this._t("activityCoalescing.card.repeatCount", { count: item.repeat_count })
                          : "",
                        item.zone,
                        this._sensorSourceLabel(item),
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </div>
                  </div>
                  <div class="activity-time">${this._formatActivityTime(item.ts || item.last_changed)}</div>
                </div>
              `)}
            </div>
          ` : html`
            <div class="empty-state">${this._t("overview.activity.empty")}</div>
          `}
        </div>
      </ha-card>
    `;
  }

  _renderQuickActions() {
    // These links depend on the authoritative visibility/configuration policy.
    // Avoid a misleading flash (or a click into a hidden tab) while the full
    // configuration continues loading behind the already-visible Overview.
    if (this.config?.__overview_bootstrap === true) return "";
    const links = this._availableQuickLinks();
    return html`
      <ha-card>
        <div class="section-card">
          <div class="section-header">
            <div>
              <div class="section-title">${this._t("overview.quickActions.title")}</div>
              <div class="section-description">${this._t("overview.quickActions.description")}</div>
            </div>
          </div>
          <div class="quick-actions">
            <button class="shortcut-chip" @click=${() => this._navigate("sensors", "guided_test")}>
              <ha-icon icon="mdi:clipboard-check-outline"></ha-icon>
              ${this._t("overview.quickActions.guidedTest")}
            </button>
            ${links.map((link) => html`
              <button class="shortcut-chip" @click=${() => this._navigate(link.tab)}>
                <ha-icon icon=${link.icon}></ha-icon>
                ${this._t(`overview.quickActions.${link.key}`)}
              </button>
            `)}
            ${this._historyAvailable() ? html`
              <button class="shortcut-chip" @click=${this._openHistory}>
                <ha-icon icon="mdi:history"></ha-icon>
                ${this._t("overview.quickActions.history")}
              </button>
            ` : ""}
          </div>
        </div>
      </ha-card>
    `;
  }

  render() {
    if (!this.config) return html``;
    return html`
      <div class="overview-shell">
        ${this._renderHero()}
        ${this._renderSetupPrompt()}
        ${this._renderAttention()}
        ${this._renderHealth()}
        ${this._renderRecentActivity()}
        ${this._renderQuickActions()}
      </div>
    `;
  }
}

if (!customElements.get("ha-alarm-overview")) {
  customElements.define("ha-alarm-overview", HomeAlarmOverview);
}
