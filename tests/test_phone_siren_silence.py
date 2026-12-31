"""A phone's own siren learns the household "Silence siren", and its time limit is kept."""
from __future__ import annotations

import asyncio
from importlib import import_module
from pathlib import Path
import types
import unittest
from unittest.mock import AsyncMock

from tests.test_mobile_delivery_catchup import bridge_module, catchup
from tests.test_sos_refinement import notifications

targets = import_module(notifications.__name__.rsplit(".", 1)[0] + ".notification_targets")
transport_package = notifications.__name__.rsplit(".", 1)[0]
ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class _Storage:
    def __init__(self, devices, records):
        self.data = {"notifications": {"devices": devices, "history": {"records": records}}}


def _native(profile, enabled, target_type="rubise_native_app"):
    return {"enabled": enabled, "target_type": target_type, "rubise_profile_id": profile}


class SilenceSignalTests(unittest.TestCase):
    def send(self, devices, records, incident="i1"):
        submitted = []

        class Bridge:
            def handles(self, target):
                return True

            def submit(self, target, payload):
                submitted.append((target["rubise_profile_id"], payload))
                return {"accepted": True}

        hass = types.SimpleNamespace(data={"home_alarm": {"mobile_protocol_manager": types.SimpleNamespace(
            _native_delivery_bridge=Bridge())}})
        sent = asyncio.run(notifications.async_signal_native_siren_silenced(
            hass, _Storage(devices, records), incident_id=incident))
        return sent, submitted

    def test_every_phone_that_got_the_incident_is_told(self):
        sent, submitted = self.send(
            {"got_it": _native("p1", False), "never": _native("p2", False), "live": _native("p3", True),
             "companion": _native("p4", True, "mobile_app")},
            [{"incident_id": "i1", "resolved_device_id": "got_it", "status": "accepted"},
             {"incident_id": "i1", "resolved_device_id": "never", "status": "skipped"},
             {"incident_id": "other", "resolved_device_id": "live", "status": "accepted"},
             {"incident_id": "i1", "resolved_device_id": "companion", "status": "accepted"}])
        self.assertEqual(["p1"], [profile for profile, _ in submitted])
        self.assertEqual(1, sent)

    def test_no_incident_sends_nothing(self):
        sent, submitted = self.send({"live": _native("p3", True)}, [], incident="")
        self.assertEqual((0, []), (sent, submitted))

    def test_the_signal_travels_as_a_resolve_that_removes_nothing_on_an_old_app(self):
        _, submitted = self.send({"live": _native("p3", True)}, [
            {"incident_id": "i1", "resolved_device_id": "live", "status": "accepted"},
        ])
        envelope = submitted[0][1]["data"]["rubise_native_envelope"]
        self.assertTrue(envelope["resolve"])
        self.assertEqual("incident_resolved", envelope["event_type"])
        self.assertTrue(envelope["siren_silenced"])
        self.assertEqual("rubise_siren_silenced_i1", envelope["replacement_id"])
        # An older app cancels this replacement, which no alert ever uses.
        alert = targets.native_incident_replacement_id("alarm_triggered", "i1")
        self.assertNotEqual(alert, envelope["replacement_id"])
        # No incident ID: it must never supersede a pending alarm delivery.
        self.assertNotIn("incident_id", envelope)

    def test_the_resolve_route_treats_it_as_a_resolve(self):
        payload = targets.build_native_siren_silenced_payload(
            profile_id="p", incident_id="i1", title="t", body="b")
        self.assertTrue(bridge_module._is_resolve_payload(payload))

    def test_the_shrunken_push_keeps_the_flag(self):
        transport = import_module(transport_package + ".mobile_cloud_transport")
        payload = targets.build_native_siren_silenced_payload(
            profile_id="p", incident_id="i1", title="t", body="b")
        compact = transport.compact_critical_payload(payload, actions=False)
        native = compact["data"]["rubise_native_envelope"]
        self.assertTrue(native["siren_silenced"])
        self.assertEqual("rubise_siren_silenced_i1", native["replacement_id"])

    def test_the_alarm_tells_phones_when_its_siren_is_silenced(self):
        source = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
        body = source[source.index('if action == "silence_siren":'):]
        body = body[:body.index('if action == "disarm":')]
        self.assertIn("self._signal_phone_sirens_silenced(incident)", body)
        from tests.test_entry_delay_reminders import alarm_module

        created = []

        def create(coro, *, name):
            created.append(name)
            coro.close()

        fake = types.SimpleNamespace(hass=types.SimpleNamespace(data={}), _storage=None, _create_task=create)
        alarm_module.HomeAlarm._signal_phone_sirens_silenced(fake, "i1")
        self.assertEqual(["home_alarm_phone_sirens_silenced"], created)


