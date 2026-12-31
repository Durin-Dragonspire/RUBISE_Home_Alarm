"""Tasks 2.7, 2.8, and 2.14: what stops a Sensor Alert, and how often it mirrors."""
from __future__ import annotations

import asyncio
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import patch

from test_sensor_alerts_expansion import _alert_rule, _routing_manager, notifications


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
ENTITY = "binary_sensor.front_door"


def _state(value, **attributes):
    return types.SimpleNamespace(state=value, attributes=attributes)


def _binary_rule(rule_id="door", **extra):
    return {
        "id": rule_id, "enabled": True, "source": "monitoring_binary_sensor",
        "entity_ids": [ENTITY], "active_states": ["on"], **extra,
    }


def _bound_sensor(entity_id=ENTITY, *, enabled=True):
    return {
        "sensor_name": "Front door", "enabled": enabled,
        "bindings": [{"kind": "ha_entity_state", "config": {"entity_id": entity_id}}],
    }


class _GateCase(unittest.IsolatedAsyncioTestCase):
    def manager(self, rules, *, alarm_state="disarmed", last_armed=None, sensors=None):
        manager = _routing_manager(rules)
        manager._cooldown_allows = lambda rule, now, source: True
        manager._binary_alert_last_real = {}
        manager._storage.data["state"] = alarm_state
        manager._storage.data["last_armed"] = last_armed
        manager._storage.data["sensor_manager"] = {"sensors": sensors or {}}
        manager._hass.states = types.SimpleNamespace(
            get=lambda entity_id: _state(alarm_state) if entity_id == notifications._ALARM_ENTITY_ID else None,
        )
        self.sent = []

        async def deliver(rule, ctx, now):
            self.sent.append(rule["id"])
            return False

        manager._send_sensor_alert_to_rule = deliver
        return manager

    async def fire_binary(self, manager, entity_id=ENTITY):
        await manager._on_binary_sensor_alert_state(types.SimpleNamespace(data={
            "entity_id": entity_id,
            "old_state": _state("off"),
            "new_state": _state("on", friendly_name="Front door", device_class="door"),
        }))


class BinaryRuleModeFilterTests(_GateCase):
    """Task 2.7."""

    async def test_rule_stays_quiet_in_a_mode_it_does_not_cover(self):
        rule = _binary_rule(mode_filter={"enabled": True, "modes": ["armed_home"]})
        await self.fire_binary(self.manager([rule], alarm_state="armed_away", last_armed="armed_away"))
        self.assertEqual([], self.sent)

    async def test_rule_fires_in_a_mode_it_covers(self):
        rule = _binary_rule(mode_filter={"enabled": True, "modes": ["armed_away"]})
        await self.fire_binary(self.manager([rule], alarm_state="armed_away", last_armed="armed_away"))
        self.assertEqual(["door"], self.sent)

    async def test_disarmed_can_be_a_selected_mode(self):
        rule = _binary_rule(mode_filter={"enabled": True, "modes": ["disarmed"]})
        await self.fire_binary(self.manager([rule]))
        self.assertEqual(["door"], self.sent)

    async def test_entry_delay_and_alarm_count_as_the_armed_mode(self):
        rule = _binary_rule(mode_filter={"enabled": True, "modes": ["armed_away"]})
        for state in ("pending", "triggered", "arming"):
            with self.subTest(state=state):
                await self.fire_binary(self.manager([rule], alarm_state=state, last_armed="armed_away"))
                self.assertEqual(["door"], self.sent)

    async def test_entry_delay_of_another_mode_stays_quiet(self):
        rule = _binary_rule(mode_filter={"enabled": True, "modes": ["armed_home"]})
        await self.fire_binary(self.manager([rule], alarm_state="pending", last_armed="armed_away"))
        self.assertEqual([], self.sent)

    async def test_filter_that_is_off_is_ignored(self):
        rule = _binary_rule(mode_filter={"enabled": False, "modes": ["armed_home"]})
        await self.fire_binary(self.manager([rule], alarm_state="armed_away", last_armed="armed_away"))
        self.assertEqual(["door"], self.sent)

    async def test_saved_filter_with_no_modes_keeps_alerting(self):
        # These rules have always fired. Saving the switch with nothing ticked
        # must not silently turn a monitoring rule off after an update.
        rule = _binary_rule(mode_filter={"enabled": True, "modes": []})
        await self.fire_binary(self.manager([rule], alarm_state="armed_away", last_armed="armed_away"))
        self.assertEqual(["door"], self.sent)

    async def test_managed_rule_also_counts_entry_delay_as_the_armed_mode(self):
        rule = _alert_rule("leak", mode_filter={"enabled": True, "modes": ["armed_away"]})
        manager = self.manager([rule], alarm_state="pending", last_armed="armed_away")
        await manager.handle_sensor_event({
            "sensor_id": "leak", "sensor_name": "Leak", "zone_key": "z", "event": "activity",
            "state": "on", "mode": "pending",
        })
        self.assertEqual(["leak"], self.sent)


