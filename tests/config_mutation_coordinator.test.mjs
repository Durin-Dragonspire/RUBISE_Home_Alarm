import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
const root = new URL("../custom_components/home_alarm/www/home_alarm/components/", import.meta.url);
const asModule = source => "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const helpers = asModule(await readFile(new URL("config_mutation_helpers.js", root), "utf8"));
const source = (await readFile(new URL("config_mutation_coordinator.js", root), "utf8"))
  .replace('"./config_mutation_helpers.js?v=3"', JSON.stringify(helpers));
const { ConfigMutationCoordinator } = await import(asModule(source));
function fixture(saveSection, isOnline = () => true) {
  let config = { ui: { a: 0, b: 0 } };
  const coordinator = new ConfigMutationCoordinator({
    getConfig: () => config, isOnline, saveSection,
    applyLocalPatch: (section, patch) => { config = { ...config, [section]: { ...config[section], ...patch } }; },
    refreshConfig: async () => config,
  });
  return coordinator;
}
test("acknowledged edits cannot replace canonical normalization", async () => {
  let config = { ui: { a: 0, b: 0 } };
  const c = new ConfigMutationCoordinator({
    getConfig: () => config,
    applyLocalPatch: (section, patch) => { config[section] = { ...config[section], ...patch }; },
    refreshConfig: async () => config,
    saveSection: async item => {
      config = { ui: { a: 10, b: 0 } };
      c.reapplyPending({ excludeOperationId: item.operationId });
      assert.equal(config.ui.a, 10);
      return { ok: true };
    },
  });
  await c.enqueue({ section: "ui", data: { a: 1 } });
  assert.equal(config.ui.a, 10);
});

