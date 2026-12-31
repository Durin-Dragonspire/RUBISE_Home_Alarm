"""Regression coverage for stale ESPHome entries and recycled DHCP hosts."""

from __future__ import annotations

import ast
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MANAGER = ROOT / "esphome_manager.py"
UI = ROOT / "www" / "home_alarm" / "components" / "esphome_manager.js"


class _State:
    value = "setup_retry"


class _Entry:
    entry_id = "entry_old"
    unique_id = "AA:BB:CC:DD:EE:FF"
    title = "Legacy alarm"
    state = _State()
    data = {"device_name": "alarm-main", "host": "192.0.2.134"}


class ESPHomeStaleAddressIdentityTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        tree = ast.parse(MANAGER.read_text(encoding="utf-8"), filename=str(MANAGER))
        nodes = [
            node for node in tree.body
            if isinstance(node, ast.FunctionDef)
            and node.name in {"_slugify_node_name", "_esphome_config_entry_identity"}
        ]
        namespace = {"Any": object, "unicodedata": __import__("unicodedata"), "re": __import__("re")}
        exec(compile(ast.Module(body=nodes, type_ignores=[]), str(MANAGER), "exec"), namespace)
        cls.identity = staticmethod(namespace["_esphome_config_entry_identity"])

    def test_config_entry_node_is_canonical_and_host_is_diagnostic_only(self) -> None:
        identity = self.identity(_Entry())
        self.assertEqual(identity["node_name"], "alarm_main")
        self.assertEqual(identity["host"], "192.0.2.134")
        self.assertEqual(identity["state"], "setup_retry")

    def test_discovery_never_uses_host_as_management_identity(self) -> None:
        source = MANAGER.read_text(encoding="utf-8")
        discovery = source.split("async def async_discover_esphome_devices", 1)[1].split("class ESPHomeManager", 1)[0]
        self.assertIn("resolved_device_ids.intersection", discovery)
        self.assertIn('"address_conflict"', discovery)
        self.assertNotIn('already_managed = identity["host"]', discovery)

    def test_ui_blocks_adoption_until_ha_conflict_is_resolved(self) -> None:
        source = UI.read_text(encoding="utf-8")
        translations = (ROOT / "www" / "home_alarm" / "i18n" / "en.js").read_text(
            encoding="utf-8"
        )
        self.assertIn("already || adoptionBlocked", source)
        self.assertIn('t("esphome.manager.modern.discovery.resolveFirst")', source)
        self.assertIn('t("esphome.manager.modern.discovery.conflictHelp")', source)
        self.assertIn("Resolve in HA first", translations)
        self.assertIn("RUBISE will not relink it automatically", translations)


if __name__ == "__main__":
    unittest.main()
