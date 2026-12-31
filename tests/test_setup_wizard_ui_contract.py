from __future__ import annotations

import ast
import re
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
WIZARD = ROOT / "www" / "home_alarm" / "components" / "setup_wizard.js"
API = ROOT / "api.py"


class SetupWizardUiContractTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = WIZARD.read_text(encoding="utf-8-sig")
        cls.api = API.read_text(encoding="utf-8")

    def test_step_navigation_reports_progress_persistence_failures(self):
        source = self.source
        self.assertIn("async _rememberStepWithFeedback(stepId)", source)
        self.assertIn("formatLocalizedApiError(error, (key) => this._t(key), fallbackKey)", source)
        self.assertNotIn("this._rememberStep(item.id).catch(() => {})", source)
        self.assertNotIn("await this._rememberStep(this._currentStep().id).catch(() => {})", source)

    def test_configuration_saves_use_the_root_mutation_coordinator(self):
        source = self.source
        save_method = source.split("async _saveConfig(section, data, pin", 1)[1].split(
            "async _markStep", 1
        )[0]
        self.assertIn('new CustomEvent("config-update"', save_method)
        self.assertIn("const handleSuccess = async (result)", save_method)
        self.assertIn("onSuccess: (result) => { void handleSuccess(result); }", save_method)
        self.assertIn("onError: handleError", save_method)
        self.assertIn("result?.response?.snapshot", save_method)
        self.assertNotIn('this._call("POST", "home_alarm/config/update"', save_method)

    def test_steps_include_mobile_devices_and_sensors_guide(self):
        match = re.search(r"const STEPS = \[(.*?)\];", self.source, re.S)
        self.assertIsNotNone(match)
        block = match.group(1)
        ids = re.findall(r'id: "([^"]+)"', block)
        self.assertEqual(
            ids,
            [
                "welcome",
                "users",
                "sensors_guide",
                "zones",
                "modes",
                "notifications",
                "mobile",
                "notification_test",
                "sos",
                "history_card",
                "devices",
                "review",
            ],
        )
        api_match = re.search(r"SETUP_WIZARD_STEPS = \((.*?)\n\)", self.api, re.S)
        self.assertIsNotNone(api_match)
        api_ids = re.findall(r'"([^"]+)"', api_match.group(1))
        self.assertEqual(ids, api_ids)

    def test_sensors_step_is_ready_only_when_a_mode_uses_a_sensor(self):
        tree = ast.parse(self.api)
        function = next(
            node for node in tree.body
            if isinstance(node, ast.FunctionDef) and node.name == "_setup_wizard_sensors_status"
        )
        scope = {}
        exec(compile(ast.Module(body=[function], type_ignores=[]), "api.py", "exec"), scope)
        status = lambda *args: scope["_setup_wizard_sensors_status"](*args)[0]
        self.assertEqual(status(0, 0, False), "missing")
        self.assertEqual(status(0, 0, True), "warning")
        self.assertEqual(status(2, 0, False), "warning")
        self.assertEqual(status(2, 1, False), "ready")
        # Viewing the step is not progress.
        self.assertNotIn("sensors_guide_done", self.api)

    def test_wizard_messages_belong_to_one_step_and_name_the_reason(self):
        open_step = self.source.split("async _openStep(index)", 1)[1].split("async _back()", 1)[0]
        self.assertIn('this._error = ""', open_step)
        self.assertIn('this._savedMessage = ""', open_step)
        self.assertNotIn("err?.message ||", self.source)
        self.assertEqual(self.source.count('"setupWizard.actions.sendTestNotification"'), 1)

    def test_dead_sensor_and_action_editors_are_gone(self):
        source = self.source
        for needle in (
            "_renderSensors(",
            "_renderActions(",
            "_renderActionTest(",
            "_saveSensor(",
            "_saveActionTarget(",
            "_sendActionTest(",
        ):
            self.assertNotIn(needle, source)
        renderers = source.split("const renderers = {", 1)[1].split("};", 1)[0]
        self.assertIn("mobile:", renderers)
        self.assertIn("devices:", renderers)
        self.assertIn("sensors_guide:", renderers)
        self.assertNotIn("actions:", renderers)

    def test_navigate_supports_devices_section_deep_links(self):
        self.assertIn("_navigate(tab, options = {})", self.source)
        self.assertIn('this._navigate("devices", { section: "mobile" })', self.source)
        self.assertIn('this._navigate("devices", { section: "cameras" })', self.source)
        devices = (ROOT / "www/home_alarm/components/devices.js").read_text(encoding="utf-8")
        self.assertIn(
            'if (["inputs", "cameras", "outputs", "events", "mobile", "lifecycle"].includes(section)) {',
            devices,
        )


if __name__ == "__main__":
    unittest.main()
