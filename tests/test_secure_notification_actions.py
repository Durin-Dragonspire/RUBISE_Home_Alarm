from __future__ import annotations

import asyncio
import time
import ast
import unittest
import types
from unittest.mock import patch
from pathlib import Path

from secure_notification_actions import (
    MAX_MOBILE_ACTION_ID_LENGTH,
    MAX_ACTIVE_GRANTS,
    MAX_INVALID_SOURCES,
    MAX_INVALID_ATTEMPTS,
    SECURE_ACTION_PREFIX,
    SecureNotificationActionRegistry,
)


class SecureNotificationActionRegistryTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.registry = SecureNotificationActionRegistry()

    def create(self, **overrides):
        values = {
            "target_id": "phone_alex",
            "user_id": "user-alex",
            "action": "disarm",
            "kind": "alarm_disarm_pin",
            "event_type": "alarm_triggered",
            "incident_id": "incident-1",
            "assignment_revision": "revision-1",
            "source_aliases": {"phone-alex", "mobile_app_phone_alex"},
            "ttl_seconds": 600,
        }
        values.update(overrides)
        return self.registry.create(**values)

    async def test_token_is_random_and_only_digest_is_retained(self):
        first, first_grant = self.create()
        second, second_grant = self.create()
        self.assertTrue(first.startswith(SECURE_ACTION_PREFIX))
        self.assertLessEqual(len(first), MAX_MOBILE_ACTION_ID_LENGTH)
        self.assertLessEqual(len(second), MAX_MOBILE_ACTION_ID_LENGTH)
        self.assertNotEqual(first, second)
        self.assertNotIn(first.removeprefix(SECURE_ACTION_PREFIX), repr(first_grant))
        self.assertNotIn(second.removeprefix(SECURE_ACTION_PREFIX), repr(second_grant))
        self.assertNotIn("digest", first_grant.safe_summary())

    async def test_claim_is_single_use_under_concurrency(self):
        action_id, _grant = self.create()

        async def claim():
            return await self.registry.claim(
                action_id,
                source_dimension="phone-alex",
                validator=lambda grant: None,
            )

        results = await asyncio.gather(claim(), claim())
        self.assertEqual(sum(result == "accepted" for result, _ in results), 1)
        self.assertEqual(sum(result == "secure_action_already_used" for result, _ in results), 1)

    async def test_validator_failure_does_not_consume_or_fall_back(self):
        action_id, _grant = self.create()
        rejected, _ = await self.registry.claim(
            action_id,
            source_dimension="wrong-device",
            validator=lambda grant: "secure_action_device_mismatch",
        )
        accepted, _ = await self.registry.claim(
            action_id,
            source_dimension="phone-alex",
            validator=lambda grant: None,
        )
        self.assertEqual(rejected, "secure_action_device_mismatch")
        self.assertEqual(accepted, "accepted")

    async def test_expired_grant_reports_expired(self):
        action_id, grant = self.create()
        grant.expires_monotonic = 0
        result, returned = await self.registry.claim(
            action_id,
            source_dimension="phone-alex",
            validator=lambda value: None,
        )
        self.assertEqual(result, "secure_action_expired")
        self.assertIs(returned, grant)

    async def test_default_grant_has_no_time_expiry_but_remains_single_use(self):
        action_id, grant = self.create(ttl_seconds=None)
        self.assertIsNone(grant.expires_monotonic)
        self.assertIsNone(grant.safe_summary()["expires_in_seconds"])

        accepted, _ = await self.registry.claim(
            action_id,
            source_dimension="phone-alex",
            validator=lambda value: None,
        )
        replayed, _ = await self.registry.claim(
            action_id,
            source_dimension="phone-alex",
            validator=lambda value: None,
        )
        self.assertEqual(accepted, "accepted")
        self.assertEqual(replayed, "secure_action_already_used")

    async def test_grant_without_incident_expires_instead_of_living_forever(self):
        import secure_notification_actions as module

        _, grant = self.create(ttl_seconds=None, incident_id="", entry_delay_id="")
        self.assertIsNotNone(grant.expires_monotonic)
        remaining = grant.expires_monotonic - time.monotonic()
        # Two clock readings subtracted can land a hair over the limit.
        self.assertLessEqual(remaining, module.UNBOUND_GRANT_TTL_SECONDS + 0.001)
        self.assertGreater(remaining, module.UNBOUND_GRANT_TTL_SECONDS - 60)

    async def test_capacity_evicts_used_grants_before_live_ones(self):
        import secure_notification_actions as module

        with patch.object(module, "MAX_ACTIVE_GRANTS", 3):
            first_id, _ = self.create()
            used_id, _ = self.create()
            accepted, _ = await self.registry.claim(
                used_id, source_dimension="phone-alex", validator=lambda value: None)
            self.assertEqual("accepted", accepted)
            self.create()
            self.create()  # at capacity: the used grant goes, not the oldest live one
            accepted, _ = await self.registry.claim(
                first_id, source_dimension="phone-alex", validator=lambda value: None)
            self.assertEqual("accepted", accepted)

    async def test_configured_grant_expiry_is_bounded(self):
        _action_id, minimum = self.create(ttl_seconds=1)
        _action_id, maximum = self.create(ttl_seconds=9999999)
        self.assertAlmostEqual(minimum.expires_monotonic - minimum.created_monotonic, 60)
        self.assertAlmostEqual(maximum.expires_monotonic - maximum.created_monotonic, 604800)

    async def test_assignment_and_lifecycle_invalidation(self):
        first, _ = self.create()
        second, _ = self.create(target_id="phone_other")
        self.assertEqual(self.registry.invalidate_target("phone_alex"), 1)
        first_result, _ = await self.registry.claim(
            first, source_dimension="phone-alex", validator=lambda value: None
        )
        second_result, _ = await self.registry.claim(
            second, source_dimension="phone-other", validator=lambda value: None
        )
        self.assertEqual(first_result, "secure_action_unknown")
        self.assertEqual(second_result, "accepted")

    async def test_user_invalidation_revokes_all_assigned_grants(self):
        first, _ = self.create()
        second, _ = self.create(target_id="phone_other")
        self.assertEqual(self.registry.invalidate_user("user-alex"), 2)
        for action_id in (first, second):
            result, _ = await self.registry.claim(
                action_id, source_dimension="phone-alex", validator=lambda value: None
            )
            self.assertEqual(result, "secure_action_unknown")

    def test_history_binding_and_status_are_safe(self):
        action_id, grant = self.create()
        self.registry.set_history_id(action_id, "history-1")
        self.assertEqual(grant.history_id, "history-1")
        status = self.registry.safe_status()
        self.assertEqual(status["active_grants"], 1)
        self.assertNotIn("token", repr(status).lower())
        self.assertNotIn("digest", repr(status).lower())

    def test_delivery_context_matches_only_exact_callback_correlation(self):
        action_id, grant = self.create()
        self.registry.set_delivery_context(
            action_id,
            history_id="history-1",
            callback_correlation_id="opaque-delivery-1",
        )

        self.assertEqual(grant.history_id, "history-1")
        self.assertTrue(
            self.registry.callback_correlation_matches(grant, "opaque-delivery-1")
        )
        self.assertFalse(
            self.registry.callback_correlation_matches(grant, "opaque-delivery-2")
        )
        self.assertNotIn("opaque-delivery-1", repr(grant))

    async def test_inspection_at_capacity_does_not_evict_delivered_action(self):
        first, grant = self.create()
        for _ in range(MAX_ACTIVE_GRANTS - 1):
            self.create()
        for _ in range(3):
            self.assertEqual(MAX_ACTIVE_GRANTS, self.registry.safe_status()["active_grants"])
            self.assertIs(grant, self.registry.inspect(first))
        result, claimed = await self.registry.claim(
            first, source_dimension="phone-alex", validator=lambda value: None
        )
        self.assertEqual("accepted", result)
        self.assertIs(grant, claimed)

    def test_invalid_callback_memory_is_bounded_and_expires(self):
        for number in range(MAX_INVALID_SOURCES + 100):
            self.registry._rate_limited(f"source-{number}", 100.0)
        self.assertEqual(MAX_INVALID_SOURCES, len(self.registry._invalid_attempts))
        for _ in range(1000):
            self.registry._rate_limited("same-source", 100.0)
        self.assertLessEqual(len(self.registry._invalid_attempts), MAX_INVALID_SOURCES)
        self.assertTrue(all(
            len(attempts) <= MAX_INVALID_ATTEMPTS
            for attempts in self.registry._invalid_attempts.values()
        ))
        self.assertFalse(self.registry._rate_limited("new-source", 161.0))
        self.assertEqual(1, len(self.registry._invalid_attempts))

    async def test_claimed_grant_revocation_and_expiry_reach_commit_guard(self):
        token, grant = self.create()
        await self.registry.claim(token, source_dimension="phone", validator=lambda value: None)
        self.assertTrue(self.registry.is_current(grant))
        with patch("secure_notification_actions.time.monotonic", return_value=grant.expires_monotonic + 1):
            self.assertFalse(self.registry.is_current(grant))
        self.registry.invalidate_target(grant.target_id)
        self.assertFalse(self.registry.is_current(grant))


