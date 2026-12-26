"""Capability-aware notification target adapters.

The notification engine resolves routing, templates, language, and delivery
behavior before this module is called. Adapters only translate that canonical
result into a transport-specific Home Assistant call.
"""

from __future__ import annotations

import asyncio
import copy
import hashlib
import json
import re
import time
from collections import OrderedDict
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from typing import Any

try:
    from .external_event_contract import validate_custom_output_event_type
except ImportError:  # pragma: no cover - direct local-module test imports
    from external_event_contract import validate_custom_output_event_type  # type: ignore


CAPABILITY_SUPPORTED = "supported"
CAPABILITY_UNSUPPORTED = "unsupported"
CAPABILITY_BEST_EFFORT = "best_effort"
CAPABILITY_UNKNOWN = "unknown"

TARGET_MOBILE_APP = "mobile_app"
TARGET_RUBISE_NATIVE_APP = "rubise_native_app"
RUBISE_NATIVE_APP_ID = "eu.rubise.homealarm"
# Earlier app IDs, including the SPIKE Home Alarm app from before the RUBISE
# rebrand, so their registrations are listed (and can be removed) as native apps.
RUBISE_NATIVE_LEGACY_APP_IDS = frozenset({
    "com.rubisehomealarm.mobile",
    "io.rubisehomealarm.app",
    "com.spikehomealarm.mobile",
    "io.spikehomealarm.app",
})
RUBISE_NATIVE_APP_IDS = frozenset({RUBISE_NATIVE_APP_ID, *RUBISE_NATIVE_LEGACY_APP_IDS})
# Registrations that can still be set up as a phone: the store app and the RUBISE
# app as it was installed before it moved to its store ID.
RUBISE_NATIVE_ACTIVE_APP_IDS = frozenset({RUBISE_NATIVE_APP_ID, "com.rubisehomealarm.mobile"})
TARGET_HTML5_PUSH = "html5_push"
TARGET_NOTIFY_ENTITY = "notify_entity"
TARGET_LEGACY_NOTIFY = "legacy_notify_service"
TARGET_EVENT_OUTPUT = "event_output"


def is_rubise_native_app_id(value: object) -> bool:
    """Accept the canonical app ID plus installed pre-+11 registrations."""
    return str(value or "").strip() in RUBISE_NATIVE_APP_IDS


def notify_entity_state_is_targetable(state: object | None) -> bool:
    """Return whether a loaded HA notify entity may accept an action.

    Home Assistant notify entities use ``unknown`` until their first
    successful notification records a last-notified timestamp. Treating
    that initial state as unavailable creates a deadlock: the first send is
    skipped, so the entity can never leave ``unknown``.
    """
    if state is None:
        return False
    return str(getattr(state, "state", "") or "").strip().lower() != "unavailable"


TARGET_TYPE_ALIASES = {
    "notify_service": TARGET_LEGACY_NOTIFY,
    "custom_event": TARGET_EVENT_OUTPUT,
}

LEGACY_PAYLOAD_PROFILES = {
    "basic_message",
    "title_message",
    "mobile_app_compatibility",
    "custom_data",
}

EVENT_OUTPUT_MODES = {"routed_target", "notification_mirror"}
EVENT_OUTPUT_PRESETS = {
    "legacy",
    "compact",
    "standard",
    "full_safe",
    "custom_fields",
    "custom_payload",
}

_SAFE_CONTEXT_KEYS = {
    "alarm_state",
    "mode",
    "mode_label",
    "sensor_id",
    "sensor_name",
    "zone_id",
    "zone_name",
    "incident_id",
    "sos_incident_id",
    "profile_id",
    "profile_name",
    "rule_id",
    "rule_name",
    "reason",
    "result",
    "source",
    "test",
    "cloud_test_mode",
}
_SECRET_KEY_RE = re.compile(
    r"(?:pin|code|token|secret|password|credential|latitude|longitude|webhook)",
    re.IGNORECASE,
)
_PLACEHOLDER_RE = re.compile(r"\{([a-zA-Z0-9_.-]+)\}")
_EVENT_TYPE_RE = re.compile(r"^[a-z][a-z0-9_]{0,127}$")


def normalize_target_type(value: Any, *, device_id: str = "", service: str = "") -> str:
    """Return the canonical target type while accepting legacy values."""
    target_type = str(value or "").strip().lower()
    target_type = TARGET_TYPE_ALIASES.get(target_type, target_type)
    service_id = str(service or device_id or "").removeprefix("notify.")
    if target_type in {
        TARGET_MOBILE_APP,
        TARGET_RUBISE_NATIVE_APP,
        TARGET_HTML5_PUSH,
        TARGET_NOTIFY_ENTITY,
        TARGET_LEGACY_NOTIFY,
        TARGET_EVENT_OUTPUT,
    }:
        return target_type
    if service_id.startswith("mobile_app_"):
        return TARGET_MOBILE_APP
    return TARGET_LEGACY_NOTIFY


def target_capabilities(target_type: str) -> dict[str, str]:
    """Describe supported behavior without pretending all transports are mobile."""
    normalized = normalize_target_type(target_type)
    common = {
        "message": CAPABILITY_SUPPORTED,
        "title": CAPABILITY_SUPPORTED,
        "subtitle": CAPABILITY_UNSUPPORTED,
        "sound": CAPABILITY_UNSUPPORTED,
        "vibration": CAPABILITY_UNSUPPORTED,
        "silent": CAPABILITY_UNKNOWN,
        "critical": CAPABILITY_UNSUPPORTED,
        "volume_override": CAPABILITY_UNSUPPORTED,
        "custom_data": CAPABILITY_UNSUPPORTED,
        "image": CAPABILITY_UNSUPPORTED,
        "icon": CAPABILITY_UNSUPPORTED,
        "badge": CAPABILITY_UNSUPPORTED,
        "replacement_tag": CAPABILITY_UNSUPPORTED,
        "action_buttons": CAPABILITY_UNSUPPORTED,
        "action_callbacks": CAPABILITY_UNSUPPORTED,
        "received_callback": CAPABILITY_UNSUPPORTED,
        "clicked_callback": CAPABILITY_UNSUPPORTED,
        "closed_callback": CAPABILITY_UNSUPPORTED,
        "manual_confirmation": CAPABILITY_UNSUPPORTED,
    }
    if normalized in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}:
        return {
            **common,
            "subtitle": CAPABILITY_SUPPORTED,
            "sound": CAPABILITY_SUPPORTED,
            "vibration": CAPABILITY_SUPPORTED,
            "silent": CAPABILITY_SUPPORTED,
            "critical": CAPABILITY_SUPPORTED,
            "volume_override": CAPABILITY_SUPPORTED,
            "custom_data": CAPABILITY_SUPPORTED,
            "image": CAPABILITY_SUPPORTED,
            "icon": CAPABILITY_SUPPORTED,
            "badge": CAPABILITY_SUPPORTED,
            "replacement_tag": CAPABILITY_SUPPORTED,
            "action_buttons": CAPABILITY_SUPPORTED,
            "action_callbacks": CAPABILITY_SUPPORTED,
            "received_callback": CAPABILITY_BEST_EFFORT,
            "closed_callback": CAPABILITY_BEST_EFFORT,
            "manual_confirmation": CAPABILITY_SUPPORTED,
        }
    if normalized == TARGET_HTML5_PUSH:
        return {
            **common,
            "silent": CAPABILITY_BEST_EFFORT,
            "custom_data": CAPABILITY_SUPPORTED,
            "image": CAPABILITY_BEST_EFFORT,
            "icon": CAPABILITY_BEST_EFFORT,
            "badge": CAPABILITY_BEST_EFFORT,
            "replacement_tag": CAPABILITY_SUPPORTED,
            "action_buttons": CAPABILITY_BEST_EFFORT,
            "action_callbacks": CAPABILITY_BEST_EFFORT,
            "received_callback": CAPABILITY_BEST_EFFORT,
            "clicked_callback": CAPABILITY_BEST_EFFORT,
            "closed_callback": CAPABILITY_BEST_EFFORT,
        }
    if normalized == TARGET_NOTIFY_ENTITY:
        return common
    if normalized == TARGET_EVENT_OUTPUT:
        return {
            **common,
            "title": CAPABILITY_SUPPORTED,
            "custom_data": CAPABILITY_SUPPORTED,
            "action_buttons": CAPABILITY_BEST_EFFORT,
        }
    return {
        **common,
        "title": CAPABILITY_BEST_EFFORT,
        "custom_data": CAPABILITY_UNKNOWN,
        "action_buttons": CAPABILITY_UNKNOWN,
        "manual_confirmation": CAPABILITY_BEST_EFFORT,
    }


def ensure_target_schema(device_id: str, target: dict) -> bool:
    """Backfill target metadata using an idempotent migration."""
    changed = False
    old_type = target.get("target_type") or target.get("type")
    canonical = normalize_target_type(
        old_type,
        device_id=device_id,
        service=str(target.get("service") or ""),
    )
    if target.get("target_type") != canonical:
        target["target_type"] = canonical
        changed = True
    if old_type in TARGET_TYPE_ALIASES and target.get("legacy_target_type") != old_type:
        target["legacy_target_type"] = old_type
        changed = True
    capabilities = target_capabilities(canonical)
    if target.get("capabilities") != capabilities:
        target["capabilities"] = capabilities
        changed = True
    if canonical == TARGET_LEGACY_NOTIFY:
        profile = str(target.get("payload_profile") or "title_message")
        if profile not in LEGACY_PAYLOAD_PROFILES:
            profile = "title_message"
        if target.get("payload_profile") != profile:
            target["payload_profile"] = profile
            changed = True
        if not isinstance(target.get("custom_data"), dict):
            target["custom_data"] = {}
            changed = True
    elif canonical in {TARGET_NOTIFY_ENTITY, TARGET_HTML5_PUSH}:
        entity_id = str(target.get("entity_id") or "")
        if not entity_id and str(device_id).startswith("notify."):
            target["entity_id"] = device_id
            changed = True
    elif canonical == TARGET_EVENT_OUTPUT:
        mode = str(target.get("event_output_mode") or "routed_target")
        if mode not in EVENT_OUTPUT_MODES:
            mode = "routed_target"
        preset = str(
            target.get("payload_preset")
            or ("legacy" if old_type == "custom_event" else "standard")
        )
        if preset not in EVENT_OUTPUT_PRESETS:
            preset = "standard"
        defaults = {
            "event_output_mode": mode,
            "payload_preset": preset,
            "mirror_categories": [],
            "mirror_event_types": [],
            "custom_fields": [],
            "custom_payload": {},
        }
        for key, value in defaults.items():
            if key not in target or (
                key == "custom_payload" and not isinstance(target.get(key), dict)
            ):
                target[key] = copy.deepcopy(value)
                changed = True
    return changed



