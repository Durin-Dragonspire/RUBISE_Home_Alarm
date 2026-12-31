"""Exercise production WS schemas, handlers, device manager and profile authority."""
from __future__ import annotations

import ast
import asyncio
import base64
import importlib
import logging
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path

import voluptuous as vol
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

if "test_mobile_protocol" in sys.modules:
    runtime = sys.modules["test_mobile_protocol"]
else:
    from tests import test_mobile_protocol as runtime

if "test_profile_auth" in sys.modules:
    credentials = sys.modules["test_profile_auth"]
else:
    from tests import test_profile_auth as credentials


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
package = runtime.device_module.__package__
constants = importlib.import_module(f"{package}.const")
for name in ("hash_pin", "verify_pin", "is_valid_user_pin", "is_password_shaped", "PASSWORD_MIN_LENGTH"):
    setattr(constants, name, getattr(credentials.constants, name))
auth = importlib.import_module(f"{package}.profile_auth")
if f"{package}.config_lock" not in sys.modules:
    # The real module needs Home Assistant's HTTP stack; it has its own tests.
    config_lock = types.ModuleType(f"{package}.config_lock")
    config_lock.config_lock_methods = lambda storage: list(getattr(storage, "lock_methods", []))
    config_lock.config_lock_policy_digest = lambda storage: "policy"

    async def _authorize_config_lock(storage, secret, requested_method, action_id, *, find_admin_by_password=None):
        storage.lock_checks = [*getattr(storage, "lock_checks", []), (requested_method, action_id)]
        if find_admin_by_password is not None:
            admin = await find_admin_by_password(secret)
            return {"ok": admin is not None, "admin_user": admin}
        return ({"ok": True, "admin_user": None} if secret == "panel secret"
                else {"ok": False, "error": "invalid_config_lock_secret"})
    config_lock.async_authorize_config_lock_secret = _authorize_config_lock
    sys.modules[config_lock.__name__] = config_lock


def _command(schema):
    def decorate(function):
        function.input_schema = vol.Schema({vol.Required("id"): int, **schema})
        return function
    return decorate


def _handlers():
    names = {
        "_manager", "_devices", "_storage", "_profile_auth", "_raw_ha_user_id",
        "_ha_user_id", "_send_safe_error", "_check_schema", "_profile_context",
        "websocket_register_pending_device", "websocket_profile_discovery",
        "websocket_profile_login", "websocket_profile_renew", "websocket_profile_logout",
        "websocket_mobile_session_start", "websocket_profile_password",
        "websocket_profile_current", "websocket_mobile_role_state",
        "websocket_register_mobile_key",
        "websocket_mobile_reenrollment", "websocket_mobile_location_activation",
        "websocket_panel_enroll", "_panel_admin_check", "_panel_enrollment_offer",
        "_recipes_errors", "_phone_departure_errors",
    }
    tree = ast.parse((ROOT / "mobile_api.py").read_text(encoding="utf-8"))
    body = [
        node for node in tree.body
        if (isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) and node.name in names)
        or (isinstance(node, ast.Assign) and any(
            isinstance(target, ast.Name) and target.id == "_PROFILE_CONTEXT_SCHEMA"
            for target in node.targets))
    ]
    namespace = {
        "__package__": package, "__name__": f"{package}.mobile_api_paths",
        "vol": vol, "DOMAIN": "home_alarm", "PASSWORD_MIN_LENGTH": constants.PASSWORD_MIN_LENGTH, "PROTOCOL_VERSION": 1,
        "MobileDeviceError": runtime.device_module.MobileDeviceError,
        "MobileProtocolError": runtime.protocol_module.MobileProtocolError,
        "datetime": datetime,
        "timezone": timezone,
        "_LOGGER": logging.getLogger(__name__),
        "_schedule_native_target_reconciliation": lambda hass: None,
        "websocket_api": types.SimpleNamespace(
            websocket_command=_command, async_response=lambda function: function),
    }
    exec(compile(ast.Module(body=body, type_ignores=[]), str(ROOT / "mobile_api.py"), "exec"),
         namespace)
    return namespace


HANDLERS = _handlers()


