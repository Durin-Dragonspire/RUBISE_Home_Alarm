import { LitElement, css, html } from "../lit-shim.js?v=7";
import { formatDateTime, translatedLabel } from "../utils/formatters.js?v=11";
import { getSensorWarnings } from "../utils/warnings.js?v=7";
import "../components/rf-bridge-empty-state.js?v=9";
import "../components/rf-bridge-warning-chip.js?v=8";
class RfBridgeDiagnosticsView extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.diagnostics = null;
        this.warningFilter = null;
        this.anomalyDialogOpen = false;
    }
    render() {
        const t = this.t || ((key) => key);
        if (!this.diagnostics) {
            return html `
        <ha-rf-bridge-empty-state
          title=${t("rfBridge.diagnostics.emptyTitle")}
          description=${t("rfBridge.diagnostics.emptyDescription")}
        ></ha-rf-bridge-empty-state>
      `;
        }
        const sensors = Object.values(this.diagnostics.paired_sensors || {});
        const filteredSensors = this.filterSensors(sensors);
        const anomalyItems = this.filterAnomalyItems(this.diagnostics.anomaly_review || []);
        const dominantCodes = this.diagnostics.rf_environment?.dominant_codes || [];
        const visibleDominantCodes = dominantCodes.slice(0, 8);
        return html `
      <div class=${`layout ${this.layoutMode}`}>
        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.diagnostics.snapshot.title")}</h2>
              <p class="section-copy">${t("rfBridge.diagnostics.snapshotDescription")}</p>
            </div>
          </div>
          <div class="section-body">
            <div class="metric-row">
              ${this.metricChip(t("rfBridge.diagnostics.generated"), formatDateTime(String(this.diagnostics.meta.generated_at || ""), t, {
                language: this.language,
                clockFormat: this.clockFormat,
                timeZone: this.hass?.config?.time_zone,
              }))}
              ${this.metricChip(t("rfBridge.diagnostics.haVersion"), String(this.diagnostics.meta.ha_version || "n/a"))}
              ${this.metricChip(t("rfBridge.diagnostics.python"), String(this.diagnostics.meta.python || "n/a"))}
              ${this.metricChip(t("rfBridge.diagnostics.timeZone"), String(this.diagnostics.meta.time_zone || "n/a"))}
              ${this.metricChip(t("rfBridge.diagnostics.totalSensors"), sensors.length)}
              ${this.metricChip(t("rfBridge.diagnostics.uniqueCodes"), this.diagnostics.rf_environment.unique_codes_seen)}
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.diagnostics.warnings.title")}</h2>
              <p class="section-copy">${t("rfBridge.diagnostics.sensorSummaryDescription")}</p>
            </div>
          </div>
            <div class="sensor-list">
            ${filteredSensors.map((sensor) => html `
                <button class="sensor-row" @click=${() => this.openSensor(sensor.sensor_id)}>
                  <div class="sensor-main">
                    <div class="title">${sensor.name}</div>
                    <div class="meta">${sensor.sensor_id} - ${t(`sensorTypes.${sensor.effective_type || "unknown"}`)}</div>
                    <div class="stats">
                      <span>${t("rfBridge.diagnostics.anomalies")}: ${(sensor.anomalies || []).length}</span>
                      <span>${t("rfBridge.diagnostics.codeEvidence")}: ${(sensor.code_evidence_summary || []).length}</span>
                      <span>${t("rfBridge.diagnostics.sliceEmpty")}: ${sensor.slice_empty_after_gate_count || 0}</span>
                    </div>
                  </div>
                  <div class="warnings">
                    ${getSensorWarnings(sensor).map((warning) => html `
                        <ha-rf-bridge-warning-chip
                          .label=${this.warningLabel(warning, t)}
                          .severity=${warning.severity}
                        ></ha-rf-bridge-warning-chip>
                      `)}
                  </div>
                </button>
              `)}
            </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.diagnostics.anomalyReview.title")}</h2>
              <p class="section-copy">${t("rfBridge.diagnostics.anomalyReview.description")}</p>
              <p class="section-copy">${t("rfBridge.diagnostics.anomalyReview.autoEvidenceNote")}</p>
            </div>
          </div>
          <div class="section-body">
            ${anomalyItems.length
            ? html `<div class="anomaly-summary">
                  ${this.metricChip(t("rfBridge.diagnostics.anomalyReview.title"), anomalyItems.length)}
                  <button class="primary-action" @click=${this.openAnomalyDialog}>
                    ${t("rfBridge.diagnostics.anomalyReview.title")}
                  </button>
                </div>`
            : html `<div class="compact-empty">${t("rfBridge.diagnostics.anomalyReview.empty")}</div>`}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.diagnostics.dominantCodes.title")}</h2>
              <p class="section-copy">${t("rfBridge.diagnostics.dominantCodesDescription")}</p>
            </div>
          </div>
          <div class="section-body">
            ${visibleDominantCodes.length
            ? html `<div class="dominant">
                  ${visibleDominantCodes.map((item) => html `<code>${item.code} (${item.count})</code>`)}
                </div>`
            : html `<div class="compact-empty">${t("rfBridge.diagnostics.noDominantCodes")}</div>`}
            ${dominantCodes.length > visibleDominantCodes.length
            ? html `<div class="meta">${t("rfBridge.diagnostics.showingTopCodes", { count: visibleDominantCodes.length })}</div>`
            : null}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.diagnostics.downloadTitle")}</h2>
              <p class="section-copy">${t("rfBridge.diagnostics.downloadDescription")}</p>
            </div>
          </div>
          <div class="section-body">
            <div class="actions">
              <button @click=${this.downloadDiagnostics}>${t("rfBridge.diagnostics.downloadJson")}</button>
            </div>
            ${html `<details>
                  <summary>${t("rfBridge.diagnostics.rawJson")}</summary>
                  <pre>${JSON.stringify(this.diagnostics, null, 2)}</pre>
                </details>`}
          </div>
        </section>
      </div>
      ${this.renderAnomalyDialog(anomalyItems, t)}
    `;
    }
    renderAnomalyDialog(items, t) {
        if (!this.anomalyDialogOpen) {
            return null;
        }
        const hasUnresolved = items.some((item) => item.review_state === "unresolved");
        return html `
      <div class="dialog-scrim" @click=${this.closeAnomalyDialog}></div>
      <section
        class=${`anomaly-dialog ${this.layoutMode}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="anomaly-dialog-title"
        @keydown=${this.onDialogKeydown}
      >
        <header class="dialog-header">
          <div>
            <h2 id="anomaly-dialog-title">${t("rfBridge.diagnostics.anomalyReview.title")}</h2>
            <p class="section-copy">${t("rfBridge.diagnostics.anomalyReview.description")}</p>
          </div>
          <button
            class="icon-button"
            title=${t("common.close")}
            aria-label=${t("common.close")}
            @click=${this.closeAnomalyDialog}
          >×</button>
        </header>
        <div class="dialog-body">
          ${items.length
            ? html `<div class="anomaly-list">
                ${items.map((item) => this.renderAnomalyRow(item, t))}
              </div>`
            : html `<div class="compact-empty">${t("rfBridge.diagnostics.anomalyReview.empty")}</div>`}
        </div>
        <footer class="dialog-footer">
          ${hasUnresolved
            ? html `<button @click=${this.dismissAllAnomalies}>${t("rfBridge.actions.dismissAllAnomalies")}</button>`
            : null}
          <button class="primary-action" @click=${this.closeAnomalyDialog}>${t("common.close")}</button>
        </footer>
      </section>
    `;
    }
    renderAnomalyRow(item, t) {
        return html `
      <article class="anomaly-row">
        <div class="anomaly-main">
          <div class="title">${item.sensor_name}</div>
          <div class="meta">${item.sensor_id} · ${item.code}</div>
          <div class="stats">
            <span>${t("rfBridge.detail.lastSeen")}: ${formatDateTime(item.last_seen_ts, t, {
              language: this.language,
              clockFormat: this.clockFormat,
              timeZone: this.hass?.config?.time_zone,
            })}</span>
            <span>${t("rfBridge.detail.totalAttempts")}: ${item.times_seen || 0}</span>
            ${item.window_size
              ? html `<span>${t("rfBridge.diagnostics.anomalyReview.seenInLastActivations", {
                  count: item.window_present_count || 0,
                  total: item.window_size || 0,
                })}</span>`
              : null}
            <span>${t("rfBridge.diagnostics.anomalyReview.doesNotTrigger")}</span>
          </div>
          <div class="meta">${item.reason}</div>
        </div>
        <div class="warnings">
          <ha-rf-bridge-warning-chip
            .label=${this.reviewStateLabel(item, t)}
            .severity=${item.severity || "warning"}
          ></ha-rf-bridge-warning-chip>
          <ha-rf-bridge-warning-chip
            .label=${this.codeKindLabel(item.associated ? item.associated_kind : (item.display_kind || item.suggested_kind), t)}
            .severity=${"info"}
          ></ha-rf-bridge-warning-chip>
        </div>
        <details class="review-actions">
          <summary>${t("common.actions")}</summary>
          <div class="actions">
            ${this.renderReviewActions(item, t)}
            <button @click=${() => this.openSensor(item.sensor_id)}>${t("rfBridge.actions.openSensor")}</button>
          </div>
        </details>
      </article>
    `;
    }
    openAnomalyDialog() {
        this.anomalyDialogOpen = true;
        this.updateComplete.then(() => this.renderRoot.querySelector(".icon-button")?.focus());
    }
    closeAnomalyDialog() {
        this.anomalyDialogOpen = false;
    }
    onDialogKeydown(event) {
        if (event.key === "Escape") {
            this.closeAnomalyDialog();
        }
    }
    openSensor(sensorId) {
        this.anomalyDialogOpen = false;
        this.dispatchEvent(new CustomEvent("open-sensor", {
            detail: sensorId,
            bubbles: true,
            composed: true,
        }));
    }
    dispatchAnomalyAction(detail) {
        this.dispatchEvent(new CustomEvent("anomaly-action", {
            detail,
            bubbles: true,
            composed: true,
        }));
    }
    dismissAllAnomalies() {
        this.dispatchEvent(new CustomEvent("dismiss-all-anomalies", {
            detail: {},
            bubbles: true,
            composed: true,
        }));
    }
    downloadDiagnostics() {
        this.dispatchEvent(new CustomEvent("download-diagnostics", { bubbles: true, composed: true }));
    }
    filterSensors(sensors) {
        if (!this.warningFilter || this.warningFilter === "all") {
            return sensors;
        }
        return sensors.filter((sensor) => (sensor.warning_group_keys || []).includes(this.warningFilter));
    }
    filterAnomalyItems(items) {
        if (!this.warningFilter || this.warningFilter === "all") {
            return items;
        }
        if (this.warningFilter !== "anomaly") {
            return items.filter((item) => Array.isArray(item.warning_group_keys) &&
                item.warning_group_keys.includes(this.warningFilter));
        }
        return items;
    }
    renderReviewActions(item, t) {
        if (item.review_state === "associated") {
            return html `
        <button @click=${() => this.dispatchAnomalyAction({ sensor_id: item.sensor_id, code: item.code, action: "mark_kind", kind: "tamper" })}>${t("rfBridge.diagnostics.anomalyReview.markAsTamper")}</button>
        <button @click=${() => this.dispatchAnomalyAction({ sensor_id: item.sensor_id, code: item.code, action: "unassociate_code" })}>${t("rfBridge.diagnostics.anomalyReview.unassociate")}</button>
      `;
        }
        if (item.review_state === "dismissed") {
            return html `<button @click=${() => this.dispatchAnomalyAction({ sensor_id: item.sensor_id, code: item.code, action: "undismiss_anomaly" })}>${t("rfBridge.diagnostics.anomalyReview.restore")}</button>`;
        }
        return html `
      <button @click=${() => this.dispatchAnomalyAction({ sensor_id: item.sensor_id, code: item.code, action: "associate_non_triggering", kind: item.suggested_kind || "unknown_secondary" })}>${t("rfBridge.diagnostics.anomalyReview.associateNonTriggering")}</button>
      <button @click=${() => this.dispatchAnomalyAction({ sensor_id: item.sensor_id, code: item.code, action: "associate_non_triggering", kind: "tamper" })}>${t("rfBridge.diagnostics.anomalyReview.markAsTamper")}</button>
      <button @click=${() => this.dispatchAnomalyAction({ sensor_id: item.sensor_id, code: item.code, action: "dismiss_anomaly" })}>${t("rfBridge.diagnostics.anomalyReview.dismiss")}</button>
    `;
    }
    reviewStateLabel(item, t) {
        return t(`rfBridge.diagnostics.anomalyReview.${item.review_state || "unresolved"}`);
    }
    kindKey(kind) {
        return ({
            battery_low: "batteryLow",
            tamper: "tamper",
            supervision: "supervision",
            status: "status",
            unknown_secondary: "unknownSecondary",
            unknown_companion: "unknownCompanion",
            possible_companion: "possibleCompanion",
            possible_status_companion: "possibleStatusCompanion",
            possible_battery_status_companion: "possibleBatteryStatusCompanion",
            possible_tamper_status_companion: "possibleTamperStatusCompanion",
            other: "other",
        }[kind] || "unknownSecondary");
    }
    codeKindLabel(kind, t) {
        const key = this.kindKey(kind);
        return translatedLabel(t, `rfBridge.codeKinds.${key}`);
    }
    metricChip(label, value) {
        return html `<div class="metric-chip"><span>${label}</span><strong>${value}</strong></div>`;
    }
    warningLabel(warning, t) {
        const key = warning.key || "";
        return translatedLabel(t, `rfBridge.warningFilters.${key}`, warning.label);
    }
};
RfBridgeDiagnosticsView.styles = css `
    .layout {
      display: grid;
      gap: var(--rf-section-gap);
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
    h2,
    pre {
      margin: 0;
    }
    .section-copy {
      margin: 4px 0 0;
      color: var(--rf-muted);
      font-size: 13px;
    }
    .metric-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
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
    .dominant,
    .warnings,
    .actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }
    .anomaly-list {
      display: grid;
      gap: 10px;
    }
    .anomaly-summary {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .anomaly-row {
      display: grid;
      gap: 10px;
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 12px;
      background: var(--rf-surface-soft);
    }
    .anomaly-main {
      display: grid;
      gap: 6px;
      min-width: 0;
    }
    .review-actions {
      min-width: 0;
    }
    .review-actions summary {
      cursor: pointer;
      color: var(--rf-accent);
      font-weight: 600;
    }
    .review-actions .actions {
      margin-top: 10px;
    }
    .primary-action {
      color: var(--rf-accent);
      border-color: color-mix(in srgb, var(--rf-accent) 34%, var(--rf-border));
      background: var(--rf-accent-soft);
    }
    .dialog-scrim {
      position: fixed;
      inset: 0;
      z-index: 100;
      background: var(--rf-overlay);
    }
    .anomaly-dialog {
      position: fixed;
      inset: 50% auto auto 50%;
      z-index: 101;
      transform: translate(-50%, -50%);
      width: min(920px, calc(100vw - 32px));
      max-height: min(860px, calc(100dvh - 32px));
      display: grid;
      grid-template-rows: auto minmax(0, 1fr) auto;
      overflow: hidden;
      box-sizing: border-box;
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      background: var(--rf-surface-strong);
      color: var(--rf-text);
      box-shadow: var(--rf-shadow);
    }
    .dialog-header,
    .dialog-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 16px;
      background: var(--rf-surface);
    }
    .dialog-header {
      align-items: flex-start;
      border-bottom: 1px solid var(--rf-border);
    }
    .dialog-footer {
      justify-content: flex-end;
      flex-wrap: wrap;
      border-top: 1px solid var(--rf-border);
    }
    .dialog-body {
      min-width: 0;
      min-height: 0;
      overflow-y: auto;
      overflow-x: hidden;
      overscroll-behavior: contain;
      padding: 16px;
    }
    .dialog-body .title,
    .dialog-body .meta,
    .dialog-body .stats,
    .dialog-body button {
      overflow-wrap: anywhere;
    }
    .icon-button {
      flex: 0 0 auto;
      width: 40px;
      height: 40px;
      padding: 0;
      display: inline-grid;
      place-items: center;
      font-size: 26px;
      line-height: 1;
    }
    .sensor-list {
      display: grid;
    }
    .sensor-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 12px;
      align-items: center;
      text-align: left;
      border: none;
      border-top: 1px solid var(--rf-border);
      padding: 10px var(--rf-section-pad);
      background: transparent;
      color: var(--rf-text);
      cursor: pointer;
    }
    .sensor-row:first-child {
      border-top: none;
    }
    .sensor-row:hover {
      background: var(--rf-surface-soft);
    }
    .sensor-main {
      display: grid;
      gap: 6px;
      min-width: 0;
    }
    .title {
      font-weight: 600;
    }
    .meta {
      color: var(--rf-muted);
      font-size: 12px;
    }
    .stats {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      color: var(--rf-muted);
      font-size: 12px;
    }
    code {
      border-radius: 10px;
      padding: 4px 8px;
      background: var(--rf-field-bg);
      border: 1px solid var(--rf-border);
      color: var(--rf-text);
    }
    button {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 8px 12px;
      background: var(--rf-surface);
      color: var(--rf-text);
      cursor: pointer;
      font: inherit;
    }
    details {
      border-top: 1px solid var(--rf-border);
      padding-top: 14px;
    }
    pre {
      white-space: pre-wrap;
      font-size: 12px;
      overflow: auto;
      color: var(--rf-muted);
    }
    .compact-empty {
      border: 1px dashed var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 12px;
      color: var(--rf-muted);
      background: var(--rf-surface-soft);
    }
    .layout.mobile .sensor-row,
    .layout.tablet .sensor-row {
      grid-template-columns: 1fr;
      align-items: start;
    }
    .anomaly-dialog.mobile {
      width: 100vw;
      height: 100dvh;
      max-height: 100dvh;
      border: 0;
      border-radius: 0;
    }
    .anomaly-dialog.mobile .dialog-header,
    .anomaly-dialog.mobile .dialog-body,
    .anomaly-dialog.mobile .dialog-footer {
      padding: 12px;
    }
    .anomaly-dialog.mobile .dialog-footer > button {
      flex: 1 1 180px;
    }
  `;
RfBridgeDiagnosticsView.properties = {
  layoutMode: {},
  diagnostics: { attribute: false },
  warningFilter: { attribute: false },
  t: { attribute: false },
  language: { attribute: false },
  clockFormat: { attribute: false },
  anomalyDialogOpen: { state: true }
};

customElements.define("ha-rf-bridge-diagnostics-view", RfBridgeDiagnosticsView);

export { RfBridgeDiagnosticsView };

