import assert from "node:assert/strict";
import test from "node:test";

const registry = new Map();
class FakeLitElement extends EventTarget {
  requestUpdate() {}
}
globalThis.HTMLElement = FakeLitElement;
globalThis.window = { LitElement: FakeLitElement, html: (...parts) => parts, css: (...parts) => parts };
globalThis.customElements = {
  get: name => registry.get(name),
  define: (name, component) => registry.set(name, component),
};
await import("../custom_components/home_alarm/www/home_alarm/components/notifications.js");

function escalationCount(escalation) {
  const page = new (registry.get("ha-alarm-notifications"))();
  page.config = { notifications: {}, escalation };
  return page._notificationSummaryItems().at(-1).value;
}

test("the summary counts the escalations that are on", () => {
  assert.equal(escalationCount(undefined), "0");
  assert.equal(escalationCount({ alarm: { enabled: true }, sos: { enabled: false } }), "1");
  assert.equal(escalationCount({ alarm: { enabled: true }, sos: { enabled: true } }), "2");
});
