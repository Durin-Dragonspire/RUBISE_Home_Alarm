from __future__ import annotations

import asyncio
import ast
import base64
import copy
import importlib.util
import json
import sys
import types
import unittest
from unittest.mock import patch
from pathlib import Path

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, x25519
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_home_alarm_profile_auth_test"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package
spec = importlib.util.spec_from_file_location(f"{PACKAGE}.profile_auth", ROOT / "profile_auth.py")
auth = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = auth
spec.loader.exec_module(auth)
constants = sys.modules[f"{PACKAGE}.const"]


PASSWORD = "a long personal password"


class Store:
    def __init__(self):
        self.saved = None
        self.fail = False

    async def async_load(self):
        return copy.deepcopy(self.saved)

    async def async_save(self, state):
        if self.fail:
            raise OSError("storage unavailable")
        self.saved = copy.deepcopy(state)


class Storage:
    def __init__(self):
        self.data = {"users": [
            {"id": "alice", "name": "Alice", "enabled": True, "role": "user",
             "pin_hash": constants.hash_pin("123456"), "rfid_tags": [{"id": "tag"}]},
            {"id": "bob", "name": "Bob", "enabled": True, "role": "user",
             "pin_hash": constants.hash_pin("654321")},
        ], "pin_lockout": {"attempts": 0}}

    def evaluate_user_access_window(self, user):
        return {"allowed": user.get("enabled", True) and not user.get("expired", False)}


class Devices:
    server_generation = "generation-1"

    def __init__(self, public_key):
        self.record = {
            "device_id": "phone-1", "profile_id": "server-1", "installation_id": "installation-1",
            "ha_user_id": "shared-ha", "assigned_user_id": "alice", "status": "active",
            "usage_profile": "personal", "security_epoch": 1,
            "device_anchor_key": {"public_key": public_key, "algorithm": "ES256_DER"},
        }

    def require_for_connection(self, profile_id, ha_user_id):
        if profile_id != self.record["profile_id"] or ha_user_id != self.record["ha_user_id"]:
            raise auth.ProfileAuthError()
        if self.record["status"] in {"revoked", "disabled"}:
            raise auth.ProfileAuthError()
        return copy.deepcopy(self.record)

    def get_by_profile(self, profile_id):
        return copy.deepcopy(self.record) if profile_id == self.record["profile_id"] else None

    def get(self, device_id):
        if device_id != self.record["device_id"]:
            raise auth.ProfileAuthError()
        return copy.deepcopy(self.record)

    async def async_assign(self, device_id, *, assigned_user_id, usage_profile):
        if device_id != self.record["device_id"]:
            raise auth.ProfileAuthError()
        self.record.update(
            assigned_user_id=assigned_user_id,
            usage_profile=usage_profile,
            status="active",
            approved_usage_profile=usage_profile,
            security_epoch=self.record["security_epoch"] + 1,
        )
        return copy.deepcopy(self.record)


class PasswordTests(unittest.TestCase):
    def test_new_user_pin_validation_is_shared_and_ascii_only(self):
        for pin in ("1234", "1234567890"):
            self.assertTrue(constants.is_valid_user_pin(pin))
        for pin in (None, 1234, "123", "12345678901", "１２３４", "12 34"):
            self.assertFalse(constants.is_valid_user_pin(pin))

    def test_hashes_are_salted_versioned_and_verify_exact_password(self):
        first, second = auth.hash_password(PASSWORD), auth.hash_password(PASSWORD)
        self.assertNotEqual(first, second)
        self.assertTrue(first.startswith("pbkdf2_sha256$600000$"))
        self.assertTrue(auth.verify_password(PASSWORD, first))
        self.assertFalse(auth.verify_password(PASSWORD + " ", first))

    def test_spaces_and_unicode_are_preserved(self):
        password = "  a spaced passphrase  "
        encoded = auth.hash_password(password)
        self.assertTrue(auth.verify_password(password, encoded))
        self.assertFalse(auth.verify_password(password.strip(), encoded))
        password = "\u00e9" * 15
        self.assertTrue(auth.verify_password(password, auth.hash_password(password)))

    def test_eight_characters_are_enough_and_an_old_digits_only_password_still_works(self):
        for password in ("eight888", "a" * 128):
            self.assertTrue(auth.verify_password(password, auth.hash_password(password)))
        digits, salt = "1" * 16, b"s" * 16
        derived = auth.hashlib.pbkdf2_hmac("sha256", digits.encode(), salt, auth.PASSWORD_ITERATIONS)
        self.assertTrue(auth.verify_password(
            digits, f"pbkdf2_sha256${auth.PASSWORD_ITERATIONS}${salt.hex()}${derived.hex()}"))

    def test_invalid_passwords_and_hashes_fail_closed(self):
        for password in (None, 12345, "short", "seven77", "a" * 129, "12345678", "1" * 20):
            with self.subTest(password=password), self.assertRaises(auth.ProfileAuthError):
                auth.hash_password(password)
        for encoded in (None, "bad", "pbkdf2_sha256$999999999$ff$ff", constants.hash_pin("123456")):
            self.assertFalse(auth.verify_password(PASSWORD, encoded))