class DisabledSensorAlertTests(_GateCase):
    """Task 2.8."""

    async def test_disabled_managed_sensor_sends_no_alert(self):
        manager = self.manager([_alert_rule("leak")], sensors={"leak": {"enabled": False}})
        await manager.handle_sensor_event({
            "sensor_id": "leak", "sensor_name": "Leak", "event": "activity", "state": "on",
        })
        self.assertEqual([], self.sent)

    async def test_enabled_and_unrecorded_sensors_still_alert(self):
        for sensors in ({"leak": {"enabled": True}}, {"leak": {}}, {}):
            with self.subTest(sensors=sensors):
                manager = self.manager([_alert_rule("leak")], sensors=sensors)
                self.sent = []
                await manager.handle_sensor_event({
                    "sensor_id": "leak", "sensor_name": "Leak", "event": "activity", "state": "on",
                })
                self.assertEqual(["leak"], self.sent)

    async def test_zone_rule_skips_only_the_disabled_member(self):
        rule = {"id": "zone", "enabled": True, "source": "managed_sensor", "source_type": "zone",
                "zone_ids": ["hall"], "event_types": ["any"]}
        manager = self.manager([rule], sensors={"off": {"enabled": False}, "on": {"enabled": True}})
        for sensor in ("off", "on"):
            await manager.handle_sensor_event({
                "sensor_id": sensor, "sensor_name": sensor, "zone_key": "hall", "zone_keys": ["hall"],
                "event": "activity", "state": "on",
            })
        self.assertEqual(["zone"], self.sent)

    async def test_disabled_sensor_is_not_a_critical_alert(self):
        rule = _alert_rule("leak", severity="critical")
        manager = self.manager([rule], sensors={"leak": {"enabled": False}})
        self.assertFalse(manager.sensor_event_is_critical({
            "sensor_id": "leak", "event": "activity", "state": "on",
        }))

    async def test_binary_rule_on_a_disabled_sensor_entity_is_quiet(self):
        manager = self.manager([_binary_rule()], sensors={"door": _bound_sensor(enabled=False)})
        await self.fire_binary(manager)
        self.assertEqual([], self.sent)

    async def test_entity_shared_with_an_enabled_sensor_still_alerts(self):
        manager = self.manager([_binary_rule()], sensors={
            "old": _bound_sensor(enabled=False), "new": _bound_sensor(enabled=True),
        })
        await self.fire_binary(manager)
        self.assertEqual(["door"], self.sent)

    async def test_entity_no_sensor_uses_still_alerts(self):
        manager = self.manager([_binary_rule()], sensors={
            "other": _bound_sensor("binary_sensor.other", enabled=False),
        })
        await self.fire_binary(manager)
        self.assertEqual(["door"], self.sent)

    async def test_disabled_sensor_sends_no_health_or_silence_alert(self):
        manager = self.manager([], sensors={"door": {"enabled": False}})
        with patch.object(notifications, "async_send_notification") as send:
            await manager._on_sensor_health(types.SimpleNamespace(context=None, data={
                "sensor_id": "door", "sensor_name": "Door", "issue": "offline",
                "active": True, "notify": True,
            }))
            await manager._on_sensor_anomaly(types.SimpleNamespace(context=None, data={
                "sensor_id": "door", "sensor_name": "Door", "elapsed_days": 9,
            }))
        send.assert_not_called()

    async def test_enabled_sensor_still_sends_a_health_alert(self):
        manager = self.manager([], sensors={"door": {"enabled": True}})
        calls = []

        async def send(_hass, _storage, event_type, _ctx, **_kwargs):
            calls.append(event_type)
            return set()

        with patch.object(notifications, "async_send_notification", send):
            await manager._on_sensor_health(types.SimpleNamespace(context=None, data={
                "sensor_id": "door", "sensor_name": "Door", "issue": "offline",
                "active": True, "notify": True,
            }))
        self.assertEqual(1, len(calls))


