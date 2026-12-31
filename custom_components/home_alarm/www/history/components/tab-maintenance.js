export {};

import {
  getLit,
  countLabel,
  formatDateTime,
} from "../utils.js?v=13";

const { LitElement, html, css } = getLit();

const RETENTION_FIELDS = [
  ["security_retention_days", "history.maintenance.retention.security", "history.maintenance.retention.foreverHint", -1],
  ["sensor_activity_retention_days", "history.maintenance.retention.sensorActivity", "history.maintenance.retention.minimumHelp", 30],
  ["heatmap_retention_days", "history.maintenance.retention.heatmap", "history.maintenance.retention.minimumHelp", 30],
  ["recoverable_purge_days", "history.maintenance.retention.recovery", "history.maintenance.retention.recoveryHelp", 30],
];

const CLEANUP_SCOPE_OPTIONS = [
  { id: "sensor_activity", labelKey: "history.maintenance.scopes.sensorActivity", helpKey: "history.maintenance.scopes.sensorActivityHelp" },
  { id: "heatmap_analytics", labelKey: "history.maintenance.scopes.heatmapAnalytics", helpKey: "history.maintenance.scopes.heatmapAnalyticsHelp" },
  { id: "security_events", labelKey: "history.maintenance.scopes.securityEvents", helpKey: "history.maintenance.scopes.securityEventsHelp" },
];

class HistoryMaintenance extends LitElement {
  static properties = {
    hass: { attribute: false },
    t: { attribute: false },
    language: { type: String },
    clockFormat: { type: String },
    _loading: { state: true },
    _loaded: { state: true },
    _busy: { state: true },
    _error: { state: true },
    _message: { state: true },
    _settings: { state: true },
    _savedSettings: { state: true },
    _retentionConfirmSecurity: { state: true },
    _counts: { state: true },
    _hiddenHeatmapSensors: { state: true },
    _snapshots: { state: true },
    _purgeQuota: { state: true },
    _adminPin: { state: true },
    _purgeConfirm: { state: true },
    _purgePreview: { state: true },
    _cleanupDays: { state: true },
    _cleanupScopes: { state: true },
    _cleanupConfirmSecurity: { state: true },
    _cleanupConfirmFull: { state: true },
    _cleanupPreview: { state: true },
  };

