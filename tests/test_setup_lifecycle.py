from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_setup_module():
    package_name = "_home_alarm_setup_lifecycle_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    config_entries = types.ModuleType("homeassistant.config_entries")
    components = types.ModuleType("homeassistant.components")
    http = types.ModuleType("homeassistant.components.http")
    frontend = types.ModuleType("homeassistant.components.frontend")

    class HomeAssistant:
        pass

    class ConfigEntry:
        pass

    class MobileProtocolError(ValueError):
        pass

    class NativeDeliveryManager:
        async def async_setup(self):
            return None

        async def async_teardown(self):
            return None

    class StaticPathConfig:
        def __init__(self, url_path, path, cache_headers=False):
            self.url_path = url_path
            self.path = path
            self.cache_headers = cache_headers

    core.HomeAssistant = HomeAssistant
    class Context:
        """Stand-in for homeassistant.core.Context (alarm events need it)."""

        def __init__(self, user_id=None, parent_id=None, id=None):
            self.user_id = user_id
            self.parent_id = parent_id
            self.id = id

    core.Context = Context
    config_entries.ConfigEntry = ConfigEntry
    http.StaticPathConfig = StaticPathConfig
    frontend.async_remove_panel = lambda hass, panel_url: None
    homeassistant.core = core
    homeassistant.config_entries = config_entries
    homeassistant.components = components
    components.http = http
    components.frontend = frontend
    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.core"] = core
    sys.modules["homeassistant.config_entries"] = config_entries
    sys.modules["homeassistant.components"] = components
    sys.modules["homeassistant.components.http"] = http
    sys.modules["homeassistant.components.frontend"] = frontend

    class ProfileAuthAuthority:
        @classmethod
        def for_hass(cls, hass, storage, devices):
            return cls()

        async def async_load(self):
            return None

        async def async_project_config_audits(self):
            return None

    class SystemHealthRegistry:
        async def async_start(self, storage, *, wait_for_initial=False):
            return None

        async def async_stop(self):
            return None

    system_health_registry = SystemHealthRegistry()

    dependency_symbols = {
        "const": {"DOMAIN": "home_alarm", "PASSWORD_MIN_LENGTH": 8},
        "storage": {"AlarmStorage": type("AlarmStorage", (), {})},
        "api": {"async_register_api": None},
        "mobile_api": {"async_register_mobile_api": None},
        "mobile_device_manager": {"MobileDeviceManager": type("Manager", (), {})},
        "mobile_protocol": {
            "MobileProtocolManager": type("Manager", (), {}),
            "MobileProtocolError": MobileProtocolError,
        },
        "mobile_delivery_bridge": {
            "service_for": lambda manager: NativeDeliveryManager(),
        },
        "profile_auth": {"ProfileAuthAuthority": ProfileAuthAuthority},
        "panel": {"async_register_panel": None, "remove_brand_icons": lambda hass: None},
        "panel_history": {"async_register_history_panel_if_enabled": None},
        "notifications": {"HomeAlarmNotificationManager": type("Manager", (), {})},
        "esphome_manager": {"ESPHomeManager": type("Manager", (), {})},
        "credential_manager": {"CredentialManager": type("Manager", (), {})},
        "rf_bridge": {"HomeAlarmRFBridgeManager": type("Manager", (), {})},
        "mqtt_manager": {"HomeAlarmMQTTManager": type("Manager", (), {})},
        "escalation_manager": {"EscalationManager": type("Manager", (), {})},
        "system_backup_manager": {"SystemBackupManager": type("Manager", (), {})},
        "guided_test_manager": {"GuidedTestManager": type("Manager", (), {})},
        "system_health": {
            "get_system_health_registry": lambda hass: system_health_registry,
        },
    }
    for relative_name, symbols in dependency_symbols.items():
        module = types.ModuleType(f"{package_name}.{relative_name}")
        for name, value in symbols.items():
            setattr(module, name, value)
        sys.modules[module.__name__] = module

    spec = importlib.util.spec_from_file_location(
        package_name,
        ROOT / "__init__.py",
        submodule_search_locations=[str(ROOT)],
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[package_name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


setup_module = _load_setup_module()


class _Entry:
    entry_id = "entry_1"
    options = {"show_config_panel": True}
    data = {}

    def async_on_unload(self, callback):
        self.unload_callback = callback


class _HTTP:
    def __init__(self):
        self.calls = 0

    async def async_register_static_paths(self, paths):
        self.calls += 1


class _Config:
    @staticmethod
    def path(value):
        return value


class _ConfigEntries:
    def __init__(self, hass, *, fail_forward=False):
        self.hass = hass
        self.fail_forward = fail_forward
        self.forward_calls = 0
        self.unload_calls = 0
        self.updated_entries = []
        self.scheduled_reloads = []

    def async_schedule_reload(self, entry_id):
        self.scheduled_reloads.append(entry_id)

    async def async_forward_entry_setups(self, entry, platforms):
        self.forward_calls += 1
        if self.fail_forward:
            partial = _TrackedManager("event_adapters")
            self.hass.data[setup_module.DOMAIN]["event_adapters"] = partial
            raise RuntimeError("injected platform failure")

    def async_update_entry(self, entry, *, data):
        self.updated_entries.append((entry, dict(data)))

    async def async_unload_platforms(self, entry, platforms):
        self.unload_calls += 1
        return True


class _Hass:
    def __init__(self, *, fail_forward=False):
        self.data = {}
        self.http = _HTTP()
        self.config = _Config()
        self.config_entries = _ConfigEntries(self, fail_forward=fail_forward)
        self.is_running = True


class _StartupBus:
    def __init__(self):
        self.listeners = {}
        self.removals = 0

    def async_listen(self, event, callback):
        return lambda: None

    def async_listen_once(self, event, callback):
        self.listeners[event] = callback

        def remove():
            # A strict fake detects a second removal, as HA's bus does.
            del self.listeners[event]
            self.removals += 1

        return remove

    def fire(self, event):
        callback = self.listeners.pop(event, None)
        if callback is not None:
            callback(None)


class _TrackedStorage:
    instances = []

    def __init__(self, hass, **kwargs):
        self.hass = hass
        self.initial_admin_pin_hash = kwargs.get("initial_admin_pin_hash")
        self.loaded = False
        self.shutdown = False
        self.merge_starts = 0
        self._storage_shutting_down = False
        self._hass_stopping = False
        self.data = {}
        self._config_transaction_lock = asyncio.Lock()
        self.__class__.instances.append(self)

    async def load(self):
        self.loaded = True

    def start_history_merges(self):
        self.merge_starts += 1

    async def async_shutdown(self):
        self.shutdown = True


class _TrackedManager:
    instances = []
    setup_sequence = []
    fail_names = set()
    migration_fail_names = set()
    cancel_names = set()
    cancel_teardown_names = set()

    def __init__(self, name, *args):
        self.name = name
        self.setup_called = False
        self.teardown_called = False
        self.__class__.instances.append(self)

    async def async_migrate_profile_registration(self):
        if self.name in self.migration_fail_names:
            raise RuntimeError(f"injected {self.name} migration failure")

    async def async_setup(self):
        self.setup_called = True
        self.__class__.setup_sequence.append(self.name)
        if self.name in self.cancel_names:
            raise asyncio.CancelledError()
        if self.name in self.fail_names:
            raise RuntimeError(f"injected {self.name} failure")

    async def async_unload(self):
        self.teardown_called = True
        if self.name in self.cancel_teardown_names:
            raise asyncio.CancelledError()

    async def async_teardown(self):
        self.teardown_called = True
        if self.name in self.cancel_teardown_names:
            raise asyncio.CancelledError()


def _manager_type(name):
    class Manager(_TrackedManager):
        def __init__(self, *args):
            super().__init__(name, *args)

    return Manager


class SetupLifecycleTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        _TrackedStorage.instances.clear()
        _TrackedManager.instances.clear()
        _TrackedManager.setup_sequence.clear()
        _TrackedManager.fail_names.clear()
        _TrackedManager.migration_fail_names.clear()
        _TrackedManager.cancel_names.clear()
        _TrackedManager.cancel_teardown_names.clear()
        setup_module.AlarmStorage = _TrackedStorage
        setup_module.MobileDeviceManager = _manager_type("mobile_device_manager")
        setup_module.MobileProtocolManager = _manager_type("mobile_protocol_manager")
        setup_module.HomeAlarmRFBridgeManager = _manager_type("rf_bridge_manager")
        setup_module.HomeAlarmNotificationManager = _manager_type("notification_manager")
        setup_module.EscalationManager = _manager_type("escalation_manager")
        setup_module.HomeAlarmMQTTManager = _manager_type("mqtt_manager")
        setup_module.ESPHomeManager = _manager_type("esphome_manager")
        setup_module.CredentialManager = _manager_type("credential_manager")
        setup_module.GuidedTestManager = _manager_type("guided_test_manager")
        setup_module.SystemBackupManager = _manager_type("system_backup_manager")

        async def no_op(*args, **kwargs):
            return None

        setup_module.async_register_native_panel = no_op
        setup_module.async_register_history_panel_if_enabled = no_op
        setup_module.async_register_api = no_op
        setup_module.async_register_mobile_api = no_op
        setup_module.async_remove_panel = lambda hass, panel_url: None

    async def test_alarm_resumes_after_notification_delivery_and_platform_setup(self):
        from types import SimpleNamespace
        from unittest.mock import AsyncMock

        hass = _Hass()

        async def finish_startup():
            domain = hass.data[setup_module.DOMAIN]
            self.assertTrue(domain["notification_manager"].setup_called)
            self.assertTrue(domain["escalation_manager"].setup_called)
            self.assertIn("native_delivery_manager", domain)

        alarm = SimpleNamespace(async_finish_startup=AsyncMock(side_effect=finish_startup))

        async def forward(entry, platforms):
            hass.data[setup_module.DOMAIN]["alarm_entity"] = alarm

        hass.config_entries.async_forward_entry_setups = forward
        self.assertTrue(await setup_module.async_setup_entry(hass, _Entry()))
        alarm.async_finish_startup.assert_awaited_once()

    async def test_optional_manager_setup_failure_keeps_core_runtime_available(self):
        _TrackedManager.fail_names.add("notification_manager")
        hass = _Hass()

        with self.assertLogs(setup_module._LOGGER, level="ERROR"):
            self.assertTrue(await setup_module.async_setup_entry(hass, _Entry()))

        domain_data = hass.data[setup_module.DOMAIN]
        owners = {manager.name: manager for manager in _TrackedManager.instances}
        self.assertFalse(_TrackedStorage.instances[-1].shutdown)
        self.assertTrue(owners["notification_manager"].teardown_called)
        self.assertNotIn("notification_manager", domain_data)
        self.assertEqual(
            domain_data["startup_degraded_subsystems"]["notification_manager"],
            {"reason": "setup_failed", "error_type": "RuntimeError"},
        )
        self.assertIn("rf_bridge_manager", domain_data)
        self.assertIn("mobile_protocol_manager", domain_data)
        self.assertEqual(hass.config_entries.forward_calls, 1)
        self.assertEqual(hass.config_entries.unload_calls, 0)

    async def test_merges_are_admitted_only_after_setup_and_ha_start(self):
        hass = _Hass()
        hass.is_running = False
        hass.bus = _StartupBus()
        entry = _Entry()
        self.assertTrue(await setup_module.async_setup_entry(hass, entry))
        storage = _TrackedStorage.instances[-1]
        self.assertEqual(storage.merge_starts, 0)
        hass.bus.fire("homeassistant_started")
        self.assertEqual(storage.merge_starts, 1)
        entry.unload_callback()
        entry.unload_callback()
        self.assertNotIn("homeassistant_started", hass.bus.listeners)
        self.assertEqual(hass.bus.removals, 0)

        self.assertTrue(await setup_module.async_unload_entry(hass, _Entry()))
        self.assertTrue(_TrackedStorage.instances[-1].shutdown)
        owners = {manager.name: manager for manager in _TrackedManager.instances}
        self.assertTrue(owners["mobile_device_manager"].teardown_called)
        self.assertTrue(owners["rf_bridge_manager"].teardown_called)

    async def test_unload_before_ha_start_removes_merge_listener_once(self):
        hass = _Hass()
        hass.is_running = False
        hass.bus = _StartupBus()
        entry = _Entry()
        self.assertTrue(await setup_module.async_setup_entry(hass, entry))
        storage = _TrackedStorage.instances[-1]
        entry.unload_callback()
        entry.unload_callback()
        hass.bus.fire("homeassistant_started")
        self.assertEqual(hass.bus.removals, 1)
        self.assertEqual(storage.merge_starts, 0)
        self.assertTrue(await setup_module.async_unload_entry(hass, entry))
        self.assertTrue(storage.shutdown)

    async def test_ha_start_during_stop_does_not_start_merges(self):
        for flag in ("_storage_shutting_down", "_hass_stopping"):
            with self.subTest(flag=flag):
                hass = _Hass()
                hass.is_running = False
                hass.bus = _StartupBus()
                entry = _Entry()
                self.assertTrue(await setup_module.async_setup_entry(hass, entry))
                storage = _TrackedStorage.instances[-1]
                setattr(storage, flag, True)
                hass.bus.fire("homeassistant_started")
                entry.unload_callback()
                self.assertEqual(storage.merge_starts, 0)
                self.assertEqual(hass.bus.removals, 0)
                self.assertTrue(await setup_module.async_unload_entry(hass, entry))

    async def test_recovery_is_mandatory_and_precedes_runtime_setup(self):
        hass = _Hass()
        self.assertTrue(await setup_module.async_setup_entry(hass, _Entry()))
        self.assertEqual(
            _TrackedManager.setup_sequence[0], "system_backup_manager"
        )
        self.assertLess(
            [item.name for item in _TrackedManager.instances].index(
                "credential_manager"
            ),
            [item.name for item in _TrackedManager.instances].index(
                "system_backup_manager"
            ),
        )

    async def test_unload_cancels_the_absence_end_timer(self):
        # Left running, it would end the absence on the unloaded storage.
        hass = _Hass()
        self.assertTrue(await setup_module.async_setup_entry(hass, _Entry()))
        manager = hass.data[setup_module.DOMAIN]["absence_manager"]
        cancelled = []
        manager._unsub = lambda: cancelled.append(True)
        self.assertTrue(await setup_module.async_unload_entry(hass, _Entry()))
        self.assertEqual(cancelled, [True])

    async def test_recovery_setup_failure_aborts_before_platforms(self):
        _TrackedManager.fail_names.add("system_backup_manager")
        hass = _Hass()
        with self.assertRaisesRegex(
            RuntimeError, "injected system_backup_manager failure"
        ):
            await setup_module.async_setup_entry(hass, _Entry())
        self.assertNotIn(setup_module.DOMAIN, hass.data)
        self.assertEqual(hass.config_entries.forward_calls, 0)
        self.assertTrue(_TrackedStorage.instances[-1].shutdown)

    async def test_profile_registration_migration_failure_keeps_core_runtime_available(self):
        _TrackedManager.migration_fail_names.add("mobile_device_manager")
        hass = _Hass()

        with self.assertLogs(setup_module._LOGGER, level="WARNING"):
            self.assertTrue(await setup_module.async_setup_entry(hass, _Entry()))

        domain_data = hass.data[setup_module.DOMAIN]
        manager = next(
            item for item in _TrackedManager.instances
            if item.name == "mobile_device_manager"
        )
        self.assertTrue(manager.setup_called)
        self.assertEqual(
            domain_data["startup_degraded_subsystems"]["mobile_profile_registration_migration"],
            {"reason": "migration_pending", "error_type": "RuntimeError"},
        )
        self.assertEqual(hass.config_entries.forward_calls, 1)

        self.assertTrue(await setup_module.async_unload_entry(hass, _Entry()))
        self.assertTrue(_TrackedStorage.instances[-1].shutdown)
        self.assertTrue(manager.teardown_called)

    async def test_partial_platform_failure_unloads_platform_and_runtime(self):
        hass = _Hass(fail_forward=True)

        with self.assertLogs(setup_module._LOGGER, level="ERROR"):
            with self.assertRaises(RuntimeError):
                await setup_module.async_setup_entry(hass, _Entry())

        self.assertNotIn(setup_module.DOMAIN, hass.data)
        self.assertTrue(_TrackedStorage.instances[-1].shutdown)
        self.assertEqual(hass.config_entries.forward_calls, 1)
        self.assertEqual(hass.config_entries.unload_calls, 1)
        owners = {manager.name: manager for manager in _TrackedManager.instances}
        for name in ("mobile_device_manager", "event_adapters"):
            self.assertTrue(owners[name].teardown_called, name)
        self.assertNotIn("rf_bridge_manager", owners)
        self.assertNotIn("notification_manager", owners)
        self.assertNotIn("escalation_manager", owners)

    async def test_cancelled_manager_setup_rolls_back_partial_runtime(self):
        _TrackedManager.cancel_names.add("credential_manager")
        hass = _Hass()

        with self.assertRaises(asyncio.CancelledError):
            await setup_module.async_setup_entry(hass, _Entry())

        self.assertNotIn(setup_module.DOMAIN, hass.data)
        self.assertTrue(_TrackedStorage.instances[-1].shutdown)
        owners = {manager.name: manager for manager in _TrackedManager.instances}
        for name in (
            "mobile_device_manager",
            "mobile_protocol_manager",
            "rf_bridge_manager",
            "notification_manager",
            "escalation_manager",
            "mqtt_manager",
            "esphome_manager",
            "credential_manager",
        ):
            self.assertTrue(owners[name].teardown_called, name)
        self.assertEqual(hass.config_entries.unload_calls, 1)

    async def test_setup_cancelled_by_a_closed_browser_starts_again_once(self):
        # Home Assistant runs the first setup inside the web request.
        _TrackedManager.cancel_names.add("credential_manager")
        hass = _Hass()
        for _ in range(2):
            with self.assertRaises(asyncio.CancelledError):
                await setup_module.async_setup_entry(hass, _Entry())
        self.assertEqual(hass.config_entries.scheduled_reloads, ["entry_1"])

        _TrackedManager.cancel_names.clear()
        self.assertTrue(await setup_module.async_setup_entry(hass, _Entry()))
        self.assertTrue(await setup_module.async_unload_entry(hass, _Entry()))
        _TrackedManager.cancel_names.add("credential_manager")
        with self.assertRaises(asyncio.CancelledError):
            await setup_module.async_setup_entry(hass, _Entry())
        self.assertEqual(hass.config_entries.scheduled_reloads, ["entry_1", "entry_1"])

    async def test_setup_cancelled_while_stopping_or_failed_is_not_retried(self):
        _TrackedManager.cancel_names.add("credential_manager")
        hass = _Hass()
        hass.is_running = False
        with self.assertRaises(asyncio.CancelledError):
            await setup_module.async_setup_entry(hass, _Entry())
        self.assertEqual(hass.config_entries.scheduled_reloads, [])

        failing = _Hass(fail_forward=True)
        with self.assertLogs(setup_module._LOGGER, level="ERROR"):
            with self.assertRaises(RuntimeError):
                await setup_module.async_setup_entry(failing, _Entry())
        self.assertEqual(failing.config_entries.scheduled_reloads, [])

    async def test_bootstrap_pin_hash_is_forwarded_then_removed_from_entry(self):
        class BootstrapEntry(_Entry):
            data = {"initial_admin_pin_hash": "versioned-hash", "other": "keep"}

        hass = _Hass()
        entry = BootstrapEntry()
        self.assertTrue(await setup_module.async_setup_entry(hass, entry))
        self.assertEqual(
            _TrackedStorage.instances[-1].initial_admin_pin_hash,
            "versioned-hash",
        )
        self.assertEqual(hass.config_entries.updated_entries, [(entry, {"other": "keep"})])

    async def test_successful_setup_and_unload_leave_no_domain_runtime(self):
        hass = _Hass()

        self.assertTrue(await setup_module.async_setup_entry(hass, _Entry()))
        self.assertIn(setup_module.DOMAIN, hass.data)
        self.assertTrue(await setup_module.async_unload_entry(hass, _Entry()))

        self.assertNotIn(setup_module.DOMAIN, hass.data)
        self.assertTrue(_TrackedStorage.instances[-1].shutdown)
        self.assertEqual(hass.config_entries.unload_calls, 2)
        for manager in _TrackedManager.instances:
            self.assertTrue(manager.teardown_called, manager.name)

    async def test_platform_unload_refusal_leaves_runtime_available_for_retry(self):
        hass = _Hass()
        entry = _Entry()
        self.assertTrue(await setup_module.async_setup_entry(hass, entry))
        unload = hass.config_entries.async_unload_platforms

        calls = []

        async def refuse(entry, platforms):
            calls.append(platforms)
            return "binary_sensor" not in platforms

        hass.config_entries.async_unload_platforms = refuse
        self.assertFalse(await setup_module.async_unload_entry(hass, entry))
        self.assertEqual(calls, [["binary_sensor"]])
        domain = hass.data[setup_module.DOMAIN]
        for key in ("mqtt_manager", "notification_manager", "mobile_protocol_manager"):
            self.assertFalse(domain[key].teardown_called, key)
        self.assertFalse(domain["storage"].shutdown)

        hass.config_entries.async_unload_platforms = unload
        self.assertTrue(await setup_module.async_unload_entry(hass, entry))

    async def test_alarm_refusal_restores_the_unloaded_binary_sensor_platform(self):
        hass = _Hass()
        entry = _Entry()
        self.assertTrue(await setup_module.async_setup_entry(hass, entry))
        domain = hass.data[setup_module.DOMAIN]
        domain["alarm_entity"] = types.SimpleNamespace(_removed=False)
        unloaded, restored = [], []

        async def unload(entry, platforms):
            unloaded.append(platforms)
            return platforms == ["binary_sensor"]

        async def forward(entry, platforms):
            restored.append(platforms)

        hass.config_entries.async_unload_platforms = unload
        hass.config_entries.async_forward_entry_setups = forward
        self.assertFalse(await setup_module.async_unload_entry(hass, entry))
        self.assertEqual(unloaded, [["binary_sensor"], ["alarm_control_panel"]])
        self.assertEqual(restored, [["binary_sensor"]])
        self.assertFalse(domain["notification_manager"].teardown_called)

    async def test_failure_after_alarm_removal_discards_the_stopped_runtime(self):
        hass = _Hass()
        entry = _Entry()
        self.assertTrue(await setup_module.async_setup_entry(hass, entry))
        domain = hass.data[setup_module.DOMAIN]
        alarm = domain["alarm_entity"] = types.SimpleNamespace(_removed=False)

        async def unload(entry, platforms):
            if "alarm_control_panel" in platforms:
                alarm._removed = True
                return False
            return True

        hass.config_entries.async_unload_platforms = unload
        self.assertFalse(await setup_module.async_unload_entry(hass, entry))
        self.assertNotIn(setup_module.DOMAIN, hass.data)
        self.assertTrue(domain["storage"].shutdown)
        self.assertTrue(domain["notification_manager"].teardown_called)

    async def test_cancelled_owner_teardown_still_cleans_remaining_owners(self):
        hass = _Hass()
        self.assertTrue(await setup_module.async_setup_entry(hass, _Entry()))
        _TrackedManager.cancel_teardown_names.add("credential_manager")

        with self.assertRaises(asyncio.CancelledError):
            await setup_module.async_unload_entry(hass, _Entry())

        owners = {manager.name: manager for manager in _TrackedManager.instances}
        for name in (
            "system_backup_manager",
            "guided_test_manager",
            "credential_manager",
            "esphome_manager",
            "mqtt_manager",
            "mobile_protocol_manager",
            "mobile_device_manager",
            "escalation_manager",
            "notification_manager",
            "rf_bridge_manager",
        ):
            self.assertTrue(owners[name].teardown_called, name)
        self.assertTrue(_TrackedStorage.instances[-1].shutdown)
        self.assertNotIn(setup_module.DOMAIN, hass.data)

    async def test_storage_shutdown_failure_does_not_acknowledge_unload(self):
        hass = _Hass()
        hass.is_running = False
        hass.bus = _StartupBus()
        entry = _Entry()
        self.assertTrue(await setup_module.async_setup_entry(hass, entry))
        hass.data["home_alarm_native_panel_registered"] = True

        async def fail_shutdown():
            raise OSError("final commit failed")

        _TrackedStorage.instances[-1].async_shutdown = fail_shutdown
        self.assertFalse(await setup_module.async_unload_entry(hass, entry))
        self.assertNotIn(setup_module.DOMAIN, hass.data)
        self.assertNotIn("home_alarm_native_panel_registered", hass.data)
        self.assertEqual(hass.bus.removals, 1)
        entry.unload_callback()
        self.assertEqual(hass.bus.removals, 1)
        for manager in _TrackedManager.instances:
            self.assertTrue(manager.teardown_called, manager.name)


if __name__ == "__main__":
    unittest.main()
