import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const coordinatorSource = await readFile(
  new URL("../custom_components/home_alarm/www/home_alarm/components/panel_state_coordinator.js", import.meta.url),
  "utf8",
);
const coordinatorModuleUrl = `data:text/javascript;base64,${Buffer.from(coordinatorSource).toString("base64")}`;
const { PanelStateCoordinator } = await import(coordinatorModuleUrl);

const tick = () => new Promise(resolve => setTimeout(resolve, 0));

function deferred() {
  let resolve;
  let reject;
  const promise = new Promise((yes, no) => {
    resolve = yes;
    reject = no;
  });
  return { promise, resolve, reject };
}

function snapshot(revision, extra = {}) {
  return {
    _sync: {
      revision,
      domain_revisions: { config: revision },
      updated_at: `2026-07-28T00:00:0${revision}Z`,
      ...extra,
    },
    config: { revision },
  };
}

test("adopts authoritative snapshots and ignores its own matching event", async () => {
  let fetches = 0;
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => {
      fetches += 1;
      return snapshot(3);
    },
  });
  coordinator.adoptSnapshot(snapshot(1), { reason: "initial" });
  const operationId = coordinator.createOperationId("save");
  coordinator.markCommitted(
    { sync: { ...snapshot(2)._sync, operation_id: operationId } },
    { operationId, domains: ["users"] },
  );
  coordinator.handleConfigEvent({
    ...snapshot(2)._sync,
    operation_id: operationId,
    domains: ["users"],
  });
  await tick();
  assert.equal(fetches, 0);
  assert.equal(coordinator.diagnostics.revision, 2);
  assert.equal(coordinator.diagnostics.state, "synchronized");
});

test("reconciles one external revision and applies the authoritative snapshot", async () => {
  const applied = [];
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => snapshot(2),
    applySnapshot: value => applied.push(value),
  });
  coordinator.adoptSnapshot(snapshot(1));
  coordinator.handleConfigEvent({ ...snapshot(2)._sync, domains: ["modes"] });
  await tick();
  assert.equal(applied.length, 1);
  assert.equal(applied[0].config.revision, 2);
  assert.equal(coordinator.diagnostics.revision, 2);
});

test("queues external changes while an editor is dirty", async () => {
  let dirty = ["users"];
  let fetches = 0;
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => {
      fetches += 1;
      return snapshot(2);
    },
    getDirtySections: () => dirty,
  });
  coordinator.adoptSnapshot(snapshot(1));
  coordinator.handleConfigEvent({ ...snapshot(2)._sync, domains: ["users"] });
  await tick();
  assert.equal(fetches, 0);
  assert.equal(coordinator.diagnostics.state, "conflict");
  assert.deepEqual(coordinator.diagnostics.conflictDomains, ["users"]);

  await coordinator.resolveConflict({ discardLocal: false });
  assert.equal(fetches, 0);
  assert.equal(coordinator.diagnostics.state, "conflict");

  dirty = [];
  await coordinator.resolveConflict({ discardLocal: true });
  assert.equal(fetches, 1);
  assert.equal(coordinator.diagnostics.revision, 2);
});

test("a rejected stale write becomes a conflict without applying remote state", async () => {
  let fetches = 0;
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => {
      fetches += 1;
      return snapshot(4);
    },
    getDirtySections: () => ["modes"],
  });
  coordinator.adoptSnapshot(snapshot(2));
  coordinator.noteStaleWrite(
    { sync: snapshot(4)._sync, snapshot: snapshot(4) },
    { domains: ["modes"] },
  );
  await tick();
  assert.equal(fetches, 0);
  assert.equal(coordinator.diagnostics.state, "conflict");
  assert.equal(coordinator.diagnostics.reason, "stale_write_rejected");
  assert.deepEqual(coordinator.diagnostics.conflictDomains, ["modes"]);
  assert.equal(coordinator.diagnostics.revision, 2);
});
test("revision checks cannot falsely clear a dirty conflict", async () => {
  const coordinator = new PanelStateCoordinator({
    fetchStatus: async () => ({ sync: snapshot(4)._sync }),
    getDirtySections: () => ["modes"],
  });
  coordinator.adoptSnapshot(snapshot(2));
  coordinator.noteStaleWrite({ sync: snapshot(4)._sync }, { domains: ["modes"] });
  await coordinator.checkRevision({ reason: "reconnect" });
  assert.equal(coordinator.diagnostics.state, "conflict");
  assert.equal(coordinator.diagnostics.revision, 2);
  assert.deepEqual(coordinator.diagnostics.conflictDomains, ["modes"]);
});

