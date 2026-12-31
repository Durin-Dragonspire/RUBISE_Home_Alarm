from pathlib import Path
import re
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class SmartArmUiContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = (ROOT / "www/home_alarm/components/recipes.js").read_text(encoding="utf-8")

    def _method(self, name, next_name):
        start, end = (rf"  (?:async )?{item}\(" for item in (name, next_name))
        return re.split(end, re.split(start, self.source, maxsplit=1)[1], maxsplit=1)[0]

    def test_rule_editor_closes_on_save_and_reopens_on_rejection(self):
        method = self._method("_saveSmartArm", "_switchCheckedFromEvent")
        self.assertIn("flushNow: true", method)
        self.assertIn("atomicSection: true", method)
        helper = method.index("submitDialogMutation({")
        self.assertNotIn("this._closeDialog();", method[:helper])
        self.assertIn("close: () => { this._closeDialog(); }", method)
        close = self.source.split("  _closeDialog() {", 1)[1].split("  _patchForm(", 1)[0]
        self.assertIn("this._saving = false", close)
        self.assertIn("this._saveErrorMessage(error", method.split("reopen:", 1)[1])
        dispatch = method.split("dispatch:", 1)[1]
        self.assertIn("onError,", dispatch)
        self.assertIn("onDiscard:", dispatch)

    def test_rule_and_profile_mutations_flush_and_report_errors(self):
        for name, next_name in (
            ("_toggleSmartArmRule", "_deleteSmartArmRule"),
            ("_deleteSmartArmRule", "_testSmartArmRule"),
            ("_deleteLocationAware", "_toggleLocationAwareProfile"),
        ):
            with self.subTest(name=name):
                method = self._method(name, next_name)
                self.assertIn("flushNow: true", method)
                self.assertIn("onError:", method)

    def test_structured_save_errors_never_render_as_object_object(self):
        helper = self._method("_saveErrorMessage", "_saveSmartArm")
        self.assertIn('["message", "reason", "code"]', helper)
        self.assertIn("return fallback", helper)


if __name__ == "__main__":
    unittest.main()
