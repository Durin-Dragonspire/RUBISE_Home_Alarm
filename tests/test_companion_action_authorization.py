"""Companion push payloads through the real notification and alarm pipelines."""

from __future__ import annotations

import asyncio
import types
import unittest
from unittest.mock import AsyncMock, Mock, patch

from tests.test_entry_delay_reminders import alarm_module
from tests.test_sos_refinement import _FakeHass, notifications, storage_module


class CompanionActionAuthorizationTests(unittest.IsolatedAsyncioTestCase):
    def fixture(self, *, platform="android", native=False, policy="secure_device"):
        hass = _FakeHass()
        storage = storage_module.AlarmStorage(hass)
        # Only persistence is stubbed; user, policy, grant, PIN and alarm
        # transition decisions run through their production implementations.
        storage.save = AsyncMock(return_value=True)
        storage.schedule_save = Mock()
        user = {"id": "resident", "name": "Resident", "role": "user", "enabled": True}
        target_id = "rubise_app_phone" if native else "mobile_app_pixel"
        device = {
            "name": "Phone",
            "service": target_id,
            "target_type": "rubise_native_app" if native else "mobile_app",
            "source": "rubise_registration" if native else "auto_discovery",
            "enabled": True,
            "available": True,
            "lifecycle_state": "active",
            "settings": {"platform_override": platform, "language": "en"},
            "companion_security": {
                "assigned_user_id": "resident",
                "usage_profile": "personal",
                "secure_action_enabled": True,
                "default_policy": "inherit",
                "pin_fallback": False,
            },
        }
        if native:
            device.update({
                "rubise_mobile_device_id": "native-phone",
                "rubise_mobile_status": "active",
                "rubise_assigned_user_id": "resident",
                "mobile_app_webhook_id": "native-webhook",
            })
        storage.data = {
            "state": "triggered",
            "last_armed": "armed_home",
            "users": [user],
            "security": {"sos": {}},
            "notifications": {
                "enabled": True,
                "devices": {target_id: device},
                "actionable": {
                    "enabled": True,
                    "default_protected_action_policy": policy,
                    "confirmations": {"enabled": False},
                    "alarm": {
                        "enabled": True,
                        "show_disarm_with_pin": True,
                        "show_open_rubise": False,
                    },
                },
            },
        }
        alarm = alarm_module.HomeAlarm(hass, "companion-test", storage)
        alarm._alarm_incident_id = "incident"
        # Count the real commit operation without replacing its behavior.
        alarm._cancel_all_timers = AsyncMock(wraps=alarm._cancel_all_timers)
        hass.data["home_alarm"] = {"alarm_entity": alarm}
        hass.states.set("alarm_control_panel.home_alarm", "triggered")
        manager = notifications.HomeAlarmNotificationManager(hass, storage)
        manager._send_secure_notification_action_confirmation = AsyncMock()
        manager._send_notification_action_confirmation = AsyncMock()
        notifications.companion_device_security(target_id, device)
        return types.SimpleNamespace(
            hass=hass, storage=storage, alarm=alarm, manager=manager, device=device,
            target_id=target_id, user=user,
            registry=notifications.secure_action_registry(hass),
        )

    def issue(self, f, *, event_type="alarm_triggered", extra_context=None):
        context = {
            "incident_id": "incident", "sensor_name": "Front Door",
            "alarm_state": "triggered", "severity": "emergency",
            **(extra_context or {}),
        }
        prepared = notifications._prepare_notification_delivery(
            f.target_id, f.device, event_type, context,
            storage_data=f.storage.data,
        )
        self.assertTrue(notifications._maybe_add_actionable_payload(
            f.storage, f.target_id, f.device, event_type, context,
            prepared, hass=f.hass,
        ))
        action = prepared["payload"]["data"]["actions"][0]
        return action

    async def tap(self, f, action, *, user_id=None, **data):
        await f.manager._on_mobile_notification_action(types.SimpleNamespace(
            data={"action": action["action"], **data},
            context=types.SimpleNamespace(user_id=user_id),
        ))

    def assert_rejected(self, f, reason):
        self.assertEqual(f.alarm._state, "triggered")
        f.alarm._cancel_all_timers.assert_not_awaited()
        confirmation = f.manager._send_secure_notification_action_confirmation
        self.assertEqual(confirmation.call_args.kwargs["result"], "failure")
        self.assertEqual(confirmation.call_args.kwargs["reason"], reason)

    async def queued_tap(self, f, action, mutate):
        async with f.alarm._transition_lock:
            task = asyncio.create_task(self.tap(f, action))
            grant = f.registry.inspect(action["action"])
            for _ in range(50):
                if grant.consumed_monotonic is not None or task.done():
                    break
                await asyncio.sleep(0)
            self.assertIsNotNone(grant.consumed_monotonic)
            self.assertFalse(task.done())
            mutate(f)
        await asyncio.wait_for(task, timeout=2)

    async def test_android_and_ios_companion_approve_without_native_profile(self):
        for platform in ("android", "ios"):
            with self.subTest(platform=platform):
                f = self.fixture(platform=platform)
                action = self.issue(f)
                self.assertTrue(action["action"].startswith(notifications.SECURE_ACTION_PREFIX))
                self.assertIn(action["authenticationRequired"], (True, "true"))
                self.assertNotIn("behavior", action)
                self.assertNotIn("rubise_mobile_device_id", f.device)
                await self.tap(f, action)
                self.assertEqual(f.alarm._state, "disarmed")
                f.alarm._cancel_all_timers.assert_awaited_once()
                self.assertEqual(
                    f.manager._send_secure_notification_action_confirmation.call_args.kwargs["result"],
                    "success",
                )

    async def test_unrelated_native_profile_logout_does_not_block_companion(self):
        f = self.fixture()
        auth = Mock()
        auth.has_device_authority.return_value = False
        f.hass.data["home_alarm"]["profile_auth"] = auth
        await self.tap(f, self.issue(f))
        self.assertEqual(f.alarm._state, "disarmed")
        auth.has_device_authority.assert_not_called()

    async def test_authenticated_api_reports_authoritative_action_outcome(self):
        f = self.fixture()
        action = self.issue(f)
        event_factory = lambda _event, data, context=None: types.SimpleNamespace(data=data, context=context)
        context_factory = lambda user_id=None: types.SimpleNamespace(user_id=user_id)
        with patch.object(notifications, "Event", event_factory), patch.object(notifications, "Context", context_factory):
            accepted = await f.manager.async_process_authenticated_mobile_notification_action(
                {"action": action["action"]}, "ha-resident",
            )
        self.assertEqual("completed", accepted["status"])

        f = self.fixture()
        action = self.issue(f)
        f.user["enabled"] = False
        with patch.object(notifications, "Event", event_factory), patch.object(notifications, "Context", context_factory):
            rejected = await f.manager.async_process_authenticated_mobile_notification_action(
                {"action": action["action"]}, "ha-resident",
            )
        self.assertEqual("rejected", rejected["status"])
        self.assertEqual("secure_action_permission_denied", rejected["reason"])

    async def test_returned_grant_survives_cached_outbound_unavailability(self):
        for availability in (False, None):
            with self.subTest(availability=availability):
                f = self.fixture()
                action = self.issue(f)
                f.device["available"] = availability
                await self.tap(f, action)
                self.assertEqual(f.alarm._state, "disarmed")

    async def test_native_profile_authority_is_still_required(self):
        for authority in (None, False, True):
            with self.subTest(authority=authority):
                f = self.fixture(native=True)
                if authority is not None:
                    auth = Mock()
                    auth.has_device_authority.return_value = authority
                    f.hass.data["home_alarm"]["profile_auth"] = auth
                action = self.issue(f)
                await self.tap(f, action)
                if authority:
                    self.assertEqual(f.alarm._state, "disarmed")
                else:
                    self.assert_rejected(f, "profile_login_required")

    async def test_native_target_without_linked_id_cannot_use_companion_exemption(self):
        f = self.fixture(native=True)
        action = self.issue(f)
        f.device.pop("rubise_mobile_device_id")
        await self.tap(f, action)
        self.assert_rejected(f, "secure_action_target_removed")

    async def test_current_policy_assignment_user_and_incident_are_rechecked(self):
        changes = [
            (lambda f: f.storage.data["notifications"]["actionable"].update(
                default_protected_action_policy="rubise_pin"), "secure_action_capability_unavailable"),
            (lambda f: f.storage.data["notifications"]["actionable"].update(enabled=False),
             "secure_action_capability_unavailable"),
            (lambda f: f.storage.data["notifications"].update(enabled=False),
             "secure_action_capability_unavailable"),
            (lambda f: f.device.update(enabled=False), "secure_action_target_removed"),
            (lambda f: f.storage.data["notifications"]["devices"].clear(), "secure_action_target_removed"),
            (lambda f: f.device["companion_security"].update(assigned_user_id="other"),
             "secure_action_user_mismatch"),
            (lambda f: f.device["companion_security"].update(restore_reconciliation_required=True),
             "secure_action_device_mismatch"),
            (lambda f: f.user.update(enabled=False), "secure_action_permission_denied"),
            (lambda f: f.storage.data["users"].clear(), "secure_action_permission_denied"),
            (lambda f: setattr(f.alarm, "_alarm_incident_id", "new-incident"),
             "secure_action_incident_mismatch"),
        ]
        for queued in (False, True):
            for mutate, reason in changes:
                with self.subTest(queued=queued, change=changes.index((mutate, reason))):
                    f = self.fixture()
                    action = self.issue(f)
                    if queued:
                        await self.queued_tap(f, action, mutate)
                    else:
                        mutate(f)
                        await self.tap(f, action)
                    self.assert_rejected(f, reason)

    async def test_native_logout_while_waiting_for_alarm_lock_denies_commit(self):
        f = self.fixture(native=True)
        auth = Mock()
        auth.has_device_authority.return_value = True
        f.hass.data["home_alarm"]["profile_auth"] = auth
        await self.queued_tap(
            f, self.issue(f),
            lambda f: setattr(auth.has_device_authority, "return_value", False),
        )
        self.assert_rejected(f, "profile_login_required")

    async def test_queued_grant_revocation_reload_and_expiry_deny_commit(self):
        for revoke in ("target", "user", "clear", "replace", "expire"):
            with self.subTest(revoke=revoke):
                f = self.fixture()
                action = self.issue(f)
                grant = f.registry.inspect(action["action"])
                mutations = {
                    "target": lambda f: f.registry.invalidate_target(f.target_id),
                    "user": lambda f: f.registry.invalidate_user("resident"),
                    "clear": lambda f: f.registry.clear(),
                    "replace": lambda f: f.hass.data["home_alarm"].pop("secure_notification_actions"),
                    "expire": lambda f: setattr(grant, "expires_monotonic", 0),
                }
                await self.queued_tap(f, action, mutations[revoke])
                self.assert_rejected(f, "secure_action_unknown")

    async def test_duplicate_taps_commit_only_once(self):
        f = self.fixture()
        action = self.issue(f)
        await asyncio.gather(self.tap(f, action), self.tap(f, action))
        self.assertEqual(f.alarm._state, "disarmed")
        f.alarm._cancel_all_timers.assert_awaited_once()
        confirmations = f.manager._send_secure_notification_action_confirmation.call_args_list
        self.assertEqual(sum(c.kwargs["result"] == "success" for c in confirmations), 1)
        self.assertIn("secure_action_already_used", [c.kwargs["reason"] for c in confirmations])

    async def test_revocation_after_commit_does_not_interrupt_disarm(self):
        f = self.fixture()
        original_cancel = f.alarm._cancel_all_timers

        async def revoke_during_commit(**kwargs):
            f.registry.clear()
            await original_cancel(**kwargs)

        f.alarm._cancel_all_timers = AsyncMock(side_effect=revoke_during_commit)
        await self.tap(f, self.issue(f))
        self.assertEqual(f.alarm._state, "disarmed")
        self.assertEqual(
            f.manager._send_secure_notification_action_confirmation.call_args.kwargs["result"],
            "success",
        )

    async def test_explicit_callback_conflicts_reject_without_consuming_grant(self):
        f = self.fixture()
        action = self.issue(f)
        f.registry.set_delivery_context(action["action"], callback_correlation_id="delivery")
        for metadata in (
            {"rubise_action_correlation_id": "wrong"},
            {"rubise_target_device_id": "other-phone"},
        ):
            await self.tap(f, action, **metadata)
            self.assert_rejected(f, "secure_action_device_mismatch")
        f.device["companion_security"]["ha_user_id"] = "ha-resident"
        await self.tap(f, action, user_id="ha-other")
        self.assert_rejected(f, "secure_action_user_mismatch")
        await self.tap(f, action, user_id="ha-resident")
        self.assertEqual(f.alarm._state, "disarmed")

    async def test_preview_uses_action_correlation_not_delivery_receipt(self):
        f = self.fixture()
        action = self.issue(f)
        f.registry.set_delivery_context(action["action"], callback_correlation_id="callback")
        data = {
            "action": action["action"], "rubise_action_correlation_id": "callback",
            "rubise_delivery_id": "receipt",
        }
        self.assertIsNotNone(f.manager.mobile_notification_action_authorization(data, "ha-resident"))
        data.update(rubise_action_correlation_id="wrong", rubise_delivery_id="callback")
        self.assertIsNone(f.manager.mobile_notification_action_authorization(data, "ha-resident"))

    async def test_native_pending_role_review_denies_outstanding_approval(self):
        f = self.fixture(native=True)
        action = self.issue(f)
        f.storage.data["mobile_app"] = {"devices": {
            "native-phone": {"role_request": {"status": "pending_approval"}},
        }}
        await self.tap(f, action)
        self.assert_rejected(f, "role_change_pending")

    async def test_rubise_phone_without_screen_lock_requires_proven_owner_credential(self):
        f = self.fixture(native=True)
        f.user["pin_hash"] = storage_module.hash_pin("0012")
        f.device["rubise_device_secure"] = False
        policy = notifications.resolve_companion_action_policy(f.storage, f.target_id, f.device, "disarm")
        self.assertEqual(("owner_credential", "device_not_secure"), (policy["policy"], policy["source"]))
        f.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(
            has_device_authority=lambda _: True, async_verify_command_owner=AsyncMock(),
        )
        action = self.issue(f)
        self.assertTrue(action["action"].startswith(notifications.SECURE_ACTION_PREFIX))
        self.assertEqual("owner_credential", action["rubise_authorization"])
        self.assertNotIn("behavior", action)
        await self.tap(f, action, reply_text="0012")
        self.assertEqual("triggered", f.alarm._state)
        f.alarm._cancel_all_timers.assert_not_awaited()

        f2 = self.fixture(native=True)
        f2.device["rubise_device_secure"] = True
        secure = self.issue(f2)
        self.assertTrue(secure["action"].startswith(notifications.SECURE_ACTION_PREFIX))
        del f2.device["rubise_device_secure"]  # older app: unchanged secure path
        self.assertEqual("secure_device", notifications.resolve_companion_action_policy(
            f2.storage, f2.target_id, f2.device, "disarm")["policy"])

    async def test_owner_can_choose_the_pin_over_unlocking(self):
        f = self.fixture(native=True)
        f.device["rubise_device_secure"] = True
        for choice in ("pin_keypad", "pin_reply"):
            f.device.setdefault("settings", {})["action_input"] = choice
            policy = notifications.resolve_companion_action_policy(f.storage, f.target_id, f.device, "disarm")
            self.assertEqual(("owner_credential", "action_input"), (policy["policy"], policy["source"]), msg=choice)
        f.device["settings"]["action_input"] = "device_unlock"
        self.assertEqual("secure_device", notifications.resolve_companion_action_policy(
            f.storage, f.target_id, f.device, "disarm")["policy"])

    async def test_owner_grant_cannot_be_claimed_as_an_ordinary_callback(self):
        f = self.fixture(native=True)
        f.device["rubise_device_secure"] = False
        f.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(
            has_device_authority=lambda _: True, async_verify_command_owner=AsyncMock(),
        )
        action = self.issue(f)
        grant = f.registry.inspect(action["action"])
        validator = f.manager.secure_notification_action_validator({}, owner_credential=True)
        self.assertIsNone(validator(grant))
        f.device["companion_security"]["secure_action_enabled"] = False
        self.assertIsNone(validator(grant))
        self.assertIsNotNone(f.manager.secure_notification_action_validator({})(grant))
        f.alarm._alarm_incident_id = "new-incident"
        self.assertEqual("secure_action_incident_mismatch", validator(grant))

    async def test_owner_quick_arm_carries_the_owner_requirement(self):
        f = self.fixture(native=True)
        f.device["rubise_device_secure"] = False
        f.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(
            has_device_authority=lambda _: True, async_verify_command_owner=AsyncMock(),
        )
        action = self.issue(f, event_type="phone_departure_quick_arm_prompt", extra_context={
            "profile_id": "location", "episode_id": "departure", "target_action": "arm_away",
        })
        self.assertEqual("owner_credential", action["rubise_authorization"])
        self.assertTrue(action["action"].startswith(notifications.SECURE_ACTION_PREFIX))
        self.assertNotIn("behavior", action)

    async def test_legacy_native_personal_pin_button_is_not_owner_authentication(self):
        f = self.fixture(native=True)
        f.user["pin_hash"] = storage_module.hash_pin("0012")
        action_id = notifications._register_notification_action(
            f.storage, kind="alarm_disarm_pin", event_type="alarm_triggered",
            device_id=f.target_id, expiration_seconds=600, incident_id="incident", requires_pin=True,
        )
        await self.tap(f, {"action": action_id}, reply_text="0012")
        self.assertEqual("triggered", f.alarm._state)
        f.alarm._cancel_all_timers.assert_not_awaited()

    async def test_pin_reply_preserves_leading_zero_and_wrong_pin_retry(self):
        f = self.fixture(policy="rubise_pin")
        f.user["pin_hash"] = storage_module.hash_pin("0012")
        action = self.issue(f)
        self.assertEqual(action["behavior"], "textInput")
        self.assertFalse(action["action"].startswith(notifications.SECURE_ACTION_PREFIX))
        await self.tap(f, action, reply_text="9999")
        self.assertEqual(f.alarm._state, "triggered")
        self.assertEqual(f.storage.get_lockout_state()["failed_attempts"], 1)
        record = f.storage.data["notifications"]["actionable"]["runtime"]["actions"][action["action"]]
        self.assertEqual(record["result_reason"], "invalid_code")
        self.assertFalse(record.get("used_at"))
        await self.tap(f, action, reply_text="0012")
        self.assertEqual(f.alarm._state, "disarmed")
        self.assertEqual(record["result"], "success")

    def incident_action(self, f, semantic):
        context = {"incident_id": "incident", "sensor_name": "Front Door",
                   "alarm_state": "triggered", "severity": "emergency"}
        prepared = notifications._prepare_notification_delivery(
            f.target_id, f.device, "alarm_triggered", context, storage_data=f.storage.data,
        )
        self.assertTrue(notifications._maybe_add_actionable_payload(
            f.storage, f.target_id, f.device, "alarm_triggered", context, prepared, hass=f.hass,
        ))
        actions = prepared["payload"]["data"]["actions"]
        return next(action for action in actions if action.get("rubise_semantic_kind") == semantic)

    def buttons(self, f, event_type, **extra):
        context = {"incident_id": "incident", "sensor_name": "Front Door",
                   "alarm_state": "triggered", "severity": "emergency", **extra}
        prepared = notifications._prepare_notification_delivery(
            f.target_id, f.device, event_type, context, storage_data=f.storage.data)
        notifications._maybe_add_actionable_payload(
            f.storage, f.target_id, f.device, event_type, context, prepared, hass=f.hass)
        return prepared["payload"]["data"].get("actions", [])

    async def test_every_active_incident_alert_offers_the_incident_buttons(self):
        # An escalation replaces the alert on the phone: without buttons of its
        # own it would take the existing ones away.
        cases = (
            ("alarm_triggered", {}, ["disarm", "silence_siren", "false_alarm"]),
            ("alarm_still_triggered_reminder", {"is_reminder": True}, ["disarm", "silence_siren", "false_alarm"]),
            ("alarm_escalation", {"is_escalation": True}, ["disarm", "silence_siren", "false_alarm"]),
            ("sos_triggered", {}, ["sos_acknowledge", "sos_clear"]),
            ("sos_triggered", {"is_reminder": True}, ["sos_acknowledge", "sos_clear"]),
            ("sos_escalation", {"is_escalation": True}, ["sos_acknowledge", "sos_clear"]),
            ("duress_escalation", {"is_escalation": True, "profile": "duress"}, []),
        )
        for native in (False, True):
            for event_type, extra, expected in cases:
                with self.subTest(event_type, native=native, **extra):
                    f = self.fixture(native=native)
                    f.storage.data["notifications"]["actionable"]["sos"] = {"enabled": True}
                    shown = [action["rubise_semantic_kind"] for action in self.buttons(f, event_type, **extra)]
                    self.assertEqual(expected, [kind for kind in shown if kind != "open"])

    async def test_disarm_from_an_escalation_disarms_the_alarm(self):
        f = self.fixture()
        action = self.buttons(f, "alarm_escalation", is_escalation=True)[0]
        self.assertEqual("disarm", action["rubise_semantic_kind"])
        await self.tap(f, action)
        self.assertEqual("disarmed", f.alarm._state)

    async def test_silence_siren_keeps_the_alarm_triggered_and_quiets_panels(self):
        f = self.fixture()
        fired = []
        f.hass.bus.async_fire = lambda event_type, data=None, **_: fired.append((event_type, data))
        action = self.incident_action(f, "silence_siren")
        self.assertIn(action["authenticationRequired"], (True, "true"))
        await self.tap(f, action)
        self.assertEqual(f.alarm._state, "triggered")
        self.assertEqual(f.alarm._siren_silenced_incident, "incident")
        self.assertIn("home_alarm_siren_silenced", [name for name, _ in fired])
        f.alarm._cancel_all_timers.assert_not_awaited()

    async def test_false_alarm_disarms_and_records_the_incident(self):
        f = self.fixture()
        fired = []
        f.hass.bus.async_fire = lambda event_type, data=None, **_: fired.append((event_type, data))
        logged = []
        original = f.storage.log_user_activity

        async def log(user, action, result, *args, **kwargs):
            logged.append((action, result, (kwargs.get("extra") or {}).get("incident_id")))
            return await original(user, action, result, *args, **kwargs)

        f.storage.log_user_activity = log
        action = self.incident_action(f, "false_alarm")
        await self.tap(f, action)
        self.assertEqual(f.alarm._state, "disarmed")
        self.assertIn(("false_alarm", "success", "incident"), logged)
        self.assertIn("home_alarm_false_alarm", [name for name, _ in fired])

    async def test_incident_actions_need_disarm_permission(self):
        f = self.fixture()
        f.user["permissions"] = {"disarm": False}
        f.user["role"] = "guest"
        action = self.incident_action(f, "silence_siren")
        await self.tap(f, action)
        self.assertIsNone(getattr(f.alarm, "_siren_silenced_incident", None))

    async def test_pin_silence_uses_the_alarm_pin_and_stays_triggered(self):
        f = self.fixture(policy="rubise_pin")
        f.user["pin_hash"] = storage_module.hash_pin("0012")
        action = self.incident_action(f, "silence_siren")
        self.assertEqual(action["behavior"], "textInput")
        await self.tap(f, action, reply_text="9999")
        self.assertIsNone(getattr(f.alarm, "_siren_silenced_incident", None))
        await self.tap(f, action, reply_text="0012")
        self.assertEqual(f.alarm._state, "triggered")
        self.assertEqual(f.alarm._siren_silenced_incident, "incident")

    async def test_incident_actions_are_rejected_once_the_alarm_is_disarmed(self):
        f = self.fixture()
        action = self.incident_action(f, "silence_siren")
        f.alarm._state = "disarmed"
        f.hass.states.set("alarm_control_panel.home_alarm", "disarmed")
        await self.tap(f, action)
        self.assertIsNone(getattr(f.alarm, "_siren_silenced_incident", None))

    async def test_incident_buttons_can_be_turned_off(self):
        f = self.fixture()
        f.storage.data["notifications"]["actionable"]["alarm"].update(
            show_silence_siren=False, show_false_alarm=False)
        context = {"incident_id": "incident", "alarm_state": "triggered", "severity": "emergency"}
        prepared = notifications._prepare_notification_delivery(
            f.target_id, f.device, "alarm_triggered", context, storage_data=f.storage.data,
        )
        notifications._maybe_add_actionable_payload(
            f.storage, f.target_id, f.device, "alarm_triggered", context, prepared, hass=f.hass,
        )
        semantics = [a.get("rubise_semantic_kind") for a in prepared["payload"]["data"]["actions"]]
        self.assertEqual(["disarm"], semantics)

    async def test_pin_reply_cannot_bypass_existing_lockout(self):
        f = self.fixture(policy="rubise_pin")
        f.user["pin_hash"] = storage_module.hash_pin("0012")
        f.storage.data["security"]["pin_lockout"] = {"enabled": True, "max_failures": 1}
        action = self.issue(f)
        await self.tap(f, action, reply_text="9999")
        self.assertTrue(f.storage.get_lockout_state()["locked"])
        await self.tap(f, action, reply_text="0012")
        self.assertEqual(f.alarm._state, "triggered")
        record = f.storage.data["notifications"]["actionable"]["runtime"]["actions"][action["action"]]
        self.assertEqual(record["result_reason"], "lockout_active")

    async def test_secure_quick_arm_keeps_independent_enable_setting(self):
        f = self.fixture()
        f.storage.data["notifications"]["actionable"]["enabled"] = False
        f.alarm._state = f.storage.data["state"] = "disarmed"
        f.storage.data["modes"] = {"armed_away": {"enabled": True, "exit_delay": 0}}
        smart_arm = Mock()
        smart_arm.location_status.return_value = {"runtime": {"location": {
            "episode": {"id": "departure", "trigger_entity": "person.resident"},
        }}}
        smart_arm._get_location_profile.return_value = {"id": "location"}
        smart_arm.location_quick_arm_status.return_value = {"ok": True}
        f.hass.data["home_alarm"]["smart_arm_triggers"] = smart_arm
        action = self.issue(f, event_type="phone_departure_quick_arm_prompt", extra_context={
            "profile_id": "location", "episode_id": "departure", "target_action": "arm_away",
        })
        await self.tap(f, action)
        self.assertEqual(f.alarm._state, "armed_away")
        await f.alarm.async_will_remove_from_hass()

    async def test_pin_quick_arm_rechecks_departure_episode_at_commit(self):
        f = self.fixture(policy="rubise_pin")
        f.user["pin_hash"] = storage_module.hash_pin("0012")
        f.alarm._state = f.storage.data["state"] = "disarmed"
        f.storage.data["modes"] = {"armed_away": {"enabled": True, "exit_delay": 0}}
        episode = {"id": "departure", "trigger_entity": "person.resident"}
        smart_arm = Mock()
        smart_arm.location_status.side_effect = lambda: {
            "runtime": {"location": {"episode": episode}}
        }
        smart_arm._get_location_profile.return_value = {"id": "location"}
        smart_arm.location_quick_arm_status.side_effect = lambda *_args, **_kwargs: {
            "ok": not episode.get("suppressed", False)
        }
        f.hass.data["home_alarm"]["smart_arm_triggers"] = smart_arm
        action = self.issue(f, event_type="phone_departure_quick_arm_prompt", extra_context={
            "profile_id": "location", "episode_id": "departure", "target_action": "arm_away",
        })
        entered = asyncio.Event()
        original = f.alarm.async_execute_card_command

        async def execute(*args, **kwargs):
            entered.set()
            return await original(*args, **kwargs)

        f.alarm.async_execute_card_command = execute
        async with f.alarm._transition_lock:
            task = asyncio.create_task(self.tap(f, action, reply_text="0012"))
            entered_task = asyncio.create_task(entered.wait())
            done, _pending = await asyncio.wait(
                {task, entered_task}, timeout=2, return_when=asyncio.FIRST_COMPLETED,
            )
            if task in done and not entered.is_set():
                record = f.storage.data["notifications"]["actionable"]["runtime"]["actions"][action["action"]]
                self.fail(f"quick arm did not reach alarm boundary: {record.get('result_reason')}")
            self.assertTrue(entered.is_set())
            episode["suppressed"] = True
        await task
        self.assertEqual("disarmed", f.alarm._state)
        record = f.storage.data["notifications"]["actionable"]["runtime"]["actions"][action["action"]]
        self.assertEqual("stale_departure_episode", record["result_reason"])

    async def test_alarm_actions_are_sent_without_waiting_for_persistence(self):
        # A busy system can hold the persistence lock for seconds; the alarm
        # must not wait for it. The records are live in memory meanwhile.
        f = self.fixture(policy="rubise_pin")
        await notifications.async_send_notification(
            f.hass, f.storage, "alarm_triggered",
            {"incident_id": "incident", "alarm_state": "triggered", "sensor_name": "Front Door"},
            target_device_id=f.target_id,
        )
        actions = f.hass.services.calls[0]["payload"]["data"]["actions"]
        self.assertIn("disarm", {action.get("rubise_semantic_kind") for action in actions})
        f.storage.save.assert_not_awaited()
        operations = [call.kwargs.get("operation") for call in f.storage.schedule_save.call_args_list]
        self.assertIn("notification_action_records", operations)

    async def test_real_delivery_and_fallback_do_not_log_or_store_approval_secrets(self):
        for fail_actions in (False, True):
            with self.subTest(fail_actions=fail_actions):
                f = self.fixture()
                f.hass.services.fail_action_payloads = fail_actions
                with self.assertLogs(notifications._LOGGER, level="DEBUG") as logs:
                    targets = await notifications.async_send_notification(
                        f.hass, f.storage, "alarm_triggered",
                        {"incident_id": "incident", "alarm_state": "triggered", "sensor_name": "Front Door"},
                        target_device_id=f.target_id,
                    )
                self.assertEqual(targets, {f.target_id})
                data = f.hass.services.calls[0]["payload"]["data"]
                action = data["actions"][0]
                self.assertTrue(action["action"].startswith(notifications.SECURE_ACTION_PREFIX))
                for secret in (action["action"], data["rubise_action_correlation_id"], data["rubise_delivery_id"]):
                    self.assertNotIn(secret, "\n".join(logs.output))
                    self.assertNotIn(secret, repr(f.storage.data))
                if fail_actions:
                    self.assertIsNone(f.registry.inspect(action["action"]))
                    self.assertNotIn("actions", f.hass.services.calls[-1]["payload"]["data"])
                else:
                    await self.tap(f, action, rubise_action_correlation_id=data["rubise_action_correlation_id"])
                    self.assertEqual(f.alarm._state, "disarmed")


if __name__ == "__main__":
    unittest.main()
