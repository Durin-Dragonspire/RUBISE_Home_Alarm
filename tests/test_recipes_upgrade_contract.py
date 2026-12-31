from __future__ import annotations

import re
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
RECIPES_JS = (ROOT / "www" / "home_alarm" / "components" / "recipes.js").read_text(encoding="utf-8")
PANEL_JS = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
API = (ROOT / "api.py").read_text(encoding="utf-8")
MUTATIONS = (ROOT / "recipe_mutations.py").read_text(encoding="utf-8")
STORAGE = (ROOT / "storage.py").read_text(encoding="utf-8")
ENGINE = (ROOT / "recipe_engine.py").read_text(encoding="utf-8")


def function_body(source: str, name: str, next_name: str) -> str:
    start = source.index(name)
    end = source.index(next_name, start)
    return source[start:end]


class RecipesUpgradeContractTests(unittest.TestCase):
    def test_persisted_recipe_views_use_per_record_mutations(self):
        for collection in (
            "alarm_reactions",
            "vacation_schedules",
            "action_schedules",
            "alarm_schedules",
        ):
            self.assertIn(f'"{collection}"', RECIPES_JS)
        self.assertIn('this._dispatch("recipes_mutation"', RECIPES_JS)
        self.assertIn("expected_revision", RECIPES_JS)
        self.assertIn("ConfigMutationCoordinator", PANEL_JS)
        self.assertIn("this._saveCoordinator.enqueue", PANEL_JS)

    def test_dialog_closes_on_save_and_reopens_with_draft_on_rejection(self):
        body = function_body(RECIPES_JS, "_saveRecipeRecord(collection, record,", "_setRecipeEnabled(")
        self.assertIn("submitDialogMutation({", body)
        self.assertIn("close: () => { this._closeDialog(); }", body)
        close = RECIPES_JS.split("  _closeDialog() {", 1)[1].split("  _patchForm(", 1)[0]
        self.assertIn("this._saving = false", close)
        self.assertIn("remembered?.form", body)
        self.assertIn("this._error = this._saveErrorMessage(error)", body)
        dispatch = body.split("dispatch:", 1)[1]
        self.assertIn("this._recipeMutation(collection, \"upsert\"", dispatch)
        self.assertIn("onError,", dispatch)
        self.assertIn("onDiscard:", dispatch)
        self.assertNotIn("onSuccess: () => this._closeDialog()", body)

    def test_alarm_schedule_editor_has_no_reusable_pin_fields(self):
        body = function_body(RECIPES_JS, "_openAddAlarmSchedule()", "_renderParam(")
        self.assertNotIn("pin_policy", body)
        self.assertNotRegex(body, r"\bpin\s*:")
        self.assertIn('"approve"', body)
        self.assertIn("approvalConfirm", body)

    def test_weekday_and_calendar_date_formatters_cannot_override_each_other(self):
        self.assertEqual(RECIPES_JS.count("_weekdayLabel(day) {"), 1)
        self.assertEqual(RECIPES_JS.count("_dayLabel(dateKey) {"), 1)
        self.assertNotIn("<div class=\"day-chip", RECIPES_JS)
        self.assertIn("aria-pressed", RECIPES_JS)

    def test_backend_migrates_plaintext_schedule_authority_fail_closed(self):
        migration = function_body(
            STORAGE,
            "# Alarm schedule PINs were historically stored",
            'if not isinstance(_r.get("smart_arm_triggers"), dict):',
        )
        self.assertIn('_alarm_schedule.pop("pin", None)', STORAGE)
        self.assertIn('_alarm_schedule.pop("pin_policy", None)', STORAGE)
        self.assertIn('_alarm_schedule["enabled"] = False', migration)
        self.assertIn("legacy_pin_migration_review_required", migration)

    def test_scheduled_alarm_boundary_cannot_claim_credential_session(self):
        boundary = function_body(
            (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8"),
            "async def async_execute_recipe_schedule_command",
            "async def _tick",
        )
        self.assertIn('"source": "recipe_schedule"', boundary)
        self.assertNotIn("claim_credential_auth_session", boundary)
        self.assertNotIn("validate_pin", boundary)
        self.assertNotIn("async_claim_credential", boundary)

    def test_action_target_execution_revalidates_live_registry(self):
        body = function_body(ENGINE, "async def _execute_action", "async def execute_actions")
        # Every execution re-runs the shared preflight against the live
        # registry (the same checks the panel's readiness pill uses).
        self.assertIn("recipe_action_preflight(self._hass, self._storage.data, action)", body)
        self.assertIn("if failure is not None:", body)
        preflight = function_body(ENGINE, "def recipe_action_preflight", "def apply_recipe_action_readiness")
        self.assertIn("build_device_capability_registry(hass, data)", preflight)
        self.assertIn("action_target_not_registered", preflight)
        self.assertIn("entity_discovery_is_excluded", preflight)
        self.assertIn("validate_action_target", preflight)
        self.assertIn("ACTION_SERVICE_TIMEOUT_SECONDS", body)
        self.assertIn('"outcome": "outcome_unknown"', body)

    def test_api_exposes_mutation_and_never_persists_schedule_pin(self):
        self.assertIn('section == "recipes_mutation"', API)
        self.assertIn("def _apply_recipe_mutation", MUTATIONS)
        self.assertIn("from .recipe_mutations import", API)
        self.assertIn(
            'section.startswith("recipes_") and section != "recipes_mutation"',
            API,
        )
        payload = function_body(MUTATIONS, "def _storage_alarm_schedule_payload", "def _normalize_alarm_schedule_update")
        self.assertNotIn('"pin"', payload)
        self.assertNotIn('"pin_policy"', payload)
        self.assertIn('"authorization"', payload)

    def test_live_recipe_tests_require_preview_and_separate_confirmation(self):
        view = function_body(API, "class AlarmRecipeTestView", "class AlarmSmartArmTriggersView")
        self.assertIn('body.get("preview_only") is True', view)
        self.assertIn('body.get("confirm_live") is not True', view)
        self.assertIn('"live_test_confirmation_required"', view)
        self.assertIn("_confirmLiveTest(payload)", RECIPES_JS)
        self.assertIn("preview_only: true", RECIPES_JS)
        self.assertIn("confirm_live: true", RECIPES_JS)

    def test_async_recipe_views_reject_obsolete_results(self):
        for request_id in (
            "_testRequestId",
            "_locationGuideRequestId",
            "_locationSimulationRequestId",
            "_phoneHistoryRequestId",
            "_phoneCalendarRequestId",
            "_phoneDetailRequestId",
            "_locationMapRequestId",
        ):
            self.assertIn(request_id, RECIPES_JS)
        self.assertIn("_viewRequestIsCurrent(generation, connection)", RECIPES_JS)
        self.assertIn("this._viewConnected = false", RECIPES_JS)
        self.assertIn("dialog?.close?.()", RECIPES_JS)

    def test_recipe_test_success_is_explicit_and_api_result_cannot_be_overridden(self):
        self.assertIn("result?.ok === true", RECIPES_JS)
        self.assertIn('result?.accepted === true && result?.ok === true && result?.would_arm === true', RECIPES_JS)
        recipe_views = function_body(API, "class AlarmRecipeTestView", "class AlarmPhoneDepartureHistoryView")
        self.assertNotIn('{"result": "ok" if result.get("ok") else "error", **result}', recipe_views)
        self.assertGreaterEqual(
            recipe_views.count('{**result, "result": "ok" if result.get("ok") else "error"}'),
            10,
        )

    def test_phone_history_mutations_are_serialized(self):
        self.assertIn("_phoneHistoryMutationBusy", RECIPES_JS)
        self.assertIn('if (result?.ok !== true) throw new Error', RECIPES_JS)
        self.assertIn("await Promise.all([", RECIPES_JS)


if __name__ == "__main__":
    unittest.main()
