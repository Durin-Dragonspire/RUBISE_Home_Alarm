"""Run once, skip next run, date ranges, random offsets, nobody home and
alarm reaction limits, shared by the config panel and the RUBISE app."""

from __future__ import annotations

import asyncio
import copy
import importlib.util
import sys
import types
import unittest
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import AsyncMock

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
_SPEC = importlib.util.spec_from_file_location(
    "_recipe_schedule_tests_for_features", Path(__file__).with_name("test_recipe_engine_schedules.py")
)
_SCHEDULE_TESTS = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_SCHEDULE_TESTS)
recipe_engine = _SCHEDULE_TESTS.recipe_engine
PACKAGE = recipe_engine.__name__.rsplit(".", 1)[0]

smart_arm_stub = types.ModuleType(f"{PACKAGE}.smart_arm_triggers")
smart_arm_stub.validate_smart_arm_config_update = lambda value, existing=None: value
sys.modules[smart_arm_stub.__name__] = smart_arm_stub
_mut_spec = importlib.util.spec_from_file_location(f"{PACKAGE}.recipe_mutations", ROOT / "recipe_mutations.py")
mutations = importlib.util.module_from_spec(_mut_spec)
sys.modules[_mut_spec.name] = mutations
_mut_spec.loader.exec_module(mutations)

LIGHT = {"type": "service", "entity_id": "light.hall", "domain": "light", "service": "turn_on", "params": {}}
TODAY = datetime.now(timezone.utc).date()


class Storage:
    def __init__(self, recipes=None):
        self.data = {"sensor_manager": {"recipes": recipes or {}}}
        self.saves = []

    def schedule_save(self, **kwargs):
        self.saves.append(kwargs)

    async def save(self, **kwargs):
        self.saves.append(kwargs)


class Alarm:
    def __init__(self, state="disarmed", mode=None):
        self._state = state
        self._mode = mode


def engine_for(recipes=None, *, alarm=None, household=None):
    data = {}
    if household is not None:
        data = {"home_alarm": {"smart_arm_triggers": types.SimpleNamespace(nobody_home_check=lambda: household)}}
    hass = types.SimpleNamespace(config=types.SimpleNamespace(time_zone="UTC"), data=data)
    engine = recipe_engine.RecipeEngine(hass, Storage(recipes), alarm or Alarm())
    engine._active = True
    return engine


def action_schedule(**extra):
    return {"id": "lights", "name": "Lights", "enabled": True, "days": ["mon"], "start_time": "20:00",
            "start_actions": [LIGHT], "end_actions": [], **extra}


class RecurrenceTests(unittest.TestCase):
    def test_once_runs_only_on_its_date_whatever_the_weekdays(self):
        target = TODAY + timedelta(days=3)
        engine = engine_for()
        schedule = recipe_engine.inspect_action_schedule(action_schedule(
            days=[], recurrence={"type": "once", "date": target.isoformat()}))
        self.assertEqual(schedule["validation_errors"], [])
        when, start_date = engine.next_occurrence(schedule, phase="start")
        self.assertEqual(start_date, target)
        self.assertEqual(when.date(), target)
        after = datetime.combine(target, datetime.min.time(), timezone.utc) + timedelta(hours=21)
        self.assertIsNone(engine.next_occurrence(schedule, phase="start", now=after))

    def test_weekly_still_needs_days_and_bad_recurrence_fails_closed(self):
        self.assertIn("days_required", recipe_engine.inspect_action_schedule(action_schedule(days=[]))["validation_errors"])
        bad = recipe_engine.inspect_action_schedule(action_schedule(recurrence={"type": "once", "date": "soon"}))
        self.assertIn("invalid_recurrence", bad["validation_errors"])

    def test_a_once_schedule_completes_after_its_run(self):
        target = TODAY + timedelta(days=1)
        raw = action_schedule(recurrence={"type": "once", "date": target.isoformat()})
        engine = engine_for({"action_schedules": [raw]})
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        engine._action_schedule_runtime["lights"] = {"next_start_at": "x", "next_end_at": None}
        engine.next_occurrence = lambda schedule, phase, now=None: None  # its only run has passed
        result = asyncio.run(engine.async_run_action_schedule("lights", reason="scheduled_start", occurrence_date=target))
        self.assertTrue(result["ok"])
        stored = engine._storage.data["sensor_manager"]["recipes"]["action_schedules"][0]
        self.assertFalse(stored["enabled"])
        self.assertTrue(stored["completed_at"])
        self.assertEqual(recipe_engine.inspect_action_schedule(stored)["scheduler_status"], "completed")

    def test_unused_options_are_not_written_so_existing_recipes_are_unchanged(self):
        raw = action_schedule()
        stored = mutations._storage_action_schedule_payload(recipe_engine.validate_action_schedule(raw))
        for key in ("recurrence", "skip_next", "completed_at"):
            self.assertNotIn(key, stored)
        reaction = {"id": "r", "label": "R", "enabled": True, "trigger_states": ["triggered"], "actions": [LIGHT]}
        self.assertEqual(
            set(recipe_engine.alarm_reaction_storage_payload(recipe_engine.project_alarm_reaction(reaction))),
            {"id", "label", "enabled", "trigger_states", "actions", "revision"},
        )


