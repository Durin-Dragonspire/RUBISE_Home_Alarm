"""ESPHome manager and panel firmware: retries, lost updates, countdowns, names."""

from __future__ import annotations

import asyncio
import importlib.abc
import importlib.machinery
import os
import sys
import types
import unittest
from pathlib import Path
from datetime import datetime, timedelta, timezone
from importlib import import_module
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

ROOT = str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm"))
sys.path.insert(0, ROOT)
sys.path.insert(0, os.path.dirname(__file__))

import test_panel_pin_incident_clear as panel_case  # noqa: E402
import test_specialized_lifecycle_boundaries as lifecycle_case  # noqa: E402
from esphome_builder_harness import load_builder_namespace, make_module  # noqa: E402
from test_mobile_active_incidents import RESIDENT_PIN  # noqa: E402

PANEL = "panel_hall"


class _StubModule(types.ModuleType):
    def __getattr__(self, name):
        if name.startswith("__"):
            raise AttributeError(name)
        return type(name, (Exception,), {})


class _Stubs(importlib.abc.MetaPathFinder, importlib.abc.Loader):
    """Stand in for the Home Assistant modules this machine does not have."""

    def find_spec(self, name, path, target=None):
        if name.split(".")[0] in ("homeassistant", "voluptuous"):
            return importlib.machinery.ModuleSpec(name, self, is_package=True)
        return None

    def create_module(self, spec):
        return _StubModule(spec.name)

    def exec_module(self, module):
        pass


def _load_manager():
    """Import the real manager under a private package name."""
    core = sys.modules["homeassistant.core"]
    added = [name for name in ("ServiceCall", "Event", "HomeAssistant") if not hasattr(core, name)]
    before = set(sys.modules)
    finder = _Stubs()
    for name in added:
        setattr(core, name, object)
    package = types.ModuleType("ha_esphome_review")
    package.__path__ = [ROOT]
    rf_bridge = types.ModuleType("ha_esphome_review.rf_bridge")
    rf_bridge.__path__ = [os.path.join(ROOT, "rf_bridge")]
    sys.modules[package.__name__] = package
    sys.modules[rf_bridge.__name__] = rf_bridge
    sys.meta_path.append(finder)
    try:
        return import_module("ha_esphome_review.esphome_manager")
    finally:
        sys.meta_path.remove(finder)
        for name in added:
            delattr(core, name)
        for name in set(sys.modules) - before:
            if name.split(".")[0] in ("homeassistant", "voluptuous"):
                sys.modules.pop(name)


em = _load_manager()
em.async_require_trusted_service_caller = AsyncMock(return_value=None)

DEVICE = {
    "managed_id": PANEL, "label": "Hall", "esphome_node_name": "hall",
    "role": "alarm_panel", "enabled": True, "owner_incarnation_id": "o1",
    "builder_module_id": "b",
}


class _Services:
    def __init__(self):
        self.calls = []
        self.fail = 0

    def has_service(self, _domain, _name):
        return True

    async def async_call(self, domain, name, payload=None, **_kwargs):
        if domain != "esphome":
            return
        if self.fail:
            self.fail -= 1
            raise TimeoutError("timed out")
        self.calls.append((name.removeprefix("hall_"), dict(payload)))

    def sent(self, key):
        return [payload for name, payload in self.calls if name == key]


def _event(event_type="x", **data):
    return SimpleNamespace(event_type=event_type, data=data, context=SimpleNamespace(user_id=None))


def _call(**data):
    return SimpleNamespace(data=data, context=SimpleNamespace(user_id=None))


class _ManagerCase(panel_case._PanelCase):
    async def asyncSetUp(self):
        patcher = patch.object(panel_case, "PANEL", PANEL)
        patcher.start()
        self.addCleanup(patcher.stop)
        await super().asyncSetUp()
        self.services = self.f.hass.services = _Services()
        self.f.hass.states = SimpleNamespace(get=lambda _entity: None)
        self.f.storage.data["esphome_manager"] = {
            "devices": {PANEL: em.normalize_esphome_managed_device(DEVICE, existing=DEVICE)}
        }
        self.m = em.ESPHomeManager(self.f.hass, self.f.storage)
        self.m._started = True
        self.m._esphome_ha_action_permission = lambda _device: {
            "allowed": True, "entry_state": "loaded", "status": "enabled",
        }
        self.device = self.f.storage.data["esphome_manager"]["devices"][PANEL]
        self.bus = []
        self.f.hass.bus.async_fire = lambda name, data=None, **_kwargs: self.bus.append((name, data))

    async def asyncTearDown(self):
        tasks = [*self.m._recovery_tasks.values(), *self.m._transport_sync_tasks.values()]
        for task in tasks:
            task.cancel()
        await asyncio.gather(*tasks, return_exceptions=True)
        for handle in self.m._connection_expiry_handles.values():
            handle.cancel()
        await super().asyncTearDown()

    async def _probe(self):
        await self.m._handle_transport_probe(self.device, _call(boot_id="1"), self.m._generation)
        await asyncio.gather(*list(self.m._transport_sync_tasks.values()))

    def _connection(self):
        return self.m._resolve_device_connection(self.device)["connection_state"]

    async def _state(self, state, event_type="home_alarm_state_changed"):
        await self.m._on_alarm_state_update(_event(event_type, new_state=state))


