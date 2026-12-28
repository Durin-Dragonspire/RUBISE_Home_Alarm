export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";
import "./context_help_button.js?v=6";
import "./context_help_dialog.js?v=15";
import { submitDialogMutation } from "./dialog_commit.js?v=4";

import { formatDateTime, formatNotificationGroupLabel, getLit } from "../utils.js?v=34";
import { notificationPeople, notificationTargetAppKey, notificationTargetCatalog, notificationTargetDisplayName } from "../notification_targets_ui.js?v=4";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";

const { LitElement, html, css } = getLit();

const BEHAVIORS = ["silent_duress", "loud_panic", "incident_only", "trigger_alarm"];
const PROFILES = ["duress", "sos"];
const RECIPIENT_CHECK_DEBOUNCE_MS = 400;
const SAFE_TEST_RECEIPT_CHECKS = 10;
const GUIDE_STEPS = ["stepStart", "stepAction", "stepWho", "stepTest"];

class HomeAlarmSos extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    t: { attribute: false },
    language: { attribute: false },
    clockFormat: { attribute: false },
    _form: { state: true },
    _dirty: { state: true },
    _error: { state: true },
    _dialog: { state: true },
    _sourceForm: { state: true },
    _saving: { state: true },
    _pinError: { state: true },
    _pinErrorCard: { state: true },
    _helpOpen: { state: true },
    _recipientCheck: { state: true },
    _guideOpen: { state: true },
    _guideStep: { state: true },
    _safeTest: { state: true },
    _safeTestSending: { state: true },
    _safeTestError: { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display:block; }
    .page { display:flex; flex-direction:column; gap:var(--rubise-space-4); }
    ha-card { overflow:hidden; border-radius:var(--rubise-radius-lg); }
    .page > ha-alert { margin:0; }
    .card-pad { padding:var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5); }

    /* ── Page header ────────────────────────────────────────── */
    .grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:var(--rubise-space-4); align-items:start; }
    .section-title {
      font:var(--rubise-font-card-title);
      color:var(--rubise-text);
      margin-bottom:var(--rubise-space-3);
    }

    /* ── Status ─────────────────────────────────────────────── */
    .status-pill, .badge {
      display:inline-flex; align-items:center; gap:6px;
      width:max-content; max-width:100%; min-height:24px;
      border-radius:var(--rubise-radius-pill); padding:2px 10px;
      font-size:12px; font-weight:600; line-height:1.2;
      border:1px solid transparent;
      color:var(--rubise-text-2); background:var(--rubise-neutral-tint);
      overflow-wrap:anywhere;
    }
    .status-pill { min-height:30px; padding:4px 14px; font-size:12.5px; letter-spacing:.03em; text-transform:uppercase; }
    .status-pill.ready, .badge-ok { color:var(--rubise-success-text); background:var(--rubise-success-tint); }
    .status-pill.active, .badge-critical { color:var(--rubise-on-accent); background:var(--rubise-danger); }
    .status-pill.acknowledged, .badge-warning { color:var(--rubise-warning-text); background:var(--rubise-warning-tint); }
    .muted { font:var(--rubise-font-meta); font-size:13px; color:var(--rubise-text-2); }

    /* ── Fields ─────────────────────────────────────────────── */
    .field {
      display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:var(--rubise-space-3) var(--rubise-space-4);
      padding:var(--rubise-space-3) 0; border-top:1px solid var(--rubise-border);
    }
    .field:first-of-type { border-top:0; }
    .field-main { min-width:0; flex:1 1 300px; }
    .field-label { font:var(--rubise-font-label); color:var(--rubise-text); }
    .field-desc { font:var(--rubise-font-meta); color:var(--rubise-text-2); margin-top:2px; }
    .actions { display:flex; gap:var(--rubise-space-2); flex-wrap:wrap; align-items:center; justify-content:flex-end; flex:0 0 auto; }
    .actions rubise-button { white-space:nowrap; }
    .pin-subsection { margin-top:var(--rubise-space-4); padding-top:var(--rubise-space-4); border-top:1px solid var(--rubise-border); }
    .pin-subsection-title {
      font:var(--rubise-font-eyebrow); letter-spacing:.06em; text-transform:uppercase; color:var(--rubise-text-2);
      margin-bottom:var(--rubise-space-2);
    }
    .save-row {
      display:flex; justify-content:flex-end; align-items:center; gap:var(--rubise-space-3);
      padding-top:var(--rubise-space-4); border-top:1px solid var(--rubise-border); margin-top:var(--rubise-space-2);
    }
    .dirty { color:var(--rubise-warning-text); font-size:12px; font-weight:600; }
    select.ha-select { min-width:190px; max-width:100%; }

    /* ── Rows ───────────────────────────────────────────────── */
    .source-row, .incident-row {
      display:grid; grid-template-columns:minmax(0, 1fr) auto; gap:var(--rubise-space-4); align-items:center;
      padding:var(--rubise-space-3) 0; border-top:1px solid var(--rubise-border);
    }
    .source-row:first-child, .incident-row:first-child { border-top:0; }
    .name { font:var(--rubise-font-label); font-weight:600; color:var(--rubise-text); overflow-wrap:anywhere; }
    .meta { font:var(--rubise-font-meta); color:var(--rubise-text-2); margin-top:3px; overflow-wrap:anywhere; }
    .badge-row { display:flex; gap:6px; flex-wrap:wrap; margin-top:var(--rubise-space-2); }
    .info-box, .advanced-box {
      border:1px solid var(--rubise-border-soft); border-radius:var(--rubise-radius-md);
      padding:var(--rubise-space-3) var(--rubise-space-4); background:var(--rubise-surface-inset);
      margin-top:var(--rubise-space-3);
    }
    .advanced-box summary { cursor:pointer; font:var(--rubise-font-label); font-weight:600; color:var(--rubise-text); }
    .guide-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:var(--rubise-space-2); }
    .guide-item {
      border:1px solid var(--rubise-border-soft); border-radius:var(--rubise-radius-sm);
      padding:var(--rubise-space-3); background:var(--rubise-surface);
    }
    .guide-title { font:var(--rubise-font-label); font-weight:600; color:var(--rubise-text); }
    .guide-desc { font:var(--rubise-font-meta); color:var(--rubise-text-2); margin-top:3px; }
    .details-block summary { cursor:pointer; font-weight:600; margin-top:var(--rubise-space-2); }
    .event-list { margin:var(--rubise-space-2) 0 0; padding-left:18px; font:var(--rubise-font-meta); color:var(--rubise-text-2); line-height:1.6; }

    /* ── Expandable cards ───────────────────────────────────── */
    .expand-card { display:block; }
    .expand-card > summary {
      list-style:none; cursor:pointer;
      padding:var(--rubise-space-4) var(--rubise-space-5);
      display:grid; grid-template-columns:minmax(0, 1fr) auto; gap:var(--rubise-space-3); align-items:center;
    }
    .expand-card > summary:hover { background:var(--rubise-neutral-tint); }
    .expand-card > summary::-webkit-details-marker { display:none; }
    .expand-title-row { display:flex; gap:var(--rubise-space-3); align-items:center; flex-wrap:wrap; }
    .expand-title { font:var(--rubise-font-card-title); color:var(--rubise-text); }
    .expand-subtitle { font:var(--rubise-font-meta); color:var(--rubise-text-2); margin-top:3px; }
    .expand-chevron { transition:transform var(--rubise-transition); color:var(--rubise-text-2); }
    .expand-card[open] .expand-chevron { transform:rotate(180deg); }
    .expand-body { border-top:1px solid var(--rubise-border); padding:var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5); background:var(--rubise-surface-inset); }

    /* ── Readiness / preview ────────────────────────────────── */
    .readiness-list { display:grid; gap:var(--rubise-space-2); margin-top:var(--rubise-space-3); }
    .readiness-item {
      display:grid; grid-template-columns:auto minmax(0, 1fr); gap:var(--rubise-space-3); align-items:start;
      padding:var(--rubise-space-3); border:1px solid var(--rubise-border-soft); border-radius:var(--rubise-radius-sm);
      background:var(--rubise-surface);
    }
    .readiness-item ha-icon { width:20px; height:20px; margin-top:1px; --mdc-icon-size:20px; }
    .readiness-item.ok ha-icon { color:var(--rubise-success-text); }
    .readiness-item.warning ha-icon { color:var(--rubise-warning-text); }
    .readiness-item.info ha-icon { color:var(--rubise-accent-text); }
    .readiness-title { font:var(--rubise-font-label); font-weight:600; color:var(--rubise-text); }
    .readiness-desc { font:var(--rubise-font-meta); color:var(--rubise-text-2); margin-top:2px; }
    .preview-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:var(--rubise-space-2); margin-top:var(--rubise-space-3); }
    .preview-card {
      border:1px solid var(--rubise-border-soft); border-radius:var(--rubise-radius-sm);
      padding:var(--rubise-space-3); background:var(--rubise-surface); min-width:0;
    }
    .preview-value { font:var(--rubise-font-label); font-weight:600; color:var(--rubise-text); overflow-wrap:anywhere; margin-top:3px; }
    .pin-default-warning {
      display:grid; grid-template-columns:auto minmax(0, 1fr); align-items:start; gap:var(--rubise-space-3);
      margin-top:var(--rubise-space-4); padding:var(--rubise-space-3) var(--rubise-space-4);
      border-radius:var(--rubise-radius-sm); color:var(--rubise-text);
      background:var(--rubise-warning-tint);
      border:1px solid color-mix(in srgb, var(--rubise-warning) 34%, transparent);
    }
    .pin-default-warning ha-icon { color:var(--rubise-warning-text); width:24px; height:24px; }
    .pin-default-warning-text { min-width:0; font-size:13px; line-height:1.4; white-space:normal; overflow-wrap:normal; word-break:normal; }
    .pin-default-confirm { display:inline-flex; align-items:center; gap:6px; grid-column:2; margin-top:2px; white-space:normal; font-size:13px; font-weight:600; }
    .pin-default-confirm span { white-space:normal; overflow-wrap:normal; word-break:normal; }
    .check-grid { display:flex; flex-wrap:wrap; gap:var(--rubise-space-2) var(--rubise-space-4); justify-content:flex-end; }
    .check-row { display:inline-flex; align-items:center; gap:6px; font-size:13px; }
    .people-picker { padding:var(--rubise-space-3) 0; border-bottom:1px solid var(--rubise-border); }
    .person-row { display:grid; grid-template-columns:auto minmax(0, 1fr); align-items:center; gap:4px var(--rubise-space-2); padding:6px 0; cursor:pointer; }
    .person-main { display:contents; }
    .person-main .name { font-weight:600; color:var(--rubise-text); }
    .person-devices { grid-column:2; display:flex; flex-wrap:wrap; gap:6px; }
    .device-chip { display:inline-flex; align-items:center; gap:6px; font-size:12px; color:var(--secondary-text-color); }
    .device-chip ha-icon { --mdc-icon-size:16px; }
    .recipient-app { font-size:12px; color:var(--secondary-text-color); }

    /* ── Who gets told ──────────────────────────────────────── */
    .recipient-alert {
      display:grid; grid-template-columns:auto minmax(0, 1fr); gap:var(--rubise-space-3); align-items:start;
      padding:var(--rubise-space-3) var(--rubise-space-4); border-radius:var(--rubise-radius-md);
      color:var(--rubise-text); background:var(--rubise-warning-tint);
      border:2px solid var(--rubise-warning);
    }
    .recipient-alert ha-icon { color:var(--rubise-warning-text); }
    .recipient-alert-title { font:var(--rubise-font-label); font-weight:700; }
    .recipient-way {
      display:grid; grid-template-columns:minmax(0, 1fr) auto; gap:var(--rubise-space-3); align-items:center;
      padding:var(--rubise-space-2) 0; border-top:1px solid var(--rubise-border);
    }
    .recipient-way:first-child { border-top:0; }
    .guide-progress { font:var(--rubise-font-label); font-weight:600; color:var(--rubise-text); }
    .guide-nav { display:flex; justify-content:space-between; gap:var(--rubise-space-2); flex-wrap:wrap; }

    /* ── Dialogs ────────────────────────────────────────────── */
    .dialog-form { display:flex; flex-direction:column; gap:var(--rubise-space-4); min-width:0; }
    .dialog-field { display:grid; gap:6px; min-width:0; }
    .dialog-field label { font:var(--rubise-font-label); font-size:13px; font-weight:600; color:var(--rubise-text); }
    .dialog-field input {
      box-sizing:border-box; width:100%; min-width:0; min-height:42px;
      border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-xs);
      padding:10px 12px; color:var(--rubise-text); background:var(--rubise-surface-2); font:inherit;
    }
    .dialog-field input:focus { outline:none; border-color:var(--rubise-accent); box-shadow:0 0 0 1px var(--rubise-accent); }
    .dialog-field-help { font:var(--rubise-font-meta); color:var(--rubise-text-2); }
    .dialog-actions { display:flex; gap:var(--rubise-space-2); justify-content:flex-end; flex-wrap:wrap; border-top:1px solid var(--rubise-border); padding-top:var(--rubise-space-4); }
    .danger { --mdc-theme-primary:var(--rubise-danger); }
    .danger[raised] { --mdc-theme-on-primary:#fff; }

    @media (max-width: 720px) {
      .source-row, .incident-row { grid-template-columns:1fr; }
      .card-pad, .expand-card > summary { padding-left:var(--rubise-space-4); padding-right:var(--rubise-space-4); }
      .expand-body { padding:var(--rubise-space-4); }
      .actions { justify-content:flex-start; }
      .field { align-items:flex-start; flex-direction:column; }
      /* In a column the 300px basis would be a height. */
      .field-main { flex:0 1 auto; }
      .check-grid { justify-content:flex-start; }
      .pin-default-warning { grid-template-columns:auto minmax(0, 1fr); align-items:start; }
      .pin-default-confirm { grid-column:2; }
    }

  `);

  constructor() {
    super();
    this._form = null;
    this._dirty = false;
    this._error = null;
    this._dialog = null;
    this._sourceForm = {};
    this._saving = false;
    this._pinError = null;
    this._helpOpen = false;
    this._helpTrigger = null;
    this._helpScrollY = null;
    this._recipientCheck = { status: "loading" };
    this._recipientKey = null;
    this._recipientSeq = 0;
    this._recipientTimer = null;
    this._guideOpen = false;
    this._guideStep = 0;
    this._safeTest = { results: [] };
    this._safeTestSending = false;
    this._safeTestError = null;
    this._safeTestTimer = null;
    this._safeTestReceiptRequest = null;
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated && this.hass && this.config) this._queueRecipientCheck(0);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._recipientTimer);
    this._recipientTimer = null;
    this._recipientSeq += 1;
    clearTimeout(this._safeTestTimer);
  }

  _openHelp(event) {
    this._helpTrigger = event?.currentTarget || null;
    this._helpScrollY = window.scrollY;
    this._helpOpen = true;
  }

  _closeHelp() {
    this._helpOpen = false;
    const scrollY = this._helpScrollY;
    requestAnimationFrame(() => {
      if (Number.isFinite(scrollY)) window.scrollTo({ top: scrollY, behavior: "auto" });
      this._helpTrigger?.focus?.();
    });
  }

  updated(changedProps) {
    if (changedProps.has("config") && this.config) {
      const saved = this.config.security?.sos ?? {};
      if (!this._dirty) this._form = this._copySos(saved);
      else this._refreshPinFacts(saved);
    }
    this._syncRecipientCheck(changedProps);
  }

  // The same values Save would send for the fields the check can preview.
  _recipientDraft() {
    const f = this._form ?? {};
    return {
      notification_targets: {
        groups: [...(f.notification_targets?.groups ?? [])],
        devices: [...(f.notification_targets?.devices ?? [])],
        users: [...(f.notification_targets?.users ?? [])],
      },
      sos_pin_enabled: !!f.sos_pin_enabled,
      duress_pin_enabled: f.duress_pin_enabled !== false,
      sos_behavior: f.sos_behavior ?? "loud_panic",
      duress_behavior: f.duress_behavior ?? "silent_duress",
    };
  }

  // With nothing unsaved, the server answers from the saved route itself.
  _recipientBody() {
    return this._dirty ? { draft: this._recipientDraft() } : {};
  }

  _syncRecipientCheck(changedProps) {
    if (!this.hass?.callApi || !this.config) return;
    const key = JSON.stringify(this._recipientDraft());
    const first = this._recipientKey === null;
    const draftChanged = key !== this._recipientKey;
    const hassArrived = changedProps.has("hass") && !changedProps.get("hass");
    if (!draftChanged && !changedProps.has("config") && !hassArrived) return;
    this._recipientKey = key;
    if (draftChanged) this._recipientCheck = { status: "loading" };
    this._queueRecipientCheck(draftChanged && !first ? RECIPIENT_CHECK_DEBOUNCE_MS : 0);
  }

  _queueRecipientCheck(delay) {
    clearTimeout(this._recipientTimer);
    this._recipientSeq += 1;
    this._recipientTimer = setTimeout(() => {
      this._recipientTimer = null;
      this._runRecipientCheck();
    }, delay);
  }

  async _runRecipientCheck() {
    const seq = ++this._recipientSeq;
    let next = { status: "failed" };
    try {
      const data = await this.hass.callApi("POST", "home_alarm/sos/recipient_check", this._recipientBody());
      if (data?.schema_version === 1 && Array.isArray(data.ways) && typeof data.no_one_else === "boolean") {
        next = { status: "ready", data };
      }
    } catch (_error) {
      next = { status: "failed" };
    }
    if (seq === this._recipientSeq) this._recipientCheck = next;
  }

  _retryRecipientCheck() {
    this._recipientCheck = { status: "loading" };
    this._queueRecipientCheck(0);
  }

  _noOneElseWarning() {
    const check = this._recipientCheck;
    return !!this._form?.enabled && check?.status === "ready" && check.data.no_one_else === true;
  }

  _recipientWayLabel(way) {
    if (way?.kind === "sos_pin") return this._tr("sos.pins.sosTitle");
    if (way?.kind === "duress_pin") return this._tr("sos.pins.duressTitle");
    const name = way?.label || way?.id || "";
    return way?.kind === "phone_button" ? this._tr("sos.recipients.phoneWay", { name }) : name;
  }

  // "Pixel 9 (RUBISE app, Ana)": which phone, which app, whose.
  _recipientLabel(person) {
    const appKey = { rubise_app: "rubiseApp", companion_app: "companionApp" }[person?.app];
    const details = [appKey ? this._tr(`notifications.targets.${appKey}`) : "", person?.owner_name || ""]
      .filter((part) => part && part !== person?.name);
    const name = details.length ? `${person?.name ?? ""} (${details.join(", ")})` : (person?.name ?? "");
    return person?.via_escalation ? this._tr("sos.recipients.viaEscalation", { name }) : name;
  }

  _renderRecipientAlert() {
    if (!this._noOneElseWarning()) return "";
    const affected = this._recipientCheck.data.ways
      .filter((way) => way?.no_one_else)
      .map((way) => this._recipientWayLabel(way))
      .join(", ");
    return html`
      <div class="recipient-alert" role="alert">
        <ha-icon icon="mdi:account-alert-outline"></ha-icon>
        <div>
          <div class="recipient-alert-title">${this._tr("sos.recipients.noOneElse")}</div>
          ${affected ? html`<div class="field-desc">${this._tr("sos.recipients.affected", { ways: affected })}</div>` : ""}
          <div class="field-desc">${this._tr("sos.recipients.noOneElseHelp")}</div>
        </div>
      </div>
    `;
  }

  _renderRecipientList() {
    const check = this._recipientCheck;
    if (check?.status === "loading") {
      return html`<div class="muted" role="status">${this._tr("sos.recipients.checking")}</div>`;
    }
    if (check?.status !== "ready") {
      return html`
        <div class="muted" role="status">${this._tr("sos.recipients.unavailable")} ${this._tr("sos.recipients.unavailableHelp")}</div>
        <rubise-button outlined style="margin-top:8px" @click=${this._retryRecipientCheck}>${this._tr("common.retry")}</rubise-button>
      `;
    }
    const { ways, notifications_enabled: notificationsEnabled } = check.data;
    const withoutPhone = Array.isArray(check.data.people_without_phone) ? check.data.people_without_phone : [];
    return html`
      ${notificationsEnabled === false ? html`<div class="muted">${this._tr("sos.readiness.notificationsDisabledTitle")}</div>` : ""}
      ${withoutPhone.map((person) => html`<div class="badge badge-warning" style="margin:4px 0">${this._tr(
        person.reason === "user_disabled" ? "sos.recipients.personDisabled" : "sos.recipients.personNoPhone",
        { name: person.name || person.id },
      )}</div>`)}
      ${ways.length ? ways.map((way) => html`
        <div class="recipient-way">
          <div>
            <div class="name">${this._recipientWayLabel(way)}</div>
            <div class="meta">${(way.recipients ?? []).map((person) => this._recipientLabel(person)).join(", ") || this._tr("sos.recipients.nobodyElse")}</div>
          </div>
          ${way.no_one_else ? html`<span class="badge badge-warning">${this._tr("sos.recipients.nobodyElse")}</span>` : ""}
        </div>
      `) : html`<div class="muted">${this._tr("sos.recipients.noWays")}</div>`}
    `;
  }

  _renderRecipientCard() {
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("sos.recipients.title")}</div>
          ${this._renderRecipientList()}
        </div>
      </ha-card>
    `;
  }

  // Opening, moving through and closing the guide never touches the form.
  _openGuide() {
    this._guideOpen = true;
    this._guideStep = 0;
    this._queueSafeTestReceiptCheck(SAFE_TEST_RECEIPT_CHECKS);
  }

  _closeGuide() {
    this._guideOpen = false;
    clearTimeout(this._safeTestTimer);
  }

  _guideSave() {
    this._save();
  }

  _guideOpenEscalation() {
    this._closeGuide();
    this._openNotificationsTab();
  }

  async _sendSafeTest() {
    if (this._safeTestSending) return;
    clearTimeout(this._safeTestTimer);
    this._safeTestSending = true;
    this._safeTestError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/sos/safe_test", this._recipientBody());
      if (Array.isArray(response?.results) && response.results.length) {
        this._applySafeTestResult(response);
      } else {
        this._safeTestError = response?.error || "request_failed";
      }
    } catch (_error) {
      this._safeTestError = "request_failed";
    } finally {
      this._safeTestSending = false;
      this._queueSafeTestReceiptCheck(SAFE_TEST_RECEIPT_CHECKS);
    }
  }

  _applySafeTestResult(response) {
    this._safeTest = {
      testId: response?.test_id,
      results: response.results,
    };
  }

  _queueSafeTestReceiptCheck(remaining) {
    clearTimeout(this._safeTestTimer);
    const testId = this._safeTest?.testId;
    if (remaining > 0 && this.isConnected && this._guideOpen && !this._safeTestSending && testId) {
      this._safeTestTimer = setTimeout(async () => {
        await this._refreshSafeTestReceipts();
        if (this._safeTest?.testId === testId) this._queueSafeTestReceiptCheck(remaining - 1);
      }, 2000);
    }
  }

  async _refreshSafeTestReceipts() {
    const testId = this._safeTest?.testId;
    if (!testId) return;
    if (this._safeTestReceiptRequest?.id === testId) return this._safeTestReceiptRequest.promise;
    const request = { id: testId };
    this._safeTestReceiptRequest = request;
    request.promise = (async () => {
      try {
        const response = await this.hass.callApi(
          "GET", `home_alarm/sos/safe_test?test_id=${encodeURIComponent(testId)}`,
        );
        if (this._safeTest?.testId === testId && Array.isArray(response?.results) && response.results.length) {
          this._applySafeTestResult(response);
        }
      } catch (_error) {
        // Keep the last known send result when receipt status cannot be refreshed.
      } finally {
        if (this._safeTestReceiptRequest === request) this._safeTestReceiptRequest = null;
      }
    })();
    return request.promise;
  }

  _renderSafeTest() {
    const test = this._safeTest ?? {};
    const outcome = {
      received: ["badge-ok", "sos.guide.received"],
      sent: ["badge-warning", "sos.guide.sent"],
      unknown: ["badge-warning", "sos.guide.unknown"],
    };
    let message = "";
    if (this._safeTestError === "safe_test_cooldown") message = "sos.guide.cooldown";
    else if (this._safeTestError === "no_recipients") message = "sos.testing.noTargets";
    else if (this._safeTestError) message = "sos.guide.testFailed";
    return html`
      <div class="muted">${this._tr("sos.guide.testHelp")}</div>
      <div class="actions" style="justify-content:flex-start">
        <rubise-button raised ?disabled=${this._safeTestSending} @click=${this._sendSafeTest}>${this._tr("sos.guide.testSend")}</rubise-button>
        ${test.testId ? html`<rubise-button outlined @click=${this._refreshSafeTestReceipts}>${this._tr("sos.guide.checkReceipts")}</rubise-button>` : ""}
      </div>
      ${message ? html`<ha-alert alert-type="warning">${this._tr(message)}</ha-alert>` : ""}
      ${(test.results ?? []).map((row) => {
        const status = row.outcome === "received" && row.receipt_confirmed !== true ? "sent" : row.outcome;
        const [badge, label] = outcome[status] ?? ["badge-critical", "sos.guide.failed"];
        return html`
          <div class="recipient-way">
            <div class="name">${row.name || row.id}</div>
            <span class="badge ${badge}">${this._tr(label)}</span>
          </div>
        `;
      })}
    `;
  }

  // A saved behavior outside the short list stays selectable and unchanged.
  _renderGuideBehavior(labelKey, helpKey, value, offered, onChange) {
    const values = offered.includes(value) ? offered : [...offered, value];
    return html`
      ${this._renderSelect(labelKey, helpKey, value, values.map((behavior) => [behavior, this._behaviorLabel(behavior)]), onChange)}
      <div class="field-desc">${this._behaviorDescription(value)}</div>
    `;
  }

  _renderGuideStep() {
    const f = this._form ?? {};
    const target = f.notification_targets ?? {};
    if (this._guideStep === 0) {
      return html`
        ${this._renderSwitch("sos.fields.enabled", "sos.fields.enabledHelp", !!f.enabled, (checked) => this._patch({ enabled: checked }))}
        ${this._renderSwitch("sos.pins.sosTitle", "sos.pins.sosDescription", !!f.sos_pin_enabled, (checked) => this._patch({ sos_pin_enabled: checked }))}
        ${this._renderSwitch("sos.pins.duressTitle", "sos.pins.duressDescription", f.duress_pin_enabled !== false, (checked) => this._patch({ duress_pin_enabled: checked, pin_enabled: checked }))}
        <div class="field">
          <div class="field-main">
            <div class="field-label">${this._tr("sos.sources.title")}</div>
            <div class="field-desc">${this._tr("sos.sources.description")}</div>
          </div>
          <rubise-button outlined @click=${() => this._openSourceDialog()}>${this._tr("sos.actions.addSource")}</rubise-button>
        </div>
      `;
    }
    if (this._guideStep === 1) {
      return html`
        ${this._renderGuideBehavior("sos.fields.defaultSosBehavior", "sos.fields.defaultSosBehaviorHelp", f.sos_behavior ?? "loud_panic", ["loud_panic", "incident_only"], (value) => this._patch({ sos_behavior: value }))}
        ${this._renderGuideBehavior("sos.fields.defaultDuressBehavior", "sos.fields.defaultDuressBehaviorHelp", f.duress_behavior ?? "silent_duress", ["silent_duress"], (value) => this._patch({ duress_behavior: value }))}
        <div class="field-desc">${this._tr("sos.guide.howItEnds")}</div>
      `;
    }
    if (this._guideStep === 2) {
      return html`
        ${this._renderSosTargets(target)}
        <div class="info-box">
          <div class="field-label">${this._tr("sos.recipients.title")}</div>
          ${this._renderRecipientAlert()}
          ${this._renderRecipientList()}
        </div>
        <div><rubise-button outlined @click=${this._guideOpenEscalation}>${this._tr("sos.escalation.openSettings")}</rubise-button></div>
      `;
    }
    return this._renderSafeTest();
  }

  // The source dialog takes over while open; the guide returns on the same step.
  _renderGuide() {
    if (!this._guideOpen || this._dialog) return html``;
    const step = Math.max(0, Math.min(GUIDE_STEPS.length - 1, this._guideStep));
    return html`
      <rubise-dialog open icon="mdi:shield-check-outline" heading=${this._tr("sos.guide.open")} @closed=${this._closeGuide}>
        <div class="dialog-form">
          <div class="guide-progress">${this._tr("sos.guide.stepOf", { step: step + 1, total: GUIDE_STEPS.length, title: this._tr(`sos.guide.${GUIDE_STEPS[step]}`) })}</div>
          ${this._renderGuideStep()}
          ${this._renderDefaultPinWarning()}
          ${this._pinError ? html`<ha-alert alert-type="error">${this._pinError}</ha-alert>` : ""}
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <div class="guide-nav">
            <rubise-button ?disabled=${step === 0} @click=${() => { this._guideStep = step - 1; }}>${this._tr("setupWizard.back")}</rubise-button>
            <rubise-button outlined ?disabled=${step === GUIDE_STEPS.length - 1} @click=${() => { this._guideStep = step + 1; }}>${this._tr("setupWizard.next")}</rubise-button>
          </div>
          <div class="save-row">
            ${this._dirty ? html`<span class="dirty">${this._tr("common.unsaved")}</span>` : ""}
            <rubise-button raised ?disabled=${!this._dirty || this._saving} @click=${this._guideSave}>${this._tr("common.save")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  /** A PIN is changed in its own window, also while other edits are unsaved.
   * Without this, Save would still ask to change a PIN that was just changed. */
  _refreshPinFacts(saved) {
    const form = this._form;
    if (!form) return;
    const facts = {};
    for (const key of ["duress_pin_is_default", "sos_pin_is_default", "ack_clear_pin_is_default"]) {
      if (key in saved && form[key] !== saved[key]) facts[key] = saved[key];
    }
    const control = saved.incident_control_pin?.pin_is_default;
    if (control !== undefined && form.incident_control_pin && form.incident_control_pin.pin_is_default !== control) {
      facts.incident_control_pin = { ...form.incident_control_pin, pin_is_default: control };
    }
    if (!Object.keys(facts).length) return;
    this._form = this._copySos({ ...form, ...facts });
    if (this._pinError) this._pinError = this._defaultPinEnableError();
  }

  _copySos(sos) {
    return {
      ...sos,
      notification_targets: {
        groups: [...(sos.notification_targets?.groups ?? [])],
        devices: [...(sos.notification_targets?.devices ?? [])],
        users: [...(sos.notification_targets?.users ?? [])],
      },
      notification_settings: {
        ...(sos.notification_settings ?? {}),
        escalate_to_groups: [...(sos.notification_settings?.escalate_to_groups ?? [])],
        escalate_to_devices: [...(sos.notification_settings?.escalate_to_devices ?? [])],
      },
      incident_policy: { ...(sos.incident_policy ?? {}) },
      incident_control_pin: { ...(sos.incident_control_pin ?? {}) },
      trigger_sources: [...(sos.trigger_sources ?? [])],
    };
  }

  _tr(key, vars) {
    const t = this.t || ((value) => value);
    return t(key, vars);
  }

  _dispatch(section, data, pin = null, options = {}) {
    const detail = { section, data, ...options };
    if (pin !== null) detail.pin = pin;
    this.dispatchEvent(new CustomEvent("config-update", { bubbles:true, composed:true, detail }));
  }

  _saveError(error) {
    let body = error?.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (_parseError) { body = null; }
    }
    this._error = body?.message || body?.error || error?.message || this._tr("errors.saveFailed");
    this._saving = false;
  }

  _patch(patch) {
    this._form = this._copySos({ ...(this._form ?? {}), ...patch });
    this._dirty = true;
    this._error = null;
    this._pinError = null;
  }

  _patchSettings(patch) {
    this._patch({ notification_settings: { ...(this._form?.notification_settings ?? {}), ...patch } });
  }

  _patchTargets(patch) {
    this._patch({ notification_targets: { ...(this._form?.notification_targets ?? {}), ...patch } });
  }

  _patchPolicy(patch) {
    this._patch({ incident_policy: { ...(this._form?.incident_policy ?? {}), ...patch } });
  }

  _incidentControlPin(source = this._form ?? {}) {
    const raw = source?.incident_control_pin ?? {};
    const enabled = raw.enabled ?? source?.ack_clear_pin_enabled ?? false;
    const mode = raw.mode || (enabled ? "acknowledge_then_clear" : "disabled");
    return {
      enabled: !!enabled && mode !== "disabled",
      mode: ["disabled", "acknowledge", "clear", "acknowledge_then_clear"].includes(mode) ? mode : "disabled",
      allow_during_lockout: !!raw.allow_during_lockout,
      default_pin_confirmed: !!raw.default_pin_confirmed,
      requires_active_incident: raw.requires_active_incident !== false,
      pin_is_default: raw.pin_is_default ?? source?.ack_clear_pin_is_default ?? false,
      default_pin_label: raw.default_pin_label ?? source?.default_ack_clear_pin_label,
    };
  }

  _patchIncidentControl(patch) {
    const current = this._incidentControlPin();
    const next = { ...current, ...patch };
    if (!next.enabled || next.mode === "disabled") {
      next.enabled = false;
      next.mode = "disabled";
    } else if (!["acknowledge", "clear", "acknowledge_then_clear"].includes(next.mode)) {
      next.mode = "acknowledge_then_clear";
    }
    this._patch({
      incident_control_pin: next,
      ack_clear_pin_enabled: next.enabled,
    });
  }

  _requiresAdminPinToClear(source = this._form ?? {}, fallback = true) {
    const policy = source?.incident_policy ?? {};
    if (Object.prototype.hasOwnProperty.call(source ?? {}, "require_admin_to_clear")) {
      return source.require_admin_to_clear !== false;
    }
    if (Object.prototype.hasOwnProperty.call(policy, "require_admin_pin_to_clear")) {
      return policy.require_admin_pin_to_clear !== false;
    }
    return fallback;
  }

  _persistedClearRequiresAdminPin() {
    const persisted = this.config?.security?.sos;
    return this._requiresAdminPinToClear(persisted ?? this._form ?? {}, true);
  }

  _save(card = "") {
    if (this._saving) return;
    const f = this._form ?? {};
    const settings = f.notification_settings ?? {};
    const policy = f.incident_policy ?? {};
    const defaultPinError = this._defaultPinEnableError(f);
    if (defaultPinError) {
      this._pinError = defaultPinError;
      this._pinErrorCard = card;
      this._error = null;
      return;
    }
    this._saving = true;
    this._dispatch("security_sos", {
      enabled: !!f.enabled,
      duress_pin_enabled: f.duress_pin_enabled !== false,
      sos_pin_enabled: !!f.sos_pin_enabled,
      incident_control_pin: this._incidentControlPin(f),
      ack_clear_pin_enabled: this._incidentControlPin(f).enabled,
      pin_enabled: f.duress_pin_enabled !== false,
      allow_lockout_bypass: f.allow_lockout_bypass !== false,
      silent_success: f.silent_success !== false,
      duress_behavior: f.duress_behavior ?? "silent_duress",
      sos_behavior: f.sos_behavior ?? "loud_panic",
      source_behavior: f.source_behavior ?? "loud_panic",
      log_to_history: f.log_to_history !== false,
      block_audible_during_duress: f.block_audible_during_duress !== false,
      include_duress_details_in_events: f.include_duress_details_in_events === true,
      require_admin_to_clear: this._requiresAdminPinToClear(f, true),
      confirm_default_pin: !!f.confirm_default_pin,
      notification_targets: f.notification_targets ?? { groups: [], devices: [], users: [] },
      notification_settings: settings,
      incident_policy: policy,
    }, null, {
      onSuccess: () => {
        this._saving = false;
        this._dirty = false;
        this._error = null;
        this._pinError = null;
      },
      onError: error => this._saveError(error),
      onDiscard: () => { this._saving = false; },
    });
  }

  _defaultPinEnableError(form = this._form ?? {}) {
    const confirmDefault = !!form.confirm_default_pin;
    if (confirmDefault) return null;
    const current = this.config?.security?.sos ?? {};
    const featureEnabling = !!form.enabled && !current.enabled;
    const sosEnabled = !!form.sos_pin_enabled;
    const duressEnabled = form.duress_pin_enabled !== false;
    const controlPin = this._incidentControlPin(form);
    const currentControlPin = this._incidentControlPin(current);
    const sosEnabling = sosEnabled && !current.sos_pin_enabled;
    const duressEnabling = duressEnabled && current.duress_pin_enabled === false;
    const controlEnabling = controlPin.enabled && !currentControlPin.enabled;
    if (sosEnabled && (sosEnabling || featureEnabling) && form.sos_pin_is_default) {
      return this._tr("sos.errors.confirmDefaultSosPin");
    }
    if (duressEnabled && (duressEnabling || featureEnabling) && form.duress_pin_is_default) {
      return this._tr("sos.errors.confirmDefaultDuressPin");
    }
    if (controlPin.enabled && (controlEnabling || featureEnabling) && controlPin.pin_is_default) {
      return this._tr("sos.errors.confirmDefaultIncidentControlPin");
    }
    return null;
  }

  _openPinDialog(pinType) {
    this._dialog = { mode:"pin", pinType };
    this._sourceForm = {};
    this._error = null;
    this._saving = false;
  }

  _openClearDialog() {
    this._dialog = { mode:"clear" };
    this._sourceForm = {};
    this._error = null;
    this._saving = false;
  }

  _openSourceDialog(source = null) {
    this._dialog = { mode:"source", source };
    const cfg = source?.config ?? {};
    this._sourceForm = {
      id: source?.id,
      label: source?.label ?? "",
      enabled: source?.enabled !== false,
      kind: source?.kind ?? "managed_sensor",
      profile: source?.profile ?? "sos",
      behavior: source?.behavior ?? (source?.profile === "duress" ? "silent_duress" : "loud_panic"),
      alarm_participation: source?.alarm_participation ?? "emergency_only",
      managed_sensor_id: cfg.managed_sensor_id ?? cfg.sensor_id ?? "",
    };
    this._error = null;
    this._saving = false;
  }

  _closeDialog() {
    this._dialog = null;
    this._sourceForm = {};
    this._error = null;
    // Dialog mutations are owned by the save queue after close. Clear busy so
    // main Save / drafts are not stuck when a non-definitive failure is parked
    // on the status chip without reopening this dialog.
    this._saving = false;
  }

  hasUnsavedDraft() {
    return !!(this._dirty && !this._saving);
  }

  discardUnsavedDraft() {
    this._dirty = false;
    this._form = this._copySos(this.config?.security?.sos ?? {});
    this._guideOpen = false;
    this._dialog = null;
    this._sourceForm = {};
    this._error = null;
    this._saving = false;
  }

  _savePin() {
    if (this._saving) return;
    const f = this._sourceForm ?? {};
    const rawPinType = this._dialog?.pinType;
    const pinType = rawPinType === "sos" ? "sos" : rawPinType === "ack_clear" ? "ack_clear" : "duress";
    if (!f.admin_pin) {
      this._error = this._tr("users.errors.adminPinRequired");
      return;
    }
    if (!String(f.new_pin || "").match(/^\d{6,}$/)) {
      this._error = this._tr("sos.errors.pinMin6");
      return;
    }
    if (f.new_pin !== f.confirm_pin) {
      this._error = this._tr("users.errors.pinsDoNotMatch");
      return;
    }
    const draft = { dialog: this._dialog, sourceForm: { ...this._sourceForm }, error: this._error };
    this._saving = true;
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._sourceForm = remembered?.sourceForm ? { ...remembered.sourceForm } : this._sourceForm;
        this._saving = false;
        this._saveError(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("security_sos_set_pin", { pin_type: pinType, new_pin: f.new_pin }, f.admin_pin, {
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _clearIncident() {
    if (this._saving) return;
    const requireAdmin = this._persistedClearRequiresAdminPin();
    const pin = this._sourceForm?.admin_pin ?? "";
    if (requireAdmin && !pin) {
      this._error = this._tr("users.errors.adminPinRequired");
      return;
    }
    const draft = { dialog: this._dialog, sourceForm: { ...this._sourceForm }, error: this._error };
    this._saving = true;
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._sourceForm = remembered?.sourceForm ? { ...remembered.sourceForm } : this._sourceForm;
        this._saving = false;
        this._saveError(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("security_sos_clear", {}, requireAdmin ? pin : null, {
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _acknowledgeIncident() {
    if (this._saving) return;
    const requirePin = this._persistedAcknowledgeRequiresPin();
    const pin = this._sourceForm?.admin_pin ?? "";
    if (requirePin && !pin) {
      this._error = this._tr("users.errors.adminPinRequired");
      return;
    }
    const draft = { dialog: this._dialog, sourceForm: { ...this._sourceForm }, error: this._error };
    this._saving = true;
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._sourceForm = remembered?.sourceForm ? { ...remembered.sourceForm } : this._sourceForm;
        this._saving = false;
        this._saveError(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("security_sos_acknowledge", {}, requirePin ? pin : null, {
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _persistedAcknowledgeRequiresPin() {
    const policy = this.config?.security?.sos?.incident_policy ?? this._form?.incident_policy ?? {};
    return policy.acknowledge_requires_pin === true;
  }

  _openAcknowledgeDialog() {
    if (!this._persistedAcknowledgeRequiresPin()) {
      this._acknowledgeIncident();
      return;
    }
    this._dialog = { mode:"acknowledge" };
    this._sourceForm = {};
    this._error = null;
    this._saving = false;
  }

  // A test sends real notifications, so it is confirmed first.
  _testIncident(profile = "sos") {
    this._dialog = { mode: "test", profile };
  }

  _confirmTestIncident() {
    const profile = this._dialog?.profile === "duress" ? "duress" : "sos";
    this._closeDialog();
    this._dispatch("security_sos_test", { behavior: profile === "duress" ? "silent_duress" : "loud_panic" });
  }

  _renderTestDialog() {
    if (this._dialog?.mode !== "test") return html``;
    const duress = this._dialog.profile === "duress";
    return html`
      <rubise-dialog open icon="mdi:bell-ring-outline" heading=${this._tr(duress ? "sos.actions.testDuress" : "sos.actions.testSos")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <ha-alert alert-type="warning">${this._tr("sos.testing.confirm")}</ha-alert>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${this._tr("common.cancel")}</rubise-button>
            <rubise-button raised @click=${this._confirmTestIncident}>${this._tr("sos.testing.send")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _applyManagedSource(sensorId) {
    const sensor = this.config?.sensor_manager?.sensors?.[sensorId];
    if (!sensor) return;
    this._sourceForm = {
      ...this._sourceForm,
      label: sensor.sensor_name || sensor.sensor_id || sensorId,
      kind: "managed_sensor",
      managed_sensor_id: sensor.sensor_id || sensorId,
    };
  }

  _saveSource() {
    if (this._saving) return;
    const f = this._sourceForm ?? {};
    const managedSensorId = String(f.managed_sensor_id || "").trim();
    if (!managedSensorId) {
      this._error = this._tr("sos.errors.pickSource");
      return;
    }
    const managed = this.config?.sensor_manager?.sensors?.[managedSensorId];
    if (!managed) {
      this._error = this._tr("users.errors.managedSensorNotFound");
      return;
    }
    // Emergency sources change who can raise an SOS, so the backend requires an admin PIN.
    const pin = String(f.admin_pin ?? "");
    if (!pin) {
      this._error = this._tr("users.errors.adminPinRequired");
      return;
    }
    const source = {
      id: f.id || `sos_${Math.random().toString(36).slice(2, 10)}`,
      label: String(f.label || managed.sensor_name || managedSensorId).trim(),
      enabled: f.enabled !== false,
      kind: "managed_sensor",
      profile: PROFILES.includes(f.profile) ? f.profile : "sos",
      behavior: BEHAVIORS.includes(f.behavior) ? f.behavior : (f.profile === "duress" ? "silent_duress" : "loud_panic"),
      alarm_participation: f.alarm_participation === "also_alarm_sensor" ? "also_alarm_sensor" : "emergency_only",
      config: { managed_sensor_id: managedSensorId },
    };
    const sources = JSON.parse(JSON.stringify(this._form?.trigger_sources ?? []));
    const idx = sources.findIndex((item) => item.id === source.id);
    if (idx >= 0) sources[idx] = source;
    else sources.push(source);
    this._form = { ...(this._form ?? {}), trigger_sources: sources };
    // Pin the minted id on the live form before submit so a retried Save upserts.
    this._sourceForm = { ...this._sourceForm, id: source.id };
    this._saving = true;
    const draft = { dialog: this._dialog, sourceForm: { ...this._sourceForm, id: source.id }, form: this._form ? JSON.parse(JSON.stringify(this._form)) : {}, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._sourceForm = remembered?.sourceForm ? { ...remembered.sourceForm } : this._sourceForm;
        if (remembered?.form) this._form = JSON.parse(JSON.stringify(remembered.form));
        this._saving = false;
        this._saveError(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("security_sos_sources", sources, pin, {
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  async _deleteSource(source) {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    if (!await rubiseConfirm(this, t("common.deleteConfirm", { name: source.label || source.id }))) return;
    const previous = JSON.parse(JSON.stringify(this._form?.trigger_sources ?? []));
    const sources = previous.filter((item) => item.id !== source.id);
    this._form = { ...(this._form ?? {}), trigger_sources: sources };
    this._saving = true;
    this._dispatch("security_sos_sources", sources, null, {
      onError: () => {
        this._form = { ...(this._form ?? {}), trigger_sources: previous };
        this._saving = false;
        this._error = this._tr("errors.saveFailed");
      },
      onDiscard: () => {
        this._form = { ...(this._form ?? {}), trigger_sources: previous };
        this._saving = false;
      },
      onSuccess: () => { this._saving = false; },
    });
  }

  _groupOptions() {
    const groups = this.config?.notifications?.groups ?? {};
    const labels = this.config?.notifications?.group_labels ?? {};
    const t = this.t || ((key) => key);
    return [
      { key:"all", label:formatNotificationGroupLabel("all", null, t) },
      { key:"security_admin", label:formatNotificationGroupLabel("security_admin", null, t) },
      ...Object.keys(groups)
        .filter((key) => !["all", "security_admin"].includes(key))
        .map((key) => ({ key, label:labels[key] || key })),
    ];
  }

  // Phones are named with their app and person: two "Pixel 9" rows are often
  // the same phone in the RUBISE app and the Companion app, or two people.
  _targetCatalog() {
    return notificationTargetCatalog(this.config?.notifications ?? {}, this.config?.users ?? []);
  }

  _deviceOptions() {
    const t = (key, vars) => this._tr(key, vars);
    return this._targetCatalog()
      .filter((row) => row.enabled)
      .map((row) => ({ key:row.id, label:notificationTargetDisplayName(row, t) }));
  }

  _peopleOptions() {
    return notificationPeople(this.config?.users ?? [], this._targetCatalog());
  }

  _renderDeviceChip(row) {
    const appKey = notificationTargetAppKey(row);
    const ready = row.readiness === "ready";
    return html`
      <span class="device-chip">
        <ha-icon icon=${row.isRubiseApp ? "mdi:shield-home-outline" : "mdi:cellphone"}></ha-icon>
        ${row.label}
        ${appKey ? html`<span class="badge ${row.isRubiseApp ? "badge-ok" : ""}">${this._tr(`notifications.targets.${appKey}`)}</span>` : ""}
        ${ready ? "" : html`<span class="badge badge-warning">${this._tr(`notifications.targets.status.${row.readiness}`)}</span>`}
      </span>
    `;
  }

  _renderPeoplePicker(selected, onChange) {
    const people = this._peopleOptions();
    return html`
      <div class="people-picker">
        <div class="field-label">${this._tr("sos.notifications.peopleLabel")}</div>
        <div class="field-desc">${this._tr("sos.notifications.peopleHelp")}</div>
        ${people.length ? people.map((person) => html`
          <label class="person-row">
            <ha-checkbox
              .checked=${selected.includes(person.id)}
              @change=${(e) => onChange(e.target.checked
                ? [...selected.filter((id) => id !== person.id), person.id]
                : selected.filter((id) => id !== person.id))}
            ></ha-checkbox>
            <span class="person-main">
              <span class="name">${person.name}</span>
              <span class="person-devices">
                ${person.devices.length
                  ? person.devices.map((row) => this._renderDeviceChip(row))
                  : html`<span class="muted">${this._tr("sos.notifications.personNoPhone")}</span>`}
              </span>
            </span>
          </label>
        `) : html`<div class="muted">${this._tr("sos.notifications.noPeople")}</div>`}
      </div>
    `;
  }

  // People first; groups and single phones stay available, folded away, and
  // open on their own when an existing setup already uses them.
  _renderSosTargets(target) {
    const groups = target.groups ?? [];
    const devices = target.devices ?? [];
    const users = target.users ?? [];
    const extra = groups.length + devices.length;
    return html`
      ${this._renderPeoplePicker(users, (next) => this._patchTargets({ users: next }))}
      <details class="advanced-box more-targets" ?open=${extra > 0}>
        <summary>${extra
          ? this._tr("sos.notifications.moreTargetsCount", { count: extra })
          : this._tr("sos.notifications.moreTargets")}</summary>
        <div class="muted" style="margin:8px 0 4px">${this._tr("sos.notifications.moreTargetsHelp")}</div>
        ${this._renderTargetPicker("notifications.notifyGroupsLabel", "sos.notifications.groupsHelp", this._groupOptions(), groups, (next) => this._patchTargets({ groups: next }))}
        ${this._renderTargetPicker("users.sos.notifyDevices", "sos.notifications.devicesHelp", this._deviceOptions(), devices, (next) => this._patchTargets({ devices: next }))}
      </details>
    `;
  }

  _managedSensors() {
    return Object.values(this.config?.sensor_manager?.sensors ?? {})
      .filter((sensor) => sensor?.sensor_id)
      .sort((a, b) => String(a.sensor_name || a.sensor_id).localeCompare(String(b.sensor_name || b.sensor_id)));
  }

  _behaviorLabel(behavior) {
    const key = {
      silent_disarm: "sos.behaviors.silentDuress",
      silent_duress: "sos.behaviors.silentDuress",
      standalone_sos: "sos.behaviors.incidentOnly",
      loud_panic: "sos.behaviors.loudPanic",
      incident_only: "sos.behaviors.incidentOnly",
      trigger_alarm: "sos.behaviors.triggerAlarm",
    }[behavior] || "sos.behaviors.incidentOnly";
    return this._tr(key);
  }

  _behaviorDescriptionKey(behavior) {
    return {
      silent_disarm: "sos.behaviors.silentDuressDescription",
      silent_duress: "sos.behaviors.silentDuressDescription",
      standalone_sos: "sos.behaviors.incidentOnlyDescription",
      loud_panic: "sos.behaviors.loudPanicDescription",
      incident_only: "sos.behaviors.incidentOnlyDescription",
      trigger_alarm: "sos.behaviors.triggerAlarmDescription",
    }[behavior] || "sos.behaviors.incidentOnlyDescription";
  }

  _behaviorDescription(behavior) {
    return this._tr(this._behaviorDescriptionKey(behavior));
  }

  _profileLabel(profile) {
    return this._tr(profile === "duress" ? "sos.profiles.duress" : "sos.profiles.sos");
  }

  _formatTime(value) {
    if (!value) return this._tr("common.never");
    return formatDateTime(value, { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone, fallback: String(value) });
  }

  _metadata() {
    return this.config?.sos_metadata ?? {};
  }

  _haEvents() {
    return this._metadata().ha_events ?? [
      "rubise_home_alarm_sos_incident_created",
      "rubise_home_alarm_sos_incident_acknowledged",
      "rubise_home_alarm_sos_incident_cleared",
    ];
  }

  _openNotificationsTab() {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles:true,
      composed:true,
      detail:{ tab:"notifications", section:"escalation" },
    }));
  }

  _targetLabels() {
    const target = this._form?.notification_targets ?? {};
    const groupMap = new Map(this._groupOptions().map((option) => [option.key, option.label]));
    const deviceMap = new Map(this._deviceOptions().map((option) => [option.key, option.label]));
    const groups = (target.groups ?? []).map((key) => groupMap.get(key) || key);
    const devices = (target.devices ?? []).map((key) => deviceMap.get(key) || key);
    const peopleMap = new Map(this._peopleOptions().map((person) => [person.id, person.name]));
    const users = (target.users ?? []).map((key) => peopleMap.get(key) || key);
    return { groups, devices, users, all: [...users, ...groups, ...devices] };
  }

  _targetSummary(labels = this._targetLabels()) {
    if (!labels.all.length) return this._tr("sos.testing.noTargets");
    const visible = labels.all.slice(0, 4).join(" · ");
    const extra = labels.all.length > 4 ? this._tr("sos.testing.moreTargets", { count: labels.all.length - 4 }) : "";
    return [visible, extra].filter(Boolean).join(" ");
  }

  _severityLabel(severity) {
    const key = `severity.${severity || "emergency"}`;
    const label = this._tr(key);
    return label === key ? String(severity || "emergency") : label;
  }

  _repeatLabel(value) {
    const repeat = value || "cleared";
    return {
      never: this._tr("sos.repeat.never"),
      acknowledged: this._tr("sos.repeat.acknowledged"),
      cleared: this._tr("sos.repeat.cleared"),
    }[repeat] || String(repeat);
  }

  _latestTestIncident() {
    const entries = this.config?.sos_audit_log ?? this.config?.sos_recent_incidents ?? [];
    return [...entries].reverse().find((entry) => {
      const source = entry?.trigger_source;
      return entry?.action === "sos_triggered" && (
        entry?.initiated_by === "config_panel" ||
        entry?.trigger_type === "manual_test" ||
        (source && typeof source === "object" && (source.is_test || source.source === "config_panel"))
      );
    }) || null;
  }

  _readinessItems() {
    const f = this._form ?? {};
    const settings = f.notification_settings ?? {};
    const policy = f.incident_policy ?? {};
    const targets = this._targetLabels();
    const notificationConfig = this.config?.notifications ?? {};
    const notificationsEnabled = notificationConfig.enabled !== false && notificationConfig.global_enabled !== false;
    const enabledSources = (f.trigger_sources ?? []).filter((source) => source?.enabled !== false).length;
    const latestTest = this._latestTestIncident();
    const requireAdminClear = this._requiresAdminPinToClear(f, true);
    const duressEnabled = f.duress_pin_enabled !== false;
    const sosEnabled = !!f.sos_pin_enabled;
    const items = [
      {
        level: f.enabled ? "ok" : "warning",
        title: f.enabled ? "sos.readiness.systemEnabledTitle" : "sos.readiness.systemDisabledTitle",
        desc: f.enabled ? "sos.readiness.systemEnabledDesc" : "sos.readiness.systemDisabledDesc",
      },
      {
        level: duressEnabled && f.duress_pin_is_default ? "warning" : duressEnabled ? "ok" : "info",
        title: duressEnabled && f.duress_pin_is_default ? "sos.readiness.duressDefaultTitle" : duressEnabled ? "sos.readiness.duressReadyTitle" : "sos.readiness.duressDisabledTitle",
        desc: duressEnabled && f.duress_pin_is_default ? "sos.readiness.duressDefaultDesc" : duressEnabled ? "sos.readiness.duressReadyDesc" : "sos.readiness.duressDisabledDesc",
      },
      {
        level: sosEnabled && f.sos_pin_is_default ? "warning" : sosEnabled ? "ok" : "info",
        title: sosEnabled && f.sos_pin_is_default ? "sos.readiness.sosDefaultTitle" : sosEnabled ? "sos.readiness.sosReadyTitle" : "sos.readiness.sosDisabledTitle",
        desc: sosEnabled && f.sos_pin_is_default ? "sos.readiness.sosDefaultDesc" : sosEnabled ? "sos.readiness.sosReadyDesc" : "sos.readiness.sosDisabledDesc",
      },
      {
        level: notificationsEnabled ? "ok" : "warning",
        title: notificationsEnabled ? "sos.readiness.notificationsReadyTitle" : "sos.readiness.notificationsDisabledTitle",
        desc: notificationsEnabled ? "sos.readiness.notificationsReadyDesc" : "sos.readiness.notificationsDisabledDesc",
      },
      {
        level: targets.all.length ? "ok" : "warning",
        title: targets.all.length ? "sos.readiness.targetsReadyTitle" : "sos.readiness.targetsMissingTitle",
        desc: targets.all.length ? "sos.readiness.targetsReadyDesc" : "sos.readiness.targetsMissingDesc",
      },
      {
        level: latestTest ? "ok" : "info",
        title: latestTest ? "sos.readiness.testReadyTitle" : "sos.readiness.testMissingTitle",
        desc: latestTest ? "sos.readiness.testReadyDesc" : "sos.readiness.testMissingDesc",
      },
      {
        level: (settings.repeat_until ?? "cleared") === "never" ? "info" : "ok",
        title: (settings.repeat_until ?? "cleared") === "never" ? "sos.readiness.repeatOffTitle" : "sos.readiness.repeatReadyTitle",
        desc: (settings.repeat_until ?? "cleared") === "never" ? "sos.readiness.repeatOffDesc" : "sos.readiness.repeatReadyDesc",
      },
      {
        level: requireAdminClear ? "ok" : "info",
        title: requireAdminClear ? "sos.readiness.clearProtectedTitle" : "sos.readiness.clearUnprotectedTitle",
        desc: requireAdminClear ? "sos.readiness.clearProtectedDesc" : "sos.readiness.clearUnprotectedDesc",
      },
      {
        level: enabledSources ? "ok" : "info",
        title: enabledSources ? "sos.readiness.sourcesReadyTitle" : "sos.readiness.sourcesMissingTitle",
        desc: enabledSources ? "sos.readiness.sourcesReadyDesc" : "sos.readiness.sourcesMissingDesc",
      },
    ];
    // Only a finished check may stay silent, so a failure cannot read as ready.
    if (f.enabled && this._recipientCheck?.status !== "ready") {
      const loading = this._recipientCheck?.status === "loading";
      items.unshift({
        level: "warning",
        title: loading ? "sos.recipients.checking" : "sos.recipients.unavailable",
        desc: "sos.recipients.unavailableHelp",
      });
    } else if (this._noOneElseWarning()) {
      items.unshift({ level: "warning", title: "sos.recipients.noOneElse", desc: "sos.recipients.noOneElseHelp" });
    } else if (f.enabled && !this._recipientCheck.data.ways.length) {
      items.unshift({ level: "warning", title: "sos.recipients.noWays", desc: "sos.recipients.unavailableHelp" });
    }
    return items;
  }

  _renderReadinessBox() {
    const items = this._readinessItems();
    const warnings = items.filter((item) => item.level === "warning").length;
    const badgeClass = warnings ? "badge-warning" : "badge-ok";
    const badgeText = warnings
      ? this._tr(warnings === 1 ? "sos.readiness.warningBadgeOne" : "sos.readiness.warningBadgeMany", { count: warnings })
      : this._tr("sos.readiness.readyBadge");
    const summary = warnings
      ? this._tr(warnings === 1 ? "sos.readiness.summaryWarningOne" : "sos.readiness.summaryWarnings", { count: warnings })
      : this._tr("sos.readiness.summaryReady");
    return html`
      <ha-card>
        <details class="expand-card">
          <summary>
            <div>
              <div class="expand-title-row">
                <div class="expand-title">${this._tr("sos.readiness.title")}</div>
                <span class="badge ${badgeClass}">${badgeText}</span>
              </div>
              <div class="expand-subtitle">${summary}</div>
            </div>
            <ha-icon class="expand-chevron" icon="mdi:chevron-down"></ha-icon>
          </summary>
          <div class="expand-body">
            <div class="muted">${this._tr("sos.readiness.description")}</div>
            <div class="readiness-list">
              ${items.map((item) => html`
                <div class="readiness-item ${item.level}">
                  <ha-icon icon=${item.level === "warning" ? "mdi:alert-outline" : item.level === "ok" ? "mdi:check-circle-outline" : "mdi:information-outline"}></ha-icon>
                  <div>
                    <div class="readiness-title">${this._tr(item.title)}</div>
                    <div class="readiness-desc">${this._tr(item.desc)}</div>
                  </div>
                </div>
              `)}
            </div>
            <div class="info-box">
              <div class="field-label">${this._tr("sos.readiness.privacyTitle")}</div>
              <div class="field-desc">${this._tr("sos.readiness.privacyDesc")}</div>
            </div>
          </div>
        </details>
      </ha-card>
    `;
  }

  _renderTestingBox() {
    const settings = this._form?.notification_settings ?? {};
    const latest = this._latestTestIncident();
    const targets = this._targetLabels();
    const severity = settings.severity ?? "emergency";
    return html`
      <ha-card>
        <details class="expand-card">
          <summary>
            <div>
              <div class="expand-title-row">
                <div class="expand-title">${this._tr("sos.testing.title")}</div>
                <span class="badge">${latest ? this._tr("sos.testing.lastTestBadge") : this._tr("sos.testing.noTestBadge")}</span>
              </div>
              <div class="expand-subtitle">${this._tr("sos.testing.summary")}</div>
            </div>
            <ha-icon class="expand-chevron" icon="mdi:chevron-down"></ha-icon>
          </summary>
          <div class="expand-body">
            <div class="muted">${this._tr("sos.testing.description")}</div>
            <div class="preview-grid">
              <div class="preview-card">
                <div class="field-desc">${this._tr("sos.testing.severity")}</div>
                <div class="preview-value">${this._severityLabel(severity)}</div>
              </div>
              <div class="preview-card">
                <div class="field-desc">${this._tr("sos.testing.targets")}</div>
                <div class="preview-value">${this._targetSummary(targets)}</div>
              </div>
              <div class="preview-card">
                <div class="field-desc">${this._tr("sos.testing.repeat")}</div>
                <div class="preview-value">${this._repeatLabel(settings.repeat_until ?? "cleared")}</div>
              </div>
              <div class="preview-card">
                <div class="field-desc">${this._tr("sos.testing.lastTest")}</div>
                <div class="preview-value">${latest ? this._incidentTitle(latest) : this._tr("sos.testing.noLastTest")}</div>
                ${latest ? html`<div class="field-desc">${this._incidentMeta(latest)}</div>` : ""}
              </div>
            </div>
            <div class="info-box">
              <div class="field-label">${this._tr("sos.testing.deliveryTitle")}</div>
              <div class="field-desc">${this._tr("sos.testing.deliveryDesc")}</div>
              <rubise-button outlined style="margin-top:8px" @click=${this._openNotificationsTab}>${this._tr("sos.notifications.openDevices")}</rubise-button>
            </div>
            <div class="actions" style="justify-content:flex-start;padding-top:12px">
              <rubise-button outlined @click=${() => this._testIncident("duress")}>${this._tr("sos.actions.testDuress")}</rubise-button>
              <rubise-button outlined @click=${() => this._testIncident("sos")}>${this._tr("sos.actions.testSos")}</rubise-button>
            </div>
          </div>
        </details>
      </ha-card>
    `;
  }

  _renderHero() {
    const sos = this._form ?? {};
    const runtime = this.config?.security_runtime ?? {};
    const active = !!runtime.sos_active;
    const acknowledged = runtime.sos_incident_state === "acknowledged";
    const needsCheck = !!sos.enabled && !active && (this._recipientCheck?.status !== "ready" || this._noOneElseWarning() || !this._recipientCheck.data.ways.length);
    const pillClass = !sos.enabled ? "" : active ? (acknowledged ? "acknowledged" : "active") : needsCheck ? "acknowledged" : "ready";
    const pillText = !sos.enabled
      ? this._tr("sos.status.disabled")
      : active
        ? (acknowledged ? this._tr("sos.status.acknowledged") : this._tr("sos.status.active"))
        : needsCheck ? this._tr("sos.recipients.pill") : this._tr("sos.status.ready");
    return html`
      <header class="feature-header">
        <div class="feature-icon danger" aria-hidden="true"><ha-icon icon="mdi:shield-alert"></ha-icon></div>
        <div class="feature-copy">
          <h1>${this._tr("sos.title")}</h1>
          <p class="feature-subtitle">${this._tr("sos.description")}</p>
        </div>
        <div class="header-actions">
          <span class="status-pill ${pillClass}">${pillText}</span>
          <rubise-button outlined @click=${this._openGuide}>${this._tr("sos.guide.open")}</rubise-button>
          <rubise-context-help-button
            label=${this._tr("help.sosDuress.openAria")}
            @click=${this._openHelp}
          ></rubise-context-help-button>
        </div>
      </header>
    `;
  }

  _renderIncident() {
    const runtime = this.config?.security_runtime ?? {};
    if (!runtime.sos_active) {
      return html`
        <ha-card>
          <div class="card-pad">
            <div class="section-title">${this._tr("sos.incident.title")}</div>
            <div class="muted">${this._tr("sos.incident.none")}</div>
          </div>
        </ha-card>
      `;
    }
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("sos.incident.title")}</div>
          <div class="source-row">
            <div>
              <div class="name">${runtime.sos_incident_state === "acknowledged" ? this._tr("sos.incident.acknowledgedTitle") : this._tr("sos.incident.activeTitle")}</div>
              <div class="meta">
                ${this._profileLabel(runtime.sos_profile)} · ${this._behaviorLabel(runtime.sos_behavior)}
                · ${this._tr("sos.incident.started", { time: this._formatTime(runtime.sos_triggered_at) })}
              </div>
              ${runtime.sos_incident_state === "acknowledged" ? html`
                <div class="meta">
                  ${this._tr("sos.incident.acknowledgedBy", {
                    actor: runtime.sos_acknowledged_by || this._tr("common.unknown"),
                    time: this._formatTime(runtime.sos_acknowledged_at),
                  })}
                </div>
                <div class="meta">${this._tr("sos.incident.acknowledgeHelp")}</div>
              ` : ""}
              <div class="meta">${this._tr("sos.incident.source", { source: this._sourceText(runtime.sos_trigger_type) || this._tr("common.unknown") })}</div>
            </div>
            <div class="actions">
              <rubise-button outlined @click=${this._openAcknowledgeDialog}>${this._tr("sos.actions.acknowledge")}</rubise-button>
              <rubise-button raised class="danger" @click=${this._openClearDialog}>${this._tr("sos.actions.clearIncident")}</rubise-button>
            </div>
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderBehaviorCard() {
    const f = this._form ?? {};
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("sos.behavior.title")}</div>
          ${this._renderSwitch("sos.fields.enabled", "sos.fields.enabledHelp", !!f.enabled, (checked) => this._patch({ enabled: checked }))}
          ${this._renderBehaviorSelect("sos.fields.defaultDuressBehavior", "sos.fields.defaultDuressBehaviorHelp", f.duress_behavior ?? "silent_duress", (value) => this._patch({ duress_behavior: value }))}
          ${this._renderBehaviorSelect("sos.fields.defaultSosBehavior", "sos.fields.defaultSosBehaviorHelp", f.sos_behavior ?? "loud_panic", (value) => this._patch({ sos_behavior: value }))}
          ${this._renderBehaviorGuide()}
          ${this._renderSwitch("sos.fields.blockAudibleDuringDuress", "sos.fields.blockAudibleDuringDuressHelp", f.block_audible_during_duress !== false, (checked) => this._patch({ block_audible_during_duress: checked }))}
          ${this._renderUnclassifiedSoundWarning()}
          ${this._renderSwitch("sos.fields.includeDuressDetailsInEvents", "sos.fields.includeDuressDetailsInEventsHelp", f.include_duress_details_in_events === true, (checked) => this._patch({ include_duress_details_in_events: checked }))}
          ${this._renderSwitch("users.sos.logIncidents", "users.sos.logIncidentsHelp", f.log_to_history !== false, (checked) => this._patch({ log_to_history: checked }))}
          ${this._renderSwitch("users.sos.allowDuringLockout", "users.sos.allowDuringLockoutHelp", f.allow_lockout_bypass !== false, (checked) => this._patch({ allow_lockout_bypass: checked }))}
          ${this._renderSwitch("users.sos.requireAdminClear", "users.sos.requireAdminClearHelp", this._requiresAdminPinToClear(f, true), (checked) => {
            this._patch({
              require_admin_to_clear: checked,
              incident_policy: { ...(this._form?.incident_policy ?? {}), require_admin_pin_to_clear: checked },
            });
          })}
          <div class="field-desc">${this._tr("sos.fields.clearAtPanelHelp")}</div>
          ${this._renderSaveRow("behavior")}
        </div>
      </ha-card>
    `;
  }

  _renderDefaultPinWarning() {
    const f = this._form ?? {};
    const controlPin = this._incidentControlPin(f);
    const showDefaultWarning = (
      (f.duress_pin_enabled !== false && f.duress_pin_is_default)
      || (!!f.sos_pin_enabled && f.sos_pin_is_default)
      || (controlPin.enabled && controlPin.pin_is_default)
    );
    if (!showDefaultWarning) return "";
    return html`
      <div class="pin-default-warning" role="alert">
        <ha-icon icon="mdi:alert-outline"></ha-icon>
        <div class="pin-default-warning-text">${this._tr("sos.pins.defaultWarning")}</div>
        <label class="pin-default-confirm">
          <ha-checkbox
            .checked=${!!f.confirm_default_pin}
            @change=${(e) => this._patch({ confirm_default_pin: e.target.checked })}
          ></ha-checkbox>
          <span>${this._tr("sos.pins.confirmDefaultPin")}</span>
        </label>
      </div>
    `;
  }

  _renderPinCard() {
    const f = this._form ?? {};
    const meta = this._metadata();
    const duressDefault = f.default_duress_pin_label || meta.default_duress_pin_label || "••••••";
    const sosDefault = f.default_sos_pin_label || meta.default_sos_pin_label || "••••••";
    const controlPin = this._incidentControlPin(f);
    const ackClearDefault = controlPin.default_pin_label || f.default_ack_clear_pin_label || meta.default_ack_clear_pin_label || "••••••";
    // Only a PIN that is still the default is described as the default.
    const defaultPinNote = (isDefault, ...lines) => (isDefault ? lines : [this._tr("sos.pins.defaultPinChanged")])
      .map((line) => html`<div class="field-desc">${line}</div>`);
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("sos.pins.title")}</div>
          ${!f.enabled && (f.duress_pin_is_default === false || f.sos_pin_is_default === false)
            ? html`<ha-alert alert-type="warning">${this._tr("sos.pins.offWarning")}</ha-alert>` : ""}
          <div class="field">
            <div class="field-main">
              <div class="field-label">${this._tr("sos.pins.duressTitle")}</div>
              <div class="field-desc">${this._tr("sos.pins.duressDescription")}</div>
              ${defaultPinNote(f.duress_pin_is_default, this._tr("sos.pins.duressDefaultPin", { pin: duressDefault }), this._tr("sos.pins.defaultPinHelp"))}
            </div>
            <div class="actions">
              <ha-switch .checked=${f.duress_pin_enabled !== false} @change=${(e) => this._patch({ duress_pin_enabled: e.target.checked, pin_enabled: e.target.checked })}></ha-switch>
              <rubise-button outlined @click=${() => this._openPinDialog("duress")}>${this._tr("sos.actions.setDuressPin")}</rubise-button>
            </div>
          </div>
          <div class="field">
            <div class="field-main">
              <div class="field-label">${this._tr("sos.pins.sosTitle")}</div>
              <div class="field-desc">${this._tr("sos.pins.sosDescription")}</div>
              ${defaultPinNote(f.sos_pin_is_default, this._tr("sos.pins.sosDefaultPin", { pin: sosDefault }), this._tr("sos.pins.defaultPinHelp"))}
            </div>
            <div class="actions">
              <ha-switch .checked=${!!f.sos_pin_enabled} @change=${(e) => this._patch({ sos_pin_enabled: e.target.checked })}></ha-switch>
              <rubise-button outlined @click=${() => this._openPinDialog("sos")}>${this._tr("sos.actions.setSosPin")}</rubise-button>
            </div>
          </div>
          <div class="pin-subsection">
            <div class="pin-subsection-title">${this._tr("sos.pins.incidentControlSection")}</div>
            <div class="field">
              <div class="field-main">
                <div class="field-label">${this._tr("sos.pins.incidentControlTitle")}</div>
                <div class="field-desc">${this._tr("sos.pins.incidentControlDescription")}</div>
                ${defaultPinNote(controlPin.pin_is_default, this._tr("sos.pins.incidentControlDefaultPin", { pin: ackClearDefault }))}
              </div>
              <div class="actions">
                <ha-switch
                  .checked=${controlPin.enabled}
                  @change=${(e) => this._patchIncidentControl({
                    enabled: e.target.checked,
                    mode: e.target.checked && controlPin.mode === "disabled" ? "acknowledge_then_clear" : controlPin.mode,
                  })}
                ></ha-switch>
                <rubise-button outlined @click=${() => this._openPinDialog("ack_clear")}>${this._tr("sos.actions.setIncidentControlPin")}</rubise-button>
              </div>
            </div>
            <div class="field">
              <div class="field-main">
                <div class="field-label">${this._tr("sos.pins.incidentControlMode")}</div>
                <div class="field-desc">
                  ${this._tr(controlPin.mode === "acknowledge_then_clear"
                    ? "sos.pins.incidentControlModeHelpAcknowledgeThenClear"
                    : "sos.pins.incidentControlModeHelp")}
                </div>
              </div>
              <select class="ha-select" @change=${(e) => this._patchIncidentControl({
                enabled: e.target.value !== "disabled",
                mode: e.target.value,
              })}>
                ${[
                  ["disabled", this._tr("sos.pins.incidentControlModes.disabled")],
                  ["acknowledge", this._tr("sos.pins.incidentControlModes.acknowledge")],
                  ["clear", this._tr("sos.pins.incidentControlModes.clear")],
                  ["acknowledge_then_clear", this._tr("sos.pins.incidentControlModes.acknowledgeThenClear")],
                ].map(([value, label]) => html`
                  <option value=${value} ?selected=${controlPin.mode === value}>${label}</option>
                `)}
              </select>
            </div>
          </div>
          ${this._renderDefaultPinWarning()}
          ${this._pinError ? html`<ha-alert alert-type="error">${this._pinError}</ha-alert>` : ""}
          ${this._renderSaveRow("pins")}
        </div>
      </ha-card>
    `;
  }

  _renderNotificationsCard() {
    const f = this._form ?? {};
    const target = f.notification_targets ?? {};
    const settings = f.notification_settings ?? {};
    const policy = f.incident_policy ?? {};
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("sos.notifications.title")}</div>
          ${this._renderSelect("sos.notifications.severity", "sos.notifications.severityHelp", settings.severity ?? "emergency", [
            ["info", this._tr("severity.info")],
            ["warning", this._tr("severity.warning")],
            ["critical", this._tr("severity.critical")],
            ["emergency", this._tr("severity.emergency")],
          ], (value) => this._patchSettings({ severity: value }))}
          ${this._renderSelect("sos.notifications.repeatUntil", "sos.notifications.repeatUntilHelp", settings.repeat_until ?? "cleared", [
            ["never", this._tr("sos.repeat.never")],
            ["acknowledged", this._tr("sos.repeat.acknowledged")],
            ["cleared", this._tr("sos.repeat.cleared")],
          ], (value) => this._patchSettings({ repeat_until: value }))}
          <div class="field">
            <div class="field-main">
              <div class="field-label">${this._tr("sos.notifications.repeatInterval")}</div>
              <div class="field-desc">${this._tr("sos.notifications.repeatIntervalHelp")}</div>
            </div>
            <rubise-textfield
              type="number"
              min="30"
              .value=${String(settings.repeat_interval_seconds ?? 300)}
              @input=${(e) => this._patchSettings({ repeat_interval_seconds: Number(e.target.value || 300) })}
            ></rubise-textfield>
          </div>
          ${this._renderSosTargets(target)}
          <div class="info-box">
            <div class="field-label">${this._tr("sos.notifications.volumeOverrideTitle")}</div>
            <div class="field-desc">${this._tr("sos.notifications.volumeOverrideCompanionHint")}</div>
            <rubise-button outlined style="margin-top:8px" @click=${this._openNotificationsTab}>${this._tr("sos.notifications.openDevices")}</rubise-button>
          </div>
          <details class="advanced-box">
            <summary>${this._tr("sos.acknowledgement.title")}</summary>
            <div class="muted" style="margin:8px 0 12px">${this._tr("sos.acknowledgement.description")}</div>
            ${this._renderSwitch("sos.acknowledgement.stopReminders", "sos.acknowledgement.stopRemindersHelp", policy.acknowledge_stops_reminders !== false, (checked) => this._patchPolicy({ acknowledge_stops_reminders: checked }))}
            ${this._renderSwitch("sos.acknowledgement.stopEscalation", "sos.acknowledgement.stopEscalationHelp", policy.acknowledge_stops_escalation === true, (checked) => this._patchPolicy({ acknowledge_stops_escalation: checked }))}
            ${this._renderSwitch("sos.acknowledgement.sendConfirmation", "sos.acknowledgement.sendConfirmationHelp", policy.send_acknowledgement_confirmation !== false, (checked) => this._patchPolicy({ send_acknowledgement_confirmation: checked }))}
            ${this._renderSwitch("sos.acknowledgement.requirePin", "sos.acknowledgement.requirePinHelp", policy.acknowledge_requires_pin === true, (checked) => this._patchPolicy({ acknowledge_requires_pin: checked }))}
          </details>
          ${this._renderSaveRow("notifications")}
        </div>
      </ha-card>
    `;
  }

  _renderEscalationSummaryCard() {
    const escalation = this.config?.escalation?.sos ?? {};
    const enabled = escalation.enabled === true;
    const targetCount = (escalation.targets?.groups?.length || 0) + (escalation.targets?.devices?.length || 0) + (escalation.targets?.users?.length || 0);
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("escalation.sos.title")}</div>
          <div class="muted">${this._tr("sos.escalation.summary")}</div>
          <div class="badge-row" style="margin-top:12px">
            <span class="badge ${enabled ? "badge-warning" : ""}">${enabled ? this._tr("common.enabledLabel") : this._tr("common.disabledLabel")}</span>
            <span class="badge">${this._tr("escalation.delayValue", { seconds: escalation.delay_seconds || 600 })}</span>
            <span class="badge">${this._tr("escalation.targetCount", { count: targetCount })}</span>
          </div>
          <div class="info-box">
            <div class="field-label">${this._tr("escalation.warning.title")}</div>
            <div class="field-desc">${this._tr("escalation.warning.silentDuress")}</div>
            <rubise-button outlined style="margin-top:8px" @click=${this._openNotificationsTab}>${this._tr("sos.escalation.openSettings")}</rubise-button>
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderHaEventsCard() {
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("sos.haEvents.title")}</div>
          <div class="muted">${this._tr("sos.haEvents.description")}</div>
          <details class="details-block">
            <summary>${this._tr("sos.haEvents.expand")}</summary>
            <ul class="event-list">
              ${this._haEvents().map((eventName) => html`<li><code>${eventName}</code></li>`)}
            </ul>
          </details>
        </div>
      </ha-card>
    `;
  }

  _renderSourcesCard() {
    const sources = this._form?.trigger_sources ?? [];
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("sos.sources.title")}</div>
          <div class="muted">${this._tr("sos.sources.description")}</div>
          ${sources.length ? sources.map((source) => this._renderSourceRow(source)) : html`
            <div class="muted" style="padding-top:12px">${this._tr("users.sos.noSources")}</div>
          `}
          <div class="actions" style="justify-content:flex-start;padding-top:12px">
            <rubise-button outlined @click=${() => this._openSourceDialog()}>${this._tr("sos.actions.addSource")}</rubise-button>
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderSourceRow(source) {
    return html`
      <div class="source-row">
        <div>
          <div class="name">${source.label || source.id}</div>
          <div class="meta">${source.kind || "managed_sensor"} · ${this._profileLabel(source.profile)} · ${this._behaviorLabel(source.behavior || (source.profile === "duress" ? "silent_duress" : "loud_panic"))}</div>
          <div class="badge-row">
            <span class="badge ${source.enabled === false ? "badge-warning" : "badge-ok"}">${source.enabled === false ? this._tr("common.disabled") : this._tr("common.enabled")}</span>
            <span class="badge">${source.alarm_participation === "also_alarm_sensor" ? this._tr("sos.sources.alsoAlarmSensor") : this._tr("sos.sources.emergencyOnly")}</span>
          </div>
        </div>
        <div class="actions">
          <rubise-button outlined @click=${() => this._openSourceDialog(source)}>${this._tr("common.edit")}</rubise-button>
          <rubise-button outlined class="danger" @click=${() => this._deleteSource(source)}>${this._tr("common.delete")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderRecentIncidents() {
    const f = this._form ?? {};
    const policy = f.incident_policy ?? {};
    const displayDays = policy.recent_display_days ?? this.config?.sos_incident_display_policy?.recent_display_days ?? 14;
    const audit = (this.config?.sos_recent_incidents ?? this.config?.sos_audit_log ?? []).slice(-12).reverse();
    return html`
      <ha-card>
        <div class="card-pad">
          <div class="section-title">${this._tr("sos.recent.title")}</div>
          <div class="muted">${this._tr("sos.recent.description")}</div>
          <div class="field">
            <div class="field-main">
              <div class="field-label">${this._tr("sos.recent.displayWindow")}</div>
              <div class="field-desc">${this._tr("sos.recent.displayWindowHelp")}</div>
            </div>
            <select class="ha-select" @change=${(e) => this._patchPolicy({ recent_display_days: e.target.value === "all" ? "all" : Number(e.target.value) })}>
              ${[
                ["7", this._tr("sos.recent.displayWindow7")],
                ["14", this._tr("sos.recent.displayWindow14")],
                ["30", this._tr("sos.recent.displayWindow30")],
                ["all", this._tr("sos.recent.displayWindowAll")],
              ].map(([value, label]) => html`<option value=${value} ?selected=${String(displayDays) === String(value)}>${label}</option>`)}
            </select>
          </div>
          ${audit.length ? audit.map((entry) => html`
            <div class="incident-row">
              <div>
                <div class="name">${this._incidentTitle(entry)}</div>
                <div class="meta">${this._incidentMeta(entry)}</div>
                <div class="meta">${this._incidentSource(entry)}</div>
              </div>
              ${this._incidentStatus(entry, audit) ? html`<span class="badge">${this._incidentStatus(entry, audit)}</span>` : ""}
            </div>
          `) : html`
            <div class="muted" style="padding-top:12px">
              <div>${this._tr("sos.recent.empty")}</div>
              <div>${this._tr("sos.recent.emptyAfterClear")}</div>
            </div>
          `}
          ${this._pinError && this._pinErrorCard === "recent" ? html`<ha-alert alert-type="error">${this._pinError}</ha-alert>` : ""}
          <div class="save-row">
            ${this._dirty ? html`<span class="dirty">${this._tr("common.unsaved")}</span>` : ""}
            <rubise-button outlined @click=${this._clearRecentIncidents}>${this._tr("sos.recent.clear")}</rubise-button>
            <rubise-button raised ?disabled=${!this._dirty || this._saving} @click=${() => this._save("recent")}>${this._tr("common.save")}</rubise-button>
          </div>
        </div>
      </ha-card>
    `;
  }

  _incidentTitle(entry) {
    const action = entry?.action || "";
    if (action === "sos_triggered") {
      return this._tr(entry.profile === "duress" ? "sos.incidents.duressCreated" : "sos.incidents.sosCreated");
    }
    if (action === "sos_cleared") return this._tr("sos.incidents.cleared");
    if (action === "sos_acknowledged") return this._tr("sos.incidents.acknowledged");
    const key = `sos.audit.${action}`;
    const label = this._tr(key);
    return label === key ? String(action || this._tr("sos.incidents.event")) : label;
  }

  _incidentMeta(entry) {
    const bits = [
      entry?.behavior && entry.action !== "sos_audible_action_blocked" ? this._behaviorLabel(entry.behavior) : "",
      entry?.initiated_by === "config_panel" ? this._tr("sos.incidents.testIncident") : "",
      this._formatTime(entry?.ts),
    ].filter(Boolean);
    return bits.join(" · ");
  }

  // Source IDs such as "pin" or "manual_test" get their translated label.
  _sourceText(value) {
    if (typeof value !== "string" || !/^[a-z0-9_]+$/.test(value)) return value;
    const key = `notifications.enumLabels.sources.${value}`;
    const translated = this._tr(key);
    return translated && translated !== key ? translated : value;
  }

  _incidentSource(entry) {
    const source = entry?.trigger_source;
    let sourceLabel = entry?.trigger_type || entry?.source_type || this._tr("common.unknown");
    if (source && typeof source === "object") {
      sourceLabel = source.label || source.entity_id || source.sensor_id || source.kind || sourceLabel;
    } else if (source) {
      sourceLabel = source;
    }
    sourceLabel = this._sourceText(sourceLabel);
    const actor = entry?.cleared_by || entry?.acknowledged_by;
    return actor
      ? this._tr("sos.incidents.actorLine", { source: sourceLabel, actor })
      : this._tr("sos.incidents.sourceLine", { source: sourceLabel });
  }

  // Newest entry first. Changing a PIN or a policy is not an incident, so it has no status.
  _incidentStatus(entry, newestFirst = []) {
    const action = entry?.action;
    if (action === "sos_cleared" || action === "sos_cleared_by_incident_control_pin") return this._tr("sos.incidents.statusCleared");
    if (action === "sos_acknowledged" || action === "sos_acknowledged_by_incident_control_pin") return this._tr("sos.incidents.statusAcknowledged");
    if (action === "sos_audible_action_blocked") return this._tr("sos.incidents.statusHeldBack");
    if (action !== "sos_triggered") return "";
    const current = newestFirst.find((row) => row?.action === "sos_triggered") === entry && !!this.config?.security_runtime?.sos_active;
    return this._tr(current ? "sos.incidents.statusCreated" : "sos.incidents.statusCleared");
  }

  async _clearRecentIncidents() {
    if (!await rubiseConfirm(this, `${this._tr("sos.recent.clearConfirmTitle")}\n\n${this._tr("sos.recent.clearConfirmBody")}`)) return;
    this._dispatch("security_sos_recent_clear", {});
  }

  // The server decides this, so the panel and the block cannot disagree.
  _renderUnclassifiedSoundWarning() {
    const review = this.config?.sos_metadata?.unclassified_sound_actions;
    const items = Array.isArray(review?.items) ? review.items : [];
    if (!items.length) return "";
    const hidden = Math.max(0, Number(review.count || 0) - items.length);
    return html`
      <ha-alert alert-type="warning" .title=${this._tr("sos.fields.unknownSoundTitle")}>
        <div>${this._tr("sos.fields.unknownSoundBody")}</div>
        <ul>
          ${items.map((item) => html`<li>${item.name}: ${item.target}</li>`)}
        </ul>
        ${hidden ? html`<div>${this._tr("sos.fields.unknownSoundMore", { count: hidden })}</div>` : ""}
      </ha-alert>
    `;
  }

  _renderSwitch(labelKey, helpKey, checked, onChange) {
    return html`
      <div class="field">
        <div class="field-main">
          <div class="field-label">${this._tr(labelKey)}</div>
          <div class="field-desc">${this._tr(helpKey)}</div>
        </div>
        <ha-switch .checked=${!!checked} @change=${(e) => onChange(e.target.checked)}></ha-switch>
      </div>
    `;
  }

  _renderBehaviorSelect(labelKey, helpKey, value, onChange) {
    return html`
      ${this._renderSelect(labelKey, helpKey, value, BEHAVIORS.map((behavior) => [behavior, this._behaviorLabel(behavior)]), onChange)}
      <div class="field" style="border-top:0;padding-top:0">
        <div class="field-main">
          <div class="field-desc">${this._behaviorDescription(value)}</div>
        </div>
      </div>
    `;
  }

  _renderBehaviorGuide() {
    return html`
      <div class="info-box">
        <div class="field-label">${this._tr("sos.behavior.guideTitle")}</div>
        <div class="guide-grid" style="margin-top:10px">
          ${BEHAVIORS.map((behavior) => html`
            <div class="guide-item">
              <div class="guide-title">${this._behaviorLabel(behavior)}</div>
              <div class="guide-desc">${this._behaviorDescription(behavior)}</div>
            </div>
          `)}
        </div>
      </div>
    `;
  }

  _renderSelect(labelKey, helpKey, value, options, onChange) {
    return html`
      <div class="field">
        <div class="field-main">
          <div class="field-label">${this._tr(labelKey)}</div>
          <div class="field-desc">${this._tr(helpKey)}</div>
        </div>
        <select class="ha-select" @change=${(e) => onChange(e.target.value)}>
          ${options.map(([optionValue, label]) => html`
            <option value=${optionValue} ?selected=${String(value) === String(optionValue)}>${label}</option>
          `)}
        </select>
      </div>
    `;
  }

  _renderTargetPicker(labelKey, helpKey, options, selected, onChange) {
    return html`
      <div class="field">
        <div class="field-main">
          <div class="field-label">${this._tr(labelKey)}</div>
          <div class="field-desc">${this._tr(helpKey)}</div>
        </div>
        <div class="check-grid">
          ${options.length ? options.map((option) => html`
            <label class="check-row">
              <ha-checkbox
                .checked=${selected.includes(option.key)}
                @change=${(e) => {
                  const current = [...selected];
                  const next = e.target.checked
                    ? [...current, option.key]
                    : current.filter((item) => item !== option.key);
                  onChange(next);
                }}
              ></ha-checkbox>
              ${option.label}
            </label>
          `) : html`<span class="muted">${this._tr("users.sos.noEnabledDevices")}</span>`}
        </div>
      </div>
    `;
  }

  _renderSaveRow(card) {
    // The cards fill several screens and the PIN card may be out of view, so
    // the reason also shows beside the button that was pressed.
    return html`
      ${this._pinError && this._pinErrorCard === card && card !== "pins" ? html`<ha-alert alert-type="error">${this._pinError}</ha-alert>` : ""}
      <div class="save-row">
        ${this._dirty ? html`<span class="dirty">${this._tr("common.unsaved")}</span>` : ""}
        <rubise-button raised ?disabled=${!this._dirty || this._saving} @click=${() => this._save(card)}>${this._tr("common.save")}</rubise-button>
      </div>
    `;
  }

  _renderDialogInput({ label, value, type = "text", helper = "", autofocus = false, autocomplete = "", onInput, onEnter }) {
    return html`
      <div class="dialog-field">
        <label>${label}</label>
        <input
          type=${type}
          inputmode=${type === "password" ? "numeric" : ""}
          autocomplete=${autocomplete}
          ?autofocus=${autofocus}
          .value=${value ?? ""}
          @input=${(e) => onInput?.(e.target.value)}
          @keydown=${(e) => { if (e.key === "Enter") onEnter?.(); }}
        />
        ${helper ? html`<div class="dialog-field-help">${helper}</div>` : ""}
      </div>
    `;
  }

  _renderPinDialog() {
    if (this._dialog?.mode !== "pin") return html``;
    const rawPinType = this._dialog.pinType;
    const pinType = rawPinType === "sos" ? "sos" : rawPinType === "ack_clear" ? "ack_clear" : "duress";
    const title = pinType === "sos"
      ? this._tr("sos.actions.setSosPin")
      : pinType === "ack_clear"
        ? this._tr("sos.actions.setIncidentControlPin")
        : this._tr("sos.actions.setDuressPin");
    const newPinLabel = pinType === "sos"
      ? this._tr("sos.pins.newSosPin")
      : pinType === "ack_clear"
        ? this._tr("sos.pins.newIncidentControlPin")
        : this._tr("sos.pins.newDuressPin");
    const f = this._sourceForm ?? {};
    return html`
      <rubise-dialog open icon="mdi:shield-alert" heading=${title} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          ${this._renderDialogInput({
            label: this._tr("users.adminPin"),
            type: "password",
            autocomplete: "current-password",
            autofocus: true,
            value: f.admin_pin,
            helper: this._tr("sos.pins.adminPinDialogHelp"),
            onInput: (value) => { this._sourceForm = { ...this._sourceForm, admin_pin: value }; },
            onEnter: () => this._savePin(),
          })}
          ${this._renderDialogInput({
            label: newPinLabel,
            type: "password",
            autocomplete: "new-password",
            value: f.new_pin,
            helper: this._tr("users.sos.pinMinHelp"),
            onInput: (value) => { this._sourceForm = { ...this._sourceForm, new_pin: value }; },
            onEnter: () => this._savePin(),
          })}
          ${this._renderDialogInput({
            label: this._tr("users.dialogs.confirmNewPin"),
            type: "password",
            autocomplete: "new-password",
            value: f.confirm_pin,
            onInput: (value) => { this._sourceForm = { ...this._sourceForm, confirm_pin: value }; },
            onEnter: () => this._savePin(),
          })}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${this._tr("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._savePin}>${this._tr("common.save")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderClearDialog() {
    if (this._dialog?.mode !== "clear") return html``;
    const requireAdmin = this._persistedClearRequiresAdminPin();
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${this._tr("sos.actions.clearIncident")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <ha-alert alert-type="warning">${this._tr("sos.incident.clearHelp")}</ha-alert>
          ${requireAdmin ? html`
            ${this._renderDialogInput({
              label: this._tr("users.adminPin"),
              type: "password",
              autocomplete: "current-password",
              autofocus: true,
              value: this._sourceForm?.admin_pin,
              helper: this._tr("sos.incident.clearAdminPinHelp"),
              onInput: (value) => { this._sourceForm = { ...this._sourceForm, admin_pin: value }; },
              onEnter: () => this._clearIncident(),
            })}
          ` : html`<div class="muted">${this._tr("users.sos.clearAdminDisabled")}</div>`}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${this._tr("common.cancel")}</rubise-button>
            <rubise-button raised class="danger" ?disabled=${this._saving} @click=${this._clearIncident}>${this._tr("common.clear")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderAcknowledgeDialog() {
    if (this._dialog?.mode !== "acknowledge") return html``;
    return html`
      <rubise-dialog open icon="mdi:shield-alert" heading=${this._tr("sos.actions.acknowledge")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <ha-alert alert-type="info">${this._tr("sos.incident.acknowledgeDialogHelp")}</ha-alert>
          ${this._renderDialogInput({
            label: this._tr("users.adminPin"),
            type: "password",
            autocomplete: "current-password",
            autofocus: true,
            value: this._sourceForm?.admin_pin,
            helper: this._tr("sos.incident.acknowledgeAdminPinHelp"),
            onInput: (value) => { this._sourceForm = { ...this._sourceForm, admin_pin: value }; },
            onEnter: () => this._acknowledgeIncident(),
          })}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${this._tr("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._acknowledgeIncident}>${this._tr("sos.actions.acknowledge")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderSourceDialog() {
    if (this._dialog?.mode !== "source") return html``;
    const f = this._sourceForm ?? {};
    const sensors = this._managedSensors();
    return html`
      <rubise-dialog open icon="mdi:shield-alert" heading=${this._dialog.source ? this._tr("sos.sources.editTitle") : this._tr("sos.sources.addTitle")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <ha-alert alert-type="warning">${this._tr("sos.sources.emergencyOnlyHelp")}</ha-alert>
          <select class="ha-select" @change=${(e) => this._applyManagedSource(e.target.value)}>
            <option value="">${this._tr("users.sos.pickManagedSensor")}</option>
            ${sensors.map((sensor) => html`
              <option value=${sensor.sensor_id} ?selected=${f.managed_sensor_id === sensor.sensor_id}>
                ${sensor.sensor_name || sensor.sensor_id} (${sensor.sensor_id})
              </option>
            `)}
          </select>
          <rubise-textfield label=${this._tr("sensors.fields.label")} .value=${f.label ?? ""}
            @input=${(e) => { this._sourceForm = { ...this._sourceForm, label: e.target.value }; }}
          ></rubise-textfield>
          ${this._renderDialogSelect("sos.sources.profile", f.profile ?? "sos", PROFILES.map((profile) => [profile, this._profileLabel(profile)]), (value) => { this._sourceForm = { ...this._sourceForm, profile: value }; })}
          ${this._renderDialogSelect("sos.sources.behavior", f.behavior ?? (f.profile === "duress" ? "silent_duress" : "loud_panic"), BEHAVIORS.map((behavior) => [behavior, this._behaviorLabel(behavior)]), (value) => { this._sourceForm = { ...this._sourceForm, behavior: value }; })}
          <div class="muted">${this._behaviorDescription(f.behavior ?? (f.profile === "duress" ? "silent_duress" : "loud_panic"))}</div>
          ${this._renderDialogSelect("sos.sources.participation", f.alarm_participation ?? "emergency_only", [
            ["emergency_only", this._tr("sos.sources.emergencyOnly")],
            ["also_alarm_sensor", this._tr("sos.sources.alsoAlarmSensor")],
          ], (value) => { this._sourceForm = { ...this._sourceForm, alarm_participation: value }; })}
          <div class="field" style="border-top:0;padding:0">
            <div class="field-main">
              <div class="field-label">${this._tr("common.enabledLabel")}</div>
            </div>
            <ha-switch .checked=${f.enabled !== false} @change=${(e) => { this._sourceForm = { ...this._sourceForm, enabled: e.target.checked }; }}></ha-switch>
          </div>
          ${this._renderDialogInput({
            label: this._tr("users.adminPin"),
            type: "password",
            autocomplete: "current-password",
            value: f.admin_pin,
            helper: this._tr("setupWizard.sos.adminPinHelp"),
            onInput: (value) => { this._sourceForm = { ...this._sourceForm, admin_pin: value }; },
            onEnter: () => this._saveSource(),
          })}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${this._tr("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving || !sensors.length} @click=${this._saveSource}>${this._tr("common.save")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderDialogSelect(labelKey, value, options, onChange) {
    return html`
      <label>
        <div class="field-label" style="margin-bottom:6px">${this._tr(labelKey)}</div>
        <select class="ha-select" @change=${(e) => onChange(e.target.value)}>
          ${options.map(([optionValue, label]) => html`
            <option value=${optionValue} ?selected=${String(value) === String(optionValue)}>${label}</option>
          `)}
        </select>
      </label>
    `;
  }

  render() {
    if (!this.config) return html``;
    if (!this._form) this._form = this._copySos(this.config.security?.sos ?? {});
    const dependencyIssues = Object.values(this.config?.notifications?.devices || {}).reduce((count, device) => {
      if (device?.lifecycle_state !== "excluded") return count;
      const bindings = Array.isArray(device?.exclusion_recovery?.bindings) ? device.exclusion_recovery.bindings : [];
      const manual = Array.isArray(device?.exclusion_recovery?.manual_dependencies) ? device.exclusion_recovery.manual_dependencies : [];
      return count + bindings.filter(item => item?.kind === "sos_delivery").length
        + manual.filter(item => ["trusted_sos_clear", "trusted_actionable_clear"].includes(item?.kind)).length;
    }, 0);
    return html`
      <div class="page">
        ${dependencyIssues ? html`<ha-alert alert-type="warning">
          ${this._tr("notificationDependencyHealth.sos", { count: dependencyIssues })}
          <rubise-button dense @click=${() => this.dispatchEvent(new CustomEvent("navigate-tab", { bubbles: true, composed: true, detail: { tab: "devices", section: "mobile" } }))}>${this._tr("notificationDependencyHealth.action")}</rubise-button>
        </ha-alert>` : ""}
        ${this._renderHero()}
        ${this._renderRecipientAlert()}
        ${this._error && !this._dialog && !this._pinError ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
        ${this._renderIncident()}
        ${this._renderRecipientCard()}
        <div class="grid">
          ${this._renderReadinessBox()}
          ${this._renderTestingBox()}
        </div>
        <div class="grid">
          ${this._renderBehaviorCard()}
          ${this._renderPinCard()}
        </div>
        ${this._renderNotificationsCard()}
        ${this._renderEscalationSummaryCard()}
        ${this._renderHaEventsCard()}
        ${this._renderSourcesCard()}
        ${this._renderRecentIncidents()}
      </div>
      ${this._renderPinDialog()}
      ${this._renderClearDialog()}
      ${this._renderTestDialog()}
      ${this._renderAcknowledgeDialog()}
      ${this._renderSourceDialog()}
      ${this._renderGuide()}
      ${this._helpOpen ? html`
        <rubise-context-help-dialog
          section="sosDuress"
          .config=${this.config}
          .context=${this.config?.security_runtime ?? {}}
          .t=${this.t}
          @context-help-close=${this._closeHelp}
        ></rubise-context-help-dialog>
      ` : ""}
    `;
  }
}

if (!customElements.get("ha-alarm-sos")) {
  customElements.define("ha-alarm-sos", HomeAlarmSos);
}
