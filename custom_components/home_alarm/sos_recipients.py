"""Who each way of raising SOS would really reach. Administrators only.

Every answer comes from the same route resolver that delivers a real incident,
so this check cannot drift from what happens in an emergency. Nothing here
writes, sends or changes the alarm, except ``async_send_safe_test``, which sends
one plainly labelled test notice to the phones this check names.
"""

from __future__ import annotations

import asyncio
import copy
import time
from typing import Any
from uuid import uuid4

from .escalation_manager import normalize_escalation_schema
from .mobile_device_manager import sos_button_granted
from .notification_device_lifecycle import notification_target_is_enabled
from .notification_subscriptions import direct_event_opted_out
from .notification_targets import (
    TARGET_MOBILE_APP,
    TARGET_RUBISE_NATIVE_APP,
    alarm_panel_target_ids,
    normalize_target_type,
    resolve_duress_origin,
    same_phone_target_ids,
)
from .user_absence import no_access_target_codes, user_no_access_code
from .notifications import (
    _is_notification_mirror,
    all_group_target_ids,
    assigned_user_target_ids,
    async_send_notification,
    find_alarm_user,
    resolve_notification_route,
    security_admin_member_ids,
    target_user_ids,
    without_same_phone_companions,
)

SAFE_TEST_COOLDOWN_SECONDS = 15
SAFE_TEST_STATUS_SECONDS = 15 * 60
MAX_SAFE_TEST_RESULTS = SAFE_TEST_STATUS_SECONDS // SAFE_TEST_COOLDOWN_SECONDS
_COOLDOWN_KEY = "sos_safe_test_last_at"
_TEST_RESULTS_KEY = "sos_safe_test_results"


def _mapping(value: Any) -> dict:
    return value if isinstance(value, dict) else {}


def _draft_rule(draft: dict | None) -> dict | None:
    """The rule an unsaved target choice would produce when saved."""
    targets = _mapping(draft).get("notification_targets")
    if not isinstance(targets, dict):
        return None
    groups = [str(item) for item in targets.get("groups") or []]
    devices = [str(item) for item in targets.get("devices") or []]
    users = target_user_ids(targets)
    return {
        "enabled": bool(groups or devices or users),
        "target": {"groups": groups, "devices": devices, "users": users},
    }


def _target_owner(target: Any) -> str:
    row = _mapping(target)
    security = _mapping(row.get("companion_security"))
    return str(security.get("assigned_user_id") or row.get("rubise_assigned_user_id") or "").strip()


def _app_kind(target_id: str, row: dict) -> str:
    """"rubise_app", "companion_app" or "other", for labelling a recipient."""
    kind = normalize_target_type(
        row.get("target_type"), device_id=str(target_id), service=str(row.get("service") or ""),
    )
    if kind == TARGET_RUBISE_NATIVE_APP:
        return "rubise_app"
    if kind == TARGET_MOBILE_APP:
        return "companion_app"
    return "other"


def _user_name(storage, user_id: str) -> str:
    user = find_alarm_user(storage, user_id)
    return str(user.get("name") or "") if isinstance(user, dict) else ""


def _chosen_people(storage, devices: dict, draft: dict | None) -> list[dict]:
    """Each person SOS notifies directly, and whether any phone reaches them."""
    targets = _mapping(draft).get("notification_targets") if draft else None
    if not isinstance(targets, dict):
        rule = _mapping(_mapping(_mapping(storage.data.get("notifications")).get("rules")).get("sos_triggered"))
        targets = _mapping(rule.get("target"))
    people = []
    for user_id in target_user_ids(targets):
        user = find_alarm_user(storage, user_id)
        enabled = not user_no_access_code(user)
        phones = assigned_user_target_ids(storage, devices, user_id, mutate=False)
        people.append({
            "id": user_id,
            "name": _user_name(storage, user_id) or user_id,
            "device_ids": phones,
            # Warn: this person was chosen but nothing will reach them.
            "reachable": bool(phones),
            "reason": "" if phones else ("user_disabled" if not enabled else "no_device"),
        })
    return people


