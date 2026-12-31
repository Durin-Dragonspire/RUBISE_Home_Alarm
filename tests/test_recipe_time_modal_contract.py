from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
RECIPES = (ROOT / "www" / "home_alarm" / "components" / "recipes.js").read_text(encoding="utf-8")
LOCATION_MAP = (ROOT / "www" / "home_alarm" / "components" / "location_map_dialog.js").read_text(encoding="utf-8")
SENSOR_ALERTS = (ROOT / "www" / "home_alarm" / "components" / "sensor_alerts.js").read_text(encoding="utf-8")
USERS = (ROOT / "www" / "home_alarm" / "components" / "users.js").read_text(encoding="utf-8")
STORAGE = (ROOT / "storage.py").read_text(encoding="utf-8")


class RecipeTimeAndModalContractTests(unittest.TestCase):
    def test_every_recipe_dialog_is_viewport_constrained(self):
        self.assertIn("--rubise-dialog-max-width: min(768px, calc(100dvw - 24px))", RECIPES)
        self.assertIn("--rubise-dialog-max-height: calc(100dvh - 24px)", RECIPES)
        # Body scroll belongs only on rubise-dialog .content (no nested .dialog-form overflow).
        self.assertNotIn("max-height: calc(100dvh - 112px)", RECIPES)
        self.assertNotIn("overflow-y: auto", RECIPES.split(".dialog-form {", 1)[1].split("rubise-dialog {", 1)[0])
        self.assertIn("rubise-dialog::part(surface)", RECIPES)
        self.assertIn("overflow-x: clip", RECIPES)
        self.assertIn("overflow-wrap: anywhere", RECIPES)
        self.assertIn(".dialog-grid { grid-template-columns: minmax(0, 1fr); }", RECIPES)
        self.assertNotIn("grid-template-columns:1fr 1fr", RECIPES)
        self.assertIn("overflow-x: hidden", LOCATION_MAP)
        self.assertIn("max-width: 100%", LOCATION_MAP)

    def test_recipe_timezone_is_read_only_and_automatic(self):
        self.assertNotIn('t("recipes.scheduler.timezone")', RECIPES)
        self.assertNotIn("schedule_timezone", RECIPES)
        self.assertIn('timezone: ""', RECIPES)
        self.assertIn("recipes.time.automaticTimezone", RECIPES)

    def test_other_time_features_do_not_offer_timezone_overrides(self):
        self.assertNotIn("@change=${e => this._updateSettings({ default_schedule_timezone", SENSOR_ALERTS)
        self.assertNotIn('@input=${e => this._patchTemporaryAccess({ timezone:', USERS)
        self.assertIn("recipes.time.automaticTimezone", SENSOR_ALERTS)
        self.assertIn("recipes.time.automaticTimezone", USERS)
        payload = USERS.split("_temporaryAccessPayload()", 1)[1].split("_validateTemporaryAccess()", 1)[0]
        self.assertIn("timezone: f.timezone || this._defaultTimezone()", payload)

    def test_storage_discards_legacy_schedule_timezone_overrides(self):
        self.assertIn('_schedule.pop("timezone", None)', STORAGE)
        self.assertIn('_alarm_schedule["timezone"] = ""', STORAGE)
        self.assertIn('_smart_schedule["timezone"] = ""', STORAGE)
        self.assertIn('_schedule["timezone"] = ""', STORAGE)


if __name__ == "__main__":
    unittest.main()
