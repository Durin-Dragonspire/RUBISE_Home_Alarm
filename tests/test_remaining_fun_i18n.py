import json
import re
import unittest
from pathlib import Path

from private_files import fun_styles


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
I18N = ROOT / "www" / "home_alarm" / "i18n"
STYLE_IDS = (
    "x-orcish", "x-uwu", "x-medieval-peasant", "x-galactic-wise",
    "x-shakespearean", "x-pirate", "x-caveman", "x-pig-latin",
)
REMOVED_STYLE_IDS = (
    "x-dothraki", "x-high-valyrian", "x-elvish", "x-klingon",
)


def load_catalog(style_id):
    text = (I18N / f"{style_id}.js").read_text(encoding="utf-8")
    return json.loads(re.search(r"export\s+default\s+(.+);\s*$", text, re.S).group(1))


def flatten(value, prefix="", output=None):
    output = {} if output is None else output
    if isinstance(value, dict):
        for key, child in value.items():
            flatten(child, f"{prefix}.{key}" if prefix else key, output)
    else:
        output[prefix] = value
    return output


HELP_PAGE = re.compile(
    r"^(?:credentialManager\.help|panel\.(?:help|users\.credentialsManager\.help|system\.help|rfBridge\.help"
    r"|esphome\.help|mqttManager\.help)|notificationsHelp)\."
)


