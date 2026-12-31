"""Tasks 2.10 and 2.11: what an alert says, and who it names."""
from __future__ import annotations

import importlib
import types
import unittest
from unittest.mock import AsyncMock, patch

from test_entry_delay_reminders import _TransitionStorage, _transition_alarm, alarm_module
from test_sensor_alerts_expansion import _alert_rule, _routing_manager, notifications


ADMIN = {"id": "alice", "name": "Alice", "role": "admin", "enabled": True}
PHONE_CONTEXT = {
    "source": "rubise_mobile_direct",
    "managed_device_id": "device-alice",
    "request_id": "command-1",
}


def _render(event_type, context, *, language="en", templates=None):
    device = {"service": "phone", "settings": {"language": language}}
    data = {"notifications": {"message_templates": templates or {}}}
    prepared = notifications._prepare_notification_delivery(
        "phone", device, event_type, context, storage_data=data,
    )
    return prepared["title"], prepared["message"]


def _custom(event_type, **fields):
    return {"enabled": True, "language_overrides": {"en": {event_type: fields}}}


def _rule_context(**extra):
    return {
        "sensor": "Front door (Hall)", "sensor_name": "Front door", "state": "on",
        "rule_id": "night", "rule_name": "Rule", "severity": "warning",
        "sensor_alert_copy": "rule", **extra,
    }


class SensorAlertWordingTests(unittest.TestCase):
    """Task 2.10."""

    def test_names_what_the_sensor_did(self):
        cases = {
            "door": "Front door (Hall) was opened",
            "window": "Front door (Hall) was opened",
            "pir": "Front door (Hall) detected motion",
            "water": "Front door (Hall) detected water",
            "smoke": "Front door (Hall) detected smoke",
            "gas": "Front door (Hall) detected gas",
            "vibration": "Front door (Hall) detected activity",
        }
        for sensor_type, expected in cases.items():
            with self.subTest(sensor_type=sensor_type):
                _title, message = _render("sensor_alert", _rule_context(sensor_type=sensor_type))
                self.assertEqual(expected, message)

    def test_home_assistant_device_class_is_used_too(self):
        _title, message = _render("sensor_alert", _rule_context(device_class="moisture"))
        self.assertEqual("Front door (Hall) detected water", message)

    def test_old_confusing_text_is_gone(self):
        title, message = _render("sensor_alert", _rule_context(sensor_type="door"))
        self.assertNotIn("Night", title)
        self.assertNotIn("during", message)
        self.assertNotIn("Rule", message)

    def test_a_tamper_report_never_claims_a_door_opened(self):
        _title, message = _render("sensor_alert", _rule_context(sensor_type="door", event="tamper"))
        self.assertEqual("Front door (Hall) detected activity", message)

    def test_zone_rule_leads_with_the_zone(self):
        _title, message = _render("sensor_alert", _rule_context(sensor_type="door", sensor_alert_zone="Hall"))
        self.assertEqual("Hall: Front door was opened", message)

    def test_each_device_gets_its_own_language(self):
        title, message = _render("sensor_alert", _rule_context(sensor_type="door"), language="de")
        self.assertEqual("⚠️ Sensor-Meldung", title)
        self.assertEqual("Front door (Hall) wurde geöffnet", message)

    def test_every_language_has_the_wording(self):
        from notification_i18n import MESSAGES
        keys = ("sensor_alert_open", "sensor_alert_motion", "sensor_alert_water", "sensor_alert_smoke",
                "sensor_alert_gas", "sensor_alert_test", "alarm_armed_by", "alarm_disarmed_by")
        for language, catalog in MESSAGES.items():
            for key in keys:
                with self.subTest(language=language, key=key):
                    self.assertTrue(catalog[key]["title"])
                    self.assertTrue(catalog[key]["message"])

    def test_custom_message_editor_text_is_kept(self):
        templates = _custom("sensor_alert", title="My title {sensor_name}", message="My text {sensor_name}")
        title, message = _render("sensor_alert", _rule_context(sensor_type="door"), templates=templates)
        self.assertEqual("My title Front door", title)
        self.assertEqual("My text Front door", message)

    def test_custom_title_alone_keeps_the_default_message(self):
        templates = _custom("sensor_alert", title="My title")
        title, message = _render("sensor_alert", _rule_context(sensor_type="door"), templates=templates)
        self.assertEqual("My title", title)
        self.assertEqual("Front door (Hall) was opened", message)

    def test_alert_outside_a_rule_is_unchanged(self):
        title, message = _render("sensor_alert", {
            "force_notification_test": True, "notification_title": "T", "notification_message": "M",
        })
        self.assertEqual(("T", "M"), (title, message))


