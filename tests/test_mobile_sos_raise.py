"""The phone SOS button: hidden by default and enforced by the server."""

from __future__ import annotations

import base64
import copy
import sys
import types
import unittest

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from tests.test_mobile_protocol import (
    _Alarm,
    _CommandStore,
    _Connection,
    _Hass,
    _NotificationManager,
    _Storage,
    device_module,
    protocol_module,
)


def _sos_module():
    package = protocol_module.__name__.rsplit(".", 1)[0]
    __import__(f"{package}.mobile_sos_raise")
    return sys.modules[f"{package}.mobile_sos_raise"]


def _public(private) -> str:
    return base64.b64encode(
        private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
    ).decode("ascii")


class _SosAlarm(_Alarm):
    def __init__(self, user):
        super().__init__(user)
        self.raised = []
        self.accept = True

    async def _trigger_sos(
        self, trigger_type, trigger_source, behavior, initiated_by=None,
        execution_guard=None,
    ):
        if execution_guard and execution_guard():
            return False
        if not self.accept:
            return False
        self.raised.append((trigger_type, copy.deepcopy(trigger_source), behavior, initiated_by))
        self._storage.sos_runtime.update(sos_active=True, sos_incident_id="sos_1")
        return True


class MobileSosRaiseTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.storage = _Storage()
        self.storage.sos_config.update(enabled=True, sos_behavior="loud_panic")
        self.alarm = _SosAlarm(self.storage.data["users"][0])
        self.alarm._storage = self.storage
        self.hass = _Hass(self.alarm)
        self.devices = device_module.MobileDeviceManager(self.hass, self.storage)
        pending = await self.devices.async_register_pending(
            profile_id="profile-1", ha_user_id="ha-user-1", installation_id="install-1",
            platform="android", app_version="1.0.0", device_name="Alice phone",
            ha_registration_id="webhook-registration-1",
        )
        self.device_id = pending["device_id"]
        await self.devices.async_assign(
            self.device_id, assigned_user_id="alice", usage_profile="personal",
        )
        self.protocol = protocol_module.MobileProtocolManager(
            self.hass, self.storage, self.devices,
        )
        store = _CommandStore()
        self.protocol._reliable_command_store = store
        self.protocol._reliable_command_store_factory = store.clone_for
        self.hass.data["home_alarm"]["notification_manager"] = _NotificationManager()
        self.authority = {"allowed": True}
        self.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(
            has_device_authority=lambda _device_id: self.authority["allowed"],
            require_connection=lambda _connection, *, profile_id: True,
        )
        self.identity = ec.generate_private_key(ec.SECP256R1())
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity", algorithm="ES256_DER",
            public_key=_public(self.identity), hardware_backed=True,
            authentication_required=False,
        )
        self.module = _sos_module()
        self.service = self.module.service_for(self.protocol)
        self.counter = 0

    async def _grant(self):
        await self.devices.async_admin_manage(
            action="sos_button_on", device_ids=[self.device_id], confirmed=True,
        )

    def _policy(self) -> dict:
        record = self.devices.get_by_profile("profile-1")
        return self.protocol._snapshot(record)["device_policy"]

    def _challenge(self) -> dict:
        return self.service.challenge(
            {"schema_version": 1, "profile_id": "profile-1"}, "ha-user-1",
        )

    def _message(self, challenge, *, key=None, command_id=None) -> dict:
        self.counter += 1
        key = key or self.identity
        canonical = base64.b64decode(challenge["challenge"])
        identifier = command_id or f"sos-command-{self.counter}"
        return {
            "schema_version": 1,
            "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "command_id": identifier,
            "idempotency_key": f"idem-{identifier}",
            "authorization": {
                "method": "signature",
                "challenge_id": challenge["challenge_id"],
                "signature": base64.b64encode(
                    key.sign(canonical, ec.ECDSA(hashes.SHA256()))
                ).decode("ascii"),
            },
        }

    async def _raise(self, **kwargs) -> dict:
        return await self.service.async_raise(
            self._message(self._challenge(), **kwargs), "ha-user-1",
        )

    async def test_default_phone_has_no_button_and_no_write(self):
        record = self.devices.get_by_profile("profile-1")
        self.assertNotIn("sos_button", record)
        self.assertNotIn("sos_button_visible", self._policy())
        saves = self.storage.save_count
        self.protocol._snapshot(record)
        self.assertEqual(saves, self.storage.save_count)
        self.assertNotIn("sos_button", self.devices.data["devices"][self.device_id])

    async def test_server_refuses_a_phone_without_the_setting(self):
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "action_not_available"):
            self._challenge()
        # A modified app holding a real challenge from before a removal.
        await self._grant()
        challenge = self._challenge()
        await self.devices.async_admin_manage(
            action="sos_button_off", device_ids=[self.device_id],
        )
        result = await self.service.async_raise(self._message(challenge), "ha-user-1")
        self.assertEqual(("rejected", "action_not_available"), (result["status"], result["reason"]))
        self.assertEqual([], self.alarm.raised)

    async def test_only_an_explicit_confirmed_grant_turns_it_on(self):
        with self.assertRaises(device_module.MobileDeviceError):
            await self.devices.async_admin_manage(
                action="sos_button_on", device_ids=[self.device_id],
            )
        await self._grant()
        self.assertIs(True, self._policy()["sos_button_visible"])
        row = next(item for item in self.devices.panel_catalog()
                   if item["mobile_device_id"] == self.device_id)
        self.assertIs(True, row["sos_button_enabled"])
        self.assertIs(True, row["sos_button_eligible"])

    async def test_shared_panels_cannot_get_the_button(self):
        await self.devices.async_assign(
            self.device_id, assigned_user_id=None, usage_profile="shared_alarm_interface",
        )
        with self.assertRaisesRegex(device_module.MobileDeviceError, "sos_button_personal_only"):
            await self._grant()
        row = next(item for item in self.devices.panel_catalog()
                   if item["mobile_device_id"] == self.device_id)
        self.assertIs(False, row["sos_button_eligible"])

    async def test_grant_ends_when_the_phone_changes_hands(self):
        await self._grant()
        self.storage.data["users"].append(
            {"id": "bob", "name": "Bob", "role": "user", "enabled": True})
        await self.devices.async_assign(
            self.device_id, assigned_user_id="bob", usage_profile="personal",
        )
        self.assertNotIn("sos_button_visible", self._policy())
        self.assertNotIn("sos_button", self.devices.data["devices"][self.device_id])

    async def test_revoking_the_phone_removes_the_grant(self):
        await self._grant()
        await self.devices.async_admin_manage(
            action="revoke", device_ids=[self.device_id], confirmed=True,
        )
        self.assertNotIn("sos_button", self.devices.data["devices"][self.device_id])

    async def test_disabling_sos_removes_the_button_and_refuses_the_command(self):
        await self._grant()
        challenge = self._challenge()
        self.storage.sos_config["enabled"] = False
        self.assertNotIn("sos_button_visible", self._policy())
        result = await self.service.async_raise(self._message(challenge), "ha-user-1")
        self.assertEqual("rejected", result["status"])
        self.assertEqual([], self.alarm.raised)

    async def test_config_change_pushes_the_button_state_to_a_live_phone(self):
        await self._grant()
        connection = _Connection()
        self.protocol.subscribe(connection, 5, "profile-1", "ha-user-1")
        self.storage.sos_config["enabled"] = False
        self.protocol._handle_config_update(types.SimpleNamespace(data={"domains": ["sos"]}))
        snapshots = [event for _, event in connection.events if event.get("event_type") == "snapshot"]
        self.assertEqual(1, len(snapshots))
        self.assertNotIn("sos_button_visible", snapshots[0]["snapshot"]["device_policy"])

    async def test_raises_a_normal_sos_and_grants_nothing_else(self):
        await self._grant()
        before = self.protocol._snapshot(self.devices.get_by_profile("profile-1"))["supported_actions"]
        result = await self._raise()
        self.assertEqual("completed", result["status"])
        trigger_type, source, behavior, initiated_by = self.alarm.raised[0]
        self.assertEqual(("mobile_button", "loud_panic", "mobile_button"),
                         (trigger_type, behavior, initiated_by))
        self.assertEqual("sos", source["profile"])
        self.assertEqual([], self.alarm.executions)
        self.assertEqual([], self.alarm.sos_controls)
        after = self.protocol._snapshot(self.devices.get_by_profile("profile-1"))["supported_actions"]
        self.assertEqual(before, after)
        self.assertNotIn(self.module.SOS_RAISE_ACTION, protocol_module.MOBILE_ACTIONS)

    async def test_it_never_selects_a_duress_behavior(self):
        await self._grant()
        for configured in ("silent_duress", "silent_disarm", "nonsense", None):
            with self.subTest(configured=configured):
                self.storage.sos_config["sos_behavior"] = configured
                self.storage.sos_runtime["sos_active"] = False
                self.service._last_raised.clear()
                self.alarm.raised.clear()
                self.assertEqual("completed", (await self._raise())["status"])
                _type, source, behavior, _by = self.alarm.raised[0]
                self.assertEqual("incident_only" if configured else "loud_panic", behavior)
                self.assertEqual("sos", source["profile"])

    async def test_result_never_mentions_duress_while_one_is_active(self):
        await self._grant()
        self.storage.sos_runtime.update(
            sos_active=True, sos_incident_id="sos_d", sos_profile="duress",
            sos_behavior="silent_duress",
        )
        self.assertIs(True, self._policy()["sos_button_visible"])
        result = await self._raise()
        self.assertEqual("completed", result["status"])
        self.assertNotIn("duress", repr(result).lower())
        self.assertNotIn("duress", repr(self._policy()).lower())
        self.assertEqual(1, len(self.alarm.raised))

    async def test_challenge_is_one_use_and_retry_is_idempotent(self):
        await self._grant()
        challenge = self._challenge()
        message = self._message(challenge)
        first = await self.service.async_raise(message, "ha-user-1")
        replay = await self.service.async_raise(message, "ha-user-1")
        self.assertEqual(first, replay)
        self.assertEqual(1, len(self.alarm.raised))
        reused = self._message(challenge)
        result = await self.service.async_raise(reused, "ha-user-1")
        self.assertEqual(("rejected", "action_challenge_expired"), (result["status"], result["reason"]))

    async def test_conflicting_idempotency_key_is_refused(self):
        await self._grant()
        message = self._message(self._challenge())
        await self.service.async_raise(message, "ha-user-1")
        other = self._message(self._challenge())
        other["idempotency_key"] = message["idempotency_key"]
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "idempotency_conflict"):
            await self.service.async_raise(other, "ha-user-1")

    async def test_forged_or_wrong_key_signature_is_refused(self):
        await self._grant()
        action_key = ec.generate_private_key(ec.SECP256R1())
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="action", algorithm="ES256_DER",
            public_key=_public(action_key), hardware_backed=True,
            authentication_required=True,
        )
        for key in (ec.generate_private_key(ec.SECP256R1()), action_key):
            result = await self._raise(key=key)
            self.assertEqual(("rejected", "invalid_action_signature"), (result["status"], result["reason"]))
        self.assertEqual([], self.alarm.raised)

    async def test_lost_device_authority_is_refused(self):
        await self._grant()
        challenge = self._challenge()
        self.authority["allowed"] = False
        self.assertNotIn("sos_button_visible", self._policy())
        result = await self.service.async_raise(self._message(challenge), "ha-user-1")
        self.assertEqual("rejected", result["status"])
        self.assertEqual([], self.alarm.raised)

    async def test_normal_command_paths_cannot_carry_the_action(self):
        await self._grant()
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "unsupported_action"):
            self.protocol.action_challenge(
                "profile-1", "ha-user-1", self.module.SOS_RAISE_ACTION, self.protocol._revision,
            )
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "unsupported_action"):
            await self.protocol.async_command({
                "schema_version": 1, "command_id": "c", "idempotency_key": "i",
                "profile_id": "profile-1", "server_generation": self.devices.server_generation,
                "alarm_revision": self.protocol._revision, "action": self.module.SOS_RAISE_ACTION,
                "authorization": {"method": "signature"},
            }, "ha-user-1")
        self.assertEqual([], self.alarm.raised)

    async def test_a_sos_challenge_cannot_authorize_a_disarm(self):
        await self._grant()
        challenge = self._challenge()
        reason = protocol_module.authority_for(self.devices).verify(
            record=self.devices.get_by_profile("profile-1"), ha_user_id="ha-user-1",
            server_generation=self.devices.server_generation,
            alarm_revision=self.protocol._revision, action="disarm",
            authorization=self._message(challenge)["authorization"],
        )
        self.assertEqual("action_challenge_expired", reason)

    async def test_rate_limit_never_blocks_a_first_sos(self):
        await self._grant()
        self.assertEqual("completed", (await self._raise())["status"])
        # While it is active a repeat is honest but does not alert again.
        self.assertEqual("completed", (await self._raise())["status"])
        self.assertEqual(1, len(self.alarm.raised))
        # Cleared, then a new genuine emergency inside the window.
        self.storage.sos_runtime["sos_active"] = False
        self.assertEqual("completed", (await self._raise())["status"])
        self.assertEqual(2, len(self.alarm.raised))

    async def test_a_different_phone_is_not_limited_by_the_first(self):
        await self._grant()
        await self._raise()
        self.service._last_raised["another-device"] = self.service._last_raised.pop(self.device_id)
        self.assertEqual("completed", (await self._raise())["status"])
        self.assertEqual(2, len(self.alarm.raised))

    async def test_refused_by_the_alarm_is_reported_as_failed(self):
        await self._grant()
        self.alarm.accept = False
        result = await self._raise()
        self.assertEqual(("rejected", "action_rejected"), (result["status"], result["reason"]))

    async def test_unknown_fields_cannot_choose_a_behavior(self):
        await self._grant()
        message = self._message(self._challenge())
        message["behavior"] = "silent_duress"
        message["profile"] = "duress"
        await self.service.async_raise(message, "ha-user-1")
        self.assertEqual("loud_panic", self.alarm.raised[0][2])
        self.assertEqual("sos", self.alarm.raised[0][1]["profile"])


if __name__ == "__main__":
    unittest.main()
