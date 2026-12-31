from __future__ import annotations

import asyncio
import importlib.util
import sys
import tempfile
import types
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_module():
    package_name = "_home_alarm_config_flow_security_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    config_entries = types.ModuleType("homeassistant.config_entries")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    selector_module = types.ModuleType("homeassistant.helpers.selector")
    issue_registry = types.ModuleType("homeassistant.helpers.issue_registry")

    class ConfigFlow:
        # No RUBISE storage exists unless a test points this at one.
        hass = types.SimpleNamespace(config=types.SimpleNamespace(
            path=lambda *parts: str(ROOT / "tests" / "no-such-config" / Path(*parts))
        ))

        def __init_subclass__(cls, domain=None, **kwargs):
            super().__init_subclass__()
            cls.domain = domain

        def _async_current_entries(self):
            return getattr(self, "current_entries", [])

        def async_abort(self, *, reason):
            return {"type": "abort", "reason": reason}

        def async_create_entry(self, *, title, data):
            return {"type": "create_entry", "title": title, "data": data}

        def async_show_form(self, **kwargs):
            return {"type": "form", **kwargs}

    class ConfigEntry:
        pass

    config_entries.ConfigFlow = ConfigFlow
    config_entries.ConfigEntry = ConfigEntry
    core.callback = lambda function: function
    selector_module.selector = lambda config: config
    helpers.selector = selector_module
    helpers.issue_registry = issue_registry
    homeassistant.config_entries = config_entries
    class Context:
        """Stand-in for homeassistant.core.Context (alarm events need it)."""

        def __init__(self, user_id=None, parent_id=None, id=None):
            self.user_id = user_id
            self.parent_id = parent_id
            self.id = id

    core.Context = Context
    homeassistant.core = core
    homeassistant.helpers = helpers
    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.config_entries"] = config_entries
    sys.modules["homeassistant.core"] = core
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.selector"] = selector_module
    sys.modules["homeassistant.helpers.issue_registry"] = issue_registry

    const_spec = importlib.util.spec_from_file_location(
        f"{package_name}.const", ROOT / "const.py"
    )
    const_module = importlib.util.module_from_spec(const_spec)
    sys.modules[const_spec.name] = const_module
    assert const_spec.loader is not None
    const_spec.loader.exec_module(const_module)

    options = types.ModuleType(f"{package_name}.options_flow")
    options.HomeAlarmOptionsFlow = type("HomeAlarmOptionsFlow", (), {})
    sys.modules[options.__name__] = options

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.config_flow", ROOT / "config_flow.py"
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module, const_module


config_flow, const = _load_module()


