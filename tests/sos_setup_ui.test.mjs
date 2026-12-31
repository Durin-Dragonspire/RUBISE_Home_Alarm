import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {test} from "node:test";
import english from "../custom_components/home_alarm/www/home_alarm/i18n/en.js";
import * as notificationTargets from "../custom_components/home_alarm/www/home_alarm/notification_targets_ui.js";

const template = (strings, ...values) => strings.reduce((text, part, index) => {
  const value = values[index];
  const shown = typeof value === "function" || value === undefined || value === null
    ? ""
    : Array.isArray(value) ? value.join("") : value;
  return text + part + shown;
}, "");

class FakeLit {
  constructor() { this.events = []; }
  connectedCallback() {}
  disconnectedCallback() {}
  requestUpdate() {}
  dispatchEvent(event) { this.events.push(event); return true; }
}

function loadComponent(file, confirmResult = {value: true, calls: []}) {
  const source = fs.readFileSync(new URL(`../custom_components/home_alarm/www/home_alarm/components/${file}`, import.meta.url), "utf8")
    .replace(/import\s*\{[\s\S]*?\}\s*from\s*"[^"]+";\r?\n/g, "")
    .replace(/import\s+"[^"]+";\r?\n/g, "")
    .replace("export {};", "");
  let Component;
  const identity = value => value;
  vm.runInNewContext(source, {
    ...notificationTargets,
    getLit: () => ({LitElement: FakeLit, html: template, css: template}),
    rubiseStyles: identity,
    rubiseConfirm: async (_host, text) => { confirmResult.calls.push(text); return confirmResult.value; },
    submitDialogMutation: () => {},
    stableOperation: identity,
    formatDateTime: identity,
    formatNotificationGroupLabel: identity,
    formatAvailability: identity,
    formatLocalizedApiError: identity,
    formatSensorType: identity,
    protectionChoiceStyles: "",
    customElements: {get: () => null, define: (_name, value) => { Component = value; }},
    CustomEvent: class { constructor(type, init) { this.type = type; this.detail = init?.detail; } },
    window: {scrollY: 0, scrollTo() {}},
    requestAnimationFrame: callback => callback(),
    setTimeout,
    clearTimeout,
    console,
  });
  return Component;
}

const Sos = loadComponent("sos.js");

const savedSos = () => ({
  enabled: true,
  sos_pin_enabled: true,
  duress_pin_enabled: true,
  sos_behavior: "trigger_alarm",
  duress_behavior: "silent_duress",
  notification_targets: {groups: ["family"], devices: []},
  notification_settings: {severity: "emergency"},
  incident_policy: {},
  trigger_sources: [],
});

const checkResult = (noOneElse) => ({
  schema_version: 1,
  notifications_enabled: true,
  no_one_else: noOneElse,
  ways: [{
    id: "sos_pin",
    kind: "sos_pin",
    label: "",
    recipients: noOneElse ? [] : [{id: "phone_b", name: "Ana phone"}],
    others_count: noOneElse ? 0 : 1,
    no_one_else: noOneElse,
  }],
});

function page({sos = savedSos(), api = async () => checkResult(false)} = {}) {
  const view = new Sos();
  const calls = [];
  view.t = (key, vars) => (vars?.ways ? `${key}:${vars.ways}` : key);
  view.config = {security: {sos}, notifications: {enabled: true, groups: {family: []}, devices: {}}};
  view.hass = {callApi: async (method, route, body) => {
    calls.push({method, route, body});
    return api(route, body);
  }};
  view._form = view._copySos(sos);
  return {view, calls};
}

const readinessTitles = view => view._readinessItems().filter(item => item.level === "warning").map(item => item.title);

test("the strong warning appears when no one else would be told", async () => {
  const {view, calls} = page({api: async () => checkResult(true)});
  await view._runRecipientCheck();
  assert.equal(calls[0].route, "home_alarm/sos/recipient_check");
  const alert = view._renderRecipientAlert();
  assert.match(alert, /role="alert"/);
  assert.match(alert, /sos\.recipients\.noOneElse/);
  assert.match(alert, /sos\.pins\.sosTitle/);
  assert.ok(readinessTitles(view).includes("sos.recipients.noOneElse"));
  assert.equal(english.panel.sos.recipients.noOneElse, "No one else would be told. Add another phone or person.");
});

test("no warning when someone else would be told, and names are shown", async () => {
  const {view} = page();
  await view._runRecipientCheck();
  assert.equal(view._renderRecipientAlert(), "");
  assert.ok(!readinessTitles(view).includes("sos.recipients.noOneElse"));
  assert.match(view._renderRecipientList(), /Ana phone/);
});

