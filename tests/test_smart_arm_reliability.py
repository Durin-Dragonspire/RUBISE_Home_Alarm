"""Smart Arm must arm when it was asked to, and only then."""
from __future__ import annotations

import types
import unittest
from datetime import datetime, timedelta, timezone

from test_smart_arm_triggers import SmartArmTriggerTests, smart_arm

START = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)
BINARY = "binary_sensor.door"


class Clock:
    """Virtual time with the point-in-time timers the manager registers."""

    def __init__(self):
        self.now = START
        self.timers = []

    def track(self, _hass, callback, when):
        timer = [when, callback]
        self.timers.append(timer)
        return lambda: self.timers.remove(timer) if timer in self.timers else None


class SmartArmReliabilityTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.clock = Clock()
        self.listeners = []
        originals = (smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time,
                     smart_arm.async_track_state_change_event, smart_arm._async_send_notification,
                     smart_arm._companion_device_security, smart_arm._user_can)

        def restore():
            (smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time,
             smart_arm.async_track_state_change_event, smart_arm._async_send_notification,
             smart_arm._companion_device_security, smart_arm._user_can) = originals

        self.addCleanup(restore)
        smart_arm.dt_util.utcnow = lambda: self.clock.now
        smart_arm.async_track_point_in_time = self.clock.track
        smart_arm.async_track_state_change_event = lambda _h, _e, cb: self.listeners.append(cb) or (lambda: None)

    def rule(self, trigger, *, kind="sensor", action=None, **extra):
        source = {"kind": kind, "id": "door"} if kind == "sensor" else {"kind": kind, "entity_id": BINARY}
        return {"id": "r", "name": "Rule", "enabled": True, "source": source, "trigger": trigger,
                "action": {"alarm_action": "arm_away", "delay_seconds": 0, **(action or {})}, **extra}

    async def manager(self, rule, *, setup=False):
        manager = SmartArmTriggerTests()._manager()
        manager._active = True
        self.armed, self.history, self.saves, self.jobs = [], [], [], []

        async def command(action, **_kwargs):
            self.armed.append(action)
            return {"accepted": True}

        async def log(_user, action, result, details=None, **_kwargs):
            self.history.append((action, details))

        async def save(**_kwargs):
            self.saves.append(1)

        manager._alarm_entity.async_execute_card_command = command
        manager._storage.log_user_activity = log
        manager._storage.save = save
        manager._schedule_callback_result = self.jobs.append
        manager._config()["rules"] = [rule]
        if setup:
            manager._setup_source_state_listener()
        return manager

    async def run_jobs(self):
        while self.jobs:
            await self.jobs.pop(0)

    async def advance(self, seconds):
        self.clock.now += timedelta(seconds=seconds)
        for timer in sorted(self.clock.timers, key=lambda item: item[0]):
            if timer[0] <= self.clock.now and timer in self.clock.timers:
                self.clock.timers.remove(timer)
                timer[1](self.clock.now)
        await self.run_jobs()

    async def report(self, manager, state, **extra):
        await manager.async_handle_sensor_event(
            {"source_kind": "sensor", "sensor_id": "door", "state": state, "event": "x", **extra})

    async def change(self, old, new):
        def state(value):
            return None if value is None else types.SimpleNamespace(entity_id=BINARY, state=value, attributes={})

        self.listeners[-1](types.SimpleNamespace(data={
            "entity_id": BINARY, "old_state": state(old), "new_state": state(new)}))
        await self.run_jobs()

    # --- outages ------------------------------------------------------------

    async def test_an_entity_coming_back_is_not_a_change(self):
        for trigger, state in (("closes", "off"), ("becomes_active", "on")):
            for old in ("unavailable", "unknown", None):
                with self.subTest(trigger=trigger, old=old):
                    manager = await self.manager(self.rule({"type": trigger}, kind="ha_binary_sensor"), setup=True)
                    await self.change(old, state)
                    self.assertEqual([], self.armed)
                    self.assertTrue(manager._active)

    async def test_a_real_change_still_arms_also_across_an_outage(self):
        await self.manager(self.rule({"type": "closes"}, kind="ha_binary_sensor"), setup=True)
        await self.change("on", "off")
        self.assertEqual(["arm_away"], self.armed)
        await self.manager(self.rule({"type": "closes"}, kind="ha_binary_sensor"), setup=True)
        await self.change("off", "on")
        await self.change("on", "unavailable")
        await self.change("unavailable", "on")
        self.assertEqual([], self.armed)
        await self.change("on", "unavailable")
        await self.change("unavailable", "off")
        self.assertEqual(["arm_away"], self.armed)

    async def test_a_managed_sensor_without_a_known_earlier_state_does_not_arm(self):
        manager = await self.manager(self.rule({"type": "closes"}))
        await self.report(manager, "closed", previous_state_known=False)
        self.assertEqual([], self.armed)
        await self.report(manager, "open")
        await self.report(manager, "closed")
        self.assertEqual(["arm_away"], self.armed)

    async def test_a_routine_closed_report_after_a_restart_does_not_arm(self):
        manager = await self.manager(self.rule({"type": "closes"}))
        manager._storage.data["sensor_manager"]["sensors"] = {"door": {}}
        manager._storage.data["activity_log"] = {"2026-06-01": [{"sensor_id": "door", "state": "closed"}]}
        manager._seed_source_states()
        await self.report(manager, "closed")
        self.assertEqual([], self.armed)

    async def test_an_arm_that_is_hours_late_is_dropped(self):
        for late, armed in ((9 * 3600, []), (60, ["arm_away"])):
            manager = await self.manager(self.rule({"type": "closes"}))
            manager._config()["runtime"]["pending"] = {
                "id": "p", "rule_id": "r", "execute_at": (START - timedelta(seconds=late)).isoformat(), "payload": {}}
            await manager._restore_pending()
            self.assertEqual(armed, self.armed)
            self.assertIsNone(manager._config()["runtime"]["pending"])
        self.assertNotIn(("smart_arm_blocked", "pending_expired"), self.history)

    # --- countdowns ---------------------------------------------------------

    async def test_active_for_needs_the_state_to_last(self):
        manager = await self.manager(self.rule({"type": "active_for", "duration_seconds": 60}))
        await self.report(manager, "motion")
        await self.advance(2)
        await self.report(manager, "off")
        await self.advance(120)
        self.assertEqual([], self.armed)
        await self.report(manager, "motion")
        await self.advance(61)
        self.assertEqual(["arm_away"], self.armed)

    async def test_repeated_reports_do_not_restart_or_repeat_a_countdown(self):
        manager = await self.manager(self.rule(
            {"type": "inactive_for", "duration_seconds": 3600}, conditions={"cooldown_seconds": 0}))
        for _ in range(30):
            await self.report(manager, "closed")
            await self.advance(600)
        self.assertEqual(["arm_away"], self.armed)

    async def test_a_sensor_that_never_clears_can_start_again(self):
        manager = await self.manager(self.rule(
            {"type": "active_for", "duration_seconds": 60}, conditions={"cooldown_seconds": 0}))
        for _ in range(2):
            await self.report(manager, "motion")
            await self.advance(61)
        self.assertEqual(["arm_away"] * 2, self.armed)

    async def test_saving_another_rule_keeps_a_countdown_but_editing_this_one_drops_it(self):
        manager = await self.manager(self.rule({"type": "inactive_for", "duration_seconds": 3600}))
        await self.report(manager, "closed")
        await self.advance(1800)
        await manager.async_reload()
        await self.advance(1801)
        self.assertEqual(["arm_away"], self.armed)

        manager = await self.manager(self.rule({"type": "inactive_for", "duration_seconds": 3600}))
        await self.report(manager, "closed")
        manager._config()["rules"][0]["trigger"]["duration_seconds"] = 7200
        await manager.async_reload()
        await self.advance(9000)
        self.assertEqual([], self.armed)

    async def test_a_countdown_does_not_arm_on_an_unavailable_sensor(self):
        manager = await self.manager(self.rule({"type": "inactive_for", "duration_seconds": 60}, kind="ha_binary_sensor"), setup=True)
        await self.change("on", "off")
        manager._hass.states = types.SimpleNamespace(get=lambda _id: types.SimpleNamespace(state="unavailable"))
        await self.advance(61)
        self.assertEqual([], self.armed)

    # --- the delay ----------------------------------------------------------

    async def test_the_sensor_turning_back_cancels_a_delayed_arm(self):
        for allow, expected in ((True, []), (False, ["arm_away"])):
            manager = await self.manager(self.rule(
                {"type": "active_for", "duration_seconds": 60},
                action={"delay_seconds": 30, "allow_cancel": allow}))
            await self.report(manager, "on")
            await self.advance(61)
            self.assertIsNotNone(manager._config()["runtime"]["pending"])
            await self.report(manager, "off")
            await self.advance(31)
            self.assertEqual(expected, self.armed)

    async def test_releasing_a_button_does_not_cancel(self):
        manager = await self.manager(self.rule({"type": "becomes_active"}, action={"delay_seconds": 30}))
        await self.report(manager, "on")
        await self.report(manager, "off")
        await self.advance(31)
        self.assertEqual(["arm_away"], self.armed)

    # --- coming home --------------------------------------------------------

    async def test_closing_the_door_after_coming_home_does_not_arm(self):
        manager = await self.manager(self.rule({"type": "opens_then_closes"}))
        await self.report(manager, "open")
        manager._alarm_entity.last_person_disarm_at = self.clock.now
        await self.advance(30)
        await self.report(manager, "closed")
        self.assertEqual([], self.armed)
        self.assertIn(("smart_arm_blocked", "manual_disarm_block"), self.history)
        await self.advance(600)
        await self.report(manager, "open")
        await self.report(manager, "closed")
        self.assertEqual(["arm_away"], self.armed)

    def test_the_wait_is_ten_minutes_unless_chosen_or_an_arm_button(self):
        def wait(**raw):
            return smart_arm.normalize_smart_arm_rule(raw)["conditions"]["manual_disarm_block_seconds"]

        self.assertEqual(600, wait())
        self.assertEqual(600, wait(conditions={"block_after_manual_disarm_seconds": 0}))
        self.assertEqual(0, wait(conditions={"manual_disarm_block_seconds": 0}))
        self.assertEqual(0, wait(template="manual_sensor"))
        self.assertEqual(90, wait(template="manual_sensor", conditions={"manual_disarm_block_seconds": 90}))

    # --- paused rules -------------------------------------------------------

    async def test_a_paused_rule_stays_paused_until_its_sensor_is_replaced_or_it_is_turned_on(self):
        paused = {**self.rule({"type": "closes"}),
                  "dependency_suspension": {"missing_sensor_ids": ["door"], "expected_sensor_fingerprint": "x"}}
        manager = await self.manager(paused)
        self.assertEqual("suspended", manager._rules()[0]["scheduler_status"])
        await self.report(manager, "closed")
        self.assertEqual([], self.armed)

        def save(existing, **changes):
            record = {key: value for key, value in existing["rules"][0].items() if key != "dependency_suspension"}
            updated, _result = smart_arm.apply_smart_arm_rule_mutation(
                existing, {"action": "upsert", "id": "r", "record": {**record, **changes}})
            return updated

        config = manager._config()
        self.assertIn("dependency_suspension", save(config, name="Renamed")["rules"][0])
        self.assertNotIn("dependency_suspension", save(
            config, source={"kind": "sensor", "id": "window"})["rules"][0])
        off = save(config, enabled=False)
        self.assertIn("dependency_suspension", off["rules"][0])
        self.assertNotIn("dependency_suspension", save(off, enabled=True)["rules"][0])

    # --- history and windows ------------------------------------------------

    async def test_a_blocked_rule_is_recorded_once_an_hour(self):
        manager = await self.manager(self.rule({"type": "becomes_active"}))
        manager._alarm_entity._state = "armed_home"
        for _ in range(100):
            await self.report(manager, "motion")
        self.assertEqual((1, 1), (len(self.saves), len(self.history)))
        await self.advance(3601)
        await self.report(manager, "motion")
        self.assertEqual(2, len(self.history))

    async def test_equal_window_times_mean_all_day(self):
        manager = await self.manager(self.rule({"type": "closes"}))
        window = {"mode": "scheduled", "start": "08:00", "end": "08:00"}
        self.assertTrue(manager.schedule_status({**window, "days": ["mon"]})["active"])  # START is a Monday
        self.assertFalse(manager.schedule_status({**window, "days": ["wed"]})["active"])

    # --- confirmation -------------------------------------------------------

    async def _asking(self, sent=True):
        self.sent = []

        async def send(_hass, _storage, event, context, *, target_device_id, **_kwargs):
            self.sent.append((event, target_device_id, context))
            return {target_device_id} if sent else set()

        smart_arm._async_send_notification = send
        smart_arm._companion_device_security = lambda _id, device: device.get("companion_security", {})
        smart_arm._user_can = lambda user, _permission: bool(user) and user["role"] != "guest"
        manager = await self.manager(self.rule(
            {"type": "closes"}, action={"pin_policy": "require_confirmation"}))
        manager._storage.data["notifications"]["devices"] = {
            "owner": {"enabled": True, "companion_security": {"assigned_user_id": "maria"}},
            "visitor": {"enabled": True, "companion_security": {"assigned_user_id": "guest"}},
            "off": {"enabled": False},
        }
        manager._storage.find_user_by_id = lambda user_id: {"role": "admin" if user_id == "maria" else "guest"}
        await self.report(manager, "closed")
        return manager

    async def test_require_confirmation_asks_phones_that_can_arm(self):
        manager = await self._asking()
        self.assertEqual([("smart_arm_confirmation", "owner")], [row[:2] for row in self.sent])
        self.assertEqual([], self.armed)
        question = self.sent[0][2]["smart_arm_confirmation_id"]

        def status(action="arm_away", question=question):
            return manager.confirmation_status("r", question, target_action=action)["ok"]

        self.assertTrue(status())
        self.assertFalse(status(action="arm_home"))
        self.assertFalse(status(question="other"))
        manager._alarm_entity._state = "armed_home"
        self.assertFalse(status())
        manager._alarm_entity._state = "disarmed"
        await self.report(manager, "open")
        await self.report(manager, "closed")
        self.assertEqual(1, len(self.sent), "an open question is not asked twice")
        await manager.async_confirmation_armed("r", question)
        self.assertFalse(status())
        self.assertIn(("smart_arm_completed", None), self.history)

    async def test_a_question_expires(self):
        manager = await self._asking()
        await self.advance(601)
        self.assertFalse(manager.confirmation_status(
            "r", self.sent[0][2]["smart_arm_confirmation_id"], target_action="arm_away")["ok"])

    async def test_a_question_nobody_received_says_so(self):
        manager = await self._asking(sent=False)
        self.assertIn(("smart_arm_blocked", "confirmation_not_sent"), self.history)
        self.assertEqual({}, manager._confirmations)

    async def test_the_dry_run_mentions_the_confirmation(self):
        manager = await self.manager(self.rule({"type": "closes"}, action={"pin_policy": "require_confirmation"}))
        self.assertTrue((await manager.async_test_rule("r"))["requires_confirmation"])


if __name__ == "__main__":
    unittest.main()