test("completed edits dispatch without timers and preserve every generation", async () => {
  const calls = [];
  const c = fixture(async item => { calls.push(item); return { ok: true }; });
  const first = c.enqueue({ section: "ui", data: { a: 1 } });
  const second = c.enqueue({ section: "ui", data: { a: 2 } });
  await Promise.all([first, second]);
  assert.deepEqual(calls.map(item => item.data), [{ a: 1 }, { a: 2 }]);
  assert.notEqual(calls[0].operationId, calls[1].operationId);
  assert.equal(c.status.state, "saved");
});
test("an edit enqueued by a completion callback cannot miss the pump", async () => {
  const calls = [];
  const c = fixture(async item => { calls.push(item.data); return { ok: true }; });
  await c.enqueue({ section: "ui", data: { a: 1 } });
  await c.enqueue({ section: "ui", data: { b: 2 } });
  assert.deepEqual(calls, [{ a: 1 }, { b: 2 }]);
  assert.equal(c.dirtyCount, 0);
});
test("failed overlapping edits pause while disjoint edits proceed", async () => {
  const calls = [];
  const c = fixture(async item => {
    calls.push(item.data);
    if (item.data.a === 1) throw new Error("rejected");
    return { ok: true };
  });
  c.enqueue({ section: "ui", data: { a: 1 } });
  c.enqueue({ section: "ui", data: { a: 2 } });
  const third = c.enqueue({ section: "ui", data: { b: 3 } });
  await third;
  assert.deepEqual(calls, [{ a: 1 }, { b: 3 }]);
  assert.equal(c.dirtyCount, 2);
  assert.equal(c.status.state, "failed");
});
test("offline and detached operations require explicit retry", async () => {
  let online = false;
  const calls = [];
  const c = fixture(async item => { calls.push(item); return { ok: true }; }, () => online);
  c.enqueue({ section: "ui", data: { a: 1 } });
  online = true;
  c.connect();
  await Promise.resolve();
  assert.equal(calls.length, 0);
  await c.retry();
  assert.equal(calls.length, 1);
  await c.disconnect();
  c.enqueue({ section: "ui", data: { a: 2 } });
  c.connect();
  await Promise.resolve();
  assert.equal(calls.length, 1);
});
test("an edit already queued settles when the connection drops", async () => {
  let online = true;
  let release;
  let retrySuccess = 0;
  const blocker = new Promise(resolve => { release = resolve; });
  const c = fixture(async ({ data }) => {
    if (data.a === 1) await blocker;
    return { ok: true };
  }, () => online);
  const first = c.enqueue({ section: "ui", data: { a: 1 } });
  await Promise.resolve();
  const second = c.enqueue({ section: "ui", data: { b: 2 }, options: {
    onRetrySuccess: () => { retrySuccess += 1; },
  } });
  online = false;
  release();
  await first;
  const result = await second;
  assert.equal(result.ok, false);
  assert.equal(result.error.message, "offline");
  assert.equal(c.status.state, "failed");

  online = true;
  assert.deepEqual(await c.retry(), { ok: true });
  assert.equal(retrySuccess, 1);
});
test("a successful explicit retry notifies the originating dialog", async () => {
  let fail = true;
  let retrySuccess = 0;
  const c = fixture(async () => {
    if (fail) throw new Error("temporary");
    return { ok: true };
  });
  const first = await c.enqueue({
    section: "ui", data: { a: 1 }, options: { onRetrySuccess: () => retrySuccess++ },
  });
  assert.equal(first.ok, false);
  fail = false;
  await c.retry();
  assert.equal(retrySuccess, 1);
  assert.equal(c.status.state, "saved");
});
test("discard removes drafts before authoritative refresh", async () => {
  let config = { ui: { a: 0, b: 0 } };
  const remote = { ui: { a: 0, b: 0 } };
  let c;
  c = new ConfigMutationCoordinator({
    getConfig: () => config,
    applyLocalPatch: (section, patch) => {
      config = { ...config, [section]: { ...config[section], ...patch } };
    },
    saveSection: async () => { throw new Error("rejected"); },
    refreshConfig: async () => {
      config = structuredClone(remote);
      c.reapplyPending();
      return config;
    },
  });
  await c.enqueue({ section: "ui", data: { a: 1 } });
  assert.equal(config.ui.a, 1);
  const result = await c.discard();
  assert.equal(result.ok, true);
  assert.equal(config.ui.a, 0);
  assert.equal(c.dirtyCount, 0);
});
test("discard notifies a dialog-owned failed operation", async () => {
  let discarded = 0;
  const c = fixture(async () => { throw new Error("rejected"); });
  await c.enqueue({
    section: "users_edit",
    data: { id: "admin", name: "Admin" },
    options: { command: true, onDiscard: () => discarded++ },
  });
  await c.discard();
  assert.equal(discarded, 1);
  assert.equal(c.dirtyCount, 0);
});
test("discard restores the visible draft when authoritative refresh fails", async () => {
  let config = { ui: { a: 0, b: 0 } };
  const c = new ConfigMutationCoordinator({
    getConfig: () => config,
    applyLocalPatch: (section, patch) => {
      config = { ...config, [section]: { ...config[section], ...patch } };
    },
    saveSection: async () => { throw new Error("rejected"); },
    refreshConfig: async () => null,
  });
  await c.enqueue({ section: "ui", data: { a: 1 } });
  const result = await c.discard();
  assert.equal(result.ok, false);
  assert.equal(config.ui.a, 1);
  assert.equal(c.dirtyCount, 1);
  assert.equal(c.status.state, "discardFailed");
  assert.equal(c.status.lastError, "configuration_refresh_failed");
});
test("discard does not report saved while the canonical refresh is pending", async () => {
  let release;
  let started;
  const gate = new Promise(resolve => { release = resolve; });
  const refreshStarted = new Promise(resolve => { started = resolve; });
  const c = new ConfigMutationCoordinator({
    getConfig: () => ({ ui: { a: 0 } }),
    applyLocalPatch: () => {},
    saveSection: async () => { throw new Error("rejected"); },
    refreshConfig: async () => { started(); await gate; return { ui: { a: 0 } }; },
  });
  await c.enqueue({ section: "ui", data: { a: 1 } });
  const discard = c.discard();
  await refreshStarted;
  assert.equal(c.status.state, "saving");
  assert.equal(c.hasPendingWork, true);
  release();
  assert.equal((await discard).ok, true);
  assert.equal(c.status.state, "saved");
});
test("discard restores queued operations in order when refresh throws", async () => {
  let fail = true;
  const calls = [];
  const c = fixture(async item => {
    calls.push(item.data);
    if (fail) throw new Error("rejected");
    return { ok: true };
  });
  c._refreshConfig = async () => { throw new Error("refresh failed"); };
  await c.enqueue({ section: "ui", data: { a: 1 } });
  c.enqueue({ section: "ui", data: { a: 2 } });
  assert.equal((await c.discard()).ok, false);
  assert.equal(c.dirtyCount, 2);
  assert.equal(c.status.state, "discardFailed");
  assert.equal(c.status.lastError, "refresh failed");
  fail = false;
  await c.retry();
  assert.deepEqual(calls.slice(-2), [{ a: 1 }, { a: 2 }]);
});
test("saving is acknowledged only after the response", async () => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  const c = fixture(async () => { await gate; return { ok: true }; });
  const done = c.enqueue({ section: "ui", data: { a: 1 } });
  await Promise.resolve();
  assert.equal(c.status.state, "saving");
  assert.equal(c.status.lastSavedAt, null);
  release();
  await done;
  assert.equal(c.status.state, "saved");
});
test("unchanged siblings are not submitted by a patch operation", async () => {
  const calls = [];
  const c = fixture(async item => { calls.push(item.data); return { ok: true }; });
  await c.enqueue({ section: "ui", data: { a: 1, b: 0 } });
  assert.deepEqual(calls, [{ a: 1 }]);
});
test("command responses preserve one-time result shape and pending audit status", async () => {
  const raw = { setup_code: "one-time-result", audit_projection: "pending" };
  const c = fixture(async () => ({ ok: true, auditPending: true, response: raw }));
  const result = await c.enqueue({
    section: "profile_auth_reset", data: { user_id: "alice" }, options: { command: true, domains: ["users"] },
  });
  assert.equal(result.response, raw);
  assert.equal(c.status.state, "auditPending");
  assert.equal(c.status.lastSavedAt, null);
});
test("committed writes with unconfirmed runtime application stay visibly degraded", async () => {
  const c = fixture(async () => ({ ok: true, runtime_reload: "unconfirmed" }));
  const result = await c.enqueue({ section: "modes", data: { away: { enabled: true } } });
  assert.equal(result.ok, true);
  assert.equal(c.status.state, "runtimeDegraded");
  assert.notEqual(c.status.lastSavedAt, null);
});
test("common post-commit runtime failures stay visibly degraded", async () => {
  for (const status of [
    "partial_failure", "outcome_unknown", "unavailable", "disabled",
  ]) {
    const c = fixture(async () => ({
      ok: true,
      response: { runtime_application: { status } },
    }));
    const result = await c.enqueue({ section: "mqtt", data: { enabled: true } });
    assert.equal(result.ok, true);
    assert.equal(c.status.state, "runtimeDegraded");
    assert.notEqual(c.status.lastSavedAt, null);
  }
});
test("stale disjoint patches reconcile before retrying the same operation", async () => {
  let config = { ui: { a: 0, b: 0 } };
  const remote = { ui: { a: 0, b: 9 } };
  const calls = [];
  const c = new ConfigMutationCoordinator({
    getConfig: () => config, applyLocalPatch: () => {},
    refreshConfig: async () => { config = remote; return remote; },
    saveSection: async item => {
      calls.push(item);
      if (calls.length === 1) throw Object.assign(new Error("stale"), {
        body: { code: "stale_config_revision", snapshot: remote },
      });
      assert.equal(config.ui.b, 9);
      return { ok: true };
    },
  });
  await c.enqueue({ section: "ui", data: { a: 1 } });
  assert.equal(calls.length, 2);
  assert.equal(calls[0].operationId, calls[1].operationId);
  assert.deepEqual(calls[1].data, { a: 1 });
});
test("same-field stale writes stay unresolved and are never auto overwritten", async () => {
  let calls = 0;
  const c = fixture(async () => {
    calls++;
    throw Object.assign(new Error("stale"), {
      body: { code: "stale_config_revision", snapshot: { ui: { a: 9, b: 0 } } },
    });
  });
  const result = await c.enqueue({ section: "ui", data: { a: 1 } });
  assert.equal(result.ok, false);
  assert.equal(calls, 1);
  assert.equal(c.status.state, "conflict");
});
test("apply mine preserves unrelated remote fields and stable-id additions", async () => {
  const base = {
    smart_arm_triggers: [{ id: "rule-1", enabled: false, label: "Original" }],
    location_aware_arming: { enabled: false, profiles: [] },
  };
  const local = {
    smart_arm_triggers: [{ id: "rule-1", enabled: true, label: "Original" }],
    location_aware_arming: { enabled: false, profiles: [] },
  };
  const remote = {
    smart_arm_triggers: [
      { id: "rule-1", enabled: false, label: "Renamed remotely" },
      { id: "rule-2", enabled: true, label: "Remote addition" },
    ],
    location_aware_arming: { enabled: true, profiles: [] },
  };
  let config = { sensor_manager: { recipes: { smart_arm_triggers: base } } };
  const calls = [];
  const c = new ConfigMutationCoordinator({
    getConfig: () => config,
    applyLocalPatch: () => {},
    refreshConfig: async () => {
      config = { sensor_manager: { recipes: { smart_arm_triggers: remote } } };
      return config;
    },
    saveSection: async item => {
      calls.push(item);
      if (calls.length === 1) throw Object.assign(new Error("stale"), {
        body: { code: "stale_config_revision", snapshot: {
          sensor_manager: { recipes: { smart_arm_triggers: remote } },
        } },
      });
      return { ok: true };
    },
  });
  const failed = await c.enqueue({
    section: "recipes_smart_arm_triggers", data: local, options: { atomicSection: true },
  });
  assert.equal(failed.ok, false);
  const operationId = c.status.operations.find(item => item.state === "conflict").operationId;
  await c.resolveOperation(operationId, true);
  assert.equal(calls.length, 2);
  assert.deepEqual(calls[1].data.smart_arm_triggers, [
    { id: "rule-1", enabled: true, label: "Renamed remotely" },
    { id: "rule-2", enabled: true, label: "Remote addition" },
  ]);
  assert.equal(calls[1].data.location_aware_arming.enabled, true);
});
test("failed use-current refresh preserves the conflicted operation order", async () => {
  const c = fixture(async () => {
    throw Object.assign(new Error("stale"), {
      body: { code: "stale_config_revision", snapshot: { ui: { a: 9, b: 0 } } },
    });
  });
  await c.enqueue({ section: "ui", data: { a: 1 } });
  c.enqueue({ section: "ui", data: { a: 2 } });
  const before = c.status.operations.filter(item => ["conflict", "queued"].includes(item.state));
  c._refreshConfig = async () => null;
  assert.equal((await c.resolveOperation(before[0].operationId, false)).ok, false);
  const after = c.status.operations.filter(item => ["conflict", "queued"].includes(item.state));
  assert.deepEqual(after.map(item => item.operationId), before.map(item => item.operationId));
});
for (const discardFirst of [false, true]) {
  test(discardFirst ? "Use current removes discarded values from later atomic saves"
    : "rebasing atomic saves preserves earlier queued edits and unrelated remote values", async () => {
    let online = false;
    let server = { ui: { a: 0, b: 0, c: 0 } };
    let rendered = structuredClone(server);
    const c = new ConfigMutationCoordinator({
      getConfig: () => rendered,
      isOnline: () => online,
      applyLocalPatch: (section, data) => { rendered = { ...rendered, [section]: structuredClone(data) }; },
      saveSection: async ({ section, data }) => {
        server = { ...server, [section]: structuredClone(data) };
        return { ok: true };
      },
      refreshConfig: async () => structuredClone(server),
    });
    const options = { atomicSection: true };
    const first = await c.enqueue({ section: "ui", data: { a: 1, b: 0, c: 0 }, options });
    await c.enqueue({ section: "ui", data: { a: 1, b: 2, c: 0 }, options });
    server.ui.c = 3;
    online = true;
    if (discardFirst) {
      await c.resolveOperation(first.operationId, false);
      await c.retry();
    } else {
      c.rebasePending(structuredClone(server));
      await c.drain();
    }
    assert.deepEqual(server.ui, { a: discardFirst ? 0 : 1, b: 2, c: 3 });
  });
}
test("automatic draft rebases never retry command operations", async () => {
  let calls = 0;
  const c = fixture(async () => {
    calls++;
    throw new Error("command outcome unknown");
  });
  const failed = await c.enqueue({
    section: "users_add", data: { name: "Alice" },
    options: { command: true, domains: ["users"] },
  });
  assert.equal(failed.ok, false);
  c.rebasePending();
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(calls, 1);
  assert.equal(c.status.state, "failed");
});