class CatchUpSilenceTests(unittest.IsolatedAsyncioTestCase):
    ALARM = "rubise_incident_alarm_incident-1"

    def setUp(self):
        self.now = 1_800_000_000.0
        self.record = {"profile_id": "profile", "device_id": "device", "status": "active",
                       "assigned_user_id": "user", "security_epoch": 1, "app_version": "2.0",
                       "delivery_features": {"app_version": "2.0", "features": ["notification_catchup_v1"]}}
        self.alarm = types.SimpleNamespace(alarm_state="triggered", _alarm_incident_id="incident-1",
                                           _siren_silenced_incident=None)
        self.manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(), _revision=7, alarm=self.alarm,
            storage=types.SimpleNamespace(
                data={"notifications": {"history": {}}},
                get_sos_runtime=lambda: {"sos_active": False}),
            devices=types.SimpleNamespace(get_by_profile=lambda _: self.record),
            _current_incident_identity=lambda: ("incident-1", None, None))
        self.bridge = bridge_module.NativeDeliveryBridge(self.manager)
        self.bridge.catchup_store = catchup.MissedAlertStore(None, AsyncMock(), lambda: self.now)

    async def check_in(self, *visible):
        self.now += 60
        return await self.bridge.catch_up("profile", "device", [], visible_incidents=list(visible))

    async def test_a_silenced_alarm_is_named(self):
        self.alarm._siren_silenced_incident = "incident-1"
        result = await self.check_in(self.ALARM, "rubise_incident_sos_other")
        self.assertEqual([self.ALARM], result["silenced_incidents"])
        # It is still running, so it has not ended.
        self.assertNotIn(self.ALARM, result["ended_incidents"])

    async def test_a_sounding_alarm_is_not_silenced(self):
        self.assertEqual([], (await self.check_in(self.ALARM))["silenced_incidents"])

    async def test_an_earlier_silence_does_not_cover_a_new_alarm(self):
        self.alarm._siren_silenced_incident = "incident-0"
        self.assertEqual([], (await self.check_in(self.ALARM))["silenced_incidents"])

    async def test_it_only_repeats_what_the_phone_named(self):
        self.alarm._siren_silenced_incident = "incident-1"
        self.assertEqual([], (await self.check_in("rubise_incident_alarm_other"))["silenced_incidents"])

    async def test_a_disarmed_alarm_is_ended_not_silenced(self):
        self.alarm._siren_silenced_incident = "incident-1"
        self.alarm.alarm_state = "disarmed"
        result = await self.check_in(self.ALARM)
        self.assertEqual([], result["silenced_incidents"])
        self.assertEqual([self.ALARM], result["ended_incidents"])

    async def test_an_old_app_gets_the_same_response_as_before(self):
        self.alarm._siren_silenced_incident = "incident-1"
        result = await self.bridge.catch_up("profile", "device", [])
        self.assertNotIn("silenced_incidents", result)


