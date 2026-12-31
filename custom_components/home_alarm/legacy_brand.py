"""Migration of identifiers renamed by the RUBISE Home Alarm rebrand.

The product was called SPIKE Home Alarm. Identifiers that existing
installations already saved (target types, option keys, source tags,
generated IDs) are rewritten to their RUBISE names when storage loads, so
the stricter validators and the renamed code accept data saved before the
rebrand. Matching is exact (or an exact prefix for generated IDs), never a
substring, so user-entered text is not touched. Colon-joined composite
identifiers are matched part by part with the same rules.

The one exception is saved notification message templates: their titles and
messages are user-visible text that may have started from the old default
wording ("SPIKE Home Alarm"), so the brand word in them is rewritten to
RUBISE.

Values that deliberately keep the SPIKE wording are not listed here:
MQTT discovery identities (HA entity identity), the fingerprint vault
encryption labels (existing ciphertext), credential prefixes printed on
issued tags, and HA entity IDs.
"""

from __future__ import annotations

import re
from typing import Any

# Keys whose string contents are notification text shown to people.
TEMPLATE_TEXT_KEYS = frozenset({"message_templates"})

# The old brand as a whole word, plus the transliterations the old
# translations used. Applied only inside TEMPLATE_TEXT_KEYS.
LEGACY_BRAND_WORD = re.compile(r"\bSPIKE\b|스파이크|스파이케|斯派克|СПАЙК|Спайк|スパイク")