test("the warning stays quiet while SOS is off in the form", async () => {
  const {view} = page({sos: {...savedSos(), enabled: false}, api: async () => checkResult(true)});
  await view._runRecipientCheck();
  assert.equal(view._renderRecipientAlert(), "");
});

test("a failed check is never reported as ready", async () => {
  const {view} = page({api: async () => { throw new Error("offline"); }});
  await view._runRecipientCheck();
  assert.equal(view._recipientCheck.status, "failed");
  assert.match(view._renderRecipientList(), /sos\.recipients\.unavailable/);
  assert.ok(readinessTitles(view).includes("sos.recipients.unavailable"));
  const hero = view._renderHero();
  assert.doesNotMatch(hero, /status-pill ready/);
  assert.doesNotMatch(hero, /sos\.status\.ready/);
});

test("a malformed answer counts as a failed check", async () => {
  const {view} = page({api: async () => ({ok: true})});
  await view._runRecipientCheck();
  assert.equal(view._recipientCheck.status, "failed");
});

test("a check still loading makes no ready claim", () => {
  const {view} = page();
  assert.equal(view._recipientCheck.status, "loading");
  assert.ok(readinessTitles(view).includes("sos.recipients.checking"));
  assert.doesNotMatch(view._renderHero(), /status-pill ready/);
});

test("a check with no way to start SOS makes no ready claim", async () => {
  const {view} = page({api: async () => ({schema_version: 1, notifications_enabled: true, no_one_else: false, ways: []})});
  await view._runRecipientCheck();
  assert.ok(readinessTitles(view).includes("sos.recipients.noWays"));
  assert.doesNotMatch(view._renderHero(), /status-pill ready/);
});

test("routine state updates do not repeat the check, but a changed choice does", () => {
  const {view} = page();
  view._syncRecipientCheck(new Map([["config", undefined]]));
  const seq = view._recipientSeq;
  view._syncRecipientCheck(new Map([["hass", view.hass]]));
  assert.equal(view._recipientSeq, seq);
  view._recipientCheck = {status: "ready", data: checkResult(false)};
  view._patchTargets({devices: ["phone_b"]});
  view._syncRecipientCheck(new Map([["_form", {}]]));
  assert.equal(view._recipientCheck.status, "loading");
  assert.ok(view._recipientSeq > seq);
  clearTimeout(view._recipientTimer);
});

test("an old answer cannot replace the answer for a newer choice", async () => {
  let release;
  const {view} = page({api: () => new Promise(resolve => { release = resolve; })});
  const running = view._runRecipientCheck();
  view._recipientSeq += 1;
  release(checkResult(false));
  await running;
  assert.equal(view._recipientCheck.status, "loading");
});

test("only unsaved choices are sent as a draft", async () => {
  const {view, calls} = page();
  await view._runRecipientCheck();
  assert.equal(calls[0].body.draft, undefined);
  view._patchTargets({devices: ["phone_b"]});
  await view._runRecipientCheck();
  assert.deepEqual(JSON.parse(JSON.stringify(calls[1].body.draft)), {
    notification_targets: {groups: ["family"], devices: ["phone_b"], users: []},
    sos_pin_enabled: true,
    duress_pin_enabled: true,
    sos_behavior: "trigger_alarm",
    duress_behavior: "silent_duress",
  });
});

test("the warning does not block Save", async () => {
  const {view} = page({api: async () => checkResult(true)});
  await view._runRecipientCheck();
  view._patch({sos_behavior: "loud_panic"});
  view._save();
  assert.equal(view.events.length, 1);
  assert.equal(view.events[0].detail.section, "security_sos");
});

test("opening the guide writes nothing and leaves the form clean", () => {
  const {view, calls} = page();
  const before = JSON.stringify(view._form);
  view._openGuide();
  for (let step = 0; step < 4; step += 1) {
    view._guideStep = step;
    assert.ok(view._renderGuide());
  }
  view._closeGuide();
  assert.equal(view._dirty, false);
  assert.equal(view.events.length, 0);
  assert.equal(JSON.stringify(view._form), before);
  assert.equal(calls.length, 0);
});

test("the guide keeps a behavior it does not offer by default", () => {
  const {view} = page();
  view._openGuide();
  view._guideStep = 1;
  assert.match(view._renderGuide(), /value=trigger_alarm \?selected=true/);
});

