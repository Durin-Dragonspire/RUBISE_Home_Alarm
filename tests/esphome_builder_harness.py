"""Load the ESPHome builder from api.py without importing Home Assistant.

The builder currently lives inside the HTTP API module.  These helpers execute
only its constants and pure generator functions, allowing generator regression
tests and ESPHome CLI fixtures to run in a lightweight development environment.
"""

from __future__ import annotations

import ast
import base64
import copy
import hashlib
import json
import logging
import math
import re
from pathlib import Path
from string import Template
from typing import Any
import unicodedata
import uuid

from fingerprint_component_release import (
    DEFAULT_FINGERPRINT_SECURITY_METHOD,
    FINGERPRINT_COMPONENT_GIT_URL,
    FINGERPRINT_COMPONENT_PROTOCOL_VERSION,
    FINGERPRINT_COMPONENT_RELEASE_COMMIT,
    FINGERPRINT_COMPONENT_RELEASE_TAG,
    FINGERPRINT_COMPONENT_VERSION,
    FINGERPRINT_FIRMWARE_PROTOCOL_VERSION,
    fingerprint_firmware_manifest,
    fingerprint_release_metadata,
    normalize_fingerprint_security_method,
    normalize_fingerprint_native_stage,
    uses_enhanced_fingerprint_component,
)


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API_PATH = ROOT / "api.py"
MANAGER_PATH = ROOT / "esphome_manager.py"


def _literal_assignment(path: Path, name: str):
    tree = ast.parse(path.read_text(encoding="utf-8"), filename=str(path))
    for node in tree.body:
        if isinstance(node, ast.Assign):
            if any(isinstance(target, ast.Name) and target.id == name for target in node.targets):
                return ast.literal_eval(node.value)
        if isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name) and node.target.id == name:
            return ast.literal_eval(node.value)
    raise AssertionError(f"Could not find literal assignment {name} in {path.name}")


def load_builder_namespace() -> dict[str, Any]:
    profiles = _literal_assignment(MANAGER_PATH, "_ROLE_SERVICE_PROFILES")

    def service_profile_for_role(role: str) -> dict[str, list[str]]:
        profile = profiles.get(role, {"outgoing": [], "incoming": []})
        return {
            "outgoing": list(profile.get("outgoing", [])),
            "incoming": list(profile.get("incoming", [])),
        }

    def normalize_external_platform_pin_policy(value: str | None) -> str:
        allowed = {"always_require_pin", "arm_without_pin", "no_pin_required"}
        normalized = str(value or "arm_without_pin").strip()
        return normalized if normalized in allowed else "arm_without_pin"

    def _deep_update(destination: dict, source: dict) -> None:
        for key, value in source.items():
            if isinstance(value, dict) and isinstance(destination.get(key), dict):
                _deep_update(destination[key], value)
            else:
                destination[key] = copy.deepcopy(value)

    namespace: dict[str, Any] = {
        "__builtins__": __builtins__,
        "base64": base64,
        "copy": copy,
        "hashlib": hashlib,
        "json": json,
        "logging": logging,
        "math": math,
        "re": re,
        "Template": Template,
        "Any": Any,
        "unicodedata": unicodedata,
        "uuid": uuid,
        "service_profile_for_role": service_profile_for_role,
        "DEFAULT_EXTERNAL_PLATFORM_PIN_POLICY": "arm_without_pin",
        "normalize_external_platform_pin_policy": normalize_external_platform_pin_policy,
        "_deep_update": _deep_update,
        "DEFAULT_FINGERPRINT_SECURITY_METHOD": DEFAULT_FINGERPRINT_SECURITY_METHOD,
        "FINGERPRINT_COMPONENT_GIT_URL": FINGERPRINT_COMPONENT_GIT_URL,
        "FINGERPRINT_COMPONENT_PROTOCOL_VERSION": FINGERPRINT_COMPONENT_PROTOCOL_VERSION,
        "FINGERPRINT_COMPONENT_RELEASE_COMMIT": FINGERPRINT_COMPONENT_RELEASE_COMMIT,
        "FINGERPRINT_COMPONENT_RELEASE_TAG": FINGERPRINT_COMPONENT_RELEASE_TAG,
        "FINGERPRINT_COMPONENT_VERSION": FINGERPRINT_COMPONENT_VERSION,
        "FINGERPRINT_FIRMWARE_PROTOCOL_VERSION": FINGERPRINT_FIRMWARE_PROTOCOL_VERSION,
        "fingerprint_release_metadata": fingerprint_release_metadata,
        "fingerprint_firmware_manifest": fingerprint_firmware_manifest,
        "normalize_fingerprint_security_method": normalize_fingerprint_security_method,
        "normalize_fingerprint_native_stage": normalize_fingerprint_native_stage,
        "uses_enhanced_fingerprint_component": uses_enhanced_fingerprint_component,
    }

    tree = ast.parse(API_PATH.read_text(encoding="utf-8"), filename=str(API_PATH))
    builder_end = next(
        node.lineno
        for node in tree.body
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
        and node.name == "_find_esphome_module"
    )
    selected = [
        node
        for node in tree.body
        if getattr(node, "lineno", 0) >= 3640
        and getattr(node, "end_lineno", 0) < builder_end
    ]
    module = ast.Module(body=selected, type_ignores=[])
    ast.fix_missing_locations(module)
    exec(compile(module, str(API_PATH), "exec"), namespace)
    return namespace


def valid_inline_credentials() -> dict[str, Any]:
    return {
        "credential_mode": "inline",
        "api_key_value": base64.b64encode(bytes(range(32))).decode("ascii"),
        "ota_password_value": "test-ota-password",
        "ap_open": True,
    }


def make_module(
    builder: dict[str, Any],
    module_type: str,
    label: str,
    *,
    config: dict[str, Any] | None = None,
    board: dict[str, Any] | None = None,
) -> dict[str, Any]:
    raw = {
        "id": f"test_{module_type}",
        "type": module_type,
        "label": label,
        "board": board
        or {
            "preset": "esp32dev",
            "manual_board": "",
            "framework": "arduino" if module_type in {"alarm_panel", "credential_reader", "state_checker"} else "esp-idf",
        },
        "config": {**valid_inline_credentials(), **(config or {})},
    }
    return builder["_normalize_esphome_module"](raw)
