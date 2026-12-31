// Adding a Home Assistant sensor asks what it protects; Zones assigns directly.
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

await import("../custom_components/home_alarm/www/home_alarm/components/devices.js?protection-test=1");
await import("../custom_components/home_alarm/www/home_alarm/components/zones.js?protection-test=1");

const config = () => ({
  zones: {
    entrance: { name: "Entrance", sensors: [] },
    perimeter: { name: "Perimeter", sensors: ["old_window"] },
    interior: { name: "Interior", sensors: [] },
  },
  modes: { armed_away: { enabled: true, trigger_type: "entry", entry_delay: 60 } },
  sensor_manager: { sensors: { front_door_ext: { sensor_id: "front_door_ext", sensor_name: "Front door" } } },
});

function make(tag, extra = {}) {
  const element = new (registry.get(tag))();
  Object.assign(element, { t: key => key, config: config(), hass: { states: {} } }, extra);
  element.saves = [];
  element._dispatch = (section, data, options) => element.saves.push({ section, data, options });
  return element;
}

const openBind = (entity, extra) => {
  const devices = make("ha-alarm-devices", extra);
  devices._openBind(entity);
  return devices;
};
const text = value => Array.isArray(value) ? value.map(text).join("")
  : value?.strings ? value.strings.map((part, index) => part + text(value.values[index] ?? "")).join("")
    : typeof value === "function" ? "" : String(value ?? "");

test("the suggestion follows the type and name until the user chooses", () => {
  const devices = openBind({ entity_id: "binary_sensor.a", friendly_name: "Front door", device_class: "door" });
  assert.equal(devices._bindForm.placement, "zone:entrance");
  assert.equal(devices._bindForm.sensor_id, "front_door_2_ext", "a taken ID gets a number");
  devices._patchBind({ sensor_name: "Back door" }, "sensor_name");
  assert.equal(devices._bindForm.placement, "zone:perimeter");
  assert.equal(devices._bindForm.sensor_id, "back_door_ext");
  devices._patchBind({ sensor_type: "smoke" }, "sensor_type");
  assert.equal(devices._bindForm.placement, "notify");
  devices._patchBind({ placement: "none" }, "placement");
  devices._patchBind({ sensor_type: "window" }, "sensor_type");
  assert.equal(devices._bindForm.placement, "none", "a choice is never replaced");
});

test("saving sends the choice with the sensor", () => {
  for (const [deviceClass, type, protection] of [
    ["garage_door", "door", { zone_id: "perimeter" }],
    ["gas", "co", { notify: true }],
    ["occupancy", "pir", { zone_id: "interior" }],
    ["tamper", "unknown", { zone_id: "entrance" }],
    ["problem", "unknown", { notify: true }],
    ["cold", "unknown", { notify: true }],
  ]) {
    const devices = openBind({ entity_id: "binary_sensor.a", friendly_name: "Garage thing", device_class: deviceClass });
    devices._saveBind();
    const { section, data } = devices.saves[0];
    assert.equal(section, "sensor_manager_add");
    assert.equal(data.sensor_type, type);
    assert.deepEqual(data.protection, protection, deviceClass);
  }
  const devices = openBind({ entity_id: "binary_sensor.a", friendly_name: "Hall", device_class: "motion" });
  devices._patchBind({ placement: "none" }, "placement");
  devices._saveBind();
  assert.deepEqual(devices.saves[0].data.protection, {}, "no zone is sent as a choice too");
});

test("a typed entity ID fills in the name and type", () => {
  const devices = openBind(null, { hass: { states: {
    "binary_sensor.leak": { state: "off", attributes: { friendly_name: "Laundry leak", device_class: "moisture" } },
  } } });
  devices._patchBindEntity("binary_sensor.leak");
  assert.equal(devices._bindForm.sensor_name, "Laundry leak");
  assert.equal(devices._bindForm.sensor_type, "water");
  assert.equal(devices._bindForm.sensor_id, "laundry_leak_ext");
  assert.equal(devices._bindForm.placement, "notify");
});

test("names without Latin letters still get a usable ID", () => {
  const devices = openBind({ entity_id: "binary_sensor.a", friendly_name: "Πόρτα", device_class: "door" });
  assert.match(devices._bindForm.sensor_id, /^[a-z0-9_]+$/);
  assert.equal(devices._bindForm.sensor_id, "sensor_ext");
});

test("the dialog shows the choices and keeps technical fields under Advanced", () => {
  const devices = openBind({ entity_id: "binary_sensor.a", friendly_name: "Back door", device_class: "door" });
  const dialog = text(devices._renderBindDialog());
  assert.match(dialog, /mqttWizard\.protect\.intro/);
  assert.match(dialog, /Perimeter <span class="placement-badge">mqttWizard\.protect\.suggested/);
  assert.ok(dialog.indexOf("mqttWizard.fields.advanced") < dialog.indexOf("sensors.fields.sensorId"));
  devices._patchBind({ mode: "existing" });
  assert.doesNotMatch(text(devices._renderBindDialog()), /mqttWizard\.protect\.intro/);
});

test("only sensors already in RUBISE offer to remove them", () => {
  const devices = make("ha-alarm-devices");
  const row = { entity_id: "binary_sensor.a", friendly_name: "A", state: "off" };
  devices._entityCleanupBusy = new Set();
  devices._boundEntityIds = () => new Set();
  assert.match(text(devices._renderEntityRow(row, true)), /common\.hide/);
  devices._boundEntityIds = () => new Set([row.entity_id]);
  assert.match(text(devices._renderEntityRow(row, true)), /actions\.removeFromRubise/);
});

