"""Who is told when a phone departure arms the alarm (R7)."""

from __future__ import annotations

import copy
import types
import unittest
from unittest.mock import AsyncMock

from tests import test_smart_arm_triggers as smart_arm_tests

smart_arm = smart_arm_tests.smart_arm

DEFAULT = "phone_arming_devices"
# What the previous release accepted. Anything else it stored as initiator_only.
PREVIOUS_ROUTES = ("initiator_only", "initiator_plus_selected", "selected", "all_enabled")


def _previous_release_route(raw):
    route = str(raw.get("confirmation_route") or "initiator_only").strip().lower()
    return route if route in PREVIOUS_ROUTES else "initiator_only"


def _profile(**extra):
    return {
        "id": "rule_a", "name": "Leaving", "enabled": True, "safety_acknowledged": True,
        "primary_entity": "person.a", "entities": ["person.a"], "target_action": "arm_away",
        "behavior": "auto_arm", "notification_target": {"devices": ["phone_a"], "groups": []},
        **extra,
    }


class ConfirmationRouteMigrationTests(unittest.TestCase):
    def normalized(self, **extra):
        return smart_arm.normalize_location_aware_profile(_profile(**extra))

    def test_a_stored_default_moves_to_the_new_default(self):
        self.assertEqual(DEFAULT, self.normalized(confirmation_route="initiator_only")["confirmation_route"])

    def test_a_missing_route_uses_the_new_default(self):
        self.assertEqual(DEFAULT, self.normalized()["confirmation_route"])

    def test_migration_is_idempotent(self):
        once = smart_arm.normalize_location_aware_config({"profiles": [_profile(confirmation_route="initiator_only")]})
        twice = smart_arm.normalize_location_aware_config(copy.deepcopy(once))
        self.assertEqual(once, twice)
        self.assertEqual(DEFAULT, twice["profiles"][0]["confirmation_route"])

    def test_explicit_choices_are_kept(self):
        for route, targets in (
            ("initiator_plus_selected", ["phone_b"]),
            ("initiator_plus_selected", []),
            ("selected", ["group:family"]),
            ("selected", []),
            ("all_enabled", []),
            ("initiator_only", ["phone_b"]),
        ):
            with self.subTest(route=route, targets=targets):
                profile = self.normalized(confirmation_route=route, confirmation_targets=targets)
                self.assertEqual(route, profile["confirmation_route"])
                self.assertEqual(targets, profile["confirmation_targets"])

    def test_only_this_rule_survives_a_rollback_and_upgrade(self):
        stored = smart_arm.normalize_location_aware_profile(
            _profile(confirmation_route=smart_arm.LOCATION_CONFIRMATION_RULE_ONLY, confirmation_targets=[])
        )
        # The previous release keeps this value and its empty list as stored.
        self.assertEqual(stored["confirmation_route"], _previous_release_route(stored))
        upgraded = smart_arm.normalize_location_aware_profile(stored)
        self.assertEqual(smart_arm.LOCATION_CONFIRMATION_RULE_ONLY, upgraded["confirmation_route"])

    def test_the_new_default_reads_as_the_old_default_after_a_rollback(self):
        stored = self.normalized(confirmation_route="initiator_only")
        self.assertEqual("initiator_only", _previous_release_route(stored))
        # The previous release never used this field to pick recipients, so
        # upgrading again simply restores the default.
        rolled_back = {**stored, "confirmation_route": _previous_release_route(stored)}
        self.assertEqual(DEFAULT, smart_arm.normalize_location_aware_profile(rolled_back)["confirmation_route"])


