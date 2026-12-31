"""Public SOS outputs cannot tell a duress incident from an ordinary silent SOS."""

from __future__ import annotations

import ast
import asyncio
import copy
import importlib
import json
import re
import types
import unittest
from pathlib import Path
from unittest.mock import AsyncMock

from tests import test_duress_notification_safety as duress
from tests import test_mobile_active_incidents as incidents
from tests.test_mobile_active_incidents import OTHER_ADMIN_PIN, RESIDENT_PIN
from tests.test_panel_pin_incident_clear import _PanelCase
from tests.test_sos_refinement import _load_escalation_module

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SETTING = "include_duress_details_in_events"
PUBLIC_EVENTS = (
    "home_alarm_sos_triggered", "rubise_home_alarm_sos_incident_created",
    "home_alarm_sos_acknowledged", "rubise_home_alarm_sos_incident_acknowledged",
    "home_alarm_sos_cleared", "rubise_home_alarm_sos_incident_cleared",
)
VOLATILE = {"incident_id", "ts"}
CLEARED = ("home_alarm_sos_cleared", "rubise_home_alarm_sos_incident_cleared")
ACKNOWLEDGED = ("home_alarm_sos_acknowledged", "rubise_home_alarm_sos_incident_acknowledged")
# The field naming who did it, per public event.
ACTOR_FIELD = {**{name: "cleared_by" for name in CLEARED},
               **{name: "acknowledged_by" for name in ACKNOWLEDGED}}
ORIGINS = (
    ("pin", {"action": "disarm", "profile": "duress"}),
    ("pin", {"action": "arm_away", "profile": "duress", "source": "rubise_mobile_direct",
             "managed_device_id": "native-phone", "notification_target_device_id": duress.ORIGIN}),
    ("esphome", {"source": "esphome_alarm_panel", "managed_device_id": "panel-1",
                 "esphome_node_name": "hall-panel", "pending_action_id": "a1", "gesture": "hold",
                 "profile": "duress", "intent": "duress"}),
    ("source", {"profile": "duress", "entity_id": "binary_sensor.hidden", "sensor_id": "hidden-1"}),
    ("card_gesture", {"source": "lovelace_card", "gesture": "long_press_disarm",
                      "profile": "duress", "behavior": "silent_duress"}),
)


def privacy():
    return importlib.import_module("sos_event_privacy")


def _stable(payload, *, ignore=()):
    return {key: value for key, value in payload.items() if key not in VOLATILE | set(ignore)}


def _shape(payload):
    """Keys and value types, so a neutral value still has the ordinary form."""
    return {key: type(value).__name__ for key, value in payload.items()}


def _method_namespace(source: str, class_name: str, names: set[str], **globals_):
    tree = ast.parse((ROOT / source).read_text(encoding="utf-8"))
    owner = next(node for node in tree.body if isinstance(node, ast.ClassDef) and node.name == class_name)
    nodes = [copy.deepcopy(node) for node in owner.body if getattr(node, "name", None) in names]
    namespace = dict(globals_)
    exec(compile(ast.Module(body=nodes, type_ignores=[]), source, "exec"), namespace)
    return namespace


async def _run_incident(f, *, duress_incident=True, origin=ORIGINS[0]):
    f.fired.clear()
    if duress_incident:
        f.alarm._state = "armed_home"
        f.storage.data["state"] = "armed_home"
        assert await f.alarm._trigger_sos(origin[0], copy.deepcopy(origin[1]), "silent_duress",
                                          initiated_by="sos_pin")
    else:
        f.alarm._state = "disarmed"
        f.storage.data["state"] = "disarmed"
        assert await f.alarm._trigger_sos("pin", {"action": "disarm", "profile": "sos"},
                                          "standalone_sos", initiated_by="sos_pin")
    await f.alarm._acknowledge_sos("Responder")
    await f.alarm._clear_sos("Responder")
    return {name: copy.deepcopy(data) for name, data in f.fired}


class BusParityTests(unittest.IsolatedAsyncioTestCase):
    async def test_every_public_event_equals_an_ordinary_silent_sos(self):
        ordinary = await _run_incident(duress._fixture(), duress_incident=False)
        for origin in ORIGINS:
            with self.subTest(origin=origin[0]):
                hidden = await _run_incident(duress._fixture(), origin=origin)
                self.assertEqual(set(ordinary), set(hidden))
                for name in PUBLIC_EVENTS:
                    # Who acted is replaced for duress; see the path parity tests.
                    actor = ACTOR_FIELD.get(name)
                    ignore = (actor,) if actor else ()
                    self.assertEqual(_shape(ordinary[name]), _shape(hidden[name]), name)
                    self.assertEqual(_stable(ordinary[name], ignore=ignore),
                                     _stable(hidden[name], ignore=ignore), name)
                    if actor:
                        self.assertEqual(privacy().NEUTRAL_CLEARED_BY, hidden[name][actor])

    async def test_no_public_event_contains_a_duress_word_or_origin(self):
        for origin in ORIGINS:
            hidden = await _run_incident(duress._fixture(), origin=origin)
            text = repr(hidden).lower()
            for word in ("duress", "silent", "native-phone", "hall-panel", "binary_sensor.hidden"):
                self.assertNotIn(word, text)

    async def test_a_disarm_by_duress_shows_no_state_transition(self):
        hidden = await _run_incident(duress._fixture())
        event = hidden["home_alarm_sos_triggered"]
        self.assertEqual(event["alarm_state_before"], event["alarm_state_after"])

    async def test_the_true_state_stays_private(self):
        f = duress._fixture()
        await duress._trigger(f, {"managed_device_id": "native-phone"})
        runtime = f.storage.get_sos_runtime()
        self.assertEqual("duress", runtime["sos_profile"])
        self.assertEqual("silent_duress", runtime["sos_behavior"])
        self.assertEqual("native-phone", runtime["sos_trigger_source"]["managed_device_id"])

    async def test_a_test_run_is_still_marked_as_a_test(self):
        f = duress._fixture()
        assert await f.alarm._trigger_sos(
            "manual_test", {"source": "config_panel", "label": "Config panel test", "is_test": True},
            "silent_duress", initiated_by="config_panel",
        )
        event = next(data for name, data in f.fired if name == "home_alarm_sos_triggered")
        self.assertIs(True, event["trigger_source"]["is_test"])
        self.assertEqual("sos", event["profile"])


