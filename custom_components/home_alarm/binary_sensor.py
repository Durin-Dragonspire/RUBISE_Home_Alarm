from __future__ import annotations

from .rf_bridge.binary_sensor import async_setup_entry as async_setup_rf_bridge_binary_sensor


async def async_setup_entry(hass, entry, async_add_entities):
    await async_setup_rf_bridge_binary_sensor(hass, entry, async_add_entities)
