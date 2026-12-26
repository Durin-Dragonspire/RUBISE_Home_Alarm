import { LitElement, css, html } from "../lit-shim.js?v=5";
class RfBridgeImportPreviewTable extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.rows = [];
    }
    render() {
        if (!this.rows.length) {
            return null;
        }
        const t = this.t || ((key) => key);
        if (this.layoutMode === "mobile") {
            return html `
        <div class="card-list">
          ${this.rows.map((row) => html `
              <article class="preview-card">
                <div class="card-title">${row.name}</div>
                <div class="card-meta">${row.sensor_id}</div>
                <div class="card-row">
                  <strong>${t("rfBridge.importExport.table.type")}</strong>
                  <span>${row.type}</span>
                </div>
                <div class="card-row">
                  <strong>${t("rfBridge.importExport.table.action")}</strong>
                  <span class="badge ${row.action}">${row.action}</span>
                </div>
                <div class="card-row">
                  <strong>${t("rfBridge.importExport.table.reason")}</strong>
                  <span>${row.reason}</span>
                </div>
              </article>
            `)}
        </div>
      `;
        }
        return html `
      <table>
        <thead>
          <tr>
            <th>${t("rfBridge.importExport.table.nameId")}</th>
            <th>${t("rfBridge.importExport.table.type")}</th>
            <th>${t("rfBridge.importExport.table.action")}</th>
            <th>${t("rfBridge.importExport.table.reason")}</th>
          </tr>
        </thead>
        <tbody>
          ${this.rows.map((row) => html `
              <tr>
                <td>
                  <div class="name">${row.name}</div>
                  <div class="meta">${row.sensor_id}</div>
                </td>
                <td>${row.type}</td>
                <td><span class="badge ${row.action}">${row.action}</span></td>
                <td>${row.reason}</td>
              </tr>
            `)}
        </tbody>
      </table>
    `;
    }
};
RfBridgeImportPreviewTable.styles = css `
    :host {
      display: block;
      overflow: auto;
      border: 1px solid var(--rf-border);
      border-radius: 18px;
      background: var(--rf-surface-soft);
    }
    .card-list {
      display: grid;
      gap: 12px;
      padding: 12px;
    }
    .preview-card {
      display: grid;
      gap: 10px;
      padding: 14px;
      border: 1px solid var(--rf-border);
      border-radius: 14px;
      background: var(--rf-surface);
    }
    .card-title {
      font-weight: 600;
      color: var(--rf-text);
    }
    .card-meta {
      color: var(--rf-muted);
      font-size: 12px;
      word-break: break-word;
    }
    .card-row {
      display: grid;
      gap: 4px;
      color: var(--rf-text);
      font-size: 13px;
    }
    .card-row strong {
      color: var(--rf-muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    th,
    td {
      border-top: 1px solid var(--rf-border);
      padding: 12px 10px;
      text-align: left;
      vertical-align: top;
    }
    th {
      color: var(--rf-muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      background: var(--rf-surface);
    }
    .name {
      font-weight: 600;
    }
    .meta {
      color: var(--rf-muted);
      font-size: 12px;
    }
    .badge {
      display: inline-flex;
      padding: 4px 8px;
      border-radius: 999px;
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
    }
    .add {
      background: var(--rf-success-soft);
      color: var(--rf-success);
    }
    .replace {
      background: var(--rf-warning-soft);
      color: var(--rf-warning);
    }
    .skip {
      background: var(--rf-field-bg);
      color: var(--rf-muted);
    }
  `;
RfBridgeImportPreviewTable.properties = {
  layoutMode: {},
  rows: { attribute: false },
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-import-preview-table", RfBridgeImportPreviewTable);

export { RfBridgeImportPreviewTable };

