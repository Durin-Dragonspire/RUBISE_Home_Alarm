from __future__ import annotations

import re
import unittest
from pathlib import Path
from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www" / "home_alarm" / "components"
DEVICES = (COMPONENTS / "devices.js").read_text(encoding="utf-8")
HELP = (COMPONENTS / "context_help_dialog.js").read_text(encoding="utf-8")
ENGLISH = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
PANEL_PY = (ROOT / "panel.py").read_text(encoding="utf-8")
API = (ROOT / "api.py").read_text(encoding="utf-8")
CAPABILITIES = (ROOT / "device_capabilities.py").read_text(encoding="utf-8")


class DevicesContextualHelpUiTests(unittest.TestCase):
    def test_sensor_binding_closes_on_save_and_reopens_on_rejection(self):
        bind = DEVICES.split("_saveBind()", 1)[1].split(
            "// ── Action target registration", 1
        )[0]
        self.assertEqual(2, bind.count("submitDialogMutation({"))
        self.assertIn("const close = () => { this._closeBind(); };", bind)
        close_bind = DEVICES.split("  _closeBind() {", 1)[1].split("  _bindFailed(", 1)[0]
        self.assertIn("this._saving = false", close_bind)
        self.assertIn("this._bindFailed(error);", bind.split("const reopen", 1)[1])
        self.assertIn("bindForm: { ...this._bindForm }", bind)
        self.assertEqual(2, bind.count("dispatch: ({ onError, onDiscard }) =>"))
        self.assertEqual(2, bind.count("onDiscard: () => { this._saving = false; }"))
        self.assertNotIn("onSuccess: () => this._closeBind()", bind)

    def test_help_action_is_ordered_after_views_and_before_refresh(self):
        self.assertIn('import "./context_help_dialog.js?v=16"', DEVICES)
        self.assertIn('import "./context_help_button.js?v=6"', DEVICES)
        notification_index = DEVICES.index('class="nav-btn ${this._section === "mobile"')
        help_index = DEVICES.index('<rubise-context-help-button label=${t("help.devices.openAria")}')
        refresh_index = DEVICES.index('t("common.refresh")', help_index)
        self.assertLess(notification_index, help_index)
        self.assertLess(help_index, refresh_index)
        self.assertIn('<rubise-context-help-button label=${t("help.devices.openAria")}', DEVICES)
        self.assertNotIn('class="nav-btn help-btn"', DEVICES)

    def test_notification_devices_is_the_first_default_view(self):
        self.assertIn('this._section         = "mobile";', DEVICES)
        notification_index = DEVICES.index('class="nav-btn ${this._section === "mobile"')
        sensors_index = DEVICES.index('class="nav-btn ${this._section === "inputs"')
        self.assertLess(notification_index, sensors_index)

    def test_help_opens_at_the_active_devices_topic(self):
        for mapping in (
            'inputs: "alarmSensors"',
            'outputs: "alarmActions"',
            'events: "eventSources"',
            'mobile: "notificationDevices"',
        ):
            self.assertIn(mapping, DEVICES)
        self.assertIn('section=${this._section === "cameras" ? "cameras" : "devices"}', DEVICES)
        self.assertIn('.initialTopic=${this._helpTopic}', DEVICES)
        self.assertIn('@context-help-local=${this._handleDevicesHelpLocal}', DEVICES)
        self.assertIn('window.scrollTo({ top: scrollY, behavior: "auto" })', DEVICES)
        self.assertIn('target?.focus?.()', DEVICES)

    def test_complete_devices_reference_is_registered(self):
        required = (
            "overview", "discovery", "compatibility", "alarmSensors",
            "alarmActions", "eventSources", "notificationDevices",
            "manualFallbacks", "customEvents", "unsupportedData",
            "statesTesting", "examples", "edgeCases", "safeTesting",
            "troubleshooting", "limits",
        )
        for section in required:
            self.assertIn(f'"{section}"', HELP)
            self.assertIn(f'"{section}": {{', ENGLISH)

    def test_backend_compatibility_contract_is_reflected_in_help(self):
        for device_class in (
            "door", "opening", "motion", "window", "garage_door",
            "occupancy", "smoke", "moisture", "vibration", "gas",
            "carbon_monoxide", "tamper", "lock", "sound", "problem",
            "safety", "battery",
        ):
            self.assertIn(f'"{device_class}"', API)
        for domain in (
            "light", "switch", "siren", "script", "scene", "lock",
            "cover", "fan", "input_boolean", "button", "media_player",
        ):
            self.assertIn(f'"{domain}"', CAPABILITIES)
        for copy in (
            "Automatic action discovery lists light, switch, button, select, number, script, scene, and siren entities.",
            "The capability registry can additionally model lock, cover, fan, input_boolean, and media_player targets",
            "Home Assistant accepting a notify service call does not prove that a phone displayed or a person read the message.",
            "The Test action can call the real Home Assistant service.",
            "Threshold helper or template binary sensor",
        ):
            self.assertIn(copy, ENGLISH)

    def test_dialog_is_read_only_accessible_responsive_and_save_safe(self):
        for needle in (
            'role="dialog"', 'aria-modal="true"', 'event.key === "Escape"',
            "overflow-y: auto", "overflow-x: hidden", "@media (max-width: 720px)",
        ):
            self.assertIn(needle, HELP)
        self.assertIn("[role='dialog']", PANEL)
        self.assertIn("this read-only guide never saves, tests, or controls a device", ENGLISH)

    def test_related_navigation_and_safe_snapshot_are_present(self):
        for needle in (
            'local: "inputs"', 'local: "outputs"', 'local: "events"',
            'local: "mobile"', 'tab: "sensors"', 'tab: "sensor_alerts"',
            'tab: "recipes"', 'tab: "notifications"', 'tab: "mqtt_manager"',
            'tab: "rf_bridge"', 'tab: "esphome_manager"',
            "help.devices.snapshot.inputs", "help.devices.snapshot.outputs",
            "help.devices.snapshot.events", "help.devices.snapshot.notifications",
        ):
            self.assertIn(needle, HELP)

    def test_cache_versions_and_documentation_are_current(self):
        self.assertIn('devices.js?v=115', PANEL)
        self.assertIn('panel.js?v=493', PANEL_PY)
        notifications_pos = PANEL.index('{ id: "notifications",  labelKey: "tabs.notifications"')
        devices_pos = PANEL.index('{ id: "devices",        labelKey: "tabs.devices"')
        recipes_pos = PANEL.index('{ id: "recipes",        labelKey: "tabs.recipes"')
        self.assertLess(notifications_pos, devices_pos)
        self.assertLess(devices_pos, recipes_pos)
        for path in (
            "docs/panels/devices.md",
            "docs/manual.md",
            "docs/panels/sensors.md",
            "docs/panels/notifications.md",
            "docs/reference/events.md",
            "docs/troubleshooting.md",
        ):
            source = private(path).read_text(encoding="utf-8")
            self.assertIn("Devices", source)

    def test_custom_event_target_uses_validated_canonical_save_contract(self):
        for needle in (
            'action: "upsert_event_output"',
            'target_type: "event_output"',
            'event_output_mode: f.event_output_mode || "routed_target"',
            'payload_preset: f.payload_preset || "standard"',
            '?disabled=${!validation.valid || this._saving}',
            'submitDialogMutation({',
            '_mintEventOutputId()',
            'if (this._saving) return;',
            'if (!eventType) return { valid: false, error: (this.t || (k => k))("devices.errors.eventTypeRequired") }',
            '"recipes.validation.invalidJson"',
            'if (typeof deviceId !== "string")',
            '@click=${() => this._openCustomNotificationEvent()}',
        ):
            self.assertIn(needle, DEVICES)
        for key in (
            '"target_type"', '"event_output_mode"', '"output_mode"',
            '"payload_preset"', '"custom_fields"', '"custom_payload"',
        ):
            self.assertIn(key, API)
        self.assertIn('"routed": "routed_target"', API)
        self.assertIn('"mirror": "notification_mirror"', API)
        self.assertIn('return _error("invalid_notification_target_id", 400)', API)

    def test_notification_targets_have_stable_edit_and_remove_actions(self):
        for needle in (
            'this._openCustomNotificationEvent(deviceId, dev)',
            'if (!this.hass || this._removingNotificationDevices.has(deviceId)) return;',
            '_loadNotificationLifecyclePreview("exclude", deviceId, dev, "_notificationRemoveDialog")',
            '_loadNotificationLifecyclePreview("exclude"',
            '_loadNotificationLifecyclePreview("restore"',
            '?disabled=${removing}',
            '${removing ? `${t("common.loading")}...`',
        ):
            self.assertIn(needle, DEVICES)

    def test_html5_help_uses_the_catalogued_key(self):
        self.assertNotIn('notificationsHelp.content.html5TransportBody', DEVICES)
        help_source = (ROOT / 'www' / 'home_alarm' / 'components' / 'notification_help.js').read_text(encoding='utf-8')
        self.assertIn('html5TransportBody', help_source)
        self.assertNotIn('notificationsHelp.content.transportHtml5Body', DEVICES)


if __name__ == "__main__":
    unittest.main()
