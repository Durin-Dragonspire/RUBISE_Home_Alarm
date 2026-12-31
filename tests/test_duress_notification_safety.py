"""Duress alerts stay quiet, avoid the person's device, and always clear."""

from __future__ import annotations

import asyncio
import copy
import types
import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import AsyncMock

import notification_i18n
from tests import test_companion_action_authorization as companion
from tests.test_sos_refinement import _load_escalation_module, notifications

LOUD_SETTINGS = {
    "notification_mode": "sound",
    "severity_modes": {"info": "sound", "warning": "sound", "critical": "sound", "emergency": "sound"},
    "event_modes": {"sos_triggered": "sound"},
    "allow_volume_override": True,
    "override_severities": {"critical": True, "emergency": True},
    "override_profile": "android_alarm_stream",
    "platform_override": "android",
    "channel": "alarm_stream",
    "language": "en",
    "alarm_presentation": {"style": "full_screen", "sound": "alarm", "persistent": True, "repeat_sound": True},
}
ORIGIN = "rubise_app_phone"
RESPONDER = "rubise_app_responder"
COMPANION = "mobile_app_responder"
PANEL = "rubise_app_panel"


def _native(target_id: str, profile: str, mobile: str) -> dict:
    return {
        "name": target_id, "service": target_id, "target_type": notifications.TARGET_RUBISE_NATIVE_APP,
        "source": "rubise_registration", "enabled": True, "available": True, "lifecycle_state": "active",
        "mobile_app_app_id": "eu.rubise.homealarm", "rubise_profile_id": profile,
        "rubise_mobile_device_id": mobile, "rubise_mobile_status": "active",
        "rubise_assigned_user_id": "resident", "mobile_app_webhook_id": f"webhook-{target_id}",
        "settings": copy.deepcopy(LOUD_SETTINGS),
    }


def _add_panel(f):
    notif = f.storage.data["notifications"]
    notif["devices"][PANEL] = {**_native(PANEL, "profile-panel", "native-panel"),
                               "rubise_assigned_user_id": None,
                               "rubise_usage_profile": "shared_alarm_interface"}
    notif["rules"]["sos_triggered"]["target"]["devices"].append(PANEL)


class _Bridge:
    def __init__(self):
        self.sent: list[tuple[str, dict]] = []

    def handles(self, _target):
        return True

    def submit(self, target, payload):
        self.sent.append((target["service"], payload["data"]["rubise_native_envelope"]))
        return {"accepted": True}


def _fixture():
    f = companion.CompanionActionAuthorizationTests().fixture(native=True)
    notif = f.storage.data["notifications"]
    devices = notif["devices"]
    devices[ORIGIN] = {**_native(ORIGIN, "profile-origin", "native-phone"),
                       "companion_security": devices[ORIGIN]["companion_security"]}
    devices[RESPONDER] = _native(RESPONDER, "profile-responder", "native-responder")
    devices[COMPANION] = {
        "name": "Companion", "service": COMPANION, "target_type": "mobile_app",
        "source": "auto_discovery", "enabled": True, "available": True, "lifecycle_state": "active",
        "settings": copy.deepcopy(LOUD_SETTINGS),
    }
    notif["actionable"]["enabled"] = False
    notif["rules"] = {
        "sos_triggered": {"enabled": True, "target": {"groups": [], "devices": [ORIGIN, RESPONDER, COMPANION]}},
    }
    f.bridge = _Bridge()
    f.hass.data["home_alarm"]["mobile_protocol_manager"] = types.SimpleNamespace(
        _native_delivery_bridge=f.bridge)
    f.storage.get_sos_config().update(enabled=True)
    f.alarm._state = "armed_home"
    f.fired = []
    f.alarm._fire_sos_event_best_effort = lambda name, payload: f.fired.append((name, copy.deepcopy(payload)))
    f.alarm._run_sos_recipe_best_effort = AsyncMock()
    f.alarm._persist_runtime_best_effort = AsyncMock()
    f.alarm._log_sos_audit_best_effort = AsyncMock()
    return f


async def _trigger(f, source=None, *, trigger_type="pin", behavior="silent_duress"):
    source = {"action": "disarm", "profile": "duress", **(source or {})}
    assert await f.alarm._trigger_sos(trigger_type, source, behavior, initiated_by="sos_pin")
    payload = next(data for name, data in reversed(f.fired) if name == "home_alarm_sos_triggered")
    await f.manager._on_sos_triggered(types.SimpleNamespace(
        data=payload, context=types.SimpleNamespace(user_id=None)))
    return payload


async def settle_clears(f):
    """Companion and browser clears run beside the event that caused them."""
    while f.manager._background_tasks:
        await asyncio.gather(*f.manager._background_tasks)


PHONE = {"source": "rubise_mobile_direct", "managed_device_id": "native-phone"}


def _companion_calls(f):
    return [call for call in f.hass.services.calls if call["service"] == COMPANION]


