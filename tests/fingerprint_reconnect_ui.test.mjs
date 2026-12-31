import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const source = readFileSync(new URL("../custom_components/home_alarm/www/home_alarm/components/esphome_manager.js", import.meta.url), "utf8").replace(/\r\n/g, "\n");
const method = source.slice(source.indexOf("  _deviceHealthModel(device) {"), source.indexOf("  _managedDeviceGroups(devices) {"));
const healthModel = new Function(`return ({${method}})._deviceHealthModel;`)();

function health(state, ready = false) {
  return healthModel.call({
    t: key => key,
    _deviceAvailability: () => "online",
    _needsNewFirmware: () => false,
    _readerInputs: () => ["fingerprint"],
    _fingerprintReadiness: () => ({ ready, reconnect: { state } }),
    _readerOperation: () => ({}),
    _fingerprintNeedsBuilder: () => false,
    _fingerprintPrimarySecurityAction: () => "recover",
  }, { role: "credential_reader", enabled: true });
}

test("automatic reconnection remains transport-online without offering readmission", () => {
  const result = health("reconnecting");
  assert.equal(result.availability, "online");
  assert.equal(result.busy, true);
  assert.equal(result.primarySecurityAction, undefined);
  assert.match(result.summary, /uiStates.reconnecting$/);
});

test("security intervention does not imply transport unavailability", () => {
  const result = health("intervention_required");
  assert.equal(result.availability, "online");
  assert.equal(result.primarySecurityAction, "recover");
  assert.equal(result.kind, "problem");
});

function templates(name, nextName, view, ...args) {
  const body = source.slice(source.indexOf(`  ${name}(`), source.indexOf(nextName, source.indexOf(`  ${name}(`)));
  const flatten = value => Array.isArray(value) ? value.map(flatten).join("") : String(value);
  const html = (parts, ...values) => parts.reduce(
    (text, part, index) => text + flatten(values[index - 1]) + part);
  return new Function("html", `return ({${body}}).${name};`)(html).call(view, ...args);
}

test("the purge dialog explains what happens without a security reset", () => {
  const purge = reset => templates("_renderPurgeDialog", "\n}\n", {
    t: key => key,
    _purgeDialog: { device: { label: "Hall" }, delete_all: true, reset_security: reset },
  });
  assert.match(purge(false), /purge\.keepSecurityHelp/);
  assert.doesNotMatch(purge(true), /purge\.keepSecurityHelp/);
});

test("saved slots can be managed after an unexpected inventory change", () => {
  const button = source.slice(0, source.indexOf("this._openFingerprintSlots(device, event.currentTarget)"));
  const end = button.lastIndexOf(" ? html`<rubise-button");
  const condition = button.slice(button.lastIndexOf("${", end) + 2, end);
  const allowed = new Function("protectionState", `return ${condition};`);
  assert.equal(allowed("inventory_mismatch"), true);
  assert.equal(allowed("protected_verified"), true);
  assert.equal(allowed("verification_unavailable"), false);
});

test("current readiness takes precedence over an obsolete reconnect error", () => {
  const result = health("intervention_required", true);
  assert.equal(result.kind, "ready");
  assert.equal(result.primarySecurityAction, undefined);
});
