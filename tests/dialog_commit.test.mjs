import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../custom_components/home_alarm/www/home_alarm/components/", import.meta.url);
const source = await readFile(new URL("dialog_commit.js", root), "utf8");
const asModule = "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const {
  submitDialogMutation,
  completeQueuedMutation,
  pendingFor,
  isDialogReopenError,
  isDefinitiveRejection,
  isDialogOwnedCallback,
  stableOperation,
} = await import(asModule);

test("stableOperation reuses an id only for an identical body", () => {
  const first = stableOperation(null, { action: "create", device: { label: "A" } });
  assert.ok(first.operationId.length >= 8);
  assert.equal(stableOperation(first, { action: "create", device: { label: "A" } }), first);
  assert.notEqual(
    stableOperation(first, { action: "create", device: { label: "B" } }).operationId,
    first.operationId,
  );
});

test("missing or discarded errors never reopen a dialog", () => {
  assert.equal(isDialogReopenError(undefined), false);
  assert.equal(isDialogReopenError({ discarded: true }), false);
});

test("only 4xx rejections other than conflict and Config Lock are definitive", () => {
  assert.equal(isDefinitiveRejection({ status: 400 }), true);
  assert.equal(isDefinitiveRejection({ status: 403, body: { code: "admin_pin_required" } }), true);
  assert.equal(isDefinitiveRejection({ status: 409, body: { code: "stale_config_revision" } }), false);
  assert.equal(isDefinitiveRejection({ status: 423 }), false);
  assert.equal(isDefinitiveRejection({ status: 503 }), false);
  assert.equal(isDefinitiveRejection(new Error("offline")), false);
});

test("submitDialogMutation marks its error callback as dialog-owned", () => {
  let seen = null;
  submitDialogMutation({ dispatch: ({ onError }) => { seen = onError; } });
  assert.equal(isDialogOwnedCallback(seen), true);
  assert.equal(isDialogOwnedCallback(() => {}), false);
});

test("dialog closes before the mutation promise settles", async () => {
  const events = [];
  let resolveSave;
  const savePromise = new Promise((resolve) => { resolveSave = resolve; });
  const resultPromise = submitDialogMutation({
    draft: { name: "Alice" },
    close: () => events.push("close"),
    reopen: () => events.push("reopen"),
    dispatch: () => {
      events.push("dispatch");
      return savePromise;
    },
  });
  assert.deepEqual(events, ["close", "dispatch"]);
  resolveSave({ ok: true });
  await resultPromise;
  assert.deepEqual(events, ["close", "dispatch"]);
});

test("rejection reopens with the remembered draft", async () => {
  const seen = {};
  await assert.rejects(
    () => submitDialogMutation({
      draft: { name: "Bob", pin: "1234" },
      close: () => { seen.closed = true; },
      reopen: (draft, error) => {
        seen.draft = draft;
        seen.error = error;
      },
      dispatch: () => Promise.reject(Object.assign(new Error("invalid"), {
        body: { code: "admin_pin_required" },
      })),
    }),
    /invalid/,
  );
  assert.equal(seen.closed, true);
  assert.equal(seen.draft.name, "Bob");
  assert.equal(seen.error.body.code, "admin_pin_required");
});

test("stale revision conflicts do not reopen the dialog", async () => {
  let reopened = false;
  submitDialogMutation({
    draft: { name: "Carol" },
    close: () => {},
    reopen: () => { reopened = true; },
    dispatch: ({ onError }) => {
      onError(Object.assign(new Error("conflict"), {
        body: { code: "stale_config_revision" },
      }));
    },
  });
  assert.equal(reopened, false);
  assert.equal(isDialogReopenError({ body: { code: "stale_config_revision" } }), false);
  assert.equal(isDialogReopenError({ body: { code: "admin_pin_required" } }), true);
});

test("pendingFor matches queued section work and optional ids", () => {
  const status = {
    operations: [
      { section: "users_edit", state: "saving", fields: ["id"] },
      { section: "zones", state: "saved", fields: ["kitchen"] },
      { section: "sensors", state: "queued", fields: ["front_door.name"] },
    ],
  };
  assert.equal(pendingFor(status, "users_edit"), true);
  assert.equal(pendingFor(status, "users_edit", "id"), true);
  assert.equal(pendingFor(status, "zones"), false);
  assert.equal(pendingFor(status, "sensors", "front_door"), true);
  assert.equal(pendingFor(status, "sensors", "back_door"), false);
});

test("a refused whole-section write is withdrawn, a refused field edit stays for correction", () => {
  const refused = { ok: false, operationId: "op", error: { status: 400 } };
  const offline = { ok: false, operationId: "op", error: new Error("offline") };
  const run = (result, wholesale) => {
    const seen = [];
    completeQueuedMutation(result, {
      wholesale, withdraw: id => seen.push(id), onError: () => seen.push("error"),
    });
    return seen;
  };
  assert.deepEqual(run(refused, true), ["op", "error"]);
  assert.deepEqual(run(refused, false), ["error"]);
  assert.deepEqual(run(offline, true), ["error"]);
});
