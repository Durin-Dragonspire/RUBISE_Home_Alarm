from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
NOW = datetime(2026, 7, 1, 12, 0, tzinfo=timezone.utc)


def _load_notification_history_module():
    homeassistant = types.ModuleType("homeassistant")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    def _parse_datetime(value):
        if not value:
            return None
        text = str(value).replace("Z", "+00:00")
        parsed = datetime.fromisoformat(text)
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed

    dt.utcnow = lambda: NOW
    dt.parse_datetime = _parse_datetime
    util.dt = dt
    homeassistant.util = util
    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    module_name = "_notification_history_test_module"
    spec = importlib.util.spec_from_file_location(module_name, ROOT / "notification_history.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


notification_history = _load_notification_history_module()


class FakeStorage:
    def __init__(self, data=None, fail_save=False):
        self.data = data if data is not None else {"notifications": {}}
        self.fail_save = fail_save
        self.saved = 0

    async def save(self, emit_config_changed=False):
        self.saved += 1
        if self.fail_save:
            raise RuntimeError("storage unavailable")


class NotificationHistoryTests(unittest.TestCase):
    def test_local_calendar_range_uses_ha_timezone_and_exclusive_dst_boundary(self):
        data = {
            "notifications": {
                "history": {
                    "retention_days": 7,
                    "records": [
                        {"id": "before", "created_at": "2026-06-29T22:59:59+00:00", "status": "accepted"},
                        {"id": "start", "created_at": "2026-06-29T23:00:00+00:00", "status": "accepted"},
                        {"id": "inside", "created_at": "2026-06-30T22:59:59+00:00", "status": "accepted"},
                        {"id": "next_day", "created_at": "2026-06-30T23:00:00+00:00", "status": "accepted"},
                    ],
                }
            }
        }

        payload = notification_history.public_notification_history_payload(
            data,
            start_date="2026-06-30",
            end_date="2026-06-30",
            timezone_name="Europe/Lisbon",
        )

        self.assertEqual([record["id"] for record in payload["records"]], ["inside", "start"])

    def test_legacy_timezone_less_history_is_interpreted_as_utc(self):
        parsed = notification_history._parse_ts("2026-07-01T11:00:00")
        self.assertIsNotNone(parsed)
        self.assertEqual(parsed.utcoffset().total_seconds(), 0)

    def test_best_effort_runtime_history_uses_retrying_storage_owner(self):
        class RetryingStorage:
            def __init__(self):
                self.calls = []

            def schedule_save(self, **kwargs):
                self.calls.append(kwargs)

            async def save(self, **_kwargs):
                raise AssertionError("direct one-shot save must not be used")

        storage = RetryingStorage()
        asyncio.run(notification_history._save_history_best_effort(storage))
        self.assertEqual(len(storage.calls), 1)
        self.assertEqual(
            storage.calls[0]["operation"], "notification_history_runtime"
        )
        self.assertEqual(storage.calls[0]["changed_domains"], {"notifications"})
        self.assertEqual(
            storage.calls[0]["notification_feed_invalidations"],
            {"notifications"},
        )

    def test_legacy_retry_owner_uses_direct_save_before_invalidation(self):
        class Bus:
            def __init__(self):
                self.events = []

            def async_fire(self, event_type, payload):
                self.events.append((event_type, payload))

        class LegacyStorage:
            def __init__(self):
                self.scheduled = 0
                self.saved = 0
                self._hass = types.SimpleNamespace(bus=Bus())

            def schedule_save(self, *, emit_config_changed=False):
                self.scheduled += 1

            async def save(self, *, emit_config_changed=False):
                self.saved += 1

        storage = LegacyStorage()
        result = asyncio.run(notification_history._save_history_best_effort(storage))

        self.assertTrue(result)
        self.assertEqual(storage.scheduled, 0)
        self.assertEqual(storage.saved, 1)
        self.assertEqual(
            storage._hass.bus.events,
            [
                (
                    notification_history.NOTIFICATION_HISTORY_INVALIDATED_EVENT,
                    {"feeds": ["notifications"]},
                )
            ],
        )

    def test_retry_owner_creation_failure_falls_back_to_direct_save(self):
        class Storage:
            def __init__(self):
                self.saved = 0

            def schedule_save(self, **_kwargs):
                raise RuntimeError("task owner unavailable")

            async def save(self, **_kwargs):
                self.saved += 1

        storage = Storage()
        with self.assertLogs(notification_history._LOGGER, level="DEBUG"):
            asyncio.run(notification_history._save_history_best_effort(storage))
        self.assertEqual(storage.saved, 1)

    def test_default_schema_and_retention_cleanup(self):
        data = {
            "notifications": {
                "history": {
                    "retention_days": 7,
                    "records": [
                        {
                            "id": "old",
                            "created_at": "2026-06-20T12:00:00+00:00",
                            "updated_at": "2026-06-20T12:00:00+00:00",
                            "status": "accepted",
                        },
                        {
                            "id": "stale_pending",
                            "created_at": "2026-07-01T11:40:00+00:00",
                            "updated_at": "2026-07-01T11:40:00+00:00",
                            "status": "pending",
                        },
                    ],
                }
            }
        }

        history = notification_history.normalize_notification_history_schema(data)

        self.assertEqual(history["retention_days"], 7)
        self.assertEqual(len(history["records"]), 1)
        self.assertEqual(history["records"][0]["status"], "interrupted")

    def test_direct_send_record_and_public_filters(self):
        storage = FakeStorage()

        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="pending",
            event_type="alarm_triggered",
            context={"sensor_name": "Entrance Door"},
            prepared={
                "title": "Alarm triggered",
                "message": "Entrance Door triggered the alarm",
                "device": {"name": "Pixel 9", "service": "mobile_app_pixel_9"},
                "settings": {"language": "pt-PT"},
                "delivery_context": {"severity": "critical"},
                "delivery_behavior": {"behavior": "device_default"},
            },
            device_id="mobile_app_pixel_9",
            requested_target_type="device",
            requested_target_id="mobile_app_pixel_9",
            requested_target_name="Pixel 9",
        ))
        asyncio.run(notification_history.update_notification_history(storage, record_id, status="accepted"))

        payload = notification_history.public_notification_history_payload(
            storage.data,
            days=1,
            device_id="mobile_app_pixel_9",
        )

        self.assertEqual(payload["summary"]["accepted"], 1)
        record = payload["records"][0]
        self.assertEqual(record["status"], "accepted")
        self.assertIsNotNone(record["send_attempted_at"])
        self.assertIsNotNone(record["ha_accepted_at"])
        self.assertEqual(record["device_delivery_status"], "not_available")
        self.assertIsNone(record["device_delivered_at"])
        self.assertEqual(record["resolved_device_name"], "Pixel 9")
        self.assertEqual(record["reason_key"], "notifications.history.reason.alarmTriggered")
        self.assertIsNone(record["message_preview"])

    def test_mode_delivery_resolution_metadata_is_persisted_and_public(self):
        storage = FakeStorage()
        context = {
            "alarm_mode_key": "armed_night",
            "mode_notification_severity": "critical",
            "mode_notification_resolution": "incident_snapshot",
            "mode_notification_snapshot_at": "2026-07-01T11:59:58+00:00",
        }
        prepared = {
            "delivery_context": {"severity": "critical"},
            "delivery_behavior": {
                "behavior": "critical",
                "requested_behavior": "device_default",
                "effective_behavior": "critical",
                "resolution_source": "arm_mode",
                "mode_key": "armed_night",
                "mode_notification_severity": "critical",
                "mode_notification_resolution": "incident_snapshot",
            },
            "effective_mode": "critical",
        }

        asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="alarm_triggered",
            context=context,
            prepared=prepared,
            device_id="mobile_app_phone",
        ))

        record = notification_history.public_notification_history_payload(storage.data)["records"][0]
        self.assertEqual(record["alarm_mode_key"], "armed_night")
        self.assertEqual(record["mode_notification_severity"], "critical")
        self.assertEqual(record["mode_notification_resolution"], "incident_snapshot")
        self.assertEqual(record["requested_delivery_behavior"], "device_default")
        self.assertEqual(record["effective_delivery_behavior"], "critical")
        self.assertEqual(record["delivery_resolution_source"], "arm_mode")
        self.assertEqual(record["effective_notification_mode"], "critical")

    def test_skipped_record_has_no_send_or_delivery_confirmation(self):
        storage = FakeStorage()

        asyncio.run(notification_history.record_notification_history(
            storage,
            status="skipped",
            event_type="test_notification",
            failure_code="device_disabled",
            device_id="mobile_app_pixel_9",
        ))

        record = notification_history.public_notification_history_payload(storage.data)["records"][0]
        self.assertEqual(record["status"], "skipped")
        self.assertIsNone(record["send_attempted_at"])
        self.assertIsNone(record["ha_accepted_at"])
        self.assertEqual(record["device_delivery_status"], "not_available")

    def test_group_origin_is_preserved_per_resolved_device(self):
        storage = FakeStorage()

        asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="sos_incident_created",
            context={"incident_id": "sos_123"},
            prepared={"device": {"name": "Hall Tablet", "service": "mobile_app_hall_tablet"}},
            device_id="mobile_app_hall_tablet",
            requested_target_type="group",
            requested_target_id="family",
            requested_target_name="Family",
            actionable=True,
            action_labels=["Open RUBISE", "Clear"],
        ))

        payload = notification_history.public_notification_history_payload(storage.data, group_id="family")

        self.assertEqual(len(payload["records"]), 1)
        record = payload["records"][0]
        self.assertEqual(record["requested_target_type"], "group")
        self.assertEqual(record["requested_target_name"], "Family")
        self.assertEqual(record["resolved_device_name"], "Hall Tablet")
        self.assertEqual(record["category"], "sos_duress")
        self.assertEqual(record["action_labels"], ["Open RUBISE", "Clear"])

    def test_phone_departure_reason_preserves_actor_snapshot(self):
        storage = FakeStorage()

        asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="phone_departure_arm_success",
            context={
                "profile_name": "Away profile",
                "profile_id": "profile_1",
                "departure_episode_id": "episode_1",
                "departure_actor_name": "Household member",
                "departure_actor_type": "person",
                "departure_trigger_entity_id": "person.household_member",
                "departure_action_type": "automatic_arm",
                "requested_mode": "armed_away",
            },
            device_id="mobile_app_household_phone",
        ))

        record = notification_history.public_notification_history_payload(storage.data)["records"][0]
        self.assertEqual(record["reason_params"]["departure_actor"], "Household member")
        self.assertEqual(record["reason_params"]["departure_actor_type"], "person")
        self.assertEqual(record["departure_episode_id"], "episode_1")
        self.assertEqual(record["phone_departure_profile_id"], "profile_1")
        self.assertEqual(record["departure_actor_name"], "Household member")
        self.assertEqual(record["departure_trigger_entity_id"], "person.household_member")
        self.assertEqual(record["departure_action_type"], "automatic_arm")
        self.assertEqual(record["requested_mode"], "armed_away")

    def test_settings_validate_retention_range(self):
        storage = FakeStorage()

        with self.assertRaises(ValueError):
            asyncio.run(notification_history.update_notification_history_settings(storage, retention_days=0))
        with self.assertRaises(ValueError):
            asyncio.run(notification_history.update_notification_history_settings(storage, retention_days=8))

        history = asyncio.run(notification_history.update_notification_history_settings(
            storage,
            retention_days=3,
            store_message_preview=True,
        ))

        self.assertEqual(history["retention_days"], 3)
        self.assertTrue(history["store_message_preview"])

    def test_preview_is_opt_in_sanitized_and_truncated(self):
        storage = FakeStorage({
            "notifications": {
                "history": {
                    "store_message_preview": True,
                    "records": [],
                }
            }
        })

        asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="test_notification",
            prepared={
                "title": "PIN: 123456",
                "message": "Token=abcdef latitude=38.123 longitude=-9.456 " + ("x" * 700),
                "device": {"name": "Pixel 9", "service": "mobile_app_pixel_9"},
            },
            device_id="mobile_app_pixel_9",
        ))

        record = storage.data["notifications"]["history"]["records"][0]
        preview = record["message_preview"]
        self.assertIsNotNone(preview)
        serialized = f"{preview.get('title')} {preview.get('message')}"
        self.assertNotIn("123456", serialized)
        self.assertNotIn("abcdef", serialized)
        self.assertNotIn("38.123", serialized)
        self.assertLessEqual(len(preview.get("message", "")), notification_history.MESSAGE_PREVIEW_MAX_CHARS)

    def test_history_save_failure_never_raises(self):
        storage = FakeStorage(fail_save=True)

        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="test_notification",
            device_id="mobile_app_pixel_9",
        ))

        self.assertIsNotNone(record_id)
        self.assertEqual(storage.saved, 1)
        self.assertEqual(len(storage.data["notifications"]["history"]["records"]), 1)

    def test_companion_receipt_is_matched_without_public_token(self):
        storage = FakeStorage()
        delivery_id = "opaque-delivery-token"

        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="alarm_triggered",
            prepared={"device": {"name": "Pixel 9", "service": "mobile_app_pixel_9"}},
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            delivery_id=delivery_id,
            expected_mobile_device_id="mobile_app_pixel_9",
            threshold_minutes=15,
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt(
            storage,
            delivery_id,
            event_device_id="mobile_app_pixel_9",
        ))
        payload = notification_history.public_notification_history_payload(storage.data)
        record = payload["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["device_delivery_status"], "confirmed")
        self.assertIsNotNone(record["receipt_confirmed_at"])
        self.assertNotIn("delivery_correlation_hash", record)
        self.assertNotIn(delivery_id, str(payload))

    def test_companion_receipt_accepts_unique_token_when_device_alias_differs(self):
        storage = FakeStorage()
        delivery_id = "opaque-delivery-token"
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="test_notification",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            delivery_id=delivery_id,
            expected_mobile_device_id="mobile_app_pixel_9",
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt(
            storage,
            delivery_id,
            event_device_id="ha_mobile_device_registry_id",
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["receipt_match_type"], "token_only")

    def test_companion_receipt_matches_saved_device_alias(self):
        storage = FakeStorage()
        delivery_id = "opaque-delivery-token"
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="test_notification",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            delivery_id=delivery_id,
            expected_mobile_device_id="mobile_app_pixel_9",
            expected_device_aliases=["ha_device_123", "pixel-webhook"],
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt(
            storage,
            delivery_id,
            event_device_id="ha_device_123",
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["receipt_match_type"], "device_alias")

    def test_tokenless_receipt_uses_unique_metadata_fallback(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="sensor_alert",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="mobile_app_pixel_9",
            expected_device_aliases=["ha_device_123"],
            correlation=notification_history.build_receipt_correlation(
                title="Sensor alert",
                message="Hall motion active",
                tag="rubise_sensor_alert_hall",
                event_type="sensor_alert",
                actionable=False,
            ),
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {
                "device_id": "ha_device_123",
                "data": {
                    "tag": "rubise_sensor_alert_hall",
                    "title": "Sensor alert",
                    "message": "Hall motion active",
                },
            },
            event_device_id="ha_device_123",
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["receipt_match_type"], "fallback_correlation")

    def test_tokenless_receipt_can_match_unique_message_only_event(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="sensor_alert",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="mobile_app_pixel_9",
            correlation=notification_history.build_receipt_correlation(
                title="Sensor alert",
                message="Hall motion active",
                event_type="sensor_alert",
            ),
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {
                "device_id": "mobile_app_pixel_9",
                "message": "Hall motion active",
            },
            event_device_id="mobile_app_pixel_9",
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["receipt_match_type"], "fallback_message")

    def test_tokenless_receipt_matches_mobile_app_short_device_alias(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="sensor_alert",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="mobile_app_pixel_9",
            correlation=notification_history.build_receipt_correlation(
                message="Hall motion active",
                event_type="sensor_alert",
            ),
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {
                "device_id": "pixel_9",
                "message": "Hall motion active",
            },
            event_device_id="pixel_9",
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["receipt_match_type"], "fallback_message")

    def test_tokenless_receipt_matches_generic_mobile_app_name_variants(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="sensor_alert",
            device_id="mobile_app_family_iphone_15_pro",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="Mobile_App_Family_iPhone_15_Pro",
            correlation=notification_history.build_receipt_correlation(
                message="Front door open",
                event_type="sensor_alert",
            ),
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {
                "deviceName": "Family iPhone 15 Pro",
                "data": {"body": "Front door open"},
            },
            event_device_id=["Family iPhone 15 Pro", "ios_webhook_id"],
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["receipt_match_type"], "fallback_message")

    def test_tokenless_receipt_uses_nested_notification_tag(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="alarm_triggered",
            device_id="mobile_app_wall_tablet",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="mobile_app_wall_tablet",
            correlation=notification_history.build_receipt_correlation(
                tag="rubise_receipt_wall_tablet",
                event_type="alarm_triggered",
            ),
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {
                "deviceId": "wall tablet",
                "notification": {
                    "data": {
                        "notificationTag": "rubise_receipt_wall_tablet",
                    },
                },
            },
            event_device_id="wall tablet",
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["receipt_match_type"], "fallback_correlation")

    def test_tokenless_receipt_can_match_unique_strong_tag_without_device_id(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="alarm_triggered",
            device_id="mobile_app_android_phone",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="mobile_app_android_phone",
            correlation=notification_history.build_receipt_correlation(
                tag="rubise_receipt_android_phone",
                event_type="alarm_triggered",
            ),
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {"data": {"tag": "rubise_receipt_android_phone"}},
            event_device_id=None,
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["receipt_state"], "receipt_confirmed")
        self.assertEqual(record["receipt_match_type"], "fallback_correlation")

    def test_tokenless_receipt_without_device_needs_strong_unique_correlation(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="sensor_alert",
            device_id="mobile_app_android_phone",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="mobile_app_android_phone",
            correlation=notification_history.build_receipt_correlation(
                message="Repeated alert",
                event_type="sensor_alert",
            ),
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {"message": "Repeated alert"},
            event_device_id=None,
        ))

        self.assertFalse(matched)

    def test_ambiguous_tokenless_receipt_records_safe_diagnostic(self):
        storage = FakeStorage()
        for _ in range(2):
            record_id = asyncio.run(notification_history.record_notification_history(
                storage,
                status="accepted",
                event_type="sensor_alert",
                device_id="mobile_app_pixel_9",
            ))
            asyncio.run(notification_history.update_notification_history_receipt_request(
                storage,
                record_id,
                receipt_requested=True,
                receipt_state="awaiting_receipt",
                expected_mobile_device_id="mobile_app_pixel_9",
                correlation=notification_history.build_receipt_correlation(
                    tag="rubise_sensor_alert_hall",
                    event_type="sensor_alert",
                ),
            ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {"device_id": "mobile_app_pixel_9", "data": {"tag": "rubise_sensor_alert_hall"}},
            event_device_id="mobile_app_pixel_9",
        ))
        payload = notification_history.public_notification_history_payload(storage.data)

        self.assertFalse(matched)
        self.assertEqual(payload["receipt_diagnostics"][0]["reason"], "ambiguous_tokenless_receipt")
        self.assertNotIn("rubise_sensor_alert_hall", str(payload))

    def test_tokenless_receipt_prefers_unique_stronger_correlation(self):
        storage = FakeStorage()
        first_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="sensor_alert",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            first_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="mobile_app_pixel_9",
            correlation=notification_history.build_receipt_correlation(
                message="Hall motion active",
                event_type="sensor_alert",
            ),
        ))
        second_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="sensor_alert",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            second_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            expected_mobile_device_id="mobile_app_pixel_9",
            correlation=notification_history.build_receipt_correlation(
                message="Hall motion active",
                tag="rubise_receipt_target",
                event_type="sensor_alert",
            ),
        ))

        matched = asyncio.run(notification_history.confirm_notification_receipt_by_event(
            storage,
            {
                "device_id": "pixel_9",
                "message": "Hall motion active",
                "data": {"tag": "rubise_receipt_target"},
            },
            event_device_id="pixel_9",
        ))
        records = notification_history.public_notification_history_payload(storage.data)["records"]
        confirmed = [record for record in records if record["receipt_state"] == "receipt_confirmed"]

        self.assertTrue(matched)
        self.assertEqual(len(confirmed), 1)
        self.assertEqual(confirmed[0]["receipt_match_type"], "fallback_correlation")

    def test_receipt_timeout_becomes_no_receipt_observed(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="test_notification",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            delivery_id="opaque-delivery-token",
            expected_mobile_device_id="mobile_app_pixel_9",
            threshold_minutes=5,
        ))
        storage.data["notifications"]["history"]["records"][0]["receipt_threshold_at"] = "2026-07-01T11:00:00+00:00"

        payload = notification_history.public_notification_history_payload(storage.data)

        self.assertEqual(payload["records"][0]["receipt_state"], "no_receipt_observed")

    def test_notification_interaction_is_recorded_without_action_token(self):
        storage = FakeStorage()
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="alarm_triggered_actionable",
            device_id="mobile_app_pixel_9",
            actionable=True,
            action_labels=["Disarm"],
        ))

        asyncio.run(notification_history.mark_notification_history_interaction(
            storage,
            record_id,
            action_key="alarm_disarm_pin",
            action_label="Disarm alarm",
            authorization_method="rubise_pin",
            authorization_result="accepted",
            assigned_user_id="user-1",
        ))
        asyncio.run(notification_history.mark_notification_history_interaction(
            storage,
            record_id,
            action_key="alarm_disarm_pin",
            action_label="Disarm alarm",
            action_result="success",
            action_result_reason="already_disarmed",
        ))
        raw_record = storage.data["notifications"]["history"]["records"][0]
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertEqual(record["interaction_state"], "action_used")
        self.assertEqual(record["interaction_action_key"], "alarm_disarm_pin")
        self.assertEqual(record["interaction_action_label"], "Disarm alarm")
        self.assertEqual(raw_record["authorization_method"], "rubise_pin")
        self.assertEqual(raw_record["authorization_result"], "accepted")
        self.assertEqual(raw_record["assigned_user_id"], "user-1")
        self.assertEqual(record["action_result"], "success")
        self.assertEqual(record["action_result_reason"], "already_disarmed")
        self.assertIsNotNone(record["action_result_at"])
        self.assertIsNotNone(record["interaction_at"])

    def test_notification_cleared_is_recorded_by_delivery_id(self):
        storage = FakeStorage()
        delivery_id = "opaque-clear-token"
        record_id = asyncio.run(notification_history.record_notification_history(
            storage,
            status="accepted",
            event_type="alarm_triggered_actionable",
            device_id="mobile_app_pixel_9",
        ))
        asyncio.run(notification_history.update_notification_history_receipt_request(
            storage,
            record_id,
            receipt_requested=True,
            receipt_state="awaiting_receipt",
            delivery_id=delivery_id,
            expected_mobile_device_id="mobile_app_pixel_9",
        ))

        matched = asyncio.run(notification_history.mark_notification_history_cleared_by_delivery(
            storage,
            delivery_id,
            event_device_id="mobile_app_pixel_9",
        ))
        record = notification_history.public_notification_history_payload(storage.data)["records"][0]

        self.assertTrue(matched)
        self.assertEqual(record["interaction_state"], "notification_cleared")
        self.assertIsNotNone(record["interaction_at"])
        self.assertNotIn(delivery_id, str(record))

    def test_initial_config_projection_excludes_history_records_and_diagnostics(self):
        data = {
            "notifications": {
                "enabled": True,
                "devices": {"phone": {"enabled": True}},
                "history": {
                    "retention_days": 5,
                    "store_message_preview": True,
                    "receipt_threshold_minutes": 20,
                    "last_cleanup_at": "2026-07-01T12:00:00+00:00",
                    "records": [{"id": "large-history-record"}],
                    "receipt_diagnostics": [{"reason": "not_matched"}],
                },
            }
        }

        payload = notification_history.notification_config_payload(data)

        self.assertTrue(payload["enabled"])
        self.assertIn("phone", payload["devices"])
        self.assertEqual(payload["history"]["retention_days"], 5)
        self.assertTrue(payload["history"]["store_message_preview"])
        self.assertEqual(payload["history"]["receipt_threshold_minutes"], 20)
        self.assertNotIn("records", payload["history"])
        self.assertNotIn("receipt_diagnostics", payload["history"])
        self.assertIn("records", data["notifications"]["history"])

    def test_receipt_threshold_setting_is_validated_and_public(self):
        storage = FakeStorage()

        history = asyncio.run(notification_history.update_notification_history_settings(
            storage,
            receipt_threshold_minutes=30,
        ))
        payload = notification_history.public_notification_history_payload(storage.data)

        self.assertEqual(history["receipt_threshold_minutes"], 30)
        self.assertEqual(payload["receipt_threshold_minutes"], 30)
        with self.assertRaises(ValueError):
            asyncio.run(notification_history.update_notification_history_settings(
                storage,
                receipt_threshold_minutes=2,
            ))


