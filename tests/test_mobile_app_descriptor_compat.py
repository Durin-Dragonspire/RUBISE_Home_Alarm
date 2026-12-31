from __future__ import annotations

import ast
import re
import unittest
import unicodedata
from collections.abc import Mapping
from pathlib import Path
from types import MappingProxyType, SimpleNamespace


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = (ROOT / "notifications.py").read_text(encoding="utf-8")


def _load_descriptor_catalog():
    tree = ast.parse(SOURCE)
    wanted = {
        "_mobile_app_notify_service_slug",
        "_mobile_app_registration_descriptors",
    }
    nodes = [
        node
        for node in tree.body
        if isinstance(node, ast.FunctionDef) and node.name in wanted
    ]
    namespace = {
        "HomeAssistant": object,
        "Mapping": Mapping,
        "re": re,
        "unicodedata": unicodedata,
        "_notification_entity_registry": lambda _hass: {},
    }
    exec(
        compile(ast.Module(body=nodes, type_ignores=[]), str(ROOT / "notifications.py"), "exec"),
        namespace,
    )
    return namespace["_mobile_app_registration_descriptors"]


class _ConfigEntries:
    def __init__(self, entries):
        self._entries = entries

    def async_entries(self, domain):
        return list(self._entries) if domain == "mobile_app" else []


class MobileAppDescriptorCompatibilityTests(unittest.TestCase):
    def test_real_mapping_proxy_config_entry_is_discovered(self):
        entry = SimpleNamespace(
            entry_id="entry-rubise",
            title="RUBISE phone",
            data=MappingProxyType(
                {
                    "app_id": "io.rubisehomealarm.app",
                    "device_id": "installation-1",
                    "webhook_id": "webhook-1",
                    "device_name": "RUBISE phone",
                    "app_data": {"installation_id": "installation-1"},
                }
            ),
        )
        hass = SimpleNamespace(config_entries=_ConfigEntries([entry]))

        descriptors = _load_descriptor_catalog()(hass)

        self.assertEqual(1, len(descriptors))
        self.assertEqual("io.rubisehomealarm.app", descriptors[0]["app_id"])
        self.assertEqual("entry-rubise", descriptors[0]["config_entry_id"])
        self.assertEqual("installation-1", descriptors[0]["installation_id"])
        self.assertEqual("webhook-1", descriptors[0]["webhook_id"])

    def test_app_supplied_installation_id_wins_over_ha_device_id(self):
        entry = SimpleNamespace(
            entry_id="entry-rubise",
            title="RUBISE phone",
            data=MappingProxyType(
                {
                    "app_id": "io.rubisehomealarm.app",
                    "device_id": "ha-device-registry-id",
                    "webhook_id": "webhook-1",
                    "device_name": "RUBISE phone",
                    "app_data": {"installation_id": "flutter-install"},
                }
            ),
        )
        hass = SimpleNamespace(config_entries=_ConfigEntries([entry]))

        descriptors = _load_descriptor_catalog()(hass)

        self.assertEqual(1, len(descriptors))
        self.assertEqual("flutter-install", descriptors[0]["installation_id"])
        self.assertEqual("webhook-1", descriptors[0]["webhook_id"])


if __name__ == "__main__":
    unittest.main()
