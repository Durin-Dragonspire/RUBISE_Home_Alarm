"""Home Assistant dialog translations match the English source."""
from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
TRANSLATIONS = ROOT / "translations"
PLACEHOLDER = re.compile(r"\{[a-z_]+\}")
# The app's languages, named as Home Assistant names them.
LANGUAGES = {
    "cs", "da", "de", "el", "es", "fi", "fr", "hr", "hu", "id", "it", "ja", "ko", "nb",
    "nl", "pl", "pt", "pt-BR", "ro", "ru", "sk", "sl", "sr", "sv", "tr", "uk",
    "zh-Hans", "zh-Hant",
}


def flatten(node: object, prefix: str = "") -> dict[str, str]:
    if isinstance(node, dict):
        out: dict[str, str] = {}
        for key, value in node.items():
            out.update(flatten(value, f"{prefix}.{key}" if prefix else key))
        return out
    assert isinstance(node, str), prefix
    return {prefix: node}


class HomeAssistantTranslationTests(unittest.TestCase):
    def setUp(self) -> None:
        self.english = flatten(json.loads((TRANSLATIONS / "en.json").read_text("utf-8")))

    def test_strings_json_is_the_english_translation(self) -> None:
        self.assertEqual(
            json.loads((ROOT / "strings.json").read_text("utf-8")),
            json.loads((TRANSLATIONS / "en.json").read_text("utf-8")),
        )

    def test_every_app_language_has_a_translation(self) -> None:
        present = {path.stem for path in TRANSLATIONS.glob("*.json")} - {"en"}
        self.assertEqual(present, LANGUAGES)

    def test_translations_have_the_english_keys_and_placeholders(self) -> None:
        for language in sorted(LANGUAGES):
            with self.subTest(language=language):
                strings = flatten(json.loads((TRANSLATIONS / f"{language}.json").read_text("utf-8")))
                self.assertEqual(set(strings), set(self.english))
                for key, english in self.english.items():
                    self.assertTrue(strings[key].strip(), key)
                    self.assertEqual(
                        sorted(PLACEHOLDER.findall(strings[key])),
                        sorted(PLACEHOLDER.findall(english)),
                        key,
                    )

    def test_menus_and_choice_lists_are_labelled_by_translations(self) -> None:
        # Menus pass only keys and select lists name a translation_key, so
        # every label must come from the translation files.
        source = (ROOT / "options_flow.py").read_text("utf-8")
        english = json.loads((TRANSLATIONS / "en.json").read_text("utf-8"))
        self.assertNotRegex(source, r"menu_options=\{")
        steps = english["options"]["step"]
        for step in re.findall(r'async_show_menu\(\s*step_id="([a-z_]+)"', source):
            with self.subTest(step=step):
                self.assertTrue(steps[step]["menu_options"])
        for key in set(re.findall(r'"translation_key": "([a-z_]+)"', source)):
            with self.subTest(selector=key):
                self.assertTrue(english["selector"][key]["options"])
        for step, labels in ((s, v.get("menu_options", {})) for s, v in steps.items()):
            for option in labels:
                with self.subTest(menu_option=option):
                    self.assertIn(f"async def async_step_{option}(", source, step)

    def test_typed_confirmation_phrase_stays_literal(self) -> None:
        # The recovery form compares the typed text with this exact phrase.
        keys = [key for key, value in self.english.items() if "RESET CONFIG LOCK" in value]
        self.assertTrue(keys)
        for language in sorted(LANGUAGES):
            strings = flatten(json.loads((TRANSLATIONS / f"{language}.json").read_text("utf-8")))
            for key in keys:
                self.assertIn("RESET CONFIG LOCK", strings[key], f"{language} {key}")


if __name__ == "__main__":
    unittest.main()
