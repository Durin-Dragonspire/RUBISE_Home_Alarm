from __future__ import annotations

import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from types import SimpleNamespace

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_home_alarm_ha_registrations_test"
package = types.ModuleType(PACKAGE)
package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = package
targets = types.ModuleType(f"{PACKAGE}.notification_targets")
targets.RUBISE_NATIVE_APP_IDS = frozenset({"eu.rubise.homealarm", "io.rubisehomealarm.app"})
sys.modules[targets.__name__] = targets
spec = importlib.util.spec_from_file_location(f"{PACKAGE}.mobile_ha_registrations", ROOT / "mobile_ha_registrations.py")
module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = module
spec.loader.exec_module(module)

NOW = datetime(2026, 9, 30, 12, tzinfo=timezone.utc)
OLD = NOW - timedelta(days=3)


def entry(entry_id, device_id, webhook, *, app_id="eu.rubise.homealarm", created=OLD, name="Phone"):
    return SimpleNamespace(entry_id=entry_id, title=name, created_at=created,
                           data={"app_id": app_id, "device_id": device_id, "webhook_id": webhook,
                                 "device_name": name, "app_version": "0.1.0"})


def record(installation, webhook, status="active"):
    return {"installation_id": installation, "ha_registration_id": webhook, "status": status}


class FakeConfigEntries:
    def __init__(self, entries, fail=()):
        self.entries = list(entries)
        self.removed = []
        self.fail = set(fail)

    def async_entries(self, domain):
        assert domain == "mobile_app"
        return list(self.entries)

    async def async_remove(self, entry_id):
        if entry_id in self.fail:
            raise RuntimeError("busy")
        self.removed.append(entry_id)
        self.entries = [item for item in self.entries if item.entry_id != entry_id]


def hass(entries, fail=()):
    return SimpleNamespace(config_entries=FakeConfigEntries(entries, fail))


