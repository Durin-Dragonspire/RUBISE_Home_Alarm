"""Phone Departure results and action confirmations: types, modes, and quiet duress."""

from __future__ import annotations

import asyncio
import types
import unittest
from importlib import import_module

from tests import test_companion_action_authorization as companion
from tests.test_duress_notification_safety import COMPANION, ORIGIN, PHONE, RESPONDER, _fixture, _trigger
from tests.test_sos_refinement import notifications

subs = import_module(notifications.__name__.rsplit(".", 1)[0] + ".notification_subscriptions")
sync = import_module(notifications.__name__.rsplit(".", 1)[0] + ".notification_settings_sync")
templates = import_module(notifications.__name__.rsplit(".", 1)[0] + ".notification_templates")

MODES = ("silent", "vibrate", "sound")
TYPE_EVENTS = {
    "phone_departure_armed": ("phone_departure_arm_success",),
    "phone_departure_not_armed": (
        "phone_departure_arm_blocked", "phone_departure_arm_failed", "phone_departure_arm_skipped",
    ),
    "phone_departure_quick_arm_prompt": ("phone_departure_quick_arm_prompt",),
    "notification_action_confirmation": (
        "notification_action_result", "notification_action_expired",
        "notification_action_no_longer_applies", "alarm_action_disarm_accepted",
        "alarm_action_disarm_rejected", "alarm_action_silence_accepted",
        "alarm_action_silence_rejected", "entry_delay_action_disarm_accepted",
        "entry_delay_action_disarm_rejected", "sos_action_clear_accepted",
        "sos_action_clear_rejected", "sos_action_acknowledge_accepted",
        "sos_action_acknowledge_rejected",
    ),
}


def _settings(default="vibrate", **event_modes):
    return {
        "notification_mode": default,
        "severity_modes": {"info": "silent", "warning": "sound", "critical": "sound", "emergency": "sound"},
        "event_modes": event_modes,
    }


class ReactiveTypeTests(unittest.TestCase):
    """R2: explicit types that never change who receives the event."""

    def test_every_result_event_has_a_type(self):
        for key, events in TYPE_EVENTS.items():
            self.assertIn(key, subs.SUBSCRIPTION_KEYS)
            self.assertIn(key, subs.DIRECT_SUBSCRIPTION_KEYS)
            for event in events:
                with self.subTest(event=event):
                    self.assertEqual(key, subs.subscription_key_for(event))

    def test_modes_and_switches_sync_for_the_new_types(self):
        for key in TYPE_EVENTS:
            self.assertTrue(sync.valid_path(f"event_modes.{key}"))
            self.assertTrue(sync.valid_path(f"subscriptions.{key}"))

    def test_a_row_is_on_by_default_and_needs_no_rule(self):
        notif = {"devices": {"phone": {"enabled": True, "settings": {}}}, "rules": {}}
        for key in TYPE_EVENTS:
            row = subs.effective_subscription(
                notif, "phone", key, default_rules={}, is_admin=lambda *_: False,
                security_admin_fallback=lambda: [],
                targeted_override=None,
            )
            self.assertTrue(row["on"], key)
            self.assertTrue(row["changeable"], key)
            self.assertTrue(row["available"], key)
            self.assertFalse(row["safety"], key)

    def test_turning_a_type_on_cannot_add_a_device(self):
        notif = {"devices": {
            "other": {"enabled": True, "settings": {"subscriptions": {"phone_departure_armed": True}}},
        }}
        removed, added = subs.apply_subscriptions(
            notif, "phone_departure_armed", {"phone"}, is_admin=lambda *_: True,
        )
        self.assertEqual((set(), set()), (removed, added))

    def test_only_an_explicit_off_stops_a_direct_type(self):
        notif = {"devices": {
            "off": {"enabled": True, "settings": {"subscriptions": {"phone_departure_armed": False}}},
            "default": {"enabled": True, "settings": {}},
        }}
        self.assertTrue(subs.direct_event_opted_out(notif, "phone_departure_arm_success", None, "off"))
        self.assertFalse(subs.direct_event_opted_out(notif, "phone_departure_arm_success", None, "default"))
        # Rule-routed events are not affected by this path.
        self.assertFalse(subs.direct_event_opted_out(notif, "alarm_armed", None, "off"))

    def test_a_household_lock_keeps_a_direct_type_on(self):
        notif = {
            "event_policies": {"phone_departure_armed": {"locked": True}},
            "devices": {"off": {"enabled": True, "settings": {"subscriptions": {"phone_departure_armed": False}}}},
        }
        self.assertFalse(subs.direct_event_opted_out(notif, "phone_departure_arm_success", None, "off"))

    def test_existing_rule_routing_keys_are_unchanged(self):
        self.assertEqual("sos_triggered", subs.subscription_key_for("sos_triggered"))
        # SOS aliases select a mode but must not start filtering recipients.
        self.assertIsNone(subs.subscription_key_for("sos_incident_created_actionable"))
        self.assertEqual("sos_triggered", subs.mode_key_for("sos_incident_created_actionable"))
        self.assertEqual("sos_triggered", subs.mode_key_for("duress_still_active_reminder_actionable"))


