"""Schedules and reactions that are edited, skipped or switched off mid-run."""
from __future__ import annotations

import sys
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import AsyncMock

sys.path.insert(0, str(Path(__file__).resolve().parent))
from test_recipe_features import LIGHT, Alarm, action_schedule, engine_for, mutations, recipe_engine

START = datetime(2026, 6, 1, 20, 0, tzinfo=timezone.utc)
DAYS = list(recipe_engine.DAY_IDS)
OFF = {**LIGHT, "service": "turn_off"}


class RecipeRunReliabilityTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.now = START
        self.timers = []
        originals = recipe_engine.dt_util.utcnow, recipe_engine.async_track_point_in_time

        def restore():
            recipe_engine.dt_util.utcnow, recipe_engine.async_track_point_in_time = originals

        self.addCleanup(restore)

        def track(_hass, _callback, when):
            timer = [when]
            self.timers.append(timer)
            return lambda: self.timers.__delitem__(next(i for i, item in enumerate(self.timers) if item is timer))

        recipe_engine.dt_util.utcnow = lambda: self.now
        recipe_engine.async_track_point_in_time = track

    def stored(self, engine, collection="action_schedules"):
        return engine._storage.data["sensor_manager"]["recipes"][collection][0]

    async def run_phase(self, engine, phase):
        engine._action_schedule_runtime["lights"] = {f"next_{phase}_at": "x"}
        return await engine.async_run_action_schedule(
            "lights", phase=phase, reason=f"scheduled_{phase}", occurrence_date=START.date())

    def evening(self, **extra):
        return action_schedule(days=DAYS, end_time="23:00", end_actions=[OFF], mode_filter="armed_away", **extra)

    async def test_the_end_runs_after_the_alarm_mode_changed(self):
        alarm = Alarm("armed_away", "armed_away")
        engine = engine_for({"action_schedules": [self.evening()]}, alarm=alarm)
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        self.assertTrue((await self.run_phase(engine, "start"))["ok"])
        self.assertEqual("2026-06-01", self.stored(engine)["started_date"])
        alarm._state, alarm._mode = "disarmed", None
        self.assertTrue((await self.run_phase(engine, "end"))["ok"])
        self.assertFalse(self.stored(engine).get("started_date"))

    async def test_the_end_does_not_run_when_the_start_was_skipped(self):
        engine = engine_for({"action_schedules": [self.evening()]})
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        self.assertEqual("mode_filter_inactive", (await self.run_phase(engine, "start"))["error"])
        self.assertEqual("mode_filter_inactive", (await self.run_phase(engine, "end"))["error"])
        engine.execute_actions.assert_not_awaited()

    async def test_a_start_on_another_day_does_not_force_the_end(self):
        engine = engine_for({"action_schedules": [self.evening(started_date="2026-05-31")]})
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        self.assertEqual("mode_filter_inactive", (await self.run_phase(engine, "end"))["error"])

    async def test_an_edit_keeps_the_started_run_and_cannot_invent_one(self):
        for current, expected in (("2026-06-01", "2026-06-01"), (None, None)):
            record = self.evening(**({"started_date": current} if current else {}))
            storage = engine_for({"action_schedules": [record]})._storage
            mutations.apply_recipe_mutation(
                storage,
                {"collection": "action_schedules", "action": "upsert", "id": "lights",
                 "record": {**self.evening(), "name": "Renamed", "started_date": "2026-01-01"}},
            )
            saved = storage.data["sensor_manager"]["recipes"]["action_schedules"][0]
            self.assertEqual("Renamed", saved["name"])
            self.assertEqual(expected, saved.get("started_date"))

    async def test_editing_the_time_during_a_run_leaves_one_timer(self):
        engine = engine_for({"action_schedules": [action_schedule(days=DAYS)]})
        await engine.async_schedule_all(initial=True)

        async def edited(*_args, **_kwargs):
            self.stored(engine).update(start_time="22:00", revision=2)
            await engine.async_reload()
            return {"ok": True}

        engine.execute_actions = edited
        self.now = START + timedelta(seconds=1)
        await self.run_phase(engine, "start")
        self.assertEqual([datetime(2026, 6, 1, 22, 0, tzinfo=timezone.utc)], [timer[0] for timer in self.timers])
        self.assertEqual(1, len(engine._schedule_handles))

    async def test_deleting_a_schedule_during_its_run_leaves_no_timer(self):
        engine = engine_for({"action_schedules": [action_schedule(days=DAYS)]})
        await engine.async_schedule_all(initial=True)

        async def deleted(*_args, **_kwargs):
            engine._storage.data["sensor_manager"]["recipes"]["action_schedules"].clear()
            await engine.async_reload()
            return {"ok": True}

        engine.execute_actions = deleted
        await self.run_phase(engine, "start")
        self.assertEqual([], self.timers)

    async def test_a_one_time_schedule_skipped_by_its_mode_is_complete(self):
        engine = engine_for({"action_schedules": [action_schedule(
            recurrence={"type": "once", "date": "2026-06-01"}, mode_filter="armed_away")]})
        self.now = START + timedelta(seconds=1)
        self.assertEqual("mode_filter_inactive", (await self.run_phase(engine, "start"))["error"])
        self.assertTrue(self.stored(engine)["completed_at"])
        await engine.async_schedule_all(initial=True)
        self.assertEqual("mode_filter_inactive", self.stored(engine)["last_result"]["error"])

    async def test_reactions_changed_while_others_run(self):
        def reaction(name):
            return {"id": name, "label": name, "enabled": True, "trigger_states": ["triggered"], "actions": [LIGHT]}

        def delete_first(items):
            items.pop(0)

        def delete_next(items):
            items.pop(1)

        def disable_next(items):
            items[1]["enabled"] = False

        for change, expected in ((delete_first, ["a", "b", "c"]), (delete_next, ["a", "c"]), (disable_next, ["a", "c"])):
            with self.subTest(change=change.__name__):
                engine = engine_for({"alarm_reactions": [reaction(name) for name in "abc"]})
                ran = []

                async def execute(_actions, context=None):
                    ran.append(context["reaction_id"])
                    if len(ran) == 1:
                        change(engine._storage.data["sensor_manager"]["recipes"]["alarm_reactions"])
                    return {"ok": True}

                engine.execute_actions = execute
                await engine.async_on_named_trigger("triggered")
                self.assertEqual(expected, ran)


if __name__ == "__main__":
    unittest.main()