class TestAlertLabelTests(unittest.TestCase):
    """Task 2.9: the wording half."""

    CONTEXT = {"sensor": "Door", "rule_name": "Door", "severity": "critical", "test": True,
               "sensor_alert_copy": "test", "mode": "Test"}

    def test_says_it_is_a_test_and_that_no_alarm_happened(self):
        title, message = _render("sensor_alert", dict(self.CONTEXT))
        self.assertIn("Test", title)
        self.assertEqual("Test of Door. The alarm was not triggered.", message)

    def test_translated(self):
        title, message = _render("sensor_alert", dict(self.CONTEXT), language="fr")
        self.assertEqual("🧪 Alerte de test", title)
        self.assertIn("Door", message)

    def test_custom_text_cannot_hide_that_it_is_a_test(self):
        templates = _custom("sensor_alert", title="INTRUDER", message="Call the police")
        title, message = _render("sensor_alert", dict(self.CONTEXT), templates=templates)
        self.assertNotIn("INTRUDER", title)
        self.assertNotIn("police", message)

    def test_spoken_version_says_test(self):
        speech = notifications.render_name_free_speech("en", "sensor_alert", dict(self.CONTEXT)) \
            if hasattr(notifications, "render_name_free_speech") else None
        if speech is None:
            from notification_templates import render_name_free_speech
            speech = render_name_free_speech("en", "sensor_alert", dict(self.CONTEXT))
        self.assertIn("Test", speech["title"])
        self.assertNotIn("Door", speech["title"] + speech["body"])


class ActorWordingTests(unittest.TestCase):
    """Task 2.11: the wording half."""

    def test_names_the_person(self):
        _title, message = _render("alarm_disarmed", {"user_name": "Alice"})
        self.assertEqual("Alice disarmed the alarm", message)
        _title, message = _render("alarm_armed", {"user_name": "Alice", "mode": "Away", "armed_mode": "armed_away"})
        self.assertEqual("Alice armed the alarm · Away", message)

    def test_unknown_actor_stays_neutral(self):
        for context in ({}, {"user_name": ""}, {"user_name": "   "}):
            with self.subTest(context=context):
                self.assertEqual("System disarmed", _render("alarm_disarmed", dict(context))[1])

    def test_custom_template_is_kept_and_can_use_the_name(self):
        templates = _custom("alarm_disarmed", message="Off by {user_name}")
        _title, message = _render("alarm_disarmed", {"user_name": "Alice"}, templates=templates)
        self.assertEqual("Off by Alice", message)

    def test_duress_context_never_names_anyone(self):
        _title, message = _render("alarm_disarmed", {})
        self.assertNotIn("Alice", message)


class _RecordingManager:
    def __init__(self):
        self.actors = {}

    def remember_state_actor(self, generation, actor):
        self.actors[generation] = actor


