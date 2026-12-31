"""Which recipe steps make sound, and when automations must stay quiet.

A silent duress incident must not be made loud by an automation. Only steps
RUBISE knows make sound are held back. A step it cannot classify still runs,
because it may be how help gets called, and the SOS settings list it so an
admin can decide.
"""
from __future__ import annotations

import re
import unicodedata

BLOCK_SETTING = "block_audible_during_duress"
BLOCKED_AUDIT_ACTION = "sos_audible_action_blocked"
REVIEW_ITEM_LIMIT = 12

AUDIBLE = "audible"
SILENT = "silent"
UNKNOWN = "unknown"

_DURESS_BEHAVIORS = frozenset({"silent_duress", "silent_disarm"})
# A person running a test chose to make that sound.
_MANUAL_REASONS = frozenset({"manual_test", "guided_setup_test", "test"})

_QUIETING_SERVICES = frozenset({"turn_off", "media_stop", "media_pause", "stop", "clear_playlist"})
_SPEECH_DOMAINS = frozenset({"tts", "assist_satellite"})
_SILENT_DOMAINS = frozenset({
    "light", "lock", "cover", "fan", "climate", "valve", "humidifier",
    "input_boolean", "input_button", "input_datetime", "input_number",
    "input_select", "input_text", "counter", "timer", "logbook",
    "notify", "persistent_notification", "rest_command",
})
_SOUNDER_WORDS = frozenset({"siren", "sirene", "sirena", "syrena", "buzzer", "sounder", "klaxon"})
_ACTION_LIST_KEYS = (
    "action", "actions", "start_actions", "end_actions", "success_actions", "second_actions",
)


def _words(value) -> set[str]:
    text = unicodedata.normalize("NFKD", str(value or "")).casefold()
    text = "".join(character for character in text if not unicodedata.combining(character))
    return {word for word in re.split(r"[^a-z0-9]+", text) if word}


def _declared_siren(action: dict, data, entity_id: str) -> bool:
    """Whether this step drives an output an admin registered as a siren."""
    if not isinstance(data, dict):
        return False
    registry = data.get("device_capability_registry")
    registered = registry.get("registered_targets") if isinstance(registry, dict) else None
    if isinstance(registered, dict):
        targets = list(registered.values())
    else:
        targets = list(registered) if isinstance(registered, list) else []
    manager = data.get("sensor_manager")
    legacy = manager.get("action_targets") if isinstance(manager, dict) else None
    if isinstance(legacy, list):
        targets.extend(legacy)
    target_id = str(action.get("target_id") or "").strip()
    for target in targets:
        if not isinstance(target, dict) or str(target.get("category") or "").lower() != "siren":
            continue
        if (target_id and str(target.get("id") or "") == target_id) or (
            str(target.get("entity_id") or "").lower() == entity_id
        ):
            return True
    return False


def _named_as_sounder(action: dict, entity_id: str, state) -> bool:
    attributes = getattr(state, "attributes", None)
    friendly = attributes.get("friendly_name") if isinstance(attributes, dict) else None
    params = action.get("params") if isinstance(action.get("params"), dict) else {}
    return bool(_SOUNDER_WORDS & (
        _words(entity_id.split(".", 1)[-1]) | _words(friendly) | _words(params.get("topic"))
    ))


def classify_action_sound(action, data=None, get_state=None) -> str:
    """Return ``audible``, ``silent`` or ``unknown`` for one recipe step."""
    if not isinstance(action, dict) or str(action.get("type") or "service").lower() == "event":
        return UNKNOWN
    entity_id = str(action.get("entity_id") or "").strip().lower()
    entity_domain = entity_id.split(".", 1)[0] if "." in entity_id else ""
    domain = str(action.get("domain") or "").strip().lower()
    service = str(action.get("service") or "").strip().lower()
    if "." in service:
        service_domain, service = service.split(".", 1)
        domain = domain or service_domain
    domain = domain or entity_domain
    # A generic Home Assistant call acts on whatever its entity is.
    target_domain = entity_domain if domain == "homeassistant" and entity_domain else domain
    params = action.get("params") if isinstance(action.get("params"), dict) else {}

    if service in _QUIETING_SERVICES:
        return SILENT
    if service == "volume_mute":
        return SILENT if params.get("is_volume_muted") is True else UNKNOWN
    if target_domain == "alarm_control_panel":
        return AUDIBLE if service == "alarm_trigger" else SILENT

    state = get_state(entity_id) if callable(get_state) and entity_id else None
    if target_domain == "siren" or entity_domain == "siren" or _declared_siren(action, data, entity_id):
        # Toggling a siren that is sounding can only silence it.
        if service == "toggle" and str(getattr(state, "state", "")).lower() == "on":
            return SILENT
        return AUDIBLE
    if target_domain in _SPEECH_DOMAINS or target_domain == "media_player":
        return AUDIBLE
    if target_domain == "notify" and service.startswith("alexa_media"):
        return AUDIBLE
    if target_domain in _SILENT_DOMAINS:
        return SILENT
    if _named_as_sounder(action, entity_id, state):
        if service == "toggle" and str(getattr(state, "state", "")).lower() == "on":
            return SILENT
        return AUDIBLE
    return UNKNOWN


