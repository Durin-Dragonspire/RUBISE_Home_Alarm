import { LitElement, css, html } from "../lit-shim.js?v=6";

const HELP_SECTIONS = [
  ["what", "what", 3],
  ["frequency", "frequency", 3],
  ["architecture", "architecture", 4],
  ["esphome", "esphome", 3],
  ["setup", "setup", 5],
  ["pairing", "pairing", 6],
  ["sensorBehavior", "sensorBehavior", 4],
  ["triggerAuthority", "triggerAuthority", 4],
  ["doorMapping", "doorMapping", 4],
  ["sensorManagement", "sensorManagement", 4],
  ["zonesModes", "zonesModes", 3],
  ["diagnostics", "diagnostics", 5],
  ["anomalies", "anomalies", 4],
  ["importExport", "importExport", 4],
  ["binarySensors", "binarySensors", 3],
  ["compatibility", "compatibility", 4],
  ["advanced", "advanced", 3],
  ["testing", "testing", 6],
  ["edgeCases", "edgeCases", 5],
  ["troubleshooting", "troubleshooting", 6],
  ["security", "security", 5],
];

class RfBridgeHelpView extends LitElement {
  static properties = {
    t: { attribute: false },
    metadata: { attribute: false },
    metadataError: { type: String },
    initialSection: { type: String },
    layoutMode: { type: String },
  };

  constructor() {
    super();
    this.metadata = null;
    this.metadataError = "";
    this.initialSection = "what";
    this.layoutMode = "desktop";
    this.lastFocusedSection = "";
  }

  updated() {
    if (this.initialSection && this.initialSection !== this.lastFocusedSection) {
      this.lastFocusedSection = this.initialSection;
      requestAnimationFrame(() => {
        const section = this.renderRoot.querySelector(`#help-${this.initialSection}`);
        if (section) {
          section.open = true;
          section.scrollIntoView({ behavior: "smooth", block: "start" });
          section.querySelector("summary")?.focus({ preventScroll: true });
        }
      });
    }
  }

  render() {
    const t = this.t || ((key) => key);
    return html`
      <section class=${`help ${this.layoutMode}`} aria-labelledby="rf-help-title">
        <header class="intro">
          <div>
            <h2 id="rf-help-title">${t("rfBridge.help.title")}</h2>
            <p>${t("rfBridge.help.description")}</p>
          </div>
          <button class="return" @click=${() => this.navigate("overview")}>
            ${t("rfBridge.help.backToOverview")}
          </button>
        </header>

        <div class="safety" role="note">
          <strong>${t("rfBridge.help.safetyTitle")}</strong>
          <span>${t("rfBridge.help.safetySummary")}</span>
        </div>

        ${this.renderSnapshot(t)}

        <nav class="jump" aria-label=${t("rfBridge.help.jumpLabel")}>
          ${HELP_SECTIONS.map(([id, key]) => html`
            <button @click=${() => this.focusSection(id)}>
              ${t(`rfBridge.help.sections.${key}.title`)}
            </button>
          `)}
        </nav>

        <div class="sections">
          ${HELP_SECTIONS.map(([id, key, count], index) =>
            this.renderSection(t, id, key, count, index < 2))}
        </div>
      </section>
    `;
  }

  renderSnapshot(t) {
    const caps = this.metadata?.capabilities;
    if (this.metadataError) {
      return html`
        <div class="metadata-warning" role="status">
          <strong>${t("rfBridge.help.snapshotUnavailable")}</strong>
          <span>${t("rfBridge.help.snapshotUnavailableHelp")}</span>
        </div>
      `;
    }
    if (!caps) {
      return html`<div class="snapshot loading">${t("common.loading")}</div>`;
    }
    const status = (value) => value ? t("common.enabled") : t("common.disabled");
    return html`
      <section class="snapshot" aria-labelledby="rf-help-snapshot">
        <h3 id="rf-help-snapshot">${t("rfBridge.help.snapshotTitle")}</h3>
        <p>${t("rfBridge.help.snapshotDescription")}</p>
        <dl>
          <div><dt>${t("rfBridge.help.snapshot.runtime")}</dt><dd>${status(caps.enabled)}</dd></div>
          <div><dt>${t("rfBridge.help.snapshot.paired")}</dt><dd>${caps.paired_sensor_count ?? 0}</dd></div>
          <div><dt>${t("rfBridge.help.snapshot.bursts")}</dt><dd>${caps.stored_burst_count ?? 0}</dd></div>
          <div><dt>${t("rfBridge.help.snapshot.binarySensors")}</dt><dd>${status(caps.create_binary_sensors)}</dd></div>
          <div><dt>${t("rfBridge.help.snapshot.compatEvents")}</dt><dd>${status(caps.emit_compatibility_events)}</dd></div>
        </dl>
      </section>
    `;
  }