class FarFutureTests(unittest.TestCase):
    """Dates weeks ahead must be found, not treated as passed."""

    def test_a_once_date_months_ahead_is_scheduled(self):
        target = TODAY + timedelta(days=90)
        engine = engine_for()
        schedule = recipe_engine.inspect_action_schedule(action_schedule(
            recurrence={"type": "once", "date": target.isoformat()}))
        self.assertEqual(engine.next_occurrence(schedule, phase="start")[1], target)
        self.assertFalse(engine._finished(schedule, kind="action"))
        alarm = recipe_engine.inspect_alarm_schedule({
            "id": "a", "name": "A", "action": "arm_away", "time": "08:00", "days": [],
            "recurrence": {"type": "once", "date": target.isoformat()}})
        self.assertEqual(engine.next_alarm_occurrence(alarm)[1], target)
        self.assertFalse(engine._finished(alarm, kind="alarm"))

    def test_a_vacation_starting_weeks_ahead_is_not_completed(self):
        start, end = TODAY + timedelta(days=40), TODAY + timedelta(days=50)
        engine = engine_for()
        schedule = recipe_engine.inspect_vacation_schedule({
            "id": "trip", "name": "Trip", "enabled": True, "days": list(recipe_engine.DAY_IDS),
            "start_time": "19:00", "end_time": "23:00", "start_actions": [LIGHT],
            "end_actions": [{**LIGHT, "service": "turn_off"}],
            "date_range": {"start_date": start.isoformat(), "end_date": end.isoformat()}})
        self.assertEqual(engine.next_occurrence(schedule, phase="start")[1], start)
        self.assertFalse(engine._finished(schedule, kind="vacation"))

    def test_reload_does_not_complete_far_future_recipes(self):
        start = TODAY + timedelta(days=40)
        vacation = {"id": "trip", "name": "Trip", "enabled": True, "days": list(recipe_engine.DAY_IDS),
                    "start_time": "19:00", "start_actions": [LIGHT],
                    "date_range": {"start_date": start.isoformat(), "end_date": start.isoformat()}}
        once = action_schedule(recurrence={"type": "once", "date": (TODAY + timedelta(days=60)).isoformat()})
        engine = engine_for({"vacation_schedules": [vacation], "action_schedules": [once]})
        asyncio.run(engine.async_schedule_all(initial=True))
        recipes = engine._storage.data["sensor_manager"]["recipes"]
        self.assertTrue(recipes["vacation_schedules"][0]["enabled"])
        self.assertTrue(recipes["action_schedules"][0]["enabled"])

    def test_a_far_once_date_is_accepted_when_saving(self):
        storage = Storage({"action_schedules": []})
        record = action_schedule(recurrence={"type": "once", "date": (TODAY + timedelta(days=45)).isoformat()})
        engine = engine_for()
        result = mutations.apply_recipe_mutation(
            storage, {"collection": "action_schedules", "action": "upsert", "id": "lights", "record": record},
            engine=engine)
        self.assertEqual(result["record"]["recurrence"]["type"], "once")


