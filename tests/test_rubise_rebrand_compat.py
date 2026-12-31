"""Compatibility with data and devices from before the RUBISE rebrand.

The product was called SPIKE Home Alarm. Saved storage, backups, issued
credentials, dashboards and flashed relays from that time must keep working.
"""
from __future__ import annotations

import asyncio
import copy
import importlib
import re
import unittest
from pathlib import Path
from unittest import mock

import backup_restore
import legacy_brand
from tests.test_history_journal import TemporaryWorkspace
from tests.test_storage_contract_runtime import _runtime, canonical_value, storage_module

notification_history = importlib.import_module(storage_module.__package__ + ".notification_history")
resource_lifecycle = importlib.import_module(storage_module.__package__ + ".resource_lifecycle")

from tests.esphome_manager_contract import manager_contract


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
REVERSE_EXACT = {new: old for old, new in legacy_brand.LEGACY_EXACT.items()}


def _legacy_identifier(value: str) -> str:
    if value in REVERSE_EXACT:
        return REVERSE_EXACT[value]
    for old, new in legacy_brand.LEGACY_PREFIXES:
        if value.startswith(new) and len(value) > len(new):
            return old + value[len(new):]
    return value


def _legacy_string(value: str) -> str:
    # Composite keys such as "notification_target:<target id>" were saved with
    # the SPIKE name in every part, just like the plain identifiers.
    if ":" in value and not any(ch.isspace() for ch in value):
        return ":".join(_legacy_identifier(part) for part in value.split(":"))
    return _legacy_identifier(value)


def to_legacy(value):
    """Rewrite current identifiers to the SPIKE names saved before the rebrand."""
    if isinstance(value, dict):
        return {_legacy_string(k): to_legacy(v) for k, v in value.items()}
    if isinstance(value, list):
        return [to_legacy(v) for v in value]
    if isinstance(value, str):
        return _legacy_string(value)
    return value


def _without_history_generation(data):
    # Renamed history rows are written to a new history generation (random ID).
    data = copy.deepcopy(data)
    data.get("_storage_layout", {}).pop("history_generation", None)
    return data


def _load(value):
    runtime = _runtime(value)

    async def run():
        await runtime.load()
        await asyncio.sleep(0.02)
        await runtime.async_shutdown()

    asyncio.run(run())
    return runtime