def _phone_ids(devices: dict) -> list[str]:
    return sorted({
        str(row["rubise_mobile_device_id"]).strip()
        for row in devices.values()
        if isinstance(row, dict) and str(row.get("rubise_mobile_device_id") or "").strip()
    })


def _ways(storage, sos: dict, draft: dict | None) -> list[dict]:
    choice = {**sos, **{key: value for key, value in _mapping(draft).items() if key in {
        "sos_pin_enabled", "duress_pin_enabled", "sos_behavior", "duress_behavior",
    }}}
    sos_behavior = str(choice.get("sos_behavior") or "loud_panic")
    ways: list[dict] = []
    if choice.get("sos_pin_enabled") is True:
        ways.append({"id": "sos_pin", "kind": "sos_pin", "profile": "sos",
                     "behavior": sos_behavior, "phones": None})
    if choice.get("duress_pin_enabled") is not False:
        ways.append({"id": "duress_pin", "kind": "duress_pin", "profile": "duress",
                     "behavior": str(choice.get("duress_behavior") or "silent_duress"), "phones": None})
    for source in choice.get("trigger_sources") or []:
        if not isinstance(source, dict) or source.get("enabled") is False:
            continue
        profile = "duress" if source.get("profile") == "duress" else "sos"
        ways.append({
            "id": f"source:{source.get('id')}", "kind": "source",
            "label": str(source.get("label") or source.get("id") or ""),
            "profile": profile,
            "behavior": str(source.get("behavior") or (
                "silent_duress" if profile == "duress" else sos_behavior
            )),
            "phones": (),
        })
    mobile = _mapping(_mapping(storage.data).get("mobile_app"))
    for device_id, record in sorted(_mapping(mobile.get("devices")).items()):
        if sos_button_granted(record) and record.get("status") == "active":
            ways.append({
                "id": f"phone:{device_id}", "kind": "phone_button",
                "label": str(record.get("admin_alias") or record.get("device_name") or device_id),
                "profile": "sos", "behavior": sos_behavior, "phones": (str(device_id),),
            })
    return ways


def _escalation_contacts(storage, devices: dict, way: dict) -> set[str]:
    """Phones the SOS escalation would really contact. Reads only."""
    data = _mapping(storage.data)
    event_type = "duress_escalation" if way["profile"] == "duress" else "sos_escalation"
    context = {"profile": way["profile"], "behavior": way["behavior"]}
    # Normalized on a copy: this also reads the older escalation settings.
    view = normalize_escalation_schema(copy.deepcopy({
        "escalation": data.get("escalation"), "security": data.get("security"),
    }))
    config = _mapping(view.get("sos"))
    if config.get("enabled") is not True:
        return set()
    targets = _mapping(config.get("targets"))
    groups = _mapping(_mapping(data.get("notifications")).get("groups"))
    wanted: list[str] = [str(item) for item in targets.get("devices") or []]
    for group in targets.get("groups") or []:
        members = all_group_target_ids(devices, event_type, context) if group == "all" else groups.get(group)
        members = [
            str(item) for item in members
            if notification_target_is_enabled(devices.get(str(item)))
        ] if isinstance(members, list) else []
        if group == "security_admin":
            members = security_admin_member_ids(
                storage, devices, members, event_type, context, mutate=False,
            )
        wanted.extend(members)
    for user_id in target_user_ids(targets):
        wanted.extend(assigned_user_target_ids(storage, devices, user_id, mutate=False))
    no_access = no_access_target_codes(storage, devices)
    # As the escalation sends: one alert per phone that RUBISE reaches.
    return without_same_phone_companions(storage, {
        target_id for target_id in wanted
        if target_id not in no_access
        and notification_target_is_enabled(devices.get(target_id))
        and not _is_notification_mirror(target_id, devices.get(target_id))
        and not direct_event_opted_out(_mapping(data.get("notifications")), event_type, context, target_id)
    })


