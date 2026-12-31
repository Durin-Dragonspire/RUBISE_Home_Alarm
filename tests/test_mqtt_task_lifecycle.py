from __future__ import annotations

import pathlib
import unittest


ROOT = (pathlib.Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class MQTTTaskLifecycleTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.manager = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")
        cls.diagnostics = (ROOT / "mqtt_diagnostics.py").read_text(encoding="utf-8")

    def test_background_work_is_owned_observed_and_collected(self):
        self.assertIn("self._tasks: set[asyncio.Task] = set()", self.manager)
        self.assertIn("def _schedule_owned_task(", self.manager)
        self.assertIn("done_task.exception()", self.manager)
        self.assertIn("await self._cancel_owned_tasks()", self.manager)
        self.assertIn("await asyncio.gather(*tasks, return_exceptions=True)", self.manager)

    def test_task_creation_failure_closes_callback_coroutine(self):
        self.assertIn("if inspect.iscoroutine(coro):", self.manager)
        self.assertIn("coro.close()", self.manager)
        self.assertIn('"mqtt_callback"', self.manager)

    def test_diagnostic_auto_stop_uses_the_owned_scheduler(self):
        self.assertNotIn(
            "hass.async_create_task(self.manager.async_stop_diagnostics_listener())",
            self.diagnostics,
        )
        self.assertIn('"diagnostic_message_received"', self.diagnostics)
        self.assertIn('"diagnostic_timeout"', self.manager)

    def test_auto_promoted_sensor_rolls_back_when_canonical_save_fails(self):
        promotion = self.manager.split(
            'if not known and external.get("auto_promote_sensors", False):', 1
        )[1].split("suppress = event_name in _LOW_BATTERY_EVENTS", 1)[0]
        self.assertIn("snapshot_mapping_roots", promotion)
        self.assertIn("restore_mapping_roots_in_place", promotion)
        self.assertIn("except BaseException:", promotion)
        self.assertLess(
            promotion.index("data_snapshot = snapshot_mapping_roots"),
            promotion.index("add_managed_sensor"),
        )
        self.assertLess(
            promotion.index("restore_mapping_roots_in_place", promotion.index("except BaseException:")),
            promotion.index("raise", promotion.index("except BaseException:")),
        )


if __name__ == "__main__":
    unittest.main()