  static styles = css`
    :host { display: block; }
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 18px;
    }
    .card {
      border: 1px solid var(--history-section-border, var(--border-soft));
      border-radius: 16px;
      background: var(--history-panel-bg, var(--bg-surface));
      padding: 18px;
      min-width: 0;
      box-shadow: var(--history-card-shadow, none);
    }
    .card.full { grid-column: 1 / -1; }
    .card-head {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      margin-bottom: 14px;
    }
    h2, h3 {
      margin: 0;
      color: var(--text-primary);
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    h2 { font-size: 18px; }
    h3 { font-size: 14px; text-transform: uppercase; color: var(--text-muted); }
    .muted {
      color: var(--text-muted);
      font-size: 13px;
      line-height: 1.45;
    }
    .note {
      border: 1px solid var(--ctx-alarm-border, rgba(245, 158, 11, 0.35));
      background: var(--ctx-alarm-bg, rgba(245, 158, 11, 0.13));
      color: var(--ctx-alarm-text, var(--text-primary));
      border-radius: 12px;
      padding: 12px 14px;
      margin: 12px 0;
      line-height: 1.45;
      font-size: 13px;
    }
    .error {
      border-color: var(--result-failure-border);
      background: var(--result-failure-bg);
      color: var(--result-failure-text);
    }
    .success {
      border-color: var(--result-success-border);
      background: var(--result-success-bg);
      color: var(--result-success-text);
    }
    .counts {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 10px;
    }
    .count {
      border: 1px solid var(--sublist-border, var(--border-soft));
      border-radius: 12px;
      background: var(--sublist-bg, rgba(255,255,255,0.03));
      padding: 12px;
      min-width: 0;
    }
    .count-value {
      font-size: 24px;
      font-weight: 800;
      color: var(--text-primary);
      line-height: 1.1;
    }
    .count-label {
      font-size: 11px;
      color: var(--text-muted);
      text-transform: uppercase;
      margin-top: 5px;
      letter-spacing: 0.04em;
    }
    .fields {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    label {
      color: var(--text-primary);
      font-size: 13px;
      font-weight: 650;
    }
    input,
    select {
      box-sizing: border-box;
      width: 100%;
      min-width: 0;
      height: 40px;
      border: 1px solid var(--input-border, var(--border-soft));
      border-radius: 10px;
      background: var(--input-bg, var(--bg-content));
      color: var(--text-primary);
      padding: 0 12px;
      font: inherit;
    }
    .checks {
      display: grid;
      gap: 10px;
      margin-top: 10px;
    }
    .check-row {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 10px;
      align-items: start;
      padding: 10px 12px;
      border: 1px solid var(--sublist-border, var(--border-soft));
      border-radius: 12px;
      background: var(--sublist-bg, rgba(255,255,255,0.03));
    }
    .check-row input {
      width: 18px;
      height: 18px;
      margin-top: 2px;
      padding: 0;
    }
    .check-title {
      font-size: 13px;
      color: var(--text-primary);
      font-weight: 650;
    }
    .check-help {
      font-size: 12px;
      color: var(--text-muted);
      line-height: 1.35;
      margin-top: 2px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      margin-top: 14px;
    }
    button {
      border: 1px solid var(--button-border, var(--border-soft));
      border-radius: 10px;
      background: var(--button-bg, var(--pill-bg));
      color: var(--button-text, var(--text-primary));
      min-height: 38px;
      padding: 0 14px;
      font: inherit;
      font-size: 13px;
      font-weight: 650;
      cursor: pointer;
    }
    button.primary {
      border-color: var(--accent, #06b6d4);
      color: var(--accent-text, #67e8f9);
      background: var(--nav-active-bg, rgba(6,182,212,0.12));
    }
    button.danger {
      border-color: var(--result-failure-border, #ef4444);
      color: var(--result-failure-text, #fecaca);
      background: var(--result-failure-bg, rgba(239,68,68,0.15));
    }
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .preview {
      border: 1px solid var(--sublist-border, var(--border-soft));
      border-radius: 12px;
      padding: 12px;
      background: var(--sublist-bg, rgba(255,255,255,0.03));
      margin-top: 12px;
    }
    .preview-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 8px;
      margin-top: 8px;
    }
    .snapshot-list {
      display: grid;
      gap: 10px;
    }
    .hidden-list {
      display: grid;
      gap: 10px;
      margin-top: 12px;
    }
    .hidden-row {
      border: 1px solid var(--sublist-border, var(--border-soft));
      border-radius: 12px;
      padding: 12px;
      background: var(--sublist-bg, rgba(255,255,255,0.03));
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
    }
    .hidden-title {
      color: var(--text-primary);
      font-size: 13px;
      font-weight: 700;
    }
    .hidden-meta {
      color: var(--text-muted);
      font-size: 12px;
      margin-top: 3px;
      overflow-wrap: anywhere;
    }
    .snapshot {
      border: 1px solid var(--sublist-border, var(--border-soft));
      border-radius: 12px;
      padding: 12px;
      background: var(--sublist-bg, rgba(255,255,255,0.03));
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
    }
    .snapshot-title {
      font-size: 13px;
      color: var(--text-primary);
      font-weight: 700;
    }
    .snapshot-meta {
      font-size: 12px;
      color: var(--text-muted);
      line-height: 1.45;
      margin-top: 3px;
    }
    .snapshot-actions {
      display: flex;
      flex-wrap: wrap;
      justify-content: flex-end;
      gap: 8px;
    }
    @media (max-width: 920px) {
      .grid,
      .fields,
      .counts,
      .preview-grid {
        grid-template-columns: 1fr;
      }
      .hidden-row,
      .snapshot {
        grid-template-columns: 1fr;
      }
      .snapshot-actions {
        justify-content: flex-start;
      }
    }
  `;

