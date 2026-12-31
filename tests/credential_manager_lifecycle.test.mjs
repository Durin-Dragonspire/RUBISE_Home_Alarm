import assert from "node:assert/strict";
import test from "node:test";

const registry = new Map();

class FakeLitElement extends EventTarget {
  constructor() {
    super();
    this.isConnected = true;
    this.updateComplete = Promise.resolve();
  }

  connectedCallback() {
    this.isConnected = true;
  }

  disconnectedCallback() {
    this.isConnected = false;
  }

  requestUpdate() {}
}

globalThis.HTMLElement = class extends EventTarget {};
globalThis.window = {
  LitElement: FakeLitElement,
  html: (...values) => values,
  css: (...values) => values,
};
globalThis.customElements = {
  get: name => registry.get(name),
  define: (name, constructor) => registry.set(name, constructor),
};
globalThis.document = {
  addEventListener() {},
  removeEventListener() {},
};

await import("../custom_components/home_alarm/www/home_alarm/components/users.js?credential-lifecycle-test=1");
const Panel = registry.get("ha-alarm-users");

test("a scan from another reader names that reader and the way forward", async () => {
  const { default: en } = await import("../custom_components/home_alarm/www/home_alarm/i18n/en.js");
  const panel = new Panel();
  panel.t = (key, vars = {}) => {
    const text = key.split(".").reduce((node, part) => node?.[part], en.panel ?? en);
    return typeof text === "string" ? text.replace(/\{\{(\w+)\}\}/g, (_, name) => vars[name]) : key;
  };
  assert.match(panel._tagEnrollmentErrorLabel("wrong_reader", { name: "Pixel", enabled: false }),
    /came from Pixel, which is turned off.*Reader bindings/);
  assert.match(panel._tagEnrollmentErrorLabel("wrong_reader", { name: "Hall", enabled: true }), /came from Hall\..*choose Hall/);
  assert.equal(panel._tagEnrollmentErrorLabel("wrong_reader"), "Scan from the selected reader.");
  assert.match(panel._tagEnrollmentErrorLabel("credential_already_assigned_same_user"), /already assigned to this user/);
  assert.match(panel._credentialApiErrorLabel({ body: { error: "Another credential enrollment is already active" } },
    "users.errors.credentialStartFailed"), /still running/);
});

test("activity names the person of an enrollment step and invents no reader", () => {
  const panel = new Panel();
  panel.t = key => key.split(".").pop();
  panel.config = { users: [{ id: "u1", name: "Abel" }], credential_identity: { readers: [{ reader_id: "r1", name: "Hall" }] } };
  const subject = entry => panel._credentialActivitySubject(entry);
  assert.equal(subject({ action: "credential_enrollment_scan", user_id: "u1", reader_id: "r1" }), "Abel · Hall");
  assert.equal(subject({ action: "credential_enrollment_cancelled", user_id: "u1" }), "Abel");
  assert.equal(subject({ action: "credential_identity_scan" }), "unknownUser · unknownReader");
});

test("activity requests never put the admin PIN in the URL", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel._credentialActivityFilters = { user_id: "user-1", admin_pin: "001234" };
  let requestedPath = "";
  panel.hass = {
    callApi: async (_method, path) => {
      requestedPath = path;
      return { records: [], total: 0, pages: 1 };
    },
  };

  await panel._loadCredentialActivity();

  assert.match(requestedPath, /user_id=user-1/);
  assert.doesNotMatch(requestedPath, /admin_pin|001234/);
  panel.disconnectedCallback();
});

test("disconnect clears secrets and ignores a late activity response", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel._credentialDialog = { mode: "remove" };
  panel._credentialForm = { admin_pin: "001234" };
  panel._form = { admin_pin: "009999", new_pin: "008888" };
  panel._credentialActivityFilters = { admin_pin: "007777" };
  panel._credentialActivityRows = [{ action: "existing" }];
  let resolveRequest;
  panel.hass = {
    callApi: () => new Promise(resolve => { resolveRequest = resolve; }),
  };

  const pending = panel._loadCredentialActivity();
  panel.disconnectedCallback();
  resolveRequest({ records: [{ action: "stale" }], total: 1, pages: 1 });
  await pending;

  assert.deepEqual(panel._credentialForm, {});
  assert.deepEqual(panel._form, {});
  assert.deepEqual(panel._credentialActivityFilters, {});
  assert.deepEqual(panel._credentialActivityRows, [{ action: "existing" }]);
});

