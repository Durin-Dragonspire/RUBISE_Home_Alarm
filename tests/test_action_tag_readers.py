"""Action tags at ESPHome, MQTT and Home Assistant readers, through the real manager."""
from __future__ import annotations

import asyncio
import copy
import importlib
import json
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from tests import test_recipe_engine_schedules as recipes  # first: it sets up Home Assistant
from tests import test_credential_reader_policy as base
from tests.tag_registry import use_tag_registry

_PACKAGE = base.module.__name__.rsplit(".", 1)[0]
base.module.sys = __import__("sys")
base.module.sys.modules[f"{_PACKAGE}.recipe_engine"] = recipes.recipe_engine
readers = importlib.import_module(f"{_PACKAGE}.action_tag_readers")
links = importlib.import_module(f"{_PACKAGE}.action_tag_links")

LIGHT = {"type": "service", "entity_id": "light.hall", "domain": "light", "service": "turn_off", "params": {}}
LOCK = {**LIGHT, "entity_id": "lock.front", "domain": "lock", "service": "unlock"}
WALL_UID = "04DEADBEEF1122"
CODE = "N" * 22
DIRECT = {"behavior": "direct_action", "trust_level": "trusted_direct_action"}


def sticker(url: str, *, app_record=True) -> str:
    """What a RUBISE sticker holds: its link, and which app opens it."""
    body = b"\x04" + url.removeprefix("https://").encode()
    data = bytes([0xD1 if not app_record else 0x91, 1, len(body)]) + b"U" + body
    if app_record:
        name = b"eu.rubise.homealarm"
        data += bytes([0x54, 15, len(name)]) + b"android.com:pkg" + name
    return data.hex()


