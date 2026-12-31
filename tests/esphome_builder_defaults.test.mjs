import assert from "node:assert/strict";
import test from "node:test";

const registry = new Map();

class FakeLitElement extends EventTarget {
  constructor() {
    super();
    this.isConnected = true;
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

globalThis.HTMLElement = class extends EventTarget {};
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
  addEventListener() {},
  removeEventListener() {},
};

await import("../custom_components/home_alarm/www/home_alarm/components/esphome_builder.js?builder-defaults-test=1");
const Builder = registry.get("ha-alarm-esphome-builder");

const slots = sensors => {
  const builder = new Builder();
  builder.t = key => key;
  builder._data = { modules: [], managed_sensors: sensors, state_checker: { managed_sensors: sensors } };
  const { config } = builder._defaultModule("state_checker");
  return [config.led_count, config.led_slots.slice(0, config.led_count).map(slot => slot.managed_sensor_id), config.led_slots.length];
};

test("a new State Checker starts with one LED slot per sensor, already assigned", () => {
  assert.deepEqual(slots([
    { sensor_id: "door" }, { sensor_id: "old", enabled: false }, { sensor_id: "window" },
  ]), [2, ["door", "window"], 14]);
});

test("it has at least one slot and at most fourteen", () => {
  assert.deepEqual(slots([]), [1, [""], 14]);
  assert.equal(slots(Array.from({ length: 40 }, (_, id) => ({ sensor_id: `s${id}` })))[0], 14);
});
