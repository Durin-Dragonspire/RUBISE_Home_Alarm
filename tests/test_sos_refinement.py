from __future__ import annotations

import importlib.util
import asyncio
import copy
import sys
import types
import unittest
from unittest.mock import AsyncMock, patch
from datetime import datetime, timedelta, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_notifications_module():
    package_name = "_home_alarm_sos_refinement_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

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

    core.HomeAssistant = HomeAssistant
    core.Event = Event
    core.Context = Context
    helpers_event.async_track_state_change_event = lambda *args, **kwargs: (lambda: None)
    helpers_event.async_track_time_interval = lambda *args, **kwargs: (lambda: None)

    class Store:
        def __init__(self, hass, version, key, **kwargs):
            self.hass = hass
            self.version = version
            self.key = key

        async def async_load(self):
            return copy.deepcopy(getattr(self, "data", None))

        async def async_save(self, data):
            self.data = data

    helpers_storage.Store = Store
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
    sys.modules["homeassistant.helpers.storage"] = helpers_storage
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


def _load_storage_module():
    package_name = "_home_alarm_sos_refinement_test"
    spec = importlib.util.spec_from_file_location(
        f"{package_name}.storage",
        ROOT / "storage.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.storage"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


notifications = _load_notifications_module()
storage_module = _load_storage_module()


class _LoadedAlarmStorage(storage_module.AlarmStorage):
    def __init__(self, hass):
        super().__init__(hass)
        # These notification fixtures inject canonical data instead of loading
        # HA Stores. Emulate the generation established by storage loading.
        self._history_generation = "0" * 32


storage_module.AlarmStorage = _LoadedAlarmStorage
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
ALARM_SOURCE = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
NOTIFICATIONS_SOURCE = (ROOT / "notifications.py").read_text(encoding="utf-8")
SOS_UI_SOURCE = (ROOT / "www" / "home_alarm" / "components" / "sos.js").read_text(encoding="utf-8")
I18N_SOURCE = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")


class _FakeBus:
    def __init__(self):
        self.listeners = {}

    def async_fire(self, *_args, **_kwargs):
        pass

    def async_listen(self, event_type, callback):
        self.listeners.setdefault(event_type, []).append(callback)

        def unsubscribe():
            self.listeners.get(event_type, []).remove(callback)

        return unsubscribe


class _FakeNotifyServices:
    def __init__(self, *, fail_action_payloads: bool = False):
        self.fail_action_payloads = fail_action_payloads
        self.calls = []

    def async_services(self):
        return {"notify": {"mobile_app_pixel": object()}}

    async def async_call(self, domain, service, payload, *, blocking=False):
        self.calls.append({
            "domain": domain,
            "service": service,
            "payload": payload,
            "blocking": blocking,
        })
        data = payload.get("data") if isinstance(payload, dict) else {}
        if self.fail_action_payloads and isinstance(data, dict) and data.get("actions"):
            raise RuntimeError("mobile app rejected actions")


class _FakeHass:
    def __init__(self, *, fail_action_payloads: bool = False):
        self.bus = _FakeBus()
        self.services = _FakeNotifyServices(fail_action_payloads=fail_action_payloads)
        self.data = {}
        self.states = _FakeStates()


class _FakeState:
    def __init__(self, state: str):
        self.state = state


class _FakeStates:
    def __init__(self):
        self._states = {}

    def set(self, entity_id: str, state: str):
        self._states[entity_id] = _FakeState(state)

    def get(self, entity_id: str):
        return self._states.get(entity_id)


class _FakeNotificationAlarmEntity:
    def __init__(self, *, accepted=True, reason=None):
        self.accepted = accepted
        self.reason = reason
        self.calls = []

    async def async_execute_card_command(self, command, **kwargs):
        self.calls.append({"command": command, **kwargs})
        return {
            "accepted": self.accepted,
            "reason": self.reason,
        }


class SosRefinementTests(unittest.TestCase):
    def _storage(self, sos_config=None):
        storage = storage_module.AlarmStorage(_FakeHass())
        storage.data = {"security": {"sos": sos_config or {}}}
        return storage

    def _device(self, override_severities=None):
        return {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "enabled": True,
            "settings": {
                "notification_mode": "vibrate",
                "severity_modes": {
                    "info": "silent",
                    "warning": "vibrate",
                    "critical": "sound",
                    "emergency": "sound",
                },
                "allow_volume_override": True,
                "override_severities": override_severities or {"emergency": True},
                "override_profile": "android_alarm_stream",
                "platform_override": "android",
            },
        }

    def test_rubise_native_platform_comes_from_its_registration(self):
        # The notify service is named after the device, so name heuristics
        # alone leave the platform unknown, which strips unlock-required
        # buttons and the Android alarm-stream override.
        target = {"target_type": "rubise_native_app", "source": "rubise_registration",
                  "service": "mobile_app_emulator_2", "rubise_platform": "android"}
        detected = notifications.detect_notification_device_platform(None, target)
        self.assertEqual(("android", "high"), (detected["platform"], detected["confidence"]))
        companion = notifications.detect_notification_device_platform(
            None, {"service": "mobile_app_emulator_2", "rubise_platform": "android"})
        self.assertEqual("unknown", companion["platform"], msg="only RUBISE targets trust the field")

    def test_sos_emergency_uses_android_alarm_stream_override(self):
        device = self._device()
        settings = notifications._ensure_device_settings_schema(device["settings"])
        ctx = {"severity": "emergency", "incident_id": "sos_test"}
        policy = notifications.resolve_notification_delivery_policy(
            settings,
            ctx,
            resolved_mode=notifications.resolve_effective_notification_mode(settings, ctx),
            device={**device, "settings": settings},
        )
        payload = notifications.build_mobile_app_notify_payload("SOS", "Test", ctx, device, policy)

        self.assertEqual(policy["mode"], "sound")
        self.assertTrue(policy["override"])
        self.assertEqual(policy["applied_override_profile"], "android_alarm_stream")
        self.assertEqual(payload["data"]["channel"], "alarm_stream")
        self.assertEqual(payload["data"]["priority"], "high")

    def test_sos_override_not_applied_when_severity_not_selected(self):
        device = self._device({"critical": True, "emergency": False})
        settings = notifications._ensure_device_settings_schema(device["settings"])
        ctx = {"severity": "emergency", "incident_id": "sos_test"}
        policy = notifications.resolve_notification_delivery_policy(
            settings,
            ctx,
            resolved_mode=notifications.resolve_effective_notification_mode(settings, ctx),
            device={**device, "settings": settings},
        )

        self.assertEqual(policy["mode"], "sound")
        self.assertFalse(policy["override"])
        self.assertIsNone(policy["applied_override_profile"])

    def test_still_triggered_reminder_uses_device_default_mode_not_severity(self):
        device_id = "mobile_app_pixel"
        device = self._device({"critical": True, "emergency": True})
        context = {
            "sensor": "Hall Motion",
            "severity": "emergency",
            "duration": 600,
            "is_reminder": True,
        }

        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_still_triggered_reminder",
            context,
            storage_data={"notifications": {"enabled": True}},
        )

        self.assertEqual(prepared["effective_mode"], "vibrate")
        self.assertEqual(prepared["policy"]["mode"], "vibrate")
        self.assertFalse(prepared["policy"]["override"])
        self.assertIsNone(prepared["policy"]["applied_override_profile"])
        payload_data = prepared["payload"]["data"]
        self.assertEqual(payload_data.get("push"), {"sound": "none"})
        self.assertNotEqual(payload_data.get("channel"), "alarm_stream")

    def test_legacy_alarm_triggered_reminder_context_uses_device_default_mode(self):
        device_id = "mobile_app_pixel"
        device = self._device({"critical": True, "emergency": True})
        context = {
            "sensor": "Hall Motion",
            "severity": "critical",
            "duration": 600,
            "is_reminder": True,
        }

        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            context,
            storage_data={"notifications": {"enabled": True}},
        )

        self.assertEqual(prepared["template_event_type"], "alarm_still_triggered_reminder")
        self.assertEqual(prepared["effective_mode"], "vibrate")
        self.assertFalse(prepared["policy"]["override"])
        self.assertEqual(prepared["payload"]["data"].get("push"), {"sound": "none"})

    def test_alarm_triggered_lifecycle_uses_device_default_even_with_emergency_context(self):
        device_id = "mobile_app_pixel"
        device = self._device({"critical": True, "emergency": True})
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            {"sensor": "Hall Motion", "alarm_state": "triggered", "severity": "emergency"},
            storage_data={"notifications": {"enabled": True}},
        )

        self.assertEqual(prepared["delivery_behavior"]["behavior"], "device_default")
        self.assertEqual(prepared["effective_mode"], "vibrate")
        self.assertFalse(prepared["policy"]["override"])

    def test_sos_lifecycle_uses_emergency_delivery_by_default(self):
        device_id = "mobile_app_pixel"
        device = self._device({"critical": True, "emergency": True})
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "sos_triggered",
            {"incident_id": "sos_test"},
            storage_data={"notifications": {"enabled": True}},
        )

        self.assertEqual(prepared["delivery_behavior"]["behavior"], "emergency")
        self.assertEqual(prepared["policy"]["severity"], "emergency")
        self.assertEqual(prepared["effective_mode"], "sound")
        self.assertTrue(prepared["policy"]["override"])

    def test_actionable_notifications_are_disabled_by_default(self):
        storage = self._storage()
        storage.data["notifications"] = {}
        cfg = storage.ensure_notification_actionable_schema(storage.data["notifications"])

        self.assertFalse(cfg["enabled"])
        self.assertEqual(cfg["display_mode"], "compatibility")
        self.assertFalse(cfg["alarm"]["enabled"])
        self.assertFalse(cfg["entry_delay"]["enabled"])
        self.assertFalse(cfg["sos"]["enabled"])
        self.assertEqual(cfg["alarm"]["action_expiration_seconds"], 0)
        self.assertEqual(cfg["entry_delay"]["action_expiration_seconds"], 0)
        self.assertEqual(cfg["sos"]["action_expiration_seconds"], 0)
        self.assertEqual(cfg["expiration_policy_version"], 2)
        self.assertTrue(cfg["confirmations"]["enabled"])
        self.assertEqual(cfg["confirmations"]["silent_duress_style"], "generic")
        self.assertEqual(cfg["runtime"]["actions"], {})

    def test_legacy_action_expiry_defaults_migrate_to_no_time_limit(self):
        storage = self._storage()
        notifications_cfg = {
            "actionable": {
                "alarm": {"action_expiration_seconds": 600},
                "entry_delay": {"action_expiration_seconds": 600},
                "sos": {"action_expiration_seconds": 900},
            },
        }

        cfg = storage.ensure_notification_actionable_schema(notifications_cfg)

        self.assertEqual(cfg["alarm"]["action_expiration_seconds"], 0)
        self.assertEqual(cfg["entry_delay"]["action_expiration_seconds"], 0)
        self.assertEqual(cfg["sos"]["action_expiration_seconds"], 0)
        self.assertEqual(cfg["expiration_policy_version"], 2)

    def test_explicit_action_expiry_survives_current_schema_normalization(self):
        storage = self._storage()
        notifications_cfg = {
            "actionable": {
                "expiration_policy_version": 2,
                "alarm": {"action_expiration_seconds": 3600},
            },
        }

        cfg = storage.ensure_notification_actionable_schema(notifications_cfg)

        self.assertEqual(cfg["alarm"]["action_expiration_seconds"], 3600)

    def test_malformed_override_flags_do_not_enable_critical_delivery(self):
        settings = {
            "allow_volume_override": "false",
            "override_severities": {
                "critical": "false",
                "emergency": "false",
            },
        }

        normalized = notifications._ensure_device_settings_schema(settings)

        self.assertFalse(normalized["allow_volume_override"])
        self.assertFalse(normalized["override_severities"]["critical"])
        self.assertFalse(normalized["override_severities"]["emergency"])

    def _install_html5_entity_registry(self):
        registry_module_name = "homeassistant.helpers.entity_registry"
        previous = sys.modules.get(registry_module_name)
        module = types.ModuleType(registry_module_name)

        class Registry:
            def __init__(self):
                self.entities = {
                    "event.browser_one": types.SimpleNamespace(
                        entity_id="event.browser_one",
                        platform="html5",
                        config_entry_id="html5-entry",
                        device_id="browser-one-device",
                        name="Browser One events",
                        original_name=None,
                    ),
                    "notify.browser_one": types.SimpleNamespace(
                        entity_id="notify.browser_one",
                        platform="html5",
                        config_entry_id="html5-entry",
                        device_id="browser-one-device",
                        name="Browser One",
                        original_name=None,
                    ),
                    "notify.browser_two": types.SimpleNamespace(
                        entity_id="notify.browser_two",
                        platform="html5",
                        config_entry_id="html5-entry",
                        device_id="browser-two-device",
                        name="Browser Two",
                        original_name=None,
                    ),
                }

            def async_get(self, entity_id):
                return self.entities.get(entity_id)

        registry = Registry()
        module.async_get = lambda _hass: registry
        sys.modules[registry_module_name] = module
        return registry_module_name, previous

    def test_html5_event_entity_targets_only_its_browser_device(self):
        module_name, previous = self._install_html5_entity_registry()
        try:
            hass = _FakeHass()
            hass.config_entries = types.SimpleNamespace(
                async_get_entry=lambda _entry_id: types.SimpleNamespace(domain="html5")
            )

            is_html5, aliases = notifications._html5_event_entity_targets(
                hass, "event.browser_one"
            )

            self.assertTrue(is_html5)
            self.assertIn("notify.browser_one", aliases)
            self.assertNotIn("notify.browser_two", aliases)
        finally:
            if previous is None:
                sys.modules.pop(module_name, None)
            else:
                sys.modules[module_name] = previous

    def test_html5_event_entity_received_callback_updates_receipt_path(self):
        async def _run():
            module_name, previous = self._install_html5_entity_registry()
            original = notifications.confirm_notification_receipt
            calls = []

            async def confirm(_storage, delivery_id, **kwargs):
                calls.append((delivery_id, kwargs))
                return True

            try:
                hass = _FakeHass()
                hass.config_entries = types.SimpleNamespace(
                    async_get_entry=lambda _entry_id: types.SimpleNamespace(domain="html5")
                )
                manager = notifications.HomeAlarmNotificationManager(hass, self._storage())
                notifications.confirm_notification_receipt = confirm
                await manager._on_notification_entity_state_changed(types.SimpleNamespace(data={
                    "entity_id": "event.browser_one",
                    "old_state": types.SimpleNamespace(
                        state="2026-08-12T10:00:00+00:00",
                        attributes={"event_type": "closed", "tag": "older"},
                    ),
                    "new_state": types.SimpleNamespace(
                        state="2026-08-12T10:01:00+00:00",
                        attributes={"event_type": "received", "tag": "delivery-token"},
                    ),
                }))
            finally:
                notifications.confirm_notification_receipt = original
                if previous is None:
                    sys.modules.pop(module_name, None)
                else:
                    sys.modules[module_name] = previous

            self.assertEqual(len(calls), 1)
            self.assertEqual(calls[0][0], "delivery-token")
            self.assertEqual(calls[0][1]["source"], "html5_event_entity.received")
            self.assertIn("notify.browser_one", calls[0][1]["event_device_id"])
            self.assertNotIn("notify.browser_two", calls[0][1]["event_device_id"])

        asyncio.run(_run())

    def test_notification_manager_does_not_register_deprecated_html5_listeners(self):
        async def _run():
            hass = _FakeHass()
            manager = notifications.HomeAlarmNotificationManager(hass, self._storage())
            original_discover = notifications.async_discover_devices

            async def discover(*_args, **_kwargs):
                return None

            async def reload_sensor_alerts():
                return None

            try:
                notifications.async_discover_devices = discover
                manager._async_reload_sensor_alerts_locked = reload_sensor_alerts
                await manager._async_setup_locked()
            finally:
                notifications.async_discover_devices = original_discover

            self.assertIn("state_changed", hass.bus.listeners)
            self.assertFalse(
                {
                    "html5_notification.received",
                    "html5_notification.clicked",
                    "html5_notification.closed",
                }
                & set(hass.bus.listeners)
            )

        asyncio.run(_run())

    def test_actionable_alarm_payload_registers_durable_pin_disarm_action(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": True,
                    "action_expiration_seconds": 600,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {},
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            {"sensor": "Hall Motion", "mode": "Away", "incident_id": "alarm_inc_1"},
            storage_data=storage.data,
        )

        changed = notifications._maybe_add_actionable_payload(
            storage,
            device_id,
            device,
            "alarm_triggered",
            {"sensor": "Hall Motion", "mode": "Away", "incident_id": "alarm_inc_1"},
            prepared,
        )

        self.assertTrue(changed)
        actions = prepared["payload"]["data"]["actions"]
        self.assertEqual(actions[0]["title"], "Disarm with PIN")
        self.assertEqual(actions[0]["behavior"], "textInput")
        self.assertNotIn("authenticationRequired", actions[0])
        self.assertNotIn("textInputButtonTitle", actions[0])
        self.assertNotIn("textInputPlaceholder", actions[0])
        self.assertNotIn("push", prepared["payload"]["data"])
        self.assertNotIn("channel", prepared["payload"]["data"])
        self.assertNotIn("priority", prepared["payload"]["data"])
        self.assertNotIn("ttl", prepared["payload"]["data"])
        self.assertTrue(actions[0]["action"].startswith("RUBISE_ADP"))
        self.assertLessEqual(len(actions[0]["action"]), 32)
        # Companion shows three buttons: Disarm, Silence (alarm PIN) and Open;
        # the optional false-alarm button gives way.
        self.assertEqual(["disarm", "silence_siren", "open"],
                         [action["rubise_semantic_kind"] for action in actions])
        self.assertTrue(actions[1]["action"].startswith("RUBISE_ASP"))
        self.assertEqual(actions[-1], {
            "action": "URI",
            "title": "Open RUBISE",
            "uri": "/lovelace",
            "rubise_semantic_kind": "open",
            "rubise_authorization": "open_only",
        })
        records = storage.data["notifications"]["actionable"]["runtime"]["actions"]
        self.assertIn(actions[0]["action"], records)
        self.assertTrue(records[actions[0]["action"]]["requires_pin"])
        self.assertNotIn("pin", records[actions[0]["action"]])
        self.assertTrue(records[actions[0]["action"]]["durable_pin_action"])
        # Bound to its incident: valid for the whole incident, no clock expiry.
        self.assertIsNone(records[actions[0]["action"]]["expires_at"])
        self.assertEqual("alarm_inc_1", records[actions[0]["action"]]["incident_id"])
        # Without an incident to bind to, a PIN button expires like any other.
        unbound = notifications._register_notification_action(
            storage, kind="alarm_disarm_pin", event_type="alarm_triggered",
            device_id=device_id, expiration_seconds=0, requires_pin=True)
        records = storage.data["notifications"]["actionable"]["runtime"]["actions"]
        self.assertIsNotNone(records[unbound]["expires_at"])

    def test_ready_personal_device_uses_compact_secure_disarm_action(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": False,
                    "action_expiration_seconds": 600,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "available": True,
            "lifecycle_state": "active",
            "settings": {"platform_override": "android"},
            "companion_security": {
                "assigned_user_id": "user-alex",
                "usage_profile": "personal",
                "secure_action_enabled": True,
                "default_policy": "secure_device_with_pin_fallback",
            },
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            {"sensor": "Hall Motion", "mode": "Away"},
            storage_data=storage.data,
        )
        original_resolver = notifications.resolve_companion_action_policy
        notifications.resolve_companion_action_policy = lambda *_args, **_kwargs: {
            "policy": "secure_device_with_pin_fallback",
            "fallback": True,
            "readiness": {"ready": True},
        }
        try:
            changed = notifications._maybe_add_actionable_payload(
                storage,
                device_id,
                device,
                "alarm_triggered",
                {"sensor": "Hall Motion", "mode": "Away"},
                prepared,
                hass=_FakeHass(),
            )
        finally:
            notifications.resolve_companion_action_policy = original_resolver

        self.assertTrue(changed)
        action = prepared["payload"]["data"]["actions"][0]
        self.assertEqual(action["title"], "Disarm")
        self.assertNotIn("behavior", action)
        self.assertEqual(action["authenticationRequired"], "true")
        self.assertTrue(action["action"].startswith("RUBISE_SEC_"))
        self.assertLessEqual(len(action["action"]), 32)

    def test_action_builder_keeps_semantic_boolean_until_wire_serialization(self):
        android = notifications._action_button(
            "RUBISE_SEC_TEST",
            "Disarm",
            authentication_required=True,
            platform="android",
        )
        ios = notifications._action_button(
            "RUBISE_SEC_TEST",
            "Disarm",
            authentication_required=True,
            platform="ios",
        )
        android_unprotected = notifications._action_button(
            "RUBISE_OPEN_TEST",
            "Open",
            authentication_required=False,
            platform="android",
        )

        self.assertIs(android["authenticationRequired"], True)
        self.assertIs(ios["authenticationRequired"], True)
        self.assertNotIn("authenticationRequired", android_unprotected)

        android_payload = {"data": {"actions": [android]}}
        notifications._sanitize_actionable_mobile_payload(android_payload, "android")
        self.assertEqual(
            android_payload["data"]["actions"][0]["authenticationRequired"],
            "true",
        )

    def test_final_android_action_sanitizer_enforces_fcm_string_contract(self):
        payload = {
            "data": {
                "actions": [
                    {
                        "action": "RUBISE_SEC_TEST",
                        "title": "Protected",
                        "authenticationRequired": True,
                    },
                    {
                        "action": "RUBISE_PIN_TEST",
                        "title": "PIN",
                        "behavior": "textInput",
                        "authenticationRequired": False,
                    },
                ],
            },
        }

        notifications._sanitize_actionable_mobile_payload(payload, "android")

        protected, pin_input = payload["data"]["actions"]
        self.assertEqual(protected["authenticationRequired"], "true")
        self.assertNotIn("authenticationRequired", pin_input)
        # Mirror the official HA Android bridge fields that become FCM data.
        for action in payload["data"]["actions"]:
            forwarded = {
                key: action[key]
                for key in ("action", "title", "uri", "behavior", "authenticationRequired")
                if key in action
            }
            self.assertTrue(all(isinstance(value, str) for value in forwarded.values()))

    def test_ready_ios_personal_device_keeps_native_boolean_authentication(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": False,
                    "action_expiration_seconds": 600,
                },
            },
        }
        device_id = "mobile_app_iphone"
        device = {
            "name": "iPhone",
            "service": "mobile_app_iphone",
            "target_type": "mobile_app",
            "enabled": True,
            "available": True,
            "lifecycle_state": "active",
            "settings": {"platform_override": "ios"},
            "companion_security": {
                "assigned_user_id": "user-alex",
                "usage_profile": "personal",
                "secure_action_enabled": True,
                "default_policy": "secure_device_with_pin_fallback",
            },
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            {"sensor": "Hall Motion", "mode": "Away"},
            storage_data=storage.data,
        )
        original_resolver = notifications.resolve_companion_action_policy
        notifications.resolve_companion_action_policy = lambda *_args, **_kwargs: {
            "policy": "secure_device_with_pin_fallback",
            "fallback": True,
            "readiness": {"ready": True},
        }
        try:
            changed = notifications._maybe_add_actionable_payload(
                storage,
                device_id,
                device,
                "alarm_triggered",
                {"sensor": "Hall Motion", "mode": "Away"},
                prepared,
                hass=_FakeHass(),
            )
        finally:
            notifications.resolve_companion_action_policy = original_resolver

        self.assertTrue(changed)
        data = prepared["payload"]["data"]
        action = data["actions"][0]
        self.assertEqual(action["title"], "Disarm")
        self.assertIs(action["authenticationRequired"], True)
        self.assertNotIsInstance(action["authenticationRequired"], str)
        self.assertNotIn("android", data)
        self.assertTrue(action["action"].startswith("RUBISE_SEC_"))

    def test_unready_personal_device_uses_pin_policy_fallback_before_send(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": False,
                    "action_expiration_seconds": 600,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {"platform_override": "android"},
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            {"sensor": "Hall Motion", "mode": "Away"},
            storage_data=storage.data,
        )
        original_resolver = notifications.resolve_companion_action_policy
        notifications.resolve_companion_action_policy = lambda *_args, **_kwargs: {
            "policy": "secure_device_with_pin_fallback",
            "fallback": True,
            "readiness": {"ready": False, "reason": "user_assigned"},
        }
        try:
            changed = notifications._maybe_add_actionable_payload(
                storage,
                device_id,
                device,
                "alarm_triggered",
                {"sensor": "Hall Motion", "mode": "Away"},
                prepared,
                hass=_FakeHass(),
            )
        finally:
            notifications.resolve_companion_action_policy = original_resolver

        self.assertTrue(changed)
        action = prepared["payload"]["data"]["actions"][0]
        self.assertEqual(action["title"], "Disarm with PIN")
        self.assertEqual(action["behavior"], "textInput")
        self.assertEqual(action["authenticationRequired"], "true")
        self.assertTrue(action["action"].startswith("RUBISE_ADP"))

    def test_pin_policy_fallback_without_device_unlock_omits_authentication_field(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": False,
                    "require_device_unlock": False,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {"platform_override": "android"},
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            {"sensor": "Hall Motion", "mode": "Away"},
            storage_data=storage.data,
        )
        original_resolver = notifications.resolve_companion_action_policy
        notifications.resolve_companion_action_policy = lambda *_args, **_kwargs: {
            "policy": "rubise_pin",
            "fallback": False,
            "readiness": {"ready": False},
        }
        try:
            changed = notifications._maybe_add_actionable_payload(
                storage,
                device_id,
                device,
                "alarm_triggered",
                {"sensor": "Hall Motion", "mode": "Away"},
                prepared,
                hass=_FakeHass(),
            )
        finally:
            notifications.resolve_companion_action_policy = original_resolver

        self.assertTrue(changed)
        action = prepared["payload"]["data"]["actions"][0]
        self.assertEqual(action["behavior"], "textInput")
        self.assertNotIn("authenticationRequired", action)

    def test_actionable_payload_keeps_only_platform_compatible_delivery_fields(self):
        android = {
            "data": {
                "ttl": 0,
                "priority": "high",
                "channel": "alarm_stream",
                "push": {"sound": "default"},
                "android": {"notification": {}},
                "actions": [{
                    "action": "RUBISE_TEST",
                    "title": "Test",
                    "behavior": "textInput",
                    "textInputPlaceholder": "PIN",
                }],
            },
        }
        notifications._sanitize_actionable_mobile_payload(android, "android")
        self.assertNotIn("push", android["data"])
        self.assertIn("channel", android["data"])
        self.assertIn("android", android["data"])
        self.assertNotIn("textInputPlaceholder", android["data"]["actions"][0])

        ios = {
            "data": {
                "ttl": 0,
                "priority": "high",
                "channel": "default",
                "push": {"sound": "default"},
                "android": {"notification": {}},
                "actions": [{
                    "action": "RUBISE_TEST",
                    "title": "Test",
                    "behavior": "textInput",
                    "textInputPlaceholder": "PIN",
                    "textInputButtonTitle": "Submit",
                }],
            },
        }
        notifications._sanitize_actionable_mobile_payload(ios, "ios")
        self.assertIn("push", ios["data"])
        self.assertNotIn("channel", ios["data"])
        self.assertNotIn("android", ios["data"])
        self.assertEqual(ios["data"]["actions"][0]["textInputPlaceholder"], "PIN")

    def test_actionable_delivery_probe_registers_only_safe_diagnostic_callbacks(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "actionable": {"enabled": False},
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {"platform_override": "android"},
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "notification_action_test",
            {},
            storage_data=storage.data,
        )

        self.assertTrue(notifications._maybe_add_actionable_payload(
            storage,
            device_id,
            device,
            "notification_action_test",
            {},
            prepared,
        ))
        actions = prepared["payload"]["data"]["actions"]
        self.assertEqual(len(actions), 3)
        self.assertEqual(actions[0]["title"], "Confirm protected action")
        self.assertEqual(actions[0]["authenticationRequired"], "true")
        self.assertEqual(actions[1]["title"], "Test PIN input")
        self.assertEqual(actions[1]["behavior"], "textInput")
        self.assertNotIn("authenticationRequired", actions[1])
        self.assertEqual(actions[2], {
            "action": "URI",
            "title": "Open RUBISE",
            "uri": "/lovelace",
            "rubise_semantic_kind": "open",
            "rubise_authorization": "open_only",
        })
        records = storage.data["notifications"]["actionable"]["runtime"]["actions"]
        self.assertEqual(records[actions[0]["action"]]["kind"], "notification_action_test_protected")
        self.assertEqual(records[actions[1]["action"]]["kind"], "notification_action_test_pin_input")
        self.assertFalse(records[actions[0]["action"]]["requires_pin"])
        self.assertFalse(records[actions[1]["action"]]["requires_pin"])

    def test_actionable_delivery_probe_callbacks_are_noops_and_ignore_input(self):
        async def _run():
            hass = _FakeHass()
            storage = self._storage()
            storage.data["notifications"] = {
                "enabled": True,
                "devices": {
                    "mobile_app_pixel": {
                        "name": "Pixel",
                        "service": "mobile_app_pixel",
                        "target_type": "mobile_app",
                        "enabled": True,
                        "lifecycle_state": "active",
                    },
                },
                "history": {
                    "records": [{
                        "id": "history-diagnostic-action",
                        "created_at": datetime.now(timezone.utc).isoformat(),
                        "status": "accepted",
                        "event_type": "notification_action_test",
                    }],
                },
                "actionable": {
                    "enabled": False,
                    "confirmations": {"enabled": False},
                    "runtime": {
                        "actions": {
                            "RUBISE_TEST_INPUT": {
                                "kind": "notification_action_test_pin_input",
                                "event_type": "notification_action_test",
                                "target_device_id": "mobile_app_pixel",
                                "notification_history_id": "history-diagnostic-action",
                                "requires_pin": False,
                                "created_at": datetime.now(timezone.utc).isoformat(),
                                "expires_at": (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat(),
                                "used_at": None,
                            },
                        },
                    },
                },
            }
            manager = notifications.HomeAlarmNotificationManager(hass, storage)

            await manager._on_mobile_notification_action(types.SimpleNamespace(data={
                "action": "RUBISE_TEST_INPUT",
                "reply_text": "must-not-be-retained",
            }))

            record = storage.data["notifications"]["actionable"]["runtime"]["actions"]["RUBISE_TEST_INPUT"]
            self.assertEqual(record["result"], "success")
            self.assertEqual(record["result_reason"], "diagnostic_received")
            history_record = storage.data["notifications"]["history"]["records"][0]
            self.assertEqual(history_record["action_result"], "success")
            self.assertEqual(
                history_record["action_result_reason"], "diagnostic_received"
            )
            self.assertIsNotNone(history_record["action_result_at"])
            self.assertNotIn("must-not-be-retained", repr(storage.data))
            self.assertFalse(hass.data.get("home_alarm", {}).get("alarm_entity"))

        asyncio.run(_run())

    def test_pin_protected_action_records_are_bounded_by_age(self):
        storage = self._storage()
        actionable = storage.ensure_notification_actionable_schema(storage.data.setdefault("notifications", {}))
        now = datetime.now(timezone.utc)
        actionable["runtime"]["actions"] = {
            "RUBISE_ADP_OLD": {
                "kind": "alarm_disarm_pin",
                "requires_pin": True,
                "created_at": (now - timedelta(days=14)).isoformat(),
                "expires_at": (now - timedelta(days=13)).isoformat(),
                "used_at": (now - timedelta(days=12)).isoformat(),
            },
            "RUBISE_SOS_CT_OLD": {
                "kind": "sos_clear_trusted",
                "trusted_device_only": True,
                "created_at": (now - timedelta(days=14)).isoformat(),
                "expires_at": (now - timedelta(days=13)).isoformat(),
                "used_at": None,
            },
        }

        actionable["runtime"]["actions"]["RUBISE_ADP_LIVE"] = {
            "kind": "alarm_disarm_pin",
            "requires_pin": True,
            "incident_id": "alarm_inc_live",
            "created_at": (now - timedelta(minutes=20)).isoformat(),
            "expires_at": None,
            "used_at": None,
        }

        notifications._prune_action_records(actionable, now)

        self.assertNotIn("RUBISE_ADP_OLD", actionable["runtime"]["actions"])
        self.assertIn("RUBISE_ADP_LIVE", actionable["runtime"]["actions"])
        self.assertTrue(actionable["runtime"]["actions"]["RUBISE_ADP_LIVE"]["durable_pin_action"])
        self.assertNotIn("RUBISE_SOS_CT_OLD", actionable["runtime"]["actions"])

    def test_pin_disarm_action_from_ended_incident_is_rejected(self):
        async def _run():
            hass = _FakeHass()
            hass.states.set("alarm_control_panel.home_alarm", "triggered")
            alarm_entity = _FakeNotificationAlarmEntity()
            hass.data["home_alarm"] = {"alarm_entity": alarm_entity}
            storage = self._storage()
            storage.data["notifications"] = {
                "enabled": True,
                "devices": {
                    "mobile_app_pixel": {
                        "name": "Pixel",
                        "service": "mobile_app_pixel",
                        "target_type": "mobile_app",
                        "enabled": True,
                        "settings": {},
                    },
                },
                "actionable": {
                    "enabled": True,
                    "confirmations": {"enabled": False},
                    "runtime": {
                        "actions": {
                            "RUBISE_ADP_OLD": {
                                "kind": "alarm_disarm_pin",
                                "event_type": "alarm_triggered",
                                "target_device_id": "mobile_app_pixel",
                                "requires_pin": True,
                                "incident_id": "alarm_inc_old",
                                "created_at": "2026-06-01T12:00:00+00:00",
                                "expires_at": None,
                                "used_at": None,
                            },
                        },
                    },
                },
            }
            manager = notifications.HomeAlarmNotificationManager(hass, storage)
            event = types.SimpleNamespace(data={"action": "RUBISE_ADP_OLD", "reply_text": "123456"})

            # A different (new) incident is active now.
            alarm_entity._alarm_incident_id = "alarm_inc_new"
            await manager._on_mobile_notification_action(event)
            self.assertEqual([], alarm_entity.calls)
            record = storage.data["notifications"]["actionable"]["runtime"]["actions"]["RUBISE_ADP_OLD"]
            self.assertEqual(record["result"], "failure")
            self.assertEqual(record["result_reason"], "stale_incident")

            # The same button during its own incident works (e.g. from a
            # "still triggered" reminder) and is then used up.
            record.update(incident_id="alarm_inc_new", used_at=None, result=None)
            await manager._on_mobile_notification_action(event)
            self.assertEqual(1, len(alarm_entity.calls))
            self.assertEqual("123456", alarm_entity.calls[0]["code"])
            self.assertEqual("success", record["result"])
            await manager._on_mobile_notification_action(event)
            self.assertEqual(1, len(alarm_entity.calls))

        asyncio.run(_run())

    def test_actionable_entry_delay_payload_registers_durable_pin_disarm_action(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "actionable": {
                "enabled": True,
                "entry_delay": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": True,
                    "action_expiration_seconds": 600,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {},
        }
        context = {
            "entry_delay_id": "entry_test",
            "sensor_name": "Front Door",
            "mode": "armed_away",
            "alarm_state": "armed_away",
            "remaining_seconds": 30,
            "severity": "warning",
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "entry_delay_started",
            context,
            storage_data=storage.data,
        )

        self.assertEqual(prepared["template_event_type"], "entry_delay_started_actionable")
        self.assertIn("less than 1 minute", prepared["message"])
        changed = notifications._maybe_add_actionable_payload(
            storage,
            device_id,
            device,
            "entry_delay_started",
            context,
            prepared,
        )

        self.assertTrue(changed)
        actions = prepared["payload"]["data"]["actions"]
        self.assertEqual(actions[0]["title"], "Disarm with PIN")
        self.assertEqual(actions[0]["behavior"], "textInput")
        self.assertTrue(actions[0]["action"].startswith("RUBISE_EDP_"))
        self.assertEqual(actions[1]["action"], "URI")
        self.assertEqual(actions[1]["title"], "Open RUBISE")
        self.assertEqual(actions[1]["uri"], "/lovelace")
        records = storage.data["notifications"]["actionable"]["runtime"]["actions"]
        record = records[actions[0]["action"]]
        self.assertEqual(record["kind"], "entry_delay_disarm_pin")
        self.assertEqual(record["entry_delay_id"], "entry_test")
        self.assertTrue(record["requires_pin"])
        self.assertNotIn("pin", record)
        self.assertTrue(record["durable_pin_action"])
        self.assertIsNone(record["expires_at"])

    def test_actionable_sos_payload_uses_compact_mobile_action_ids(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "actionable": {
                "enabled": True,
                "sos": {
                    "enabled": True,
                    "show_acknowledge": True,
                    "show_clear": True,
                    "show_open_rubise": False,
                    "acknowledge_policy": "admin_pin",
                    "clear_policy": "admin_pin",
                    "action_expiration_seconds": 900,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {},
        }
        context = {
            "incident_id": "sos_c067b0266e97_very_long_incident_identifier",
            "profile": "sos",
            "behavior": "loud_panic",
            "severity": "emergency",
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "sos_triggered",
            context,
            storage_data=storage.data,
        )

        changed = notifications._maybe_add_actionable_payload(
            storage,
            device_id,
            device,
            "sos_triggered",
            context,
            prepared,
        )

        self.assertTrue(changed)
        actions = prepared["payload"]["data"]["actions"]
        self.assertEqual(len(actions), 2)
        for action in actions:
            self.assertTrue(action["action"].startswith("RUBISE_"))
            self.assertLessEqual(len(action["action"]), 32)
        records = storage.data["notifications"]["actionable"]["runtime"]["actions"]
        for action in actions:
            self.assertEqual(
                records[action["action"]]["incident_id"],
                "sos_c067b0266e97_very_long_incident_identifier",
            )
            self.assertTrue(records[action["action"]]["requires_admin_pin"])
            self.assertTrue(records[action["action"]]["durable_pin_action"])
            self.assertIsNone(records[action["action"]]["expires_at"])

    def test_actionable_alarm_reminder_uses_fresh_reminder_action_ids(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "reminder": {
                "enabled": True,
                "actionable_reminder": True,
            },
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": False,
                    "show_actions_on_reminders": True,
                    "action_expiration_seconds": 600,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {},
        }
        context = {
            "sensor": "Hall Motion",
            "mode": "Away",
            "duration": 600,
            "is_reminder": True,
        }
        first = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            context,
            storage_data=storage.data,
        )
        second = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            context,
            storage_data=storage.data,
        )

        self.assertEqual(first["template_event_type"], "alarm_still_triggered_reminder_actionable")
        self.assertTrue(notifications._maybe_add_actionable_payload(storage, device_id, device, "alarm_triggered", context, first))
        self.assertTrue(notifications._maybe_add_actionable_payload(storage, device_id, device, "alarm_triggered", context, second))

        first_id = first["payload"]["data"]["actions"][0]["action"]
        second_id = second["payload"]["data"]["actions"][0]["action"]
        self.assertTrue(first_id.startswith("RUBISE_ARDP_"))
        self.assertTrue(second_id.startswith("RUBISE_ARDP_"))
        self.assertLessEqual(len(first_id), 32)
        self.assertLessEqual(len(second_id), 32)
        self.assertNotEqual(first_id, second_id)
        records = storage.data["notifications"]["actionable"]["runtime"]["actions"]
        self.assertIn(first_id, records)
        self.assertIn(second_id, records)
        self.assertTrue(records[first_id]["durable_pin_action"])
        self.assertTrue(records[second_id]["durable_pin_action"])

    def test_actionable_alarm_reminder_uses_device_language_action_label(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "reminder": {
                "enabled": True,
                "actionable_reminder": True,
            },
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": False,
                    "show_actions_on_reminders": True,
                    "action_expiration_seconds": 600,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {"language": "pt-PT"},
        }
        context = {
            "sensor": "Hall Motion",
            "mode": "Away",
            "duration": 600,
            "is_reminder": True,
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            context,
            storage_data=storage.data,
        )

        self.assertTrue(notifications._maybe_add_actionable_payload(storage, device_id, device, "alarm_triggered", context, prepared))
        action = prepared["payload"]["data"]["actions"][0]
        self.assertEqual(action["title"], "Desarmar com PIN")
        self.assertNotEqual(action["title"], "Disarm with PIN")

    def test_actionable_reminder_policy_can_suppress_alarm_reminder_actions(self):
        storage = self._storage()
        storage.data["notifications"] = {
            "enabled": True,
            "reminder": {
                "enabled": True,
                "actionable_reminder": False,
            },
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "show_disarm_with_pin": True,
                    "show_open_rubise": True,
                    "show_actions_on_reminders": True,
                },
            },
        }
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {},
        }
        context = {"sensor": "Hall Motion", "mode": "Away", "duration": 600, "is_reminder": True}
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            context,
            storage_data=storage.data,
        )

        self.assertEqual(prepared["template_event_type"], "alarm_still_triggered_reminder")
        self.assertFalse(notifications._maybe_add_actionable_payload(storage, device_id, device, "alarm_triggered", context, prepared))
        self.assertNotIn("actions", prepared["payload"].get("data", {}))

    def test_sos_refinement_api_and_ui_contracts_exist(self):
        for needle in (
            "_filter_sos_recent_incidents",
            "security_sos_recent_clear",
            "recent_hidden_before",
            "default_duress_pin_label",
            "default_sos_pin_label",
            "default_pin_confirmation_required",
            "sos_pin_enabled",
        ):
            self.assertIn(needle, API_SOURCE)
        for event_name in (
            "rubise_home_alarm_sos_incident_created",
            "rubise_home_alarm_sos_incident_acknowledged",
            "rubise_home_alarm_sos_incident_cleared",
        ):
            self.assertIn(event_name, ALARM_SOURCE)
        for needle in (
            "sos.behaviors.silentDuressDescription",
            "sos.haEvents.title",
            "sos.recent.clearConfirmBody",
            "sos.notifications.volumeOverrideCompanionHint",
            "sos.readiness.title",
            "sos.testing.title",
            "_renderReadinessBox",
            "_renderTestingBox",
            "sos.errors.confirmDefaultSosPin",
            "sos.errors.confirmDefaultDuressPin",
            "_persistedClearRequiresAdminPin",
            "_requiresAdminPinToClear",
            "_renderDialogInput",
            "dialog-field",
        ):
            self.assertIn(needle, SOS_UI_SOURCE)
        for needle in (
            "sos_cleared_by_incident_control_pin",
            "sos_acknowledged_by_incident_control_pin",
            "sos_incident_control_pin_rejected",
        ):
            self.assertIn(needle, I18N_SOURCE)

    def test_default_emergency_pin_hashes_are_seeded_separately(self):
        storage = self._storage()
        sos = storage.get_sos_config()

        self.assertIn("duress_pin_hash", sos)
        self.assertIn("sos_pin_hash", sos)
        self.assertTrue(storage.is_sos_pin_default("duress"))
        self.assertTrue(storage.is_sos_pin_default("sos"))
        self.assertTrue(storage.is_emergency_pin("000000", "duress"))
        self.assertTrue(storage.is_emergency_pin("111111", "sos"))
        self.assertFalse(storage.is_emergency_pin("000000", "sos"))
        self.assertFalse(storage.is_emergency_pin("111111", "duress"))

    def test_legacy_single_default_is_migrated_to_new_sos_default(self):
        legacy_hash = storage_module.hash_pin("000000")
        storage = self._storage({"sos_pin_hash": legacy_hash})

        storage.get_sos_config()

        self.assertTrue(storage.is_emergency_pin("000000", "duress"))
        self.assertTrue(storage.is_emergency_pin("111111", "sos"))
        self.assertFalse(storage.is_emergency_pin("000000", "sos"))

    def test_custom_emergency_pins_are_not_overwritten(self):
        storage = self._storage({
            "duress_pin_hash": storage_module.hash_pin("123456"),
            "sos_pin_hash": storage_module.hash_pin("654321"),
        })

        storage.get_sos_config()

        self.assertFalse(storage.is_sos_pin_default("duress"))
        self.assertFalse(storage.is_sos_pin_default("sos"))
        self.assertTrue(storage.is_emergency_pin("123456", "duress"))
        self.assertTrue(storage.is_emergency_pin("654321", "sos"))

    def test_enabled_sos_and_duress_pins_match_profiles(self):
        storage = self._storage({"enabled": True, "duress_pin_enabled": True, "sos_pin_enabled": True})

        self.assertEqual(storage.match_emergency_pin("000000")["profile"], "duress")
        self.assertEqual(storage.match_emergency_pin("111111")["profile"], "sos")

    def test_disabled_sos_and_duress_pins_do_not_match(self):
        storage = self._storage({"enabled": True, "duress_pin_enabled": False, "sos_pin_enabled": False})

        self.assertIsNone(storage.match_emergency_pin("000000"))
        self.assertIsNone(storage.match_emergency_pin("111111"))

    def test_incident_control_pin_is_disabled_by_default_and_not_an_activation_pin(self):
        storage = self._storage({"enabled": True})
        sos = storage.get_sos_config()

        self.assertFalse(sos["incident_control_pin"]["enabled"])
        self.assertEqual(sos["incident_control_pin"]["mode"], "disabled")
        self.assertFalse(storage.is_emergency_pin("222222"))
        self.assertIsNone(storage.match_emergency_pin("222222"))
        self.assertIsNone(storage.find_sos_incident_control_by_pin("222222", action="acknowledge"))

    def test_incident_control_pin_requires_active_incident(self):
        storage = self._storage({
            "enabled": True,
            "incident_control_pin": {
                "enabled": True,
                "pin_hash": storage_module.hash_pin("222222"),
                "mode": "acknowledge",
            },
        })

        self.assertIsNone(storage.find_sos_incident_control_by_pin("222222", action="acknowledge"))
        self.assertIsNone(storage.match_emergency_pin("222222"))

        runtime = storage.get_sos_runtime()
        runtime.update({
            "sos_active": True,
            "sos_incident_id": "sos_test",
            "sos_incident_state": "active",
        })

        self.assertIsNotNone(storage.find_sos_incident_control_by_pin("222222", action="acknowledge"))
        self.assertIsNone(storage.find_sos_incident_control_by_pin("222222", action="clear"))
        self.assertIsNone(storage.match_emergency_pin("222222"))

    def test_incident_control_pin_modes_gate_acknowledge_and_clear(self):
        storage = self._storage({
            "enabled": True,
            "incident_control_pin": {
                "enabled": True,
                "pin_hash": storage_module.hash_pin("222222"),
                "mode": "clear",
            },
        })
        storage.get_sos_runtime().update({
            "sos_active": True,
            "sos_incident_id": "sos_test",
            "sos_incident_state": "active",
        })

        self.assertIsNone(storage.find_sos_incident_control_by_pin("222222", action="acknowledge"))
        self.assertIsNotNone(storage.find_sos_incident_control_by_pin("222222", action="clear"))

        storage.get_sos_config()["incident_control_pin"]["mode"] = "acknowledge_then_clear"
        self.assertIsNotNone(storage.find_sos_incident_control_by_pin("222222", action="acknowledge"))
        self.assertIsNotNone(storage.find_sos_incident_control_by_pin("222222", action="clear"))

    def test_legacy_ack_clear_pin_migrates_to_incident_control_pin(self):
        storage = self._storage({
            "enabled": True,
            "ack_clear_pin_enabled": True,
            "ack_clear_pin_hash": storage_module.hash_pin("222222"),
        })
        sos = storage.get_sos_config()

        self.assertTrue(sos["incident_control_pin"]["enabled"])
        self.assertEqual(sos["incident_control_pin"]["mode"], "acknowledge_then_clear")
        self.assertTrue(sos["ack_clear_pin_enabled"])

    def test_incident_control_pin_contracts_are_used_in_runtime_paths(self):
        self.assertIn("incident_control_pin", API_SOURCE)
        self.assertIn("find_sos_incident_control_by_pin", ALARM_SOURCE)
        self.assertIn("find_sos_incident_control_by_pin", NOTIFICATIONS_SOURCE)
        self.assertIn("sos_incident_control_pin_rejected", NOTIFICATIONS_SOURCE)
        self.assertIn("sos.pins.incidentControlTitle", SOS_UI_SOURCE)