function rejectingFixture(saveSection) {
  const config = { ui: { a: 0, b: 0, c: 0 } };
  const refreshes = [];
  const coordinator = new ConfigMutationCoordinator({
    getConfig: () => config, isOnline: () => true, saveSection,
    isRejected: error => error?.status === 400,
    applyLocalPatch: () => {},
    refreshConfig: async options => { refreshes.push(options.reason); return config; },
  });
  return { coordinator, refreshes };
}
const refusal = () => ({ ok: false, error: Object.assign(new Error("refused"), { status: 400 }) });

test("correcting a refused value replaces it and keeps the fields saved with it", async () => {
  const sent = [];
  const { coordinator } = rejectingFixture(async item => {
    sent.push(item.data);
    return item.data.a === 99 ? refusal() : { ok: true };
  });
  let discarded = 0;
  const first = await coordinator.enqueue({ section: "ui", data: { a: 99, b: 5 }, options: { onDiscard: () => { discarded += 1; } } });
  assert.equal(first.ok, false);
  const second = await coordinator.enqueue({ section: "ui", data: { a: 3 } });
  assert.equal(second.ok, true);
  assert.deepEqual(sent.at(-1), { a: 3, b: 5 });
  assert.equal(discarded, 1);
  assert.equal(coordinator.dirtyCount, 0);
});

