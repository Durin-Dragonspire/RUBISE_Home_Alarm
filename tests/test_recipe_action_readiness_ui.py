from __future__ import annotations

import json
import re
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
CODES = (
    "action_target_not_registered",
    "action_target_unavailable",
    "action_capability_changed",
    "action_confirmation_required",
    "action_target_excluded",
    "action_validation_failed",
    "incomplete_action",
    "service_call_timeout",
)


def _catalog(name: str) -> dict:
    text = (ROOT / "www" / "home_alarm" / "i18n" / f"{name}.js").read_text(encoding="utf-8")
    return json.loads(re.search(r"export\s+default\s+(.+);\s*$", text, re.S).group(1))


class RecipeActionReadinessUiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.recipes = (ROOT / "www" / "home_alarm" / "components" / "recipes.js").read_text(encoding="utf-8")
        cls.api = (ROOT / "api.py").read_text(encoding="utf-8")

    def test_config_projection_marks_recipes_that_would_be_refused(self):
        payload = self.api.split("def _sensor_manager_payload", 1)[1].split("\ndef ", 1)[0]
        self.assertIn("apply_recipe_action_readiness(", payload)
        self.assertIn("_device_capability_registry_summary(hass, storage, allow_stale=True)", payload)

    def test_full_config_read_uses_live_availability_for_readiness(self):
        # Readiness must not read the summary cached by the previous request,
        # or a device that came back online stays "unavailable" for one read.
        snapshot = self.api.split("async def async_build_panel_config_snapshot", 1)[1].split("\nasync def ", 1)[0].split("\ndef ", 1)[0]
        build = snapshot.index("capability_summary = _device_capability_registry_summary(")
        self.assertIn("hass, storage, allow_stale=commit_scope", snapshot[build:build + 120])
        self.assertLess(build, snapshot.index('"sensor_manager": _sensor_manager_payload('))
        self.assertIn("hass, storage, capability_summary=capability_summary", snapshot)
        self.assertIn('"device_capability_registry": capability_summary,', snapshot)

    def test_action_summary_names_unregistered_devices_and_actions(self):
        view = (ROOT / "www/home_alarm/components/action_tag_view.js").read_text(encoding="utf-8")
        block = view.split("export function describeActions(", 1)[1].split("\nexport function", 1)[0]
        self.assertIn("hass?.states?.[action.entity_id]?.attributes?.friendly_name", block)
        self.assertIn("describeService(action, t)", block)
        self.assertIn("t(`deviceCapabilities.capabilities.${id}`)", view)
        self.assertIn('turn_on: "turnOn"', view)
        self.assertNotIn('${action.service || "?"}', block)

    def test_dependency_messages_explain_and_name_the_device(self):
        block = self.recipes.split("  _renderOperationalState(item) {", 1)[1].split("\n  }\n", 1)[0]
        self.assertIn("this._recipeCodeLabel(code)", block)
        self.assertIn("attributes?.friendly_name", block)
        self.assertIn("issue?.target_ids", block)

    def test_live_test_errors_use_the_same_labels(self):
        self.assertNotIn("msg: result?.error || result?.reason || null", self.recipes)
        self.assertEqual(2, self.recipes.count("msg: result?.error ? this._recipeCodeLabel(result.error)"))

    def test_every_refusal_reason_has_a_last_result_label(self):
        for locale in ("en", "de", "pt-PT", "ja"):
            results = _catalog(locale)["panel"]["recipes"]["results"]
            for code in CODES:
                self.assertTrue(results.get(code), f"{locale}: {code}")
        self.assertIn("Alarm Actions", _catalog("en")["panel"]["recipes"]["results"]["action_target_not_registered"])


if __name__ == "__main__":
    unittest.main()
