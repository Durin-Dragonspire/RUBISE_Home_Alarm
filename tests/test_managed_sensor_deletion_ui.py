from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class ManagedSensorDeletionUiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.sensors = (ROOT / "www/home_alarm/components/sensors.js").read_text(encoding="utf-8")
        cls.panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        cls.coordinator = (
            ROOT / "www/home_alarm/components/config_mutation_coordinator.js"
        ).read_text(encoding="utf-8")
        cls.mqtt = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")
        cls.storage = (ROOT / "storage.py").read_text(encoding="utf-8")

    def test_delete_request_is_instance_and_revision_guarded(self):
        self.assertIn("sensor_instance_id: sensor.sensor_instance_id", self.sensors)
        self.assertIn("revision: sensor.revision", self.sensors)
        self.assertIn('confirm: true', self.sensors)
        self.assertIn('source: this._canonicalDeleteSource(sensor)', self.sensors)

    def test_delete_is_immediate_and_invalidates_pending_sensor_saves(self):
        self.assertIn('"invalidate-save-scope"', self.sensors)
        delete_method = self.sensors.split("_saveDelete()", 1)[1].split(
            "// ── Render helpers", 1
        )[0]
        self.assertIn('this._dispatch("sensor_manager_delete"', delete_method)
        self.assertIn("submitDialogMutation({", delete_method)
        self.assertIn("onSuccess:", delete_method)
        self.assertIn("onError,", delete_method.split("dispatch:", 1)[1])
        self.assertIn("sensors.delete.failed", delete_method.split("reopen:", 1)[1])
        self.assertNotIn('this.hass.callApi("POST", "home_alarm/config/update"', delete_method)
        self.assertIn("@invalidate-save-scope=${this._handleInvalidateSaveScope}", self.panel)
        self.assertIn("invalidateScope({ type, sensorId, sensorInstanceId }", self.coordinator)

    def test_delete_dialog_preserves_history_and_explains_id_release(self):
        self.assertIn('t("sensors.delete.historyPreserved")', self.sensors)
        self.assertIn('t("sensors.delete.releaseId", { id: sensor.sensor_id })', self.sensors)
        self.assertNotIn('clear_history: !!clear_history', self.sensors)

    def test_mqtt_history_does_not_make_deleted_sensor_active(self):
        self.assertIn("known = sensor_id in sensors", self.mqtt)
        self.assertNotIn("known = sensor_id in sensors or sensor_id in stats", self.mqtt)
        self.assertIn("was_sensor_recently_deleted(sensor_id)", self.mqtt)

    def test_startup_repairs_legacy_reservation_collections(self):
        self.assertIn('("reserved_sensor_ids", "deleted_sensor_ids", "sensor_id_reservations")', self.storage)
        self.assertIn('"orphan_ids_released"', self.storage)
        self.assertIn('"orphan_bindings_removed"', self.storage)
        self.assertIn('"orphan_source_refs_removed"', self.storage)


if __name__ == "__main__":
    unittest.main()
