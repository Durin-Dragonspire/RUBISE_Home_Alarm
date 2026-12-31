"""A device only counts as working when its own calls reach RUBISE.

Home Assistant refuses a call to an action that isn't registered before any event
is fired, so RUBISE never sees the calls of a device with older firmware. These
tests keep such a device from being shown as working.
"""

from __future__ import annotations

import json
import re
import sys
import time
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from tests.esphome_builder_harness import load_builder_namespace, make_module
from tests.test_esphome_review_fixes import em
from tests.test_system_health_registry import HEALTH

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
ROLES = ("relay", "state_checker", "alarm_panel", "credential_reader")
CURRENT = {"relay": "v4"}
OLD = {"relay": "v3"}


def _stamp(age: float = 0) -> str:
    return (datetime.now(timezone.utc) - timedelta(seconds=age)).isoformat(timespec="seconds")


def _device(role="alarm_panel", node="hall", managed_id="m1", **extra):
    return {
        "managed_id": managed_id, "label": f"{node} {role}", "esphome_node_name": node,
        "role": role, "enabled": True, "ha_device_id": f"ha_{managed_id}",
        "entity_ids": [f"button.{node}_reboot"], **extra,
    }


class _Services:
    def __init__(self):
        self.registered = {}

    def has_service(self, domain, service):
        return (domain, service) in self.registered

    def async_register(self, domain, service, handler):
        self.registered[(domain, service)] = handler

    def async_remove(self, domain, service):
        self.registered.pop((domain, service), None)


class _Accepted(Exception):
    """A device call got past every check."""


