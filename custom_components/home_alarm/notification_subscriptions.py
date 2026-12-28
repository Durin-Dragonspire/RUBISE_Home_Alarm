"""Per-device choice of which notifications a phone receives.

The rules decide what is sent to whom. On top of that, each device may turn
off an event its groups receive, or turn on an event the rules don't send it,
within what the household's per-event policy allows:

* Safety events (an alarm going off, entry delay, SOS) can never be turned
  off one by one. A device can still stop all alerts with its master switch,
  which removes it from every delivery.
* An administrator can lock more events ("always on") and decide who may turn
  an event on: anyone, administrators only, or nobody.
* A disabled rule is off for everyone; nobody can turn it on.

`effective_subscription` is the only place the answer is worked out. The
sender and the device's own list both use it so they cannot disagree.
"""

from __future__ import annotations

from collections.abc import Callable, Mapping
from dataclasses import dataclass
from typing import Any

try:
    from .notification_device_lifecycle import (
        notification_target_id_is_valid,
        notification_target_is_enabled,
    )
    from .notification_targets import replaced_companion_id
except ImportError:  # loaded on its own (tests, scripts)
    from notification_device_lifecycle import (
        notification_target_id_is_valid,
        notification_target_is_enabled,
    )
    from notification_targets import replaced_companion_id

SUBSCRIPTION_CATEGORIES = (
    "alarm",
    "entry_exit",
    "arming",
    "sensors",
    "device_health",
    "access",
)

OPT_IN_POLICIES = ("anyone", "admins", "none")


@dataclass(frozen=True)
class SubscriptionEvent:
    key: str
    category: str
    # Rule keys consulted in order; the first configured one routes the event.
    rule_keys: tuple[str, ...]
    safety: bool = False
    opt_in: str = "anyone"
    ring_through: bool = False
    # Admin Sensor Alert rules pick their own targets; a phone can only turn
    # them off, not join a rule it is not part of.
    opt_in_supported: bool = True
    # Sent straight to devices a feature already chose (a departure rule, the
    # phone that pressed a button), with no rule. A device can turn it off or
    # pick its mode, but the switch never adds it as a recipient.
    direct: bool = False


SUBSCRIPTION_EVENTS: tuple[SubscriptionEvent, ...] = (
    # Only SOS rings through a phone's own mode by default. A household can
    # still choose it for alarms in the panel; otherwise each phone's
    # per-type or default mode decides how an alarm sounds.
    SubscriptionEvent("alarm_triggered", "alarm", ("alarm_triggered",), safety=True),
    SubscriptionEvent(
        "alarm_still_triggered_reminder",
        "alarm",
        ("alarm_still_triggered_reminder", "reminder_alarm_active", "alarm_triggered"),
        safety=True,
    ),
    SubscriptionEvent("sos_triggered", "alarm", ("sos_triggered",), safety=True, ring_through=True),
    SubscriptionEvent("entry_delay_started", "entry_exit", ("entry_delay_started",), safety=True),
    SubscriptionEvent("alarm_armed", "arming", ("alarm_armed",)),
    SubscriptionEvent("alarm_disarmed", "arming", ("alarm_disarmed",)),
    SubscriptionEvent("armed_with_open_sensors", "arming", ("armed_with_open_sensors",)),
    SubscriptionEvent("phone_departure_armed", "arming", (), opt_in_supported=False, direct=True),
    SubscriptionEvent("phone_departure_not_armed", "arming", (), opt_in_supported=False, direct=True),
    SubscriptionEvent("phone_departure_quick_arm_prompt", "arming", (), opt_in_supported=False, direct=True),
    SubscriptionEvent("notification_action_confirmation", "arming", (), opt_in_supported=False, direct=True),
    SubscriptionEvent("sensor_alert", "sensors", (), opt_in_supported=False),
    SubscriptionEvent("sensor_anomaly", "sensors", ("sensor_anomaly",)),
    SubscriptionEvent("sensor_offline", "device_health", ("sensor_offline", "sensor_anomaly")),
    SubscriptionEvent("sensor_battery_low", "device_health", ("sensor_battery_low", "sensor_anomaly")),
    SubscriptionEvent("sensor_tamper", "device_health", ("sensor_tamper", "sensor_anomaly")),
    SubscriptionEvent("failed_pin", "access", ("failed_pin",), opt_in="admins"),
    SubscriptionEvent("locked_out", "access", ("locked_out",), opt_in="admins"),
)