class ServerOwnedFieldTests(unittest.TestCase):
    def _alarm(self, **extra):
        return {"id": "night", "name": "Night", "enabled": True, "action": "disarm",
                "allow_scheduled_disarm": True, "days": ["mon"], "time": "07:00",
                "cooldown_seconds": 60, "success_actions": [], **extra}

    def test_a_client_cannot_supply_its_own_approval(self):
        forged = self._alarm()
        forged["authorization"] = recipe_engine.build_alarm_schedule_approval(
            forged, approved_by="nobody", approved_at="now")
        storage = Storage({"alarm_schedules": []})
        result = mutations.apply_recipe_mutation(
            storage, {"collection": "alarm_schedules", "action": "upsert", "id": "night", "record": forged},
            today=TODAY)
        self.assertIsNone(result["record"]["authorization"])
        self.assertNotEqual(recipe_engine.inspect_alarm_schedule(result["record"])["authorization_status"], "approved")
        legacy = mutations._normalize_alarm_schedule_update([forged], [])
        self.assertIsNone(legacy[0]["authorization"])

    def test_an_existing_approval_is_kept_and_revoked_by_changes(self):
        stored = self._alarm()
        stored["authorization"] = recipe_engine.build_alarm_schedule_approval(
            stored, approved_by="admin", approved_at="now")
        storage = Storage({"alarm_schedules": [copy.deepcopy(stored)]})
        renamed = mutations.apply_recipe_mutation(storage, {
            "collection": "alarm_schedules", "action": "upsert", "id": "night", "expected_revision": 1,
            "record": {**self._alarm(name="Renamed"), "authorization": None}}, today=TODAY)
        self.assertEqual(renamed["record"]["authorization"]["status"], "approved")
        moved = mutations.apply_recipe_mutation(storage, {
            "collection": "alarm_schedules", "action": "upsert", "id": "night", "expected_revision": 2,
            "record": self._alarm(time="03:00")}, today=TODAY)
        self.assertEqual(moved["record"]["authorization"]["status"], "revoked")

    def test_echoed_run_results_do_not_overwrite_newer_ones(self):
        stored = action_schedule(last_run_at="2026-10-01T20:00:00+00:00", last_result={"ok": True})
        storage = Storage({"action_schedules": [stored]})
        result = mutations.apply_recipe_mutation(storage, {
            "collection": "action_schedules", "action": "upsert", "id": "lights", "expected_revision": 1,
            "record": action_schedule(last_run_at="2020-01-01T00:00:00+00:00", last_result={"ok": False},
                                      skip_next={"date": "2030-01-01"})}, today=TODAY)
        self.assertEqual(result["record"]["last_run_at"], "2026-10-01T20:00:00+00:00")
        self.assertTrue(result["record"]["last_result"]["ok"])
        self.assertNotIn("skip_next", result["record"])


class SkipNextTests(unittest.TestCase):
    def test_skip_affects_exactly_one_occurrence_and_then_clears(self):
        target = TODAY + timedelta(days=2)
        raw = {"id": "night", "name": "Night", "enabled": True, "action": "arm_night", "days": list(recipe_engine.DAY_IDS),
               "time": "22:00", "cooldown_seconds": 0, "success_actions": [], "skip_next": {"date": target.isoformat()}}
        raw["authorization"] = recipe_engine.build_alarm_schedule_approval(raw, approved_by="admin", approved_at="now")
        engine = engine_for({"alarm_schedules": [raw]})
        engine.execute_alarm_schedule = AsyncMock(return_value={"ok": True})
        engine._alarm_schedule_runtime["night"] = {"next_run_at": "x"}
        skipped = asyncio.run(engine.async_run_alarm_schedule("night", occurrence_date=target))
        self.assertEqual(skipped["error"], "skipped_by_user")
        engine.execute_alarm_schedule.assert_not_awaited()
        stored = engine._storage.data["sensor_manager"]["recipes"]["alarm_schedules"][0]
        self.assertNotIn("skip_next", stored)
        engine._alarm_schedule_runtime["night"] = {"next_run_at": "x"}
        ran = asyncio.run(engine.async_run_alarm_schedule("night", occurrence_date=target + timedelta(days=1)))
        self.assertTrue(ran["ok"])

    def test_skip_does_not_change_the_approval_scope(self):
        raw = {"id": "a", "action": "arm_away", "days": ["mon"], "time": "08:00", "cooldown_seconds": 60, "success_actions": []}
        self.assertEqual(
            recipe_engine.alarm_schedule_approval_fingerprint(raw),
            recipe_engine.alarm_schedule_approval_fingerprint({**raw, "skip_next": {"date": "2026-10-05"}}),
        )


