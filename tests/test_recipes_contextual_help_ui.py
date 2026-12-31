from __future__ import annotations

import unittest
from pathlib import Path
from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www" / "home_alarm" / "components"
HELP = (COMPONENTS / "context_help_dialog.js").read_text(encoding="utf-8")
RECIPES = (COMPONENTS / "recipes.js").read_text(encoding="utf-8")
ENGLISH = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
PANEL_PY = (ROOT / "panel.py").read_text(encoding="utf-8")


class RecipesContextualHelpUiTests(unittest.TestCase):
    def test_help_is_a_distinct_action_after_recipe_views(self):
        self.assertIn('import "./context_help_dialog.js?v=16"', RECIPES)
        self.assertIn('import "./context_help_button.js?v=6"', RECIPES)
        vacation = RECIPES.index('t("recipes.tabs.vacationSchedules")')
        help_button = RECIPES.index('<rubise-context-help-button', vacation)
        self.assertGreater(help_button, vacation)
        self.assertIn('label=${t("help.recipes.openAria")}', RECIPES)
        self.assertNotIn('activeSection === "help"', RECIPES)

    def test_context_and_position_are_preserved(self):
        for needle in (
            'section="recipes"',
            '.context=${{ activeSection }}',
            '.initialTopic=${this._helpTopic}',
            'this._helpReturnScrollY = window.scrollY',
            'window.scrollTo({ top: scrollY, behavior: "auto" })',
            'target?.focus?.()',
        ):
            self.assertIn(needle, RECIPES)

    def test_all_required_reference_sections_are_registered(self):
        required = (
            "overview", "haAutomations", "actions", "scheduleConcepts",
            "alarmScheduler", "smartArm", "phoneDeparture", "alarmReactions",
            "actionSchedules", "vacationSchedules", "tests", "statusResults",
            "examples", "connections", "edgeCases", "safeTesting",
            "troubleshooting", "limits",
        )
        for section in required:
            self.assertIn(f'"{section}"', HELP)
            self.assertIn(f'"{section}": {{', ENGLISH)

    def test_test_safety_contract_is_explicit(self):
        for text in (
            "dry runs and do not arm",
            "can change alarm state",
            "execute real configured actions",
            "Missed runs during a restart or outage are not replayed",
            "The global arm guard rejects every arm request unless",
        ):
            self.assertIn(text, ENGLISH)

    def test_related_navigation_covers_local_and_cross_system_targets(self):
        for local in (
            "alarm_scheduler", "smart_arm", "phone_departure_setup",
            "reactions", "action_schedules", "vacation_schedules",
        ):
            self.assertIn(f'local: "{local}"', HELP)
        self.assertIn('tab: "modes"', HELP)
        self.assertIn('tab: "sensors"', HELP)
        self.assertIn('section: "history"', HELP)
        self.assertIn('path: "/alarm-history"', HELP)

    def test_dialog_and_cache_versions_are_current(self):
        self.assertIn('role="dialog"', HELP)
        self.assertIn('overflow-x: hidden', HELP)
        self.assertIn('recipes.js?v=64', PANEL)
        self.assertIn('panel.js?v=493', PANEL_PY)

    def test_documentation_covers_recipes_help(self):
        for path in (
            "docs/panels/recipes.md",
            "docs/manual.md",
        ):
            source = private(path).read_text(encoding="utf-8")
            self.assertIn("Recipes", source)
            self.assertIn("Help", source)


if __name__ == "__main__":
    unittest.main()