class LegacyBrandMigrationTests(unittest.TestCase):
    def test_exact_values_keys_and_prefixed_ids_are_renamed(self):
        data = {
            "targets": [{"type": "spike_native_app", "id": "spike_app_phone1"}],
            "show_open_spike": False,
            "source": "spike_internal",
        }
        migrated, changed = legacy_brand.migrate_legacy_brand(data)
        self.assertEqual(4, changed)
        self.assertEqual(
            {
                "targets": [{"type": "rubise_native_app", "id": "rubise_app_phone1"}],
                "show_open_rubise": False,
                "source": "rubise_internal",
            },
            migrated,
        )

    def test_user_text_entity_ids_and_kept_identifiers_are_untouched(self):
        data = {
            "name": "spike",
            "note": "spike_internal is my favourite sensor",
            "entity_id": "binary_sensor.spike_home_alarm_front_door",
            "mqtt_unique_id": "spike_home_alarm_sensor_front_door",
            "vault": "spike_fingerprint_vault_recovery",
            "alias": "SPIKE-CREDENTIAL:v1:" + "A" * 43,
        }
        migrated, changed = legacy_brand.migrate_legacy_brand(copy.deepcopy(data))
        self.assertEqual(0, changed)
        self.assertEqual(data, migrated)

    def test_saved_notification_templates_say_rubise(self):
        data = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "language_overrides": {
                        "en": {"alarm_triggered": {"title": "SPIKE Home Alarm", "message": "Open the SPIKE app"}},
                        "nb": {"sensor_offline": {"message": "Åpne SPIKE-appen"}},
                        "ko": {"sensor_offline": {"message": "스파이크 앱을 여세요"}},
                    },
                },
            },
            "zones": [{"name": "SPIKE Home Alarm"}],
        }
        migrated, changed = legacy_brand.migrate_legacy_brand(copy.deepcopy(data))
        overrides = migrated["notifications"]["message_templates"]["language_overrides"]
        self.assertEqual(4, changed)
        self.assertEqual(
            {"title": "RUBISE Home Alarm", "message": "Open the RUBISE app"},
            overrides["en"]["alarm_triggered"],
        )
        self.assertEqual("Åpne RUBISE-appen", overrides["nb"]["sensor_offline"]["message"])
        self.assertEqual("RUBISE 앱을 여세요", overrides["ko"]["sensor_offline"]["message"])
        # Text outside the templates is user-entered and stays as it was.
        self.assertEqual("SPIKE Home Alarm", migrated["zones"][0]["name"])

    def test_ids_inside_composite_keys_are_renamed_with_their_records(self):
        # Shapes seen in a real store saved before the rebrand: each composite
        # embeds a target ID that is renamed where it is stored on its own.
        target = "spike_app_mobile_84a24bde9b59488c833e62223d80e075"
        renamed = "rubise_app_mobile_84a24bde9b59488c833e62223d80e075"
        data = {
            "resource_lifecycle": {
                "records": {f"notification_target:{target}": {
                    "resource_type": "notification_target",
                    "resource_id": target,
                    "source_identity": "mobile_app_spike_wall_tablet",
                }},
                "tombstones": {f"notification_target:{target}": {"resource_id": target}},
            },
            "notifications": {
                "runtime": {"incident_lifecycle": {f"alarm:entry_0c1d:{target}": {"rank": 1}}},
                "device_discovery_tombstones": {target: {
                    "match_keys": [f"id:{target}", "service:mobile_app_spike_wall_tablet"],
                }},
            },
            "error": f"spike_native_target_managed:{target}",
        }
        migrated, _ = legacy_brand.migrate_legacy_brand(data)
        lifecycle = migrated["resource_lifecycle"]
        self.assertEqual(
            {f"notification_target:{renamed}": {
                "resource_type": "notification_target",
                "resource_id": renamed,
                "source_identity": "mobile_app_spike_wall_tablet",
            }},
            lifecycle["records"],
        )
        self.assertEqual([f"notification_target:{renamed}"], list(lifecycle["tombstones"]))
        notifications = migrated["notifications"]
        self.assertEqual([f"alarm:entry_0c1d:{renamed}"], list(notifications["runtime"]["incident_lifecycle"]))
        self.assertEqual(
            [f"id:{renamed}", "service:mobile_app_spike_wall_tablet"],
            notifications["device_discovery_tombstones"][renamed]["match_keys"],
        )
        self.assertEqual(f"rubise_native_target_managed:{renamed}", migrated["error"])

    def test_composites_without_legacy_ids_and_spaced_text_are_untouched(self):
        data = {
            "service": "service:mobile_app_spike_key_test_phone",
            "url": "https://example.com/spike_app_mobile_1",
            "credential": "SPIKE-CREDENTIAL:v1:" + "A" * 43,
            "note": "reminder: spike_app_mobile_1 is the old phone",
            "action": "SPIKE_ADP_2h6fUZ3X_9s",
        }
        migrated, changed = legacy_brand.migrate_legacy_brand(copy.deepcopy(data))
        self.assertEqual(0, changed)
        self.assertEqual(data, migrated)

    def test_value_already_saved_under_the_new_name_wins(self):
        migrated, changed = legacy_brand.migrate_legacy_brand(
            {"show_open_spike": False, "show_open_rubise": True}
        )
        self.assertEqual(0, changed)
        self.assertTrue(migrated["show_open_rubise"])


