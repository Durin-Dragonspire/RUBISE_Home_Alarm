from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class ApiRouteSignatureTests(unittest.TestCase):
    def test_explicit_runtime_reload_routes_have_overall_deadlines(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("async def _await_started_api_operation", source)
        for reason in (
            "integration_reload_outcome_unknown",
            "mqtt_reload_outcome_unknown",
            "html5_reload_outcome_unknown",
            "esphome_reload_outcome_unknown",
        ):
            self.assertIn(reason, source)

    def test_sensor_add_and_edit_wait_for_bounded_mqtt_runtime_application(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        block = source.split("async def reload_mqtt_runtime", 1)[1].split(
            'if section == "sensor_alerts":', 1
        )[0]
        self.assertIn(
            'background=section not in {\n                        "sensor_manager_add", "sensor_manager_edit",',
            block,
        )
        self.assertIn('name="mqtt"', block)
    def test_api_registration_is_incremental_and_marks_only_successful_views(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        block = source.split("async def async_register_api", 1)[1]
        self.assertIn('registration_state = {"complete": False, "views": set()}', block)
        self.assertIn("if view_key in registered_views", block)
        self.assertLess(
            block.index("register_config_lock_view(hass, view_cls, protect=protect)"),
            block.index("registered_views.add(view_key)"),
        )
        self.assertLess(
            block.index("async_register_rf_bridge_api(hass)"),
            block.index('registration_state["complete"] = True'),
        )

    def test_rf_api_registration_can_resume_after_partial_failure(self):
        source = (ROOT / "rf_bridge" / "views.py").read_text(encoding="utf-8")
        block = source.split("def async_register_rf_bridge_api", 1)[1]
        self.assertIn('_RF_API_GUARD_KEY = "home_alarm_rf_api_registration"', source)
        self.assertIn("if view_key in registered_views", block)
        self.assertLess(
            block.index("register_config_lock_view(hass, view(hass)"),
            block.index("registered_views.add(view_key)"),
        )
        self.assertIn('registration_state["complete"] = True', block)

    def test_smart_arm_startup_projection_keeps_saved_phone_profiles(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        block = source.split("def _project_smart_arm_triggers", 1)[1].split(
            "def _sensor_manager_payload", 1
        )[0]
        self.assertIn("inspect_location_aware_profile(profile)", block)
        self.assertIn('"profiles": location_profiles', block)
        self.assertIn('"listener_active": False', block)

    def test_smart_arm_dynamic_route_handlers_accept_path_kwargs(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")

        self.assertIn("async def post(self, request, rule_id=None):", source)
        self.assertIn("async def post(self, request, profile_id=None):", source)
        self.assertIn('rule_id = str(rule_id or request.match_info.get("rule_id") or "").strip()', source)
        self.assertIn('profile_id = str(profile_id or request.match_info.get("profile_id") or "").strip()', source)

    def test_transition_recovery_uses_same_backend_reconciler(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn('url = "/api/home_alarm/transition/recover"', source)
        recovery = source.split("class AlarmTransitionRecoverView", 1)[1].split(
            "class AlarmBackupStatusView", 1
        )[0]
        self.assertIn("async_reconcile_alarm_transition", recovery)
        self.assertNotIn("_set_state(", recovery)
        self.assertNotIn("STATE_ARMED", recovery)

    def test_frontend_recovery_is_live_localized_and_dismissible(self):
        panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        system = (ROOT / "www/home_alarm/components/system.js").read_text(encoding="utf-8")
        self.assertIn('"home_alarm_transition_recovered"', panel)
        self.assertIn("errors.transitionRecovered.title", panel)
        self.assertIn("errors.transitionRecovered.message", panel)
        self.assertIn("this._transitionRecovery = null", panel)
        self.assertIn('"home_alarm/transition/recover"', system)
        self.assertIn('"system.storageHealth.recoverAlarmState"', system)
        self.assertIn("Recover alarm state", system)
        self.assertIn("runtime: payload.runtime || {}", system)

    def test_committed_backup_operations_are_not_reclassified_by_audit_failure(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("async def _record_post_commit_best_effort", source)
        backup = source.split("class AlarmBackupRestoreView", 1)[1].split(
            "def _audit_filters_from_request", 1
        )[0]
        self.assertGreaterEqual(backup.count("_record_post_commit_best_effort("), 4)
        self.assertIn('"audit_recorded": activity_recorded and config_audit_recorded', backup)


    def test_sensitive_config_and_test_mutation_routes_require_ha_admin(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        class_names = (
            "AlarmPanelPreferencesView",
            "AlarmConfigView",
            "SmartCardSetupHideDefaultView",
            "SmartCardSetupShowDefaultView",
            "AlarmLocationAwareArmingTestArmView",
            "AlarmHistoryHeatmapDisplayOptionsView",
            "AlarmHistoryHeatmapHideSensorView",
            "AlarmHistoryHeatmapUnhideSensorView",
            "AlarmMQTTDiagnosticsListenView",
            "AlarmMQTTDiagnosticsStopView",
            "AlarmMQTTDiagnosticsEvaluateView",
            "AlarmSensorAlertsClearRecentView",
        )
        for index, class_name in enumerate(class_names):
            with self.subTest(class_name=class_name):
                start = source.index(f"class {class_name}")
                next_class = source.find("\nclass ", start + 1)
                block = source[start: next_class if next_class >= 0 else len(source)]
                self.assertIn("_require_admin_session(request)", block)

    def test_retired_alarm_card_cross_store_mutations_fail_closed(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        for class_name in (
            "SmartCardSetupApplyView",
            "SmartCardSetupAddCardView",
            "SmartCardSetupRemoveCardView",
            "SmartCardSetupHideDefaultView",
            "SmartCardSetupShowDefaultView",
        ):
            with self.subTest(class_name=class_name):
                start = source.index(f"class {class_name}")
                next_class = source.find("\nclass ", start + 1)
                block = source[start:next_class if next_class >= 0 else len(source)]
                self.assertIn('_error("panel_update_required", 409)', block)

        start = source.index("class SmartCardSetupRegisterResourceView")
        end = source.index("\nclass SmartCardSetupAddCardView", start)
        register = source[start:end]
        self.assertIn("_smart_card_register_resource(hass)", register)
        self.assertNotIn("_save_api_config", register)

    def test_specialized_config_writers_emit_panel_revisions(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        helper = source.split("async def _save_api_config", 1)[1].split(
            "def _get_system_backup_manager", 1
        )[0]
        self.assertIn("emit_config_changed=True", helper)
        self.assertIn("changed_domains=set(domains", helper)
        self.assertIn('change_source = "specialized_api"', helper)
        self.assertIn('change_source = "specialized_panel_api"', helper)
        self.assertIn("operation_id=(operation or {}).get(\"operation_id\")", helper)
        self.assertNotIn("await storage.save()", source)
        for class_name in (
            "AlarmCredentialsView",
            "AlarmNotificationTemplatesView",
            "AlarmDeviceCapabilityTargetView",
            "AlarmSensorAlertsRuleView",
            "AlarmESPHomeManagerDeviceView",
        ):
            start = source.index(f"class {class_name}")
            end = source.find("\nclass ", start + 1)
            block = source[start : end if end >= 0 else None]
            self.assertTrue(
                "await _save_api_config(storage" in block
                or "await _save_specialized_mutation(storage" in block,
                class_name,
            )

    def test_discovered_entity_cleanup_is_protected_registered_and_dependency_aware(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        block = source.split("class AlarmDiscoveredEntityLifecycleView", 1)[1].split(
            "class AlarmDeviceCapabilityTestView", 1
        )[0]
        self.assertIn('url = "/api/home_alarm/device_capabilities/discovery_lifecycle"', block)
        self.assertIn("_require_admin_session(request)", block)
        self.assertIn("detach_discovered_entity_links", block)
        self.assertIn("purge_discovered_entity", block)
        self.assertIn('"purge"', block)
        self.assertIn('category in {"alarm_sensor", "event_source"}', block)
        self.assertIn(
            "hass, adapter_manager.async_reload(), timeout=10.0", block
        )
        registration = source.split("async def async_register_api", 1)[1]
        self.assertIn("register(AlarmDiscoveredEntityLifecycleView)", registration)
    def test_disarm_auth_bookkeeping_is_best_effort_without_weakening_failures(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        helper = source.split(
            "async def _record_successful_auth_for_action", 1
        )[1].split("\n\n", 1)[0]
        validator = source.split("class AlarmControlBase", 1)[1].split(
            "class AlarmArmHomeView", 1
        )[0]
        self.assertIn('str(action or "") != "disarm"', helper)
        self.assertIn("await storage.record_successful_auth(user)", helper)
        self.assertIn("except Exception", helper)
        self.assertIn("_record_successful_auth_for_action", validator)
        self.assertIn("await storage.record_failed_attempt()", validator)

    def test_config_update_has_snapshot_rollback_and_commit_boundary(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        block = source.split("class AlarmConfigUpdateView", 1)[1].split(
            "class AlarmCredentialEnrollStartView", 1
        )[0]
        self.assertIn('request["home_alarm_config_transaction"]', block)
        self.assertIn('"data": configuration_snapshot(storage.data)', block)
        self.assertNotIn("copy.deepcopy(storage.data)", block)
        self.assertIn('"revision": int(storage.get_panel_sync_state()', block)
        self.assertIn("rollback_if_uncommitted", block)
        self.assertIn('getattr(response, "status", 200) >= 400', block)
        self.assertIn("config_committed_runtime_degraded", block)
        self.assertIn("_async_reload_after_config_rollback", source)
        self.assertIn("async with config_lock_transaction(request, storage)", block)
        post = block.split("async def post(self, request):", 1)[1].split(
            "async def _post_serialized", 1
        )[0]
        locked, after_lock = post.split("async with config_lock_transaction(request, storage):", 1)
        self.assertIn("wrapped_transaction = bool(request.get(CONFIG_LOCK_TRANSACTION_FLAG))", locked)
        serialized = after_lock.index("await self._post_serialized(request, hass, storage)")
        deferred = after_lock.index("if wrapped_transaction:\n            return response")
        snapshot = after_lock.index("await _attach_commit_panel_snapshot(request, storage, response)")
        # Under Config Lock the wrapper still holds the lock here; it attaches
        # the snapshot itself after release.
        self.assertLess(serialized, deferred)
        self.assertLess(deferred, snapshot)
        self.assertNotIn("_attach_commit_panel_snapshot", locked)

    def test_api_registration_is_idempotent_across_entry_reloads(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        registration = source.split("async def async_register_api", 1)[1]
        self.assertIn('_API_GUARD_KEY = "home_alarm_api_registered"', source)
        self.assertIn("if registration_state is True:", registration)
        self.assertIn('registration_state = {"complete": False, "views": set()}', registration)
        self.assertLess(
            registration.index("register(AlarmStatusView)"),
            registration.index('registration_state["complete"] = True'),
        )

    def test_builder_reads_do_not_rewrite_storage_and_duplicates_clear_credentials(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        payload = source.split("def _builder_payload", 1)[1].split(
            "# READ-ONLY APIs", 1
        )[0]
        self.assertNotIn('builder["modules"] = modules', payload)
        duplicate = source.split('elif action == "duplicate":', 1)[1].split(
            'elif action == "delete":', 1
        )[0]
        for field in (
            'cfg["api_key_value"] = ""',
            'cfg["ota_password_value"] = ""',
            'cfg["ap_password_value"] = ""',
            'module["secrets_generated"] = None',
        ):
            self.assertIn(field, duplicate)

    def test_read_only_notification_views_use_copies(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        templates = source.split("class AlarmNotificationTemplatesView", 1)[1].split(
            "class AlarmNotificationTemplatePreviewView", 1
        )[0]
        self.assertNotIn('storage.data.setdefault("notifications", {})', templates.split("async def post", 1)[0])
        export = source.split("class AlarmNotificationTemplatesExportView", 1)[1].split(
            "class AlarmNotificationTemplatesImportView", 1
        )[0]
        self.assertIn("copy.deepcopy(storage.data.get", export)
        alerts = source.split("class AlarmSensorAlertsView", 1)[1].split(
            "class AlarmSensorAlertsClearRecentView", 1
        )[0]
        self.assertIn("projection = copy.deepcopy(storage.data)", alerts)
        self.assertNotIn("await storage.save", alerts)

    def test_sos_config_projection_never_returns_default_pin_literals(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        helper = source.split("def _sos_default_pin_label", 1)[1].split(
            "def _sos_metadata", 1
        )[0]
        self.assertIn('return "••••••"', helper)
        self.assertNotIn("SOS_DEFAULT_PIN", helper)
        self.assertNotIn("SOS_DURESS_DEFAULT_PIN", helper)
        self.assertNotIn("SOS_ACK_CLEAR_DEFAULT_PIN", helper)
if __name__ == "__main__":
    unittest.main()
