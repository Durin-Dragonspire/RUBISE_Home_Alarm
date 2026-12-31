"""Alarm card sizing in Home Assistant dashboards."""

from __future__ import annotations

import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
CARD = (ROOT / "www/card/rubise-alarm-card.js").read_text(encoding="utf-8")


class AlarmCardLayoutTests(unittest.TestCase):
    def test_sections_view_sizes_the_row_from_the_content(self):
        # A fixed row count let the keypad spill over the cards below the
        # alarm card in a sections view; "auto" makes the row fit the card.
        grid = CARD.split("getGridOptions() {", 1)[1].split("\n  }", 1)[0]
        self.assertIn('rows: "auto"', grid)
        self.assertNotIn("getCardSize()", grid)


if __name__ == "__main__":
    unittest.main()