class LegacyStorageLoadTests(unittest.TestCase):
    def setUp(self):
        # Loading records the time to the second. Two loads that are compared
        # must not differ because the clock moved on between them.
        clock = mock.patch.object(resource_lifecycle, "_now", return_value=resource_lifecycle._now())
        clock.start()
        self.addCleanup(clock.stop)

    def test_store_saved_before_the_rebrand_loads_like_the_current_store(self):
        current = canonical_value()
        alarm = current.setdefault("notifications", {}).setdefault("actionable", {}).setdefault("alarm", {})
        alarm["show_open_rubise"] = False
        legacy = to_legacy(copy.deepcopy(current))
        self.assertNotEqual(current, legacy)
        self.assertFalse(legacy["notifications"]["actionable"]["alarm"]["show_open_spike"])

        expected = _load(copy.deepcopy(current)).data
        migrated = _load(legacy)
        self.assertEqual(expected, migrated.data)
        self.assertFalse(migrated.data["notifications"]["actionable"]["alarm"]["show_open_rubise"])
        self.assertTrue(migrated._store.saves, "the renamed identifiers are written back")

        reloaded = _load(migrated._store.value)
        self.assertEqual([], reloaded._store.saves)

    def test_store_with_app_phones_from_before_the_rebrand_loads(self):
        # Load builds a lifecycle record "notification_target:<target id>" for
        # each phone. Saved before the rebrand, both the key and the ID inside
        # it said spike_app_..., and renaming only the ID failed validation.
        target = "rubise_app_mobile_0123456789abcdef"
        value = canonical_value()
        devices = value["notifications"]["devices"]
        phone = devices.pop("test_phone")
        phone["id"] = target
        devices[target] = phone
        # The registry is built after the first save of a load, so use the
        # loaded data: it is what the next save persists.
        current = copy.deepcopy(_load(value).data)
        self.assertIn(f"notification_target:{target}", current["resource_lifecycle"]["records"])

        legacy = to_legacy(copy.deepcopy(current))
        legacy_target = "spike_app_mobile_0123456789abcdef"
        self.assertEqual(
            legacy_target,
            legacy["resource_lifecycle"]["records"][f"notification_target:{legacy_target}"]["resource_id"],
        )

        expected = _load(copy.deepcopy(current)).data
        migrated = _load(legacy)
        self.assertEqual(_without_history_generation(expected), _without_history_generation(migrated.data))
        self.assertTrue(migrated._store.saves, "the renamed identifiers are written back")
        self.assertEqual([], _load(migrated._store.value)._store.saves)

    def test_legacy_rf_numbering_marker_still_migrates(self):
        value = canonical_value()
        value["rf_bridge"] = {
            "enabled": True,
            "protocol_numbering": "spike_zero_based_v1",
            "paired_sensors": {"sensor_4": {"signature": ["8714854:0"]}},
        }
        runtime = _load(value)
        rf_bridge = runtime.data["rf_bridge"]
        self.assertEqual("esphome_one_based_v1", rf_bridge["protocol_numbering"])
        self.assertNotEqual(
            "needs_review",
            rf_bridge.get("protocol_numbering_migration", {}).get("status"),
        )


class LegacyBackupTests(unittest.TestCase):
    def _legacy_backup(self):
        backup = backup_restore.build_backup(canonical_value(), {"sections": ["notifications"]})
        legacy = to_legacy({k: v for k, v in backup.items() if k != "checksum"})
        legacy["format"] = backup_restore.LEGACY_BACKUP_FORMAT
        legacy["checksum"] = backup_restore.checksum_backup(legacy)
        return legacy

    def test_backup_made_before_the_rebrand_validates_and_compares(self):
        legacy = self._legacy_backup()
        validation = backup_restore.validate_backup(legacy)
        self.assertTrue(validation["ok"], validation)
        self.assertNotIn("checksum_mismatch", {w.get("code") for w in validation["warnings"]})
        comparison = backup_restore.compare_backup(canonical_value(), legacy)
        self.assertTrue(comparison["ok"], comparison)

    def test_damaged_legacy_backup_still_reports_checksum_mismatch(self):
        legacy = self._legacy_backup()
        legacy["version"] = legacy.get("version", 1)
        legacy["tampered"] = True
        validation = backup_restore.validate_backup(legacy)
        self.assertIn("checksum_mismatch", {w.get("code") for w in validation["warnings"]})


