"""A disabled sensor keeps tamper alerts and nothing else."""
from __future__ import annotations

import types
import unittest
from unittest.mock import AsyncMock, patch

import sensor_states
from test_sensor_alerts_expansion import _alert_rule, _routing_manager, notifications


def _state(value, **attributes):
    return types.SimpleNamespace(state=value, attributes=attributes)


def _bound(*, enabled=False, sensor_type="door", entity_id="binary_sensor.case"):
    return {
        "sensor_name": "Case", "sensor_type": sensor_type, "enabled": enabled,
        "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": entity_id}}],
    }


class TamperGateTests(unittest.TestCase):
    def test_tamper_words(self):
        for event in ("tamper", "Tamper", "tampered", "tamper_detected"):
            with self.subTest(event=event):
                self.assertTrue(sensor_states.is_tamper_signal(event))
        for event in (None, "", "contact", "motion", "battery_low", "tamper_low_battery", "offline"):
            with self.subTest(event=event):
                self.assertFalse(sensor_states.is_tamper_signal(event))

    def test_tamper_sensor_type_and_device_class(self):
        self.assertTrue(sensor_states.is_tamper_signal("activity", "tamper"))
        self.assertTrue(sensor_states.is_tamper_signal(None, None, "tamper"))
        self.assertFalse(sensor_states.is_tamper_signal(None, "door", "door"))

    def test_battery_report_from_a_tamper_sensor_is_not_tamper(self):
        for event in ("low_battery", "battery_low", "battery", "tamper_low_battery", "offline"):
            with self.subTest(event=event):
                self.assertFalse(sensor_states.is_tamper_signal(event, "tamper"))

    def test_disabled_sensor_event_gate(self):
        data = {"sensor_manager": {"sensors": {
            "off": {"enabled": False, "sensor_type": "door"},
            "off_tamper": {"enabled": False, "sensor_type": "tamper"},
            "on": {"enabled": True, "sensor_type": "door"},
        }}}
        allowed = sensor_states.sensor_event_alerts_allowed
        self.assertFalse(allowed(data, "off", "contact", "door"))
        self.assertTrue(allowed(data, "off", "tamper", "door"))
        self.assertTrue(allowed(data, "off_tamper", "activity", None))
        self.assertFalse(allowed(data, "off_tamper", "low_battery", None))
        self.assertTrue(allowed(data, "on", "contact", "door"))
        self.assertTrue(allowed(data, "first_seen", "contact", "door"))

    def test_plain_gate_still_stops_a_disabled_sensor(self):
        data = {"sensor_manager": {"sensors": {"off": {"enabled": False, "sensor_type": "tamper"}}}}
        self.assertFalse(sensor_states.sensor_alerts_allowed(data, "off"))

    def test_entity_gate(self):
        data = {"sensor_manager": {"sensors": {
            "door": _bound(entity_id="binary_sensor.door"),
            "case": _bound(sensor_type="tamper", entity_id="binary_sensor.case"),
        }}}
        allowed = sensor_states.entity_alerts_allowed
        self.assertFalse(allowed(data, "binary_sensor.door"))
        self.assertFalse(allowed(data, "binary_sensor.door", device_class="door"))
        self.assertTrue(allowed(data, "binary_sensor.door", device_class="tamper"))
        self.assertTrue(allowed(data, "binary_sensor.case"))
        self.assertTrue(allowed(data, "binary_sensor.unowned"))


