from __future__ import annotations

import asyncio
import importlib.util
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import patch

_SPEC = importlib.util.spec_from_file_location(
    "_smart_arm_trigger_tests", Path(__file__).with_name("test_smart_arm_triggers.py")
)
_TESTS = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_TESTS)
smart_arm = _TESTS.smart_arm


class FakeState:
    def __init__(self, entity_id, state, **attributes):
        self.entity_id = entity_id
        self.state = state
        self.attributes = {"friendly_name": entity_id, **attributes}
        self.last_changed = datetime(2026, 6, 1, 12, 0, tzinfo=timezone.utc)


class FakeStates(dict):
    def async_all(self, domain=None):
        return [item for item in self.values() if domain is None or item.entity_id.startswith(f"{domain}.")]


def _profile(name, entity, **extra):
    return {
        "id": name,
        "name": name,
        "enabled": True,
        "safety_acknowledged": True,
        "primary_entity": entity,
        "entities": [entity],
        "target_action": "arm_away",
        "notification_target": {"devices": ["mobile_app_maria"]},
        "grace_minutes": 0,
        **extra,
    }


class _DepartureHarness:
    def _manager(self, states, profiles, guard=None):
        manager = _TESTS.SmartArmTriggerTests._manager(_TESTS.SmartArmTriggerTests())
        commands = []

        class FakeAlarm:
            _state = "disarmed"

            async def async_execute_card_command(self, command, **kwargs):
                commands.append((command, kwargs))
                return {"accepted": True}

        manager._hass.states = FakeStates({key: FakeState(key, *value) if isinstance(value, tuple) else value
                                           for key, value in states.items()})
        manager._alarm_entity = FakeAlarm()
        config = {"enabled": True, "profiles": profiles}
        if guard is not None:
            config["household_guard"] = guard
        manager._storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"] = config
        return manager, commands

    def _leave(self, manager, entity_id, new_state="not_home"):
        async def run():
            await manager.async_setup()
            manager._hass.states[entity_id] = FakeState(entity_id, new_state)
            await manager.async_handle_presence_state_change(entity_id, "home", new_state)

        asyncio.run(run())

    def _last_reason(self, manager, profile_id):
        for item in reversed(manager._recent_evaluations):
            if item["profile_id"] == profile_id:
                return item["result"].get("reason")
        return None