class DeliveryAndPanelContractTests(unittest.TestCase):
    def test_departure_results_keep_their_priority_quota(self):
        delivery = import_module(notifications.__name__.rsplit(".", 1)[0] + ".mobile_delivery")
        self.assertLessEqual(
            {"phone_departure_arm_success", "phone_departure_arm_blocked", "phone_departure_arm_failed"},
            delivery.IMPORTANT_VISIBLE_EVENTS,
        )

    def test_the_panel_list_skips_types_it_has_no_label_for(self):
        f = _fixture()
        rows = notifications.panel_device_subscription_rows(f.storage, RESPONDER)
        keys = {row["key"] for row in rows}
        self.assertIn("alarm_armed", keys)
        self.assertFalse(keys & subs.DIRECT_SUBSCRIPTION_KEYS)
        full = {row["key"] for row in notifications.device_subscription_rows_for(f.storage, RESPONDER)}
        self.assertLessEqual(subs.DIRECT_SUBSCRIPTION_KEYS, full)


class ReactiveModeTests(unittest.TestCase):
    """R3: Default is the phone's usual mode; a chosen mode always wins."""

    def test_default_follows_the_usual_mode_for_every_event(self):
        for usual in MODES:
            for events in TYPE_EVENTS.values():
                for event in events:
                    with self.subTest(usual=usual, event=event):
                        self.assertEqual(usual, notifications._resolve_effective_mode(
                            _settings(usual), event_type=event, context={"severity": "warning"},
                        ))

    def test_a_chosen_mode_wins_for_every_event(self):
        for key, events in TYPE_EVENTS.items():
            for mode in MODES:
                for event in events:
                    with self.subTest(event=event, mode=mode):
                        self.assertEqual(mode, notifications._resolve_effective_mode(
                            _settings("vibrate", **{key: mode}), event_type=event, context={},
                        ))

    def test_results_do_not_use_the_urgency_slot(self):
        for events in TYPE_EVENTS.values():
            for event in events:
                inputs = notifications._native_intent_inputs(
                    {}, {"settings": {}}, event, {},
                    {"delivery_context": {"severity": "warning"}}, None,
                )
                self.assertEqual("", inputs["slot"], event)

    def test_sos_confirmations_are_not_emergency_by_default(self):
        for event in ("sos_action_clear_accepted", "sos_action_clear_rejected",
                      "sos_action_acknowledge_accepted", "sos_action_acknowledge_rejected"):
            self.assertEqual("device_default", templates.event_default_delivery_behavior(event))


