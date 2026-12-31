"""The colored text of the settings panel can be read on its tint, light and dark."""

from __future__ import annotations

import re
import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
THEME = (ROOT / "www/home_alarm/components/ui_theme.js").read_text(encoding="utf-8")
# Home Assistant's own default colors.
COLORS = {"accent": "#009ac7", "success": "#43a047", "warning": "#ffa600", "danger": "#db4437", "info": "#039be5"}
THEMES = {"light": ("#141414", "#ffffff"), "dark": ("#e1e1e1", "#1c1c1c")}


def _rgb(value):
    return [int(value[i:i + 2], 16) / 255 for i in (1, 3, 5)]


def _mix(first, second, share):
    return [a * share + b * (1 - share) for a, b in zip(first, second)]


def _luminance(rgb):
    linear = [c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4 for c in rgb]
    return sum(w * c for w, c in zip((0.2126, 0.7152, 0.0722), linear))


def _contrast(first, second):
    high, low = sorted((_luminance(first), _luminance(second)), reverse=True)
    return (high + 0.05) / (low + 0.05)


def _share(token):
    return int(re.search(rf"--rubise-{token}: color-mix\(in srgb, var\(--rubise-\w+\) (\d+)%", THEME).group(1)) / 100


class PanelTextContrastTests(unittest.TestCase):
    def test_colored_text_reads_on_its_own_tint(self):
        for theme, (page_text, surface) in THEMES.items():
            for name, color in COLORS.items():
                with self.subTest(theme=theme, color=name):
                    text = _mix(_rgb(color), _rgb(page_text), _share(f"{name}-text"))
                    tint = _mix(_rgb(color), _rgb(surface), _share(f"{name}-tint"))
                    self.assertGreaterEqual(_contrast(text, tint), 4.5)

    def test_text_uses_the_readable_colors(self):
        for path in (ROOT / "www/home_alarm").rglob("*.js"):
            if "i18n" in path.parts:
                continue
            found = re.findall(r"(?<![-\w])color: ?var\(--rubise-(?:accent|success|warning|danger|info)\)", path.read_text(encoding="utf-8"))
            self.assertEqual([], found, path.name)


if __name__ == "__main__":
    unittest.main()
