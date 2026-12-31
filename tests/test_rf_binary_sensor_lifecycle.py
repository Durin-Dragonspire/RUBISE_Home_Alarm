from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from pathlib import Path
from unittest.mock import patch


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_rf_binary_sensor_lifecycle_test"


def _load_module():
    package = types.ModuleType(PACKAGE)
    package.__path__ = [str(ROOT)]
    rf_package = types.ModuleType(f"{PACKAGE}.rf_bridge")
    rf_package.__path__ = [str(ROOT / "rf_bridge")]
    sys.modules[PACKAGE] = package
    sys.modules[rf_package.__name__] = rf_package

    root_const = types.ModuleType(f"{PACKAGE}.const")
    root_const.DOMAIN = "home_alarm"
    sys.modules[root_const.__name__] = root_const

    homeassistant = types.ModuleType("homeassistant")
    components = types.ModuleType("homeassistant.components")
    binary_sensor = types.ModuleType("homeassistant.components.binary_sensor")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    entity = types.ModuleType("homeassistant.helpers.entity")
    entity_platform = types.ModuleType("homeassistant.helpers.entity_platform")
    event = types.ModuleType("homeassistant.helpers.event")

    class BinarySensorEntity:
        @property
        def available(self):
            return bool(getattr(self, "_attr_available", True))

    class HomeAssistant:
        pass

    class DeviceInfo(dict):
        def __init__(self, **kwargs):
            super().__init__(**kwargs)

    binary_sensor.BinarySensorEntity = BinarySensorEntity
    core.HomeAssistant = HomeAssistant
    class Context:
        """Stand-in for homeassistant.core.Context (alarm events need it)."""

        def __init__(self, user_id=None, parent_id=None, id=None):
            self.user_id = user_id
            self.parent_id = parent_id
            self.id = id

    core.Context = Context
    core.callback = lambda func: func
    entity.DeviceInfo = DeviceInfo
    entity_platform.AddEntitiesCallback = object
    event.async_call_later = lambda _hass, _delay, _callback: (lambda: None)
    homeassistant.components = components
    components.binary_sensor = binary_sensor
    homeassistant.core = core
    homeassistant.helpers = helpers
    helpers.entity = entity
    helpers.entity_platform = entity_platform
    helpers.event = event
    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.components"] = components
    sys.modules["homeassistant.components.binary_sensor"] = binary_sensor
    sys.modules["homeassistant.core"] = core
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.entity"] = entity
    sys.modules["homeassistant.helpers.entity_platform"] = entity_platform
    sys.modules["homeassistant.helpers.event"] = event

    const_spec = importlib.util.spec_from_file_location(
        f"{PACKAGE}.rf_bridge.const", ROOT / "rf_bridge" / "const.py"
    )
    const_module = importlib.util.module_from_spec(const_spec)
    sys.modules[const_spec.name] = const_module
    assert const_spec.loader is not None
    const_spec.loader.exec_module(const_module)

    spec = importlib.util.spec_from_file_location(
        f"{PACKAGE}.rf_bridge.binary_sensor",
        ROOT / "rf_bridge" / "binary_sensor.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


rf_binary = _load_module()


class RFBinarySensorLifecycleTests(unittest.TestCase):
    def test_platform_recovery_replaces_the_old_listeners(self):
        listeners = []
        callbacks = []

        def listen(event_type, listener):
            item = (event_type, listener)
            listeners.append(item)
            return lambda: listeners.remove(item)

        hass = types.SimpleNamespace(data={"home_alarm": {}}, bus=types.SimpleNamespace(async_listen=listen))
        entry = types.SimpleNamespace(async_on_unload=callbacks.append)
        asyncio.run(rf_binary.async_setup_entry(hass, entry, lambda _entities: None))
        old = list(listeners)
        asyncio.run(rf_binary.async_setup_entry(hass, entry, lambda _entities: None))
        self.assertEqual(len(listeners), 3)
        self.assertTrue(all(item not in listeners for item in old))
        callbacks[0]()
        self.assertEqual(len(listeners), 3)
        callbacks[1]()
        callbacks[1]()
        self.assertEqual(listeners, [])

    def test_disable_cancels_reset_and_clears_transient_state(self):
        sensor = rf_binary.RFBridgeBinarySensor(
            object(), "pir_1", {"name": "Hall", "type": "pir"}
        )
        cancelled = []
        sensor._reset_unsub = lambda: cancelled.append(True)
        sensor._attr_is_on = True

        sensor.sync_from_storage(
            {"name": "Hall", "type": "pir", "last_state": "motion"},
            enabled=False,
            exists=True,
        )

        self.assertEqual(cancelled, [True])
        self.assertFalse(sensor._attr_is_on)
        self.assertFalse(sensor._attr_available)

    def test_entity_removal_cancels_late_reset_callback(self):
        sensor = rf_binary.RFBridgeBinarySensor(
            object(), "remote_1", {"name": "Remote", "type": "remote"}
        )
        cancelled = []
        sensor._added = True
        sensor._reset_unsub = lambda: cancelled.append(True)

        asyncio.run(sensor.async_will_remove_from_hass())

        self.assertEqual(cancelled, [True])
        self.assertFalse(sensor._added)
        self.assertIsNone(sensor._reset_unsub)

    def test_refresh_preserves_motion_until_the_original_reset(self):
        stored = {"name": "Hall", "type": "pir", "last_state": "motion"}
        sensor = rf_binary.RFBridgeBinarySensor(object(), "pir_1", stored)
        scheduled = []
        cancelled = []

        def call_later(_hass, delay, callback):
            scheduled.append((delay, callback))
            return lambda: cancelled.append(True)

        with patch.object(rf_binary, "async_call_later", call_later):
            sensor.handle_event({"sensor_type": "pir", "state": "motion"})
            sensor.sync_from_storage(stored, enabled=True, exists=True)

        self.assertTrue(sensor._attr_is_on)
        self.assertEqual([], cancelled)
        self.assertEqual(1, len(scheduled))
        scheduled[0][1](None)
        self.assertFalse(sensor._attr_is_on)


if __name__ == "__main__":
    unittest.main()