class DuressPresentationTests(unittest.IsolatedAsyncioTestCase):
    """1.12: nothing loud, from any setting or override."""

    def assert_quiet(self, presentation):
        for key in ("alarm_sound", "insistent", "persistent", "style", "intent"):
            self.assertNotIn(key, presentation)
        self.assertFalse(presentation["alarm_stream"])
        self.assertNotIn(presentation["severity"], {"critical", "emergency"})

    async def test_loud_device_settings_never_reach_a_duress_alert(self):
        f = _fixture()
        await _trigger(f, PHONE)
        envelope = dict(f.bridge.sent)[RESPONDER]
        self.assertEqual("duress", envelope["privacy"]["classification"])
        self.assert_quiet(envelope["presentation"])

    async def test_companion_duress_never_uses_the_alarm_stream(self):
        f = _fixture()
        await _trigger(f, PHONE)
        data = _companion_calls(f)[-1]["payload"]["data"]
        self.assertNotEqual("alarm_stream", data.get("channel"))
        self.assertNotIn("critical", str(data.get("push", "")))

    async def test_companion_ios_duress_is_never_a_critical_alert(self):
        f = _fixture()
        settings = f.storage.data["notifications"]["devices"][COMPANION]["settings"]
        settings.update(platform_override="ios", override_profile="ios_critical", channel="default")
        await _trigger(f, PHONE)
        data = _companion_calls(f)[-1]["payload"]["data"]
        self.assertNotIn("critical", str(data.get("push", {}).get("sound", "")))

    async def test_escalation_mode_override_cannot_ring_duress(self):
        f = _fixture()
        await _trigger(f, PHONE)
        f.bridge.sent.clear()
        incident = f.storage.get_sos_runtime()["sos_incident_id"]
        await notifications.async_send_notification(
            f.hass, f.storage, "duress_escalation",
            {"incident_id": incident, "profile": "duress", "severity": "emergency"},
            target_device_id=RESPONDER, mode_override="sound",
        )
        self.assert_quiet(f.bridge.sent[-1][1]["presentation"])

    async def test_behavior_alone_identifies_duress_for_overrides(self):
        notif = {"event_policies": {"sos_triggered": {"ring_through": True}}}
        self.assertIsNone(notifications.resolve_emergency_override(
            notif, {}, "sos_triggered", {"behavior": "silent_disarm"}, severity="emergency"))

    async def test_html5_duress_does_not_demand_interaction(self):
        calls = []

        async def async_call(domain, service, data, **_kwargs):
            calls.append(data)

        hass = types.SimpleNamespace(services=types.SimpleNamespace(
            has_service=lambda *_args: True, async_call=async_call))
        manager = notifications.ADAPTER_REGISTRY.html5
        base = {"message": "m", "title": "t", "notification_id": "n", "delivery_id": "d",
                "requested_severity": "emergency", "context": {}}
        await manager.send(hass, {"entity_id": "notify.a"}, {**base, "privacy": {"classification": "duress"}})
        await manager.send(hass, {"entity_id": "notify.a"}, {**base, "privacy": {"classification": "sensitive"}})
        self.assertNotIn("require_interaction", calls[0])
        self.assertNotIn("urgency", calls[0])
        self.assertTrue(calls[1]["require_interaction"])

    async def test_ordinary_sos_keeps_alarm_presentation_and_override(self):
        f = _fixture()
        await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        envelope = dict(f.bridge.sent)[RESPONDER]
        presentation = envelope["presentation"]
        self.assertEqual("sensitive", envelope["privacy"]["classification"])
        self.assertEqual("emergency", presentation["severity"])
        self.assertTrue(presentation["alarm_sound"])
        self.assertTrue(presentation["insistent"])
        self.assertTrue(presentation["persistent"])
        self.assertEqual("full_screen", presentation["style"])
        self.assertEqual("ring", presentation["intent"]["o"])
        self.assertEqual("alarm_stream", _companion_calls(f)[-1]["payload"]["data"]["channel"])

    async def test_ordinary_alarm_keeps_alarm_presentation(self):
        f = _fixture()
        f.storage.data["notifications"]["rules"]["alarm_triggered"] = {
            "enabled": True, "target": {"groups": [], "devices": [RESPONDER]}}
        await notifications.async_send_notification(
            f.hass, f.storage, "alarm_triggered",
            {"incident_id": "alarm-1", "sensor_name": "Door", "severity": "critical"})
        presentation = f.bridge.sent[-1][1]["presentation"]
        self.assertTrue(presentation["alarm_sound"])
        self.assertEqual("full_screen", presentation["style"])


class SosSourceTests(unittest.IsolatedAsyncioTestCase):
    """A sensor or button source keeps its own profile and name."""

    async def fire(self, f, profile, behavior):
        f.alarm._trigger = AsyncMock(return_value=True)
        source = {"id": "s", "label": "Bedside button", "enabled": True, "kind": "managed_sensor",
                  "config": {"managed_sensor_id": "hid"}, "profile": profile, "behavior": behavior}
        f.storage.data.setdefault("sensor_manager", {}).setdefault("sensors", {})["hid"] = {
            "enabled": True, "sensor_name": "Hidden"}
        self.assertTrue(await f.alarm._handle_sos_source_trigger(source, {"sensor_id": "hid"}))
        payload = next(data for name, data in reversed(f.fired) if name == "home_alarm_sos_triggered")
        await f.manager._on_sos_triggered(types.SimpleNamespace(
            data=payload, context=types.SimpleNamespace(user_id=None)))
        return payload

    async def test_a_duress_source_is_duress_with_every_behavior(self):
        for behavior in ("silent_duress", "incident_only", "loud_panic", "trigger_alarm"):
            with self.subTest(behavior=behavior):
                f = _fixture()
                payload = await self.fire(f, "duress", behavior)
                self.assertEqual("duress", f.storage.get_sos_runtime()["sos_profile"])
                envelope = dict(f.bridge.sent)[RESPONDER]
                self.assertEqual("duress", envelope["privacy"]["classification"])
                self.assertFalse(envelope["presentation"]["alarm_stream"])
                # Nothing public tells it apart, or names the button.
                self.assertNotIn("duress", repr(payload).lower())
                self.assertNotIn("Bedside", repr((payload, envelope, f.storage.get_sos_runtime())))
                self.assertNotIn("Bedside", repr(f.alarm._trigger.await_args_list))

    async def test_an_ordinary_source_is_named(self):
        f = _fixture()
        payload = await self.fire(f, "sos", "trigger_alarm")
        self.assertEqual("sos", payload["profile"])
        self.assertEqual("Bedside button", f.alarm._trigger.await_args.args[0][0]["sensor"])
        self.assertIn("Bedside button", repr(dict(f.bridge.sent)[RESPONDER]))

    async def test_an_ordinary_source_joining_duress_is_not_named(self):
        f = _fixture()
        await _trigger(f, PHONE)
        await self.fire(f, "sos", "standalone_sos")
        self.assertEqual("duress", f.storage.get_sos_runtime()["sos_profile"])
        self.assertNotIn("Bedside", repr((f.fired, f.bridge.sent, f.storage.get_sos_runtime())))


class SosEscalationAgainTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_second_emergency_in_an_open_incident_escalates_again(self):
        f = _fixture()
        module = _load_escalation_module()
        f.storage.data["escalation"] = {"sos": {
            "enabled": True, "delay_seconds": 60, "fire_event": False, "targets": {"devices": [RESPONDER]}}}
        manager = module.EscalationManager(f.hass, f.storage)
        started, sent = [], []
        manager._start_task = lambda _kind, key: started.append(key)

        async def send(_kind, _cfg, ctx, *, repeat_index):
            sent.append(ctx["incident_id"])

        manager._send = send

        async def press():
            await f.alarm._trigger_sos("pin", {"action": "disarm", "profile": "sos"}, "incident_only",
                                       initiated_by="sos_pin")
            payload = next(data for name, data in reversed(f.fired) if name == "home_alarm_sos_triggered")
            await manager._on_sos_triggered(types.SimpleNamespace(
                data=payload, context=types.SimpleNamespace(user_id=None)))
            return next(iter(manager._active_records("sos").items()))

        async def run_due(key):
            manager._active_records("sos")[key]["next_at"] = "2000-01-01T00:00:00+00:00"
            await manager._run("sos", key)

        key, first = await press()
        _key, again = await press()
        self.assertIs(first, again)  # Still waiting: its delay is not restarted.
        await run_due(key)
        self.assertEqual("completed", manager._active_records("sos")[key]["state"])
        await f.alarm._acknowledge_sos("responder")

        _key, renewed = await press()
        self.assertEqual("scheduled", renewed["state"])
        await run_due(key)
        self.assertEqual(2, len(sent))
        self.assertEqual(1, len(set(sent)))
        # A restart does not replay the finished one.
        started.clear()
        await manager.async_restore_pending()
        self.assertEqual([], started)

    async def test_an_emergency_raised_while_the_finished_step_is_saved_is_not_lost(self):
        f = _fixture()
        module = _load_escalation_module()
        f.storage.data["escalation"] = {"sos": {
            "enabled": True, "delay_seconds": 60, "fire_event": False, "targets": {"devices": [RESPONDER]}}}
        await f.alarm._trigger_sos("pin", {"action": "disarm", "profile": "sos"}, "incident_only",
                                   initiated_by="sos_pin")
        manager = module.EscalationManager(f.hass, f.storage)
        incident = f.storage.get_sos_runtime()["sos_incident_id"]
        key = f"sos:{incident}"
        due = {"next_at": "2000-01-01T00:00:00+00:00", "repeat_index": 0, "payload": {"incident_id": incident}}
        manager._active_records("sos")[key] = copy.deepcopy(due)
        sent = []

        async def send(*_args, **_kwargs):
            sent.append(1)

        async def persist(_kind, _key):
            if len(sent) == 1:
                manager._active_records("sos")[key] = copy.deepcopy(due)
            return True

        manager._send = send
        manager._persist_record_until_saved = persist
        await manager._run("sos", key)
        self.assertEqual(2, len(sent))


class DuressOriginTests(unittest.IsolatedAsyncioTestCase):
    """1.13: the device in the attacker's presence is told nothing."""

    async def test_originating_phone_gets_nothing_and_responders_are_told(self):
        f = _fixture()
        await _trigger(f, PHONE)
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})
        self.assertEqual(1, len(_companion_calls(f)))
        records = f.storage.data["notifications"]["history"]["records"]
        self.assertNotIn(ORIGIN, {row.get("resolved_device_id") for row in records})
        self.assertEqual([COMPANION, RESPONDER], sorted(f.storage.get_sos_runtime()["sos_notified_devices"]))

    async def test_identified_origin_leaves_responders_their_own_mode(self):
        f = _fixture()
        await _trigger(f, PHONE)
        self.assertEqual("sound", dict(f.bridge.sent)[RESPONDER]["presentation"]["behavior"])

    async def test_a_vibrating_responder_gets_a_no_sound_severity_for_ios(self):
        f = _fixture()
        settings = f.storage.data["notifications"]["devices"][RESPONDER]["settings"]
        settings["event_modes"] = {"sos_triggered": "vibrate"}
        settings["severity_modes"]["emergency"] = "vibrate"
        await _trigger(f, PHONE)
        presentation = dict(f.bridge.sent)[RESPONDER]["presentation"]
        self.assertEqual(("vibrate", "low"), (presentation["behavior"], presentation["severity"]))

    async def test_reminder_and_targeted_send_skip_the_origin(self):
        f = _fixture()
        await _trigger(f, PHONE)
        f.bridge.sent.clear()
        runtime = f.storage.get_sos_runtime()
        context = {"incident_id": runtime["sos_incident_id"], "profile": "duress",
                   "behavior": "silent_duress", "is_reminder": True, "severity": "emergency"}
        await notifications.async_send_notification(f.hass, f.storage, "sos_triggered", context)
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})
        f.bridge.sent.clear()
        delivered = await notifications.async_send_notification(
            f.hass, f.storage, "sos_triggered", context, target_device_id=ORIGIN)
        self.assertEqual(set(), delivered)
        self.assertEqual([], f.bridge.sent)

    async def test_a_shared_panel_over_the_app_socket_is_the_origin(self):
        f = _fixture()
        await _trigger(f, {"source": "rubise_mobile_app", "managed_device_id": "native-phone"})
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})
        runtime = f.storage.get_sos_runtime()
        self.assertTrue(runtime["sos_origin_identified"])
        self.assertEqual([ORIGIN], runtime["sos_origin_target_ids"])
        records = f.storage.data["notifications"]["history"]["records"]
        self.assertNotIn(ORIGIN, {row.get("resolved_device_id") for row in records})

    async def test_every_phone_command_path_identifies_its_device(self):
        for source in ("rubise_mobile_app", "rubise_mobile_direct", "rubise_mobile_notification_direct"):
            with self.subTest(source=source):
                f = _fixture()
                await _trigger(f, {"source": source, "managed_device_id": "native-phone"})
                runtime = f.storage.get_sos_runtime()
                self.assertEqual((True, [ORIGIN]), (runtime["sos_origin_identified"], runtime["sos_origin_target_ids"]))

    async def test_a_browser_cannot_claim_the_app_socket_source(self):
        f = _fixture()
        f.alarm._resolve_service_action_auth = AsyncMock(return_value=(
            {"id": "sos_duress", "_sos": True, "_sos_profile": "duress"}, "pin", None))
        f.storage.get_sos_config()["duress_behavior"] = "silent_duress"
        # The HTTP card route always passes its own fixed source.
        await f.alarm.async_execute_card_command(
            "disarm", code="4444", source="lovelace_card", request_id="card-1",
            source_context={"source": "rubise_mobile_app", "managed_device_id": "native-responder"})
        self.assertEqual([], f.storage.get_sos_runtime()["sos_origin_target_ids"])

    async def test_notification_pin_reply_identifies_the_origin(self):
        f = _fixture()
        f.alarm._state = "triggered"
        f.alarm._resolve_service_action_auth = AsyncMock(return_value=(
            {"id": "sos_duress", "_sos": True, "_sos_profile": "duress"}, "pin", None))
        f.storage.get_sos_config()["duress_behavior"] = "silent_duress"
        result = await f.alarm.async_execute_card_command(
            "disarm", code="4444", source="notification_action", request_id="action-1",
            source_context={"notification_target_device_id": COMPANION, "notification_action_id": "action-1"})
        self.assertTrue(result["accepted"])
        self.assertEqual([COMPANION], f.storage.get_sos_runtime()["sos_origin_target_ids"])

    async def test_authenticated_action_path_keeps_the_notification_target(self):
        f = _fixture()
        user = {"id": "sos_duress", "name": "SOS", "_sos": True, "_sos_profile": "duress"}
        f.storage.get_sos_config()["duress_behavior"] = "silent_duress"
        reason = await f.alarm._execute_action_with_context(
            "disarm", user, "pin", source_context={
                "source": "notification_action", "notification_target_device_id": COMPANION})
        self.assertFalse(reason)
        self.assertEqual([COMPANION], f.storage.get_sos_runtime()["sos_origin_target_ids"])

    async def test_a_second_trigger_keeps_every_origin_excluded(self):
        f = _fixture()
        await _trigger(f, PHONE)
        await _trigger(f, {"source": "notification_action", "notification_target_device_id": RESPONDER})
        self.assertEqual({ORIGIN, RESPONDER}, set(f.storage.get_sos_runtime()["sos_origin_target_ids"]))
        f.bridge.sent.clear()
        await notifications.async_send_notification(f.hass, f.storage, "sos_triggered", {
            "incident_id": f.storage.get_sos_runtime()["sos_incident_id"], "profile": "duress",
            "is_reminder": True})
        self.assertEqual([], f.bridge.sent)

    async def test_a_later_origin_loses_its_earlier_inbox_row(self):
        f = _fixture()
        await _trigger(f, PHONE)
        records = f.storage.data["notifications"]["history"]["records"]
        self.assertTrue(any(row.get("resolved_device_id") == RESPONDER for row in records))
        await _trigger(f, {"source": "notification_action", "notification_target_device_id": RESPONDER})
        hidden = [row for row in records if row.get("resolved_device_id") == RESPONDER]
        self.assertTrue(hidden)
        self.assertTrue(all(row.get("hidden_from_origin_feed") is True for row in hidden))

    async def test_unknown_origin_tells_everyone_silently(self):
        f = _fixture()
        await _trigger(f, {"source": "lovelace_card"}, trigger_type="card_gesture")
        self.assertEqual({ORIGIN, RESPONDER}, {target for target, _ in f.bridge.sent})
        for _target, envelope in f.bridge.sent:
            self.assertEqual("silent", envelope["presentation"]["behavior"])
            self.assertEqual("silent", envelope["presentation"]["severity"])
        data = _companion_calls(f)[-1]["payload"]["data"]
        self.assertEqual({"sound": "none"}, {"sound": data["push"]["sound"]})

    async def test_a_fixed_panel_is_identified_and_notifies_responders_normally(self):
        f = _fixture()
        await _trigger(f, {"source": "esphome_alarm_panel", "managed_device_id": "panel-1"},
                       trigger_type="esphome")
        self.assertEqual({ORIGIN, RESPONDER}, {target for target, _ in f.bridge.sent})
        self.assertEqual("sound", dict(f.bridge.sent)[RESPONDER]["presentation"]["behavior"])

    async def test_browser_supplied_device_id_cannot_exclude_a_responder(self):
        f = _fixture()
        await _trigger(f, {"source": "lovelace_card", "managed_device_id": "native-responder"},
                       trigger_type="card_gesture")
        self.assertIn(RESPONDER, {target for target, _ in f.bridge.sent})

    async def test_ordinary_sos_still_reaches_the_phone_that_raised_it(self):
        f = _fixture()
        await _trigger(f, {**PHONE, "profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        self.assertEqual({ORIGIN, RESPONDER}, {target for target, _ in f.bridge.sent})

    async def test_escalation_skips_the_origin_without_retrying_forever(self):
        f = _fixture()
        await _trigger(f, PHONE)
        f.bridge.sent.clear()
        escalation = _load_escalation_module()
        manager = escalation.EscalationManager(f.hass, f.storage)
        runtime = f.storage.get_sos_runtime()
        context = {"incident_id": runtime["sos_incident_id"], "profile": "duress", "behavior": "silent_duress"}
        cfg = {"enabled": True, "severity": "emergency", "delay_seconds": 60, "fire_event": False,
               "targets": {"groups": [], "devices": [ORIGIN, RESPONDER]}}
        delivered = await manager._send_notification("sos", cfg, dict(context), repeat_index=1)
        self.assertEqual({RESPONDER}, delivered)
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})
        only_origin = {**cfg, "targets": {"groups": [], "devices": [ORIGIN]}}
        self.assertEqual(set(), await manager._send_notification("sos", only_origin, dict(context), repeat_index=1))

    async def test_rule_with_only_the_origin_records_a_skip_without_a_device_row(self):
        f = _fixture()
        f.storage.data["notifications"]["rules"]["sos_triggered"]["target"]["devices"] = [ORIGIN]
        await _trigger(f, PHONE)
        self.assertEqual([], f.bridge.sent)
        last = f.storage.data["notifications"]["history"]["records"][-1]
        self.assertEqual("skipped", last["status"])
        self.assertIsNone(last["resolved_device_id"])


