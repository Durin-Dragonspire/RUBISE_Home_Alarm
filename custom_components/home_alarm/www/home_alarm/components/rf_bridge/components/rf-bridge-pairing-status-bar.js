import { LitElement, css, html } from "../lit-shim.js?v=6";
class RfBridgePairingStatusBar extends LitElement {
    constructor() {
        super();
        this.lastResult = null;
        this.highlightOutcome = false;
    }
    render() {
        const t = this.t || ((key) => key);
        const outcome = this.resolveOutcome();
        const states = [
            { key: "idle", label: t("rfBridge.status.idle") },
            { key: "success", label: t("rfBridge.status.success"), tone: "success" },
            { key: "confirm", label: t("rfBridge.status.confirm"), tone: "success" },
            { key: "review", label: t("rfBridge.status.review"), tone: "warning" },
            { key: "failed", label: t("rfBridge.status.failed"), tone: "danger" },
            { key: "duplicate", label: t("rfBridge.status.duplicate"), tone: "warning" },
        ];
        return html `
      <div class="bar" role="status" aria-label=${t("rfBridge.status.latestOutcome")}>
        ${states.map((state) => {
            const active = this.highlightOutcome && outcome === state.key;
            return html `
            <span class=${active ? `state active ${state.tone || ""}` : "state"}>
              ${state.label}
            </span>
          `;
        })}
      </div>
    `;
    }
    resolveOutcome() {
        if (!this.lastResult || this.lastResult.status === "none") {
            return null;
        }
        if (this.lastResult.status === "succeeded") {
            return "success";
        }
        if (this.lastResult.status === "pending_confirmation") {
            return "confirm";
        }
        if (this.lastResult.status === "needs_review") {
            return "review";
        }
        if (this.lastResult.reason === "duplicate") {
            return "duplicate";
        }
        return "failed";
    }
};
RfBridgePairingStatusBar.styles = css `
    .bar {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .state {
      display: inline-flex;
      align-items: center;
      min-height: 30px;
      padding: 0 11px;
      border-radius: 999px;
      border: 1px solid var(--rf-border);
      background: var(--rf-field-bg);
      color: var(--rf-muted);
      font-size: 12px;
      font-weight: 600;
      line-height: 1;
    }

    .active {
      color: var(--rf-text);
      border-color: var(--rf-border-strong);
    }

    .active.success {
      color: var(--rf-success);
      background: var(--rf-success-soft);
      border-color: color-mix(in srgb, var(--rf-success) 24%, var(--rf-border) 76%);
    }

    .active.warning {
      color: var(--rf-warning);
      background: var(--rf-warning-soft);
      border-color: color-mix(in srgb, var(--rf-warning) 24%, var(--rf-border) 76%);
    }

    .active.danger {
      color: var(--rf-danger);
      background: var(--rf-danger-soft);
      border-color: color-mix(in srgb, var(--rf-danger) 24%, var(--rf-border) 76%);
    }
  `;
RfBridgePairingStatusBar.properties = {
  lastResult: { attribute: false },
  highlightOutcome: { type: Boolean },
  t: { attribute: false }
};

customElements.define("ha-rf-bridge-pairing-status-bar", RfBridgePairingStatusBar);

export { RfBridgePairingStatusBar };

