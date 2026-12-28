import { LitElement, css, html } from "../lit-shim.js?v=6";
import { rubiseBase } from "../../ui_theme.js?v=6";
class RfBridgeShell extends LitElement {
    constructor() {
        super();
        this.title = "RF Bridge";
        this.runtimeLabel = "";
        this.runtimeTone = "neutral";
        this.metrics = [];
        this.loading = false;
        this.error = "";
        this.selectedView = "overview";
        this.layoutMode = "desktop";
    }
    render() {
        const t = this.t || ((key) => key);
        const tabs = [
            { id: "overview", label: t("rfBridge.views.overview") },
            { id: "pairing", label: t("rfBridge.views.pairing") },
            { id: "sensors", label: t("rfBridge.views.sensors") },
            { id: "import-export", label: t("rfBridge.views.importExport") },
            { id: "diagnostics", label: t("rfBridge.views.diagnostics") },
            { id: "settings", label: t("rfBridge.views.settings") },
            { id: "help", label: t("rfBridge.views.help") },
        ];
        return html `
      <div class=${`shell ${this.layoutMode}`}>
        <section class=${`masthead ${this.layoutMode}`}>
          <header class=${`feature-header ${this.layoutMode}`}>
            <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:radio-tower"></ha-icon></div>
            <div class="feature-copy">
              <h1>${this.title}</h1>
              <p class="feature-subtitle">${t("rfBridge.subtitle")}</p>
            </div>
            <div class="header-actions">
              ${this.runtimeLabel ? html `<span class=${`runtime ${this.runtimeTone}`}>${this.runtimeLabel}</span>` : null}
              <button class="action" @click=${() => this.emitNavigate("help")}>${t("rfBridge.views.help")}</button>
              <button class="action primary" @click=${this.onRefresh}>${t("common.refresh")}</button>
            </div>
          </header>
          ${this.metrics?.length ? html`
            <div class=${`status-strip ${this.layoutMode}`} aria-label=${t("rfBridge.overview.status.title")}>
              ${this.metrics.map((metric) => html`
                <button class=${`metric ${metric.tone || "neutral"}`} @click=${() => this.emitNavigate(metric.view || "overview")}>
                  <strong>${metric.value}</strong>
                  <span>${metric.label}</span>
                </button>
              `)}
            </div>
          ` : null}
          <nav class=${`tabs ${this.layoutMode}`} role="tablist" aria-label=${t("rfBridge.navSections")}>
            ${tabs.map((tab) => html `
                <button
                  class=${tab.id === this.selectedView ? "tab active" : "tab"}
                  role="tab"
                  aria-selected=${tab.id === this.selectedView ? "true" : "false"}
                  @click=${() => this.emitNavigate(tab.id)}
                >
                  ${tab.label}
                </button>
              `)}
          </nav>
          ${this.loading ? html `<div class="loading"></div>` : null}
        </section>
        ${this.error
            ? html `<div class="error" role="alert">${this.error}</div>`
            : null}
        <main class="content">
          <slot></slot>
        </main>
      </div>
    `;
    }
    onRefresh() {
        this.dispatchEvent(new CustomEvent("refresh", { bubbles: true, composed: true }));
    }
    emitNavigate(view) {
        this.dispatchEvent(new CustomEvent("navigate", {
            detail: view,
            bubbles: true,
            composed: true,
        }));
    }
};
RfBridgeShell.styles = [rubiseBase(), css`
    :host {
      display: block;
      color: var(--rf-text);
    }
    *, *::before, *::after { box-sizing: border-box; }
    .shell {
      width: min(100%, 1360px);
      margin-inline: auto;
      padding:
        var(--rf-shell-pad-y)
        var(--rf-shell-pad-x)
        var(--rf-shell-pad-bottom);
      display: grid;
      gap: var(--rf-section-gap);
    }
    .masthead {
      position: relative;
      border-radius: var(--rf-radius-lg, 12px);
      background: var(--rf-surface);
      overflow: hidden;
    }
    .masthead > .feature-header { padding: var(--rubise-space-5) var(--rubise-space-5) var(--rubise-space-4); }
    .runtime {
      display: inline-flex;
      align-items: center;
      min-height: 24px;
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
      white-space: nowrap;
      background: var(--rf-surface-soft);
      color: var(--rf-muted);
    }
    .runtime.success { background: var(--rf-success-soft); color: var(--rf-success); }
    .runtime.warning { background: var(--rf-warning-soft); color: var(--rf-warning); }
    .action {
      min-height: 36px;
      border: 1px solid var(--rf-border);
      background: var(--rf-surface);
      color: var(--rf-text);
      border-radius: var(--rf-radius, 8px);
      padding: 7px 14px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      transition: border-color 150ms ease, background 150ms ease, color 150ms ease;
    }
    .action:hover {
      border-color: var(--rf-border-strong);
      background: var(--rf-field-bg);
    }
    .action:focus-visible {
      outline: none;
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--rf-accent) 32%, transparent);
    }
    .action.primary { color: var(--rf-accent); border-color: color-mix(in srgb, var(--rf-accent) 34%, var(--rf-border)); }
    .action.primary:hover { background: var(--rf-accent-soft); }
    .status-strip {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      margin: 0 20px 16px;
      border: 1px solid var(--rf-border);
      border-radius: 10px;
      overflow: hidden;
      background: var(--rf-surface-soft);
    }
    .metric {
      display: grid;
      gap: 3px;
      min-width: 0;
      padding: 10px 14px;
      border: 0;
      border-inline-end: 1px solid var(--rf-border);
      background: transparent;
      color: var(--rf-text);
      text-align: start;
      cursor: pointer;
      font: inherit;
      transition: background 150ms ease;
    }
    .metric:last-child { border-inline-end: 0; }
    .metric:hover { background: var(--rf-field-bg-strong); }
    .metric:focus-visible { outline: none; box-shadow: inset 0 0 0 2px var(--rf-accent); }
    .metric strong { font-size: 15px; font-weight: 600; line-height: 1.2; font-variant-numeric: tabular-nums; overflow-wrap: anywhere; }
    .metric span { color: var(--rf-muted); font-size: 11.5px; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; line-height: 1.2; }
    .metric.warning strong { color: var(--rf-warning); }
    .metric.success strong { color: var(--rf-success); }
    .tabs {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rf-tab-gap);
      margin: 0 20px 20px;
      padding: 4px;
      border-radius: 10px;
      background: var(--rf-surface-soft);
    }
    .tab {
      border: 0;
      border-radius: var(--rf-radius, 8px);
      background: transparent;
      color: var(--rf-muted);
      min-height: 36px;
      padding: 7px 14px;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      transition: color 150ms ease, background 150ms ease;
      white-space: nowrap;
    }
    .tab:hover {
      color: var(--rf-text);
      background: var(--rf-field-bg-strong);
    }
    .tab:focus-visible {
      outline: none;
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--rf-accent) 32%, transparent);
    }
    .tab.active {
      color: var(--rf-accent);
      background: var(--rf-surface);
      box-shadow: 0 1px 2px color-mix(in srgb, #000 8%, transparent);
    }
    .loading {
      position: absolute;
      inset: auto 0 0 0;
      height: 2px;
      background: linear-gradient(
        90deg,
        transparent 0%,
        var(--rf-accent) 50%,
        transparent 100%
      );
      background-size: 200% 100%;
      animation: pulse 1.1s linear infinite;
    }
    .error {
      background: var(--rf-danger-soft);
      color: var(--rf-danger);
      padding: 10px 14px;
      border-radius: var(--rf-radius, 8px);
      font-size: 13px;
      font-weight: 500;
    }
    .content {
      min-height: 260px;
    }
    .masthead > .feature-header.mobile {
      grid-template-columns: auto minmax(0, 1fr);
      padding: 16px 16px 12px;
    }
    .feature-header.mobile .header-actions {
      grid-column: 1 / -1;
      justify-content: flex-start;
    }
    .status-strip.mobile { grid-template-columns: repeat(2, minmax(0, 1fr)); margin: 0 16px 12px; }
    .status-strip.mobile .metric:nth-child(2) { border-inline-end: 0; }
    .status-strip.mobile .metric:nth-child(-n + 2) { border-bottom: 1px solid var(--rf-border); }
    .tabs.mobile { margin: 0 16px 16px; }
    .tabs.mobile .tab { flex: 1 1 calc(50% - 4px); }
    @keyframes pulse {
      from {
        background-position: 0% 0%;
      }
      to {
        background-position: 200% 0%;
      }
    }
`];
RfBridgeShell.properties = {
  title: {},
  t: { attribute: false },
  language: {},
  runtimeLabel: {},
  runtimeTone: {},
  metrics: { attribute: false },
  loading: { type: Boolean },
  error: {},
  selectedView: {},
  layoutMode: {}
};

customElements.define("ha-rf-bridge-shell", RfBridgeShell);

export { RfBridgeShell };