test("a refused value does not hold up edits of other fields", async () => {
  const { coordinator } = rejectingFixture(async item => item.data.a === 99 ? refusal() : { ok: true });
  await coordinator.enqueue({ section: "ui", data: { a: 99 } });
  assert.equal((await coordinator.enqueue({ section: "ui", data: { c: 1 } })).ok, true);
  assert.equal(coordinator.dirtyCount, 1);
});

test("a command refused on retry is dropped and reported", async () => {
  let attempts = 0;
  const { coordinator, refreshes } = rejectingFixture(async () => {
    attempts += 1;
    return attempts === 1 ? { ok: false, error: new Error("network") } : refusal();
  });
  const events = [];
  const options = { command: true, domains: ["ui"], onDiscard: () => events.push("discard"), onRetryError: error => events.push(error.status) };
  assert.equal((await coordinator.enqueue({ section: "ui", data: { id: "x" }, options })).ok, false);
  assert.equal(coordinator.dirtyCount, 1);
  await coordinator.retry();
  assert.deepEqual(events, ["discard", 400]);
  assert.equal(coordinator.dirtyCount, 0);
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.deepEqual(refreshes, ["withdraw_failed"]);
});

// Home Assistant refuses a stale save with only a code and its revision, so the
// panel has to fetch the current settings itself.
function server(initial) {
  const state = { saved: structuredClone(initial), revision: 0, calls: [] };
  let config = structuredClone(initial), known = 0;
  const merge = (target, patch) => {
    for (const [key, value] of Object.entries(patch)) {
      if (value && typeof value === "object" && !Array.isArray(value)) merge(target[key] ??= {}, value);
      else target[key] = value;
    }
  };
  state.elsewhere = patch => { merge(state.saved, patch); state.revision += 1; };
  state.coordinator = new ConfigMutationCoordinator({
    getConfig: () => config,
    applyLocalPatch: (section, patch, options) => {
      if (options?.atomicSection) config = { ...config, [section]: patch };
      else merge(config, { [section]: patch });
    },
    refreshConfig: async () => { known = state.revision; config = structuredClone(state.saved); return structuredClone(state.saved); },
    saveSection: async ({ section, data, options }) => {
      state.calls.push({ section, data });
      if (known !== state.revision) {
        throw Object.assign(new Error("stale"), { body: { code: "stale_config_revision", sync: { revision: state.revision } } });
      }
      if (options.atomicSection) state.saved[section] = structuredClone(data);
      else merge(state.saved, { [section]: data });
      known = state.revision += 1;
      return { ok: true };
    },
  });
  return state;
}
const operationStates = c => Object.fromEntries(c.status.operations.map(item => [item.fields.join(), item.state]));