test("closing credential dialogs clears in-flight busy state", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel._credentialDialog = { mode: "enrollment_wizard", step: 4 };
  panel._credentialStatusBusy = true;
  panel._credentialBusy = true;
  panel._credentialProtectionBusyAction = "verify";
  panel._credentialProtectionBusyReaderId = "reader-1";

  panel._closeCredentialDialog();

  assert.equal(panel._credentialStatusBusy, false);
  assert.equal(panel._credentialBusy, false);
  assert.equal(panel._credentialProtectionBusyAction, null);
  assert.equal(panel._credentialProtectionBusyReaderId, null);

  panel._credentialUtilityDialog = "activity";
  panel._credentialActivityBusy = true;
  panel._credentialPolicyTest = { credential_id: "credential-1", busy: true };
  panel._beginCredentialOperation("credential-activity");
  panel._beginCredentialOperation("credential-activity-mutation");
  panel._beginCredentialOperation("credential-policy-test");

  panel._closeCredentialUtilityDialog();

  assert.equal(panel._credentialActivityBusy, false);
  assert.equal(panel._credentialPolicyTest.busy, false);
  assert.equal(panel._credentialOperationTokens.has("credential-activity"), false);
  assert.equal(panel._credentialOperationTokens.has("credential-activity-mutation"), false);
  assert.equal(panel._credentialOperationTokens.has("credential-policy-test"), false);
  panel.disconnectedCallback();
});

test("legacy and canonical toggles both require an authorization dialog", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  const user = { id: "user-1", name: "User" };
  const legacy = { id: "legacy-1", label: "Badge" };
  panel._openCredentialToggleDialog(user, "rfid", legacy, false);
  assert.equal(panel._credentialDialog.mode, "toggle");
  assert.equal(panel._credentialForm.admin_pin, "");
  panel._credentialForm = { admin_pin: "001234" };
  let payload;
  let reloads = 0;
  panel.hass = {
    callApi: async (_method, _path, body) => {
      payload = body;
      return { result: "ok" };
    },
  };
  panel._requestReload = () => { reloads += 1; };
  await panel._saveCredentialToggle();
  assert.equal(payload.admin_pin, "001234");
  assert.equal(payload.enabled, false);
  assert.equal(reloads, 1);
  assert.deepEqual(panel._credentialForm, {});

  const identity = { credential_id: "identity-1", credential_type: "tag" };
  panel._toggleTagIdentity(identity, false);
  assert.equal(panel._credentialDialog.mode, "identity_action");
  assert.equal(panel._credentialDialog.action, "disable");
  assert.equal(panel._credentialForm.admin_pin, "");
  panel.disconnectedCallback();
});

test("HA reconnect releases stale busy state and refreshes readers", () => {
  const panel = new Panel();
  panel.connectedCallback();
  const online = { connected: true };
  panel.hass = { connected: false };
  panel._credentialBusy = true;
  panel._credentialPolicyBusy = true;
  panel._credentialForm = { admin_pin: "001234" };
  panel.updated(new Map([["hass", online]]));

  assert.equal(panel._credentialBusy, false);
  assert.equal(panel._credentialPolicyBusy, false);
  assert.equal(panel._credentialForm.admin_pin, "");

  let reloads = 0;
  let esphomeScans = 0;
  let haScans = 0;
  panel.credentialManagerMode = true;
  panel._credentialManagerTab = "readers";
  panel._requestReload = () => { reloads += 1; };
  panel._discoverEsphomeReaders = () => { esphomeScans += 1; };
  panel._discoverHaTagReaders = () => { haScans += 1; };
  const offline = panel.hass;
  panel.hass = { connected: true };
  panel.updated(new Map([["hass", offline]]));

  assert.equal(reloads, 1);
  assert.equal(esphomeScans, 1);
  assert.equal(haScans, 1);
  panel.disconnectedCallback();
});

