"""Per-device choice of which notifications a phone receives."""
from __future__ import annotations

import ast
import copy
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_home_alarm_subscriptions_test"


def _load_notifications_module():
    package = types.ModuleType(PACKAGE)
    package.__path__ = [str(ROOT)]
    sys.modules[PACKAGE] = package

    homeassistant = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_event = types.ModuleType("homeassistant.helpers.event")
    helpers_storage = types.ModuleType("homeassistant.helpers.storage")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class HomeAssistant:
        pass

    class Event:
        pass

    class Context:
        def __init__(self, user_id=None):
            self.user_id = user_id

    class Store:
        def __init__(self, hass, version, key, **kwargs):
            self.data = None

        async def async_load(self):
            return copy.deepcopy(self.data)

        async def async_save(self, data):
            self.data = data

    core.HomeAssistant = HomeAssistant
    core.Event = Event
    core.Context = Context
    helpers_event.async_track_state_change_event = lambda *args, **kwargs: (lambda: None)
    helpers_event.async_track_time_interval = lambda *args, **kwargs: (lambda: None)
    helpers_storage.Store = Store
    dt.utcnow = lambda: datetime.now(timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    util.dt = dt
    homeassistant.core = core
    homeassistant.helpers = helpers
    homeassistant.util = util
    for name, module in {
        "homeassistant": homeassistant,
        "homeassistant.core": core,
        "homeassistant.helpers": helpers,
        "homeassistant.helpers.event": helpers_event,
        "homeassistant.helpers.storage": helpers_storage,
        "homeassistant.util": util,
        "homeassistant.util.dt": dt,
    }.items():
        sys.modules[name] = module

    spec = importlib.util.spec_from_file_location(f"{PACKAGE}.notifications", ROOT / "notifications.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{PACKAGE}.notifications"] = module
    spec.loader.exec_module(module)
    return module


notifications = _load_notifications_module()
subscriptions = sys.modules[f"{PACKAGE}.notification_subscriptions"]


def _api_function(name):
    tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
    function = next(node for node in tree.body if isinstance(node, ast.FunctionDef) and node.name == name)
    namespace = {"copy": copy, "__package__": PACKAGE, "__name__": f"{PACKAGE}.api"}
    exec(compile(ast.Module(body=[function], type_ignores=[]), str(ROOT / "api.py"), "exec"), namespace)
    return namespace[name]


class FakeStorage:
    def __init__(self, data):
        self.data = data

    def find_user_by_id(self, user_id):
        return next((user for user in self.data.get("users", []) if user.get("id") == user_id), None)


def _phone(user, **settings):
    return {
        "enabled": True,
        "target_type": "mobile_app",
        "service": "notify.mobile_app_x",
        "rubise_assigned_user_id": user,
        "settings": settings,
    }


def _storage(**rules):
    return FakeStorage({
        "users": [
            {"id": "admin", "name": "Admin", "role": "admin", "enabled": True},
            {"id": "kid", "name": "Kid", "role": "user", "enabled": True},
        ],
        "notifications": {
            "enabled": True,
            "devices": {
                "mobile_app_admin": _phone("admin"),
                "mobile_app_kid": _phone("kid"),
                "mobile_app_guest": _phone("kid"),
            },
            "groups": {"all": [], "security_admin": [], "family": ["mobile_app_admin", "mobile_app_kid"]},
            "rules": {
                "alarm_triggered": {"enabled": True, "target": {"groups": ["family"], "devices": []}},
                "alarm_armed": {"enabled": True, "target": {"groups": ["family"], "devices": []}},
                "alarm_disarmed": {"enabled": False, "target": {"groups": ["all"], "devices": []}},
                "failed_pin": {"enabled": True, "target": {"groups": [], "devices": ["mobile_app_kid"]}},
                **rules,
            },
        },
    })


def _choose(storage, device_id, **choices):
    storage.data["notifications"]["devices"][device_id]["settings"]["subscriptions"] = choices


def _rows(storage, device_id):
    return {row["key"]: row for row in notifications.device_subscription_rows_for(storage, device_id)}


class _Sent:
    """Capture who a rule send reaches without running any transport."""

    def __init__(self):
        self.original = notifications.async_send_notification
        self.original_history = notifications.record_notification_history
        self.targets: set[str] = set()
        self.skipped: list[tuple[str, str]] = []

    async def fake_send(self, hass, storage, event_type, context, *, target_device_id=None, **kwargs):
        if target_device_id is not None:
            self.targets.add(target_device_id)
            return {target_device_id}
        return await self.original(hass, storage, event_type, context, **kwargs)

    async def fake_history(self, storage, *, status, failure_code=None, device_id=None, **kwargs):
        if status == "skipped":
            self.skipped.append((device_id, failure_code))

    def __enter__(self):
        notifications.async_send_notification = self.fake_send
        notifications.record_notification_history = self.fake_history
        return self

    def __exit__(self, *exc):
        notifications.async_send_notification = self.original
        notifications.record_notification_history = self.original_history


async def _send(storage, event_type, **context):
    with _Sent() as sent:
        await notifications.async_send_notification(types.SimpleNamespace(), storage, event_type, context)
    return sent


class SubscriptionRuleTests(unittest.TestCase):
    def test_group_events_are_on_by_default_and_can_be_turned_off(self):
        storage = _storage()
        self.assertTrue(_rows(storage, "mobile_app_kid")["alarm_armed"]["on"])
        _choose(storage, "mobile_app_kid", alarm_armed=False)
        row = _rows(storage, "mobile_app_kid")["alarm_armed"]
        self.assertFalse(row["on"])
        self.assertTrue(row["changeable"])
        self.assertEqual(row["via"], ["family"])

    def test_safety_events_stay_on_whatever_the_device_chose(self):
        storage = _storage()
        _choose(storage, "mobile_app_kid", alarm_triggered=False)
        row = _rows(storage, "mobile_app_kid")["alarm_triggered"]
        self.assertTrue(row["on"])
        self.assertFalse(row["changeable"])
        self.assertEqual(row["reason"], "safety")

    def test_admin_lock_makes_an_event_required(self):
        storage = _storage()
        storage.data["notifications"]["event_policies"] = {"alarm_armed": {"locked": True}}
        _choose(storage, "mobile_app_kid", alarm_armed=False)
        row = _rows(storage, "mobile_app_kid")["alarm_armed"]
        self.assertEqual((row["on"], row["changeable"], row["reason"]), (True, False, "admin"))

    def test_opt_in_follows_the_event_policy(self):
        storage = _storage()
        guest = _rows(storage, "mobile_app_guest")
        self.assertFalse(guest["alarm_armed"]["on"])
        self.assertTrue(guest["alarm_armed"]["changeable"])
        # Failed PIN is offered to administrators only by default.
        self.assertEqual(guest["failed_pin"]["reason"], "admins_only")
        self.assertTrue(_rows(storage, "mobile_app_admin")["failed_pin"]["changeable"])
        storage.data["notifications"]["event_policies"] = {"alarm_armed": {"opt_in": "none"}}
        self.assertFalse(_rows(storage, "mobile_app_guest")["alarm_armed"]["changeable"])

    def test_disabled_rules_cannot_be_turned_on(self):
        storage = _storage()
        _choose(storage, "mobile_app_guest", alarm_disarmed=True)
        row = _rows(storage, "mobile_app_guest")["alarm_disarmed"]
        self.assertEqual((row["on"], row["changeable"], row["reason"]), (False, False, "rule_off"))

    def test_device_named_in_a_rule_can_opt_out_unless_locked(self):
        storage = _storage()
        self.assertEqual(_rows(storage, "mobile_app_kid")["failed_pin"]["via"], ["direct"])
        _choose(storage, "mobile_app_kid", failed_pin=False)
        self.assertFalse(_rows(storage, "mobile_app_kid")["failed_pin"]["on"])

    def test_sensor_health_rows_follow_the_sensor_anomaly_rule(self):
        storage = _storage()
        rows = _rows(storage, "mobile_app_admin")
        # Built-in Sensor anomaly goes to Security Admin, which falls back to
        # phones assigned to administrators.
        for key in ("sensor_anomaly", "sensor_offline", "sensor_battery_low", "sensor_tamper"):
            self.assertTrue(rows[key]["on"], key)
            self.assertEqual(rows[key]["via"], ["security_admin"])
        self.assertFalse(_rows(storage, "mobile_app_kid")["sensor_anomaly"]["on"])

    def test_sensor_alert_row_appears_only_for_rule_targets(self):
        storage = _storage()
        self.assertNotIn("sensor_alert", _rows(storage, "mobile_app_kid"))
        storage.data["notifications"]["sensor_alerts"] = {
            "enabled": True,
            "rules": [{"id": "r1", "name": "Night door", "targets": {"groups": ["family"]}}],
        }
        row = _rows(storage, "mobile_app_kid")["sensor_alert"]
        self.assertEqual((row["on"], row["via"]), (True, ["Night door"]))
        self.assertFalse(_rows(storage, "mobile_app_guest").get("sensor_alert", {}).get("changeable", False))

    def test_reminders_map_to_their_own_key(self):
        self.assertEqual(subscriptions.subscription_key_for("alarm_triggered", {"is_reminder": True}),
                         "alarm_still_triggered_reminder")
        self.assertEqual(subscriptions.subscription_key_for("alarm_still_active"), "alarm_still_triggered_reminder")
        self.assertIsNone(subscriptions.subscription_key_for("alarm_escalation"))
        self.assertIsNone(subscriptions.subscription_key_for("duress_incident_created"))


class SamePhoneFallbackTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_refused_rubise_send_falls_back_to_the_same_phones_companion(self):
        storage = _storage()
        storage.data["notifications"]["devices"].update({
            # Its registration no longer matches the RUBISE app at send time.
            "rubise": {"enabled": True, "target_type": "rubise_native_app", "service": "mobile_app_rubise",
                      "rubise_assigned_user_id": "admin", "rubise_mobile_status": "active",
                      "rubise_mobile_device_id": "m1",
                      "mobile_app_webhook_id": "hook", "migrated_from_target_id": "companion"},
            "companion": _phone("admin"),
        })
        original = notifications.async_send_notification
        original_failure = notifications._record_isolated_target_failure
        calls = []

        async def fallback_send(hass, storage, event_type, context, *, target_device_id=None,
                                delivery_reports=None, **kwargs):
            calls.append((target_device_id, kwargs.get("_target_origin", {}).get("type")))
            delivery_reports[target_device_id] = {"accepted": True}
            return {target_device_id}

        async def no_failure_row(*args, **kwargs):
            return None

        notifications.async_send_notification = fallback_send
        notifications._record_isolated_target_failure = no_failure_row
        try:
            reports: dict = {}
            reached = await original(
                types.SimpleNamespace(data={}), storage, "sos_triggered", {"incident_id": "x"},
                target_device_id="rubise", _companion_fallback="companion",
                delivery_reports=reports, propagate_target_errors=True,
            )
            self.assertEqual(calls, [("companion", "same_phone_fallback")])
            self.assertIn("companion", reached)
            self.assertTrue(reports["rubise"]["accepted"])
            self.assertEqual(reports["rubise"]["fallback_target_id"], "companion")
            # Without a linked Companion copy the refusal is reported as before.
            calls.clear()
            with self.assertRaises(ValueError):
                await original(
                    types.SimpleNamespace(data={}), storage, "sos_triggered", {"incident_id": "x"},
                    target_device_id="rubise", delivery_reports={}, propagate_target_errors=True,
                )
            self.assertEqual(calls, [])
        finally:
            notifications.async_send_notification = original
            notifications._record_isolated_target_failure = original_failure

    def test_only_refusals_that_mean_rubise_cannot_take_it_fall_back(self):
        codes = notifications._RUBISE_FALLBACK_CODES
        self.assertIn("rubise_native_target_unavailable", codes)
        self.assertIn("mobile_registration_missing", codes)
        self.assertNotIn("rubise_native_timeout", codes)
        self.assertNotIn("notification_transport_outcome_unknown", codes)


class SubscriptionDeliveryTests(unittest.IsolatedAsyncioTestCase):
    async def test_opt_out_removes_the_device_and_records_why(self):
        storage = _storage()
        storage.data["notifications"]["groups"]["family"].append("mobile_app_guest")
        _choose(storage, "mobile_app_kid", alarm_armed=False)
        sent = await _send(storage, "alarm_armed")
        self.assertEqual(sent.targets, {"mobile_app_admin", "mobile_app_guest"})
        self.assertIn(("mobile_app_kid", "device_unsubscribed"), sent.skipped)

    async def test_safety_event_ignores_opt_out(self):
        storage = _storage()
        _choose(storage, "mobile_app_kid", alarm_triggered=False)
        sent = await _send(storage, "alarm_triggered", incident_id="i1")
        self.assertEqual(sent.targets, {"mobile_app_admin", "mobile_app_kid"})

    async def test_opt_in_adds_the_device(self):
        storage = _storage()
        _choose(storage, "mobile_app_guest", alarm_armed=True)
        sent = await _send(storage, "alarm_armed")
        self.assertEqual(sent.targets, {"mobile_app_admin", "mobile_app_kid", "mobile_app_guest"})

    async def test_restricted_opt_in_is_ignored_for_non_admins(self):
        storage = _storage()
        storage.data["notifications"]["rules"]["failed_pin"]["target"]["devices"] = ["mobile_app_kid", "mobile_app_admin"]
        _choose(storage, "mobile_app_guest", failed_pin=True)
        sent = await _send(storage, "failed_pin")
        self.assertNotIn("mobile_app_guest", sent.targets)

    async def test_master_switch_beats_safety_events(self):
        storage = _storage()
        storage.data["notifications"]["devices"]["mobile_app_kid"]["enabled"] = False
        storage.data["notifications"]["groups"]["family"].append("mobile_app_guest")
        sent = await _send(storage, "alarm_triggered", incident_id="i1")
        self.assertNotIn("mobile_app_kid", sent.targets)

    async def test_device_rows_agree_with_real_sends(self):
        storage = _storage()
        storage.data["notifications"]["groups"]["family"].append("mobile_app_guest")
        cases = [
            ("alarm_armed", {"mobile_app_kid": {"alarm_armed": False}}),
            ("alarm_armed", {"mobile_app_guest": {"alarm_armed": True}}),
            ("alarm_triggered", {"mobile_app_kid": {"alarm_triggered": False}}),
            ("failed_pin", {"mobile_app_admin": {"failed_pin": True}, "mobile_app_kid": {"failed_pin": False}}),
        ]
        for event, choices in cases:
            with self.subTest(event=event, choices=choices):
                case = copy.deepcopy(storage)
                for device_id, choice in choices.items():
                    _choose(case, device_id, **choice)
                sent = await _send(case, event, incident_id="i1")
                expected = {
                    device_id
                    for device_id in case.data["notifications"]["devices"]
                    if _rows(case, device_id)[event]["on"]
                }
                # With one recipient the send goes inline; compare when fanned out.
                if len(expected) > 1:
                    self.assertEqual(sent.targets, expected)


class EmergencyOverrideTests(unittest.TestCase):
    def override(self, event_type, *, policies=None, device=None, severity="critical", context=None, mode=None):
        notif = {"event_policies": policies or {}}
        return notifications.resolve_emergency_override(
            notif, device or {"settings": {"notification_mode": "silent"}}, event_type, context or {},
            severity=severity, mode_override=mode)

    def test_only_sos_rings_through_a_silent_phone_by_default(self):
        ring = {"mode": "sound", "alarm_stream": True, "dnd": True}
        self.assertEqual(self.override("sos_triggered", severity="emergency"), ring)
        self.assertEqual(self.override("sos_escalation", severity="emergency"), ring)
        # Alarms follow each phone's own mode unless the household chooses otherwise.
        self.assertIsNone(self.override("alarm_triggered"))
        self.assertIsNone(self.override("alarm_triggered", context={"is_reminder": True}))
        self.assertIsNone(self.override("alarm_escalation"))
        self.assertIsNone(self.override("alarm_armed", severity="info"))

    def test_household_can_turn_ring_through_off_or_on_per_event(self):
        ring = {"mode": "sound", "alarm_stream": True, "dnd": True}
        policies = {"alarm_triggered": {"ring_through": True}}
        self.assertEqual(self.override("alarm_triggered", policies=policies), ring)
        self.assertEqual(self.override("alarm_escalation", policies=policies), ring)
        self.assertIsNone(self.override("sos_triggered", severity="emergency",
                                        policies={"sos_triggered": {"ring_through": False}}))
        self.assertIsNotNone(self.override("failed_pin", policies={"failed_pin": {"ring_through": True}}))

    def test_ring_through_never_makes_the_phone_louder_than_its_own_mode(self):
        # 2026-11-26: a Vibrate phone rang because ring-through sent "ring".
        # It only passes the phone's Silent and Do Not Disturb now.
        through = notifications._through_silence_override
        ring = {"mode": "sound", "alarm_stream": True, "dnd": True}
        self.assertEqual(through(ring, {"effective_mode": "sound"}, None), ring)
        self.assertEqual(through(ring, {"effective_mode": "vibrate"}, None),
                         {"mode": "vibrate", "alarm_stream": False, "dnd": True})
        self.assertIsNone(through(ring, {"effective_mode": "silent"}, None))
        # An escalation's forced Sound follows the same rule: the phone's own
        # mode, which _resolve_effective_mode already capped it at.
        self.assertEqual(through(ring, {"effective_mode": "vibrate"}, "sound"),
                         {"mode": "vibrate", "alarm_stream": False, "dnd": True})
        self.assertIsNone(through(None, {"effective_mode": "sound"}, None))

    def test_forced_modes_can_only_make_an_alert_quieter_than_the_phone(self):
        resolve = notifications._resolve_effective_mode
        vibrate_phone = {"notification_mode": "vibrate"}
        # An escalation asking for Sound cannot ring a Vibrate phone.
        self.assertEqual(resolve(vibrate_phone, event_type="alarm_escalation", mode_override="sound"), "vibrate")
        # A silent duress alert stays silent whatever the phone is set to.
        self.assertEqual(resolve({"notification_mode": "sound"}, event_type="duress_incident_created",
                                 mode_override="silent"), "silent")

    def test_a_forced_vibrate_never_reaches_a_silent_phone(self):
        # 2026-11-26: an escalation's Vibrate went to a Silent phone as "vibrate".
        through = notifications._through_silence_override
        vibrate = {"mode": "vibrate", "alarm_stream": False, "dnd": False}
        self.assertIsNone(through(vibrate, {"effective_mode": "silent"}, "vibrate"))
        self.assertIsNone(through(vibrate, {"effective_mode": ""}, "vibrate"))
        self.assertEqual(through(vibrate, {"effective_mode": "vibrate"}, "vibrate"), vibrate)
        # A Sound phone told to vibrate vibrates; it is not raised to a ring.
        self.assertEqual(through(vibrate, {"effective_mode": "sound"}, "vibrate"), vibrate)

    def test_escalations_follow_the_mode_chosen_for_their_incident(self):
        # 2026-11-26: a phone set to Silent for alarms rang for the escalation.
        resolve = notifications._resolve_effective_mode
        phone = notifications._ensure_device_settings_schema({
            "notification_mode": "sound",
            "event_modes": {"alarm_triggered": "silent", "sos_triggered": "vibrate"},
        })
        context = {"severity": "emergency"}
        self.assertEqual(resolve(phone, event_type="alarm_escalation", context=context), "silent")
        self.assertEqual(resolve(phone, event_type="sos_escalation", context=context), "vibrate")
        quiet = notifications._ensure_device_settings_schema({"notification_mode": "silent"})
        for event in ("alarm_escalation", "sos_escalation", "duress_escalation"):
            self.assertEqual(resolve(quiet, event_type=event, context=context), "silent", event)
        self.assertEqual(subscriptions.mode_key_for("alarm_escalation"), "alarm_triggered")
        self.assertEqual(subscriptions.mode_key_for("duress_escalation"), "sos_triggered")
        # Who receives an escalation is unchanged: it has no subscription.
        self.assertIsNone(subscriptions.subscription_key_for("alarm_escalation"))

    def test_ring_through_follows_the_phones_final_alarm_behavior(self):
        # The phone's alarm alert sound is part of its own setting.
        def override(usual, alarm_sound, *, chosen=None, forced=None, event="sos_triggered"):
            device = {"settings": {"notification_mode": usual,
                                   "alarm_presentation": {"style": "notification", "sound": alarm_sound}}}
            prepared = {"effective_mode": usual, "chosen_type_mode": chosen,
                        "delivery_context": {"severity": "emergency"}}
            return notifications._native_intent_inputs(
                {"event_policies": {}}, device, event, {"severity": "emergency"}, prepared, forced,
            )["override"]

        ring = {"mode": "sound", "alarm_stream": True, "dnd": True}
        # A usual-Silent phone whose alarm sound is "notification" still rings through.
        self.assertEqual(override("silent", "notification"), ring)
        # A usual-Vibrate phone with the alarm siren on gets "ring", not "vibrate".
        self.assertEqual(override("vibrate", "alarm"), ring)
        # "Same as notification settings" keeps the usual mode.
        self.assertEqual(override("vibrate", "default")["mode"], "vibrate")
        self.assertIsNone(override("silent", "default"))
        # An alarm sound set to Silent wins over a Sound usual mode.
        self.assertIsNone(override("sound", "silent"))
        # A mode chosen for the type caps the alarm sound.
        self.assertIsNone(override("silent", "alarm", chosen="silent"))
        self.assertEqual(override("vibrate", "alarm", chosen="vibrate")["mode"], "vibrate")
        # An escalation's forced Vibrate caps it as well.
        self.assertEqual(override("vibrate", "alarm", forced="vibrate", event="sos_escalation")["mode"],
                         "vibrate")

    def test_missing_severity_modes_are_filled_from_the_usual_mode_never_louder(self):
        # 2026-11-26: a Vibrate or Silent phone was filled in with Emergency = Sound.
        resolve = notifications.resolve_effective_notification_mode
        for usual in ("silent", "vibrate", "sound"):
            filled = notifications._ensure_device_settings_schema({"notification_mode": usual})
            self.assertEqual(filled["severity_modes"]["info"], "silent", usual)
            for severity in ("warning", "critical", "emergency"):
                self.assertEqual(filled["severity_modes"][severity], usual, (usual, severity))
                self.assertEqual(resolve(filled, {"severity": severity}), usual, (usual, severity))
        # Only missing entries are filled; stored values are the phone's settings.
        partial = notifications._ensure_device_settings_schema(
            {"notification_mode": "vibrate", "severity_modes": {"emergency": "sound", "info": "sound"}})
        self.assertEqual(partial["severity_modes"],
                         {"info": "sound", "warning": "vibrate", "critical": "vibrate", "emergency": "sound"})
        self.assertEqual(resolve(partial, {"severity": "emergency"}), "sound")

    def test_quiet_companion_modes_never_use_the_noisy_default_channel(self):
        # 2026-11-26: Android Companion ignores push.sound, so Silent rang on
        # the "default" channel.
        build = notifications.build_notification_data_for_mode
        for platform in ("android", "unknown", "ios"):
            device = {"settings": {"platform_override": platform, "channel": "default"}}
            silent = build("silent", device, {})
            self.assertEqual((silent["channel"], silent["importance"]), ("rubise_silent", "low"), platform)
            vibrate = build("vibrate", device, {})
            self.assertEqual(vibrate["channel"], "rubise_vibrate", platform)
            self.assertEqual(vibrate["importance"], "low", platform)
            self.assertIn("vibrationPattern", vibrate)
            # The Sound path keeps the device's channel.
            sound = build("sound", device, {})
            self.assertEqual(sound["channel"], "default", platform)
            self.assertNotIn("importance", sound)

    def test_ios_critical_alerts_only_for_a_sound_phone(self):
        device = {"settings": {"platform_override": "ios"}}
        data = notifications.build_notification_data_for_mode(
            "sound", device, {"severity": "emergency"}, override=True, override_profile="ios_critical")
        self.assertEqual(data["push"]["sound"], {"name": "default", "critical": 1, "volume": 1.0})
        for quiet in ("vibrate", "silent"):
            data = notifications.build_notification_data_for_mode(
                quiet, device, {"severity": "emergency"}, override=True, override_profile="ios_critical")
            self.assertEqual(data["push"]["sound"], "none", quiet)

    def test_native_intent_names_the_incident_type_for_an_escalation(self):
        from importlib import import_module
        targets = sys.modules.get(f"{PACKAGE}.notification_targets") or import_module("notification_targets")
        for event, key in (("alarm_escalation", "alarm_triggered"), ("sos_escalation", "sos_triggered"),
                           ("sos_incident_created_actionable", "sos_triggered"),
                           ("alarm_armed", "alarm_armed")):
            self.assertEqual(targets._native_intent(event, {}, {"slot": ""})["k"], key, event)
        # An alarm escalation resolves from the phone's usual mode, so the
        # phone is not handed an urgency slot it would read as louder.
        inputs = notifications._native_intent_inputs(
            {}, {"settings": {"notification_mode": "vibrate"}}, "alarm_escalation", {"severity": "emergency"},
            {"delivery_context": {"severity": "emergency"}, "effective_mode": "vibrate"}, None)
        self.assertEqual(inputs["slot"], "")

    def test_a_device_without_a_mode_vibrates(self):
        self.assertEqual(notifications.DEFAULT_DEVICE_SETTINGS["notification_mode"], "vibrate")

    def test_no_server_minimum_overrules_a_silent_phone(self):
        resolve = notifications._resolve_effective_mode
        for event_type in ("failed_pin", "locked_out", "sensor_anomaly"):
            self.assertEqual(resolve({"notification_mode": "silent"}, event_type=event_type), "silent",
                             event_type)

    def test_admin_device_flag_still_rings_for_its_severities(self):
        device = {"settings": {"notification_mode": "silent", "allow_volume_override": True,
                               "override_severities": {"emergency": True}}}
        self.assertIsNotNone(self.override("sensor_alert", device=device, severity="emergency"))
        self.assertIsNone(self.override("sensor_alert", device=device, severity="warning"))

    def test_duress_is_never_forced_to_ring(self):
        self.assertIsNone(self.override("sos_triggered", context={"profile": "duress"}, severity="emergency"))
        self.assertIsNone(self.override("duress_escalation", mode="sound"))

    def test_escalation_mode_can_only_make_it_louder(self):
        policies = {"alarm_triggered": {"ring_through": False}}
        self.assertEqual(self.override("alarm_escalation", policies=policies, mode="vibrate")["mode"], "vibrate")
        self.assertIsNone(self.override("alarm_escalation", policies=policies, mode="silent"))


class SubscriptionValidationTests(unittest.TestCase):
    settings = staticmethod(_api_function("_normalize_notification_settings_patch"))

    def test_device_choices_are_known_keys_and_booleans(self):
        self.assertEqual(self.settings({"subscriptions": {"alarm_armed": False, "failed_pin": None}})["subscriptions"],
                         {"alarm_armed": False, "failed_pin": None})
        for bad in ({"unknown": True}, {"alarm_armed": "no"}, ["alarm_armed"]):
            with self.assertRaisesRegex(ValueError, "invalid_notification_subscriptions"):
                self.settings({"subscriptions": bad})

    def test_push_choice_is_one_of_three_levels(self):
        for level in ("all", "important", "urgent", None):
            self.assertEqual(level, self.settings({"push_fallback": level})["push_fallback"])
        with self.assertRaisesRegex(ValueError, "invalid_push_fallback"):
            self.settings({"push_fallback": "often"})

    def test_event_policies_cannot_unlock_safety_events(self):
        patch = _api_function("_normalize_notifications_patch")
        self.assertEqual(
            patch({"event_policies": {"alarm_armed": {"locked": True, "opt_in": "admins", "ring_through": True}}})[
                "event_policies"]["alarm_armed"]["opt_in"],
            "admins",
        )
        with self.assertRaisesRegex(ValueError, "safety_event_always_on"):
            patch({"event_policies": {"alarm_triggered": {"locked": False}}})
        for bad in ({"nope": {}}, {"alarm_armed": {"opt_in": "family"}}, {"alarm_armed": {"color": "red"}}):
            with self.assertRaisesRegex(ValueError, "invalid_notification_event_policies"):
                patch({"event_policies": bad})

    def test_stored_policies_keep_safety_locked_and_ring_through_defaults(self):
        policies = subscriptions.normalize_event_policies({"alarm_triggered": {"locked": False, "ring_through": False}})
        self.assertTrue(policies["alarm_triggered"]["locked"])
        self.assertFalse(policies["alarm_triggered"]["ring_through"])
        self.assertTrue(policies["sos_triggered"]["ring_through"])
        self.assertFalse(policies["alarm_armed"]["ring_through"])


if __name__ == "__main__":
    unittest.main()
