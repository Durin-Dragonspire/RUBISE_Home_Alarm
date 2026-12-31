from pathlib import Path
import re
import subprocess
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class RFBridgeConfigLockMatrixTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.views = (ROOT / "rf_bridge/views.py").read_text(encoding="utf-8")
        cls.rf_init = (ROOT / "rf_bridge/__init__.py").read_text(encoding="utf-8")
        cls.panel = (ROOT / "www/home_alarm/components/rf_bridge.js").read_text(encoding="utf-8")
        cls.controller = (
            ROOT / "www/home_alarm/components/rf_bridge/state/rf-bridge-controller.js"
        ).read_text(encoding="utf-8")
        cls.pairing = (
            ROOT / "www/home_alarm/components/rf_bridge/views/rf-bridge-pairing-view.js"
        ).read_text(encoding="utf-8")
        cls.diagnostics = (
            ROOT / "www/home_alarm/components/rf_bridge/views/rf-bridge-diagnostics-view.js"
        ).read_text(encoding="utf-8")

    def _unprotected_block(self):
        start = self.views.index("unprotected = {")
        end = self.views.index("\n    }", start)
        return self.views[start:end]

    def test_store_adapter_publishes_rf_and_sensor_domains(self):
        start = self.rf_init.index("class _RFBridgeStoreShim:")
        end = self.rf_init.index("\n\n@dataclass", start)
        block = self.rf_init[start:end]
        self.assertIn('changed_domains={"rf_bridge", "sensors"}', block)
        self.assertIn('change_source="rf_bridge_store_adapter"', block)
        self.assertIn('operation="rf_bridge_store_save"', block)
    def test_live_and_read_only_operations_are_unprotected(self):
        block = self._unprotected_block()
        for view in (
            "RFBridgeSensorsView",
            "RFBridgeSensorExportView",
            "RFBridgeActivityView",
            "RFBridgePairingStatusView",
            "RFBridgePairingResultView",
            "RFBridgeSensorImportValidateView",
            "RFBridgeDiagnosticsView",
            "RFBridgeHelpView",
        ):
            self.assertIn(view, block)

    def test_persistent_mutations_remain_protected(self):
        block = self._unprotected_block()
        for view in (
            "RFBridgeSensorImportApplyView",
            "RFBridgeSensorUpdateView",
            "RFBridgeSensorDeleteView",
            "RFBridgePairingConfirmView",
            "RFBridgeAnomalyActionView",
        ):
            self.assertNotIn(view, block)
            self.assertIn(view, self.views)
        self.assertIn("protect=view not in unprotected", self.views)
        self.assertIn("RFBridgePairingStartView", self.views)
        pairing_start = self.views[self.views.index("class RFBridgePairingStartView"):]
        pairing_start = pairing_start[:pairing_start.index("\nclass ", 1)]
        self.assertIn("config_lock_exempt = True", pairing_start)

    def test_unprotected_rf_reads_still_require_ha_admin(self):
        for view in (
            "RFBridgeSensorsView",
            "RFBridgeSensorExportView",
            "RFBridgeSensorImportValidateView",
            "RFBridgeActivityView",
            "RFBridgePairingStatusView",
            "RFBridgePairingResultView",
            "RFBridgeDiagnosticsView",
            "RFBridgeHelpView",
        ):
            start = self.views.index(f"class {view}")
            end = self.views.find("\nclass ", start + 1)
            block = self.views[start : end if end >= 0 else None]
            self.assertIn("_require_admin_session(self, request)", block, view)

    def test_rf_config_services_use_shared_serialized_lock_boundary(self):
        services = (ROOT / "rf_bridge/services.py").read_text(encoding="utf-8")
        schema = (ROOT / "services.yaml").read_text(encoding="utf-8")
        for service in ("SERVICE_IMPORT_SENSORS", "SERVICE_RESET_SENSOR_LEARNING"):
            self.assertIn(service, services[services.index("protected_config_services"):])
        protected = services[
            services.index("protected_config_services"):
            services.index("def _protect_config_service")
        ]
        self.assertNotIn("SERVICE_START_PAIRING", protected)
        self.assertIn('hass.data.setdefault(DOMAIN, {})["rf_bridge_start_pairing"]', services)
        self.assertIn('domain_data.pop("rf_bridge_start_pairing", None)', services)
        self.assertIn("async with storage_config_transaction(manager.storage)", services)
        self.assertNotIn("async with manager.storage._config_transaction_lock", services)
        self.assertIn("async_require_service_config_change_authorized", services)
        self.assertEqual(schema.count("config_lock_secret:"), 2)
        self.assertEqual(schema.count("config_lock_method:"), 2)

    def test_rf_sensor_mutations_use_current_pairing_model_api(self):
        services = (ROOT / "rf_bridge/services.py").read_text(encoding="utf-8")
        model_store = (ROOT / "rf_bridge/model_store.py").read_text(encoding="utf-8")
        self.assertNotIn("set_user_type", self.views)
        self.assertNotIn("set_user_type", services)
        self.assertIn("user_type=", self.views)
        self.assertIn("snapshot_runtime_models", self.views)
        self.assertIn("restore_runtime_models", self.views)
        self.assertIn("def snapshot_runtime_models", model_store)
        self.assertIn("def restore_runtime_models", model_store)

    def test_name_only_update_skips_pairing_model_rebuild(self):
        start = self.views.index("class RFBridgeSensorUpdateView")
        end = self.views.index("class RFBridgeSensorDeleteView", start)
        block = self.views[start:end]
        self.assertIn("model_sync_required =", block)
        self.assertIn('(\"type\", \"signature\", \"baseline\")', block)
        self.assertIn('"model_synchronized": model_sync_required', block)
        self.assertIn('{"status": "ok", "changed": False}', block)

    def test_unexpected_protected_failures_have_structured_json_boundary(self):
        boundary = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        for marker in (
            "configuration_update_failed",
            "correlation_id",
            "rollback_if_uncommitted",
            "except asyncio.CancelledError",
            "except Exception as err",
        ):
            self.assertIn(marker, boundary)

    def test_all_http_views_use_shared_configuration_boundary(self):
        python_sources = sorted(ROOT.glob("*.py")) + sorted((ROOT / "rf_bridge").glob("*.py"))
        direct_registrations = []
        for path in python_sources:
            source = path.read_text(encoding="utf-8")
            if "hass.http.register_view(" in source:
                direct_registrations.append(path.relative_to(ROOT).as_posix())
        self.assertEqual(direct_registrations, ["config_lock.py", "mobile_api.py"])
        mobile_api = (ROOT / "mobile_api.py").read_text(encoding="utf-8")
        # Home Assistant cancels a request whose sender leaves. A change must be finished.
        boundary = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        self.assertIn("    finish_requests(view_cls)\n    hass.http.register_view(view_or_cls)", boundary)
        self.assertEqual(mobile_api.count("http.register_view("), 1)
        self.assertIn("hass.http.register_view(finish_requests(view))", mobile_api)
        self.assertIn("class MobileWidgetStatusView(HomeAssistantView)", mobile_api)
        self.assertIn("class MobileWidgetChallengeView(HomeAssistantView)", mobile_api)
        self.assertIn("class MobileWidgetActionView(HomeAssistantView)", mobile_api)
        self.assertEqual(mobile_api.count("requires_auth = False"), 5)
        self.assertIn("widget_status(payload)", mobile_api)
        self.assertIn("widget_action_challenge(payload)", mobile_api)
        self.assertIn("async_widget_action(payload)", mobile_api)
        self.assertIn("register_config_lock_view(hass, view", (ROOT / "api.py").read_text(encoding="utf-8"))
        self.assertIn("register_config_lock_view(", self.views)

    def test_rf_frontend_preserves_draft_and_surfaces_safe_reference(self):
        api = (
            ROOT
            / "www/home_alarm/components/rf_bridge/api/rf-bridge-api.js"
        ).read_text(encoding="utf-8")
        detail = (
            ROOT
            / "www/home_alarm/components/rf_bridge/views/rf-bridge-sensor-detail.js"
        ).read_text(encoding="utf-8")
        controller = (
            ROOT
            / "www/home_alarm/components/rf_bridge/state/rf-bridge-controller.js"
        ).read_text(encoding="utf-8")
        self.assertIn("body.correlation_id", api)
        self.assertIn("Your changes were not applied", api)
        save_start = controller.index("async saveSensorMetadata")
        save_end = controller.index("async createManualSensor", save_start)
        save_block = controller[save_start:save_end]
        self.assertIn("throw error", save_block)
        self.assertNotIn("resetDrafts", save_block)
        self.assertIn("resetDrafts()", detail)

    def test_rf_operational_services_reject_untrusted_user_callers(self):
        services = (ROOT / "rf_bridge/services.py").read_text(encoding="utf-8")
        self.assertIn("def _protect_operational_service", services)
        self.assertIn("async_require_trusted_service_caller", services)
        self.assertIn("else _protect_operational_service(service_name, handler)", services)
    def test_frontend_only_advanced_mode_is_removed(self):
        combined = self.panel + self.controller + self.pairing
        self.assertNotIn("advancedMode", combined)
        self.assertNotIn("common.advancedMode", combined)
        self.assertIn('selectedView === "pairing"', self.panel)
        self.assertIn("local-disclosure", self.pairing)

    def test_import_state_is_cleared_only_after_success(self):
        apply_start = self.panel.index("async runImportApply()")
        apply_end = self.panel.index("buildImportPreviewRows", apply_start)
        apply_block = self.panel[apply_start:apply_end]
        success_call = apply_block.index("await this.controller.applyImport")
        clear_payload = apply_block.index("this.importPayload = null")
        catch_block = apply_block.index("catch")
        self.assertLess(success_call, clear_payload)
        self.assertLess(clear_payload, catch_block)

    def test_rf_modules_do_not_use_firefox_invalid_property_commas(self):
        rf_root = ROOT / "www/home_alarm/components/rf_bridge"
        invalid = []
        for path in rf_root.rglob("*.js"):
            source = path.read_text(encoding="utf-8")
            if re.search(r"(?m)^\s*,\s*[A-Za-z_$]", source):
                invalid.append(str(path.relative_to(ROOT)))
        self.assertEqual([], invalid)

    def test_all_rf_modules_parse_as_ecmascript_modules(self):
        rf_files = [ROOT / "www/home_alarm/components/rf_bridge.js"]
        rf_files.extend(
            sorted((ROOT / "www/home_alarm/components/rf_bridge").rglob("*.js"))
        )
        failures = []
        for path in rf_files:
            result = subprocess.run(
                ["node", "--input-type=module", "--check"],
                input=path.read_text(encoding="utf-8"),
                text=True,
                capture_output=True,
                check=False,
            )
            if result.returncode:
                failures.append(
                    f"{path.relative_to(ROOT)}: {result.stderr.strip()}"
                )
        self.assertEqual([], failures)

    def test_anomaly_review_uses_responsive_scroll_dialog(self):
        source = self.diagnostics
        for marker in (
            'role="dialog"',
            'aria-modal="true"',
            'class="dialog-body"',
            "overflow-y: auto",
            "overflow-x: hidden",
            "max-height: min(860px, calc(100dvh - 32px))",
            ".anomaly-dialog.mobile",
            "height: 100dvh",
            "renderAnomalyRow",
        ):
            self.assertIn(marker, source)
        self.assertIn("this.anomalyDialogOpen = false", source)


if __name__ == "__main__":
    unittest.main()
