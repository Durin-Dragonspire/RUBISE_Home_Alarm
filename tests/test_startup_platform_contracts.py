from __future__ import annotations

import ast
import asyncio
from pathlib import Path
import unittest

from tests.test_system_health_registry import HEALTH, _Hass


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class StartupPlatformContractTests(unittest.TestCase):
    def test_esphome_manager_imports_asyncio_used_by_constructor(self) -> None:
        tree = ast.parse((ROOT / "esphome_manager.py").read_text(encoding="utf-8"))
        imported = {
            alias.asname or alias.name.split(".", 1)[0]
            for node in tree.body
            if isinstance(node, ast.Import)
            for alias in node.names
        }
        self.assertIn("asyncio", imported)

    def test_system_health_exposes_home_assistant_platform_contract(self) -> None:
        captured = []

        class _Registration:
            def async_register_info(self, provider):
                captured.append(provider)

        hass = _Hass()
        HEALTH.async_register(hass, _Registration())
        self.assertEqual(captured, [HEALTH._async_home_assistant_system_health_info])

        info = asyncio.run(captured[0](hass))
        self.assertEqual(info["status"], "not_loaded")
        self.assertEqual(info["issues"], 0)


if __name__ == "__main__":
    unittest.main()
