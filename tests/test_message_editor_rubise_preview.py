"""Message Editor tests behave like real deliveries, and show RUBISE text."""

import ast
from pathlib import Path
import unittest

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
NAMES = {
    "_apply_template_test_severity", "_rubise_template_preview",
    "RUBISE_CLOUD_TITLE_BYTES", "RUBISE_CLOUD_BODY_BYTES",
}


def _load():
    tree = ast.parse(API_SOURCE)
    body = [
        node for node in tree.body
        if (isinstance(node, ast.FunctionDef) and node.name in NAMES)
        or (isinstance(node, ast.Assign) and any(getattr(t, "id", None) in NAMES for t in node.targets))
    ]
    namespace = {
        "MODE_NOTIFICATION_SEVERITIES": frozenset({"device_default", "warning", "critical", "emergency"}),
        "_normalize_sensor_alert_severity_value": lambda value: str(value).lower(),
    }
    exec(compile(ast.Module(body=body, type_ignores=[]), str(ROOT / "api.py"), "exec"), namespace)
    return namespace


API = _load()


class _Storage:
    def __init__(self, modes):
        self.data = {"modes": modes}


class TestSeverityTests(unittest.TestCase):
    def apply(self, event_type, requested=None, modes=None, severity="warning"):
        context = {"armed_mode": "armed_home", "severity": severity}
        API["_apply_template_test_severity"](_Storage(modes or {}), event_type, context, requested)
        return context

    def test_an_explicit_choice_wins(self):
        self.assertEqual(self.apply("sensor_alert", "Critical")["severity"], "critical")

    def test_other_events_keep_their_real_default_not_emergency(self):
        self.assertEqual(self.apply("sensor_alert")["severity"], "warning")
        self.assertEqual(self.apply("sos_triggered", severity="emergency")["severity"], "emergency")

    def test_alarm_triggered_inherits_the_armed_mode_like_a_real_incident(self):
        context = self.apply("alarm_triggered", modes={"armed_home": {"notification_severity": "critical"}})
        self.assertNotIn("severity", context)
        self.assertEqual(context["mode_notification_severity"], "critical")
        self.assertEqual(context["mode_notification_resolution"], "explicit_mode")
        unset = self.apply("alarm_triggered", modes={"armed_home": {"notification_severity": "loud"}})
        self.assertEqual(unset["mode_notification_severity"], "device_default")


class RubisePreviewTests(unittest.TestCase):
    def test_preview_shows_the_rubise_text_and_flags_cloud_cuts(self):
        preview = API["_rubise_template_preview"](
            {
                "title": "T" * 129, "message": "Short", "subtitle": "",
                "template_event_type": "alarm_triggered", "effective_mode": "sound",
                "delivery_context": {"severity": "warning"},
            },
            native_presentation_severity=lambda event, requested: "critical",
        )
        self.assertEqual(preview["body"], "Short")
        self.assertEqual(preview["severity"], "critical")
        self.assertTrue(preview["cloud_title_cut"])
        self.assertFalse(preview["cloud_body_cut"])


if __name__ == "__main__":
    unittest.main()
