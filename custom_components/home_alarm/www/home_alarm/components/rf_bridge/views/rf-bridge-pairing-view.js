import { rfSelectStyles } from "../utils/select-styles.js?v=5";
import { LitElement, css, html } from "../lit-shim.js?v=7";
import "../components/rf-bridge-code-list.js?v=8";
import "../components/rf-bridge-empty-state.js?v=9";
import "../components/rf-bridge-pairing-status-bar.js?v=11";
import "../components/rf-bridge-status-chip.js?v=8";
const DEFAULT_PAIRING_WINDOW_SECONDS = 30;
const MIN_PAIRING_WINDOW_SECONDS = 10;
const MAX_PAIRING_WINDOW_SECONDS = 180;
const PAIRING_PROFILES = ["auto", "door_contact", "pir_motion", "remote_other"];
class RfBridgePairingView extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.pairingStatus = null;
        this.pairingResult = null;
        this.disabled = false;
        this.showResult = false;
        this.manualAddResetKey = 0;
        this.windowSeconds = DEFAULT_PAIRING_WINDOW_SECONDS;
        this.selectedProfile = "auto";
        this.manualName = "";
        this.manualSignatureText = "";
        this.manualType = "";
        // Sensor IDs whose open/closed question was answered or skipped.
        this.answeredDoors = new Map();
        this.doorError = "";
    }
    willUpdate(changed) {
        if (changed.has("manualAddResetKey")) {
            this.manualName = "";
            this.manualSignatureText = "";
            this.manualType = "";
        }
    }
    render() {
        const t = this.t || ((key) => key);
        const remaining = this.pairingStatus?.remaining || 0;
        const graceRemaining = this.pairingStatus?.grace_remaining || 0;
        const activeWindowSeconds = this.pairingStatus?.window_seconds || DEFAULT_PAIRING_WINDOW_SECONDS;
        const progress = this.pairingStatus?.active
            ? Math.max(0, Math.min(100, (remaining / activeWindowSeconds) * 100))
            : 0;
        const inSafetyWindow = this.pairingStatus?.phase === "grace";
        const profile = this.pairingResult?.pairing_profile || {};
        const hasRealResult = Boolean(this.pairingResult && this.pairingResult.status !== "none");
        const hasVisibleResult = this.showResult && hasRealResult;
        return html `
      <div class=${`stack ${this.layoutMode}`}>
        ${this.disabled
            ? html `
              <section class="section disabled-card">
                <div class="section-body">
                  <h2>${t("rfBridge.disabled.title")}</h2>
                  <p class="section-copy">${t("rfBridge.disabled.description")}</p>
                  <div class="helper-text">${t("rfBridge.pairing.disabled")}</div>
                  <div class="actions">
                    <button class="primary" @click=${this.openSettings}>${t("rfBridge.pairing.openSettings")}</button>
                  </div>
                </div>
              </section>
            `
            : null}
        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.pairing.title")}</h2>
              <p class="section-copy">${t("rfBridge.pairing.description")}</p>
            </div>
          </div>
          <div class="section-body">
            <div class="profile-block">
              <div class="profile-title">${t("rfBridge.pairing.profile.title")}</div>
              <div class="profile-grid">
                ${PAIRING_PROFILES.map((profileId) => this.renderProfileOption(profileId))}
              </div>
              <div class="instruction-card">${this.profileInstruction(this.selectedProfile)}</div>
            </div>
            <div class=${`toolbar control-toolbar ${this.layoutMode}`}>
              <label class="window-field">
                <span>${t("rfBridge.pairing.window")}</span>
                <input
                  type="number"
                  min=${MIN_PAIRING_WINDOW_SECONDS}
                  max=${MAX_PAIRING_WINDOW_SECONDS}
                  step="5"
                  .value=${String(this.windowSeconds)}
                  ?disabled=${this.disabled || this.pairingStatus?.active}
                  @input=${this.onWindowSecondsInput}
                  @blur=${this.onWindowSecondsBlur}
                />
              </label>
              <button
                class="primary start-button"
                ?disabled=${this.disabled || this.pairingStatus?.active}
                @click=${this.startPairing}
              >
                ${t("rfBridge.startPairing")}
              </button>
            </div>
            <div class="meta live-status" role="status" aria-live="polite">
              ${this.pairingStatus?.active
            ? inSafetyWindow
                ? t("rfBridge.pairing.finalizing", { seconds: graceRemaining.toFixed(1) })
                : t("rfBridge.pairing.active", { remaining: remaining.toFixed(1), window: activeWindowSeconds })
            : hasVisibleResult
                ? this.describeLastResult()
                : t("rfBridge.overview.pairingIdle")}
              ${this.pairingStatus?.active
            ? html `<strong class="signals-heard">${t("rfBridge.pairing.signalsHeard", { count: this.pairingStatus.signals_heard || 0 })}</strong>`
            : null}
            </div>
            <div class="progress"><div style=${`width:${progress}%`}></div></div>
            <div class="helper-text">
              ${t("rfBridge.pairing.windowHelp", {
                defaultSeconds: DEFAULT_PAIRING_WINDOW_SECONDS,
                minSeconds: MIN_PAIRING_WINDOW_SECONDS,
                maxSeconds: MAX_PAIRING_WINDOW_SECONDS,
              })}
            </div>
              <ha-rf-bridge-pairing-status-bar
                .lastResult=${this.pairingResult}
                .highlightOutcome=${hasVisibleResult}
                .t=${t}
              ></ha-rf-bridge-pairing-status-bar>
            ${!this.pairingStatus?.active && !hasVisibleResult
            ? html `<div class="helper-text">${t("rfBridge.pairing.notRunYet")}</div>`
            : null}
          </div>
        </section>

        ${html `
              <details class="section diagnostics-section local-disclosure">
                <summary class="section-header">
                  <span>
                    <strong>${t("rfBridge.pairing.manualAdd")}</strong>
                    <span class="section-copy">
                      ${t("rfBridge.pairing.manualAddDescription")}
                    </span>
                  </span>
                </summary>
                <div class="section-body local-disclosure-body">
                  <div class="manual-grid">
                    <label class="field">
                      <span>${t("sensors.fields.displayName")}</span>
                      <input
                        type="text"
                        .value=${this.manualName}
                        placeholder=${t("rfBridge.pairing.optionalDisplayName")}
                        @input=${this.onManualNameInput}
                      />
                    </label>
                    <label class="field">
                      <span>${t("rfBridge.pairing.typeOverride")}</span>
                      <select class="ha-select" .value=${this.manualType} @change=${this.onManualTypeChange}>
                        <option value="">${t("rfBridge.pairing.unknownUnset")}</option>
                        <option value="door">${t("sensorTypes.door")}</option>
                        <option value="pir">${t("sensorTypes.pir")}</option>
                        <option value="remote">${t("sensorTypes.remote")}</option>
                      </select>
                    </label>
                  </div>
                  <label class="field field-block">
                    <span>${t("rfBridge.pairing.signatureCodes")}</span>
                    <textarea
                      rows="4"
                      .value=${this.manualSignatureText}
                      placeholder=${t("rfBridge.pairing.signaturePlaceholder")}
                      @input=${this.onManualSignatureInput}
                    ></textarea>
                  </label>
                  <div class="helper-text">
                    ${t("rfBridge.pairing.signatureHelp")}
                  </div>
                  <div class="actions">
                    <button
                      class="primary"
                      ?disabled=${this.manualSignatureCodes.length === 0}
                      @click=${this.createManualSensor}
                    >
                      ${t("sensors.addSensor")}
                    </button>
                  </div>
                </div>
              </details>
            `}

        ${hasVisibleResult
            ? html `
              <section class="section">
                <div class="section-header">
                  <div>
                    <h2>${t("rfBridge.pairing.result")}</h2>
                    <p class="section-copy">${t("rfBridge.pairing.resultDescription")}</p>
                  </div>
                </div>
                <div class="section-body">${this.renderResultCard()}</div>
              </section>

              <section class="section">
                <div class="section-header">
                  <div>
                    <h2>${t("rfBridge.pairing.diagnostics")}</h2>
                    <p class="section-copy">${t("rfBridge.pairing.diagnosticsDescription")}</p>
                  </div>
                </div>
                <div class="section-body">
                  <div class="diag-grid">
                    <div><strong>${t("rfBridge.pairing.summaryMode")}</strong><div>${String(profile.mode || t("common.unknown"))}</div></div>
                    <div>
                      <strong>${t("rfBridge.pairing.summaryWinnerReject")}</strong>
                      <div>${String(profile.winner_reason || profile.reject_reason || "n/a")}</div>
                    </div>
                    <div>
                      <strong>${t("rfBridge.pairing.summaryCoverage")}</strong>
                      <div>${String(profile.winning_family_coverage ?? "n/a")}</div>
                    </div>
                    <div>
                      <strong>${t("rfBridge.pairing.summaryMargin")}</strong>
                      <div>${String(profile.winner_margin_ratio ?? profile.winner_margin_episodes ?? "n/a")}</div>
                    </div>
                  </div>
                  <details class="technical-details">
                    <summary>${t("rfBridge.pairing.diagnostics")}</summary>
                    <div class="technical-details-body">
                      <ha-rf-bridge-code-list
                        .t=${t}
                        title=${t("rfBridge.pairing.stateAnchorPrimaryCodes")}
                        .codes=${profile.state_anchor_primary_codes || []}
                      ></ha-rf-bridge-code-list>
                      <ha-rf-bridge-code-list
                        .t=${t}
                        title=${t("rfBridge.pairing.familyAuxiliaryCodes")}
                        .codes=${profile.family_auxiliary_codes || []}
                      ></ha-rf-bridge-code-list>
                      <ha-rf-bridge-code-list
                        .t=${t}
                        title=${t("rfBridge.pairing.companionOnlyCodes")}
                        .codes=${profile.companion_only_codes || []}
                      ></ha-rf-bridge-code-list>
                      <details>
                        <summary>${t("rfBridge.pairing.rawPairingProfile")}</summary>
                        <pre>${JSON.stringify(profile, null, 2)}</pre>
                      </details>
                    </div>
                  </details>
                </div>
              </section>
            `
            : null}
      </div>
    `;
    }
    renderProfileOption(profileId) {
        const t = this.t || ((key) => key);
        const selected = this.selectedProfile === profileId;
        return html `
      <button
        type="button"
        class=${`profile-option ${selected ? "selected" : ""}`}
        ?disabled=${this.disabled || this.pairingStatus?.active}
        @click=${() => this.selectProfile(profileId)}
      >
        <span class="profile-label">${this.profileLabel(profileId)}</span>
        <span class="profile-description">${t(`rfBridge.pairing.profile.${this.profileKey(profileId)}.description`)}</span>
      </button>
    `;
    }
    profileKey(profileId) {
        return {
            auto: "auto",
            door_contact: "doorContact",
            pir_motion: "pirMotion",
            remote_other: "remoteOther",
        }[profileId] || "auto";
    }
    profileLabel(profileId) {
        const t = this.t || ((key) => key);
        return t(`rfBridge.pairing.profile.${this.profileKey(profileId)}.label`);
    }
    profileInstruction(profileId) {
        const t = this.t || ((key) => key);
        return t(`rfBridge.pairing.instructions.${this.profileKey(profileId)}`);
    }
    selectProfile(profileId) {
        if (this.disabled || this.pairingStatus?.active) {
            return;
        }
        this.selectedProfile = PAIRING_PROFILES.includes(profileId) ? profileId : "auto";
    }
    validationLabel(reason) {
        const t = this.t || ((key) => key);
        if (!reason) {
            return t("rfBridge.pairing.validation.notEnoughEvidence");
        }
        const key = {
            door_missing_second_state: "doorMissingSecondState",
            door_semantic_mapping_ambiguous: "doorSemanticMappingAmbiguous",
            door_second_side_only_anomaly: "doorSecondSideOnlyAnomaly",
            door_no_trigger_anchor: "doorNoTriggerAnchor",
            pir_looks_two_state: "pirLooksTwoState",
            pir_no_reliable_trigger: "pirNoReliableTrigger",
            remote_looks_two_state: "remoteLooksTwoState",
            owner_conflict: "ownerConflict",
            duplicate_sensor: "duplicateSensor",
            not_enough_evidence: "notEnoughEvidence",
            guided_confirm_required: "guidedConfirmRequired",
            auto_mode: "autoMode",
            door_two_state_confirmed: "doorTwoStateConfirmed",
            pir_stateless_trigger_confirmed: "pirStatelessTriggerConfirmed",
            remote_stateless_trigger_confirmed: "remoteStatelessTriggerConfirmed",
        }[reason];
        return key ? t(`rfBridge.pairing.validation.${key}`) : reason.replace(/_/g, " ");
    }
    describeLastResult() {
        const t = this.t || ((key) => key);
        if (!this.pairingResult || this.pairingResult.status === "none") {
            return t("rfBridge.pairing.notRunYet");
        }
        if (this.pairingResult.status === "pending_confirmation") {
            return t("rfBridge.pairing.lastPendingConfirmation", {
                reason: this.validationLabel(this.pairingResult.reason),
            });
        }
        if (this.pairingResult.status === "needs_review") {
            return t("rfBridge.pairing.lastNeedsReview", {
                reason: this.validationLabel(this.pairingResult.reason),
            });
        }
        if (this.pairingResult.status === "succeeded") {
            return t("rfBridge.pairing.lastCreated", { sensor: this.pairingResult.sensor_name || this.pairingResult.sensor_id || t("sensors.title") });
        }
        if (this.pairingResult.reason === "duplicate") {
            return t("rfBridge.pairing.lastDuplicate");
        }
        return t("rfBridge.pairing.lastFailed", { reason: this.humanizeFailure(this.pairingResult.reason) });
    }
    renderResultCard() {
        const t = this.t || ((key) => key);
        if (!this.pairingResult) {
            return null;
        }
        if (this.pairingResult.status === "succeeded") {
            const profile = this.pairingResult.pairing_profile || {};
            const explanation = (profile.family_auxiliary_codes || []).length > 0
                ? t("rfBridge.pairing.pairedWithAuxiliary")
                : profile.classification_kind === "door"
                    ? t("rfBridge.pairing.pairedAsDoorFamilySensor")
                    : t("rfBridge.pairing.pairedAsSimpleSensor");
            return html `
        <ha-rf-bridge-status-chip .label=${t("rfBridge.status.success")} tone="success"></ha-rf-bridge-status-chip>
        <div>${this.pairingResult.sensor_name || this.pairingResult.sensor_id}</div>
        <div class="meta">${this.pairingResult.sensor_id}</div>
        <div class="meta">${explanation}</div>
        ${this.renderDoorQuestion()}
        ${this.renderSharedCodes()}
        <details class="technical-details">
          <summary>${t("rfBridge.pairing.diagnostics")}</summary>
          <div class="technical-details-body">
              <ha-rf-bridge-code-list
                .t=${t}
                title=${t("rfBridge.detail.primaryCodes")}
                .codes=${this.pairingResult.primary_codes || []}
              ></ha-rf-bridge-code-list>
              <ha-rf-bridge-code-list
                .t=${t}
                title=${t("rfBridge.detail.secondaryCodes")}
                .codes=${this.pairingResult.secondary_codes || []}
              ></ha-rf-bridge-code-list>
              <ha-rf-bridge-code-list
                .t=${t}
                title=${t("rfBridge.detail.triggerCapableCodes")}
                .codes=${this.pairingResult.trigger_capable_codes || []}
              ></ha-rf-bridge-code-list>
          </div>
        </details>
        <div class="actions">
          ${this.pairingResult.save_mode === "review" || this.pairingResult.sensor_data?.type === "remote" ? null : html`
            <button class="primary" @click=${this.chooseZone}>${t("zones.chooseZone")}</button>`}
          <button @click=${() => this.openSensor(this.pairingResult.sensor_id || "")}>
            ${t("rfBridge.pairing.openSensor")}
          </button>
          <button @click=${this.startPairing}>${t("rfBridge.pairing.pairAnother")}</button>
        </div>
      `;
        }
        if (this.pairingResult.status === "pending_confirmation" || this.pairingResult.status === "needs_review") {
            const validation = this.pairingResult.guided_validation || {};
            const validationStatus = this.pairingResult.status === "pending_confirmation"
                ? "passed"
                : validation.status || "needs_review";
            const canTrustedSave = validationStatus === "passed" ||
                this.pairingResult.profile === "pir_motion" ||
                this.pairingResult.profile === "remote_other";
            return html `
        <ha-rf-bridge-status-chip
          .label=${validationStatus === "passed"
                ? t("rfBridge.status.success")
                : t("rfBridge.status.warning")}
          tone=${validationStatus === "passed" ? "success" : "warning"}
        ></ha-rf-bridge-status-chip>
        <div class="guided-result-title">
          ${validationStatus === "passed"
                ? t("rfBridge.pairing.confirm.title")
                : t("rfBridge.pairing.review.title")}
        </div>
        <div class="meta">${this.validationLabel(this.pairingResult.reason || validation.reason)}</div>
        ${this.renderGuidedSummary()}
        ${this.renderSharedCodes()}
        <label class="field">
          <span>${t("sensors.fields.displayName")}</span>
          <input type="text" .value=${this.confirmName || ""} placeholder=${t("rfBridge.pairing.optionalDisplayName")}
            @input=${(event) => { this.confirmName = event.target.value; }} />
        </label>
        <div class="actions">
          ${canTrustedSave
                ? html `
                <button
                  class="primary"
                  @click=${() => this.confirmPairing("trusted")}
                >
                  ${this.pairingResult.profile === "pir_motion" && validationStatus !== "passed"
                    ? t("rfBridge.pairing.actions.saveAsPirAnyway")
                    : this.pairingResult.profile === "remote_other" && validationStatus !== "passed"
                        ? t("rfBridge.pairing.actions.saveAsRemoteAnyway")
                        : t("rfBridge.pairing.actions.confirmSave")}
                </button>
              `
                : null}
          <button @click=${this.startPairing}>${t("rfBridge.pairing.actions.tryAgain")}</button>
          <button @click=${() => this.confirmPairing("unknown")}>${t("rfBridge.pairing.actions.saveAsUnknown")}</button>
          <button @click=${() => this.confirmPairing("review")}>${t("rfBridge.pairing.actions.saveForReview")}</button>
          <button @click=${this.openDiagnostics}>${t("rfBridge.pairing.openDiagnostics")}</button>
        </div>
      `;
        }
        if (this.pairingResult.reason === "duplicate") {
            return html `
        <ha-rf-bridge-status-chip .label=${t("rfBridge.status.duplicate")} tone="warning"></ha-rf-bridge-status-chip>
        <div>${t("rfBridge.pairing.matchedExistingSensor", { sensor: this.pairingResult.conflicting_sensor_id || t("common.unknown") })}</div>
        <div class="actions">
          <button
            class="primary"
            @click=${() => this.openSensor(this.pairingResult.conflicting_sensor_id || "")}
          >
            ${t("rfBridge.pairing.openExistingSensor")}
          </button>
          <button @click=${this.startPairing}>${t("common.retry")}</button>
        </div>
      `;
        }
        return html `
      <ha-rf-bridge-status-chip .label=${t("rfBridge.status.failed")} tone="danger"></ha-rf-bridge-status-chip>
      <div>${this.humanizeFailure(this.pairingResult.reason)}</div>
      <div class="actions">
        <button @click=${this.startPairing}>${t("common.retry")}</button>
        <button @click=${this.openDiagnostics}>${t("rfBridge.pairing.openDiagnostics")}</button>
      </div>
    `;
    }
    renderSharedCodes() {
        const t = this.t || ((key) => key);
        const shared = (this.pairingResult?.shared_codes || []).filter((item) => item && item.code);
        if (!shared.length) {
            return null;
        }
        const codes = shared
            .map((item) => `${item.code} (${(item.sensor_ids || []).join(", ") || t("common.unknown")})`)
            .join("; ");
        return html `<div class="shared-codes-warning" role="note">${t("rfBridge.pairing.sharedCodesWarning", { codes })}</div>`;
    }
    humanizeFailure(reason) {
        const t = this.t || ((key) => key);
        if (!reason) {
            return t("rfBridge.pairing.failedGeneric");
        }
        if (reason === "rf_code_owned_by_other_sensor") {
            return t("rfBridge.errors.codeOwnedByOtherSensor");
        }
        if (reason === "save_failed") {
            return t("errors.saveFailed");
        }
        const key = `errors.${reason}`;
        const known = t(key);
        if (known && known !== key) {
            return known;
        }
        if (reason.startsWith("rf_")) {
            return `${t("rfBridge.pairing.failedGeneric")} (${reason.replace(/_/g, " ")})`;
        }
        return t(reason === "no_ingest_activity"
            ? "rfBridge.pairing.failure.noSignal"
            : "rfBridge.pairing.failure.tooFew");
    }
    /** Without this the first closing can look like an opening until RUBISE learns. */
    renderDoorQuestion() {
        const result = this.pairingResult || {};
        const profile = result.pairing_profile || {};
        const type = result.sensor_data?.type || result.detected_type;
        const twoSides = (profile.seed_bucket_a_codes || []).length > 0 && (profile.seed_bucket_b_codes || []).length > 0;
        if (type !== "door" || !twoSides || result.save_mode === "review") {
            return null;
        }
        const t = this.t || ((key) => key);
        if (this.answeredDoors.has(result.sensor_id)) {
            const answer = this.answeredDoors.get(result.sensor_id);
            return answer
                ? html `<div class="meta" role="status">${t(answer === "open" ? "rfBridge.pairing.doorNow.savedOpen" : "rfBridge.pairing.doorNow.savedClosed")}</div>`
                : null;
        }
        return html `
        <div class="door-question" role="group" aria-label=${t("rfBridge.pairing.doorNow.question")}>
          <strong>${t("rfBridge.pairing.doorNow.question")}</strong>
          <span class="meta">${t("rfBridge.pairing.doorNow.help")}</span>
          ${this.doorError ? html `<span class="door-error" role="alert">${this.doorError}</span>` : null}
          <div class="actions">
            <button @click=${() => this.answerDoor("open")}>${t("mqttWizard.values.open")}</button>
            <button @click=${() => this.answerDoor("closed")}>${t("mqttWizard.values.closed")}</button>
            <button @click=${() => this.answerDoor(null)}>${t("rfBridge.pairing.doorNow.notSure")}</button>
          </div>
        </div>`;
    }
    answerDoor(state) {
        const sensorId = this.pairingResult?.sensor_id;
        const settle = () => {
            this.answeredDoors = new Map([...this.answeredDoors, [sensorId, state]]);
        };
        this.doorError = "";
        if (!state) {
            settle();
            return;
        }
        this.dispatchEvent(new CustomEvent("door-state-now", {
            detail: { sensorId, state, onSaved: settle, onFailed: (message) => { this.doorError = message; } },
            bubbles: true,
            composed: true,
        }));
    }
    chooseZone() {
        this.dispatchEvent(new CustomEvent("navigate-tab", {
            detail: { tab: "zones", section: "unassigned" },
            bubbles: true,
            composed: true,
        }));
    }
    openSettings() {
        this.dispatchEvent(new CustomEvent("open-system-settings", { bubbles: true, composed: true }));
    }
    renderGuidedSummary() {
        const t = this.t || ((key) => key);
        const result = this.pairingResult || {};
        const validation = result.guided_validation || {};
        const details = validation.details || {};
        const stateMapping = details.door_side_evidence
            ? `${t("rfBridge.detail.bucketA")}: ${(details.door_side_evidence.side_a_trigger_capable_codes || []).join(", ") || t("rfBridge.codeList.none")} / ${t("rfBridge.detail.bucketB")}: ${(details.door_side_evidence.side_b_trigger_capable_codes || []).join(", ") || t("rfBridge.codeList.none")}`
            : t("rfBridge.codeList.none");
        return html `
      <div class="confirm-grid">
        <div>
          <strong>${t("rfBridge.pairing.confirm.expectedProfile")}</strong>
          <span>${this.profileLabel(result.profile || "auto")}</span>
        </div>
        <div>
          <strong>${t("rfBridge.pairing.confirm.detectedType")}</strong>
          <span>${t(`sensorTypes.${result.detected_type || "unknown"}`)}</span>
        </div>
        <div>
          <strong>${t("rfBridge.pairing.confirm.triggerCapableCodes")}</strong>
          <span>${(result.trigger_capable_codes || []).join(", ") || t("rfBridge.codeList.none")}</span>
        </div>
        <div>
          <strong>${t("rfBridge.pairing.confirm.nonTriggeringCodes")}</strong>
          <span>${(result.secondary_codes || []).join(", ") || t("rfBridge.codeList.none")}</span>
        </div>
        <div class="wide">
          <strong>${t("rfBridge.pairing.confirm.stateMapping")}</strong>
          <span>${stateMapping}</span>
        </div>
        <div class="wide">
          <strong>${t("rfBridge.pairing.confirm.warnings")}</strong>
          <span>${this.validationLabel(validation.reason || result.reason)}</span>
        </div>
      </div>
    `;
    }
    startPairing() {
        if (this.disabled) {
            return;
        }
        this.dispatchEvent(new CustomEvent("start-pairing", {
            detail: {
                windowSeconds: this.normalizedWindowSeconds(),
                profile: this.selectedProfile,
            },
            bubbles: true,
            composed: true,
        }));
    }
    confirmPairing(saveMode) {
        this.dispatchEvent(new CustomEvent("confirm-pairing", {
            detail: {
                profile: this.pairingResult?.profile || this.selectedProfile,
                review_id: this.pairingResult?.pending_review_id,
                name: String(this.confirmName || "").trim() || undefined,
                save_mode: saveMode,
            },
            bubbles: true,
            composed: true,
        }));
    }
    onWindowSecondsInput(event) {
        const raw = Number(event.target.value);
        if (!Number.isFinite(raw)) {
            return;
        }
        this.windowSeconds = raw;
    }
    onWindowSecondsBlur() {
        this.windowSeconds = this.normalizedWindowSeconds();
    }
    normalizedWindowSeconds() {
        const candidate = Number.isFinite(this.windowSeconds)
            ? Math.round(this.windowSeconds)
            : DEFAULT_PAIRING_WINDOW_SECONDS;
        return Math.max(MIN_PAIRING_WINDOW_SECONDS, Math.min(MAX_PAIRING_WINDOW_SECONDS, candidate));
    }
    get manualSignatureCodes() {
        return Array.from(new Set(this.manualSignatureText
            .split(/[\n,]+/)
            .map((code) => code.trim())
            .filter(Boolean)));
    }
    openSensor(sensorId) {
        if (!sensorId) {
            return;
        }
        this.dispatchEvent(new CustomEvent("open-sensor", {
            detail: sensorId,
            bubbles: true,
            composed: true,
        }));
    }
    openDiagnostics() {
        this.dispatchEvent(new CustomEvent("open-diagnostics", { bubbles: true, composed: true }));
    }
    createManualSensor() {
        const payload = {
            name: this.manualName.trim() || undefined,
            type: this.manualType || undefined,
            signature: this.manualSignatureCodes,
        };
        if (payload.signature.length === 0) {
            return;
        }
        this.dispatchEvent(new CustomEvent("manual-add-sensor", {
            detail: payload,
            bubbles: true,
            composed: true,
        }));
    }
    onManualNameInput(event) {
        this.manualName = event.target.value;
    }
    onManualSignatureInput(event) {
        this.manualSignatureText = event.target.value;
    }
    onManualTypeChange(event) {
        this.manualType = event.target.value;
    }
};
RfBridgePairingView.styles = [rfSelectStyles, css`
    .stack {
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
      margin: 6px 0 0;
      color: var(--rf-muted);
      font-size: 13px;
    }
    .toolbar,
    .chips,
    .actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      align-items: center;
    }
    .control-toolbar {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: end;
      justify-content: flex-start;
    }
    .live-status { display: flex; flex-wrap: wrap; gap: 4px 12px; }
    .signals-heard { color: var(--rf-text); }
    .door-question {
      display: grid;
      gap: 8px;
      padding: 12px;
      border: 1px solid var(--rf-accent);
      border-radius: var(--rf-radius, 8px);
      background: var(--rf-accent-soft);
    }
    .door-error { color: var(--error-color); }
    .profile-block {
      display: grid;
      gap: 10px;
    }
    .profile-title {
      color: var(--rf-muted);
      font-size: 13px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .profile-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: 10px;
    }
    .profile-option {
      display: grid;
      gap: 6px;
      text-align: left;
      border-color: var(--rf-border);
      background: var(--rf-surface-soft);
    }
    .profile-option.selected {
      border-color: color-mix(in srgb, var(--rf-accent) 48%, var(--rf-border) 52%);
      background: var(--rf-accent-soft);
    }
    .profile-label {
      color: var(--rf-text);
      font-weight: 600;
    }
    .profile-description {
      color: var(--rf-muted);
      font-size: 12px;
      line-height: 1.35;
    }
    .instruction-card {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 12px;
      background: var(--rf-field-bg);
      color: var(--rf-muted);
      font-size: 13px;
      line-height: 1.45;
      white-space: pre-line;
    }
    .window-field {
      display: grid;
      gap: 6px;
      flex: 0 1 180px;
      min-width: 140px;
      max-width: 180px;
      color: var(--rf-muted);
      font-size: 13px;
      font-weight: 600;
    }
    .window-field input {
      box-sizing: border-box;
      width: 100%;
      min-height: 38px;
      padding: 0 12px;
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      background: var(--rf-field-bg);
      color: var(--rf-text);
      font: inherit;
    }
    .meta {
      color: var(--rf-muted);
      font-size: 14px;
    }
    .shared-codes-warning {
      padding: 8px 12px;
      border-radius: var(--rf-radius, 8px);
      border: 1px solid var(--rf-warning);
      background: var(--rf-warning-soft);
      font-size: 14px;
      overflow-wrap: anywhere;
    }
    .helper-text {
      color: var(--rf-muted);
      font-size: 13px;
    }
    .progress {
      height: 8px;
      border-radius: 999px;
      background: var(--rf-field-bg);
      overflow: hidden;
      border: 1px solid var(--rf-border);
    }
    .progress > div {
      height: 100%;
      background: var(--rf-accent);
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
    .start-button {
      min-height: 38px;
      min-width: 180px;
      flex: 0 0 auto;
      align-self: end;
      margin-left: 4px;
    }
    .start-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .primary {
      background: var(--rf-accent-soft);
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
      color: var(--rf-accent);
    }
    .diag-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 10px;
    }
    .confirm-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 10px;
    }
    .confirm-grid > div {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 10px;
      background: var(--rf-surface-soft);
      min-width: 0;
    }
    .confirm-grid .wide {
      grid-column: 1 / -1;
    }
    .confirm-grid strong {
      display: block;
      margin-bottom: 6px;
      color: var(--rf-muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .confirm-grid span {
      overflow-wrap: anywhere;
    }
    .guided-result-title {
      font-weight: 600;
      font-size: 16px;
    }
    .diag-grid > div {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 10px;
      background: var(--rf-surface-soft);
    }
    .diag-grid strong {
      display: block;
      margin-bottom: 6px;
      color: var(--rf-muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    details {
      border-top: 1px solid var(--rf-border);
      padding-top: 14px;
    }
    pre {
      font-size: 12px;
      overflow: auto;
      color: var(--rf-muted);
    }
    .control-toolbar.mobile .start-button {
      width: 100%;
      max-width: 260px;
    }
    .manual-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
    }
    .technical-details {
      min-width: 0;
      border-top: 1px solid var(--rf-border);
      padding-top: 10px;
    }
    .technical-details summary {
      cursor: pointer;
      color: var(--rf-accent);
      font-weight: 600;
    }
    .technical-details-body {
      display: grid;
      gap: 10px;
      margin-top: 10px;
      min-width: 0;
    }
    .local-disclosure {
      padding-top: 0;
      overflow: clip;
    }
    .local-disclosure > summary {
      cursor: pointer;
      list-style-position: inside;
    }
    .local-disclosure > summary strong,
    .local-disclosure > summary .section-copy {
      display: block;
    }
    .local-disclosure > summary strong {
      color: var(--rf-text);
      font-size: 16px;
      margin-bottom: 4px;
    }
    .local-disclosure-body {
      border-top: 1px solid var(--rf-border);
    }
    .field,
    .field-block {
      display: grid;
      gap: 6px;
      color: var(--rf-muted);
      font-size: 13px;
      font-weight: 600;
    }
    .field-block {
      grid-column: 1 / -1;
    }
    .field input,
    .field select,
    .field textarea {
      width: 100%;
      min-height: 42px;
      padding: 10px 12px;
      border: 1px solid var(--rf-border);
      border-radius: 12px;
      background: var(--rf-field-bg);
      color: var(--rf-text);
      font: inherit;
      box-sizing: border-box;
    }
    .field textarea {
      min-height: 100px;
      resize: vertical;
    }
    .stack.mobile .actions {
      display: grid;
      grid-template-columns: 1fr;
    }
    .stack.mobile .actions button {
      width: 100%;
    }
    @media (max-width: 820px) {
      .start-button {
        width: 100%;
        max-width: 260px;
        margin-left: 0;
      }
    }
    @media (max-width: 720px) {
      .window-field {
        min-width: 0;
        max-width: 180px;
      }
    }
  `];
RfBridgePairingView.properties = {
  layoutMode: {},
  pairingStatus: { attribute: false },
  pairingResult: { attribute: false },
  disabled: { type: Boolean },
  showResult: { type: Boolean },
  manualAddResetKey: { type: Number },
  windowSeconds: { state: true },
  selectedProfile: { state: true },
  manualName: { state: true },
  confirmName: { state: true },
  manualSignatureText: { state: true },
  manualType: { state: true },
  answeredDoors: { state: true },
  doorError: { state: true },
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-pairing-view", RfBridgePairingView);

export { RfBridgePairingView };