class PinRetryTests(_ManagerCase):
    async def asyncSetUp(self):
        await super().asyncSetUp()
        self.expiry = (datetime.now(timezone.utc) + timedelta(seconds=30)).isoformat(timespec="seconds")

    async def _disarm(self, code, request_id="9:1"):
        data = {"pending_action_id": request_id, "expires_at": self.expiry, "source": "keypad"}
        if code is not None:
            data["code"] = code
        await self.m._handle_control_intent(self.device, "disarm", data, hardware_origin=True)
        return [p for name, p in self.services.calls if name.startswith("command_result")][-1]["result"]

    async def test_the_right_pin_works_after_a_wrong_one_on_the_same_request(self):
        self.assertEqual(await self._disarm("000000"), "invalid_pin")
        self.assertEqual(await self._disarm(RESIDENT_PIN), "accepted")
        self.assertEqual(self.f.alarm._state, "disarmed")

    async def test_the_right_pin_works_after_a_missing_one(self):
        self.assertEqual(await self._disarm(None), "rejected")
        self.assertEqual(await self._disarm(RESIDENT_PIN), "accepted")

    async def test_a_repeated_request_with_the_same_code_is_not_a_new_attempt(self):
        run = self.f.alarm.async_execute_card_command
        self.f.alarm.async_execute_card_command = AsyncMock(side_effect=run)
        for _ in range(3):
            self.assertEqual(await self._disarm("000000"), "invalid_pin")
        self.assertEqual(self.f.alarm.async_execute_card_command.await_count, 1)

    async def test_an_accepted_request_is_never_run_again(self):
        run = self.f.alarm.async_execute_card_command
        self.f.alarm.async_execute_card_command = AsyncMock(side_effect=run)
        self.assertEqual(await self._disarm(RESIDENT_PIN), "accepted")
        self.assertEqual(await self._disarm("000000"), "accepted")
        self.assertEqual(self.f.alarm.async_execute_card_command.await_count, 1)

    async def test_each_new_wrong_code_still_counts_as_an_attempt(self):
        run = self.f.alarm.async_execute_card_command
        self.f.alarm.async_execute_card_command = AsyncMock(side_effect=run)
        for code in ("000001", "000002", "000003"):
            await self._disarm(code)
        self.assertEqual(self.f.alarm.async_execute_card_command.await_count, 3)

    async def test_no_trace_of_a_code_is_stored(self):
        await self._disarm("000000")
        entry, = self.f.storage.data["esphome_manager"]["command_ledger"].values()
        self.assertEqual(set(entry), {
            "action", "managed_device_id", "status", "expires_at", "claimed_at",
            "retain_until", "completed_at", "outcome",
        })


