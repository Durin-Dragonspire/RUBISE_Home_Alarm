import { LitElement, css, html } from "../lit-shim.js?v=5";
class RfBridgeEmptyState extends LitElement {
    constructor() {
        super();
        this.title = "Nothing here yet";
        this.description = "";
    }
    render() {
        return html `
      <div class="empty">
        <h3>${this.title}</h3>
        ${this.description ? html `<p>${this.description}</p>` : null}
        <div class="actions"><slot></slot></div>
      </div>
    `;
    }
};
RfBridgeEmptyState.styles = css `
    .empty {
      border: 1px dashed var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 18px 16px;
      text-align: center;
      color: var(--rf-muted);
      background: var(--rf-surface-soft);
    }
    h3 {
      margin: 0 0 8px;
      color: inherit;
      font-size: 16px;
    }
    p {
      margin: 0;
      line-height: 1.5;
    }
    .actions {
      display: flex;
      justify-content: center;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 14px;
    }
    .actions:empty {
      display: none;
    }
    ::slotted(button) {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 8px 12px;
      font: inherit;
      background: var(--rf-field-bg);
      color: var(--rf-text);
      cursor: pointer;
    }
  `;
RfBridgeEmptyState.properties = {
  title: {},
  description: {}
};

if (!customElements.get("ha-rf-bridge-empty-state")) {
  customElements.define("ha-rf-bridge-empty-state", RfBridgeEmptyState);
}

export { RfBridgeEmptyState };

