from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

from private_files import fun_styles

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
I18N = ROOT / "www" / "home_alarm" / "i18n"
# Real Help pages; the small hints on normal pages are not included.
HELP_PAGE = re.compile(
    r"^(?:credentialManager\.help|panel\.(?:help|users\.credentialsManager\.help|system\.help|"
    r"rfBridge\.help|esphome\.help|mqttManager\.help)|notificationsHelp)\."
)


def load_catalog(name: str) -> dict:
    text = (I18N / name).read_text(encoding="utf-8-sig").strip()
    return json.loads(text[len("export default ") :].removesuffix(";").strip())


def flatten(value: object, prefix: str = "", out: dict[str, object] | None = None) -> dict[str, object]:
    out = out if out is not None else {}
    if isinstance(value, dict):
        for key, child in value.items():
            flatten(child, f"{prefix}.{key}" if prefix else str(key), out)
    else:
        out[prefix] = value
    return out


def placeholders(value: object) -> set[str]:
    return set(re.findall(r"\{\{\s*[A-Za-z0-9_.-]+\s*\}\}|(?<!\{)\{\s*[A-Za-z_][A-Za-z0-9_]*\s*\}(?!\})", str(value or "")))


class PirateCatalogTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.english = flatten(load_catalog("en.js"))
        cls.pirate = flatten(load_catalog("x-pirate.js"))

    def test_catalog_has_exact_canonical_key_parity(self) -> None:
        self.assertEqual(
            {key for key in self.english if not key.startswith("meta.")},
            {key for key in self.pirate if not key.startswith("meta.")},
        )

    def test_placeholders_numbers_and_expansion_are_preserved(self) -> None:
        for key, source in self.english.items():
            if key.startswith("meta.") or not isinstance(source, str):
                continue
            styled = str(self.pirate[key])
            self.assertEqual(placeholders(source), placeholders(styled), key)
            self.assertEqual(re.findall(r"\b\d+(?:\.\d+)?\b", source), re.findall(r"\b\d+(?:\.\d+)?\b", styled), key)
            self.assertLessEqual(len(styled), max(len(source) * 1.5, len(source) + 30), key)

    def test_protected_product_names_remain_exact(self) -> None:
        protected = ("RUBISE Home Alarm", "Home Assistant", "MQTT", "ESPHome", "RF Bridge", "SOS", "PIN", "JSON", "YAML")
        for key, source in self.english.items():
            if key.startswith("meta.") or not isinstance(source, str):
                continue
            for token in protected:
                if token in source:
                    self.assertIn(token, str(self.pirate[key]), f"{key}: {token}")

    def test_help_pages_stay_plain_english(self) -> None:
        for key, source in self.english.items():
            if HELP_PAGE.match(key):
                self.assertEqual(source, self.pirate[key], key)

    def test_alarm_title_says_what_happened(self) -> None:
        self.assertEqual("🚨 ALARM TRIGGERED!", self.pirate["notifications.alarm_triggered.title"])

    def test_pirate_rewrites_grammar_and_vocabulary(self) -> None:
        fixtures = {
            "The system is ready.": "The ship be ready to sail.",
            "You can review your notification history.": "Ye can inspect yer signal logbook.",
            "No devices are configured.": "No ship's gear be rigged.",
            "Choose the notification device before you continue.": "Pick th' signal horn afore ye continue.",
            "The settings are stored in Home Assistant.": "Th' captain's orders be stowed in Home Assistant.",
            "Alarm triggered": "Trouble aboard! Alarm bell be ringin'!",
        }
        for source, target in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(target, fun_styles().pirate_style_value("fixture", source))

    def test_major_panel_sections_keep_a_pirate_prose_baseline(self) -> None:
        sections = (
            "overview", "users", "modes", "zones", "sensors", "sensorAlerts",
            "sos", "notifications", "recipes", "devices", "mqttManager",
            "rfBridge", "esphome", "alarmCard", "system",
        )
        for section in sections:
            prefix = f"panel.{section}."
            prose = [
                (key, value)
                for key, value in self.english.items()
                if key.startswith(prefix)
                and not HELP_PAGE.match(key)
                and isinstance(value, str)
                and len(value.split()) >= 4
                and not fun_styles().should_skip(key, value)
            ]
            with self.subTest(section=section):
                self.assertTrue(prose, f"No prose audited for {section}")
                changed = sum(self.pirate.get(key) != value for key, value in prose)
                self.assertGreaterEqual(changed / len(prose), 0.5)

    def test_pirate_catalog_has_no_decorative_fallbacks(self) -> None:
        text = "\n".join(str(value) for value in self.pirate.values() if isinstance(value, str))
        self.assertNotRegex(text, r"(?im)^\s*(?:Arr[,!]|Aye, matey|Ahoy there|Avast!|Listen close|Mark this well)")
        self.assertNotRegex(text, r"(?im)\s(?:Aye|Arrr)\.?$")

    def test_alarm_notification_lifecycle_uses_clear_pirate_voice(self) -> None:
        self.assertEqual("Entry delay has begun!", self.pirate["notifications.entry_delay_started.title"])
        self.assertEqual("Alarm still triggered!", self.pirate["notifications.alarm_still_triggered_reminder.title"])
        self.assertEqual("Alarm raised higher", self.pirate["notifications.alarm_escalation.title"])
        self.assertIn("or the alarm rings", self.pirate["notifications.entry_delay_started.message"])
        self.assertIn("Latest snitch", self.pirate["notifications.alarm_still_triggered_reminder.message"])
        self.assertEqual("⚠️ Failed PIN Try", self.pirate["notifications.failed_pin.title"])
        self.assertEqual("🔒 System Locked in the Brig", self.pirate["notifications.locked_out.title"])
        self.assertEqual("SOS / Duress mayday!", self.pirate["notifications.sos_triggered.title"])

    def test_help_and_notification_prose_belongs_to_the_ship(self) -> None:
        voice = re.compile(
            r"(?i)\b(?:ye|yer|be|afore|crew|crewmate|captain|quartermaster|ship|deck|helm|hold|hatch|"
            r"rigging|watch|lookout|signal|flag|horn|logbook|bell|aboard|course|chart|voyage|waters|"
            r"orders|reckoning|tide|mast|harbour|shipshape|stowed|fitting-out|arr|snitch|parrot|squawk|"
            r"brig|swab|bury|buried|sink|sunk|matey|gear|spyglass|afoot|ain't|fer|me|\w+in')(?:\w*\b|(?<='))"
        )
        prose = [
            key for key, source in self.english.items()
            if isinstance(source, str)
            and len(source.split()) >= 4
            and (key.startswith("panel.notifications.") or key.startswith("notifications."))
        ]
        styled = sum(
            self.pirate[key] != self.english[key] and bool(voice.search(str(self.pirate[key])))
            for key in prose
        )
        self.assertGreaterEqual(styled / len(prose), 0.65)

    def test_known_bad_pirate_grammar_is_absent(self) -> None:
        text = "\n".join(str(value) for value in self.pirate.values() if isinstance(value, str))
        self.assertNotRegex(text, r"(?i)\bcheck ye\s+")
        self.assertNotRegex(text, r"(?i)\byer\s+(?:must|shall|should|can|may|will)\b")
        self.assertNotRegex(text, r"(?i)\bme\s+(?:MQTT|Home Assistant|ESPHome|RF Bridge|PIN|SOS|API|JSON|YAML)\b")
        self.assertNotRegex(text, r"(?i)\bbe\s+(?:been|was|were|will)\b")
        self.assertNotRegex(text, r"(?i)\barr{3,}\b")

    def test_no_unsafe_pirate_narrative_is_invented(self) -> None:
        unsafe = re.compile(r"(?i)\b(?:battle|weapon|enemy ships?|cannons?|cutlass)\b")
        for key, source in self.english.items():
            if not isinstance(source, str) or unsafe.search(source):
                continue
            self.assertIsNone(unsafe.search(str(self.pirate[key])), key)


if __name__ == "__main__":
    unittest.main()