class HouseholdGuardTests(_DepartureHarness, unittest.TestCase):
    def test_departure_is_blocked_while_another_member_is_home(self):
        manager, commands = self._manager(
            {"person.maria": ("home",), "person.joao": ("home",)},
            [_profile("maria", "person.maria"), _profile("joao", "person.joao")],
        )
        self._leave(manager, "person.maria")
        self.assertEqual(commands, [])
        self.assertEqual(self._last_reason(manager, "maria"), "location_household_home")

    def test_departure_arms_when_every_other_member_is_away(self):
        manager, commands = self._manager(
            {"person.maria": ("home",), "person.joao": ("not_home",)},
            [_profile("maria", "person.maria"), _profile("joao", "person.joao")],
        )
        self._leave(manager, "person.maria")
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_unknown_member_does_not_block_by_default(self):
        manager, commands = self._manager(
            {"person.maria": ("home",), "person.joao": ("unavailable",)},
            [_profile("maria", "person.maria"), _profile("joao", "person.joao")],
        )
        self._leave(manager, "person.maria")
        self.assertEqual(len(commands), 1)

    def test_unknown_member_blocks_when_treated_as_home(self):
        manager, commands = self._manager(
            {"person.maria": ("home",), "person.joao": ("unknown",)},
            [_profile("maria", "person.maria"), _profile("joao", "person.joao")],
            guard={"unknown_policy": "treat_as_home"},
        )
        self._leave(manager, "person.maria")
        self.assertEqual(commands, [])
        self.assertEqual(self._last_reason(manager, "maria"), "location_household_unknown")

    def test_person_and_own_tracker_are_one_individual(self):
        # Maria's person entity still says home, but it is her own phone that
        # left: her lagging person entity must not block her own departure.
        manager, commands = self._manager(
            {
                "device_tracker.maria_phone": ("home",),
                "person.maria": FakeState(
                    "person.maria", "home", device_trackers=["device_tracker.maria_phone"],
                    source="device_tracker.maria_phone",
                ),
            },
            [
                _profile("phone", "device_tracker.maria_phone"),
                _profile("person", "person.maria", enabled=False),
            ],
            guard={"extra_entities": ["person.maria"]},
        )
        self._leave(manager, "device_tracker.maria_phone")
        self.assertEqual(len(commands), 1)

    def test_extra_household_member_without_a_rule_blocks(self):
        manager, commands = self._manager(
            {"person.maria": ("home",), "person.kid": ("home",)},
            [_profile("maria", "person.maria")],
            guard={"extra_entities": ["person.kid"]},
        )
        self._leave(manager, "person.maria")
        self.assertEqual(commands, [])

    def test_disabled_guard_restores_independent_rules(self):
        manager, commands = self._manager(
            {"person.maria": ("home",), "person.joao": ("home",)},
            [_profile("maria", "person.maria"), _profile("joao", "person.joao")],
            guard={"enabled": False},
        )
        self._leave(manager, "person.maria")
        self.assertEqual(len(commands), 1)

    def test_invalid_stored_guard_flag_fails_closed(self):
        guard = smart_arm.normalize_location_household_guard({"enabled": "false", "unknown_policy": "maybe"})
        self.assertTrue(guard["enabled"])
        self.assertEqual(guard["unknown_policy"], "ignore")

    def test_exemption_requires_acknowledgement(self):
        profile = smart_arm.inspect_location_aware_profile(
            _profile("night", "person.maria", household_guard_exempt=True)
        )
        self.assertIn("household_guard_exempt_ack_required", profile["validation_errors"])

    def test_acknowledged_exemption_arms_with_others_home(self):
        manager, commands = self._manager(
            {"person.maria": ("home",), "person.joao": ("home",)},
            [
                _profile("maria", "person.maria", target_action="arm_night",
                         household_guard_exempt=True, household_guard_exempt_acknowledged=True),
                _profile("joao", "person.joao"),
            ],
        )
        self._leave(manager, "person.maria")
        self.assertEqual([command for command, _ in commands], ["arm_night"])

    def test_member_returning_home_cancels_every_pending_departure(self):
        manager, commands = self._manager(
            {"person.maria": ("home",), "person.joao": ("not_home",)},
            [_profile("maria", "person.maria", grace_minutes=5), _profile("joao", "person.joao")],
        )
        self._leave(manager, "person.maria")
        self.assertEqual(manager._location_runtime_for("maria")["episode"]["status"], "pending")

        async def joao_returns():
            manager._hass.states["person.joao"] = FakeState("person.joao", "home")
            await manager.async_handle_presence_state_change("person.joao", "not_home", "home")

        asyncio.run(joao_returns())
        self.assertIsNone(manager._location_runtime_for("maria")["episode"])
        self.assertEqual(manager._location_runtime_for("maria")["last_reset_reason"], "household_returned")
        self.assertEqual(commands, [])

    def test_overlapping_departures_arm_only_once(self):
        manager, commands = self._manager(
            {"person.maria": ("home",)},
            [
                _profile("maria", "person.maria", grace_minutes=5),
                _profile("maria_any", "person.maria", grace_minutes=5, trigger_policy="any_selected"),
            ],
        )
        self._leave(manager, "person.maria")

        async def both_grace_timers_fire():
            return await asyncio.gather(
                manager.async_execute_location_episode("maria"),
                manager.async_execute_location_episode("maria_any"),
            )

        results = asyncio.run(both_grace_timers_fire())
        self.assertEqual(len(commands), 1)
        self.assertEqual(results[1]["reason"], "location_superseded")

    def test_a_prompt_never_suppresses_an_automatic_arm(self):
        manager, commands = self._manager(
            {"person.maria": ("home",)},
            [_profile("maria", "person.maria", grace_minutes=5)],
        )
        self._leave(manager, "person.maria")
        manager._household_claim = {
            "kind": "prompt", "profile_id": "other", "episode_id": "other_episode",
            "at": smart_arm.dt_util.utcnow().isoformat(timespec="seconds"),
        }
        asyncio.run(manager.async_execute_location_episode("maria"))
        self.assertEqual(len(commands), 1)

    def test_simulation_reports_the_household_block_without_arming(self):
        manager, commands = self._manager(
            {"person.maria": ("not_home",), "person.joao": ("home",)},
            [_profile("maria", "person.maria"), _profile("joao", "person.joao")],
        )
        result = asyncio.run(manager.async_test_location_profile("maria"))
        self.assertEqual(result["reason"], "location_household_home")
        self.assertEqual(commands, [])

    def test_household_status_is_coordinate_free(self):
        manager, _ = self._manager(
            {"person.maria": FakeState("person.maria", "home", latitude=1.0, longitude=2.0)},
            [_profile("maria", "person.maria")],
        )
        status = manager.household_status()
        self.assertEqual(status["members"][0]["state_kind"], "home")
        self.assertNotIn("latitude", str(status))


