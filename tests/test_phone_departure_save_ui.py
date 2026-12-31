from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class PhoneDepartureSaveUiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.recipes = (ROOT / "www/home_alarm/components/recipes.js").read_text(
            encoding="utf-8"
        )
        cls.panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        cls.saves = (
            ROOT / "www/home_alarm/components/config_mutation_coordinator.js"
        ).read_text(encoding="utf-8")

    def test_smart_arm_replacement_is_always_atomic(self):
        schedule = self.panel.split("_enqueueConfigMutation(section", 1)[1].split(
            "_applyLocalConfigPatch", 1
        )[0]
        self.assertIn('section === "recipes_smart_arm_triggers"', schedule)
        self.assertIn("saveOptions.atomicSection = true", schedule)
        self.assertIn("mergeDisjoint(base, local, remote)", self.saves)
        self.assertIn("item.options.atomicSection", self.saves)

    def test_profile_dialog_closes_on_save_and_reopens_on_rejection(self):
        method = self.recipes.split("_saveLocationAware()", 1)[1].split(
            "_deleteLocationAware", 1
        )[0]
        self.assertIn("flushNow: true", method)
        self.assertIn("atomicSection: true", method)
        helper = method.index("submitDialogMutation({")
        self.assertNotIn("this._closeDialog();", method[:helper])
        self.assertIn("close: () => { this._closeDialog(); }", method)
        close = self.recipes.split("  _closeDialog() {", 1)[1].split("  _patchForm(", 1)[0]
        self.assertIn("this._saving = false", close)
        self.assertIn("remembered?.form", method)
        dispatch = method.split("dispatch:", 1)[1]
        self.assertIn('this._dispatch("recipes_smart_arm_triggers"', dispatch)
        self.assertIn("onError,", dispatch)
        self.assertIn("onDiscard:", dispatch)

    def test_activation_controls_flush_and_report_failures(self):
        global_toggle = self.recipes.split("_toggleSmartArmGlobal(value)", 1)[1].split(
            "_toggleSmartArmRule", 1
        )[0]
        location_toggle = self.recipes.split("_toggleLocationAwareEnabled(ev)", 1)[1].split(
            "_presenceOptions", 1
        )[0]
        profile_toggle = self.recipes.split("_toggleLocationAwareProfile(profile)", 1)[1].split(
            "_testLocationAwareProfile", 1
        )[0]
        for method in (global_toggle, location_toggle, profile_toggle):
            self.assertIn("flushNow: true", method)
            self.assertIn("onError:", method)
        self.assertIn("effectivelyEnabled", self.recipes)
        self.assertIn('t("recipes.smartArm.globalStatus")', self.recipes)

    def test_failed_optimistic_save_refreshes_authoritative_snapshot(self):
        self.assertIn("await this._refreshConfig", self.saves)
        self.assertIn('error?.body?.code === "stale_config_revision" ? "conflict"', self.saves)
        self.assertIn("resolveOperation(operationId, keepLocal)", self.saves)

    def test_smart_arm_optimistic_state_uses_replacement_semantics(self):
        optimistic = self.panel.split("_applyLocalConfigPatch(section, data)", 1)[1]
        block = optimistic.split(
            'if (section === "recipes_smart_arm_triggers")', 1
        )[1].split('if (section === "rf_bridge_settings")', 1)[0]
        self.assertIn("smart_arm_triggers: replacement", block)
        self.assertNotIn("deepMergeObject(", block)

    def test_monitoring_badge_does_not_use_readiness_count(self):
        render = self.recipes.split("_renderLocationAwareArming()", 1)[1].split(
            "_renderSmartArm()", 1
        )[0]
        self.assertIn("monitoring_profile_count ?? enabledCount", render)
        self.assertNotIn("active_profile_count", render)

    def test_phone_departure_dialogs_never_force_horizontal_width(self):
        self.assertIn(".setup-guide-dialog .dialog-form", self.recipes)
        self.assertIn(".phone-history-dialog .dialog-form", self.recipes)
        self.assertGreaterEqual(self.recipes.count("overflow-x: hidden"), 2)
        self.assertNotIn("width: calc(100vw - 32px);", self.recipes)


if __name__ == "__main__":
    unittest.main()