SUBSCRIPTION_EVENTS_BY_KEY: dict[str, SubscriptionEvent] = {event.key: event for event in SUBSCRIPTION_EVENTS}
SUBSCRIPTION_KEYS = frozenset(SUBSCRIPTION_EVENTS_BY_KEY)
SAFETY_SUBSCRIPTION_KEYS = frozenset(event.key for event in SUBSCRIPTION_EVENTS if event.safety)
DIRECT_SUBSCRIPTION_KEYS = frozenset(event.key for event in SUBSCRIPTION_EVENTS if event.direct)

# Rule-routed events whose delivery picks a subscription key. Reminders reach
# their own key whatever alias the sender used.
_EVENT_TYPE_KEYS: dict[str, str] = {
    # The actionable variants are what a household with notification actions
    # actually delivers; they are the same notification for every setting.
    "alarm_triggered_actionable": "alarm_triggered",
    "entry_delay_started_actionable": "entry_delay_started",
    "alarm_still_triggered_reminder_actionable": "alarm_still_triggered_reminder",
    "reminder_alarm_active": "alarm_still_triggered_reminder",
    "alarm_still_active": "alarm_still_triggered_reminder",
    # The same question as Quick Arm: may the alarm be armed now?
    "smart_arm_confirmation": "phone_departure_quick_arm_prompt",
    "phone_departure_arm_success": "phone_departure_armed",
    "phone_departure_arm_blocked": "phone_departure_not_armed",
    "phone_departure_arm_failed": "phone_departure_not_armed",
    "phone_departure_arm_skipped": "phone_departure_not_armed",
    **{
        event: "notification_action_confirmation"
        for event in (
            "notification_action_result", "notification_action_expired",
            "notification_action_no_longer_applies", "alarm_action_disarm_accepted",
            "alarm_action_disarm_rejected", "alarm_action_silence_accepted",
            "alarm_action_silence_rejected", "entry_delay_action_disarm_accepted",
            "entry_delay_action_disarm_rejected", "sos_action_clear_accepted",
            "sos_action_clear_rejected", "sos_action_acknowledge_accepted",
            "sos_action_acknowledge_rejected",
        )
    },
}

# Delivery variants that use a type's mode but are not filtered by its
# subscription: who receives an SOS is decided before these names exist.
# Escalations use the mode the phone chose for the incident they escalate;
# their recipients come from the escalation settings, not subscriptions.
_MODE_ONLY_EVENT_KEYS: dict[str, str] = {
    **{
        event: "sos_triggered"
        for event in (
            "sos_incident_created", "sos_incident_created_actionable",
            "sos_still_active_reminder", "sos_still_active_reminder_actionable",
            "duress_incident_created", "duress_incident_created_actionable",
            "duress_still_active_reminder", "duress_still_active_reminder_actionable",
            "sos_escalation", "duress_escalation",
        )
    },
    "alarm_escalation": "alarm_triggered",
}

AdminCheck = Callable[[str, dict], bool]


def subscription_key_for(event_type: str, context: Mapping | None = None) -> str | None:
    """The subscription an event belongs to, or None if devices can't filter it."""
    ctx = context if isinstance(context, Mapping) else {}
    if event_type == "alarm_triggered" and ctx.get("is_reminder"):
        return "alarm_still_triggered_reminder"
    key = _EVENT_TYPE_KEYS.get(event_type, event_type)
    return key if key in SUBSCRIPTION_KEYS else None


def mode_key_for(event_type: str, context: Mapping | None = None) -> str | None:
    """The type whose per-type mode applies to this delivery variant."""
    return subscription_key_for(event_type, context) or _MODE_ONLY_EVENT_KEYS.get(event_type)


def default_event_policy(key: str) -> dict:
    event = SUBSCRIPTION_EVENTS_BY_KEY[key]
    return {"locked": event.safety, "opt_in": event.opt_in, "ring_through": event.ring_through}


def normalize_event_policies(value: Any) -> dict[str, dict]:
    """Known keys only; safety events stay locked whatever is stored."""
    stored = value if isinstance(value, Mapping) else {}
    policies: dict[str, dict] = {}
    for key in SUBSCRIPTION_KEYS:
        raw = stored.get(key) if isinstance(stored.get(key), Mapping) else {}
        policy = default_event_policy(key)
        if isinstance(raw.get("locked"), bool):
            policy["locked"] = raw["locked"]
        if raw.get("opt_in") in OPT_IN_POLICIES:
            policy["opt_in"] = raw["opt_in"]
        if isinstance(raw.get("ring_through"), bool):
            policy["ring_through"] = raw["ring_through"]
        if key in SAFETY_SUBSCRIPTION_KEYS:
            policy["locked"] = True
        policies[key] = policy
    return policies


def event_policy(notifications: Mapping, key: str) -> dict:
    return normalize_event_policies(notifications.get("event_policies"))[key]