class AlarmActorTests(unittest.IsolatedAsyncioTestCase):
    """Task 2.11: who the alarm reports as having acted."""

    async def asyncSetUp(self):
        self.alarms = []

    async def asyncTearDown(self):
        for alarm in self.alarms:
            await alarm.async_will_remove_from_hass()

    def alarm(self, *, exit_delay=0):
        storage = _TransitionStorage(exit_delay=exit_delay)
        storage.data["notifications"] = {"devices": {
            "target-alice": {"enabled": True, "rubise_mobile_device_id": "device-alice"},
            "target-bob": {"enabled": True, "rubise_mobile_device_id": "device-bob"},
        }}
        alarm = _transition_alarm(storage)
        self.manager = _RecordingManager()
        alarm.hass.data[alarm_module.DOMAIN]["notification_manager"] = self.manager
        self.alarms.append(alarm)
        return alarm

    def last_actor(self):
        return self.manager.actors[max(self.manager.actors)]

    async def test_phone_disarm_names_person_and_device(self):
        alarm = self.alarm()
        await alarm._execute_action_with_context("arm_home", ADMIN, "test", source_context=dict(PHONE_CONTEXT))
        self.manager.actors.clear()
        reason = await alarm._execute_action_with_context("disarm", ADMIN, "test", source_context=dict(PHONE_CONTEXT))
        self.assertIsNone(reason)
        self.assertEqual({"name": "Alice", "target_ids": ["target-alice"]}, self.last_actor())

    async def test_every_app_surface_identifies_its_own_device(self):
        alarm = self.alarm()
        for source in ("rubise_mobile_app", "rubise_mobile_widget", "rubise_mobile_direct"):
            with self.subTest(source=source):
                actor = alarm._notification_actor(ADMIN, {"source": source, "managed_device_id": "device-alice"})
                self.assertEqual(["target-alice"], actor["target_ids"])

    async def test_actor_survives_the_exit_delay(self):
        alarm = self.alarm(exit_delay=30)
        await alarm._execute_action_with_context("arm_away", ADMIN, "test", source_context=dict(PHONE_CONTEXT))
        self.manager.actors.clear()
        await alarm._complete_arming_transition(alarm._transition.transition_id) \
            if hasattr(alarm, "_complete_arming_transition") else await self._finish_exit(alarm)
        self.assertEqual("armed_away", alarm._state)
        self.assertEqual("Alice", self.last_actor()["name"])

    @staticmethod
    async def _finish_exit(alarm):
        transition = alarm._transition
        transition.deadline_monotonic = 0
        await alarm.async_reconcile_alarm_transition(reason="test")

    async def test_automation_and_service_callers_are_not_named(self):
        for source in ("recipe_schedule", "smart_arm_trigger", "location_aware_auto_arm",
                       "home_assistant_service", "mqtt_command", "rubise_control_api"):
            with self.subTest(source=source):
                alarm = self.alarm()
                await alarm._execute_action_with_context("arm_home", ADMIN, "test", source_context={"source": source})
                self.assertEqual({}, self.manager.actors)

    async def test_reserved_identities_are_never_named(self):
        for user_id in ("mqtt", "home_assistant_service"):
            with self.subTest(user_id=user_id):
                alarm = self.alarm()
                actor = alarm._notification_actor(
                    {"id": user_id, "name": "Service"}, {"source": "lovelace_card"},
                )
                self.assertIsNone(actor)

    async def test_a_browser_cannot_claim_to_be_a_phone(self):
        alarm = self.alarm()
        actor = alarm._notification_actor(ADMIN, {
            "source": "lovelace_card", "managed_device_id": "device-bob",
            "notification_target_device_id": "target-bob",
        })
        self.assertEqual({"name": "Alice", "target_ids": []}, actor)

    async def test_later_automatic_change_is_not_credited(self):
        alarm = self.alarm()
        await alarm._execute_action_with_context("arm_home", ADMIN, "test", source_context=dict(PHONE_CONTEXT))
        self.manager.actors.clear()
        await alarm._set_state(alarm_module.STATE_DISARMED, "disarmed")
        self.assertEqual({}, self.manager.actors)

    async def test_actor_is_not_published_on_the_event_bus(self):
        alarm = self.alarm()
        fired = []
        with patch.object(alarm_module, "_fire_internal_bus_event",
                          lambda _hass, name, payload: fired.append((name, payload))):
            await alarm._execute_action_with_context("arm_home", ADMIN, "test", source_context=dict(PHONE_CONTEXT))
        state_events = [payload for name, payload in fired if name == "home_alarm_state_changed"]
        self.assertTrue(state_events)
        for payload in state_events:
            self.assertNotIn("Alice", repr(payload))
            self.assertNotIn("target-alice", repr(payload))

    async def test_duress_disarm_names_nobody_but_treats_origin_like_a_disarm(self):
        alarm = self.alarm()
        await alarm._execute_action_with_context("arm_home", ADMIN, "test", source_context=dict(PHONE_CONTEXT))
        self.manager.actors.clear()
        runtime = {}
        sos = {"enabled": True, "duress_behavior": "silent_disarm", "notification_settings": {}}
        alarm._storage.get_sos_config = lambda: sos
        alarm._storage.get_sos_runtime = lambda: runtime
        duress = {"id": "sos_duress", "name": "SOS / Duress", "_sos": True, "_sos_profile": "duress"}
        await alarm._execute_action_with_context("disarm", duress, "pin", source_context=dict(PHONE_CONTEXT))
        self.assertEqual(alarm_module.STATE_DISARMED, alarm._state)
        actor = self.last_actor()
        self.assertIsNone(actor["name"])
        self.assertEqual(["target-alice"], actor["target_ids"])


