import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
DEVICES_JS = ROOT / "www" / "home_alarm" / "components" / "devices.js"
NOTIFICATIONS_JS = ROOT / "www" / "home_alarm" / "components" / "notifications.js"
SENSOR_ALERTS_JS = ROOT / "www" / "home_alarm" / "components" / "sensor_alerts.js"
RECIPES_JS = ROOT / "www" / "home_alarm" / "components" / "recipes.js"
API_PY = ROOT / "api.py"
NOTIFICATIONS_PY = ROOT / "notifications.py"


class NotificationDeviceRemovalUiTests(unittest.TestCase):
    def test_confirmation_reversible_removal_and_authoritative_callbacks(self):
        source = DEVICES_JS.read_text(encoding="utf-8")
        self.assertIn('_loadNotificationLifecyclePreview("exclude"', source)
        self.assertIn('_loadNotificationLifecyclePreview("restore"', source)
        self.assertIn("immediate: true", source)
        self.assertIn("flushNow: true", source)
        self.assertIn("onSuccess:", source)
        self.assertIn("onError:", source)
        self.assertIn("_renderNotificationRemoveDialog", source)
        self.assertIn('role="alertdialog"', source)
        self.assertIn('aria-labelledby="notification-remove-title"', source)
        self.assertIn("lifecycle.dialog.homeAssistant", source)
        self.assertIn("lifecycle.dialog.discovery", source)
        self.assertIn("lifecycle.dialog.restore", source)


    def test_preview_blocks_confirmation_until_dependency_scan_succeeds(self):
        source = DEVICES_JS.read_text(encoding="utf-8")
        self.assertIn('home_alarm/notifications/device_lifecycle/preview', source)
        self.assertIn('dialog.previewError', source)
        self.assertIn('!dialog.preview', source)
        self.assertIn('_renderNotificationRestoreDialog', source)
        api = API_PY.read_text(encoding="utf-8")
        self.assertIn('class AlarmNotificationDeviceLifecyclePreviewView', api)
        self.assertIn('preview_notification_target_lifecycle(', api)
        self.assertIn('register(AlarmNotificationDeviceLifecyclePreviewView, protect=False)', api)
        self.assertIn('_require_admin_session(request)', api)

    def test_sensor_alerts_show_all_dependency_lifecycle_sections(self):
        source = SENSOR_ALERTS_JS.read_text(encoding="utf-8")
        for state in ("enabled", "temporarily_suspended", "user_disabled", "needs_attention"):
            self.assertIn(state, source)
        self.assertIn('dependency_suspension', source)
        self.assertIn('requires_manual_retarget', source)
        self.assertIn('sensorAlerts.lifecycle.openDevices', source)

    def test_affected_configuration_surfaces_show_dependency_health_warnings(self):
        sos = (ROOT / "www" / "home_alarm" / "components" / "sos.js").read_text(encoding="utf-8")
        for source in (NOTIFICATIONS_JS.read_text(encoding="utf-8"), sos, RECIPES_JS.read_text(encoding="utf-8")):
            self.assertIn('notificationDependencyHealth', source)
            self.assertIn('exclusion_recovery', source)
            self.assertIn('navigate-tab', source)
    def test_every_active_target_row_is_removable_and_excluded_targets_are_separate(self):
        source = DEVICES_JS.read_text(encoding="utf-8")
        self.assertIn('const active = entries.filter(([, dev]) => dev?.lifecycle_state !== "excluded")', source)
        self.assertIn('const excluded = entries.filter(([, dev]) => dev?.lifecycle_state === "excluded")', source)
        self.assertGreaterEqual(source.count("{ removable: true }"), 3)
        self.assertIn("lifecycle.removedTitle", source)
        self.assertIn("lifecycle.removedDescription", source)
        self.assertIn("lifecycle.feedback.removed", source)
        self.assertIn("detached_references", source)

    def test_permanent_cleanup_is_confirmed_and_suppresses_rediscovery(self):
        source = DEVICES_JS.read_text(encoding="utf-8")
        self.assertIn('_loadNotificationLifecyclePreview("purge"', source)
        self.assertIn("_renderNotificationPurgeDialog", source)
        self.assertIn('aria-labelledby="notification-purge-title"', source)
        self.assertIn("lifecycle.purgeDialog.suppression", source)
        self.assertIn("actions.deletePermanently", source)
        api = API_PY.read_text(encoding="utf-8")
        self.assertIn('action in {"purge", "delete_permanently"}', api)
        self.assertIn("purge_notification_target(", api)
        notifications = NOTIFICATIONS_PY.read_text(encoding="utf-8")
        self.assertIn("notification_target_is_tombstoned", notifications)
    def test_removed_targets_are_hidden_from_all_frontend_route_selectors(self):
        for path in (NOTIFICATIONS_JS, SENSOR_ALERTS_JS, RECIPES_JS):
            with self.subTest(path=path.name):
                source = path.read_text(encoding="utf-8")
                self.assertIn('lifecycle_state !== "excluded"', source)

    def test_all_catalogs_expose_accessible_lifecycle_copy(self):
        catalogs = [
            path for path in (ROOT / "www" / "home_alarm" / "i18n").glob("*.js")
            if path.name not in {"index.js", "registry.js"}
        ]
        self.assertEqual(len(catalogs), 37)
        for path in catalogs:
            with self.subTest(path=path.name):
                source = path.read_text(encoding="utf-8")
                self.assertIn('"removeFromRubise"', source)
                self.assertIn('"restore"', source)
                self.assertIn('"removedTitle"', source)
                self.assertIn('"homeAssistant"', source)


    def test_discovery_and_dispatch_share_the_active_target_contract(self):
        source = NOTIFICATIONS_PY.read_text(encoding="utf-8")
        self.assertIn("if not notification_target_is_active(dev):", source)
        self.assertIn("configured_html5_entities.add", source)
        self.assertIn("if isinstance(target, dict) and not notification_target_is_active(target):", source)
        self.assertIn("if not notification_target_is_enabled(dev):", source)
        self.assertIn('"excluded": sum(', source)
        self.assertIn("notification_target_inactive_reason(dev)", source)
    def test_api_mutation_keeps_transaction_lock_guards_and_audit_identity(self):
        source = API_PY.read_text(encoding="utf-8")
        self.assertIn('async with config_lock_transaction(request, storage)', source)
        self.assertIn('admin_err = _require_admin_session(request)', source)
        self.assertIn('"code": "stale_config_revision"', source)
        self.assertIn('request["home_alarm_config_transaction"]', source)
        self.assertIn('action in {"remove", "exclude"}', source)
        self.assertIn('operation_result = restore_notification_target(', source)
        self.assertIn('return "excluded"', source)
        self.assertIn('return "restored"', source)
        self.assertIn('target_id = data.get("device_id")', source)
        self.assertIn('async_reconcile_notification_target_lifecycle', source)

if __name__ == "__main__":
    unittest.main()
