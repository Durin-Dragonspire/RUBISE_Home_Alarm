/**
 * RF Bridge frontend API helpers.
 *
 * This module is the plain-JS wrapper around `hass.callApi(...)` and
 * `hass.callService(...)`. It also normalizes backend pairing payloads into
 * the shape the views expect.
 *
 * @typedef {import("../types.js").HomeAssistantLike} HomeAssistantLike
 * @typedef {import("../types.js").PairingResult} PairingResult
 * @typedef {import("../types.js").ManualSensorCreatePayload} ManualSensorCreatePayload
 */

function parseApiError(error) {
    if (typeof error === "string") {
        return new Error(error);
    }
    if (error && typeof error === "object") {
        let body = error.body;
        if (typeof body === "string") {
            try {
                body = JSON.parse(body);
            }
            catch (_err) {
                return new Error(body);
            }
        }
        const message = (body && typeof body === "object" && (body.message || body.error || body.code)) ||
            error.message ||
            error.error ||
            error.code;
        if (message) {
            const correlationId = body && typeof body === "object"
                ? String(body.correlation_id || "").trim()
                : "";
            const safeMessage = String(message) === "configuration_update_failed"
                ? "Configuration update failed. Your changes were not applied."
                : String(message);
            const parsed = new Error(correlationId
                ? `${safeMessage} Reference: ${correlationId}`
                : safeMessage);
            parsed.code = body && typeof body === "object"
                ? String(body.code || body.error || "")
                : "";
            parsed.correlationId = correlationId;
            parsed.retryable = Boolean(body && typeof body === "object" && body.retryable);
            return parsed;
        }
    }
    if (error instanceof Error) {
        return error;
    }
    return new Error("Unknown RF Bridge API error");
}
function deriveSecondaryCodes(result) {
    const sensorData = result.sensor_data || {};
    const primary = new Set(result.primary_codes || result.signature || sensorData.signature || []);
    const baseline = sensorData.baseline || [];
    const profile = result.pairing_profile || {};
    const profiledSecondary = [
        ...(profile.family_auxiliary_codes || []),
        ...(profile.companion_only_codes || []),
    ];
    if (profiledSecondary.length) {
        return Array.from(new Set(profiledSecondary)).filter((code) => !primary.has(code));
    }
    return baseline.filter((code) => !primary.has(code));
}
/**
 * Normalize the backend pairing result into the stable panel view model.
 *
 * @param {Partial<PairingResult>|null|undefined} raw
 * @returns {PairingResult}
 */
export function normalizePairingResult(raw) {
    if (!raw || raw.status === "none") {
        return { status: "none" };
    }
    const sensorData = raw.sensor_data || {};
    const primaryCodes = raw.primary_codes || raw.signature || sensorData.signature || [];
    return {
        ...raw,
        sensor_name: raw.sensor_name ||
            (typeof sensorData.name === "string" ? sensorData.name : undefined),
        primary_codes: primaryCodes,
        secondary_codes: raw.secondary_codes || deriveSecondaryCodes(raw),
        trigger_capable_codes: raw.trigger_capable_codes || sensorData.trigger_capable_codes || [],
    };
}
/**
 * @param {HomeAssistantLike} hass
 * @param {"get"|"post"|"put"|"delete"} method
 * @param {string} path
 * @param {unknown} [payload]
 * @returns {Promise<any>}
 */
async function call(hass, method, path, payload) {
    try {
        return await hass.callApi(method, path, payload);
    }
    catch (error) {
        throw parseApiError(error);
    }
}
/**
 * Send a change that does not depend on the rest of the configuration.
 *
 * RUBISE saves its own changes while a sensor is paired or moved, such as the
 * first zone, so the panel's revision is often behind just as the user answers.
 * Send the change again with the revision the server reports.
 */