class ActionTagReaderTests(base.ReaderPolicyTests):
    for _name in [name for name in dir(base.ReaderPolicyTests) if name.startswith("test_")]:
        locals()[_name] = None
    del _name

    def setUp(self):
        self.ha_tags = {}
        use_tag_registry(self, self.ha_tags)

    def build(self, *tags, **options):
        super().build(**{"state": "disarmed", **options})
        self.ran, self.told = [], []

        async def execute(actions, context=None):
            self.ran.append([item["entity_id"] for item in actions])
            return {"ok": True, "results": [{"ok": True} for _ in actions]}

        engine = recipes.recipe_engine.RecipeEngine(self.hass, self.storage, self.alarm)
        engine._active = True
        engine.execute_recipe_actions = execute
        engine._persist_schedule_result_best_effort = AsyncMock()
        self.hass.data["home_alarm"].update(recipe_engine=engine, alarm_entity=self.alarm)
        self.hass.data["home_alarm"].pop("action_tag_runs", None)
        self.hass.config = SimpleNamespace(time_zone="UTC")
        self.hass.states = SimpleNamespace(get=lambda _entity: None)
        self.hass.async_create_task = asyncio.ensure_future
        self.events = []
        fire = self.hass.bus.async_fire
        self.hass.bus.async_fire = lambda name, data=None, **kw: (
            self.events.append((name, data)), fire(name, data))
        self.storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {})["action_tags"] = [
            {
                "id": "night", "name": "Good night", "actions": [LIGHT], "who": "anyone",
                "reader_ids": ["reader_1"], "cooldown_seconds": 0,
                "link": {"type": "scan", "value": links.scan_hash(self.storage, "nfc_uid_v1", WALL_UID)},
                **item,
            } for item in (tags or ({},))
        ]
        self.feedback = []
        send = self.manager._send_reader_feedback

        async def feedback(presentation, **values):
            self.feedback.append((values["result"], values["reason"]))
            return await send(presentation, **values)

        self.manager._send_reader_feedback = feedback

    async def wall(self, uid=WALL_UID, scan_id="wall", **payload):
        with patch.object(base, "UID", uid):
            await self.manager._handle_keypad_intent(SimpleNamespace(context=None, data={
                "managed_id": base.PANEL, "esphome_node_name": "panel",
                "payload": {"intent": "rfid_tag", "tag_uid": uid, "reader_type": "rc522",
                            "event_id": scan_id, **payload},
            }))
        await self.settle()

    async def person(self, kind="tag", scan_id="person"):
        await self.scan(kind, scan_id=scan_id)
        await self.settle()

    async def settle(self):
        for _ in range(10):
            await asyncio.sleep(0)

    async def test_an_open_tag_runs_at_a_chosen_reader(self):
        self.build()
        await self.wall()
        self.assertEqual([["light.hall"]], self.ran)
        self.assertEqual(("accepted", "tag_run"), self.feedback[-1])
        event = dict(self.events)["home_alarm_tag_run"]
        self.assertEqual(("Good night", "Hall", None), (
            event["name"], event["device_name"], event["user_name"]))
        self.assertEqual("disarmed", self.alarm._state)
        self.assertNotIn(WALL_UID, json.dumps([self.events, self.storage.get_credential_audit_log()], default=str))

    async def test_the_credential_activity_lists_the_tag_without_its_code(self):
        self.build({"alarm_action": "arm_home"})
        await self.wall()
        await self.person()
        row = [item for item in self.storage.get_credential_audit_log() if item["action"] == "tag_run"][-1]
        self.assertEqual(
            ("action_tag", "night", "Good night", "reader_1", "Ana", "success"),
            tuple(row[key] for key in (
                "credential_type", "credential_id", "credential_label", "reader_id", "user_name", "result")))
        self.build({"days": ["mon"], "end_date": "2020-01-01"})
        await self.wall()
        row = self.storage.get_credential_identity_registry()["recent_scans"][-1]
        self.assertEqual(
            ("credential_identity_denied", "action_tag", "Good night", "failure"),
            tuple(row[key] for key in ("action", "credential_type", "credential_label", "result")))
        self.assertNotIn(WALL_UID, json.dumps(self.storage.get_credential_audit_log()))

    async def test_a_scan_test_names_the_tag_and_runs_nothing(self):
        for change, reason in (
            ({}, None), ({"reader_ids": []}, "tag_not_for_this_reader"), ({"end_date": "2020-01-01"}, "tag_expired"),
        ):
            with self.subTest(change=change):
                self.build({"alarm_action": "arm_home", **change})
                test_id = (await self.manager.async_start_scan_test("reader_1"))["test_id"]
                await self.wall()
                shown = self.manager.scan_test_state(test_id)["results"][0]
                self.assertEqual(
                    (True, reason is None, reason, "action_tag", "Good night", None),
                    tuple(shown[key] for key in (
                        "recognized", "allowed", "reason", "credential_type", "credential_label", "user_name")))
                self.assertEqual(([], {}, "disarmed"), (
                    self.ran, self.manager._waiting_action_tags, self.alarm._state))

    async def test_the_guided_test_gets_the_tags_name(self):
        self.build()
        seen = AsyncMock(return_value=True)
        self.hass.data["home_alarm"]["guided_test_manager"] = SimpleNamespace(
            active_session={}, observe_credential=seen, blocks_live_alarm_actions=lambda: False)
        self.hass.data["home_alarm"]["guided_test_manager"].active_session = {"status": "active"}
        await self.wall()
        self.assertEqual("Good night", seen.await_args.kwargs["action_tag"]["name"])
        self.assertEqual([], self.ran)

    async def test_a_reader_nobody_chose_treats_it_as_unknown(self):
        for chosen in ([], ["another"]):
            self.build({"reader_ids": chosen})
            await self.wall()
            self.assertEqual([], self.ran)
            self.assertEqual({}, self.manager._waiting_action_tags)

    async def test_the_alarm_waits_for_the_persons_own_tag_or_finger(self):
        for kind in ("tag", "fingerprint"):
            for behavior, extra in (
                ({}, {}), (DIRECT, {"security_capability": "direct_action", "direct_action": "arm_away"}),
            ):
                with self.subTest(kind=kind, behavior=behavior):
                    self.build({"alarm_action": "switch", "arm_action": "arm_home"},
                               policy=behavior, state="armed_home", **extra)
                    await self.wall()
                    self.assertEqual("armed_home", self.alarm._state)
                    self.assertEqual([], self.ran)
                    self.assertEqual(("pin_required", "personal_tag_required"), self.feedback[-1])
                    await self.person(kind)
                    self.assertEqual("disarmed", self.alarm._state)
                    self.assertEqual([["light.hall"]], self.ran)
                    self.assertEqual("Ana", dict(self.events)["home_alarm_tag_run"]["user_name"])
                    # Used up: the next personal scan does only its own thing.
                    await self.person(kind, "again")
                    self.assertEqual(1, len(self.ran))

    async def test_two_wall_tags_never_make_a_person(self):
        self.build({"alarm_action": "disarm"}, state="armed_home")
        for number in range(3):
            await self.wall(scan_id=f"wall-{number}")
        self.assertEqual("armed_home", self.alarm._state)
        self.assertEqual([], self.ran)

    async def test_locks_and_asking_tags_need_a_person_too(self):
        for change in ({"actions": [LOCK]}, {"second_actions": [LOCK]}, {"who": "identity"}, {"user_ids": ["ana"]}):
            with self.subTest(change=change):
                self.build(change)
                await self.wall()
                self.assertEqual([], self.ran)
                await self.person()
                self.assertEqual(1, len(self.ran))

    async def test_who_may_not_use_it(self):
        self.build({"user_ids": ["bob"]})
        await self.wall()
        await self.person()
        self.assertEqual(("rejected", "tag_not_for_this_person"), self.feedback[-1])
        self.assertEqual([], self.ran)

    async def test_the_readers_own_rules_still_hold(self):
        for options, reason in (
            ({"allowed_user_roles": ["admin"]}, "role_not_allowed_for_reader"),
            ({"policy": {"additional_verification": "credential_then_pin"}}, "credential_then_pin"),
            # Not a green light: the tag did nothing.
            ({"policy": {"behavior": "identify_only"}}, "reader_identify_only"),
        ):
            with self.subTest(reason=reason):
                self.build({"alarm_action": "disarm"}, state="armed_home", **options)
                await self.wall()
                await self.person()
                self.assertEqual(("rejected", reason), self.feedback[-1])
                self.assertEqual(("armed_home", []), (self.alarm._state, self.ran))
        self.build(enabled=False)
        await self.wall()
        self.assertEqual([], self.ran)

    async def test_the_wait_ends(self):
        def later():
            self.manager._waiting_action_tags["reader_1"]["until"] = 0

        def alarm_changed():
            self.alarm._state = "triggered"

        def edited():
            self.storage.data["sensor_manager"]["recipes"]["action_tags"][0]["name"] = "Other"

        for change in (later, alarm_changed, edited):
            with self.subTest(change=change.__name__):
                self.build({"who": "identity"})
                await self.wall()
                change()
                await self.person()
                self.assertEqual([], self.ran)
                self.assertEqual({}, self.manager._waiting_action_tags)
        self.build({"who": "identity"})
        await self.wall()
        await self.wall("04FFFFFFFFFFFF", "unknown")
        await self.person()
        self.assertEqual([], self.ran)

    async def test_a_scan_at_another_reader_does_not_end_the_wait(self):
        self.build({"who": "identity"})
        await self.wall()
        self.assertFalse(await readers.handle_scan(self.manager, {
            "reader": {"reader_id": "reader_2", "source_type": "mqtt"}, "value": "other"}))
        await self.person()
        self.assertEqual([["light.hall"]], self.ran)

    async def test_an_earlier_run_that_ends_meanwhile_is_no_change(self):
        for change in ({"who": "identity"}, {"alarm_action": "disarm"}):
            with self.subTest(change=change):
                self.build(change, state="armed_home")
                await self.wall()
                self.storage.data["sensor_manager"]["recipes"]["action_tags"][0].update(
                    last_run_at="2026-12-30T10:00:00+00:00", last_result={"ok": True})
                await self.person()
                self.assertEqual([["light.hall"]], self.ran)

    async def test_schedule_and_pause_apply(self):
        self.build({"enabled": False})
        await self.wall()
        self.assertEqual(("rejected", "tag_paused"), self.feedback[-1])
        self.build({"cooldown_seconds": 60})
        await self.wall()
        await self.wall(scan_id="twice")
        self.assertEqual(("rejected", "tag_scanned_again"), self.feedback[-1])
        self.assertEqual(1, len(self.ran))

    async def test_a_keypad_waiting_for_a_person_ignores_it(self):
        self.build()
        await self.wall(requested_action="disarm", pending_action_id="pending-1")
        self.assertEqual([], self.ran)

    async def test_a_sticker_that_runs_actions_never_becomes_a_person(self):
        # This reader registers the chip, but the sticker's link says what it is.
        self.build({"link": {"type": "rubise", "value": CODE}})
        started = await self.manager.async_start_tag_enrollment(
            user_id="ana", initiated_by="Admin", expected_reader_id="reader_1",
            expected_source_type="esphome", expected_alias_kind="hardware_uid",
            expected_alias_format="rfid_uid", expected_normalization="upper_hex")
        before = len(self.identities())
        for scan_id in ("first", "second"):
            self.manager._enrollment_scan_debounce.clear()
            await self.wall("04AAAAAAAAAA11", scan_id, ndef_hex=sticker(links.LABEL_URL + CODE), ndef_record_count=2)
        runtime = self.storage.get_credential_runtime()
        self.assertTrue(started["enrollment_id"])
        self.assertEqual(
            ("failed", "credential_used_by_action_tag", "night"),
            (runtime["state"], runtime["last_error"], runtime["last_error_tag_id"]))
        self.assertEqual(before, len(self.identities()))
        with self.assertRaisesRegex(ValueError, "credential_used_by_action_tag"):
            self.storage.add_credential_alias(
                self.identities()[0]["credential_id"], kind="external_uid", value_format="external_uid",
                value=links.LABEL_URL + CODE)

    async def test_a_personal_tag_stays_personal(self):
        self.build({"link": {"type": "scan", "value": "x"}})
        row = self.storage.data["sensor_manager"]["recipes"]["action_tags"][0]
        row["link"]["value"] = links.scan_hash(self.storage, "nfc_uid_v1", base.UID)
        await self.person()
        self.assertEqual([], self.ran)

    async def test_what_a_sticker_holds(self):
        url = links.LABEL_URL + CODE
        for app_record in (True, False):
            self.assertEqual([url], readers.ndef_links(sticker(url, app_record=app_record)))
        for broken in ("", None, "zz", "d1", "d10155", sticker(url)[:40], "ff" * 20):
            self.assertEqual([], readers.ndef_links(broken))
        self.build({"link": {"type": "rubise", "value": CODE}})
        await self.wall(
            reader_type="pn532", scan_contract_version=2, scan_nonce="nonce-1", ndef_status="read",
            ndef_hex=sticker(url), ndef_record_count=2)
        self.assertEqual([["light.hall"]], self.ran)

    async def test_mqtt_and_home_assistant_readers(self):
        for source, message in (("mqtt", "wall-code"), ("mqtt", WALL_UID)):
            with self.subTest(source=source, message=message):
                fmt = "nfc_uid_v1" if message == WALL_UID else "scanned_code_v1"
                self.build(source_type=source, source_binding={"topic": "door/tag"},
                           capabilities={"accepted_formats": ["external_uid"]})
                self.storage.data["sensor_manager"]["recipes"]["action_tags"][0]["link"]["value"] = (
                    links.scan_hash(self.storage, fmt, message))
                await self.manager.async_handle_mqtt_tag_scan(
                    self.storage.find_credential_reader("reader_1"),
                    SimpleNamespace(retain=False, payload=message, topic="door/tag"))
                await self.settle()
                self.assertEqual([["light.hall"]], self.ran)
        self.build({"link": {"type": "home_assistant", "value": "kitchen"}},
                   source_type="home_assistant_tag",
                   source_binding={"device_id": "ha_reader", "normalization": "raw"})
        self.ha_tags["kitchen"] = None
        with patch.object(readers.action_tag_runner, "report_scan", AsyncMock()) as report:
            await self.manager._handle_tag_scanned(SimpleNamespace(
                context=None, data={"tag_id": "kitchen", "device_id": "ha_reader"}))
            await self.settle()
            # Home Assistant has already started its own automations.
            report.assert_not_awaited()
        self.assertEqual([["light.hall"]], self.ran)

    def test_only_readers_on_a_wall_are_offered(self):
        self.build()
        tags_module = importlib.import_module(f"{_PACKAGE}.action_tags")
        reader = copy.deepcopy(self.storage.find_credential_reader("reader_1"))
        for number, change in enumerate((
            {"source_type": "companion_app"}, {"enabled": False, "lifecycle_state": "disabled"},
        )):
            self.storage.data["credential_identity"]["readers"].append(
                {**reader, "reader_id": f"other_{number}", **change})
        self.assertEqual(
            ["ha_tag_default", "reader_1"],
            sorted(item["id"] for item in tags_module.editor_options(self.hass, self.storage)["readers"]))


if __name__ == "__main__":
    base.unittest.main()
