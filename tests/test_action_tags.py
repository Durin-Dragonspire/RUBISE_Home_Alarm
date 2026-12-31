"""Action tags: what a scan may start, and that a tag never stands in for a person."""
from __future__ import annotations

import asyncio
import copy
import importlib
import json
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from tests import test_mobile_tags as base
from tests.tag_registry import use_tag_registry

recipe_engine = base.recipes.recipe_engine
links = importlib.import_module(f"{base._PACKAGE}.action_tag_links")
action_tags = importlib.import_module(f"{base._PACKAGE}.action_tags")
action_tag_runner = importlib.import_module(f"{base._PACKAGE}.action_tag_runner")
accepted = importlib.import_module(f"{base._PACKAGE}.tag_memory")
_smart = types.ModuleType(f"{base._PACKAGE}.smart_arm_triggers")
_smart.validate_smart_arm_config_update = lambda value, existing=None: value
sys.modules.setdefault(_smart.__name__, _smart)
mutations = importlib.import_module(f"{base._PACKAGE}.recipe_mutations")

LIGHT = {"type": "service", "entity_id": "light.hall", "domain": "light", "service": "turn_off", "params": {}}
LOCK = {"type": "service", "entity_id": "lock.front", "domain": "lock", "service": "unlock", "params": {}}
NIGHT = "https://rubise.eu/t#" + "N" * 22
PRINTED = "4006381333931"


def tag(**extra):
    return {
        "id": "night", "name": "Good night", "enabled": True, "actions": [LIGHT], "who": "identity",
        "link": {"type": "rubise", "value": "N" * 22}, **extra,
    }


