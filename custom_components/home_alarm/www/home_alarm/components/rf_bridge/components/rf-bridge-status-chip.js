import { LitElement, css, html } from "../lit-shim.js?v=7";
class RfBridgeStatusChip extends LitElement {
    constructor() {
        super();
        this.label = "";
        this.tone = "default";
    }
    render() {
        return html `<span class="chip ${this.tone}">${this.label}</span>`;
    }
};
RfBridgeStatusChip.styles = css `
    .chip {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 8px;
      border-radius: 999px;
      border: 1px solid var(--rf-border);
      background: var(--rf-field-bg);
      font-size: 11px;
      font-weight: 600;
      color: var(--rf-text);
    }
    .success {
      color: var(--rf-success);
      background: var(--rf-success-soft);
      border-color: color-mix(in srgb, var(--rf-success) 22%, var(--rf-border) 78%);
    }
    .warning {
      color: var(--rf-warning);
      background: var(--rf-warning-soft);
      border-color: color-mix(in srgb, var(--rf-warning) 22%, var(--rf-border) 78%);
    }
    .danger {
      color: var(--rf-danger);
      background: var(--rf-danger-soft);
      border-color: color-mix(in srgb, var(--rf-danger) 22%, var(--rf-border) 78%);
    }
  `;
RfBridgeStatusChip.properties = {
  label: {},
  tone: {}
};

customElements.define("ha-rf-bridge-status-chip", RfBridgeStatusChip);

export { RfBridgeStatusChip };

