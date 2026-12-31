import assert from "node:assert/strict";
import test from "node:test";

const registry = new Map();
globalThis.HTMLElement = class extends EventTarget {};
globalThis.window = {
  LitElement: class extends EventTarget {},
  html: (strings, ...values) => ({ strings, values }),
  css: (...values) => values,
};
globalThis.customElements = {
  get: name => registry.get(name),
  define: (name, constructor) => registry.set(name, constructor),
};
globalThis.document = { addEventListener() {}, removeEventListener() {} };

const de = (await import("../custom_components/home_alarm/www/home_alarm/i18n/de.js")).default;
await import("../custom_components/home_alarm/www/home_alarm/components/guided_test_dialog.js?credential-types=1");
const Dialog = [...registry.values()].at(-1);

test("the guided test names tags and fingerprints in the panel language", () => {
  const dialog = Object.create(Dialog.prototype);
  dialog.t = key => {
    const find = root => key.split(".").reduce((node, part) => node?.[part], root);
    return find(de) ?? find(de.panel) ?? key;
  };
  assert.equal(dialog._credentialType("fingerprint"), "Fingerabdruck");
  assert.equal(dialog._credentialType("rfid"), "RFID");
  for (const type of ["tag", "hardware_uid", "home_assistant_tag", "mqtt_uid", ""]) {
    assert.equal(dialog._credentialType(type), "Tag");
  }
});

test("sensors, states and results are named in the panel language", () => {
  const dialog = Object.create(Dialog.prototype);
  dialog.t = key => {
    const find = root => key.split(".").reduce((node, part) => node?.[part], root);
    return find(de) ?? find(de.panel) ?? key;
  };
  const text = value => Array.isArray(value) ? value.map(text).join("")
    : value?.strings ? value.strings.map((part, i) => part + text(value.values[i] ?? "")).join("")
      : typeof value === "function" ? "" : String(value ?? "");
  dialog._state = { catalog: {}, active_session: {
    name: "Test", status: "active", phases: ["walk_test"], phase: "walk_test",
    items: { hall_1: { sensor_id: "hall_1", name: "Flur", sensor_type: "pir", requires: ["activation"], observed: [], status: "waiting" },
      door_1: { sensor_id: "door_1", name: "Tür", sensor_type: "door", requires: ["open", "closed"], observed: ["open"], status: "in_progress" } },
    events: [{ type: "sensor_observed", sensor_id: "door_1", ts: "x" }],
  } };
  const shown = text(dialog._renderSession());
  assert.doesNotMatch(shown, /\bpir\b|activation|open \+ closed|Physical sensor|>[^<]*door_1/);
  assert.match(shown, /Offen|Geöffnet/i);
  // A result RUBISE produced itself keeps its English details for the export.
  const result = text(dialog._renderPhaseResult({ status: "passed", summary: "Focused live output test completed.",
    evidence: { target_id: "t1", target_name: "Sirene", ok: true } }));
  assert.match(result, /Sirene/);
  assert.doesNotMatch(result, /Focused|target id|t1/);
});

test("the session shows when it expires", () => {
  const dialog = Object.create(Dialog.prototype);
  const template = de.panel?.sensors?.guidedTest?.session.expires ?? de.sensors.guidedTest.session.expires;
  dialog.t = (key, vars) => key === "sensors.guidedTest.session.expires"
    ? template.replace(/\{\{(\w+)\}\}/g, (_, name) => vars[name] ?? "") : key;
  dialog._time = value => `at ${value}`;
  dialog._state = { active_session: {
    name: "Test", status: "active", expires_at: "18:30", items: {}, phases: ["credentials"], phase: "credentials",
  } };
  const text = value => Array.isArray(value) ? value.map(text).join("")
    : value?.strings ? value.strings.map((part, i) => part + text(value.values[i] ?? "")).join("")
      : typeof value === "function" ? "" : String(value ?? "");
  assert.match(text(dialog._renderSession()), /at 18:30/);
});