  renderSection(t, id, key, bulletCount, open) {
    return html`
      <details id=${`help-${id}`} ?open=${open}>
        <summary>
          <span>${t(`rfBridge.help.sections.${key}.title`)}</span>
          <small>${t(`rfBridge.help.sections.${key}.summary`)}</small>
        </summary>
        <div class="section-body">
          <p>${t(`rfBridge.help.sections.${key}.intro`)}</p>
          <ul>
            ${Array.from({ length: bulletCount }, (_, index) => html`
              <li>${t(`rfBridge.help.sections.${key}.points.${index + 1}`)}</li>
            `)}
          </ul>
          ${this.renderSectionActions(t, id)}
          ${this.renderRegistry(t, id)}
        </div>
      </details>
    `;
  }

  renderSectionActions(t, id) {
    const targets = {
      setup: ["system", "rfBridge.help.actions.openSystem"],
      pairing: ["pairing", "rfBridge.help.actions.openPairing"],
      sensorManagement: ["sensors", "rfBridge.help.actions.openSensors"],
      diagnostics: ["diagnostics", "rfBridge.help.actions.openDiagnostics"],
      anomalies: ["diagnostics", "rfBridge.help.actions.openDiagnostics"],
      importExport: ["import-export", "rfBridge.help.actions.openImportExport"],
      testing: ["pairing", "rfBridge.help.actions.openPairing"],
      troubleshooting: ["diagnostics", "rfBridge.help.actions.openDiagnostics"],
    };
    const action = targets[id];
    return action
      ? html`<button class="section-action" @click=${() => this.navigate(action[0])}>${t(action[1])}</button>`
      : null;
  }

  renderRegistry(t, id) {
    if (id === "compatibility") return this.renderExternalCompatibilityEvents(t);
    const map = {
      pairing: ["pairing_profiles", "rfBridge.help.registry.pairingProfiles"],
      sensorBehavior: ["sensor_types", "rfBridge.help.registry.sensorTypes"],
      diagnostics: ["warning_categories", "rfBridge.help.registry.warningCategories"],
      anomalies: ["anomaly_actions", "rfBridge.help.registry.anomalyActions"],
      advanced: ["services", "rfBridge.help.registry.services"],
    };
    const entry = map[id];
    const values = entry ? this.metadata?.[entry[0]] : null;
    if (!Array.isArray(values) || !values.length) return null;
    return html`
      <div class="registry">
        <strong>${t(entry[1])}</strong>
        <div class="chips">${values.map((value) => html`<code>${value}</code>`)}</div>
      </div>
    `;
  }

  renderExternalCompatibilityEvents(t) {
    const events = this.metadata?.external_compatibility_events;
    if (!Array.isArray(events) || !events.length) return null;
    return html`
      <div class="registry event-reference">
        <strong>${t("rfBridge.help.registry.compatibilityEvents")}</strong>
        <p class="event-note">${t("rfBridge.help.eventsOutputOnly")}</p>
        ${events.map((entry) => html`
          <details class="event-contract">
            <summary><code>${entry.event}</code><small>${entry.trigger}</small></summary>
            <div class="event-contract-body">
              <div class="event-meta">${entry.timestamp_format}</div>
              <div class="event-meta">${entry.normalization}</div>
              <div class="event-meta privacy">${entry.privacy}</div>
              <table>
                <thead><tr><th>${t("rfBridge.help.eventField")}</th><th>${t("rfBridge.help.eventFieldType")}</th><th>${t("rfBridge.help.eventFieldRequired")}</th></tr></thead>
                <tbody>${(entry.fields || []).map((field) => html`
                  <tr><td><code>${field.name}</code></td><td>${field.type}</td><td>${field.required ? t("common.yes") : t("common.no")}</td></tr>
                `)}</tbody>
              </table>
              <pre>${JSON.stringify(entry.example || {}, null, 2)}</pre>
            </div>
          </details>
        `)}
      </div>
    `;
  }

