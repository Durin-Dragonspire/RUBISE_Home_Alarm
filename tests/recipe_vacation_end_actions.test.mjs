// A light with an on and an off time is enough: the server adds the "off" itself
// when the record has no end actions. What it can't undo needs one, said in words.
import assert from "node:assert/strict";
import test from "node:test";

const registry = new Map();
globalThis.HTMLElement = class extends EventTarget {};
globalThis.CustomEvent ??= class extends Event {
  constructor(type, options = {}) { super(type, options); this.detail = options.detail; }
};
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

await import("../custom_components/home_alarm/www/home_alarm/components/recipes.js?vacation-end-test=1");
await import("../custom_components/home_alarm/www/home_alarm/components/sensors.js?vacation-end-test=1");

const NO_END = "recipes.issues.no_end_action";
const device = (entity_id, service = "turn_on") => ({ ui_type: "device", type: "service", entity_id, service });

function save(form) {
  const element = new (registry.get("ha-alarm-recipes"))();
  const saved = [];
  Object.assign(element, {
    t: key => key,
    config: {
      sensor_manager: {
        action_targets: ["light.porch", "scene.evening", "lock.door"].map(id => ({ id, entity_id: id })),
      },
    },
    hass: { states: {} },
    _saveRecipeRecord: (_collection, record) => saved.push(record),
  });
  element._openAddSchedule();
  Object.assign(element._form, { name: "Porch light" }, form);
  element._saveSchedule();
  return { record: saved[0], error: element._error };
}

test("a light without end actions leaves them to the server", () => {
  const { record, error } = save({ actions: [device("light.porch")] });
  assert.equal(error, null);
  assert.equal(record.end_time, "23:00");
  assert.equal("end_actions" in record, false);
});

test("what can't be switched back asks for an end action", () => {
  for (const action of [
    { ui_type: "scene_script", type: "service", entity_id: "scene.evening" },
    device("light.porch", "toggle"),
    device("lock.door", "lock"),
    { ui_type: "event", type: "event", event_type: "evening", event_data: "{}" },
  ]) {
    const { record, error } = save({ actions: [action] });
    assert.equal(record, undefined, action.entity_id);
    assert.equal(error, NO_END);
  }
});

test("own end actions and a schedule without an end stay as they are", () => {
  const own = save({ actions: [device("scene.evening")], end_actions: [device("light.porch", "turn_off")] });
  assert.equal(own.record.end_actions[0].service, "turn_off");
  const open = save({ actions: [device("lock.door", "lock")], end_time: "" });
  assert.equal(open.record.end_time, null);
  assert.deepEqual(open.record.end_actions, []);
});

test("saving a sensor that somebody else deleted says so in words", () => {
  const element = new (registry.get("ha-alarm-sensors"))();
  element.t = key => key;
  assert.equal(element._saveErrorText({ body: { error: "sensor_not_found" } }), "devices.errors.sensorNotFound");
  assert.equal(element._saveErrorText({ body: { error: "Another reason" } }), "Another reason");
  assert.equal(element._saveErrorText({}), "errors.saveFailed");
});
