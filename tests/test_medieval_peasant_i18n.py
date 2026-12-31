from __future__ import annotations

import json
import re
import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
HELP_PAGE = re.compile(
    r"^(?:credentialManager\.help|panel\.(?:help|users\.credentialsManager\.help|system\.help|rfBridge\.help"
    r"|esphome\.help|mqttManager\.help)|notificationsHelp)\."
)
I18N = ROOT / "www" / "home_alarm" / "i18n"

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

class MedievalPeasantCatalogTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.english = flatten(load_catalog("en.js"))
        cls.medieval = flatten(load_catalog("x-medieval-peasant.js"))

    def test_catalog_has_exact_canonical_key_parity(self) -> None:
        self.assertEqual({k for k in self.english if not k.startswith("meta.")}, {k for k in self.medieval if not k.startswith("meta.")})

    def test_placeholders_and_expansion_are_preserved(self) -> None:
        for key, source in self.english.items():
            if key.startswith("meta.") or not isinstance(source, str):
                continue
            styled = str(self.medieval[key])
            self.assertEqual(placeholders(source), placeholders(styled), key)
            self.assertLessEqual(len(styled), max(len(source) * 2.0, len(source) + 45), key)

    def test_protected_product_names_remain_exact(self) -> None:
        protected = ("RUBISE Home Alarm", "Home Assistant", "MQTT", "ESPHome", "RF Bridge", "SOS", "PIN")
        for key, source in self.english.items():
            if key.startswith("meta.") or not isinstance(source, str):
                continue
            for token in protected:
                if token in source:
                    self.assertIn(token, str(self.medieval[key]), f"{key}: {token}")

    def test_help_pages_stay_plain_english(self) -> None:
        changed = [key for key, source in self.english.items() if HELP_PAGE.match(key) and self.medieval[key] != source]
        self.assertEqual([], changed)

    def test_alarm_lifecycle_and_notification_history_are_voiced_and_clear(self) -> None:
        expected = {
            "notifications.alarm_triggered.title": "🚨 ALARM TRIGGERED!",
            "notifications.entry_delay_started.title": "Door's open! The count begins!",
            "notifications.alarm_still_triggered_reminder.title": "Alarm still triggered",
            "notifications.alarm_escalation.title": "Alarm cries louder",
            "notifications.failed_pin.title": "⚠️ Wrong PIN. Who goes there?",
            "notifications.sos_escalation.title": "SOS cries louder",
            "panel.notifications.history.heading": "Crier's Chronicle",
        }
        for key, value in expected.items():
            self.assertEqual(value, self.medieval[key], key)

    def test_prose_outside_help_carries_the_voice(self) -> None:
        prose = [
            key for key, source in self.english.items()
            if not key.startswith("meta.") and isinstance(source, str)
            and len(source.strip().split()) >= 4 and not HELP_PAGE.match(key)
        ]
        transformed = sum(self.english[key] != self.medieval[key] for key in prose)
        self.assertGreaterEqual(transformed / len(prose), 0.75)

    def test_primary_panel_vocabulary_belongs_to_the_village(self) -> None:
        expected = {
            "panel.tabs.overview": "The Village Green",
            "panel.tabs.users": "Good Folk",
            "panel.tabs.modes": "Watch Duties",
            "panel.tabs.zones": "The Fields",
            "panel.tabs.sensors": "Lookouts",
            "panel.tabs.sensorAlerts": "Lookout Hollers",
            "panel.tabs.notifications": "Town Crier",
            "panel.tabs.recipes": "Old Customs",
            "panel.tabs.devices": "Contraptions",
            "panel.tabs.system": "Lord's Business",
        }
        for key, value in expected.items():
            self.assertEqual(value, self.medieval[key], key)

    def test_decorative_announcements_and_fillers_are_absent(self) -> None:
        text = "\n".join(str(value) for value in self.medieval.values() if isinstance(value, str))
        self.assertNotRegex(text, r"(?im)^(?:Prithee|Pray|Attend|Be it known|Mark this well|Thus doth the matter stand)[:,]")
        self.assertNotRegex(text, r"(?i)(?:Duly noted|Indeed)\.$")

    def test_known_bad_archaic_grammar_is_absent(self) -> None:
        text = "\n".join(str(value) for value in self.medieval.values() if isinstance(value, str))
        self.assertNotRegex(text, r"(?i)\bdoth\s+[A-Za-z]+(?:eth|th)\b")
        self.assertNotRegex(text, r"(?i)\b(?:to|may|can|shall|must|should|could|would)\s+[A-Za-z]+eth\b")
        self.assertNotRegex(text, r"(?i)\btest\s+changeth\b")
        self.assertNotRegex(text, r"(?i)\bthou\s+(?:is|has|does|are|were)\b")
        self.assertNotRegex(text, r"(?i)\bthou\s+(?:shall|will|may|should|could|would)\b")
        self.assertNotRegex(text, r"(?i)\bthee\s+(?:must|shall|should|can|may)\b")


if __name__ == "__main__":
    unittest.main()
