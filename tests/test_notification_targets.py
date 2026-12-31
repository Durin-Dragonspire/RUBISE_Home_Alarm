from __future__ import annotations

import asyncio
import copy
import unittest
from datetime import datetime, timedelta

from notification_targets import (
    CAPABILITY_BEST_EFFORT,
    CAPABILITY_SUPPORTED,
    CompanionNotificationManager,
    NotificationTransportOutcomeUnknown,
    NotificationTargetAdapterRegistry,
    TARGET_EVENT_OUTPUT,
    TARGET_HTML5_PUSH,
    TARGET_LEGACY_NOTIFY,
    TARGET_MOBILE_APP,
    TARGET_RUBISE_NATIVE_APP,
    TARGET_NOTIFY_ENTITY,
    attach_rubise_native_envelope,
    build_event_output_payload,
    build_legacy_service_payload,
    build_notification_envelope,
    demote_unverified_rubise_native_target,
    ensure_target_schema,
    is_synthesized_rubise_app_target,
    synthesize_rubise_native_app_targets,
    normalize_target_type,
    notification_target_matches_rubise_transport,
    notify_entity_state_is_targetable,
    reconcile_rubise_native_app_targets,
    rubise_native_transport_index,
    target_capabilities,
    validate_custom_payload,
)


def _envelope(**overrides):
    value = {
        "notification_id": "notification-1",
        "delivery_id": "delivery-1",
        "notification_type": "alarm_triggered",
        "category": "alarm_lifecycle",
        "created_at": "2026-07-29T12:00:00+00:00",
        "target_id": "target-1",
        "target_type": TARGET_EVENT_OUTPUT,
        "language": "en",
        "title": "Alarm triggered",
        "subtitle": "Home",
        "message": "Entrance sensor triggered the alarm.",
        "requested_severity": "critical",
        "effective_delivery_behavior": "sound",
        "delivery_behavior_source": "event_default",
        "replacement_tag": "incident-1",
        "incident_id": "incident-1",
        "context": {"sensor_name": "Entrance"},
        "actions": [{"title": "Open RUBISE", "behavior": "open"}],
        "receipt_policy": "automatic",
        "delivery_policy": {"platform": "android", "override": False},
    }
    value.update(overrides)
    return value


class FakeBus:
    def __init__(self):
        self.events = []

    def async_fire(self, event_type, payload):
        self.events.append((event_type, payload))


class FakeServices:
    def __init__(self, html5=True, fail_services=None):
        self.html5 = html5
        self.fail_services = set(fail_services or [])
        self.calls = []

    def has_service(self, domain, service):
        return self.html5 and (domain, service) == ("html5", "send_message")

    async def async_call(self, domain, service, data, **kwargs):
        self.calls.append((domain, service, data, kwargs))
        if f"{domain}.{service}" in self.fail_services:
            raise RuntimeError(f"{domain}.{service} failed")


class FakeHass:
    def __init__(self, html5=True, fail_services=None):
        self.bus = FakeBus()
        self.services = FakeServices(
            html5=html5,
            fail_services=fail_services,
        )


class FakeState:
    def __init__(self, state):
        self.state = state