class PerTypeReminderAndSosTests(unittest.TestCase):
    """2.6: reminders and actionable SOS follow their per-type mode."""

    def test_alarm_reminders_use_their_own_mode(self):
        for event, context in (
            ("alarm_still_triggered_reminder", {}),
            ("alarm_still_triggered_reminder_actionable", {}),
            ("reminder_alarm_active", {}),
            ("alarm_still_active", {}),
            ("alarm_triggered", {"is_reminder": True}),
        ):
            for mode in MODES:
                with self.subTest(event=event, mode=mode):
                    settings = _settings("vibrate", alarm_still_triggered_reminder=mode)
                    self.assertEqual(mode, notifications._resolve_effective_mode(
                        settings, event_type=event, context=context,
                    ))

    def test_alarm_reminders_without_a_choice_stay_on_the_usual_mode(self):
        self.assertEqual("vibrate", notifications._resolve_effective_mode(
            _settings("vibrate"), event_type="alarm_still_triggered_reminder_actionable", context={},
        ))

    def test_actionable_sos_uses_the_sos_mode(self):
        for event in ("sos_incident_created", "sos_incident_created_actionable",
                      "sos_still_active_reminder", "sos_still_active_reminder_actionable"):
            for mode in MODES:
                with self.subTest(event=event, mode=mode):
                    self.assertEqual(mode, notifications._resolve_effective_mode(
                        _settings("vibrate", sos_triggered=mode), event_type=event,
                        context={"severity": "emergency"},
                    ))

    def test_actionable_sos_without_a_choice_keeps_urgency_routing(self):
        settings = _settings("vibrate")
        self.assertEqual("sound", notifications._resolve_effective_mode(
            settings, event_type="sos_incident_created_actionable", context={"severity": "emergency"},
        ))

    def test_a_per_type_mode_can_quiet_duress_but_never_raise_it(self):
        quiet = _settings("silent")
        quiet["severity_modes"]["emergency"] = "silent"
        for event in ("duress_incident_created", "duress_incident_created_actionable",
                      "duress_still_active_reminder", "duress_still_active_reminder_actionable"):
            with self.subTest(event=event):
                self.assertEqual("silent", notifications._resolve_effective_mode(
                    {**quiet, "event_modes": {"sos_triggered": "sound"}},
                    event_type=event, context={"severity": "emergency", "profile": "duress"},
                ))
                self.assertEqual("silent", notifications._resolve_effective_mode(
                    _settings("sound", sos_triggered="silent"),
                    event_type=event, context={"severity": "emergency", "profile": "duress"},
                ))

    def test_raw_sos_event_with_duress_profile_cannot_be_raised(self):
        quiet = _settings("silent")
        quiet["severity_modes"]["emergency"] = "vibrate"
        self.assertEqual("vibrate", notifications._resolve_effective_mode(
            {**quiet, "event_modes": {"sos_triggered": "sound"}}, event_type="sos_triggered",
            context={"severity": "emergency", "profile": "duress"},
        ))


class ReactiveSendTests(unittest.IsolatedAsyncioTestCase):
    """The modes and switches through a real send to a RUBISE phone."""

    def fixture(self):
        f = _fixture()
        device = f.storage.data["notifications"]["devices"][RESPONDER]
        device["settings"] = {
            "notification_mode": "vibrate", "language": "en",
            "severity_modes": {"info": "silent", "warning": "sound", "critical": "sound", "emergency": "sound"},
        }
        f.device = device
        return f

    async def send(self, f, event="phone_departure_arm_success", context=None):
        f.bridge.sent.clear()
        return await notifications.async_send_notification(
            f.hass, f.storage, event,
            {"departure_actor_name": "Alex", "armed_mode": "armed_away", **(context or {})},
            target_device_id=RESPONDER,
        )

    async def test_each_mode_reaches_the_phone(self):
        f = self.fixture()
        for chosen, expected in ((None, "vibrate"), ("silent", "silent"), ("vibrate", "vibrate"), ("sound", "sound")):
            with self.subTest(chosen=chosen):
                f.device["settings"]["event_modes"] = {"phone_departure_armed": chosen} if chosen else {}
                await self.send(f)
                envelope = f.bridge.sent[-1][1]
                self.assertEqual(expected, envelope["presentation"]["behavior"])
                self.assertEqual("phone_departure_armed", envelope["presentation"]["intent"]["k"])
                self.assertEqual("", envelope["presentation"]["intent"]["s"])
                self.assertEqual("", envelope["requested_severity"])

    async def test_switching_a_type_off_skips_only_that_type(self):
        f = self.fixture()
        f.device["settings"]["subscriptions"] = {"phone_departure_armed": False}
        self.assertEqual(set(), await self.send(f))
        self.assertEqual([], f.bridge.sent)
        self.assertEqual({RESPONDER}, await self.send(f, "phone_departure_arm_failed"))

    async def test_recipients_are_unchanged_without_a_choice(self):
        f = self.fixture()
        self.assertEqual({RESPONDER}, await self.send(f))
        self.assertEqual([RESPONDER], [service for service, _ in f.bridge.sent])


