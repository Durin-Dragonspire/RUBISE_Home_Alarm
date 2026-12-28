import { LitElement, css, html } from "../lit-shim.js?v=6";
class RfBridgeCodeList extends LitElement {
    constructor() {
        super();
        this.codes = [];
        this.title = "";
        this.copyable = false;
        this.expanded = false;
    }
    render() {
        const t = this.t || ((key) => key);
        const visibleCodes = this.expanded ? this.codes : this.codes.slice(0, 8);
        const hasActions = this.codes.length > 8 || this.copyable;
        return html `
      <div class="wrapper">
        ${this.title || hasActions
            ? html `
              <div class="header">
                ${this.title ? html `<span class="title">${this.title}</span>` : html `<span></span>`}
                <div class="actions">
                  ${this.codes.length > 8
                ? html `
                        <button class="ghost" @click=${this.toggleExpanded}>
                          ${this.expanded ? t("common.showLess") : t("common.showAll", { count: this.codes.length })}
                        </button>
                      `
                : null}
                  ${this.copyable
                ? html `<button class="ghost" @click=${this.copyCodes}>${t("common.copy")}</button>`
                : null}
                </div>
              </div>
            `
            : null}
        ${this.codes.length
            ? html `<div class="codes">
              ${visibleCodes.map((code) => html `<code>${code}</code>`)}
            </div>`
            : html `<div class="empty">${t("common.none")}</div>`}
      </div>
    `;
    }
    toggleExpanded() {
        this.expanded = !this.expanded;
    }
    async copyCodes() {
        await navigator.clipboard.writeText(this.codes.join("\n"));
        const t = this.t || ((key) => key);
        this.dispatchEvent(new CustomEvent("copied", {
            detail: t("rfBridge.codeList.copied", { title: this.title || t("rfBridge.codeList.codes") }),
            bubbles: true,
            composed: true,
        }));
    }
};
RfBridgeCodeList.styles = css `
    .wrapper {
      display: grid;
      gap: 10px;
    }
    .header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 8px;
      align-items: start;
    }
    .title {
      font-size: 12px;
      font-weight: 600;
      color: var(--rf-muted);
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .actions {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .ghost {
      border: 1px solid var(--rf-border);
      background: var(--rf-surface);
      color: var(--rf-text);
      border-radius: 10px;
      padding: 4px 8px;
      cursor: pointer;
      font-size: 12px;
    }
    .codes {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    code {
      border-radius: 10px;
      padding: 4px 8px;
      background: var(--rf-field-bg);
      border: 1px solid var(--rf-border);
      font-size: 12px;
      color: var(--rf-text);
    }
    .empty {
      color: var(--rf-muted);
      font-size: 13px;
    }
    @media (max-width: 720px) {
      .header {
        grid-template-columns: 1fr;
      }
      .actions {
        justify-content: flex-start;
      }
    }
  `;
RfBridgeCodeList.properties = {
  codes: { attribute: false },
  title: {},
  copyable: { type: Boolean },
  expanded: { state: true },
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-code-list", RfBridgeCodeList);

export { RfBridgeCodeList };

