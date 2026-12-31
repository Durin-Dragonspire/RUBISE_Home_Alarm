from __future__ import annotations

import unittest

from notification_targets import build_notification_envelope


def _envelope(privacy=None) -> dict:
    prepared = {
        "title": "Alice triggered Front Door",
        "message": "Alice triggered Front Door.",
        "settings": {"language": "en"},
        "delivery_context": {"severity": "critical"},
        "delivery_behavior": {},
        "policy": {},
        "payload": {"data": {}},
    }
    return build_notification_envelope(
        notification_id="history-1",
        delivery_id="delivery-1",
        event_type="alarm_triggered",
        category="alarm_lifecycle",
        target_id="phone",
        target_type="rubise_native_app",
        prepared=prepared,
        context={"sensor_name": "Front Door"},
        privacy=privacy,
    )


class NotificationLockScreenPrivacyTests(unittest.TestCase):
    def test_legacy_builder_default_is_full_and_backward_compatible(self):
        envelope = _envelope()
        self.assertEqual(envelope["privacy"]["mode"], "full")
        self.assertEqual(envelope["privacy"]["effective_mode"], "full")
        self.assertTrue(envelope["privacy"]["actions_allowed"])
        self.assertTrue(envelope["privacy"]["media_allowed"])

    def test_restricted_presentation_preserves_authoritative_content(self):
        envelope = _envelope(
            {
                "mode": "hide_sensitive",
                "effective_mode": "generic",
                "classification": "sensitive",
                "public_title": "RUBISE Home Alarm",
                "public_body": "Open RUBISE",
                "actions_allowed": False,
                "media_allowed": False,
            }
        )
        self.assertEqual(envelope["body"], "Alice triggered Front Door.")
        self.assertEqual(envelope["privacy"]["public_body"], "Open RUBISE")
        self.assertNotEqual(envelope["privacy"]["public_body"], envelope["body"])
        self.assertFalse(envelope["privacy"]["actions_allowed"])

    def test_duress_and_unknown_contracts_fail_closed(self):
        duress = _envelope(
            {
                "mode": "full",
                "effective_mode": "full",
                "classification": "duress",
                "actions_allowed": True,
                "media_allowed": True,
            }
        )["privacy"]
        self.assertEqual(duress["effective_mode"], "generic")
        self.assertFalse(duress["actions_allowed"])
        self.assertFalse(duress["media_allowed"])

        unknown = _envelope(
            {
                "mode": "future",
                "effective_mode": "future",
                "classification": "future",
                "actions_allowed": True,
                "media_allowed": True,
            }
        )["privacy"]
        self.assertEqual(unknown["effective_mode"], "generic")
        self.assertEqual(unknown["classification"], "sensitive")
        self.assertFalse(unknown["actions_allowed"])
        self.assertFalse(unknown["media_allowed"])


if __name__ == "__main__":
    unittest.main()