class ActionableNotificationSendTests(unittest.IsolatedAsyncioTestCase):
    def _storage(self):
        storage = storage_module.AlarmStorage(_FakeHass())
        storage.data = {
            "security": {"sos": {}},
            "notifications": {
                "enabled": True,
                "devices": {
                    "mobile_app_pixel": {
                        "name": "Pixel",
                        "service": "mobile_app_pixel",
                        "target_type": "mobile_app",
                        "enabled": True,
                        "settings": {
                            "notification_mode": "vibrate",
                            "severity_modes": {
                                "info": "silent",
                                "warning": "vibrate",
                                "critical": "sound",
                                "emergency": "sound",
                            },
                            "allow_volume_override": True,
                            "override_severities": {
                                "critical": True,
                                "emergency": True,
                            },
                            "override_profile": "android_alarm_stream",
                            "platform_override": "android",
                        },
                    },
                },
                "rules": {
                    "alarm_triggered": {
                        "enabled": True,
                        "target": {"groups": [], "devices": ["mobile_app_pixel"]},
                    },
                },
                "groups": {},
                "actionable": {
                    "enabled": True,
                    "alarm": {
                        "enabled": True,
                        "show_disarm_with_pin": True,
                        "show_open_rubise": False,
                        "action_expiration_seconds": 600,
                    },
                },
            },
        }
        return storage

    def test_companion_receipt_parser_accepts_normalized_key_shapes(self):
        delivery_id = notifications._find_companion_delivery_id({
            "event": {
                "data": {
                    "rubiseDeliveryId": "opaque-token",
                },
            },
        })
        device_ids = notifications._companion_receipt_device_ids({
            "deviceID": "ha-device-id",
            "data": {
                "mobileAppDeviceID": "mobile-app-device-id",
                "mobileAppWebhookID": "webhook-id",
            },
        })

        self.assertEqual(delivery_id, "opaque-token")
        self.assertEqual(device_ids, ["ha-device-id", "mobile-app-device-id", "webhook-id"])

    async def test_rubise_native_envelope_uses_current_target_and_reports_acceptance(self):
        hass = _FakeHass()
        storage = self._storage()
        device = storage.data["notifications"]["devices"]["mobile_app_pixel"]
        device.update({
            "target_type": "rubise_native_app",
            "mobile_app_app_id": "io.rubisehomealarm.app",
            "available": True,
            "rubise_mobile_device_id": "mobile-registration-id",
            "rubise_mobile_status": "active",
            "rubise_assigned_user_id": "user-1",
            "rubise_profile_id": "profile-1",
            "mobile_app_webhook_id": "home-assistant-webhook-id",
        })
        storage.data["notifications"]["actionable"]["enabled"] = False

        event_contexts = {
            "sensor_alert": {"sensor": "Front Door", "severity": "warning"},
            "alarm_triggered": {"sensor_name": "Hall", "alarm_state": "triggered", "severity": "emergency"},
            "sos_triggered": {"incident_id": "sos-test", "severity": "emergency"},
            "alarm_escalation": {"incident_id": "alarm-test", "severity": "critical"},
            "test": {"severity": "info"},
        }
        for event_type, context in event_contexts.items():
            reports = {}
            targets = await notifications.async_send_notification(
                hass,
                storage,
                event_type,
                context,
                target_device_id="mobile_app_pixel",
                delivery_reports=reports,
            )
            self.assertEqual(targets, {"mobile_app_pixel"})
            self.assertTrue(reports["mobile_app_pixel"]["accepted"])
            envelope = hass.services.calls[-1]["payload"]["data"]["rubise_native_envelope"]
            self.assertEqual(envelope["profile_id"], "profile-1")
            self.assertEqual(envelope["target_type"], "rubise_native_app")

    async def test_one_target_preparation_failure_does_not_stop_other_targets(self):
        hass = _FakeHass()
        storage = self._storage()
        devices = storage.data["notifications"]["devices"]
        devices["mobile_app_backup"] = copy.deepcopy(devices["mobile_app_pixel"])
        devices["mobile_app_backup"]["name"] = "Backup"
        devices["mobile_app_backup"]["service"] = "mobile_app_backup"
        storage.data["notifications"]["rules"]["alarm_triggered"]["target"][
            "devices"
        ] = ["mobile_app_pixel", "mobile_app_backup"]
        original_prepare = notifications._prepare_notification_delivery

        def fail_one(device_id, *args, **kwargs):
            if device_id == "mobile_app_backup":
                raise ValueError("malformed_companion_configuration")
            return original_prepare(device_id, *args, **kwargs)

        notifications._prepare_notification_delivery = fail_one
        try:
            reports = {}
            targets = await notifications.async_send_notification(
                hass,
                storage,
                "alarm_triggered",
                {"sensor_name": "Hall", "severity": "emergency"},
                delivery_reports=reports,
            )
        finally:
            notifications._prepare_notification_delivery = original_prepare

        self.assertEqual(
            {"mobile_app_backup", "mobile_app_pixel"},
            targets,
        )
        self.assertFalse(reports["mobile_app_backup"]["accepted"])
        self.assertEqual(
            "companion_preparation_failed",
            reports["mobile_app_backup"]["error_code"],
        )
        self.assertTrue(reports["mobile_app_pixel"]["accepted"])

    async def test_non_actionable_mobile_notification_gets_receipt_correlation_tag(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["rules"]["sensor_alert"] = {
            "enabled": True,
            "target": {"groups": [], "devices": ["mobile_app_pixel"]},
        }
        storage.data["notifications"]["actionable"]["enabled"] = False

        await notifications.async_send_notification(
            hass,
            storage,
            "sensor_alert",
            {
                "rule_name": "Door left open",
                "sensor_name": "Front Door",
                "severity": "warning",
            },
        )

        self.assertEqual(len(hass.services.calls), 1)
        data = hass.services.calls[0]["payload"]["data"]
        self.assertIs(data.get("confirmation"), True)
        self.assertTrue(data.get("rubise_delivery_id"))
        self.assertEqual(data.get("delivery_id"), data.get("rubise_delivery_id"))
        self.assertEqual(data.get("confirmation_id"), data.get("rubise_delivery_id"))
        self.assertRegex(data.get("tag", ""), r"^rubise_receipt_[a-f0-9]{16}$")
        self.assertTrue(hass.services.calls[0]["blocking"])

    async def test_compatibility_mode_keeps_existing_actionable_tag_shape(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["actionable"]["display_mode"] = "compatibility"

        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": "alarm_same",
                "sensor_name": "Hall Motion",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )

        self.assertEqual(len(hass.services.calls), 1)
        tag = hass.services.calls[-1]["payload"]["data"].get("tag")
        self.assertTrue(tag.startswith("rubise_alarm_triggered_"))
        self.assertFalse(tag.startswith("rubise_alarm_action:"))

    async def test_replace_per_incident_adds_stable_alarm_tag(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["actionable"]["display_mode"] = "replace_per_incident"

        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": "alarm_20260617_abc123",
                "sensor_name": "Hall Motion",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )

        data = hass.services.calls[-1]["payload"]["data"]
        self.assertEqual(
            data.get("tag"),
            "rubise_alarm_action:alarm_20260617_abc123:mobile_app_pixel",
        )
        self.assertTrue(data.get("sticky"))
        self.assertNotEqual(data.get("channel"), "alarm_stream")

    async def test_replace_per_incident_reuses_tag_for_entry_delay_and_triggered(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["actionable"]["display_mode"] = "replace_per_incident"
        incident_id = "alarm_shared"

        await notifications.async_send_notification(
            hass,
            storage,
            "entry_delay_started",
            {
                "incident_id": incident_id,
                "entry_delay_id": incident_id,
                "sensor_name": "Front Door",
                "remaining_seconds": 30,
                "severity": "warning",
            },
        )
        entry_tag = hass.services.calls[-1]["payload"]["data"].get("tag")
        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": incident_id,
                "sensor_name": "Front Door",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )
        triggered_tag = hass.services.calls[-1]["payload"]["data"].get("tag")

        self.assertEqual(entry_tag, triggered_tag)

    async def test_entry_delay_and_triggered_send_as_separate_lifecycle_records(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["actionable"]["display_mode"] = "replace_per_incident"
        incident_id = "alarm_shared"

        await notifications.async_send_notification(
            hass,
            storage,
            "entry_delay_started",
            {
                "incident_id": incident_id,
                "entry_delay_id": incident_id,
                "sensor_name": "Front Door",
                "remaining_seconds": 30,
                "severity": "warning",
            },
        )
        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": incident_id,
                "sensor_name": "Front Door",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )

        self.assertEqual(len(hass.services.calls), 2)
        records = storage.data["notifications"]["history"]["records"]
        self.assertEqual(records[-2]["event_type"], "entry_delay_started")
        self.assertEqual(records[-2]["status"], "accepted")
        self.assertEqual(records[-1]["event_type"], "alarm_triggered")
        self.assertEqual(records[-1]["status"], "accepted")

    async def test_late_entry_delay_cannot_replace_triggered_notification(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["actionable"]["display_mode"] = "replace_per_incident"
        incident_id = "alarm_shared"

        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": incident_id,
                "sensor_name": "Front Door",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )
        self.assertGreater(len(hass.services.calls), 0)
        hass.services.calls.clear()

        await notifications.async_send_notification(
            hass,
            storage,
            "entry_delay_started",
            {
                "incident_id": incident_id,
                "entry_delay_id": incident_id,
                "sensor_name": "Front Door",
                "remaining_seconds": 30,
                "severity": "warning",
            },
        )

        self.assertEqual(hass.services.calls, [])
        records = storage.data["notifications"]["history"]["records"]
        self.assertEqual(records[-1]["event_type"], "entry_delay_started")
        self.assertEqual(records[-1]["status"], "skipped")
        self.assertEqual(records[-1]["failure_code"], "superseded_before_delivery")

    def _alarm_context(self):
        return {"incident_id": "alarm_shared", "sensor_name": "Front Door",
                "alarm_state": "triggered", "severity": "emergency"}

    async def _triggered_then_reminder(self, hass, storage):
        storage.data["notifications"]["actionable"]["display_mode"] = "replace_per_incident"
        context = self._alarm_context()
        await notifications.async_send_notification(hass, storage, "alarm_triggered", context)
        await notifications.async_send_notification(
            hass, storage, "alarm_still_triggered_reminder", {**context, "is_reminder": True})
        hass.services.calls.clear()
        return context

    async def test_alarm_repeat_still_sends_after_a_reminder(self):
        hass = _FakeHass()
        storage = self._storage()
        context = await self._triggered_then_reminder(hass, storage)
        delivered = await notifications.async_send_notification(
            hass, storage, "alarm_triggered", context, target_device_id="mobile_app_pixel",
            propagate_target_errors=True, _include_mirrors=False)
        self.assertEqual({"mobile_app_pixel"}, delivered)
        self.assertEqual(1, len(hass.services.calls))

    async def test_alarm_repeat_and_reminder_still_send_after_an_escalation(self):
        hass = _FakeHass()
        storage = self._storage()
        context = await self._triggered_then_reminder(hass, storage)
        await notifications.async_send_notification(
            hass, storage, "alarm_escalation", context, target_device_id="mobile_app_pixel")
        hass.services.calls.clear()
        for event_type, extra in (("alarm_triggered", {}),
                                  ("alarm_still_triggered_reminder", {"is_reminder": True})):
            await notifications.async_send_notification(
                hass, storage, event_type, {**context, **extra}, target_device_id="mobile_app_pixel")
        self.assertEqual(2, len(hass.services.calls))

    async def test_late_entry_notice_stays_blocked_after_a_repeat(self):
        hass = _FakeHass()
        storage = self._storage()
        context = await self._triggered_then_reminder(hass, storage)
        await notifications.async_send_notification(
            hass, storage, "alarm_triggered", context, target_device_id="mobile_app_pixel")
        hass.services.calls.clear()
        reports = {}
        delivered = await notifications.async_send_notification(
            hass, storage, "entry_delay_started",
            {"incident_id": "alarm_shared", "entry_delay_id": "alarm_shared",
             "sensor_name": "Front Door", "remaining_seconds": 30, "severity": "warning"},
            target_device_id="mobile_app_pixel", delivery_reports=reports)
        self.assertEqual(set(), delivered)
        self.assertEqual([], hass.services.calls)
        self.assertFalse(reports["mobile_app_pixel"]["accepted"])
        self.assertEqual("superseded_before_delivery", reports["mobile_app_pixel"]["error_code"])

    async def test_fanout_does_not_report_a_skipped_phone_as_delivered(self):
        hass = _FakeHass()
        storage = self._storage()
        devices = storage.data["notifications"]["devices"]
        devices["mobile_app_tablet"] = {**devices["mobile_app_pixel"], "name": "Tablet",
                                        "service": "mobile_app_tablet"}
        storage.data["notifications"]["rules"]["entry_delay_started"] = {
            "enabled": True,
            "target": {"groups": [], "devices": ["mobile_app_pixel", "mobile_app_tablet"]},
        }
        storage.data["notifications"]["actionable"]["display_mode"] = "replace_per_incident"
        await notifications.async_send_notification(
            hass, storage, "alarm_triggered", self._alarm_context(), target_device_id="mobile_app_pixel")
        hass.services.calls.clear()
        delivered = await notifications.async_send_notification(
            hass, storage, "entry_delay_started",
            {"incident_id": "alarm_shared", "entry_delay_id": "alarm_shared",
             "sensor_name": "Front Door", "remaining_seconds": 30, "severity": "warning"})
        self.assertEqual({"mobile_app_tablet"}, delivered)
        self.assertEqual(1, len(hass.services.calls))

    async def test_repeat_loop_after_reminder_really_sends_before_spending_its_budget(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.save = AsyncMock()
        context = await self._triggered_then_reminder(hass, storage)
        storage.data["state"] = "triggered"
        storage.data["trigger_runtime"] = {"incident_id": "alarm_shared"}
        device = storage.data["notifications"]["devices"]["mobile_app_pixel"]
        device["escalation"] = {"enabled": True, "interval_seconds": 10, "max_repeats": 1}
        manager = notifications.HomeAlarmNotificationManager(hass, storage)
        manager._device_escalation_runtime()["mobile_app_pixel"] = {
            "incident_id": "alarm_shared", "event_type": "alarm_triggered", "context": context,
            "count": 0, "pending_ids": [], "next_at": "2020-01-01T00:00:00+00:00",
        }
        await asyncio.wait_for(
            manager._device_escalation_loop("mobile_app_pixel", "alarm_triggered", context), 2)
        self.assertEqual(1, len(hass.services.calls))

    async def test_repeat_loop_does_not_spend_budget_on_a_skipped_send(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.save = AsyncMock()
        storage.data["state"] = "triggered"
        storage.data["trigger_runtime"] = {"incident_id": "alarm_shared"}
        context = self._alarm_context()
        device = storage.data["notifications"]["devices"]["mobile_app_pixel"]
        device["escalation"] = {"enabled": True, "interval_seconds": 10, "max_repeats": 1}
        manager = notifications.HomeAlarmNotificationManager(hass, storage)
        manager._device_escalation_runtime()["mobile_app_pixel"] = {
            "incident_id": "alarm_shared", "event_type": "alarm_triggered", "context": context,
            "count": 0, "pending_ids": [], "next_at": "2020-01-01T00:00:00+00:00",
        }
        real_sleep = asyncio.sleep
        sleeps = []

        async def stop_on_retry(delay):
            sleeps.append(delay)
            if len(sleeps) > 1:
                raise asyncio.CancelledError
            await real_sleep(0)

        with patch.object(notifications, "async_send_notification", AsyncMock(return_value=set())), \
                patch.object(notifications.asyncio, "sleep", stop_on_retry):
            with self.assertRaises(asyncio.CancelledError):
                await manager._device_escalation_loop("mobile_app_pixel", "alarm_triggered", context)
        record = manager._device_escalation_runtime()["mobile_app_pixel"]
        self.assertEqual(0, record["count"])
        self.assertEqual(["mobile_app_pixel"], record["pending_ids"])

    async def test_replace_per_incident_separates_incidents_and_devices(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["actionable"]["display_mode"] = "replace_per_incident"
        storage.data["notifications"]["devices"]["mobile_app_tablet"] = {
            "name": "Tablet",
            "service": "mobile_app_tablet",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {"platform_override": "android"},
        }
        storage.data["notifications"]["rules"]["alarm_triggered"]["target"]["devices"].append("mobile_app_tablet")

        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": "alarm_one",
                "sensor_name": "Hall Motion",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )
        tags_one = {
            call["payload"]["data"].get("tag")
            for call in hass.services.calls
            if call["payload"].get("data", {}).get("actions")
        }
        hass.services.calls.clear()
        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": "alarm_two",
                "sensor_name": "Hall Motion",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )
        tags_two = {
            call["payload"]["data"].get("tag")
            for call in hass.services.calls
            if call["payload"].get("data", {}).get("actions")
        }

        self.assertEqual(len(tags_one), 2)
        self.assertEqual(len(tags_two), 2)
        self.assertTrue(tags_one.isdisjoint(tags_two))

    async def test_clear_then_replace_sends_best_effort_clear_first(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["actionable"]["display_mode"] = "clear_then_replace"

        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": "alarm_clear_first",
                "sensor_name": "Hall Motion",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )

        self.assertEqual(hass.services.calls[0]["payload"]["message"], "clear_notification")
        self.assertEqual(
            hass.services.calls[0]["payload"]["data"].get("tag"),
            "rubise_alarm_action:alarm_clear_first:mobile_app_pixel",
        )
        self.assertIn("actions", hass.services.calls[-1]["payload"]["data"])

    async def test_incident_end_clears_stored_replacement_tags(self):
        hass = _FakeHass()
        storage = self._storage()
        actionable = storage.data["notifications"]["actionable"]
        actionable["display_mode"] = "replace_per_incident"
        actionable["runtime"] = {
            "actions": {},
            "incident_tags": {
                "alarm:alarm_done:mobile_app_pixel": {
                    "kind": "alarm",
                    "incident_id": "alarm_done",
                    "device_id": "mobile_app_pixel",
                    "service_id": "mobile_app_pixel",
                    "tag": "rubise_alarm_action:alarm_done:mobile_app_pixel",
                }
            },
        }

        cleared = await notifications.async_clear_actionable_incident_notifications(
            hass,
            storage,
            kind="alarm",
            incident_id="alarm_done",
        )

        self.assertEqual(cleared, 1)
        self.assertEqual(hass.services.calls[0]["payload"]["message"], "clear_notification")
        self.assertEqual(actionable["runtime"]["incident_tags"], {})

    async def test_actionable_send_retries_without_actions_when_mobile_app_rejects_payload(self):
        hass = _FakeHass(fail_action_payloads=True)
        storage = self._storage()

        targets = await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {"sensor_name": "Hall Motion", "alarm_state": "triggered", "severity": "emergency"},
        )

        self.assertEqual(targets, {"mobile_app_pixel"})
        self.assertEqual(len(hass.services.calls), 2)
        self.assertIn("actions", hass.services.calls[0]["payload"]["data"])
        self.assertEqual(
            hass.services.calls[0]["payload"]["data"]["actions"][0]["authenticationRequired"],
            "true",
        )
        self.assertNotIn("actions", hass.services.calls[1]["payload"]["data"])
        self.assertNotIn("push", hass.services.calls[0]["payload"]["data"])
        self.assertEqual(
            hass.services.calls[0]["payload"]["data"].get("tag"),
            hass.services.calls[1]["payload"]["data"].get("tag"),
        )
        self.assertTrue(hass.services.calls[0]["blocking"])
        fallback_data = hass.services.calls[1]["payload"]["data"]
        self.assertTrue(fallback_data.get("confirmation"))
        self.assertTrue(fallback_data.get("rubise_delivery_id"))
        self.assertNotIn("rubise_action_correlation_id", fallback_data)
        runtime_actions = storage.data["notifications"]["actionable"]["runtime"]["actions"]
        self.assertEqual(runtime_actions, {})

    async def test_actionable_send_with_unknown_outcome_is_not_sent_again(self):
        hass = _FakeHass()
        storage = self._storage()
        calls = []

        async def timed_out(*args, **kwargs):
            calls.append(args)
            raise notifications.NotificationTransportOutcomeUnknown("notification_transport_outcome_unknown")

        with patch.object(notifications.ADAPTER_REGISTRY, "send", timed_out):
            await notifications.async_send_notification(
                hass,
                storage,
                "alarm_triggered",
                {"sensor_name": "Hall Motion", "alarm_state": "triggered", "severity": "emergency"},
            )

        self.assertEqual(1, len(calls), msg="a possibly delivered alarm is never duplicated")
        runtime_actions = storage.data["notifications"]["actionable"]["runtime"]["actions"]
        self.assertTrue(runtime_actions, msg="buttons on a delivered copy keep working")

    async def test_rubise_native_plain_fallback_clears_envelope_authority(self):
        hass = _FakeHass(fail_action_payloads=True)
        storage = self._storage()
        device = storage.data["notifications"]["devices"]["mobile_app_pixel"]
        device.update({
            "target_type": "rubise_native_app",
            "mobile_app_app_id": "io.rubisehomealarm.app",
            "rubise_profile_id": "profile-1",
            "rubise_installation_id": "installation-1",
            "rubise_mobile_device_id": "mobile-registration-id",
            "rubise_mobile_status": "active",
            "rubise_assigned_user_id": "user-1",
            "mobile_app_webhook_id": "webhook-1",
        })

        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {"sensor_name": "Hall", "alarm_state": "triggered", "severity": "emergency"},
        )

        fallback = hass.services.calls[-1]["payload"]["data"]
        self.assertNotIn("actions", fallback)
        self.assertEqual(fallback["rubise_native_envelope"]["actions"], [])
        self.assertFalse(fallback["rubise_native_envelope"].get("actionable", False))
        self.assertEqual(
            storage.data["notifications"]["actionable"]["runtime"]["actions"],
            {},
        )

    async def test_actionable_delivery_binds_callback_correlation(self):
        hass = _FakeHass()
        storage = self._storage()

        await notifications.async_send_notification(
            hass,
            storage,
            "alarm_triggered",
            {
                "incident_id": "alarm_callback",
                "sensor_name": "Hall Motion",
                "alarm_state": "triggered",
                "severity": "emergency",
            },
        )

        data = hass.services.calls[-1]["payload"]["data"]
        correlation = data.get("rubise_action_correlation_id")
        self.assertTrue(correlation)
        self.assertEqual(data.get("rubise_target_device_id"), "mobile_app_pixel")
        action_id = data["actions"][0]["action"]
        record = storage.data["notifications"]["actionable"]["runtime"]["actions"][action_id]
        self.assertEqual(
            record["callback_correlation_hash"],
            notifications.notification_delivery_digest(correlation),
        )

    async def test_secure_disarm_button_uses_device_language(self):
        hass = _FakeHass()
        storage = storage_module.AlarmStorage(hass)
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "available": True,
            "lifecycle_state": "active",
            "settings": {"platform_override": "android", "language": "pt-PT"},
            "runtime": {
                "detected_platform_source": "mobile_app_device_info",
                "detected_platform_details": {"matched_device_id": "ha-pixel-device"},
            },
            "companion_security": {
                "assigned_user_id": "user-alex",
                "usage_profile": "personal",
                "secure_action_enabled": True,
                "default_policy": "secure_device",
                "pin_fallback": False,
            },
        }
        storage.data = {
            "users": [{"id": "user-alex", "name": "Alex", "role": "user", "enabled": True}],
            "security": {"sos": {}},
            "notifications": {
                "enabled": True,
                "devices": {device_id: device},
                "actionable": {
                    "enabled": True,
                    "default_protected_action_policy": "secure_device",
                    "alarm": {
                        "enabled": True,
                        "show_disarm_with_pin": True,
                        "show_open_rubise": False,
                    },
                },
            },
        }
        notifications.companion_device_security(device_id, device)
        context = {
            "incident_id": "alarm-localized",
            "sensor_name": "Entrada",
            "alarm_state": "triggered",
            "severity": "emergency",
        }
        prepared = notifications._prepare_notification_delivery(
            device_id,
            device,
            "alarm_triggered",
            context,
            storage_data=storage.data,
        )

        changed = notifications._maybe_add_actionable_payload(
            storage,
            device_id,
            device,
            "alarm_triggered",
            context,
            prepared,
            hass=hass,
        )

        self.assertTrue(changed)
        action = prepared["payload"]["data"]["actions"][0]
        self.assertTrue(action["action"].startswith(notifications.SECURE_ACTION_PREFIX))
        self.assertEqual(action["title"], "Desarmar")
        self.assertNotIn("behavior", action)

    async def test_secure_disarm_accepts_delivery_binding_without_device_alias(self):
        hass = _FakeHass()
        storage = storage_module.AlarmStorage(hass)
        device_id = "mobile_app_pixel"
        device = {
            "name": "Pixel",
            "service": "mobile_app_pixel",
            "target_type": "mobile_app",
            "enabled": True,
            "available": True,
            "lifecycle_state": "active",
            "settings": {"platform_override": "android", "language": "pt-PT"},
            "runtime": {
                "detected_platform_source": "mobile_app_device_info",
                "detected_platform_details": {"matched_device_id": "ha-pixel-device"},
            },
            "companion_security": {
                "assigned_user_id": "user-alex",
                "usage_profile": "personal",
                "secure_action_enabled": True,
                "default_policy": "secure_device",
                "pin_fallback": False,
            },
        }
        storage.data = {
            "state": "triggered",
            "users": [{"id": "user-alex", "name": "Alex", "role": "user", "enabled": True}],
            "security": {"sos": {}},
            "notifications": {
                "enabled": True,
                "devices": {device_id: device},
                "actionable": {
                    "enabled": True,
                    "default_protected_action_policy": "secure_device",
                    "confirmations": {"enabled": False},
                },
            },
        }
        security = notifications.companion_device_security(device_id, device)

        class AlarmEntity:
            _state = "triggered"
            _alarm_incident_id = "alarm-secure"
            _entry_delay_notification_id = ""

            def __init__(self):
                self.calls = []

            async def _execute_action_with_context(
                self, action, user, auth_method, source_context=None, execution_guard=None
            ):
                if execution_guard and (reason := execution_guard()):
                    return reason
                self.calls.append((action, user, auth_method, source_context))
                return None

        alarm_entity = AlarmEntity()
        hass.data["home_alarm"] = {
            "alarm_entity": alarm_entity,
        }
        # Deliberately stale HA state proves execution uses the live alarm
        # entity as the authoritative state boundary.
        hass.states.set("alarm_control_panel.home_alarm", "disarmed")
        manager = notifications.HomeAlarmNotificationManager(hass, storage)
        action_id, grant = notifications.secure_action_registry(hass).create(
            target_id=device_id,
            user_id="user-alex",
            action="disarm",
            kind="alarm_disarm_pin",
            event_type="alarm_triggered",
            incident_id="alarm-secure",
            assignment_revision=security["assignment_revision"],
            source_aliases=notifications.companion_device_source_aliases(device_id, device),
        )
        notifications.secure_action_registry(hass).set_delivery_context(
            action_id,
            callback_correlation_id="callback-secure",
        )
        event = types.SimpleNamespace(
            data={
                "action": action_id,
                "rubise_action_correlation_id": "wrong-callback",
            },
            context=types.SimpleNamespace(user_id=None),
        )

        await manager._on_mobile_notification_action(event)

        self.assertEqual(alarm_entity.calls, [])
        event.data = {
            "action": action_id,
            "rubise_target_device_id": "another-phone",
        }
        await manager._on_mobile_notification_action(event)

        self.assertEqual(alarm_entity.calls, [])
        # Android and iOS do not guarantee that arbitrary original push data
        # is echoed in every action callback. The opaque grant is already
        # bound to the current target, assignment, user, incident and state,
        # so omission is accepted while an explicit mismatch is rejected.
        event.data = {"action": action_id}
        await manager._on_mobile_notification_action(event)

        self.assertEqual(len(alarm_entity.calls), 1)
        self.assertEqual(alarm_entity.calls[0][0], "disarm")
        self.assertEqual(alarm_entity.calls[0][2], "secure_notification_action")
        self.assertEqual(alarm_entity.calls[0][3]["source"], "secure_notification_action")
        self.assertIsNotNone(grant.consumed_monotonic)

    async def test_trusted_sos_clear_accepts_delivery_binding_without_device_alias(self):
        hass = _FakeHass()
        storage = storage_module.AlarmStorage(hass)
        action_id = "RUBISE_SOS_CT_CALLBACK"
        correlation = "callback-sos"
        storage.data = {
            "security": {"sos": {}},
            "notifications": {
                "enabled": True,
                "devices": {
                    "mobile_app_pixel": {
                        "name": "Pixel",
                        "service": "mobile_app_pixel",
                        "target_type": "mobile_app",
                        "enabled": True,
                        "lifecycle_state": "active",
                    },
                },
                "actionable": {
                    "enabled": True,
                    "confirmations": {"enabled": False},
                    "runtime": {"actions": {
                        action_id: {
                            "kind": "sos_clear_trusted",
                            "event_type": "sos_triggered",
                            "target_device_id": "mobile_app_pixel",
                            "incident_id": "sos-callback",
                            "trusted_device_only": True,
                            "requires_pin": False,
                            "callback_correlation_hash": notifications.notification_delivery_digest(correlation),
                            "created_at": datetime.now(timezone.utc).isoformat(),
                            "expires_at": (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat(),
                            "used_at": None,
                        },
                    }},
                },
            },
        }
        storage.get_sos_runtime().update({
            "sos_active": True,
            "sos_incident_id": "sos-callback",
            "sos_incident_state": "active",
        })

        class AlarmEntity:
            def __init__(self):
                self.clear_calls = []

            async def _clear_sos(self, actor):
                self.clear_calls.append(actor)
                storage.get_sos_runtime()["sos_active"] = False
                return True

        alarm_entity = AlarmEntity()
        hass.data["home_alarm"] = {"alarm_entity": alarm_entity}
        manager = notifications.HomeAlarmNotificationManager(hass, storage)

        await manager._on_mobile_notification_action(types.SimpleNamespace(data={
            "action": action_id,
            "rubise_action_correlation_id": correlation,
        }))

        self.assertEqual(alarm_entity.clear_calls, ["notification_action"])
        record = storage.data["notifications"]["actionable"]["runtime"]["actions"][action_id]
        self.assertEqual(record["result"], "success")

    async def test_sos_acknowledge_accepts_delivery_binding_without_device_alias(self):
        hass = _FakeHass()
        storage = storage_module.AlarmStorage(hass)
        action_id = "RUBISE_SOS_ACK_CALLBACK"
        correlation = "callback-sos-ack"
        storage.data = {
            "security": {"sos": {}},
            "notifications": {
                "enabled": True,
                "devices": {
                    "mobile_app_pixel": {
                        "name": "Pixel",
                        "service": "mobile_app_pixel",
                        "target_type": "mobile_app",
                        "enabled": True,
                        "lifecycle_state": "active",
                    },
                },
                "actionable": {
                    "enabled": True,
                    "confirmations": {"enabled": False},
                    "runtime": {"actions": {
                        action_id: {
                            "kind": "sos_acknowledge",
                            "event_type": "sos_triggered",
                            "target_device_id": "mobile_app_pixel",
                            "incident_id": "duress-callback",
                            "requires_pin": False,
                            "callback_correlation_hash": notifications.notification_delivery_digest(correlation),
                            "created_at": datetime.now(timezone.utc).isoformat(),
                            "expires_at": (datetime.now(timezone.utc) + timedelta(minutes=10)).isoformat(),
                            "used_at": None,
                        },
                    }},
                },
            },
        }
        storage.get_sos_runtime().update({
            "sos_active": True,
            "sos_incident_id": "duress-callback",
            "sos_incident_state": "active",
            "sos_profile": "duress",
        })

        class AlarmEntity:
            def __init__(self):
                self.acknowledge_calls = []

            async def _acknowledge_sos(self, actor):
                self.acknowledge_calls.append(actor)
                storage.get_sos_runtime()["sos_incident_state"] = "acknowledged"
                return True

        alarm_entity = AlarmEntity()
        hass.data["home_alarm"] = {"alarm_entity": alarm_entity}
        manager = notifications.HomeAlarmNotificationManager(hass, storage)

        await manager._on_mobile_notification_action(types.SimpleNamespace(data={
            "action": action_id,
            "rubise_action_correlation_id": correlation,
        }))

        self.assertEqual(alarm_entity.acknowledge_calls, ["notification_action"])
        record = storage.data["notifications"]["actionable"]["runtime"]["actions"][action_id]
        self.assertEqual(record["result"], "success")

    async def test_sos_pin_action_remains_independent_of_callback_binding(self):
        hass = _FakeHass()
        storage = storage_module.AlarmStorage(hass)
        action_id = "RUBISE_SOS_AP_CALLBACK"
        storage.data = {
            "security": {"sos": {}},
            "notifications": {
                "enabled": True,
                "devices": {
                    "mobile_app_pixel": {
                        "name": "Pixel",
                        "service": "mobile_app_pixel",
                        "target_type": "mobile_app",
                        "enabled": True,
                        "lifecycle_state": "active",
                    },
                },
                "actionable": {
                    "enabled": True,
                    "confirmations": {"enabled": False},
                    "runtime": {"actions": {
                        action_id: {
                            "kind": "sos_acknowledge_pin",
                            "event_type": "sos_triggered",
                            "target_device_id": "mobile_app_pixel",
                            "incident_id": "sos-pin-callback",
                            "requires_pin": True,
                            "requires_admin_pin": True,
                            "durable_pin_action": True,
                            "created_at": datetime.now(timezone.utc).isoformat(),
                            "expires_at": None,
                            "used_at": None,
                        },
                    }},
                },
            },
        }
        storage.get_sos_runtime().update({
            "sos_active": True,
            "sos_incident_id": "sos-pin-callback",
            "sos_incident_state": "active",
        })
        storage.find_authorized_admin_by_pin = lambda pin: (
            {"id": "admin", "name": "Admin", "role": "admin", "enabled": True}
            if pin == "123456"
            else None
        )

        class AlarmEntity:
            def __init__(self):
                self.acknowledge_calls = []

            async def _acknowledge_sos(self, actor):
                self.acknowledge_calls.append(actor)
                return True

        alarm_entity = AlarmEntity()
        hass.data["home_alarm"] = {"alarm_entity": alarm_entity}
        manager = notifications.HomeAlarmNotificationManager(hass, storage)

        await manager._on_mobile_notification_action(types.SimpleNamespace(data={
            "action": action_id,
            "reply_text": "123456",
        }))

        self.assertEqual(alarm_entity.acknowledge_calls, ["Admin"])
        record = storage.data["notifications"]["actionable"]["runtime"]["actions"][action_id]
        self.assertEqual(record["result"], "success")

    async def test_sos_pin_action_guesses_are_counted_and_locked_out(self):
        """Audit C7: the SOS PIN buttons share the keypad lockout."""
        hass = _FakeHass()
        storage = storage_module.AlarmStorage(hass)
        action_id = "RUBISE_SOS_AP_GUESS"
        storage.data = {
            "security": {"sos": {}},
            "notifications": {
                "enabled": True,
                "devices": {"mobile_app_pixel": {
                    "name": "Pixel", "service": "mobile_app_pixel", "target_type": "mobile_app",
                    "enabled": True, "lifecycle_state": "active",
                }},
                "actionable": {
                    "enabled": True,
                    "confirmations": {"enabled": False},
                    "runtime": {"actions": {action_id: {
                        "kind": "sos_acknowledge_pin",
                        "event_type": "sos_triggered",
                        "target_device_id": "mobile_app_pixel",
                        "incident_id": "sos-guess",
                        "requires_pin": True,
                        "requires_admin_pin": True,
                        "durable_pin_action": True,
                        "created_at": datetime.now(timezone.utc).isoformat(),
                        "expires_at": None,
                        "used_at": None,
                    }}},
                },
            },
        }
        storage.get_sos_runtime().update({
            "sos_active": True, "sos_incident_id": "sos-guess", "sos_incident_state": "active",
        })
        storage.find_authorized_admin_by_pin = lambda pin: (
            {"id": "admin", "name": "Admin", "role": "admin", "enabled": True}
            if pin == "123456" else None
        )
        storage.find_sos_incident_control_by_pin = lambda *_args, **_kwargs: None

        class AlarmEntity:
            def __init__(self):
                self.acknowledge_calls = []

            async def _acknowledge_sos(self, actor):
                self.acknowledge_calls.append(actor)
                return True

        alarm_entity = AlarmEntity()
        hass.data["home_alarm"] = {"alarm_entity": alarm_entity}
        manager = notifications.HomeAlarmNotificationManager(hass, storage)

        async def press(pin):
            await manager._on_mobile_notification_action(types.SimpleNamespace(data={
                "action": action_id, "reply_text": pin,
            }))
            return storage.data["notifications"]["actionable"]["runtime"]["actions"][action_id]

        for _ in range(5):
            await press("000000")
        self.assertTrue(storage.get_lockout_state()["locked"])
        for _ in range(storage_module.PIN_LOCKOUT_OVERRIDE_MAX_MISSES):
            record = await press("000000")
            self.assertEqual(record["result_reason"], "pin_locked")
        record = await press("123456")
        self.assertEqual(record["result_reason"], "pin_locked")
        self.assertEqual(alarm_entity.acknowledge_calls, [])

    async def test_still_triggered_reminder_uses_alarm_rule_targets_when_rule_missing(self):
        hass = _FakeHass()
        storage = self._storage()

        targets = await notifications.async_send_notification(
            hass,
            storage,
            "alarm_still_triggered_reminder",
            {
                "sensor_name": "Hall Motion",
                "alarm_state": "triggered",
                "severity": "critical",
                "duration": 600,
                "is_reminder": True,
            },
        )

        self.assertEqual(targets, {"mobile_app_pixel"})
        self.assertEqual(len(hass.services.calls), 1)
        self.assertEqual(
            hass.services.calls[0]["payload"]["title"],
            "Alarm still triggered",
        )
        self.assertIn(
            "triggered for",
            hass.services.calls[0]["payload"]["message"],
        )
        self.assertIn(
            "Latest sensor: Hall Motion",
            hass.services.calls[0]["payload"]["message"],
        )
        actionable_payload_data = hass.services.calls[0]["payload"]["data"]
        self.assertNotEqual(actionable_payload_data.get("channel"), "alarm_stream")
        self.assertIn("actions", actionable_payload_data)

    def test_silence_results_have_their_own_confirmation(self):
        manager = notifications.HomeAlarmNotificationManager(_FakeHass(), self._storage())
        for kind in ("alarm_silence_pin", "alarm_reminder_silence_pin"):
            self.assertEqual("alarm_action_silence_accepted",
                             manager._notification_action_event_type(kind, "success", None))
            self.assertEqual("alarm_action_silence_rejected",
                             manager._notification_action_event_type(kind, "failure", "invalid_pin"))
        from notification_i18n import _NOTIFICATION_MESSAGE_OVERRIDES
        for locale, events in _NOTIFICATION_MESSAGE_OVERRIDES.items():
            for event in ("alarm_action_silence_accepted", "alarm_action_silence_rejected"):
                self.assertTrue(events[event]["title"], msg=(locale, event))

    async def test_action_result_confirmation_targets_acting_device_only(self):
        hass = _FakeHass()
        storage = self._storage()
        storage.data["notifications"]["devices"]["mobile_app_tablet"] = {
            "name": "Tablet",
            "service": "mobile_app_tablet",
            "target_type": "mobile_app",
            "enabled": True,
            "settings": {"platform_override": "android"},
        }
        action_id = "RUBISE_ADP_TEST"
        storage.data["notifications"]["actionable"].setdefault("runtime", {"actions": {}})
        storage.data["notifications"]["actionable"]["runtime"]["actions"] = {
            action_id: {
                "kind": "alarm_disarm_pin",
                "event_type": "alarm_triggered",
                "target_device_id": "mobile_app_pixel",
                "created_at": "2026-06-05T12:00:00+00:00",
            }
        }
        manager = notifications.HomeAlarmNotificationManager(hass, storage)

        await manager._mark_and_confirm_notification_action(action_id, "success", used=True)
        # The confirmation is sent after the reply, as separate work.
        for _ in range(50):
            if hass.services.calls:
                break
            await asyncio.sleep(0)

        self.assertEqual(len(hass.services.calls), 1)
        self.assertEqual(hass.services.calls[0]["service"], "mobile_app_pixel")
        self.assertIn("Disarm accepted", hass.services.calls[0]["payload"]["title"])
        self.assertNotIn("actions", hass.services.calls[0]["payload"].get("data", {}))
        self.assertEqual(
            storage.data["notifications"]["actionable"]["runtime"]["actions"][action_id]["result"],
            "success",
        )


def _load_escalation_module():
    package_name = "_home_alarm_sos_refinement_test"
    module_name = f"{package_name}.escalation_manager"
    existing = sys.modules.get(module_name)
    if existing is not None:
        return existing
    spec = importlib.util.spec_from_file_location(
        module_name,
        ROOT / "escalation_manager.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[module_name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


class _RepeatHass(_FakeHass):
    def async_create_task(self, coro, *_args, **_kwargs):
        return asyncio.get_running_loop().create_task(coro)


class EscalationDispatcherResidualTests(unittest.IsolatedAsyncioTestCase):
    def _storage(self):
        storage = ActionableNotificationSendTests()._storage()

        async def save(**_kwargs):
            return None

        storage.save = save
        pixel = storage.data["notifications"]["devices"]["mobile_app_pixel"]
        pixel["escalation"] = {
            "enabled": True,
            "interval_seconds": 10,
            "max_repeats": 3,
        }
        storage.data["state"] = "triggered"
        storage.data["trigger_runtime"] = {"incident_id": "inc-1"}
        return storage

    def _manager(self, storage, hass=None):
        hass = hass or _RepeatHass()
        return notifications.HomeAlarmNotificationManager(hass, storage), hass

    async def _run_loop_until_disarmed(self, manager, storage, device_id="mobile_app_pixel"):
        original_sleep = notifications.asyncio.sleep
        observed = {"sleeps": 0, "record": None}

        async def fast_sleep(_delay):
            observed["sleeps"] += 1
            if observed["sleeps"] >= 2:
                observed["record"] = copy.deepcopy(
                    manager._device_escalation_runtime().get(device_id)
                )
                storage.data["state"] = "disarmed"
            return None

        notifications.asyncio.sleep = fast_sleep
        try:
            task = manager._escalation_tasks[device_id]
            await task
        finally:
            notifications.asyncio.sleep = original_sleep
        return observed

    async def test_real_dispatcher_failure_does_not_count_a_device_repeat(self):
        storage = self._storage()
        manager, hass = self._manager(storage)

        async def fail_call(*_args, **_kwargs):
            raise RuntimeError("notification transport unavailable")

        hass.services.async_call = fail_call
        context = {"incident_id": "inc-1", "alarm_incident_id": "inc-1"}
        manager._seed_device_escalation_record(
            "mobile_app_pixel",
            "alarm_triggered",
            context,
            "inc-1",
            storage.data["notifications"]["devices"]["mobile_app_pixel"]["escalation"],
        )
        manager._device_escalation_runtime()["mobile_app_pixel"]["next_at"] = (
            "2000-01-01T00:00:00+00:00"
        )
        manager._launch_device_escalation(
            "mobile_app_pixel", "alarm_triggered", context, "inc-1",
        )
        observed = await self._run_loop_until_disarmed(manager, storage)
        self.assertEqual(observed["record"]["count"], 0)
        self.assertIn("mobile_app_pixel", observed["record"]["pending_ids"])

    async def test_real_dispatcher_empty_result_does_not_count_a_device_repeat(self):
        storage = self._storage()
        storage.data["notifications"]["enabled"] = False
        manager, _hass = self._manager(storage)
        context = {"incident_id": "inc-1", "alarm_incident_id": "inc-1"}
        manager._seed_device_escalation_record(
            "mobile_app_pixel",
            "alarm_triggered",
            context,
            "inc-1",
            storage.data["notifications"]["devices"]["mobile_app_pixel"]["escalation"],
        )
        manager._device_escalation_runtime()["mobile_app_pixel"]["next_at"] = (
            "2000-01-01T00:00:00+00:00"
        )
        manager._launch_device_escalation(
            "mobile_app_pixel", "alarm_triggered", context, "inc-1",
        )
        observed = await self._run_loop_until_disarmed(manager, storage)
        self.assertEqual(observed["record"]["count"], 0)
        self.assertIn("mobile_app_pixel", observed["record"]["pending_ids"])

    async def test_missing_alarm_entity_does_not_stop_a_device_repeat(self):
        storage = self._storage()
        manager, hass = self._manager(storage)
        self.assertIsNone(hass.states.get("alarm_control_panel.home_alarm"))
        context = {"incident_id": "inc-1", "alarm_incident_id": "inc-1"}
        manager._seed_device_escalation_record(
            "mobile_app_pixel",
            "alarm_triggered",
            context,
            "inc-1",
            storage.data["notifications"]["devices"]["mobile_app_pixel"]["escalation"],
        )
        manager._device_escalation_runtime()["mobile_app_pixel"]["next_at"] = (
            "2000-01-01T00:00:00+00:00"
        )
        manager._launch_device_escalation(
            "mobile_app_pixel", "alarm_triggered", context, "inc-1",
        )
        observed = await self._run_loop_until_disarmed(manager, storage)
        self.assertEqual(observed["record"]["count"], 1)
        self.assertEqual(len(hass.services.calls), 1)

    async def test_present_disarmed_entity_stops_before_a_repeat(self):
        storage = self._storage()
        hass = _RepeatHass()
        hass.states.set("alarm_control_panel.home_alarm", "disarmed")
        manager, hass = self._manager(storage, hass)
        context = {"incident_id": "inc-1", "alarm_incident_id": "inc-1"}
        manager._launch_device_escalation(
            "mobile_app_pixel", "alarm_triggered", context, "inc-1",
        )
        observed = await self._run_loop_until_disarmed(manager, storage)
        self.assertEqual(hass.services.calls, [])
        self.assertIsNone(observed["record"])

    async def test_restart_resumes_a_device_repeat_for_the_open_incident(self):
        storage = self._storage()
        storage.data["notifications"]["runtime"] = {
            "device_escalations": {
                "mobile_app_pixel": {
                    "incident_id": "inc-1",
                    "event_type": "alarm_triggered",
                    "context": {
                        "incident_id": "inc-1",
                        "alarm_incident_id": "inc-1",
                    },
                    "count": 1,
                    "pending_ids": [],
                    "next_at": "2000-01-01T00:00:00+00:00",
                }
            }
        }
        manager, hass = self._manager(storage)
        await manager._restore_device_escalations()
        observed = await self._run_loop_until_disarmed(manager, storage)
        self.assertEqual(observed["record"]["count"], 2)
        self.assertEqual(len(hass.services.calls), 1)

    async def test_mirror_that_already_succeeded_is_not_sent_again(self):
        storage = self._storage()
        storage.data["notifications"]["devices"]["panel_mirror"] = {
            "name": "Panel mirror",
            "target_type": "event_output",
            "event_output_mode": "notification_mirror",
            "event_type": "rubise_panel_mirror",
            "enabled": True,
            "available": True,
            "settings": {},
        }
        hass = _FakeHass()
        fired = []

        def async_fire(event_type, data=None, **_kwargs):
            fired.append(event_type)
            if event_type == "rubise_panel_mirror":
                raise RuntimeError("mirror transport down")

        hass.bus.async_fire = async_fire
        escalation = _load_escalation_module()
        manager = escalation.EscalationManager(hass, storage)
        cfg = {
            "enabled": True,
            "severity": "emergency",
            "delay_seconds": 60,
            "fire_event": False,
            "targets": {"groups": [], "devices": ["mobile_app_pixel"]},
        }
        context = {"incident_id": "alarm-1"}
        with self.assertRaises(escalation.EscalationDeliveryIncomplete) as caught:
            await manager._send_notification("alarm", cfg, context, repeat_index=1)
        self.assertIn("mobile_app_pixel", caught.exception.delivered)
        self.assertNotIn("panel_mirror", caught.exception.delivered)
        phone_calls = len(hass.services.calls)
        self.assertGreaterEqual(phone_calls, 1)

        with self.assertRaises(escalation.EscalationDeliveryIncomplete):
            await manager._send_notification("alarm", cfg, context, repeat_index=1)
        self.assertEqual(len(hass.services.calls), phone_calls)
        self.assertIn("rubise_panel_mirror", fired)

    async def test_empty_dispatcher_result_does_not_complete_incident_escalation(self):
        storage = self._storage()
        storage.data["notifications"]["enabled"] = False
        storage.data["escalation"] = {
            "alarm": {
                "enabled": True,
                "delay_seconds": 60,
                "repeat_enabled": False,
                "fire_event": False,
                "targets": {"groups": [], "devices": ["mobile_app_pixel"]},
            },
            "runtime": {
                "active_alarm_escalations": {
                    "alarm:test": {
                        "next_at": "2000-01-01T00:00:00+00:00",
                        "payload": {"incident_id": "alarm-1"},
                        "repeat_index": 0,
                    }
                },
                "active_sos_escalations": {},
                "history": [],
            },
        }
        escalation = _load_escalation_module()
        manager = escalation.EscalationManager(_FakeHass(), storage)
        seen = {}
        original_sleep = escalation.asyncio.sleep

        async def stop_after_failure(_delay):
            seen["state"] = manager._active_records("alarm")["alarm:test"]["state"]
            raise asyncio.CancelledError()

        escalation.asyncio.sleep = stop_after_failure
        try:
            with self.assertRaises(asyncio.CancelledError):
                await manager._run("alarm", "alarm:test")
        finally:
            escalation.asyncio.sleep = original_sleep
        self.assertEqual(seen["state"], "retry_wait")
        self.assertIsNotNone(
            manager._active_records("alarm")["alarm:test"].get("next_at")
        )



class DisarmUnlockRequirementTests(unittest.TestCase):
    def _actions(self, platform):
        payload = {"data": {"actions": [
            {"action": "RUBISE_SEC_disarm", "title": "Disarm", "rubise_semantic_kind": "disarm",
             "rubise_authorization": "always_authenticate", "authenticationRequired": True},
            {"action": "RUBISE_ADP_pin", "title": "Disarm with PIN", "rubise_semantic_kind": "disarm",
             "rubise_authorization": "shared_pin", "behavior": "textInput"},
            {"action": "RUBISE_SEC_ack", "title": "Acknowledge", "rubise_semantic_kind": "sos_acknowledge",
             "rubise_authorization": "always_authenticate", "authenticationRequired": True},
        ]}}
        notifications._sanitize_actionable_mobile_payload(payload, platform)
        return {action["action"]: action for action in payload["data"]["actions"]}

    def test_unknown_platform_never_gets_an_unprotected_disarm_button(self):
        actions = self._actions("unknown")
        self.assertNotIn("RUBISE_SEC_disarm", actions)
        # A PIN button carries its own check; other actions stay.
        self.assertIn("RUBISE_ADP_pin", actions)
        self.assertIn("RUBISE_SEC_ack", actions)

    def test_known_platforms_keep_disarm_with_unlock_required(self):
        self.assertEqual("true", self._actions("android")["RUBISE_SEC_disarm"]["authenticationRequired"])
        self.assertIs(True, self._actions("ios")["RUBISE_SEC_disarm"]["authenticationRequired"])

class NativeIncidentResolveTests(unittest.IsolatedAsyncioTestCase):
    async def test_native_delivery_keeps_its_identity_when_receipts_are_off(self):
        submitted = []

        class Bridge:
            def handles(self, _target):
                return True

            def submit(self, _target, payload):
                submitted.append(payload["data"]["rubise_native_envelope"])
                return {"accepted": True}

        storage = ActionableNotificationSendTests()._storage()
        notif = storage.data["notifications"]
        notif["receipts"] = {"policy": "disabled"}
        notif["devices"] = {"rubise_phone": {
            "name": "Phone", "service": "mobile_app_phone", "target_type": notifications.TARGET_RUBISE_NATIVE_APP,
            "enabled": True, "mobile_app_app_id": "eu.rubise.homealarm", "rubise_profile_id": "profile",
            "rubise_mobile_device_id": "device", "rubise_mobile_status": "active",
            "rubise_assigned_user_id": "user", "mobile_app_webhook_id": "webhook",
            "settings": {"notification_mode": "vibrate"},
        }}
        hass = _FakeHass()
        hass.data = {"home_alarm": {"mobile_protocol_manager": types.SimpleNamespace(_native_delivery_bridge=Bridge())}}
        delivered = await notifications.async_send_notification(
            hass, storage, "alarm_armed", {"mode": "Away"}, target_device_id="rubise_phone")
        self.assertEqual({"rubise_phone"}, delivered)
        self.assertTrue(submitted[0]["delivery_id"])
        record = notif["history"]["records"][-1]
        self.assertFalse(record.get("receipt_requested"))

    async def test_ended_incident_is_resolved_on_every_rubise_phone(self):
        submitted = []

        class Bridge:
            def handles(self, _target):
                return True

            def submit(self, target, payload):
                submitted.append((target["rubise_profile_id"], payload["data"]["rubise_native_envelope"]))
                return {"accepted": True}

        native = notifications.TARGET_RUBISE_NATIVE_APP
        storage = types.SimpleNamespace(data={"notifications": {"devices": {
            "phone-a": {"target_type": native, "enabled": True, "rubise_profile_id": "a"},
            "phone-b": {"target_type": native, "enabled": False, "rubise_profile_id": "b"},
            "companion": {"target_type": "mobile_app", "enabled": True, "service": "mobile_app_x"},
        }}})
        hass = types.SimpleNamespace(data={"home_alarm": {
            "mobile_protocol_manager": types.SimpleNamespace(_native_delivery_bridge=Bridge())}})
        sent = await notifications.async_resolve_native_incident(hass, storage, kind="alarm", incident_id="inc-9")
        self.assertEqual(1, sent)
        self.assertEqual("a", submitted[0][0])
        self.assertEqual("rubise_incident_alarm_inc-9", submitted[0][1]["replacement_id"])
        self.assertTrue(submitted[0][1]["resolve"])
        self.assertEqual(0, await notifications.async_resolve_native_incident(
            hass, storage, kind="alarm", incident_id=""))
        self.assertEqual(0, await notifications.async_resolve_native_incident(
            types.SimpleNamespace(data={}), storage, kind="sos", incident_id="inc-9"))

class EventTypeModeTests(unittest.TestCase):
    """A phone set to Vibrate must not ring for an alarm via a hidden urgency table."""

    SETTINGS = {
        "notification_mode": "vibrate",
        "severity_modes": {"info": "silent", "warning": "vibrate",
                           "critical": "sound", "emergency": "sound"},
    }

    def mode(self, event, settings=None, **ctx):
        return notifications._resolve_effective_mode(
            settings or self.SETTINGS, event_type=event, context=ctx)

    def test_alarm_follows_default_mode_not_urgency(self):
        self.assertEqual("vibrate", self.mode("alarm_triggered", severity="emergency"))
        self.assertEqual("vibrate", self.mode("entry_delay_started", severity="critical"))

    def test_chosen_type_mode_wins(self):
        settings = {**self.SETTINGS, "event_modes": {"alarm_triggered": "sound", "alarm_armed": "silent"}}
        self.assertEqual("sound", self.mode("alarm_triggered", settings, severity="emergency"))
        self.assertEqual("silent", self.mode("alarm_armed", settings))

    def test_actionable_variants_follow_the_same_settings(self):
        """Households with notification actions deliver the *_actionable variant."""
        settings = {**self.SETTINGS, "event_modes": {"alarm_triggered": "sound"}}
        self.assertEqual("sound", self.mode("alarm_triggered_actionable", settings, severity="critical"))
        self.assertEqual("vibrate", self.mode("alarm_triggered_actionable", severity="emergency"))
        self.assertEqual("vibrate", self.mode("entry_delay_started_actionable", severity="critical"))

    def test_sos_and_sensor_alert_rules_keep_urgency_routing(self):
        self.assertEqual("sound", self.mode("sos_triggered", severity="emergency"))
        self.assertEqual("sound", self.mode("sensor_alert", severity="critical"))

    def test_a_silent_phone_stays_silent_for_security_notices(self):
        # The phone's own choice wins; there is no server-side minimum.
        settings = {**self.SETTINGS, "notification_mode": "silent"}
        self.assertEqual("silent", self.mode("failed_pin", settings))


if __name__ == "__main__":
    unittest.main()
