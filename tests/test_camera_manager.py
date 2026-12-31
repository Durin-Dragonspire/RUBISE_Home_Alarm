from __future__ import annotations

import asyncio
import copy
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

import backup_restore


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_camera_manager_test_package"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package
spec = importlib.util.spec_from_file_location(f"{PACKAGE}.camera_manager", ROOT / "camera_manager.py")
camera_manager = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = camera_manager
spec.loader.exec_module(camera_manager)


class Hass:
    def __init__(self):
        self.states = {}
        self.callback = None
        self.background_tasks = []

    def async_create_task(self, coro):
        raise AssertionError("camera workers must not block Home Assistant startup")

    def async_create_background_task(self, coro, name):
        self.background_tasks.append(name)
        return asyncio.create_task(coro, name=name)


class Alarm:
    def __init__(self):
        self.events = []

    async def _process_normalized_sensor_event(self, payload, *, execution_guard=None):
        if execution_guard and execution_guard():
            self.events.append(payload)


def state(entity_id, value, *, changed=None, attributes=None):
    return types.SimpleNamespace(entity_id=entity_id, state=value, last_changed=changed,
                                 attributes=attributes or {})


def transition(ref, before, after, *, changed=None, attributes=None):
    return types.SimpleNamespace(data={
        "old_state": state(ref, before), "new_state": state(ref, after, changed=changed, attributes=attributes),
    })


def fixture():
    camera_id = "camera_test"
    channels = {}
    sensors = {}
    for kind in ("motion", "person", "event"):
        ref = f"{'event' if kind == 'event' else 'binary_sensor'}.front_{kind}"
        channel_id = f"channel_{kind}"
        sensor_id = f"sensor_{kind}"
        destination = "alarm_sensor" if kind == "person" else "diagnostics"
        channels[channel_id] = {
            "channel_id": channel_id, "source_ref": ref, "detection_type": kind if kind != "event" else "person",
            "destination": destination, **({"sensor_id": sensor_id} if kind == "person" else {}),
            **({"source_event_type": "person"} if kind == "event" else {}),
        }
        if kind == "person":
            sensors[sensor_id] = {"origin": "camera", "enabled": True,
                                  "bindings": [{"kind": "camera_detection", "config": {
                                      "camera_id": camera_id, "channel_id": channel_id,
                                  }}]}
    camera = {"camera_id": camera_id, "source_kind": "manual", "lifecycle": "managed", "channels": channels}
    storage = types.SimpleNamespace(data={
        "camera_registry": {"version": 1, "cameras": {camera_id: camera}},
        "sensor_manager": {"sensors": sensors},
        "zones": {"entrance": {"sensors": ["sensor_person"]}},
    })
    return storage


class CameraManagerTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        event = types.ModuleType("homeassistant.helpers.event")
        event.TrackStates = lambda *args: args
        event.async_track_state_change_filtered = lambda hass, refs, callback: (
            setattr(hass, "callback", callback) or types.SimpleNamespace(async_remove=lambda: setattr(hass, "callback", None))
        )
        sys.modules["homeassistant"] = types.ModuleType("homeassistant")
        sys.modules["homeassistant.helpers"] = types.ModuleType("homeassistant.helpers")
        sys.modules["homeassistant.helpers.event"] = event
        self.hass = Hass()
        self.storage = fixture()
        self.alarm = Alarm()
        self.manager = camera_manager.CameraManager(self.hass, self.storage, self.alarm)
        await self.manager.async_setup()

    async def asyncTearDown(self):
        await self.manager.async_teardown()

    async def test_person_only_and_diagnostic_traffic_does_not_queue(self):
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on"))
        self.assertEqual(0, self.manager._queue.qsize())
        self.manager._on_state_change(transition("binary_sensor.front_person", "off", "on"))
        await self.manager._queue.join()
        self.assertEqual(["sensor_person"], [item["sensor_id"] for item in self.alarm.events])

    async def test_evidence_persistence_failure_does_not_drop_alarm_event(self):
        def fail_save(**_kwargs):
            raise OSError("storage unavailable")

        self.storage.schedule_save = fail_save
        self.manager._on_state_change(transition("binary_sensor.front_person", "off", "on"))
        await self.manager._queue.join()
        self.assertEqual(["sensor_person"], [item["sensor_id"] for item in self.alarm.events])

    async def test_detection_worker_is_background_task(self):
        self.assertIn("home_alarm_camera_detection", self.hass.background_tasks)

    async def test_legacy_capture_opt_in_does_not_capture_or_change_alarm_routing(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        camera["channels"]["channel_person"]["event_capture"] = True
        camera["channels"]["channel_motion"]["event_capture"] = False
        requested = []
        self.manager.stills.request = lambda camera_id, **options: requested.append((camera_id, options)) or True
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on"))
        self.assertEqual([], requested)
        self.manager._on_state_change(transition("binary_sensor.front_person", "off", "on"))
        await self.manager._queue.join()
        self.assertEqual([], requested)
        self.assertEqual(["sensor_person"], [item["sensor_id"] for item in self.alarm.events])

    async def test_ignored_channel_legacy_capture_flag_has_no_side_effect(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        camera["channels"]["channel_motion"]["destination"] = "ignore"
        camera["channels"]["channel_motion"]["event_capture"] = True
        requested = []
        self.manager.stills.request = lambda camera_id, **options: requested.append(options) or True
        await self.manager.async_reload()
        self.assertIn("binary_sensor.front_motion", self.manager._channels_by_source)
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on"))
        self.assertEqual([], requested)
        self.assertEqual(0, self.manager._queue.qsize())
        self.assertEqual([], self.alarm.events)

    async def test_ignored_channel_is_observed_without_capture_or_alarm(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        camera["channels"]["channel_motion"]["destination"] = "ignore"
        requested = []
        self.manager.stills.request = lambda *args, **kwargs: requested.append((args, kwargs))
        await self.manager.async_reload()
        self.assertIn("binary_sensor.front_motion", self.manager._channels_by_source)
        self.manager.start_test("camera_test")
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on", changed="first"))
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on", changed="first"))
        channel = self.manager.public_state()["cameras"][0]["channels"]["channel_motion"]
        self.assertEqual(1, channel["observed_count"])
        self.assertIsNotNone(channel["last_detected"])
        self.assertEqual(["channel_motion"], self.manager.public_state()["test"]["observed"])
        self.assertEqual([], requested)
        self.assertEqual(0, self.manager._queue.qsize())
        self.assertEqual([], self.alarm.events)

    async def test_ignored_channel_configuration_reloads_observer(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        camera["channels"]["channel_motion"]["destination"] = "ignore"
        await self.manager.async_reload()
        fingerprint = self.manager._config_fingerprint
        camera["channels"]["channel_motion"]["source_ref"] = "binary_sensor.other_motion"
        await self.manager.async_reload()
        self.assertNotEqual(fingerprint, self.manager._config_fingerprint)
        self.assertIn("binary_sensor.other_motion", self.manager._channels_by_source)
        self.assertNotIn("binary_sensor.front_motion", self.manager._channels_by_source)

    async def test_registry_capture_defaults_and_validation(self):
        registry = self.storage.data["camera_registry"]
        sensors = self.storage.data["sensor_manager"]["sensors"]
        camera_manager.validate_registry(registry, sensors)
        camera = registry["cameras"]["camera_test"]
        camera["capture_interval"] = 45
        camera["channels"]["channel_person"]["event_capture"] = True
        camera_manager.validate_registry(registry, sensors)
        camera["capture_interval"] = 10
        with self.assertRaisesRegex(ValueError, "camera_capture_interval_invalid"):
            camera_manager.validate_registry(registry, sensors)

    async def test_binary_source_cannot_be_duplicated_by_stale_event_type(self):
        registry = self.storage.data["camera_registry"]
        channels = registry["cameras"]["camera_test"]["channels"]
        channels["channel_motion"]["source_event_type"] = "person"
        channels["channel_duplicate"] = {
            "channel_id": "channel_duplicate", "source_ref": "binary_sensor.front_motion",
            "detection_type": "motion", "destination": "diagnostics",
        }
        with self.assertRaisesRegex(ValueError, "camera_detection_source_conflict"):
            camera_manager.validate_registry(registry, self.storage.data["sensor_manager"]["sensors"])

    async def test_unfiltered_event_entity_cannot_capture_other_event_types(self):
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_event"]
        channel.pop("source_event_type")
        channel["event_capture"] = True
        requested = []
        self.manager.stills.request = lambda *args, **kwargs: requested.append((args, kwargs)) or True
        self.manager._on_state_change(transition(
            "event.front_event", "old", datetime.now(timezone.utc).isoformat(),
            attributes={"event_type": "vehicle"},
        ))
        self.assertEqual([], requested)

    async def test_unfiltered_event_entity_cannot_route_with_independent_flags(self):
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_event"]
        channel.pop("source_event_type")
        channel.update({"sensor_id": "sensor_person", "alert_enabled": True,
                        "alarm_enabled": False, "destination": "diagnostics"})
        self.manager._on_state_change(transition(
            "event.front_event", "previous", datetime.now(timezone.utc).isoformat(),
            attributes={"event_type": "vehicle"},
        ))
        self.assertEqual(0, self.manager._alert_queue.qsize())
        self.assertEqual(0, self.manager._queue.qsize())

    async def test_capture_interval_change_does_not_restart_onvif_adapter(self):
        stopped = []
        class Adapter:
            async def stop(self):
                stopped.append(True)
        adapter = Adapter()
        self.manager._onvif_adapters = {"camera_test": adapter}
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        camera["capture_interval"] = 60
        await self.manager.async_reload(force=False)
        self.assertIs(adapter, self.manager._onvif_adapters["camera_test"])
        self.assertEqual([], stopped)
        camera["channels"]["channel_motion"].update(destination="ignore", event_capture=True)
        self.assertNotEqual(self.manager._config_fingerprint, camera_manager.routing_fingerprint(
            self.storage.data["camera_registry"], {},
        ))

    async def test_diagnostic_burst_stays_bounded_without_persistence(self):
        self.storage.save = lambda *args, **kwargs: self.fail("camera event saved config")
        old_discovery = camera_manager.discover_ha_candidates
        camera_manager.discover_ha_candidates = lambda *args, **kwargs: self.fail(
            "camera event ran discovery"
        )
        try:
            for index in range(1000):
                self.manager._on_state_change(transition(
                    "binary_sensor.front_motion", "off", "on", changed=str(index),
                ))
        finally:
            camera_manager.discover_ha_candidates = old_discovery
        self.assertEqual(0, self.manager._queue.qsize())
        self.assertEqual(0, self.manager._alert_queue.qsize())
        self.assertLessEqual(len(self.manager._recent), camera_manager.MAX_RECENT_EVENTS)
        self.assertEqual([], self.alarm.events)

    async def test_test_session_never_suppresses_alarm(self):
        self.manager.start_test("camera_test")
        self.manager._on_state_change(transition("binary_sensor.front_person", "off", "on"))
        await self.manager._queue.join()
        self.assertEqual(1, len(self.alarm.events))
        self.assertEqual(["channel_person"], self.manager.public_state()["test"]["observed"])

    async def test_independent_camera_routes_keep_channel_identity(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        person = camera["channels"]["channel_person"]
        motion = camera["channels"]["channel_motion"]
        person.update({"alert_enabled": False, "alarm_enabled": True})
        motion.update({"sensor_id": "sensor_person", "alert_enabled": True,
                       "alarm_enabled": False})
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on"))
        self.manager._on_state_change(transition("binary_sensor.front_person", "off", "on"))
        await self.manager._alert_queue.join()
        await self.manager._queue.join()
        by_channel = {event["camera_channel_id"]: event for event in self.alarm.events}
        self.assertTrue(by_channel["channel_motion"]["suppress_alarm_trigger"])
        self.assertFalse(by_channel["channel_motion"]["suppress_sensor_alerts"])
        self.assertFalse(by_channel["channel_person"]["suppress_alarm_trigger"])
        self.assertTrue(by_channel["channel_person"]["suppress_sensor_alerts"])
        self.assertIsNotNone(motion.get("last_observed"))

    async def test_observation_survives_restart_without_replaying_detection(self):
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on", changed="first"))
        observed = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_motion"]["last_observed"]
        await self.manager.async_teardown()
        restarted = camera_manager.CameraManager(self.hass, self.storage, self.alarm)
        self.manager = restarted
        await restarted.async_setup()
        channel = restarted.public_state()["cameras"][0]["channels"]["channel_motion"]
        self.assertEqual(observed, channel["last_detected"])
        self.assertEqual(0, channel["observed_count"])
        self.assertEqual([], self.alarm.events)

    async def test_rebinding_source_clears_persisted_observation(self):
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on", changed="first"))
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_motion"]
        self.assertIn("last_observed", channel)
        channel["source_ref"] = "binary_sensor.replaced_motion"
        await self.manager.async_reload()
        self.assertNotIn("last_observed", channel)
        self.assertIsNone(self.manager.public_state()["cameras"][0]["channels"]["channel_motion"]["last_detected"])

    async def test_rebinding_still_subscribes_when_evidence_save_fails(self):
        self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on", changed="first"))
        self.storage.schedule_save = lambda **_kwargs: (_ for _ in ()).throw(OSError("storage unavailable"))
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_motion"]
        channel["source_ref"] = "binary_sensor.replaced_motion"
        await self.manager.async_reload()
        self.assertIn("binary_sensor.replaced_motion", self.manager._channels_by_source)
        self.assertIsNotNone(self.hass.callback)

    def _onvif_camera(self, **channel):
        ref = "onvif." + "a" * 16
        data = self.storage.data
        data["sensor_manager"]["sensors"]["sensor_direct"] = {
            "origin": "camera", "origin_detail": "camera_direct", "enabled": True,
            "bindings": [{"kind": "camera_detection", "config": {
                "camera_id": "camera_direct", "channel_id": "channel_doc"}}],
        }
        data["camera_registry"]["cameras"]["camera_direct"] = {
            "camera_id": "camera_direct", "source_kind": "onvif", "lifecycle": "managed",
            "sensor_id": "sensor_direct", "onvif_endpoint": {"host": "192.168.1.2", "port": 80},
            "channels": {"channel_doc": {
                "channel_id": "channel_doc", "source_ref": ref, "onvif_topic": "documentation",
                "detection_type": "custom", "mapping_source": "unconfirmed_onvif",
                "destination": "diagnostics", "sensor_id": "sensor_direct", **channel,
            }},
        }
        return data["camera_registry"]["cameras"]["camera_direct"]

    async def test_setup_removes_only_an_untouched_placeholder_topic(self):
        saved = []

        async def save(**kwargs):
            saved.append(kwargs)

        self.storage.save = save
        camera = self._onvif_camera()
        real = camera_manager.validate_registry
        camera_manager.validate_registry = lambda *_: None  # the fixture's other camera is minimal
        try:
            await self.manager.async_teardown()
            await self.manager.async_setup()
        finally:
            camera_manager.validate_registry = real
        self.assertEqual({}, camera["channels"])
        self.assertEqual([], self.storage.data["sensor_manager"]["sensors"]["sensor_direct"]["bindings"])
        self.assertEqual(1, len(saved))
        for change in ({"mapping_source": "explicit_user"}, {"alert_enabled": True},
                       {"onvif_item_name": "state"}, {"sensor_id": "sensor_split"},
                       {"onvif_topic": "tns1:RuleEngine/Motion"}):
            with self.subTest(change=change):
                camera = self._onvif_camera(**change)
                self.assertFalse(camera_manager.remove_placeholder_topics(self.storage))
                self.assertIn("channel_doc", camera["channels"])
        self._onvif_camera()
        self.storage.data["notifications"] = {"sensor_alerts": {"rules": [
            {"camera_channel_filters": {"sensor_direct": ["channel_doc"]}}]}}
        self.assertFalse(camera_manager.remove_placeholder_topics(self.storage))

    async def test_clock_problem_makes_detections_unavailable(self):
        self._onvif_camera()
        adapter = types.SimpleNamespace(connected=True, clock_problem=False, status=lambda: {}, stop=None)
        self.manager._onvif_adapters["camera_direct"] = adapter

        def available():
            row = next(row for row in self.manager.public_state()["cameras"] if row["camera_id"] == "camera_direct")
            return row["channels"]["channel_doc"]["available"]

        try:
            self.assertTrue(available())
            adapter.clock_problem = True
            self.assertFalse(available())
        finally:
            self.manager._onvif_adapters.clear()

    async def test_one_camera_status_failure_does_not_hide_other_camera(self):
        first = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        second = copy.deepcopy(first)
        second["camera_id"] = "camera_other"
        second["channels"] = {}
        self.storage.data["camera_registry"]["cameras"]["camera_other"] = second
        self.manager.stills.public_state = lambda camera_id: (
            (_ for _ in ()).throw(RuntimeError("snapshot store failed"))
            if camera_id == "camera_test" else {"ready": True}
        )
        result = self.manager.public_state()["cameras"]
        self.assertEqual(2, len(result))
        self.assertEqual("camera_status_unavailable", result[0]["status_error"])
        self.assertEqual({"ready": True}, result[1]["still_status"])

    async def test_alert_queue_cannot_consume_alarm_capacity(self):
        motion = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_motion"]
        motion["destination"] = "alert_only"
        self.manager._channels_by_source["binary_sensor.front_motion"][0][1]["destination"] = "alert_only"
        self.manager._worker.cancel()
        try:
            await self.manager._worker
        except asyncio.CancelledError:
            pass
        for index in range(camera_manager.MAX_EVENTS):
            self.manager._on_state_change(transition("binary_sensor.front_motion", "off", "on", changed=str(index)))
        self.assertEqual(camera_manager.MAX_EVENTS, self.manager._alert_queue.qsize())
        self.manager._on_state_change(transition("binary_sensor.front_person", "off", "on"))
        self.assertEqual(1, self.manager._queue.qsize())

    async def test_repeated_on_and_unavailable_recovery_are_not_events(self):
        ref = "binary_sensor.front_person"
        self.manager._on_state_change(transition(ref, "on", "on"))
        self.manager._on_state_change(transition(ref, "unavailable", "on"))
        self.manager._on_state_change(transition(ref, "off", "on", changed="same"))
        self.manager._on_state_change(transition(ref, "off", "on", changed="same"))
        await self.manager._queue.join()
        self.assertEqual(1, len(self.alarm.events))

    async def test_stale_event_entity_is_rejected(self):
        ref = "event.front_event"
        old = (datetime.now(timezone.utc) - timedelta(minutes=3)).isoformat()
        self.manager._on_state_change(transition(ref, "previous", old))
        self.assertEqual(0, self.manager._queue.qsize())

    async def test_event_type_filter_prevents_vehicle_from_triggering_person(self):
        ref = "event.front_event"
        channel = self.storage.data["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_event"]
        channel["destination"] = "alarm_sensor"
        channel["sensor_id"] = "sensor_person"
        current = datetime.now(timezone.utc).isoformat()
        self.manager._on_state_change(transition(ref, "old", current, attributes={"event_type": "vehicle"}))
        self.assertEqual(0, self.manager._queue.qsize())

    async def test_reload_invalidates_queued_event(self):
        self.manager._on_state_change(transition("binary_sensor.front_person", "off", "on"))
        await self.manager.async_reload()
        await self.manager._queue.join()
        self.assertEqual([], self.alarm.events)

    async def test_disabling_sensor_revokes_inflight_camera_event(self):
        entered = asyncio.Event()
        release = asyncio.Event()
        committed = []

        class DelayedAlarm:
            async def _process_normalized_sensor_event(self, payload, *, execution_guard=None):
                entered.set()
                await release.wait()
                if execution_guard is None or execution_guard():
                    committed.append(payload)

        self.manager.alarm_entity = DelayedAlarm()
        self.manager._on_state_change(transition("binary_sensor.front_person", "off", "on"))
        await entered.wait()
        self.storage.data["sensor_manager"]["sensors"]["sensor_person"]["enabled"] = False
        release.set()
        await self.manager._queue.join()
        self.assertEqual([], committed)

    async def test_failing_onvif_cleanup_does_not_block_other_adapters(self):
        stopped = []

        class Adapter:
            def __init__(self, name, fails=False):
                self.name = name
                self.fails = fails

            async def stop(self):
                stopped.append(self.name)
                if self.fails:
                    raise RuntimeError("camera offline")

        self.manager._onvif_adapters = {
            "camera_first": Adapter("first", fails=True),
            "camera_second": Adapter("second"),
        }
        await self.manager.async_reload()
        self.assertEqual({"first", "second"}, set(stopped))
        self.assertEqual({}, self.manager._onvif_adapters)

    async def test_registry_rejects_cross_camera_sensor_ownership(self):
        sensors = self.storage.data["sensor_manager"]["sensors"]
        sensors["sensor_person"]["bindings"][0]["config"]["camera_id"] = "camera_other"
        with self.assertRaisesRegex(ValueError, "camera_sensor_binding_invalid"):
            camera_manager.validate_registry(self.storage.data["camera_registry"], sensors)

    async def test_onvif_shared_topic_dispatches_only_selected_item(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        topic = "tns1:RuleEngine/Analytics"
        ref = camera_manager.hashlib.sha256(topic.encode()).hexdigest()[:16]
        source_ref = f"onvif.{ref}"
        person = camera["channels"]["channel_person"]
        person.update(source_ref=source_ref, onvif_topic=topic, onvif_item_name="ishuman")
        camera["source_kind"] = "onvif"
        camera["onvif_endpoint"] = {"host": "192.168.1.2", "port": 80}
        camera["channels"] = {"channel_person": person}
        self.manager._channels_by_source = {source_ref: [(camera, person)]}
        camera_manager.validate_registry(self.storage.data["camera_registry"],
                                         self.storage.data["sensor_manager"]["sensors"])
        stamp = datetime.now(timezone.utc).isoformat()
        self.manager._on_onvif_detection("camera_test", {"source_ref": source_ref,
                                                           "item_name": "state", "timestamp": stamp})
        self.assertEqual(0, self.manager._queue.qsize())
        self.manager._on_onvif_detection("camera_test", {"source_ref": source_ref,
                                                           "item_name": "ishuman", "timestamp": stamp},
                                          generation=self.manager._generation - 1)
        self.assertEqual(0, self.manager._queue.qsize())
        self.manager._on_onvif_detection("camera_test", {"source_ref": source_ref,
                                                           "item_name": "ishuman", "timestamp": stamp})
        await self.manager._queue.join()
        self.assertEqual(["sensor_person"], [event["sensor_id"] for event in self.alarm.events])

    async def test_onvif_alarm_channel_requires_exact_item(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        person = camera["channels"]["channel_person"]
        person.update(source_ref="onvif.0123456789abcdef", onvif_topic="tns1:Analytics")
        camera["source_kind"] = "onvif"
        camera["onvif_endpoint"] = {"host": "192.168.1.2", "port": 80}
        with self.assertRaisesRegex(ValueError, "onvif_topic_invalid|onvif_item_name_required"):
            camera_manager.validate_registry(self.storage.data["camera_registry"],
                                             self.storage.data["sensor_manager"]["sensors"])

    async def test_registry_rejects_duplicate_media_and_onvif_endpoint(self):
        cameras = self.storage.data["camera_registry"]["cameras"]
        first = cameras["camera_test"]
        first["camera_entity_id"] = "camera.entrance"
        cameras["camera_duplicate"] = {
            "camera_id": "camera_duplicate", "source_kind": "manual",
            "lifecycle": "disabled", "camera_entity_id": "camera.entrance", "channels": {},
        }
        with self.assertRaisesRegex(ValueError, "camera_media_source_conflict"):
            camera_manager.validate_registry(self.storage.data["camera_registry"],
                                             self.storage.data["sensor_manager"]["sensors"])
        first["camera_entity_id"] = ""
        for camera in cameras.values():
            camera["source_kind"] = "onvif"
            camera["onvif_endpoint"] = {"host": "192.168.1.2", "port": 80}
        cameras["camera_duplicate"]["camera_entity_id"] = ""
        with self.assertRaisesRegex(ValueError, "onvif_endpoint_already_managed"):
            camera_manager.validate_registry(self.storage.data["camera_registry"],
                                             self.storage.data["sensor_manager"]["sensors"])

    async def test_portable_sensors_backup_preserves_camera_ownership(self):
        camera = self.storage.data["camera_registry"]["cameras"]["camera_test"]
        camera["capture_interval"] = 60
        camera["channels"]["channel_person"]["event_capture"] = True
        section = backup_restore.export_section(self.storage.data, "sensors")
        self.assertIn("camera_test", section["camera_registry"]["cameras"])
        self.assertEqual(60, section["camera_registry"]["cameras"]["camera_test"]["capture_interval"])
        self.assertTrue(section["camera_registry"]["cameras"]["camera_test"]["channels"]["channel_person"]["event_capture"])
        restored = {"sensor_manager": {"sensors": {}, "external_event_sources": [], "action_targets": []}}
        archive = backup_restore.build_backup(self.storage.data, {"scope": "core"})
        result = backup_restore.apply_restore(restored, archive, sections=["sensors"], mode="selective")
        self.assertTrue(result["ok"])
        self.assertIn("camera_reconciliation_required", {row["code"] for row in result["warnings"]})
        camera_manager.validate_registry(restored["camera_registry"], restored["sensor_manager"]["sensors"])

    async def test_discovery_groups_multi_stream_device_and_splits_event_types(self):
        device = types.SimpleNamespace(name="Entrance", name_by_user=None)
        entries = {
            "camera.entrance": types.SimpleNamespace(entity_id="camera.entrance", device_id="device-1",
                                                      unique_id="camera-1", disabled_by=None, platform="onvif", name=None),
            "event.entrance": types.SimpleNamespace(entity_id="event.entrance", device_id="device-1",
                                                     unique_id="event-1", disabled_by=None, platform="onvif", name="Person"),
        }
        er = types.ModuleType("homeassistant.helpers.entity_registry")
        dr = types.ModuleType("homeassistant.helpers.device_registry")
        er.async_get = lambda hass: types.SimpleNamespace(entities=entries)
        dr.async_get = lambda hass: types.SimpleNamespace(async_get=lambda device_id: device)
        sys.modules["homeassistant.helpers.entity_registry"] = er
        sys.modules["homeassistant.helpers.device_registry"] = dr
        self.hass.states = {
            "camera.entrance": state("camera.entrance", "idle"),
            "event.entrance": state("event.entrance", datetime.now(timezone.utc).isoformat(),
                                    attributes={"event_types": ["person", "vehicle"]}),
        }
        candidates = camera_manager.discover_ha_candidates(self.hass)
        self.assertEqual(1, len(candidates))
        self.assertEqual({"person", "vehicle"}, {row["source_event_type"] for row in candidates[0]["detections"]})
        self.assertEqual(2, len({row["channel_id"] for row in candidates[0]["detections"]}))
        entries["camera.driveway"] = types.SimpleNamespace(
            entity_id="camera.driveway", device_id="device-1", unique_id="camera-2",
            disabled_by=None, platform="onvif", name=None,
        )
        self.hass.states["camera.driveway"] = state("camera.driveway", "idle")
        ambiguous = camera_manager.discover_ha_candidates(self.hass)
        self.assertEqual(1, len(ambiguous))
        self.assertEqual(2, len(ambiguous[0]["detections"]))
        entries["camera.driveway"].platform = "vendor"
        entries["camera.entrance"].platform = "vendor"
        separate = camera_manager.discover_ha_candidates(self.hass)
        self.assertEqual(2, len(separate))
        self.assertTrue(all(not row["detections"] for row in separate))

    async def test_capability_catalog_marks_name_inference_without_attaching_generic_camera(self):
        entries = {
            "camera.generic": types.SimpleNamespace(entity_id="camera.generic", device_id=None,
                unique_id="generic", disabled_by=None, platform="generic", name="Entrance"),
            "binary_sensor.human_shape": types.SimpleNamespace(entity_id="binary_sensor.human_shape",
                device_id="camera-device", disabled_by=None, platform="onvif", name="Person",
                device_class="motion"),
            "event.analytics": types.SimpleNamespace(entity_id="event.analytics", device_id="camera-device",
                disabled_by=None, platform="vendor", name="Analytics"),
        }
        er = types.ModuleType("homeassistant.helpers.entity_registry")
        dr = types.ModuleType("homeassistant.helpers.device_registry")
        er.async_get = lambda hass: types.SimpleNamespace(entities=entries)
        dr.async_get = lambda hass: types.SimpleNamespace(async_get=lambda device_id: None)
        sys.modules["homeassistant.helpers.entity_registry"] = er
        sys.modules["homeassistant.helpers.device_registry"] = dr
        self.hass.states = {
            "camera.generic": state("camera.generic", "idle"),
            "binary_sensor.human_shape": state("binary_sensor.human_shape", "off",
                                               attributes={"device_class": "motion"}),
            "event.analytics": state("event.analytics", datetime.now(timezone.utc).isoformat(),
                                     attributes={"event_types": ["person", "vehicle"]}),
        }
        candidates = camera_manager.discover_ha_candidates(self.hass)
        self.assertEqual([], candidates[0]["detections"])
        sources = camera_manager.discover_ha_detection_sources(self.hass)
        self.assertEqual({"person", "vehicle"}, {row["detection_type"] for row in sources})
        inferred = next(row for row in sources if row["source_ref"] == "binary_sensor.human_shape")
        self.assertEqual("inferred_name", inferred["mapping_source"])
        self.assertEqual(2, sum(row["source_ref"] == "event.analytics" for row in sources))


if __name__ == "__main__":
    unittest.main()
