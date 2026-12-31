from pathlib import Path
from private_files import private
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class RFBridgeHelpUITests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.panel = (ROOT / "www/home_alarm/components/rf_bridge.js").read_text(encoding="utf-8")
        cls.shell = (ROOT / "www/home_alarm/components/rf_bridge/components/rf-bridge-shell.js").read_text(encoding="utf-8")
        cls.help_view = (ROOT / "www/home_alarm/components/rf_bridge/views/rf-bridge-help-view.js").read_text(encoding="utf-8")
        cls.api = (ROOT / "www/home_alarm/components/rf_bridge/api/rf-bridge-api.js").read_text(encoding="utf-8")
        cls.backend = (ROOT / "rf_bridge/help_reference.py").read_text(encoding="utf-8")
        cls.views = (ROOT / "rf_bridge/views.py").read_text(encoding="utf-8")
        cls.english = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")

    def test_help_tab_follows_diagnostics(self):
        diagnostics = self.shell.index('{ id: "diagnostics"')
        help_tab = self.shell.index('{ id: "help"')
        self.assertLess(diagnostics, help_tab)

    def test_help_is_lazy_and_failure_isolated(self):
        self.assertIn('import("./rf_bridge/views/rf-bridge-help-view.js?v=8")', self.panel)
        self.assertNotIn('import "./rf_bridge/views/rf-bridge-help-view.js', self.panel)
        self.assertIn("catch", self.panel)
        self.assertIn('rfBridge.help.loadFailed', self.panel)
        self.assertIn('rfBridge.help.failureIsolation', self.panel)

    def test_every_operational_view_has_contextual_help(self):
        for view in ("overview", "pairing", "sensors", "import-export", "diagnostics"):
            self.assertIn(f'{view}:', self.panel.replace('"', ""))
        self.assertIn("renderContextHelp", self.panel)
        self.assertIn("navigate-help-target", self.help_view)

    def test_guide_covers_required_safety_boundaries(self):
        for section in (
            "architecture", "esphome", "pairing", "triggerAuthority",
            "doorMapping", "diagnostics", "anomalies", "compatibility",
            "testing", "troubleshooting", "security",
        ):
            self.assertIn(f'"{section}"', self.help_view)
        self.assertIn("Raw RF frames must not bypass", self.english)
        self.assertIn("Association does not grant trigger authority", self.english)

    def test_safe_metadata_endpoint_is_registry_backed(self):
        self.assertIn('"home_alarm/rf_bridge/help"', self.api)
        self.assertIn("RFBridgeHelpView", self.views)
        for registry in ("PAIRING_PROFILES", "warning_definitions", "VALID_NON_TRIGGERING_KINDS"):
            self.assertIn(registry, self.backend)
        self.assertIn('"schema_version": 2', self.backend)
        self.assertIn('"external_compatibility_events"', self.backend)
        self.assertNotIn('"consume_external_events"', self.backend)
        self.assertIn("rfBridge.help.eventsOutputOnly", self.help_view)
        self.assertIn("output-only", self.english)
        for unsafe in ("raw_frames", "raw_codes", "signatures", "credentials", "secrets"):
            self.assertNotIn(f'"{unsafe}"', self.backend)

    def test_documentation_links_the_in_panel_guide(self):
        for name in (
            "panels/rf-bridge.md", "manual.md", "troubleshooting.md",
            "panels/esphome.md",
        ):
            text = private(f"docs/{name}").read_text(encoding="utf-8")
            self.assertIn("RF Bridge", text)
            self.assertIn("Help", text)


if __name__ == "__main__":
    unittest.main()
