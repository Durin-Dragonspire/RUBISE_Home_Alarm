from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www" / "home_alarm" / "components"
HELP = COMPONENTS / "context_help_dialog.js"
HELP_BUTTON = COMPONENTS / "context_help_button.js"
ENGLISH = ROOT / "www" / "home_alarm" / "i18n" / "en.js"
PANEL = ROOT / "www" / "home_alarm" / "panel.js"
PANEL_PY = ROOT / "panel.py"


class ContextualHelpUiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.help = HELP.read_text(encoding="utf-8")
        cls.english = ENGLISH.read_text(encoding="utf-8")
        cls.panel = PANEL.read_text(encoding="utf-8")
        cls.panel_py = PANEL_PY.read_text(encoding="utf-8")

    def test_shared_dialog_is_used_by_all_three_pages(self):
        for filename, section in (("users.js", "users"), ("modes.js", "modes"), ("zones.js", "zones")):
            source = (COMPONENTS / filename).read_text(encoding="utf-8")
            self.assertIn('import "./context_help_button.js?v=6"', source)
            self.assertIn('import "./context_help_dialog.js?v=16"', source)
            self.assertIn("<rubise-context-help-button", source)
            self.assertIn("<rubise-context-help-dialog", source)
            self.assertIn(f'section="{section}"', source)

    def test_shared_trigger_is_compact_accessible_and_focusable(self):
        button = HELP_BUTTON.read_text(encoding="utf-8")
        self.assertIn('customElements.define("rubise-context-help-button"', button)
        self.assertIn("width: 34px", button)
        self.assertIn("height: 34px", button)
        self.assertIn('aria-label="${this._escape(label)}"', button)
        self.assertIn('title="${this._escape(label)}"', button)
        self.assertIn("button:focus-visible", button)
        self.assertIn('>?</button>', button)
        self.assertIn('querySelector("button")?.focus(options)', button)

    def test_dialog_is_accessible_and_focus_contained(self):
        self.assertIn('role="dialog"', self.help)
        self.assertIn('aria-modal="true"', self.help)
        self.assertIn("aria-labelledby", self.help)
        self.assertIn('event.key === "Escape"', self.help)
        self.assertIn('event.key !== "Tab"', self.help)
        self.assertIn("context-help-close", self.help)
        users = (COMPONENTS / "users.js").read_text(encoding="utf-8")
        self.assertIn("requestAnimationFrame(() => this._helpTrigger?.focus())", users)

    def test_dialog_is_responsive_without_horizontal_scrolling(self):
        self.assertIn("width: min(960px, calc(100vw - 48px))", self.help)
        self.assertIn("max-height: calc(100vh - 48px)", self.help)
        self.assertIn("overflow-y: auto", self.help)
        self.assertIn("overflow-x: hidden", self.help)
        self.assertIn("@media (max-width: 720px)", self.help)

    def test_native_disclosures_and_in_panel_navigation_are_present(self):
        self.assertIn("<details", self.help)
        self.assertIn("<summary>", self.help)
        self.assertIn('new CustomEvent("navigate-tab"', self.help)
        self.assertNotIn("window.location", self.help)

    def test_help_covers_required_safety_topics(self):
        for text in (
            "Roles and permissions",
            "PINs, tags, RFID, and fingerprints",
            "Temporary and expiring access",
            "How sensor events are evaluated",
            "Unassigned sensors",
            "review every enabled mode",
        ):
            self.assertIn(text, self.english)

    def test_help_dialog_is_accessible_without_controlling_commits(self):
        self.assertIn("[role='dialog']", self.panel)
        # An open dialog may only feed the leave/unload warning, never gate commits.
        self.assertEqual(1, self.panel.count("_hasOpenDialogInTree(this.renderRoot)"))
        draft = self.panel.split("_hasUnsavedDialogDraft() {", 1)[1].split("_hasWorkAtRisk()", 1)[0]
        self.assertIn("_hasOpenDialogInTree(this.renderRoot)", draft)
        self.assertIn('role="dialog"', self.help)

    def test_cache_versions_are_bumped(self):
        self.assertIn('users.js?v=135', self.panel)
        self.assertIn('modes.js?v=55', self.panel)
        self.assertIn('zones.js?v=49', self.panel)
        self.assertIn('panel.js?v=493', self.panel_py)

    def test_users_help_styles_remain_inside_static_styles(self):
        users = (COMPONENTS / "users.js").read_text(encoding="utf-8")
        close_method = users.split("_closeCredentialDialog()", 1)[1].split("_patchCredentialForm", 1)[0]
        self.assertNotIn(".section-heading {", close_method)
        styles = users.split("static styles = rubiseStyles(css`", 1)[1].split("`);", 1)[0]
        self.assertIn(".section-heading {", styles)


if __name__ == "__main__":
    unittest.main()
