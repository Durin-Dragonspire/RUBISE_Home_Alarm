from __future__ import annotations

import asyncio
import importlib.util
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "_peer_refresh_tests_for_absence", Path(__file__).with_name("test_phone_departure_peer_refresh.py")
)
_PEERS = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_PEERS)
_GUARD = _PEERS._GUARD
smart_arm = _PEERS.smart_arm
FakeState = _PEERS.FakeState
FakeProtocol = _PEERS.FakeProtocol
_profile = _PEERS._profile
_rubise = _PEERS._rubise
NOON = _PEERS.NOON


def _absent(until=None):
    return {"since": "2026-05-30T08:00:00+00:00", "until": until, "set_by": "admin"}


class FakeProfileAuth:
    def __init__(self, links):
        self.links = links

    def admin_profile_status(self, user_id):
        return {"linked_ha_user_ids": list(self.links.get(user_id, []))}


class _AbsenceHarness(_GUARD._DepartureHarness):
    def _absence_manager(self, states, profiles, *, users, guard=None, phones=None, links=None):
        manager, commands = self._manager(states, profiles, guard)
        manager._storage.data["users"] = users
        # Everyone has an alert target of their own, as in a real household,
        # so one absent person never makes up the whole household.
        if len(users) == 1:
            # Someone stays home, or the household safeguard would hold the absence.
            users.append({"id": "housemate"})
        targets = manager._storage.data.setdefault("notifications", {}).setdefault("devices", {})
        for user in users:
            targets.setdefault(f"alerts_{user['id']}", {
                "name": f"{user['id']} alerts", "enabled": True,
                "companion_security": {"assigned_user_id": user["id"]},
            })
        manager._storage.data["mobile_app"] = {"devices": dict(phones or {})}
        protocol = FakeProtocol(dict(phones or {}))
        manager._hass.data = {"home_alarm": {
            "mobile_protocol_manager": protocol,
            "profile_auth": FakeProfileAuth(links or {}),
        }}
        manager.set_device_reporting_resolver(lambda _device_id: None)
        return manager, commands, protocol

    def _move(self, manager, entity_id, old, new):
        previous = manager._hass.states.get(entity_id)
        attributes = {k: v for k, v in (getattr(previous, "attributes", {}) or {}).items() if k != "friendly_name"}
        manager._hass.states[entity_id] = FakeState(entity_id, new, **attributes)
        return manager.async_handle_presence_state_change(entity_id, old, new)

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


