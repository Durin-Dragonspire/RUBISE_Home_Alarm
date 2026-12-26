export {};

import "./rubise_button.js?v=3";
import "./form_controls.js?v=10";
import "./rubise_dialog.js?v=3";
import { formatApiError, formatModeLabel, formatSensorType, getLit } from "../utils.js?v=31";
import { rubiseStyles } from "./ui_theme.js?v=5";
import {
  isHazardType,
  modePolicySummary,
  placementFromKey,
  placementKey,
  placementModePolicy,
  selectableZones,
  suggestedPlacement,
  typeCanTriggerAlarm,
} from "./zone_policy.js?v=4";

const { LitElement, html, css } = getLit();

// Guided MQTT sensor setup shared by Sensors and MQTT Manager.
// 1. check the broker and pick the ecosystem; 2. listen while the user
// triggers the sensor (or import Zigbee2MQTT devices); 3. confirm the
// opposite state; 4. choose how it protects (zone or notify-only); 5. name
// it; 6. watch RUBISE receive it. The binding is built exactly like
// mqtt_presets.binding_config on the server.

const PRESET_ORDER = ["zigbee2mqtt", "tasmota", "tasmota_rf", "esphome", "shelly", "openmqttgateway", "rtl_433", "generic"];
const PRESET_ICONS = {
  zigbee2mqtt: "mdi:zigbee",
  tasmota: "mdi:power-socket-eu",
  tasmota_rf: "mdi:radio-tower",
  esphome: "mdi:chip",
  shelly: "mdi:alpha-s-box-outline",
  openmqttgateway: "mdi:router-wireless",
  rtl_433: "mdi:antenna",
  generic: "mdi:message-text-outline",
};
const SENSOR_TYPE_VALUES = ["door", "window", "contact", "pir", "water", "smoke", "co", "vibration", "remote", "rf", "unknown"];
// Must match mqtt_presets.TYPE_MAPPING_FIELDS.
const TYPE_MAPPING_FIELDS = {
  door: ["open_payloads", "closed_payloads"],
  contact: ["open_payloads", "closed_payloads"],
  window: ["open_payloads", "closed_payloads"],
  water: ["wet_payloads", "dry_payloads"],
  smoke: ["detected_payloads", "clear_payloads"],
  co: ["detected_payloads", "clear_payloads"],
  vibration: ["detected_payloads", "clear_payloads"],
};
const STATEFUL_TYPES = new Set(["door", "contact", "window", "water", "smoke", "co"]);
const POLL_MS = 1500;
const READINESS_POLL_MS = 3000;
const MAX_SHOWN_CANDIDATES = 8;

export function mqttBindingConfig(proposal, sensorType) {
  const type = String(sensorType || "unknown");
  const [activeField, inactiveField] = TYPE_MAPPING_FIELDS[type] || ["active_payloads", "inactive_payloads"];
  const json = proposal.payload_format === "json";
  const inactive = (proposal.inactive_values || []).map(String).filter(Boolean);
  const config = {
    topic: String(proposal.topic),
    payload_format: json ? "json" : "text",
    retained_policy: STATEFUL_TYPES.has(type) && !proposal.event_only ? "state_only" : "ignore",
    [activeField]: (proposal.active_values || []).map(String).filter(Boolean),
  };
  if (inactive.length) config[inactiveField] = inactive;
  if (json) {
    config.json_state_path = String(proposal.json_state_path || "state");
    const match = proposal.match_sensor_id;
    if (match !== undefined && match !== null && match !== "" && !(Array.isArray(match) && !match.length)) {
      config.json_sensor_id_path = String(proposal.json_sensor_id_path || "id");
      config.match_sensor_id = Array.isArray(match) ? match.map(String) : String(match);
    }
  }
  for (const key of ["retrigger_seconds", "auto_clear_seconds"]) {
    if (proposal[key]) config[key] = Number(proposal[key]);
  }
  if (inactive.length) delete config.auto_clear_seconds;
  for (const key of ["battery_path", "battery_low_path", "battery_ok_path", "tamper_path", "signal_path"]) {
    if (proposal[key]) config[key] = String(proposal[key]);
  }
  if (proposal.availability && typeof proposal.availability === "object") config.availability = { ...proposal.availability };
  if (proposal.preset) config.preset = String(proposal.preset);
  return config;
}

export function pairCodes(proposal, closedCode) {
  const openCode = String(proposal.match_sensor_id);
  return {
    ...proposal,
    match_sensor_id: [openCode, String(closedCode)],
    json_state_path: proposal.json_sensor_id_path,
    active_values: [openCode],
    inactive_values: [String(closedCode)],
    event_only: false,
    auto_clear_seconds: null,
    confirmed: true,
  };
}

function slug(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 48) || "mqtt_sensor";
}

