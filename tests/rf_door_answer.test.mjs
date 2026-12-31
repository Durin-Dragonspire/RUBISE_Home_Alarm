import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const source = fs.readFileSync(new URL("../custom_components/home_alarm/www/home_alarm/components/rf_bridge/api/rf-bridge-api.js", import.meta.url), "utf8");
const { confirmPairing, saveDoorStateNow, updateSensor } = await import(`data:text/javascript,${encodeURIComponent(source)}`);

const stale = (revision) => Object.assign(new Error("409"), {
  status_code: 409,
  body: { error: "Configuration changed in another panel.", code: "stale_config_revision", sync: { revision } },
});
const server = (...answers) => {
  const sent = [];
  return { sent, callApi: async (_method, _path, body) => {
    sent.push({ ...body });
    const answer = answers.shift();
    if (answer instanceof Error) throw answer;
    return answer;
  } };
};

test("the door answer is saved although moving the door just changed the configuration", async () => {
  const hass = server(stale(19), stale(20), { status: "ok" });
  await saveDoorStateNow(hass, "sensor_1", "open");
  assert.deepEqual(hass.sent.map((body) => body.base_revision), [undefined, 19, 20]);
  assert.ok(hass.sent.every((body) => body.sensor_id === "sensor_1"
    && body.semantic_mapping_action === "now" && body.door_state === "open"));
});

test("the door answer gives up on a server that never settles, and on any other refusal", async () => {
  const busy = server(stale(1), stale(2), stale(3), stale(4), { status: "ok" });
  await assert.rejects(saveDoorStateNow(busy, "sensor_1", "open"), { code: "stale_config_revision" });
  assert.equal(busy.sent.length, 4);
  const refused = server(Object.assign(new Error("409"), { body: { error: "door_side_unknown" } }));
  await assert.rejects(saveDoorStateNow(refused, "sensor_1", "open"), { code: "door_side_unknown" });
  assert.equal(refused.sent.length, 1);
});

test("a paired door is saved although RUBISE just changed the configuration itself", async () => {
  const hass = server(stale(5), { status: "succeeded", sensor_id: "sensor_1" });
  const saved = await confirmPairing(hass, { review_id: "review_1", name: "Shed door", save_mode: "trusted" });
  assert.equal(saved.sensor_id, "sensor_1");
  assert.deepEqual(hass.sent.map((body) => [body.review_id, body.name, body.base_revision]),
    [["review_1", "Shed door", undefined], ["review_1", "Shed door", 5]]);
  const refused = server(Object.assign(new Error("409"), { body: { error: "no_pending_pairing_result" } }));
  await assert.rejects(confirmPairing(refused, {}), { code: "no_pending_pairing_result" });
  assert.equal(refused.sent.length, 1);
});

test("other sensor edits still stop when someone else changed the configuration", async () => {
  const hass = server(stale(19), { status: "ok" });
  await assert.rejects(updateSensor(hass, { sensor_id: "sensor_1", name: "Shed" }), { code: "stale_config_revision" });
  assert.equal(hass.sent.length, 1);
});

test("a failed door answer always says so next to the question", async () => {
  const panel = fs.readFileSync(new URL("../custom_components/home_alarm/www/home_alarm/components/rf_bridge.js", import.meta.url), "utf8");
  const method = panel.match(/async onDoorStateNow\(event\) \{[\s\S]*?\r?\n    \}\r?\n/)[0].replace("async onDoorStateNow", "async function onDoorStateNow");
  const onDoorStateNow = new Function(`return ${method}`)();
  for (const [code, message, expected] of [
    ["stale_config_revision", "Configuration changed in another panel.", "errors.saveFailed"],
    ["door_side_unknown", "door_side_unknown", "known:door_side_unknown"],
    ["", "", "errors.saveFailed"],
  ]) {
    let shown;
    await onDoorStateNow.call({
      viewGeneration: 1, hass: {}, t: (key) => key, isViewCurrent: () => true,
      panelState: { error: null }, // a background refresh cleared the shared banner
      errorText: (error) => error ? `known:${error}` : "",
      controller: { saveSensorMetadata: async () => { throw Object.assign(new Error(message), { code }); } },
    }, { detail: { sensorId: "sensor_1", state: "open", onFailed: (text) => { shown = text; } } });
    assert.equal(shown, expected);
  }
});
