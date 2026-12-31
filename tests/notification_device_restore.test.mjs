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

await import("../custom_components/home_alarm/www/home_alarm/panel.js");
await import("../custom_components/home_alarm/www/home_alarm/components/devices.js");
const Panel = registry.get("home-alarm-panel");
const Devices = registry.get("ha-alarm-devices");
const deviceId = "companion-phone";

function fixture(firstError) {
  const saves = [];
  const panel = new Panel();
  panel._config = {};
  panel._reloadConfigSafely = async () => panel._config;
  panel._saveConfigSection = async (item) => {
    saves.push(item);
    if (saves.length === 1) throw firstError;
    return { ok: true };
  };
  const devices = new Devices();
  devices.addEventListener("config-update", event => panel._handleConfigUpdate(event));
  devices._finishNotificationLifecycle("_notificationRestoreDialog", deviceId, {
    enabled: false,
    restored_bindings: ["alarm_triggered"],
  }, "restored");
  return { devices, saves, coordinator: panel._saveCoordinator };
}

test("Companion enable rejection keeps Turn on available for a fresh attempt", async () => {
  const error = Object.assign(new Error("rejected"), {
    status: 400,
    body: { message: "Companion registration is unavailable." },
  });
  const { devices, saves, coordinator } = fixture(error);

  devices._turnOnRestoredNotificationDevice(deviceId);
  devices._turnOnRestoredNotificationDevice(deviceId);
  assert.equal(devices._notificationLifecycleFeedback.restoredOff, true);
  assert.equal(devices._removingNotificationDevices.has(deviceId), true);
  await coordinator.flush();

  assert.equal(saves.length, 1);
  assert.equal(saves[0].section, "notification_devices");
  assert.deepEqual(saves[0].data, {
    action: "patch",
    device_id: deviceId,
    patch: { enabled: true },
  });
  assert.equal(coordinator.dirtyCount, 0);
  assert.match(devices._notificationLifecycleError, /Companion registration is unavailable/);
  assert.equal(devices._notificationLifecycleFeedback.restoredOff, true);
  assert.equal(devices._removingNotificationDevices.has(deviceId), false);

  devices._turnOnRestoredNotificationDevice(deviceId);
  await coordinator.flush();

  assert.equal(saves.length, 2);
  assert.notEqual(saves[0].operationId, saves[1].operationId);
  assert.equal(devices._notificationLifecycleFeedback.restoredOff, false);
  assert.equal(devices._notificationLifecycleFeedback.restored, 1);
  assert.equal(devices._notificationLifecycleError, null);
});

test("Companion enable with an uncertain result retries the same operation", async () => {
  const { devices, saves, coordinator } = fixture(new Error("connection lost"));

  devices._turnOnRestoredNotificationDevice(deviceId);
  await coordinator.flush();
  devices._turnOnRestoredNotificationDevice(deviceId);
  assert.equal(saves.length, 1);
  assert.equal(devices._notificationLifecycleFeedback.restoredOff, true);
  assert.equal(devices._removingNotificationDevices.has(deviceId), true);
  assert.equal(coordinator.dirtyCount, 1);

  assert.deepEqual(await coordinator.retry(), { ok: true });

  assert.equal(saves.length, 2);
  assert.equal(saves[0].operationId, saves[1].operationId);
  assert.equal(devices._notificationLifecycleFeedback.restoredOff, false);
  assert.equal(devices._removingNotificationDevices.has(deviceId), false);
});

test("discarding a pending Companion enable restores the Turn on action", async () => {
  const { devices, saves, coordinator } = fixture(new Error("connection lost"));
  devices._turnOnRestoredNotificationDevice(deviceId);
  await coordinator.flush();

  assert.deepEqual(await coordinator.resolveOperation(saves[0].operationId, false), { ok: true });
  assert.equal(devices._notificationLifecycleFeedback.restoredOff, true);
  assert.equal(devices._removingNotificationDevices.has(deviceId), false);
});
