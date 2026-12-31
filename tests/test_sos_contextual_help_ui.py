from __future__ import annotations

import unittest
from pathlib import Path
from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www" / "home_alarm" / "components"
HELP = (COMPONENTS / "context_help_dialog.js").read_text(encoding="utf-8")
SOS = (COMPONENTS / "sos.js").read_text(encoding="utf-8")
ENGLISH = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
PANEL_PY = (ROOT / "panel.py").read_text(encoding="utf-8")


class SosContextualHelpUiTests(unittest.TestCase):
    def test_header_help_opens_shared_read_only_dialog(self):
        self.assertIn('import "./context_help_dialog.js?v=16"', SOS)
        self.assertIn('import "./context_help_button.js?v=6"', SOS)
        self.assertIn('label=${this._tr("help.sosDuress.openAria")}', SOS)
        self.assertIn('section="sosDuress"', SOS)
        self.assertIn('.context=${this.config?.security_runtime ?? {}}', SOS)
        self.assertIn('requestAnimationFrame(() => {', SOS)
        self.assertIn('this._helpTrigger?.focus?.();', SOS)

    def test_all_requested_sections_are_registered(self):
        required = (
            "overview", "separation", "comparison", "behaviors", "pins",
            "lifecycle", "notifications", "incidentControl", "sources",
            "smartCard", "hardware", "events", "uses", "unsafeUses",
            "setup", "testing", "edgeCases", "troubleshooting", "security",
        )
        for section in required:
            self.assertIn(f'"{section}"', HELP)
            self.assertIn(f'"{section}": {{', ENGLISH)

    def test_verified_runtime_contracts_are_documented(self):
        for value in (
            "Silent Duress", "Loud Panic", "Incident Only", "Trigger Alarm",
            "Acknowledged does not mean safe", "Require administrator to clear is enabled by default",
            "incident-control PIN is 222222", "minimum of 30 seconds",
            "visible SOS button is off by default", "default of three seconds",
            "rubise_home_alarm_sos_escalated",
        ):
            self.assertIn(value, ENGLISH)
        self.assertNotIn("rubise_home_alarm_sos_incident_escalated", ENGLISH)

    def test_help_is_accessible_responsive_and_autosave_safe(self):
        for needle in (
            'role="dialog"', 'aria-modal="true"', 'event.key === "Escape"',
            "overflow-y: auto", "overflow-x: hidden", "@media (max-width: 720px)",
        ):
            self.assertIn(needle, HELP)
        self.assertIn("[role='dialog']", PANEL)

    def test_safe_summary_and_related_navigation_are_present(self):
        for needle in (
            "help.sosDuress.snapshot.enabled", "help.sosDuress.snapshot.incident",
            "help.sosDuress.snapshot.targets", "help.sosDuress.snapshot.sources",
            'section: "messageEditor"', 'section: "history"',
            'tab: "alarm_card"', 'tab: "esphome_manager"',
            'path: "/alarm-history"',
        ):
            self.assertIn(needle, HELP)
        self.assertNotIn("duress_pin", HELP)
        self.assertNotIn("sos_pin", HELP)

    def test_cache_versions_and_documentation_are_current(self):
        self.assertIn('sos.js?v=109', PANEL)

    def test_sensitive_dialogs_close_on_save_and_reopen_on_rejection(self):
        for section in (
            "security_sos_set_pin",
            "security_sos_clear",
            "security_sos_acknowledge",
            "security_sos_sources",
        ):
            with self.subTest(section=section):
                head, tail = SOS.split(f'this._dispatch("{section}"', 1)
                helper = head.rsplit("submitDialogMutation({", 1)[1]
                self.assertIn("close: () => { this._closeDialog(); }", helper)
                # The queue owns a submitted mutation after the dialog closes;
                # a parked failure must not leave the main form busy forever.
                close = SOS.split("  _closeDialog() {", 1)[1].split("  hasUnsavedDraft() {", 1)[0]
                self.assertIn("this._saving = false", close)
                reopen = helper.split("reopen:", 1)[1]
                self.assertIn("this._saving = false", reopen)
                self.assertIn("this._saveError(error);", reopen)
                block = tail.split(");", 1)[0]
                self.assertIn("onError,", block)
                self.assertIn("onDiscard: () => { this._saving = false; }", block)
                self.assertIn("onSuccess: () => { this._saving = false; }", block)
        self.assertIn('panel.js?v=493', PANEL_PY)
        save = SOS.split("  _save(card = \"\") {", 1)[1].split("  _defaultPinEnableError(", 1)[0]
        self.assertIn("if (this._saving) return;", save)
        self.assertIn("onDiscard: () => { this._saving = false; }", save)
        self.assertIn("?disabled=${!this._dirty || this._saving}", SOS)
        for path in (
            "docs/panels/sos.md",
            "docs/manual.md",
        ):
            source = private(path).read_text(encoding="utf-8")
            self.assertIn("SOS / Duress", source)
            self.assertIn("Help", source)


if __name__ == "__main__":
    unittest.main()
