import { formatApiError, getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();

const ELEMENT_NAME = "home-alarm-location-map-dialog";

function isFiniteNumber(value) {
  const number = Number(value);
  return Number.isFinite(number);
}

function validLatitude(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= -90 && number <= 90;
}

function validLongitude(value) {
  const number = Number(value);
  return Number.isFinite(number) && number >= -180 && number <= 180;
}

function domainOf(entityId) {
  return (entityId || "").split(".")[0] || "";
}

function unique(values) {
  return [...new Set((values || []).filter(Boolean))];
}

function ageSeconds(timestamp) {
  const parsed = Date.parse(timestamp || "");
  if (!Number.isFinite(parsed)) return null;
  return Math.max(0, Math.round((Date.now() - parsed) / 1000));
}

function formatAge(t, seconds) {
  if (seconds == null) return t("recipes.locationAware.liveMap.unknownAge");
  if (seconds < 60) return t("recipes.locationAware.liveMap.updatedSeconds", { seconds });
  const minutes = Math.round(seconds / 60);
  if (minutes < 120) return t("recipes.locationAware.liveMap.updatedMinutes", { minutes });
  const hours = Math.round(minutes / 60);
  if (hours < 48) return t("recipes.locationAware.liveMap.updatedHours", { hours });
  const days = Math.round(hours / 24);
  return t("recipes.locationAware.liveMap.updatedDays", { days });
}

function stateKey(state) {
  const value = String(state || "unknown").toLowerCase();
  if (["home", "not_home", "away", "unknown", "unavailable"].includes(value)) return value;
  return "namedZone";
}

class HomeAlarmLocationMapDialog extends LitElement {
  static properties = {
    hass: { attribute: false },
    profiles: { attribute: false },
    location: { attribute: false },
    historicalSnapshot: { attribute: false },
    selectedProfileId: { attribute: false },
    t: { attribute: false },
    openZoneSettings: { attribute: false },
    runReadinessTest: { attribute: false },
    simulateDeparture: { attribute: false },
    requestLocationRefresh: { attribute: false },
    runReliabilityTest: { attribute: false },
    _viewMode: { state: true },
    _readinessResults: { state: true },
    _simulationResults: { state: true },
    _refreshResults: { state: true },
    _reliabilityResults: { state: true },
    _pendingAction: { state: true },
    _copyState: { state: true },
    _tick: { state: true },
    _nativeMapStatus: { state: true },
    _nativeMapError: { state: true },
  };

  static styles = rubiseStyles(css`
    :host {
      position: fixed;
      inset: 0;
      z-index: 2147483600;
      color: var(--rubise-text);
      font: var(--rubise-font-body);
    }
    *, *::before, *::after { box-sizing: border-box; }
    .overlay {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: color-mix(in srgb, #000 58%, transparent);
      backdrop-filter: blur(2px);
    }
    .dialog {
      width: min(1100px, calc(100vw - 32px));
      max-width: 100%;
      max-height: min(900px, calc(100vh - 32px));
      min-width: 0;
      display: flex;
      flex-direction: column;
      border-radius: var(--rubise-radius-lg);
      border: 1px solid var(--rubise-border-soft);
      background: var(--rubise-surface);
      box-shadow: var(--rubise-shadow-md), 0 24px 64px color-mix(in srgb, #000 30%, transparent);
      overflow: hidden;
    }

    /* ── Header ─────────────────────────────────────────────── */
    .header {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      gap: var(--rubise-space-4);
      align-items: center;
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
    h2 { margin: 0 0 2px; font: var(--rubise-font-page-title); color: var(--rubise-text); }
    .subtitle, .muted { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .header-actions, .actions, .segmented {
      display: flex;
      gap: var(--rubise-space-2);
      align-items: center;
      flex-wrap: wrap;
    }

    /* ── Controls ───────────────────────────────────────────── */
    button, select { font: inherit; }
    .button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 36px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      padding: 0 14px;
      color: var(--rubise-text);
      background: var(--rubise-surface);
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
      transition: border-color var(--rubise-transition), background var(--rubise-transition), color var(--rubise-transition);
    }
    .button:hover { border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border)); background: var(--rubise-surface-hover); }
    .button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .button:disabled { opacity: .5; cursor: default; }
    .button.primary { border-color: var(--rubise-accent); background: var(--rubise-accent); color: var(--rubise-on-accent); }
    .button.primary:hover { background: color-mix(in srgb, var(--rubise-accent) 88%, #000); }
    .icon-button {
      min-width: 38px;
      min-height: 38px;
      padding: 0;
      border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text-2);
    }
    .icon-button ha-icon { --mdc-icon-size: 20px; }
    .body {
      min-width: 0;
      overflow-y: auto;
      overflow-x: hidden;
      padding: var(--rubise-space-5) var(--rubise-space-6) var(--rubise-space-6);
    }
    .body *, .header * {
      min-width: 0;
      max-width: 100%;
    }
    .body p, .body li, .body code, .subtitle, .muted {
      overflow-wrap: anywhere;
      word-break: break-word;
    }
    .safety-note, .warning-note {
      display: flex;
      gap: var(--rubise-space-3);
      align-items: flex-start;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-radius: var(--rubise-radius-sm);
      margin-bottom: var(--rubise-space-4);
      font: var(--rubise-font-meta);
      color: var(--rubise-text);
    }
    .safety-note ha-icon, .warning-note ha-icon { --mdc-icon-size: 18px; flex: 0 0 auto; margin-top: 1px; }
    .safety-note {
      background: var(--rubise-info-tint);
      border: 1px solid color-mix(in srgb, var(--rubise-info) 30%, var(--rubise-border));
    }
    .safety-note ha-icon { color: var(--rubise-info-text); }
    .warning-note {
      background: var(--rubise-warning-tint);
      border: 1px solid color-mix(in srgb, var(--rubise-warning) 35%, var(--rubise-border));
    }
    .warning-note ha-icon { color: var(--rubise-warning-text); }
    .toolbar {
      display: grid;
      grid-template-columns: minmax(180px, 280px) minmax(0, 1fr);
      gap: var(--rubise-space-3);
      align-items: end;
      margin-bottom: var(--rubise-space-4);
    }
    label {
      display: grid;
      gap: 6px;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    select {
      width: 100%;
      min-height: 40px;
      padding: 8px 36px 8px 12px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      background-color: var(--rubise-surface-2);
      background-image: linear-gradient(45deg, transparent 50%, var(--rubise-text-2) 50%),
        linear-gradient(135deg, var(--rubise-text-2) 50%, transparent 50%);
      background-position: calc(100% - 18px) 50%, calc(100% - 13px) 50%;
      background-size: 5px 5px, 5px 5px;
      background-repeat: no-repeat;
      color: var(--rubise-text);
      font-size: 14px;
      appearance: none;
      -webkit-appearance: none;
      cursor: pointer;
    }
    select:focus { outline: none; border-color: var(--rubise-accent); box-shadow: 0 0 0 1px var(--rubise-accent); }
    .segmented {
      justify-content: flex-end;
      gap: 4px;
      padding: 4px;
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      border: 1px solid var(--rubise-border-soft);
      width: fit-content;
      max-width: 100%;
      justify-self: end;
    }
    .segmented .button { border: 0; background: transparent; color: var(--rubise-text-2); min-height: 32px; }
    .segmented .button:hover { color: var(--rubise-text); background: var(--rubise-surface-hover); }
    .segmented .button.active { color: var(--rubise-accent-text); background: var(--rubise-surface); box-shadow: var(--rubise-shadow-sm); }

    /* ── Cards ──────────────────────────────────────────────── */
    .grid {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(320px, 0.9fr);
      gap: var(--rubise-space-4);
      align-items: start;
    }
    .card {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      overflow: hidden;
    }
    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-bottom: 1px solid var(--rubise-border-soft);
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .card-body { padding: var(--rubise-space-4); }
    .map-shell {
      position: relative;
      min-height: 360px;
      border-radius: var(--rubise-radius-sm);
      overflow: hidden;
      background:
        radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--rubise-success) 14%, transparent), transparent 38%),
        linear-gradient(145deg, color-mix(in srgb, var(--rubise-accent) 14%, transparent), var(--rubise-surface));
      border: 1px solid color-mix(in srgb, var(--rubise-accent) 28%, var(--rubise-border));
    }
    svg { display: block; width: 100%; height: 360px; }
    .map-caption {
      position: absolute;
      left: 12px;
      right: 12px;
      bottom: 12px;
      padding: 8px 10px;
      border-radius: var(--rubise-radius-sm);
      background: color-mix(in srgb, var(--rubise-surface) 88%, transparent);
      border: 1px solid var(--rubise-border-soft);
      color: var(--rubise-text);
      font: var(--rubise-font-meta);
      backdrop-filter: blur(4px);
    }
    .native-map-shell {
      position: relative;
      min-height: 360px;
      border-radius: var(--rubise-radius-sm);
      overflow: hidden;
      border: 1px solid color-mix(in srgb, var(--rubise-accent) 28%, var(--rubise-border));
      background: var(--rubise-surface-2);
    }
    .native-map-shell.hidden { display: none; }
    #native-map-host, #native-map-host > * { display: block; min-height: 360px; width: 100%; }
    .map-loading {
      position: absolute;
      inset: 12px auto auto 12px;
      max-width: calc(100% - 24px);
      padding: 8px 10px;
      border-radius: var(--rubise-radius-sm);
      background: color-mix(in srgb, var(--rubise-surface) 88%, transparent);
      border: 1px solid var(--rubise-border-soft);
      color: var(--rubise-text);
      font: var(--rubise-font-meta);
      pointer-events: none;
    }
    .map-fallback-actions {
      position: absolute;
      right: 12px;
      top: 12px;
      display: flex;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .list { display: grid; gap: var(--rubise-space-2); }
    .row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
    }
    .row-title { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); overflow-wrap: anywhere; }
    .pill {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 22px;
      padding: 2px 9px;
      border-radius: var(--rubise-radius-pill);
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      white-space: nowrap;
      background: var(--rubise-accent-tint);
      color: var(--rubise-accent-text);
    }
    .pill.ok { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .pill.warn { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .pill.err { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .pill.info { background: var(--rubise-info-tint); color: var(--rubise-info-text); }
    .test-area {
      margin-top: var(--rubise-space-4);
      padding-top: var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border);
      display: grid;
      gap: var(--rubise-space-3);
    }
    .result {
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-radius: var(--rubise-radius-sm);
      border: 1px solid var(--rubise-border-soft);
      background: var(--rubise-surface-inset);
    }
    .stage-list { display: grid; gap: var(--rubise-space-2); margin-top: var(--rubise-space-3); }
    .stage-row {
      display: grid;
      grid-template-columns: 24px minmax(0, 1fr);
      gap: var(--rubise-space-3);
      align-items: start;
      font: var(--rubise-font-meta);
      color: var(--rubise-text);
    }
    .stage-marker {
      width: 22px;
      height: 22px;
      display: inline-grid;
      place-items: center;
      border-radius: 50%;
      font-size: 12px;
      font-weight: 700;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
    }
    .stage-marker.ok { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .stage-marker.warn { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .stage-marker.err { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }

    @media (max-width: 760px) {
      .overlay { padding: 0; align-items: stretch; }
      .dialog { width: 100vw; max-height: 100vh; border-radius: 0; border: 0; }
      .header { grid-template-columns: auto minmax(0, 1fr); padding: var(--rubise-space-4); }
      .header-actions { grid-column: 1 / -1; justify-content: flex-start; }
      .header-icon { width: 38px; height: 38px; }
      .body { padding: var(--rubise-space-4); }
      .toolbar, .grid { grid-template-columns: 1fr; }
      .segmented { justify-content: flex-start; justify-self: start; }
      svg { height: 280px; }
      .map-shell { min-height: 280px; }
      .native-map-shell, #native-map-host, #native-map-host > * { min-height: 280px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .overlay, .map-caption { backdrop-filter: none; }
      .button { transition: none; }
    }

  `);

  constructor() {
    super();
    this.hass = null;
    this.profiles = [];
    this.location = {};
    this.selectedProfileId = "";
    this.t = (key) => key;
    this.requestLocationRefresh = null;
    this.runReliabilityTest = null;
    this._viewMode = "tracked";
    this._readinessResults = [];
    this._simulationResults = [];
    this._refreshResults = [];
    this._reliabilityResults = [];
    this._pendingAction = "";
    this._copyState = "";
    this._tick = 0;
    this._nativeMapStatus = "pending";
    this._nativeMapError = "";
    this._timer = null;
    this._nativeMapTimer = null;
    this._nativeMapCard = null;
    this._nativeMapKey = "";
    this._nativeMapRequest = 0;
    this._onKeyDown = (event) => {
      if (event.key === "Escape") this.close();
    };
  }

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener("keydown", this._onKeyDown);
    this._timer = window.setInterval(() => {
      this._tick += 1;
    }, 30000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener("keydown", this._onKeyDown);
    if (this._timer) window.clearInterval(this._timer);
    this._timer = null;
    if (this._nativeMapTimer) window.clearTimeout(this._nativeMapTimer);
    this._nativeMapTimer = null;
    this._nativeMapCard = null;
    this._nativeMapKey = "";
  }

  open() {
    this.requestUpdate();
  }

  updated(changedProps) {
    if (
      changedProps.has("hass")
      || changedProps.has("profiles")
      || changedProps.has("location")
      || changedProps.has("selectedProfileId")
      || changedProps.has("_viewMode")
    ) {
      this._scheduleNativeMapUpdate();
    }
  }

  close() {
    this.hass = null;
    this.profiles = [];
    this.location = {};
    this._readinessResults = [];
    this._simulationResults = [];
    this._refreshResults = [];
    this._reliabilityResults = [];
    this._nativeMapCard = null;
    this._nativeMapKey = "";
    this.dispatchEvent(new CustomEvent("location-map-closed", { bubbles: true, composed: true }));
    this.remove();
  }

  _t(key, vars) {
    return typeof this.t === "function" ? this.t(key, vars) : key;
  }

  _homeZone() {
    const state = this.hass?.states?.["zone.home"];
    const attrs = state?.attributes || {};
    const lat = Number(attrs.latitude);
    const lon = Number(attrs.longitude);
    const radius = Number(attrs.radius);
    return {
      entity_id: "zone.home",
      name: attrs.friendly_name || attrs.name || "Home",
      latitude: validLatitude(lat) ? lat : null,
      longitude: validLongitude(lon) ? lon : null,
      radius: Number.isFinite(radius) && radius > 0 ? radius : null,
      available: Boolean(state && validLatitude(lat) && validLongitude(lon) && Number.isFinite(radius) && radius > 0),
    };
  }

  _activeProfiles() {
    return (Array.isArray(this.profiles) ? this.profiles : []).filter(profile => profile && profile.enabled !== false);
  }

  _selectedProfiles() {
    const active = this._activeProfiles();
    if (!this.selectedProfileId) return active;
    return active.filter(profile => profile.id === this.selectedProfileId);
  }

  _profileName(profile) {
    return profile?.name || profile?.id || this._t("recipes.locationAware.liveMap.unnamedProfile");
  }

  _trackedMap() {
    const map = new Map();
    this._selectedProfiles().forEach(profile => {
      (profile.entities || []).forEach(entityId => {
        const current = map.get(entityId) || [];
        current.push(this._profileName(profile));
        map.set(entityId, current);
      });
    });
    return map;
  }

  _hasCoordinates(state) {
    const attrs = state?.attributes || {};
    return validLatitude(attrs.latitude) && validLongitude(attrs.longitude);
  }

  _visibleEntityIds() {
    const tracked = this._trackedMap();
    const trackedIds = [...tracked.keys()];
    if (this._viewMode !== "all") return trackedIds;
    const states = this.hass?.states || {};
    const coordinateIds = Object.keys(states)
      .filter(entityId => ["person", "device_tracker"].includes(domainOf(entityId)))
      .filter(entityId => this._hasCoordinates(states[entityId]));
    return unique([...trackedIds, ...coordinateIds]);
  }

  _readinessForProfile(profile) {
    const list = this.location?.readiness?.profiles || [];
    return list.find(item => item.profile_id === profile?.id) || profile?.readiness || null;
  }

  _rowForEntity(entityId) {
    const state = this.hass?.states?.[entityId];
    const attrs = state?.attributes || {};
    const lat = Number(attrs.latitude);
    const lon = Number(attrs.longitude);
    const accuracy = Number(attrs.gps_accuracy ?? attrs.accuracy);
    const trackedBy = this._trackedMap().get(entityId) || [];
    const updatedAt = state?.last_updated || state?.last_changed || null;
    const age = ageSeconds(updatedAt);
    const stale = age != null && age > 24 * 60 * 60;
    return {
      entity_id: entityId,
      name: attrs.friendly_name || attrs.name || entityId,
      state: state?.state || "unknown",
      latitude: validLatitude(lat) ? lat : null,
      longitude: validLongitude(lon) ? lon : null,
      accuracy: Number.isFinite(accuracy) ? accuracy : null,
      coordinates_available: validLatitude(lat) && validLongitude(lon),
      last_updated: updatedAt,
      age_seconds: age,
      stale,
      tracked_by: trackedBy,
      tracked: trackedBy.length > 0,
      available: Boolean(state) && !["unknown", "unavailable"].includes(String(state.state || "").toLowerCase()),
    };
  }

  _rows() {
    const rows = this._visibleEntityIds().map(entityId => this._rowForEntity(entityId));
    const snapshot = this._historicalSnapshotRow();
    return snapshot ? [...rows, snapshot] : rows;
  }

  _historicalSnapshotRow() {
    const snapshot = this.historicalSnapshot || {};
    const coordinate = snapshot.coordinate_snapshot || snapshot.coordinate || {};
    const lat = Number(coordinate.latitude);
    const lon = Number(coordinate.longitude);
    if (!validLatitude(lat) || !validLongitude(lon)) return null;
    return {
      entity_id: snapshot.entity_id || "phone_departure_history_snapshot",
      name: snapshot.name || this._t("recipes.locationAware.liveMap.historicalSnapshot"),
      state: snapshot.state || "unknown",
      latitude: lat,
      longitude: lon,
      accuracy: Number.isFinite(Number(coordinate.accuracy_meters)) ? Number(coordinate.accuracy_meters) : null,
      coordinates_available: true,
      last_updated: snapshot.created_at || null,
      age_seconds: null,
      stale: false,
      tracked_by: [],
      tracked: false,
      historical: true,
      available: true,
    };
  }

  _nativeMapEntityIds(rows) {
    const states = this.hass?.states || {};
    return unique([
      states["zone.home"] ? "zone.home" : "",
      ...rows
        .filter(row => !row.historical && (row.coordinates_available || row.tracked))
        .map(row => row.entity_id),
    ]);
  }

  _nativeMapConfig(rows) {
    const entities = this._nativeMapEntityIds(rows);
    return {
      type: "map",
      entities,
      hours_to_show: 0,
      default_zoom: 16,
      auto_fit: true,
      aspect_ratio: "16:9",
    };
  }

  _scheduleNativeMapUpdate() {
    if (this._nativeMapTimer) window.clearTimeout(this._nativeMapTimer);
    this._nativeMapTimer = window.setTimeout(() => {
      this._nativeMapTimer = null;
      this._updateNativeMap();
    }, 0);
  }

  async _withTimeout(promise, ms, reason) {
    let timer;
    try {
      return await Promise.race([
        promise,
        new Promise((_, reject) => {
          timer = window.setTimeout(() => reject(new Error(reason)), ms);
        }),
      ]);
    } finally {
      if (timer) window.clearTimeout(timer);
    }
  }

  async _updateNativeMap() {
    const requestId = ++this._nativeMapRequest;
    const home = this._homeZone();
    const rows = this._rows();
    const host = this.renderRoot?.querySelector("#native-map-host");
    if (!host || !home.available || !this.hass) return;
    const config = this._nativeMapConfig(rows);
    const key = JSON.stringify(config);
    try {
      if (typeof window.loadCardHelpers !== "function") {
        throw new Error("loadCardHelpers_unavailable");
      }
      const helpers = await this._withTimeout(window.loadCardHelpers(), 2500, "native_map_timeout");
      if (requestId !== this._nativeMapRequest) return;
      if (!helpers || typeof helpers.createCardElement !== "function") {
        throw new Error("map_card_helpers_unavailable");
      }
      if (!this._nativeMapCard || this._nativeMapKey !== key || !host.contains(this._nativeMapCard)) {
        const card = helpers.createCardElement(config);
        if (!card) throw new Error("map_card_create_failed");
        host.replaceChildren(card);
        this._nativeMapCard = card;
        this._nativeMapKey = key;
      }
      this._nativeMapCard.hass = this.hass;
      this._nativeMapError = "";
      if (this._nativeMapStatus !== "ready") this._nativeMapStatus = "ready";
    } catch (error) {
      if (requestId !== this._nativeMapRequest) return;
      this._nativeMapCard = null;
      this._nativeMapKey = "";
      if (host) host.replaceChildren();
      this._nativeMapError = formatApiError(error, "Map could not be loaded");
      this._nativeMapStatus = "fallback";
    }
  }

  _retryNativeMap() {
    this._nativeMapStatus = "pending";
    this._nativeMapError = "";
    this._nativeMapCard = null;
    this._nativeMapKey = "";
    this.updateComplete.then(() => this._scheduleNativeMapUpdate());
  }

  _markerPosition(row, home, rows) {
    if (!row.coordinates_available || !home.available) return null;
    const metersPerDegree = 111320;
    const cos = Math.cos((home.latitude * Math.PI) / 180) || 1;
    const dx = (row.longitude - home.longitude) * metersPerDegree * cos;
    const dy = (row.latitude - home.latitude) * metersPerDegree;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const distances = rows
      .filter(item => item.coordinates_available)
      .map(item => {
        const x = (item.longitude - home.longitude) * metersPerDegree * cos;
        const y = (item.latitude - home.latitude) * metersPerDegree;
        return Math.sqrt(x * x + y * y);
      });
    const maxDistance = Math.max(Number(home.radius || 100) * 1.35, ...distances.map(item => item * 1.15), 50);
    return {
      x: Math.max(8, Math.min(92, 50 + (dx / maxDistance) * 38)),
      y: Math.max(8, Math.min(92, 50 - (dy / maxDistance) * 38)),
      inside: distance <= Number(home.radius || 0),
      distance,
      circleRadius: Math.max(16, Math.min(38, (Number(home.radius || 100) / maxDistance) * 38)),
    };
  }

  _stateLabel(state) {
    return this._t(`recipes.locationAware.liveMap.states.${stateKey(state)}`, { state });
  }

  _reasonText(reason) {
    if (!reason) return this._t("recipes.locationAware.test.wouldNotRequest");
    const key = `recipes.locationAware.readinessDescriptions.${reason}`;
    const translated = this._t(key);
    return translated === key ? reason : translated;
  }

  _statusPill(row) {
    if (row.historical) return html`<span class="pill info">${this._t("recipes.locationAware.liveMap.historicalSnapshot")}</span>`;
    if (!row.available) return html`<span class="pill err">${this._stateLabel(row.state)}</span>`;
    if (row.stale) return html`<span class="pill warn">${this._t("recipes.locationAware.liveMap.stale")}</span>`;
    if (row.tracked) return html`<span class="pill ok">${this._t("recipes.locationAware.liveMap.trackedByRubise")}</span>`;
    return html`<span class="pill info">${this._t("recipes.locationAware.liveMap.diagnosticsOnly")}</span>`;
  }

  _profileOptions() {
    const profiles = this._activeProfiles();
    return html`
      <label>
        <span>${this._t("recipes.locationAware.liveMap.profileSelector")}</span>
        <select .value=${this.selectedProfileId || ""} @change=${event => { this.selectedProfileId = event.target.value; }}>
          <option value="">${this._t("recipes.locationAware.liveMap.allProfiles")}</option>
          ${profiles.map(profile => html`
            <option value=${profile.id} ?selected=${String(profile.id) === String(this.selectedProfileId || "")}>${this._profileName(profile)}</option>
          `)}
        </select>
      </label>
    `;
  }

  _renderFallbackMap(home, rows) {
    const coordinateRows = rows.filter(row => row.coordinates_available);
    const positions = coordinateRows.map(row => ({ row, pos: this._markerPosition(row, home, rows) })).filter(item => item.pos);
    const circleRadius = positions[0]?.pos?.circleRadius || 28;
    if (!home.available) {
      return html`
        <div class="map-shell">
          <div class="warning-note" style="margin:18px">
            <span aria-hidden="true">!</span>
            <span>${this._t("recipes.locationAware.liveMap.homeZoneNeedsAttention")}</span>
          </div>
          <div class="map-caption">${this._t("recipes.locationAware.liveMap.diagnosticOnly")}</div>
        </div>
      `;
    }
    return html`
      <div class="map-shell">
        <svg viewBox="0 0 100 100" role="img" aria-label=${this._t("recipes.locationAware.liveMap.fallbackDiagram")}>
          <defs>
            <filter id="marker-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="1" stdDeviation="1.5" flood-color="#000" flood-opacity="0.35"></feDropShadow>
            </filter>
          </defs>
          <circle cx="50" cy="50" r=${circleRadius}
            fill="var(--rubise-success)" fill-opacity="0.12"
            stroke="var(--rubise-success)" stroke-opacity="0.72"
            stroke-width="0.7"></circle>
          <circle cx="50" cy="50" r="1.4" fill="var(--rubise-success)"></circle>
          <text x="50" y=${Math.max(12, 50 - circleRadius - 3)} text-anchor="middle" fill="var(--rubise-text)" fill-opacity="0.82" font-size="3.2">${this._t("recipes.locationAware.liveMap.homeZone")}</text>
          ${positions.map(({ row, pos }) => html`
            <g filter="url(#marker-shadow)">
              <title>${row.name} - ${this._stateLabel(row.state)} - ${pos.inside ? this._t("recipes.locationAware.liveMap.insideVisual") : this._t("recipes.locationAware.liveMap.outsideVisual")}</title>
              <circle cx=${pos.x} cy=${pos.y} r=${row.tracked ? 3.4 : 2.8}
                fill=${row.tracked ? "var(--rubise-accent)" : "var(--rubise-surface)"}
                stroke=${pos.inside ? "var(--rubise-success)" : "var(--rubise-warning)"}
                stroke-width="0.8"></circle>
              <text x=${pos.x} y=${Math.max(4, pos.y - 4.4)} text-anchor="middle" fill="var(--rubise-text)" fill-opacity="0.9" font-size="2.8">${row.name.slice(0, 18)}</text>
            </g>
          `)}
        </svg>
        <div class="map-caption">
          ${this._t("recipes.locationAware.liveMap.fallbackDiagram")} - ${this._t("recipes.locationAware.liveMap.diagnosticOnly")}
        </div>
      </div>
    `;
  }

  _renderMap(home, rows) {
    if (!home.available) return this._renderFallbackMap(home, rows);
    if (rows.some(row => row.historical)) return this._renderFallbackMap(home, rows);
    const usingFallback = this._nativeMapStatus === "fallback";
    return html`
      <div class="native-map-shell ${usingFallback ? "hidden" : ""}">
        <div id="native-map-host"></div>
        ${this._nativeMapStatus === "pending" ? html`
          <div class="map-loading">${this._t("common.loading")}</div>
        ` : ""}
        ${this._nativeMapStatus === "ready" ? html`
          <div class="map-caption">${this._t("recipes.locationAware.liveMap.diagnosticOnly")}</div>
        ` : ""}
      </div>
      ${usingFallback ? html`
        <div style="position:relative">
          <div class="map-fallback-actions">
            <button class="button" type="button" @click=${() => this._retryNativeMap()}>
              ${this._t("recipes.locationAware.liveMap.retryRenderer")}
            </button>
          </div>
          ${this._renderFallbackMap(home, rows)}
          ${this._nativeMapError ? html`
            <div class="map-loading">
              ${this._t("recipes.locationAware.liveMap.nativeRendererUnavailable")}
            </div>
          ` : ""}
        </div>
      ` : ""}
    `;
  }

  _renderHomeZone(home) {
    return html`
      <div class="card">
        <div class="card-header">
          <span>${this._t("recipes.locationAware.liveMap.homeZone")}</span>
          <span class="pill ${home.available ? "ok" : "warn"}">
            ${home.available ? this._t("recipes.locationAware.liveMap.available") : this._t("recipes.locationAware.liveMap.needsAttention")}
          </span>
        </div>
        <div class="card-body list">
          <div class="row">
            <div>
              <div class="row-title">${home.name || "Home"}</div>
              <div class="muted">${this._t("recipes.locationAware.liveMap.sourceHomeAssistant")}</div>
            </div>
          </div>
          <div class="row">
            <div>
              <div class="row-title">${this._t("recipes.locationAware.liveMap.radius")}</div>
              <div class="muted">${home.radius ? `${Math.round(home.radius)} m` : this._t("recipes.locationAware.liveMap.unavailable")}</div>
            </div>
          </div>
          ${home.available ? html`
            <div class="row">
              <div>
                <div class="row-title">${this._t("recipes.locationAware.liveMap.centerConfigured")}</div>
                <div class="muted">${this._t("recipes.locationAware.liveMap.coordinatesHidden")}</div>
              </div>
              <span class="pill ok">${this._t("recipes.locationAware.liveMap.available")}</span>
            </div>
          ` : html`
            <div class="warning-note">
              <span aria-hidden="true">!</span>
              <span>${this._t("recipes.locationAware.liveMap.homeZoneNeedsAttention")}</span>
            </div>
            <button class="button" @click=${() => this.openZoneSettings?.()} type="button">
              ${this._t("recipes.locationAware.setup.openZoneSettings")}
            </button>
          `}
        </div>
      </div>
    `;
  }

  _renderRows(rows) {
    if (!rows.length) {
      return html`<div class="row"><div class="muted">${this._t("recipes.locationAware.liveMap.noEntities")}</div></div>`;
    }
    return rows.map(row => html`
      <div class="row">
        <div>
          <div class="row-title">${row.name}</div>
          <div class="muted">${row.entity_id}</div>
          <div class="muted">
            ${row.tracked
              ? this._t("recipes.locationAware.liveMap.trackedByProfile", { profile: row.tracked_by.join(", ") })
              : row.historical
                ? this._t("recipes.locationAware.liveMap.historicalDiagnosticSnapshot")
                : this._t("recipes.locationAware.liveMap.diagnosticsOnly")}
          </div>
          <div class="muted">
            ${this._stateLabel(row.state)} - ${formatAge(this._t.bind(this), row.age_seconds)}
          </div>
          <div class="muted">
            ${row.coordinates_available
              ? this._t("recipes.locationAware.liveMap.coordinatesAvailable")
              : this._t("recipes.locationAware.liveMap.coordinatesUnavailable")}
            ${row.accuracy != null ? ` - ${this._t("recipes.locationAware.liveMap.accuracy", { meters: Math.round(row.accuracy) })}` : ""}
          </div>
          ${!row.coordinates_available ? html`
            <div class="muted">${this._t("recipes.locationAware.liveMap.noMarkerExplanation")}</div>
          ` : ""}
        </div>
        ${this._statusPill(row)}
      </div>
    `);
  }

  _profilesForTests() {
    const profiles = this._selectedProfiles();
    return profiles.length ? profiles : this._activeProfiles().slice(0, 1);
  }

  async _runSafeReadiness() {
    const profiles = this._profilesForTests();
    this._pendingAction = "readiness";
    this._readinessResults = profiles.map(profile => ({ profile, pending: true }));
    try {
      const results = [];
      for (const profile of profiles) {
        try {
          const result = await this.runReadinessTest?.(profile.id);
          results.push({ profile, result: result || {} });
        } catch (error) {
          results.push({ profile, result: { ok: false, error: formatApiError(error) } });
        }
      }
      this._readinessResults = results;
    } finally {
      this._pendingAction = "";
    }
  }

  async _simulateDeparture() {
    const profiles = this._profilesForTests();
    if (!profiles.length) return;
    this._pendingAction = "simulation";
    this._simulationResults = profiles.map(profile => ({ profile, pending: true }));
    try {
      const results = [];
      for (const profile of profiles) {
        try {
          const result = await this.simulateDeparture?.(profile.id);
          results.push({ profile, result: result || {} });
        } catch (error) {
          results.push({ profile, result: { ok: false, error: formatApiError(error) } });
        }
      }
      this._simulationResults = results;
    } finally {
      this._pendingAction = "";
    }
  }

  async _requestLocationRefresh() {
    const profiles = this._profilesForTests();
    if (!profiles.length) return;
    this._pendingAction = "location_refresh";
    this._refreshResults = profiles.map(profile => ({ profile, pending: true }));
    try {
      const results = [];
      for (const profile of profiles) {
        try {
          const result = await this.requestLocationRefresh?.(profile.id);
          results.push({ profile, result: result || {} });
        } catch (error) {
          results.push({ profile, result: { ok: false, error: formatApiError(error) } });
        }
      }
      this._refreshResults = results;
    } finally {
      this._pendingAction = "";
    }
  }

  async _runReliabilityTest() {
    const profiles = this._profilesForTests();
    if (!profiles.length) return;
    this._pendingAction = "reliability";
    this._reliabilityResults = profiles.map(profile => ({ profile, pending: true }));
    try {
      const results = [];
      for (const profile of profiles) {
        try {
          const result = await this.runReliabilityTest?.(profile.id);
          const status = (result?.profiles || []).find(item => item.profile_id === profile.id) || result || {};
          results.push({ profile, result: status });
        } catch (error) {
          results.push({ profile, result: { ok: false, error: formatApiError(error) } });
        }
      }
      this._reliabilityResults = results;
    } finally {
      this._pendingAction = "";
    }
  }

  async _copySafeDiagnostics(home, rows) {
    const payload = {
      generated_at: new Date().toISOString(),
      home_zone: {
        available: home.available,
        radius: home.radius,
      },
      profiles: this._activeProfiles().map(profile => ({
        id: profile.id,
        name: profile.name,
        enabled: profile.enabled !== false,
        entities: profile.entities || [],
        readiness: this._readinessForProfile(profile)?.status || null,
      })),
      entities: rows.map(row => ({
        entity_id: row.entity_id,
        state: row.state,
        last_updated: row.last_updated,
        coordinates_available: row.coordinates_available,
        stale: row.stale,
        tracked_by: row.tracked_by,
      })),
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      this._copyState = "copied";
    } catch (error) {
      this._copyState = "failed";
    }
  }

  _renderResults(title, results) {
    if (!results?.length) return "";
    return html`
      <div class="result">
        <strong>${title}</strong>
        <div class="list" style="margin-top:8px">
          ${results.map(item => {
            const result = item.result || {};
            const pending = item.pending;
            const okText = result.would_arm
              ? this._t("recipes.locationAware.test.simulationWouldArm", { action: result.target_action || "" })
              : (result.error || this._reasonText(result.reason || result.status));
            return html`
              <div>
                <div class="row-title">${this._profileName(item.profile)}</div>
                <div class="muted">${pending ? this._t("common.loading") : okText}</div>
                <div class="muted">${this._t("recipes.locationAware.test.noAlarmActionPerformed")}</div>
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }

  _renderRefreshResults(title, results) {
    if (!results?.length) return "";
    return html`
      <div class="result">
        <strong>${title}</strong>
        <div class="list" style="margin-top:8px">
          ${results.map(item => {
            const result = item.result || {};
            const pending = item.pending;
            const reason = result.reason || result.status || result.runtime?.last_result?.reason;
            const text = result.requested
              ? this._t("recipes.locationAware.reliability.refreshRequested", {
                seconds: result.response_window_seconds || result.runtime?.pending_request?.response_window_seconds || "",
              })
              : (result.error || this._reasonText(reason));
            return html`
              <div>
                <div class="row-title">${this._profileName(item.profile)}</div>
                <div class="muted">${pending ? this._t("common.loading") : text}</div>
                <div class="muted">${this._t("recipes.locationAware.test.noAlarmActionPerformed")}</div>
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }

  _stage(icon, title, body, status = "") {
    return html`
      <div class="stage-row">
        <span class="stage-marker ${status}">${icon}</span>
        <div>
          <div class="row-title">${title}</div>
          <div class="muted">${body}</div>
        </div>
      </div>
    `;
  }

  _renderFullRefreshResults(title, results) {
    if (!results?.length) return "";
    return html`
      <div class="result">
        <strong>${title}</strong>
        <div class="list" style="margin-top:8px">
          ${results.map(item => {
            const result = item.result || {};
            const pending = item.pending;
            const runtime = result.runtime || {};
            const pendingRequest = runtime.pending_request || {};
            const last = runtime.last_result || {};
            const notifyService = result.notify_service || pendingRequest.notify_service || last.notify_service || "";
            const command = result.command || "request_location_update";
            const triggerEntities = result.last_update_trigger_entities || pendingRequest.last_update_trigger_entities || [];
            const relatedEntities = last.related_entities || pendingRequest.related_entities || [];
            const trackerStatus = last.status || pendingRequest.status || result.status || "";
            const trackerReason = last.reason || result.reason || "";
            const timelySeconds = result.response_window_seconds || pendingRequest.response_window_seconds || last.response_window_seconds || "";
            const lateSeconds = result.late_window_seconds || pendingRequest.late_window_seconds || last.late_window_seconds || "";
            const triggerAfter = pendingRequest.last_update_trigger_after || last.last_update_trigger_after || null;
            const triggerSummary = triggerAfter && typeof triggerAfter === "object"
              ? Object.entries(triggerAfter).map(([entity, value]) => `${entity}: ${value}`).join(", ")
              : (triggerEntities.length
                ? this._t("recipes.locationAware.reliability.triggerEntitiesWatched", { count: triggerEntities.length })
                : this._t("recipes.locationAware.reliability.triggerUnavailable"));
            const trackerBody = trackerStatus === "timely_tracker_response"
              ? this._t("recipes.locationAware.reliability.trackerTimely", { seconds: last.elapsed_seconds || "" })
              : trackerStatus === "late_tracker_response"
                ? this._t("recipes.locationAware.reliability.trackerLate", { seconds: last.elapsed_seconds || "" })
                : trackerStatus === "no_timely_response"
                  ? this._t("recipes.locationAware.reliability.noTimelyResponse", { seconds: timelySeconds })
                  : trackerStatus === "no_response"
                    ? this._t("recipes.locationAware.reliability.noResponse", { minutes: Math.round(Number(lateSeconds || 0) / 60) })
                    : result.requested
                      ? this._t("recipes.locationAware.reliability.waitingForTracker", { seconds: timelySeconds })
                      : (result.error || this._reasonText(trackerReason || result.reason || result.status));
            return html`
              <div>
                <div class="row-title">${this._profileName(item.profile)}</div>
                ${pending ? html`
                  <div class="muted">${this._t("recipes.locationAware.reliability.fullTestRunning", { seconds: timelySeconds || 60 })}</div>
                ` : html`
                  <div class="muted">${this._t("recipes.locationAware.reliability.target", {
                    target: result.notify_device_name || result.notify_device_id || result.device_id || this._profileName(item.profile),
                  })}</div>
                  <div class="muted">${this._t("recipes.locationAware.reliability.commandLabel", { command })}</div>
                  <div class="stage-list">
                    ${this._stage("1", this._t("recipes.locationAware.reliability.stagePreflight"), result.preflight?.ok === false
                      ? this._reasonText(result.preflight.reason || result.reason)
                      : this._t("recipes.locationAware.reliability.stagePassed"), result.preflight?.ok === false ? "err" : "ok")}
                    ${this._stage("2", this._t("recipes.locationAware.reliability.stageNotify"), result.requested || result.accepted
                      ? this._t("recipes.locationAware.reliability.notifyAccepted", { service: notifyService || "notify.mobile_app" })
                      : this._reasonText(result.reason || result.error), result.requested || result.accepted ? "ok" : "err")}
                    ${this._stage("3", this._t("recipes.locationAware.reliability.stageReceipt"), result.receipt_requested
                      ? this._t("recipes.locationAware.reliability.receiptRequested")
                      : this._t("recipes.locationAware.reliability.receiptNotRequested"), result.receipt_requested ? "warn" : "")}
                    ${this._stage("4", this._t("recipes.locationAware.reliability.stageUpdateTrigger"), triggerSummary, triggerAfter ? "ok" : (triggerEntities.length ? "warn" : ""))}
                    ${this._stage("5", this._t("recipes.locationAware.reliability.stageTracker"), trackerBody,
                      ["timely_tracker_response", "late_tracker_response"].includes(trackerStatus) ? "ok" : (trackerStatus === "no_response" ? "err" : "warn"))}
                    ${this._stage("6", this._t("recipes.locationAware.reliability.stageResult"), result.no_alarm_action_performed !== false
                      ? this._t("recipes.locationAware.test.noAlarmActionPerformed")
                      : this._reasonText(trackerReason || result.reason), "ok")}
                  </div>
                  ${relatedEntities.length ? html`
                    <div class="muted">${this._t("recipes.locationAware.reliability.watchedTrackers", { entities: relatedEntities.join(", ") })}</div>
                  ` : ""}
                `}
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }

  render() {
    const home = this._homeZone();
    const rows = this._rows();
    return html`
      <div class="overlay" @click=${event => { if (event.target === event.currentTarget) this.close(); }}>
        <section class="dialog" role="dialog" aria-modal="true" aria-label=${this._t("recipes.locationAware.liveMap.title")}>
          <div class="header">
            <div class="header-icon" aria-hidden="true"><ha-icon icon="mdi:map-marker-radius-outline"></ha-icon></div>
            <div>
              <h2>${this._t("recipes.locationAware.liveMap.title")}</h2>
              <div class="subtitle">${this._t("recipes.locationAware.liveMap.description")}</div>
            </div>
            <div class="header-actions">
              <button class="button" type="button" @click=${() => { this._tick += 1; }}>
                ${this._t("recipes.locationAware.liveMap.refreshState")}
              </button>
              <button class="button icon-button" type="button" aria-label=${this._t("common.close")} @click=${() => this.close()}><ha-icon icon="mdi:close"></ha-icon></button>
            </div>
          </div>
          <div class="body">
            <div class="safety-note">
              <ha-icon icon="mdi:information-outline" aria-hidden="true"></ha-icon>
              <span>${this._t("recipes.locationAware.liveMap.safetyNote")}</span>
            </div>
            <div class="toolbar">
              ${this._profileOptions()}
              <div class="segmented" role="group" aria-label=${this._t("recipes.locationAware.liveMap.deviceScope")}>
                <button class="button ${this._viewMode === "tracked" ? "active" : ""}" type="button" @click=${() => { this._viewMode = "tracked"; }}>
                  ${this._t("recipes.locationAware.liveMap.trackedOnly")}
                </button>
                <button class="button ${this._viewMode === "all" ? "active" : ""}" type="button" @click=${() => { this._viewMode = "all"; }}>
                  ${this._t("recipes.locationAware.liveMap.allLocationDevices")}
                </button>
              </div>
            </div>

            <div class="grid">
              <div class="card">
                <div class="card-header">
                  <span>${this._t("recipes.locationAware.liveMap.title")}</span>
                  <span class="pill info">
                    ${this._nativeMapStatus === "fallback"
                      ? this._t("recipes.locationAware.liveMap.fallbackDiagram")
                      : this._t("recipes.locationAware.liveMap.liveDiagnosticOnly")}
                  </span>
                </div>
                <div class="card-body">
                  ${this._renderMap(home, rows)}
                </div>
              </div>

              <div class="list">
                ${this._renderHomeZone(home)}
                <div class="card">
                  <div class="card-header">
                    <span>${this._t("recipes.locationAware.liveMap.devices")}</span>
                    <span class="pill info">${rows.length}</span>
                  </div>
                  <div class="card-body list">
                    ${this._renderRows(rows)}
                  </div>
                </div>
              </div>
            </div>

            <div class="test-area">
              <div class="actions">
                <button class="button primary" type="button" ?disabled=${this._pendingAction === "readiness"} @click=${() => this._runSafeReadiness()}>
                  ${this._t("recipes.locationAware.test.safeReadiness")}
                </button>
                <button class="button" type="button" ?disabled=${this._pendingAction === "simulation"} @click=${() => this._simulateDeparture()}>
                  ${this._t("recipes.locationAware.test.simulateDeparture")}
                </button>
                <button class="button" type="button" ?disabled=${this._pendingAction === "reliability"} @click=${() => this._runReliabilityTest()}>
                  ${this._t("recipes.locationAware.reliability.testAction")}
                </button>
                <button class="button" type="button" ?disabled=${this._pendingAction === "location_refresh"} @click=${() => this._requestLocationRefresh()}>
                  ${this._t("recipes.locationAware.reliability.fullTestAction")}
                </button>
                <button class="button" type="button" @click=${() => this._copySafeDiagnostics(home, rows)}>
                  ${this._copyState === "copied" ? this._t("recipes.locationAware.liveMap.copied") : this._t("recipes.locationAware.liveMap.copySafeDiagnostics")}
                </button>
              </div>
              ${this._renderResults(this._t("recipes.locationAware.liveMap.readinessResult"), this._readinessResults)}
              ${this._renderResults(this._t("recipes.locationAware.liveMap.simulationResult"), this._simulationResults)}
              ${this._renderRefreshResults(this._t("recipes.locationAware.reliability.testResult"), this._reliabilityResults)}
              ${this._renderFullRefreshResults(this._t("recipes.locationAware.reliability.refreshResult"), this._refreshResults)}
              <div class="muted">${this._t("recipes.locationAware.liveMap.notStored")}</div>
              ${this.historicalSnapshot ? html`
                <div class="muted">${this._t("recipes.locationAware.liveMap.historicalDiagnosticSnapshot")}</div>
              ` : ""}
            </div>
          </div>
        </section>
      </div>
    `;
  }
}

if (!customElements.get(ELEMENT_NAME)) {
  customElements.define(ELEMENT_NAME, HomeAlarmLocationMapDialog);
}

export async function openLocationMapDialog(options = {}) {
  const element = document.createElement(ELEMENT_NAME);
  element.hass = options.hass;
  element.profiles = options.profiles || [];
  element.location = options.location || {};
  element.historicalSnapshot = options.historicalSnapshot || null;
  element.selectedProfileId = options.selectedProfileId || "";
  element.t = options.t || ((key) => key);
  element.openZoneSettings = options.openZoneSettings;
  element.runReadinessTest = options.runReadinessTest;
  element.simulateDeparture = options.simulateDeparture;
  element.requestLocationRefresh = options.requestLocationRefresh;
  element.runReliabilityTest = options.runReliabilityTest;
  document.body.appendChild(element);
  element.open();
  return element;
}
