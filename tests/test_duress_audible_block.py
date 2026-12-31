"""Automations cannot make a silent duress incident loud."""
from __future__ import annotations

import asyncio
import copy
import importlib
import json
import types
import unittest
from pathlib import Path

import test_recipe_engine_schedules as schedule_tests

recipe_engine = schedule_tests.recipe_engine
ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SETTING = "block_audible_during_duress"
INCIDENT_REFERENCE_KEYS = {"incident_id", "alarm_incident_id", "sos_incident_id"}


def service(entity_id, name="turn_on", *, domain=None, **params):
    return {
        "type": "service",
        "entity_id": entity_id,
        "domain": domain or entity_id.split(".", 1)[0],
        "service": name,
        "params": params,
        "advanced_manual": True,
        "risk_acknowledged": True,
    }


SIREN = service("siren.hall")
LIGHT = service("light.hall")
DURESS = {
    "sos_active": True, "sos_profile": "duress", "sos_behavior": "silent_duress",
    "sos_incident_id": "sos_duress",
}
ORDINARY_SOS = {
    "sos_active": True, "sos_profile": "sos", "sos_behavior": "loud_panic",
    "sos_incident_id": "sos_plain",
}


class Services:
    def __init__(self, on_call=None):
        self.calls = []
        self.on_call = on_call

    async def async_call(self, domain, name, data, **_kwargs):
        self.calls.append(f"{domain}.{name}:{data['entity_id']}")
        if self.on_call:
            self.on_call()

    @property
    def targets(self):
        return [call.split(":", 1)[1] for call in self.calls]


class Storage:
    def __init__(self, runtime=None, sos=None, reactions=(), targets=None):
        self.audit = []
        self.data = {
            "security": {"sos": dict(sos or {})},
            "security_runtime": dict(runtime or {}),
            "sensor_manager": {"recipes": {"alarm_reactions": list(reactions)}},
            "device_capability_registry": {
                "registered_targets": targets or {}, "overrides": {},
            },
        }

    async def log_sos_audit(self, action, result="success", *, details=None, extra=None, defer_save=False):
        self.audit.append({"action": action, "result": result, **(extra or {})})

    def schedule_save(self, **_kwargs):
        return None


def make_engine(storage, *, alarm_state="disarmed", states=None, on_call=None):
    services = Services(on_call)
    states = states or {}
    hass = types.SimpleNamespace(
        config=types.SimpleNamespace(time_zone="UTC"),
        services=services,
        states=types.SimpleNamespace(get=states.get),
        bus=types.SimpleNamespace(async_fire=lambda *_args, **_kwargs: None),
    )
    engine = recipe_engine.RecipeEngine(
        hass, storage, types.SimpleNamespace(_state=alarm_state, _mode=None),
    )
    engine._active = True
    return engine, services


def reaction(*actions, trigger="sos_triggered", **extra):
    return {
        "id": "reaction", "label": "Reaction", "enabled": True,
        "trigger_states": [trigger], "actions": list(actions), **extra,
    }


def run(engine, actions, reason="alarm_reaction", trigger="sos_triggered"):
    return asyncio.run(engine.execute_actions(
        actions, context={"reason": reason, "trigger": trigger, "reaction_id": "reaction"},
    ))


