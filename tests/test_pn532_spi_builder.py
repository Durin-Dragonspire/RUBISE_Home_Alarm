from __future__ import annotations

import unittest
from pathlib import Path

import yaml

from tests.esphome_builder_harness import load_builder_namespace, make_module


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class ESPHomeSafeLoader(yaml.SafeLoader):
    pass


def _construct_esphome_tag(loader, _tag_suffix, node):
    if isinstance(node, yaml.ScalarNode):
        return loader.construct_scalar(node)
    if isinstance(node, yaml.SequenceNode):
        return loader.construct_sequence(node)
    return loader.construct_mapping(node)


ESPHomeSafeLoader.add_multi_constructor("!", _construct_esphome_tag)


class Pn532SpiBuilderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()

    def pn532_reader_only(self, **overrides):
        config = {
            "display_enabled": False,
            "keypad_enabled": False,
            "led_enabled": False,
            "speaker_enabled": False,
            "action_buttons_enabled": False,
            "fingerprint_enabled": False,
            "rc522_enabled": False,
            "pn532_enabled": True,
            "pn532_cs_gpio": "GPIO27",
            **overrides,
        }
        return make_module(self.builder, "alarm_panel", "PN532 Reader", config=config)

    def test_known_board_resolves_real_spi_defaults(self):
        module = self.pn532_reader_only()
        config = module["config"]
        self.assertTrue(config["pn532_use_board_spi_defaults"])
        self.assertEqual("GPIO18", config["spi_clk_gpio"])
        self.assertEqual("GPIO23", config["spi_mosi_gpio"])
        self.assertEqual("GPIO19", config["spi_miso_gpio"])
        self.assertTrue(self.builder["_validate_esphome_module"](module)["ok"])

    def test_reader_only_yaml_delivers_every_tag_to_credential_ingress(self):
        module = self.pn532_reader_only()
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](module)
        self.assertTrue(validation["ok"], validation)
        parsed = yaml.load(yaml_text, Loader=ESPHomeSafeLoader)
        self.assertEqual("alarm_panel_spi_bus", parsed["spi"]["id"])
        self.assertEqual("GPIO18", parsed["spi"]["clk_pin"])
        self.assertEqual("GPIO23", parsed["spi"]["mosi_pin"])
        self.assertEqual("GPIO19", parsed["spi"]["miso_pin"])
        self.assertEqual("alarm_panel_spi_bus", parsed["pn532_spi"]["spi_id"])
        self.assertEqual("GPIO27", parsed["pn532_spi"]["cs_pin"])
        self.assertIn("on_tag", parsed["pn532_spi"])
        self.assertNotIn("rc522_spi", parsed)
        self.assertNotIn("display", parsed)
        self.assertIn('credential_inputs: "pn532,pn532_ndef_v2"', yaml_text)
        self.assertIn("credential_scan_v2", yaml_text)
        self.assertIn('reader_channel: "pn532"', yaml_text)
        self.assertIn("credential_value: !lambda 'return x;'", yaml_text)
        self.assertIn("ndef_hex:", yaml_text)
        self.assertIn("ndef_record_count:", yaml_text)
        self.assertIn("ha_tag_uuid:", yaml_text)
        self.assertIn("scan_nonce:", yaml_text)

    def test_rc522_remains_uid_only(self):
        module = self.pn532_reader_only(pn532_enabled=False, rc522_enabled=True)
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](module)
        self.assertTrue(validation["ok"], validation)
        self.assertIn('reader_type: "rc522"', yaml_text)
        self.assertIn('credential_inputs: "rc522"', yaml_text)
        self.assertIn("tag_uid: !lambda 'return x;'", yaml_text)
        self.assertNotIn("credential_scan_v2", yaml_text)
        self.assertNotIn("ndef_hex:", yaml_text)

    def test_native_stage_one_does_not_advertise_fingerprint_authorization(self):
        module = self.pn532_reader_only(
            fingerprint_enabled=True,
            fingerprint_module_security_method="native_two_flash",
            fingerprint_native_stage=1,
            fingerprint_native_password_value="0x12345678",
        )
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](module)

        self.assertTrue(validation["ok"], validation)
        self.assertIn('credential_inputs: "pn532,pn532_ndef_v2"', yaml_text)
        self.assertNotIn('credential_inputs: "pn532,pn532_ndef_v2,fingerprint"', yaml_text)

    def test_custom_bus_requires_all_pins(self):
        module = self.pn532_reader_only(
            pn532_use_board_spi_defaults=False,
            spi_clk_gpio="GPIO18",
            spi_mosi_gpio="",
            spi_miso_gpio="",
        )
        validation = self.builder["_validate_esphome_module"](module)
        self.assertIn("PN532 SPI MOSI is required", validation["errors"])
        self.assertIn("PN532 SPI MISO is required", validation["errors"])

    def test_unknown_board_requires_explicit_spi_bus(self):
        module = self.pn532_reader_only()
        module["board"] = {
            "preset": "esp32dev",
            "manual_board": "custom_board",
            "framework": "arduino",
        }
        module["config"].update({
            "pn532_use_board_spi_defaults": True,
            "spi_clk_gpio": "",
            "spi_mosi_gpio": "",
            "spi_miso_gpio": "",
        })
        validation = self.builder["_validate_esphome_module"](module)
        self.assertEqual(
            1,
            len([error for error in validation["errors"] if "PN532 SPI bus is incomplete" in error]),
            validation,
        )

    def test_rc522_and_pn532_cannot_both_be_enabled(self):
        module = self.pn532_reader_only(rc522_enabled=True)
        validation = self.builder["_validate_esphome_module"](module)
        self.assertFalse(validation["ok"])
        self.assertIn("Select only one NFC reader: RC522 or PN532", validation["errors"])

    def test_frontend_exposes_pn532_controls_and_preview(self):
        source = (ROOT / "www" / "home_alarm" / "components" / "esphome_builder.js").read_text(encoding="utf-8")
        self.assertIn('ui("enablePn532NfcReaderSpi")', source)
        source += (ROOT / "www" / "home_alarm" / "components" / "esphome_wiring_model.js").read_text(encoding="utf-8")
        # Builder wording lives in the English panel catalog.
        source += (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
        for token in (
            "pn532_enabled",
            "pn532_use_board_spi_defaults",
            "pn532_cs_gpio",
            "_setPn532Enabled",
            "PN532 NFC reader (SPI)",
            "PN532 NFC (SPI)",
            "Set the PN532 board switches or jumpers to SPI mode",
        ):
            self.assertIn(token, source)


if __name__ == "__main__":
    unittest.main()
