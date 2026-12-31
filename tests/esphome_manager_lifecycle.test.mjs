import assert from "node:assert/strict";
import test from "node:test";
import { createTranslator } from "../custom_components/home_alarm/www/home_alarm/i18n/index.js";

const registry = new Map();

class FakeLitElement extends EventTarget {
  constructor() {
    super();
    this.isConnected = true;
    this.renderRoot = null;
    this.updateComplete = Promise.resolve();
  }

  connectedCallback() {
    this.isConnected = true;
  }

  disconnectedCallback() {
    this.isConnected = false;
  }

  requestUpdate() {}
}

globalThis.window = {
  LitElement: FakeLitElement,
  html: (...values) => values,
  css: (...values) => values,
};
globalThis.customElements = {
  get: name => registry.get(name),
  define: (name, constructor) => registry.set(name, constructor),
};
globalThis.document = {
  activeElement: null,
  addEventListener() {},
  removeEventListener() {},
};
globalThis.confirm = () => true;

await import("../custom_components/home_alarm/www/home_alarm/components/esphome_manager.js?lifecycle-test=1");
const Panel = registry.get("ha-alarm-esphome-manager");

test("manual device registration uses the translated Relay label", () => {
  const panel = new Panel();
  panel.t = createTranslator("en", "panel");
  panel._openManual();
  const [strings, ...values] = panel._renderDeviceDialog();
  const relayOption = strings.findIndex(text => text.endsWith('<option value="relay">'));
  assert.notEqual(relayOption, -1);
  assert.equal(values[relayOption], "Relay");
});

test("manager loading survives HA churn and invalidates detached responses", async () => {
  const originalSetInterval = globalThis.setInterval;
  const originalClearInterval = globalThis.clearInterval;
  globalThis.setInterval = () => 1;
  globalThis.clearInterval = () => {};

  try {
    const panel = new Panel();
    let resolveOld;
    const oldHass = {
      connected: true,
      callApi: () => new Promise(resolve => { resolveOld = resolve; }),
    };
    const replacementHass = {
      connected: true,
      callApi: async () => ({ devices: { replacement: {} } }),
    };

    panel.hass = oldHass;
    panel.connectedCallback();
    panel.hass = replacementHass;
    resolveOld({ devices: { accepted_during_hass_churn: {} } });
    await panel._managerLoadPromise;
    assert.ok(panel._manager.devices.accepted_during_hass_churn);

    let resolveDetached;
    panel.hass = {
      connected: true,
      callApi: () => new Promise(resolve => { resolveDetached = resolve; }),
    };
    const detachedLoad = panel._loadManager();
    panel.disconnectedCallback();
    panel.hass = replacementHass;
    panel.connectedCallback();
    await panel._managerLoadPromise;
    resolveDetached({ devices: { stale_detached: {} } });
    await detachedLoad;

    assert.ok(panel._manager.devices.replacement);
    assert.equal(panel._manager.devices.stale_detached, undefined);
    panel.disconnectedCallback();
  } finally {
    globalThis.setInterval = originalSetInterval;
    globalThis.clearInterval = originalClearInterval;
  }
});

const outdatedPanel = (role, extra = {}) => {
  const panel = new Panel();
  panel.t = key => key;
  panel._panelConnected = true;
  panel.hass = { states: { "button.hall_reboot": { state: "2026-12-30T10:00:00+00:00" } } };
  const device = {
    managed_id: "m1", role, enabled: true, esphome_node_name: "hall",
    entity_ids: ["button.hall_reboot"], ...extra,
  };
  return { panel, device };
};

test("every role shows that it needs new firmware and offers the button", () => {
  for (const role of ["relay", "state_checker", "alarm_panel", "credential_reader"]) {
    const { panel, device } = outdatedPanel(role);
    panel._manager = { connection_diagnostics: { m1: {
      connection_state: "firmware_outdated", availability: "unavailable",
      observed_firmware: { project_name: "rubise.home_alarm_x", project_version: "v4.1" },
    } } };
    const health = panel._deviceHealthModel(device);
    assert.equal(health.kind, "problem", role);
    assert.equal(health.availability, "unavailable", role);
    assert.equal(health.primaryAction, "firmware_builder", role);
    assert.equal(health.summary, "esphome.manager.relay.health.firmwareUpdateRequired", role);
    const drawer = JSON.stringify(panel._renderDrawerDiagnostics(device));
    assert.match(drawer, /firmwareUpdateRequired/, role);
    assert.match(drawer, /v4\.1/, role);
    device.enabled = false;
    assert.notEqual(panel._deviceHealthModel(device).primaryAction, "firmware_builder", role);
  }
});

test("an answering entity never shows a device as online", () => {
  for (const role of ["relay", "state_checker", "alarm_panel", "credential_reader"]) {
    const { panel, device } = outdatedPanel(role);
    panel._manager = {};
    assert.equal(panel._deviceAvailability(device), "waiting", role);
    if (role === "relay") continue; // a relay's own report decides
    panel.hass.states["button.hall_reboot"].state = "unavailable";
    assert.equal(panel._deviceAvailability(device), "unavailable", role);
  }
});

test("the firmware button opens the device's own file", async () => {
  const { panel, device } = outdatedPanel("alarm_panel", { builder_module_id: "module-1" });
  const opened = [];
  panel._manager = {};
  panel.renderRoot = { querySelector: () => ({
    openFirmwareWorkflow: async workflow => { opened.push(workflow); return true; },
  }) };
  assert.equal(await panel._openDeviceBuilder(device), true);
  assert.equal(panel._section, "builder");
  assert.deepEqual(opened, [{ builder_module_id: "module-1", node_name: "hall" }]);
});

test("the builder finds the file by its ID, or by the device's name", async () => {
  await import("../custom_components/home_alarm/www/home_alarm/components/esphome_builder.js?lifecycle-test=1");
  const Builder = registry.get("ha-alarm-esphome-builder");
  const open = async workflow => {
    const builder = new Builder();
    builder.t = key => key;
    builder._data = { modules: [
      { id: "a", type: "relay", config: { device_slug: "attic" } },
      { id: "b", type: "alarm_panel", config: { device_slug: "hall-panel" } },
    ] };
    builder._validateModule = async () => {};
    return [await builder.openFirmwareWorkflow(workflow), builder._selectedId];
  };
  assert.deepEqual(await open({ builder_module_id: "a", node_name: "hall_panel" }), [true, "a"]);
  assert.deepEqual(await open({ node_name: "hall_panel" }), [true, "b"]);
  assert.deepEqual(await open({ builder_module_id: "gone", node_name: "attic" }), [true, "a"]);
  assert.deepEqual(await open({ node_name: "handmade" }), [false, null]);
});