test("a missed external revision becomes a conflict instead of replacing dirty state", async () => {
  let fullFetches = 0;
  const coordinator = new PanelStateCoordinator({
    fetchStatus: async () => ({ sync: snapshot(5)._sync }),
    fetchConfig: async () => { fullFetches += 1; return snapshot(5); },
    getDirtySections: () => ["users"],
  });
  coordinator.adoptSnapshot(snapshot(3));
  await coordinator.checkRevision({ reason: "medium_resume" });
  assert.equal(fullFetches, 0);
  assert.equal(coordinator.diagnostics.state, "conflict");
  assert.deepEqual(coordinator.diagnostics.conflictDomains, ["users"]);
});

test("failed conflict reconciliation retains the conflict for retry", async () => {
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => { throw new Error("offline during rebase"); },
    getDirtySections: () => ["recipes"],
  });
  coordinator.adoptSnapshot(snapshot(1));
  coordinator.noteStaleWrite({ sync: snapshot(2)._sync }, { domains: ["recipes"] });
  await assert.rejects(coordinator.resolveConflict({ rebaseLocal: true }), /offline during rebase/);
  assert.equal(coordinator.diagnostics.state, "conflict");
  assert.deepEqual(coordinator.diagnostics.conflictDomains, ["recipes"]);
});

test("an older failed request cannot overwrite a newer synchronized result", async () => {
  const first = deferred();
  const second = deferred();
  let call = 0;
  const coordinator = new PanelStateCoordinator({
    fetchConfig: () => (++call === 1 ? first.promise : second.promise),
  });
  coordinator.adoptSnapshot(snapshot(1));
  const older = coordinator.reconcile({ reason: "older", expectedRevision: 2 });
  const newer = coordinator.reconcile({ reason: "newer", expectedRevision: 3, force: true });
  second.resolve(snapshot(3));
  await newer;
  first.reject(new Error("late failure"));
  await assert.rejects(older, /late failure/);
  assert.equal(coordinator.diagnostics.state, "synchronized");
  assert.equal(coordinator.diagnostics.revision, 3);
});

test("older snapshots and revisionless commits cannot claim synchronization", async () => {
  const coordinator = new PanelStateCoordinator({ fetchStatus: async () => ({ sync: snapshot(4)._sync }) });
  coordinator.adoptSnapshot(snapshot(4));
  assert.equal(coordinator.adoptSnapshot(snapshot(3)), false);
  assert.equal(coordinator.diagnostics.state, "stale");
  assert.equal(coordinator.markCommitted({ sync: {} }, { domains: ["system"] }), false);
  assert.equal(coordinator.diagnostics.state, "stale");
  assert.equal(coordinator.markCommitted({ sync: snapshot(3)._sync }, { domains: ["system"] }), false);
  assert.equal(coordinator.diagnostics.revision, 4);
});

test("a newer queued change remains a conflict after an older local commit", () => {
  const coordinator = new PanelStateCoordinator({ getDirtySections: () => ["modes"] });
  coordinator.adoptSnapshot(snapshot(2));
  coordinator.handleConfigEvent({ ...snapshot(4)._sync, domains: ["modes"] });
  assert.equal(coordinator.markCommitted({ sync: snapshot(3)._sync }, { domains: ["modes"] }), true);
  assert.equal(coordinator.diagnostics.state, "conflict");
  assert.equal(coordinator.diagnostics.revision, 3);
  assert.deepEqual(coordinator.diagnostics.conflictDomains, ["modes"]);
});

