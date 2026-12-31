from __future__ import annotations

import unittest
from pathlib import Path

from tests.test_setup_wizard_storage import storage_module

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")

layout = __import__(
    f"{storage_module.__package__}.storage_layout", fromlist=["storage_layout"]
)
compat = __import__(
    f"{storage_module.__package__}.storage_compat", fromlist=["storage_compat"]
)


class ConfigurationSnapshotTests(unittest.TestCase):
    def test_configuration_snapshot_omits_history_paths(self):
        data = {
            "users": [{"id": "u1", "name": "Admin"}],
            "activity_log": [{"id": "a1"}],
            "alarm_triggers": [{"id": "t1"}],
            "sensor_stats": {"door": {"count": 9}},
            "credential_audit_log": [{"id": "c1"}],
            "sos_audit_log": [{"id": "s1"}],
            "notifications": {
                "devices": {"phone": {"enabled": True}},
                "history": {
                    "records": [{"id": "n1"}],
                    "receipt_diagnostics": {"x": 1},
                },
            },
            "rf_bridge": {"settings": {"enabled": True}, "bursts": [{"code": "1"}]},
        }
        snapshot = layout.configuration_snapshot(data)
        self.assertEqual(snapshot["users"][0]["name"], "Admin")
        self.assertNotIn("activity_log", snapshot)
        self.assertNotIn("alarm_triggers", snapshot)
        self.assertNotIn("sensor_stats", snapshot)
        self.assertNotIn("credential_audit_log", snapshot)
        self.assertNotIn("sos_audit_log", snapshot)
        self.assertEqual(snapshot["notifications"]["devices"]["phone"]["enabled"], True)
        self.assertNotIn("records", snapshot["notifications"].get("history", {}))
        self.assertNotIn("bursts", snapshot["rf_bridge"])
        self.assertEqual(snapshot["rf_bridge"]["settings"]["enabled"], True)

    def test_rollback_restore_preserves_live_history(self):
        original = layout.configuration_snapshot({
            "users": [{"id": "u1", "name": "Before"}],
            "activity_log": [{"id": "old"}],
            "credential_audit_log": [{"id": "cred-old"}],
            "sos_audit_log": [{"id": "sos-old"}],
            "state": "disarmed",
        })
        live = {
            "users": [{"id": "u1", "name": "Broken"}],
            "activity_log": [{"id": "new"}],
            "credential_audit_log": [{"id": "cred-new"}],
            "sos_audit_log": [{"id": "sos-new"}],
            "state": "armed_home",
        }
        live_history = layout.history_payload(live)
        compat.restore_mapping_in_place(live, original)
        layout.apply_history_payload(live, live_history)
        self.assertEqual(live["users"][0]["name"], "Before")
        self.assertEqual(live["activity_log"], [{"id": "new"}])
        self.assertEqual(live["credential_audit_log"], [{"id": "cred-new"}])
        self.assertEqual(live["sos_audit_log"], [{"id": "sos-new"}])
        self.assertEqual(live["state"], "disarmed")


