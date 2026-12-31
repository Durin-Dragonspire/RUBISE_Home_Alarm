from __future__ import annotations

import asyncio
import importlib.util
import json
import pathlib
import re
import sys
import types
import unittest

ROOT = (pathlib.Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_home_alarm_system_health_test"


def _load_modules():
    package = types.ModuleType(PACKAGE)
    package.__path__ = [str(ROOT)]
    sys.modules[PACKAGE] = package
    loaded = {}
    for name in (
        "const", "sensor_states", "mqtt_diagnostics", "open_sensors", "zone_membership",
        "notification_device_lifecycle", "notification_targets", "system_health",
    ):
        spec = importlib.util.spec_from_file_location(f"{PACKAGE}.{name}", ROOT / f"{name}.py")
        module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        loaded[name] = module
    return loaded["system_health"]


HEALTH = _load_modules()


def _load_diagnostics():
    spec = importlib.util.spec_from_file_location(f"{PACKAGE}.diagnostics", ROOT / "diagnostics.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


DIAGNOSTICS = _load_diagnostics()


class _Bus:
    def __init__(self):
        self.events = []
        self.listeners = {}

    def async_fire(self, event_type, payload):
        self.events.append((event_type, payload))
        for callback in tuple(self.listeners.get(event_type, ())):
            callback(types.SimpleNamespace(data=payload))

    def async_listen(self, event_type, callback):
        self.listeners.setdefault(event_type, []).append(callback)

        def remove():
            self.listeners.get(event_type, []).remove(callback)

        return remove


class _States:
    def __init__(self, values=None):
        self.values = values or {}

    def get(self, entity_id):
        value = self.values.get(entity_id)
        return None if value is None else types.SimpleNamespace(state=value)


class _Hass:
    def __init__(self, states=None):
        self.data = {"home_alarm": {}}
        self.bus = _Bus()
        self.states = _States(states)


class _Storage:
    def __init__(self, data=None, health=None):
        self.data = data or {}
        self._health = health or {}

    def storage_write_health(self):
        return dict(self._health)


class SystemHealthEligibilityTests(unittest.TestCase):
    def test_rf_outage_and_growing_backlog_stay_visible_until_recovered(self):
        for failures in (1, 5, 50):
            storage = _Storage(health={"rf_learning": {
                "consecutive_commit_failures": failures,
                "pending_mutation_count": 100 * failures,
                "pending_mutation_estimated_bytes": 9 * 1024 * 1024}})
            result = HEALTH.StorageHealthProvider().get_health(
                HEALTH.HealthContext(_Hass(), storage, {}, {}, "now"))
            self.assertEqual(result["state"], "degraded")
            self.assertTrue(result["issues"])
        recovered = HEALTH.StorageHealthProvider().get_health(
            HEALTH.HealthContext(_Hass(), _Storage(health={"rf_learning": {"consecutive_commit_failures": 0}}), {}, {}, "now"))
        self.assertEqual(recovered["state"], "healthy")

    def test_capacity_and_large_pending_backlogs_warn_without_write_failures(self):
        for health in ({"capacity": {"available": True, "warning": True}},
                       {"capacity": {"available": False}},
                       {"pending_mutation_estimated_bytes": 9 * 1024 * 1024}):
            result = HEALTH.StorageHealthProvider().get_health(
                HEALTH.HealthContext(_Hass(), _Storage(health=health), {}, {}, "now"))
            self.assertEqual(result["state"], "degraded")
            self.assertTrue(result["issues"])
            self.assertNotIn("storage:write_failure", [issue["issue_id"] for issue in result["issues"]])

    def test_registry_refresh_samples_capacity_before_computing_storage_health(self):
        storage = _Storage()
        calls = []

        async def sample():
            calls.append("sample")
            storage._health["capacity"] = {"available": True, "warning": True}

        storage.async_storage_capacity = sample
        registry = HEALTH.SystemHealthRegistry(_Hass(), [HEALTH.StorageHealthProvider()])
        result = asyncio.run(registry.async_refresh(storage))
        self.assertEqual(calls, ["sample"])
        self.assertEqual(result["all_providers"][0]["state"], "degraded")

    def test_storage_pending_age_warns_only_beyond_interval_threshold(self):
        for interval, age, expected in [(10, 60, "healthy"), (10, 61, "degraded"),
                                        (60, 179, "healthy"), (60, 181, "degraded")]:
            storage = _Storage(health={"history_save_pending": True,
                "history_flush_interval_seconds": interval, "oldest_unsaved_history_seconds": age})
            result = HEALTH.StorageHealthProvider().get_health(
                HEALTH.HealthContext(_Hass(), storage, {}, {}, "now"))
            self.assertEqual(result["state"], expected)

    @staticmethod
    def _sensor(*bindings, **extra):
        return {"enabled": True, "sensor_type": "door", "bindings": list(bindings), **extra}

    @staticmethod
    def _entity(entity_id):
        return {"kind": "ha_entity_state", "config": {"entity_id": entity_id}}

    def test_sensors_bound_to_offline_entities_are_reported(self):
        data = {"sensor_manager": {"sensors": {
            "front": self._sensor(self._entity("binary_sensor.front")),
            "back": self._sensor(self._entity("binary_sensor.back")),
            "gone": self._sensor(self._entity("binary_sensor.gone")),
            "off": self._sensor(self._entity("binary_sensor.front"), enabled=False),
            # Still heard through its second entity.
            "twice": self._sensor(self._entity("binary_sensor.front"), self._entity("binary_sensor.back")),
        }}}
        hass = _Hass({"binary_sensor.front": "unavailable", "binary_sensor.back": "off"})
        provider = HEALTH.SensorsHealthProvider()
        context = HEALTH.HealthContext(hass, _Storage(data), data, {}, "now")
        result = provider.get_health(context)
        self.assertEqual(result["summary_args"], {"enabled": 4, "unavailable": 2})
        self.assertEqual(result["state"], "degraded")
        self.assertEqual(
            provider.watched_entity_ids(context),
            {"binary_sensor.front", "binary_sensor.back", "binary_sensor.gone"},
        )
        # Entities appear one by one during startup.
        hass.is_running = False
        self.assertEqual(provider.get_health(context)["summary_args"]["unavailable"], 1)

    def test_mqtt_sensor_reported_offline_by_its_device_is_unavailable(self):
        binding = {"kind": "mqtt_state", "config": {"topic": "home/door"}}
        data = {"sensor_manager": {"sensors": {"door": self._sensor(binding)}}}
        hass = _Hass()
        health = {"has_availability": True, "online": False}
        hass.data["home_alarm"]["mqtt_manager"] = types.SimpleNamespace(
            binding_health=lambda sensor_id, sensor, item: health)
        context = HEALTH.HealthContext(hass, _Storage(data), data, {}, "now")
        provider = HEALTH.SensorsHealthProvider()
        self.assertEqual(provider.get_health(context)["summary_args"]["unavailable"], 1)
        for online in (True, None):
            health["online"] = online
            self.assertEqual(provider.get_health(context)["summary_args"]["unavailable"], 0)

    def test_protected_sensors_counts_only_sensors_a_mode_watches(self):
        data = {
            "modes": {
                "armed_home": {"enabled": True, "zones": {"entrance": True, "interior": False, "_unassigned": False}},
                "armed_away": {"enabled": False, "zones": {"interior": True}},
            },
            "zones": {
                "entrance": {"sensors": ["front"]},
                "interior": {"sensors": ["hall"]},
                "__alert_only__": {"sensors": ["smoke"]},
            },
            "sensor_manager": {"sensors": {
                sid: self._sensor(sensor_type=kind)
                for sid, kind in (("front", "door"), ("hall", "pir"), ("smoke", "smoke"), ("loose", "door"))
            }},
        }
        metrics = lambda result: {item["key"]: item["value"] for item in result["metrics"]}
        provider = HEALTH.ProtectionHealthProvider()
        unassigned = sys.modules[f"{PACKAGE}.const"].UNASSIGNED_ZONE
        data["modes"]["armed_home"]["zones"][unassigned] = False
        result = provider.get_health(HEALTH.HealthContext(_Hass(), _Storage(data), data, {}, "now"))
        self.assertEqual(metrics(result), {"enabled_modes": 1, "protected_sensors": 1, "zones": 2})
        self.assertEqual(result["issues"], [])

        data["modes"]["armed_home"]["zones"]["entrance"] = False
        result = provider.get_health(HEALTH.HealthContext(_Hass(), _Storage(data), data, {}, "now"))
        self.assertEqual(metrics(result)["protected_sensors"], 0)
        self.assertEqual([item["issue_id"] for item in result["issues"]], ["protection:no_protecting_sensors"])

    def test_only_current_enabled_configured_targets_are_eligible(self):
        eligible = HEALTH.notification_target_health_eligibility
        self.assertEqual(eligible("ok", {"enabled": True, "lifecycle_state": "active"}), (True, "eligible"))
        self.assertEqual(eligible("off", {"enabled": False, "lifecycle_state": "active"})[1], "disabled")
        self.assertEqual(eligible("removed", {"enabled": False, "lifecycle_state": "excluded"})[1], "excluded")
        self.assertEqual(eligible("candidate", {"enabled": True, "discovered_only": True})[1], "discovered_only")
        self.assertEqual(eligible("old", {"enabled": True, "superseded_by": "new"})[1], "superseded")

    def test_unknown_generic_notify_availability_is_not_a_warning(self):
        provider = HEALTH.NotificationsHealthProvider()
        context = HEALTH.HealthContext(
            _Hass(),
            _Storage(),
            {"notifications": {"enabled": True, "devices": {
                "manual": {"enabled": True, "target_type": "legacy_notify_service", "service": "notify.example"}
            }}},
            {},
            "2026-08-01T00:00:00+00:00",
        )
        result = provider.get_health(context)
        self.assertEqual(result["state"], "informational")
        self.assertEqual(result["issues"], [])
        self.assertEqual(dict((m["key"], m["value"]) for m in result["metrics"])["unknown"], 1)

    def test_removed_and_disabled_targets_do_not_create_unavailable_health(self):
        provider = HEALTH.NotificationsHealthProvider()
        data = {"notifications": {"enabled": True, "devices": {
            "removed": {"enabled": False, "lifecycle_state": "excluded", "available": False},
            "disabled": {"enabled": False, "lifecycle_state": "active", "available": False},
            "ready": {"enabled": True, "target_type": "event_output", "event_type": "home_alarm_test"},
        }}}
        result = provider.get_health(HEALTH.HealthContext(_Hass(), _Storage(), data, {}, "now"))
        self.assertEqual(result["state"], "healthy")
        self.assertEqual(result["issues"], [])
        metrics = {item["key"]: item["value"] for item in result["metrics"]}
        self.assertEqual(metrics["enabled"], 1)
        self.assertEqual(metrics["reachable"], 1)

    def test_seeded_notification_defaults_need_no_targets(self):
        data = {"notifications": {
            "enabled": True, "groups": {"all": [], "security_admin": []},
            "rules": {"alarm_triggered": {
                "enabled": True, "target": {"groups": ["all"], "devices": []},
            }},
            "devices": {"discovered": {"enabled": False, "auto_discovered": True}},
        }}
        context = HEALTH.HealthContext(_Hass(), _Storage(data), data, {}, "now")
        result = HEALTH.NotificationsHealthProvider().get_health(context)
        self.assertEqual(result["state"], "not_configured")
        self.assertEqual(result["issues"], [])

    def test_turned_off_notifications_do_not_warn_about_saved_targets(self):
        data = {"notifications": {"enabled": False, "devices": {
            "browser": {"enabled": True, "lifecycle_status": "registration_removed"},
        }}}
        context = HEALTH.HealthContext(_Hass(), _Storage(data), data, {}, "now")
        result = HEALTH.NotificationsHealthProvider().get_health(context)
        self.assertEqual(result["state"], "disabled")
        # One warning that nobody is told anything; none about each target.
        self.assertEqual([issue["issue_id"] for issue in result["issues"]], ["notifications:disabled"])

    def test_only_enabled_sensor_alerts_need_dependency_repair(self):
        for master, feature, rule, expected in (
            (False, True, True, False),
            (True, False, True, False),
            (True, True, False, False),
            (True, True, True, True),
        ):
            with self.subTest(master=master, feature=feature, rule=rule):
                data = {"notifications": {"enabled": master, "sensor_alerts": {
                    "enabled": feature, "rules": [
                        {"enabled": rule, "dependency_suspension": {"requires_manual_retarget": True}},
                    ],
                }}}
                context = HEALTH.HealthContext(_Hass(), _Storage(data), data, {}, "now")
                result = HEALTH.SensorAlertsHealthProvider().get_health(context)
                self.assertEqual(bool(result["issues"]), expected)

    def test_a_rule_with_nobody_to_tell_does_not_blame_a_removed_phone(self):
        for suspension, description in (
            ({"missing_target_ids": [], "missing_sensor_ids": []}, "sensorAlertsNoPhone"),
            ({"missing_target_ids": ["phone"]}, "sensorAlertsSuspended"),
            ({"missing_sensor_ids": ["leak"]}, "sensorAlertsSuspended"),
        ):
            with self.subTest(suspension=suspension):
                data = {"notifications": {"enabled": True, "sensor_alerts": {
                    "enabled": True, "rules": [{"dependency_suspension": suspension}]}}}
                context = HEALTH.HealthContext(_Hass(), _Storage(data), data, {}, "now")
                issue = HEALTH.SensorAlertsHealthProvider().get_health(context)["issues"][0]
                self.assertIn(f"overview.registry.issues.{description}.description", str(issue))

    def test_camera_health_only_tracks_enabled_managed_detection_inputs(self):
        provider = HEALTH.CamerasHealthProvider()
        data = {
            "camera_registry": {"cameras": {
                "front": {"lifecycle": "managed", "channels": {
                    "person": {"source_ref": "binary_sensor.front_person", "destination": "alarm_sensor", "sensor_id": "person"},
                    "motion": {"source_ref": "binary_sensor.front_motion", "destination": "diagnostics"},
                }},
                "unused": {"lifecycle": "disabled", "channels": {
                    "other": {"source_ref": "binary_sensor.other", "destination": "alarm_sensor", "sensor_id": "other"},
                }},
            }},
            "sensor_manager": {"sensors": {"person": {"enabled": True}, "other": {"enabled": True}}},
        }
        context = HEALTH.HealthContext(_Hass({"binary_sensor.front_motion": "unavailable"}), _Storage(), data, {}, "now")
        self.assertEqual({"binary_sensor.front_person"}, provider.watched_entity_ids(context))
        result = provider.get_health(context)
        self.assertEqual("degraded", result["state"])
        self.assertEqual(1, len(result["issues"]))
        data["sensor_manager"]["sensors"]["person"]["enabled"] = False
        self.assertFalse(provider.get_health(context)["relevant"])

    def test_direct_onvif_camera_with_active_sensor_needs_connection(self):
        data = {
            "camera_registry": {"cameras": {"direct": {"camera_id": "direct", "source_kind": "onvif",
                "lifecycle": "managed", "channels": {"person": {"source_ref": "onvif.1234567890abcdef",
                "destination": "alarm_sensor", "sensor_id": "person"}}}}},
            "sensor_manager": {"sensors": {"person": {"enabled": True}}},
        }
        hass = _Hass()
        context = HEALTH.HealthContext(hass, _Storage(), data, {}, "now")
        provider = HEALTH.CamerasHealthProvider()
        self.assertEqual("degraded", provider.get_health(context)["state"])
        hass.data["home_alarm"]["camera_manager"] = types.SimpleNamespace(public_state=lambda: {
            "cameras": [{"camera_id": "direct", "onvif_status": {"connected": True}}],
        })
        self.assertEqual("healthy", provider.get_health(context)["state"])
        hass.data["home_alarm"]["camera_manager"] = types.SimpleNamespace(public_state=lambda: {
            "cameras": [{"camera_id": "direct", "onvif_status": {"connected": True, "clock_problem": True}}],
        })
        result = provider.get_health(context)
        self.assertEqual("degraded", result["state"])
        self.assertEqual(["cameras.onvif.clockProblem"], [row["description_key"] for row in result["issues"]])

    def test_explicit_missing_html5_target_is_actionable(self):
        provider = HEALTH.NotificationsHealthProvider()
        data = {"notifications": {"enabled": True, "devices": {
            "browser": {
                "enabled": True,
                "target_type": "html5_push",
                "entity_id": "notify.browser",
                "lifecycle_status": "registration_removed",
            }
        }}}
        result = provider.get_health(HEALTH.HealthContext(_Hass(), _Storage(), data, {}, "now"))
        self.assertEqual(result["state"], "degraded")
        self.assertEqual(result["issues"][0]["issue_id"], "notification_target_unavailable:browser")
        self.assertNotIn("endpoint", str(result))

    def test_current_expiry_failure_overrides_stale_available_flag(self):
        provider = HEALTH.NotificationsHealthProvider()
        data = {"notifications": {"enabled": True, "devices": {
            "browser": {
                "enabled": True,
                "available": True,
                "target_type": "html5_push",
                "last_delivery_failure_reason": "subscription_expired",
            }
        }}}
        result = provider.get_health(HEALTH.HealthContext(_Hass(), _Storage(), data, {}, "now"))
        self.assertEqual(result["state"], "degraded")
        self.assertEqual(result["issues"][0]["issue_id"], "notification_target_unavailable:browser")

    def test_authoritative_notification_lifecycle_failure_is_not_delayed(self):
        data = {"notifications": {"enabled": True, "devices": {
            "browser": {
                "enabled": True,
                "target_type": "html5_push",
                "entity_id": "notify.browser",
                "lifecycle_status": "registration_removed",
            }
        }}}
        registry = HEALTH.SystemHealthRegistry(_Hass(), [HEALTH.NotificationsHealthProvider()])
        snapshot = asyncio.run(registry.async_snapshot(_Storage(data), {}))
        self.assertEqual(len(snapshot["issues"]), 1)
        self.assertEqual(snapshot["all_providers"][0]["observation_status"], "observed")
        self.assertEqual(registry._pending_confirmations, {})
        self.assertEqual(
            snapshot["issues"][0]["evidence"]["source"],
            "notification_target_configuration",
        )

    def test_esphome_missing_and_unknown_states_are_not_false_outages(self):
        provider = HEALTH.EspHomeHealthProvider()
        data = {"esphome_manager": {"devices": {
            "panel-a": {"enabled": True, "label": "Panel A", "entity_ids": ["sensor.not_loaded"]},
            "panel-b": {"enabled": True, "label": "Panel B", "entity_ids": ["sensor.starting"]},
        }}}
        result = provider.get_health(HEALTH.HealthContext(
            _Hass({"sensor.starting": "unknown"}), _Storage(), data, {}, "now"
        ))
        self.assertEqual(result["state"], "informational")
        self.assertEqual(result["issues"], [])
        metrics = {item["key"]: item["value"] for item in result["metrics"]}
        self.assertEqual(metrics["unavailable"], 0)
        self.assertEqual(metrics["unknown"], 2)

    def test_esphome_explicit_unavailable_is_device_specific_and_actionable(self):
        provider = HEALTH.EspHomeHealthProvider()
        data = {"esphome_manager": {"devices": {
            "panel-a": {
                "enabled": True,
                "label": "Kitchen Panel",
                "entity_ids": ["sensor.panel_a"],
            },
            "panel-b": {
                "enabled": True,
                "label": "Working Panel",
                "entity_ids": ["sensor.panel_b"],
            },
        }}}
        result = provider.get_health(HEALTH.HealthContext(
            _Hass({"sensor.panel_a": "unavailable", "sensor.panel_b": "idle"}),
            _Storage(), data, {}, "now",
        ))
        self.assertEqual(result["state"], "degraded")
        self.assertEqual(len(result["issues"]), 1)
        issue = result["issues"][0]
        self.assertEqual(issue["issue_id"], "esphome:device_unavailable:panel-a")
        self.assertEqual(issue["title_args"]["name"], "Kitchen Panel")
        self.assertEqual(issue["action"]["target_id"], "panel-a")

    def test_esphome_required_action_failure_overrides_live_auxiliary_entity(self):
        provider = HEALTH.EspHomeHealthProvider()
        data = {"esphome_manager": {"devices": {
            "panel-a": {
                "enabled": True,
                "label": "Kitchen Panel",
                "esphome_node_name": "panel_a",
                "entity_ids": ["button.panel_a_reboot"],
                "services": {"outgoing": ["alarm_state_update"]},
            },
        }}}
        runtime = types.SimpleNamespace(delivery_diagnostics=lambda: {
            "services": {
                "panel_a_alarm_state_update": {
                    "available": False,
                    "consecutive_failures": 1,
                    "last_error_reason": "service_not_registered",
                },
            },
        })
        hass = _Hass({"button.panel_a_reboot": "unknown_device"})
        hass.data["home_alarm"]["esphome_manager"] = runtime
        result = provider.get_health(HEALTH.HealthContext(
            hass, _Storage(), data, hass.data["home_alarm"], "now",
        ))
        self.assertEqual(result["state"], "degraded")
        self.assertEqual(result["issues"][0]["issue_id"], "esphome:device_unavailable:panel-a")

    def test_esphome_fresh_transport_probe_overrides_unavailable_entities(self):
        provider = HEALTH.EspHomeHealthProvider()
        data = {"esphome_manager": {"devices": {
            "panel-a": {
                "enabled": True,
                "label": "Kitchen Panel",
                "entity_ids": ["button.panel_a_reboot", "sensor.panel_a_status"],
            },
        }}}
        runtime = types.SimpleNamespace(connection_diagnostics=lambda: {
            "panel-a": {
                "availability": "available",
                "connection_state": "online",
                "connection_evidence": "transport_probe",
            },
        })
        hass = _Hass({
            "button.panel_a_reboot": "unavailable",
            "sensor.panel_a_status": "unavailable",
        })
        hass.data["home_alarm"]["esphome_manager"] = runtime
        result = provider.get_health(HEALTH.HealthContext(
            hass, _Storage(), data, hass.data["home_alarm"], "now",
        ))
        self.assertEqual("healthy", result["state"])
        self.assertEqual([], result["issues"])

    def test_esphome_stale_probe_reports_transport_evidence(self):
        provider = HEALTH.EspHomeHealthProvider()
        data = {"esphome_manager": {"devices": {
            "reader-a": {"enabled": True, "label": "Reader A", "entity_ids": []},
        }}}
        runtime = types.SimpleNamespace(connection_diagnostics=lambda: {
            "reader-a": {
                "availability": "unavailable",
                "connection_state": "transport_unconfirmed",
                "connection_evidence": "stale_transport_probe",
            },
        })
        hass = _Hass()
        hass.data["home_alarm"]["esphome_manager"] = runtime
        result = provider.get_health(HEALTH.HealthContext(
            hass, _Storage(), data, hass.data["home_alarm"], "now",
        ))
        self.assertEqual("degraded", result["state"])
        self.assertEqual(
            "stale_transport_probe", result["issues"][0]["_evidence_source"],
        )

    def test_esphome_waiting_for_initial_probe_is_not_an_outage(self):
        provider = HEALTH.EspHomeHealthProvider()
        data = {"esphome_manager": {"devices": {
            "panel-a": {
                "enabled": True,
                "label": "Kitchen Panel",
                "entity_ids": ["button.panel_a_reboot"],
            },
        }}}
        runtime = types.SimpleNamespace(connection_diagnostics=lambda: {
            "panel-a": {
                "availability": "unknown",
                "connection_state": "waiting",
                "connection_evidence": "awaiting_transport_probe",
            },
        })
        hass = _Hass({"button.panel_a_reboot": "unavailable"})
        hass.data["home_alarm"]["esphome_manager"] = runtime

        result = provider.get_health(HEALTH.HealthContext(
            hass, _Storage(), data, hass.data["home_alarm"], "now",
        ))

        self.assertEqual("informational", result["state"])
        self.assertEqual([], result["issues"])
        self.assertEqual(1, result["summary_args"]["unknown"])


class _StaticProvider(HEALTH.HealthProvider):
    health_id = "static"
    category = "communications"

    def __init__(self, state="healthy", panel="notifications"):
        self.state = state
        self.panel = panel

    def get_health(self, context):
        issues = []
        if self.state == "degraded":
            issues = [HEALTH._issue(
                "static:problem", "warning", "title", "description", "impact", self.panel
            )]
        return HEALTH._result(
            self.health_id, self.category, self.state, "summary",
            relevant=True, issues=issues, action={"panel": self.panel}
        )


class _FailingProvider(HEALTH.HealthProvider):
    health_id = "broken"
    category = "integrity"

    def get_health(self, context):
        raise RuntimeError("secret must not escape")


class _MutableProvider(_StaticProvider):
    def __init__(self, health_id, state="healthy", delay=0.0):
        super().__init__(state)
        self.health_id = health_id
        self.delay = delay
        self.calls = 0
        self.fail = False
        self.timeout_seconds = 0.05

    async def get_health(self, context):
        self.calls += 1
        if self.delay:
            await asyncio.sleep(self.delay)
        if self.fail:
            raise RuntimeError("private provider failure")
        return super().get_health(context)


class _ObservedOutageProvider(_StaticProvider):
    health_id = "observed"
    dependencies = frozenset({"runtime"})

    def __init__(self):
        super().__init__("healthy")

    def get_health(self, context):
        if self.state == "healthy":
            return super().get_health(context)
        issue = HEALTH._issue(
            "observed:unavailable", "warning", "title", "description", "impact",
            self.panel, requires_confirmation=True, evidence_source="ha_entity_state",
        )
        return HEALTH._result(
            self.health_id, self.category, "degraded", "summary",
            relevant=True, issues=[issue], action={"panel": self.panel},
        )


class _WatchedOutageProvider(_ObservedOutageProvider):
    health_id = "watched"

    def __init__(self):
        super().__init__()
        self.calls = 0

    def watched_entity_ids(self, context):
        return {"sensor.watched"}

    def get_health(self, context):
        self.calls += 1
        state = context.hass.states.get("sensor.watched")
        self.state = "degraded" if state and state.state == "unavailable" else "healthy"
        return super().get_health(context)


class _SlowWatchedProvider(_StaticProvider):
    health_id = "slow_watched"

    def __init__(self):
        super().__init__("healthy")
        self.calls = 0
        self.active = asyncio.Event()

    def watched_entity_ids(self, context):
        return {"sensor.watched"}

    async def get_health(self, context):
        self.calls += 1
        self.active.set()
        try:
            await asyncio.sleep(0.03)
            return super().get_health(context)
        finally:
            self.active.clear()


class SystemHealthRegistryTests(unittest.TestCase):
    def test_initializing_missing_runtime_is_unknown_without_warning(self):
        hass = _Hass()
        registry = HEALTH.SystemHealthRegistry(hass, [HEALTH.AlarmRuntimeHealthProvider()])
        registry._seed_alarm_runtime()
        snapshot = asyncio.run(registry.async_refresh(_Storage()))
        self.assertEqual(snapshot["status"], "initializing")
        self.assertEqual(snapshot["issues"], [])
        self.assertEqual(snapshot["all_providers"][0]["state"], "unknown")

    def test_partial_alarm_event_cannot_mark_canonical_runtime_unavailable(self):
        async def run():
            hass = _Hass()
            hass.data["home_alarm"]["alarm_entity"] = types.SimpleNamespace(
                _state="disarmed", active_sensors=[],
                transition_diagnostics=lambda: {},
            )
            registry = HEALTH.SystemHealthRegistry(
                hass, [HEALTH.AlarmRuntimeHealthProvider()]
            )
            await registry.async_start(_Storage(), interval_seconds=3600)

            hass.bus.async_fire("home_alarm_card_update", {
                "state": "armed_away", "reason": "state_changed",
            })
            task = registry._refresh_task
            if task is not None:
                await task
            snapshot = registry.cached_snapshot()
            self.assertTrue(registry._card_status["available"])
            self.assertEqual(snapshot["all_providers"][0]["state"], "healthy")
            await registry.async_shutdown()

        asyncio.run(run())

    def test_start_seeds_canonical_alarm_and_shutdown_removes_runtime_work(self):
        async def run():
            hass = _Hass()
            hass.data["home_alarm"]["alarm_entity"] = types.SimpleNamespace(
                _state="disarmed",
                active_sensors=[],
                transition_diagnostics=lambda: {},
            )
            registry = HEALTH.SystemHealthRegistry(
                hass, [HEALTH.AlarmRuntimeHealthProvider()]
            )
            snapshot = await registry.async_start(_Storage(), interval_seconds=3600)
            self.assertEqual(snapshot["status"], "ready")
            self.assertEqual(snapshot["issues"], [])
            provider = snapshot["all_providers"][0]
            self.assertEqual(provider["state"], "healthy")
            self.assertEqual(provider["observation_status"], "ready")
            self.assertTrue(registry._listener_removers)
            self.assertIsNotNone(registry._periodic_refresh_task)
            await registry.async_shutdown()
            self.assertFalse(any(hass.bus.listeners.values()))
            self.assertEqual(registry._listener_removers, [])
            self.assertEqual(registry._confirmation_tasks, {})
            self.assertIsNone(registry._periodic_refresh_task)

        asyncio.run(run())

    def test_watched_state_events_are_targeted_and_recovery_clears_pending(self):
        async def run():
            hass = _Hass({"sensor.watched": "ready", "sensor.other": "ready"})
            provider = _WatchedOutageProvider()
            registry = HEALTH.SystemHealthRegistry(hass, [provider])
            registry.event_debounce_seconds = 0.01
            await registry.async_start(_Storage(), interval_seconds=3600)
            initial_calls = provider.calls

            hass.bus.async_fire("state_changed", {
                "entity_id": "sensor.other",
                "new_state": types.SimpleNamespace(state="unavailable"),
            })
            await asyncio.sleep(0.03)
            self.assertEqual(provider.calls, initial_calls)

            hass.states.values["sensor.watched"] = "unavailable"
            hass.bus.async_fire("state_changed", {
                "entity_id": "sensor.watched",
                "new_state": types.SimpleNamespace(state="unavailable"),
            })
            # Wait for the result, not a fixed time: a busy computer is slower.
            for _ in range(200):
                if registry._pending_confirmations:
                    break
                await asyncio.sleep(0.01)
            self.assertEqual(provider.calls, initial_calls + 1)
            self.assertEqual(registry.cached_snapshot()["issues"], [])
            self.assertTrue(registry._pending_confirmations)

            hass.states.values["sensor.watched"] = "ready"
            hass.bus.async_fire("state_changed", {
                "entity_id": "sensor.watched",
                "new_state": types.SimpleNamespace(state="ready"),
            })
            for _ in range(200):
                if not registry._pending_confirmations:
                    break
                await asyncio.sleep(0.01)
            self.assertEqual(registry.cached_snapshot()["issues"], [])
            self.assertEqual(registry._pending_confirmations, {})
            self.assertEqual(
                registry.cached_snapshot()["all_providers"][0]["observation_status"],
                "ready",
            )
            await registry.async_shutdown()

        asyncio.run(run())

    def test_debounce_drains_events_arriving_during_active_refresh(self):
        async def run():
            hass = _Hass({"sensor.watched": "ready"})
            provider = _SlowWatchedProvider()
            registry = HEALTH.SystemHealthRegistry(hass, [provider])
            registry.event_debounce_seconds = 0.005
            await registry.async_start(_Storage(), interval_seconds=3600)
            initial_calls = provider.calls

            hass.bus.async_fire("state_changed", {
                "entity_id": "sensor.watched",
                "new_state": types.SimpleNamespace(state="unavailable"),
            })
            await asyncio.wait_for(provider.active.wait(), timeout=0.1)
            hass.bus.async_fire("state_changed", {
                "entity_id": "sensor.watched",
                "new_state": types.SimpleNamespace(state="unknown"),
            })
            task = registry._event_refresh_task
            if task is not None:
                await asyncio.wait_for(task, timeout=0.2)

            self.assertEqual(provider.calls, initial_calls + 2)
            self.assertEqual(registry._event_provider_ids, set())
            self.assertIsNone(registry._event_refresh_task)
            await registry.async_shutdown()

        asyncio.run(run())

    def test_repeated_start_is_idempotent_and_keeps_one_periodic_worker(self):
        async def run():
            hass = _Hass()
            registry = HEALTH.SystemHealthRegistry(hass, [_StaticProvider()])
            storage = _Storage()

            await registry.async_start(storage, interval_seconds=3600)
            periodic = registry._periodic_refresh_task
            generation = registry._generation
            listener_count = sum(len(items) for items in hass.bus.listeners.values())

            await registry.async_start(storage, interval_seconds=3600)

            self.assertIs(registry._periodic_refresh_task, periodic)
            self.assertEqual(registry._generation, generation)
            self.assertEqual(
                sum(len(items) for items in hass.bus.listeners.values()),
                listener_count,
            )
            await registry.async_shutdown()

        asyncio.run(run())

    def test_worker_thread_refresh_is_marshaled_to_hass_loop(self):
        async def run():
            hass = _Hass()
            hass.loop = asyncio.get_running_loop()
            created_on = []

            def create_background(coroutine, name):
                created_on.append(asyncio.get_running_loop())
                return asyncio.create_task(coroutine, name=name)

            hass.async_create_background_task = create_background
            provider = _MutableProvider("thread_safe")
            provider.dependencies = frozenset({"runtime"})
            registry = HEALTH.SystemHealthRegistry(hass, [provider])
            await registry.async_start(_Storage(), interval_seconds=3600)
            calls = provider.calls

            await asyncio.to_thread(
                registry.schedule_dependency_refresh,
                {"runtime"},
                immediate=True,
            )
            await asyncio.sleep(0.05)

            self.assertGreater(provider.calls, calls)
            self.assertTrue(created_on)
            self.assertTrue(all(loop is hass.loop for loop in created_on))
            await registry.async_shutdown()

        asyncio.run(run())

    def test_nonblocking_start_returns_before_slow_provider(self):
        async def run():
            hass = _Hass()
            hass.loop = asyncio.get_running_loop()
            hass.async_create_background_task = (
                lambda coroutine, name: asyncio.create_task(coroutine, name=name)
            )
            provider = _MutableProvider("startup_slow", delay=0.03)
            registry = HEALTH.SystemHealthRegistry(hass, [provider])

            snapshot = await registry.async_start(
                _Storage(), interval_seconds=3600, wait_for_initial=False
            )
            self.assertEqual(snapshot["status"], "ready")
            self.assertEqual(provider.calls, 0)
            await asyncio.sleep(0.01)
            self.assertEqual(provider.calls, 1)
            await registry.async_shutdown()

        asyncio.run(run())

    def test_observer_failure_cannot_escape_alarm_event_publisher(self):
        async def run():
            hass = _Hass()
            registry = HEALTH.SystemHealthRegistry(hass, [_StaticProvider()])
            await registry.async_start(_Storage(), interval_seconds=3600)
            registry.schedule_dependency_refresh = (
                lambda *args, **kwargs: (_ for _ in ()).throw(RuntimeError("observer"))
            )

            # The alarm runtime owns this event. Optional health failure must
            # neither escape nor change the authoritative alarm state.
            hass.bus.async_fire("home_alarm_card_update", {
                "state": "armed_away", "available": True,
            })
            self.assertEqual(registry._card_status["state"], "armed_away")
            await registry.async_shutdown()

        asyncio.run(run())

    def test_config_change_event_uses_canonical_domains_for_targeted_refresh(self):
        hass = _Hass()
        registry = HEALTH.SystemHealthRegistry(hass, [_StaticProvider()])
        observed = []
        registry.schedule_dependency_refresh = (
            lambda domains, **_kwargs: observed.append(set(domains))
        )
        registry._register_event_listeners()

        hass.bus.async_fire("home_alarm_config_changed", {
            "domains": ["recipes"],
            "revision": 7,
        })

        self.assertEqual(observed, [{"recipes"}])

    def test_mqtt_availability_change_refreshes_sensor_health(self):
        async def run():
            hass = _Hass()
            health = {"has_availability": True, "online": True}
            hass.data["home_alarm"]["mqtt_manager"] = types.SimpleNamespace(
                binding_health=lambda *_args: health)
            data = {"sensor_manager": {"sensors": {"door": {
                "enabled": True, "bindings": [{"kind": "mqtt_state", "config": {"topic": "home/door"}}],
            }}}}
            registry = HEALTH.SystemHealthRegistry(hass, [HEALTH.SensorsHealthProvider()])
            registry.event_debounce_seconds = 0.01
            await registry.async_start(_Storage(data), interval_seconds=3600)
            health["online"] = False
            hass.bus.async_fire("home_alarm_sensor_health", {"sensor_id": "door", "issue": "offline", "active": True})
            await asyncio.sleep(0.05)
            # Reported after the usual 30 seconds, so it is waiting for confirmation.
            self.assertTrue(registry._pending_confirmations)
            await registry.async_shutdown()

        asyncio.run(run())

    def test_cancelled_confirmation_cannot_remove_replacement_task(self):
        async def run():
            registry = HEALTH.SystemHealthRegistry(_Hass(), [_StaticProvider()])
            registry._storage = _Storage()
            registry.confirmation_seconds = 60

            registry._schedule_confirmation("static")
            original = registry._confirmation_tasks["static"]
            registry._cancel_confirmation("static")
            registry._schedule_confirmation("static")
            replacement = registry._confirmation_tasks["static"]

            self.assertIsNot(original, replacement)
            await asyncio.sleep(0)
            self.assertIs(registry._confirmation_tasks.get("static"), replacement)
            await registry.async_shutdown()

        asyncio.run(run())

    def test_health_workers_have_bounded_drain_passes(self):
        self.assertGreaterEqual(HEALTH.HEALTH_MAX_DRAIN_PASSES, 1)
        self.assertLessEqual(HEALTH.HEALTH_MAX_DRAIN_PASSES, 5)
        source = (ROOT / "system_health.py").read_text(encoding="utf-8")
        self.assertGreaterEqual(source.count("passes < HEALTH_MAX_DRAIN_PASSES"), 2)
        self.assertIn("generation != self._generation", source)

    def test_failed_guided_test_report_contributes_maintenance_issue(self):
        hass = _Hass()
        manager = types.SimpleNamespace(
            active_session=None,
            _data={"reports": [{"status": "completed", "summary": {"failed": 1, "needs_review": 2}}]},
        )
        hass.data["home_alarm"]["guided_test_manager"] = manager
        provider = HEALTH.GuidedTestHealthProvider()
        result = provider.get_health(HEALTH.HealthContext(hass, _Storage(), {}, {}, "now"))
        self.assertEqual(result["state"], "degraded")
        self.assertEqual(result["issues"][0]["issue_id"], "guided_test:latest_needs_review")
        self.assertEqual(result["issues"][0]["title_args"]["count"], 3)
    def test_revision_changes_only_when_health_content_changes(self):
        hass = _Hass()
        provider = _StaticProvider()
        registry = HEALTH.SystemHealthRegistry(hass, [provider])
        storage = _Storage({"ui": {"hidden_tabs": []}})
        first = asyncio.run(registry.async_snapshot(storage, {}))
        second = asyncio.run(registry.async_snapshot(storage, {}))
        self.assertEqual(first["revision"], second["revision"])
        provider.state = "degraded"
        third = asyncio.run(registry.async_snapshot(storage, {}))
        self.assertGreater(third["revision"], second["revision"])

    def test_hidden_healthy_provider_is_omitted_but_hidden_issue_remains(self):
        hass = _Hass()
        provider = _StaticProvider("healthy")
        registry = HEALTH.SystemHealthRegistry(hass, [provider])
        storage = _Storage({"ui": {"hidden_tabs": ["notifications"]}})
        healthy = asyncio.run(registry.async_snapshot(storage, {}))
        self.assertEqual(healthy["providers"], [])
        provider.state = "degraded"
        degraded = asyncio.run(registry.async_snapshot(storage, {}))
        self.assertEqual([item["health_id"] for item in degraded["providers"]], ["static"])
        self.assertEqual([item["issue_id"] for item in degraded["issues"]], ["static:problem"])

    def test_hidden_healthy_core_provider_is_also_omitted(self):
        hass = _Hass()
        provider = _StaticProvider("healthy", panel="users")
        provider.core = True
        registry = HEALTH.SystemHealthRegistry(hass, [provider])
        snapshot = asyncio.run(registry.async_snapshot(
            _Storage({"ui": {"hidden_tabs": ["users"]}}), {}
        ))
        self.assertEqual(snapshot["providers"], [])
        self.assertEqual([item["health_id"] for item in snapshot["all_providers"]], ["static"])

    def test_provider_failure_is_isolated_and_sanitized(self):
        registry = HEALTH.SystemHealthRegistry(_Hass(), [_FailingProvider(), _StaticProvider()])
        snapshot = asyncio.run(registry.async_snapshot(_Storage(), {}))
        states = {item["health_id"]: item["state"] for item in snapshot["all_providers"]}
        self.assertEqual(states, {"broken": "unknown", "static": "healthy"})
        self.assertNotIn("secret", str(snapshot))

    def test_cached_snapshot_is_deep_copied_without_running_providers(self):
        provider = _MutableProvider("cached")
        registry = HEALTH.SystemHealthRegistry(_Hass(), [provider])
        first = asyncio.run(registry.async_snapshot(_Storage(), {}))
        calls = provider.calls
        cached = registry.cached_snapshot()
        self.assertEqual(provider.calls, calls)
        self.assertEqual(cached["revision"], first["revision"])
        cached["providers"].clear()
        self.assertNotEqual(cached, registry.cached_snapshot())

    def test_slow_provider_times_out_without_blocking_fast_provider(self):
        slow = _MutableProvider("slow", delay=0.3)
        fast = _MutableProvider("fast")
        registry = HEALTH.SystemHealthRegistry(_Hass(), [slow, fast])

        async def run():
            loop = asyncio.get_running_loop()
            started = loop.time()
            snapshot = await registry.async_snapshot(_Storage(), {})
            return snapshot, loop.time() - started

        snapshot, elapsed = asyncio.run(run())
        states = {item["health_id"]: item["state"] for item in snapshot["all_providers"]}
        self.assertEqual(states["fast"], "healthy")
        self.assertEqual(states["slow"], "unknown")
        self.assertLess(elapsed, 0.2)
        self.assertEqual(registry.safe_diagnostics()["provider_diagnostics"]["slow"]["status"], "timeout")

    def test_cancelled_refresh_cancels_every_sibling_provider(self):
        class BlockingProvider(HEALTH.HealthProvider):
            category = "automation"
            timeout_seconds = 10.0

            def __init__(self, health_id):
                self.health_id = health_id
                self.started = asyncio.Event()
                self.finished = asyncio.Event()

            async def get_health(self, _context):
                self.started.set()
                try:
                    await asyncio.Future()
                finally:
                    self.finished.set()

        async def run():
            first = BlockingProvider("first")
            second = BlockingProvider("second")
            registry = HEALTH.SystemHealthRegistry(_Hass(), [first, second])
            refresh = asyncio.create_task(registry.async_refresh(_Storage()))
            await asyncio.wait_for(
                asyncio.gather(first.started.wait(), second.started.wait()),
                timeout=0.1,
            )
            refresh.cancel()
            with self.assertRaises(asyncio.CancelledError):
                await refresh
            await asyncio.sleep(0)
            self.assertTrue(first.finished.is_set())
            self.assertTrue(second.finished.is_set())

        asyncio.run(run())

    def test_failed_refresh_retains_last_successful_provider_result(self):
        provider = _MutableProvider("retained")
        registry = HEALTH.SystemHealthRegistry(_Hass(), [provider])
        first = asyncio.run(registry.async_snapshot(_Storage(), {}))
        provider.fail = True
        second = asyncio.run(registry.async_snapshot(_Storage(), {}))
        result = second["all_providers"][0]
        self.assertEqual(result["state"], "healthy")
        self.assertGreater(second["revision"], first["revision"])
        self.assertEqual(result["observation_status"], "stale")
        self.assertTrue(result["verification_pending"])
        self.assertEqual(registry.safe_diagnostics()["provider_diagnostics"]["retained"]["status"], "failed")

    def test_unavailable_requires_two_observations_thirty_seconds_apart(self):
        provider = _ObservedOutageProvider()
        registry = HEALTH.SystemHealthRegistry(_Hass(), [provider])
        storage = _Storage()
        moment = [100.0]
        registry._monotonic_clock = lambda: moment[0]
        provider.state = "degraded"
        first = asyncio.run(registry.async_snapshot(storage, {}))
        self.assertEqual(first["issues"], [])
        self.assertEqual(first["all_providers"][0]["observation_status"], "pending_confirmation")
        moment[0] += 29
        second = asyncio.run(registry.async_snapshot(storage, {}))
        self.assertEqual(second["issues"], [])
        moment[0] += 1
        third = asyncio.run(registry.async_snapshot(storage, {}))
        self.assertEqual([item["issue_id"] for item in third["issues"]], ["observed:unavailable"])
        evidence = third["issues"][0]["evidence"]
        self.assertEqual(evidence["confirmation_count"], 2)
        self.assertEqual(evidence["source"], "ha_entity_state")

    def test_recovery_during_confirmation_prevents_warning(self):
        provider = _ObservedOutageProvider()
        registry = HEALTH.SystemHealthRegistry(_Hass(), [provider])
        storage = _Storage()
        moment = [100.0]
        registry._monotonic_clock = lambda: moment[0]
        provider.state = "degraded"
        asyncio.run(registry.async_snapshot(storage, {}))
        provider.state = "healthy"
        moment[0] += 10
        recovered = asyncio.run(registry.async_snapshot(storage, {}))
        self.assertEqual(recovered["issues"], [])
        self.assertEqual(recovered["all_providers"][0]["observation_status"], "ready")
        self.assertEqual(registry._pending_confirmations, {})

    def test_scoped_refresh_only_runs_selected_provider_and_keeps_others(self):
        first_provider = _MutableProvider("first")
        second_provider = _MutableProvider("second")
        registry = HEALTH.SystemHealthRegistry(_Hass(), [first_provider, second_provider])
        asyncio.run(registry.async_snapshot(_Storage(), {}))
        first_calls = first_provider.calls
        second_calls = second_provider.calls
        first_provider.state = "degraded"
        snapshot = asyncio.run(registry.async_refresh(
            _Storage(), {}, provider_ids={"first"}
        ))
        self.assertEqual(first_provider.calls, first_calls + 1)
        self.assertEqual(second_provider.calls, second_calls)
        states = {item["health_id"]: item["state"] for item in snapshot["all_providers"]}
        self.assertEqual(states, {"first": "degraded", "second": "healthy"})


class OverviewHealthContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.overview = (ROOT / "www/home_alarm/components/overview.js").read_text(encoding="utf-8")
        cls.api = (ROOT / "api.py").read_text(encoding="utf-8")
        locale_source = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8").strip()
        cls.english = json.loads(locale_source.removeprefix("export default").removesuffix(";").strip())

    def test_overview_uses_single_backend_health_snapshot(self):
        self.assertIn("this._cardStatus?.system_health", self.overview)
        self.assertNotIn("_notificationStats()", self.overview)
        self.assertNotIn("_activeSensorsNeedAttention", self.overview)
        self.assertIn('"system_health": health', self.api)
        self.assertIn("initialStatusPromise", self.overview)
        self.assertIn("_statusSubscriptionPromise", self.overview)
        self.assertIn("_statusSubscriptionGeneration", self.overview)
        self.assertIn("generation !== this._statusSubscriptionGeneration", self.overview)
        self.assertIn("registry.cached_snapshot()", self.api)
        self.assertIn("registry.update_runtime_context(card_status)", self.api)
        self.assertNotIn("registry.schedule_refresh(storage, card_status", self.api)
        self.assertNotIn("await registry.async_snapshot(storage, card_status)", self.api)

    def test_health_refresh_is_hourly_and_not_status_request_driven(self):
        source = (ROOT / "system_health.py").read_text(encoding="utf-8")
        setup = (ROOT / "__init__.py").read_text(encoding="utf-8")
        self.assertIn("HEALTH_REFRESH_INTERVAL_SECONDS = 60.0 * 60.0", source)
        self.assertIn("storage, wait_for_initial=False", setup)
        self.assertIn("async_create_background_task", source)
        self.assertIn("@ha_callback", source)
        self.assertIn("self.start_periodic_refresh(storage", source)
        self.assertIn("await asyncio.sleep(delay)", source)
        self.assertNotIn("HEALTH_CACHE_FRESH_SECONDS", source)

    def test_overview_uses_explicit_stale_while_revalidate_state(self):
        for token in (
            'status: "uninitialized"',
            'status: "refreshing"',
            'status: "failed"',
            "receivedAt:",
            "stale:",
            "revision:",
        ):
            self.assertIn(token, self.overview)
        self.assertNotIn("registry.loading", self.overview)
        self.assertIn("if (!snapshot)", self.overview)

    def test_live_updates_are_event_driven_and_debounced(self):
        self.assertIn('"home_alarm_system_health_changed"', self.overview)
        self.assertIn('"home_alarm_card_update"', self.overview)
        self.assertIn("setTimeout(() =>", self.overview)
        self.assertNotIn("setInterval(", self.overview)

    def test_overview_keeps_three_relevant_health_groups_visible(self):
        self.assertIn('const OVERVIEW_HEALTH_CATEGORIES = ["core_protection", "communications", "automation"]', self.overview)
        self.assertIn('core_protection: ["protection_coverage", "sensors", "sos_duress"]', self.overview)
        self.assertIn('grid-template-columns: repeat(3, minmax(0, 1fr))', self.overview)
        self.assertIn('candidates.slice(0, 3)', self.overview)
        self.assertIn('class="health-details"', self.overview)
        self.assertNotIn('class="healthy-systems"', self.overview)

    def test_attention_dismissal_is_fingerprinted_and_actionable(self):
        self.assertIn("DISMISSED_HEALTH_STORAGE_KEY", self.overview)
        self.assertIn("_issueFingerprint(issue", self.overview)
        self.assertIn("_dismissHealthIssue(item", self.overview)
        self.assertIn("item.fingerprint", self.overview)
        self.assertIn('icon="mdi:arrow-right"', self.overview)
        self.assertIn('icon="mdi:close"', self.overview)
        panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        manager = (ROOT / "www/home_alarm/components/esphome_manager.js").read_text(encoding="utf-8")
        self.assertIn('tabId === "esphome_manager" && (e?.detail?.targetId || e?.detail?.managed_device_id)', panel)
        self.assertIn("openManagedDevice?.(targetId)", panel)
        self.assertIn("async openManagedDevice(managedId)", manager)

    def test_every_backend_health_key_exists_in_english_catalog(self):
        source = (ROOT / "system_health.py").read_text(encoding="utf-8")
        keys = set(re.findall(r'overview\.(?:registry|attention)\.[A-Za-z0-9_.]+', source))
        provider_ids = set(re.findall(r'health_id = "([^"]+)"', source)) - {"unknown"}
        keys.update(f"overview.registry.providers.{provider_id}" for provider_id in provider_ids)
        panel = self.english["panel"]
        missing = []
        for key in sorted(keys):
            value = panel
            for part in key.split("."):
                value = value.get(part) if isinstance(value, dict) else None
            if not isinstance(value, str) or not value:
                missing.append(key)
        self.assertEqual(missing, [])

    def test_system_technical_health_view_refreshes_from_registry_events(self):
        system = (ROOT / "www/home_alarm/components/system.js").read_text(encoding="utf-8")
        self.assertIn('"home_alarm_system_health_changed"', system)
        self.assertIn("_subscribeSystemHealthEvents()", system)
        self.assertIn("_queueSystemHealth(true)", system)
        self.assertIn("this._systemHealthEventUnsubs.splice(0)", system)
        self.assertIn("this._systemHealthSubscribing", system)
        self.assertIn("this._systemHealthConnection !== connection", system)


class DiagnosticsPrivacyContractTests(unittest.TestCase):
    def test_home_assistant_diagnostics_exposes_only_shared_health(self):
        source = (ROOT / "diagnostics.py").read_text(encoding="utf-8")
        self.assertIn("async_get_config_entry_diagnostics", source)
        self.assertIn('"system_health": health', source)
        self.assertNotIn('"config": storage.data', source)
        for sensitive in ("push_token", "subscription_endpoint", "pin_hash", "mqtt_password", "raw_rf_code"):
            self.assertNotIn(f'"{sensitive}"', source)

    def test_malformed_security_runtime_does_not_break_diagnostics(self):
        captured = {}

        class _Registry:
            async def async_snapshot(self, storage, card_status):
                captured.update(card_status)
                return {"providers": []}

        hass = _Hass()
        hass.data["home_alarm"]["storage"] = _Storage({
            "state": "disarmed",
            "security_runtime": ["corrupt"],
        })
        original = DIAGNOSTICS.get_system_health_registry
        DIAGNOSTICS.get_system_health_registry = lambda _hass: _Registry()
        try:
            result = asyncio.run(DIAGNOSTICS.async_get_config_entry_diagnostics(hass, object()))
        finally:
            DIAGNOSTICS.get_system_health_registry = original
        self.assertTrue(result["entry_loaded"])
        self.assertFalse(captured["sos_incident"]["active"])

if __name__ == "__main__":
    unittest.main()