test("credential reader policy saves omit protected state and request convergence", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.config = { credential_identity: { readers: [], metadata: {} } };
  const reader = {
    reader_id: "reader-1",
    source_type: "esphome",
    authorization_policy: { behavior: "identify_only" },
    fingerprint_module_protection: {
      enabled: true,
      secret_ref: "must-never-round-trip",
      staged_operation: { operation_id: "pending-1" },
    },
  };
  let payload;
  let reloads = 0;
  panel.hass = {
    callApi: async (_method, _path, body) => {
      payload = body;
      return { result: "ok", credential_identity: { readers: [] } };
    },
  };
  panel._requestReload = () => { reloads += 1; };

  await panel._saveCredentialReader(reader, { behavior: "authorize_next_action" });

  assert.equal(payload.reader.fingerprint_module_protection, undefined);
  assert.equal(payload.reader.authorization_policy.behavior, "authorize_next_action");
  assert.equal(reloads, 1);
  panel.disconnectedCallback();
});

test("fingerprint deletion reports partial hardware cleanup without hiding logical success", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.t = key => key;
  panel._credentialDialog = {
    mode: "identity_action",
    action: "delete",
    identity: { credential_id: "credential-1", credential_type: "fingerprint" },
  };
  panel._credentialForm = { admin_pin: "001234", delete_physical_template: true };
  panel.hass = {
    callApi: async () => ({
      result: "ok",
      logical_removed: true,
      physical_cleanup: [{ attempted: true, removed: false, reason: "fingerprint_physical_delete_failed" }],
      credential_identity: { identities: [] },
    }),
  };
  let reloads = 0;
  panel._requestReload = () => { reloads += 1; };

  await panel._saveIdentityAction();

  assert.equal(panel._credentialDialog, null);
  assert.equal(panel._credentialNotice, "settingsSave.partialFailure");
  assert.equal(panel._credentialNoticeType, "warning");
  assert.equal(reloads, 1);
  panel.disconnectedCallback();
});

test("tag enrollment snapshots advance monotonically and confirmation uses the current snapshot", () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.config = {
    security_runtime: {
      credential_enrollment: {
        enrollment_id: "stale-enrollment",
        state: "waiting_first_scan",
        masked_value: "stale",
      },
    },
  };
  panel._credentialDialog = {
    mode: "enrollment_wizard",
    step: 4,
    enrollmentId: "current-enrollment",
    runtime: { enrollment_id: "current-enrollment", state: "waiting_first_scan" },
  };
  panel._credentialEnrollmentSnapshot = {
    enrollment_id: "current-enrollment",
    state: "waiting_first_scan",
    masked_value: "current",
  };

  panel._applyEnrollmentSnapshot({
    enrollment_id: "current-enrollment",
    state: "waiting_second_scan",
    scan_count: 1,
  });
  panel._applyEnrollmentSnapshot({
    enrollment_id: "current-enrollment",
    state: "waiting_first_scan",
    scan_count: 0,
  });

  assert.equal(panel._credentialEnrollmentSnapshot.state, "waiting_second_scan");
  assert.equal(panel._credentialEnrollmentSnapshot.scan_count, 1);

  panel._applyEnrollmentSnapshot({
    enrollment_id: "current-enrollment",
    state: "verified_waiting_confirmation",
    verification_ready: true,
  });
  panel._openTagConfirmDialog();

  assert.equal(panel._credentialDialog.enrollmentId, "current-enrollment");
  assert.equal(panel._credentialDialog.runtime.masked_value, "current");
  assert.equal(panel._credentialDialog.runtime.state, "verified_waiting_confirmation");
  panel.disconnectedCallback();
});