class CommitScopeSnapshotTests(unittest.TestCase):
    def test_commit_scope_omits_heavy_derived_fields(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        helper = api.split("async def async_build_panel_config_snapshot", 1)[1].split(
            "class AlarmConfigView", 1
        )[0]
        self.assertIn('commit_scope = scope == "commit"', helper)
        self.assertIn('"_snapshot_scope"', helper)
        self.assertIn("if not commit_scope:", helper)
        before_gate = helper.split("if not commit_scope:", 1)[0]
        self.assertNotIn('payload["sensor_stats"]', before_gate)
        self.assertNotIn('payload["setup_wizard_readiness"]', before_gate)
        self.assertIn("allow_stale=commit_scope", helper)
        self.assertIn('"sensor_stats_revision": getattr(storage, "sensor_stats_revision", "")', helper)

    def test_configuration_stats_edits_change_the_stats_marker(self):
        store = storage_module.AlarmStorage(None)
        store.data = {
            "sensor_stats": {"door": {"sample_count": 4, "sensor_name": "Door"}},
            "sensor_manager": {"sensors": {"door": {"enabled": True}}},
            "activity_log": {},
        }
        seen = {store.sensor_stats_revision}
        self.assertEqual(store.sensor_stats_revision, next(iter(seen)))
        for mutate in (
            lambda: store.reset_sensor_stats("door"),
            lambda: store.clear_sensor_history("door"),
            lambda: store.remove_sensor_from_heatmap("door"),
        ):
            mutate()
            self.assertNotIn(store.sensor_stats_revision, seen)
            seen.add(store.sensor_stats_revision)
        store.data["sensor_manager"]["sensors"]["door"] = {
            "sensor_id": "door",
            "sensor_instance_id": "sensor_instance_abc",
            "revision": 1,
            "sensor_name": "Door",
            "sensor_type": "door",
            "enabled": True,
            "bindings": [],
        }
        before = store.sensor_stats_revision
        store.update_managed_sensor("door", {"sensor_name": "Front Door", "enabled": False})
        self.assertNotEqual(store.sensor_stats_revision, before)
        other = storage_module.AlarmStorage(None)
        self.assertNotEqual(
            other.sensor_stats_revision.split(":")[0],
            store.sensor_stats_revision.split(":")[0],
            "a restart must not reuse a marker an open panel already holds",
        )

    def test_cached_capability_summary_tracks_stored_inputs(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        helper = api.split("def _device_capability_registry_summary(", 1)[1].split(
            "def invalidate_device_capability_cache", 1
        )[0]
        self.assertIn('storage.data.get("device_capability_registry", {})', helper)
        self.assertIn('cached.get("inputs") == inputs', helper)
        self.assertIn('"inputs": inputs,', helper)

    def test_panel_refreshes_stats_when_the_marker_changes(self):
        panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        apply = panel.split("_applyConfigSnapshot(snapshot) {", 1)[1].split("this._config = next;", 1)[0]
        self.assertIn("snapshot.sensor_stats_revision !== previous.sensor_stats_revision", apply)
        self.assertIn("next.sensor_stats_revision = previous.sensor_stats_revision", apply)
        self.assertIn('reason: "sensor_stats_changed"', apply)
        self.assertIn("allowDirty: true", apply)


class PostCommitBudgetTests(unittest.TestCase):
    def test_foreground_post_commit_budget_is_two_seconds(self):
        source = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        self.assertIn("POST_COMMIT_TIMEOUT_SECONDS = 2.0", source)
        self.assertIn('results[name] = "outcome_unknown" if required else "pending"', source)
        self.assertIn("Post-commit runtime reconciliation still running", source)


class PanelNonBlockingContractTests(unittest.TestCase):
    def test_panel_preserves_omitted_commit_snapshot_keys(self):
        panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        self.assertIn("for (const key of [", panel)
        self.assertIn('"sensor_stats"', panel)
        self.assertIn('"setup_wizard_readiness"', panel)
        self.assertIn('"device_capability_registry"', panel)
        users = (ROOT / "www/home_alarm/components/users.js").read_text(encoding="utf-8")
        self.assertIn("submitDialogMutation", users)
        self.assertIn("dialog_commit.js", users)

    def test_config_update_attaches_snapshot_after_lock(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("_attach_commit_panel_snapshot", api)
        self.assertIn('scope="commit"', api)
        post = api.split("class AlarmConfigUpdateView", 1)[1].split(
            "async def post(self, request):", 1
        )[1].split("async def _post_serialized", 1)[0]
        self.assertIn("await _attach_commit_panel_snapshot", post)
        self.assertIn("async with config_lock_transaction", post)
        success_tail = api.split('response = {"result": "ok", "sync": sync', 1)[1]
        success_tail = success_tail.split("class AlarmFingerprintFirmwareStatusView", 1)[0]
        self.assertNotIn("AlarmConfigView().get(request)", success_tail)
        self.assertIn("return _no_cache_json(response)", success_tail)
        lock = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        self.assertIn("attach_commit_snapshot", lock)
        self.assertIn('scope="commit"', lock)

    def test_post_commit_refresh_failures_do_not_reopen_dialogs(self):
        components = ROOT / "www/home_alarm/components"
        rf = (components / "rf_bridge/state/rf-bridge-controller.js").read_text(encoding="utf-8")
        save = rf.split("async saveSignatureEdit(", 1)[1].split("async exportSensors(", 1)[0]
        write, refresh = save.split("await updateSensor(", 1)[1].split("await this.refreshSensors()", 1)
        self.assertIn("throw error;", write)
        self.assertNotIn("throw error;", refresh)
        esphome = (components / "esphome_manager.js").read_text(encoding="utf-8")
        dispatch = esphome.split('"home_alarm/esphome_manager/device", body);', 1)[1].split("});", 1)[0]
        self.assertIn("try {", dispatch.split("_applyMutationResponse", 1)[0])
        alerts = (components / "sensor_alerts.js").read_text(encoding="utf-8")
        device = alerts.split('this._deviceMutation("update", rule).then(', 1)[1].split("}).catch", 1)[0]
        self.assertIn("try {\n            await this._load();", device)

    def test_reopened_create_dialogs_keep_their_identity(self):
        components = ROOT / "www/home_alarm/components"
        recipes = (components / "recipes.js").read_text(encoding="utf-8")
        self.assertEqual(
            recipes.count("const draft = { dialog: { ...this._dialog, id: record.id }"), 3
        )
        self.assertNotIn("const draft = { dialog: this._dialog", recipes)
        sos = (components / "sos.js").read_text(encoding="utf-8")
        self.assertIn("sourceForm: { ...this._sourceForm, id: source.id }", sos)
        zones = (components / "zones.js").read_text(encoding="utf-8")
        add = zones.split("_saveAdd(confirmed = false) {", 1)[1].split("_saveEdit(", 1)[0]
        self.assertIn("this._dialog?.createdKey ||", add)
        self.assertIn("dialog: { ...this._dialog, createdKey: zoneKey }", add)
        sensors = (components / "sensors.js").read_text(encoding="utf-8")
        ext = sensors.split("_saveExtSource() {", 1)[1].split("_toggleExtEnabled(", 1)[0]
        self.assertIn("this._extDialog.id || this._extUuid()", ext)
        self.assertIn("submitDialogMutation({", ext)
        self.assertIn("extDialog: { ...this._extDialog, id }", ext)
        esphome = (components / "esphome_manager.js").read_text(encoding="utf-8")
        self.assertIn("stableOperation(deviceDialog?.operation, intent)", esphome)
        self.assertIn("deviceDialog: { ...deviceDialog, operation }", esphome)

    def test_config_only_rollback_snapshot_is_used(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        lock = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        self.assertIn("configuration_snapshot(storage.data)", api)
        self.assertIn("configuration_snapshot(storage.data)", lock)
        self.assertIn(
            'request["home_alarm_config_transaction"] = {\n'
            '            "data": configuration_snapshot(storage.data),',
            api,
        )


if __name__ == "__main__":
    unittest.main()
