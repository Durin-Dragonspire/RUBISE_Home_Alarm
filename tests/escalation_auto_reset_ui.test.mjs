import assert from "node:assert/strict";
import test from "node:test";
import english from "../custom_components/home_alarm/www/home_alarm/i18n/en.js";

const registry = new Map();
class FakeLitElement extends EventTarget {
  requestUpdate() {}
}
globalThis.HTMLElement = FakeLitElement;
globalThis.window = {
  LitElement: FakeLitElement,
  html: (...parts) => parts,
  css: (...parts) => parts,
};
globalThis.customElements = {
  get: name => registry.get(name),
  define: (name, component) => registry.set(name, component),
};

await import("../custom_components/home_alarm/www/home_alarm/components/notifications.js");
const Notifications = registry.get("ha-alarm-notifications");

const texts = value => Array.isArray(value) ? value.map(texts).join("") : typeof value === "string" ? value : "";

function card(kind, cfg, modes) {
  const view = new Notifications();
  view.t = (key, vars) => (key === "escalation.warning.autoReset" ? `${key}[${vars.modes}]` : key);
  view.config = { modes, notifications: { groups: {}, devices: {} } };
  view.hass = { states: {} };
  return texts(view._renderEscalationCard(kind, { enabled: true, delay_seconds: 600, targets: {}, ...cfg }));
}

const modes = {
  armed_home: { enabled: true, label: "Home", watchdog_retrigger: true, trigger_delay: 300 },
  armed_night: { enabled: true, label: "Night", watchdog_retrigger: true },
  armed_away: { enabled: true, label: "Away", watchdog_retrigger: true, trigger_delay: 900 },
  armed_vacation: { enabled: true, label: "Vacation", watchdog_retrigger: false, trigger_delay: 60 },
  armed_custom_bypass: { enabled: false, label: "Custom", watchdog_retrigger: true, trigger_delay: 60 },
};

test("the alarm card names the modes that reset before escalation", () => {
  assert.match(card("alarm", {}, modes), /escalation\.warning\.autoReset\[Home, Night\]/);
  assert.match(english.panel.escalation.warning.autoReset, /\{modes\}/);
});

test("no warning when escalation comes first, is off, or is for SOS", () => {
  assert.doesNotMatch(card("alarm", { delay_seconds: 120 }, modes), /warning\.autoReset/);
  assert.doesNotMatch(card("alarm", { enabled: false }, modes), /warning\.autoReset/);
  assert.doesNotMatch(card("sos", {}, modes), /warning\.autoReset/);
});
