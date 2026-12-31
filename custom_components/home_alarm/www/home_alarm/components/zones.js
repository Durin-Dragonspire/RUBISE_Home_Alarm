export {};

import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";
import "./context_help_button.js?v=6";
import "./context_help_dialog.js?v=16";
import { submitDialogMutation } from "./dialog_commit.js?v=4";
import { mergeOpenForm, sameValue } from "./config_mutation_helpers.js?v=3";

import {
  ARM_MODES,
  allKnownSensors,
  formatAnySensor,
  formatModeLabel,
  formatSensorSource,
  formatSensorType,
  matchesWords,
  SEARCH_FROM,
  searchWords,
  visibleZoneEntries,
  formatZoneLabel,
  getLit,
} from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import { ALERT_ONLY_ZONE, typeCanTriggerAlarm } from "./zone_policy.js?v=6";
import "./rubise_dialog.js?v=6";

const { LitElement, html, css } = getLit();

// Generate a simple slug key for new zones
function _slugify(name) {
  return name.toLowerCase().replace(/\s+/g, "_").replace(/[^a-z0-9_]/g, "").substring(0, 32) || "zone";
}

class HomeAlarmZones extends LitElement {
  static properties = {
    hass:                    { attribute: false },
    config:                  { attribute: false },
    t:                       { attribute: false },
    language:                { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _dialog:  { state: true },   // null | { mode: "add" | "edit", zoneKey? }
    _deleteDialog: { state: true },
    _form:    { state: true },
    _saving:  { state: true },
    _error:   { state: true },
    _expanded:{ state: true },   // set of expanded zone keys
    _helpOpen:{ state: true },
    _overlapReview: { state: true },
    _sensorFilter: { state: true },
    _elsewhere: { state: true },  // null | { deleted } | { updated, conflicts } while a zone is open
  };

  static styles = rubiseStyles(css`
    :host { display: block; overflow-x: hidden; }
    ha-card { margin: 0; overflow: hidden; border-radius: var(--rubise-radius-lg); }

    /* ── Page header ────────────────────────────────────────── */
    .card-actions, .detail-actions {
      display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; justify-content: flex-end;
    }

    /* ── Summary strip ──────────────────────────────────────── */
    .summary-strip {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      background: var(--rubise-surface);
    }
    .summary-item {
      display: grid; gap: 3px;
      padding: var(--rubise-space-4) var(--rubise-space-5);
      border-right: 1px solid var(--rubise-border);
      min-width: 0;
    }
    .summary-item:last-child { border-right: 0; }
    .summary-value {
      display: block; font-size: 22px; font-weight: 600; line-height: 1.15;
      color: var(--rubise-text); font-variant-numeric: tabular-nums;
    }
    .summary-label {
      font: var(--rubise-font-eyebrow); letter-spacing: 0.05em; text-transform: uppercase;
      color: var(--rubise-text-2); overflow-wrap: anywhere;
    }

    /* ── Zone cards ─────────────────────────────────────────── */
    .zones-grid { display: grid; gap: var(--rubise-space-3); margin-top: var(--rubise-space-4); }
    .modern-zone {
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      overflow: hidden;
      min-width: 0;
      transition: border-color var(--rubise-transition);
    }
    .modern-zone.empty { border-style: dashed; }
    .zone-option {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3, 12px);
      padding: var(--rubise-space-2, 8px) 0;
    }
    .zone-card-head {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-4) var(--rubise-space-5);
    }
    .zone-symbol {
      width: 44px; height: 44px; display: grid; place-items: center;
      color: var(--rubise-accent-text);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-accent-tint);
    }
    .modern-zone.empty .zone-symbol { color: var(--rubise-text-2); background: var(--rubise-neutral-tint); }
    .zone-symbol ha-icon { --mdc-icon-size: 24px; }
    .zone-title { min-width: 0; }
    .zone-title h2 { margin: 0; font: var(--rubise-font-card-title); font-size: 17px; color: var(--rubise-text); overflow-wrap: anywhere; }
    .zone-subtitle { margin-top: 2px; font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .zone-badges { display: flex; gap: 6px; flex-wrap: wrap; margin-top: var(--rubise-space-2); }
    .zone-badge {
      display: inline-flex; align-items: center;
      min-height: 24px; padding: 2px 10px;
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font-size: 12px; font-weight: 600; line-height: 1.2; white-space: nowrap;
    }
    .zone-badge.attention { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .expand-button {
      width: 38px; height: 38px; display: grid; place-items: center;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text-2); background: transparent; cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .expand-button:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .expand-button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }

    /* ── Expanded detail ────────────────────────────────────── */
    .zone-detail {
      padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      background: var(--rubise-surface-inset);
      display: grid;
      gap: var(--rubise-space-4);
    }
    .zone-detail > ha-alert { margin: 0; }
    .detail-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(240px, .7fr); gap: var(--rubise-space-5); }
    .detail-heading {
      margin-bottom: var(--rubise-space-2);
      font: var(--rubise-font-eyebrow); letter-spacing: .06em; text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .sensor-rows, .mode-rows { display: grid; gap: var(--rubise-space-2); }
    .modern-sensor, .mode-impact-row {
      display: grid; grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center; gap: var(--rubise-space-3);
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      min-width: 0;
    }
    .modern-sensor select.ha-select { width: auto; max-width: 180px; }
    .modern-sensor > div, .mode-impact-row > div { min-width: 0; display: grid; gap: 1px; }
    .modern-sensor ha-icon, .mode-impact-row ha-icon { color: var(--rubise-accent-text); --mdc-icon-size: 20px; }
    .sensor-primary { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); overflow-wrap: anywhere; }
    .sensor-secondary, .mode-secondary, .empty-detail, .dialog-help {
      font: var(--rubise-font-meta); color: var(--rubise-text-2); overflow-wrap: anywhere;
    }
    .disabled-note, .move-note { color: var(--rubise-warning-text); font-size: 12px; font-weight: 600; }
    .membership-note { color: var(--rubise-accent-text); font-size: 12px; }
    .detail-actions { margin-top: 0; }
    .empty-box {
      padding: var(--rubise-space-4);
      border: 1px dashed var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      display: grid; gap: 2px;
      color: var(--rubise-text);
      font: var(--rubise-font-meta);
    }
    .empty-box strong { font-weight: 600; }
    .unassigned-panel { margin-top: var(--rubise-space-3); }
    .unassigned-panel .zone-symbol { color: var(--rubise-warning-text); background: var(--rubise-warning-tint); }

    /* ── Empty state ────────────────────────────────────────── */
    .empty-state {
      margin-top: var(--rubise-space-4);
      padding: var(--rubise-space-6) var(--rubise-space-4);
      text-align: center;
      display: grid; justify-items: center; gap: var(--rubise-space-2);
      border: 1px dashed var(--rubise-border);
      border-radius: var(--rubise-radius-lg);
    }
    .empty-state ha-icon { --mdc-icon-size: 32px; color: var(--rubise-text-3); }
    .empty-state h2 { margin: 0; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .empty-state p { margin: 0 0 var(--rubise-space-2); font: var(--rubise-font-meta); color: var(--rubise-text-2); max-width: 52ch; }

    /* ── Dialogs ────────────────────────────────────────────── */
    rubise-dialog { --rubise-dialog-min-width: min(720px, calc(100vw - 48px)); --rubise-dialog-max-width: min(760px, calc(100vw - 48px)); }
    ha-alert { margin: 0; display: block; }
    .modern-dialog {
      display: grid; gap: var(--rubise-space-4);
      min-width: 0; overflow-x: hidden;
    }
    .dialog-section { display: grid; gap: var(--rubise-space-2); min-width: 0; }
    .dialog-section-title { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .sensor-options {
      display: grid;
      gap: 2px;
      max-height: 310px;
      overflow-y: auto;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      padding: 6px;
      background: var(--rubise-surface-inset);
    }
    .sensor-option {
      display: grid; grid-template-columns: auto minmax(0, 1fr);
      align-items: center; gap: var(--rubise-space-2);
      padding: 4px 8px 4px 2px;
      border-radius: var(--rubise-radius-xs);
      font-size: 13px;
      cursor: pointer;
    }
    .sensor-option:hover { background: var(--rubise-neutral-tint); }
    .sensor-option-copy { display: grid; min-width: 0; }
    .mode-preview { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-2); }
    .mode-preview-item {
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
    }
    .mode-preview-item strong { font-weight: 600; }
    .review-list { display: grid; gap: var(--rubise-space-2); }
    .review-item {
      padding: var(--rubise-space-3);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      overflow-wrap: anywhere;
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    .review-item strong { display: block; margin-bottom: 2px; color: var(--rubise-text); font-weight: 600; }
    .delete-summary { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--rubise-space-2); }
    .delete-summary > div {
      padding: var(--rubise-space-3);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
    }
    .delete-summary strong { display: block; font-size: 20px; font-weight: 600; line-height: 1.15; font-variant-numeric: tabular-nums; }
    .dialog-actions {
      display: flex; justify-content: flex-end; gap: var(--rubise-space-2); flex-wrap: wrap;
      padding-top: var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border);
    }
    .dialog-actions--split { justify-content: space-between; }
    .dialog-actions__group { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; }
    .delete-btn { --mdc-theme-primary: var(--rubise-danger); }
    .delete-btn[raised] { --mdc-theme-on-primary: #fff; }
    p.dialog-help { margin: 0; }

    /* ── Responsive ─────────────────────────────────────────── */
    @media (max-width: 760px) {
      .summary-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .summary-item { padding: var(--rubise-space-3) var(--rubise-space-4); }
      .summary-item:nth-child(2) { border-right: 0; }
      .summary-item:nth-child(-n+2) { border-bottom: 1px solid var(--rubise-border); }
      .zone-card-head { grid-template-columns: auto minmax(0, 1fr); align-items: start; }
      .card-actions { grid-column: 1 / -1; justify-content: flex-end; }
      .detail-grid { grid-template-columns: minmax(0, 1fr); }
    }
    @media (max-width: 480px) {
      .zone-card-head, .zone-detail { padding: var(--rubise-space-4); }
      .mode-preview, .delete-summary { grid-template-columns: minmax(0, 1fr); }
      .dialog-actions--split { flex-direction: column-reverse; align-items: stretch; }
      .dialog-actions__group { justify-content: flex-end; }
    }

  `);

  constructor() {
    super();
    this._expanded = new Set();
    this._overlapReview = null;
  }

  _toggleExpanded(key) {
    const s = new Set(this._expanded);
    s.has(key) ? s.delete(key) : s.add(key);
    this._expanded = s;
  }

  /** Opens the list of sensors without a zone, ready to assign. */
  openUnassigned() {
    this._expanded = new Set([...this._expanded, "_unassigned"]);
    void this.updateComplete.then(() => {
      this.renderRoot.querySelector(".unassigned-panel")?.scrollIntoView({ block: "center" });
    });
  }

  _dispatch(section, data, options = {}) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail: { section, data, ...options },
    }));
  }

  _saveFailed() {
    const t = this.t || ((key) => key);
    this._saving = false;
    this._error = t("errors.saveFailed");
  }

  _openAdd() {
    this._sensorFilter = "";
    this._dialog = { mode: "add" };
    this._form   = { name: "", sensors: [], alwaysOn: false, confirm: false, confirmWindow: 60 };
    this._error  = null;
    this._saving = false;
    this._overlapReview = null;
  }

  _formFromZone(zone = {}) {
    return {
      name: zone.name ?? "",
      sensors: [...(zone.sensors ?? [])],
      alwaysOn: zone.always_on === true,
      confirm: zone.confirmation?.enabled === true,
      confirmWindow: Number(zone.confirmation?.window_seconds ?? 60),
    };
  }

  _openEdit(zoneKey) {
    this._sensorFilter = "";
    this._dialog = { mode: "edit", zoneKey };
    this._form   = this._formFromZone(this.config?.zones?.[zoneKey]);
    this._formBase = this._formFromZone(this.config?.zones?.[zoneKey]);
    this._elsewhere = null;
    this._error  = null;
    this._saving = false;
    this._overlapReview = null;
  }

  willUpdate(changed) {
    if (changed.has("config") && this._dialog?.mode === "edit" && this._formBase) this._followSavedZone();
  }

  /** Another window saved this zone while it is open here: take that in and say so. */
  _followSavedZone() {
    const zone = this.config?.zones?.[this._dialog.zoneKey];
    if (!this.config?.zones) return;
    if (!zone) {
      this._elsewhere = { deleted: true };
      return;
    }
    const latest = this._formFromZone(zone);
    if (this._elsewhere?.deleted) this._elsewhere = null;
    if (sameValue(latest, this._formBase)) return;
    const { form, updated, conflicts } = mergeOpenForm(this._formBase, this._form, latest);
    this._formBase = latest;
    this._form = form;
    if (updated.length) this._overlapReview = null;
    if (updated.length || conflicts.length) {
      const theirs = { ...this._elsewhere?.conflicts };
      for (const field of conflicts) theirs[field] = latest[field];
      for (const field of updated) delete theirs[field];
      this._elsewhere = { updated: updated.length > 0 || this._elsewhere?.updated === true, conflicts: theirs };
    }
  }

  _renderElsewhere() {
    const t = this.t || ((key) => key);
    const change = this._elsewhere;
    if (!change) return "";
    if (change.deleted) return html`<ha-alert alert-type="error">${t("zones.elsewhere.deleted")}</ha-alert>`;
    const onOff = value => t(value ? "help.shared.on" : "help.shared.off");
    const labels = {
      name: value => `${t("zones.zoneName")}: ${value}`,
      alwaysOn: value => `${t("zones.alwaysOn.label")}: ${onOff(value)}`,
      confirm: value => `${t("zones.confirmation.label")}: ${onOff(value)}`,
      confirmWindow: value => `${t("zones.confirmation.window")}: ${value}`,
    };
    const conflicts = Object.entries(change.conflicts)
      .filter(([field, value]) => labels[field] && !sameValue(this._form[field], value))
      .map(([field, value]) => labels[field](value));
    return html`
      ${change.updated ? html`<ha-alert alert-type="info">${t("zones.elsewhere.updated")}</ha-alert>` : ""}
      ${conflicts.length ? html`<ha-alert alert-type="warning">${t("zones.elsewhere.conflict", { changes: conflicts.join(", ") })}</ha-alert>` : ""}
    `;
  }

  _closeDialog() {
    this._dialog = null;
    this._form   = {};
    this._formBase = null;
    this._elsewhere = null;
    this._error  = null;
    this._overlapReview = null;
    this._saving = false;
  }

  _openDelete(zoneKey) {
    this._deleteDialog = { zoneKey };
    this._dialog = null;
    this._error = null;
    this._saving = false;
  }

  _closeDelete() {
    this._deleteDialog = null;
    this._error = null;
    this._saving = false;
  }

  _patchForm(patch) {
    this._form = { ...this._form, ...patch };
  }

  /** Always on and two-sensor confirmation, as the zone API expects them. */
  _zoneOptionsPayload() {
    const window = Math.round(Number(this._form.confirmWindow));
    return {
      always_on: this._form.alwaysOn === true,
      confirmation: {
        enabled: this._form.alwaysOn !== true && this._form.confirm === true,
        window_seconds: Number.isFinite(window) ? Math.min(600, Math.max(10, window)) : 60,
      },
    };
  }

  _zonePayload(name, sensors) {
    const alertOnly = new Set(this._alertOnlyIds());
    const moved = sensors.filter(id => alertOnly.has(id));
    return {
      name: name.trim(), sensors, ...this._zoneOptionsPayload(),
      ...(moved.length ? { from_alert_only: moved } : {}),
    };
  }

  /** Sensors that only notify. A zone can take them over from here. */
  _alertOnlyIds() {
    return this.config?.zones?.[ALERT_ONLY_ZONE]?.sensors ?? [];
  }

  _zoneOptionsError() {
    const t = this.t || ((key) => key);
    if (this._form.alwaysOn === true || this._form.confirm !== true) return null;
    if (new Set(this._form.sensors ?? []).size < 2) return t("zones.confirmation.needsTwo");
    const window = Number(this._form.confirmWindow);
    if (!Number.isInteger(window) || window < 10 || window > 600) return t("zones.confirmation.windowRange");
    return null;
  }

  _renderZoneOptions() {
    const t = this.t || ((key) => key);
    const alwaysOn = this._form.alwaysOn === true;
    const confirm = !alwaysOn && this._form.confirm === true;
    return html`
      <section class="dialog-section">
        <div class="dialog-section-title">${t("zones.options.title")}</div>
        <label class="zone-option">
          <span class="sensor-option-copy">
            <span class="sensor-primary">${t("zones.alwaysOn.label")}</span>
            <span class="sensor-secondary">${t("zones.alwaysOn.help")}</span>
          </span>
          <ha-switch .checked=${alwaysOn} @change=${e => this._patchForm({ alwaysOn: e.target.checked })}></ha-switch>
        </label>
        ${alwaysOn ? html`<ha-alert alert-type="warning">${t("zones.alwaysOn.warning")}</ha-alert>` : ""}
        <label class="zone-option">
          <span class="sensor-option-copy">
            <span class="sensor-primary">${t("zones.confirmation.label")}</span>
            <span class="sensor-secondary">${alwaysOn ? t("zones.confirmation.notWithAlwaysOn") : t("zones.confirmation.help")}</span>
          </span>
          <ha-switch .checked=${confirm} ?disabled=${alwaysOn} @change=${e => this._patchForm({ confirm: e.target.checked })}></ha-switch>
        </label>
        ${confirm ? html`
          <rubise-textfield
            type="number" min="10" max="600" suffix="s"
            label=${t("zones.confirmation.window")}
            .value=${String(this._form.confirmWindow ?? 60)}
            @input=${e => this._patchForm({ confirmWindow: Number(e.target.value) })}
          ></rubise-textfield>
          <ha-alert alert-type="info">${t("zones.confirmation.note")}</ha-alert>
        ` : ""}
      </section>
    `;
  }

  _toggleSensor(sensorId) {
    const current = this._form.sensors ?? [];
    const updated = current.includes(sensorId)
      ? current.filter(s => s !== sensorId)
      : [...current, sensorId];
    this._patchForm({ sensors: updated });
  }

  /** Two zones with one name could not be told apart anywhere else. */
  _zoneNameTaken(name, ownKey = null) {
    const t = this.t || ((key) => key);
    const zones = this.config?.zones ?? {};
    const same = text => String(text ?? "").trim().toLocaleLowerCase();
    if (ownKey && zones[ownKey] && same(formatZoneLabel(ownKey, zones[ownKey], t)) === same(name)) return false;
    return Object.entries(zones).some(([key, zone]) => (
      key !== ownKey && !key.startsWith("_") && same(formatZoneLabel(key, zone, t)) === same(name)
    ));
  }

  _saveAdd(confirmed = false) {
    if (this._saving) return;
    const { name, sensors: newSensors } = this._form;
    const t = this.t || ((key) => key);
    if (!name.trim()) { this._error = t("zones.zoneNameRequired"); return; }
    if (this._zoneNameTaken(name, this._dialog?.createdKey)) { this._error = t("zones.zoneNameTaken", { name: name.trim() }); return; }
    const optionError = this._zoneOptionsError();
    if (optionError) { this._error = optionError; return; }

    const zones  = this.config?.zones ?? {};
    // A reopened create keeps its first key so a retried Save cannot add a twin.
    let zoneKey  = this._dialog?.createdKey || (confirmed && this._overlapReview?.zoneKey
      ? this._overlapReview.zoneKey
      : _slugify(name.trim()));
    if (!confirmed && !this._dialog?.createdKey && zones[zoneKey]) zoneKey = `${zoneKey}_${Date.now()}`;

    const review = this._buildOverlapReview(zoneKey, name.trim(), newSensors, []);
    if (review.items.length && !confirmed) {
      this._overlapReview = review;
      this._error = null;
      return;
    }
    if (review.conflicts.length) {
      this._overlapReview = review;
      return;
    }

    this._error  = null;
    this._dialog = { ...this._dialog, createdKey: zoneKey };
    this._saving = true;
    // Read the form now: the dialog closes, and clears it, before dispatch runs.
    const saved = this._zonePayload(name, newSensors);
    const draft = {
      dialog: { ...this._dialog, createdKey: zoneKey },
      form: { ...this._form, sensors: [...(this._form.sensors ?? [])] },
      error: this._error,
      overlapReview: this._overlapReview,
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form, sensors: [...(remembered.form.sensors ?? [])] } : this._form;
        this._overlapReview = remembered?.overlapReview ?? this._overlapReview;
        this._saving = false;
        this._saveFailed();
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("zones", { [zoneKey]: saved }, {
          flushNow: true,
          reload: false,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _saveEdit(confirmed = false) {
    if (this._saving || this._elsewhere?.deleted) return;
    const { name, sensors: newSensors } = this._form;
    const t = this.t || ((key) => key);
    if (!name.trim()) { this._error = t("zones.zoneNameRequired"); return; }
    if (this._zoneNameTaken(name, this._dialog.zoneKey)) { this._error = t("zones.zoneNameTaken", { name: name.trim() }); return; }
    const optionError = this._zoneOptionsError();
    if (optionError) { this._error = optionError; return; }

    const editedKey = this._dialog.zoneKey;
    const previous = this.config?.zones?.[editedKey]?.sensors ?? [];
    const review = this._buildOverlapReview(editedKey, name.trim(), newSensors, previous);
    if (review.items.length && !confirmed) {
      this._overlapReview = review;
      this._error = null;
      return;
    }
    if (review.conflicts.length) {
      this._overlapReview = review;
      return;
    }

    this._error  = null;
    this._saving = true;
    // Read the form now: the dialog closes, and clears it, before dispatch runs.
    const saved = this._zonePayload(name, newSensors);
    const draft = {
      dialog: this._dialog,
      form: { ...this._form, sensors: [...(this._form.sensors ?? [])] },
      formBase: this._formBase,
      elsewhere: this._elsewhere,
      error: this._error,
      overlapReview: this._overlapReview,
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form, sensors: [...(remembered.form.sensors ?? [])] } : this._form;
        this._formBase = remembered?.formBase ?? this._formBase;
        this._elsewhere = remembered?.elsewhere ?? null;
        this._overlapReview = remembered?.overlapReview ?? this._overlapReview;
        this._saving = false;
        this._saveFailed();
        if (this._formBase) this._followSavedZone();
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("zones", { [editedKey]: saved }, {
          flushNow: true,
          reload: false,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _deleteZone() {
    if (!this._deleteDialog?.zoneKey || this._saving) return;
    this._error = null;
    this._saving = true;
    const draft = { deleteDialog: this._deleteDialog, error: this._error };
    const zoneKey = this._deleteDialog.zoneKey;
    submitDialogMutation({
      draft,
      close: () => { this._closeDelete(); },
      reopen: (remembered, error) => {
        this._deleteDialog = remembered?.deleteDialog ?? this._deleteDialog;
        this._saving = false;
        this._saveFailed();
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("zones_delete", { zone_key: zoneKey }, {
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  // ─────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────
  _allSensorOptions() {
    const zones = this.config?.zones ?? {};
    const normalZoneIds = new Set(this._visibleZones().map(([zoneId]) => zoneId));
    const reservedSensorIds = new Set(
      Object.entries(zones)
        .filter(([zoneId]) => !normalZoneIds.has(zoneId))
        .flatMap(([, zone]) => Array.isArray(zone?.sensors) ? zone.sensors : []),
    );
    return allKnownSensors(this.config, { t: this.t, managedOnly: true })
      .filter(sensor => !reservedSensorIds.has(sensor.id));
  }

  _visibleZones() {
    return visibleZoneEntries(this.config?.zones ?? {});
  }

  _assignedSensorIds() {
    return new Set(this._visibleZones().flatMap(([, zone]) => zone.sensors ?? []));
  }

  _unassignedSensors() {
    const assigned = this._assignedSensorIds();
    return this._allSensorOptions()
      .filter(sensor => !assigned.has(sensor.id) && typeCanTriggerAlarm(this._sensorRecord(sensor.id).type));
  }

  _assignSensor(sensorId, zoneKey) {
    if (!zoneKey) return;
    // Several sensors can be assigned before the first save comes back.
    const pending = this._pendingAssignments ??= new Map();
    pending.set(sensorId, zoneKey);
    const added = [...pending].filter(([, target]) => target === zoneKey).map(([id]) => id);
    const current = this.config?.zones?.[zoneKey]?.sensors ?? [];
    const settle = () => { if (pending.get(sensorId) === zoneKey) pending.delete(sensorId); };
    this._dispatch("zones", { [zoneKey]: { sensors: [...new Set([...current, ...added])] } }, {
      flushNow: true,
      onError: settle,
      onDiscard: settle,
      onSuccess: settle,
    });
  }

  _renderZonePicker(sensorId) {
    const t = this.t || ((key) => key);
    return html`
      <select class="ha-select" aria-label=${t("zones.chooseZone")} .value=${""}
        @change=${event => this._assignSensor(sensorId, event.target.value)}>
        <option value="">${t("zones.chooseZone")}</option>
        ${this._visibleZones().map(([key, zone]) => html`<option value=${key}>${formatZoneLabel(key, zone, t)}</option>`)}
      </select>`;
  }

  _sensorRecord(sensorId) {
    const managed = this.config?.sensor_manager?.sensors?.[sensorId] ?? null;
    const stats = this.config?.sensor_stats?.[sensorId] ?? null;
    const type = managed?.sensor_type ?? stats?.sensor_type ?? stats?.type ?? "unknown";
    return {
      id: sensorId,
      name: managed?.sensor_name ?? stats?.sensor_name ?? formatAnySensor(this.config, sensorId, this.t),
      type,
      source: managed ? formatSensorSource(managed, this.t) : (this.t || (key => key))("sensorSources.unmanaged"),
      enabled: managed ? managed.enabled !== false : true,
    };
  }

  _sensorIcon(type) {
    const value = String(type || "").toLowerCase();
    if (value === "camera") return "mdi:cctv";
    if (["door", "window", "opening", "contact"].some(part => value.includes(part))) return "mdi:door-open";
    if (["motion", "pir", "occupancy"].some(part => value.includes(part))) return "mdi:motion-sensor";
    if (["smoke", "fire"].some(part => value.includes(part))) return "mdi:smoke-detector";
    if (["water", "moisture", "leak"].some(part => value.includes(part))) return "mdi:water-alert";
    if (["gas", "carbon"].some(part => value.includes(part))) return "mdi:molecule-co";
    return "mdi:access-point";
  }

  _modeEntries(zoneKey) {
    try {
      return ARM_MODES.flatMap(({ key }) => {
        const mode = this.config?.modes?.[key];
        if (!mode || mode.enabled === false || (mode.zones && mode.zones[zoneKey] === false)) return [];
        const rawDelay = mode.zone_trigger_delays?.[zoneKey];
        const parsedDelay = rawDelay === null || rawDelay === undefined || rawDelay === "" ? null : Number(rawDelay);
        const customDelay = Number.isFinite(parsedDelay) && parsedDelay >= 0 ? parsedDelay : null;
        const entryDelay = customDelay !== null ? customDelay > 0 : (mode.trigger_type ?? "instant") === "entry";
        return [{ key, label: formatModeLabel(key, this.config, this.t), entryDelay, customDelay }];
      });
    } catch (error) {
      console.warn("[HomeAlarm Zones] Mode impact is temporarily unavailable:", error);
      return [];
    }
  }

  _zoneImpact(zoneKey) {
    const modes = this._modeEntries(zoneKey);
    return {
      modes,
      entryDelayCount: modes.filter(mode => mode.entryDelay).length,
      customDelayCount: modes.filter(mode => mode.customDelay !== null).length,
    };
  }

  _navigate(tab, section = "") {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab, section },
    }));
  }

  _sensorOwners(sensorId, exceptKey = null) {
    return this._visibleZones()
      .filter(([key, zone]) => key !== exceptKey && (zone.sensors ?? []).includes(sensorId))
      .map(([key, zone]) => ({ key, label: formatZoneLabel(key, zone, this.t) }));
  }

  _effectiveDelay(mode, zoneKey) {
    const raw = mode?.zone_trigger_delays?.[zoneKey];
    const parsed = raw === null || raw === undefined || raw === "" ? NaN : Number(raw);
    if (Number.isFinite(parsed) && parsed >= 0) return parsed;
    return (mode?.trigger_type ?? "instant") === "entry"
      ? Math.max(0, Number(mode?.entry_delay ?? 0) || 0)
      : 0;
  }

  _buildOverlapReview(zoneKey, zoneName, sensorIds, previousSensorIds) {
    const previous = new Set(previousSensorIds ?? []);
    const items = (sensorIds ?? []).flatMap(sensorId => {
      if (previous.has(sensorId)) return [];
      const owners = this._sensorOwners(sensorId, zoneKey);
      if (!owners.length) return [];
      return [{ sensorId, sensor: this._sensorRecord(sensorId), owners }];
    });
    const candidateZones = {
      ...(this.config?.zones ?? {}),
      [zoneKey]: { name: zoneName, sensors: [...(sensorIds ?? [])], always_on: this._form?.alwaysOn === true },
    };
    const conflicts = [];
    for (const item of items) {
      for (const { key: modeKey } of ARM_MODES) {
        const mode = this.config?.modes?.[modeKey];
        if (!mode || mode.enabled === false || (mode.excluded_sensors ?? []).includes(item.sensorId)) continue;
        const memberships = visibleZoneEntries(candidateZones)
          .filter(([, zone]) => (zone.sensors ?? []).includes(item.sensorId))
          .filter(([key]) => mode.zones?.[key] !== false)
          // An Always on zone is instant in every state; its delay never competes.
          .filter(([, zone]) => zone.always_on !== true);
        if (memberships.length < 2) continue;
        const delays = memberships.map(([key, zone]) => ({
          zoneKey: key,
          zone: formatZoneLabel(key, zone, this.t),
          delay: this._effectiveDelay(mode, key),
        }));
        if (new Set(delays.map(entry => entry.delay)).size > 1) {
          conflicts.push({ sensor: item.sensor, modeKey, mode: formatModeLabel(modeKey, this.config, this.t), delays });
        }
      }
    }
    const affectedModes = ARM_MODES.flatMap(({ key }) => {
      const mode = this.config?.modes?.[key];
      if (!mode || mode.enabled === false) return [];
      const relevantZones = new Set([zoneKey, ...items.flatMap(item => item.owners.map(owner => owner.key))]);
      return [...relevantZones].some(key => mode.zones?.[key] !== false)
        ? [{ key, label: formatModeLabel(key, this.config, this.t) }]
        : [];
    });
    return { zoneKey, zoneName, items, affectedModes, conflicts };
  }

  _membershipChanged() {
    if (this._dialog?.mode !== "edit") return (this._form.sensors ?? []).length > 0;
    const previous = this.config?.zones?.[this._dialog.zoneKey]?.sensors ?? [];
    const next = this._form.sensors ?? [];
    return previous.length !== next.length || next.some(sensorId => !previous.includes(sensorId));
  }

  _renderSummary() {
    const t = this.t || (key => key);
    const zones = this._visibleZones();
    const entries = [
      [zones.length, t("zones.summary.zones")],
      [this._assignedSensorIds().size, t("zones.summary.assigned")],
      [this._unassignedSensors().length, t("zones.summary.unassigned")],
      [zones.filter(([, zone]) => !(zone.sensors ?? []).length).length, t("zones.summary.empty")],
    ];
    return html`
      <div class="summary-strip" aria-label=${t("zones.summary.label")}>
        ${entries.map(([value, label]) => html`
          <div class="summary-item"><span class="summary-value">${value}</span><span class="summary-label">${label}</span></div>
        `)}
      </div>
    `;
  }

  _renderModernSensor(sensorId, currentZoneKey = null) {
    const sensor = this._sensorRecord(sensorId);
    const t = this.t || (key => key);
    return html`
      <div class="modern-sensor">
        <ha-icon icon=${this._sensorIcon(sensor.type)}></ha-icon>
        <div>
          <div class="sensor-primary">${sensor.name}</div>
          <div class="sensor-secondary">${formatSensorType(sensor.type, this.t)} · ${sensor.source}</div>
          ${currentZoneKey && this._sensorOwners(sensorId, currentZoneKey).length ? html`
            <div class="membership-note">${t("zones.alsoBelongsTo", { zones: this._sensorOwners(sensorId, currentZoneKey).map(owner => owner.label).join(", ") })}</div>
          ` : ""}
        </div>
        ${sensor.enabled ? "" : html`<span class="disabled-note">${t("common.disabled")}</span>`}
        ${currentZoneKey ? "" : this._renderZonePicker(sensorId)}
      </div>
    `;
  }

  _renderModeImpact(zoneKey) {
    const t = this.t || (key => key);
    if (this.config?.zones?.[zoneKey]?.always_on === true) {
      return html`
        <div class="mode-rows">
          <div class="mode-impact-row">
            <ha-icon icon="mdi:alarm-light-outline"></ha-icon>
            <div>
              <div class="sensor-primary">${t("zones.alwaysOn.badge")}</div>
              <div class="mode-secondary">${t("zones.alwaysOn.impact")}</div>
            </div>
          </div>
        </div>
      `;
    }
    const modes = this._modeEntries(zoneKey);
    if (!modes.length) return html`<div class="empty-box"><span class="empty-detail">${t("zones.notUsedByModes")}</span></div>`;
    return html`
      <div class="mode-rows">
        ${modes.map(mode => html`
          <div class="mode-impact-row">
            <ha-icon icon=${mode.entryDelay ? "mdi:timer-outline" : "mdi:shield-check-outline"}></ha-icon>
            <div>
              <div class="sensor-primary">${mode.label}</div>
              <div class="mode-secondary">${mode.entryDelay ? t("zones.entryDelay") : t("zones.instant")}</div>
            </div>
            ${mode.customDelay !== null ? html`<span class="zone-badge">${t("zones.customDelay", { seconds: mode.customDelay })}</span>` : ""}
          </div>
        `)}
      </div>
    `;
  }

  _renderZoneList() {
    const t = this.t || ((key) => key);
    const visibleZones = this._visibleZones();
    return html`
      <header class="feature-header">
        <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:map-marker-multiple"></ha-icon></div>
        <div class="feature-copy">
          <h1>${t("zones.title")}</h1>
          <p class="feature-subtitle">${t("zones.subtitle")}</p>
        </div>
        <div class="header-actions">
          <rubise-context-help-button label=${t("help.zones.title")} @click=${this._openHelp}></rubise-context-help-button>
          <rubise-button raised @click=${this._openAdd}><ha-icon icon="mdi:plus" slot="icon"></ha-icon>${t("zones.addZone")}</rubise-button>
        </div>
      </header>
      <ha-card class="rubise-card">
        ${this._renderSummary()}
      </ha-card>
      ${visibleZones.length ? html`
        <div class="zones-grid">
        ${visibleZones.map(([key, zone]) => {
          const isExpanded = this._expanded.has(key);
          const sensors = zone.sensors ?? [];
          const impact = this._zoneImpact(key);
          const detailId = `zone-detail-${String(key).replace(/[^a-zA-Z0-9_-]/g, "-")}`;
          return html`
            <article class="modern-zone ${sensors.length ? "" : "empty"}">
              <div class="zone-card-head">
                <div class="zone-symbol"><ha-icon icon="mdi:shield-home-outline"></ha-icon></div>
                <div class="zone-title">
                  <h2>${formatZoneLabel(key, zone, t)}</h2>
                  <div class="zone-subtitle">${sensors.length ? t("zones.sensorCount", { count: sensors.length }) : t("zones.noSensors")}</div>
                  <div class="zone-badges">
                    <span class="zone-badge ${sensors.length ? "" : "attention"}">${t("zones.sensorCount", { count: sensors.length })}</span>
                    <span class="zone-badge">${impact.modes.length ? t("zones.modeCount", { count: impact.modes.length }) : t("zones.notUsedByModesShort")}</span>
                    ${impact.entryDelayCount ? html`<span class="zone-badge">${t("zones.entryDelayCount", { count: impact.entryDelayCount })}</span>` : ""}
                    ${zone.always_on === true ? html`<span class="zone-badge attention">${t("zones.alwaysOn.badge")}</span>` : ""}
                    ${zone.always_on !== true && zone.confirmation?.enabled === true ? html`<span class="zone-badge">${t("zones.confirmation.badge", { seconds: zone.confirmation.window_seconds ?? 60 })}</span>` : ""}
                  </div>
                </div>
                <div class="card-actions">
                  ${isExpanded ? "" : html`<rubise-button outlined @click=${() => this._openEdit(key)}>${t("common.edit")}</rubise-button>`}
                  <button class="expand-button" title=${isExpanded ? t("zones.collapse") : t("zones.expand")} aria-label=${isExpanded ? t("zones.collapse") : t("zones.expand")} aria-expanded=${String(isExpanded)} aria-controls=${detailId} @click=${() => this._toggleExpanded(key)}>
                    <ha-icon icon=${isExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
                  </button>
                </div>
              </div>
              ${isExpanded ? html`
              <div class="zone-detail" id=${detailId}>
                <div class="detail-grid">
                  <section>
                    <div class="detail-heading">${t("zones.assignedSensors")}</div>
                    ${sensors.length ? html`<div class="sensor-rows">${sensors.map(sensorId => this._renderModernSensor(sensorId, key))}</div>` : html`
                      <div class="empty-box"><strong>${t("zones.noSensors")}</strong><div class="empty-detail">${t("zones.emptyZoneHelp")}</div></div>
                    `}
                  </section>
                  <section>
                    <div class="detail-heading">${t("zones.modeImpact")}</div>
                    ${this._renderModeImpact(key)}
                  </section>
                </div>
                <div class="detail-actions">
                  <rubise-button @click=${() => this._navigate("sensors")}>${t("zones.manageSensors")}</rubise-button>
                  <rubise-button raised @click=${() => this._openEdit(key)}>${t("zones.editZone")}</rubise-button>
                </div>
              </div>
              ` : ""}
            </article>
          `;
        })}
        </div>
      ` : html`
        <div class="empty-state">
          <ha-icon icon="mdi:shield-home-outline"></ha-icon>
          <h2>${t("zones.emptyState.title")}</h2>
          <p>${t("zones.emptyState.body")}</p>
          <rubise-button raised @click=${this._openAdd}>${t("zones.addZone")}</rubise-button>
        </div>
      `}
    `;
  }

  _renderUnassigned() {
    const unassigned = this._unassignedSensors();
    // Nothing to assign: the stat tile already shows 0, so skip the warning card.
    if (!unassigned.length) return "";
    const isExpanded = this._expanded.has("_unassigned");
    const detailId = "zone-detail-unassigned";
    const t = this.t || ((key) => key);
    return html`
      <article class="modern-zone unassigned-panel">
        <div class="zone-card-head">
          <div class="zone-symbol"><ha-icon icon="mdi:alert-circle-outline"></ha-icon></div>
          <div class="zone-title">
            <h2>${formatZoneLabel("_unassigned", null, t)}</h2>
            <div class="zone-subtitle">${t("zones.unassignedDescription", { count: unassigned.length })}</div>
            <div class="zone-badges"><span class="zone-badge ${unassigned.length ? "attention" : ""}">${t("zones.sensorCount", { count: unassigned.length })}</span></div>
          </div>
          <div class="card-actions">
            ${isExpanded ? "" : html`<rubise-button outlined @click=${() => this._toggleExpanded("_unassigned")}>${t("zones.assignSensors")}</rubise-button>`}
            <button class="expand-button" title=${isExpanded ? t("zones.collapse") : t("zones.expand")} aria-label=${isExpanded ? t("zones.collapse") : t("zones.expand")} aria-expanded=${String(isExpanded)} aria-controls=${detailId} @click=${() => this._toggleExpanded("_unassigned")}>
              <ha-icon icon=${isExpanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
          </div>
        </div>
        ${isExpanded ? html`
          <div class="zone-detail" id=${detailId}>
            ${unassigned.length ? html`
              <ha-alert alert-type="warning">${t("zones.unassignedWarning")}</ha-alert>
              <div class="sensor-rows">${unassigned.map(sensor => this._renderModernSensor(sensor.id))}</div>
            ` : html`<div class="empty-box"><strong>${t("zones.unassignedEmpty")}</strong><div class="empty-detail">${t("zones.unassignedHelp")}</div></div>`}
            <div class="detail-actions">
              <rubise-button @click=${() => this._navigate("modes")}>${t("zones.reviewModes")}</rubise-button>
              <rubise-button @click=${() => this._navigate("sensors")}>${t("zones.manageSensors")}</rubise-button>
            </div>
          </div>
        ` : ""}
      </article>
    `;
  }

  _renderSensorPicker() {
    const alertOnly = new Set(this._alertOnlyIds());
    const options  = [
      ...this._allSensorOptions(),
      ...allKnownSensors(this.config, { t: this.t, managedOnly: true, includeAlertOnly: true }).filter(sensor => alertOnly.has(sensor.id)),
    ];
    const selected = new Set(this._form.sensors ?? []);
    const t = this.t || ((key) => key);
    const editedKey = this._dialog?.zoneKey ?? null;
    // A long list gets a search. Hidden sensors keep their tick.
    const searchable = options.length > SEARCH_FROM;
    const words = searchable ? searchWords(this._sensorFilter) : [];
    const shown = words.length
      ? options.filter(opt => {
          const sensor = this._sensorRecord(opt.id);
          return matchesWords(words, [sensor.name, opt.id, formatSensorType(sensor.type, this.t)]);
        })
      : options;
    return html`
      <section class="dialog-section">
        <div>
          <div class="dialog-section-title">${t("zones.sensorsInZone")}</div>
          <div class="dialog-help">${t("zones.sensorPickerHelp")}</div>
        </div>
        ${searchable ? html`<rubise-textfield
          type="search"
          label=${t("sensors.modern.search")}
          .value=${this._sensorFilter || ""}
          @input=${event => { this._sensorFilter = event.target.value; }}></rubise-textfield>` : ""}
        <div class="sensor-options">
          ${options.length && !shown.length ? html`<span class="empty-detail">${t("sensors.modern.empty.noMatchesTitle")}</span>` : ""}
          ${options.length === 0 ? html`<span class="empty-detail">${t("zones.noSensorsDiscovered")}</span>` : ""}
          ${shown.map(opt => {
            const sensor = this._sensorRecord(opt.id);
            const owners = this._sensorOwners(opt.id, editedKey);
            return html`
            <label class="sensor-option">
              <ha-checkbox .checked=${selected.has(opt.id)} @change=${() => this._toggleSensor(opt.id)}></ha-checkbox>
              <span class="sensor-option-copy">
                <span class="sensor-primary">${sensor.name}</span>
                <span class="sensor-secondary">${formatSensorType(sensor.type, this.t)} · ${sensor.source}</span>
                ${alertOnly.has(opt.id) ? html`<span class="membership-note">${t("zones.alertOnlyMember")}</span>` : ""}
                ${owners.length && selected.has(opt.id) ? html`<span class="membership-note">${t("zones.alsoBelongsTo", { zones: owners.map(owner => owner.label).join(", ") })}</span>` : ""}
              </span>
            </label>
          `})}
        </div>
      </section>
    `;
  }

  _renderAddDialog() {
    if (!this._dialog || this._dialog.mode !== "add") return html``;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:map-marker-multiple" heading=${t("zones.addZone")} @closed=${this._closeDialog}>
        <div class="modern-dialog">
          ${this._overlapReview ? this._renderOverlapReview(() => this._saveAdd(true)) : html`
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <section class="dialog-section">
            <div class="dialog-section-title">${t("zones.zoneIdentity")}</div>
            <rubise-textfield
              label=${t("zones.zoneName")}
              .value=${this._form.name ?? ""}
              @input=${e => this._patchForm({ name: e.target.value })}
              autofocus
            ></rubise-textfield>
          </section>
          ${this._renderSensorPicker()}
          ${this._renderZoneOptions()}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${() => this._saveAdd(false)}>
              ${this._saving ? t("common.saving") : t("common.add")}
            </rubise-button>
          </div>
          `}
        </div>
      </rubise-dialog>
    `;
  }

  _renderEditDialog() {
    if (!this._dialog || this._dialog.mode !== "edit") return html``;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:map-marker-multiple" heading=${t("zones.editZone")} @closed=${this._closeDialog}>
        <div class="modern-dialog">
          ${this._renderElsewhere()}
          ${this._overlapReview ? this._renderOverlapReview(() => this._saveEdit(true)) : html`
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <section class="dialog-section">
            <div class="dialog-section-title">${t("zones.zoneIdentity")}</div>
            <rubise-textfield
              label=${t("zones.zoneName")}
              .value=${this._form.name ?? ""}
              @input=${e => this._patchForm({ name: e.target.value })}
              autofocus
            ></rubise-textfield>
          </section>
          ${this._renderSensorPicker()}
          ${this._renderZoneOptions()}
          ${this._renderEditImpact()}
          <div class="dialog-actions dialog-actions--split">
            <rubise-button class="delete-btn" @click=${() => this._openDelete(this._dialog.zoneKey)}>
              <ha-icon slot="icon" icon="mdi:delete-outline"></ha-icon>${t("zones.deleteZone")}
            </rubise-button>
            <div class="dialog-actions__group">
              <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
              <rubise-button raised ?disabled=${this._saving || this._elsewhere?.deleted === true} @click=${() => this._saveEdit(false)}>
                ${this._saving ? t("common.saving") : t("common.save")}
              </rubise-button>
            </div>
          </div>
          `}
        </div>
      </rubise-dialog>
    `;
  }

  _renderEditImpact() {
    const t = this.t || (key => key);
    const zoneKey = this._dialog?.zoneKey;
    if (!zoneKey) return html``;
    const modes = this._modeEntries(zoneKey);
    return html`
      <section class="dialog-section">
        <div>
          <div class="dialog-section-title">${t("zones.modeImpact")}</div>
          <div class="dialog-help">${t("zones.modeImpactHelp")}</div>
        </div>
        ${modes.length ? html`
          <div class="mode-preview">
            ${modes.map(mode => html`
              <div class="mode-preview-item">
                <strong>${mode.label}</strong>
                <div class="sensor-secondary">${mode.entryDelay ? t("zones.entryDelay") : t("zones.instant")}</div>
              </div>
            `)}
          </div>
        ` : html`<div class="empty-detail">${t("zones.notUsedByModes")}</div>`}
        ${this._membershipChanged() && modes.length ? html`
          <ha-alert alert-type="warning">${t("zones.membershipWarning", { count: modes.length })}</ha-alert>
        ` : ""}
      </section>
    `;
  }

  _renderOverlapReview(confirmAction) {
    const t = this.t || (key => key);
    const review = this._overlapReview;
    if (!review) return html``;
    return html`
      <section class="dialog-section">
        <div class="dialog-section-title">${t("zones.overlapReview.title")}</div>
        <div class="dialog-help">${t("zones.overlapReview.body")}</div>
        <ha-alert alert-type="warning">${t("zones.overlapReview.warning")}</ha-alert>
        <div class="review-list">
          ${review.items.map(item => html`
            <div class="review-item">
              <strong>${item.sensor.name}</strong>
              ${t("zones.overlapReview.memberships", {
                zones: [...item.owners.map(owner => owner.label), review.zoneName].join(", "),
              })}
            </div>
          `)}
        </div>
        ${review.affectedModes.length ? html`
          <div class="dialog-help">${t("zones.overlapReview.modes", { modes: review.affectedModes.map(mode => mode.label).join(", ") })}</div>
        ` : ""}
        ${review.conflicts.length ? html`
          <ha-alert alert-type="error">
            <strong>${t("zones.overlapReview.delayConflictTitle")}</strong>
            ${review.conflicts.map(conflict => html`
              <div>${t("zones.overlapReview.delayConflict", {
                sensor: conflict.sensor.name,
                mode: conflict.mode,
                zones: conflict.delays.map(entry => `${entry.zone}: ${entry.delay}s`).join(", "),
              })}</div>
            `)}
          </ha-alert>
        ` : ""}
      </section>
      <div class="dialog-actions">
        <rubise-button @click=${() => { this._overlapReview = null; }}>${t("zones.overlapReview.back")}</rubise-button>
        <rubise-button raised ?disabled=${this._saving || review.conflicts.length > 0} @click=${confirmAction}>
          ${this._saving ? t("common.saving") : t("zones.overlapReview.confirm")}
        </rubise-button>
      </div>
    `;
  }

  _renderDeleteDialog() {
    const t = this.t || (key => key);
    const zoneKey = this._deleteDialog?.zoneKey;
    if (!zoneKey) return html``;
    const zone = this.config?.zones?.[zoneKey] ?? {};
    const impact = this._zoneImpact(zoneKey);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${t("zones.deleteDialog.title")} @closed=${this._closeDelete}>
        <div class="modern-dialog">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <ha-alert alert-type="warning">${t("zones.deleteDialog.question", { zone: formatZoneLabel(zoneKey, zone, t) })}</ha-alert>
          <div class="delete-summary">
            <div><strong>${(zone.sensors ?? []).length}</strong><span class="sensor-secondary">${t("zones.deleteDialog.sensors")}</span></div>
            <div><strong>${impact.modes.length}</strong><span class="sensor-secondary">${t("zones.deleteDialog.modes")}</span></div>
            <div><strong>${impact.customDelayCount}</strong><span class="sensor-secondary">${t("zones.deleteDialog.delays")}</span></div>
          </div>
          <p class="dialog-help">${t("zones.deleteDialog.result")}</p>
          <div class="dialog-actions">
            <rubise-button ?disabled=${this._saving} @click=${this._closeDelete}>${t("common.cancel")}</rubise-button>
            <rubise-button raised class="delete-btn" ?disabled=${this._saving} @click=${this._deleteZone}>
              ${this._saving ? t("common.saving") : t("zones.deleteDialog.confirm")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  render() {
    if (!this.config) return html``;
    return html`
      ${this._renderZoneList()}
      ${this._renderUnassigned()}
      ${this._renderAddDialog()}
      ${this._renderEditDialog()}
      ${this._renderDeleteDialog()}
      ${this._helpOpen ? html`
        <rubise-context-help-dialog
          section="zones"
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

if (!customElements.get("ha-alarm-zones")) {
  customElements.define("ha-alarm-zones", HomeAlarmZones);
}