class ProfileAuthTests(unittest.IsolatedAsyncioTestCase):
    async def test_protected_recovery_preserves_credentials_but_not_sessions(self):
        await self.set_password()
        self.authority._state["ha_links"] = {"ha-alice": "alice"}
        recovery = await self.authority.async_export_recovery()

        self.assertIn("alice", recovery["accounts"])
        self.assertEqual(recovery["ha_links"], {"ha-alice": "alice"})
        self.assertEqual(recovery["sessions"], {})
        self.assertEqual(recovery["attempts"], {})

        self.authority._state["accounts"] = {}
        self.authority._state["sessions"] = {"stale": {"token_hash": "secret"}}
        await self.authority.async_restore_recovery(recovery)

        self.assertIn("alice", self.store.saved["accounts"])
        self.assertEqual(self.store.saved["ha_links"], {"ha-alice": "alice"})
        self.assertEqual(self.store.saved["sessions"], {})
        self.assertEqual(self.store.saved["attempts"], {})

    async def test_private_recovery_rejects_incomplete_required_state(self):
        recovery = await self.authority.async_export_recovery()
        saved_before = copy.deepcopy(self.store.saved)
        recovery.pop("accounts")

        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_auth_recovery_invalid"):
            await self.authority.async_restore_recovery(recovery)

        self.assertEqual(self.store.saved, saved_before)

    async def test_private_reset_journal_recovers_audit_without_repeating_reset(self):
        projection = {"id": "panel-reset-1", "digest": "payload-one", "audit": {
            "category": "users", "action": "profile_auth_reset",
            "target_id": "alice", "force": True,
        }}
        result = await self.authority.async_admin_reset("alice", audit_projection=projection)
        reset_hash = self.store.saved["accounts"]["alice"]["reset_hash"]
        self.assertNotIn(result["setup_code"], json.dumps(self.store.saved))

        def append(**audit):
            self.storage.data.setdefault("audit_log", []).append(audit)

        async def fail(**kwargs):
            raise OSError("disk unavailable")

        self.storage.append_config_audit = append
        self.storage.save = fail
        with self.assertRaises(OSError):
            await self.authority.async_project_config_audits()
        self.assertNotIn("audit_log", self.storage.data)
        self.assertIn("panel-reset-1", self.store.saved["config_audit_journal"])
        await self.authority.async_load()

        async def save(**kwargs):
            self.assertTrue(kwargs["emit_config_changed"])
        self.storage.save = save
        await self.authority.async_project_config_audits()
        await self.authority.async_project_config_audits()
        self.assertEqual(1, len(self.storage.data["audit_log"]))
        self.assertEqual(reset_hash, self.store.saved["accounts"]["alice"]["reset_hash"])
        self.assertEqual({}, self.store.saved["config_audit_journal"])
        await self.authority.async_load()
        replay = await self.authority.async_admin_reset("alice", audit_projection=projection)
        self.assertTrue(replay["setup_code_unavailable"])
        self.assertEqual(reset_hash, self.store.saved["accounts"]["alice"]["reset_hash"])
        changed = copy.deepcopy(projection)
        changed["digest"] = "payload-two"
        with self.assertRaisesRegex(auth.ProfileAuthError, "operation_id_reused"):
            await self.authority.async_admin_reset("alice", audit_projection=changed)

    async def asyncSetUp(self):
        self.now = 2_000_000_000.0
        self.key = ec.generate_private_key(ec.SECP256R1())
        public_key = base64.b64encode(self.key.public_key().public_bytes(
            serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo
        )).decode()
        self.storage, self.store = await asyncio.to_thread(Storage), Store()
        self.devices = Devices(public_key)
        self.authority = auth.ProfileAuthAuthority(
            self.storage, self.devices, self.store, clock=lambda: self.now
        )
        await self.authority.async_load()
        self.context = {"profile_id": "server-1", "ha_user_id": "shared-ha",
                        "installation_id": "installation-1"}

    def proof(self, operation="login", user_id="alice", **context):
        context = {**self.context, **context}
        challenge = self.authority.challenge(operation=operation, user_id=user_id, **context)
        signature = self.key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        return {**context, "authorization": {"challenge_id": challenge["challenge_id"],
                                             "signature": base64.b64encode(signature).decode()}}

    async def login(self, credential="123456", user_id="alice"):
        return await self.authority.async_login(user_id=user_id, credential=credential,
                                                **self.proof(user_id=user_id))

    async def set_password(self):
        result = await self.login()
        await self.authority.async_change_password(result["access_token"],
                                                current_credential="123456", password=PASSWORD, **self.context)

    async def test_one_device_cannot_flush_another_devices_challenge(self):
        victim = self.proof("notification_action", user_id="")
        real_binding = self.authority._binding

        def attacker_binding(*args):
            return {**real_binding(*args), "device_id": "attacker"}

        with patch.object(self.authority, "_binding", attacker_binding):
            for _ in range(auth.MAX_CHALLENGES * 2):
                self.authority.challenge(operation="notification_action", **self.context)
        attacker = [value for value in self.authority._challenges.values()
                    if value["binding"]["device_id"] == "attacker"]
        self.assertEqual(auth.MAX_CHALLENGES_PER_DEVICE, len(attacker))
        self.authority._proof(operation="notification_action", user_id="", **victim)

    async def test_a_device_evicts_only_its_own_oldest_challenge(self):
        first = self.proof("notification_action", user_id="")
        for _ in range(auth.MAX_CHALLENGES_PER_DEVICE):
            self.authority.challenge(operation="notification_action", **self.context)
        with self.assertRaises(auth.ProfileAuthError):
            self.authority._proof(operation="notification_action", user_id="", **first)

    async def test_action_key_rotation_preserves_initiating_session_across_restart(self):
        result = await self.login()
        connection = types.SimpleNamespace(subscriptions={})
        self.authority.bind_connection(connection, result["access_token"], **self.context)

        async def rotate():
            self.assertTrue(self.authority.key_update_pending(connection))
            self.devices.record["security_epoch"] += 1
            with self.assertRaisesRegex(auth.ProfileAuthError, "profile_key_update_pending"):
                self.authority.require_session(result["access_token"], **self.context)
            return {"security_epoch": self.devices.record["security_epoch"]}

        await self.authority.async_register_device_key(connection, {
            "profile_id": "server-1", "purpose": "action",
        }, rotate)
        self.assertFalse(self.authority.key_update_pending(connection))
        self.assertEqual("alice", self.authority.require_connection(connection, profile_id="server-1").user_id)
        await self.authority.async_load()
        self.assertEqual("alice", self.authority.require_session(result["access_token"], **self.context).user_id)
        self.authority._session(result["refresh_token"], refresh=True, **self.context)

    async def test_key_update_cannot_bridge_unrelated_authority_change(self):
        result = await self.login()
        connection = types.SimpleNamespace(subscriptions={})
        self.authority.bind_connection(connection, result["access_token"], **self.context)

        async def unrelated_change():
            self.devices.record["security_epoch"] += 2
            return {"security_epoch": self.devices.record["security_epoch"]}

        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_register_device_key(connection, {
                "profile_id": "server-1", "purpose": "action",
            }, unrelated_change)
        self.assertFalse(self.authority.key_update_pending(connection))
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_session(result["access_token"], **self.context)

    async def test_key_rotation_does_not_continue_other_sessions(self):
        result = await self.login()
        session_id = result["access_token"].split(".")[0]
        peer = copy.deepcopy(self.authority._state["sessions"][session_id])
        peer["access_hash"] = auth._digest("peer-secret")
        self.authority._state["sessions"]["peer-session"] = peer
        connection = types.SimpleNamespace(subscriptions={})
        self.authority.bind_connection(connection, result["access_token"], **self.context)

        async def rotate():
            self.devices.record["security_epoch"] += 1
            return {"security_epoch": self.devices.record["security_epoch"]}

        await self.authority.async_register_device_key(connection, {
            "profile_id": "server-1", "purpose": "action",
        }, rotate)
        self.authority.require_session(result["access_token"], **self.context)
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_session("peer-session.peer-secret", **self.context)

    async def test_key_rotation_session_write_failure_requires_login_not_device_replacement(self):
        result = await self.login()
        connection = types.SimpleNamespace(subscriptions={})
        self.authority.bind_connection(connection, result["access_token"], **self.context)

        async def rotate():
            self.devices.record["security_epoch"] += 1
            self.store.fail = True
            return {"security_epoch": self.devices.record["security_epoch"]}

        with self.assertRaises(OSError):
            await self.authority.async_register_device_key(connection, {
                "profile_id": "server-1", "purpose": "action",
            }, rotate)
        self.assertFalse(self.authority.key_update_pending(connection))
        self.store.fail = False
        await self.authority.async_load()
        recovered = await self.login()
        self.assertEqual("alice", self.authority.require_session(recovered["access_token"], **self.context).user_id)

    async def test_key_update_cancellation_drains_durable_session_continuation(self):
        result = await self.login()
        connection = types.SimpleNamespace(subscriptions={})
        self.authority.bind_connection(connection, result["access_token"], **self.context)
        started, finish = asyncio.Event(), asyncio.Event()

        async def rotate():
            started.set()
            await finish.wait()
            self.devices.record["security_epoch"] += 1
            return {"security_epoch": self.devices.record["security_epoch"]}

        task = asyncio.create_task(self.authority.async_register_device_key(connection, {
            "profile_id": "server-1", "purpose": "action",
        }, rotate))
        await started.wait()
        task.cancel()
        finish.set()
        with self.assertRaises(asyncio.CancelledError):
            await task
        self.assertFalse(self.authority.key_update_pending(connection))
        self.authority.require_connection(connection, profile_id="server-1")

    async def test_owner_command_only_accepts_assigned_owner_and_charges_attempt(self):
        await self.login()
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_verify_command_owner(self.devices.record, "654321")
        self.assertTrue(any(key.startswith("own-user:") for key in self.store.saved["attempts"]))
        user, guard = await self.authority.async_verify_command_owner(self.devices.record, "123456")
        self.assertEqual(user["id"], "alice")
        self.assertIsNone(guard())
        self.devices.record["assigned_user_id"] = "bob"
        self.assertEqual(guard(), "user_authority_changed")

    async def test_owner_command_password_supersedes_pin_and_guard_tracks_epoch(self):
        await self.set_password()
        await self.login(PASSWORD)
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_verify_command_owner(self.devices.record, "123456")
        _, guard = await self.authority.async_verify_command_owner(self.devices.record, PASSWORD)
        self.authority._state["accounts"]["alice"]["epoch"] += 1
        self.assertEqual(guard(), "user_authority_changed")

    async def test_owner_command_cannot_run_after_signout_or_on_other_roles(self):
        await self.login()
        for role in ("notification_only", "shared_alarm_interface"):
            self.devices.record["usage_profile"] = role
            with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_required"):
                await self.authority.async_verify_command_owner(self.devices.record, "123456")
        self.devices.record["usage_profile"] = "personal"
        self.devices.record["status"] = "revoked"
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_required"):
            await self.authority.async_verify_command_owner(self.devices.record, "123456")

    async def test_owner_command_storage_failure_never_authorizes(self):
        await self.login()
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.authority.async_verify_command_owner(self.devices.record, "123456")
        self.assertFalse(self.authority.has_device_authority("phone-1"))

    async def test_owner_command_rechecks_credentials_changed_during_verification(self):
        await self.login()
        original = self.authority._verify_credential
        async def changed(*args, **kwargs):
            result = await original(*args, **kwargs)
            self.authority._state["accounts"].setdefault("alice", {})["epoch"] = 99
            return result
        self.authority._verify_credential = changed
        with self.assertRaisesRegex(auth.ProfileAuthError, "user_authority_changed"):
            await self.authority.async_verify_command_owner(self.devices.record, "123456")

    async def test_owner_command_cannot_verify_a_stale_registration_owner(self):
        await self.login()
        old_record = copy.deepcopy(self.devices.record)
        self.devices.record["assigned_user_id"] = "bob"
        self.authority.has_device_authority = lambda _: True
        with self.assertRaisesRegex(auth.ProfileAuthError, "user_authority_changed"):
            await self.authority.async_verify_command_owner(old_record, "123456")

    async def test_owner_guard_survives_ordinary_renewal_but_not_logout(self):
        session = await self.login()
        # Sessions created by an older binary have no explicit lineage yet.
        for value in self.authority._state["sessions"].values():
            value.pop("authority_id", None)
        _, guard = await self.authority.async_verify_command_owner(self.devices.record, "123456")
        renewed = await self.authority.async_renew(session["refresh_token"], user_id="alice", **self.proof(operation="renew"))
        self.assertIsNone(guard())
        await self.authority.async_logout(renewed["access_token"], **self.context)
        self.assertEqual("user_authority_changed", guard())

    async def test_notification_sync_expired_access_does_not_rotate_or_bind(self):
        session = await self.login()
        before = copy.deepcopy(self.authority._state)
        self.now = session["access_expires_at"] + 1
        proof = self.proof(operation="notification_sync")
        principal = self.authority.require_notification_sync(
            session["refresh_token"], user_id="alice", **proof)
        self.assertEqual(principal.scope, "notification_sync")
        self.assertEqual(principal.user_id, "alice")
        self.assertEqual(self.authority._state, before)
        self.assertFalse(self.authority._connections)
        self.assert_session_invalid(session["access_token"])
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_sync(session["refresh_token"], user_id="alice", **proof)

    async def test_background_departure_does_not_renew_and_is_personal_only(self):
        session = await self.login()
        before = copy.deepcopy(self.authority._state)
        self.now = session["access_expires_at"] + 1
        principal = self.authority.require_background_departure(session["refresh_token"], user_id="alice", **self.context)
        self.assertEqual(principal.scope, "phone_departure_wifi")
        self.assertEqual(self.authority._state, before)
        for role in ("notification_only", "shared_alarm_interface"):
            self.devices.record["usage_profile"] = role
            with self.assertRaises(auth.ProfileAuthError):
                self.authority.require_background_departure(session["refresh_token"], user_id="alice", **self.context)

    async def test_background_departure_rechecks_security_and_logout(self):
        changes = (
            lambda: self.storage.data["users"][0].update(enabled=False),
            lambda: self.devices.record.update(status="revoked"),
            lambda: self.devices.record.update(security_epoch=2),
            lambda: self.devices.record.update(assigned_user_id="bob"),
            lambda: setattr(self.devices, "server_generation", "restored"),
        )
        for change in changes:
            await self.asyncSetUp()
            session = await self.login()
            change()
            with self.assertRaises(auth.ProfileAuthError):
                self.authority.require_background_departure(session["refresh_token"], user_id="alice", **self.context)
        await self.asyncSetUp()
        session = await self.login()
        await self.authority.async_logout(session["access_token"], **self.context)
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_background_departure(session["refresh_token"], user_id="alice", **self.context)

    async def test_background_departure_guard_survives_renewal_but_not_signout(self):
        session = await self.login()
        guard = self.authority.background_departure_guard(session["refresh_token"], user_id="alice", **self.context)
        renewed = await self.authority.async_renew(session["refresh_token"], user_id="alice", **self.proof(operation="renew"))
        self.assertEqual(guard().scope, "phone_departure_wifi")
        await self.authority.async_logout(renewed["access_token"], **self.context)
        with self.assertRaises(auth.ProfileAuthError):
            guard()

    async def test_notification_sync_rechecks_all_security_bindings(self):
        changes = (
            lambda: self.storage.data["users"][0].update(enabled=False),
            lambda: self.storage.data["users"][0].update(expired=True),
            lambda: self.storage.data["users"][0].update(pin_hash="changed"),
            lambda: self.devices.record.update(assigned_user_id="bob"),
            lambda: self.devices.record.update(security_epoch=2),
            lambda: self.devices.record.update(status="revoked"),
            lambda: self.devices.record.update(role_request={"status": "pending_approval"}),
            lambda: setattr(self.devices, "server_generation", "restored"),
        )
        for change in changes:
            await self.asyncSetUp()
            session = await self.login()
            proof = self.proof(operation="notification_sync")
            change()
            with self.assertRaises(auth.ProfileAuthError):
                self.authority.require_notification_sync(session["refresh_token"], user_id="alice", **proof)

    async def test_notification_sync_rejects_logout_expiry_rotation_and_wrong_user(self):
        session = await self.login()
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_sync(session["refresh_token"], user_id="bob",
                **self.proof(operation="notification_sync", user_id="bob"))
        renewed = await self.authority.async_renew(session["refresh_token"], user_id="alice", **self.proof(operation="renew"))
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_sync(session["refresh_token"], user_id="alice",
                **self.proof(operation="notification_sync"))
        await self.authority.async_logout(renewed["access_token"], **self.context)
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_sync(renewed["refresh_token"], user_id="alice",
                **self.proof(operation="notification_sync"))
        session = await self.login()
        self.now = session["refresh_expires_at"] + 1
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_sync(session["refresh_token"], user_id="alice",
                **self.proof(operation="notification_sync"))

    async def test_pin_action_proves_the_phone_without_rotating_its_session(self):
        session = await self.login()
        before = copy.deepcopy(self.authority._state)
        principal = self.authority.require_notification_action(
            session["refresh_token"], user_id="alice", **self.proof(operation="notification_action"))
        self.assertEqual(("notification_action", "alice"), (principal.scope, principal.user_id))
        self.assertEqual(self.authority._state, before)
        # A sync proof cannot be spent on an action, nor a proof twice.
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_action(
                session["refresh_token"], user_id="alice", **self.proof(operation="notification_sync"))
        proof = self.proof(operation="notification_action")
        self.authority.require_notification_action(session["refresh_token"], user_id="alice", **proof)
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_action(session["refresh_token"], user_id="alice", **proof)
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_action(
                session["refresh_token"], user_id="bob", **self.proof(operation="notification_action", user_id="bob"))
        # A personal phone must present its session.
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_action(
                None, user_id="", **self.proof(operation="notification_action", user_id=""))

    async def test_alarm_panel_pin_action_needs_only_the_device_proof(self):
        self.devices.record.update(usage_profile="shared_alarm_interface",
                                   approved_usage_profile="shared_alarm_interface")
        principal = self.authority.require_notification_action(
            None, user_id="", **self.proof(operation="notification_action", user_id=""))
        self.assertEqual(("notification_action", "", "device"),
                         (principal.scope, principal.user_id, principal.login_method))
        self.devices.record.update(role_request={"status": "pending_approval"})
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_notification_action(
                None, user_id="", **self.proof(operation="notification_action", user_id=""))

    def assert_session_invalid(self, token):
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_session(token, **self.context)

    def make_admin(self):
        self.storage.data["users"][0]["role"] = "admin"

    def alerts(self):
        fired = []
        self.authority._hass = types.SimpleNamespace(
            bus=types.SimpleNamespace(async_fire=lambda name, data: fired.append((name, data))))
        return fired

    async def test_admin_signs_in_with_a_password_not_the_alarm_pin(self):
        self.make_admin()
        methods = {item["user_id"]: item["login_method"] for item in self.authority.discovery()}
        self.assertEqual(methods["alice"], "setup")
        self.assertTrue(self.authority.admin_profile_status("alice")["password_required"])
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_password_required"):
            await self.login()
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_password_required"):
            await self.authority.async_reconfirm_credential(
                user_id="alice", ha_user_id="shared-ha", credential="123456")
        self.authority._state["accounts"]["alice"] = {"password_hash": auth.hash_password(PASSWORD)}
        self.assertEqual({item["user_id"]: item["login_method"] for item in self.authority.discovery()}["alice"],
                         "password")
        self.assertEqual((await self.login(PASSWORD))["user_id"], "alice")
        # Non-admins keep PIN sign-in.
        self.assertEqual(methods["bob"], "pin")

    async def test_an_admin_is_found_by_their_app_password_only_while_it_counts(self):
        self.make_admin()
        find = self.authority.async_find_admin_by_password
        self.assertIsNone(await find(PASSWORD))
        accounts = self.authority._state["accounts"]
        accounts["alice"] = {"password_hash": auth.hash_password(PASSWORD)}
        accounts["bob"] = {"password_hash": auth.hash_password("bob's password")}
        self.assertEqual("alice", (await find(PASSWORD))["id"])
        self.assertIsNone(await find("wrong password"))
        self.assertIsNone(await find("123456"))
        # Bob isn't an administrator.
        self.assertIsNone(await find("bob's password"))
        accounts["alice"]["setup_required"] = True
        self.assertIsNone(await find(PASSWORD))
        accounts["alice"].pop("setup_required")
        alice = next(user for user in self.storage.data["users"] if user["id"] == "alice")
        for change, back in (({"role": "user"}, {"role": "admin"}), ({"enabled": False}, {"enabled": True})):
            alice.update(change)
            self.assertIsNone(await find(PASSWORD), change)
            alice.update(back)
        # Changed while it was being checked.
        verify = auth.verify_password

        def racing(password, encoded):
            accounts["alice"]["epoch"] = 9
            return verify(password, encoded)
        auth.verify_password = racing
        try:
            self.assertIsNone(await find(PASSWORD))
        finally:
            auth.verify_password = verify

    async def test_signed_in_admin_can_set_a_password_with_their_pin_but_not_remove_it(self):
        self.make_admin()
        # A session from before the rule: signed in with the PIN.
        self.authority.is_admin = lambda user: False
        try:
            result = await self.login()
        finally:
            del self.authority.is_admin
        await self.authority.async_change_password(result["access_token"],
            current_credential="123456", password=PASSWORD, **self.context)
        result = await self.login(PASSWORD)
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_password_required"):
            await self.authority.async_change_password(result["access_token"],
                current_credential=PASSWORD, password=None, confirm_remove=True, **self.context)

    async def test_successful_step_ups_never_throttle_the_next_sign_in(self):
        for _ in range(auth.USER_ATTEMPT_LIMIT + 1):
            await self.authority.async_reconfirm_credential(
                user_id="alice", ha_user_id="shared-ha", credential="123456")
        await self.login()

    async def test_own_sign_in_does_not_buy_more_guesses_at_an_admin_password(self):
        guesses = "admin_password:alice"
        for _ in range(auth.USER_ATTEMPT_LIMIT):
            await self.authority.async_charge_step_up(user_id=guesses, ha_user_id="shared-ha")
            await self.authority.async_reconfirm_credential(
                user_id="alice", ha_user_id="shared-ha", credential="123456")
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_throttled"):
            await self.authority.async_charge_step_up(user_id=guesses, ha_user_id="shared-ha")
        # And the guesses never lock the person out of their own sign-in.
        await self.login()

    async def test_lockouts_double_until_a_successful_sign_in(self):
        fired = self.alerts()

        async def fail_until_locked():
            for _ in range(auth.USER_ATTEMPT_LIMIT):
                with self.assertRaisesRegex(auth.ProfileAuthError, "^profile_authentication_failed$"):
                    await self.login("000000")
            with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_throttled"):
                await self.login()

        await fail_until_locked()
        self.now += auth.THROTTLE_WINDOW
        await fail_until_locked()
        self.now += auth.THROTTLE_WINDOW
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_throttled"):
            await self.login()
        self.now += auth.THROTTLE_WINDOW
        await self.login()
        # Success resets the escalation.
        await fail_until_locked()
        self.now += auth.THROTTLE_WINDOW
        await self.login()
        reasons = [data["reason"] for name, data in fired if name == "home_alarm_security_alert"]
        self.assertEqual(reasons, ["app_sign_in_locked"] * 3)
        self.assertTrue(all(data["event_type"] == "failed_pin" for _, data in fired))

    async def test_guesses_from_another_phone_never_lock_out_the_owners_phone(self):
        # Another, unassigned phone guesses alice's PIN until locked out.
        self.devices.record["assigned_user_id"] = None
        self.devices.record["status"] = "pending"
        for _ in range(auth.USER_ATTEMPT_LIMIT):
            with self.assertRaises(auth.ProfileAuthError):
                await self.login("000000")
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_throttled"):
            await self.login()
        # Alice's own assigned phone still signs in.
        self.devices.record["assigned_user_id"] = "alice"
        self.devices.record["status"] = "active"
        await self.login()

    async def test_a_throttled_sign_in_says_how_long_to_wait(self):
        for _ in range(auth.USER_ATTEMPT_LIMIT):
            with self.assertRaises(auth.ProfileAuthError):
                await self.login("000000")
        with self.assertRaises(auth.ProfileAuthError) as first:
            await self.login()
        self.assertEqual(first.exception.code, "profile_login_throttled")
        self.assertEqual(first.exception.retry_after, auth.THROTTLE_WINDOW)

        self.now += 60
        with self.assertRaises(auth.ProfileAuthError) as later:
            await self.login()
        self.assertEqual(later.exception.retry_after, auth.THROTTLE_WINDOW - 60)

    async def test_choosing_someone_elses_pin_is_charged_and_alerts(self):
        fired = self.alerts()
        self.storage.is_pin_unique = lambda pin, exclude_id=None: pin != "654321"
        self.storage.get_sos_config = lambda: {"enabled": False}
        result = await self.login()
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_pin_in_use"):
            await self.authority.async_update_profile(result["access_token"],
                current_credential="123456", pin="654321", **self.context)
        self.assertEqual([data["reason"] for _, data in fired], ["app_pin_collision"])
        self.assertEqual(self.authority._state["attempts"]["own-user:" + auth._digest("alice")]["count"], 1)

    async def test_signing_in_on_someone_elses_phone_says_so(self):
        self.devices.record["assigned_user_id"] = "bob"
        with self.assertRaisesRegex(
            auth.ProfileAuthError, "profile_device_assigned_to_other_user"
        ):
            await self.login()

    async def test_renaming_keeps_the_session_but_a_new_pin_ends_it(self):
        async def save(**kwargs):
            return None

        self.storage.save = save
        result = await self.login()
        token = result["access_token"]
        renamed = await self.authority.async_update_profile(
            token, current_credential="123456", name="Alice B", **self.context)
        self.assertFalse(renamed["session_revoked"])
        self.assertEqual("Alice B", renamed["name"])
        # Still a usable session after a display-name change.
        self.authority._session(token, refresh=False, **self.context)

        self.storage.is_pin_unique = lambda pin, exclude_id=None: True
        self.storage.get_sos_config = lambda: {"enabled": False}
        changed = await self.authority.async_update_profile(
            token, current_credential="123456", pin="456789", **self.context)
        self.assertTrue(changed["session_revoked"])
        with self.assertRaises(auth.ProfileAuthError):
            self.authority._session(token, refresh=False, **self.context)

    async def test_first_pin_sign_in_on_a_phone_is_marked_new_in_history(self):
        logged = []

        async def log_user_activity(user, action, result, *, extra=None, defer_save=False):
            logged.append((action, extra))

        self.storage.log_user_activity = log_user_activity
        await self.login()
        await self.login()
        self.assertTrue(logged[0][1].get("new_device"))
        self.assertNotIn("new_device", logged[1][1])

    async def test_discovery_is_an_allowlist_and_does_not_mutate_users(self):
        original = copy.deepcopy(self.storage.data)
        self.assertEqual(self.authority.discovery(), [
            {"user_id": "alice", "name": "Alice", "login_method": "pin"},
            {"user_id": "bob", "name": "Bob", "login_method": "pin"},
        ])
        self.assertEqual(original, self.storage.data)

    async def test_duplicate_display_names_do_not_merge_identity(self):
        self.storage.data["users"][1]["name"] = "Alice"
        self.assertEqual(["alice", "bob"], [row["user_id"] for row in self.authority.discovery()])

    async def test_disabled_or_expired_user_cannot_login_or_be_discovered(self):
        for field in ("enabled", "expired"):
            user = self.storage.data["users"][0]
            user[field] = field == "expired"
            with self.assertRaises(auth.ProfileAuthError):
                await self.login()
            self.assertNotIn("alice", [row["user_id"] for row in self.authority.discovery()])
            user["enabled"], user["expired"] = True, False

    async def test_pin_login_returns_bound_personal_principal_without_persisting_tokens(self):
        result = await self.login()
        principal = self.authority.require_session(result["access_token"], **self.context)
        self.assertEqual(("alice", "shared-ha", "phone-1", "personal"),
                         (principal.user_id, principal.ha_user_id, principal.device_id, principal.scope))
        private = json.dumps(self.store.saved)
        self.assertNotIn(result["access_token"].split(".")[1], private)
        self.assertNotIn(result["refresh_token"].split(".")[1], private)
        self.assertNotIn("123456", private)

    async def test_direct_command_pin_encryption_round_trip_and_tamper_rejection(self):
        canonical = b'{"action":"disarm","command_id":"command-1"}'
        server_public = x25519.X25519PublicKey.from_public_bytes(
            base64.b64decode(self.authority.command_encryption_public_key)
        )
        ephemeral = x25519.X25519PrivateKey.generate()
        shared = ephemeral.exchange(server_public)
        key = HKDF(
            algorithm=hashes.SHA256(), length=32, salt=None,
            info=b"rubise-direct-command-v1",
        ).derive(shared)
        nonce = b"0123456789ab"
        encrypted = AESGCM(key).encrypt(nonce, b"123456", canonical)
        envelope = {
            "method": "encrypted_pin", "encryption": "x25519_aesgcm_v1",
            "ephemeral_public_key": base64.b64encode(
                ephemeral.public_key().public_bytes(
                    serialization.Encoding.Raw, serialization.PublicFormat.Raw
                )
            ).decode(),
            "nonce": base64.b64encode(nonce).decode(),
            "ciphertext": base64.b64encode(encrypted).decode(),
        }
        self.assertEqual("123456", self.authority.decrypt_command_pin(envelope, canonical))
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.decrypt_command_pin(envelope, canonical + b" ")

    async def test_password_supersedes_pin_without_changing_physical_pin(self):
        before = self.storage.data["users"][0]["pin_hash"]
        await self.set_password()
        with self.assertRaises(auth.ProfileAuthError):
            await self.login()
        result = await self.login(PASSWORD)
        self.assertEqual("password", self.authority.require_session(result["access_token"], **self.context).login_method)
        self.assertEqual(before, self.storage.data["users"][0]["pin_hash"])
        self.assertTrue(constants.verify_pin("123456", before))
        self.assertNotIn("password_hash", self.storage.data["users"][0])

    async def test_owned_notification_only_profile_login_and_renewal(self):
        self.devices.record["usage_profile"] = "notification_only"
        result = await self.login()
        principal = self.authority.require_session(result["access_token"], **self.context)
        self.assertEqual("alice", principal.user_id)
        self.assertEqual("notification_only", self.devices.record["usage_profile"])
        self.assertFalse(self.authority.has_device_authority("phone-1"))
        self.devices.record["usage_profile"] = "shared_alarm_interface"
        self.assert_session_invalid(result["access_token"])

    async def test_legacy_pin_hash_and_long_existing_pin_still_verify(self):
        pin = "1" * 20
        self.storage.data["users"][0]["pin_hash"] = auth._digest(pin)
        self.assertEqual("personal", (await self.login(pin))["scope"])

    async def test_credential_cannot_login_to_someone_elses_device(self):
        with self.assertRaises(auth.ProfileAuthError):
            await self.login("654321", "bob")
        self.assertEqual("alice", self.devices.record["assigned_user_id"])

    async def test_unassigned_pending_device_gets_only_registration_scope(self):
        self.devices.record.update(assigned_user_id=None, status="pending")
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        result = await self.login()
        self.assertEqual("registration", result["scope"])
        self.assert_session_invalid(result["access_token"])
        self.assertEqual("alice", self.authority.require_session(
            result["access_token"], registration=True, **self.context).user_id)

    async def test_device_proof_is_required_and_single_use(self):
        proof = self.proof()
        await self.authority.async_login(user_id="alice", credential="123456", **proof)
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", credential="123456", **proof)
        proof = self.proof()
        proof["authorization"]["signature"] = base64.b64encode(b"invalid").decode()
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", credential="123456", **proof)

    async def test_wrong_key_cannot_use_shared_ha_account_to_impersonate_phone(self):
        challenge = self.authority.challenge(operation="login", user_id="alice", **self.context)
        wrong_key = ec.generate_private_key(ec.SECP256R1())
        signature = wrong_key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", credential="123456", **self.context,
                authorization={"challenge_id": challenge["challenge_id"],
                               "signature": base64.b64encode(signature).decode()})

    async def test_proof_expires_and_is_bound_to_operation_user_and_epoch(self):
        proof = self.proof()
        self.now += auth.CHALLENGE_TTL
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", credential="123456", **proof)
        proof = self.proof(operation="renew")
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", credential="123456", **proof)
        proof = self.proof()
        self.devices.record["security_epoch"] += 1
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", credential="123456", **proof)

    async def test_challenges_are_bounded(self):
        for _ in range(auth.MAX_CHALLENGES_PER_DEVICE + 5):
            self.proof()
        self.assertEqual(auth.MAX_CHALLENGES_PER_DEVICE, len(self.authority._challenges))
        real_binding = self.authority._binding
        counter = iter(range(10**6))

        def many_devices(*args):
            return {**real_binding(*args), "device_id": f"device-{next(counter)}"}

        with patch.object(self.authority, "_binding", many_devices):
            for _ in range(auth.MAX_CHALLENGES + 5):
                self.authority.challenge(operation="login", user_id="alice", **self.context)
        self.assertEqual(auth.MAX_CHALLENGES, len(self.authority._challenges))

    async def test_pin_login_throttle_does_not_touch_alarm_lockout_and_survives_restart(self):
        before = copy.deepcopy(self.storage.data)
        for _ in range(5):
            with self.assertRaises(auth.ProfileAuthError):
                await self.login("000000")
        await self.authority.async_load()
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_throttled"):
            await self.login()
        self.assertEqual(before, self.storage.data)
        self.now += auth.THROTTLE_WINDOW
        await self.login()

    async def test_source_throttle_bounds_successful_login_flood(self):
        for _ in range(30):
            await self.login()
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_throttled"):
            await self.login()

    async def test_sessions_survive_ha_restart_but_not_access_expiry(self):
        result = await self.login()
        await self.authority.async_load()
        self.authority.require_session(result["access_token"], **self.context)
        self.now += auth.ACCESS_TTL
        self.assert_session_invalid(result["access_token"])
        renewed = await self.authority.async_renew(result["refresh_token"], user_id="alice", **self.proof("renew"))
        self.authority.require_session(renewed["access_token"], **self.context)

    async def test_second_connection_renewal_does_not_mean_device_revocation(self):
        result = await self.login()
        main = types.SimpleNamespace(subscriptions={})
        action = types.SimpleNamespace(subscriptions={})
        self.authority.bind_connection(main, result["access_token"], **self.context)
        successor = await self.authority.async_renew(
            result["refresh_token"], user_id="alice", **self.proof("renew"))
        self.authority.bind_connection(action, successor["access_token"], **self.context)
        with self.assertRaises(auth.ProfileAuthError) as rejected:
            self.authority.require_connection(main, profile_id="server-1")
        self.assertEqual("session_invalid", rejected.exception.authority_reason)
        recovered = await self.authority.async_renew(
            result["refresh_token"], user_id="alice", **self.proof("renew"))
        self.assertEqual(successor, recovered)

    async def test_expiry_and_security_changes_have_distinct_authority_reasons(self):
        result = await self.login()
        self.now += auth.ACCESS_TTL
        with self.assertRaises(auth.ProfileAuthError) as rejected:
            self.authority.require_session(result["access_token"], **self.context)
        self.assertEqual("access_expired", rejected.exception.authority_reason)
        successor = await self.authority.async_renew(
            result["refresh_token"], user_id="alice", **self.proof("renew"))
        self.storage.data["users"][0]["enabled"] = False
        with self.assertRaises(auth.ProfileAuthError) as rejected:
            self.authority.require_session(successor["access_token"], **self.context)
        self.assertEqual("security_changed", rejected.exception.authority_reason)

    async def test_refresh_retry_returns_identical_successor_and_proof_replay_is_rejected(self):
        result = await self.login()
        first, second = self.proof("renew"), self.proof("renew")
        responses = await asyncio.gather(
            self.authority.async_renew(result["refresh_token"], user_id="alice", **first),
            self.authority.async_renew(result["refresh_token"], user_id="alice", **second),
            return_exceptions=True,
        )
        self.assertTrue(all(isinstance(row, dict) for row in responses))
        self.assertEqual(responses[0], responses[1])
        predictable = tuple(
            auth.hmac.new(result["refresh_token"].encode(),
                          b"rubise-profile-renew-v1:" + label,
                          auth.hashlib.sha256).hexdigest()
            for label in (b"session", b"access", b"refresh")
        )
        self.assertNotEqual(f"{predictable[0]}.{predictable[2]}", responses[0]["refresh_token"])
        self.assert_session_invalid(f"{predictable[0]}.{predictable[1]}")
        self.assertEqual(1, len(self.store.saved["sessions"]))
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(result["refresh_token"], user_id="alice", **first)
        await self.authority.async_load()
        recovered = await self.authority.async_renew(
            result["refresh_token"], user_id="alice", **self.proof("renew")
        )
        self.assertEqual(responses[0], recovered)
        self.assertNotIn(result["refresh_token"], json.dumps(self.store.saved))
        self.assertNotIn(recovered["refresh_token"], json.dumps(self.store.saved))
        self.now += auth.RENEWAL_RECOVERY_TTL
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(result["refresh_token"], user_id="alice",
                                             **self.proof("renew"))
        self.assert_session_invalid(result["access_token"])

    async def test_renewal_recovery_cannot_revive_revoked_or_superseded_sessions(self):
        result = await self.login()
        successor = await self.authority.async_renew(
            result["refresh_token"], user_id="alice", **self.proof("renew"))
        await self.authority.async_renew(
            successor["refresh_token"], user_id="alice", **self.proof("renew"))
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(
                result["refresh_token"], user_id="alice", **self.proof("renew"))
        await self.authority.async_invalidate_device("phone-1")
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(
                successor["refresh_token"], user_id="alice", **self.proof("renew"))

    async def test_refresh_expires_after_thirty_days_of_inactivity(self):
        result = await self.login()
        self.now += auth.REMEMBER_TTL
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(result["refresh_token"], user_id="alice", **self.proof("renew"))

    async def test_permission_and_device_changes_invalidate_access(self):
        changes = [
            (self.devices.record, "security_epoch", 2),
            (self.devices.record, "status", "revoked"),
            (self.devices.record, "status", "disabled"),
            (self.devices.record, "assigned_user_id", "bob"),
            (self.devices.record, "usage_profile", "shared_alarm_interface"),
            (self.storage.data["users"][0], "enabled", False),
            (self.storage.data["users"][0], "role", "guest"),
            (self.storage.data["users"][0], "pin_hash", constants.hash_pin("987654")),
        ]
        for record, key, value in changes:
            with self.subTest(key=key, value=value):
                result = await self.login()
                old = record[key]
                record[key] = value
                self.assert_session_invalid(result["access_token"])
                self.assertFalse(self.authority.has_device_authority("phone-1"))
                record[key] = old

    async def test_ha_context_cannot_be_changed_on_access(self):
        result = await self.login()
        for key in self.context:
            with self.subTest(key=key), self.assertRaises(auth.ProfileAuthError):
                self.authority.require_session(result["access_token"], **{**self.context, key: "different"})

    async def test_logout_revokes_access_and_remembered_login(self):
        result = await self.login()
        self.assertTrue(self.authority.has_device_authority("phone-1"))
        self.assertEqual("phone-1", await self.authority.async_logout(result["access_token"], **self.context))
        self.assertFalse(self.authority.has_device_authority("phone-1"))
        self.assert_session_invalid(result["access_token"])
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(result["refresh_token"], user_id="alice", **self.proof("renew"))

    async def test_linked_login_does_not_require_pin_but_checks_ownership(self):
        await self.authority.async_admin_link(ha_user_id="shared-ha", user_id="alice")
        result = await self.authority.async_login(user_id="alice", linked=True, **self.proof("linked_login"))
        self.assertEqual("ha_link", self.authority.require_session(result["access_token"], **self.context).login_method)
        await self.authority.async_admin_link(ha_user_id="shared-ha", user_id="bob")
        self.assert_session_invalid(result["access_token"])
        self.assertIsNone(self.authority.linked_user(profile_id="server-1", ha_user_id="shared-ha"))

    async def test_shared_terminal_role_precedes_linked_ha_profile(self):
        await self.authority.async_admin_link(ha_user_id="shared-ha", user_id="alice")
        self.devices.record.update(usage_profile="shared_alarm_interface",
                                   approved_usage_profile="shared_alarm_interface")
        self.assertIsNone(self.authority.linked_user(profile_id="server-1", ha_user_id="shared-ha"))
        terminal = self.authority.authenticate_shared_terminal(**self.proof("shared_terminal", ""))
        self.assertIsNone(terminal["user_id"])
        self.assertEqual("shared_terminal", terminal["kind"])
        with self.assertRaises(auth.ProfileAuthError):
            await self.login()

    async def test_disabled_link_does_not_block_other_profile_discovery(self):
        await self.authority.async_admin_link(ha_user_id="shared-ha", user_id="alice")
        self.storage.data["users"][0]["enabled"] = False
        self.assertIsNone(self.authority.linked_user(
            profile_id="server-1", ha_user_id="shared-ha"))
        self.assertEqual(["bob"], [row["user_id"] for row in self.authority.discovery()])

    async def test_revocation_unbinds_all_connections_when_one_delivery_fails(self):
        class Connection:
            pass

        first, second = Connection(), Connection()
        result = await self.login()
        for connection in (first, second):
            self.authority.bind_connection(connection, result["access_token"], **self.context)
        notified = []

        def revoke(connection, *, reason):
            self.assertEqual("security_changed", reason)
            with self.assertRaises(auth.ProfileAuthError):
                self.authority.require_connection(connection, profile_id="server-1")
            notified.append(connection)
            if connection is first:
                raise RuntimeError("delivery failed")

        self.devices.hass = types.SimpleNamespace(data={"home_alarm": {
            "mobile_protocol_manager": types.SimpleNamespace(revoke_profile_connection=revoke),
        }})
        await self.authority.async_invalidate_device("phone-1")
        self.assertEqual([first, second], notified)
        self.assertEqual(0, len(self.authority._connections))

    async def test_slotted_ha_connection_binds_and_cleans_up_on_disconnect(self):
        class ActiveConnection:
            __slots__ = ("subscriptions",)

            def __init__(self):
                self.subscriptions = {}

        connection = ActiveConnection()
        revoked = []
        self.devices.hass = types.SimpleNamespace(data={"home_alarm": {
            "mobile_camera_media": types.SimpleNamespace(revoke_connection=revoked.append),
        }})
        result = await self.login()
        principal = self.authority.bind_connection(
            connection, result["access_token"], **self.context
        )
        self.assertEqual("alice", principal.user_id)
        self.assertEqual(
            "alice",
            self.authority.require_connection(
                connection, profile_id="server-1"
            ).user_id,
        )
        self.assertEqual(1, len(connection.subscriptions))

        disconnect = next(iter(connection.subscriptions.values()))
        disconnect()
        self.assertEqual(0, len(self.authority._connections))
        self.assertEqual([connection], revoked)
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_connection(connection, profile_id="server-1")

    async def test_renewal_and_an_old_socket_keep_live_access_but_sign_out_ends_it(self):
        ended = []
        panel_access = types.SimpleNamespace(
            revoke_profile=lambda _profile: ended.append("panel:all"),
            revoke_connection=lambda connection: ended.append(("panel", connection)))
        self.devices.hass = types.SimpleNamespace(data={"home_alarm": {
            "mobile_camera_media": types.SimpleNamespace(
                revoke_profile=lambda _profile: ended.append("media:all"),
                revoke_connection=lambda connection: ended.append(("media", connection))),
            "mobile_protocol_manager": types.SimpleNamespace(
                _rubise_panel_access=panel_access, revoke_profile_connection=lambda *_, **__: None),
        }})
        old, current = types.SimpleNamespace(subscriptions={}), types.SimpleNamespace(subscriptions={})
        session = await self.login()
        for connection in (old, current):
            self.authority.bind_connection(connection, session["access_token"], **self.context)
        close_old = next(iter(old.subscriptions.values()))
        renewed = await self.authority.async_renew(
            session["refresh_token"], user_id="alice", **self.proof("renew"))
        self.authority.bind_connection(current, renewed["access_token"], **self.context)
        self.assertEqual([], ended)
        self.assertEqual(1, len(current.subscriptions))
        close_old()
        self.assertEqual([("media", old), ("panel", old)], ended)
        ended.clear()
        # The same socket used by someone else keeps nothing.
        self.authority._connection_binding(current)["user_id"] = "bob"
        self.authority.bind_connection(current, renewed["access_token"], **self.context)
        self.assertEqual(["media:all", "panel:all"], ended[-2:])
        ended.clear()
        await self.authority.async_invalidate_device("phone-1")
        self.assertEqual(["media:all", "panel:all"], ended)
        self.assertEqual({}, self.authority._connections)

    async def test_pin_change_during_activation_requires_fresh_login(self):
        self.devices.record["status"] = "signed_out"
        assign = self.devices.async_assign
        replacement = await asyncio.to_thread(constants.hash_pin, "987654")

        async def changed_during_save(*args, **kwargs):
            result = await assign(*args, **kwargs)
            self.storage.data["users"][0]["pin_hash"] = replacement
            return result

        self.devices.async_assign = changed_during_save
        with self.assertRaises(auth.ProfileAuthError):
            await self.login()
        self.assertFalse(self.authority.has_device_authority("phone-1"))
        await self.login(credential="987654")

    async def test_device_change_during_activation_requires_fresh_proof(self):
        self.devices.record["status"] = "signed_out"
        assign = self.devices.async_assign

        async def changed_during_save(*args, **kwargs):
            result = await assign(*args, **kwargs)
            self.devices.record["security_epoch"] += 1
            return result

        self.devices.async_assign = changed_during_save
        with self.assertRaises(auth.ProfileAuthError):
            await self.login()
        self.assertFalse(self.authority.has_device_authority("phone-1"))
        await self.login()

    async def test_revocation_during_fresh_auth_prevents_profile_mutation(self):
        result = await self.login()
        before = copy.deepcopy(self.storage.data["users"][0])
        verify = self.authority._verify_credential

        async def revoke_after_verification(*args, **kwargs):
            method = await verify(*args, **kwargs)
            self.devices.record["security_epoch"] += 1
            return method

        self.authority._verify_credential = revoke_after_verification
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_update_profile(
                result["access_token"], current_credential="123456",
                name="Changed", pin="456789", **self.context)
        self.assertEqual(before, self.storage.data["users"][0])

    async def test_approved_registered_terminal_can_bind_legacy_connection(self):
        class Connection:
            pass

        connection = Connection()
        self.devices.record.update(
            usage_profile="shared_alarm_interface",
            approved_usage_profile="shared_alarm_interface",
        )
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_required"):
            self.authority.bind_registered_shared_terminal(connection, **self.context)
        result = self.authority.bind_registered_shared_terminal(
            connection, **self.proof("shared_terminal", "")
        )
        self.assertEqual("shared_terminal", result["scope"])
        principal = self.authority.require_connection(
            connection, profile_id="server-1"
        )
        self.assertEqual("shared_terminal", principal.scope)
        self.assertEqual("", principal.user_id)

    async def test_personal_device_cannot_use_registered_terminal_compatibility(self):
        class Connection:
            pass

        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_login_required"):
            self.authority.bind_registered_shared_terminal(
                Connection(), **self.context
            )

    async def test_pending_terminal_request_is_not_approval(self):
        self.devices.record.update(usage_profile="shared_alarm_interface",
            approved_usage_profile="shared_alarm_interface", role_request={"status": "pending_approval"})
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.authenticate_shared_terminal(**self.proof("shared_terminal", ""))

    async def test_password_removal_requires_current_password_and_confirmation(self):
        await self.set_password()
        result = await self.login(PASSWORD)
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_change_password(result["access_token"],
                current_credential="123456", password=None, confirm_remove=True, **self.context)
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_change_password(result["access_token"],
                current_credential=PASSWORD, password=None, **self.context)
        await self.authority.async_change_password(result["access_token"],
            current_credential=PASSWORD, password=None, confirm_remove=True, **self.context)
        self.assert_session_invalid(result["access_token"])
        await self.login()

    async def test_reset_blocks_pin_password_and_linked_login_until_completed(self):
        await self.set_password()
        await self.authority.async_admin_link(ha_user_id="shared-ha", user_id="alice")
        session = await self.login(PASSWORD)
        reset = await self.authority.async_admin_reset("alice")
        self.assertIsNone(self.authority.linked_user(profile_id="server-1", ha_user_id="shared-ha"))
        self.assert_session_invalid(session["access_token"])
        self.assertNotIn(reset["setup_code"], json.dumps(self.store.saved))
        for credential in ("123456", PASSWORD):
            with self.assertRaises(auth.ProfileAuthError):
                await self.login(credential)
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", linked=True, **self.proof("linked_login"))
        await self.authority.async_complete_reset(user_id="alice", setup_code=reset["setup_code"],
                                                 password=PASSWORD, **self.proof("setup"))
        await self.login(PASSWORD)
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_complete_reset(user_id="alice", setup_code=reset["setup_code"],
                                                     password=PASSWORD, **self.proof("setup"))

    async def test_expired_reset_code_never_downgrades_to_pin(self):
        reset = await self.authority.async_admin_reset("alice")
        self.now += auth.RESET_TTL
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_complete_reset(user_id="alice", setup_code=reset["setup_code"],
                                                     password=PASSWORD, **self.proof("setup"))
        self.assertEqual("setup", self.authority.discovery()[0]["login_method"])

    async def test_failed_persistence_cannot_issue_a_session(self):
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.login()
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_auth_unavailable"):
            self.authority.discovery()

    async def test_restore_invalidation_discards_sessions_and_challenges(self):
        result = await self.login()
        proof = self.proof()
        await self.authority.async_invalidate_all_sessions()
        self.assert_session_invalid(result["access_token"])
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_login(user_id="alice", credential="123456", **proof)

    async def test_future_private_store_version_is_not_overwritten(self):
        self.store.saved = {"version": 999}
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_load()
        self.assertEqual({"version": 999}, self.store.saved)

    async def test_disable_then_reenable_does_not_revive_explicitly_revoked_user_session(self):
        result = await self.login()
        await self.authority.async_invalidate_user("alice")
        self.assert_session_invalid(result["access_token"])
        await self.authority.async_load()
        self.assert_session_invalid(result["access_token"])

    async def test_device_reapproval_does_not_revive_revoked_session(self):
        result = await self.login()
        await self.authority.async_invalidate_device("phone-1")
        self.assert_session_invalid(result["access_token"])

    async def test_registration_scope_cannot_change_profile_password(self):
        self.devices.record.update(assigned_user_id=None, status="pending")
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        result = await self.login()
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_registration_required"):
            await self.authority.async_change_password(result["access_token"],
                current_credential="123456", password=PASSWORD, **self.context)

    async def test_signed_out_owned_phone_reactivates_even_when_self_registration_is_disabled(self):
        self.devices.record.update(status="signed_out", assigned_user_id="alice")
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        result = await self.login()
        self.assertEqual("personal", result["scope"])
        self.assertEqual("active", self.devices.record["status"])
        self.assertEqual("alice", self.devices.record["assigned_user_id"])

    async def test_enrollment_policy_is_rechecked_under_config_lock_after_credentials(self):
        self.devices.record.update(status="pending", assigned_user_id=None)
        lock = self.storage._config_transaction_lock = asyncio.Lock()
        await lock.acquire()
        verified = asyncio.Event()
        original = self.authority._verify_credential

        async def verify(*args, **kwargs):
            result = await original(*args, **kwargs)
            verified.set()
            return result

        self.authority._verify_credential = verify
        login = asyncio.create_task(self.login())
        try:
            await asyncio.wait_for(verified.wait(), 2)
            self.storage.data["users"][0]["allow_personal_device_registration"] = False
        finally:
            lock.release()
        result = await login
        self.assertEqual("registration", result["scope"])
        self.assertEqual("pending", self.devices.record["status"])
        self.assertIsNone(self.devices.record["assigned_user_id"])

    async def test_expired_refresh_allows_credential_relogin_without_new_device_authority(self):
        first = await self.login()
        before = copy.deepcopy(self.devices.record)
        self.now = first["refresh_expires_at"] + 1
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(first["refresh_token"], user_id="alice",
                                             **self.proof(operation="renew"))
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        replacement = await self.login()
        self.assertEqual("personal", replacement["scope"])
        self.assertEqual(before, self.devices.record)
        self.authority.require_session(replacement["access_token"], **self.context)
        self.assert_session_invalid(first["access_token"])

    async def test_blocking_new_devices_preserves_existing_session_and_renewal(self):
        first = await self.login()
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        self.authority.require_session(first["access_token"], **self.context)
        renewed = await self.authority.async_renew(first["refresh_token"], user_id="alice",
                                                   **self.proof(operation="renew"))
        self.assertEqual("personal", renewed["scope"])
        self.authority.require_session(renewed["access_token"], **self.context)

    async def test_config_owned_admin_operations_do_not_deadlock_a_waiting_login(self):
        for operation in ("reset", "link", "audit"):
            with self.subTest(operation=operation):
                self.storage._config_transaction_lock = asyncio.Lock()
                verified = asyncio.Event()
                original = self.authority._verify_credential

                async def verify(*args, **kwargs):
                    result = await original(*args, **kwargs)
                    verified.set()
                    return result

                self.authority._verify_credential = verify
                login = None
                try:
                    async with auth.storage_config_transaction(self.storage):
                        login = asyncio.create_task(self.login())
                        await asyncio.wait_for(verified.wait(), 2)
                        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_auth_busy"):
                            async with asyncio.timeout(0.3):
                                if operation == "reset":
                                    await self.authority.async_admin_reset("alice")
                                elif operation == "link":
                                    await self.authority.async_admin_link(ha_user_id="shared-ha", user_id="alice")
                                else:
                                    await self.authority.async_project_config_audits()
                    result = await asyncio.wait_for(login, 2)
                    self.assertEqual("personal", result["scope"])
                    self.assertFalse(self.authority._account("alice").get("setup_required", False))
                finally:
                    self.authority._verify_credential = original
                    if login is not None and not login.done():
                        login.cancel()
                        await asyncio.gather(login, return_exceptions=True)

    async def test_pending_role_change_pauses_existing_personal_authority(self):
        result = await self.login()
        self.devices.record["role_request"] = {"status": "pending_approval"}
        self.assert_session_invalid(result["access_token"])

    async def test_setup_code_cannot_reset_different_owner_from_assigned_phone(self):
        reset = await self.authority.async_admin_reset("bob")
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_complete_reset(user_id="bob", setup_code=reset["setup_code"],
                password=PASSWORD, **self.proof("setup", "bob"))

    async def test_failed_revocation_write_stops_accepting_old_sessions(self):
        result = await self.login()
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.authority.async_invalidate_device("phone-1")
        self.assert_session_invalid(result["access_token"])

    async def test_phone_hanging_up_during_check_in_keeps_everyone_signed_in(self):
        session = await self.login()
        proof = self.proof("notification_catchup")
        writing, finish, save = asyncio.Event(), asyncio.Event(), self.store.async_save

        async def slow_save(state):
            writing.set()
            await finish.wait()
            await save(state)
        self.store.async_save = slow_save
        request = asyncio.create_task(self.authority.async_notification_catchup(
            user_id="alice", refresh_token=session["refresh_token"], **proof))
        await writing.wait()
        request.cancel()
        await asyncio.sleep(0)
        finish.set()
        with self.assertRaises(asyncio.CancelledError):
            await request
        self.assertIn("phone-1", self.store.saved["checkins"])
        self.authority.require_session(session["access_token"], **self.context)
        self.store.async_save = save
        await self.login()

    async def test_hang_up_during_revocation_still_ends_live_connections(self):
        await self.login()
        writing, finish, save = asyncio.Event(), asyncio.Event(), self.store.async_save

        async def slow_save(state):
            writing.set()
            await finish.wait()
            await save(state)
        self.store.async_save = slow_save
        with patch.object(self.authority, "_revoke_live_connections") as revoke:
            request = asyncio.create_task(self.authority.async_invalidate_device("phone-1"))
            await writing.wait()
            request.cancel()
            await asyncio.sleep(0)
            finish.set()
            with self.assertRaises(asyncio.CancelledError):
                await request
        revoke.assert_called_once_with(device_id="phone-1")

    async def recover(self):
        self.authority._recovery_task.cancel()
        with patch.object(auth, "RECOVERY_DELAYS", (0,)):
            await asyncio.wait_for(self.authority._recover(), 5)

    async def test_failed_write_recovers_from_disk_without_a_restart(self):
        session = await self.login()
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.authority.async_reconfirm_credential(
                user_id="alice", ha_user_id="ha-1", credential="wrong")
        with self.assertRaisesRegex(auth.ProfileAuthError, "profile_auth_unavailable"):
            self.authority.require_session(session["access_token"], **self.context)
        self.assertFalse(self.authority._recovery_task.done())
        self.store.fail = False
        await self.recover()
        self.authority.require_session(session["access_token"], **self.context)
        # The guess whose count could not be written is still counted.
        self.assertTrue(any(row["count"] for row in self.store.saved["attempts"].values()))
        await self.login()

    async def test_recovery_never_restores_what_a_failed_revocation_removed(self):
        session = await self.login()
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.authority.async_invalidate_device("phone-1")
        # Still on disk, because the revocation never reached it.
        self.assertTrue(self.store.saved["sessions"])
        self.store.fail = False
        await self.recover()
        self.assert_session_invalid(session["access_token"])
        self.assertEqual({}, self.store.saved["sessions"])

    async def test_recovery_after_a_failed_reset_does_not_accept_the_old_password(self):
        await self.authority.async_admin_link(ha_user_id="ha-9", user_id="alice")
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.authority.async_admin_reset("alice")
        self.store.fail = False
        await self.recover()
        with self.assertRaises(auth.ProfileAuthError):
            await self.login()
        self.assertEqual("setup", self.authority.discovery()[0]["login_method"])

    async def test_recovery_stays_closed_while_the_file_is_unreadable(self):
        await self.login()
        self.store.fail = True
        with self.assertRaises(OSError):
            await self.authority.async_invalidate_device("phone-1")
        self.store.fail = False
        for broken in (None, {"version": 999}):
            self.store.saved = broken
            with self.assertRaises(auth.ProfileAuthError):
                await self.authority.async_load(only_if_unavailable=True)
            with self.assertRaisesRegex(auth.ProfileAuthError, "profile_auth_unavailable"):
                self.authority.discovery()

    async def test_malformed_store_reload_does_not_leave_old_authority_live(self):
        result = await self.login()
        self.store.saved = {"version": 999}
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_load()
        self.assert_session_invalid(result["access_token"])