class ActionConfirmationTests(unittest.IsolatedAsyncioTestCase):
    """R4: one visible result, in the chosen mode, linked to the acted-on alert."""

    def fixture(self):
        f = _fixture()
        notif = f.storage.data["notifications"]
        notif["actionable"]["enabled"] = True
        notif["actionable"]["confirmations"] = {"enabled": True}
        device = notif["devices"][RESPONDER]
        device["settings"] = {"notification_mode": "vibrate", "language": "en"}
        f.device = device
        f.manager = notifications.HomeAlarmNotificationManager(f.hass, f.storage)
        return f

    def record(self, f, kind="alarm_disarm_pin", **extra):
        actions = f.storage.data["notifications"]["actionable"].setdefault("runtime", {"actions": {}})["actions"]
        actions["RUBISE_ACT"] = {
            "kind": kind, "target_device_id": RESPONDER, "native_delivery_id": "delivery-original",
            "created_at": "2026-11-22T10:00:00+00:00", **extra,
        }
        return "RUBISE_ACT"

    async def confirm(self, f, action_id, result="success", reason=None, **kwargs):
        f.bridge.sent.clear()
        await f.manager._send_notification_action_confirmation(action_id, result=result, reason=reason, **kwargs)
        return f.bridge.sent[-1][1] if f.bridge.sent else None

    async def test_a_final_result_uses_the_chosen_mode(self):
        f = self.fixture()
        for chosen, expected in ((None, "vibrate"), ("silent", "silent"), ("vibrate", "vibrate"), ("sound", "sound")):
            with self.subTest(chosen=chosen):
                f.device["settings"]["event_modes"] = (
                    {"notification_action_confirmation": chosen} if chosen else {}
                )
                envelope = await self.confirm(f, self.record(f))
                self.assertEqual(expected, envelope["presentation"]["behavior"])
                self.assertEqual("notification_action_confirmation", envelope["presentation"]["intent"]["k"])

    async def test_a_result_is_linked_to_the_notification_it_answers(self):
        f = self.fixture()
        envelope = await self.confirm(f, self.record(f))
        self.assertEqual("delivery-original", envelope["action_delivery_id"])
        self.assertFalse(envelope["action_keep_original"])

    async def test_a_failed_action_keeps_the_original_alert(self):
        f = self.fixture()
        envelope = await self.confirm(f, self.record(f), result="failure", reason="invalid_pin")
        self.assertTrue(envelope["action_keep_original"])

    async def test_silencing_keeps_the_open_incident(self):
        f = self.fixture()
        envelope = await self.confirm(f, self.record(f, kind="alarm_silence_pin"))
        self.assertTrue(envelope["action_keep_original"])

    async def test_acknowledging_sos_keeps_the_open_incident(self):
        f = self.fixture()
        envelope = await self.confirm(f, self.record(f, kind="sos_acknowledge"))
        self.assertTrue(envelope["action_keep_original"])

    async def test_the_acknowledgement_switch_stops_only_a_successful_acknowledgement(self):
        f = self.fixture()
        kinds = ("sos_acknowledge", "sos_acknowledge_pin",
                 "sos_reminder_acknowledge", "sos_reminder_acknowledge_pin")
        for kind in kinds:
            self.assertIsNotNone(await self.confirm(f, self.record(f, kind=kind)), kind)
        f.storage.get_sos_config()["incident_policy"] = {"send_acknowledgement_confirmation": False}
        for kind in kinds:
            self.assertIsNone(await self.confirm(f, self.record(f, kind=kind)), kind)
            self.assertIsNotNone(await self.confirm(
                f, self.record(f, kind=kind), result="failure", reason="invalid_pin"), kind)
        for kind in ("sos_clear_pin", "alarm_disarm_pin"):
            self.assertIsNotNone(await self.confirm(f, self.record(f, kind=kind)), kind)

    async def test_a_record_without_a_delivery_is_shown_separately(self):
        f = self.fixture()
        action_id = self.record(f)
        f.storage.data["notifications"]["actionable"]["runtime"]["actions"][action_id].pop("native_delivery_id")
        envelope = await self.confirm(f, action_id)
        self.assertNotIn("action_delivery_id", envelope)

    async def test_the_action_type_switch_stops_the_confirmation(self):
        f = self.fixture()
        f.device["settings"]["subscriptions"] = {"notification_action_confirmation": False}
        self.assertIsNone(await self.confirm(f, self.record(f)))

    async def test_duress_confirmation_stays_silent_generic_and_uses_no_chosen_mode(self):
        f = self.fixture()
        f.device["settings"]["event_modes"] = {"notification_action_confirmation": "sound"}
        envelope = await self.confirm(f, self.record(f, profile="duress"), duress=True)
        self.assertEqual({"severity": "silent", "behavior": "silent", "alarm_stream": False},
                         envelope["presentation"])
        self.assertEqual("notification_action_result", envelope["event_type"])

    async def test_action_records_remember_the_native_delivery(self):
        f = self.fixture()
        action_id = self.record(f)
        record = f.storage.data["notifications"]["actionable"]["runtime"]["actions"][action_id]
        record.pop("native_delivery_id")
        notifications._remember_action_delivery(f.storage, f.hass, [action_id], "delivery-new")
        self.assertEqual("delivery-new", record["native_delivery_id"])


