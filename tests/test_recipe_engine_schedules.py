from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, time, timezone
from pathlib import Path
from unittest.mock import AsyncMock


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_recipe_engine_module():
    package_name = "_home_alarm_recipe_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_event = types.ModuleType("homeassistant.helpers.event")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class HomeAssistant:
        pass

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

    def parse_datetime(value):
        if not value:
            return None
        return datetime.fromisoformat(value)

    core.HomeAssistant = HomeAssistant
    class Context:
        """Stand-in for homeassistant.core.Context (alarm events need it)."""

        def __init__(self, user_id=None, parent_id=None, id=None):
            self.user_id = user_id
            self.parent_id = parent_id
            self.id = id

    core.Context = Context
    helpers_event.async_track_point_in_time = lambda *args, **kwargs: (lambda: None)
    dt.DEFAULT_TIME_ZONE = timezone.utc
    dt.utcnow = lambda: datetime.now(timezone.utc)
    dt.as_local = lambda value: value if value.tzinfo else value.replace(tzinfo=timezone.utc)
    dt.as_utc = lambda value: value.astimezone(timezone.utc) if value.tzinfo else value.replace(tzinfo=timezone.utc)
    dt.parse_datetime = parse_datetime
    dt.parse_time = parse_time
    util.dt = dt
    homeassistant.core = core
    homeassistant.helpers = helpers
    homeassistant.util = util

    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.core"] = core
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.event"] = helpers_event
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    device_capabilities = types.ModuleType(f"{package_name}.device_capabilities")
    device_capabilities.build_device_capability_registry = lambda hass, data: {
        "registered_targets": [{
            "id": "target_hall",
            "entity_id": "light.hall",
            "available": True,
            "capability": {
                "actions": [{
                    "id": "turn_on",
                    "service": "turn_on",
                    "supported": True,
                    "parameters": {},
                }],
            },
        }],
    }
    device_capabilities.entity_discovery_is_excluded = lambda *args, **kwargs: False
    device_capabilities.validate_action_target = lambda *args, **kwargs: {"ok": True, "errors": []}
    sys.modules[f"{package_name}.device_capabilities"] = device_capabilities

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.recipe_engine",
        ROOT / "recipe_engine.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.recipe_engine"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


recipe_engine = _load_recipe_engine_module()