class _Case(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.devices = {}
        # A reboot button answers with the time it was last pressed.
        self.entity_state = "2026-12-30T10:00:00+00:00"
        self.permission = {"status": "enabled", "allowed": True, "entry_state": "loaded"}
        self.registry = {}
        self.issues = {}
        self.issue_error = None
        self.services = _Services()
        storage = SimpleNamespace(
            data={}, get_esphome_manager=lambda: {"devices": self.devices},
            find_managed_esphome_device=lambda managed_id: self.devices.get(managed_id),
            get_sos_config=dict,
        )
        hass = SimpleNamespace(
            services=self.services, data={"home_alarm": {}},
            states=SimpleNamespace(get=lambda _id: SimpleNamespace(state=self.entity_state)),
        )
        self.m = em.ESPHomeManager(hass, storage)
        self.m._started = True
        self.m._esphome_ha_action_permission = lambda _device: self.permission
        self.m._devices = lambda: list(self.devices.values())
        self.m._schedule_connection_expiry_refresh = lambda _managed_id: None

        def create(_hass, domain, issue_id, **kwargs):
            if self.issue_error:
                raise self.issue_error
            self.issues[(domain, issue_id)] = kwargs

        helpers = types.ModuleType("homeassistant.helpers")
        helpers.__path__ = []
        device_registry = types.ModuleType("homeassistant.helpers.device_registry")
        device_registry.async_get = lambda _hass: SimpleNamespace(
            devices=self.registry, async_get=self.registry.get
        )
        issue_registry = types.ModuleType("homeassistant.helpers.issue_registry")
        issue_registry.IssueSeverity = SimpleNamespace(ERROR="error")
        issue_registry.async_create_issue = create
        issue_registry.async_delete_issue = (
            lambda _hass, domain, issue_id: self.issues.pop((domain, issue_id), None)
        )
        helpers.device_registry = device_registry
        helpers.issue_registry = issue_registry
        patcher = patch.dict(sys.modules, {
            module.__name__: module for module in (helpers, device_registry, issue_registry)
        })
        patcher.start()
        self.addCleanup(patcher.stop)

    def add(self, *args, firmware=None, project=None, **kwargs):
        device = _device(*args, **kwargs)
        self.devices[device["managed_id"]] = device
        if firmware:
            self.flash(device, firmware, project)
        return device

    def flash(self, device, version, project=None):
        project = project or em.FIRMWARE_PROJECT_NAMES[device["role"]]
        manufacturer, model = project.split(".")
        self.registry[device["ha_device_id"]] = SimpleNamespace(
            id=device["ha_device_id"], manufacturer=manufacturer, model=model,
            sw_version=f"{version} (ESPHome 2026.12.2)",
        )

    def resolve(self, device):
        return self.m._resolve_device_connection(device)

    def runtime(self, device, **values):
        store = self.m._relay_runtime if device["role"] == "relay" else self.m._transport_runtime
        store[device["managed_id"]] = values


class ConnectionTableTests(_Case):
    def check(self, device, state, evidence, availability):
        row = self.resolve(device)
        self.assertEqual(
            (state, evidence, availability),
            (row["connection_state"], row["connection_evidence"], row["availability"]),
        )
        self.assertEqual(state == "online", row["ready"])

    def test_answering_entities_never_prove_that_a_device_works(self):
        for role in ROLES:
            for firmware in (None, CURRENT.get(role, "v5")):
                with self.subTest(role=role, firmware=firmware):
                    device = self.add(role, firmware=firmware)
                    self.m._connection_fallback_not_before = time.monotonic() + 60
                    self.check(device, "waiting", "awaiting_transport_probe", "unknown")
                    self.m._connection_fallback_not_before = 0
                    self.check(device, "transport_unconfirmed", "entity_only", "unavailable")

    def test_reaching_a_device_never_proves_that_it_reaches_rubise(self):
        for role in ROLES[1:]:
            with self.subTest(role=role):
                device = self.add(role)
                self.runtime(
                    device, last_recovery_sync_at=_stamp(), sync_without_proof_since=_stamp()
                )
                self.check(device, "waiting", "awaiting_transport_probe", "unknown")
                # Synchronizing again doesn't restart the wait.
                self.runtime(
                    device, last_recovery_sync_at=_stamp(), sync_without_proof_since=_stamp(600)
                )
                self.check(device, "transport_unconfirmed", "outgoing_only", "unavailable")

    def test_old_firmware_is_named_whatever_else_answers(self):
        for role in ROLES:
            for project in (None, em.FIRMWARE_PROJECT_NAMES[role].replace("rubise", "spike")):
                with self.subTest(role=role, project=project):
                    device = self.add(role, firmware=OLD.get(role, "v4.1"), project=project)
                    self.runtime(device, last_recovery_sync_at=_stamp())
                    for not_before in (time.monotonic() + 60, 0):
                        self.m._connection_fallback_not_before = not_before
                        self.check(
                            device, "firmware_outdated", "firmware_version", "unavailable"
                        )

    def test_a_fresh_call_counts_even_without_a_probe_or_known_firmware(self):
        for role in ROLES:
            with self.subTest(role=role):
                device = self.add(role)
                self.m._record_inbound_activity("m1")
                self.check(device, "online", "trusted_device_call", "available")
                self.m._inbound_activity["m1"] = _stamp(600)
                self.check(device, "transport_unconfirmed", "entity_only", "unavailable")

    def test_a_removed_action_beats_an_older_call(self):
        device = self.add()
        self.m._record_inbound_activity("m1")
        self.runtime(device, status="disconnected")
        self.check(device, "disconnected", "service_action_removed", "unavailable")

    def test_reasons_the_user_must_fix_first_come_first(self):
        device = self.add(firmware="v4.1")
        self.permission = {"status": "disabled", "allowed": False, "entry_state": "loaded"}
        self.check(device, "permission_disabled", "ha_action_permission", "unavailable")
        self.permission = {"status": "enabled", "allowed": True, "entry_state": "setup_retry"}
        self.check(device, "config_entry_error", "config_entry_state", "unavailable")
        self.m._incoming_service_conflicts["hall_x"] = {"managed_id": "m1"}
        self.check(device, "callback_conflict", "incoming_service_collision", "unavailable")


class FirmwareStatusTests(_Case):
    def test_versions(self):
        cases = (
            ("alarm_panel", "rubise.home_alarm_alarm_panel", "v5", "compatible"),
            ("alarm_panel", "rubise.home_alarm_alarm_panel", "v5.3", "compatible"),
            ("alarm_panel", "rubise.home_alarm_alarm_panel", "v12", "compatible"),
            ("alarm_panel", "rubise.home_alarm_alarm_panel", "v4.1", "outdated"),
            ("alarm_panel", "spike.home_alarm_alarm_panel", "v4", "outdated"),
            ("relay", "rubise.home_alarm_relay", "v4", "compatible"),
            ("relay", "rubise.home_alarm_relay", "v3", "outdated"),
            # Relay v4 is current, a v4 panel isn't.
            ("relay", "rubise.home_alarm_alarm_panel", "v4", "outdated"),
            ("relay", "rubise.home_alarm_alarm_panel", "v5", "incompatible"),
            ("relay", "someone.else", "v1", "unknown"),
            ("relay", "rubise.home_alarm_relay", "my own build", "unknown"),
            ("relay", "rubise.home_alarm_relay", "", "unknown"),
            ("relay", "", "", "unknown"),
        )
        for role, project, version, expected in cases:
            with self.subTest(role=role, project=project, version=version):
                self.assertEqual(expected, em.firmware_status(
                    role, {"project_name": project, "project_version": version}
                ))

    def test_firmware_is_read_from_the_device_registry(self):
        device = self.add(firmware="v5")
        self.assertEqual({
            "project_name": "rubise.home_alarm_alarm_panel",
            "project_version": "v5",
            "esphome_version": "2026.12.2",
        }, self.m._observed_firmware(device))

    def test_unreadable_firmware_is_unknown(self):
        device = self.add()
        self.assertEqual({}, self.m._observed_firmware(device))
        # ESPHome without a project reports only its own version.
        for sw_version in ("2026.12.2", None, ""):
            self.registry["ha_m1"] = SimpleNamespace(
                id="ha_m1", manufacturer="Espressif", model="esp32dev", sw_version=sw_version
            )
            self.assertEqual({}, self.m._observed_firmware(device))
        self.assertEqual({}, self.m._observed_firmware({**device, "ha_device_id": None}))
        self.assertEqual("unknown", em.firmware_status("alarm_panel", {}))


class GeneratedFirmwareTests(unittest.TestCase):
    """The YAML Builder in api.py and the manager must agree on names and versions."""

    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()

    def test_every_generated_file_is_accepted_and_calls_our_own_domain(self):
        self.assertEqual(em.FIRMWARE_PROJECT_NAMES, self.builder["_ESPHOME_PROJECT_NAMES"])
        for role in ROLES:
            with self.subTest(role=role):
                module = make_module(self.builder, role, "Proof")
                if role == "state_checker":
                    module["config"]["led_count"] = 1
                    module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
                yaml_text = self.builder["_generate_esphome_yaml"](
                    module, managed_sensor_ids={"front_door"}
                )[0]
                project = re.search(
                    r'project:\s+name: "([^"]+)"\s+version: "([^"]+)"', yaml_text
                )
                self.assertEqual("compatible", em.firmware_status(role, {
                    "project_name": project.group(1), "project_version": project.group(2),
                }))
                calls = re.findall(
                    r"homeassistant\.action:\s+(?:id: \S+\s+)?action: (\S+)", yaml_text
                )
                self.assertTrue(calls)
                incoming = em.service_profile_for_role(role)["incoming"]
                for call in calls:
                    domain, _, service = call.partition(".")
                    self.assertEqual("home_alarm", domain, call)
                    self.assertIn(service.removeprefix("proof_"), incoming)
                self.assertNotIn("action: esphome.", yaml_text)


class IncomingActionTests(_Case):
    async def test_actions_live_in_our_domain_and_a_call_is_proof(self):
        for role in ROLES[1:]:
            with self.subTest(role=role):
                self.services.registered.clear()
                self.m._registered_services.clear()
                self.m._inbound_activity.clear()
                device = self.add(role)
                await self.m._register_incoming_services(device)
                self.assertTrue(self.services.registered)
                self.assertEqual(
                    {"home_alarm"}, {domain for domain, _ in self.services.registered}
                )

                def accepted(*_args, **_kwargs):
                    raise _Accepted  # what happens after this isn't under test

                self.m._observe_node_connected = accepted
                key = "reader_status" if role == "credential_reader" else "status_ping"
                with self.assertRaises(_Accepted):
                    await self.services.registered[("home_alarm", f"hall_{key}")](
                        SimpleNamespace(data={}, context=SimpleNamespace(user_id=None))
                    )
                self.assertEqual("online", self.resolve(device)["connection_state"])

    async def test_a_replaced_device_proves_nothing(self):
        device = self.add()
        await self.m._register_incoming_services(device)
        self.devices.clear()
        await self.services.registered[("home_alarm", "hall_status_ping")](
            SimpleNamespace(data={}, context=SimpleNamespace(user_id=None))
        )
        self.assertEqual({}, self.m._inbound_activity)

    async def test_two_devices_that_share_an_action_are_both_reported(self):
        relay = self.add("relay", node="hall", managed_id="relay")
        panel = self.add("alarm_panel", node="hall_relay", managed_id="panel")
        await self.m._register_incoming_services(relay)
        await self.m._register_incoming_services(panel)
        self.assertEqual({
            "managed_id": "panel", "owner_managed_id": "relay",
            "reason": "service_shared_by_two_devices",
        }, self.m._incoming_service_conflicts["hall_relay_transport_probe"])
        self.m._record_inbound_activity("relay")
        for device in (relay, panel):
            row = self.resolve(device)
            self.assertEqual("callback_conflict", row["connection_state"])
            self.assertEqual("unavailable", row["availability"])

    async def test_an_action_someone_else_registered_is_left_alone(self):
        theirs = object()
        self.services.registered[("home_alarm", "hall_status_ping")] = theirs
        device = self.add()
        await self.m._register_incoming_services(device)
        self.assertIs(theirs, self.services.registered[("home_alarm", "hall_status_ping")])
        self.assertNotIn("hall_status_ping", self.m._registered_services)
        self.assertEqual("callback_conflict", self.resolve(device)["connection_state"])


class RepairNoticeTests(_Case):
    def names(self):
        for (domain, _issue_id), kwargs in self.issues.items():
            self.assertEqual("home_alarm", domain)
            self.assertEqual("esphome_firmware_outdated", kwargs["translation_key"])
            self.assertFalse(kwargs["is_fixable"])
        return sorted(
            kwargs["translation_placeholders"]["device"] for kwargs in self.issues.values()
        )

    def test_one_notice_per_device_that_needs_flashing(self):
        hall = self.add(node="hall", managed_id="a", firmware="v4.1")
        relay = self.add("relay", node="attic", managed_id="b", firmware="v3")
        self.add(node="new", managed_id="c", firmware="v5")
        self.add(node="handwritten", managed_id="d")
        for _ in range(2):
            self.m._update_firmware_issues()
            self.assertEqual(["attic relay", "hall alarm_panel"], self.names())
        self.flash(hall, "v5")
        self.m._update_firmware_issues()
        self.assertEqual(["attic relay"], self.names())
        relay["enabled"] = False
        self.m._update_firmware_issues()
        self.assertEqual([], self.names())
        relay["enabled"] = True
        self.m._update_firmware_issues()
        self.assertEqual(["attic relay"], self.names())
        del self.devices["b"]
        self.m._update_firmware_issues()
        self.assertEqual([], self.names())

    async def test_flashing_is_noticed_through_the_device_registry(self):
        hall = self.add(firmware="v4.1")
        self.m._update_firmware_issues()
        self.assertEqual(1, len(self.issues))
        self.flash(hall, "v5")
        await self.m._on_device_registry_updated(SimpleNamespace(data={"device_id": "other"}))
        self.assertEqual(1, len(self.issues))
        await self.m._on_device_registry_updated(SimpleNamespace(data={"device_id": "ha_m1"}))
        self.assertEqual({}, self.issues)

    async def test_unloading_takes_the_notices_along(self):
        self.add(firmware="v4.1")
        self.m._update_firmware_issues()
        await self.m.async_teardown()
        self.assertEqual({}, self.issues)

    def test_a_failing_issue_registry_never_reaches_the_alarm(self):
        self.add(firmware="v4.1")
        self.issue_error = RuntimeError("broken")
        with self.assertLogs(em._LOGGER, "WARNING"):
            self.m._update_firmware_issues()
        self.issue_error = None
        self.m._update_firmware_issues()
        self.assertEqual(1, len(self.issues))

    def test_the_notice_has_its_text_in_every_language(self):
        files = [ROOT / "strings.json", *sorted((ROOT / "translations").glob("*.json"))]
        self.assertEqual(30, len(files))
        for path in files:
            with self.subTest(file=path.name):
                issue = json.loads(path.read_text(encoding="utf-8"))["issues"][
                    "esphome_firmware_outdated"
                ]
                self.assertIn("{device}", issue["title"])
                self.assertNotIn("{", issue["description"])


class SystemHealthTests(_Case):
    def health(self, paired=0):
        data = {
            "esphome_manager": {"devices": self.devices},
            "rf_bridge": {"paired_sensors": {str(n): {} for n in range(paired)}},
        }
        self.m.hass.data["home_alarm"]["esphome_manager"] = self.m
        result = HEALTH.EspHomeHealthProvider().get_health(HEALTH.HealthContext(
            hass=self.m.hass, storage=self.m.storage, data=data, card_status={}, now=_stamp()
        ))
        catalog = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        self.catalog = json.loads(catalog[catalog.index("{"):catalog.rindex("}") + 1])["panel"]
        for issue in result["issues"]:
            for key in ("title_key", "description_key", "impact_key"):
                node = self.catalog
                for part in issue[key].split("."):
                    node = node[part]
                self.assertIsInstance(node, str)
        return result

    def test_old_firmware_has_its_own_issue(self):
        self.add(firmware="v4.1")
        result = self.health()
        self.assertEqual("degraded", result["state"])
        self.assertEqual(
            ["esphome:firmware_outdated:m1"], [i["issue_id"] for i in result["issues"]]
        )

    def test_unheard_433_mhz_sensors_are_reported(self):
        relay = self.add("relay", firmware="v3")
        ids = [i["issue_id"] for i in self.health(paired=2)["issues"]]
        self.assertEqual(["esphome:firmware_outdated:m1", "esphome:rf_sensors_unheard"], ids)
        self.assertEqual(1, len(self.health(paired=0)["issues"]))
        # One working relay is enough.
        self.add("relay", node="attic", managed_id="m2", firmware="v4")
        self.m._record_inbound_activity("m2")
        ids = [i["issue_id"] for i in self.health(paired=2)["issues"]]
        self.assertEqual(["esphome:firmware_outdated:m1"], ids)
        # Still starting: nothing is claimed yet.
        del self.devices["m2"]
        self.registry.pop(relay["ha_device_id"])
        self.m._connection_fallback_not_before = time.monotonic() + 60
        self.assertEqual([], self.health(paired=2)["issues"])


if __name__ == "__main__":
    unittest.main()