  constructor() {
    super();
    this._loading = false;
    this._loaded = false;
    this._busy = false;
    this._error = "";
    this._message = "";
    this._settings = {};
    this._savedSettings = {};
    this._retentionConfirmSecurity = false;
    this._counts = {};
    this._hiddenHeatmapSensors = [];
    this._snapshots = [];
    this._purgeQuota = null;
    this._adminPin = "";
    this._purgeConfirm = false;
    this._purgePreview = null;
    this._cleanupDays = 90;
    this._cleanupScopes = ["sensor_activity", "heatmap_analytics"];
    this._cleanupConfirmSecurity = false;
    this._cleanupConfirmFull = false;
    this._cleanupPreview = null;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hass) this._load();
  }

  updated(changedProps) {
    if (changedProps.has("hass") && this.hass && !this._loading && !this._loaded) {
      this._load();
    }
    // The buttons are far below the top, where the result is shown.
    if ((changedProps.has("_error") && this._error) || (changedProps.has("_message") && this._message)) {
      this.renderRoot?.querySelector(".note.result")?.scrollIntoView?.({ block: "center" });
    }
  }

  _tt(key, vars = {}) {
    const t = this.t || ((k) => k);
    return t(key, vars);
  }

  _timeOptions() {
    return { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone };
  }

  async _call(method, path, body = undefined) {
    if (!this.hass) throw new Error(this._tt("history.maintenance.errors.noHass"));
    return await this.hass.callApi(method, path, body);
  }

  // Home Assistant's API errors have the reason in the body, not in a message.
  _problem(err, key) {
    const reason = String(err?.body?.error || "");
    if (reason === "locked") return this._tt("overviewCard.takeover.lockedOut");
    if (/\bpin\b/i.test(reason) && Number(err?.status_code) === 403) return this._tt("overviewCard.takeover.invalidPin");
    return err?.message || this._tt(key);
  }

  async _load() {
    if (!this.isConnected || !this.hass) return;
    this._loading = true;
    this._error = "";
    try {
      const data = await this._call("GET", "home_alarm/history/settings");
      if (!this.isConnected) return;
      this._settings = { ...(data.settings || {}) };
      this._savedSettings = this._settings;
      this._retentionConfirmSecurity = false;
      this._counts = data.counts || {};
      this._hiddenHeatmapSensors = data.heatmap_hidden_sensors || [];
      this._snapshots = data.snapshots || [];
      this._purgeQuota = data.purge_quota || null;
      this._loaded = true;
    } catch (err) {
      if (this.isConnected) this._error = this._problem(err, "history.maintenance.errors.loadFailed");
    } finally {
      this._loading = false;
    }
  }

  _retentionProblem() {
    // A blank field is left as it was saved.
    const field = RETENTION_FIELDS.find(([key, , , min]) => {
      const days = this._settings?.[key];
      return days != null && !(Number.isInteger(days) && (days >= 30 || days === min));
    });
    return field ? this._tt(field[2]) : "";
  }

  _shortensSecurityRetention() {
    const days = this._settings?.security_retention_days ?? -1;
    const saved = this._savedSettings?.security_retention_days ?? -1;
    return days !== -1 && (saved === -1 || days < saved);
  }

  _setSetting(key, value) {
    if (key === "security_retention_days") this._retentionConfirmSecurity = false;
    this._settings = { ...this._settings, [key]: value };
  }

  _toggleScope(scope, checked) {
    const set = new Set(this._cleanupScopes || []);
    if (checked) set.add(scope); else set.delete(scope);
    this._cleanupScopes = [...set];
    this._cleanupConfirmFull = false;
    this._cleanupPreview = null;
  }

  _body(extra = {}) {
    return { ...extra, pin: this._adminPin };
  }

  async _saveSettings() {
    const problem = this._retentionProblem();
    if (problem) {
      this._error = problem;
      return;
    }
    if (this._shortensSecurityRetention() && !this._retentionConfirmSecurity) return;
    this._busy = true;
    this._error = "";
    this._message = "";
    try {
      const data = await this._call("POST", "home_alarm/history/settings", this._body({
        settings: this._settings,
        confirm_security: this._retentionConfirmSecurity,
      }));
      this._settings = { ...(data.settings || this._settings) };
      this._savedSettings = this._settings;
      this._retentionConfirmSecurity = false;
      this._counts = data.counts || this._counts;
      this._hiddenHeatmapSensors = data.heatmap_hidden_sensors || this._hiddenHeatmapSensors;
      this._snapshots = data.snapshots || this._snapshots;
      this._purgeQuota = data.purge_quota || this._purgeQuota;
      this._message = this._tt("history.maintenance.messages.settingsSaved");
    } catch (err) {
      this._error = this._problem(err, "history.maintenance.errors.saveFailed");
    } finally {
      this._busy = false;
    }
  }

  async _unhideHeatmapSensor(sensorId) {
    if (!sensorId) return;
    this._busy = true;
    this._error = "";
    this._message = "";
    try {
      const data = await this._call("POST", "home_alarm/history/heatmap/unhide_sensor", { sensor_id: sensorId });
      this._settings = { ...(data.settings || this._settings) };
      this._hiddenHeatmapSensors = data.heatmap_hidden_sensors || [];
      this._message = this._tt("history.maintenance.messages.heatmapSensorUnhidden");
      this.dispatchEvent(new CustomEvent("history-refresh", { bubbles: true, composed: true }));
    } catch (err) {
      this._error = this._problem(err, "history.maintenance.errors.heatmapDisplayFailed");
    } finally {
      this._busy = false;
    }
  }

  async _previewPurge() {
    this._busy = true;
    this._error = "";
    try {
      this._purgePreview = await this._call("GET", "home_alarm/history/purge/preview");
      this._purgeQuota = this._purgePreview.purge_quota || this._purgeQuota;
    } catch (err) {
      this._error = this._problem(err, "history.maintenance.errors.previewFailed");
    } finally {
      this._busy = false;
    }
  }

  async _runPurge() {
    if (!this._purgeConfirm) return;
    this._busy = true;
    this._error = "";
    this._message = "";
    try {
      const result = await this._call("POST", "home_alarm/history/purge/run", this._body({ confirm: true }));
      this._message = this._tt("history.maintenance.messages.purgeComplete");
      this._purgePreview = null;
      this._purgeConfirm = false;
      this._counts = result.after || this._counts;
      this._purgeQuota = result.purge_quota || this._purgeQuota;
      await this._load();
      this.dispatchEvent(new CustomEvent("history-refresh", { bubbles: true, composed: true }));
    } catch (err) {
      this._error = this._problem(err, "history.maintenance.errors.purgeFailed");
    } finally {
      this._busy = false;
    }
  }

  async _previewCleanup() {
    this._busy = true;
    this._error = "";
    try {
      this._cleanupPreview = await this._call("POST", "home_alarm/history/cleanup/preview", {
        older_than_days: this._cleanupDays,
        scopes: this._cleanupScopes,
      });
      this._cleanupConfirmFull = false;
    } catch (err) {
      this._error = this._problem(err, "history.maintenance.errors.previewFailed");
    } finally {
      this._busy = false;
    }
  }

  async _runCleanup() {
    this._busy = true;
    this._error = "";
    this._message = "";
    try {
      await this._call("POST", "home_alarm/history/cleanup/run", this._body({
        older_than_days: this._cleanupDays,
        scopes: this._cleanupScopes,
        confirm_security: this._cleanupConfirmSecurity,
        confirm_full_cleanup: this._cleanupConfirmFull,
      }));
      this._message = this._tt("history.maintenance.messages.cleanupComplete");
      this._cleanupPreview = null;
      this._cleanupConfirmSecurity = false;
      this._cleanupConfirmFull = false;
      await this._load();
      this.dispatchEvent(new CustomEvent("history-refresh", { bubbles: true, composed: true }));
    } catch (err) {
      this._error = this._problem(err, "history.maintenance.errors.cleanupFailed");
    } finally {
      this._busy = false;
    }
  }

  async _restoreSnapshot(snapshotId, mode = "merge") {
    this._busy = true;
    this._error = "";
    this._message = "";
    try {
      await this._call("POST", "home_alarm/history/recovery/restore", this._body({ snapshot_id: snapshotId, mode }));
      this._message = this._tt("history.maintenance.messages.restoreComplete");
      await this._load();
      this.dispatchEvent(new CustomEvent("history-refresh", { bubbles: true, composed: true }));
    } catch (err) {
      this._error = this._problem(err, "history.maintenance.errors.restoreFailed");
    } finally {
      this._busy = false;
    }
  }

  _formatCount(value) {
    return Number(value || 0).toLocaleString();
  }

  _renderCounts() {
    const c = this._counts || {};
    return html`
      <div class="counts">
        ${[
          ["visible_events", "history.maintenance.counts.visibleEvents"],
          ["alarm_triggers", "history.maintenance.counts.alarmTriggers"],
          ["activity_events", "history.maintenance.counts.sensorActivity"],
          ["sensor_stats", "history.maintenance.counts.sensorProfiles"],
          ["diagnostic_events", "history.maintenance.counts.internalDiagnostics"],
        ].map(([key, label]) => html`
          <div class="count">
            <div class="count-value">${this._formatCount(c[key])}</div>
            <div class="count-label">${this._tt(label)}</div>
          </div>
        `)}
      </div>
    `;
  }

  _renderPreview(preview) {
    if (!preview) return html``;
    const counts = preview.counts || {};
    return html`
      <div class="preview">
        <strong>${this._tt("history.maintenance.preview.title")}</strong>
        <div class="muted">
          ${preview.older_than_days
            ? this._tt("history.maintenance.preview.cutoff", {
              days: preview.older_than_days,
              total: preview.total ?? (preview.counts?.visible_events || 0),
            })
            : this._tt("history.maintenance.preview.total", {
              total: preview.total ?? (preview.counts?.visible_events || 0),
            })}
        </div>
        <div class="preview-grid">
          ${Object.entries(counts).map(([key, value]) => html`
            <div class="count">
              <div class="count-value">${this._formatCount(value)}</div>
              <div class="count-label">${this._tt(`history.maintenance.counts.${key}`, { count: value })}</div>
            </div>
          `)}
        </div>
      </div>
    `;
  }

  _renderSettings() {
    return html`
      <div class="card full">
        <div class="card-head">
          <div>
            <h2>${this._tt("history.maintenance.retention.title")}</h2>
            <div class="muted">${this._tt("history.maintenance.retention.description")}</div>
          </div>
        </div>
        <div class="fields">
          <div class="field">
            <label for="history-flush-interval">${this._tt("history.maintenance.retention.flushInterval")}</label>
            <input id="history-flush-interval" type="number" min="2" max="60" step="1"
              .value=${String(this._settings?.flush_interval_seconds ?? 10)}
              @input=${e => this._setSetting("flush_interval_seconds", Number(e.target.value))}
            >
            <div class="muted">${this._tt("history.maintenance.retention.flushIntervalHelp")}</div>
          </div>
          <div class="field">
            <label for="history-merge-interval">${this._tt("history.maintenance.retention.mergeInterval")}</label>
            <input id="history-merge-interval" type="number" min="1" max="1440" step="1"
              .value=${String(this._settings?.merge_interval_minutes ?? 15)}
              @input=${e => this._setSetting("merge_interval_minutes", Number(e.target.value))}
            >
            <div class="muted">${this._tt("history.maintenance.retention.mergeIntervalHelp")}</div>
            <div class="muted">${this._tt("history.maintenance.retention.rfLearningHelp")}</div>
          </div>
          ${RETENTION_FIELDS.map(([key, label, help, min]) => html`
            <div class="field">
              <label>${this._tt(label)}</label>
              <input
                type="number"
                min=${String(min)}
                .value=${String(this._settings?.[key] ?? "")}
                @input=${e => this._setSetting(key, e.target.value === "" ? null : Number(e.target.value))}
              >
              ${help ? html`<div class="muted">${this._tt(help)}</div>` : ""}
            </div>
          `)}
        </div>
        ${this._shortensSecurityRetention() ? html`
          <div class="note">
            ${this._tt("history.maintenance.cleanup.securityWarning")}
            <label class="check-row" style="margin-top: 10px;">
              <input
                type="checkbox"
                .checked=${this._retentionConfirmSecurity}
                @change=${e => { this._retentionConfirmSecurity = e.target.checked; }}
              >
              <span class="check-title">${this._tt("history.maintenance.cleanup.confirmSecurity")}</span>
            </label>
          </div>
        ` : ""}
        <div class="actions">
          <button
            class="primary"
            ?disabled=${this._busy || !this._adminPin || (this._shortensSecurityRetention() && !this._retentionConfirmSecurity)}
            @click=${this._saveSettings}
          >
            ${this._tt("history.maintenance.actions.saveSettings")}
          </button>
          ${!this._adminPin ? html`<span class="muted">${this._tt("history.maintenance.pinRequired")}</span>` : ""}
        </div>
      </div>
    `;
  }

  _renderHeatmapDisplay() {
    const hidden = this._hiddenHeatmapSensors || [];
    return html`
      <div class="card full">
        <div class="card-head">
          <div>
            <h2>${this._tt("history.maintenance.heatmapDisplay.title")}</h2>
            <div class="muted">${this._tt("history.maintenance.heatmapDisplay.description")}</div>
          </div>
        </div>
        <div class="note">${this._tt("history.maintenance.heatmapDisplay.explanation")}</div>
        <div class="muted">${this._tt("history.maintenance.heatmapDisplay.analyticsRetentionHelp")}</div>
        <h3 style="margin-top: 16px;">${this._tt("history.maintenance.heatmapDisplay.hiddenTitle")}</h3>
        ${hidden.length ? html`
          <div class="hidden-list">
            ${hidden.map(sensor => html`
              <div class="hidden-row">
                <div>
                  <div class="hidden-title">${sensor.sensor_name || sensor.sensor_id}</div>
                  <div class="hidden-meta">
                    ${this._tt("history.maintenance.heatmapDisplay.hiddenMeta", {
                      id: sensor.sensor_id || "",
                      status: this._tt(`history.heatmap.status.${sensor.lifecycle_status || "hidden"}`),
                    })}
                  </div>
                </div>
                <button ?disabled=${this._busy} @click=${() => this._unhideHeatmapSensor(sensor.sensor_id)}>
                  ${this._tt("history.maintenance.heatmapDisplay.unhide")}
                </button>
              </div>
            `)}
          </div>
        ` : html`<div class="muted" style="margin-top: 10px;">${this._tt("history.maintenance.heatmapDisplay.hiddenEmpty")}</div>`}
      </div>
    `;
  }

  _renderAdminPinField() {
    return html`
      <div class="field" style="margin-top: 14px;">
        <label>${this._tt("history.maintenance.adminPinAction")}</label>
        <input
          type="password"
          autocomplete="current-password"
          .value=${this._adminPin}
          @input=${e => { this._adminPin = e.target.value; }}
        >
        <div class="muted">${this._tt("history.maintenance.adminPinActionHelp")}</div>
      </div>
    `;
  }

  _renderPurgeQuota(quota = this._purgeQuota) {
    if (!quota) return "";
    return html`
      <div class=${quota.blocked ? "note error" : "note"}>
        <strong>${this._tt("history.maintenance.purge.quotaTitle")}</strong><br>
        ${this._tt("history.maintenance.purge.quotaHelp", {
          remaining: quota.remaining ?? 0,
          limit: quota.limit ?? 5,
          month: quota.month || "",
        })}
        ${quota.blocked ? html`<div style="margin-top: 6px;">${this._tt("history.maintenance.purge.quotaBlocked")}</div>` : ""}
      </div>
    `;
  }

  _renderCleanup() {
    const includesSecurity = (this._cleanupScopes || []).includes("security_events");
    return html`
      <div class="card">
        <h2>${this._tt("history.maintenance.cleanup.title")}</h2>
        <div class="muted">${this._tt("history.maintenance.cleanup.description")}</div>
        <div class="fields" style="margin-top: 12px;">
          <div class="field">
            <label>${this._tt("history.maintenance.cleanup.olderThan")}</label>
            <input
              type="number"
              min="14"
              .value=${String(this._cleanupDays)}
              @input=${e => {
                const next = Math.max(14, Number(e.target.value || 14));
                this._cleanupDays = Number.isFinite(next) ? next : 14;
                this._cleanupConfirmFull = false;
                this._cleanupPreview = null;
              }}
            >
            <div class="muted">${this._tt("history.maintenance.cleanup.olderThanHelp")}</div>
          </div>
        </div>
        <div class="checks">
          ${CLEANUP_SCOPE_OPTIONS.map(option => html`
            <label class="check-row">
              <input
                type="checkbox"
                .checked=${(this._cleanupScopes || []).includes(option.id)}
                @change=${e => this._toggleScope(option.id, e.target.checked)}
              >
              <span>
                <span class="check-title">${this._tt(option.labelKey)}</span>
                <span class="check-help">${this._tt(option.helpKey)}</span>
              </span>
            </label>
          `)}
        </div>
        ${includesSecurity ? html`
          <div class="note">
            ${this._tt("history.maintenance.cleanup.securityWarning")}
            <label class="check-row" style="margin-top: 10px;">
              <input
                type="checkbox"
                .checked=${this._cleanupConfirmSecurity}
                @change=${e => { this._cleanupConfirmSecurity = e.target.checked; }}
              >
              <span class="check-title">${this._tt("history.maintenance.cleanup.confirmSecurity")}</span>
            </label>
          </div>
        ` : ""}
        ${this._renderPreview(this._cleanupPreview)}
        ${this._cleanupPreview?.requires_full_confirmation ? html`
          <div class="note error">
            ${this._tt("history.maintenance.cleanup.fullWarning")}
            <label class="check-row" style="margin-top: 10px;">
              <input
                type="checkbox"
                .checked=${this._cleanupConfirmFull}
                @change=${e => { this._cleanupConfirmFull = e.target.checked; }}
              >
              <span class="check-title">${this._tt("history.maintenance.cleanup.confirmFull")}</span>
            </label>
          </div>
        ` : ""}
        ${this._renderAdminPinField()}
        <div class="actions">
          <button ?disabled=${this._busy || !this._cleanupScopes.length} @click=${this._previewCleanup}>${this._tt("history.maintenance.actions.previewCleanup")}</button>
          <button
            class="primary"
            ?disabled=${this._busy || !this._adminPin || !this._cleanupScopes.length || !this._cleanupPreview || (includesSecurity && !this._cleanupConfirmSecurity) || (this._cleanupPreview?.requires_full_confirmation && !this._cleanupConfirmFull)}
            @click=${this._runCleanup}
          >${this._tt("history.maintenance.actions.runCleanup")}</button>
          ${!this._adminPin ? html`<span class="muted">${this._tt("history.maintenance.pinRequired")}</span>` : ""}
        </div>
      </div>
    `;
  }

  _renderPurge() {
    return html`
      <div class="card">
        <h2>${this._tt("history.maintenance.purge.title")}</h2>
        <div class="muted">${this._tt("history.maintenance.purge.description")}</div>
        <div class="note">${this._tt("history.maintenance.purge.warning")}</div>
        ${this._renderPurgeQuota(this._purgePreview?.purge_quota || this._purgeQuota)}
        ${this._purgePreview ? this._renderPreview({
          counts: this._purgePreview.counts || {},
          older_than_days: "",
          total: this._purgePreview.counts?.visible_events || 0,
        }) : ""}
        <label class="check-row" style="margin-top: 12px;">
          <input
            type="checkbox"
            .checked=${this._purgeConfirm}
            @change=${e => { this._purgeConfirm = e.target.checked; }}
          >
          <span>
            <span class="check-title">${this._tt("history.maintenance.purge.confirm")}</span>
            <span class="check-help">${this._tt("history.maintenance.purge.confirmHelp")}</span>
          </span>
        </label>
        ${this._renderAdminPinField()}
        <div class="actions">
          <button ?disabled=${this._busy} @click=${this._previewPurge}>${this._tt("history.maintenance.actions.previewPurge")}</button>
          <button
            class="danger"
            ?disabled=${this._busy || !this._adminPin || !this._purgeConfirm || (this._purgePreview?.purge_quota || this._purgeQuota)?.blocked}
            @click=${this._runPurge}
          >${this._tt("history.maintenance.actions.purgeVisible")}</button>
          ${!this._adminPin ? html`<span class="muted">${this._tt("history.maintenance.pinRequired")}</span>` : ""}
        </div>
      </div>
    `;
  }

  _renderSnapshots() {
    return html`
      <div class="card full">
        <div class="card-head">
          <div>
            <h2>${this._tt("history.maintenance.recovery.title")}</h2>
            <div class="muted">${this._tt("history.maintenance.recovery.description")}</div>
            <div class="muted">${this._tt("history.maintenance.recovery.additiveHelp")}</div>
            <div class="muted">${this._tt("history.maintenance.recovery.retentionManagedHelp")}</div>
          </div>
          <button ?disabled=${this._busy} @click=${this._load}>${this._tt("history.refresh")}</button>
        </div>
        ${(this._snapshots || []).length ? html`
          ${this._renderAdminPinField()}
          <div class="snapshot-list">
            ${(this._snapshots || []).map(snapshot => html`
              <div class="snapshot">
                <div>
                  <div class="snapshot-title">${this._tt("history.maintenance.recovery.snapshotTitle", { id: snapshot.id })}</div>
                  <div class="snapshot-meta">
                    ${this._tt("history.maintenance.recovery.created", {
                      time: formatDateTime(snapshot.created_at, this._timeOptions()) || snapshot.created_at || "",
                    })}
                    <br>
                    ${this._tt("history.maintenance.recovery.expires", {
                      time: formatDateTime(snapshot.expires_at, this._timeOptions()) || snapshot.expires_at || "",
                    })}
                    <br>
                    ${countLabel(snapshot.counts?.visible_events || 0, "history.common.eventSingular", "history.common.eventPlural", this.t)}
                  </div>
                </div>
                <div class="snapshot-actions">
                  <button ?disabled=${this._busy || !this._adminPin} @click=${() => this._restoreSnapshot(snapshot.id, "merge")}>
                    ${this._tt("history.maintenance.actions.restoreSnapshot")}
                  </button>
                </div>
              </div>
            `)}
          </div>
        ` : html`<div class="muted">${this._tt("history.maintenance.recovery.empty")}</div>`}
      </div>
    `;
  }

  render() {
    if (this._loading) {
      return html`<div class="card"><div class="muted">${this._tt("history.loading")}</div></div>`;
    }
    return html`
      ${this._error ? html`<div class="note error result" role="alert">${this._error}</div>` : ""}
      ${this._message ? html`<div class="note success result" role="status">${this._message}</div>` : ""}
      <div class="grid">
        <div class="card full">
          <div class="card-head">
            <div>
              <h2>${this._tt("history.maintenance.title")}</h2>
              <div class="muted">${this._tt("history.maintenance.description")}</div>
            </div>
          </div>
          ${this._renderCounts()}
          ${this._renderAdminPinField()}
        </div>
        ${this._renderSettings()}
        ${this._renderHeatmapDisplay()}
        ${this._renderCleanup()}
        ${this._renderPurge()}
        ${this._renderSnapshots()}
      </div>
    `;
  }
}

customElements.define("ha-history-maintenance", HistoryMaintenance);
