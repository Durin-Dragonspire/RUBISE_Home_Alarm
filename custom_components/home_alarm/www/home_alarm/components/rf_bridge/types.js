/**
 * Shared JSDoc typedefs for the plain-JavaScript RF Bridge panel.
 *
 * These types document the backend payloads and normalized frontend
 * view-model shapes used by the controller, API layer, and Lit components.
 *
 * The file is served directly by Home Assistant; there is no build step.
 */

/**
 * @typedef {Object} HomeAssistantLike
 * @property {(method: "get"|"post"|"put"|"delete", path: string, parameters?: unknown) => Promise<any>} callApi
 * @property {(domain: string, service: string, serviceData?: Record<string, unknown>) => Promise<void>} callService
 * @property {(key: string, ...args: unknown[]) => string} [localize]
 */

/**
 * @typedef {Object} PanelInfo
 * @property {string} [title]
 * @property {string} [icon]
 * @property {string} [url_path]
 * @property {Record<string, unknown>} [config]
 */

/**
 * @typedef {Object} RfBridgeSensor
 * @property {string} sensor_id
 * @property {string} name
 * @property {string} type
 * @property {string} effective_type
 * @property {string|null} [user_type]
 * @property {string|null} [inferred_type]
 * @property {string[]} signature
 * @property {string[]} baseline
 * @property {string[]} trigger_capable_codes
 * @property {string[]} associated_only_codes
 * @property {string} [recognition_mode]
 * @property {string} [recognition_status]
 * @property {string} [triggerability_status]
 * @property {number} [trigger_capable_count]
 * @property {number} [owned_non_trigger_count]
 * @property {number} [total_recognition_attempts]
 * @property {number} [recognized_bursts_seen]
 * @property {number} [recognition_success_ratio]
 * @property {number} [suppressed_bursts_seen]
 * @property {number} [suppression_ratio]
 * @property {string[]} [last_suppressed_codes]
 * @property {string|null} [last_suppressed_ts]
 * @property {string|null} [last_suppressed_reason]
 * @property {Record<string, unknown>} [suppression_details]
 * @property {Array<Record<string, unknown>>} [suppression_history]
 * @property {number} [slice_empty_after_gate_count]
 * @property {string|null} [last_slice_empty_ts]
 * @property {string|null} [last_slice_empty_reason]
 * @property {Record<string, unknown>} [last_slice_empty_details]
 * @property {Array<Record<string, unknown>>} [slice_empty_history]
 * @property {Record<string, unknown>|null} [last_recognition_decision]
 * @property {Record<string, unknown>|null} [last_activation_decision]
 * @property {Array<Record<string, unknown>>} [trigger_authority_summary]
 * @property {Record<string, unknown>} [recognition_gate]
 * @property {number} [confidence]
 * @property {string} [state_kind]
 * @property {string[]} [bucket_a_codes]
 * @property {string[]} [bucket_b_codes]
 * @property {string[]} [seed_bucket_a_codes]
 * @property {string[]} [seed_bucket_b_codes]
 * @property {Record<string, unknown>} [bucket_support]
 * @property {Record<string, unknown>} [bucket_promotion_rules]
 * @property {Array<Record<string, unknown>>} [pending_bucket_candidates]
 * @property {Record<string, unknown>} [semantic_mapping]
 * @property {string|null} [semantic_mapping_source]
 * @property {Record<string, unknown>} [semantic_mapping_decision]
 * @property {string} [state_learning_status]
 * @property {Record<string, unknown>|null} [last_state_learning_decision]
 * @property {boolean} [semantic_mapping_ready]
 * @property {boolean} [semantic_mapping_locked]
 * @property {boolean} [semantic_mapping_pending]
 * @property {string|null} [semantic_mapping_pending_reason]
 * @property {boolean} [state_model_stable]
 * @property {string|null} [rest_bucket_candidate]
 * @property {number} [long_idle_resolutions_a]
 * @property {number} [long_idle_resolutions_b]
 * @property {Record<string, number>} [transition_counts]
 * @property {string|null} [last_state]
 * @property {number} [transitions_total]
 * @property {Record<string, unknown>} [activation_debug]
 * @property {Record<string, unknown>} [diagnostic_projection]
 * @property {Record<string, unknown>|null} [last_ownership_decision]
 * @property {Record<string, unknown>} [last_model_lifecycle_action]
 * @property {Array<Record<string, unknown>>} [code_evidence_summary]
 * @property {Array<Record<string, unknown>>} [anomaly_summary]
 * @property {Array<Record<string, unknown>>} [anomalies]
 * @property {string|null} [created]
 * @property {boolean} [battery_reported]
 * @property {Record<string, unknown>} [model_summary]
 */

/**
 * @typedef {Object} PairingStatus
 * @property {boolean} active
 * @property {"idle"|"active"|"grace"} [phase]
 * @property {number} [started_at]
 * @property {number} [expires_at]
 * @property {number} [final_expires_at]
 * @property {number} [remaining]
 * @property {number} [grace_remaining]
 * @property {boolean} [in_safety_window]
 * @property {boolean} [accepting_late_bursts]
 * @property {number} [safety_window_sec]
 * @property {number} [window_seconds]
 */

