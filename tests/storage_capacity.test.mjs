import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { test } from "node:test";

const template = (strings, ...values) => strings.reduce((text, part, i) => text + part +
  (Array.isArray(values[i]) ? values[i].join("") : values[i] ?? ""), "");

function loadComponent(file, extra = {}) {
  let Component;
  const source = fs.readFileSync(new URL(`../custom_components/home_alarm/www/home_alarm/components/${file}`, import.meta.url), "utf8")
    .replace(/^import .*;\r?$/gm, "")
    .replace(/^export .*;\r?$/gm, "");
  vm.runInNewContext(source, {
    getLit: () => ({ LitElement: class {}, html: template, css: template }),
    rubiseStyles: (styles) => styles, Blob, Uint8Array, atob, Date,
    customElements: { get: () => null, define: (_, value) => { Component = value; } },
    ...extra,
  });
  return Object.create(Component.prototype);
}

test("deselecting every backup or restore section stays empty and invalidates the plan", () => {
  const view = loadComponent("system.js");
  view._backupStatus = { sections: ["system", "history"], scopes: { full: ["system", "history"] } };
  view._backupScope = "custom";
  view._backupSections = [];
  view._backupValidation = { ok: true, sections: ["system", "history"] };
  view._backupRestoreSections = [];
  assert.deepEqual(Array.from(view._backupSelectedSections()), []);
  assert.deepEqual(Array.from(view._backupRestoreSelectedSections()), []);
  view._backupRestoreSections = ["system"];
  view._backupCompare = { ok: true };
  view._toggleRestoreSection("system", false);
  assert.deepEqual(Array.from(view._backupRestoreSelectedSections()), []);
  assert.equal(view._backupCompare, null);
});

test("late restore previews cannot reactivate a plan for a different selection or mode", async () => {
  for (const change of [
    view => { view._backupRestoreSections = []; },
    view => { view._backupRestoreMode = "merge_safe"; },
    view => { view._backupArchiveBase64 = "other-archive"; },
  ]) {
    let resolve;
    const view = loadComponent("system.js");
    view._backupValidation = { ok: true, sections: ["system"] };
    view._backupRestoreSections = ["system"];
    view._backupArchiveBase64 = "archive";
    view._backupCompare = null;
    view._viewRequestIsCurrent = () => true;
    view._assertSuccessfulApiResult = () => {};
    view.hass = { callApi: () => new Promise(done => { resolve = done; }) };
    const comparing = view._compareBackupImport();
    change(view);
    resolve({ ok: true, plan_id: "stale" });
    await comparing;
    assert.equal(view._backupCompare, null);
    assert.equal(view._backupBusy, false);
  }
});

test("blocked restore previews retain actionable reasons without an applicable plan", async () => {
  const view = loadComponent("system.js");
  const blocked = { ok: false, sections: { rf_bridge: { status: "changed" } },
    blocking_errors: [{ code: "rf_protocol_numbering_required", message: "Export a fresh RF backup." }] };
  view._backupValidation = { ok: true, sections: ["rf_bridge"] };
  view._backupRestoreSections = ["rf_bridge"];
  view._backupArchiveBase64 = "archive";
  view._viewRequestIsCurrent = () => true;
  view.hass = { callApi: async () => blocked };
  await view._compareBackupImport();
  assert.equal(view._backupCompare, blocked);
  assert.equal(view._backupError, "");
  assert.match(view._renderBackupCompare(), /Export a fresh RF backup/);
  assert.equal(view._backupCompare.ok, false);
});

test("storage capacity renders combined backlogs and a no-reclamation forecast", () => {
  const view = loadComponent("system.js");
  view._queueStorageHealth = () => {};
  view._storageHealth = {
    health: { valid: true },
    write_circuit: { pending_mutation_count: 4, pending_mutation_estimated_bytes: 1048576,
      rf_learning: { pending_mutation_count: 3, pending_mutation_estimated_bytes: 1048576 } },
    capacity: { available: true, storage_bytes: 10485760, recovery_archive_bytes: 1048576,
      disk_free_bytes: 20971520, journal_bytes_per_day_no_reclamation: 1048576,
      days_until_reserve_no_reclamation: 2, warning: true },
  };
  const rendered = view._renderStorageHealth();
  assert.match(rendered, /Pending 7; estimated size 2.00 MiB/);
  assert.match(rendered, /recovery 1.00 MiB; free 20.00 MiB/);
  assert.match(rendered, /reserve runway 2 days \(no reclamation\)/);
  assert.match(rendered, /within 7 days/);
  view._storageHealth.capacity = { available: false };
  assert.match(view._renderStorageHealth(), /Storage \?; recovery \?; free \?/);
});

for (const [name, capacity, expected] of [
  ["fits", { fits_import_limits: true, near_limit_warning: false }, "success"],
  ["near limit", { fits_import_limits: true, near_limit_warning: true }, "warning"],
  ["does not fit", { fits_import_limits: false }, "warning"],
  ["unknown", { fits_import_limits: null }, "warning"],
]) {
  test(`panel-wide export ${name} preserves the complete download and reports ${expected}`, async () => {
    let downloaded = 0;
    const view = loadComponent("system.js", {
      URL: { createObjectURL: () => "blob:test", revokeObjectURL() {} },
      document: { createElement: () => ({ click() { downloaded++; }, remove() {} }),
        body: { appendChild() {} } },
      window: { setTimeout: (callback) => callback() },
    });
    view._backupPayload = () => ({});
    view.hass = { callApi: async () => ({ archive_base64: btoa("complete archive"), import_compatibility: capacity }) };
    await view._downloadBackup();
    assert.equal(downloaded, 1);
    assert.equal(view._backupResult.type, expected);
    assert.equal(view._backupBusy, false);
    assert.equal(view._backupError, "");
  });

  test(`RF export ${name} preserves evidence and reports compatibility`, async () => {
    let downloaded;
    const view = loadComponent("rf_bridge.js", { downloadJson: (_, payload) => { downloaded = payload; } });
    const payload = { paired_sensors: { sensor: { model: { evidence: [1, 2, 3] } } }, import_compatibility: capacity };
    view.controller = { exportSensors: async () => payload };
    view.setNotice = (message) => { view.notice = message; };
    view.t = (key) => key;
    await view.onExportSensors();
    assert.equal(downloaded, payload);
    const key = name === "fits" ? "importFits" : name === "near limit" ? "importNearLimit"
      : name === "does not fit" ? "importIncompatible" : "importUnknown";
    assert.equal(view.notice, `backup.results.${key}`);
  });
}

test("the statistics count configured sensors, not only those that have reported", () => {
  const view = loadComponent("system.js");
  view.config = { zones: { entrance: {} }, users: [{}, {}], sensor_stats: {},
    sensor_manager: { sensors: { front_door: {}, hall: {}, window: {} } } };
  assert.match(view._renderStats(), /stat-value">3<\/div>\s*<div class="stat-label">system\.sensors/);
});