class DuressConfirmationTests(unittest.IsolatedAsyncioTestCase):
    """R8: a confirmation looks like any other, and never makes a sound."""

    def _action(self, f, *, style, profile="duress", behavior="silent_duress", kind="sos_acknowledge"):
        actionable = notifications._actionable_config(f.storage)
        actionable["enabled"] = True
        actionable["confirmations"] = {"enabled": True, "silent_duress_style": style}
        actionable.setdefault("runtime", {}).setdefault("actions", {})["action-1"] = {
            "kind": kind, "target_device_id": RESPONDER, "profile": profile, "behavior": behavior,
        }
        f.manager._send_notification_action_confirmation = types.MethodType(
            notifications.HomeAlarmNotificationManager._send_notification_action_confirmation, f.manager)

    async def _confirm(self, f, **kwargs):
        await f.manager._send_notification_action_confirmation("action-1", result="success", **kwargs)
        return f.bridge.sent[-1][1] if f.bridge.sent else None

    async def test_every_style_but_none_is_generic_and_silent(self):
        for style in ("generic", "full", "unexpected"):
            with self.subTest(style=style):
                f = _fixture()
                self._action(f, style=style)
                envelope = await self._confirm(f)
                self.assertEqual("notification_action_result", envelope["event_type"])
                self.assertEqual(
                    {"severity": "silent", "behavior": "silent", "alarm_stream": False},
                    envelope["presentation"],
                )
                self.assertEqual("forbidden", envelope["speech"]["presentation"])
                self.assertNotIn("name_free", envelope["speech"])
                self.assertNotIn("duress", str(envelope).lower())

    async def test_none_style_sends_nothing(self):
        f = _fixture()
        self._action(f, style="none")
        self.assertIsNone(await self._confirm(f))

    async def test_duress_pin_on_a_non_duress_button_is_also_quiet(self):
        f = _fixture()
        self._action(f, style="full", profile="", behavior="", kind="alarm_silence_pin")
        envelope = await self._confirm(f, duress=True)
        self.assertEqual("notification_action_result", envelope["event_type"])
        self.assertEqual("silent", envelope["presentation"]["behavior"])

    async def test_silence_and_false_alarm_pin_mark_the_confirmation(self):
        f = _fixture()
        confirm = AsyncMock()
        f.manager._mark_and_confirm_notification_action = confirm
        f.alarm.async_execute_card_command = AsyncMock(return_value={
            "accepted": True, "sos_profile": "duress", "sos_behavior": "silent_duress"})
        f.hass.states.set("alarm_control_panel.home_alarm", "triggered")
        actionable = notifications._actionable_config(f.storage)
        actionable["enabled"] = True
        expires = (notifications.utcnow() + notifications.timedelta(minutes=5)).isoformat()
        actionable.setdefault("runtime", {}).setdefault("actions", {})["RUBISE_ACTION_1"] = {
            "kind": "alarm_silence_pin", "target_device_id": COMPANION, "incident_id": "incident",
            "created_at": notifications.utcnow().isoformat(), "expires_at": expires,
        }
        await f.manager._on_mobile_notification_action(types.SimpleNamespace(
            data={"action": "RUBISE_ACTION_1", "reply_text": "4444", "device_id": COMPANION},
            context=types.SimpleNamespace(user_id=None)))
        confirm.assert_awaited()
        self.assertTrue(confirm.await_args.kwargs.get("duress"))

    async def test_ordinary_confirmation_is_unchanged(self):
        f = _fixture()
        self._action(f, style="generic", profile="sos", behavior="standalone_sos", kind="sos_acknowledge")
        envelope = await self._confirm(f)
        self.assertEqual("sos_action_acknowledge_accepted", envelope["event_type"])
        self.assertNotEqual("silent", envelope["presentation"]["behavior"])


