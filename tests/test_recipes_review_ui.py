"""The config panel offers every recipe feature the RUBISE app offers."""

from __future__ import annotations

import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
RECIPES_JS = (ROOT / "www" / "home_alarm" / "components" / "recipes.js").read_text(encoding="utf-8")
EN = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
SENSOR_ALERTS_JS = (ROOT / "www" / "home_alarm" / "components" / "sensor_alerts.js").read_text(encoding="utf-8")


class RecipesReviewUiTests(unittest.TestCase):
    def test_schedules_offer_once_and_skip_next(self):
        for marker in (
            "_renderRepeatFields(f)",
            "recurrence: this._recurrenceFromForm(f)",
            'record.skipped_occurrence ? "clear_skip" : "skip_next"',
            '_renderRecipeLifecycleButtons("alarm_schedules", s, { skippable: true })',
            '_renderRecipeLifecycleButtons("action_schedules", s, { skippable: true })',
        ):
            self.assertIn(marker, RECIPES_JS)

    def test_completed_recipes_can_be_turned_on_again(self):
        self.assertIn('this._recipeMutation(collection, "rearm"', RECIPES_JS)
        for collection in ("alarm_reactions", "vacation_schedules"):
            self.assertIn(f'_renderRecipeLifecycleButtons("{collection}"', RECIPES_JS)
        self.assertIn('rule.scheduler_status === "completed"', RECIPES_JS)

    def test_nobody_home_and_run_once_are_editable(self):
        self.assertIn("require_nobody_home: f.action !== \"disarm\" && f.require_nobody_home === true", RECIPES_JS)
        self.assertIn("...(f.require_nobody_home === true ? { require_nobody_home: true } : {})", RECIPES_JS)
        self.assertIn("run_once: f.run_once === true", RECIPES_JS)

    def test_vacation_date_range_and_random_offset(self):
        self.assertIn("date_range: { start_date: f.start_date, end_date: f.end_date }", RECIPES_JS)
        self.assertIn("random_offset_minutes: offset", RECIPES_JS)

    def test_reaction_limits(self):
        for field in ("cooldown_seconds: cooldown * 60", "delay_seconds:  delay",
                      "time_window: { start: f.window_start, end: f.window_end }", "mode_filter:    f.mode_filter"):
            self.assertIn(field, RECIPES_JS)

    def test_smart_arm_saves_carry_revisions_and_explicit_deletion(self):
        self.assertIn("revision: f.revision", RECIPES_JS)
        self.assertIn("deleted_rule_ids: [rule.id]", RECIPES_JS)

    def test_new_server_codes_have_text(self):
        for code in ("once_date_in_past", "date_range_in_past", "no_next_run",
                     "smart_arm_rule_revision_conflict", "skipped_by_user", "household_home",
                     "missed_while_offline", "state_changed_during_delay"):
            self.assertIn(f'"{code}"', EN)


    def test_sensor_alert_rules_can_start_a_reaction(self):
        for marker in (
            'this.config?.notifications?.sensor_alerts?.rules',
            't("recipes.fields.triggerWhenSensorAlertFires")',
            't("recipes.dialogs.sensorAlertTriggerHelp")',
            "this._renderSensorAlertRuleChips(f)",
            "@click=${() => this._toggleSensorAlertRule(rule.id)}",
            "...(f.sensor_alert_rule_ids?.length ? { sensor_alert_rule_ids: [...f.sensor_alert_rule_ids] } : {})",
            "if (!f.trigger_states?.length && !f.sensor_alert_rule_ids?.length) {",
            '("recipes.validation.triggerRequired")',
            't("recipes.reactions.sensorAlertBadge", { name: this._sensorAlertRuleLabel(ruleId) })',
            't("recipes.reactions.ruleRemoved")',
        ):
            self.assertIn(marker, RECIPES_JS)
        self.assertNotIn('"Select at least one trigger state"', RECIPES_JS)
        for key in ('"triggerWhenSensorAlertFires"', '"sensorAlertTriggerHelp"', '"noSensorAlertRules"',
                    '"triggerRequired"', '"sensorAlertBadge"', '"ruleRemoved"', '"sensorAlertNote"',
                    '"invalid_sensor_alert_rule_ids"', '"too_many_sensor_alert_rules"'):
            self.assertIn(key, EN)

    def test_sensor_alert_rows_name_the_reactions_they_run(self):
        self.assertIn("reaction.sensor_alert_rule_ids.includes(ruleId)", SENSOR_ALERTS_JS)
        self.assertIn('this._t("sensorAlerts.reactions.runs", { reactions: linkedReactions.join(", ") })',
                      SENSOR_ALERTS_JS)
        self.assertIn('"runs": "Runs: {{reactions}}"', EN)
        self.assertNotIn("do not execute arbitrary action chains", EN)


if __name__ == "__main__":
    unittest.main()