class NotificationTargetSchemaTests(unittest.TestCase):
    def test_new_notify_entity_unknown_state_is_targetable_for_first_send(self):
        self.assertTrue(notify_entity_state_is_targetable(FakeState("unknown")))
        self.assertTrue(
            notify_entity_state_is_targetable(
                FakeState("2026-07-31T12:34:56+00:00")
            )
        )

    def test_only_missing_or_explicitly_unavailable_notify_entity_is_blocked(self):
        self.assertFalse(notify_entity_state_is_targetable(None))
        self.assertFalse(notify_entity_state_is_targetable(FakeState("unavailable")))
    def test_legacy_aliases_normalize_without_changing_mobile(self):
        self.assertEqual(normalize_target_type("custom_event"), TARGET_EVENT_OUTPUT)
        self.assertEqual(normalize_target_type("notify_service"), TARGET_LEGACY_NOTIFY)
        self.assertEqual(normalize_target_type("", service="mobile_app_phone"), TARGET_MOBILE_APP)

    def test_schema_migration_is_idempotent(self):
        target = {"target_type": "custom_event", "event_type": "home_alarm_notice"}
        self.assertTrue(ensure_target_schema("event-1", target))
        self.assertEqual(target["target_type"], TARGET_EVENT_OUTPUT)
        self.assertEqual(target["payload_preset"], "legacy")
        self.assertFalse(ensure_target_schema("event-1", target))

    def test_capability_matrix_does_not_pretend_generic_notify_is_mobile(self):
        mobile = target_capabilities(TARGET_MOBILE_APP)
        html5 = target_capabilities(TARGET_HTML5_PUSH)
        generic = target_capabilities(TARGET_NOTIFY_ENTITY)
        self.assertEqual(mobile["critical"], CAPABILITY_SUPPORTED)
        self.assertEqual(html5["received_callback"], CAPABILITY_BEST_EFFORT)
        self.assertNotEqual(generic["action_buttons"], CAPABILITY_SUPPORTED)

    def test_envelope_filters_secret_and_location_context(self):
        envelope = build_notification_envelope(
            notification_id="notification-1",
            delivery_id="delivery-1",
            event_type="alarm_triggered",
            category="alarm_lifecycle",
            target_id="phone",
            target_type=TARGET_MOBILE_APP,
            prepared={
                "title": "Alarm", "message": "Triggered",
                "settings": {"language": "en"}, "delivery_behavior": {},
                "delivery_context": {}, "policy": {},
                "payload": {"data": {"tag": "incident-1", "clickAction": "/alarm"}},
            },
            context={"sensor_name": "Entrance", "test": True, "pin": "1234", "latitude": 1.2},
            actions=[
                {
                    "action": "RUBISE_OPEN_ALARM",
                    "title": "Open alarm",
                    "behavior": "default",
                    "protected": False,
                    "rubise_semantic_kind": "open",
                    "rubise_authorization": "open_only",
                }
            ],
        )
        self.assertEqual(envelope["context"], {"sensor_name": "Entrance", "test": True})
        self.assertEqual(envelope["delivery_id"], "delivery-1")
        self.assertEqual(2, envelope["schema_version"])
        self.assertEqual("alarm_triggered", envelope["event_type"])
        self.assertEqual("Triggered", envelope["body"])
        self.assertEqual("incident-1", envelope["replacement_id"])
        self.assertEqual("/alarm", envelope["deep_link"])
        self.assertEqual("RUBISE_OPEN_ALARM", envelope["actions"][0]["id"])
        self.assertEqual("Open alarm", envelope["actions"][0]["label"])
        self.assertFalse(envelope["actions"][0]["protected"])

    def test_phone_intent_says_what_happened_and_how_urgent(self):
        presentation = self._presentation(
            "alarm_triggered", severity="critical",
            intent={"slot": "critical", "seq": 7, "override": {"mode": "sound", "alarm_stream": True, "dnd": True}},
        )
        self.assertEqual(presentation["intent"], {"v": 1, "k": "alarm_triggered", "s": "critical", "q": 7, "o": "ring"})
        # The legacy fields stay for older apps and give the channel family.
        self.assertEqual(presentation["severity"], "critical")
        reminder = self._presentation("alarm_triggered", intent={"slot": ""}, context={"is_reminder": True})["intent"]
        self.assertEqual((reminder["k"], reminder["s"]), ("alarm_still_triggered_reminder", ""))
        pin = self._presentation("failed_pin", intent={"slot": "warning", "floor": "vibrate",
                                                       "override": {"mode": "silent"}})["intent"]
        self.assertEqual(pin["f"], "vibrate")
        self.assertNotIn("o", pin)  # an override can never make things quieter
        self.assertEqual(self._presentation("alarm_armed", intent={"override": {"mode": "vibrate"}})["intent"]["o"],
                         "vibrate")
        self.assertNotIn("intent", self._presentation("alarm_triggered"))

    def _presentation(self, event_type, *, severity=None, mode="sound", channel=None, intent=None, context=None):
        data = {"tag": "incident-1"}
        if channel:
            data["channel"] = channel
        return build_notification_envelope(
            notification_id="notification-1", delivery_id="delivery-1",
            event_type=event_type, category="alarm_lifecycle", target_id="phone",
            target_type=TARGET_MOBILE_APP,
            prepared={
                "title": "Alarm", "message": "Triggered", "effective_mode": mode,
                "settings": {"language": "en"}, "delivery_behavior": {},
                "delivery_context": {"severity": severity} if severity else {}, "policy": {},
                "payload": {"data": data},
            },
            context=context or {}, actions=[], intent=intent,
        )["presentation"]

    def test_alarm_incidents_are_presented_as_alarms_with_device_behavior(self):
        # "Device default" severity no longer turns a burglary into an ordinary notice.
        self.assertEqual("critical", self._presentation("alarm_triggered")["severity"])
        self.assertEqual("critical", self._presentation("alarm_escalation")["severity"])
        self.assertEqual("emergency", self._presentation("sos_incident_created")["severity"])
        self.assertEqual("emergency", self._presentation("duress_escalation")["severity"])
        self.assertEqual("high", self._presentation("entry_delay_started")["severity"])
        self.assertEqual("", self._presentation("alarm_armed_away")["severity"])
        # An alarm stays on an alarm channel even if the message editor
        # calls it a warning; other events keep their explicit severity.
        self.assertEqual("critical", self._presentation("alarm_triggered", severity="warning")["severity"])
        self.assertEqual("emergency", self._presentation("alarm_triggered", severity="emergency")["severity"])
        self.assertEqual("emergency", self._presentation("sos_incident_created", severity="info")["severity"])
        self.assertEqual("warning", self._presentation("sensor_alert", severity="warning")["severity"])
        # The device's sound / vibrate / silent choice and alarm-stream override travel with it.
        self.assertEqual("vibrate", self._presentation("alarm_triggered", mode="vibrate")["behavior"])
        self.assertEqual("silent", self._presentation("alarm_triggered", mode="silent")["behavior"])
        # An unknown mode vibrates rather than ringing.
        self.assertEqual("vibrate", self._presentation("alarm_triggered", mode="weird")["behavior"])
        self.assertTrue(self._presentation("alarm_triggered", channel="alarm_stream")["alarm_stream"])
        self.assertFalse(self._presentation("alarm_triggered")["alarm_stream"])

    def test_native_target_reuses_exact_ha_transport_and_preserves_companion(self):
        devices = {
            "mobile_app_official": {
                "service": "mobile_app_official",
                "target_type": TARGET_MOBILE_APP,
                "enabled": True,
                "available": True,
            },
            "mobile_app_rubise_phone": {
                "service": "mobile_app_rubise_phone",
                "target_type": TARGET_MOBILE_APP,
                "enabled": True,
                "available": True,
                "settings": {"language": "pt", "notification_mode": "vibrate"},
                "escalation": {"enabled": True, "interval_seconds": 30},
            },
        }
        notification_config = {
            "devices": devices,
            "groups": {"family": ["mobile_app_rubise_phone"]},
            "rules": {
                "alarm_triggered": {
                    "devices": ["mobile_app_rubise_phone"],
                    "groups": ["family"],
                }
            },
            "message_templates": {
                "device_overrides": {
                    "mobile_app_rubise_phone": {
                        "alarm_triggered": {"title": "Exact overridden title"}
                    }
                }
            },
        }
        references_before = copy.deepcopy(
            {
                key: value
                for key, value in notification_config.items()
                if key != "devices"
            }
        )
        mobile_devices = {
            "mobile-record-1": {
                "device_id": "mobile-record-1",
                "profile_id": "profile-1",
                "installation_id": "installation-1",
                "ha_registration_id": "webhook-1",
                "assigned_user_id": "alice",
                "usage_profile": "personal",
                "status": "active",
                "push_status": {"cloud_registration": True},
            }
        }
        changed = reconcile_rubise_native_app_targets(
            devices,
            mobile_devices,
            [
                {
                    "app_id": "io.rubisehomealarm.app",
                    "installation_id": "installation-1",
                    "webhook_id": "webhook-1",
                    "notify_services": ["mobile_app_rubise_phone"],
                }
            ],
        )

        self.assertGreater(changed, 0)
        self.assertEqual(2, len(devices))
        self.assertEqual(
            TARGET_MOBILE_APP,
            devices["mobile_app_official"]["target_type"],
        )
        native = devices["mobile_app_rubise_phone"]
        self.assertEqual(TARGET_RUBISE_NATIVE_APP, native["target_type"])
        self.assertEqual("mobile-record-1", native["rubise_mobile_device_id"])
        self.assertEqual("webhook-1", native["mobile_app_webhook_id"])
        self.assertTrue(native["push_registration_linked"])
        self.assertEqual("pt", native["settings"]["language"])
        self.assertTrue(native["escalation"]["enabled"])
        self.assertEqual(
            references_before,
            {
                key: value
                for key, value in notification_config.items()
                if key != "devices"
            },
        )
        self.assertEqual(
            "mobile_app_rubise_phone",
            mobile_devices["mobile-record-1"]["native_target_id"],
        )

    def test_native_target_ambiguous_registration_fails_closed(self):
        devices = {
            "mobile_app_shared_name": {
                "service": "mobile_app_shared_name",
                "target_type": TARGET_MOBILE_APP,
                "enabled": True,
                "available": True,
            }
        }
        mobile_devices = {
            key: {
                "device_id": key,
                "profile_id": f"profile-{key}",
                "installation_id": f"installation-{key}",
                "ha_registration_id": f"webhook-{key}",
                "assigned_user_id": key,
                "usage_profile": "personal",
                "status": "active",
            }
            for key in ("one", "two")
        }
        registrations = [
            {
                "app_id": "io.rubisehomealarm.app",
                "installation_id": record["installation_id"],
                "webhook_id": record["ha_registration_id"],
                "notify_services": ["mobile_app_shared_name"],
            }
            for record in mobile_devices.values()
        ]

        changed = reconcile_rubise_native_app_targets(
            devices,
            mobile_devices,
            registrations,
        )

        self.assertEqual(0, changed)
        self.assertEqual(
            TARGET_MOBILE_APP,
            devices["mobile_app_shared_name"]["target_type"],
        )

    def test_registration_without_notify_entity_gets_deterministic_setup_target(self):
        devices = {}
        mobile_devices = {
            "mobile_0123456789abcdef": {
                "device_name": "sdk_gphone64_x86_64",
                "installation_id": "installation-new",
                "ha_registration_id": "webhook-new",
                "status": "pending",
                "assigned_user_id": None,
            }
        }
        registrations = [
            {
                "app_id": "io.rubisehomealarm.app",
                "config_entry_id": "entry-new",
                "installation_id": "installation-new",
                "webhook_id": "webhook-new",
                "notify_services": [],
                "notify_entities": [],
            },
            {
                "app_id": "io.homeassistant.companion.android",
                "config_entry_id": "entry-companion",
                "installation_id": "installation-companion",
                "webhook_id": "webhook-companion",
                "notify_services": [],
                "notify_entities": [],
            },
        ]

        changed = synthesize_rubise_native_app_targets(
            devices,
            mobile_devices,
            registrations,
            generic_service_available=False,
        )
        changed += reconcile_rubise_native_app_targets(
            devices,
            mobile_devices,
            registrations,
        )

        self.assertGreater(changed, 0)
        self.assertEqual(["rubise_app_mobile_0123456789abcdef"], list(devices))
        target = devices["rubise_app_mobile_0123456789abcdef"]
        self.assertEqual(TARGET_RUBISE_NATIVE_APP, target["target_type"])
        self.assertEqual("mobile_app", target["service"])
        self.assertEqual("entry-new", target["mobile_app_config_entry_id"])
        self.assertEqual("webhook-new", target["mobile_app_webhook_id"])
        self.assertEqual("mobile_0123456789abcdef", target["rubise_mobile_device_id"])
        self.assertTrue(target["rubise_link_verified"])
        self.assertFalse(target["enabled"])
        self.assertFalse(target["delivery_preference_configured"])
        self.assertFalse(target["available"])
        self.assertEqual(
            "rubise_app_mobile_0123456789abcdef",
            mobile_devices["mobile_0123456789abcdef"]["native_target_id"],
        )

    def test_synthesize_and_reconcile_agree_on_webhook_when_record_is_stale(self):
        # A record matched by installation id whose stored webhook differs from
        # the live registration used to flip-flop (one config save per pass).
        registration = {
            "app_id": "io.rubisehomealarm.app", "config_entry_id": "entry-1",
            "installation_id": "installation-1", "webhook_id": "webhook-live",
            "notify_services": [], "notify_entities": [],
        }
        record = {"device_name": "Phone", "installation_id": "installation-1",
                  "ha_registration_id": "webhook-stale", "status": "active"}
        devices, mobile_devices = {}, {"mobile_1": record}

        def one_pass():
            return (synthesize_rubise_native_app_targets(
                devices, mobile_devices, [registration], generic_service_available=True)
                + reconcile_rubise_native_app_targets(devices, mobile_devices, [registration]))

        one_pass()
        self.assertEqual(
            "webhook-live", next(iter(devices.values()))["mobile_app_webhook_id"])
        self.assertEqual(0, one_pass())
        self.assertEqual(0, one_pass())

    def test_native_target_platform_comes_from_the_rubise_registration(self):
        registration = {
            "app_id": "io.rubisehomealarm.app", "config_entry_id": "entry-1",
            "installation_id": "installation-1", "webhook_id": "webhook-1",
            "notify_services": [], "notify_entities": [],
        }
        record = {"device_name": "Phone", "installation_id": "installation-1",
                  "ha_registration_id": "webhook-1", "status": "active", "platform": "android"}
        devices, mobile_devices = {}, {"mobile_1": record}
        synthesize_rubise_native_app_targets(
            devices, mobile_devices, [registration], generic_service_available=True)
        self.assertEqual("android", devices["rubise_app_mobile_1"]["rubise_platform"])
        record["platform"] = "web"
        synthesize_rubise_native_app_targets(
            devices, mobile_devices, [registration], generic_service_available=True)
        self.assertNotIn("rubise_platform", devices["rubise_app_mobile_1"])

    def test_reenrollment_keeps_old_and_explicitly_excluded_new_targets_excluded(self):
        registration = {
            "app_id": "io.rubisehomealarm.app", "config_entry_id": "entry-1",
            "installation_id": "installation-1", "webhook_id": "webhook-1",
            "notify_services": [], "notify_entities": [],
        }
        old = {
            "mobile_app_app_id": "io.rubisehomealarm.app",
            "mobile_app_config_entry_id": "entry-1",
            "mobile_app_webhook_id": "webhook-1",
            "lifecycle_state": "excluded", "enabled": False,
        }
        new = copy.deepcopy(old)
        devices = {"old-target": old, "rubise_app_mobile_1": new}
        mobile_devices = {"mobile_1": {
            "device_name": "Phone", "installation_id": "installation-1",
            "ha_registration_id": "webhook-1", "status": "active",
            "native_target_id": "rubise_app_mobile_1", "reenrollment": {},
        }}
        before = copy.deepcopy(devices)
        self.assertEqual(0, synthesize_rubise_native_app_targets(
            devices, mobile_devices, [registration], generic_service_available=True))
        self.assertEqual(before, devices)
        self.assertIs(old, devices["old-target"])
        self.assertIs(new, devices["rubise_app_mobile_1"])

    def test_native_envelope_keeps_incident_actions(self):
        actions = [
            {"action": f"RUBISE_{kind}", "title": kind, "rubise_semantic_kind": kind,
             "rubise_authorization": "shared_pin"}
            for kind in ("disarm", "silence_siren", "false_alarm")
        ]
        envelope = build_notification_envelope(
            notification_id="incident-1", event_type="alarm_triggered", category="alarm",
            target_id="native-1", target_type=TARGET_RUBISE_NATIVE_APP,
            prepared={"title": "Alarm", "message": "Hall", "effective_mode": "sound",
                      "settings": {"language": "en"}},
            context={"incident_id": "alarm_1"},
            actions=actions,
        )
        self.assertEqual(["disarm", "silence_siren", "false_alarm"],
                         [action["semantic_kind"] for action in envelope["actions"]])

    def test_synthetic_target_uses_exact_registered_notify_service(self):
        devices = {}
        mobile_devices = {
            "mobile_exact": {
                "device_name": "Emulator 1",
                "installation_id": "installation-exact",
                "ha_registration_id": "webhook-exact",
                "status": "active",
                "assigned_user_id": "user-1",
            }
        }
        registrations = [{
            "app_id": "io.rubisehomealarm.app",
            "config_entry_id": "entry-exact",
            "installation_id": "installation-exact",
            "webhook_id": "webhook-exact",
            "registered_notify_service": "mobile_app_emulator_1",
            "notify_services": ["mobile_app_emulator_1"],
        }]

        changed = synthesize_rubise_native_app_targets(
            devices,
            mobile_devices,
            registrations,
            generic_service_available=False,
        )

        self.assertEqual(1, changed)
        target = devices["rubise_app_mobile_exact"]
        self.assertEqual("mobile_app_emulator_1", target["service"])
        self.assertTrue(target["available"])

    def test_reconcile_keeps_each_registration_service_with_its_device(self):
        devices = {
            "target-a": {
                "service": "mobile_app",
                "target_type": TARGET_RUBISE_NATIVE_APP,
                "mobile_app_config_entry_id": "entry-a",
                "mobile_app_webhook_id": "webhook-a",
                "rubise_mobile_device_id": "device-a",
            },
            "target-b": {
                "service": "mobile_app",
                "target_type": TARGET_RUBISE_NATIVE_APP,
                "mobile_app_config_entry_id": "entry-b",
                "mobile_app_webhook_id": "webhook-b",
                "rubise_mobile_device_id": "device-b",
            },
        }
        mobile_devices = {
            "device-a": {
                "installation_id": "installation-a",
                "ha_registration_id": "webhook-a",
                "status": "active",
                "assigned_user_id": "user-a",
            },
            "device-b": {
                "installation_id": "installation-b",
                "ha_registration_id": "webhook-b",
                "status": "active",
                "assigned_user_id": "user-b",
            },
        }
        registrations = [
            {
                "app_id": "io.rubisehomealarm.app",
                "config_entry_id": "entry-a",
                "installation_id": "installation-a",
                "webhook_id": "webhook-a",
                "registered_notify_service": "mobile_app_phone_a",
                "notify_services": ["mobile_app_phone_a"],
            },
            {
                "app_id": "io.rubisehomealarm.app",
                "config_entry_id": "entry-b",
                "installation_id": "installation-b",
                "webhook_id": "webhook-b",
                "registered_notify_service": "mobile_app_phone_b",
                "notify_services": ["mobile_app_phone_b"],
            },
        ]

        changed = reconcile_rubise_native_app_targets(
            devices,
            mobile_devices,
            registrations,
        )

        self.assertGreater(changed, 0)
        self.assertEqual("mobile_app_phone_a", devices["target-a"]["service"])
        self.assertEqual("mobile_app_phone_b", devices["target-b"]["service"])

    def test_synthetic_setup_target_is_idempotent_and_requires_exact_live_rubise_registration(self):
        devices = {}
        mobile_devices = {
            "mobile_exact": {
                "device_name": "Phone",
                "installation_id": "installation-exact",
                "ha_registration_id": "webhook-exact",
                "status": "pending",
            }
        }
        official_only = [{
            "app_id": "io.homeassistant.companion.android",
            "config_entry_id": "entry-official",
            "installation_id": "installation-exact",
            "webhook_id": "webhook-exact",
        }]
        self.assertEqual(
            0,
            synthesize_rubise_native_app_targets(
                devices,
                mobile_devices,
                official_only,
                generic_service_available=True,
            ),
        )
        self.assertEqual({}, devices)

        rubise = [{
            "app_id": "io.rubisehomealarm.app",
            "config_entry_id": "entry-rubise",
            "installation_id": "installation-exact",
            "webhook_id": "webhook-exact",
        }]
        self.assertEqual(
            1,
            synthesize_rubise_native_app_targets(
                devices,
                mobile_devices,
                rubise,
                generic_service_available=True,
            ),
        )
        self.assertEqual(
            0,
            synthesize_rubise_native_app_targets(
                devices,
                mobile_devices,
                rubise,
                generic_service_available=True,
            ),
        )
        self.assertTrue(devices["rubise_app_mobile_exact"]["available"])

    def test_synthetic_setup_target_matches_webhook_when_ha_device_id_differs(self):
        devices = {}
        mobile_devices = {
            "mobile_pending": {
                "device_name": "sdk_gphone64_x86_64",
                "installation_id": "flutter-install",
                "ha_registration_id": "webhook-live",
                "status": "pending",
            }
        }
        registrations = [{
            "app_id": "io.rubisehomealarm.app",
            "config_entry_id": "entry-live",
            "installation_id": "ha-device-registry-id",
            "webhook_id": "webhook-live",
        }]

        changed = synthesize_rubise_native_app_targets(
            devices,
            mobile_devices,
            registrations,
            generic_service_available=True,
        )
        changed += reconcile_rubise_native_app_targets(
            devices,
            mobile_devices,
            registrations,
        )

        self.assertGreater(changed, 0)
        target = devices["rubise_app_mobile_pending"]
        self.assertEqual("entry-live", target["mobile_app_config_entry_id"])
        self.assertEqual("webhook-live", target["mobile_app_webhook_id"])
        self.assertEqual("mobile_pending", target["rubise_mobile_device_id"])
        self.assertEqual(
            "rubise_app_mobile_pending",
            mobile_devices["mobile_pending"]["native_target_id"],
        )
        self.assertTrue(target["rubise_link_verified"])

    def test_same_name_reinstall_uses_exact_config_entry_notify_entity(self):
        devices = {
            "notify.sdk_gphone64_x86_64": {
                "service": "mobile_app_sdk_gphone64_x86_64",
                "entity_id": "notify.sdk_gphone64_x86_64",
                "mobile_app_config_entry_id": "entry-old",
                "target_type": TARGET_MOBILE_APP,
                "enabled": False,
            },
            "notify.sdk_gphone64_x86_64_2": {
                "service": "mobile_app_sdk_gphone64_x86_64",
                "entity_id": "notify.sdk_gphone64_x86_64_2",
                "mobile_app_config_entry_id": "entry-new",
                "target_type": TARGET_MOBILE_APP,
                "enabled": False,
            },
        }
        mobile_devices = {
            "new-record": {
                "installation_id": "installation-new",
                "ha_registration_id": "webhook-new",
                "status": "pending",
                "assigned_user_id": None,
            }
        }
        registrations = [
            {
                "app_id": "io.rubisehomealarm.app",
                "config_entry_id": "entry-old",
                "installation_id": "installation-old",
                "webhook_id": "webhook-old",
                "notify_services": ["mobile_app_sdk_gphone64_x86_64"],
                "notify_entities": ["notify.sdk_gphone64_x86_64"],
            },
            {
                "app_id": "io.rubisehomealarm.app",
                "config_entry_id": "entry-new",
                "installation_id": "installation-new",
                "webhook_id": "webhook-new",
                "notify_services": ["mobile_app_sdk_gphone64_x86_64"],
                "notify_entities": ["notify.sdk_gphone64_x86_64_2"],
            },
        ]

        changed = reconcile_rubise_native_app_targets(
            devices,
            mobile_devices,
            registrations,
        )

        self.assertGreater(changed, 0)
        self.assertEqual(
            TARGET_MOBILE_APP,
            devices["notify.sdk_gphone64_x86_64"]["target_type"],
        )
        target = devices["notify.sdk_gphone64_x86_64_2"]
        self.assertEqual(TARGET_RUBISE_NATIVE_APP, target["target_type"])
        self.assertEqual("new-record", target["rubise_mobile_device_id"])
        self.assertEqual("webhook-new", target["mobile_app_webhook_id"])
        self.assertTrue(target["rubise_link_verified"])
        self.assertEqual(
            "notify.sdk_gphone64_x86_64_2",
            mobile_devices["new-record"]["native_target_id"],
        )

    def test_official_companion_registration_is_never_classified_as_rubise(self):
        devices = {
            "mobile_app_phone": {
                "service": "mobile_app_phone",
                "target_type": TARGET_MOBILE_APP,
                "enabled": True,
            }
        }
        mobile_devices = {
            "rubise": {
                "installation_id": "installation-1",
                "ha_registration_id": "webhook-1",
                "status": "active",
                "assigned_user_id": "admin",
            }
        }
        changed = reconcile_rubise_native_app_targets(
            devices,
            mobile_devices,
            [{
                "app_id": "io.homeassistant.companion.android",
                "installation_id": "installation-1",
                "webhook_id": "webhook-1",
                "notify_services": ["mobile_app_phone"],
            }],
        )
        self.assertEqual(0, changed)
        self.assertEqual(TARGET_MOBILE_APP, devices["mobile_app_phone"]["target_type"])

    def test_linked_target_requires_exact_registration_notify_service(self):
        devices = {
            "mobile_app_companion": {
                "service": "mobile_app_companion",
                "target_type": TARGET_MOBILE_APP,
                "enabled": True,
                "rubise_mobile_device_id": "rubise",
            }
        }
        mobile_devices = {
            "rubise": {
                "installation_id": "installation-1",
                "ha_registration_id": "webhook-1",
                "status": "active",
                "assigned_user_id": "admin",
            }
        }
        changed = reconcile_rubise_native_app_targets(
            devices,
            mobile_devices,
            [{
                "app_id": "io.rubisehomealarm.app",
                "installation_id": "installation-1",
                "webhook_id": "webhook-1",
                "notify_services": ["mobile_app_rubise"],
            }],
        )
        self.assertEqual(0, changed)
        self.assertEqual(
            TARGET_MOBILE_APP,
            devices["mobile_app_companion"]["target_type"],
        )

    def test_historical_native_link_without_live_rubise_registration_loses_proof(self):
        target = {
            "service": "mobile_app_pixel_9",
            "target_type": TARGET_RUBISE_NATIVE_APP,
            "enabled": True,
            "rubise_mobile_device_id": "rubise-record",
            "rubise_installation_id": "rubise-installation",
            "mobile_app_webhook_id": "rubise-webhook",
            "mobile_app_app_id": "io.rubisehomealarm.app",
            "rubise_link_verified": True,
        }
        record = {
            "installation_id": "rubise-installation",
            "ha_registration_id": "rubise-webhook",
            "status": "active",
            "assigned_user_id": "admin",
        }

        changed = reconcile_rubise_native_app_targets(
            {"mobile_app_pixel_9": target},
            {"rubise-record": record},
            [],
        )

        self.assertGreater(changed, 0)
        self.assertFalse(target["enabled"])
        self.assertFalse(target["rubise_link_verified"])
        self.assertEqual("registration_mismatch", target["rubise_mobile_status"])
        self.assertEqual(
            "rubise_native_registration_mismatch",
            target["availability_reason"],
        )

    def test_mismatch_label_goes_away_once_the_registration_matches_again(self):
        target = {
            "target_type": TARGET_RUBISE_NATIVE_APP, "enabled": True, "available": True,
            "service": "mobile_app_panel",
            "rubise_mobile_device_id": "panel-1",
            "mobile_app_app_id": "io.rubisehomealarm.app",
            "availability_reason": "rubise_native_registration_mismatch",
        }
        reconcile_rubise_native_app_targets(
            {"rubise_app_panel-1": target},
            {"panel-1": {
                "installation_id": "installation-1", "ha_registration_id": "webhook-2",
                "status": "active", "assigned_user_id": None,
                "usage_profile": "shared_alarm_interface",
                "approved_usage_profile": "shared_alarm_interface",
                "native_target_id": "rubise_app_panel-1",
            }},
            [{
                "app_id": "io.rubisehomealarm.app", "installation_id": "installation-1",
                "webhook_id": "webhook-2", "notify_services": ["mobile_app_panel"],
            }],
        )
        self.assertTrue(target["rubise_link_verified"])
        self.assertTrue(target["enabled"])
        self.assertNotIn("availability_reason", target)

    def test_official_companion_wrongly_labeled_rubise_is_demoted_and_stays_enabled(self):
        target = {
            "service": "mobile_app_pixel_9",
            "target_type": TARGET_RUBISE_NATIVE_APP,
            "enabled": True,
            "available": True,
            "rubise_mobile_device_id": "wrong-link",
            "rubise_installation_id": "not-rubise",
            "mobile_app_webhook_id": "pixel-webhook",
            "rubise_link_verified": True,
        }

        changed = reconcile_rubise_native_app_targets(
            {"mobile_app_pixel_9": target},
            {},
            [],
        )

        self.assertGreater(changed, 0)
        self.assertEqual(TARGET_MOBILE_APP, target["target_type"])
        self.assertTrue(target["enabled"])
        self.assertNotIn("rubise_mobile_device_id", target)
        self.assertFalse(is_synthesized_rubise_app_target("mobile_app_pixel_9", target))

    def test_rubise_named_notify_service_is_not_an_official_companion_identity(self):
        index = rubise_native_transport_index([
            {
                "app_id": "io.rubisehomealarm.app",
                "config_entry_id": "entry-rubise",
                "installation_id": "installation-1",
                "webhook_id": "webhook-1",
                "notify_services": ["mobile_app_sdk_gphone64_x86_64"],
                "notify_entities": ["notify.sdk_gphone64_x86_64"],
            }
        ])
        leftover = {
            "service": "mobile_app_sdk_gphone64_x86_64",
            "auto_discovered": True,
            "target_type": TARGET_MOBILE_APP,
        }
        companion = {
            "service": "mobile_app_pixel_9",
            "auto_discovered": True,
            "target_type": TARGET_MOBILE_APP,
        }
        self.assertTrue(
            notification_target_matches_rubise_transport(
                "mobile_app_sdk_gphone64_x86_64", leftover, index
            )
        )
        self.assertFalse(
            notification_target_matches_rubise_transport(
                "mobile_app_pixel_9", companion, index
            )
        )
        demoted = {
            "target_type": TARGET_RUBISE_NATIVE_APP,
            "enabled": True,
            "availability_reason": "rubise_mobile_device_pending",
            "rubise_mobile_device_id": "x",
        }
        self.assertTrue(demote_unverified_rubise_native_target(demoted))
        self.assertEqual(TARGET_MOBILE_APP, demoted["target_type"])
        self.assertTrue(demoted["enabled"])
        self.assertNotIn("availability_reason", demoted)

    def test_pending_native_target_is_linked_but_cannot_be_enabled(self):
        target = {
            "service": "mobile_app_rubise_phone",
            "target_type": TARGET_MOBILE_APP,
            "enabled": True,
            "available": True,
        }
        record = {
            "device_id": "mobile-record-1",
            "profile_id": "profile-1",
            "installation_id": "installation-1",
            "ha_registration_id": "webhook-1",
            "assigned_user_id": None,
            "usage_profile": "personal",
            "status": "pending",
        }
        reconcile_rubise_native_app_targets(
            {"mobile_app_rubise_phone": target},
            {"mobile-record-1": record},
            [
                {
                    "app_id": "io.rubisehomealarm.app",
                    "installation_id": "installation-1",
                    "webhook_id": "webhook-1",
                    "notify_services": ["mobile_app_rubise_phone"],
                }
            ],
        )
        self.assertEqual(TARGET_RUBISE_NATIVE_APP, target["target_type"])
        self.assertFalse(target["enabled"])
        self.assertEqual("rubise_mobile_device_pending", target["availability_reason"])

    def test_native_envelope_is_exact_and_official_companion_is_unchanged(self):
        envelope = _envelope(target_type=TARGET_RUBISE_NATIVE_APP)
        native_payload = {"title": "Exact title", "data": {"channel": "alarm"}}
        companion_payload = {"title": "Exact title", "data": {"channel": "alarm"}}

        self.assertTrue(
            attach_rubise_native_envelope(
                native_payload,
                envelope,
                TARGET_RUBISE_NATIVE_APP,
            )
        )
        self.assertEqual(
            envelope,
            native_payload["data"]["rubise_native_envelope"],
        )
        self.assertFalse(
            attach_rubise_native_envelope(
                companion_payload,
                envelope,
                TARGET_MOBILE_APP,
            )
        )
        self.assertEqual(
            {"title": "Exact title", "data": {"channel": "alarm"}},
            companion_payload,
        )

    def test_native_envelope_carries_bounded_speech_projection_only_for_rubise(self):
        prepared = {
            "title": "Alarme",
            "message": "Movimento detetado",
            "effective_mode": "sound",
            "settings": {"language": "pt-PT"},
            "template": {"language": "pt-PT", "rendered": {}},
        }
        native = build_notification_envelope(
            notification_id="notification-1",
            event_type="alarm_triggered",
            category="alarm",
            target_id="native-1",
            target_type=TARGET_RUBISE_NATIVE_APP,
            prepared=prepared,
            context={"incident_id": "episode-1"},
            privacy={"classification": "sensitive", "effective_mode": "full"},
        )
        speech = native["speech"]
        self.assertEqual("allowed", speech["presentation"])
        self.assertEqual("pt-PT", speech["content_locale"])
        self.assertEqual("resolved_template", speech["locale_source"])
        self.assertTrue(speech["ordinary_sound_audible"])
        self.assertEqual("episode-1", speech["episode_id"])
        self.assertLessEqual(
            datetime.fromisoformat(speech["expires_at"])
            - datetime.fromisoformat(native["created_at"]),
            timedelta(seconds=60),
        )

        companion = build_notification_envelope(
            notification_id="notification-2",
            event_type="alarm_triggered",
            category="alarm",
            target_id="companion-1",
            target_type=TARGET_MOBILE_APP,
            prepared=prepared,
            context={},
        )
        self.assertNotIn("speech", companion)

    def test_speech_audibility_follows_the_alarm_presentation_not_usual_alerts(self):
        """A triggered alarm plays its alarm sound even when usual alerts only vibrate."""
        prepared = {
            "title": "Alarm triggered",
            "message": "Front door",
            "effective_mode": "vibrate",
            "settings": {"language": "en"},
            "template": {"language": "en", "rendered": {}},
        }

        def build(event_type, alarm_presentation=None):
            return build_notification_envelope(
                notification_id="notification-3",
                event_type=event_type,
                category="alarm",
                target_id="native-1",
                target_type=TARGET_RUBISE_NATIVE_APP,
                prepared=prepared,
                context={"incident_id": "episode-3"},
                privacy={"classification": "sensitive", "effective_mode": "full"},
                alarm_presentation=alarm_presentation,
            )

        loud = build("alarm_triggered", {"sound": "notification", "style": "notification"})
        self.assertEqual("sound", loud["presentation"]["behavior"])
        self.assertTrue(loud["speech"]["ordinary_sound_audible"])

        quiet = build("alarm_triggered", {"sound": "vibrate", "style": "notification"})
        self.assertFalse(quiet["speech"]["ordinary_sound_audible"])

        ordinary = build("alarm_armed")
        self.assertFalse(ordinary["speech"]["ordinary_sound_audible"])

    def test_a_chosen_type_mode_caps_the_alarm_alert_style(self):
        """2026-11-26: a panel set to Silent for alarms still played the siren."""
        siren = {"sound": "alarm", "style": "full_screen", "persistent": True, "repeat_sound": True}

        def presentation(chosen, effective):
            return build_notification_envelope(
                notification_id="notification-4", event_type="alarm_triggered", category="alarm",
                target_id="native-1", target_type=TARGET_RUBISE_NATIVE_APP,
                prepared={"title": "Alarm", "message": "Door", "effective_mode": effective,
                          "chosen_type_mode": chosen, "settings": {"language": "en"},
                          "template": {"language": "en", "rendered": {}}},
                context={"incident_id": "episode-4"},
                privacy={"classification": "sensitive", "effective_mode": "full"},
                alarm_presentation=siren,
            )["presentation"]

        silent = presentation("silent", "silent")
        self.assertEqual("silent", silent["behavior"])
        self.assertNotIn("alarm_sound", silent)
        self.assertFalse(silent["insistent"])
        vibrate = presentation("vibrate", "vibrate")
        self.assertEqual("vibrate", vibrate["behavior"])
        self.assertFalse(vibrate["insistent"])
        # With no choice for the type, the device's alarm style still decides.
        unchosen = presentation(None, "vibrate")
        self.assertEqual("sound", unchosen["behavior"])
        self.assertTrue(unchosen["alarm_sound"])
        self.assertTrue(unchosen["insistent"])

    def test_duress_projection_forbids_speech_without_revealing_content(self):
        envelope = build_notification_envelope(
            notification_id="notification-duress",
            event_type="duress",
            category="security",
            target_id="native-1",
            target_type=TARGET_RUBISE_NATIVE_APP,
            prepared={
                "title": "Visible title",
                "message": "Secret body",
                "effective_mode": "sound",
                "settings": {"language": "en-US"},
            },
            context={},
            privacy={"classification": "duress", "effective_mode": "generic"},
        )
        self.assertEqual("forbidden", envelope["speech"]["presentation"])
        self.assertNotIn("text", envelope["speech"])

    def test_speech_preserves_mixed_field_fallback_provenance(self):
        prepared = {"title": "Alarm", "message": "Texto personalizado",
                    "template": {"language": "pt-PT",
                                 "fallback": {"title": "english_default", "message": "custom"}}}
        envelope = build_notification_envelope(
            notification_id="mixed-1", event_type="alarm_triggered", category="alarm",
            target_id="native-1", target_type=TARGET_RUBISE_NATIVE_APP,
            prepared=prepared, context={})
        self.assertEqual("en", envelope["speech"]["title_locale"])
        self.assertEqual("pt-PT", envelope["speech"]["body_locale"])
        self.assertEqual("target_assumed", envelope["speech"]["body_locale_source"])
        self.assertEqual("Alarm", envelope["title"])
        self.assertEqual("Texto personalizado", envelope["body"])

    def test_legacy_profiles_are_bounded(self):
        envelope = _envelope()
        basic = build_legacy_service_payload({"payload_profile": "basic_message"}, envelope, {})
        custom = build_legacy_service_payload(
            {"payload_profile": "custom_data", "custom_data": {"channel": "alarm"}},
            envelope,
            {},
        )
        self.assertEqual(basic, {"message": envelope["message"]})
        self.assertEqual(custom["data"], {"channel": "alarm"})

    def test_event_output_presets_and_privacy_validation(self):
        payload = build_event_output_payload({"payload_preset": "standard"}, _envelope())
        self.assertEqual(payload["home_alarm"]["schema_version"], 1)
        self.assertNotIn("delivery_id", payload["home_alarm"])
        with self.assertRaises(ValueError):
            validate_custom_payload({"access_token": "secret"})