class ApprovalScopeTests(unittest.TestCase):
    def test_existing_approvals_keep_their_fingerprint(self):
        raw = {"id": "a", "action": "arm_away", "days": ["mon"], "time": "08:00", "cooldown_seconds": 60, "success_actions": []}
        explicit_defaults = {**raw, "recurrence": {"type": "weekly"}, "require_nobody_home": False}
        self.assertEqual(
            recipe_engine.alarm_schedule_approval_fingerprint(raw),
            recipe_engine.alarm_schedule_approval_fingerprint(explicit_defaults),
        )

    def test_recurrence_and_nobody_home_are_part_of_the_approval(self):
        raw = {"id": "a", "action": "arm_away", "days": ["mon"], "time": "08:00", "cooldown_seconds": 60, "success_actions": []}
        base = recipe_engine.alarm_schedule_approval_fingerprint(raw)
        self.assertNotEqual(base, recipe_engine.alarm_schedule_approval_fingerprint(
            {**raw, "recurrence": {"type": "once", "date": "2026-10-05"}}))
        self.assertNotEqual(base, recipe_engine.alarm_schedule_approval_fingerprint({**raw, "require_nobody_home": True}))


class NobodyHomeTests(unittest.TestCase):
    def _schedule(self, **extra):
        raw = {"id": "away", "name": "Away", "enabled": True, "action": "arm_away", "days": list(recipe_engine.DAY_IDS),
               "time": "09:00", "cooldown_seconds": 0, "success_actions": [], "require_nobody_home": True, **extra}
        raw["authorization"] = recipe_engine.build_alarm_schedule_approval(raw, approved_by="admin", approved_at="now")
        return raw

    def test_someone_home_blocks_the_scheduled_arm(self):
        engine = engine_for({"alarm_schedules": [self._schedule()]},
                            household={"ok": False, "reason": "household_home", "household_name": "Ana"})
        engine.execute_alarm_schedule = AsyncMock(return_value={"ok": True})
        engine._alarm_schedule_runtime["away"] = {"next_run_at": "x"}
        result = asyncio.run(engine.async_run_alarm_schedule("away"))
        self.assertEqual(result["error"], "household_home")
        self.assertEqual(result["household_name"], "Ana")
        engine.execute_alarm_schedule.assert_not_awaited()

    def test_nobody_home_lets_it_run(self):
        engine = engine_for({"alarm_schedules": [self._schedule()]}, household={"ok": True})
        engine.execute_alarm_schedule = AsyncMock(return_value={"ok": True})
        engine._alarm_schedule_runtime["away"] = {"next_run_at": "x"}
        self.assertTrue(asyncio.run(engine.async_run_alarm_schedule("away"))["ok"])

    def test_without_the_household_view_it_fails_safe(self):
        engine = engine_for({"alarm_schedules": [self._schedule()]})
        engine.execute_alarm_schedule = AsyncMock(return_value={"ok": True})
        engine._alarm_schedule_runtime["away"] = {"next_run_at": "x"}
        self.assertEqual(asyncio.run(engine.async_run_alarm_schedule("away"))["error"], "household_unavailable")

    def test_nobody_home_is_for_arming_only(self):
        disarm = recipe_engine.inspect_alarm_schedule(self._schedule(action="disarm", allow_scheduled_disarm=True))
        self.assertIn("nobody_home_requires_arm", disarm["validation_errors"])


class VacationTests(unittest.TestCase):
    def _vacation(self, **extra):
        return {"id": "trip", "name": "Trip", "enabled": True, "days": list(recipe_engine.DAY_IDS),
                "start_time": "19:00", "end_time": "23:00", "start_actions": [LIGHT],
                "end_actions": [{**LIGHT, "service": "turn_off"}], **extra}

    def test_date_range_limits_runs(self):
        start, end = TODAY + timedelta(days=2), TODAY + timedelta(days=4)
        engine = engine_for()
        schedule = recipe_engine.inspect_vacation_schedule(self._vacation(
            date_range={"start_date": start.isoformat(), "end_date": end.isoformat()}))
        self.assertEqual(schedule["validation_errors"], [])
        self.assertEqual(engine.next_occurrence(schedule, phase="start")[1], start)
        after_end = datetime.combine(end, datetime.min.time(), timezone.utc) + timedelta(hours=23, minutes=30)
        self.assertIsNone(engine.next_occurrence(schedule, phase="start", now=after_end))
        self.assertTrue(engine._finished({**schedule}, kind="vacation") is False)

    def test_bad_range_and_offset_fail_closed(self):
        bad = recipe_engine.inspect_vacation_schedule(self._vacation(
            date_range={"start_date": "2026-10-09", "end_date": "2026-10-01"}, random_offset_minutes=90))
        self.assertIn("invalid_date_range", bad["validation_errors"])
        self.assertIn("invalid_random_offset", bad["validation_errors"])

    def test_random_offset_is_bounded_stable_and_keeps_end_after_start(self):
        engine = engine_for()
        schedule = recipe_engine.inspect_vacation_schedule(self._vacation(
            start_time="19:00", end_time="19:20", random_offset_minutes=30))
        offsets = set()
        for day in range(30):
            when = TODAY + timedelta(days=day)
            start = engine._offset_minutes(schedule, when, "start")
            end = engine._offset_minutes(schedule, when, "end")
            self.assertLessEqual(abs(start), 9)  # limited by the 20-minute window
            self.assertLess(19 * 60 + start, 19 * 60 + 20 + end)
            self.assertEqual(start, engine._offset_minutes(schedule, when, "start"))
            offsets.add(start)
        self.assertGreater(len(offsets), 3)
        wide = recipe_engine.inspect_vacation_schedule(self._vacation(random_offset_minutes=30))
        self.assertTrue(any(abs(engine._offset_minutes(wide, TODAY + timedelta(days=d), "start")) > 9 for d in range(30)))


