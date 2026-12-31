import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import {
  resolveSensorSourceLabel,
  resolveSensorStateLabel,
  resolveSensorTypeLabel,
} from "../custom_components/home_alarm/www/card/rubise-alarm-card-i18n.js";
import { loadCatalog } from "../custom_components/home_alarm/www/home_alarm/i18n/index.js?v=265";

test("card sensor rows show readable labels instead of raw keys", () => {
  assert.equal(resolveSensorStateLabel("closed", "en"), "Closed");
  assert.equal(resolveSensorStateLabel("no_motion", "en"), "No motion");
  assert.equal(resolveSensorTypeLabel("window", "en"), "Window");
  assert.equal(resolveSensorSourceLabel("ha_entity", "en"), "Home Assistant");
  assert.equal(resolveSensorSourceLabel("rf_bridge", "en"), "RF Bridge");
  assert.equal(resolveSensorSourceLabel("custom", "en"), "Custom sensor");
});

test("unknown values are humanized or left out, never shown raw", () => {
  assert.equal(resolveSensorStateLabel("door_ajar", "en"), "Door ajar");
  assert.equal(resolveSensorTypeLabel("unknown", "en"), "");
  assert.equal(resolveSensorSourceLabel("unknown", "en"), "");
  assert.equal(resolveSensorStateLabel("", "en"), "");
});

test("card sensor labels follow the card language", async () => {
  await loadCatalog("de");
  assert.equal(resolveSensorStateLabel("closed", "de"), "Geschlossen");
  assert.equal(resolveSensorTypeLabel("motion", "de"), "Bewegung");
  assert.equal(resolveSensorSourceLabel("ha_entity", "de"), "Home Assistant");
});

test("the card renders sensor meta through the label helpers", async () => {
  const card = await readFile(new URL("../custom_components/home_alarm/www/card/rubise-alarm-card.js", import.meta.url), "utf8");
  const meta = card.slice(card.indexOf("  _sensorMeta(sensor) {"), card.indexOf("  _sensorTime(sensor) {"));
  assert.match(meta, /resolveSensorStateLabel\(sensor\.state \|\| sensor\.event, language\)/);
  assert.match(meta, /resolveSensorTypeLabel\(sensor\.type, language\)/);
  assert.match(meta, /resolveSensorSourceLabel\(sensor\.source, language\)/);
  assert.doesNotMatch(meta, /parts\.push\(sensor\.source\)/);
});
