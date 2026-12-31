import assert from "node:assert/strict";
import test from "node:test";
import { pathToFileURL } from "node:url";
import path from "node:path";

const moduleUrl = pathToFileURL(path.resolve("www/home_alarm/components/modal_focus_controller.js")).href;
const { ModalFocusController, deepActiveElement, modalTabStops } = await import(moduleUrl);

function element(name) {
  return { name, hidden: false, isConnected: true, focusCount: 0, getAttribute: () => null, focus() { this.focusCount += 1; } };
}

test("modal helper resolves nested shadow focus and filters hidden stops", () => {
  const leaf = element("leaf");
  const host = { shadowRoot: { activeElement: leaf } };
  assert.equal(deepActiveElement({ activeElement: host }), leaf);
  const visible = element("visible");
  const hidden = { ...element("hidden"), hidden: true };
  assert.deepEqual(modalTabStops({ querySelectorAll: () => [visible, hidden] }), [visible]);
});

test("modal controller traps boundary tabs, handles Escape, and restores focus", () => {
  const previous = element("previous");
  const first = element("first");
  const last = element("last");
  const listeners = new Map();
  const documentRef = {
    activeElement: previous,
    addEventListener: (name, callback) => listeners.set(name, callback),
    removeEventListener: (name) => listeners.delete(name),
  };
  const host = { renderRoot: { querySelector: () => first, querySelectorAll: () => [first, last] } };
  let escaped = 0;
  const controller = new ModalFocusController(host, () => escaped += 1, documentRef);
  controller.activate(".initial");
  assert.equal(first.focusCount, 1);
  documentRef.activeElement = last;
  let prevented = 0;
  listeners.get("keydown")({ key: "Tab", shiftKey: false, preventDefault: () => prevented += 1 });
  assert.equal(first.focusCount, 2);
  assert.equal(prevented, 1);
  listeners.get("keydown")({ key: "Escape", preventDefault() {}, stopPropagation() {} });
  assert.equal(escaped, 1);
  controller.deactivate();
  assert.equal(previous.focusCount, 1);
  assert.equal(listeners.has("keydown"), false);
});