test("the guide saves the same payload as the existing Save", () => {
  const change = view => {
    view._patch({sos_pin_enabled: false, sos_behavior: "incident_only"});
    view._patchTargets({devices: ["phone_b"]});
  };
  const cards = page().view;
  change(cards);
  cards._save();
  const guided = page().view;
  guided._openGuide();
  change(guided);
  guided._guideSave();
  assert.equal(guided.events[0].detail.section, "security_sos");
  assert.equal(JSON.stringify(guided.events[0].detail.data), JSON.stringify(cards.events[0].detail.data));
});

test("the guide shows why a save was held back", () => {
  const {view} = page({sos: {...savedSos(), sos_pin_enabled: false, sos_pin_is_default: true}});
  view._openGuide();
  view._patch({sos_pin_enabled: true});
  view._guideSave();
  assert.equal(view.events.length, 0);
  const guide = view._renderGuide();
  assert.match(guide, /sos\.errors\.confirmDefaultSosPin/);
  assert.match(guide, /sos\.pins\.confirmDefaultPin/);
});

test("the safe test uses its own route and distinguishes sending from receiving", async () => {
  const {view, calls} = page({api: async route => {
    assert.equal(route, "home_alarm/sos/safe_test");
    return {ok: true, results: [
      {id: "a", name: "Ana phone", outcome: "sent"},
      {id: "b", name: "Bo phone", outcome: "unknown"},
      {id: "c", name: "Cy phone", outcome: "failed"},
    ]};
  }});
  view._patchTargets({devices: ["a"]});
  view._openGuide();
  view._guideStep = 3;
  await view._sendSafeTest();
  assert.equal(calls.length, 1);
  assert.deepEqual([...calls[0].body.draft.notification_targets.devices], ["a"]);
  assert.equal(view.events.length, 0);
  const shown = view._renderGuide();
  assert.match(shown, /Ana phone/);
  assert.match(shown, /sos\.guide\.sent/);
  assert.match(shown, /sos\.guide\.unknown/);
  assert.match(shown, /sos\.guide\.failed/);
  const source = fs.readFileSync(new URL("../custom_components/home_alarm/www/home_alarm/components/sos.js", import.meta.url), "utf8");
  const body = source.slice(source.indexOf("async _sendSafeTest"), source.indexOf("_renderSafeTest("));
  assert.doesNotMatch(body, /security_sos_test/);
});

test("the receipt check updates a sent result without sending again", async () => {
  const {view, calls} = page({api: async route => {
    if (route === "home_alarm/sos/safe_test") {
      return {ok:true, test_id:"test-1", results:[{id:"a", name:"Ana phone", outcome:"sent"}]};
    }
    return {ok:true, results:[{id:"a", name:"Ana phone", outcome:"received", receipt_confirmed:true}]};
  }});
  view._openGuide();
  await view._sendSafeTest();
  assert.match(view._renderSafeTest(), /sos\.guide\.sent/);
  await view._refreshSafeTestReceipts();
  assert.equal(calls[1].method, "GET");
  assert.equal(calls[1].route, "home_alarm/sos/safe_test?test_id=test-1");
  assert.match(view._renderSafeTest(), /sos\.guide\.received/);
});

test("a legacy test result cannot claim a receipt without confirmation", async () => {
  const {view} = page({api: async () => ({
    ok: true, results: [{id:"a", name:"Ana phone", outcome:"received"}],
  })});
  await view._sendSafeTest();
  assert.match(view._renderSafeTest(), /sos\.guide\.sent/);
  assert.doesNotMatch(view._renderSafeTest(), /sos\.guide\.received/);
});
test("reopening the guide and hitting the cooldown preserves the pending receipt", async () => {
  let sends = 0;
  const {view} = page({api: async route => {
    if (route.includes("?test_id=")) {
      return {ok:true, results:[{id:"a", name:"Ana phone", outcome:"received", receipt_confirmed:true}]};
    }
    return ++sends === 1
      ? {ok:true, test_id:"test-1", results:[{id:"a", name:"Ana phone", outcome:"sent"}]}
      : {ok:false, error:"safe_test_cooldown", results:[]};
  }});
  view._openGuide();
  await view._sendSafeTest();
  view._closeGuide();
  view._openGuide();
  assert.match(view._renderSafeTest(), /sos\.guide\.sent/);
  await view._sendSafeTest();
  assert.match(view._renderSafeTest(), /sos\.guide\.cooldown/);
  assert.match(view._renderSafeTest(), /sos\.guide\.sent/);
  await view._refreshSafeTestReceipts();
  assert.match(view._renderSafeTest(), /sos\.guide\.received/);
});

