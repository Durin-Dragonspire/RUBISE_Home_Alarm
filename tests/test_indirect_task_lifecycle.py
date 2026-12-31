from __future__ import annotations

import pathlib
import unittest


ROOT = (pathlib.Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class IndirectTaskLifecycleTests(unittest.TestCase):
    def test_rf_binary_sensor_cancels_transient_reset_on_disable_and_removal(self):
        source = (ROOT / "rf_bridge" / "binary_sensor.py").read_text(encoding="utf-8")
        removal = source.split("async def async_will_remove_from_hass", 1)[1].split(
            "def sync_from_storage", 1
        )[0]
        sync = source.split("def sync_from_storage", 1)[1].split(
            "def _effective_sensor_type", 1
        )[0]
        self.assertIn("self._cancel_reset()", removal)
        self.assertIn("if not self._attr_available", sync)
        self.assertIn("self._cancel_reset()", sync)
        self.assertIn("self._attr_is_on = False", sync)

    def test_persisted_runtime_timestamps_use_canonical_utc_parser(self):
        alarm = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
        resume = alarm.split("async def async_resume_state", 1)[1].split(
            "async def async_will_remove_from_hass", 1
        )[0]
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("parse_utc_timestamp(stored.get(\"deadline_at\"))", resume)
        self.assertIn("parse_utc_timestamp(stored_trigger.get(\"triggered_at\"))", resume)
        self.assertIn("def _safe_parse_datetime(value):\n    return parse_utc_timestamp(value)", api)

    @classmethod
    def setUpClass(cls):
        cls.recipe = (ROOT / "recipe_engine.py").read_text(encoding="utf-8")
        cls.smart_arm = (ROOT / "smart_arm_triggers.py").read_text(encoding="utf-8")
        cls.event_adapters = (ROOT / "event_adapters.py").read_text(encoding="utf-8")
        cls.notifications = (ROOT / "notifications.py").read_text(encoding="utf-8")
        cls.rf = (ROOT / "rf_bridge/services.py").read_text(encoding="utf-8")
        cls.credentials = (ROOT / "credential_manager.py").read_text(encoding="utf-8")
        cls.esphome = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        cls.rf_manager = (ROOT / "rf_bridge" / "__init__.py").read_text(encoding="utf-8")
        cls.escalation = (ROOT / "escalation_manager.py").read_text(encoding="utf-8")
        cls.alarm = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")
        cls.rf_compat = (ROOT / "rf_bridge" / "compat.py").read_text(encoding="utf-8")
        cls.mqtt = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")

    def test_sync_ha_bus_callbacks_are_explicitly_event_loop_safe(self):
        """Sync listeners that schedule async work must not run in HA's executor."""
        recipe_handler = self.recipe.split(
            "def _on_core_config_updated", 1
        )[0].rsplit("\n", 2)[-2:]
        smart_handler = self.smart_arm.split(
            "def _handle_location_state_event", 1
        )[0].rsplit("\n", 2)[-2:]
        mqtt_listener = self.mqtt.split(
            "def _listener(event, _handler=handler)", 1
        )[0].rsplit("\n", 2)[-2:]
        self.assertTrue(any("@ha_callback" in line for line in recipe_handler))
        self.assertTrue(any("@ha_callback" in line for line in smart_handler))
        self.assertTrue(any("@ha_callback" in line for line in mqtt_listener))

    def test_recipe_callbacks_are_retained_observed_and_cancelled(self):
        self.assertIn("self._tasks: set[asyncio.Task] = set()", self.recipe)
        self.assertIn("done_task.exception()", self.recipe)
        self.assertIn("await self._cancel_callback_tasks()", self.recipe)
        self.assertNotIn(
            "call_soon_threadsafe(self._hass.async_create_task, result)",
            self.recipe,
        )
        start = self.recipe.split("def _start_callback_task", 1)[1].split(
            "def _schedule_callback_result", 1
        )[0]
        self.assertIn("if not self._active or self._tearing_down:", start)
        self.assertIn("result.close()", start)

    def test_smart_arm_callbacks_are_retained_observed_and_cancelled(self):
        self.assertIn("self._tasks: set[asyncio.Task] = set()", self.smart_arm)
        self.assertIn("done_task.exception()", self.smart_arm)
        self.assertIn("await self._cancel_callback_tasks()", self.smart_arm)
        self.assertNotIn(
            "call_soon_threadsafe(self._hass.async_create_task, result)",
            self.smart_arm,
        )
        start = self.smart_arm.split("def _start_callback_task", 1)[1].split(
            "def _schedule_callback_result", 1
        )[0]
        self.assertIn("if not self._active or self._tearing_down:", start)
        self.assertIn("result.close()", start)

    def test_late_notification_and_mqtt_callbacks_cannot_outlive_teardown(self):
        html5 = self.notifications.split(
            "def async_schedule_html5_reconciliation", 1
        )[1].split("async def _on_notification_registry_updated", 1)[0]
        escalations = self.notifications.split(
            "async def _start_escalations", 1
        )[1].split("async def _stop_all_escalations", 1)[0]
        mqtt = self.mqtt.split("def _schedule_owned_task", 1)[1].split(
            "async def _cancel_owned_tasks", 1
        )[0]
        self.assertIn("if self._tearing_down:", html5)
        self.assertIn("if self._tearing_down:", escalations)
        self.assertIn("if self._unloading:", mqtt)
        self.assertIn("coro.close()", mqtt)

    def test_listener_managers_serialize_reload_against_teardown(self):
        for source in (
            self.smart_arm,
            self.event_adapters,
            self.credentials,
            self.esphome,
            self.rf_manager,
            self.escalation,
            self.notifications,
        ):
            self.assertIn("self._lifecycle_lock = asyncio.Lock()", source)
            self.assertIn("async with self._lifecycle_lock:", source)
        for source in (
            self.smart_arm,
            self.event_adapters,
            self.credentials,
            self.esphome,
            self.escalation,
            self.notifications,
        ):
            self.assertIn("self._tearing_down = False", source)
            self.assertIn("if self._tearing_down:", source)
        self.assertIn("self._unloading = False", self.rf_manager)
        self.assertIn("if self._unloading:", self.rf_manager)

    def test_listener_setup_retains_each_unsubscribe_before_registering_next(self):
        for source in (
            self.escalation,
            self.notifications,
            self.esphome,
        ):
            self.assertIn("self._unsubs.append(", source)
        self.assertNotIn("self._unsubs = [", self.escalation)
        self.assertNotIn("self._unsubs = [", self.notifications)
        self.assertNotIn("self._unsubs.extend([", self.esphome)
        # External RF compatibility events are now output-only. There is no
        # compatibility listener lifecycle to retain or tear down.
        self.assertNotIn("self._unsubs", self.rf_compat)
        self.assertNotIn("async_listen", self.rf_compat)

    def test_live_reload_setup_failures_remove_partial_runtime(self):
        adapter_reload = self.event_adapters.split("async def async_reload", 1)[1]
        smart_reload = self.smart_arm.split("async def async_reload", 1)[1].split(
            "async def async_teardown", 1
        )[0]
        recipe_reload = self.recipe.split("async def async_reload", 1)[1].split(
            "async def async_teardown", 1
        )[0]
        self.assertIn("except Exception:", adapter_reload)
        self.assertIn("await self._teardown_locked()", adapter_reload)
        self.assertIn("except Exception:", smart_reload)
        self.assertIn("await self._teardown_locked(clear_pending_handle=True)", smart_reload)
        self.assertIn("except Exception:", recipe_reload)
        self.assertIn("await self.async_cancel_all()", recipe_reload)
        # Reload owns future timer registrations only. An action list that was
        # already dispatched must finish against its immutable snapshot; only
        # integration teardown cancels in-flight callback tasks.
        self.assertNotIn("await self._cancel_callback_tasks()", recipe_reload)
        recipe_teardown = self.recipe.split("async def async_teardown", 1)[1].split(
            "async def async_cancel_all", 1
        )[0]
        self.assertIn("await self._cancel_callback_tasks()", recipe_teardown)

    def test_rf_merge_flush_uses_runtime_task_owner(self):
        self.assertIn("call_soon_threadsafe(_schedule_runtime_task, coro)", self.rf)
        self.assertIn("coro.close()", self.rf)
        self.assertNotIn(
            "call_soon_threadsafe(\n                    hass.async_create_task",
            self.rf,
        )

    def test_notification_internal_events_are_origin_checked(self):
        self.assertIn("def _accept_internal_alarm_event", self.notifications)
        for event_name in (
            "home_alarm_triggered",
            "home_alarm_state_changed",
            "home_alarm_security_alert",
            "home_alarm_sensor_anomaly",
            "home_alarm_sos_triggered",
            "home_alarm_sos_cleared",
        ):
            self.assertIn(
                f'_accept_internal_alarm_event(event, "{event_name}")',
                self.notifications,
            )

    def test_credential_hardware_events_reject_user_context(self):
        for marker in (
            'rejected user-originated private keypad intent event',
            'rejected user-originated tag_scanned event',
        ):
            self.assertIn(marker, self.credentials)

    def test_per_device_escalation_retries_transient_send_failure(self):
        loop = self.notifications.split("async def _device_escalation_loop", 1)[1].split(
            "# ── Event handlers", 1
        )[0]
        self.assertIn("escalation repeat failed; will retry", loop)
        self.assertIn("propagate_target_errors=True", loop)
        self.assertIn("if not delivered and target_id == device_id:", loop)
        self.assertIn("continue", loop)
        self.assertIn("previous_incident", self.notifications)

    def test_alarm_entity_awaits_timer_and_reconcile_cancellation_on_removal(self):
        cancel = self.alarm.split("async def _cancel_all_timers", 1)[1].split(
            "# ─────────────────────────────", 1
        )[0]
        removal = self.alarm.split("async def async_will_remove_from_hass", 1)[1].split(
            "# ─────────────────────────────", 1
        )[0]
        self.assertIn("await asyncio.gather(*cancelled_tasks", cancel)
        self.assertIn("reconcile_task.cancel()", removal)
        self.assertIn("await asyncio.wait({reconcile_task}, timeout=0.25)", removal)
        self.assertIn('"_cancel_rf_listener"', removal)

    def test_alarm_history_failures_enqueue_canonical_retry(self):
        self.assertIn("def _schedule_trigger_history_retry", self.alarm)
        for operation in (
            "alarm_trigger_history_start",
            "alarm_trigger_history_append",
            "alarm_trigger_history_close",
        ):
            self.assertIn(operation, self.alarm)
        retry = self.alarm.split("def _schedule_trigger_history_retry", 1)[1].split(
            "async def _persist_trigger_history_best_effort", 1
        )[0]
        self.assertIn("scheduler(", retry)
        self.assertIn('changed_domains={"history"}', retry)


if __name__ == "__main__":
    unittest.main()