test("successful enrollment polling releases busy state after replacing the dialog", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.config = { security_runtime: {} };
  panel._credentialDialog = {
    mode: "enrollment_wizard",
    step: 4,
    enrollmentId: "enrollment-1",
    runtime: { enrollment_id: "enrollment-1", state: "waiting_first_scan" },
  };
  panel._credentialEnrollmentSnapshot = { ...panel._credentialDialog.runtime };
  panel.hass = {
    callApi: async () => ({
      credential_enrollment: {
        enrollment_id: "enrollment-1",
        state: "waiting_second_scan",
        scan_count: 1,
      },
    }),
  };

  await panel._refreshCredentialEnrollmentStatus();

  assert.equal(panel._credentialEnrollmentSnapshot.state, "waiting_second_scan");
  assert.equal(panel._credentialStatusBusy, false);
  assert.equal(panel._credentialOperationTokens.has("credential-enrollment-status"), false);
  panel.disconnectedCallback();
});

test("missing enrollment stops automatic polling but leaves manual retry available", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel._credentialDialog = {
    mode: "enrollment_wizard",
    step: 4,
    enrollmentId: "missing-enrollment",
  };
  let stopped = 0;
  panel._stopCredentialProgressTimer = () => { stopped += 1; };
  panel.hass = {
    callApi: async () => ({ credential_enrollment: { state: "not_found" } }),
  };

  await panel._refreshCredentialEnrollmentStatus();

  assert.equal(stopped, 1);
  assert.equal(panel._credentialDialog.statusUnavailable, true);
  assert.equal(panel._credentialStatusBusy, false);
  panel.disconnectedCallback();
});

test("dialog transitions and fingerprint success cannot leave the panel busy", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.config = { credential_identity: {}, users: [] };
  panel._credentialDialog = {
    mode: "enrollment_wizard",
    step: 2,
    type: "tag",
    user: { id: "user-1" },
  };
  panel._credentialForm = {};

  await panel._credentialWizardContinue();

  assert.equal(panel._credentialDialog.step, 3);
  assert.equal(panel._credentialBusy, false);

  panel._credentialDialog = {
    mode: "fingerprint_protection",
    action: "verify",
    reader: { reader_id: "reader-1" },
    readerRef: {
      reader_id: "reader-1",
      owner_incarnation_id: "owner-1",
      managed_device_id: "device-1",
    },
    managedDeviceId: "device-1",
    preview: { operation_id: "operation-1" },
  };
  panel.hass = {
    callApi: async () => ({
      result: "ok",
      reader: { fingerprint_module_protection: { state: "protected_verified" } },
      credential_identity: {},
    }),
  };
  panel._requestReload = () => {};

  await panel._confirmFingerprintProtectionAction();

  assert.equal(panel._credentialDialog, null);
  assert.equal(panel._credentialBusy, false);
  assert.equal(panel._credentialProtectionBusyAction, null);
  panel.disconnectedCallback();
});

test("fingerprint adoption is correlated to the visible enrollment", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel._credentialDialog = {
    mode: "enrollment_wizard",
    step: 4,
    enrollmentId: "adopt-enrollment-1",
    user: { id: "user-1" },
  };
  panel._credentialForm = { admin_pin: "001234", adopt_user_id: "user-1" };
  let payload;
  panel.hass = {
    callApi: async (_method, _path, body) => {
      payload = body;
      return {
        credential_enrollment: {
          enrollment_id: "adopt-enrollment-1",
          state: "completed",
        },
      };
    },
  };

  await panel._completeFingerprintAdoption();

  assert.equal(payload.enrollment_token, "adopt-enrollment-1");
  assert.equal(panel._credentialBusy, false);
  panel.disconnectedCallback();
});

test("invalid ESPHome candidate does not allocate an orphan operation token", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.t = key => key;

  await panel._applyEsphomeReaderCandidate({ candidate_state: "not_registered" });

  assert.equal(panel._credentialOperationTokens.size, 0);
  assert.ok(panel._credentialDiscoveryError);
  panel.disconnectedCallback();
});

test("credential transient state is initialized and activity retries clear stale errors", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  assert.equal(panel._credentialStatusBusy, false);
  assert.equal(panel._credentialActivityPages, 1);
  panel._credentialError = "old failure";
  panel.hass = { callApi: async () => ({ records: [], total: 0, pages: 3 }) };

  await panel._loadCredentialActivity();

  assert.equal(panel._credentialError, null);
  assert.equal(panel._credentialActivityPages, 3);
  panel.disconnectedCallback();
});

