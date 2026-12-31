import assert from "node:assert/strict";
import test from "node:test";

const stored = new Map();
globalThis.localStorage = {
  getItem: key => stored.has(key) ? stored.get(key) : null,
  setItem: (key, value) => stored.set(key, String(value)),
};
const registry = new Map();
globalThis.customElements = { get: name => registry.get(name), define: (name, value) => registry.set(name, value) };
globalThis.HTMLElement = class {
  dispatchEvent(event) { (this.events ??= []).push(event); }
  querySelectorAll() { return []; }
  querySelector() { return null; }
};
class LitElement {
  constructor() { this.isConnected = true; }
  connectedCallback() {}
  disconnectedCallback() {}
}
const html = (strings, ...values) => ({ strings, values });
globalThis.window = { LitElement, html, css: undefined, customCards: [], innerWidth: 1200, innerHeight: 900 };

await import("../custom_components/home_alarm/www/card/rubise-alarm-card.js");
const { createLocalCountdown, DEFAULT_CONFIG, findAlarmEntity, getCountdownRemaining, sanitizeConfig } =
  await import("../custom_components/home_alarm/www/card/rubise-alarm-card-helpers.js");
const Card = registry.get("rubise-alarm-card");
const Editor = registry.get("rubise-alarm-card-editor");

const ENTITY = "alarm_control_panel.home_alarm";
const text = value => Array.isArray(value) ? value.map(text).join("")
  : value?.strings ? value.strings.map((part, i) => part + text(value.values[i])).join("")
  : ["string", "number"].includes(typeof value) ? String(value) : "";
const hassWith = (state, extra = {}) => ({
  language: "en", connected: true,
  states: { [ENTITY]: { state, attributes: {}, last_changed: "2026-01-01T00:00:00Z" } },
  ...extra,
});
const status = (extra = {}) => ({
  available: true, state: "disarmed", timers: {}, available_modes: [], overview_card: {}, ...extra,
});
function card({ config = {}, state = "disarmed", ...extra } = {}) {
  const element = new Card();
  element._scheduleRefresh = () => { element.refreshes = (element.refreshes || 0) + 1; };
  element.isConnected = false;
  element.setConfig({ entity: ENTITY, ...config });
  element.isConnected = true;
  element.hass = hassWith(state);
  element._status = element._lastGoodStatus = status({ state, ...extra });
  element._statusLoadedAt = Date.now();
  element._refreshEntityCache();
  return element;
}

test("SOS options follow the panel defaults unless the card sets them", () => {
  const defaults = { show_sos_button: true, sos_button_hold_seconds: 7, show_duress_incidents: true };
  const followed = card({ overview_card: defaults });
  assert.equal(followed._visibleSosButtonAction().holdSeconds, 7);
  assert.equal(followed._sosSetting("show_duress_incidents"), true);
  const own = card({ config: { show_sos_button: false }, overview_card: defaults });
  assert.equal(own._visibleSosButtonAction(), null);
  const untouched = card({ config: { show_sos_button: "auto" } });
  stored.clear();
  assert.equal(untouched._visibleSosButtonAction(), null);
  assert.equal(untouched._sosSetting("show_sos_incidents"), true);
});

test("the wall layout offers the SOS button", () => {
  const element = card({ config: { show_sos_button: true } });
  assert.match(text(element._renderCardBody("wall", 0, 0)), /sac-visible-sos-button/);
});

test("the last known state is shown only during the grace period", t => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_800_000_000_000 });
  const element = card({ config: { unavailable_grace_seconds: 5 }, state: "armed_away" });
  // Home Assistant keeps the old states while its connection is down.
  element.hass = { ...element.hass, connected: false };
  element._refreshEntityCache();
  t.mock.timers.tick(4000);
  element._expireVisualState();
  assert.equal(element._effectiveStatus().state, "armed_away");
  assert.equal(element._resolveDisplayEntity().stale, true);
  t.mock.timers.tick(2000);
  element._expireVisualState();
  assert.equal(element._effectiveStatus().state, "unavailable");
  assert.equal(element._resolveDisplayEntity().unavailable, true);
  element.hass = hassWith("disarmed");
  element._refreshEntityCache();
  assert.equal(element._effectiveStatus().state, "disarmed");
  assert.equal(element.refreshes, 1);
});

test("a failing status request does not hide a live alarm entity", t => {
  t.mock.timers.enable({ apis: ["Date"], now: 1_800_000_000_000 });
  const element = card({ config: { unavailable_grace_seconds: 5 }, state: "armed_home" });
  element._markStatusUnavailable();
  assert.equal(element._applyLastKnownStatus(), true);
  t.mock.timers.tick(60_000);
  element._expireVisualState();
  assert.equal(element._effectiveStatus().state, "armed_home");
});

test("typed digits and the chosen command clear together after the timeout", t => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"] });
  const element = card({ config: { pin_entry_mode: "text", pin_clear_timeout: 5000 } });
  element._selectedCommand = "arm_away";
  element._typePin("12a3");
  assert.equal(element._pin, "123");
  t.mock.timers.tick(5000);
  assert.equal(element._pin, "");
  assert.equal(element._selectedCommand, null);
});

