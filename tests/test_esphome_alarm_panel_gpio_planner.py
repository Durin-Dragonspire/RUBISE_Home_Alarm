from __future__ import annotations

import itertools
import unittest
from pathlib import Path

from tests.esphome_builder_harness import load_builder_namespace, make_module
from tests.test_esphome_builder_matrix import parse_esphome_yaml


class AlarmPanelGPIOPlannerTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()

    def module(self, config=None, board=None):
        return make_module(
            self.builder,
            "alarm_panel",
            "Planner Panel",
            config=config or {},
            board=board,
        )

    def generate(self, module):
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](module)
        return yaml_text, validation

    def test_rc522_fingerprint_and_buzzer_fit_every_supported_board(self):
        for preset in self.builder["_ESPHOME_BOARD_PRESETS"]:
            with self.subTest(board=preset["id"]):
                module = self.module(
                    {
                        "display_enabled": False,
                        "keypad_enabled": False,
                        "led_enabled": False,
                        "rc522_enabled": True,
                        "fingerprint_enabled": True,
                        "speaker_enabled": True,
                    },
                    {"preset": preset["id"], "manual_board": "", "framework": "arduino"},
                )
                plan = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"])
                self.assertTrue(plan["ok"], plan)
                self.assertEqual([], plan["risks"])
                self.assertEqual([], plan["unverified"])
                yaml_text, validation = self.generate(module)
                self.assertTrue(validation["ok"], validation)
                parsed = parse_esphome_yaml(yaml_text)
                self.assertIn("spi", parsed)
                self.assertIn("rc522_spi", parsed)
                self.assertIn("uart", parsed)
                self.assertIn("fingerprint_grow", parsed)

    def test_pins_placed_on_the_wiring_picture_survive_saving(self):
        config = self.module({"speaker_enabled": True})["config"]
        config["keypad_row_gpios"][0] = "GPIO4" if config["speaker_gpio"] != "GPIO4" else "GPIO16"
        keys = [f"keypad_{kind}_{n}" for kind in ("row", "col") for n in range(4)]
        keys += ["led_red_gpio", "led_green_gpio", "led_blue_gpio", "i2c_sda_gpio", "i2c_scl_gpio", "speaker_gpio"]
        config["gpio_assignment_sources"] = {key: "custom" for key in keys}
        saved = self.module(config)["config"]
        for key in ("keypad_row_gpios", "keypad_col_gpios", "led_red_gpio", "led_green_gpio", "led_blue_gpio", "speaker_gpio"):
            self.assertEqual(config[key], saved[key], key)

    def test_optional_module_power_set_never_auto_assigns_unsafe_or_duplicate_pins(self):
        keys = ("display_enabled", "keypad_enabled", "led_enabled", "speaker_enabled", "rc522_enabled", "fingerprint_enabled")
        for preset in self.builder["_ESPHOME_BOARD_PRESETS"]:
            rules = preset["gpio_capabilities"]
            reserved = set(rules["reserved"])
            bootstrap = set(rules["bootstrap"])
            uart_console = set(rules["uart_console"])
            for values in itertools.product((False, True), repeat=len(keys)):
                config = dict(zip(keys, values))
                module = self.module(config, {"preset": preset["id"], "manual_board": "", "framework": "arduino"})
                plan = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"])
                claimed = {}
                for item in plan["assignments"]:
                    gpio = item.get("gpio")
                    if not gpio or item["source"] != "automatic":
                        continue
                    number = int(gpio.removeprefix("GPIO"))
                    self.assertNotIn(number, reserved)
                    self.assertNotIn(number, bootstrap)
                    self.assertNotIn(number, uart_console)
                    owner = claimed.get(gpio)
                    if owner is not None:
                        self.assertEqual(owner, item.get("share_group"))
                        self.assertIsNotNone(owner)
                    claimed[gpio] = item.get("share_group")
                if plan["ok"]:
                    yaml_text, validation = self.generate(module)
                    self.assertTrue(validation["ok"], (preset["id"], config, validation))
                    parse_esphome_yaml(yaml_text)

    def test_spi_display_and_rc522_share_only_bus_lines(self):
        module = self.module(
            {
                "display_enabled": True,
                "display_preset": "ssd1306_spi_128x64",
                "keypad_enabled": False,
                "led_enabled": False,
                "speaker_enabled": False,
                "rc522_enabled": True,
                "fingerprint_enabled": False,
            }
        )
        plan = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"])
        self.assertTrue(plan["ok"], plan)
        self.assertEqual(["spi"], [entry["group"] for entry in plan["sharing"]])
        self.assertEqual(
            {"GPIO18", "GPIO19", "GPIO23"},
            set(plan["sharing"][0]["pins"]),
        )
        config = plan["config"]
        self.assertNotEqual(config["display_cs_gpio"], config["rc522_cs_gpio"])

    def test_custom_assignments_survive_replanning(self):
        module = self.module(
            {
                "display_enabled": False,
                "keypad_enabled": False,
                "led_enabled": False,
                "speaker_enabled": True,
                "speaker_gpio": "GPIO32",
                "gpio_assignment_sources": {"speaker_gpio": "custom"},
                "rc522_enabled": True,
            }
        )
        plan = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"], reapply=True)
        self.assertEqual("GPIO32", plan["config"]["speaker_gpio"])
        self.assertEqual("custom", plan["config"]["gpio_assignment_sources"]["speaker_gpio"])

    def test_disabled_modules_preserve_pin_values_and_provenance(self):
        module = self.module(
            {
                "display_enabled": False,
                "keypad_enabled": False,
                "led_enabled": False,
                "i2c_sda_gpio": "GPIO21",
                "gpio_assignment_sources": {"i2c_sda_gpio": "custom"},
            }
        )
        disabled_plan = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"])
        self.assertEqual("GPIO21", disabled_plan["config"]["i2c_sda_gpio"])
        self.assertEqual("custom", disabled_plan["config"]["gpio_assignment_sources"]["i2c_sda_gpio"])

        reenabled_config = {**disabled_plan["config"], "display_enabled": True}
        enabled_plan = self.builder["_plan_alarm_panel_gpios"](reenabled_config, module["board"], reapply=True)
        self.assertEqual("GPIO21", enabled_plan["config"]["i2c_sda_gpio"])
        self.assertEqual("custom", enabled_plan["config"]["gpio_assignment_sources"]["i2c_sda_gpio"])

    def test_legacy_rc522_default_migrates_as_automatic_but_custom_cs_is_preserved(self):
        legacy = self.module(
            {
                "display_enabled": False,
                "keypad_enabled": False,
                "led_enabled": False,
                "rc522_enabled": True,
                "rc522_cs_gpio": "GPIO5",
            }
        )
        legacy_plan = self.builder["_plan_alarm_panel_gpios"](legacy["config"], legacy["board"])
        self.assertEqual("automatic", legacy_plan["config"]["gpio_assignment_sources"]["rc522_cs_gpio"])
        self.assertEqual("GPIO27", legacy_plan["config"]["rc522_cs_gpio"])

        customized = self.module(
            {
                "display_enabled": False,
                "keypad_enabled": False,
                "led_enabled": False,
                "rc522_enabled": True,
                "rc522_cs_gpio": "GPIO32",
            }
        )
        custom_plan = self.builder["_plan_alarm_panel_gpios"](customized["config"], customized["board"])
        self.assertEqual("custom", custom_plan["config"]["gpio_assignment_sources"]["rc522_cs_gpio"])
        self.assertEqual("GPIO32", custom_plan["config"]["rc522_cs_gpio"])

    def test_disabled_display_and_led_generate_without_hardware_references(self):
        module = self.module({"display_enabled": False, "keypad_enabled": False, "led_enabled": False})
        yaml_text, validation = self.generate(module)
        self.assertTrue(validation["ok"], validation)
        self.assertNotIn("panel_display", yaml_text)
        self.assertNotIn("id(led_red)", yaml_text)
        self.assertNotIn("id(led_single_", yaml_text)
        parsed = parse_esphome_yaml(yaml_text)
        self.assertNotIn("display", parsed)
        self.assertNotIn("font", parsed)

    def test_legacy_button_migrates_to_press_and_gestures_are_exclusive(self):
        module = self.module(
            {
                "display_enabled": False,
                "keypad_enabled": False,
                "led_enabled": False,
                "action_buttons_enabled": True,
                "action_buttons": [
                    {"label": "Legacy", "action": "arm_home", "gpio": "GPIO13", "mode": "INPUT_PULLUP", "inverted": True},
                    {"id": "gestures", "label": "Gestures", "gpio": "GPIO14", "mode": "INPUT_PULLUP", "inverted": True,
                     "actions": {"press": "arm_home", "hold_3s": "arm_away", "hold_5s": "arm_night", "hold_10s": "disarm"}},
                ],
            }
        )
        legacy = module["config"]["action_buttons"][0]
        self.assertEqual("arm_home", legacy["actions"]["press"])
        self.assertEqual("noop", legacy["actions"]["hold_3s"])
        yaml_text, validation = self.generate(module)
        self.assertTrue(validation["ok"], validation)
        for minimum, maximum in (("50ms", "2999ms"), ("3s", "4999ms"), ("5s", "9999ms"), ("10s", "24h")):
            self.assertIn(f"min_length: {minimum}", yaml_text)
            self.assertIn(f"max_length: {maximum}", yaml_text)
        self.assertNotIn("script.execute: request_noop", yaml_text)

    def test_additional_gpio_requires_explicit_confirmation(self):
        base = {
            "display_enabled": False,
            "keypad_enabled": False,
            "led_enabled": False,
            "action_buttons_enabled": True,
            "action_buttons": [{"id": "extra", "label": "Extra", "gpio": "GPIO40", "mode": "INPUT_PULLUP", "inverted": True,
                                "actions": {"press": "wake_status", "hold_3s": "noop", "hold_5s": "noop", "hold_10s": "noop"}}],
            "gpio_assignment_sources": {"action_button_extra": "custom"},
        }
        module = self.module(base)
        validation = self.builder["_validate_esphome_module"](module)
        self.assertFalse(validation["ok"])
        self.assertTrue(any("between 0 and 39" in item or "not exposed" in item for item in validation["errors"]))
        confirmed = self.module({**base, "allow_unverified_board_gpios": True})
        validation = self.builder["_validate_esphome_module"](confirmed)
        self.assertTrue(validation["ok"], validation)
        self.assertTrue(any("confirmed custom-board override" in item for item in validation["warnings"]))

    def test_eight_buttons_receive_stable_unique_automatic_pins(self):
        buttons = [
            {
                "id": f"button_{index}",
                "label": f"Button {index}",
                "gpio": "",
                "mode": "INPUT_PULLUP",
                "inverted": True,
                "actions": {"press": "wake_status", "hold_3s": "noop", "hold_5s": "noop", "hold_10s": "noop"},
            }
            for index in range(8)
        ]
        module = self.module(
            {
                "display_enabled": False,
                "keypad_enabled": False,
                "led_enabled": False,
                "speaker_enabled": False,
                "rc522_enabled": False,
                "fingerprint_enabled": False,
                "action_buttons_enabled": True,
                "action_buttons": buttons,
            }
        )
        plan = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"])
        self.assertTrue(plan["ok"], plan)
        planned_buttons = plan["config"]["action_buttons"]
        self.assertEqual(8, len(planned_buttons))
        self.assertEqual(8, len({button["id"] for button in planned_buttons}))
        self.assertEqual(8, len({button["gpio"] for button in planned_buttons}))
        self.assertTrue(all(button["gpio"].startswith("GPIO") for button in planned_buttons))

    def test_authentication_warning_follows_local_and_backend_policy(self):
        def has_warning(action, local_policy, backend_policy):
            config = {
                "display_enabled": False,
                "keypad_enabled": False,
                "led_enabled": False,
                "speaker_enabled": False,
                "rc522_enabled": False,
                "fingerprint_enabled": False,
                "action_buttons_enabled": True,
                "action_buttons": [{
                    "id": "policy",
                    "label": "Policy",
                    "gpio": "GPIO13",
                    "mode": "INPUT_PULLUP",
                    "inverted": True,
                    "actions": {"press": action, "hold_3s": "noop", "hold_5s": "noop", "hold_10s": "noop"},
                }],
                "gpio_assignment_sources": {"action_button_policy": "custom"},
                "pin_required_for_arm": local_policy,
                "pin_required_for_disarm": local_policy,
            }
            validation = self.builder["_validate_esphome_module"](
                self.module(config),
                external_pin_policy=backend_policy,
            )
            return any("protected actions" in item for item in validation["warnings"])

        cases = (
            ("arm_home", "backend", "always_require_pin", True),
            ("arm_home", "backend", "no_pin_required", False),
            ("arm_home", "backend", "arm_without_pin", False),
            ("disarm", "backend", "arm_without_pin", True),
            ("arm_home", "always", "no_pin_required", True),
            ("disarm", "never", "always_require_pin", False),
        )
        for action, local_policy, backend_policy, expected in cases:
            with self.subTest(action=action, local=local_policy, backend=backend_policy):
                self.assertEqual(expected, has_warning(action, local_policy, backend_policy))

    def test_frontend_uses_real_values_and_dynamic_button_contract(self):
        source = (self.builder["ROOT"] / "www" / "home_alarm" / "components" / "esphome_builder.js").read_text(encoding="utf-8") if "ROOT" in self.builder else None
        if source is None:
            source = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "www" / "home_alarm" / "components" / "esphome_builder.js").read_text(encoding="utf-8")
        self.assertIn('data-current=${current}', source)
        self.assertIn('gpio_assignment_sources', source)
        self.assertIn('home_alarm/esphome_builder/gpio_plan', source)
        self.assertIn('hold_10s', source)
        self.assertIn('esphome.gpioPlanner.addButton', source)
        self.assertIn('allow_unverified_board_gpios', source)
        self.assertIn('requestId !== this._gpioPlanRequestId', source)
        wiring = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "www" / "home_alarm" / "components" / "esphome_wiring_model.js").read_text(encoding="utf-8")
        self.assertIn('buttons.map((b, i) => signal(', wiring)
        self.assertEqual(1, source.count('<span>${ui("clearGpios")}</span>'))
        self.assertNotIn('rc522_cs_gpio: [{ pin: 5', source)

        api_source = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "api.py").read_text(encoding="utf-8")
        self.assertIn('not isinstance(body, dict) or not isinstance(body.get("module"), dict)', api_source)


if __name__ == "__main__":
    unittest.main()
