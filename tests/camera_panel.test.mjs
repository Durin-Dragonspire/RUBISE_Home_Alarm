import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { stableOperation, submitDialogMutation } from "../custom_components/home_alarm/www/home_alarm/components/dialog_commit.js";

const source = readFileSync(new URL("../custom_components/home_alarm/www/home_alarm/components/cameras.js", import.meta.url), "utf8")
  .replace(/^import \{[^}]*submitDialogMutation[^}]*\} from .*;\r?\n/m, "")
  .replace(/^import \{ getLit, formatLocalizedApiError \} from .*;\r?\n/m, "")
  .replace(/^import \{ rubiseStyles \} from .*;\r?\n/m, "")
  .replace(/^import "\.\/rubise_dialog\.js[^"]*";\r?\n/m, "")
  .replace(/^import "\.\/rubise_button\.js[^"]*";\r?\n/m, "")
  .replace(/^import \{ rubiseConfirm \} from .*;\r?\n/m, "");
let Component;
const renderValue = value => Array.isArray(value) ? value.map(renderValue).join("") : (value ?? "");
const template = (strings, ...values) => strings.reduce((result, part, index) =>
  result + part + (index < values.length ? renderValue(values[index]) : ""), "");
const context = {
  getLit: () => ({ LitElement: class { constructor() { this.isConnected = true; }
    connectedCallback() {} disconnectedCallback() {} dispatchEvent() {} },
    html: template, css: template }),
  formatLocalizedApiError: () => "Operation failed",
  rubiseStyles: value => value,
  submitDialogMutation,
  stableOperation,
  customElements: { define: (_name, value) => { Component = value; } },
  setInterval, clearInterval, setTimeout, clearTimeout, Date, URL,
  window: { location:{ origin:"http://localhost" } },
  CustomEvent: class { constructor(type, options) { this.type = type; this.options = options; } },
};
vm.runInNewContext(source, context, { filename:"cameras.js" });

{
  const panel = new Component();
  panel.hass = { states:{ "camera.front":{ attributes:{ entity_picture:"/api/camera_proxy/camera.front?token=example" } } } };
  panel._data.runtime.cameras = [{ camera_id:"camera_front", name:"Front", source_kind:"home_assistant",
    camera_entity_id:"camera.front", media_available:true, lifecycle:"managed", channels:{} }];
  panel.render();
  assert.equal(panel._snapshotUrl, null, "the camera page must not fetch an image on load");
  panel._open(panel._data.runtime.cameras[0]);
  panel._takeSnapshot("camera.front");
  assert.match(panel._snapshotUrl, /^http:\/\/localhost\/api\/camera_proxy\/camera\.front\?/);
  panel._dialogTab = "overview";
  assert.match(panel._renderDialog(), /<img class="snapshot"/,
    "the clicked snapshot must be previewed in the dialog");
  panel._error = "Snapshot failed";
  assert.doesNotMatch(panel.render(), /<ha-alert alert-type="error">Snapshot failed<\/ha-alert>/,
    "dialog errors must not also appear behind the dialog");
  panel._close();
  assert.equal(panel._error, null, "closing a dialog clears its stale error");
}

const deferred = () => {
  let resolve;
  const promise = new Promise(done => { resolve = done; });
  return { promise, resolve };
};

{
  const panel = new Component();
  panel._selected = "camera_onvif";
  panel._data.runtime.cameras = [{ camera_id:"camera_onvif", name:"C200",
    source_kind:"home_assistant", source_integration:"onvif", lifecycle:"managed", channels:{} }];
  panel._dialogTab = "diagnostics";
  assert.match(panel._renderDialog(), /cameras\.onvif\.haTransportGuidance/,
    "HA ONVIF setup guidance must be visible while configuring detections");
  panel._data.runtime.cameras[0].source_kind = "onvif";
  assert.doesNotMatch(panel._renderDialog(), /cameras\.onvif\.haTransportGuidance/,
    "HA-only RTSP settings must not be presented as direct ONVIF controls");
}

{
  const panel = new Component();
  const camera = { camera_id:"camera_front", source_kind:"home_assistant", channels:{} };
  const channel = { channel_id:"channel_person", source_ref:"binary_sensor.front_person",
    detection_type:"person", destination:"ignore", available:true, observed_count:0 };
  assert.match(panel._channelEditor(camera, channel), /data-tone=warning>cameras\.advertisedOnly/,
    "an advertised but unverified detection must be distinct from observed activity");
  assert.match(panel._channelEditor(camera, channel), /cameras\.neverObserved/);
  channel.observed_count = 1;
  channel.last_detected = "2026-09-23T20:00:00+00:00";
  assert.match(panel._channelEditor(camera, channel), /data-tone=ok>cameras\.observedLive/,
    "a real transition must become visible without enabling alarm routing");
  assert.equal(panel._needsAttention({ lifecycle:"managed", status_error:"camera_status_unavailable",
    channels:{} }), true, "an isolated camera status failure must remain visible");
}

