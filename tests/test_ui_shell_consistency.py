from pathlib import Path
import re
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www/home_alarm/components"

HEADER_PANELS = (
    "alarm_card.js",
    "devices.js",
    "esphome_manager.js",
    "modes.js",
    "mqtt_manager.js",
    "notifications.js",
    "recipes.js",
    "rf_bridge/components/rf-bridge-shell.js",
    "sensor_alerts.js",
    "sensors.js",
    "sos.js",
    "system.js",
    "users.js",
    "zones.js",
)

LOCAL_HEADER_RULE = re.compile(
    r"(?m)^\s*\.(feature-header|feature-icon|feature-copy|feature-subtitle|header-actions)\s*\{"
)


def _read(path):
    return path.read_text(encoding="utf-8")


class UIShellConsistencyTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sources = {
            path.relative_to(COMPONENTS).as_posix(): _read(path)
            for path in COMPONENTS.rglob("*.js")
        }
        cls.theme = cls.sources["ui_theme.js"]
        cls.dialog = cls.sources["rubise_dialog.js"]

    def test_panels_render_rubise_dialog_instead_of_ha_dialog(self):
        for name, source in self.sources.items():
            with self.subTest(name=name):
                self.assertNotIn("<ha-dialog", source)
                if "<rubise-dialog" in source:
                    self.assertIn('import "./rubise_dialog.js?v=', source)
                    self.assertEqual(source.count("<rubise-dialog"), source.count("</rubise-dialog>"))

    def test_rubise_dialog_contract(self):
        self.assertIn('customElements.define("rubise-dialog"', self.dialog)
        self.assertIn('new CustomEvent("closed"', self.dialog)
        self.assertIn('role="dialog"', self.dialog)
        self.assertIn('aria-modal="true"', self.dialog)
        self.assertIn('name="primaryAction"', self.dialog)
        self.assertIn('name="secondaryAction"', self.dialog)
        self.assertIn('name="heading"', self.dialog)
        self.assertIn("rubiseTokens()", self.dialog)

    def test_dialog_forms_shrink_on_narrow_screens(self):
        for name, selector in (("devices.js", ".dialog-form {"), ("notifications.js", ".group-dialog {")):
            rule = self.sources[name].split(selector, 1)[1].split("}", 1)[0]
            with self.subTest(name=name):
                self.assertIn("min-width: min(320px, 100%)", rule)

    def test_panel_draft_guard_sees_rubise_dialogs(self):
        panel = _read(ROOT / "www/home_alarm/panel.js")
        self.assertIn('"rubise-dialog[open]"', panel)

    def test_shared_header_lives_in_theme(self):
        for selector in (".feature-header {", ".feature-icon {", ".feature-copy {", ".feature-subtitle {", ".header-actions {"):
            self.assertIn(selector, self.theme)
        self.assertNotIn(".rubise-page-header", self.theme)

    def test_panels_use_shared_header_markup(self):
        for name in HEADER_PANELS:
            source = self.sources[name]
            with self.subTest(name=name):
                self.assertRegex(source, r'<header class=(?:"|\$\{`)feature-header')
                self.assertIn("feature-icon", source)
                self.assertIn("feature-copy", source)
                self.assertIsNone(LOCAL_HEADER_RULE.search(source), "header styles belong in ui_theme.js")
                self.assertNotRegex(source, r'class="hero(?:-icon|-actions)?"')


if __name__ == "__main__":
    unittest.main()
