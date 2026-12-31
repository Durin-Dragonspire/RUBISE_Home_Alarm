// Recipes > Tags: what is saved for a tag, and the QR code on its label.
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

await import("../custom_components/home_alarm/www/home_alarm/components/recipes.js?tags-test=1");
const { qrGrid, qrSvg } = await import("../custom_components/home_alarm/www/home_alarm/components/tag_label.js");

const LABEL = "https://rubise.eu/t#NNNNNNNNNNNNNNNNNNNNNN";
const flat = value => (Array.isArray(value) ? value.map(flat).join("")
  : value?.strings ? value.strings.map((part, i) => part + flat(value.values[i])).join("")
    : typeof value === "function" || value == null || value === false ? "" : String(value));
const step = (entity_id, service = "turn_off") => ({ type: "service", entity_id, domain: entity_id.split(".")[0], service, params: {} });
const NIGHT = {
  id: "night", name: "Good night", enabled: true, revision: 4, alarm_action: "arm_night",
  actions: [step("light.hall")], who: "identity", user_ids: ["ana", "gone"], device_ids: [],
  days: ["mon", "tue"], time_window: { start: "20:00", end: "02:00" }, mode_filter: { mode: "disarmed", modes: [] },
  end_date: null, cooldown_seconds: 5, start_home_assistant: false, link: { type: "rubise" },
  last_run_at: "2026-12-29T22:15:00+00:00", last_result: { ok: true, user_name: "Ana", device_name: "Hall panel" },
  operational_state: "active",
};

function panel(tags = [NIGHT]) {
  const element = new (registry.get("ha-alarm-recipes"))();
  const sent = [];
  const asked = [];
  Object.assign(element, {
    t: (key, values) => (values ? `${key} ${Object.values(values).join(" ")}` : key),
    _viewConnected: true,
    config: { sensor_manager: {
      recipes: { action_tags: tags },
      action_targets: ["light.hall", "lock.door", "alarm_control_panel.home"].map(id => ({ id, entity_id: id })),
    } },
    hass: { states: {}, callApi: async (_method, path) => {
      asked.push(path);
      return path.includes("label=") ? { url: LABEL, name: "Good night" } : {
        home_assistant_tags: [{ tag_id: "ha-door", name: "Front door" }, { tag_id: "ha-x", name: null }],
        people: [{ id: "ana", name: "Ana" }], devices: [],
        readers: [{ id: "door", name: "Front door reader" }],
        ready_made: [
          { id: "good_night", record: { alarm_action: "arm_night", actions: [step("light.hall")], second_actions: [], who: "identity" } },
          { id: "lights", record: { alarm_action: null, actions: [step("light.hall")], second_actions: [step("light.hall", "turn_on")], who: "anyone" } },
        ],
      };
    } },
    _dispatch: (section, data, options) => sent.push({ section, data, options }),
  });
  return { element, sent, asked };
}

const saved = ({ element, sent }, form) => {
  Object.assign(element._form, form);
  element._saveTag();
  return sent.at(-1)?.data;
};

test("a new tag gets its own code, and its label opens once it is stored", async () => {
  const view = panel();
  view.element._openAddTag();
  const data = saved(view, { name: " Hall ", actions: [step("light.hall")] });
  assert.equal(data.collection, "action_tags");
  assert.deepEqual(data.link, { type: "rubise" });
  assert.equal(data.record.name, "Hall");
  assert.equal(data.record.who, "anyone");
  assert.equal(data.record.alarm_action, null);
  assert.equal(view.asked.some(path => path.includes("label=")), false);
  view.sent[0].options.onSuccess({});
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(view.element._tagLabel.url, LABEL);
  assert.match(flat(view.element._renderTagLabelDialog()), /data:image\/svg\+xml/);
});

test("a panel asks who it is once a step opens something, unless somebody chose", () => {
  for (const [action, who] of [
    [step("light.hall"), "anyone"],
    [step("lock.door", "unlock"), "identity"],
    [{ type: "event", event_type: "gate" }, "identity"],
    [{ ui_type: "ha_service", service_name: "script.turn_on" }, "identity"],
  ]) {
    const { element } = panel();
    element._openAddTag();
    element._patchForm({ actions: [action] });
    assert.equal(element._tagWho(element._form), who, JSON.stringify(action));
  }
  const view = panel();
  view.element._openAddTag();
  view.element._patchForm({ actions: [step("lock.door", "unlock")], who: "anyone" });
  assert.match(flat(view.element._renderTagDialog()), /recipes\.tags\.anyoneWarning/);
});