class ReactionTests(unittest.TestCase):
    def _reaction(self, **extra):
        return {"id": "lights_on", "label": "Lights on", "enabled": True, "trigger_states": ["triggered"],
                "actions": [LIGHT], **extra}

    def _engine(self, reaction, **kwargs):
        engine = engine_for({"alarm_reactions": [reaction]}, **kwargs)
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        return engine

    def _stored(self, engine):
        return engine._storage.data["sensor_manager"]["recipes"]["alarm_reactions"][0]

    def test_reaction_runtime_is_recorded(self):
        engine = self._engine(self._reaction())
        asyncio.run(engine.async_on_named_trigger("triggered", {"old_state": "pending"}))
        stored = self._stored(engine)
        self.assertTrue(stored["last_run_at"])
        self.assertTrue(stored["last_result"]["ok"])

    def test_cooldown_stops_a_flapping_alarm_repeating_actions(self):
        engine = self._engine(self._reaction(cooldown_seconds=300))
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        self.assertEqual(engine.execute_actions.await_count, 1)
        self.assertEqual(self._stored(engine)["last_result"]["error"], "cooldown_active")

    def test_outside_its_days_or_window_it_is_skipped(self):
        now = datetime.now(timezone.utc)
        start = (now + timedelta(hours=2)).strftime("%H:%M")
        end = (now + timedelta(hours=3)).strftime("%H:%M")
        engine = self._engine(self._reaction(time_window={"start": start, "end": end}))
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        engine.execute_actions.assert_not_awaited()
        self.assertEqual(self._stored(engine)["last_result"]["error"], "outside_schedule")
        other_days = [day for day in recipe_engine.DAY_IDS if day != recipe_engine.DAY_IDS[now.weekday()]]
        engine = self._engine(self._reaction(days=other_days))
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        engine.execute_actions.assert_not_awaited()

    def test_mode_limit_uses_the_mode_the_alarm_was_armed_in(self):
        reaction = self._reaction(mode_filter={"mode": "selected", "modes": ["armed_away"]})
        engine = self._engine(reaction, alarm=Alarm("triggered", "armed_home"))
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        engine.execute_actions.assert_not_awaited()
        engine = self._engine(reaction, alarm=Alarm("triggered", "armed_away"))
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        engine.execute_actions.assert_awaited_once()

    def test_run_once_turns_off_only_after_a_successful_run(self):
        engine = self._engine(self._reaction(run_once=True))
        engine.execute_actions = AsyncMock(return_value={"ok": False})
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        self.assertTrue(self._stored(engine)["enabled"])
        engine._reaction_claims.clear()
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        stored = self._stored(engine)
        self.assertFalse(stored["enabled"])
        self.assertEqual(recipe_engine.project_alarm_reaction(stored)["status"], "completed")

    def test_delay_is_cancelled_when_the_alarm_leaves_the_state(self):
        alarm = Alarm("triggered", "armed_away")
        engine = self._engine(self._reaction(delay_seconds=1), alarm=alarm)

        async def scenario():
            original_sleep = asyncio.sleep

            async def fast_sleep(seconds):
                alarm._state = "disarmed"
                await original_sleep(0)

            recipe_engine.asyncio.sleep = fast_sleep
            try:
                await engine._run_reaction_after_delay(
                    recipe_engine.project_alarm_reaction(self._reaction(delay_seconds=1)), "triggered")
            finally:
                recipe_engine.asyncio.sleep = original_sleep

        asyncio.run(scenario())
        engine.execute_actions.assert_not_awaited()
        self.assertEqual(self._stored(engine)["last_result"]["error"], "state_changed_during_delay")

    def test_bad_limits_fail_closed(self):
        projected = recipe_engine.project_alarm_reaction(self._reaction(
            cooldown_seconds=-1, delay_seconds=99999, days=["someday"], time_window={"start": "10:00"}))
        for code in ("invalid_cooldown_seconds", "invalid_delay_seconds", "invalid_days", "invalid_time_window"):
            self.assertIn(code, projected["validation_errors"])