class OwnershipAndWifiValidationTests(unittest.TestCase):
    def test_panel_update_cannot_assign_or_move_device_ownership(self):
        existing = {"location_aware_arming": {"enabled": True, "profiles": [
            _profile("owned", "device_tracker.maria_phone", owner_device_id="device-1"),
        ]}}
        raw = {"location_aware_arming": {"enabled": True, "profiles": [
            _profile("owned", "device_tracker.maria_phone", owner_device_id="device-2"),
            _profile("new", "person.joao", owner_device_id="device-2"),
        ]}}
        profiles = smart_arm.validate_smart_arm_config_update(raw, existing)["location_aware_arming"]["profiles"]
        owners = {item["id"]: item["owner_device_id"] for item in profiles}
        self.assertEqual(owners, {"owned": "device-1", "new": ""})

    def test_wifi_arming_needs_a_device_owner_and_wifi_only_needs_acknowledgement(self):
        panel = smart_arm.inspect_location_aware_profile(
            _profile("p", "person.maria", wifi_arming={"enabled": True})
        )
        self.assertIn("wifi_arming_requires_device_owner", panel["validation_errors"])
        wifi_only = smart_arm.inspect_location_aware_profile(
            _profile("d", "device_tracker.maria_phone", owner_device_id="device-1",
                     wifi_arming={"enabled": True, "mode": "wifi_only"})
        )
        self.assertIn("wifi_only_ack_required", wifi_only["validation_errors"])

    def test_wifi_arming_defaults_are_safe_and_grace_is_bounded(self):
        wifi = smart_arm.inspect_location_aware_profile(
            _profile("d", "person.maria", wifi_arming={"enabled": "yes", "grace_minutes": 1, "mode": "x"})
        )["wifi_arming"]
        self.assertEqual(wifi, {
            "enabled": False, "mode": "wifi_and_location",
            "grace_minutes": smart_arm.LOCATION_WIFI_ARMING_MIN_GRACE_MINUTES,
            "wifi_only_acknowledged": False,
        })


def _owned(name, entity, mode, **extra):
    return _profile(
        name, entity, owner_device_id="device-1",
        wifi_arming={"enabled": True, "mode": mode, "grace_minutes": 10, "wifi_only_acknowledged": True},
        **extra,
    )


