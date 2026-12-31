// A mistyped entity ID leaves a sensor that protects nothing, so the first Save warns.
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

await import("../custom_components/home_alarm/www/home_alarm/components/sensors.js?missing-entity-test=1");

const WARNING = "sensors.bindings.entityMissing";
const ANYWAY = "notifications.messageEditor.warnings.saveAnyway";
const text = value => Array.isArray(value) ? value.map(text).join("")
  : value?.strings ? value.strings.map((part, index) => part + text(value.values[index] ?? "")).join("")
    : typeof value === "function" ? "" : String(value ?? "");

function sensors() {
  const element = new (registry.get("ha-alarm-sensors"))();
  Object.assign(element, {
    t: key => key,
    config: { sensor_manager: { sensors: {} } },
    hass: { states: { "binary_sensor.hallway_motion": { state: "off" } } },
  });
  element.saves = [];
  element._dispatch = (section, data) => element.saves.push({ section, data });
  return element;
}

const binding = { kind: "ha_entity_state", config: { entity_id: "binary_sensor.hallway_motion", active_states: ["on"] } };
function editing(entityId) {
  const element = sensors();
  element._form = { bindings: [binding] };
  element._openEditBinding(0, binding);
  element._bindingForm = { ...element._bindingForm, entity_id: entityId };
  return element;
}
const saved = element => element._form.bindings[0].config.entity_id;

test("editing a binding: a missing entity is saved only after a warning", () => {
  const element = editing("binary_sensor.halway_motion");
  assert.doesNotMatch(text(element._renderBindingDialog()), new RegExp(WARNING));
  element._saveBinding();
  assert.equal(saved(element), "binary_sensor.hallway_motion", "nothing is saved yet");
  assert.match(text(element._renderBindingDialog()), new RegExp(`${WARNING}[^]*${ANYWAY}`));
  element._saveBinding();
  assert.equal(saved(element), "binary_sensor.halway_motion");
  assert.equal(element._bindingDialog, null);
});

test("correcting the typing mistake removes the warning, and another one warns again", () => {
  const element = editing("binary_sensor.halway_motion");
  element._saveBinding();
  element._bindingForm = { ...element._bindingForm, entity_id: "binary_sensor.hallway_motoin" };
  assert.doesNotMatch(text(element._renderBindingDialog()), new RegExp(`${WARNING}|${ANYWAY}`));
  element._saveBinding();
  assert.equal(saved(element), "binary_sensor.hallway_motion");
  element._bindingForm = { ...element._bindingForm, entity_id: " binary_sensor.hallway_motion " };
  element._saveBinding();
  assert.equal(saved(element), "binary_sensor.hallway_motion");
  assert.equal(element._bindingDialog, null, "an entity that exists is saved at once");
});

test("a warning from an earlier dialog doesn't count for the next one", () => {
  const element = editing("binary_sensor.halway_motion");
  element._saveBinding();
  element._closeBindingDialog();
  element._openAddBinding();
  element._bindingForm = { ...element._bindingForm, entity_id: "binary_sensor.halway_motion" };
  element._saveBinding();
  assert.equal(element._form.bindings.length, 1);
  assert.match(text(element._renderBindingDialog()), new RegExp(WARNING));
});

test("adding a sensor by entity ID warns in the same way", () => {
  const element = sensors();
  element._openAdd("ha_entity", { sensor_id: "hall_ext", sensor_name: "Hall" });
  element._form = { ...element._form, ha_entity_id: "binary_sensor.halway_motion" };
  element._saveAdd();
  assert.equal(element.saves.length, 0);
  assert.match(text(element._renderAddDialog()), new RegExp(`${WARNING}[^]*${ANYWAY}`));
  element._saveAdd();
  assert.equal(element.saves[0].data.bindings[0].config.entity_id, "binary_sensor.halway_motion");
});

test("without Home Assistant's list of entities there is no warning", () => {
  const element = editing("binary_sensor.other");
  element.hass = null;
  element._saveBinding();
  assert.equal(saved(element), "binary_sensor.other");
});