class RubiseMqttSensorWizard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { attribute: false },
    t: { attribute: false },
    open: { type: Boolean },
    startMode: { type: String, attribute: "start-mode" },
    _step: { state: true },
    _presets: { state: true },
    _preset: { state: true },
    _baseTopic: { state: true },
    _topic: { state: true },
    _learning: { state: true },
    _selectedKey: { state: true },
    _proposal: { state: true },
    _swapped: { state: true },
    _paired: { state: true },
    _sensorType: { state: true },
    _name: { state: true },
    _sensorId: { state: true },
    _devices: { state: true },
    _selectedDevices: { state: true },
    _busy: { state: true },
    _error: { state: true },
    _created: { state: true },
    _readiness: { state: true },
    _placement: { state: true },
    _importPlacements: { state: true },
    _showSensorId: { state: true },
    _testHealth: { state: true },
    _saveResult: { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: contents; }
    .wizard { display: grid; gap: var(--rubise-space-3); min-width: 0; }
    .steps { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .steps span { padding: 2px 8px; border-radius: 999px; border: 1px solid var(--rubise-border); }
    .steps span.current { color: var(--rubise-text); border-color: var(--rubise-accent, var(--primary-color)); }
    .preset-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: var(--rubise-space-2); }
    .preset-card {
      display: grid; grid-template-columns: auto 1fr; gap: 4px var(--rubise-space-2); align-items: start; text-align: left;
      padding: var(--rubise-space-3); border-radius: var(--rubise-radius-md); border: 1px solid var(--rubise-border);
      background: var(--rubise-surface); color: var(--rubise-text); cursor: pointer; font: inherit;
    }
    .preset-card[aria-pressed="true"] { border-color: var(--rubise-accent, var(--primary-color)); box-shadow: 0 0 0 1px var(--rubise-accent, var(--primary-color)); }
    .preset-card ha-icon { grid-row: span 2; --mdc-icon-size: 24px; color: var(--rubise-text-2); }
    .preset-name { font: var(--rubise-font-label); }
    .preset-desc { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .candidate {
      display: grid; grid-template-columns: 1fr auto; gap: 4px var(--rubise-space-2); align-items: center;
      padding: var(--rubise-space-2) var(--rubise-space-3); border-radius: var(--rubise-radius-sm);
      border: 1px solid var(--rubise-border); background: var(--rubise-surface); color: var(--rubise-text); text-align: left; font: inherit; cursor: pointer;
    }
    .candidate.best { border-color: var(--rubise-accent, var(--primary-color)); }
    .candidate-name { font: var(--rubise-font-label); overflow-wrap: anywhere; }
    .technical { font-family: var(--code-font-family, monospace); font-size: 12px; color: var(--rubise-text-2); overflow-wrap: anywhere; }
    .badges { display: flex; gap: 4px; flex-wrap: wrap; justify-content: flex-end; }
    .badge { font: var(--rubise-font-meta); padding: 1px 8px; border-radius: 999px; background: var(--rubise-surface-2, rgba(127,127,127,.12)); }
    .badge.good { background: var(--rubise-success-tint, rgba(46,160,67,.15)); }
    .badge.warn { background: var(--rubise-warning-tint, rgba(210,153,34,.18)); }
    .listen-head { display: flex; align-items: center; gap: var(--rubise-space-2); }
    .pulse { width: 10px; height: 10px; border-radius: 50%; background: var(--rubise-success, #2ea043); animation: pulse 1.2s infinite; }
    @keyframes pulse { 0% { opacity: 1; } 50% { opacity: .3; } 100% { opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { .pulse { animation: none; } }
    dl { display: grid; grid-template-columns: max-content 1fr; gap: 4px var(--rubise-space-3); margin: 0; font: var(--rubise-font-meta); }
    dt { color: var(--rubise-text-2); }
    dd { margin: 0; overflow-wrap: anywhere; }
    .values { display: grid; grid-template-columns: 1fr 1fr; gap: var(--rubise-space-2); }
    .value-box { padding: var(--rubise-space-2); border-radius: var(--rubise-radius-sm); border: 1px solid var(--rubise-border); }
    .value-box strong { display: block; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .device-row { display: grid; grid-template-columns: auto 1fr; gap: var(--rubise-space-2); align-items: start; padding: var(--rubise-space-2) 0; border-top: 1px solid var(--rubise-border); }
    .row-actions, .dialog-actions { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; justify-content: flex-end; }
    .link-button { background: none; border: 0; padding: 0; color: var(--rubise-accent, var(--primary-color)); cursor: pointer; font: var(--rubise-font-meta); text-align: left; }
    .checklist { display: grid; gap: var(--rubise-space-2); margin: 0; padding: 0; list-style: none; }
    .checklist li { display: grid; grid-template-columns: auto 1fr auto; gap: var(--rubise-space-2); align-items: center; }
    .checklist ha-icon { --mdc-icon-size: 20px; }
    .ok { color: var(--rubise-success, #2ea043); }
    .bad { color: var(--rubise-warning-text, #b26b00); }
    .check-label { font: var(--rubise-font-label); }
    .check-help { display: block; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .placement-list { display: grid; gap: var(--rubise-space-2); }
    .placement-card {
      display: grid; gap: 2px; text-align: left; padding: var(--rubise-space-3); border-radius: var(--rubise-radius-md);
      border: 1px solid var(--rubise-border); background: var(--rubise-surface); color: var(--rubise-text); cursor: pointer; font: inherit;
    }
    .placement-card[aria-pressed="true"] { border-color: var(--rubise-accent, var(--primary-color)); box-shadow: 0 0 0 1px var(--rubise-accent, var(--primary-color)); }
    .placement-card.warn-card { border-style: dashed; }
    .test-row { display: grid; grid-template-columns: auto 1fr; gap: var(--rubise-space-2); align-items: center; padding: var(--rubise-space-2) 0; border-top: 1px solid var(--rubise-border); }
    .policy-lines { margin: 0; padding-left: 1.2em; font: var(--rubise-font-meta); }
    details.advanced > summary { cursor: pointer; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    @media (max-width: 600px) { .values { grid-template-columns: 1fr; } }
  `);

  constructor() {
    super();
    this.open = false;
    this.startMode = "";
    this._reset();
    this._pollTimer = null;
    this._readinessTimer = null;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._stopPolling();
    this._stopReadinessPolling();
  }

  updated(changed) {
    if (changed.has("open") && this.open) {
      this._reset();
      this._loadPresets();
      this._startReadinessPolling();
      if (this.startMode === "zigbee2mqtt_import") {
        this._preset = "zigbee2mqtt";
      }
    }
    if (changed.has("open") && !this.open && changed.get("open")) {
      this._stopLearning();
      this._stopReadinessPolling();
    }
  }

  _tr(key, params) {
    return (this.t || (value => value))(`mqttWizard.${key}`, params);
  }

  _reset() {
    this._step = "ecosystem";
    this._presets = [];
    this._preset = "zigbee2mqtt";
    this._baseTopic = "zigbee2mqtt";
    this._topic = "";
    this._learning = null;
    this._selectedKey = null;
    this._proposal = null;
    this._swapped = false;
    this._paired = false;
    this._sensorType = "door";
    this._name = "";
    this._sensorId = "";
    this._devices = null;
    this._selectedDevices = new Set();
    this._busy = false;
    this._error = null;
    this._created = [];
    this._placement = "none";
    this._importPlacements = {};
    this._showSensorId = false;
    this._testHealth = {};
    this._saveResult = null;
    this._savedAt = 0;
    this._placementType = null;
    this._createdSensors = [];
  }

  // ── Readiness ────────────────────────────────────────────────────────
  async _loadReadiness() {
    if (!this.hass) return;
    try {
      const response = await this.hass.callApi("GET", "home_alarm/mqtt/diagnostics/status");
      this._readiness = response?.status ?? null;
    } catch (_) {
      this._readiness = null;
    }
    if (this._ready()) this._stopReadinessPolling();
  }

  _startReadinessPolling() {
    this._stopReadinessPolling();
    this._loadReadiness();
    this._readinessTimer = setInterval(() => this._loadReadiness(), READINESS_POLL_MS);
  }

  _stopReadinessPolling() {
    if (this._readinessTimer) clearInterval(this._readinessTimer);
    this._readinessTimer = null;
  }

  _readinessChecks() {
    const status = this._readiness ?? this.config?.mqtt_status ?? {};
    const haMqtt = Boolean(status.home_assistant_mqtt_available ?? status.mqtt_loaded);
    return [
      { key: "haMqtt", ok: haMqtt },
      { key: "broker", ok: haMqtt && Boolean(status.connected) },
      { key: "input", ok: this._mqttInputReady() },
    ];
  }

  _ready() {
    return this._readinessChecks().every(check => check.ok);
  }

  _mqttInputReady() {
    const mqtt = this.config?.mqtt ?? {};
    return Boolean(mqtt.enabled && mqtt.sensor_bindings?.enabled);
  }

  async _loadPresets() {
    try {
      const response = await this.hass.callApi("GET", "home_alarm/mqtt/presets");
      const presets = Array.isArray(response?.presets) ? response.presets : [];
      this._presets = PRESET_ORDER.map(id => presets.find(item => item.id === id)).filter(Boolean);
    } catch (error) {
      this._presets = PRESET_ORDER.map(id => ({ id }));
    }
  }

  _turnOnInput() {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true,
      detail: { section: "mqtt", data: { enabled: true, sensor_bindings: { enabled: true } } },
    }));
    this._startReadinessPolling();
  }

  _close() {
    this._stopLearning();
    this._stopPolling();
    this._stopReadinessPolling();
    this.dispatchEvent(new CustomEvent("mqtt-wizard-closed", { detail: { created: this._created } }));
  }

  _walkTest() {
    this._close();
    this.dispatchEvent(new CustomEvent("mqtt-wizard-walk-test"));
  }

  _advanced() {
    this._stopLearning();
    this.dispatchEvent(new CustomEvent("mqtt-wizard-advanced"));
  }

  // ── Learning ─────────────────────────────────────────────────────────
  async _startLearning() {
    this._busy = true;
    this._error = null;
    this._selectedKey = null;
    this._proposal = null;
    try {
      const body = { action: "start", preset: this._preset, duration_seconds: 120 };
      if (this._preset === "zigbee2mqtt") body.base_topic = this._baseTopic || "zigbee2mqtt";
      if (this._preset === "generic") body.topic = this._topic;
      const response = await this.hass.callApi("POST", "home_alarm/mqtt/learn", body);
      this._learning = response?.learning ?? null;
      this._step = "listen";
      this._startPolling();
    } catch (error) {
      this._error = this._errorText(error);
    } finally {
      this._busy = false;
    }
  }

  async _stopLearning() {
    this._stopPolling();
    if (!this._learning?.active || !this.hass) return;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/mqtt/learn", { action: "stop" });
      this._learning = response?.learning ?? this._learning;
    } catch (_) {
      // The session ends on its own when its window closes.
    }
  }

  _startPolling() {
    this._stopPolling();
    this._pollTimer = setInterval(() => this._poll(), POLL_MS);
  }

  _stopPolling() {
    if (this._pollTimer) clearInterval(this._pollTimer);
    this._pollTimer = null;
  }

  async _poll() {
    if (this._step === "test") {
      await this._pollTest();
      return;
    }
    try {
      const response = await this.hass.callApi("GET", "home_alarm/mqtt/learn");
      this._learning = response?.learning ?? this._learning;
      if (this._selectedKey) this._refreshProposal();
      if (!this._learning?.active) this._stopPolling();
    } catch (_) {
      // One missed answer is not the end of learning; the next poll may succeed.
    }
  }

  _candidates() {
    return (this._learning?.candidates ?? []).filter(item => item.proposal).slice(0, MAX_SHOWN_CANDIDATES);
  }

  _selectCandidate(candidate) {
    this._selectedKey = candidate.key;
    this._swapped = false;
    this._paired = false;
    this._name = candidate.device || candidate.topic;
    this._sensorType = candidate.proposal?.sensor_type || (candidate.proposal?.event_only ? "pir" : "door");
    this._refreshProposal();
    this._step = "confirm";
  }

  _selectedCandidate() {
    return (this._learning?.candidates ?? []).find(item => item.key === this._selectedKey) || null;
  }

  _refreshProposal() {
    const candidate = this._selectedCandidate();
    if (!candidate?.proposal) return;
    let proposal = { ...candidate.proposal };
    if (this._paired && proposal.next_code) proposal = pairCodes(proposal, proposal.next_code);
    if (this._swapped) {
      proposal = { ...proposal, active_values: proposal.inactive_values || [], inactive_values: proposal.active_values || [] };
    }
    this._proposal = proposal;
  }

  _toggleSwap() {
    this._swapped = !this._swapped;
    this._refreshProposal();
  }

  _usePairedCode() {
    this._paired = true;
    this._sensorType = "door";
    this._refreshProposal();
  }

  _toProtect() {
    if (!typeCanTriggerAlarm(this._sensorType) && !isHazardType(this._sensorType)) {
      this._placement = "none";
      this._toDetails();
      return;
    }
    if (this._placementType !== this._sensorType) {
      this._placement = placementKey(suggestedPlacement(this.config, this._sensorType));
      this._placementType = this._sensorType;
    }
    this._step = "protect";
  }

  _toDetails() {
    this._sensorId = this._freeSensorId(slug(this._name));
    this._step = "details";
  }

  _modeLabel(modeKey) {
    return formatModeLabel(modeKey, this.config, this.t);
  }

  _placementSummary(key) {
    return modePolicySummary(placementModePolicy(this.config, placementFromKey(key)), this.t, modeKey => this._modeLabel(modeKey));
  }

  _placementOptions() {
    return [
      ...selectableZones(this.config?.zones).map(zone => ({ key: `zone:${zone.id}`, label: zone.name })),
      { key: "notify", label: this._tr("protect.notify") },
      { key: "none", label: this._tr("protect.none") },
    ];
  }

  _placementLabel(key) {
    return this._placementOptions().find(option => option.key === key)?.label ?? this._tr("protect.none");
  }

  _alertTarget() {
    const notifications = this.config?.notifications ?? {};
    const group = notifications.sensor_alerts?.settings?.default_group || "security_admin";
    const devices = notifications.devices ?? {};
    const members = notifications.groups?.[group] ?? [];
    return {
      label: notifications.group_labels?.[group] || group,
      empty: !members.some(id => devices[id] && devices[id].enabled !== false),
    };
  }

  _freeSensorId(base) {
    const taken = new Set(Object.keys(this.config?.sensor_manager?.sensors ?? {}));
    let candidate = base;
    let counter = 2;
    while (taken.has(candidate)) candidate = `${base}_${counter++}`;
    return candidate;
  }

  // ── Zigbee2MQTT import ──────────────────────────────────────────────
  async _openImport() {
    this._step = "import";
    this._devices = null;
    this._busy = true;
    this._error = null;
    try {
      const base = encodeURIComponent(this._baseTopic || "zigbee2mqtt");
      const response = await this.hass.callApi("GET", `home_alarm/mqtt/zigbee2mqtt/devices?base_topic=${base}`);
      this._devices = Array.isArray(response?.devices) ? response.devices : [];
      this._selectedDevices = new Set(this._devices.filter(device => !device.already_bound).map(device => device.friendly_name));
      this._importPlacements = Object.fromEntries(this._devices.map(device => [
        device.friendly_name,
        placementKey(suggestedPlacement(this.config, device.sensor_type)),
      ]));
    } catch (error) {
      this._devices = [];
      this._error = this._errorText(error);
    } finally {
      this._busy = false;
    }
  }

  _toggleDevice(name, checked) {
    const next = new Set(this._selectedDevices);
    if (checked) next.add(name); else next.delete(name);
    this._selectedDevices = next;
  }

  // ── Save ─────────────────────────────────────────────────────────────
  _protectionPayload(key) {
    const placement = placementFromKey(key);
    if (placement.notify) return { notify: true };
    return placement.zoneId ? { zone_id: placement.zoneId } : {};
  }

  async _save(sensors) {
    this._busy = true;
    this._error = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/mqtt/sensors/import", {
        sensors,
        enable_input: !this._mqttInputReady(),
      });
      this._created = Array.isArray(response?.created) ? response.created : sensors.map(item => item.sensor_id);
      this._createdSensors = sensors.map(item => ({
        sensor_id: item.sensor_id, sensor_name: item.sensor_name, sensor_type: item.sensor_type,
        placement: item.protection?.notify ? "notify" : item.protection?.zone_id ? `zone:${item.protection.zone_id}` : "none",
      }));
      this._saveResult = response ?? {};
      await this._stopLearning();
      this._savedAt = Date.now();
      this._testHealth = {};
      this._step = "test";
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
      this.dispatchEvent(new CustomEvent("mqtt-sensors-created", { detail: { created: this._created } }));
      this._startPolling();
    } catch (error) {
      this._error = this._errorText(error);
    } finally {
      this._busy = false;
    }
  }

  async _pollTest() {
    try {
      const response = await this.hass.callApi("GET", "home_alarm/mqtt/diagnostics/bindings");
      const health = {};
      for (const row of response?.bindings ?? []) {
        if (this._created.includes(row?.sensor_id) && !health[row.sensor_id]) health[row.sensor_id] = row.device_health ?? {};
      }
      this._testHealth = health;
    } catch (_) {
      // Keep the last answer; the next poll may succeed.
    }
  }

  _seenAfterSave(health) {
    const seen = Date.parse(health?.last_seen || "");
    return Number.isFinite(seen) && seen >= this._savedAt - 2000;
  }

  _saveLearned() {
    const name = this._name.trim();
    if (!name) { this._error = this._tr("errors.nameRequired"); return; }
    if (!/^[a-z0-9_]+$/.test(this._sensorId)) { this._error = this._tr("errors.idFormat"); return; }
    if (!(this._proposal?.active_values || []).length) { this._error = this._tr("errors.noActiveValue"); return; }
    this._save([{
      sensor_id: this._sensorId,
      sensor_name: name,
      sensor_type: this._sensorType,
      protection: this._protectionPayload(this._placement),
      binding: {
        kind: "mqtt_state", enabled: true, id: `mqtt_${this._sensorId}_state`,
        config: mqttBindingConfig(this._proposal, this._sensorType),
      },
    }]);
  }

  _saveImport() {
    const taken = new Set(Object.keys(this.config?.sensor_manager?.sensors ?? {}));
    const sensors = (this._devices ?? [])
      .filter(device => this._selectedDevices.has(device.friendly_name) && !device.already_bound)
      .map(device => {
        let sensorId = device.suggested_sensor_id || slug(device.friendly_name);
        let counter = 2;
        const base = sensorId;
        while (taken.has(sensorId)) sensorId = `${base}_${counter++}`;
        taken.add(sensorId);
        return {
          sensor_id: sensorId,
          sensor_name: device.friendly_name,
          sensor_type: device.sensor_type,
          protection: this._protectionPayload(this._importPlacements[device.friendly_name] ?? "none"),
          binding: {
            kind: "mqtt_state", enabled: true, id: `mqtt_${sensorId}_state`,
            config: mqttBindingConfig(device.proposal, device.sensor_type),
          },
        };
      });
    if (!sensors.length) { this._error = this._tr("errors.nothingSelected"); return; }
    this._save(sensors);
  }

  _errorText(error) {
    const code = error?.body?.error || error?.body?.code || error?.error || "";
    const known = ["ha_mqtt_not_set_up", "broker_disconnected", "mqtt_bridge_off", "zigbee2mqtt_devices_unavailable",
      "invalid_base_topic", "topic_required", "topic_too_broad", "invalid_topic", "binding_overlap", "sensor_id_exists",
      "unknown_preset", "unknown_zone", "invalid_protection"];
    return known.includes(code) ? this._tr(`errors.${code}`) : formatApiError(error, this._tr("errors.generic"));
  }

  // ── Rendering ───────────────────────────────────────────────────────
  _renderSteps() {
    const order = this._step === "import" || this._createdSensors?.length > 1
      ? ["ecosystem", "import", "test"]
      : ["ecosystem", "listen", "confirm", "protect", "details", "test"];
    return html`<div class="steps" aria-hidden="true">${order.map(step => html`<span class=${step === this._step ? "current" : ""}>${this._tr(`steps.${step}`)}</span>`)}</div>`;
  }

  _renderEcosystem() {
    const presets = this._presets.length ? this._presets : PRESET_ORDER.map(id => ({ id }));
    const preset = this._preset;
    const ready = this._ready();
    return html`
      ${this._renderReadiness()}
      <p class="preset-desc">${this._tr("ecosystemIntro")}</p>
      <div class="preset-grid" role="group" aria-label=${this._tr("steps.ecosystem")}>
        ${presets.map(item => html`<button type="button" class="preset-card" aria-pressed=${preset === item.id ? "true" : "false"} @click=${() => { this._preset = item.id; this._error = null; }}>
          <ha-icon icon=${PRESET_ICONS[item.id] || "mdi:message-text-outline"}></ha-icon>
          <span class="preset-name">${this._tr(`presets.${item.id}.name`)}</span>
          <span class="preset-desc">${this._tr(`presets.${item.id}.description`)}</span>
        </button>`)}
      </div>
      ${preset === "zigbee2mqtt" ? html`<rubise-textfield label=${this._tr("fields.baseTopic")} helper=${this._tr("fields.baseTopicHelp")} .value=${this._baseTopic} @input=${event => { this._baseTopic = event.target.value; }}></rubise-textfield>` : ""}
      ${preset === "generic" ? html`<rubise-textfield label=${this._tr("fields.learnTopic")} helper=${this._tr("fields.learnTopicHelp")} .value=${this._topic} @input=${event => { this._topic = event.target.value; }}></rubise-textfield>` : ""}
      <div class="dialog-actions">
        <button type="button" class="link-button" @click=${this._advanced}>${this._tr("actions.advanced")}</button>
        ${preset === "zigbee2mqtt" ? html`<rubise-button outlined ?disabled=${this._busy || !ready} @click=${this._openImport}>${this._tr("actions.importDevices")}</rubise-button>` : ""}
        <rubise-button raised ?disabled=${this._busy || !ready || (preset === "generic" && !this._topic.trim())} @click=${this._startLearning}>${this._tr("actions.listen")}</rubise-button>
      </div>`;
  }

  _renderReadiness() {
    const checks = this._readinessChecks();
    if (checks.every(check => check.ok)) {
      return html`<div class="listen-head"><ha-icon class="ok" icon="mdi:check-circle"></ha-icon><span class="preset-desc">${this._tr("readiness.allReady")}</span></div>`;
    }
    const firstFailing = checks.find(check => !check.ok)?.key;
    return html`
      <ha-alert alert-type="warning">${this._tr(`readiness.blocked.${firstFailing}`)}</ha-alert>
      <ul class="checklist" aria-label=${this._tr("readiness.title")}>
        ${checks.map(check => html`<li>
          <ha-icon class=${check.ok ? "ok" : "bad"} icon=${check.ok ? "mdi:check-circle" : "mdi:alert-circle-outline"}></ha-icon>
          <span>
            <span class="check-label">${this._tr(`readiness.${check.key}.label`)}</span>
            ${check.ok ? "" : html`<span class="check-help">${this._tr(`readiness.${check.key}.help`)}</span>`}
          </span>
          ${check.ok ? html`<span></span>` : this._renderReadinessFix(check.key)}
        </li>`)}
      </ul>`;
  }

  _renderReadinessFix(key) {
    if (key === "input") {
      return html`<rubise-button outlined @click=${this._turnOnInput}>${this._tr("actions.turnOnInput")}</rubise-button>`;
    }
    const href = key === "haMqtt" ? "/config/integrations/dashboard/add?domain=mqtt" : "/config/integrations/integration/mqtt";
    return html`<a class="link-button" href=${href} target="_top">${this._tr(`readiness.${key}.fix`)}</a>`;
  }

  _renderListen() {
    const learning = this._learning ?? {};
    const candidates = this._candidates();
    return html`
      <div class="listen-head">
        ${learning.active ? html`<span class="pulse" aria-hidden="true"></span>` : ""}
        <strong>${learning.active ? this._tr("listening", { seconds: learning.remaining_seconds ?? 0 }) : this._tr("listenEnded")}</strong>
      </div>
      <ha-alert alert-type="info">${this._tr(`triggerNow.${this._preset}`)}</ha-alert>
      ${candidates.length ? html`<div role="list">${candidates.map((candidate, index) => html`
        <button type="button" role="listitem" class="candidate ${index === 0 && candidate.changed ? "best" : ""}" @click=${() => this._selectCandidate(candidate)}>
          <span>
            <span class="candidate-name">${candidate.id_value ? this._tr("codeLabel", { code: candidate.id_value }) : candidate.device}</span>
            <span class="technical">${candidate.topic}</span>
            <span class="technical">${candidate.preview}</span>
          </span>
          <span class="badges">
            ${index === 0 && candidate.changed ? html`<span class="badge good">${this._tr("badges.likely")}</span>` : ""}
            ${candidate.proposal?.confirmed ? html`<span class="badge good">${this._tr("badges.bothStates")}</span>` : ""}
            <span class="badge">${this._tr("badges.messages", { count: candidate.live_count })}</span>
          </span>
        </button>`)}</div>` : html`<p class="preset-desc">${learning.active ? this._tr("waiting") : this._tr("nothingHeard")}</p>`}
      <div class="dialog-actions">
        <rubise-button @click=${() => { this._stopLearning(); this._step = "ecosystem"; }}>${this._tr("actions.back")}</rubise-button>
        ${learning.active ? html`<rubise-button outlined @click=${this._stopLearning}>${this._tr("actions.stop")}</rubise-button>`
          : html`<rubise-button outlined ?disabled=${this._busy} @click=${this._startLearning}>${this._tr("actions.listenAgain")}</rubise-button>`}
      </div>`;
  }

  _renderConfirm() {
    const proposal = this._proposal;
    const candidate = this._selectedCandidate();
    if (!proposal || !candidate) return html`<p>${this._tr("waiting")}</p>`;
    const stateful = STATEFUL_TYPES.has(this._sensorType);
    const confirmed = Boolean(proposal.confirmed);
    const [activeLabel, inactiveLabel] = this._valueLabels(this._sensorType);
    return html`
      <dl>
        <dt>${this._tr("fields.device")}</dt><dd>${candidate.device}</dd>
        <dt>${this._tr("fields.topic")}</dt><dd class="technical">${proposal.topic}</dd>
        ${proposal.json_state_path ? html`<dt>${this._tr("fields.stateField")}</dt><dd class="technical">${proposal.json_state_path}</dd>` : ""}
        ${proposal.match_sensor_id ? html`<dt>${this._tr("fields.code")}</dt><dd class="technical">${[].concat(proposal.match_sensor_id).join(", ")}</dd>` : ""}
      </dl>
      <label class="field-label">${this._tr("fields.sensorType")}
        <select class="ha-select" .value=${this._sensorType} @change=${event => { this._sensorType = event.target.value; }}>
          ${SENSOR_TYPE_VALUES.map(type => html`<option value=${type} ?selected=${this._sensorType === type}>${formatSensorType(type, this.t)}</option>`)}
        </select>
      </label>
      <div class="values">
        <div class="value-box"><strong>${activeLabel}</strong><span class="technical">${(proposal.active_values || []).join(", ") || "—"}</span></div>
        <div class="value-box"><strong>${inactiveLabel}</strong><span class="technical">${(proposal.inactive_values || []).join(", ") || (proposal.event_only ? this._tr("autoClears", { seconds: proposal.auto_clear_seconds || 0 }) : "—")}</span></div>
      </div>
      ${proposal.event_only && proposal.next_code && !this._paired ? html`<ha-alert alert-type="info">
        ${this._tr("secondCode", { code: proposal.next_code })}
        <rubise-button slot="action" @click=${this._usePairedCode}>${this._tr("actions.useSecondCode")}</rubise-button>
      </ha-alert>` : ""}
      ${stateful && !proposal.event_only ? (confirmed
        ? html`<ha-alert alert-type="success">${this._tr("confirmed")}</ha-alert>`
        : html`<ha-alert alert-type="info">${this._tr("doOpposite")}</ha-alert>`) : ""}
      ${(proposal.inactive_values || []).length ? html`<button type="button" class="link-button" @click=${this._toggleSwap}>${this._tr("actions.swap")}</button>` : ""}
      ${stateful && !confirmed && !proposal.event_only ? html`<p class="preset-desc">${this._tr("unconfirmedNote")}</p>` : ""}
      <div class="dialog-actions">
        <rubise-button @click=${() => { this._step = "listen"; }}>${this._tr("actions.back")}</rubise-button>
        <rubise-button raised ?disabled=${!(proposal.active_values || []).length} @click=${this._toProtect}>${this._tr("actions.next")}</rubise-button>
      </div>`;
  }

  _valueLabels(type) {
    if (["door", "window", "contact"].includes(type)) return [this._tr("values.open"), this._tr("values.closed")];
    if (type === "water") return [this._tr("values.wet"), this._tr("values.dry")];
    if (["smoke", "co", "vibration"].includes(type)) return [this._tr("values.detected"), this._tr("values.clear")];
    return [this._tr("values.active"), this._tr("values.inactive")];
  }

  _renderProtect() {
    const target = this._alertTarget();
    const hazard = isHazardType(this._sensorType);
    return html`
      <p class="preset-desc">${this._tr(hazard ? "protect.introHazard" : "protect.intro")}</p>
      <div class="placement-list" role="radiogroup" aria-label=${this._tr("steps.protect")}>
        ${this._placementOptions().map(option => html`
          <button type="button" role="radio" class="placement-card ${option.key === "none" ? "warn-card" : ""}"
            aria-pressed=${this._placement === option.key ? "true" : "false"}
            aria-checked=${this._placement === option.key ? "true" : "false"}
            @click=${() => { this._placement = option.key; }}>
            <span class="preset-name">${option.label}${placementKey(suggestedPlacement(this.config, this._sensorType)) === option.key ? html` <span class="badge good">${this._tr("protect.suggested")}</span>` : ""}</span>
            <span class="preset-desc">${option.key === "notify"
              ? this._tr("protect.notifyHelp", { group: target.label })
              : option.key === "none" ? this._tr("protect.noneHelp") : this._placementSummary(option.key)}</span>
          </button>`)}
      </div>
      ${this._placement === "notify" && target.empty ? html`<ha-alert alert-type="warning">${this._tr("protect.noTargets", { group: target.label })}</ha-alert>` : ""}
      ${this._placement === "none" ? html`<ha-alert alert-type="warning">${this._tr("protect.noneWarning", { summary: this._placementSummary("none") })}</ha-alert>` : ""}
      <div class="dialog-actions">
        <rubise-button @click=${() => { this._step = "confirm"; }}>${this._tr("actions.back")}</rubise-button>
        <rubise-button raised @click=${this._toDetails}>${this._tr("actions.next")}</rubise-button>
      </div>`;
  }

  _renderDetails() {
    const proposal = this._proposal ?? {};
    const skippedProtect = !typeCanTriggerAlarm(this._sensorType) && !isHazardType(this._sensorType);
    return html`
      <rubise-textfield label=${this._tr("fields.name")} .value=${this._name} @input=${event => { this._name = event.target.value; }}></rubise-textfield>
      <dl>
        <dt>${this._tr("fields.sensorType")}</dt><dd>${formatSensorType(this._sensorType, this.t)}</dd>
        <dt>${this._tr("fields.protection")}</dt><dd>${skippedProtect ? this._tr("protect.noAlarmType") : this._placementLabel(this._placement)}</dd>
        <dt>${this._tr("fields.health")}</dt><dd>${this._healthSummary(proposal)}</dd>
      </dl>
      <details class="advanced" ?open=${this._showSensorId} @toggle=${event => { this._showSensorId = event.target.open; }}>
        <summary>${this._tr("fields.advanced")}</summary>
        <rubise-textfield label=${this._tr("fields.sensorId")} helper=${this._tr("fields.sensorIdHelp")} .value=${this._sensorId} @input=${event => { this._sensorId = event.target.value; }}></rubise-textfield>
        <dl><dt>${this._tr("fields.topic")}</dt><dd class="technical">${proposal.topic}</dd></dl>
      </details>
      ${this._mqttInputReady() ? "" : html`<ha-alert alert-type="info">${this._tr("willTurnOnInput")}</ha-alert>`}
      <div class="dialog-actions">
        <rubise-button @click=${() => { this._step = skippedProtect ? "confirm" : "protect"; }}>${this._tr("actions.back")}</rubise-button>
        <rubise-button raised ?disabled=${this._busy} @click=${this._saveLearned}>${this._busy ? this._tr("actions.saving") : this._tr("actions.add")}</rubise-button>
      </div>`;
  }

  _healthSummary(proposal) {
    const parts = [];
    if (proposal.availability) parts.push(this._tr("healthParts.availability"));
    if (proposal.battery_path || proposal.battery_low_path || proposal.battery_ok_path) parts.push(this._tr("healthParts.battery"));
    if (proposal.tamper_path) parts.push(this._tr("healthParts.tamper"));
    if (proposal.signal_path) parts.push(this._tr("healthParts.signal"));
    return parts.length ? parts.join(", ") : this._tr("healthParts.none");
  }

  _renderImport() {
    const devices = this._devices;
    return html`
      ${this._mqttInputReady() ? "" : html`<ha-alert alert-type="info">${this._tr("willTurnOnInput")}</ha-alert>`}
      ${devices === null ? html`<p class="preset-desc">${this._tr("loadingDevices")}</p>` : devices.length === 0 ? html`<p class="preset-desc">${this._tr("noDevices")}</p>` : html`
        <p class="preset-desc">${this._tr("importIntro")}</p>
        <div>${devices.map(device => html`<label class="device-row">
          <input type="checkbox" .checked=${this._selectedDevices.has(device.friendly_name)} ?disabled=${device.already_bound}
            @change=${event => this._toggleDevice(device.friendly_name, event.target.checked)}>
          <span>
            <span class="candidate-name">${device.friendly_name}</span>
            <span class="preset-desc">${formatSensorType(device.sensor_type, this.t)}${device.model ? ` · ${device.vendor ? `${device.vendor} ` : ""}${device.model}` : ""}</span>
            ${device.already_bound ? html`<span class="badge">${this._tr("badges.alreadyAdded")}</span>` : typeCanTriggerAlarm(device.sensor_type) || isHazardType(device.sensor_type) ? html`
              <select class="ha-select" aria-label=${this._tr("steps.protect")} .value=${this._importPlacements[device.friendly_name] ?? "none"}
                @change=${event => { this._importPlacements = { ...this._importPlacements, [device.friendly_name]: event.target.value }; }}>
                ${this._placementOptions().map(option => html`<option value=${option.key} ?selected=${(this._importPlacements[device.friendly_name] ?? "none") === option.key}>${option.label}</option>`)}
              </select>` : html`<span class="preset-desc">${this._tr("protect.noAlarmType")}</span>`}
          </span>
        </label>`)}</div>`}
      <div class="dialog-actions">
        <rubise-button @click=${() => { this._step = "ecosystem"; }}>${this._tr("actions.back")}</rubise-button>
        <rubise-button outlined ?disabled=${this._busy} @click=${this._openImport}>${this._tr("actions.refresh")}</rubise-button>
        <rubise-button raised ?disabled=${this._busy || !this._selectedDevices.size} @click=${this._saveImport}>${this._busy ? this._tr("actions.saving") : this._tr("actions.importSelected", { count: this._selectedDevices.size })}</rubise-button>
      </div>`;
  }

  _policyLines(sensor) {
    if (sensor.placement === "notify") return [this._tr("test.policyNotify", { group: this._alertTarget().label })];
    if (!typeCanTriggerAlarm(sensor.sensor_type)) return [this._tr("protect.noAlarmType")];
    const entries = placementModePolicy(this.config, placementFromKey(sensor.placement), sensor.sensor_id);
    const lines = entries.filter(entry => entry.active).map(entry => entry.delay > 0
      ? this._tr("test.policyDelay", { mode: this._modeLabel(entry.modeKey), seconds: entry.delay })
      : this._tr("test.policyInstant", { mode: this._modeLabel(entry.modeKey) }));
    const off = entries.filter(entry => !entry.active).map(entry => this._modeLabel(entry.modeKey));
    if (off.length) lines.push(this._tr("test.policyOff", { modes: off.join(", ") }));
    return lines;
  }

  _renderTest() {
    const sensors = this._createdSensors ?? [];
    const warnings = this._saveResult?.warnings ?? [];
    const single = sensors.length === 1 ? sensors[0] : null;
    return html`
      <ha-alert alert-type="success">${this._tr("done", { count: this._created.length })}</ha-alert>
      ${this._saveResult?.sensor_alerts_enabled ? html`<ha-alert alert-type="info">${this._tr("test.sensorAlertsOn")}</ha-alert>` : ""}
      ${warnings.includes("notification_targets_empty") ? html`<ha-alert alert-type="warning">${this._tr("protect.noTargets", { group: this._alertTarget().label })}</ha-alert>` : ""}
      <p class="preset-desc">${this._tr(single ? `test.trigger.${STATEFUL_TYPES.has(single.sensor_type) ? "stateful" : "moment"}` : "test.triggerMany")}</p>
      <div>${sensors.map(sensor => {
        const health = this._testHealth[sensor.sensor_id];
        const seen = this._seenAfterSave(health);
        return html`<div class="test-row">
          ${seen ? html`<ha-icon class="ok" icon="mdi:check-circle"></ha-icon>` : html`<span class="pulse" aria-hidden="true"></span>`}
          <span>
            <span class="candidate-name">${sensor.sensor_name}</span>
            <span class="preset-desc">${seen
              ? this._tr("test.received", { state: health.live_state ? this._stateLabel(health.live_state) : this._tr("test.message") })
              : this._tr("test.waiting")}</span>
          </span>
        </div>`;
      })}</div>
      ${single ? html`<ul class="policy-lines">${this._policyLines(single).map(line => html`<li>${line}</li>`)}</ul>` : ""}
      <div class="dialog-actions">
        <rubise-button outlined @click=${this._walkTest}>${this._tr("actions.walkTest")}</rubise-button>
        <rubise-button outlined @click=${() => { const keep = this._preset; this._stopPolling(); this._reset(); this._preset = keep; this._loadPresets(); this._startReadinessPolling(); }}>${this._tr("actions.addAnother")}</rubise-button>
        <rubise-button raised @click=${this._close}>${this._tr("actions.finish")}</rubise-button>
      </div>`;
  }

  _stateLabel(state) {
    const key = String(state || "").toLowerCase();
    const known = { open: "open", closed: "closed", wet: "wet", dry: "dry", detected: "detected", clear: "clear", active: "active", inactive: "inactive" };
    return known[key] ? this._tr(`values.${known[key]}`) : String(state);
  }

  render() {
    if (!this.open) return html``;
    const body = {
      ecosystem: () => this._renderEcosystem(),
      listen: () => this._renderListen(),
      confirm: () => this._renderConfirm(),
      protect: () => this._renderProtect(),
      details: () => this._renderDetails(),
      import: () => this._renderImport(),
      test: () => this._renderTest(),
    }[this._step] ?? (() => this._renderEcosystem());
    return html`
      <rubise-dialog open icon="mdi:message-text-outline" heading=${this._tr("title")} @closed=${this._close}>
        <div class="wizard">
          ${this._renderSteps()}
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          ${body()}
        </div>
      </rubise-dialog>`;
  }
}

if (!customElements.get("rubise-mqtt-sensor-wizard")) {
  customElements.define("rubise-mqtt-sensor-wizard", RubiseMqttSensorWizard);
}