def _evidence(minutes_ago=11, grace_seconds=600, request_id="wifi-1", kind="departed"):
    left_at = smart_arm.dt_util.utcnow() - smart_arm.timedelta(minutes=minutes_ago)
    return {"kind": kind, "request_id": request_id, "left_at": left_at.isoformat(), "grace_seconds": grace_seconds}


class WifiEvidenceTests(_DepartureHarness, unittest.TestCase):
    def test_delayed_hint_cannot_rewind_a_newer_departure(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )

        async def run():
            newer = _evidence(minutes_ago=0, kind="left", request_id="new-left")
            await manager.async_handle_wifi_evidence("p", newer)
            hint = await manager.async_handle_wifi_evidence("p", _evidence(kind="left", request_id="old-left"))
            departure = await manager.async_handle_wifi_evidence("p", _evidence())
            self.assertEqual(hint["reason"], "wifi_evidence_superseded")
            self.assertEqual(departure["reason"], "wifi_evidence_superseded")
            self.assertEqual(manager._location_runtime_for("p")["wifi_left_at"], newer["left_at"])

        self._run(manager, run)
        self.assertEqual(commands, [])

    def test_new_left_invalidates_departure_at_each_async_boundary(self):
        for mode in ("wifi_only", "wifi_and_location"):
            for blocked_event in ("wifi_hint_observed", "departure_episode_started", "departure_grace_completed", "auto_arm_requested"):
                with self.subTest(mode=mode, blocked_event=blocked_event):
                    manager, commands = self._manager(
                        {"device_tracker.phone": ("not_home",)}, [_owned("p", "device_tracker.phone", mode)]
                    )

                    async def run():
                        entered, release = asyncio.Event(), asyncio.Event()
                        original = manager._record_phone_departure_activity

                        async def blocked(profile, event, **kwargs):
                            if event == blocked_event and not entered.is_set():
                                entered.set()
                                await release.wait()
                            return await original(profile, event, **kwargs)

                        manager._record_phone_departure_activity = blocked
                        task = asyncio.create_task(manager.async_handle_wifi_evidence("p", _evidence()))
                        try:
                            await asyncio.wait_for(entered.wait(), 1)
                            newer = _evidence(minutes_ago=0, kind="left", request_id="new-left")
                            await manager.async_handle_wifi_evidence("p", newer)
                        finally:
                            release.set()
                            await task
                        self.assertEqual(commands, [])
                        now = smart_arm.dt_util.utcnow()
                        with patch.object(smart_arm.dt_util, "utcnow", return_value=now + smart_arm.timedelta(minutes=11)):
                            await manager.async_handle_wifi_evidence("p", {
                                **newer, "kind": "departed", "grace_seconds": 600, "request_id": "new-departure",
                            })
                        self.assertEqual([command for command, _ in commands], ["arm_away"])

                    self._run(manager, run)

    def test_departure_without_hint_still_establishes_monotonic_boundary(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_and_location")]
        )

        async def run():
            newest = _evidence(minutes_ago=11, request_id="new-departure")
            self.assertEqual((await manager.async_handle_wifi_evidence("p", newest))["reason"], "waiting_for_location")
            old_hint = await manager.async_handle_wifi_evidence("p", _evidence(minutes_ago=12, kind="left", request_id="old-hint"))
            self.assertEqual(old_hint["reason"], "wifi_evidence_superseded")
            self.assertEqual(manager._location_runtime_for("p")["wifi_left_at"], newest["left_at"])

        self._run(manager, run)
        self.assertEqual(commands, [])

    def test_new_mature_departure_without_hint_replaces_inflight_old_episode(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("not_home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )

        async def run():
            entered, release = asyncio.Event(), asyncio.Event()
            original = manager._record_phone_departure_activity

            async def blocked(profile, event, **kwargs):
                if event == "auto_arm_requested" and not entered.is_set():
                    entered.set()
                    await release.wait()
                return await original(profile, event, **kwargs)

            manager._record_phone_departure_activity = blocked
            older = asyncio.create_task(manager.async_handle_wifi_evidence("p", _evidence(minutes_ago=12)))
            await asyncio.wait_for(entered.wait(), 1)
            newer = asyncio.create_task(manager.async_handle_wifi_evidence("p", _evidence(request_id="new-departure")))
            await asyncio.sleep(0)
            release.set()
            await asyncio.wait_for(asyncio.gather(older, newer), 1)
            self.assertEqual([command for command, _ in commands], ["arm_away"])

        self._run(manager, run)

    def test_duplicate_current_hint_does_not_clear_valid_departure(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_and_location")]
        )

        async def run():
            departure = _evidence()
            await manager.async_handle_wifi_evidence("p", departure)
            await manager.async_handle_wifi_evidence("p", {**departure, "kind": "left", "request_id": "hint"})
            self.assertEqual(manager._location_runtime_for("p")["wifi_departed_at"], departure["left_at"])
            self.assertTrue(manager._wifi_departure_current(manager._location_runtime_for("p")))

        self._run(manager, run)
        self.assertEqual(commands, [])

    def test_new_hint_does_not_relabel_a_completed_episode_as_cancelled(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )

        async def run():
            await manager.async_handle_wifi_evidence("p", _evidence())
            runtime = manager._location_runtime_for("p")
            completed = runtime["episode"]
            self.assertTrue(completed["completed"])
            self.assertEqual(completed["status"], "armed")
            await manager.async_handle_wifi_evidence("p", _evidence(minutes_ago=0, kind="left", request_id="new-left"))
            self.assertIs(runtime["episode"], completed)
            self.assertEqual(completed["status"], "armed")
            self.assertNotIn("last_reset_reason", runtime)
            self.assertNotIn("wifi_departed_at", runtime)

        self._run(manager, run)
        self.assertEqual(len(commands), 1)

    def test_grace_retry_same_id_is_reevaluated_and_success_stays_deduplicated(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )

        async def run():
            evidence = _evidence(minutes_ago=9)
            first = await manager.async_handle_wifi_evidence("p", evidence)
            self.assertEqual(first["reason"], "wifi_grace_not_elapsed")
            self.assertNotIn(evidence["request_id"], manager._location_runtime_for("p")["wifi_requests"])
            now = smart_arm.dt_util.utcnow()
            with patch.object(smart_arm.dt_util, "utcnow", return_value=now + smart_arm.timedelta(minutes=2)):
                second = await manager.async_handle_wifi_evidence("p", evidence)
                duplicate = await manager.async_handle_wifi_evidence("p", evidence)
            self.assertTrue(second["ok"])
            self.assertEqual(second, duplicate)

        self._run(manager, run)
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_cached_grace_rejection_from_previous_evaluation_is_not_terminal(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )

        async def run():
            manager._location_runtime_for("p")["wifi_requests"] = {
                "wifi-1": {"ok": False, "reason": "wifi_grace_not_elapsed", "required_seconds": 600},
            }
            self.assertTrue((await manager.async_handle_wifi_evidence("p", _evidence()))["ok"])

        self._run(manager, run)
        self.assertEqual(len(commands), 1)

    def test_return_invalidates_late_departure_and_allows_a_new_departure(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )

        async def run():
            await manager.async_handle_wifi_evidence("p", _evidence(kind="returned", minutes_ago=5, request_id="return"))
            late = await manager.async_handle_wifi_evidence("p", _evidence())
            self.assertEqual(late["reason"], "wifi_evidence_superseded")
            self.assertEqual(commands, [])
            # A later, genuinely separate episode remains eligible.
            manager._location_runtime_for("p")["wifi_returned_at"] = (
                smart_arm.dt_util.utcnow() - smart_arm.timedelta(minutes=20)
            ).isoformat()
            return await manager.async_handle_wifi_evidence("p", _evidence(request_id="new"))

        self._run(manager, run)
        self.assertEqual(len(commands), 1)

    def test_return_during_departure_await_prevents_arming(self):
        for blocked_event in ("wifi_hint_observed", "departure_episode_started", "departure_grace_completed", "auto_arm_requested"):
            with self.subTest(blocked_event=blocked_event):
                manager, commands = self._manager(
                    {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
                )

                async def run():
                    entered, release = asyncio.Event(), asyncio.Event()
                    original = manager._record_phone_departure_activity

                    async def blocked(profile, event, **kwargs):
                        if event == blocked_event and kwargs.get("reason") != "wifi_returned":
                            entered.set()
                            await release.wait()
                        return await original(profile, event, **kwargs)

                    manager._record_phone_departure_activity = blocked
                    task = asyncio.create_task(manager.async_handle_wifi_evidence("p", _evidence()))
                    await asyncio.wait_for(entered.wait(), 1)
                    await manager.async_handle_wifi_evidence("p", _evidence(kind="returned", minutes_ago=0, request_id="return"))
                    release.set()
                    await task

                self._run(manager, run)
                self.assertEqual(commands, [])

    def test_authority_is_rechecked_after_await_before_arm(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )
        authorized = True
        original = manager._record_phone_departure_activity

        async def changed(profile, event, **kwargs):
            nonlocal authorized
            if event == "auto_arm_requested":
                authorized = False
            return await original(profile, event, **kwargs)

        manager._record_phone_departure_activity = changed
        self._run(manager, lambda: manager.async_handle_wifi_evidence("p", _evidence(), authorization_check=lambda: authorized))
        self.assertEqual(commands, [])

    def _run(self, manager, coroutine_factory):
        async def run():
            await manager.async_setup()
            return await coroutine_factory()

        return asyncio.run(run())

    def test_wifi_only_arms_from_evidence_even_while_tracker_still_home(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )
        self._run(manager, lambda: manager.async_handle_wifi_evidence("p", _evidence()))
        self.assertEqual([command for command, _ in commands], ["arm_away"])

    def test_wifi_only_rules_never_arm_from_location(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )
        self._leave(manager, "device_tracker.phone")
        self.assertEqual(commands, [])
        self.assertEqual(self._last_reason(manager, "p"), "location_trigger_wifi_only")

    def test_evidence_before_the_grace_elapsed_is_rejected(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )
        result = self._run(manager, lambda: manager.async_handle_wifi_evidence(
            "p", _evidence(minutes_ago=4, grace_seconds=240)))
        self.assertEqual(result["reason"], "wifi_grace_not_elapsed")
        self.assertEqual(commands, [])

    def test_stale_or_future_evidence_is_rejected(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )
        old = self._run(manager, lambda: manager.async_handle_wifi_evidence("p", _evidence(minutes_ago=180)))
        future = self._run(manager, lambda: manager.async_handle_wifi_evidence(
            "p", _evidence(minutes_ago=-5, request_id="wifi-2")))
        self.assertEqual({old["reason"], future["reason"]}, {"wifi_evidence_out_of_window"})
        self.assertEqual(commands, [])

    def test_replayed_evidence_returns_the_first_result_without_rearming(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)}, [_owned("p", "device_tracker.phone", "wifi_only")]
        )

        async def twice():
            first = await manager.async_handle_wifi_evidence("p", _evidence())
            second = await manager.async_handle_wifi_evidence("p", _evidence())
            return first, second

        first, second = self._run(manager, twice)
        self.assertEqual(first, second)
        self.assertEqual(len(commands), 1)

    def test_wifi_evidence_respects_the_household_guard(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",), "person.joao": ("home",)},
            [_owned("p", "device_tracker.phone", "wifi_only"), _profile("joao", "person.joao")],
        )
        result = self._run(manager, lambda: manager.async_handle_wifi_evidence("p", _evidence()))
        self.assertEqual(result["reason"], "location_household_home")
        self.assertEqual(commands, [])

    def test_wifi_and_location_waits_for_both_halves(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)},
            [_owned("p", "device_tracker.phone", "wifi_and_location", grace_minutes=5)],
        )
        # Location half first: the grace completes but the rule waits for Wi-Fi.
        self._leave(manager, "device_tracker.phone")
        waiting = asyncio.run(manager.async_execute_location_episode("p"))
        self.assertEqual(waiting["reason"], "location_wifi_not_departed")
        self.assertEqual(commands, [])
        # The Wi-Fi half completes it.
        asyncio.run(manager.async_handle_wifi_evidence("p", _evidence()))
        self.assertEqual(len(commands), 1)

    def test_wifi_and_location_evidence_alone_waits_for_location(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)},
            [_owned("p", "device_tracker.phone", "wifi_and_location")],
        )
        result = self._run(manager, lambda: manager.async_handle_wifi_evidence("p", _evidence()))
        self.assertEqual(result["reason"], "waiting_for_location")
        self.assertEqual(commands, [])

    def test_reconnecting_cancels_a_wifi_departure_and_never_disarms(self):
        manager, commands = self._manager(
            {"device_tracker.phone": ("home",)},
            [_owned("p", "device_tracker.phone", "wifi_and_location")],
        )

        async def leave_then_return():
            await manager.async_handle_wifi_evidence("p", _evidence())
            return await manager.async_handle_wifi_evidence("p", _evidence(kind="returned", request_id="wifi-2"))

        result = self._run(manager, leave_then_return)
        self.assertEqual(result["reason"], "wifi_returned")
        self.assertNotIn("wifi_departed_at", manager._location_runtime_for("p"))
        self.assertEqual(commands, [])

    def test_disabled_wifi_arming_only_records_the_hint(self):
        profile = _owned("p", "device_tracker.phone", "wifi_only")
        profile["wifi_arming"]["enabled"] = False
        manager, commands = self._manager({"device_tracker.phone": ("home",)}, [profile])
        result = self._run(manager, lambda: manager.async_handle_wifi_evidence("p", _evidence()))
        self.assertEqual(result["reason"], "wifi_hint_recorded")
        self.assertEqual(commands, [])


