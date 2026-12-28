/**
 * Canonical RF Bridge panel controller.
 *
 * The controller owns panel state, route synchronization, targeted polling,
 * and authoritative refreshes after mutations. Views stay mostly dumb and
 * dispatch events back into this class.
 *
 * @typedef {import("../types.js").HomeAssistantLike} HomeAssistantLike
 * @typedef {import("../types.js").RfBridgePanelState} RfBridgePanelState
 * @typedef {import("../types.js").RouteState} RouteState
 */

import { applyImport, applySensorLifecycle, confirmPairing, createManualSensor, deleteSensor, exportSensors, fetchActivity, fetchDiagnostics, fetchPairingResult, fetchPairingStatus, fetchSensors, previewSensorLifecycle, resetSensorLearning, runAnomalyAction, saveDoorStateNow, startPairing, updateSensor, validateImport, } from "../api/rf-bridge-api.js?v=12";
const DEFAULT_STATE = {
    selectedView: "overview",
    selectedSensorId: null,
    sensors: [],
    sensorsById: {},
    excludedSensors: [],
    suppressionTombstones: [],
    activity: {},
    liveActivityEnabled: false,
    pairingStatus: null,
    pairingResult: null,
    searchQuery: "",
    typeFilter: "all",
    warningFilter: "all",
    sortMode: "name",
    importValidation: null,
    loading: {
        sensors: false,
        pairing: false,
        diagnostics: false,
        importValidate: false,
        importApply: false,
        sensorAction: false,
    },
    error: null,
};
export class RfBridgeController extends EventTarget {
    constructor() {
        super();
        this.hass = null;
        this.state = structuredClone(DEFAULT_STATE);
        this.pairingTimer = null;
        this.activityTimer = null;
        this.initialized = false;
        this.lastPairingWasActive = false;
        this.dirtyKeys = new Set();
        this.beforeUnloadAttached = false;
        this.lifecycleGeneration = 0;
        this.requestIds = {
            sensors: 0,
            pairingStatus: 0,
            pairingResult: 0,
            activity: 0,
            diagnostics: 0,
        };
        this.pairingPollBusy = false;
        this.activityPollBusy = false;
        this.beforeUnloadHandler = (event) => {
            if (!this.hasDirtyForms) {
                return;
            }
            event.preventDefault();
            event.returnValue = "";
        };
    }
    /**
     * @returns {RfBridgePanelState}
     */
    getState() {
        return this.state;
    }
    get hasDirtyForms() {
        return this.dirtyKeys.size > 0;
    }
    /**
     * @param {HomeAssistantLike} hass
     */
    async initialize(hass) {
        const generation = ++this.lifecycleGeneration;
        this.hass = hass;
        this.initialized = true;
        if (!this.beforeUnloadAttached) {
            window.addEventListener("beforeunload", this.beforeUnloadHandler);
            this.beforeUnloadAttached = true;
        }
        this.applyRoute({
            view: this.state.selectedView || "overview",
            sensorId: this.state.selectedSensorId || null,
        });
        await Promise.all([
            this.refreshSensors(),
            this.refreshActivity(),
            this.refreshPairingStatus(),
            this.refreshPairingResult(),
        ]);
        if (this.isCurrent(generation, hass)) {
            this.updatePolling();
        }
    }
    destroy() {
        this.lifecycleGeneration += 1;
        this.stopPolling();
        if (this.beforeUnloadAttached) {
            window.removeEventListener("beforeunload", this.beforeUnloadHandler);
            this.beforeUnloadAttached = false;
        }
        this.dirtyKeys.clear();
        this.hass = null;
        this.initialized = false;
        this.pairingPollBusy = false;
        this.activityPollBusy = false;
        this.state = {
            ...this.state,
            loading: { ...DEFAULT_STATE.loading },
        };
    }
    subscribe(listener) {
        const handler = () => listener();
        this.addEventListener("change", handler);
        return () => this.removeEventListener("change", handler);
    }
    setDirty(key, dirty) {
        if (dirty) {
            this.dirtyKeys.add(key);
        }
        else {
            this.dirtyKeys.delete(key);
        }
    }
    confirmDiscardDirty(message = "Discard unsaved changes?") {
        if (!this.hasDirtyForms) {
            return true;
        }
        const confirmed = window.confirm(message);
        if (confirmed) {
            this.dirtyKeys.clear();
        }
        return confirmed;
    }
    async refreshSensors() {
        if (!this.hass) {
            return;
        }
        const context = this.beginRequest("sensors");
        this.patchLoading("sensors", true);
        try {
            const response = await fetchSensors(context.hass);
            if (!this.isRequestCurrent(context)) {
                return;
            }
            const sensorsById = Object.fromEntries(response.sensors.map((sensor) => [sensor.sensor_id, sensor]));
            const selectedSensorId = this.state.selectedSensorId && sensorsById[this.state.selectedSensorId]
                ? this.state.selectedSensorId
                : null;
            this.setState({
                sensors: response.sensors,
                sensorsById,
                excludedSensors: response.excluded_sensors || [],
                suppressionTombstones: response.suppression_tombstones || [],
                selectedSensorId,
                error: null,
            });
        }
        catch (error) {
            if (this.isRequestCurrent(context)) {
                this.setError(error);
            }
        }
        finally {
            if (this.isRequestCurrent(context)) {
                this.patchLoading("sensors", false);
            }
        }
    }
    async refreshPairingStatus() {
        if (!this.hass) {
            return null;
        }
        const context = this.beginRequest("pairingStatus");
        try {
            const status = await fetchPairingStatus(context.hass);
            if (!this.isRequestCurrent(context)) {
                return null;
            }
            this.lastPairingWasActive =
                Boolean(status?.active) ||
                    Boolean(this.state.pairingStatus?.active) ||
                    this.lastPairingWasActive;
            if (!this.samePairingStatus(status, this.state.pairingStatus) ||
                this.state.error !== null) {
                this.setState({ pairingStatus: status, error: null });
            }
            return status;
        }
        catch (error) {
            if (this.isRequestCurrent(context)) {
                this.setError(error);
            }
            return null;
        }
    }
    async refreshPairingResult(force = false) {
        if (!this.hass) {
            return null;
        }
        const context = this.beginRequest("pairingResult");
        try {
            const result = await fetchPairingResult(context.hass);
            if (!this.isRequestCurrent(context)) {
                return null;
            }
            if (result.status === "none" && !force) {
                return this.state.pairingResult;
            }
            if (!this.samePairingResult(result, this.state.pairingResult) ||
                this.state.error !== null) {
                this.setState({ pairingResult: result, error: null });
            }
            return result;
        }
        catch (error) {
            if (this.isRequestCurrent(context)) {
                this.setError(error);
            }
            return null;
        }
    }
    async refreshActivity() {
        if (!this.hass) {
            return;
        }
        const context = this.beginRequest("activity");
        try {
            const response = await fetchActivity(context.hass);
            if (!this.isRequestCurrent(context)) {
                return;
            }
            if (!this.sameActivity(response.activity, this.state.activity) ||
                this.state.error !== null) {
                this.setState({ activity: response.activity, error: null });
            }
        }
        catch (error) {
            if (this.isRequestCurrent(context)) {
                this.setError(error);
            }
        }
    }
    async fetchDiagnostics() {
        if (!this.hass) {
            return null;
        }
        const context = this.beginRequest("diagnostics");
        this.patchLoading("diagnostics", true);
        try {
            const response = await fetchDiagnostics(context.hass);
            if (!this.isRequestCurrent(context)) {
                return null;
            }
            this.setState({ error: null });
            return response;
        }
        catch (error) {
            if (this.isRequestCurrent(context)) {
                this.setError(error);
            }
            return null;
        }
        finally {
            if (this.isRequestCurrent(context)) {
                this.patchLoading("diagnostics", false);
            }
        }
    }
    selectView(view) {
        this.navigate({ view, sensorId: view === "sensors" ? this.state.selectedSensorId : null });
    }
    selectSensor(sensorId) {
        this.navigate({ view: "sensors", sensorId });
    }
    setSearchQuery(searchQuery) {
        this.setState({ searchQuery });
    }
    setTypeFilter(typeFilter) {
        this.setState({ typeFilter });
    }
    setWarningFilter(warningFilter) {
        this.setState({ warningFilter });
    }
    clearSensorFilters() {
        this.setState({
            searchQuery: "",
            typeFilter: "all",
            warningFilter: "all",
        });
    }
    setSortMode(sortMode) {
        this.setState({ sortMode });
    }
    setLiveActivityEnabled(liveActivityEnabled) {
        this.setState({ liveActivityEnabled });
        this.updatePolling();
    }
    clearImportValidation() {
        this.setState({ importValidation: null });
    }
    clearError() {
        this.setState({ error: null });
    }
    async startPairing(options) {
        if (!this.hass) {
            return false;
        }
        const windowSeconds = typeof options === "number" ? options : options?.windowSeconds;
        const profile = typeof options === "object" ? options?.profile : undefined;
        const operation = this.operationContext();
        this.patchLoading("pairing", true);
        try {
            this.setState({
                pairingResult: { status: "none" },
                error: null,
            });
            await startPairing(operation.hass, windowSeconds, profile);
            if (!this.isOperationCurrent(operation)) return false;
            const status = await this.refreshPairingStatus();
            if (status?.active) {
                this.lastPairingWasActive = true;
            }
            this.updatePolling();
            this.setState({ error: null });
            return Boolean(status?.active);
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            return false;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("pairing", false);
        }
    }
    async saveSensorMetadata(sensorId, changes) {
        if (!this.hass) {
            return;
        }
        const operation = this.operationContext();
        this.patchLoading("sensorAction", true);
        try {
            if (changes.semantic_mapping_action === "now") {
                await saveDoorStateNow(operation.hass, sensorId, changes.door_state);
            }
            else {
                await updateSensor(operation.hass, { sensor_id: sensorId, ...changes });
            }
            if (!this.isOperationCurrent(operation)) return null;
            await this.refreshSensors();
            if (!this.isOperationCurrent(operation)) return null;
            this.setState({ error: null });
            return true;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            throw error;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("sensorAction", false);
        }
    }
    async createManualSensor(payload) {
        if (!this.hass) {
            throw new Error("Home Assistant is not ready");
        }
        const operation = this.operationContext();
        this.patchLoading("sensorAction", true);
        try {
            const sensorId = await createManualSensor(operation.hass, payload);
            if (!this.isOperationCurrent(operation)) return null;
            await this.refreshSensors();
            if (!this.isOperationCurrent(operation)) return null;
            this.setState({ error: null });
            return sensorId;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            throw error;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("sensorAction", false);
        }
    }
    async resetSensorLearning(sensorId, mode) {
        if (!this.hass) {
            return;
        }
        const operation = this.operationContext();
        this.patchLoading("sensorAction", true);
        try {
            await resetSensorLearning(operation.hass, sensorId, mode);
            if (!this.isOperationCurrent(operation)) return null;
            await this.refreshSensors();
            if (!this.isOperationCurrent(operation)) return null;
            this.setState({ error: null });
            return true;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            throw error;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("sensorAction", false);
        }
    }
    async performAnomalyAction(payload) {
        if (!this.hass) {
            return null;
        }
        const operation = this.operationContext();
        this.patchLoading("sensorAction", true);
        try {
            const result = await runAnomalyAction(operation.hass, payload);
            if (!this.isOperationCurrent(operation)) return null;
            await this.refreshSensors();
            if (!this.isOperationCurrent(operation)) return null;
            this.setState({ error: null });
            return result;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            throw error;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("sensorAction", false);
        }
    }
    async confirmPairing(payload) {
        if (!this.hass) {
            throw new Error("Home Assistant is not ready");
        }
        const operation = this.operationContext();
        this.patchLoading("sensorAction", true);
        try {
            const result = await confirmPairing(operation.hass, payload);
            if (!this.isOperationCurrent(operation)) return null;
            await this.refreshSensors();
            if (!this.isOperationCurrent(operation)) return null;
            this.setState({ pairingResult: result, error: null });
            return result;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            throw error;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("sensorAction", false);
        }
    }
    async previewSensorLifecycle(sensorId, action = "exclude") {
        if (!this.hass) {
            throw new Error("Home Assistant is not ready");
        }
        const operation = this.operationContext();
        const result = await previewSensorLifecycle(operation.hass, sensorId, action);
        return this.isOperationCurrent(operation) ? result : null;
    }
    async applySensorLifecycle(sensorId, action, previewToken) {
        if (!this.hass) throw new Error("Home Assistant is not ready");
        const operation = this.operationContext();
        await applySensorLifecycle(operation.hass, sensorId, action, previewToken);
        if (!this.isOperationCurrent(operation)) return false;
        await this.refreshSensors();
        return this.isOperationCurrent(operation);
    }
    async deleteSensor(sensorId, previewToken) {
        if (!this.hass) {
            return;
        }
        const operation = this.operationContext();
        this.patchLoading("sensorAction", true);
        try {
            await deleteSensor(operation.hass, sensorId, previewToken);
            if (!this.isOperationCurrent(operation)) return false;
            await this.refreshSensors();
            if (!this.isOperationCurrent(operation)) return false;
            if (this.state.selectedSensorId === sensorId) {
                this.selectSensor(null);
            }
            this.setState({ error: null });
            return true;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            throw error;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("sensorAction", false);
        }
    }
    async validateImport(payload) {
        if (!this.hass) {
            return null;
        }
        const operation = this.operationContext();
        this.patchLoading("importValidate", true);
        try {
            const result = await validateImport(operation.hass, payload);
            if (!this.isOperationCurrent(operation)) return null;
            this.setState({ importValidation: result, error: null });
            return result;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            throw error;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("importValidate", false);
        }
    }
    async applyImport(strategy, payload) {
        if (!this.hass) {
            return null;
        }
        const operation = this.operationContext();
        this.patchLoading("importApply", true);
        try {
            const result = await applyImport(operation.hass, strategy, payload);
            if (!this.isOperationCurrent(operation)) return null;
            this.setState({ importValidation: null, error: null });
            await this.refreshSensors();
            return this.isOperationCurrent(operation) ? result : null;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            throw error;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("importApply", false);
        }
    }
    async saveSignatureEdit(sensorId, signature) {
        if (!this.hass) {
            return;
        }
        const operation = this.operationContext();
        this.patchLoading("sensorAction", true);
        try {
            await updateSensor(operation.hass, { sensor_id: sensorId, signature });
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) {
                this.setError(error);
                this.patchLoading("sensorAction", false);
            }
            throw error;
        }
        // The signature is committed from here on. A failed refresh is shown
        // as an error but must not be reported to the caller as a failed save.
        try {
            if (!this.isOperationCurrent(operation)) return false;
            await this.refreshSensors();
            if (!this.isOperationCurrent(operation)) return false;
            this.setState({ error: null });
            return true;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            return false;
        }
        finally {
            if (this.isOperationCurrent(operation)) this.patchLoading("sensorAction", false);
        }
    }
    async exportSensors() {
        if (!this.hass) {
            return null;
        }
        const operation = this.operationContext();
        try {
            const result = await exportSensors(operation.hass);
            return this.isOperationCurrent(operation) ? result : null;
        }
        catch (error) {
            if (this.isOperationCurrent(operation)) this.setError(error);
            return null;
        }
    }
    navigate(route) {
        this.applyRoute(route);
    }
    applyRoute(route) {
        this.setState({
            selectedView: route.view,
            selectedSensorId: route.view === "sensors" ? route.sensorId : null,
        });
        this.updatePolling();
    }
    updatePolling() {
        if (!this.initialized || !this.hass) {
            this.stopPolling();
            return;
        }
        if (this.state.pairingStatus?.active) {
            if (this.pairingTimer == null) {
                this.pairingTimer = window.setInterval(async () => {
                    if (this.pairingPollBusy || !this.initialized) {
                        return;
                    }
                    this.pairingPollBusy = true;
                    const generation = this.lifecycleGeneration;
                    const hass = this.hass;
                    try {
                        const status = await this.refreshPairingStatus();
                        if (!this.isCurrent(generation, hass) || !status || status.active) {
                            return;
                        }
                        if (this.lastPairingWasActive) {
                            await this.handlePairingCompletion();
                            if (!this.isCurrent(generation, hass)) {
                                return;
                            }
                            this.lastPairingWasActive = false;
                        }
                        this.updatePolling();
                    }
                    finally {
                        if (this.lifecycleGeneration === generation) {
                            this.pairingPollBusy = false;
                        }
                    }
                }, 1000);
            }
        }
        else if (this.pairingTimer != null) {
            window.clearInterval(this.pairingTimer);
            this.pairingTimer = null;
        }
        const shouldPollActivity = this.state.liveActivityEnabled;
        if (shouldPollActivity) {
            if (this.activityTimer == null) {
                this.activityTimer = window.setInterval(async () => {
                    if (this.activityPollBusy || !this.initialized) {
                        return;
                    }
                    this.activityPollBusy = true;
                    const generation = this.lifecycleGeneration;
                    try {
                        await this.refreshActivity();
                    }
                    finally {
                        if (this.lifecycleGeneration === generation) {
                            this.activityPollBusy = false;
                        }
                    }
                }, 2000);
                void this.pollActivityOnce();
            }
        }
        else if (this.activityTimer != null) {
            window.clearInterval(this.activityTimer);
            this.activityTimer = null;
        }
    }
    stopPolling() {
        if (this.pairingTimer != null) {
            window.clearInterval(this.pairingTimer);
            this.pairingTimer = null;
        }
        if (this.activityTimer != null) {
            window.clearInterval(this.activityTimer);
            this.activityTimer = null;
        }
    }
    async pollActivityOnce() {
        if (this.activityPollBusy || !this.initialized) {
            return;
        }
        this.activityPollBusy = true;
        const generation = this.lifecycleGeneration;
        try {
            await this.refreshActivity();
        }
        finally {
            if (this.lifecycleGeneration === generation) {
                this.activityPollBusy = false;
            }
        }
    }
    async handlePairingCompletion() {
        let result = await this.refreshPairingResult(true);
        if (!result || result.status === "none") {
            await this.delay(350);
            result = await this.refreshPairingResult(true);
        }
        if (!result || result.status === "none") {
            await this.delay(650);
            await this.refreshPairingResult(true);
        }
        await this.refreshSensors();
    }
    patchLoading(key, value) {
        this.setState({ loading: { ...this.state.loading, [key]: value } });
    }
    samePairingStatus(left, right) {
        return (Boolean(left?.active) === Boolean(right?.active) &&
            String(left?.phase || "idle") === String(right?.phase || "idle") &&
            (left?.started_at || 0) === (right?.started_at || 0) &&
            (left?.expires_at || 0) === (right?.expires_at || 0) &&
            (left?.final_expires_at || 0) === (right?.final_expires_at || 0) &&
            (left?.window_seconds || 0) === (right?.window_seconds || 0) &&
            Math.round((left?.grace_remaining || 0) * 10) ===
                Math.round((right?.grace_remaining || 0) * 10) &&
            Boolean(left?.in_safety_window) === Boolean(right?.in_safety_window) &&
            Boolean(left?.accepting_late_bursts) ===
                Boolean(right?.accepting_late_bursts) &&
            Math.round((left?.remaining || 0) * 10) ===
                Math.round((right?.remaining || 0) * 10));
    }
    samePairingResult(left, right) {
        return JSON.stringify(left || null) === JSON.stringify(right || null);
    }
    sameActivity(left, right) {
        const leftKeys = Object.keys(left);
        const rightKeys = Object.keys(right);
        if (leftKeys.length !== rightKeys.length) {
            return false;
        }
        for (const key of leftKeys) {
            if ((left[key] || 0) !== (right[key] || 0)) {
                return false;
            }
        }
        return true;
    }
    setError(error) {
        const message = error instanceof Error ? error.message : String(error);
        this.setState({ error: message });
    }
    delay(ms) {
        return new Promise((resolve) => window.setTimeout(resolve, ms));
    }
    beginRequest(key) {
        return {
            generation: this.lifecycleGeneration,
            hass: this.hass,
            key,
            requestId: ++this.requestIds[key],
        };
    }
    updateHass(hass) {
        if (this.initialized && hass) {
            this.hass = hass;
        }
    }
    isCurrent(generation, hass) {
        return (this.initialized &&
            this.lifecycleGeneration === generation);
    }
    isRequestCurrent(context) {
        return (this.isCurrent(context.generation, context.hass) &&
            this.requestIds[context.key] === context.requestId);
    }
    operationContext() {
        return {
            generation: this.lifecycleGeneration,
            hass: this.hass,
        };
    }
    isOperationCurrent(context) {
        return this.isCurrent(context.generation, context.hass);
    }
    setState(patch) {
        this.state = { ...this.state, ...patch };
        this.dispatchEvent(new Event("change"));
    }
}