test("two simultaneous safe-test receipt checks share one lookup", async () => {
  let finish;
  const {view, calls} = page({api: async route => {
    if (!route.includes("?test_id=")) {
      return {ok:true, test_id:"test-1", results:[{id:"a", name:"Ana phone", outcome:"sent"}]};
    }
    return new Promise(resolve => { finish = resolve; });
  }});
  view._openGuide();
  await view._sendSafeTest();
  const first = view._refreshSafeTestReceipts();
  const second = view._refreshSafeTestReceipts();
  assert.equal(calls.filter(call => call.method === "GET").length, 1);
  finish({ok:true, results:[{id:"a", name:"Ana phone", outcome:"received", receipt_confirmed:true}]});
  await Promise.all([first, second]);
  assert.match(view._renderSafeTest(), /sos\.guide\.received/);
});

test("the safe test explains cooldown and a failed request", async () => {
  const cooldown = page({api: async () => ({ok: false, error: "safe_test_cooldown", results: []})}).view;
  cooldown._openGuide();
  cooldown._guideStep = 3;
  await cooldown._sendSafeTest();
  assert.match(cooldown._renderGuide(), /sos\.guide\.cooldown/);
  const failed = page({api: async () => { throw new Error("offline"); }}).view;
  failed._openGuide();
  failed._guideStep = 3;
  await failed._sendSafeTest();
  assert.match(failed._renderGuide(), /sos\.guide\.testFailed/);
});

function registrations(confirm) {
  const Devices = loadComponent("devices.js", confirm);
  const view = new Devices();
  const calls = [];
  view.t = key => key;
  view.config = {security: {sos: {enabled: true}}};
  view._registrationBusy = new Set();
  view._registrationSelection = new Set();
  view.hass = {callApi: async (method, route, body) => {
    calls.push({method, route, body});
    return {devices: [], mobile_devices: [], affected: 1};
  }};
  return {view, calls};
}

const phone = (extra = {}) => ({
  mobile_device_id: "m1",
  status: "active",
  usage_profile: "personal",
  sos_button_enabled: false,
  sos_button_eligible: true,
  ...extra,
});

test("turning the phone button on asks first and sends the exact action", async () => {
  const confirm = {value: true, calls: []};
  const {view, calls} = registrations(confirm);
  await view._setSosButton(phone(), true);
  assert.deepEqual(confirm.calls, ["devices.notificationDevices.registrations.sosButton.confirm"]);
  assert.deepEqual(JSON.parse(JSON.stringify(calls[0].body)), {
    action: "sos_button_on", mobile_device_ids: ["m1"], confirmed: true,
  });
  assert.equal(calls[0].route, "home_alarm/mobile_app_devices/manage");
});

test("declining the confirmation sends nothing", async () => {
  const confirm = {value: false, calls: []};
  const {view, calls} = registrations(confirm);
  await view._setSosButton(phone(), true);
  assert.equal(confirm.calls.length, 1);
  assert.equal(calls.length, 0);
});

test("turning the phone button off needs no confirmation", async () => {
  const confirm = {value: false, calls: []};
  const {view, calls} = registrations(confirm);
  await view._setSosButton(phone({sos_button_enabled: true}), false);
  assert.equal(confirm.calls.length, 0);
  assert.deepEqual(JSON.parse(JSON.stringify(calls[0].body)), {
    action: "sos_button_off", mobile_device_ids: ["m1"],
  });
});

test("rows that are not eligible show no control", () => {
  const {view} = registrations();
  assert.equal(view._renderSosButtonControl(phone({sos_button_eligible: false, usage_profile: "shared_alarm_interface"}), false), "");
  assert.equal(view._renderSosButtonControl(phone({sos_button_eligible: false, status: "pending"}), false), "");
  assert.match(view._renderSosButtonControl(phone(), false), /sosButton\.title/);
});

test("an enabled button explains that it stays hidden while SOS is off", () => {
  const {view} = registrations();
  view.config = {security: {sos: {enabled: false}}};
  assert.match(view._renderSosButtonControl(phone({sos_button_enabled: true}), false), /sosButton\.hiddenUntilOn/);
  assert.doesNotMatch(view._renderSosButtonControl(phone(), false), /sosButton\.hiddenUntilOn/);
  view.config = {security: {sos: {enabled: true}}};
  assert.doesNotMatch(view._renderSosButtonControl(phone({sos_button_enabled: true}), false), /sosButton\.hiddenUntilOn/);
});

