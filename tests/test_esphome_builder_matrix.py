from __future__ import annotations

import re
import unittest

import yaml

from tests.esphome_builder_harness import load_builder_namespace, make_module


class ESPHomeSafeLoader(yaml.SafeLoader):
    """Load ESPHome YAML while preserving custom-tag payloads."""


def _construct_esphome_tag(loader, _tag_suffix, node):
    if isinstance(node, yaml.ScalarNode):
        return loader.construct_scalar(node)
    if isinstance(node, yaml.SequenceNode):
        return loader.construct_sequence(node)
    return loader.construct_mapping(node)


ESPHomeSafeLoader.add_multi_constructor("!", _construct_esphome_tag)


def parse_esphome_yaml(value):
    return yaml.load(value, Loader=ESPHomeSafeLoader)


class ESPHomeBuilderMatrixTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()

    def generate(self, module, *, sensors=None, ui_clock_format=None, pin_policy=None):
        yaml_text, secrets, validation = self.builder["_generate_esphome_yaml"](
            module,
            managed_sensor_ids=sensors,
            ui_clock_format=ui_clock_format,
            external_pin_policy=pin_policy,
        )
        self.assertTrue(validation["ok"], validation)
        self.assertIsNotNone(yaml_text)
        return yaml_text, secrets, validation

    def test_default_state_checker_reports_each_missing_sensor_assignment(self):
        module = make_module(self.builder, "state_checker", "State Checker")
        validation = self.builder["_validate_esphome_module"](module, for_generation=True)
        missing = [error for error in validation["errors"] if "must be assigned" in error]
        self.assertEqual(14, len(missing))

    def test_unknown_board_preset_fails_validation_unless_manual_board_given(self):
        module = make_module(self.builder, "relay", "Relay",
                             board={"preset": "nope", "manual_board": "", "framework": "esp-idf"})
        validation = self.builder["_validate_esphome_module"](module, for_generation=True)
        self.assertIn("Unknown board preset; choose a listed board or enter a manual board id", validation["errors"])
        module["board"]["manual_board"] = "esp32-s3-devkitc-1"
        validation = self.builder["_validate_esphome_module"](module, for_generation=True)
        self.assertNotIn("Unknown board preset; choose a listed board or enter a manual board id", validation["errors"])

    def test_minimal_state_checker_is_deterministic_and_structurally_valid(self):
        module = make_module(self.builder, "state_checker", "State Checker")
        module["config"]["led_count"] = 1
        module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
        first, _, _ = self.generate(module, sensors={"front_door"})
        second, _, _ = self.generate(module, sensors={"front_door"})
        self.assertEqual(first, second)
        parsed = parse_esphome_yaml(first)
        self.assertIn("display", parsed)
        self.assertIn("output", parsed)
        self.assertNotIn("mqtt", parsed)
        for service in self.builder["_STATE_CHECKER_SERVICE_PROFILE"]["outgoing"]:
            self.assertIn(f"action: {service}", first)

    def test_state_checker_inherits_global_clock_format(self):
        module = make_module(self.builder, "state_checker", "State Checker")
        module["config"]["led_count"] = 1
        module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
        twelve_hour, _, _ = self.generate(
            module,
            sensors={"front_door"},
            ui_clock_format="12h",
        )
        twenty_four_hour, _, _ = self.generate(
            module,
            sensors={"front_door"},
            ui_clock_format="24h",
        )
        self.assertIn('"%I:%M %p"', twelve_hour)
        self.assertIn('"%H:%M"', twenty_four_hour)

    def test_relay_is_deterministic_and_has_safe_receiver_contract(self):
        module = make_module(self.builder, "relay", "Alarm Relay")
        first, _, _ = self.generate(module)
        second, _, _ = self.generate(module)
        self.assertEqual(first, second)
        parsed = parse_esphome_yaml(first)
        self.assertIn("remote_receiver", parsed)
        self.assertNotIn("mqtt", parsed)
        self.assertNotIn("service: alarm_state_update", first)
        self.assertIn("action: home_alarm.alarm_relay_rf_sensor_event", first)
        self.assertIn("action: home_alarm.alarm_relay_relay_transport_probe", first)
        self.assertEqual("v4", parsed["esphome"]["project"]["version"])
        self.assertNotIn("switch:", parsed)

    def test_every_advertised_logger_level_is_preserved_for_every_role(self):
        verbose_levels = {"DEBUG", "VERBOSE", "VERY_VERBOSE"}
        for module_type in (
            "relay",
            "state_checker",
            "alarm_panel",
            "credential_reader",
        ):
            for level in self.builder["_ESPHOME_LOG_LEVELS"]:
                with self.subTest(module=module_type, logger_level=level):
                    module = make_module(
                        self.builder,
                        module_type,
                        f"{level} {module_type}",
                        config={"logger_level": level},
                    )
                    sensors = None
                    if module_type == "state_checker":
                        module["config"]["led_count"] = 1
                        module["config"]["led_slots"][0][
                            "managed_sensor_id"
                        ] = "front_door"
                        sensors = {"front_door"}
                    generated, _, _ = self.generate(module, sensors=sensors)
                    logger = parse_esphome_yaml(generated)["logger"]
                    self.assertEqual(level, logger["level"])
                    self.assertEqual(
                        115200 if level in verbose_levels else 0,
                        logger["baud_rate"],
                    )
                    if level == "NONE":
                        self.assertTrue(
                            all(value == "NONE" for value in logger["logs"].values()),
                            logger["logs"],
                        )

    def test_fingerprint_diagnostics_never_elevates_selected_logger_level(self):
        module = make_module(
            self.builder,
            "credential_reader",
            "Quiet fingerprint reader",
            config={
                "logger_level": "ERROR",
                "fingerprint_enabled": True,
                "fingerprint_diagnostics_enabled": True,
                "fingerprint_module_security_method": "unprotected_native",
            },
        )
        generated, _, _ = self.generate(module)
        logger = parse_esphome_yaml(generated)["logger"]
        self.assertEqual("ERROR", logger["level"])
        self.assertEqual(0, logger["baud_rate"])
        self.assertEqual("ERROR", logger["logs"]["fingerprint_grow"])

    def test_relay_requires_integrated_rf_bridge(self):
        integrated = make_module(self.builder, "relay", "Integrated RF")
        integrated_yaml, _, _ = self.generate(integrated)
        self.assertIn("action: home_alarm.integrated_rf_rf_sensor_event", integrated_yaml)

        standalone = make_module(
            self.builder,
            "relay",
            "Standalone RF",
            config={"rf_bridge_target": "standalone"},
        )
        standalone_yaml, _, validation = self.builder["_generate_esphome_yaml"](
            standalone
        )
        self.assertIsNone(standalone_yaml)
        self.assertFalse(validation["ok"])
        self.assertTrue(any("archived" in error for error in validation["errors"]))

    def test_all_advertised_boards_generate_each_module_type(self):
        for preset in self.builder["_ESPHOME_BOARD_PRESETS"]:
            for module_type in ("relay", "state_checker", "alarm_panel", "credential_reader"):
                with self.subTest(board=preset["id"], module=module_type):
                    board = {
                        "preset": preset["id"],
                        "manual_board": "",
                        "framework": "arduino" if module_type != "relay" else preset["framework"],
                    }
                    module = make_module(
                        self.builder,
                        module_type,
                        f"{preset['label']} {module_type}",
                        board=board,
                    )
                    sensors = None
                    if module_type == "state_checker":
                        module["config"]["led_count"] = 1
                        module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
                        sensors = {"front_door"}
                    # A keypad, display and RGB LED need 13 pins; the small boards say so.
                    if module_type == "alarm_panel" and len(preset["gpio_capabilities"]["safe_output"]) < 13:
                        errors = self.builder["_validate_esphome_module"](module)["errors"]
                        self.assertIn("No safe GPIO remains for", errors[0])
                        module["config"].update({"keypad_enabled": False, "led_enabled": False})
                    generated, _, _ = self.generate(module, sensors=sensors)
                    parsed = parse_esphome_yaml(generated)
                    self.assertEqual(preset["board"], parsed["esp32"]["board"])

    def test_all_roles_stamp_the_generated_and_running_firmware_version(self):
        version = self.builder["_ESPHOME_YAML_GENERATOR_VERSION"]
        project_names = self.builder["_ESPHOME_PROJECT_NAMES"]
        for module_type in ("relay", "state_checker", "alarm_panel", "credential_reader"):
            with self.subTest(module=module_type):
                expected_version = (
                    self.builder["_ESPHOME_RELAY_YAML_GENERATOR_VERSION"]
                    if module_type == "relay"
                    else version
                )
                module = make_module(self.builder, module_type, f"Versioned {module_type}")
                sensors = None
                if module_type == "state_checker":
                    module["config"]["led_count"] = 1
                    module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
                    sensors = {"front_door"}
                generated, _, _ = self.generate(module, sensors=sensors)
                parsed = parse_esphome_yaml(generated)

                self.assertTrue(
                    generated.startswith(
                        "## Generated by RUBISE Home Alarm ESPHome YAML Builder\n"
                        f"## RUBISE YAML version: {expected_version}\n"
                    ),
                    generated[:160],
                )
                self.assertEqual(
                    {"name": project_names[module_type], "version": expected_version},
                    parsed["esphome"]["project"],
                )

    def test_all_roles_carry_the_guideline_comment_in_the_header(self):
        comment = self.builder["_ESPHOME_YAML_GUIDELINE_COMMENT"]
        self.assertTrue(comment.isascii())
        self.assertTrue(all(line.startswith("## ") for line in comment.splitlines()))
        for module_type in ("relay", "state_checker", "alarm_panel", "credential_reader"):
            with self.subTest(module=module_type):
                module = make_module(self.builder, module_type, f"Guideline {module_type}")
                sensors = None
                if module_type == "state_checker":
                    module["config"]["led_count"] = 1
                    module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
                    sensors = {"front_door"}
                generated, _, _ = self.generate(module, sensors=sensors)
                parse_esphome_yaml(generated)

                header = generated.split("\nsubstitutions:\n", 1)[0]
                self.assertTrue(header.endswith("\n" + comment), header)
                self.assertTrue(all(line.startswith("## ") for line in header.splitlines()), header)
                self.assertEqual(1, generated.count(comment))

    def test_all_roles_bound_setup_ap_ssids_by_utf8_bytes(self):
        long_names = (
            "Credential Reader 2 Fingerprint Terminal",
            "Leitor de credenciais " + ("🔐" * 12),
        )
        for module_type in ("relay", "state_checker", "alarm_panel", "credential_reader"):
            for friendly_name in long_names:
                with self.subTest(module=module_type, friendly_name=friendly_name):
                    module = make_module(
                        self.builder,
                        module_type,
                        friendly_name,
                        config={"friendly_name": friendly_name},
                    )
                    sensors = None
                    if module_type == "state_checker":
                        module["config"]["led_count"] = 1
                        module["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
                        sensors = {"front_door"}
                    generated, _, validation = self.generate(module, sensors=sensors)
                    ssid = parse_esphome_yaml(generated)["wifi"]["ap"]["ssid"]
                    self.assertLessEqual(len(ssid.encode("utf-8")), 32)
                    self.assertTrue(ssid.endswith(" Setup"), ssid)
                    self.assertRegex(ssid, r"-[0-9a-f]{6} Setup$")
                    self.assertTrue(any("limited to 32 bytes" in warning for warning in validation["warnings"]))

    def test_short_setup_ap_ssids_remain_unchanged(self):
        self.assertEqual(
            "Alarm Relay Setup",
            self.builder["_esphome_setup_ap_ssid"]("Alarm Relay"),
        )

    def test_long_setup_ap_ssids_are_deterministic_and_distinct(self):
        build = self.builder["_esphome_setup_ap_ssid"]
        first = build("Credential Reader With A Very Long Shared Prefix One")
        repeated = build("Credential Reader With A Very Long Shared Prefix One")
        second = build("Credential Reader With A Very Long Shared Prefix Two")
        self.assertEqual(first, repeated)
        self.assertNotEqual(first, second)
        self.assertLessEqual(len(first.encode("utf-8")), 32)
        self.assertLessEqual(len(second.encode("utf-8")), 32)

    def test_all_roles_reject_setup_ap_passwords_over_esphome_limit(self):
        for module_type in ("relay", "state_checker", "alarm_panel", "credential_reader"):
            with self.subTest(module=module_type):
                module = make_module(
                    self.builder,
                    module_type,
                    f"{module_type} password boundary",
                    config={
                        "ap_open": False,
                        "ap_password_value": "x" * 65,
                    },
                )
                validation = self.builder["_validate_esphome_module"](
                    module,
                    for_generation=True,
                )
                self.assertIn(
                    "Setup AP password must be at most 64 characters long",
                    validation["errors"],
                )

    def test_all_roles_use_current_api_action_string_contract(self):
        """Generated lambdas must work with ESPHome StringRef and std::string."""
        modules = [
            (make_module(self.builder, "relay", "String Relay"), None),
            (make_module(self.builder, "alarm_panel", "String Alarm Panel"), None),
            (make_module(self.builder, "credential_reader", "String Credential Reader"), None),
        ]
        state_checker = make_module(self.builder, "state_checker", "String State Checker")
        state_checker["config"]["led_count"] = 1
        state_checker["config"]["led_slots"][0]["managed_sensor_id"] = "front_door"
        modules.append((state_checker, {"front_door"}))

        for module, sensors in modules:
            with self.subTest(role=module["type"]):
                generated, _, _ = self.generate(module, sensors=sensors)
                self.assertIn(f"## Module type: {module['type'].replace('_', ' ').title()}", generated)
                self.assertNotIn(".str()", generated)
                self.assertIn("api:", generated)
                self.assertNotIn("services:", generated)
                self.assertNotIn("- service:", generated)
                self.assertNotIn("homeassistant.service:", generated)
                if module["type"] == "relay":
                    self.assertIn("homeassistant.action:", generated)
                else:
                    self.assertIn("actions:", generated)

        alarm_yaml, _, _ = self.generate(modules[1][0])
        self.assertIn('std::string kind = update_kind.empty()', alarm_yaml)
        self.assertIn('alarm_state.find("armed") == 0', alarm_yaml)
        self.assertNotIn("alarm_state.rfind", alarm_yaml)

    def test_full_state_checker_sensor_map_generates_all_outputs(self):
        module = make_module(self.builder, "state_checker", "Full State Checker")
        sensor_ids = {f"sensor_{index}" for index in range(1, 15)}
        for index, sensor_id in enumerate(sorted(sensor_ids)):
            module["config"]["led_slots"][index]["managed_sensor_id"] = sensor_id
        generated, _, _ = self.generate(module, sensors=sensor_ids)
        parsed = parse_esphome_yaml(generated)
        self.assertEqual(14, len(parsed["output"]))
        self.assertEqual(14, len(parsed["switch"]))

    def test_secret_mode_keeps_credentials_out_of_main_yaml(self):
        module = make_module(self.builder, "relay", "Secret Relay")
        module["config"].update({
            "credential_mode": "secrets",
            "ota_auth_mode": "password",
            "ap_open": False,
            "api_secret_name": "secret_relay_api_key",
            "ota_secret_name": "secret_relay_ota_password",
            "ap_secret_name": "secret_relay_ap_password",
            "api_key_value": "QUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUE=",
            "ota_password_value": "ota-password-value",
            "ap_password_value": "setup-password-value",
        })
        generated, secrets, _ = self.generate(module)
        self.assertIn("!secret secret_relay_api_key", generated)
        self.assertNotIn("ota-password-value", generated)
        self.assertNotIn("setup-password-value", generated)
        self.assertIn('secret_relay_ota_password: "ota-password-value"', secrets)

    def test_alarm_panel_optional_hardware_sections_generate_together(self):
        module = make_module(
            self.builder,
            "alarm_panel",
            "Expanded Alarm Panel",
            config={
                "keypad_enabled": False,
                "led_type": "single",
                "single_led_count": 1,
                "single_leds": [{"gpio": "GPIO32", "color": "red"}],
                "speaker_enabled": True,
                "speaker_gpio": "GPIO33",
                "rc522_enabled": True,
                "spi_clk_gpio": "GPIO18",
                "spi_mosi_gpio": "GPIO23",
                "spi_miso_gpio": "GPIO19",
                "rc522_cs_gpio": "GPIO5",
                "fingerprint_enabled": True,
                "fingerprint_uart_tx_gpio": "GPIO25",
                "fingerprint_uart_rx_gpio": "GPIO26",
                "fingerprint_sensing_gpio": "GPIO27",
            },
        )
        generated, _, _ = self.generate(module)
        parsed = parse_esphome_yaml(generated)
        self.assertIn("rc522_spi", parsed)
        self.assertIn("fingerprint_grow", parsed)
        output_ids = {item.get("id") for item in parsed.get("output", [])}
        switch_ids = {item.get("id") for item in parsed.get("switch", [])}
        script_ids = {item.get("id") for item in parsed.get("script", [])}
        self.assertIn("alarm_buzzer_out", output_ids)
        self.assertIn("alarm_buzzer", switch_ids)
        self.assertIn("speaker_beep", script_ids)
        self.assertNotIn("matrix_keypad", parsed)

    def test_alarm_panel_command_result_contract_and_clock_modes(self):
        expected_variables = (
            "result",
            "action",
            "reason",
            "message",
            "lockout_seconds",
            "ts",
        )
        for clock_format in ("auto", "12h", "24h"):
            with self.subTest(clock_format=clock_format):
                module = make_module(
                    self.builder,
                    "alarm_panel",
                    f"Alarm Panel {clock_format}",
                    config={"clock_format": clock_format},
                )
                generated, _, _ = self.generate(module, ui_clock_format="12h")
                parsed = parse_esphome_yaml(generated)
                self.assertIn("display", parsed)
                self.assertIn("matrix_keypad", parsed)
                self.assertNotIn("mqtt", parsed)
                command_result = next(
                    item
                    for item in parsed["api"]["actions"]
                    if item.get("action") == "command_result"
                )
                self.assertEqual(expected_variables, tuple(command_result["variables"]))

    def test_a_t_display_without_a_backlight_pin_never_shares_gpio4(self):
        # ESPHome takes GPIO4 for the light of this display when the firmware names no pin.
        preset = {"display_preset": "st7789v_ttgo_135x240", "led_enabled": True}
        module = make_module(self.builder, "alarm_panel", "T-Display", config={**preset, "keypad_size": "3x3"})
        plan = self.builder["_plan_alarm_panel_gpios"](module["config"], module["board"])
        self.assertNotIn("GPIO4", [item["gpio"] for item in plan["assignments"]])
        for board, chosen in (("lolin_s2_mini", {}), ("esp32dev", {"speaker_enabled": True, "speaker_gpio": "GPIO4", "gpio_assignment_sources": {"speaker_gpio": "custom"}, "keypad_enabled": False})):
            with self.subTest(board=board):
                module = make_module(
                    self.builder, "alarm_panel", "Panel", config={**preset, "led_enabled": False, **chosen},
                    board={"preset": board, "manual_board": "", "framework": "esp-idf"},
                )
                generated, _, _ = self.generate(module)
                self.assertRegex(generated, r"\bGPIO4\b")
                self.assertIn("    backlight_pin: false\n", generated)

    def test_display_matrix_generates_without_unresolved_placeholders(self):
        pin_sets = {
            "ssd1306_i2c_128x64": {},
            "sh1106_i2c_128x64": {},
            "ssd1306_i2c_128x32": {},
            "ssd1306_spi_128x64": {
                "spi_clk_gpio": "GPIO4",
                "spi_mosi_gpio": "GPIO19",
                "display_cs_gpio": "GPIO21",
                "display_dc_gpio": "GPIO22",
                "keypad_enabled": False,
            },
            "st7789v_ttgo_135x240": {
                "spi_clk_gpio": "GPIO4",
                "spi_mosi_gpio": "GPIO19",
                "display_cs_gpio": "GPIO21",
                "display_dc_gpio": "GPIO22",
                "display_reset_gpio": "GPIO23",
                "keypad_enabled": False,
            },
        }
        for preset, overrides in pin_sets.items():
            with self.subTest(display=preset):
                module = make_module(
                    self.builder,
                    "alarm_panel",
                    f"Panel {preset}",
                    config={"display_preset": preset, **overrides},
                )
                generated, _, _ = self.generate(module)
                self.assertFalse(self.builder["_find_unresolved_yaml_placeholders"](generated))
                parse_esphome_yaml(generated)

    def test_duplicate_identity_and_gpio_conflicts_are_rejected(self):
        module = make_module(self.builder, "alarm_panel", "Panel One")
        duplicate = make_module(self.builder, "alarm_panel", "Panel Two")
        duplicate["id"] = "other"
        duplicate["config"]["device_slug"] = module["config"]["device_slug"]
        validation = self.builder["_validate_esphome_module"](
            duplicate,
            existing_modules=[module, duplicate],
            existing_id=duplicate["id"],
        )
        self.assertFalse(validation["ok"])
        self.assertTrue(any("device slug" in error.lower() for error in validation["errors"]))

        module["config"]["keypad_row_gpios"][0] = module["config"]["i2c_sda_gpio"]
        validation = self.builder["_validate_esphome_module"](module)
        self.assertFalse(validation["ok"])
        self.assertTrue(any("duplicate GPIOs" in error for error in validation["errors"]))

    def test_duplicate_identity_is_unique_and_deleted_public_identity_is_reusable(self):
        original = make_module(self.builder, "relay", "Alarm Relay 1")
        assigned_original = self.builder["_assign_unique_esphome_builder_identity"](
            original,
            [],
        )

        duplicate = make_module(self.builder, "relay", "Alarm Relay 1")
        duplicate["id"] = "duplicate"
        assigned_duplicate = self.builder["_assign_unique_esphome_builder_identity"](
            duplicate,
            [assigned_original],
        )
        self.assertNotEqual(assigned_original["id"], assigned_duplicate["id"])
        self.assertNotEqual(assigned_original["label"], assigned_duplicate["label"])
        self.assertNotEqual(
            assigned_original["config"]["device_slug"],
            assigned_duplicate["config"]["device_slug"],
        )

        replacement = make_module(self.builder, "relay", "Alarm Relay 1")
        replacement["id"] = "replacement"
        assigned_replacement = self.builder["_assign_unique_esphome_builder_identity"](
            replacement,
            [],
        )
        self.assertEqual("Alarm Relay 1", assigned_replacement["label"])
        self.assertEqual("alarm-relay-1", assigned_replacement["config"]["device_slug"])

    def test_legacy_arduino_board_alias_migrates_deterministically(self):
        legacy = make_module(
            self.builder,
            "relay",
            "Legacy Relay",
            board={
                "preset": "esp32dev_arduino",
                "manual_board": "",
                "framework": "",
            },
        )
        first = self.builder["_normalize_esphome_module"](legacy, existing=legacy)
        second = self.builder["_normalize_esphome_module"](first, existing=first)
        self.assertEqual("esp32dev", first["board"]["preset"])
        self.assertEqual("arduino", first["board"]["framework"])
        self.assertEqual(first, second)

    def test_saved_definition_round_trip_preserves_effective_configuration(self):
        module = make_module(
            self.builder,
            "alarm_panel",
            "Round Trip Panel",
            config={
                "clock_format": "12h",
                "keypad_enabled": False,
                "speaker_enabled": True,
                "speaker_gpio": "GPIO33",
                "future_extension": {"enabled": True},
            },
        )
        reloaded = self.builder["_normalize_esphome_module"](module, existing=module)
        self.assertEqual(module, reloaded)
        self.assertEqual({"enabled": True}, reloaded["config"]["future_extension"])
        first, first_secrets, _ = self.generate(module, ui_clock_format="24h")
        second, second_secrets, _ = self.generate(reloaded, ui_clock_format="24h")
        self.assertEqual(first, second)
        self.assertEqual(first_secrets, second_secrets)

    def test_hostile_labels_remain_yaml_and_cpp_safe(self):
        module = make_module(
            self.builder,
            "alarm_panel",
            "Painel de Entrada",
            config={
                "friendly_name": 'Painel: d\'entrada "Norte"',
                "display_messages": {
                    "startup_title": 'Pronto: d\'entrada "Norte"',
                    "startup_line1": "Linha um",
                },
            },
        )
        generated, _, _ = self.generate(module)
        parsed = parse_esphome_yaml(generated)
        self.assertEqual('Painel: d\'entrada "Norte"', parsed["esphome"]["friendly_name"])
        self.assertEqual('Painel: d\'entrada "Norte" Setup', parsed["wifi"]["ap"]["ssid"])
        self.assertNotRegex(generated, re.compile(r"\$[A-Za-z_][A-Za-z0-9_]*"))

    def test_multiline_labels_are_rejected_before_generation(self):
        module = make_module(
            self.builder,
            "alarm_panel",
            "Alarm Panel",
            config={"friendly_name": "Alarm Panel\nInjected YAML"},
        )
        validation = self.builder["_validate_esphome_module"](module, for_generation=True)
        self.assertFalse(validation["ok"])
        self.assertIn("Friendly device name must be a single line", validation["errors"])


class PinClashTests(unittest.TestCase):
    """A pin used twice is named as on the page, not by its stored key."""

    def test_both_uses_are_named(self):
        ns = load_builder_namespace()
        panel = make_module(ns, "alarm_panel", "Keypad")
        config = panel["config"]
        config["keypad_row_gpios"][0] = config["keypad_row_gpios"][1] = "GPIO14"
        config["gpio_assignment_sources"].update(keypad_row_0="custom", keypad_row_1="custom")
        errors = ns["_validate_esphome_module"](panel, managed_sensor_ids=set())["errors"]
        self.assertIn(
            "GPIO14 is assigned to both Keypad row 1 and Keypad row 2; duplicate GPIOs are not allowed", errors)
        plan = ns["_plan_alarm_panel_gpios"](config, panel["board"])
        self.assertEqual(["GPIO14 is assigned to both Keypad row 1 and Keypad row 2."], plan["conflicts"])

    def test_every_kind_of_pin_has_a_name(self):
        name = load_builder_namespace()["_esphome_pin_name"]
        self.assertEqual(
            ["LED slot 3", "I2C SDA", "Display CS", "LED red", "RC522 reset", "Speaker", "Action button 2"],
            [name(key) for key in ("led_slot_2", "i2c_sda_gpio", "display_cs_gpio", "led_red_gpio",
                                   "rc522_reset_gpio", "speaker_gpio", "action_button_2")])


class ModuleNameTests(unittest.TestCase):
    """A name that is taken keeps the person's words and gets a number."""

    def setUp(self):
        self.ns = load_builder_namespace()

    def assign(self, label, existing):
        modules = [{"id": str(i), "label": name, "config": {"device_slug": self.ns["_slugify_esphome"](name)}}
                   for i, name in enumerate(existing)]
        module = {"id": "new", "type": "relay", "label": label, "config": {"friendly_name": label}}
        return self.ns["_assign_unique_esphome_builder_identity"](module, modules)

    def test_a_taken_name_is_numbered_instead_of_replaced(self):
        module = self.assign("Hall radio", ["Hall radio"])
        self.assertEqual("Hall radio 2", module["label"])
        self.assertEqual("hall-radio-2", module["config"]["device_slug"])
        self.assertEqual("Hall radio 2", module["config"]["friendly_name"])
        self.assertEqual("Hall radio 3", self.assign("hall radio", ["Hall radio", "Hall radio 2"])["label"].capitalize())

    def test_free_and_default_names_are_unchanged(self):
        self.assertEqual("Hall radio", self.assign("Hall radio", ["Porch"])["label"])
        self.assertEqual("Alarm Relay 1", self.assign("", ["Porch"])["label"])
        self.assertEqual("Alarm Relay 2", self.assign("Alarm Relay 1", ["Alarm Relay 1"])["label"])


if __name__ == "__main__":
    unittest.main()
