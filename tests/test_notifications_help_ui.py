"""Static regression coverage for the Notifications contextual Help surface."""

from __future__ import annotations

import re
import unittest
from pathlib import Path
from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
NOTIFICATIONS = ROOT / "www" / "home_alarm" / "components" / "notifications.js"
HELP = ROOT / "www" / "home_alarm" / "components" / "notification_help.js"
ENGLISH = ROOT / "www" / "home_alarm" / "i18n" / "en.js"


class NotificationsHelpUiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.notifications = NOTIFICATIONS.read_text(encoding="utf-8")
        cls.help = HELP.read_text(encoding="utf-8")
        cls.english = ENGLISH.read_text(encoding="utf-8")

    def test_help_is_last_tab_and_lazy_loaded(self) -> None:
        history = self.notifications.index('{ id: "history"')
        help_tab = self.notifications.index('{ id: "help"')
        self.assertGreater(help_tab, history)
        self.assertIn('await import("./notification_help.js?v=', self.notifications)
        self.assertNotIn('import "./notification_help.js', self.notifications)

    def test_context_links_cover_configuration_sections(self) -> None:
        for section in (
            "general", "devices", "groups", "rules", "escalation",
            "actionable", "messageEditor", "history",
        ):
            self.assertRegex(
                self.notifications,
                rf"{re.escape(section)}:\s*\"[A-Za-z]+\"",
            )
        self.assertIn('this._openSection("help", target)', self.notifications)

    def test_help_failure_is_isolated(self) -> None:
        self.assertIn('this._helpError = err?.message', self.notifications)
        self.assertIn('notificationsHelp.deliveryUnaffected', self.notifications)
        self.assertIn('sectionRenderers', self.notifications)

    def test_help_is_responsive_and_accessible(self) -> None:
        self.assertIn('@media (max-width: 720px)', self.help)
        self.assertIn('overflow-wrap: anywhere', self.help)
        self.assertIn('grid-template-columns: minmax(0, 1fr)', self.help)
        self.assertIn('aria-expanded=', self.help)
        self.assertIn('aria-controls=', self.help)
        self.assertIn('aria-label=', self.help)
        self.assertIn('HELP_SECTIONS.map', self.help)

    def test_help_covers_complete_notification_model(self) -> None:
        for section in (
            "quickSetup", "devices", "transports", "groups", "rules", "reminders",
            "escalation", "actionable", "editor", "history", "testing",
            "troubleshooting", "security",
        ):
            self.assertIn(f'"{section}"', self.help)
        for phrase in (
            "Entry delay is only a pre-trigger warning",
            "Home Assistant acceptance proves only",
            "Durable PIN-protected actions",
            "Still-triggered reminders report",
            "Capability-aware delivery",
            "Home Assistant HTML5 push",
            "bounded, versioned notification envelope",
        ):
            self.assertIn(phrase, self.english)
        self.assertIn("mdi:transit-connection-variant", self.help)

    def test_help_uses_safe_runtime_registry_metadata(self) -> None:
        self.assertIn('home_alarm/notification_templates', self.notifications)
        for field in ("event_types", "delivery_behaviors", "receipt_policies"):
            self.assertIn(field, self.notifications)
        self.assertNotIn("notify_service_snapshot", self.help)
        self.assertNotIn("webhook", self.help.lower())

    def test_html5_help_and_message_editor_use_existing_interfaces(self) -> None:
        self.assertIn('notificationsHelp.content.html5TransportBody', self.notifications)
        self.assertNotIn('notificationsHelp.content.transportHtml5Body', self.notifications)
        self.assertIn('this._targetType(previewTargetId, previewTarget)', self.notifications)
        self.assertNotIn('this._notificationTargetType(previewTarget', self.notifications)

    def test_documentation_points_to_help(self) -> None:
        for relative in (
            "docs/panels/notifications.md", "docs/troubleshooting.md",
            "docs/panels/sensor-alerts.md", "docs/panels/sos.md",
        ):
            text = private(relative).read_text(encoding="utf-8")
            self.assertIn("Notifications → Help", text)


if __name__ == "__main__":
    unittest.main()