test("phone-visible button strings never name the hidden PIN type", () => {
  const strings = english.panel.devices.notificationDevices.registrations.sosButton;
  assert.doesNotMatch(JSON.stringify(strings).toLowerCase(), /duress/);
});

test("the PIN card tells a changed PIN from the default, and says when SOS is off", () => {
  const card = extra => page({sos: {...savedSos(), ...extra}}).view._renderPinCard();
  const count = (text, key) => text.split(key).length - 1;
  const untouched = card({enabled: false, duress_pin_is_default: true, sos_pin_is_default: true, ack_clear_pin_is_default: true});
  assert.equal(count(untouched, "sos.pins.defaultPinHelp"), 2);
  assert.equal(count(untouched, "sos.pins.defaultPinChanged"), 0);
  assert.equal(count(untouched, "sos.pins.offWarning"), 0);
  const changed = {duress_pin_is_default: false, sos_pin_is_default: true, ack_clear_pin_is_default: true};
  const off = card({enabled: false, ...changed});
  assert.equal(count(off, "sos.pins.duressDefaultPin"), 0);
  assert.equal(count(off, "sos.pins.sosDefaultPin"), 1);
  assert.equal(count(off, "sos.pins.defaultPinChanged"), 1);
  assert.equal(count(off, "sos.pins.offWarning"), 1);
  assert.equal(count(card({enabled: true, ...changed}), "sos.pins.offWarning"), 0);
});

test("only a running incident is Active, and a changed PIN has no status", () => {
  const {view} = page();
  const changed = {action: "duress_pin_changed"}, older = {action: "sos_triggered"}, newest = {action: "sos_triggered"};
  const rows = [changed, newest, older];
  view.config.security_runtime = {sos_active: true};
  assert.equal(view._incidentStatus(changed, rows), "");
  assert.doesNotMatch(view._incidentMeta(changed), /sos\.behaviors/);
  assert.equal(view._incidentStatus(newest, rows), "sos.incidents.statusCreated");
  assert.equal(view._incidentStatus(older, rows), "sos.incidents.statusCleared");
  view.config.security_runtime = {sos_active: false};
  assert.equal(view._incidentStatus(newest, rows), "sos.incidents.statusCleared");
  assert.equal(view._incidentStatus({action: "sos_cleared_by_incident_control_pin"}, rows), "sos.incidents.statusCleared");
});

test("adding an emergency source does not ask for a PIN change", () => {
  const {view} = page();
  view._openSourceDialog();
  const text = view._renderSourceDialog();
  assert.doesNotMatch(text, /sos\.pins\.adminPinDialogHelp/);
  assert.match(text, /setupWizard\.sos\.adminPinHelp/);
  assert.ok(english.panel.setupWizard.sos.adminPinHelp);
});

test("a refused Save says why beside the button that was pressed", () => {
  const {view} = page({sos: {...savedSos(), enabled: false, duress_pin_is_default: true}});
  view._patch({enabled: true});
  const shown = card => card.split("sos.errors.confirmDefaultDuressPin").length - 1;
  assert.equal(shown(view._renderBehaviorCard()), 0);
  view._save("behavior");
  assert.equal(view.events.length, 0);
  assert.equal(shown(view._renderBehaviorCard()), 1);
  assert.equal(shown(view._renderPinCard()), 1);
  assert.equal(shown(view._renderSaveRow("notifications")), 0);
  view._save("pins");
  assert.equal(shown(view._renderBehaviorCard()), 0);
  assert.equal(shown(view._renderPinCard()), 1);
});

test("a PIN changed while other edits are unsaved no longer counts as the default", () => {
  const before = {...savedSos(), sos_pin_enabled: false, sos_pin_is_default: true};
  const {view} = page({sos: before});
  view._patch({sos_pin_enabled: true, sos_behavior: "loud_panic"});
  view._save("pins");
  assert.equal(view._pinError, "sos.errors.confirmDefaultSosPin");
  assert.equal(view.events.length, 0);
  view.config = {...view.config, security: {sos: {...before, sos_pin_is_default: false}}};
  view.updated(new Map([["config", null]]));
  assert.equal(view._pinError, null);
  assert.equal(view._form.sos_pin_enabled, true);
  assert.equal(view._form.sos_behavior, "loud_panic");
  view._save("pins");
  assert.equal(view.events.at(-1).detail.section, "security_sos");
  assert.equal(view.events.at(-1).detail.data.sos_pin_enabled, true);
});