class DuressClearTests(unittest.IsolatedAsyncioTestCase):
    """2.2: when the incident ends, nothing about it stays on a phone."""

    def _clears(self, f):
        return [call for call in f.hass.services.calls
                if call["service"] == COMPANION and call["payload"].get("message") == "clear_notification"]

    async def _clear(self, f, payload):
        await f.manager._on_sos_cleared(types.SimpleNamespace(
            data={"incident_id": payload["incident_id"], "profile": "duress", "behavior": "silent_duress"},
            context=types.SimpleNamespace(user_id=None)))
        await settle_clears(f)

    async def test_companion_alert_is_cleared_in_the_default_display_mode(self):
        f = _fixture()
        payload = await _trigger(f, PHONE)
        tag = _companion_calls(f)[-1]["payload"]["data"]["tag"]
        await self._clear(f, payload)
        self.assertEqual([tag], [call["payload"]["data"]["tag"] for call in self._clears(f)])

    async def test_reminder_and_escalation_share_one_cleared_tag(self):
        f = _fixture()
        payload = await _trigger(f, PHONE)
        context = {"incident_id": payload["incident_id"], "profile": "duress", "behavior": "silent_duress"}
        await notifications.async_send_notification(
            f.hass, f.storage, "sos_triggered", {**context, "is_reminder": True}, target_device_id=COMPANION)
        await notifications.async_send_notification(
            f.hass, f.storage, "duress_escalation", {**context, "severity": "emergency"},
            target_device_id=COMPANION)
        sends = [call for call in _companion_calls(f) if call["payload"].get("message") != "clear_notification"]
        self.assertEqual(3, len(sends))
        self.assertEqual(1, len({call["payload"]["data"]["tag"] for call in sends}))
        await self._clear(f, payload)
        self.assertEqual(1, len(self._clears(f)))
        self.assertEqual({}, {key: value for key, value in notifications._actionable_config(f.storage)
                              .get("runtime", {}).get("incident_tags", {}).items()})

    async def test_native_phones_get_one_resolve_for_the_duress_family(self):
        f = _fixture()
        payload = await _trigger(f, PHONE)
        replacement = dict(f.bridge.sent)[RESPONDER]["replacement_id"]
        f.bridge.sent.clear()
        await self._clear(f, payload)
        resolved = dict(f.bridge.sent)
        self.assertEqual(replacement, resolved[RESPONDER]["replacement_id"])
        self.assertTrue(resolved[RESPONDER]["resolve"])
        self.assertNotIn("sos", resolved[RESPONDER]["title"].lower())
        self.assertNotIn("sos", resolved[RESPONDER]["body"].lower())

    async def _end(self, f):
        f.hass.data["home_alarm"]["notification_manager"] = f.manager
        f.bridge.sent.clear()
        await f.alarm._clear_sos("tester")
        payload = next(data for name, data in reversed(f.fired) if name == "home_alarm_sos_cleared")
        await f.manager._on_sos_cleared(types.SimpleNamespace(
            data=payload, context=types.SimpleNamespace(user_id=None)))
        await settle_clears(f)
        return payload

    async def test_an_origin_that_was_never_told_gets_no_clear(self):
        f = _fixture()
        await _trigger(f, PHONE)
        await self._end(f)
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})

    async def test_an_origin_that_was_told_first_still_gets_the_clear(self):
        f = _fixture()
        await _trigger(f, PHONE)
        # The responder holds the alert, then raises duress itself.
        await _trigger(f, {"source": "notification_action", "notification_target_device_id": RESPONDER})
        await self._end(f)
        self.assertIn(RESPONDER, {target for target, _ in f.bridge.sent})
        self.assertNotIn(ORIGIN, {target for target, _ in f.bridge.sent})

    async def test_an_sos_that_became_duress_still_clears_its_origin(self):
        f = _fixture()
        await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        self.assertIn(ORIGIN, {target for target, _ in f.bridge.sent})
        await _trigger(f, PHONE)
        await self._end(f)
        self.assertIn(ORIGIN, {target for target, _ in f.bridge.sent})

    async def test_an_incident_from_before_the_stored_list_clears_every_phone(self):
        f = _fixture()
        await _trigger(f, PHONE)
        # Started by an older version, which did not record who was never told.
        f.storage.get_sos_runtime().pop("sos_origin_unalerted_target_ids")
        await self._end(f)
        self.assertEqual({ORIGIN, RESPONDER}, {target for target, _ in f.bridge.sent})

    async def test_origin_ids_are_not_added_to_the_cleared_event(self):
        f = _fixture()
        await _trigger(f, {"source": "rubise_mobile_direct", "managed_device_id": "native-phone"})
        payload = await self._end(f)
        self.assertNotIn(ORIGIN, repr(payload))
        self.assertFalse({key for key in payload if "origin" in key})

    async def test_no_alarm_panel_ever_shows_duress(self):
        f = _fixture()
        _add_panel(f)
        await _trigger(f, PHONE)
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})
        runtime = f.storage.get_sos_runtime()
        context = {"incident_id": runtime["sos_incident_id"], "profile": "duress",
                   "behavior": "silent_duress", "severity": "emergency"}
        self.assertEqual(set(), await notifications.async_send_notification(
            f.hass, f.storage, "duress_escalation", context, target_device_id=PANEL))
        await self._end(f)
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})

    async def test_an_unknown_origin_does_not_put_duress_on_a_panel(self):
        f = _fixture()
        _add_panel(f)
        await _trigger(f, {"source": "browser"})
        self.assertNotIn(PANEL, {target for target, _ in f.bridge.sent})
        self.assertIn(RESPONDER, {target for target, _ in f.bridge.sent})

    async def test_a_panel_shows_an_ordinary_sos_and_loses_it_when_that_became_duress(self):
        f = _fixture()
        _add_panel(f)
        await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        self.assertIn(PANEL, {target for target, _ in f.bridge.sent})
        f.bridge.sent.clear()
        await _trigger(f, PHONE)
        self.assertNotIn(PANEL, {target for target, _ in f.bridge.sent})
        await self._end(f)
        self.assertIn(PANEL, {target for target, _ in f.bridge.sent})

    async def test_a_later_incident_is_not_affected_by_an_earlier_origin(self):
        f = _fixture()
        await _trigger(f, PHONE)
        await self._end(f)
        await _trigger(f, {"source": "notification_action", "notification_target_device_id": RESPONDER})
        await self._end(f)
        self.assertEqual({ORIGIN}, {target for target, _ in f.bridge.sent})

    async def test_ordinary_sos_in_compatibility_mode_is_cleared_too(self):
        # 2026-11-26: every display mode clears an ended incident's Companion
        # alerts; the display mode only decides replacement and buttons.
        f = _fixture()
        payload = await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        await f.manager._on_sos_cleared(types.SimpleNamespace(
            data={"incident_id": payload["incident_id"], "profile": "sos", "behavior": "standalone_sos"},
            context=types.SimpleNamespace(user_id=None)))
        await settle_clears(f)
        clears = self._clears(f)
        self.assertTrue(clears)
        self.assertTrue(all(call["payload"]["data"]["tag"].startswith(
            f"rubise_sos_action:{payload['incident_id']}:") for call in clears))


