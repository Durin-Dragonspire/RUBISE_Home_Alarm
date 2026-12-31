from __future__ import annotations

import ast
import asyncio
import pathlib
import types
import unittest

from private_files import private


ROOT = (pathlib.Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class Html5NotificationLifecycleTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        cls.api = (ROOT / "api.py").read_text(encoding="utf-8")
        cls.devices = (ROOT / "www/home_alarm/components/devices.js").read_text(encoding="utf-8")

    def test_runtime_health_is_not_persisted_as_html5_availability(self):
        self.assertIn('dev.pop("available", None)', self.notifications)
        self.assertIn('dev.pop("availability_reason", None)', self.notifications)
        self.assertIn("notification_target_runtime_payload", self.notifications)

    def test_unknown_notify_state_does_not_deadlock_first_delivery(self):
        targets = (ROOT / "notification_targets.py").read_text(encoding="utf-8")
        self.assertIn("notify_entity_state_is_targetable(state)", self.notifications)
        self.assertIn('!= "unavailable"', targets)
        self.assertNotIn(
            '_HTML5_UNAVAILABLE_STATES = {"unavailable", "unknown"}',
            self.notifications,
        )

    def test_test_delivery_reports_real_transport_failure_and_requires_enablement(self):
        self.assertIn("propagate_target_errors: bool = False", self.notifications)
        self.assertIn("propagate_target_errors=True", self.api)
        self.assertIn("notification_test_send_failed", self.api)
        self.assertIn("!available || dev.enabled !== true", self.devices)
        self.assertIn("runtime.status !== \"available\" || dialog.dev?.enabled !== true", self.devices)

    def test_test_delivery_distinguishes_transport_acceptance_from_browser_receipt(self):
        self.assertIn("delivery_reports: dict[str, dict] | None = None", self.notifications)
        self.assertIn('"browser_confirmed": browser_confirmed', self.api)
        self.assertIn("receipt_confirmed_late", self.api)
        self.assertIn("feedback.testConfirmed", self.devices)
        self.assertIn("feedback.testUnconfirmed", self.devices)

    def test_expired_send_cannot_be_reclassified_available_during_ha_state_lag(self):
        marker = 'elif str(dev.get("last_delivery_failure_reason") or "") == "subscription_expired" and not bool((workflow or {}).get("allow_expired_probe")):'
        self.assertIn(marker, self.notifications)

    def test_registration_ready_allows_one_same_entity_recovery_probe(self):
        self.assertIn('"allow_expired_probe": True', self.notifications)
        self.assertIn('not bool((workflow or {}).get("allow_expired_probe"))', self.notifications)
        self.assertIn('_html5_workflow_store(hass).pop(device_id, None)', self.notifications)
        self.assertIn('workflow["status"] = "probe_ready"', self.notifications)
        self.assertIn('dev.pop("last_delivery_failure_reason", None)', self.notifications)
    def test_structured_api_errors_are_not_rendered_as_object_object(self):
        self.assertIn("_apiErrorMessage(error, fallback)", self.devices)
        self.assertIn("formatLocalizedApiError", self.devices)
        self.assertNotIn("JSON.stringify(value ?? error)", self.devices)
    def test_documentation_covers_initial_unknown_state_and_safe_enablement(self):
        docs = private("docs/panels/notifications.md").read_text(encoding="utf-8")
        self.assertIn("HA state `unknown`", docs)
        self.assertIn("initial state as targetable", docs)
        self.assertIn("disabled by default as a routing safety measure", docs)

    def test_lifecycle_distinguishes_expiry_removal_and_replacement(self):
        for status in (
            "subscription_expired",
            "registration_removed",
            "pending_reload",
            "replacement_available",
        ):
            self.assertIn(status, self.notifications)
            self.assertIn(status, self.devices)
        self.assertIn("expired_registration_no_longer_available", self.notifications)

    def test_expired_channel_detection_accepts_real_service_shapes(self):
        for marker in (
            "channel_expired",
            "subscription_expired",
            "notification_channel_expired",
            '"410"',
        ):
            self.assertIn(marker, self.notifications)
        self.assertIn("_is_html5_subscription_expired_error(exc)", self.notifications)

    def test_replacement_preserves_stable_target_and_rejects_duplicates(self):
        self.assertIn('target["entity_id"] = replacement_entity_id', self.notifications)
        self.assertIn("replacement_html5_entity_already_in_use", self.notifications)
        self.assertIn("devices.notificationDevices.html5.repair.preserveReferences", self.devices)

    def test_recovery_workflow_is_registered_and_has_manual_fallback(self):
        self.assertIn("AlarmHtml5NotificationRegistrationReadyView", self.api)
        self.assertIn("async_mark_html5_registration_ready", self.notifications)
        self.assertIn("devices.notificationDevices.html5.actions.registrationReady", self.devices)
        self.assertIn("devices.notificationDevices.html5.feedback.reloadUnavailable", self.devices)
        self.assertIn("Settings > Devices & services > HTML5 Push Notifications", self.notifications)

    def test_every_repair_and_test_button_calls_its_backend_contract(self):
        for endpoint in ("registration_ready", "recheck", "reload", "replace"):
            self.assertIn(f'_runHtml5Recovery("{endpoint}"', self.devices)
        self.assertIn('_testHtml5Target(dialog.deviceId)', self.devices)
        self.assertIn('"home_alarm/notifications/test_device"', self.devices)
        for view in (
            "AlarmHtml5NotificationRegistrationReadyView",
            "AlarmHtml5NotificationRecheckView",
            "AlarmHtml5NotificationReloadView",
            "AlarmHtml5NotificationReplaceView",
            "AlarmNotificationDeviceTestView",
        ):
            self.assertIn(view, self.api)
    def test_reconciliation_task_is_awaited_during_teardown(self):
        self.assertIn("html5_task = self._html5_reconcile_task", self.notifications)
        self.assertIn("await html5_task", self.notifications)

    def test_reconciliation_coroutine_is_closed_when_task_creation_fails(self):
        self.assertIn("coro = _reconcile()", self.notifications)
        self.assertIn("coro.close()", self.notifications)
        self.assertIn(
            "HTML5 target reconciliation task creation failed",
            self.notifications,
        )

    def test_documentation_is_explicit_about_privacy_and_physical_verification(self):
        docs = private("docs/panels/notifications.md").read_text(encoding="utf-8")
        self.assertIn("stable RUBISE target", docs)
        self.assertIn("physically appeared", docs)
        self.assertIn("encryption keys", docs)

    def test_notify_service_changes_recheck_stored_target_availability(self):
        # Legacy notify targets store "available" from the services present
        # at discovery time. A notify service that registers after RUBISE
        # starts must re-run discovery, or Overview reports 0 reachable.
        setup_block = self.notifications[
            self.notifications.index("async def _async_setup_locked"):
            self.notifications.index("async def async_teardown")
        ]
        self.assertIn('("service_registered", self._on_notify_service_changed)', setup_block)
        self.assertIn('("service_removed", self._on_notify_service_changed)', setup_block)

        tree = ast.parse(self.notifications)
        handler = next(
            node for node in ast.walk(tree)
            if isinstance(node, ast.AsyncFunctionDef) and node.name == "_on_notify_service_changed"
        )
        namespace = {"Event": object}
        exec(compile(ast.Module(body=[handler], type_ignores=[]), "notifications.py", "exec"), namespace)
        calls = []
        manager = types.SimpleNamespace(async_schedule_html5_reconciliation=lambda: calls.append(1))
        for domain in ("notify", "light", None, "notify"):
            event = types.SimpleNamespace(data={"domain": domain, "service": "ana_phone"} if domain else None)
            asyncio.run(namespace["_on_notify_service_changed"](manager, event))
        self.assertEqual(len(calls), 2)

    def test_html5_callbacks_use_event_entities_not_deprecated_bus_listeners(self):
        setup_block = self.notifications[
            self.notifications.index("async def _async_setup_locked"):
            self.notifications.index("async def async_teardown")
        ]
        for event_type in (
            "html5_notification.received",
            "html5_notification.clicked",
            "html5_notification.closed",
        ):
            self.assertNotIn(event_type, setup_block)
        self.assertIn('("state_changed", self._on_notification_entity_state_changed)', setup_block)
        self.assertIn("_html5_event_entity_targets", self.notifications)
        self.assertIn('data.pop("event_type", "")', self.notifications)
        self.assertIn("html5_event_entity.", self.notifications)
        docs = private("docs/panels/notifications.md").read_text(encoding="utf-8")
        self.assertIn("does not subscribe to the deprecated", docs)


if __name__ == "__main__":
    unittest.main()
