from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

from private_files import private
from notification_i18n import (
    get_mobile_language_options,
    resolve_mobile_device_language,
)


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class MobileLanguageTests(unittest.TestCase):
    def test_manifest_and_mobile_options_match(self):
        manifest = json.loads(
            (ROOT / "mobile_locale_manifest.json").read_text(encoding="utf-8")
        )
        manifest_ids = [item["id"] for item in manifest["locales"]]
        option_ids = [item["id"] for item in get_mobile_language_options()]
        self.assertEqual(set(manifest_ids), set(option_ids))
        self.assertNotIn("x-pirate", option_ids)

    def test_regional_script_and_fallback_resolution(self):
        cases = {
            "pt-BR": "pt-BR",
            "pt_AO": "pt-PT",
            "zh-TW": "zh-Hant",
            "zh-Hans-CN": "zh-Hans",
            "fr-CA": "fr",
            "in-ID": "id",
            "zz-ZZ": "en",
            "": "en",
        }
        for requested, expected in cases.items():
            with self.subTest(requested=requested):
                self.assertEqual(resolve_mobile_device_language(requested), expected)

    def test_manifest_matches_flutter_catalog_variants(self):
        manifest = json.loads(
            (ROOT / "mobile_locale_manifest.json").read_text(encoding="utf-8")
        )
        arb_dir = (
            private("Mobile_app/apps/rubise_home_alarm/lib/l10n")
        )
        stems = {path.stem.removeprefix("app_") for path in arb_dir.glob("app_*.arb")}
        expected_variants = {
            item.replace("-", "_") for item in manifest["app_catalog_variants"]
        }
        self.assertEqual(expected_variants, stems)
        for item in manifest["locales"]:
            stem = item["app_locale"].replace("-", "_")
            self.assertIn(stem, stems, item["id"])

        generated_registry = (
            private("Mobile_app")
            / "apps"
            / "rubise_home_alarm"
            / "lib"
            / "src"
            / "features"
            / "language"
            / "domain"
            / "mobile_locale_registry.dart"
        ).read_text(encoding="utf-8")
        generated_ids = set(
            re.findall(r"MobileLocaleOption\(\s*id: '([^']+)'", generated_registry)
        )
        self.assertEqual({item["id"] for item in manifest["locales"]}, generated_ids)

    def test_every_flutter_catalog_has_the_same_typed_contract(self):
        arb_dir = (
            private("Mobile_app/apps/rubise_home_alarm/lib/l10n")
        )
        english = json.loads((arb_dir / "app_en.arb").read_text(encoding="utf-8"))
        expected_keys = set(english)
        expected_placeholders = {
            key.removeprefix("@"): set(value.get("placeholders", {}))
            for key, value in english.items()
            if key.startswith("@") and isinstance(value, dict)
        }
        for path in arb_dir.glob("app_*.arb"):
            catalog = json.loads(path.read_text(encoding="utf-8"))
            self.assertEqual(expected_keys, set(catalog), path.name)
            for key, names in expected_placeholders.items():
                metadata = catalog.get(f"@{key}", {})
                self.assertEqual(
                    names,
                    set(metadata.get("placeholders", {})),
                    f"{path.name}:{key}",
                )
                for name in names:
                    self.assertRegex(
                        catalog[key],
                        rf"\{{{re.escape(name)}(?:\}}|\s*,)",
                        f"{path.name}:{key}:{name}",
                    )

    def test_native_widget_catalogs_cover_every_official_locale(self):
        manifest = json.loads(
            (ROOT / "mobile_locale_manifest.json").read_text(encoding="utf-8")
        )
        expected = {item["id"] for item in manifest["locales"]}
        ios = json.loads(
            (
                private("Mobile_app")
                / "apps"
                / "rubise_home_alarm"
                / "ios"
                / "RubiseWidgetsExtension"
                / "Localizable.xcstrings"
            ).read_text(encoding="utf-8")
        )
        for key, value in ios["strings"].items():
            self.assertEqual(expected, set(value.get("localizations", {})), key)

        android = (
            private("Mobile_app")
            / "packages"
            / "rubise_widgets"
            / "android"
            / "src"
            / "main"
            / "res"
        )
        android_dirs = {"en": "values", "id": "values-in", "pt-BR": "values-pt-rBR",
                        "pt-PT": "values-pt-rPT", "zh-Hans": "values-b+zh+Hans",
                        "zh-Hant": "values-b+zh+Hant"}
        for locale in expected:
            folder = android_dirs.get(locale, f"values-{locale}")
            self.assertTrue((android / folder / "strings.xml").is_file(), locale)

        provider = (
            private("Mobile_app")
            / "packages"
            / "rubise_widgets"
            / "android"
            / "src"
            / "main"
            / "kotlin"
            / "io"
            / "rubisehomealarm"
            / "rubise_widgets"
            / "RubiseAlarmWidgetProvider.kt"
        ).read_text(encoding="utf-8")
        block = re.search(
            r"SUPPORTED_PRESENTATION_LOCALES\s*=\s*setOf\((.*?)\)\s*\n",
            provider,
            re.DOTALL,
        )
        self.assertIsNotNone(block)
        self.assertEqual(expected, set(re.findall(r'"([^"]+)"', block.group(1))))


if __name__ == "__main__":
    unittest.main()
