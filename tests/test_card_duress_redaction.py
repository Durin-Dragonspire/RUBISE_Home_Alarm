import ast
import json
import unittest
from datetime import datetime, timezone
from pathlib import Path
from types import SimpleNamespace

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _card_sos_incident_payload():
    tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
    node = next(n for n in tree.body if isinstance(n, ast.FunctionDef) and n.name == "_card_sos_incident_payload")
    namespace = {
        "parse_datetime": lambda value: datetime.fromisoformat(value),
        "utcnow": lambda: datetime(2026, 10, 23, 12, 0, tzinfo=timezone.utc),
    }
    exec(compile(ast.Module(body=[node], type_ignores=[]), "api.py", "exec"), namespace)  # noqa: S102
    return namespace["_card_sos_incident_payload"]


def _storage(profile, behavior):
    runtime = {
        "sos_active": True, "sos_incident_id": "sos_secret", "sos_profile": profile,
        "sos_behavior": behavior, "sos_triggered_at": "2026-10-23T11:59:00+00:00",
        "sos_trigger_type": "pin", "sos_incident_state": "active",
    }
    return SimpleNamespace(
        get_sos_runtime=lambda: runtime,
        get_sos_config=lambda: {},
        data={"notifications": {}},
        ensure_notification_actionable_schema=lambda notifications: {"sos": {}},
    )


class CardDuressRedactionTests(unittest.TestCase):
    def test_silent_duress_is_invisible_to_non_admin_card_viewers(self):
        payload = _card_sos_incident_payload()(_storage("duress", "silent_duress"), include_discreet=False)
        self.assertFalse(payload["active"])
        blob = json.dumps(payload)
        for secret in ("sos_secret", "duress", "silent", "discreet", "pin"):
            self.assertNotIn(f'"{secret}', blob)
        self.assertIsNone(payload["incident_id"])

    def test_admin_still_receives_silent_duress_incident(self):
        payload = _card_sos_incident_payload()(_storage("duress", "silent_duress"), include_discreet=True)
        self.assertTrue(payload["active"])
        self.assertEqual("discreet", payload["visibility"])
        self.assertEqual("sos_secret", payload["incident_id"])

    def test_visible_sos_incident_is_not_redacted(self):
        payload = _card_sos_incident_payload()(_storage("sos", "loud_panic"), include_discreet=False)
        self.assertTrue(payload["active"])
        self.assertEqual("visible", payload["visibility"])


if __name__ == "__main__":
    unittest.main()