{
  const panel = new Component();
  const camera = { camera_id:"camera_front" };
  const channel = { channel_id:"channel_motion", detection_type:"motion", destination:"ignore" };
  let calls = 0;
  let warning = "";
  panel._mutate = async () => { calls++; return true; };
  panel.requestUpdate = () => {};
  context.rubiseConfirm = async (_host, message) => { warning = message; return false; };
  await panel._setRoute(camera, channel, "alarm_enabled", true);
  assert.equal(calls, 0, "generic Motion must not become an alarm input when warning is declined");
  assert.match(warning, /cameras\.motionWarning/);
  context.rubiseConfirm = async () => true;
  await panel._setRoute(camera, channel, "alarm_enabled", true);
  assert.equal(calls, 1, "acknowledged Motion routing may be saved");
}

{
  const panel = new Component();
  const pending = deferred();
  let calls = 0;
  panel.hass = { callApi: async () => { calls++; return pending.promise; } };
  const first = panel._testAction("status", "camera_one");
  const second = panel._testAction("status", "camera_one");
  assert.equal(calls, 1, "quiet status polls must not overlap");
  pending.resolve({ result:"ok", test:{ camera_id:"camera_one", observed:[] } });
  await Promise.all([first, second]);
  assert.equal(panel._test.camera_id, "camera_one");
}

{
  const panel = new Component();
  panel.hass = { callApi: async () => ({ runtime:{ cameras:[] }, candidates:[] }) };
  panel.connectedCallback();
  assert.equal(await panel.refresh(), true);
  assert.doesNotMatch(panel.render(), /camera-tab-monitor|cameras\.noPreview/);
  panel.disconnectedCallback();
}

{
  const panel = new Component();
  const pending = deferred();
  panel.hass = { callApi: async () => pending.promise };
  const poll = panel._testAction("status", "camera_one");
  panel._close();
  pending.resolve({ result:"ok", test:{ camera_id:"camera_one" } });
  await poll;
  assert.equal(panel._test, null, "closed views must ignore late poll results");
}

{
  const panel = new Component();
  panel.hass = { callApi: async () => ({ result:"ok" }) };
  panel.refresh = async () => false;
  const saved = await panel._mutate({ action:"set_channel", camera_id:"camera_one" });
  assert.equal(saved, false);
  assert.equal(panel._notice, null, "a failed refresh cannot claim visible success");
  assert.equal(panel._busy, false);
}

{
  const panel = new Component();
  let focused = -1;
  const buttons = [0, 1].map(index => ({ focus:() => { focused = index; } }));
  const event = { key:"ArrowRight", currentTarget:{ dataset:{ tab:"overview" },
    parentElement:{ querySelectorAll:() => buttons } }, preventDefault:() => {} };
  panel._tabKey(event, ["overview", "detections"], value => panel._dialogTab = value);
  assert.equal(panel._dialogTab, "detections");
  assert.equal(focused, 1);
}

{
  const panel = new Component();
  const camera = (camera_id, name, available) => ({ camera_id, name, lifecycle:"managed",
    source_kind:"home_assistant", source_integration:"Test", camera_entity_id:`camera.${camera_id}`,
    media_available:available, channels:{ person:{ detection_type:"person", destination:"alarm_sensor",
      available } }, still_status:{ event_count:2, preview:{} } });
  panel._data = { candidates:[], runtime:{ cameras:[camera("front", "Front door", true),
    camera("garage", "Garage", false)] } };
  assert.equal(panel._cameraState(panel._data.runtime.cameras[0]).tone, "ok");
  assert.equal(panel._cameraState(panel._data.runtime.cameras[1]).tone, "warning");
  assert.match(panel.render(), /Front door/);
  assert.match(panel.render(), /Garage/);
  panel._query = "garage";
  assert.equal(panel._filteredCameras(panel._data.runtime.cameras).length, 1);
  assert.doesNotMatch(panel.render(), /Front door/);
  panel._scope = "attention";
  assert.equal(panel._filteredCameras(panel._data.runtime.cameras)[0].camera_id, "garage");
  assert.match(panel.render(), /Garage/);
  assert.doesNotMatch(panel.render(), /Front door/);
  assert.equal(panel._cameraState({ ...panel._data.runtime.cameras[1], lifecycle:"disabled" }).tone, "muted");
}

{
  const panel = new Component();
  panel.t = key => key === "cameras.error" ? "Camera operation failed" : key;
  assert.equal(panel._apiError({ body:{ error:"camera_source_missing" } }),
    "Camera operation failed (camera_source_missing)");
}

