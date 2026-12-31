from __future__ import annotations

import json
import re
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
I18N = ROOT / "www" / "home_alarm" / "i18n"
# Real Help pages stay in English; the small hints on normal pages use the voice.
HELP_PAGE = re.compile(
    r"^(?:credentialManager\.help|panel\.(?:help|users\.credentialsManager\.help|system\.help"
    r"|rfBridge\.help|esphome\.help|mqttManager\.help)|notificationsHelp)\."
)


def load_catalog(name: str) -> dict:
    text = (I18N / name).read_text(encoding="utf-8-sig").strip()
    assert text.startswith("export default ")
    return json.loads(text[len("export default ") :].removesuffix(";").strip())


def flatten(value: object, prefix: str = "", out: dict[str, object] | None = None) -> dict[str, object]:
    out = out if out is not None else {}
    if isinstance(value, dict):
        for key, child in value.items():
            full = f"{prefix}.{key}" if prefix else str(key)
            flatten(child, full, out)
    else:
        out[prefix] = value
    return out


def placeholders(value: object) -> set[str]:
    return set(
        re.findall(
            r"\{\{\s*[A-Za-z0-9_.-]+\s*\}\}|(?<!\{)\{\s*[A-Za-z_][A-Za-z0-9_]*\s*\}(?!\})",
            str(value or ""),
        )
    )


class UwuCatalogTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.english = flatten(load_catalog("en.js"))
        cls.uwu = flatten(load_catalog("x-uwu.js"))

    def test_catalog_has_exact_canonical_key_parity(self) -> None:
        english = {key for key in self.english if not key.startswith("meta.")}
        uwu = {key for key in self.uwu if not key.startswith("meta.")}
        self.assertEqual(english, uwu)

    def test_every_placeholder_is_preserved(self) -> None:
        for key, source in self.english.items():
            if key.startswith("meta.") or not isinstance(source, str):
                continue
            self.assertEqual(placeholders(source), placeholders(self.uwu[key]), key)

    def test_protected_product_names_remain_exact(self) -> None:
        protected = ("RUBISE Home Alarm", "Home Assistant", "MQTT", "ESPHome", "RF Bridge", "SOS", "PIN")
        for key, source in self.english.items():
            if not isinstance(source, str) or key.startswith("meta."):
                continue
            for token in protected:
                if token in source:
                    self.assertIn(token, str(self.uwu[key]), f"{key}: {token}")

    def test_help_stays_plain_english(self) -> None:
        help_keys = [key for key in self.english if HELP_PAGE.match(key)]
        self.assertGreater(len(help_keys), 1000)
        for key in help_keys:
            self.assertEqual(self.english[key], self.uwu[key], key)

    def test_rewritten_areas_use_short_texting_voice_not_baby_talk(self) -> None:
        keys = [key for key in self.uwu if not key.startswith("meta.") and not HELP_PAGE.match(key)]
        self.assertGreater(len(keys), 5000)
        for key in keys:
            self.assertNotRegex(str(self.uwu[key]), r"(?i)\b(?:awawm|widdwe|widdle|watchews?|fwiends?|siwen|pwease|woutines?|eek|eep)\b", key)

    def test_safety_alerts_stay_unmistakable(self) -> None:
        required = {
            "notifications.alarm_triggered.title": "alarm triggered",
            "notifications.alarm_still_triggered_reminder.title": "still triggered",
            "notifications.alarm_disarmed.title": "disarmed",
            "notifications.alarm_armed.title": "armed",
            "notifications.sos_triggered.title": "SOS / Duress",
            "notifications.entry_delay_started.message": "disarm within",
            "notifications.sensor_alert_test.message": "not triggered",
            "panel.overview.states.armed_away": "armed away",
        }
        for key, words in required.items():
            if key in self.uwu:
                self.assertIn(words, self.uwu[key], key)

    def test_catalog_does_not_use_canned_wrappers(self) -> None:
        text = "\n".join(
            str(value)
            for key, value in self.uwu.items()
            if not key.startswith("meta.") and isinstance(value, str)
        )
        self.assertNotRegex(text, r"(?im)^\s*(?:Hewwo[~,!]?|UwU[~,!]?|Omg omg[~,!]?|Okay okay[~,!]?|Paw-tip[~,!]?)")
        self.assertNotRegex(
            text,
            r"(?i)(?:u got this|aww tidy now|now the widdle flow makes sense|pwease check each widdle item)",
        )

    def test_major_panel_configuration_namespaces_use_the_voice(self) -> None:
        namespaces = (
            "panel.users.",
            "panel.modes.",
            "panel.zones.",
            "panel.sensors.",
            "panel.sensorAlerts.",
            "panel.sos.",
            "panel.escalation.",
            "panel.notifications.",
            "panel.recipes.",
            "panel.devices.",
            "panel.mqtt.",
            "panel.mqttManager.",
            "panel.rfBridge.",
            "panel.esphome.",
            "panel.system.",
            "panel.configLock.",
            "panel.backup.",
            "panel.card.",
            "panel.alarmCard.",
        )
        for namespace in namespaces:
            candidates = [
                key
                for key, value in self.english.items()
                if key.startswith(namespace)
                and not HELP_PAGE.match(key)
                and isinstance(value, str)
                and len(value.split()) >= 4
            ]
            self.assertTrue(candidates, f"{namespace}: no prose fixtures found")
            transformed = sum(self.english[key] != self.uwu[key] for key in candidates)
            self.assertGreaterEqual(
                transformed / len(candidates),
                0.75,
                f"{namespace}: only {transformed}/{len(candidates)} prose strings use the Uwu voice",
            )


if __name__ == "__main__":
    unittest.main()