class LostUpdateTests(_ManagerCase):
    async def asyncSetUp(self):
        await super().asyncSetUp()
        await self._probe()
        self.assertEqual(self._connection(), "online")
        self.services.calls.clear()

    async def test_the_next_state_is_sent_after_one_timeout(self):
        self.services.fail = 1
        await self._state("pending")
        await self._state("disarmed")
        self.assertEqual(
            [p["alarm_state"] for p in self.services.sent("alarm_state_update")], ["disarmed"])

    async def test_a_lost_state_shows_and_is_resent_at_the_next_probe(self):
        self.services.fail = 1
        await self._state("pending")
        self.assertEqual(self._connection(), "degraded")
        self.assertIn(PANEL, self.m._recovery_tasks)
        await self._probe()
        self.assertEqual(
            [p["alarm_state"] for p in self.services.sent("alarm_state_update")],
            [self.f.alarm._state])
        self.assertEqual(self._connection(), "online")

    async def test_a_lost_pin_rule_is_resent_at_the_next_probe(self):
        self.m._last_command_policy_fingerprint = None
        self.services.fail = 1
        await self.m._on_config_changed(_event())
        self.assertEqual(self.services.sent("command_policy_update"), [])
        await self._probe()
        self.assertEqual(len(self.services.sent("command_policy_update")), 1)

    async def test_a_state_lost_during_a_resend_leaves_the_node_unsynchronized(self):
        send = self.services.async_call

        async def lose_one_meanwhile(domain, name, payload=None, **kwargs):
            if name == "hall_command_policy_update" and not self.lost:
                self.lost = True
                self.services.async_call = send
                self.services.fail = 1
                await self._state("pending")
            await send(domain, name, payload, **kwargs)

        self.lost = False
        self.services.async_call = lose_one_meanwhile
        self.assertFalse(await self.m._async_sync_current_security_state(self.device))
        self.assertTrue(self.lost)

    async def test_a_lost_sensor_message_does_not_degrade_the_node(self):
        self.services.fail = 1
        await self.m._on_sensor_activity(_event(sensor_id="s1", state="open"))
        self.assertEqual(self._connection(), "online")

    async def _other_activity(self, role, source):
        self.device["role"] = role
        await self.m._on_other_sensor_activity(
            _event(sensor_id="back_door", sensor_name="Back door", state="open", source_type=source))
        return [row["sensor_id"] for row in self.services.sent("sensor_activity")]

    async def test_a_state_checker_hears_sensors_from_every_source(self):
        # The YAML Builder offers a light for each of them.
        for source in ("ha_entity_state", "mqtt_state", "camera_detection", None):
            with self.subTest(source=source):
                self.services.calls.clear()
                self.assertEqual(await self._other_activity("state_checker", source), ["back_door"])

    async def test_a_duress_button_never_shows_on_a_device(self):
        # Its name on a screen would tell whoever stands there that help was called.
        sos = self.f.storage.get_sos_config()
        sos["enabled"] = True
        self.f.storage.data["sensor_manager"] = {"sensors": {"mqtt_button": {"bindings": [
            {"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.button"}}]}}}
        fob = {"kind": "rf_bridge_event", "config": {"sensor_id": "fob", "variant": "B"}}
        for source, seen in (
            ({"kind": "managed_sensor", "config": {"managed_sensor_id": "mqtt_button"}, "profile": "duress"}, False),
            ({"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.button"}, "profile": "duress"}, False),
            ({"kind": "managed_sensor", "config": {"managed_sensor_id": "mqtt_button"}, "behavior": "silent_duress"}, False),
            ({"kind": "managed_sensor", "config": {"managed_sensor_id": "mqtt_button"}, "profile": "sos"}, True),
            ({"kind": "managed_sensor", "config": {"managed_sensor_id": "other"}, "profile": "duress"}, True),
        ):
            with self.subTest(source=source):
                self.services.calls.clear()
                sos["trigger_sources"] = [{"alarm_participation": "also_alarm_sensor", **source}]
                self.device["role"] = "state_checker"
                await self.m._on_other_sensor_activity(_event(
                    sensor_id="mqtt_button", sensor_name="Help", state="on", source_type="mqtt_state"))
                self.assertEqual(bool(self.services.sent("sensor_activity")), seen)
        self.device["role"] = "alarm_panel"
        sos["trigger_sources"] = [{**fob, "profile": "duress"}]
        for variant, public, seen in (("B", False, False), ("A", False, True), ("B", True, True)):
            with self.subTest(variant=variant, public=public):
                self.services.calls.clear()
                sos["include_duress_details_in_events"] = public
                await self.m._on_sensor_activity(_event(
                    sensor_id="fob", sensor_name="Key fob", state="on", variant=variant))
                self.assertEqual(bool(self.services.sent("sensor_activity")), seen)

    async def test_an_rf_sensor_is_not_sent_twice(self):
        self.assertEqual(await self._other_activity("state_checker", "rf_event"), [])

    async def test_other_sensors_do_not_wake_a_keypad(self):
        self.assertEqual(await self._other_activity("alarm_panel", "ha_entity_state"), [])

    async def test_a_silent_node_keeps_its_retry_pause(self):
        self.m._transport_runtime[PANEL]["last_probe_at"] = "2020-01-01T00:00:00+00:00"
        self.services.fail = 1
        await self._state("pending")
        await self._state("disarmed")
        self.assertEqual(self.services.sent("alarm_state_update"), [])