class DuressDisarmNoticeTests(unittest.IsolatedAsyncioTestCase):
    """A duress disarm reads exactly like a normal disarm from the same device."""

    asyncSetUp = AlarmActorTests.asyncSetUp
    asyncTearDown = AlarmActorTests.asyncTearDown
    alarm = AlarmActorTests.alarm

    async def disarm(self, source=None, *, assigned="alice", users=(ADMIN,)):
        alarm = self.alarm()
        target = alarm._storage.data["notifications"]["devices"]["target-alice"]
        if assigned:
            target["rubise_assigned_user_id"] = assigned
        alarm._storage.data["users"] = list(users)
        await alarm._execute_action_with_context("arm_home", ADMIN, "test", source_context=dict(PHONE_CONTEXT))
        self.manager.actors.clear()
        runtime = {}
        sos = {"enabled": True, "duress_behavior": "silent_disarm", "notification_settings": {}}
        alarm._storage.get_sos_config = lambda: sos
        alarm._storage.get_sos_runtime = lambda: runtime
        duress = {"id": "sos_duress", "name": "SOS / Duress", "_sos": True, "_sos_profile": "duress"}
        await alarm._execute_action_with_context("disarm", duress, "pin", source_context=dict(source or PHONE_CONTEXT))
        self.assertEqual(alarm_module.STATE_DISARMED, alarm._state)
        return self.manager.actors[max(self.manager.actors)] if self.manager.actors else None

    async def test_a_phone_duress_names_its_assigned_person_like_a_normal_disarm(self):
        self.assertEqual({"name": "Alice", "target_ids": ["target-alice"]}, await self.disarm())

    async def test_every_app_surface_reads_the_same(self):
        for source in ("rubise_mobile_app", "rubise_mobile_notification_direct"):
            with self.subTest(source=source):
                actor = await self.disarm({"source": source, "managed_device_id": "device-alice"})
                self.assertEqual("Alice", actor["name"])

    async def test_a_device_with_no_assigned_person_stays_neutral(self):
        actor = await self.disarm(assigned=None)
        self.assertIsNone(actor["name"])
        self.assertEqual(["target-alice"], actor["target_ids"])

    async def test_a_disabled_assignee_is_not_named(self):
        actor = await self.disarm(users=({**ADMIN, "enabled": False},))
        self.assertIsNone(actor["name"])

    async def test_an_unidentified_source_names_nobody(self):
        self.assertIsNone(await self.disarm({"source": "lovelace_card"}))

    async def test_a_browser_cannot_borrow_a_phones_owner(self):
        self.assertIsNone(await self.disarm({"source": "lovelace_card", "managed_device_id": "device-alice"}))

    async def test_a_fixed_panel_stays_neutral(self):
        self.assertIsNone(await self.disarm({"source": "esphome_alarm_panel", "managed_device_id": "device-alice"}))

    async def test_the_duress_identity_is_never_the_name(self):
        actor = await self.disarm()
        self.assertNotIn("SOS", str(actor["name"]))
        self.assertNotIn("Duress", str(actor["name"]))