class DurableDeviceNoticeHistoryTests(unittest.IsolatedAsyncioTestCase):
    async def test_retry_reuses_identity_and_rejects_another_target(self):
        storage = FakeStorage()
        kwargs = dict(status="pending", event_type="sensor_alert", device_id="phone",
                      delivery_id="device_alert_notice_test")
        first = await notification_history.record_notification_history(storage, **kwargs)
        self.assertEqual(first, await notification_history.record_notification_history(storage, **kwargs))
        self.assertEqual(1, len(storage.data["notifications"]["history"]["records"]))
        kwargs["device_id"] = "other"
        self.assertIsNone(await notification_history.record_notification_history(storage, **kwargs))

    async def test_failed_write_cannot_be_reused_as_a_durable_record(self):
        storage = FakeStorage(fail_save=True)
        kwargs = dict(status="pending", event_type="sensor_alert", device_id="phone",
                      delivery_id="device_alert_notice_test")
        self.assertIsNone(await notification_history.record_notification_history(storage, **kwargs))
        self.assertEqual([], storage.data["notifications"]["history"]["records"])
        storage.fail_save = False
        self.assertEqual("device_alert_notice_test", await notification_history.record_notification_history(storage, **kwargs))
        self.assertEqual(2, storage.saved)


if __name__ == "__main__":
    unittest.main()