class AbsentOwnRuleTests(_AbsenceHarness, unittest.TestCase):
    def test_absent_persons_own_rule_ignores_their_departure(self):
        manager, commands, _ = self._absence_manager(
            {"person.maria": ("home",), "person.joao": ("not_home",)},
            [_profile("maria", "person.maria", assigned_user_id="maria"), _profile("joao", "person.joao")],
            users=[{"id": "maria", "name": "Maria", "absence": _absent()}, {"id": "joao", "name": "Joao"}],
        )
        self._run(manager, lambda: self._move(manager, "person.maria", "home", "not_home"))
        self.assertEqual(commands, [])
        self.assertIsNone(manager._location_runtime_for("maria").get("episode"))
        self.assertEqual(self._last_reason(manager, "maria"), "user_absent")

    def test_rule_owned_by_an_absent_persons_phone_is_paused(self):
        phones = {"phone-maria": {"device_id": "phone-maria", "assigned_user_id": "maria", "status": "active"}}
        manager, commands, _ = self._absence_manager(
            {"person.maria": ("home",)},
            [_profile("maria", "person.maria", owner_device_id="phone-maria")],
            users=[{"id": "maria", "absence": _absent()}],
            phones=phones,
        )
        self._run(manager, lambda: self._move(manager, "person.maria", "home", "not_home"))
        self.assertEqual(commands, [])
        self.assertEqual(self._last_reason(manager, "maria"), "user_absent")

    def test_paused_rule_is_shown_as_paused_absent(self):
        manager, _, _ = self._absence_manager(
            {
                "person.maria": ("home",),
                "zone.home": FakeState("zone.home", "1", latitude=1.0, longitude=2.0, radius=100),
            },
            [_profile("maria", "person.maria", assigned_user_id="maria"), _profile("joao", "person.joao")],
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
        )
        payload = manager.location_payload()
        paused = {item["id"]: item["paused_reason"] for item in payload["profiles"]}
        self.assertEqual(paused, {"maria": "user_absent", "joao": None})
        readiness = {item["profile_id"]: item for item in payload["readiness"]["profiles"]}
        self.assertEqual(readiness["maria"]["status"], "paused")
        self.assertEqual(readiness["maria"]["reason"], "user_absent")
        self.assertEqual(readiness["maria"]["paused_reason"], "user_absent")
        self.assertIsNone(readiness["joao"]["paused_reason"])
        # Never stored with the rule.
        stored = manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"]
        self.assertNotIn("paused_reason", str(stored))

    def test_an_absence_that_has_ended_pauses_nothing(self):
        manager, commands, _ = self._absence_manager(
            {"person.maria": ("home",)},
            [_profile("maria", "person.maria", assigned_user_id="maria")],
            users=[{"id": "maria", "absence": _absent(until="2026-06-01T11:00:00+00:00")}],
        )
        self._run(manager, lambda: self._move(manager, "person.maria", "home", "not_home"))
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_departure_in_progress_is_cancelled_when_its_person_becomes_absent(self):
        users = [{"id": "maria"}]
        manager, commands, _ = self._absence_manager(
            {"person.maria": ("home",)},
            [_profile("maria", "person.maria", assigned_user_id="maria", grace_minutes=5)],
            users=users,
        )

        async def steps():
            await self._move(manager, "person.maria", "home", "not_home")
            self.assertEqual(manager._location_runtime_for("maria")["episode"]["status"], "pending")
            users[0]["absence"] = _absent()
            return await manager.async_execute_location_episode("maria")

        result = self._run(manager, steps)
        self.assertEqual(result["reason"], "user_absent")
        runtime = manager._location_runtime_for("maria")
        self.assertIsNone(runtime["episode"])
        self.assertEqual(runtime["last_reset_reason"], "user_absent")
        self.assertEqual(commands, [])

    def test_marking_someone_absent_stops_their_departure_at_once(self):
        users = [{"id": "maria"}]
        manager, commands, _ = self._absence_manager(
            {"person.maria": ("home",)},
            [_profile("maria", "person.maria", assigned_user_id="maria", grace_minutes=5)],
            users=users,
        )

        async def steps():
            await self._move(manager, "person.maria", "home", "not_home")
            users[0]["absence"] = _absent()
            await manager.async_absence_changed()

        self._run(manager, steps)
        runtime = manager._location_runtime_for("maria")
        self.assertIsNone(runtime["episode"])
        self.assertEqual(runtime["last_reset_reason"], "user_absent")
        self.assertEqual(commands, [])

    def test_paused_rule_ignores_wifi_evidence(self):
        manager, commands, _ = self._absence_manager(
            {"person.maria": ("not_home",)},
            [_profile("maria", "person.maria", assigned_user_id="maria", owner_device_id="phone-maria",
                      wifi_arming={"enabled": True, "mode": "wifi_or_location"})],
            users=[{"id": "maria", "absence": _absent()}],
        )
        evidence = {"kind": "departed", "request_id": "r1",
                    "left_at": (NOON - timedelta(minutes=10)).isoformat(), "grace_seconds": 600}
        result = asyncio.run(manager.async_handle_wifi_evidence("maria", evidence))
        self.assertEqual(result["reason"], "user_absent")
        self.assertNotIn("wifi_departed_at", manager._location_runtime_for("maria"))
        self.assertEqual(commands, [])

    def test_paused_rule_sends_no_location_refresh(self):
        manager, _, _ = self._absence_manager(
            {"person.maria": ("home",)},
            [_profile("maria", "person.maria", assigned_user_id="maria")],
            users=[{"id": "maria", "absence": _absent()}],
        )
        profile = manager._get_location_profile("maria")
        self.assertEqual(
            manager._location_refresh_preflight(profile, reason="manual_test", manual=True)["reason"], "user_absent")
        self.assertEqual(
            manager._location_refresh_preflight(profile, reason="manual_test", manual=True, force=True)["reason"],
            "user_absent")
        sent = []
        original = smart_arm._async_request_companion_location_refresh

        async def companion(*args, **kwargs):
            sent.append(kwargs)
            return {"ok": True}

        smart_arm._async_request_companion_location_refresh = companion
        self.addCleanup(setattr, smart_arm, "_async_request_companion_location_refresh", original)
        result = asyncio.run(manager._send_location_refresh_stage(
            profile, {}, {"device_id": "mobile_app_maria", "notify_service": "notify.mobile_app_maria"},
            entity_id="person.maria", reason="stale_home", request_id="request-1",
            response_window_seconds=60, mode="runtime", command="request_location_update",
            command_stage="primary_location_update", ttl_seconds=30,
        ))
        self.assertEqual(result["reason"], "user_absent")
        self.assertEqual(sent, [])


