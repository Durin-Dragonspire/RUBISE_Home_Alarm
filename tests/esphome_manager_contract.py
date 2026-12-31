"""The ESPHome Manager's real contract constants, for tests that load single methods.

Tests that copy methods out of ``esphome_manager.py`` need the module-level names
those methods read. Taking them from the source keeps a test from passing against
a domain or version the integration no longer uses.
"""

from __future__ import annotations

import ast
import re
from pathlib import Path
from typing import Any


_SOURCE = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "esphome_manager.py"
_ASSIGNMENTS = {
    "INCOMING_ACTION_DOMAIN",
    "RELAY_PROJECT_NAME",
    "FIRMWARE_PROJECT_NAMES",
    "FIRMWARE_MINIMUM_VERSIONS",
    "FIRMWARE_ISSUE_PREFIX",
    "_FIRMWARE_VERSION_RE",
    "_REGISTRY_FIRMWARE_RE",
}
_FUNCTIONS = {"firmware_status", "_action_direction"}


def manager_contract() -> dict[str, Any]:
    tree = ast.parse(_SOURCE.read_text(encoding="utf-8"), filename=str(_SOURCE))
    nodes = [
        node
        for node in tree.body
        if (
            isinstance(node, ast.Assign)
            and any(getattr(target, "id", None) in _ASSIGNMENTS for target in node.targets)
        )
        or (isinstance(node, ast.FunctionDef) and node.name in _FUNCTIONS)
    ]
    namespace: dict[str, Any] = {
        "Any": Any, "re": re, "DOMAIN": "home_alarm", "ESPHOME_DOMAIN": "esphome",
    }
    exec(compile(ast.Module(body=nodes, type_ignores=[]), str(_SOURCE), "exec"), namespace)
    namespace.pop("__builtins__")
    missing = (_ASSIGNMENTS | _FUNCTIONS) - set(namespace)
    assert not missing, f"esphome_manager.py no longer defines {sorted(missing)}"
    return namespace
