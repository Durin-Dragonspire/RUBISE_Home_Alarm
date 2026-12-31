from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path
from unittest.mock import AsyncMock, patch


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_notifications_module():
    package_name = f"_home_alarm_sensor_alert_test_{__name__.replace('.', '_')}"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_event = types.ModuleType("homeassistant.helpers.event")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class HomeAssistant:
        pass

    class Context:
        def __init__(self, *, user_id=None):
            self.user_id = user_id

    class Event:
        pass

    core.HomeAssistant = HomeAssistant
    core.Context = Context
    core.Event = Event
    helpers_event.async_track_state_change_event = lambda *args, **kwargs: (lambda: None)
    helpers_event.async_track_time_interval = lambda *args, **kwargs: (lambda: None)
    dt.utcnow = lambda: datetime.now(timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    util.dt = dt
    homeassistant.core = core
    homeassistant.helpers = helpers
    homeassistant.util = util

    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.core"] = core
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.event"] = helpers_event
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.notifications",
        ROOT / "notifications.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.notifications"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


notifications = _load_notifications_module()
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
NOTIFICATIONS_SOURCE = (ROOT / "notifications.py").read_text(encoding="utf-8")
SENSOR_ALERTS_UI = (ROOT / "www" / "home_alarm" / "components" / "sensor_alerts.js").read_text(encoding="utf-8")


class SensorAlertsExpansionTests(unittest.TestCase):
    def test_expiry_defaults_preserve_existing_rules(self):
        self.assertIsNone(notifications.normalize_sensor_alert_expiry(None))
        self.assertTrue(notifications.is_sensor_alert_rule_active_now({}))


    def test_expiry_is_absolute_and_exclusive(self):
        rule = {"expires_at": "2026-09-07T18:00:00+01:00"}
        self.assertEqual(
            notifications.normalize_sensor_alert_expiry(rule["expires_at"]),
            "2026-09-07T17:00:00+00:00",
        )
        self.assertTrue(notifications.is_sensor_alert_rule_active_now(
            rule, datetime(2026, 9, 7, 16, 59, 59, tzinfo=timezone.utc)))
        self.assertFalse(notifications.is_sensor_alert_rule_active_now(
            rule, datetime(2026, 9, 7, 17, tzinfo=timezone.utc)))
        self.assertFalse(notifications.is_sensor_alert_rule_active_now(
            dict(rule), datetime(2026, 9, 8, tzinfo=timezone.utc)))

    def test_malformed_expiry_fails_closed(self):
        for value in ("", "tomorrow", "2026-09-07T18:00:00", 123, True):
            with self.subTest(value=value):
                with self.assertRaises(ValueError):
                    notifications.normalize_sensor_alert_expiry(value)
                self.assertFalse(notifications.is_sensor_alert_rule_active_now(
                    {"expires_at": value}))

    def test_default_notification_records_are_constructible_during_discovery(self):
        notify_record = notifications.default_notify_device_record(
            "notify.mobile_app_phone",
            auto_discovered=True,
            available=True,
        )
        event_record = notifications.default_custom_event_device_record(
            "home_alarm_test_output"
        )

        self.assertEqual(notify_record["lifecycle_state"], "active")
        self.assertEqual(notify_record["service"], "mobile_app_phone")
        self.assertTrue(notify_record["available"])
        self.assertEqual(event_record["lifecycle_state"], "active")
        self.assertEqual(event_record["event_type"], "home_alarm_test_output")

    def test_schedule_ignores_legacy_rule_timezone(self):
        schedule = notifications.normalize_sensor_alert_schedule(
            {"mode": "always", "timezone": "America/New_York"},
            default_timezone="Europe/Lisbon",
            strict=True,
        )
        self.assertEqual(schedule["timezone"], "")

    def test_same_day_schedule_matches_inside_only(self):
        rule = {
            "enabled": True,
            "schedule": {
                "mode": "scheduled",
                "timezone": "Europe/Lisbon",
                "windows": [{"start": "09:00", "end": "17:00", "days": ["mon"]}],
            },
        }
        self.assertTrue(
            notifications.is_sensor_alert_rule_active_now(
                rule,
                datetime(2026, 6, 1, 10, 0, tzinfo=timezone.utc),
                "Europe/Lisbon",
            )
        )
        self.assertFalse(
            notifications.is_sensor_alert_rule_active_now(
                rule,
                datetime(2026, 6, 1, 18, 0, tzinfo=timezone.utc),
                "Europe/Lisbon",
            )
        )

    def test_overnight_schedule_uses_selected_start_day(self):
        rule = {
            "enabled": True,
            "schedule": {
                "mode": "scheduled",
                "timezone": "Europe/Lisbon",
                "windows": [{"start": "22:00", "end": "06:00", "days": ["mon"]}],
            },
        }
        self.assertTrue(
            notifications.is_sensor_alert_rule_active_now(
                rule,
                datetime(2026, 6, 1, 22, 30, tzinfo=timezone.utc),
                "Europe/Lisbon",
            )
        )
        self.assertTrue(
            notifications.is_sensor_alert_rule_active_now(
                rule,
                datetime(2026, 6, 2, 2, 0, tzinfo=timezone.utc),
                "Europe/Lisbon",
            )
        )
        self.assertFalse(
            notifications.is_sensor_alert_rule_active_now(
                rule,
                datetime(2026, 6, 2, 12, 0, tzinfo=timezone.utc),
                "Europe/Lisbon",
            )
        )

    def test_api_and_runtime_include_zone_and_schedule_support(self):
        for needle in (
            "source_type",
            "zone_ids",
            "normalize_sensor_alert_schedule",
            "recent_alerts",
        ):
            self.assertIn(needle, API_SOURCE)
        self.assertIn("is_sensor_alert_rule_active_now", NOTIFICATIONS_SOURCE)
        self.assertIn("_record_sensor_alert", NOTIFICATIONS_SOURCE)
        self.assertIn("rubise_home_alarm_sensor_alert", NOTIFICATIONS_SOURCE)

    def test_frontend_exposes_zone_rules_and_schedule_editor(self):
        for needle in (
            "ZONE_SOURCE",
            "_renderZonePicker",
            "sensorAlerts.schedule.overnightHelp",
            "sensorAlerts.tabs.active",
            "sensorAlerts.tabs.settings",
        ):
            self.assertIn(needle, SENSOR_ALERTS_UI)

    def test_saved_selections_and_linked_notification_targets_share_canonical_paths(self):
        for needle in (
            "normalizeRuleSelection",
            "_missingSensorSelections",
            "notificationTargetCatalog",
            "notifications.targets.rubiseApp",
            "result?.partial",
        ):
            self.assertIn(needle, SENSOR_ALERTS_UI)

    def test_sensor_alert_test_reports_safe_delivery_outcomes(self):
        for needle in (
            "delivery_reports: dict[str, dict]",
            '"accepted_count": accepted_count',
            '"uncertain_count": uncertain_count',
            '"failed_count": failed_count',
            '"notification_delivery_failed"',
            '"primary_failure_code"',
            "await async_discover_devices(hass, storage, return_summary=True)",
            "status=502",
            "_include_mirrors=False",
        ):
            self.assertIn(needle, API_SOURCE)

    def test_rule_save_does_not_wait_for_runtime_listener_reconciliation(self):
        self.assertIn("async_schedule_sensor_alert_reload", API_SOURCE)
        self.assertIn("async_schedule_sensor_alert_reload", NOTIFICATIONS_SOURCE)
        self.assertIn("_sensor_alert_reload_pending", NOTIFICATIONS_SOURCE)
        self.assertIn("RUBISE Sensor Alert listener reconciliation", NOTIFICATIONS_SOURCE)

    def test_sensor_alert_ui_exposes_save_and_timeout_progress(self):
        self.assertIn('this._t("common.saving")', SENSOR_ALERTS_UI)
        self.assertIn("_testingRuleIds", SENSOR_ALERTS_UI)
        self.assertIn("testOutcomeUnknown", SENSOR_ALERTS_UI)
        self.assertIn("_testDeliveryErrorMessage", SENSOR_ALERTS_UI)
        self.assertIn("primary_failure_code", SENSOR_ALERTS_UI)
        self.assertIn("failedTargetId", SENSOR_ALERTS_UI)



class CameraChannelAlertTests(unittest.IsolatedAsyncioTestCase):
    async def test_alert_filter_matches_exact_camera_channel(self):
        manager = notifications.HomeAlarmNotificationManager.__new__(
            notifications.HomeAlarmNotificationManager)
        sent = []
        rule = {"id": "person_only", "enabled": True, "source": "managed_sensor",
                "source_type": "sensor", "sensor_ids": ["sensor_camera"],
                "camera_channel_filters": {"sensor_camera": ["channel_person"]},
                "event_types": ["any"]}
        manager._sensor_alerts_enabled = lambda: True
        manager._sensor_alert_rules = lambda: [rule]
        manager._mode_label = lambda mode: mode
        manager._schedule_allows = lambda rule, now: True
        manager._cooldown_allows = lambda rule, now, sensor_id: True

        async def deliver(rule, ctx, now):
            sent.append(ctx["event"])
            return False

        manager._send_sensor_alert_to_rule = deliver
        manager._storage = types.SimpleNamespace(data={"notifications": {"sensor_alerts": {}}})
        base = {"sensor_id": "sensor_camera", "sensor_name": "Front camera",
                "zone_key": "entrance", "event": "motion", "state": "on"}
        await manager.handle_sensor_event({**base, "camera_channel_id": "channel_motion"})
        self.assertEqual([], sent)
        await manager.handle_sensor_event({**base, "event": "person",
                                           "camera_channel_id": "channel_person"})
        self.assertEqual(["person"], sent)


class BinarySensorReconnectAlertTests(unittest.IsolatedAsyncioTestCase):
    """Task 1.1: a Sensor Alert rule compares a return with the last real state."""

    ENTITY = "binary_sensor.door"

    def setUp(self):
        manager = notifications.HomeAlarmNotificationManager.__new__(
            notifications.HomeAlarmNotificationManager)
        self.sent = []
        rule = {"id": "door", "enabled": True, "source": "binary_sensor",
                "entity_ids": [self.ENTITY], "active_states": ["on"]}
        manager._binary_alert_last_real = {}
        manager._sensor_alerts_enabled = lambda: True
        manager._sensor_alert_rules = lambda: [rule]
        manager._mode_label = lambda mode: mode
        manager._schedule_allows = lambda rule, now: True
        manager._cooldown_allows = lambda rule, now, sensor_id: True

        async def deliver(rule, ctx, now):
            self.sent.append(ctx["state"])
            return False

        manager._send_sensor_alert_to_rule = deliver
        manager._storage = types.SimpleNamespace(data={"notifications": {"sensor_alerts": {}}})
        manager._hass = types.SimpleNamespace(states=types.SimpleNamespace(get=lambda entity_id: None))
        self.manager = manager

    async def _send(self, old, new):
        def state(value):
            return types.SimpleNamespace(state=value, attributes={})

        await self.manager._on_binary_sensor_alert_state(types.SimpleNamespace(data={
            "entity_id": self.ENTITY,
            "old_state": state(old) if old is not None else None,
            "new_state": state(new),
        }))

    async def test_return_to_last_active_state_sends_nothing(self):
        await self._send("off", "on")
        self.assertEqual(["on"], self.sent)
        await self._send("on", "unavailable")
        await self._send("unavailable", "on")
        self.assertEqual(["on"], self.sent)

    async def test_activation_during_outage_still_alerts(self):
        await self._send("on", "off")
        await self._send("off", "unavailable")
        await self._send("unavailable", "on")
        self.assertEqual(["on"], self.sent)

    async def test_no_known_prior_state_still_alerts(self):
        await self._send("unavailable", "on")
        self.assertEqual(["on"], self.sent)


class _RoutingStorage(types.SimpleNamespace):
    def find_user_by_id(self, user_id):
        return next((user for user in self.data.get("users", []) if user["id"] == user_id), None)


def _routing_manager(rules=(), *, notif=None, users=(), zones=None):
    manager = notifications.HomeAlarmNotificationManager.__new__(
        notifications.HomeAlarmNotificationManager)
    manager._storage = _RoutingStorage(data={
        "users": list(users), "zones": zones or {},
        "notifications": notif or {"enabled": True, "sensor_alerts": {}},
    })
    manager._hass = types.SimpleNamespace(data={}, config=types.SimpleNamespace(time_zone="UTC"))
    manager._sensor_alerts_enabled = lambda: True
    manager._sensor_alert_rules = lambda: list(rules)
    manager._mode_label = lambda mode: mode
    manager._schedule_allows = lambda rule, now: True
    return manager


def _alert_rule(rule_id, **extra):
    return {"id": rule_id, "enabled": True, "source": "managed_sensor", "source_type": "sensor",
            "sensor_ids": ["leak"], "event_types": ["any"], **extra}


class SharedStateVocabularyTests(unittest.TestCase):
    """Task 1.5."""

    def setUp(self):
        self.manager = _routing_manager()

    def test_every_active_word_is_activity(self):
        for event, state in (("water", "wet"), ("smoke", "alarm"), ("activity", "triggered"),
                             ("contact", "open"), ("motion", "active"), ("motion", "occupied"),
                             ("presence", "present")):
            with self.subTest(state=state):
                self.assertTrue(self.manager._is_activity_event(event, state))

    def test_clear_and_outage_words_are_never_activity(self):
        for state in ("dry", "clear", "cleared", "off", "closed", "idle", "normal", "restored",
                      "inactive", "no_motion", "unavailable", "unknown"):
            with self.subTest(state=state):
                self.assertFalse(self.manager._is_activity_event("water", state))

    def test_clear_event_name_without_a_state_is_not_activity(self):
        self.assertFalse(self.manager._is_activity_event("no_motion", None))
        self.assertFalse(self.manager._is_activity_event("battery_low", None))
        self.assertTrue(self.manager._is_activity_event("motion", None))


class MultiZoneRuleTests(unittest.IsolatedAsyncioTestCase):
    """Task 1.6."""

    ZONES = {"hall": {"name": "Hall"}, "upstairs": {"name": "Upstairs"}}

    async def _deliveries(self, rule_zone, **event):
        sent = []
        rule = {"id": "zone", "enabled": True, "source_type": "zone", "zone_ids": [rule_zone],
                "event_types": ["any"]}
        manager = _routing_manager([rule], zones=self.ZONES)

        async def deliver(rule, ctx, now):
            sent.append(ctx)
            return False

        manager._send_sensor_alert_to_rule = deliver
        await manager.handle_sensor_event({
            "sensor_id": "pir", "sensor_name": "PIR", "zone_key": "hall", "zone": "Hall",
            "event": "motion", "state": "on", **event,
        })
        return sent

    async def test_rule_on_a_secondary_zone_fires_and_names_that_zone(self):
        sent = await self._deliveries("upstairs", zone_keys=["hall", "upstairs"])
        self.assertEqual(1, len(sent))
        self.assertEqual(("upstairs", "Upstairs"), (sent[0]["zone_id"], sent[0]["zone_name"]))
        self.assertEqual("PIR (Upstairs)", sent[0]["sensor"])

    async def test_rule_on_the_primary_zone_is_unchanged(self):
        sent = await self._deliveries("hall", zone_keys=["hall", "upstairs"])
        self.assertEqual(("hall", "Hall", "PIR (Hall)"),
                         (sent[0]["zone_id"], sent[0]["zone_name"], sent[0]["sensor"]))

    async def test_rule_on_another_zone_does_not_fire(self):
        self.assertEqual([], await self._deliveries("garage", zone_keys=["hall", "upstairs"]))

    async def test_event_without_zone_list_still_matches_its_zone(self):
        self.assertEqual(1, len(await self._deliveries("hall")))
        self.assertEqual([], await self._deliveries("upstairs"))


class SecurityAdminFallbackTests(unittest.TestCase):
    """Task 1.7."""

    USERS = [{"id": "owner", "role": "admin", "enabled": True},
             {"id": "kid", "role": "user", "enabled": True},
             {"id": "former", "role": "admin", "enabled": False}]

    @staticmethod
    def _phone(user, **extra):
        return {"enabled": True, "target_type": "mobile_app", "rubise_assigned_user_id": user, **extra}

    def _targets(self, groups, devices, target_group="security_admin"):
        notif = {"enabled": True, "groups": groups, "devices": devices, "sensor_alerts": {}}
        manager = _routing_manager(notif=notif, users=self.USERS)
        return manager._sensor_alert_target_ids(
            {"id": "rule", "targets": {"groups": [target_group], "devices": []}})

    def test_empty_group_falls_back_to_admin_phones_only(self):
        devices = {"mobile_app_owner": self._phone("owner"), "mobile_app_kid": self._phone("kid"),
                   "mobile_app_former": self._phone("former")}
        self.assertEqual({"mobile_app_owner"}, self._targets({"security_admin": []}, devices))

    def test_group_of_only_disabled_members_falls_back(self):
        devices = {"mobile_app_old": self._phone("kid", enabled=False),
                   "mobile_app_owner": self._phone("owner")}
        self.assertEqual({"mobile_app_owner"},
                         self._targets({"security_admin": ["mobile_app_old"]}, devices))

    def test_live_member_means_no_fallback(self):
        devices = {"mobile_app_kid": self._phone("kid"), "mobile_app_owner": self._phone("owner")}
        self.assertEqual({"mobile_app_kid"},
                         self._targets({"security_admin": ["mobile_app_kid"]}, devices))

    def test_other_groups_never_fall_back(self):
        devices = {"mobile_app_owner": self._phone("owner")}
        self.assertEqual(set(), self._targets({"family": []}, devices, "family"))

    def test_what_you_receive_list_shows_the_fallback_rule(self):
        devices = {"mobile_app_owner": self._phone("owner"), "mobile_app_kid": self._phone("kid")}
        rule = {"id": "leak", "name": "Leak", "enabled": True,
                "targets": {"groups": ["security_admin"], "devices": []}}
        storage = _RoutingStorage(data={"users": self.USERS, "notifications": {
            "enabled": True, "groups": {"security_admin": []}, "devices": devices,
            "sensor_alerts": {"enabled": True, "rules": [rule]}}})
        seen = {}

        def capture(_notif, device_id, **kwargs):
            seen[device_id] = kwargs["sensor_alert_targets"]
            return []

        with patch.object(notifications, "device_subscription_rows", capture):
            notifications.device_subscription_rows_for(storage, "mobile_app_owner")
            notifications.device_subscription_rows_for(storage, "mobile_app_kid")
        self.assertEqual({"mobile_app_owner": ["Leak"], "mobile_app_kid": []}, seen)


class PerSensorCooldownTests(unittest.TestCase):
    """Task 1.8."""

    NOW = datetime(2026, 11, 22, 12, 0, 30, tzinfo=timezone.utc)
    RECENT = "2026-11-22T12:00:00+00:00"
    OLD = "2026-11-22T11:00:00+00:00"

    def setUp(self):
        self.manager = _routing_manager()

    def allows(self, sensor, **rule):
        return self.manager._cooldown_allows({"cooldown_seconds": 60, **rule}, self.NOW, sensor)

    def test_one_sensor_does_not_silence_another(self):
        rule = {"last_triggered": self.RECENT, "last_triggered_by_source": {"a": self.RECENT}}
        self.assertFalse(self.allows("a", **rule))
        self.assertTrue(self.allows("b", **rule))

    def test_each_sensor_keeps_its_own_clock(self):
        rule = {"last_triggered": self.RECENT,
                "last_triggered_by_source": {"a": self.OLD, "b": self.RECENT}}
        self.assertTrue(self.allows("a", **rule))
        self.assertFalse(self.allows("b", **rule))

    def test_legacy_rule_without_a_map_still_honors_its_cooldown(self):
        self.assertFalse(self.allows("a", last_triggered=self.RECENT))
        self.assertFalse(self.allows("a", last_triggered=self.RECENT, last_triggered_by_source={}))
        self.assertTrue(self.allows("a", last_triggered=self.OLD))

    def test_unparseable_cooldown_data_never_blocks_an_alert(self):
        self.assertTrue(self.allows("a", last_triggered_by_source={"a": "not-a-time"}))


class SlowSensorAlertDeliveryTests(unittest.IsolatedAsyncioTestCase):
    """Task 1.11."""

    async def test_critical_rule_is_not_held_behind_a_slow_routine_rule(self):
        critical_started = asyncio.Event()
        order = []
        rules = [_alert_rule("routine", severity="info"), _alert_rule("hazard", severity="critical")]
        manager = _routing_manager(rules)

        async def deliver(rule, ctx, now):
            order.append(rule["id"])
            if rule["id"] == "hazard":
                critical_started.set()
            else:
                await asyncio.wait_for(critical_started.wait(), 1)
            return False

        manager._send_sensor_alert_to_rule = deliver
        await asyncio.wait_for(manager.handle_sensor_event(
            {"sensor_id": "leak", "event": "water", "state": "wet"}), 2)
        self.assertEqual(["hazard", "routine"], order)

    async def test_rule_concurrency_is_bounded(self):
        rules = [_alert_rule(f"rule{index}", severity="warning") for index in range(12)]
        manager = _routing_manager(rules)
        running = peak = 0

        async def deliver(rule, ctx, now):
            nonlocal running, peak
            running += 1
            peak = max(peak, running)
            await asyncio.sleep(0)
            running -= 1
            return False

        manager._send_sensor_alert_to_rule = deliver
        await manager.handle_sensor_event({"sensor_id": "leak", "event": "water", "state": "wet"})
        self.assertGreater(peak, 1)
        self.assertLessEqual(peak, notifications._SENSOR_ALERT_RULE_CONCURRENCY)

    async def test_one_failing_rule_does_not_stop_the_others(self):
        rules = [_alert_rule("broken", severity="critical"), _alert_rule("fine", severity="warning")]
        manager = _routing_manager(rules)
        sent = []

        async def deliver(rule, ctx, now):
            if rule["id"] == "broken":
                raise RuntimeError("transport")
            sent.append(rule["id"])
            return False

        manager._send_sensor_alert_to_rule = deliver
        await manager.handle_sensor_event({"sensor_id": "leak", "event": "water", "state": "wet"})
        self.assertEqual(["fine"], sent)

    @staticmethod
    def _dispatch_manager():
        phones = {name: {"enabled": True, "target_type": "mobile_app"}
                  for name in ("mobile_app_a", "mobile_app_b")}
        notif = {"enabled": True, "groups": {}, "devices": phones, "sensor_alerts": {}}
        manager = _routing_manager(notif=notif)
        manager._record_sensor_alert = lambda *args: None
        return manager

    async def test_one_slow_phone_does_not_hold_the_other(self):
        manager = self._dispatch_manager()
        other_started = asyncio.Event()

        async def send(*_args, target_device_id, delivery_reports, **_kwargs):
            if target_device_id == "mobile_app_a":
                await asyncio.wait_for(other_started.wait(), 1)
            else:
                other_started.set()
            delivery_reports[target_device_id] = {"accepted": True}
            return {target_device_id}

        rule = _alert_rule("hazard", targets={"groups": [], "devices": ["mobile_app_a", "mobile_app_b"]})
        with patch.object(notifications, "async_send_notification", send):
            self.assertTrue(await manager._send_sensor_alert_to_rule(
                rule, {"sensor_id": "leak"}, datetime.now(timezone.utc)))

    async def test_one_failing_phone_does_not_lose_the_other_or_the_cooldown(self):
        manager = self._dispatch_manager()

        async def send(*_args, target_device_id, delivery_reports, **_kwargs):
            if target_device_id == "mobile_app_a":
                raise RuntimeError("transport")
            delivery_reports[target_device_id] = {"accepted": True}
            return {target_device_id}

        rule = _alert_rule("hazard", targets={"groups": [], "devices": ["mobile_app_a", "mobile_app_b"]})
        with patch.object(notifications, "async_send_notification", send):
            self.assertTrue(await manager._send_sensor_alert_to_rule(
                rule, {"sensor_id": "leak"}, datetime.now(timezone.utc)))
        self.assertIn("leak", rule["last_triggered_by_source"])

    async def test_hung_phone_cannot_lose_the_cooldown_of_the_phone_that_got_it(self):
        manager = self._dispatch_manager()

        async def send(*_args, target_device_id, delivery_reports, **_kwargs):
            if target_device_id == "mobile_app_a":
                await asyncio.Event().wait()
            delivery_reports[target_device_id] = {"accepted": True}
            return {target_device_id}

        rule = _alert_rule("hazard", targets={"groups": [], "devices": ["mobile_app_a", "mobile_app_b"]})
        with patch.object(notifications, "async_send_notification", send), \
                patch.object(notifications, "_SENSOR_ALERT_TARGET_SECONDS", 0.01):
            self.assertTrue(await asyncio.wait_for(manager._send_sensor_alert_to_rule(
                rule, {"sensor_id": "leak"}, datetime.now(timezone.utc)), 1))
        self.assertIn("leak", rule["last_triggered_by_source"])

    async def test_concurrent_reports_from_one_sensor_alert_once(self):
        manager = self._dispatch_manager()

        async def accepted(*_args, target_device_id, delivery_reports, **_kwargs):
            await asyncio.sleep(0)
            delivery_reports[target_device_id] = {"accepted": True}
            return {target_device_id}

        sender = AsyncMock(side_effect=accepted)
        rule = _alert_rule("hazard", cooldown_seconds=300,
                           targets={"groups": [], "devices": ["mobile_app_a"]})
        now = datetime.now(timezone.utc)
        with patch.object(notifications, "async_send_notification", sender):
            results = await asyncio.gather(*(
                manager._send_sensor_alert_to_rule(rule, {"sensor_id": "leak"}, now) for _ in range(3)))
        self.assertEqual([True, False, False], results)
        self.assertEqual(1, sender.await_count)

    async def test_failed_send_leaves_the_next_report_free_to_alert(self):
        manager = self._dispatch_manager()
        attempts = []

        async def flaky(*_args, target_device_id, delivery_reports, **_kwargs):
            attempts.append(target_device_id)
            await asyncio.sleep(0)
            delivery_reports[target_device_id] = {"accepted": len(attempts) > 1}
            return {target_device_id}

        rule = _alert_rule("hazard", cooldown_seconds=300,
                           targets={"groups": [], "devices": ["mobile_app_a"]})
        now = datetime.now(timezone.utc)
        with patch.object(notifications, "async_send_notification", flaky):
            results = await asyncio.gather(*(
                manager._send_sensor_alert_to_rule(rule, {"sensor_id": "leak"}, now) for _ in range(2)))
        self.assertEqual([False, True], results)

    def test_critical_event_is_recognized_for_the_priority_lane(self):
        critical = _routing_manager([_alert_rule("hazard", severity="critical")])
        routine = _routing_manager([_alert_rule("note", severity="info")])
        event = {"sensor_id": "leak", "event": "water", "state": "wet"}
        self.assertTrue(critical.sensor_event_is_critical(event))
        self.assertFalse(routine.sensor_event_is_critical(event))
        self.assertFalse(critical.sensor_event_is_critical({**event, "state": "dry"}))
        self.assertFalse(critical.sensor_event_is_critical({**event, "sensor_id": "other"}))


if __name__ == "__main__":
    unittest.main()