test("a late own-operation event cannot clear a newer queued conflict", () => {
  const coordinator = new PanelStateCoordinator({ getDirtySections: () => ["users"] });
  coordinator.adoptSnapshot(snapshot(2));
  const ownOperation = coordinator.createOperationId("save");
  coordinator.handleConfigEvent({ ...snapshot(5)._sync, domains: ["users"] });
  coordinator.handleConfigEvent({
    ...snapshot(4)._sync,
    operation_id: ownOperation,
    domains: ["users"],
  });
  assert.equal(coordinator.diagnostics.state, "conflict");
  assert.equal(coordinator.diagnostics.revision, 2);
  assert.deepEqual(coordinator.diagnostics.conflictDomains, ["users"]);
});

test("an older response cannot overwrite a newer forced reconciliation", async () => {
  const first = deferred();
  const second = deferred();
  const applied = [];
  let call = 0;
  const coordinator = new PanelStateCoordinator({
    fetchConfig: () => (++call === 1 ? first.promise : second.promise),
    applySnapshot: value => applied.push(value.config.revision),
  });
  coordinator.adoptSnapshot(snapshot(1));
  const older = coordinator.reconcile({ reason: "older", expectedRevision: 2 });
  const newer = coordinator.reconcile({ reason: "newer", expectedRevision: 3, force: true });
  second.resolve(snapshot(3));
  await newer;
  first.resolve(snapshot(2));
  await older;
  assert.deepEqual(applied, [3]);
  assert.equal(coordinator.diagnostics.revision, 3);
});

test("a late reconciliation cannot apply over a newer committed response", async () => {
  const pending = deferred();
  const applied = [];
  const coordinator = new PanelStateCoordinator({
    fetchConfig: () => pending.promise,
    applySnapshot: value => applied.push(value.config.revision),
  });
  coordinator.adoptSnapshot(snapshot(1));
  const reconciliation = coordinator.reconcile({ reason: "slow_refresh" });
  coordinator.markCommitted({ sync: snapshot(3)._sync }, { domains: ["ui"] });
  pending.resolve(snapshot(2));
  await reconciliation;
  assert.deepEqual(applied, []);
  assert.equal(coordinator.diagnostics.revision, 3);
});

test("short visibility changes avoid network work while longer resumes check revision", async () => {
  let checks = 0;
  let now = 100000;
  const originalNow = Date.now;
  Date.now = () => now;
  try {
    const coordinator = new PanelStateCoordinator({
      fetchStatus: async () => {
        checks += 1;
        return { sync: snapshot(1)._sync };
      },
    });
    coordinator.adoptSnapshot(snapshot(1));
    coordinator.visibilityChanged(true);
    now += 5000;
    coordinator.visibilityChanged(false);
    await tick();
    assert.equal(checks, 0);

    coordinator.visibilityChanged(true);
    now += 16000;
    coordinator.visibilityChanged(false);
    await tick();
    assert.equal(checks, 1);
  } finally {
    Date.now = originalNow;
  }
});

test("runtime bursts are coalesced into one render callback", async () => {
  const sequences = [];
  const coordinator = new PanelStateCoordinator();
  coordinator.noteRuntimeUpdate(sequence => sequences.push(sequence));
  coordinator.noteRuntimeUpdate(sequence => sequences.push(sequence));
  coordinator.noteRuntimeUpdate(sequence => sequences.push(sequence));
  await tick();
  assert.deepEqual(sequences, [3]);
  assert.equal(coordinator.diagnostics.runtimeSequence, 3);
});

test("disconnect releases the subscription", async () => {
  let unsubscribed = 0;
  const coordinator = new PanelStateCoordinator();
  await coordinator.subscribe({
    subscribeEvents: async () => () => { unsubscribed += 1; },
  });
  coordinator.disconnect();
  assert.equal(unsubscribed, 1);
});

test("disconnect during subscription setup immediately releases the late subscription", async () => {
  let unsubscribed = 0;
  const pending = deferred();
  const coordinator = new PanelStateCoordinator();
  const subscribing = coordinator.subscribe({
    subscribeEvents: () => pending.promise,
  });
  coordinator.disconnect();
  pending.resolve(() => { unsubscribed += 1; });
  await subscribing;
  assert.equal(unsubscribed, 1);
  coordinator.disconnect();
  assert.equal(unsubscribed, 1);
});