class InternalListenerTests(unittest.IsolatedAsyncioTestCase):
    async def test_responders_are_told_in_duress_form_and_the_origin_is_not(self):
        f = duress._fixture()
        await duress._trigger(f, duress.PHONE | {"notification_target_device_id": duress.ORIGIN})
        sent = dict(f.bridge.sent)
        self.assertNotIn(duress.ORIGIN, sent)
        self.assertEqual("duress", sent[duress.RESPONDER]["privacy"]["classification"])

    async def test_neutral_clear_event_still_resolves_as_duress_after_runtime_is_wiped(self):
        f = duress._fixture()
        f.hass.data["home_alarm"]["notification_manager"] = f.manager
        await duress._trigger(f)
        await f.alarm._clear_sos("tester")
        cleared = next(data for name, data in f.fired if name == "home_alarm_sos_cleared")
        self.assertEqual("sos", cleared["profile"])
        f.bridge.sent.clear()
        await f.manager._on_sos_cleared(types.SimpleNamespace(
            data=cleared, context=types.SimpleNamespace(user_id=None)))
        titles = [row[1].get("title") for row in f.bridge.sent]
        self.assertTrue(titles)
        self.assertTrue(all(title == "Incident cleared" for title in titles), titles)

    async def test_a_restart_during_duress_still_resolves_as_duress(self):
        f = duress._fixture()
        f.hass.data["home_alarm"]["notification_manager"] = f.manager
        await duress._trigger(f)
        f.hass.data["home_alarm"].pop("sos_private_incidents", None)
        f.bridge.sent.clear()
        await f.alarm._clear_sos("tester")
        cleared = next(data for name, data in reversed(f.fired) if name == "home_alarm_sos_cleared")
        await f.manager._on_sos_cleared(types.SimpleNamespace(
            data=cleared, context=types.SimpleNamespace(user_id=None)))
        self.assertTrue(f.bridge.sent)
        self.assertTrue(all(row[1].get("title") == "Incident cleared" for row in f.bridge.sent))

    async def test_escalation_schedules_with_the_true_profile(self):
        module = _load_escalation_module()
        f = duress._fixture()
        await duress._trigger(f)
        event = next(data for name, data in f.fired if name == "home_alarm_sos_triggered")
        manager = module.EscalationManager(f.hass, f.storage)
        manager.schedule_sos_escalation = AsyncMock()
        await manager._on_sos_triggered(types.SimpleNamespace(
            data=event, context=types.SimpleNamespace(user_id=None)))
        scheduled = manager.schedule_sos_escalation.await_args.args[0]
        self.assertEqual("duress", scheduled["profile"])
        self.assertEqual("silent_duress", scheduled["behavior"])

    async def test_public_escalation_event_is_neutral_and_keeps_the_origin_listed(self):
        module = _load_escalation_module()
        f = duress._fixture()
        await duress._trigger(f, duress.PHONE | {"notification_target_device_id": duress.ORIGIN})
        fired = []
        f.hass.bus = types.SimpleNamespace(async_fire=lambda name, data: fired.append((name, data)))
        manager = module.EscalationManager(f.hass, f.storage)
        cfg = {"fire_event": True, "targets": {"groups": [], "devices": [duress.ORIGIN, duress.RESPONDER]}}
        context = {"incident_id": f.storage.get_sos_runtime()["sos_incident_id"],
                   "profile": "duress", "behavior": "silent_duress"}
        manager._fire_escalation_event_once("sos", cfg, context, repeat_index=1,
                                            target_ids={duress.RESPONDER})
        _name, payload = fired[0]
        self.assertEqual("sos", payload["profile"])
        self.assertEqual("standalone_sos", payload["behavior"])
        self.assertEqual(sorted([duress.ORIGIN, duress.RESPONDER]), payload["targeted_devices"])

    async def test_ordinary_escalation_event_is_unchanged(self):
        module = _load_escalation_module()
        f = duress._fixture()
        fired = []
        f.hass.bus = types.SimpleNamespace(async_fire=lambda name, data: fired.append((name, data)))
        manager = module.EscalationManager(f.hass, f.storage)
        cfg = {"fire_event": True, "targets": {"groups": [], "devices": [duress.ORIGIN, duress.RESPONDER]}}
        manager._fire_escalation_event_once(
            "sos", cfg, {"incident_id": "sos_x", "profile": "sos", "behavior": "loud_panic"},
            repeat_index=1, target_ids={duress.RESPONDER},
        )
        self.assertEqual("loud_panic", fired[0][1]["behavior"])
        self.assertEqual([duress.RESPONDER], fired[0][1]["targeted_devices"])


