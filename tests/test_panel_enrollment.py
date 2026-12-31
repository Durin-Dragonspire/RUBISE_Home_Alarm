"""An Alarm Panel is set up with an administrator's PIN, never a person's sign-in."""
from __future__ import annotations

import base64
import copy
import unittest

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from tests import test_profile_auth_service_paths as paths

PIN = "9876"


class PanelEnrollmentTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.fixture = paths.ProfileServicePathsTests()
        await self.fixture.asyncSetUp()
        self.storage, self.devices = self.fixture.storage, self.fixture.devices
        self.authority, self.connection = self.fixture.authority, self.fixture.connection
        self.storage.data["users"].append(
            {"id": "admin", "name": "Admin", "role": "admin", "enabled": True})
        self.failed, self.locked, self.audits = 0, False, []
        storage = self.storage
        storage.get_lockout_state = lambda: {"locked": self.locked}
        storage.find_user_by_id = lambda user_id: next(
            (row for row in storage.data["users"] if row["id"] == user_id), None)
        storage.find_authorized_admin_by_pin = lambda pin: (
            storage.find_user_by_id("admin")
            if pin == PIN and storage.find_user_by_id("admin").get("enabled") else None)
        storage.append_config_audit = lambda **row: self.audits.append(row)

        async def failed():
            self.failed += 1
            return False, 0

        async def succeeded(user):
            return None
        storage.record_failed_attempt = failed
        storage.record_successful_auth = succeeded
        self.hass = self.fixture.hass
        self.hass.bus.async_fire = lambda *args: None
        self.record = self.devices.data["devices"][self.fixture.device_id]
        self.record["mobile_setup_completed_at"] = 1.0

    def pending(self):
        self.record.update(assigned_user_id=None, status="pending", mobile_setup_required=True)
        self.record.pop("mobile_setup_completed_at", None)

    async def enroll(self, credential=PIN, *, authorization=None, method="admin_pin", connection=None):
        return await self.fixture.call("panel_enroll", {
            "schema_version": 1, "profile_id": "profile-1", "installation_id": "install-1",
            "method": method, "credential": credential,
            "authorization": authorization or self.fixture.proof("panel_enroll", ""),
        }, connection=connection)

    def assert_panel(self):
        self.assertEqual("active", self.record["status"])
        self.assertEqual("shared_alarm_interface", self.record["usage_profile"])
        self.assertEqual("shared_alarm_interface", self.record["approved_usage_profile"])
        self.assertIsNone(self.record["assigned_user_id"])
        principal = self.authority.require_connection(self.connection, profile_id="profile-1")
        self.assertEqual(("shared_terminal", ""), (principal.scope, principal.user_id))

    async def test_new_device_becomes_a_panel_without_a_person(self):
        self.pending()
        result = await self.enroll()
        self.assertEqual(("result", 7), result[:2])
        self.assertEqual("shared_terminal", result[2]["scope"])
        self.assert_panel()
        row = self.audits[-1]
        self.assertEqual("panel_enrolled", row["action"])
        self.assertEqual("admin", row["actor"]["user_id"])
        self.assertNotIn(PIN, repr(self.audits))

    async def test_a_phone_in_use_switches_in_one_step_and_its_session_ends(self):
        login = await self.fixture.login()
        token = login[2]["access_token"]
        self.record.update(sos_button={"enabled": True}, widget_action_key={"x": 1},
                           notification_action_key={"x": 1}, role_boundary_signed_out=True)
        epoch = self.record["security_epoch"]
        other = paths.Connection()
        self.authority.bind_connection(other, token, **self.fixture.context)
        self.assertEqual("result", (await self.enroll())[0])
        self.assert_panel()
        self.assertGreater(self.record["security_epoch"], epoch)
        for key in ("sos_button", "widget_action_key", "notification_action_key",
                    "role_boundary_signed_out", "role_transition_requested"):
            self.assertNotIn(key, self.record)
        with self.assertRaises(paths.auth.ProfileAuthError):
            self.authority.require_session(token, **self.fixture.context)
        with self.assertRaises(paths.auth.ProfileAuthError):
            self.authority.require_connection(other, profile_id="profile-1")
        self.assertEqual({}, self.authority._ready()["sessions"])

    async def test_a_signed_out_panel_comes_back(self):
        self.record.update(assigned_user_id=None, status="signed_out",
                           usage_profile="shared_alarm_interface", role_boundary_signed_out=True)
        offer = (await self.fixture.call("register_pending_device", self.fixture.metadata))[2]
        self.assertEqual(8, offer["profile_password_min_length"])
        self.assertEqual({"methods": ["admin_pin"], "admin_password_accepted": True, "ask": True,
                          "suggested_role": "shared_alarm_interface"}, offer["panel_enrollment"])
        self.assertEqual("result", (await self.enroll())[0])
        self.assert_panel()

    def admin_password(self, password):
        self.authority._state["accounts"]["admin"] = {"password_hash": paths.auth.hash_password(password)}

    async def test_an_administrators_app_password_sets_the_panel_up(self):
        self.pending()
        self.admin_password("my pass 1")
        self.assertEqual("invalid_credential", (await self.enroll("my pass 2"))[2])
        self.assertEqual(0, self.failed)
        self.assertEqual("result", (await self.enroll("my pass 1"))[0])
        self.assert_panel()
        self.assertEqual("admin", self.audits[-1]["actor"]["user_id"])
        self.assertNotIn("my pass 1", repr(self.audits))

    async def test_password_guesses_are_throttled(self):
        self.pending()
        self.admin_password("my pass 1")
        codes = [(await self.enroll("my pass 2"))[2] for _ in range(6)]
        self.assertEqual(["invalid_credential"] * 5 + ["profile_login_throttled"], codes)
        self.assertEqual("profile_login_throttled", (await self.enroll("my pass 1"))[2])
        self.assertEqual("pending", self.record["status"])

    async def test_wrong_pin_changes_nothing_and_counts_as_a_failed_attempt(self):
        self.pending()
        before = copy.deepcopy(self.record)
        for credential in ("1111", "letters", ""):
            self.assertEqual("invalid_credential", (await self.enroll(credential))[2])
        self.assertEqual(before, self.record)
        self.assertEqual(1, self.failed)
        # A disabled administrator's PIN is simply wrong.
        self.storage.find_user_by_id("admin")["enabled"] = False
        self.assertEqual("invalid_credential", (await self.enroll())[2])
        self.assertEqual(before, self.record)

    async def test_guesses_are_throttled_and_a_locked_keypad_refuses(self):
        self.pending()
        codes = [(await self.enroll("1111"))[2] for _ in range(6)]
        self.assertEqual("profile_login_throttled", codes[-1])
        self.assertEqual("profile_login_throttled", (await self.enroll())[2])
        self.locked = True
        self.assertEqual("pin_locked", (await self.enroll())[2])
        self.assertEqual("pending", self.record["status"])

    async def test_config_lock_replaces_the_admin_pin(self):
        self.pending()
        self.storage.lock_methods = ["password"]
        self.assertEqual("config_lock_password_required", (await self.enroll())[2])
        self.assertEqual("invalid_credential",
                         (await self.enroll("nope", method="config_lock_password"))[2])
        self.assertEqual("result",
                         (await self.enroll("panel secret", method="config_lock_password"))[0])
        self.assertEqual(("password", "mobile_alarm_panel_setup_access"), self.storage.lock_checks[-1])
        self.assert_panel()

    async def test_config_lock_that_takes_the_admin_pin_takes_the_app_password(self):
        self.pending()
        self.admin_password("my pass 1")
        self.storage.lock_methods = ["admin_pin"]
        self.assertEqual("invalid_credential", (await self.enroll("my pass 2"))[2])
        self.assertEqual("result", (await self.enroll("my pass 1"))[0])
        self.assertEqual(("admin_pin", "mobile_alarm_panel_setup_access"), self.storage.lock_checks[-1])
        self.assert_panel()

    async def test_a_password_changed_while_the_lock_is_saved_opens_nothing(self):
        self.pending()
        self.admin_password("my pass 1")
        self.storage.lock_methods = ["admin_pin"]
        succeeded = self.authority.async_step_up_succeeded

        async def racing(user_id):
            await succeeded(user_id)
            self.authority._state["accounts"]["admin"]["epoch"] = 9
        self.authority.async_step_up_succeeded = racing
        self.assertEqual("invalid_credential", (await self.enroll("my pass 1"))[2])
        self.assertEqual("pending", self.record["status"])

    async def test_proof_is_single_use_and_only_for_this_purpose(self):
        self.pending()
        proof = self.fixture.proof("panel_enroll", "")
        self.assertEqual("error", (await self.enroll("1111", authorization=proof))[0])
        self.assertEqual("profile_authentication_failed",
                         (await self.enroll(authorization=proof))[2])
        self.assertEqual("profile_authentication_failed",
                         (await self.enroll(authorization=self.fixture.proof("shared_terminal", "")))[2])
        self.assertEqual("pending", self.record["status"])

    async def test_a_change_during_the_pin_check_is_refused(self):
        self.pending()

        async def racing(user):
            self.record["security_epoch"] += 1
        self.storage.record_successful_auth = racing
        self.assertEqual("profile_authentication_failed", (await self.enroll())[2])
        self.assertEqual("pending", self.record["status"])

    async def test_a_failed_save_leaves_the_phone_as_it_was(self):
        await self.fixture.login()
        before = copy.deepcopy(self.record)

        async def broken(**kwargs):
            raise OSError("disk full")
        save, self.storage.save = self.storage.save, broken
        self.assertEqual("panel_enrollment_failed", (await self.enroll())[2])
        self.storage.save = save
        self.assertEqual(before, self.devices.data["devices"][self.fixture.device_id])
        self.assertEqual("personal", self.authority.require_connection(
            self.connection, profile_id="profile-1").scope)

    async def test_disabled_and_removed_devices_are_refused(self):
        proof = self.fixture.proof("panel_enroll", "")
        for status, code in (("disabled", "device_disabled"), ("revoked", "device_revoked")):
            self.record["status"] = status
            self.assertEqual(code, (await self.enroll(authorization=proof))[2])

    async def test_sign_in_uses_the_chosen_type_only_while_activating(self):
        self.pending()

        async def login(role):
            return await self.fixture.call("profile_login", {
                "schema_version": 1, "profile_id": "profile-1", "installation_id": "install-1",
                "user_id": "alice", "credential": "123456", "requested_role": role,
                "authorization": self.fixture.proof()})
        self.assertEqual("result", (await login("notification_only"))[0])
        self.assertEqual("notification_only", self.record["usage_profile"])
        self.assertEqual("result", (await login("personal"))[0])
        self.assertEqual("notification_only", self.record["usage_profile"])
        with self.assertRaises(paths.vol.Invalid):
            await login("shared_alarm_interface")

    async def test_removed_panel_is_added_again_with_the_admin_pin(self):
        await self.reenroll("revoked", replace=False)

    async def test_reinstalled_panel_is_replaced_with_the_admin_pin(self):
        await self.reenroll("active", replace=True)

    async def reenroll(self, status, *, replace):
        self.record.update(assigned_user_id=None, status=status, usage_profile="shared_alarm_interface",
                           approved_usage_profile="shared_alarm_interface")
        key = ec.generate_private_key(ec.SECP256R1())
        public = {"algorithm": "ES256_DER", "hardware_backed": False, "authentication_required": False,
                  "public_key": base64.b64encode(key.public_key().public_bytes(
                      serialization.Encoding.DER,
                      serialization.PublicFormat.SubjectPublicKeyInfo)).decode()}

        async def send(operation, payload, authorization=None):
            return await self.fixture.call("mobile_reenrollment", {
                "schema_version": 1, "request_id": "again", "operation": operation, "payload": payload,
                **({"authorization": authorization} if authorization else {})})

        async def signed(operation, payload):
            challenge = (await send("challenge", {"operation": operation, "payload": payload}))[2]
            return await send(operation, payload, {
                "challenge_id": challenge["challenge_id"],
                "signature": base64.b64encode(key.sign(
                    base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))).decode()})

        if replace:
            refused = await self.fixture.call("register_pending_device", {
                **self.fixture.metadata, "profile_id": "profile-2"})
            self.assertEqual("installation_replacement_required", refused[2])
        begun = await send("begin", {
            "profile_id": "profile-2", "installation_id": "install-1", "platform": "android",
            "app_version": "2", "device_name": "Hall tablet", "ha_registration_id": "webhook-2",
            "key": public, "identity_key": public, **({"replace_active": True} if replace else {})})
        self.assertEqual("result", begun[0], begun)
        self.assertEqual({"methods": ["admin_pin"], "admin_password_accepted": True, "panel_only": replace,
                          "suggested_role": "shared_alarm_interface"}, begun[2]["panel_enrollment"])
        if replace:
            # No person can take over a tablet that is still a panel.
            self.assertEqual("installation_already_registered", (await signed(
                "authenticate", {"user_id": "alice", "credential": "123456"}))[2])
        self.assertEqual("invalid_credential", (await signed(
            "enroll_panel", {"method": "admin_pin", "credential": "1111"}))[2])
        self.assertIsNone(self.devices.get_by_profile("profile-2"))
        done = await signed("enroll_panel", {"method": "admin_pin", "credential": PIN})
        self.assertEqual("result", done[0], done)
        added = self.devices.get_by_profile("profile-2")
        target_id = self.devices.data["devices"][added["device_id"]]["native_target_id"]
        target = self.storage.data["notifications"]["devices"][target_id]
        self.assertEqual((added["device_id"], "active", False), (
            target["rubise_mobile_device_id"], target["lifecycle_state"],
            target["delivery_preference_configured"]))
        self.assertEqual(("committed", "profile-2", None),
                         tuple(done[2][item] for item in ("status", "profile_id", "session")))
        panel = self.devices.get_by_profile("profile-2")
        self.assertEqual(("active", "shared_alarm_interface", None),
                         (panel["status"], panel["usage_profile"], panel["assigned_user_id"]))
        self.assertEqual("revoked", self.record["status"])
        # A lost answer can be asked for again without a second panel.
        count = len(self.devices.data["devices"])
        again = await signed("enroll_panel", {"method": "admin_pin", "credential": PIN})
        self.assertEqual(done[2], again[2])
        self.assertEqual(count, len(self.devices.data["devices"]))


if __name__ == "__main__":
    unittest.main()
