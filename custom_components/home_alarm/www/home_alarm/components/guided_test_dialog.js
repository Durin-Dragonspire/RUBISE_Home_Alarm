import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import { formatApiError, formatDateTime, formatSensorType, formatTime, getLit } from "../utils.js?v=34";
import { ModalFocusController } from "./modal_focus_controller.js?v=1";
import { rubiseStyles } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();
const PHASES = ["walk_test", "delays", "credentials", "notifications", "actions", "review"];

class RubiseGuidedTestDialog extends LitElement {
  static properties = {
    hass: { attribute: false },
    t: { attribute: false },
    language: { attribute: false },
    clockFormat: { attribute: false },
    _open: { state: true },
    _state: { state: true },
    _loading: { state: true },
    _busy: { state: true },
    _error: { state: true },
    _view: { state: true },
    _draft: { state: true },
    _adminPin: { state: true },
  };

  static styles = rubiseStyles(css`
    :host { position: fixed; inset: 0; z-index: 10000; display: none; color: var(--rubise-text); }
    :host([open]) { display: block; }
    *, *::before, *::after { box-sizing: border-box; }
    .backdrop { position: absolute; inset: 0; background: color-mix(in srgb, #000 58%, transparent); backdrop-filter: blur(2px); }
    .dialog {
      position: absolute;
      inset: 3vh max(14px, 3vw);
      max-width: 1400px;
      margin: auto;
      display: grid;
      grid-template-rows: auto minmax(0, 1fr);
      color: var(--rubise-text);
      background: var(--rubise-surface);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-lg);
      box-shadow: var(--rubise-shadow-md), 0 24px 64px color-mix(in srgb, #000 30%, transparent);
      overflow: hidden;
    }

    /* ── Header ─────────────────────────────────────────────── */
    header {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-5) var(--rubise-space-6);
      border-bottom: 1px solid var(--rubise-border);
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
    }
    .header-icon ha-icon { --mdc-icon-size: 24px; }
    header > div { min-width: 0; }
    h2, h3, p { margin-top: 0; }
    h2 { margin: 0; font: var(--rubise-font-page-title); color: var(--rubise-text); }
    h3 { margin-bottom: var(--rubise-space-2); font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .subtitle { margin: 2px 0 0; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .muted { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .content {
      overflow: auto;
      overflow-x: hidden;
      padding: var(--rubise-space-5) var(--rubise-space-6) var(--rubise-space-6);
      min-width: 0;
      overflow-wrap: anywhere;
      font: var(--rubise-font-body);
    }

    /* ── Controls ───────────────────────────────────────────── */
    button, select, input { font: inherit; }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 36px;
      padding: 0 14px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text);
      background: var(--rubise-surface);
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      transition: border-color var(--rubise-transition), background var(--rubise-transition), color var(--rubise-transition);
    }
    button:hover { border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border)); background: var(--rubise-surface-hover); }
    button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    button.primary { color: var(--rubise-on-accent); background: var(--rubise-accent); border-color: var(--rubise-accent); }
    button.primary:hover { background: color-mix(in srgb, var(--rubise-accent) 88%, #000); }
    button.danger { color: var(--rubise-danger-text); border-color: color-mix(in srgb, var(--rubise-danger) 40%, var(--rubise-border)); }
    button.danger:hover { background: var(--rubise-danger-tint); }
    button:disabled { opacity: .5; cursor: default; }
    .close {
      inline-size: 38px;
      min-height: 38px;
      padding: 0;
      font-size: 22px;
      font-weight: 400;
      line-height: 1;
      color: var(--rubise-text-2);
    }
    .tabs, .actions, .phase-tabs { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; align-items: center; }
    .tabs, .phase-tabs {
      gap: 4px;
      padding: 4px;
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      border: 1px solid var(--rubise-border-soft);
      width: fit-content;
      max-width: 100%;
    }
    .tabs { margin-bottom: var(--rubise-space-5); }
    .tabs button, .phase-tabs button { border: 0; background: transparent; color: var(--rubise-text-2); min-height: 34px; }
    .tabs button:hover, .phase-tabs button:hover { color: var(--rubise-text); background: var(--rubise-surface-hover); }
    .tabs button.active, .phase-tabs button.active { color: var(--rubise-accent-text); background: var(--rubise-surface); box-shadow: var(--rubise-shadow-sm); }

    /* ── Alerts ─────────────────────────────────────────────── */
    .alert {
      padding: var(--rubise-space-3) var(--rubise-space-4);
      margin-bottom: var(--rubise-space-4);
      border: 1px solid color-mix(in srgb, var(--rubise-info) 30%, var(--rubise-border));
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-info-tint);
      color: var(--rubise-text);
      font: var(--rubise-font-meta);
    }
    .alert strong { color: var(--rubise-text); }
    .alert.error { border-color: color-mix(in srgb, var(--rubise-danger) 35%, var(--rubise-border)); background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .alert.warning { border-color: color-mix(in srgb, var(--rubise-warning) 35%, var(--rubise-border)); background: var(--rubise-warning-tint); color: var(--rubise-text); }
    .readiness-list { display: grid; gap: 6px; margin-top: var(--rubise-space-2); }
    .readiness-item { display: flex; gap: 9px; align-items: flex-start; }
    .readiness-item::before { content: "•"; color: currentColor; }
    .preset-list { display: flex; flex-wrap: wrap; gap: var(--rubise-space-2); margin-bottom: var(--rubise-space-4); }
    .preset-list button { border-radius: var(--rubise-radius-pill); background: var(--rubise-surface-inset); }

    /* ── Layout ─────────────────────────────────────────────── */
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-4); }
    .card {
      min-width: 0;
      padding: var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
    }
    label.field { display: grid; gap: 6px; margin-bottom: var(--rubise-space-3); font: var(--rubise-font-label); color: var(--rubise-text); }
    select, input[type="text"], input[type="number"], input[type="password"] {
      width: 100%;
      min-height: 42px;
      padding: 8px 12px;
      color: var(--rubise-text);
      background: var(--rubise-surface);
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      font-size: 14px;
    }
    select:focus, input:focus { outline: none; border-color: var(--rubise-accent); box-shadow: 0 0 0 1px var(--rubise-accent); }
    input[type="checkbox"] { accent-color: var(--rubise-accent); width: 16px; height: 16px; flex: 0 0 auto; }
    .check-list { display: grid; gap: var(--rubise-space-2); max-height: 300px; overflow: auto; padding-right: 2px; }
    .check-row {
      display: flex;
      gap: var(--rubise-space-3);
      align-items: center;
      min-height: 40px;
      padding: 8px 12px;
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      cursor: pointer;
      transition: border-color var(--rubise-transition);
    }
    .check-row:hover { border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border)); }
    .check-row:has(input:checked) { border-color: color-mix(in srgb, var(--rubise-accent) 55%, var(--rubise-border)); background: var(--rubise-accent-tint); }

    /* ── Session ────────────────────────────────────────────── */
    .summary {
      display: grid;
      grid-template-columns: repeat(5, minmax(100px, 1fr));
      gap: var(--rubise-space-2);
      margin-bottom: var(--rubise-space-4);
    }
    .metric {
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
    }
    .metric strong { display: block; font-size: 22px; font-weight: 600; line-height: 1.15; font-variant-numeric: tabular-nums; }
    .metric span { display: block; margin-top: 4px; font: var(--rubise-font-eyebrow); letter-spacing: 0.04em; text-transform: uppercase; color: var(--rubise-text-2); }
    .progress { height: 8px; margin: var(--rubise-space-3) 0 var(--rubise-space-4); overflow: hidden; border-radius: var(--rubise-radius-pill); background: var(--rubise-neutral-tint); }
    .progress > span { display: block; height: 100%; border-radius: var(--rubise-radius-pill); background: var(--rubise-accent); transition: width 300ms ease; }
    .sensor-list, .event-list, .report-list { display: grid; gap: var(--rubise-space-2); }
    .sensor-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
    }
    .sensor-row strong { display: block; font: var(--rubise-font-label); font-weight: 600; }
    .badge {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      padding: 0 10px;
      border-radius: var(--rubise-radius-pill);
      font-size: 12px;
      font-weight: 700;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      white-space: nowrap;
    }
    .badge.passed { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .badge.waiting, .badge.in_progress { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .badge.needs_review, .badge.inaccessible, .badge.unavailable { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .badge.failed { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .session-head { display: flex; justify-content: space-between; gap: var(--rubise-space-4); align-items: flex-start; margin-bottom: var(--rubise-space-4); }
    .session-head h3 { margin-bottom: 2px; }
    .phase-body { margin-top: var(--rubise-space-4); }
    .evidence { display: grid; gap: var(--rubise-space-2); margin: var(--rubise-space-3) 0; }
    .evidence-row {
      display: flex;
      justify-content: space-between;
      gap: var(--rubise-space-4);
      padding: 9px 12px;
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      font: var(--rubise-font-meta);
      color: var(--rubise-text);
    }
    .warning { border-left-color: var(--rubise-warning); }
    .event {
      display: grid;
      grid-template-columns: 145px minmax(0, 1fr);
      gap: var(--rubise-space-3);
      padding: 9px 0;
      border-bottom: 1px solid var(--rubise-border-soft);
      font: var(--rubise-font-meta);
      color: var(--rubise-text);
    }
    .event:last-child { border-bottom: 0; }
    .report { display: flex; justify-content: space-between; gap: var(--rubise-space-4); align-items: center; }
    .report h3 { margin-bottom: 2px; }

    @media (max-width: 760px) {
      .dialog { inset: 0; border-radius: 0; }
      header, .content { padding: var(--rubise-space-4); }
      .header-icon { width: 38px; height: 38px; }
      .grid { grid-template-columns: 1fr; }
      .summary { grid-template-columns: repeat(2, 1fr); }
      .session-head { display: grid; }
      .sensor-row { grid-template-columns: 1fr; }
      .event { grid-template-columns: 1fr; gap: 2px; }
      .report { display: grid; }
    }
    @media (prefers-reduced-motion: reduce) {
      .backdrop { backdrop-filter: none; }
      button, .check-row, .progress > span { transition: none; }
    }

  `);