test("disabled and unavailable credential outcomes never render as success", () => {
  const panel = new Panel();
  panel.connectedCallback();
  assert.equal(panel._credentialMutationIsPartial({ result: "disabled" }), true);
  assert.equal(panel._credentialMutationIsPartial({ result: "unavailable" }), true);
  assert.equal(panel._credentialMutationIsPartial({ result: "ok" }), false);
  panel.disconnectedCallback();
});

test("confirmation keeps failures visible and restores its utility dialog on success", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.t = key => key;
  panel._credentialUtilityDialog = "activity";
  panel._openCredentialConfirmation({
    title: "Clear",
    message: "Confirm",
    label: "Clear",
    run: async () => { throw new Error("request failed"); },
  });

  await panel._confirmCredentialMutation();

  assert.notEqual(panel._credentialConfirmAction, null);
  assert.equal(panel._credentialUtilityDialog, null);
  assert.ok(panel._credentialConfirmError);

  panel._credentialConfirmAction = { title: "Clear", run: async () => {} };
  panel._credentialConfirmReturnUtility = "activity";
  await panel._confirmCredentialMutation();
  assert.equal(panel._credentialConfirmAction, null);
  assert.equal(panel._credentialUtilityDialog, "activity");
  panel.disconnectedCallback();
});

test("confirmed reader and binding failures propagate instead of closing as success", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.t = key => key;
  panel.config = { credential_identity: {} };
  panel.hass = { callApi: async () => { throw new Error("offline"); } };
  const reader = { reader_id: "reader-1", source_type: "mqtt" };

  await assert.rejects(panel._removeCredentialBinding("binding-1", { propagateError: true }));
  await assert.rejects(panel._retireCredentialReader(reader));
  await assert.rejects(panel._mutateCredentialActivity("clear"));
  panel.disconnectedCallback();
});

test("manual identities allow an optional label and reject rapid duplicate submits", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.t = key => key;
  panel._credentialDialog = { mode: "manual_identity" };
  panel._credentialForm = {
    user_id: "user-1",
    credential_type: "tag",
    label: "",
    admin_pin: "001234",
  };
  let resolveRequest;
  let calls = 0;
  panel.hass = {
    callApi: (_method, _path, body) => {
      calls += 1;
      assert.equal(body.label, "");
      return new Promise(resolve => { resolveRequest = resolve; });
    },
  };

  const first = panel._saveManualCredential();
  const duplicate = panel._saveManualCredential();
  assert.equal(calls, 1);
  resolveRequest({ result: "ok", credential_identity: { identities: [] } });
  await Promise.all([first, duplicate]);

  assert.equal(panel._credentialDialog, null);
  panel.disconnectedCallback();
});

test("tag enrollment only offers active compatible readers and derives type from format", () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.config = { credential_identity: { readers: [
    {
      reader_id: "fingerprint-only",
      source_type: "esphome",
      enabled: true,
      lifecycle_state: "active",
      capabilities: { accepted_formats: ["fingerprint_template"] },
    },
    {
      reader_id: "offline-rfid",
      source_type: "esphome",
      enabled: true,
      lifecycle_state: "unavailable",
      capabilities: { accepted_formats: ["rfid_uid"] },
    },
    {
      reader_id: "mixed-reader",
      source_type: "esphome",
      enabled: true,
      lifecycle_state: "active",
      capabilities: { accepted_formats: ["fingerprint_template", "rfid_uid"] },
    },
  ] } };

  const readers = panel._credentialReadersForEnrollment();

  assert.deepEqual(readers.map(reader => reader.reader_id), ["mixed-reader"]);
  assert.equal(panel._credentialReaderEnrollmentFormat(readers[0]), "rfid_uid");
  assert.equal(panel._credentialReaderType(readers[0]), "rfid");
  panel.disconnectedCallback();
});

