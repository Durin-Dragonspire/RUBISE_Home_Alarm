import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// Wires the real save queue, state coordinator, and dialog helper the way
// panel.js does, so chip actions and dialog reopen rules are exercised end to end.
const root = new URL("../custom_components/home_alarm/www/home_alarm/components/", import.meta.url);
const asModule = source => "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const helpers = asModule(await readFile(new URL("config_mutation_helpers.js", root), "utf8"));
const coordinatorSource = (await readFile(new URL("config_mutation_coordinator.js", root), "utf8"))
  .replace('"./config_mutation_helpers.js?v=3"', JSON.stringify(helpers));
const { ConfigMutationCoordinator } = await import(asModule(coordinatorSource));
const { PanelStateCoordinator } = await import(new URL("panel_state_coordinator.js", root));
const { submitDialogMutation, completeQueuedMutation, pendingFor } = await import(
  asModule(await readFile(new URL("dialog_commit.js", root), "utf8")));

const rejected = (status, body = { error: "bad" }) =>
  Object.assign(new Error("rejected"), { status, body });

function panel(saveSection, { online = true } = {}) {
  const server = { ui: { a: 0 }, _sync: { revision: 1 } };
  let config = structuredClone(server);
  let saveStatus = { pendingSections: [] };
  const state = new PanelStateCoordinator({
    fetchConfig: async () => structuredClone(server),
    fetchStatus: async () => ({ revision: server._sync.revision }),
    applySnapshot: snapshot => { config = snapshot; },
    getDirtySections: () => saveStatus.pendingSections || [],
    onStatusChange: () => {},
  });
  const saves = new ConfigMutationCoordinator({
    getConfig: () => config,
    isOnline: () => online,
    applyLocalPatch: (section, data) => {
      config = { ...config, [section]: { ...config[section], ...data } };
    },
    saveSection: item => saveSection(item, server),
    refreshConfig: (options = {}) => state.reconcile({
      reason: options.reason, force: true, allowDirty: options.allowDirty === true,
    }),
    onStatusChange: status => { saveStatus = status; },
  });
  // Mirrors panel.js _enqueueConfigMutation.
  const enqueue = (section, data, { onSuccess, onError } = {}) =>
    saves.enqueue({ section, data, options: {} }).then(result => {
      completeQueuedMutation(result, {
        onSuccess, onError,
        withdraw: operationId => { void saves.withdrawFailed(operationId); },
      });
      return result;
    });
  const saveFromDialog = (draft, reopened) => submitDialogMutation({
    draft,
    close: () => {},
    reopen: (remembered, error) => reopened.push({ remembered, error }),
    dispatch: ({ onError }) => enqueue("ui", { a: draft.a }, { onError }),
  });
  return { saves, enqueue, saveFromDialog, getConfig: () => config, setOnline: v => { online = v; } };
}

const settle = async saves => {
  for (let i = 0; i < 20 && saves.hasPendingWork; i++) await new Promise(r => setTimeout(r, 0));
  await new Promise(r => setTimeout(r, 0));
};

test("chip Use current removes a failed edit and restores the server value", async () => {
  const { saves, getConfig } = panel(async () => { throw rejected(400); });
  await saves.enqueue({ section: "ui", data: { a: 5 } });
  const failed = saves.status.operations.find(op => op.state === "failed");
  assert.equal(getConfig().ui.a, 5);
  assert.deepEqual(await saves.resolveOperation(failed.operationId, false), { ok: true });
  assert.equal(saves.dirtyCount, 0);
  assert.equal(getConfig().ui.a, 0);
});

test("chip Discard clears failed edits and restores the server value", async () => {
  const { saves, getConfig } = panel(async () => { throw rejected(400); });
  await saves.enqueue({ section: "ui", data: { a: 5 } });
  assert.deepEqual(await saves.discard(), { ok: true });
  assert.equal(saves.dirtyCount, 0);
  assert.equal(saves.status.state, "saved");
  assert.equal(getConfig().ui.a, 0);
});

test("a definitive rejection reopens the dialog once and does not block the next save", async () => {
  let attempts = 0;
  const { saves, saveFromDialog, getConfig } = panel(async (item, server) => {
    attempts += 1;
    if (attempts === 1) throw rejected(400, { code: "admin_pin_required" });
    server.ui = { ...item.data };
    server._sync = { revision: server._sync.revision + 1 };
    return { ok: true };
  });
  const reopened = [];
  await saveFromDialog({ a: 5 }, reopened);
  await settle(saves);
  assert.equal(reopened.length, 1);
  assert.equal(reopened[0].remembered.a, 5);
  assert.equal(saves.dirtyCount, 0, "the rejected copy is withdrawn from the queue");
  assert.equal(getConfig().ui.a, 0);

  await saveFromDialog({ a: 6 }, reopened);
  await settle(saves);
  assert.equal(reopened.length, 1);
  assert.equal(attempts, 2);
  assert.equal(getConfig().ui.a, 6);
});