def _check_way(storage, way: dict, devices: dict, enabled: bool, rule_override) -> dict:
    context = {
        "profile": way["profile"], "behavior": way["behavior"],
        "severity": "emergency", "incident_id": "recipient_check",
        "trigger": way["kind"],
    }
    # A PIN can be typed on any phone, so the check covers each one. None is a
    # keypad or sensor, which is not itself told anything.
    phones = _phone_ids(devices) if way["phones"] is None else list(way["phones"])
    origins: list[str | None] = [*phones] if way["kind"] == "phone_button" else [None, *phones]
    named: dict[str, str] = {}
    apps: dict[str, str] = {}
    owner_names: dict[str, str] = {}
    routed: set[str] = set()
    # Nothing is sent while notifications are off, so no escalation can fire.
    escalation = _escalation_contacts(storage, devices, way) if enabled else set()
    fewest: int | None = None
    # A wall panel is nobody's phone, and duress is never shown on one.
    panels = alarm_panel_target_ids(devices)
    for phone in origins:
        origin: set[str] = set()
        if phone is not None:
            origin = same_phone_target_ids(devices, resolve_duress_origin(devices, "pin", {
                "source": "rubise_mobile_direct", "managed_device_id": phone,
            })[1])
        route_ids: set[str] = set()
        if enabled:
            route = resolve_notification_route(
                storage, "sos_triggered", context,
                # Only duress leaves its origin out; an ordinary SOS still
                # tells the phone that raised it, which is not "someone else".
                excluded_ids=origin | panels if way["profile"] == "duress" else (),
                read_only=True,
                rule_override=rule_override,
            )
            route_ids = {
                target_id for target_id in route.target_ids
                if not _is_notification_mirror(target_id, devices.get(target_id))
            }
        routed |= route_ids
        reached = route_ids | (escalation - origin)
        if way["profile"] == "duress":
            reached -= panels
        owners = {_target_owner(devices.get(target_id)) for target_id in origin} - {""}
        others = {
            target_id for target_id in reached - origin - panels
            if not owners or _target_owner(devices.get(target_id)) not in owners
        }
        fewest = len(others) if fewest is None else min(fewest, len(others))
        for target_id in reached:
            row = _mapping(devices.get(target_id))
            named[target_id] = str(row.get("name") or row.get("service") or target_id)
            apps[target_id] = _app_kind(target_id, row)
            owner_names[target_id] = _user_name(storage, _target_owner(row))
    told = fewest or 0
    return {
        "id": way["id"],
        "kind": way["kind"],
        "label": way.get("label", ""),
        "recipients": [
            {
                "id": target_id, "name": named[target_id],
                # Two phones may share a name: say which app and whose.
                "app": apps[target_id],
                "owner_name": owner_names[target_id],
                # Told only if the incident is still open after the delay.
                **({"via_escalation": True} if target_id not in routed else {}),
            }
            for target_id in sorted(named, key=lambda key: (named[key].lower(), key))
        ],
        "others_count": told,
        "no_one_else": told == 0,
    }


def sos_recipient_check(storage, *, draft: dict | None = None) -> dict:
    """Who would be told for each way SOS can start. Reads only."""
    data = _mapping(storage.data)
    notifications = _mapping(data.get("notifications"))
    devices = _mapping(notifications.get("devices"))
    sos = _mapping(_mapping(data.get("security")).get("sos"))
    enabled = notifications.get("enabled") is True
    rule_override = _draft_rule(draft)
    ways = [
        _check_way(storage, way, devices, enabled, rule_override)
        for way in _ways(storage, sos, draft)
    ]
    people = _chosen_people(storage, devices, draft)
    return {
        "schema_version": 1,
        "notifications_enabled": enabled,
        "ways": ways,
        "no_one_else": any(way["no_one_else"] for way in ways),
        "people": people,
        "people_without_phone": [person for person in people if not person["reachable"]],
    }


def safe_test_targets(storage, *, draft: dict | None = None) -> dict[str, str]:
    """Everyone an ordinary SOS would reach, without mirrors. Reads only."""
    data = _mapping(storage.data)
    notifications = _mapping(data.get("notifications"))
    if notifications.get("enabled") is not True:
        return {}
    devices = _mapping(notifications.get("devices"))
    route = resolve_notification_route(
        storage, "sos_triggered",
        {"profile": "sos", "behavior": "loud_panic", "severity": "emergency",
         "incident_id": "recipient_check", "test": True},
        read_only=True,
        rule_override=_draft_rule(draft),
    )
    return {
        target_id: str(_mapping(devices.get(target_id)).get("name") or target_id)
        for target_id in sorted(route.target_ids)
        if not _is_notification_mirror(target_id, devices.get(target_id))
    }