test("editing keeps the sticker and everything else the tag has", () => {
  const view = panel();
  view.element._openEditTag(NIGHT);
  const data = saved(view, { name: "Night" });
  assert.equal("link" in data, false);
  assert.equal(data.expected_revision, 4);
  for (const key of ["alarm_action", "who", "user_ids", "days", "time_window", "mode_filter", "cooldown_seconds"]) {
    assert.deepEqual(data.record[key], NIGHT[key], key);
  }
  for (const key of ["link", "last_run_at", "last_result", "revision"]) assert.equal(key in data.record, false, key);
});

test("it can move to a Home Assistant tag or get a new code", () => {
  for (const [choice, link] of [
    ["ha:ha-door", { type: "home_assistant", tag_id: "ha-door" }], ["rubise", { type: "rubise" }],
  ]) {
    const view = panel();
    view.element._openEditTag(NIGHT);
    view.element._patchForm({ link: choice });
    assert.match(flat(view.element._renderTagDialog()), /recipes\.tags\.replaceBody/);
    assert.deepEqual(saved(view, {}).link, link);
  }
});

test("what can't work is refused before it is sent", () => {
  for (const [form, error] of [
    [{ name: " " }, "recipes.validation.nameRequired"],
    [{ actions: [], alarm_action: "" }, "recipes.tags.nothing"],
    [{ actions: [step("alarm_control_panel.home", "alarm_disarm")] }, "alarm_step_not_allowed"],
    [{ days: [] }, "recipes.validation.daysRequired"],
    [{ end_time: "" }, "recipes.validation.invalidTime"],
    [{ cooldown_seconds: "4000" }, "recipes.issues.invalid_cooldown_seconds"],
    [{ cooldown_seconds: "1.5" }, "recipes.issues.invalid_cooldown_seconds"],
  ]) {
    const view = panel();
    view.element._openEditTag(NIGHT);
    assert.equal(saved(view, form), undefined);
    assert.equal(view.element._error, error);
  }
  // A Home Assistant tag may have only its own automations.
  const view = panel([{ ...NIGHT, actions: [], alarm_action: null, link: { type: "home_assistant", tag_id: "ha-door" } }]);
  view.element._openEditTag(view.element.config.sensor_manager.recipes.action_tags[0]);
  assert.ok(saved(view, {}));
});

test("a ready-made tag fills the form, and it can still change", async () => {
  const view = panel();
  view.element._openAddTag();
  await new Promise(resolve => setImmediate(resolve));
  const shown = () => flat(view.element._renderTagDialog());
  assert.match(shown(), /recipes\.tags\.start\.good_night/);
  assert.match(shown(), /Front door reader/);
  const [night, lights] = view.element._tagOptions.ready_made;
  view.element._useReadyMadeTag(night);
  assert.doesNotMatch(shown(), /recipes\.tags\.nextScanHelp/, "a tag that only arms has no other turn");
  view.element._useReadyMadeTag(lights);
  assert.match(shown(), /recipes\.tags\.nextScanHelp/);
  const { record } = saved(view, { reader_ids: ["door"], notify_admins: true });
  assert.equal(record.name, "recipes.tags.start.lights");
  assert.equal(record.alarm_action, null);
  assert.equal(record.who, "anyone");
  assert.deepEqual(record.actions.map(action => action.service), ["turn_off"]);
  assert.deepEqual(record.second_actions.map(action => action.service), ["turn_on"]);
  assert.deepEqual(record.reader_ids, ["door"]);
  assert.equal(record.notify_admins, true);
  view.element._openAddTag();
  view.element._useReadyMadeTag(lights);
  assert.equal(saved(view, { actions: [step("lock.door", "unlock")] }).record.who, "identity",
    "a lock added later asks who it is");
  // An existing tag has no head start to choose.
  view.element._openEditTag(NIGHT);
  assert.doesNotMatch(shown(), /recipes\.tags\.start\./);
});

