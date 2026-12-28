import { LitElement, css, html } from "../lit-shim.js?v=6";
import "../../form_controls.js?v=11";

class RfBridgeSettingsView extends LitElement {
  // Without these the page draws once and a refused save leaves its switches wrong.
  static properties = {
    config: { attribute: false },
    layoutMode: { attribute: false },
    t: { attribute: false },
  };

  constructor() {
    super();
    this.config = {};
    this.layoutMode = "desktop";
  }

  get rf() {
    return this.config?.rf_bridge || {};
  }

  get settings() {
    return this.rf.settings || {};
  }

  updateSettings(patch) {
    const data = {
      ...patch,
      ...(patch.settings
        ? { settings: { ...this.settings, ...patch.settings } }
        : {}),
    };
    this.dispatchEvent(new CustomEvent("config-update", {
      detail: { section: "rf_bridge_settings", data },
      bubbles: true,
      composed: true,
    }));
  }

  renderToggle(label, description, checked, handler) {
    return html`
      <div class="setting-row">
        <div class="setting-copy">
          <strong>${label}</strong>
          <span>${description}</span>
        </div>
        <ha-switch .checked=${Boolean(checked)} @change=${handler}></ha-switch>
      </div>
    `;
  }

  renderNumber(label, description, value, min, max, step, handler) {
    return html`
      <div class="setting-row number-row">
        <div class="setting-copy">
          <strong>${label}</strong>
          <span>${description}</span>
        </div>
        <rubise-textfield
          type="number"
          min=${String(min)}
          max=${String(max)}
          step=${String(step)}
          .value=${String(value)}
          @change=${handler}
        ></rubise-textfield>
      </div>
    `;
  }

  render() {
    const t = this.t || ((key) => key);
    const rf = this.rf;
    const settings = this.settings;
    return html`
      <div class=${`settings-view ${this.layoutMode}`}>
        <section class="section intro">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.settings.title")}</h2>
              <p>${t("rfBridge.settings.description")}</p>
            </div>
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.settings.runtime.title")}</h2>
              <p>${t("rfBridge.settings.runtime.description")}</p>
            </div>
          </div>
          <div class="rows">
            ${this.renderToggle(
              t("system.integratedRfBridgeEnabled"),
              t("system.integratedRfBridgeEnabledHelp"),
              rf.enabled,
              (event) => this.updateSettings({ enabled: event.target.checked })
            )}
            ${this.renderToggle(
              t("system.emitCompatRfBridgeEvents"),
              t("system.emitCompatRfBridgeEventsHelp"),
              rf.emit_compat_events,
              (event) => this.updateSettings({ emit_compat_events: event.target.checked })
            )}
            ${this.renderToggle(
              t("rfBridge.settings.exposeBinarySensors.label"),
              t("rfBridge.settings.exposeBinarySensors.description"),
              rf.create_binary_sensors,
              (event) => this.updateSettings({ create_binary_sensors: event.target.checked })
            )}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.settings.pairing.title")}</h2>
              <p>${t("rfBridge.settings.pairing.description")}</p>
            </div>
          </div>
          <div class="rows">
            ${this.renderNumber(
              t("system.pairingWindowSeconds"),
              t("system.pairingWindowSecondsHelp"),
              settings.pairing_window_seconds ?? 30,
              10,
              180,
              1,
              (event) => this.updateSettings({ settings: { pairing_window_seconds: Number(event.target.value || 30) } })
            )}
            ${this.renderToggle(
              t("system.pairingSafetyEnabled"),
              t("system.pairingSafetyEnabledHelp"),
              settings.pairing_safety_window_enabled ?? true,
              (event) => this.updateSettings({ settings: { pairing_safety_window_enabled: event.target.checked } })
            )}
            ${this.renderNumber(
              t("system.pairingSafetySeconds"),
              t("system.pairingSafetySecondsHelp"),
              settings.pairing_safety_window_sec ?? 4,
              0,
              60,
              0.5,
              (event) => this.updateSettings({ settings: { pairing_safety_window_sec: Number(event.target.value || 0) } })
            )}
            ${this.renderNumber(
              t("system.maxStoredBursts"),
              t("system.maxStoredBurstsHelp"),
              Math.min(200, settings.max_stored_bursts ?? 200),
              10,
              200,
              1,
              (event) => this.updateSettings({ settings: { max_stored_bursts: Number(event.target.value || 200) } })
            )}
          </div>
        </section>

        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.settings.status.title")}</h2>
              <p>${t("rfBridge.settings.status.description")}</p>
            </div>
          </div>
          <div class="status-grid">
            ${this.statusItem(t("system.integratedRuntime"), rf.integrated_runtime_active ? t("common.active") : t("common.inactive"))}
            ${this.statusItem(t("system.pairedRfSensors"), rf.paired_sensor_count ?? 0)}
            ${this.statusItem(t("system.storedBursts"), rf.stored_burst_count ?? 0)}
          </div>
        </section>
      </div>
    `;
  }

  statusItem(label, value) {
    return html`<div class="status-item"><span>${label}</span><strong>${value}</strong></div>`;
  }
}

RfBridgeSettingsView.styles = css`
  :host { display: block; color: var(--rf-text); }
  .settings-view { display: grid; gap: var(--rf-section-gap); }
  .section { border: 1px solid var(--rf-border); border-radius: var(--rf-radius-lg, 8px); background: var(--rf-surface); overflow: hidden; }
  .section-header { padding: 14px 16px; border-bottom: 1px solid var(--rf-border); }
  .intro .section-header { border-bottom: 0; }
  h2 { margin: 0; font-size: 17px; letter-spacing: 0; }
  p { margin: 4px 0 0; color: var(--rf-muted); font-size: 13px; line-height: 1.45; }
  .rows { display: grid; }
  .setting-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; align-items: center; gap: 18px; min-height: 54px; padding: 11px 16px; border-bottom: 1px solid var(--rf-border); box-sizing: border-box; }
  .setting-row:last-child { border-bottom: 0; }
  .setting-copy { display: grid; gap: 3px; min-width: 0; }
  .setting-copy strong { font-size: 14px; }
  .setting-copy span { color: var(--rf-muted); font-size: 12px; line-height: 1.4; }
  rubise-textfield { width: min(260px, 34vw); }
  .status-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
  .status-item { display: grid; gap: 4px; padding: 14px 16px; border-inline-end: 1px solid var(--rf-border); }
  .status-item:last-child { border-inline-end: 0; }
  .status-item span { color: var(--rf-muted); font-size: 12px; }
  .status-item strong { font-size: 16px; overflow-wrap: anywhere; }
  .settings-view.mobile .setting-row { grid-template-columns: minmax(0, 1fr); align-items: stretch; }
  .settings-view.mobile rubise-textfield { width: 100%; }
  .settings-view.mobile .status-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .settings-view.mobile .status-item:nth-child(2) { border-inline-end: 0; }
  .settings-view.mobile .status-item:nth-child(-n + 2) { border-bottom: 1px solid var(--rf-border); }
`;

customElements.define("ha-rf-bridge-settings-view", RfBridgeSettingsView);