test("a failed event subscription retries and checks the revision gap", async () => {
  const originalSetTimeout = globalThis.setTimeout;
  const originalClearTimeout = globalThis.clearTimeout;
  const scheduled = [];
  let attempts = 0;
  let checks = 0;
  globalThis.setTimeout = callback => {
    scheduled.push(callback);
    return scheduled.length;
  };
  globalThis.clearTimeout = () => {};
  try {
    const coordinator = new PanelStateCoordinator({
      fetchStatus: async () => {
        checks += 1;
        return { sync: snapshot(1)._sync };
      },
    });
    coordinator.adoptSnapshot(snapshot(1));
    const connection = {
      subscribeEvents: async () => {
        attempts += 1;
        if (attempts === 1) throw new Error("temporary websocket failure");
        return () => {};
      },
    };
    await coordinator.subscribe(connection);
    assert.equal(coordinator.diagnostics.state, "stale");
    assert.equal(scheduled.length, 1);
    scheduled.shift()();
    await new Promise(resolve => originalSetTimeout(resolve, 0));
    assert.equal(attempts, 2);
    assert.equal(checks, 1);
    assert.equal(coordinator.diagnostics.state, "synchronized");
    coordinator.disconnect();
  } finally {
    globalThis.setTimeout = originalSetTimeout;
    globalThis.clearTimeout = originalClearTimeout;
  }
});

test("a newer event during reconciliation is fetched after the older request", async () => {
  const first = deferred();
  const second = deferred();
  const applied = [];
  let calls = 0;
  const coordinator = new PanelStateCoordinator({
    fetchConfig: () => (++calls === 1 ? first.promise : second.promise),
    applySnapshot: value => applied.push(value.config.revision),
  });
  coordinator.adoptSnapshot(snapshot(1));
  coordinator.handleConfigEvent({ ...snapshot(2)._sync, domains: ["modes"] });
  coordinator.handleConfigEvent({ ...snapshot(3)._sync, domains: ["zones"] });
  first.resolve(snapshot(2));
  await tick();
  assert.equal(calls, 2);
  second.resolve(snapshot(3));
  await tick();
  assert.deepEqual(applied, [3]);
  assert.equal(coordinator.diagnostics.revision, 3);
  assert.equal(coordinator.diagnostics.state, "synchronized");
});

test("a revision check queues its newer target behind an active reconciliation", async () => {
  const first = deferred();
  const second = deferred();
  let calls = 0;
  const coordinator = new PanelStateCoordinator({
    fetchStatus: async () => ({ sync: snapshot(3)._sync }),
    fetchConfig: () => (++calls === 1 ? first.promise : second.promise),
  });
  coordinator.adoptSnapshot(snapshot(1));
  coordinator.handleConfigEvent({ ...snapshot(2)._sync, domains: ["modes"] });
  const checking = coordinator.checkRevision({ reason: "reconnect" });
  first.resolve(snapshot(2));
  await tick();
  assert.equal(calls, 2);
  second.resolve(snapshot(3));
  await checking;
  assert.equal(coordinator.diagnostics.revision, 3);
});

test("the first successful event subscription closes the initial snapshot gap", async () => {
  let checks = 0;
  const coordinator = new PanelStateCoordinator({
    fetchStatus: async () => {
      checks += 1;
      return { sync: snapshot(1)._sync };
    },
  });
  coordinator.adoptSnapshot(snapshot(1));
  await coordinator.subscribe({ subscribeEvents: async () => () => {} });
  await tick();
  assert.equal(checks, 1);
  coordinator.disconnect();
});

test("going offline invalidates late config and status responses", async () => {
  const configRequest = deferred();
  const statusRequest = deferred();
  const applied = [];
  const coordinator = new PanelStateCoordinator({
    fetchConfig: () => configRequest.promise,
    fetchStatus: () => statusRequest.promise,
    applySnapshot: value => applied.push(value.config.revision),
  });
  coordinator.adoptSnapshot(snapshot(1));
  const reconciling = coordinator.reconcile({ reason: "manual" });
  const checking = coordinator.checkRevision({ reason: "resume" });
  coordinator.setOnline(false);
  configRequest.resolve(snapshot(2));
  statusRequest.resolve({ sync: snapshot(2)._sync });
  await Promise.all([reconciling, checking]);
  assert.deepEqual(applied, []);
  assert.equal(coordinator.diagnostics.revision, 1);
  assert.equal(coordinator.diagnostics.state, "offline");
});

