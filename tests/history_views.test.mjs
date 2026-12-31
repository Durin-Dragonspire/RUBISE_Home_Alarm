import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {test} from "node:test";

const read = path => fs.readFileSync(new URL(`../custom_components/home_alarm/www/history/${path}`, import.meta.url), "utf8").replace(/\r\n/g, "\n");
const method = (source, name) => {
  const match = source.match(new RegExp(`\\n( +)((?:async )?${name}\\(.*\\{\\n[\\s\\S]*?\\n)\\1\\}\\n`));
  assert.ok(match, name);
  return `${match[2]}}`;
};
const extract = (source, ...names) => vm.runInNewContext(`({${names.map(name => method(source, name)).join(",\n")}})`, {
  Date, Promise,
  CustomEvent: class { constructor(type, options) { Object.assign(this, options); } },
  formatDate: value => value,
  timelineTitle: item => item.title,
});
const plain = value => JSON.parse(JSON.stringify(value));

const timeline = read("components/tab-timeline.js");
const at = (day, hour) => `2026-12-${day}T${hour}:00:00+02:00`;
const user = (day, hour, action, result = "success") => ({type: "user", ts: at(day, hour), data: {action, result}});
const sensor = (day, hour) => ({type: "sensor", ts: at(day, hour), title: `${day}-${hour}`});
const oldestFirst = [
  user("01", "08", "arm_away"), sensor("01", "10"), user("01", "18", "disarm"), sensor("02", "12"),
  user("03", "08", "arm_away"), sensor("03", "09"), user("03", "10", "arm_home", "failure"), sensor("03", "11"),
  user("03", "18", "disarm"), sensor("04", "12"), user("05", "08", "arm_away"), sensor("05", "10"),
];
const replay = item => {
  let detail;
  const view = extract(timeline, "_dispatchSessionReplay");
  Object.assign(view, {data: [...oldestFirst].reverse(), _dateOptions: () => ({}), dispatchEvent: event => { detail = event.detail; }});
  view._dispatchSessionReplay(item);
  return plain(detail.events).map(event => event.label);
};

test("a replay covers its own armed period, in the order it happened", () => {
  assert.deepEqual(replay(oldestFirst[4]), ["03-09", "03-11"]);
  assert.deepEqual(replay(oldestFirst[8]), ["03-09", "03-11"]);
  assert.deepEqual(replay(oldestFirst[2]), ["01-10"]);
  assert.deepEqual(replay(oldestFirst[10]), ["05-10"]);
});

const view = read("view.js");

test("a new alarm shows the new activity banner", async () => {
  const page = extract(view, "_initPollBaseline", "_newestTriggerStart", "_pollForUpdates");
  // The server sends the oldest alarm first.
  let alarms = [{start: at("01", "08")}, {start: at("02", "08")}];
  Object.assign(page, {isConnected: true, _requestGeneration: 1, _newActivity: false, hass: {callApi: async () => alarms}});
  await page._initPollBaseline();
  await page._pollForUpdates();
  assert.equal(page._newActivity, false);
  alarms = [...alarms, {start: at("03", "08")}];
  await page._pollForUpdates();
  assert.equal(page._newActivity, true);
  page._newActivity = false;
  alarms = alarms.slice(0, 1);
  await page._pollForUpdates();
  alarms = [];
  await page._pollForUpdates();
  assert.equal(page._newActivity, false, "removing old alarms is not new activity");
  alarms = [{start: at("04", "08")}];
  await page._pollForUpdates();
  assert.equal(page._newActivity, true);
});

