import unittest

from ha_device_compat import (
    device_config_entry_ids,
    device_registry_ids,
    device_registry_resolved_ids,
    registry_devices,
)


class _Device:
    def __init__(self, device_id="device", *, entry_id=None, entries=None):
        self.id = device_id
        if entry_id is not None:
            self.config_entry_id = entry_id
        if entries is not None:
            self.config_entries = entries


class _Registry:
    def __init__(self):
        self.devices = {"new": _Device("new", entry_id="entry_new")}

    def async_get(self, device_id):
        if device_id == "legacy-composite":
            return _Device(device_id, entry_id="entry_old")
        return self.devices.get(device_id)


class _SplitRegistry(_Registry):
    def __init__(self):
        super().__init__()
        self.devices.update({
            "split-esphome": _Device("split-esphome", entry_id="entry_esphome"),
            "split-mobile": _Device("split-mobile", entry_id="entry_mobile"),
        })

    def async_get_devices_for_composite_device_id(self, device_id):
        if device_id == "legacy-composite":
            return [self.devices["split-esphome"], self.devices["split-mobile"]]
        return []


class HomeAssistant20268CompatibilityTests(unittest.TestCase):
    def test_singular_config_entry_contract_is_preferred(self):
        device = _Device(entry_id="new-entry", entries={"deprecated-entry"})
        self.assertEqual(device_config_entry_ids(device), ("new-entry",))

    def test_older_home_assistant_config_entry_contract_remains_supported(self):
        device = _Device(entries={"b", "a"})
        self.assertEqual(device_config_entry_ids(device), ("a", "b"))

    def test_retained_composite_id_uses_compatibility_aware_lookup(self):
        ids = device_registry_ids(
            _Registry(), retained_ids={"legacy-composite", "removed"}
        )
        self.assertEqual(ids, {"new", "legacy-composite"})

    def test_composite_id_resolves_to_current_split_device_ids(self):
        self.assertEqual(
            device_registry_resolved_ids(_SplitRegistry(), "legacy-composite"),
            {"split-esphome", "split-mobile"},
        )

    def test_registry_inventory_includes_split_ids_for_retained_composite(self):
        ids = device_registry_ids(
            _SplitRegistry(), retained_ids={"legacy-composite"}
        )
        self.assertEqual(
            ids,
            {"new", "legacy-composite", "split-esphome", "split-mobile"},
        )

    def test_unknown_retained_device_does_not_become_live(self):
        self.assertEqual(
            device_registry_resolved_ids(_SplitRegistry(), "removed"), set()
        )

    def test_registry_devices_supports_mapping_and_entry_iteration(self):
        self.assertEqual(
            [device.id for device in registry_devices(_Registry())], ["new"]
        )

        class _EntryIterable:
            """HA 2026.10 container: iteration yields entries, no mapping API."""

            def __init__(self, entries):
                self._entries = entries

            def __iter__(self):
                return iter(self._entries)

        registry = _Registry()
        registry.devices = _EntryIterable([_Device("a"), _Device("b")])
        self.assertEqual([device.id for device in registry_devices(registry)], ["a", "b"])
        self.assertEqual(device_registry_ids(registry), {"a", "b"})


if __name__ == "__main__":
    unittest.main()
