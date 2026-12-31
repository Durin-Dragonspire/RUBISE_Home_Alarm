from __future__ import annotations

import copy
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


class Rc522SpiBuilderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()

    def safe_rc522(self, **overrides):
        config = {
            "keypad_enabled": False,
            "led_type": "single",
            "single_led_count": 1,
            "single_leds": [{"gpio": "GPIO32", "color": "red"}],
            "rc522_enabled": True,
            "rc522_cs_gpio": "GPIO27",
            **overrides,
        }
        return make_module(self.builder, "alarm_panel", "RC522 Panel", config=config)

    def test_profiles_publish_explicit_spi_metadata(self):
        for preset in self.builder["_ESPHOME_BOARD_PRESETS"]:
            with self.subTest(preset=preset["id"]):
                if preset["family"] != "esp32":
                    spi = preset["recommended_buses"]["spi"]
                    self.assertEqual({"clk_pin", "mosi_pin", "miso_pin"}, set(spi))
                    self.assertEqual(3, len(set(spi.values())))
                    continue
                self.assertEqual(
                    {
                        "clk_pin": "GPIO18",
                        "mosi_pin": "GPIO23",
                        "miso_pin": "GPIO19",
                    },
                    preset["recommended_buses"]["spi"],
                )

    def test_known_board_resolves_legacy_missing_spi_fields(self):
        module = self.safe_rc522()
        config = module["config"]
        self.assertTrue(config["rc522_use_board_spi_defaults"])
        self.assertEqual("GPIO18", config["spi_clk_gpio"])
        self.assertEqual("GPIO23", config["spi_mosi_gpio"])
        self.assertEqual("GPIO19", config["spi_miso_gpio"])
        validation = self.builder["_validate_esphome_module"](module)
        self.assertTrue(validation["ok"], validation)

    def test_unknown_manual_board_requires_explicit_bus_as_one_actionable_issue(self):
        module = self.safe_rc522()
        module["board"] = {"preset": "esp32dev", "manual_board": "custom_board", "framework": "arduino"}
        module["config"].update({
            "rc522_use_board_spi_defaults": True,
            "spi_clk_gpio": "",
            "spi_mosi_gpio": "",
            "spi_miso_gpio": "",
        })
        validation = self.builder["_validate_esphome_module"](module)
        matching = [error for error in validation["errors"] if "RC522 SPI bus is incomplete" in error]
        self.assertEqual(1, len(matching), validation)
        self.assertFalse(any("RC522 SPI CLK is required" in error for error in validation["errors"]))

    def test_partial_custom_bus_reports_each_missing_field(self):
        module = self.safe_rc522(
            rc522_use_board_spi_defaults=False,
            spi_clk_gpio="GPIO18",
            spi_mosi_gpio="",
            spi_miso_gpio="",
        )
        validation = self.builder["_validate_esphome_module"](module)
        self.assertIn("RC522 SPI MOSI is required", validation["errors"])
        self.assertIn("RC522 SPI MISO is required", validation["errors"])
        self.assertNotIn("RC522 SPI CLK is required", validation["errors"])

    def test_disabled_reader_does_not_validate_spi(self):
        module = self.safe_rc522(rc522_enabled=False)
        module["config"].update({"spi_clk_gpio": "", "spi_mosi_gpio": "", "spi_miso_gpio": ""})
        validation = self.builder["_validate_esphome_module"](module)
        self.assertFalse(any("RC522 SPI" in error for error in validation["errors"]), validation)

    def test_custom_pins_survive_normalization_and_board_changes(self):
        module = self.safe_rc522(
            rc522_use_board_spi_defaults=False,
            spi_clk_gpio="GPIO14",
            spi_mosi_gpio="GPIO13",
            spi_miso_gpio="GPIO34",
        )
        changed = copy.deepcopy(module)
        changed["board"] = {"preset": "nodemcu-32s", "manual_board": "", "framework": "arduino"}
        normalized = self.builder["_normalize_esphome_module"](changed)
        self.assertEqual("GPIO14", normalized["config"]["spi_clk_gpio"])
        self.assertEqual("GPIO13", normalized["config"]["spi_mosi_gpio"])
        self.assertEqual("GPIO34", normalized["config"]["spi_miso_gpio"])

    def test_migration_is_idempotent_and_preserves_cs_reset_and_identity(self):
        raw = {
            "id": "legacy_rc522",
            "type": "alarm_panel",
            "label": "Legacy reader",
            "board": {"preset": "esp32dev", "manual_board": "", "framework": "arduino"},
            "config": {
                "rc522_enabled": True,
                "rc522_cs_gpio": "GPIO5",
                "rc522_reset_gpio": "GPIO27",
            },
        }
        first = self.builder["_normalize_esphome_module"](raw)
        second = self.builder["_normalize_esphome_module"](first)
        self.assertEqual(first, second)
        self.assertEqual("legacy_rc522", second["id"])
        self.assertEqual("GPIO13", second["config"]["rc522_cs_gpio"])
        self.assertEqual("automatic", second["config"]["gpio_assignment_sources"]["rc522_cs_gpio"])
        self.assertEqual("GPIO27", second["config"]["rc522_reset_gpio"])

    def test_yaml_has_complete_named_bus_and_optional_reset(self):
        module = self.safe_rc522()
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](module)
        self.assertTrue(validation["ok"], validation)
        parsed = yaml.load(yaml_text, Loader=ESPHomeSafeLoader)
        self.assertEqual("alarm_panel_spi_bus", parsed["spi"]["id"])
        self.assertEqual("GPIO18", parsed["spi"]["clk_pin"])
        self.assertEqual("GPIO23", parsed["spi"]["mosi_pin"])
        self.assertEqual("GPIO19", parsed["spi"]["miso_pin"])
        self.assertEqual("alarm_panel_spi_bus", parsed["rc522_spi"]["spi_id"])
        self.assertEqual("GPIO27", parsed["rc522_spi"]["cs_pin"])
        self.assertNotIn("reset_pin", parsed["rc522_spi"])

        with_reset = self.safe_rc522(rc522_reset_gpio="GPIO27")
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](with_reset)
        self.assertTrue(validation["ok"], validation)
        parsed = yaml.load(yaml_text, Loader=ESPHomeSafeLoader)
        self.assertEqual("GPIO27", parsed["rc522_spi"]["reset_pin"])

    def test_spi_display_and_rc522_share_bus_but_cs_remains_unique(self):
        module = self.safe_rc522(
            display_preset="ssd1306_spi_128x64",
            rc522_use_board_spi_defaults=False,
            spi_clk_gpio="GPIO18",
            spi_mosi_gpio="GPIO23",
            spi_miso_gpio="GPIO19",
            display_cs_gpio="GPIO21",
            display_dc_gpio="GPIO22",
        )
        validation = self.builder["_validate_esphome_module"](module)
        self.assertTrue(validation["ok"], validation)
        self.assertTrue(any("share the single modeled SPI bus" in warning for warning in validation["warnings"]))

        module["config"]["rc522_cs_gpio"] = "GPIO32"
        validation = self.builder["_validate_esphome_module"](module)
        self.assertFalse(validation["ok"])
        self.assertTrue(any("duplicate GPIOs" in error for error in validation["errors"]))

    def test_frontend_exposes_required_wiring_and_preview_contract(self):
        source = (ROOT / "www" / "home_alarm" / "components" / "esphome_builder.js").read_text(encoding="utf-8")
        rc_section = source.split('const rc522Fields = cfg.rc522_enabled ? html`', 1)[1].split('` : "";', 1)[0]
        for key in ("clock", "mosi", "miso", "cs", "reset"):
            self.assertIn(f'esphome.rc522.pins.{key}', rc_section)
        self.assertIn("esphome.rc522.spi.useBoardDefaults", rc_section)
        self.assertIn("esphome.rc522.powerWarning", rc_section)
        self.assertIn("_openEditRc522", source)
        self.assertIn("esphome.builder.configureRc522", source)
        english = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
        for label in ("Clock / SCK", "MOSI", "MISO", "Chip select / SDA", "Reset / RST", "3.3 V only"):
            self.assertIn(label, english)
        model = (ROOT / "www" / "home_alarm" / "components" / "esphome_wiring_model.js").read_text(encoding="utf-8")
        preview = model.split("function rc522Part(", 1)[1].split("function pn532Part(", 1)[0]
        for label in ("SDA/CS", "...spiPins(cfg)", 'unused("irq", "IRQ")', '"3.3V", "3V3"', 'text("vcc3v3GndGroundIrq")'):
            self.assertIn(label, preview)
        for label in ("IRQ: Not connected", "RC522 VCC -> 3V3 only", "RC522 GND -> Ground"):
            self.assertIn(label, english)


if __name__ == "__main__":
    unittest.main()