class RevisionAndPacingTests(unittest.TestCase):
    def test_stale_panel_edit_of_a_changed_profile_is_rejected(self):
        existing = {"location_aware_arming": {"enabled": True, "profiles": [
            {**_profile("p", "person.maria"), "revision": 3},
        ]}}
        stale = {"location_aware_arming": {"enabled": True, "profiles": [
            {**_profile("p", "person.maria", grace_minutes=9), "revision": 2},
        ]}}
        with self.assertRaisesRegex(ValueError, "location_profile_revision_conflict"):
            smart_arm.validate_smart_arm_config_update(stale, existing)
        fresh = {"location_aware_arming": {"enabled": True, "profiles": [
            {**_profile("p", "person.maria", grace_minutes=9), "revision": 3},
        ]}}
        saved = smart_arm.validate_smart_arm_config_update(fresh, existing)
        self.assertEqual(saved["location_aware_arming"]["profiles"][0]["revision"], 4)

    def test_partial_update_keeps_feature_switch_and_household_check(self):
        existing = {"location_aware_arming": {
            "enabled": True,
            "profiles": [{**_profile("p", "person.maria"), "revision": 3}],
            "household_guard": {"enabled": True, "unknown_policy": "treat_as_home",
                                "extra_entities": ["device_tracker.alice"]},
        }}
        only_guard = {"location_aware_arming": {"household_guard": {
            "enabled": True, "unknown_policy": "ignore", "extra_entities": ["device_tracker.bob"]}}}
        saved = smart_arm.validate_smart_arm_config_update(only_guard, existing)["location_aware_arming"]
        self.assertTrue(saved["enabled"])
        self.assertEqual(saved["household_guard"]["extra_entities"], ["device_tracker.bob"])

        only_switch = {"location_aware_arming": {"enabled": False}}
        saved = smart_arm.validate_smart_arm_config_update(only_switch, existing)["location_aware_arming"]
        self.assertFalse(saved["enabled"])
        self.assertEqual(saved["household_guard"]["extra_entities"], ["device_tracker.alice"])
        self.assertEqual(saved["household_guard"]["unknown_policy"], "treat_as_home")

    def test_unchanged_profile_keeps_its_revision(self):
        existing = {"location_aware_arming": {"enabled": True, "profiles": [
            {**_profile("p", "person.maria"), "revision": 3},
        ]}}
        saved = smart_arm.validate_smart_arm_config_update(existing, existing)
        self.assertEqual(saved["location_aware_arming"]["profiles"][0]["revision"], 3)

    def test_stale_panel_save_keeps_a_rule_the_phone_created(self):
        existing = {"location_aware_arming": {"enabled": True, "profiles": [
            _profile("panel", "person.joao"),
            _profile("phone", "device_tracker.phone", owner_device_id="device-1"),
        ]}}
        stale_page = {"location_aware_arming": {"enabled": True, "profiles": [_profile("panel", "person.joao")]}}
        saved = smart_arm.validate_smart_arm_config_update(stale_page, existing)
        self.assertEqual([item["id"] for item in saved["location_aware_arming"]["profiles"]], ["panel", "phone"])
        explicit = {"location_aware_arming": {
            "enabled": True, "profiles": [_profile("panel", "person.joao")], "deleted_profile_ids": ["phone"],
        }}
        saved = smart_arm.validate_smart_arm_config_update(explicit, existing)
        self.assertEqual([item["id"] for item in saved["location_aware_arming"]["profiles"]], ["panel"])

    def test_phone_paced_checks_follow_the_interval_and_back_off(self):
        manager = _TESTS.SmartArmTriggerTests._manager(_TESTS.SmartArmTriggerTests())
        manager.set_device_reporting_resolver(
            lambda device_id: {"mode": "interval", "interval_minutes": 5} if device_id == "device-1" else None
        )
        profile = smart_arm.inspect_location_aware_profile(
            _profile("p", "device_tracker.phone", owner_device_id="device-1")
        )
        settings = manager._location_reliability_settings(profile)
        self.assertTrue(settings["stale_home_verification_enabled"])
        self.assertEqual(settings["maximum_home_update_age_seconds"], 300 + 150)
        self.assertEqual(settings["minimum_refresh_interval_seconds"], 300)
        manager._location_runtime_for("p")["reliability"]["consecutive_misses"] = 2
        self.assertEqual(manager._location_reliability_settings(profile)["minimum_refresh_interval_seconds"], 1200)
        manager._location_runtime_for("p")["reliability"]["consecutive_misses"] = 9
        self.assertEqual(manager._location_reliability_settings(profile)["minimum_refresh_interval_seconds"], 3600)

    def test_panel_rules_keep_their_own_reliability_settings(self):
        manager = _TESTS.SmartArmTriggerTests._manager(_TESTS.SmartArmTriggerTests())
        manager.set_device_reporting_resolver(lambda device_id: {"mode": "interval", "interval_minutes": 1})
        profile = smart_arm.inspect_location_aware_profile(_profile("p", "person.maria"))
        self.assertFalse(manager._location_reliability_settings(profile)["stale_home_verification_enabled"])

    def test_companion_floors_are_five_minutes(self):
        settings = smart_arm.inspect_location_aware_profile(_profile("p", "person.maria", location_reliability={
            "maximum_home_update_age_seconds": 60, "minimum_refresh_interval_seconds": 60,
        }))["location_reliability"]
        self.assertEqual(settings["maximum_home_update_age_seconds"], 300)
        self.assertEqual(settings["minimum_refresh_interval_seconds"], 300)


if __name__ == "__main__":
    unittest.main()
