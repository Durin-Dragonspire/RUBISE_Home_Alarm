from pathlib import Path
import unittest

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class HaRegistrationPanelTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.devices = (ROOT / "www/home_alarm/components/devices.js").read_text(encoding="utf-8")
        cls.english = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        cls.api = (ROOT / "api.py").read_text(encoding="utf-8")

    def test_active_app_sensors_are_never_recommended(self):
        method = self.devices.split("  _classifyDiscoveredBinarySensor(entity) {", 1)[1].split("\n  }\n", 1)[0]
        self.assertLess(method.index("rubise_app_entity === true"), method.index("RECOMMENDED_BINARY_DEVICE_CLASSES"))

    def test_cleanup_previews_then_requires_confirmation(self):
        method = self.devices.split("  async _cleanupHaAppDevices() {", 1)[1].split("\n  }\n", 1)[0]
        self.assertLess(method.index('"GET", "home_alarm/mobile_app_devices/ha_cleanup"'), method.index("rubiseConfirm("))
        self.assertLess(method.index("rubiseConfirm("), method.index('"POST", "home_alarm/mobile_app_devices/ha_cleanup", { confirmed: true }'))

    def test_endpoint_is_admin_only_and_config_locked(self):
        view = self.api.split("class AlarmMobileAppHaCleanupView", 1)[1].split("\nclass ", 1)[0]
        self.assertIn("_require_admin_session(request)", view)
        self.assertIn("config_lock_transaction(request, storage)", view)
        self.assertIn('body.get("confirmed") is not True', view)
        self.assertIn("register(AlarmMobileAppHaCleanupView)", self.api)

    def test_revoke_dialog_no_longer_claims_the_ha_device_stays(self):
        self.assertNotIn("mobile_app registration is not deleted", self.english)
        self.assertIn("also removes this phone's device and its sensors from Home Assistant", self.english)


if __name__ == "__main__":
    unittest.main()
