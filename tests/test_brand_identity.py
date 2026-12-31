"""The RUBISE brand artwork ships unchanged and appears where it should."""
from __future__ import annotations

import hashlib
import re
import struct
import unittest
from pathlib import Path

from private_files import private

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
BRAND_MODULE = ROOT / "www/home_alarm/components/rubise_brand.js"
ICON_SET = ROOT / "www/home_alarm/rubise_icons.js"

# SHA-256 of the path data copied from the Rubise design system 3.0.1. A change
# here means the artwork itself changed: rebuild from the kit with
# scripts/build_brand_assets.py --check, never by hand.
HEARTGUARD_SHA256 = "877c47f7d53b5a6a5eb8b48406e044e12f7fb19c3c1deefb1cb339d4801e3379"
MINI_SHA256 = "98bcdc0f12dabc9ab1a87498831d54de33075273a02f7ab88ec3b451270504e5"
WORDMARK_SHA256 = "4e4cedb300299431b3017eefb9b630278ef8db71e0e50942fdb9dab9eb0adb87"

BRAND_IMAGES = {
    "icon.png": (256, 256),
    "icon@2x.png": (512, 512),
    "logo.png": (919, 256),
    "logo@2x.png": (1837, 512),
    "dark_logo.png": (919, 256),
    "dark_logo@2x.png": (1837, 512),
}


def _read(path: str) -> str:
    return (ROOT / path).read_text("utf-8")


def _sha(text: str) -> str:
    return hashlib.sha256(text.encode("utf-8")).hexdigest()


def _png_header(path: Path) -> tuple[int, int, int]:
    data = path.read_bytes()[:33]
    assert data[:8] == b"\x89PNG\r\n\x1a\n", path
    width, height, _depth, colour = struct.unpack(">IIBB", data[16:26])
    return width, height, colour


class BrandArtworkTests(unittest.TestCase):
    def setUp(self) -> None:
        self.module = BRAND_MODULE.read_text("utf-8")
        self.icons = ICON_SET.read_text("utf-8")

    def test_path_data_is_the_kits_artwork(self) -> None:
        heartguard = re.search(r'HEARTGUARD_PATH =\s*"([^"]+)"', self.module).group(1)
        mini = re.search(r'HEARTGUARD_MINI_PATH =\s*"([^"]+)"', self.module).group(1)
        letters = re.findall(r'\{ x: (\d+), d: "([^"]+)" \}', self.module)
        self.assertEqual(_sha(heartguard), HEARTGUARD_SHA256)
        self.assertEqual(_sha(mini), MINI_SHA256)
        self.assertEqual(len(letters), 6)
        self.assertEqual(_sha("|".join(f"{x}:{d}" for x, d in letters)), WORDMARK_SHA256)
        # The sidebar icon set carries the same miniature.
        self.assertIn(f'path: "{mini}"', self.icons)

    def test_artwork_is_one_ink_and_uses_the_kits_geometry(self) -> None:
        self.assertNotRegex(self.module, r'fill="#')
        self.assertIn('fill="currentColor"', self.module)
        self.assertIn('HEARTGUARD_VIEW_BOX = "0 0 1000 1000"', self.module)
        self.assertIn('WORDMARK_VIEW_BOX = "0 0 566 116"', self.module)
        self.assertIn('STACKED_VIEW_BOX = "0 0 594 608"', self.module)
        self.assertIn('transform="translate(6 8)"', self.module)
        self.assertIn('transform="translate(57 0) scale(0.48)"', self.module)
        self.assertIn('transform="translate(20 496)"', self.module)

    def test_artwork_modules_load_nothing_else(self) -> None:
        for source in (self.module, self.icons):
            self.assertNotRegex(source, r"(?m)^\s*import\s")
            self.assertNotIn("innerHTML", source)
            self.assertNotIn("unsafeHTML", source)
            self.assertNotRegex(source, r"https?://(?!www\.w3\.org/2000/svg)")
        self.assertIn("window.customIcons", self.icons)
        self.assertIn("registry.rubise", self.icons)

    def test_decorative_and_labelled_artwork(self) -> None:
        self.assertIn('aria-hidden=${name.hidden}', self.module)
        self.assertIn('role=${name.role}', self.module)
        self.assertIn('focusable="false"', self.module)
        self.assertIn('return match ? { brand: "RUBISE", rest: match[1] } : null;', self.module)


