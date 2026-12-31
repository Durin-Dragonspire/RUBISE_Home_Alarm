"""The alert that tells administrators someone used a tag."""
from __future__ import annotations

import unittest

import notification_i18n
import notification_templates
from tests.test_absence_notice_templates import OFFICIAL, _render


class TagUsedNoticeTests(unittest.TestCase):
    def test_it_names_the_tag_the_person_and_the_place(self):
        context = {"tag_name": "Good night", "tag_source": "Ana · Hall", "severity": "info"}
        rendered = _render("tag_used", context=context)
        self.assertEqual(("Tag used", "Good night · Ana · Hall"), (rendered["title"], rendered["message"]))
        self.assertEqual("Tag benutzt", _render("tag_used", "de", context)["title"])

    def test_every_language_has_its_own_words(self):
        titles = {language: notification_i18n.MESSAGES[language]["tag_used"]["title"] for language in OFFICIAL}
        self.assertEqual(["en"], [key for key, title in titles.items() if title == titles["en"]])
        for language in OFFICIAL:
            for field in ("title", "message"):
                errors, warnings = notification_templates.validate_template_field(
                    "tag_used", field, notification_i18n.MESSAGES[language]["tag_used"][field])
                self.assertEqual(([], []), (errors, warnings), language)


if __name__ == "__main__":
    unittest.main()