class LegacyDevicesAndDashboardsTests(unittest.TestCase):
    def test_issued_spike_credentials_are_still_accepted(self):
        source = (ROOT / "mobile_credential_readers.py").read_text(encoding="utf-8")
        pattern = re.search(r'_RUBISE_TOKEN_RE = re\.compile\(r"([^"]+)"\)', source).group(1)
        self.assertTrue(re.fullmatch(pattern, "SPIKE-CREDENTIAL:v1:" + "A" * 43))
        self.assertTrue(re.fullmatch(pattern, "RUBISE-CREDENTIAL:v1:" + "A" * 43))
        self.assertIn('material = f"RUBISE-CREDENTIAL:v1:{secret}"', source)

    def test_devices_flashed_before_the_rebrand_are_named_as_outdated(self):
        # Their firmware calls esphome.* actions, which RUBISE doesn't register.
        # "unknown" would hide that behind a general connection problem.
        contract = manager_contract()
        for role, project in contract["FIRMWARE_PROJECT_NAMES"].items():
            observed = {
                "project_name": project.replace("rubise.", "spike."),
                "project_version": "v3",
            }
            self.assertEqual("outdated", contract["firmware_status"](role, observed))

    def test_old_dashboards_and_card_resources_keep_working(self):
        card = (ROOT / "www/card/rubise-alarm-card.js").read_text(encoding="utf-8")
        self.assertIn('customElements.define("spike-alarm-card", class extends RubiseAlarmCard {})', card)
        self.assertNotIn('type: "spike-alarm-card"', card)
        shim = (ROOT / "www/card/spike-alarm-card.js").read_text(encoding="utf-8")
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        version = re.search(r'rubise-alarm-card\.js\?v=(\d+)"', api).group(1)
        self.assertIn(f'import "./rubise-alarm-card.js?v={version}";', shim)
        self.assertIn('normalized.endswith("/spike-alarm-card.js")', api)

    def test_fingerprint_readers_flashed_with_2_10_0_or_3_0_0_stay_ready(self):
        import fingerprint_component_release as release

        expected = release.fingerprint_release_metadata("enhanced_github")
        self.assertEqual("4.0.0", expected["component_version"])
        self.assertIn("rubise-esphome-components", release.FINGERPRINT_COMPONENT_REPOSITORY)
        legacy = {
            "component_version": "2.10.0",
            "component_protocol_version": 2,
            "contract_revision": 4,
            "release_tag": "fingerprint-grow-v2.10.0",
            "release_commit": "8b8881e3ebb18143ade5f54bea647f9e1fb4b829",
        }
        rebrand = {
            "component_version": "3.0.0",
            "component_protocol_version": 2,
            "contract_revision": 4,
            "release_tag": "fingerprint-grow-v3.0.0",
            "release_commit": "9caace24083db7769c268cc44099f1b0e78a2d23",
        }
        self.assertTrue(release.fingerprint_release_matches(dict(expected), expected))
        self.assertTrue(release.fingerprint_release_matches(legacy, expected))
        self.assertTrue(release.fingerprint_release_matches(rebrand, expected))
        local = release.fingerprint_release_metadata("enhanced_local_copy")
        self.assertTrue(release.fingerprint_release_matches(legacy, local))
        for field, value in (
            ("component_version", "2.9.0"),
            ("release_tag", "fingerprint-grow-v2.9.0"),
            ("release_commit", "b7042057762f5fca61b9b4faadcaa43a98482b23"),
            ("contract_revision", 3),
        ):
            with self.subTest(field=field):
                self.assertFalse(
                    release.fingerprint_release_matches({**legacy, field: value}, expected)
                )
        manager = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        self.assertIn('and not fingerprint_release_matches(\n            manifest, result["expected_firmware"]', manager)

    def test_fingerprint_readers_flashed_with_the_first_4_0_0_commit_stay_ready(self):
        import fingerprint_component_release as release

        for method in ("enhanced_github", "enhanced_local_copy"):
            with self.subTest(method=method):
                expected = release.fingerprint_release_metadata(method)
                first = {**expected, "release_commit": "a7ad773bf05f98fd2df351218f5245216316e88e"}
                self.assertNotEqual(first["release_commit"], expected["release_commit"])
                self.assertTrue(release.fingerprint_release_matches(first, expected))
                self.assertFalse(
                    release.fingerprint_release_matches(
                        {**expected, "release_commit": "0" * 40}, expected
                    )
                )

    def test_fingerprint_component_4_0_0_dropped_the_spike_method_aliases(self):
        header = (ROOT / "esphome_components/fingerprint_grow/fingerprint_grow.h").read_text(encoding="utf-8")
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        called = set(re.findall(r"\)\.rubise_([a-z_]+)\(", api))
        self.assertGreaterEqual(len(called), 10)
        self.assertNotRegex(api, r"\)\.spike_[a-z_]+\(")
        self.assertNotIn("spike_", header)
        for method in sorted(called):
            with self.subTest(method=method):
                self.assertRegex(header, rf"\brubise_{method}\(")

    def test_fingerprint_vault_keeps_its_encryption_labels(self):
        source = (ROOT / "fingerprint_protection.py").read_text(encoding="utf-8")
        self.assertIn('f"spike-fingerprint:{secret_ref}:{binding_id}:{int(generation)}"', source)
        self.assertEqual(2, source.count('b"spike-fingerprint-recovery-v1"'))

    def test_mqtt_discovery_uses_rubise_ids_and_migrates_legacy_ones(self):
        runtime = (ROOT / "mqtt_runtime.py").read_text(encoding="utf-8")
        source = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")
        self.assertIn('DISCOVERY_NODE_ID = "rubise_home_alarm"', runtime)
        self.assertIn('LEGACY_DISCOVERY_NODE_ID = "spike_home_alarm"', runtime)
        self.assertIn('"unique_id": f"{DISCOVERY_NODE_ID}_alarm"', source)
        self.assertIn('f"{DISCOVERY_NODE_ID}_sensor_{slug}"', source)
        self.assertIn('payload["default_entity_id"]', source)
        self.assertIn('"name": "RUBISE Home Alarm"', source)
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        for prefix in ('"rubise_home_alarm_sensor_"', '"spike_home_alarm_sensor_"', '"binary_sensor.spike_home_alarm_"'):
            self.assertIn(prefix, api)

    def test_secure_action_ids_fit_the_mobile_action_limit(self):
        import secure_notification_actions as secure

        registry = secure.SecureNotificationActionRegistry()
        for _ in range(50):
            action_id, _grant = registry.create(
                target_id="rubise_app_phone", user_id="resident", action="disarm",
                kind="disarm", event_type="alarm_triggered", incident_id="incident",
            )
            self.assertTrue(action_id.startswith(secure.SECURE_ACTION_PREFIX))
            self.assertLessEqual(len(action_id), secure.MAX_MOBILE_ACTION_ID_LENGTH)

    def test_config_entry_title_from_before_the_rebrand_is_renamed(self):
        source = (ROOT / "__init__.py").read_text(encoding="utf-8")
        self.assertIn('if getattr(entry, "title", None) == "SPIKE Home Alarm":', source)
        self.assertIn('async_update_entry(entry, title="RUBISE Home Alarm")', source)