def _prune_safe_tests(tests: dict, now: float) -> None:
    for test_id, test in tuple(tests.items()):
        if test["expires_at"] <= now:
            del tests[test_id]


def sos_safe_test_status(hass, storage, test_id: str) -> dict | None:
    """Project receipt status for a recent test without sending another notice."""
    tests = hass.data.get("home_alarm", {}).get(_TEST_RESULTS_KEY, {})
    _prune_safe_tests(tests, time.monotonic())
    test = tests.get(test_id)
    if test is None:
        return None

    receipt_ids = test["receipt_ids"]
    pending = set(receipt_ids.values())
    history = _mapping(_mapping(storage.data.get("notifications")).get("history"))
    records = history.get("records")
    confirmed = {
        row["id"] for row in (records if pending and isinstance(records, list) else ())
        if isinstance(row, dict) and row.get("id") in pending
        and row.get("receipt_state") in {"receipt_confirmed", "receipt_confirmed_late"}
        and row.get("receipt_confirmed_at")
    }
    results = [
        {**row, "outcome": "received", "receipt_confirmed": True}
        if receipt_ids.get(row["id"]) in confirmed else dict(row)
        for row in test["results"]
    ]
    payload = {"ok": any(row["outcome"] in {"sent", "received"} for row in results), "results": results}
    if confirmed != pending:
        payload["test_id"] = test_id
    return payload


async def async_send_safe_test(hass, storage, *, draft: dict | None = None) -> dict:
    """Send a labelled test notice. Never an incident, siren, mirror or alarm."""
    domain = hass.data.setdefault("home_alarm", {})
    now = time.monotonic()
    last = domain.get(_COOLDOWN_KEY)
    if isinstance(last, float) and now - last < SAFE_TEST_COOLDOWN_SECONDS:
        return {"ok": False, "error": "safe_test_cooldown", "results": []}
    targets = safe_test_targets(storage, draft=draft)
    if not targets:
        return {"ok": False, "error": "no_recipients", "results": []}
    domain[_COOLDOWN_KEY] = now
    test_id = uuid4().hex
    context = {
        "sensor": "Safety test",
        "mode": "Test",
        "severity": "info",
        "test": True,
        "force_notification_test": True,
        "source": "sos_safe_test",
        "notification_title": "RUBISE Home Alarm test",
        "notification_message": "This is a safety contact test. No alarm was raised and no action is needed.",
    }
    reports: dict[str, dict] = {}
    failures: set[str] = set()

    async def send(target_id: str) -> None:
        try:
            await async_send_notification(
                hass, storage, "sensor_alert", context,
                target_device_id=target_id,
                delivery_reports=reports,
                _include_mirrors=False,
            )
        except asyncio.CancelledError:
            raise
        except Exception:  # noqa: BLE001 - one phone must not hide another's result
            failures.add(target_id)

    await asyncio.gather(*(send(target_id) for target_id in targets))
    results = []
    receipt_ids = {}
    for target_id, name in targets.items():
        report = _mapping(reports.get(target_id))
        outcome = (
            "failed" if target_id in failures
            else "sent" if report.get("accepted") is True
            else "unknown" if report.get("outcome") == "unknown"
            else "failed"
        )
        results.append({"id": target_id, "name": name, "outcome": outcome})
        if outcome == "sent" and report.get("receipt_supported") and report.get("history_id"):
            receipt_ids[target_id] = report["history_id"]
    finished_at = time.monotonic()
    tests = domain.setdefault(_TEST_RESULTS_KEY, {})
    _prune_safe_tests(tests, finished_at)
    if len(tests) >= MAX_SAFE_TEST_RESULTS:
        del tests[next(iter(tests))]
    tests[test_id] = {
        "results": results, "receipt_ids": receipt_ids,
        "expires_at": finished_at + SAFE_TEST_STATUS_SECONDS,
    }
    return sos_safe_test_status(hass, storage, test_id)