async function sendIndependent(payload, send) {
    const body = { ...payload };
    for (let attempt = 0;; attempt += 1) {
        try {
            return await send(body);
        }
        catch (error) {
            const revision = Number(error?.body?.sync?.revision || 0);
            if (error?.body?.code !== "stale_config_revision" || !revision || attempt >= 3) {
                throw parseApiError(error);
            }
            body.base_revision = revision;
        }
    }
}
export async function fetchSensors(hass) {
    return call(hass, "get", "home_alarm/rf_bridge/sensors");
}
export async function startPairing(hass, windowSeconds, profile) {
    await call(hass, "post", "home_alarm/rf_bridge/pairing/start", {
        ...(typeof windowSeconds === "number" ? { window_seconds: windowSeconds } : {}),
        ...(typeof profile === "string" && profile ? { profile } : {}),
    });
}
export async function fetchPairingStatus(hass) {
    return call(hass, "get", "home_alarm/rf_bridge/pairing/status");
}
export async function fetchPairingResult(hass) {
    const result = await call(hass, "get", "home_alarm/rf_bridge/pairing/result");
    return normalizePairingResult(result);
}
export async function confirmPairing(hass, payload) {
    const result = await sendIndependent(payload, (body) => hass.callApi("post", "home_alarm/rf_bridge/pairing/confirm", body));
    return normalizePairingResult(result);
}
export async function fetchActivity(hass) {
    return call(hass, "get", "home_alarm/rf_bridge/activity");
}
export async function updateSensor(hass, payload) {
    return call(hass, "post", "home_alarm/rf_bridge/sensors/update", payload);
}
/** Save which way a door is right now. */
export async function saveDoorStateNow(hass, sensorId, doorState) {
    const payload = { sensor_id: sensorId, semantic_mapping_action: "now", door_state: doorState };
    return sendIndependent(payload, (body) => hass.callApi("post", "home_alarm/rf_bridge/sensors/update", body));
}
/**
 * Create a sensor manually from the advanced pairing workflow.
 *
 * @param {HomeAssistantLike} hass
 * @param {ManualSensorCreatePayload} payload
 */
export async function createManualSensor(hass, payload) {
    const response = await updateSensor(hass, {
        create: true,
        name: payload.name,
        type: payload.type,
        signature: payload.signature,
    });
    const sensorId = response.sensor_id;
    if (typeof sensorId !== "string" || !sensorId) {
        throw new Error("Manual sensor creation did not return a sensor_id");
    }
    return sensorId;
}
export async function previewSensorLifecycle(hass, sensorId, lifecycleAction) {
    return call(hass, "post", "home_alarm/rf_bridge/sensors/delete", {
        sensor_id: sensorId, action: "preview", lifecycle_action: lifecycleAction,
    });
}
export async function applySensorLifecycle(hass, sensorId, lifecycleAction, previewToken) {
    return call(hass, "post", "home_alarm/rf_bridge/sensors/delete", {
        sensor_id: sensorId, action: lifecycleAction, preview_token: previewToken,
    });
}
export async function deleteSensor(hass, sensorId, previewToken) {
    return applySensorLifecycle(hass, sensorId, "exclude", previewToken);
}
export async function exportSensors(hass) {
    return call(hass, "get", "home_alarm/rf_bridge/sensors/export");
}
export async function validateImport(hass, payload) {
    return call(hass, "post", "home_alarm/rf_bridge/sensors/import/validate", payload);
}
export async function applyImport(hass, strategy, payload) {
    return call(hass, "post", "home_alarm/rf_bridge/sensors/import/apply", {
        strategy,
        data: payload,
    });
}
export async function fetchDiagnostics(hass) {
    return call(hass, "get", "home_alarm/rf_bridge/diagnostics");
}
export async function fetchHelpMetadata(hass) {
    return call(hass, "get", "home_alarm/rf_bridge/help");
}
export async function runAnomalyAction(hass, payload) {
    return call(hass, "post", "home_alarm/rf_bridge/anomaly/action", payload);
}
export async function resetSensorLearning(hass, sensorId, mode) {
    try {
        await hass.callService("home_alarm", "rf_bridge_reset_sensor_learning", {
            sensor_id: sensorId,
            mode,
        });
    }
    catch (error) {
        throw parseApiError(error);
    }
}