def normalize_subscriptions(value: Any) -> dict[str, bool]:
    """A device's own choices: known keys, booleans only."""
    if not isinstance(value, Mapping):
        return {}
    return {str(key): flag for key, flag in value.items() if key in SUBSCRIPTION_KEYS and isinstance(flag, bool)}


def device_choice(devices: Mapping, device_id: str, key: str) -> bool | None:
    """What this phone's owner chose for one event, or None for no choice.

    Turning an event off in the RUBISE app also covers the Companion target
    of the same phone, or the alert would only move to the other app.
    """
    def own(target_id: str) -> bool | None:
        device = devices.get(target_id)
        settings = device.get("settings") if isinstance(device, Mapping) else None
        subscriptions = settings.get("subscriptions") if isinstance(settings, Mapping) else None
        return normalize_subscriptions(subscriptions).get(key)

    for other_id, other in devices.items():
        if (
            replaced_companion_id(devices, other_id) == device_id
            and notification_target_is_enabled(other)
            and own(other_id) is False
        ):
            return False
    return own(device_id)


def direct_event_opted_out(
    notifications: Mapping, event_type: str, context: Mapping | None, device_id: str,
) -> bool:
    """Whether a device explicitly turned off this direct (non-rule) type."""
    key = subscription_key_for(event_type, context)
    if key not in DIRECT_SUBSCRIPTION_KEYS or event_policy(notifications, key)["locked"]:
        return False
    devices = notifications.get("devices") if isinstance(notifications.get("devices"), Mapping) else {}
    return device_choice(devices, device_id, key) is False


def _rule_for(notifications: Mapping, event: SubscriptionEvent, default_rules: Mapping) -> tuple[str | None, Any]:
    rules = notifications.get("rules") if isinstance(notifications.get("rules"), Mapping) else {}
    for candidate in event.rule_keys:
        if candidate in rules:
            return candidate, rules[candidate]
    for candidate in event.rule_keys:
        if candidate in default_rules:
            return candidate, default_rules[candidate]
    return None, None


def rule_recipients(
    notifications: Mapping,
    rule: Any,
    *,
    security_admin_fallback: Callable[[], list[str]],
    user_members: Callable[[str], list[str]] | None = None,
) -> dict[str, list[str]] | None:
    """Enabled devices a rule sends to, each with the groups that include it.

    Mirrors the routing in `async_send_notification`. Returns None when the
    rule is disabled or unusable; an enabled rule without targets sends to
    nobody but still lets devices opt in. "direct" marks a device named in
    the rule.
    """
    devices = notifications.get("devices") if isinstance(notifications.get("devices"), Mapping) else {}
    groups = notifications.get("groups") if isinstance(notifications.get("groups"), Mapping) else {}
    if isinstance(rule, list):
        rule_groups, rule_devices = list(rule), []
    elif isinstance(rule, Mapping):
        if not rule.get("enabled", True):
            return None
        target = rule.get("target") if isinstance(rule.get("target"), Mapping) else {}
        rule_groups = list(target.get("groups") or [])
        rule_devices = list(target.get("devices") or [])
        rule_users = [str(value) for value in (target.get("users") or []) if str(value or "").strip()]
    else:
        return None
    if isinstance(rule, list):
        rule_users = []

    def usable(device_id: str) -> bool:
        return notification_target_id_is_valid(device_id) and notification_target_is_enabled(devices.get(device_id))

    recipients: dict[str, list[str]] = {}
    for group in rule_groups:
        group_id = str(group or "").strip()
        if group_id == "all":
            members = [str(device_id) for device_id in devices if usable(str(device_id))]
        else:
            members = [str(device_id) for device_id in (groups.get(group_id) or []) if usable(str(device_id))]
            if group_id == "security_admin" and not members:
                members = list(security_admin_fallback())
        for device_id in members:
            recipients.setdefault(device_id, []).append(group_id)
    for device_id in rule_devices:
        if usable(str(device_id)):
            recipients.setdefault(str(device_id), []).append("direct")
    # A person named in the rule: their phones receive it "as" that person.
    for user_id in rule_users if user_members is not None else []:
        for device_id in user_members(user_id):
            if usable(str(device_id)):
                recipients.setdefault(str(device_id), []).append(f"user:{user_id}")
    return recipients


