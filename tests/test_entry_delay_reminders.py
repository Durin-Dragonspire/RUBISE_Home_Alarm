from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import patch


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_alarm_module():
    package_name = "_home_alarm_entry_delay_reminder_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    components = types.ModuleType("homeassistant.components")
    alarm_component = types.ModuleType("homeassistant.components.alarm_control_panel")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_event = types.ModuleType("homeassistant.helpers.event")
    helpers_storage = types.ModuleType("homeassistant.helpers.storage")
    exceptions = types.ModuleType("homeassistant.exceptions")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class AlarmControlPanelEntity:
        @property
        def entity_id(self):
            return "alarm_control_panel.home_alarm"

        def async_write_ha_state(self):
            pass

    class AlarmControlPanelEntityFeature:
        ARM_HOME = 1
        ARM_AWAY = 2
        ARM_NIGHT = 4
        ARM_VACATION = 8
        ARM_CUSTOM_BYPASS = 16

    class HomeAssistantError(Exception):
        pass

    class HomeAssistant:
        pass

    class Context:
        def __init__(self, *, user_id=None):
            self.user_id = user_id

    class Event:
        pass

    class Store:
        def __init__(self, hass, version, key):
            self.hass = hass
            self.version = version
            self.key = key

        async def async_load(self):
            return None

        async def async_save(self, data):
            self.data = data

    alarm_component.AlarmControlPanelEntity = AlarmControlPanelEntity
    alarm_component.AlarmControlPanelEntityFeature = AlarmControlPanelEntityFeature
    helpers_event.async_track_time_interval = lambda *args, **kwargs: (lambda: None)
    helpers_event.async_track_state_change_event = lambda *args, **kwargs: (lambda: None)
    helpers_event.async_track_point_in_time = lambda *args, **kwargs: (lambda: None)
    helpers_storage.Store = Store
    exceptions.HomeAssistantError = HomeAssistantError
    core.HomeAssistant = HomeAssistant
    core.Context = Context
    core.Event = Event
    dt.utcnow = lambda: datetime.now(timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    dt.parse_time = lambda value: value

    homeassistant.components = components
    homeassistant.core = core
    homeassistant.helpers = helpers
    homeassistant.exceptions = exceptions
    homeassistant.util = util
    components.alarm_control_panel = alarm_component
    helpers.event = helpers_event
    helpers.storage = helpers_storage
    util.dt = dt

    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.core"] = core
    sys.modules["homeassistant.components"] = components
    sys.modules["homeassistant.components.alarm_control_panel"] = alarm_component
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.event"] = helpers_event
    sys.modules["homeassistant.helpers.storage"] = helpers_storage
    sys.modules["homeassistant.exceptions"] = exceptions
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.alarm_control_panel",
        ROOT / "alarm_control_panel.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.alarm_control_panel"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


alarm_module = _load_alarm_module()


class _FakeBus:
    def __init__(self):
        self.events = []

    def async_fire(self, event_type, data=None, **_kwargs):
        self.events.append((event_type, data))


class _FakeHass:
    def __init__(self):
        self.bus = _FakeBus()
        self.data = {}


class _FakeStorage:
    def __init__(self, *, latest_state="open", reminder=None):
        self.saved = 0
        self.data = {
            "modes": {
                "armed_home": {
                    "trigger_delay": 60,
                    "watchdog_retrigger": False,
                    "zones": {"_unassigned": True},
                    "excluded_sensors": [],
                }
            },
            "state": alarm_module.STATE_PENDING,
            "last_armed": "armed_home",
            "notifications": {
                "reminder": {
                    "enabled": True,
                    "delay_seconds": 60,
                    "require_new_event": True,
                    "use_watchdog_delay": False,
                    **(reminder or {}),
                }
            },
            "sensor_manager": {"sensors": {"front_door": {"enabled": True}}},
            "zones": {},
            "alarm_triggers": [],
            "activity_log": {
                "2026-06-16": [
                    {
                        "ts": "2026-06-16T12:00:00+00:00",
                        "sensor_id": "front_door",
                        "sensor_type": "door",
                        "sensor_name": "Front Door",
                        "event": "contact",
                        "state": latest_state,
                        "mode": "armed_home",
                    }
                ]
            },
        }

    async def save(self, *args, **kwargs):
        self.saved += 1

    async def start_trigger(self, armed_mode, sensor_name, *, defer_save=False, incident_id=None):
        self.data.setdefault("alarm_triggers", []).append({
            "mode": armed_mode,
            "sensor": sensor_name,
            "closed": False,
            "events": [],
        })


async def _deliver_triggered_events(alarm):
    notifications = sys.modules[f"{alarm_module.__package__}.notifications"]
    manager = notifications.HomeAlarmNotificationManager(alarm.hass, alarm._storage)
    async def no_escalations(*args):
        pass
    manager._start_escalations = no_escalations
    with patch.object(notifications, "async_send_notification", alarm_module._async_send_notification):
        for event_type, data in alarm.hass.bus.events:
            if event_type == "home_alarm_triggered":
                await manager._on_triggered(types.SimpleNamespace(data=data, context=None))


async def _trigger_and_deliver(alarm, events):
    await alarm._trigger(events)
    await _deliver_triggered_events(alarm)


def _alarm(*, latest_state="open", reminder=None, now=None, triggered_at=None):
    now = now or datetime(2026, 6, 16, 12, 2, tzinfo=timezone.utc)
    triggered_at = triggered_at or (now - timedelta(seconds=120))
    alarm_module.utcnow = lambda: now
    alarm = object.__new__(alarm_module.HomeAlarm)
    alarm.hass = _FakeHass()
    alarm._storage = _FakeStorage(latest_state=latest_state, reminder=reminder)
    alarm._state = alarm_module.STATE_TRIGGERED
    alarm._mode = "armed_home"
    alarm._reminder_task = None
    alarm._trigger_started_at = triggered_at
    alarm._first_reminder_due_at = alarm._trigger_started_at + timedelta(
        seconds=int(alarm._storage.data["notifications"]["reminder"].get("delay_seconds", 60))
    )
    alarm._last_reminder_ts = None
    alarm._last_sensor_event_ts = None
    alarm._watchdog_expired_at = None
    alarm._last_ignored_reminder_activity = None
    alarm._trigger_initial_sensor_data = {
        "sensor_id": "front_door",
        "sensor_name": "Front Door",
        "sensor_type": "door",
        "zone": None,
        "zone_name": None,
        "event_source": "sensor_event",
    }
    return alarm


def _pending_alarm(*, now=None):
    now = now or datetime(2026, 6, 16, 12, 1, tzinfo=timezone.utc)
    alarm_module.utcnow = lambda: now
    alarm = object.__new__(alarm_module.HomeAlarm)
    alarm.hass = _FakeHass()
    alarm._storage = _FakeStorage()
    alarm._state = alarm_module.STATE_PENDING
    alarm._phase = "entry"
    alarm._mode = "armed_home"
    alarm._deadline = now
    alarm._exit_task = None
    alarm._entry_task = None
    alarm._trigger_task = None
    alarm._reminder_task = None
    alarm._pending_events = []
    alarm._entry_delay_notification_id = "entry_test"
    alarm._alarm_incident_id = "entry_test"
    alarm._trigger_started_at = None
    alarm._first_reminder_due_at = None
    alarm._last_reminder_ts = None
    alarm._last_sensor_event_ts = None
    alarm._trigger_initial_sensor_data = None
    alarm._last_ignored_reminder_activity = None
    alarm._watchdog_expired_at = None

    async def no_watchdog():
        return None

    alarm._start_trigger_watchdog = no_watchdog
    alarm._start_trigger_reminder_loop = lambda: None
    return alarm


class EntryDelayReminderTests(unittest.TestCase):
    def test_triggered_incident_keeps_original_mode_notification_severity(self):
        alarm = object.__new__(alarm_module.HomeAlarm)
        alarm._storage = _FakeStorage()
        alarm._storage.data["modes"]["armed_home"]["notification_severity"] = "warning"
        triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)

        alarm._snapshot_alarm_incident_notification_context("armed_home", triggered_at)
        alarm._storage.data["modes"]["armed_home"]["notification_severity"] = "emergency"

        snapshot = alarm._alarm_incident_delivery_context()
        self.assertEqual(snapshot["alarm_mode_key"], "armed_home")
        self.assertEqual(snapshot["mode_notification_severity"], "warning")
        self.assertEqual(snapshot["mode_notification_resolution"], "explicit_mode")
        self.assertEqual(snapshot["mode_notification_snapshot_at"], triggered_at.isoformat(timespec="seconds"))

    def test_entry_delay_expiry_sends_independent_alarm_triggered_notification(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"mobile_app_pixel"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            alarm = _pending_alarm()
            asyncio.run(_trigger_and_deliver(alarm, [{
                "ts": "2026-06-16T12:00:00+00:00",
                "sensor": "Front Door",
                "sensor_id": "front_door",
                "sensor_type": "door",
                "context": "entry",
                "entry_delay_id": "entry_test",
            }]))
        finally:
            alarm_module._async_send_notification = original

        self.assertEqual(alarm._state, alarm_module.STATE_TRIGGERED)
        self.assertEqual(len(calls), 1)
        self.assertEqual(calls[0][0], "alarm_triggered")
        self.assertEqual(calls[0][1]["incident_id"], "entry_test")
        self.assertEqual(calls[0][1]["sensor_id"], "front_door")
        self.assertEqual(calls[0][1]["sensor_name"], "Front Door")
        self.assertEqual(calls[0][1]["alarm_state"], alarm_module.STATE_TRIGGERED)
        triggered_events = [
            data
            for event_type, data in alarm.hass.bus.events
            if event_type == "home_alarm_triggered"
        ]
        self.assertEqual(len(triggered_events), 1)
        self.assertFalse(triggered_events[0]["notification_already_sent"])
        self.assertNotIn("notification_target_ids", triggered_events[0])

    def test_triggered_send_exception_keeps_bus_fallback_enabled(self):
        async def fail_send(*args, **kwargs):
            raise RuntimeError("primary notification path unavailable")

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fail_send
        try:
            alarm = _pending_alarm()
            asyncio.run(alarm._trigger([{
                "sensor": "Front Door",
                "sensor_id": "front_door",
                "sensor_type": "door",
                "context": "entry",
                "entry_delay_id": "entry_test",
            }]))
        finally:
            alarm_module._async_send_notification = original

        triggered = [
            data for event_type, data in alarm.hass.bus.events
            if event_type == "home_alarm_triggered"
        ]
        self.assertEqual(len(triggered), 1)
        self.assertFalse(triggered[0]["notification_already_sent"])


class _TransitionStorage:
    def __init__(
        self,
        *,
        exit_delay=0.01,
        fail_audit=False,
        fail_close=False,
        block_nondeferred_audit=False,
    ):
        self.fail_audit = fail_audit
        self.fail_close = fail_close
        self.block_nondeferred_audit = block_nondeferred_audit
        self.audit_calls = []
        self.scheduled = []
        self.data = {
            "state": alarm_module.STATE_DISARMED,
            "last_armed": None,
            "modes": {
                "armed_home": {"enabled": True, "exit_delay": exit_delay},
                "armed_away": {"enabled": True, "exit_delay": exit_delay},
                "armed_night": {"enabled": True, "exit_delay": exit_delay},
                "armed_vacation": {"enabled": True, "exit_delay": exit_delay},
                "armed_custom_bypass": {"enabled": True, "exit_delay": exit_delay},
            },
            "zones": {},
            "users": [],
            "alarm_triggers": [],
            "sensor_manager": {"sensors": {}},
            "sensor_stats": {},
            "notifications": {},
        }

    def schedule_save(self, **kwargs):
        self.scheduled.append(kwargs)

    async def save(self, **kwargs):
        return None

    async def close_trigger(self, **_kwargs):
        if self.fail_close:
            raise RuntimeError("history unavailable")

    async def log_user_activity(self, *args, **kwargs):
        self.audit_calls.append({"args": args, "kwargs": kwargs})
        if self.fail_audit:
            raise RuntimeError("audit unavailable")
        if self.block_nondeferred_audit and not kwargs.get("defer_save"):
            await asyncio.Event().wait()

    def evaluate_user_access_window(self, user):
        return {"allowed": True}

    def get_sos_config(self):
        return {"enabled": False}

    def get_sos_runtime(self):
        return {}


def _transition_alarm(storage=None):
    hass = _FakeHass()
    hass.data = {alarm_module.DOMAIN: {}}
    alarm = alarm_module.HomeAlarm(hass, "transition-test", storage or _TransitionStorage())
    return alarm


class AlarmTransitionRecoveryTests(unittest.IsolatedAsyncioTestCase):
    async def test_expired_entry_recovery_waits_for_startup_consumers(self):
        storage = _TransitionStorage()
        storage.data.update(
            state=alarm_module.STATE_PENDING,
            last_armed="armed_home",
            entry_transition={
                "transition_id": "persisted-entry",
                "mode": "armed_home",
                "deadline_at": (alarm_module.utcnow() - timedelta(seconds=2)).isoformat(),
                "events": [],
            },
        )
        alarm = _transition_alarm(storage)
        self.addAsyncCleanup(alarm.async_will_remove_from_hass)
        alarm.prepare_startup_resume()
        await alarm._tick()
        self.assertEqual(alarm._alarm_incident_id, "persisted-entry")
        self.assertEqual(alarm._state, alarm_module.STATE_PENDING)
        self.assertFalse(any(name == "home_alarm_triggered" for name, _ in alarm.hass.bus.events))

        await alarm.async_finish_startup()
        await alarm.async_finish_startup()
        self.assertEqual(alarm._state, alarm_module.STATE_TRIGGERED)
        events = [data for name, data in alarm.hass.bus.events if name == "home_alarm_triggered"]
        self.assertEqual(["persisted-entry"], [data["incident_id"] for data in events])

    async def test_silenced_siren_resumes_with_the_same_incident(self):
        storage = _TransitionStorage()
        alarm = _transition_alarm(storage)
        self.addAsyncCleanup(alarm.async_will_remove_from_hass)
        alarm._state = storage.data["state"] = alarm_module.STATE_TRIGGERED
        alarm._mode = "armed_home"
        alarm._trigger_started_at = alarm_module.utcnow()
        alarm._alarm_incident_id = "silenced-alarm"
        await alarm._execute_action_with_context(
            "silence_siren", {"id": "admin", "role": "admin", "enabled": True}, "pin",
        )
        self.assertIs(storage.data["trigger_runtime"]["siren_silenced"], True)

        restored = _transition_alarm(storage)
        self.addAsyncCleanup(restored.async_will_remove_from_hass)
        await restored.async_resume_state()
        self.assertEqual(restored._alarm_incident_id, "silenced-alarm")
        self.assertEqual(restored._siren_silenced_incident, "silenced-alarm")

    async def test_normal_arming_waits_until_configuration_restore_finishes(self):
        storage = _TransitionStorage(exit_delay=0)
        alarm = _transition_alarm(storage)
        self.addAsyncCleanup(alarm.async_will_remove_from_hass)
        storage._system_restore_active = True
        self.assertFalse(await alarm._begin_arming("home"))
        self.assertEqual(alarm._state, alarm_module.STATE_DISARMED)
        storage._system_restore_active = False
        self.assertTrue(await alarm._begin_arming("home"))

    async def test_concurrent_entry_starts_keep_first_deadline(self):
        original_now = alarm_module.utcnow
        fixed_now = datetime(2026, 8, 1, 12, 0, tzinfo=timezone.utc)
        alarm_module.utcnow = lambda: fixed_now
        try:
            alarm = _transition_alarm(_TransitionStorage(exit_delay=0))
            alarm._state = alarm_module.STATE_ARMED_HOME
            alarm._mode = alarm_module.STATE_ARMED_HOME
            alarm._pending_events = [{
                "sensor": "Front Door",
                "sensor_id": "front_door",
                "entry_delay_id": "entry_first",
            }]
            await alarm._start_entry_timer(delay_override=30)
            first_deadline = alarm._deadline
            await alarm._start_entry_timer(delay_override=300)
            self.assertEqual(alarm._deadline, first_deadline)
            self.assertEqual(alarm._entry_transition_id, "entry_first")
            await alarm.async_will_remove_from_hass()
        finally:
            alarm_module.utcnow = original_now

    def test_pending_entry_context_has_hard_memory_bound(self):
        self.assertEqual(alarm_module.MAX_PENDING_ENTRY_EVENTS, 256)

    async def test_concurrent_arm_requests_have_exactly_one_winner(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=30))
        user = {"id": "admin", "name": "Admin", "role": "admin", "enabled": True}

        results = await asyncio.gather(
            alarm._execute_action_with_context("arm_home", user, "test"),
            alarm._execute_action_with_context("arm_away", user, "test"),
        )

        self.assertEqual(results.count(None), 1)
        self.assertEqual(
            sum(result in {"transition_already_active", "already_armed"} for result in results),
            1,
        )
        self.assertIn(alarm._state, {alarm_module.STATE_ARMING_HOME, alarm_module.STATE_ARMING_AWAY})
        await alarm._perform_disarm(user, log_public=False)

    async def test_triggered_restart_preserves_incident_and_elapsed_watchdog(self):
        original_now = alarm_module.utcnow
        now = datetime(2026, 8, 1, 12, 0, tzinfo=timezone.utc)
        alarm_module.utcnow = lambda: now
        storage = _TransitionStorage(exit_delay=0)
        storage.data["state"] = alarm_module.STATE_TRIGGERED
        storage.data["last_armed"] = "armed_home"
        storage.data["modes"]["armed_home"].update({
            "trigger_delay": 300,
            "watchdog_retrigger": False,
        })
        storage.data["notifications"] = {
            "reminder": {
                "enabled": True,
                "delay_seconds": 60,
                "use_watchdog_delay": False,
                "require_new_event": True,
            }
        }
        triggered_at = now - timedelta(minutes=10)
        watchdog_expired_at = now - timedelta(minutes=5)
        storage.data["trigger_runtime"] = {
            "incident_id": "alarm_persisted",
            "mode": "armed_home",
            "triggered_at": triggered_at.isoformat(),
            "first_reminder_due_at": (triggered_at + timedelta(seconds=60)).isoformat(),
            "last_reminder_at": (now - timedelta(seconds=30)).isoformat(),
            "last_sensor_event_at": (now - timedelta(seconds=20)).isoformat(),
            "watchdog_deadline_at": None,
            "watchdog_expired_at": watchdog_expired_at.isoformat(),
            "initial_sensor": {"sensor_id": "front_door", "sensor_name": "Front Door"},
            "notification_context": {"alarm_mode_key": "armed_home"},
        }
        try:
            alarm = _transition_alarm(storage)
            await alarm.async_resume_state()
            self.assertEqual(alarm._alarm_incident_id, "alarm_persisted")
            self.assertEqual(alarm._trigger_started_at, triggered_at)
            self.assertEqual(alarm._watchdog_expired_at, watchdog_expired_at)
            self.assertIsNone(alarm._deadline)
            self.assertIsNone(alarm._trigger_task)
            self.assertEqual(alarm._trigger_initial_sensor_data["sensor_id"], "front_door")
            self.assertEqual(
                storage.data["trigger_runtime"]["incident_id"],
                "alarm_persisted",
            )
            await alarm.async_will_remove_from_hass()
        finally:
            alarm_module.utcnow = original_now

    async def test_stale_sensor_trigger_cannot_retrigger_after_disarm(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=0))
        calls = []

        async def fake_notify(*args, **kwargs):
            calls.append((args, kwargs))
            return {"phone"}

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_notify
        try:
            await alarm._trigger([{
                "event": "motion",
                "sensor": "Hall",
                "sensor_id": "hall_motion",
            }])
        finally:
            alarm_module._async_send_notification = original

        self.assertEqual(alarm._state, alarm_module.STATE_DISARMED)
        self.assertEqual(calls, [])

    async def test_normal_exit_delay_reaches_target_state(self):
        alarm = _transition_alarm()
        await alarm._begin_arming("away")
        self.assertEqual(alarm._state, alarm_module.STATE_ARMING_AWAY)
        self.assertIsNotNone(alarm._transition)
        self.assertIsNotNone(alarm._transition.task)
        # The 10 ms deadline is exact, but event-loop scheduling is not. Wait
        # for the observable state with a hard bound so a real completion
        # deadlock still fails without making the full suite load-sensitive.
        for _ in range(50):
            if alarm._state == alarm_module.STATE_ARMED_AWAY:
                break
            await asyncio.sleep(0.005)
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_AWAY)
        self.assertIsNone(alarm._transition)

    async def test_zero_delay_arms_immediately(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=0))
        await alarm._begin_arming("away")
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_AWAY)
        self.assertIsNone(alarm._transition)

    async def test_cancelled_completion_task_is_recovered_by_watchdog(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=0.02))
        await alarm._begin_arming("away")
        alarm._transition.task.cancel()
        await asyncio.sleep(0.04)
        await alarm.async_reconcile_alarm_transition(reason="test_watchdog")
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_AWAY)

    async def test_missing_completion_task_before_deadline_is_restarted(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=10))
        await alarm._begin_arming("away")
        original_task = alarm._transition.task
        original_task.cancel()
        await asyncio.sleep(0)
        alarm._transition.task = None
        result = await alarm.async_reconcile_alarm_transition(reason="lost_task")
        self.assertEqual(result["reason"], "transition_task_restarted")
        self.assertIsNotNone(alarm._transition.task)
        self.assertFalse(alarm._transition.task.done())
        await alarm.async_will_remove_from_hass()

    async def test_early_timer_wake_rechecks_monotonic_deadline(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=10))
        await alarm._begin_arming("away")
        transition = alarm._transition
        alarm._transition = None
        transition.task.cancel()
        await asyncio.sleep(0)
        alarm._transition = transition

        deadline = transition.deadline_monotonic
        monotonic_values = iter((
            deadline - 1.0,
            deadline - 0.5,
            deadline + 0.1,
            deadline + 0.1,
        ))
        sleep_calls = []
        original_monotonic = alarm_module._monotonic_now
        original_sleep = alarm_module.asyncio.sleep

        async def early_sleep(delay):
            sleep_calls.append(delay)

        alarm_module._monotonic_now = lambda: next(monotonic_values)
        alarm_module.asyncio.sleep = early_sleep
        try:
            alarm._schedule_transition_completion(transition)
            await transition.task
        finally:
            alarm_module._monotonic_now = original_monotonic
            alarm_module.asyncio.sleep = original_sleep

        self.assertEqual(len(sleep_calls), 2)
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_AWAY)
        self.assertIsNone(alarm._transition)

    async def test_expired_transition_cannot_survive_heartbeat_at_zero(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=10))
        await alarm._begin_arming("away")
        alarm._transition.deadline_monotonic = __import__("time").monotonic() - 1
        alarm._deadline = alarm_module.utcnow() - timedelta(seconds=1)
        await alarm._emit_heartbeat()
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_AWAY)
        heartbeat = [
            data
            for event_type, data in alarm.hass.bus.events
            if event_type == "home_alarm_state_heartbeat"
        ][-1]
        self.assertEqual(heartbeat["alarm_state"], alarm_module.STATE_ARMED_AWAY)
        self.assertIsNone(heartbeat["remaining_seconds"])

    async def test_transition_repair_failure_cannot_suppress_heartbeat(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=10))
        await alarm._begin_arming("away")

        def broken_schedule(_reason):
            raise RuntimeError("reconciliation scheduler unavailable")

        alarm._schedule_transition_reconcile = broken_schedule
        await alarm._emit_heartbeat()

        heartbeats = [
            data
            for event_type, data in alarm.hass.bus.events
            if event_type == "home_alarm_state_heartbeat"
        ]
        self.assertEqual(len(heartbeats), 1)
        self.assertEqual(heartbeats[0]["alarm_state"], alarm_module.STATE_ARMING_AWAY)
        # Do not leave the deliberately broken scheduler installed when the
        # isolated test loop cancels the simulated arming task during teardown.
        if alarm._transition is not None:
            alarm._transition.status = "completed"
            if alarm._transition.task is not None:
                alarm._transition.task.cancel()
                await asyncio.gather(alarm._transition.task, return_exceptions=True)

    async def test_invalid_target_at_deadline_rolls_back_with_structured_reason(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=10))
        await alarm._begin_arming("away")
        alarm._storage.data["modes"]["armed_away"]["enabled"] = False
        alarm._transition.deadline_monotonic = __import__("time").monotonic() - 1
        result = await alarm.async_reconcile_alarm_transition(reason="test_invalid_target")
        self.assertEqual(result["reason"], "transition_completion_failed")
        self.assertEqual(alarm._state, alarm_module.STATE_DISARMED)
        self.assertEqual(
            alarm._last_transition_error["code"],
            "transition_completion_failed",
        )
        recovered = [
            data
            for event_type, data in alarm.hass.bus.events
            if event_type == "home_alarm_transition_recovered"
        ]
        self.assertEqual(len(recovered), 1)
        self.assertEqual(recovered[0]["code"], "transition_completion_failed")

    async def test_state_publication_failure_does_not_block_transition(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=0.01))

        def fail_publication(*args, **kwargs):
            raise RuntimeError("event bus unavailable")

        alarm.hass.bus.async_fire = fail_publication
        with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
            await alarm._begin_arming("away")
            await asyncio.sleep(0.03)
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_AWAY)

    async def test_save_scheduler_failure_does_not_block_transition(self):
        storage = _TransitionStorage(exit_delay=0.01)

        def fail_schedule(**kwargs):
            raise RuntimeError("save scheduler unavailable")

        storage.schedule_save = fail_schedule
        alarm = _transition_alarm(storage)
        with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
            await alarm._begin_arming("away")
            await asyncio.sleep(0.03)
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_AWAY)

    async def test_completion_task_creation_failure_rolls_back_immediately(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=10))

        def fail_task_creation(transition):
            raise RuntimeError("task creation unavailable")

        alarm._schedule_transition_completion = fail_task_creation
        with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
            await alarm._begin_arming("away")
        self.assertEqual(alarm._state, alarm_module.STATE_DISARMED)
        self.assertIsNone(alarm._transition)
        self.assertEqual(
            alarm._last_transition_error["code"],
            "transition_completion_failed",
        )

    async def test_startup_future_transition_resumes_remaining_deadline(self):
        storage = _TransitionStorage(exit_delay=10)
        now = alarm_module.utcnow()
        storage.data["state"] = alarm_module.STATE_ARMING_AWAY
        storage.data["last_armed"] = "armed_away"
        storage.data["alarm_transition"] = {
            "transition_id": "persisted-transition",
            "kind": "arming",
            "source_state": alarm_module.STATE_DISARMED,
            "target_state": "armed_away",
            "started_at": (now - timedelta(seconds=5)).isoformat(),
            "deadline_at": (now + timedelta(seconds=5)).isoformat(),
            "status": "active",
            "last_error": None,
        }
        alarm = _transition_alarm(storage)
        await alarm.async_resume_state()
        self.assertEqual(alarm._state, alarm_module.STATE_ARMING_AWAY)
        self.assertEqual(alarm._transition.transition_id, "persisted-transition")
        self.assertIsNotNone(alarm._transition.task)
        await alarm.async_will_remove_from_hass()

    async def test_startup_expired_valid_transition_finalizes_immediately(self):
        storage = _TransitionStorage(exit_delay=10)
        now = alarm_module.utcnow()
        storage.data["state"] = alarm_module.STATE_ARMING_AWAY
        storage.data["last_armed"] = "armed_away"
        storage.data["alarm_transition"] = {
            "transition_id": "expired-transition",
            "kind": "arming",
            "source_state": alarm_module.STATE_DISARMED,
            "target_state": "armed_away",
            "started_at": (now - timedelta(seconds=20)).isoformat(),
            "deadline_at": (now - timedelta(seconds=10)).isoformat(),
            "status": "active",
            "last_error": None,
        }
        alarm = _transition_alarm(storage)
        await alarm.async_resume_state()
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_AWAY)
        self.assertIsNone(alarm._transition)

    async def test_old_transition_callback_cannot_modify_newer_state(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=10))
        await alarm._begin_arming("away")
        old_id = alarm._transition.transition_id
        alarm._transition.transition_id = "new-transition"
        result = await alarm.async_reconcile_alarm_transition(
            reason="old_callback",
            expected_transition_id=old_id,
        )
        self.assertEqual(result["reason"], "stale_transition_callback")
        self.assertEqual(alarm._state, alarm_module.STATE_ARMING_AWAY)
        await alarm.async_will_remove_from_hass()

    async def test_disarm_during_exit_delay_wins_even_when_history_and_audit_fail(self):
        storage = _TransitionStorage(exit_delay=10, fail_audit=True, fail_close=True)
        alarm = _transition_alarm(storage)
        await alarm._begin_arming("away")
        await alarm._execute_action_with_context(
            "disarm",
            {"id": "admin", "name": "Admin", "role": "admin", "enabled": True},
            "pin",
        )
        self.assertEqual(alarm._state, alarm_module.STATE_DISARMED)
        self.assertIsNone(alarm._transition)
        self.assertIsNone(alarm._exit_task)

    async def test_lovelace_arm_does_not_hold_transition_lock_for_audit_save(self):
        storage = _TransitionStorage(
            exit_delay=0.01,
            block_nondeferred_audit=True,
        )
        alarm = _transition_alarm(storage)
        user = {
            "id": "admin",
            "name": "Admin",
            "role": "admin",
            "enabled": True,
        }

        result = await asyncio.wait_for(
            alarm._execute_action_with_context(
                "arm_home",
                user,
                "lovelace_card_no_pin",
                source_context={"source": "lovelace_card"},
            ),
            timeout=0.1,
        )

        self.assertIsNone(result)
        self.assertTrue(storage.audit_calls)
        self.assertTrue(storage.audit_calls[-1]["kwargs"].get("defer_save"))
        for _ in range(50):
            if alarm._state == alarm_module.STATE_ARMED_HOME:
                break
            await asyncio.sleep(0.005)
        self.assertEqual(alarm._state, alarm_module.STATE_ARMED_HOME)
        self.assertFalse(alarm._transition_lock.locked())
        self.assertIsNone(alarm._exit_task)

    async def test_status_reconciliation_lock_wait_is_bounded(self):
        alarm = _transition_alarm(_TransitionStorage(exit_delay=10))
        await alarm._transition_lock.acquire()
        try:
            with self.assertRaises(asyncio.TimeoutError):
                await alarm.async_reconcile_alarm_transition(
                    reason="status_read",
                    lock_timeout=0.01,
                )
        finally:
            alarm._transition_lock.release()

    async def test_triggered_disarm_does_not_wait_for_stuck_reminder_delivery(self):
        storage = _TransitionStorage(exit_delay=0)
        storage.data["state"] = alarm_module.STATE_TRIGGERED
        storage.data["last_armed"] = alarm_module.STATE_ARMED_HOME
        alarm = _transition_alarm(storage)
        alarm._state = alarm_module.STATE_TRIGGERED
        alarm._mode = alarm_module.STATE_ARMED_HOME
        started = asyncio.Event()
        cancellation_seen = asyncio.Event()
        release = asyncio.Event()

        async def cancellation_resistant_reminder():
            started.set()
            while not release.is_set():
                try:
                    await release.wait()
                except asyncio.CancelledError:
                    cancellation_seen.set()

        reminder_task = asyncio.create_task(cancellation_resistant_reminder())
        alarm._reminder_task = reminder_task
        try:
            await started.wait()
            started_at = asyncio.get_running_loop().time()
            await asyncio.wait_for(
                alarm._perform_disarm(log_public=False),
                timeout=1.0,
            )
            elapsed = asyncio.get_running_loop().time() - started_at

            await asyncio.wait_for(cancellation_seen.wait(), timeout=0.5)
            self.assertTrue(cancellation_seen.is_set())
            self.assertLess(elapsed, 0.75)
            self.assertEqual(alarm._state, alarm_module.STATE_DISARMED)
            self.assertEqual(storage.data["state"], alarm_module.STATE_DISARMED)
            self.assertIsNone(alarm._reminder_task)
        finally:
            release.set()
            await asyncio.wait_for(reminder_task, timeout=1.0)

    async def test_startup_transient_without_metadata_fails_safe(self):
        storage = _TransitionStorage(exit_delay=10)
        storage.data["state"] = alarm_module.STATE_ARMING_AWAY
        storage.data["last_armed"] = "armed_away"
        alarm = _transition_alarm(storage)
        await alarm.async_resume_state()
        self.assertEqual(alarm._state, alarm_module.STATE_DISARMED)
        self.assertEqual(
            alarm._last_transition_error["code"],
            "incomplete_transition_metadata",
        )

    async def test_verified_pin_survives_success_bookkeeping_failure(self):
        storage = _TransitionStorage(exit_delay=10)
        user = {"id": "admin", "name": "Admin", "role": "admin", "enabled": True}
        storage.get_lockout_state = lambda: {"locked": False, "retry_after": 0, "failed_attempts": 0}
        storage.match_emergency_pin = lambda code: None
        storage.find_user_by_pin = lambda code, include_disabled=True: user

        async def fail_success(_user):
            raise RuntimeError("canonical store unavailable")

        storage.record_successful_auth = fail_success
        alarm = _transition_alarm(storage)
        authenticated = await alarm._authenticate_code("1234", "disarm")
        self.assertIs(authenticated, user)

    async def test_sensor_runtime_event_survives_history_save_failure(self):
        storage = _TransitionStorage()
        storage.schedule_save = None

        async def log_activity(*args, **kwargs):
            return None

        async def fail_save(**kwargs):
            raise RuntimeError("history store unavailable")

        storage.log_activity = log_activity
        storage.save = fail_save
        storage.update_sensor_stats = lambda *args, **kwargs: False
        alarm = _transition_alarm(storage)
        await alarm._process_normalized_sensor_event({
            "source_type": "manual",
            "source_id": "motion_1",
            "sensor_id": "motion_1",
            "sensor_name": "Motion 1",
            "sensor_type": "pir",
            "event": "motion",
            "state": "motion",
            "alarm_state": "disarmed",
            "entity_id": None,
            "ts": "2026-07-30T16:00:00+00:00",
            "raw": {},
        })
        self.assertTrue(any(name == "home_alarm_sensor_activity" for name, _ in alarm.hass.bus.events))

    def test_entry_timer_task_does_not_cancel_its_own_trigger_notification(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"mobile_app_pixel"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        async def run_from_entry_task():
            alarm = _pending_alarm()
            alarm._entry_task = asyncio.current_task()
            await alarm._trigger([{
                "ts": "2026-06-16T12:00:00+00:00",
                "sensor": "Front Door",
                "sensor_id": "front_door",
                "sensor_type": "door",
                "context": "entry",
                "entry_delay_id": "entry_test",
            }])
            await _deliver_triggered_events(alarm)
            return alarm

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            alarm = asyncio.run(run_from_entry_task())
        finally:
            alarm_module._async_send_notification = original

        self.assertEqual(alarm._state, alarm_module.STATE_TRIGGERED)
        self.assertEqual([call[0] for call in calls], ["alarm_triggered"])

    def test_early_activity_does_not_latch_future_reminder(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            early = triggered_at + timedelta(seconds=30)
            alarm = _alarm(now=early, triggered_at=triggered_at)
            sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": early,
            }))
            self.assertFalse(sent)
            self.assertEqual(calls, [])
            self.assertIsNotNone(alarm._last_ignored_reminder_activity)

            later = triggered_at + timedelta(seconds=120)
            alarm_module.utcnow = lambda: later
            asyncio.run(alarm._trigger_reminder_loop())
        finally:
            alarm_module._async_send_notification = original

        self.assertEqual(calls, [])
        self.assertIsNone(alarm._last_reminder_ts)

    def test_eligible_activity_sends_immediately(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            event_time = triggered_at + timedelta(seconds=90)
            alarm = _alarm(now=event_time, triggered_at=triggered_at)
            sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": event_time,
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertTrue(sent)
        self.assertEqual(calls[0][0], "alarm_still_triggered_reminder")
        self.assertTrue(calls[0][1]["is_reminder"])
        self.assertEqual(calls[0][1]["sensor_id"], "front_door")
        self.assertEqual(calls[0][1]["alarm_state"], "triggered")
        self.assertEqual(alarm._last_reminder_ts, event_time)

    def test_one_failing_phone_does_not_bypass_the_reminder_cooldown(self):
        # 2026-11-26: a failing phone made the whole reminder count as unsent,
        # so the next activity reminded everyone again inside the cooldown.
        seen = {}

        async def fake_send(hass, storage, event_type, context, **kwargs):
            seen["propagate"] = kwargs.get("propagate_target_errors")
            reports = kwargs.get("delivery_reports")
            reports.update({"phone": {"accepted": True},
                            "tablet": {"accepted": False, "error_code": "companion_timeout"}})
            return {"phone", "tablet"}

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            event_time = triggered_at + timedelta(seconds=90)
            alarm = _alarm(now=event_time, triggered_at=triggered_at)
            sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": event_time,
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertFalse(seen["propagate"])
        self.assertTrue(sent)
        self.assertEqual(alarm._last_reminder_ts, event_time)

    def test_no_accepted_phone_leaves_the_reminder_unsent(self):
        async def fake_send(hass, storage, event_type, context, **kwargs):
            kwargs.get("delivery_reports").update({"tablet": {"accepted": False}})
            return {"tablet"}

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            event_time = triggered_at + timedelta(seconds=90)
            alarm = _alarm(now=event_time, triggered_at=triggered_at)
            sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": event_time,
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertFalse(sent)
        self.assertIsNone(alarm._last_reminder_ts)

    def test_no_activity_after_cooldown_does_not_send(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            now = triggered_at + timedelta(seconds=360)
            alarm = _alarm(now=now, triggered_at=triggered_at)
            alarm._start_trigger_reminder_loop()
            asyncio.run(alarm._trigger_reminder_loop())
        finally:
            alarm_module._async_send_notification = original

        self.assertEqual(calls, [])

    def test_timer_mode_sends_without_sensor_activity_after_cooldown(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            now = triggered_at + timedelta(seconds=120)
            alarm = _alarm(
                now=now,
                triggered_at=triggered_at,
                reminder={"require_new_event": False},
            )
            sent = asyncio.run(alarm._maybe_send_reminder({
                "event_time": now,
                "event_source": "timer_reminder",
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertTrue(sent)
        self.assertEqual(len(calls), 1)
        self.assertEqual(calls[0][0], "alarm_still_triggered_reminder")
        self.assertTrue(calls[0][1]["is_reminder"])
        self.assertIsNone(calls[0][1]["sensor_id"])
        self.assertEqual(calls[0][1]["alarm_state"], "triggered")
        self.assertEqual(alarm._last_reminder_ts, now)

    def test_timer_mode_still_waits_for_cooldown(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            early = triggered_at + timedelta(seconds=30)
            alarm = _alarm(
                now=early,
                triggered_at=triggered_at,
                reminder={"require_new_event": False},
            )
            sent = asyncio.run(alarm._maybe_send_reminder({
                "event_time": early,
                "event_source": "timer_reminder",
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertFalse(sent)
        self.assertEqual(calls, [])
        self.assertIsNotNone(alarm._last_ignored_reminder_activity)

    def test_exact_boundary_activity_sends(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            event_time = triggered_at + timedelta(seconds=60)
            alarm = _alarm(now=event_time, triggered_at=triggered_at)
            sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": event_time,
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertTrue(sent)
        self.assertEqual(len(calls), 1)

    def test_repeat_cooldown_requires_new_activity_after_interval(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            first = triggered_at + timedelta(seconds=90)
            alarm = _alarm(now=first, triggered_at=triggered_at, reminder={"delay_seconds": 60})
            first_sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": first,
            }))
            early_repeat = first + timedelta(seconds=30)
            alarm_module.utcnow = lambda: early_repeat
            early_sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": early_repeat,
            }))
            late_repeat = first + timedelta(seconds=70)
            alarm_module.utcnow = lambda: late_repeat
            late_sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": late_repeat,
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertTrue(first_sent)
        self.assertFalse(early_sent)
        self.assertTrue(late_sent)
        self.assertEqual(len(calls), 2)

    def test_entry_delay_cooldown_begins_when_alarm_becomes_triggered(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            entry_started = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            triggered_at = entry_started + timedelta(seconds=60)
            early = entry_started + timedelta(seconds=240)
            alarm = _alarm(now=early, triggered_at=triggered_at, reminder={"delay_seconds": 300})
            early_sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": early,
            }))
            late = entry_started + timedelta(seconds=370)
            alarm_module.utcnow = lambda: late
            late_sent = asyncio.run(alarm._maybe_send_reminder({
                **alarm._trigger_initial_sensor_data,
                "event_time": late,
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertFalse(early_sent)
        self.assertTrue(late_sent)
        self.assertEqual(len(calls), 1)

    def test_sensor_stays_active_without_new_event_does_not_send(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            alarm = _alarm(latest_state="open")
            asyncio.run(alarm._trigger_reminder_loop())
        finally:
            alarm_module._async_send_notification = original

        self.assertEqual(calls, [])

    def test_stale_or_resync_activity_without_sensor_id_does_not_send(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"device"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            triggered_at = datetime(2026, 6, 16, 12, 0, tzinfo=timezone.utc)
            now = triggered_at + timedelta(seconds=120)
            alarm = _alarm(now=now, triggered_at=triggered_at)
            sent = asyncio.run(alarm._maybe_send_reminder({
                "sensor_name": "Front Door",
                "event_time": now,
                "event_source": "state_resync",
            }))
        finally:
            alarm_module._async_send_notification = original

        self.assertFalse(sent)
        self.assertEqual(calls, [])


    def test_pending_tick_without_deadline_triggers_instead_of_resetting_delay(self):
        alarm = _pending_alarm()
        alarm._deadline = None
        triggered = []

        async def trigger(events):
            triggered.append(events)
            alarm._state = alarm_module.STATE_TRIGGERED

        async def fail_restart(*args, **kwargs):
            self.fail("a pending state without a deadline must never start a new delay")

        async def no_sos_repeat():
            return None

        alarm._trigger = trigger
        alarm._start_entry_timer = fail_restart
        alarm._maybe_repeat_sos_notification = no_sos_repeat
        with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
            asyncio.run(alarm._tick())
        self.assertEqual(triggered, [[]])

    def test_pending_restart_preserves_absolute_deadline_and_event_context(self):
        async def run():
            original_now = alarm_module.utcnow
            fixed_now = datetime(2026, 7, 30, 14, 0, tzinfo=timezone.utc)
            alarm_module.utcnow = lambda: fixed_now
            try:
                storage = _TransitionStorage(exit_delay=10)
                deadline = fixed_now + timedelta(seconds=45)
                event = {
                    "sensor": "Front Door",
                    "sensor_id": "front_door",
                    "sensor_type": "door",
                    "entry_delay_id": "entry_persisted",
                }
                storage.data.update({
                    "state": alarm_module.STATE_PENDING,
                    "last_armed": alarm_module.STATE_ARMED_HOME,
                    "entry_transition": {
                        "transition_id": "entry_persisted",
                        "kind": "entry_delay",
                        "mode": alarm_module.STATE_ARMED_HOME,
                        "started_at": (fixed_now - timedelta(seconds=15)).isoformat(),
                        "deadline_at": deadline.isoformat(),
                        "events": [event],
                        "status": "active",
                    },
                })
                alarm = _transition_alarm(storage)
                await alarm.async_resume_state()
                self.assertEqual(alarm._deadline, deadline)
                self.assertEqual(alarm._pending_events, [event])
                self.assertEqual(alarm._entry_transition_id, "entry_persisted")
                self.assertIsNotNone(alarm._entry_task)
                await alarm.async_will_remove_from_hass()
            finally:
                alarm_module.utcnow = original_now

        asyncio.run(run())

    def test_entry_delay_state_and_metadata_survive_save_scheduler_failure(self):
        async def run():
            storage = _TransitionStorage(exit_delay=10)
            storage.data["last_armed"] = alarm_module.STATE_ARMED_HOME
            storage.data["modes"][alarm_module.STATE_ARMED_HOME]["entry_delay"] = 30

            def fail_schedule(**kwargs):
                raise RuntimeError("canonical storage unavailable")

            storage.schedule_save = fail_schedule
            alarm = _transition_alarm(storage)
            alarm._state = alarm_module.STATE_ARMED_HOME
            alarm._mode = alarm_module.STATE_ARMED_HOME
            alarm._pending_events = [{
                "sensor": "Front Door",
                "sensor_id": "front_door",
                "entry_delay_id": "entry_runtime",
            }]
            with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
                await alarm._start_entry_timer(delay_override=30)
            self.assertEqual(alarm._state, alarm_module.STATE_PENDING)
            self.assertEqual(storage.data["state"], alarm_module.STATE_PENDING)
            self.assertEqual(
                storage.data["entry_transition"]["transition_id"],
                "entry_runtime",
            )
            self.assertEqual(
                storage.data["entry_transition"]["events"],
                alarm._pending_events,
            )
            await alarm.async_will_remove_from_hass()

        asyncio.run(run())

    def test_trigger_notification_and_event_survive_history_storage_failure(self):
        calls = []

        async def fake_send(hass, storage, event_type, context, **kwargs):
            calls.append((event_type, context))
            targets = {"mobile_app_pixel"}
            reports = kwargs.get("delivery_reports")
            if reports is not None:
                reports.update({target: {"accepted": True} for target in targets})
            return targets

        alarm = _pending_alarm()

        async def fail_history(*args, **kwargs):
            raise RuntimeError("trigger history unavailable")

        alarm._storage.start_trigger = fail_history
        original = alarm_module._async_send_notification
        alarm_module._async_send_notification = fake_send
        try:
            with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
                asyncio.run(_trigger_and_deliver(alarm, [{
                    "sensor": "Front Door",
                    "sensor_id": "front_door",
                    "sensor_type": "door",
                    "entry_delay_id": "entry_test",
                }]))
        finally:
            alarm_module._async_send_notification = original

        self.assertEqual(alarm._state, alarm_module.STATE_TRIGGERED)
        self.assertEqual([item[0] for item in calls], ["alarm_triggered"])
        self.assertTrue(any(name == "home_alarm_triggered" for name, _ in alarm.hass.bus.events))

    def test_sos_runtime_events_survive_storage_and_audit_failure(self):
        class FailingSosStorage(_TransitionStorage):
            def __init__(self):
                super().__init__()
                self.sos = {
                    "enabled": True,
                    "source_behavior": "standalone_sos",
                    "log_to_history": True,
                    "notification_settings": {
                        "repeat_until": "never",
                        "repeat_interval_seconds": 300,
                    },
                }
                self.runtime = {}

            def get_sos_config(self):
                return self.sos

            def get_sos_runtime(self):
                return self.runtime

            async def save(self, **kwargs):
                raise RuntimeError("canonical storage unavailable")

            async def log_sos_audit(self, *args, **kwargs):
                raise RuntimeError("audit unavailable")

        async def run():
            alarm = _transition_alarm(FailingSosStorage())
            with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
                result = await alarm._trigger_sos(
                    "manual",
                    {"label": "Wall button"},
                    "standalone_sos",
                )
            self.assertTrue(result)
            self.assertTrue(alarm._storage.runtime["sos_active"])
            names = [name for name, _ in alarm.hass.bus.events]
            self.assertIn("home_alarm_sos_triggered", names)
            self.assertIn("rubise_home_alarm_sos_incident_created", names)

        asyncio.run(run())

    def test_failed_sos_reminder_advances_deadline_to_avoid_tick_storm(self):
        class SosStorage(_TransitionStorage):
            def __init__(self):
                super().__init__()
                self.sos = {
                    "notification_settings": {
                        "repeat_until": "cleared",
                        "repeat_interval_seconds": 60,
                    }
                }
                self.runtime = {
                    "sos_active": True,
                    "sos_incident_state": "active",
                    "sos_next_notification_at": "2026-07-30T13:59:00+00:00",
                    "sos_trigger_type": "manual",
                    "sos_incident_id": "sos_1",
                }

            def get_sos_config(self):
                return self.sos

            def get_sos_runtime(self):
                return self.runtime

        async def fail_send(*args, **kwargs):
            raise RuntimeError("notification transport unavailable")

        async def run():
            original_now = alarm_module.utcnow
            original_send = alarm_module._async_send_notification
            now = datetime(2026, 7, 30, 14, 0, tzinfo=timezone.utc)
            alarm_module.utcnow = lambda: now
            alarm_module._async_send_notification = fail_send
            try:
                alarm = _transition_alarm(SosStorage())
                with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
                    await alarm._maybe_repeat_sos_notification()
                next_at = datetime.fromisoformat(
                    alarm._storage.runtime["sos_next_notification_at"]
                )
                self.assertEqual(next_at, now + timedelta(seconds=60))
                self.assertIsNone(
                    alarm._storage.runtime.get("sos_last_notification_at")
                )
            finally:
                alarm_module.utcnow = original_now
                alarm_module._async_send_notification = original_send

        asyncio.run(run())

    def test_empty_sos_reminder_result_does_not_stamp_last_sent(self):
        class SosStorage(_TransitionStorage):
            def __init__(self):
                super().__init__()
                self.sos = {
                    "notification_settings": {
                        "repeat_until": "cleared",
                        "repeat_interval_seconds": 60,
                    }
                }
                self.runtime = {
                    "sos_active": True,
                    "sos_incident_state": "active",
                    "sos_next_notification_at": "2026-07-30T13:59:00+00:00",
                    "sos_trigger_type": "manual",
                    "sos_incident_id": "sos_1",
                }

            def get_sos_config(self):
                return self.sos

            def get_sos_runtime(self):
                return self.runtime

        async def empty_send(*_args, **_kwargs):
            return set()

        async def run():
            original_now = alarm_module.utcnow
            original_send = alarm_module._async_send_notification
            now = datetime(2026, 7, 30, 14, 0, tzinfo=timezone.utc)
            alarm_module.utcnow = lambda: now
            alarm_module._async_send_notification = empty_send
            try:
                alarm = _transition_alarm(SosStorage())
                with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
                    await alarm._maybe_repeat_sos_notification()
                next_at = datetime.fromisoformat(
                    alarm._storage.runtime["sos_next_notification_at"]
                )
                self.assertEqual(next_at, now + timedelta(seconds=60))
                self.assertIsNone(
                    alarm._storage.runtime.get("sos_last_notification_at")
                )
            finally:
                alarm_module.utcnow = original_now
                alarm_module._async_send_notification = original_send

        asyncio.run(run())

    def test_observed_task_closes_coroutine_when_task_creation_fails(self):
        alarm = _pending_alarm()

        async def pending_work():
            await asyncio.sleep(0)

        coro = pending_work()

        def fail_create(_coro, *, name):
            raise RuntimeError("task owner unavailable")

        alarm._create_task = fail_create
        with self.assertRaises(RuntimeError):
            alarm._create_observed_task(
                "_entry_task",
                coro,
                name="entry-test",
                failure_context="entry-test",
            )
        self.assertIsNone(coro.cr_frame)

    def test_watchdog_state_recovery_survives_trigger_history_close_failure(self):
        async def run():
            storage = _TransitionStorage(fail_close=True)
            storage.data["last_armed"] = alarm_module.STATE_ARMED_HOME
            storage.data["alarm_triggers"] = [{"closed": False, "events": []}]
            storage.data["modes"][alarm_module.STATE_ARMED_HOME].update({
                "trigger_delay": 0,
                "watchdog_retrigger": True,
            })
            alarm = _transition_alarm(storage)
            alarm._state = alarm_module.STATE_TRIGGERED
            alarm._mode = alarm_module.STATE_ARMED_HOME
            with self.assertLogs(alarm_module._LOGGER, level="ERROR"):
                await alarm._start_trigger_watchdog()
                await asyncio.sleep(0.01)
            self.assertEqual(alarm._state, alarm_module.STATE_ARMED_HOME)
            await alarm.async_will_remove_from_hass()

        asyncio.run(run())
if __name__ == "__main__":
    unittest.main()
