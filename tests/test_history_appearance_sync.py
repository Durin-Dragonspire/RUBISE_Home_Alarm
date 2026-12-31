from __future__ import annotations

import ast
import asyncio
import types
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class HistoryAppearanceSyncTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.api = (ROOT / "api.py").read_text(encoding="utf-8")
        cls.history_panel = (ROOT / "www/history/view.js").read_text(encoding="utf-8")
        cls.system_panel = (ROOT / "www/home_alarm/components/system.js").read_text(
            encoding="utf-8"
        )

    def test_backend_exposes_one_canonical_revisioned_appearance_contract(self):
        block = self.api.split("class AlarmHistoryAppearanceView", 1)[1].split(
            "class AlarmHistorySettingsView", 1
        )[0]
        self.assertIn('url = "/api/home_alarm/history/appearance"', block)
        self.assertIn('methods = ["GET", "POST"]', block)
        self.assertIn("_require_admin_session(request)", block)
        self.assertIn("base_revision", block)
        self.assertIn('"stale_config_revision"', block)
        self.assertIn('await _save_api_config(storage, "system")', block)
        self.assertIn('register(AlarmHistoryAppearanceView)', self.api)
        self.assertIn('for key in ("language", "clock_format")', block)
        self.assertNotIn('callApi("GET", "home_alarm/config")', self.history_panel)

    def test_history_dialog_reads_and_writes_canonical_settings(self):
        self.assertIn('callApi("GET", "home_alarm/history/appearance")', self.history_panel)
        self.assertIn('"POST",\n          "home_alarm/history/appearance"', self.history_panel)
        self.assertIn("appearance: patch", self.history_panel)
        self.assertIn("base_revision: this._historyAppearanceRevision", self.history_panel)
        self.assertIn("config_lock_authorization", self.history_panel)
        self.assertIn("this._adoptHistoryAppearance(response)", self.history_panel)

    def test_history_metadata_never_returns_full_configuration(self):
        node = next(n for n in ast.parse(self.api).body
                    if isinstance(n, ast.ClassDef) and n.name == "AlarmHistoryAppearanceView")
        method = next(n for n in node.body if isinstance(n, ast.AsyncFunctionDef) and n.name == "get")
        storage = types.SimpleNamespace(
            data={"ui": {"language": "pt-PT", "clock_format": "24h", "other_setting": "private"},
                  "users": [{"pin_hash": "private"}], "mqtt": {"password": "private"}},
            get_panel_sync_state=lambda: {"revision": 1})
        namespace = {"_get_storage": lambda hass: storage,
                     "_history_appearance_payload": lambda value: {"theme": "blue"},
                     "_no_cache_json": lambda value: value}
        exec(compile(ast.Module(body=[method], type_ignores=[]), "history_metadata", "exec"), namespace)
        result = asyncio.run(namespace["get"](None, types.SimpleNamespace(app={"hass": None})))
        self.assertEqual(result, {"appearance": {"theme": "blue"},
                                  "ui": {"language": "pt-PT", "clock_format": "24h"},
                                  "sync": {"revision": 1}})

    def test_browser_storage_is_cache_not_authority(self):
        load_block = self.history_panel.split("async _loadPanelLanguage", 1)[1].split(
            "// Fetch the poll baseline", 1
        )[0]
        self.assertIn("appearanceResult.status === \"fulfilled\"", load_block)
        self.assertIn("this._adoptHistoryAppearance(appearanceResult.value)", load_block)
        self.assertNotIn(
            "getSavedHistoryTheme() || config?.ui?.history?.theme",
            self.history_panel,
        )

    def test_both_panels_use_same_storage_keys_and_live_revision_event(self):
        for source in (self.history_panel, self.system_panel):
            self.assertIn("theme_ui_elements", source)
            self.assertIn("theme", source)
        self.assertIn('"home_alarm_config_changed"', self.history_panel)
        self.assertIn('domains.includes("system")', self.history_panel)
        self.assertIn('this._dispatch("ui", { history:', self.system_panel)


if __name__ == "__main__":
    unittest.main()