  focusSection(id) {
    this.initialSection = "";
    this.lastFocusedSection = "";
    requestAnimationFrame(() => {
      this.initialSection = id;
      this.requestUpdate();
    });
  }

  navigate(target) {
    this.dispatchEvent(new CustomEvent("navigate-help-target", {
      detail: { target },
      bubbles: true,
      composed: true,
    }));
  }
}

RfBridgeHelpView.styles = css`
  :host { display: block; color: var(--rf-text); }
  .help { display: grid; gap: var(--rf-section-gap); min-width: 0; }
  .intro { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
  h2, h3, p { margin: 0; }
  h2 { font-size: 20px; }
  .intro p, .snapshot p { color: var(--rf-muted); margin-top: 5px; line-height: 1.5; }
  button { font: inherit; cursor: pointer; color: var(--rf-text); }
  .return, .section-action {
    border: 1px solid var(--rf-border); border-radius: var(--rf-radius, 8px); background: var(--rf-surface);
    padding: 8px 12px;
  }
  .safety, .metadata-warning {
    display: grid; gap: 4px; padding: 12px 14px; border-radius: var(--rf-radius, 8px);
    background: var(--rf-warning-soft); border: 1px solid color-mix(in srgb, var(--rf-warning) 28%, var(--rf-border));
  }
  .safety span, .metadata-warning span { color: var(--rf-muted); line-height: 1.45; }
  .snapshot { padding: var(--rf-section-pad); border-block: 1px solid var(--rf-border); background: var(--rf-surface-soft); }
  .snapshot.loading { color: var(--rf-muted); }
  dl { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; margin: 14px 0 0; background: var(--rf-border); }
  dl div { background: var(--rf-surface); padding: 10px 12px; min-width: 0; }
  dt { color: var(--rf-muted); font-size: 12px; }
  dd { margin: 3px 0 0; font-weight: 600; overflow-wrap: anywhere; }
  .jump { display: flex; flex-wrap: wrap; gap: 7px; }
  .jump button {
    border: 1px solid var(--rf-border); border-radius: 999px; background: var(--rf-surface);
    padding: 6px 10px; font-size: 12px;
  }
  .sections { display: grid; gap: 8px; }
  details { border-block: 1px solid var(--rf-border); background: var(--rf-surface); scroll-margin-top: 12px; }
  summary { cursor: pointer; padding: 14px 4px; display: grid; gap: 3px; }
  summary span { font-size: 16px; font-weight: 600; }
  summary small { color: var(--rf-muted); font-size: 13px; font-weight: 400; }
  .section-body { padding: 0 4px 16px; max-width: 980px; }
  .section-body p, li { color: var(--rf-muted); line-height: 1.55; }
  ul { margin: 10px 0 14px; padding-left: 22px; }
  li + li { margin-top: 7px; }
  .registry { margin-top: 14px; display: grid; gap: 8px; }
  .chips { display: flex; gap: 6px; flex-wrap: wrap; }
  code { border: 1px solid var(--rf-border); background: var(--rf-field-bg); border-radius: 5px; padding: 4px 7px; font-size: 12px; overflow-wrap: anywhere; }
  .event-note, .event-meta { color: var(--rf-muted); line-height: 1.45; margin: 0; }
  .event-contract { border: 1px solid var(--rf-border); border-radius: var(--rf-radius, 8px); overflow: hidden; }
  .event-contract > summary { padding: 11px 12px; }
  .event-contract-body { padding: 0 12px 12px; display: grid; gap: 9px; overflow-x: auto; }
  .event-meta.privacy { color: var(--rf-warning); }
  table { border-collapse: collapse; width: 100%; min-width: 420px; font-size: 12px; }
  th, td { text-align: left; border: 1px solid var(--rf-border); padding: 7px 8px; }
  th { color: var(--rf-muted); }
  pre { margin: 0; padding: 10px; border-radius: 6px; background: var(--rf-field-bg); overflow: auto; font-size: 12px; }
  .mobile .intro { flex-direction: column; }
  .mobile .return { width: 100%; }
  .mobile dl { grid-template-columns: 1fr 1fr; }
  @media (max-width: 520px) { dl { grid-template-columns: 1fr; } }
`;

if (!customElements.get("ha-rf-bridge-help-view")) {
  customElements.define("ha-rf-bridge-help-view", RfBridgeHelpView);
}

export { RfBridgeHelpView };
