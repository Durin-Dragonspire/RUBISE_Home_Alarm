import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(
  new URL("../custom_components/home_alarm/www/home_alarm/utils.js", import.meta.url),
  "utf8",
);
const moduleUrl = `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
const {
  formatApiError,
  formatDateTime,
  formatLocalDate,
  formatTime,
  normalizeClockFormat,
  shouldUse12HourClock,
} = await import(moduleUrl);
const cardHelperSource = await readFile(
  new URL("../custom_components/home_alarm/www/card/rubise-alarm-card-helpers.js", import.meta.url),
  "utf8",
);
const cardHelperModuleUrl = `data:text/javascript;base64,${Buffer.from(cardHelperSource).toString("base64")}`;
const {
  formatActivityClock,
  formatActivityElapsed,
  formatActivityTime,
  formatElapsedDuration,
} = await import(cardHelperModuleUrl);
const historyUtilsSource = (
  await readFile(new URL("../custom_components/home_alarm/www/history/utils.js", import.meta.url), "utf8")
).replace(/\.\.\/home_alarm\/utils\.js\?v=\d+/, moduleUrl);
const historyUtilsModuleUrl = `data:text/javascript;base64,${Buffer.from(historyUtilsSource).toString("base64")}`;
const { groupByLocalDate } = await import(historyUtilsModuleUrl);

test("normalizes clock preferences without changing machine time values", () => {
  assert.equal(normalizeClockFormat("12H"), "12h");
  assert.equal(normalizeClockFormat("24h"), "24h");
  assert.equal(normalizeClockFormat("invalid"), "auto");
  assert.equal(shouldUse12HourClock("12h", "pt-PT"), true);
  assert.equal(shouldUse12HourClock("24h", "en-US"), false);
});

test("formats structured API errors without object stringification", () => {
  assert.equal(
    formatApiError({ body: { error: { code: "device_not_found" } } }, "fallback"),
    "device_not_found",
  );
  assert.equal(
    formatApiError({ body: { message: { reason: "save_conflict" } } }, "fallback"),
    "save_conflict",
  );
  assert.equal(formatApiError({}, "fallback"), "fallback");
  assert.notEqual(formatApiError({ error: {} }, "fallback"), "[object Object]");
});

test("formats midnight and noon correctly in both clock modes", () => {
  assert.match(formatTime("00:00", { language: "en-US", clockFormat: "12h" }), /12:00\s*AM/i);
  assert.match(formatTime("12:00", { language: "en-US", clockFormat: "12h" }), /12:00\s*PM/i);
  assert.match(formatTime("00:00", { language: "en-US", clockFormat: "24h" }), /24:00|00:00/);
  assert.match(formatTime("12:00", { language: "en-US", clockFormat: "24h" }), /12:00/);
});

test("uses the requested HA timezone instead of the browser timezone", () => {
  const instant = "2026-06-25T07:00:00Z";
  assert.match(formatTime(instant, {
    language: "en-GB",
    clockFormat: "24h",
    timeZone: "Europe/Lisbon",
  }), /08:00/);
  assert.match(formatTime(instant, {
    language: "en-GB",
    clockFormat: "24h",
    timeZone: "America/New_York",
  }), /03:00/);
});

test("date and date-time formatting respect timezone day boundaries", () => {
  const instant = "2026-01-01T00:30:00Z";
  assert.equal(formatLocalDate(instant, {
    language: "en-CA",
    timeZone: "America/New_York",
    isoLike: true,
  }), "2025-12-31");
  assert.match(formatDateTime(instant, {
    language: "en-GB",
    clockFormat: "24h",
    timeZone: "Asia/Tokyo",
  }), /09:30/);
});

test("alarm card activity clocks use the requested HA timezone and clock mode", () => {
  const instant = "2026-01-01T00:30:00Z";
  assert.match(formatActivityClock(instant, {
    language: "en-US",
    clockFormat: "12h",
    timeZone: "America/New_York",
  }), /7:30\s*PM/i);
  assert.match(formatActivityClock(instant, {
    language: "en-GB",
    clockFormat: "24h",
    timeZone: "Asia/Tokyo",
  }), /09:30/);
});

test("alarm card elapsed activity rolls accumulated minutes into hours and days", () => {
  assert.equal(formatElapsedDuration(59), "00:59");
  assert.equal(formatElapsedDuration(3599), "59:59");
  assert.equal(formatElapsedDuration(3600), "01:00:00");
  assert.equal(formatElapsedDuration(49 * 3600 + 19 * 60 + 29), "2d 01:19:29");

  const now = Date.parse("2026-09-14T03:01:00Z");
  const event = "2026-09-12T01:42:31Z";
  assert.equal(formatActivityElapsed(event, { now }), "2d 01:18:29");
  assert.match(formatActivityTime(event, {
    mode: "both",
    now,
    language: "en-GB",
    clockFormat: "24h",
    timeZone: "Europe/Lisbon",
  }), /^02:42 \u00b7 2d 01:18:29$/);
});

test("history day grouping follows the HA timezone instead of the browser timezone", () => {
  const items = [{ ts: "2026-01-01T00:30:00Z" }];
  const newYork = groupByLocalDate(items, "ts", {
    language: "en-CA",
    timeZone: "America/New_York",
  });
  const tokyo = groupByLocalDate(items, "ts", {
    language: "en-CA",
    timeZone: "Asia/Tokyo",
  });
  assert.deepEqual([...newYork.keys()], ["2025-12-31"]);
  assert.deepEqual([...tokyo.keys()], ["2026-01-01"]);
});