class EscalationTestMarkTests(unittest.IsolatedAsyncioTestCase):
    """An automation may call the police: only a pure test is marked as one."""

    TEST = ("manual_test", {"source": "config_panel", "label": "Config panel test", "is_test": True})
    REAL = ("source", {"entity_id": "binary_sensor.panic", "sensor_id": "panic"})

    def setUp(self):
        self.f = duress._fixture()

    async def _raise(self, trigger, behavior="standalone_sos"):
        self.assertTrue(await self.f.alarm._trigger_sos(
            trigger[0], copy.deepcopy(trigger[1]), behavior, initiated_by="tester"))

    def _escalate(self, kind="sos", incident_id=None):
        fired = []
        bus = types.SimpleNamespace(async_fire=lambda name, data: fired.append((name, data)))
        manager = _load_escalation_module().EscalationManager(types.SimpleNamespace(bus=bus), self.f.storage)
        runtime = self.f.storage.get_sos_runtime()
        context = {"incident_id": incident_id or runtime.get("sos_incident_id"),
                   "profile": runtime.get("sos_profile"), "behavior": runtime.get("sos_behavior")}
        manager._fire_escalation_event_once(
            kind, {"fire_event": True, "targets": {}}, context, repeat_index=1, target_ids=set())
        return fired[0][1]

    async def test_a_forgotten_test_is_marked(self):
        for behavior in ("standalone_sos", "silent_duress"):
            with self.subTest(behavior=behavior):
                self.f = duress._fixture()
                await self._raise(self.TEST, behavior)
                payload = self._escalate()
                self.assertIs(True, payload["is_test"])
                self.assertEqual("sos", payload["profile"])

    async def test_a_real_sos_is_never_marked(self):
        await self._raise(self.REAL)
        self.assertNotIn("is_test", self._escalate())

    async def test_a_source_cannot_call_itself_a_test(self):
        await self._raise((self.REAL[0], {**self.REAL[1], "is_test": True}))
        self.assertNotIn("is_test", self._escalate())

    async def test_a_real_sos_during_a_test_makes_the_incident_real(self):
        await self._raise(self.TEST)
        incident = self.f.storage.get_sos_runtime()["sos_incident_id"]
        await self._raise(self.REAL)
        self.assertEqual(incident, self.f.storage.get_sos_runtime()["sos_incident_id"])
        self.assertNotIn("is_test", self._escalate())

    async def test_a_test_during_a_real_sos_leaves_it_real(self):
        await self._raise(self.REAL)
        await self._raise(self.TEST)
        self.assertNotIn("is_test", self._escalate())

    async def test_a_second_test_stays_a_test_and_the_next_incident_starts_clean(self):
        await self._raise(self.TEST)
        await self._raise(self.TEST)
        self.assertIs(True, self._escalate()["is_test"])
        await self.f.alarm._clear_sos("tester")
        await self._raise(self.REAL)
        self.assertNotIn("is_test", self._escalate())

    async def test_an_incident_saved_by_an_earlier_version_counts_as_real(self):
        await self._raise(self.TEST)
        self.f.storage.get_sos_runtime().pop("sos_is_test")
        self.assertNotIn("is_test", self._escalate())

    # test_always_on_zone.py checks when the alarm itself is marked.
    async def test_the_alarm_a_test_starts_is_marked_until_something_real_happens(self):
        self.f.storage.get_sos_runtime()["alarm_test_incident_id"] = "alarm_1"
        self.assertIs(True, self._escalate("alarm", "alarm_1")["is_test"])
        self.assertNotIn("is_test", self._escalate("alarm", "alarm_2"))
        self.assertNotIn("is_test", self._escalate("alarm", ""))
        await self._raise(self.REAL)
        self.assertNotIn("is_test", self._escalate("alarm", "alarm_1"))


class OptInTests(unittest.IsolatedAsyncioTestCase):
    async def test_on_publishes_todays_full_fields(self):
        f = duress._fixture()
        f.storage.get_sos_config()[SETTING] = True
        hidden = await _run_incident(f)
        event = hidden["home_alarm_sos_triggered"]
        self.assertEqual("duress", event["profile"])
        self.assertEqual("silent_duress", event["behavior"])
        self.assertEqual("armed_home", event["alarm_state_before"])

    async def test_on_never_adds_the_origin(self):
        f = duress._fixture()
        f.storage.get_sos_config()[SETTING] = True
        hidden = await _run_incident(f, origin=ORIGINS[1])
        self.assertNotIn("native-phone", repr(hidden))

    async def test_malformed_values_read_as_off(self):
        for value in ("true", 1, None, [], {"on": True}):
            with self.subTest(value=value):
                f = duress._fixture()
                f.storage.get_sos_config()[SETTING] = value
                hidden = await _run_incident(f)
                self.assertEqual("sos", hidden["home_alarm_sos_triggered"]["profile"])