test("a change elsewhere to something different does not stop a save", async () => {
  const s = server({ ui: { a: 0, b: 0 }, notifications: { enabled: false } });
  s.elsewhere({ ui: { b: 9 } });
  assert.equal((await s.coordinator.enqueue({ section: "notifications", data: { enabled: true } })).ok, true);
  assert.deepEqual(s.saved, { ui: { a: 0, b: 9 }, notifications: { enabled: true } });
  assert.equal(s.calls.length, 2);
  assert.equal(s.coordinator.dirtyCount, 0);
});
test("a change elsewhere to the same field still asks", async () => {
  const s = server({ ui: { a: 0, b: 0 } });
  s.elsewhere({ ui: { a: 9 } });
  assert.equal((await s.coordinator.enqueue({ section: "ui", data: { a: 1 } })).ok, false);
  assert.equal(s.coordinator.status.state, "conflict");
  assert.equal(s.saved.ui.a, 9);
});
test("waiting edits are compared as well before the new revision lets them through", async () => {
  const s = server({ ui: { a: 0, b: 0, c: 0 } });
  s.elsewhere({ ui: { b: 9 } });
  const edits = [{ a: 1 }, { b: 1 }, { c: 1 }].map(data => s.coordinator.enqueue({ section: "ui", data }));
  assert.deepEqual((await Promise.all(edits)).map(result => result.ok), [true, false, true]);
  assert.deepEqual(s.saved.ui, { a: 1, b: 9, c: 1 });
  assert.equal(operationStates(s.coordinator).b, "conflict");
});
test("whole sections waiting behind each other keep every edit", async () => {
  const s = server({ ui: { a: 0, b: 0, c: 0 } });
  s.elsewhere({ ui: { c: 9 } });
  const options = { atomicSection: true };
  const first = s.coordinator.enqueue({ section: "ui", data: { a: 1, b: 0, c: 0 }, options });
  const second = s.coordinator.enqueue({ section: "ui", data: { a: 1, b: 1, c: 0 }, options });
  assert.deepEqual((await Promise.all([first, second])).map(result => result.ok), [true, true]);
  assert.deepEqual(s.saved.ui, { a: 1, b: 1, c: 9 });
});
test("two edits of one field behind each other end with the last one", async () => {
  const s = server({ ui: { a: 0, b: 0 } });
  s.elsewhere({ ui: { b: 9 } });
  await Promise.all([1, 2].map(a => s.coordinator.enqueue({ section: "ui", data: { a } })));
  assert.deepEqual(s.saved.ui, { a: 2, b: 9 });
});
test("a field the panel cannot look up is never called unchanged", async () => {
  const s = server({ ui: { a: 0 } });
  s.elsewhere({ ui: { a: 9 } });
  assert.equal((await s.coordinator.enqueue({ section: "ui", data: { unknown: 1 } })).ok, false);
  assert.equal(s.coordinator.status.state, "conflict");
});
test("a command waiting behind a stale edit is not let through", async () => {
  const s = server({ ui: { a: 0, b: 0 } });
  s.elsewhere({ ui: { b: 9 } });
  const edit = s.coordinator.enqueue({ section: "ui", data: { a: 1 } });
  const command = s.coordinator.enqueue({ section: "zones_remove", data: { id: "x" }, options: { command: true, domains: ["zones"] } });
  assert.deepEqual((await Promise.all([edit, command])).map(result => result.ok), [false, false]);
  assert.equal(s.saved.ui.a, 0);
});
test("a device switch survives a change elsewhere, but not one to the same switch", async () => {
  const run = async elsewhere => {
    const devices = { phone: { enabled: false, name: "Phone", available: false } };
    const s = server({ notifications: { enabled: true, devices } });
    s.elsewhere({ notifications: { devices: { phone: elsewhere } } });
    const result = await s.coordinator.enqueue({ section: "notification_devices",
      data: { action: "patch", device_id: "phone", patch: { enabled: true } }, options: { command: true, domains: ["notifications"] } });
    return [result.ok !== false, s.calls.length, s.coordinator.status.state];
  };
  assert.deepEqual(await run({ available: true }), [true, 2, "saved"]);
  assert.deepEqual(await run({ enabled: true }), [false, 1, "conflict"]);
});
test("commands that replace a record are still never repeated", async () => {
  const s = server({ zones: { a: { name: "A" } }, ui: { b: 0 } });
  s.elsewhere({ ui: { b: 1 } });
  const result = await s.coordinator.enqueue({ section: "zones_remove", data: { id: "a" }, options: { command: true, domains: ["zones"] } });
  assert.equal(result.ok, false);
  assert.equal(s.calls.length, 1);
});