/**
 * @typedef {Object} PairingResult
 * @property {"none"|"succeeded"|"failed"|"pending_confirmation"|"needs_review"} status
 * @property {string} [reason]
 * @property {string} [sensor_id]
 * @property {string} [sensor_name]
 * @property {string} [conflicting_sensor_id]
 * @property {Partial<RfBridgeSensor>|null} [sensor_data]
 * @property {string[]} [signature]
 * @property {string[]} [primary_codes]
 * @property {string[]} [secondary_codes]
 * @property {string[]} [trigger_capable_codes]
 * @property {Record<string, unknown>} [stats]
 * @property {Record<string, unknown>} [pairing_profile]
 * @property {"auto"|"door_contact"|"pir_motion"|"remote_other"} [profile]
 * @property {string} [expected_type]
 * @property {string} [detected_type]
 * @property {boolean} [profile_matched]
 * @property {string} [pending_review_id]
 * @property {{status?: string, reason?: string, details?: Record<string, unknown>}} [guided_validation]
 */

/**
 * @typedef {Object} ImportValidationResult
 * @property {boolean} valid
 * @property {{total?: number, safe: number, duplicates: number, conflicts: number}} [summary]
 * @property {Record<string, string>} [details]
 * @property {string} [error]
 */

/**
 * @typedef {Object} ImportApplyResult
 * @property {string} status
 * @property {{added: string[], replaced: string[], skipped: string[]}} applied
 */

/**
 * @typedef {Object} DiagnosticsResponse
 * @property {Record<string, unknown>} meta
 * @property {Record<string, RfBridgeSensor>} paired_sensors
 * @property {PairingResult|null} [last_pairing]
 * @property {Record<string, unknown>} [merge_debug]
 * @property {Record<string, unknown>|null} [learning_debug]
 * @property {{unique_codes_seen: number, dominant_codes: Array<{code: string, count: number}>}} rf_environment
 */

/** @typedef {"overview"|"pairing"|"sensors"|"import-export"|"settings"|"diagnostics"|"help"} RfBridgeView */
/** @typedef {"desktop"|"tablet"|"mobile"} LayoutMode */
/** @typedef {"name"|"activity"|"type"|"created"} SortMode */
/** @typedef {"override"|"mapping_pending"|"suppressed"|"anomaly"|"unresolved"|"no_trigger_anchor"} WarningKind */

/**
 * @typedef {Object} WarningChip
 * @property {WarningKind} key
 * @property {string} label
 * @property {"info"|"warning"|"danger"} severity
 */

/**
 * @typedef {Object} ConfirmDialogPayload
 * @property {string} title
 * @property {string} message
 * @property {string} [confirmLabel]
 * @property {string} [cancelLabel]
 * @property {"default"|"sensitive"|"danger"} [severity]
 * @property {string[]} [details]
 * @property {string} [acknowledgeLabel]
 * @property {string} [typedConfirmText]
 */

/**
 * @typedef {Object} SignatureEditImpact
 * @property {string[]} proposedCodes
 * @property {string[]} addedCodes
 * @property {string[]} removedCodes
 * @property {boolean} isValid
 * @property {boolean} isLargeChange
 * @property {Array<{sensor_id: string, name: string, exact: boolean, overlapping_codes: string[]}>} conflicts
 */

/**
 * @typedef {Object} ImportPreviewRow
 * @property {string} sensor_id
 * @property {string} name
 * @property {string} type
 * @property {"add"|"replace"|"skip"} action
 * @property {"safe"|"duplicate"|"conflict"} status
 * @property {string} reason
 */

/**
 * @typedef {Object} ManualSensorCreatePayload
 * @property {string} [name]
 * @property {string} [type]
 * @property {string[]} signature
 */

/**
 * @typedef {Object} RfBridgePanelState
 * @property {RfBridgeView} selectedView
 * @property {string|null} selectedSensorId
 * @property {RfBridgeSensor[]} sensors
 * @property {Record<string, RfBridgeSensor>} sensorsById
 * @property {Record<string, number>} activity
 * @property {boolean} liveActivityEnabled
 * @property {PairingStatus|null} pairingStatus
 * @property {PairingResult|null} pairingResult
 * @property {string} searchQuery
 * @property {string} typeFilter
 * @property {string} warningFilter
 * @property {SortMode} sortMode
 * @property {ImportValidationResult|null} importValidation
 * @property {{
 *   sensors: boolean,
 *   pairing: boolean,
 *   diagnostics: boolean,
 *   importValidate: boolean,
 *   importApply: boolean,
 *   sensorAction: boolean
 * }} loading
 * @property {string|null} error
 */

/**
 * @typedef {Object} RouteState
 * @property {RfBridgeView} view
 * @property {string|null} sensorId
 */

export const RF_BRIDGE_PANEL_TYPES = true;