class ActionTagRunTests(base.TagServiceTests):
    async def asyncSetUp(self):
        await super().asyncSetUp()
        self.engine = recipe_engine.RecipeEngine(self.hass, self.storage, self.alarm)
        self.engine._active = True
        self.ran, self.answers = [], {}

        async def execute(actions, context=None):
            self.ran.append((copy.deepcopy(actions), context))
            results = [self.answers.get(item["entity_id"], {"ok": True}) for item in actions]
            return {"ok": all(item["ok"] for item in results), "results": results}

        self.engine.execute_recipe_actions = execute
        self.hass.data["home_alarm"]["recipe_engine"] = self.engine
        self.hass.config = SimpleNamespace(time_zone="UTC")
        self.events = []
        self.hass.bus.async_fire = lambda name, data: self.events.append((name, data))
        self.hass.states = SimpleNamespace(get=lambda _entity: None)
        self.storage.schedule_save = lambda **_: None

    def _tags(self, *rows):
        self.storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {})["action_tags"] = list(rows)

    def _scan(self, value=NIGHT, fmt="scanned_code_v1"):
        return self._resolve(value, fmt)

    async def _go(self, run_id="run-00000001", value=NIGHT, **options):
        return await self.service.run(
            "profile-1", "ha-user-1", run_id=run_id, credential_format="scanned_code_v1",
            value=value, **options)

    def _accept(self, action, request_id="command-1", user=None, device=None):
        accepted.remember_accepted_command(self.hass, {
            "request_id": request_id, "managed_device_id": device or self.record["device_id"],
        }, action, user or self.storage.data["users"][0])

    # ── What the app is told ──

    async def test_the_app_learns_what_the_tag_does_but_never_its_code(self):
        self._tags(tag())
        plan = self._scan()
        self.assertEqual({
            "schema_version": 1, "kind": "action", "tag_id": "night", "name": "Good night",
            "alarm_action": None, "alarm_already": False, "step_count": 1, "requires": "none",
            "confirm": False, "reason": None,
        }, plan)
        self._as_panel()
        self.assertEqual("identity", self._scan()["requires"])
        self._tags(tag(who="anyone"))
        self.assertEqual("none", self._scan()["requires"])
        # Choosing people means asking who it is.
        self._tags(tag(who="anyone", user_ids=["alice"]))
        self.assertEqual("identity", self._scan()["requires"])

    async def test_an_alarm_part_always_needs_the_alarms_own_check(self):
        self._as_panel()
        self.alarm._state, self.alarm._mode = "disarmed", None
        self._tags(tag(who="anyone", alarm_action="arm_home"))
        plan = self._scan()
        self.assertEqual(("alarm", "arm_home"), (plan["requires"], plan["alarm_action"]))
        for extra in ({}, {"authorization": {"method": "pin", "pin": "123456"}}, {"confirmed": True}):
            with self.subTest(extra=extra):
                result = await self._go(run_id=f"run-0000000{len(extra)}{len(str(extra))}", **extra)
                self.assertEqual("alarm_action_required", result["reason"])
        self.assertEqual(([], []), (self.ran, self.alarm.executions))

    async def test_the_steps_follow_an_accepted_command_once(self):
        self.alarm._state, self.alarm._mode = "disarmed", None
        self._tags(tag(alarm_action="arm_home"))
        self.assertEqual("alarm_action_required", (await self._go(command_id="command-1"))["reason"])
        self._accept("arm_home")
        self.alarm._state, self.alarm._mode = "arming", "armed_home"
        result = await self._go("run-00000002", command_id="command-1")
        self.assertEqual(("completed", "arm_home", 1), (
            result["status"], result["alarm_action"], result["steps_done"]))
        again = await self._go("run-00000003", command_id="command-1")
        self.assertEqual("alarm_action_required", again["reason"])
        self.assertEqual(1, len(self.ran))

    async def test_another_command_does_not_start_the_steps(self):
        self.alarm._state, self.alarm._mode = "disarmed", None
        self._tags(tag(alarm_action="arm_home"))
        self._accept("arm_away", "wrong-action")
        self._accept("arm_home", "other-device", device="someone-else")
        self._accept("arm_home", "too-old")
        self.hass.data["home_alarm"]["accepted_alarm_commands"]["too-old"]["at"] -= 61
        for number, command in enumerate(("wrong-action", "other-device", "too-old", "never-sent")):
            with self.subTest(command=command):
                result = await self._go(f"run-1000000{number}", command_id=command)
                self.assertEqual("alarm_action_required", result["reason"])
        self.assertEqual([], self.ran)

    async def test_a_real_command_is_what_lets_the_steps_follow(self):
        # Every path to the alarm ends here, and only an accepted one counts.
        source = (base.fixture.ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
        body = source[source.index("async def async_execute_authenticated_action"):]
        body = body[:body.index("async def _log_sos_audit_best_effort")]
        self.assertIn(
            "if accepted:\n                remember_accepted_command(self.hass, source_context, action, user)",
            body.replace("\r\n", "\n"))
        self.assertEqual(1, source.count("remember_accepted_command("))

    async def test_an_alarm_that_is_already_there_only_runs_the_steps(self):
        self._tags(tag(alarm_action="disarm"))
        self.alarm._state = "disarmed"
        plan = self._scan()
        self.assertEqual((None, True, "none"), (
            plan["alarm_action"], plan["alarm_already"], plan["requires"]))
        self.assertEqual("completed", (await self._go())["status"])

    async def test_switching_follows_the_alarm(self):
        switching = action_tags.inspect_action_tag(tag(alarm_action="switch", arm_action="arm_away"))
        self.assertEqual(("arm_away", False), action_tags.alarm_change(switching, "disarmed", None))
        for state in ("armed_away", "arming", "pending", "triggered"):
            self.assertEqual(("disarm", False), action_tags.alarm_change(switching, state, "armed_away"))
        arm = action_tags.inspect_action_tag(tag(alarm_action="arm_away"))
        self.assertEqual((None, True), action_tags.alarm_change(arm, "arming", "armed_away"))
        self.assertEqual(("arm_away", False), action_tags.alarm_change(arm, "arming", "armed_home"))
        self.assertEqual(("arm_away", False), action_tags.alarm_change(arm, "armed_home", "armed_home"))

    # ── Who ──

    async def test_a_panel_asks_who_unless_the_tag_is_for_anyone(self):
        self._as_panel()
        self._tags(tag())
        self.assertEqual("authorization_required", (await self._go())["reason"])
        wrong = await self._go("run-00000002", authorization={"method": "pin", "pin": "999999"})
        self.assertEqual("invalid_pin", wrong["reason"])
        right = await self._go("run-00000003", authorization={"method": "pin", "pin": "123456"})
        self.assertEqual("completed", right["status"])
        self.assertEqual("alice", self.activity[-1][0])
        self._tags(tag(who="anyone", cooldown_seconds=0))
        self.assertEqual("completed", (await self._go("run-00000004"))["status"])
        self.assertIsNone(self.activity[-1][0])

    async def test_only_the_chosen_people_and_devices(self):
        self._tags(tag(user_ids=["bob"]))
        self.assertEqual("tag_not_for_this_person", self._scan()["reason"])
        self.assertEqual("tag_not_for_this_person", (await self._go())["reason"])
        self._tags(tag(device_ids=["hall-tablet"]))
        self.assertEqual("tag_not_for_this_device", self._scan()["reason"])
        self.assertEqual("tag_not_for_this_device", (await self._go("run-00000002"))["reason"])
        self._as_panel()
        self._tags(tag(user_ids=["bob"]))
        # A panel can only tell once it knows who it is.
        self.assertIsNone(self._scan()["reason"])
        result = await self._go("run-00000003", authorization={"method": "pin", "pin": "123456"})
        self.assertEqual("tag_not_for_this_person", result["reason"])
        self.assertEqual([], self.ran)

    async def test_a_duress_pin_runs_the_tag_without_a_trace(self):
        self._as_panel()
        self.duress_pins["246810"] = {"profile": "duress"}
        self._tags(tag(user_ids=["alice"]))
        result = await self._go(authorization={"method": "pin", "pin": "246810"})
        self.assertEqual("completed", result["status"])
        self.assertEqual(1, len(self.alarm.executions))
        self.assertIsNone(self.activity[-1][0])
        self.assertEqual((None, None), (self.audit[-1]["user_id"], self.audit[-1]["user_name"]))
        text = json.dumps([
            result, self.activity, self.events, self.audit, self.storage.data["sensor_manager"]])
        self.assertNotIn("duress", text)

    async def test_the_credential_activity_lists_every_scan_once(self):
        self._tags(tag())
        await self._go()
        self.assertEqual(
            [("tag_run", "success", "action_tag", "night", "Good night", "alice")],
            [tuple(row[key] for key in (
                "action", "result", "credential_type", "credential_id", "credential_label", "user_id"))
             for row in self.audit])
        self._tags(tag(user_ids=["bob"], cooldown_seconds=0))
        await self._go("run-00000002")
        self.assertEqual(
            ("credential_identity_denied", "failure", "tag_not_for_this_person", "alice"),
            tuple(self.audit[-1][key] for key in ("action", "result", "reason", "user_id")))
        # The app asks to confirm first. That is no refusal.
        self._tags(tag(actions=[LOCK], cooldown_seconds=0))
        await self._go("run-00000003")
        self.assertEqual(2, len(self.audit))
        self.assertNotIn("N" * 22, json.dumps(self.audit))

    async def test_a_refusal_on_a_panel_names_nobody(self):
        self._as_panel()
        self._tags(tag(end_date="2020-01-01"))
        await self._go()
        self.assertEqual(("tag_expired", None), (self.audit[-1]["reason"], self.audit[-1]["user_name"]))

    # ── When ──

    async def test_limits_are_kept(self):
        today = self.engine.local_today()
        yesterday = (today - timedelta(days=1)).isoformat()
        other_day = recipe_engine.DAY_IDS[(today.weekday() + 3) % 7]
        self.alarm._state, self.alarm._mode = "disarmed", None
        for number, (change, reason) in enumerate((
            ({"enabled": False}, "tag_paused"),
            ({"end_date": yesterday}, "tag_expired"),
            ({"days": [other_day]}, "tag_outside_schedule"),
            ({"mode_filter": {"mode": "armed_away", "modes": []}}, "tag_wrong_mode"),
            ({"actions": []}, "tag_needs_attention"),
            ({"dependency_suspension": {"version": 1, "missing_target_ids": ["x"]}}, "tag_needs_attention"),
        )):
            with self.subTest(reason=reason):
                self._tags(tag(**change))
                self.assertEqual(reason, self._scan()["reason"])
                self.assertEqual(reason, (await self._go(f"run-2000000{number}"))["reason"])
        self._tags(tag(end_date=today.isoformat(), mode_filter={"mode": "disarmed", "modes": []}))
        self.assertIsNone(self._scan()["reason"])
        self.assertEqual([], self.ran)

    async def test_a_tap_that_reads_twice_runs_once(self):
        self._tags(tag())
        self.assertEqual("completed", (await self._go())["status"])
        self.assertEqual("tag_scanned_again", (await self._go("run-00000002"))["reason"])
        self.hass.data["home_alarm"]["action_tag_runs"]["night"]["at"] -= 4
        self.assertEqual("completed", (await self._go("run-00000003"))["status"])

    async def test_locks_and_scripts_ask_first(self):
        self._tags(tag(actions=[LOCK]))
        self.assertTrue(self._scan()["confirm"])
        self.assertEqual("confirmation_required", (await self._go())["reason"])
        self.assertEqual("completed", (await self._go("run-00000002", confirmed=True))["status"])
        cover = {**LIGHT, "entity_id": "cover.garage", "domain": "cover", "service": "open_cover"}
        garage = action_tags.inspect_action_tag(tag(actions=[cover]))
        for kind, expected in (("garage", True), ("blind", False), (None, False)):
            self.hass.states.get = lambda _entity, kind=kind: SimpleNamespace(attributes={"device_class": kind})
            self.assertEqual(expected, action_tags.needs_confirmation(self.hass, garage))

    async def test_a_change_during_the_pin_check_stops_the_tag(self):
        self._as_panel()
        self._tags(tag())
        check = self.alarm._authenticate_code

        async def slow(pin, action):
            self._tags(tag(actions=[LOCK]))
            return await check(pin, action)

        self.alarm._authenticate_code = slow
        result = await self._go(authorization={"method": "pin", "pin": "123456"})
        self.assertEqual("tag_changed", result["reason"])
        self.assertEqual([], self.ran)

    async def test_an_earlier_run_that_ends_during_the_pin_check_is_no_change(self):
        self._as_panel()
        self._tags(tag())
        check = self.alarm._authenticate_code

        async def slow(pin, action):
            await self.engine.async_record_action_tag_result("night", {"ok": True})
            return await check(pin, action)

        self.alarm._authenticate_code = slow
        result = await self._go(authorization={"method": "pin", "pin": "123456"})
        self.assertEqual("completed", result["status"], result)

    async def test_arming_does_not_confirm_opening_a_lock(self):
        self.alarm._state, self.alarm._mode = "armed_home", "armed_home"
        self._tags(tag(alarm_action="arm_home", actions=[LOCK]))
        self._accept("arm_home")
        result = await self._go(command_id="command-1")
        self.assertEqual("confirmation_required", result["reason"])
        self.assertEqual([], self.ran)
        self._accept("arm_home", "command-2")
        result = await self._go("run-00000002", command_id="command-2", confirmed=True)
        self.assertEqual("completed", result["status"], result)

    # ── The result ──

    async def test_a_step_that_fails_is_named(self):
        self._tags(tag(actions=[LIGHT, {**LIGHT, "entity_id": "light.kitchen"}]))
        self.answers["light.kitchen"] = {"ok": False, "error": "action_target_unavailable"}
        result = await self._go()
        self.assertEqual(("failed", "tag_steps_failed", 1), (
            result["status"], result["reason"], result["steps_done"]))
        self.assertEqual(
            [{"name": "light.kitchen", "error": "action_target_unavailable"}], result["steps_failed"])
        stored = links.records(self.storage)[0]
        self.assertEqual((False, 1, "Alice"), (
            stored["last_result"]["ok"], stored["last_result"]["failed"], stored["last_result"]["user_name"]))
        self.assertTrue(stored["last_run_at"])
        [(name, event)] = self.events
        self.assertEqual(("home_alarm_tag_run", "Good night", False), (name, event["name"], event["ok"]))
        self.assertEqual("failure", self.activity[-1][2])
        self.assertNotIn("N" * 22, json.dumps([result, self.events, self.activity]))

    async def test_steps_never_hold_up_the_alarm(self):
        self._tags(tag())
        free = []

        async def execute(actions, context=None):
            free.append(not self.protocol._command_lock.locked())
            return {"ok": True, "results": [{"ok": True}]}

        self.engine.execute_recipe_actions = execute
        self.assertEqual("completed", (await self._go())["status"])
        self.assertEqual([True], free)

    async def test_the_same_request_is_answered_again_but_runs_once(self):
        self._tags(tag(cooldown_seconds=0))
        first = await self._go()
        self.assertEqual(first, await self._go())
        self.assertEqual(1, len(self.ran))

    # ── A second set of actions ──

    async def _next(self, number, **options):
        self.hass.data["home_alarm"].get("action_tag_runs", {}).get("night", {})["at"] = -1e9
        result = await self._go(f"run-{number:08}", **options)
        self.assertEqual("completed", result["status"], result)
        return [item["entity_id"] for item in self.ran[-1][0]]

    async def test_every_other_scan_does_the_other_thing(self):
        on = {**LIGHT, "service": "turn_on", "entity_id": "light.stairs"}
        self._tags(tag(second_actions=[on, on]))
        self.assertEqual(1, self._scan()["step_count"])
        await self._go()
        self.assertEqual("light.hall", self.ran[-1][0][0]["entity_id"])
        self.assertEqual(2, self._scan()["step_count"])
        self.assertEqual(["light.stairs", "light.stairs"], await self._next(2))
        self.assertEqual(["light.hall"], await self._next(3))
        # Also after a restart.
        self.hass.data["home_alarm"]["action_tag_runs"].clear()
        await self._go("run-00000004")
        self.assertEqual("light.stairs", self.ran[-1][0][0]["entity_id"])

    async def test_when_nothing_worked_the_next_scan_tries_again(self):
        on = {**LIGHT, "entity_id": "light.stairs"}
        self._tags(tag(second_actions=[on]))
        self.answers["light.hall"] = {"ok": False}
        self.assertEqual("failed", (await self._go())["status"])
        self.answers.clear()
        self.assertEqual(["light.hall"], await self._next(2))
        self.assertEqual(["light.stairs"], await self._next(3))

    async def test_adding_the_second_actions_later_starts_with_the_first(self):
        self._tags(tag())
        await self._go()
        self._tags(tag(second_actions=[LIGHT, LIGHT]))
        self.assertEqual(1, self._scan()["step_count"])

    async def test_a_switching_tag_does_the_other_thing_when_it_disarms(self):
        on = {**LIGHT, "entity_id": "light.stairs"}
        self._tags(tag(alarm_action="switch", arm_action="arm_night", second_actions=[on]))
        for number, (state, action, light) in enumerate((
            ("disarmed", "arm_night", "light.hall"), ("armed_night", "disarm", "light.stairs"),
            ("armed_night", "disarm", "light.stairs"),
        ), 1):
            self.alarm._state = state
            self._accept(action, f"command-{number}")
            result = await self._go(f"run-{number:08}", command_id=f"command-{number}")
            self.assertEqual("completed", result["status"], result)
            self.assertEqual(light, self.ran[-1][0][0]["entity_id"])

    async def test_a_lock_in_either_set_asks_first(self):
        self._tags(tag(second_actions=[LOCK]))
        self.assertTrue(self._scan()["confirm"])
        self.assertEqual("confirmation_required", (await self._go())["reason"])

    # ── Alerts ──

    async def test_administrators_are_told_only_if_the_tag_says_so(self):
        told, tasks = [], []

        async def notice(*names):
            told.append(names)

        self.hass.async_create_task = lambda coro: tasks.append(asyncio.ensure_future(coro))
        self.hass.data["home_alarm"]["notification_manager"] = SimpleNamespace(
            async_send_tag_used_notice=notice)
        self._tags(tag())
        await self._go()
        self.assertEqual([], tasks)
        self._tags(tag(notify_admins=True, cooldown_seconds=0))
        await self._go("run-00000002")
        await asyncio.gather(*tasks)
        self.assertEqual([("Good night", "Alice", self.record.get("device_name"))], told)

    # ── Home Assistant ──

    async def test_a_linked_home_assistant_tag_starts_its_automations_for_anyone(self):
        self._as_panel()
        self._tags(tag(name="Lights", actions=[], who="anyone",
                       link={"type": "home_assistant", "value": base.LIGHTS}))
        self.assertEqual(("action", "none"), (
            self._resolve(base.LIGHTS)["kind"], self._resolve(base.LIGHTS)["requires"]))
        result = await self._go(value=f"https://www.home-assistant.io/tag/{base.LIGHTS}")
        self.assertEqual("completed", result["status"])
        self.assertEqual([base.LIGHTS], [scan[0] for scan in self.scans])

    async def test_a_tag_can_also_start_home_assistant(self):
        self._tags(tag(start_home_assistant=True))
        # Home Assistant adds it with the first scan when no panel has yet.
        self.assertEqual([], (await self._go())["steps_failed"])
        self.assertEqual(["rubise-night"], [scan[0] for scan in self.scans])
        with patch.object(action_tag_runner, "report_scan", AsyncMock(side_effect=RuntimeError)):
            self.hass.data["home_alarm"]["action_tag_runs"].clear()
            failed = await self._go("run-00000002")
        self.assertEqual("tag_not_in_home_assistant", failed["steps_failed"][0]["error"])
        self.assertEqual(2, len(self.ran))

    async def test_a_tag_deleted_in_home_assistant_does_not_come_back(self):
        self._tags(tag(link={"type": "home_assistant", "value": "gone"}))
        result = await action_tag_runner.run(
            self.hass, self.storage, action_tags.records(self.storage)[0] | {
                "start_home_assistant": False, "second_actions": [], "notify_admins": False},
            second=False, user=None, alarm_action=None, place=None, history={})
        self.assertEqual("tag_not_in_home_assistant", result["failed"][0]["error"])
        self.assertEqual([], self.scans)

    async def test_the_panel_hears_which_tags_home_assistant_does_not_list(self):
        self._tags(tag(start_home_assistant=True), tag(id="plain"))
        expected = {"tag_id": "rubise-night", "name": "Good night", "exists": False}
        self.assertEqual([expected], action_tags.missing_home_assistant_tags(self.hass, self.storage))
        self.ha_tags["rubise-night"] = None  # A scan added it, without a name.
        self.assertEqual(
            [{**expected, "exists": True}], action_tags.missing_home_assistant_tags(self.hass, self.storage))
        self.ha_tags["rubise-night"] = "My name for it"
        self.assertEqual([], action_tags.missing_home_assistant_tags(self.hass, self.storage))

    async def test_a_personal_tag_is_never_an_action_tag(self):
        self.owners[PRINTED] = ("bob", True)
        self._tags(tag(link={"type": "scan", "value": links.scan_hash(
            self.storage, "scanned_code_v1", PRINTED)}))
        self.assertEqual("personal", self._scan(PRINTED)["kind"])
        self.assertEqual([], self.ran)


# The scans of personal and Home Assistant tags are tested where they belong.
for _name in dir(base.TagServiceTests):
    if _name.startswith("test_") and _name not in ActionTagRunTests.__dict__:
        setattr(ActionTagRunTests, _name, None)


class ActionTagRecordTests(unittest.TestCase):
    def setUp(self):
        self.storage = SimpleNamespace(
            data={"sensor_manager": {"recipes": {}}},
            find_credential_identity_by_alias=lambda _kind, _format, value, _norm: (
                ({"id": "bob"}, {"credential_id": "c"}, {}) if value == "BOBS-CODE" else (None, None, None)),
            find_inactive_credential_by_alias=lambda *_: None,
            find_other_tag_uid_owner=lambda *_, **__: None,
            credential_value_hash=lambda *parts: repr(parts),
        )
        use_tag_registry(self, {"kitchen": None})
        self.engine = SimpleNamespace(
            _hass=SimpleNamespace(data={}),
            local_today=lambda: datetime.now(timezone.utc).date(),
        )

    def _save(self, record_id="night", record=None, **data):
        record = tag(**(record or {}))
        record.pop("link")
        return mutations.apply_recipe_mutation(self.storage, {
            "collection": "action_tags", "action": "upsert", "id": record_id, "record": record, **data,
        }, engine=self.engine)["record"]

    def test_a_new_tag_gets_its_own_code_and_keeps_it(self):
        first = self._save()
        self.assertEqual("rubise", first["link"]["type"])
        self.assertRegex(links.label_url(first), r"^https://rubise\.eu/t#[A-Za-z0-9_-]{22}$")
        changed = self._save(record={"name": "Night"}, expected_revision=1)
        self.assertEqual((first["link"], 2), (changed["link"], changed["revision"]))
        replaced = self._save(link={"type": "rubise"}, expected_revision=2)
        self.assertNotEqual(first["link"], replaced["link"])

    def test_the_record_itself_cannot_choose_its_code(self):
        record = tag(link={"type": "rubise", "value": "chosen"})
        saved = mutations.apply_recipe_mutation(self.storage, {
            "collection": "action_tags", "action": "upsert", "id": "night", "record": record,
        }, engine=self.engine)["record"]
        self.assertNotEqual("chosen", saved["link"]["value"])

    def test_what_a_tag_can_be_linked_to(self):
        scan = {"type": "scan", "credential_format": "scanned_code_v1", "credential_value": PRINTED}
        self.assertEqual("scan", self._save(link=scan)["link"]["type"])
        self.assertNotIn(f"'{PRINTED}'", links.records(self.storage)[0]["name"])
        self.assertEqual({"type": "home_assistant", "value": "kitchen"}, self._save(
            "kitchen", link={**scan, "credential_value": "https://www.home-assistant.io/tag/kitchen"})["link"])
        for link, error in (
            (scan, "tag_already_used"),
            ({"type": "home_assistant", "tag_id": "kitchen"}, "tag_already_used"),
            ({"type": "home_assistant", "tag_id": "unknown"}, "tag_not_in_home_assistant"),
            ({**scan, "credential_value": "BOBS-CODE"}, "tag_is_personal"),
            ({**scan, "credential_value": " "}, "invalid_tag_link"),
            ({"type": "other"}, "invalid_tag_link"),
            ("text", "invalid_tag_link"),
        ):
            with self.subTest(error=error, link=link), self.assertRaisesRegex(ValueError, error):
                self._save("third", link=link)
        self.assertEqual(2, len(links.records(self.storage)))

    def test_registering_a_personal_tag_notices_an_action_tag(self):
        scan = {"type": "scan", "credential_format": "scanned_code_v1", "credential_value": PRINTED}
        self._save(link=scan)
        self._save("kitchen", link={"type": "home_assistant", "tag_id": "kitchen"})
        own = self._save("own")
        used = lambda kind, fmt, value: links.used_by_action_tag(
            self.storage, kind, fmt, repr((kind, fmt, value, "raw")), "raw")
        self.assertTrue(used("external_uid", "external_uid", PRINTED))
        self.assertTrue(used("home_assistant_tag", "ha_tag_id", "kitchen"))
        self.assertTrue(used("external_uid", "external_uid", links.label_url(own)))
        self.assertFalse(used("external_uid", "external_uid", "another"))

    def test_the_code_is_never_shown(self):
        saved = self._save()
        view = action_tags.project_action_tag(saved)
        self.assertEqual({"type": "rubise"}, view["link"])
        self.assertNotIn(saved["link"]["value"], json.dumps(view))
        self.assertEqual("ready", view["status"])

    def test_bad_records_are_refused(self):
        alarm = {**LIGHT, "entity_id": "alarm_control_panel.home_alarm",
                 "domain": "alarm_control_panel", "service": "alarm_disarm"}
        for change, error in (
            ({"name": " "}, "invalid_name"),
            ({"actions": []}, "action_required"),
            ({"actions": [alarm]}, "alarm_step_not_allowed"),
            ({"alarm_action": "trigger"}, "invalid_alarm_action"),
            ({"alarm_action": "switch"}, "invalid_alarm_action"),
            ({"alarm_action": "switch", "arm_action": "disarm"}, "invalid_alarm_action"),
            ({"who": "everyone"}, "invalid_who"),
            ({"user_ids": "alice"}, "invalid_people"),
            ({"device_ids": [1]}, "invalid_devices"),
            ({"days": []}, "days_required"),
            ({"end_date": "soon"}, "invalid_end_date"),
            ({"time_window": {"start": "08:00"}}, "invalid_time_window"),
            ({"cooldown_seconds": -1}, "invalid_cooldown_seconds"),
            ({"start_home_assistant": "yes"}, "start_home_assistant_must_be_boolean"),
            ({"notify_admins": 1}, "notify_admins_must_be_boolean"),
            ({"reader_ids": "hall"}, "invalid_readers"),
            ({"second_actions": [alarm]}, "alarm_step_not_allowed"),
            ({"second_actions": [LIGHT], "alarm_action": "arm_night"}, "second_actions_not_available"),
        ):
            with self.subTest(change=change), self.assertRaisesRegex(ValueError, error):
                self._save(record=change)

    def test_ready_made_tags_use_the_devices_this_home_has(self):
        self.assertEqual(
            ["good_night", "leaving", "home"],
            [start["id"] for start in action_tags.ready_made(SimpleNamespace(), self.storage)])

        def state(entity_id, features=0, **attributes):
            return SimpleNamespace(
                entity_id=entity_id, state="off",
                attributes={"friendly_name": entity_id, "supported_features": features, **attributes})

        found = {item.entity_id: item for item in (
            state("light.hall"), state("light.unused"), state("light.off_limits"),
            state("cover.garage", 3, device_class="garage"), state("cover.blind", 3, device_class="blind"),
            state("lock.front"))}
        hass = SimpleNamespace(states=SimpleNamespace(get=found.get, async_all=lambda *_: list(found.values())))
        self.storage.data["device_capability_registry"] = {"registered_targets": {
            entity.replace(".", "_"): {
                "id": entity.replace(".", "_"), "entity_id": entity, "name": entity,
                "enabled": entity != "light.off_limits",
            } for entity in found if entity != "light.unused"}}
        # The same light can be registered twice.
        self.storage.data["device_capability_registry"]["registered_targets"]["again"] = {
            "id": "again", "entity_id": "light.hall", "name": "Hall", "enabled": True}
        starts = {start["id"]: start["record"] for start in action_tags.ready_made(hass, self.storage)}
        steps = lambda key, field="actions": [
            (item["entity_id"], item["service"]) for item in starts[key][field]]
        self.assertEqual([("light.hall", "turn_off")], steps("good_night"))
        self.assertEqual([("light.hall", "turn_off")], steps("lights"))
        self.assertEqual([("light.hall", "turn_on")], steps("lights", "second_actions"))
        self.assertEqual([("cover.garage", "open_cover")], steps("garage"))
        self.assertEqual([("cover.garage", "close_cover")], steps("garage", "second_actions"))
        self.assertEqual("identity", starts["garage"]["who"])
        # Each of them can be saved as it is.
        for key, record in starts.items():
            with self.subTest(key=key):
                self._save(key, record={"name": key, **record})

    def test_only_a_rubise_label_holds_a_rubise_code(self):
        code = "N" * 22
        self.assertEqual(code, links.rubise_code(f"https://rubise.eu/t#{code}"))
        for value in (
            code, f"http://rubise.eu/t#{code}", f"https://rubise.eu.evil.com/t#{code}",
            f"https://a@rubise.eu/t#{code}", f"https://rubise.eu/x#{code}", f"https://rubise.eu/t#{code}x",
            f"https://rubise.eu/t?a=1#{code}", "https://[broken",
        ):
            self.assertIsNone(links.rubise_code(value), value)

    def test_each_home_assistant_tag_has_one_use(self):
        self._save("kitchen", link={"type": "home_assistant", "tag_id": "kitchen"})
        # One without content, which goes by the number of its chip.
        self.storage.find_credential_identity_by_alias = lambda _kind, _format, value, _norm: (
            ({"id": "bob"}, {"credential_id": "c"}, {}) if value == "04A1B2C3" else (None, None, None))
        use_tag_registry(self, {"kitchen": None, "free": None, "04-A1-B2-C3": None})
        hass = SimpleNamespace(
            data={},
            states=SimpleNamespace(get=lambda _entity: None, async_all=lambda *_: []))
        rows = action_tags.editor_options(hass, self.storage)["home_assistant_tags"]
        self.assertEqual(
            {"kitchen": "action", "free": None, "04-A1-B2-C3": "personal"},
            {row["tag_id"]: row["used_as"] for row in rows})
        # RUBISE's own entries aren't offered, and don't take the others' places.
        use_tag_registry(self, dict.fromkeys([*(f"rubise-{number}" for number in range(250)), "last"]))
        rows = action_tags.editor_options(hass, self.storage)["home_assistant_tags"]
        self.assertEqual(["last"], [row["tag_id"] for row in rows])


if __name__ == "__main__":
    unittest.main()