class ArmedRecipientTests(unittest.IsolatedAsyncioTestCase):
    def manager(self):
        manager = smart_arm_tests.SmartArmTriggerTests()._manager()
        notifications = manager._storage.data["notifications"]
        notifications["devices"] = {
            device: {"name": device, "service": device, "enabled": True}
            for device in ("phone_a", "phone_b", "phone_c", "tablet")
        }
        notifications["devices"]["phone_off"] = {"name": "off", "service": "phone_off", "enabled": False}
        notifications["groups"] = {"family": ["phone_b"]}
        manager._storage.data["mobile_app"] = {"devices": {
            "owner-c": {"native_target_id": "phone_c"},
        }}
        config = manager._location_config()
        config["enabled"] = True
        config["profiles"] = [
            _profile(),
            _profile(id="rule_b", notification_target={"devices": ["phone_b", "phone_off"], "groups": []}),
            _profile(id="rule_c", owner_device_id="owner-c", notification_target={"devices": [], "groups": []}),
            _profile(id="rule_monitor", behavior="monitor_only",
                     notification_target={"devices": ["tablet"], "groups": []}),
            _profile(id="rule_disabled", enabled=False, notification_target={"devices": ["tablet"], "groups": []}),
        ]
        return manager

    def recipients(self, manager, **profile):
        return manager._location_armed_recipient_ids(_profile(**profile), ["phone_a"])

    def test_default_reaches_every_phone_with_phone_arming(self):
        self.assertEqual(["phone_a", "phone_b", "phone_c"],
                         self.recipients(self.manager(), confirmation_route=DEFAULT))

    def test_a_disabled_or_monitor_rule_does_not_add_recipients(self):
        self.assertNotIn("tablet", self.recipients(self.manager(), confirmation_route=DEFAULT))

    def test_a_disabled_device_is_never_added(self):
        self.assertNotIn("phone_off", self.recipients(self.manager(), confirmation_route=DEFAULT))

    def test_only_this_rule(self):
        self.assertEqual(["phone_a"], self.recipients(
            self.manager(), confirmation_route=smart_arm.LOCATION_CONFIRMATION_RULE_ONLY, confirmation_targets=[],
        ))

    def test_rule_plus_selected(self):
        self.assertEqual(["phone_a", "phone_b"], self.recipients(
            self.manager(), confirmation_route="initiator_plus_selected", confirmation_targets=["group:family"],
        ))

    def test_selected_only(self):
        self.assertEqual(["phone_c"], self.recipients(
            self.manager(), confirmation_route="selected", confirmation_targets=["device:phone_c"],
        ))

    def test_selected_with_no_usable_target_still_tells_the_rule(self):
        self.assertEqual(["phone_a"], self.recipients(
            self.manager(), confirmation_route="selected", confirmation_targets=["device:missing"],
        ))

    def test_all_enabled(self):
        self.assertEqual(["phone_a", "phone_b", "phone_c", "tablet"],
                         self.recipients(self.manager(), confirmation_route="all_enabled"))

    def test_a_legacy_route_is_treated_as_the_default(self):
        self.assertEqual(["phone_a", "phone_b", "phone_c"],
                         self.recipients(self.manager(), confirmation_route="initiator_only"))

    async def test_sends_carry_no_hard_coded_severity(self):
        manager = self.manager()
        sent = []

        async def fake_send(_hass, _storage, event_type, context, **kwargs):
            sent.append((event_type, context, kwargs))
            return {kwargs.get("target_device_id")}

        original = smart_arm._async_send_notification
        smart_arm._async_send_notification = fake_send
        try:
            await manager._send_location_notification(
                "phone_departure_arm_success", _profile(), {"id": "episode"}, target_device_id="phone_a",
            )
        finally:
            smart_arm._async_send_notification = original
        self.assertNotIn("severity", sent[0][1])
        self.assertEqual("phone_departure_arming", sent[0][1]["source"])

    async def test_quick_arm_fans_out_without_repeating_the_acting_phone(self):
        manager = self.manager()
        manager._send_location_confirmation = AsyncMock(return_value={"phone_b", "phone_c"})
        sent = await manager.async_notify_quick_arm_armed("rule_a", acting_device_id="phone_a")
        self.assertEqual({"phone_b", "phone_c"}, sent)
        kwargs = manager._send_location_confirmation.await_args.kwargs
        self.assertEqual("phone_departure_arm_success", kwargs["event_type"])
        self.assertEqual(["phone_b", "phone_c"], kwargs["target_device_ids"])

    async def test_quick_arm_with_only_the_acting_phone_sends_nothing_more(self):
        manager = self.manager()
        manager._send_location_confirmation = AsyncMock(return_value=set())
        manager._location_config()["profiles"][0]["confirmation_route"] = smart_arm.LOCATION_CONFIRMATION_RULE_ONLY
        self.assertEqual(set(), await manager.async_notify_quick_arm_armed("rule_a", acting_device_id="phone_a"))
        manager._send_location_confirmation.assert_not_awaited()

    def test_departure_context_uses_the_matching_episode_only(self):
        manager = self.manager()
        manager._location_runtime["rule_a"] = {"episode": {
            "id": "episode-1", "trigger_entity": "person.a",
            "departure_subject_names": ["Alex", "Sam"],
        }}
        self.assertEqual(["Alex", "Sam"], manager.location_departure_context(
            "rule_a", "episode-1")["departure_subject_names"])
        self.assertNotEqual(["Alex", "Sam"], manager.location_departure_context(
            "rule_a", "episode-old")["departure_subject_names"])
        self.assertEqual({}, manager.location_departure_context("gone", "episode-1"))

    async def test_quick_arm_for_a_missing_rule_sends_nothing(self):
        manager = self.manager()
        manager._send_location_confirmation = AsyncMock()
        self.assertEqual(set(), await manager.async_notify_quick_arm_armed("gone", acting_device_id="phone_a"))
        manager._send_location_confirmation.assert_not_awaited()


if __name__ == "__main__":
    unittest.main()