class PublicUserSerializerTests(unittest.TestCase):
    def test_production_serializer_only_returns_explicit_public_fields(self):
        tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
        function = next(node for node in tree.body if isinstance(node, ast.FunctionDef)
                        and node.name == "_sanitize_user_for_api")
        namespace = {}
        exec(compile(ast.Module(body=[function], type_ignores=[]), str(ROOT / "api.py"), "exec"), namespace)
        storage = types.SimpleNamespace(temporary_access_public_payload=lambda user: {"status": "unlimited"})
        user = {
            "id": "alice", "name": "Alice", "role": "user", "enabled": True,
            "pin_hash": "private-pin", "pin": "123456", "password_hash": "private-password",
            "refresh_token": "private-refresh", "future_private_field": "private-future",
            "rfid_tags": [{"id": "tag", "uid": "private-rfid", "label": "Door"}],
            "fingerprints": [{"id": "fp", "biometric_data": "private-biometric"}],
        }
        result = namespace["_sanitize_user_for_api"](storage, user)
        self.assertEqual({"id", "name", "role", "enabled", "pin_configured",
                          "temporary_access", "absence", "rfid_tags", "fingerprints"}, set(result))
        self.assertNotIn("private-", json.dumps(result))
        self.assertNotIn("123456", json.dumps(result))
        self.assertTrue(result["pin_configured"])


if __name__ == "__main__":
    unittest.main()