test("credential cancellation uses the enrollment snapshot instead of stale config", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.config = { security_runtime: { credential_enrollment: {
    type: "fingerprint", enrollment_token: "stale-token",
  } } };
  panel._credentialDialog = { mode: "enrollment_wizard", step: 4 };
  panel._credentialEnrollmentSnapshot = {
    type: "tag_identity", enrollment_id: "current-token", enrollment_token: "current-token",
  };
  panel._openCredentialCancelDialog();
  let path;
  let payload;
  panel.hass = { callApi: async (_method, requestedPath, body) => {
    path = requestedPath;
    payload = body;
    return { result: "ok" };
  } };

  await panel._saveCredentialCancel();

  assert.equal(path, "home_alarm/credentials/tag_enrollment/cancel");
  assert.equal(payload.enrollment_token, "current-token");
  panel.disconnectedCallback();
});

test("runtime reconciliation failures are shown as partial saves", () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.t = key => key;
  panel._requestReload = () => {};

  panel._applyCredentialMutationResponse({
    result: "partial_failure",
    runtime_application: { status: "failed" },
    credential_identity: { identities: [] },
  });

  assert.equal(panel._credentialNotice, "settingsSave.partialFailure");
  assert.equal(panel._credentialNoticeType, "warning");
  panel.disconnectedCallback();
});

test("fingerprint preflight failures remain visible in the wizard", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.t = key => key;
  panel._credentialDialog = { mode: "enrollment_wizard", step: 2, type: "fingerprint" };
  panel._credentialForm = {};
  panel.hass = { callApi: async () => { throw new Error("offline"); } };

  await panel._loadFingerprintEnrollmentPreflight({
    managed_device_id: "panel-1", reader_id: "reader-1", owner_incarnation_id: "owner-1",
  });

  assert.equal(panel._credentialForm.preflight_loading, false);
  assert.equal(panel._credentialForm.preflight_error, "users.errors.credentialStartFailed");
  panel.disconnectedCallback();
});

test("an alarm panel scanner starts one request with the admin PIN and polls until registered", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.config = { credential_identity: { readers: [] } };
  const calls = [];
  const statuses = ["waiting", "registered"];
  panel.hass = {
    callApi: async (method, path, body) => {
      calls.push({ method, path, body });
      if (path.endsWith("/panels")) return { panels: [{ device_id: "panel-1", name: "Hall panel", busy: false }] };
      if (path.endsWith("/start")) {
        return { registration: { request_id: "req-1", status: "waiting", device_name: "Hall panel", user_name: "Joao" } };
      }
      if (path.includes("/status?")) {
        return { registration: { request_id: "req-1", status: statuses.shift(), masked_value: "400638\u2022\u2022\u2022\u20223931" } };
      }
      return {};
    },
  };

  panel._openTagEnrollmentDialog({ id: "joao", name: "Joao" });
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.deepEqual(panel._registrationPanels.map(row => row.device_id), ["panel-1"]);
  panel._patchTagReaderSelection("panel:panel-1");
  assert.equal(panel._credentialForm.panel_device_id, "panel-1");
  assert.equal(panel._credentialForm.reader_id, "");

  await panel._saveTagEnrollmentStart();
  assert.equal(panel._credentialError, "users.errors.adminPinRequired");
  panel._patchCredentialForm({ admin_pin: "001234", label: "Keyring" });
  await panel._saveTagEnrollmentStart();
  const start = calls.find(call => call.path.endsWith("/start"));
  assert.deepEqual(start.body, { admin_pin: "001234", device_id: "panel-1", user_id: "joao", credential_id: null, label: "Keyring" });
  assert.ok(!calls.some(call => call.path.includes("tag_enrollment")));
  assert.equal(panel._credentialDialog.mode, "panel_registration");
  assert.equal(panel._credentialForm.admin_pin, "");

  await panel._pollPanelRegistration();
  assert.equal(panel._credentialDialog.registration.status, "waiting");
  await panel._pollPanelRegistration();
  assert.equal(panel._credentialDialog.registration.status, "registered");
  assert.equal(panel._panelRegistrationTimer, null);
  const statusCall = calls.filter(call => call.path.includes("/status?")).at(-1);
  assert.doesNotMatch(statusCall.path, /admin_pin|001234/);

  let reloaded = false;
  panel._requestReload = () => { reloaded = true; };
  panel._closePanelRegistration();
  assert.equal(panel._credentialDialog, null);
  assert.ok(reloaded);
  panel.disconnectedCallback();
});

