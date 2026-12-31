"""Regression tests for the ESPHome Manager Help service reference."""

from __future__ import annotations

import ast
import re
import unittest
from pathlib import Path
from private_files import private
from typing import Any

from tests.esphome_manager_contract import manager_contract


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MANAGER_PATH = ROOT / "esphome_manager.py"
API_PATH = ROOT / "api.py"
HELP_COMPONENT_PATH = ROOT / "www" / "home_alarm" / "components" / "esphome_help.js"
MANAGER_COMPONENT_PATH = ROOT / "www" / "home_alarm" / "components" / "esphome_manager.js"


def _load_help_namespace() -> dict[str, Any]:
    tree = ast.parse(MANAGER_PATH.read_text(encoding="utf-8"), filename=str(MANAGER_PATH))
    assignment_names = {
        "_ROLE_SERVICE_PROFILES",
        "ESPHOME_ROLE_DESCRIPTIONS",
        "_OUTGOING_SERVICE_FIELDS_BY_ROLE",
        "_CONTROL_SERVICE_MAP",
        "ESPHOME_HELP_SCHEMA_VERSION",
        "ESPHOME_BUILDER_LOCAL_ONLY_SERVICES",
        "ESPHOME_COMMAND_RESULT_VALUES",
        "ESPHOME_COMMAND_REASON_CODES",
        "_INCOMING_SERVICE_FIELDS",
        "_SERVICE_RESULT_CONTRACTS",
    }
    function_names = {
        "service_profile_for_role",
        "_esphome_help_field_type",
        "_esphome_help_accepted_values",
        "_esphome_help_example_value",
        "_esphome_help_incoming_example",
        "_esphome_help_outgoing_example",
        "esphome_help_payload",
    }
    selected = []
    for node in tree.body:
        if isinstance(node, ast.Assign):
            names = {target.id for target in node.targets if isinstance(target, ast.Name)}
            if names & assignment_names:
                selected.append(node)
        elif isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name):
            if node.target.id in assignment_names:
                selected.append(node)
        elif isinstance(node, ast.FunctionDef) and node.name in function_names:
            selected.append(node)

    namespace: dict[str, Any] = {
        "__builtins__": __builtins__,
        "Any": Any,
        "ESPHOME_DEVICE_ROLES": ("relay", "state_checker", "alarm_panel", "credential_reader"),
        "ESPHOME_ROLE_LABELS": {
            "relay": "Relay",
            "state_checker": "State Checker",
            "alarm_panel": "Alarm Panel",
            "credential_reader": "Credential Reader",
        },
        **manager_contract(),
        "EXTERNAL_PLATFORM_PIN_POLICIES": (
            "arm_without_pin",
            "always_require_pin",
            "no_pin_required",
        ),
    }
    module = ast.Module(body=selected, type_ignores=[])
    ast.fix_missing_locations(module)
    exec(compile(module, str(MANAGER_PATH), "exec"), namespace)
    return namespace


class ESPHomeHelpReferenceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.namespace = _load_help_namespace()
        cls.payload = cls.namespace["esphome_help_payload"]()
        cls.api_source = API_PATH.read_text(encoding="utf-8")
        cls.help_source = HELP_COMPONENT_PATH.read_text(encoding="utf-8")
        cls.manager_source = MANAGER_COMPONENT_PATH.read_text(encoding="utf-8")

    def test_reference_contains_every_runtime_role_service(self) -> None:
        profiles = self.namespace["_ROLE_SERVICE_PROFILES"]
        expected = {
            (direction, key)
            for profile in profiles.values()
            for direction in ("incoming", "outgoing")
            for key in profile[direction]
        }
        actual = {(row["direction"], row["key"]) for row in self.payload["services"]}
        self.assertEqual(expected, actual)

    def test_outgoing_field_lists_match_runtime_filters(self) -> None:
        by_pair = {
            (row["direction"], row["key"]): row
            for row in self.payload["services"]
        }
        fields_by_role = self.namespace["_OUTGOING_SERVICE_FIELDS_BY_ROLE"]
        for role, services in fields_by_role.items():
            for key, fields in services.items():
                documented = [field["name"] for field in by_pair[("outgoing", key)]["fields"]]
                for field in fields:
                    self.assertIn(field, documented, f"{role}.{key}.{field} is undocumented")

    def test_generated_device_calls_are_documented(self) -> None:
        generated_calls = set(re.findall(r"action: home_alarm\.\$\{service_prefix\}_([a-z_]+)", self.api_source))
        incoming = {
            row["key"] for row in self.payload["services"] if row["direction"] == "incoming"
        }
        self.assertTrue(generated_calls)
        self.assertLessEqual(generated_calls, incoming)

    def test_relay_ingress_documents_generated_device_and_payload_shape(self) -> None:
        service = next(
            row for row in self.payload["services"]
            if row["direction"] == "incoming" and row["key"] == "rf_sensor_event"
        )
        fields = {field["name"]: field for field in service["fields"]}
        self.assertTrue(fields["device"]["required"])
        self.assertIn("payload", fields)
        self.assertIn('device: "alarm_relay_1"', service["example"])
        self.assertIn("123456:1", service["example"])

    def test_generated_service_declarations_are_runtime_or_known_local_only(self) -> None:
        generated_services = set(re.findall(r"^\s*- action: ([a-z_]+)\s*$", self.api_source, re.MULTILINE))
        outgoing = {
            row["key"] for row in self.payload["services"] if row["direction"] == "outgoing"
        }
        known_local = set(self.payload["builder_local_only_services"])
        relevant = {
            key for key in generated_services
            if key in outgoing or key.startswith("fingerprint_")
        }
        self.assertLessEqual(relevant, outgoing | known_local)
        self.assertEqual({"fingerprint_delete_all"}, known_local)

    def test_alarm_panel_runtime_profile_matches_generated_sos_services(self) -> None:
        profile = self.namespace["_ROLE_SERVICE_PROFILES"]["alarm_panel"]
        fields = self.namespace["_OUTGOING_SERVICE_FIELDS_BY_ROLE"]["alarm_panel"]
        for service in ("sos_triggered", "sos_cleared"):
            self.assertIn(service, profile["outgoing"])
            self.assertIn(service, fields)
            self.assertIsNotNone(
                re.search(
                    rf"^\s*- action: {service}\s*$",
                    self.api_source,
                    re.MULTILINE,
                )
            )

    def test_bounded_values_and_sensitive_placeholders_are_safe(self) -> None:
        command_result = next(
            row for row in self.payload["services"]
            if row["direction"] == "outgoing" and row["key"] == "command_result"
        )
        result_field = next(field for field in command_result["fields"] if field["name"] == "result")
        self.assertEqual(list(self.namespace["ESPHOME_COMMAND_RESULT_VALUES"]), result_field["accepted_values"])
        examples = "\n".join(row["example"] for row in self.payload["services"])
        self.assertIn("<USER_PIN>", examples)
        self.assertNotIn('code: "1234"', examples)
        self.assertFalse(self.payload["security"]["secrets_returned"])

    def test_help_api_and_lazy_frontend_are_isolated(self) -> None:
        self.assertIn('/api/home_alarm/esphome_manager/help', self.api_source)
        self.assertIn('register(AlarmESPHomeManagerHelpView)', self.api_source)
        self.assertIn('import("./esphome_help.js?v=8")', self.manager_source)
        self.assertIn('home_alarm/esphome_manager/help', self.help_source)
        self.assertIn('esphome.help.unavailable', self.manager_source)

    def test_repository_help_mentions_every_service_and_local_only_hook(self) -> None:
        help_doc = private("docs/reference/esphome.md").read_text(encoding="utf-8")
        for row in self.payload["services"]:
            self.assertIn(f'`{row["key"]}`', help_doc)
        self.assertIn("`fingerprint_delete_all`", help_doc)
        self.assertIn("not an active RUBISE-to-device", help_doc)


if __name__ == "__main__":
    unittest.main()