test("Zones assigns unassigned sensors without leaving the page", () => {
  const zones = make("ha-alarm-zones");
  zones._assignSensor("a", "perimeter");
  zones._assignSensor("b", "perimeter");
  assert.deepEqual(zones.saves.map(save => save.data), [
    { perimeter: { sensors: ["old_window", "a"] } },
    { perimeter: { sensors: ["old_window", "a", "b"] } },
  ], "a second choice before the first save returns keeps both");
  zones.saves[0].options.onError();
  zones._assignSensor("c", "perimeter");
  assert.deepEqual(zones.saves[2].data, { perimeter: { sensors: ["old_window", "b", "c"] } });
});

test("a new alert tells every phone until an administrator has one", async () => {
  const { alertTarget } = await import("../custom_components/home_alarm/www/home_alarm/components/protection_choice.js?protection-test=1");
  const target = (devices, extra = {}) => {
    const { group, empty } = alertTarget({
      users: [{ id: "owner", role: "admin" }, { id: "kid", role: "user" }],
      notifications: { devices, groups: { all: [], security_admin: [] }, ...extra },
    });
    return { group, empty };
  };
  assert.deepEqual(target({}), { group: "all", empty: true });
  assert.deepEqual(target({ pixel: { enabled: true } }), { group: "all", empty: false });
  assert.deepEqual(target({ pixel: { enabled: true, rubise_assigned_user_id: "kid" } }), { group: "all", empty: false });
  assert.deepEqual(target({ pixel: { enabled: false, rubise_assigned_user_id: "owner" } }), { group: "all", empty: true });
  assert.deepEqual(target({ pixel: { enabled: true, rubise_assigned_user_id: "owner" } }), { group: "security_admin", empty: false });
  assert.deepEqual(target({ pixel: { enabled: true } }, { groups: { security_admin: ["pixel"] } }), { group: "security_admin", empty: false });
  // A group somebody chose is kept, even while it is empty.
  assert.deepEqual(target({ pixel: { enabled: true } }, { groups: { family: [] }, sensor_alerts: { settings: { default_group: "family" } } }),
    { group: "family", empty: true });
});

test("a zone name that is already used is refused, when adding and when renaming", () => {
  const zones = make("ha-alarm-zones");
  zones.config.zones.garage = { name: "Garage", sensors: [] };
  zones.config.zones.garage_2 = { name: "Garage", sensors: [] };
  const add = name => { zones._openAdd(); zones._form = { ...zones._form, name }; zones._error = null; zones._saveAdd(); return zones._error; };
  assert.equal(add(" garage "), "zones.zoneNameTaken");
  assert.notEqual(add("Shed"), "zones.zoneNameTaken");
  zones._saving = false;
  const rename = (key, name) => { zones._openEdit(key); zones._form = { ...zones._form, name }; zones._error = null; zones._saving = false; zones._saveEdit(); return zones._error; };
  assert.equal(rename("perimeter", "Garage"), "zones.zoneNameTaken");
  // Twins saved by an earlier version can still be edited without renaming.
  assert.notEqual(rename("garage_2", "Garage"), "zones.zoneNameTaken");
});

const flat = value => Array.isArray(value) ? value.map(flat).join("")
  : value?.strings ? value.strings.map((part, i) => part + flat(value.values[i] ?? "")).join("")
    : typeof value === "function" ? "" : String(value ?? "");
const manySensors = ["Attic", "Cellar", "Office", "Garage"].flatMap(room =>
  ["door", "window", "motion", "leak"].map(kind => ({
    entity_id: `binary_sensor.${room.toLowerCase()}_${kind}`, friendly_name: `${room} ${kind}`, device_class: kind, state: "off",
  })));

test("a long list of Home Assistant sensors can be searched, a short one has no search box", () => {
  const devices = make("ha-alarm-devices", { _entities: { inputs: manySensors } });
  assert.match(flat(devices._renderInputs()), /type="search"/);
  devices._entitySearch = "garage win";
  const found = flat(devices._renderInputs());
  assert.match(found, /Garage window/);
  assert.doesNotMatch(found, /Garage door|Attic window/);
  devices._entitySearch = "greenhouse";
  assert.match(flat(devices._renderInputs()), /noMatchesTitle/);
  // A leftover search must not hide anything once the list is short.
  devices._entities = { inputs: manySensors.slice(0, 4) };
  const short = flat(devices._renderInputs());
  assert.doesNotMatch(short, /type="search"/);
  assert.match(short, /Attic door/);
});

test("the zone window can search a long list without losing the ticks", () => {
  const sensors = Object.fromEntries(manySensors.map(item => {
    const id = item.entity_id.split(".")[1];
    return [id, { sensor_id: id, sensor_name: item.friendly_name, sensor_type: "door" }];
  }));
  const zones = make("ha-alarm-zones", { config: { ...config(), sensor_manager: { sensors } } });
  zones._dialog = { mode: "edit", zoneKey: "entrance" };
  zones._form = { sensors: ["attic_door"] };
  assert.match(flat(zones._renderSensorPicker()), /type="search"/);
  zones._sensorFilter = "cellar";
  const found = flat(zones._renderSensorPicker());
  assert.match(found, /Cellar door/);
  assert.doesNotMatch(found, /Attic door/);
  zones._toggleSensor("cellar_door");
  assert.deepEqual(zones._form.sensors, ["attic_door", "cellar_door"]);
});
