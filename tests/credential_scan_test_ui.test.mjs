import assert from "node:assert/strict";
import test from "node:test";

const registry = new Map();
globalThis.HTMLElement = class extends EventTarget {};
globalThis.window = {
  LitElement: class extends EventTarget {
    connectedCallback() {}
    disconnectedCallback() {}
    requestUpdate() {}
  },
  html: (strings, ...values) => ({ strings, values }),
  css: (...values) => values,
};
globalThis.customElements = {
  get: name => registry.get(name),
  define: (name, constructor) => registry.set(name, constructor),
};
globalThis.document = { addEventListener() {}, removeEventListener() {} };

const en = (await import("../custom_components/home_alarm/www/home_alarm/i18n/en.js")).default;
const de = (await import("../custom_components/home_alarm/www/home_alarm/i18n/de.js")).default;
await import("../custom_components/home_alarm/www/home_alarm/components/users.js?credential-scan-test=1");
const Panel = registry.get("ha-alarm-users");

const text = value => Array.isArray(value) ? value.map(text).join("")
  : value?.strings ? value.strings.map((part, index) => part + text(value.values[index] ?? "")).join("")
    : typeof value === "function" ? "" : String(value ?? "");

function setup(t, respond) {
  t.mock.timers.enable({ apis: ["setInterval"] });
  const panel = new Panel();
  panel.t = (key, vars = {}) => {
    const find = root => key.split(".").reduce((node, part) => node?.[part], root);
    const label = find(en) ?? find(en.panel);
    return typeof label === "string" ? label.replace(/\{\{(\w+)\}\}/g, (_, name) => vars[name]) : key;
  };
  panel.config = { credential_identity: { readers: [
    { reader_id: "hall", name: "Hall", lifecycle_state: "active", source_type: "esphome" },
    { reader_id: "old", name: "Old", lifecycle_state: "removed" },
  ], identities: [] } };
  const calls = [];
  panel.hass = { callApi: async (method, path, body) => {
    calls.push({ method, path, body });
    return respond({ method, path, body });
  } };
  return { panel, calls, tick: async () => { t.mock.timers.tick(1000); await new Promise(setImmediate); } };
}

const running = { test_id: "t1", active: true, reader_id: "hall", remaining_seconds: 102, results: [] };
const stops = calls => calls.filter(call => call.body?.action === "stop").length;

test("a scan shows the person and what it would do", async t => {
  let state = running;
  const { panel, calls, tick } = setup(t, () => state);
  panel._openCredentialTestDialog();
  assert.equal(panel._credentialScanTest.reader_id, "hall");
  await panel._startCredentialScanTest();
  assert.deepEqual(calls[0].body, { action: "start", reader_id: "hall" });
  assert.match(text(panel._renderCredentialUtilityDialog()), /Time left: 1:42/);
  state = { ...running, results: [
    { recognized: true, allowed: true, user_name: "Ana", credential_label: "Key fob", credential_type: "tag", behavior: "direct_action", action: "disarm", pin_required: true, ts: "2026-01-01T00:00:00Z" },
    { recognized: true, allowed: false, reason: "temporary_access_expired", user_name: "Bob", credential_type: "fingerprint" },
    { recognized: false, allowed: false, reason: "unknown_credential", masked_value: "04••2F", credential_type: "tag" },
  ] };
  await tick();
  const shown = text(panel._renderCredentialUtilityDialog());
  assert.match(shown, /Recognized · Ana/);
  assert.match(shown, /In normal use: Disarm · Credential, then PIN/);
  assert.match(shown, /Recognized, but refused · Bob/);
  assert.match(shown, /access is not valid right now/);
  assert.match(shown, /Not recognized/);
  assert.match(shown, /04••2F/);
  assert.match(shown, /Check without scanning/);
  assert.doesNotMatch(shown, /credentialManager\.|users\.credentials/);
  panel._closeCredentialUtilityDialog();
});

test("closing the dialog or leaving the page stops the test once", async t => {
  for (const leave of ["_closeCredentialUtilityDialog", "disconnectedCallback"]) {
    const { panel, calls, tick } = setup(t, () => running);
    panel._openCredentialTestDialog();
    await panel._startCredentialScanTest();
    panel[leave]();
    panel[leave]();
    const count = calls.length;
    await tick();
    assert.equal(stops(calls), 1);
    assert.equal(calls.length, count);
    assert.equal(panel._credentialScanTest, null);
    t.mock.timers.reset();
  }
});

test("a dialog closed while starting still stops the test", async t => {
  let finish;
  const { panel, calls } = setup(t, ({ body }) => body?.action === "start" ? new Promise(resolve => { finish = resolve; }) : running);
  panel._openCredentialTestDialog();
  const starting = panel._startCredentialScanTest();
  panel._closeCredentialUtilityDialog();
  finish(running);
  await starting;
  assert.equal(stops(calls), 1);
  assert.equal(panel._credentialScanTest, null);
});

test("polling stops when the server ends the test, and refusals are explained", async t => {
  let state = running;
  const { panel, calls, tick } = setup(t, () => state);
  panel._openCredentialTestDialog();
  await panel._startCredentialScanTest();
  state = { ...running, active: false, end_reason: "alarm_not_disarmed" };
  await tick();
  const count = calls.length;
  await tick();
  assert.equal(calls.length, count);
  assert.match(text(panel._renderCredentialUtilityDialog()), /no longer disarmed/);

  panel.hass.callApi = async () => { throw { body: { error: "alarm_not_disarmed" } }; };
  await panel._startCredentialScanTest();
  assert.match(panel._credentialScanTest.error, /Disarm the alarm before/);
  panel._closeCredentialUtilityDialog();
});

test("the action a scan would do is translated", () => {
  const panel = new Panel();
  panel.t = key => key.split(".").reduce((node, part) => node?.[part], de) ?? key;
  assert.equal(panel._policyLabel("arm_away"), de.credentialManager.companion.actions.arm_away);
  assert.equal(panel._policyLabel("disarm"), de.credentialManager.companion.actions.disarm);
});