test("the second actions follow what the alarm does", () => {
  const second = [step("lock.door", "unlock")];
  for (const [alarm_action, kept, who] of [["", 1, "identity"], ["switch", 1, "identity"], ["arm_night", 0, "anyone"], ["disarm", 0, "anyone"]]) {
    const view = panel();
    view.element._openAddTag();
    const { record } = saved(view, { name: "Hall", actions: [step("light.hall")], second_actions: second, alarm_action });
    assert.equal(record.second_actions.length, kept, alarm_action);
    assert.equal(record.who, who, alarm_action);
  }
  const view = panel();
  view.element._openEditTag(NIGHT);
  assert.equal(saved(view, { alarm_action: "", second_actions: [step("alarm_control_panel.home", "alarm_disarm")] }), undefined);
  assert.equal(view.element._error, "alarm_step_not_allowed");
  const list = flat(panel([{ ...NIGHT, alarm_action: null, second_actions: [step("light.hall", "turn_on")] }]).element._renderTags());
  assert.match(list, /recipes\.tags\.nextScan: /);
});

test("the list shows what a tag does and who used it last, and no code", () => {
  const { element } = panel([NIGHT, { ...NIGHT, id: "b", link: { type: "scan" }, last_run_at: null }]);
  const list = flat(element._renderTags());
  assert.match(list, /recipes\.scheduler\.actions\.armNight/);
  assert.match(list, /Ana · Hall panel · OK/);
  assert.match(list, /recipes\.tags\.neverUsed/);
  assert.equal(list.match(/recipes\.tags\.label"?</g).length, 1, "only a RUBISE code has a label");
  assert.doesNotMatch(list, /rubise\.eu/);
});

test("the QR code has the three corners, timing lines and format of version 3-M", () => {
  const grid = qrGrid(LABEL);
  assert.equal(grid.length, 29);
  const corner = (x, y) => Array.from({ length: 7 }, (_, i) => grid[y + i].slice(x, x + 7).join("")).join("/");
  const finder = "1111111/1000001/1011101/1011101/1011101/1000001/1111111";
  for (const [x, y] of [[0, 0], [22, 0], [0, 22]]) assert.equal(corner(x, y), finder);
  for (let i = 8; i < 21; i += 1) {
    assert.equal(grid[6][i], (i + 1) % 2);
    assert.equal(grid[i][6], (i + 1) % 2);
  }
  assert.equal(grid[21][8], 1);
  // Both copies of the format agree, and say "medium" with a valid check.
  const first = [0, 1, 2, 3, 4, 5].map(i => grid[i][8]).concat(grid[7][8], grid[8][8], grid[8][7], [9, 10, 11, 12, 13, 14].map(i => grid[8][14 - i]));
  const second = Array.from({ length: 15 }, (_, i) => (i < 8 ? grid[8][28 - i] : grid[14 + i][8]));
  assert.deepEqual(first, second);
  const format = first.reduce((sum, bit, i) => sum | (bit << i), 0) ^ 0x5412;
  assert.equal(format >> 13, 0);
  let rest = format;
  for (let i = 14; i >= 10; i -= 1) if ((rest >> i) & 1) rest ^= 0x537 << (i - 10);
  assert.equal(rest, 0);
  assert.match(qrSvg(LABEL), /viewBox="0 0 37 37"/);
  assert.throws(() => qrGrid(`${LABEL}x`), /label_too_long/);
});

test("every text the Recipes page asks for exists in English", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../custom_components/home_alarm/www/home_alarm/components/recipes.js", import.meta.url), "utf8");
  const catalog = Object.values(await import("../custom_components/home_alarm/www/home_alarm/i18n/en.js"))[0].panel;
  const keys = [...source.matchAll(/["'`]((?:recipes|users|common|esphome|help)\.[A-Za-z0-9_.]+)["'`]/g)].map(match => match[1]);
  assert.ok(keys.length > 500);
  keys.push(...["title", "good_night", "leaving", "home", "lights", "garage"].map(id => `recipes.tags.start.${id}`));
  assert.deepEqual(keys.filter(key => key.split(".").reduce((node, part) => node?.[part], catalog) === undefined), []);
});