class RemainingFunI18nTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.english = flatten(load_catalog("en"))
        cls.catalogs = {style_id: flatten(load_catalog(style_id)) for style_id in STYLE_IDS}

    def test_every_style_has_exact_canonical_parity(self):
        canonical = {key for key in self.english if not key.startswith("meta.")}
        for style_id, catalog in self.catalogs.items():
            with self.subTest(style_id=style_id):
                self.assertEqual(canonical, {key for key in catalog if not key.startswith("meta.")})

    def test_removed_constructed_styles_are_not_shipped_or_registered(self):
        registry = (I18N / "registry.js").read_text(encoding="utf-8")
        index = (I18N / "index.js").read_text(encoding="utf-8")
        for style_id in REMOVED_STYLE_IDS:
            with self.subTest(style_id=style_id):
                self.assertFalse((I18N / f"{style_id}.js").exists())
                self.assertNotIn(f'"id": "{style_id}"', registry)
                self.assertNotIn(style_id, index)

    def test_placeholders_and_numbers_are_preserved(self):
        placeholder = re.compile(r"\{\{\s*[A-Za-z0-9_.-]+\s*\}\}|(?<!\{)\{\s*[A-Za-z_][A-Za-z0-9_]*\s*\}(?!\})")
        number = re.compile(r"\b\d+(?:\.\d+)?\b")
        emoticon = re.compile(r"(?<!\S)(?:[:;]3|<3|0\.o)(?!\S)")
        for style_id, catalog in self.catalogs.items():
            for key, source in self.english.items():
                if key.startswith("meta.") or not isinstance(source, str):
                    continue
                self.assertEqual(sorted(placeholder.findall(source)), sorted(placeholder.findall(catalog[key])), (style_id, key))
                self.assertEqual(number.findall(source), number.findall(emoticon.sub("", catalog[key])), (style_id, key))

    def test_structural_drift_is_restyled_without_overwriting_valid_authored_copy(self):
        source = "Home Assistant sends {{count}} events after 12 seconds to notify.mobile_app"
        valid = "Home Assistant sendeth {{count}} missives after 12 seconds to notify.mobile_app"
        self.assertFalse(fun_styles().requires_restyle(source, valid))
        self.assertTrue(fun_styles().requires_restyle(source, valid.replace("Home Assistant ", "")))
        self.assertTrue(fun_styles().requires_restyle(source, valid.replace("{{count}}", "{{total}}")))
        self.assertTrue(fun_styles().requires_restyle(source, valid.replace("12", "10")))
        negative = "A notify service cannot be represented as a notify entity."
        self.assertTrue(
            fun_styles().requires_restyle(
                negative,
                "Notify service becomes yell thing",
                preserve_negation=True,
            )
        )
    def test_pig_latin_word_fixtures(self):
        expected = {"alarm": "alarmway", "sensor": "ensorsay", "script": "iptscray", "protect": "otectpray", "quick": "ickquay", "yellow": "ellowyay", "rhythm": "ythmrhay"}
        for source, target in expected.items():
            self.assertEqual(target, fun_styles().pig_latin_word(source))

    def test_pig_latin_protects_runtime_and_technical_values(self):
        source = "Home Assistant {sensor_name} home_alarm/state binary_sensor.front_door SOS PIN"
        self.assertEqual(source, fun_styles().pig_latin_style_value("fixture", source))

    def test_caveman_uses_full_pop_culture_caricature(self):
        fixtures = {
            "I am going to check the alarm.": "Me go check danger gong",
            "He has opened the door.": "HA him open door",
            "The sensor is not active.": "UH watch rock no awake",
            "They do not replace the automations.": "BAH them no replace cave magics",
            "Do not disable the sensor.": "BAH no disable watch rock",
            "This feature is currently used to display additional information.": "Feature show extra info",
            "There are no notification devices currently configured.": "BAH no yell rocks",
        }
        for source, target in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(target, fun_styles().caveman_style_value("fixture", source))

    def test_caveman_catalog_is_meaningfully_compressed(self):
        source_words = 0
        target_words = 0
        for key, source in self.english.items():
            if key.startswith("meta.") or not isinstance(source, str) or len(source.split()) < 5:
                continue
            target = self.catalogs["x-caveman"][key]
            source_words += len(source.split())
            target_words += len(target.split())
        self.assertLessEqual(target_words / source_words, 0.98)

    def test_caveman_renames_every_major_panel_area(self):
        expected = {
            "panel.tabs.overview": "Big Look",
            "panel.tabs.users": "Tribe",
            "panel.tabs.modes": "Guard Ways",
            "panel.tabs.zones": "Cave Parts",
            "panel.tabs.sensors": "Watch Rocks",
            "panel.tabs.sensorAlerts": "Rock Yells",
            "panel.tabs.notifications": "Smoke Signals",
            "panel.tabs.recipes": "Clever Tricks",
            "panel.tabs.devices": "Tools",
            "panel.tabs.system": "Deep Magic",
        }
        for key, label in expected.items():
            with self.subTest(key=key):
                self.assertEqual(label, self.catalogs["x-caveman"][key])

    def test_caveman_visible_lines_begin_with_capitals(self):
        technical = re.compile(r"^(?:[+<]\s*(?:\{|\d)|['\"]?\{\{|iOS\b|iPhone\b|iPad\b|google-services\.json|\d+(?:kHz\b|ms\b|x\d)|[a-z][a-z0-9_]+(?:[._/][a-z0-9_]+)+\b|https?://|`|\{)")
        for key, value in self.catalogs["x-caveman"].items():
            if key.startswith(("meta.", "panel.help.", "notificationsHelp.", "credentialManager.help.")) or ".help." in key or not isinstance(value, str):
                continue
            for line in value.splitlines():
                visible = line.strip()
                if not visible or technical.match(visible):
                    continue
                first = re.search(r"[A-Za-z]", visible)
                if first:
                    self.assertEqual(first.group(0), first.group(0).upper(), key)

    def test_caveman_keeps_timing_and_security_meaning_clear(self):
        fixtures = {
            "Alarm triggered by {sensor_name}": "💥 GRR alarm roar {sensor_name}",
            "Entry delay started for {sensor_name}": "⏳ UH danger wait {sensor_name}",
            "Adds safe actions to pre-alarm entry-delay warnings. These are sent before the alarm fully triggers.":
                "HMM safe buttons on danger wait\nWarning before alarm roar",
            "Do not arm while the door is open.": "BAH no raise guard while door\nOpen",
            "Wait 30 seconds before disarming.": "Wait 30 seconds before disarm",
        }
        for source, target in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(target, fun_styles().caveman_style_value("fixture", source))

    def test_caveman_authors_alarm_notification_lifecycle(self):
        fixtures = {
            "🚨 Alarm Triggered": "💥 GRR ALARM ROAR",
            "🔒 Alarm Armed": "🪨 CAVE GUARD UP",
            "🔓 Alarm Disarmed": "🔥 CAVE SAFE",
            "⚠️ Failed PIN Attempt": "👊 GRR bad PIN try",
            "The alarm was disarmed from the notification action.": "🔥 HA message make cave safe",
            "The alarm could not be disarmed from the notification action.": "GRR message no make cave safe",
            "The SOS incident was acknowledged. Clear it when the emergency is resolved.":
                "MM tribe know SOS\nClear when danger gone",
        }
        for source, target in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(target, fun_styles().caveman_style_value("fixture", source))

    def test_caveman_authors_key_specific_notification_bodies(self):
        fixtures = {
            "notifications.alarm_triggered.message": (
                "{{sensor}} • {{mode_label}}",
                "GRR {{sensor}} wake alarm\nGuard plan {{mode_label}}",
            ),
            "notifications.entry_delay_started.message": (
                "{{sensor_name}} opened while {{alarm_state_label}}. Disarm within {{remaining_text}} to prevent the alarm.",
                "UH {{sensor_name}} open\nGuard {{alarm_state_label}}\nMake safe in {{remaining_text}}",
            ),
            "notifications.phone_departure_arm_success.message": (
                "Alarm armed by phone departure at {{time}} after {{departure_subjects}} left.",
                "HA guard wake {{time}}\n{{departure_subjects}} Leave Home",
            ),
            "notifications.alarm_still_triggered_reminder.message": (
                "The alarm has been triggered for {{duration_text}}. Latest sensor: {{sensor}}.",
                "GRR alarm roar {{duration_text}}\nNew sign {{sensor}}",
            ),
        }
        for key, (source, target) in fixtures.items():
            with self.subTest(key=key):
                self.assertEqual(target, fun_styles().caveman_style_value(key, source))

    def test_caveman_help_pages_stay_plain_english(self):
        help_page = re.compile(
            r"^(?:credentialManager\.help|panel\.(?:help|users\.credentialsManager\.help|system\.help|"
            r"rfBridge\.help|esphome\.help|mqttManager\.help)|notificationsHelp)\."
        )
        for key, source in self.english.items():
            if help_page.match(key):
                self.assertEqual(source, self.catalogs["x-caveman"][key], key)

    def test_caveman_alarm_text_says_what_happened(self):
        catalog = self.catalogs["x-caveman"]
        self.assertEqual("🚨 ALARM TRIGGERED!", catalog["notifications.alarm_triggered.title"])
        self.assertEqual("SOS / Duress HELP!", catalog["notifications.sos_triggered.title"])
        self.assertIn("{{remaining_text}} or alarm roar", catalog["notifications.entry_delay_started.message"])

    def test_caveman_preserves_modes_numbers_and_technical_tokens(self):
        source = "Home Assistant will arm Armed Away after 30 seconds for {user_name}."
        target = fun_styles().caveman_style_value("fixture", source)
        self.assertIn("Home Assistant", target)
        self.assertIn("Armed Away", target)
        self.assertIn("30 seconds", target)
        self.assertIn("{user_name}", target)

    def test_yoda_uses_predicate_action_and_object_fronting(self):
        fixtures = {
            "You should be wise.": "Wise, you should be.",
            "The wall is white.": "White is the wall.",
            "You must review the settings.": "Review the settings, you must.",
            "The system stores recent events.": "Recent events, the system stores.",
            "There are no active profiles.": "No active profiles, there are.",
            "The sensor is not active.": "Not active is the sensor.",
            "The panel is read-only, but tests can perform real calls.": "The panel is read-only, but tests can perform real calls.",
            "The mode is active; the alarm remains protected.": "The mode is active; the alarm remains protected.",
        }
        for source, target in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(target, fun_styles().yoda_style_value("fixture", source))

    def test_yoda_has_no_decorative_filler_prefix(self):
        self.assertFalse(any(
            str(value).startswith("Mark this, you should:")
            for value in self.catalogs["x-galactic-wise"].values()
        ))

    def test_shakespearean_uses_period_grammar_and_vocabulary(self):
        fixtures = {
            "You are responsible for your settings.": "Thou art responsible for thine ordinances.",
            "You have selected the mode.": "Thou hast appointed the state of vigil.",
            "You do not need to wait.": "Thou dost not need to wait.",
            "The alarm remains active.": "The alarm remaineth astir.",
            "The sensor does not trigger the alarm.": "The watchman doth not trigger the alarm.",
            "Please review your account before it expires.": "Prithee, examine thine account ere it expireth.",
        }
        for source, target in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(target, fun_styles().shakespeare_style_value("fixture", source))

    def test_shakespearean_authors_alarm_notification_lifecycle(self):
        fixtures = {
            "🚨 Alarm Triggered": "🚨 Peril Bell Hath Rung!",
            "Entry delay started": "Final grace hath begun.",
            "Alarm still active": "Peril bell yet soundeth!",
            "🔒 Alarm Armed": "🔒 The Watch Standeth Set",
            "⚠️ Failed PIN Attempt": "⚠️ False PIN Offered",
            "The alarm was disarmed from the notification action.": "By thy notice, the alarm was disarmed.",
        }
        for source, target in fixtures.items():
            with self.subTest(source=source):
                self.assertEqual(target, fun_styles().shakespeare_style_value("fixture", source))

    def test_shakespearean_has_no_generic_mark_well_prefix(self):
        self.assertFalse(any(
            str(value).startswith("Mark well:")
            for value in self.catalogs["x-shakespearean"].values()
        ))

    def test_shakespearean_owns_the_primary_playhouse_vocabulary(self):
        expected = {
            "panel.tabs.overview": "Prologue",
            "panel.tabs.users": "Dramatis Personae",
            "panel.tabs.modes": "States of Vigil",
            "panel.tabs.zones": "Guarded Quarters",
            "panel.tabs.sensors": "The Watch",
            "panel.tabs.notifications": "Heralds",
            "panel.tabs.recipes": "Plots and Cues",
            "panel.tabs.devices": "Stage Instruments",
            "panel.tabs.system": "Stagecraft",
        }
        catalog = self.catalogs["x-shakespearean"]
        for key, value in expected.items():
            with self.subTest(key=key):
                self.assertEqual(value, catalog[key])

    def test_shakespearean_help_pages_stay_plain_english(self):
        catalog = self.catalogs["x-shakespearean"]
        changed = [key for key, source in self.english.items() if HELP_PAGE.match(key) and catalog[key] != source]
        self.assertEqual([], changed)

    def test_shakespearean_caricature_reaches_notification_prose_and_leaves_help_english(self):
        prose = [
            (key, value)
            for key, value in self.catalogs["x-shakespearean"].items()
            if (
                key.startswith("panel.notifications.")
                or key.startswith("notifications.")
            )
            and len(str(self.english.get(key, "")).split()) >= 4
        ]
        voice = re.compile(
            r"\b(?:thou|thee|thy|thine|doth|hath|art|shalt|ere|whilst|lest|prithee|"
            r"watchm\w*|herald\w*|stage|scene|player\w*|cue|chronicle\w*|ordinance\w*|"
            r"decree\w*|guarded|vigil|tidings|counsel|particulars|deed\w*|peril|"
            r"appointed|forthwith|remaineth|beginneth|endeth|keepeth|guardeth)\b",
            re.I,
        )
        transformed = sum(
            value != self.english[key] and bool(voice.search(str(value)))
            for key, value in prose
        )
        self.assertGreaterEqual(transformed / len(prose), 0.65)

    def test_every_fun_style_authors_primary_panel_names(self):
        panel_names = (
            "Overview", "Users", "Modes", "Zones", "Sensors", "Sensor Alerts",
            "SOS / Duress", "Notifications", "Recipes", "Devices", "MQTT Manager",
            "RF Bridge", "ESPHome Manager", "Alarm Card", "System",
        )
        for style_id in STYLE_IDS:
            for source in panel_names:
                with self.subTest(style_id=style_id, source=source):
                    target = fun_styles().fun_panel_label(style_id, source)
                    self.assertIsNotNone(target)
                    self.assertNotEqual(source, target)
                    self.assertEqual(target, self.catalogs[style_id][
                        f"panel.tabs.{next(key for key, value in {
                            'overview': 'Overview', 'users': 'Users', 'modes': 'Modes',
                            'zones': 'Zones', 'sensors': 'Sensors', 'sensorAlerts': 'Sensor Alerts',
                            'sos': 'SOS / Duress', 'notifications': 'Notifications',
                            'recipes': 'Recipes', 'devices': 'Devices',
                            'mqttManager': 'MQTT Manager', 'rfBridge': 'RF Bridge',
                            'esphomeManager': 'ESPHome Manager', 'alarmCard': 'Alarm Card',
                            'system': 'System',
                        }.items() if value == source)}"
                    ])

    def test_users_uses_valid_formatting_locale_for_fun_styles(self):
        users = (ROOT / "www" / "home_alarm" / "components" / "users.js").read_text(encoding="utf-8")
        index = (I18N / "index.js").read_text(encoding="utf-8")
        self.assertIn("getFormattingLocale(this.language)", users)
        self.assertNotIn("toLocaleLowerCase(this.language", users)
        self.assertNotRegex(users, r"localeCompare\([^\n]+this\.language")
        self.assertIn('meta?.category === "fun"', index)
        self.assertIn('return "en"', index)
        self.assertEqual(1, index.count("export function getFormattingLocale("))

    def test_non_orcish_rewrites_do_not_add_unrelated_lore(self):
        forbidden = re.compile(r"\b(?:Jedi|Padawan|the Force|dark side|battle|enemy|weapon|cannon|krump|unga|bunga|khalasar|dragon)\b", re.I)
        for style_id in ("x-galactic-wise", "x-shakespearean", "x-caveman"):
            for key, value in self.catalogs[style_id].items():
                if key.startswith("meta.") or not isinstance(value, str):
                    continue
                if not forbidden.search(str(self.english.get(key, ""))):
                    self.assertNotRegex(value, forbidden, (style_id, key))


if __name__ == "__main__":
    unittest.main()
