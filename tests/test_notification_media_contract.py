from __future__ import annotations

import unittest
from pathlib import Path

from notification_targets import (
    build_notification_envelope,
    normalize_notification_media_path,
)
from notification_templates import validate_template_payload


def _prepared(image: str | None) -> dict:
    return {
        "title": "Alarm triggered",
        "message": "Front Door triggered the alarm.",
        "settings": {"language": "en"},
        "delivery_context": {"severity": "critical"},
        "delivery_behavior": {},
        "policy": {},
        "payload": {"data": {}},
        "template": {"rendered": {"image": image} if image else {}},
    }


def _envelope(image: str | None, privacy: dict | None = None) -> dict:
    return build_notification_envelope(
        notification_id="history-1",
        delivery_id="delivery-1",
        event_type="alarm_triggered",
        category="alarm_lifecycle",
        target_id="phone",
        target_type="rubise_native_app",
        profile_id="profile-1",
        prepared=_prepared(image),
        context={"sensor_name": "Front Door"},
        privacy=privacy,
    )


class NotificationMediaContractTests(unittest.TestCase):
    def test_message_editor_exposes_image_path_without_placeholder_insertion(self):
        root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
        source = (root / "www/home_alarm/components/notifications.js").read_text(
            encoding="utf-8"
        )
        self.assertIn('image: current.image || ""', source)
        self.assertIn('draft.image || ""', source)
        self.assertIn('placeholder="/api/camera_proxy/camera.front_door"', source)
        self.assertNotIn('_trackTemplateInput("image"', source)
        for catalog in (root / "www/home_alarm/i18n").glob("*.js"):
            if catalog.name in {"index.js", "registry.js"}:
                continue
            text = catalog.read_text(encoding="utf-8")
            self.assertIn('"imageField":', text, catalog.name)
            self.assertIn('"invalid_media_path":', text, catalog.name)

    def test_template_accepts_only_bounded_home_assistant_relative_images(self):
        valid = validate_template_payload(
            "alarm_triggered",
            {"image": "/api/camera_proxy/camera.front_door"},
        )
        self.assertTrue(valid["ok"])
        self.assertEqual(
            valid["template"]["image"],
            "/api/camera_proxy/camera.front_door",
        )

        for unsafe in (
            "https://attacker.example/image.jpg",
            "//attacker.example/image.jpg",
            "/api/../secrets",
            "/api/%2e%2e/secrets",
            "/local/image.jpg?token=secret",
            "/media/local/image.jpg",
            "/api/camera/{sensor_id}",
        ):
            with self.subTest(unsafe=unsafe):
                result = validate_template_payload(
                    "alarm_triggered",
                    {"image": unsafe},
                )
                self.assertFalse(result["ok"])

    def test_envelope_has_one_conservative_image_reference(self):
        envelope = _envelope("/api/camera_proxy/camera.front_door")
        self.assertEqual(
            envelope["media"],
            [
                {
                    "kind": "image",
                    "path": "/api/camera_proxy/camera.front_door",
                    "max_bytes": 2 * 1024 * 1024,
                    "allowed_content_types": [
                        "image/jpeg",
                        "image/png",
                        "image/gif",
                        "image/webp",
                    ],
                }
            ],
        )

    def test_restricted_privacy_omits_media_but_keeps_alarm_text(self):
        envelope = _envelope(
            "/local/front-door.jpg",
            {
                "mode": "hide_sensitive",
                "effective_mode": "generic",
                "classification": "sensitive",
                "public_title": "RUBISE Home Alarm",
                "public_body": "Open RUBISE",
                "actions_allowed": False,
                "media_allowed": False,
            },
        )
        self.assertEqual(envelope["media"], [])
        self.assertEqual(envelope["body"], "Front Door triggered the alarm.")

    def test_path_normalizer_rejects_redirect_and_traversal_shapes(self):
        self.assertEqual(
            normalize_notification_media_path("/local/camera.jpg"),
            "/local/camera.jpg",
        )
        self.assertIsNone(normalize_notification_media_path("/api/%2F/escape"))
        self.assertIsNone(normalize_notification_media_path("/api/a\\b"))


if __name__ == "__main__":
    unittest.main()
