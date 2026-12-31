from __future__ import annotations

import asyncio
import importlib.util
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "_household_guard_tests_for_peers", Path(__file__).with_name("test_phone_departure_household_guard.py")
)
_GUARD = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_GUARD)
smart_arm = _GUARD.smart_arm
FakeState = _GUARD.FakeState
_profile = _GUARD._profile
NOON = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)


class FakeProtocol:
    def __init__(self, devices):
        self.devices = type("Devices", (), {"data": {"devices": devices}})()
        self.requests = []

    def _dedicated_mobile_tracker(self, record, domain_data):
        return record.get("tracker")

    async def async_request_location(self, request):
        self.requests.append(request)
        return request


def _rubise(device_id, tracker, profile_id, **extra):
    return {"device_id": device_id, "profile_id": profile_id, "status": "active",
            "usage_profile": "personal", "tracker": tracker, **extra}


class PeerRefreshTests(_GUARD._DepartureHarness, unittest.TestCase):
    def setUp(self):
        self.clock = [NOON]
        self.timers = []
        self.companion = []
        originals = (smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time,
                     smart_arm._async_request_companion_location_refresh)

        def restore():
            (smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time,
             smart_arm._async_request_companion_location_refresh) = originals

        self.addCleanup(restore)
        smart_arm.dt_util.utcnow = lambda: self.clock[0]

        def track(hass, callback, when):
            self.timers.append((when, callback))
            return lambda: None

        async def companion(hass, storage, **kwargs):
            self.companion.append(kwargs)
            return {"ok": True}

        smart_arm.async_track_point_in_time = track
        smart_arm._async_request_companion_location_refresh = companion

    def _setup(self, states, profiles, devices, guard=None):
        manager, commands = self._manager(states, profiles, guard)
        protocol = FakeProtocol(devices)
        manager._hass.data = {"home_alarm": {"mobile_protocol_manager": protocol}}
        manager._ha_device_for_entity = lambda entity_id: {"device_tracker.ana": "ha-ana"}.get(entity_id)
        manager._storage.data["notifications"]["devices"]["mobile_app_ana"] = {
            "name": "Ana phone", "service": "notify.mobile_app_ana", "enabled": True, "ha_device_id": "ha-ana",
        }
        return manager, commands, protocol

    def _run(self, manager, steps):
        async def run():
            manager._hass.loop = asyncio.get_running_loop()
            manager._hass.async_create_task = lambda coro, *args, **kwargs: asyncio.get_running_loop().create_task(coro)
            await manager.async_setup()
            result = await steps()
            for _ in range(5):
                await asyncio.sleep(0)
            return result

        return asyncio.run(run())

    def _leave(self, manager, entity_id="person.maria"):
        previous = manager._hass.states.get(entity_id)
        attributes = {k: v for k, v in (getattr(previous, "attributes", {}) or {}).items() if k != "friendly_name"}
        manager._hass.states[entity_id] = FakeState(entity_id, "not_home", **attributes)
        return manager.async_handle_presence_state_change(entity_id, "home", "not_home")

    def _states(self, **extra):
        return {"person.maria": ("home",), "device_tracker.joao_phone": ("not_home",),
                "device_tracker.ana": ("not_home",), "device_tracker.bob_phone": ("not_home",), **extra}

    def _household(self, **maria):
        return [
            _profile("maria", "person.maria", **maria),
            _profile("joao", "device_tracker.joao_phone", enabled=False),
            _profile("ana", "device_tracker.ana", enabled=False),
            _profile("bob", "device_tracker.bob_phone", enabled=False),
        ]

    def _guard(self, **peer):
        return {"extra_entities": ["device_tracker.joao_phone", "device_tracker.ana", "device_tracker.bob_phone"],
                "peer_refresh": {"max_wait_seconds": 60, **peer}}

    def _devices(self):
        return {
            "joao": _rubise("joao", "device_tracker.joao_phone", "p-joao"),
            "bob": _rubise("bob", "device_tracker.bob_phone", "p-bob", location_reporting={"mode": "off"}),
        }

    def test_departure_asks_every_other_phone_but_never_an_opted_out_one(self):
        manager, _, protocol = self._setup(self._states(), self._household(grace_minutes=5), self._devices(), self._guard())
        self._run(manager, lambda: self._leave(manager))
        self.assertEqual([item["profile_id"] for item in protocol.requests], ["p-joao"])
        self.assertEqual(protocol.requests[0]["reason"], "household_departure_check")
        self.assertEqual([item["entity_id"] for item in self.companion], ["device_tracker.ana"])
        # The departing phone is re-checked one minute before the grace ends.
        self.assertIn(NOON + timedelta(minutes=4), [when for when, _ in self.timers])

    def test_unreachable_rubise_phone_is_not_retried_through_companion(self):
        manager, _, protocol = self._setup(self._states(), self._household(), self._devices(), self._guard())

        async def unreachable(_request):
            raise ValueError("mobile_device_unreachable")

        protocol.async_request_location = unreachable
        original = smart_arm._exact_rubise_mobile_location_target
        self.addCleanup(setattr, smart_arm, "_exact_rubise_mobile_location_target", original)
        smart_arm._exact_rubise_mobile_location_target = lambda *_: ("p-joao", protocol)
        result = asyncio.run(manager._send_location_refresh_stage(
            {"id": "maria"}, {}, {"device_id": "joao", "notify_service": "notify.mobile_app_joao"},
            entity_id="device_tracker.joao_phone", reason="test", request_id="request-1",
            response_window_seconds=60, mode="runtime", command="request_location_update",
            command_stage="primary_location_update", ttl_seconds=30,
        ))
        self.assertFalse(result["ok"])
        self.assertTrue(result["phone_unreachable"])
        self.assertEqual([], self.companion)

    def test_long_answer_window_does_not_accept_an_older_location(self):
        manager, _, protocol = self._setup(self._states(), self._household(), self._devices(), self._guard())
        original = smart_arm._exact_rubise_mobile_location_target
        self.addCleanup(setattr, smart_arm, "_exact_rubise_mobile_location_target", original)
        smart_arm._exact_rubise_mobile_location_target = lambda *_: ("p-joao", protocol)
        asyncio.run(manager._send_location_refresh_stage(
            {"id": "maria"}, {}, {"device_id": "joao", "notify_service": "notify.mobile_app_joao"},
            entity_id="device_tracker.joao_phone", reason="test", request_id="request-2",
            response_window_seconds=300, mode="runtime", command="request_location_update",
            command_stage="primary_location_update", ttl_seconds=30,
        ))
        self.assertEqual(30, protocol.requests[-1]["freshness_seconds"])

    def test_short_grace_waits_for_answers_and_resumes_when_they_arrive(self):
        manager, commands, _ = self._setup(
            self._states(), self._household(grace_minutes=0), {"joao": self._devices()["joao"]}, self._guard())

        async def steps():
            await self._leave(manager)
            episode = manager._location_runtime_for("maria")["episode"]
            self.assertEqual(episode["status"], "awaiting_household")
            self.assertEqual(commands, [])
            answer = FakeState("device_tracker.joao_phone", "not_home")
            answer.last_updated = NOON + timedelta(seconds=5)
            manager._hass.states["device_tracker.joao_phone"] = answer
            companion = FakeState("device_tracker.ana", "not_home")
            companion.last_updated = NOON + timedelta(seconds=6)
            manager._hass.states["device_tracker.ana"] = companion
            await manager.async_handle_presence_state_change("device_tracker.ana", "not_home", "not_home")

        self._run(manager, steps)
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_a_fresh_home_answer_blocks_the_departure(self):
        manager, commands, _ = self._setup(
            self._states(), self._household(grace_minutes=0), {"joao": self._devices()["joao"]},
            self._guard(confirm_departing=False))
        self.companion.clear()

        async def steps():
            await self._leave(manager)
            answer = FakeState("device_tracker.joao_phone", "home")
            answer.last_updated = NOON + timedelta(seconds=5)
            manager._hass.states["device_tracker.joao_phone"] = answer
            companion = FakeState("device_tracker.ana", "not_home")
            companion.last_updated = NOON + timedelta(seconds=6)
            manager._hass.states["device_tracker.ana"] = companion
            await manager.async_handle_presence_state_change("device_tracker.joao_phone", "not_home", "home")

        self._run(manager, steps)
        self.assertEqual(commands, [])

    def test_the_wait_is_bounded_by_the_deadline(self):
        manager, commands, _ = self._setup(
            self._states(), self._household(grace_minutes=0), {"joao": self._devices()["joao"]}, self._guard())

        async def steps():
            await self._leave(manager)
            self.assertEqual(commands, [])
            self.clock[0] = NOON + timedelta(seconds=61)
            return await manager.async_execute_location_episode("maria")

        self._run(manager, steps)
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_short_grace_also_asks_the_departing_phone_at_the_start(self):
        devices = {**self._devices(), "maria": _rubise("maria", "device_tracker.maria_phone", "p-maria")}
        states = self._states(**{"person.maria": FakeState(
            "person.maria", "home", device_trackers=["device_tracker.maria_phone"])})
        manager, _, protocol = self._setup(states, self._household(grace_minutes=0), devices, self._guard())
        self._run(manager, lambda: self._leave(manager))
        self.assertEqual(sorted(item["profile_id"] for item in protocol.requests), ["p-joao", "p-maria"])

    def test_disabled_refresh_arms_on_schedule_without_asking(self):
        manager, commands, protocol = self._setup(
            self._states(), self._household(grace_minutes=0), self._devices(), self._guard(enabled=False))
        self._run(manager, lambda: self._leave(manager))
        self.assertEqual(protocol.requests, [])
        self.assertEqual(self.companion, [])
        self.assertEqual(len(commands), 1)

    def test_exempt_rules_do_not_ask_other_members(self):
        manager, _, protocol = self._setup(
            self._states(),
            self._household(grace_minutes=0, household_guard_exempt=True, household_guard_exempt_acknowledged=True),
            self._devices(), self._guard(confirm_departing=False))
        self._run(manager, lambda: self._leave(manager))
        self.assertEqual(protocol.requests, [])

    def test_requests_are_rate_limited_per_phone(self):
        manager, _, protocol = self._setup(
            self._states(),
            [*self._household(grace_minutes=5), _profile("maria2", "person.maria", grace_minutes=5, trigger_policy="any_selected")],
            {"joao": self._devices()["joao"]}, self._guard(confirm_departing=False))
        self._run(manager, lambda: self._leave(manager))
        self.assertEqual(len(protocol.requests), 1)

    def _hint_setup(self, reporting):
        devices = {"maria": _rubise("maria", "device_tracker.maria_phone", "p-maria", location_reporting=reporting)}
        profile = _profile("mine", "device_tracker.maria_phone", owner_device_id="maria", grace_minutes=5)
        manager, commands, protocol = self._setup({"device_tracker.maria_phone": ("home",)}, [profile], devices)
        manager.set_device_reporting_resolver(lambda device_id: reporting)
        return manager, commands, protocol

    def test_leaving_home_wifi_asks_the_phone_at_once_and_tightens_pacing(self):
        reporting = {"mode": "interval", "interval_minutes": 5,
                     "wifi_burst": {"enabled": True, "duration_minutes": 10, "interval_minutes": 2}}
        manager, commands, protocol = self._hint_setup(reporting)
        profile = manager._get_location_profile("mine")
        self.assertEqual(manager._location_reliability_settings(profile)["reporting_interval_seconds"], 300)
        result = self._run(manager, lambda: manager.async_handle_wifi_evidence("mine", {
            "kind": "left", "request_id": "hint-1", "left_at": NOON.isoformat(), "grace_seconds": 0}))
        self.assertEqual(result["reason"], "wifi_hint_recorded")
        self.assertEqual([item["profile_id"] for item in protocol.requests], ["p-maria"])
        settings = manager._location_reliability_settings(profile)
        self.assertEqual(settings["reporting_interval_seconds"], 120)
        self.assertTrue(settings["wifi_burst_active"])
        self.assertEqual(commands, [])
        # The burst window ends on its own.
        self.clock[0] = NOON + timedelta(minutes=11)
        self.assertEqual(manager._location_reliability_settings(profile)["reporting_interval_seconds"], 300)

    def test_system_managed_does_not_claim_a_continuous_wifi_burst(self):
        reporting = {"mode": "interval", "interval_minutes": 15, "background_execution": "system_managed",
                     "wifi_burst": {"enabled": True, "duration_minutes": 10, "interval_minutes": 1}}
        manager, commands, _ = self._hint_setup(reporting)
        profile = manager._get_location_profile("mine")
        self._run(manager, lambda: manager.async_handle_wifi_evidence("mine", {
            "kind": "left", "request_id": "system-hint", "left_at": NOON.isoformat(), "grace_seconds": 0}))
        settings = manager._location_reliability_settings(profile)
        self.assertFalse(settings["wifi_burst_active"])
        self.assertEqual(settings["reporting_interval_seconds"], 900)
        self.assertEqual(commands, [])

    def test_rejoining_home_wifi_ends_the_faster_checks(self):
        reporting = {"mode": "zone_only", "wifi_burst": {"enabled": True, "duration_minutes": 10, "interval_minutes": 1}}
        manager, _, _ = self._hint_setup(reporting)
        profile = manager._get_location_profile("mine")
        self.assertFalse(manager._location_reliability_settings(profile)["stale_home_verification_enabled"])

        async def steps():
            await manager.async_handle_wifi_evidence("mine", {
                "kind": "left", "request_id": "hint-1", "left_at": NOON.isoformat(), "grace_seconds": 0})
            active = manager._location_reliability_settings(profile)["reporting_interval_seconds"]
            await manager.async_handle_wifi_evidence("mine", {
                "kind": "returned", "request_id": "hint-2", "left_at": NOON.isoformat(), "grace_seconds": 0})
            return active

        self.assertEqual(self._run(manager, steps), 60)
        self.assertFalse(manager._location_reliability_settings(profile)["stale_home_verification_enabled"])

    def test_a_disabled_burst_or_location_off_never_speeds_up(self):
        for reporting in ({"mode": "interval", "interval_minutes": 5, "wifi_burst": {"enabled": False}},
                          {"mode": "off", "wifi_burst": {"enabled": True, "interval_minutes": 1}}):
            with self.subTest(reporting=reporting):
                manager, _, _ = self._hint_setup(reporting)
                self._run(manager, lambda: manager.async_handle_wifi_evidence("mine", {
                    "kind": "left", "request_id": "hint-1", "left_at": NOON.isoformat(), "grace_seconds": 0}))
                settings = manager._location_reliability_settings(manager._get_location_profile("mine"))
                self.assertNotEqual(settings.get("reporting_interval_seconds"), 60)

    def test_settings_normalize_and_fail_closed(self):
        guard = smart_arm.normalize_location_household_guard(
            {"peer_refresh": {"enabled": "no", "max_wait_seconds": 999, "confirm_departing": "x"}})
        self.assertEqual(guard["peer_refresh"], {"enabled": True, "max_wait_seconds": 120, "confirm_departing": True})


if __name__ == "__main__":
    unittest.main()