class SensorAlertReactionTests(unittest.TestCase):
    CONTEXT = {"rule_id": "door", "rule_name": "Front door", "sensor_id": "s1"}

    def _reaction(self, **extra):
        return {"id": "porch", "label": "Porch light", "enabled": True, "trigger_states": [],
                "sensor_alert_rule_ids": ["door"], "actions": [LIGHT], **extra}

    def _engine(self, reaction, **kwargs):
        engine = engine_for({"alarm_reactions": [reaction]}, **kwargs)
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        return engine

    def _stored(self, engine):
        return engine._storage.data["sensor_manager"]["recipes"]["alarm_reactions"][0]

    def test_a_linked_rule_runs_the_reaction_and_records_it(self):
        engine = self._engine(self._reaction())
        asyncio.run(engine.async_on_sensor_alert("door", dict(self.CONTEXT)))
        engine.execute_actions.assert_awaited_once()
        context = engine.execute_actions.await_args.kwargs["context"]
        self.assertEqual(context["trigger"], "sensor_alert:Front door")
        stored = self._stored(engine)
        self.assertTrue(stored["last_run_at"])
        self.assertEqual(stored["last_result"]["trigger"], "sensor_alert:Front door")

    def test_other_rules_and_alarm_states_do_not_run_it(self):
        engine = self._engine(self._reaction())
        asyncio.run(engine.async_on_sensor_alert("window", {"rule_id": "window"}))
        asyncio.run(engine.async_on_named_trigger("triggered", {}))
        engine.execute_actions.assert_not_awaited()

    def test_the_rule_id_is_the_label_when_the_rule_has_no_name(self):
        engine = self._engine(self._reaction())
        asyncio.run(engine.async_on_sensor_alert("door", {}))
        self.assertEqual(engine.execute_actions.await_args.kwargs["context"]["trigger"], "sensor_alert:door")

    def test_cooldown_runs_a_burst_of_alerts_once(self):
        engine = self._engine(self._reaction(cooldown_seconds=300))

        async def burst():
            await asyncio.gather(*(engine.async_on_sensor_alert("door", dict(self.CONTEXT)) for _ in range(3)))

        asyncio.run(burst())
        self.assertEqual(engine.execute_actions.await_count, 1)
        self.assertEqual(self._stored(engine)["last_result"]["error"], "cooldown_active")

    def test_days_and_time_window_still_apply(self):
        now = datetime.now(timezone.utc)
        start = (now + timedelta(hours=2)).strftime("%H:%M")
        end = (now + timedelta(hours=3)).strftime("%H:%M")
        engine = self._engine(self._reaction(time_window={"start": start, "end": end}))
        asyncio.run(engine.async_on_sensor_alert("door", dict(self.CONTEXT)))
        engine.execute_actions.assert_not_awaited()
        self.assertEqual(self._stored(engine)["last_result"]["error"], "outside_schedule")
        other_days = [day for day in recipe_engine.DAY_IDS if day != recipe_engine.DAY_IDS[now.weekday()]]
        engine = self._engine(self._reaction(days=other_days))
        asyncio.run(engine.async_on_sensor_alert("door", dict(self.CONTEXT)))
        engine.execute_actions.assert_not_awaited()

    def test_mode_filter_sees_disarmed_while_the_alarm_is_disarmed(self):
        disarmed_only = self._reaction(mode_filter="disarmed")
        engine = self._engine(disarmed_only, alarm=Alarm("disarmed", None))
        asyncio.run(engine.async_on_sensor_alert("door", dict(self.CONTEXT)))
        engine.execute_actions.assert_awaited_once()
        engine = self._engine(disarmed_only, alarm=Alarm("armed_away", "armed_away"))
        asyncio.run(engine.async_on_sensor_alert("door", dict(self.CONTEXT)))
        engine.execute_actions.assert_not_awaited()
        self.assertEqual(self._stored(engine)["last_result"]["error"], "mode_filter_inactive")
        away_only = self._reaction(mode_filter={"mode": "selected", "modes": ["armed_away"]})
        engine = self._engine(away_only, alarm=Alarm("armed_away", "armed_away"))
        asyncio.run(engine.async_on_sensor_alert("door", dict(self.CONTEXT)))
        engine.execute_actions.assert_awaited_once()

    def test_a_disabled_reaction_does_not_run(self):
        engine = self._engine(self._reaction(enabled=False))
        asyncio.run(engine.async_on_sensor_alert("door", dict(self.CONTEXT)))
        engine.execute_actions.assert_not_awaited()

    def test_errors_never_reach_the_alert_path(self):
        engine = self._engine(self._reaction())
        engine.execute_actions = AsyncMock(side_effect=RuntimeError("boom"))
        with self.assertLogs(recipe_engine._LOGGER, level="ERROR"):
            asyncio.run(engine.async_on_sensor_alert("door", dict(self.CONTEXT)))

    def test_after_a_delay_it_runs_only_while_still_linked(self):
        engine = self._engine(self._reaction(delay_seconds=1))
        projected = recipe_engine.project_alarm_reaction(self._reaction(delay_seconds=1))

        async def scenario(unlink):
            original_sleep = asyncio.sleep

            async def fast_sleep(seconds):
                if unlink:
                    self._stored(engine)["sensor_alert_rule_ids"] = ["window"]
                await original_sleep(0)

            recipe_engine.asyncio.sleep = fast_sleep
            try:
                await engine._run_sensor_alert_reaction_after_delay(projected, "door", "sensor_alert:Front door")
            finally:
                recipe_engine.asyncio.sleep = original_sleep

        asyncio.run(scenario(unlink=False))
        engine.execute_actions.assert_awaited_once()
        asyncio.run(scenario(unlink=True))
        engine.execute_actions.assert_awaited_once()

    def test_validation_accepts_alert_only_and_needs_some_trigger(self):
        projected = recipe_engine.project_alarm_reaction(self._reaction(sensor_alert_rule_ids=["door", "door", "gone"]))
        self.assertEqual(projected["validation_errors"], [])
        self.assertEqual(projected["sensor_alert_rule_ids"], ["door", "gone"])
        neither = recipe_engine.project_alarm_reaction(self._reaction(sensor_alert_rule_ids=[]))
        self.assertIn("trigger_states_required", neither["validation_errors"])
        legacy = recipe_engine.project_alarm_reaction(
            {"id": "old", "label": "Old", "trigger_states": ["triggered"], "actions": [LIGHT]})
        self.assertEqual((legacy["validation_errors"], legacy["sensor_alert_rule_ids"]), ([], []))
        for bad, code in (([""], "invalid_sensor_alert_rule_ids"), (["x" * 129], "invalid_sensor_alert_rule_ids"),
                          ("door", "invalid_sensor_alert_rule_ids"),
                          ([f"r{i}" for i in range(17)], "too_many_sensor_alert_rules")):
            projected = recipe_engine.project_alarm_reaction(self._reaction(sensor_alert_rule_ids=bad))
            self.assertIn(code, projected["validation_errors"])

    def test_the_link_round_trips_through_a_recipe_change(self):
        storage = Storage({"alarm_reactions": []})
        result = mutations.apply_recipe_mutation(storage, {
            "collection": "alarm_reactions", "action": "upsert", "id": "porch", "record": self._reaction()})
        self.assertEqual(result["record"]["sensor_alert_rule_ids"], ["door"])
        stored = storage.data["sensor_manager"]["recipes"]["alarm_reactions"][0]
        self.assertEqual(stored["sensor_alert_rule_ids"], ["door"])
        self.assertEqual(recipe_engine.project_alarm_reaction(stored)["sensor_alert_rule_ids"], ["door"])
        with self.assertRaisesRegex(ValueError, "trigger_states_required"):
            mutations.apply_recipe_mutation(storage, {
                "collection": "alarm_reactions", "action": "upsert", "id": "porch",
                "record": self._reaction(sensor_alert_rule_ids=[])})


