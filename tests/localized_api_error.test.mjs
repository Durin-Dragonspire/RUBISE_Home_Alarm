import assert from "node:assert/strict";
import test from "node:test";
import { pathToFileURL } from "node:url";
import path from "node:path";

const moduleUrl = pathToFileURL(path.resolve("www/home_alarm/utils.js")).href;
const { formatLocalizedApiError } = await import(moduleUrl);
const catalog = {
  "errors.unexpected": "Localized generic failure",
  "errors.permission_denied": "Localized permission failure",
};
const t = (key) => catalog[key] || key;

test("localized API formatter translates structured JSON error codes", () => {
  const error = { body: JSON.stringify({ code: "permission_denied" }) };
  assert.equal(formatLocalizedApiError(error, t), "Localized permission failure");
});

test("localized API formatter never exposes arbitrary server exception text", () => {
  const error = { status: 504, message: "Response error: 504 from internal host secret.local" };
  assert.equal(formatLocalizedApiError(error, t), "Localized generic failure");
});
