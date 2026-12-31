// Credential Manager: people's tags, tags that run actions and Home Assistant's own.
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

const en = (await import("../custom_components/home_alarm/www/home_alarm/i18n/en.js")).default;
await import("../custom_components/home_alarm/www/home_alarm/components/users.js?all-tags-test=1");
await import("../custom_components/home_alarm/www/home_alarm/components/recipes.js?all-tags-test=1");
const Panel = registry.get("ha-alarm-users");

const flat = value => (Array.isArray(value) ? value.map(flat).join("")
  : value?.strings ? value.strings.map((part, i) => part + flat(value.values[i])).join("")
    : typeof value === "function" || value == null || value === false ? "" : String(value));
const lookup = (key, vars = {}) => {
  const find = (root, path) => path.split(".").reduce((node, part) => node?.[part], root);
  const one = vars.count === 1 ? `${key}_one` : key;
  const label = find(en.panel, one) ?? find(en, one) ?? find(en.panel, key) ?? find(en, key);
  return typeof label === "string" ? label.replace(/\{\{(\w+)\}\}/g, (_, name) => vars[name] ?? "") : key;
};

const NIGHT = { id: "night", name: "Good night", enabled: true, alarm_action: "arm_night", actions: [],
  user_ids: ["ana"], reader_ids: ["door"], operational_state: "active", link: { type: "rubise" } };
const LIGHTS = { id: "lights", name: "Hall lights", enabled: false, actions: [], user_ids: [], reader_ids: [],
  operational_state: "active", link: { type: "home_assistant" } };
const BROKEN = { ...LIGHTS, id: "garage", name: "Garage", enabled: true, operational_state: "needs_review" };
const HA_TAGS = [
  { tag_id: "ha-free", name: "Book shelf", used_as: null },
  { tag_id: "ha-ana", name: "Ana's key", used_as: "personal" },
  { tag_id: "ha-lights", name: "Hall lights", used_as: "action" },
];

function setup({ tags = [NIGHT, LIGHTS, BROKEN], respond = () => ({ home_assistant_tags: HA_TAGS }) } = {}) {
  const panel = new Panel();
  const calls = [];
  const opened = [];
  panel.credentialManagerMode = true;
  panel.t = lookup;
  panel.config = {
    users: [{ id: "ana", name: "Ana", enabled: true }, { id: "joao", name: "João", enabled: true }],
    sensor_manager: { recipes: { action_tags: tags } },
    credential_identity: { readers: [{ reader_id: "door", name: "Front door", lifecycle_state: "active" }], identities: [
      { credential_id: "c1", user_id: "ana", user_name: "Ana", label: "Ana's key", credential_type: "tag", enabled: true, aliases: [] },
    ] },
  };
  panel.hass = { states: {}, config: { time_zone: "Europe/Lisbon" }, callApi: async (method, path) => {
    calls.push(`${method} ${path}`);
    return respond(path);
  } };
  panel.addEventListener("navigate-tab", event => opened.push(event.detail));
  return { panel, calls, opened, ids: () => panel._actionTags().filter(tag => panel._actionTagMatches(tag)).map(tag => tag.id) };
}

