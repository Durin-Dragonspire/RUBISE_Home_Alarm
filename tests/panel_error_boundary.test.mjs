import assert from "node:assert/strict";
import test from "node:test";
import { pathToFileURL } from "node:url";
import path from "node:path";

const moduleUrl = pathToFileURL(path.resolve("www/home_alarm/components/panel_error_boundary.js")).href;
const { isOwnedPanelRuntimeError } = await import(moduleUrl);

test("panel error boundary ignores failures from unrelated Home Assistant cards", () => {
  const panel = {};
  assert.equal(isOwnedPanelRuntimeError({ filename: "/local/community/weather-card/card.js" }, panel), false);
  assert.equal(isOwnedPanelRuntimeError({ error: { stack: "at other (/hacsfiles/chart/card.js:1:1)" } }, panel), false);
});

test("panel error boundary accepts panel modules and composed events from its panel", () => {
  const panel = {};
  assert.equal(isOwnedPanelRuntimeError({ filename: "/local/home_alarm/panel.js?v=27" }, panel), true);
  assert.equal(isOwnedPanelRuntimeError({ error: { stack: "at render (/local/home_alarm/components/users.js:1:1)" } }, panel), true);
  assert.equal(isOwnedPanelRuntimeError({ composedPath: () => [{}, panel] }, panel), true);
});
