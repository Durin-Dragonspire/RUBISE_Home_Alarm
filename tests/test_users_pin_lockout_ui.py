from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
USERS_COMPONENT = ROOT / "www" / "home_alarm" / "components" / "users.js"
API_MODULE = ROOT / "api.py"


def _users_component_text() -> str:
    return USERS_COMPONENT.read_text(encoding="utf-8")


def _api_text() -> str:
    return API_MODULE.read_text(encoding="utf-8")


class UsersPinLockoutUITests(unittest.TestCase):
    def test_pin_lockout_section_renders_three_numeric_inputs(self):
        text = _users_component_text()
        section = text[text.index("_renderLockoutSettings") : text.index("_renderSosSettings")]

        self.assertEqual(section.count('type="number"'), 3)
        self.assertIn("max_failures", section)
        self.assertIn("initial_lockout_seconds", section)
        self.assertIn("multiplier", section)
        self.assertIn("users.lockout.units.failures", section)
        self.assertIn("users.lockout.units.seconds", section)
        self.assertIn("users.lockout.units.multiplier", section)
        self.assertIn("_saveLockout", section)

    def test_pin_lockout_save_validates_without_defaulting_blank_values(self):
        text = _users_component_text()
        save_block = text[text.index("_saveLockout") : text.index("_saveSos")]

        self.assertIn('f[key] === "" ? ""', save_block)
        self.assertIn("max: 50", save_block)
        self.assertIn("max: 86400", save_block)
        self.assertIn("max: 100", save_block)
        self.assertNotIn("parseInt(e.target.value, 10) || 5", text)
        self.assertNotIn("parseInt(e.target.value, 10) || 30", text)
        self.assertNotIn("parseFloat(e.target.value) || 2.0", text)

    def test_pin_lockout_api_bounds_match_ui(self):
        text = _api_text()
        validation_block = text[text.index('if section == "security"') : text.index('if section.startswith("recipes_")')]
        save_block = text[text.rindex('elif section == "security"') : text.index('elif section == "escalation"')]

        self.assertIn('("max_failures", 1, 50, int)', validation_block)
        self.assertIn('("initial_lockout_seconds", 1, 86400, int)', validation_block)
        self.assertIn('("multiplier", 1, 100, float)', validation_block)
        self.assertIn("min(50, max(1", save_block)
        self.assertIn("min(86400, max(1", save_block)
        self.assertIn("min(100.0, max(1.0", save_block)


if __name__ == "__main__":
    unittest.main()
