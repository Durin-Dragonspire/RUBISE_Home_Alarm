export {};

import "./rubise_button.js?v=4";
import { getLit } from "../utils.js?v=33";
import { rubiseStyles } from "./ui_theme.js?v=6";

const { LitElement, html, css } = getLit();

class HomeAlarmESPHomeHelp extends LitElement {
  static properties = {
    hass: { attribute: false },
    t: { attribute: false },
    _reference: { state: true },
    _loading: { state: true },
    _error: { state: true },
    _role: { state: true },
    _direction: { state: true },
    _copyStatus: { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; min-width: 0; color: var(--rubise-text); font: var(--rubise-font-body); }
    * { box-sizing: border-box; }
    ha-card { overflow: hidden; border-radius: var(--rubise-radius-lg); background: var(--rubise-surface); }
    .head, .section, .service-tools, .loading, .error { padding: var(--rubise-space-4) var(--rubise-space-5); }
    .head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--rubise-space-4);
      border-bottom: 1px solid var(--rubise-border);
    }
    .head > div:first-child { min-width: 0; }
    h2, h3, h4, p { margin-top: 0; }
    h2 { margin-bottom: 4px; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    h3 { margin-bottom: 4px; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    h4 { margin-bottom: 4px; font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    p, li { line-height: 1.55; color: var(--rubise-text); }
    p:last-child { margin-bottom: 0; }
    .muted { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .head .muted { margin: 0; }
    .head-actions, .choice-row, .service-actions {
      display: flex;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
      align-items: center;
    }
    .service-actions { margin-top: var(--rubise-space-3); }
    .section { border-bottom: 1px solid var(--rubise-border); }
    .section:last-child { border-bottom: 0; }
    .loading { display: grid; place-items: center; min-height: 120px; }
    .error { display: grid; gap: var(--rubise-space-3); justify-items: start; }
    details {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      margin: var(--rubise-space-2) 0;
      min-width: 0;
      overflow: hidden;
      background: var(--rubise-surface);
      transition: border-color var(--rubise-transition);
    }
    details[open] { border-color: color-mix(in srgb, var(--rubise-accent) 30%, var(--rubise-border)); }
    summary {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-3);
      cursor: pointer;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      list-style: none;
      transition: background var(--rubise-transition);
    }
    summary:hover { background: var(--rubise-surface-inset); }
    summary:focus-visible { outline: none; box-shadow: inset var(--rubise-focus-ring); }
    summary::-webkit-details-marker { display: none; }
    summary::before {
      content: "";
      flex: 0 0 auto;
      width: 8px;
      height: 8px;
      margin: 0 4px 0 2px;
      border-right: 2px solid var(--rubise-accent);
      border-bottom: 2px solid var(--rubise-accent);
      transform: rotate(-45deg);
      transition: transform var(--rubise-transition);
    }
    details[open] > summary::before { transform: rotate(45deg); }
    summary .service-title { flex: 1; min-width: 0; }
    .details-body { padding: 0 var(--rubise-space-4) var(--rubise-space-4) 34px; min-width: 0; }
    .details-body > p:first-child { margin-top: 0; }
    .role-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: var(--rubise-space-3);
    }
    .role {
      border: 1px solid var(--rubise-border-soft);
      border-left: 3px solid var(--rubise-accent);
      border-radius: var(--rubise-radius-sm);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      background: var(--rubise-surface-inset);
      min-width: 0;
    }
    .role p { margin: 0; }
    .choice {
      display: inline-flex;
      align-items: center;
      min-height: 32px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-pill);
      padding: 5px 12px;
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      cursor: pointer;
      transition: border-color var(--rubise-transition), background var(--rubise-transition), color var(--rubise-transition);
    }
    .choice:hover { border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border)); }
    .choice:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .choice.active {
      border-color: color-mix(in srgb, var(--rubise-accent) 55%, var(--rubise-border));
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }
    .service-list { display: grid; gap: var(--rubise-space-2); }
    .service-list details { margin: 0; }
    .service-title {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: var(--rubise-space-3);
      flex-wrap: wrap;
    }
    code, pre {
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace);
    }
    code { overflow-wrap: anywhere; font-size: 12.5px; color: var(--rubise-text); }
    pre {
      margin: var(--rubise-space-3) 0 0;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      max-width: 100%;
      overflow-x: auto;
      font-size: 12.5px;
      line-height: 1.55;
    }
    .field-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
      gap: var(--rubise-space-2);
      margin: var(--rubise-space-3) 0;
    }
    .field {
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      min-width: 0;
      display: grid;
      gap: 3px;
    }
    .field br { display: none; }
    .badge {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      min-height: 22px;
      border-radius: var(--rubise-radius-pill);
      padding: 2px 9px;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      white-space: nowrap;
    }
    .badge.sensitive { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .notice { margin: var(--rubise-space-3) 0; }
    .head + .notice { margin: var(--rubise-space-3) var(--rubise-space-5) 0; }
    ol, ul { padding-left: 24px; margin: 0; }
    li + li { margin-top: 4px; }
    rubise-button ha-icon { --mdc-icon-size: 16px; }
    @media (max-width: 640px) {
      .head { flex-direction: column; }
      .head-actions { width: 100%; }
      .head-actions rubise-button { flex: 1 1 150px; }
      .section, .head, .service-tools, .loading, .error { padding: var(--rubise-space-3) var(--rubise-space-4); }
      .role-grid, .field-list { grid-template-columns: 1fr; }
      summary { padding: 11px 12px; }
      .details-body { padding: 0 var(--rubise-space-3) var(--rubise-space-3); }
    }
    @media (prefers-reduced-motion: reduce) {
      details, summary, summary::before, .choice { transition: none; }
    }

  `);

  constructor() {
    super();
    this._reference = null;
    this._loading = false;
    this._error = "";
    this._role = "all";
    this._direction = "all";
    this._copyStatus = "";
  }

  connectedCallback() {
    super.connectedCallback();
    this._load();
  }

  updated(changed) {
    if (changed.has("hass") && this.hass && !this._reference && !this._loading) this._load();
  }

  async _load() {
    if (!this.hass || this._loading) return;
    this._loading = true;
    this._error = "";
    try {
      this._reference = await this.hass.callApi("GET", "home_alarm/esphome_manager/help");
    } catch (error) {
      this._error = "help_unavailable";
    } finally {
      this._loading = false;
    }
  }

  _navigate(section) {
    this.dispatchEvent(new CustomEvent("esphome-help-navigate", {
      detail: { section }, bubbles: true, composed: true,
    }));
  }

  async _copy(text) {
    const t = this.t || (key => key);
    try {
      await navigator.clipboard.writeText(String(text || ""));
      this._copyStatus = t("esphome.help.copySuccess");
    } catch (_error) {
      this._copyStatus = t("esphome.help.copyError");
    }
    window.setTimeout(() => { this._copyStatus = ""; }, 2200);
  }

  _roleDescription(role) {
    const t = this.t || (key => key);
    const key = `esphome.help.roles.${role}.description`;
    const localized = t(key);
    if (localized !== key) return localized;
    return (this._reference?.roles || []).find(item => item.id === role)?.description || role;
  }

  _roleTitle(role) {
    const t = this.t || (key => key);
    const key = `esphome.help.roles.${role}.title`;
    const localized = t(key);
    if (localized !== key) return localized;
    return (this._reference?.roles || []).find(item => item.id === role)?.label || role;
  }

  _filteredServices() {
    const services = (this._reference && this._reference.services) || [];
    return services.filter(service => (
      (this._role === "all" || (service.roles || []).includes(this._role)) &&
      (this._direction === "all" || service.direction === this._direction)
    ));
  }

  _renderService(service) {
    const t = this.t || (key => key);
    const directionKey = service.direction === "incoming" ? "deviceToRubise" : "rubiseToDevice";
    return html`
      <details>
        <summary>
          <div class="service-title">
            <code>${service.service_pattern}</code>
            <span class="badge">${t(`esphome.help.direction.${directionKey}`)}</span>
          </div>
        </summary>
        <div class="details-body">
          <p>${t(`esphome.help.contract.${service.result_contract}`)}</p>
          <p class="muted">${t("esphome.help.availableRoles")}: ${(service.roles || []).map(role => this._roleTitle(role)).join(", ")}</p>
          ${(service.fields || []).length ? html`
            <div class="field-list">
              ${service.fields.map(field => html`
                <div class="field">
                  <code>${field.name}</code><br>
                  <span class="muted">${field.type} · ${field.required ? t("esphome.help.required") : t("esphome.help.optional")}</span>
                  ${(field.accepted_values || []).length ? html`<div class="muted">${t("esphome.help.acceptedValues")}: <code>${field.accepted_values.join(", ")}</code></div>` : ""}
                  ${field.sensitive ? html`<div class="badge sensitive">${t("esphome.help.sensitive")}</div>` : ""}
                </div>
              `)}
            </div>
          ` : html`<p class="muted">${t("esphome.help.noFields")}</p>`}
          <div class="service-actions">
            <rubise-button outlined @click=${() => this._copy(service.example)}>
              <ha-icon icon="mdi:content-copy" style="--mdc-icon-size:16px;margin-right:5px"></ha-icon>
              ${t("esphome.help.copyExample")}
            </rubise-button>
          </div>
          <pre>${service.example}</pre>
        </div>
      </details>
    `;
  }

  _renderServiceReference() {
    const t = this.t || (key => key);
    const roles = (this._reference && this._reference.roles) || [];
    const services = this._filteredServices();
    return html`
      <div class="service-tools">
        <h3>${t("esphome.help.serviceReference.title")}</h3>
        <p class="muted">${t("esphome.help.serviceReference.description")}</p>
        <div class="choice-row" role="group" aria-label=${t("esphome.help.filterRole")}>
          <button class="choice ${this._role === "all" ? "active" : ""}" @click=${() => { this._role = "all"; }}>${t("common.all")}</button>
          ${roles.map(role => html`<button class="choice ${this._role === role.id ? "active" : ""}" @click=${() => { this._role = role.id; }}>${this._roleTitle(role.id)}</button>`)}
        </div>
        <div class="choice-row" role="group" aria-label=${t("esphome.help.filterDirection")}>
          ${["all", "incoming", "outgoing"].map(direction => html`
            <button class="choice ${this._direction === direction ? "active" : ""}" @click=${() => { this._direction = direction; }}>
              ${direction === "all" ? t("common.all") : t(`esphome.help.direction.${direction === "incoming" ? "deviceToRubise" : "rubiseToDevice"}`)}
            </button>
          `)}
        </div>
      </div>
      <div class="section service-list">
        ${services.map(service => this._renderService(service))}
      </div>
    `;
  }

  _renderGuide() {
    const t = this.t || (key => key);
    const roles = (this._reference && this._reference.roles) || [];
    const setupSteps = Array.from({ length: 8 }, (_, index) => t(`esphome.help.setup.step${index + 1}`));
    const builder = (this._reference && this._reference.builder) || {};
    return html`
      <div class="section">
        <ha-alert class="notice" alert-type="info">${t("esphome.help.nativeApiNotice")}</ha-alert>
        <details open>
          <summary>${t("esphome.help.manager.title")}</summary>
          <div class="details-body">
            <p>${t("esphome.help.manager.description")}</p>
            <p>${t("esphome.help.manager.discovery")}</p>
          </div>
        </details>
        <details>
          <summary>${t("esphome.help.builder.title")}</summary>
          <div class="details-body">
            <p>${t("esphome.help.builder.description")}</p>
            <p>${t("esphome.help.builder.guideline")}</p>
            <p>${t("esphome.help.builder.limit")}</p>
            <p><strong>${t("esphome.help.builder.supportedRoles")}:</strong> ${roles.map(role => this._roleTitle(role.id)).join(", ")}</p>
            <p><strong>${t("esphome.help.builder.supportedBoards")}:</strong> ${(builder.board_presets || []).map(board => board.label).join(", ")}</p>
            <p><strong>${t("esphome.help.builder.generatorVersion")}:</strong> <code>${(builder.generator_versions || []).join(", ")}</code></p>
            <rubise-button outlined @click=${() => this._navigate("builder")}>${t("esphome.help.openBuilder")}</rubise-button>
          </div>
        </details>
        <details>
          <summary>${t("esphome.help.roles.title")}</summary>
          <div class="details-body role-grid">
            ${roles.map(role => html`
              <div class="role">
                <h4>${this._roleTitle(role.id)}</h4>
                <p class="muted">${this._roleDescription(role.id)}</p>
              </div>
            `)}
          </div>
        </details>
        <details>
          <summary>${t("esphome.help.setup.title")}</summary>
          <div class="details-body"><ol>${setupSteps.map(step => html`<li>${step}</li>`)}</ol></div>
        </details>
        <details>
          <summary>${t("esphome.help.sync.title")}</summary>
          <div class="details-body">
            <p>${t("esphome.help.sync.description")}</p>
            <p>${t("esphome.help.sync.authority")}</p>
            <p><strong>${t("esphome.help.pinPolicies")}:</strong> <code>${((this._reference && this._reference.pin_policies) || []).join(", ")}</code></p>
          </div>
        </details>
        <details>
          <summary>${t("esphome.help.custom.title")}</summary>
          <div class="details-body">
            <p>${t("esphome.help.custom.description")}</p>
            <p>${t("esphome.help.custom.warning")}</p>
          </div>
        </details>
        <details>
          <summary>${t("esphome.help.testing.title")}</summary>
          <div class="details-body"><ol>${Array.from({ length: 6 }, (_, index) => html`<li>${t(`esphome.help.testing.step${index + 1}`)}</li>`)}</ol></div>
        </details>
        <details>
          <summary>${t("esphome.help.troubleshooting.title")}</summary>
          <div class="details-body"><ul>${Array.from({ length: 7 }, (_, index) => html`<li>${t(`esphome.help.troubleshooting.item${index + 1}`)}</li>`)}</ul></div>
        </details>
        <details>
          <summary>${t("esphome.help.limitations.title")}</summary>
          <div class="details-body"><ul>${Array.from({ length: 6 }, (_, index) => html`<li>${t(`esphome.help.limitations.item${index + 1}`)}</li>`)}</ul></div>
        </details>
      </div>
    `;
  }

  render() {
    const t = this.t || (key => key);
    if (this._loading && !this._reference) return html`<ha-card><div class="loading"><ha-circular-progress active></ha-circular-progress></div></ha-card>`;
    if (this._error && !this._reference) return html`
      <ha-card><div class="error"><ha-alert alert-type="error">${t("esphome.help.unavailable")}</ha-alert><rubise-button outlined @click=${this._load}>${t("common.retry")}</rubise-button></div></ha-card>
    `;
    return html`
      <ha-card>
        <div class="head">
          <div><h2>${t("esphome.help.title")}</h2><p class="muted">${t("esphome.help.description")}</p></div>
          <div class="head-actions">
            <rubise-button outlined @click=${() => this._navigate("devices")}>${t("esphome.devices")}</rubise-button>
            <rubise-button outlined @click=${() => this._navigate("builder")}>${t("esphome.yamlBuilder")}</rubise-button>
          </div>
        </div>
        ${this._copyStatus ? html`<ha-alert class="notice" alert-type="info">${this._copyStatus}</ha-alert>` : ""}
        ${this._renderGuide()}
        ${this._renderServiceReference()}
      </ha-card>
    `;
  }
}

if (!customElements.get("ha-alarm-esphome-help")) {
  customElements.define("ha-alarm-esphome-help", HomeAlarmESPHomeHelp);
}