class RecipeScheduleTests(unittest.TestCase):
    def test_vacation_light_without_end_actions_is_switched_off_again(self):
        light = {"type": "service", "entity_id": "light.porch", "domain": "light", "service": "turn_on"}
        schedule = recipe_engine.inspect_vacation_schedule({
            "id": "porch", "name": "Porch", "start_time": "19:00", "end_time": "23:00", "start_actions": [light],
        })
        self.assertEqual([], schedule["validation_errors"])
        self.assertEqual(["turn_off"], [action["service"] for action in schedule["end_actions"]])

    def test_canonical_empty_action_list_does_not_revive_legacy_alias(self):
        legacy_action = {
            "type": "service",
            "entity_id": "light.hall",
            "service": "turn_on",
        }
        schedule = recipe_engine.inspect_action_schedule(
            {
                "id": "explicit_empty",
                "name": "Explicit empty start",
                "days": ["mon"],
                "start_time": "08:00",
                "start_actions": [],
                "on_actions": [legacy_action],
                "end_time": "09:00",
                "end_actions": [legacy_action],
            }
        )
        self.assertEqual(schedule["start_actions"], [])
        self.assertEqual(len(schedule["end_actions"]), 1)
        self.assertEqual(schedule["end_actions"][0]["entity_id"], "light.hall")
        self.assertEqual(schedule["end_actions"][0]["service"], "turn_on")

    def test_canonical_empty_time_does_not_revive_legacy_alias(self):
        schedule = recipe_engine.inspect_action_schedule(
            {
                "id": "explicit_empty_time",
                "name": "Missing time",
                "days": ["mon"],
                "start_time": "",
                "on_time": "08:00",
                "start_actions": [{
                    "type": "service",
                    "entity_id": "light.hall",
                    "service": "turn_on",
                }],
            }
        )
        self.assertIsNone(schedule["start_time"])
        self.assertIn("invalid_start_time", schedule["validation_errors"])

    def test_canonical_empty_success_actions_override_legacy_alias(self):
        schedule = recipe_engine.normalize_alarm_schedule(
            {
                "id": "alarm_explicit_empty",
                "name": "No follow-up",
                "action": "arm_home",
                "days": ["mon"],
                "time": "22:00",
                "success_actions": [],
                "actions_after_success": [{
                    "type": "service",
                    "entity_id": "light.hall",
                    "service": "turn_on",
                }],
            }
        )
        self.assertEqual(schedule["success_actions"], [])

    def test_explicit_blank_name_is_invalid_instead_of_silently_replaced(self):
        schedule = recipe_engine.inspect_action_schedule(
            {
                "id": "blank_name",
                "name": "",
                "label": "Stale legacy name",
                "days": ["mon"],
                "start_time": "08:00",
                "start_actions": [{
                    "type": "service",
                    "entity_id": "light.hall",
                    "service": "turn_on",
                }],
            }
        )
        self.assertEqual(schedule["name"], "")
        self.assertIn("invalid_name", schedule["validation_errors"])

    def test_schedule_boolean_strings_fail_closed(self):
        alarm = recipe_engine.inspect_alarm_schedule(
            {
                "id": "typed_alarm",
                "name": "Typed alarm",
                "enabled": "false",
                "action": "disarm",
                "allow_scheduled_disarm": "false",
                "days": ["mon"],
                "time": "22:00",
            }
        )
        self.assertIn("enabled_must_be_boolean", alarm["validation_errors"])
        self.assertIn(
            "allow_scheduled_disarm_must_be_boolean",
            alarm["validation_errors"],
        )
        self.assertFalse(alarm["enabled"])
        self.assertFalse(alarm["allow_scheduled_disarm"])
        self.assertEqual(alarm["operational_state"], "invalid")

        vacation = recipe_engine.inspect_vacation_schedule(
            {
                "id": "typed_vacation",
                "name": "Typed vacation",
                "enabled": "false",
                "manual_on": "false",
                "only_when_armed_vacation": "false",
                "days": ["mon"],
                "start_time": "20:00",
                "start_actions": [{
                    "type": "service",
                    "entity_id": "light.hall",
                    "service": "turn_on",
                }],
            }
        )
        self.assertFalse(vacation["enabled"])
        self.assertFalse(vacation["manual_on"])
        self.assertFalse(vacation["only_when_armed_vacation"])
        self.assertEqual(vacation["operational_state"], "invalid")

    def test_advanced_action_acknowledgement_requires_real_boolean(self):
        with self.assertRaisesRegex(
            ValueError, "risk_acknowledged_must_be_boolean"
        ):
            recipe_engine.validate_recipe_action(
                {
                    "type": "event",
                    "event_type": "my_safe_event",
                    "advanced_manual": True,
                    "risk_acknowledged": "false",
                }
            )

    def test_schedule_rejects_invalid_day_and_unbounded_cooldown(self):
        schedule = recipe_engine.inspect_alarm_schedule(
            {
                "id": "invalid_bounds",
                "name": "Invalid bounds",
                "action": "arm_home",
                "days": ["monday", "funday"],
                "time": "22:00",
                "cooldown_seconds": recipe_engine.RECIPE_COOLDOWN_LIMIT + 1,
            }
        )
        self.assertIn("invalid_days", schedule["validation_errors"])
        self.assertIn("invalid_cooldown_seconds", schedule["validation_errors"])

    def test_manual_action_schedule_test_preserves_real_next_occurrence(self):
        engine = self._engine()
        engine._active = True
        schedule = {
            "id": "action_timer",
            "enabled": True,
            "operational_state": "active",
            "start_actions": [{"entity_id": "light.hall", "service": "turn_on"}],
            "end_actions": [],
        }
        engine._get_action_schedule_by_id = lambda schedule_id: (
            schedule if schedule_id == schedule["id"] else None
        )
        engine._action_schedule_runtime[schedule["id"]] = {
            "next_start_at": "2026-08-10T08:00:00+00:00",
            "next_end_at": None,
            "next_run_at": "2026-08-10T08:00:00+00:00",
        }
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        engine._record_action_schedule_result = AsyncMock()
        engine._reschedule_action_phase = AsyncMock()

        result = asyncio.run(engine.async_test_action_schedule(schedule["id"]))

        self.assertTrue(result["ok"])
        self.assertEqual(
            engine._action_schedule_runtime[schedule["id"]]["next_start_at"],
            "2026-08-10T08:00:00+00:00",
        )

    def test_scheduled_occurrence_is_claimed_only_once(self):
        engine = self._engine()
        engine._active = True
        schedule = {
            "id": "action_once",
            "enabled": True,
            "operational_state": "active",
            "start_actions": [{"entity_id": "light.hall", "service": "turn_on"}],
            "end_actions": [],
        }
        engine._get_action_schedule_by_id = lambda schedule_id: (
            schedule if schedule_id == schedule["id"] else None
        )
        engine._action_schedule_runtime[schedule["id"]] = {
            "next_start_at": "2026-08-10T08:00:00+00:00",
            "next_end_at": None,
            "next_run_at": "2026-08-10T08:00:00+00:00",
        }
        engine.execute_actions = AsyncMock(return_value={"ok": True})
        engine._record_action_schedule_result = AsyncMock()
        engine._reschedule_action_phase = AsyncMock()

        first = asyncio.run(
            engine.async_run_action_schedule(
                schedule["id"], reason="scheduled_start"
            )
        )
        duplicate = asyncio.run(
            engine.async_run_action_schedule(
                schedule["id"], reason="scheduled_start"
            )
        )

        self.assertTrue(first["ok"])
        self.assertEqual(duplicate["error"], "duplicate_schedule_occurrence")
        self.assertEqual(engine.execute_actions.await_count, 1)

    def test_manual_alarm_schedule_test_preserves_real_next_occurrence(self):
        engine = self._engine()
        engine._active = True
        schedule = {
            "id": "alarm_timer",
            "enabled": True,
            "operational_state": "active",
            "action": "arm_home",
            "allow_scheduled_disarm": False,
            "cooldown_seconds": 60,
        }
        engine._get_alarm_schedule_by_id = lambda schedule_id: (
            schedule if schedule_id == schedule["id"] else None
        )
        engine._alarm_schedule_runtime[schedule["id"]] = {
            "next_run_at": "2026-08-10T22:00:00+00:00",
        }
        engine.execute_alarm_schedule = AsyncMock(return_value={"ok": True})
        engine._record_alarm_schedule_result = AsyncMock()
        engine._reschedule_alarm_schedule = AsyncMock()

        result = asyncio.run(engine.async_test_alarm_schedule(schedule["id"]))

        self.assertTrue(result["ok"])
        self.assertEqual(
            engine._alarm_schedule_runtime[schedule["id"]]["next_run_at"],
            "2026-08-10T22:00:00+00:00",
        )

    def test_alarm_schedule_ignores_legacy_timezone_override(self):
        source = {
            "id": "alarm_schedule_time",
            "name": "Night arm",
            "action": "arm_home",
            "days": [0],
            "time": "22:00",
            "timezone": "America/New_York",
        }
        normalized = recipe_engine.normalize_alarm_schedule(source)
        self.assertEqual(normalized["timezone"], "")
        first = recipe_engine.alarm_schedule_approval_fingerprint(source)
        source["timezone"] = "Europe/Lisbon"
        self.assertEqual(first, recipe_engine.alarm_schedule_approval_fingerprint(source))

    def test_earliest_runtime_timestamp_accepts_mixed_legacy_and_aware_values(self):
        result = recipe_engine._pick_earliest_iso(
            "2026-07-01T10:00:00",
            "2026-07-01T11:00:00+00:00",
        )
        self.assertEqual(result, "2026-07-01T10:00:00")

    def _engine(self, timezone_name="UTC"):
        hass = types.SimpleNamespace(config=types.SimpleNamespace(time_zone=timezone_name))
        return recipe_engine.RecipeEngine(hass, types.SimpleNamespace(data={}), types.SimpleNamespace())

    def test_schedule_result_persistence_uses_retrying_storage_owner(self):
        class Storage:
            data = {}

            def __init__(self):
                self.calls = []

            def schedule_save(self, **kwargs):
                self.calls.append(kwargs)

            async def save(self):
                raise AssertionError("one-shot save must not be used")

        storage = Storage()
        engine = recipe_engine.RecipeEngine(
            types.SimpleNamespace(config=types.SimpleNamespace(time_zone="UTC")),
            storage,
            types.SimpleNamespace(),
        )
        asyncio.run(engine._persist_schedule_result_best_effort("schedule_result"))
        self.assertEqual(storage.calls[0]["operation"], "schedule_result")
        self.assertEqual(storage.calls[0]["changed_domains"], {"recipes"})

    def test_schedule_result_storage_outage_does_not_abort_callback(self):
        class Storage:
            data = {}

            async def save(self):
                raise OSError("disk unavailable")

        engine = recipe_engine.RecipeEngine(
            types.SimpleNamespace(config=types.SimpleNamespace(time_zone="UTC")),
            Storage(),
            types.SimpleNamespace(),
        )
        with self.assertLogs(recipe_engine._LOGGER, level="ERROR"):
            asyncio.run(
                engine._persist_schedule_result_best_effort("schedule_result")
            )
    def test_action_schedule_normalizes_mode_filter(self):
        schedule = recipe_engine.validate_action_schedule(
            {
                "name": "Night lights",
                "days": ["mon"],
                "start_time": "23:00",
                "mode_filter": "armed_home",
                "start_actions": [
                    {"type": "service", "entity_id": "light.hall", "service": "turn_off"},
                ],
            }
        )
        self.assertEqual(schedule["mode_filter"], {"mode": "armed_home", "modes": []})

    def test_recipe_service_actions_wait_for_authoritative_completion(self):
        class Services:
            def __init__(self):
                self.calls = []

            async def async_call(self, domain, service, data, **kwargs):
                self.calls.append((domain, service, data, kwargs))

        services = Services()
        hass = types.SimpleNamespace(
            config=types.SimpleNamespace(time_zone="UTC"),
            services=services,
        )
        engine = recipe_engine.RecipeEngine(
            hass,
            types.SimpleNamespace(data={}),
            types.SimpleNamespace(),
        )

        result = asyncio.run(engine._execute_action({
            "type": "service",
            "target_id": "target_hall",
            "entity_id": "light.hall",
            "service": "turn_on",
        }))

        self.assertTrue(result["ok"])
        self.assertTrue(services.calls[0][3]["blocking"])

    def test_hanging_recipe_service_returns_aggregate_unknown_outcome(self):
        class Services:
            async def async_call(self, domain, service, data, **kwargs):
                await asyncio.Event().wait()

        engine = recipe_engine.RecipeEngine(
            types.SimpleNamespace(
                config=types.SimpleNamespace(time_zone="UTC"),
                services=Services(),
            ),
            types.SimpleNamespace(data={}),
            types.SimpleNamespace(),
        )
        previous = recipe_engine.ACTION_SERVICE_TIMEOUT_SECONDS
        recipe_engine.ACTION_SERVICE_TIMEOUT_SECONDS = 0.01
        try:
            result = asyncio.run(engine.execute_actions([{
                "type": "service",
                "target_id": "target_hall",
                "entity_id": "light.hall",
                "service": "turn_on",
            }]))
        finally:
            recipe_engine.ACTION_SERVICE_TIMEOUT_SECONDS = previous

        self.assertFalse(result["ok"])
        self.assertEqual("outcome_unknown", result["outcome"])
        self.assertEqual("service_call_timeout", result["error"])

    def test_failed_action_list_reports_its_first_reason(self):
        # Without a reason, Recipes' "Last result" could only say "Schedule failed."
        engine = recipe_engine.RecipeEngine(
            types.SimpleNamespace(config=types.SimpleNamespace(time_zone="UTC")),
            types.SimpleNamespace(data={}),
            types.SimpleNamespace(),
        )
        result = asyncio.run(engine.execute_actions([
            {"type": "service", "domain": "siren", "entity_id": "siren.hall", "service": "turn_on"},
        ]))
        self.assertFalse(result["ok"])
        self.assertEqual("action_target_not_registered", result["error"])
        self.assertEqual("action_target_not_registered", result["results"][0]["error"])

    def test_readiness_flags_recipes_whose_actions_would_be_refused(self):
        recipes = {
            "alarm_reactions": [
                {"id": "ready", "operational_state": "active", "dependency_issues": [],
                 "actions": [{"type": "service", "target_id": "target_hall",
                              "entity_id": "light.hall", "service": "turn_on"}]},
                {"id": "unregistered", "operational_state": "active", "dependency_issues": [],
                 "actions": [{"type": "service", "domain": "siren", "entity_id": "siren.hall",
                              "service": "turn_on"},
                             {"type": "service", "domain": "siren", "entity_id": "siren.hall",
                              "service": "turn_on"}]},
                {"id": "event_only", "operational_state": "active", "dependency_issues": [],
                 "actions": [{"type": "event", "event_type": "porch_on", "risk_acknowledged": True}]},
                {"id": "already_suspended", "operational_state": "suspended",
                 "dependency_issues": [{"code": "action_target_removed"}],
                 "actions": [{"type": "service", "domain": "siren", "entity_id": "siren.hall",
                              "service": "turn_on"}]},
            ],
            "vacation_schedules": [
                {"id": "lights", "operational_state": "active",
                 "start_actions": [{"type": "service", "domain": "light", "entity_id": "light.porch",
                                    "service": "turn_on"}],
                 "end_actions": []},
            ],
        }
        recipe_engine.apply_recipe_action_readiness(None, {}, recipes)
        by_id = {item["id"]: item for item in recipes["alarm_reactions"]}

        self.assertEqual("active", by_id["ready"]["operational_state"])
        self.assertEqual("active", by_id["event_only"]["operational_state"])
        self.assertEqual("needs_attention", by_id["unregistered"]["operational_state"])
        # The same refused target is reported once, with the device it names.
        self.assertEqual(
            [{"code": "action_target_not_registered", "target_ids": ["siren.hall"]}],
            by_id["unregistered"]["dependency_issues"],
        )
        # Stored dependency state wins; readiness never overrides it.
        self.assertEqual("suspended", by_id["already_suspended"]["operational_state"])
        self.assertEqual([{"code": "action_target_removed"}], by_id["already_suspended"]["dependency_issues"])
        self.assertEqual("needs_attention", recipes["vacation_schedules"][0]["operational_state"])

    def test_readiness_uses_the_supplied_registry(self):
        calls = []
        recipes = {"alarm_reactions": [
            {"id": "a", "operational_state": "active",
             "actions": [{"type": "service", "domain": "siren", "entity_id": "siren.hall", "service": "turn_on"}]},
            {"id": "b", "operational_state": "active",
             "actions": [{"type": "service", "domain": "siren", "entity_id": "siren.hall", "service": "turn_on"}]},
        ]}

        def factory():
            calls.append(1)
            return {"registered_targets": []}

        recipe_engine.apply_recipe_action_readiness(None, {}, recipes, registry_factory=factory)
        self.assertEqual(1, len(calls))
        self.assertTrue(all(item["operational_state"] == "needs_attention" for item in recipes["alarm_reactions"]))

    def test_alarm_schedule_rejects_unconfirmed_disarm(self):
        with self.assertRaisesRegex(ValueError, "scheduled_disarm_not_allowed"):
            recipe_engine.validate_alarm_schedule(
                {
                    "name": "Morning disarm",
                    "action": "disarm",
                    "days": ["mon"],
                    "time": "06:30",
                    "allow_scheduled_disarm": False,
                }
            )

    def test_alarm_schedule_accepts_explicit_disarm(self):
        schedule = recipe_engine.validate_alarm_schedule(
            {
                "name": "Morning disarm",
                "action": "disarm",
                "days": ["mon"],
                "time": "06:30",
                "allow_scheduled_disarm": True,
            }
        )
        self.assertEqual(schedule["action"], "disarm")

    def test_invalid_custom_event_json_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "invalid_json_payload"):
            recipe_engine.validate_recipe_action(
                {"type": "event", "event_type": "demo", "event_data": "{bad json"}
            )

    def test_overnight_end_uses_selected_start_day(self):
        engine = recipe_engine.RecipeEngine(None, types.SimpleNamespace(data={}), types.SimpleNamespace())
        schedule = recipe_engine.validate_action_schedule(
            {
                "name": "Overnight",
                "days": ["mon"],
                "start_time": "22:00",
                "end_time": "06:00",
                "start_actions": [
                    {"type": "service", "entity_id": "light.hall", "service": "turn_on"},
                ],
                "end_actions": [
                    {"type": "service", "entity_id": "light.hall", "service": "turn_off"},
                ],
            }
        )
        next_end = engine.compute_next_run(
            schedule,
            phase="end",
            now=datetime(2026, 6, 2, 2, 0, tzinfo=timezone.utc),
        )
        self.assertEqual(next_end, datetime(2026, 6, 2, 6, 0, tzinfo=timezone.utc))



    def test_spring_forward_gap_skips_the_missing_occurrence(self):
        engine = self._engine("Europe/Lisbon")
        schedule = recipe_engine.validate_alarm_schedule(
            {
                "name": "DST gap",
                "action": "arm_home",
                "days": ["sun"],
                "time": "01:30",
                "timezone": "Europe/Lisbon",
            }
        )
        next_run = engine.compute_next_alarm_run(
            schedule,
            now=datetime(2026, 3, 28, 12, 0, tzinfo=timezone.utc),
        )
        self.assertEqual(next_run, datetime(2026, 4, 5, 0, 30, tzinfo=timezone.utc))

    def test_fall_back_fold_runs_once_at_first_occurrence(self):
        engine = self._engine("Europe/Lisbon")
        schedule = recipe_engine.validate_alarm_schedule(
            {
                "name": "DST fold",
                "action": "arm_home",
                "days": ["sun"],
                "time": "01:30",
                "timezone": "Europe/Lisbon",
            }
        )
        first = engine.compute_next_alarm_run(
            schedule,
            now=datetime(2026, 10, 24, 12, 0, tzinfo=timezone.utc),
        )
        after_first = engine.compute_next_alarm_run(
            schedule,
            now=datetime(2026, 10, 25, 1, 0, 1, tzinfo=timezone.utc),
        )
        self.assertEqual(first, datetime(2026, 10, 25, 0, 30, tzinfo=timezone.utc))
        self.assertEqual(after_first, datetime(2026, 11, 1, 1, 30, tzinfo=timezone.utc))

    def test_blank_timezone_tracks_current_home_assistant_timezone(self):
        engine = self._engine("Europe/Lisbon")
        schedule = recipe_engine.validate_alarm_schedule(
            {
                "name": "Follow HA",
                "action": "arm_home",
                "days": ["mon"],
                "time": "08:00",
                "timezone": "",
            }
        )
        next_run = engine.compute_next_alarm_run(
            schedule,
            now=datetime(2026, 6, 1, 6, 0, tzinfo=timezone.utc),
        )
        self.assertEqual(next_run, datetime(2026, 6, 1, 7, 0, tzinfo=timezone.utc))
        engine._hass.config.time_zone = "America/New_York"
        moved_run = engine.compute_next_alarm_run(
            schedule,
            now=datetime(2026, 6, 1, 6, 0, tzinfo=timezone.utc),
        )
        self.assertEqual(moved_run, datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc))

    def test_concurrent_reloads_are_serialized(self):
        async def scenario():
            engine = self._engine()
            active = 0
            maximum = 0

            async def cancel_all(*, clear_runtime=False):
                nonlocal active, maximum
                active += 1
                maximum = max(maximum, active)
                await asyncio.sleep(0)
                active -= 1

            async def cancel_tasks():
                await asyncio.sleep(0)

            async def schedule_all(**_kwargs):
                await asyncio.sleep(0)

            engine.async_cancel_all = cancel_all
            engine._cancel_callback_tasks = cancel_tasks
            engine.async_schedule_all = schedule_all
            await asyncio.gather(engine.async_reload(), engine.async_reload())
            return maximum

        self.assertEqual(asyncio.run(scenario()), 1)

    def test_alarm_approval_is_scoped_and_revoked_by_semantic_change(self):
        raw = {
            "id": "night_arm",
            "name": "Night arm",
            "enabled": False,
            "action": "arm_night",
            "days": ["mon", "tue"],
            "time": "22:00",
            "timezone": "Europe/Lisbon",
            "cooldown_seconds": 60,
            "success_actions": [],
        }
        raw["authorization"] = recipe_engine.build_alarm_schedule_approval(
            raw,
            approved_by="admin-1",
            approved_at="2026-08-08T10:00:00+00:00",
        )
        approved = recipe_engine.inspect_alarm_schedule(raw)
        self.assertEqual(approved["authorization_status"], "approved")
        changed = recipe_engine.inspect_alarm_schedule({**raw, "time": "23:00"})
        self.assertEqual(changed["authorization_status"], "required")
        self.assertEqual(changed["operational_state"], "needs_attention")

    def test_invalid_legacy_event_payload_remains_visible_but_invalid(self):
        projected = recipe_engine.inspect_action_schedule({
            "id": "bad_event",
            "name": "Bad event",
            "days": ["mon"],
            "start_time": "10:00",
            "start_actions": [{
                "type": "event",
                "event_type": "alarm_compat",
                "event_data": "{not-json",
                "advanced_manual": True,
                "risk_acknowledged": True,
            }],
        })
        self.assertEqual(projected["operational_state"], "invalid")
        self.assertIn("invalid_json_payload", projected["validation_errors"])

    def test_dependency_recovery_requires_unchanged_recipe(self):
        recipe = {
            "id": "lights",
            "name": "Lights",
            "enabled": True,
            "days": ["mon"],
            "start_time": "20:00",
            "start_actions": [{
                "type": "service",
                "target_id": "target_hall",
                "entity_id": "light.hall",
                "domain": "light",
                "service": "turn_on",
                "params": {},
            }],
            "end_actions": [],
        }
        data = {"sensor_manager": {"recipes": {"action_schedules": [recipe]}}}
        suspended = recipe_engine.suspend_recipe_dependencies(
            data,
            target_ids={"target_hall"},
            entity_ids={"light.hall"},
            now="2026-08-08T10:00:00+00:00",
        )
        self.assertEqual(suspended["suspended"], 1)
        recipe["start_actions"][0]["service"] = "turn_off"
        recovered = recipe_engine.reconcile_recipe_dependencies(
            data,
            restored_target_ids={"target_hall"},
            restored_entity_ids={"light.hall"},
        )
        self.assertEqual(recovered["recovered"], 0)
        self.assertEqual(recovered["needs_attention"], 1)
        self.assertEqual(
            recipe["dependency_suspension"]["reason"],
            "recipe_changed_while_suspended",
        )

    def test_unknown_reaction_trigger_fails_closed(self):
        projected = recipe_engine.project_alarm_reaction({
            "id": "reaction",
            "label": "Reaction",
            "enabled": True,
            "trigger_states": ["made_up_state"],
            "actions": [],
        })
        self.assertEqual(projected["operational_state"], "invalid")
        self.assertIn("invalid_trigger_state", projected["validation_errors"])

if __name__ == "__main__":
    unittest.main()
