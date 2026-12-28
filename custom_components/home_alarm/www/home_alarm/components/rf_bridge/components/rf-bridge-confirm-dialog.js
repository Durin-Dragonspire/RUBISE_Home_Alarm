import { LitElement, css, html } from "../lit-shim.js?v=6";
import { ModalFocusController } from "../../modal_focus_controller.js?v=1";
class RfBridgeConfirmDialog extends LitElement {
    constructor() {
        super();
        this.open = false;
        this.payload = null;
        this.acknowledged = false;
        this.typedValue = "";
        this._modalFocus = new ModalFocusController(this, () => this.cancel());
    }
    updated(changed) {
        if (changed.has("open") && this.open) {
            this.acknowledged = false;
            this.typedValue = "";
            this._modalFocus.activate(this.payload?.typedConfirmText ? ".typed-confirm" : ".cancel");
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
        if (!this.open || !this.payload) {
            return null;
        }
        const t = this.t || ((key) => key);
        const needsAck = Boolean(this.payload.acknowledgeLabel);
        const needsTyped = Boolean(this.payload.typedConfirmText);
        const typedMatches = !needsTyped || this.typedValue === this.payload.typedConfirmText;
        const canConfirm = (!needsAck || this.acknowledged) && typedMatches;
        return html `
      <div class="scrim" @click=${this.cancel}></div>
      <div class="dialog ${this.payload.severity || "default"}" role="dialog" aria-modal="true" aria-labelledby="rf-confirm-title">
        <h3 id="rf-confirm-title">${this.payload.title}</h3>
        <p>${this.payload.message}</p>
        ${this.payload.details?.length
            ? html `<ul>
              ${this.payload.details.map((item) => html `<li>${item}</li>`)}
            </ul>`
            : null}
        ${needsAck
            ? html `
              <label class="field checkbox">
                <input
                  type="checkbox"
                  .checked=${this.acknowledged}
                  @change=${this.onAcknowledgeChange}
                />
                <span>${this.payload.acknowledgeLabel}</span>
              </label>
            `
            : null}
        ${needsTyped
            ? html `
              <label class="field">
                <span>${t("rfBridge.confirm.typeToContinue", { value: this.payload.typedConfirmText })}</span>
                <input class="typed-confirm" .value=${this.typedValue} @input=${this.onTypedValueChange} />
              </label>
            `
            : null}
        <div class="actions">
          <button type="button" class="cancel" @click=${this.cancel}>${this.payload.cancelLabel || t("common.cancel")}</button>
          <button type="button" ?disabled=${!canConfirm} class="confirm" @click=${this.confirm}>
            ${this.payload.confirmLabel || t("common.confirm")}
          </button>
        </div>
      </div>
    `;
    }
    cancel() {
        this.dispatchEvent(new CustomEvent("cancel", { bubbles: true, composed: true }));
    }
    confirm() {
        const result = {
            acknowledged: this.acknowledged,
            typedValue: this.typedValue,
        };
        this.dispatchEvent(new CustomEvent("confirm", {
            detail: result,
            bubbles: true,
            composed: true,
        }));
    }
    onAcknowledgeChange(event) {
        this.acknowledged = event.currentTarget.checked;
    }
    onTypedValueChange(event) {
        this.typedValue = event.currentTarget.value;
    }
};
RfBridgeConfirmDialog.styles = css `
    :host {
      position: fixed;
      inset: 0;
      z-index: 30;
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
      width: min(520px, calc(100vw - 24px));
      background: var(--rf-surface-strong);
      border: 1px solid var(--rf-border);
      border-radius: 24px;
      padding: 22px;
      box-sizing: border-box;
      pointer-events: auto;
      display: grid;
      gap: 12px;
      box-shadow: var(--rf-shadow);
      color: var(--rf-text);
    }
    .dialog.sensitive {
      border-color: color-mix(in srgb, var(--rf-warning) 24%, var(--rf-border) 76%);
    }
    .dialog.danger {
      border-color: color-mix(in srgb, var(--rf-danger) 24%, var(--rf-border) 76%);
    }
    h3,
    p,
    ul {
      margin: 0;
    }
    ul {
      padding-left: 18px;
      color: var(--rf-muted);
    }
    .field {
      display: grid;
      gap: 6px;
      font-size: 13px;
    }
    .checkbox {
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: 10px;
    }
    input {
      border: 1px solid var(--rf-border);
      border-radius: 14px;
      padding: 12px 14px;
      font: inherit;
      background: var(--rf-field-bg);
      color: var(--rf-text);
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: 10px;
      flex-wrap: wrap;
    }
    button {
      border-radius: 14px;
      padding: 11px 16px;
      border: 1px solid var(--rf-border);
      background: var(--rf-surface);
      color: var(--rf-text);
      cursor: pointer;
    }
    .confirm {
      background: var(--rf-accent-soft);
      color: var(--rf-accent);
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
    }
    .danger .confirm {
      background: var(--rf-danger-soft);
      color: var(--rf-danger);
      border-color: color-mix(in srgb, var(--rf-danger) 24%, var(--rf-border) 76%);
    }
    button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  `;
RfBridgeConfirmDialog.properties = {
  open: { type: Boolean },
  payload: { attribute: false },
  t: { attribute: false },
  acknowledged: { state: true },
  typedValue: { state: true }
};

customElements.define("ha-rf-bridge-confirm-dialog", RfBridgeConfirmDialog);

export { RfBridgeConfirmDialog };