class CountdownTests(_ManagerCase):
    async def _remaining(self, entity_state, event_state, event_type="home_alarm_state_changed"):
        self.f.alarm._deadline = datetime.now(timezone.utc) + timedelta(seconds=30)
        self.f.alarm._state = entity_state
        await self._state(event_state, event_type)
        return self.services.sent("alarm_state_update")[-1]["remaining_seconds"]

    async def test_entry_and_exit_delays_carry_the_seconds_left(self):
        for state in ("pending", "arming_away", "arming_home"):
            with self.subTest(state=state):
                self.assertIn(await self._remaining(state, state), (29, 30))

    async def test_no_countdown_is_sent_for_another_state(self):
        self.assertEqual(await self._remaining("triggered", "triggered"), -1)

    async def test_a_late_event_does_not_borrow_the_next_countdown(self):
        self.assertEqual(await self._remaining("pending", "arming_away"), -1)


class DuressEventTests(_ManagerCase):
    async def _press(self, **data):
        self.f.alarm._trigger_sos = AsyncMock(return_value=True)
        self.bus.clear()
        await self.m._handle_incoming(
            self.device, "keypad_intent", _call(pending_action_id="7", **data), self.m._generation)
        args = self.f.alarm._trigger_sos.await_args.args
        events = {name: data for name, data in self.bus if name.startswith("home_alarm_esphome")}
        self.assertEqual(
            set(events), {"home_alarm_esphome_intent", "home_alarm_esphome_keypad_intent"})
        return args[1]["profile"], args[2], events

    def _sos(self, **settings):
        self.f.storage.get_sos_config().update(settings)

    async def test_a_duress_key_reads_as_an_ordinary_sos(self):
        for data in (
            {"intent": "duress"},
            {"intent": "hidden_action", "profile": "duress", "gesture": "duress_hold"},
            {"intent": "sos", "behavior": "silent_duress", "source": "duress_button"},
            {"payload": {"intent": "duress", "pending_action_id": "7"}},
        ):
            with self.subTest(data=data):
                _profile, _behavior, events = await self._press(**data)
                self.assertNotIn("duress", repr(events).lower())

    async def test_the_alarm_still_gets_the_real_duress(self):
        profile, _behavior, _events = await self._press(intent="duress")
        self.assertEqual(profile, "duress")

    async def test_opting_in_publishes_the_details(self):
        self._sos(include_duress_details_in_events=True)
        _profile, _behavior, events = await self._press(intent="duress")
        self.assertIn("duress", repr(events))

    async def test_an_ordinary_sos_is_published_unchanged(self):
        data = {"intent": "sos", "behavior": "loud_panic", "gesture": "corner"}
        _profile, _behavior, events = await self._press(**data)
        self.assertEqual(
            events["home_alarm_esphome_keypad_intent"]["payload"], {**data, "pending_action_id": "7"})

    async def test_buttons_follow_the_sos_settings(self):
        self._sos(sos_behavior="incident_only", duress_behavior="standalone_sos")
        self.assertEqual((await self._press(intent="sos"))[1], "incident_only")
        self.assertEqual((await self._press(intent="duress"))[1], "standalone_sos")

    async def test_a_behavior_in_the_yaml_wins(self):
        self._sos(sos_behavior="incident_only")
        self.assertEqual((await self._press(intent="sos", behavior="loud_panic"))[1], "loud_panic")


class NodeNameTests(unittest.TestCase):
    def test_a_leading_digit_is_kept_as_the_firmware_keeps_it(self):
        for name in ("2nd-floor-panel", "2nd floor panel"):
            device = em.normalize_esphome_managed_device(
                {"label": "Upstairs", "role": "alarm_panel", "esphome_node_name": name})
            self.assertEqual(device["esphome_node_name"], "2nd_floor_panel")

    def test_the_manager_and_the_firmware_agree_on_the_name(self):
        builder = load_builder_namespace()
        module = make_module(builder, "alarm_panel", "2nd floor panel")
        yaml_text = builder["_generate_esphome_yaml"](module)[0]
        node = em._slugify_node_name("2nd floor panel")
        self.assertIn(f"action: home_alarm.{node}_transport_probe", yaml_text)

    def test_a_home_assistant_entry_reports_the_same_name(self):
        entry = SimpleNamespace(data={"device_name": "2nd-floor-panel"})
        self.assertEqual(em._esphome_config_entry_identity(entry)["node_name"], "2nd_floor_panel")


