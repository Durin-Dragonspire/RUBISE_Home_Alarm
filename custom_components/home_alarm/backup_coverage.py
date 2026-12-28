"""Machine-readable backup and export coverage contract."""
from __future__ import annotations


PORTABLE_SECTION_COVERAGE = {
    "users": "portable_redacted",
    "credentials": "portable_metadata_relink_required",
    "zones": "portable",
    "modes": "portable",
    "sensors": "portable",
    "sensor_alerts": "portable",
    "notifications": "portable_configuration_history_in_history_opt_in",
    "notification_templates": "portable",
    "escalation": "portable",
    "recipes": "portable",
    "smart_arm_triggers": "portable_without_runtime",
    "sos_duress": "portable_incidents_opt_in",
    "rf_bridge": "portable_evidence_opt_in",
    "esphome_manager": "portable_without_generated_secrets",
    "mqtt": "portable_redacted",
    "alarm_card": "portable",
    "history": "portable_records_opt_in_coordinates_excluded",
    "audit_log": "portable_section_opt_in",
    "device_capabilities": "portable",
    "resource_lifecycle": "portable",
    "mobile_app": "portable_metadata_reapproval_required",
    "system": "portable_redacted",
}

DEDICATED_EXPORTS = {
    "notification_templates": {
        "endpoint": "/api/home_alarm/notification_templates/export",
        "format": "json",
        "history": False,
        "secret_policy": "portable_redacted",
        "import_endpoint": "/api/home_alarm/notification_templates/import",
    },
    "configuration_audit": {
        "endpoint": "/api/home_alarm/audit_log/export",
        "format": "json_or_csv",
        "history": True,
        "secret_policy": "redacted_at_record_time",
        "import_policy": "unified_archive_only_as_non_authoritative_archive",
    },
    "fingerprint_recovery": {
        "endpoint": "/api/home_alarm/system/fingerprint_vault#export_package",
        "format": "encrypted_package",
        "history": False,
        "secret_policy": "administrator_confirmed_passphrase_encrypted",
        "import_endpoint": "/api/home_alarm/system/fingerprint_vault#preview_package",
    },
    "rf_bridge": {
        "endpoint": "/api/home_alarm/rf_bridge/sensors/export",
        "format": "rf_sensor_registry_json",
        "history": False,
        "secret_policy": "paired_sensor_configuration_only",
        "import_endpoint": "/api/home_alarm/rf_bridge/sensors/import/validate",
    },
    "esphome_generated_artifacts": {
        "endpoint": "/api/home_alarm/esphome_builder/generate",
        "format": "yaml_and_optional_secrets_yaml",
        "history": False,
        "secret_policy": "explicit_secret_bearing_artifact_download",
        "import_policy": "builder_module_configuration_only",
    },
}

PERSISTED_STORE_COVERAGE = {
    "home_alarm_storage": "protected_recovery_and_portable_domain_serializers",
    "home_alarm_history_storage.<generation>": "layout2_protected_recovery_and_opt_in_portable_history",
    "home_alarm_history_head.<generation>": "layout2_integrity_metadata_excluded_from_portable",
    "home_alarm_history/<generation>/": "layout3_snapshots_and_committed_journal_composed_for_backup",
    "home_alarm_history/<generation>/purge_recovery.json": "private_local_purge_recovery_excluded_from_portable",
    "home_alarm_rf/": "gated_layout4_learning_composed_for_rf_and_system_backup",
    "home_alarm_history_cleanup": "durable_generation_cleanup_bookkeeping_excluded_from_portable",
    "home_alarm_storage_layout_migration": "protected_recovery_bookkeeping_excluded_from_portable",
    "home_alarm_storage_layout_recovery": "retained_exact_private_source",
    "home_alarm_legacy_storage_recovery": "retained_exact_private_source",
    "home_alarm.system_recovery": "private_same_install_recovery",
    "home_alarm_history/system_recovery_payloads.<slot>": "private_same_install_recovery_payload_archive",
    "home_alarm.profile_auth": "private_recovery_sessions_invalidated",
    "home_alarm.fingerprint_module_vault": "private_same_install_ciphertext",
    "home_alarm.fingerprint_module_vault_key": "private_external_dependency_dedicated_encrypted_export_required",
    "home_alarm.mqtt_runtime": "ephemeral_security_authority_excluded_fail_closed",
    "home_alarm.guided_test_sessions": "ephemeral_workflow_state_excluded",
    "home_alarm.notification_catchup_v1": "ephemeral_missed_alerts_excluded_from_portable",
    "lovelace": "home_assistant_owned_idempotent_alarm_card_setup",
    "lovelace_resources": "home_assistant_owned_idempotent_alarm_card_setup",
    "esphome.<config_entry_id>": "home_assistant_owned_read_only_device_cache",
}


def coverage_payload(section_ids) -> dict:
    missing = sorted(set(section_ids) - set(PORTABLE_SECTION_COVERAGE))
    extra = sorted(set(PORTABLE_SECTION_COVERAGE) - set(section_ids))
    if missing or extra:
        raise ValueError(
            f"backup_coverage_mismatch:missing={missing}:extra={extra}"
        )
    return {
        "portable_sections": dict(PORTABLE_SECTION_COVERAGE),
        "dedicated_exports": dict(DEDICATED_EXPORTS),
        "persisted_stores": dict(PERSISTED_STORE_COVERAGE),
        "protected_recovery": "exact_composed_same_install_requires_private_fingerprint_key_store",
        "migration_recovery": "exact_source_private_admin_removal",
        "intentional_exclusions": {
            "portable": [
                "raw_secrets",
                "session_and_editing_grant_authority",
                "phone_departure_coordinates",
                "transient_runtime_state",
            ],
            "protected_restore_invalidates": [
                "mobile_sessions",
                "remembered_login_credentials",
                "editing_grants",
            ],
            "protected_restore_external_dependencies": [
                "fingerprint_vault_installation_key_or_dedicated_encrypted_recovery_package",
            ],
        },
    }
