"""Privacy-safe Home Assistant diagnostics for RUBISE Home Alarm."""

from __future__ import annotations

from typing import Any

from .system_health import get_system_health_registry

DOMAIN = "home_alarm"


async def async_get_config_entry_diagnostics(hass: Any, entry: Any) -> dict:
    """Return bounded health diagnostics without configuration or secrets."""
    domain_data = hass.data.get(DOMAIN, {})
    storage = domain_data.get("storage")
    alarm = domain_data.get("alarm_entity")
    if storage is None:
        return {
            "schema": "rubise_home_alarm_diagnostics_v1",
            "entry_loaded": False,
            "system_health": None,
        }
    storage_data = storage.data if isinstance(getattr(storage, "data", None), dict) else {}
    security_runtime = storage_data.get("security_runtime")
    if not isinstance(security_runtime, dict):
        security_runtime = {}
    card_status = {
        "available": alarm is not None,
        "state": getattr(alarm, "_state", None) or storage_data.get("state", "unknown"),
        "transition": (
            alarm.transition_diagnostics()
            if alarm is not None and hasattr(alarm, "transition_diagnostics")
            else {}
        ),
        "active_sensors": [],
        "sos_incident": {
            "active": bool(
                security_runtime.get("sos_active")
                or security_runtime.get("duress_active")
            )
        },
    }
    health = await get_system_health_registry(hass).async_snapshot(storage, card_status)
    secure_actions = domain_data.get("secure_notification_actions")
    secure_action_status = (
        secure_actions.safe_status()
        if secure_actions is not None and hasattr(secure_actions, "safe_status")
        else {"active_grants": 0, "capacity": 512}
    )
    protocol = domain_data.get("mobile_protocol_manager")
    reliable_commands = getattr(protocol, "_reliable_command_service", None)
    journal_status = (
        reliable_commands.safe_status()
        if reliable_commands is not None
        else {
            "schema": "rubise_direct_command_journal_health_v1",
            "status": "not_initialized",
        }
    )
    return {
        "schema": "rubise_home_alarm_diagnostics_v1",
        "entry_loaded": True,
        "system_health": health,
        "secure_notification_actions": secure_action_status,
        "reliable_command_journal": journal_status,
    }
