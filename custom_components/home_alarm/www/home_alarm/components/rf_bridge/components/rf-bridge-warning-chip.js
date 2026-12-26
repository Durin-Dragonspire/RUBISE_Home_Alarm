import { LitElement, css, html } from "../lit-shim.js?v=5";
class RfBridgeWarningChip extends LitElement {
    constructor() {
        super();
        this.label = "";
        this.severity = "info";
    }
    render() {
        return html `<span class="chip ${this.severity}">${this.label}</span>`;
    }
};
RfBridgeWarningChip.styles = css `
    .chip {
      display: inline-flex;
      align-items: center;
      padding: 3px 8px;
      border-radius: 999px;
      font-size: 10px;
      font-weight: 600;
      border: 1px solid var(--rf-border);
    }
    .info {
      background: var(--rf-accent-soft);
      border-color: color-mix(in srgb, var(--rf-accent) 22%, var(--rf-border) 78%);
      color: var(--rf-accent);
    }
    .warning {
      background: var(--rf-warning-soft);
      border-color: color-mix(in srgb, var(--rf-warning) 22%, var(--rf-border) 78%);
      color: var(--rf-warning);
    }
    .danger {
      background: var(--rf-danger-soft);
      border-color: color-mix(in srgb, var(--rf-danger) 22%, var(--rf-border) 78%);
      color: var(--rf-danger);
    }
  `;
RfBridgeWarningChip.properties = {
  label: {},
  severity: {}
};

customElements.define("ha-rf-bridge-warning-chip", RfBridgeWarningChip);

export { RfBridgeWarningChip };

