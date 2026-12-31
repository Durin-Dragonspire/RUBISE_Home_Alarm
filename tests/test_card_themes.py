"""Alarm card themes: tonal surfaces, accent themes, Merlot's own surfaces, RUBISE default, contrast."""

from __future__ import annotations

import re
import unittest
from pathlib import Path
from private_files import private

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
STYLES = re.sub(
    r"/\*.*?\*/\r?\n", "", (ROOT / "www/card/rubise-alarm-card-styles.js").read_text(encoding="utf-8"), flags=re.S
)
THEMES = ["rubise", "merlot", "blue", "noir", "red", "gold", "green", "pink"]
ACCENTS = {"accent", "accent-text", "accent-soft", "accent-strong", "accent-border"}
# Merlot is the one theme that brings its own surfaces and text.
SURFACES = {"bg", "panel", "panel-hover", "card-border", "border", "border-strong", "text", "muted", "subtle"}


def _read(path: str) -> str:
    return (ROOT / path).read_text(encoding="utf-8")


def _block(selector: str) -> dict[str, str]:
    match = re.search(r"(?:^|\n)" + re.escape(selector) + r" \{\r?\n(.*?)\r?\n\}", STYLES, re.S)
    if not match:
        raise AssertionError(f"missing CSS block {selector}")
    return dict(re.findall(r"--sac-([a-z-]+):\s*([^;]+);", match.group(1)))


def _rgb(value: str, under: tuple[float, float, float] | None = None) -> tuple[float, float, float]:
    value = value.strip()
    if value.startswith("#"):
        return tuple(int(value[i:i + 2], 16) for i in (1, 3, 5))  # type: ignore[return-value]
    parts = [float(p) for p in re.findall(r"[\d.]+", value)]
    r, g, b, a = parts
    if under is None:
        raise AssertionError(f"translucent colour {value} needs a backdrop")
    return tuple(a * c + (1 - a) * u for c, u in zip((r, g, b), under))  # type: ignore[return-value]


