"""Personal keypad commands use real panel PIN, lockout and emergency policy."""
from __future__ import annotations

import asyncio
import copy
import json
import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import AsyncMock, patch

from tests import test_mobile_owner_commands as owner
from tests import test_companion_action_authorization as companion
from tests.test_profile_auth import constants
from tests import test_mobile_protocol as mobile


class AlarmPinCommandTests(unittest.IsolatedAsyncioTestCase):
    asyncSetUp = owner.OwnerCommandTests.asyncSetUp
    asyncTearDown = owner.OwnerCommandTests.asyncTearDown
    prepare = owner.OwnerCommandTests.prepare

    def message(self, pin, **changes):
        changes.setdefault("authority_mode", "alarm_pin")
        result = owner.OwnerCommandTests.message(self, pin, **changes)
        result["authorization"]["method"] = "alarm_pin"
        return result

    async def setup_panel(self):
        await self.prepare()
        fixture = companion.CompanionActionAuthorizationTests().fixture()
        fixture.storage.data.update(copy.deepcopy(self.storage.data))
        self.storage = fixture.storage
        self.devices.storage = self.storage
        self.authority.storage = self.storage
        self.protocol.storage = self.storage
        self.hass.data["home_alarm"]["alarm_entity"] = fixture.alarm
        self.panel = fixture.alarm
        self.storage.get_sos_config().update(enabled=False)
        self.panel._state = "armed_home"
        self.panel._cancel_all_timers = AsyncMock()
        self.panel._trigger_sos = AsyncMock(wraps=self.panel._trigger_sos)
        self.panel._authenticate_code = AsyncMock(wraps=self.panel._authenticate_code)
        self.storage.data["users"].append({
            "id": "bob", "name": "Bob", "role": "user", "enabled": True,
            "pin_hash": constants.hash_pin("0012"),
        })
        self.storage.data["users"].append({
            "id": "admin", "name": "Admin", "role": "admin", "enabled": True,
            "pin_hash": constants.hash_pin("7890"),
        })

    def enable_emergency(self, **changes):
        self.storage.get_sos_config().update({
            "enabled": True, "duress_pin_enabled": True, "sos_pin_enabled": True,
            "duress_pin_hash": constants.hash_pin("4444"),
            "sos_pin_hash": constants.hash_pin("5555"),
            "duress_behavior": "silent_duress", "sos_behavior": "standalone_sos",
            **changes,
        })

    async def test_other_user_pin_disarms_and_is_audited_as_that_user(self):
        await self.setup_panel()
        result = await self.service.submit(self.message("0012"))
        self.assertEqual("completed", result["status"])
        self.assertEqual("disarmed", self.panel._state)
        self.assertIn("Bob", self.panel._changed_by)
        self.assertNotIn('"0012"', json.dumps(self.command_store.shared["values"]))

    async def setup_disarmed_panel(self):
        """A panel whose alarm updates reach the app connection, as in Home Assistant."""
        await self.setup_panel()
        self.panel._state = "disarmed"
        emit = self.panel._emit_card_update
        def forward(reason, extra=None):
            emit(reason, extra)
            self.protocol._handle_alarm_update({"reason": reason})
        self.panel._emit_card_update = forward

    async def test_a_correct_pin_arms_although_checking_it_sends_an_update(self):
        await self.setup_disarmed_panel()
        before = self.protocol._revision
        result = await self.service.submit(self.message("0012", action="arm_home"))
        self.assertEqual("completed", result["status"])
        self.assertNotEqual("disarmed", self.panel._state)
        # Arming itself is a change, and other phones have to hear about it.
        self.assertGreater(self.protocol._revision, before)

    async def test_an_alarm_change_during_the_pin_check_still_refuses_arming(self):
        await self.setup_disarmed_panel()
        check = self.panel._authenticate_code
        async def changed_meanwhile(*args, **kwargs):
            user = await check(*args, **kwargs)
            self.panel._emit_card_update("state_changed")
            return user
        self.panel._authenticate_code = changed_meanwhile
        with self.assertRaisesRegex(Exception, "stale_alarm_revision"):
            await self.service.submit(self.message("0012", action="arm_home"))
        self.assertEqual("disarmed", self.panel._state)

    async def test_administrator_alarm_pin_works_without_changing_password_login(self):
        await self.setup_panel()
        self.authority._state["accounts"].setdefault("admin", {})["password_hash"] = "configured"
        result = await self.service.submit(self.message("7890"))
        self.assertEqual("completed", result["status"])
        self.assertIn("Admin", self.panel._changed_by)

    async def test_wrong_pin_retry_is_charged_once_across_authority_reopen(self):
        await self.setup_panel()
        message = self.message("9999")
        with self.assertRaisesRegex(Exception, "invalid_code"):
            await self.service.submit(message)
        await self.authority.async_load()
        for _ in range(3):
            with self.assertRaisesRegex(Exception, "alarm_pin_already_attempted"):
                await self.service.submit(message)
        self.assertEqual(1, self.panel._authenticate_code.await_count)
        self.panel._cancel_all_timers.assert_not_awaited()

    async def test_verified_pin_retries_a_failed_reservation_without_recharging(self):
        await self.setup_panel()
        message = self.message("0012")
        self.command_store.failure = OSError("mock disk failure")
        with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
            await self.service.submit(message)
        self.command_store.failure = None
        await self.authority.async_load()
        result = await self.service.submit(message)
        self.assertEqual("completed", result["status"])
        self.assertEqual(1, self.panel._authenticate_code.await_count)

    async def test_disallowed_operator_or_phone_cannot_borrow_admin_authority(self):
        await self.setup_panel()
        self.storage.data["users"][1]["enabled"] = False
        with self.assertRaisesRegex(Exception, "invalid_code"):
            await self.service.submit(self.message("0012"))
        self.storage.data["users"][0]["role"] = "guest"
        with self.assertRaisesRegex(Exception, "profile_login_required|permission_denied"):
            await self.service.submit(self.message("7890", command_id="phone-restricted"))
        self.panel._cancel_all_timers.assert_not_awaited()

    async def test_duress_disarms_and_creates_private_emergency_once(self):
        await self.setup_panel()
        self.enable_emergency()
        message = self.message("4444")
        first = await self.service.submit(message)
        second = await self.service.submit(message)
        self.assertEqual("completed", first["status"])
        self.assertEqual(first, second)
        self.assertEqual("disarmed", self.panel._state)
        self.assertTrue(self.storage.get_sos_runtime()["sos_active"])
        self.assertEqual("duress", self.storage.get_sos_runtime()["sos_profile"])
        self.assertEqual(1, self.panel._trigger_sos.await_count)
        self.assertNotIn("duress", json.dumps(first))

    async def test_duress_records_the_commanding_phone_as_its_origin(self):
        await self.setup_panel()
        self.enable_emergency()
        device_id = next(iter(self.devices.data["devices"]))
        self.storage.data.setdefault("notifications", {}).setdefault("devices", {}).update({
            "rubise_app_this_phone": {"rubise_mobile_device_id": device_id},
            "rubise_app_other_phone": {"rubise_mobile_device_id": "another-device"},
        })
        result = await self.service.submit(self.message("4444"))
        self.assertEqual("completed", result["status"])
        runtime = self.storage.get_sos_runtime()
        self.assertTrue(runtime["sos_origin_identified"])
        self.assertEqual(["rubise_app_this_phone"], runtime["sos_origin_target_ids"])
        self.assertNotIn("rubise_app", json.dumps(result))

    async def test_shared_panel_duress_over_the_socket_records_the_panel_as_origin(self):
        await self.setup_panel()
        self.enable_emergency()
        record = self.devices.get_by_profile("profile-1")
        self.devices.data["devices"][record["device_id"]]["usage_profile"] = "shared_alarm_interface"
        self.storage.data.setdefault("notifications", {}).setdefault("devices", {}).update({
            "rubise_app_panel": {"rubise_mobile_device_id": record["device_id"]},
            "rubise_app_other_phone": {"rubise_mobile_device_id": "another-device"},
        })
        result = await self.protocol.async_command({
            "schema_version": 1, "command_id": "panel-duress-1", "idempotency_key": "panel-duress-1",
            "profile_id": "profile-1", "server_generation": self.devices.server_generation,
            "action": "disarm", "alarm_revision": self.protocol._revision,
            "created_at": datetime.now(timezone.utc).isoformat(),
            "authorization": {"method": "pin", "pin": "4444"},
        }, "ha-user-1")
        self.assertEqual("completed", result["status"])
        runtime = self.storage.get_sos_runtime()
        self.assertEqual("duress", runtime["sos_profile"])
        self.assertTrue(runtime["sos_origin_identified"])
        self.assertEqual(["rubise_app_panel"], runtime["sos_origin_target_ids"])
        self.assertNotIn("rubise_app", json.dumps(result))

    async def test_emergency_is_not_skipped_when_already_disarmed(self):
        await self.setup_panel()
        self.enable_emergency()
        self.panel._state = "disarmed"
        result = await self.service.submit(self.message("5555"))
        self.assertEqual("completed", result["status"])
        self.assertTrue(self.storage.get_sos_runtime()["sos_active"])
        self.assertEqual("sos", self.storage.get_sos_runtime()["sos_profile"])
        self.panel._trigger_sos.assert_awaited_once()

    async def test_emergency_lockout_bypass_remains_configurable(self):
        await self.setup_panel()
        self.enable_emergency(allow_lockout_bypass=False)
        original = self.storage.get_lockout_state
        self.storage.get_lockout_state = lambda: {"locked": True, "retry_after": 60}
        with self.assertRaisesRegex(Exception, "lockout_active"):
            await self.service.submit(self.message("4444"))
        self.panel._trigger_sos.assert_not_awaited()
        self.enable_emergency(allow_lockout_bypass=True)
        result = await self.service.submit(self.message("4444", command_id="duress-bypass"))
        self.assertEqual("completed", result["status"])
        self.storage.get_lockout_state = original

    async def test_operator_pin_change_while_waiting_for_serializer_rejects(self):
        await self.setup_panel()
        waiting, release = asyncio.Event(), asyncio.Event()
        original = self.panel.async_execute_authenticated_action
        async def delayed(*args, **kwargs):
            waiting.set()
            await release.wait()
            return await original(*args, **kwargs)
        self.panel.async_execute_authenticated_action = delayed
        task = asyncio.create_task(self.service.submit(self.message("0012")))
        await asyncio.wait_for(waiting.wait(), 3)
        self.storage.data["users"][1]["pin_hash"] = constants.hash_pin("3456")
        release.set()
        result = await asyncio.wait_for(task, 3)
        self.assertEqual("rejected", result["status"])
        self.panel._cancel_all_timers.assert_not_awaited()

    async def test_expired_pin_request_does_not_touch_panel_attempts(self):
        await self.setup_panel()
        message = self.message("9999")
        with patch.object(mobile.reliable_module, "_utcnow", return_value=datetime.now(timezone.utc) + timedelta(minutes=1)):
            with self.assertRaisesRegex(Exception, "command_expired"):
                await self.service.submit(message)
        self.panel._authenticate_code.assert_not_awaited()

    async def test_admin_pin_retains_panel_lockout_override(self):
        await self.setup_panel()
        self.storage.get_lockout_state = lambda: {"locked": True, "retry_after": 60}
        result = await self.service.submit(self.message("7890"))
        self.assertEqual("completed", result["status"])
        self.assertEqual("disarmed", self.panel._state)

    async def test_verified_reservation_retry_does_not_bypass_a_new_panel_lockout(self):
        await self.setup_panel()
        message = self.message("0012")
        self.command_store.failure = OSError("mock disk failure")
        with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
            await self.service.submit(message)
        self.command_store.failure = None
        self.storage.get_lockout_state = lambda: {"locked": True, "retry_after": 60}
        with self.assertRaisesRegex(Exception, "lockout_active"):
            await self.service.submit(message)
        self.panel._cancel_all_timers.assert_not_awaited()

    async def test_valid_nonadmin_pin_does_not_bypass_panel_lockout(self):
        await self.setup_panel()
        self.storage.get_lockout_state = lambda: {"locked": True, "retry_after": 60}
        with self.assertRaisesRegex(Exception, "lockout_active"):
            await self.service.submit(self.message("0012"))
        self.panel._cancel_all_timers.assert_not_awaited()

    async def test_queued_emergency_is_invalidated_by_policy_change(self):
        await self.setup_panel()
        self.enable_emergency()
        waiting, release = asyncio.Event(), asyncio.Event()
        original = self.panel.async_execute_authenticated_action
        async def delayed(*args, **kwargs):
            waiting.set()
            await release.wait()
            return await original(*args, **kwargs)
        self.panel.async_execute_authenticated_action = delayed
        task = asyncio.create_task(self.service.submit(self.message("4444")))
        # Generous bounds: they only stop a hang, and a busy machine is slow.
        await asyncio.wait_for(waiting.wait(), 10)
        self.storage.get_sos_config()["duress_pin_enabled"] = False
        release.set()
        result = await asyncio.wait_for(task, 10)
        self.assertEqual("rejected", result["status"])
        self.panel._trigger_sos.assert_not_awaited()

    async def test_revoked_phone_cannot_use_a_valid_admin_pin(self):
        await self.setup_panel()
        message = self.message("7890")
        record = self.devices.get_by_profile("profile-1")
        self.devices.data["devices"][record["device_id"]]["status"] = "revoked"
        with self.assertRaisesRegex(Exception, "device_not_active"):
            await self.service.submit(message)
        self.panel._authenticate_code.assert_not_awaited()

    async def test_panel_pin_websocket_reuses_the_durable_receipt(self):
        await self.setup_panel()
        sealed = self.message("0012")
        outer = {key: sealed[key] for key in (
            "schema_version", "command_id", "profile_id", "server_generation", "action", "created_at")}
        outer.update(idempotency_key="ws-panel-pin", alarm_revision=0,
                     arguments={"sealed_owner_command": sealed})
        first = await self.protocol.async_command(outer, "ha-user-1")
        second = await self.protocol.async_command(outer, "ha-user-1")
        self.assertEqual("completed", first["status"])
        self.assertEqual(first, second)
        self.assertEqual(1, self.panel._authenticate_code.await_count)

    async def test_substituted_ciphertext_cannot_charge_panel_attempts(self):
        await self.setup_panel()
        first = self.message("0012")
        changed = copy.deepcopy(first)
        changed["authorization"]["ciphertext"] = self.message("9999")["authorization"]["ciphertext"]
        with self.assertRaisesRegex(Exception, "invalid_action_signature"):
            await self.service.submit(changed)
        self.panel._authenticate_code.assert_not_awaited()

    async def test_notification_grant_is_required_even_for_an_emergency_pin(self):
        await self.setup_panel()
        self.enable_emergency()
        message = self.message("4444", origin="notification",
            notification_action_id="RUBISE_SEC_missing", notification_delivery_id="missing-delivery",
            notification_semantic_kind="disarm")
        result = await self.service.submit(message)
        self.assertEqual("rejected", result["status"])
        self.assertEqual("notification_action_unavailable", result["reason"])
        self.panel._trigger_sos.assert_not_awaited()

    async def test_panel_arming_keeps_the_signed_revision_guard(self):
        await self.setup_panel()
        message = self.message("0012", action="arm_away")
        self.protocol._revision += 1
        with self.assertRaisesRegex(Exception, "stale_alarm_revision"):
            await self.service.submit(message)
        self.panel._cancel_all_timers.assert_not_awaited()

    async def test_emergency_code_is_not_blocked_by_an_obsolete_arm_view(self):
        await self.setup_panel()
        self.enable_emergency()
        message = self.message("5555", action="arm_away")
        self.protocol._revision += 1
        result = await self.service.submit(message)
        self.assertEqual("completed", result["status"])
        self.assertTrue(self.storage.get_sos_runtime()["sos_active"])
        self.assertEqual("armed_home", self.panel._state)

    async def test_panel_validation_does_not_hold_profile_lock_while_waiting_for_config(self):
        await self.setup_panel()
        storage_config_transaction = mobile.protocol_module.storage_config_transaction
        waiting = asyncio.Event()
        original = self.panel._authenticate_code
        async def validation(*args):
            waiting.set()
            async with storage_config_transaction(self.storage):
                return await original(*args)
        self.panel._authenticate_code = validation
        async with storage_config_transaction(self.storage):
            task = asyncio.create_task(self.service.submit(self.message("0012")))
            # Generous bounds: they only stop a hang, and a busy machine is slow.
            await asyncio.wait_for(waiting.wait(), 10)
            await asyncio.wait_for(self.authority._lock.acquire(), 10)
            self.authority._lock.release()
        result = await asyncio.wait_for(task, 10)
        self.assertEqual("completed", result["status"])

    async def test_plaintext_pin_and_mode_substitution_are_rejected(self):
        await self.setup_panel()
        message = self.message("0012")
        message["authorization"]["method"] = "encrypted_pin"
        with self.assertRaisesRegex(Exception, "authorization_method_not_allowed"):
            await self.service.submit(message)
        message = self.message("0012")
        message["authority_mode"] = "owner_credential"
        with self.assertRaisesRegex(Exception, "authorization_method_not_allowed"):
            await self.service.submit(message)
        self.panel._authenticate_code.assert_not_awaited()