RUBISE_NATIVE_LINK_FIELDS = frozenset(
    {
        "rubise_mobile_device_id",
        "rubise_profile_id",
        "rubise_installation_id",
        "rubise_mobile_status",
        "rubise_assigned_user_id",
        "rubise_usage_profile",
        "mobile_app_device_id",
        "mobile_app_webhook_id",
        "push_registration_linked",
        "rubise_link_verified",
        "mobile_app_app_id",
        "mobile_app_config_entry_id",
    }
)


def _native_link_aliases(target_id: str, target: dict) -> set[str]:
    values = {
        target_id,
        target.get("service"),
        target.get("device_id"),
        target.get("webhook_id"),
        target.get("mobile_app_device_id"),
        target.get("mobile_app_webhook_id"),
        target.get("rubise_installation_id"),
    }
    return {str(value).strip() for value in values if str(value or "").strip()}


def rubise_native_transport_index(registrations: list[dict] | None) -> dict[str, set[str]]:
    """Return notify identities owned by live RUBISE Home Assistant registrations."""
    services: set[str] = set()
    entities: set[str] = set()
    entry_ids: set[str] = set()
    identities: set[str] = set()
    for registration in registrations if isinstance(registrations, list) else []:
        if (
            not isinstance(registration, dict)
            or not is_rubise_native_app_id(registration.get("app_id"))
        ):
            continue
        entry_id = str(registration.get("config_entry_id") or "").strip()
        installation_id = str(registration.get("installation_id") or "").strip()
        webhook_id = str(registration.get("webhook_id") or "").strip()
        if entry_id:
            entry_ids.add(entry_id)
        if installation_id and webhook_id:
            identities.add(f"{installation_id}:{webhook_id}")
        for value in registration.get("notify_services", []):
            service = str(value or "").removeprefix("notify.").strip()
            if service and service != "mobile_app":
                services.add(service)
        for value in registration.get("notify_entities", []):
            entity_id = str(value or "").strip()
            if entity_id.startswith("notify."):
                entities.add(entity_id)
    return {
        "services": services,
        "entities": entities,
        "entry_ids": entry_ids,
        "identities": identities,
    }


def is_synthesized_rubise_app_target(target_id: str, target: dict | None) -> bool:
    record = target if isinstance(target, dict) else {}
    return (
        str(target_id or "").startswith("rubise_app_")
        or str(record.get("source") or "").strip() == "rubise_registration"
    )


def match_rubise_native_registration(
    record: dict | None,
    registrations: list[dict] | None,
) -> dict | None:
    """Return the unique live RUBISE ``mobile_app`` entry for a stored device.

    Home Assistant may replace ``ConfigEntry.data["device_id"]`` with its own
    device-registry id. The webhook is the exact registration identity; the
    app-supplied installation id is preferred when both still match.
    """
    if not isinstance(record, dict):
        return None
    installation_id = str(record.get("installation_id") or "").strip()
    webhook_id = str(
        record.get("ha_registration_id") or record.get("mobile_app_webhook_id") or ""
    ).strip()
    rubise = [
        item
        for item in (registrations if isinstance(registrations, list) else [])
        if isinstance(item, dict)
        and is_rubise_native_app_id(item.get("app_id"))
        and (
            str(item.get("webhook_id") or "").strip()
            or str(item.get("installation_id") or "").strip()
            or str(item.get("config_entry_id") or "").strip()
        )
    ]
    if not rubise:
        return None
    if installation_id and webhook_id:
        exact = [
            item
            for item in rubise
            if str(item.get("installation_id") or "").strip() == installation_id
            and str(item.get("webhook_id") or "").strip() == webhook_id
        ]
        if len(exact) == 1:
            return exact[0]
    if webhook_id:
        by_webhook = [
            item
            for item in rubise
            if str(item.get("webhook_id") or "").strip() == webhook_id
        ]
        if len(by_webhook) == 1:
            return by_webhook[0]
    if installation_id:
        by_install = [
            item
            for item in rubise
            if str(item.get("installation_id") or "").strip() == installation_id
        ]
        if len(by_install) == 1:
            return by_install[0]
    return None


def notification_target_matches_rubise_transport(
    target_id: str,
    target: dict | None,
    index: dict[str, set[str]] | None,
) -> bool:
    """Return whether a notify target is the HA transport for a RUBISE app."""
    record = target if isinstance(target, dict) else {}
    catalog = index if isinstance(index, dict) else {}
    service = str(record.get("service") or target_id).removeprefix("notify.").strip()
    entity_id = str(record.get("entity_id") or "").strip()
    entry_id = str(record.get("mobile_app_config_entry_id") or "").strip()
    identity = ":".join(
        value
        for value in (
            str(record.get("mobile_app_device_id") or record.get("rubise_installation_id") or "").strip(),
            str(record.get("mobile_app_webhook_id") or "").strip(),
        )
        if value
    )
    return bool(
        is_synthesized_rubise_app_target(str(target_id), record)
        or is_rubise_native_app_id(record.get("mobile_app_app_id"))
        or service in catalog.get("services", set())
        or entity_id in catalog.get("entities", set())
        or entry_id in catalog.get("entry_ids", set())
        or identity in catalog.get("identities", set())
    )


def demote_unverified_rubise_native_target(target: dict) -> bool:
    """Restore an official Companion target that was wrongly labeled RUBISE App."""
    if not isinstance(target, dict):
        return False
    before = copy.deepcopy(target)
    for field in RUBISE_NATIVE_LINK_FIELDS:
        target.pop(field, None)
    target["target_type"] = TARGET_MOBILE_APP
    target["capabilities"] = target_capabilities(TARGET_MOBILE_APP)
    reason = str(target.get("availability_reason") or "")
    if reason.startswith("rubise_"):
        target.pop("availability_reason", None)
    return target != before


def synthesize_rubise_native_app_targets(
    devices: dict,
    mobile_devices: dict,
    registrations: list[dict],
    *,
    generic_service_available: bool,
) -> int:
    """Create one exact setup target for each live RUBISE registration.

    Home Assistant does not guarantee a per-registration notify entity or a
    unique name-derived service. The mobile_app config entry is the authority;
    delivery later uses notify.mobile_app with its exact webhook ID.
    """
    if not isinstance(devices, dict) or not isinstance(mobile_devices, dict):
        return 0

    changed = 0
    for mobile_device_id, record in sorted(mobile_devices.items()):
        if (
            not isinstance(record, dict)
            or str(record.get("status") or "pending").strip() == "revoked"
        ):
            continue
        registration = match_rubise_native_registration(record, registrations)
        if registration is None:
            continue
        config_entry_id = str(registration.get("config_entry_id") or "").strip()
        webhook_id = str(registration.get("webhook_id") or "").strip()
        if not config_entry_id or not webhook_id:
            continue
        installation_id = str(record.get("installation_id") or "").strip()
        existing_id = next(
            (
                str(target_id)
                for target_id, target in devices.items()
                if isinstance(target, dict)
                and (not isinstance(record.get("reenrollment"), dict)
                     or str(target_id) == str(record.get("native_target_id") or ""))
                and is_rubise_native_app_id(target.get("mobile_app_app_id"))
                and str(target.get("mobile_app_config_entry_id") or "").strip()
                == config_entry_id
                and str(target.get("mobile_app_webhook_id") or "").strip()
                == webhook_id
            ),
            "",
        )
        safe_device_id = re.sub(
            r"[^a-zA-Z0-9_-]", "_", str(mobile_device_id)
        )[:128]
        if not safe_device_id:
            continue
        target_id = existing_id or f"rubise_app_{safe_device_id}"
        target = devices.get(target_id)
        if (isinstance(record.get("reenrollment"), dict) and isinstance(target, dict)
                and target.get("lifecycle_state") == "excluded"):
            # Explicit exclusion of the new target remains authoritative too.
            continue
        created = not isinstance(target, dict)
        if created:
            target = {}
            devices[target_id] = target
        before = copy.deepcopy(target)
        registered_service = str(
            registration.get("registered_notify_service") or ""
        ).removeprefix("notify.").strip()
        if str(target.get("lifecycle_state") or "active").strip().lower() == "excluded":
            target["lifecycle_state"] = "active"
            target["enabled"] = False
            target["excluded_at"] = None
            target["exclusion_reason"] = None
            target.pop("exclusion_recovery", None)
        target.update(
            {
                "name": str(
                    record.get("admin_alias")
                    or record.get("device_name")
                    or target.get("name")
                    or "RUBISE App"
                )[:120],
                "available": bool(generic_service_available),
                "lifecycle_state": str(target.get("lifecycle_state") or "active"),
                "target_type": TARGET_RUBISE_NATIVE_APP,
                "service": registered_service or "mobile_app",
                "source": "rubise_registration",
                "auto_discovered": True,
                "mobile_app_app_id": str(registration.get("app_id") or RUBISE_NATIVE_APP_ID),
                "mobile_app_config_entry_id": config_entry_id,
                "mobile_app_device_id": installation_id,
                "mobile_app_webhook_id": webhook_id,
                "rubise_mobile_device_id": str(mobile_device_id),
                "capabilities": target_capabilities(TARGET_RUBISE_NATIVE_APP),
            }
        )
        target["available"] = bool(
            registered_service or generic_service_available
        )
        # The RUBISE registration states its own platform; notify-service name
        # heuristics cannot (the service is named after the device).
        platform = str(record.get("platform") or "").strip().lower()
        if platform in {"android", "ios"}:
            target["rubise_platform"] = platform
        else:
            target.pop("rubise_platform", None)
        push_status = record.get("push_status")
        if isinstance(push_status, dict):
            action_authorization = str(
                push_status.get("action_authorization") or "always_authenticate"
            ).strip()
            if action_authorization in {
                "unlocked_device_fast",
                "always_authenticate",
                "status_only",
            }:
                target["notification_action_authorization"] = action_authorization
            if isinstance(push_status.get("device_secure"), bool):
                target["rubise_device_secure"] = push_status["device_secure"]
            else:
                target.pop("rubise_device_secure", None)
        if "enabled" not in target:
            target["enabled"] = False
        if created:
            target["enabled"] = False
            target["settings"] = {
                **(target.get("settings") if isinstance(target.get("settings"), dict) else {}),
                "language_schema_version": 2,
                "language_mode": "follow_app",
                "observed_device_locale": "en",
                "resolved_language": "en",
                "language": "en",
            }
            # This target has not yet been through the administrator setup
            # flow.  The UI uses this marker to default alerts on without
            # overriding an explicit disabled choice on an existing target.
            target["delivery_preference_configured"] = False
            target["lifecycle_state"] = "active"
        linked = record.get("native_target_id") != target_id
        if linked:
            record["native_target_id"] = target_id
        if created or linked or target != before:
            changed += 1
    return changed