test("the heatmap opens for people who may not read the settings", async () => {
  for (const isAdmin of [true, false]) {
    const page = extract(view, "_loadTab");
    const asked = [];
    Object.assign(page, {
      isConnected: true, _requestGeneration: 1, _tab: "heatmap", _tabLoaded: {}, _tabLoading: {}, _tabLoadTokens: {},
      hass: {user: {is_admin: isAdmin}, callApi: async (_method, path) => {
        asked.push(path);
        if (path !== "home_alarm/history/settings") return {path};
        if (!isAdmin) throw new Error("forbidden");
        return {settings: {heatmap_display: {show_hidden: true}}};
      }},
    });
    await page._loadTab("heatmap");
    assert.equal(page._error, null);
    assert.equal(page._heatmapActivity.path, "home_alarm/activity");
    assert.deepEqual(plain(page._heatmapSettings), isAdmin ? {heatmap_display: {show_hidden: true}} : {});
    assert.equal(asked.includes("home_alarm/history/settings"), isAdmin);
  }
});

test("sensor rows stay newest first when the clocks go back", () => {
  const tab = extract(read("components/tab-sensors.js"), "_getViewData");
  tab.data = {"2026-10-25": [
    {ts: "2026-10-25T03:50:00+03:00", state: "open"}, {ts: "2026-10-25T03:10:00+02:00", state: "closed"},
    {ts: "2026-10-25T03:10:00+02:00", state: "open again"},
  ]};
  assert.deepEqual(plain(tab._getViewData().data["2026-10-25"]).map(row => row.state), ["open again", "closed", "open"]);
});

test("user actions in the same second stay newest first", () => {
  const tab = extract(read("components/tab-users.js"), "_flattenData");
  tab.data = {a: [{ts: at("01", "08"), action: "arm_home"}, {ts: at("01", "08"), action: "disarm"}]};
  assert.deepEqual(plain(tab._flattenData()).map(row => row.action), ["disarm", "arm_home"]);
});

let Maintenance;
const template = (strings, ...values) => strings.reduce((text, part, i) => text + part +
  (Array.isArray(values[i]) ? values[i].join("") : values[i] ?? ""), "");
