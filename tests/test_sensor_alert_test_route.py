"""Task 2.9: a test alert follows the real route and says what really happened."""
from __future__ import annotations

import unittest

from test_sensor_alerts_expansion import _RoutingStorage, notifications


def _storage(*, enabled=True, alerts=True, devices=None, groups=None, users=(), **extra):
    return _RoutingStorage(data={
        "users": list(users),
        "notifications": {
            "enabled": enabled,
            "sensor_alerts": {"enabled": alerts},
            "devices": devices if devices is not None else {"phone": {"enabled": True, "service": "phone"}},
            "groups": groups or {},
        },
        **extra,
    })


def _rule(**extra):
    return {"id": "door", "name": "Door", "enabled": True, "severity": "critical",
            "target": {"groups": [], "devices": ["phone"]}, **extra}


class BlockerTests(unittest.TestCase):
    def test_a_rule_that_can_deliver_is_not_blocked(self):
        self.assertIsNone(notifications.sensor_alert_test_blocker(_storage(), _rule()))

    def test_each_reason_a_real_alert_cannot_fire(self):
        cases = {
            "notifications_disabled": (_storage(enabled=False), _rule()),
            "sensor_alerts_disabled": (_storage(alerts=False), _rule()),
            "sensor_alert_rule_disabled": (_storage(), _rule(enabled=False)),
            "sensor_alert_rule_suspended": (_storage(), _rule(dependency_suspension={"reason": "x"})),
        }
        for reason, (storage, rule) in cases.items():
            with self.subTest(reason=reason):
                self.assertEqual(reason, notifications.sensor_alert_test_blocker(storage, rule))

    def test_schedule_set_to_disabled_blocks(self):
        rule = _rule(schedule={"mode": "disabled"})
        self.assertEqual(
            "sensor_alert_rule_disabled",
            notifications.sensor_alert_test_blocker(_storage(), rule),
        )


class RouteTests(unittest.TestCase):
    ADMIN = {"id": "admin", "name": "Admin", "role": "admin", "enabled": True}

    def test_empty_security_admin_group_uses_the_admin_fallback(self):
        devices = {
            "admin_phone": {"enabled": True, "service": "admin_phone", "target_type": "mobile_app",
                            "rubise_assigned_user_id": "admin"},
            "guest_phone": {"enabled": True, "service": "guest_phone", "target_type": "mobile_app"},
        }
        storage = _storage(devices=devices, groups={"security_admin": []}, users=[self.ADMIN])
        rule = _rule(target={"groups": ["security_admin"], "devices": []})
        route = notifications.sensor_alert_test_route(storage, rule)
        self.assertEqual(["admin_phone"], route["target_ids"])

    def test_device_that_opted_out_is_reported_not_sent(self):
        devices = {
            "phone": {"enabled": True, "service": "phone"},
            "off": {"enabled": True, "service": "off", "settings": {"subscriptions": {"sensor_alert": False}}},
        }
        rule = _rule(target={"groups": [], "devices": ["phone", "off"]})
        route = notifications.sensor_alert_test_route(_storage(devices=devices), rule)
        self.assertEqual(["phone"], route["target_ids"])
        self.assertEqual(["off"], route["opted_out"])

    def test_keeps_the_rule_severity(self):
        self.assertEqual("critical", notifications.sensor_alert_test_route(_storage(), _rule())["severity"])

    def test_reports_a_mode_filter_that_would_stop_a_real_alert(self):
        storage = _storage(state="armed_away", last_armed="armed_away")
        blocked = _rule(source="managed_sensor", mode_filter={"enabled": True, "modes": ["armed_home"]})
        allowed = _rule(source="managed_sensor", mode_filter={"enabled": True, "modes": ["armed_away"]})
        self.assertFalse(notifications.sensor_alert_test_route(storage, blocked)["would_fire_now"])
        self.assertTrue(notifications.sensor_alert_test_route(storage, allowed)["would_fire_now"])

    def test_binary_rule_with_no_modes_ticked_would_still_fire(self):
        rule = _rule(source="monitoring_binary_sensor", mode_filter={"enabled": True, "modes": []})
        storage = _storage(state="armed_away", last_armed="armed_away")
        self.assertTrue(notifications.sensor_alert_test_route(storage, rule)["would_fire_now"])

    def test_route_changes_nothing_in_storage(self):
        storage = _storage()
        before = repr(storage.data)
        notifications.sensor_alert_test_route(storage, _rule())
        self.assertEqual(before, repr(storage.data))


class TestDeliveryNeverLeavesTheTestLaneTests(unittest.TestCase):
    def test_test_context_never_reaches_a_mirror(self):
        devices = {"mirror": {"enabled": True, "target_type": "event_output",
                              "event_output_mode": "notification_mirror"}}
        self.assertEqual(
            [], notifications._matching_event_output_mirrors(devices, "sensor_alert", {"test": True}))
        self.assertEqual(
            ["mirror"],
            [item for item, _ in notifications._matching_event_output_mirrors(devices, "sensor_alert", {})],
        )


if __name__ == "__main__":
    unittest.main()
