"""Validate device-setup operation envelopes without importing Home Assistant."""

import ast
from pathlib import Path
import unittest

import voluptuous as vol


class MobileSetupWebSocketSchemaTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        tree = ast.parse(
            ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "mobile_api.py").read_text(
                encoding="utf-8"
            )
        )
        namespace = {"vol": vol}
        wanted = {
            "_DEVICE_SETUP_COMMON",
            "_DEVICE_LANGUAGE_SETTINGS_SCHEMA",
            "_DEVICE_SETUP_REQUEST_SCHEMA",
        }
        for node in tree.body:
            if isinstance(node, ast.FunctionDef) and node.name in {
                    "_strict_nonnegative_int", "_siren_minutes", "_vibration_ms"}:
                exec(compile(ast.Module([node], []), "mobile_api.py", "exec"), namespace)
            if isinstance(node, ast.Assign):
                names = {target.id for target in node.targets if isinstance(target, ast.Name)}
                if names & wanted:
                    exec(compile(ast.Module([node], []), "mobile_api.py", "exec"), namespace)
        cls.schema = vol.Schema(namespace["_DEVICE_SETUP_REQUEST_SCHEMA"])

    def common(self):
        return {
            "request_id": "request",
            "security_epoch": 1,
            "expected_device_id": "device",
            "expected_user_id": "user",
        }

    def test_accepts_each_versioned_operation_shape(self):
        requests = [
            self.common() | {
                "operation": "save",
                "expected_revision": "revision",
                "configuration": {
                    "name": "Phone",
                    "enabled": True,
                    "settings": {
                        "language": "en",
                        "notification_mode": "vibrate",
                        "severity_modes": {"critical": "sound"},
                    },
                },
            },
            self.common() | {
                "operation": "complete_shared",
                "expected_user_id": "",
                "expected_revision": "revision",
            },
            self.common() | {
                "operation": "save_language",
                "expected_revision": "revision",
                "configuration": {
                    "settings": {
                        "language_mode": "follow_app",
                        "observed_device_locale": "pt-BR",
                    },
                },
            },
            self.common() | {"operation": "create_group", "label": "Family"},
            self.common() | {
                "operation": "join_group",
                "group_id": "family",
                "expected_revision": "revision",
            },
        ]
        for request in requests:
            with self.subTest(operation=request["operation"]):
                self.assertEqual(request, self.schema(request))

    def test_rejects_unknown_fields_types_and_presentation_values(self):
        base = self.common() | {"operation": "create_group", "label": "Family"}
        for request in (
            base | {"assigned_user_id": "forged"},
            base | {"security_epoch": True},
            self.common() | {
                "operation": "save",
                "expected_revision": "revision",
                "configuration": {
                    "name": "Phone",
                    "enabled": True,
                    "settings": {"notification_mode": "critical_alert"},
                },
            },
        ):
            with self.assertRaises(vol.Invalid):
                self.schema(request)


if __name__ == "__main__":
    unittest.main()