class DiscoveryTests(unittest.IsolatedAsyncioTestCase):
    async def _found(self, manager):
        device = SimpleNamespace(
            id="d1", name="Hall", name_by_user=None, manufacturer="Espressif", model="esp32",
            identifiers=set(), config_entries={"e1"}, connections=set())
        entry = SimpleNamespace(
            entry_id="e1", domain="esphome", title="Hall", unique_id="aa:bb",
            data={"device_name": "hall", "host": "192.0.2.4"},
            state=SimpleNamespace(value="loaded"), options={})
        entity = SimpleNamespace(
            entity_id="sensor.hall_wifi", device_id="d1", platform="esphome",
            unique_id="AA:BB:CC:DD:EE:FF-sensor-wifi", name=None, original_name="Wifi",
            disabled_by=None)
        devices = SimpleNamespace(devices={"d1": device}, async_get={"d1": device}.get)
        entities = SimpleNamespace(entities={"a": entity})
        helpers = types.ModuleType("homeassistant.helpers")
        helpers.__path__ = []
        modules = {"homeassistant.helpers": helpers}
        for name, registry in (("device_registry", devices), ("entity_registry", entities)):
            module = types.ModuleType(f"homeassistant.helpers.{name}")
            module.async_get = lambda _hass, registry=registry: registry
            setattr(helpers, name, module)
            modules[module.__name__] = module
        hass = SimpleNamespace(
            services=SimpleNamespace(async_services=dict),
            config_entries=SimpleNamespace(
                async_entries=lambda _domain=None: [entry], async_get_entry={"e1": entry}.get),
            states=SimpleNamespace(get=lambda _entity: None))
        with patch.dict(sys.modules, modules):
            result = await em.async_discover_esphome_devices(
                hass, SimpleNamespace(get_esphome_manager=lambda: manager))
        return [row["label"] for row in result["devices"]]

    async def test_a_removed_device_stays_out_of_discovery(self):
        row = {"managed_id": "m1", "ha_device_id": "d1", "esphome_node_name": "hall", "label": "Hall"}
        self.assertEqual(await self._found({}), ["Hall"])
        for collection in ("excluded_devices", "suppression_tombstones"):
            with self.subTest(collection=collection):
                self.assertEqual(await self._found({collection: {"m1": row}}), [])


class RestoreConflictTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_conflicting_restore_is_refused_with_its_reason(self):
        def refuse(*_args, **_kwargs):
            raise ValueError("ESPHome node/service prefix is already managed")

        manager = {"devices": {}, "excluded_devices": {"reader": {"label": "Reader"}}}
        storage = SimpleNamespace(
            data={"esphome_manager": manager}, get_esphome_manager=lambda: manager,
            get_panel_sync_state=lambda: {"revision": 0})
        namespace = {
            "HomeAssistantView": object, "DOMAIN": "home_alarm",
            "_require_admin_session": lambda _request: None,
            "_get_storage": lambda _hass: storage,
            "_request_json_object": lambda request: request.json(),
            "utcnow": lambda: datetime.now(timezone.utc),
            "parse_datetime": datetime.fromisoformat,
            "_error": lambda message, status: (status, message),
            "_no_cache_json": lambda payload: payload,
            "audit_snapshot_for_section": lambda *_args: {},
            "_validate_unique_esphome_device": refuse,
        }
        for name in ("copy", "hashlib", "hmac", "json", "uuid", "timedelta"):
            namespace[name] = getattr(lifecycle_case, name)
        lifecycle_case.definitions("api.py", {"AlarmESPHomeManagerDeviceView"}, namespace)
        view = namespace["AlarmESPHomeManagerDeviceView"]()
        request = lifecycle_case.Request(
            {"action": "lifecycle_preview", "lifecycle_action": "restore", "id": "reader"})
        request.app = {"hass": SimpleNamespace(data={})}
        preview = await view.post(request)
        request.payload = {
            "action": "restore", "id": "reader", "preview_token": preview["preview_token"]}
        self.assertEqual(
            await view.post(request), (400, "ESPHome node/service prefix is already managed"))
        self.assertIn("reader", manager["excluded_devices"])