test("closing a waiting panel scan cancels the request", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  const calls = [];
  panel.hass = { callApi: async (method, path, body) => { calls.push({ path, body }); return { registration: { request_id: "req-2", status: "cancelled" } }; } };
  panel._credentialDialog = { mode: "panel_registration", user: { id: "joao" }, registration: { request_id: "req-2", status: "waiting" } };
  panel._closePanelRegistration();
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.deepEqual(calls.map(call => [call.path, call.body]), [["home_alarm/credentials/panel_registration/cancel", { request_id: "req-2" }]]);
  assert.equal(panel._credentialDialog, null);
  panel.disconnectedCallback();
});

test("Scan on alarm panel picks the first free panel after the owner is chosen", async () => {
  const panel = new Panel();
  panel.connectedCallback();
  panel.config = { users: [{ id: "joao", name: "Joao" }], credential_identity: { readers: [] } };
  panel.hass = {
    callApi: async (method, path) => (path.endsWith("/panels")
      ? { panels: [
        { device_id: "panel-busy", name: "Hall panel", busy: true },
        { device_id: "panel-free", name: "Kitchen panel", busy: false },
      ] }
      : {}),
  };

  panel._openPanelScanPicker();
  assert.equal(panel._credentialDialog.step, 1);
  assert.equal(panel._credentialForm.prefer_panel, true);
  panel._continueCredentialAdd();
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(panel._credentialDialog.step, 2);
  assert.equal(panel._credentialForm.panel_device_id, "panel-free");
  assert.equal(panel._credentialForm.reader_id, "");

  // The ordinary Enroll credential path leaves the reader choice alone.
  panel._closeCredentialDialog();
  panel._openAddCredentialPicker();
  panel._continueCredentialAdd();
  await new Promise(resolve => setTimeout(resolve, 0));
  assert.equal(panel._credentialForm.panel_device_id, "");
  panel.disconnectedCallback();
});

test("a tag's details use names, not codes", async () => {
  const { default: en } = await import("../custom_components/home_alarm/www/home_alarm/i18n/en.js");
  const panel = new Panel();
  panel.t = (key, vars = {}) => {
    const text = key.split(".").reduce((node, part) => node?.[part], key.startsWith("credentialManager.") ? en : en.panel);
    return typeof text === "string" ? text.replace(/\{\{(\w+)\}\}/g, (_, name) => vars[name]) : key;
  };
  const reader = "ha_tag_b4de2e20";
  panel.config = { credential_identity: {
    readers: [{ reader_id: reader, name: "Abel Pixel", source_type: "companion_app" }],
    recent_scans: [{ credential_id: "cred_1", action: "credential_identity_seen", result: "success", reader_id: reader, reader_name: "Abel Pixel" }],
  } };
  panel._expandedCredentials = new Set(["cred_1"]);
  const text = value => Array.isArray(value) ? value.map(text).join("")
    : value?.strings ? value.strings.map((part, index) => part + text(value.values[index] ?? "")).join("")
      : typeof value === "function" ? "" : String(value ?? "");
  const card = text(panel._renderCredentialCard({
    credential_id: "cred_1", credential_type: "tag", label: "Abel keys", effective_status: "active",
    allowed_actions: ["arm_home", "disarm"], last_used_at: "2026-12-27T14:45:22+00:00", last_used_reader_id: reader,
    aliases: [{ alias_id: "a", kind: "home_assistant_tag", source: "companion_app", reader_id: reader, masked_value: "01" }],
    bindings: [], access: { status: "unlimited" },
  })).replace(/(?:id|aria-controls)=[\w-]+/g, "");
  assert.match(card, /Arm Home, Disarm/);
  assert.match(card, /Credential recognized/);
  assert.match(card, /Unlimited access/);
  assert.doesNotMatch(card, /arm_home|credential_identity_seen|home_assistant_tag|ha_tag_b4de|Not used yet/);
});
