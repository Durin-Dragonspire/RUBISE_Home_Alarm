"""Privacy-bounded Activity and Inbox projections for authenticated mobile devices."""

from __future__ import annotations

import base64
import binascii
import hashlib
import json
import unicodedata
from collections import OrderedDict
from datetime import datetime, timedelta, timezone
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

from .activity_coalescer import activity_entry_is_displayable, coalesce_activity_entries
from .mobile_device_manager import MobileDeviceError, MobileDeviceManager
from .mobile_protocol import MobileProtocolError, PROTOCOL_VERSION
from .notification_history import (
    normalize_notification_history_schema,
    public_notification_history_record,
    retained_notification_history_records,
    public_delivery_attempts,
)

MAX_FEED_LIMIT = 100
MAX_ACTIVITY_QUERY_DAYS = 31
MAX_ACTIVITY_SEARCH_LENGTH = 80
MAX_ACTIVITY_CURSOR_LENGTH = 256
MAX_ACTIVITY_PROJECTION_ROWS = 50000
MAX_ACTIVITY_USER_PARTITIONS = 8


def _bounded(value: object, maximum: int = 160) -> str | None:
    if value is None:
        return None
    text = "".join(
        char for char in str(value).strip() if char >= " " and char != "\x7f"
    )
    return text[:maximum] or None


def _timestamp(value: object) -> str | None:
    text = _bounded(value, 48)
    if not text:
        return None
    try:
        parsed = datetime.fromisoformat(text.replace("Z", "+00:00"))
    except ValueError:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc).isoformat(timespec="milliseconds")


def _page(items: list[dict], limit: int, cursor: int) -> dict:
    safe_limit = max(1, min(MAX_FEED_LIMIT, int(limit)))
    safe_cursor = max(0, int(cursor))
    page = items[safe_cursor : safe_cursor + safe_limit]
    next_cursor = safe_cursor + safe_limit
    return {
        "schema_version": PROTOCOL_VERSION,
        "items": page,
        "next_cursor": str(next_cursor) if next_cursor < len(items) else None,
    }


def _parse_query_time(value: object, code: str) -> datetime:
    text = _bounded(value, 48)
    if not text:
        raise MobileProtocolError(code)
    try:
        parsed = datetime.fromisoformat(text.replace("Z", "+00:00"))
    except ValueError as error:
        raise MobileProtocolError(code) from error
    if parsed.tzinfo is None:
        raise MobileProtocolError(code)
    return parsed.astimezone(timezone.utc)


def _cursor_token(item: dict) -> str:
    payload = json.dumps(
        [item["observed_at"], item["id"]], separators=(",", ":")
    ).encode()
    return base64.urlsafe_b64encode(payload).decode().rstrip("=")


def _decode_cursor(value: object) -> tuple[datetime, str]:
    text = _bounded(value, MAX_ACTIVITY_CURSOR_LENGTH)
    if not text:
        raise MobileProtocolError("invalid_activity_cursor")
    try:
        padding = "=" * (-len(text) % 4)
        raw = json.loads(base64.urlsafe_b64decode(text + padding))
        if not isinstance(raw, list) or len(raw) != 2:
            raise ValueError
        observed_at = _parse_query_time(raw[0], "invalid_activity_cursor")
        item_id = str(raw[1])
        if not item_id or len(item_id) > 160:
            raise ValueError
        return observed_at, item_id
    except (ValueError, TypeError, UnicodeDecodeError, binascii.Error) as error:
        raise MobileProtocolError("invalid_activity_cursor") from error


def _search_value(value: object) -> str:
    return unicodedata.normalize("NFKC", str(value or "")).casefold()


def _activity_matches_search(item: dict, query: str) -> bool:
    if not query:
        return True
    haystack = "\n".join(
        _search_value(item.get(key))
        for key in (
            "title",
            "subtitle",
            "state",
            "mode",
            "result",
            "sensor_type",
        )
    )
    return query in haystack