def reconcile_rubise_native_app_targets(
    devices: dict,
    mobile_devices: dict,
    registrations: list[dict],
) -> int:
    """Classify only exact RUBISE mobile_app registrations as native targets.

    Companion and RUBISE may coexist on the same phone, but they are distinct
    Home Assistant registrations and notify services. A service is eligible
    only when its registration has RUBISE's exact app id and the installation
    and webhook identity match the RUBISE mobile-device record.
    """
    if not isinstance(devices, dict) or not isinstance(mobile_devices, dict):
        return 0

    registration_services: dict[tuple[str, str], set[str]] = {}
    registration_entities: dict[tuple[str, str], set[str]] = {}
    registration_entries: dict[tuple[str, str], list[dict]] = {}
    for registration in registrations if isinstance(registrations, list) else []:
        if not isinstance(registration, dict):
            continue
        if not is_rubise_native_app_id(registration.get("app_id")):
            continue
        installation_id = str(registration.get("installation_id") or "").strip()
        webhook_id = str(registration.get("webhook_id") or "").strip()
        services = {
            str(value).removeprefix("notify.").strip()
            for value in registration.get("notify_services", [])
            if str(value or "").strip()
        }
        entities = {
            str(value).strip()
            for value in registration.get("notify_entities", [])
            if str(value or "").strip().startswith("notify.")
        }
        if installation_id and webhook_id and (services or entities or str(registration.get("config_entry_id") or "").strip()):
            identity = (installation_id, webhook_id)
            registration_services.setdefault(identity, set()).update(services)
            registration_entities.setdefault(identity, set()).update(entities)
            registration_entries.setdefault(identity, []).append(registration)

    proposals: dict[str, list[tuple[str, dict, dict]]] = {}
    for mobile_device_id, record in sorted(mobile_devices.items()):
        if (
            not isinstance(record, dict)
            or str(record.get("status") or "pending").strip() == "revoked"
        ):
            continue
        matched = match_rubise_native_registration(record, registrations)
        if matched is None:
            continue
        installation_id = str(
            matched.get("installation_id") or record.get("installation_id") or ""
        ).strip()
        webhook_id = str(
            matched.get("webhook_id") or record.get("ha_registration_id") or ""
        ).strip()
        if not webhook_id:
            continue
        registration_identity = (
            str(matched.get("installation_id") or "").strip(),
            webhook_id,
        )
        expected_services = registration_services.get(registration_identity, set())
        expected_entities = registration_entities.get(registration_identity, set())
        # A stored RUBISE mobile record is not delivery evidence. Promotion
        # requires the exact live mobile_app config entry; otherwise an
        # official Companion registration could be reused accidentally.
        if not expected_services and not expected_entities and not registration_entries.get(registration_identity):
            continue

        linked_candidates: list[str] = []
        identity_candidates: list[str] = []
        entity_candidates: list[str] = []
        service_candidates: list[str] = []
        expected_entry_ids = {
            str(item.get("config_entry_id") or "").strip()
            for item in registration_entries.get(registration_identity, [])
            if str(item.get("config_entry_id") or "").strip()
        }
        for target_id, target in devices.items():
            if not isinstance(target, dict):
                continue
            target_type = normalize_target_type(
                target.get("target_type"),
                device_id=str(target_id),
                service=str(target.get("service") or ""),
            )
            if target_type not in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}:
                continue
            if str(target.get("lifecycle_state") or "active").strip().lower() == "excluded":
                continue
            linked_device = str(target.get("rubise_mobile_device_id") or "").strip()
            if linked_device and linked_device != str(mobile_device_id):
                continue
            target_service = str(target.get("service") or target_id).removeprefix(
                "notify."
            ).strip()
            target_entity = str(target.get("entity_id") or "").strip()
            target_entry_id = str(
                target.get("mobile_app_config_entry_id") or ""
            ).strip()
            exact_identity = (
                bool(target_entry_id)
                and target_entry_id in expected_entry_ids
                and str(target.get("mobile_app_webhook_id") or "").strip()
                == webhook_id
            )
            exact_entity = target_entity in expected_entities and (
                not expected_entry_ids
                or not target_entry_id
                or target_entry_id in expected_entry_ids
            )
            exact_service = target_service in expected_services
            if not exact_identity and not exact_entity and not exact_service:
                continue
            if linked_device == str(mobile_device_id):
                linked_candidates.append(str(target_id))
            elif exact_identity:
                identity_candidates.append(str(target_id))
            elif exact_entity:
                entity_candidates.append(str(target_id))
            else:
                service_candidates.append(str(target_id))

        candidates = list(dict.fromkeys(linked_candidates))
        if not candidates:
            candidates = list(dict.fromkeys(identity_candidates))
        if not candidates:
            candidates = list(dict.fromkeys(entity_candidates))
        if not candidates:
            candidates = list(dict.fromkeys(service_candidates))
        if len(candidates) == 1:
            proposals.setdefault(candidates[0], []).append(
                (str(mobile_device_id), record, matched)
            )

    changed = 0
    linked_ids: set[str] = set()
    for target_id, matches in proposals.items():
        if len(matches) != 1:
            continue
        mobile_device_id, record, matched_registration = matches[0]
        target = devices.get(target_id)
        if not isinstance(target, dict):
            continue
        before_target = copy.deepcopy(target)
        before_record = copy.deepcopy(record)
        status = str(record.get("status") or "pending").strip()
        assigned_user_id = record.get("assigned_user_id")
        target.update(
            {
                "target_type": TARGET_RUBISE_NATIVE_APP,
                "rubise_mobile_device_id": mobile_device_id,
                "rubise_profile_id": str(record.get("profile_id") or ""),
                "rubise_installation_id": str(record.get("installation_id") or ""),
                "rubise_mobile_status": status,
                "rubise_assigned_user_id": assigned_user_id,
                "rubise_usage_profile": str(record.get("usage_profile") or "personal"),
                "mobile_app_device_id": str(record.get("installation_id") or ""),
                "mobile_app_webhook_id": str(
                    matched_registration.get("webhook_id") or record.get("ha_registration_id") or ""
                ),
                "mobile_app_app_id": str(
                    matched_registration.get("app_id") or RUBISE_NATIVE_APP_ID
                ),
                "mobile_app_config_entry_id": str(
                    matched_registration.get("config_entry_id") or ""
                ),
                "push_registration_linked": bool(
                    isinstance(record.get("push_status"), dict)
                    and record["push_status"].get("cloud_registration") is True
                ),
                "rubise_link_verified": True,
                "capabilities": target_capabilities(TARGET_RUBISE_NATIVE_APP),
            }
        )
        registered_service = str(
            matched_registration.get("registered_notify_service") or ""
        ).removeprefix("notify.").strip()
        if registered_service:
            target["service"] = registered_service
            target["available"] = True
        push_status = record.get("push_status")
        action_authorization = (
            str(push_status.get("action_authorization") or "always_authenticate").strip()
            if isinstance(push_status, dict)
            else "always_authenticate"
        )
        if action_authorization in {
            "unlocked_device_fast",
            "always_authenticate",
            "status_only",
        }:
            target["notification_action_authorization"] = action_authorization
        ready = status == "active" and (
            bool(assigned_user_id)
            or record.get("approved_usage_profile") == "shared_alarm_interface"
        )
        # Only this exact registration match may project native authority into
        # the notification setup model. Cached target settings are not authority.
        security = target.setdefault("companion_security", {})
        security["assigned_user_id"] = str(assigned_user_id or "")
        security["usage_profile"] = str(record.get("usage_profile") or "notification_only")
        security["ha_user_id"] = str(record.get("ha_user_id") or "")
        if target.get("delivery_preference_configured") is False and ready:
            target["enabled"] = True
            target["delivery_preference_configured"] = True
        if not ready:
            target["enabled"] = False
            target["availability_reason"] = f"rubise_mobile_device_{status}"
        elif str(target.get("availability_reason") or "").startswith(
            ("rubise_mobile_device_", "rubise_native_registration_mismatch")
        ):
            target.pop("availability_reason", None)
        record["native_target_id"] = target_id
        record["native_target_enabled"] = bool(
            ready
            and target.get("enabled") is True
            and target.get("available") is True
        )
        linked_ids.add(target_id)
        if target != before_target:
            changed += 1
        if record != before_record:
            changed += 1

    for target_id, target in devices.items():
        if (
            not isinstance(target, dict)
            or normalize_target_type(
                target.get("target_type"),
                device_id=str(target_id),
                service=str(target.get("service") or ""),
            )
            != TARGET_RUBISE_NATIVE_APP
            or str(target_id) in linked_ids
        ):
            continue
        linked_device_id = str(target.get("rubise_mobile_device_id") or "").strip()
        linked_record = mobile_devices.get(linked_device_id)
        exact_registration = match_rubise_native_registration(
            {
                "installation_id": str(
                    target.get("rubise_installation_id")
                    or target.get("mobile_app_device_id")
                    or ""
                ),
                "ha_registration_id": str(target.get("mobile_app_webhook_id") or ""),
            },
            registrations,
        ) is not None
        if not isinstance(linked_record, dict) or not exact_registration:
            before = copy.deepcopy(target)
            live_status = str(linked_record.get("status") or "").strip() if isinstance(linked_record, dict) else ""
            if (
                not exact_registration
                and live_status != "revoked"
                and not is_synthesized_rubise_app_target(str(target_id), target)
                and not notification_target_matches_rubise_transport(
                    str(target_id),
                    target,
                    rubise_native_transport_index(registrations),
                )
            ):
                demote_unverified_rubise_native_target(target)
            else:
                target["enabled"] = False
                target["rubise_link_verified"] = False
                target["rubise_mobile_status"] = (
                    "missing" if not isinstance(linked_record, dict) else "registration_mismatch"
                )
                target["availability_reason"] = (
                    "rubise_mobile_device_missing"
                    if not isinstance(linked_record, dict)
                    else "rubise_native_registration_mismatch"
                )
            if target != before:
                changed += 1

    return changed

