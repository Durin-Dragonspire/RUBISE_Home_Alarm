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

const en = (await import("../custom_components/home_alarm/www/home_alarm/i18n/en.js")).default;
await import("../custom_components/home_alarm/www/home_alarm/components/mqtt_manager.js?reader-mode-test=1");
const Manager = [...registry.values()].find(cls => cls.prototype._renderReaderModeNotices);

const text = value => Array.isArray(value) ? value.map(text).join("")
  : value?.strings ? value.strings.map((part, index) => part + text(value.values[index] ?? "")).join("")
    : typeof value === "function" ? "" : String(value ?? "");
const handlers = value => value?.strings ? value.values.flatMap(handlers) : typeof value === "function" ? [value] : [];

function setup(reader) {
  const manager = new Manager();
  manager.t = (key, vars = {}) => {
    const find = root => key.split(".").reduce((node, part) => node?.[part], root);
    const label = find(en) ?? find(en.panel);
    return typeof label === "string" ? label.replace(/\{\{(\w+)\}\}/g, (_, name) => vars[name]) : key;
  };
  const saved = [];
  manager._saveCredentialReader = value => saved.push(value);
  const view = manager._renderReaderModeNotices(reader, reader.operation_mode, false);
  return { saved, text: text(view), handlers: handlers(view) };
}

const reader = {
  reader_id: "gate", source_type: "mqtt", security_capability: "authentication",
  operation_mode: "authenticate_pending_action", unapplied_operation_mode: "identity_only",
};

test("an ignored choice offers both modes and saves the one picked", () => {
  const view = setup(reader);
  assert.match(view.text, /“Identify only” here earlier, but it still works as “Authenticate pending action”/);
  assert.match(view.text, /Use: Identify only[\s\S]*Use: Authenticate pending action/);
  view.handlers[0]();
  assert.equal(view.saved[0].operation_mode, "identity_only");
  view.handlers[1]();
  assert.equal(view.saved[1].operation_mode, "authenticate_pending_action");
  assert.equal(view.saved[1].unapplied_operation_mode, null);
});

test("a new reader only identifies people until somebody chooses more", () => {
  const manager = new Manager();
  let saved;
  manager._saveCredentialReader = value => { saved = value; };
  manager._addMqttTagReader();
  assert.equal(saved.operation_mode, "identity_only");
  assert.equal(saved.direct_action, null);
});

test("the page says when reader trust blocks the chosen mode", () => {
  const limited = (operation_mode, security_capability) =>
    setup({ operation_mode, security_capability }).text.includes("Reader trust is too low");
  assert.equal(limited("direct_action", "authentication"), true);
  assert.equal(limited("authenticate_pending_action", "identity_only"), true);
  assert.equal(limited("identity_only", "untrusted"), true);
  assert.equal(limited("direct_action", "direct_action"), false);
  assert.equal(limited("authenticate_pending_action", "direct_action"), false);
  assert.equal(limited("identity_only", "identity_only"), false);
  assert.equal(limited("direct_action", undefined), false);
});
