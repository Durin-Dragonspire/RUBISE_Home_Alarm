"""RF Bridge regressions through the real runtime, storage and HTTP handlers."""
from __future__ import annotations

import ast
import asyncio
import copy
import importlib
import json
import sys
import tempfile
import types
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from tests.rf_backup_test_support import Request, View, definitions
from tests.test_storage_contract_runtime import (
    _runtime as storage_runtime, canonical_value, storage_module,
)


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
# Storage reads the RF defaults from its own package.
STORAGE_RF_PACKAGE = storage_module.__package__ + ".rf_bridge"
if STORAGE_RF_PACKAGE not in sys.modules:
    _package = types.ModuleType(STORAGE_RF_PACKAGE)
    _package.__path__ = [str(ROOT / "rf_bridge")]
    sys.modules[STORAGE_RF_PACKAGE] = _package
PACKAGE = "_rf_runtime_regression_test"


class _Stub(types.ModuleType):
    """Home Assistant module whose names are only needed as placeholders."""

    __path__: list = []

    def __getattr__(self, name):
        if name.startswith("__"):
            raise AttributeError(name)
        return type(name, (Exception,), {})


def _load_rf_bridge():
    timers = []

    def call_later(_hass, delay, action):
        timer = asyncio.get_running_loop().call_later(delay, action, None)
        timers.append(timer)
        return timer.cancel

    def track_interval(_hass, action, interval):
        async def run():
            while True:
                await asyncio.sleep(interval.total_seconds())
                await action(None)

        task = asyncio.ensure_future(run())
        return task.cancel

    names = [
        "homeassistant", "homeassistant.components", "homeassistant.components.http",
        "homeassistant.components.binary_sensor", "homeassistant.const",
        "homeassistant.core", "homeassistant.exceptions", "homeassistant.helpers",
        "homeassistant.helpers.entity", "homeassistant.helpers.entity_platform",
        "homeassistant.helpers.event", "homeassistant.util", "homeassistant.util.dt",
    ]
    stubs = {name: _Stub(name) for name in names}
    stubs["homeassistant.components.http"].HomeAssistantView = View
    stubs["homeassistant.components.binary_sensor"].BinarySensorEntity = type(
        "BinarySensorEntity", (), {"available": True})
    stubs["homeassistant.const"].__dict__["__version__"] = "test"
    stubs["homeassistant.core"].callback = lambda function: function
    stubs["homeassistant.helpers.event"].async_call_later = call_later
    stubs["homeassistant.helpers.event"].async_track_time_interval = track_interval
    from datetime import datetime, timezone

    dt = stubs["homeassistant.util.dt"]
    dt.utcnow = lambda: datetime.now(timezone.utc)
    dt.now = dt.utcnow
    dt.as_local = lambda value: value
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    stubs["homeassistant.util"].dt = dt
    package = types.ModuleType(PACKAGE)
    package.__path__ = [str(ROOT)]
    with patch.dict(sys.modules, {**stubs, PACKAGE: package}):
        module = importlib.import_module(f"{PACKAGE}.rf_bridge")
        importlib.import_module(f"{PACKAGE}.rf_bridge.views")
        importlib.import_module(f"{PACKAGE}.rf_bridge.binary_sensor")
        loaded = {name: value for name, value in sys.modules.items()
                  if name.startswith(PACKAGE)}
    sys.modules.update(loaded)
    return module


rf_bridge = _load_rf_bridge()
services = sys.modules[f"{PACKAGE}.rf_bridge.services"]
views = sys.modules[f"{PACKAGE}.rf_bridge.views"]
rf_binary = sys.modules[f"{PACKAGE}.rf_bridge.binary_sensor"]
const = sys.modules[f"{PACKAGE}.rf_bridge.const"]
schema = sys.modules[f"{PACKAGE}.rf_bridge.schema"]
PairingManager = sys.modules[f"{PACKAGE}.rf_bridge.pairing_manager"].PairingManager

OPEN = "9732089:1"
CLOSED = "9732094:1"
SHARED = "8123457:2"
OTHER = "5242893:1"


class _States(dict):
    def async_all(self, domain):
        return [row for key, row in self.items() if key.startswith(domain + ".")]