def attach_rubise_native_envelope(
    payload: dict,
    envelope: dict,
    target_type: str,
) -> bool:
    """Attach exact server-rendered content only to the RUBISE native transport."""
    if normalize_target_type(target_type) != TARGET_RUBISE_NATIVE_APP:
        return False
    data = payload.setdefault("data", {})
    if not isinstance(data, dict):
        payload["data"] = data = {}
    data["rubise_native_envelope"] = copy.deepcopy(envelope)
    return True



def _safe_context(context: dict | None) -> dict:
    source = context if isinstance(context, dict) else {}
    return {
        key: value
        for key, value in source.items()
        if key in _SAFE_CONTEXT_KEYS
        and not _SECRET_KEY_RE.search(key)
        and isinstance(value, (str, int, float, bool, type(None)))
    }


_MEDIA_CONTENT_TYPES = ("image/jpeg", "image/png", "image/gif", "image/webp")
_ENCODED_MEDIA_SEPARATOR_RE = re.compile(r"%(?:2e|2f|5c)", re.I)


def normalize_notification_media_path(value: Any) -> str | None:
    """Return a safe HA-relative notification image path or None."""
    if not isinstance(value, str):
        return None
    path = value.strip()
    if (
        not path
        or len(path) > 512
        or not path.startswith(("/api/", "/local/"))
        or path.startswith("//")
        or any(ord(char) < 32 or ord(char) == 127 for char in path)
        or "\\" in path
        or "?" in path
        or "#" in path
        or _ENCODED_MEDIA_SEPARATOR_RE.search(path)
        or any(segment in {".", ".."} for segment in path.split("/"))
    ):
        return None
    return path


def notification_media_reference(value: Any) -> dict | None:
    path = normalize_notification_media_path(value)
    if path is None:
        return None
    return {
        "kind": "image",
        "path": path,
        "max_bytes": 2 * 1024 * 1024,
        "allowed_content_types": list(_MEDIA_CONTENT_TYPES),
    }


DURESS_BEHAVIORS = frozenset({"silent_duress", "silent_disarm"})
# Set only by Home Assistant's own command paths, never by a browser payload.
_DURESS_PHONE_SOURCES = frozenset({
    "rubise_mobile_app", "rubise_mobile_direct", "rubise_mobile_notification_direct",
})
_DURESS_NOTIFICATION_SOURCES = frozenset({
    "notification_action", "phone_departure_quick_arm", "secure_notification_action",
    *_DURESS_PHONE_SOURCES,
})


def is_duress_notification(event_type: Any, context: dict | None) -> bool:
    """Whether this delivery belongs to a duress incident."""
    ctx = context if isinstance(context, dict) else {}
    profile = str(ctx.get("sos_profile") or ctx.get("profile") or "").strip().lower()
    behavior = str(ctx.get("behavior") or "").strip().lower()
    return (
        "duress" in str(event_type or "").lower()
        or profile == "duress"
        or behavior in DURESS_BEHAVIORS
    )


def resolve_duress_origin(devices: Any, trigger_type: Any, trigger_source: Any) -> tuple[bool, list[str]]:
    """Which notification targets are the device that raised duress.

    Returns (identified, target_ids). A fixed panel or sensor is identified
    and is not a notification target. Anything else that cannot be tied to a
    device (a browser, a Home Assistant service call) is unidentified, so
    every responder is still told, but silently.
    """
    targets = devices if isinstance(devices, dict) else {}
    source = trigger_source if isinstance(trigger_source, dict) else {}
    channel = str(source.get("source") or "").strip()
    found: set[str] = set()
    if channel in _DURESS_NOTIFICATION_SOURCES:
        target_id = str(source.get("notification_target_device_id") or "").strip()
        if target_id in targets:
            found.add(target_id)
    if channel in _DURESS_PHONE_SOURCES:
        managed = str(source.get("managed_device_id") or "").strip()
        if managed:
            found.update(
                str(target_id) for target_id, target in targets.items()
                if isinstance(target, dict)
                and str(target.get("rubise_mobile_device_id") or "").strip() == managed
            )
    fixed_hardware = str(trigger_type or "") in {"esphome", "source"} or channel == "esphome_alarm_panel"
    return bool(found) or fixed_hardware, sorted(found)


def alarm_panel_target_ids(devices: Any) -> set[str]:
    """RUBISE Alarm Panels, in either app: screens anyone in the house can see."""
    return same_phone_target_ids(devices, {
        str(target_id) for target_id, target in (devices.items() if isinstance(devices, dict) else ())
        if isinstance(target, dict) and target.get("rubise_usage_profile") == "shared_alarm_interface"
    })


def replaced_companion_id(devices: Any, target_id: Any) -> str:
    """The Companion target of the same phone as this RUBISE target, or ""."""
    targets = devices if isinstance(devices, dict) else {}
    target = targets.get(target_id)
    if (not isinstance(target, dict)
            or normalize_target_type(target.get("target_type"), service=target.get("service")) != TARGET_RUBISE_NATIVE_APP):
        return ""
    companion_id = str(target.get("migrated_from_target_id") or "").strip()
    companion = targets.get(companion_id)
    if (not isinstance(companion, dict)
            or normalize_target_type(companion.get("target_type"), service=companion.get("service")) != TARGET_MOBILE_APP):
        return ""
    return companion_id


def same_phone_target_ids(devices: Any, target_ids: Any) -> set[str]:
    """These targets plus the other app's target on the same phones.

    A phone that moved from the Companion app to RUBISE has one target per
    app; its RUBISE target records which Companion target it replaced.
    """
    ids = {str(value) for value in target_ids or ()}
    if not ids:
        return ids
    linked = set(ids)
    for target_id in devices if isinstance(devices, dict) else ():
        companion_id = replaced_companion_id(devices, target_id)
        if companion_id and (str(target_id) in ids or companion_id in ids):
            linked.update((str(target_id), companion_id))
    return linked


def html5_notification_tag(envelope: dict) -> str:
    """The tag a browser notification is sent with, and dismissed by."""
    return str(
        envelope.get("delivery_id")
        or envelope.get("replacement_tag")
        or envelope["notification_id"]
    )


def _bounded_privacy_text(value: Any, fallback: str, limit: int) -> str:
    text = str(value or "").strip()
    if not text or len(text) > limit or any(ord(char) < 32 for char in text):
        return fallback
    return text


def _notification_privacy_contract(value: dict | None) -> dict:
    source = value if isinstance(value, dict) else {}
    modes = {"full", "hide_sensitive", "generic", "hide_names"}
    classifications = {"ordinary", "sensitive", "duress"}
    mode = str(source.get("mode") or "full").strip().lower()
    if mode not in modes:
        mode = "full"
    effective_mode = str(source.get("effective_mode") or mode).strip().lower()
    if effective_mode not in modes:
        effective_mode = "generic"
    classification = str(source.get("classification") or "ordinary").strip().lower()
    if classification not in classifications:
        classification = "sensitive"
    if classification == "duress":
        effective_mode = "generic"
    return {
        "mode": mode,
        "effective_mode": effective_mode,
        "classification": classification,
        "public_title": _bounded_privacy_text(
            source.get("public_title"), "RUBISE Home Alarm", 240
        ),
        "public_body": _bounded_privacy_text(
            source.get("public_body"), "Open RUBISE", 2048
        ),
        "actions_allowed": source.get("actions_allowed", True) is True
        and effective_mode == "full",
        "media_allowed": source.get("media_allowed", True) is True
        and effective_mode == "full",
    }


