from __future__ import annotations

import ast
from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _alarm_source_actor_label():
    source = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
    tree = ast.parse(source)
    alarm_class = next(
        node
        for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "HomeAlarm"
    )
    method = next(
        node
        for node in alarm_class.body
        if isinstance(node, ast.FunctionDef) and node.name == "_source_actor_label"
    )
    namespace: dict = {}
    exec(
        compile(
            ast.fix_missing_locations(ast.Module(body=[method], type_ignores=[])),
            str(ROOT / "alarm_control_panel.py"),
            "exec",
        ),
        namespace,
    )
    return namespace["_source_actor_label"]


class PhoneDepartureAuthorityContractTests(unittest.TestCase):
    def test_auto_arm_changed_by_prefers_resolved_departure_actor(self):
        label = _alarm_source_actor_label()

        self.assertEqual(
            label(
                object(),
                source_context={
                    "source": "location_aware_auto_arm",
                    "profile_name": "Maria leaves",
                    "departure_actor_name": "Maria",
                },
            ),
            "Maria",
        )

    def test_unknown_actor_marker_falls_back_without_question_mark(self):
        label = _alarm_source_actor_label()

        resolved = label(
            object(),
            source_context={
                "source": "location_aware_auto_arm",
                "profile_name": "Household departure",
                "departure_actor_name": "?",
            },
        )

        self.assertEqual(resolved, "Household departure")
        self.assertNotIn("?", resolved)

    def test_trusted_quick_arm_callback_revalidates_device_assignment(self):
        source = (ROOT / "notifications.py").read_text(encoding="utf-8")
        tree = ast.parse(source)
        manager = next(
            node
            for node in tree.body
            if isinstance(node, ast.ClassDef)
            and node.name == "HomeAlarmNotificationManager"
        )
        handler = next(
            node
            for node in manager.body
            if isinstance(node, ast.AsyncFunctionDef)
            and node.name == "_on_mobile_notification_action"
        )
        handler_source = ast.unparse(handler)

        self.assertIn("kind == 'phone_departure_quick_arm_trusted'", handler_source)
        self.assertIn("companion_device_security(target_device_id, device)", handler_source)
        self.assertIn("'device_assignment_mismatch'", handler_source)

    def test_trusted_quick_arm_grant_snapshots_resolved_actor(self):
        source = (ROOT / "notifications.py").read_text(encoding="utf-8")
        tree = ast.parse(source)
        payload_builder = next(
            node
            for node in tree.body
            if isinstance(node, ast.FunctionDef)
            and node.name == "_maybe_add_actionable_payload"
        )
        builder_source = ast.unparse(payload_builder)

        self.assertIn("'departure_actor_name'", builder_source)
        self.assertIn("'departure_actor_type'", builder_source)
        self.assertIn("'departure_trigger_entity_id'", builder_source)


if __name__ == "__main__":
    unittest.main()