class _Services:
    def __init__(self):
        self.handlers = {}

    def async_register(self, _domain, name, handler, **_kwargs):
        self.handlers[name] = handler

    def has_service(self, _domain, name):
        return name in self.handlers

    def async_remove(self, _domain, name):
        self.handlers.pop(name, None)


class _Alarm:
    entity_id = "alarm_control_panel.rubise"

    def __init__(self, delay=0.0):
        self.events = []
        self.delay = delay

    async def _process_normalized_sensor_event(self, event):
        await asyncio.sleep(self.delay)
        self.events.append(event)


def frames(*codes):
    return [{"v": code, "t": index * 50} for index, code in enumerate(codes)]


def paired(codes, *, sensor_type="pir", triggers=None, seeds=None, name="Hall"):
    manager = PairingManager()
    manager.ensure_model(
        "sensor",
        ownership={
            "primary_codes": codes,
            "trigger_capable_codes": codes if triggers is None else triggers,
        },
        user_type=sensor_type,
    )
    if seeds:
        manager.seed_pairing_buckets("sensor", *seeds)
    return schema.normalize_sensor_record("sensor", {
        "name": name, "type": sensor_type, "signature": list(codes),
        "baseline": list(codes), "model": manager.export_model("sensor"),
    })


class RFRuntimeCase(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        backup = patch.object(services, "BACKUP_DIR", Path(folder.name))
        backup.start()
        self.addCleanup(backup.stop)
        self.storage = storage_runtime(canonical_value())
        await self.storage.load()
        self.storage.data["rf_bridge"] = {
            **copy.deepcopy(const.STORAGE_DEFAULT), "enabled": True,
        }
        self.hass = self.storage._hass
        self.alarm = _Alarm()
        self.hass.data = {"home_alarm": {"alarm_entity": self.alarm, "storage": self.storage}}
        self.hass.states = _States()
        self.hass.services = _Services()
        self.hass.loop = asyncio.get_running_loop()
        self.hass.async_create_task = asyncio.ensure_future

        async def executor(function, *args):
            return function(*args)

        self.hass.async_add_executor_job = executor
        self.manager = rf_bridge.HomeAlarmRFBridgeManager(self.hass, self.storage)

    async def asyncTearDown(self):
        await self.manager.async_unload()
        await self.storage.async_shutdown()

    @property
    def rf(self):
        return self.storage.get_rf_bridge()

    async def start(self, **sensors):
        self.rf["paired_sensors"].update(sensors)
        await self.manager.async_setup()
        self.hass.data["home_alarm"]["rf_bridge_manager"] = self.manager
        self.clock = 1_000_000.0

    async def receive(self, *codes, device="relay"):
        """One radio burst, an hour after the previous one."""
        self.clock += 3600
        with patch.object(services, "utc_timestamp", return_value=self.clock):
            await self.manager.async_handle_relay_ingress(
                {}, {"device": device, "payload": frames(*codes)}
            )

    async def alarm_events(self, *codes):
        """The events the alarm receives for one burst."""
        before = len(self.alarm.events)
        with patch.object(services, "MULTIBRIDGE_MERGE_WINDOW_SEC", 0):
            await self.receive(*codes)
            runtime = self.manager.integrated_runtime
            for _ in range(200):
                if not runtime.pending_sensor_events and not runtime.tasks:
                    break
                await asyncio.sleep(0.01)
        return self.alarm.events[before:]

    async def post(self, view, payload):
        return await getattr(views, view)(self.hass).post(Request(payload))


class DoorStateTests(RFRuntimeCase):
    async def test_shared_code_never_turns_an_opening_into_closed(self):
        await self.start(door=paired(
            [OPEN, CLOSED, SHARED], sensor_type="door", triggers=[OPEN, CLOSED],
            seeds=([OPEN], [CLOSED]),
        ))
        model = self.manager.integrated_runtime.pairing_manager._sensor_models["door"]
        model.state_model.semantic_state_by_bucket = {"A": "open", "B": "closed"}
        self.manager.integrated_runtime.pairing_manager.set_semantic_state_mapping(
            "door", {"A": "open", "B": "closed"})

        for _ in range(12):
            closing = await self.alarm_events(CLOSED, SHARED, CLOSED)
            self.assertEqual([event["state"] for event in closing], ["closed"])
        for _ in range(12):
            opening = await self.alarm_events(OPEN, SHARED, OPEN)
            self.assertEqual([event["state"] for event in opening], ["open"])

    async def test_poisoned_stored_door_heals_on_load(self):
        record = paired([OPEN, CLOSED, SHARED], sensor_type="door",
                        triggers=[OPEN, CLOSED], seeds=([OPEN], [CLOSED]))
        # What the old learning left behind: the opening code on the closed side.
        state = record["model"]["state_model"]
        state["bucket_a_codes"] = [OPEN]
        state["bucket_b_codes"] = [CLOSED, SHARED, OPEN]
        state["bucket_support"] = {OPEN: {"A": 3, "B": 9}, SHARED: {"A": 9, "B": 9}}
        state["semantic_mapping_source"] = "manual"
        state["manual_bucket_semantics"] = {"A": "open", "B": "closed"}
        await self.start(door=record)
        self.manager.integrated_runtime.pairing_manager.set_semantic_state_mapping(
            "door", {"A": "open", "B": "closed"})

        opening = await self.alarm_events(OPEN, SHARED, OPEN)

        self.assertEqual([event["state"] for event in opening], ["open"])

    async def test_door_paired_with_a_shared_side_is_not_reported_closed(self):
        # An install paired before the fix: the shared code became side A and
        # the real opening code cannot trigger.
        await self.start(door=paired(
            [SHARED, CLOSED, OPEN], sensor_type="door", triggers=[SHARED, CLOSED],
            seeds=([SHARED], [CLOSED]),
        ))
        for _ in range(10):
            await self.alarm_events(CLOSED, SHARED, CLOSED)
            await self.alarm_events(OPEN, SHARED, OPEN)

        opening = await self.alarm_events(OPEN, OPEN)

        self.assertEqual([event["state"] for event in opening], [None])


class PairingOutcomeTests(RFRuntimeCase):
    async def pair(self, bursts, profile):
        await self.start()
        manager = self.manager.integrated_runtime.pairing_manager
        await self.hass.data["home_alarm"]["rf_bridge_start_pairing"](
            {"profile": profile, "window_seconds": 60})
        started_at = manager._started_at
        for index, codes in enumerate(bursts):
            manager.ingest_burst(codes=list(codes), ts=started_at + 1 + index * 4,
                                 device="relay", payload_items=frames(*codes))
        manager._started_at = 1.0
        for _ in range(30):
            await asyncio.sleep(0.1)
            if self.outcome():
                break
        return self.outcome()

    def outcome(self):
        return self.manager.integrated_runtime.pairing_ui.get("last_result")

    async def test_code_heard_on_both_sides_is_not_a_door_side(self):
        bursts = [(code, code, SHARED) for code in (CLOSED, OPEN) * 5]

        result = await self.pair(bursts, "door_contact")

        self.assertEqual(result["status"], "pending_confirmation")
        self.assertEqual(set(result["trigger_capable_codes"]), {OPEN, CLOSED})

    async def test_door_without_two_clean_sides_asks_for_review(self):
        # Only one side has a code of its own.
        bursts = [codes for _ in range(5)
                  for codes in ((SHARED, SHARED, SHARED), (CLOSED, CLOSED, SHARED))]

        result = await self.pair(bursts, "door_contact")

        self.assertNotIn(result["status"], {"succeeded", "pending_confirmation"})

    async def test_failed_save_is_reported(self):
        async def refuse(*_args, **_kwargs):
            raise OSError("disk full")

        with patch.object(services.RFPersistenceCoordinator, "flush_durable", refuse), \
                self.assertLogs(services._LOGGER, "ERROR"):
            result = await self.pair([(OPEN, OPEN)] * 6, "auto")

        self.assertEqual((result or {}).get("status"), "failed")
        self.assertEqual(result["reason"], "save_failed")
        self.assertEqual(self.rf["paired_sensors"], {})
        self.assertIn(const.EVENT_PAIRING_FAILED, [name for name, _ in self.hass.bus.events])

    async def test_failed_review_save_still_reports_the_outcome(self):
        async def refuse(*_args, **_kwargs):
            raise OSError("disk full")

        with patch.object(services.RFPersistenceCoordinator, "flush_durable", refuse), \
                self.assertLogs(services._LOGGER, "ERROR"):
            await self.pair([(OPEN, OPEN)] * 6, "pir_motion")
            await asyncio.sleep(0.01)

        self.assertIn(const.EVENT_PAIRING_FAILED, [name for name, _ in self.hass.bus.events])


class PairingResultTests(RFRuntimeCase):
    async def test_a_running_attempt_does_not_show_the_previous_one(self):
        await self.start()
        old = {"status": "needs_review", "reason": "door_missing_second_state"}
        self.rf["pairing_reviews"] = [
            {"id": "old", "status": "pending", "created_ts": 1, "last_result": old}]
        domain = self.hass.data["home_alarm"]
        domain["data"] = self.rf
        view = views.RFBridgePairingResultView(self.hass)
        seen = []
        failed = {"status": "failed", "reason": "no_ingest_activity"}
        for ui in ({"active": True, "started_at": 5}, {"active": False, "started_at": 5},
                   {"active": False, "started_at": 5, "last_result": failed}, {"active": False}):
            domain["pairing_ui"] = ui
            seen.append((await view.get(Request())).payload.get("status"))

        self.assertEqual(seen, ["none", "none", "failed", "needs_review"])


class DoorStateNowTests(RFRuntimeCase):
    """The question at the end of pairing: is the door open or closed right now?"""

    async def answer(self, state, sensor_id="door"):
        return await self.post("RFBridgeSensorUpdateView", {
            "sensor_id": sensor_id, "semantic_mapping_action": "now", "door_state": state})

    async def start_door(self):
        await self.start(door=paired(
            [OPEN, CLOSED, SHARED], sensor_type="door", triggers=[OPEN, CLOSED], seeds=([OPEN], [CLOSED])))

    async def test_answer_gives_the_last_side_heard_its_meaning(self):
        await self.start_door()
        await self.alarm_events(OPEN, SHARED, OPEN)
        await self.alarm_events(CLOSED, SHARED, CLOSED)
        await self.alarm_events(OTHER)

        response = await self.answer("closed")

        self.assertEqual(response.status, 200, response.payload)
        closing = await self.alarm_events(CLOSED, CLOSED)
        opening = await self.alarm_events(OPEN, OPEN)
        self.assertEqual([[event["state"] for event in events] for events in (closing, opening)],
                         [["closed"], ["open"]])

    async def test_moving_the_door_before_answering_counts(self):
        await self.start_door()
        await self.receive(CLOSED, CLOSED)
        await self.receive(OPEN, OPEN)

        self.assertEqual((await self.answer("open")).status, 200)

        mapping = self.rf["paired_sensors"]["door"]["model"]["state_model"]["semantic_mapping"]
        self.assertEqual(mapping, {"A": "open", "B": "closed"})

    async def test_nothing_is_guessed_when_the_side_is_not_clear(self):
        await self.start_door()
        before = copy.deepcopy(self.rf["paired_sensors"]["door"])

        silent = await self.answer("open")
        await self.receive(OPEN, CLOSED)
        both = await self.answer("open")
        wrong = await self.answer("ajar")

        self.assertEqual([(row.status, row.payload["error"]) for row in (silent, both, wrong)], [
            (409, "door_side_unknown"), (409, "door_side_unknown"), (400, "invalid_door_state")])
        self.assertEqual(self.rf["paired_sensors"]["door"]["model"]["state_model"]["semantic_mapping"],
                         before["model"]["state_model"]["semantic_mapping"])

    async def test_status_counts_the_signals_heard(self):
        await self.start()
        await self.hass.data["home_alarm"]["rf_bridge_start_pairing"](
            {"profile": "door_contact", "window_seconds": 60})
        manager = self.manager.integrated_runtime.pairing_manager
        for code in (OPEN, CLOSED):
            manager.ingest_burst(codes=[code], device="relay", payload_items=frames(code))

        status = await views.RFBridgePairingStatusView(self.hass).get(Request({}))

        self.assertEqual((status.payload["active"], status.payload["signals_heard"]), (True, 2))


class EditedCodesTests(RFRuntimeCase):
    async def test_new_code_triggers_and_old_choice_is_kept(self):
        await self.start(hall=paired([OPEN, SHARED], triggers=[OPEN]))

        response = await self.post("RFBridgeSensorUpdateView", {
            "sensor_id": "hall", "signature": [OPEN, SHARED, OTHER]})

        self.assertEqual(response.status, 200, response.payload)
        self.assertEqual(set(self.rf["paired_sensors"]["hall"]["model"]["trigger_capable_codes"]),
                         {OPEN, OTHER})
        self.assertTrue(await self.alarm_events(OTHER, OTHER))
        self.assertFalse(await self.alarm_events(SHARED, SHARED))

    async def test_replacing_every_code_triggers_with_the_new_one(self):
        await self.start(hall=paired([OPEN]))

        response = await self.post("RFBridgeSensorUpdateView", {
            "sensor_id": "hall", "signature": [OTHER]})

        self.assertEqual(response.status, 200, response.payload)
        self.assertTrue(await self.alarm_events(OTHER, OTHER))

    async def test_added_code_seen_before_as_companion_can_trigger(self):
        await self.start(hall=paired([OPEN]))
        for _ in range(8):
            await self.alarm_events(OPEN, OPEN, OTHER)
        self.assertFalse(await self.alarm_events(OTHER, OTHER))

        await self.post("RFBridgeSensorUpdateView", {
            "sensor_id": "hall", "signature": [OPEN, OTHER]})

        self.assertTrue(await self.alarm_events(OTHER, OTHER))

    async def test_codes_that_cannot_trigger_are_refused(self):
        await self.start(hall=paired([OPEN, SHARED], triggers=[OPEN]))
        before = copy.deepcopy(self.rf["paired_sensors"])

        response = await self.post("RFBridgeSensorUpdateView", {
            "sensor_id": "hall", "signature": [SHARED]})

        self.assertEqual((response.status, response.payload["error"]), (400, "rf_no_trigger_code"))
        self.assertEqual(self.rf["paired_sensors"], before)

    async def test_renaming_a_sensor_without_triggers_still_works(self):
        await self.start(hall=paired([SHARED], triggers=[]))

        response = await self.post("RFBridgeSensorUpdateView", {
            "sensor_id": "hall", "name": "Landing"})

        self.assertEqual(response.status, 200, response.payload)
        self.assertEqual(self.rf["paired_sensors"]["hall"]["name"], "Landing")

    async def test_replaced_door_code_is_learned_again(self):
        await self.start(door=paired([OPEN, CLOSED], sensor_type="door",
                                     seeds=([OPEN], [CLOSED])))

        await self.post("RFBridgeSensorUpdateView", {
            "sensor_id": "door", "signature": [OTHER, CLOSED]})

        opening = await self.alarm_events(OTHER, OTHER)
        self.assertTrue(opening)
        self.assertNotEqual(opening[0]["state"], "closed")
        model = self.manager.integrated_runtime.pairing_manager._sensor_models["door"]
        self.assertNotIn(OPEN, model.state_model.seed_bucket_a_codes)


class RemoteTypeTests(RFRuntimeCase):
    async def type_seen_by_alarm(self, record):
        """Alternate two code patterns until learning takes it for a remote."""
        await self.start(hall=record)
        model = self.manager.integrated_runtime.pairing_manager._sensor_models["hall"]
        for _ in range(10):
            await self.alarm_events(OPEN, OPEN)
            events = await self.alarm_events(OPEN, OPEN, SHARED)
        self.assertEqual(model.inferred_type, "remote")
        return events[0]["sensor_type"]

    async def test_guessed_remote_still_triggers(self):
        record = paired([OPEN, SHARED], sensor_type="unknown")
        self.assertEqual(await self.type_seen_by_alarm(record), "unknown")

    async def test_chosen_remote_stays_a_remote(self):
        self.assertEqual(
            await self.type_seen_by_alarm(paired([OPEN, SHARED], sensor_type="remote")), "remote")


class ImportRemovedSensorTests(RFRuntimeCase):
    async def asyncSetUp(self):
        await super().asyncSetUp()
        self.record = paired([OPEN])
        self.incoming = {"format": const.IMPORT_EXPORT_FORMAT, "version": 1,
                         "paired_sensors": {"hall": copy.deepcopy(self.record)}}

    async def apply(self, strategy):
        return await self.post("RFBridgeSensorImportApplyView",
                               {"strategy": strategy, "data": self.incoming})

    async def service_import(self, mode):
        path = Path(services.BACKUP_DIR) / "sensors.json"
        path.write_text(json.dumps(self.incoming), encoding="utf-8")
        namespace = definitions("rf_bridge/services.py", {"handle_import_sensors"}, {
            **vars(services), "hass": self.hass, "data": self.rf, "manager": self.manager,
            "pairing_mgr": self.manager.integrated_runtime.pairing_manager,
            "_sync_all_managed": lambda: None,
            "_save": lambda _emit: self.storage.save(),
        })
        await namespace["handle_import_sensors"](
            SimpleNamespace(data={"filename": path.name, "mode": mode}))

    def forget_record(self):
        return {"signature_fingerprint": views._rf_signature_fingerprint([OPEN])}

    async def test_safe_import_leaves_removed_sensors_removed(self):
        for collection, removed_id, row in (
            ("excluded_sensors", "hall", self.record),
            ("excluded_sensors", "old_id", self.record),
            ("suppression_tombstones", "old_id", self.forget_record()),
            ("suppression_tombstones", "hall", {"signature_fingerprint": "other"}),
        ):
            with self.subTest(collection=collection, removed_id=removed_id):
                await self.start()
                self.rf[collection] = {removed_id: copy.deepcopy(row)}
                check = await self.post("RFBridgeSensorImportValidateView", self.incoming)
                self.assertEqual(check.payload["details"], {"hall": "conflict"})

                response = await self.apply("add_safe")

                self.assertEqual(response.payload["applied"]["skipped"], ["hall"])
                self.assertEqual(self.rf["paired_sensors"], {})
                self.assertEqual(list(self.rf[collection]), [removed_id])
                self.rf[collection] = {}

    async def test_replacing_import_brings_the_sensor_back_once(self):
        for strategy in ("replace_conflicts", "full_replace"):
            with self.subTest(strategy=strategy):
                await self.start()
                self.rf["paired_sensors"].clear()
                self.rf["excluded_sensors"] = {"hall": copy.deepcopy(self.record)}
                self.rf["suppression_tombstones"] = {"older": self.forget_record()}

                response = await self.apply(strategy)

                self.assertEqual(response.status, 200, response.payload)
                self.assertEqual(list(self.rf["paired_sensors"]), ["hall"])
                self.assertEqual(self.rf["excluded_sensors"], {})
                self.assertEqual(self.rf["suppression_tombstones"], {})

    async def test_id_of_another_removed_sensor_is_never_reused(self):
        await self.start()
        self.rf["excluded_sensors"] = {"hall": paired([OTHER], name="Garage")}
        for strategy in ("replace_conflicts", "full_replace"):
            response = await self.apply(strategy)
            self.assertEqual(response.status, 409)
        with self.assertRaisesRegex(ValueError, "sensor_id_conflict"):
            await self.service_import("replace")
        self.assertEqual(self.rf["paired_sensors"], {})
        self.assertEqual(self.rf["excluded_sensors"]["hall"]["name"], "Garage")

    async def test_import_service_follows_the_same_rules(self):
        await self.start()
        self.rf["excluded_sensors"] = {"hall": copy.deepcopy(self.record)}
        with self.assertLogs(services._LOGGER, "WARNING"):
            await self.service_import("merge")
        self.assertEqual(self.rf["paired_sensors"], {})

        await self.service_import("replace")

        self.assertEqual(list(self.rf["paired_sensors"]), ["hall"])
        self.assertEqual(self.rf["excluded_sensors"], {})


class RuntimeEventTests(RFRuntimeCase):
    async def test_event_uses_the_state_of_the_rubise_alarm(self):
        self.hass.states["alarm_control_panel.other"] = SimpleNamespace(
            state="armed_away", entity_id="alarm_control_panel.other")
        self.hass.states[self.alarm.entity_id] = SimpleNamespace(
            state="disarmed", entity_id=self.alarm.entity_id)
        await self.start(hall=paired([OPEN]))

        await self.alarm_events(OPEN, OPEN)

        burst = self.rf["bursts"][-1]
        self.assertEqual((burst["alarm_state"], burst["alarm_entity"]),
                         ("disarmed", self.alarm.entity_id))

    async def test_reload_delivers_the_event_still_waiting(self):
        await self.start(hall=paired([OPEN]))
        self.alarm.delay = 0.05
        await self.receive(OPEN, OPEN)
        self.assertEqual(self.alarm.events, [])

        await self.manager.async_reload()

        self.assertEqual([event["sensor_id"] for event in self.alarm.events], ["hall"])

    async def test_unload_does_not_wait_forever(self):
        await self.start(hall=paired([OPEN]))
        self.alarm.delay = 60
        await self.receive(OPEN, OPEN)

        with patch.object(services, "UNLOAD_EVENT_TIMEOUT_SEC", 0.05, create=True):
            await asyncio.wait_for(self.manager.async_unload(), 2)

        self.assertIsNone(self.manager.integrated_runtime)

    async def test_burst_during_a_reload_reaches_the_new_runtime(self):
        await self.start(hall=paired([OPEN]))
        self.alarm.delay = 0.05
        await self.receive(OPEN, OPEN)
        reload_task = asyncio.ensure_future(self.manager.async_reload())
        await asyncio.sleep(0.01)

        await self.receive(OPEN, OPEN)
        await reload_task
        await asyncio.sleep(0.5)

        self.assertEqual(len(self.alarm.events), 2)


class StoredBurstLimitTests(unittest.TestCase):
    def save(self, value):
        """Run the RF part of the settings update for one stored-burst value."""
        tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
        view = next(node for node in tree.body
                    if isinstance(node, ast.ClassDef) and node.name == "AlarmConfigUpdateView")
        steps = [node for node in ast.walk(view) if isinstance(node, ast.If)
                 and ast.unparse(node.test).startswith("'max_stored_bursts' in incoming_settings")]
        self.assertEqual(len(steps), 2)
        function = ast.parse("def apply(incoming_settings, settings): pass").body[0]
        function.body = steps
        namespace = {"__package__": PACKAGE, "_error": lambda code, status: (status, code)}
        module = ast.fix_missing_locations(ast.Module(body=[function], type_ignores=[]))
        exec(compile(module, "api.py", "exec"), namespace)
        settings = {}
        return namespace["apply"]({"max_stored_bursts": value}, settings) or settings

    def test_settings_use_the_limit_that_is_really_applied(self):
        limit = const.MAX_STORED_BURSTS
        self.assertEqual(self.save(150), {"max_stored_bursts": 150})
        # A value saved by an older panel is lowered, not refused.
        self.assertEqual(self.save(1000), {"max_stored_bursts": limit})
        self.assertEqual(self.save(9), (400, "invalid_rf_bridge_settings"))
        components = ROOT / "www/home_alarm/components"
        for path in ("system.js", "rf_bridge/views/rf-bridge-settings-view.js"):
            source = (components / path).read_text(encoding="utf-8")
            self.assertIn(f"Math.min({limit}, settings.max_stored_bursts ?? 200)", source)


class BinarySensorStateTests(unittest.TestCase):
    def door(self, last_state):
        return rf_binary.RFBridgeBinarySensor(
            object(), "door", {"name": "Door", "type": "door", "last_state": last_state})

    def test_unknown_door_is_not_shown_as_closed(self):
        self.assertEqual([self.door(state)._attr_is_on for state in ("open", "closed", None)],
                         [True, False, None])

    def test_unclear_burst_makes_the_door_unknown(self):
        sensor = self.door("closed")

        sensor.handle_event({"sensor_type": "door", "state": None})

        self.assertIsNone(sensor._attr_is_on)
        self.assertIsNone(sensor.extra_state_attributes["last_state"])

    def test_guessed_remote_is_not_shown_as_a_remote(self):
        sensor = rf_binary.RFBridgeBinarySensor(object(), "hall", {
            "name": "Hall", "type": "unknown", "model": {"effective_type": "remote"}})
        self.assertEqual(sensor.extra_state_attributes["type"], "unknown")


if __name__ == "__main__":
    unittest.main()