class AbsentHouseholdTests(_AbsenceHarness, unittest.TestCase):
    def _household(self, **joao):
        return [
            _profile("maria", "person.maria", assigned_user_id="maria", enabled=False),
            _profile("joao", "person.joao", **joao),
        ]

    def test_another_persons_departure_arms_while_the_absent_person_is_home(self):
        manager, commands, _ = self._absence_manager(
            {"person.maria": ("home",), "person.joao": ("home",)},
            self._household(),
            users=[{"id": "maria"}, {"id": "joao"}],
            guard={"extra_entities": ["person.maria"]},
        )
        self._run(manager, lambda: self._move(manager, "person.joao", "home", "not_home"))
        self.assertEqual(commands, [])  # Control: Maria at home blocks Joao.

        manager, commands, _ = self._absence_manager(
            {"person.maria": FakeState("person.maria", "home", user_id="ha-maria"), "person.joao": ("home",)},
            self._household(),
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
            guard={"extra_entities": ["person.maria"]},
            links={"maria": ["ha-maria"]},
        )
        self._run(manager, lambda: self._move(manager, "person.joao", "home", "not_home"))
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_absent_person_found_through_their_phone_tracker(self):
        phones = {"phone-maria": _rubise("phone-maria", "device_tracker.maria_phone", "p-maria",
                                        assigned_user_id="maria")}
        manager, commands, _ = self._absence_manager(
            {
                "device_tracker.maria_phone": ("home",),
                "person.maria": FakeState("person.maria", "home", device_trackers=["device_tracker.maria_phone"]),
                "person.joao": ("home",),
            },
            [_profile("joao", "person.joao")],
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
            guard={"extra_entities": ["person.maria"]},
            phones=phones,
        )
        members = {item["entity_id"]: item["state_kind"] for item in manager.household_status()["members"]}
        self.assertEqual(members["person.maria"], "absent")
        self._run(manager, lambda: self._move(manager, "person.joao", "home", "not_home"))
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_absent_person_found_through_their_linked_home_assistant_user(self):
        manager, commands, _ = self._absence_manager(
            {"person.maria": FakeState("person.maria", "home", user_id="ha-maria"), "person.joao": ("home",)},
            [_profile("joao", "person.joao")],
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
            guard={"extra_entities": ["person.maria"]},
            links={"maria": ["ha-maria"], "joao": ["ha-joao"]},
        )
        self.assertIn("person.maria", manager._absent_entities_now())
        self.assertNotIn("person.joao", manager._absent_entities_now())
        self._run(manager, lambda: self._move(manager, "person.joao", "home", "not_home"))
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_household_status_lists_the_absent_member_as_absent(self):
        manager, _, _ = self._absence_manager(
            {"person.maria": FakeState("person.maria", "home", user_id="ha-maria"), "person.joao": ("home",)},
            self._household(),
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
            guard={"extra_entities": ["person.maria"]},
            links={"maria": ["ha-maria"]},
        )
        members = {item["entity_id"]: item["state_kind"] for item in manager.household_status()["members"]}
        self.assertEqual(members, {"person.maria": "absent", "person.joao": "home"})

    def test_nobody_home_check_ignores_absent_people(self):
        manager, _, _ = self._absence_manager(
            {"person.maria": FakeState("person.maria", "home", user_id="ha-maria"),
             "person.joao": ("not_home",)},
            [],
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
            links={"maria": ["ha-maria"]},
        )
        # No departure rules: every Home Assistant person, minus the absent one.
        self.assertTrue(manager.nobody_home_check()["ok"])
        manager._storage.data["users"][0].pop("absence")
        self.assertEqual(manager.nobody_home_check()["reason"], "household_home")

    def test_nobody_home_check_with_rules_ignores_absent_people(self):
        manager, _, _ = self._absence_manager(
            {"person.maria": FakeState("person.maria", "home", user_id="ha-maria"),
             "person.joao": ("not_home",)},
            self._household(),
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
            guard={"extra_entities": ["person.maria"]},
            links={"maria": ["ha-maria"]},
        )
        self.assertTrue(manager.nobody_home_check()["ok"])

    def test_absent_persons_arrival_does_not_cancel_another_departure(self):
        manager, commands, _ = self._absence_manager(
            {"person.maria": FakeState("person.maria", "not_home", user_id="ha-maria"), "person.joao": ("home",)},
            self._household(grace_minutes=5),
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
            guard={"extra_entities": ["person.maria"]},
            links={"maria": ["ha-maria"]},
        )

        async def steps():
            await self._move(manager, "person.joao", "home", "not_home")
            self.assertEqual(manager._location_runtime_for("joao")["episode"]["status"], "pending")
            await self._move(manager, "person.maria", "not_home", "home")

        self._run(manager, steps)
        episode = manager._location_runtime_for("joao")["episode"]
        self.assertIsNotNone(episode)
        self.assertEqual(episode["status"], "pending")
        self.assertNotEqual(manager._location_runtime_for("joao").get("last_reset_reason"), "household_returned")

    def test_present_persons_arrival_still_cancels_another_departure(self):
        manager, _, _ = self._absence_manager(
            {"person.maria": ("not_home",), "person.joao": ("home",)},
            self._household(grace_minutes=5),
            users=[{"id": "maria"}, {"id": "joao"}],
            guard={"extra_entities": ["person.maria"]},
        )

        async def steps():
            await self._move(manager, "person.joao", "home", "not_home")
            await self._move(manager, "person.maria", "not_home", "home")

        self._run(manager, steps)
        self.assertEqual(manager._location_runtime_for("joao")["last_reset_reason"], "household_returned")

    def test_everyone_left_rule_does_not_wait_for_an_absent_member(self):
        manager, commands, _ = self._absence_manager(
            {"person.maria": FakeState("person.maria", "home", user_id="ha-maria"), "person.joao": ("home",)},
            [_profile("family", "person.joao", trigger_policy="everyone_selected",
                      entities=["person.joao", "person.maria"])],
            users=[{"id": "maria", "absence": _absent()}, {"id": "joao"}],
            links={"maria": ["ha-maria"]},
        )
        self._run(manager, lambda: self._move(manager, "person.joao", "home", "not_home"))
        self.assertEqual([command for command, _ in commands], ["arm_away"])


