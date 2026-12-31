from __future__ import annotations

import importlib.util
import asyncio
import sys
import types
import unittest
from datetime import datetime, time, timezone, timedelta
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_smart_arm_module():
    package_name = "_home_alarm_smart_arm_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    const = types.ModuleType(f"{package_name}.const")
    const.DOMAIN = "home_alarm"
    const.is_password_shaped = lambda value: isinstance(value, str) and 8 <= len(value) <= 128
    sys.modules[f"{package_name}.const"] = const

    homeassistant = types.ModuleType("homeassistant")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_event = types.ModuleType("homeassistant.helpers.event")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    def parse_time(value):
        if not value:
            return None
        parts = str(value).split(":")
        if len(parts) < 2:
            return None
        try:
            return time(int(parts[0]), int(parts[1]), int(parts[2]) if len(parts) > 2 else 0)
        except ValueError:
            return None

    helpers_event.async_track_point_in_time = lambda *args, **kwargs: (lambda: None)
    helpers_event.async_track_state_change_event = lambda *args, **kwargs: (lambda: None)
    dt.utcnow = lambda: datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
    dt.as_local = lambda value: value if value.tzinfo else value.replace(tzinfo=timezone.utc)
    dt.as_utc = lambda value: value.astimezone(timezone.utc) if value.tzinfo else value.replace(tzinfo=timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    dt.parse_time = parse_time
    util.dt = dt
    helpers.event = helpers_event
    homeassistant.helpers = helpers
    homeassistant.util = util

    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.event"] = helpers_event
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.smart_arm_triggers",
        ROOT / "smart_arm_triggers.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.smart_arm_triggers"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


smart_arm = _load_smart_arm_module()


class SmartArmTriggerTests(unittest.TestCase):
    def test_reenrollment_needs_native_activation_reconciliation_and_fresh_evidence_even_for_wifi(self):
        manager = self._manager()
        manager._location_config()["enabled"] = True
        owner = {"status": "active", "departure_evidence_after": "2026-06-01T10:00:00+00:00",
                 "reenrollment": {"runtime_pending": True}}
        manager._storage.data["mobile_app"] = {"devices": {"new": owner}}
        profile = {"owner_device_id": "new", "enabled": True, "require_recent_update": False}
        manager._profile_entities_for_policy = lambda _: ["device_tracker.phone"]
        manager._current_alarm_state = lambda: "disarmed"
        manager._location_conditions_allow = lambda _: {"ok": True}
        manager._household_guard_check = lambda *_: {"ok": True}
        state = types.SimpleNamespace(last_updated=datetime(2026, 6, 1, 10, tzinfo=timezone.utc))
        manager._presence_state_object = lambda _: state
        self.assertFalse(manager._location_prechecks(profile, trigger_source="wifi")["ok"])
        owner["departure_location_activated_at"] = "2026-06-01T11:00:00+00:00"
        owner["reenrollment"]["runtime_pending"] = False
        self.assertFalse(manager._location_prechecks(profile, trigger_source="wifi")["ok"])
        state.last_updated = datetime(2026, 6, 1, 12, tzinfo=timezone.utc)
        self.assertTrue(manager._location_prechecks(profile, trigger_source="wifi")["ok"])
        owner["reenrollment"]["runtime_pending"] = True
        self.assertFalse(manager._location_prechecks(profile, trigger_source="wifi")["ok"])

    def test_schedule_ignores_legacy_timezone_override(self):
        schedule = smart_arm.normalize_smart_arm_schedule({
            "mode": "scheduled",
            "timezone": "America/New_York",
            "start": "09:00",
            "end": "17:00",
            "days": ["mon"],
        })
        self.assertEqual(schedule["timezone"], "")

    def _manager(self):
        async def _save(*args, **kwargs):
            return None

        async def _log_user_activity(*args, **kwargs):
            return None

        storage = types.SimpleNamespace(
            data={
                "sensor_manager": {"recipes": {"smart_arm_triggers": {"enabled": True, "rules": [], "runtime": {"pending": None}}}},
                "notifications": {
                    "enabled": True,
                    "devices": {
                        "mobile_app_maria": {
                            "name": "Maria phone",
                            "service": "notify.mobile_app_maria",
                            "enabled": True,
                            "companion_security": {
                                "assigned_user_id": "maria",
                                "usage_profile": "personal",
                            },
                        }
                    },
                    "groups": {},
                },
            },
            get_sos_runtime=lambda: {"sos_active": False},
            save=_save,
            log_user_activity=_log_user_activity,
        )
        hass = types.SimpleNamespace(states={}, config=types.SimpleNamespace(time_zone="UTC"))
        alarm = types.SimpleNamespace(_state="disarmed")
        return smart_arm.SmartArmTriggerManager(hass, storage, alarm)

    def test_config_keeps_runtime_dict_identity_across_calls(self):
        # Callers hold config["runtime"] across awaits; a swapped copy made
        # pending clears/cancels land on a stale dict (pending never ran).
        manager = self._manager()
        runtime = manager._config()["runtime"]
        manager._config()
        self.assertIs(runtime, manager._config()["runtime"])
        runtime["pending"] = None
        self.assertIsNone(manager._config()["runtime"]["pending"])

    def test_cancel_pending_clears_persisted_pending(self):
        manager = self._manager()
        manager._config()["runtime"]["pending"] = {"id": "p1", "rule_id": "none"}
        result = asyncio.run(manager.async_cancel_pending())
        self.assertTrue(result["ok"])
        self.assertIsNone(manager._config()["runtime"]["pending"])

    def test_disarm_action_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "invalid_alarm_action|disarm_not_supported"):
            smart_arm.validate_smart_arm_rule(
                {
                    "name": "Bad rule",
                    "source": {"kind": "sensor", "id": "front_door"},
                    "action": {"alarm_action": "disarm"},
                }
            )

    def test_disabled_incomplete_items_do_not_block_unrelated_config_saves(self):
        config = smart_arm.validate_smart_arm_config({
            "enabled": True,
            "rules": [{"id": "repair_later", "enabled": False, "source": {}}],
            "location_aware_arming": {
                "enabled": False,
                "profiles": [{"id": "phone_later", "enabled": False, "entities": []}],
            },
        })
        self.assertFalse(config["rules"][0]["enabled"])
        self.assertFalse(config["location_aware_arming"]["profiles"][0]["enabled"])

    def test_unchanged_invalid_profile_does_not_block_other_saves_but_edits_do(self):
        # A profile whose notification route was detached (device removed) is
        # enabled-but-incomplete. Saving an unrelated profile must still work.
        stored_profile = {"id": "p_old", "name": "Old", "enabled": True, "behavior": "auto_arm",
                          "trigger_policy": "any_selected", "entities": ["person.a"], "primary_entity": "person.a",
                          "target_action": "arm_away", "safety_acknowledged": True,
                          "notification_target": {"devices": [], "groups": []}}
        existing = {"enabled": True, "rules": [], "runtime": {"pending": None},
                    "location_aware_arming": {"enabled": True, "profiles": [dict(stored_profile)]}}
        new_profile = {"id": "p_new", "name": "New", "enabled": True, "behavior": "monitor_only",
                       "trigger_policy": "any_selected", "entities": ["person.b"], "primary_entity": "person.b",
                       "target_action": "arm_away", "safety_acknowledged": True}
        raw = {"enabled": True, "rules": [], "location_aware_arming": {
            "enabled": True, "profiles": [dict(stored_profile), new_profile]}}
        with self.assertRaisesRegex(ValueError, "notification_target_required"):
            smart_arm.validate_smart_arm_config(raw)
        result = smart_arm.validate_smart_arm_config_update(raw, existing)
        self.assertEqual({"p_old", "p_new"}, {p["id"] for p in result["location_aware_arming"]["profiles"]})
        raw["location_aware_arming"]["profiles"][0]["name"] = "Edited"
        with self.assertRaisesRegex(ValueError, "notification_target_required"):
            smart_arm.validate_smart_arm_config_update(raw, existing)

    def test_enabled_incomplete_rule_still_fails_closed(self):
        with self.assertRaisesRegex(ValueError, "source_required"):
            smart_arm.validate_smart_arm_config({
                "rules": [{"id": "unsafe", "enabled": True, "source": {}}],
            })

    def test_security_acknowledgements_reject_truthy_strings(self):
        with self.assertRaisesRegex(
            ValueError, "safety_acknowledged_must_be_boolean"
        ):
            smart_arm.validate_smart_arm_config({
                "enabled": True,
                "rules": [],
                "location_aware_arming": {
                    "enabled": True,
                    "profiles": [{
                        "id": "unsafe_string_ack",
                        "name": "Unsafe string acknowledgement",
                        "enabled": True,
                        "entities": ["person.owner"],
                        "primary_entity": "person.owner",
                        "notification_target": {"devices": ["phone"]},
                        "safety_acknowledged": "false",
                    }],
                },
            })

        with self.assertRaisesRegex(
            ValueError, "no_pin_acknowledged_must_be_boolean"
        ):
            smart_arm.validate_smart_arm_config({
                "enabled": True,
                "rules": [],
                "location_aware_arming": {
                    "enabled": True,
                    "profiles": [{
                        "id": "unsafe_no_pin_string",
                        "name": "Unsafe no-PIN string acknowledgement",
                        "enabled": True,
                        "entities": ["person.owner"],
                        "primary_entity": "person.owner",
                        "behavior": "quick_arm_prompt",
                        "notification_target": {"devices": ["phone"]},
                        "assigned_user_id": "owner",
                        "quick_arm_authentication": "no_pin",
                        "safety_acknowledged": True,
                        "no_pin_acknowledged": "false",
                    }],
                },
            })

    def test_smart_arm_schedule_does_not_replace_explicit_empty_time(self):
        with self.assertRaisesRegex(ValueError, "invalid_schedule"):
            smart_arm.validate_smart_arm_config({
                "enabled": True,
                "rules": [{
                    "id": "empty_time",
                    "name": "Empty scheduled time",
                    "enabled": True,
                    "source": {"kind": "sensor", "id": "front_door"},
                    "action": {"alarm_action": "arm_home"},
                    "schedule": {
                        "mode": "scheduled",
                        "start": "",
                        "start_time": "22:00",
                        "end": "06:00",
                        "days": ["mon"],
                    },
                }],
            })

    def test_restored_truthy_strings_cannot_enable_smart_arming(self):
        normalized = smart_arm.normalize_smart_arm_config({
            "enabled": "false",
            "rules": [{
                "id": "unsafe_rule",
                "name": "Unsafe",
                "enabled": "false",
                "source": {"kind": "sensor", "id": "front_door"},
                "action": {"alarm_action": "arm_home", "allow_cancel": "false"},
                "conditions": {
                    "block_when_alarm_triggered": "false",
                    "block_when_pending": "false",
                    "block_when_sos_active": "false",
                },
            }],
            "location_aware_arming": {
                "enabled": "false",
                "profiles": [{
                    "id": "unsafe_phone",
                    "enabled": "false",
                    "entities": ["person.owner"],
                    "safety_acknowledged": "false",
                    "no_pin_acknowledged": "false",
                    "notifications": {"enabled": "false"},
                }],
            },
        })

        self.assertFalse(normalized["enabled"])
        self.assertFalse(normalized["rules"][0]["enabled"])
        self.assertFalse(normalized["rules"][0]["action"]["allow_cancel"])
        conditions = normalized["rules"][0]["conditions"]
        self.assertTrue(conditions["block_when_alarm_triggered"])
        self.assertTrue(conditions["block_when_pending"])
        self.assertTrue(conditions["block_when_sos_active"])
        location = normalized["location_aware_arming"]
        self.assertFalse(location["enabled"])
        self.assertFalse(location["profiles"][0]["enabled"])
        self.assertFalse(location["profiles"][0]["safety_acknowledged"])
        self.assertFalse(location["profiles"][0]["no_pin_acknowledged"])
        self.assertFalse(location["profiles"][0]["notifications"]["enabled"])

    def test_config_update_cannot_overwrite_server_runtime_from_stale_ui(self):
        existing = {
            "enabled": True,
            "runtime": {"pending": {"rule_id": "leave", "phase": "countdown"}},
            "rules": [{
                "id": "leave",
                "name": "Leave",
                "enabled": True,
                "source": {"kind": "sensor", "id": "door"},
                "action": {"alarm_action": "arm_away"},
                "runtime": {"last_result": "server-new"},
            }],
            "location_aware_arming": {
                "enabled": True,
                "profiles": [{
                    "id": "phone",
                    "name": "Phone",
                    "enabled": False,
                    "runtime": {"last_state": "away"},
                }],
            },
        }
        stale = {
            **existing,
            "runtime": {"pending": None},
            "rules": [{**existing["rules"][0], "name": "Renamed", "runtime": {"last_result": "stale"}}],
            "location_aware_arming": {
                **existing["location_aware_arming"],
                "profiles": [{
                    **existing["location_aware_arming"]["profiles"][0],
                    "runtime": {"last_state": "home"},
                }],
            },
        }

        updated = smart_arm.validate_smart_arm_config_update(stale, existing)
        self.assertEqual(updated["rules"][0]["name"], "Renamed")
        self.assertEqual(updated["runtime"], existing["runtime"])
        self.assertEqual(updated["rules"][0]["runtime"], {"last_result": "server-new"})
        self.assertEqual(
            updated["location_aware_arming"]["profiles"][0]["runtime"],
            {"last_state": "away"},
        )

        new_rule = {**existing["rules"][0], "id": "new", "runtime": {"forged": True}}
        stale["rules"].append(new_rule)
        updated = smart_arm.validate_smart_arm_config_update(stale, existing)
        self.assertEqual(updated["rules"][1]["runtime"], {})

    def test_ha_binary_sensor_rules_install_and_remove_state_listener(self):
        manager = self._manager()
        manager._config()["rules"] = [{
            "id": "hall_motion",
            "name": "Hall motion",
            "enabled": True,
            "source": {
                "kind": "ha_binary_sensor",
                "entity_id": "binary_sensor.hall_motion",
            },
            "action": {"alarm_action": "arm_home"},
        }]
        captured = {}
        removed = []
        original = smart_arm.async_track_state_change_event

        def track(hass, entity_ids, callback):
            captured["entity_ids"] = entity_ids
            captured["callback"] = callback
            return lambda: removed.append(True)

        smart_arm.async_track_state_change_event = track
        try:
            manager._setup_source_state_listener()
            self.assertEqual(captured["entity_ids"], ["binary_sensor.hall_motion"])
            asyncio.run(manager._teardown_locked())
        finally:
            smart_arm.async_track_state_change_event = original
        self.assertEqual(removed, [True])

    def test_ha_binary_sensor_state_change_reaches_evaluator(self):
        manager = self._manager()
        manager._config()["rules"] = [{
            "id": "hall_motion",
            "name": "Hall motion",
            "enabled": True,
            "source": {
                "kind": "ha_binary_sensor",
                "entity_id": "binary_sensor.hall_motion",
            },
            "action": {"alarm_action": "arm_home"},
        }]
        captured = {}
        payloads = []
        original = smart_arm.async_track_state_change_event

        def track(hass, entity_ids, callback):
            captured["callback"] = callback
            return lambda: None

        async def receive(payload):
            payloads.append(payload)

        manager.async_handle_sensor_event = receive
        manager._schedule_callback_result = lambda result: asyncio.run(result)
        smart_arm.async_track_state_change_event = track
        try:
            manager._setup_source_state_listener()
            captured["callback"](types.SimpleNamespace(data={
                "old_state": types.SimpleNamespace(
                    entity_id="binary_sensor.hall_motion", state="off", attributes={}
                ),
                "new_state": types.SimpleNamespace(
                    entity_id="binary_sensor.hall_motion", state="on",
                    attributes={"friendly_name": "Hall motion"},
                ),
            }))
        finally:
            smart_arm.async_track_state_change_event = original
        self.assertEqual(payloads[0]["source_kind"], "ha_binary_sensor")
        self.assertEqual(payloads[0]["state"], "on")

    def test_unknown_state_cannot_complete_open_then_close_trigger(self):
        async def scenario():
            manager = self._manager()
            rule = smart_arm.inspect_smart_arm_rule({
                "id": "exit",
                "name": "Exit",
                "source": {"kind": "sensor", "id": "front_door"},
                "trigger": {"type": "opens_then_closes", "window_seconds": 120},
                "action": {"alarm_action": "arm_away"},
            })
            manager._config()["rules"] = [rule]
            fired = []

            async def fire(*args, **kwargs):
                fired.append(True)

            manager._fire_or_block = fire
            manager._active = True
            await manager.async_handle_sensor_event({"sensor_id": "front_door", "state": "on"})
            await manager.async_handle_sensor_event({"sensor_id": "front_door", "state": "unknown"})
            return fired, manager._open_markers

        fired, markers = asyncio.run(scenario())
        self.assertEqual(fired, [])
        self.assertIn("exit", markers)

    def test_legacy_naive_refresh_timestamp_is_interpreted_as_utc(self):
        manager = self._manager()
        elapsed = manager._refresh_window_elapsed_seconds(
            {"requested_at": "2026-06-01T11:59:00"}
        )
        self.assertEqual(60, elapsed)
        self.assertEqual(
            "2026-06-01T12:01:00+00:00",
            manager._location_refresh_accepted_until(
                "2026-06-01T11:59:00", 120
            ),
        )

    def test_concurrent_reloads_are_serialized(self):
        async def scenario():
            manager = self._manager()
            active = 0
            maximum = 0

            async def teardown(*, clear_pending_handle=True):
                nonlocal active, maximum
                active += 1
                maximum = max(maximum, active)
                await asyncio.sleep(0)
                active -= 1

            async def setup(**_kwargs):
                await asyncio.sleep(0)

            manager._teardown_locked = teardown
            manager._setup_locked = setup
            await asyncio.gather(manager.async_reload(), manager.async_reload())
            return maximum

        self.assertEqual(asyncio.run(scenario()), 1)

    def test_inactive_manager_cannot_resurrect_timers_during_teardown(self):
        manager = self._manager()
        manager._active = False
        manager._tearing_down = True
        scheduled = []
        original_track = smart_arm.async_track_point_in_time
        smart_arm.async_track_point_in_time = (
            lambda *args, **kwargs: scheduled.append((args, kwargs))
        )
        try:
            profile = {
                "id": "phone",
                "enabled": True,
                "entities": ["person.owner"],
                "location_reliability": {
                    "stale_home_verification_enabled": True,
                },
            }
            manager._schedule_location_reliability_check(profile)
            manager._schedule_location_refresh_timeout(profile, 30)
            manager._schedule_pending({
                "id": "pending",
                "execute_at": "2099-01-01T00:00:00+00:00",
            })
        finally:
            smart_arm.async_track_point_in_time = original_track

        self.assertEqual(scheduled, [])
        self.assertEqual(manager._location_reliability_handles, {})
        self.assertEqual(manager._location_refresh_handles, {})
        self.assertIsNone(manager._pending_unsub)

    def test_existing_pending_action_cannot_be_overwritten(self):
        async def scenario():
            manager = self._manager()
            runtime = manager._config().setdefault("runtime", {})
            runtime["pending"] = {"id": "pending_first", "rule_id": "first"}
            rule = {
                "id": "second",
                "name": "Second",
                "source": {"id": "door"},
                "action": {"alarm_action": "arm_home", "delay_seconds": 30},
            }
            result = await manager._start_pending(rule, {}, {}, reason="test")
            return result, manager._config()["runtime"]["pending"]

        result, pending = asyncio.run(scenario())
        self.assertEqual(result["reason"], "pending_action_exists")
        self.assertEqual(pending["id"], "pending_first")

    def test_replaced_pending_callback_cannot_execute_new_pending_action(self):
        manager = self._manager()
        manager._active = True
        scheduled = []
        tracked = []

        def fake_track(_hass, callback, _when):
            def cancel():
                raise RuntimeError("cancel failed")

            tracked.append((callback, cancel))
            return cancel

        original = smart_arm.async_track_point_in_time
        smart_arm.async_track_point_in_time = fake_track
        manager._schedule_callback_result = scheduled.append
        try:
            first = {
                "id": "pending_first",
                "execute_at": "2026-06-01T12:05:00+00:00",
            }
            second = {
                "id": "pending_second",
                "execute_at": "2026-06-01T12:06:00+00:00",
            }
            manager._config()["runtime"]["pending"] = first
            manager._schedule_pending(first)
            manager._config()["runtime"]["pending"] = second
            manager._schedule_pending(second)
            tracked[0][0](datetime(2026, 6, 1, 12, 5, tzinfo=timezone.utc))
        finally:
            smart_arm.async_track_point_in_time = original

        self.assertEqual(scheduled, [])
        self.assertIs(manager._pending_unsub, tracked[1][1])

    def test_replaced_duration_callback_cannot_fire_new_rule_timer(self):
        async def scenario():
            manager = self._manager()
            manager._active = True
            scheduled = []
            tracked = []

            def fake_track(_hass, callback, _when):
                def cancel():
                    raise RuntimeError("cancel failed")

                tracked.append((callback, cancel))
                return cancel

            original = smart_arm.async_track_point_in_time
            smart_arm.async_track_point_in_time = fake_track
            manager._schedule_callback_result = scheduled.append
            rule = {
                "id": "door_open",
                "trigger": {"type": "active_for", "duration_seconds": 60},
            }
            try:
                manager._handle_duration_trigger(rule, {"state": "active"}, {})
                manager._handle_duration_trigger(rule, {"state": "idle"}, {"active": True})
                manager._handle_duration_trigger(rule, {"state": "active"}, {"active": False})
                tracked[0][0](
                    datetime(2026, 6, 1, 12, 1, tzinfo=timezone.utc)
                )
            finally:
                smart_arm.async_track_point_in_time = original
            return scheduled, tracked, manager

        scheduled, tracked, manager = asyncio.run(scenario())
        self.assertEqual(scheduled, [])
        self.assertIs(
            manager._duration_handles[("door_open", "active_for")],
            tracked[1][1],
        )

    def test_replaced_phone_departure_callback_cannot_execute_new_episode(self):
        async def scenario():
            manager = self._manager()
            scheduled = []
            tracked = []

            def fake_track(_hass, callback, _when):
                def cancel():
                    raise RuntimeError("cancel failed")

                tracked.append((callback, cancel))
                return cancel

            async def record(*_args, **_kwargs):
                return None

            manager._record_phone_departure_activity = record
            manager._presence_entity_diagnostic = lambda *_args: {}
            manager._resolve_location_departure_actor = lambda *_args: {
                "name": "Owner",
                "trigger_name": "Owner",
                "trigger_type": "person",
                "person_entity_id": "person.owner",
                "person_name": "Owner",
                "device_entity_id": None,
                "device_name": None,
                "type": "person",
                "source": "person.owner",
            }
            manager._presence_state_value = lambda *_args: "not_home"
            manager._presence_state_object = lambda *_args: None
            manager._schedule_callback_result = scheduled.append
            profile = {
                "id": "phone_owner",
                "name": "Owner leaves",
                "grace_minutes": 1,
                "target_action": "arm_away",
                "trigger_policy": "specific_person",
            }
            original = smart_arm.async_track_point_in_time
            smart_arm.async_track_point_in_time = fake_track
            try:
                await manager._start_location_episode(
                    profile, "person.owner"
                )
                await manager._start_location_episode(
                    profile, "person.owner"
                )
                tracked[0][0](
                    datetime(2026, 6, 1, 12, 1, tzinfo=timezone.utc)
                )
            finally:
                smart_arm.async_track_point_in_time = original
            return scheduled, tracked, manager

        scheduled, tracked, manager = asyncio.run(scenario())
        self.assertEqual(scheduled, [])
        self.assertIs(
            manager._location_handles["phone_owner"],
            tracked[1][1],
        )

    def test_failed_pending_cancel_restores_record_and_timer(self):
        async def scenario():
            manager = self._manager()
            pending = {
                "id": "pending_first",
                "rule_id": "missing",
                "execute_at": "2026-06-01T12:05:00+00:00",
            }
            manager._config().setdefault("runtime", {})["pending"] = pending

            async def fail_save(*args, **kwargs):
                raise RuntimeError("disk unavailable")

            scheduled = []
            manager._storage.save = fail_save
            manager._schedule_pending = lambda item, **kwargs: scheduled.append(item["id"])
            with self.assertRaisesRegex(RuntimeError, "disk unavailable"):
                await manager.async_cancel_pending()
            return manager._config()["runtime"]["pending"], scheduled

        pending, scheduled = asyncio.run(scenario())
        self.assertEqual(pending["id"], "pending_first")
        self.assertEqual(scheduled, ["pending_first"])

    def test_failed_pending_execution_restores_record_with_retry_timer(self):
        async def scenario():
            manager = self._manager()
            manager._config().setdefault("runtime", {})["pending"] = {
                "id": "pending_first",
                "rule_id": "missing",
                "execute_at": "2026-06-01T12:00:00+00:00",
            }

            async def fail_save(*args, **kwargs):
                raise RuntimeError("disk unavailable")

            scheduled = []
            manager._storage.save = fail_save
            manager._schedule_pending = lambda item, **kwargs: scheduled.append((item["id"], kwargs.get("when")))
            with self.assertRaisesRegex(RuntimeError, "disk unavailable"):
                await manager.async_execute_pending()
            return manager._config()["runtime"]["pending"], scheduled

        pending, scheduled = asyncio.run(scenario())
        self.assertEqual(pending["id"], "pending_first")
        self.assertEqual(scheduled[0][0], "pending_first")
        self.assertIsNotNone(scheduled[0][1])

    def test_same_day_schedule_matches_inside_only(self):
        manager = self._manager()
        schedule = {
            "mode": "scheduled",
            "timezone": "UTC",
            "start": "09:00",
            "end": "17:00",
            "days": ["mon"],
        }
        self.assertTrue(manager.schedule_status(schedule, datetime(2026, 6, 1, 10, 0, tzinfo=timezone.utc))["active"])
        self.assertFalse(manager.schedule_status(schedule, datetime(2026, 6, 1, 18, 0, tzinfo=timezone.utc))["active"])

    def test_blank_schedule_timezone_follows_home_assistant_timezone(self):
        manager = self._manager()
        manager._hass.config.time_zone = "Europe/Lisbon"
        schedule = {
            "mode": "scheduled",
            "timezone": "",
            "start": "09:00",
            "end": "17:00",
            "days": ["mon"],
        }
        self.assertTrue(manager.schedule_status(schedule, datetime(2026, 6, 1, 8, 30, tzinfo=timezone.utc))["active"])
        manager._hass.config.time_zone = "America/New_York"
        self.assertFalse(manager.schedule_status(schedule, datetime(2026, 6, 1, 8, 30, tzinfo=timezone.utc))["active"])
    def test_overnight_schedule_uses_selected_start_day(self):
        manager = self._manager()
        schedule = {
            "mode": "scheduled",
            "timezone": "UTC",
            "start": "22:00",
            "end": "06:00",
            "days": ["mon"],
        }
        self.assertTrue(manager.schedule_status(schedule, datetime(2026, 6, 1, 22, 30, tzinfo=timezone.utc))["active"])
        self.assertTrue(manager.schedule_status(schedule, datetime(2026, 6, 2, 2, 0, tzinfo=timezone.utc))["active"])
        self.assertFalse(manager.schedule_status(schedule, datetime(2026, 6, 2, 12, 0, tzinfo=timezone.utc))["active"])

    def test_disabled_schedule_is_inactive(self):
        manager = self._manager()
        status = manager.schedule_status({"mode": "disabled"}, datetime(2026, 6, 1, 10, 0, tzinfo=timezone.utc))
        self.assertFalse(status["active"])
        self.assertEqual(status["reason"], "schedule_disabled")

    def test_missing_runtime_defaults_are_added(self):
        config = smart_arm.normalize_smart_arm_config(
            {
                "enabled": True,
                "rules": [
                    {
                        "id": "rule1",
                        "name": "Leave",
                        "source": {"kind": "sensor", "id": "door"},
                        "action": {"alarm_action": "arm_away"},
                    }
                ],
            }
        )
        self.assertEqual(config["runtime"], {"pending": None})
        self.assertEqual(config["rules"][0]["action"]["alarm_action"], "arm_away")
        self.assertEqual(config["location_aware_arming"], {
            "enabled": False,
            "profiles": [],
            "household_guard": {
                "enabled": True,
                "unknown_policy": "ignore",
                "extra_entities": [],
                "peer_refresh": {"enabled": True, "max_wait_seconds": 60, "confirm_departing": True},
            },
        })

    def test_location_aware_profile_normalizes_under_smart_arm_config(self):
        config = smart_arm.normalize_smart_arm_config(
            {
                "location_aware_arming": {
                    "enabled": True,
                    "profiles": [
                        {
                            "name": "Maria leaves",
                            "enabled": True,
                            "safety_acknowledged": True,
                            "primary_entity": "person.maria",
                            "target_action": "arm_home",
                        }
                    ]
                }
            }
        )
        self.assertTrue(config["location_aware_arming"]["enabled"])
        profile = config["location_aware_arming"]["profiles"][0]
        self.assertEqual(profile["primary_entity"], "person.maria")
        self.assertEqual(profile["entities"], ["person.maria"])
        self.assertEqual(profile["target_action"], "arm_home")

    def test_location_aware_quick_arm_profile_requires_explicit_target_and_user_for_no_pin(self):
        profile = smart_arm.inspect_location_aware_profile(
            {
                "name": "Maria leaves",
                "enabled": True,
                "safety_acknowledged": True,
                "primary_entity": "person.maria",
                "target_action": "arm_away",
                "behavior": "quick_arm_prompt",
                "quick_arm_authentication": "no_pin",
            }
        )
        self.assertEqual(profile["behavior"], "quick_arm_prompt")
        self.assertIn("notification_target_required", profile["validation_errors"])
        self.assertIn("quick_arm_device_required", profile["validation_errors"])
        self.assertIn("quick_arm_user_required", profile["validation_errors"])
        self.assertIn("quick_arm_no_pin_ack_required", profile["validation_errors"])

        ready = smart_arm.inspect_location_aware_profile(
            {
                "name": "Maria leaves",
                "enabled": True,
                "safety_acknowledged": True,
                "primary_entity": "person.maria",
                "target_action": "arm_away",
                "behavior": "quick_arm_prompt",
                "quick_arm_device_id": "mobile_app_maria",
                "assigned_user_id": "maria",
                "quick_arm_authentication": "no_pin",
                "no_pin_acknowledged": True,
                "confirmation_route": "initiator_plus_selected",
                "confirmation_targets": ["admins"],
            }
        )
        self.assertEqual(ready["validation_errors"], [])
        self.assertEqual(ready["status"], "ready")
        self.assertEqual(ready["quick_arm_device_id"], "mobile_app_maria")
        self.assertEqual(ready["assigned_user_id"], "maria")
        self.assertEqual(ready["confirmation_route"], "initiator_plus_selected")
        self.assertEqual(ready["confirmation_targets"], ["admins"])

    def test_quick_arm_route_targets_only_the_explicit_assigned_device(self):
        manager = self._manager()
        manager._storage.data["notifications"]["devices"]["mobile_app_admin"] = {
            "name": "Admin phone",
            "service": "notify.mobile_app_admin",
            "enabled": True,
        }
        profile = {
            "behavior": "quick_arm_prompt",
            "quick_arm_device_id": "mobile_app_maria",
            "quick_arm_authentication": "pin_required",
            "notification_target": {
                "devices": ["mobile_app_maria", "mobile_app_admin"],
                "groups": [],
            },
        }

        route = manager._resolve_location_quick_arm_target(profile)

        self.assertTrue(route["ok"])
        self.assertEqual(route["device_ids"], ["mobile_app_maria"])

    def test_no_pin_quick_arm_requires_current_device_user_assignment(self):
        manager = self._manager()
        profile = {
            "behavior": "quick_arm_prompt",
            "quick_arm_device_id": "mobile_app_maria",
            "quick_arm_authentication": "no_pin",
            "assigned_user_id": "maria",
            "notification_target": {"devices": ["mobile_app_maria"], "groups": []},
        }

        ready = manager._resolve_location_quick_arm_target(profile)
        manager._storage.data["notifications"]["devices"]["mobile_app_maria"]["companion_security"]["assigned_user_id"] = "alex"
        rejected = manager._resolve_location_quick_arm_target(profile)

        self.assertTrue(ready["ok"])
        self.assertFalse(rejected["ok"])
        self.assertEqual(rejected["reason"], "quick_arm_device_assignment_mismatch")
        self.assertEqual(rejected["device_ids"], [])

    def test_location_aware_auto_arm_profile_requires_notification_target(self):
        profile = smart_arm.inspect_location_aware_profile(
            {
                "name": "Maria leaves",
                "enabled": True,
                "safety_acknowledged": True,
                "primary_entity": "person.maria",
                "target_action": "arm_away",
                "behavior": "auto_arm",
            }
        )
        self.assertIn("notification_target_required", profile["validation_errors"])

        ready = smart_arm.inspect_location_aware_profile(
            {
                "name": "Maria leaves",
                "enabled": True,
                "safety_acknowledged": True,
                "primary_entity": "person.maria",
                "target_action": "arm_away",
                "behavior": "auto_arm",
                "notification_target": {"devices": ["mobile_app_maria"]},
            }
        )
        self.assertEqual(ready["validation_errors"], [])
        self.assertEqual(ready["quick_arm_device_id"], "mobile_app_maria")

    def test_location_aware_unknown_state_is_unsafe(self):
        self.assertEqual(smart_arm._location_state_kind("unknown"), "unsafe")
        self.assertEqual(smart_arm._location_state_kind("unavailable"), "unsafe")
        self.assertEqual(smart_arm._location_state_kind("home"), "home")
        self.assertEqual(smart_arm._location_state_kind("Work"), "away")

    def test_location_aware_conditions_block_only_when_matched(self):
        manager = self._manager()
        manager._hass.states = {
            "input_boolean.guest_home": types.SimpleNamespace(state="off"),
        }
        profile = {
            "conditions": [
                {
                    "id": "guest",
                    "enabled": True,
                    "entity_id": "input_boolean.guest_home",
                    "operator": "state_equals",
                    "value": "on",
                }
            ]
        }
        self.assertTrue(manager._location_conditions_allow(profile)["ok"])

        manager._hass.states["input_boolean.guest_home"] = types.SimpleNamespace(state="on")
        status = manager._location_conditions_allow(profile)
        self.assertFalse(status["ok"])
        self.assertEqual(status["reason"], "location_condition_failed")

    def test_location_aware_startup_already_away_does_not_arm(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        class FakeStates(dict):
            def async_all(self, domain=None):
                values = list(self.values())
                return [item for item in values if domain is None or item.entity_id.startswith(f"{domain}.")]

        commands = []

        class FakeAlarm:
            _state = "disarmed"

            async def async_execute_card_command(self, *args, **kwargs):
                commands.append((args, kwargs))
                return {"accepted": True}

        manager = self._manager()
        manager._hass.states = FakeStates({"person.maria": FakeState("person.maria", "not_home")})
        manager._alarm_entity = FakeAlarm()
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "name": "Maria leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "person.maria",
                    "entities": ["person.maria"],
                    "target_action": "arm_home",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "grace_minutes": 0,
                }
            ]
        }

        async def run():
            await manager.async_setup()
            await manager.async_handle_presence_state_change("person.maria", "not_home", "not_home")

        asyncio.run(run())
        self.assertEqual(commands, [])

    def test_location_aware_home_to_away_requests_arm_through_alarm_pipeline(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        class FakeStates(dict):
            def async_all(self, domain=None):
                values = list(self.values())
                return [item for item in values if domain is None or item.entity_id.startswith(f"{domain}.")]

        commands = []

        class FakeAlarm:
            _state = "disarmed"

            async def async_execute_card_command(self, command, **kwargs):
                commands.append((command, kwargs))
                return {"accepted": True}

        manager = self._manager()
        manager._hass.states = FakeStates({"person.maria": FakeState("person.maria", "home")})
        manager._alarm_entity = FakeAlarm()
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "name": "Maria leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "person.maria",
                    "entities": ["person.maria"],
                    "target_action": "arm_home",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "grace_minutes": 0,
                }
            ]
        }

        async def run():
            await manager.async_setup()
            manager._hass.states["person.maria"] = FakeState("person.maria", "not_home")
            await manager.async_handle_presence_state_change("person.maria", "home", "not_home")

        asyncio.run(run())
        self.assertEqual(commands[0][0], "arm_home")
        self.assertEqual(commands[0][1]["source"], "location_aware_auto_arm")

    def test_location_aware_auto_arm_blocks_when_notification_target_unavailable(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        commands = []

        class FakeAlarm:
            _state = "disarmed"

            async def async_execute_card_command(self, command, **kwargs):
                commands.append((command, kwargs))
                return {"accepted": True}

        manager = self._manager()
        manager._hass.states = {"person.maria": FakeState("person.maria", "not_home")}
        manager._alarm_entity = FakeAlarm()
        manager._storage.data["notifications"]["devices"]["mobile_app_maria"]["enabled"] = False
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Maria leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "person.maria",
                    "entities": ["person.maria"],
                    "target_action": "arm_home",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "grace_minutes": 0,
                }
            ],
        }
        manager._location_runtime["loc1"] = {
            "entity_states": {},
            "episode": {"id": "episode1", "trigger_entity": "person.maria", "status": "pending"},
        }

        result = asyncio.run(manager.async_execute_location_episode("loc1"))
        self.assertFalse(result["ok"])
        self.assertEqual(result["reason"], "notification_target_unavailable")
        self.assertEqual(commands, [])

    def test_location_aware_monitor_only_completes_without_alarm_command(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        commands = []

        class FakeAlarm:
            _state = "disarmed"

            async def async_execute_card_command(self, command, **kwargs):
                commands.append((command, kwargs))
                return {"accepted": True}

        manager = self._manager()
        manager._hass.states = {"person.maria": FakeState("person.maria", "not_home")}
        manager._alarm_entity = FakeAlarm()
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Maria leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "person.maria",
                    "entities": ["person.maria"],
                    "target_action": "arm_home",
                    "behavior": "monitor_only",
                }
            ]
        }
        manager._location_runtime["loc1"] = {
            "entity_states": {},
            "episode": {"id": "episode1", "trigger_entity": "person.maria", "status": "pending"},
        }

        result = asyncio.run(manager.async_execute_location_episode("loc1"))
        self.assertTrue(result["ok"])
        self.assertEqual(result["reason"], "monitor_only")
        self.assertEqual(commands, [])

    def test_location_action_context_uses_departure_actor_name(self):
        class FakeState:
            def __init__(self, entity_id, state, friendly_name):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": friendly_name}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._hass.states = {"person.maria": FakeState("person.maria", "not_home", "Maria")}
        profile = {
            "id": "loc1",
            "name": "Maria leaves",
            "primary_entity": "person.maria",
            "recent_update_hours": 24,
        }

        context = manager._location_action_context(
            "arm_away",
            profile,
            {"id": "episode1", "trigger_entity": "person.maria"},
        )

        self.assertEqual(context["departure_entity_name"], "Maria")
        self.assertEqual(context["departure_actor_name"], "Maria")
        self.assertEqual(context["departure_actor_type"], "person")
        self.assertEqual(context["departure_trigger_entity_id"], "person.maria")
        self.assertNotEqual(context["departure_entity_name"], "?")

    def test_location_action_context_preserves_episode_actor_snapshot(self):
        manager = self._manager()
        profile = {
            "id": "loc1",
            "name": "Departure profile",
            "primary_entity": "person.maria",
            "recent_update_hours": 24,
        }

        context = manager._location_action_context(
            "arm_home",
            profile,
            {"id": "episode1", "trigger_entity": "person.maria", "trigger_entity_name": "Maria phone"},
        )

        self.assertEqual(context["departure_entity_name"], "Maria phone")

    def test_location_actor_resolves_person_associated_with_tracker(self):
        class FakeState:
            def __init__(self, entity_id, state, friendly_name, source=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": friendly_name}
                if source:
                    self.attributes["source"] = source
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._hass.states = {
            "device_tracker.household_phone": FakeState("device_tracker.household_phone", "not_home", "Household phone"),
            "person.household_member": FakeState("person.household_member", "not_home", "Household member", "device_tracker.household_phone"),
        }
        actor = manager._resolve_location_departure_actor(
            {"id": "loc1", "name": "Departure profile", "primary_entity": "device_tracker.household_phone"},
            "device_tracker.household_phone",
        )

        self.assertEqual(actor["name"], "Household member")
        self.assertEqual(actor["type"], "person")
        self.assertEqual(actor["device_name"], "Household phone")

    def test_location_aware_readiness_missing_home_zone_blocks(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._hass.states = {"person.maria": FakeState("person.maria", "home")}
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Maria leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "person.maria",
                    "entities": ["person.maria"],
                    "target_action": "arm_away",
                }
            ],
        }

        readiness = manager.location_readiness()["profiles"][0]
        self.assertEqual(readiness["status"], "needs_home_zone")
        self.assertIn("needs_home_zone", readiness["automation_blocking"])

    def test_location_aware_zone_only_tracker_is_map_warning_not_blocker(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._hass.states = {
            "zone.home": FakeState("zone.home", "zoning", {"friendly_name": "Home", "latitude": 38.7, "longitude": -9.1, "radius": 100}),
            "device_tracker.phone": FakeState("device_tracker.phone", "home", {"friendly_name": "Phone"}),
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                }
            ],
        }

        readiness = manager.location_readiness()["profiles"][0]
        self.assertEqual(readiness["status"], "waiting_for_departure")
        self.assertEqual(readiness["automation_blocking"], [])
        self.assertIn("coordinates_unavailable", readiness["map_warnings"])

    def test_location_monitoring_count_is_not_reduced_by_readiness_blockers(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._active = True
        manager._location_state_unsub = lambda: None
        manager._hass.states = {
            "zone.home": FakeState("zone.home", "zoning", {
                "friendly_name": "Home", "latitude": 38.7,
                "longitude": -9.1, "radius": 100,
            }),
            "person.maria": FakeState("person.maria", "home"),
        }
        manager._storage.data["notifications"]["devices"]["mobile_app_maria"]["enabled"] = False
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [{
                "id": "loc1",
                "name": "Maria leaves",
                "enabled": True,
                "safety_acknowledged": True,
                "primary_entity": "person.maria",
                "entities": ["person.maria"],
                "target_action": "arm_away",
                "notification_target": {"devices": ["mobile_app_maria"]},
            }],
        }

        readiness = manager.location_readiness()
        self.assertEqual(readiness["enabled_profile_count"], 1)
        self.assertEqual(readiness["monitoring_profile_count"], 1)
        self.assertEqual(readiness["ready_profile_count"], 0)
        self.assertEqual(readiness["needs_attention_profile_count"], 1)
        self.assertEqual(readiness["active_profile_count"], 0)

    def test_unchanged_config_reload_can_restore_pending_departure_timer(self):
        manager = self._manager()
        manager._active = True
        manager._config()["location_aware_arming"] = {
            "enabled": True,
            "profiles": [{
                "id": "loc1",
                "name": "Maria leaves",
                "enabled": True,
                "safety_acknowledged": True,
                "primary_entity": "person.maria",
                "entities": ["person.maria"],
                "target_action": "arm_away",
                "notification_target": {"devices": ["mobile_app_maria"]},
            }],
        }
        episode = {
            "id": "episode1",
            "status": "pending",
            "completed": False,
            "execute_at": "2026-06-01T12:05:00+00:00",
        }
        manager._location_runtime = {"loc1": {"episode": episode, "reliability": {}}}
        scheduled = []
        original = smart_arm.async_track_point_in_time
        smart_arm.async_track_point_in_time = lambda _hass, _callback, when: scheduled.append(when) or (lambda: None)
        try:
            manager._baseline_location_runtime(preserve_episodes=True)
            manager._restore_location_episode_handles()
        finally:
            smart_arm.async_track_point_in_time = original

        self.assertIs(manager._location_runtime["loc1"]["episode"], episode)
        self.assertEqual(scheduled, [datetime(2026, 6, 1, 12, 5, tzinfo=timezone.utc)])

    def test_location_aware_grace_radius_is_diagnostic_without_coordinates(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._hass.states = {
            "zone.home": FakeState("zone.home", "zoning", {"friendly_name": "Home", "latitude": 38.7, "longitude": -9.1, "radius": 100}),
            "device_tracker.phone": FakeState("device_tracker.phone", "not_home", {"friendly_name": "Phone"}),
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "grace_radius_enabled": True,
                    "grace_radius_distance": 50,
                    "grace_radius_unit": "m",
                }
            ],
        }

        readiness = manager.location_readiness()["profiles"][0]
        self.assertEqual(readiness["status"], "waiting_for_departure")
        self.assertEqual(readiness["automation_blocking"], [])
        self.assertIn("coordinates_unavailable", readiness["map_warnings"])

    def test_location_aware_grace_radius_does_not_block_near_home_departure(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._hass.states = {
            "zone.home": FakeState("zone.home", "zoning", {"friendly_name": "Home", "latitude": 38.7, "longitude": -9.1, "radius": 100}),
            "device_tracker.phone": FakeState(
                "device_tracker.phone",
                "not_home",
                {"friendly_name": "Phone", "latitude": 38.7, "longitude": -9.0987},
            ),
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "grace_radius_enabled": True,
                    "grace_radius_distance": 75,
                    "grace_radius_unit": "m",
                }
            ],
        }

        result = asyncio.run(manager.async_test_location_profile("loc1"))
        self.assertTrue(result["would_arm"])
        self.assertEqual(result["reason"], "allowed")
        self.assertTrue(result["checks"]["departure"]["ok"])

    def test_location_reliability_defaults_are_normalized(self):
        profile = smart_arm.inspect_location_aware_profile(
            {
                "id": "loc1",
                "name": "Phone leaves",
                "primary_entity": "device_tracker.phone",
                "entities": ["device_tracker.phone"],
                "safety_acknowledged": True,
                "notification_target": {"devices": ["mobile_app_maria"]},
            }
        )

        reliability = profile["location_reliability"]
        self.assertFalse(reliability["stale_home_verification_enabled"])
        self.assertEqual(reliability["maximum_home_update_age_seconds"], 1800)
        self.assertEqual(reliability["minimum_refresh_interval_seconds"], 3600)
        self.assertEqual(reliability["refresh_response_window_seconds"], 60)
        self.assertEqual(reliability["late_refresh_response_window_seconds"], 900)

    def test_location_reliability_stale_home_status_uses_companion_route(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._hass.states = {
            "device_tracker.phone": FakeState("device_tracker.phone", "home", {"friendly_name": "Phone"}),
        }
        profile = smart_arm.inspect_location_aware_profile(
            {
                "id": "loc1",
                "name": "Phone leaves",
                "enabled": True,
                "safety_acknowledged": True,
                "primary_entity": "device_tracker.phone",
                "entities": ["device_tracker.phone"],
                "notification_target": {"devices": ["mobile_app_maria"]},
                "location_reliability": {"stale_home_verification_enabled": True, "maximum_home_update_age_seconds": 600},
            }
        )

        status = manager.location_reliability_status(payload=profile)["profiles"][0]
        self.assertTrue(status["stale_home"])
        self.assertEqual(status["status"], "stale_home_refresh_available")
        self.assertTrue(status["refresh_capability"]["supported"])

    def test_manual_location_refresh_requests_companion_without_alarm_action(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc)

        records = []

        async def fake_refresh(*args, **kwargs):
            return {
                "ok": True,
                "accepted": True,
                "history_id": "hist1",
                "receipt_requested": True,
                "device_id": kwargs.get("device_id"),
                "notify_service": kwargs.get("notify_service"),
            }

        async def fake_record(*args, **kwargs):
            records.append(kwargs)
            return "recorded"

        manager = self._manager()
        manager._hass.states = {
            "device_tracker.phone": FakeState("device_tracker.phone", "home", {"friendly_name": "Phone"}),
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": False,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "location_reliability": {"stale_home_verification_enabled": True, "maximum_home_update_age_seconds": 600},
                }
            ],
        }
        original = smart_arm._async_request_companion_location_refresh
        original_record = smart_arm._record_phone_departure_activity
        smart_arm._async_request_companion_location_refresh = fake_refresh
        smart_arm._record_phone_departure_activity = fake_record
        try:
            result = asyncio.run(manager.async_request_location_refresh("loc1", manual=True, reason="manual_test"))
        finally:
            smart_arm._async_request_companion_location_refresh = original
            smart_arm._record_phone_departure_activity = original_record

        self.assertTrue(result["requested"])
        self.assertTrue(result["no_alarm_action_performed"])
        self.assertEqual(result["entity_id"], "device_tracker.phone")
        self.assertEqual(result["refresh_mode"], "runtime")
        self.assertEqual(result["ttl_seconds"], 30)
        pending = result["runtime"]["pending_request"]
        # The configured answer window is honored; the command TTL stays short.
        self.assertEqual(pending["response_window_seconds"], 60)
        self.assertEqual(pending["device_id"], "mobile_app_maria")
        self.assertEqual(pending["command_stages"][0]["command"], "request_location_update")
        self.assertEqual(pending["command_stages"][0]["stage"], "primary_location_update")
        self.assertEqual(records[0]["event_type"], "location_refresh_command_accepted")
        self.assertIsNone(records[0]["coordinate_state"])

    def test_forced_location_refresh_bypasses_debug_gates(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        calls = []

        async def fake_refresh(*args, **kwargs):
            calls.append(kwargs)
            return {
                "ok": True,
                "accepted": True,
                "history_id": "hist_force",
                "receipt_requested": True,
                "device_id": kwargs.get("device_id"),
                "notify_service": kwargs.get("notify_service"),
            }

        manager = self._manager()
        manager._hass.states = {
            "device_tracker.phone": FakeState("device_tracker.phone", "away", {"friendly_name": "Phone"}),
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": False,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": False,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "location_reliability": {
                        "stale_home_verification_enabled": True,
                        "minimum_refresh_interval_seconds": 3600,
                    },
                }
            ],
        }
        runtime = manager._location_runtime_for("loc1").setdefault("reliability", {})
        runtime["pending_request"] = {"id": "old_refresh", "entity_id": "device_tracker.phone"}
        runtime["last_refresh_requested_at"] = "2026-06-01T11:59:30+00:00"

        original = smart_arm._async_request_companion_location_refresh
        smart_arm._async_request_companion_location_refresh = fake_refresh
        try:
            normal = asyncio.run(manager.async_request_location_refresh("loc1", manual=True, reason="manual_test"))
            forced = asyncio.run(manager.async_request_location_refresh("loc1", manual=True, reason="manual_debug_refresh", force=True))
        finally:
            smart_arm._async_request_companion_location_refresh = original

        self.assertFalse(normal["requested"])
        self.assertEqual(normal["reason"], "location_profile_disabled")
        self.assertTrue(forced["requested"])
        self.assertTrue(forced["force"])
        self.assertEqual(forced["preflight"]["state"], "away")
        self.assertEqual(len(calls), 1)
        self.assertEqual(calls[0]["mode"], "runtime")
        self.assertEqual(calls[0]["ttl_seconds"], 30)
        pending = forced["runtime"]["pending_request"]
        self.assertNotEqual(pending["id"], "old_refresh")
        self.assertTrue(pending["force"])

    def test_full_debug_location_refresh_sends_staged_fallback_commands(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        calls = []

        async def fake_refresh(*args, **kwargs):
            calls.append(kwargs)
            return {
                "ok": True,
                "accepted": True,
                "history_id": f"hist_{kwargs.get('command_stage')}",
                "delivery_id": f"delivery_{kwargs.get('command_stage')}",
                "receipt_requested": True,
                "device_id": kwargs.get("device_id"),
                "notify_service": kwargs.get("notify_service"),
                "command": kwargs.get("command"),
                "command_stage": kwargs.get("command_stage"),
                "refresh_mode": kwargs.get("mode"),
                "ttl_seconds": kwargs.get("ttl_seconds"),
            }

        manager = self._manager()
        manager._storage.data["notifications"]["devices"]["mobile_app_maria"]["runtime"] = {
            "detected_platform": "android",
            "detected_platform_confidence": "high",
        }
        manager._hass.states = {
            "device_tracker.phone": FakeState("device_tracker.phone", "away", {"friendly_name": "Phone"}),
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": False,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": False,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                }
            ],
        }

        original = smart_arm._async_request_companion_location_refresh
        smart_arm._async_request_companion_location_refresh = fake_refresh
        try:
            result = asyncio.run(manager.async_request_location_refresh(
                "loc1",
                manual=True,
                reason="manual_debug_refresh",
                mode="full_debug",
                force=True,
                bypass_cooldown=True,
                allow_sensor_update_fallback=True,
                allow_high_accuracy_pulse=True,
            ))
        finally:
            smart_arm._async_request_companion_location_refresh = original

        self.assertTrue(result["requested"])
        self.assertEqual(result["refresh_mode"], "full_debug")
        self.assertEqual(result["ttl_seconds"], 120)
        self.assertEqual([call["command_stage"] for call in calls], [
            "primary_location_update",
            "android_high_accuracy_on",
            "sensor_update_fallback",
            "post_high_accuracy_location_update",
            "android_high_accuracy_off",
        ])
        self.assertEqual(calls[1]["high_accuracy_action"], "force_on")
        self.assertEqual(calls[-1]["high_accuracy_action"], "force_off")
        self.assertTrue(all(call["mode"] == "full_debug" for call in calls))
        self.assertTrue(all(call["ttl_seconds"] == 120 for call in calls))

    def test_location_refresh_timeout_never_arms(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc)

        manager = self._manager()
        manager._hass.states = {"device_tracker.phone": FakeState("device_tracker.phone", "home")}
        profile = {
            "id": "loc1",
            "name": "Phone leaves",
            "enabled": True,
            "safety_acknowledged": True,
            "primary_entity": "device_tracker.phone",
            "entities": ["device_tracker.phone"],
            "target_action": "arm_away",
            "notification_target": {"devices": ["mobile_app_maria"]},
            "location_reliability": {"stale_home_verification_enabled": True},
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [profile],
        }
        runtime = manager._location_runtime_for("loc1").setdefault("reliability", {})
        runtime["pending_request"] = {
            "id": "refresh1",
            "entity_id": "device_tracker.phone",
            "requested_at": "2026-06-01T12:00:00+00:00",
        }

        result = asyncio.run(manager._complete_location_refresh_timeout("loc1"))
        self.assertEqual(result["status"], "no_timely_response")
        pending = manager._location_runtime_for("loc1")["reliability"].get("pending_request")
        self.assertIsNotNone(pending)
        self.assertEqual(pending["status"], "no_timely_response")

        result = asyncio.run(manager._complete_location_refresh_timeout("loc1", stage="final"))
        self.assertEqual(result["status"], "no_phone_ack")
        self.assertEqual(result["reason"], "location_refresh_no_phone_ack")
        self.assertIsNone(manager._location_runtime_for("loc1")["reliability"].get("pending_request"))

    def test_location_refresh_person_profile_accepts_source_tracker_event(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None, updated=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = updated or datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        manager = self._manager()
        manager._hass.states = {
            "person.maria": FakeState(
                "person.maria",
                "home",
                {"friendly_name": "Maria", "source": "device_tracker.maria_phone"},
            ),
            "device_tracker.maria_phone": FakeState(
                "device_tracker.maria_phone",
                "home",
                {"friendly_name": "Maria phone", "latitude": 38.7, "longitude": -9.1},
            ),
        }
        profile = {
            "id": "loc1",
            "name": "Maria leaves",
            "enabled": True,
            "safety_acknowledged": True,
            "primary_entity": "person.maria",
            "entities": ["person.maria"],
            "target_action": "arm_away",
            "notification_target": {"devices": ["mobile_app_maria"]},
            "location_reliability": {"stale_home_verification_enabled": True},
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [profile],
        }
        runtime = manager._location_runtime_for("loc1").setdefault("reliability", {})
        runtime["pending_request"] = {
            "id": "refresh1",
            "entity_id": "person.maria",
            "requested_at": "2026-06-01T11:59:30+00:00",
        }

        new_tracker = FakeState(
            "device_tracker.maria_phone",
            "home",
            {"friendly_name": "Maria phone", "latitude": 38.7, "longitude": -9.1},
            updated=datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc),
        )
        result = asyncio.run(manager._handle_location_reliability_state_event(
            "device_tracker.maria_phone",
            None,
            new_tracker,
        ))

        self.assertEqual(len(result["results"]), 1)
        self.assertEqual(result["results"][0]["response_entity_id"], "device_tracker.maria_phone")
        self.assertEqual(result["results"][0]["entity_id"], "person.maria")
        self.assertEqual(result["results"][0]["reason"], "source_tracker_updated_still_home")
        self.assertIsNone(manager._location_runtime_for("loc1")["reliability"].get("pending_request"))

    def test_location_refresh_records_companion_update_trigger_diagnostic(self):
        class FakeState:
            def __init__(self, entity_id, state, updated=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": "Last Update Trigger"}
                self.last_changed = updated or datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        records = []

        async def fake_record(*args, **kwargs):
            records.append((args, kwargs))
            return "recorded"

        manager = self._manager()
        profile = {
            "id": "loc1",
            "name": "Maria leaves",
            "enabled": True,
            "safety_acknowledged": True,
            "primary_entity": "person.maria",
            "entities": ["person.maria"],
            "target_action": "arm_away",
            "notification_target": {"devices": ["mobile_app_maria"]},
            "location_reliability": {"stale_home_verification_enabled": True},
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [profile],
        }
        runtime = manager._location_runtime_for("loc1").setdefault("reliability", {})
        runtime["pending_request"] = {
            "id": "refresh1",
            "entity_id": "person.maria",
            "requested_at": "2026-06-01T11:59:30+00:00",
            "last_update_trigger_entities": ["sensor.maria_phone_last_update_trigger"],
        }

        original = smart_arm._record_phone_departure_activity
        smart_arm._record_phone_departure_activity = fake_record
        try:
            result = asyncio.run(manager._handle_location_refresh_trigger_event(
                "sensor.maria_phone_last_update_trigger",
                FakeState("sensor.maria_phone_last_update_trigger", "Manual", datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc)),
                FakeState("sensor.maria_phone_last_update_trigger", "Push Notification"),
            ))
        finally:
            smart_arm._record_phone_departure_activity = original

        self.assertEqual(len(result["results"]), 1)
        pending = manager._location_runtime_for("loc1")["reliability"]["pending_request"]
        self.assertEqual(pending["last_update_trigger_after"], "Push Notification")
        self.assertEqual(len(records), 1)
        self.assertEqual(records[0][1]["event_type"], "location_refresh_update_trigger_observed")
        self.assertEqual(records[0][1]["reason"], "last_update_trigger_push_notification")

    def test_location_refresh_timeout_reports_phone_ack_without_tracker_update(self):
        class FakeState:
            def __init__(self, entity_id, state, updated=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = updated or datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        manager = self._manager()
        manager._hass.states = {
            "device_tracker.phone": FakeState("device_tracker.phone", "home"),
        }
        manager._storage.data.setdefault("notifications", {}).setdefault("history", {})["records"] = [
            {
                "id": "hist1",
                "receipt_requested": True,
                "receipt_state": "receipt_confirmed",
                "receipt_match_type": "token_only",
                "receipt_confirmed_at": "2026-06-01T12:00:10+00:00",
                "device_delivery_status": "confirmed",
            }
        ]
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                }
            ],
        }
        runtime = manager._location_runtime_for("loc1").setdefault("reliability", {})
        runtime["pending_request"] = {
            "id": "refresh1",
            "entity_id": "device_tracker.phone",
            "requested_at": "2026-06-01T12:00:00+00:00",
            "notification_history_id": "hist1",
        }

        result = asyncio.run(manager._complete_location_refresh_timeout("loc1", stage="final"))

        self.assertEqual(result["status"], "phone_ack_no_tracker_update")
        self.assertEqual(result["reason"], "location_refresh_phone_ack_no_tracker_update")
        self.assertIn("companion_receipt", result["command_ack_sources"])
        self.assertEqual(result["companion_receipt_match_type"], "token_only")

    def test_location_refresh_timeout_uses_last_update_trigger_as_command_ack_only(self):
        class FakeState:
            def __init__(self, entity_id, state, updated=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = updated or datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        manager = self._manager()
        manager._hass.states = {
            "device_tracker.phone": FakeState("device_tracker.phone", "home"),
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                }
            ],
        }
        runtime = manager._location_runtime_for("loc1").setdefault("reliability", {})
        runtime["pending_request"] = {
            "id": "refresh1",
            "entity_id": "device_tracker.phone",
            "requested_at": "2026-06-01T12:00:00+00:00",
            "last_update_trigger_entity_id": "sensor.phone_last_update_trigger",
            "last_update_trigger_after": "Push Notification",
            "last_update_trigger_changed_at": "2026-06-01T12:00:05+00:00",
        }

        result = asyncio.run(manager._complete_location_refresh_timeout("loc1", stage="final"))

        self.assertEqual(result["status"], "phone_ack_no_tracker_update")
        self.assertEqual(result["reason"], "location_refresh_phone_ack_no_tracker_update")
        self.assertIn("last_update_trigger", result["command_ack_sources"])
        self.assertEqual(result["last_update_trigger_after"], "Push Notification")

    def test_location_refresh_timeout_reconciles_recent_source_tracker_update(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None, updated=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = updated or datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        manager = self._manager()
        manager._hass.states = {
            "person.maria": FakeState(
                "person.maria",
                "home",
                {"friendly_name": "Maria", "source": "device_tracker.maria_phone"},
                updated=datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc),
            ),
            "device_tracker.maria_phone": FakeState(
                "device_tracker.maria_phone",
                "home",
                {"friendly_name": "Maria phone", "latitude": 38.7, "longitude": -9.1},
                updated=datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc),
            ),
        }
        profile = {
            "id": "loc1",
            "name": "Maria leaves",
            "enabled": True,
            "safety_acknowledged": True,
            "primary_entity": "person.maria",
            "entities": ["person.maria"],
            "target_action": "arm_away",
            "notification_target": {"devices": ["mobile_app_maria"]},
            "location_reliability": {"stale_home_verification_enabled": True},
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [profile],
        }
        runtime = manager._location_runtime_for("loc1").setdefault("reliability", {})
        runtime["pending_request"] = {
            "id": "refresh1",
            "entity_id": "person.maria",
            "requested_at": "2026-06-01T11:59:30+00:00",
        }

        result = asyncio.run(manager._complete_location_refresh_timeout("loc1"))

        self.assertEqual(result["status"], "timely_tracker_response")
        self.assertEqual(result["result"], "fresh_home")
        self.assertEqual(result["matched_by"], "timeout_reconciliation")
        self.assertEqual(result["response_entity_id"], "device_tracker.maria_phone")
        self.assertIsNone(manager._location_runtime_for("loc1")["reliability"].get("pending_request"))

    def test_location_refresh_timeout_ignores_cached_coordinates_at_request_time(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None, updated=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = updated or datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        manager = self._manager()
        manager._hass.states = {
            "person.maria": FakeState(
                "person.maria",
                "home",
                {"friendly_name": "Maria", "source": "device_tracker.maria_phone"},
                updated=datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc),
            ),
            "device_tracker.maria_phone": FakeState(
                "device_tracker.maria_phone",
                "home",
                {"friendly_name": "Maria phone", "latitude": 38.7, "longitude": -9.1},
                updated=datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc),
            ),
        }
        profile = {
            "id": "loc1",
            "name": "Maria leaves",
            "enabled": True,
            "safety_acknowledged": True,
            "primary_entity": "person.maria",
            "entities": ["person.maria"],
            "target_action": "arm_away",
            "notification_target": {"devices": ["mobile_app_maria"]},
            "location_reliability": {"stale_home_verification_enabled": True},
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [profile],
        }
        runtime = manager._location_runtime_for("loc1").setdefault("reliability", {})
        runtime["pending_request"] = {
            "id": "refresh1",
            "entity_id": "person.maria",
            "requested_at": "2026-06-01T12:00:00+00:00",
        }

        result = asyncio.run(manager._complete_location_refresh_timeout("loc1"))

        self.assertEqual(result["status"], "no_timely_response")
        self.assertEqual(runtime["pending_request"]["status"], "no_timely_response")

    def test_automatic_location_refresh_cooldown_does_not_write_activity_row(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        records = []

        async def fake_record(*args, **kwargs):
            records.append((args, kwargs))
            return "recorded"

        manager = self._manager()
        manager._hass.states = {"device_tracker.phone": FakeState("device_tracker.phone", "home")}
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "location_reliability": {
                        "stale_home_verification_enabled": True,
                        "minimum_refresh_interval_seconds": 60,
                    },
                }
            ],
        }
        manager._location_runtime_for("loc1").setdefault("reliability", {})["last_refresh_requested_at"] = "2026-06-01T11:59:30+00:00"

        original = smart_arm._record_phone_departure_activity
        smart_arm._record_phone_departure_activity = fake_record
        try:
            result = asyncio.run(manager.async_request_location_refresh("loc1", manual=False, reason="stale_home"))
        finally:
            smart_arm._record_phone_departure_activity = original

        self.assertFalse(result["requested"])
        self.assertEqual(result["reason"], "location_refresh_cooldown")
        self.assertEqual(records, [])

    def test_automatic_location_refresh_pauses_without_spam_when_alarm_not_disarmed(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        records = []

        async def fake_record(*args, **kwargs):
            records.append((args, kwargs))
            return "recorded"

        class FakeAlarm:
            _state = "triggered"

        manager = self._manager()
        manager._alarm_entity = FakeAlarm()
        manager._hass.states = {"device_tracker.phone": FakeState("device_tracker.phone", "home")}
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": True,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Phone leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "device_tracker.phone",
                    "entities": ["device_tracker.phone"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                    "location_reliability": {
                        "stale_home_verification_enabled": True,
                        "maximum_home_update_age_seconds": 600,
                    },
                }
            ],
        }

        original = smart_arm._record_phone_departure_activity
        smart_arm._record_phone_departure_activity = fake_record
        try:
            first = asyncio.run(manager.async_request_location_refresh("loc1", manual=False, reason="stale_home"))
            second = asyncio.run(manager.async_request_location_refresh("loc1", manual=False, reason="stale_home"))
        finally:
            smart_arm._record_phone_departure_activity = original

        self.assertFalse(first["requested"])
        self.assertFalse(second["requested"])
        self.assertEqual(first["reason"], "location_alarm_not_disarmed")
        self.assertEqual(second["reason"], "location_alarm_not_disarmed")
        self.assertEqual(len(records), 1)
        self.assertEqual(records[0][1]["event_type"], "location_refresh_paused_alarm_not_disarmed")
        self.assertEqual(records[0][1]["outcome"], "skipped")

    def test_location_reliability_scheduler_waits_for_refresh_cooldown(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 11, 0, tzinfo=timezone.utc)
                self.last_updated = self.last_changed

        scheduled = []

        def fake_track(_hass, _callback, when):
            scheduled.append(when)
            return lambda: None

        manager = self._manager()
        manager._active = True
        manager._hass.states = {"device_tracker.phone": FakeState("device_tracker.phone", "home")}
        profile = smart_arm.inspect_location_aware_profile({
            "id": "loc1",
            "name": "Phone leaves",
            "enabled": True,
            "safety_acknowledged": True,
            "primary_entity": "device_tracker.phone",
            "entities": ["device_tracker.phone"],
            "target_action": "arm_away",
            "notification_target": {"devices": ["mobile_app_maria"]},
            "location_reliability": {
                "stale_home_verification_enabled": True,
                "maximum_home_update_age_seconds": 600,
                "minimum_refresh_interval_seconds": 60,
            },
        })
        manager._location_runtime_for("loc1").setdefault("reliability", {})["last_refresh_requested_at"] = "2026-06-01T11:59:30+00:00"

        original = smart_arm.async_track_point_in_time
        smart_arm.async_track_point_in_time = fake_track
        try:
            manager._schedule_location_reliability_check(profile)
        finally:
            smart_arm.async_track_point_in_time = original

        self.assertEqual(len(scheduled), 1)
        self.assertGreaterEqual((scheduled[0] - datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)).total_seconds(), 31)

    def test_location_aware_departure_simulation_never_calls_alarm(self):
        class FakeState:
            def __init__(self, entity_id, state, attrs=None):
                self.entity_id = entity_id
                self.state = state
                self.attributes = attrs or {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        commands = []
        history = []

        class FakeAlarm:
            _state = "disarmed"

            async def async_execute_card_command(self, command, **kwargs):
                commands.append((command, kwargs))
                return {"accepted": True}

        manager = self._manager()
        async def _log_user_activity(*args, **kwargs):
            history.append((args, kwargs))
            return None

        manager._storage.log_user_activity = _log_user_activity
        manager._alarm_entity = FakeAlarm()
        manager._hass.states = {
            "zone.home": FakeState("zone.home", "zoning", {"friendly_name": "Home", "latitude": 38.7, "longitude": -9.1, "radius": 100}),
            "person.maria": FakeState("person.maria", "home", {"friendly_name": "Maria", "latitude": 38.7, "longitude": -9.1}),
        }
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": False,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Maria leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "person.maria",
                    "entities": ["person.maria"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                }
            ],
        }

        result = asyncio.run(manager.async_simulate_location_departure("loc1"))
        self.assertTrue(result["no_alarm_action_performed"])
        self.assertTrue(result["would_arm"])
        self.assertEqual(commands, [])
        self.assertEqual(history, [])

    def test_location_aware_profile_test_arm_uses_alarm_pipeline(self):
        class FakeState:
            def __init__(self, entity_id, state):
                self.entity_id = entity_id
                self.state = state
                self.attributes = {"friendly_name": entity_id}
                self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)

        commands = []

        class FakeAlarm:
            _state = "disarmed"

            async def async_execute_card_command(self, command, **kwargs):
                commands.append((command, kwargs))
                return {"accepted": True}

        manager = self._manager()
        manager._alarm_entity = FakeAlarm()
        manager._hass.states = {"person.maria": FakeState("person.maria", "home")}
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = {
            "enabled": False,
            "profiles": [
                {
                    "id": "loc1",
                    "name": "Maria leaves",
                    "enabled": True,
                    "safety_acknowledged": True,
                    "primary_entity": "person.maria",
                    "entities": ["person.maria"],
                    "target_action": "arm_away",
                    "notification_target": {"devices": ["mobile_app_maria"]},
                }
            ],
        }

        result = asyncio.run(manager.async_test_location_profile_arm_now("loc1"))
        self.assertTrue(result["accepted"])
        self.assertFalse(result["no_alarm_action_performed"])
        self.assertEqual(commands[0][0], "arm_away")
        self.assertEqual(commands[0][1]["source"], "location_aware_auto_arm")
        self.assertTrue(commands[0][1]["source_context"]["test"])



