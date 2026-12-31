import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import {test} from "node:test";
import english from "../custom_components/home_alarm/www/home_alarm/i18n/en.js";

const source = fs.readFileSync(new URL("../custom_components/home_alarm/www/history/components/tab-maintenance.js", import.meta.url), "utf8")
  .replace(/import\s*\{[\s\S]*?\}\s*from\s*"[^"]+";\r?\n/g, "")
  .replace("export {};", "");
let Component;
const template = (strings, ...values) => strings.reduce((text, part, i) => text + part +
  (Array.isArray(values[i]) ? values[i].join("") : values[i] ?? ""), "");
vm.runInNewContext(source, {
  getLit: () => ({LitElement: class {}, html: template, css: template}),
  customElements: {get: () => null, define: (_, value) => { Component = value; }},
});

test("history flush field defaults to 10 and exposes its numeric bounds", () => {
  const view = new Component();
  const rendered = view._renderSettings();
  assert.match(rendered, /id="history-flush-interval" type="number" min="2" max="60" step="1"/);
  assert.match(rendered, /\.value=10/);
  assert.match(rendered, /flushIntervalHelp/);
});

test("maintenance save sends and reloads the interval setting", async () => {
  const view = new Component();
  let body;
  view._adminPin = "test-pin";
  view._setSetting("flush_interval_seconds", 23);
  view.hass = {callApi: async (method, route, request) => {
    assert.equal(method, "POST");
    assert.equal(route, "home_alarm/history/settings");
    body = request;
    return {settings: {flush_interval_seconds: 23}};
  }};
  await view._saveSettings();
  assert.equal(body.settings.flush_interval_seconds, 23);
  assert.equal(view._settings.flush_interval_seconds, 23);
  assert.equal(view._error, "");
  assert.equal(view._busy, false);
  assert.match(english.history.maintenance.retention.flushIntervalHelp, /receipts.*immediately/);
});

test("merge interval is distinct from journal flushing and round-trips", async () => {
  const view = new Component();
  const rendered = view._renderSettings();
  assert.match(rendered, /id="history-merge-interval" type="number" min="1" max="1440" step="1"/);
  assert.match(rendered, /\.value=15/);
  let body;
  view._adminPin = "test-pin";
  view._setSetting("merge_interval_minutes", 30);
  view.hass = {callApi: async (_, __, request) => {
    body = request;
    return {settings: {merge_interval_minutes: 30, flush_interval_seconds: 10}};
  }};
  await view._saveSettings();
  assert.equal(body.settings.merge_interval_minutes, 30);
  assert.equal(view._settings.merge_interval_minutes, 30);
  assert.equal(view._settings.flush_interval_seconds, 10);
  assert.ok(english.history.maintenance.retention.mergeIntervalHelp);
  assert.match(rendered, /rfLearningHelp/);
  assert.match(english.history.maintenance.retention.rfLearningHelp, /RF learning/);
  assert.match(english.history.maintenance.retention.rfLearningHelp, /does not delete RF training/);
});