class HaRegistrationTests(unittest.TestCase):
    def test_classification(self):
        records = [record("a", "wa"), record("b", "wb", "signed_out"), record("c", "wc", "revoked")]
        self.assertEqual(module.classify_entry(entry("1", "a", "wa"), records), "active")
        self.assertEqual(module.classify_entry(entry("2", "b", "wb"), records), "inactive")
        self.assertEqual(module.classify_entry(entry("3", "c", "wc"), records), "stale")
        self.assertEqual(module.classify_entry(entry("4", "zz", "wz"), records), "stale")

    def test_a_relogged_phone_is_never_swept_before_rubise_stores_its_new_webhook(self):
        # HA replaced the registration (same device id, new webhook); the RUBISE
        # record still holds the old webhook until the session starts.
        h = hass([entry("current", "a", "w-new")])
        records = [record("a", "w-old")]
        self.assertEqual(module.classify_entry(h.config_entries.entries[0], records), "active")
        self.assertEqual(asyncio.run(module.async_sweep_stale(h, records, now=NOW)), [])

    def test_genuine_duplicates_keep_only_the_stored_or_newest_registration(self):
        legacy = entry("legacy", "a", "w-legacy", app_id="io.rubisehomealarm.app")
        current = entry("current", "a", "w-current", created=NOW)
        statuses = module.classify_entries([legacy, current], [record("a", "w-current")])
        self.assertEqual(statuses, {"legacy": "stale", "current": "active"})
        statuses = module.classify_entries([legacy, current], [record("a", None)])
        self.assertEqual(statuses, {"legacy": "stale", "current": "active"})

    def test_hidden_entities_used_by_saved_configuration_stay_visible(self):
        storage = {
            "sensor_manager": {"sensors": {"s": {"bindings": [{"config": {"entity_id": "binary_sensor.used"}}]}}},
            "history": [{"entity_id": "binary_sensor.only_in_history"}],
        }
        found = module.entities_in_use(storage, {"binary_sensor.used", "binary_sensor.only_in_history", "binary_sensor.unused"})
        self.assertEqual(found, {"binary_sensor.used"})

    def test_a_live_record_without_a_stored_webhook_is_never_stale(self):
        records = [record("a", None)]
        self.assertEqual(module.classify_entry(entry("1", "a", "anything"), records), "active")

    def test_sweep_removes_only_stale_rubise_entries(self):
        entries = [
            entry("active", "a", "wa"),
            entry("orphan", "gone", "wg", name="sdk_gphone64"),
            entry("companion", "gone", "wx", app_id="io.homeassistant.companion.android"),
            entry("fresh", "new", "wn", created=NOW - timedelta(minutes=10)),
        ]
        h = hass(entries)
        removed = asyncio.run(module.async_sweep_stale(h, [record("a", "wa")], now=NOW))
        self.assertEqual([item["entry_id"] for item in removed], ["orphan"])
        self.assertEqual(h.config_entries.removed, ["orphan"])

    def test_unknown_age_entries_are_only_removed_when_rubise_revoked_them(self):
        orphan = entry("orphan", "gone", "wg", created=None)
        revoked = entry("revoked", "old", "wo", created=None)
        h = hass([orphan, revoked])
        removed = asyncio.run(module.async_sweep_stale(h, [record("old", "wo", "revoked")], now=NOW))
        self.assertEqual([item["entry_id"] for item in removed], ["revoked"])

    def test_preview_lists_names_without_removing(self):
        h = hass([entry("orphan", "gone", "wg", name="Emulator 2")])
        preview = module.stale_entries(h, [], now=NOW)
        self.assertEqual(preview[0]["device_name"], "Emulator 2")
        self.assertEqual(h.config_entries.removed, [])

    def test_revoke_removes_exactly_that_registration_and_keeps_the_new_one(self):
        # After a stable-id relogin HA holds the new registration under the
        # same device id; only the revoked webhook may be removed.
        entries = [entry("old", "phone", "w-old"), entry("new", "phone", "w-new", created=NOW)]
        old = record("phone", "w-old", "revoked")
        new = record("phone", "w-new", "active")
        h = hass(entries)
        removed = asyncio.run(module.async_remove_for_revoked(h, [old], [old, new]))
        self.assertEqual(removed, ["old"])
        self.assertEqual([item.entry_id for item in h.config_entries.entries], ["new"])

    def test_revoke_without_a_stored_webhook_waits_for_the_sweep(self):
        h = hass([entry("x", "phone", "w")])
        self.assertEqual(asyncio.run(module.async_remove_for_revoked(h, [record("phone", None, "revoked")], [])), [])

    def test_a_removal_failure_is_reported_not_raised(self):
        h = hass([entry("orphan", "gone", "wg")], fail={"orphan"})
        self.assertEqual(asyncio.run(module.async_sweep_stale(h, [], now=NOW)), [])

    def test_rubise_and_companion_with_the_same_name_are_a_conflict(self):
        companion = entry("companion", "c", "wc", app_id="io.homeassistant.companion.android", name="Pixel 9")
        rubise = entry("rubise", "s", "ws", name="Pixel 9")
        other = entry("other", "o", "wo", app_id="io.homeassistant.companion.android", name="Tablet")
        conflicts = module.notify_name_conflicts(hass([companion, rubise, other]))
        self.assertEqual(len(conflicts), 1)
        self.assertEqual(conflicts[0]["notify_service"], "notify.mobile_app_pixel_9")
        self.assertEqual(conflicts[0]["rubise_entry_ids"], ["rubise"])
        self.assertEqual(conflicts[0]["other_entry_ids"], ["companion"])

    def test_names_that_slug_the_same_still_conflict(self):
        companion = entry("companion", "c", "wc", app_id="io.homeassistant.companion.android", name="Pixel-9")
        rubise = entry("rubise", "s", "ws", name="pixel 9")
        self.assertEqual(len(module.notify_name_conflicts(hass([companion, rubise]))), 1)

    def test_distinct_rubise_name_or_only_rubise_entries_are_not_conflicts(self):
        companion = entry("companion", "c", "wc", app_id="io.homeassistant.companion.android", name="Pixel 9")
        rubise = entry("rubise", "s", "ws", name="Pixel 9 (RUBISE)")
        self.assertEqual(module.notify_name_conflicts(hass([companion, rubise])), [])
        twins = [entry("a", "a", "wa", name="Phone"), entry("b", "b", "wb", name="Phone")]
        self.assertEqual(module.notify_name_conflicts(hass(twins)), [])

    def test_conflicting_installations_map_to_the_shared_service(self):
        companion = entry("companion", "c", "wc", app_id="io.homeassistant.companion.android", name="Pixel 9")
        rubise = entry("rubise", "install-1", "ws", name="Pixel 9")
        rubise.data["app_data"] = {"installation_id": "install-1"}
        found = module.conflicting_rubise_installations(hass([companion, rubise]))
        self.assertEqual(found, {"install-1": "notify.mobile_app_pixel_9"})

    def test_entity_status_and_hidden_sets(self):
        entries = [entry("e-active", "a", "wa"), entry("e-stale", "gone", "wg")]
        h = hass(entries)
        registry_entries = [
            SimpleNamespace(entity_id="binary_sensor.phone_background_work_state", config_entry_id="e-active"),
            SimpleNamespace(entity_id="binary_sensor.old_background_work_state_2", config_entry_id="e-stale"),
            SimpleNamespace(entity_id="binary_sensor.front_door", config_entry_id="zigbee"),
        ]
        er = types.ModuleType("homeassistant.helpers.entity_registry")
        er.async_get = lambda _hass: SimpleNamespace(entities={item.entity_id: item for item in registry_entries})
        helpers = types.ModuleType("homeassistant.helpers")
        helpers.entity_registry = er
        saved = {name: sys.modules.get(name) for name in ("homeassistant", "homeassistant.helpers", "homeassistant.helpers.entity_registry")}
        sys.modules["homeassistant"] = types.ModuleType("homeassistant")
        sys.modules["homeassistant.helpers"] = helpers
        sys.modules["homeassistant.helpers.entity_registry"] = er
        try:
            storage_data = {"mobile_app": {"devices": {"d": record("a", "wa")}}}
            hidden, active = module.hidden_app_entities(h, storage_data)
        finally:
            for name, value in saved.items():
                if value is None:
                    sys.modules.pop(name, None)
                else:
                    sys.modules[name] = value
        self.assertEqual(hidden, {"binary_sensor.old_background_work_state_2"})
        self.assertEqual(active, {"binary_sensor.phone_background_work_state"})


if __name__ == "__main__":
    unittest.main()