def build_notification_envelope(
    *,
    notification_id: str,
    event_type: str,
    category: str,
    target_id: str,
    target_type: str,
    prepared: dict,
    context: dict | None,
    actions: list[dict] | None = None,
    delivery_id: str | None = None,
    profile_id: str | None = None,
    privacy: dict | None = None,
    alarm_presentation: dict | None = None,
    pin_input: str = "keypad",
    intent: dict | None = None,
) -> dict:
    """Build the transport-neutral, privacy-safe notification envelope.

    `intent` (RUBISE phones) lets the app apply its own settings: see
    `_native_intent`.
    """
    behavior = prepared.get("delivery_behavior") or {}
    policy = prepared.get("policy") or {}
    delivery_context = prepared.get("delivery_context") or {}
    privacy_contract = _notification_privacy_contract(privacy)
    media = []
    if privacy_contract["media_allowed"]:
        rendered = (prepared.get("template") or {}).get("rendered") or {}
        reference = notification_media_reference(
            prepared.get("image") or rendered.get("image")
        )
        if reference is not None:
            media.append(reference)
    allowed_semantics = {
        "disarm", "arm_home", "arm_away", "arm_night", "arm_vacation",
        "arm_custom_bypass", "sos_acknowledge", "sos_clear", "open",
        "silence_siren", "false_alarm",
    }
    allowed_authorizations = {
        "unlocked_device_fast", "always_authenticate", "shared_pin", "owner_credential",
        "status_only", "open_only",
    }

    def native_action(action: dict) -> dict | None:
        semantic = str(action.get("rubise_semantic_kind") or "").strip().lower()
        authorization = str(action.get("rubise_authorization") or "").strip().lower()
        if semantic not in allowed_semantics or authorization not in allowed_authorizations:
            return None
        action_id = str(action.get("id") or action.get("action") or "")[:80]
        label = str(action.get("label") or action.get("title") or "")[:80]
        if not action_id or not label:
            return None
        native = {
            "id": action_id,
            "action": action_id,
            "label": label,
            "title": label,
            "behavior": str(action.get("behavior") or "")[:40],
            "protected": action.get("protected") is not False,
            "semantic_kind": semantic,
            # Older apps still display the alert; only updated clients interpret
            # the additional owner requirement and request the sealed proof.
            "authorization": "always_authenticate" if authorization == "owner_credential" else authorization,
            **({"owner_credential": True} if authorization == "owner_credential" else {}),
        }
        if authorization == "shared_pin":
            native["input"] = "reply" if pin_input == "reply" else "keypad"
        return native

    native_actions = [native_action(action) for action in (actions or []) if isinstance(action, dict)]
    created_at = datetime.now(timezone.utc)
    language = str(
        (prepared.get("template") or {}).get("language")
        or (prepared.get("settings") or {}).get("language")
        or "en"
    )
    incident_id = str(
        (context or {}).get("incident_id")
        or (context or {}).get("sos_incident_id")
        or ""
    )
    speech = None
    presentation = _native_presentation(event_type, delivery_context, prepared, alarm_presentation,
                                        intent=intent, context=context,
                                        duress=privacy_contract["classification"] == "duress")
    if normalize_target_type(target_type) == TARGET_RUBISE_NATIVE_APP:
        field_fallbacks = (prepared.get("template") or {}).get("fallback") or {}
        if not isinstance(field_fallbacks, dict):
            field_fallbacks = {}

        def field_locale(field: str) -> str:
            return "en" if field_fallbacks.get(field) in {"english_default", "hardcoded"} else language

        def field_source(field: str) -> str:
            return "target_assumed" if field_fallbacks.get(field) == "custom" else "resolved_template"

        speech = {
            "version": 1,
            "presentation": (
                "forbidden"
                if privacy_contract["classification"] == "duress"
                else "allowed"
            ),
            "content_locale": language,
            "locale_source": (
                "target_assumed" if "custom" in field_fallbacks.values() else "resolved_template"
            ),
            "title_locale": field_locale("title"),
            "body_locale": field_locale("message"),
            "title_locale_source": field_source("title"),
            "body_locale_source": field_source("message"),
            "target_id": str(target_id),
            "ordinary_sound_audible": presentation.get("behavior") == "sound",
            "expires_at": (created_at + timedelta(seconds=60)).isoformat(timespec="seconds"),
            "episode_id": incident_id,
        }
        try:
            from .notification_templates import render_name_free_speech
        except ImportError:
            from notification_templates import render_name_free_speech
        name_free = render_name_free_speech(
            language, str(event_type), context,
            (prepared.get("template") or {}).get("custom_sources"),
        )
        if name_free and privacy_contract["classification"] != "duress":
            speech["name_free"] = name_free
    return {
        "schema_version": 2,
        "notification_id": str(notification_id),
        "delivery_id": str(delivery_id or ""),
        "notification_type": str(event_type or "unknown"),
        "event_type": str(event_type or "unknown"),
        "category": str(category or "system"),
        "created_at": created_at.isoformat(timespec="seconds"),
        "target_id": str(target_id),
        "target_type": normalize_target_type(target_type),
        "profile_id": str(profile_id or ""),
        "language": language,
        "title": str(prepared.get("title") or "RUBISE Home Alarm"),
        "subtitle": str(prepared.get("subtitle") or ""),
        "message": str(prepared.get("message") or ""),
        "body": str(prepared.get("message") or ""),
        "requested_severity": str(delivery_context.get("severity") or ""),
        "effective_delivery_behavior": str(prepared.get("effective_mode") or ""),
        "presentation": presentation,
        "delivery_behavior_source": str(
            behavior.get("resolution_source") or behavior.get("source") or ""
        ),
        "replacement_tag": str(
            ((prepared.get("payload") or {}).get("data") or {}).get("tag") or ""
        ),
        "replacement_id": native_incident_replacement_id(event_type, incident_id) or str(
            ((prepared.get("payload") or {}).get("data") or {}).get("tag") or ""
        ),
        # Only an alarm or SOS update may outrank another in the same second.
        **(
            {"replacement_revision": next_replacement_revision()}
            if str(event_type or "") in CRITICAL_EVENTS
            and normalize_target_type(target_type) == TARGET_RUBISE_NATIVE_APP
            else {}
        ),
        "deep_link": str(
            ((prepared.get("payload") or {}).get("data") or {}).get("clickAction")
            or ((prepared.get("payload") or {}).get("data") or {}).get("url")
            or ""
        ),
        "incident_id": incident_id,
        "context": _safe_context(context),
        "privacy": privacy_contract,
        **({"speech": speech} if speech is not None else {}),
        "media": media,
        "actions": [action for action in native_actions if action is not None][:6],
        "receipt_policy": str(
            (prepared.get("settings") or {}).get("receipt_tracking") or "automatic"
        ),
        "delivery_policy": {
            "platform": str(policy.get("platform") or ""),
            "override": bool(policy.get("override")),
        },
    }


# Mirrors mobile_delivery.CRITICAL_EVENTS; this module also loads on its own.
CRITICAL_EVENTS = frozenset({
    "alarm_pending", "entry_delay", "entry_delay_started", "entry_delay_started_actionable",
    "alarm_triggered", "alarm_triggered_actionable", "alarm_still_triggered_reminder",
    "alarm_still_triggered_reminder_actionable", "reminder_alarm_active", "alarm_still_active",
    "alarm_escalation", "sos_triggered", "sos_incident_created", "sos_incident_created_actionable",
    "sos_still_active_reminder", "sos_still_active_reminder_actionable", "sos_escalation",
    "duress_incident_created", "duress_incident_created_actionable",
    "duress_still_active_reminder", "duress_still_active_reminder_actionable",
    "duress_escalation",
})
_last_replacement_revision = 0


def next_replacement_revision() -> int:
    """Orders updates made in the same second; envelope times are whole seconds.

    Seeded from the clock in milliseconds, so it needs no storage and still
    rises across a restart. It keeps rising if the clock moves back.
    """
    global _last_replacement_revision
    _last_replacement_revision = max(_last_replacement_revision + 1, int(time.time() * 1000))
    return _last_replacement_revision


_NATIVE_INCIDENT_PREFIXES = (
    ("alarm", ("alarm_triggered", "alarm_still_", "alarm_escalation", "alarm_disarmed",
               "reminder_alarm_active", "entry_delay")),
    # Duress shares the SOS family: one incident is one phone notification, a
    # clear always removes it, and the identifier never reveals duress.
    ("sos", ("sos_", "duress_")),
)


def native_incident_replacement_id(event_type, incident_id) -> str:
    """One phone notification per incident.

    Triggered, reminders, escalation and the resolved notice all replace the
    same notification, so nothing stale is left behind after a disarm.
    """
    event = str(event_type or "")
    incident = re.sub(r"[^A-Za-z0-9_.:-]+", "_", str(incident_id or "")).strip("_")[:96]
    if not incident:
        return ""
    for family, prefixes in _NATIVE_INCIDENT_PREFIXES:
        if event.startswith(prefixes):
            return f"rubise_incident_{family}_{incident}"
    return ""


def build_native_resolve_payload(*, profile_id: str, kind: str, incident_id: str,
                                 title: str, body: str, now=None) -> dict | None:
    """A delivery that removes an ended incident's notification from a phone."""
    replacement = native_incident_replacement_id(
        "alarm_disarmed" if kind == "alarm" else f"{kind}_incident_cleared", incident_id)
    if not replacement or not profile_id:
        return None
    created = (now or datetime.now(timezone.utc)).isoformat(timespec="seconds")
    delivery = "resolve-" + hashlib.sha256(f"{profile_id}|{replacement}".encode()).hexdigest()[:40]
    envelope = {
        "schema_version": 2, "notification_id": delivery, "delivery_id": delivery,
        "notification_type": "incident_resolved", "event_type": "incident_resolved",
        "category": "alarm_lifecycle", "created_at": created, "profile_id": profile_id,
        "title": title, "subtitle": "", "message": body, "body": body,
        "requested_severity": "", "replacement_id": replacement, "replacement_tag": replacement,
        "replacement_revision": next_replacement_revision(),
        "incident_id": str(incident_id), "resolve": True, "actions": [], "media": [],
        "presentation": {"severity": "", "behavior": "silent", "alarm_stream": False},
        "privacy": {"mode": "full", "effective_mode": "full", "classification": "ordinary",
                    "public_title": title, "public_body": body,
                    "actions_allowed": False, "media_allowed": False},
    }
    return {"title": title, "message": body, "data": {"rubise_native_envelope": envelope}}


