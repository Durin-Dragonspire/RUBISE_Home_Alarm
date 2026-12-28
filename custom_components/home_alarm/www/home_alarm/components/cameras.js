import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import { getLit, formatLocalizedApiError } from "../utils.js?v=34";
import { stableOperation, submitDialogMutation } from "./dialog_commit.js?v=4";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";

const { LitElement, html, css } = getLit();
const TYPES = ["motion", "person", "occupancy", "vehicle", "pet", "package", "sound", "crying", "glass_break", "doorbell", "line_crossing", "intrusion", "tamper", "scene_change", "health_problem", "custom"];
const DESTINATIONS = ["ignore", "diagnostics", "alarm_sensor", "alert_only"];

class HomeAlarmCameras extends LitElement {
  static properties = {
    hass: { attribute: false }, config: { attribute: false }, t: { attribute: false },
    _data: { state: true }, _error: { state: true }, _notice: { state: true }, _busy: { state: true },
    _selected: { state: true }, _draft: { state: true }, _manual: { state: true },
    _test: { state: true },
    _snapshotUrl: { state: true }, _snapshotLoading: { state: true },
    _onvifOpen: { state: true }, _onvifDraft: { state: true }, _onvifDetails: { state: true }, _onvifCandidates: { state: true },
    _helpOpen: { state: true },
    _dialogTab: { state: true },
    _query: { state: true }, _scope: { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display:block; min-width:0; color:var(--rubise-text); }
    rubise-dialog { --rubise-dialog-min-width:0px; --rubise-dialog-max-width:min(760px,calc(100dvw - 24px)); }
    .heading { display:flex; align-items:center; justify-content:space-between; gap:var(--rubise-space-3); flex-wrap:wrap; margin:0 0 var(--rubise-space-3); }
    .heading-actions { display:flex; gap:6px; align-items:center; }
    h2 { font:var(--rubise-font-card-title); font-size:17px; margin:0; color:var(--rubise-text); }
    h3 { font:var(--rubise-font-label); margin:0; color:var(--rubise-text); }
    p { margin:3px 0 10px; color:var(--rubise-text-2); font:var(--rubise-font-meta); }
    .summary {
      display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:0; margin:0 0 var(--rubise-space-4);
      border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-lg); overflow:hidden; background:var(--rubise-surface); box-shadow:var(--rubise-shadow-sm);
    }
    .summary span { font:var(--rubise-font-eyebrow); letter-spacing:.05em; text-transform:uppercase; padding:var(--rubise-space-3) var(--rubise-space-4); color:var(--rubise-text-2); border-inline-end:1px solid var(--rubise-border); min-width:0; }
    .summary span:last-child { border-inline-end:0; }
    .summary strong { display:block; font-size:20px; font-weight:700; line-height:1.1; color:var(--rubise-text); margin-bottom:3px; letter-spacing:0; text-transform:none; font-variant-numeric:tabular-nums; }
    section { margin-top:var(--rubise-space-4); border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-lg); background:var(--rubise-surface); overflow:hidden; box-shadow:var(--rubise-shadow-sm); }
    .section-heading { display:flex; align-items:center; justify-content:space-between; gap:var(--rubise-space-3); padding:var(--rubise-space-3) var(--rubise-space-4); border-bottom:1px solid var(--rubise-border); background:var(--rubise-surface-2); }
    .section-heading .meta { white-space:nowrap; padding:1px 8px; border-radius:var(--rubise-radius-pill); background:var(--rubise-neutral-tint); }
    .row { display:grid; grid-template-columns:minmax(0,1fr) auto; gap:var(--rubise-space-3); align-items:center; padding:var(--rubise-space-3) var(--rubise-space-4); border-top:1px solid var(--rubise-border); }
    .section-heading + .row { border-top:0; }
    .row-title { display:flex; align-items:center; gap:var(--rubise-space-2); flex-wrap:wrap; }
    .row-title strong { overflow-wrap:anywhere; font:var(--rubise-font-label); color:var(--rubise-text); }
    .row > div > strong { font:var(--rubise-font-label); color:var(--rubise-text); }
    .meta { color:var(--rubise-text-2); font:var(--rubise-font-meta); overflow-wrap:anywhere; }
    .chips { display:flex; gap:5px; flex-wrap:wrap; margin-top:7px; }
    .chip { border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-pill); padding:2px 8px; font:var(--rubise-font-meta); color:var(--rubise-text-2); background:var(--rubise-neutral-tint); }
    .chip[data-route="alarm_sensor"] { border-color:transparent; background:var(--rubise-warning-tint); color:var(--rubise-warning-text); }
    .chip[data-route="alert_only"] { border-color:transparent; background:var(--rubise-info-tint); color:var(--rubise-info-text); }
    .state { display:inline-flex; align-items:center; gap:5px; font:var(--rubise-font-eyebrow); letter-spacing:.04em; text-transform:uppercase; color:var(--rubise-text-2); white-space:nowrap; }
    .state::before { content:""; width:7px; height:7px; border-radius:50%; background:var(--rubise-text-3); }
    .state[data-tone="ok"] { color:var(--rubise-success-text); }
    .state[data-tone="ok"]::before { background:var(--rubise-success); }
    .state[data-tone="warning"] { color:var(--rubise-warning-text); }
    .state[data-tone="warning"]::before { background:var(--rubise-warning); }
    .state[data-tone="error"] { color:var(--rubise-danger-text); }
    .state[data-tone="error"]::before { background:var(--rubise-danger); }
    .actions { display:flex; gap:6px; align-items:center; flex-wrap:wrap; }
    .toolbar { display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin:0 0 var(--rubise-space-3); }
    .toolbar-main { display:flex; align-items:center; gap:var(--rubise-space-2); flex-wrap:wrap; min-width:0; }
    .search { display:flex; align-items:center; gap:6px; min-width:min(100%,240px); padding:0 10px; border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-sm); background:var(--rubise-surface-inset); transition:var(--rubise-transition); }
    .search ha-icon { --mdc-icon-size:18px; color:var(--rubise-text-2); }
    .search input { min-width:0; width:100%; min-height:40px; border:0; outline:none; background:transparent; color:var(--rubise-text); font:inherit; }
    .search:focus-within { border-color:var(--rubise-accent); box-shadow:var(--rubise-focus-ring); }
    .scope { display:flex; align-items:center; gap:2px; padding:3px; border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-sm); background:var(--rubise-surface-inset); }
    .scope button { border:0; border-radius:var(--rubise-radius-xs); padding:6px 10px; min-height:32px; background:transparent; color:var(--rubise-text-2); font:var(--rubise-font-label); font-size:12.5px; transition:var(--rubise-transition); }
    .scope button[aria-pressed="true"] { color:var(--rubise-accent-text); background:var(--rubise-surface); box-shadow:var(--rubise-shadow-sm); }
    .dialog { box-sizing:border-box; width:min(680px,calc(100dvw - 48px)); max-width:100%; overflow-x:hidden; padding:0 2px 10px; }
    .dialog-grid { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:var(--rubise-space-3); }
    .field { display:flex; flex-direction:column; gap:5px; min-width:0; font:var(--rubise-font-label); color:var(--rubise-text); }
    .field input,.field select { box-sizing:border-box; width:100%; min-height:40px; padding:8px 10px; border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-sm); background:var(--rubise-surface-inset); color:var(--rubise-text); font:inherit; font-weight:400; }
    .field input:focus,.field select:focus { outline:none; border-color:var(--rubise-accent); box-shadow:var(--rubise-focus-ring); }
    .dialog section { padding:0 var(--rubise-space-4) var(--rubise-space-4); }
    .channel { padding:var(--rubise-space-4) 0; border-top:1px solid var(--rubise-border); }
    .channel-head { display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; }
    .channel-options { display:flex; gap:var(--rubise-space-3); flex-wrap:wrap; margin-top:10px; }
    .channel-options label { display:inline-flex; align-items:center; gap:7px; min-height:36px; font:var(--rubise-font-body); color:var(--rubise-text); }
    .channel-options input { width:18px; height:18px; accent-color:var(--rubise-accent); }
    .channel details { margin-top:var(--rubise-space-2); }
    .channel summary { cursor:pointer; color:var(--rubise-accent-text); font:var(--rubise-font-meta); font-weight:600; }
    .warning-note { color:var(--rubise-warning-text); font:var(--rubise-font-meta); margin:6px 0; }
    .dialog-actions { display:flex; flex-wrap:wrap; gap:8px; justify-content:flex-end; padding:var(--rubise-space-3) 0 0; border-top:1px solid var(--rubise-border); }
    .dialog-top { position:sticky; top:0; z-index:2; display:flex; justify-content:flex-end; background:var(--rubise-surface); }
    .snapshot { display:block; max-width:100%; max-height:320px; object-fit:contain; margin:10px 0; background:var(--rubise-surface-inset); border-radius:var(--rubise-radius-md); }
    .ptz { display:flex; flex-wrap:wrap; gap:6px; margin:10px 0; }
    .ptz button { width:44px; height:44px; display:grid; place-items:center; border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-sm); background:var(--rubise-surface); color:var(--rubise-text); }
    .ptz button:hover { background:var(--rubise-surface-hover); }
    button { min-height:40px; cursor:pointer; }
    .empty { padding:36px 16px; text-align:center; color:var(--rubise-text-2); border:1px dashed var(--rubise-border-strong); border-radius:var(--rubise-radius-lg); margin-top:var(--rubise-space-4); font:var(--rubise-font-body); }
    .empty ha-icon { display:block; margin:0 auto 8px; --mdc-icon-size:28px; color:var(--rubise-text-3); }
    .tabs { display:flex; flex-wrap:wrap; gap:4px; padding:4px; margin:var(--rubise-space-2) 0 var(--rubise-space-4); border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-md); background:var(--rubise-surface-inset); }
    .tabs button { border:0; border-radius:var(--rubise-radius-sm); padding:7px 16px; min-height:34px; background:none; color:var(--rubise-text-2); font:var(--rubise-font-label); transition:var(--rubise-transition); }
    .tabs button[selected] { color:var(--rubise-accent-text); background:var(--rubise-surface); box-shadow:var(--rubise-shadow-sm); }
    .icon-button { width:40px; height:40px; display:grid; place-items:center; border:0; border-radius:50%; background:transparent; color:var(--rubise-text-2); transition:var(--rubise-transition); }
    .icon-button:hover { background:var(--rubise-surface-hover); color:var(--rubise-text); }
    .icon-button ha-icon { --mdc-icon-size:20px; }
    .action-menu { position:relative; }
    .action-menu summary { list-style:none; width:40px; height:40px; display:grid; place-items:center; cursor:pointer; border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-sm); color:var(--rubise-text-2); background:var(--rubise-surface); }
    .action-menu summary:hover { background:var(--rubise-surface-hover); color:var(--rubise-text); }
    .action-menu summary::-webkit-details-marker { display:none; }
    .menu-popover { position:absolute; z-index:5; right:0; top:44px; min-width:180px; background:var(--rubise-surface); border:1px solid var(--rubise-border); border-radius:var(--rubise-radius-md); box-shadow:var(--rubise-shadow-md); padding:4px; }
    .menu-popover button { width:100%; border:0; border-radius:var(--rubise-radius-xs); background:none; color:var(--rubise-text); text-align:left; font:var(--rubise-font-body); padding:8px 10px; min-height:36px; }
    .menu-popover button:hover { background:var(--rubise-surface-hover); }
    @media(max-width:700px) { .row { grid-template-columns:minmax(0,1fr); } .summary { grid-template-columns:repeat(2,minmax(0,1fr)); } .summary span:nth-child(2) { border-inline-end:0; } .summary span:nth-child(-n+2) { border-bottom:1px solid var(--rubise-border); } .dialog { width:calc(100dvw - 48px); } .dialog-grid { grid-template-columns:1fr; } .toolbar-main,.search { width:100%; } .scope { width:100%; overflow-x:auto; } }

  `);

  constructor() {
    super();
    this._data = { candidates: [], detection_sources: [], runtime: { cameras: [] } };
    this._error = null;
    this._notice = null;
    this._busy = false;
    this._selected = null;
    this._draft = {};
    this._manual = false;
    this._test = null;
    this._snapshotUrl = null;
    this._snapshotLoading = false;
    this._onvifOpen = false;
    this._onvifDraft = {};
    this._onvifDetails = null;
    this._onvifCandidates = [];
    this._helpOpen = false;
    this._dialogTab = "detections";
    this._query = "";
    this._scope = "all";
    this._testPollBusy = false;
    this._testPollId = 0;
    this._loadId = 0;
    this._testTimer = null;
  }

  connectedCallback() {
    super.connectedCallback();
    void this.refresh();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._loadId++;
    this._testPollId++;
    if (this._testTimer) clearInterval(this._testTimer);
    this._testTimer = null;
    this._snapshotUrl = null;
    this._snapshotLoading = false;
  }

  _label(key) { return (this.t || (value => value))(`cameras.${key}`); }

  _tabKey(event, choices, select) {
    const current = choices.indexOf(event.currentTarget.dataset.tab);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % choices.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + choices.length) % choices.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = choices.length - 1;
    else return;
    event.preventDefault();
    select(choices[next]);
    event.currentTarget.parentElement.querySelectorAll("button")[next]?.focus();
  }

  _needsAttention(camera) {
    return camera.lifecycle === "managed" && (Boolean(camera.status_error) || camera.source_missing ||
      Object.values(camera.channels || {}).some(channel => (channel.alarm_enabled ?? channel.destination === "alarm_sensor") && !channel.available) ||
      (!camera.media_available && !camera.onvif_status?.connected &&
        !Object.values(camera.channels || {}).some(channel => channel.available)));
  }

  _cameraState(camera) {
    if (camera.lifecycle !== "managed") return { label:this._label(`lifecycle.${camera.lifecycle}`), tone:"muted" };
    if (this._needsAttention(camera)) return { label:this._label("attention"), tone:"warning" };
    if (camera.media_available || Object.values(camera.channels || {}).some(channel => channel.available) || camera.onvif_status?.connected) {
      return { label:this._label("available"), tone:"ok" };
    }
    return { label:this._label("unavailable"), tone:"error" };
  }

  _filteredCameras(cameras) {
    const query = this._query.trim().toLocaleLowerCase();
    return cameras.filter(camera => {
      if (this._scope === "managed" && camera.lifecycle !== "managed") return false;
      if (this._scope === "attention" && !this._needsAttention(camera)) return false;
      return !query || [camera.name, camera.camera_entity_id, camera.source_integration, camera.source_kind]
        .some(value => String(value || "").toLocaleLowerCase().includes(query));
    });
  }

  _catalogSources(camera) {
    const assigned = new Set((this._data.runtime?.cameras || []).flatMap(row =>
      Object.values(row.channels || {}).map(channel => `${channel.source_ref}|${channel.source_event_type || ""}`)));
    return (this._data.detection_sources || []).filter(source =>
      !assigned.has(`${source.source_ref}|${source.source_event_type || ""}`))
      .sort((a, b) => Number(!!b.device_id && b.device_id === camera.ha_device_id) -
        Number(!!a.device_id && a.device_id === camera.ha_device_id));
  }

  _renderToolbar() {
    return html`<div class="toolbar"><div class="toolbar-main">
      <label class="search"><ha-icon icon="mdi:magnify" aria-hidden="true"></ha-icon>
        <input type="search" aria-label=${this._label("name")} placeholder=${this._label("name")}
          .value=${this._query} @input=${event => { this._query = event.target.value; }}>
      </label>
      <div class="scope" role="group" aria-label=${this._label("title")}>
        ${[["all","title"],["managed","managed"],["attention","attention"]].map(([value,label]) => html`<button type="button"
          aria-pressed=${this._scope === value} @click=${() => { this._scope = value; }}>${this._label(label)}</button>`)}
      </div></div>
      <div class="actions">
        <rubise-button outlined @click=${() => this.refresh()}><ha-icon icon="mdi:refresh" slot="icon"></ha-icon>${this._label("discover")}</rubise-button>
        <rubise-button outlined @click=${() => { this._manual=true; this._draft={}; }}><ha-icon icon="mdi:plus" slot="icon"></ha-icon>${this._label("addManual")}</rubise-button>
        <rubise-button outlined @click=${() => { this._onvifOpen=true; this._onvifDraft={port:"80"}; this._onvifDetails=null; }}><ha-icon icon="mdi:plus" slot="icon"></ha-icon>${this._label("onvif.title")}</rubise-button>
      </div>
    </div>`;
  }

  _apiError(error) {
    let body = error?.body;
    if (typeof body === "string") {
      try { body = JSON.parse(body); } catch (_error) { body = null; }
    }
    const code = body?.error || body?.reason || error?.code || error?.message;
    const cameraMessage = {
      camera_refresh_failed:"refreshPartial",
      camera_snapshot_source_failed:"snapshotSourceFailed",
      camera_snapshot_unavailable:"snapshotNotSupported",
    }[code];
    if (cameraMessage) return this._label(cameraMessage);
    if (typeof code === "string" && /^[a-z][a-z0-9_]{0,119}$/.test(code)) {
      const key = `cameras.errors.${code}`;
      const translated = (this.t || (value => value))(key);
      if (translated && translated !== key) return translated;
      if (/^(?:camera|onvif)_[a-z0-9_]+$/.test(code)) return `${this._label("error")} (${code})`;
    }
    const translated = formatLocalizedApiError(error, this.t || (key => key));
    return translated || this._label("error");
  }

  async refresh() {
    if (!this.hass) return false;
    const loadId = ++this._loadId;
    try {
      const data = await this.hass.callApi("GET", "home_alarm/cameras");
      if (loadId !== this._loadId || !this.isConnected) return false;
      this._data = data;
      this._test = data.runtime?.test || null;
      this._error = data.discovery_error ? this._label("discoveryUnavailable") : null;
      return true;
    } catch (error) {
      if (loadId === this._loadId) this._error = this._apiError(error);
      return false;
    }
  }

  async _commitCameraMutation(body) {
    await this._postCameraMutation(body);
    return this._afterCameraCommit();
  }

  async _postCameraMutation(body) {
    const result = await this.hass.callApi("POST", "home_alarm/cameras", body);
    if (result?.result !== "ok") throw new Error(result?.reason || "camera_save_failed");
    return result;
  }

  async _afterCameraCommit() {
    if (!await this.refresh()) throw new Error("camera_refresh_failed");
    this._notice = this._label("saved");
    this.dispatchEvent(new CustomEvent("reload-config", { bubbles:true, composed:true }));
    return true;
  }

  _saveManual() {
    if (this._busy) return;
    const intent = { action: "add_manual", ...this._draft };
    const operation = stableOperation(this._manualOperation, intent);
    const payload = { ...intent, operation_id: operation.operationId };
    this._busy = true;
    this._manualOperation = operation;
    const draft = { draft: { ...this._draft }, operation, error: this._error };
    void submitDialogMutation({
      draft,
      close: () => { this._close(); },
      reopen: (remembered, error) => {
        this._manual = true;
        this._selected = null;
        this._onvifOpen = false;
        this._draft = remembered?.draft ? { ...remembered.draft } : this._draft;
        this._manualOperation = remembered?.operation ?? null;
        this._busy = false;
        this._error = this._apiError(error);
      },
      // Only the write may reopen the dialog; once it is committed a failed
      // refresh must not invite a duplicate add. Keep _manualOperation so a
      // later retry with the same body reuses the committed operation_id.
      dispatch: async () => {
        await this._postCameraMutation(payload);
        try {
          await this._afterCameraCommit();
          this._manualOperation = null;
        } catch (error) {
          this._error = this._apiError(error);
        }
        this._busy = false;
      },
    }).catch(() => {});
  }

  async _mutate(body) {
    if (this._busy) return false;
    this._busy = true;
    this._error = null;
    this._notice = null;
    try {
      return await this._commitCameraMutation(body);
    } catch (error) {
      this._error = this._apiError(error);
      return false;
    } finally {
      this._busy = false;
    }
  }

  _open(camera) {
    this._selected = camera.camera_id;
    this._dialogTab = "detections";
    this._draft = { mobileControls: { ...(camera.mobile_controls || {}) }, mobileAccess: camera.mobile_access
      ? { mode: camera.mobile_access.mode, allow: [...camera.mobile_access.allow], deny: [...camera.mobile_access.deny] }
      : { mode: "all", allow: [], deny: [] } };
    this._error = null;
    this._notice = null;
    this._snapshotUrl = null;
  }

  _toggleMobileUser(list, userId, checked) {
    const access = this._draft.mobileAccess;
    const key = `user:${userId}`;
    const values = checked ? [...new Set([...access[list], key])] : access[list].filter(value => value !== key);
    this._draft = { ...this._draft, mobileAccess: { ...access, [list]: values } };
  }

  _close() {
    if (this._test && this._selected === this._test.camera_id) {
      void this.hass.callApi("POST", "home_alarm/cameras/test", { action:"stop", camera_id:this._test.camera_id }).catch(() => {});
      this._test = null;
    }
    this._testPollId++;
    if (this._testTimer) clearInterval(this._testTimer);
    this._testTimer = null;
    this._selected = null;
    this._manual = false;
    this._draft = {};
    // Keep _manualOperation across dialog teardown. Successful commit clears
    // it in _saveManual; a rejected write restores via reopen; a failed
    // refresh after commit must still reuse the same operation_id.
    this._error = null;
    this._snapshotUrl = null;
    this._onvifOpen = false;
    this._onvifDraft = {};
    this._onvifDetails = null;
    this._onvifCandidates = [];
  }

  _openOnvifRelink(camera) {
    this._close();
    this._onvifOpen = true;
    this._onvifDraft = { camera_id:camera.camera_id, host:camera.onvif_endpoint?.host || "",
      port:String(camera.onvif_endpoint?.port || 80), name:camera.name };
  }

  async _onvifAction(action) {
    if (this._busy) return;
    this._busy = true;
    this._error = null;
    this._notice = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/cameras/onvif", {
        action, ...this._onvifDraft,
      });
      if (response?.result !== "ok") throw new Error("onvif_connect_failed");
      if (action === "probe") {
        this._onvifDetails = response.details;
      } else if (action === "discover") {
        this._onvifCandidates = response.candidates || [];
      } else {
        this._close();
        if (!await this.refresh()) throw new Error("camera_refresh_failed");
        this._notice = this._label("saved");
        this.dispatchEvent(new CustomEvent("reload-config", { bubbles:true, composed:true }));
      }
    } catch (error) {
      this._error = this._apiError(error);
    } finally {
      this._busy = false;
    }
  }

  _takeSnapshot(entityId) {
    const picture = this.hass?.states?.[entityId]?.attributes?.entity_picture;
    if (!picture || typeof picture !== "string") {
      this._error = this._label("snapshotUnavailable");
      return;
    }
    try {
      const url = new URL(picture, window.location.origin);
      if (url.origin !== window.location.origin || !url.pathname.startsWith("/api/camera_proxy/")) {
        this._error = this._label("snapshotUnavailable");
        return;
      }
      url.searchParams.set("rubise_snapshot", String(Date.now()));
      this._snapshotLoading = true;
      this._snapshotUrl = url.href;
      this._error = null;
    } catch (_error) {
      this._error = this._label("snapshotUnavailable");
    }
  }

  async _takeOnvifSnapshot(camera) {
    const profile = camera.onvif_profiles?.[0]?.token;
    if (!profile) { this._error = this._label("snapshotUnavailable"); return; }
    this._snapshotLoading = true;
    this._snapshotUrl = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/cameras/onvif", {
        action:"snapshot", camera_id:camera.camera_id, profile_token:profile,
      });
      if (this._selected !== camera.camera_id || !this.isConnected) return;
      if (response?.result !== "ok" || !["image/jpeg", "image/png"].includes(response.mime_type) || !response.image_base64) {
        throw new Error("onvif_snapshot_invalid");
      }
      this._snapshotUrl = `data:${response.mime_type};base64,${response.image_base64}`;
    } catch (error) {
      if (this._selected === camera.camera_id) this._error = this._apiError(error);
    } finally {
      this._snapshotLoading = false;
    }
  }

  async _ptzAction(camera, direction) {
    if (this._busy) return;
    const profile = camera.onvif_profiles?.find(row => row.ptz_continuous)?.token;
    if (!profile) return;
    this._busy = true;
    this._error = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/cameras/onvif", {
        action:"ptz", camera_id:camera.camera_id, profile_token:profile, direction,
      });
      if (response?.result !== "ok") throw new Error("onvif_ptz_failed");
    } catch (error) {
      this._error = this._apiError(error);
    } finally {
      this._busy = false;
    }
  }

  _openMedia(entityId) {
    if (!entityId || !this.hass?.states?.[entityId]) return;
    this.dispatchEvent(new CustomEvent("hass-more-info", {
      bubbles: true, composed: true, detail: { entityId },
    }));
  }

  async _setChannel(camera, channel) {
    const draft = this._draft[channel.channel_id] || {};
    const result = await this._mutate({
      action: "set_channel", camera_id: camera.camera_id,
      channel_id: channel.channel_id,
      source_ref: draft.source_ref ?? channel.source_ref,
      onvif_topic: draft.onvif_topic || channel.onvif_topic,
      onvif_item_name: draft.onvif_item_name ?? channel.onvif_item_name,
      source_event_type: draft.source_event_type ?? channel.source_event_type ?? "",
      detection_type: draft.detection_type || channel.detection_type,
      destination: draft.destination || channel.destination,
      zone_id: draft.zone_id || undefined,
    });
    if (result) this._draft = { ...this._draft, [channel.channel_id]: {} };
  }

  async _addCatalogSource(camera, source, detectionType) {
    if (!source?.present) return false;
    const added = await this._mutate({ action:"set_channel", camera_id:camera.camera_id,
      source_ref:source.source_ref, source_event_type:source.source_event_type,
      detection_type:TYPES.includes(detectionType) ? detectionType : source.detection_type,
      destination:"diagnostics" });
    if (added) this._draft = { ...this._draft, catalogSource:"", catalogType:"" };
    return added;
  }

  async _setRoute(camera, channel, field, enabled) {
    const alertEnabled = channel.alert_enabled ?? ["alert_only", "alarm_sensor"].includes(channel.destination);
    const alarmEnabled = channel.alarm_enabled ?? channel.destination === "alarm_sensor";
    if (field === "alarm_enabled" && enabled && !alarmEnabled && channel.detection_type === "motion") {
      if (!await rubiseConfirm(this, this._label("motionWarning"))) {
        this.requestUpdate();
        return;
      }
    }
    await this._mutate({ action:"route_channel", camera_id:camera.camera_id,
      channel_id:channel.channel_id,
      alert_enabled:field === "alert_enabled" ? enabled : alertEnabled,
      alarm_enabled:field === "alarm_enabled" ? enabled : alarmEnabled });
  }

  async _testAction(action, cameraId) {
    if (action === "status" && this._testPollBusy) return;
    if (action === "status") this._testPollBusy = true;
    const pollId = this._testPollId;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/cameras/test", { action, camera_id: cameraId });
      if (response?.result !== "ok") throw new Error("camera_test_failed");
      if (pollId !== this._testPollId || !this.isConnected) return;
      this._test = response.test;
      if (action === "start") {
        if (this._testTimer) clearInterval(this._testTimer);
        this._testTimer = setInterval(() => { void this._testAction("status", cameraId); }, 2000);
      }
      if ((action === "stop" || !this._test) && this._testTimer) {
        clearInterval(this._testTimer);
        this._testTimer = null;
      }
    } catch (error) {
      if (pollId === this._testPollId) this._error = this._apiError(error);
    } finally {
      if (action === "status") this._testPollBusy = false;
    }
  }

  _channelEditor(camera, channel) {
    const draft = this._draft[channel.channel_id] || {};
    const alertEnabled = channel.alert_enabled ?? ["alert_only", "alarm_sensor"].includes(channel.destination);
    const alarmEnabled = channel.alarm_enabled ?? channel.destination === "alarm_sensor";
    const observed = channel.last_detected || channel.last_observed;
    return html`<div class="channel">
      <div class="channel-head"><h3>${channel.name || this._label(`type.${channel.detection_type}`)}</h3><span class="state" data-tone=${!channel.available ? "error" : observed ? "ok" : "warning"}>${!channel.available ? this._label("unavailable") : observed ? this._label("observedLive") : this._label("advertisedOnly")}</span></div>
      <div class="meta">${this._label(`type.${channel.detection_type}`)}${channel.mapping_source === "inferred_name" ? ` · ${this._label("inferredType")}` : ""} · ${observed ? `${this._label("lastDetection")}: ${new Date(observed).toLocaleString()}` : this._label("neverObserved")}</div>
      <div class="channel-options">
        <label><input type="checkbox" .checked=${alertEnabled} ?disabled=${this._busy} @change=${event => this._setRoute(camera, channel, "alert_enabled", event.target.checked)}>${this._label("useForAlerts")}</label>
        <label><input type="checkbox" .checked=${alarmEnabled} ?disabled=${this._busy} @change=${event => this._setRoute(camera, channel, "alarm_enabled", event.target.checked)}>${this._label("useForAlarm")}</label>
      </div>
      ${channel.detection_type === "motion" && alarmEnabled ? html`<p class="warning-note" role="note">${this._label("motionWarning")}</p>` : ""}
      <details><summary>${this._label("advancedSource")}</summary><div class="dialog-grid">
        ${camera.source_kind === "onvif" ? html`<label class="field">${this._label("onvifTopic")}
          <input .value=${draft.onvif_topic ?? channel.onvif_topic ?? ""} @input=${event => this._draft = { ...this._draft, [channel.channel_id]: { ...draft, onvif_topic:event.target.value } }}>
        </label><label class="field">${this._label("onvifItem")}
          <input .value=${draft.onvif_item_name ?? channel.onvif_item_name ?? ""} list="onvif-items" @input=${event => this._draft = { ...this._draft, [channel.channel_id]: { ...draft, onvif_item_name:event.target.value } }}>
          <datalist id="onvif-items">${(camera.onvif_status?.observed_topics || []).filter(row => row.topic === (draft.onvif_topic ?? channel.onvif_topic)).flatMap(row => row.items).map(item => html`<option value=${item}></option>`)}</datalist>
        </label>` : html`<label class="field">${this._label("detectionSource")}
          <input .value=${draft.source_ref ?? channel.source_ref} @input=${event => this._draft = { ...this._draft, [channel.channel_id]: { ...draft, source_ref:event.target.value } }}>
        </label>`}
        ${(draft.source_ref || channel.source_ref).startsWith("event.") ? html`<label class="field">${this._label("sourceEventType")}
          <input .value=${draft.source_event_type ?? channel.source_event_type ?? ""} @input=${event => this._draft = { ...this._draft, [channel.channel_id]: { ...draft, source_event_type:event.target.value } }}>
        </label>` : ""}
        <label class="field">${this._label("detectionType")}
          <select @change=${event => this._draft = { ...this._draft, [channel.channel_id]: { ...draft, detection_type:event.target.value } }}>
            ${TYPES.map(type => html`<option value=${type} ?selected=${(draft.detection_type || channel.detection_type) === type}>${this._label(`type.${type}`)}</option>`)}
          </select>
        </label>
      </div><div class="actions"><rubise-button outlined ?disabled=${this._busy} @click=${() => this._setChannel(camera, channel)}><ha-icon icon="mdi:content-save-outline" slot="icon"></ha-icon>${this._label("save")}</rubise-button></div></details>
    </div>`;
  }

  _renderDialog() {
    const camera = this._data.runtime?.cameras?.find(row => row.camera_id === this._selected);
    if (!camera) return "";
    const sources = this._catalogSources(camera);
    const catalogSource = sources.find(source => `${source.source_ref}|${source.source_event_type || ""}` === this._draft.catalogSource);
    const sameDeviceCount = sources.filter(source => source.device_id && source.device_id === camera.ha_device_id).length;
    return html`<rubise-dialog open icon="mdi:cctv" heading=${camera.name} @closed=${() => { if (this._selected === camera.camera_id) this._close(); }}>
      <div class="dialog">
        ${this._error ? html`<ha-alert alert-type="error" role="alert">${this._error}</ha-alert>` : ""}
        ${this._notice ? html`<ha-alert alert-type="success" role="status">${this._notice}</ha-alert>` : ""}
        ${this._busy ? html`<p role="status">${this._label("working")}</p>` : ""}
        <div class="meta">${camera.source_integration || camera.source_kind} · ${camera.camera_entity_id || this._label("noMedia")}</div>
        ${camera.onvif_status?.clock_problem ? html`<p class="warning-note" role="status">${this._label("onvif.clockProblem")}</p>` : ""}
        <div class="tabs" role="tablist" aria-label=${camera.name}>
          ${["overview", "detections", "access", "diagnostics"].map(tab => html`<button type="button" role="tab" data-tab=${tab} tabindex=${this._dialogTab === tab ? "0" : "-1"} aria-selected=${this._dialogTab === tab} ?selected=${this._dialogTab === tab}
            @keydown=${event => this._tabKey(event, ["overview", "detections", "access", "diagnostics"], value => this._dialogTab = value)}
            @click=${() => this._dialogTab = tab}>${this._label(tab)}</button>`)}
        </div>
        ${this._dialogTab === "access" ? html`
        <section><h3>${this._label("mobileAccess")}</h3>
          <label class="field">${this._label("mobileAccessMode")}
            <select .value=${this._draft.mobileAccess?.mode || "all"} @change=${event => this._draft = { ...this._draft, mobileAccess: { ...this._draft.mobileAccess, mode:event.target.value } }}>
              ${["all", "restricted", "admin_only"].map(mode => html`<option value=${mode} ?selected=${String(mode) === String(this._draft.mobileAccess?.mode || "all")}>${this._label(`mobileAccessModes.${mode}`)}</option>`)}
            </select>
          </label>
          ${this._draft.mobileAccess?.mode === "restricted" ? html`<h3>${this._label("mobileAccessAllow")}</h3>
            <div class="channel-options">${(this.config?.users || []).map(user => html`<label><input type="checkbox" .checked=${this._draft.mobileAccess.allow.includes(`user:${user.id}`)} @change=${event => this._toggleMobileUser("allow", user.id, event.target.checked)}>${user.name}</label>`)}</div>` : ""}
          <h3>${this._label("mobileAccessDeny")}</h3>
          <div class="channel-options">${(this.config?.users || []).map(user => html`<label><input type="checkbox" .checked=${this._draft.mobileAccess.deny.includes(`user:${user.id}`)} @change=${event => this._toggleMobileUser("deny", user.id, event.target.checked)}>${user.name}</label>`)}</div>
          <div class="actions"><rubise-button outlined ?disabled=${this._busy} @click=${() => this._mutate({ action:"set_mobile_access", camera_id:camera.camera_id, mobile_access:this._draft.mobileAccess })}>${this._label("save")}</rubise-button></div>
          ${camera.ha_device_id ? html`<h3>${this._label("mobileControls")}</h3>
            <div class="dialog-grid">${["left", "right", "up", "down", "zoom_in", "zoom_out"].map(direction => html`<label class="field">${this._label(`onvif.${direction}`)}
              <select .value=${this._draft.mobileControls?.[direction] || ""} @change=${event => {
                const controls = { ...this._draft.mobileControls };
                if (event.target.value) controls[direction] = event.target.value;
                else delete controls[direction];
                this._draft = { ...this._draft, mobileControls:controls };
              }}><option value="">${this._label("off")}</option>
                ${(this._data.control_candidates?.[camera.camera_id] || []).filter(row => row.directions?.includes(direction)).map(row => html`<option value=${row.entity_id} ?selected=${String(row.entity_id) === String(this._draft.mobileControls?.[direction] || "")}>${row.name}</option>`)}
              </select></label>`)}</div>
            <div class="actions"><rubise-button outlined ?disabled=${this._busy} @click=${() => this._mutate({ action:"set_mobile_controls", camera_id:camera.camera_id, mobile_controls:this._draft.mobileControls })}>${this._label("save")}</rubise-button></div>
          ` : ""}
        </section>` : ""}
        ${this._dialogTab === "overview" ? html`
        <section><h3>${this._label("openCamera")}</h3>
        <div class="actions">
          ${camera.camera_entity_id
            ? html`<rubise-button outlined @click=${() => this._openMedia(camera.camera_entity_id)}>${this._label("openCamera")}</rubise-button>`
            : html`<div class="meta">${this._label("noMedia")}</div>`}
          <rubise-button outlined ?disabled=${camera.source_kind === "onvif" ? !camera.onvif_profiles?.length : !camera.camera_entity_id || !camera.media_available} @click=${() => camera.source_kind === "onvif" ? this._takeOnvifSnapshot(camera) : this._takeSnapshot(camera.camera_entity_id)}>${this._label("takeSnapshot")}</rubise-button>
          <rubise-button outlined @click=${() => this._testAction(this._test ? "stop" : "start", camera.camera_id)}>${this._test ? this._label("stopTest") : this._label("test")}</rubise-button>
          ${camera.source_kind === "home_assistant" ? html`<rubise-button outlined ?disabled=${this._busy} @click=${() => this._mutate({action:"reconcile",camera_id:camera.camera_id})}>${this._label("reconcile")}</rubise-button>` : ""}
          ${camera.source_kind === "onvif" ? html`<rubise-button outlined @click=${() => this._openOnvifRelink(camera)}>${this._label("onvif.relink")}</rubise-button>` : ""}
        </div>
        ${this._snapshotUrl ? html`<img class="snapshot" src=${this._snapshotUrl} alt=${this._label("snapshotAlt")} @load=${() => this._snapshotLoading = false} @error=${() => { this._snapshotLoading = false; this._snapshotUrl = null; this._error = this._label("snapshotFailed"); }}>` : ""}
        ${this._snapshotLoading ? html`<p role="status">${this._label("snapshotLoading")}</p>` : ""}
        ${this._snapshotUrl ? html`<p>${this._label("snapshotPrivacy")}</p>` : ""}
        ${camera.source_kind === "onvif" && camera.onvif_ptz_supported && camera.onvif_profiles?.some(row => row.ptz_continuous) ? html`<div class="ptz" role="group" aria-label=${this._label("onvif.ptzControls")}>
          ${[["left","mdi:arrow-left"],["up","mdi:arrow-up"],["down","mdi:arrow-down"],["right","mdi:arrow-right"],["zoom_in","mdi:magnify-plus-outline"],["zoom_out","mdi:magnify-minus-outline"]].map(([direction, icon]) => html`<button type="button" ?disabled=${this._busy} title=${this._label(`onvif.${direction}`)} aria-label=${this._label(`onvif.${direction}`)} @click=${() => this._ptzAction(camera, direction)}><ha-icon icon=${icon}></ha-icon></button>`)}
        </div>` : ""}
        ${this._test?.camera_id === camera.camera_id ? html`<p role="status">${this._label("testObserved")}: ${this._test.observed?.length || 0}</p>` : ""}
        </section>
        ` : ""}
        ${this._dialogTab === "diagnostics" ? html`
        ${camera.source_kind === "home_assistant" && camera.source_integration === "onvif" ? html`<p class="meta" role="note">${this._label("onvif.haTransportGuidance")}</p>` : ""}
        ${camera.source_kind === "onvif" ? html`<p role="status">${camera.onvif_status?.connected ? this._label("available") : this._label("unavailable")}${camera.onvif_status?.last_error ? ` · ${camera.onvif_status.last_error}` : ""}</p>` : ""}
        ${camera.onvif_status?.unknown_topics?.length ? html`<section><h3>${this._label("unknownTopics")}</h3>
          ${camera.onvif_status.unknown_topics.map(topic => html`<div class="row"><div class="meta">${topic.topic} · ${topic.items?.join(", ")} · ${topic.count}</div>
            <rubise-button outlined ?disabled=${this._busy} @click=${() => this._mutate({
              action:"set_channel", camera_id:camera.camera_id, onvif_topic:topic.topic,
              detection_type:"custom", destination:"diagnostics",
            })}>${this._label("mapTopic")}</rubise-button></div>`)}
        </section>` : ""}` : ""}
        ${this._dialogTab === "detections" ? html`
        <section><h3>${this._label("detections")}</h3>
          ${Object.values(camera.channels || {}).map(channel => this._channelEditor(camera, channel))}
          ${!Object.keys(camera.channels || {}).length ? html`<p>${this._label(camera.source_integration === "generic" ? "genericMediaOnly" : "noDetections")}</p>` : ""}
          <details ?open=${!Object.keys(camera.channels || {}).length}><summary>${this._label("addOrRepairSource")}</summary>
          ${camera.source_kind === "home_assistant" ? html`<div class="actions"><rubise-button outlined ?disabled=${this._busy}
            @click=${() => this._mutate({action:"reconcile", camera_id:camera.camera_id})}>${this._label("reconcile")}</rubise-button>
            <span class="meta">${sameDeviceCount} ${this._label("sameDeviceSources")}</span></div>` : ""}
          ${sources.length ? html`<div class="dialog-grid"><label class="field">${this._label("availableDetectionSources")}
            <select .value=${this._draft.catalogSource || ""} @change=${event => {
              const selected = sources.find(source => `${source.source_ref}|${source.source_event_type || ""}` === event.target.value);
              this._draft = { ...this._draft, catalogSource:event.target.value, catalogType:selected?.detection_type || "" };
            }}>
              <option value="">${this._label("chooseDetectionSource")}</option>
              ${sources.map(source => html`<option value=${`${source.source_ref}|${source.source_event_type || ""}`} ?selected=${String(`${source.source_ref}|${source.source_event_type || ""}`) === String(this._draft.catalogSource || "")} ?disabled=${!source.present}>
                ${source.device_id && source.device_id === camera.ha_device_id ? `${this._label("sameDevice")} · ` : ""}${source.name} · ${source.source_ref}${source.source_event_type ? ` / ${source.source_event_type}` : ""} · ${this._label(`type.${source.detection_type}`)}
              </option>`)}
            </select></label>${catalogSource ? html`<label class="field">${this._label("detectionType")}
              <select .value=${this._draft.catalogType || catalogSource.detection_type} @change=${event => this._draft = { ...this._draft, catalogType:event.target.value }}>
                ${TYPES.map(type => html`<option value=${type} ?selected=${(this._draft.catalogType || catalogSource.detection_type) === type}>${this._label(`type.${type}`)}</option>`)}
              </select></label>` : ""}</div>
            <rubise-button outlined ?disabled=${this._busy || !catalogSource?.present}
              @click=${() => this._addCatalogSource(camera, catalogSource, this._draft.catalogType)}>${this._label("addCatalogDetection")}</rubise-button>` : html`<p>${this._label("noPublishedSources")}</p>`}
          <p class="meta">${this._label("catalogSafety")}</p>
          <div class="dialog-grid"><label class="field">${this._label(camera.source_kind === "onvif" ? "onvifTopic" : "detectionSource")}
            <input .value=${this._draft.newSource || ""} @input=${event => this._draft = { ...this._draft, newSource:event.target.value }}>
          </label><label class="field">${this._label("detectionType")}
            <select @change=${event => this._draft = { ...this._draft, newType:event.target.value }}>
              ${TYPES.map(type => html`<option value=${type}>${this._label(`type.${type}`)}</option>`)}
            </select>
          </label>${(this._draft.newSource || "").startsWith("event.") ? html`<label class="field">${this._label("sourceEventType")}
            <input .value=${this._draft.newEventType || ""} @input=${event => this._draft = { ...this._draft, newEventType:event.target.value }}>
          </label>` : ""}</div>
          <rubise-button outlined ?disabled=${this._busy || !this._draft.newSource} @click=${() => this._mutate({
            action:"set_channel", camera_id:camera.camera_id,
            source_ref:camera.source_kind === "onvif" ? "" : this._draft.newSource,
            onvif_topic:camera.source_kind === "onvif" ? this._draft.newSource : undefined,
            source_event_type:this._draft.newEventType, detection_type:this._draft.newType || "motion", destination:"diagnostics",
          })}>${this._label("addManualDetection")}</rubise-button>
          </details>
        </section>
        ` : ""}
      </div>
      <rubise-button slot="primaryAction" @click=${this._close}>${this._label("close")}</rubise-button>
    </rubise-dialog>`;
  }

  _renderManual() {
    if (!this._manual) return "";
    return html`<rubise-dialog open icon="mdi:cctv" heading=${this._label("addManual")} @closed=${this._close}>
      <div class="dialog">${this._error ? html`<ha-alert alert-type="error" role="alert">${this._error}</ha-alert>` : ""}
      ${this._notice ? html`<ha-alert alert-type="success" role="status">${this._notice}</ha-alert>` : ""}
      ${this._busy ? html`<p role="status">${this._label("working")}</p>` : ""}<div class="dialog-grid">
        <label class="field">${this._label("name")}<input .value=${this._draft.name || ""} @input=${event => this._draft = { ...this._draft, name:event.target.value }}></label>
        <label class="field">${this._label("identity")}<input .value=${this._draft.identity || ""} @input=${event => this._draft = { ...this._draft, identity:event.target.value }}></label>
        <label class="field">${this._label("cameraEntity")}<input .value=${this._draft.camera_entity_id || ""} @input=${event => this._draft = { ...this._draft, camera_entity_id:event.target.value }}></label>
        <label class="field">${this._label("detectionSource")}<input .value=${this._draft.source_ref || ""} @input=${event => this._draft = { ...this._draft, source_ref:event.target.value }}></label>
        ${(this._draft.source_ref || "").startsWith("event.") ? html`<label class="field">${this._label("sourceEventType")}<input .value=${this._draft.source_event_type || ""} @input=${event => this._draft = { ...this._draft, source_event_type:event.target.value }}></label>` : ""}
      </div><p>${this._label("manualMediaNote")}</p>
      </div>
      <rubise-button slot="secondaryAction" @click=${this._close}>${this._label("close")}</rubise-button>
      <rubise-button slot="primaryAction" raised ?disabled=${this._busy} @click=${this._saveManual}>${this._label("save")}</rubise-button>
    </rubise-dialog>`;
  }

  _renderOnvif() {
    if (!this._onvifOpen) return "";
    const field = (name, type="text") => html`<label class="field">${this._label(`onvif.${name}`)}
      <input type=${type} .value=${this._onvifDraft[name] || ""} @input=${event => {
        this._onvifDraft = { ...this._onvifDraft, [name]: event.target.value };
        this._onvifDetails = null;
      }}>
    </label>`;
    return html`<rubise-dialog open icon="mdi:cctv" heading=${this._label(this._onvifDraft.camera_id ? "onvif.relink" : "onvif.title")} @closed=${this._close}>
      <div class="dialog">${this._error ? html`<ha-alert alert-type="error" role="alert">${this._error}</ha-alert>` : ""}
      ${this._busy ? html`<p role="status">${this._label("working")}</p>` : ""}
      <rubise-button outlined ?disabled=${this._busy} @click=${() => this._onvifAction("discover")}>${this._label("onvif.discover")}</rubise-button>
      ${this._onvifCandidates.map(candidate => html`<div class="row"><div><strong>${candidate.name}</strong><div class="meta">${candidate.host}:${candidate.port}</div></div>
        <rubise-button outlined @click=${() => { this._onvifDraft = { ...this._onvifDraft, host:candidate.host, port:String(candidate.port), name:candidate.name }; this._onvifDetails=null; }}>${this._label("onvif.select")}</rubise-button></div>`)}
      <div class="dialog-grid">
        ${field("host")}${field("port", "number")}${field("username")}${field("password", "password")}${field("name")}
      </div>
      ${this._onvifDetails ? html`<section><h3>${this._label("onvif.probeReady")}</h3>
        <p>${this._onvifDetails.manufacturer} ${this._onvifDetails.model}</p>
        <p>${this._onvifDetails.profiles?.length || 0} ${this._label("onvif.profiles")} · ${this._onvifDetails.topics?.length || 0} ${this._label("onvif.topics")} · ${this._onvifDetails.ptz_supported ? this._label("onvif.ptzAvailable") : this._label("onvif.ptzUnavailable")}</p>
        <p>${this._label("onvif.safeDefaults")}</p>
      </section>` : ""}
      </div>
      <rubise-button slot="secondaryAction" @click=${this._close}>${this._label("close")}</rubise-button>
      <rubise-button slot="secondaryAction" outlined ?disabled=${this._busy} @click=${() => this._onvifAction("probe")}>${this._label("onvif.test")}</rubise-button>
      <rubise-button slot="primaryAction" raised ?disabled=${this._busy || !this._onvifDetails} @click=${() => this._onvifAction(this._onvifDraft.camera_id ? "reauth" : "enroll")}>${this._label(this._onvifDraft.camera_id ? "onvif.relink" : "onvif.add")}</rubise-button>
    </rubise-dialog>`;
  }

  render() {
    const cameras = this._data.runtime?.cameras || [];
    const filtered = this._filteredCameras(cameras);
    const query = this._query.trim().toLocaleLowerCase();
    const candidates = (this._data.candidates || []).filter(row =>
      !cameras.some(camera => camera.camera_id === row.camera_id) &&
      (!query || [row.name, row.camera_entity_id, row.source_integration]
        .some(value => String(value || "").toLocaleLowerCase().includes(query))));
    const managed = cameras.filter(camera => camera.lifecycle === "managed");
    const attention = managed.filter(camera => this._needsAttention(camera));
    const available = managed.filter(camera => this._cameraState(camera).tone === "ok");
    return html`<div class="heading"><h2>${this._label("title")}</h2>
      <div class="heading-actions"><rubise-context-help-button label=${(this.t || (key => key))("help.cameras.title")} @click=${() => this._helpOpen = true}></rubise-context-help-button></div></div>
      ${this._error && !this._selected && !this._manual && !this._onvifOpen ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
      ${this._notice && !this._selected && !this._manual && !this._onvifOpen ? html`<ha-alert alert-type="success" role="status">${this._notice}</ha-alert>` : ""}
      <div class="summary">
        <span><strong>${managed.length}</strong>${this._label("managed")}</span>
        <span><strong>${available.length}</strong>${this._label("available")}</span>
        <span><strong>${managed.reduce((n, camera) => n + Object.keys(camera.channels || {}).length, 0)}</strong>${this._label("detections")}</span>
        <span><strong>${attention.length}</strong>${this._label("attention")}</span>
      </div>
      ${this._renderToolbar()}
      <div>
      ${["home_assistant", "onvif", "manual", "unavailable"].map(group => {
        const rows = filtered.filter(camera => group === "unavailable" ? camera.source_missing :
          !camera.source_missing && (group === "manual" ? !["home_assistant", "onvif"].includes(camera.source_kind) : camera.source_kind === group));
        return rows.length ? html`<section><div class="section-heading"><h3>${this._label(`group.${group}`)}</h3><span class="meta">${rows.length}</span></div>
        ${rows.map(camera => {
          const state = this._cameraState(camera);
          return html`<div class="row"><div><div class="row-title"><strong>${camera.name}</strong><span class="state" data-tone=${state.tone}>${state.label}</span></div>
          <div class="meta">${camera.source_integration || camera.source_kind} · ${camera.camera_entity_id || this._label("noMedia")}${camera.source_integration === "generic" && !Object.keys(camera.channels || {}).length ? ` · ${this._label("genericMediaOnly")}` : ""}</div>
          <div class="meta">${Object.keys(camera.channels || {}).length} ${this._label("detections")} · ${Object.values(camera.channels || {}).filter(channel => channel.alarm_enabled ?? channel.destination === "alarm_sensor").length} ${this._label("useForAlarm")} · ${Object.values(camera.channels || {}).filter(channel => channel.alert_enabled ?? ["alarm_sensor", "alert_only"].includes(channel.destination)).length} ${this._label("useForAlerts")}</div></div>
          <div class="actions"><rubise-button outlined @click=${() => this._open(camera)}>${this._label("configure")}</rubise-button>
            <button class="icon-button" type="button" title=${this._label("openCamera")} aria-label=${this._label("openCamera")} ?disabled=${!camera.camera_entity_id} @click=${() => this._openMedia(camera.camera_entity_id)}><ha-icon icon="mdi:open-in-new"></ha-icon></button>
            <details class="action-menu"><summary aria-label=${this._label("actionsMore")} title=${this._label("actionsMore")}><ha-icon icon="mdi:dots-vertical"></ha-icon></summary><div class="menu-popover">
              <button type="button" ?disabled=${this._busy} @click=${() => this._mutate({action:"lifecycle",camera_id:camera.camera_id,lifecycle:camera.lifecycle === "managed" ? "disabled" : "managed"})}>${this._label(camera.lifecycle === "managed" ? "disable" : "enable")}</button>
              <button type="button" ?disabled=${this._busy} @click=${() => this._mutate({action:"lifecycle",camera_id:camera.camera_id,lifecycle:camera.lifecycle === "excluded" ? "managed" : "excluded"})}>${this._label(camera.lifecycle === "excluded" ? "restore" : "exclude")}</button>
              ${camera.lifecycle === "excluded" && !Object.values(camera.channels || {}).some(channel => channel.sensor_id) ? html`<button type="button" ?disabled=${this._busy} @click=${async () => { if (await rubiseConfirm(this, this._label("forgetConfirm"), { danger: true })) void this._mutate({action:"forget",camera_id:camera.camera_id}); }}>${this._label("forget")}</button>` : ""}
            </div></details></div></div>`;
        })}
        </section>` : "";
      })}
      ${!filtered.length && (this._scope !== "all" || !candidates.length) ? html`<div class="empty"><ha-icon icon="mdi:camera-off-outline" aria-hidden="true"></ha-icon>${this._query || this._scope !== "all" ? `${this._label("title")} · 0` : this._label("empty")}</div>` : ""}
      ${candidates.length && this._scope === "all" ? html`<section><div class="section-heading"><h3>${this._label("candidates")}</h3><span class="meta">${candidates.length}</span></div>
        ${candidates.map(candidate => html`<div class="row"><div><strong>${candidate.name}</strong><div class="meta">${candidate.source_integration} · ${candidate.camera_entity_id} · ${candidate.detections.length} ${this._label("detections")}${candidate.source_integration === "generic" && !candidate.detections.length ? ` · ${this._label("genericMediaOnly")}` : ""}</div></div>
          <rubise-button outlined ?disabled=${this._busy} @click=${() => this._mutate({action:"add",camera_id:candidate.camera_id})}><ha-icon icon="mdi:plus" slot="icon"></ha-icon>${this._label("add")}</rubise-button></div>`)}
      </section>` : ""}
      </div>
      ${this._renderDialog()}${this._renderManual()}${this._renderOnvif()}
      ${this._helpOpen ? html`<rubise-context-help-dialog section="cameras" .config=${this.config} .t=${this.t} @context-help-close=${() => this._helpOpen = false}></rubise-context-help-dialog>` : ""}`;
  }
}

customElements.define("ha-alarm-cameras", HomeAlarmCameras);
