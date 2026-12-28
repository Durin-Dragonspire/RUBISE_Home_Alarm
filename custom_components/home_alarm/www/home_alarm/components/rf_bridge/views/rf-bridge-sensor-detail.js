import { rfSelectStyles } from "../utils/select-styles.js?v=4";
import { LitElement, css, html } from "../lit-shim.js?v=6";
import { formatCountMap, formatDateTime, formatPercent, translatedLabel } from "../utils/formatters.js?v=10";
import "../components/rf-bridge-code-list.js?v=7";
import "../components/rf-bridge-empty-state.js?v=8";
import "../components/rf-bridge-status-chip.js?v=7";
class RfBridgeSensorDetail extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.sensor = null;
        this.loading = false;
        this.draftName = "";
        this.draftType = "";
    }
    willUpdate(changed) {
        if (changed.has("sensor") && this.sensor) {
            this.draftName = this.sensor.name;
            this.draftType = this.currentOverrideValue();
            this.emitDirty();
        }
    }
    render() {
        const t = this.t || ((key) => key);
        if (!this.sensor) {
            return html `
        <ha-rf-bridge-empty-state
          title=${t("rfBridge.detail.selectTitle")}
          description=${t("rfBridge.detail.selectDescription")}
        ></ha-rf-bridge-empty-state>
      `;
        }
        const dirty = this.draftName !== this.sensor.name ||
            this.draftType !== this.currentOverrideValue();
        const triggerStatus = this.sensor.current_mode_status_label || t("rfBridge.detail.noTriggerContext");
        const blockDetail = this.sensor.current_mode_block_detail ||
            (this.sensor.current_mode_status === "blocked" ? t("rfBridge.detail.blocked") : t("rfBridge.detail.notBlocked"));
        return html `
      <div class=${`detail ${this.layoutMode}`}>
        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.detail.summary")}</h2>
              <p class="section-copy">${t("rfBridge.detail.summaryDescription")}</p>
            </div>
            ${this.sensor.last_state
            ? html `<ha-rf-bridge-status-chip
                  .label=${this.sensor.last_state}
                  .tone=${this.sensor.last_state === "open" ? "success" : "warning"}
                ></ha-rf-bridge-status-chip>`
            : null}
          </div>
          <div class="rows">
            ${this.renderEditableRow(t("rfBridge.detail.name"), t("rfBridge.detail.nameHelp"), html `<input .value=${this.draftName} @input=${this.onNameInput} />`)}
            ${this.renderEditableRow(t("rfBridge.detail.userTypeOverride"), t("rfBridge.detail.userTypeOverrideHelp"), html `<select class="ha-select" .value=${this.draftType} @change=${this.onTypeChange}>
                <option value="">${t("rfBridge.detail.useInferredType")}</option>
                ${["door", "pir", "remote"].map((type) => html `<option value=${type} ?selected=${String(type) === String(this.draftType)}>${t(`sensorTypes.${type}`)}</option>`)}
              </select>`)}
            ${this.renderValueRow(t("rfBridge.detail.sensorId"), this.sensor.sensor_id)}
            ${this.renderValueRow(t("rfBridge.detail.effectiveType"), t(`sensorTypes.${this.sensor.effective_type || "unknown"}`))}
            ${this.renderValueRow(t("rfBridge.detail.userType"), this.currentOverrideValue() ? t(`sensorTypes.${this.currentOverrideValue()}`) : t("rfBridge.detail.inherited"))}
            ${this.renderValueRow(t("rfBridge.detail.inferredType"), t(`sensorTypes.${this.sensor.inferred_type || "unknown"}`))}
            ${this.renderValueRow(t("rfBridge.detail.managedZone"), this.sensor.managed_zone_label || t("zones.builtin.unassigned"))}
            ${this.renderValueRow(t("rfBridge.detail.managedOrigin"), this.sensor.managed_origin || t("common.none"))}
            ${this.renderValueRow(t("rfBridge.detail.confidence"), formatPercent(this.sensor.confidence))}
            ${this.renderValueRow(t("rfBridge.detail.created"), formatDateTime(this.sensor.created, t, {
              language: this.language,
              clockFormat: this.clockFormat,
              timeZone: this.hass?.config?.time_zone,
            }))}
          </div>
          <div class="section-footer">
            <button class="primary" ?disabled=${!dirty || this.loading} @click=${this.save}>
              ${t("rfBridge.detail.saveChanges")}
            </button>
            <button ?disabled=${!dirty} @click=${this.resetDrafts}>${t("rfBridge.detail.resetChanges")}</button>
            <button @click=${this.refresh}>${t("common.refresh")}</button>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.detail.alarmRouting")}</h2>
              <p class="section-copy">${t("rfBridge.detail.alarmRoutingDescription")}</p>
            </div>
          </div>
          <div class="rows">
            ${this.renderValueRow(t("rfBridge.detail.alarmState"), this.sensor.current_alarm_state || t("common.unknown"))}
            ${this.renderValueRow(t("rfBridge.detail.currentArmMode"), this.sensor.current_alarm_mode_label || t("modes.labels.disarmed"))}
            ${this.renderValueRow(t("rfBridge.detail.triggerPathNow"), triggerStatus)}
            ${this.renderValueRow(t("rfBridge.detail.blockReason"), blockDetail)}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.detail.recognition")}</h2>
              <p class="section-copy">${t("rfBridge.detail.recognitionDescription")}</p>
            </div>
          </div>
          <div class="rows">
            ${this.renderValueRow(t("rfBridge.detail.recognitionMode"), this.sensor.recognition_mode || "normal")}
            ${this.renderValueRow(t("rfBridge.detail.triggerGate"), String(this.sensor.recognition_gate?.mode || "n/a"))}
            ${this.renderValueRow(t("rfBridge.detail.totalAttempts"), this.sensor.total_recognition_attempts || 0)}
            ${this.renderValueRow(t("rfBridge.detail.recognizedBursts"), this.sensor.recognized_bursts_seen || 0)}
            ${this.renderValueRow(t("rfBridge.detail.suppressionRatio"), formatPercent(this.sensor.suppression_ratio))}
            ${this.renderValueRow(t("rfBridge.detail.lastSuppressedReason"), this.sensor.last_suppressed_reason || t("common.none"))}
            ${this.renderCodeRow(t("rfBridge.sensors.details.triggerCapableCodes"), t("rfBridge.sensors.details.triggerCapableDescription"), this.sensor.trigger_capable_codes || [])}
            ${this.renderCodeRow(t("rfBridge.detail.associatedOnlyCodes"), t("rfBridge.detail.associatedOnlyHelp"), this.sensor.associated_only_codes || [])}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.sensors.details.associatedCodes")}</h2>
              <p class="section-copy">${t("rfBridge.sensors.details.associatedDescription")}</p>
            </div>
          </div>
          <div class="section-body">
            ${this.renderReviewRows(this.sensor.associated_codes || [], "associated", t)}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.sensors.details.unresolvedAnomalies")}</h2>
              <p class="section-copy">${t("rfBridge.diagnostics.anomalyReview.description")}</p>
            </div>
            ${(this.sensor.unresolved_anomalies || []).length
            ? html `<button @click=${this.dismissAllAnomalies}>${t("rfBridge.actions.dismissAllAnomalies")}</button>`
            : null}
          </div>
          <div class="section-body">
            ${this.renderReviewRows(this.sensor.unresolved_anomalies || [], "unresolved", t)}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.detail.stateLearning")}</h2>
              <p class="section-copy">${t("rfBridge.detail.stateLearningDescription")}</p>
            </div>
          </div>
          ${this.sensor.effective_type === "door" || this.sensor.state_kind === "two_state"
            ? html `
                <div class="rows">
                  ${this.renderValueRow(t("rfBridge.detail.stateKind"), this.sensor.state_kind || t("common.unknown"))}
                  ${this.renderValueRow(t("rfBridge.detail.learningStatus"), this.sensor.state_learning_status || t("common.unknown"))}
                  ${this.renderValueRow(t("rfBridge.detail.semanticMapping"), JSON.stringify(this.sensor.semantic_mapping || {}))}
                  ${this.renderValueRow(t("rfBridge.detail.mappingReady"), String(this.sensor.semantic_mapping_ready))}
                  ${this.renderValueRow(t("rfBridge.detail.mappingSource"), this.sensor.semantic_mapping_source || t("rfBridge.detail.automatic"))}
                  ${this.renderMappingControls()}
                  ${this.renderValueRow(t("rfBridge.detail.transitions"), formatCountMap(this.sensor.transition_counts, t))}
                  ${this.renderValueRow(t("rfBridge.detail.longIdleResolutions"), `A: ${this.sensor.long_idle_resolutions_a || 0}, B: ${this.sensor.long_idle_resolutions_b || 0}`)}
                  ${this.renderCodeRow(t("rfBridge.detail.bucketA"), t("rfBridge.detail.bucketAHelp"), this.sensor.bucket_a_codes || [])}
                  ${this.renderCodeRow(t("rfBridge.detail.bucketB"), t("rfBridge.detail.bucketBHelp"), this.sensor.bucket_b_codes || [])}
                  ${this.renderCodeRow(t("rfBridge.detail.seedBucketA"), t("rfBridge.detail.seedBucketAHelp"), this.sensor.seed_bucket_a_codes || [])}
                  ${this.renderCodeRow(t("rfBridge.detail.seedBucketB"), t("rfBridge.detail.seedBucketBHelp"), this.sensor.seed_bucket_b_codes || [])}
                </div>
              `
            : html `
                <ha-rf-bridge-empty-state
                  title=${t("rfBridge.detail.noStateTitle")}
                  description=${t("rfBridge.detail.noStateDescription")}
                ></ha-rf-bridge-empty-state>
              `}
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.detail.diagnosticsSummary")}</h2>
              <p class="section-copy">
                ${t("rfBridge.detail.diagnosticsSummaryDescription")}
              </p>
            </div>
          </div>
          <div class="rows">
            ${this.renderValueRow(t("rfBridge.detail.anomaliesDetected"), (this.sensor.anomalies || []).length)}
            ${this.renderValueRow(t("rfBridge.detail.recognitionSuppressions"), this.sensor.suppressed_bursts_seen || 0)}
            ${this.renderValueRow(t("rfBridge.detail.sliceEmptyCount"), this.sensor.slice_empty_after_gate_count || 0)}
            ${this.renderValueRow(t("rfBridge.detail.advancedDiagnostics"), t("rfBridge.detail.availableInDiagnostics"))}
          </div>
          <div class="section-footer">
            <button @click=${this.openDiagnostics}>${t("rfBridge.detail.viewDiagnostics")}</button>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.detail.codes")}</h2>
              <p class="section-copy">${t("rfBridge.detail.codesDescription")}</p>
            </div>
          </div>
          <div class="rows">
            ${this.renderCodeRow(t("rfBridge.detail.primarySignatureCodes"), t("rfBridge.detail.primarySignatureHelp"), this.sensor.signature, true)}
            ${this.renderCodeRow(t("rfBridge.detail.baseline"), t("rfBridge.detail.baselineHelp"), this.sensor.baseline, true)}
            ${this.renderCodeRow(t("rfBridge.detail.triggerCapable"), t("rfBridge.detail.triggerCapableInitialHelp"), this.sensor.trigger_capable_codes || [], true)}
            ${this.renderCodeRow(t("rfBridge.detail.secondaryAssociated"), t("rfBridge.detail.secondaryAssociatedHelp"), this.sensor.associated_only_codes || [], true)}
          </div>
          <div class="section-footer">
            <button @click=${this.requestEditSignature}>${t("rfBridge.detail.editPairedCodes")}</button>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("common.actions")}</h2>
              <p class="section-copy">${t("rfBridge.detail.actionsDescription")}</p>
            </div>
          </div>
          <div class="action-groups">
            <div>
              <h3>${t("rfBridge.detail.safe")}</h3>
              <button class="primary" ?disabled=${!dirty || this.loading} @click=${this.save}>
                ${t("rfBridge.detail.saveNameType")}
              </button>
            </div>
            <div>
              <h3>${t("rfBridge.detail.sensitive")}</h3>
              <button @click=${() => this.requestReset("reset_learning_only")}>${t("rfBridge.detail.resetLearning")}</button>
              <button @click=${() => this.requestReset("reset_learning_and_override")}>
                ${t("rfBridge.detail.resetLearningAndOverride")}
              </button>
            </div>
            <div>
              <h3>${t("rfBridge.detail.dangerous")}</h3>
              <button @click=${this.requestEditSignature}>${t("rfBridge.detail.editPairedCodes")}</button>
              <button class="danger" @click=${this.requestDelete}>${t("rfBridge.detail.deleteSensor")}</button>
            </div>
          </div>
        </section>
      </div>
    `;
    }
    renderEditableRow(label, hint, control) {
        return html `
      <div class="row">
        <div class="label-block">
          <div class="label">${label}</div>
          <div class="hint">${hint}</div>
        </div>
        <div class="value control">${control}</div>
      </div>
    `;
    }
    renderValueRow(label, value, hint = "") {
        const t = this.t || ((key) => key);
        return html `
      <div class="row">
        <div class="label-block">
          <div class="label">${label}</div>
          ${hint ? html `<div class="hint">${hint}</div>` : null}
        </div>
        <div class="value">${String(value ?? t("common.none"))}</div>
      </div>
    `;
    }
    renderCodeRow(label, hint, codes, copyable = false) {
        const t = this.t || ((key) => key);
        return html `
      <div class="row row-block">
        <div class="label-block">
          <div class="label">${label}</div>
          <div class="hint">${hint}</div>
        </div>
        <div class="value">
          <ha-rf-bridge-code-list .title=${""} .codes=${codes} .copyable=${copyable} .t=${t}></ha-rf-bridge-code-list>
        </div>
      </div>
    `;
    }
    renderReviewRows(items, state, t) {
        if (!items.length) {
            const emptyKey = state === "associated"
                ? "rfBridge.sensors.details.noAssociatedCodes"
                : "rfBridge.sensors.details.noUnresolvedAnomalies";
            return html `<div class="review-empty">${t(emptyKey)}</div>`;
        }
        return html `<div class="review-list">
      ${items.map((item) => html `
          <div class="review-row">
            <div class="review-main">
              <div class="label">${item.code}</div>
              <div class="hint">
                ${this.codeKindLabel(item.associated ? item.associated_kind : (item.display_kind || item.suggested_kind), t)}
                ${item.times_seen ? ` - ${item.times_seen} ${t("rfBridge.detail.totalAttempts")}` : ""}
                ${item.window_size ? ` - ${t("rfBridge.diagnostics.anomalyReview.seenInLastActivations", {
                  count: item.window_present_count || 0,
                  total: item.window_size || 0,
                })}` : ""}
                ${item.last_seen_ts ? ` - ${t("rfBridge.detail.lastSeen")}: ${formatDateTime(item.last_seen_ts, t, {
                  language: this.language,
                  clockFormat: this.clockFormat,
                  timeZone: this.hass?.config?.time_zone,
                })}` : ""}
              </div>
              <div class="hint">${item.reason || t("rfBridge.diagnostics.anomalyReview.doesNotTrigger")}</div>
              <div class="hint">${t("rfBridge.diagnostics.anomalyReview.doesNotTrigger")}</div>
            </div>
            <details class="review-actions">
              <summary>${t("common.actions")}</summary>
              <div class="review-action-buttons">
                ${state === "associated"
                ? html `
                    <button @click=${() => this.dispatchAnomalyAction(item.code, "mark_kind", "tamper")}>${t("rfBridge.diagnostics.anomalyReview.markAsTamper")}</button>
                    <button @click=${() => this.dispatchAnomalyAction(item.code, "unassociate_code")}>${t("rfBridge.diagnostics.anomalyReview.unassociate")}</button>
                  `
                : html `
                    <button @click=${() => this.dispatchAnomalyAction(item.code, "associate_non_triggering", item.suggested_kind || "unknown_secondary")}>${t("rfBridge.diagnostics.anomalyReview.associateNonTriggering")}</button>
                    <button @click=${() => this.dispatchAnomalyAction(item.code, "associate_non_triggering", "tamper")}>${t("rfBridge.diagnostics.anomalyReview.markAsTamper")}</button>
                    <button @click=${() => this.dispatchAnomalyAction(item.code, "dismiss_anomaly")}>${t("rfBridge.diagnostics.anomalyReview.dismiss")}</button>
                  `}
              </div>
            </details>
          </div>
        `)}
    </div>`;
    }
    renderMappingControls() {
        const t = this.t || ((key) => key);
        const hasA = Boolean((this.sensor.bucket_a_codes || []).length ||
            (this.sensor.seed_bucket_a_codes || []).length);
        const hasB = Boolean((this.sensor.bucket_b_codes || []).length ||
            (this.sensor.seed_bucket_b_codes || []).length);
        const canMap = hasA && hasB && !this.loading;
        const mapping = this.sensor.semantic_mapping || {};
        const decision = this.sensor.semantic_mapping_decision || {};
        return html `
      <div class="row row-block">
        <div class="label-block">
          <div class="label">${t("rfBridge.detail.openClosedOverride")}</div>
          <div class="hint">
            ${canMap
            ? t("rfBridge.detail.mappingConfidence", { confidence: decision.confidence ?? "n/a", reason: decision.reason || "manual" })
            : t("rfBridge.detail.needsBothSides")}
          </div>
        </div>
        <div class="value">
          <div class="mapping-card">
            <div class="mapping-current">
              <span>A: ${mapping.A || t("rfBridge.detail.unmapped")}</span>
              <span>B: ${mapping.B || t("rfBridge.detail.unmapped")}</span>
            </div>
            <div class="mapping-actions">
              <button ?disabled=${!canMap} @click=${() => this.setSemanticMapping({ A: "open", B: "closed" })}>
                A=open · B=closed
              </button>
              <button ?disabled=${!canMap} @click=${() => this.setSemanticMapping({ A: "closed", B: "open" })}>
                A=closed · B=open
              </button>
              <button ?disabled=${!canMap || !mapping.A || !mapping.B} @click=${this.swapSemanticMapping}>
                ${t("rfBridge.detail.swap")}
              </button>
              <button ?disabled=${this.loading} @click=${this.clearSemanticMapping}>
                ${t("rfBridge.detail.automatic")}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
    }
    onNameInput(event) {
        this.draftName = event.currentTarget.value;
        this.emitDirty();
    }
    onTypeChange(event) {
        this.draftType = event.currentTarget.value;
        this.emitDirty();
    }
    emitDirty() {
        const dirty = this.draftName !== (this.sensor?.name || "") ||
            this.draftType !== this.currentOverrideValue();
        this.dispatchEvent(new CustomEvent("dirty-change", {
            detail: dirty,
            bubbles: true,
            composed: true,
        }));
    }
    resetDrafts() {
        if (!this.sensor) {
            return;
        }
        this.draftName = this.sensor.name;
        this.draftType = this.currentOverrideValue();
        this.emitDirty();
    }
    save() {
        if (!this.sensor) {
            return;
        }
        const changes = {};
        const trimmedName = this.draftName.trim();
        if (trimmedName !== this.sensor.name) {
            changes.name = trimmedName;
        }
        const currentOverride = this.currentOverrideValue();
        if (this.draftType !== currentOverride) {
            changes.type = this.draftType || "unknown";
        }
        if (!Object.keys(changes).length) {
            return;
        }
        this.dispatchEvent(new CustomEvent("save-metadata", {
            detail: {
                sensorId: this.sensor.sensor_id,
                changes,
            },
            bubbles: true,
            composed: true,
        }));
    }
    setSemanticMapping(mapping) {
        if (!this.sensor) {
            return;
        }
        this.dispatchEvent(new CustomEvent("save-metadata", {
            detail: {
                sensorId: this.sensor.sensor_id,
                changes: {
                    semantic_mapping_action: "set",
                    semantic_mapping: mapping,
                },
            },
            bubbles: true,
            composed: true,
        }));
    }
    swapSemanticMapping() {
        if (!this.sensor) {
            return;
        }
        this.dispatchEvent(new CustomEvent("save-metadata", {
            detail: {
                sensorId: this.sensor.sensor_id,
                changes: { semantic_mapping_action: "swap" },
            },
            bubbles: true,
            composed: true,
        }));
    }
    clearSemanticMapping() {
        if (!this.sensor) {
            return;
        }
        this.dispatchEvent(new CustomEvent("save-metadata", {
            detail: {
                sensorId: this.sensor.sensor_id,
                changes: { semantic_mapping_action: "auto" },
            },
            bubbles: true,
            composed: true,
        }));
    }
    currentOverrideValue() {
        if (!this.sensor?.user_type || this.sensor.user_type === "unknown") {
            return "";
        }
        return this.sensor.user_type;
    }
    refresh() {
        this.dispatchEvent(new CustomEvent("refresh-sensors", { bubbles: true, composed: true }));
    }
    requestReset(mode) {
        if (!this.sensor) {
            return;
        }
        this.dispatchEvent(new CustomEvent("request-reset-learning", {
            detail: { sensorId: this.sensor.sensor_id, mode },
            bubbles: true,
            composed: true,
        }));
    }
    requestDelete() {
        if (!this.sensor) {
            return;
        }
        this.dispatchEvent(new CustomEvent("request-delete-sensor", {
            detail: this.sensor.sensor_id,
            bubbles: true,
            composed: true,
        }));
    }
    requestEditSignature() {
        if (!this.sensor) {
            return;
        }
        this.dispatchEvent(new CustomEvent("request-edit-signature", {
            detail: this.sensor.sensor_id,
            bubbles: true,
            composed: true,
        }));
    }
    dispatchAnomalyAction(code, action, kind = undefined) {
        if (!this.sensor) {
            return;
        }
        this.dispatchEvent(new CustomEvent("anomaly-action", {
            detail: {
                sensor_id: this.sensor.sensor_id,
                code,
                action,
                ...(kind ? { kind } : {}),
            },
            bubbles: true,
            composed: true,
        }));
    }
    dismissAllAnomalies() {
        if (!this.sensor) {
            return;
        }
        this.dispatchEvent(new CustomEvent("dismiss-all-anomalies", {
            detail: { sensorId: this.sensor.sensor_id },
            bubbles: true,
            composed: true,
        }));
    }
    openDiagnostics() {
        this.dispatchEvent(new CustomEvent("open-diagnostics", {
            bubbles: true,
            composed: true,
        }));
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
};
RfBridgeSensorDetail.styles = [rfSelectStyles, css`
    .detail {
      display: grid;
      gap: var(--rf-section-gap);
    }
    .section {
      border: 1px solid var(--rf-border);
      border-radius: 18px;
      background: var(--rf-surface);
      overflow: hidden;
    }
    .section-header {
      display: flex;
      justify-content: space-between;
      gap: 14px;
      flex-wrap: wrap;
      align-items: center;
      padding: var(--rf-section-pad);
      border-bottom: 1px solid var(--rf-border);
    }
    .section-copy {
      margin: 6px 0 0;
      color: var(--rf-muted);
      font-size: 14px;
    }
    h2 {
      margin: 0;
      font-size: 16px;
      line-height: 1.2;
      font-weight: 600;
    }
    .rows {
      display: grid;
    }
    .row {
      display: grid;
      grid-template-columns: var(--rf-form-label-col) minmax(0, 1fr);
      gap: calc(var(--rf-section-gap) * 0.75);
      align-items: center;
      padding: calc(var(--rf-section-pad) * 0.8) var(--rf-section-pad);
      border-top: 1px solid var(--rf-border);
    }
    .row:first-child {
      border-top: none;
    }
    .row-block {
      align-items: start;
    }
    .label-block {
      display: grid;
      gap: 4px;
    }
    .label {
      font-size: 15px;
      font-weight: 600;
    }
    .hint {
      color: var(--rf-muted);
      font-size: 13px;
      line-height: 1.4;
    }
    .value {
      min-width: 0;
      font-size: 14px;
      color: var(--rf-text);
    }
    .value.control {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
    }
    .section-footer {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      padding: calc(var(--rf-section-pad) * 0.8) var(--rf-section-pad);
      border-top: 1px solid var(--rf-border);
      background: var(--rf-surface-soft);
    }
    .section-body {
      display: grid;
      gap: 10px;
      padding: var(--rf-section-pad);
    }
    .review-list {
      display: grid;
      gap: 10px;
    }
    .review-row {
      display: grid;
      gap: 10px;
      border: 1px solid var(--rf-border);
      border-radius: 12px;
      padding: 12px;
      background: var(--rf-surface-soft);
    }
    .review-main {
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
    .review-action-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 10px;
    }
    .review-empty {
      border: 1px dashed var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 12px;
      color: var(--rf-muted);
      background: var(--rf-surface-soft);
    }
    .mapping-card {
      display: grid;
      gap: 12px;
    }
    .mapping-current {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .mapping-current span {
      border: 1px solid var(--rf-border);
      border-radius: 999px;
      padding: 5px 9px;
      background: var(--rf-surface-soft);
      color: var(--rf-muted);
      font-size: 13px;
    }
    .mapping-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    h2,
    h3 {
      margin: 0;
    }
    input,
    select {
      width: 100%;
      box-sizing: border-box;
      border: 1px solid var(--rf-border);
      border-radius: 12px;
      padding: 10px 12px;
      font: inherit;
      background: var(--rf-field-bg);
      color: var(--rf-text);
    }
    select option {
      background: var(--rf-surface);
      color: var(--rf-text);
    }
    .action-groups {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 18px;
      padding: var(--rf-section-pad);
    }
    .action-groups > div {
      border: 1px solid var(--rf-border);
      border-radius: 18px;
      padding: 16px;
      background: var(--rf-surface-soft);
    }
    .action-groups h3 {
      margin-bottom: 12px;
      color: var(--rf-muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }
    button {
      border: 1px solid var(--rf-border);
      border-radius: 12px;
      padding: 10px 14px;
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
    .danger {
      background: var(--rf-danger-soft);
      color: var(--rf-danger);
      border-color: color-mix(in srgb, var(--rf-danger) 24%, var(--rf-border) 76%);
    }
    .detail.mobile .row {
      grid-template-columns: 1fr;
      gap: 10px;
    }
    .detail.mobile .section-footer {
      display: grid;
      grid-template-columns: 1fr;
    }
    .detail.mobile .section-footer button,
    .detail.mobile .action-groups button {
      width: 100%;
    }
    .detail.mobile .action-groups {
      grid-template-columns: 1fr;
    }
    @media (max-width: 900px) {
      .row {
        grid-template-columns: 1fr;
        gap: 10px;
      }
    }
  `];
RfBridgeSensorDetail.properties = {
  layoutMode: {},
  sensor: { attribute: false },
  loading: { type: Boolean },
  draftName: { state: true },
  draftType: { state: true },
  t: { attribute: false },
  language: { attribute: false },
  clockFormat: { attribute: false }
};

customElements.define("ha-rf-bridge-sensor-detail", RfBridgeSensorDetail);

export { RfBridgeSensorDetail };

