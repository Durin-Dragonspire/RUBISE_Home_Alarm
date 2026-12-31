import assert from "node:assert/strict";
import test from "node:test";

const registry = new Map();
class FakeLitElement extends EventTarget {
  requestUpdate() {}
}
globalThis.HTMLElement = FakeLitElement;
globalThis.window = {
  LitElement: FakeLitElement,
  html: (...parts) => parts,
  css: (...parts) => parts,
};
globalThis.customElements = {
  get: name => registry.get(name),
  define: (name, component) => registry.set(name, component),
};

await import("../custom_components/home_alarm/www/home_alarm/components/devices.js");
const { createTranslator } = await import("../custom_components/home_alarm/www/home_alarm/i18n/index.js");
const Devices = registry.get("ha-alarm-devices");
const text = value => JSON.stringify(value) || "";

function devices(callApi) {
  const element = new Devices();
  element.t = createTranslator("en");
  element.config = {
    notifications: { sensor_alerts: { rules: [{ id: "r1", name: "Night door" }] } },
  };
  element.hass = { callApi };
  element._lifecycleCatalog = { resources: [], counts: {} };
  return element;
}

const door = { resource_key: "alarm_sensor:door", resource_type: "alarm_sensor", resource_id: "door", name: "Door", revision: 1 };

test("restore shows what could not be put back, before and after applying", async () => {
  const results = [{
    resource_key: door.resource_key,
    action: "restore",
    conflicts: [
      { kind: "zone", owner_id: "entry", reason: "owner_missing" },
      { kind: "sensor_alert", owner_id: "r1", reason: "owner_edited_while_excluded" },
    ],
    manual_dependencies: [
      { kind: "sensor_alert", reason: "enable_sensor_before_resume" },
      { kind: "reader_authority", reason: "manual_reapproval_required" },
    ],
  }];
  const element = devices(async (_method, path) => (
    path.endsWith("/preview") ? { preview_token: "token", results } : { ok: true, results }
  ));
  await element._previewLifecycle("restore", [door]);
  const preview = text(element._renderLifecyclePreviewDialog());
  await element._applyLifecyclePreview();
  assert.equal(element._lifecyclePreview, null);
  for (const shown of [preview, text(element._renderLifecycleCenter())]) {
    assert.match(shown, /2 routes cannot be restored automatically[^"]*\(entry, Night door\)/);
    assert.match(shown, /Manual reapproval[^"]*: 1/);
  }
});

test("removing a sensor says that SOS uses it", async () => {
  for (const [action, details] of [
    ["exclude", { detached: { sos_sources: 1 } }],
    ["purge", { removed: { sos_sources: 1 } }],
  ]) {
    const element = devices(async () => ({
      preview_token: "token", results: [{ resource_key: door.resource_key, action, ...details }],
    }));
    await element._previewLifecycle(action, [door]);
    assert.match(text(element._renderLifecyclePreviewDialog()), /SOS trigger sources that use this sensor: 1/);
  }
});

test("an item without saved settings explains what to do", async () => {
  const element = devices(async () => {
    throw Object.assign(new Error("bad"), { body: { error: "lifecycle_recovery_unavailable" } });
  });
  await element._previewLifecycle("restore", [door]);
  assert.match(element._lifecycleError, /cannot be restored\. Choose “Purge”, then “Forget” under “Suppressed”/);
});
