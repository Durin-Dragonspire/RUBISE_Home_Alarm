from __future__ import annotations

import asyncio
import importlib.util
import copy
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import AsyncMock, patch


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))


def _load_module():
    package_name = "_home_alarm_mobile_device_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package
    spec = importlib.util.spec_from_file_location(
        f"{package_name}.mobile_device_manager",
        ROOT / "mobile_device_manager.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


mobile = _load_module()

notifications_stub = types.ModuleType("_home_alarm_mobile_device_test.notifications")


def _companion_security(_target_id, target):
    return target.setdefault("companion_security", {})


def _reconcile(_hass, _storage):
    return 0


notifications_stub.companion_device_security = _companion_security
notifications_stub.reconcile_rubise_native_notification_targets = _reconcile
sys.modules[notifications_stub.__name__] = notifications_stub


class _UntraversableDict(dict):
    def _fail(self, *_args, **_kwargs):
        raise AssertionError("unrelated_container_traversed_or_copied")

    __iter__ = keys = items = values = copy = __copy__ = __deepcopy__ = _fail


class _Storage:
    def __init__(self):
        self.data = {
            "users": [
                {"id": "alice", "name": "Alice", "role": "user", "enabled": True}
            ]
        }
        self.saves = []
        self.commits = []
        self.scheduled = []
        self.audits = []
        self.fail_save = False

    def append_config_audit(self, **kwargs):
        self.audits.append(kwargs)

    async def save(self, **kwargs):
        if self.fail_save:
            raise RuntimeError("save_failed")
        self.saves.append(kwargs)
        self.commits.append(copy.deepcopy(self.data))

    def schedule_save(self, **kwargs):
        self.scheduled.append(kwargs)


class MobileDeviceManagerTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.storage = _Storage()
        self.manager = mobile.MobileDeviceManager(object(), self.storage)

    async def test_registration_migration_preserves_explicit_enrollment_restriction(self):
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        self.storage.data["users"].append({"id": "legacy"})
        await self.manager.async_migrate_profile_registration()
        self.assertIs(False, self.storage.data["users"][0]["allow_personal_device_registration"])
        self.assertIs(True, self.storage.data["users"][1]["allow_personal_device_registration"])
        self.assertIs(False, self.storage.commits[-1]["users"][0]["allow_personal_device_registration"])
        saves = len(self.storage.saves)
        await self.manager.async_migrate_profile_registration()
        self.assertEqual(saves, len(self.storage.saves))

    async def test_durable_mutations_do_not_reacquire_owned_config_lock(self):
        self.storage._config_transaction_lock = asyncio.Lock()
        original_save = self.storage.save
        transaction_module = sys.modules[mobile.storage_config_transaction.__module__]

        async def guarded_save(**kwargs):
            if transaction_module.current_config_transaction():
                return await original_save(**kwargs)
            async with self.storage._config_transaction_lock:
                return await original_save(**kwargs)

        self.storage.save = guarded_save
        await asyncio.wait_for(
            self.manager.async_migrate_profile_registration(), timeout=0.2
        )
        pending = await asyncio.wait_for(
            self.manager.async_register_pending(
                profile_id="locked-profile",
                ha_user_id="ha-user-1",
                installation_id="locked-installation",
                platform="android",
                app_version="1.0.0",
                device_name="Pixel",
            ),
            timeout=0.2,
        )
        await asyncio.wait_for(
            self.manager.async_assign(
                pending["device_id"],
                assigned_user_id="alice",
                usage_profile="personal",
            ),
            timeout=0.2,
        )
        self.assertFalse(self.storage._config_transaction_lock.locked())

    async def test_discovery_neither_exposes_nor_retargets_existing_registration(self):
        metadata = dict(profile_id="profile-1", ha_user_id="ha-user-1",
                        installation_id="install-1", platform="android",
                        app_version="1.0.0", device_name="Alice phone",
                        ha_registration_id="original")
        discovered = await self.manager.async_discover_registration(**metadata)
        self.assertEqual({"device_id", "profile_id", "installation_id"}, set(discovered))
        await self.manager.async_assign(discovered["device_id"],
                                       assigned_user_id="alice", usage_profile="personal")
        before = copy.deepcopy(self.manager.data)
        repeated = await self.manager.async_discover_registration(
            **{**metadata, "device_name": "spoofed", "ha_registration_id": "different"})
        self.assertEqual(discovered, repeated)
        self.assertEqual(before, self.manager.data)
        with self.assertRaises(mobile.MobileDeviceError):
            await self.manager.async_discover_registration(
                **{**metadata, "installation_id": "wrong"})
        with self.assertRaises(mobile.MobileDeviceError):
            await self.manager.async_discover_registration(
                **{**metadata, "ha_user_id": "wrong"})

    async def test_key_write_failure_restores_record_and_container_identities(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1", installation_id="install-1",
            platform="android", app_version="1", device_name="Phone",
        )
        record = self.manager.data["devices"][pending["device_id"]]
        before = copy.deepcopy(self.storage.data)
        devices = self.manager.data["devices"]
        self.storage.fail_save = True
        with self.assertRaisesRegex(RuntimeError, "save_failed"):
            await self.manager.async_store_key("profile-1", "ha-user-1", purpose="action",
                algorithm="ES256_DER", public_key="A" * 80, hardware_backed=False,
                authentication_required=True)
        self.assertEqual(before, self.storage.data)
        self.assertIs(devices, self.manager.data["devices"])
        self.assertIs(record, devices[pending["device_id"]])

    async def test_initial_identity_and_anchor_do_not_expire_logged_in_session_epoch(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1", installation_id="install-1",
            platform="android", app_version="1", device_name="Phone",
        )
        epoch = pending["security_epoch"]
        for purpose in ("identity", "device_anchor", "action", "recovery"):
            result = await self.manager.async_store_key("profile-1", "ha-user-1", purpose=purpose,
                algorithm="ES256_DER", public_key="A" * 80, hardware_backed=False,
                authentication_required=purpose in {"action", "recovery"})
            self.assertEqual(epoch, result["security_epoch"])

    async def test_profile_logout_preserves_registered_keys_and_revokes_widget_keys(self):
        record = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="Alice phone")
        live = self.manager.data["devices"][record["device_id"]]
        for key in ("identity_key", "action_key", "recovery_key",
                    "device_anchor_key", "widget_action_key"):
            live[key] = {"public_key": key}
        await self.manager.async_mark_signed_out(
            record["device_id"], preserve_registration_keys=True)
        self.assertEqual("signed_out", live["status"])
        for key in ("identity_key", "action_key", "recovery_key", "device_anchor_key"):
            self.assertEqual({"public_key": key}, live[key])
        self.assertNotIn("widget_action_key", live)

    async def test_pending_registration_is_bound_to_ha_user_and_installation(self):
        record = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
        )
        self.assertEqual("pending", record["status"])
        self.assertEqual(
            record["device_id"],
            self.manager.require_for_connection("profile-1", "ha-user-1")[
                "device_id"
            ],
        )
        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "device_connection_mismatch"
        ):
            self.manager.require_for_connection("profile-1", "ha-user-2")

    async def test_one_ha_user_cannot_pile_up_unfinished_registrations(self):
        async def register(index, ha_user="ha-user-1"):
            return await self.manager.async_register_pending(
                profile_id=f"flood-{ha_user}-{index}", ha_user_id=ha_user,
                installation_id=f"flood-install-{ha_user}-{index}", platform="android",
                app_version="1.0.0", device_name="Phone",
            )

        limit = mobile.MAX_RECENT_PENDING_PER_HA_USER
        records = [await register(index) for index in range(limit)]
        saves = len(self.storage.saves)
        with self.assertRaisesRegex(mobile.MobileDeviceError, "too_many_pending_registrations"):
            await register(limit)
        self.assertEqual(saves, len(self.storage.saves))
        # Another Home Assistant user is unaffected.
        await register(0, ha_user="ha-user-2")
        # A registration that finished key setup no longer counts.
        self.manager.data["devices"][records[0]["device_id"]]["device_anchor_key"] = {"public_key": "k"}
        await register(limit)
        # Abandoned attempts stop counting after a day.
        old = (datetime.now(timezone.utc) - timedelta(days=2)).isoformat()
        for record in records[1:]:
            self.manager.data["devices"][record["device_id"]]["created_at"] = old
        await register(limit + 1)

    async def test_terminal_and_notification_roles_do_not_require_person_assignment(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="Shared terminal",
        )
        for role in ("shared_alarm_interface", "notification_only"):
            assigned = await self.manager.async_assign(
                pending["device_id"], assigned_user_id=None, usage_profile=role,
            )
            self.assertEqual("active", assigned["status"])
            self.assertIsNone(assigned["assigned_user_id"])
            self.assertEqual(pending["installation_id"], assigned["installation_id"])
        with self.assertRaises(mobile.MobileDeviceError):
            await self.manager.async_assign(
                pending["device_id"], assigned_user_id=None, usage_profile="personal",
            )

    async def _active_role_device(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="Role test",
        )
        await self.manager.async_assign(
            pending["device_id"], assigned_user_id="alice", usage_profile="personal",
        )
        record = self.manager.data["devices"][pending["device_id"]]
        record.update({"action_key": {"public_key": "identity-key"},
                       "device_anchor": "anchor", "widget_handle_hash": "temporary",
                       "notification_handle_hash": "notification-grant"})
        return record

    async def test_role_request_is_idempotent_and_preserves_identity(self):
        record = await self._active_role_device()
        epoch = record["security_epoch"]
        args = dict(request_id="request-1", requested_role="shared_alarm_interface",
                    base_security_epoch=epoch)
        result = await self.manager.async_request_role("profile-1", "ha-user-1", **args)
        self.assertTrue(result["controls_paused"])
        self.assertEqual("personal", result["effective_role"])
        self.assertEqual(epoch + 1, result["security_epoch"])
        self.assertEqual("install-1", record["installation_id"])
        self.assertEqual("anchor", record["device_anchor"])
        self.assertEqual({"public_key": "identity-key"}, record["action_key"])
        self.assertNotIn("widget_handle_hash", record)
        self.assertNotIn("notification_handle_hash", record)
        saves = len(self.storage.saves)
        self.assertEqual(result, await self.manager.async_request_role("profile-1", "ha-user-1", **args))
        self.assertEqual(saves, len(self.storage.saves))
        with self.assertRaisesRegex(mobile.MobileDeviceError, "role_request_conflict"):
            await self.manager.async_request_role("profile-1", "ha-user-1", **{
                **args, "requested_role": "notification_only",
            })
        with self.assertRaisesRegex(mobile.MobileDeviceError, "device_connection_mismatch"):
            await self.manager.async_request_role("profile-1", "other-user", **args)

    async def test_completed_setup_requires_logout_before_shared_role_request(self):
        record = await self._active_role_device()
        record["mobile_setup_completed_at"] = 1
        args = dict(request_id="boundary", requested_role="shared_alarm_interface",
                    base_security_epoch=record["security_epoch"])
        with self.assertRaisesRegex(mobile.MobileDeviceError, "role_change_sign_out_required"):
            await self.manager.async_request_role("profile-1", "ha-user-1", **args)
        await self.manager.async_mark_signed_out(record["device_id"], preserve_registration_keys=True)
        await self.manager.async_assign(record["device_id"], assigned_user_id="alice", usage_profile="personal")
        args["base_security_epoch"] = record["security_epoch"]
        result = await self.manager.async_request_role("profile-1", "ha-user-1", **args)
        self.assertEqual("pending_approval", result["request_status"])
        self.assertEqual("personal", result["effective_role"])
        self.assertNotIn("role_boundary_signed_out", record)

    async def test_admin_denial_preserves_approved_role_identity_and_notifications(self):
        record = await self._active_role_device()
        await self.manager.async_request_role(
            "profile-1", "ha-user-1", request_id="review-1",
            requested_role="shared_alarm_interface", base_security_epoch=record["security_epoch"],
        )
        before = copy.deepcopy(record)
        notifications = copy.deepcopy(self.storage.data.get("notifications"))
        await self.manager.async_admin_manage(
            action="deny_role_request", device_ids=[record["device_id"]],
            role_request_id="review-1", base_security_epoch=record["security_epoch"],
            confirmed=True,
        )
        state = self.manager.role_state("profile-1", "ha-user-1")
        self.assertEqual("denied", state["request_status"])
        self.assertFalse(state["controls_paused"])
        self.assertEqual(before["security_epoch"] + 1, record["security_epoch"])
        for field in set(before) - {
            "role_request", "security_epoch", "updated_at",
            "device_policy_revision", "device_policy_security_epoch",
        }:
            self.assertEqual(before[field], record[field], field)
        self.assertEqual(notifications, self.storage.data.get("notifications"))

    async def test_admin_denial_rejects_stale_or_unconfirmed_review_without_mutation(self):
        record = await self._active_role_device()
        await self.manager.async_request_role(
            "profile-1", "ha-user-1", request_id="review-1",
            requested_role="notification_only", base_security_epoch=record["security_epoch"],
        )
        args = dict(action="deny_role_request", device_ids=[record["device_id"]],
                    role_request_id="review-1", base_security_epoch=record["security_epoch"], confirmed=True)
        before = copy.deepcopy(self.storage.data)
        for patch, error in (
            ({"confirmed": False}, "explicit_confirmation_required"),
            ({"role_request_id": "previous-request"}, "role_request_conflict"),
            ({"base_security_epoch": record["security_epoch"] - 1}, "stale_security_epoch"),
            ({"base_security_epoch": True}, "invalid_security_epoch"),
        ):
            with self.assertRaisesRegex(mobile.MobileDeviceError, error):
                await self.manager.async_admin_manage(**{**args, **patch})
            self.assertEqual(before, self.storage.data)

    async def test_admin_denial_save_failure_keeps_request_pending(self):
        record = await self._active_role_device()
        await self.manager.async_request_role(
            "profile-1", "ha-user-1", request_id="review-1",
            requested_role="notification_only", base_security_epoch=record["security_epoch"],
        )
        before = copy.deepcopy(self.storage.data)
        self.storage.fail_save = True
        with self.assertRaisesRegex(RuntimeError, "save_failed"):
            await self.manager.async_admin_manage(
                action="deny_role_request", device_ids=[record["device_id"]],
                role_request_id="review-1", base_security_epoch=record["security_epoch"], confirmed=True,
            )
        self.assertEqual(before, self.storage.data)
        self.assertTrue(self.manager.role_state("profile-1", "ha-user-1")["controls_paused"])

    async def test_role_request_approval_and_rejection_use_existing_assignment(self):
        for approved_role, outcome in (("shared_alarm_interface", "approved"), ("personal", "denied")):
            record = await self._active_role_device()
            await self.manager.async_request_role(
                "profile-1", "ha-user-1", request_id=outcome,
                requested_role="shared_alarm_interface", base_security_epoch=record["security_epoch"],
            )
            await self.manager.async_assign(
                record["device_id"], assigned_user_id="alice" if approved_role == "personal" else None,
                usage_profile=approved_role,
            )
            result = self.manager.role_state("profile-1", "ha-user-1")
            self.assertFalse(result["controls_paused"])
            self.assertEqual(outcome, result["request_status"])
            self.assertEqual(approved_role, result["effective_role"])
            self.assertEqual("anchor", record["device_anchor"])

    async def test_role_request_cancel_requires_current_policy_and_is_idempotent(self):
        record = await self._active_role_device()
        epoch = record["security_epoch"]
        await self.manager.async_request_role(
            "profile-1", "ha-user-1", request_id="cancel-1",
            requested_role="notification_only", base_security_epoch=epoch,
        )
        args = dict(request_id="cancel-1", requested_role="notification_only", cancel=True)
        with self.assertRaisesRegex(mobile.MobileDeviceError, "stale_device_policy"):
            await self.manager.async_request_role("profile-1", "ha-user-1", base_security_epoch=epoch, **args)
        result = await self.manager.async_request_role("profile-1", "ha-user-1", base_security_epoch=epoch + 1, **args)
        self.assertEqual("cancelled", result["request_status"])
        self.assertFalse(result["controls_paused"])
        self.assertEqual("personal", result["effective_role"])
        self.assertNotIn("widget_handle_hash", record)
        self.assertEqual(result, await self.manager.async_request_role(
            "profile-1", "ha-user-1", base_security_epoch=epoch + 1, **args,
        ))

    async def test_role_request_save_failure_restores_authority_and_revision(self):
        import copy
        record = await self._active_role_device()
        original = copy.deepcopy(record)
        revision = self.manager.revision
        self.storage.fail_save = True
        with self.assertRaisesRegex(RuntimeError, "save_failed"):
            await self.manager.async_request_role(
                "profile-1", "ha-user-1", request_id="failed-1",
                requested_role="notification_only", base_security_epoch=record["security_epoch"],
            )
        self.assertEqual(original, record)
        self.assertEqual(revision, self.manager.revision)

    async def test_same_active_role_does_not_invalidate_existing_handles(self):
        record = await self._active_role_device()
        epoch = record["security_epoch"]
        result = await self.manager.async_request_role(
            "profile-1", "ha-user-1", request_id="same-1",
            requested_role="personal", base_security_epoch=epoch,
        )
        self.assertEqual("approved", result["request_status"])
        self.assertFalse(result["controls_paused"])
        self.assertEqual(epoch, result["security_epoch"])
        self.assertEqual("temporary", record["widget_handle_hash"])

    async def test_assignment_and_action_key_policy_are_persisted(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="ios",
            app_version="1.0.0",
            device_name="Alice phone",
        )
        assigned = await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        self.assertEqual("active", assigned["status"])
        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "action_key_requires_authentication"
        ):
            await self.manager.async_store_key(
                "profile-1",
                "ha-user-1",
                purpose="action",
                algorithm="ES256_DER",
                public_key="A" * 80,
                hardware_backed=True,
                authentication_required=False,
            )
        keyed = await self.manager.async_store_key(
            "profile-1",
            "ha-user-1",
            purpose="action",
            algorithm="ES256_DER",
            public_key="A" * 80,
            hardware_backed=True,
            authentication_required=True,
        )
        self.assertTrue(keyed["action_key_registered"])
        self.assertNotIn("action_key", keyed)
        self.assertGreaterEqual(len(self.storage.saves), 3)

    async def test_revocation_clears_keys_and_prevents_reuse(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
        )
        private = self.manager.data["devices"][pending["device_id"]]
        private["widget_action_key"] = {"public_key": "widget"}
        private["widget_confirmed_action_key"] = {"public_key": "confirmed"}
        private["widget_handle_hash"] = "a" * 64
        await self.manager.async_admin_manage(
            action="revoke",
            device_ids=[pending["device_id"]],
            confirmed=True,
        )
        self.assertNotIn("widget_action_key", private)
        self.assertNotIn("widget_confirmed_action_key", private)
        self.assertNotIn("widget_handle_hash", private)
        with self.assertRaisesRegex(mobile.MobileDeviceError, "device_revoked"):
            self.manager.require_for_connection("profile-1", "ha-user-1")

    async def _register(self, profile_id, ha_user_id, installation_id="install-1", webhook=None):
        return await self.manager.async_register_pending(
            profile_id=profile_id,
            ha_user_id=ha_user_id,
            installation_id=installation_id,
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
            ha_registration_id=webhook,
        )

    async def _prepare_registered_phone(self):
        first = await self._register("profile-1", "ha-user-1", webhook="old-webhook")
        old = self.manager.data["devices"][first["device_id"]]
        old.update({
            "status": "active", "assigned_user_id": "alice", "security_epoch": 4,
            "device_policy_security_epoch": 4, "device_policy_revision": 4,
            "location_reporting": {"mode": "interval", "interval_minutes": 5},
            "location_reporting_revision": 7,
            "native_target_id": "old-target", "native_target_enabled": True,
            "trusted_unlocked_actions_enabled": True,
            "widget_handle_hash": "widget-grant",
            "notification_handle_hash": "notification-grant",
            "push_status": {"transport": "fcm"}, "widget_status": {"enabled": True},
        })
        for key in ("identity_key", "action_key", "recovery_key", "device_anchor_key",
                    "trusted_action_key", "widget_action_key", "widget_confirmed_action_key",
                    "notification_action_key"):
            old[key] = {"public_key": key}
        self.storage.data["sensor_manager"] = {
            "recipes": {"smart_arm_triggers": {"location_aware_arming": {"profiles": [
                {"id": "mine", "owner_device_id": old["device_id"]},
                {"id": "panel", "owner_device_id": ""},
                {"id": "other", "owner_device_id": "someone-else"},
            ]}}},
        }
        self.storage.data["device_sensor_alerts"] = {"rules": {
            "mine": {"owner_device_id": old["device_id"]},
            "other": {"owner_device_id": "someone-else"},
        }}
        self.storage.data["notifications"] = {"devices": {
            "old-target": {"enabled": True, "rubise_mobile_device_id": old["device_id"]},
        }}
        self.storage._config_transaction_lock = asyncio.Lock()
        await self.storage.save()
        return old

    def _container_references(self, value, path=()):
        if not isinstance(value, (dict, list)):
            return []
        references = [(path, value)]
        children = value.items() if isinstance(value, dict) else enumerate(value)
        for key, child in children:
            references.extend(self._container_references(child, (*path, key)))
        return references

    def _assert_container_references(self, references, *, revoked_device_id=None):
        for path, original in references:
            if (len(path) > 3 and path[:3] == ("mobile_app", "devices", revoked_device_id)
                    and path[3] != "location_reporting"):
                # Successful revocation intentionally removes key/status containers.
                continue
            current = self.storage.data
            for key in path:
                current = current[key]
            self.assertIs(original, current, path)

    async def _rebind(self, *, installation_id="recovered-installation"):
        # The public protocol tests exercise the real signature verifier.
        return await self.manager.async_rebind_registration(
            "profile-1", "ha-user-1", installation_id=installation_id,
            platform="android", app_version="1.0.1", device_name="Alice phone",
            ha_registration_id="recovered-webhook",
        )

    async def test_discovery_collision_never_replaces_unproven_authority(self):
        for status in ("pending", "active", "signed_out", "disabled", "revoked"):
            for account in ("ha-user-1", "other-account"):
                with self.subTest(status=status, account=account):
                    await self.asyncSetUp()
                    old = await self._prepare_registered_phone()
                    old["status"] = status
                    await self.storage.save()
                    before = copy.deepcopy(self.storage.data)
                    references = self._container_references(self.storage.data)
                    commits = len(self.storage.commits)
                    reason = ("device_" + status if account == "ha-user-1"
                              and status in {"disabled", "revoked"}
                              else "installation_already_registered")
                    with self.assertRaisesRegex(mobile.MobileDeviceError, reason):
                        await self.manager.async_discover_registration(
                            profile_id="unproven-profile", ha_user_id=account,
                            installation_id=old["installation_id"], platform="android",
                            app_version="1.0.0", device_name="Different phone",
                        )
                    self.assertEqual(before, self.storage.data)
                    self.assertEqual(before, self.storage.commits[-1])
                    self.assertEqual(commits, len(self.storage.commits))
                    self._assert_container_references(references)

    async def test_same_profile_reauthentication_retains_authority_and_dependencies(self):
        old = await self._prepare_registered_phone()
        before = copy.deepcopy(self.storage.data)
        result = await self.manager.async_discover_registration(
            profile_id="profile-1", ha_user_id="ha-user-1", installation_id="install-1",
            platform="android", app_version="1.0.0", device_name="Same phone",
        )
        self.assertEqual(old["device_id"], result["device_id"])
        self.assertEqual(before, self.storage.data)
        self.assertNotIn("departure_reconciliation_pending", self.manager.data)

    async def test_same_name_unrelated_phone_never_inherits_settings(self):
        old = await self._prepare_registered_phone()
        before = copy.deepcopy(self.storage.data)
        new = await self._register("profile-2", "ha-user-1", "different-installation")
        self.assertEqual(before["mobile_app"]["devices"][old["device_id"]], old)
        for key in ("notifications", "sensor_manager", "device_sensor_alerts"):
            self.assertEqual(before[key], self.storage.data[key])
        self.assertNotIn("location_reporting", new)
        self.assertNotIn("replaces_device_id", new)

    async def test_rebind_commits_once_and_keeps_device_owner_and_rule_identity(self):
        old = await self._prepare_registered_phone()
        before = copy.deepcopy(self.storage.data)
        location = old["location_reporting"]
        rules = self.storage.data["device_sensor_alerts"]["rules"]
        commits = len(self.storage.commits)
        result = await self._rebind()
        self.assertEqual(commits + 1, len(self.storage.commits))
        self.assertEqual(old["device_id"], result["device_id"])
        self.assertEqual("alice", result["assigned_user_id"])
        self.assertEqual("active", result["status"])
        self.assertIs(location, old["location_reporting"])
        self.assertIs(rules, self.storage.data["device_sensor_alerts"]["rules"])
        self.assertEqual(before["sensor_manager"], self.storage.data["sensor_manager"])
        self.assertEqual(before["device_sensor_alerts"], self.storage.data["device_sensor_alerts"])
        self.assertEqual({}, self.manager.data["tombstones"])
        self.assertEqual(before["mobile_app"]["devices"][old["device_id"]]["device_anchor_key"],
                         old["device_anchor_key"])
        self.assertTrue(self.storage.commits[-1]["mobile_app"]["departure_reconciliation_pending"])
        self.assertEqual("recovered-installation", old["installation_id"])
        self.assertEqual(5, old["security_epoch"])

    async def _transport_fixture(self):
        old = await self._prepare_registered_phone()
        repair = __import__(f"{mobile.__package__}.mobile_transport_repair", fromlist=["repair_transport"])
        target_module = __import__(f"{mobile.__package__}.notification_targets", fromlist=["synthesize_rubise_native_app_targets"])
        entry = types.SimpleNamespace(entry_id="entry-new", data={
            "app_id": "eu.rubise.homealarm", "device_id": "install-1",
            "webhook_id": "new-webhook", "user_id": "ha-user-1"})
        entries = []
        self.manager.hass = types.SimpleNamespace(config_entries=types.SimpleNamespace(async_entries=lambda domain: entries))
        principal = types.SimpleNamespace(profile_id="profile-1", ha_user_id="ha-user-1",
                                         user_id="alice", device_id=old["device_id"], scope="personal")
        def reconcile(hass, storage):
            descriptors = [{"config_entry_id": e.entry_id, "installation_id": e.data["device_id"],
                            "webhook_id": e.data["webhook_id"], "app_id": e.data["app_id"]} for e in entries]
            targets = storage.data["notifications"]["devices"]
            result = target_module.synthesize_rubise_native_app_targets(
                targets, self.manager.data["devices"], descriptors, generic_service_available=True)
            target_module.reconcile_rubise_native_app_targets(targets, self.manager.data["devices"], descriptors)
            return result
        return old, repair, principal, entries, entry, reconcile

    async def test_transport_repair_preserves_authority_preferences_and_replays_commit(self):
        old, repair, principal, entries, entry, reconcile = await self._transport_fixture()
        before = copy.deepcopy(old)
        before_saves = len(self.storage.saves)
        result = await repair.repair_transport(self.manager, lambda: principal, expected_webhook="old-webhook")
        self.assertEqual("missing", result["status"])
        self.assertEqual(before_saves, len(self.storage.saves))
        entries.append(entry)
        with patch.object(notifications_stub, "reconcile_rubise_native_notification_targets", reconcile):
            for _ in range(2):
                result = await repair.repair_transport(self.manager, lambda: principal,
                                                      expected_webhook="old-webhook", webhook="new-webhook")
                self.assertEqual("repaired", result["status"])
        self.assertEqual(before_saves + 1, len(self.storage.saves))
        for field in ("security_epoch", "action_key", "identity_key", "recovery_key", "device_anchor_key",
                      "trusted_unlocked_actions_enabled", "location_reporting", "assigned_user_id"):
            self.assertEqual(before[field], old[field])
        self.assertEqual("old-target", old["native_target_id"])
        self.assertTrue(self.storage.data["notifications"]["devices"]["old-target"]["enabled"])
        self.assertEqual("new-webhook", self.storage.commits[-1]["mobile_app"]["devices"][old["device_id"]]["ha_registration_id"])

    async def test_transport_repair_rejects_other_owner_and_rolls_back_failed_save(self):
        old, repair, principal, entries, entry, reconcile = await self._transport_fixture()
        entry.data["user_id"] = "other-ha-user"
        entries.append(entry)
        with self.assertRaisesRegex(mobile.MobileDeviceError, "registration_identity_mismatch"):
            await repair.repair_transport(self.manager, lambda: principal, expected_webhook="old-webhook", webhook="new-webhook")
        entry.data["user_id"] = "ha-user-1"
        before = copy.deepcopy(self.storage.data)
        references = self._container_references(self.storage.data)
        self.storage.fail_save = True
        with patch.object(notifications_stub, "reconcile_rubise_native_notification_targets", reconcile):
            with self.assertRaisesRegex(RuntimeError, "save_failed"):
                await repair.repair_transport(self.manager, lambda: principal, expected_webhook="old-webhook", webhook="new-webhook")
        self.assertEqual(before, self.storage.data)
        self._assert_container_references(references)

    async def test_transport_repair_never_bypasses_disabled_revoked_or_ambiguous_records(self):
        old, repair, principal, entries, entry, reconcile = await self._transport_fixture()
        entries.append(entry)
        for status, reason in (("disabled", "device_disabled"), ("revoked", "device_revoked")):
            old["status"] = status
            with self.assertRaisesRegex(mobile.MobileDeviceError, reason):
                await repair.repair_transport(self.manager, lambda: principal,
                                              expected_webhook="old-webhook", webhook="new-webhook")
        old["status"] = "active"
        entries.append(types.SimpleNamespace(entry_id="duplicate", data=dict(entry.data)))
        with self.assertRaisesRegex(mobile.MobileDeviceError, "registration_identity_mismatch"):
            await repair.repair_transport(self.manager, lambda: principal,
                                          expected_webhook="old-webhook", webhook="new-webhook")
        self.assertEqual("old-webhook", old["ha_registration_id"])

    async def test_transport_repair_creates_missing_target_without_new_device_or_keys(self):
        old, repair, principal, entries, entry, reconcile = await self._transport_fixture()
        self.storage.data["notifications"]["devices"].clear()
        old["native_target_id"] = None
        entries.append(entry)
        with patch.object(notifications_stub, "reconcile_rubise_native_notification_targets", reconcile):
            await repair.repair_transport(self.manager, lambda: principal,
                                          expected_webhook="old-webhook", webhook="new-webhook")
        self.assertEqual(1, len(self.manager.data["devices"]))
        self.assertEqual(4, old["security_epoch"])
        self.assertIn("action_key", old)
        self.assertIn(old["native_target_id"], self.storage.data["notifications"]["devices"])

    async def test_rebind_failure_and_cancellation_restore_owned_containers(self):
        for error in (RuntimeError("save_failed"), asyncio.CancelledError()):
            with self.subTest(error=type(error).__name__):
                await self.asyncSetUp()
                await self._prepare_registered_phone()
                before = copy.deepcopy(self.storage.data)
                references = self._container_references(self.storage.data)
                self.storage.save = AsyncMock(side_effect=error)
                with self.assertRaises(type(error)):
                    await self._rebind()
                self.assertEqual(before, self.storage.data)
                self.assertEqual(before, self.storage.commits[-1])
                self._assert_container_references(references)
                self.assertFalse(self.storage._config_transaction_lock.locked())

    async def test_rebind_preparation_error_rolls_back_target_changes(self):
        await self._prepare_registered_phone()
        before = copy.deepcopy(self.storage.data)
        references = self._container_references(self.storage.data)
        saves = len(self.storage.saves)
        with patch.object(mobile, "_restored_device_status", side_effect=RuntimeError("prepare_failed")):
            with self.assertRaisesRegex(RuntimeError, "prepare_failed"):
                await self._rebind()
        self.assertEqual(before, self.storage.data)
        self.assertEqual(saves, len(self.storage.saves))
        self._assert_container_references(references)

    async def test_rebind_capture_excludes_unrelated_rf_and_history(self):
        old = await self._prepare_registered_phone()
        poison = _UntraversableDict({"large": "unrelated"})
        self.storage.data["sensor_manager"]["rf_models"] = poison
        self.storage.data["notification_history"] = poison
        self.storage.save = AsyncMock()
        await self._rebind()
        self.assertIs(poison, self.storage.data["sensor_manager"]["rf_models"])
        self.assertIs(poison, self.storage.data["notification_history"])
        self.assertEqual("alice", old["assigned_user_id"])

    async def test_caller_cancellation_drains_rebind_commit_before_unlocking(self):
        old = await self._prepare_registered_phone()
        started = asyncio.Event()
        release = asyncio.Event()
        save = self.storage.save
        async def blocked_save(**kwargs):
            started.set()
            await release.wait()
            await save(**kwargs)
        self.storage.save = blocked_save
        self.manager._started = True
        task = asyncio.create_task(self._rebind())
        await started.wait()
        task.cancel()
        await asyncio.sleep(0)
        task.cancel()
        await asyncio.sleep(0)
        self.assertFalse(task.done())
        self.assertTrue(self.storage._config_transaction_lock.locked())
        release.set()
        with self.assertRaises(asyncio.CancelledError):
            await task
        durable = self.storage.commits[-1]["mobile_app"]["devices"][old["device_id"]]
        self.assertEqual("recovered-installation", durable["installation_id"])
        self.assertEqual(durable, old)
        self.assertFalse(self.storage._config_transaction_lock.locked())
        worker = self.manager._departure_reconciliation_task
        self.assertIsNotNone(worker)
        await self.manager.async_teardown()
        self.assertTrue(worker.done())

    def _departure_manager(self, reload):
        self.manager.hass = types.SimpleNamespace(
            data={"home_alarm": {"smart_arm_triggers": types.SimpleNamespace(async_reload=reload)}}
        )

    async def test_failed_reconciliation_survives_restart_and_maintenance_retries(self):
        await self._prepare_registered_phone()
        await self._rebind()
        reload = AsyncMock(side_effect=RuntimeError("setup_failed"))
        self._departure_manager(reload)
        with self.assertLogs(level="WARNING"):
            await self.manager.async_run_maintenance()
        token = self.manager.data["departure_reconciliation_pending"]
        self.assertEqual(token, self.storage.commits[-1]["mobile_app"]["departure_reconciliation_pending"])
        self.manager = mobile.MobileDeviceManager(self.manager.hass, self.storage)
        reload.side_effect = None
        await self.manager.async_run_maintenance()
        self.assertEqual(2, reload.await_count)
        self.assertNotIn("departure_reconciliation_pending", self.manager.data)
        self.assertNotIn("departure_reconciliation_pending", self.storage.commits[-1]["mobile_app"])
        self.assertEqual("alice", self.manager.get_by_profile("profile-1")["assigned_user_id"])

    async def test_reconciliation_ack_failure_retains_retryable_work(self):
        await self._prepare_registered_phone()
        await self._rebind()
        reload = AsyncMock()
        self._departure_manager(reload)
        save = self.storage.save
        async def failed_ack(**kwargs):
            if kwargs.get("operation") == "mobile_departure_reconciliation_completed":
                raise RuntimeError("ack_failed")
            await save(**kwargs)
        self.storage.save = failed_ack
        with self.assertLogs(level="WARNING"):
            self.assertFalse(await self.manager._async_reload_departure_rules())
        self.assertTrue(self.manager.data["departure_reconciliation_pending"])
        self.storage.save = save
        self.assertTrue(await self.manager._async_reload_departure_rules())
        self.assertEqual(2, reload.await_count)

    async def test_newer_reconciliation_is_not_cleared_by_an_older_reload(self):
        await self._prepare_registered_phone()
        await self._rebind()
        async def newer_change(**_kwargs):
            self.manager._mark_departure_reconciliation_pending()
            await self.storage.save()
        reload = AsyncMock(side_effect=newer_change)
        self._departure_manager(reload)
        self.assertFalse(await self.manager._async_reload_departure_rules())
        self.assertTrue(self.manager.data["departure_reconciliation_pending"])
        reload.side_effect = None
        self.assertTrue(await self.manager._async_reload_departure_rules())

    async def test_background_reconciliation_does_not_hold_config_lock_and_drains_on_stop(self):
        await self._prepare_registered_phone()
        await self._rebind()
        started = asyncio.Event()
        release = asyncio.Event()
        async def blocked_reload(**_kwargs):
            self.assertFalse(self.storage._config_transaction_lock.locked())
            started.set()
            await release.wait()
        self._departure_manager(AsyncMock(side_effect=blocked_reload))
        self.manager._started = True
        with patch.object(mobile, "DEPARTURE_RECONCILIATION_INITIAL_SECONDS", 0.001):
            self.manager._ensure_departure_reconciliation_runner()
            worker = self.manager._departure_reconciliation_task
            await asyncio.wait_for(started.wait(), 0.5)
            await asyncio.wait_for(self._register("unrelated", "ha-user-1", "another-phone"), 0.5)
            self.manager._ensure_departure_reconciliation_runner()
            self.assertIs(worker, self.manager._departure_reconciliation_task)
            await self.manager.async_teardown()
            await self.manager.async_teardown()
            self.assertTrue(worker.done())
            self.assertIsNone(self.manager._departure_reconciliation_task)
            self.assertTrue(self.manager.data["departure_reconciliation_pending"])

    async def test_cancelled_teardown_waits_for_actual_reconciliation_cleanup(self):
        await self._prepare_registered_phone()
        await self._rebind()
        started = asyncio.Event()
        cleanup_started = asyncio.Event()
        release_cleanup = asyncio.Event()

        async def blocked_reload(**_kwargs):
            started.set()
            try:
                await asyncio.Event().wait()
            finally:
                cleanup_started.set()
                await release_cleanup.wait()

        self._departure_manager(AsyncMock(side_effect=blocked_reload))
        self.manager._started = True
        with patch.object(mobile, "DEPARTURE_RECONCILIATION_INITIAL_SECONDS", 0.001):
            self.manager._ensure_departure_reconciliation_runner()
            worker = self.manager._departure_reconciliation_task
            await asyncio.wait_for(started.wait(), 0.5)
            teardown = asyncio.create_task(self.manager.async_teardown())
            try:
                await asyncio.wait_for(cleanup_started.wait(), 0.5)
                teardown.cancel()
                await asyncio.sleep(0)
                teardown.cancel()
                await asyncio.sleep(0)
                self.assertFalse(teardown.done())
                self.assertFalse(worker.done())
                self.assertIs(worker, self.manager._departure_reconciliation_task)
            finally:
                release_cleanup.set()
                await asyncio.wait_for(teardown, 0.5)
            self.assertTrue(worker.done())
            self.assertIsNone(self.manager._departure_reconciliation_task)
            self.assertTrue(self.manager.data["departure_reconciliation_pending"])

    async def test_historical_replacement_reconciliation_is_migrated_once(self):
        old = await self._prepare_registered_phone()
        old["replaces_device_id"] = "historical-record"
        reload = AsyncMock()
        self._departure_manager(reload)
        await self.manager.async_run_maintenance()
        self.assertEqual(1, reload.await_count)
        self.assertEqual(1, self.storage.commits[-1]["mobile_app"]["departure_reconciliation_migration"])
        await self.manager.async_run_maintenance()
        self.assertEqual(1, reload.await_count)

    async def test_a_disabled_phone_stays_disabled_after_signing_in_again(self):
        first = await self._register("profile-1", "ha-user-1")
        await self.manager.async_set_status(first["device_id"], "disabled")
        with self.assertRaisesRegex(mobile.MobileDeviceError, "device_disabled"):
            await self._register("profile-2", "ha-user-1")
        self.assertEqual(self.manager.data["devices"][first["device_id"]]["status"], "disabled")

    async def test_a_relogin_keeps_the_phones_settings_rules_and_alerts(self):
        first = await self._register("profile-1", "ha-user-1")
        old_id = first["device_id"]
        self.manager.data["devices"][old_id]["location_reporting"] = {"mode": "interval", "interval_minutes": 5}
        self.storage.data["sensor_manager"] = {"recipes": {"smart_arm_triggers": {"location_aware_arming": {
            "profiles": [
                {"id": "mine", "owner_device_id": old_id},
                {"id": "panel", "owner_device_id": ""},
                {"id": "other", "owner_device_id": "someone-else"},
            ]}}}}
        self.storage.data["device_sensor_alerts"] = {"rules": {
            "a": {"owner_device_id": old_id}, "b": {"owner_device_id": "someone-else"}}}
        second = await self._register("profile-1", "ha-user-1")
        new_id = second["device_id"]
        new = self.manager.data["devices"][new_id]
        self.assertEqual(new["location_reporting"], {"mode": "interval", "interval_minutes": 5})
        self.assertEqual(old_id, new_id)
        self.assertNotIn("replaces_device_id", new)
        owners = {item["id"]: item["owner_device_id"] for item in
                  self.storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"]["profiles"]}
        self.assertEqual(owners, {"mine": new_id, "panel": "", "other": "someone-else"})
        alerts = self.storage.data["device_sensor_alerts"]["rules"]
        self.assertEqual((alerts["a"]["owner_device_id"], alerts["b"]["owner_device_id"]), (new_id, "someone-else"))

    async def test_another_user_cannot_take_over_a_phones_registration(self):
        await self._register("profile-1", "ha-user-1")
        with self.assertRaisesRegex(mobile.MobileDeviceError, "installation_already_registered"):
            await self._register("profile-2", "ha-user-2")

    async def test_revocation_removes_exactly_its_home_assistant_device(self):
        class Entries:
            def __init__(self):
                self.entries = [
                    types.SimpleNamespace(entry_id="mine", title="Phone", created_at=None, data={
                        "app_id": "eu.rubise.homealarm", "device_id": "install-1", "webhook_id": "w-1"}),
                    types.SimpleNamespace(entry_id="companion", title="Phone", created_at=None, data={
                        "app_id": "io.homeassistant.companion.android", "device_id": "install-1", "webhook_id": "w-1"}),
                ]
                self.removed = []

            def async_entries(self, domain):
                return list(self.entries)

            async def async_remove(self, entry_id):
                self.removed.append(entry_id)

        entries = Entries()
        self.manager.hass = types.SimpleNamespace(config_entries=entries)
        pending = await self._register("profile-1", "ha-user-1", webhook="w-1")
        await self.manager.async_admin_manage(action="revoke", device_ids=[pending["device_id"]], confirmed=True)
        self.assertEqual(entries.removed, ["mine"])

    async def test_revocation_survives_a_home_assistant_without_config_entries(self):
        pending = await self._register("profile-1", "ha-user-1", webhook="w-1")
        await self.manager.async_set_status(pending["device_id"], "revoked")
        self.assertEqual(self.manager.data["devices"][pending["device_id"]]["status"], "revoked")

    async def test_pending_registration_survives_stale_config_lock_rollback(self):
        saves = {"count": 0}

        async def wipe_then_save(**kwargs):
            saves["count"] += 1
            if saves["count"] == 1:
                self.storage.data.get("mobile_app", {}).get("devices", {}).clear()
            self.storage.saves.append(kwargs)

        self.storage.save = wipe_then_save
        record = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="sdk_gphone64_x86_64",
        )
        live = self.manager.data["devices"].get(record["device_id"])
        self.assertIsInstance(live, dict)
        self.assertEqual("pending", live["status"])
        self.assertEqual(2, saves["count"])
        catalog = self.manager.panel_catalog()
        self.assertEqual(1, len(catalog))
        self.assertEqual(record["device_id"], catalog[0]["mobile_device_id"])
        self.assertEqual(record["device_id"][-8:], catalog[0]["short_id"])
        self.assertNotIn("install-1", str(catalog))

    async def test_pending_registration_survives_unrelated_store_restore_during_save(self):
        from storage_compat import restore_mapping_in_place

        snapshot = {
            "users": list(self.storage.data.get("users", [])),
            "modes": {},
            "notifications": {"devices": {}},
        }

        async def restore_then_save(**kwargs):
            restore_mapping_in_place(self.storage.data, snapshot)
            self.storage.saves.append(kwargs)

        self.storage.save = restore_then_save
        record = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="sdk_gphone64_x86_64",
        )
        live = self.manager.data["devices"].get(record["device_id"])
        self.assertIsInstance(live, dict)
        self.assertEqual("pending", live["status"])
        self.assertEqual(record["device_id"], live["device_id"])
        self.assertEqual(1, len(self.manager.panel_catalog()))

    async def test_panel_catalog_lists_pending_device_without_notify_target(self):
        record = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.2.3",
            device_name="sdk_gphone64_x86_64",
        )
        rows = self.manager.panel_catalog()
        self.assertEqual("pending", rows[0]["status"])
        self.assertEqual(record["device_id"], rows[0]["mobile_device_id"])
        self.assertEqual([], rows[0]["eligible_target_ids"])
        self.assertFalse(rows[0]["link_verified"])

    async def test_registration_history_is_bounded_and_paginated(self):
        devices = self.manager.data["devices"]
        for index in range(15):
            device_id = f"revoked-{index:02d}"
            devices[device_id] = {
                "device_id": device_id,
                "profile_id": f"profile-{index:02d}",
                "ha_user_id": "ha-user-1",
                "installation_id": f"install-{index:02d}",
                "platform": "android",
                "app_version": "0.1.0+13",
                "device_name": f"Retired phone {index}",
                "status": "revoked",
                "revoked_at": f"2026-08-{index + 1:02d}T00:00:00+00:00",
                "last_seen_at": f"2026-08-{index + 1:02d}T00:00:00+00:00",
            }

        first = self.manager.paginated_panel_catalog(
            history_cursor="0", history_limit="12"
        )
        second = self.manager.paginated_panel_catalog(
            history_cursor=first["registration_history"]["next_cursor"],
            history_limit=12,
        )

        self.assertEqual(15, first["registration_history"]["total"])
        self.assertEqual(12, len(first["mobile_devices"]))
        self.assertEqual("12", first["registration_history"]["next_cursor"])
        self.assertEqual(3, len(second["mobile_devices"]))
        self.assertIsNone(second["registration_history"]["next_cursor"])
        self.assertTrue(
            all(row["revoked_at"] for row in second["mobile_devices"])
        )

        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "invalid_registration_history_cursor"
        ):
            self.manager.paginated_panel_catalog(history_cursor="not-a-cursor")

    async def test_profile_reassignment_advances_security_epoch_once(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Notification display",
        )
        personal = await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        notification_only = await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="notification_only",
        )
        unchanged = await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="notification_only",
        )

        self.assertEqual(1, personal["security_epoch"])
        self.assertEqual(2, notification_only["security_epoch"])
        self.assertEqual(2, unchanged["security_epoch"])


    async def test_push_status_persists_only_safe_bounded_metadata(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
        )
        result = await self.manager.async_update_push_status(
            "profile-1",
            "ha-user-1",
            local_channel=True,
            cloud_registration=True,
            notification_permission="authorized",
            provider_token_generation=2,
            last_successful_receive="2026-08-20T12:00:00Z",
        )
        self.assertEqual("authorized", result["push_status"]["notification_permission"])
        stored = self.manager.data["devices"][pending["device_id"]]["push_status"]
        self.assertNotIn("provider_token", stored)
        self.assertNotIn("notification_content", stored)
        self.assertFalse(self.storage.saves[-1]["emit_config_changed"])
        self.assertFalse(self.storage.saves[-1]["include_history"])

    async def test_push_status_carries_the_screen_lock_to_the_target(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1", installation_id="install-1",
            platform="android", app_version="1.0.0", device_name="Alice phone",
        )
        record = self.manager.data["devices"][pending["device_id"]]
        record["native_target_id"] = "rubise_app_phone"
        target = {}
        self.storage.data.setdefault("notifications", {}).setdefault("devices", {})["rubise_app_phone"] = target
        status = dict(local_channel=True, cloud_registration=True,
                      notification_permission="authorized", provider_token_generation=1)
        await self.manager.async_update_push_status("profile-1", "ha-user-1", **status, device_secure=False)
        self.assertIs(False, record["push_status"]["device_secure"])
        self.assertIs(False, target["rubise_device_secure"])
        # An app that does not report it leaves the secure path unchanged.
        await self.manager.async_update_push_status("profile-1", "ha-user-1", **status)
        self.assertNotIn("device_secure", record["push_status"])
        self.assertNotIn("rubise_device_secure", target)

    async def test_push_status_says_whether_the_phone_applies_its_own_settings(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1", installation_id="install-1",
            platform="android", app_version="1.0.0", device_name="Alice phone",
        )
        record = self.manager.data["devices"][pending["device_id"]]
        record["native_target_id"] = "rubise_app_phone"
        target = {}
        self.storage.data.setdefault("notifications", {}).setdefault("devices", {})["rubise_app_phone"] = target
        status = dict(local_channel=True, cloud_registration=True,
                      notification_permission="authorized", provider_token_generation=1)
        await self.manager.async_update_push_status(
            "profile-1", "ha-user-1", **status, presentation_mode="phone_settings_v1", presentation_settings_seq=4)
        self.assertEqual(target["rubise_presentation"], {"mode": "phone_settings_v1", "settings_seq": 4})
        self.assertEqual(record["push_status"]["presentation_settings_seq"], 4)
        # Older apps say nothing: HA's own fields decide, as before.
        await self.manager.async_update_push_status("profile-1", "ha-user-1", **status)
        self.assertNotIn("rubise_presentation", target)
        await self.manager.async_update_push_status(
            "profile-1", "ha-user-1", **status, presentation_mode="phone_settings_v1", presentation_settings_seq=-1)
        self.assertEqual(target["rubise_presentation"], {"mode": "phone_settings_v1", "settings_seq": None})

    async def test_widget_status_rejects_content_and_persists_metadata(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="ios",
            app_version="1.0.0",
            device_name="Alice phone",
        )
        result = await self.manager.async_update_widget_status(
            "profile-1",
            "ha-user-1",
            platform="ios",
            supported_families=["systemSmall", "accessoryInline"],
            configured_count=None,
            snapshot_revision=42,
            last_refresh="2026-08-20T12:00:00+00:00",
        )
        self.assertEqual(42, result["widget_status"]["snapshot_revision"])
        stored = self.manager.data["devices"][pending["device_id"]]["widget_status"]
        self.assertNotIn("snapshot", stored)
        self.assertFalse(self.storage.saves[-1]["emit_config_changed"])
        self.assertFalse(self.storage.saves[-1]["include_history"])
        with self.assertRaisesRegex(mobile.MobileDeviceError, "invalid_widget_families"):
            await self.manager.async_update_widget_status(
                "profile-1",
                "ha-user-1",
                platform="ios",
                supported_families=["private_widget_payload"],
                configured_count=1,
                snapshot_revision=43,
            )

    async def test_client_unregister_is_self_bound_confirmed_and_terminal(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
        )
        await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "explicit_confirmation_required"
        ):
            await self.manager.async_unregister(
                "profile-1",
                "ha-user-1",
                installation_id="install-1",
                confirmed=False,
            )
        with self.assertRaisesRegex(mobile.MobileDeviceError, "installation_mismatch"):
            await self.manager.async_unregister(
                "profile-1",
                "ha-user-1",
                installation_id="different-install",
                confirmed=True,
            )
        result = await self.manager.async_unregister(
            "profile-1",
            "ha-user-1",
            installation_id="install-1",
            confirmed=True,
        )
        self.assertEqual("revoked", result["status"])
        record = self.manager.data["devices"][pending["device_id"]]
        self.assertIsNone(record["assigned_user_id"])
        self.assertFalse(record["native_target_enabled"])
        with self.assertRaisesRegex(mobile.MobileDeviceError, "device_revoked"):
            await self.manager.async_update_push_status(
                "profile-1",
                "ha-user-1",
                local_channel=False,
                cloud_registration=False,
                notification_permission="denied",
                provider_token_generation=0,
            )


    async def test_key_registration_is_idempotent_and_replacement_requires_authority(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
        )
        await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        first = await self.manager.async_store_key(
            "profile-1",
            "ha-user-1",
            purpose="action",
            algorithm="ES256_DER",
            public_key="A" * 80,
            hardware_backed=True,
            authentication_required=True,
        )
        saves_after_first = len(self.storage.saves)
        same = await self.manager.async_store_key(
            "profile-1",
            "ha-user-1",
            purpose="action",
            algorithm="ES256_DER",
            public_key="A" * 80,
            hardware_backed=True,
            authentication_required=True,
        )
        self.assertEqual(first["security_epoch"], same["security_epoch"])
        self.assertEqual(saves_after_first, len(self.storage.saves))
        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "key_rotation_authorization_required"
        ):
            await self.manager.async_store_key(
                "profile-1",
                "ha-user-1",
                purpose="action",
                algorithm="ES256_DER",
                public_key="B" * 80,
                hardware_backed=True,
                authentication_required=True,
            )
        rotated = await self.manager.async_store_key(
            "profile-1",
            "ha-user-1",
            purpose="action",
            algorithm="ES256_DER",
            public_key="B" * 80,
            hardware_backed=True,
            authentication_required=True,
            allow_replacement=True,
        )
        self.assertEqual(first["security_epoch"] + 1, rotated["security_epoch"])
        self.assertEqual(
            "B" * 80,
            self.manager.data["devices"][pending["device_id"]]["action_key"][
                "public_key"
            ],
        )

    async def test_admin_alias_survives_reported_name_refresh(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="Old model",
        )
        await self.manager.async_admin_manage(
            action="set_alias", device_ids=[pending["device_id"]],
            alias="Hall tablet", actor={"id": "admin"},
        )
        refreshed = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.1.0", device_name="Sdk Gphone64 X86 64",
        )
        self.assertEqual("Hall tablet", refreshed["admin_alias"])

        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "invalid_mobile_device_alias"
        ):
            await self.manager.async_admin_manage(
                action="set_alias",
                device_ids=[pending["device_id"]],
                alias="Trusted phone\u202eexe",
            )
        self.assertEqual("Sdk Gphone64 X86 64", refreshed["device_name"])

    async def test_app_upgrade_preserves_registration_assignment_and_keys(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-upgrade", ha_user_id="ha-user-1",
            installation_id="install-upgrade", platform="android",
            app_version="0.1.0+1", device_name="Pixel 9",
            ha_registration_id="webhook-upgrade",
        )
        await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        await self.manager.async_store_key(
            "profile-upgrade",
            "ha-user-1",
            purpose="action",
            algorithm="ES256_DER",
            public_key="A" * 80,
            hardware_backed=True,
            authentication_required=True,
        )
        before = self.manager.get_by_profile("profile-upgrade")
        saves_before = len(self.storage.saves)

        upgraded = await self.manager.async_register_pending(
            profile_id="profile-upgrade", ha_user_id="ha-user-1",
            installation_id="install-upgrade", platform="android",
            app_version="0.1.0+2", device_name="Pixel 9",
            ha_registration_id=None,
        )
        after = self.manager.get_by_profile("profile-upgrade")

        self.assertEqual(before["device_id"], upgraded["device_id"])
        self.assertEqual("active", upgraded["status"])
        self.assertEqual("alice", upgraded["assigned_user_id"])
        self.assertEqual(before["action_key"], after["action_key"])
        self.assertEqual(before["security_epoch"], upgraded["security_epoch"])
        self.assertEqual("webhook-upgrade", after["ha_registration_id"])
        self.assertEqual("0.1.0+2", upgraded["app_version"])
        self.assertEqual(saves_before, len(self.storage.saves))
        self.assertEqual(
            "mobile_device_metadata_refreshed",
            self.storage.scheduled[-1]["operation"],
        )

    async def test_disable_and_enable_restore_assignment_and_delivery(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="Pixel 9",
        )
        await self.manager.async_assign(
            pending["device_id"], assigned_user_id="alice", usage_profile="personal"
        )
        record = self.manager.data["devices"][pending["device_id"]]
        record["native_target_id"] = "mobile_app_pixel_9"
        self.storage.data["notifications"] = {"devices": {
            "mobile_app_pixel_9": {
                "enabled": True, "rubise_mobile_device_id": pending["device_id"],
                "companion_security": {"assigned_user_id": "alice"},
            }
        }}
        disabled = await self.manager.async_admin_manage(
            action="disable", device_ids=[pending["device_id"]], actor={"id": "admin"}
        )
        self.assertEqual(1, disabled["affected"])
        self.assertEqual("disabled", record["status"])
        self.assertFalse(self.storage.data["notifications"]["devices"]["mobile_app_pixel_9"]["enabled"])
        await self.manager.async_admin_manage(
            action="enable", device_ids=[pending["device_id"]], actor={"id": "admin"}
        )
        self.assertEqual("active", record["status"])
        self.assertTrue(self.storage.data["notifications"]["devices"]["mobile_app_pixel_9"]["enabled"])

    async def test_contactless_approved_roles_survive_disable_and_anchor_rebind(self):
        for role in ("shared_alarm_interface", "notification_only"):
            with self.subTest(role=role):
                profile = "profile-" + role
                pending = await self.manager.async_register_pending(
                    profile_id=profile, ha_user_id="ha-user-1",
                    installation_id="install-" + role, platform="android",
                    app_version="1", device_name="Panel",
                )
                await self.manager.async_assign(pending["device_id"], assigned_user_id=None, usage_profile=role)
                record = self.manager.data["devices"][pending["device_id"]]
                # Existing approved records predate the explicit approval marker.
                record.pop("approved_usage_profile")
                await self.manager.async_store_key(
                    profile, "ha-user-1", purpose="device_anchor", algorithm="ES256_DER",
                    public_key="A" * 80, hardware_backed=True, authentication_required=False,
                )
                await self.manager.async_admin_manage(action="disable", device_ids=[record["device_id"]])
                await self.manager.async_admin_manage(action="enable", device_ids=[record["device_id"]])
                self.assertEqual("active", record["status"])
                self.assertEqual(role, record["usage_profile"])
                self.assertIsNone(record["assigned_user_id"])
                await self.manager.async_mark_signed_out(record["device_id"])
                rebound = await self.manager.async_rebind_registration(
                    profile, "ha-user-1", installation_id="replacement-" + role,
                    platform="android", app_version="2", device_name="Panel",
                    ha_registration_id="webhook-" + role,
                )
                self.assertEqual("active", rebound["status"])
                self.assertEqual(role, rebound["usage_profile"])
                self.assertIsNone(rebound["assigned_user_id"])
                self.assertEqual(pending["device_id"], rebound["device_id"])

    async def test_enabling_pending_nonpersonal_role_does_not_approve_it(self):
        pending = await self.manager.async_register_pending(
            profile_id="unapproved", ha_user_id="ha-user-1", installation_id="unapproved",
            platform="android", app_version="1", device_name="Pending panel",
        )
        record = self.manager.data["devices"][pending["device_id"]]
        record["usage_profile"] = "notification_only"
        await self.manager.async_admin_manage(action="disable", device_ids=[record["device_id"]])
        await self.manager.async_admin_manage(action="enable", device_ids=[record["device_id"]])
        self.assertEqual("pending", record["status"])
        self.assertNotIn("approved_usage_profile", record)

    async def test_role_request_stays_paused_across_disable_and_enable(self):
        record = await self._active_role_device()
        await self.manager.async_assign(record["device_id"], assigned_user_id=None,
                                        usage_profile="shared_alarm_interface")
        await self.manager.async_request_role(
            "profile-1", "ha-user-1", request_id="pending-change",
            requested_role="notification_only", base_security_epoch=record["security_epoch"],
        )
        await self.manager.async_admin_manage(action="disable", device_ids=[record["device_id"]])
        await self.manager.async_admin_manage(action="enable", device_ids=[record["device_id"]])
        state = self.manager.role_state("profile-1", "ha-user-1")
        self.assertEqual("active", record["status"])
        self.assertEqual("shared_alarm_interface", state["effective_role"])
        self.assertEqual("notification_only", state["requested_role"])
        self.assertEqual("pending_approval", state["request_status"])
        self.assertTrue(state["controls_paused"])

    async def test_admin_revocation_is_terminal_unlinks_and_audits_safely(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="secret-install", platform="android",
            app_version="1.0.0", device_name="Pixel 9",
            ha_registration_id="secret-webhook",
        )
        record = self.manager.data["devices"][pending["device_id"]]
        record["native_target_id"] = "mobile_app_pixel_9"
        record["identity_key"] = {"public_key": "secret-key"}
        record["action_key"] = {"public_key": "secret-action-key"}
        record["recovery_key"] = {"public_key": "secret-recovery-key"}
        self.storage.data["notifications"] = {"devices": {
            "mobile_app_pixel_9": {
                "enabled": True, "rubise_mobile_device_id": pending["device_id"],
                "mobile_app_webhook_id": "secret-webhook",
                "companion_security": {"assigned_user_id": "alice", "secure_action_enabled": True},
            }
        }}
        with self.assertRaisesRegex(mobile.MobileDeviceError, "explicit_confirmation_required"):
            await self.manager.async_admin_manage(
                action="revoke", device_ids=[pending["device_id"]], actor={"id": "admin"}
            )
        result = await self.manager.async_admin_manage(
            action="revoke", device_ids=[pending["device_id"]],
            confirmed=True, actor={"id": "admin"},
        )
        self.assertEqual(["mobile_app_pixel_9"], result["target_ids"])
        self.assertEqual("revoked", record["status"])
        self.assertIsNone(record["native_target_id"])
        self.assertIsNone(record["identity_key"])
        self.assertIsNone(record["action_key"])
        self.assertIsNone(record["recovery_key"])
        target = self.storage.data["notifications"]["devices"]["mobile_app_pixel_9"]
        self.assertFalse(target["enabled"])
        self.assertNotIn("rubise_mobile_device_id", target)
        self.assertIn(pending["device_id"], self.manager.data["tombstones"])
        audit_text = repr(self.storage.audits[-1])
        self.assertNotIn("secret-install", audit_text)
        self.assertNotIn("secret-webhook", audit_text)
        self.assertNotIn("secret-key", audit_text)
        self.assertNotIn("secret-action-key", audit_text)
        self.assertNotIn("secret-recovery-key", audit_text)
        with self.assertRaisesRegex(mobile.MobileDeviceError, "device_revoked"):
            await self.manager.async_admin_manage(
                action="enable", device_ids=[pending["device_id"]], actor={"id": "admin"}
            )

    async def test_unversioned_mobile_app_tree_keeps_existing_registrations(self):
        self.storage.data["mobile_app"] = {
            "devices": {
                "mobile_keep": {
                    "device_id": "mobile_keep",
                    "status": "pending",
                    "device_name": "sdk_gphone64_x86_64",
                }
            }
        }
        root = self.manager.data
        self.assertEqual(1, root["version"])
        self.assertEqual("pending", root["devices"]["mobile_keep"]["status"])

    async def test_revoked_phone_offers_back_the_device_it_took_over(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="Pixel 9",
        )
        device_id = pending["device_id"]
        target_id = f"rubise_app_{device_id}"
        self.manager.data["devices"][device_id]["native_target_id"] = target_id
        self.storage.data["notifications"] = {"devices": {
            target_id: {
                "enabled": True,
                "auto_discovered": True,
                "target_type": "rubise_native_app",
                "source": "rubise_registration",
                "rubise_mobile_device_id": device_id,
                "lifecycle_state": "active",
                "migrated_from_target_id": "mobile_app_pixel_9",
            },
            "mobile_app_pixel_9": {
                "enabled": False, "target_type": "mobile_app",
                "lifecycle_state": "excluded", "name": "Pixel 9",
            },
        }}
        before = {row["mobile_device_id"]: row for row in self.manager.panel_catalog()}
        self.assertEqual("", before[device_id]["replaced_target_id"])

        await self.manager.async_admin_manage(
            action="revoke", device_ids=[device_id],
            confirmed=True, actor={"id": "admin"},
        )

        self.assertEqual("mobile_app_pixel_9", self.manager.data["devices"][device_id]["replaced_target_id"])
        rows = {row["mobile_device_id"]: row for row in self.manager.panel_catalog()}
        self.assertEqual("mobile_app_pixel_9", rows[device_id]["replaced_target_id"])
        # Once the old device is gone for good there is nothing to offer.
        del self.storage.data["notifications"]["devices"]["mobile_app_pixel_9"]
        rows = {row["mobile_device_id"]: row for row in self.manager.panel_catalog()}
        self.assertEqual("", rows[device_id]["replaced_target_id"])

    async def test_mobile_app_entry_changes_recheck_notify_name_sharing(self):
        import types

        names = ("homeassistant", "homeassistant.config_entries", "homeassistant.core",
                 "homeassistant.helpers", "homeassistant.helpers.dispatcher")
        saved = {name: sys.modules.get(name) for name in names}
        connected = []
        modules = {name: types.ModuleType(name) for name in names}
        modules["homeassistant.config_entries"].SIGNAL_CONFIG_ENTRY_CHANGED = "config_entry_changed"
        modules["homeassistant.core"].callback = lambda func: func
        modules["homeassistant.helpers.dispatcher"].async_dispatcher_connect = (
            lambda hass, signal, target: connected.append((signal, target)) or (lambda: connected.clear())
        )
        sys.modules.update(modules)
        scheduled = []
        self.manager.hass = types.SimpleNamespace(
            loop=types.SimpleNamespace(call_soon=scheduled.append)
        )
        try:
            unsubscribe = self.manager._watch_mobile_app_entries()
        finally:
            for name, value in saved.items():
                if value is None:
                    sys.modules.pop(name, None)
                else:
                    sys.modules[name] = value
        signal, changed = connected[0]
        self.assertEqual("config_entry_changed", signal)
        changed("updated", types.SimpleNamespace(domain="zwave_js"))
        self.assertEqual([], scheduled)
        changed("added", types.SimpleNamespace(domain="mobile_app"))
        self.assertEqual([self.manager._refresh_notify_name_conflict_issues], scheduled)
        unsubscribe()
        self.assertEqual([], connected)

    async def test_forget_removes_revoked_registration_and_rubise_target(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="sdk_gphone64_x86_64",
        )
        device_id = pending["device_id"]
        target_id = f"rubise_app_{device_id}"
        record = self.manager.data["devices"][device_id]
        record["native_target_id"] = target_id
        self.storage.data["notifications"] = {"devices": {
            target_id: {
                "enabled": False,
                "auto_discovered": True,
                "target_type": "rubise_native_app",
                "source": "rubise_registration",
                "rubise_mobile_device_id": device_id,
                "lifecycle_state": "active",
            }
        }}
        await self.manager.async_admin_manage(
            action="revoke", device_ids=[device_id],
            confirmed=True, actor={"id": "admin"},
        )
        self.assertEqual("excluded", self.storage.data["notifications"]["devices"][target_id]["lifecycle_state"])
        forgotten = await self.manager.async_admin_manage(
            action="forget", device_ids=[device_id],
            confirmed=True, actor={"id": "admin"},
        )
        self.assertEqual([target_id], forgotten["target_ids"])
        self.assertNotIn(device_id, self.manager.data["devices"])
        self.assertNotIn(target_id, self.storage.data["notifications"]["devices"])
        self.assertNotIn(device_id, self.manager.data["tombstones"])

    async def test_removed_ha_user_loses_its_registrations_and_alert_targets(self):
        ids = {}
        for user, install in (("ha-user-gone", "install-a"), ("ha-user-gone", "install-b"), ("ha-user-kept", "install-c")):
            pending = await self.manager.async_register_pending(
                profile_id=f"profile-{install}", ha_user_id=user,
                installation_id=install, platform="android",
                app_version="1.0.0", device_name=install,
            )
            ids[install] = pending["device_id"]
        target_id = f"rubise_app_{ids['install-a']}"
        self.manager.data["devices"][ids["install-a"]]["native_target_id"] = target_id
        self.storage.data["notifications"] = {"devices": {
            target_id: {
                "enabled": True,
                "auto_discovered": True,
                "target_type": "rubise_native_app",
                "source": "rubise_registration",
                "rubise_mobile_device_id": ids["install-a"],
                "lifecycle_state": "active",
            }
        }}
        result = await self.manager.async_revoke_for_removed_ha_user("ha-user-gone")
        self.assertEqual({ids["install-a"], ids["install-b"]}, set(result["device_ids"]))
        self.assertEqual("revoked", self.manager.data["devices"][ids["install-a"]]["status"])
        self.assertEqual("revoked", self.manager.data["devices"][ids["install-b"]]["status"])
        self.assertNotEqual("revoked", self.manager.data["devices"][ids["install-c"]]["status"])
        self.assertEqual("excluded", self.storage.data["notifications"]["devices"][target_id]["lifecycle_state"])
        # Nothing left to do the second time, and an empty id is ignored.
        self.assertEqual([], (await self.manager.async_revoke_for_removed_ha_user("ha-user-gone"))["device_ids"])
        self.assertEqual([], (await self.manager.async_revoke_for_removed_ha_user(""))["device_ids"])

    async def test_admin_batch_rolls_back_all_state_when_persistence_fails(self):
        first = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="First",
        )
        second = await self.manager.async_register_pending(
            profile_id="profile-2", ha_user_id="ha-user-1",
            installation_id="install-2", platform="android",
            app_version="1.0.0", device_name="Second",
        )
        self.storage.fail_save = True
        with self.assertRaisesRegex(RuntimeError, "save_failed"):
            await self.manager.async_admin_manage(
                action="revoke",
                device_ids=[first["device_id"], second["device_id"]],
                confirmed=True, actor={"id": "admin"},
            )
        self.assertEqual("pending", self.manager.data["devices"][first["device_id"]]["status"])
        self.assertEqual("pending", self.manager.data["devices"][second["device_id"]]["status"])
        self.assertEqual({}, self.manager.data["tombstones"])

    async def test_in_memory_assignment_is_atomic_endpoint_primitive(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-atomic",
            ha_user_id="ha-user-1",
            installation_id="install-atomic",
            platform="android",
            app_version="1.0.0",
            device_name="Atomic phone",
        )
        saves_before = len(self.storage.saves)
        assigned = self.manager.assign_in_memory(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        self.assertEqual("active", assigned["status"])
        self.assertEqual("alice", assigned["assigned_user_id"])
        self.assertEqual(saves_before, len(self.storage.saves))

    async def test_widget_key_scope_is_private_and_disable_revokes_authority(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-widget",
            ha_user_id="ha-user-1",
            installation_id="install-widget",
            platform="android",
            app_version="1.0.0",
            device_name="Widget phone",
        )
        await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        public = await self.manager.async_store_widget_key(
            "profile-widget",
            "ha-user-1",
            algorithm="ES256_DER",
            public_key="W" * 80,
            hardware_backed=True,
            protection_class="device_unlocked",
            allowed_actions=["arm_home", "arm_away"],
            handle_hash="a" * 64,
        )
        self.assertTrue(public["widget_action_key_registered"])
        self.assertEqual(["arm_home", "arm_away"], public["widget_action_scope"])
        self.assertNotIn("widget_action_key", public)
        self.assertNotIn("widget_handle_hash", public)
        await self.manager.async_set_status(pending["device_id"], "disabled")
        stored = self.manager.data["devices"][pending["device_id"]]
        self.assertNotIn("widget_action_key", stored)
        self.assertNotIn("widget_handle_hash", stored)

    async def test_identical_widget_key_registration_is_a_noop(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-widget-idempotent",
            ha_user_id="ha-user-1",
            installation_id="install-widget-idempotent",
            platform="android",
            app_version="1.0.0",
            device_name="Widget phone",
        )
        await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        arguments = {
            "algorithm": "ES256_DER",
            "public_key": "W" * 80,
            "hardware_backed": True,
            "protection_class": "device_unlocked",
            "allowed_actions": ["arm_home", "arm_away"],
            "handle_hash": "a" * 64,
        }
        await self.manager.async_store_widget_key(
            "profile-widget-idempotent", "ha-user-1", **arguments
        )
        saves_after_first = len(self.storage.saves)
        revision_after_first = self.manager.revision
        stored = self.manager.data["devices"][pending["device_id"]]
        registered_at = stored["widget_action_key"]["registered_at"]

        result = await self.manager.async_store_widget_key(
            "profile-widget-idempotent", "ha-user-1", **arguments
        )

        self.assertTrue(result["widget_action_key_registered"])
        self.assertEqual(saves_after_first, len(self.storage.saves))
        self.assertEqual(revision_after_first, self.manager.revision)
        self.assertEqual(
            registered_at, stored["widget_action_key"]["registered_at"]
        )
    async def test_widget_key_rejects_unprotected_or_empty_scope(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-widget-invalid",
            ha_user_id="ha-user-1",
            installation_id="install-widget-invalid",
            platform="ios",
            app_version="1.0.0",
            device_name="Widget phone",
        )
        await self.manager.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "invalid_widget_key_protection"
        ):
            await self.manager.async_store_widget_key(
                "profile-widget-invalid", "ha-user-1",
                algorithm="ES256_X963", public_key="W" * 80,
                hardware_backed=True, protection_class="exportable",
                allowed_actions=["arm_home"], handle_hash="b" * 64,
            )
        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "invalid_widget_action_scope"
        ):
            await self.manager.async_store_widget_key(
                "profile-widget-invalid", "ha-user-1",
                algorithm="ES256_X963", public_key="W" * 80,
                hardware_backed=True, protection_class="device_unlocked",
                allowed_actions=[], handle_hash="b" * 64,
            )
    async def test_signed_out_registration_retains_only_anchor_and_can_rebind(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1",
            installation_id="install-1", platform="android",
            app_version="1.0.0", device_name="Alice phone",
        )
        await self.manager.async_assign(
            pending["device_id"], assigned_user_id="alice", usage_profile="personal"
        )
        await self.manager.async_store_key(
            "profile-1", "ha-user-1", purpose="device_anchor",
            algorithm="ES256_DER", public_key="A" * 80,
            hardware_backed=True, authentication_required=False,
        )
        await self.manager.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key="B" * 80,
            hardware_backed=True, authentication_required=False,
        )
        result = await self.manager.async_unregister(
            "profile-1", "ha-user-1", installation_id="install-1",
            confirmed=True, revoke_registration=False,
        )
        self.assertEqual("signed_out", result["status"])
        stored = self.manager.data["devices"][pending["device_id"]]
        self.assertIsInstance(stored.get("device_anchor_key"), dict)
        self.assertNotIn("identity_key", stored)
        rebound = await self.manager.async_rebind_registration(
            "profile-1", "ha-user-1", installation_id="install-2",
            platform="android", app_version="1.1.0", device_name="Kitchen phone",
            ha_registration_id="webhook-2",
        )
        self.assertEqual("active", rebound["status"])
        self.assertEqual("alice", rebound["assigned_user_id"])
        self.assertEqual("install-2", rebound["installation_id"])

    async def test_rebind_requires_transport_id_and_rolls_back_failed_save(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-rebind", ha_user_id="ha-user-1",
            installation_id="install-old", platform="android",
            app_version="1.0.0", device_name="Old phone",
            ha_registration_id="webhook-old",
        )
        await self.manager.async_store_key(
            "profile-rebind", "ha-user-1", purpose="device_anchor",
            algorithm="ES256_DER", public_key="A" * 80,
            hardware_backed=True, authentication_required=False,
        )
        before = dict(self.manager.data["devices"][pending["device_id"]])
        with self.assertRaisesRegex(
            mobile.MobileDeviceError, "invalid_ha_registration_id"
        ):
            await self.manager.async_rebind_registration(
                "profile-rebind", "ha-user-1", installation_id="install-new",
                platform="android", app_version="1.1.0", device_name="New phone",
                ha_registration_id=None,
            )
        self.storage.fail_save = True
        with self.assertRaisesRegex(RuntimeError, "save_failed"):
            await self.manager.async_rebind_registration(
                "profile-rebind", "ha-user-1", installation_id="install-new",
                platform="android", app_version="1.1.0", device_name="New phone",
                ha_registration_id="webhook-new",
            )
        self.assertEqual(
            before, self.manager.data["devices"][pending["device_id"]]
        )

    async def test_takeover_review_never_inherits_assignment_or_action_keys(self):
        pending = await self.manager.async_register_pending(
            profile_id="profile-takeover", ha_user_id="ha-user-1",
            installation_id="install-owner", platform="ios",
            app_version="1.0.0", device_name="Owner phone",
            ha_registration_id="webhook-owner",
        )
        await self.manager.async_assign(
            pending["device_id"], assigned_user_id="alice",
            usage_profile="personal",
        )
        await self.manager.async_store_key(
            "profile-takeover", "ha-user-1", purpose="device_anchor",
            algorithm="ES256_X963", public_key="A" * 80,
            hardware_backed=True, authentication_required=False,
        )
        await self.manager.async_store_key(
            "profile-takeover", "ha-user-1", purpose="action",
            algorithm="ES256_X963", public_key="B" * 80,
            hardware_backed=True, authentication_required=True,
        )
        candidate = {
            "installation_id": "install-requester",
            "platform": "ios",
            "app_version": "1.1.0",
            "device_name": "Requester phone",
            "ha_registration_id": "webhook-requester",
        }
        await self.manager.async_record_takeover_request(
            "profile-takeover", "ha-user-2", candidate=candidate
        )
        await self.manager.async_admin_manage(
            action="reject_takeover", device_ids=[pending["device_id"]],
            confirmed=True,
        )
        record = self.manager.data["devices"][pending["device_id"]]
        self.assertEqual("ha-user-1", record["ha_user_id"])
        self.assertEqual("alice", record["assigned_user_id"])
        self.assertNotIn("takeover_request", record)

        await self.manager.async_record_takeover_request(
            "profile-takeover", "ha-user-2", candidate=candidate
        )
        await self.manager.async_admin_manage(
            action="approve_takeover", device_ids=[pending["device_id"]],
            confirmed=True,
        )
        record = self.manager.data["devices"][pending["device_id"]]
        self.assertEqual("ha-user-2", record["ha_user_id"])
        self.assertEqual("pending", record["status"])
        self.assertIsNone(record["assigned_user_id"])
        self.assertIsInstance(record.get("device_anchor_key"), dict)
        self.assertNotIn("action_key", record)
        self.assertNotIn("takeover_request", record)

    async def test_inactive_maintenance_revokes_but_disabled_is_exempt(self):
        stale = await self.manager.async_register_pending(
            profile_id="profile-stale", ha_user_id="ha-user-1",
            installation_id="install-stale", platform="android",
            app_version="1.0.0", device_name="Stale phone",
        )
        disabled = await self.manager.async_register_pending(
            profile_id="profile-disabled", ha_user_id="ha-user-1",
            installation_id="install-disabled", platform="ios",
            app_version="1.0.0", device_name="Disabled phone",
        )
        await self.manager.async_set_status(disabled["device_id"], "disabled")
        result = await self._run_for(days=10)
        self.assertEqual(1, result["revoked"])
        record = self.manager.data["devices"][stale["device_id"]]
        self.assertEqual("revoked", record["status"])
        self.assertEqual("inactive", record["revocation_reason"])
        self.assertEqual("disabled", self.manager.data["devices"][disabled["device_id"]]["status"])

    async def _run_for(self, *, days):
        """Maintenance every six hours, for this much running time."""
        ticks = [0.0]
        self.manager._monotonic = lambda: ticks[0]
        self.manager._inactivity_counted_at = None
        result = await self.manager.async_run_maintenance()
        for _ in range(int(days * 4)):
            ticks[0] += 6 * 3600
            result = await self.manager.async_run_maintenance()
            if result["revoked"]:
                break
        return result

    async def test_time_with_home_assistant_off_does_not_revoke_phones(self):
        phone = await self._register("profile-1", "ha-user-1")
        await self._run_for(days=6)
        # Off for a month, an old backup, or a clock far ahead: the first
        # maintenance after the start sees a very old last contact.
        self.manager = mobile.MobileDeviceManager(self.manager.hass, self.storage)
        result = await self.manager.async_run_maintenance(
            now=datetime.now(timezone.utc) + timedelta(days=30))
        self.assertEqual(0, result["revoked"])
        self.assertEqual(0, self.manager.preview_registration_settings(inactive_days=7)["affected"])
        self.assertEqual(1, self.manager.preview_registration_settings(inactive_days=6)["affected"])
        # The days counted before the restart still count.
        self.assertEqual(0, (await self._run_for(days=3.75))["revoked"])
        self.assertEqual(1, (await self._run_for(days=0.25))["revoked"])
        self.assertEqual("revoked", self.manager.data["devices"][phone["device_id"]]["status"])

    async def test_contact_restarts_the_inactivity_count(self):
        phone = await self._register("profile-1", "ha-user-1")
        await self._run_for(days=9)
        self.manager.data["devices"][phone["device_id"]]["last_trusted_activity_at"] = (
            datetime.now(timezone.utc) + timedelta(seconds=5)).isoformat()
        self.assertEqual(0, (await self._run_for(days=9))["revoked"])

    async def test_failed_save_keeps_changes_made_elsewhere_meanwhile(self):
        phone = await self._register("profile-1", "ha-user-1")
        await self.manager.async_set_status(phone["device_id"], "active")
        self.storage.data["sensor_manager"] = {"sensors": {"door": {"enabled": True}}}
        user = self.storage.data["users"][0]
        before = copy.deepcopy(self.manager.data["devices"][phone["device_id"]])

        async def save(**_kwargs):
            user["name"] = "Renamed"
            self.storage.data["sensor_manager"]["sensors"]["door"]["enabled"] = False
            raise RuntimeError("save_failed")
        with patch.object(self.storage, "save", save), self.assertRaisesRegex(RuntimeError, "save_failed"):
            await self.manager.async_admin_manage(
                action="revoke", device_ids=[phone["device_id"]], confirmed=True)
        self.assertEqual(before, self.manager.data["devices"][phone["device_id"]])
        self.assertNotIn(phone["device_id"], self.manager.data["tombstones"])
        self.assertIs(user, self.storage.data["users"][0])
        self.assertEqual("Renamed", user["name"])
        self.assertFalse(self.storage.data["sensor_manager"]["sensors"]["door"]["enabled"])

if __name__ == "__main__":
    unittest.main()