class DirectCommandResultTests(unittest.IsolatedAsyncioTestCase):
    """The app's main path: a signed command, answered by one server result."""

    def fixture(self, kind="alarm_disarm_pin", action="disarm", event_type="alarm_triggered", **metadata):
        f = _fixture()
        notif = f.storage.data["notifications"]
        notif["actionable"]["enabled"] = True
        notif["actionable"]["confirmations"] = {"enabled": True}
        f.device = notif["devices"][RESPONDER]
        f.device["settings"] = {"notification_mode": "vibrate", "language": "en"}
        f.manager = notifications.HomeAlarmNotificationManager(f.hass, f.storage)
        registry = notifications.secure_action_registry(f.hass)
        token, f.grant = registry.create(
            target_id=RESPONDER, user_id="resident", action=action, kind=kind,
            event_type=event_type, metadata=metadata or None,
        )
        return f

    def notice(self, f, outcome="completed", reason=None, duress=False):
        return f.manager.direct_action_result_notice(
            f.grant, outcome=outcome, reason=reason, delivery_id="delivery-original",
            actor="Resident", duress=duress,
        )

    async def send(self, f, notice):
        f.bridge.sent.clear()
        await f.manager._send_secure_notification_action_confirmation(f.grant, **notice)
        return f.bridge.sent[-1][1] if f.bridge.sent else None

    def test_only_a_final_outcome_gets_a_result(self):
        f = self.fixture()
        self.assertEqual("success", self.notice(f)["result"])
        self.assertEqual("failure", self.notice(f, "rejected", "invalid_pin")["result"])
        self.assertEqual("already_disarmed", self.notice(f, "already_in_state")["reason"])
        for outcome in ("expired", "outcome_unknown", "received"):
            self.assertIsNone(self.notice(f, outcome))

    def test_no_result_is_promised_when_confirmations_are_off(self):
        f = self.fixture()
        f.storage.data["notifications"]["actionable"]["confirmations"]["rejected"] = False
        self.assertIsNone(self.notice(f, "rejected", "invalid_pin"))
        self.assertIsNotNone(self.notice(f))

    def test_no_success_is_promised_when_acknowledgement_confirmation_is_off(self):
        f = self.fixture(kind="sos_acknowledge", action="acknowledge", event_type="sos_triggered")
        self.assertIsNotNone(self.notice(f))
        f.storage.get_sos_config()["incident_policy"] = {"send_acknowledgement_confirmation": False}
        self.assertIsNone(self.notice(f))
        self.assertIsNotNone(self.notice(f, "rejected", "invalid_pin"))

    def test_no_result_is_promised_when_the_type_is_off(self):
        f = self.fixture()
        f.device["settings"]["subscriptions"] = {"notification_action_confirmation": False}
        self.assertIsNone(self.notice(f))

    async def test_the_result_uses_the_chosen_mode_and_links_the_alert(self):
        f = self.fixture()
        f.device["settings"]["event_modes"] = {"notification_action_confirmation": "sound"}
        envelope = await self.send(f, self.notice(f))
        self.assertEqual("sound", envelope["presentation"]["behavior"])
        self.assertEqual("delivery-original", envelope["action_delivery_id"])
        self.assertFalse(envelope["action_keep_original"])

    async def test_a_duress_pin_gets_a_silent_generic_result(self):
        f = self.fixture()
        f.device["settings"]["event_modes"] = {"notification_action_confirmation": "sound"}
        envelope = await self.send(f, self.notice(f, duress=True))
        self.assertEqual({"severity": "silent", "behavior": "silent", "alarm_stream": False},
                         envelope["presentation"])
        self.assertEqual("notification_action_result", envelope["event_type"])
        self.assertNotIn("duress", str(envelope["title"]).lower() + str(envelope["body"]).lower())

    async def test_quick_arm_result_names_who_left_and_tells_the_others(self):
        f = self.fixture(kind="phone_departure_quick_arm_pin", action="arm_away",
                         event_type="phone_departure_quick_arm_prompt",
                         profile_id="rule", episode_id="episode", target_action="arm_away")
        calls = []

        async def notify(profile_id, *, acting_device_id):
            calls.append((profile_id, acting_device_id))
            return set()

        f.hass.data["home_alarm"]["smart_arm_triggers"] = types.SimpleNamespace(
            async_notify_quick_arm_armed=notify,
            location_departure_context=lambda profile_id, episode_id: {
                "departure_subject_names": ["Alex", "Sam"], "departure_actor_name": "Alex",
                "armed_mode": "armed_away",
            },
        )
        notice = self.notice(f)
        envelope = await self.send(f, notice)
        self.assertIn("Alex and Sam", envelope["body"])
        f.manager.send_direct_action_result(f.grant, notice)
        for _ in range(100):
            if calls:
                break
            await asyncio.sleep(0)
        self.assertEqual([("rule", RESPONDER)], calls)

    async def test_a_duress_quick_arm_tells_no_one_else(self):
        f = self.fixture(kind="phone_departure_quick_arm_pin", action="arm_away",
                         event_type="phone_departure_quick_arm_prompt", profile_id="rule")
        calls = []

        async def notify(profile_id, *, acting_device_id):
            calls.append(profile_id)

        f.hass.data["home_alarm"]["smart_arm_triggers"] = types.SimpleNamespace(
            async_notify_quick_arm_armed=notify,
        )
        f.manager.send_direct_action_result(f.grant, self.notice(f, duress=True))
        for _ in range(100):
            await asyncio.sleep(0)
        self.assertEqual([], calls)


