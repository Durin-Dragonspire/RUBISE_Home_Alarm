import assert from "node:assert/strict";
import test from "node:test";

const elements = new Map();
globalThis.customElements = {
  get: name => elements.get(name),
  define: (name, definition) => elements.set(name, definition),
};
globalThis.window = {
  LitElement: class {},
  html: () => null,
  css: () => null,
  setTimeout,
  clearTimeout,
};
await import("../custom_components/home_alarm/www/home_alarm/components/home_zone_map.js");

function setup() {
  const MapElement = elements.get("rubise-home-zone-map");
  const map = new MapElement();
  const host = {
    card: null,
    contains(card) { return this.card === card; },
    replaceChildren(card = null) { this.card = card; },
  };
  map.renderRoot = { querySelector: () => host };
  const available = { states: { "zone.home": {} } };
  const unavailable = { states: {} };
  const helpers = { createCardElement: config => ({ config }) };
  return { map, host, available, unavailable, helpers };
}

test("a map load cannot replace the fallback after the Home zone disappears", async () => {
  const { map, host, available, unavailable, helpers } = setup();
  let resolveHelpers;
  window.loadCardHelpers = () => new Promise(resolve => { resolveHelpers = resolve; });
  map.hass = available;
  const loading = map._sync();
  map.hass = unavailable;
  await map._sync();
  resolveHelpers(helpers);
  await loading;
  assert.equal(map._status, "fallback");
  assert.equal(host.card, null);
});

test("the loaded map returns when the Home zone becomes available again", async () => {
  const { map, host, available, unavailable, helpers } = setup();
  window.loadCardHelpers = async () => helpers;
  map.hass = available;
  await map._sync();
  const card = host.card;
  map.hass = unavailable;
  await map._sync();
  assert.equal(map._status, "fallback");
  map.hass = { ...available };
  await map._sync();
  assert.equal(map._status, "ready");
  assert.equal(host.card, card);
  assert.equal(card.hass, map.hass);
});

test("live state updates share a pending load for the same map config", async () => {
  const { map, host, available, helpers } = setup();
  const attempts = [];
  window.loadCardHelpers = () => new Promise(resolve => attempts.push(resolve));
  map.hass = available;
  const loading = map._sync();
  map.hass = { ...available };
  const latest = map._sync();
  attempts.forEach(resolve => resolve(helpers));
  await Promise.all([loading, latest]);
  assert.equal(attempts.length, 1);
  assert.equal(host.card.hass, map.hass);
});