class AbsentPeerRefreshTests(_AbsenceHarness, unittest.TestCase):
    def setUp(self):
        self.clock = [NOON]
        self.companion = []
        originals = (smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time,
                     smart_arm._async_request_companion_location_refresh)

        def restore():
            (smart_arm.dt_util.utcnow, smart_arm.async_track_point_in_time,
             smart_arm._async_request_companion_location_refresh) = originals

        self.addCleanup(restore)
        smart_arm.dt_util.utcnow = lambda: self.clock[0]
        smart_arm.async_track_point_in_time = lambda hass, callback, when: (lambda: None)

        async def companion(hass, storage, **kwargs):
            self.companion.append(kwargs)
            return {"ok": True}

        smart_arm._async_request_companion_location_refresh = companion

    def test_household_refresh_never_asks_an_absent_persons_phone(self):
        phones = {
            "joao": _rubise("joao", "device_tracker.joao_phone", "p-joao", assigned_user_id="joao"),
            "bob": _rubise("bob", "device_tracker.bob_phone", "p-bob", assigned_user_id="bob"),
        }
        manager, _, protocol = self._absence_manager(
            {"person.maria": ("home",), "device_tracker.joao_phone": ("not_home",),
             "device_tracker.bob_phone": ("not_home",), "device_tracker.ana": ("not_home",)},
            [
                _profile("maria", "person.maria", grace_minutes=5),
                _profile("joao", "device_tracker.joao_phone", enabled=False),
                _profile("bob", "device_tracker.bob_phone", enabled=False),
                _profile("ana", "device_tracker.ana", enabled=False),
            ],
            users=[{"id": "maria"}, {"id": "joao", "absence": _absent()}, {"id": "bob"},
                   {"id": "ana", "absence": _absent()}],
            guard={"extra_entities": ["device_tracker.joao_phone", "device_tracker.bob_phone", "device_tracker.ana"],
                   "peer_refresh": {"max_wait_seconds": 60}},
            phones=phones,
        )
        manager._ha_device_for_entity = lambda entity_id: {"device_tracker.ana": "ha-ana"}.get(entity_id)
        manager._storage.data["notifications"]["devices"]["mobile_app_ana"] = {
            "name": "Ana phone", "service": "notify.mobile_app_ana", "enabled": True, "ha_device_id": "ha-ana",
            "companion_security": {"assigned_user_id": "ana", "usage_profile": "personal"},
        }
        self._run(manager, lambda: self._move(manager, "person.maria", "home", "not_home"))
        # Joao (absent RUBISE phone) and Ana (absent Companion phone) are never asked.
        self.assertEqual([item["profile_id"] for item in protocol.requests], ["p-bob"])
        self.assertEqual(self.companion, [])

    def test_everyone_left_rule_does_not_ask_an_absent_members_phone_to_confirm(self):
        phones = {"joao": _rubise("joao", "device_tracker.joao_phone", "p-joao", assigned_user_id="joao")}
        manager, _, protocol = self._absence_manager(
            {"person.maria": ("home",), "device_tracker.joao_phone": ("not_home",)},
            [_profile("family", "person.maria", trigger_policy="everyone_selected",
                      entities=["person.maria", "device_tracker.joao_phone"], grace_minutes=0)],
            users=[{"id": "maria"}, {"id": "joao", "absence": _absent()}],
            guard={"peer_refresh": {"max_wait_seconds": 60}},
            phones=phones,
        )
        self._run(manager, lambda: self._move(manager, "person.maria", "home", "not_home"))
        self.assertEqual(protocol.requests, [])

    def test_marking_the_awaited_person_absent_lets_the_departure_go_ahead(self):
        phones = {"bob": _rubise("bob", "device_tracker.bob_phone", "p-bob", assigned_user_id="bob")}
        users = [{"id": "maria"}, {"id": "bob"}]
        manager, commands, protocol = self._absence_manager(
            {"person.maria": ("home",), "device_tracker.bob_phone": ("not_home",)},
            [_profile("maria", "person.maria", grace_minutes=5),
             _profile("bob", "device_tracker.bob_phone", enabled=False)],
            users=users,
            guard={"extra_entities": ["device_tracker.bob_phone"], "peer_refresh": {"max_wait_seconds": 600}},
            phones=phones,
        )

        async def steps():
            await self._move(manager, "person.maria", "home", "not_home")
            self.clock[0] = NOON + timedelta(minutes=6)
            result = await manager.async_execute_location_episode("maria")
            self.assertEqual(result["reason"], "awaiting_household_refresh")
            await manager.async_absence_changed()  # Control: nobody is absent yet.
            await asyncio.sleep(0)
            self.assertEqual(manager._location_runtime_for("maria")["episode"]["status"], "awaiting_household")
            users[1]["absence"] = _absent()
            await manager.async_absence_changed()

        self._run(manager, steps)
        self.assertEqual([item["profile_id"] for item in protocol.requests], ["p-bob"])
        self.assertEqual([command for command, _ in commands], ["arm_away"])


if __name__ == "__main__":
    unittest.main()
