import { formatApiError, getLit } from "../utils.js?v=34";
import { submitDialogMutation } from "./dialog_commit.js?v=4";
import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import { rubiseStyles } from "./ui_theme.js?v=7";
import { RfBridgeController } from "./rf_bridge/state/rf-bridge-controller.js?v=16";
import { downloadJson } from "./rf_bridge/utils/formatters.js?v=11";
import { resolveLayoutMode } from "./rf_bridge/utils/responsive.js?v=4";
import { summarizeWarnings } from "./rf_bridge/utils/warnings.js?v=7";
import { fetchHelpMetadata } from "./rf_bridge/api/rf-bridge-api.js?v=12";
import "./rf_bridge/components/rf-bridge-confirm-dialog.js?v=10";
import "./rf_bridge/components/rf-bridge-edit-signature-dialog.js?v=11";
import "./rf_bridge/components/rf-bridge-live-activity-drawer.js?v=11";
import "./rf_bridge/components/rf-bridge-shell.js?v=15";
import "./rf_bridge/views/rf-bridge-diagnostics-view.js?v=22";
import "./rf_bridge/views/rf-bridge-import-export-view.js?v=14";
import "./rf_bridge/views/rf-bridge-overview-view.js?v=18";
import "./rf_bridge/views/rf-bridge-pairing-view.js?v=23";
import "./rf_bridge/views/rf-bridge-settings-view.js?v=9";
import "./rf_bridge/views/rf-bridge-sensors-view.js?v=27";

const { LitElement, html, css } = getLit();
class RfBridgePanel extends LitElement {
    static properties = {
        hass: { attribute: false },
        config: { attribute: false },
        t: { attribute: false },
        language: { attribute: false },
        clockFormat: { attribute: false },
        supportedPanelLanguages: { attribute: false },
        narrow: { type: Boolean },
    };

