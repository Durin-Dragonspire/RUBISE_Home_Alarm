import { LitElement, css, html } from "../lit-shim.js?v=7";
import { parseCodeList, uniqueSorted } from "../utils/formatters.js?v=11";
import { rubiseConfirm } from "../../confirm_dialog.js?v=6";
import { ModalFocusController } from "../../modal_focus_controller.js?v=1";
class RfBridgeEditSignatureDialog extends LitElement {
    constructor() {
        super();
        this.open = false;
        this.sensor = null;
        this.allSensors = [];
        this.draft = "";
        this.acknowledged = false;
        this.typedValue = "";
        this.loading = false;
        this._modalFocus = new ModalFocusController(this, () => this.cancel());
    }
    updated(changed) {
        if ((changed.has("sensor") || changed.has("open") || changed.has("restoreDraft")) && this.open && this.sensor) {
            const restore = Array.isArray(this.restoreDraft) ? this.restoreDraft : null;
            this.draft = restore?.length
                ? restore.join("\n")
                : this.sensor.signature.join("\n");
            this.acknowledged = false;
            this.typedValue = "";
            this.emitDirty();
            this._modalFocus.activate("textarea");
        }
        else if (changed.has("open")) {
            this._modalFocus.deactivate();
        }
    }
    disconnectedCallback() {
        this._modalFocus.deactivate({ restoreFocus: false });
        super.disconnectedCallback();
    }
    render() {
        if (!this.open || !this.sensor) {
            return null;
        }
        const t = this.t || ((key) => key);
        const impact = this.computeImpact();
        const requiresTyped = impact.removedCodes.length > 0 || impact.isLargeChange;
        const typedOk = !requiresTyped || this.typedValue === "UPDATE";
        return html `
      <div class="scrim" @click=${this.cancel}></div>
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="rf-signature-title">
        <h3 id="rf-signature-title">${t("rfBridge.signature.title")}</h3>
        <p>
          ${t("rfBridge.signature.warning")}
        </p>

        <div class="section">
          <label>${t("rfBridge.signature.currentSignature")}</label>
          <pre>${this.sensor.signature.join("\n") || t("common.none")}</pre>
        </div>
        <div class="section">
          <label>${t("rfBridge.signature.currentBaseline")}</label>
          <pre>${this.sensor.baseline.join("\n") || t("common.none")}</pre>
        </div>
        <div class="section">
          <label>${t("rfBridge.signature.currentTriggerCodes")}</label>
          <pre>${this.sensor.trigger_capable_codes.join("\n") || t("common.none")}</pre>
        </div>
        <label class="section">
          <span>${t("rfBridge.signature.proposedSignature")}</span>
          <textarea rows="6" .value=${this.draft} @input=${this.onDraftInput}></textarea>
        </label>

        <div class="impact">
          <div>
            <strong>${t("rfBridge.signature.added")}</strong>
            <div>${impact.addedCodes.join(", ") || t("common.none")}</div>
          </div>
          <div>
            <strong>${t("rfBridge.signature.removed")}</strong>
            <div>${impact.removedCodes.join(", ") || t("common.none")}</div>
          </div>
          <div>
            <strong>${t("rfBridge.signature.validation")}</strong>
            <div>${impact.isValid ? t("rfBridge.signature.valid") : t("rfBridge.signature.invalid")}</div>
          </div>
          ${impact.conflicts.length
            ? html `
                <div class="conflicts">
                  <strong>${t("rfBridge.signature.likelyConflicts")}</strong>
                  <ul>
                    ${impact.conflicts.map((conflict) => html `
                        <li>
                          ${conflict.name} (${conflict.sensor_id}) —
                          ${conflict.exact ? t("rfBridge.signature.exact") : t("rfBridge.signature.overlap")}:
                          ${conflict.overlapping_codes.join(", ")}
                        </li>
                      `)}
                  </ul>
                </div>
              `
            : null}
        </div>

        <label class="field checkbox">
          <input
            type="checkbox"
            .checked=${this.acknowledged}
            @change=${this.onAcknowledgeChange}
          />
          <span>${t("rfBridge.signature.acknowledge")}</span>
        </label>

        ${requiresTyped
            ? html `
              <label class="field">
                <span>${t("rfBridge.signature.typeUpdate")}</span>
                <input .value=${this.typedValue} @input=${this.onTypedValueChange} />
              </label>
            `
            : null}

        <div class="actions">
          <button type="button" @click=${this.cancel}>${t("common.cancel")}</button>
          <button
            type="button"
            class="confirm"
            ?disabled=${!impact.isValid || !this.acknowledged || !typedOk || this.loading}
            @click=${() => this.save(impact)}
          >
            ${t("rfBridge.signature.saveCodes")}
          </button>
        </div>
      </div>
    `;
    }
    computeImpact() {
        const proposedCodes = uniqueSorted(parseCodeList(this.draft));
        const current = new Set(this.sensor?.signature || []);
        const proposed = new Set(proposedCodes);
        const addedCodes = proposedCodes.filter((code) => !current.has(code));
        const removedCodes = (this.sensor?.signature || []).filter((code) => !proposed.has(code));
        const conflicts = this.allSensors
            .filter((sensor) => sensor.sensor_id !== this.sensor?.sensor_id)
            .map((sensor) => {
            const overlap = sensor.signature.filter((code) => proposed.has(code));
            return {
                sensor_id: sensor.sensor_id,
                name: sensor.name,
                exact: overlap.length === sensor.signature.length &&
                    overlap.length === proposedCodes.length,
                overlapping_codes: overlap,
            };
        })
            .filter((item) => item.overlapping_codes.length > 0);
        return {
            proposedCodes,
            addedCodes,
            removedCodes,
            isValid: proposedCodes.length > 0,
            isLargeChange: addedCodes.length + removedCodes.length >= 2,
            conflicts,
        };
    }
    save(impact) {
        this.dispatchEvent(new CustomEvent("save-signature", {
            detail: {
                sensorId: this.sensor.sensor_id,
                signature: impact.proposedCodes,
                impact,
            },
            bubbles: true,
            composed: true,
        }));
    }
    async cancel() {
        if (this.draft !== (this.sensor?.signature || []).join("\n")) {
            const t = this.t || ((key) => key);
            const confirmed = await rubiseConfirm(this, t("rfBridge.signature.discardConfirm"));
            if (!confirmed) {
                return;
            }
        }
        this.dispatchEvent(new CustomEvent("cancel", { bubbles: true, composed: true }));
    }
    onDraftInput(event) {
        this.draft = event.currentTarget.value;
        this.emitDirty();
    }
    onAcknowledgeChange(event) {
        this.acknowledged = event.currentTarget.checked;
    }
    onTypedValueChange(event) {
        this.typedValue = event.currentTarget.value;
    }
    emitDirty() {
        const dirty = this.draft !== (this.sensor?.signature || []).join("\n");
        this.dispatchEvent(new CustomEvent("dirty-change", {
            detail: dirty,
            bubbles: true,
            composed: true,
        }));
    }
};
RfBridgeEditSignatureDialog.styles = css `
    :host {
      position: fixed;
      inset: 0;
      z-index: 31;
      pointer-events: none;
    }
    .scrim {
      position: absolute;
      inset: 0;
      background: var(--rf-overlay);
      pointer-events: auto;
    }
    .dialog {
      position: absolute;
      inset: 50% auto auto 50%;
      transform: translate(-50%, -50%);
      width: min(760px, calc(100vw - 24px));
      max-height: min(90vh, 900px);
      overflow: auto;
      background: var(--rf-surface-strong);
      border: 1px solid var(--rf-border);
      border-radius: 24px;
      padding: 22px;
      box-sizing: border-box;
      display: grid;
      gap: 14px;
      pointer-events: auto;
      box-shadow: var(--rf-shadow);
      color: var(--rf-text);
    }
    h3,
    p {
      margin: 0;
    }
    .section,
    .field {
      display: grid;
      gap: 8px;
      font-size: 13px;
    }
    .checkbox {
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: 10px;
    }
    pre,
    textarea,
    input {
      margin: 0;
      font: inherit;
      border: 1px solid var(--rf-border);
      border-radius: 14px;
      background: var(--rf-field-bg);
      padding: 12px 14px;
      white-space: pre-wrap;
      box-sizing: border-box;
      width: 100%;
      color: var(--rf-text);
    }
    textarea {
      min-height: 140px;
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      resize: vertical;
    }
    .impact {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 12px;
      border: 1px solid var(--rf-border);
      border-radius: 18px;
      padding: 14px;
      background: var(--rf-surface-soft);
    }
    .conflicts {
      grid-column: 1 / -1;
    }
    .conflicts ul {
      margin: 6px 0 0;
      padding-left: 18px;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      flex-wrap: wrap;
    }
    button {
      border: 1px solid var(--rf-border);
      border-radius: 14px;
      padding: 11px 16px;
      background: var(--rf-surface);
      color: var(--rf-text);
      cursor: pointer;
    }
    .confirm {
      background: var(--rf-accent-soft);
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
      color: var(--rf-accent);
    }
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;
RfBridgeEditSignatureDialog.properties = {
  open: { type: Boolean },
  sensor: { attribute: false },
  allSensors: { attribute: false },
  restoreDraft: { attribute: false },
  loading: { type: Boolean },
  draft: { state: true },
  acknowledged: { state: true },
  typedValue: { state: true },
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-edit-signature-dialog", RfBridgeEditSignatureDialog);

export { RfBridgeEditSignatureDialog };

