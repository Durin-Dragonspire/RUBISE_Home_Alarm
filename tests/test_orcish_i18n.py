import json
import re
import unittest
from pathlib import Path

from private_files import fun_styles


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
HELP_PAGE = re.compile(
    r"^(?:credentialManager\.help|panel\.(?:help|users\.credentialsManager\.help|system\.help|rfBridge\.help"
    r"|esphome\.help|mqttManager\.help)|notificationsHelp)\."
)
I18N = ROOT / "www" / "home_alarm" / "i18n"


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


class OrcishI18nTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.english = flatten(load_catalog("en.js"))
        cls.orcish = flatten(load_catalog("x-orcish.js"))

    def test_catalog_has_exact_canonical_parity(self):
        self.assertEqual(
            {key for key in self.english if not key.startswith("meta.")},
            {key for key in self.orcish if not key.startswith("meta.")},
        )

    def test_alarm_and_notification_lifecycle_has_clear_orcish_voice(self):
        expected = {
            "notifications.alarm_triggered.title": "🚨 ALARM TRIGGERED!",
            "notifications.entry_delay_started.title": "Door's open! Count's on!",
            "notifications.alarm_still_triggered_reminder.title": "Alarm still triggered",
            "notifications.alarm_escalation.title": "Alarm gettin' louder",
            "notifications.failed_pin.title": "⚠️ Wrong PIN. Who goes dere?",
            "notifications.locked_out.title": "🔒 System Locked",
        }
        for key, value in expected.items():
            with self.subTest(key=key):
                self.assertEqual(value, self.orcish[key])

    def test_generator_rewrites_sentences_instead_of_adding_oi(self):
        fixtures = {
            "Learn how the system works before using it.": "Get dis in yer thick skull: da system does da job before usin' it.",
            "Your selected device is currently unavailable.": "Yer picked gubbin iz right now outta order.",
            "Review this guide and try the test.": "Give a proper look at dis bossy know-wot an' have a go da test.",
        }
        for source, expected in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(expected, fun_styles().orcish_style_value("panel.help.fixture.body", source))

    def test_prose_outside_help_carries_the_voice(self):
        prose = [
            key for key, source in self.english.items()
            if isinstance(source, str)
            and len(source.strip().split()) >= 4
            and not HELP_PAGE.match(key)
        ]
        transformed = sum(self.english[key] != self.orcish[key] for key in prose)
        self.assertGreaterEqual(transformed / len(prose), 0.75)

    def test_help_pages_stay_plain_english(self):
        changed = [key for key, source in self.english.items() if HELP_PAGE.match(key) and self.orcish[key] != source]
        self.assertEqual([], changed)

    def test_no_lazy_openers_or_cascaded_replacements(self):
        text = "\n".join(str(value) for value in self.orcish.values() if isinstance(value, str))
        self.assertNotRegex(text, r"(?im)^\s*(?:Oi|Oi, lads|Right, lads)[!,.:]")
        self.assertNotRegex(text, r"(?i)\b(?:good to go to go|proper proper)\b")

    def test_panel_vocabulary_belongs_to_the_mob(self):
        expected = {
            "panel.tabs.overview": "Boss Lookout",
            "panel.tabs.users": "Da Mob",
            "panel.tabs.modes": "Guard Plans",
            "panel.tabs.zones": "Our Turf",
            "panel.tabs.sensors": "Da Snitches",
            "panel.tabs.notifications": "Da Shoutin'",
            "panel.tabs.recipes": "Cunnin' Plans",
            "panel.tabs.devices": "Gubbinz",
            "panel.tabs.system": "Boss Tent",
        }
        for key, value in expected.items():
            with self.subTest(key=key):
                self.assertEqual(value, self.orcish[key])


if __name__ == "__main__":
    unittest.main()
