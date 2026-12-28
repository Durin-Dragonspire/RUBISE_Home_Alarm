import { LitElement, css, html } from "../lit-shim.js?v=6";
import { translatedLabel } from "../utils/formatters.js?v=10";
import "./rf-bridge-status-chip.js?v=7";
import "./rf-bridge-warning-chip.js?v=7";
class RfBridgeSensorRow extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.warnings = [];
        this.active = false;
        this.selected = false;
    }
    render() {
        const t = this.t || ((key) => key);
        const typeKey = this.sensor.effective_type || this.sensor.type || "unknown";
        const typeLabel = t(`sensorTypes.${typeKey}`);
        const zoneLabel = this.sensor.managed_zone_label || "";
        const statusLabel = this.sensor.current_mode_status_label || "";
        const showOverride = this.sensor.user_type &&
            this.sensor.user_type !== "unknown" &&
            this.sensor.user_type !== this.sensor.effective_type;
        return html `
      <button
        class=${`row ${this.layoutMode} ${this.selected ? "selected" : ""}`}
        @click=${this.open}
      >
        <span class=${this.active ? "dot active" : "dot"}></span>
        <div class="main">
          <div class="top">
            <div class="name-block">
              <span class="name">${this.sensor.name}</span>
            </div>
            <div class="chips">
              <ha-rf-bridge-status-chip .label=${typeLabel} tone="default"></ha-rf-bridge-status-chip>
              ${showOverride
            ? html `<ha-rf-bridge-warning-chip
                    .label=${translatedLabel(t, "rfBridge.warningFilters.override")}
                    severity="info"
                    title=${t("rfBridge.detail.userTypeOverride")}
                  ></ha-rf-bridge-warning-chip>`
            : null}
              ${this.sensor.last_state
            ? html `<ha-rf-bridge-status-chip
                    .label=${this.sensor.last_state}
                    .tone=${this.sensor.last_state === "open" ? "success" : "warning"}
                  ></ha-rf-bridge-status-chip>`
            : null}
            </div>
          </div>
          <div class="meta">
            ${this.sensor.sensor_id}${zoneLabel ? html `<span class="sep">·</span><span>${zoneLabel}</span>` : null}
          </div>
          ${statusLabel
            ? html `
                <div class=${this.sensor.current_mode_status === "blocked" ? "context blocked" : "context"}>
                  ${statusLabel}
                </div>
              `
            : null}
          ${this.warnings.length
            ? html `
                <div class="warnings">
                  ${this.warnings.map((warning) => html `
                      <ha-rf-bridge-warning-chip
                        .label=${this.warningLabel(warning, t)}
                        .severity=${warning.severity}
                        title=${this.getWarningTitle(warning)}
                      ></ha-rf-bridge-warning-chip>
                    `)}
                </div>
              `
            : null}
        </div>
        <span class="chevron">›</span>
      </button>
    `;
    }
    open() {
        this.dispatchEvent(new CustomEvent("open-sensor", {
            detail: this.sensor.sensor_id,
            bubbles: true,
            composed: true,
        }));
    }
    getWarningTitle(warning) {
        const t = this.t || ((key) => key);
        if (warning.key === "override") {
            return t("rfBridge.detail.userTypeOverride");
        }
        if (warning.key === "anomaly") {
            return translatedLabel(t, "rfBridge.warningFilters.anomaly");
        }
        return this.warningLabel(warning, t);
    }
    warningLabel(warning, t) {
        return translatedLabel(t, `rfBridge.warningFilters.${warning.key}`, warning.label);
    }
};
RfBridgeSensorRow.styles = css `
    .row {
      width: 100%;
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: 12px;
      align-items: start;
      text-align: left;
      border: 1px solid var(--rf-border);
      background: var(--rf-surface);
      border-radius: var(--rf-radius, 8px);
      padding: 9px 10px;
      cursor: pointer;
      color: var(--rf-text);
      transition: border-color 150ms ease, background 150ms ease;
    }
    .row:hover {
      border-color: var(--rf-border-strong);
      background: var(--rf-field-bg);
    }
    .row.selected {
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
      background: var(--rf-selection);
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 999px;
      background: color-mix(in srgb, var(--rf-border) 85%, transparent);
      margin-top: 6px;
    }
    .dot.active {
      background: var(--rf-success);
    }
    .main {
      display: grid;
      gap: 6px;
      min-width: 0;
    }
    .top {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 8px 12px;
      align-items: start;
    }
    .name-block {
      min-width: 0;
    }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      justify-content: flex-end;
    }
    .name {
      font-size: 14px;
      font-weight: 600;
      min-width: 0;
      white-space: normal;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      line-height: 1.35;
    }
    .meta {
      color: var(--rf-muted);
      font-size: 12px;
      line-height: 1.4;
      word-break: break-word;
    }
    .sep {
      margin: 0 6px;
    }
    .context {
      color: var(--rf-muted);
      font-size: 12px;
      line-height: 1.45;
    }
    .context.blocked {
      color: var(--rf-warning);
    }
    .warnings {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .chevron {
      color: var(--rf-muted);
      font-size: 18px;
      line-height: 1;
    }
    .row.tablet .top,
    .row.mobile .top {
      grid-template-columns: 1fr;
    }
    .row.tablet .chips,
    .row.mobile .chips {
      justify-content: flex-start;
    }
    .row.mobile {
      grid-template-columns: auto minmax(0, 1fr);
      padding: 10px;
    }
    .row.mobile .chevron {
      display: none;
    }
  `;
RfBridgeSensorRow.properties = {
  layoutMode: {},
  sensor: { attribute: false },
  warnings: { attribute: false },
  active: { type: Boolean },
  selected: { type: Boolean },
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-sensor-row", RfBridgeSensorRow);

export { RfBridgeSensorRow };

