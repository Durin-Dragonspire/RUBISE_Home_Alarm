"""Keep every panel-tab registry and its public documentation in sync."""

from __future__ import annotations

import ast
import re
import unittest
from pathlib import Path
from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PANEL = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
SYSTEM = (ROOT / "www/home_alarm/components/system.js").read_text(encoding="utf-8")
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")


def _frontend_ids(source: str, declaration: str) -> list[str]:
    start = source.index(declaration)
    end = source.index("];", start)
    return re.findall(r'\{\s*id:\s*"([a-z0-9_]+)"', source[start:end])


def _backend_ids() -> set[str]:
    tree = ast.parse(API_SOURCE)
    for node in tree.body:
        if (
            isinstance(node, ast.Assign)
            and any(isinstance(target, ast.Name) and target.id == "PANEL_TAB_IDS" for target in node.targets)
            and isinstance(node.value, ast.Set)
        ):
            return {
                item.value
                for item in node.value.elts
                if isinstance(item, ast.Constant) and isinstance(item.value, str)
            }
    raise AssertionError("PANEL_TAB_IDS not found")


class PanelTabRegistryParityTests(unittest.TestCase):
    def test_header_system_settings_and_backend_use_identical_tabs(self):
        header = _frontend_ids(PANEL, "const TABS = [")
        system = _frontend_ids(SYSTEM, "const PANEL_TABS = [")
        backend = _backend_ids()
        self.assertEqual(system, header)
        self.assertEqual(backend, set(header))
        self.assertIn("credential_manager", backend)
        self.assertIn("sos", backend)

    def test_api_reference_lists_every_tab_id(self):
        api_doc = private("docs/developer/api.md").read_text(encoding="utf-8")
        for tab_id in _backend_ids():
            self.assertIn(f"`{tab_id}`", api_doc)


if __name__ == "__main__":
    unittest.main()