test("an ambiguous transport failure stays queued and Retry replays the same operation", async () => {
  const operationIds = [];
  let fail = true;
  const { saves, saveFromDialog, getConfig } = panel(async (item, server) => {
    operationIds.push(item.operationId);
    if (fail) throw rejected(0, null);
    server.ui = { ...item.data };
    server._sync = { revision: server._sync.revision + 1 };
    return { ok: true };
  });
  const reopened = [];
  await saveFromDialog({ a: 5 }, reopened);
  await settle(saves);
  assert.equal(reopened.length, 0);
  assert.equal(saves.status.state, "failed");
  assert.equal(getConfig().ui.a, 5);

  fail = false;
  assert.deepEqual(await saves.retry(), { ok: true });
  assert.equal(operationIds.length, 2);
  assert.equal(operationIds[0], operationIds[1]);
  assert.equal(reopened.length, 0);
});

test("conflict, Config Lock, and offline failures stay in the chip instead of reopening", async () => {
  for (const error of [rejected(409, { code: "stale_config_revision" }), rejected(423, {})]) {
    const { saves, saveFromDialog } = panel(async () => { throw error; });
    const reopened = [];
    await saveFromDialog({ a: 5 }, reopened);
    await settle(saves);
    assert.equal(reopened.length, 0);
    assert.equal(saves.dirtyCount, 1);
  }
  const { saves, saveFromDialog } = panel(async () => ({ ok: true }), { online: false });
  const reopened = [];
  await saveFromDialog({ a: 5 }, reopened);
  await settle(saves);
  assert.equal(reopened.length, 0);
  assert.equal(saves.dirtyCount, 1);
});

test("queued command operations mark only the affected record as pending", async () => {
  let release;
  const gate = new Promise(done => { release = done; });
  const { saves } = panel(async () => { await gate; return { ok: true }; });
  const done = saves.enqueue({
    section: "users_edit", data: { id: "alice", name: "Alice" }, options: { command: true },
  });
  assert.equal(pendingFor(saves.status, "users_edit", "alice"), true);
  assert.equal(pendingFor(saves.status, "users_edit", "bob"), false);
  release();
  await done;
  assert.equal(pendingFor(saves.status, "users_edit", "alice"), false);
});

test("discarding a dialog edit queued behind a failure never reopens it", async () => {
  const { saves, enqueue, saveFromDialog, getConfig } = panel(async () => { throw rejected(0, null); });
  await enqueue("ui", { a: 3 });
  await settle(saves);
  const reopened = [];
  const blocked = saveFromDialog({ a: 5 }, reopened);
  assert.equal(saves.dirtyCount, 2);
  assert.deepEqual(await saves.discard(), { ok: true });
  assert.equal((await blocked).discarded, true);
  await settle(saves);
  assert.equal(reopened.length, 0);
  assert.equal(getConfig().ui.a, 0);
});

test("withdrawFailed drops a rejected item even when refresh fails", async () => {
  let refreshOk = true;
  const server = { ui: { a: 0 }, _sync: { revision: 1 } };
  let config = structuredClone(server);
  const saves = new ConfigMutationCoordinator({
    getConfig: () => config,
    applyLocalPatch: (section, data) => {
      config = { ...config, [section]: { ...config[section], ...data } };
    },
    saveSection: async () => { throw rejected(400); },
    refreshConfig: async () => {
      if (!refreshOk) throw new Error("refresh_failed");
      return structuredClone(server);
    },
    onStatusChange: () => {},
  });
  await saves.enqueue({ section: "ui", data: { a: 5 } });
  const failed = saves.status.operations.find(op => op.state === "failed");
  refreshOk = false;
  assert.deepEqual(await saves.withdrawFailed(failed.operationId), { ok: true });
  assert.equal(saves.dirtyCount, 0);
  assert.equal(saves.status.operations.some(op => op.operationId === failed.operationId), false);
});

test("dropFailed removes a rejected item synchronously before refresh", async () => {
  let refreshStarted = false;
  const server = { ui: { a: 0 }, _sync: { revision: 1 } };
  let config = structuredClone(server);
  const saves = new ConfigMutationCoordinator({
    getConfig: () => config,
    applyLocalPatch: (section, data) => {
      config = { ...config, [section]: { ...config[section], ...data } };
    },
    saveSection: async () => { throw rejected(400); },
    refreshConfig: async () => {
      refreshStarted = true;
      return structuredClone(server);
    },
    onStatusChange: () => {},
  });
  await saves.enqueue({ section: "ui", data: { a: 5 } });
  const failed = saves.status.operations.find(op => op.state === "failed");
  const result = saves.dropFailed(failed.operationId);
  assert.equal(result.ok, true);
  assert.ok(result.item);
  assert.equal(saves.dirtyCount, 0);
  assert.equal(refreshStarted, false);
  assert.equal(saves.status.operations.some(op => op.operationId === failed.operationId), false);
});
