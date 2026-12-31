import ast
import copy
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_notification_patch_normalizer():
    tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
    function = next(
        node
        for node in tree.body
        if isinstance(node, ast.FunctionDef)
        and node.name == "_normalize_notifications_patch"
    )
    namespace = {"copy": copy}
    exec(
        compile(
            ast.fix_missing_locations(ast.Module(body=[function], type_ignores=[])),
            str(ROOT / "api.py"),
            "exec",
        ),
        namespace,
    )
    return namespace["_normalize_notifications_patch"]


normalize_notifications_patch = _load_notification_patch_normalizer()


class NotificationApiValidationTests(unittest.TestCase):
    def test_actionable_security_booleans_reject_truthy_strings(self):
        with self.assertRaisesRegex(
            ValueError, "invalid_notification_actionable_sos_settings"
        ):
            normalize_notifications_patch({
                "actionable": {
                    "sos": {
                        "enabled": True,
                        "show_clear": "false",
                    },
                },
            })

    def test_reminder_boolean_and_duration_are_strict_and_bounded(self):
        with self.assertRaisesRegex(
            ValueError, "invalid_notification_reminder_settings"
        ):
            normalize_notifications_patch({
                "reminder": {"enabled": "false"},
            })
        with self.assertRaisesRegex(
            ValueError, "invalid_notification_reminder_settings"
        ):
            normalize_notifications_patch({
                "reminder": {"delay_seconds": 3601},
            })

    def test_device_enabled_patch_requires_boolean(self):
        with self.assertRaisesRegex(ValueError, "invalid_notification_device_patch"):
            normalize_notifications_patch({
                "devices": {"phone": {"enabled": "false"}},
            })

    def test_native_target_linkage_is_server_managed(self):
        protected_fields = (
            "rubise_mobile_device_id",
            "rubise_profile_id",
            "rubise_installation_id",
            "rubise_mobile_status",
            "rubise_assigned_user_id",
            "rubise_usage_profile",
            "mobile_app_device_id",
            "mobile_app_webhook_id",
            "push_registration_linked",
        )
        with self.assertRaisesRegex(ValueError, "rubise_native_target_managed"):
            normalize_notifications_patch(
                {"devices": {"phone": {"target_type": "rubise_native_app"}}}
            )
        for field in protected_fields:
            with self.subTest(field=field):
                with self.assertRaisesRegex(
                    ValueError,
                    "rubise_native_target_managed",
                ):
                    normalize_notifications_patch(
                        {"devices": {"phone": {field: "forged"}}}
                    )

    def test_valid_typed_notification_patch_is_preserved(self):
        source = {
            "reminder": {"enabled": False, "delay_seconds": 300},
            "actionable": {
                "enabled": True,
                "alarm": {
                    "enabled": True,
                    "require_device_unlock": True,
                    "action_expiration_seconds": 600,
                },
            },
            "devices": {"phone": {"enabled": False}},
        }
        self.assertEqual(normalize_notifications_patch(source), source)

    def test_action_expiry_accepts_no_expiry_and_rejects_out_of_range_values(self):
        source = {
            "actionable": {
                "alarm": {"action_expiration_seconds": 0},
                "entry_delay": {"action_expiration_seconds": 60},
                "sos": {"action_expiration_seconds": 604800},
            },
        }
        self.assertEqual(normalize_notifications_patch(source), source)
        for section, value in (("alarm", 1), ("entry_delay", True), ("sos", 604801)):
            with self.subTest(section=section, value=value):
                with self.assertRaises(ValueError):
                    normalize_notifications_patch({
                        "actionable": {section: {"action_expiration_seconds": value}},
                    })

    def test_secure_action_policy_is_bounded_and_assignment_cannot_bypass_credential_manager(self):
        valid = {"actionable": {"default_protected_action_policy": "secure_device_with_pin_fallback"}}
        self.assertEqual(normalize_notifications_patch(valid), valid)
        with self.assertRaisesRegex(ValueError, "invalid_notification_protected_action_policy"):
            normalize_notifications_patch({"actionable": {"default_protected_action_policy": "no_auth"}})
        with self.assertRaisesRegex(ValueError, "companion_security_requires_credential_manager"):
            normalize_notifications_patch({"devices": {"phone": {"companion_security": {"assigned_user_id": "admin"}}}})


if __name__ == "__main__":
    unittest.main()