class DuressChangedByTests(unittest.IsolatedAsyncioTestCase):
    """The entity's changed_by must not show that a duress PIN was used."""

    asyncSetUp = AlarmActorTests.asyncSetUp
    asyncTearDown = AlarmActorTests.asyncTearDown
    alarm = AlarmActorTests.alarm
    BOB = {"id": "bob", "name": "Bob", "role": "admin", "enabled": True}
    BOB_PHONE = {"source": "rubise_mobile_direct", "managed_device_id": "device-bob"}

    async def armed_by_bob(self, assigned="alice", users=None):
        alarm = self.alarm()
        target = alarm._storage.data["notifications"]["devices"]["target-alice"]
        if assigned:
            target["rubise_assigned_user_id"] = assigned
        alarm._storage.data["users"] = list(users if users is not None else (ADMIN, self.BOB))
        await alarm._execute_action_with_context(
            "arm_home", self.BOB, "test", source_context=dict(self.BOB_PHONE))
        self.assertEqual("Bob", alarm.changed_by)
        return alarm

    async def duress_changed_by(self, source=None, **kwargs):
        alarm = await self.armed_by_bob(**kwargs)
        runtime = {}
        sos = {"enabled": True, "duress_behavior": "silent_disarm", "notification_settings": {}}
        alarm._storage.get_sos_config = lambda: sos
        alarm._storage.get_sos_runtime = lambda: runtime
        duress = {"id": "sos_duress", "name": "SOS / Duress", "_sos": True, "_sos_profile": "duress"}
        await alarm._execute_action_with_context(
            "disarm", duress, "pin", source_context=dict(source or PHONE_CONTEXT))
        self.assertEqual(alarm_module.STATE_DISARMED, alarm._state)
        return alarm.changed_by

    async def test_a_phone_duress_shows_what_a_normal_disarm_from_it_shows(self):
        normal = await self.armed_by_bob()
        await normal._execute_action_with_context("disarm", ADMIN, "test", source_context=dict(PHONE_CONTEXT))
        self.assertEqual(normal.changed_by, await self.duress_changed_by())
        self.assertEqual("Alice", normal.changed_by)

    async def test_every_app_surface_shows_the_assigned_person(self):
        for source in ("rubise_mobile_app", "rubise_mobile_direct", "rubise_mobile_notification_direct"):
            with self.subTest(source=source):
                self.assertEqual("Alice", await self.duress_changed_by(
                    {"source": source, "managed_device_id": "device-alice"}))

    async def test_a_fixed_label_source_shows_its_label(self):
        for source, label in (("home_assistant_service", "Home Assistant service"), ("mqtt_command", "MQTT")):
            with self.subTest(source=source):
                self.assertEqual(label, await self.duress_changed_by({"source": source}))

    async def test_no_known_person_leaves_the_value_alone(self):
        cases = (
            ({"source": "lovelace_card"}, {}),
            ({"source": "lovelace_card", "managed_device_id": "device-alice"}, {}),
            ({"source": "esphome_alarm_panel", "managed_device_id": "panel"}, {}),
            (None, {"assigned": None}),
            (None, {"users": ({**ADMIN, "enabled": False}, self.BOB)}),
        )
        for source, options in cases:
            with self.subTest(source=source, options=options):
                self.assertEqual("Bob", await self.duress_changed_by(source, **options))

    async def test_duress_is_never_the_visible_value(self):
        for source in (PHONE_CONTEXT, {"source": "home_assistant_service"}, {"source": "esphome_alarm_panel"}):
            with self.subTest(source=source):
                shown = str(await self.duress_changed_by(source)).lower()
                self.assertNotIn("duress", shown)
                self.assertNotIn("sos", shown)


class StateChangeNotificationTests(unittest.IsolatedAsyncioTestCase):
    """The manager hands the actor to exactly the state change it belongs to."""

    def manager(self):
        manager = _routing_manager()
        manager._storage.data["modes"] = {}
        manager._stop_all_escalations = AsyncMock()
        return manager

    @staticmethod
    def event(generation, new_state="disarmed"):
        return types.SimpleNamespace(context=None, data={
            "old_state": "armed_home", "new_state": new_state, "state_generation": generation,
        })

    async def fire(self, manager, event):
        send = AsyncMock(return_value=set())
        with patch.object(notifications, "async_send_notification", send), \
                patch.object(notifications, "async_clear_actionable_incident_notifications", AsyncMock()):
            await manager._on_state_changed(event)
        return send.call_args

    async def test_named_actor_and_device_reach_the_notification(self):
        manager = self.manager()
        manager.remember_state_actor(7, {"name": "Alice", "target_ids": ["mine"]})
        call = await self.fire(manager, self.event(7))
        self.assertEqual({"user_name": "Alice"}, call.args[3])
        self.assertEqual({"mine"}, call.kwargs["_acting_target_ids"])

    async def test_actor_is_used_once(self):
        manager = self.manager()
        manager.remember_state_actor(7, {"name": "Alice", "target_ids": ["mine"]})
        await self.fire(manager, self.event(7))
        call = await self.fire(manager, self.event(7))
        self.assertEqual({}, call.args[3])
        self.assertEqual(set(), call.kwargs["_acting_target_ids"])

    async def test_another_state_change_gets_no_name(self):
        manager = self.manager()
        manager.remember_state_actor(7, {"name": "Alice", "target_ids": ["mine"]})
        call = await self.fire(manager, self.event(8))
        self.assertEqual({}, call.args[3])

    async def test_remembered_actors_are_bounded(self):
        manager = self.manager()
        for generation in range(100):
            manager.remember_state_actor(generation, {"name": "Alice", "target_ids": []})
        self.assertLessEqual(len(manager._state_actors), notifications._MAX_REMEMBERED_STATE_ACTORS)