class SecureNotificationActionFrontendContractTests(unittest.TestCase):
    def test_assignment_ui_has_source_of_truth_and_read_only_projections(self):
        users = Path("www/home_alarm/components/users.js").read_text(encoding="utf-8")
        notifications = Path("www/home_alarm/components/notifications.js").read_text(encoding="utf-8")
        devices = Path("www/home_alarm/components/devices.js").read_text(encoding="utf-8")
        self.assertNotIn("home_alarm/companion_devices", users)
        self.assertIn("home_alarm/companion_devices/security", devices)
        self.assertIn("default_protected_action_policy", notifications)
        self.assertIn("companion_security", devices)


class SecureNotificationPolicyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        tree = ast.parse(Path("notifications.py").read_text(encoding="utf-8"))
        functions = [
            node for node in tree.body
            if isinstance(node, ast.FunctionDef) and node.name in {
                "resolve_companion_action_policy", "_native_role_controls_paused",
            }
        ]
        namespace = {
            "_actionable_config": lambda storage: storage.data["actionable"],
            "companion_device_security": lambda device_id, device: device["companion_security"],
            "companion_device_readiness": lambda storage, device_id, device: {"ready": False},
            "resolve_action_input": __import__("notification_targets").resolve_action_input,
        }
        exec(compile(ast.fix_missing_locations(ast.Module(body=functions, type_ignores=[])), "notifications.py", "exec"), namespace)
        cls.resolve = staticmethod(namespace["resolve_companion_action_policy"])

    def test_notification_only_device_has_no_action_authority(self):
        storage = types.SimpleNamespace(data={"actionable": {"default_protected_action_policy": "secure_device_with_pin_fallback"}})
        device = {"target_type": "rubise_native_app", "companion_security": {
            "usage_profile": "notification_only", "default_policy": "inherit",
            "pin_fallback": False, "action_overrides": {},
        }}
        result = self.resolve(storage, "phone", device, "disarm")
        self.assertEqual(result["policy"], "unavailable")
        self.assertFalse(result["fallback"])

    def test_shared_interface_uses_rubise_pin_without_fallback(self):
        storage = types.SimpleNamespace(data={"actionable": {"default_protected_action_policy": "secure_device"}})
        device = {"target_type": "rubise_native_app", "companion_security": {
            "usage_profile": "shared_alarm_interface", "default_policy": "inherit",
            "pin_fallback": False, "action_overrides": {},
        }}
        result = self.resolve(storage, "tablet", device, "disarm")
        self.assertEqual(result["policy"], "rubise_pin")
        self.assertFalse(result["fallback"])

    def test_pending_native_role_change_pauses_existing_notification_authority(self):
        storage = types.SimpleNamespace(data={
            "actionable": {},
            "mobile_app": {"devices": {"native-1": {
                "role_request": {"status": "pending_approval"},
            }}},
        })
        for role in ("personal", "shared_alarm_interface"):
            device = {"target_type": "rubise_native_app", "rubise_mobile_device_id": "native-1",
                      "companion_security": {"usage_profile": role}}
            result = self.resolve(storage, "phone", device, "disarm")
            self.assertEqual(result["policy"], "unavailable")
            self.assertEqual(result["source"], "role_change_pending")
            self.assertFalse(result["fallback"])


if __name__ == "__main__":
    unittest.main()
