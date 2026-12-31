from __future__ import annotations

import asyncio
import importlib
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import AsyncMock, patch

from test_entry_delay_reminders import (
    _TransitionStorage, _transition_alarm, _alarm, alarm_module,
)


USER = {"id": "admin", "name": "Admin", "role": "admin", "enabled": True}
_T1 = datetime(2026, 11, 22, 10, 0, tzinfo=timezone.utc)
_T2 = datetime(2026, 11, 22, 11, 0, tzinfo=timezone.utc)


def _event_adapter_module():
    """Load the real adapter into the alarm test's stubbed package."""
    core = sys.modules["homeassistant.core"]
    event = sys.modules["homeassistant.helpers.event"]
    if not hasattr(core, "callback"):
        core.callback = lambda func: func
    if not hasattr(event, "TrackStates"):
        event.TrackStates = lambda *args: args
    if not hasattr(event, "async_track_state_change_filtered"):
        event.async_track_state_change_filtered = lambda *args, **kwargs: types.SimpleNamespace(
            async_remove=lambda: None)
    return importlib.import_module(f"{alarm_module.__package__}.event_adapters")


class AlarmSafetyBoundaryTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.old_now = alarm_module.utcnow
        alarm_module.utcnow = lambda: datetime.now(timezone.utc)
        self.alarms = []

    async def asyncTearDown(self):
        for alarm in self.alarms:
            await alarm.async_will_remove_from_hass()
        alarm_module.utcnow = self.old_now

    def alarm(self, *, exit_delay=0):
        storage = _TransitionStorage(exit_delay=exit_delay, block_nondeferred_audit=True)
        alarm = _transition_alarm(storage)
        self.alarms.append(alarm)
        # Retain the production in-memory incident/history operations. Any
        # accidental nondeferred persistence blocks this test at the boundary.
        async def blocked_save(**kwargs):
            await asyncio.Event().wait()
        storage.save = blocked_save
        storage.log_activity = AsyncMock()
        storage.update_sensor_stats = lambda *args: False
        storage.start_trigger = types.MethodType(alarm_module.AlarmStorage.start_trigger, storage)
        storage.append_trigger_event = types.MethodType(alarm_module.AlarmStorage.append_trigger_event, storage)
        storage.close_trigger = types.MethodType(alarm_module.AlarmStorage.close_trigger, storage)
        storage._prune_triggers = lambda: None
        return alarm

    async def test_camera_trigger_requires_current_channel_sensor_and_zone(self):
        alarm = self.alarm()
        storage = alarm._storage
        storage.data["sensor_manager"]["sensors"]["sensor_camera"] = {
            "origin": "camera", "origin_detail": "camera_front", "enabled": True,
        }
        storage.data["camera_registry"] = {"cameras": {"camera_front": {
            "lifecycle": "managed", "channels": {"person": {
                "sensor_id": "sensor_camera", "alarm_enabled": True,
            }},
        }}}
        storage.data["zones"]["entrance"] = {"name": "Entrance", "sensors": ["sensor_camera"]}
        alarm._state = alarm_module.STATE_ARMED_AWAY
        alarm._mode = alarm_module.STATE_ARMED_AWAY
        event = {"sensor_id": "sensor_camera", "camera_id": "camera_front",
                 "camera_channel_id": "person"}
        self.assertEqual([event], alarm._eligible_alarm_trigger_events([event]))
        storage.data["camera_registry"]["cameras"]["camera_front"]["channels"]["person"]["alarm_enabled"] = False
        self.assertEqual([], alarm._eligible_alarm_trigger_events([event]))
        storage.data["camera_registry"]["cameras"]["camera_front"]["channels"]["person"]["alarm_enabled"] = True
        storage.data["zones"]["entrance"]["sensors"] = []
        self.assertEqual([], alarm._eligible_alarm_trigger_events([event]))
        storage.data["zones"]["entrance"]["sensors"] = ["sensor_camera"]
        storage.data["sensor_manager"]["sensors"]["sensor_camera"]["enabled"] = False
        self.assertEqual([], alarm._eligible_alarm_trigger_events([event]))
        storage.data["sensor_manager"]["sensors"]["sensor_camera"]["enabled"] = True
        storage.data["camera_registry"]["cameras"]["camera_front"]["channels"].clear()
        self.assertEqual([], alarm._eligible_alarm_trigger_events([event]))

    async def test_every_arm_mode_and_disarm_progress_while_disk_is_blocked(self):
        for mode in ("home", "away", "night", "vacation", "custom_bypass"):
            with self.subTest(mode=mode):
                alarm = self.alarm(exit_delay=0.01)
                result = await asyncio.wait_for(
                    alarm._execute_action_with_context("arm_" + mode, USER, "pin"), 0.25,
                )
                self.assertIsNone(result)
                for _ in range(50):
                    if alarm._state == "armed_" + mode:
                        break
                    await asyncio.sleep(0.005)
                self.assertEqual(alarm._state, "armed_" + mode)
                await asyncio.wait_for(alarm._execute_action_with_context("disarm", USER, "pin"), 0.25)
                self.assertEqual(alarm._state, "disarmed")
                self.assertTrue(all(call["kwargs"].get("defer_save") for call in alarm._storage.audit_calls))

    async def test_authenticated_disarm_cancels_an_active_arming_transition(self):
        alarm = self.alarm(exit_delay=60)
        self.assertTrue(await asyncio.wait_for(
            alarm.async_execute_authenticated_action(
                "arm_home", USER, "mobile_direct_signed",
                source_context={"source": "rubise_mobile_direct"},
            ),
            0.25,
        ))
        self.assertEqual(alarm._state, "arming_home")

        self.assertTrue(await asyncio.wait_for(
            alarm.async_execute_authenticated_action(
                "disarm", USER, "mobile_direct_signed",
                source_context={"source": "rubise_mobile_direct"},
            ),
            0.25,
        ))
        self.assertEqual(alarm._state, "disarmed")
        self.assertIsNone(alarm._transition)
        self.assertIsNone(alarm._exit_task)

    async def test_repeated_disarm_wins_across_the_arming_deadline_race(self):
        alarm = self.alarm(exit_delay=0.003)
        for cycle in range(100):
            self.assertTrue(await alarm.async_execute_authenticated_action(
                "arm_home",
                USER,
                "mobile_direct_signed",
                source_context={"source": "rubise_mobile_direct"},
            ))
            if cycle % 2:
                await asyncio.sleep(0.004)
            else:
                await asyncio.sleep(0)
            self.assertTrue(await alarm.async_execute_authenticated_action(
                "disarm",
                USER,
                "mobile_direct_signed",
                source_context={"source": "rubise_mobile_direct"},
            ))
            self.assertEqual("disarmed", alarm._state)
            self.assertIsNone(alarm._transition)
            self.assertIsNone(alarm._exit_task)

    async def test_every_mobile_action_source_has_a_bounded_serializer_wait(self):
        for source in (
            "rubise_mobile_app",
            "rubise_mobile_direct",
            "rubise_mobile_notification_direct",
            "rubise_mobile_widget",
        ):
            with self.subTest(source=source):
                alarm = self.alarm()
                entered = asyncio.Event()
                release = asyncio.Event()

                async def hold_serializer():
                    entered.set()
                    await release.wait()

                owner = asyncio.create_task(
                    alarm._run_transition_serialized(hold_serializer),
                    name=f"serializer-owner-{source}",
                )
                await entered.wait()
                try:
                    with patch.object(
                        alarm_module,
                        "MOBILE_TRANSITION_LOCK_TIMEOUT_SECONDS",
                        0.01,
                    ):
                        with self.assertRaises(asyncio.TimeoutError):
                            await alarm.async_execute_authenticated_action(
                                "disarm",
                                USER,
                                "mobile_direct_signed",
                                source_context={"source": source},
                            )
                    diagnostics = alarm.transition_diagnostics()
                    self.assertTrue(diagnostics["serializer_locked"])
                    self.assertEqual(
                        f"serializer-owner-{source}",
                        diagnostics["serializer_owner"],
                    )
                    self.assertGreaterEqual(
                        diagnostics["serializer_held_seconds"], 0,
                    )
                finally:
                    release.set()
                    await owner

    async def test_invalid_arming_delay_preserves_state_and_does_not_report_success(self):
        for delay in (float("inf"), float("nan"), 1e100, -1, "bad"):
            with self.subTest(delay=delay):
                alarm = self.alarm(exit_delay=delay)
                result = await alarm._execute_action_with_context(
                    "arm_home", USER, "pin", execution_guard=lambda: None,
                )
                self.assertEqual(result, "not_allowed")
                self.assertEqual(alarm._state, "disarmed")
                self.assertIsNone(alarm._mode)
                self.assertIsNone(alarm._exit_task)

    async def test_sensor_trigger_and_disarm_do_not_wait_for_auxiliary_managers(self):
        for source in ("integrated_rf_bridge", "mqtt", "manual"):
            with self.subTest(source=source):
                alarm = self.alarm()
                storage = alarm._storage
                storage.data["sensor_manager"]["sensors"]["door"] = {"enabled": True}
                storage.data["modes"]["armed_home"].update({
                    "zones": {"_unassigned": True}, "trigger_delay": 0,
                    "watchdog_retrigger": False,
                })
                await alarm._begin_arming("home")
                started = asyncio.Event()
                release = asyncio.Event()
                async def stalled(*args):
                    started.set()
                    await release.wait()
                alarm.hass.data[alarm_module.DOMAIN].update({
                    "notification_manager": types.SimpleNamespace(handle_sensor_event=stalled),
                    "smart_arm_triggers": types.SimpleNamespace(async_handle_sensor_event=stalled),
                    "recipe_engine": types.SimpleNamespace(async_on_state_change=stalled),
                })
                try:
                    await asyncio.wait_for(alarm._process_normalized_sensor_event({
                        "sensor_id": "door", "sensor_name": "Door", "sensor_type": "door",
                        "event": "contact", "state": "open", "source_type": source,
                        "source_id": "door", "alarm_state": "armed_home",
                    }), 0.25)
                    self.assertEqual(alarm._state, "triggered")
                    self.assertTrue(any(name == "home_alarm_triggered" for name, _ in alarm.hass.bus.events))
                    await asyncio.wait_for(started.wait(), 0.25)
                    for _ in range(10):
                        if alarm._watchdog_expired_at is not None:
                            break
                        await asyncio.sleep(0.005)
                    self.assertIsNotNone(alarm._watchdog_expired_at)
                    await asyncio.wait_for(alarm._perform_disarm(log_public=False), 0.25)
                    self.assertEqual(alarm._state, "disarmed")
                    self.assertNotIn("trigger_runtime", storage.data)
                finally:
                    release.set()

    async def test_entry_history_and_notification_failure_cannot_stall_expiry(self):
        alarm = self.alarm()
        alarm._storage.data["modes"]["armed_home"].update({"trigger_delay": 300})
        await alarm._begin_arming("home")
        alarm._pending_events = [{"sensor": "Door", "sensor_id": "door", "entry_delay_id": "entry"}]
        with patch.object(alarm_module, "_async_send_notification", AsyncMock(side_effect=RuntimeError("offline"))):
            await asyncio.wait_for(alarm._start_entry_timer(0.01), 0.25)
            for _ in range(50):
                if alarm._state == "triggered":
                    break
                await asyncio.sleep(0.005)
        self.assertEqual(alarm._state, "triggered")
        self.assertIsNotNone(alarm._trigger_task)
        self.assertTrue(alarm._storage.data["alarm_triggers"])

    async def test_sensor_history_exception_does_not_suppress_alarm(self):
        alarm = self.alarm()
        alarm._storage.log_activity = AsyncMock(side_effect=RuntimeError("history corrupt"))
        alarm._storage.data["sensor_manager"]["sensors"]["door"] = {"enabled": True}
        alarm._storage.data["modes"]["armed_home"]["zones"] = {"_unassigned": True}
        await alarm._begin_arming("home")
        await alarm._process_normalized_sensor_event({
            "sensor_id": "door", "sensor_type": "door", "event": "contact",
            "state": "open", "source_type": "manual",
        })
        self.assertEqual(alarm._state, "triggered")

    async def test_disabled_managed_sensor_cannot_trigger_from_any_ingress(self):
        for source in (
            "integrated_rf_bridge", "external_rf_bridge", "rf_event",
            "mqtt", "ha_entity", "external_event", "esphome", "manual",
        ):
            with self.subTest(source=source):
                alarm = self.alarm()
                alarm._storage.data["sensor_manager"]["sensors"]["door"] = {
                    "enabled": False,
                }
                alarm._storage.data["modes"]["armed_home"]["zones"] = {
                    "_unassigned": True,
                }
                await alarm._begin_arming("home")

                await alarm._process_normalized_sensor_event({
                    "sensor_id": "door",
                    "sensor_name": "Door",
                    "sensor_type": "door",
                    "event": "contact",
                    "state": "open",
                    "source_type": source,
                    "source_id": "door",
                    "alarm_state": "armed_home",
                })

                self.assertEqual("armed_home", alarm._state)
                self.assertFalse(alarm._pending_events)
                alarm._storage.log_activity.assert_awaited_once()

    async def test_reenabled_sensor_next_event_reenters_alarm_path_without_replay(self):
        alarm = self.alarm()
        sensor = {"enabled": False}
        alarm._storage.data["sensor_manager"]["sensors"]["door"] = sensor
        alarm._storage.data["modes"]["armed_home"]["zones"] = {
            "_unassigned": True,
        }
        await alarm._begin_arming("home")
        payload = {
            "sensor_id": "door",
            "sensor_name": "Door",
            "sensor_type": "door",
            "event": "contact",
            "state": "open",
            "source_type": "manual",
            "source_id": "door",
            "alarm_state": "armed_home",
        }

        await alarm._process_normalized_sensor_event(dict(payload))
        self.assertEqual("armed_home", alarm._state)
        self.assertFalse(alarm._pending_events)

        sensor["enabled"] = True
        await asyncio.wait_for(
            alarm._process_normalized_sensor_event(dict(payload)),
            timeout=0.25,
        )

        self.assertEqual("triggered", alarm._state)
        trigger_events = alarm._storage.data["alarm_triggers"][-1]["events"]
        self.assertEqual(1, len(trigger_events))
    async def test_disabled_managed_sensor_cannot_trigger_through_sos_label(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["door"] = {
            "enabled": False,
        }
        alarm._storage.data["modes"]["armed_home"]["zones"] = {
            "_unassigned": True,
        }
        await alarm._begin_arming("home")

        self.assertFalse(await alarm._trigger([{
            "sensor": "Disabled SOS sensor",
            "sensor_id": "door",
            "event": "sos",
        }]))
        self.assertEqual("armed_home", alarm._state)

    async def test_disabled_managed_sensor_cannot_trigger_through_sos_source(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["door"] = {
            "enabled": False,
        }
        alarm._trigger_sos = AsyncMock(return_value=True)
        source = {
            "kind": "managed_sensor",
            "managed_sensor_id": "door",
            "config": {"managed_sensor_id": "door"},
        }

        self.assertFalse(await alarm._handle_sos_source_trigger(
            source,
            {"sensor_id": "door", "source_id": "door"},
        ))
        alarm._trigger_sos.assert_not_awaited()

    async def test_enabled_managed_sensor_triggers_from_every_ingress_without_disk_wait(self):
        for source in (
            "integrated_rf_bridge", "external_rf_bridge", "rf_event",
            "mqtt", "ha_entity", "external_event", "esphome", "manual",
        ):
            with self.subTest(source=source):
                alarm = self.alarm()
                alarm._storage.data["sensor_manager"]["sensors"]["door"] = {
                    "enabled": True,
                }
                alarm._storage.data["modes"]["armed_home"]["zones"] = {
                    "_unassigned": True,
                }
                await alarm._begin_arming("home")

                await asyncio.wait_for(
                    alarm._process_normalized_sensor_event({
                        "sensor_id": "door",
                        "sensor_name": "Door",
                        "sensor_type": "door",
                        "event": "contact",
                        "state": "open",
                        "source_type": source,
                        "source_id": "door",
                        "alarm_state": "armed_home",
                    }),
                    timeout=0.25,
                )

                self.assertEqual("triggered", alarm._state)

    async def test_sos_ownership_check_does_not_block_unrelated_entity(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["binary_sensor.panic"] = {
            "enabled": False,
            "bindings": [],
        }
        alarm._trigger_sos = AsyncMock(return_value=True)
        source = {
            "kind": "ha_entity_state",
            "config": {
                "entity_id": "binary_sensor.panic",
                "active_states": ["on"],
            },
        }

        self.assertTrue(await alarm._handle_sos_source_trigger(
            source,
            {
                "source_type": "ha_entity_state",
                "source_id": "binary_sensor.panic",
                "entity_id": "binary_sensor.panic",
            },
        ))
        alarm._trigger_sos.assert_awaited_once()

    async def test_sos_ownership_check_blocks_bound_disabled_entity(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["panic"] = {
            "enabled": False,
            "bindings": [{
                "kind": "ha_entity_state",
                "config": {"entity_id": "binary_sensor.panic"},
            }],
        }
        alarm._trigger_sos = AsyncMock(return_value=True)
        source = {
            "kind": "ha_entity_state",
            "config": {
                "entity_id": "binary_sensor.panic",
                "active_states": ["on"],
            },
        }

        self.assertFalse(await alarm._handle_sos_source_trigger(
            source,
            {
                "source_type": "ha_entity_state",
                "source_id": "binary_sensor.panic",
                "entity_id": "binary_sensor.panic",
            },
        ))
        alarm._trigger_sos.assert_not_awaited()

    async def test_reenabled_managed_sos_source_reenters_on_next_event(self):
        alarm = self.alarm()
        sensor = {"enabled": False}
        alarm._storage.data["sensor_manager"]["sensors"]["panic"] = sensor
        alarm._trigger_sos = AsyncMock(return_value=True)
        source = {
            "kind": "managed_sensor",
            "config": {"managed_sensor_id": "panic"},
        }
        payload = {"sensor_id": "panic", "source_id": "panic"}

        self.assertFalse(await alarm._handle_sos_source_trigger(source, payload))
        alarm._trigger_sos.assert_not_awaited()

        sensor["enabled"] = True
        self.assertTrue(await alarm._handle_sos_source_trigger(source, payload))
        alarm._trigger_sos.assert_awaited_once()
    async def test_enabled_managed_sos_source_remains_authorized(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["panic"] = {
            "enabled": True,
        }
        alarm._trigger_sos = AsyncMock(return_value=True)
        source = {
            "kind": "managed_sensor",
            "config": {"managed_sensor_id": "panic"},
        }

        self.assertTrue(await alarm._handle_sos_source_trigger(
            source,
            {"sensor_id": "panic", "source_id": "panic"},
        ))
        alarm._trigger_sos.assert_awaited_once()
    # ── Tasks 1.1 to 1.4: alarm-level trigger decisions ─────────────────────

    async def _armed(self, sensor, *, sensor_id="door"):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"][sensor_id] = sensor
        alarm._storage.data["modes"]["armed_home"]["zones"] = {"_unassigned": True}
        await alarm._begin_arming("home")
        self.assertEqual("armed_home", alarm._state)
        # Let the armed open-sensor check finish, so it cannot overwrite a
        # bypass row a test plants next.
        for _ in range(5):
            await asyncio.sleep(0)
        return alarm

    @staticmethod
    def _open_event(sensor_id="door", **extra):
        return {"sensor_id": sensor_id, "sensor_name": "Door", "sensor_type": "door",
                "event": "contact", "state": "open", "source_type": "mqtt_binding", **extra}

    @staticmethod
    def _ha_door(**config):
        return {"enabled": True, "sensor_type": "door", "sensor_name": "Door", "bindings": [{
            "kind": "ha_entity_state",
            "config": {"entity_id": "binary_sensor.door", "active_states": ["on"], **config},
        }]}

    @staticmethod
    def _one_way_door():
        return {"enabled": True, "sensor_type": "door", "sensor_name": "Door", "bindings": [{
            "kind": "mqtt_state",
            "config": {"topic": "rf/door", "payload_format": "text", "open_payloads": ["A1"]},
        }]}

    @staticmethod
    def _set_entity(alarm, value):
        state = types.SimpleNamespace(state=value, attributes={"device_class": "door"})
        alarm.hass.states = types.SimpleNamespace(
            get=lambda entity_id: state if entity_id == "binary_sensor.door" else None)

    async def test_disabled_sensor_sends_no_alert_and_cannot_block_an_enabled_one(self):
        alarm = await self._armed({"enabled": True, "sensor_type": "door", "sensor_name": "Door"})
        alarm._storage.data["sensor_manager"]["sensors"]["off"] = {
            "enabled": False, "sensor_type": "door", "sensor_name": "Old door",
        }
        alerted = []

        async def handle(context):
            alerted.append(context["sensor_id"])

        alarm.hass.data[alarm_module.DOMAIN]["notification_manager"] = types.SimpleNamespace(
            handle_sensor_event=handle, sensor_event_is_critical=lambda _context: False,
        )
        await alarm._process_normalized_sensor_event(self._open_event("off"))
        for _ in range(5):
            await asyncio.sleep(0)
        self.assertEqual([], alerted)
        self.assertEqual("armed_home", alarm._state)
        await alarm._process_normalized_sensor_event(self._open_event("door"))
        for _ in range(5):
            await asyncio.sleep(0)
        self.assertEqual(["door"], alerted)
        self.assertEqual("triggered", alarm._state)

    async def test_unchanged_reconnect_event_cannot_trigger(self):
        alarm = await self._armed(self._ha_door())
        await alarm._process_normalized_sensor_event(self._open_event(
            source_type="ha_entity_state", source_context="reconnect_unchanged",
            suppress_alarm_trigger=True, suppress_sensor_alerts=True,
            raw={"new_state": "on", "old_state": "unavailable"},
        ))
        self.assertEqual("armed_home", alarm._state)

    async def test_real_opening_during_outage_triggers_even_when_bypass_is_stale(self):
        # Open at arming; it closed during one outage (the close was not
        # forwarded) and reopened across another.
        alarm = await self._armed(self._ha_door(inactive_states=[]))
        alarm._storage.data.setdefault("security_runtime", {})["open_sensor_bypass"] = [
            {"sensor_id": "door", "name": "Door", "mode": "armed_home"},
        ]
        await alarm._process_normalized_sensor_event(self._open_event(
            source_type="ha_entity_state", last_real_state="off",
            raw={"new_state": "on", "old_state": "unavailable"},
        ))
        self.assertEqual("triggered", alarm._state)

    async def test_bypassed_contact_with_unknown_outage_history_stays_bypassed(self):
        alarm = await self._armed(self._ha_door())
        alarm._storage.data.setdefault("security_runtime", {})["open_sensor_bypass"] = [
            {"sensor_id": "door", "name": "Door", "mode": "armed_home"},
        ]
        await alarm._process_normalized_sensor_event(self._open_event(
            source_type="ha_entity_state",
            raw={"new_state": "on", "old_state": "unavailable"},
        ))
        self.assertEqual("armed_home", alarm._state)

    async def test_door_opened_while_the_armed_state_is_saved_still_triggers(self):
        alarm = await self._armed(self._ha_door())
        self._set_entity(alarm, "off")
        at_arming = alarm._open_sensor_check("armed_home")
        self._set_entity(alarm, "on")
        await alarm._run_open_sensor_armed_check("armed_home", at_arming)
        self.assertEqual([], alarm._open_sensor_bypass())
        await alarm._process_normalized_sensor_event(self._open_event(
            source_type="ha_entity_state", raw={"new_state": "on", "old_state": "off"},
        ))
        self.assertEqual("triggered", alarm._state)

    async def test_arming_reads_open_doors_before_saving_the_state(self):
        alarm = await self._armed(self._ha_door())
        self._set_entity(alarm, "off")
        alarm._state = "disarmed"
        alarm._storage.data["modes"]["armed_home"]["exit_delay"] = 0
        scheduled = []
        alarm._schedule_open_sensor_armed_check = lambda mode, at_arming: scheduled.append((mode, at_arming["open"]))
        set_state = alarm._set_state

        async def slow_save(*args, **kwargs):
            await set_state(*args, **kwargs)
            self._set_entity(alarm, "on")

        alarm._set_state = slow_save
        await alarm._begin_arming("home")
        self.assertEqual([("armed_home", [])], scheduled)

    async def test_one_way_door_is_not_bypassed_and_triggers(self):
        alarm = await self._armed(self._one_way_door())
        alarm._storage.data["activity_log"] = {
            "2026-11-20": [{"sensor_id": "door", "state": "open"}],
        }
        await alarm._run_open_sensor_armed_check("armed_home")
        self.assertEqual([], alarm._open_sensor_bypass())
        await alarm._process_normalized_sensor_event(self._open_event())
        self.assertEqual("triggered", alarm._state)

    async def test_contact_check_failure_is_distinct_from_no_open_contacts(self):
        alarm = await self._armed(self._ha_door())
        runtime = alarm._storage.data.setdefault("security_runtime", {})
        runtime["open_sensor_bypass"] = [{"sensor_id": "door", "mode": "armed_home"}]
        with patch.object(alarm_module, "find_open_sensors", side_effect=RuntimeError("test failure")):
            with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
                await alarm._run_open_sensor_armed_check("armed_home")
        self.assertEqual("armed_home", alarm._state)
        self.assertIs(runtime.get("open_sensor_check_failed"), True)
        self.assertEqual({"door"}, alarm._open_sensor_bypass_ids())

        self._set_entity(alarm, "off")
        await alarm._run_open_sensor_armed_check("armed_home")
        self.assertNotIn("open_sensor_check_failed", runtime)
        self.assertEqual(set(), alarm._open_sensor_bypass_ids())

    async def test_one_way_door_with_a_saved_bypass_still_triggers(self):
        alarm = await self._armed(self._one_way_door())
        alarm._storage.data.setdefault("security_runtime", {})["open_sensor_bypass"] = [
            {"sensor_id": "door", "name": "Door", "mode": "armed_home"},
        ]
        await alarm._process_normalized_sensor_event(self._open_event())
        self.assertEqual("triggered", alarm._state)
        self.assertEqual([], alarm._open_sensor_bypass())

    async def test_two_way_door_left_open_stays_bypassed_until_it_closes(self):
        sensor = {"enabled": True, "sensor_type": "door", "sensor_name": "Door", "bindings": [{
            "kind": "mqtt_state",
            "config": {"topic": "d", "payload_format": "text",
                       "open_payloads": ["O"], "closed_payloads": ["C"]},
        }]}
        alarm = await self._armed(sensor)
        alarm._storage.data["activity_log"] = {
            "2026-11-20": [{"sensor_id": "door", "state": "open"}],
        }
        await alarm._run_open_sensor_armed_check("armed_home")
        self.assertEqual(["door"], [row["sensor_id"] for row in alarm._open_sensor_bypass()])
        await alarm._process_normalized_sensor_event(self._open_event())
        self.assertEqual("armed_home", alarm._state)
        await alarm._process_normalized_sensor_event(self._open_event(state="closed"))
        self.assertEqual([], alarm._open_sensor_bypass())
        await alarm._process_normalized_sensor_event(self._open_event())
        self.assertEqual("triggered", alarm._state)

    async def test_mqtt_contact_reconciliation_releases_the_persisted_bypass(self):
        sensor = {"enabled": True, "sensor_type": "door", "bindings": [{
            "kind": "mqtt_state",
            "config": {"topic": "door", "open_payloads": ["O"], "closed_payloads": ["C"]},
        }]}
        alarm = await self._armed(sensor)
        alarm._storage.data.setdefault("security_runtime", {})["open_sensor_bypass"] = [
            {"sensor_id": "door", "mode": "armed_home"},
        ]
        alarm.reconcile_mqtt_contact_close("door", sensor)
        self.assertEqual(set(), alarm._open_sensor_bypass_ids())
        self.assertEqual("armed_home", alarm._state)

    async def test_mqtt_close_cannot_override_an_open_ha_binding(self):
        sensor = self._ha_door()
        alarm = await self._armed(sensor)
        self._set_entity(alarm, "on")
        await alarm._run_open_sensor_armed_check("armed_home")
        alarm.reconcile_mqtt_contact_close("door", sensor)
        self.assertEqual({"door"}, alarm._open_sensor_bypass_ids())

    async def test_closed_inverted_contact_is_not_bypassed_and_opening_triggers(self):
        alarm = await self._armed(self._ha_door(active_states=["off"], inactive_states=["on"]))
        self._set_entity(alarm, "on")  # inverted: "on" is closed
        await alarm._run_open_sensor_armed_check("armed_home")
        self.assertEqual([], alarm._open_sensor_bypass())
        await alarm._process_normalized_sensor_event(self._open_event(
            source_type="ha_entity_state",
            contact_binding={"active_states": ["off"], "inactive_states": ["on"]},
            raw={"new_state": "off", "old_state": "on"},
        ))
        self.assertEqual("triggered", alarm._state)

    async def test_really_open_inverted_contact_is_bypassed_until_it_closes(self):
        binding = {"active_states": ["off"], "inactive_states": ["on"]}
        alarm = await self._armed(self._ha_door(**binding))
        self._set_entity(alarm, "off")  # inverted: "off" is open
        await alarm._run_open_sensor_armed_check("armed_home")
        self.assertEqual(["door"], [row["sensor_id"] for row in alarm._open_sensor_bypass()])
        # A repeat of the open reading is not a new opening.
        await alarm._process_normalized_sensor_event(self._open_event(
            source_type="ha_entity_state", contact_binding=binding,
            raw={"new_state": "off", "old_state": "off"},
        ))
        self.assertEqual("armed_home", alarm._state)
        await alarm._process_normalized_sensor_event(self._open_event(
            source_type="ha_entity_state", state="closed", contact_binding=binding,
            raw={"new_state": "on", "old_state": "off"},
        ))
        self.assertEqual([], alarm._open_sensor_bypass())
        await alarm._process_normalized_sensor_event(self._open_event(
            source_type="ha_entity_state", contact_binding=binding,
            raw={"new_state": "off", "old_state": "on"},
        ))
        self.assertEqual("triggered", alarm._state)

    async def test_bypass_watcher_reads_inverted_close(self):
        handlers = []

        def track(_hass, _entities, handler):
            handlers.append(handler)
            return lambda: None

        def change(old, new):
            state = lambda value: types.SimpleNamespace(state=value)
            return types.SimpleNamespace(data={
                "entity_id": "binary_sensor.door", "old_state": state(old), "new_state": state(new),
            })

        with patch.object(alarm_module, "async_track_state_change_event", track):
            alarm = await self._armed(self._ha_door(active_states=["off"]))
            runtime = alarm._storage.data.setdefault("security_runtime", {})
            runtime["open_sensor_bypass"] = [{"sensor_id": "door", "name": "Door", "mode": "armed_home"}]
            alarm._watch_open_sensor_bypass()
            await handlers[-1](change("unavailable", "on"))  # no close was observed
            self.assertEqual(1, len(alarm._open_sensor_bypass()))
            await handlers[-1](change("on", "off"))  # the open direction
            self.assertEqual(1, len(alarm._open_sensor_bypass()))
            await handlers[-1](change("off", "on"))  # inverted: really closed
            self.assertEqual([], alarm._open_sensor_bypass())

    async def test_disabled_or_replaced_binding_cannot_release_an_open_bypass(self):
        with patch.object(alarm_module, "async_track_state_change_event") as track:
            track.return_value = lambda: None
            sensor = self._ha_door()
            sensor["bindings"].append({"kind": "ha_entity_state", "enabled": False,
                                        "config": {"entity_id": "binary_sensor.other"}})
            alarm = await self._armed(sensor)
            runtime = alarm._storage.data.setdefault("security_runtime", {})
            runtime["open_sensor_bypass"] = [{"sensor_id": "door", "mode": "armed_home"}]
            alarm._watch_open_sensor_bypass()
            _, entity_ids, handler = track.call_args.args
            self.assertEqual(entity_ids, ["binary_sensor.door"])
            event = types.SimpleNamespace(data={
                "entity_id": "binary_sensor.door",
                "old_state": types.SimpleNamespace(state="on"),
                "new_state": types.SimpleNamespace(state="off"),
            })
            bindings = alarm._storage.data["sensor_manager"]["sensors"]["door"]["bindings"]
            bindings[0] = {**bindings[0], "enabled": False}
            await handler(event)
            self.assertEqual(alarm._open_sensor_bypass_ids(), {"door"})

    def _sos_alarm(self, source, sensor=None):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["panic"] = sensor or {"enabled": True}
        alarm._storage.get_sos_config = lambda: {"enabled": True, "trigger_sources": [source]}
        alarm._trigger_sos = AsyncMock(return_value=True)
        return alarm

    @staticmethod
    def _panic_event(state, **extra):
        return {"sensor_id": "panic", "sensor_name": "Panic", "sensor_type": "door",
                "event": "contact", "state": state, "source_type": "mqtt_binding", **extra}

    async def test_sos_source_does_not_fire_on_clear_states(self):
        source = {"kind": "managed_sensor", "config": {"managed_sensor_id": "panic"}}
        for state in ("closed", "clear", "off", "cleared", "inactive", "idle", "normal", "dry"):
            with self.subTest(state=state):
                alarm = self._sos_alarm(source)
                await alarm._process_normalized_sensor_event(self._panic_event(state))
                alarm._trigger_sos.assert_not_awaited()

    async def test_sos_source_fires_on_a_real_press(self):
        source = {"kind": "managed_sensor", "config": {"managed_sensor_id": "panic"}}
        for state in ("open", "on", "active", "detected", None):
            with self.subTest(state=state):
                alarm = self._sos_alarm(source)
                await alarm._process_normalized_sensor_event(self._panic_event(state))
                alarm._trigger_sos.assert_awaited_once()

    async def test_sos_source_honors_suppressed_auto_clear(self):
        source = {"kind": "managed_sensor", "config": {"managed_sensor_id": "panic"}}
        for state in ("closed", "inactive", "open"):
            with self.subTest(state=state):
                alarm = self._sos_alarm(source)
                await alarm._process_normalized_sensor_event(self._panic_event(
                    state, suppress_alarm_trigger=True, mqtt_auto_clear=True,
                ))
                alarm._trigger_sos.assert_not_awaited()

    async def test_rf_sos_source_ignores_a_close_but_fires_on_open(self):
        source = {"kind": "rf_bridge_event", "config": {"sensor_id": "panic"}}
        alarm = self._sos_alarm(source)
        await alarm._process_normalized_sensor_event(self._panic_event(
            "closed", source_type="integrated_rf_bridge"))
        alarm._trigger_sos.assert_not_awaited()
        await alarm._process_normalized_sensor_event(self._panic_event(
            "open", source_type="integrated_rf_bridge"))
        alarm._trigger_sos.assert_awaited_once()

    async def test_ha_sos_source_with_inverted_active_state_still_fires(self):
        source = {"kind": "ha_entity_state", "managed_sensor_id": "panic",
                  "config": {"entity_id": "binary_sensor.panic", "active_states": ["off"]}}
        alarm = self._sos_alarm(source)
        await alarm._process_normalized_sensor_event(self._panic_event(
            "closed", source_type="ha_entity_state", entity_id="binary_sensor.panic",
            raw={"new_state": "on", "old_state": "off"},
        ))
        alarm._trigger_sos.assert_not_awaited()
        await alarm._process_normalized_sensor_event(self._panic_event(
            "off", source_type="ha_entity_state", entity_id="binary_sensor.panic",
            raw={"new_state": "off", "old_state": "on"},
        ))
        alarm._trigger_sos.assert_awaited_once()

    async def test_managed_sos_source_honors_the_bindings_own_clear_state(self):
        source = {"kind": "managed_sensor", "config": {"managed_sensor_id": "panic"}}
        for active, inactive in ((["off"], ["on"]), (["pressed"], ["ready"])):
            with self.subTest(active=active, inactive=inactive):
                alarm = self._sos_alarm(source)
                binding = {"active_states": active, "inactive_states": inactive}
                # A non-contact type carries the raw inactive state as its state.
                await alarm._process_normalized_sensor_event(self._panic_event(
                    inactive[0], sensor_type="remote", source_type="ha_entity_state",
                    entity_id="binary_sensor.panic", contact_binding=binding,
                    raw={"new_state": inactive[0], "old_state": active[0]},
                ))
                alarm._trigger_sos.assert_not_awaited()
                await alarm._process_normalized_sensor_event(self._panic_event(
                    None, sensor_type="remote", source_type="ha_entity_state",
                    entity_id="binary_sensor.panic", contact_binding=binding,
                    raw={"new_state": active[0], "old_state": inactive[0]},
                ))
                alarm._trigger_sos.assert_awaited_once()

    async def test_emergency_only_source_clear_stays_out_of_the_alarm_pipeline(self):
        source = {"kind": "managed_sensor", "config": {"managed_sensor_id": "panic"}}
        alarm = self._sos_alarm(source)
        await alarm._process_normalized_sensor_event(self._panic_event("closed"))
        alarm._trigger_sos.assert_not_awaited()
        alarm._storage.log_activity.assert_not_awaited()

    async def test_also_alarm_sensor_clear_does_not_fire_or_trigger(self):
        source = {"kind": "managed_sensor", "alarm_participation": "also_alarm_sensor",
                  "config": {"managed_sensor_id": "panic"}}
        alarm = self._sos_alarm(source)
        alarm._storage.data["modes"]["armed_home"]["zones"] = {"_unassigned": True}
        await alarm._begin_arming("home")
        await alarm._process_normalized_sensor_event(self._panic_event("closed"))
        alarm._trigger_sos.assert_not_awaited()
        alarm._storage.log_activity.assert_awaited()
        self.assertEqual("armed_home", alarm._state)
        await alarm._process_normalized_sensor_event(self._panic_event("open"))
        alarm._trigger_sos.assert_awaited_once()
        self.assertEqual("triggered", alarm._state)

    # ── Real adapter into the real alarm: polarity and attribute-only updates ──

    async def _through_adapter(self, alarm):
        module = _event_adapter_module()
        callbacks = []
        hass = types.SimpleNamespace(
            async_create_task=asyncio.create_task,
            states=types.SimpleNamespace(get=lambda _entity_id: None),
        )
        with patch.object(module, "async_track_state_change_filtered", lambda _h, _s, cb: (
                callbacks.append(cb) or types.SimpleNamespace(async_remove=lambda: None))):
            manager = module.EventAdapterManager(hass, alarm._storage, alarm)
            await manager.async_setup()
        self.addAsyncCleanup(manager.async_teardown)

        async def send(old, new, *, old_changed=_T1, new_changed=_T2, **attributes):
            event = types.SimpleNamespace(data={
                "entity_id": "binary_sensor.s",
                "old_state": types.SimpleNamespace(state=old, last_changed=old_changed, attributes={}),
                "new_state": types.SimpleNamespace(state=new, last_changed=new_changed, attributes=attributes),
            })
            for callback in callbacks:
                callback(event)
            while manager._tasks:
                await asyncio.gather(*list(manager._tasks))
        return send

    @staticmethod
    def _ha_sensor(sensor_type, **config):
        return {"sensor_id": "s", "sensor_name": "S", "enabled": True, "sensor_type": sensor_type, "bindings": [{
            "kind": "ha_entity_state",
            "config": {"entity_id": "binary_sensor.s", "active_states": ["on"], **config},
        }]}

    async def test_inverted_sensor_of_any_type_closing_stays_armed_and_opening_triggers(self):
        for sensor_type in ("garage_door", "garage", "opening", "unknown", "pir", "rf",
                            "vibration", "smoke", "co", "water"):
            with self.subTest(sensor_type=sensor_type):
                alarm = await self._armed(self._ha_sensor(
                    sensor_type, active_states=["off"], inactive_states=["on"]), sensor_id="s")
                send = await self._through_adapter(alarm)
                await send("off", "on")
                self.assertEqual("armed_home", alarm._state)
                await send("on", "off")
                self.assertEqual("triggered", alarm._state)

    async def _door_opens_while_the_alarm_is_busy(self, meanwhile):
        """Hold the alarm lock, open the door, act, reload, then let go."""
        alarm = await self._armed(self._ha_sensor("door"), sensor_id="s")
        module = _event_adapter_module()
        listeners, counts = [], []

        def track(_hass, _states, callback):
            listeners.append(callback)
            return types.SimpleNamespace(async_remove=lambda: listeners.remove(callback))

        hass = types.SimpleNamespace(
            async_create_task=asyncio.create_task,
            states=types.SimpleNamespace(get=lambda _entity_id: None),
        )
        patcher = patch.object(module, "async_track_state_change_filtered", track)
        patcher.start()
        self.addCleanup(patcher.stop)
        manager = module.EventAdapterManager(hass, alarm._storage, alarm)
        await manager.async_setup()
        self.addAsyncCleanup(manager.async_teardown)
        release = asyncio.Event()
        holder = asyncio.create_task(alarm._run_transition_serialized(release.wait))
        await asyncio.sleep(0)
        listeners[0](types.SimpleNamespace(data={
            "entity_id": "binary_sensor.s",
            "old_state": types.SimpleNamespace(state="off", last_changed=_T1, attributes={}),
            "new_state": types.SimpleNamespace(state="on", last_changed=_T2, attributes={}),
        }))
        event = next(iter(manager._tasks))
        for _ in range(5):
            await asyncio.sleep(0)
        self.assertFalse(event.done())
        meanwhile(alarm)

        async def watch():
            while True:
                counts.append(len(listeners))
                await asyncio.sleep(0)

        watcher = asyncio.create_task(watch())
        await asyncio.sleep(0)
        # The reload neither waits for the event nor deadlocks with it.
        await asyncio.wait_for(manager.async_reload(), 1)
        watcher.cancel()
        release.set()
        await holder
        await asyncio.gather(event, return_exceptions=True)
        await asyncio.sleep(0)
        return alarm, manager, counts

    async def test_event_waiting_on_the_alarm_survives_an_adapter_reload(self):
        alarm, manager, counts = await self._door_opens_while_the_alarm_is_busy(lambda _alarm: None)
        self.assertEqual("triggered", alarm._state)
        # Other work never ran while no listener was registered.
        self.assertNotIn(0, counts)
        self.assertFalse(manager._tasks)

    async def test_waiting_event_of_a_disabled_or_deleted_sensor_is_refused(self):
        def disable(alarm):
            alarm._storage.data["sensor_manager"]["sensors"]["s"]["enabled"] = False

        def delete(alarm):
            alarm._storage.data["sensor_manager"]["sensors"].pop("s")

        for change in (disable, delete):
            with self.subTest(change=change.__name__):
                alarm, _manager, _counts = await self._door_opens_while_the_alarm_is_busy(change)
                self.assertEqual("armed_home", alarm._state)

    async def test_custom_clear_word_stays_armed_and_active_word_triggers(self):
        alarm = await self._armed(self._ha_sensor(
            "smoke", active_states=["alarm"], inactive_states=["ok"]), sensor_id="s")
        send = await self._through_adapter(alarm)
        await send("alarm", "ok")
        self.assertEqual("armed_home", alarm._state)
        await send("ok", "alarm")
        self.assertEqual("triggered", alarm._state)

    async def test_normal_polarity_garage_still_triggers_on_open(self):
        alarm = await self._armed(self._ha_sensor(
            "garage_door", active_states=["on"], inactive_states=["off"]), sensor_id="s")
        send = await self._through_adapter(alarm)
        await send("on", "off")
        self.assertEqual("armed_home", alarm._state)
        await send("off", "on")
        self.assertEqual("triggered", alarm._state)

    async def test_attribute_update_on_active_sensor_stays_armed(self):
        alarm = await self._armed(self._ha_sensor("pir"), sensor_id="s")
        send = await self._through_adapter(alarm)
        await send("on", "on", old_changed=_T1, new_changed=_T1, battery=89)
        self.assertEqual("armed_home", alarm._state)

    async def test_force_updated_repeat_still_triggers(self):
        alarm = await self._armed(self._ha_sensor("pir"), sensor_id="s")
        send = await self._through_adapter(alarm)
        await send("on", "on", old_changed=_T1, new_changed=_T2)
        self.assertEqual("triggered", alarm._state)

    async def test_attribute_update_reaches_no_sensor_alert_or_smart_arm(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["s"] = self._ha_sensor("door")
        alarm.hass.data[alarm_module.DOMAIN]["notification_manager"] = types.SimpleNamespace(
            handle_sensor_event=AsyncMock())
        alarm.hass.data[alarm_module.DOMAIN]["smart_arm_triggers"] = types.SimpleNamespace(
            async_handle_sensor_event=AsyncMock())
        lanes = []
        original = alarm._queue_side_effect

        def record(lane, factory, *, guard=None, coalesce=False):
            lanes.append(lane)
            return original(lane, factory, guard=guard, coalesce=coalesce)

        alarm._queue_side_effect = record
        send = await self._through_adapter(alarm)
        await send("on", "on", old_changed=_T1, new_changed=_T1, battery=89)
        self.assertEqual([], [lane for lane in lanes if lane in {"sensor_alerts", "smart_arm"}])
        await send("off", "on")  # the opposite case: a real opening reaches both
        self.assertEqual(["sensor_alerts", "smart_arm"],
                         [lane for lane in lanes if lane in {"sensor_alerts", "smart_arm"}])

    async def _queued_sensor_alert(self, manager):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["s"] = {"enabled": True}
        alarm._storage.data["zones"].update({
            "hall": {"name": "Hall", "sensors": ["s"]},
            "upstairs": {"name": "Upstairs", "sensors": ["s"]},
        })
        alarm.hass.data[alarm_module.DOMAIN]["notification_manager"] = manager
        lanes = []
        original = alarm._queue_side_effect

        def record(lane, factory, *, guard=None, coalesce=False):
            lanes.append(lane)
            return original(lane, factory, guard=guard, coalesce=coalesce)

        alarm._queue_side_effect = record
        await alarm._process_normalized_sensor_event({
            "sensor_id": "s", "sensor_name": "S", "sensor_type": "water",
            "event": "water", "state": "wet", "source_type": "manual",
        })
        await asyncio.gather(*list(alarm._side_effects._workers.values()))
        return lanes

    async def test_sensor_alert_receives_every_zone_of_the_sensor(self):
        manager = types.SimpleNamespace(handle_sensor_event=AsyncMock())
        await self._queued_sensor_alert(manager)
        context = manager.handle_sensor_event.await_args.args[0]
        self.assertEqual("hall", context["zone_key"])
        self.assertEqual(["hall", "upstairs"], context["zone_keys"])

    async def test_critical_sensor_alert_uses_its_own_lane(self):
        for critical, lane in ((True, "sensor_alerts_critical"), (False, "sensor_alerts")):
            with self.subTest(critical=critical):
                manager = types.SimpleNamespace(
                    handle_sensor_event=AsyncMock(),
                    sensor_event_is_critical=lambda _event, value=critical: value,
                )
                lanes = await self._queued_sensor_alert(manager)
                self.assertIn(lane, lanes)
                manager.handle_sensor_event.assert_awaited_once()

    async def test_attribute_update_on_managed_sos_sensor_does_not_fire(self):
        source = {"kind": "managed_sensor", "config": {"managed_sensor_id": "s"}}
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["s"] = self._ha_sensor("remote")
        alarm._storage.get_sos_config = lambda: {"enabled": True, "trigger_sources": [source]}
        alarm._trigger_sos = AsyncMock(return_value=True)
        send = await self._through_adapter(alarm)
        await send("on", "on", old_changed=_T1, new_changed=_T1, battery=89)
        alarm._trigger_sos.assert_not_awaited()
        await send("off", "on")
        alarm._trigger_sos.assert_awaited_once()

    async def test_bypassed_door_returning_open_with_no_history_stays_bypassed(self):
        # Coordinator decision: unchanged until the owner decides otherwise.
        alarm = await self._armed(self._ha_sensor("door"), sensor_id="s")
        alarm._storage.data.setdefault("security_runtime", {})["open_sensor_bypass"] = [
            {"sensor_id": "s", "name": "S", "mode": "armed_home"},
        ]
        send = await self._through_adapter(alarm)
        await send("unavailable", "on")
        self.assertEqual("armed_home", alarm._state)
        self.assertEqual(["s"], [row["sensor_id"] for row in alarm._open_sensor_bypass()])

    async def test_disabled_managed_sensor_cannot_extend_triggered_incident(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"].update({
            "first": {"enabled": True},
            "disabled": {"enabled": False},
        })
        alarm._storage.data["modes"]["armed_home"]["zones"] = {
            "_unassigned": True,
        }
        await alarm._begin_arming("home")
        await alarm._process_normalized_sensor_event({
            "sensor_id": "first", "sensor_name": "First", "sensor_type": "door",
            "event": "contact", "state": "open", "source_type": "manual",
        })
        self.assertEqual("triggered", alarm._state)
        before = len(alarm._storage.data["alarm_triggers"][-1].get("events", []))

        await alarm._process_normalized_sensor_event({
            "sensor_id": "disabled", "sensor_name": "Disabled", "sensor_type": "door",
            "event": "contact", "state": "open", "source_type": "integrated_rf_bridge",
        })

        self.assertEqual(
            before,
            len(alarm._storage.data["alarm_triggers"][-1].get("events", [])),
        )
    async def test_sensor_enablement_is_rechecked_across_async_ingress_work(self):
        for initial, during_processing in ((False, True), (True, False)):
            with self.subTest(initial=initial, during_processing=during_processing):
                alarm = self.alarm()
                alarm._storage.data["sensor_manager"]["sensors"]["door"] = {
                    "enabled": initial,
                }
                alarm._storage.data["modes"]["armed_home"]["zones"] = {
                    "_unassigned": True,
                }
                smart_arm = AsyncMock()
                alarm.hass.data[alarm_module.DOMAIN]["smart_arm_triggers"] = (
                    types.SimpleNamespace(async_handle_sensor_event=smart_arm)
                )

                async def mutate_during_history(*args, **kwargs):
                    alarm._storage.data["sensor_manager"]["sensors"]["door"][
                        "enabled"
                    ] = during_processing

                alarm._storage.log_activity = mutate_during_history
                await alarm._begin_arming("home")
                await alarm._process_normalized_sensor_event({
                    "sensor_id": "door", "sensor_name": "Door", "sensor_type": "door",
                    "event": "contact", "state": "open", "source_type": "manual",
                })

                self.assertEqual("armed_home", alarm._state)
                self.assertFalse(alarm._pending_events)
                smart_arm.assert_not_awaited()

    async def test_pending_entry_is_cancelled_when_sensor_authority_is_revoked(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["door"] = {
            "enabled": True,
        }
        alarm._storage.data["modes"]["armed_home"]["zones"] = {
            "_unassigned": True,
        }
        await alarm._begin_arming("home")
        alarm._state = alarm_module.STATE_PENDING
        alarm._pending_events = [{
            "sensor": "Door",
            "sensor_id": "door",
            "entry_delay_id": "entry-disabled",
        }]
        alarm._entry_transition_id = "entry-disabled"
        alarm._storage.data["entry_transition"] = {
            "transition_id": "entry-disabled",
        }
        alarm._storage.data["sensor_manager"]["sensors"]["door"]["enabled"] = False

        self.assertFalse(await alarm._trigger(alarm._pending_events.copy()))

        self.assertEqual("armed_home", alarm._state)
        self.assertFalse(alarm._pending_events)
        self.assertNotIn("entry_transition", alarm._storage.data)

    async def test_camera_disable_revokes_pending_alarm_authority(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["camera-person"] = {
            "enabled": True, "origin": "camera", "origin_detail": "camera_front",
        }
        camera = {"lifecycle": "managed", "channels": {
            "person": {"sensor_id": "camera-person", "destination": "alarm_sensor"},
        }}
        alarm._storage.data["camera_registry"] = {"version": 1, "cameras": {"camera_front": camera}}
        alarm._storage.data["modes"]["armed_home"]["zones"] = {"_unassigned": True}
        await alarm._begin_arming("home")
        self.assertTrue(alarm._managed_sensor_allows_alarm("camera-person"))
        camera["lifecycle"] = "disabled"
        self.assertFalse(alarm._managed_sensor_allows_alarm("camera-person"))
        self.assertFalse(await alarm._trigger([{"sensor_id": "camera-person", "sensor": "Person"}]))
        self.assertEqual("armed_home", alarm._state)

    async def test_deleted_camera_sensor_cannot_trigger_from_pending_event(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["adopted-person"] = {
            "enabled": True, "origin": "camera", "origin_detail": "camera_front",
        }
        alarm._storage.data["camera_registry"] = {"version": 1, "cameras": {
            "camera_front": {"lifecycle": "managed", "channels": {
                "person": {"sensor_id": "adopted-person", "destination": "alarm_sensor"},
            }},
        }}
        alarm._storage.data["modes"]["armed_home"]["zones"] = {"_unassigned": True}
        await alarm._begin_arming("home")
        pending = {"sensor_id": "adopted-person", "sensor": "Person",
                   "camera_id": "camera_front", "camera_channel_id": "person"}
        del alarm._storage.data["sensor_manager"]["sensors"]["adopted-person"]
        self.assertFalse(await alarm._trigger([pending]))
        self.assertEqual("armed_home", alarm._state)

    async def test_disable_during_trigger_commit_cancels_alarm(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["door"] = {
            "enabled": True,
        }
        alarm._storage.data["modes"]["armed_home"]["zones"] = {
            "_unassigned": True,
        }
        await alarm._begin_arming("home")

        async def disable_while_cancelling(*, max_wait=None):
            alarm._storage.data["sensor_manager"]["sensors"]["door"][
                "enabled"
            ] = False

        alarm._cancel_all_timers = disable_while_cancelling
        result = await alarm._trigger([{
            "sensor": "Door",
            "sensor_id": "door",
            "context": "instant",
        }])

        self.assertFalse(result)
        self.assertEqual("armed_home", alarm._state)

    async def test_trigger_boundary_fails_closed_for_missing_or_malformed_identity(self):
        for events in ([{"sensor": "Missing ID"}], ["not-an-event"], [None]):
            with self.subTest(events=events):
                alarm = self.alarm()
                await alarm._begin_arming("home")

                self.assertFalse(await alarm._trigger(events))
                self.assertEqual("armed_home", alarm._state)

    async def test_trigger_boundary_filters_disabled_sensor_from_mixed_batch(self):
        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"].update({
            "disabled": {"enabled": False},
            "active": {"enabled": True},
        })
        alarm._storage.data["modes"]["armed_home"]["zones"] = {
            "_unassigned": True,
        }
        await alarm._begin_arming("home")

        self.assertTrue(await alarm._trigger([
            {"sensor": "Disabled", "sensor_id": "disabled", "context": "instant"},
            {"sensor": "Active", "sensor_id": "active", "context": "instant"},
        ]))

        self.assertEqual("triggered", alarm._state)
        self.assertEqual("active", alarm._trigger_initial_sensor_data["sensor_id"])
        self.assertEqual(
            ["active"],
            [
                event.get("sensor_id")
                for event in alarm._storage.data["alarm_triggers"][-1]["events"]
            ],
        )

    async def test_managed_enabled_values_fail_closed_except_legacy_missing(self):
        for enabled in (False, None, 0, 1, "false", "true", [], {}):
            with self.subTest(enabled=enabled):
                alarm = self.alarm()
                alarm._storage.data["sensor_manager"]["sensors"]["door"] = {
                    "enabled": enabled,
                }
                alarm._storage.data["modes"]["armed_home"]["zones"] = {
                    "_unassigned": True,
                }
                await alarm._begin_arming("home")

                self.assertFalse(await alarm._trigger([
                    {"sensor": "Door", "sensor_id": "door", "context": "instant"},
                ]))
                self.assertEqual("armed_home", alarm._state)

        alarm = self.alarm()
        alarm._storage.data["sensor_manager"]["sensors"]["legacy"] = {}
        alarm._storage.data["modes"]["armed_home"]["zones"] = {
            "_unassigned": True,
        }
        await alarm._begin_arming("home")
        self.assertTrue(await alarm._trigger([
            {"sensor": "Legacy", "sensor_id": "legacy", "context": "instant"},
        ]))
        self.assertEqual("triggered", alarm._state)

    async def test_delayed_trigger_waiting_for_lock_cannot_trigger_a_new_arm_cycle(self):
        alarm = self.alarm()
        await alarm._begin_arming("home")
        entered = asyncio.Event()
        release = asyncio.Event()
        async def newer_cycle():
            entered.set()
            await release.wait()
            await alarm._perform_disarm(log_public=False)
            await alarm._begin_arming("away")
        owner = asyncio.create_task(alarm._run_transition_serialized(newer_cycle))
        await entered.wait()
        stale = asyncio.create_task(alarm._trigger([{"sensor": "Door", "sensor_id": "door"}]))
        await asyncio.sleep(0)
        release.set()
        await owner
        self.assertFalse(await stale)
        self.assertEqual(alarm._state, "armed_away")

    async def test_old_watchdog_callback_cannot_restore_over_a_new_incident(self):
        alarm = self.alarm()
        await alarm._begin_arming("home")
        await alarm._trigger([{"sensor": "Door", "sensor_id": "door"}])
        alarm._storage.data["modes"]["armed_home"]["watchdog_retrigger"] = True
        callbacks = []
        original = alarm._create_observed_task
        alarm._create_observed_task = lambda attr, coro, **kwargs: callbacks.append(coro)
        await alarm._start_trigger_watchdog(deadline_at=alarm_module.utcnow())
        alarm._create_observed_task = original
        await alarm._perform_disarm(log_public=False)
        await alarm._begin_arming("away")
        await alarm._trigger([{"sensor": "Other door", "sensor_id": "other_door"}])
        incident = alarm._alarm_incident_id
        await callbacks[0]
        self.assertEqual(alarm._state, "triggered")
        self.assertEqual(alarm._alarm_incident_id, incident)
        self.assertNotIn("closed", alarm._storage.data["alarm_triggers"][-1])

    async def test_reminder_claim_is_single_flight_and_late_result_cannot_restore_metadata(self):
        alarm = _alarm()
        started = asyncio.Event()
        release = asyncio.Event()
        async def stalled(*args, **kwargs):
            started.set()
            await release.wait()
            kwargs["delivery_reports"]["phone"] = {"accepted": True}
            return {"phone"}
        with patch.object(alarm_module, "_async_send_notification", stalled):
            task = asyncio.create_task(alarm._maybe_send_reminder(alarm._trigger_initial_sensor_data.copy()))
            await asyncio.wait_for(started.wait(), 1)
            self.assertFalse(await alarm._maybe_send_reminder(alarm._trigger_initial_sensor_data.copy()))
            alarm._state = "disarmed"
            alarm._reset_trigger_reminder_state()
            release.set()
            self.assertFalse(await task)
        self.assertIsNone(alarm._last_reminder_ts)
        self.assertNotIn("trigger_runtime", alarm._storage.data)

    async def test_successful_auth_bookkeeping_never_waits_for_disk(self):
        alarm = self.alarm()
        storage = alarm._storage
        security = {"failed_attempts": 2, "lock_until": None, "lockout_count": 1}
        storage._get_security = lambda: security
        storage.count_recent_failures = lambda **kwargs: 2
        await asyncio.wait_for(alarm_module.AlarmStorage.record_successful_auth(storage, USER), 0.25)
        self.assertEqual(security["failed_attempts"], 0)
        self.assertEqual(storage._pending_prior_failures, 2)
        self.assertEqual(storage.scheduled[-1]["operation"], "successful_auth")

    async def test_inactive_guided_test_does_not_acquire_its_busy_workflow_lock(self):
        alarm = self.alarm()
        observe = AsyncMock(side_effect=AssertionError("inactive test should not be awaited"))
        manager = types.SimpleNamespace(
            observe_sensor=observe, should_suppress_sensor_effects=lambda sid: False,
            blocks_live_alarm_actions=lambda: False,
        )
        alarm.hass.data[alarm_module.DOMAIN]["guided_test_manager"] = manager
        alarm._storage.data["modes"]["armed_home"]["zones"] = {"_unassigned": True}
        await alarm._begin_arming("home")
        await alarm._process_normalized_sensor_event({
            "sensor_id": "door", "sensor_type": "door", "event": "contact",
            "state": "open", "source_type": "manual",
        })
        self.assertEqual(alarm._state, "triggered")
        observe.assert_not_called()

    async def test_tick_does_not_accumulate_behind_a_busy_transition(self):
        alarm = self.alarm(exit_delay=30)
        await alarm._begin_arming("home")
        started = asyncio.Event()
        release = asyncio.Event()
        async def stalled(**kwargs):
            started.set()
            await release.wait()
        alarm.async_reconcile_alarm_transition = AsyncMock(side_effect=stalled)
        first = asyncio.create_task(alarm._tick())
        await started.wait()
        await asyncio.gather(*(alarm._tick() for _ in range(100)))
        self.assertEqual(alarm.async_reconcile_alarm_transition.await_count, 1)
        release.set()
        await first

    async def test_late_initial_notification_does_not_restart_escalations_after_disarm(self):
        alarm = self.alarm()
        await alarm._begin_arming("home")
        await alarm._trigger([{"sensor": "Door", "sensor_id": "door"}])
        data = next(data for name, data in alarm.hass.bus.events if name == "home_alarm_triggered")
        notifications = sys.modules[f"{alarm_module.__package__}.notifications"]
        manager = notifications.HomeAlarmNotificationManager(alarm.hass, alarm._storage)
        manager._start_escalations = AsyncMock()
        entered, release = asyncio.Event(), asyncio.Event()
        async def stalled(*args):
            entered.set()
            await release.wait()
            return {"phone"}
        with patch.object(notifications, "async_send_notification", stalled):
            task = asyncio.create_task(manager._on_triggered(types.SimpleNamespace(data=data, context=None)))
            await entered.wait()
            await asyncio.wait_for(alarm._perform_disarm(log_public=False), 0.25)
            release.set()
            await task
        manager._start_escalations.assert_not_called()
        self.assertEqual(alarm._state, "disarmed")

    async def test_reactions_keep_disarm_cleanup_in_event_order(self):
        alarm = self.alarm()
        calls = []
        async def reaction(old, new):
            calls.append((old, new))
        alarm.hass.data[alarm_module.DOMAIN]["recipe_engine"] = types.SimpleNamespace(
            async_on_state_change=reaction,
        )
        await alarm._begin_arming("home")
        await alarm._trigger([{"sensor": "Door", "sensor_id": "door"}])
        await alarm._perform_disarm(log_public=False)
        await asyncio.gather(*alarm._side_effects._workers.values())
        self.assertEqual(calls, [
            ("disarmed", "armed_home"), ("armed_home", "triggered"), ("triggered", "disarmed"),
        ])

    async def test_repeated_sos_does_not_restart_triggered_alarm(self):
        alarm = self.alarm()
        await alarm._begin_arming("home")
        await alarm._trigger([{"sensor": "Door", "sensor_id": "door"}])
        deadline = alarm._deadline
        watchdog = alarm._trigger_task
        for _ in range(3):
            self.assertTrue(await alarm._trigger([{"sensor": "SOS", "event": "sos"}]))
        self.assertEqual(alarm._deadline, deadline)
        self.assertIs(alarm._trigger_task, watchdog)
        self.assertEqual(sum(name == "home_alarm_triggered" for name, _ in alarm.hass.bus.events), 1)

    async def test_an_alarm_triggered_while_disarmed_is_the_same_incident_after_a_restart(self):
        for mode in ("home", None):
            with self.subTest(mode=mode):
                alarm = self.alarm()
                if mode:
                    await alarm._begin_arming(mode)
                await alarm._trigger([{"sensor": "SOS", "sensor_id": "", "event": "sos"}])
                incident = alarm._alarm_incident_id
                await alarm._execute_action_with_context(
                    "silence_siren", USER, "pin", source_context={"source": "test"})
                storage = alarm._storage
                started = storage.data["trigger_runtime"]["triggered_at"]
                self.assertTrue(storage.data["trigger_runtime"]["siren_silenced"])

                restarted = _transition_alarm(storage)
                self.alarms.append(restarted)
                restarted._state = storage.data["state"]
                restarted._mode = storage.data.get("last_armed")
                restarted.prepare_startup_resume()
                await restarted.async_finish_startup()

                self.assertEqual(restarted._state, "triggered")
                self.assertEqual(restarted._alarm_incident_id, incident)
                self.assertEqual(restarted._siren_silenced_incident, incident)
                self.assertEqual(storage.data["trigger_runtime"]["triggered_at"], started)

    async def test_far_future_restored_arming_cannot_create_an_unbounded_transition(self):
        alarm = self.alarm()
        alarm._state = "arming_away"
        now = alarm_module.utcnow()
        alarm._storage.data["alarm_transition"] = {
            "transition_id": "corrupt", "target_state": "armed_away",
            "started_at": now.isoformat(), "deadline_at": (now + timedelta(days=365)).isoformat(),
        }
        await alarm.async_resume_state()
        self.assertEqual(alarm._state, "disarmed")
        self.assertEqual(alarm._last_transition_error["code"], "invalid_transition_deadline")
        self.assertIsNone(alarm._exit_task)

    async def test_far_future_restored_entry_triggers_instead_of_waiting_forever(self):
        alarm = self.alarm()
        alarm._state = "pending"
        alarm._mode = "armed_home"
        alarm._storage.data["entry_transition"] = {
            "transition_id": "corrupt", "mode": "armed_home", "events": [],
            "deadline_at": (alarm_module.utcnow() + timedelta(days=365)).isoformat(),
        }
        await alarm.async_resume_state()
        self.assertEqual(alarm._state, "triggered")
        self.assertIsNotNone(alarm._trigger_task)

    async def test_generic_legacy_arming_without_metadata_is_explicitly_recovered(self):
        alarm = self.alarm()
        alarm._state = "arming"
        await alarm.async_resume_state()
        self.assertEqual(alarm._state, "disarmed")
        self.assertEqual(alarm._last_transition_error["code"], "incomplete_transition_metadata")

    async def test_first_mqtt_motion_event_keeps_its_configured_zone(self):
        alarm = self.alarm()
        storage = alarm._storage
        storage.append_config_audit = lambda **kwargs: None
        storage.data["sensor_manager"]["sensors"]["zigbee_motion"] = {"enabled": True}
        storage.data["zones"].update({
            "interior": {"name": "Interior", "sensors": []},
            "perimeter": {"name": "Perimeter", "sensors": ["zigbee_motion"]},
        })
        storage.data["modes"]["armed_home"]["zones"] = {"interior": False, "perimeter": True}
        await alarm._begin_arming("home")

        await alarm._process_normalized_sensor_event({
            "sensor_id": "zigbee_motion", "sensor_type": "pir", "event": "motion",
            "state": "active", "source_type": "mqtt_binding",
        })

        self.assertEqual(storage.data["zones"]["perimeter"]["sensors"], ["zigbee_motion"])
        self.assertEqual(storage.data["zones"]["interior"]["sensors"], [])
        self.assertEqual(alarm._state, "triggered")

    async def test_sensor_auto_configuration_rolls_back_when_audit_fails(self):
        alarm = self.alarm()
        storage = alarm._storage
        storage._touch_mobile_activity = types.MethodType(
            alarm_module.AlarmStorage._touch_mobile_activity, storage
        )
        storage.add_managed_sensor = types.MethodType(
            alarm_module.AlarmStorage.add_managed_sensor, storage
        )
        storage.data.setdefault("zones", {}).setdefault("entrance", {"sensors": []})
        storage.append_config_audit = lambda **kwargs: (_ for _ in ()).throw(
            RuntimeError("audit unavailable")
        )
        scheduled = []
        storage.schedule_save = lambda **kwargs: scheduled.append(kwargs)

        await alarm._process_normalized_sensor_event({
            "sensor_id": "new-door",
            "sensor_name": "New door",
            "sensor_type": "door",
            "event": "contact",
            "state": "closed",
            "source_type": "integrated_rf_bridge",
        })

        self.assertNotIn("new-door", storage.data["sensor_manager"]["sensors"])
        self.assertNotIn("new-door", storage.data["zones"]["entrance"]["sensors"])
        self.assertTrue(scheduled)
        self.assertFalse(scheduled[0]["emit_config_changed"])
        self.assertEqual({"history"}, scheduled[0]["changed_domains"])
    async def test_sensor_publication_statistics_and_scheduling_failure_cannot_suppress_trigger(self):
        alarm = self.alarm()
        alarm._storage.data["modes"]["armed_home"]["zones"] = {"_unassigned": True}
        await alarm._begin_arming("home")
        def fail(*args, **kwargs):
            raise RuntimeError("auxiliary failure")
        alarm._emit_card_update = fail
        alarm._storage.update_sensor_stats = fail
        alarm._storage.schedule_save = fail
        await alarm._process_normalized_sensor_event({
            "sensor_id": "door", "sensor_type": "door", "event": "contact",
            "state": "open", "source_type": "manual",
        })
        self.assertEqual(alarm._state, "triggered")
        self.assertIsNotNone(alarm._trigger_task)

    async def test_notification_event_dispatch_is_bounded_and_reload_drops_old_callbacks(self):
        alarm = self.alarm()
        notifications = sys.modules[f"{alarm_module.__package__}.notifications"]
        manager = notifications.HomeAlarmNotificationManager(alarm.hass, alarm._storage)
        listeners = {}
        alarm.hass.bus.async_listen = lambda name, handler: listeners.setdefault(name, handler)
        manager._async_reload_sensor_alerts_locked = AsyncMock()
        entered, release = asyncio.Event(), asyncio.Event()
        async def stalled(event):
            entered.set()
            await release.wait()
        manager._on_triggered = AsyncMock(side_effect=stalled)
        manager._on_state_changed = AsyncMock()
        with patch.object(notifications, "async_discover_devices", AsyncMock()), patch.object(
            notifications, "secure_action_registry", return_value=types.SimpleNamespace(clear=lambda: None),
        ):
            await manager._async_setup_locked()
        old_effects = manager._alarm_effects
        old_effects.capacity = 3
        trigger_callback = listeners["home_alarm_triggered"]
        event = types.SimpleNamespace(data={}, context=None)
        try:
            await trigger_callback(event)
            await entered.wait()
            for _ in range(50):
                await trigger_callback(event)
            self.assertEqual(old_effects.diagnostics()["queued"], 3)
            await listeners["home_alarm_state_changed"](event)
            await asyncio.gather(old_effects._workers["home_alarm_state_changed"])
            manager._on_state_changed.assert_awaited_once()
        finally:
            release.set()
            await old_effects.close()
        manager._alarm_effects = alarm_module.AlarmSideEffects()
        await trigger_callback(event)
        self.assertEqual(manager._alarm_effects.diagnostics()["queued"], 0)
        await manager._alarm_effects.close()

    async def test_old_reminder_loop_cannot_attach_to_a_new_incident_after_cancel_is_ignored(self):
        alarm = _alarm(reminder={"require_new_event": False, "use_watchdog_delay": False})
        entered, release = asyncio.Event(), asyncio.Event()
        async def resistant_send(*args, **kwargs):
            entered.set()
            while not release.is_set():
                try:
                    await release.wait()
                except asyncio.CancelledError:
                    pass
            kwargs["delivery_reports"]["phone"] = {"accepted": True}
            return {"phone"}
        with patch.object(alarm_module, "_async_send_notification", resistant_send):
            task = asyncio.create_task(alarm._trigger_reminder_loop())
            await asyncio.wait_for(entered.wait(), 1)
            task.cancel()
            await asyncio.sleep(0)
            alarm._state_generation = 2
            alarm._trigger_started_at = alarm_module.utcnow()
            release.set()
            await asyncio.wait_for(task, 0.25)
        self.assertIsNone(alarm._last_reminder_ts)


if __name__ == "__main__":
    unittest.main()