class NotificationTransportIsolationTests(unittest.IsolatedAsyncioTestCase):
    async def test_started_timeout_is_indeterminate_and_does_not_cancel_ha(self):
        manager = CompanionNotificationManager()
        manager._timeout_seconds = 0.01
        finished = asyncio.Event()

        async def operation():
            await asyncio.sleep(0.03)
            finished.set()

        with self.assertRaises(NotificationTransportOutcomeUnknown):
            await manager._call("mobile_app_phone", operation)
        await asyncio.wait_for(finished.wait(), timeout=0.2)
        self.assertEqual(
            manager.health_snapshot()["mobile_app_phone"]["reason"],
            "TimeoutError",
        )

    async def test_cancelled_queued_send_does_not_start_service_coroutine(self):
        manager = CompanionNotificationManager()
        lock = manager._lock_for("mobile_app_phone")
        await lock.acquire()
        started = False

        async def operation():
            nonlocal started
            started = True

        task = asyncio.create_task(manager._call("mobile_app_phone", operation))
        await asyncio.sleep(0)
        task.cancel()
        with self.assertRaises(asyncio.CancelledError):
            await task
        lock.release()
        self.assertFalse(started)

    async def test_generic_and_legacy_transports_share_bounded_delivery(self):
        registry = NotificationTargetAdapterRegistry()
        registry.generic._timeout_seconds = 0.01
        finished = asyncio.Event()

        class HangingServices(FakeServices):
            async def async_call(self, domain, service, data, **kwargs):
                self.calls.append((domain, service, data, kwargs))
                await asyncio.sleep(0.03)
                finished.set()

        hass = FakeHass()
        hass.services = HangingServices()
        with self.assertRaises(NotificationTransportOutcomeUnknown):
            await registry.send(
                hass,
                {"target_type": TARGET_NOTIFY_ENTITY, "entity_id": "notify.wall"},
                _envelope(target_type=TARGET_NOTIFY_ENTITY),
                {},
            )
        await asyncio.wait_for(finished.wait(), timeout=0.2)

        finished.clear()
        with self.assertRaises(NotificationTransportOutcomeUnknown):
            await registry.send(
                hass,
                {"target_type": TARGET_LEGACY_NOTIFY, "service": "legacy_alarm"},
                _envelope(target_type=TARGET_LEGACY_NOTIFY),
                {},
            )
        await asyncio.wait_for(finished.wait(), timeout=0.2)

    async def test_transport_lock_and_health_caches_are_bounded(self):
        manager = CompanionNotificationManager()
        locks = []
        for index in range(256):
            lock = manager._lock_for(f"target-{index}")
            await lock.acquire()
            locks.append(lock)

        overflow = manager._lock_for("target-overflow")
        self.assertIs(overflow, manager._overflow_lock)
        self.assertEqual(len(manager._locks), 256)

        manager._record_health("target-0", available=False, reason="TimeoutError")
        snapshot = manager.health_snapshot()
        snapshot["target-0"]["reason"] = "mutated"
        self.assertEqual(manager._health["target-0"]["reason"], "TimeoutError")

        for lock in locks:
            lock.release()

    def test_use_defaults_clears_a_saved_alarm_presentation(self):
        import ast
        import pathlib
        from notification_targets import resolve_alarm_presentation

        # The panel's "Use defaults" sends null; the API must pass it on so the
        # merge clears the saved choice instead of silently keeping it.
        source = ((pathlib.Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "api.py").read_text(encoding="utf-8")
        tree = ast.parse(source)
        normalizer = next(node for node in tree.body if isinstance(node, ast.FunctionDef)
                          and node.name == "_normalize_notification_settings_patch")
        body = ast.get_source_segment(source, normalizer)
        self.assertIn('alarm_presentation', body)
        self.assertNotIn('pop("alarm_presentation")', body)
        target = {"rubise_usage_profile": "personal", "settings": {"alarm_presentation": {
            "style": "full_screen", "sound": "alarm", "persistent": True, "repeat_sound": True}}}
        target["settings"]["alarm_presentation"] = None  # what the merge now writes
        self.assertEqual("notification", resolve_alarm_presentation(target)["style"])

    def test_action_input_defaults_and_pin_hint(self):
        from notification_targets import default_action_input, pin_input_for, resolve_action_input

        self.assertEqual("device_unlock", default_action_input("personal"))
        self.assertEqual("pin_keypad", default_action_input("shared_alarm_interface"))
        phone = {"rubise_usage_profile": "personal", "settings": {}}
        self.assertEqual(("device_unlock", "keypad"), (resolve_action_input(phone), pin_input_for(phone)))
        phone["settings"]["action_input"] = "pin_reply"
        self.assertEqual(("pin_reply", "reply"), (resolve_action_input(phone), pin_input_for(phone)))
        phone["settings"]["action_input"] = "bogus"
        self.assertEqual("device_unlock", resolve_action_input(phone))
        actions = [{"action": "RUBISE_ADP_1", "title": "Disarm", "rubise_semantic_kind": "disarm",
                    "rubise_authorization": "shared_pin"},
                   {"action": "RUBISE_SEC_2", "title": "Silence", "rubise_semantic_kind": "silence_siren",
                    "rubise_authorization": "always_authenticate"}]
        envelope = build_notification_envelope(
            notification_id="n-1", event_type="alarm_triggered", category="alarm",
            target_id="native-1", target_type=TARGET_RUBISE_NATIVE_APP,
            prepared={"title": "Alarm", "message": "Hall", "effective_mode": "sound",
                      "settings": {"language": "en"}},
            context={"incident_id": "alarm_1"}, actions=actions, pin_input="reply")
        by_kind = {action["semantic_kind"]: action for action in envelope["actions"]}
        self.assertEqual("reply", by_kind["disarm"]["input"])
        self.assertNotIn("input", by_kind["silence_siren"], msg="unlock buttons need no PIN input")

    def test_alarm_presentation_defaults_follow_the_device_role(self):
        from notification_targets import resolve_alarm_presentation
        personal = resolve_alarm_presentation({"rubise_usage_profile": "personal"})
        panel = resolve_alarm_presentation({"rubise_usage_profile": "shared_alarm_interface"})
        self.assertEqual(("notification", "default"), (personal["style"], personal["sound"]))
        self.assertEqual(("full_screen", "alarm", True), (panel["style"], panel["sound"], panel["repeat_sound"]))
        chosen = resolve_alarm_presentation({"rubise_usage_profile": "shared_alarm_interface",
                                             "settings": {"alarm_presentation": {"sound": "silent"}}})
        self.assertEqual(("full_screen", "silent"), (chosen["style"], chosen["sound"]))
        broken = resolve_alarm_presentation({"rubise_usage_profile": "personal",
                                             "settings": {"alarm_presentation": {"style": "siren"}}})
        self.assertEqual("notification", broken["style"])

    def test_alarm_presentation_validation_rejects_unknown_values(self):
        from notification_targets import validate_alarm_presentation
        for bad in ({}, {"style": "popup"}, {"sound": "loud"}, {"persistent": "yes"}, {"extra": True}, "x"):
            with self.assertRaises(ValueError):
                validate_alarm_presentation(bad)

    def test_alarm_presentation_shapes_alarm_envelopes_only(self):
        from notification_targets import _native_presentation
        siren = {"style": "full_screen", "sound": "alarm", "persistent": True, "repeat_sound": True}
        prepared = {"effective_mode": "vibrate"}
        triggered = _native_presentation("alarm_triggered", {}, prepared, siren)
        self.assertEqual(("full_screen", "sound", True, True, True),
                         (triggered["style"], triggered["behavior"], triggered["alarm_sound"],
                          triggered["persistent"], triggered["insistent"]))
        quiet = _native_presentation("alarm_triggered", {}, prepared, {**siren, "sound": "silent"})
        self.assertEqual(("silent", False), (quiet["behavior"], quiet["insistent"]))
        default = _native_presentation("alarm_triggered", {}, prepared,
                                       {"style": "notification", "sound": "default",
                                        "persistent": False, "repeat_sound": False})
        self.assertEqual("vibrate", default["behavior"], msg="default keeps the ordinary setting")
        for event in ("sensor_alert", "duress_incident_created"):
            plain = _native_presentation(event, {}, prepared, siren)
            self.assertNotIn("style", plain, msg=event)
            self.assertEqual("vibrate", plain["behavior"])

    def test_incident_notifications_share_one_phone_replacement(self):
        from notification_targets import build_native_resolve_payload, native_incident_replacement_id

        ids = {native_incident_replacement_id(event, "inc-1") for event in (
            "alarm_triggered", "alarm_triggered_actionable", "alarm_still_triggered_reminder",
            "alarm_escalation", "alarm_disarmed", "entry_delay_started")}
        self.assertEqual({"rubise_incident_alarm_inc-1"}, ids)
        self.assertEqual("rubise_incident_sos_inc-1", native_incident_replacement_id("sos_escalation", "inc-1"))
        # A duress incident is cleared by the same SOS resolve and never names itself.
        for event in ("duress_escalation", "duress_incident_created_actionable", "duress_still_active_reminder"):
            self.assertEqual("rubise_incident_sos_inc-1", native_incident_replacement_id(event, "inc-1"))
        self.assertEqual("", native_incident_replacement_id("alarm_armed_away", "inc-1"))
        self.assertEqual("", native_incident_replacement_id("alarm_triggered", ""))
        payload = build_native_resolve_payload(
            profile_id="profile-1", kind="alarm", incident_id="inc-1", title="Alarm disarmed", body="Ended")
        native = payload["data"]["rubise_native_envelope"]
        self.assertTrue(native["resolve"])
        self.assertEqual("incident_resolved", native["event_type"])
        self.assertEqual("rubise_incident_alarm_inc-1", native["replacement_id"])
        self.assertEqual([], native["actions"])
        # Stable identity: a repeated resolve is the same delivery, not a new one.
        again = build_native_resolve_payload(
            profile_id="profile-1", kind="alarm", incident_id="inc-1", title="Alarm disarmed", body="Ended")
        self.assertEqual(native["delivery_id"], again["data"]["rubise_native_envelope"]["delivery_id"])
        self.assertIsNone(build_native_resolve_payload(
            profile_id="profile-1", kind="alarm", incident_id="", title="t", body="b"))

    async def test_refused_native_submission_is_never_reported_as_sent(self):
        from notification_targets import NotificationTransportRejected

        class Bridge:
            def __init__(self, result):
                self.result = result

            def handles(self, _target):
                return True

            def submit(self, _target, _payload):
                return self.result

        envelope = _envelope()
        payload = {"message": "RUBISE", "data": {}}
        attach_rubise_native_envelope(payload, {**envelope, "target_type": TARGET_RUBISE_NATIVE_APP},
                                     TARGET_RUBISE_NATIVE_APP)
        target = {"target_type": TARGET_RUBISE_NATIVE_APP, "service": "mobile_app_rubise",
                  "mobile_app_app_id": "io.rubisehomealarm.app"}
        for status in ("target_unavailable", "delivery_busy", "entry_delay_expired"):
            hass = FakeHass()
            hass.data = {"home_alarm": {"mobile_protocol_manager": type("M", (), {
                "_native_delivery_bridge": Bridge({"accepted": False, "status": status})})()}}
            with self.assertRaises(NotificationTransportRejected) as caught:
                await NotificationTargetAdapterRegistry().send(hass, target, envelope, payload)
            self.assertEqual(status, caught.exception.reason)
        hass = FakeHass()
        hass.data = {"home_alarm": {"mobile_protocol_manager": type("M", (), {
            "_native_delivery_bridge": Bridge({"accepted": True, "status": "queued"})})()}}
        result = await NotificationTargetAdapterRegistry().send(hass, target, envelope, payload)
        self.assertTrue(result.accepted)
        self.assertEqual("rubise_direct_first_v3", result.transport)

    async def test_companion_failure_does_not_poison_rubise_or_html5(self):
        registry = NotificationTargetAdapterRegistry()
        hass = FakeHass(fail_services={"notify.mobile_app_companion"})
        envelope = _envelope()

        with self.assertRaises(RuntimeError):
            await registry.send(
                hass,
                {
                    "target_type": TARGET_MOBILE_APP,
                    "service": "mobile_app_companion",
                },
                envelope,
                {"message": "Companion", "data": {}},
            )

        native_payload = {"message": "RUBISE", "data": {}}
        attach_rubise_native_envelope(
            native_payload,
            {**envelope, "target_type": TARGET_RUBISE_NATIVE_APP},
            TARGET_RUBISE_NATIVE_APP,
        )
        native_result = await registry.send(
            hass,
            {
                "target_type": TARGET_RUBISE_NATIVE_APP,
                "service": "mobile_app_rubise",
                "mobile_app_app_id": "io.rubisehomealarm.app",
            },
            envelope,
            native_payload,
        )
        html5_result = await registry.send(
            hass,
            {
                "target_type": TARGET_HTML5_PUSH,
                "entity_id": "notify.browser",
            },
            envelope,
            {"message": "Browser", "data": {}},
        )

        self.assertTrue(native_result.accepted)
        self.assertEqual(
            "home_assistant_notify_rubise_native",
            native_result.transport,
        )
        self.assertTrue(html5_result.accepted)
        self.assertEqual("html5.send_message", html5_result.transport)


class NotificationTargetAdapterTests(unittest.IsolatedAsyncioTestCase):
    async def test_native_delivery_uses_registered_service_instead_of_invented_generic(self):
        hass = FakeHass()
        envelope = _envelope(target_type=TARGET_RUBISE_NATIVE_APP)
        payload = {"message": "Exact RUBISE body", "data": {}}
        attach_rubise_native_envelope(payload, envelope, TARGET_RUBISE_NATIVE_APP)

        result = await NotificationTargetAdapterRegistry().send(
            hass,
            {
                "target_type": TARGET_RUBISE_NATIVE_APP,
                "service": "mobile_app_sdk_gphone64_x86_64",
                "entity_id": "notify.sdk_gphone64_x86_64_2",
                "mobile_app_app_id": "io.rubisehomealarm.app",
                "mobile_app_webhook_id": "webhook-new",
                "mobile_app_config_entry_id": "entry-new",
            },
            envelope,
            payload,
        )

        domain, service, data, kwargs = hass.services.calls[0]
        self.assertEqual(
            ("notify", "mobile_app_sdk_gphone64_x86_64"),
            (domain, service),
        )
        self.assertNotIn("target", data)
        self.assertIsInstance(data["data"]["rubise_native_envelope"], dict)
        self.assertEqual({"blocking": True}, kwargs)
        self.assertTrue(result.accepted)

    async def test_native_delivery_uses_exact_registered_named_service(self):
        hass = FakeHass()
        envelope = _envelope(target_type=TARGET_RUBISE_NATIVE_APP)
        payload = {"message": "RUBISE", "data": {}}
        attach_rubise_native_envelope(payload, envelope, TARGET_RUBISE_NATIVE_APP)

        await NotificationTargetAdapterRegistry().send(
            hass,
            {
                "target_type": TARGET_RUBISE_NATIVE_APP,
                "service": "mobile_app_emulator_1_2",
                "mobile_app_app_id": "io.rubisehomealarm.app",
                "mobile_app_webhook_id": "webhook-new",
                "mobile_app_config_entry_id": "entry-new",
            },
            envelope,
            payload,
        )

        domain, service, data, _kwargs = hass.services.calls[0]
        self.assertEqual(("notify", "mobile_app_emulator_1_2"), (domain, service))
        self.assertNotIn("target", data)

    async def _send_native_with_live_mapping(self, mapping):
        import sys
        import types

        names = ("homeassistant", "homeassistant.components", "homeassistant.components.mobile_app",
                 "homeassistant.components.mobile_app.util")
        saved = {name: sys.modules.get(name) for name in names}
        util = types.ModuleType(names[-1])
        util.get_notify_service = lambda _hass, webhook_id: mapping.get(webhook_id)
        for name in names[:-1]:
            sys.modules[name] = types.ModuleType(name)
        sys.modules[names[-1]] = util
        hass = FakeHass()
        envelope = _envelope(target_type=TARGET_RUBISE_NATIVE_APP)
        payload = {"message": "RUBISE", "data": {}}
        attach_rubise_native_envelope(payload, envelope, TARGET_RUBISE_NATIVE_APP)
        try:
            await NotificationTargetAdapterRegistry().send(
                hass,
                {
                    "target_type": TARGET_RUBISE_NATIVE_APP,
                    "service": "mobile_app_pixel_9",
                    "mobile_app_app_id": "eu.rubise.homealarm",
                    "mobile_app_webhook_id": "webhook-rubise",
                    "mobile_app_config_entry_id": "entry-rubise",
                },
                envelope,
                payload,
            )
        finally:
            for name, value in saved.items():
                if value is None:
                    sys.modules.pop(name, None)
                else:
                    sys.modules[name] = value
        return hass

    async def test_native_delivery_refuses_a_name_another_app_now_owns(self):
        # The Companion on the same phone holds notify.mobile_app_pixel_9; this
        # RUBISE registration owns no named service at all.
        from notification_targets import NotificationTransportRejected

        # A transport refusal, so the fan-out skips its plain-copy retry and
        # records "rubise_native_notify_name_shared" for this phone.
        with self.assertRaises(NotificationTransportRejected) as caught:
            await self._send_native_with_live_mapping({"webhook-companion": "mobile_app_pixel_9"})
        self.assertEqual("notify_name_shared", caught.exception.reason)

    async def test_native_delivery_follows_the_live_service_for_its_own_webhook(self):
        hass = await self._send_native_with_live_mapping({"webhook-rubise": "mobile_app_pixel_9_rubise"})
        domain, service, _data, _kwargs = hass.services.calls[0]
        self.assertEqual(("notify", "mobile_app_pixel_9_rubise"), (domain, service))

    async def test_html5_prefers_rich_service_and_uses_opaque_delivery_tag(self):
        hass = FakeHass(html5=True)
        result = await NotificationTargetAdapterRegistry().send(
            hass,
            {"target_type": TARGET_HTML5_PUSH, "entity_id": "notify.browser"},
            _envelope(target_type=TARGET_HTML5_PUSH),
            {},
        )
        domain, service, data, kwargs = hass.services.calls[0]
        self.assertEqual((domain, service), ("html5", "send_message"))
        self.assertEqual(data["tag"], "delivery-1")
        self.assertNotIn("tag", data["data"])
        self.assertEqual(data["urgency"], "high")
        self.assertTrue(data["require_interaction"])
        self.assertEqual(kwargs["target"], {"entity_id": "notify.browser"})
        self.assertTrue(result.receipt_supported)

    async def test_html5_falls_back_to_generic_notify_entity_action(self):
        hass = FakeHass(html5=False)
        await NotificationTargetAdapterRegistry().send(
            hass,
            {"target_type": TARGET_HTML5_PUSH, "entity_id": "notify.browser"},
            _envelope(target_type=TARGET_HTML5_PUSH),
            {},
        )
        self.assertEqual(hass.services.calls[0][:2], ("notify", "send_message"))

    async def test_event_output_fires_without_a_notify_service_call(self):
        hass = FakeHass()
        result = await NotificationTargetAdapterRegistry().send(
            hass,
            {"target_type": TARGET_EVENT_OUTPUT, "event_type": "home_alarm_notification", "payload_preset": "compact"},
            _envelope(),
            {},
        )
        self.assertEqual(hass.bus.events[0][0], "home_alarm_notification")
        self.assertEqual(hass.services.calls, [])
        self.assertEqual(result.transport, "event_output")


if __name__ == "__main__":
    unittest.main()
