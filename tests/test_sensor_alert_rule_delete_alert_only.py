import unittest

from tests.test_setup_wizard_storage import storage_module


ALERT_ONLY = "__alert_only__"


def _rule(rule_id, sensors, source="managed_sensor"):
    return {"id": rule_id, "source": source, "sensors": list(sensors)}


class DeletedAlertOnlyRuleReleasesSensorsTests(unittest.TestCase):
    def setUp(self):
        self.store = storage_module.AlarmStorage(None)
        self.store.data = {
            "zones": {
                "perimeter": {"name": "Perimeter", "sensors": []},
                ALERT_ONLY: {"name": "Alert-only sensors", "sensors": ["garage", "shed"]},
            },
            "modes": {"armed_away": {"zones": {"perimeter": True}}},
        }

    def test_deleted_rule_returns_its_sensors_to_unassigned(self):
        result = self.store.release_alert_only_sensors_of_deleted_rule(
            _rule("garage_watch", ["garage"]), [])
        self.assertEqual(result["unassigned"], ["garage"])
        self.assertEqual(self.store.data["zones"][ALERT_ONLY]["sensors"], ["shed"])

    def test_sensor_used_by_another_rule_stays_alert_only(self):
        result = self.store.release_alert_only_sensors_of_deleted_rule(
            _rule("a", ["garage", "shed"]), [_rule("b", ["shed"])])
        self.assertEqual(result["unassigned"], ["garage"])
        self.assertEqual(self.store.data["zones"][ALERT_ONLY]["sensors"], ["shed"])

    def test_non_managed_rule_changes_nothing(self):
        result = self.store.release_alert_only_sensors_of_deleted_rule(
            _rule("ha", ["garage"], source="monitoring_binary_sensor"), [])
        self.assertEqual(result["unassigned"], [])
        self.assertEqual(self.store.data["zones"][ALERT_ONLY]["sensors"], ["garage", "shed"])


if __name__ == "__main__":
    unittest.main()