class BuilderSaveTests(unittest.IsolatedAsyncioTestCase):
    """What the YAML Builder's own endpoint keeps, on the real storage schema."""

    def setUp(self):
        methods = {"copy": lifecycle_case.copy, "utcnow": lambda: datetime.now(timezone.utc)}
        lifecycle_case.definitions(
            "storage.py", {"_ensure_esphome_builder_schema", "get_esphome_builder"}, methods)
        store = type("Store", (), {
            name: methods[name] for name in ("_ensure_esphome_builder_schema", "get_esphome_builder")})
        self.storage = store()
        self.storage.data = {}
        self.saved = AsyncMock()
        namespace = load_builder_namespace()
        namespace.update({
            "HomeAssistantView": object, "HomeAssistant": object,
            "_require_admin_session": lambda _request: None,
            "_get_storage": lambda _hass: self.storage,
            "_request_json_object": lambda request: request.json(),
            "_error": lambda message, status: (status, message),
            "_no_cache_json": lambda payload: payload,
            "_stage_specialized_receipt_outcome": lambda *_args: None,
            "_save_api_config": self.saved,
            "_builder_payload": lambda storage: {},
        })
        lifecycle_case.definitions(
            "api.py", {"AlarmESPHomeBuilderModuleView", "_find_esphome_module"}, namespace)
        self.namespace = namespace
        self.view = namespace["AlarmESPHomeBuilderModuleView"]()

    async def post(self, **body):
        request = lifecycle_case.Request(body)
        request.app = {"hass": SimpleNamespace(data={})}
        result = await self.view.post(request)
        self.assertEqual(result, {"result": "ok"})
        return self.storage.data["esphome_builder"]["modules"]

    async def test_an_edit_is_kept(self):
        module = make_module(self.namespace, "alarm_panel", "Front keypad")
        [stored] = await self.post(action="create", module=module)
        edited = lifecycle_case.copy.deepcopy(stored)
        edited["config"]["keypad_row_gpios"] = ["GPIO33", *stored["config"]["keypad_row_gpios"][1:]]
        edited["config"]["gpio_assignment_sources"]["keypad_row_0"] = "custom"
        [stored] = await self.post(action="update", id=stored["id"], module=edited)
        self.assertEqual("GPIO33", stored["config"]["keypad_row_gpios"][0])

    async def test_a_duplicate_is_kept_beside_the_original(self):
        module = make_module(self.namespace, "relay", "Hall radio")
        [stored] = await self.post(action="create", module=module)
        modules = await self.post(action="duplicate", id=stored["id"])
        self.assertEqual(["Hall radio", "Hall radio 2"], [item["label"] for item in modules])
        self.assertEqual(2, len({item["id"] for item in modules}))
        [left] = await self.post(action="delete", id=stored["id"])
        self.assertEqual("Hall radio 2", left["label"])


class FirmwareCountdownTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        builder = load_builder_namespace()
        cls.builder = builder
        panel = make_module(builder, "alarm_panel", "Panel", config={
            "speaker_enabled": True, "speaker_gpio": "GPIO25"})
        checker = make_module(builder, "state_checker", "Checker")
        checker["config"]["led_count"] = 1
        checker["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
        cls.panel = builder["_generate_esphome_yaml"](panel)[0]
        cls.checker = builder["_generate_esphome_yaml"](
            checker, managed_sensor_ids={"front_door"})[0]

    def test_both_delays_count_down(self):
        for name, text in (("panel", self.panel), ("checker", self.checker)):
            with self.subTest(name):
                self.assertIn(
                    'bool counting = alarm_state == "pending" || alarm_state.find("arming") == 0;', text)
                self.assertIn("if (counting && id(pending_remaining) > 0 && now - last", text)
                self.assertIn('"TIME TO DISARM"', text)

    def test_the_speaker_beeps_in_both_delays(self):
        self.assertIn("if (true && counting && id(pending_remaining) >= 0) {", self.panel)

    def test_typed_digits_replace_the_countdown(self):
        self.assertIn("&& id(pending_action).empty() && id(entered_pin).empty()) {", self.panel)

    def test_a_heartbeat_leaves_a_half_typed_pin(self):
        self.assertLess(
            self.panel.index("bool state_changed = id(current_alarm_state) != alarm_state;"),
            self.panel.index("id(current_alarm_state) = alarm_state;"))
        self.assertIn('(state_changed || kind == "state_changed") && (', self.panel)

    def test_no_placeholder_is_left_in_the_firmware(self):
        for text in (self.panel, self.checker):
            for name in ("$entry_title", "$pending_title", "$msg_"):
                self.assertNotIn(name, text)


# These bases only carry fixtures here. Their own modules run them.
del _ManagerCase


if __name__ == "__main__":
    unittest.main()