test("the arm anyway question expires and goes away when the alarm changes", t => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout"], now: 1_800_000_000_000 });
  const element = card({ config: { pin_takeover_timeout: 20 } });
  const ask = () => element._showOpenSensorPrompt("arm_away", "1234", { open_sensors: [{ name: "Door" }] });
  ask();
  t.mock.timers.tick(19_000);
  element._expireVisualState();
  assert.ok(element._openSensorPrompt);
  t.mock.timers.tick(1000);
  element._expireVisualState();
  assert.equal(element._openSensorPrompt, null);
  ask();
  element._applyImmediateAlarmState("armed_home");
  assert.equal(element._openSensorPrompt, null);
});

test("countdowns and credential expiry use Home Assistant's clock", t => {
  const local = Date.parse("2026-01-01T12:00:00Z");
  t.mock.timers.enable({ apis: ["Date"], now: local });
  const element = card();
  element._syncServerClock("2026-01-01T12:00:01Z", local, local);
  assert.equal(element._clockOffset, 0);
  element._syncServerClock("2026-01-01T12:02:00Z", local, local);
  assert.equal(element._clockOffset, 120_000);
  element._syncCountdown(status({ timers: { kind: "exit_delay", total: 60, ends_at: "2026-01-01T12:02:30Z" } }));
  assert.equal(element._countdownDisplay().remaining, 30);
  const auth = { active: true, expires_at: "2026-01-01T12:01:00Z" };
  assert.equal(element._activeCredentialAuth(status({ credential_auth: auth })), null);
});

test("a countdown without an offset is unchanged", () => {
  const now = Date.parse("2026-01-01T12:00:00Z");
  const countdown = createLocalCountdown({ kind: "entry_delay", ends_at: "2026-01-01T12:00:10Z" }, { now });
  assert.equal(getCountdownRemaining(countdown, now), 10);
});

test("a renamed alarm entity is found by its integration", () => {
  const hass = {
    states: { "alarm_control_panel.garage": {}, "alarm_control_panel.house": {} },
    entities: { "alarm_control_panel.house": { platform: "home_alarm" } },
  };
  assert.equal(findAlarmEntity(hass, ENTITY), "alarm_control_panel.house");
});

test("automatic settings survive sanitizing and bad numbers become automatic", () => {
  assert.deepEqual(sanitizeConfig({}).show_sos_button, "auto");
  assert.equal(sanitizeConfig({ unavailable_grace_seconds: 0 }).unavailable_grace_seconds, 0);
  assert.equal(sanitizeConfig({ unavailable_grace_seconds: 99 }).unavailable_grace_seconds, 30);
  for (const value of ["", null, NaN, "x"]) {
    assert.equal(sanitizeConfig({ sos_button_hold_seconds: value }).sos_button_hold_seconds, "auto");
  }
});

test("the editor redraws for a language change, not for every state change", () => {
  const editor = new Editor();
  let draws = 0;
  const render = editor._render;
  editor._render = function draw() { draws += 1; render.call(this); };
  editor.setConfig({ entity: ENTITY });
  editor.hass = hassWith("disarmed");
  const before = draws;
  editor.hass = hassWith("armed_away");
  assert.equal(draws, before);
  editor.setConfig(sanitizeConfig({ entity: ENTITY }));
  assert.equal(draws, before);
  editor.hass = hassWith("armed_away", { language: "de" });
  assert.equal(draws, before + 1);
  assert.match(editor.innerHTML, /data-key="unavailable_grace_seconds" value=""/);
  assert.match(editor.innerHTML, /<select data-key="show_sos_button">\s*<option value="auto" selected>/);
});

test("the editor turns choices back into settings", () => {
  const editor = new Editor();
  const field = (tagName, key, value, type = "") => ({ tagName, type, value, dataset: { key } });
  assert.equal(editor._fieldValue(field("SELECT", "show_sos_button", "true")), true);
  assert.equal(editor._fieldValue(field("SELECT", "show_sos_button", "auto")), "auto");
  assert.equal(editor._fieldValue(field("INPUT", "unavailable_grace_seconds", "", "number")), "auto");
  assert.equal(editor._fieldValue(field("INPUT", "hidden_action_hold_seconds", "", "number")), DEFAULT_CONFIG.hidden_action_hold_seconds);
  assert.equal(editor._fieldValue(field("INPUT", "unavailable_grace_seconds", "12", "number")), 12);
});

test("only administrators ask for live updates; everyone else gets regular refreshes", async () => {
  for (const [user, mode, asked, polls] of [
    [{ is_admin: true }, "auto", 1, false], [{ is_admin: false }, "auto", 0, true],
    [undefined, "auto", 1, false], [{ is_admin: true }, "polling", 0, true],
  ]) {
    const element = card({ config: { update_mode: mode } });
    let calls = 0;
    element.hass = { ...element.hass, user, connection: { subscribeEvents: async () => { calls += 1; return () => {}; } } };
    element._pollTimer = null;
    await element._setupUpdates();
    assert.deepEqual([calls, Boolean(element._pollTimer)], [asked, polls], `${JSON.stringify(user)} ${mode}`);
    clearInterval(element._pollTimer);
  }
});