class HealthRouteTests(unittest.IsolatedAsyncioTestCase):
    def manager(self):
        manager = _routing_manager()
        manager._accept_internal_alarm_event = lambda *_args: True
        manager._storage.data["sensor_manager"] = {"sensors": {
            "case": {"enabled": False, "sensor_name": "Case", "sensor_type": "door"},
        }}
        return manager

    async def fire(self, issue, *, active=True, notify=True):
        send = AsyncMock(return_value=True)
        with patch.object(notifications, "async_send_notification", send):
            await self.manager()._on_sensor_health(types.SimpleNamespace(data={
                "sensor_id": "case", "sensor_name": "Case", "issue": issue,
                "active": active, "notify": notify,
            }))
        return send

    async def test_tamper_still_notifies(self):
        send = await self.fire("tamper")
        send.assert_awaited_once()
        self.assertEqual("sensor_tamper", send.await_args.args[2])

    async def test_offline_battery_and_silent_stay_quiet(self):
        for issue in ("offline", "battery_low", "silent"):
            with self.subTest(issue=issue):
                (await self.fire(issue)).assert_not_awaited()

    async def test_cleared_tamper_does_not_notify(self):
        (await self.fire("tamper", active=False)).assert_not_awaited()

    async def test_anomaly_stays_quiet(self):
        send = AsyncMock(return_value=True)
        with patch.object(notifications, "async_send_notification", send):
            await self.manager()._on_sensor_anomaly(types.SimpleNamespace(data={
                "sensor_id": "case", "sensor_name": "Case", "elapsed_days": 9,
            }))
        send.assert_not_awaited()


class RuleRouteTests(unittest.IsolatedAsyncioTestCase):
    def manager(self, rules, sensors):
        manager = _routing_manager(rules)
        manager._cooldown_allows = lambda *_args: True
        manager._binary_alert_last_real = {}
        manager._storage.data["state"] = "disarmed"
        manager._storage.data["last_armed"] = None
        manager._storage.data["sensor_manager"] = {"sensors": sensors}
        manager._hass.states = types.SimpleNamespace(get=lambda _entity_id: _state("disarmed"))
        self.sent = []

        async def deliver(rule, ctx, now):
            self.sent.append((rule["id"], ctx.get("event")))
            return False

        manager._send_sensor_alert_to_rule = deliver
        return manager

    async def test_managed_rule_gets_the_tamper_event(self):
        manager = self.manager([_alert_rule("rule", sensor_ids=["case"])],
                               {"case": _bound()})
        await manager.handle_sensor_event({
            "sensor_id": "case", "sensor_name": "Case", "sensor_type": "door",
            "event": "tamper", "state": "on",
        })
        self.assertEqual([("rule", "tamper")], self.sent)

    async def test_managed_rule_stays_quiet_for_other_events(self):
        manager = self.manager([_alert_rule("rule", sensor_ids=["case"])],
                               {"case": _bound()})
        await manager.handle_sensor_event({
            "sensor_id": "case", "sensor_name": "Case", "sensor_type": "door",
            "event": "contact", "state": "open",
        })
        self.assertEqual([], self.sent)

    async def test_cleared_tamper_does_not_alert(self):
        manager = self.manager([_alert_rule("rule", sensor_ids=["case"])],
                               {"case": _bound()})
        await manager.handle_sensor_event({
            "sensor_id": "case", "sensor_name": "Case", "sensor_type": "door",
            "event": "tamper", "state": "off",
        })
        self.assertEqual([], self.sent)

    def test_tamper_keeps_the_critical_lane(self):
        manager = self.manager(
            [_alert_rule("rule", sensor_ids=["case"], severity="critical")],
            {"case": _bound()},
        )
        self.assertTrue(manager.sensor_event_is_critical({
            "sensor_id": "case", "sensor_type": "door", "event": "tamper", "state": "on",
        }))
        self.assertFalse(manager.sensor_event_is_critical({
            "sensor_id": "case", "sensor_type": "door", "event": "contact", "state": "open",
        }))

    async def binary(self, manager, device_class):
        await manager._on_binary_sensor_alert_state(types.SimpleNamespace(data={
            "entity_id": "binary_sensor.case",
            "old_state": _state("off"),
            "new_state": _state("on", friendly_name="Case", device_class=device_class),
        }))

    def binary_rule(self):
        return {"id": "binary", "enabled": True, "source": "monitoring_binary_sensor",
                "entity_ids": ["binary_sensor.case"], "active_states": ["on"]}

    async def test_monitored_tamper_entity_alerts(self):
        manager = self.manager([self.binary_rule()], {"case": _bound()})
        await self.binary(manager, "tamper")
        self.assertEqual(["binary"], [item[0] for item in self.sent])

    async def test_monitored_door_entity_stays_quiet(self):
        manager = self.manager([self.binary_rule()], {"case": _bound()})
        await self.binary(manager, "door")
        self.assertEqual([], self.sent)


if __name__ == "__main__":
    unittest.main()
