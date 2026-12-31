// The Sensors page opens the first group that has sensors, and only once.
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

await import("../custom_components/home_alarm/www/home_alarm/components/sensors.js?group-opening-test=1");

const entity = id => ({ sensor_id: id, sensor_name: id, origin: "ha_entity", bindings: [{ kind: "ha_entity_state", config: { entity_id: `binary_sensor.${id}` } }] });
const mqtt = id => ({ sensor_id: id, sensor_name: id, origin: "mqtt", bindings: [{ kind: "mqtt_state", config: { topic: `house/${id}` } }] });
const rf = id => ({ sensor_id: id, sensor_name: id, origin: "integrated_rf_bridge", bindings: [] });

const page = () => new (registry.get("ha-alarm-sensors"))();
function load(element, ...sensors) {
  element.config = { sensor_manager: { sensors: Object.fromEntries(sensors.map(sensor => [sensor.sensor_id, sensor])) } };
  element.willUpdate(new Map([["config", undefined]]));
  return [...element._expandedGroups];
}

test("an empty RF group stays closed and the first used group opens", () => {
  assert.deepEqual(load(page(), entity("door")), ["ha_entity"]);
  assert.deepEqual(load(page(), entity("door"), mqtt("leak")), ["mqtt"]);
  assert.deepEqual(load(page(), entity("door"), rf("remote")), ["integrated_rf_bridge"]);
});

test("without sensors every group is closed until some load", () => {
  const element = page();
  element.willUpdate(new Map([["config", undefined]]));
  assert.deepEqual(load(element), []);
  assert.deepEqual(load(element, entity("door")), ["ha_entity"]);
});

test("later changes never open or close a group by themselves", () => {
  const element = page();
  load(element, entity("door"));
  assert.deepEqual(load(element, entity("door"), rf("remote")), ["ha_entity"]);
  element._toggleModernGroup("ha_entity");
  assert.deepEqual(load(element, entity("door"), rf("remote")), []);
});

test("a group opened before any sensor loads is the user's choice", () => {
  const element = page();
  load(element);
  element._toggleModernGroup("custom");
  assert.deepEqual(load(element, entity("door")), ["custom"]);
});

test("a link to one sensor opens only that sensor's group", async () => {
  const element = page();
  element.config = { sensor_manager: { sensors: { door: entity("door"), leak: mqtt("leak") } } };
  element.renderRoot = { querySelectorAll: () => [] };
  await element.focusSensor({ sensorId: "door" });
  element.willUpdate(new Map([["config", undefined]]));
  assert.deepEqual([...element._expandedGroups], ["ha_entity"]);
});