class EventOutputMirrorTests(unittest.IsolatedAsyncioTestCase):
    """Task 2.14."""

    NOW = datetime(2026, 11, 22, 12, tzinfo=timezone.utc)

    def manager(self, *, rule_targets=("phone_a", "phone_b")):
        notif = {
            "enabled": True,
            "sensor_alerts": {"enabled": True},
            "groups": {},
            "devices": {
                "phone_a": {"enabled": True, "service": "phone_a"},
                "phone_b": {"enabled": True, "service": "phone_b"},
                "mirror": {
                    "enabled": True, "target_type": "event_output",
                    "event_output_mode": "notification_mirror",
                },
            },
        }
        manager = _routing_manager(notif=notif)
        manager._record_sensor_alert = lambda *_args, **_kwargs: None
        rule = _alert_rule("leak", severity="warning", fire_ha_event=False,
                           target={"groups": [], "devices": list(rule_targets)})
        return manager, rule

    @staticmethod
    def sender(calls, *, failing=()):
        async def send(_hass, _storage, _event, _ctx, *, target_device_id, delivery_reports,
                       _include_mirrors=True, **_kwargs):
            calls.append((target_device_id, _include_mirrors))
            if target_device_id in failing:
                raise RuntimeError("transport failed")
            delivery_reports[target_device_id] = {"accepted": True}
            return {target_device_id}
        return send

    async def dispatch(self, manager, rule, send):
        ctx = {"sensor": "Leak", "sensor_name": "Leak", "sensor_id": "leak"}
        with patch.object(notifications, "async_send_notification", send):
            return await manager._dispatch_sensor_alert_to_rule(rule, ctx, self.NOW)

    async def test_mirror_is_sent_once_for_many_targets(self):
        manager, rule = self.manager()
        calls = []
        self.assertTrue(await self.dispatch(manager, rule, self.sender(calls)))
        self.assertEqual(["mirror", "phone_a", "phone_b"], sorted(target for target, _ in calls))
        self.assertTrue(all(include is False for _, include in calls))

    async def test_mirror_survives_a_failing_first_target(self):
        manager, rule = self.manager()
        calls = []
        self.assertTrue(await self.dispatch(manager, rule, self.sender(calls, failing={"phone_a"})))
        self.assertEqual(1, sum(target == "mirror" for target, _ in calls))

    async def test_mirror_alone_does_not_count_as_delivered(self):
        # Otherwise a phone that missed the alert would wait out the cooldown.
        manager, rule = self.manager()
        calls = []
        delivered = await self.dispatch(
            manager, rule, self.sender(calls, failing={"phone_a", "phone_b"}),
        )
        self.assertFalse(delivered)
        self.assertNotIn("last_triggered", rule)
        self.assertEqual(1, sum(target == "mirror" for target, _ in calls))

    async def test_mirror_named_as_a_target_is_sent_once(self):
        manager, rule = self.manager(rule_targets=("phone_a", "mirror"))
        calls = []
        await self.dispatch(manager, rule, self.sender(calls))
        self.assertEqual(1, sum(target == "mirror" for target, _ in calls))

    async def test_device_owned_rule_never_mirrors(self):
        manager, rule = self.manager()
        rule["owner_device_id"] = "owner"
        manager._sensor_alert_target_ids = lambda _rule: {"phone_a"}
        manager._device_alert_target = lambda _rule: "phone_a"
        manager._storage.data["device_sensor_alerts"] = {}
        calls = []
        await self.dispatch(manager, rule, self.sender(calls))
        self.assertEqual([("phone_a", False)], calls)