test("a sync advance invalidates an older status response", async () => {
  const pending = deferred();
  const coordinator = new PanelStateCoordinator({ fetchStatus: () => pending.promise });
  coordinator.adoptSnapshot(snapshot(1));
  const checking = coordinator.checkRevision({ reason: "slow_status" });
  coordinator.adoptSnapshot(snapshot(3), { reason: "newer_snapshot" });
  pending.resolve({ sync: snapshot(2)._sync });
  await checking;
  assert.equal(coordinator.diagnostics.revision, 3);
  assert.equal(coordinator.diagnostics.state, "synchronized");
  assert.equal(coordinator.diagnostics.reason, "newer_snapshot");
});

test("an own operation event retires an older queued conflict", () => {
  let dirty = ["modes"];
  const coordinator = new PanelStateCoordinator({ getDirtySections: () => dirty });
  coordinator.adoptSnapshot(snapshot(1));
  coordinator.handleConfigEvent({ ...snapshot(2)._sync, domains: ["modes"] });
  const operationId = coordinator.createOperationId("save");
  coordinator.handleConfigEvent({
    ...snapshot(3)._sync,
    operation_id: operationId,
    domains: ["zones"],
  });
  dirty = [];
  assert.deepEqual(coordinator.diagnostics.conflictDomains, []);
  assert.equal(coordinator.diagnostics.revision, 3);
  assert.equal(coordinator.diagnostics.state, "synchronized");
});

test("revisionless snapshots are never authoritative", () => {
  const coordinator = new PanelStateCoordinator();
  assert.equal(coordinator.adoptSnapshot({ config: {} }), false);
  assert.equal(coordinator.diagnostics.state, "stale");
  assert.equal(coordinator.diagnostics.reason, "snapshot_revision_missing");
});

test("offline state suppresses events and pending subscription retries", async () => {
  const originalSetTimeout = globalThis.setTimeout;
  const originalClearTimeout = globalThis.clearTimeout;
  const scheduled = [];
  try {
    globalThis.setTimeout = callback => {
      scheduled.push(callback);
      return scheduled.length;
    };
    globalThis.clearTimeout = () => {};
    let attempts = 0;
    const coordinator = new PanelStateCoordinator();
    coordinator.adoptSnapshot(snapshot(1));
    const connection = {
      subscribeEvents: async () => {
        attempts += 1;
        throw new Error("offline");
      },
    };
    await coordinator.subscribe(connection);
    assert.equal(scheduled.length, 1);
    coordinator.setOnline(false);
    coordinator.handleConfigEvent({ ...snapshot(2)._sync, domains: ["modes"] });
    scheduled.shift()();
    await new Promise(resolve => originalSetTimeout(resolve, 0));
    assert.equal(attempts, 1);
    assert.equal(coordinator.diagnostics.revision, 1);
    assert.equal(coordinator.diagnostics.state, "offline");
  } finally {
    globalThis.setTimeout = originalSetTimeout;
    globalThis.clearTimeout = originalClearTimeout;
  }
});

test("a queued runtime callback does not run after disconnect", async () => {
  let calls = 0;
  const coordinator = new PanelStateCoordinator();
  coordinator.noteRuntimeUpdate(() => { calls += 1; });
  coordinator.disconnect();
  await tick();
  assert.equal(calls, 0);
});

test("revisionless reconciliation responses never reach the UI", async () => {
  const applied = [];
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => ({ config: { unsafe: true } }),
    applySnapshot: value => applied.push(value),
  });
  coordinator.adoptSnapshot(snapshot(1));
  await assert.rejects(
    coordinator.reconcile({ reason: "malformed" }),
    /invalid_config_snapshot/,
  );
  assert.deepEqual(applied, []);
  assert.equal(coordinator.diagnostics.revision, 1);
  assert.equal(coordinator.diagnostics.state, "error");
});