    constructor() {
        super();
        this.controller = new RfBridgeController();
        this.narrow = false;
        this.panelState = this.controller.getState();
        this.diagnostics = null;
        this.notice = "";
        this.confirmPayload = null;
        this.editSignatureSensorId = null;
        this.editSignatureRestoreDraft = null;
        this.importPayload = null;
        this.importPreviewRows = [];
        this.importStrategy = "add_safe";
        this.pairingSessionStarted = false;
        this.pairingResultVisible = false;
        this.manualAddResetKey = 0;
        this.layoutMode = "desktop";
        this.pendingConfirmAction = null;
        this.diagnosticsLoading = false;
        this.diagnosticsLoadPromise = null;
        this.diagnosticsFilter = null;
        this.helpLoaded = false;
        this.helpLoading = false;
        this.helpError = "";
        this.helpMetadata = null;
        this.helpInitialSection = "what";
        this.viewGeneration = 0;
        this.viewConnected = false;
        this.controllerInitPromise = null;
        this.controllerInitHass = null;
    }
    connectedCallback() {
        super.connectedCallback();
        this.viewConnected = true;
        this.viewGeneration += 1;
        this.unsubscribe = this.controller.subscribe(() => {
            const previousView = this.panelState.selectedView;
            const previousPairingActive = Boolean(this.panelState.pairingStatus?.active);
            this.panelState = this.controller.getState();
            if (previousView !== "diagnostics" &&
                this.panelState.selectedView === "diagnostics") {
                void this.loadDiagnostics();
            }
            const pairingNowActive = Boolean(this.panelState.pairingStatus?.active);
            const hasRealPairingResult = Boolean(this.panelState.pairingResult &&
                this.panelState.pairingResult.status !== "none");
            if (this.pairingSessionStarted &&
                !pairingNowActive &&
                hasRealPairingResult &&
                (previousPairingActive || !this.pairingResultVisible)) {
                this.pairingResultVisible = true;
            }
            this.requestUpdate();
        });
        this.resizeObserver?.observe(this);
        void this.ensureControllerInitialized();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.viewConnected = false;
        this.viewGeneration += 1;
        this.unsubscribe?.();
        this.unsubscribe = null;
        this.resizeObserver?.disconnect();
        this.controller.destroy();
        this.controllerInitPromise = null;
        this.controllerInitHass = null;
        this.diagnosticsLoading = false;
        this.diagnosticsLoadPromise = null;
        this.helpLoading = false;
        window.clearTimeout(this.noticeTimer);
    }
    firstUpdated() {
        this.resizeObserver = new ResizeObserver((entries) => {
            const width = entries[0]?.contentRect.width || this.clientWidth;
            this.syncLayoutMode(width);
        });
        this.resizeObserver.observe(this);
        this.syncLayoutMode(this.clientWidth);
    }
    updated(changed) {
        if (changed.has("hass") && this.hass) {
            if (this.controller.initialized) {
                this.controller.updateHass(this.hass);
            }
            else {
                void this.ensureControllerInitialized();
            }
        }
        if (changed.has("narrow")) {
            this.syncLayoutMode(this.clientWidth);
        }
    }
    async ensureControllerInitialized() {
        const hass = this.hass;
        if (!this.viewConnected || !hass) {
            return;
        }
        if (this.controller.initialized) {
            this.controller.updateHass(hass);
            return;
        }
        if (this.controllerInitPromise && this.controllerInitHass === hass) {
            return this.controllerInitPromise;
        }
        const generation = this.viewGeneration;
        this.controllerInitHass = hass;
        const promise = this.controller.initialize(hass);
        this.controllerInitPromise = promise;
        try {
            await promise;
        }
        finally {
            if (this.viewGeneration === generation && this.controllerInitPromise === promise) {
                this.controllerInitPromise = null;
                this.controllerInitHass = null;
            }
        }
    }
    async requestPanelRefresh() {
        if (this.hass) {
            if (!this.controller.initialized) {
                await this.ensureControllerInitialized();
            }
            else {
                this.controller.updateHass(this.hass);
                await Promise.allSettled([
                    this.controller.refreshSensors(),
                    this.controller.refreshActivity(),
                    this.controller.refreshPairingStatus(),
                    this.controller.refreshPairingResult(true),
                ]);
            }
            this.controller.updatePolling();
        }
        this.requestUpdate();
    }
    render() {
        const t = this.t || ((key) => key);
        const integratedDisabled = !this.config?.rf_bridge?.enabled;
        const warningSummary = summarizeWarnings(this.panelState.sensors);
        const warningCount = Object.values(warningSummary).reduce((sum, value) => sum + Number(value || 0), 0);
        const recentCount = Object.values(this.panelState.activity || {}).filter((timestamp) => Number(timestamp || 0) > 0).length;
        const pairingLabel = this.panelState.pairingStatus?.active
            ? t("rfBridge.pairing.status.listening")
            : t("rfBridge.pairing.status.idle");
        const selectedSensor = this.panelState.selectedSensorId
            ? this.panelState.sensorsById[this.panelState.selectedSensorId] || null
            : null;
        return html `
      <div class=${`app ${this.layoutMode}`}>
        <ha-rf-bridge-shell
          .title=${t("rfBridge.title")}
          .t=${t}
          .language=${this.language}
          .selectedView=${this.panelState.selectedView}
          .runtimeLabel=${integratedDisabled ? t("common.disabled") : t("common.active")}
          .runtimeTone=${integratedDisabled ? "warning" : "success"}
          .metrics=${[
            { label: t("rfBridge.overview.pairedSensors"), value: this.panelState.sensors.length, view: "sensors" },
            { label: t("rfBridge.overview.recentActivityCount"), value: recentCount, view: "sensors" },
            { label: t("rfBridge.overview.warnings.title"), value: warningCount, view: "diagnostics", tone: warningCount ? "warning" : "success" },
            { label: t("rfBridge.overview.pairingStatus"), value: pairingLabel, view: "pairing" },
          ]}
          .loading=${Object.values(this.panelState.loading).some(Boolean)}
          .error=${this.errorText(this.panelState.error)}
          .layoutMode=${this.layoutMode}
          @navigate=${this.onNavigate}
          @refresh=${this.onRefresh}
        >
          ${this.notice ? html `<div class="notice">${this.notice}</div>` : null}
          ${integratedDisabled ? html `<div class="notice disabled">${t("rfBridge.disabledNotice")}</div>` : null}
          ${this.panelState.selectedView === "overview"
            ? html `
                <ha-rf-bridge-overview-view
                  .layoutMode=${this.layoutMode}
                  .t=${t}
                  .sensors=${this.panelState.sensors}
                  .excludedSensors=${this.panelState.excludedSensors || []}
                  .suppressionTombstones=${this.panelState.suppressionTombstones || []}
                  .pairingStatus=${this.panelState.pairingStatus}
                  .pairingResult=${this.panelState.pairingResult}
                  .activity=${this.panelState.activity}
                  .now=${Date.now() / 1000}
                  @open-sensor=${this.onOpenSensor}
                  @open-live-activity=${this.onOpenLiveActivity}
                  @open-warning-filter=${this.onOpenWarningFilter}
                  @open-sensors=${this.onOpenSensors}
                  @open-import-export=${this.onOpenImportExport}
                  @open-diagnostics=${this.onOpenDiagnostics}
                  @open-diagnostics-filter=${this.onOpenDiagnosticsFilter}
                  @open-system-settings=${this.onOpenSystemSettings}
                  @start-pairing=${this.onStartPairing}
                  @refresh-sensors=${this.onRefresh}
                  @export-sensors=${this.onExportSensors}
                  @download-diagnostics=${this.onDownloadDiagnostics}
                  .disabled=${integratedDisabled}
                ></ha-rf-bridge-overview-view>
              `
            : null}

          ${this.panelState.selectedView === "pairing"
            ? html `
                <ha-rf-bridge-pairing-view
                  .layoutMode=${this.layoutMode}
                  .t=${t}
                  .pairingStatus=${this.panelState.pairingStatus}
                  .pairingResult=${this.panelState.pairingResult}
                  .disabled=${integratedDisabled}
                  .showResult=${this.pairingResultVisible}
                  .manualAddResetKey=${this.manualAddResetKey}
                  @start-pairing=${this.onStartPairing}
                  @confirm-pairing=${this.onConfirmPairing}
                  @door-state-now=${this.onDoorStateNow}
                  @open-system-settings=${this.onOpenSystemSettings}
                  @manual-add-sensor=${this.onManualAddSensor}
                  @open-sensor=${this.onOpenSensor}
                  @open-diagnostics=${this.onOpenDiagnostics}
                ></ha-rf-bridge-pairing-view>
              `
            : null}

          ${this.panelState.selectedView === "sensors"
            ? html `
                <ha-rf-bridge-sensors-view
                  .layoutMode=${this.layoutMode}
                  .t=${t}
                  .language=${this.language}
                  .clockFormat=${this.clockFormat}
                  .sensors=${this.panelState.sensors}
                  .activity=${this.panelState.activity}
                  .liveActivityEnabled=${this.panelState.liveActivityEnabled}
                  .selectedSensor=${selectedSensor}
                  .selectedSensorId=${this.panelState.selectedSensorId}
                  .searchQuery=${this.panelState.searchQuery}
                  .typeFilter=${this.panelState.typeFilter}
                  .warningFilter=${this.panelState.warningFilter}
                  .sortMode=${this.panelState.sortMode}
                  .now=${Date.now() / 1000}
                  .narrow=${this.narrow}
                  .loading=${this.panelState.loading.sensorAction}
                  @open-sensor=${this.onOpenSensorFromSensorsView}
                  @select-sensor=${this.onSelectSensor}
                  @search-query-changed=${this.onSearchQueryChanged}
                  @type-filter-changed=${this.onTypeFilterChanged}
                  @warning-filter-changed=${this.onWarningFilterChanged}
                  @sort-mode-changed=${this.onSortModeChanged}
                  @save-metadata=${this.onSaveMetadata}
                  @request-reset-learning=${this.onRequestResetLearning}
                  @request-delete-sensor=${this.onRequestDelete}
                  @request-sensor-lifecycle=${this.onRequestSensorLifecycle}
                  @request-edit-signature=${this.onRequestEditSignature}
                  @refresh-sensors=${this.onRefresh}
                  @clear-filters=${this.onClearFilters}
                  @start-pairing=${this.onStartPairing}
                  @open-diagnostics=${this.onOpenDiagnostics}
                  @toggle-live-activity=${this.onToggleLiveActivity}
                  @dirty-change=${this.onDirtyChange}
                  @anomaly-action=${this.onAnomalyAction}
                  @dismiss-all-anomalies=${this.onDismissAllAnomalies}
                ></ha-rf-bridge-sensors-view>
              `
            : null}

          ${this.panelState.selectedView === "import-export"
            ? html `
                <ha-rf-bridge-import-export-view
                  .layoutMode=${this.layoutMode}
                  .t=${t}
                  .importValidation=${this.panelState.importValidation}
                  .previewRows=${this.importPreviewRows}
                  .importStaged=${Boolean(this.importPayload)}
                  .loadingValidate=${this.panelState.loading.importValidate}
                  .loadingApply=${this.panelState.loading.importApply}
                  .importStrategy=${this.importStrategy}
                  @import-file-selected=${this.onImportFileSelected}
                  @import-strategy-changed=${this.onImportStrategyChanged}
                  @validate-import=${this.onValidateImport}
                  @apply-import=${this.onApplyImport}
                  @export-sensors=${this.onExportSensors}
                  @download-diagnostics=${this.onDownloadDiagnostics}
                ></ha-rf-bridge-import-export-view>
              `
            : null}

          ${this.panelState.selectedView === "settings"
            ? html`<ha-rf-bridge-settings-view
                .config=${this.config}
                .t=${t}
                .layoutMode=${this.layoutMode}
              ></ha-rf-bridge-settings-view>`
            : null}

          ${this.panelState.selectedView === "diagnostics"
            ? html `
                <ha-rf-bridge-diagnostics-view
                  .layoutMode=${this.layoutMode}
                  .t=${t}
                  .language=${this.language}
                  .clockFormat=${this.clockFormat}
                  .diagnostics=${this.diagnostics}
                  .warningFilter=${this.diagnosticsFilter}
                  @open-sensor=${this.onOpenSensor}
                  @download-diagnostics=${this.onDownloadDiagnostics}
                  @anomaly-action=${this.onAnomalyAction}
                  @dismiss-all-anomalies=${this.onDismissAllAnomalies}
                ></ha-rf-bridge-diagnostics-view>
              `
            : null}

          ${this.panelState.selectedView === "help"
            ? this.renderHelpView(t)
            : this.renderContextHelp(t)}
        </ha-rf-bridge-shell>

        <ha-rf-bridge-confirm-dialog
          .t=${t}
          .open=${Boolean(this.confirmPayload)}
          .payload=${this.confirmPayload}
          @cancel=${this.closeConfirm}
          @confirm=${this.confirmAction}
        ></ha-rf-bridge-confirm-dialog>

        <ha-rf-bridge-edit-signature-dialog
          .t=${t}
          .open=${Boolean(this.editSignatureSensorId)}
          .sensor=${this.editSignatureSensorId
            ? this.panelState.sensorsById[this.editSignatureSensorId] || null
            : null}
          .restoreDraft=${this.editSignatureRestoreDraft}
          .allSensors=${this.panelState.sensors}
          .loading=${this.panelState.loading.sensorAction}
          @cancel=${this.closeSignatureDialog}
          @save-signature=${this.onSaveSignature}
          @dirty-change=${this.onSignatureDialogDirtyChange}
        ></ha-rf-bridge-edit-signature-dialog>

        <ha-rf-bridge-live-activity-drawer
          .t=${t}
          .layoutMode=${this.layoutMode}
          .open=${this.panelState.liveActivityEnabled}
          .sensors=${this.panelState.sensors}
          .activity=${this.panelState.activity}
          .now=${Date.now() / 1000}
          @close=${this.onCloseLiveActivity}
          @refresh-live-activity=${this.onRefreshLiveActivity}
          @open-sensor=${this.onOpenSensorFromLiveDrawer}
        ></ha-rf-bridge-live-activity-drawer>
      </div>
    `;
    }
    syncLayoutMode(width) {
        const nextMode = resolveLayoutMode(width, this.narrow);
        if (nextMode !== this.layoutMode) {
            this.layoutMode = nextMode;
        }
    }
    async onRefresh() {
        if (this.panelState.selectedView === "help") {
            await this.loadHelp(true);
            return;
        }
        await Promise.all([
            this.controller.refreshSensors(),
            this.controller.refreshPairingStatus(),
            this.controller.refreshPairingResult(true),
            this.controller.refreshActivity(),
        ]);
        if (this.panelState.selectedView === "diagnostics") {
            await this.loadDiagnostics();
        }
        const t = this.t || ((key) => key);
        this.setNotice(t("rfBridge.refreshed"));
    }
    async onNavigate(event) {
        const view = event.detail;
        if (!(await this.confirmDiscard())) {
            return;
        }
        if (view === "sensors") {
            this.controller.clearSensorFilters();
        }
        this.controller.selectView(view);
        if (view === "help") {
            void this.loadHelp();
        }
    }