def _luminance(rgb: tuple[float, float, float]) -> float:
    def channel(c: float) -> float:
        c /= 255
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    r, g, b = (channel(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def _contrast(a, b) -> float:
    la, lb = sorted((_luminance(a), _luminance(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)


def _palette(theme: str, mode: str) -> dict[str, str]:
    values = dict(_block(".sac-card"))
    if mode == "light":
        values.update(_block(".sac-card.sac-mode-light"))
    values.update(_block(f".sac-theme-{theme}.sac-mode-{mode}"))
    return values


class CardThemeListTest(unittest.TestCase):
    def test_every_theme_list_has_the_same_themes(self):
        sources = {
            "card": (_read("www/card/rubise-alarm-card.js"), r"CARD_THEME_OPTIONS = new Set\(\[([^\]]+)\]"),
            "editor": (_read("www/card/rubise-alarm-card-editor.js"), r"THEME_OPTIONS = \[([^\]]+)\]"),
            "helpers": (_read("www/card/rubise-alarm-card-helpers.js"), r"clampChoice\(merged\.theme, \[([^\]]+)\]"),
            "panel": (_read("www/home_alarm/components/alarm_card.js"), r"OVERVIEW_CARD_THEMES = \[([^\]]+)\]"),
            "api": (_read("api.py"), r"SUPPORTED_OVERVIEW_CARD_THEMES = \{([^}]+)\}"),
            "storage": (_read("storage.py"), r"_SUPPORTED_OVERVIEW_CARD_THEMES = \{([^}]+)\}"),
        }
        for name, (text, pattern) in sources.items():
            with self.subTest(name=name):
                found = re.findall(r'"([a-z]+)"', re.search(pattern, text).group(1))
                self.assertEqual([t for t in found if t != "auto"], THEMES)

    def test_the_translation_check_has_the_same_themes(self):
        text = private("scripts/validate_i18n.mjs").read_text(encoding="utf-8")
        found = re.search(r"OVERVIEW_CARD_THEME_IDS = \[([^\]]+)\]", text).group(1)
        self.assertEqual([t for t in re.findall(r'"([a-z]+)"', found) if t != "auto"], THEMES)

    def test_rubise_is_the_default_theme(self):
        self.assertIn('"theme": "rubise",', _read("api.py"))
        self.assertIn('"theme": "rubise",', _read("storage.py"))
        self.assertIn('theme: "rubise",', _read("www/home_alarm/components/alarm_card.js"))
        card = _read("www/card/rubise-alarm-card.js")
        self.assertIn('_overviewSetting("theme", "rubise")', card)
        self.assertIn('CARD_THEME_OPTIONS.has(value) ? value : "rubise"', card)

    def test_every_catalogue_names_the_rubise_theme(self):
        for path in sorted((ROOT / "www/home_alarm/i18n").glob("*.js")):
            if path.name in {"index.js", "registry.js"}:
                continue
            with self.subTest(language=path.stem):
                self.assertEqual(path.read_text(encoding="utf-8").count('"rubise": "RUBISE"'), 1)


class CardSurfaceTest(unittest.TestCase):
    def test_decoration_only_comes_with_the_theme_glow(self):
        """Gradients and glow are opt-out: they only appear under .sac-glow-on."""
        for token in ("sac-card::before", "text-shadow: 0"):
            self.assertNotIn(token, STYLES)
        for rule in re.finditer(r"(?:^|\n)([^{}\n][^{}]*?) \{\r?\n(.*?)\r?\n\}", STYLES, re.S):
            selector, body = rule.group(1), rule.group(2)
            if any(token in body for token in ("gradient(", "var(--sac-glow)", "drop-shadow(")):
                with self.subTest(selector=selector):
                    for part in selector.split(","):
                        self.assertRegex(part, r"\.sac-glow-(soft|full)\b")

    def test_theme_glow_has_three_levels_and_defaults_to_soft(self):
        for path, name in (("api.py", "SUPPORTED_OVERVIEW_CARD_GLOW"), ("storage.py", "_SUPPORTED_OVERVIEW_CARD_GLOW")):
            text = _read(path)
            self.assertIn(name + ' = {"off", "soft", "full"}', text)
            self.assertIn('"theme_glow": "soft",', text)
        helpers = _read("www/card/rubise-alarm-card-helpers.js")
        self.assertIn('THEME_GLOW_LEVELS = ["off", "soft", "full"]', helpers)
        # The earlier on/off form still reads as soft/off.
        self.assertIn('if (value === true || value === "true") return "soft";', helpers)
        self.assertIn('if (value === false || value === "false") return "off";', helpers)
        card = _read("www/card/rubise-alarm-card.js")
        self.assertIn('normalizeThemeGlow(this._overviewSetting("theme_glow", "soft"), "soft")', card)
        self.assertIn("`sac-glow-${this._themeGlow()}`", card)
        for level in ("soft", "full"):
            self.assertIn(f".sac-card.sac-glow-{level} {{", STYLES)

    def test_themes_only_set_accents(self):
        for theme in THEMES:
            for mode in ("dark", "light"):
                with self.subTest(theme=theme, mode=mode):
                    keys = set(_block(f".sac-theme-{theme}.sac-mode-{mode}"))
                    self.assertEqual(keys, ACCENTS | SURFACES if theme == "merlot" else ACCENTS)


class CardContrastTest(unittest.TestCase):
    """WCAG AA: 4.5:1 for text, 3:1 for the emblem and icons."""

    def test_text_and_accents_are_readable_in_every_theme(self):
        for theme in THEMES:
            for mode in ("dark", "light"):
                p = _palette(theme, mode)
                bg, panel = _rgb(p["bg"]), _rgb(p["panel"])
                soft = _rgb(p["accent-soft"], panel)
                accent = _rgb(p["accent"])
                # --sac-wash at full glow is the strongest tint any text sits on.
                selector = ".sac-card.sac-glow-full" + (".sac-mode-light" if mode == "light" else "")
                alpha = int(re.search(r"var\(--sac-accent\) (\d+)%", _block(selector)["wash"]).group(1)) / 100
                wash = tuple(alpha * a + (1 - alpha) * c for a, c in zip(accent, bg))
                button = tuple(alpha * a + (1 - alpha) * c for a, c in zip(accent, panel))
                checks = {
                    "text": (_rgb(p["text"]), (bg, panel, wash, button), 4.5),
                    "muted": (_rgb(p["muted"]), (bg, panel, wash), 4.5),
                    "subtle": (_rgb(p["subtle"]), (bg, panel), 4.5),
                    "accent text": (_rgb(p["accent-text"]), (bg, panel, soft, wash), 4.5),
                    "accent icon": (_rgb(p["accent"]), (bg, panel, wash, button), 3.0),
                }
                for name, (fg, grounds, minimum) in checks.items():
                    for ground in grounds:
                        with self.subTest(theme=theme, mode=mode, check=name, ground=ground):
                            self.assertGreaterEqual(_contrast(fg, ground), minimum)

    def test_alarm_state_colours_are_readable(self):
        for mode in ("dark", "light"):
            p = _palette("rubise", mode)
            for tone in ("good", "amber", "alarm", "info"):
                with self.subTest(mode=mode, tone=tone):
                    self.assertGreaterEqual(_contrast(_rgb(p[tone]), _rgb(p[f"{tone}-bg"])), 4.5)
            for fill in ("danger-fill", "danger-fill-hover"):
                with self.subTest(mode=mode, fill=fill):
                    self.assertGreaterEqual(_contrast(_rgb(p["on-danger"]), _rgb(p[fill])), 4.5)

    def test_functional_controls_are_readable(self):
        for mode, selector in (("dark", ".sac-card.sac-functional-controls"),
                               ("light", ".sac-card.sac-functional-controls.sac-mode-light")):
            p = _palette("rubise", mode)
            controls = _block(selector)
            panel = _rgb(p["panel"])
            with self.subTest(mode=mode):
                self.assertGreaterEqual(_contrast(_rgb(controls["control-accent-text"]), panel), 4.5)
                self.assertGreaterEqual(_contrast(_rgb(controls["control-accent"]), _rgb(p["bg"])), 3.0)


class CardSettingsLayoutTest(unittest.TestCase):
    """Everyday settings stay visible; the rest sit in closed sections, each once."""

    EVERYDAY = ["theme", "theme_glow", "layout", "size", "keypad_mode", "recent_activity_limit"]
    PANEL_ADVANCED = [
        "match_theme_elements", "show_header_icon", "active_sensor_limit", "show_sensor_source",
        "show_sensor_duration", "fast_feedback", "keypad_button_size", "keypad_density", "pin_prompt_arm",
        "pin_prompt_disarm", "pin_takeover_enabled", "pin_takeover_timeout", "show_sos_incidents",
        "show_duress_incidents", "show_sos_acknowledge", "show_sos_clear", "show_sos_button",
        "sos_button_hold_seconds",
    ]

    def test_panel_tab_shows_every_setting_once(self):
        panel = _read("www/home_alarm/components/alarm_card.js")
        everyday = panel[panel.index("  _renderEveryday(overviewCard) {"):panel.index("  _renderAppearanceSection(")]
        for key in self.EVERYDAY:
            marker = "this._updateOverviewLayout(e.target.value)" if key == "layout" else f"_updateOverviewCard({{ {key}:"
            with self.subTest(key=key):
                self.assertEqual(panel.count(marker), 1)
                self.assertIn(marker, everyday)
        for key in self.PANEL_ADVANCED:
            with self.subTest(key=key):
                self.assertEqual(panel.count(f"_updateOverviewCard({{ {key}:"), 1)
                self.assertNotIn(f"_updateOverviewCard({{ {key}:", everyday)
                self.assertIn(f'"{key}"', panel)  # listed in its section's keys for the changed marker
        self.assertEqual(panel.count('<details class="advanced-details">'), 1)  # the shared section template
        self.assertLess(panel.index("${this._renderGlobalFallback(overviewCard)}"),
                        panel.index("${this._renderTemplates()}"))

    def test_dashboard_editor_groups_the_same_way(self):
        editor = _read("www/card/rubise-alarm-card-editor.js")
        form = editor[editor.index('<div class="form">'):]
        everyday = form[form.index('t("overviewCard.editor.everyday")'):form.index('${section("appearance"')]
        for key in self.EVERYDAY:
            with self.subTest(key=key):
                self.assertEqual(len(re.findall(rf'(?:_select|_toggle|_autoToggle|_autoNumber)\("{key}"|data-key="{key}"', form)), 1)
                self.assertRegex(everyday, rf'(?:_select|_toggle|_autoToggle|_autoNumber)\("{key}"|data-key="{key}"')
        for key in self.PANEL_ADVANCED + ["icon_url", "activity_time_format", "more_view_mode",
                                          "unavailable_grace_seconds", "hidden_action_enabled"]:
            with self.subTest(key=key):
                self.assertEqual(len(re.findall(rf'(?:_select|_toggle|_autoToggle|_autoNumber)\("{key}"|data-key="{key}"', form)), 1)
                self.assertNotRegex(everyday, rf'(?:_select|_toggle|_autoToggle|_autoNumber)\("{key}"|data-key="{key}"')
        self.assertEqual(re.findall(r'\$\{section\("(\w+)"', form), ["appearance", "content", "keypad", "sos", "hidden"])
        self.assertIn('this._openSections.has(id) ? "open" : ""', editor)


class HistoryButtonTest(unittest.TestCase):
    """The card's History button opens the Alarm History panel, so it follows that panel."""

    def test_the_status_reports_whether_alarm_history_is_on(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        payload = api.split("def _card_status_payload", 1)[1].split("\ndef ", 1)[0]
        self.assertIn('"history_panel": (storage.data.get("ui_panels") or {}).get("history_panel_enabled") is True', payload)
        self.assertNotIn('"history_panel": True', payload)

    def test_the_button_needs_the_panel_and_the_card_setting(self):
        card = (ROOT / "www/card/rubise-alarm-card.js").read_text(encoding="utf-8")
        helper = card.split("_showHistoryButton() {", 1)[1].split("\n  }", 1)[0]
        self.assertIn("show_history_button", helper)
        self.assertIn("capabilities?.history_panel === true", helper)
        self.assertIn("${this._showHistoryButton() ? html`", card)
        self.assertEqual(card.count("this._openHistoryPanel(event)"), 1)


class StatePillTest(unittest.TestCase):
    """The state pill clips long names, so its text needs room below the baseline."""

    def test_the_clip_leaves_room_for_letters_that_hang_below_the_line(self):
        rule = re.search(r"\n\.sac-state-pill span \{(.*?)\}", STYLES, re.S).group(1)
        self.assertIn("overflow: hidden", rule)
        self.assertGreaterEqual(float(re.search(r"line-height: ([\d.]+);", rule).group(1)), 1.3)


if __name__ == "__main__":
    unittest.main()