# The replacement a "siren silenced" signal names. It is never a shown
# notification, so an app that predates the signal removes nothing when it
# treats this as a resolve; a newer app stops the siren of the matching
# `rubise_incident_alarm_` alert and keeps that alert on screen.
NATIVE_SIREN_SILENCED_PREFIX = "rubise_siren_silenced_"


def build_native_siren_silenced_payload(*, profile_id: str, incident_id: str,
                                        title: str, body: str, now=None) -> dict | None:
    """Tells a phone the household silenced the siren; the alarm stays triggered.

    It travels as a resolve (the same routes, including a held or switched-off
    phone) but carries no incident ID, so it never replaces a pending alarm
    delivery for that incident.
    """
    alarm = native_incident_replacement_id("alarm_triggered", incident_id)
    if not alarm or not profile_id:
        return None
    replacement = NATIVE_SIREN_SILENCED_PREFIX + alarm.removeprefix("rubise_incident_alarm_")
    created = (now or datetime.now(timezone.utc)).isoformat(timespec="seconds")
    delivery = "silenced-" + hashlib.sha256(f"{profile_id}|{replacement}".encode()).hexdigest()[:40]
    envelope = {
        "schema_version": 2, "notification_id": delivery, "delivery_id": delivery,
        "notification_type": "incident_resolved", "event_type": "incident_resolved",
        "category": "alarm_lifecycle", "created_at": created, "profile_id": profile_id,
        "title": title, "subtitle": "", "message": body, "body": body,
        "requested_severity": "", "replacement_id": replacement, "replacement_tag": replacement,
        "replacement_revision": next_replacement_revision(),
        "resolve": True, "siren_silenced": True, "actions": [], "media": [],
        "presentation": {"severity": "", "behavior": "silent", "alarm_stream": False},
        "privacy": {"mode": "full", "effective_mode": "full", "classification": "ordinary",
                    "public_title": title, "public_body": body,
                    "actions_allowed": False, "media_allowed": False},
    }
    return {"title": title, "message": body, "data": {"rubise_native_envelope": envelope}}


# Triggered-alarm and SOS notices follow the device's alarm presentation.
# Duress is excluded on purpose: a full-screen siren would expose it.
ALARM_PRESENTATION_EVENTS = frozenset({
    "alarm_triggered", "alarm_triggered_actionable", "alarm_still_triggered_reminder",
    "alarm_still_triggered_reminder_actionable", "reminder_alarm_active", "alarm_still_active",
    "alarm_escalation", "sos_triggered", "sos_incident_created", "sos_incident_created_actionable",
    "sos_still_active_reminder", "sos_still_active_reminder_actionable", "sos_escalation",
})
ALARM_PRESENTATION_STYLES = ("notification", "full_screen")
# "default" keeps the device's ordinary notification sound settings.
ALARM_PRESENTATION_SOUNDS = ("default", "alarm", "notification", "vibrate", "silent")
_ALARM_PRESENTATION_FLAGS = ("persistent", "repeat_sound")
# How long a phone's own siren may ring; 0 rings until the incident ends.
# The phone treats a missing value as 30. Home Assistant only stores it.
ALARM_SIREN_MINUTES = (0, 1, 5, 10, 15, 30)
# How a phone vibrates for an alarm: "pulsing" for total_ms, or "short" like any
# notification. The phone treats a missing value as pulsing for 5 seconds.
ALARM_VIBRATION_STYLES = ("pulsing", "short")
ALARM_VIBRATION_LIMITS = {"total_ms": (2000, 60000), "pulse_ms": (200, 2000), "pause_ms": (200, 3000)}


def validate_alarm_vibration(value) -> dict:
    """Validate a complete vibration choice."""
    if not isinstance(value, dict) or set(value) != {"style", *ALARM_VIBRATION_LIMITS} or (
            value["style"] not in ALARM_VIBRATION_STYLES):
        raise ValueError("invalid_alarm_presentation")
    for key, (low, high) in ALARM_VIBRATION_LIMITS.items():
        if type(value[key]) is not int or not low <= value[key] <= high:
            raise ValueError("invalid_alarm_presentation")
    return dict(value)


def default_alarm_presentation(usage_profile: str | None) -> dict:
    """Alarm panels get a full-screen siren; personal phones keep the notification."""
    if usage_profile == "shared_alarm_interface":
        return {"style": "full_screen", "sound": "alarm", "persistent": True, "repeat_sound": True}
    return {"style": "notification", "sound": "default", "persistent": False, "repeat_sound": False}


def validate_alarm_presentation(value) -> dict:
    """Validate a saved choice; any subset of the fields may be given."""
    if not isinstance(value, dict) or not value or set(value) - {
            "style", "sound", "siren_minutes", "vibration", *_ALARM_PRESENTATION_FLAGS}:
        raise ValueError("invalid_alarm_presentation")
    if "siren_minutes" in value and (
            type(value["siren_minutes"]) is not int or value["siren_minutes"] not in ALARM_SIREN_MINUTES):
        raise ValueError("invalid_alarm_presentation")
    clean = {}
    if "style" in value:
        if value["style"] not in ALARM_PRESENTATION_STYLES:
            raise ValueError("invalid_alarm_presentation")
        clean["style"] = value["style"]
    if "sound" in value:
        if value["sound"] not in ALARM_PRESENTATION_SOUNDS:
            raise ValueError("invalid_alarm_presentation")
        clean["sound"] = value["sound"]
    for key in _ALARM_PRESENTATION_FLAGS:
        if key in value:
            if not isinstance(value[key], bool):
                raise ValueError("invalid_alarm_presentation")
            clean[key] = value[key]
    if "siren_minutes" in value:
        clean["siren_minutes"] = value["siren_minutes"]
    if "vibration" in value:
        clean["vibration"] = validate_alarm_vibration(value["vibration"])
    return clean


# How a phone answers a protected alarm button: device unlock (no PIN, needs
# a screen lock), the PIN typed in the notification's reply field, or the PIN
# on the RUBISE keypad pop-up.
ACTION_INPUT_METHODS = ("device_unlock", "pin_reply", "pin_keypad")
# When an alert the phone did not confirm directly goes by push: every
# visible alert, Sensor Alerts and warnings, or only urgent warnings.
# Alarms and SOS always do. Missing means "important".
PUSH_FALLBACK_LEVELS = ("all", "important", "urgent")


def default_action_input(usage_profile: str | None) -> str:
    """Alarm panels have no personal unlock, so they start on the keypad."""
    return "pin_keypad" if usage_profile == "shared_alarm_interface" else "device_unlock"


def resolve_action_input(target: dict | None) -> str:
    target = target if isinstance(target, dict) else {}
    settings = target.get("settings") if isinstance(target.get("settings"), dict) else {}
    saved = settings.get("action_input")
    if saved in ACTION_INPUT_METHODS:
        return saved
    return default_action_input(target.get("rubise_usage_profile"))


def pin_input_for(target: dict | None) -> str:
    """How a PIN button is answered on this phone: the keypad unless reply was chosen."""
    return "reply" if resolve_action_input(target) == "pin_reply" else "keypad"


def resolve_alarm_presentation(target: dict | None) -> dict:
    """The device's saved choice laid over the defaults for its role."""
    target = target if isinstance(target, dict) else {}
    settings = target.get("settings") if isinstance(target.get("settings"), dict) else {}
    try:
        saved = validate_alarm_presentation(settings.get("alarm_presentation"))
    except ValueError:
        saved = {}
    return {**default_alarm_presentation(target.get("rubise_usage_profile")), **saved}


_INTENT_URGENCIES = ("info", "warning", "critical", "emergency")
_BEHAVIOR_LOUDNESS = {"silent": 0, "vibrate": 1, "sound": 2}


def _native_intent(event_type, context: dict | None, intent: dict) -> dict:
    """What happened and how urgent it is, for a phone that applies its own settings.

    Kept tiny because it rides in every cloud push (3500-byte cap):
      k  event key (subscription key when there is one)
      s  urgency slot: the phone uses its severity_modes[s], else its usual mode
      q  settings version HA used for the legacy fields; a phone with older
         settings and no unsent edits uses those fields instead
      f  floor: the phone never goes quieter than this
      o  override: "ring" (sound on the alarm stream, through Do Not Disturb)
         or "vibrate"; it only gets the alert past Silent and Do Not Disturb
         and is never louder than the mode Home Assistant resolved for this
         phone (a Silent phone gets no override)
    The channel family is the legacy `severity`, and the alarm style applies
    when the legacy `style` is present.
    """
    try:
        from .notification_subscriptions import mode_key_for
    except ImportError:
        from notification_subscriptions import mode_key_for
    event_id = str(event_type or "")
    slot = str(intent.get("slot") or "")
    result = {
        "v": 1,
        # The type whose per-type mode applies, so an escalation or an SOS
        # variant follows the phone's choice for the incident it belongs to.
        "k": (mode_key_for(event_id, context) or event_id)[:64],
        "s": slot if slot in _INTENT_URGENCIES else "",
        "q": int(intent.get("seq") or 0),
    }
    if intent.get("floor") in {"vibrate", "sound"}:
        result["f"] = intent["floor"]
    override = intent.get("override")
    if isinstance(override, dict) and override.get("mode") == "sound":
        result["o"] = "ring"
    elif isinstance(override, dict) and override.get("mode") == "vibrate":
        result["o"] = "vibrate"
    return result


