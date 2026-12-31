import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const recipes = readFileSync(new URL("../custom_components/home_alarm/www/home_alarm/components/recipes.js", import.meta.url), "utf8");
const english = readFileSync(new URL("../custom_components/home_alarm/www/home_alarm/i18n/en.js", import.meta.url), "utf8");

test("the recipe editor carries the confirmed-location switch through load and save", () => {
  assert.match(recipes, /require_confirmed_location: true,/);
  assert.match(recipes, /require_confirmed_location: profile\.require_confirmed_location !== false/);
  assert.match(recipes, /require_confirmed_location: f\.require_confirmed_location !== false/);
  assert.match(recipes, /recipes\.locationAware\.fields\.requireConfirmedLocation"/);
  assert.match(recipes, /recipes\.locationAware\.fields\.requireConfirmedLocationHelp"/);
});

test("the phone summary shows a departure range only when one is set", () => {
  assert.match(recipes, /reporting\?\.departure_grace_meters > 0/);
  assert.match(recipes, /departureSystem\.departureGrace"/);
});

test("turning the wait off is described as an end-of-countdown choice", () => {
  assert.match(english, /"requireConfirmedLocationHelp": "When off, RUBISE arms when the countdown ends, even if this phone cannot send a fresh location\./);
});

test("the new panel strings exist", () => {
  for (const key of ["requireConfirmedLocation", "requireConfirmedLocationHelp", "departureGrace", "arm_now"]) {
    assert.ok(english.includes(`"${key}":`), key);
  }
});
