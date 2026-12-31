import json
import re
import unittest
from pathlib import Path

from private_files import fun_styles


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
I18N = ROOT / "www" / "home_alarm" / "i18n"
HELP_PAGE = re.compile(
    r"^(?:credentialManager\.help|panel\.(?:help|users\.credentialsManager\.help|system\.help|rfBridge\.help"
    r"|esphome\.help|mqttManager\.help)|notificationsHelp)\."
)


def load_catalog(name):
    text = (I18N / name).read_text(encoding="utf-8")
    return json.loads(re.search(r"export\s+default\s+(.+);\s*$", text, re.S).group(1))


def flatten(value, prefix="", output=None):
    output = {} if output is None else output
    if isinstance(value, dict):
        for key, child in value.items():
            flatten(child, f"{prefix}.{key}" if prefix else key, output)
    else:
        output[prefix] = value
    return output


class YodaI18nTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.english = flatten(load_catalog("en.js"))
        cls.yoda = flatten(load_catalog("x-galactic-wise.js"))

    def test_catalog_has_exact_canonical_parity(self):
        self.assertEqual(
            {key for key in self.english if not key.startswith("meta.")},
            {key for key in self.yoda if not key.startswith("meta.")},
        )

    def test_alarm_lifecycle_uses_clear_inverted_syntax(self):
        expected = {
            "notifications.alarm_triggered.title": "🚨 Triggered, the alarm is",
            "notifications.entry_delay_started.title": "Begun, the entry delay has",
            "notifications.alarm_still_triggered_reminder.title": "Triggered still, the alarm is",
            "notifications.alarm_escalation.title": "Escalating, the alarm is",
            "notifications.failed_pin.title": "⚠️ Failed, the PIN attempt was",
            "notifications.locked_out.title": "🔒 Locked, the system is",
        }
        for key, value in expected.items():
            with self.subTest(key=key):
                self.assertEqual(value, self.yoda[key])

    def test_generator_supports_multiple_inversion_patterns(self):
        fixtures = {
            "You should be wise.": "Wise, you should be.",
            "The wall is white.": "White is the wall.",
            "You must review the settings.": "Review the settings, you must.",
            "Understand sensors, zones, and modes.": "Sensors, zones, and modes, understand.",
            "Learn how the alarm works.": "How the alarm works, learn.",
            "The alarm has been active.": "Active, the alarm has been.",
        }
        for source, expected in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(
                    expected,
                    fun_styles().yoda_style_value("panel.help.fixture.body", source),
                )

    def test_ambiguous_compound_commands_remain_clear(self):
        for source in (
            "Create and maintain notification groups.",
            "Enable or disable controls whether the sensor participates.",
            "The panel is read-only, but tests can perform real calls.",
        ):
            with self.subTest(source=source):
                self.assertEqual(
                    source,
                    fun_styles().yoda_style_value("panel.help.fixture.body", source),
                )

    def test_help_pages_stay_plain_english(self):
        changed = [key for key, source in self.english.items() if HELP_PAGE.match(key) and self.yoda[key] != source]
        self.assertEqual([], changed)

    def test_prose_outside_help_carries_the_voice(self):
        prose = [
            key for key, source in self.english.items()
            if not key.startswith("meta.") and isinstance(source, str)
            and len(source.strip().split()) >= 4 and not HELP_PAGE.match(key)
        ]
        transformed = sum(self.english[key] != self.yoda[key] for key in prose)
        self.assertGreaterEqual(transformed / len(prose), 0.75)

    def test_no_character_lore_or_decorative_filler(self):
        text = "\n".join(
            str(value) for value in self.yoda.values() if isinstance(value, str)
        )
        self.assertNotRegex(
            text,
            r"(?i)\b(?:Jedi|Padawan|the Force|dark side|young one)\b",
        )
        self.assertNotRegex(text, r"(?im)^Mark this, you should:")


if __name__ == "__main__":
    unittest.main()
