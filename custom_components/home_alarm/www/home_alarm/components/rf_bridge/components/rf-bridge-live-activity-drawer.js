import { LitElement, css, html } from "../lit-shim.js?v=6";
import { formatRelativeActivity } from "../utils/formatters.js?v=10";
import "./rf-bridge-empty-state.js?v=8";
class RfBridgeLiveActivityDrawer extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.open = false;
        this.sensors = [];
        this.activity = {};
        this.now = 0;
    }
    render() {
        if (!this.open) {
            return null;
        }
        const t = this.t || ((key) => key);
        const liveSensors = this.liveSensors();
        return html `
      <div class="scrim" @click=${this.close}></div>
      <aside
        class=${`drawer ${this.layoutMode}`}
        role="dialog"
        aria-modal="true"
        aria-label=${t("rfBridge.live.title")}
      >
        <header class="drawer-header">
          <div>
            <h3>${t("rfBridge.live.title")}</h3>
            <p>${t("rfBridge.live.description")}</p>
          </div>
          <div class="actions">
            <button @click=${this.refresh}>${t("common.refresh")}</button>
            <button class="close" @click=${this.close}>${t("common.close")}</button>
          </div>
        </header>

        <div class="drawer-body">
          ${liveSensors.length
            ? html `
                <div class="list">
                  ${liveSensors.map(({ sensor, ts }) => html `
                      <button class="row" @click=${() => this.openSensor(sensor.sensor_id)}>
                        <span class="left">
                          <span class="dot"></span>
                          <span class="name">${sensor.name}</span>
                        </span>
                        <span class="meta">
                          ${t(`sensorTypes.${sensor.effective_type || sensor.type || "unknown"}`)} ·
                          ${formatRelativeActivity(this.now, ts, t)}
                        </span>
                      </button>
                    `)}
                </div>
              `
            : html `
                <ha-rf-bridge-empty-state
                  title=${t("rfBridge.live.emptyTitle")}
                  description=${t("rfBridge.live.emptyDescription")}
                ></ha-rf-bridge-empty-state>
              `}
        </div>
      </aside>
    `;
    }
    liveSensors() {
        return this.sensors
            .map((sensor) => ({
            sensor,
            ts: this.activity[sensor.sensor_id] || 0,
        }))
            .filter((entry) => entry.ts > 0)
            .sort((left, right) => right.ts - left.ts)
            .slice(0, 20);
    }
    close() {
        this.dispatchEvent(new CustomEvent("close", { bubbles: true, composed: true }));
    }
    refresh() {
        this.dispatchEvent(new CustomEvent("refresh-live-activity", { bubbles: true, composed: true }));
    }
    openSensor(sensorId) {
        this.dispatchEvent(new CustomEvent("open-sensor", {
            detail: sensorId,
            bubbles: true,
            composed: true,
        }));
    }
};
RfBridgeLiveActivityDrawer.styles = css `
    :host {
      position: fixed;
      inset: 0;
      z-index: 25;
      pointer-events: none;
    }
    .scrim {
      position: absolute;
      inset: 0;
      background: var(--rf-overlay);
      pointer-events: auto;
    }
    .drawer {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: min(520px, calc(100vw - 18px));
      display: grid;
      grid-template-rows: auto 1fr;
      background: var(--rf-surface-strong);
      border-left: 1px solid var(--rf-border);
      box-shadow: var(--rf-shadow);
      pointer-events: auto;
      color: var(--rf-text);
    }
    .drawer.tablet {
      width: min(480px, calc(100vw - 18px));
    }
    .drawer.mobile {
      width: 100%;
    }
    .drawer-header {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      align-items: start;
      padding: 20px 22px;
      border-bottom: 1px solid var(--rf-border);
    }
    .drawer-body {
      overflow: auto;
      padding: 18px;
    }
    h3,
    p {
      margin: 0;
    }
    p {
      margin-top: 6px;
      color: var(--rf-muted);
      font-size: 14px;
    }
    .actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    button {
      border: 1px solid var(--rf-border);
      border-radius: 12px;
      padding: 10px 14px;
      background: var(--rf-field-bg);
      color: var(--rf-text);
      cursor: pointer;
      font: inherit;
    }
    button:hover {
      border-color: var(--rf-border-strong);
      background: var(--rf-surface);
    }
    .close {
      background: var(--rf-accent-soft);
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
      color: var(--rf-accent);
    }
    .list {
      display: grid;
      gap: 10px;
    }
    .row {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      text-align: left;
      border-radius: 14px;
      padding: 12px 14px;
      background: var(--rf-surface);
    }
    .left {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 999px;
      background: var(--rf-success);
      flex: 0 0 auto;
    }
    .name {
      font-weight: 600;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .meta {
      color: var(--rf-muted);
      font-size: 12px;
      white-space: nowrap;
    }
    .drawer.mobile .drawer-header {
      grid-template-columns: 1fr;
    }
    @media (max-width: 720px) {
      .drawer-header {
        grid-template-columns: 1fr;
      }
      .row {
        align-items: start;
        flex-direction: column;
      }
      .meta {
        white-space: normal;
      }
    }
  `;
RfBridgeLiveActivityDrawer.properties = {
  layoutMode: {},
  open: { type: Boolean },
  sensors: { attribute: false },
  activity: { attribute: false },
  now: { type: Number },
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-live-activity-drawer", RfBridgeLiveActivityDrawer);

export { RfBridgeLiveActivityDrawer };