    // Styled replacement for the controller's window.confirm() discard prompt.
    async confirmDiscard() {
        if (!this.controller?.hasDirtyForms) {
            return true;
        }
        const t = this.t || ((key) => key);
        const confirmed = await rubiseConfirm(this, t("settingsSave.leaveConfirm"), { confirmLabel: t("settingsSave.discard") });
        if (confirmed) {
            this.controller.dirtyKeys.clear();
        }
        return confirmed;
    }
    hasUnsavedDraft() {
        return !!this.controller?.hasDirtyForms;
    }

    discardUnsavedDraft() {
        this.controller?.dirtyKeys?.clear?.();
    }
    renderHelpView(t) {
        if (!this.helpLoaded) {
            return html `
              <section class="help-fallback" aria-live="polite">
                <strong>${this.helpLoading
                    ? t("rfBridge.help.loading")
                    : t("rfBridge.help.loadFailed")}</strong>
                <span>${this.helpError || t("rfBridge.help.failureIsolation")}</span>
                ${!this.helpLoading
                    ? html `<button @click=${() => this.loadHelp(true)}>${t("common.retry")}</button>`
                    : null}
              </section>
            `;
        }
        return html `
          <ha-rf-bridge-help-view
            .t=${t}
            .layoutMode=${this.layoutMode}
            .metadata=${this.helpMetadata}
            .metadataError=${this.helpError}
            .initialSection=${this.helpInitialSection}
            @navigate-help-target=${this.onHelpTarget}
          ></ha-rf-bridge-help-view>
        `;
    }
    renderContextHelp(t) {
        const map = {
            overview: "what",
            pairing: "pairing",
            sensors: "sensorManagement",
            "import-export": "importExport",
            settings: "settings",
            diagnostics: "diagnostics",
        };
        // Context copy uses "settings"; help sections use setup/advanced IDs.
        const helpTargets = { settings: "setup" };
        const section = map[this.panelState.selectedView];
        if (!section) {
            return null;
        }
        const helpSection = helpTargets[section] || section;
        return html `
          <aside class="context-help">
            <div>
              <strong>${t(`rfBridge.help.context.${section}.title`)}</strong>
              <span>${t(`rfBridge.help.context.${section}.description`)}</span>
            </div>
            <button @click=${() => this.openHelp(helpSection)}>
              ${t("rfBridge.help.context.openGuide")}
            </button>
          </aside>
        `;
    }
    async loadHelp(force = false) {
        if (this.helpLoading || (this.helpLoaded && !force)) {
            return;
        }
        this.helpLoading = true;
        this.helpError = "";
        this.requestUpdate();
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            await import("./rf_bridge/views/rf-bridge-help-view.js?v=8");
            if (!this.isViewCurrent(generation, hass)) {
                return;
            }
            this.helpLoaded = true;
            try {
                const metadata = await fetchHelpMetadata(hass);
                if (this.isViewCurrent(generation, hass)) {
                    this.helpMetadata = metadata;
                }
            }
            catch (error) {
                if (this.isViewCurrent(generation, hass)) {
                    this.helpError = formatApiError(error, "RF Bridge help is unavailable");
                }
            }
        }
        catch (error) {
            if (this.isViewCurrent(generation, hass)) {
                this.helpLoaded = false;
                this.helpError = formatApiError(error, "RF Bridge help is unavailable");
            }
        }
        finally {
            if (this.isViewCurrent(generation, hass)) {
                this.helpLoading = false;
                this.requestUpdate();
            }
        }
    }
    async openHelp(section = "what") {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.helpInitialSection = section;
        this.controller.selectView("help");
        void this.loadHelp();
    }
    onHelpTarget(event) {
        const target = event.detail?.target;
        if (target === "system") {
            this.onOpenSystemSettings();
            return;
        }
        if (target) {
            this.controller.selectView(target);
        }
    }
    async onOpenSensor(event) {
        const sensorId = event.detail;
        if (!sensorId) {
            return;
        }
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.clearSensorFilters();
        this.controller.selectSensor(sensorId);
    }
    async onOpenWarningFilter(event) {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.clearSensorFilters();
        this.controller.setWarningFilter(event.detail);
        this.controller.selectView("sensors");
    }
    async onOpenSensors() {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.clearSensorFilters();
        this.controller.selectView("sensors");
    }
    async onOpenImportExport() {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.selectView("import-export");
    }
    async onOpenDiagnostics() {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.diagnosticsFilter = null;
        this.controller.selectView("diagnostics");
    }
    async onOpenDiagnosticsFilter(event) {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.diagnosticsFilter = event.detail || null;
        this.controller.selectView("diagnostics");
    }
    async onOpenSystemSettings() {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.selectView("settings");
    }
    async onOpenLiveActivity() {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.setLiveActivityEnabled(true);
        const t = this.t || ((key) => key);
        this.setNotice(t("rfBridge.notices.liveOpened"));
    }
    async onOpenSensorFromSensorsView(event) {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.selectSensor(event.detail);
    }
    async onSelectSensor(event) {
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.selectSensor(event.detail);
    }
    onSearchQueryChanged(event) {
        this.controller.setSearchQuery(event.detail);
    }
    onTypeFilterChanged(event) {
        this.controller.setTypeFilter(event.detail);
    }
    onWarningFilterChanged(event) {
        this.controller.setWarningFilter(event.detail);
    }
    onSortModeChanged(event) {
        this.controller.setSortMode(event.detail);
    }
    onClearFilters() {
        this.controller.clearSensorFilters();
    }
    onToggleLiveActivity(event) {
        this.controller.setLiveActivityEnabled(Boolean(event.detail));
        const t = this.t || ((key) => key);
        this.setNotice(event.detail
            ? t("rfBridge.notices.liveEnabled")
            : t("rfBridge.notices.livePaused"));
    }
    onCloseLiveActivity() {
        this.controller.setLiveActivityEnabled(false);
        const t = this.t || ((key) => key);
        this.setNotice(t("rfBridge.notices.liveClosed"));
    }
    async onRefreshLiveActivity() {
        const generation = this.viewGeneration;
        const hass = this.hass;
        await this.controller.refreshActivity();
        if (!this.isViewCurrent(generation, hass)) return;
        const t = this.t || ((key) => key);
        this.setNotice(t("rfBridge.notices.liveRefreshed"));
    }
    async onOpenSensorFromLiveDrawer(event) {
        const sensorId = event.detail;
        if (!sensorId) {
            return;
        }
        if (!(await this.confirmDiscard())) {
            return;
        }
        this.controller.setLiveActivityEnabled(false);
        this.controller.clearSensorFilters();
        this.controller.selectSensor(sensorId);
    }
    async onStartPairing(event) {
        const generation = this.viewGeneration;
        const hass = this.hass;
        // Quick actions send no detail (null); the pairing view sends its choices.
        const detail = event?.detail ?? null;
        const requestedWindowSeconds = typeof detail === "number"
            ? detail
            : detail?.windowSeconds;
        const requestedProfile = detail !== null && typeof detail === "object" ? detail.profile : undefined;
        const started = await this.controller.startPairing({
            windowSeconds: requestedWindowSeconds,
            profile: requestedProfile,
        });
        if (!this.isViewCurrent(generation, hass)) return;
        this.controller.selectView("pairing");
        if (!started) {
            return;
        }
        this.pairingSessionStarted = true;
        this.pairingResultVisible = false;
        const t = this.t || ((key) => key);
        this.setNotice(t("rfBridge.notices.pairingStarted", {
            suffix: requestedWindowSeconds ? ` (${requestedWindowSeconds}s)` : "",
        }));
    }
    errorText(error) {
        if (!error) {
            return "";
        }
        const t = this.t || ((key) => key);
        if (String(error).startsWith("rf_code_owned_by_other_sensor")) {
            return t("rfBridge.errors.codeOwnedByOtherSensor");
        }
        if (String(error).startsWith("rf_no_trigger_code")) {
            return `${t("errors.saveFailed")}: ${t("rfBridge.warnings.noTriggerAnchor.description")}`;
        }
        const code = /^([a-z][a-z0-9_]+)(?=$|[\s(])/.exec(String(error))?.[1];
        const known = code ? t(`errors.${code}`) : "";
        return known && known !== `errors.${code}` ? known : error;
    }
    async onDoorStateNow(event) {
        const { sensorId, state, onSaved, onFailed } = event.detail;
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            const saved = await this.controller.saveSensorMetadata(sensorId, {
                semantic_mapping_action: "now",
                door_state: state,
            });
            if (!saved || !this.isViewCurrent(generation, hass)) return;
            onSaved?.();
        }
        catch (error) {
            // The controller's error banner can be off-screen above the question,
            // and a background refresh may already have cleared its message.
            if (!this.isViewCurrent(generation, hass)) return;
            const t = this.t || ((key) => key);
            onFailed?.(error?.code === "stale_config_revision"
                ? t("errors.saveFailed")
                : this.errorText(error?.message) || t("errors.saveFailed"));
        }
    }
    async onConfirmPairing(event) {
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            const result = await this.controller.confirmPairing(event.detail || {});
            if (!result || !this.isViewCurrent(generation, hass)) return;
            this.pairingResultVisible = true;
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.guidedPairingSaved", {
                sensorId: result.sensor_id || "",
            }));
        }
        catch {
            // controller already set the error banner
        }
    }
    async onManualAddSensor(event) {
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            const sensorId = await this.controller.createManualSensor(event.detail);
            if (!sensorId || !this.isViewCurrent(generation, hass)) return;
            this.manualAddResetKey += 1;
            this.controller.selectSensor(sensorId);
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.manualCreated", { sensorId }));
        }
        catch {
            // controller already set the error banner
        }
    }
    async onExportSensors() {
        const payload = await this.controller.exportSensors();
        if (!payload) {
            return;
        }
        const date = new Date().toISOString().slice(0, 10);
        downloadJson(`rf_bridge_sensors_${date}.json`, payload);
        const capacity = payload.import_compatibility;
        if (capacity) {
            const t = this.t || ((key) => key);
              const key = capacity.fits_import_limits === false ? "importIncompatible"
                  : capacity.fits_import_limits !== true ? "importUnknown"
                  : capacity.near_limit_warning ? "importNearLimit" : "importFits";
              this.setNotice(t(`backup.results.${key}`));
        }
    }
    async onDownloadDiagnostics() {
        const diagnostics = this.diagnostics || (await this.loadDiagnostics());
        if (!diagnostics) {
            return;
        }
        this.diagnostics = diagnostics;
        const ts = new Date().toISOString().replace(/[:.]/g, "-");
        downloadJson(`rf_bridge_diagnostics_${ts}.json`, diagnostics);
    }
    async loadDiagnostics() {
        if (this.diagnosticsLoading && this.diagnosticsLoadPromise) {
            return this.diagnosticsLoadPromise;
        }
        this.diagnosticsLoading = true;
        const generation = this.viewGeneration;
        const hass = this.hass;
        this.diagnosticsLoadPromise = (async () => {
            const diagnostics = await this.controller.fetchDiagnostics();
            if (diagnostics && this.isViewCurrent(generation, hass)) {
                this.diagnostics = diagnostics;
            }
            return this.isViewCurrent(generation, hass) ? diagnostics : null;
        })();
        try {
            return await this.diagnosticsLoadPromise;
        }
        finally {
            if (this.isViewCurrent(generation, hass)) {
                this.diagnosticsLoading = false;
                this.diagnosticsLoadPromise = null;
            }
        }
    }
    async onSaveMetadata(event) {
        const { sensorId, changes } = event.detail;
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            const saved = await this.controller.saveSensorMetadata(sensorId, changes);
            if (!saved || !this.isViewCurrent(generation, hass)) return;
            this.controller.setDirty("sensor-detail", false);
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.metadataUpdated"));
        }
        catch {
            // controller already set the error banner
        }
    }
    onRequestResetLearning(event) {
        const { sensorId, mode } = event.detail;
        const sensor = this.panelState.sensorsById[sensorId];
        const t = this.t || ((key) => key);
        this.openConfirm({
            title: mode === "reset_learning_only" ? t("rfBridge.confirm.resetLearningTitle") : t("rfBridge.confirm.resetLearningAndOverrideTitle"),
            message: mode === "reset_learning_only"
                ? t("rfBridge.confirm.resetLearningMessage")
                : t("rfBridge.confirm.resetLearningAndOverrideMessage"),
            confirmLabel: t("common.reset"),
            severity: "sensitive",
        }, async () => {
            const generation = this.viewGeneration;
            const hass = this.hass;
            const reset = await this.controller.resetSensorLearning(sensorId, mode);
            if (!reset || !this.isViewCurrent(generation, hass)) return;
            this.setNotice(t("rfBridge.notices.resetDone", { name: sensor?.name || sensorId, mode: mode.replace(/_/g, " ") }));
        });
    }
    async onRequestDelete(event) {
        const sensorId = event.detail;
        const sensor = this.panelState.sensorsById[sensorId];
        if (!sensor) {
            return;
        }
        const t = this.t || ((key) => key);
        let preview;
        try {
            preview = await this.controller.previewSensorLifecycle(sensorId, "exclude");
            if (!preview) return;
        }
        catch (error) {
            this.setNotice(error?.message || "RF Bridge lifecycle preview failed", "error");
            return;
        }
        this.openConfirm({
            title: t("rfBridge.confirm.deleteSensorTitle"),
            message: t("rfBridge.confirm.deleteSensorMessage", { name: sensor.name }),
            confirmLabel: t("common.delete"),
            severity: "danger",
            details: [
                t("rfBridge.confirm.sensorId", { id: sensor.sensor_id }),
                t("rfBridge.confirm.type", { type: sensor.effective_type }),
                t("rfBridge.confirm.signature", { signature: (sensor.signature || []).join(", ") || t("common.none") }),
                ...(preview.derived_reconciliation || []),
            ],
        }, async () => {
            const generation = this.viewGeneration;
            const hass = this.hass;
            const deleted = await this.controller.deleteSensor(sensorId, preview.preview_token);
            if (!deleted || !this.isViewCurrent(generation, hass)) return;
            this.setNotice(t("rfBridge.confirm.deletedNotice", { name: sensor.name }));
        });
    }
    async onRequestSensorLifecycle(event) {
        const { sensor, action } = event.detail || {};
        if (!sensor?.sensor_id || !["restore", "purge", "forget"].includes(action)) return;
        try {
            const preview = await this.controller.previewSensorLifecycle(sensor.sensor_id, action);
            if (!preview) return;
            const t = this.t || ((key) => key);
            const label = action === "restore"
                ? t("rfBridge.confirm.lifecycleRestore")
                : action === "purge"
                    ? t("rfBridge.confirm.lifecyclePurge")
                    : t("rfBridge.confirm.lifecycleForget");
            this.openConfirm({
                title: t("rfBridge.confirm.lifecycleTitle", { action: label, name: sensor.name || sensor.sensor_id }),
                message: action === "restore"
                    ? t("rfBridge.confirm.lifecycleRestoreMessage")
                    : t("rfBridge.confirm.lifecycleIrreversibleMessage"),
                confirmLabel: label,
                severity: action === "restore" ? "sensitive" : "danger",
                details: preview.derived_reconciliation || [],
            }, async () => {
                const generation = this.viewGeneration;
                const hass = this.hass;
                const applied = await this.controller.applySensorLifecycle(sensor.sensor_id, action, preview.preview_token);
                if (!applied || !this.isViewCurrent(generation, hass)) return;
                this.setNotice(t("rfBridge.confirm.lifecycleDone", { action }));
            });
        }
        catch (error) {
            const t = this.t || ((key) => key);
            this.setNotice(error?.message || t("rfBridge.confirm.lifecyclePreviewFailed"));
        }
    }
    onRequestEditSignature(event) {
        const sensorId = event.detail;
        const sensor = this.panelState.sensorsById[sensorId];
        if (!sensor) {
            return;
        }
        const t = this.t || ((key) => key);
        this.openConfirm({
            title: t("rfBridge.confirm.editCodesTitle"),
            message: t("rfBridge.confirm.editCodesMessage"),
            confirmLabel: t("common.continue"),
            severity: "danger",
            details: [
                `${t("sensorAlerts.fields.sensor")}: ${sensor.name}`,
                t("rfBridge.confirm.currentSignature", { signature: (sensor.signature || []).join(", ") || t("common.none") }),
            ],
            acknowledgeLabel: t("rfBridge.confirm.editCodesAcknowledge"),
        }, () => {
            this.editSignatureSensorId = sensorId;
        });
    }
    async onSaveSignature(event) {
        const { sensorId, signature, impact } = event.detail;
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            await submitDialogMutation({
                draft: { editSignatureSensorId: sensorId, signature: [...signature] },
                close: () => {
                    this.editSignatureSensorId = null;
                    this.editSignatureRestoreDraft = null;
                },
                reopen: (remembered) => {
                    this.editSignatureRestoreDraft = remembered?.signature ?? [...signature];
                    this.editSignatureSensorId = remembered?.editSignatureSensorId ?? sensorId;
                    this.controller.setDirty("signature-dialog", true);
                },
                dispatch: async () => {
                    const saved = await this.controller.saveSignatureEdit(sensorId, signature);
                    if (!saved || !this.isViewCurrent(generation, hass)) return;
                    this.controller.setDirty("signature-dialog", false);
                    const significant = impact.removedCodes.length > 0 || impact.isLargeChange;
                    const t = this.t || ((key) => key);
                    this.setNotice(significant
                        ? t("rfBridge.notices.codesUpdatedResetRecommended")
                        : t("rfBridge.notices.codesUpdated"));
                },
            });
        } catch {
            // reopen + controller error banner already handled
        }
    }
    onSignatureDialogDirtyChange(event) {
        this.controller.setDirty("signature-dialog", Boolean(event.detail));
    }
    onDirtyChange(event) {
        this.controller.setDirty("sensor-detail", Boolean(event.detail));
    }
    async onAnomalyAction(event) {
        const detail = event.detail || {};
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            const result = await this.controller.performAnomalyAction(detail);
            if (!result || !this.isViewCurrent(generation, hass)) return;
            if (this.panelState.selectedView === "diagnostics") {
                await this.loadDiagnostics();
            }
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.anomalyUpdated"));
        }
        catch {
            // controller already set the error banner
        }
    }
    async onDismissAllAnomalies(event) {
        const sensorId = event.detail?.sensorId || this.panelState.selectedSensorId || null;
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            const result = await this.controller.performAnomalyAction({
                sensor_id: sensorId,
                action: "dismiss_all_anomalies",
            });
            if (!result || !this.isViewCurrent(generation, hass)) return;
            if (this.panelState.selectedView === "diagnostics") {
                await this.loadDiagnostics();
            }
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.anomaliesDismissed"));
        }
        catch {
            // controller already set the error banner
        }
    }
    async onImportFileSelected(event) {
        const file = event.detail;
        this.importPayload = null;
        this.importPreviewRows = [];
        this.controller.clearImportValidation();
        this.controller.setDirty("import-flow", false);
        if (!file) {
            return;
        }
        try {
            this.importPayload = JSON.parse(await file.text());
            this.controller.setDirty("import-flow", true);
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.importFileLoaded", { name: file.name }));
        }
        catch {
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.invalidJson"));
        }
    }
    onImportStrategyChanged(event) {
        this.importStrategy = event.detail;
    }
    async onValidateImport() {
        if (!this.importPayload) {
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.chooseImportFile"));
            return;
        }
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            const result = await this.controller.validateImport(this.importPayload);
            if (!result || !this.isViewCurrent(generation, hass)) return;
            this.importPreviewRows = this.buildImportPreviewRows(result);
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.importPreviewUpdated"));
        }
        catch {
            // controller already set error
        }
    }
    async onApplyImport() {
        if (!this.importPayload) {
            return;
        }
        if (this.importStrategy === "full_replace") {
            const t = this.t || ((key) => key);
            this.openConfirm({
                title: t("rfBridge.confirm.fullReplaceTitle"),
                message: t("rfBridge.confirm.fullReplaceMessage"),
                confirmLabel: t("rfBridge.confirm.replaceAll"),
                severity: "danger",
                typedConfirmText: t("rfBridge.confirm.replaceAllTyped"),
                details: [
                    t("rfBridge.confirm.currentSensors", { count: this.panelState.sensors.length }),
                    t("rfBridge.confirm.incomingSensors", { count: this.importPreviewRows.length }),
                ],
            }, async () => {
                await this.runImportApply();
            });
            return;
        }
        if (this.importStrategy === "replace_conflicts") {
            const t = this.t || ((key) => key);
            this.openConfirm({
                title: t("rfBridge.confirm.replaceConflictsTitle"),
                message: t("rfBridge.confirm.replaceConflictsMessage"),
                confirmLabel: t("rfBridge.confirm.applyImport"),
                severity: "sensitive",
            }, async () => {
                await this.runImportApply();
            });
            return;
        }
        await this.runImportApply();
    }
    async runImportApply() {
        if (!this.importPayload) {
            return;
        }
        const generation = this.viewGeneration;
        const hass = this.hass;
        try {
            const result = await this.controller.applyImport(this.importStrategy, this.importPayload);
            if (!result || !this.isViewCurrent(generation, hass)) return;
            this.importPayload = null;
            this.importPreviewRows = [];
            this.importStrategy = "add_safe";
            this.controller.setDirty("import-flow", false);
            const t = this.t || ((key) => key);
            this.setNotice(t("rfBridge.notices.importComplete", {
                added: result?.applied.added.length || 0,
                replaced: result?.applied.replaced.length || 0,
                skipped: result?.applied.skipped.length || 0,
            }));
        }
        catch {
            // controller already set error
        }
    }
    buildImportPreviewRows(result) {
        if (!this.importPayload) {
            return [];
        }
        const validation = result?.details
            ? result.details
            : this.panelState.importValidation?.details || {};
        const incoming = (this.importPayload.paired_sensors || {});
        return Object.entries(incoming).map(([sensorId, sensor]) => {
            const status = validation[sensorId] || "safe";
            const signature = (sensor.signature || []) ?? [];
            const matchedSensor = this.panelState.sensors.find((candidate) => {
                const overlap = candidate.signature.filter((code) => signature.includes(code));
                if (status === "duplicate") {
                    return (overlap.length === candidate.signature.length &&
                        overlap.length === signature.length);
                }
                return overlap.length > 0;
            });
            const action = status === "safe" ? "add" : status === "conflict" ? "replace" : "skip";
            const t = this.t || ((key) => key);
            const suffix = matchedSensor ? t("rfBridge.notices.onSensor", { name: matchedSensor.name }) : "";
            const reason = status === "safe"
                ? t("rfBridge.notices.noExistingSignatureMatch")
                : status === "duplicate"
                    ? t("rfBridge.notices.exactSignatureMatch", { suffix })
                    : t("rfBridge.notices.overlappingSignatureMatch", { suffix });
            return {
                sensor_id: sensorId,
                name: String(sensor.name || sensorId),
                type: String(sensor.type || "unknown"),
                action,
                status: status,
                reason,
            };
        });
    }
    openConfirm(payload, action) {
        this.confirmPayload = payload;
        this.pendingConfirmAction = action;
    }
    closeConfirm() {
        this.confirmPayload = null;
        this.pendingConfirmAction = null;
    }
    async confirmAction() {
        const action = this.pendingConfirmAction;
        this.closeConfirm();
        if (action) {
            await action();
        }
    }
    closeSignatureDialog() {
        this.editSignatureSensorId = null;
        this.editSignatureRestoreDraft = null;
        this.controller.setDirty("signature-dialog", false);
    }
    setNotice(message) {
        if (!this.viewConnected) {
            return;
        }
        const generation = this.viewGeneration;
        this.notice = message;
        window.clearTimeout(this.noticeTimer);
        this.noticeTimer = window.setTimeout(() => {
            if (this.isViewCurrent(generation, this.hass)) {
                this.notice = "";
            }
        }, 5000);
    }
    isViewCurrent(generation, hass) {
        return this.viewConnected && this.viewGeneration === generation;
    }
};
RfBridgePanel.styles = rubiseStyles(css`
    :host {
      display: block;
      min-height: 100%;
    }

    /* The RF Bridge sub-app consumes --rf-* tokens; map them onto the shared
       RUBISE foundation so every view, chip and dialog follows the panel theme. */
    .app {
      min-height: 100%;
      --rf-page-bg: transparent;
      --rf-surface: var(--rubise-surface);
      --rf-surface-strong: var(--rubise-surface);
      --rf-surface-soft: var(--rubise-surface-inset);
      --rf-border: var(--rubise-border-soft);
      --rf-border-strong: var(--rubise-border-strong);
      --rf-text: var(--rubise-text);
      --rf-muted: var(--rubise-text-2);
      --rf-accent: var(--rubise-accent);
      --rf-accent-strong: var(--rubise-accent);
      --rf-accent-soft: var(--rubise-accent-tint);
      --rf-danger: var(--rubise-danger-text);
      --rf-danger-soft: var(--rubise-danger-tint);
      --rf-warning: var(--rubise-warning-text);
      --rf-warning-soft: var(--rubise-warning-tint);
      --rf-success: var(--rubise-success-text);
      --rf-success-soft: var(--rubise-success-tint);
      --rf-field-bg: var(--rubise-surface-2);
      --rf-field-bg-strong: var(--rubise-surface-hover);
      --rf-selection: var(--rubise-accent-tint);
      --rf-overlay: color-mix(in srgb, #000 40%, transparent);
      --rf-shadow: none;
      --rf-radius: var(--rubise-radius-sm);
      --rf-radius-lg: var(--rubise-radius-lg);
      --rf-section-pad: 16px 20px;
      --rf-section-gap: var(--rubise-space-4);
      --rf-form-label-col: minmax(220px, 280px);
      --rf-shell-pad-x: 0px;
      --rf-shell-pad-y: 0px;
      --rf-shell-pad-bottom: 0px;
      --rf-tab-gap: 4px;
      color: var(--rf-text);
      background: var(--rf-page-bg);
    }

    .app.tablet {
      --rf-section-pad: 14px 16px;
      --rf-section-gap: var(--rubise-space-3);
      --rf-form-label-col: minmax(180px, 220px);
    }

    .app.mobile {
      --rf-section-pad: 12px 14px;
      --rf-section-gap: var(--rubise-space-3);
      --rf-form-label-col: minmax(0, 1fr);
    }

    .notice {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-2);
      border-radius: var(--rubise-radius-sm);
      padding: 10px 14px;
      margin-bottom: var(--rf-section-gap);
      background: var(--rubise-accent-tint);
      color: var(--rubise-accent-text);
      font: var(--rubise-font-meta);
      font-weight: 500;
    }
    .notice.disabled {
      background: var(--rubise-warning-tint);
      color: var(--rubise-warning-text);
    }
    .context-help, .help-fallback {
      margin-top: var(--rf-section-gap);
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-4);
    }
    .context-help div, .help-fallback {
      min-width: 0;
    }
    .context-help strong, .help-fallback strong {
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
    }
    .context-help span, .help-fallback span {
      display: block;
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      margin-top: 2px;
    }
    .context-help button, .help-fallback button {
      flex: 0 0 auto;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      color: var(--rubise-accent-text);
      padding: 8px 14px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background var(--rubise-transition), border-color var(--rubise-transition);
    }
    .context-help button:hover, .help-fallback button:hover {
      background: var(--rubise-accent-tint);
      border-color: color-mix(in srgb, var(--rubise-accent) 40%, var(--rubise-border));
    }
    .context-help button:focus-visible, .help-fallback button:focus-visible {
      outline: none;
      box-shadow: var(--rubise-focus-ring);
    }
    .app.mobile .context-help, .app.mobile .help-fallback {
      align-items: stretch;
      flex-direction: column;
      padding: var(--rubise-space-3) var(--rubise-space-4);
    }
`);
RfBridgePanel.properties = {
  hass: { attribute: false },
  config: { attribute: false },
  panel: { attribute: false },
  narrow: { type: Boolean },
  route: { attribute: false },
  panelState: { state: true },
  diagnostics: { state: true },
  notice: { state: true },
  confirmPayload: { state: true },
  editSignatureSensorId: { state: true },
  editSignatureRestoreDraft: { state: true },
  importPayload: { state: true },
  importPreviewRows: { state: true },
  importStrategy: { state: true },
  pairingSessionStarted: { state: true },
  pairingResultVisible: { state: true },
  manualAddResetKey: { state: true },
  layoutMode: { state: true },
  diagnosticsFilter: { state: true },
  helpLoaded: { state: true },
  helpLoading: { state: true },
  helpError: { state: true },
  helpMetadata: { state: true },
  helpInitialSection: { state: true },
};

if (!customElements.get("ha-alarm-rf-bridge")) {
    customElements.define("ha-alarm-rf-bridge", RfBridgePanel);
}

export { RfBridgePanel };
