// A reaction may only drive registered devices. The dialog registers one on
// the spot instead of saving a reaction that would stay silent.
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

await import("../custom_components/home_alarm/www/home_alarm/components/recipes.js?unregistered-test=1");

function make(targets = [], api = async () => ({ ok: true })) {
  const element = new (registry.get("ha-alarm-recipes"))();
  const calls = [];
  Object.assign(element, {
    t: key => key,
    config: { sensor_manager: { action_targets: targets } },
    hass: {
      states: {
        "switch.siren": { state: "off", attributes: { friendly_name: "Hallway siren" } },
        "scene.evening": { state: "x", attributes: {} },
      },
      callApi: async (method, path, body) => { calls.push({ method, path, body }); return api(); },
    },
  });
  return { element, calls };
}
const siren = extra => ({ ui_type: "device", type: "service", entity_id: "switch.siren", service: "turn_on", ...extra });

test("an action on an unregistered device cannot be saved", () => {
  const { element } = make();
  assert.equal(element._validateActionList([siren()]), "recipes.results.action_target_not_registered");
  assert.equal(element._validateActionList([siren({ entity_id: "not an entity" })]), "recipes.actions.entityNotFound");
  assert.equal(
    element._validateActionList([{ ui_type: "scene_script", type: "service", entity_id: "scene.evening" }]),
    "recipes.results.action_target_not_registered",
  );
  // A Home Assistant service call has its own confirmation and stays possible.
  assert.equal(element._validateActionList([{ ui_type: "ha_service", type: "service", service_name: "switch.turn_on", entity_id: "switch.siren", params_text: "{}" }]), null);
});

test("a registered device can be saved, by entity or by its target", () => {
  const { element } = make([{ id: "t1", entity_id: "switch.siren" }]);
  assert.equal(element._validateActionList([siren()]), null);
  assert.equal(element._validateActionList([siren({ target_id: "t1" })]), null);
  assert.equal(element._renderUnregisteredTarget(siren()), "");
});

test("the dialog registers the device, and Save then works", async () => {
  const { element, calls } = make();
  let reloads = 0;
  element.addEventListener("reload-config", () => { reloads += 1; });
  assert.notEqual(element._renderUnregisteredTarget(siren()), "");
  await element._registerActionTarget("switch.siren");
  assert.equal(calls[0].path, "home_alarm/device_capabilities/register_target");
  assert.deepEqual(
    [calls[0].body.entity_id, calls[0].body.friendly_name, calls[0].body.domain],
    ["switch.siren", "Hallway siren", "switch"],
  );
  assert.equal(reloads, 1);
  assert.equal(element._validateActionList([siren()]), null);
});

test("a failed registration is shown and Save stays refused", async () => {
  const { element, calls } = make([], async () => { throw { body: { message: "No room" } }; });
  await element._registerActionTarget("switch.siren");
  await element._registerActionTarget("switch.siren");
  assert.ok(calls[0].body.id);
  assert.equal(calls[0].body.id, calls[1].body.id); // A retry adds no twin.
  assert.equal(element._error, "No room");
  assert.equal(element._validateActionList([siren()]), "recipes.results.action_target_not_registered");
});