class SkipOwnActionTests(unittest.IsolatedAsyncioTestCase):
    """Task 2.11: the setting is off by default and only ever removes the actor."""

    def manager(self, *, skip=True, event="alarm_disarmed"):
        notif = {
            "enabled": True,
            "groups": {},
            "rules": {event: {"enabled": True, "target": {"groups": [], "devices": ["mine", "other"]}}},
            "devices": {
                "mine": {"enabled": True, "service": "mine",
                         "settings": {"skip_own_actions": True} if skip else {}},
                "other": {"enabled": True, "service": "other", "settings": {"skip_own_actions": True}},
            },
        }
        manager = _routing_manager(notif=notif)
        manager._tearing_down = False
        manager._escalation_tasks = {}
        manager._stop_all_escalations = self._no_op
        return manager

    @staticmethod
    async def _no_op(*_args, **_kwargs):
        return None

    async def deliver(self, manager, event_type, context, acting):
        sent = []

        async def history(*_args, **kwargs):
            sent.append(("skipped", kwargs.get("device_id"), kwargs.get("failure_code")))
            return "history"

        async def adapter(_hass, device, envelope, _payload):
            sent.append(("sent", device["service"], envelope["message"]))
            return types.SimpleNamespace(accepted=True, transport="test", receipt_supported=False)

        async def track(*_args, **_kwargs):
            return "", [], ""

        with patch.object(notifications, "record_notification_history", history), \
                patch.object(notifications, "update_notification_history", self._no_op), \
                patch.object(notifications, "_prepare_delivery_tracking", track), \
                patch.object(notifications.ADAPTER_REGISTRY, "send", adapter):
            await notifications.async_send_notification(
                manager._hass, manager._storage, event_type, context, _acting_target_ids=acting,
            )
        return sent

    async def test_acting_device_with_the_setting_is_skipped(self):
        manager = self.manager()
        sent = await self.deliver(manager, "alarm_disarmed", {"user_name": "Alice"}, {"mine"})
        delivered = [row[1] for row in sent if row[0] == "sent"]
        self.assertEqual(["other"], delivered)
        self.assertIn(("skipped", "mine", "own_action_skipped"), sent)

    async def test_default_off_keeps_every_notification(self):
        manager = self.manager(skip=False)
        sent = await self.deliver(manager, "alarm_disarmed", {"user_name": "Alice"}, {"mine"})
        self.assertEqual(["mine", "other"], sorted(row[1] for row in sent if row[0] == "sent"))

    async def test_unknown_actor_skips_nobody(self):
        manager = self.manager()
        sent = await self.deliver(manager, "alarm_disarmed", {}, set())
        self.assertEqual(["mine", "other"], sorted(row[1] for row in sent if row[0] == "sent"))

    async def test_alarm_sos_and_failure_results_are_never_skipped(self):
        for event in ("alarm_triggered", "sos_triggered", "alarm_action_disarm_rejected", "failed_pin"):
            with self.subTest(event=event):
                manager = self.manager(event=event)
                sent = await self.deliver(manager, event, {"severity": "critical"}, {"mine"})
                self.assertIn("mine", [row[1] for row in sent if row[0] == "sent"])


class SettingContractTests(unittest.TestCase):
    def test_malformed_value_is_dropped(self):
        settings = notifications._ensure_device_settings_schema({"skip_own_actions": "yes"})
        self.assertNotIn("skip_own_actions", settings)

    def test_absent_stays_absent(self):
        self.assertNotIn("skip_own_actions", notifications._ensure_device_settings_schema({}))

    def test_syncs_per_setting(self):
        sync = importlib.import_module(f"{notifications.__package__}.notification_settings_sync")
        self.assertTrue(sync.valid_path("skip_own_actions"))


class PushFallbackSettingTests(unittest.TestCase):
    def test_only_the_three_levels_are_kept(self):
        for level in ("all", "important", "urgent"):
            self.assertEqual(level, notifications._ensure_device_settings_schema(
                {"push_fallback": level})["push_fallback"])
        self.assertNotIn("push_fallback", notifications._ensure_device_settings_schema({"push_fallback": "often"}))
        self.assertNotIn("push_fallback", notifications._ensure_device_settings_schema({}))

    def test_syncs_per_setting_and_survives_reenrolment(self):
        package = notifications.__package__
        self.assertTrue(importlib.import_module(f"{package}.notification_settings_sync").valid_path("push_fallback"))
        self.assertIn("push_fallback", importlib.import_module(f"{package}.mobile_restoration").SETTINGS)
        self.assertIn("push_fallback", importlib.import_module(f"{package}.mobile_setup").OWNER_SETTINGS)


if __name__ == "__main__":
    unittest.main()
