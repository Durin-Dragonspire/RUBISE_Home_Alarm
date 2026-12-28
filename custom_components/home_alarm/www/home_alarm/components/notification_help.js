export {};

import { getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();

const HELP_SECTIONS = [
  "overview",
  "quickSetup",
  "general",
  "devices",
  "transports",
  "groups",
  "rules",
  "reminders",
  "escalation",
  "actionable",
  "editor",
  "history",
  "testing",
  "troubleshooting",
  "security",
];

const QUICK_SETUP_STEPS = [
  "enable",
  "discover",
  "configureDevice",
  "basicTest",
  "groups",
  "rules",
  "reminders",
  "escalation",
  "actionable",
  "editor",
  "history",
];

const TEST_STEPS = [
  "basic",
  "severity",
  "override",
  "group",
  "lifecycle",
  "reminder",
  "escalation",
  "actionable",
  "editor",
  "receipt",
];

const TROUBLESHOOTING_ITEMS = [
  "nothingSent",
  "triggerMissing",
  "noSound",
  "overrideMissing",
  "partialGroup",
  "actionsMissing",
  "actionRejected",
  "olderAction",
  "editorOverride",
  "acceptedNotReceived",
  "receiptMissing",
];

class HomeAlarmNotificationHelp extends LitElement {
  static properties = {
    t: { attribute: false },
    metadata: { attribute: false },
    metadataError: { attribute: false },
    initialSection: { attribute: false },
    _openSections: { state: true },
    _copyState: { state: true },
  };

  static styles = rubiseStyles(css`
    :host {
      display: block;
      min-width: 0;
      color: var(--rubise-text);
      font: var(--rubise-font-body);
    }
    * { box-sizing: border-box; }
    .help-page { display: grid; gap: 0; min-width: 0; }
    .help-head {
      display: grid;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-5) var(--rubise-space-6);
      border-bottom: 1px solid var(--rubise-border);
    }
    h2, h3, h4, p { margin: 0; }
    h2 { font: var(--rubise-font-page-title); color: var(--rubise-text); }
    h3 { font: var(--rubise-font-card-title); color: var(--rubise-text); }
    h4 { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    p, li {
      color: var(--rubise-text-2);
      line-height: 1.55;
      overflow-wrap: anywhere;
    }
    .banner {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid color-mix(in srgb, var(--rubise-info) 30%, var(--rubise-border));
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-info-tint);
      font: var(--rubise-font-meta);
    }
    .banner p { color: var(--rubise-text); }
    .banner.warning {
      background: var(--rubise-warning-tint);
      border-color: color-mix(in srgb, var(--rubise-warning) 35%, var(--rubise-border));
    }
    .banner ha-icon {
      flex: 0 0 auto;
      color: var(--rubise-info-text);
      --mdc-icon-size: 20px;
      margin-top: 1px;
    }
    .banner.warning ha-icon { color: var(--rubise-warning-text); }
    .toc {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-4) var(--rubise-space-6);
      border-bottom: 1px solid var(--rubise-border);
    }
    .toc button, .inline-link {
      min-width: 0;
      display: inline-flex;
      align-items: center;
      min-height: 34px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      padding: 6px 12px;
      text-align: left;
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .toc button:hover, .inline-link:hover {
      border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border));
      background: color-mix(in srgb, var(--rubise-accent) 8%, var(--rubise-surface-inset));
    }
    .toc button:focus-visible, .inline-link:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .help-section {
      border-bottom: 1px solid var(--rubise-border);
      scroll-margin-top: 16px;
    }
    .help-section:last-child { border-bottom: 0; }
    .section-toggle {
      width: 100%;
      display: grid;
      grid-template-columns: 36px minmax(0, 1fr) 24px;
      gap: var(--rubise-space-3);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-6);
      border: 0;
      background: transparent;
      color: var(--rubise-text);
      text-align: left;
      cursor: pointer;
      font: var(--rubise-font-card-title);
      transition: background var(--rubise-transition);
    }
    .section-toggle:hover { background: var(--rubise-surface-inset); }
    .section-toggle:focus-visible { outline: none; box-shadow: inset var(--rubise-focus-ring); }
    .section-toggle > ha-icon:first-child {
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
      --mdc-icon-size: 20px;
    }
    .chevron { --mdc-icon-size: 22px; color: var(--rubise-text-2); transition: transform var(--rubise-transition); }
    .section-toggle[aria-expanded="true"] .chevron { transform: rotate(180deg); }
    .section-body {
      display: grid;
      gap: var(--rubise-space-4);
      padding: 0 var(--rubise-space-6) var(--rubise-space-5) calc(var(--rubise-space-6) + 36px + var(--rubise-space-3));
    }
    .section-body[hidden] { display: none; }
    .help-block { display: grid; gap: var(--rubise-space-2); min-width: 0; }
    ul, ol { margin: 0; padding-left: 22px; }
    .steps { display: grid; gap: var(--rubise-space-2); }
    .step {
      display: grid;
      grid-template-columns: 30px minmax(0, 1fr);
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
    }
    .step-number {
      display: grid;
      place-items: center;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      background: var(--rubise-accent);
      color: var(--rubise-on-accent);
      font-size: 12.5px;
      font-weight: 700;
    }
    .step-copy { display: grid; gap: 3px; }
    .step-title { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .reference-list { display: flex; flex-wrap: wrap; gap: 6px; }
    .reference-chip {
      max-width: 100%;
      padding: 5px 9px;
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-xs);
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 12px;
      overflow-wrap: anywhere;
    }
    .reference-table { display: grid; border-top: 1px solid var(--rubise-border-soft); }
    .reference-row {
      display: grid;
      grid-template-columns: minmax(135px, 0.34fr) minmax(0, 1fr);
      gap: var(--rubise-space-4);
      padding: 10px 0;
      border-bottom: 1px solid var(--rubise-border-soft);
    }
    .reference-term { font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); overflow-wrap: anywhere; }
    .code-wrap { position: relative; min-width: 0; }
    pre {
      margin: 0;
      padding: var(--rubise-space-4) 96px var(--rubise-space-4) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      font: 12.5px/1.55 var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
    }
    .copy-button {
      position: absolute;
      top: 8px;
      right: 8px;
      min-height: 28px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      background: var(--rubise-surface);
      color: var(--rubise-text);
      padding: 4px 10px;
      cursor: pointer;
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .copy-button:hover { border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border)); background: var(--rubise-accent-tint); }
    .copy-button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .comparison {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
      gap: var(--rubise-space-3);
    }
    .comparison-item {
      display: grid;
      gap: 6px;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-top: 3px solid var(--rubise-accent);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
    }
    .muted { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .error-state { padding: var(--rubise-space-5) var(--rubise-space-6); }
    @media (max-width: 720px) {
      .help-head, .toc { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .section-toggle { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .section-body { padding: 0 var(--rubise-space-4) var(--rubise-space-5); }
      .reference-row { grid-template-columns: minmax(0, 1fr); gap: 4px; }
      pre { padding-top: 46px; padding-right: var(--rubise-space-4); }
    }
    @media (prefers-reduced-motion: reduce) {
      .chevron, .section-toggle, .toc button, .copy-button { transition: none; }
    }

  `);

  constructor() {
    super();
    this.metadata = null;
    this.metadataError = "";
    this.initialSection = "overview";
    this._openSections = new Set(["overview", "quickSetup"]);
    this._copyState = "";
  }

  updated(changed) {
    if (changed.has("initialSection") && HELP_SECTIONS.includes(this.initialSection)) {
      this._openAndFocus(this.initialSection);
    }
  }

  _label(key, params = {}) {
    return (this.t || ((value) => value))(key, params);
  }

  _readOnlyNotice() {
    const notice = String(this._label("notificationsHelp.readOnly") || "");
    return notice.replace(/,\s*[^,.!?]*Config Lock[^.!?]*[.!?]?\s*$/i, ".");
  }

  _toggleSection(id) {
    const next = new Set(this._openSections);
    if (next.has(id)) next.delete(id); else next.add(id);
    this._openSections = next;
  }

  _openAndFocus(id) {
    if (!HELP_SECTIONS.includes(id)) return;
    this._openSections = new Set([...this._openSections, id]);
    this.updateComplete.then(() => {
      const target = this.renderRoot?.querySelector(`#help-${id}`);
      target?.scrollIntoView?.({ behavior: "smooth", block: "start" });
      target?.querySelector?.(".section-toggle")?.focus?.({ preventScroll: true });
    });
  }

  async _copy(text, id) {
    try {
      await navigator.clipboard.writeText(text);
      this._copyState = id;
      window.setTimeout(() => {
        if (this._copyState === id) this._copyState = "";
      }, 1800);
    } catch (_) {
      this._copyState = "error";
    }
  }

  _renderCode(text, id) {
    const copied = this._copyState === id;
    return html`
      <div class="code-wrap">
        <pre>${text}</pre>
        <button class="copy-button" aria-label=${this._label("notificationsHelp.copyAria")} @click=${() => this._copy(text, id)}>
          ${this._label(copied ? "notificationsHelp.copied" : "notificationsHelp.copy")}
        </button>
      </div>
    `;
  }

  _renderSection(id, icon, body) {
    const open = this._openSections.has(id);
    return html`
      <section class="help-section" id="help-${id}">
        <button class="section-toggle" aria-expanded=${String(open)} aria-controls="help-body-${id}" @click=${() => this._toggleSection(id)}>
          <ha-icon icon=${icon}></ha-icon>
          <span>${this._label(`notificationsHelp.sections.${id}`)}</span>
          <ha-icon class="chevron" icon="mdi:chevron-down"></ha-icon>
        </button>
        <div class="section-body" id="help-body-${id}" ?hidden=${!open}>${body}</div>
      </section>
    `;
  }

  _paragraph(key) {
    return html`<p>${this._label(`notificationsHelp.content.${key}`)}</p>`;
  }

  _block(titleKey, bodyKey) {
    return html`
      <div class="help-block">
        <h4>${this._label(`notificationsHelp.content.${titleKey}`)}</h4>
        ${this._paragraph(bodyKey)}
      </div>
    `;
  }

  _renderQuickSetup() {
    return html`
      ${this._paragraph("quickSetupIntro")}
      <div class="steps">
        ${QUICK_SETUP_STEPS.map((id, index) => html`
          <div class="step">
            <span class="step-number">${index + 1}</span>
            <div class="step-copy">
              <span class="step-title">${this._label(`notificationsHelp.quickSetup.${id}.title`)}</span>
              <span class="muted">${this._label(`notificationsHelp.quickSetup.${id}.description`)}</span>
            </div>
          </div>
        `)}
      </div>
    `;
  }

  _renderDynamicReference() {
    const events = Array.isArray(this.metadata?.event_types) ? this.metadata.event_types : [];
    const behaviors = Array.isArray(this.metadata?.delivery_behaviors) ? this.metadata.delivery_behaviors : [];
    const receipts = Array.isArray(this.metadata?.receipt_policies) ? this.metadata.receipt_policies : [];
    if (!events.length) {
      return html`
        <div class="banner warning">
          <ha-icon icon="mdi:alert-outline"></ha-icon>
          <p>${this._label("notificationsHelp.metadataUnavailable")}</p>
        </div>
      `;
    }
    return html`
      <div class="help-block">
        <h4>${this._label("notificationsHelp.content.currentRegistryTitle")}</h4>
        <p>${this._label("notificationsHelp.content.currentRegistryBody", { count: events.length })}</p>
        <div class="reference-list">
          ${events.filter(item => item.active !== false).map(item => html`<span class="reference-chip">${item.id}</span>`)}
        </div>
      </div>
      <div class="help-block">
        <h4>${this._label("notificationsHelp.content.deliveryKeysTitle")}</h4>
        <div class="reference-list">${behaviors.map(value => html`<span class="reference-chip">${value}</span>`)}</div>
      </div>
      <div class="help-block">
        <h4>${this._label("notificationsHelp.content.receiptKeysTitle")}</h4>
        <div class="reference-list">${receipts.map(value => html`<span class="reference-chip">${value}</span>`)}</div>
      </div>
    `;
  }

  _renderTesting() {
    return html`
      ${this._paragraph("testingIntro")}
      <div class="steps">
        ${TEST_STEPS.map((id, index) => html`
          <div class="step">
            <span class="step-number">${index + 1}</span>
            <div class="step-copy">
              <span class="step-title">${this._label(`notificationsHelp.tests.${id}.title`)}</span>
              <span class="muted">${this._label(`notificationsHelp.tests.${id}.description`)}</span>
            </div>
          </div>
        `)}
      </div>
    `;
  }

  _renderTroubleshooting() {
    return html`
      ${TROUBLESHOOTING_ITEMS.map(id => html`
        <div class="reference-row">
          <div class="reference-term">${this._label(`notificationsHelp.troubleshooting.${id}.title`)}</div>
          <p>${this._label(`notificationsHelp.troubleshooting.${id}.description`)}</p>
        </div>
      `)}
    `;
  }

  _renderContent() {
    const pipeline = this._label("notificationsHelp.content.pipelineDiagram");
    return html`
      <div class="help-page">
        <header class="help-head">
          <h2>${this._label("notificationsHelp.title")}</h2>
          <p>${this._label("notificationsHelp.introduction")}</p>
          <div class="banner">
            <ha-icon icon="mdi:information-outline"></ha-icon>
            <p>${this._readOnlyNotice()}</p>
          </div>
        </header>

        <nav class="toc" aria-label=${this._label("notificationsHelp.tableOfContents")}>
          ${HELP_SECTIONS.map(id => html`
            <button @click=${() => this._openAndFocus(id)}>${this._label(`notificationsHelp.sections.${id}`)}</button>
          `)}
        </nav>

        ${this._renderSection("overview", "mdi:bell-outline", html`
          ${this._paragraph("overviewIntro")}
          ${this._renderCode(pipeline, "pipeline")}
          ${this._block("sharedEngineTitle", "sharedEngineBody")}
          ${this._renderDynamicReference()}
        `)}

        ${this._renderSection("quickSetup", "mdi:format-list-checks", this._renderQuickSetup())}

        ${this._renderSection("general", "mdi:tune-variant", html`
          ${this._block("generalEnableTitle", "generalEnableBody")}
          ${this._block("generalShortcutsTitle", "generalShortcutsBody")}
          <div class="banner warning"><ha-icon icon="mdi:alert-outline"></ha-icon>${this._paragraph("globalDisableWarning")}</div>
        `)}

        ${this._renderSection("devices", "mdi:cellphone-cog", html`
          ${this._paragraph("devicesIntro")}
          <div class="reference-table">
            ${this._block("deviceIdentityTitle", "deviceIdentityBody")}
            ${this._block("deviceLanguageTitle", "deviceLanguageBody")}
            ${this._block("defaultModeTitle", "defaultModeBody")}
            ${this._block("severityTitle", "severityBody")}
            ${this._block("deliveryOrderTitle", "deliveryOrderBody")}
            ${this._block("receiptTitle", "receiptBody")}
            ${this._block("volumeOverrideTitle", "volumeOverrideBody")}
            ${this._block("platformTitle", "platformBody")}
          </div>
          <div class="banner warning"><ha-icon icon="mdi:volume-high"></ha-icon>${this._paragraph("overrideWarning")}</div>
        `)}

        ${this._renderSection("transports", "mdi:transit-connection-variant", html`
          ${this._paragraph("transportsIntro")}
          <div class="reference-table">
            ${this._block("mobileAppTransportTitle", "mobileAppTransportBody")}
            ${this._block("html5TransportTitle", "html5TransportBody")}
            ${this._block("notifyEntityTransportTitle", "notifyEntityTransportBody")}
            ${this._block("legacyTransportTitle", "legacyTransportBody")}
            ${this._block("eventOutputTransportTitle", "eventOutputTransportBody")}
            ${this._block("capabilityNegotiationTitle", "capabilityNegotiationBody")}
            ${this._block("transportDiscoveryTitle", "transportDiscoveryBody")}
            ${this._block("transportReceiptTitle", "transportReceiptBody")}
          </div>
          <div class="banner warning"><ha-icon icon="mdi:shield-lock-outline"></ha-icon>${this._paragraph("eventOutputPrivacyHelp")}</div>
        `)}

        ${this._renderSection("groups", "mdi:account-multiple-outline", html`
          ${this._block("groupsPurposeTitle", "groupsPurposeBody")}
          ${this._block("groupResolutionTitle", "groupResolutionBody")}
          ${this._block("emptyGroupTitle", "emptyGroupBody")}
          ${this._block("groupHistoryTitle", "groupHistoryBody")}
        `)}

        ${this._renderSection("rules", "mdi:routes", html`
          ${this._block("rulesPurposeTitle", "rulesPurposeBody")}
          ${this._block("ruleTargetsTitle", "ruleTargetsBody")}
          ${this._block("ruleSeverityTitle", "ruleSeverityBody")}
          <div class="banner warning"><ha-icon icon="mdi:alarm-light-outline"></ha-icon>${this._paragraph("entryTriggeredBoundary")}</div>
          ${this._block("ruleTemplateDifferenceTitle", "ruleTemplateDifferenceBody")}
        `)}

        ${this._renderSection("reminders", "mdi:bell-repeat-outline", html`
          ${this._paragraph("remindersIntro")}
          <div class="comparison">
            <div class="comparison-item">${this._block("activityGatedTitle", "activityGatedBody")}</div>
            <div class="comparison-item">${this._block("timerModeTitle", "timerModeBody")}</div>
          </div>
          ${this._block("earlyActivityTitle", "earlyActivityBody")}
          ${this._block("reminderRepeatTitle", "reminderRepeatBody")}
          ${this._block("reminderEscalationTitle", "reminderEscalationBody")}
        `)}

        ${this._renderSection("escalation", "mdi:alert-decagram-outline", html`
          ${this._paragraph("escalationIntro")}
          ${this._block("alarmEscalationTitle", "alarmEscalationBody")}
          ${this._block("sosEscalationTitle", "sosEscalationBody")}
          ${this._block("escalationTargetsTitle", "escalationTargetsBody")}
          ${this._block("escalationEventTitle", "escalationEventBody")}
          <div class="banner warning"><ha-icon icon="mdi:shield-alert-outline"></ha-icon>${this._paragraph("escalationSafety")}</div>
        `)}

        ${this._renderSection("actionable", "mdi:gesture-tap-button", html`
          ${this._paragraph("actionableIntro")}
          ${this._block("actionableOptionalTitle", "actionableOptionalBody")}
          ${this._block("disarmActionTitle", "disarmActionBody")}
          ${this._block("durableActionsTitle", "durableActionsBody")}
          ${this._block("noPinActionsTitle", "noPinActionsBody")}
          ${this._block("sosActionsTitle", "sosActionsBody")}
          ${this._block("openRubiseTitle", "openRubiseBody")}
          <div class="comparison">
            <div class="comparison-item">${this._block("compatibilityTitle", "compatibilityBody")}</div>
            <div class="comparison-item">${this._block("replaceIncidentTitle", "replaceIncidentBody")}</div>
            <div class="comparison-item">${this._block("clearReplaceTitle", "clearReplaceBody")}</div>
          </div>
          <div class="banner warning"><ha-icon icon="mdi:shield-key-outline"></ha-icon>${this._paragraph("actionSecurityWarning")}</div>
        `)}

        ${this._renderSection("editor", "mdi:message-text-outline", html`
          ${this._paragraph("editorIntro")}
          ${this._block("languageTemplatesTitle", "languageTemplatesBody")}
          ${this._block("deviceTemplatesTitle", "deviceTemplatesBody")}
          ${this._renderCode(this._label("notificationsHelp.content.templateFallbackDiagram"), "fallback")}
          ${this._block("editorDeliveryTitle", "editorDeliveryBody")}
          ${this._block("editorReceiptTitle", "editorReceiptBody")}
          ${this._block("placeholderTitle", "placeholderBody")}
          ${this._block("validationTitle", "validationBody")}
          ${this._block("writingTitle", "writingBody")}
        `)}

        ${this._renderSection("history", "mdi:history", html`
          ${this._paragraph("historyIntro")}
          <div class="reference-table">
            ${["accepted", "failed", "skipped", "pending", "interrupted"].map(id => html`
              <div class="reference-row">
                <div class="reference-term">${this._label(`notificationsHelp.historyResults.${id}.title`)}</div>
                <p>${this._label(`notificationsHelp.historyResults.${id}.description`)}</p>
              </div>
            `)}
          </div>
          ${this._block("historyGroupsTitle", "historyGroupsBody")}
          ${this._block("historyReceiptsTitle", "historyReceiptsBody")}
          ${this._block("historyDismissedTitle", "historyDismissedBody")}
          ${this._block("historyRetentionTitle", "historyRetentionBody")}
          ${this._block("historyPrivacyTitle", "historyPrivacyBody")}
        `)}

        ${this._renderSection("testing", "mdi:test-tube", this._renderTesting())}
        ${this._renderSection("troubleshooting", "mdi:lifebuoy", this._renderTroubleshooting())}

        ${this._renderSection("security", "mdi:shield-lock-outline", html`
          ${this._paragraph("securityIntro")}
          <ul>
            <li>${this._label("notificationsHelp.security.pin")}</li>
            <li>${this._label("notificationsHelp.security.tokens")}</li>
            <li>${this._label("notificationsHelp.security.receipts")}</li>
            <li>${this._label("notificationsHelp.security.coordinates")}</li>
            <li>${this._label("notificationsHelp.security.sharedDevices")}</li>
          </ul>
        `)}
      </div>
    `;
  }

  render() {
    try {
      return this._renderContent();
    } catch (_) {
      return html`
        <div class="error-state">
          <ha-alert alert-type="warning">
            ${this._label("notificationsHelp.unavailable")}
            ${" "}${this._label("notificationsHelp.deliveryUnaffected")}
          </ha-alert>
        </div>
      `;
    }
  }
}

if (!customElements.get("home-alarm-notification-help")) {
  customElements.define("home-alarm-notification-help", HomeAlarmNotificationHelp);
}