class DuressBlockTests(unittest.TestCase):
    def test_siren_is_blocked_and_silent_step_still_runs(self):
        engine, services = make_engine(Storage(DURESS))
        run(engine, [SIREN, LIGHT])
        self.assertEqual(["light.hall"], services.targets)

    def test_block_is_on_for_an_existing_install_without_the_setting(self):
        storage = Storage(DURESS)
        before = copy.deepcopy(storage.data["security"]["sos"])
        engine, services = make_engine(storage)
        run(engine, [SIREN])
        self.assertEqual([], services.targets)
        self.assertEqual(before, storage.data["security"]["sos"])

    def test_malformed_setting_keeps_the_block_on(self):
        for value in ("false", 0, None, "off"):
            with self.subTest(value=value):
                engine, services = make_engine(Storage(DURESS, {SETTING: value}))
                run(engine, [SIREN])
                self.assertEqual([], services.targets)

    def test_turning_the_setting_off_lets_the_siren_run(self):
        engine, services = make_engine(Storage(DURESS, {SETTING: False}))
        run(engine, [SIREN])
        self.assertEqual(["siren.hall"], services.targets)

    def test_ordinary_sos_is_unaffected(self):
        storage = Storage(ORDINARY_SOS)
        engine, services = make_engine(storage)
        run(engine, [SIREN, LIGHT])
        self.assertEqual(["siren.hall", "light.hall"], services.targets)
        self.assertEqual([], storage.audit)

    def test_no_incident_is_unaffected(self):
        engine, services = make_engine(Storage())
        run(engine, [SIREN])
        self.assertEqual(["siren.hall"], services.targets)

    def test_cleared_duress_releases_the_block(self):
        storage = Storage({**DURESS, "sos_active": False})
        engine, services = make_engine(storage)
        run(engine, [SIREN])
        self.assertEqual(["siren.hall"], services.targets)

    def test_duress_starting_between_two_steps_blocks_the_later_siren(self):
        storage = Storage()
        engine, services = make_engine(
            storage, on_call=lambda: storage.data["security_runtime"].update(DURESS),
        )
        run(engine, [LIGHT, SIREN])
        self.assertEqual(["light.hall"], services.targets)

    def test_reaction_waiting_on_its_delay_when_duress_begins(self):
        record = reaction(SIREN, delay_seconds=1)
        storage = Storage(reactions=[record])
        engine, services = make_engine(storage)

        async def scenario():
            original_sleep = asyncio.sleep
            release = asyncio.Event()

            async def fake_sleep(seconds, *args):
                if seconds == 1:
                    await release.wait()
                else:
                    await original_sleep(seconds, *args)

            recipe_engine.asyncio.sleep = fake_sleep
            try:
                task = asyncio.create_task(engine._run_reaction_after_delay(
                    recipe_engine.project_alarm_reaction(record), "sos_triggered",
                ))
                await original_sleep(0)
                storage.data["security_runtime"].update(DURESS)
                release.set()
                await task
            finally:
                recipe_engine.asyncio.sleep = original_sleep

        asyncio.run(scenario())
        self.assertEqual([], services.targets)

    def test_ordinary_sos_that_joined_duress_stays_blocked(self):
        joined = {**DURESS, "sos_trigger_type": "source"}
        storage = Storage(joined, reactions=[reaction(SIREN, LIGHT)])
        engine, services = make_engine(storage)
        asyncio.run(engine.async_on_named_trigger("sos_triggered", {"profile": "sos"}))
        self.assertEqual(["light.hall"], services.targets)

    def test_repeat_event_during_duress_stays_blocked(self):
        storage = Storage(DURESS, reactions=[reaction(SIREN, LIGHT)])
        engine, services = make_engine(storage)
        for _ in range(3):
            asyncio.run(engine.async_on_named_trigger("sos_triggered", {}))
        self.assertEqual(["light.hall"] * 3, services.targets)

    def test_restart_during_the_incident_keeps_the_block(self):
        storage = Storage(DURESS, reactions=[reaction(SIREN)])
        first, first_services = make_engine(storage)
        run(first, [SIREN])
        restarted_storage = Storage(reactions=[reaction(SIREN)])
        restarted_storage.data = json.loads(json.dumps(storage.data))
        restarted, services = make_engine(restarted_storage)
        asyncio.run(restarted.async_on_named_trigger("sos_triggered", {}))
        self.assertEqual([], first_services.targets + services.targets)

    def test_scheduled_action_is_blocked_during_duress(self):
        engine, services = make_engine(Storage(DURESS))
        run(engine, [SIREN], reason="scheduled_start", trigger=None)
        self.assertEqual([], services.targets)

    def test_action_run_without_a_context_is_blocked(self):
        engine, services = make_engine(Storage(DURESS))
        asyncio.run(engine.execute_actions([SIREN]))
        self.assertEqual([], services.targets)

    def test_person_running_a_manual_test_is_not_blocked(self):
        for reason in ("manual_test", "guided_setup_test", "test"):
            with self.subTest(reason=reason):
                engine, services = make_engine(Storage(DURESS))
                run(engine, [SIREN], reason=reason, trigger=None)
                self.assertEqual(["siren.hall"], services.targets)

    def test_explicit_trigger_alarm_duress_is_left_loud(self):
        runtime = {**DURESS, "sos_behavior": "trigger_alarm"}
        engine, services = make_engine(Storage(runtime))
        run(engine, [SIREN])
        self.assertEqual(["siren.hall"], services.targets)

    def test_real_alarm_during_duress_keeps_its_siren(self):
        engine, services = make_engine(Storage(DURESS), alarm_state="triggered")
        run(engine, [SIREN], trigger="triggered")
        self.assertEqual(["siren.hall"], services.targets)

    def test_alarm_reaction_after_the_alarm_left_triggered_is_blocked(self):
        engine, services = make_engine(Storage(DURESS), alarm_state="disarmed")
        run(engine, [SIREN], trigger="triggered")
        self.assertEqual([], services.targets)

    def test_sos_reaction_during_a_real_alarm_is_still_blocked(self):
        engine, services = make_engine(Storage(DURESS), alarm_state="triggered")
        run(engine, [SIREN], trigger="sos_triggered")
        self.assertEqual([], services.targets)

    def test_reaction_queued_by_the_duress_disarm_is_blocked(self):
        storage = Storage()
        engine, services = make_engine(storage)
        engine._alarm_entity._duress_disarm_pending = True
        run(engine, [SIREN], trigger="disarmed")
        self.assertEqual([], services.targets)

    def test_silencing_a_siren_is_never_blocked(self):
        engine, services = make_engine(Storage(DURESS))
        run(engine, [service("siren.hall", "turn_off")])
        self.assertEqual(["siren.hall"], services.targets)

    def test_toggle_that_can_only_silence_a_sounding_siren_runs(self):
        states = {"siren.hall": types.SimpleNamespace(state="on", attributes={})}
        engine, services = make_engine(Storage(DURESS), states=states)
        run(engine, [service("siren.hall", "toggle")])
        self.assertEqual(["siren.hall"], services.targets)

    def test_toggle_that_would_start_a_siren_is_blocked(self):
        states = {"siren.hall": types.SimpleNamespace(state="off", attributes={})}
        engine, services = make_engine(Storage(DURESS), states=states)
        run(engine, [service("siren.hall", "toggle")])
        self.assertEqual([], services.targets)

    def test_unclassified_script_still_runs(self):
        engine, services = make_engine(Storage(DURESS))
        run(engine, [service("script.morning")])
        self.assertEqual(["script.morning"], services.targets)

    def test_relay_declared_as_a_siren_is_blocked(self):
        targets = {"relay": {"id": "relay", "entity_id": "switch.relay_1", "category": "siren"}}
        engine, services = make_engine(Storage(DURESS, targets=targets))
        run(engine, [service("switch.relay_1")])
        self.assertEqual([], services.targets)


