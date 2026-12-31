"""Cross-transport authorization races at the real alarm commit boundary."""

import asyncio
import base64
import copy
import hashlib
import types
import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import AsyncMock, Mock, patch

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from tests import test_companion_action_authorization as companion_tests
from tests.test_credential_identity_completion import credential_manager_module
from tests.test_mobile_protocol import (
    _CommandStore,
    device_module,
    protocol_module,
    reliable_module,
)


class SecureActionBoundaryTests(unittest.IsolatedAsyncioTestCase):
    async def fixture(self):
        f = companion_tests.CompanionActionAuthorizationTests().fixture()
        f.storage.data["modes"] = {"armed_home": {"enabled": True, "exit_delay": 0}}
        f.devices = device_module.MobileDeviceManager(f.hass, f.storage)
        pending = await f.devices.async_register_pending(
            profile_id="profile", ha_user_id="ha-resident", installation_id="install",
            platform="android", app_version="test", device_name="Phone",
        )
        await f.devices.async_assign(pending["device_id"], assigned_user_id="resident", usage_profile="personal")
        f.private_key = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(f.private_key.public_key().public_bytes(
            serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode()
        for purpose in ("identity", "action"):
            await f.devices.async_store_key(
                "profile", "ha-resident", purpose=purpose, algorithm="ES256_DER",
                public_key=public, hardware_backed=True,
                authentication_required=purpose == "action",
            )
        f.record = f.devices.data["devices"][pending["device_id"]]
        f.auth = Mock()
        f.auth.has_device_authority.return_value = True
        f.hass.data["home_alarm"]["profile_auth"] = f.auth
        f.protocol = protocol_module.MobileProtocolManager(f.hass, f.storage, f.devices)
        f.protocol._reliable_command_store = _CommandStore()
        f.protocol._reliable_command_store_factory = (
            f.protocol._reliable_command_store.clone_for
        )
        f.direct = reliable_module.service_for(f.protocol)
        f.entered = asyncio.Event()
        original = f.alarm.async_execute_authenticated_action

        async def execute(*args, **kwargs):
            f.entered.set()
            return await original(*args, **kwargs)

        f.alarm.async_execute_authenticated_action = execute
        f.public_key = public
        return f

    def direct_message(self, f, *, action="disarm", command_id="direct-1"):
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": command_id, "profile_id": "profile", "installation_id": "install",
            "server_generation": f.devices.server_generation,
            "security_epoch": f.record["security_epoch"], "action": action,
            "created_at": now.isoformat(), "expires_at": (now + timedelta(seconds=30)).isoformat(),
            "receipt_token": "receipt-" + command_id,
        }
        signature = f.private_key.sign(reliable_module.canonical_direct_command(message), ec.ECDSA(hashes.SHA256()))
        message["authorization"] = {
            "method": "signature", "key_purpose": "action" if action == "disarm" else "identity",
            "signature": base64.b64encode(signature).decode(),
        }
        return message

    def legacy_message(self, f, *, session=False):
        action = "arm_home" if session else "disarm"
        if session:
            f.alarm._state = f.storage.data["state"] = "disarmed"
            authorization = {"method": "session"}
        else:
            challenge = f.protocol.action_challenge("profile", "ha-resident", action, 0)
            signature = f.private_key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
            authorization = {
                "method": "signature", "challenge_id": challenge["challenge_id"],
                "signature": base64.b64encode(signature).decode(),
            }
        return {
            "schema_version": 1, "command_id": "legacy-1", "idempotency_key": "legacy-idem",
            "profile_id": "profile", "server_generation": f.devices.server_generation,
            "alarm_revision": 0, "action": action, "authorization": authorization,
        }

    async def widget_message(self, f):
        handle = "widget-handle-" + "x" * 32
        await f.devices.async_store_widget_key(
            "profile", "ha-resident", algorithm="ES256_DER", public_key=f.public_key,
            hardware_backed=True, protection_class="user_presence", allowed_actions=["disarm"],
            handle_hash=hashlib.sha256(handle.encode()).hexdigest(),
            key_class="widget_confirmed_action", authentication_required=True,
        )
        challenge = f.protocol.widget_action_challenge({
            "widget_handle": handle, "action": "disarm", "key_class": "widget_confirmed_action",
        })
        signature = f.private_key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        return {
            "widget_handle": handle, "command_id": "widget-1", "idempotency_key": "widget-idem",
            "action": "disarm", "alarm_revision": 0, "key_class": "widget_confirmed_action",
            "authorization": {"challenge_id": challenge["challenge_id"], "signature": base64.b64encode(signature).decode()},
        }

    async def queued(self, f, submit, mutate):
        original_state = f.alarm._state
        async with f.alarm._transition_lock:
            task = asyncio.create_task(submit())
            await asyncio.wait_for(f.entered.wait(), timeout=2)
            mutate(f)
        result = await asyncio.wait_for(task, timeout=2)
        self.assertEqual(f.alarm._state, original_state)
        self.assertEqual(result["status"], "rejected")
        return result

    async def test_all_mobile_transports_revalidate_after_waiting_for_alarm_lock(self):
        mutations = {
            "logout": lambda f: setattr(f.auth.has_device_authority, "return_value", False),
            "revoked": lambda f: f.record.update(status="revoked"),
            "epoch": lambda f: f.record.update(security_epoch=f.record["security_epoch"] + 1),
            "user_deleted": lambda f: f.storage.data["users"].clear(),
            "user_disabled": lambda f: f.storage.data["users"][0].update(enabled=False),
            "reload": lambda f: setattr(f.protocol, "_tearing_down", True),
            "role_pending": lambda f: f.record.update(role_request={"status": "pending_approval"}),
        }
        for transport in ("direct", "legacy", "session", "widget"):
            for name, mutate in mutations.items():
                with self.subTest(transport=transport, change=name):
                    f = await self.fixture()
                    if transport == "direct":
                        message = self.direct_message(f)
                        submit = lambda: f.direct.submit(message)
                    elif transport == "widget":
                        message = await self.widget_message(f)
                        submit = lambda: f.protocol.async_widget_action(message)
                    else:
                        message = self.legacy_message(f, session=transport == "session")
                        submit = lambda: f.protocol.async_command(message, "ha-resident")
                    await self.queued(f, submit, mutate)

    async def test_direct_command_expires_waiting_for_dispatch_lock(self):
        f = await self.fixture()
        message = self.direct_message(f)
        future = datetime.fromisoformat(message["expires_at"]) + timedelta(seconds=1)
        async with f.protocol._command_lock:
            task = asyncio.create_task(f.direct.submit(message))
            await asyncio.sleep(0)
            with patch.object(reliable_module, "_utcnow", return_value=future):
                f.protocol._command_lock.release()
                try:
                    result = await task
                finally:
                    await f.protocol._command_lock.acquire()
        self.assertEqual(result["status"], "expired")
        self.assertFalse(f.entered.is_set())

    async def test_legacy_reservation_failure_prevents_mutation(self):
        f = await self.fixture()
        message = self.legacy_message(f)
        f.storage.save.side_effect = OSError("disk unavailable")
        with self.assertRaises(OSError):
            await f.protocol.async_command(message, "ha-resident")
        self.assertFalse(f.entered.is_set())

    async def test_direct_full_journal_keeps_existing_claims(self):
        f = await self.fixture()
        message = self.direct_message(f)
        await f.direct.async_initialize()
        partition = "20990101:00"
        f.direct._manifest["shards"] = {
            partition: {
                "count": f.direct._target_records() * 2,
                "digest": "capacity-fixture",
            }
        }
        before = copy.deepcopy(f.direct._manifest)
        with self.assertRaisesRegex(Exception, "command_journal_capacity"):
            await f.direct.submit(message)
        self.assertEqual(before["shards"], f.direct._manifest["shards"])
        self.assertFalse(f.entered.is_set())

    async def test_disarm_keeps_headroom_that_routine_commands_cannot_use(self):
        f = await self.fixture()
        await f.direct.async_initialize()
        hard = f.direct._target_records() * 2
        f.direct._manifest["shards"] = {
            "20990101:00": {"count": int(hard * 0.95), "digest": "reserve-fixture"}
        }
        with self.assertRaisesRegex(Exception, "command_journal_capacity"):
            await f.direct.submit(self.direct_message(f, action="arm_home", command_id="routine-1"))
        self.assertFalse(f.entered.is_set())

        result = await f.direct.submit(self.direct_message(f))
        self.assertEqual("completed", result["status"])

    async def test_one_phone_cannot_flood_the_command_journal(self):
        f = await self.fixture()
        await f.direct.async_initialize()
        now = datetime.now(timezone.utc)
        f.direct._admissions_by_device[f.record["device_id"]] = [
            now - timedelta(seconds=10)
        ] * reliable_module.DIRECT_COMMAND_DEVICE_WINDOW_LIMIT
        authenticate = AsyncMock(side_effect=AssertionError("must not authenticate"))
        with patch.object(f.direct, "_authenticate", authenticate):
            with self.assertRaisesRegex(Exception, "command_rate_limited"):
                await f.direct.submit(self.direct_message(f))
        self.assertFalse(f.entered.is_set())

        f.direct._admissions_by_device[f.record["device_id"]] = [
            now - timedelta(hours=2)
        ] * reliable_module.DIRECT_COMMAND_DEVICE_WINDOW_LIMIT
        result = await f.direct.submit(self.direct_message(f, command_id="direct-2"))
        self.assertEqual("completed", result["status"])

    async def test_terminal_receipt_history_at_warning_threshold_does_not_block(self):
        f = await self.fixture()
        message = self.direct_message(f)
        await f.direct.async_initialize()
        f.direct._manifest["shards"] = {
            "20990101:00": {
                "count": f.direct._target_records(),
                "digest": "warning-fixture",
            }
        }

        result = await f.direct.submit(message)

        self.assertEqual("completed", result["status"])
        self.assertTrue(f.entered.is_set())

    async def test_explicit_persistence_failure_blocks_both_mobile_paths(self):
        for direct in (False, True):
            with self.subTest(direct=direct):
                f = await self.fixture()
                f.storage.save.return_value = False
                if direct:
                    f.protocol._reliable_command_store.failure = OSError(
                        "disk unavailable"
                    )
                with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
                    if direct:
                        await f.direct.submit(self.direct_message(f))
                    else:
                        await f.protocol.async_command(self.legacy_message(f), "ha-resident")
                self.assertFalse(f.entered.is_set())

    async def test_changed_action_cannot_reuse_legacy_outcome(self):
        f = await self.fixture()
        message = self.legacy_message(f)
        first = await f.protocol.async_command(message, "ha-resident")
        self.assertEqual("completed", first["status"])
        with self.assertRaisesRegex(Exception, "idempotency_conflict"):
            await f.protocol.async_command({**message, "action": "arm_home"}, "ha-resident")
        with self.assertRaisesRegex(Exception, "device_connection_mismatch"):
            await f.protocol.async_command(message, "different-ha-user")
        f.alarm._cancel_all_timers.assert_awaited_once()

    async def test_direct_duplicate_and_restart_never_execute_twice(self):
        f = await self.fixture()
        message = self.direct_message(f)
        first, duplicate = await asyncio.gather(f.direct.submit(message), f.direct.submit(message))
        self.assertEqual(first, duplicate)
        self.assertEqual("completed", first["status"])
        restarted = reliable_module.ReliableCommandService(f.protocol)
        self.assertEqual(first, await restarted.submit(message))
        f.alarm._cancel_all_timers.assert_awaited_once()

    async def test_concurrent_direct_retry_authenticates_only_once(self):
        f = await self.fixture()
        message = self.direct_message(f)
        original = f.direct._authenticate
        calls = 0

        async def authenticate(*args):
            nonlocal calls
            calls += 1
            await asyncio.sleep(0)
            return await original(*args)

        f.direct._authenticate = authenticate
        first, duplicate = await asyncio.gather(f.direct.submit(message), f.direct.submit(message))
        self.assertEqual(first, duplicate)
        self.assertEqual(1, calls)
        f.alarm._cancel_all_timers.assert_awaited_once()

    async def test_command_id_conflict_still_requires_authentication(self):
        f = await self.fixture()
        await f.direct.submit(self.direct_message(f))
        conflict = self.direct_message(f, action="arm_home")
        conflict["authorization"]["signature"] = "invalid"
        with self.assertRaisesRegex(Exception, "invalid_action_signature"):
            await f.direct.submit(conflict)

    async def test_authority_revocation_after_commit_does_not_interrupt_disarm(self):
        f = await self.fixture()
        original = f.alarm._cancel_all_timers

        async def cancel(**kwargs):
            f.auth.has_device_authority.return_value = False
            return await original(**kwargs)

        f.alarm._cancel_all_timers = cancel
        result = await f.direct.submit(self.direct_message(f))
        self.assertEqual("completed", result["status"])
        self.assertEqual("disarmed", f.alarm._state)

    async def test_widget_rotation_invalidates_queued_widget_only(self):
        f = await self.fixture()
        message = await self.widget_message(f)
        result = await self.queued(
            f,
            lambda: f.protocol.async_widget_action(message),
            lambda current: current.record.update(
                widget_security_epoch=int(current.record.get("widget_security_epoch", current.record["security_epoch"])) + 1
            ),
        )
        self.assertEqual("widget_authority_changed", result["reason"])

    async def test_pin_rotation_during_authentication_invalidates_old_match(self):
        f = companion_tests.CompanionActionAuthorizationTests().fixture()
        f.user["pin_hash"] = companion_tests.storage_module.hash_pin("0012")

        async def rotate(_user, _action):
            f.user["pin_hash"] = "revoked"

        f.alarm._record_successful_auth_best_effort = rotate
        self.assertIsNone(await f.alarm._authenticate_code("0012", "disarm"))
        f.alarm._cancel_all_timers.assert_not_awaited()

    async def test_direct_notification_rechecks_same_policy_as_companion(self):
        mutations = {
            "disabled": lambda f: f.storage.data["notifications"].update(enabled=False),
            "policy": lambda f: f.device["companion_security"].update(
                usage_profile="notification_only"
            ),
            "restore": lambda f: f.device["companion_security"].update(restore_reconciliation_required=True),
            "target": lambda f: f.device.update(enabled=False),
        }
        for name, mutate in mutations.items():
            with self.subTest(change=name):
                f = await self.fixture()
                f.device = f.storage.data["notifications"]["devices"][f.target_id]
                f.device.update(
                    target_type="rubise_native_app", source="rubise_registration",
                    rubise_mobile_device_id=f.record["device_id"], rubise_mobile_status="active",
                    rubise_assigned_user_id="resident", mobile_app_webhook_id="native-webhook",
                )
                f.record["ha_registration_id"] = "native-webhook"
                f.hass.data["home_alarm"]["mobile_notification_target_resolver"] = lambda _record: f.target_id
                f.hass.data["home_alarm"]["notification_manager"] = f.manager
                issued = companion_tests.CompanionActionAuthorizationTests().issue(f)
                grant = f.registry.inspect(issued["action"])
                self.assertIsNotNone(grant)
                f.registry.set_delivery_context(issued["action"], callback_correlation_id="delivery")
                message = self.direct_message(f)
                message.update(
                    delivery_schema=reliable_module.DIRECT_COMMAND_SCHEMA,
                    origin="notification", authority_mode="standard", key_policy_version=1,
                    notification_action_id=issued["action"], notification_delivery_id="delivery",
                    notification_semantic_kind="disarm",
                )
                signature = f.private_key.sign(reliable_module.canonical_direct_command(message), ec.ECDSA(hashes.SHA256()))
                message["authorization"]["signature"] = base64.b64encode(signature).decode()
                # The two fixture packages load the registry module separately.
                with patch.object(reliable_module, "secure_action_registry", return_value=f.registry):
                    await self.queued(f, lambda: f.direct.submit(message), mutate)

    def credential_fixture(self):
        f = companion_tests.CompanionActionAuthorizationTests().fixture()
        f.reader = f.storage.upsert_credential_reader({
            "reader_id": "reader", "name": "Reader", "enabled": True,
            "source_type": "mqtt", "source_binding": {"topic": "reader/tag"},
            "security_capability": "direct_action",
        })
        f.identity = f.storage.add_credential_identity("resident", allowed_actions=["arm_home", "disarm"])
        f.alias = f.storage.add_credential_alias_hash(
            f.identity["credential_id"], kind="mqtt_uid", value_format="mqtt_uid",
            value_hash="c" * 64, masked_value="TES****002", source="mqtt", reader_id="reader",
        )
        f.credentials = credential_manager_module.CredentialManager(f.hass, f.storage)
        f.credentials._send_command_result = AsyncMock()
        f.entered = asyncio.Event()
        original = f.alarm.async_execute_authenticated_action

        async def execute(*args, **kwargs):
            f.entered.set()
            return await original(*args, **kwargs)

        f.alarm.async_execute_authenticated_action = execute

        async def submit():
            return await f.credentials._handle_authenticated_credential(
                {"credential_reader_id": "reader"}, {}, credential_type="tag_identity",
                user=f.storage.find_user_by_id("resident"),
                credential={"enabled": True, "allowed_actions": ["disarm"], "_identity": f.identity, "_alias": f.alias},
                requested_action="disarm", pending_action_id="credential-action", source="mqtt_tag_reader",
            )

        f.submit = submit
        return f

    async def test_credential_revocation_at_real_alarm_lock(self):
        mutations = {
            "identity": lambda f: f.storage.get_credential_identity_by_id(f.identity["credential_id"]).update(enabled=False),
            "reader": lambda f: f.storage.find_credential_reader("reader").update(enabled=False),
            "alias": lambda f: f.storage.get_credential_alias_by_id(f.alias["alias_id"])[1].update(enabled=False),
            "user": lambda f: f.storage.find_user_by_id("resident").update(enabled=False),
            "reload": lambda f: setattr(f.credentials, "_tearing_down", True),
        }
        for name, mutate in mutations.items():
            with self.subTest(change=name):
                f = self.credential_fixture()
                async with f.alarm._transition_lock:
                    task = asyncio.create_task(f.submit())
                    await asyncio.wait_for(f.entered.wait(), 2)
                    self.assertTrue(f.storage.credential_action_was_consumed("credential-action", scope="reader"))
                    mutate(f)
                self.assertFalse(await task)
                f.alarm._cancel_all_timers.assert_not_awaited()

    async def test_credential_reservation_failure_blocks_alarm(self):
        for raises in (True, False):
            with self.subTest(raises=raises):
                f = self.credential_fixture()
                if raises:
                    f.storage.save.side_effect = OSError("disk unavailable")
                else:
                    f.storage.save.return_value = False
                self.assertFalse(await f.submit())
                self.assertFalse(f.entered.is_set())

    async def test_credential_claim_is_present_before_commit_and_survives_restart(self):
        f = self.credential_fixture()
        self.assertTrue(await f.submit())
        f.credentials = credential_manager_module.CredentialManager(f.hass, f.storage)
        f.credentials._send_command_result = AsyncMock()
        self.assertFalse(await f.submit())
        f.alarm._cancel_all_timers.assert_awaited_once()

    def test_credential_replay_capacity_never_discards_live_claims(self):
        f = self.credential_fixture()
        registry = f.storage.get_credential_identity_registry()
        expiry = (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat()
        registry["consumed_actions"] = [
            {"pending_action_id": str(index), "scope": "reader", "expires_at": expiry}
            for index in range(2048)
        ]
        self.assertTrue(f.storage.credential_action_was_consumed("0", scope="reader"))
        with self.assertRaisesRegex(ValueError, "ledger is full"):
            f.storage.record_consumed_credential_action("new", scope="reader")
        self.assertEqual(2048, len(registry["consumed_actions"]))


if __name__ == "__main__":
    unittest.main()
