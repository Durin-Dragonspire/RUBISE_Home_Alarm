const DEFINITIONS = {
    override: { id: "override", label: "Override", severity: "info" },
    mapping_pending: { id: "mapping_pending", label: "Mapping pending", severity: "warning" },
    suppressed: { id: "suppressed", label: "Suppressed", severity: "info" },
    anomaly: { id: "anomaly", label: "Anomaly", severity: "warning" },
    needs_review: { id: "needs_review", label: "Needs review", severity: "warning" },
    mode_blocked: { id: "mode_blocked", label: "Mode blocked", severity: "warning" },
    no_trigger_anchor: { id: "no_trigger_anchor", label: "No trigger anchor", severity: "danger" },
    slice_empty: { id: "slice_empty", label: "Slice-empty", severity: "info" },
    code_evidence: { id: "code_evidence", label: "Code evidence", severity: "info" },
};
const WARNING_KEY_ALIASES = {
    unresolved: "needs_review",
};
export function getSensorWarnings(sensor) {
    const explicit = Array.isArray(sensor?.warning_groups) ? sensor.warning_groups : null;
    if (explicit?.length) {
        return explicit.map((warning) => {
            const key = WARNING_KEY_ALIASES[String(warning.id || warning.key || "")] ||
                String(warning.id || warning.key || "");
            const fallback = DEFINITIONS[key] || { id: key, label: key, severity: "warning" };
            return {
                ...fallback,
                ...warning,
                id: key,
                key,
                severity: warning.severity || fallback.severity,
                label: warning.label || fallback.label,
            };
        });
    }
    const warnings = [];
    if (sensor.user_type && sensor.user_type !== "unknown") {
        warnings.push({ key: "override", ...DEFINITIONS.override });
    }
    if (sensor.effective_type === "door" && sensor.semantic_mapping_ready !== true) {
        warnings.push({ key: "mapping_pending", ...DEFINITIONS.mapping_pending });
    }
    if ((sensor.total_recognition_attempts || 0) >= 5 &&
        (sensor.suppression_ratio || 0) >= 0.3) {
        warnings.push({ key: "suppressed", ...DEFINITIONS.suppressed });
    }
    if ((sensor.anomalies || []).some((item) => Boolean(item.promotable)) ||
        (sensor.anomaly_summary || []).some((item) => Number(item.sessions_seen || 0) >= 3)) {
        warnings.push({ key: "anomaly", ...DEFINITIONS.anomaly });
    }
    if (sensor.current_mode_status === "blocked") {
        warnings.push({ key: "mode_blocked", ...DEFINITIONS.mode_blocked });
    }
    if (sensor.effective_type === "unknown" ||
        (sensor.effective_type === "door" &&
            sensor.state_kind === "unresolved" &&
            sensor.state_learning_status !== "stateless_expected")) {
        warnings.push({ key: "needs_review", ...DEFINITIONS.needs_review });
    }
    if (sensor.triggerability_status === "blocked_no_trigger_anchor") {
        warnings.push({ key: "no_trigger_anchor", ...DEFINITIONS.no_trigger_anchor });
    }
    return warnings;
}
export function hasWarning(sensor, key) {
    const normalized = WARNING_KEY_ALIASES[key] || key;
    return getSensorWarnings(sensor).some((warning) => warning.key === normalized);
}
export function summarizeWarnings(sensors) {
    const summary = {
        override: 0,
        mapping_pending: 0,
        suppressed: 0,
        anomaly: 0,
        needs_review: 0,
        mode_blocked: 0,
        no_trigger_anchor: 0,
        slice_empty: 0,
        code_evidence: 0,
    };
    for (const sensor of sensors) {
        for (const warning of getSensorWarnings(sensor)) {
            if (warning.key in summary) {
                summary[warning.key] += 1;
            }
        }
    }
    return summary;
}