def native_final_behavior(event_type, effective_mode, alarm_presentation: dict | None = None, *,
                          chosen_type_mode=None, forced_mode=None) -> str:
    """How a RUBISE phone finally presents this alert: sound, vibrate or silent.

    Starts from the mode Home Assistant resolved (an unknown mode vibrates:
    delivered, never louder than asked). For alarm and SOS events the
    device's alarm alert sound then applies. A mode the phone chose for the
    type, and an escalation's forced mode, are the most it may do: they can
    make the result quieter, never louder. Ring-through uses this result.
    """
    behavior = str(effective_mode or "").strip().lower()
    if behavior not in _BEHAVIOR_LOUDNESS:
        behavior = "vibrate"
    if isinstance(alarm_presentation, dict) and str(event_type or "") in ALARM_PRESENTATION_EVENTS:
        sound = alarm_presentation.get("sound")
        if sound in {"alarm", "notification"}:
            behavior = "sound"
        elif sound in {"vibrate", "silent"}:
            behavior = sound
    for cap in (chosen_type_mode, forced_mode):
        cap = str(cap or "").strip().lower()
        if cap in _BEHAVIOR_LOUDNESS:
            behavior = min((behavior, cap), key=_BEHAVIOR_LOUDNESS.__getitem__)
    return behavior


def _native_presentation(event_type, delivery_context: dict, prepared: dict,
                         alarm_presentation: dict | None = None, *,
                         intent: dict | None = None, context: dict | None = None,
                         duress: bool = False) -> dict:
    """How the RUBISE app should present this notification on the phone."""
    try:
        from .notification_templates import native_presentation_severity
    except ImportError:
        from notification_templates import native_presentation_severity
    behavior = str(prepared.get("effective_mode") or "").strip().lower()
    if duress:
        # Never an alarm channel, siren, full-screen alert or repeat. No intent
        # either: a phone's own settings must not be able to make it louder.
        quiet = behavior if behavior in {"sound", "vibrate", "silent"} else "silent"
        # iOS reads only the severity, and "low" is its no-sound level.
        return {"severity": {"sound": "high", "vibrate": "low", "silent": "silent"}[quiet],
                "behavior": quiet, "alarm_stream": False}
    data = ((prepared.get("payload") or {}).get("data") or {})
    result = {
        "severity": native_presentation_severity(str(event_type or ""), delivery_context.get("severity")),
        "behavior": native_final_behavior(
            event_type, behavior, alarm_presentation,
            chosen_type_mode=prepared.get("chosen_type_mode"),
            forced_mode=prepared.get("forced_mode"),
        ),
        "alarm_stream": data.get("channel") == "alarm_stream",
    }
    if alarm_presentation and str(event_type or "") in ALARM_PRESENTATION_EVENTS:
        sound = alarm_presentation.get("sound")
        if sound == "alarm" and result["behavior"] == "sound":
            result["alarm_sound"] = True
        result["style"] = (alarm_presentation.get("style")
                           if alarm_presentation.get("style") in ALARM_PRESENTATION_STYLES else "notification")
        result["persistent"] = alarm_presentation.get("persistent") is True
        result["insistent"] = alarm_presentation.get("repeat_sound") is True and result["behavior"] == "sound"
    if isinstance(intent, dict):
        result["intent"] = _native_intent(event_type, context, intent)
    return result


def build_legacy_service_payload(
    target: dict,
    envelope: dict,
    mobile_payload: dict,
) -> dict:
    """Build only the fields explicitly allowed by a manual service profile."""
    profile = str(target.get("payload_profile") or "title_message")
    if profile == "mobile_app_compatibility":
        return copy.deepcopy(mobile_payload)
    payload = {"message": envelope["message"]}
    if profile in {"title_message", "custom_data"}:
        payload["title"] = envelope["title"]
    if profile == "custom_data":
        custom_data = target.get("custom_data")
        if isinstance(custom_data, dict):
            payload["data"] = copy.deepcopy(custom_data)
    return payload


def validate_custom_payload(value: Any, *, depth: int = 0) -> None:
    """Reject unsafe or unbounded custom event payload definitions."""
    if depth > 5:
        raise ValueError("custom_payload_too_deep")
    if isinstance(value, dict):
        if len(value) > 40:
            raise ValueError("custom_payload_too_many_keys")
        for key, child in value.items():
            if not isinstance(key, str) or len(key) > 80 or _SECRET_KEY_RE.search(key):
                raise ValueError("custom_payload_invalid_key")
            validate_custom_payload(child, depth=depth + 1)
    elif isinstance(value, list):
        if len(value) > 40:
            raise ValueError("custom_payload_too_many_items")
        for child in value:
            validate_custom_payload(child, depth=depth + 1)
    elif not isinstance(value, (str, int, float, bool, type(None))):
        raise ValueError("custom_payload_invalid_value")


def _render_custom_value(value: Any, envelope: dict) -> Any:
    if isinstance(value, dict):
        return {key: _render_custom_value(child, envelope) for key, child in value.items()}
    if isinstance(value, list):
        return [_render_custom_value(child, envelope) for child in value]
    if not isinstance(value, str):
        return value
    approved = {
        "notification_id": envelope.get("notification_id"),
        "notification_type": envelope.get("notification_type"),
        "category": envelope.get("category"),
        "created_at": envelope.get("created_at"),
        "title": envelope.get("title"),
        "subtitle": envelope.get("subtitle"),
        "message": envelope.get("message"),
        "severity": envelope.get("requested_severity"),
        "delivery_behavior": envelope.get("effective_delivery_behavior"),
        "incident_id": envelope.get("incident_id"),
    }
    for placeholder in _PLACEHOLDER_RE.findall(value):
        if placeholder not in approved:
            raise ValueError("custom_payload_placeholder_not_allowed")
        value = value.replace("{" + placeholder + "}", str(approved[placeholder] or ""))
    return value


def build_event_output_payload(target: dict, envelope: dict) -> dict:
    """Build a bounded event payload that never exposes mobile action secrets."""
    preset = str(target.get("payload_preset") or "standard")
    base = copy.deepcopy(target.get("event_data") or {})
    compact = {
        "schema_version": 1,
        "notification_id": envelope["notification_id"],
        "notification_type": envelope["notification_type"],
        "category": envelope["category"],
        "created_at": envelope["created_at"],
    }
    if preset == "legacy":
        # Preserve the pre-adapter Custom Event contract for migrated targets.
        payload = {
            "notification_event": envelope["notification_type"],
            "target_id": envelope["target_id"],
            "title": envelope["title"],
            "message": envelope["message"],
            "effective_mode": envelope["effective_delivery_behavior"],
            "context": copy.deepcopy(envelope["context"]),
            "ts": envelope["created_at"],
        }
    elif preset == "compact":
        payload = compact
    elif preset == "full_safe":
        payload = {
            **compact,
            "title": envelope["title"],
            "subtitle": envelope["subtitle"],
            "message": envelope["message"],
            "severity": envelope["requested_severity"],
            "delivery_behavior": envelope["effective_delivery_behavior"],
            "delivery_behavior_source": envelope["delivery_behavior_source"],
            "incident_id": envelope["incident_id"] or None,
            "context": copy.deepcopy(envelope["context"]),
            "actions": copy.deepcopy(envelope["actions"]),
        }
    elif preset == "custom_payload":
        template = target.get("custom_payload") or {}
        validate_custom_payload(template)
        payload = _render_custom_value(copy.deepcopy(template), envelope)
    elif preset == "custom_fields":
        fields = target.get("custom_fields") or []
        full = {
            **compact,
            "title": envelope["title"],
            "subtitle": envelope["subtitle"],
            "message": envelope["message"],
            "severity": envelope["requested_severity"],
            "delivery_behavior": envelope["effective_delivery_behavior"],
            "incident_id": envelope["incident_id"] or None,
        }
        payload = {key: full[key] for key in fields if key in full}
    else:
        payload = {
            **compact,
            "title": envelope["title"],
            "message": envelope["message"],
            "severity": envelope["requested_severity"],
            "incident_id": envelope["incident_id"] or None,
        }
    base["home_alarm"] = payload
    encoded = json.dumps(base, ensure_ascii=True, separators=(",", ":"))
    if len(encoded.encode("utf-8")) > 32768:
        raise ValueError("event_output_payload_too_large")
    return base


@dataclass(slots=True)
class AdapterResult:
    accepted: bool
    receipt_supported: bool = False
    callback_support: str = CAPABILITY_UNSUPPORTED
    transport: str = ""


class _SerializedTransportManager:
    """A bounded, transport-local queue and timeout boundary."""

    def __init__(self, *, timeout_seconds: float = 20.0) -> None:
        self._timeout_seconds = timeout_seconds
        self._locks: OrderedDict[str, asyncio.Lock] = OrderedDict()
        self._health: OrderedDict[str, dict] = OrderedDict()
        self._overflow_lock = asyncio.Lock()

    def _lock_for(self, key: str) -> asyncio.Lock:
        lock = self._locks.get(key)
        if lock is None:
            # Prune every idle entry before allocating. If all slots are busy,
            # serialize new keys on one overflow lock instead of growing the
            # cache without limit.
            for cached_key, candidate in list(self._locks.items()):
                if len(self._locks) < 256:
                    break
                if not candidate.locked():
                    self._locks.pop(cached_key, None)
            if len(self._locks) >= 256:
                return self._overflow_lock
            lock = asyncio.Lock()
            self._locks[key] = lock
        else:
            self._locks.move_to_end(key)
        return lock

    def _record_health(self, key: str, *, available: bool, reason: str = "") -> None:
        previous = self._health.get(key, {})
        self._health[key] = {
            "available": available,
            "failure_count": 0 if available else int(previous.get("failure_count") or 0) + 1,
            "reason": reason,
            "checked_at": datetime.now(timezone.utc).isoformat(),
        }
        self._health.move_to_end(key)
        while len(self._health) > 256:
            self._health.popitem(last=False)

    def health_snapshot(self) -> dict[str, dict]:
        """Return a safe copy of this transport's independent health state."""
        return copy.deepcopy(dict(self._health))

    async def _call(self, key: str, operation) -> None:
        """Run a lazily-created operation inside this transport's queue.

        Creating the service-call coroutine before acquiring the lock can
        leak an unawaited coroutine when a queued task is cancelled. A
        factory keeps cancellation local and does not start work until this
        transport is actually ready to send it.
        """
        async with self._lock_for(key):
            service_task = None
            try:
                service_task = asyncio.create_task(operation())
                await asyncio.wait_for(
                    asyncio.shield(service_task), timeout=self._timeout_seconds
                )
            except asyncio.CancelledError:
                if service_task is not None:
                    service_task.add_done_callback(self._consume_late_result)
                raise
            except asyncio.TimeoutError as exc:
                if service_task is not None:
                    service_task.add_done_callback(self._consume_late_result)
                self._record_health(key, available=False, reason="TimeoutError")
                raise NotificationTransportOutcomeUnknown(
                    "notification_transport_outcome_unknown"
                ) from exc
            except Exception as exc:
                self._record_health(key, available=False, reason=type(exc).__name__)
                raise
            self._record_health(key, available=True)

    @staticmethod
    def _consume_late_result(task: asyncio.Task) -> None:
        """Consume a late HA service result without leaking task exceptions."""
        if task.cancelled():
            return
        try:
            task.exception()
        except Exception:
            return


