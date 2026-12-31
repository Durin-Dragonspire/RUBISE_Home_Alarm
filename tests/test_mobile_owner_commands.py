"""Owner fallback exercises real encryption, profile auth and command admission."""
from __future__ import annotations

import asyncio
import base64
import copy
import json
import sys
import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import patch

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec, x25519
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from tests import test_mobile_protocol as mobile
from tests.test_profile_auth import auth, constants, Store

# The protocol fixture substitutes const; share the real authority/error type.
sys.modules[f"{mobile.protocol_module.__package__}.profile_auth"] = auth


class OwnerCommandTests(unittest.IsolatedAsyncioTestCase):
    asyncSetUp = mobile.MobileProtocolTests.asyncSetUp

    async def asyncTearDown(self):
        await self.protocol.async_teardown()

    async def prepare(self, credential="123456"):
        self.key = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(self.key.public_key().public_bytes(
            serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode()
        for purpose in ("identity", "device_anchor"):
            await self.devices.async_store_key("profile-1", "ha-user-1", purpose=purpose,
                algorithm="ES256_DER", public_key=public, hardware_backed=True,
                authentication_required=False)
        self.storage.data["users"][0]["pin_hash"] = constants.hash_pin("123456")
        self.authority = auth.ProfileAuthAuthority(self.storage, self.devices, Store())
        await self.authority.async_load()
        self.hass.data["home_alarm"]["profile_auth"] = self.authority
        context = dict(profile_id="profile-1", ha_user_id="ha-user-1", installation_id="install-1")
        challenge = self.authority.challenge(operation="login", user_id="alice", **context)
        signature = self.key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        await self.authority.async_login(user_id="alice", credential="123456", **context,
            authorization={"challenge_id": challenge["challenge_id"], "signature": base64.b64encode(signature).decode()})
        self.alarm.alarm_state = "armed_home"
        self.service = mobile.reliable_module.service_for(self.protocol)
        return self.message(credential)

    def message(self, credential, **changes):
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = dict(schema_version=1, delivery_schema="rubise_direct_command_v2",
            origin="app", authority_mode="owner_credential", key_policy_version=1,
            alarm_revision=self.protocol._revision,
            action="disarm", command_id="owner-command-0001", receipt_token="owner-receipt-token-0001",
            profile_id="profile-1", installation_id="install-1",
            security_epoch=record["security_epoch"], server_generation=self.devices.server_generation,
            created_at=now.isoformat(), expires_at=(now + timedelta(seconds=30)).isoformat())
        message.update(changes)
        canonical = mobile.reliable_module.canonical_direct_command(message)
        ephemeral = x25519.X25519PrivateKey.generate()
        shared = ephemeral.exchange(x25519.X25519PublicKey.from_public_bytes(
            base64.b64decode(self.authority.command_encryption_public_key)))
        key = HKDF(algorithm=hashes.SHA256(), length=32, salt=None,
            info=b"rubise-owner-command-v1").derive(shared)
        nonce = b"012345678901"
        message["authorization"] = dict(method="owner_credential", key_purpose="identity",
            encryption="x25519_aesgcm_v1", nonce=base64.b64encode(nonce).decode(),
            ephemeral_public_key=base64.b64encode(ephemeral.public_key().public_bytes(
                serialization.Encoding.Raw, serialization.PublicFormat.Raw)).decode(),
            ciphertext=base64.b64encode(AESGCM(key).encrypt(nonce, credential.encode(), canonical)).decode())
        proof = mobile.reliable_module.owner_command_proof(canonical, message["authorization"])
        message["authorization"]["signature"] = base64.b64encode(
            self.key.sign(proof, ec.ECDSA(hashes.SHA256())),
        ).decode()
        return message

    async def test_without_action_key_disarm_commits_once_and_persists_no_credential(self):
        message = await self.prepare()
        self.assertTrue(self.service.capabilities()["owner_credential_v1"])
        first = await self.service.submit(message)
        second = await self.service.submit(message)
        self.assertEqual(first["status"], "completed")
        self.assertEqual(first, second)
        self.assertEqual(len(self.alarm.executions), 1)
        persisted = json.dumps(self.command_store.shared["values"])
        self.assertNotIn("123456", persisted)
        self.assertNotIn("ciphertext", persisted)

    def restart_journal(self):
        reliable = mobile.reliable_module
        self.protocol._reliable_command_stores.clear()
        self.service = self.protocol._reliable_command_service = (
            reliable.ReliableCommandService(self.protocol))

    def same_shard_ids(self, count):
        number = self.service._shard_number
        wanted = number("owner-command-0001")
        return [name for name in (f"command-{i:06d}" for i in range(2000))
                if number(name) == wanted][:count]

    async def disarm(self, command_id):
        self.alarm.alarm_state = "armed_home"
        return await self.service.submit(self.message("123456", command_id=command_id))

    async def test_power_cut_between_receipt_and_index_keeps_the_app_working(self):
        first = await self.prepare()
        await self.service.submit(first)
        torn_id, next_id = self.same_shard_ids(2)
        torn = self.message("123456", command_id=torn_id)
        real, off = self.service._save_payload, []

        async def cut(key, payload, operation):
            if operation == "mobile_direct_command_archive_indexed":
                off.append(True)
            if off:
                raise mobile.protocol_module.MobileProtocolError("power lost")
            await real(key, payload, operation)
        self.alarm.alarm_state = "armed_home"
        with patch.object(self.service, "_save_payload", cut):
            with self.assertRaisesRegex(Exception, "power lost"):
                await self.service.submit(torn)
        self.assertEqual(2, len(self.alarm.executions))

        self.restart_journal()
        await self.protocol.async_setup()
        self.assertEqual({}, self.service._quarantined())
        # Both receipts survive, so neither command can run again.
        self.alarm.alarm_state = "armed_home"
        for message in (first, torn):
            self.assertEqual("completed", (await self.service.submit(message))["status"])
        self.assertEqual(2, len(self.alarm.executions))
        self.assertEqual("completed", (await self.disarm(next_id))["status"])
        # The rebuilt index is durable.
        self.restart_journal()
        await self.service.async_initialize()
        self.assertIsNotNone(await self.service._find_row(torn_id))
        self.assertEqual({}, self.service._quarantined())

    async def test_unreadable_receipts_are_set_aside_without_allowing_a_replay(self):
        reliable = mobile.reliable_module
        first = await self.prepare()
        await self.service.submit(first)
        partition = self.service._partition(first)
        key = self.service._shard_store_key(partition)
        values = self.command_store.shared["values"]
        values[key]["commands"]["owner-command-0001"]["status"] = "rejected"
        broken = copy.deepcopy(values[key])
        before_restart, fresh_id = self.same_shard_ids(2)
        # Sent before the restart, but this phone never got an answer.
        unanswered = self.message("123456", command_id=before_restart)

        self.restart_journal()
        await self.protocol.async_setup()
        self.alarm.alarm_state = "armed_home"
        for message in (first, unanswered):
            with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
                await self.service.submit(message)
        self.assertEqual(1, len(self.alarm.executions))
        self.assertEqual(broken, values[key])
        # New commands in the same shard are accepted once the clock moves on.
        self.service._started_at -= timedelta(seconds=reliable.DIRECT_COMMAND_CLOCK_SKEW_SECONDS + 1)
        fresh = self.message("123456", command_id=fresh_id)
        for _ in range(2):
            self.assertEqual("completed", (await self.service.submit(fresh))["status"])
        self.assertEqual(2, len(self.alarm.executions))
        # The new file is used after another restart, and the bad one is not.
        self.restart_journal()
        await self.service.async_initialize()
        self.assertIsNotNone(await self.service._find_row(fresh_id))
        self.assertEqual({partition: [key]}, self.service._quarantined())
        # Both leave with ordinary retention.
        later = datetime.now(timezone.utc) + timedelta(days=9)
        with patch.object(reliable, "_utcnow", return_value=later):
            await self.service.async_maintenance(force=True)
        self.assertEqual({}, self.service._quarantined())

    async def test_receipts_lost_while_running_still_prevent_a_second_run(self):
        first = await self.prepare()
        await self.service.submit(first)
        key = self.service._shard_store_key(self.service._partition(first))
        self.command_store.shared["values"][key]["commands"] = "broken"
        self.service._shard_cache.clear()
        self.alarm.alarm_state = "armed_home"
        self.assertEqual("completed", (await self.service.submit(first))["status"])
        self.assertEqual(1, len(self.alarm.executions))

    async def test_owner_disarm_reaches_the_real_alarm_transition_engine(self):
        message = await self.prepare()
        from tests.test_companion_action_authorization import CompanionActionAuthorizationTests
        fixture = CompanionActionAuthorizationTests().fixture()
        fixture.storage.data["users"] = copy.deepcopy(self.storage.data["users"])
        self.hass.data["home_alarm"]["alarm_entity"] = fixture.alarm
        result = await self.service.submit(message)
        self.assertEqual("completed", result["status"])
        self.assertEqual("disarmed", fixture.alarm._state)

    async def test_wrong_owner_credential_does_not_reserve_or_execute(self):
        message = await self.prepare("654321")
        with self.assertRaises(Exception):
            await self.service.submit(message)
        self.assertEqual([], self.alarm.executions)
        self.assertIsNone(await self.service._find_row(message["command_id"]))

    async def test_identity_signature_and_aead_are_both_required(self):
        message = await self.prepare()
        bad = copy.deepcopy(message)
        bad["authorization"]["signature"] = base64.b64encode(b"wrong signature").decode()
        with self.assertRaisesRegex(Exception, "invalid_action_signature"):
            await self.service.submit(bad)
        bad = copy.deepcopy(message)
        bad["authorization"]["ciphertext"] = message["authorization"]["ciphertext"][:-4] + "AAAA"
        proof = mobile.reliable_module.owner_command_proof(
            mobile.reliable_module.canonical_direct_command(bad), bad["authorization"],
        )
        bad["authorization"]["signature"] = base64.b64encode(
            self.key.sign(proof, ec.ECDSA(hashes.SHA256())),
        ).decode()
        with self.assertRaisesRegex(Exception, "invalid_owner_credential"):
            await self.service.submit(bad)
        self.assertEqual([], self.alarm.executions)

    async def test_changed_device_key_during_credential_verification_rejects_admission(self):
        message = await self.prepare()
        original = self.authority.async_verify_command_owner
        async def changed(*args, **kwargs):
            result = await original(*args, **kwargs)
            device = self.devices.data["devices"][args[0]["device_id"]]
            device["identity_key"]["public_key"] = "replacement"
            return result
        self.authority.async_verify_command_owner = changed
        with self.assertRaisesRegex(Exception, "action_key_changed"):
            await self.service.submit(message)
        self.assertEqual([], self.alarm.executions)

    async def test_revoked_device_and_unencrypted_pin_cannot_bypass_owner_checks(self):
        message = await self.prepare()
        message["authorization"] = {"method": "pin", "pin": "123456"}
        with self.assertRaisesRegex(Exception, "authorization_method_not_allowed"):
            await self.service.submit(message)
        message = self.message("123456")
        self.devices.data["devices"][self.devices.get_by_profile("profile-1")["device_id"]]["status"] = "revoked"
        with self.assertRaisesRegex(Exception, "device_not_active"):
            await self.service.submit(message)
        self.assertEqual([], self.alarm.executions)

    async def test_command_mutation_cannot_reuse_credential(self):
        message = await self.prepare()
        message["action"] = "arm_away"
        with self.assertRaisesRegex(Exception, "invalid_action_signature"):
            await self.service.submit(message)
        self.assertEqual([], self.alarm.executions)

    async def test_captured_identity_signature_cannot_charge_a_different_credential(self):
        original = await self.prepare()
        fields = {key: value for key, value in original.items() if key != "authorization"}
        substituted = self.message("654321", **fields)
        substituted["authorization"]["signature"] = original["authorization"]["signature"]
        before = copy.deepcopy(self.authority._store.saved)
        with self.assertRaisesRegex(Exception, "invalid_action_signature"):
            await self.service.submit(substituted)
        self.assertEqual(before, self.authority._store.saved)
        self.assertEqual([], self.alarm.executions)

    async def test_expired_owner_command_cannot_charge_login_attempts(self):
        await self.prepare()
        now = datetime.now(timezone.utc)
        expired = self.message("654321", created_at=(now - timedelta(seconds=40)).isoformat(),
                               expires_at=(now - timedelta(seconds=10)).isoformat())
        before = copy.deepcopy(self.authority._store.saved)
        with self.assertRaisesRegex(Exception, "command_expired"):
            await self.service.submit(expired)
        self.assertEqual(before, self.authority._store.saved)
        self.assertEqual([], self.alarm.executions)

    async def test_matching_durable_receipt_remains_replayable_after_deadline(self):
        message = await self.prepare()
        first = await self.service.submit(message)
        with patch.object(mobile.reliable_module, "_utcnow", return_value=datetime.now(timezone.utc) + timedelta(minutes=1)):
            second = await self.service.submit(message)
        self.assertEqual(first, second)
        self.assertEqual(1, len(self.alarm.executions))

    async def test_failed_envelope_replay_charges_once_even_after_reopening_authority(self):
        message = await self.prepare("654321")
        with self.assertRaisesRegex(Exception, "profile_authentication_failed"):
            await self.service.submit(message)
        before = copy.deepcopy(self.authority._store.saved)
        await self.authority.async_load()
        for _ in range(6):
            with self.assertRaisesRegex(Exception, "owner_command_already_attempted"):
                await self.service.submit(message)
        self.assertEqual(before, self.authority._store.saved)
        self.assertEqual(1, next(value["count"] for key, value in before["attempts"].items()
                                 if key.startswith("own-user:")))

    async def test_distinct_wrong_owner_attempts_still_lock_out(self):
        await self.prepare()
        for index in range(6):
            message = self.message("654321", command_id=f"owner-failed-command-{index}")
            with self.assertRaisesRegex(Exception, "profile_login_throttled" if index == 5 else "profile_authentication_failed"):
                await self.service.submit(message)
        bucket = next(value for key, value in self.authority._store.saved["attempts"].items() if key.startswith("own-user:"))
        self.assertEqual(5, bucket["count"])
        self.assertTrue(bucket["locked"])

    async def test_verified_owner_command_can_retry_a_failed_reservation(self):
        message = await self.prepare()
        await self.service.async_initialize()
        self.command_store.failure = OSError("mock command store unavailable")
        with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
            await self.service.submit(message)
        self.assertEqual([], self.alarm.executions)
        self.command_store.failure = None
        await self.authority.async_load()
        result = await self.service.submit(message)
        self.assertEqual("completed", result["status"])
        self.assertEqual(1, len(self.alarm.executions))

    async def test_verified_reservation_retry_cannot_reuse_withdrawn_authority(self):
        message = await self.prepare()
        await self.service.async_initialize()
        self.command_store.failure = OSError("mock command store unavailable")
        with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
            await self.service.submit(message)
        self.command_store.failure = None
        await self.authority.async_load()
        authority_state = copy.deepcopy(self.authority._state)
        record = self.devices.get_by_profile("profile-1")
        device = self.devices.data["devices"][record["device_id"]]
        device_state = copy.deepcopy(device)
        user = self.storage.data["users"][0]
        user_state = copy.deepcopy(user)
        for change in ("logout", "revocation", "owner", "credential", "key", "expiry"):
            with self.subTest(change=change):
                await self.authority._commit(copy.deepcopy(authority_state))
                await self.authority.async_load()
                device.clear()
                device.update(copy.deepcopy(device_state))
                user.clear()
                user.update(copy.deepcopy(user_state))
                if change == "logout":
                    state = copy.deepcopy(self.authority._state)
                    state["sessions"].clear()
                    await self.authority._commit(state)
                elif change == "revocation":
                    device["status"] = "revoked"
                elif change == "owner":
                    device["assigned_user_id"] = "bob"
                elif change == "credential":
                    self.storage.data["users"][0]["pin_hash"] = constants.hash_pin("654321")
                elif change == "key":
                    device["identity_key"]["public_key"] = "replacement"
                if change == "expiry":
                    with patch.object(mobile.reliable_module, "_utcnow", return_value=datetime.now(timezone.utc) + timedelta(minutes=1)):
                        with self.assertRaisesRegex(Exception, "command_expired"):
                            await self.service.submit(message)
                else:
                    with self.assertRaises(Exception):
                        await self.service.submit(message)
                self.assertEqual([], self.alarm.executions)

    async def test_expiry_after_receipt_lookup_does_not_charge_attempt(self):
        message = await self.prepare()
        original = self.service._find_row
        async def delayed(*args, **kwargs):
            value = await original(*args, **kwargs)
            await asyncio.sleep(0.08)
            return value
        self.service._find_row = delayed
        message = self.message("654321", expires_at=(datetime.now(timezone.utc) + timedelta(seconds=0.04)).isoformat())
        before = copy.deepcopy(self.authority._store.saved)
        with self.assertRaisesRegex(Exception, "command_expired"):
            await self.service.submit(message)
        self.assertEqual(before, self.authority._store.saved)

    async def test_profile_lock_wait_ends_at_deadline_without_charging(self):
        await self.prepare()
        message = self.message("654321", expires_at=(datetime.now(timezone.utc) + timedelta(seconds=0.08)).isoformat())
        before = copy.deepcopy(self.authority._store.saved)
        await self.authority._lock.acquire()
        try:
            with self.assertRaisesRegex(Exception, "command_expired"):
                await asyncio.wait_for(self.service.submit(message), 0.5)
        finally:
            self.authority._lock.release()
        self.assertEqual(before, self.authority._store.saved)
        self.assertFalse(self.protocol._command_lock.locked())

    async def test_noncanonical_notification_origin_cannot_skip_grant(self):
        await self.prepare()
        message = self.message("123456", origin="notification", notification_action_id="RUBISE_SEC_missing",
            notification_delivery_id="missing-delivery", notification_semantic_kind="disarm")
        message["origin"] += " "
        before = copy.deepcopy(self.authority._store.saved)
        with self.assertRaisesRegex(Exception, "noncanonical_command"):
            await self.service.submit(message)
        self.assertEqual(before, self.authority._store.saved)
        self.assertEqual([], self.alarm.executions)

    async def test_owner_arming_is_revision_bound_but_disarm_remains_available(self):
        await self.prepare()
        arm = self.message("123456", action="arm_away", alarm_revision=0)
        self.protocol._revision = 10
        with self.assertRaisesRegex(Exception, "stale_alarm_revision"):
            await self.service.submit(arm)
        disarm = self.message("123456", alarm_revision=0, command_id="owner-disarm-stale-view")
        result = await self.service.submit(disarm)
        self.assertEqual("completed", result["status"])

    async def test_sealed_websocket_transport_uses_same_durable_owner_checks(self):
        sealed = await self.prepare()
        outer = {key: sealed[key] for key in (
            "schema_version", "command_id", "profile_id", "server_generation", "action", "created_at")}
        outer.update(idempotency_key="ws-owner-request", alarm_revision=0,
                     arguments={"sealed_owner_command": sealed})
        first = await self.protocol.async_command(outer, "ha-user-1")
        second = await self.protocol.async_command(outer, "ha-user-1")
        self.assertEqual(first["status"], "completed")
        self.assertEqual(first, second)
        self.assertEqual(len(self.alarm.executions), 1)
        outer["action"] = "arm_away"
        with self.assertRaisesRegex(Exception, "authorization_method_not_allowed"):
            await self.protocol.async_command(outer, "ha-user-1")

    async def test_queued_owner_command_rechecks_password_epoch(self):
        message = await self.prepare()
        waiting, release = asyncio.Event(), asyncio.Event()
        original = self.alarm.async_execute_authenticated_action
        async def delayed(*args, **kwargs):
            waiting.set()
            await release.wait()
            return await original(*args, **kwargs)
        self.alarm.async_execute_authenticated_action = delayed
        task = asyncio.create_task(self.service.submit(message))
        await asyncio.wait_for(waiting.wait(), 2)
        self.authority._state["accounts"].setdefault("alice", {})["epoch"] = 99
        release.set()
        result = await asyncio.wait_for(task, 2)
        self.assertEqual(result["status"], "rejected")
        self.assertEqual([], self.alarm.executions)
