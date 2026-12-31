"""Which notification settings survive a phone's re-enrollment."""
from __future__ import annotations

import importlib.util
import unittest
from pathlib import Path

_SPEC = importlib.util.spec_from_file_location(
    "_mobile_restoration_settings", (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "mobile_restoration.py",
)
restoration = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(restoration)


def _capsule(settings):
    data = {"notifications": {"devices": {"target": {"enabled": True, "settings": settings}}, "groups": {}}}
    record = {
        "status": "active", "assigned_user_id": "maria", "native_target_id": "target",
        "device_id": "phone", "installation_id": "install",
    }
    restoration.capture_restoration_capsule(data, record, 7)
    return record["restoration_capsule"]


class RestorationSettingsTests(unittest.TestCase):
    def test_per_type_notification_modes_survive(self):
        chosen = {"sensor_alert": "vibrate", "phone_departure_armed": "silent"}
        capsule = _capsule({"event_modes": chosen})
        self.assertEqual(chosen, capsule["settings"]["event_modes"])

    def test_captured_modes_are_a_private_copy(self):
        chosen = {"sensor_alert": "vibrate"}
        capsule = _capsule({"event_modes": chosen})
        chosen["sensor_alert"] = "sound"
        self.assertEqual("vibrate", capsule["settings"]["event_modes"]["sensor_alert"])

    def test_security_sensitive_settings_stay_out(self):
        capsule = _capsule({
            "event_modes": {"sensor_alert": "vibrate"},
            "allow_volume_override": True,
            "override_profile": "critical",
            "override_severities": ["critical"],
            "platform_override": "android",
            "ha_device_id": "device",
            "duress_mode": "sound",
        })
        self.assertEqual({"event_modes"}, set(capsule["settings"]))


if __name__ == "__main__":
    unittest.main()
