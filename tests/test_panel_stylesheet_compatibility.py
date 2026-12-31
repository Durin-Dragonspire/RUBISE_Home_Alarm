from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PANEL_JS = ROOT / "www" / "home_alarm" / "panel.js"
PANEL_PY = ROOT / "panel.py"


class PanelStylesheetCompatibilityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.panel_js = PANEL_JS.read_text(encoding="utf-8")
        cls.panel_py = PANEL_PY.read_text(encoding="utf-8")

    def test_stylesheet_wrapper_always_receives_string_text(self):
        self.assertIn('const sheetText = String(text ?? "")', self.panel_js)
        self.assertIn("const sheet = new CSSStyleSheet();", self.panel_js)
        self.assertIn("sheet.replaceSync(sheetText)", self.panel_js)
        self.assertNotIn("_sheet.replaceSync(t)", self.panel_js)

    def test_css_template_segments_are_never_undefined(self):
        self.assertIn(
            'String(strings?.[index] ?? strings?.raw?.[index] ?? "")',
            self.panel_js,
        )
        self.assertIn("let t = segment(0)", self.panel_js)
        self.assertIn("segment(i + 1)", self.panel_js)

    def test_panel_cache_version_is_bumped(self):
        self.assertIn("panel.js?v=493", self.panel_py)

    def test_css_fallback_uses_raw_template_segments(self):
        self.assertIn("strings?.raw?.[index]", self.panel_js)


if __name__ == "__main__":
    unittest.main()