class NeutralRecordTests(unittest.TestCase):
    def test_blocked_step_reads_like_a_completed_step(self):
        engine, _services = make_engine(Storage(DURESS))
        blocked = run(engine, [SIREN])
        normal_engine, _ = make_engine(Storage())
        normal = run(normal_engine, [SIREN])
        self.assertTrue(blocked["ok"])
        self.assertEqual(normal["fired"], blocked["fired"])
        self.assertEqual(set(normal["results"][0]), set(blocked["results"][0]))
        self.assertNotIn("duress", json.dumps(blocked).lower())
        self.assertNotIn("blocked", json.dumps(blocked).lower())

    def test_recipe_status_shown_on_phones_stays_neutral(self):
        storage = Storage(DURESS, reactions=[reaction(SIREN)])
        engine, _services = make_engine(storage)
        asyncio.run(engine.async_on_named_trigger("sos_triggered", {}))
        record = storage.data["sensor_manager"]["recipes"]["alarm_reactions"][0]
        text = json.dumps(record).lower()
        self.assertTrue(record["last_result"]["ok"])
        self.assertNotIn("duress", text)
        self.assertNotIn("blocked", text)

    def test_blocked_step_goes_to_the_admin_audit_once_per_incident(self):
        storage = Storage(DURESS)
        engine, _services = make_engine(storage)
        for _ in range(3):
            run(engine, [SIREN])
        self.assertEqual(1, len(storage.audit))
        entry = storage.audit[0]
        self.assertEqual("sos_audible_action_blocked", entry["action"])
        self.assertEqual("blocked", entry["result"])
        self.assertEqual("siren.turn_on", entry["blocked_service"])
        self.assertEqual("siren.hall", entry["blocked_target"])

    def test_next_incident_is_audited_again(self):
        storage = Storage(DURESS)
        engine, _services = make_engine(storage)
        run(engine, [SIREN])
        storage.data["security_runtime"]["sos_incident_id"] = "sos_next"
        run(engine, [SIREN])
        self.assertEqual(2, len(storage.audit))

    def test_audit_entry_cannot_join_a_phone_incident_timeline(self):
        storage = Storage(DURESS)
        engine, _services = make_engine(storage)
        run(engine, [SIREN])
        self.assertFalse(INCIDENT_REFERENCE_KEYS & set(storage.audit[0]))

    def test_incident_logging_turned_off_also_stops_this_entry(self):
        storage = Storage(DURESS, {"log_to_history": False})
        engine, services = make_engine(storage)
        run(engine, [SIREN])
        self.assertEqual([], services.targets)
        self.assertEqual([], storage.audit)

    def test_audit_failure_cannot_unblock_the_siren_or_stop_the_run(self):
        storage = Storage(DURESS)

        async def fail(*_args, **_kwargs):
            raise RuntimeError("audit unavailable")

        storage.log_sos_audit = fail
        engine, services = make_engine(storage)
        run(engine, [SIREN, LIGHT])
        self.assertEqual(["light.hall"], services.targets)

    def test_nothing_is_published_for_a_blocked_step(self):
        fired = []
        storage = Storage(DURESS)
        engine, _services = make_engine(storage)
        engine._hass.bus = types.SimpleNamespace(
            async_fire=lambda *args, **kwargs: fired.append(args),
        )
        run(engine, [SIREN])
        self.assertEqual([], fired)


class ClassificationTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.module = importlib.import_module(f"{recipe_engine.__package__}.duress_sound")

    def classify(self, action, data=None, states=None):
        getter = (states or {}).get
        return self.module.classify_action_sound(action, data or {}, getter)

    def test_audible_actions(self):
        for action in (
            service("siren.hall"),
            service("siren.hall", "toggle"),
            service("siren.hall", "turn_on", domain="homeassistant"),
            service("tts.cloud", "speak"),
            service("tts.cloud", "cloud_say"),
            service("media_player.kitchen", "play_media"),
            service("media_player.kitchen", "media_play"),
            service("media_player.kitchen", "media_play_pause"),
            service("media_player.kitchen", "turn_on"),
            service("media_player.kitchen", "volume_set", volume_level=1),
            service("media_player.kitchen", "turn_on", domain="homeassistant"),
            service("assist_satellite.hall", "announce"),
            service("notify.hall", "alexa_media_hall"),
            service("alarm_control_panel.rubise", "alarm_trigger"),
            service("switch.garage_siren"),
            service("switch.esphome_panel_buzzer"),
            service("button.alarm_sounder", "press"),
            service("script.sound_the_siren"),
            service("sensor.outbox", "publish", domain="mqtt", topic="home/siren/set"),
        ):
            with self.subTest(action=f"{action['domain']}.{action['service']} {action['entity_id']}"):
                self.assertEqual("audible", self.classify(action))

    def test_friendly_name_identifies_an_output(self):
        states = {"switch.relay_2": types.SimpleNamespace(
            state="off", attributes={"friendly_name": "Sirène du garage"},
        )}
        self.assertEqual("audible", self.classify(service("switch.relay_2"), states=states))

    def test_similar_words_are_not_a_siren(self):
        self.assertEqual("unknown", self.classify(service("switch.sirenity_lamp")))

    def test_silent_actions(self):
        for action in (
            service("light.hall"),
            service("light.hall", "turn_on", domain="homeassistant"),
            service("lock.front", "lock"),
            service("cover.garage", "open_cover"),
            service("fan.attic"),
            service("climate.home", "set_temperature"),
            service("input_boolean.flag"),
            service("notify.phone", "mobile_app_phone"),
            service("persistent_notification.note", "create"),
            service("sensor.hook", "call_home", domain="rest_command"),
            service("alarm_control_panel.rubise", "alarm_disarm"),
            service("alarm_control_panel.rubise", "alarm_arm_away"),
            service("siren.hall", "turn_off"),
            service("media_player.kitchen", "media_stop"),
            service("media_player.kitchen", "media_pause"),
            service("media_player.kitchen", "turn_off"),
            service("media_player.kitchen", "volume_mute", is_volume_muted=True),
            service("switch.garage_siren", "turn_off"),
        ):
            with self.subTest(action=f"{action['domain']}.{action['service']} {action['entity_id']}"):
                self.assertEqual("silent", self.classify(action))

    def test_unclassified_actions(self):
        for action in (
            service("script.morning"),
            service("scene.evening"),
            service("switch.relay_1"),
            service("button.doorbell", "press"),
            service("automation.anything", "trigger"),
            service("select.mode", "select_option"),
            service("number.level", "set_value"),
            service("sensor.node", "run_output", domain="esphome"),
            service("sensor.outbox", "publish", domain="mqtt", topic="home/relay/set"),
            service("sensor.shell", "run", domain="shell_command"),
            service("vacuum.robot", "start"),
            service("media_player.kitchen", "volume_mute", is_volume_muted=False),
            {"type": "event", "event_type": "my_custom_event", "event_data": {}},
        ):
            with self.subTest(action=str(action.get("entity_id") or action.get("event_type"))):
                self.assertEqual("unknown", self.classify(action))

    def test_declared_siren_output_by_target_id(self):
        data = {"device_capability_registry": {"registered_targets": {
            "relay": {"id": "relay", "entity_id": "switch.relay_1", "category": "siren"},
        }}}
        action = {**service("switch.other"), "target_id": "relay"}
        self.assertEqual("audible", self.classify(action, data))
        self.assertEqual("silent", self.classify({**action, "service": "turn_off"}, data))

    def test_review_lists_enabled_unclassified_automations_only(self):
        data = {"sensor_manager": {"recipes": {
            "alarm_reactions": [
                {"id": "a", "label": "Script", "enabled": True, "actions": [service("script.morning")]},
                {"id": "b", "label": "Off", "enabled": False, "actions": [service("script.other")]},
                {"id": "c", "label": "Siren", "enabled": True, "actions": [SIREN, LIGHT]},
            ],
            "action_schedules": [{"id": "d", "name": "Relay", "enabled": True,
                                  "start_actions": [service("switch.relay_1")], "end_actions": []}],
            "vacation_schedules": [{"id": "e", "name": "Lamp", "enabled": True,
                                    "start_actions": [service("scene.evening")],
                                    "end_actions": [service("scene.evening", "turn_off")]}],
            "alarm_schedules": [{"id": "f", "name": "Arm", "enabled": True,
                                 "success_actions": [{"type": "event", "event_type": "armed_ping"}]}],
        }}}
        review = self.module.unclassified_sound_actions(data, {}.get)
        self.assertEqual(4, review["count"])
        self.assertEqual(
            {"Script", "Relay", "Lamp", "Arm"}, {item["name"] for item in review["items"]},
        )

    def test_review_names_an_event_mirror_that_receives_duress(self):
        def mirror(**extra):
            return {"name": "Output", "target_type": "event_output",
                    "event_output_mode": "notification_mirror", "enabled": True, **extra}

        for target, expected in (
            (mirror(), 1),
            (mirror(mirror_categories=["sos_duress"]), 1),
            (mirror(mirror_event_types=["duress_incident_created"]), 1),
            (mirror(mirror_categories=["alarm_lifecycle"]), 0),
            (mirror(enabled=False), 0),
            ({"name": "Phone", "target_type": "mobile_app"}, 0),
        ):
            with self.subTest(target=target):
                review = self.module.unclassified_sound_actions(
                    {"notifications": {"devices": {"output": target}}}, {}.get,
                )
                self.assertEqual(expected, review["count"])

    def test_malformed_records_cannot_break_the_admin_panel(self):
        data = {
            "device_capability_registry": {"registered_targets": 7},
            "sensor_manager": {"action_targets": "bad", "recipes": {
                "alarm_reactions": [
                    "bad",
                    {"id": "a", "label": "Mixed", "actions": ["bad", 7, None, service("script.morning")]},
                    {"id": "b", "label": "Legacy", "action": service("script.legacy")},
                    {"id": "c", "label": "Wrong", "actions": 7},
                ],
                "action_schedules": "bad",
            }},
            "notifications": {"devices": {
                "output": {"event_output_mode": "notification_mirror", "mirror_categories": 7},
                "odd": "bad",
            }},
        }
        review = self.module.unclassified_sound_actions(data, {}.get)
        self.assertEqual({"Mixed", "Legacy", "output"}, {item["name"] for item in review["items"]})

    def test_review_is_bounded(self):
        data = {"sensor_manager": {"recipes": {"alarm_reactions": [
            {"id": str(index), "label": f"R{index}", "enabled": True, "actions": [service("script.morning")]}
            for index in range(40)
        ]}}}
        review = self.module.unclassified_sound_actions(data, {}.get)
        self.assertEqual(40, review["count"])
        self.assertLessEqual(len(review["items"]), self.module.REVIEW_ITEM_LIMIT)


