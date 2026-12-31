"""RF Bridge pairing: quick actions start pairing and the controls don't overlap."""

from pathlib import Path
import re
import unittest

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENTS = ROOT / "www" / "home_alarm" / "components"
SHELL = COMPONENTS / "rf_bridge.js"
OVERVIEW = COMPONENTS / "rf_bridge" / "views" / "rf-bridge-overview-view.js"
PAIRING = COMPONENTS / "rf_bridge" / "views" / "rf-bridge-pairing-view.js"


def _method(source: str, name: str) -> str:
    start = source.index(f"    async {name}(event) {{")
    end = source.index("\n    }\n", start)
    return source[start:end]


class RfBridgePairingStartTests(unittest.TestCase):
    def test_quick_actions_send_no_detail(self):
        # The overview card and the sensors list start pairing with defaults.
        overview = OVERVIEW.read_text(encoding="utf-8")
        self.assertIn(
            'new CustomEvent("start-pairing", { bubbles: true, composed: true })',
            overview,
        )

    def test_a_start_without_detail_does_not_throw(self):
        # CustomEvent without detail carries null, and typeof null is "object":
        # reading null.profile threw before any request was sent.
        handler = _method(SHELL.read_text(encoding="utf-8"), "onStartPairing")
        self.assertNotIn("event.detail.profile", handler)
        self.assertIn("detail !== null", handler)
        self.assertLess(
            handler.index("detail !== null"),
            handler.index("this.controller.startPairing("),
        )


class RfBridgePairingLayoutTests(unittest.TestCase):
    def setUp(self):
        self.source = PAIRING.read_text(encoding="utf-8")

    def test_window_input_stays_inside_its_field(self):
        rule = re.search(r"\.window-field input \{(.*?)\}", self.source, re.S)
        self.assertIsNotNone(rule)
        self.assertIn("box-sizing: border-box", rule.group(1))

    def test_profile_instruction_has_no_leading_blank_line(self):
        # The card uses white-space: pre-line, so template line breaks show.
        self.assertIn(
            '<div class="instruction-card">${this.profileInstruction(this.selectedProfile)}</div>',
            self.source,
        )

    def test_start_button_looks_disabled_while_pairing(self):
        self.assertRegex(self.source, r"\.start-button:disabled \{[^}]*opacity")


if __name__ == "__main__":
    unittest.main()
