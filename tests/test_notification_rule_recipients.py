"""Rules that resolve to nobody are reported before an event is silently skipped."""
from __future__ import annotations

import ast
import copy
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_notifications_module():
    package_name = "_home_alarm_rule_recipients_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_event = types.ModuleType("homeassistant.helpers.event")
    helpers_storage = types.ModuleType("homeassistant.helpers.storage")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class HomeAssistant:
        pass

    class Event:
        pass

    class Context:
        def __init__(self, user_id=None):
            self.user_id = user_id

    class Store:
        def __init__(self, hass, version, key, **kwargs):
            self.data = None

        async def async_load(self):
            return copy.deepcopy(self.data)

        async def async_save(self, data):
            self.data = data

    core.HomeAssistant = HomeAssistant
    core.Event = Event
    core.Context = Context
    helpers_event.async_track_state_change_event = lambda *args, **kwargs: (lambda: None)
    helpers_event.async_track_time_interval = lambda *args, **kwargs: (lambda: None)
    helpers_storage.Store = Store
    dt.utcnow = lambda: datetime.now(timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    util.dt = dt
    homeassistant.core = core
    homeassistant.helpers = helpers
    homeassistant.util = util
    for name, module in {
        "homeassistant": homeassistant,
        "homeassistant.core": core,
        "homeassistant.helpers": helpers,
        "homeassistant.helpers.event": helpers_event,
        "homeassistant.helpers.storage": helpers_storage,
        "homeassistant.util": util,
        "homeassistant.util.dt": dt,
    }.items():
        sys.modules[name] = module

    spec = importlib.util.spec_from_file_location(f"{package_name}.notifications", ROOT / "notifications.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.notifications"] = module
    spec.loader.exec_module(module)
    return module


notifications = _load_notifications_module()


class FakeStorage:
    def __init__(self, data):
        self.data = data

    def find_user_by_id(self, user_id):
        return next((user for user in self.data.get("users", []) if user.get("id") == user_id), None)


def _storage(*, role="admin", groups=None, assigned="u1", enabled=True):
    return FakeStorage({
        "users": [{"id": "u1", "name": "Owner", "role": role, "enabled": True}],
        "notifications": {
            "enabled": True,
            "devices": {
                "mobile_app_pixel_9": {
                    "enabled": enabled,
                    "target_type": "mobile_app",
                    "service": "notify.mobile_app_pixel_9",
                    "rubise_assigned_user_id": assigned,
                },
            },
            "groups": groups if groups is not None else {"security_admin": []},
            "rules": {
                "alarm_armed": {"enabled": True, "target": {"groups": ["security_admin"], "devices": []}},
                "alarm_disarmed": {"enabled": True, "target": {"groups": ["security_admin"], "devices": []}},
            },
        },
    })


class RuleRecipientTests(unittest.TestCase):
    check = staticmethod(notifications.notification_rules_without_recipients)

    def test_empty_security_admin_is_reported_once_the_household_has_a_phone(self):
        # Only the administrator has no phone, so these alerts really reach nobody.
        self.assertEqual(self.check(_storage(role="user")), ["alarm_armed", "alarm_disarmed", "sensor_anomaly"])

    def test_configured_group_with_no_remaining_recipient_is_reported(self):
        storage = _storage(role="user", groups={"security_admin": ["removed_phone"]})
        self.assertEqual(self.check(storage), ["alarm_armed", "alarm_disarmed", "sensor_anomaly"])

    def test_alarm_and_sos_routes_to_empty_security_admin_still_warn(self):
        storage = _storage(role="user")
        for rule_name in ("alarm_triggered", "entry_delay_started", "sos_triggered"):
            storage.data["notifications"]["rules"][rule_name] = {
                "enabled": True, "target": {"groups": ["security_admin"], "devices": []},
            }
        self.assertLessEqual({"alarm_triggered", "entry_delay_started", "sos_triggered"}, set(self.check(storage)))
        storage.data["notifications"]["devices"] = {}
        self.assertEqual(self.check(storage), ["alarm_triggered", "entry_delay_started", "sos_triggered"])

    def test_admin_assignment_is_the_virtual_fallback(self):
        self.assertEqual(self.check(_storage(role="admin")), [])

    def test_explicit_group_member_counts(self):
        storage = _storage(role="user", groups={"security_admin": ["mobile_app_pixel_9"]})
        self.assertEqual(self.check(storage), [])

    def test_all_group_and_disabled_rules(self):
        storage = _storage(role="user")
        rules = storage.data["notifications"]["rules"]
        rules["alarm_armed"]["target"]["groups"] = ["all"]
        rules["alarm_disarmed"]["enabled"] = False
        rules["sensor_anomaly"] = {"enabled": False, "target": {"groups": ["security_admin"], "devices": []}}
        self.assertEqual(self.check(storage), [])

    def test_disabled_assigned_admin_phone_is_a_broken_route(self):
        self.assertEqual(
            self.check(_storage(role="admin", enabled=False)),
            ["alarm_armed", "alarm_disarmed", "sensor_anomaly"],
        )

    def test_no_enabled_device_with_only_unused_builtin_routes_is_quiet(self):
        self.assertEqual(self.check(_storage(role="user", enabled=False)), [])

    def test_explicit_target_or_custom_group_is_checked_without_enabled_devices(self):
        storage = _storage(role="user", enabled=False)
        config = storage.data["notifications"]
        config["rules"]["alarm_armed"]["target"] = {"groups": [], "devices": ["mobile_app_pixel_9"]}
        config["rules"]["alarm_disarmed"]["target"] = {"groups": ["household"], "devices": []}
        config["groups"]["household"] = []
        self.assertEqual(self.check(storage), ["alarm_armed", "alarm_disarmed"])
        config["enabled"] = False
        self.assertEqual(self.check(storage), [])


class NobodyIsToldLogTests(unittest.TestCase):
    """The log says once that a rule reaches nobody, and why that matters."""

    def route(self, storage, event="alarm_disarmed", **kwargs):
        return notifications.resolve_notification_route(storage, event, {}, **kwargs).target_ids

    def test_logged_once_until_the_rule_reaches_someone(self):
        storage = _storage(role="user")
        with self.assertLogs(notifications._LOGGER, "WARNING") as logs:
            for _event in range(3):
                self.assertEqual(set(), set(self.route(storage)))
            self.route(storage, "alarm_armed")
        self.assertEqual(2, len(logs.output))
        self.assertIn("alarm_disarmed is on, but it reaches nobody (groups: security_admin)", logs.output[0])
        self.assertIn("alarm_armed", logs.output[1])

        groups = storage.data["notifications"]["groups"]
        groups["security_admin"] = ["mobile_app_pixel_9"]
        with self.assertNoLogs(notifications._LOGGER, "WARNING"):
            self.assertEqual({"mobile_app_pixel_9"}, set(self.route(storage)))
        groups["security_admin"] = []
        with self.assertLogs(notifications._LOGGER, "WARNING"):
            self.route(storage)

    def test_leaving_the_only_phone_out_on_purpose_is_not_a_fault(self):
        storage = _storage(role="admin")
        with self.assertNoLogs(notifications._LOGGER, "WARNING"):
            self.assertEqual(set(), set(self.route(storage, excluded_ids={"mobile_app_pixel_9"})))

    def test_a_preview_logs_nothing(self):
        with self.assertNoLogs(notifications._LOGGER, "WARNING"):
            self.route(_storage(role="user"), read_only=True)


class HealthIssueWiringTests(unittest.TestCase):
    def test_notifications_health_reports_rules_without_recipients(self):
        source = (ROOT / "system_health.py").read_text(encoding="utf-8")
        self.assertIn("notifications:rule_without_recipients:", source)
        self.assertIn("from .notifications import notification_rules_without_recipients", source)
        english = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        self.assertIn('"notificationRuleNoRecipients"', english)
        overview = (ROOT / "www/home_alarm/components/overview.js").read_text(encoding="utf-8")
        self.assertIn("notifications.eventTypes.${values.rule}", overview)
        ast.parse(source)


if __name__ == "__main__":
    unittest.main()