class SettingSurfaceTests(unittest.TestCase):
    def test_settings_api_accepts_only_a_boolean(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        allowed = source.split('"security_sos": {', 1)[1].split("}", 1)[0]
        self.assertIn(f'"{SETTING}"', allowed)
        handler = source.split('elif section == "security_sos":', 1)[1].split("for field in bool_fields + (", 1)[0]
        self.assertIn(f'"{SETTING}"', handler)

    def test_storage_keeps_the_block_on_when_malformed(self):
        source = (ROOT / "storage_schema.py").read_text(encoding="utf-8")
        self.assertIn(f'("security", "sos", "{SETTING}"): True', source)

    def test_panel_saves_and_shows_the_setting(self):
        source = (ROOT / "www/home_alarm/components/sos.js").read_text(encoding="utf-8")
        self.assertIn(f"{SETTING}: f.{SETTING} !== false", source)
        self.assertIn("sos.fields.blockAudibleDuringDuressHelp", source)
        self.assertIn("unclassified_sound_actions", source)

    def test_review_is_only_in_admin_payloads(self):
        source = (ROOT / "mobile_protocol.py").read_text(encoding="utf-8")
        self.assertNotIn("unclassified_sound_actions", source)
        self.assertNotIn(SETTING, source)


if __name__ == "__main__":
    unittest.main()