test("revisionless status responses cannot claim synchronization", async () => {
  let refreshes = 0;
  const coordinator = new PanelStateCoordinator({ fetchStatus: async () => ({}) });
  coordinator.adoptSnapshot(snapshot(0));
  await coordinator.checkRevision({
    reason: "malformed_status",
    runtimeRefresh: () => { refreshes += 1; },
  });
  assert.equal(coordinator.diagnostics.state, "stale");
  assert.equal(coordinator.diagnostics.reason, "invalid_sync_status");
  assert.equal(refreshes, 1);
});

test("successive dirty conflicts retain every affected domain", () => {
  const coordinator = new PanelStateCoordinator({ getDirtySections: () => ["users"] });
  coordinator.adoptSnapshot(snapshot(1));
  coordinator.handleConfigEvent({ ...snapshot(2)._sync, domains: ["modes"] });
  coordinator.handleConfigEvent({ ...snapshot(3)._sync, domains: ["zones"] });
  assert.deepEqual(coordinator.diagnostics.conflictDomains.sort(), ["modes", "zones"]);
  assert.equal(coordinator.diagnostics.state, "conflict");
});

test("explicit reload while dirty does not invent an external conflict", async () => {
  let fetches = 0;
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => {
      fetches += 1;
      return snapshot(1);
    },
    getDirtySections: () => ["modes"],
  });
  coordinator.adoptSnapshot(snapshot(1));
  const result = await coordinator.reconcile({ reason: "explicit_reload", force: true });
  assert.equal(result, null);
  assert.equal(fetches, 0);
  assert.notEqual(coordinator.diagnostics.state, "conflict");
  assert.equal(coordinator.diagnostics.revision, 1);
});

test("dirty reconcile still conflicts when a newer remote revision is pending", async () => {
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => snapshot(4),
    getDirtySections: () => ["modes"],
  });
  coordinator.adoptSnapshot(snapshot(2));
  const result = await coordinator.reconcile({
    reason: "event",
    force: true,
    expectedRevision: 4,
  });
  assert.equal(result, null);
  assert.equal(coordinator.diagnostics.state, "conflict");
  assert.deepEqual(coordinator.diagnostics.conflictDomains, ["modes"]);
});

test("a superseding subscription check preserves reconnect runtime refresh", async () => {
  const first = deferred();
  const second = deferred();
  let requests = 0;
  let refreshes = 0;
  const coordinator = new PanelStateCoordinator({
    fetchStatus: () => (++requests === 1 ? first.promise : second.promise),
  });
  coordinator.adoptSnapshot(snapshot(1));
  const reconnect = coordinator.checkRevision({
    reason: "reconnect",
    runtimeRefresh: () => { refreshes += 1; },
  });
  const subscription = coordinator.checkRevision({ reason: "event_subscription_established" });
  first.resolve({ sync: snapshot(1)._sync });
  second.resolve({ sync: snapshot(1)._sync });
  await Promise.all([reconnect, subscription]);
  assert.equal(refreshes, 1);
  assert.equal(coordinator.diagnostics.state, "synchronized");
});

test("a failed check after a restart is tried again", async t => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const flush = async () => { for (let i = 0; i < 20; i += 1) await Promise.resolve(); };
  let checks = 0;
  const coordinator = new PanelStateCoordinator({
    fetchConfig: async () => snapshot(1),
    fetchStatus: async () => {
      checks += 1;
      if (checks < 3) throw new Error("starting");
      return snapshot(1)._sync;
    },
  });
  coordinator.adoptSnapshot(snapshot(1), { reason: "initial" });
  coordinator.setOnline(false);
  coordinator.setOnline(true);
  await flush();
  assert.equal(checks, 1);
  t.mock.timers.tick(2000);
  await flush();
  assert.equal(checks, 2);
  t.mock.timers.tick(4000);
  await flush();
  assert.equal(checks, 3);
  t.mock.timers.tick(60000);
  await flush();
  assert.equal(checks, 3);
  coordinator.disconnect?.();
});