def duress_sound_block_active(data, alarm_entity=None) -> bool:
    """Whether automations must stay quiet right now.

    Read at each step, so it covers a run that started before duress did and
    a restart during the incident. Only an explicit ``False`` turns it off. A
    duress source configured to trigger the alarm is loud by choice.
    """
    if not isinstance(data, dict):
        return False
    security = data.get("security")
    sos = security.get("sos") if isinstance(security, dict) else None
    if isinstance(sos, dict) and sos.get(BLOCK_SETTING, True) is False:
        return False
    if getattr(alarm_entity, "_duress_disarm_pending", False) is True:
        return True
    runtime = data.get("security_runtime")
    if not isinstance(runtime, dict) or runtime.get("sos_active") is not True:
        return False
    behavior = str(runtime.get("sos_behavior") or "").strip().lower()
    if behavior == "trigger_alarm":
        return False
    return (
        str(runtime.get("sos_profile") or "").strip().lower() == "duress"
        or behavior in _DURESS_BEHAVIORS
    )


def run_may_make_sound(context, alarm_state) -> bool:
    """Runs that keep their sound during duress.

    A manual test is a person's own choice. A reaction to the alarm really
    being triggered is a real alarm, which must never be silenced.
    """
    context = context if isinstance(context, dict) else {}
    reason = context.get("reason")
    if reason in _MANUAL_REASONS:
        return True
    return (
        reason == "alarm_reaction"
        and context.get("trigger") == "triggered"
        and alarm_state == "triggered"
    )


def unclassified_sound_actions(data, get_state=None) -> dict:
    """Enabled automation steps RUBISE cannot classify, for the admin panel."""
    manager = data.get("sensor_manager") if isinstance(data, dict) else None
    recipes = manager.get("recipes") if isinstance(manager, dict) else None
    recipes = recipes if isinstance(recipes, dict) else {}
    count = 0
    items: list[dict] = []
    for collection in ("alarm_reactions", "action_schedules", "vacation_schedules", "alarm_schedules", "action_tags"):
        records = recipes.get(collection)
        for record in records if isinstance(records, list) else ():
            if not isinstance(record, dict) or record.get("enabled", True) is False:
                continue
            seen: set[tuple[str, str]] = set()
            for key in _ACTION_LIST_KEYS:
                actions = record.get(key)
                actions = [actions] if isinstance(actions, dict) else actions
                for action in actions if isinstance(actions, list) else ():
                    # This feeds the admin panel, so a bad record must not break it.
                    if not isinstance(action, dict) or classify_action_sound(action, data, get_state) != UNKNOWN:
                        continue
                    target = str(action.get("entity_id") or action.get("event_type") or "")[:128]
                    identity = (str(action.get("service") or action.get("type") or ""), target)
                    if identity in seen:
                        continue
                    seen.add(identity)
                    count += 1
                    if len(items) < REVIEW_ITEM_LIMIT:
                        items.append({
                            "name": str(record.get("label") or record.get("name") or record.get("id") or "")[:160],
                            "target": target,
                        })
    notifications = data.get("notifications") if isinstance(data, dict) else None
    devices = notifications.get("devices") if isinstance(notifications, dict) else None
    for target_id, target in devices.items() if isinstance(devices, dict) else ():
        if _mirror_receives_duress(target):
            count += 1
            if len(items) < REVIEW_ITEM_LIMIT:
                items.append({
                    "name": str(target.get("name") or target_id)[:160],
                    "target": str(target_id)[:128],
                })
    return {"count": count, "items": items}


def _mirror_receives_duress(target) -> bool:
    """An event output that repeats duress notices can drive anything."""
    if (
        not isinstance(target, dict)
        or target.get("event_output_mode") != "notification_mirror"
        or target.get("enabled", True) is False
    ):
        return False
    raw_categories = target.get("mirror_categories")
    raw_event_types = target.get("mirror_event_types")
    categories = {str(value) for value in raw_categories} if isinstance(raw_categories, list) else set()
    event_types = {str(value).lower() for value in raw_event_types} if isinstance(raw_event_types, list) else set()
    return (
        not (categories or event_types)
        or "sos_duress" in categories
        or any("sos" in value or "duress" in value for value in event_types)
    )