class NotificationTransportOutcomeUnknown(TimeoutError):
    """HA did not finish before the adapter deadline after dispatch began."""


class NotificationTransportRejected(RuntimeError):
    """The transport refused the submission; nothing was sent to the device."""

    def __init__(self, reason: str):
        super().__init__(reason)
        self.reason = reason if reason.replace("_", "").isalnum() and len(reason) <= 64 else "rejected"


class CompanionNotificationManager(_SerializedTransportManager):
    async def send(self, hass, target: dict, payload: dict) -> AdapterResult:
        if normalize_target_type(target.get("target_type")) != TARGET_MOBILE_APP:
            raise ValueError("companion_target_type_mismatch")
        data = payload.get("data") if isinstance(payload.get("data"), dict) else {}
        if "rubise_native_envelope" in data:
            raise ValueError("companion_payload_contains_rubise_envelope")
        service = str(target.get("service") or "").removeprefix("notify.").strip()
        if not service:
            raise ValueError("companion_notify_service_missing")
        await self._call(
            service,
            lambda: hass.services.async_call(
                "notify", service, payload, blocking=True
            ),
        )
        return AdapterResult(True, receipt_supported=True, transport="home_assistant_notify_companion")


class RubiseNativeNotificationManager(_SerializedTransportManager):
    async def send(self, hass, target: dict, payload: dict) -> AdapterResult:
        if not is_rubise_native_app_id(target.get("mobile_app_app_id")):
            raise ValueError("rubise_native_registration_mismatch")
        data = payload.get("data") if isinstance(payload.get("data"), dict) else {}
        if not isinstance(data.get("rubise_native_envelope"), dict):
            raise ValueError("rubise_native_envelope_missing")
        hass_data = getattr(hass, "data", {})
        domain_data = hass_data.get("home_alarm", {}) if isinstance(hass_data, dict) else {}
        manager = domain_data.get("mobile_protocol_manager")
        bridge = getattr(manager, "_native_delivery_bridge", None)
        if bridge is not None and bridge.handles(target):
            result = bridge.submit(target, payload)
            if not result.get("accepted"):
                # Never report a refused native submission as sent: reminders,
                # repeats and escalation must see that this person was not reached.
                raise NotificationTransportRejected(str(result.get("status") or "rejected"))
            return AdapterResult(
                True, receipt_supported=True,
                transport="rubise_direct_first_v3",
            )
        webhook_id = str(target.get("mobile_app_webhook_id") or "").strip()
        config_entry_id = str(
            target.get("mobile_app_config_entry_id") or ""
        ).strip()
        entity_id = str(target.get("entity_id") or "").strip()
        service = str(target.get("service") or "").removeprefix("notify.").strip()
        if webhook_id and config_entry_id and service == "mobile_app":
            targeted_payload = copy.deepcopy(payload)
            targeted_payload["target"] = [webhook_id]
            queue_key = entity_id or config_entry_id
            await self._call(
                queue_key,
                lambda: hass.services.async_call(
                    "notify", "mobile_app", targeted_payload, blocking=True
                ),
            )
            return AdapterResult(
                True,
                receipt_supported=True,
                transport="home_assistant_notify_rubise_native",
            )
        if not service:
            raise ValueError("rubise_native_notify_service_missing")
        if webhook_id:
            # notify.mobile_app_<name> belongs to whichever registration last
            # claimed that device name, which can be another app on the same
            # phone (for example the Home Assistant Companion). Ask Home
            # Assistant which service addresses this exact registration now.
            live_service = live_notify_service_for_webhook(hass, webhook_id)
            if live_service == "":
                # This registration owns no named service: the name is held by
                # another registration. Never hand it a RUBISE envelope. A refusal
                # (not a generic error) so callers skip the plain-copy retry and
                # record "rubise_native_notify_name_shared" as not reached.
                raise NotificationTransportRejected("notify_name_shared")
            if live_service:
                service = live_service
        await self._call(
            service,
            lambda: hass.services.async_call(
                "notify", service, payload, blocking=True
            ),
        )
        return AdapterResult(True, receipt_supported=True, transport="home_assistant_notify_rubise_native")


def live_notify_service_for_webhook(hass, webhook_id: str) -> str | None:
    """The ``mobile_app_*`` service Home Assistant maps to this webhook now.

    ``None`` when Home Assistant cannot answer (older core, startup, tests);
    ``""`` when it answers and no named service addresses this registration.
    """
    try:
        from homeassistant.components.mobile_app.util import (  # noqa: PLC0415
            get_notify_service,
        )
    except Exception:  # noqa: BLE001
        return None
    try:
        value = get_notify_service(hass, webhook_id)
    except Exception:  # noqa: BLE001 - notify platform not loaded yet
        return None
    return str(value or "").removeprefix("notify.").strip()


class Html5NotificationManager(_SerializedTransportManager):
    async def send(self, hass, target: dict, envelope: dict) -> AdapterResult:
        entity_id = str(target.get("entity_id") or "").strip()
        if not entity_id:
            raise ValueError("notify_entity_missing")
        data = {"message": envelope["message"]}
        if envelope.get("title"):
            data["title"] = envelope["title"]
        domain = "notify"
        service = "send_message"
        if hass.services.has_service("html5", "send_message"):
            domain = "html5"
            data["tag"] = html5_notification_tag(envelope)
            data["data"] = {"rubise_notification_id": envelope["notification_id"]}
            severity = str(envelope.get("requested_severity") or "").lower()
            is_test = bool((envelope.get("context") or {}).get("test"))
            duress = (envelope.get("privacy") or {}).get("classification") == "duress"
            if not duress and (severity in {"critical", "emergency"} or is_test):
                data["urgency"] = "high"
                data["require_interaction"] = True
        await self._call(
            entity_id,
            lambda: hass.services.async_call(
                domain,
                service,
                data,
                target={"entity_id": entity_id},
                blocking=True,
            ),
        )
        return AdapterResult(
            True,
            receipt_supported=True,
            callback_support=CAPABILITY_BEST_EFFORT,
            transport=f"{domain}.{service}",
        )


class NotificationTargetAdapterRegistry:
    """Dispatch through isolated transport adapters.

    Each branch validates only its own contract. No adapter mutates another
    transport's readiness or payload, and errors return to the per-target
    fan-out boundary.
    """

    def __init__(self) -> None:
        self.companion = CompanionNotificationManager()
        self.rubise_native = RubiseNativeNotificationManager()
        self.html5 = Html5NotificationManager()
        self.generic = _SerializedTransportManager()

    async def send(
        self,
        hass,
        target: dict,
        envelope: dict,
        mobile_payload: dict,
    ) -> AdapterResult:
        target_type = normalize_target_type(target.get("target_type"))
        if target_type == TARGET_MOBILE_APP:
            return await self.companion.send(hass, target, mobile_payload)
        if target_type == TARGET_RUBISE_NATIVE_APP:
            return await self.rubise_native.send(hass, target, mobile_payload)
        if target_type == TARGET_EVENT_OUTPUT:
            event_type = str(target.get("event_type") or "home_alarm_notification").strip()
            if not _EVENT_TYPE_RE.fullmatch(event_type):
                raise ValueError("invalid_event_output")
            validate_custom_output_event_type(event_type)
            hass.bus.async_fire(event_type, build_event_output_payload(target, envelope))
            return AdapterResult(True, transport="event_output")

        if target_type == TARGET_HTML5_PUSH:
            return await self.html5.send(hass, target, envelope)

        if target_type == TARGET_NOTIFY_ENTITY:
            entity_id = str(target.get("entity_id") or "").strip()
            if not entity_id:
                raise ValueError("notify_entity_missing")
            data = {"message": envelope["message"]}
            if envelope.get("title"):
                data["title"] = envelope["title"]
            domain = "notify"
            service = "send_message"
            await self.generic._call(
                entity_id,
                lambda: hass.services.async_call(
                    domain,
                    service,
                    data,
                    target={"entity_id": entity_id},
                    blocking=True,
                ),
            )
            return AdapterResult(
                True,
                receipt_supported=False,
                callback_support=CAPABILITY_UNSUPPORTED,
                transport=f"{domain}.{service}",
            )

        service = str(target.get("service") or "").removeprefix("notify.")
        if not service:
            raise ValueError("notify_service_missing")
        payload = build_legacy_service_payload(target, envelope, mobile_payload)
        await self.generic._call(
            service,
            lambda: hass.services.async_call(
                "notify", service, payload, blocking=True
            ),
        )
        return AdapterResult(True, transport=f"notify.{service}")


ADAPTER_REGISTRY = NotificationTargetAdapterRegistry()