vm.runInNewContext(read("components/tab-maintenance.js")
  .replace(/import\s*\{[\s\S]*?\}\s*from\s*"[^"]+";\n/g, "").replace("export {};", ""), {
  getLit: () => ({LitElement: class {}, html: template, css: template}),
  customElements: {get: () => null, define: (_, value) => { Maintenance = value; }},
});
const maintenance = saved => {
  const tab = new Maintenance();
  const sent = [];
  Object.assign(tab, {_adminPin: "1", _settings: {...saved}, _savedSettings: saved,
    hass: {callApi: async (_method, _path, body) => { sent.push(plain(body)); return {settings: {...saved, ...body.settings}}; }}});
  return {tab, sent};
};
const inputHandler = (tab, key) => {
  // The template stub drops handlers, so run the one from the source.
  const code = read("components/tab-maintenance.js").match(/@input=\$\{(e => this\._setSetting\(key, e\.target.*)\}\n/)[1];
  return value => vm.runInNewContext(`(function (key) { return ${code}; })`, {Number}).call(tab, key)({target: {value}});
};

test("a cleared retention field is not turned into a number", async () => {
  const {tab, sent} = maintenance({security_retention_days: -1});
  inputHandler(tab, "security_retention_days")("");
  await tab._saveSettings();
  assert.equal(sent[0].settings.security_retention_days, null);
  assert.equal(tab._error, "");
});

test("retention below 30 days is refused with a message and nothing is sent", async () => {
  for (const [key, value] of [["security_retention_days", 0], ["security_retention_days", 29], ["heatmap_retention_days", 7],
    ["heatmap_retention_days", -1], ["security_retention_days", 45.5]]) {
    const {tab, sent} = maintenance({security_retention_days: -1, heatmap_retention_days: 180});
    tab._setSetting(key, value);
    await tab._saveSettings();
    assert.match(tab._error, /foreverHint|minimumHelp/);
    assert.equal(sent.length, 0);
  }
});

test("keeping security events for less time asks first", async () => {
  const {tab, sent} = maintenance({security_retention_days: -1});
  assert.doesNotMatch(tab._renderSettings(), /confirmSecurity/);
  tab._setSetting("security_retention_days", 365);
  assert.match(tab._renderSettings(), /confirmSecurity/);
  await tab._saveSettings();
  assert.equal(sent.length, 0);
  tab._retentionConfirmSecurity = true;
  tab._setSetting("security_retention_days", 30);
  assert.equal(tab._retentionConfirmSecurity, false, "another value needs its own confirmation");
  tab._retentionConfirmSecurity = true;
  await tab._saveSettings();
  assert.equal(sent[0].confirm_security, true);
  assert.equal(sent[0].settings.security_retention_days, 30);
});

test("cleanup buttons are off when no kind of record is chosen", () => {
  const {tab} = maintenance({});
  const disabled = () => [...tab._renderCleanup().matchAll(/<button[^>]*\?disabled=(\w*)/g)].map(match => match[1] === "true");
  tab._cleanupPreview = {counts: {}};
  assert.deepEqual(disabled(), [false, false]);
  tab._cleanupScopes = [];
  assert.deepEqual(disabled(), [true, true]);
});

test("timeline titles use words in the reader's language, never stored codes", () => {
  const source = read("utils.js").replace(/import\s*\{[\s\S]*?\}\s*from\s*"[^"]+";\n/g, "").replace(/^export /gm, "");
  const names = "timelineTitle, formatUserActionLabel";
  const t = Object.assign(key => `[${key}]`, {has: key => key === "history.actions.armed_with_open_sensors"});
  const {timelineTitle, formatUserActionLabel} = vm.runInNewContext(`${source};({${names}})`, {
    window: {}, customElements: {get: () => null}, document: {}, Date, Intl, localStorage: {getItem: () => null},
  });
  const title = (type, data, raw = "raw") => timelineTitle({type, data, title: raw}, t);
  assert.equal(title("trigger", {initial_sensor: "Kitchen window", mode: "armed_home"}), "Kitchen window");
  assert.equal(title("user", {user_name: "Rita", action: "arm_home"}), "Rita — [history.actions.arm_home]");
  assert.equal(title("user", {action: "failed_pin"}), "[credentialManager.labels.unknownUser] — [history.actions.failed_pin]");
  assert.equal(title("sensor", {sensor_name: "Door", state: "closed"}), "Door → [card.sensorStates.closed]");
  assert.equal(title("sensor", {sensor_name: "Hall", event: "motion"}), "Hall ([sensorTypes.motion])");
  assert.equal(title("trigger", {}), "raw");
  assert.equal(formatUserActionLabel("armed_with_open_sensors", t), "[history.actions.armed_with_open_sensors]");
  assert.equal(formatUserActionLabel("some_new_action", t), "Some New Action");
  assert.equal(formatUserActionLabel("Wrong PIN, tried twice", t), "Wrong PIN, tried twice");
});

test("a refused maintenance action says when the PIN was the reason", async () => {
  const refuse = async (status_code, error) => {
    const {tab} = maintenance({});
    Object.assign(tab, {_purgeConfirm: true, hass: {callApi: async () => { throw {error: `Response error: ${status_code}`, status_code, body: {error}}; }}});
    await tab._runPurge();
    return tab._error;
  };
  assert.equal(await refuse(403, "Invalid PIN"), "overviewCard.takeover.invalidPin");
  assert.equal(await refuse(403, "locked"), "overviewCard.takeover.lockedOut");
  assert.equal(await refuse(503, "Storage unavailable"), "history.maintenance.errors.purgeFailed");
});

test("the result of a maintenance action is brought into view", () => {
  const {tab} = maintenance({});
  let shown = 0;
  tab.renderRoot = {querySelector: selector => selector === ".note.result" ? {scrollIntoView: () => { shown += 1; }} : null};
  Object.assign(tab, {_error: "Invalid PIN", _message: ""});
  tab.updated(new Map([["_error", ""]]));
  assert.equal(shown, 1);
  tab.updated(new Map([["_busy", true]]));
  tab.updated(new Map([["_message", "Saved"]]));
  assert.equal(shown, 1);
  assert.match(read("components/tab-maintenance.js"), /note error result" role="alert"/);
});
