import { LitElement, css, html } from "../lit-shim.js?v=6";
import { formatRelativeActivity, translatedLabel } from "../utils/formatters.js?v=10";
import { summarizeWarnings } from "../utils/warnings.js?v=7";
import "../components/rf-bridge-empty-state.js?v=8";
class RfBridgeOverviewView extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.sensors = [];
        this.pairingStatus = null;
        this.pairingResult = null;
        this.activity = {};
        this.now = 0;
        this.disabled = false;
        this.selectedWarningKey = null;
    }
    render() {
        const t = this.t || ((key) => key);
        const warningSummary = summarizeWarnings(this.sensors);
        const warningCount = Object.values(warningSummary).reduce((sum, value) => sum + Number(value || 0), 0);
        const warningHelp = this.selectedWarningKey
            ? this.warningHelp(this.selectedWarningKey, t)
            : null;
        const activeSensors = [...this.sensors]
            .filter((sensor) => this.activity[sensor.sensor_id])
            .sort((left, right) => (this.activity[right.sensor_id] || 0) - (this.activity[left.sensor_id] || 0))
            .slice(0, 5);
        return html `
      <div class=${`overview ${this.layoutMode}`}>
        ${this.disabled
            ? html `
              <section class="section disabled-card">
                <div class="section-body disabled-body">
                  <div>
                    <h2>${t("rfBridge.disabled.title")}</h2>
                    <p class="section-copy">${t("rfBridge.disabled.description")}</p>
                  </div>
                  <div class="actions inline">
                    <button @click=${this.openSystemSettings}>${t("rfBridge.actions.openSystemSettings")}</button>
                    <button @click=${() => this.openView("sensors")}>${t("rfBridge.actions.openSensors")}</button>
                    <button @click=${() => this.openView("import-export")}>${t("rfBridge.actions.openImportExport")}</button>
                  </div>
                </div>
              </section>
            `
            : null}

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.overview.quickActions.title")}</h2>
              <p class="section-copy">${t("rfBridge.overview.quickActionsDescription")}</p>
            </div>
          </div>
          <div class="quick-grid">
            ${this.actionCard(t("rfBridge.overview.quickActions.pair.title"), t("rfBridge.overview.quickActions.pair.description"), t("rfBridge.actions.startPairing"), this.startPairing, true, this.disabled)}
            ${this.actionCard(t("rfBridge.overview.quickActions.sensors.title"), t("rfBridge.overview.quickActions.sensors.description"), t("rfBridge.actions.openSensors"), () => this.openView("sensors"))}
            ${this.actionCard(t("rfBridge.overview.quickActions.importExport.title"), t("rfBridge.overview.quickActions.importExport.description"), t("rfBridge.actions.openImportExport"), () => this.openView("import-export"))}
            ${this.actionCard(t("rfBridge.overview.quickActions.diagnostics.title"), t("rfBridge.overview.quickActions.diagnostics.description"), t("rfBridge.actions.openDiagnostics"), () => this.openView("diagnostics"))}
          </div>
        </section>

        <div class="split">
          <section class="section">
            <div class="section-header">
              <div>
                <h2>${t("rfBridge.overview.recentActivity.title")}</h2>
                <p class="section-copy">${t("rfBridge.overview.recentActivityDescription")}</p>
              </div>
            </div>
            <div class="section-body">
              ${activeSensors.length
            ? html `
                  <div class="activity-list">
                    ${activeSensors.map((sensor) => html `
                      <button class="sensor-link" @click=${() => this.openSensor(sensor.sensor_id)}>
                        <span class="left">
                          <span class="dot"></span>
                          <span class="activity-name">${sensor.name}</span>
                          <span class="mini-chip">${t(`sensorTypes.${sensor.effective_type || sensor.type || "unknown"}`)}</span>
                        </span>
                        <span class="meta">${formatRelativeActivity(this.now, this.activity[sensor.sensor_id], t)}</span>
                      </button>
                    `)}
                  </div>
                  <div class="actions inline">
                    <button @click=${this.openLiveActivity}>${t("rfBridge.actions.openLiveView")}</button>
                  </div>
                `
            : html `
                  <ha-rf-bridge-empty-state
                    title=${t("rfBridge.overview.noRecentActivity")}
                    description=${t("rfBridge.overview.liveViewHint")}
                  >
                    <button @click=${this.openLiveActivity}>${t("rfBridge.actions.openLiveView")}</button>
                  </ha-rf-bridge-empty-state>
                `}
            </div>
          </section>

          <section class="section warning-section">
            <div class="section-header">
              <div>
                <h2>${t("rfBridge.overview.warnings.title")}</h2>
                <p class="section-copy">${t("rfBridge.overview.sensorHealthDescription")}</p>
              </div>
            </div>
            <div class="section-body">
              ${warningCount
            ? html `
                  <div class="warning-grid">
                    ${this.warningButton(t("rfBridge.overview.warningGroups.mappingPending"), "mapping_pending", warningSummary.mapping_pending)}
                    ${this.warningButton(t("rfBridge.overview.warningGroups.modeBlocked"), "mode_blocked", warningSummary.mode_blocked)}
                    ${this.warningButton(t("rfBridge.overview.warningGroups.suppressed"), "suppressed", warningSummary.suppressed)}
                    ${this.warningButton(t("rfBridge.overview.warningGroups.needsReview"), "needs_review", warningSummary.needs_review)}
                    ${this.warningButton(t("rfBridge.overview.warningGroups.noTriggerAnchor"), "no_trigger_anchor", warningSummary.no_trigger_anchor)}
                    ${this.warningButton(t("rfBridge.overview.warningGroups.anomaly"), "anomaly", warningSummary.anomaly)}
                    ${this.warningButton(t("rfBridge.overview.warningGroups.override"), "override", warningSummary.override)}
                    ${this.warningButton(t("rfBridge.overview.warningGroups.sliceEmpty"), "slice_empty", warningSummary.slice_empty)}
                    ${this.warningButton(t("rfBridge.overview.warningGroups.codeEvidence"), "code_evidence", warningSummary.code_evidence)}
                  </div>
                  ${warningHelp
                ? html `
                        <div class="warning-help">
                          <div class="warning-help-title">${warningHelp.title}</div>
                          <div class="warning-help-copy"><strong>${t("rfBridge.warnings.common.whatItMeans")}</strong> ${warningHelp.description}</div>
                          <div class="warning-help-copy"><strong>${t("rfBridge.warnings.common.effect")}</strong> ${warningHelp.effect}</div>
                          <div class="warning-help-copy"><strong>${t("rfBridge.warnings.common.recommendedAction")}</strong> ${warningHelp.recommendedAction}</div>
                          <div class="actions inline">
                            <button @click=${() => this.openDiagnosticsFilter(this.selectedWarningKey)}>${t("rfBridge.actions.openDiagnosticsFiltered")}</button>
                            <button @click=${() => this.filterWarnings(this.selectedWarningKey)}>${t("rfBridge.actions.openSensorsFiltered")}</button>
                          </div>
                        </div>
                      `
                : html `<div class="meta">${t("rfBridge.overview.diagnosticsHint")}</div>`}
                `
            : html `<div class="compact-empty">${t("rfBridge.overview.noWarnings")}</div>`}
            </div>
          </section>
        </div>
      </div>
    `;
    }
    actionCard(title, description, label, handler, primary = false, disabled = false) {
        return html `
      <div class="action-card">
        <div>
          <div class="action-title">${title}</div>
          <div class="action-copy">${description}</div>
        </div>
        <button class=${primary ? "primary" : ""} ?disabled=${disabled} @click=${handler}>${label}</button>
      </div>
    `;
    }
    warningButton(label, key, count) {
        return html `
      <button
        class=${count ? `warning-button active ${this.selectedWarningKey === key ? "selected" : ""}` : `warning-button ${this.selectedWarningKey === key ? "selected" : ""}`}
        @click=${() => this.showWarningDetails(key)}
      >
        <span>${label}</span>
        <strong>${count}</strong>
      </button>
    `;
    }
    openSensor(sensorId) {
        this.dispatchEvent(new CustomEvent("open-sensor", {
            detail: sensorId,
            bubbles: true,
            composed: true,
        }));
    }
    filterWarnings(key) {
        this.dispatchEvent(new CustomEvent("open-warning-filter", {
            detail: key,
            bubbles: true,
            composed: true,
        }));
    }
    showWarningDetails(key) {
        this.selectedWarningKey = this.selectedWarningKey === key ? null : key;
    }
    openDiagnosticsFilter(key) {
        this.dispatchEvent(new CustomEvent("open-diagnostics-filter", {
            detail: key,
            bubbles: true,
            composed: true,
        }));
    }
    startPairing() {
        this.dispatchEvent(new CustomEvent("start-pairing", { bubbles: true, composed: true }));
    }
    openView(view) {
        const eventName = {
            sensors: "open-sensors",
            "import-export": "open-import-export",
            diagnostics: "open-diagnostics",
        }[view];
        if (eventName) {
            this.dispatchEvent(new CustomEvent(eventName, { bubbles: true, composed: true }));
        }
    }
    openSystemSettings() {
        this.dispatchEvent(new CustomEvent("open-system-settings", { bubbles: true, composed: true }));
    }
    openLiveActivity() {
        this.dispatchEvent(new CustomEvent("open-live-activity", { bubbles: true, composed: true }));
    }
    warningHelp(key, t) {
        const i18nKey = this.warningKeyToI18n(key);
        return {
            title: translatedLabel(t, `rfBridge.overview.warningGroups.${i18nKey}`),
            description: translatedLabel(t, `rfBridge.warnings.${i18nKey}.description`),
            effect: translatedLabel(t, `rfBridge.warnings.${i18nKey}.effect`),
            recommendedAction: translatedLabel(t, `rfBridge.warnings.${i18nKey}.recommendedAction`),
        };
    }
    warningKeyToI18n(key) {
        return ({
            mapping_pending: "mappingPending",
            mode_blocked: "modeBlocked",
            needs_review: "needsReview",
            no_trigger_anchor: "noTriggerAnchor",
            slice_empty: "sliceEmpty",
            code_evidence: "codeEvidence",
        }[key] || key);
    }
    refresh() {
        this.dispatchEvent(new CustomEvent("refresh-sensors", { bubbles: true, composed: true }));
    }
    exportSensors() {
        this.dispatchEvent(new CustomEvent("export-sensors", { bubbles: true, composed: true }));
    }
    downloadDiagnostics() {
        this.dispatchEvent(new CustomEvent("download-diagnostics", { bubbles: true, composed: true }));
    }
};
RfBridgeOverviewView.styles = css `
    .overview {
      display: grid;
      gap: var(--rf-section-gap);
    }
    .split {
      display: grid;
      grid-template-columns: 1fr;
      gap: var(--rf-section-gap);
    }
    .overview.desktop .split {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
    .section {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius-lg, 8px);
      background: var(--rf-surface);
      overflow: hidden;
    }
    .section-header {
      padding: var(--rf-section-pad);
      border-bottom: 1px solid var(--rf-border);
    }
    .section-body {
      display: grid;
      gap: 12px;
      padding: var(--rf-section-pad);
    }
    h2 {
      margin: 0;
      font-size: 16px;
      line-height: 1.2;
      font-weight: 600;
    }
    .section-copy {
      margin: 4px 0 0;
      color: var(--rf-muted);
      font-size: 13px;
    }
    .meta,
    .muted {
      color: var(--rf-muted);
      font-size: 14px;
    }
    .metric-row {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      padding: var(--rf-section-pad);
    }
    .metric-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      min-height: 30px;
      border: 1px solid var(--rf-border);
      border-radius: 999px;
      padding: 4px 10px;
      background: var(--rf-surface-soft);
      color: var(--rf-muted);
      font-size: 12px;
    }
    .metric-chip strong {
      color: var(--rf-text);
      font-size: 13px;
    }
    .metric-chip.success strong {
      color: var(--rf-success);
    }
    .metric-chip.warning strong {
      color: var(--rf-warning);
    }
    .quick-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
      padding: var(--rf-section-pad);
    }
    .action-card {
      display: grid;
      gap: 12px;
      align-content: space-between;
      min-height: 112px;
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 12px;
      background: var(--rf-surface-soft);
    }
    .action-title {
      font-weight: 600;
    }
    .action-copy {
      margin-top: 4px;
      color: var(--rf-muted);
      font-size: 13px;
      line-height: 1.4;
    }
    .activity-list,
    .actions {
      display: grid;
      gap: 8px;
    }
    .actions.inline {
      display: flex;
      flex-wrap: wrap;
    }
    button {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 8px 12px;
      background: var(--rf-surface);
      color: var(--rf-text);
      cursor: pointer;
      font: inherit;
      transition: border-color 150ms ease, background 150ms ease, color 150ms ease;
    }
    button:hover {
      border-color: var(--rf-border-strong);
      background: var(--rf-field-bg);
    }
    .primary {
      background: var(--rf-accent-soft);
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
      color: var(--rf-accent);
    }
    .sensor-link,
    .warning-button {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      text-align: left;
      padding: 12px 14px;
      border-radius: var(--rf-radius, 8px);
      background: var(--rf-surface-soft);
    }
    .warning-button.selected {
      border-color: var(--rf-border-strong);
      background: var(--rf-selection);
    }
    .warning-help {
      display: grid;
      gap: 8px;
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 12px;
      background: var(--rf-surface-soft);
    }
    .warning-help-title {
      font-weight: 600;
    }
    .warning-help-copy {
      color: var(--rf-muted);
      font-size: 13px;
      line-height: 1.45;
    }
    .warning-help-copy strong {
      color: var(--rf-text);
    }
    .left {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: var(--rf-success);
      flex: 0 0 auto;
    }
    .activity-name {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .mini-chip {
      display: inline-flex;
      align-items: center;
      border: 1px solid var(--rf-border);
      border-radius: 999px;
      padding: 2px 7px;
      color: var(--rf-muted);
      font-size: 11px;
      white-space: nowrap;
    }
    .warning-grid {
      display: grid;
      gap: 8px;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    }
    .warning-button.active {
      border-color: color-mix(in srgb, var(--rf-warning) 30%, var(--rf-border) 70%);
      background: color-mix(in srgb, var(--rf-warning) 12%, var(--rf-surface-soft) 88%);
    }
    .warning-button strong {
      color: var(--rf-accent);
      font-size: 16px;
    }
    .compact-empty {
      border: 1px dashed var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 14px;
      color: var(--rf-muted);
      background: var(--rf-surface-soft);
    }
    .disabled-body {
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
    }
    .overview:not(.desktop) .disabled-body {
      grid-template-columns: 1fr;
      align-items: start;
    }
    .overview.mobile .quick-grid,
    .overview.mobile .warning-grid {
      grid-template-columns: 1fr;
    }
  `;
RfBridgeOverviewView.properties = {
  layoutMode: {},
  sensors: { attribute: false },
  pairingStatus: { attribute: false },
  pairingResult: { attribute: false },
  activity: { attribute: false },
  now: { type: Number },
  disabled: { type: Boolean },
  selectedWarningKey: { state: true },
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-overview-view", RfBridgeOverviewView);

export { RfBridgeOverviewView };