  constructor() {
    super();
    this._open = false; this._state = null; this._loading = false; this._busy = false; this._error = ""; this._view = "setup";
    this._draft = this._emptyDraft();
    this._adminPin = "";
    this._poll = null;
    this._loadInFlight = null;
    this._requestGeneration = 0;
    this._loadedGeneration = 0;
    this._modalFocus = new ModalFocusController(this, () => this.close());
  }

  _emptyDraft() { return { name: "", session_type: "full_installation", duration_minutes: 30, sensor_ids: [], zone_ids: [], credential_ids: [], reader_ids: [], notification_device_ids: [], action_target_ids: [], phases: [...PHASES], acknowledged: false }; }

  _tr(key, fallback, vars = {}) {
    let value = this.t?.(key, vars);
    if (!value || value === key) value = fallback;
    return String(value).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? `{${name}}`);
  }

  async show({ hass, t, language, clockFormat, view = "setup", readerId = "" }) {
    const generation = ++this._requestGeneration;
    this.hass = hass; this.t = t; this.language = language; this.clockFormat = clockFormat; this._view = view; this._state = null; this._error = ""; this._draft = this._emptyDraft(); this._open = true; this.setAttribute("open", "");
    await this.updateComplete;
    this._modalFocus.activate(".close");
    await this._load();
    if (this._open && generation === this._requestGeneration && this._loadedGeneration !== generation && !this._error) {
      await this._load();
    }
    if (!this._open || generation !== this._requestGeneration) return;
    const selectedReaderId = String(readerId || "").trim();
    const catalog = this._state?.catalog;
    if (!this._state?.active_session && selectedReaderId && catalog?.readers?.some(item => item.id === selectedReaderId)) {
      this._applyPreset("credentials", catalog);
      this._draft = { ...this._draft, reader_ids: [selectedReaderId] };
    }
    if (this._open && generation === this._requestGeneration) this._startPolling();
  }
  close() { this._requestGeneration += 1; this._open = false; this.removeAttribute("open"); this._stopPolling(); this._modalFocus.deactivate(); }
  disconnectedCallback() { this._requestGeneration += 1; this._modalFocus.deactivate({ restoreFocus: false }); super.disconnectedCallback(); this._stopPolling(); }
  _startPolling() { this._stopPolling(); this._poll = setInterval(() => this._state?.active_session && !this._busy && this._load(true), 1500); }
  _stopPolling() { if (this._poll) clearInterval(this._poll); this._poll = null; }

  async _load(quiet = false) {
    if (this._loadInFlight) return this._loadInFlight;
    const hass = this.hass;
    const generation = this._requestGeneration;
    if (!quiet) this._loading = true;
    const task = (async () => {
      try {
        const next = await hass.callApi("GET", "home_alarm/guided_test");
        if (!this._open || generation !== this._requestGeneration || this.hass !== hass) return;
        this._state = next; this._loadedGeneration = generation; this._error = "";
        if (this._state.active_session) this._view = "session";
      } catch (error) {
        if (this._open && generation === this._requestGeneration) this._error = formatApiError(error);
      } finally {
        if (this._loadInFlight === task) this._loadInFlight = null;
        if (generation === this._requestGeneration) this._loading = false;
      }
    })();
    this._loadInFlight = task;
    return task;
  }
  async _command(action, extra = {}) {
    const generation = ++this._requestGeneration;
    this._busy = true;
    try { const next = await this.hass.callApi("POST", "home_alarm/guided_test", { action, ...extra });
      if (!this._open || generation !== this._requestGeneration) return;
      this._state = next; this._error = "";
      if (this._state.active_session) this._view = "session"; else if (["finish", "cancel"].includes(action)) this._view = "reports";
    } catch (error) { if (this._open && generation === this._requestGeneration) this._error = formatApiError(error); }
    finally { if (generation === this._requestGeneration) this._busy = false; }
  }
  _toggleDraft(kind, id, checked) { const values = new Set(this._draft[kind]); checked ? values.add(id) : values.delete(id); this._draft = { ...this._draft, [kind]: [...values] }; }
  _readinessLabel(code) {
    const fallback = {
      alarm_not_disarmed: "The alarm must be disarmed.",
      alarm_transition_or_incident_active: "An alarm delay or incident is still active.",
      sos_incident_active: "An SOS or Duress incident is active.",
      system_restore_active: "A system restore is in progress.",
      session_already_active: "Another guided test session is active.",
      credential_enrollment_active: "Credential enrollment is active. Credential observations may be limited.",
      rf_pairing_active: "RF pairing is active. Finish pairing before relying on RF walk-test results.",
    };
    return this._tr(`sensors.guidedTest.readiness.${code}`, fallback[code] || String(code || "").replaceAll("_", " "));
  }
  _applyPreset(preset, catalog) {
    const enabledSensors = (catalog.sensors || []).filter(item => item.enabled).map(item => item.id);
    const enabledCredentials = (catalog.credentials || []).filter(item => item.enabled !== false).map(item => item.id);
    const enabledReaders = (catalog.readers || []).filter(item => item.enabled !== false).map(item => item.id);
    const enabledNotifications = (catalog.notification_devices || []).filter(item => item.enabled).map(item => item.id);
    const enabledActions = (catalog.action_targets || []).filter(item => item.enabled !== false).map(item => item.id);
    const presets = {
      full_installation: { session_type: "full_installation", sensor_ids: enabledSensors, credential_ids: enabledCredentials, reader_ids: enabledReaders, notification_device_ids: enabledNotifications, action_target_ids: enabledActions, phases: [...PHASES] },
      sensors: { session_type: "selected_sensors", sensor_ids: enabledSensors, credential_ids: [], reader_ids: [], notification_device_ids: [], action_target_ids: [], phases: ["walk_test", "review"] },
      credentials: { session_type: "post_maintenance", sensor_ids: [], credential_ids: enabledCredentials, reader_ids: enabledReaders, notification_device_ids: [], action_target_ids: [], phases: ["credentials", "review"] },
      notifications: { session_type: "post_maintenance", sensor_ids: [], credential_ids: [], reader_ids: [], notification_device_ids: enabledNotifications, action_target_ids: [], phases: ["notifications", "review"] },
      actions: { session_type: "post_maintenance", sensor_ids: [], credential_ids: [], reader_ids: [], notification_device_ids: [], action_target_ids: enabledActions, phases: ["actions", "review"] },
    };
    this._draft = { ...this._draft, zone_ids: [], ...(presets[preset] || presets.full_installation) };
  }
  async _create() { if (!this._draft.acknowledged) { this._error = this._tr("sensors.guidedTest.errors.acknowledge", "Confirm the safety notice before starting."); return; }
    await this._command("create", this._draft); if (this._state?.active_session) await this._command("start"); }

  _renderSetup() {
    const catalog = this._state?.catalog || { sensors: [], zones: [], modes: [], credentials: [], readers: [], notification_devices: [], action_targets: [] };
    const readiness = this._state?.readiness || { ready: false, blockers: [], warnings: [] };
    const ready = readiness.ready;
    return html`<div class="alert"><strong>${this._tr("sensors.guidedTest.shadow.title", "Shadow test: alarm stays disarmed")}</strong><br>
      ${this._tr("sensors.guidedTest.shadow.body", "Physical sensor and credential activity is observed, but live alarm delays, incidents, recipes, and outputs are suppressed for selected items.")}</div>
      ${readiness.blockers?.length ? html`<div class="alert error"><strong>${this._tr("sensors.guidedTest.notReady", "The test cannot start until the readiness checks pass.")}</strong><div class="readiness-list">${readiness.blockers.map(item => html`<div class="readiness-item">${this._readinessLabel(item.code)}</div>`)}</div></div>` : ""}
      ${readiness.warnings?.length ? html`<div class="alert warning"><strong>${this._tr("sensors.guidedTest.readiness.warningTitle", "Readiness warning")}</strong><div class="readiness-list">${readiness.warnings.map(item => html`<div class="readiness-item">${this._readinessLabel(item.code)}</div>`)}</div></div>` : ""}
      <h3>${this._tr("sensors.guidedTest.setup.presets", "Quick test presets")}</h3>
      <div class="preset-list">
        ${["full_installation", "sensors", "credentials", "notifications", "actions"].map(preset => html`<button type="button" @click=${() => this._applyPreset(preset, catalog)}>${this._tr(`sensors.guidedTest.presets.${preset}`, ({full_installation:"Full installation",sensors:"All alarm sensors",credentials:"Credentials and readers",notifications:"Notifications only",actions:"Sirens and actions only"})[preset])}</button>`)}
      </div>
      <div class="grid"><section class="card"><h3>${this._tr("sensors.guidedTest.setup.session", "Session")}</h3>
        <label class="field">${this._tr("sensors.guidedTest.setup.name", "Session name")}<input type="text" .value=${this._draft.name} @input=${e => this._draft = {...this._draft, name: e.target.value}} placeholder=${this._tr("sensors.guidedTest.setup.namePlaceholder", "Installation test")}></label>
        <label class="field">${this._tr("sensors.guidedTest.setup.sessionType", "Session type")}<select .value=${this._draft.session_type} @change=${e => this._draft = {...this._draft, session_type: e.target.value}}>${["full_installation","selected_zones","selected_sensors","post_maintenance","failed_items_retest"].map(type => html`<option value=${type} ?selected=${String(type) === String(this._draft.session_type)}>${this._tr(`sensors.guidedTest.sessionTypes.${type}`, String(type).replaceAll("_", " "))}</option>`)}</select></label>
        <label class="field">${this._tr("sensors.guidedTest.setup.duration", "Duration (minutes)")}<input type="number" min="1" max=${this._state?.limits?.max_duration_minutes || 60} .value=${String(this._draft.duration_minutes)} @input=${e => this._draft = {...this._draft, duration_minutes: Number(e.target.value)}}></label>
        <label class="field">${this._tr("sensors.guidedTest.setup.mode", "Mode reference (optional)")}<select @change=${e => this._draft = {...this._draft, mode_id: e.target.value}}><option value="">${this._tr("sensors.guidedTest.setup.noMode", "No mode reference")}</option>${catalog.modes.map(mode => html`<option value=${mode.id}>${mode.name}</option>`)}</select></label>
        <h3>${this._tr("sensors.guidedTest.setup.phases", "Test phases")}</h3><div class="check-list">${PHASES.map(phase => html`<label class="check-row"><input type="checkbox" .checked=${this._draft.phases.includes(phase)} @change=${e => this._toggleDraft("phases", phase, e.target.checked)}>${this._phaseLabel(phase)}</label>`)}</div>
      </section><section class="card"><h3>${this._tr("sensors.guidedTest.setup.zones", "Zones")}</h3><div class="check-list">${catalog.zones.map(zone => html`<label class="check-row"><input type="checkbox" .checked=${this._draft.zone_ids.includes(zone.id)} @change=${e => this._toggleDraft("zone_ids", zone.id, e.target.checked)}>${zone.name} <span class="muted">(${zone.sensor_ids.length})</span></label>`)}</div>
        <h3 style="margin-top:18px">${this._tr("sensors.guidedTest.setup.sensors", "Individual sensors")}</h3><div class="check-list">${catalog.sensors.map(sensor => html`<label class="check-row"><input type="checkbox" .checked=${this._draft.sensor_ids.includes(sensor.id)} @change=${e => this._toggleDraft("sensor_ids", sensor.id, e.target.checked)}>${sensor.name} <span class="muted">${this._sensorType(sensor.type)}</span></label>`)}</div>
      </section></div>
      <div class="grid" style="margin-top:16px"><section class="card"><h3>${this._tr("sensors.guidedTest.setup.credentials", "Credentials and readers")}</h3>
        <p class="muted">${this._tr("sensors.guidedTest.setup.credentialsHelp", "Choose the real credentials and readers that may be presented during the shadow session.")}</p>
        <div class="check-list">${catalog.credentials.map(item => html`<label class="check-row"><input type="checkbox" .checked=${this._draft.credential_ids.includes(item.id)} @change=${e => this._toggleDraft("credential_ids", item.id, e.target.checked)}>${item.name} <span class="muted">${this._credentialType(item.type)}</span></label>`)}</div>
        <h3 style="margin-top:18px">${this._tr("sensors.guidedTest.setup.readers", "Credential readers")}</h3><div class="check-list">${catalog.readers.map(item => html`<label class="check-row"><input type="checkbox" .checked=${this._draft.reader_ids.includes(item.id)} @change=${e => this._toggleDraft("reader_ids", item.id, e.target.checked)}>${item.name}</label>`)}</div>
      </section><section class="card"><h3>${this._tr("sensors.guidedTest.setup.outputs", "Notifications and outputs")}</h3>
        <p class="muted">${this._tr("sensors.guidedTest.setup.outputsHelp", "Selected notification targets can receive an explicit test during the notification phase. Selected outputs remain off unless you deliberately run a PIN-protected focused live test during the output phase.")}</p>
        <div class="check-list">${catalog.notification_devices.map(item => html`<label class="check-row"><input type="checkbox" .checked=${this._draft.notification_device_ids.includes(item.id)} @change=${e => this._toggleDraft("notification_device_ids", item.id, e.target.checked)}>${item.name} <span class="muted">${this._tr("sensors.guidedTest.setup.notificationTarget", "Notification target")}</span></label>`)}</div>
        <h3 style="margin-top:18px">${this._tr("sensors.guidedTest.setup.actionTargets", "Action and siren targets")}</h3><div class="check-list">${catalog.action_targets.map(item => html`<label class="check-row"><input type="checkbox" .checked=${this._draft.action_target_ids.includes(item.id)} @change=${e => this._toggleDraft("action_target_ids", item.id, e.target.checked)}>${item.name} <span class="muted">${item.entity_id}</span></label>`)}</div>
      </section></div>
      <label class="check-row" style="margin-top:16px"><input type="checkbox" .checked=${this._draft.acknowledged} @change=${e => this._draft = {...this._draft, acknowledged: e.target.checked}}>${this._tr("sensors.guidedTest.setup.acknowledge", "I understand this is a shadow test and does not prove live alarm outputs.")}</label>
      <div class="actions" style="margin-top:16px"><button class="primary" ?disabled=${this._busy || !ready} @click=${() => this._create()}>${this._tr("sensors.guidedTest.actions.start", "Start guided test")}</button></div>`;
  }

  _time(value) {
    return formatTime(value, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      fallback: "—",
    });
  }
  _dateTime(value) {
    return formatDateTime(value, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      fallback: "—",
    });
  }
  _phaseLabel(phase) { return this._tr(`sensors.guidedTest.phases.${phase}`, ({walk_test:"Walk test",delays:"Delay review",credentials:"Credentials",notifications:"Notifications",actions:"Actions and outputs",review:"Review"})[phase] || phase); }
  _statusLabel(status) { return this._tr(`sensors.guidedTest.status.${status}`, String(status || "unknown").replaceAll("_", " ")); }
  _credentialType(type) {
    // Tag scans report the kind of ID they carried, such as "hardware_uid".
    const known = { fingerprint: "Fingerprint", rfid: "RFID", tag: "Tag", action_tag: "Runs actions" };
    const key = known[type] ? type : "tag";
    return this._tr(`users.credentialsManager.types.${key}`, known[key]);
  }
  _sensorType(type) { return formatSensorType(type, key => this.t?.(key) ?? key); }
  _observationList(codes, separator = ", ") {
    const known = { open: "Open", closed: "Closed", activation: "Detected" };
    return (codes || []).map(code => this._tr(
      `mqttWizard.values.${code === "activation" ? "detected" : code}`, known[code] || code,
    )).join(separator);
  }
  _eventSubject(event) {
    const catalog = this._state?.catalog?.sensors || [];
    const named = this._state?.active_session?.items?.[event.sensor_id]?.name
      || catalog.find(sensor => sensor.id === event.sensor_id)?.name;
    return named || event.sensor_id || event.user_name || "";
  }
  _eventLabel(type) { return this._tr(`sensors.guidedTest.event.${type}`, String(type || "observation").replaceAll("_", " ")); }
  async _finish() {
    const items = Object.values(this._state?.active_session?.items || {});
    const incomplete = items.filter(item => item.status !== "passed").length;
    const message = incomplete
      ? this._tr("sensors.guidedTest.confirm.finishIncomplete", "Finish now? {count} selected sensors will be saved as incomplete or needing review.", { count: incomplete })
      : this._tr("sensors.guidedTest.confirm.finish", "Finish this guided test and save its report?");
    if (await rubiseConfirm(this, message)) this._command("finish");
  }
  async _cancel() {
    if (await rubiseConfirm(this, this._tr("sensors.guidedTest.confirm.cancel", "Cancel this guided test? A cancelled report will be retained."), { danger: true })) this._command("cancel");
  }
  _renderSession() {
    const s = this._state.active_session; if (!s) return this._renderReports(); const items = Object.values(s.items || {}); const passed = items.filter(i => i.status === "passed").length; const pct = items.length ? Math.round(passed / items.length * 100) : 0;
    return html`<div class="session-head"><div><h3>${s.name}</h3><div class="muted">${this._tr("sensors.guidedTest.session.expires", "Expires {value}", {value: this._time(s.expires_at)})}</div></div><div class="actions">${s.status === "paused" ? html`<button @click=${() => this._command("resume")}>${this._tr("sensors.guidedTest.actions.resume", "Resume")}</button>` : html`<button @click=${() => this._command("pause")}>${this._tr("sensors.guidedTest.actions.pause", "Pause")}</button>`}<button @click=${() => this._finish()}>${this._tr("sensors.guidedTest.actions.finish", "Finish and save report")}</button><button class="danger" @click=${() => this._cancel()}>${this._tr("common.cancel", "Cancel")}</button></div></div>
      <div class="summary"><div class="metric"><strong>${items.length}</strong><span>${this._tr("sensors.guidedTest.metrics.total", "Selected")}</span></div><div class="metric"><strong>${passed}</strong><span>${this._tr("sensors.guidedTest.metrics.passed", "Passed")}</span></div><div class="metric"><strong>${items.filter(i=>i.status==="in_progress").length}</strong><span>${this._tr("sensors.guidedTest.metrics.progress", "In progress")}</span></div><div class="metric"><strong>${items.filter(i=>["unavailable","inaccessible","needs_review"].includes(i.status)).length}</strong><span>${this._tr("sensors.guidedTest.metrics.attention", "Needs review")}</span></div><div class="metric"><strong>${s.credential_observations?.length || 0}</strong><span>${this._tr("sensors.guidedTest.metrics.credentials", "Credentials")}</span></div></div>
      <div class="progress"><span style=${`width:${pct}%`}></span></div><div class="phase-tabs">${s.phases.map(phase => html`<button class=${s.phase===phase?"active":""} @click=${() => this._command("phase", {phase})}>${this._phaseLabel(phase)}</button>`)}</div>
      <div class="phase-body">${s.phase === "walk_test" ? html`<div class="sensor-list">${items.map(item => html`<div class="sensor-row"><div><strong>${item.name}</strong><span class="muted">${this._sensorType(item.sensor_type)} · ${this._observationList(item.requires, " + ")} · ${this._observationList(item.observed) || this._tr("sensors.guidedTest.waiting", "Waiting for physical activity")}</span></div><div class="actions"><span class=${`badge ${item.status}`}>${this._statusLabel(item.status)}</span>${item.status !== "passed" ? html`<button @click=${() => this._command("needs_review", {sensor_id:item.sensor_id})}>${this._tr("sensors.guidedTest.actions.needsReview", "Needs review")}</button><button @click=${() => this._command("inaccessible", {sensor_id:item.sensor_id})}>${this._tr("sensors.guidedTest.actions.inaccessible", "Inaccessible")}</button><button @click=${() => this._command("skip", {sensor_id:item.sensor_id})}>${this._tr("sensors.guidedTest.actions.skip", "Skip")}</button>`:html`<button @click=${() => this._command("retest_sensor", {sensor_id:item.sensor_id})}>${this._tr("sensors.guidedTest.actions.retest", "Retest")}</button>`}</div></div>`)}</div>` : this._renderPhase(s)}
      </div><section class="card" style="margin-top:16px"><h3>${this._tr("sensors.guidedTest.events", "Recent observations")}</h3><div class="event-list">${[...(s.events||[])].reverse().slice(0,25).map(event => html`<div class="event"><span class="muted">${this._time(event.ts)}</span><span>${this._eventLabel(event.type)} ${this._eventSubject(event)}</span></div>`)}</div></section>`;
  }
  _renderPhaseResult(result) {
    if (!result) return html``;
    // A test RUBISE ran itself carries technical English details for the
    // exported report. On screen, the outcome and what was tested are enough.
    const evidence = result.evidence || {};
    const detail = Object.keys(evidence).length
      ? evidence.target_name || evidence.device_name || evidence.mode_name || ""
      : result.summary || result.limitations || "";
    return html`<div class="alert" style="margin-top:14px"><strong>${this._statusLabel(result.status)}</strong>${detail ? html` · ${detail}` : ""}</div>`;
  }

  _reviewControls(phase) {
    return html`<div class="actions" style="margin-top:14px">
      <button @click=${() => this._command("phase_result", {phase,status:"needs_review",summary:this._tr("sensors.guidedTest.phaseResult.reviewed", "Reviewed in shadow mode; live confirmation may still be required.")})}>${this._tr("sensors.guidedTest.actions.needsReview", "Needs review")}</button>
      <button @click=${() => this._command("phase_result", {phase,status:"inaccessible",limitations:this._tr("sensors.guidedTest.phaseResult.inaccessible", "Could not be safely reached during this session.")})}>${this._tr("sensors.guidedTest.actions.inaccessible", "Inaccessible")}</button>
      <button @click=${() => this._command("phase_result", {phase,status:"skipped"})}>${this._tr("sensors.guidedTest.actions.skip", "Skip")}</button>
    </div>`;
  }

  async _testOutput(target) {
    const message = this._tr("sensors.guidedTest.actions.confirmOutput", "Run a focused live test of {target}? The selected device may switch, sound, or move. The alarm state will not change.", {target: target.name});
    if (!(await rubiseConfirm(this, message))) return;
    await this._command("test_action", {target_id: target.id, pin: this._adminPin, confirm_risky: true});
    this._adminPin = "";
  }

  _renderPhase(s) {
    const phase = s.phase;
    const result = s.phase_results?.[phase];
    const catalog = this._state?.catalog || {};
    const observations = s.credential_observations || [];
    const selectedNotifications = (catalog.notification_devices || []).filter(item => (s.notification_device_ids || []).includes(item.id));
    const selectedActions = (catalog.action_targets || []).filter(item => (s.action_target_ids || []).includes(item.id));
    let body = html``;

    if (phase === "delays") {
      const timing = s.mode_snapshot;
      body = html`${timing ? html`<div class="evidence">
        <div class="evidence-row"><span class="muted">${this._tr("sensors.guidedTest.delays.mode", "Mode reference")}</span><strong>${timing.name}</strong></div>
        <div class="evidence-row"><span class="muted">${this._tr("sensors.guidedTest.delays.exit", "Exit delay")}</span><span>${timing.exit_delay}s</span></div>
        <div class="evidence-row"><span class="muted">${this._tr("sensors.guidedTest.delays.entry", "Entry delay")}</span><span>${timing.entry_delay}s</span></div>
        <div class="evidence-row"><span class="muted">${this._tr("sensors.guidedTest.delays.trigger", "Trigger delay")}</span><span>${timing.trigger_delay}s</span></div>
      </div><button class="primary" ?disabled=${this._busy} @click=${() => this._command("rehearse_delays")}>${this._tr("sensors.guidedTest.actions.rehearseDelays", "Run shadow delay rehearsal")}</button>` : html`<div class="alert">${this._tr("sensors.guidedTest.delays.noMode", "Select a mode reference when creating the session to rehearse its timing configuration.")}</div>`}`;
    } else if (phase === "credentials") {
      body = html`<div class="sensor-list">${observations.length ? observations.map(o => html`<div class="sensor-row"><div><strong>${o.user_name || o.tag_name || this._tr("common.unknown", "Unknown")}</strong><span class="muted">${o.reader_name || this._tr("sensors.guidedTest.unknownReader", "Unknown reader")} · ${this._credentialType(o.credential_type)}</span></div><span class=${`badge ${o.status}`}>${this._statusLabel(o.status)}</span></div>`) : html`<div class="alert">${this._tr("sensors.guidedTest.credentials.waiting", "Present a real credential at a configured reader. Recognition is recorded, but no alarm action will run.")}</div>`}</div>`;
    } else if (phase === "notifications") {
      body = selectedNotifications.length ? html`<div class="sensor-list">${selectedNotifications.map(device => html`<div class="sensor-row"><div><strong>${device.name}</strong><span class="muted">${device.enabled ? this._tr("common.enabled", "Enabled") : this._tr("common.disabled", "Disabled")}</span></div><button ?disabled=${this._busy || !device.enabled} @click=${() => this._command("test_notification", {device_id: device.id})}>${this._tr("sensors.guidedTest.actions.sendNotification", "Send test notification")}</button></div>`)}</div>` : html`<div class="alert">${this._tr("sensors.guidedTest.notifications.none", "No notification target was selected for this session.")}</div>`;
    } else if (phase === "actions") {
      body = html`<div class="alert warning"><strong>${this._tr("sensors.guidedTest.actions.liveTitle", "Focused live output test")}</strong><br>${this._tr("sensors.guidedTest.actions.liveWarning", "This optional test can activate the selected device. It requires explicit confirmation and an administrator PIN. It never arms or disarms RUBISE.")}</div>
        <label class="field">${this._tr("sensors.guidedTest.actions.adminPin", "Administrator PIN")}<input type="password" inputmode="numeric" autocomplete="off" .value=${this._adminPin} @input=${event => this._adminPin = event.target.value}></label>
        ${selectedActions.length ? html`<div class="sensor-list">${selectedActions.map(target => html`<div class="sensor-row"><div><strong>${target.name}</strong><span class="muted">${target.entity_id}</span></div><button class="danger" ?disabled=${this._busy || !this._adminPin} @click=${() => this._testOutput(target)}>${this._tr("sensors.guidedTest.actions.testOutput", "Run focused test")}</button></div>`)}</div>` : html`<div class="alert">${this._tr("sensors.guidedTest.actions.none", "No action or siren target was selected for this session.")}</div>`}`;
    } else if (phase === "review") {
      body = html`<div class="evidence">${Object.entries(s.phase_results || {}).map(([key, value]) => html`<div class="evidence-row"><span>${this._phaseLabel(key)}</span><span class=${`badge ${value.status}`}>${this._statusLabel(value.status)}</span></div>`)}</div>`;
    }

    return html`<section class="card">
      <h3>${this._phaseLabel(phase)}</h3>
      <p class="muted">${this._tr(`sensors.guidedTest.phaseHelp.${phase}`, "Review this phase without changing the live alarm state. Record limitations or items that need review.")}</p>
      ${body}
      ${this._reviewControls(phase)}
      ${this._renderPhaseResult(result)}
    </section>`;
  }  _renderReports() {
    const reports = this._state?.reports || [];
    return html`<div class="report-list">${reports.length ? reports.map(report => html`<section class="card report"><div><h3>${report.name}</h3><div class="muted">${this._dateTime(report.completed_at)} · ${this._statusLabel(report.status)} · ${Object.entries(report.summary || {}).map(([key, value]) => `${value} ${this._statusLabel(key)}`).join(" · ")}</div></div><div class="actions"><button @click=${() => this._downloadJson(report)}>${this._tr("sensors.guidedTest.reports.json", "JSON")}</button><button @click=${() => this._downloadCsv(report)}>${this._tr("sensors.guidedTest.reports.csv", "CSV")}</button><button @click=${() => this._printReport(report)}>${this._tr("common.print", "Print")}</button></div></section>`) : html`<div class="alert">${this._tr("sensors.guidedTest.reports.empty", "No guided test reports yet.")}</div>`}</div>`;
  }
  _saveBlob(content, type, filename) {
    const url = URL.createObjectURL(new Blob([content], { type }));
    const link = document.createElement("a");
    link.href = url; link.download = filename; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  _downloadJson(report) { this._saveBlob(JSON.stringify(report, null, 2), "application/json", `rubise-guided-test-${report.report_id}.json`); }
  _downloadCsv(report) {
    const quote = value => `"${String(value ?? "").replaceAll('"', '""')}"`;
    const rows = [["sensor_id", "sensor_name", "sensor_type", "status", "required", "observed", "note"]];
    Object.values(report.items || {}).forEach(item => rows.push([item.sensor_id, item.name, item.sensor_type, item.status, (item.requires || []).join("|"), (item.observed || []).join("|"), item.note || ""]));
    this._saveBlob(rows.map(row => row.map(quote).join(",")).join("\r\n"), "text/csv", `rubise-guided-test-${report.report_id}.csv`);
  }
  _printReport(report) {
    const escape = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[char]);
    const items = Object.values(report.items || {}).map(item => `<tr><td>${escape(item.name)}</td><td>${escape(this._sensorType(item.sensor_type))}</td><td>${escape(this._statusLabel(item.status))}</td><td>${escape(this._observationList(item.observed))}</td></tr>`).join("");
    const heading = [
      this._tr("sensorAlerts.fields.sensor", "Sensor"),
      this._tr("sensors.fields.sensorType", "Sensor type"),
      this._tr("sensorAlerts.deviceRules.status", "Status"),
      this._tr("sensors.guidedTest.events", "Observed events"),
    ].map(label => `<th>${escape(label)}</th>`).join("");
    // Printing from a hidden frame needs no pop-up permission.
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0";
    document.body.appendChild(frame);
    const page = frame.contentWindow;
    page.onafterprint = () => setTimeout(() => frame.remove(), 250);
    setTimeout(() => frame.remove(), 60000);
    page.document.write(`<!doctype html><title>${escape(report.name)}</title><style>body{font:14px system-ui;margin:32px;color:#111}table{width:100%;border-collapse:collapse}th,td{text-align:left;padding:8px;border:1px solid #bbb}h1{font-size:24px}</style><h1>${escape(report.name)}</h1><p>${escape(this._dateTime(report.completed_at))}</p><table><thead><tr>${heading}</tr></thead><tbody>${items}</tbody></table>`);
    page.document.close(); page.focus(); page.print();
  }
  render() { if (!this._open) return html``; return html`<div class="backdrop" @click=${() => this.close()}></div><section class="dialog" role="dialog" aria-modal="true" aria-labelledby="guided-test-title"><header><div class="header-icon" aria-hidden="true"><ha-icon icon="mdi:clipboard-check-outline"></ha-icon></div><div><h2 id="guided-test-title">${this._tr("sensors.guidedTest.title", "Guided alarm test")}</h2><p class="subtitle">${this._tr("sensors.guidedTest.subtitle", "Verify sensors, credentials, delays, notifications, and outputs in a controlled shadow session.")}</p></div><button class="close" aria-label=${this._tr("common.close", "Close")} @click=${() => this.close()}>×</button></header><div class="content"><div class="tabs"><button class=${this._view!=="reports"?"active":""} @click=${()=>this._view=this._state?.active_session?"session":"setup"}>${this._tr("sensors.guidedTest.tabs.session", "Test session")}</button><button class=${this._view==="reports"?"active":""} @click=${()=>this._view="reports"}>${this._tr("sensors.guidedTest.tabs.reports", "Reports")}</button><button @click=${()=>this._load()}>${this._tr("common.refresh", "Refresh")}</button></div>${this._error?html`<div class="alert error">${this._error}</div>`:""}${this._loading?html`<div class="alert">${this._tr("common.loading", "Loading…")}</div>`:this._view==="reports"?this._renderReports():this._state?.active_session?this._renderSession():this._renderSetup()}</div></section>`; }
}
customElements.define("rubise-guided-test-dialog", RubiseGuidedTestDialog);

export async function openGuidedTestDialog(options) {
  let dialog=document.querySelector("rubise-guided-test-dialog");
  if(!dialog){dialog=document.createElement("rubise-guided-test-dialog");document.body.appendChild(dialog);}
  await dialog.show(options);
}