LEGACY_EXACT: dict[str, str] = {
    "__spike_undefined__": "__rubise_undefined__",
    "_spike_admin_access": "_rubise_admin_access",
    "_spike_app_gate": "_rubise_app_gate",
    "_spike_panel_access": "_rubise_panel_access",
    "all_spike": "all_rubise",
    "any_spike_control_surface": "any_rubise_control_surface",
    "companion_payload_contains_spike_envelope": "companion_payload_contains_rubise_envelope",
    "companion_registration_is_spike_native": "companion_registration_is_rubise_native",
    "home_assistant_notify_spike_native": "home_assistant_notify_rubise_native",
    "open_spike": "open_rubise",
    "open_spike_uri": "open_rubise_uri",
    "same_phone_uses_spike": "same_phone_uses_rubise",
    "show_open_spike": "show_open_rubise",
    "spike_action_correlation_id": "rubise_action_correlation_id",
    "spike_action_target_id": "rubise_action_target_id",
    "spike_alarm_action": "rubise_alarm_action",
    "spike_alarm_card": "rubise_alarm_card",
    "spike_app_entity": "rubise_app_entity",
    "spike_app_native": "rubise_app_native",
    "spike_app_notify_name_conflict": "rubise_app_notify_name_conflict",
    "spike_app_panel_access_disabled": "rubise_app_panel_access_disabled",
    "spike_app_panel_access_required": "rubise_app_panel_access_required",
    "spike_assigned_user_id": "rubise_assigned_user_id",
    "spike_authorization": "rubise_authorization",
    "spike_capability_renewal_v3": "rubise_capability_renewal_v3",
    "spike_capability_revocation_v3": "rubise_capability_revocation_v3",
    "spike_cloud_release_v3": "rubise_cloud_release_v3",
    "spike_confirmation_id": "rubise_confirmation_id",
    "spike_control_api": "rubise_control_api",
    "spike_created_entity": "rubise_created_entity",
    "spike_delivery_capability_v3": "rubise_delivery_capability_v3",
    "spike_delivery_id": "rubise_delivery_id",
    "spike_device_secure": "rubise_device_secure",
    "spike_direct_command_journal_health_v1": "rubise_direct_command_journal_health_v1",
    "spike_direct_command_v1": "rubise_direct_command_v1",
    "spike_direct_command_v2": "rubise_direct_command_v2",
    "spike_direct_first_v3": "rubise_direct_first_v3",
    "spike_enrollment_consent_v3": "rubise_enrollment_consent_v3",
    "spike_entity": "rubise_entity",
    "spike_entry_ids": "rubise_entry_ids",
    "spike_envelope": "rubise_envelope",
    "spike_fcm_encrypted_v3": "rubise_fcm_encrypted_v3",
    "spike_gateway_delivery_v3": "rubise_gateway_delivery_v3",
    "spike_gateway_result_v3": "rubise_gateway_result_v3",
    "spike_home_alarm_alarm_escalated": "rubise_home_alarm_alarm_escalated",
    "spike_home_alarm_backup": "rubise_home_alarm_backup",
    "spike_home_alarm_card_command_v1": "rubise_home_alarm_card_command_v1",
    "spike_home_alarm_card_event_v1": "rubise_home_alarm_card_event_v1",
    "spike_home_alarm_card_v1": "rubise_home_alarm_card_v1",
    "spike_home_alarm_diagnostics_v1": "rubise_home_alarm_diagnostics_v1",
    "spike_home_alarm_mqtt_v1": "rubise_home_alarm_mqtt_v1",
    "spike_home_alarm_panel_last_tab_v1": "rubise_home_alarm_panel_last_tab_v1",
    "spike_home_alarm_panel_tab_registry_v1": "rubise_home_alarm_panel_tab_registry_v1",
    "spike_home_alarm_sensor_alert": "rubise_home_alarm_sensor_alert",
    "spike_home_alarm_sos_escalated": "rubise_home_alarm_sos_escalated",
    "spike_home_alarm_sos_incident_acknowledged": "rubise_home_alarm_sos_incident_acknowledged",
    "spike_home_alarm_sos_incident_cleared": "rubise_home_alarm_sos_incident_cleared",
    "spike_home_alarm_sos_incident_created": "rubise_home_alarm_sos_incident_created",
    "spike_home_alarm_system_health_v1": "rubise_home_alarm_system_health_v1",
    "spike_installation_id": "rubise_installation_id",
    "spike_internal": "rubise_internal",
    "spike_link_verified": "rubise_link_verified",
    "spike_mobile_app": "rubise_mobile_app",
    "spike_mobile_camera": "rubise_mobile_camera",
    "spike_mobile_device_disabled": "rubise_mobile_device_disabled",
    "spike_mobile_device_id": "rubise_mobile_device_id",
    "spike_mobile_device_missing": "rubise_mobile_device_missing",
    "spike_mobile_device_pending": "rubise_mobile_device_pending",
    "spike_mobile_device_revoked": "rubise_mobile_device_revoked",
    "spike_mobile_device_signed_out": "rubise_mobile_device_signed_out",
    "spike_mobile_direct": "rubise_mobile_direct",
    "spike_mobile_dismissed": "rubise_mobile_dismissed",
    "spike_mobile_feed_invalidation_v1": "rubise_mobile_feed_invalidation_v1",
    "spike_mobile_location_request_v1": "rubise_mobile_location_request_v1",
    "spike_mobile_notification_direct": "rubise_mobile_notification_direct",
    "spike_mobile_patch_v1": "rubise_mobile_patch_v1",
    "spike_mobile_protocol": "rubise_mobile_protocol",
    "spike_mobile_result": "rubise_mobile_result",
    "spike_mobile_snapshot_v1": "rubise_mobile_snapshot_v1",
    "spike_mobile_sos_button": "rubise_mobile_sos_button",
    "spike_mobile_status": "rubise_mobile_status",
    "spike_mobile_takeover_requires_setup": "rubise_mobile_takeover_requires_setup",
    "spike_mobile_transport_replaced": "rubise_mobile_transport_replaced",
    "spike_mobile_widget": "rubise_mobile_widget",
    "spike_native": "rubise_native",
    "spike_native_app": "rubise_native_app",
    "spike_native_delivery_rejected": "rubise_native_delivery_rejected",
    "spike_native_device_offline": "rubise_native_device_offline",
    "spike_native_envelope": "rubise_native_envelope",
    "spike_native_envelope_missing": "rubise_native_envelope_missing",
    "spike_native_notify_name_shared": "rubise_native_notify_name_shared",
    "spike_native_notify_service_missing": "rubise_native_notify_service_missing",
    "spike_native_notify_service_unavailable": "rubise_native_notify_service_unavailable",
    "spike_native_registration_mismatch": "rubise_native_registration_mismatch",
    "spike_native_registration_unlinked": "rubise_native_registration_unlinked",
    "spike_native_target_managed": "rubise_native_target_managed",
    "spike_native_target_unavailable": "rubise_native_target_unavailable",
    "spike_native_timeout": "rubise_native_timeout",
    "spike_native_transmission_failed": "rubise_native_transmission_failed",
    "spike_native_unreachable_failed": "rubise_native_unreachable_failed",
    "spike_notification_id": "rubise_notification_id",
    "spike_notification_transport_v3": "rubise_notification_transport_v3",
    "spike_opaque_v1": "rubise_opaque_v1",
    "spike_phone_departure_activity_history_snapshot_v1": "rubise_phone_departure_activity_history_snapshot_v1",
    "spike_pin": "rubise_pin",
    "spike_platform": "rubise_platform",
    "spike_presentation": "rubise_presentation",
    "spike_profile_id": "rubise_profile_id",
    "spike_registration": "rubise_registration",
    "spike_rf_bridge_binary": "rubise_rf_bridge_binary",
    "spike_rf_bridge_entity": "rubise_rf_bridge_entity",
    "spike_semantic_kind": "rubise_semantic_kind",
    "spike_silent": "rubise_silent",
    "spike_snapshot": "rubise_snapshot",
    "spike_sos_action": "rubise_sos_action",
    "spike_sync_v3": "rubise_sync_v3",
    "spike_system_backup": "rubise_system_backup",
    "spike_target_device_id": "rubise_target_device_id",
    "spike_usage_profile": "rubise_usage_profile",
    "spike_vibrate": "rubise_vibrate",
    "spike_widget_projection_v1": "rubise_widget_projection_v1",
    "spike_widget_server_projection_v2": "rubise_widget_server_projection_v2",
    "spike_zero_based_v1": "rubise_zero_based_v1",
}

