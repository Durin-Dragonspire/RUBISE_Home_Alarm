from __future__ import annotations

import unittest
from datetime import datetime, timezone

import notification_i18n
import notification_subscriptions
import notification_templates

EVENTS = ("user_absence_started", "user_absence_ended")
OFFICIAL = [
    entry["id"]
    for entry in notification_i18n.LANGUAGE_REGISTRY
    if entry.get("category") == "official" and entry.get("notificationSupported")
]


def _render(event: str, language: str = "en", context: dict | None = None) -> dict:
    return notification_templates.render_notification_template_fields(
        {}, event, language, context or {},
    )["rendered"]


class AbsenceNoticeTemplateTests(unittest.TestCase):
    def test_started_names_the_end_time(self):
        rendered = _render("user_absence_started", context={
            "absence_until": "2099-12-24T17:00:00+00:00", "time_zone": "UTC", "clock_format": "24h",
        })
        self.assertEqual("You're marked Absent", rendered["title"])
        self.assertEqual(
            "Alarm alerts are paused until 2099-12-24 17:00. SOS alerts still reach you.",
            rendered["message"],
        )

    def test_started_without_an_end_waits_for_someone(self):
        for context in ({"absence_until": ""}, {}):
            with self.subTest(context=context):
                self.assertEqual(
                    "Alarm alerts are paused until someone ends your absence. SOS alerts still reach you.",
                    _render("user_absence_started", context=context)["message"],
                )

    def test_end_time_uses_the_household_zone_and_clock(self):
        rendered = _render("user_absence_started", context={
            "absence_until": "2099-12-24T17:00:00Z", "time_zone": "America/New_York", "clock_format": "12h",
        })
        self.assertIn("until 2099-12-24 12:00 PM.", rendered["message"])

    def test_end_time_today_shows_only_the_clock(self):
        now = datetime(2026, 12, 10, 9, 0, tzinfo=timezone.utc)
        text = notification_i18n.format_absence_until(
            "2026-12-10T18:30:00+00:00", "en", time_zone="Europe/Lisbon", clock_format="24h", now=now,
        )
        self.assertEqual("until 18:30", text)
        later = notification_i18n.format_absence_until(
            "2026-12-11T08:00:00+00:00", "en", time_zone="UTC", now=now,
        )
        self.assertEqual("until 2026-12-11 08:00", later)

    def test_unreadable_end_is_not_shown_as_open_ended(self):
        text = notification_i18n.format_absence_until("next week", "en")
        self.assertEqual("until next week", text)

    def test_ended_welcomes_the_person_back(self):
        rendered = _render("user_absence_ended")
        self.assertEqual("Welcome back", rendered["title"])
        self.assertEqual("Alarm alerts are on again.", rendered["message"])

    def test_german_and_japanese(self):
        dated = {"absence_until": "2099-12-24T17:00:00+00:00", "time_zone": "Europe/Berlin", "clock_format": "24h"}
        de = _render("user_absence_started", "de", dated)
        self.assertEqual("Du bist als abwesend markiert", de["title"])
        self.assertEqual(
            "Alarmmeldungen sind bis 2099-12-24 18:00 pausiert. SOS-Meldungen erreichen dich weiterhin.",
            de["message"],
        )
        self.assertIn("bis auf Weiteres pausiert", _render("user_absence_started", "de")["message"])
        self.assertEqual("Willkommen zurück", _render("user_absence_ended", "de")["title"])

        ja = _render("user_absence_started", "ja", dated)
        self.assertEqual("不在に設定されています", ja["title"])
        self.assertTrue(ja["message"].startswith("2099-12-24 18:00まで"))
        self.assertTrue(_render("user_absence_started", "ja")["message"].startswith("不在が解除されるまで"))
        self.assertEqual("アラーム通知を再開しました。", _render("user_absence_ended", "ja")["message"])

    def test_every_official_language_has_both_notices(self):
        self.assertEqual(29, len(OFFICIAL))
        dated = {"absence_until": "2099-12-24T17:00:00+00:00", "time_zone": "UTC"}
        for language in OFFICIAL:
            for event in EVENTS:
                with self.subTest(language=language, event=event):
                    template = notification_i18n.MESSAGES[language][event]
                    self.assertTrue(template["title"].strip())
                    self.assertTrue(template["message"].strip())
                    _text, fallback = notification_templates.default_template(language, event, "message")
                    self.assertEqual("language_default", fallback)
            with self.subTest(language=language, check="until"):
                self.assertIn("{absence_until_text}", notification_i18n.MESSAGES[language]["user_absence_started"]["message"])
                self.assertIn(language, notification_i18n._ABSENCE_UNTIL_FORMATS)
                for context in (dated, {}):
                    message = _render("user_absence_started", language, context)["message"]
                    self.assertNotIn("{", message)
                    self.assertNotIn("?", message.replace("？", ""))
                self.assertIn("2099-12-24 17:00", _render("user_absence_started", language, dated)["message"])
                if language != "en":
                    self.assertNotEqual(
                        notification_i18n.MESSAGES["en"]["user_absence_started"]["message"],
                        notification_i18n.MESSAGES[language]["user_absence_started"]["message"],
                    )

    def test_fun_styles_fall_back_to_english(self):
        rendered = _render("user_absence_ended", "x-pirate")
        self.assertEqual("Welcome back", rendered["title"])

    def test_placeholders_are_allowed_by_the_message_editor(self):
        for language in OFFICIAL:
            for event in EVENTS:
                for field in ("title", "message"):
                    with self.subTest(language=language, event=event, field=field):
                        value = notification_i18n.MESSAGES[language][event][field]
                        errors, _warnings = notification_templates.validate_template_field(event, field, value)
                        self.assertEqual([], errors)
        self.assertIn("absence_until_text", notification_templates.allowed_placeholders("user_absence_started"))
        self.assertIn("absence_until_text", notification_templates.placeholder_groups("user_absence_started")["timing"])
        self.assertNotIn("absence_until_text", notification_templates.allowed_placeholders("user_absence_ended"))
        self.assertNotIn("absence_until_text", notification_templates.allowed_placeholders("alarm_triggered"))

    def test_custom_template_can_use_the_end_time(self):
        storage = {"notifications": {"message_templates": {"enabled": True, "language_overrides": {
            "en": {"user_absence_started": {"message": "Away {absence_until_text}, {user_name}"}},
        }}}}
        rendered = notification_templates.render_notification_template_fields(
            storage, "user_absence_started", "en",
            {"absence_until": "2099-01-02T03:04:00+00:00", "time_zone": "UTC", "user_name": "Sam"},
        )
        self.assertEqual("custom", rendered["fallback"]["message"])
        self.assertEqual("Away until 2099-01-02 03:04, Sam", rendered["rendered"]["message"])

    def test_registered_as_informational_editor_events(self):
        payload = notification_templates.public_payload({"notifications": {}})
        registry = {event["id"]: event for event in payload["event_types"]}
        for event in EVENTS:
            with self.subTest(event=event):
                self.assertTrue(registry[event]["active"])
                self.assertEqual("info", registry[event]["default_delivery_behavior"])
                self.assertIn(event, payload["defaults"]["en"])
                self.assertIn(event, notification_templates.HARD_CODED_FALLBACKS)
                self.assertNotIn(event, notification_templates.MODE_AWARE_DELIVERY_EVENTS)
                self.assertFalse(notification_templates._critical_template(event))
                self.assertEqual("", notification_templates.native_presentation_severity(event))

    def test_per_device_switches_cannot_filter_them(self):
        notifications = {"devices": {"phone": {"settings": {"subscriptions": {
            key: False for key in notification_subscriptions.SUBSCRIPTION_KEYS
        }}}}}
        for event in EVENTS:
            with self.subTest(event=event):
                self.assertIsNone(notification_subscriptions.subscription_key_for(event))
                self.assertIsNone(notification_subscriptions.mode_key_for(event))
                self.assertFalse(notification_subscriptions.direct_event_opted_out(notifications, event, {}, "phone"))

    def test_spoken_version_never_carries_configured_names(self):
        for language in notification_i18n.MESSAGES:
            for event in EVENTS:
                with self.subTest(language=language, event=event):
                    projection = notification_templates.render_name_free_speech(
                        language, event, {"user_name": "PRIVATE_NAME"})
                    self.assertIsNotNone(projection)
                    self.assertNotIn("PRIVATE", str(projection))
                    self.assertNotIn("{", projection["title"] + projection["body"])


if __name__ == "__main__":
    unittest.main()
