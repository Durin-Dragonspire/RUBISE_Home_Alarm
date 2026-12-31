from pathlib import Path
import subprocess
import sys
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class PanelStateSynchronizationTests(unittest.TestCase):
    def test_retired_background_save_setting_has_no_live_normalizer(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        storage = (ROOT / "storage.py").read_text(encoding="utf-8")
        self.assertNotIn("_normalize_background_save_settings_patch", api)
        self.assertNotIn("_normalize_background_save_settings", storage)
        self.assertIn('["ui.background_saves"]', api)
        self.assertIn('set(data) == {"background_saves"}', api)
        self.assertIn('if deprecated_fields:', api)

    def test_mutation_sections_use_their_own_sync_domains(self):
        panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        api = (ROOT / "api.py").read_text(encoding="utf-8")

        self.assertIn('zones_delete: "zones"', panel)
        self.assertIn('escalation: "notifications"', panel)
        self.assertIn('"zones_delete": "zones"', api)
        self.assertIn('"escalation": "notifications"', api)

    def test_all_panel_config_writes_share_one_revision_lane(self):
        panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")

        self.assertIn("this._configWriteTail = Promise.resolve()", panel)
        self.assertIn("_runConfigWrite(operation)", panel)
        self.assertIn(
            "return this._runConfigWrite(() => this._saveConfigSectionNow(payload))",
            panel,
        )
        self.assertIn(
            "return this._runConfigWrite(() => this._updateConfigNow(section, data, pin, options))",
            panel,
        )
        self.assertIn(
            "return await this._updateConfigNow(section, data, adminPin, options)",
            panel,
        )

    def test_backend_exposes_revision_status_and_authoritative_save_snapshot(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        storage = (ROOT / "storage.py").read_text(encoding="utf-8")
        self.assertIn('url = "/api/home_alarm/sync/status"', api)
        config_view = api[api.index("class AlarmConfigView"):api.index("class AlarmSosView")]
        self.assertIn('return _error("Storage unavailable", 503)', config_view)
        self.assertNotIn("return _no_cache_json({})", config_view)
        config_lock = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        attach = config_lock.split("async def attach_commit_snapshot(", 1)[1].split("\ndef ", 1)[0]
        self.assertIn('payload["snapshot"] = snapshot', attach)
        self.assertIn("await attach_commit_snapshot(request, storage, response)", api)
        self.assertIn("operation_id=operation_id", api)
        self.assertIn('"code": "stale_config_revision"', api)
        self.assertIn("base_revision", api)
        self.assertIn('"home_alarm_config_changed"', storage)
        self.assertIn('"domain_revisions"', storage)
        self.assertIn('if body.get("panel_write_contract") != 1:', api)

    def test_post_commit_runtime_failures_do_not_become_save_failures(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        config_lock = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        post_commit = api[
            api.index('and user_authority_invalidation_required'):
            api.index('response = {"result": "ok", "sync": sync or storage.get_panel_sync_state()}')
        ]
        self.assertIn("defer_post_commit(", post_commit)
        self.assertIn('name="user_authority"', post_commit)
        user_authority = post_commit[
            post_commit.index('name="user_authority"') - 220:
            post_commit.index('name="user_authority"') + 80
        ]
        self.assertNotIn("background=True", user_authority)
        self.assertIn('name="recipe_engine"', post_commit)
        self.assertIn('name="rf_bridge"', post_commit)
        self.assertIn('name="mqtt"', post_commit)
        self.assertIn('name="sensor_alerts"', post_commit)
        self.assertIn("background=True", post_commit)
        self.assertIn("user_authority_invalidation_required", api)
        self.assertIn('for field in ("role", "enabled")', api)
        self.assertIn('results[name] = "failed"', config_lock)
        self.assertIn('"runtime_application"', config_lock)
        self.assertIn('replay_response["runtime_reload"] = "unconfirmed"', api)

    def test_sensor_alert_rule_edits_use_central_receipts_and_validation(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        branch = api[
            api.index('elif section == "sensor_alerts":'):
            api.index('elif section == "activity_coalescing":')
        ]
        self.assertIn('"upsert_rule"', branch)
        self.assertIn('"delete_rule"', branch)
        self.assertIn("_normalize_simple_sensor_alert_rule", branch)
        self.assertIn("_reject_non_boolean_fields", branch)
        self.assertIn("reconcile_sensor_alert_dependency_suspensions", branch)

    def test_panel_uses_coordinator_without_focus_or_post_save_reload(self):
        panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        settings = (
            ROOT / "www/home_alarm/components/config_mutation_coordinator.js"
        ).read_text(encoding="utf-8")
        self.assertIn('"home_alarm/sync/status"', panel)
        self.assertIn("PanelStateCoordinator", panel)
        self.assertIn("base_revision: this._stateCoordinator?.revision", panel)
        self.assertIn("noteStaleWrite", panel)
        self.assertIn("this._stateCoordinator?.resolveConflict?.()", panel)
        self.assertIn("this._saveCoordinator?.reapplyPending?.()", panel)
        self.assertIn("if (accepted !== false", panel)
        self.assertNotIn('addEventListener("focus"', panel)
        self.assertNotIn("refresh_after_save", panel)
        self.assertNotIn("refresh_after_save", settings)
        self.assertIn("this._panelLifecycleGeneration", panel)
        self.assertIn("lifecycleGeneration !== this._panelLifecycleGeneration", panel)
        self.assertIn("this.isConnected", panel)
        self.assertIn('this._refreshActiveRuntimeView("panel_reconnect")', panel)

    def test_keep_local_is_a_real_rebase_and_dirty_reloads_are_guarded(self):
        panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        coordinator = (
            ROOT / "www/home_alarm/components/panel_state_coordinator.js"
        ).read_text(encoding="utf-8")
        saves = (
            ROOT / "www/home_alarm/components/config_mutation_coordinator.js"
        ).read_text(encoding="utf-8")
        self.assertIn("resolveConflict({ rebaseLocal: true })", panel)
        self.assertIn("if (this._stateCoordinator.adoptSnapshot(snapshot", panel)
        self.assertLess(
            panel.index("resolveConflict({ discardLocal: true })"),
            panel.index("discard({ refresh: false })"),
        )
        self.assertIn("this._saveCoordinator.rebasePending(snapshot)", panel)
        self.assertIn("allowDirty: detail.allowDirty === true", panel)
        self.assertIn("if (dirty.length && !allowDirty)", coordinator)
        self.assertIn("rebasePending(snapshot = this._getConfig())", saves)
        self.assertIn('error?.body?.code === "stale_config_revision"', saves)

    def test_hidden_configuration_writers_enter_the_revision_stream(self):
        credentials = (ROOT / "credential_manager.py").read_text(encoding="utf-8")
        notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        mqtt = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")
        storage = (ROOT / "storage.py").read_text(encoding="utf-8")
        self.assertIn('change_source="credential_enrollment"', credentials)
        self.assertIn('change_source="rfid_credential_enrollment"', credentials)
        self.assertIn('change_source="fingerprint_credential_enrollment"', credentials)
        self.assertIn('change_source="notification_discovery"', notifications)
        self.assertIn('change_source="html5_target_adopted"', notifications)
        self.assertIn('change_source="html5_target_replaced"', notifications)
        self.assertIn('change_source="mqtt_sensor_auto_promotion"', mqtt)
        self.assertIn("emit_config_changed: bool = False", storage)

    def test_node_state_machine_suite(self):
        result = subprocess.run(
            [
                "node",
                str(Path(__file__).with_name("panel_state_coordinator.test.mjs")),
            ],
            cwd=ROOT,
            text=True,
            capture_output=True,
            check=False,
        )
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)


if __name__ == "__main__":
    unittest.main()
