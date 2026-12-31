from pathlib import Path
import subprocess
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class SystemPanelOrganizationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.system = (ROOT / "www/home_alarm/components/system.js").read_text(encoding="utf-8")
        cls.rf_panel = (ROOT / "www/home_alarm/components/rf_bridge.js").read_text(encoding="utf-8")
        cls.rf_shell = (ROOT / "www/home_alarm/components/rf_bridge/components/rf-bridge-shell.js").read_text(encoding="utf-8")
        cls.rf_settings = (ROOT / "www/home_alarm/components/rf_bridge/views/rf-bridge-settings-view.js").read_text(encoding="utf-8")
        cls.panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")

    def test_system_has_four_user_intent_areas(self):
        for area in ("interface", "activity", "security", "diagnostics"):
            self.assertIn(f'data-area=${{area.id}}', self.system)
        self.assertIn("_renderSystemArea()", self.system)
        self.assertIn("max-width: 1280px", self.system)

    def test_system_area_ownership_is_explicit(self):
        start = self.system.index("_renderSystemArea()")
        end = self.system.index("render()", start)
        block = self.system[start:end]
        for renderer in (
            "_renderActivityCoalescing()",
            "_renderExternalPlatforms()",
            "_renderConfigLock()",
            "_renderBackupRestore()",
            "_renderStorageHealth()",
            "_renderAuditLog()",
            "_renderGuidedSetup()",
            "_renderDeviceCapabilities()",
            "_renderInfo()",
            "_renderStats()",
        ):
            self.assertIn(renderer, block)
        self.assertNotIn("_renderRFBridgeSettings()", block)
        self.assertNotIn("_renderMQTTShortcut()", block)
        self.assertNotIn("_openAlarmCard", block)

    def test_rf_bridge_owns_integrated_only_settings(self):
        self.assertIn('{ id: "settings"', self.rf_shell)
        self.assertIn('selectedView === "settings"', self.rf_panel)
        self.assertIn('section: "rf_bridge_settings"', self.rf_settings)
        for key in (
            "enabled",
            "emit_compat_events",
            "create_binary_sensors",
            "pairing_window_seconds",
            "pairing_safety_window_enabled",
            "pairing_safety_window_sec",
            "max_stored_bursts",
        ):
            self.assertIn(key, self.rf_settings)
        self.assertNotIn("consume_external_rf_bridge_events", self.rf_settings)
        self.assertNotIn("compat_runtime_active", self.rf_settings)

    def test_storage_health_uses_actionable_issue_cards(self):
        self.assertIn("_renderStorageIssue", self.system)
        self.assertIn("system.storageHealth.guidance", self.system)
        self.assertIn("storage-health-issue-action", self.system)
        self.assertNotIn('errors.join(" · ")', self.system)

    def test_cache_versions_include_reorganized_components(self):
        self.assertIn('./components/system.js?v=86', self.panel)
        self.assertIn('./components/rf_bridge.js?v=52', self.panel)

    def test_panel_visibility_settings_match_navigation_order(self):
        notifications = self.system.index('{ id: "notifications"')
        devices = self.system.index('{ id: "devices"')
        recipes = self.system.index('{ id: "recipes"')
        self.assertLess(notifications, devices)
        self.assertLess(devices, recipes)

    def test_changed_frontend_modules_parse(self):
        paths = (
            ROOT / "www/home_alarm/components/system.js",
            ROOT / "www/home_alarm/components/rf_bridge.js",
            ROOT / "www/home_alarm/components/rf_bridge/components/rf-bridge-shell.js",
            ROOT / "www/home_alarm/components/rf_bridge/views/rf-bridge-settings-view.js",
        )
        failures = []
        for path in paths:
            result = subprocess.run(
                ["node", "--input-type=module", "--check"],
                input=path.read_text(encoding="utf-8"),
                text=True,
                encoding="utf-8",
                capture_output=True,
                check=False,
            )
            if result.returncode:
                failures.append(f"{path.relative_to(ROOT)}: {result.stderr.strip()}")
        self.assertEqual([], failures)

    def test_async_system_results_are_connection_and_generation_bound(self):
        self.assertIn("_viewRequestIsCurrent(generation, connection)", self.system)
        self.assertIn("this._viewGeneration += 1", self.system)
        for request_id in ("_backupStatusRequestId", "_storageHealthRequestId", "_auditRequestId"):
            self.assertIn(request_id, self.system)
        self.assertIn("this._backupBusy = false", self.system)
        self.assertIn("this._fingerprintVaultBusy = false", self.system)

    def test_system_actions_require_explicit_success(self):
        self.assertIn("result?.ok !== true", self.system)
        self.assertIn('"partial_failure", "outcome_unknown", "unavailable"', self.system)
        self.assertIn('if (result?.result !== "ok")', self.system)
        self.assertIn("if (this._backupBusy) return;", self.system)


if __name__ == "__main__":
    unittest.main()