class SensorAlertReactionHookTests(unittest.IsolatedAsyncioTestCase):
    """A fired rule starts its linked Alarm Reactions apart from phone delivery."""

    def manager(self, rules, *, alarm_state="disarmed"):
        notif = {
            "enabled": True,
            "sensor_alerts": {"enabled": True},
            "groups": {},
            "devices": {"phone_a": {"enabled": True, "service": "phone_a"}},
        }
        manager = _routing_manager(rules, notif=notif)
        manager._record_sensor_alert = lambda *_args, **_kwargs: None
        manager._binary_alert_last_real = {}
        manager._background_tasks = set()
        manager._storage.data["state"] = alarm_state
        manager._storage.data["sensor_manager"] = {"sensors": {}}
        manager._hass.states = types.SimpleNamespace(
            get=lambda entity_id: _state(alarm_state) if entity_id == notifications._ALARM_ENTITY_ID else None,
        )
        self.reactions = []

        async def on_sensor_alert(rule_id, context):
            self.reactions.append((rule_id, context))

        manager._hass.data[notifications.DOMAIN] = {
            "recipe_engine": types.SimpleNamespace(async_on_sensor_alert=on_sensor_alert),
        }
        return manager

    @staticmethod
    async def refused(_hass, _storage, _event, _ctx, *, target_device_id, delivery_reports, **_kwargs):
        delivery_reports[target_device_id] = {"accepted": False}
        return set()

    async def settle(self):
        for _ in range(3):
            await asyncio.sleep(0)

    async def test_managed_rule_starts_reactions_when_no_phone_accepts(self):
        rule = _alert_rule("leak", name="Leak", severity="critical", fire_ha_event=False,
                           target={"groups": [], "devices": ["phone_a"]})
        manager = self.manager([rule])
        with patch.object(notifications, "async_send_notification", self.refused):
            await manager.handle_sensor_event({
                "sensor_id": "leak", "sensor_name": "Leak", "zone_key": "kitchen", "event": "activity",
                "state": "on", "mode": "disarmed",
            })
        await self.settle()
        self.assertNotIn("last_triggered", rule)
        self.assertEqual(1, len(self.reactions))
        rule_id, context = self.reactions[0]
        self.assertEqual("leak", rule_id)
        self.assertEqual(
            {"rule_id", "rule_name", "sensor_id", "sensor_name", "zone_ids", "severity", "ts"}, set(context),
        )
        self.assertEqual(("Leak", "leak", ["kitchen"], "critical"),
                         (context["rule_name"], context["sensor_id"], context["zone_ids"], context["severity"]))

    async def test_binary_rule_starts_reactions_too(self):
        rule = _binary_rule(name="Door", target={"groups": [], "devices": ["phone_a"]})
        manager = self.manager([rule])
        with patch.object(notifications, "async_send_notification", self.refused):
            await manager._on_binary_sensor_alert_state(types.SimpleNamespace(data={
                "entity_id": ENTITY,
                "old_state": _state("off"),
                "new_state": _state("on", friendly_name="Front door", device_class="door"),
            }))
        await self.settle()
        self.assertEqual([("door", ENTITY)], [(rid, ctx["sensor_id"]) for rid, ctx in self.reactions])

    async def test_suspended_and_phone_owned_rules_start_nothing(self):
        manager = self.manager([])
        now = datetime(2026, 11, 22, 12, tzinfo=timezone.utc)
        ctx = {"sensor_id": "leak", "sensor_name": "Leak"}
        manager._start_sensor_alert_reactions(_alert_rule("a", dependency_suspension={"reason": "x"}), ctx, now)
        manager._start_sensor_alert_reactions(_alert_rule("b", owner_device_id="phone"), ctx, now)
        manager._start_sensor_alert_reactions(_alert_rule("c", enabled=False), ctx, now)
        await self.settle()
        self.assertEqual([], self.reactions)

    async def test_no_recipe_engine_is_harmless(self):
        rule = _alert_rule("leak", target={"groups": [], "devices": ["phone_a"]})
        manager = self.manager([rule])
        manager._hass.data[notifications.DOMAIN] = {}
        with patch.object(notifications, "async_send_notification", self.refused):
            await manager.handle_sensor_event({
                "sensor_id": "leak", "sensor_name": "Leak", "event": "activity", "state": "on",
            })
        await self.settle()
        self.assertEqual([], self.reactions)


class OtherLoopsSendMirrorsOnceTests(unittest.TestCase):
    """Task 2.14: the per-recipient departure loop is also one mirror per event."""

    def test_location_results_use_one_delivery_per_recipient_and_mirror(self):
        source = (ROOT / "smart_arm_triggers.py").read_text(encoding="utf-8")
        body = source[source.index("async def _send_location_notification"):
                      source.index("async def _send_location_quick_arm_prompt")]
        self.assertIn("_independent_delivery_ids", body)
        self.assertIn("_include_mirrors=False", body)
        self.assertIn("target_device_ids=list(device_ids)", body)


if __name__ == "__main__":
    unittest.main()