class LegacySplitHistoryTests(unittest.IsolatedAsyncioTestCase):
    """Stores that already split history from configuration before the rebrand."""

    async def asyncSetUp(self):
        self.temporary = TemporaryWorkspace()
        self.runtime = None

    async def asyncTearDown(self):
        if self.runtime is not None:
            await self.runtime.async_shutdown()
        self.temporary.cleanup()

    async def reopen(self, value):
        if self.runtime is not None:
            await self.runtime.async_shutdown()
        self.runtime = _runtime(copy.deepcopy(value))
        self.runtime._split_layout.journal_root = str(Path(self.temporary.name) / "history")
        self.runtime._hass.async_add_executor_job = lambda fn, *args: asyncio.to_thread(fn, *args)
        await self.runtime.load()
        return self.runtime

    async def test_renamed_history_rows_are_written_back_once(self):
        # A config-only save leaves the history journal as it was, so IDs
        # renamed in history rows were renamed again, and the configuration
        # saved again, on every start.
        legacy_target = "spike_app_mobile_0123456789abcdef"
        target = "rubise_app_mobile_0123456789abcdef"
        runtime = await self.reopen(canonical_value())
        await notification_history.record_notification_history(
            runtime, event_type="sensor_alert", status="pending", device_id=legacy_target,
            delivery_id="device_alert_notice_legacy_history_rename")
        await runtime.save(durable_history=True, operation="legacy_history_fixture")
        stored = runtime._store.value

        def history_targets(data):
            return {row.get("resolved_device_id") for row in data["notifications"]["history"]["records"]}

        self.assertIn(legacy_target, history_targets(runtime.data))

        migrated = await self.reopen(stored)
        self.assertIn(target, history_targets(migrated.data))
        self.assertNotIn(legacy_target, history_targets(migrated.data))
        self.assertTrue(migrated._store.saves, "the renamed identifiers are written back")
        on_disk = await migrated._split_layout.load_composed(copy.deepcopy(migrated._store.value))
        self.assertEqual(history_targets(migrated.data), history_targets(on_disk))

        reloaded = await self.reopen(migrated._store.value)
        self.assertEqual([], reloaded._store.saves)
        self.assertEqual(history_targets(migrated.data), history_targets(reloaded.data))


if __name__ == "__main__":
    unittest.main()