class FakeEngine:
    def __init__(self, next_date=None):
        self.next_date = next_date

    def local_today(self):
        return TODAY

    def next_occurrence_date(self, collection, record):
        return self.next_date

    def next_occurrence(self, schedule, *, phase, now=None):
        date_value = (schedule.get("recurrence") or {}).get("date")
        if date_value and date_value < TODAY.isoformat():
            return None
        return (datetime.now(timezone.utc), TODAY)

    def next_alarm_occurrence(self, schedule, now=None):
        return self.next_occurrence(schedule, phase="start")


class MutationTests(unittest.TestCase):
    def _storage(self, record):
        return Storage({"action_schedules": [record]})

    def test_skip_next_records_the_next_occurrence_and_clear_undoes_it(self):
        storage = self._storage(action_schedule())
        result = mutations.apply_recipe_mutation(
            storage, {"collection": "action_schedules", "action": "skip_next", "id": "lights"},
            engine=FakeEngine("2026-10-05"))
        self.assertEqual(result["record"]["skip_next"], {"date": "2026-10-05"})
        result = mutations.apply_recipe_mutation(
            storage, {"collection": "action_schedules", "action": "clear_skip", "id": "lights"}, engine=FakeEngine())
        self.assertNotIn("skip_next", result["record"])

    def test_skip_needs_a_next_run_and_is_only_for_timed_schedules(self):
        storage = self._storage(action_schedule())
        with self.assertRaisesRegex(RuntimeError, "no_next_run"):
            mutations.apply_recipe_mutation(
                storage, {"collection": "action_schedules", "action": "skip_next", "id": "lights"}, engine=FakeEngine())
        vacation = Storage({"vacation_schedules": [{"id": "v", "name": "V", "days": ["mon"], "start_time": "19:00",
                                                    "start_actions": [LIGHT]}]})
        with self.assertRaisesRegex(ValueError, "skip_not_supported"):
            mutations.apply_recipe_mutation(
                vacation, {"collection": "vacation_schedules", "action": "skip_next", "id": "v"}, engine=FakeEngine("x"))

    def test_a_once_date_in_the_past_is_refused(self):
        storage = self._storage(action_schedule())
        past = (TODAY - timedelta(days=1)).isoformat()
        with self.assertRaisesRegex(ValueError, "once_date_in_past"):
            mutations.apply_recipe_mutation(storage, {
                "collection": "action_schedules", "action": "upsert", "id": "lights",
                "record": action_schedule(recurrence={"type": "once", "date": past})}, engine=FakeEngine())
        # Without a running engine the date alone is checked.
        with self.assertRaisesRegex(ValueError, "once_date_in_past"):
            mutations.apply_recipe_mutation(storage, {
                "collection": "action_schedules", "action": "upsert", "id": "lights",
                "record": action_schedule(recurrence={"type": "once", "date": past})}, today=TODAY)

    def test_rearm_clears_completion_and_edits_keep_it_while_off(self):
        completed = action_schedule(enabled=False, completed_at="2026-10-01T20:00:00+00:00",
                                    recurrence={"type": "once", "date": (TODAY + timedelta(days=1)).isoformat()})
        storage = self._storage(completed)
        edited = mutations.apply_recipe_mutation(storage, {
            "collection": "action_schedules", "action": "upsert", "id": "lights",
            "record": {**completed, "name": "Renamed"}}, engine=FakeEngine())
        self.assertEqual(edited["record"]["completed_at"], completed["completed_at"])
        rearmed = mutations.apply_recipe_mutation(
            storage, {"collection": "action_schedules", "action": "rearm", "id": "lights"}, engine=FakeEngine())
        self.assertTrue(rearmed["record"]["enabled"])
        self.assertNotIn("completed_at", rearmed["record"])

    def test_vacation_range_that_already_ended_is_refused(self):
        storage = Storage({"vacation_schedules": []})
        with self.assertRaisesRegex(ValueError, "date_range_in_past"):
            mutations.apply_recipe_mutation(storage, {
                "collection": "vacation_schedules", "action": "upsert", "id": "trip",
                "record": {"name": "Trip", "days": ["mon"], "start_time": "19:00", "start_actions": [LIGHT],
                           "date_range": {"start_date": "2020-01-01", "end_date": "2020-01-10"}}}, today=TODAY)


if __name__ == "__main__":
    unittest.main()