# Generated IDs saved with a brand prefix, e.g. ``spike_app_<device>``.
LEGACY_PREFIXES: tuple[tuple[str, str], ...] = (
    ("spike_app_notify_name_conflict_", "rubise_app_notify_name_conflict_"),
    ("spike_native_registration_", "rubise_native_registration_"),
    ("spike_incident_alarm_", "rubise_incident_alarm_"),
    ("spike_siren_silenced_", "rubise_siren_silenced_"),
    ("spike_mobile_device_", "rubise_mobile_device_"),
    ("spike_native_device_", "rubise_native_device_"),
    ("spike_incident_sos_", "rubise_incident_sos_"),
    ("spike_location_refresh_", "rubise_location_refresh_"),
    ("spike_native_target_managed:", "rubise_native_target_managed:"),
    ("spike_receipt_", "rubise_receipt_"),
    ("spike_app_", "rubise_app_"),
)


def _migrate_identifier(value: str) -> str:
    renamed = LEGACY_EXACT.get(value)
    if renamed is not None:
        return renamed
    if value.startswith("spike_") and " " not in value:
        for old, new in LEGACY_PREFIXES:
            if value.startswith(old) and len(value) > len(old):
                return new + value[len(old):]
    return value


def migrate_legacy_value(value: str) -> str:
    """Return the RUBISE form of one saved identifier, or ``value`` unchanged.

    Composite identifiers join IDs with colons, such as the lifecycle key
    ``notification_target:<target id>`` or ``alarm:<incident>:<target id>``.
    Each part is migrated by the same exact or prefix rules, so an ID keeps
    matching the record saved under it. Text with whitespace is never split.
    """
    if ":" in value and not any(ch.isspace() for ch in value):
        return ":".join(_migrate_identifier(part) for part in value.split(":"))
    return _migrate_identifier(value)


def migrate_legacy_template_text(value: str) -> str:
    """Return notification text with the old brand word replaced by RUBISE."""
    return LEGACY_BRAND_WORD.sub("RUBISE", value)


def migrate_legacy_brand(data: Any) -> tuple[Any, int]:
    """Rename legacy identifiers in keys and string values, recursively.

    Inside saved notification templates the brand word in text is renamed
    as well (see the module docstring).

    Returns the migrated structure (dicts and lists are rebuilt, other
    values are returned as-is) and how many keys or values changed.
    """
    changed = 0

    def walk(node: Any, template_text: bool = False) -> Any:
        nonlocal changed
        if isinstance(node, dict):
            out = {}
            for key, item in node.items():
                new_key = migrate_legacy_value(key) if isinstance(key, str) else key
                if new_key != key:
                    changed += 1
                    if new_key in node:
                        # Never overwrite a value already saved under the new name.
                        new_key = key
                        changed -= 1
                out[new_key] = walk(item, template_text or new_key in TEMPLATE_TEXT_KEYS)
            return out
        if isinstance(node, list):
            return [walk(item, template_text) for item in node]
        if isinstance(node, str):
            new_value = migrate_legacy_value(node)
            if template_text:
                new_value = migrate_legacy_template_text(new_value)
            if new_value != node:
                changed += 1
            return new_value
        return node

    return walk(data), changed