def effective_subscription(
    notifications: Mapping,
    device_id: str,
    key: str,
    *,
    default_rules: Mapping,
    is_admin: AdminCheck,
    security_admin_fallback: Callable[[], list[str]],
    targeted_override: list[str] | None = None,
    user_members: Callable[[str], list[str]] | None = None,
) -> dict:
    """Whether a device receives one event, and whether it may change that.

    `targeted_override` lists the reasons a device is already a recipient for
    sends that pick their own targets (admin Sensor Alert rules).
    """
    event = SUBSCRIPTION_EVENTS_BY_KEY[key]
    devices = notifications.get("devices") if isinstance(notifications.get("devices"), Mapping) else {}
    device = devices.get(device_id) if isinstance(devices.get(device_id), dict) else {}
    choice = device_choice(devices, device_id, key)
    policy = event_policy(notifications, key)

    if event.direct:
        available, via = True, ["direct"]
    elif targeted_override is not None:
        available, via = True, list(targeted_override)
    else:
        _rule_key, rule = _rule_for(notifications, event, default_rules)
        recipients = rule_recipients(
            notifications, rule,
            security_admin_fallback=security_admin_fallback,
            user_members=user_members,
        )
        available = recipients is not None
        via = (recipients or {}).get(device_id, [])
    targeted = bool(via)

    if not event.opt_in_supported or policy["opt_in"] == "none":
        may_opt_in = False
    elif policy["opt_in"] == "admins":
        may_opt_in = is_admin(device_id, device)
    else:
        may_opt_in = True

    if not available:
        on, changeable, reason = False, False, "rule_off"
    elif targeted:
        locked = policy["locked"]
        on = True if locked else choice is not False
        changeable = not locked
        reason = ("safety" if key in SAFETY_SUBSCRIPTION_KEYS else "admin") if locked else "groups"
    else:
        on = choice is True and may_opt_in
        changeable = may_opt_in
        reason = "opt_in" if may_opt_in else ("admins_only" if policy["opt_in"] == "admins" else "not_offered")
    labels = notifications.get("group_labels") if isinstance(notifications.get("group_labels"), Mapping) else {}
    builtin = {"all": "All devices", "security_admin": "Security Admin"}
    return {
        "key": key,
        "category": event.category,
        "on": on,
        "changeable": changeable,
        "reason": reason,
        "targeted": targeted,
        "via": via,
        # What the phone shows ("Because you're in Family").
        "via_labels": [str(labels.get(item) or builtin.get(item) or item) for item in via if item != "direct"],
        "available": available,
        "safety": key in SAFETY_SUBSCRIPTION_KEYS,
        "locked": bool(policy["locked"]) and targeted,
        "choice": choice,
        # The household makes this type ring through the phone's own mode.
        "ring_through": policy["ring_through"] is True,
    }


def device_subscription_rows(
    notifications: Mapping,
    device_id: str,
    *,
    default_rules: Mapping,
    is_admin: AdminCheck,
    security_admin_fallback: Callable[[], list[str]],
    sensor_alert_targets: list[str] | None = None,
    user_members: Callable[[str], list[str]] | None = None,
) -> list[dict]:
    """Every event a device can see in its "What you receive" list."""
    rows = []
    for event in SUBSCRIPTION_EVENTS:
        override = None
        if event.key == "sensor_alert":
            if not sensor_alert_targets:
                continue
            override = sensor_alert_targets
        rows.append(
            effective_subscription(
                notifications,
                device_id,
                event.key,
                default_rules=default_rules,
                is_admin=is_admin,
                security_admin_fallback=security_admin_fallback,
                targeted_override=override,
                user_members=user_members,
            )
        )
    return rows


def apply_subscriptions(
    notifications: Mapping,
    key: str,
    recipients: set[str],
    *,
    is_admin: AdminCheck,
) -> tuple[set[str], set[str]]:
    """Split a delivery into (opted out, opted in) devices for one event.

    `recipients` are the devices the rule already resolved. Locked events
    ignore opt-outs; opt-ins follow the event's policy. Only enabled devices
    are ever added.
    """
    event = SUBSCRIPTION_EVENTS_BY_KEY[key]
    policy = event_policy(notifications, key)
    devices = notifications.get("devices") if isinstance(notifications.get("devices"), Mapping) else {}
    removed: set[str] = set()
    added: set[str] = set()
    for device_id, device in devices.items():
        if not isinstance(device, dict):
            continue
        device_id = str(device_id)
        choice = device_choice(devices, device_id, key)
        if choice is None:
            continue
        if device_id in recipients:
            if choice is False and not policy["locked"]:
                removed.add(device_id)
            continue
        if (
            choice is True
            and event.opt_in_supported
            and policy["opt_in"] != "none"
            and notification_target_id_is_valid(device_id)
            and notification_target_is_enabled(device)
            and (policy["opt_in"] == "anyone" or is_admin(device_id, device))
        ):
            added.add(device_id)
    return removed, added
