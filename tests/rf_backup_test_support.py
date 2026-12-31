"""Execute production RF handlers without importing Home Assistant platforms.

Authorization/config-lock registration has separate integration contract tests;
these fixtures exercise handler logic, actual managed mirrors and Store shims.
"""
from __future__ import annotations

import ast
import copy
import importlib
import json
import logging
from functools import partial
from pathlib import Path
from types import SimpleNamespace


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def definitions(relative, names, namespace):
    tree = ast.parse((ROOT / relative).read_text(encoding="utf-8"))
    selected = [node for node in ast.walk(tree)
                if isinstance(node, (ast.ClassDef, ast.FunctionDef, ast.AsyncFunctionDef))
                and node.name in names]
    assert {node.name for node in selected} == set(names)
    future = ast.ImportFrom(module="__future__", names=[ast.alias(name="annotations")], level=0)
    module = ast.fix_missing_locations(ast.Module(body=[future, *selected], type_ignores=[]))
    exec(compile(module, str(ROOT / relative), "exec"), namespace)
    return namespace


class Request(dict):
    def __init__(self, payload=None, *, admin=True):
        super().__init__(hass_user=SimpleNamespace(id="test-admin", is_admin=admin))
        self.payload = payload

    async def json(self):
        return copy.deepcopy(self.payload)


class View:
    def json(self, payload, status_code=200, headers=None):
        # Mirrors HomeAssistantView.json(); a status= keyword raises TypeError there too.
        return SimpleNamespace(status=status_code, payload=json.loads(json.dumps(payload)))


def handlers(storage, pairing_manager):
    package = storage.__class__.__module__.rsplit(".", 1)[0] + ".rf_bridge"
    constants = importlib.import_module(package + ".const")
    schema = importlib.import_module(package + ".schema")
    namespace = {**vars(constants), **vars(schema), "deepcopy": copy.deepcopy,
                 "json": json, "Path": Path, "_LOGGER": logging.getLogger(__name__),
                 "HomeAssistantView": View, "ha_local_iso": lambda: "2026-10-09T12:00:00+00:00",
                 "_EXTERNAL_MANAGED_ORIGINS": {"rf_bridge", "rf_bridge_external"}}
    base_package = storage.__class__.__module__.rsplit(".", 1)[0]
    namespace["restore_configuration_snapshot"] = importlib.import_module(
        base_package + ".config_lock").restore_configuration_snapshot
    namespace["restore_mapping_in_place"] = importlib.import_module(
        base_package + ".storage_compat").restore_mapping_in_place
    definitions("rf_bridge/__init__.py", {
        "_RFBridgeStoreShim", "HomeAlarmRFBridgeManager", "_is_rubise_created_rf_bridge_entity_binding",
    }, namespace)
    manager = object.__new__(namespace["HomeAlarmRFBridgeManager"])
    manager.storage, manager.hass = storage, storage._hass
    manager.integrated_runtime = SimpleNamespace(pairing_manager=pairing_manager)
    store = namespace["_RFBridgeStoreShim"](storage)
    storage._hass.data = {constants.DOMAIN: {
        "data": storage.get_rf_bridge(), "store": store,
        "pairing_manager": pairing_manager, "rf_bridge_manager": manager,
    }}
    definitions("rf_bridge/views.py", {
        "_get_manager", "_domain_data", "_require_admin_session", "_request_json_object",
        "_capture_rf_mutation_state", "_restore_rf_mutation_state",
        "RFBridgeSensorExportView", "RFBridgeSensorImportValidateView", "RFBridgeSensorImportApplyView",
    }, namespace)
    namespace.update(data=storage.get_rf_bridge(), manager=manager, pairing_mgr=pairing_manager,
                     hass=storage._hass, partial=partial,
                     BACKUP_DIR=None, MAX_IMPORT_FILE_BYTES=5 * 1024 * 1024)
    definitions("rf_bridge/services.py", {
        "_resolve_backup_file", "_read_backup_text", "_sensor_ownership",
        "handle_import_sensors", "handle_export_sensors",
    }, namespace)

    async def save(emit_event):
        await store.async_save(emit_event=emit_event)

    namespace["_save"] = save
    namespace["_now_ts"] = lambda: "test"
    namespace["_sync_all_managed"] = lambda: [
        manager.sync_managed_sensor(sensor_id, sensor)
        for sensor_id, sensor in storage.get_rf_bridge()["paired_sensors"].items()]
    return namespace