class HomeZoneRequirementTests(unittest.TestCase):
    """Departures are measured from the Home zone, so arming needs one."""

    @staticmethod
    def hass(attributes=None):
        zone = None if attributes is None else types.SimpleNamespace(state="0", attributes=attributes)
        return types.SimpleNamespace(states=types.SimpleNamespace(get=lambda entity: zone))

    def test_a_home_zone_needs_a_centre_and_a_radius(self):
        ready = smart_arm.home_zone_ready
        self.assertTrue(ready(self.hass({"latitude": 38.7, "longitude": -9.1, "radius": 100})))
        for attributes in (None, {"radius": 100}, {"latitude": 38.7, "longitude": -9.1},
                           {"latitude": 38.7, "longitude": -9.1, "radius": 0},
                           {"latitude": "?", "longitude": -9.1, "radius": 100}):
            with self.subTest(attributes=attributes):
                self.assertFalse(ready(self.hass(attributes)))
        self.assertFalse(ready(types.SimpleNamespace()))

    def test_only_turning_arming_on_counts(self):
        on = smart_arm.location_arming_newly_enabled
        rule = {"id": "a", "enabled": True}
        off_rule = {"id": "a", "enabled": False}
        self.assertTrue(on({"enabled": False, "profiles": []}, {"enabled": True, "profiles": []}))
        self.assertTrue(on({"enabled": True, "profiles": []}, {"enabled": True, "profiles": [rule]}))
        self.assertTrue(on({"enabled": False, "profiles": [off_rule]}, {"enabled": False, "profiles": [rule]}))
        self.assertTrue(on({"enabled": True, "profiles": []}, {"enabled": True, "profiles": [{"id": "b"}]}))
        for previous, updated in (
            ({"enabled": True, "profiles": [rule]}, {"enabled": False, "profiles": [rule]}),
            ({"enabled": True, "profiles": [rule]}, {"enabled": True, "profiles": [off_rule]}),
            ({"enabled": True, "profiles": [rule]}, {"enabled": True, "profiles": []}),
            ({"enabled": True, "profiles": [rule]}, {"enabled": True, "profiles": [{**rule, "name": "x"}]}),
            ({"enabled": True, "profiles": []}, {"enabled": True, "profiles": [off_rule]}),
            (None, None),
        ):
            with self.subTest(previous=previous, updated=updated):
                self.assertFalse(on(previous, updated))

    def test_the_panel_refuses_turning_arming_on_without_a_home_zone(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        section = source.split('elif section == "recipes_smart_arm_triggers":', 1)[1]
        section = section.split("elif section ==", 1)[0]
        check = section.index("location_arming_newly_enabled(")
        self.assertIn("not home_zone_ready(hass)", section)
        self.assertIn("return _error(HOME_ZONE_REQUIRED_ERROR, 400)", section)
        # Refused before anything is stored.
        self.assertLess(check, section.index('["smart_arm_triggers"] = smart_arm_config'))
        # The panel shows this key's existing translation.
        catalog = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        self.assertIn('"homeZoneNeedsAttention": "Home zone needs attention. RUBISE cannot safely', catalog)
        self.assertIn('HOME_ZONE_REQUIRED_ERROR = "panel.recipes.locationAware.map.homeZoneNeedsAttention"', source)


if __name__ == "__main__":
    unittest.main()
