"""Public projections of internal device events."""
from __future__ import annotations

_SECRET_FIELDS = frozenset({
    "code", "pin", "raw_pin", "credential_value", "tag_uid", "ndef_hex",
    "ha_tag_uuid", "scan_nonce", "password", "api_key", "token", "config_lock_secret",
})
_DEVICE_METADATA = frozenset({
    "managed_id", "label", "role", "esphome_node_name", "intent", "ts",
    "payload", "source", "status", "result", "reason", "credential_type",
    "reader_type", "reader_channel",
})


def redact_event_secrets(value):
    if isinstance(value, dict):
        return {key: redact_event_secrets(item) for key, item in value.items()
                if str(key).lower() not in _SECRET_FIELDS}
    if isinstance(value, (list, tuple)):
        return [redact_event_secrets(item) for item in value]
    return value


def public_device_event(value):
    """Raw scans and scan IDs may contain credentials; expose metadata only."""
    if isinstance(value, dict):
        return {key: public_device_event(item) for key, item in value.items()
                if key in _DEVICE_METADATA
                and (key != "payload" or isinstance(item, (dict, list, tuple)))}
    if isinstance(value, (list, tuple)):
        # Opaque payload strings cannot be safely projected as metadata.
        return [public_device_event(item) for item in value
                if isinstance(item, (dict, list, tuple))]
    return value