class DurableSilenceRecipientTests(unittest.IsolatedAsyncioTestCase):
    async def test_active_alarm_from_before_update_keeps_its_history_recipients(self):
        from tests.test_mobile_delivery_bridge import ReconnectDuringAlarmTests

        fixture = ReconnectDuringAlarmTests()
        await fixture.asyncSetUp()
        self.addAsyncCleanup(fixture.asyncTearDown)
        fixture.target.update(target_type="rubise_native_app")
        storage = fixture.manager.storage
        storage.save = AsyncMock()
        storage.data["notifications"]["history"] = {"records": [
            {"incident_id": "episode", "resolved_device_id": "target", "status": "accepted"},
        ]}
        legacy = fixture.ledger.empty()
        legacy.pop("alarm_recipients")
        ledger = fixture.coordinator.ledger = fixture.ledger.load(legacy, AsyncMock())
        await fixture.bridge._seed_alarm_recipients_from_history(ledger)
        history = import_module(notifications.__package__ + ".notification_history")
        await history.clear_notification_history(storage)
        self.assertTrue(fixture.bridge.has_incident_delivery(fixture.target, "episode"))

    async def test_acknowledged_recipient_survives_history_clear_and_ledger_reload(self):
        from tests.test_mobile_delivery_bridge import ReconnectDuringAlarmTests

        fixture = ReconnectDuringAlarmTests()
        await fixture.asyncSetUp()
        self.addAsyncCleanup(fixture.asyncTearDown)
        fixture.target.update(target_type="rubise_native_app")
        storage = fixture.manager.storage
        storage.save = AsyncMock()
        record = {"incident_id": "episode", "resolved_device_id": "target", "status": "accepted"}
        storage.data["notifications"]["history"] = {"records": [record]}
        self.assertTrue(fixture.bridge.submit(fixture.target, fixture.alarm_payload(seconds_left=30))["accepted"])

        pending = fixture.coordinator.pending[("profile", "device", "alarm-delivery")]
        async with asyncio.timeout(2):
            while not pending.generation:
                await asyncio.sleep(.005)
        self.assertTrue(fixture.coordinator.acknowledge(
            profile="profile", device="device", notification="alarm-delivery",
            delivery="alarm-delivery", revision=1, generation=pending.generation,
        ))
        await fixture.settled()
        self.assertFalse(fixture.bridge.open_alerts)
        self.assertFalse(fixture.coordinator.pending)

        history = import_module(notifications.__package__ + ".notification_history")
        await history.clear_notification_history(storage)
        self.assertEqual(set(), history.incident_recipient_ids(storage, "episode"))
        ledger = fixture.ledger
        fixture.coordinator.ledger = ledger.load(ledger.save.await_args.args[0], AsyncMock())
        hass = types.SimpleNamespace(data={"home_alarm": {"mobile_protocol_manager": types.SimpleNamespace(
            _native_delivery_bridge=fixture.bridge,
        )}})
        self.assertEqual(1, await notifications.async_signal_native_siren_silenced(hass, storage, incident_id="episode"))
        self.assertEqual(0, await notifications.async_signal_native_siren_silenced(hass, storage, incident_id="other"))

        # A stale history row must not override a recorded authority change.
        fixture.record["security_epoch"] += 1
        storage.data["notifications"]["history"]["records"] = [record]
        self.assertEqual(0, await notifications.async_signal_native_siren_silenced(hass, storage, incident_id="episode"))


