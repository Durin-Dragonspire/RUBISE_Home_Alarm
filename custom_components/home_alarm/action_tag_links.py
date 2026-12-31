"""Which real tag an action tag belongs to.

Kept apart from the recipe rules, so that personal tags can check that a code
isn't used for both.
"""

from __future__ import annotations

import hmac
import re
import secrets
from typing import Any
from urllib.parse import urlsplit

COLLECTION = "action_tags"
LABEL_URL = "https://rubise.eu/t#"
_CODE_RE = re.compile(r"[A-Za-z0-9_-]{22}")
_LINK_TYPES = frozenset({"rubise", "home_assistant", "scan"})


def link_of(record: dict) -> dict | None:
    value = record.get("link")
    if not isinstance(value, dict) or value.get("type") not in _LINK_TYPES:
        return None
    text = str(value.get("value") or "")
    if not text or len(text) > 512:
        return None
    return {"type": value["type"], "value": text}


def records(storage) -> list[dict]:
    recipes = (storage.data.get("sensor_manager") or {}).get("recipes") or {}
    rows = recipes.get(COLLECTION)
    return [row for row in rows if isinstance(row, dict)] if isinstance(rows, list) else []


# ── Codes ──────────────────────────────────────────────────────────────────


def new_link() -> dict:
    return {"type": "rubise", "value": secrets.token_urlsafe(16)}


def label_url(raw: dict) -> str | None:
    """Return what a RUBISE sticker or label holds. Administrators only."""
    link = link_of(raw)
    return f"{LABEL_URL}{link['value']}" if link and link["type"] == "rubise" else None


def rubise_code(value: str) -> str | None:
    """Return the code in a RUBISE label's link."""
    try:
        parsed = urlsplit(str(value or "").strip())
        port = parsed.port
    except ValueError:
        return None
    if (
        parsed.scheme != "https" or parsed.hostname != "rubise.eu" or parsed.username is not None
        or parsed.password is not None or port not in (None, 443)
        or parsed.path.rstrip("/") != "/t" or parsed.query
        or not _CODE_RE.fullmatch(parsed.fragment)
    ):
        return None
    return parsed.fragment


def scan_hash(storage, credential_format: str, value: str) -> str | None:
    """Return the keyed hash of any other code, as personal tags use."""
    from .mobile_credential_readers import MobileCredentialReaderError, MobileCredentialReaderService

    try:
        kind, value_format, normalized = MobileCredentialReaderService._decode_credential(
            credential_format, value
        )
    except MobileCredentialReaderError:
        return None
    return storage.credential_value_hash(
        kind, value_format, normalized, "upper_hex" if kind == "hardware_uid" else "raw"
    )


def find_action_tag(
    storage, credential_format: str, value: str, *, home_assistant_tag: str | None = None
) -> dict | None:
    """Return the stored record of the tag that was scanned."""
    code = rubise_code(value)
    wanted = {
        "rubise": code,
        "home_assistant": home_assistant_tag,
        "scan": None if code else scan_hash(storage, credential_format, value),
    }
    for row in records(storage):
        link = link_of(row)
        expected = wanted.get(link["type"]) if link else None
        if expected and hmac.compare_digest(link["value"].encode(), expected.encode()):
            return row
    return None


def home_assistant_tags(hass) -> list[Any]:
    """Return the entity registry's entry of every tag Home Assistant has.

    Its own list in ``hass.data`` belongs to the tag integration, see
    docs/developer/home-assistant-boundaries.md. The unique ID is the tag's ID.
    """
    from homeassistant.helpers import entity_registry as er

    return [
        entry for entry in er.async_get(hass).entities.values()
        if entry.domain == "tag" and entry.platform == "tag"
    ]


def home_assistant_has_tag(hass, tag_id: str) -> bool:
    if hass is None:
        return False
    from homeassistant.helpers import entity_registry as er

    return er.async_get(hass).async_get_entity_id("tag", "tag", tag_id) is not None


def resolve_link(storage, request: Any, *, record_id: str, hass=None) -> dict:
    """Turn what an administrator scanned or chose into a stored link."""
    from .mobile_tags import home_assistant_tag, personal_tag

    if not isinstance(request, dict):
        raise ValueError("invalid_tag_link")
    kind = request.get("type")
    if kind == "rubise":
        return new_link()
    if kind == "home_assistant":
        tag_id = request.get("tag_id")
        if not isinstance(tag_id, str) or not home_assistant_has_tag(hass, tag_id):
            raise ValueError("tag_not_in_home_assistant")
        if personal_tag(storage, "ha_tag_v1", tag_id):
            raise ValueError("tag_is_personal")
        link = {"type": "home_assistant", "value": tag_id}
    elif kind == "scan":
        fmt, value = request.get("credential_format"), request.get("credential_value")
        if not isinstance(fmt, str) or not isinstance(value, str) or not value.strip() or len(value) > 2048:
            raise ValueError("invalid_tag_link")
        value = value.strip()
        if code := rubise_code(value):
            link = {"type": "rubise", "value": code}
        elif personal_tag(storage, fmt, value):
            # A code is either who someone is or what to do, never both.
            raise ValueError("tag_is_personal")
        elif (tag_id := home_assistant_tag(hass, fmt, value)) is not None:
            link = {"type": "home_assistant", "value": tag_id}
        elif digest := scan_hash(storage, fmt, value):
            link = {"type": "scan", "value": digest}
        else:
            raise ValueError("credential_format_unsupported")
    else:
        raise ValueError("invalid_tag_link")
    for row in records(storage):
        if str(row.get("id") or "") != record_id and link_of(row) == link:
            raise ValueError("tag_already_used")
    return link


def used_by_action_tag(
    storage, kind: str, value_format: str, value_hash: str, normalization: str
) -> str | None:
    """Return the action tag that already uses what is being registered."""
    for row in records(storage):
        link = link_of(row)
        if not link:
            continue
        value = link["value"]
        if link["type"] == "home_assistant":
            value = storage.credential_value_hash(kind, value_format, value, normalization)
        elif link["type"] == "rubise":
            value = storage.credential_value_hash(
                kind, value_format, f"{LABEL_URL}{value}", normalization)
        if value_hash and hmac.compare_digest(value.encode(), value_hash.encode()):
            return str(row.get("id") or "")
    return None