test("every tag is in one list, once", async () => {
  const { panel } = setup();
  await panel._loadHomeAssistantTags();
  assert.deepEqual(panel._freeHomeAssistantTags().map(tag => tag.tag_id), ["ha-free"]);
  panel._expandedCredentialUsers = new Set(["#action-tags", "#home-assistant-tags"]);
  const page = flat(panel._renderCredentialsWorkspace());
  assert.match(page, /Tags that run actions/);
  assert.match(page, /Good night/);
  assert.match(page, /Edit in Recipes|Home Assistant tags/);
  assert.match(page, /Book shelf/);
  assert.match(page, /RUBISE has no settings for these/);
  assert.match(page, /summary-value">4<\/span><span class="summary-label">Total/);
  assert.match(page, /summary-value">3<\/span><span class="summary-label">Active/);
  assert.match(page, /summary-value">1<\/span><span class="summary-label">Disabled/);
  assert.match(page, /summary-value">3<\/span><span class="summary-label">Action tags/);
});

test("filters cover the tags that run actions", async () => {
  const { panel, ids } = setup();
  await panel._loadHomeAssistantTags();
  const filter = values => Object.assign(panel, {
    _credentialFilter: "all", _credentialUserFilter: "all", _credentialReaderFilter: "all",
    _credentialSourceFilter: "all", _credentialSearch: "", _credentialAttentionOnly: false, ...values,
  });
  for (const [values, expected, homeAssistant] of [
    [{}, ["night", "lights", "garage"], 1],
    [{ _credentialFilter: "action_tag" }, ["night", "lights", "garage"], 0],
    [{ _credentialFilter: "tag" }, [], 0],
    [{ _credentialFilter: "active" }, ["night"], 0],
    [{ _credentialFilter: "disabled" }, ["lights"], 0],
    [{ _credentialFilter: "needs_attention" }, ["garage"], 0],
    [{ _credentialUserFilter: "ana" }, ["night"], 0],
    [{ _credentialUserFilter: "joao" }, [], 0],
    [{ _credentialReaderFilter: "door" }, ["night"], 0],
    [{ _credentialSearch: "HALL" }, ["lights"], 0],
    [{ _credentialSearch: "shelf" }, [], 1],
  ]) {
    filter(values);
    assert.deepEqual([ids(), panel._freeHomeAssistantTags().length], [expected, homeAssistant], JSON.stringify(values));
  }
});

test("a tag past its last day has expired", () => {
  const { panel } = setup();
  assert.equal(panel._actionTagStatus({ ...NIGHT, end_date: "2020-01-01" }), "expired");
  assert.equal(panel._actionTagStatus({ ...NIGHT, end_date: "2999-01-01" }), "active");
});

test("a failed read of Home Assistant's tags is said, not shown as none", async () => {
  const { panel } = setup({ respond: () => { throw new Error("offline"); } });
  const warn = console.warn;
  console.warn = () => {};
  try { await panel._loadHomeAssistantTags(); } finally { console.warn = warn; }
  assert.equal(panel._homeAssistantTags, null);
  assert.match(flat(panel._renderCredentialsWorkspace()), /Home Assistant's tags couldn't be loaded/);
});

test("Home Assistant's own commands add the tags it doesn't list by name", async () => {
  const missing_home_assistant_tags = [
    { tag_id: "rubise-night", name: "Good night", exists: false },
    { tag_id: "rubise-lights", name: "Lights", exists: true },
  ];
  const { panel } = setup({ respond: () => ({ home_assistant_tags: [], missing_home_assistant_tags }) });
  const sent = [];
  const warn = console.warn;
  console.warn = () => {};
  try {
    // One that fails doesn't stop the next.
    panel.hass.callWS = async message => { sent.push(message); if (sent.length === 1) throw new Error("no admin"); };
    await panel._loadHomeAssistantTags();
    await new Promise(resolve => setTimeout(resolve));
  } finally { console.warn = warn; }
  assert.deepEqual(sent, [
    { type: "tag/create", tag_id: "rubise-night", name: "Good night" },
    { type: "tag/update", tag_id: "rubise-lights", name: "Lights" },
  ]);
  assert.deepEqual(panel._homeAssistantTags, []);
});

test("one button asks what the tag is for, a person's own row doesn't", () => {
  const { panel, opened } = setup();
  panel._openAddTagPicker();
  assert.match(flat(panel._renderCredentialDialog()), /What is it for\?/);
  assert.match(flat(panel._renderCredentialDialog()), /Choose user|Choose a user|Choose person/i);
  panel._patchCredentialForm({ runs_actions: true });
  assert.doesNotMatch(flat(panel._renderCredentialDialog()), /credential-type-choice[^>]*fingerprint/);
  panel._continueCredentialAdd();
  assert.deepEqual(opened, [{ tab: "recipes", section: "tags", tag: {} }]);
  assert.equal(panel._credentialDialog, null);
  panel._openAddCredentialPicker();
  assert.doesNotMatch(flat(panel._renderCredentialDialog()), /What is it for\?/);
});

test("a Home Assistant tag keeps its name when it becomes personal", () => {
  const { panel } = setup();
  panel._makeTagPersonal({ tag_id: "ha-free", name: "Book shelf" });
  assert.equal(panel._credentialForm.label, "Book shelf");
  assert.doesNotMatch(flat(panel._renderCredentialDialog()), /What is it for\?/);
});

test("activity names the tag, and can show only the tags that run actions", async () => {
  const { panel, calls } = setup({ respond: () => ({ records: [], total: 0, pages: 1 }) });
  assert.equal(panel._credentialActivitySubject(
    { credential_type: "action_tag", credential_label: "Good night", reader_id: "door" }), "Good night · Front door");
  await panel._openCredentialActivityDialog();
  assert.match(flat(panel._renderCredentialUtilityDialog()), /Tags that run actions<\/option>.*Good night/);
  panel._filterActivityByCredential("#action-tags");
  await panel._loadCredentialActivity();
  assert.match(calls.at(-1), /credential_type=action_tag/);
  assert.doesNotMatch(calls.at(-1), /credential_id/);
  panel._filterActivityByCredential("night");
  await panel._loadCredentialActivity();
  assert.match(calls.at(-1), /credential_id=night/);
  assert.doesNotMatch(calls.at(-1), /credential_type/);
});

test("Recipes opens the tag it was asked for, or the list when it is gone", () => {
  const recipes = new (registry.get("ha-alarm-recipes"))();
  Object.assign(recipes, { t: lookup, _viewConnected: true, hass: { states: {}, callApi: async () => ({}) },
    config: { sensor_manager: { recipes: { action_tags: [NIGHT] } } } });
  recipes.openTag({ id: "night" });
  assert.equal(recipes._dialog.mode, "tag_edit");
  recipes._dialog = null;
  recipes.openTag({ id: "deleted" });
  recipes.openTag({ id: "", list: true });
  assert.equal(recipes._dialog, null);
  recipes.openTag({ homeAssistantTag: { id: "ha-free", name: "Book shelf" } });
  assert.deepEqual([recipes._dialog.mode, recipes._form.link, recipes._form.name], ["tag_add", "ha:ha-free", "Book shelf"]);
});

test("the panel hands the tag to Recipes", async () => {
  const { readFile } = await import("node:fs/promises");
  const source = await readFile(new URL("../custom_components/home_alarm/www/home_alarm/panel.js", import.meta.url), "utf8");
  // A second case for the same tab would never run.
  const cases = source.split('if (tabId === "recipes" && requestedSection)');
  assert.equal(cases.length, 2);
  assert.match(cases[1].slice(0, 400), /openTag\?\.\(tag\)/);
});

test("every text these pages ask for exists in English", async () => {
  const { readFile } = await import("node:fs/promises");
  for (const file of ["users.js", "action_tag_view.js"]) {
    const source = await readFile(new URL(`../custom_components/home_alarm/www/home_alarm/components/${file}`, import.meta.url), "utf8");
    const keys = [...source.matchAll(/["'`]((?:credentialManager|recipes|users)\.[A-Za-z0-9_.]+[A-Za-z0-9_])["'`]/g)].map(match => match[1]);
    assert.ok(keys.length > 5);
    assert.deepEqual(keys.filter(key => lookup(key) === key), [], file);
  }
});
