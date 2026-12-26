import { LitElement, css, html } from "../lit-shim.js?v=5";
import "../components/rf-bridge-import-preview-table.js?v=7";
class RfBridgeImportExportView extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.importValidation = null;
        this.previewRows = [];
        this.importStaged = false;
        this.loadingValidate = false;
        this.loadingApply = false;
        this.importStrategy = "add_safe";
    }
    render() {
        const t = this.t || ((key) => key);
        return html `
      <div class=${`layout ${this.layoutMode}`}>
        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.importExport.backup.title")}</h2>
              <p class="section-copy">${t("rfBridge.importExport.backup.description")}</p>
            </div>
          </div>
          <div class="section-body">
            <div class="actions">
              <button @click=${this.exportSensors}>${t("rfBridge.importExport.exportSensors")}</button>
              <button @click=${this.downloadDiagnostics}>${t("rfBridge.importExport.downloadDiagnostics")}</button>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.importExport.restore.title")}</h2>
              <p class="section-copy">${t("rfBridge.importExport.restore.description")}</p>
            </div>
          </div>
          <div class="section-body">
            <label class="file-field">
              <span>${t("rfBridge.importExport.chooseJson")}</span>
              <input type="file" accept="application/json" @change=${this.onFileChange} />
            </label>
            <div class="actions">
              <button ?disabled=${!this.importStaged || this.loadingValidate} @click=${this.validate}>
                ${t("rfBridge.importExport.validateImport")}
              </button>
            </div>
            ${!this.importValidation
            ? html `<div class="inline-empty">${t("rfBridge.importExport.noPreview")}</div>`
            : null}
          </div>
        </section>

        ${this.importValidation
            ? html `<section class="section preview-section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.importExport.previewTitle")}</h2>
              <p class="section-copy">${t("rfBridge.importExport.previewDescription")}</p>
            </div>
          </div>
          <div class="section-body">
                <div class="summary">
                  <div>${t("rfBridge.importExport.safe")}: ${this.importValidation.summary?.safe || 0}</div>
                  <div>${t("rfBridge.importExport.duplicates")}: ${this.importValidation.summary?.duplicates || 0}</div>
                  <div>${t("rfBridge.importExport.conflicts")}: ${this.importValidation.summary?.conflicts || 0}</div>
                </div>
                <ha-rf-bridge-import-preview-table
                  .layoutMode=${this.layoutMode}
                  .rows=${this.previewRows}
                  .t=${t}
                ></ha-rf-bridge-import-preview-table>
                <div class=${`strategy ${this.layoutMode}`}>
                  <label><input type="radio" name="strategy" value="add_safe" ?checked=${this.importStrategy === "add_safe"} @change=${this.onStrategyChange} /> ${t("rfBridge.importExport.addSafe")}</label>
                  <label><input type="radio" name="strategy" value="replace_conflicts" ?checked=${this.importStrategy === "replace_conflicts"} @change=${this.onStrategyChange} /> ${t("rfBridge.importExport.replaceConflicts")}</label>
                  <label><input type="radio" name="strategy" value="full_replace" ?checked=${this.importStrategy === "full_replace"} @change=${this.onStrategyChange} /> ${t("rfBridge.importExport.fullReplace")}</label>
                </div>
                ${this.importStrategy === "full_replace"
                ? html `<div class="danger-banner">
                      ${t("rfBridge.importExport.fullReplaceWarning")}
                    </div>`
                : null}
                <div class="actions">
                  <button ?disabled=${this.loadingApply} class="primary" @click=${this.apply}>
                    ${t("rfBridge.importExport.applyImport")}
                  </button>
                </div>
          </div>
        </section>`
            : null}
      </div>
    `;
    }
    onFileChange(event) {
        const input = event.currentTarget;
        const file = input.files?.[0] || null;
        this.dispatchEvent(new CustomEvent("import-file-selected", {
            detail: file,
            bubbles: true,
            composed: true,
        }));
    }
    onStrategyChange(event) {
        this.dispatchEvent(new CustomEvent("import-strategy-changed", {
            detail: event.currentTarget.value,
            bubbles: true,
            composed: true,
        }));
    }
    validate() {
        this.dispatchEvent(new CustomEvent("validate-import", { bubbles: true, composed: true }));
    }
    apply() {
        this.dispatchEvent(new CustomEvent("apply-import", { bubbles: true, composed: true }));
    }
    exportSensors() {
        this.dispatchEvent(new CustomEvent("export-sensors", { bubbles: true, composed: true }));
    }
    downloadDiagnostics() {
        this.dispatchEvent(new CustomEvent("download-diagnostics", { bubbles: true, composed: true }));
    }
};
RfBridgeImportExportView.styles = css `
    .layout {
      display: grid;
      gap: var(--rf-section-gap);
    }
    .layout.desktop,
    .layout.tablet {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: start;
    }
    .preview-section {
      grid-column: 1 / -1;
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
    p {
      margin: 0;
    }
    .section-copy,
    .file-field span {
      color: var(--rf-muted);
      font-size: 13px;
    }
    .actions,
    .strategy {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      align-items: center;
    }
    .layout.mobile .actions,
    .strategy.mobile {
      display: grid;
      grid-template-columns: 1fr;
    }
    .layout.mobile .actions button,
    .strategy.mobile label {
      width: 100%;
    }
    .summary {
      display: flex;
      gap: 16px;
      flex-wrap: wrap;
      font-weight: 600;
      color: var(--rf-text);
    }
    .inline-empty {
      border: 1px dashed var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 10px 12px;
      color: var(--rf-muted);
      background: var(--rf-surface-soft);
      font-size: 13px;
    }
    .layout.mobile .summary {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
    }
    .file-field {
      display: grid;
      gap: 8px;
    }
    .file-field input {
      color: var(--rf-muted);
    }
    .strategy label {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 12px;
      border-radius: var(--rf-radius, 8px);
      border: 1px solid var(--rf-border);
      background: var(--rf-surface-soft);
    }
    .strategy input {
      accent-color: var(--rf-accent);
    }
    .danger-banner {
      border-radius: var(--rf-radius, 8px);
      padding: 12px 14px;
      border: 1px solid color-mix(in srgb, var(--rf-danger) 24%, var(--rf-border) 76%);
      background: var(--rf-danger-soft);
      color: var(--rf-danger);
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
    .primary {
      background: var(--rf-accent-soft);
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
      color: var(--rf-accent);
    }
  `;
RfBridgeImportExportView.properties = {
  layoutMode: {},
  importValidation: { attribute: false },
  previewRows: { attribute: false },
  importStaged: { type: Boolean },
  loadingValidate: { type: Boolean },
  loadingApply: { type: Boolean },
  importStrategy: {},
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-import-export-view", RfBridgeImportExportView);

export { RfBridgeImportExportView };