{
  const panel = new Component();
  panel._data = { runtime:{ cameras:[{ camera_id:"generic", source_integration:"generic", ha_device_id:"",
    channels:{}, lifecycle:"managed", media_available:true }] }, detection_sources:[
    { source_ref:"binary_sensor.person_named_motion", source_event_type:"", detection_type:"motion", device_id:"other" },
    { source_ref:"event.analytics", source_event_type:"person", detection_type:"person", device_id:"other" },
  ] };
  assert.equal(panel._catalogSources(panel._data.runtime.cameras[0]).length, 2,
    "generic media cameras may offer explicit HA detection choices without claiming ownership");
  assert.equal(panel._cameraState({ ...panel._data.runtime.cameras[0], still_status:{ capture_error:"camera_snapshot_source_failed" } }).tone,
    "ok", "a manual snapshot failure must not degrade alarm-input health");
  let sent;
  panel._mutate = async body => { sent = body; return true; };
  assert.equal(await panel._addCatalogSource({ camera_id:"generic" }, { source_ref:"event.analytics",
    source_event_type:"person", detection_type:"person", present:true }), true);
  assert.equal(sent.destination, "diagnostics", "catalog discovery must never arm a source automatically");
  assert.equal(sent.source_event_type, "person");
  assert.equal(await panel._addCatalogSource({ camera_id:"generic" }, { source_ref:"binary_sensor.person_named_motion",
    source_event_type:"", detection_type:"motion", present:true }, "person"), true);
  assert.equal(sent.detection_type, "person", "a verified human-shape output can be explicitly classified as Person");
  assert.equal(sent.destination, "diagnostics");
  sent = null;
  assert.equal(await panel._addCatalogSource({ camera_id:"generic" }, { source_ref:"event.missing",
    present:false }), false);
  assert.equal(sent, null, "registered entities without a HA state cannot be added");
}

{
  const panel = new Component();
  const calls = [];
  panel.hass = { callApi: async (_method, path, body) => { calls.push({ path, body }); return { result:"ok" }; } };
  panel._selected = "camera_one";
  panel._test = { camera_id:"camera_one" };
  panel._testTimer = setInterval(() => {}, 1000);
  panel._openOnvifRelink({ camera_id:"camera_one", name:"Entrance",
    onvif_endpoint:{ host:"192.168.1.4", port:80 } });
  assert.equal(panel._testTimer, null, "re-link must stop the hidden Camera Test poll");
  assert.equal(panel._test, null);
  assert.equal(panel._selected, null);
  assert.equal(panel._onvifOpen, true);
  await Promise.resolve();
  assert.equal(calls[0].path, "home_alarm/cameras/test");
  assert.equal(calls[0].body.action, "stop");
}

{
  const panel = new Component();
  let sent;
  panel._mutate = async body => { sent = body; return true; };
  panel._draft = { channel_one:{ source_ref:"binary_sensor.person", source_event_type:"" } };
  await panel._setChannel({ camera_id:"camera_one" }, { channel_id:"channel_one",
    source_ref:"event.person", source_event_type:"person", detection_type:"person",
    destination:"diagnostics" });
  assert.equal(sent.source_event_type, "", "rebind must not restore the old event filter");
}

{
  const panel = new Component();
  const pending = deferred();
  let posts = 0;
  panel.hass = { callApi: async (_method, _path, body) => {
    posts++;
    return pending.promise.then((value) => ({ ...value, operation_id: body.operation_id }));
  } };
  panel.refresh = async () => false;
  panel._manual = true;
  panel._draft = { name:"Porch" };
  panel._saveManual();
  assert.equal(panel._manual, false, "Save closes the add dialog before the write is acknowledged");
  const operationId = panel._manualOperation?.operationId;
  assert.ok(operationId, "stable operation id is retained while the write is in flight");
  pending.resolve({ result:"ok" });
  await new Promise(done => setTimeout(done, 0));
  assert.equal(posts, 1);
  assert.equal(panel._manual, false,
    "a failed refresh after a committed add must not reopen the dialog and invite a duplicate");
  assert.ok(panel._error, "the refresh failure is still surfaced");
  assert.equal(panel._manualOperation?.operationId, operationId,
    "operation id survives a post-commit refresh failure so retry reuses it");
}

{
  const panel = new Component();
  panel.hass = { callApi: async () => { throw Object.assign(new Error("bad"), { body:{ error:"camera_source_missing" } }); } };
  panel._manual = true;
  panel._draft = { name:"Porch" };
  panel._saveManual();
  await new Promise(done => setTimeout(done, 0));
  assert.equal(panel._manual, true, "a rejected write reopens the dialog");
  assert.equal(panel._draft.name, "Porch", "with the remembered draft");
}

{
  const panel = new Component();
  panel.refresh = async () => true;
  const sent = [];
  let fail = true;
  panel.hass = { callApi: async (_method, _path, body) => {
    sent.push(body);
    if (fail) throw Object.assign(new Error("lost"), { status: 0 });
    return { result: "ok" };
  } };
  panel._manual = true;
  panel._draft = { name:"Porch" };
  panel._saveManual();
  await new Promise(done => setTimeout(done, 0));
  assert.equal(panel._manual, true);
  fail = false;
  panel._saveManual();
  await new Promise(done => setTimeout(done, 0));
  assert.equal(sent[1].operation_id, sent[0].operation_id,
    "re-saving an unchanged reopened add replays the same operation instead of creating twice");

  panel._manual = true;
  panel._draft = { name:"Porch" };
  panel._manualOperation = { operationId: sent[0].operation_id, intent: "{}" };
  panel._draft = { name:"Garden" };
  panel._saveManual();
  await new Promise(done => setTimeout(done, 0));
  assert.notEqual(sent[2].operation_id, sent[0].operation_id,
    "an edited draft gets a fresh operation id");
}

console.log("Camera panel behavior checks passed");
