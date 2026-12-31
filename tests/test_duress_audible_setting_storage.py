"""The duress sound setting: its default, its repair, and backup and restore."""
from __future__ import annotations

import copy
import unittest
from unittest.mock import AsyncMock

import backup_restore
from storage_schema import normalize_canonical_storage
from test_setup_wizard_storage import storage_module
from test_system_backup_manager import load_system_backup_module

SETTING = "block_audible_during_duress"


class _Hass:
    data = {}


class StorageDefaultTests(unittest.TestCase):
    def setUp(self):
        self.storage = storage_module.AlarmStorage(_Hass())
        self.storage.data = {"users": [{"id": "user_1", "name": "User"}]}
        self.storage.save = AsyncMock()

    def test_existing_install_reads_on_without_a_write(self):
        self.storage.data["security"] = {"sos": {}}
        self.assertIs(True, self.storage.get_sos_config()[SETTING])
        self.storage.save.assert_not_awaited()

    def test_saved_off_is_kept(self):
        self.storage.data["security"] = {"sos": {SETTING: False}}
        self.assertIs(False, self.storage.get_sos_config()[SETTING])

    def test_malformed_value_reads_on(self):
        for value in ("false", 0, None):
            with self.subTest(value=value):
                self.storage.data["security"] = {"sos": {SETTING: value}}
                self.assertIs(True, self.storage.get_sos_config()[SETTING])

    def test_canonical_repair_keeps_the_block_on(self):
        self.storage.get_sos_config()
        data = copy.deepcopy(self.storage.data)
        data["security"]["sos"][SETTING] = "false"
        normalized, repaired = normalize_canonical_storage(data)
        self.assertIs(True, normalized["security"]["sos"][SETTING])
        self.assertIn(f"security.sos.{SETTING}", repaired)


class BackupTests(unittest.TestCase):
    def source(self, value):
        return {"security": {"sos": {"enabled": True, SETTING: value}}}

    def test_setting_is_in_a_backup(self):
        for value in (True, False):
            with self.subTest(value=value):
                section = backup_restore.export_section(self.source(value), "sos_duress", {})
                self.assertIs(value, section[SETTING])

    def test_setting_is_in_a_portable_archive(self):
        section = load_system_backup_module().portable_section(self.source(False), "sos_duress")
        self.assertIs(False, section[SETTING])

    def test_restore_brings_back_off(self):
        # A merge keeps local values by design, as it does for every setting.
        for mode, expected in (("selective", False), ("merge_safe", True)):
            with self.subTest(mode=mode):
                section = backup_restore.export_section(self.source(False), "sos_duress", {})
                target = {"security": {"sos": {SETTING: True}}, "security_runtime": {}}
                backup_restore._restore_section(
                    target, "sos_duress", copy.deepcopy(section),
                    mode=mode, warnings=[],
                )
                self.assertIs(expected, target["security"]["sos"][SETTING])

    def test_old_backup_without_the_setting_restores_to_on(self):
        section = backup_restore.export_section(
            {"security": {"sos": {"enabled": True}}}, "sos_duress", {},
        )
        self.assertNotIn(SETTING, section)
        storage = storage_module.AlarmStorage(_Hass())
        storage.data = {"security": {"sos": {SETTING: False}}, "security_runtime": {}}
        backup_restore._restore_section(
            storage.data, "sos_duress", copy.deepcopy(section),
            mode="selective", warnings=[],
        )
        self.assertIs(True, storage.get_sos_config()[SETTING])


if __name__ == "__main__":
    unittest.main()
