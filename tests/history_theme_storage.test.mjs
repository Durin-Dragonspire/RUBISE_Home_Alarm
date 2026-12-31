import assert from "node:assert/strict";
import test from "node:test";

test("history theme remains usable when browser storage is blocked", async () => {
  const attributes = new Map();
  globalThis.window = {
    localStorage: {
      getItem() { throw new Error("storage blocked"); },
      setItem() { throw new Error("storage blocked"); },
    },
    matchMedia() {
      return {
        matches: false,
        addEventListener() {},
        addListener() {},
      };
    },
  };
  globalThis.document = {
    documentElement: {
      setAttribute(name, value) { attributes.set(name, value); },
    },
  };

  const theme = await import(`../custom_components/home_alarm/www/history/theme.js?audit=${Date.now()}`);
  assert.equal(theme.getSavedPreference(), "system");
  assert.equal(theme.getSavedHistoryTheme(), null);
  assert.equal(theme.getSavedHistoryUiElements(), null);
  assert.doesNotThrow(() => theme.setThemePreference("dark"));
  assert.doesNotThrow(() => theme.setHistoryTheme("red"));
  assert.doesNotThrow(() => theme.setHistoryUiElements("themed"));
  assert.equal(theme.resolveTheme("dark"), "dark");
  assert.equal(theme.setHistoryTheme("wine"), "red");
  assert.equal(theme.setHistoryUiElements("themed"), "themed");
  assert.equal(attributes.size, 0, "History must never restyle the HA document");
});