class BrandPlacementTests(unittest.TestCase):
    def test_panel_header_shows_emblem_and_wordmark(self) -> None:
        panel = _read("www/home_alarm/panel.js")
        self.assertIn('from "./components/rubise_brand.js?v=1"', panel)
        self.assertIn('<span class="panel-brand" aria-hidden="true">${heartguard(html)}</span>', panel)
        self.assertIn('${this._renderPanelTitle(t("app.title"))}', panel)
        self.assertIn('<span class="panel-sr-only">${title}</span>', panel)
        self.assertIn('<span class="panel-wordmark">${wordmark(html)}</span>', panel)
        self.assertNotIn('<ha-icon icon="mdi:shield-home"></ha-icon></span>', panel)

    def test_alarm_card_falls_back_to_the_emblem(self) -> None:
        card = _read("www/card/rubise-alarm-card.js")
        self.assertIn('from "../home_alarm/components/rubise_brand.js?v=1"', card)
        self.assertIn(": heartguard(html)}", card)
        self.assertNotIn("mdi:shield-check-outline", card)
        styles = _read("www/card/rubise-alarm-card-styles.js")
        self.assertIn(".sac-brand-icon .rubise-heartguard", styles)
        self.assertIn("color: var(--sac-accent);", styles)

    def test_history_system_info_and_wizard_show_the_brand(self) -> None:
        history = _read("www/history/view.js")
        self.assertIn('loadModule("../home_alarm/components/rubise_brand.js?v=1")', history)
        self.assertIn('<div class="title-icon" aria-hidden="true">${heartguard(html)}</div>', history)
        self.assertIn(":host([embedded]) .title-icon { display: none; }", history)
        self.assertNotIn("🔔</div>", history)

        system = _read("www/home_alarm/components/system.js")
        self.assertIn('<div class="brand-block" aria-hidden="true">', system)
        self.assertIn("${wordmark(html)}", system)

        wizard = _read("www/home_alarm/components/setup_wizard.js")
        self.assertIn('<div class="header-icon" aria-hidden="true">${heartguard(html)}</div>', wizard)
        self.assertIn('stackedLockup(html, { label: this._t("app.title") })', wizard)
        self.assertNotIn("mdi:rocket-launch-outline", wizard)

    def test_sidebar_uses_the_rubise_icon_set_with_a_fallback(self) -> None:
        panel_py = _read("panel.py")
        self.assertIn('PANEL_ICON    = "rubise:heartguard"', panel_py)
        self.assertIn('PANEL_FALLBACK_ICON = "mdi:shield-home"', panel_py)
        self.assertIn('BRAND_ICONS_URL = "/home_alarm_static/home_alarm/rubise_icons.js?v=2"', panel_py)
        self.assertIn("frontend.add_extra_js_url(hass, BRAND_ICONS_URL)", panel_py)
        self.assertIn("frontend.remove_extra_js_url(hass, BRAND_ICONS_URL)", panel_py)
        self.assertIn("icon = PANEL_ICON if register_brand_icons(hass) else PANEL_FALLBACK_ICON", panel_py)
        init = _read("__init__.py")
        self.assertIn("from .panel import remove_brand_icons", init)
        self.assertIn("    remove_brand_icons(hass)\n", init.replace("\r\n", "\n"))


class BrandImageTests(unittest.TestCase):
    def test_brand_images_have_home_assistant_sizes(self) -> None:
        for name, size in BRAND_IMAGES.items():
            width, height, colour = _png_header(ROOT / "brand" / name)
            self.assertEqual((width, height), size, name)
            self.assertEqual(colour, 6, f"{name} must be RGBA")

    def test_packages_carry_the_brand_images(self) -> None:
        import sys

        sys.path.insert(0, str(private("scripts")))
        from package_notification_integration import runtime_files

        files = runtime_files()
        for name in BRAND_IMAGES:
            self.assertIn(f"custom_components/home_alarm/brand/{name}", files)
        self.assertIn("custom_components/home_alarm/www/home_alarm/rubise_icons.js", files)
        self.assertIn("custom_components/home_alarm/www/home_alarm/components/rubise_brand.js", files)

    def test_notice_reserves_the_artwork(self) -> None:
        notice = " ".join(_read("NOTICE").split())
        self.assertIn(
            "Brand artwork: the RUBISE logo artwork in this program (the Heartguard emblem and "
            "the RUBISE wordmark) is Copyright (C) 2026 Durin-Dragonspire, all rights reserved. "
            "It is not licensed under the GNU Affero General Public License. Modified versions "
            "must remove or replace it.",
            notice,
        )


if __name__ == "__main__":
    unittest.main()