class SirenMinutesValidationTests(unittest.TestCase):
    def test_each_choice_is_kept(self):
        for minutes in (0, 1, 5, 10, 15, 30):
            with self.subTest(minutes=minutes):
                self.assertEqual({"sound": "alarm", "siren_minutes": minutes},
                                 targets.validate_alarm_presentation({"sound": "alarm", "siren_minutes": minutes}))

    def test_other_values_are_refused(self):
        for value in (2, 31, -1, True, False, "5", 5.0, None):
            with self.subTest(value=value), self.assertRaises(ValueError):
                targets.validate_alarm_presentation({"siren_minutes": value})

    def test_the_saved_choice_survives_resolution(self):
        target = {"settings": {"alarm_presentation": {"sound": "alarm", "siren_minutes": 0}}}
        self.assertEqual(0, targets.resolve_alarm_presentation(target)["siren_minutes"])

    def test_a_setting_without_it_is_unchanged(self):
        saved = {"style": "notification", "sound": "alarm", "persistent": False, "repeat_sound": True}
        self.assertEqual(saved, targets.validate_alarm_presentation(dict(saved)))
        self.assertNotIn("siren_minutes", targets.resolve_alarm_presentation({"settings": {}}))

    def test_the_setup_read_advertises_the_choices(self):
        source = (ROOT / "mobile_setup.py").read_text(encoding="utf-8")
        self.assertIn('"siren_minutes_choices": list(ALARM_SIREN_MINUTES)', source)


class SirenMinutesSchemaTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        from tests.test_mobile_setup_websocket_schema import MobileSetupWebSocketSchemaTests as Base

        Base.setUpClass()
        cls.schema = Base.schema

    def save(self, alarm):
        return {
            "request_id": "request", "security_epoch": 1, "expected_device_id": "device",
            "expected_user_id": "user", "operation": "save", "expected_revision": "revision",
            "configuration": {"name": "Phone", "enabled": True,
                              "settings": {"alarm_presentation": alarm}},
        }

    def test_the_save_accepts_each_choice(self):
        import voluptuous as vol

        for minutes in (0, 1, 5, 10, 15, 30):
            request = self.save({"sound": "alarm", "siren_minutes": minutes})
            self.assertEqual(request, self.schema(request))
        for value in (2, True, "5"):
            with self.subTest(value=value), self.assertRaises(vol.Invalid):
                self.schema(self.save({"siren_minutes": value}))

    def test_the_save_checks_the_vibration_like_the_service_does(self):
        import voluptuous as vol

        good = AlarmVibrationValidationTests.GOOD
        for value in (good, {**good, "style": "short"}, {**good, "total_ms": 60000, "pulse_ms": 200, "pause_ms": 3000}):
            request = self.save({"vibration": value})
            self.assertEqual(request, self.schema(request))
        for value in AlarmVibrationValidationTests.bad():
            with self.subTest(value=value), self.assertRaises(vol.Invalid):
                self.schema(self.save({"vibration": value}))


class AlarmVibrationValidationTests(unittest.TestCase):
    GOOD = {"style": "pulsing", "total_ms": 5000, "pulse_ms": 800, "pause_ms": 800}

    @classmethod
    def bad(cls):
        good = cls.GOOD
        return [None, "short", {}, {"style": "short"}, {**good, "style": "loud"}, {**good, "extra": 1},
                {**good, "total_ms": 1999}, {**good, "total_ms": 60001}, {**good, "pulse_ms": 199},
                {**good, "pulse_ms": 2001}, {**good, "pause_ms": 0}, {**good, "pause_ms": 3001},
                {**good, "pulse_ms": True}, {**good, "pulse_ms": 800.0}, {**good, "pause_ms": "800"}]

    def test_a_complete_choice_is_kept_beside_the_others(self):
        saved = {"sound": "vibrate", "siren_minutes": 5, "vibration": self.GOOD}
        self.assertEqual(saved, targets.validate_alarm_presentation(saved))
        self.assertEqual(self.GOOD, targets.resolve_alarm_presentation(
            {"settings": {"alarm_presentation": saved}})["vibration"])

    def test_anything_else_is_refused(self):
        for value in self.bad():
            with self.subTest(value=value), self.assertRaises(ValueError):
                targets.validate_alarm_presentation({"vibration": value})

    def test_an_older_setting_stays_without_it(self):
        self.assertNotIn("vibration", targets.resolve_alarm_presentation({"settings": {"alarm_presentation": {"sound": "alarm"}}}))

    def test_the_setup_read_says_it_keeps_the_choice(self):
        self.assertIn('"alarm_vibration": True', (ROOT / "mobile_setup.py").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
