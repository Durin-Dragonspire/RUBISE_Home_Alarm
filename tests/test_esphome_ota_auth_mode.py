"""OTA update authentication modes in the ESPHome YAML builder.

Encryption mode (the default) reuses the API encryption key for OTA uploads
and requires ESPHome 2026.9 or newer. Legacy password mode keeps the previous
output for Device Builders older than 2026.9.
"""

from __future__ import annotations

import base64
import unittest

from tests.esphome_builder_harness import load_builder_namespace, make_module
from tests.test_esphome_builder_matrix import parse_esphome_yaml


ROLES = ("relay", "state_checker", "alarm_panel", "credential_reader")
API_KEY = base64.b64encode(bytes(range(32))).decode("ascii")


class ESPHomeOtaAuthModeTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()

    def _module(self, role: str, **config):
        module = make_module(self.builder, role, f"OTA {role}", config=config)
        sensors = None
        if role == "state_checker":
            module["config"]["led_count"] = 1
            module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
            sensors = {"front_door"}
        return module, sensors

    def _generate(self, role: str, **config):
        module, sensors = self._module(role, **config)
        yaml_text, secrets, validation = self.builder["_generate_esphome_yaml"](
            module, managed_sensor_ids=sensors
        )
        return module, yaml_text, secrets, validation

    def test_missing_or_unknown_mode_normalizes_to_encryption(self):
        normalize = self.builder["_normalize_esphome_ota_auth_mode"]
        self.assertEqual("encryption", normalize(None))
        self.assertEqual("encryption", normalize(""))
        self.assertEqual("encryption", normalize("noise"))
        self.assertEqual("password", normalize(" PASSWORD "))
        for role in ROLES:
            with self.subTest(role=role):
                module, _ = self._module(role)
                self.assertEqual("encryption", module["config"]["ota_auth_mode"])

    def test_saved_definition_without_mode_migrates_to_encryption(self):
        for role in ROLES:
            with self.subTest(role=role):
                module, _ = self._module(role)
                module["config"].pop("ota_auth_mode")
                renormalized = self.builder["_normalize_esphome_module"](module)
                self.assertEqual("encryption", renormalized["config"]["ota_auth_mode"])
                # The stored legacy password is kept so switching back restores it.
                self.assertEqual(
                    "test-ota-password", renormalized["config"]["ota_password_value"]
                )

    def test_encryption_mode_reuses_api_key_without_password(self):
        for role in ROLES:
            with self.subTest(role=role):
                _, yaml_text, _, validation = self._generate(role)
                self.assertTrue(validation["ok"], validation)
                ota = parse_esphome_yaml(yaml_text)["ota"]
                self.assertEqual(1, len(ota))
                self.assertEqual("esphome", ota[0]["platform"])
                self.assertIn("encryption", ota[0])
                self.assertIsNone(ota[0]["encryption"])
                self.assertNotIn("password", ota[0])
                self.assertNotIn("test-ota-password", yaml_text)
                self.assertIn("min_version: 2026.9.0", yaml_text)
                self.assertFalse(
                    any("Legacy OTA password" in w for w in validation["warnings"])
                )

    def test_password_mode_keeps_legacy_output_and_warns(self):
        for role in ROLES:
            with self.subTest(role=role):
                _, yaml_text, _, validation = self._generate(role, ota_auth_mode="password")
                self.assertTrue(validation["ok"], validation)
                ota = parse_esphome_yaml(yaml_text)["ota"]
                self.assertEqual(
                    [{"platform": "esphome", "password": "test-ota-password"}], ota
                )
                self.assertIn("min_version: 2026.8.1", yaml_text)
                self.assertTrue(
                    any(
                        "Legacy OTA password" in w and "older than 2026.9.0" in w
                        for w in validation["warnings"]
                    ),
                    validation["warnings"],
                )

    def test_inline_password_is_required_only_in_password_mode(self):
        for role in ROLES:
            with self.subTest(role=role):
                _, _, _, validation = self._generate(role, ota_password_value="")
                self.assertTrue(validation["ok"], validation)
                _, _, _, validation = self._generate(
                    role, ota_auth_mode="password", ota_password_value=""
                )
                self.assertFalse(validation["ok"])
                self.assertIn(
                    "OTA password is required when plain credentials are used",
                    validation["errors"],
                )

    def test_secrets_yaml_lists_ota_password_only_in_password_mode(self):
        secrets_config = {
            "credential_mode": "secrets",
            "ap_open": False,
            "api_secret_name": "ota_mode_api_key",
            "ota_secret_name": "ota_mode_ota_password",
            "ap_secret_name": "ota_mode_ap_password",
            "api_key_value": API_KEY,
            "ota_password_value": "legacy-ota-value",
            "ap_password_value": "setup-password-value",
        }
        for role in ROLES:
            with self.subTest(role=role, mode="encryption"):
                _, yaml_text, secrets, validation = self._generate(role, **secrets_config)
                self.assertTrue(validation["ok"], validation)
                self.assertNotIn("ota_mode_ota_password", yaml_text)
                self.assertNotIn("ota_mode_ota_password", secrets)
                self.assertIn("ota_mode_api_key:", secrets)

                # An empty OTA secret name is irrelevant without the password.
                _, _, _, validation = self._generate(
                    role, **{**secrets_config, "ota_secret_name": ""}
                )
                self.assertNotIn(
                    "OTA password secret name is required", validation["errors"]
                )
            with self.subTest(role=role, mode="password"):
                _, yaml_text, secrets, validation = self._generate(
                    role, **secrets_config, ota_auth_mode="password"
                )
                self.assertTrue(validation["ok"], validation)
                self.assertIn("password: !secret ota_mode_ota_password", yaml_text)
                self.assertIn('ota_mode_ota_password: "legacy-ota-value"', secrets)

    def test_ota_block_never_combines_password_and_encryption(self):
        block = self.builder["_esphome_ota_block"]
        for mode in ("encryption", "password", "", "unknown"):
            for credential_mode in ("inline", "secrets"):
                with self.subTest(mode=mode, credential_mode=credential_mode):
                    text = block({
                        "ota_auth_mode": mode,
                        "credential_mode": credential_mode,
                        "ota_secret_name": "device_ota_password",
                        "ota_password_value": "value",
                    })
                    self.assertTrue(text.startswith("ota:\n  - platform: esphome\n"))
                    self.assertNotEqual(
                        "password:" in text, "encryption:" in text, text
                    )


if __name__ == "__main__":
    unittest.main()