class SecureConfirmationDeliveryTests(unittest.IsolatedAsyncioTestCase):
    """Runtime-only secure grants link their result too."""

    async def test_secure_grant_keeps_its_native_delivery(self):
        harness = companion.CompanionActionAuthorizationTests()
        f = harness.fixture(native=True)
        action = harness.issue(f)
        notifications._remember_action_delivery(f.storage, f.hass, [action["action"]], "delivery-secure")
        grant = f.registry.inspect(action["action"])
        self.assertEqual("delivery-secure", grant.native_delivery_id)


class DuressStaysQuietThroughDeliveryTests(unittest.IsolatedAsyncioTestCase):
    async def test_duress_delivery_ignores_a_loud_per_type_choice(self):
        f = _fixture()
        for target in (ORIGIN, RESPONDER, COMPANION):
            f.storage.data["notifications"]["devices"][target]["settings"]["event_modes"] = {
                "sos_triggered": "sound",
                "alarm_still_triggered_reminder": "sound",
                "notification_action_confirmation": "sound",
            }
        await _trigger(f, PHONE)
        presentation = dict(f.bridge.sent)[RESPONDER]["presentation"]
        for key in ("alarm_sound", "insistent", "persistent", "style", "intent"):
            self.assertNotIn(key, presentation)
        self.assertNotIn(presentation["severity"], {"critical", "emergency"})


if __name__ == "__main__":
    unittest.main()
