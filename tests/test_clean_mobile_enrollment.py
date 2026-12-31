"""Exercise signed PIN enrollment with real devices and target reconciliation."""
from __future__ import annotations

import base64
import asyncio
import copy
import importlib
import json
import sys
import types
import unittest
from pathlib import Path
from datetime import datetime, timezone
from unittest.mock import patch

from cryptography.hazmat.primitives import serialization

from tests.test_profile_auth import ProfileAuthTests, PACKAGE, ROOT, auth
import notification_targets as targets
from storage_schema import prepare_live_storage
MobileSetupService = importlib.import_module(f"{PACKAGE}.mobile_setup").MobileSetupService


manager_module = importlib.import_module(f"{PACKAGE}.mobile_device_manager")


class CleanEnrollmentTests(unittest.IsolatedAsyncioTestCase):
    proof = ProfileAuthTests.proof

    async def asyncSetUp(self):
        await ProfileAuthTests.asyncSetUp(self)
        users = self.storage.data["users"]
        self.storage.data = json.loads(Path(__file__).with_name("fixtures").joinpath("storage_versions/live_v1_canonical.json").read_text())
        self.storage.data["users"] = users + self.storage.data["users"]
        self.storage.fail_save = False

        async def save(**_kwargs):
            if self.storage.fail_save:
                raise OSError("test persistence failure")
            _, _, report = prepare_live_storage(self.storage.data)
            self.assertTrue(report.valid, str(report))
            self.saved = copy.deepcopy(self.storage.data)

        self.storage.save = save
        self.descriptors = []
        core = types.ModuleType("homeassistant.core")
        core.Context = core.HomeAssistant = core.Event = object
        events = types.ModuleType("homeassistant.helpers.event")
        events.async_track_state_change_event = lambda *_a, **_k: None
        dt = types.ModuleType("homeassistant.util.dt")
        dt.utcnow = lambda: datetime.now(timezone.utc)
        dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
        self.module_patch = patch.dict(sys.modules, {
            "homeassistant.core": core, "homeassistant.helpers.event": events,
            "homeassistant.util.dt": dt,
        })
        self.module_patch.start()
        self.addCleanup(self.module_patch.stop)
        module = importlib.import_module(f"{PACKAGE}.notifications")
        descriptors_patch = patch.object(module, "_rubise_native_registration_descriptors", lambda _h: self.descriptors)
        descriptors_patch.start()
        self.addCleanup(descriptors_patch.stop)
        hass = types.SimpleNamespace(services=types.SimpleNamespace(async_services=lambda: {"notify": {"mobile_app": {}}}))
        self.devices = manager_module.MobileDeviceManager(hass, self.storage)
        self.authority = auth.ProfileAuthAuthority(self.storage, self.devices, self.store, clock=lambda: self.now)
        await self.authority.async_load()
        await self.register("server-1", "installation-1")

    async def register(self, profile, installation):
        webhook = "webhook-" + installation
        self.descriptors.append({"config_entry_id": "entry-" + installation,
            "installation_id": installation, "webhook_id": webhook,
            "app_id": targets.RUBISE_NATIVE_APP_ID})
        result = await self.devices.async_register_pending(profile_id=profile, ha_user_id="shared-ha",
            installation_id=installation, platform="android", app_version="test", device_name="Same name",
            ha_registration_id=webhook)
        record = self.devices.data["devices"][result["device_id"]]
        record["device_anchor_key"] = {"algorithm": "ES256_DER", "public_key": base64.b64encode(
            self.key.public_key().public_bytes(serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo)).decode()}
        return result["device_id"]

    async def test_clean_pin_login_creates_exact_target_and_active_owner(self):
        session = await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        record = self.devices.get_by_profile("server-1")
        self.assertEqual("personal", session["scope"])
        self.assertEqual("active", record["status"])
        self.assertEqual("alice", record["assigned_user_id"])
        target = self.storage.data["notifications"]["devices"][record["native_target_id"]]
        self.assertEqual("installation-1", target["rubise_installation_id"])
        self.assertEqual("webhook-installation-1", target["mobile_app_webhook_id"])
        self.assertTrue(target["enabled"])
        self.assertEqual("alice", target["companion_security"]["assigned_user_id"])
        self.assertEqual("personal", target["companion_security"]["usage_profile"])

    async def test_native_readiness_is_independent_of_notifications(self):
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        record = self.devices.get_by_profile("server-1")
        service = MobileSetupService(self.storage, self.devices)
        self.assertFalse(service._readiness(record, "", {})["protected_actions"]["ready"])
        record["action_key"] = {"public_key": "test-key", "authentication_required": True}
        readiness = service._readiness(record, "", {"enabled": False})
        self.assertTrue(readiness["protected_actions"]["ready"])
        self.assertEqual("disabled", readiness["notifications"])
        record["usage_profile"] = record["approved_usage_profile"] = "notification_only"
        self.assertFalse(service._readiness(record, "", {})["protected_actions"]["applicable"])

    async def test_wrong_pin_cannot_activate_or_create_target(self):
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", credential="000000", **self.proof())
        self.assertEqual("pending", self.devices.get_by_profile("server-1")["status"])
        self.assertFalse(any(target.get("source") == "rubise_registration"
            for target in self.storage.data["notifications"]["devices"].values()))

    async def test_notification_only_pending_device_can_enroll(self):
        record = self.devices.get_by_profile("server-1")
        self.devices.data["devices"][record["device_id"]]["usage_profile"] = "notification_only"
        session = await self.authority.async_login(user_id="bob", credential="654321", **self.proof(user_id="bob"))
        self.assertEqual("personal", session["scope"])
        self.assertEqual("notification_only", self.devices.get_by_profile("server-1")["usage_profile"])

    async def test_failed_new_registration_leaves_no_phantom_identity(self):
        before = copy.deepcopy(self.devices.data)
        self.storage.fail_save = True
        with self.assertRaises(OSError):
            await self.register("server-2", "installation-2")
        self.assertEqual(before, self.devices.data)

    async def test_target_opt_out_survives_login_and_role_change(self):
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        record = self.devices.get_by_profile("server-1")
        target = self.storage.data["notifications"]["devices"][record["native_target_id"]]
        target["enabled"] = False
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        await self.devices.async_request_role("server-1", "shared-ha", request_id="notify",
            requested_role="notification_only", base_security_epoch=record["security_epoch"], authenticated_owner="alice")
        self.assertFalse(target["enabled"])

    async def test_forged_role_owner_and_failed_role_write_leave_state_unchanged(self):
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        record = self.devices.get_by_profile("server-1")
        before = copy.deepcopy(self.storage.data)
        kwargs = dict(request_id="panel", requested_role="shared_alarm_interface", base_security_epoch=record["security_epoch"])
        with self.assertRaises(manager_module.MobileDeviceError):
            await self.devices.async_request_role("server-1", "shared-ha", authenticated_owner="bob", **kwargs)
        self.assertEqual(before, self.storage.data)
        self.storage.fail_save = True
        with self.assertRaises(OSError):
            await self.devices.async_request_role("server-1", "shared-ha", authenticated_owner="alice", **kwargs)
        self.assertEqual(before, self.storage.data)

    async def test_uncertain_session_save_can_recover_without_new_identity(self):
        original = self.store.async_save
        async def fail_session(state):
            if state["sessions"]:
                raise OSError("session store unavailable")
            await original(state)
        self.store.async_save = fail_session
        with self.assertRaises(OSError):
            await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        self.assertFalse(self.authority.has_device_authority(self.devices.get_by_profile("server-1")["device_id"]))
        self.store.async_save = original
        await self.authority.async_load()
        session = await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        self.assertEqual("personal", session["scope"])
        self.assertEqual(1, len(self.devices.data["devices"]))

    async def test_same_names_never_reclaim_another_installation(self):
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        second = await self.register("server-2", "installation-2")
        await self.authority.async_login(user_id="bob", credential="654321",
            **self.proof(user_id="bob", profile_id="server-2", installation_id="installation-2"))
        self.assertEqual("bob", self.devices.get_by_profile("server-2")["assigned_user_id"])
        self.assertNotEqual(second, self.devices.get_by_profile("server-1")["device_id"])
        first = self.devices.get_by_profile("server-1")
        first_target = self.storage.data["notifications"]["devices"][first["native_target_id"]]
        self.assertEqual("entry-installation-1", first_target["mobile_app_config_entry_id"])
        second_record = self.devices.get_by_profile("server-2")
        second_target = self.storage.data["notifications"]["devices"][second_record["native_target_id"]]
        self.assertEqual("entry-installation-2", second_target["mobile_app_config_entry_id"])
        self.assertEqual(2, sum(target.get("source") == "rubise_registration"
            for target in self.storage.data["notifications"]["devices"].values()))

    async def test_assignment_failure_rolls_back_then_retry_succeeds(self):
        before = copy.deepcopy(self.storage.data)
        self.storage.fail_save = True
        with self.assertRaises(OSError):
            await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        self.assertEqual(before, self.storage.data)
        self.storage.fail_save = False
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        self.assertEqual(1, len(self.devices.data["devices"]))
        self.assertEqual(1, sum(target.get("source") == "rubise_registration"
            for target in self.storage.data["notifications"]["devices"].values()))

    async def test_one_time_migration_preserves_later_admin_restriction(self):
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        await self.devices.async_migrate_profile_registration()
        self.assertFalse(self.storage.data["users"][0]["allow_personal_device_registration"])
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        await self.devices.async_migrate_profile_registration()
        self.assertFalse(self.storage.data["users"][0]["allow_personal_device_registration"])

    async def test_owner_can_activate_all_initial_roles_without_approval(self):
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        for index, role in enumerate(("notification_only", "personal", "shared_alarm_interface")):
            record = self.devices.get_by_profile("server-1")
            state = await self.devices.async_request_role("server-1", "shared-ha",
                request_id=f"role-{index}", requested_role=role,
                base_security_epoch=record["security_epoch"], authenticated_owner="alice")
            self.assertEqual("approved", state["request_status"])
            self.assertEqual(role, state["effective_role"])
        self.assertIsNone(self.devices.get_by_profile("server-1")["assigned_user_id"])

    async def test_signed_out_shared_terminal_activates_selected_role_after_profile_login(self):
        await self.authority.async_login(
            user_id="alice", credential="123456", **self.proof()
        )
        record = self.devices.get_by_profile("server-1")
        await self.devices.async_request_role(
            "server-1", "shared-ha", request_id="shared",
            requested_role="shared_alarm_interface",
            base_security_epoch=record["security_epoch"],
            authenticated_owner="alice",
        )
        result = await self.devices.async_unregister(
            "server-1", "shared-ha", installation_id="installation-1",
            confirmed=True, revoke_registration=False,
            transition_role="notification_only",
        )
        self.assertEqual("signed_out", result["status"])
        signed_out = self.devices.get_by_profile("server-1")
        self.assertEqual("notification_only", signed_out["role_transition_requested"])

        session = await self.authority.async_login(
            user_id="bob", credential="654321", **self.proof(user_id="bob")
        )
        active = self.devices.get_by_profile("server-1")
        self.assertEqual("personal", session["scope"])
        self.assertEqual("active", active["status"])
        self.assertEqual("notification_only", active["usage_profile"])
        self.assertEqual("bob", active["assigned_user_id"])
        self.assertNotIn("role_transition_requested", active)

    async def test_shared_transition_storage_failure_rolls_back_device_and_target(self):
        await self.authority.async_login(
            user_id="alice", credential="123456", **self.proof()
        )
        record = self.devices.get_by_profile("server-1")
        await self.devices.async_request_role(
            "server-1", "shared-ha", request_id="shared-rollback",
            requested_role="shared_alarm_interface",
            base_security_epoch=record["security_epoch"],
            authenticated_owner="alice",
        )
        before = copy.deepcopy(self.storage.data)
        self.storage.fail_save = True
        with self.assertRaises(OSError):
            await self.devices.async_unregister(
                "server-1", "shared-ha", installation_id="installation-1",
                confirmed=True, revoke_registration=False,
                transition_role="personal",
            )
        self.assertEqual(before, self.storage.data)

    async def test_legacy_signed_out_shared_terminal_recovers_as_personal(self):
        await self.authority.async_login(
            user_id="alice", credential="123456", **self.proof()
        )
        record = self.devices.get_by_profile("server-1")
        await self.devices.async_request_role(
            "server-1", "shared-ha", request_id="shared-legacy",
            requested_role="shared_alarm_interface",
            base_security_epoch=record["security_epoch"],
            authenticated_owner="alice",
        )
        await self.devices.async_mark_signed_out(record["device_id"])

        await self.authority.async_login(
            user_id="bob", credential="654321", **self.proof(user_id="bob")
        )
        active = self.devices.get_by_profile("server-1")
        self.assertEqual("active", active["status"])
        self.assertEqual("personal", active["usage_profile"])
        self.assertEqual("bob", active["assigned_user_id"])

    async def test_shared_transition_role_is_rejected_for_revocation(self):
        with self.assertRaisesRegex(manager_module.MobileDeviceError, "invalid_role_transition"):
            await self.devices.async_unregister(
                "server-1", "shared-ha", installation_id="installation-1",
                confirmed=True, transition_role="personal",
            )

    async def test_role_write_finishes_after_request_cancellation(self):
        await self.authority.async_login(user_id="alice", credential="123456", **self.proof())
        entered, release = asyncio.Event(), asyncio.Event()
        original = self.storage.save
        async def delayed(**kwargs):
            entered.set()
            await release.wait()
            await original(**kwargs)
        self.storage.save = delayed
        record = self.devices.get_by_profile("server-1")
        task = asyncio.create_task(self.devices.async_request_role("server-1", "shared-ha",
            request_id="cancelled-response", requested_role="shared_alarm_interface",
            base_security_epoch=record["security_epoch"], authenticated_owner="alice"))
        await entered.wait()
        task.cancel()
        release.set()
        with self.assertRaises(asyncio.CancelledError):
            await task
        self.assertEqual("shared_alarm_interface", self.devices.get_by_profile("server-1")["usage_profile"])
        self.assertEqual(self.storage.data, self.saved)
