"""Boards with newer ESP32 chips: pin rules, planning and agreement with the preview."""
from __future__ import annotations

import copy
import json
import subprocess
import unittest
from pathlib import Path

from tests.esphome_builder_harness import load_builder_namespace, make_module

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
CHIP_BOARDS = (
    "esp32-s3-devkitc-1", "esp32-c3-devkitm-1", "esp32-c3-devkitc-02", "esp32-c6-devkitc-1",
    "lolin_s2_mini", "seeed_xiao_esp32c3", "seeed_xiao_esp32s3",
)
READER = {"display_enabled": False, "led_enabled": False, "rc522_enabled": True}


class BoardChipTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()

    def module(self, module_type, config=None, **board):
        board = {"preset": "esp32dev", "manual_board": "", "framework": "arduino", **board}
        return make_module(self.builder, module_type, "Chip Board", config=config, board=board)

    def errors(self, module):
        return self.builder["_validate_esphome_module"](module)["errors"]

    def test_the_original_esp32_stays_the_default(self):
        presets = self.builder["_ESPHOME_BOARD_PRESETS"]
        self.assertEqual("esp32dev", presets[0]["id"])
        self.assertEqual("esp32dev", self.builder["_normalize_esphome_board_preset_id"](None))
        self.assertEqual("esp32", self.builder["_esphome_board_gpio_capabilities"]({})["family"])

    def test_every_listed_pin_exists_and_no_safe_pin_has_a_second_job(self):
        for preset in self.builder["_ESPHOME_BOARD_PRESETS"]:
            rules = preset["gpio_capabilities"]
            special = {*rules["reserved"], *rules["bootstrap"], *rules["uart_console"], *rules["input_only"]}
            with self.subTest(preset["id"]):
                self.assertLessEqual(set(rules["safe_output"]), set(rules["exposed"]) - special)
                self.assertFalse(set(rules["reserved"]) & set(rules["exposed"]))
                pins = {pin for bus in preset["recommended_buses"].values() for pin in bus.values()}
                self.assertLessEqual({int(pin[4:]) for pin in pins}, set(rules["safe_output"]))

    def test_a_reader_plans_itself_on_every_chip(self):
        for board in CHIP_BOARDS:
            with self.subTest(board):
                self.assertEqual([], self.errors(self.module("credential_reader", READER, preset=board)))

    def test_a_full_panel_plans_itself_on_the_s3_without_the_extra_switch(self):
        config = {"rc522_enabled": True, "speaker_enabled": True, "fingerprint_enabled": True}
        module = self.module("alarm_panel", config, preset="esp32-s3-devkitc-1")
        plan = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"])
        self.assertTrue(plan["ok"], plan["capacity"])
        self.assertEqual([], plan["unverified"])
        pin_errors = [error for error in self.errors(module) if "GPIO" in error]
        self.assertEqual([], pin_errors)

    def test_a_working_automatic_pin_never_moves_by_itself(self):
        # A board id typed by hand before these boards were listed, already wired.
        config = {**READER, "led_enabled": True, "rc522_use_board_spi_defaults": False, "spi_clk_gpio": "GPIO18", "spi_mosi_gpio": "GPIO17",
                  "spi_miso_gpio": "GPIO14", "rc522_cs_gpio": "GPIO4", "led_red_gpio": "GPIO13", "led_green_gpio": "GPIO16", "led_blue_gpio": "GPIO21"}
        sources = {key: "automatic" for key in ("rc522_cs_gpio", "led_red_gpio", "led_green_gpio", "led_blue_gpio")}
        module = self.module("credential_reader", {**config, "gpio_assignment_sources": sources}, manual_board="esp32-s3-devkitc-1")
        for key in sources:
            self.assertEqual(config[key], module["config"][key], key)
        again = self.builder["_normalize_esphome_module"](module)
        self.assertEqual(module["config"], again["config"])
        moved = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"], reapply=True)["config"]
        self.assertNotEqual(config["led_red_gpio"], moved["led_red_gpio"])

    def test_each_chip_refuses_its_own_memory_pins_only(self):
        relay = lambda pin, **board: self.errors(self.module("relay", {"rf_gpio": pin}, **board))
        self.assertEqual([], relay("GPIO6", preset="esp32-s3-devkitc-1"))
        self.assertEqual([], relay("GPIO41", preset="esp32-s3-devkitc-1"))
        self.assertEqual([], relay("GPIO10", manual_board="some-esp32-c3-board"))
        self.assertTrue(relay("GPIO6"))
        self.assertTrue(relay("GPIO41"))
        self.assertTrue(relay("GPIO27", preset="esp32-s3-devkitc-1"))
        self.assertTrue(relay("GPIO23", preset="esp32-c3-devkitm-1"))

    def test_changing_the_board_never_plans_one_pin_twice(self):
        # A keypad row planned for one board could sit on the next board's SPI pins.
        presets = [item["id"] for item in self.builder["_ESPHOME_BOARD_PRESETS"]]
        plans = (
            {"rc522_enabled": True, "display_enabled": False, "led_enabled": False, "keypad_size": "3x3"},
            {"pn532_enabled": True, "rc522_enabled": False, "led_enabled": False, "keypad_enabled": False, "speaker_enabled": True},
            {"rc522_enabled": True, "speaker_enabled": True, "display_enabled": True},
            {"fingerprint_enabled": True, "rc522_enabled": True, "keypad_enabled": False},
        )
        for before in presets:
            for after in presets:
                for config in plans:
                    with self.subTest(before=before, after=after, config=config):
                        module = self.module("alarm_panel", copy.deepcopy(config), preset=before)
                        module["board"] = {"preset": after, "manual_board": "", "framework": "esp-idf"}
                        moved = self.builder["_normalize_esphome_module"](module)
                        self.assertEqual([], [error for error in self.errors(moved) if "assigned to both" in error])

    def test_a_state_checker_moves_only_default_pins_the_board_lacks(self):
        module = self.module("state_checker", {"led_count": 9, "led_slots": [{"managed_sensor_id": f"s{n}"} for n in range(9)]}, preset="esp32-s3-devkitc-1")
        self.assertEqual([], [error for error in self.errors(module) if "GPIO" in error])
        self.assertEqual("GPIO21", module["config"]["i2c_sda_gpio"])
        self.assertEqual("GPIO9", module["config"]["i2c_scl_gpio"])
        chosen = self.module("state_checker", {"i2c_scl_gpio": "GPIO33"}, preset="esp32-s3-devkitc-1")
        self.assertEqual("GPIO33", chosen["config"]["i2c_scl_gpio"])
        classic = self.module("state_checker", {})
        self.assertEqual("GPIO22", classic["config"]["i2c_scl_gpio"])

    def test_chips_without_arduino_support_use_esp_idf(self):
        for board, expected in (({"preset": "esp32-c6-devkitc-1"}, "esp-idf"), ({"manual_board": "some-esp32-h2"}, "esp-idf"), ({"preset": "esp32-c3-devkitm-1"}, "arduino"), ({}, "arduino")):
            with self.subTest(board):
                module = self.module("credential_reader", READER, **board)
                self.assertEqual(expected, module["board"]["framework"])
                self.assertEqual(expected, self.builder["_esphome_framework_type"](module["board"]))

    def test_an_accepted_pin_reaches_the_firmware(self):
        module = self.module("relay", {"rf_gpio": "GPIO41"}, preset="esp32-s3-devkitc-1")
        self.assertIn("GPIO41", self.builder["_generate_relay_yaml"](module))
        module = self.module("state_checker", {"i2c_sda_gpio": "GPIO41", "i2c_scl_gpio": "GPIO42"}, preset="esp32-s3-devkitc-1")
        self.assertIn("GPIO41", self.builder["_generate_state_checker_yaml"](module))

    def test_the_wiring_preview_knows_the_same_pins(self):
        script = (
            'import { boardLayouts, chipOf } from "./www/home_alarm/components/esphome_wiring_model.js";'
            "const out = {}; for (const preset of process.argv.slice(1)) { const [l] = boardLayouts({ preset });"
            "out[preset] = { chip: chipOf({ preset }), pins: [l.left, l.leftInner, l.rightInner, l.right].flat()"
            '.filter(p => p?.startsWith("GPIO")).map(p => Number(p.slice(4))) }; } console.log(JSON.stringify(out));'
        )
        run = subprocess.run(["node", "--input-type=module", "-e", script, *CHIP_BOARDS], cwd=ROOT, capture_output=True, text=True, check=True)
        for board, seen in json.loads(run.stdout).items():
            rules = self.builder["_esphome_board_gpio_capabilities"]({"preset": board})
            with self.subTest(board):
                self.assertEqual(sorted(rules["exposed"]), sorted(seen["pins"]))
                self.assertEqual(rules["family"], seen["chip"].replace("-", "").lower())


if __name__ == "__main__":
    unittest.main()