class ConfigFlowSecurityTests(unittest.TestCase):
    def test_first_step_requires_password_masked_pin_and_confirmation(self):
        flow = config_flow.HomeAlarmConfigFlow()
        result = asyncio.run(flow.async_step_user())
        self.assertEqual(result["type"], "form")
        schema_text = repr(result["data_schema"].schema)
        self.assertIn("admin_pin", schema_text)
        self.assertIn("admin_pin_confirmation", schema_text)
        self.assertIn("password", schema_text)

    def test_rejects_short_weak_and_mismatched_pins(self):
        for pin, confirmation, expected_field in (
            ("1234", "1234", "admin_pin"),
            ("123456", "123456", "admin_pin"),
            ("246810", "246811", "admin_pin_confirmation"),
        ):
            flow = config_flow.HomeAlarmConfigFlow()
            result = asyncio.run(flow.async_step_user({
                "admin_pin": pin,
                "admin_pin_confirmation": confirmation,
            }))
            self.assertEqual(result["type"], "form")
            self.assertIn(expected_field, result["errors"])

    def test_saved_users_keep_their_pins_and_no_new_pin_is_asked(self):
        with tempfile.TemporaryDirectory() as directory:
            stored = Path(directory) / ".storage" / "home_alarm_storage"
            stored.parent.mkdir()
            stored.write_text("{}", encoding="utf-8")
            flow = config_flow.HomeAlarmConfigFlow()
            flow.hass = types.SimpleNamespace(config=types.SimpleNamespace(
                path=lambda *parts: str(Path(directory, *parts))
            ))
            notice = asyncio.run(flow.async_step_user())
            self.assertEqual((notice["type"], notice["step_id"]), ("form", "existing_data"))
            self.assertEqual(notice["data_schema"].schema, {})
            # A PIN typed into a first step opened earlier is not taken either.
            late = asyncio.run(flow.async_step_user({
                "admin_pin": "246810", "admin_pin_confirmation": "246810",
            }))
            self.assertEqual(late["step_id"], "existing_data")
            disclaimer = asyncio.run(flow.async_step_existing_data({}))
            self.assertEqual(disclaimer["step_id"], "disclaimer")
            entry = asyncio.run(flow.async_step_disclaimer({"accept_disclaimer": True}))
        self.assertEqual(entry["type"], "create_entry")
        self.assertNotIn("initial_admin_pin_hash", entry["data"])

    def test_every_setup_language_explains_that_existing_pins_stay(self):
        import json
        files = [ROOT / "strings.json", *(ROOT / "translations").glob("*.json")]
        for path in files:
            step = json.loads(path.read_text(encoding="utf-8"))["config"]["step"]["existing_data"]
            self.assertTrue(step["title"] and "RUBISE" in step["description"], path.name)

    def _pin_accepted(self):
        flow = config_flow.HomeAlarmConfigFlow()
        result = asyncio.run(flow.async_step_user({
            "admin_pin": "246810",
            "admin_pin_confirmation": "246810",
        }))
        return flow, result

    def test_a_valid_pin_leads_to_the_safety_notice(self):
        _, result = self._pin_accepted()
        self.assertEqual((result["type"], result["step_id"]), ("form", "disclaimer"))
        self.assertIn("accept_disclaimer", repr(result["data_schema"].schema))
        self.assertTrue(result["description_placeholders"]["url"].endswith("/DISCLAIMER.md"))

    def test_setup_cannot_finish_without_accepting_the_notice(self):
        flow, _ = self._pin_accepted()
        for answer in ({}, {"accept_disclaimer": False}, {"accept_disclaimer": "yes"}):
            result = asyncio.run(flow.async_step_disclaimer(answer))
            self.assertEqual(result["type"], "form", answer)
            self.assertEqual(result["errors"], {"accept_disclaimer": "disclaimer_required"}, answer)

    def test_the_notice_step_cannot_be_reached_without_a_pin(self):
        flow = config_flow.HomeAlarmConfigFlow()
        result = asyncio.run(flow.async_step_disclaimer({"accept_disclaimer": True}))
        self.assertEqual((result["type"], result["step_id"]), ("form", "user"))

    def test_success_stores_only_a_verifiable_hash_and_the_acceptance(self):
        flow, _ = self._pin_accepted()
        result = asyncio.run(flow.async_step_disclaimer({"accept_disclaimer": True}))
        self.assertEqual(result["type"], "create_entry")
        self.assertEqual(set(result["data"]),
                         {"initial_admin_pin_hash", "disclaimer_version", "disclaimer_accepted_at"})
        stored = result["data"]["initial_admin_pin_hash"]
        self.assertTrue(const.verify_pin("246810", stored))
        self.assertNotIn("246810", repr(result["data"]))
        self.assertEqual("1.0", result["data"]["disclaimer_version"])
        self.assertRegex(result["data"]["disclaimer_accepted_at"], r"^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+00:00$")

    def test_existing_entry_still_aborts_before_collecting_a_pin(self):
        flow = config_flow.HomeAlarmConfigFlow()
        flow.current_entries = [object()]
        result = asyncio.run(flow.async_step_user())
        self.assertEqual(result, {"type": "abort", "reason": "single_instance_allowed"})


if __name__ == "__main__":
    unittest.main()