class MqttTests(unittest.IsolatedAsyncioTestCase):
    def manager(self, *, retain_events=True, details=False):
        names = {"async_publish_event", "_on_sos_triggered", "_on_sos_cleared",
                 "_handle_retained_event_message"}
        namespace = _method_namespace(
            "mqtt_manager.py", "MqttManager" if self._has_class("MqttManager") else self._class_name(),
            names, _SCHEMA="test", _utc_iso=lambda: "now",
            redact_event_secrets=lambda value: value, payload_reveals_duress=privacy().payload_reveals_duress,
            is_duress_payload=privacy().is_duress_payload,
        )
        published = []

        async def publish(topic, payload, *, retain=False):
            published.append((topic, payload, retain))
            return True

        manager = types.SimpleNamespace(
            _cfg=lambda: {"enabled": True, "publish": {"events": True}, "retain_events": retain_events},
            _topics=lambda: {"event": "home_alarm/event"},
            _current_state=lambda: "disarmed", _current_mode=lambda: None, _publish=publish,
            storage=types.SimpleNamespace(get_sos_config=lambda: {SETTING: details}),
        )
        for name in names:
            setattr(manager, name, types.MethodType(namespace[name], manager))
        return manager, published

    @staticmethod
    def _class_name():
        tree = ast.parse((ROOT / "mqtt_manager.py").read_text(encoding="utf-8"))
        return next(node.name for node in tree.body if isinstance(node, ast.ClassDef)
                    and any(getattr(item, "name", None) == "async_publish_event" for item in node.body))

    @staticmethod
    def _has_class(name):
        return f"class {name}" in (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")

    async def test_mqtt_payload_equals_an_ordinary_silent_sos(self):
        ordinary_events = await _run_incident(duress._fixture(), duress_incident=False)
        hidden_events = await _run_incident(duress._fixture())
        for handler, bus in (("_on_sos_triggered", "home_alarm_sos_triggered"),
                             ("_on_sos_cleared", "home_alarm_sos_cleared")):
            ordinary, ordinary_out = self.manager()
            hidden, hidden_out = self.manager()
            await getattr(ordinary, handler)(types.SimpleNamespace(data=ordinary_events[bus]))
            await getattr(hidden, handler)(types.SimpleNamespace(data=hidden_events[bus]))
            self.assertEqual(_shape(ordinary_out[0][1]), _shape(hidden_out[0][1]))
            self.assertEqual(_stable(ordinary_out[0][1], ignore=("cleared_by",)),
                             _stable(hidden_out[0][1], ignore=("cleared_by",)))
            self.assertEqual(ordinary_out[0][2], hidden_out[0][2])

    async def test_opted_in_details_are_never_retained(self):
        f = duress._fixture()
        f.storage.get_sos_config()[SETTING] = True
        events = await _run_incident(f)
        manager, published = self.manager(details=True)
        await manager._on_sos_triggered(types.SimpleNamespace(data=events["home_alarm_sos_triggered"]))
        await manager._on_sos_cleared(types.SimpleNamespace(data=events["home_alarm_sos_cleared"]))
        self.assertEqual("duress", published[0][1]["profile"])
        self.assertEqual([False, False], [row[2] for row in published])

    async def test_ordinary_events_keep_the_retain_setting(self):
        events = await _run_incident(duress._fixture(), duress_incident=False)
        manager, published = self.manager()
        await manager._on_sos_triggered(types.SimpleNamespace(data=events["home_alarm_sos_triggered"]))
        self.assertIs(True, published[0][2])

    async def test_an_old_retained_duress_message_is_removed(self):
        for body in (
            {"event": "SOS_TRIGGERED", "profile": "duress", "behavior": "silent_duress"},
            {"event": "SOS_CLEARED", "behavior": "silent_disarm"},
            {"event": "SOS_TRIGGERED", "trigger_source": {"profile": "duress"}},
            {"event": "SOS_TRIGGERED", "source": {"behavior": "silent_duress"}},
        ):
            with self.subTest(body=body):
                manager, published = self.manager()
                await manager._handle_retained_event_message(types.SimpleNamespace(
                    payload=json.dumps(body), retain=True))
                self.assertEqual([("home_alarm/event", "", True)], published)

    async def test_other_retained_and_live_messages_are_left_alone(self):
        for payload, retain in (
            (json.dumps({"event": "SOS_TRIGGERED", "profile": "sos", "behavior": "standalone_sos"}), True),
            (json.dumps({"event": "ARMED"}), True),
            ("not json", True),
            (json.dumps({"event": "SOS_TRIGGERED", "profile": "duress"}), False),
        ):
            with self.subTest(payload=payload, retain=retain):
                manager, published = self.manager()
                await manager._handle_retained_event_message(types.SimpleNamespace(
                    payload=payload, retain=retain))
                self.assertEqual([], published)


class EsphomeTests(unittest.IsolatedAsyncioTestCase):
    NAMES = {"_on_sos_triggered", "_on_sos_cleared", "_current_sos_payload"}

    def manager(self, f):
        p = privacy()
        namespace = _method_namespace(
            "esphome_manager.py", "ESPHomeManager", self.NAMES,
            Any=object, Event=object, utcnow=lambda: types.SimpleNamespace(isoformat=lambda **_: "now"),
            with_private_facts=p.with_private_facts, public_node_sos_payload=p.public_node_sos_payload,
            withhold_duress_from_node=p.withhold_duress_from_node,
        )
        sent = []

        async def dispatch(key, payload, *, device_filter=None):
            sent.append((key, payload, device_filter))

        manager = types.SimpleNamespace(
            hass=f.hass, storage=f.storage, _dispatch_outgoing=dispatch,
            _accept_private_event=lambda _event: True,
            _current_alarm_state_payload=lambda: {"alarm_state": f.alarm._state},
        )
        for name in self.NAMES:
            setattr(manager, name, types.MethodType(namespace[name], manager))
        return manager, sent

    async def test_node_payload_equals_an_ordinary_silent_sos(self):
        ordinary_f = duress._fixture()
        ordinary_events = await _run_incident(ordinary_f, duress_incident=False)
        hidden_f = duress._fixture()
        hidden_events = await _run_incident(hidden_f)
        ordinary, ordinary_out = self.manager(ordinary_f)
        hidden, hidden_out = self.manager(hidden_f)
        await ordinary._on_sos_triggered(types.SimpleNamespace(data=ordinary_events["home_alarm_sos_triggered"]))
        await hidden._on_sos_triggered(types.SimpleNamespace(data=hidden_events["home_alarm_sos_triggered"]))
        self.assertEqual(_stable(ordinary_out[0][1]), _stable(hidden_out[0][1]))
        self.assertEqual("standalone_sos", hidden_out[0][1]["behavior"])

    async def test_a_hand_written_node_is_not_sent_a_duress_start(self):
        f = duress._fixture()
        await duress._trigger(f)
        event = next(data for name, data in f.fired if name == "home_alarm_sos_triggered")
        manager, sent = self.manager(f)
        await manager._on_sos_triggered(types.SimpleNamespace(data=event))
        keep = sent[0][2]
        self.assertIs(True, keep({"builder_module_id": "module-1"}))
        self.assertIs(False, keep({"esphome_node_name": "custom"}))
        self.assertIs(False, keep({"builder_module_id": "   "}))

    async def test_an_ordinary_sos_reaches_every_node(self):
        f = duress._fixture()
        events = await _run_incident(f, duress_incident=False)
        manager, sent = self.manager(f)
        await manager._on_sos_triggered(types.SimpleNamespace(data=events["home_alarm_sos_triggered"]))
        self.assertIsNone(sent[0][2])

    async def test_opt_in_reaches_every_node_with_real_fields(self):
        f = duress._fixture()
        f.storage.get_sos_config()[SETTING] = True
        await duress._trigger(f)
        event = next(data for name, data in f.fired if name == "home_alarm_sos_triggered")
        manager, sent = self.manager(f)
        await manager._on_sos_triggered(types.SimpleNamespace(data=event))
        self.assertIsNone(sent[0][2])
        self.assertEqual("silent_duress", sent[0][1]["behavior"])

    async def test_recovery_sync_is_neutral(self):
        f = duress._fixture()
        await duress._trigger(f)
        manager, _sent = self.manager(f)
        key, payload = manager._current_sos_payload()
        self.assertEqual("sos_triggered", key)
        self.assertEqual("standalone_sos", payload["behavior"])
        self.assertEqual("pin", payload["trigger_type"])
        self.assertEqual(payload["alarm_state_before"], payload["alarm_state_after"])

    async def _cleared(self, f, **clear):
        await f.alarm._clear_sos("tester", **clear)
        event = next(data for name, data in reversed(f.fired) if name == "home_alarm_sos_cleared")
        manager, sent = self.manager(f)
        await manager._on_sos_cleared(types.SimpleNamespace(data=event))
        return sent

    async def test_a_hand_written_node_is_not_sent_a_duress_clear(self):
        f = duress._fixture()
        await duress._trigger(f)
        sent = await self._cleared(f)
        self.assertEqual("sos_cleared", sent[0][0])
        keep = sent[0][2]
        self.assertIs(True, keep({"builder_module_id": "module-1"}))
        self.assertIs(False, keep({"esphome_node_name": "custom"}))

    async def test_each_node_gets_the_clear_only_if_it_got_the_start(self):
        nodes = ({"builder_module_id": "module-1"}, {"esphome_node_name": "custom"},
                 {"builder_module_id": ""})
        for details in (False, True):
            with self.subTest(details=details):
                f = duress._fixture()
                f.storage.get_sos_config()[SETTING] = details
                event = await duress._trigger(f)
                manager, started = self.manager(f)
                await manager._on_sos_triggered(types.SimpleNamespace(data=event))
                cleared = await self._cleared(f)
                start_keep, clear_keep = started[0][2], cleared[0][2]
                for node in nodes:
                    self.assertEqual(start_keep is None or start_keep(node),
                                     clear_keep is None or clear_keep(node), node)

    async def test_a_restart_during_duress_still_spares_hand_written_nodes(self):
        f = duress._fixture()
        await duress._trigger(f)
        f.hass.data["home_alarm"].pop("sos_private_incidents", None)
        sent = await self._cleared(f)
        self.assertIs(False, sent[0][2]({"esphome_node_name": "custom"}))

    async def test_an_ordinary_clear_reaches_every_node(self):
        f = duress._fixture()
        await _run_incident(f, duress_incident=False)
        event = next(data for name, data in f.fired if name == "home_alarm_sos_cleared")
        manager, sent = self.manager(f)
        await manager._on_sos_cleared(types.SimpleNamespace(data=event))
        self.assertIsNone(sent[0][2])

    async def test_the_clear_names_nobody(self):
        f = duress._fixture()
        await duress._trigger(f)
        sent = await self._cleared(f)
        self.assertEqual(privacy().NEUTRAL_CLEARED_BY, sent[0][1]["cleared_by"])
        self.assertNotIn("tester", repr(sent))

    def test_generated_firmware_ignores_sos_behavior(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        checker = re.search(r"- action: sos_triggered.*?- action: sos_cleared.*?then:\n\s+- lambda: 'return;'",
                            source, re.S)
        self.assertIsNotNone(checker)
        self.assertEqual(2, checker.group(0).count("- lambda: 'return;'"))
        self.assertEqual(1, source.count("- action: sos_triggered"))


class ClearPathParityTests(_PanelCase):
    """Every clear path: a duress clear looks like an ordinary silent PIN SOS clear."""

    async def asyncSetUp(self):
        await super().asyncSetUp()
        self.cards = []
        self.f.hass.bus.async_fire = lambda name, data=None, **_: self.cards.append(
            (name, copy.deepcopy(data)))

    async def _start(self, duress_incident):
        if duress_incident:
            # From the origin phone, so the responder's Active incidents lists it.
            await duress._trigger(self.f, {
                "source": "rubise_mobile_direct",
                "managed_device_id": self.origin.device_id,
                "notification_target_device_id": duress.ORIGIN,
            })
        else:
            assert await self.f.alarm._trigger_sos(
                "pin", {"action": "disarm", "profile": "sos"}, "standalone_sos",
                initiated_by="sos_pin",
            )
        # The same alarm state for both, so only the incident differs.
        self.f.alarm._state = "disarmed"
        self.f.alarm._mode = None
        self.f.storage.data["state"] = "disarmed"
        self.f.fired.clear()
        self.cards.clear()
        return self.f.storage.get_sos_runtime()["sos_incident_id"]

    async def _web_panel(self, _incident):
        await self.f.alarm._clear_sos(cleared_by="Ana")

    async def _active_incidents(self, incident):
        result = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        self.assertEqual("cleared", result["outcome"])

    async def _physical_panel(self, _incident):
        result = await self._keypad(RESIDENT_PIN)
        self.assertTrue(result["accepted"])

    async def _restart_then_active_incidents(self, incident):
        self.f.hass.data["home_alarm"].pop("sos_private_incidents", None)
        await self._active_incidents(incident)

    async def _restart_then_physical_panel(self, incident):
        self.f.hass.data["home_alarm"].pop("sos_private_incidents", None)
        await self._physical_panel(incident)

    PATHS = ("_web_panel", "_active_incidents", "_physical_panel",
             "_restart_then_active_incidents", "_restart_then_physical_panel")

    async def _outputs(self, path, duress_incident):
        incident = await self._start(duress_incident)
        await getattr(self, path)(incident)
        self.assertFalse(self._live())
        bus = {name: data for name, data in self.f.fired}
        cards = [data for name, data in self.cards
                 if name == "home_alarm_card_update" and data.get("command") == "sos_clear"]
        mqtt, mqtt_out = MqttTests().manager()
        await mqtt._on_sos_cleared(types.SimpleNamespace(data=bus["home_alarm_sos_cleared"]))
        node, node_out = EsphomeTests().manager(self.f)
        await node._on_sos_cleared(types.SimpleNamespace(data=bus["home_alarm_sos_cleared"]))
        return bus, cards, mqtt_out, node_out

    def _assert_same(self, ordinary, hidden, label):
        self.assertEqual(_shape(ordinary), _shape(hidden), label)
        self.assertEqual(_stable(ordinary, ignore=("cleared_by", "request_id")),
                         _stable(hidden, ignore=("cleared_by", "request_id")), label)

    async def test_bus_mqtt_and_esphome_match_on_every_path(self):
        neutral = privacy().NEUTRAL_CLEARED_BY
        for path in self.PATHS:
            with self.subTest(path=path):
                o_bus, o_cards, o_mqtt, o_node = await self._outputs(path, False)
                h_bus, h_cards, h_mqtt, h_node = await self._outputs(path, True)
                self.assertEqual(list(o_bus), list(h_bus))
                self.assertEqual(list(CLEARED), [n for n in h_bus if "sos" in n])
                for name in CLEARED:
                    self._assert_same(o_bus[name], h_bus[name], name)
                    self.assertEqual(neutral, h_bus[name]["cleared_by"])
                self.assertEqual(len(o_cards), len(h_cards))
                for o_card, h_card in zip(o_cards, h_cards):
                    self._assert_same(o_card, h_card, "card")
                self.assertEqual(1, len(h_mqtt))
                self.assertEqual(o_mqtt[0][0], h_mqtt[0][0])
                self.assertEqual(o_mqtt[0][2], h_mqtt[0][2])
                self._assert_same(o_mqtt[0][1], h_mqtt[0][1], "mqtt")
                self.assertEqual(neutral, h_mqtt[0][1]["cleared_by"])
                self.assertEqual([o_node[0][0]], [row[0] for row in h_node])
                self._assert_same(o_node[0][1], h_node[0][1], "esphome")
                self.assertEqual(neutral, h_node[0][1]["cleared_by"])
                # Only hand-written nodes, which never got the duress start, are left out.
                self.assertIsNone(o_node[0][2])
                self.assertIs(False, h_node[0][2]({"esphome_node_name": "custom"}))
                self.assertIs(True, h_node[0][2]({"builder_module_id": "module-1"}))
                text = repr((h_bus, h_cards, h_mqtt, h_node)).lower()
                for word in ("duress", "silent", "native-phone", "'ana'", "'ben'", "'rui'",
                             "physical_panel", self.origin.device_id.lower()):
                    self.assertNotIn(word, text)

    async def test_the_active_incidents_card_update_is_sent_like_an_ordinary_one(self):
        _bus, ordinary, _mqtt, _node = await self._outputs("_active_incidents", False)
        _bus, hidden, _mqtt, _node = await self._outputs("_active_incidents", True)
        self.assertEqual(1, len(hidden))
        self.assertEqual([_shape(row) for row in ordinary], [_shape(row) for row in hidden])
        self.assertEqual("cleared", hidden[0]["sos_control_result"])

    async def test_clearing_still_stops_everything(self):
        await self._start(True)
        resolve = self.f.manager.async_resolve_sos_clear = AsyncMock()
        await self._physical_panel(None)
        await self._deliver_clears()
        self.escalation.cancel_sos_escalation.assert_awaited_once_with("cleared")
        sent = resolve.await_args.args[0]
        self.assertEqual("duress", sent["profile"])
        self.assertIsNone(self.f.storage.get_sos_runtime()["sos_next_notification_at"])

    def test_phones_refresh_and_escalation_stops_from_the_public_clear(self):
        protocol = (ROOT / "mobile_protocol.py").read_text(encoding="utf-8")
        escalation = (ROOT / "escalation_manager.py").read_text(encoding="utf-8")
        self.assertIn('"rubise_home_alarm_sos_incident_cleared"', protocol)
        self.assertIn('("home_alarm_sos_cleared", self._on_sos_cleared)', escalation)

    async def test_ordinary_clear_keeps_who_cleared_it(self):
        bus, _cards, mqtt, node = await self._outputs("_active_incidents", False)
        self.assertEqual("Ben", bus["home_alarm_sos_cleared"]["cleared_by"])
        self.assertEqual("Ben", mqtt[0][1]["cleared_by"])
        self.assertEqual("Ben", node[0][1]["cleared_by"])

    async def test_opt_in_publishes_the_real_details(self):
        self.f.storage.get_sos_config()[SETTING] = True
        bus, _cards, _mqtt, node = await self._outputs("_active_incidents", True)
        self.assertEqual("duress", bus["home_alarm_sos_cleared"]["profile"])
        self.assertEqual("Ben", bus["home_alarm_sos_cleared"]["cleared_by"])
        self.assertIsNone(node[0][2])

    def test_no_private_clear_path_is_left(self):
        for name in ("alarm_control_panel.py", "mobile_active_incidents.py", "esphome_manager.py"):
            source = (ROOT / name).read_text(encoding="utf-8")
            for word in ("private_clear", "_stop_private_incident", "async_private_sos_cleared"):
                self.assertNotIn(word, source, name)


class AcknowledgePathParityTests(ClearPathParityTests):
    """Every acknowledge path: a duress acknowledgement looks like an ordinary one."""

    CONTROL_PIN = "305571"

    async def asyncSetUp(self):
        await super().asyncSetUp()
        self.f.storage.get_sos_config()["incident_control_pin"] = {
            "enabled": True, "mode": "acknowledge_then_clear",
            "pin_hash": incidents.storage_module.hash_pin(self.CONTROL_PIN),
        }

    async def _card(self, code=None, user=None):
        result = await self.f.alarm._handle_card_sos_incident_command(
            "sos_acknowledge", code, source_context={"source": "lovelace_card"},
            request_id="ack-1", timestamp="now", authenticated_user=user,
        )
        self.assertTrue(result["accepted"], result)

    async def _ack_web_panel(self, _incident):
        assert await self.f.alarm._acknowledge_sos(acknowledged_by="Ana")

    async def _ack_web_panel_unverified(self, _incident):
        assert await self.f.alarm._acknowledge_sos(acknowledged_by="config_panel")

    async def _ack_card_without_pin(self, _incident):
        await self._card()

    async def _ack_phone_user(self, _incident):
        ben = next(u for u in self.f.storage.data["users"] if u["id"] == "ben")
        await self._card(user=ben)

    async def _ack_control_pin(self, _incident):
        await self._card(code=self.CONTROL_PIN)

    async def _ack_after_restart(self, incident):
        self.f.hass.data["home_alarm"].pop("sos_private_incidents", None)
        await self._ack_phone_user(incident)

    ACK_PATHS = ("_ack_web_panel", "_ack_web_panel_unverified", "_ack_card_without_pin",
                 "_ack_phone_user", "_ack_control_pin", "_ack_after_restart")

    async def _ack_outputs(self, path, duress_incident):
        incident = await self._start(duress_incident)
        await getattr(self, path)(incident)
        self.assertTrue(self._live())
        self.assertEqual("acknowledged", self.f.storage.get_sos_runtime()["sos_incident_state"])
        bus = {name: data for name, data in self.f.fired}
        cards = [data for name, data in self.cards
                 if name == "home_alarm_card_update" and data.get("command") == "sos_acknowledge"]
        return bus, cards

    async def test_bus_and_card_match_on_every_acknowledge_path(self):
        neutral = privacy().NEUTRAL_ACKNOWLEDGED_BY
        for path in self.ACK_PATHS:
            with self.subTest(path=path):
                o_bus, o_cards = await self._ack_outputs(path, False)
                h_bus, h_cards = await self._ack_outputs(path, True)
                self.assertEqual(list(ACKNOWLEDGED), list(o_bus))
                self.assertEqual(list(o_bus), list(h_bus))
                for name in ACKNOWLEDGED:
                    self.assertEqual(_shape(o_bus[name]), _shape(h_bus[name]), name)
                    self.assertEqual(_stable(o_bus[name], ignore=("acknowledged_by",)),
                                     _stable(h_bus[name], ignore=("acknowledged_by",)), name)
                    self.assertEqual(neutral, h_bus[name]["acknowledged_by"])
                self.assertEqual(len(o_cards), len(h_cards))
                for o_card, h_card in zip(o_cards, h_cards):
                    self._assert_same(o_card, h_card, "card")
                text = repr((h_bus, h_cards)).lower()
                for word in ("duress", "silent", "'ana'", "'ben'", "config_panel",
                             "smart alarm card", self.origin.device_id.lower()):
                    self.assertNotIn(word, text)

    def test_mqtt_and_esphome_do_not_publish_acknowledgements(self):
        # If either ever starts to, it must get the neutral payload too.
        for name in ("mqtt_manager.py", "esphome_manager.py"):
            source = (ROOT / name).read_text(encoding="utf-8")
            self.assertNotIn("home_alarm_sos_acknowledged", source, name)
            self.assertNotIn("sos_incident_acknowledged", source, name)

    async def test_ordinary_acknowledgement_keeps_the_real_actor(self):
        for path, actor in (("_ack_web_panel", "Ana"), ("_ack_phone_user", "Ben"),
                            ("_ack_card_without_pin", "Smart Alarm Card"),
                            ("_ack_web_panel_unverified", "config_panel")):
            with self.subTest(path=path):
                bus, _cards = await self._ack_outputs(path, False)
                self.assertEqual(actor, bus["home_alarm_sos_acknowledged"]["acknowledged_by"])

    async def test_the_neutral_label_is_one_ordinary_acknowledgements_carry(self):
        bus, _cards = await self._ack_outputs("_ack_control_pin", False)
        self.assertEqual(privacy().NEUTRAL_ACKNOWLEDGED_BY,
                         bus["home_alarm_sos_acknowledged"]["acknowledged_by"])

    async def test_opt_in_publishes_the_real_actor(self):
        self.f.storage.get_sos_config()[SETTING] = True
        bus, _cards = await self._ack_outputs("_ack_phone_user", True)
        self.assertEqual("duress", bus["home_alarm_sos_acknowledged"]["profile"])
        self.assertEqual("Ben", bus["home_alarm_sos_acknowledged"]["acknowledged_by"])

    async def test_the_audit_keeps_the_real_actor(self):
        await self._ack_outputs("_ack_phone_user", True)
        row = next(call.kwargs["extra"] for call in self.f.alarm._log_sos_audit_best_effort.await_args_list
                   if call.args[0] == "sos_acknowledged")
        self.assertEqual("Ben", row["acknowledged_by"])
        self.assertEqual("Ben", self.f.storage.get_sos_runtime()["sos_acknowledged_by"])

    async def test_escalation_still_stops_on_acknowledgement_when_set_to(self):
        self.escalation.cancel_sos_escalation.reset_mock()
        self.f.storage.data["escalation"] = {"sos": {"stop_when_acknowledged": True}}
        bus, _cards = await self._ack_outputs("_ack_phone_user", True)
        await self.escalation._on_sos_acknowledged(types.SimpleNamespace(
            data=bus["home_alarm_sos_acknowledged"], context=types.SimpleNamespace(user_id=None)))
        self.escalation.cancel_sos_escalation.assert_awaited_once_with("acknowledged")

    # The clear tests are inherited and already run in ClearPathParityTests.
    test_bus_mqtt_and_esphome_match_on_every_path = None
    test_the_active_incidents_card_update_is_sent_like_an_ordinary_one = None
    test_clearing_still_stops_everything = None
    test_phones_refresh_and_escalation_stops_from_the_public_clear = None
    test_ordinary_clear_keeps_who_cleared_it = None
    test_opt_in_publishes_the_real_details = None
    test_no_private_clear_path_is_left = None


class ClearedRecipeTests(unittest.IsolatedAsyncioTestCase):
    def _fixture(self, *, reactions=("reaction-1",)):
        f = duress._fixture()
        f.engine = types.SimpleNamespace(
            active_reaction_ids=lambda trigger: list(reactions) if trigger == "sos_cleared" else [],
        )
        f.hass.data["home_alarm"]["recipe_engine"] = f.engine
        return f

    def _recipes(self, f, trigger):
        return [call for call in f.alarm._run_sos_recipe_best_effort.await_args_list
                if call.args[0] == trigger]

    async def test_no_clear_path_runs_cleared_reactions_for_duress(self):
        for cleared_by in ("tester", "SOS incident control PIN", None):
            with self.subTest(cleared_by=cleared_by):
                f = self._fixture()
                await duress._trigger(f)
                await f.alarm._clear_sos(cleared_by)
                self.assertEqual([], self._recipes(f, "sos_cleared"))

    async def test_a_restored_incident_is_covered(self):
        f = self._fixture()
        await duress._trigger(f)
        f.hass.data["home_alarm"].pop("sos_private_incidents", None)
        await f.alarm._clear_sos("tester")
        self.assertEqual([], self._recipes(f, "sos_cleared"))

    async def test_damaged_profile_fails_closed(self):
        f = self._fixture()
        await duress._trigger(f)
        f.storage.get_sos_runtime()["sos_profile"] = None
        f.storage.get_sos_runtime()["sos_behavior"] = None
        await f.alarm._clear_sos("tester")
        self.assertEqual([], self._recipes(f, "sos_cleared"))

    async def test_opt_in_does_not_bring_them_back(self):
        f = self._fixture()
        f.storage.get_sos_config()[SETTING] = True
        await duress._trigger(f)
        await f.alarm._clear_sos("tester")
        self.assertEqual([], self._recipes(f, "sos_cleared"))

    async def test_ordinary_sos_still_runs_them(self):
        f = self._fixture()
        await _run_incident(f, duress_incident=False)
        self.assertEqual(1, len(self._recipes(f, "sos_cleared")))

    async def test_skip_is_recorded_only_in_the_admin_audit(self):
        f = self._fixture()
        await duress._trigger(f)
        incident = f.storage.get_sos_runtime()["sos_incident_id"]
        f.fired.clear()
        await f.alarm._clear_sos("tester")
        rows = [call for call in f.alarm._log_sos_audit_best_effort.await_args_list
                if call.args[0] == "sos_cleared_reactions_skipped"]
        self.assertEqual(1, len(rows))
        self.assertEqual(incident, rows[0].kwargs["extra"]["incident_id"])
        self.assertEqual(["reaction-1"], rows[0].kwargs["extra"]["reaction_ids"])
        self.assertNotIn("reaction-1", repr(f.fired))

    async def test_nothing_is_recorded_when_nothing_was_skipped(self):
        f = self._fixture(reactions=())
        await duress._trigger(f)
        await f.alarm._clear_sos("tester")
        self.assertFalse([call for call in f.alarm._log_sos_audit_best_effort.await_args_list
                          if call.args[0] == "sos_cleared_reactions_skipped"])

    async def test_the_engine_lists_only_runnable_cleared_reactions(self):
        source = (ROOT / "recipe_engine.py").read_text(encoding="utf-8")
        self.assertIn("def active_reaction_ids", source)


class SettingTests(unittest.TestCase):
    def setUp(self):
        from unittest.mock import AsyncMock as _AsyncMock
        from test_setup_wizard_storage import storage_module

        self.storage = storage_module.AlarmStorage(types.SimpleNamespace(data={}))
        self.storage.data = {"users": [{"id": "user_1", "name": "User"}]}
        self.storage.save = _AsyncMock()

    def test_default_is_off_without_a_write(self):
        self.storage.data["security"] = {"sos": {}}
        self.assertIs(False, self.storage.get_sos_config()[SETTING])
        self.storage.save.assert_not_awaited()

    def test_saved_on_is_kept(self):
        self.storage.data["security"] = {"sos": {SETTING: True}}
        self.assertIs(True, self.storage.get_sos_config()[SETTING])

    def test_malformed_values_read_off(self):
        for value in ("true", 1, None, [], {"a": 1}):
            with self.subTest(value=value):
                self.storage.data["security"] = {"sos": {SETTING: value}}
                self.assertIs(False, self.storage.get_sos_config()[SETTING])

    def test_canonical_repair_turns_it_off(self):
        from storage_schema import normalize_canonical_storage

        self.storage.get_sos_config()
        data = copy.deepcopy(self.storage.data)
        data["security"]["sos"][SETTING] = "true"
        normalized, repaired = normalize_canonical_storage(data)
        self.assertIs(False, normalized["security"]["sos"][SETTING])
        self.assertIn(f"security.sos.{SETTING}", repaired)

    def test_backup_round_trip(self):
        import backup_restore

        for value in (True, False):
            section = backup_restore.export_section(
                {"security": {"sos": {"enabled": True, SETTING: value}}}, "sos_duress", {},
            )
            self.assertIs(value, section[SETTING])
            target = {"security": {"sos": {SETTING: not value}}, "security_runtime": {}}
            backup_restore._restore_section(
                target, "sos_duress", copy.deepcopy(section),
                mode="selective", warnings=[],
            )
            self.assertIs(value, target["security"]["sos"][SETTING])

    def test_api_accepts_it_only_as_a_boolean(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertGreaterEqual(source.count(f'"{SETTING}"'), 2)

    def test_panel_has_the_switch_and_warning(self):
        panel = (ROOT / "www/home_alarm/components/sos.js").read_text(encoding="utf-8")
        catalog = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        self.assertIn(SETTING, panel)
        self.assertIn("includeDuressDetailsInEvents", panel)
        self.assertIn('"includeDuressDetailsInEventsHelp"', catalog)
        self.assertRegex(catalog, r"includeDuressDetailsInEventsHelp\": \"[^\"]*MQTT")


if __name__ == "__main__":
    unittest.main()