class DuressFeedTests(unittest.IsolatedAsyncioTestCase):
    """The inbox hides a later origin's rows and never reads duress aloud."""

    def _feed(self, rows):
        from tests import test_mobile_feeds as base

        storage = base.Storage()
        storage.data["notifications"]["history"]["records"].extend(rows)
        return base.feeds.mobile_notification_feed(storage, base.Devices(), "profile-one", "ha-alice")

    def _row(self, row_id, **changes):
        from tests import test_mobile_feeds as base

        now = base.history.utcnow().isoformat()
        return {"id": row_id, "expected_mobile_device_id": "mobile-one", "created_at": now,
                "updated_at": now, "status": "accepted", "event_type": "sos_triggered",
                "category": "sos_duress", **changes}

    def test_feed_drops_rows_hidden_from_a_later_origin(self):
        payload = self._feed([self._row("hidden", duress=True, hidden_from_origin_feed=True),
                              self._row("visible", event_type="alarm_armed", category="system")])
        self.assertEqual(["visible"], [item["id"] for item in payload["items"]])

    def test_duress_row_cannot_be_read_aloud_but_sos_can(self):
        items = {item["id"]: item for item in self._feed([
            self._row("duress", duress=True), self._row("sos")])["items"]}
        self.assertEqual("duress", items["duress"]["category"])
        self.assertIsNone(items["duress"]["speech_name_free"])
        self.assertEqual("sos_duress", items["sos"]["category"])
        self.assertIsNotNone(items["sos"]["speech_name_free"])

    async def test_history_marks_duress_rows(self):
        f = _fixture()
        await _trigger(f, PHONE)
        rows = [row for row in f.storage.data["notifications"]["history"]["records"]
                if row.get("resolved_device_id") == RESPONDER]
        self.assertTrue(rows)
        self.assertTrue(all(row.get("duress") is True for row in rows))

    async def test_ordinary_sos_rows_are_not_marked(self):
        f = _fixture()
        await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        rows = f.storage.data["notifications"]["history"]["records"]
        self.assertTrue(rows)
        self.assertFalse(any("duress" in row for row in rows))


class DuressPublicEventTests(unittest.IsolatedAsyncioTestCase):
    """Anything on the event bus can reach automations and the MQTT mirror."""

    ORIGIN_SOURCE = {
        "source": "rubise_mobile_direct", "managed_device_id": "native-phone",
        "notification_target_device_id": ORIGIN, "esphome_node_name": "hall-panel",
        "pending_action_id": "pending-origin",
    }

    def assert_no_origin(self, value):
        for secret in ("native-phone", ORIGIN, "hall-panel", "pending-origin",
                       "binary_sensor.hidden_button", "hidden-sensor"):
            self.assertNotIn(secret, repr(value))

    async def test_no_public_duress_event_carries_the_origin(self):
        f = _fixture()
        await _trigger(f, self.ORIGIN_SOURCE)
        await f.alarm._clear_sos("tester")
        names = {name for name, _payload in f.fired}
        self.assertTrue({"home_alarm_sos_triggered", "rubise_home_alarm_sos_incident_created",
                         "home_alarm_sos_cleared", "rubise_home_alarm_sos_incident_cleared"} <= names)
        for _name, payload in f.fired:
            self.assert_no_origin(payload)

    async def test_recipes_do_not_receive_the_origin(self):
        f = _fixture()
        await _trigger(f, self.ORIGIN_SOURCE)
        await f.alarm._clear_sos("tester")
        # "SOS cleared" reactions never run for duress, so only the start is passed on.
        self.assertEqual(["sos_triggered"],
                         [call.args[0] for call in f.alarm._run_sos_recipe_best_effort.await_args_list])
        for call in f.alarm._run_sos_recipe_best_effort.await_args_list:
            self.assert_no_origin(call.args)

    async def test_a_hidden_duress_sensor_is_not_named_on_the_event(self):
        f = _fixture()
        payload = await _trigger(f, {"entity_id": "binary_sensor.hidden_button", "sensor_id": "hidden-sensor"},
                                 trigger_type="source")
        self.assert_no_origin(payload)
        self.assertNotIn("entity_id", payload)
        self.assertNotIn("sensor_id", payload)

    async def test_responders_still_get_the_same_source_label(self):
        f = _fixture()
        await _trigger(f, {"entity_id": "binary_sensor.hidden_button"}, trigger_type="source")
        envelope = dict(f.bridge.sent)[RESPONDER]
        self.assertEqual("binary_sensor.hidden_button", envelope["context"]["source"])

    async def test_the_origin_is_still_known_inside_home_assistant(self):
        f = _fixture()
        await _trigger(f, self.ORIGIN_SOURCE)
        runtime = f.storage.get_sos_runtime()
        self.assertEqual("native-phone", runtime["sos_trigger_source"]["managed_device_id"])
        self.assertEqual([ORIGIN], runtime["sos_origin_target_ids"])

    async def test_an_ordinary_sos_event_is_unchanged(self):
        f = _fixture()
        source = {"profile": "sos", "managed_device_id": "panel-1", "esphome_node_name": "hall-panel",
                  "entity_id": "binary_sensor.panic", "sensor_id": "panic-1"}
        payload = await _trigger(f, source, trigger_type="source", behavior="standalone_sos")
        self.assertEqual({"action": "disarm", **source}, payload["trigger_source"])
        self.assertEqual("binary_sensor.panic", payload["entity_id"])
        self.assertEqual("panic-1", payload["sensor_id"])
        await f.alarm._clear_sos("tester")
        cleared = next(data for name, data in f.fired if name == "home_alarm_sos_cleared")
        self.assertEqual({"action": "disarm", **source}, cleared["source"])