def _activity_period_counts(items: list[dict], home_timezone: str,
                            observed_times: dict[int, datetime] | None = None) -> list[int]:
    try:
        zone = ZoneInfo(home_timezone)
    except (ZoneInfoNotFoundError, ValueError):
        zone = timezone.utc
    counts = [0, 0, 0, 0]
    for item in items:
        observed = (observed_times[id(item)] if observed_times is not None else
                    _parse_query_time(item["observed_at"], "invalid_activity_time"))
        counts[min(3, observed.astimezone(zone).hour // 6)] += 1
    return counts


def _activity_zone(home_timezone: str):
    try:
        return ZoneInfo(home_timezone), home_timezone
    except (ZoneInfoNotFoundError, ValueError):
        return timezone.utc, "UTC"


def _enhanced_activity_page(
    items: list[dict],
    *,
    limit: int,
    start_at: object,
    end_at: object,
    anchor_at: object | None,
    direction: str,
    order: str,
    kinds: object,
    search: object,
    page_cursor: object | None,
    home_timezone: str,
) -> dict:
    start = _parse_query_time(start_at, "invalid_activity_start")
    end = _parse_query_time(end_at, "invalid_activity_end")
    # A 31-day wall-clock selection can be one hour longer across a DST fold.
    if end <= start or end - start > timedelta(
        days=MAX_ACTIVITY_QUERY_DAYS, hours=2
    ):
        raise MobileProtocolError("invalid_activity_range")
    if direction not in {"around", "older", "newer"}:
        raise MobileProtocolError("invalid_activity_direction")
    if order not in {"newest", "oldest"}:
        raise MobileProtocolError("invalid_activity_order")
    if not isinstance(kinds, list) or not kinds or len(kinds) > 2:
        raise MobileProtocolError("invalid_activity_kinds")
    normalized_kinds = {str(value) for value in kinds}
    if not normalized_kinds <= {"sensor", "user_action"}:
        raise MobileProtocolError("invalid_activity_kinds")
    raw_search = str(search or "").strip()
    if len(raw_search) > MAX_ACTIVITY_SEARCH_LENGTH:
        raise MobileProtocolError("invalid_activity_search")
    search_text = _bounded(raw_search, MAX_ACTIVITY_SEARCH_LENGTH) or ""
    normalized_search = _search_value(search_text)
    # Projection timestamps are canonical UTC ISO strings. Parse once for the
    # range, period counts and every cursor comparison; never alter wire rows.
    observed_times = {id(item): datetime.fromisoformat(item["observed_at"]) for item in items}
    filtered = []
    for item in items:
        observed = observed_times[id(item)]
        if (
            start <= observed < end
            and item.get("kind") in normalized_kinds
            and _activity_matches_search(item, normalized_search)
        ):
            filtered.append(item)
    filtered.sort(key=lambda item: (item["observed_at"], item["id"]), reverse=True)
    _zone, effective_home_timezone = _activity_zone(home_timezone)
    counts = _activity_period_counts(filtered, effective_home_timezone, observed_times)
    safe_limit = max(1, min(50, int(limit)))
    boundary = _decode_cursor(page_cursor) if page_cursor else None
    anchor = (
        _parse_query_time(anchor_at, "invalid_activity_anchor")
        if anchor_at is not None
        else end
    )

    def item_key(item: dict) -> tuple[datetime, str]:
        return (
            observed_times[id(item)],
            str(item["id"]),
        )

    if direction == "older":
        edge = boundary or (anchor, "\uffff")
        candidates = [item for item in filtered if item_key(item) < edge]
        selected = candidates[:safe_limit]
    elif direction == "newer":
        edge = boundary or (anchor, "")
        candidates = [item for item in filtered if item_key(item) > edge]
        selected = candidates[-safe_limit:]
    else:
        # Split at one deterministic key boundary so equal timestamps never
        # appear on both sides of the initial window.
        split = next(
            (
                index
                for index, item in enumerate(filtered)
                if item_key(item) < (anchor, "\uffff")
            ),
            len(filtered),
        )
        start_index = max(0, split - safe_limit // 2)
        end_index = min(len(filtered), start_index + safe_limit)
        start_index = max(0, end_index - safe_limit)
        selected = filtered[start_index:end_index]

    if order == "oldest":
        selected.reverse()
    selected_keys = [item_key(item) for item in selected]
    newest = max(selected_keys) if selected_keys else None
    oldest = min(selected_keys) if selected_keys else None
    newer_available = newest is not None and any(item_key(item) > newest for item in filtered)
    older_available = oldest is not None and any(item_key(item) < oldest for item in filtered)
    newest_item = max(selected, key=item_key) if selected else None
    oldest_item = min(selected, key=item_key) if selected else None
    return {
        "schema_version": PROTOCOL_VERSION,
        "items": selected,
        "next_cursor": None,
        "activity_query_supported": True,
        "home_time_zone": effective_home_timezone,
        "range_start": start.isoformat(timespec="milliseconds"),
        "range_end": end.isoformat(timespec="milliseconds"),
        "period_counts": counts,
        "older_cursor": _cursor_token(oldest_item) if older_available else None,
        "newer_cursor": _cursor_token(newest_item) if newer_available else None,
    }


def _active_device(
    devices: MobileDeviceManager, profile_id: str, ha_user_id: str
) -> dict:
    record = devices.require_for_connection(profile_id, ha_user_id)
    # An approved Alarm Panel belongs to the home, not to a person.
    panel = (record.get("usage_profile") == "shared_alarm_interface"
             and record.get("approved_usage_profile") == "shared_alarm_interface")
    if record.get("status") != "active" or not (record.get("assigned_user_id") or panel):
        raise MobileProtocolError("device_not_active")
    return record


def _sensor_activity_projection(storage) -> list[dict]:
    items: list[dict] = []
    repeated: dict[str, int] = {}

    activity_rows: list[dict] = []
    for day, rows in (storage.data.get("activity_log") or {}).items():
        if not isinstance(rows, list):
            continue
        for index, row in enumerate(rows):
            if not activity_entry_is_displayable(row):
                continue
            projected = dict(row)
            projected["_mobile_day"] = str(day)
            projected["_mobile_index"] = index
            activity_rows.append(projected)

    config = (
        storage.get_activity_coalescing()
        if hasattr(storage, "get_activity_coalescing")
        else storage.data.get("activity_coalescing", {})
    )
    managed = storage.data.get("sensor_manager", {}).get("sensors", {})
    activity_rows = coalesce_activity_entries(
        activity_rows,
        config,
        sensors_by_id=managed if isinstance(managed, dict) else {},
    )

    for row in activity_rows:
        observed_at = _timestamp(row.get("session_end") or row.get("ts"))
        if not observed_at:
            continue
        sensor_name = _bounded(row.get("sensor_name")) or "Sensor"
        event = _bounded(row.get("event"), 80) or "activity"
        sensor_id = _bounded(row.get("sensor_id"), 128)
        try:
            repeat_count = max(1, min(10000, int(row.get("repeat_count") or 1)))
        except (TypeError, ValueError):
            repeat_count = 1
        try:
            duration_seconds = max(
                0, min(3600, int(row.get("duration_seconds") or 0))
            )
        except (TypeError, ValueError):
            duration_seconds = 0
        coalesced = row.get("coalesced") is True and repeat_count > 1
        session_start = _timestamp(row.get("session_start")) or observed_at
        item_id = hashlib.sha256(
            f"sensor\0{session_start}\0{observed_at}\0{sensor_id or ''}\0{event}\0{repeat_count}".encode()
        ).hexdigest()[:32]
        # A door can open and close within one second. Only the later twin gets
        # a new ID, so events a phone already has keep theirs.
        repeated[item_id] = occurrence = repeated.get(item_id, 0) + 1
        if occurrence > 1:
            item_id = hashlib.sha256(f"{item_id}\0{occurrence}".encode()).hexdigest()[:32]
        items.append(
            {
                "id": item_id,
                "kind": "sensor",
                "observed_at": observed_at,
                "title": sensor_name,
                "subtitle": event.replace("_", " "),
                # Raw key so apps can localize; title/subtitle stay for search.
                "event": event,
                "sensor_id": sensor_id,
                "sensor_type": _bounded(row.get("sensor_type"), 64),
                "state": _bounded(row.get("state"), 80),
                "mode": _bounded(row.get("mode"), 80),
                "severity": "normal",
                "coalesced": coalesced,
                "repeat_count": repeat_count,
                "duration_seconds": duration_seconds,
            }
        )
    return items


def _user_activity_projection(storage, assigned_user_id: str) -> list[dict]:
    # A panel has nobody assigned; an empty id would match unattributed rows.
    if not assigned_user_id:
        return []
    items: list[dict] = []
    seen_correlations: set[str] = set()
    for day, rows in (storage.data.get("user_activity_log") or {}).items():
        if not isinstance(rows, list):
            continue
        for index, row in enumerate(rows):
            if not isinstance(row, dict):
                continue
            attributed_ids = {
                str(row.get("user_id") or ""),
                str(row.get("actor_user_id") or ""),
                str(row.get("subject_user_id") or ""),
            }
            if assigned_user_id not in attributed_ids:
                continue
            observed_at = _timestamp(row.get("ts"))
            action = _bounded(row.get("action"), 80)
            if not observed_at or not action:
                continue
            correlation_id = _bounded(row.get("correlation_id"), 160)
            if correlation_id and correlation_id in seen_correlations:
                continue
            if correlation_id:
                seen_correlations.add(correlation_id)
            result = _bounded(row.get("result"), 40) or "unknown"
            item_id = hashlib.sha256(
                f"user\0{correlation_id or day}\0{index if not correlation_id else ''}\0{observed_at}\0{action}".encode()
            ).hexdigest()[:32]
            items.append(
                {
                    "id": item_id,
                    "kind": "user_action",
                    "observed_at": observed_at,
                    "title": action.replace("_", " "),
                    "subtitle": result.replace("_", " "),
                    # Raw key so apps can localize; title/subtitle stay for search.
                    "action": action,
                    "result": result,
                    "source_channel": _bounded(row.get("source_channel"), 48),
                    "source_device_id": _bounded(row.get("source_device_id"), 128),
                    "correlation_id": correlation_id,
                    "incident_id": _bounded(row.get("incident_id") or row.get("alarm_incident_id"), 160),
                    "severity": "normal" if result == "success" else "warning",
                }
            )

    return items


def _activity_projections(storage, assigned_user_id: str) -> list[dict]:
    # Count raw rows too: coalescing must not conceal an oversized input.
    raw_count = sum(
        len(rows)
        for key in ("activity_log", "user_activity_log")
        for rows in (storage.data.get(key) or {}).values()
        if isinstance(rows, list)
    )
    generation = None
    if raw_count <= MAX_ACTIVITY_PROJECTION_ROWS:
        generation_reader = getattr(storage, "mobile_activity_generation", None)
        if callable(generation_reader):
            generation = generation_reader()
    if generation is None:
        # Never retain an old generation while bypassing an unreliable source.
        if hasattr(storage, "_mobile_activity_projections"):
            storage._mobile_activity_projections = None
        return _sensor_activity_projection(storage) + _user_activity_projection(storage, assigned_user_id)

    cache = getattr(storage, "_mobile_activity_projections", None)
    if cache is None or cache["generation"] != generation:
        cache = {"generation": generation, "sensors": _sensor_activity_projection(storage),
                 "users": OrderedDict()}
        storage._mobile_activity_projections = cache
    users = cache["users"]
    if assigned_user_id in users:
        actions = users.pop(assigned_user_id)
    else:
        actions = _user_activity_projection(storage, assigned_user_id)
    retained = len(cache["sensors"]) + sum(len(rows) for rows in users.values())
    while users and (len(users) >= MAX_ACTIVITY_USER_PARTITIONS or
                     retained + len(actions) > MAX_ACTIVITY_PROJECTION_ROWS):
        _user, evicted = users.popitem(last=False)
        retained -= len(evicted)
    if retained + len(actions) <= MAX_ACTIVITY_PROJECTION_ROWS:
        users[assigned_user_id] = actions
    return cache["sensors"] + actions


def mobile_activity_feed(
    storage,
    devices: MobileDeviceManager,
    profile_id: str,
    ha_user_id: str,
    *,
    limit: int = 50,
    cursor: int = 0,
    start_at: object | None = None,
    end_at: object | None = None,
    anchor_at: object | None = None,
    direction: str = "around",
    order: str = "newest",
    kinds: object = None,
    search: object = "",
    page_cursor: object | None = None,
    home_timezone: str = "UTC",
) -> dict:
    """Return sensor activity plus the assigned user's actions (none on a panel)."""
    device = _active_device(devices, profile_id, ha_user_id)
    # Normalize before reading the generation; config defaults affect coalescing.
    if hasattr(storage, "get_activity_coalescing"):
        storage.get_activity_coalescing()
    items = _activity_projections(storage, str(device.get("assigned_user_id") or ""))
    if start_at is not None or end_at is not None:
        if start_at is None or end_at is None:
            raise MobileProtocolError("invalid_activity_range")
        result = _enhanced_activity_page(
            items,
            limit=limit,
            start_at=start_at,
            end_at=end_at,
            anchor_at=anchor_at,
            direction=direction,
            order=order,
            kinds=kinds if kinds is not None else ["sensor", "user_action"],
            search=search,
            page_cursor=page_cursor,
            home_timezone=home_timezone,
        )
    else:
        items.sort(key=lambda item: item["observed_at"], reverse=True)
        result = _page(items, limit, cursor)
    # Callers must never receive mutable references into retained projections.
    result["items"] = [dict(item) for item in result["items"]]
    return result


def _notification_belongs_to(record: dict, aliases: set[str]) -> bool:
    candidates = {
        str(record.get("expected_mobile_device_id") or ""),
        str(record.get("resolved_device_id") or ""),
        *(
            str(value)
            for value in record.get("receipt_device_aliases", [])
            if isinstance(value, (str, int))
        ),
    }
    return bool(aliases.intersection(candidates - {""}))


_MOBILE_RECEIPT_STAGES = frozenset(
    {"app_received", "displayed", "opened", "dismissed", "action_selected"}
)


def _mobile_receipt_timeline(record: dict) -> list[dict]:
    """Return bounded receipt facts without runtime idempotency fingerprints."""
    raw_timeline = record.get("mobile_receipt_timeline")
    if not isinstance(raw_timeline, list):
        return []
    timeline: list[dict] = []
    for raw in raw_timeline[-32:]:
        if not isinstance(raw, dict):
            continue
        stage = _bounded(raw.get("stage"), 32)
        observed_at = _timestamp(raw.get("observed_at"))
        platform = _bounded(raw.get("platform"), 16)
        if stage not in _MOBILE_RECEIPT_STAGES or not observed_at:
            continue
        timeline.append(
            {
                "stage": stage,
                "observed_at": observed_at,
                "platform": platform if platform in {"android", "ios"} else None,
                "action_selected": bool(raw.get("action_selected")),
                **({"execution_context": raw["execution_context"]} if raw.get("execution_context")
                   in {"foreground", "background", "unknown"} else {}),
            }
        )
    return timeline


def _message_preview(record: dict) -> tuple[str | None, str | None, str | None]:
    preview = record.get("message_preview")
    if not isinstance(preview, dict):
        return None, None, None
    return (
        _bounded(preview.get("title"), 180),
        _bounded(preview.get("subtitle"), 180),
        _bounded(preview.get("message"), 500),
    )


def mobile_notification_feed(
    storage,
    devices: MobileDeviceManager,
    profile_id: str,
    ha_user_id: str,
    *,
    limit: int = 50,
    cursor: int = 0,
    include_device_notices: bool = False,
) -> dict:
    """Return only sanitized notification deliveries correlated to this device."""
    device = _active_device(devices, profile_id, ha_user_id)
    aliases = {
        str(value)
        for value in (
            device.get("device_id"),
            device.get("ha_registration_id"),
            device.get("profile_id"),
        )
        if value
    }
    history = normalize_notification_history_schema(storage.data)
    items: list[dict] = []
    eligible: list[dict] = []
    alert_store = getattr(storage, "_device_alert_store", None)
    alert_data = (alert_store.data if alert_store else storage.data.get("device_sensor_alerts", {})) if include_device_notices else {}
    change_notice_ids = {f"device_alert_notice_{notice['id']}" for notice in alert_data.get("change_notices", {}).values()
                         if notice.get("owner_device_id") == device.get("device_id")}
    for raw in retained_notification_history_records(history):
        if not isinstance(raw, dict) or not _notification_belongs_to(raw, aliases):
            continue
        if raw.get("hidden_from_origin_feed") is True:
            continue
        if str(raw.get("id", "")).startswith("device_alert_notice_") and (
            not include_device_notices or raw.get("id") in change_notice_ids
        ):
            continue
        observed_at = _timestamp(raw.get("created_at"))
        item_id = _bounded(raw.get("id"), 160)
        if not observed_at or not item_id:
            continue
        eligible.append({"observed_at": observed_at, "id": item_id, "raw": raw})
    language = "en"
    if include_device_notices:
        language = next((target.get("settings", {}).get("language", "en")
            for target in storage.data.get("notifications", {}).get("devices", {}).values()
            if target.get("rubise_profile_id") == profile_id), "en")
        for notice in alert_data.get("change_notices", {}).values():
            if notice.get("owner_device_id") == device.get("device_id"):
                eligible.append({"observed_at": notice["created_at"], "notice": notice})
    # Stable sorting retains history-before-notice order for equal timestamps.
    eligible.sort(key=lambda item: item["observed_at"], reverse=True)
    result = _page(eligible, limit, cursor)
    for candidate in result["items"]:
        if "notice" in candidate:
            from .device_sensor_alerts import notice_text
            notice = candidate["notice"]
            title, body = notice_text(notice, language)
            items.append({"id": f"device_alert_notice_{notice['id']}", "kind": "notification",
                "observed_at": notice["created_at"], "title": title, "body": body,
                "subtitle": notice["rule_name"], "event_type": "device_alert_admin_change",
                "severity": "warning", "status": notice.get("delivery_state", "pending"),
                "device_alert_rule_id": notice["rule_id"], "device_alert_notice_id": notice["id"],
                "content_locale": language})
            continue
        raw = candidate["raw"]
        observed_at = candidate["observed_at"]
        item_id = candidate["id"]
        record = public_notification_history_record(raw)
        event_type = _bounded(record.get("event_type"), 80) or "notification"
        try:
            from .notification_templates import render_name_free_speech
        except ImportError:
            from notification_templates import render_name_free_speech
        name_free = render_name_free_speech(
            str(record.get("language") or "en"), event_type,
            record.get("speech_timing") if isinstance(record.get("speech_timing"), dict) else {},
        )
        status = _bounded(record.get("status"), 32) or "pending"
        preview_title, preview_subtitle, preview_body = _message_preview(record)
        target_name = _bounded(
            record.get("requested_target_name") or record.get("resolved_device_name"),
            160,
        )
        interaction_state = _bounded(record.get("interaction_state"), 48)
        # History stores duress under the shared SOS category. The app refuses
        # to read a "duress" row aloud, so the row must say what it is.
        duress = raw.get("duress") is True
        items.append(
            {
                "id": item_id,
                "kind": "notification",
                "observed_at": observed_at,
                # Message Editor content is already resolved by RUBISE. Preserve it
                # exactly when history previews are enabled; otherwise use only a
                # metadata label derived from the canonical event type.
                "title": preview_title or event_type.replace("_", " "),
                "subtitle": preview_subtitle,
                "body": preview_body,
                "event_type": event_type,
                "content_locale": _bounded(record.get("language"), 40),
                "speech_name_free": None if duress else name_free,
                "category": "duress" if duress else _bounded(record.get("category"), 80),
                "target": target_name,
                "target_type": _bounded(record.get("requested_target_type"), 40),
                "status": status,
                "severity": _bounded(record.get("severity"), 32) or "normal",
                "delivery_status": _bounded(record.get("device_delivery_status"), 40),
                "receipt_state": _bounded(record.get("receipt_state"), 48),
                "interaction_state": interaction_state,
                "action_label": _bounded(record.get("interaction_action_label"), 120),
                "action_outcome": _bounded(
                    record.get("action_result") or record.get("arm_result"), 80
                ),
                "action_outcome_reason": _bounded(
                    record.get("action_result_reason"), 120
                ),
                "failure_message": _bounded(record.get("failure_message_safe"), 240),
                "incident_id": _bounded(record.get("incident_id"), 160),
                "receipt_timeline": _mobile_receipt_timeline(raw),
                "delivery_attempts": public_delivery_attempts(raw),
            }
        )
    result["items"] = items
    result["message_previews_enabled"] = bool(history.get("store_message_preview"))
    result["retention_days"] = int(history.get("retention_days") or 7)
    return result