class Connection:
    # Mirrors Home Assistant's slotted, non-weak-referenceable
    # websocket_api.ActiveConnection.
    __slots__ = ("user", "subscriptions", "messages", "error_messages")

    def __init__(self):
        self.user = types.SimpleNamespace(id="ha-user-1")
        self.subscriptions = {}
        self.messages = []
        self.error_messages = []

    def send_result(self, message_id, result):
        self.messages.append(("result", message_id, result))

    def send_error(self, message_id, code, message):
        self.messages.append(("error", message_id, code))
        self.error_messages.append(message)

    def send_event(self, message_id, event):
        self.messages.append(("event", message_id, event))


class ProfileServicePathsTests(unittest.IsolatedAsyncioTestCase):
    async def test_reenrollment_ws_stages_without_operational_authority_and_uses_ha_context(self):
        self.devices._set_status_in_memory(self.device_id, "revoked")
        key = {"algorithm": "ES256_DER", "public_key": base64.b64encode(self.key.public_key().public_bytes(
            serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)).decode(),
            "hardware_backed": False, "authentication_required": False}
        message = {"schema_version": 1, "request_id": "ws-request", "operation": "begin", "payload": {
            "profile_id": "new-profile", "installation_id": "install-1", "platform": "android",
            "app_version": "1", "device_name": "Same name", "ha_registration_id": "webhook",
            "key": key, "identity_key": key}}
        response = await self.call("mobile_reenrollment", message)
        self.assertEqual("result", response[0])
        self.assertIsNone(self.devices.get_by_profile("new-profile"))
        self.assertEqual("ha-user-1", self.authority.reenrollment._requests()["ws-request"]["ha_user_id"])
        with self.assertRaises(vol.Invalid):
            await self.call("mobile_reenrollment", {**message, "ha_user_id": "spoofed"})

    async def asyncSetUp(self):
        fixture = runtime.MobileProtocolTests()
        await fixture.asyncSetUp()
        self.hass, self.devices = fixture.hass, fixture.devices
        self.storage, self.protocol = fixture.storage, fixture.protocol
        self.storage.data["users"][0]["pin_hash"] = await asyncio.to_thread(
            credentials.constants.hash_pin, "123456")
        self.key = ec.generate_private_key(ec.SECP256R1())
        record = self.devices.data["devices"][self.devices.get_by_profile("profile-1")["device_id"]]
        record["device_anchor_key"] = {
            "algorithm": "ES256_DER",
            "public_key": base64.b64encode(self.key.public_key().public_bytes(
                serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo
            )).decode(),
        }
        self.device_id = record["device_id"]
        self.authority = auth.ProfileAuthAuthority(self.storage, self.devices, credentials.Store())
        await self.authority.async_load()
        self.hass.data["home_alarm"].update(
            profile_auth=self.authority, storage=self.storage,
            mobile_device_manager=self.devices, mobile_protocol_manager=self.protocol)
        self.connection = Connection()
        self.context = dict(profile_id="profile-1", ha_user_id="ha-user-1",
                            installation_id="install-1")
        self.metadata = dict(schema_version=1, profile_id="profile-1",
                             installation_id="install-1", platform="android",
                             app_version="1.0.0", device_name="Phone")

    def proof(self, operation="login", user_id="alice"):
        challenge = self.authority.challenge(**self.context, operation=operation, user_id=user_id)
        signature = self.key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        return {"challenge_id": challenge["challenge_id"],
                "signature": base64.b64encode(signature).decode()}

    async def call(self, name, fields, *, connection=None):
        handler = HANDLERS[f"websocket_{name}"]
        command = name.removeprefix("mobile_")
        msg = handler.input_schema({
            "id": 7, "type": f"home_alarm/mobile/{command}", **fields})
        target = connection or self.connection
        await handler(self.hass, target, msg)
        return target.messages[-1]

    async def login(self):
        return await self.call("profile_login", {
            "schema_version": 1, "profile_id": "profile-1", "installation_id": "install-1",
            "user_id": "alice", "credential": "123456", "authorization": self.proof(),
        })

    async def test_throttled_error_carries_only_the_wait_in_its_message(self):
        class Throttled(Exception):
            code = "profile_login_throttled"
            retry_after = 300

        class Plain(Exception):
            code = "profile_authentication_failed"

        connection = Connection()
        HANDLERS["_send_safe_error"](connection, 7, Throttled())
        HANDLERS["_send_safe_error"](connection, 8, Plain())
        self.assertEqual(
            ["RUBISE mobile request failed; retry_after=300", "RUBISE mobile request failed"],
            connection.error_messages,
        )

    async def test_prelogin_registration_is_minimal_and_cannot_retarget(self):
        before = self.devices.get_by_profile("profile-1")
        result = await self.call("register_pending_device", {
            **self.metadata, "ha_registration_id": "attacker-selected"})
        self.assertEqual("result", result[0])
        self.assertEqual({"device_id", "profile_id", "installation_id", "panel_enrollment",
                          "profile_password_min_length"}, set(result[2]))
        # A phone someone already uses is never asked what it is for.
        self.assertEqual({"methods": ["admin_pin"], "admin_password_accepted": True,
                          "ask": False, "suggested_role": None},
                         result[2]["panel_enrollment"])
        self.assertEqual(before, self.devices.get_by_profile("profile-1"))
        denied = await self.call("profile_current", {"schema_version": 1, "profile_id": "profile-1"})
        self.assertEqual(("error", 7, "profile_login_required"), denied)

    async def test_clean_pin_enrollment_bootstrap_renew_and_disconnect(self):
        record = self.devices.data["devices"][self.device_id]
        record.update(
            assigned_user_id=None,
            status="pending",
            mobile_setup_required=True,
        )
        initial_device_count = len(self.devices.data["devices"])
        initial_target_id = record.get("native_target_id")
        initial_target_count = len(
            self.storage.data.get("notifications", {}).get("devices", {})
        )

        login = await self.login()
        self.assertEqual("result", login[0])
        self.assertEqual("personal", login[2]["scope"])
        self.assertEqual("alice", login[2]["user_id"])

        enrolled = self.devices.get_by_profile("profile-1")
        self.assertEqual("active", enrolled["status"])
        self.assertEqual("alice", enrolled["assigned_user_id"])
        self.assertEqual(self.device_id, enrolled["device_id"])
        self.assertEqual(initial_target_id, enrolled.get("native_target_id"))
        self.assertEqual(initial_device_count, len(self.devices.data["devices"]))
        self.assertEqual(
            initial_target_count,
            len(self.storage.data.get("notifications", {}).get("devices", {})),
        )

        current = await self.call(
            "profile_current",
            {"schema_version": 1, "profile_id": "profile-1"},
        )
        self.assertEqual("result", current[0])
        self.assertEqual("alice", current[2]["user_id"])
        self.assertEqual("personal", current[2]["scope"])
        self.assertEqual("pin", current[2]["login_method"])

        started = await self.call(
            "mobile_session_start",
            {**self.metadata, "app_protocol_versions": [1]},
        )
        self.assertEqual("result", started[0])
        self.assertEqual(self.device_id, started[2]["registration"]["device_id"])
        self.assertIn("snapshot", started[2])

        renewed = await self.call(
            "profile_renew",
            {
                "schema_version": 1,
                "profile_id": "profile-1",
                "installation_id": "install-1",
                "user_id": "alice",
                "refresh_token": login[2]["refresh_token"],
                "authorization": self.proof("renew"),
            },
        )
        self.assertEqual("result", renewed[0])
        self.assertEqual("personal", renewed[2]["scope"])
        self.assertNotEqual(login[2]["access_token"], renewed[2]["access_token"])
        self.assertEqual(
            "alice",
            self.authority.require_connection(
                self.connection, profile_id="profile-1"
            ).user_id,
        )

        cleanup = next(
            callback
            for key, callback in self.connection.subscriptions.items()
            if not isinstance(key, int)
        )
        cleanup()
        disconnected = await self.call(
            "profile_current",
            {"schema_version": 1, "profile_id": "profile-1"},
        )
        self.assertEqual(("error", 7, "profile_login_required"), disconnected)
        self.assertEqual(initial_device_count, len(self.devices.data["devices"]))

    async def test_wrong_pin_keeps_registration_pending_and_retryable(self):
        record = self.devices.data["devices"][self.device_id]
        record.update(assigned_user_id=None, status="pending")
        failed = await self.call(
            "profile_login",
            {
                "schema_version": 1,
                "profile_id": "profile-1",
                "installation_id": "install-1",
                "user_id": "alice",
                "credential": "000000",
                "authorization": self.proof(),
            },
        )
        self.assertEqual(("error", 7, "profile_authentication_failed"), failed)
        pending = self.devices.get_by_profile("profile-1")
        self.assertEqual("pending", pending["status"])
        self.assertIsNone(pending["assigned_user_id"])
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_connection(
                self.connection, profile_id="profile-1"
            )

        retry = await self.login()
        self.assertEqual("result", retry[0])
        self.assertEqual("personal", retry[2]["scope"])
        self.assertEqual("alice", self.devices.get_by_profile("profile-1")["assigned_user_id"])

    async def test_lost_login_response_retry_does_not_duplicate_authority(self):
        record = self.devices.data["devices"][self.device_id]
        record.update(assigned_user_id=None, status="pending")
        initial_devices = len(self.devices.data["devices"])
        initial_targets = len(
            self.storage.data.get("notifications", {}).get("devices", {})
        )

        first = await self.login()
        self.assertEqual("result", first[0])
        replacement = Connection()
        second = await self.call(
            "profile_login",
            {
                "schema_version": 1,
                "profile_id": "profile-1",
                "installation_id": "install-1",
                "user_id": "alice",
                "credential": "123456",
                "authorization": self.proof(),
            },
            connection=replacement,
        )
        self.assertEqual("result", second[0])
        self.assertEqual("personal", second[2]["scope"])
        self.assertNotEqual(first[2]["access_token"], second[2]["access_token"])
        self.assertEqual(initial_devices, len(self.devices.data["devices"]))
        self.assertEqual(
            initial_targets,
            len(self.storage.data.get("notifications", {}).get("devices", {})),
        )
        with self.assertRaises(auth.ProfileAuthError):
            self.authority.require_connection(
                self.connection, profile_id="profile-1"
            )
        self.assertEqual(
            "alice",
            self.authority.require_connection(
                replacement, profile_id="profile-1"
            ).user_id,
        )

    async def test_terminal_session_start_requires_key_proof_even_on_shared_ha(self):
        await self.devices.async_assign(self.device_id, assigned_user_id=None,
                                         usage_profile="shared_alarm_interface")
        fields = {**self.metadata, "app_protocol_versions": [1]}
        denied = await self.call("mobile_session_start", fields)
        self.assertEqual(("error", 7, "app_upgrade_required"), denied)
        accepted = await self.call("mobile_session_start", {
            **fields, "terminal_authorization": self.proof("shared_terminal", "")})
        self.assertEqual("result", accepted[0])
        self.assertIn("snapshot", accepted[2])
        self.assertEqual("shared_terminal", self.authority.require_connection(
            self.connection, profile_id="profile-1").scope)

    async def test_password_change_preserves_registration_and_reauthenticates(self):
        key = ec.generate_private_key(ec.SECP256R1())
        request = {
            "schema_version": 1, "profile_id": "profile-1", "purpose": "identity",
            "algorithm": "ES256_DER", "hardware_backed": False,
            "authentication_required": False,
            "public_key": base64.b64encode(key.public_key().public_bytes(
                serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)).decode(),
        }
        await self.protocol.async_register_key(request, "ha-user-1")
        self.assertEqual("result", (await self.login())[0])
        changed = await self.call("profile_password", {
            "schema_version": 1, "profile_id": "profile-1", "installation_id": "install-1",
            "current_credential": "123456", "password": credentials.PASSWORD})
        self.assertEqual("result", changed[0])
        self.assertFalse(self.authority.has_device_authority(self.device_id))
        await self.protocol.async_register_key(request, "ha-user-1")
        relogin = await self.call("profile_login", {
            "schema_version": 1, "profile_id": "profile-1", "installation_id": "install-1",
            "user_id": "alice", "credential": credentials.PASSWORD, "authorization": self.proof()})
        self.assertEqual("personal", relogin[2]["scope"])

    async def test_widget_rotation_revokes_only_widget_authority(self):
        self.assertEqual("result", (await self.login())[0])
        epoch = self.devices.get_by_profile("profile-1")["security_epoch"]
        for purpose in ("action", "recovery"):
            handler = HANDLERS["websocket_register_mobile_key"]
            msg = handler.input_schema({
                "id": 7, "type": "home_alarm/mobile/register_key",
                "schema_version": 1, "profile_id": "profile-1", "purpose": purpose,
                "algorithm": "ES256_DER", "public_key": "K" * 80,
                "hardware_backed": True, "authentication_required": True,
            })
            await handler(self.hass, self.connection, msg)
            self.assertEqual(("result", 7, {"device_id": self.device_id}),
                             self.connection.messages[-1])
            self.authority.require_connection(self.connection, profile_id="profile-1")
        widget = dict(
            algorithm="ES256_DER", public_key="W" * 80, hardware_backed=True,
            protection_class="device_unlocked", allowed_actions=["arm_home"],
            handle_hash="a" * 64,
        )
        await self.devices.async_store_widget_key("profile-1", "ha-user-1", **widget)
        await self.devices.async_store_widget_key(
            "profile-1", "ha-user-1", **{
                **widget, "key_class": "widget_confirmed_action",
                "protection_class": "user_presence", "authentication_required": True,
            })
        self.authority.require_connection(self.connection, profile_id="profile-1")
        self.assertEqual(epoch, self.devices.get_by_profile("profile-1")["security_epoch"])
        widget_epoch = self.devices.get_by_profile("profile-1")["widget_security_epoch"]
        await self.devices.async_store_widget_key(
            "profile-1", "ha-user-1", **{**widget, "public_key": "N" * 80})
        current = self.devices.get_by_profile("profile-1")
        self.assertTrue(self.authority.has_device_authority(self.device_id))
        self.assertEqual(epoch, current["security_epoch"])
        self.assertGreater(current["widget_security_epoch"], widget_epoch)
        self.authority.require_connection(self.connection, profile_id="profile-1")

    async def test_secondary_action_policies_do_not_log_out_profile(self):
        self.assertEqual("result", (await self.login())[0])
        before = self.devices.get_by_profile("profile-1")
        epoch = before["security_epoch"]
        policy_revision = before.get("device_policy_revision", epoch)

        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="trusted_action",
            algorithm="ES256_DER", public_key="T" * 80,
            hardware_backed=True, authentication_required=False,
        )
        trusted = self.devices.get_by_profile("profile-1")
        self.assertEqual(epoch, trusted["security_epoch"])
        self.assertGreater(trusted["device_policy_revision"], policy_revision)
        self.authority.require_connection(self.connection, profile_id="profile-1")

        await self.devices.async_disable_trusted_actions(
            "profile-1", "ha-user-1"
        )
        disabled = self.devices.get_by_profile("profile-1")
        self.assertEqual(epoch, disabled["security_epoch"])
        self.assertGreater(
            disabled["device_policy_revision"],
            trusted["device_policy_revision"],
        )
        self.authority.require_connection(self.connection, profile_id="profile-1")

    async def test_login_cleans_orphan_widget_key_without_invalidating_itself(self):
        record = self.devices.data["devices"][self.device_id]
        epoch = int(record["security_epoch"])
        record.update(
            widget_action_key={"public_key": "orphan"},
            widget_handle_hash="a" * 64,
            widget_security_epoch=epoch,
        )

        login = await self.login()

        self.assertEqual("result", login[0])
        current = self.devices.get_by_profile("profile-1")
        self.assertEqual(epoch, current["security_epoch"])
        self.assertNotIn("widget_action_key", record)
        self.assertNotIn("widget_handle_hash", record)
        self.authority.require_connection(self.connection, profile_id="profile-1")

    async def test_approved_registration_requires_fresh_auth_then_reaches_personal_scope(self):
        record = self.devices.data["devices"][self.device_id]
        record.update(assigned_user_id=None, status="pending")
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        pending = await self.login()
        self.assertEqual("registration", pending[2]["scope"])
        await self.devices.async_assign(self.device_id, assigned_user_id="alice", usage_profile="personal")
        stale = await self.call("mobile_role_state", {"schema_version": 1, "profile_id": "profile-1"})
        self.assertEqual(("error", 7, "profile_session_invalid"), stale)
        self.assertEqual("personal", (await self.login())[2]["scope"])

    async def test_pending_profile_can_logout_and_revoke_remembered_session(self):
        record = self.devices.data["devices"][self.device_id]
        record.update(assigned_user_id=None, status="pending")
        self.storage.data["users"][0]["allow_personal_device_registration"] = False
        pending = await self.login()
        self.assertEqual("registration", pending[2]["scope"])
        denied = await self.call("profile_current", {
            "schema_version": 1, "profile_id": "profile-1",
        })
        self.assertEqual(("error", 7, "profile_registration_required"), denied)
        result = await self.call("profile_logout", {
            "schema_version": 1, "profile_id": "profile-1",
            "installation_id": "install-1",
        })
        self.assertEqual("result", result[0])
        self.assertEqual("signed_out", result[2]["status"])
        with self.assertRaises(auth.ProfileAuthError):
            await self.authority.async_renew(
                pending[2]["refresh_token"], user_id="alice",
                **self.context, authorization=self.proof("renew"))


if __name__ == "__main__":
    unittest.main()