class DuressSecondTriggerTests(unittest.IsolatedAsyncioTestCase):
    """A later trigger joins the duress incident and never makes it loud."""

    PANIC = {"profile": "sos", "label": "Hall panic", "entity_id": "binary_sensor.hall_panic"}

    def assert_silent_incident(self, f, incident):
        runtime = f.storage.get_sos_runtime()
        self.assertEqual(incident, runtime["sos_incident_id"])
        self.assertEqual(("duress", "silent_duress"), (runtime["sos_profile"], runtime["sos_behavior"]))
        self.assertEqual([ORIGIN], runtime["sos_origin_target_ids"])
        self.assertTrue(runtime["sos_origin_identified"])

    def assert_responder_told_quietly(self, f):
        sent = dict(f.bridge.sent)
        self.assertNotIn(ORIGIN, sent)
        envelope = sent[RESPONDER]
        self.assertEqual("duress", envelope["privacy"]["classification"])
        for key in ("alarm_sound", "insistent", "persistent", "style", "intent"):
            self.assertNotIn(key, envelope["presentation"])
        self.assertFalse(envelope["presentation"]["alarm_stream"])

    async def test_an_ordinary_sos_stays_inside_the_duress_incident(self):
        f = _fixture()
        first = await _trigger(f, PHONE)
        f.bridge.sent.clear()
        payload = await _trigger(f, self.PANIC, trigger_type="source", behavior="standalone_sos")
        self.assert_silent_incident(f, first["incident_id"])
        # Public events show any duress incident as an ordinary silent SOS.
        self.assertEqual(first["incident_id"], payload["incident_id"])
        self.assertEqual(("sos", "standalone_sos"), (payload["profile"], payload["behavior"]))
        self.assert_responder_told_quietly(f)

    async def test_the_same_phone_raising_sos_is_still_not_told(self):
        f = _fixture()
        first = await _trigger(f, PHONE)
        f.bridge.sent.clear()
        await _trigger(f, {**PHONE, "profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        self.assert_silent_incident(f, first["incident_id"])
        self.assert_responder_told_quietly(f)

    async def test_another_persons_sos_reaches_them_quietly_and_they_stay_a_responder(self):
        f = _fixture()
        first = await _trigger(f, PHONE)
        f.bridge.sent.clear()
        await _trigger(f, {"source": "rubise_mobile_direct", "managed_device_id": "native-responder",
                           "profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        self.assert_silent_incident(f, first["incident_id"])
        self.assert_responder_told_quietly(f)

    async def test_a_panic_button_set_to_sound_the_alarm_stays_silent_during_duress(self):
        f = _fixture()
        await _trigger(f, PHONE)
        f.alarm._trigger = AsyncMock(return_value=True)
        f.bridge.sent.clear()
        await _trigger(f, self.PANIC, trigger_type="source", behavior="trigger_alarm")
        f.alarm._trigger.assert_not_awaited()
        self.assert_responder_told_quietly(f)

    async def test_an_alarm_raised_by_a_duress_source_never_carries_its_name(self):
        f = _fixture()
        f.alarm._trigger = AsyncMock(return_value=True)
        source = {"profile": "duress", "label": "Duress button", "entity_id": "binary_sensor.duress_button"}
        await _trigger(f, source, trigger_type="source", behavior="trigger_alarm")
        events = f.alarm._trigger.await_args.args[0]
        self.assertEqual("Alarm", events[0]["sensor"])
        self.assertNotIn("duress", repr(events).lower())

    async def test_an_ordinary_panic_button_keeps_its_name_when_it_raises_the_alarm(self):
        f = _fixture()
        f.alarm._trigger = AsyncMock(return_value=True)
        await _trigger(f, self.PANIC, trigger_type="source", behavior="trigger_alarm")
        self.assertEqual("Hall panic", f.alarm._trigger.await_args.args[0][0]["sensor"])

    async def test_an_ordinary_sos_after_duress_is_recorded_for_the_owner(self):
        f = _fixture()
        await _trigger(f, PHONE)
        f.alarm._log_sos_audit_best_effort.reset_mock()
        await _trigger(f, self.PANIC, trigger_type="source", behavior="trigger_alarm")
        extra = f.alarm._log_sos_audit_best_effort.await_args.kwargs["extra"]
        self.assertEqual("trigger_alarm", extra["requested_behavior"])
        self.assertEqual("duress", extra["profile"])

    async def test_the_phone_sos_button_joins_silently_without_naming_the_phone(self):
        f = _fixture()
        first = await _trigger(f, PHONE)
        f.bridge.sent.clear()
        source = {"source": "rubise_mobile_sos_button", "kind": "sos", "label": "Ana phone",
                  "profile": "sos", "behavior": "loud_panic"}
        payload = await _trigger(f, source, trigger_type="mobile_button", behavior="loud_panic")
        self.assert_silent_incident(f, first["incident_id"])
        self.assert_responder_told_quietly(f)
        self.assertNotIn("Ana phone", repr(payload))
        self.assertNotIn("Ana phone", repr(f.storage.get_sos_runtime()))
        self.assertNotIn("Ana phone", repr(f.bridge.sent))

    async def test_an_acknowledged_incident_reopens_for_a_new_emergency(self):
        f = _fixture()
        await _trigger(f, PHONE)
        await f.alarm._acknowledge_sos("responder")
        await _trigger(f, self.PANIC, trigger_type="source", behavior="standalone_sos")
        runtime = f.storage.get_sos_runtime()
        self.assertEqual("active", runtime["sos_incident_state"])
        self.assertIsNone(runtime["sos_acknowledged_at"])

    async def test_reminders_after_an_ordinary_sos_still_skip_the_origin(self):
        f = _fixture()
        await _trigger(f, PHONE)
        await _trigger(f, self.PANIC, trigger_type="source", behavior="standalone_sos")
        f.bridge.sent.clear()
        runtime = f.storage.get_sos_runtime()
        runtime["sos_next_notification_at"] = "2000-01-01T00:00:00+00:00"
        await f.alarm._maybe_repeat_sos_notification()
        self.assert_responder_told_quietly(f)

    async def test_a_reminder_says_how_long_and_does_not_name_duress(self):
        for profile, source, kwargs in (
            ("duress", PHONE, {}),
            ("sos", self.PANIC, {"trigger_type": "source", "behavior": "standalone_sos"}),
        ):
            with self.subTest(profile=profile):
                f = _fixture()
                await _trigger(f, {**source, "profile": profile}, **kwargs)
                f.bridge.sent.clear()
                f.hass.services.calls.clear()
                runtime = f.storage.get_sos_runtime()
                started = datetime.now(timezone.utc) - timedelta(minutes=5, seconds=10)
                runtime["sos_triggered_at"] = started.isoformat(timespec="seconds")
                runtime["sos_next_notification_at"] = "2000-01-01T00:00:00+00:00"
                await f.alarm._maybe_repeat_sos_notification()
                native = dict(f.bridge.sent)[RESPONDER]
                companion_payload = _companion_calls(f)[0]["payload"]
                for title, body in (
                    (native["title"], native["body"]),
                    (companion_payload["title"], companion_payload["message"]),
                ):
                    self.assertEqual("SOS incident still active", title)
                    self.assertEqual(
                        f"Incident {runtime['sos_incident_id']} has been active for 5 minutes.", body)

    def test_duress_alerts_read_like_sos_alerts_in_every_language(self):
        for language, templates in notification_i18n.MESSAGES.items():
            for event in ("incident_created_actionable", "still_active_reminder",
                          "still_active_reminder_actionable", "escalation"):
                with self.subTest(language=language, event=event):
                    self.assertEqual(templates[f"sos_{event}"], templates[f"duress_{event}"])

    async def test_a_first_alert_with_buttons_does_not_name_duress(self):
        f = _fixture()
        actionable = f.storage.data["notifications"]["actionable"]
        actionable["enabled"] = True
        actionable.setdefault("sos", {})["enabled"] = True
        await _trigger(f, PHONE)
        titles = {dict(f.bridge.sent)[RESPONDER]["title"], _companion_calls(f)[0]["payload"]["title"]}
        self.assertEqual({"SOS emergency active"}, titles)
        self.assert_responder_told_quietly(f)

    async def test_the_clear_after_an_ordinary_sos_still_skips_the_origin(self):
        f = _fixture()
        await _trigger(f, PHONE)
        await _trigger(f, self.PANIC, trigger_type="source", behavior="standalone_sos")
        await DuressClearTests()._end(f)
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})

    async def test_an_escalation_scheduled_before_duress_turns_silent(self):
        f = _fixture()
        payload = await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        await _trigger(f, PHONE)
        f.bridge.sent.clear()
        escalation = _load_escalation_module()
        manager = escalation.EscalationManager(f.hass, f.storage)
        # The durable record still carries the ordinary SOS it was scheduled for.
        context = copy.deepcopy(payload)
        cfg = {"enabled": True, "severity": "emergency", "delay_seconds": 60, "fire_event": False,
               "targets": {"groups": [], "devices": [ORIGIN, RESPONDER]}}
        delivered = await manager._send_notification("sos", cfg, context, repeat_index=1)
        self.assertEqual({RESPONDER}, delivered)
        self.assert_responder_told_quietly(f)
        self.assertEqual("duress", context["profile"])

    async def test_an_escalation_for_another_incident_keeps_its_own_profile(self):
        f = _fixture()
        await _trigger(f, PHONE)
        escalation = _load_escalation_module()
        manager = escalation.EscalationManager(f.hass, f.storage)
        context = {"incident_id": "sos_other", "profile": "sos", "behavior": "standalone_sos"}
        cfg = {"enabled": True, "severity": "emergency", "delay_seconds": 60, "fire_event": False,
               "targets": {"groups": [], "devices": [RESPONDER]}}
        await manager._send_notification("sos", cfg, context, repeat_index=1)
        self.assertEqual("sos", context["profile"])

    async def test_a_restart_keeps_a_never_told_origin_off_the_clear(self):
        f = _fixture()
        await _trigger(f, PHONE)
        # A restart keeps stored data and loses everything held in memory.
        stored = copy.deepcopy(f.storage.get_sos_runtime())
        f.alarm.__dict__.pop("_duress_unalerted_origins", None)
        f.manager.__dict__.pop("_unalerted_origins", None)
        f.storage.get_sos_runtime().clear()
        f.storage.get_sos_runtime().update(stored)
        await DuressClearTests()._end(f)
        self.assertEqual({RESPONDER}, {target for target, _ in f.bridge.sent})

    async def test_a_restart_still_clears_an_origin_that_was_told(self):
        f = _fixture()
        await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        await _trigger(f, PHONE)
        f.alarm.__dict__.pop("_duress_unalerted_origins", None)
        await DuressClearTests()._end(f)
        self.assertIn(ORIGIN, {target for target, _ in f.bridge.sent})

    async def test_the_never_told_list_ends_with_the_incident(self):
        f = _fixture()
        await _trigger(f, PHONE)
        self.assertEqual([ORIGIN], f.storage.get_sos_runtime()["sos_origin_unalerted_target_ids"])
        await DuressClearTests()._end(f)
        self.assertEqual([], f.storage.get_sos_runtime()["sos_origin_unalerted_target_ids"])
        await _trigger(f, {"profile": "sos"}, trigger_type="source", behavior="standalone_sos")
        self.assertEqual([], f.storage.get_sos_runtime()["sos_origin_unalerted_target_ids"])


class EscalationTestMirrorTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_test_escalation_never_reaches_an_event_output_mirror(self):
        f = _fixture()
        f.storage.data["notifications"]["devices"]["siren_mirror"] = {
            "name": "Siren mirror", "target_type": "event_output", "event_output_mode": "notification_mirror",
            "event_type": "drive_siren", "enabled": True, "available": True, "lifecycle_state": "active",
        }
        fired = []
        f.hass.bus.async_fire = lambda name, data=None, **_kwargs: fired.append(name)
        escalation = _load_escalation_module()
        manager = escalation.EscalationManager(f.hass, f.storage)
        cfg = f.storage.data.setdefault("escalation", {}).setdefault("alarm", {})
        cfg.update(enabled=True, severity="emergency", delay_seconds=60, fire_event=False,
                   targets={"groups": ["all"], "devices": []})
        await manager.test_notification("alarm")
        self.assertNotIn("drive_siren", fired)
        self.assertNotIn("siren_mirror", {target for target, _ in f.bridge.sent})


if __name__ == "__main__":
    unittest.main()
