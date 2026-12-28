export {};

import "./rubise_button.js?v=5";
import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./form_controls.js?v=12";

import { formatApiError, formatDateTime, getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./mqtt_sensor_wizard.js?v=10";

const { LitElement, html, css } = getLit();

const MQTT_SCHEMA = "rubise_home_alarm_mqtt_v1";

class HomeAlarmMqttManager extends LitElement {
  static properties = {
    hass:                    { attribute: false },
    config:                  { attribute: false },
    t:                       { attribute: false },
    language:                { attribute: false },
    supportedPanelLanguages: { attribute: false },
    clockFormat:             { attribute: false },
    _section:                { state: true },
    _error:                  { state: true },
    _actionMessage:          { state: true },
    _busyAction:             { state: true },
    _helpPlatform:           { state: true },
    _helpCommand:            { state: true },
    _helpReaderId:           { state: true },
    _helpBindingId:          { state: true },
    _copyStatus:             { state: true },
    _diagStatus:             { state: true },
    _diagBindings:           { state: true },
    _diagEvents:             { state: true },
    _diagBindingId:          { state: true },
    _diagPayload:            { state: true },
    _diagRetained:           { state: true },
    _diagQos:                { state: true },
    _diagDuration:           { state: true },
    _diagScope:              { state: true },
    _diagEvaluation:         { state: true },
    _diagLoading:            { state: true },
    _expandedReaders:        { state: true },
    _mqttWizard:             { state: true },
    _diagTopic:              { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; width: 100%; max-width: 100%; min-width: 0; }
    :host *, :host *::before, :host *::after { box-sizing: border-box; }
    ha-card {
      width: 100%;
      max-width: 100%;
      min-width: 0;
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      overflow: hidden;
    }
    .mqtt-sensor-row {
      display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-2) var(--rubise-space-3);
      align-items: center; padding: var(--rubise-space-3) var(--rubise-space-4); border-top: 1px solid var(--rubise-border);
    }
    .mqtt-sensor-row:first-child { border-top: 0; }
    .mqtt-sensor-main { display: grid; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
    .mqtt-sensor-row .chip-row { display: flex; gap: 4px; flex-wrap: wrap; grid-column: 1 / -1; }
    .mqtt-sensor-row .button-row { grid-row: 1; grid-column: 2; }
    .get-started-list { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--rubise-space-2); }
    .get-started-list li { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--rubise-space-2); align-items: center; }
    .get-started-list li > span { display: grid; gap: 2px; min-width: 0; }
    .check-ok { color: var(--rubise-success, #2ea043); }
    .check-todo { color: var(--rubise-text-2); }
    .link-button { color: var(--rubise-accent, var(--primary-color)); font: var(--rubise-font-meta); }
    @media (max-width: 600px) { .get-started-list li { grid-template-columns: auto minmax(0, 1fr); } .get-started-list li > :last-child { grid-column: 2; } }
    .payload-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: var(--rubise-space-2); }
    .advanced-block { margin: var(--rubise-space-3) 0; }
    .advanced-block > summary { cursor: pointer; font: var(--rubise-font-label); padding: var(--rubise-space-2) 0; }
    @media (max-width: 600px) {
      .mqtt-sensor-row { grid-template-columns: 1fr; }
      .mqtt-sensor-row .button-row { grid-row: auto; grid-column: 1; }
    }
    .mqtt-page {
      width: min(100%, 1360px);
      min-width: 0;
      margin: 0 auto;
      overflow-x: hidden;
      display: grid;
      gap: var(--rubise-space-4);
    }

    /* ── Page header ────────────────────────────────────────── */
    .summary-strip {
      display: grid;
      grid-template-columns: repeat(6, minmax(0, 1fr));
      margin: 0 var(--rubise-space-5) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      overflow: hidden;
    }
    .summary-item {
      min-width: 0;
      padding: 10px 14px;
      border-left: 1px solid var(--rubise-border-soft);
    }
    .summary-item:first-child { border-left: 0; }
    .summary-value {
      display: block;
      color: var(--rubise-text);
      font-size: 15px;
      font-weight: 600;
      line-height: 1.2;
      font-variant-numeric: tabular-nums;
      overflow-wrap: anywhere;
    }
    .summary-label {
      display: block;
      margin-top: 3px;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }

    /* ── Section navigation ─────────────────────────────────── */
    .section-nav {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      width: auto;
      max-width: 100%;
      margin: 0 var(--rubise-space-5) var(--rubise-space-4);
      padding: 4px;
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
    }
    .section-btn {
      flex: 0 1 auto;
      min-width: 0;
      max-width: 100%;
      min-height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      border: 0;
      border-radius: var(--rubise-radius-sm);
      background: transparent;
      color: var(--rubise-text-2);
      padding: 7px 12px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .section-btn:hover { color: var(--rubise-text); background: var(--rubise-surface-hover); }
    .section-btn.active {
      color: var(--rubise-accent-text);
      background: var(--rubise-surface);
      box-shadow: var(--rubise-shadow-sm);
    }
    .section-btn ha-icon {
      --mdc-icon-size: 17px;
      flex: 0 0 auto;
    }
    .modern-nav {
      align-items: center;
      align-content: flex-start;
      justify-content: flex-start;
    }
    .modern-nav .utility-tab { margin-left: 0; }
    .mobile-section-select { display: none; padding: 0 var(--rubise-space-4) var(--rubise-space-4); }
    .mobile-section-select select { width: 100%; }
    .tab-error { margin: 0 var(--rubise-space-5) var(--rubise-space-4); }

    /* ── Tab shell ──────────────────────────────────────────── */
    .tab-shell { min-width: 0; }
    .tab-heading {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-4) var(--rubise-space-5);
      border-bottom: 1px solid var(--rubise-border);
    }
    .tab-heading-copy { min-width: 0; display: grid; gap: 2px; }
    .tab-heading h2 {
      margin: 0;
      font: var(--rubise-font-card-title);
      color: var(--rubise-text);
    }
    .tab-heading p {
      margin: 0;
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }
    .tab-heading .button-row { padding: 0; border: 0; }

    /* ── Structured sections ────────────────────────────────── */
    .modern-section {
      margin: var(--rubise-space-4) var(--rubise-space-5);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      overflow: hidden;
      background: var(--rubise-surface);
    }
    .modern-section + .modern-section { margin-top: 0; }
    .modern-section-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      background: var(--rubise-surface-inset);
      border-bottom: 1px solid var(--rubise-border-soft);
    }
    .modern-section-head h3 {
      margin: 0;
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
    }
    .modern-section-head p {
      margin: 3px 0 0;
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    .modern-section-body { min-width: 0; }
    /* Rows pad themselves; give other section content the same inset. */
    .modern-section-body > :not(.field-row):not(.mqtt-setting-row):not(.mqtt-sensor-row):not(.diag-row) { margin-left: var(--rubise-space-4); margin-right: var(--rubise-space-4); }
    .modern-section-body > :last-child:not(.field-row):not(.mqtt-setting-row):not(.mqtt-sensor-row):not(.diag-row) { margin-bottom: var(--rubise-space-4); }
    .modern-section .field-row:first-child,
    .modern-section .mqtt-setting-row:first-child { border-top: 0; }
    .overview-modern {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-4) var(--rubise-space-5) 0;
    }
    .overview-modern .modern-section { margin: 0; }
    .overview-modern .modern-section.wide { grid-column: 1 / -1; }
    .overview-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 1px;
      background: var(--rubise-border);
      border-top: 1px solid var(--rubise-border);
    }
    .key-value-list { display: grid; }
    .key-value-row {
      display: grid;
      grid-template-columns: minmax(120px, .8fr) minmax(0, 1.2fr);
      gap: var(--rubise-space-4);
      padding: 9px var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
      min-width: 0;
    }
    .key-value-row:first-child { border-top: 0; }
    .key-value-row span { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .key-value-row strong { color: var(--rubise-text); font-weight: 600; font-size: 13px; overflow-wrap: anywhere; }
    .collapsible-section > summary {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      cursor: pointer;
      list-style: none;
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      font: var(--rubise-font-label);
      font-weight: 600;
    }
    .collapsible-section > summary::-webkit-details-marker { display: none; }
    .collapsible-section > summary::after {
      content: "\\25BE";
      margin-left: auto;
      color: var(--rubise-text-2);
      transition: transform var(--rubise-transition);
    }
    .collapsible-section:not([open]) > summary::after { transform: rotate(-90deg); }
    .collapsible-section[open] > summary { border-bottom: 1px solid var(--rubise-border-soft); }
    .danger-section { border-color: color-mix(in srgb, var(--rubise-warning) 45%, var(--rubise-border)); }
    .danger-section > summary { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .modern-actions {
      margin: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
    }
    .modern-actions.button-row { padding: var(--rubise-space-3) var(--rubise-space-4); border-top: 0; }
    .dependency-note {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-2);
      padding: 10px var(--rubise-space-4);
      font: var(--rubise-font-meta);
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }
    .dependency-note ha-icon { --mdc-icon-size: 17px; color: var(--rubise-accent-text); flex: 0 0 auto; }
    .muted-settings { opacity: .72; }
    .section-link {
      border: 0;
      background: transparent;
      color: var(--rubise-accent-text);
      font: inherit;
      font-size: 12.5px;
      font-weight: 600;
      cursor: pointer;
      padding: 0;
    }
    .section-link:focus-visible,
    .section-btn:focus-visible,
    .reader-expand:focus-visible {
      outline: none;
      box-shadow: var(--rubise-focus-ring);
    }
    .grouped-settings > .field-row,
    .grouped-settings > .mqtt-setting-row {
      margin-left: var(--rubise-space-5);
      margin-right: var(--rubise-space-5);
      padding-left: var(--rubise-space-4);
      padding-right: var(--rubise-space-4);
      border-left: 1px solid var(--rubise-border-soft);
      border-right: 1px solid var(--rubise-border-soft);
      background: var(--rubise-surface);
    }
    .grouped-settings > .field-row:nth-of-type(even),
    .grouped-settings > .mqtt-setting-row:nth-of-type(even) { background: var(--rubise-surface-inset); }
    .grouped-settings > .button-row { margin: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5); }

    /* ── Setting rows ───────────────────────────────────────── */
    .field-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .field-row > div:first-child { min-width: 0; }
    .field-label {
      font: var(--rubise-font-label);
      color: var(--rubise-text);
    }
    .field-desc {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      margin-top: 2px;
    }
    .topic-input { width: 100%; max-width: 480px; min-width: 0; }
    .field-input { width: 112px; max-width: 100%; min-width: 0; }
    .sources-input { width: 100%; max-width: 360px; min-width: 0; }
    .mqtt-setting-row {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      gap: var(--rubise-space-6);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .mqtt-setting-copy { min-width: 0; }
    .mqtt-setting-control {
      min-width: 0;
      display: flex;
      justify-content: flex-end;
    }
    .mqtt-setting-control > rubise-textfield,
    .mqtt-setting-control > select { width: 100%; }

    /* ── Choice groups ──────────────────────────────────────── */
    .mqtt-choice-group {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--rubise-space-2);
      width: 100%;
      min-width: 0;
    }
    /* Directly in a section it has side margins, so a full width would run past the card. */
    .modern-section-body > .mqtt-choice-group { width: auto; margin-top: var(--rubise-space-4); margin-bottom: var(--rubise-space-2); }
    .mqtt-choice-group.columns-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .mqtt-choice-option {
      appearance: none;
      min-width: 0;
      min-height: 46px;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-2);
      padding: 8px 10px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      color: var(--rubise-text-2);
      font: inherit;
      text-align: left;
      cursor: pointer;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .mqtt-choice-option:hover {
      border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border));
      color: var(--rubise-text);
    }
    .mqtt-choice-option:focus-visible {
      outline: none;
      box-shadow: var(--rubise-focus-ring);
    }
    .mqtt-choice-option.selected {
      border-color: color-mix(in srgb, var(--rubise-accent) 55%, var(--rubise-border));
      background: var(--rubise-accent-tint);
      color: var(--rubise-text);
    }
    .mqtt-choice-option > ha-icon { --mdc-icon-size: 18px; color: currentColor; }
    .mqtt-choice-option.selected > ha-icon:first-child { color: var(--rubise-accent-text); }
    .mqtt-choice-label {
      min-width: 0;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.25;
      overflow-wrap: anywhere;
    }
    .mqtt-choice-check {
      --mdc-icon-size: 16px !important;
      color: var(--rubise-accent-text) !important;
    }
    .mqtt-managed-source-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: var(--rubise-space-2);
      width: 100%;
    }
    .source-filter-item,
    .mqtt-managed-source-item {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 36px;
      padding: 8px 10px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text);
      background: var(--rubise-surface-inset);
      font-size: 13px;
      cursor: pointer;
      user-select: none;
      min-width: 0;
    }
    .source-filter-item input,
    .mqtt-managed-source-item input {
      width: 16px;
      height: 16px;
      margin: 0;
      accent-color: var(--rubise-accent);
      flex: 0 0 auto;
    }
    .source-filter-item span,
    .mqtt-managed-source-item span { min-width: 0; line-height: 1.25; }

    /* ── Notes / banners / actions ──────────────────────────── */
    .warning-list {
      display: flex;
      flex-direction: column;
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .warning-row {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-2);
      padding: 10px 12px;
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-warning-tint);
      color: var(--rubise-warning-text);
      font: var(--rubise-font-meta);
    }
    .warning-row ha-icon { --mdc-icon-size: 18px; color: var(--rubise-warning-text); flex: 0 0 auto; }
    .info-banner {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-2);
      margin: 0 var(--rubise-space-4) var(--rubise-space-3);
      padding: 10px 12px;
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .info-banner ha-icon { --mdc-icon-size: 17px; flex: 0 0 auto; }
    .info-banner > span,
    .warning-row > :last-child,
    .feature-subtitle,
    .field-label,
    .field-desc,
    .empty-note {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .button-row {
      display: flex;
      gap: var(--rubise-space-2);
      align-items: center;
      flex-wrap: wrap;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .status-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 24px;
      padding: 2px 10px;
      border-radius: var(--rubise-radius-pill);
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
      white-space: nowrap;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
    }
    .status-pill.good { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .status-pill.warn { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .empty-note {
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
    }
    pre {
      margin: 0;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
      max-width: 100%;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: break-word;
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 12px;
      line-height: 1.45;
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
    }
    ha-alert { display: block; margin: 0 var(--rubise-space-4) var(--rubise-space-3); }

    /* ── Tag readers ────────────────────────────────────────── */
    .mqtt-reader-list { border-top: 1px solid var(--rubise-border-soft); }
    .mqtt-reader-card { background: var(--rubise-surface); }
    .mqtt-reader-card + .mqtt-reader-card { border-top: 1px solid var(--rubise-border-soft); }
    .mqtt-reader-card.modern-reader { border-bottom: 1px solid var(--rubise-border-soft); }
    .mqtt-reader-card.modern-reader:last-child { border-bottom: 0; }
    .mqtt-reader-header {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-4);
      padding: var(--rubise-space-3) var(--rubise-space-4);
    }
    .mqtt-reader-summary {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .mqtt-reader-summary > ha-icon {
      --mdc-icon-size: 20px;
      width: 36px;
      height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: var(--rubise-radius-sm);
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }
    .mqtt-reader-title-line {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
      min-width: 0;
    }
    .mqtt-reader-title {
      color: var(--rubise-text);
      font: var(--rubise-font-label);
      font-weight: 600;
      overflow-wrap: anywhere;
    }
    .mqtt-reader-meta {
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      margin-top: 2px;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .mqtt-reader-meta-row {
      display: flex;
      align-items: center;
      gap: 6px 10px;
      flex-wrap: wrap;
    }
    .mqtt-reader-topic {
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      overflow-wrap: anywhere;
      word-break: break-word;
    }
    .mqtt-reader-group { border-top: 1px solid var(--rubise-border-soft); }
    .mqtt-reader-group-title {
      padding: 9px var(--rubise-space-4);
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      background: var(--rubise-surface-inset);
    }
    .reader-actions,
    .mqtt-footer-actions {
      display: flex;
      justify-content: space-between;
      gap: var(--rubise-space-2);
      align-items: center;
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
      flex-wrap: wrap;
    }
    .reader-actions { justify-content: flex-end; }
    ha-alert > .reader-actions { justify-content: flex-start; padding: var(--rubise-space-2) 0 0; border-top: 0; }
    .mqtt-reader-actions {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: var(--rubise-space-2);
      padding: 10px var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
      flex-wrap: wrap;
    }
    .reader-expand {
      width: 36px;
      height: 36px;
      display: inline-grid;
      place-items: center;
      border: 1px solid var(--rubise-border);
      border-radius: 50%;
      background: transparent;
      color: var(--rubise-text-2);
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .reader-expand:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .reader-expand ha-icon { --mdc-icon-size: 19px; }
    .reader-head-actions { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; }
    .reader-edit-body { border-top: 1px solid var(--rubise-border-soft); background: var(--rubise-surface-inset); }
    .reader-technical-id {
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      color: var(--rubise-text-3);
      font-size: 11px;
      overflow-wrap: anywhere;
    }
    .reader-empty {
      margin: var(--rubise-space-4) var(--rubise-space-5);
      padding: var(--rubise-space-6) var(--rubise-space-4);
      text-align: center;
      border: 1px dashed var(--rubise-border);
      border-radius: var(--rubise-radius-md);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .reader-empty ha-icon { --mdc-icon-size: 30px; color: var(--rubise-text-3); }

    /* ── Help ───────────────────────────────────────────────── */
    .help-stack {
      display: flex;
      flex-direction: column;
      padding: 0 0 var(--rubise-space-4);
    }
    .help-section {
      border-top: 1px solid var(--rubise-border-soft);
      background: var(--rubise-surface);
    }
    .help-section:first-child { border-top: 0; }
    .help-section summary {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      padding: 13px var(--rubise-space-5);
      color: var(--rubise-text);
      font: var(--rubise-font-label);
      font-weight: 600;
      white-space: normal;
      overflow-wrap: anywhere;
      cursor: pointer;
      list-style: none;
    }
    .help-section summary:hover { background: var(--rubise-surface-inset); }
    .help-section summary::-webkit-details-marker { display: none; }
    .help-section summary::after {
      content: "\\25BE";
      margin-left: auto;
      color: var(--rubise-text-2);
      transition: transform var(--rubise-transition);
    }
    .help-section:not([open]) summary::after { transform: rotate(-90deg); }
    .help-section summary ha-icon { --mdc-icon-size: 19px; color: var(--rubise-accent-text); }
    .help-body {
      padding: 4px var(--rubise-space-5) var(--rubise-space-4);
      color: var(--rubise-text-2);
      font: var(--rubise-font-body);
      font-size: 13px;
    }
    .help-body p { margin: 0 0 10px; }
    .help-body p:last-child { margin-bottom: 0; }
    .help-body code,
    .help-inline-code {
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 12.5px;
      color: var(--rubise-text);
      background: var(--rubise-neutral-tint);
      border-radius: 4px;
      padding: 1px 5px;
      overflow-wrap: anywhere;
    }
    .help-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 0;
      margin: 10px 0;
    }
    .help-note {
      display: grid;
      grid-template-columns: minmax(160px, 0.7fr) minmax(0, 1.3fr);
      gap: var(--rubise-space-4);
      padding: 10px 0;
      border-top: 1px solid var(--rubise-border-soft);
      background: transparent;
      min-width: 0;
    }
    .help-note strong {
      display: block;
      color: var(--rubise-text);
      font-weight: 600;
      margin-bottom: 0;
    }
    .help-controls {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      gap: var(--rubise-space-6);
      align-items: end;
      margin: 0;
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .help-control {
      display: flex;
      flex-direction: column;
      gap: 5px;
      min-width: 0;
    }
    .help-control > span {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .help-control select { width: 100%; }
    .help-code {
      margin: 10px 0;
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      overflow: hidden;
      background: var(--rubise-surface-inset);
    }
    .help-code-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 7px 10px;
      border-bottom: 1px solid var(--rubise-border-soft);
      color: var(--rubise-text);
      font-size: 12px;
      font-weight: 600;
    }
    .help-code-head button {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      border: 0;
      border-radius: var(--rubise-radius-xs);
      background: transparent;
      color: var(--rubise-accent-text);
      cursor: pointer;
      font: inherit;
      font-size: 12px;
      font-weight: 600;
      padding: 4px 8px;
    }
    .help-code-head button:hover { background: var(--rubise-accent-tint); }
    .help-code-head ha-icon { --mdc-icon-size: 16px; }
    .help-code pre {
      border: 0;
      padding: 10px 12px;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: break-word;
      background: transparent;
    }
    .help-table {
      display: grid;
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr) minmax(0, 0.55fr) minmax(0, 1.6fr);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      overflow: hidden;
      margin: 10px 0;
    }
    .help-table > div {
      padding: 8px 10px;
      border-bottom: 1px solid var(--rubise-border-soft);
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .help-table > div:nth-last-child(-n + 4) { border-bottom: 0; }
    .help-table-head {
      color: var(--rubise-text);
      font-weight: 600;
      background: var(--rubise-surface-inset);
    }
    .help-list { margin: 8px 0; padding-left: 20px; }
    .help-list li { margin: 4px 0; }
    .help-status {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: var(--rubise-text-2);
      font-size: 12px;
      min-height: 20px;
    }
    .help-status.good { color: var(--rubise-success-text); }
    .help-status.warn { color: var(--rubise-warning-text); }

    /* ── Diagnostics ────────────────────────────────────────── */
    .diag-stack { display:flex; flex-direction:column; padding:0 0 16px; }
    .diag-panel { border-top:1px solid var(--rubise-border-soft); }
    .diag-panel-head { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:12px 20px; background:var(--rubise-surface-inset); }
    .diag-panel-title { font: var(--rubise-font-label); font-weight:600; color:var(--rubise-text); }
    .diag-panel-body { padding:0; }
    .diag-health { display:flex; flex-direction:column; }
    .diag-stat { display:grid; grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr); gap:24px; align-items:center; padding:10px 20px; border-top:1px solid var(--rubise-border-soft); min-width:0; }
    .diag-stat:first-child { border-top:0; }
    .diag-stat span { color:var(--rubise-text-2); font: var(--rubise-font-meta); }
    .diag-stat strong { color:var(--rubise-text); font-weight:600; overflow-wrap:anywhere; }
    .diag-bindings { display:flex; flex-direction:column; }
    .diag-binding { padding:12px 20px; border-top:1px solid var(--rubise-border-soft); min-width:0; }
    .diag-binding:first-child { border-top:0; }
    .diag-binding-top { display:flex; align-items:flex-start; justify-content:space-between; gap:8px; flex-wrap:wrap; }
    .diag-binding-name { font-weight:600; color:var(--rubise-text); }
    .diag-meta { color:var(--rubise-text-2); font: var(--rubise-font-meta); overflow-wrap:anywhere; }
    .diag-actions { display:flex; gap:8px; flex-wrap:wrap; padding:10px 20px; margin:0; border-top:1px solid var(--rubise-border-soft); }
    .diag-binding .diag-actions { padding:10px 0 0; margin-top:10px; border-top:0; }
    .diag-controls { display:flex; flex-direction:column; }
    .diag-control { display:grid; grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr); gap:24px; align-items:center; min-width:0; padding:10px 20px; border-top:1px solid var(--rubise-border-soft); }
    .diag-control:first-child { border-top:0; }
    .diag-control > span { font: var(--rubise-font-label); color:var(--rubise-text); }
    .diag-control select, .diag-control rubise-textfield { width:100%; }
    .diag-panel-body > .source-filter-item {
      width: auto;
      min-height: 44px;
      margin: 0;
      padding: 10px 20px;
      border: 0;
      border-top: 1px solid var(--rubise-border-soft);
      border-radius: 0;
      background: transparent;
    }
    .diag-events { display:flex; flex-direction:column; margin:0 20px 14px; border:1px solid var(--rubise-border-soft); border-radius:var(--rubise-radius-sm); overflow:hidden; }
    .diag-event { border-top:1px solid var(--rubise-border-soft); border-left:3px solid var(--rubise-accent); padding:11px 12px; min-width:0; }
    .diag-event:first-child { border-top:0; }
    .diag-event.rejected { border-left-color:var(--rubise-danger); }
    .diag-event.accepted { border-left-color:var(--rubise-success); }
    .diag-event-head { display:flex; justify-content:space-between; gap:10px; flex-wrap:wrap; }
    .diag-event-topic { color:var(--rubise-text); font-weight:600; overflow-wrap:anywhere; }
    .diag-payload { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; margin-top:9px; }
    .diag-payload > div { background:var(--rubise-surface-inset); border-radius:var(--rubise-radius-xs); padding:8px; min-width:0; overflow-wrap:anywhere; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .diag-payload code { white-space:pre-wrap; word-break:break-word; color: var(--rubise-text); }
    .diag-trace { display:grid; grid-template-columns:minmax(150px,1fr) minmax(100px,.5fr); gap:1px; margin-top:10px; background:var(--rubise-border-soft); border:1px solid var(--rubise-border-soft); border-radius:var(--rubise-radius-xs); overflow:hidden; }
    .diag-trace > div { background:var(--rubise-surface); padding:6px 8px; font-size:12px; }
    .diag-warning { margin:10px 20px; padding:9px 11px; border-radius:var(--rubise-radius-sm); background:var(--rubise-warning-tint); color:var(--rubise-warning-text); font: var(--rubise-font-meta); }

    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    /* ── Responsive ─────────────────────────────────────────── */
    @media (max-width: 1000px) {
      .overview-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .summary-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .summary-item:nth-child(4) { border-left: 0; }
      .summary-item:nth-child(n + 4) { border-top: 1px solid var(--rubise-border-soft); }
    }
    @media (max-width: 900px) {
      .diag-payload { grid-template-columns: 1fr; }
      .diag-trace { grid-template-columns: 1fr; background: transparent; gap: 0; }
      .diag-trace > div { border-bottom: 1px solid var(--rubise-border-soft); }
      .diag-trace > div:last-child { border-bottom: 0; }
    }
    @media (max-width: 760px) {
      .section-btn { flex: 1 1 calc(50% - 4px); }
      .overview-modern { grid-template-columns: 1fr; }
      .overview-modern .modern-section.wide { grid-column: auto; }
    }
    @media (max-width: 720px) {
      .summary-strip { margin: 0 var(--rubise-space-4) var(--rubise-space-3); grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .summary-item:nth-child(odd) { border-left: 0; }
      .summary-item:nth-child(n + 3) { border-top: 1px solid var(--rubise-border-soft); }
      .modern-nav { display: none; }
      .mobile-section-select { display: block; }
      .tab-heading { padding: var(--rubise-space-4); flex-direction: column; }
      .tab-heading .button-row { width: 100%; padding: 0; }
      .modern-section { margin-left: var(--rubise-space-3); margin-right: var(--rubise-space-3); }
      .overview-modern { padding-left: var(--rubise-space-3); padding-right: var(--rubise-space-3); }
      .modern-actions { margin-left: var(--rubise-space-3); margin-right: var(--rubise-space-3); }
      .key-value-row { grid-template-columns: 1fr; gap: 4px; }
      .grouped-settings > .field-row,
      .grouped-settings > .mqtt-setting-row { margin-left: var(--rubise-space-3); margin-right: var(--rubise-space-3); }
      .grouped-settings > .button-row { margin-left: var(--rubise-space-3); margin-right: var(--rubise-space-3); }
      .tab-error { margin: 0 var(--rubise-space-4) var(--rubise-space-3); }
      .section-nav { margin: 0 var(--rubise-space-3) var(--rubise-space-3); }
      .field-row {
        align-items: stretch;
        flex-direction: column;
      }
      .mqtt-setting-row {
        grid-template-columns: 1fr;
        gap: 8px;
      }
      .mqtt-setting-control { justify-content: stretch; }
      .mqtt-managed-source-grid { grid-template-columns: 1fr; }
      .field-row ha-switch { align-self: flex-start; }
      .topic-input,
      .field-input,
      .sources-input { width: 100%; }
      .help-stack { padding: 0 0 12px; }
      .help-section summary,
      .help-body,
      .help-controls { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .help-note,
      .help-controls,
      .diag-stat,
      .diag-control { grid-template-columns: 1fr; gap: 6px; }
      .help-table { grid-template-columns: 1fr; }
      .help-table > div { border-bottom: 0; padding: 4px 10px; }
      .help-table > div:nth-child(4n + 1) {
        padding-top: 10px;
        border-top: 1px solid var(--rubise-border-soft);
        font-weight: 600;
        color: var(--rubise-text);
      }
      .help-table > div:first-child { border-top: 0; }
      .help-table-head { display: none; }
      .diag-stack { padding:0 0 12px; }
      .diag-payload { grid-template-columns:1fr; }
      .diag-panel-head, .diag-stat, .diag-binding, .diag-actions, .diag-control,
      .diag-panel-body > .source-filter-item { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .diag-events { margin: 0 var(--rubise-space-4) 12px; }
      .diag-warning { margin-left: var(--rubise-space-4); margin-right: var(--rubise-space-4); }
      .mqtt-reader-header { grid-template-columns: 1fr; }
      .mqtt-reader-header ha-switch { justify-self: start; }
      .mqtt-reader-summary { grid-template-columns: 1fr; gap: 6px; }
      .mqtt-reader-summary > ha-icon { display: none; }
      .reader-actions { justify-content: flex-start; }
      .mqtt-reader-actions { justify-content: flex-start; }
      .reader-empty { margin: var(--rubise-space-3); }
    }
    @media (max-width: 560px) {
      .overview-grid { grid-template-columns: 1fr; }
      .diag-health { grid-template-columns: 1fr; }
      .diag-panel-head { align-items: flex-start; flex-wrap: wrap; }
      .mqtt-choice-group,
      .mqtt-choice-group.columns-3 { grid-template-columns: 1fr; }
    }
    @media (max-width: 420px) {
      .summary-strip { grid-template-columns: 1fr; }
      .summary-item { border-left: 0; border-top: 1px solid var(--rubise-border-soft); }
      .summary-item:first-child { border-top: 0; }
      .section-btn {
        flex-basis: 100%;
        justify-content: flex-start;
      }
    }
    @media (min-width: 721px) and (max-width: 980px) {
      .mqtt-setting-row {
        grid-template-columns: 1fr;
        gap: 8px;
      }
      .mqtt-setting-control { justify-content: stretch; }
      .mqtt-managed-source-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

  `);

  constructor() {
    super();
    this._section = "overview";
    this._error = null;
    this._actionMessage = null;
    this._busyAction = null;
    this._helpPlatform = "powershell";
    this._helpCommand = "DISARM";
    this._helpReaderId = "";
    this._helpBindingId = "";
    this._copyStatus = "";
    this._diagStatus = {};
    this._diagBindings = [];
    this._diagEvents = [];
    this._diagBindingId = "";
    this._diagPayload = "ON";
    this._diagRetained = false;
    this._diagQos = 0;
    this._diagDuration = 5;
    this._diagScope = "configured";
    this._diagTopic = "";
    this._mqttWizard = null;
    this._diagEvaluation = null;
    this._diagLoading = false;
    this._diagPoll = null;
    this._diagEpoch = 0;
    this._diagRequest = null;
    this._expandedReaders = new Set();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._stopDiagnosticsPolling();
    this._diagEpoch += 1;
    if (this._diagStatus?.listening?.active) this.hass?.callApi("POST", "home_alarm/mqtt/diagnostics/stop", {}).catch(() => {});
  }

  _dispatch(section, data) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true,
      composed: true,
      detail: { section, data },
    }));
  }

  _mqttConfig() {
    return this.config?.mqtt ?? {};
  }

  _mqttStatus() {
    return this.config?.mqtt_status ?? {
      enabled: Boolean(this._mqttConfig().enabled),
      available: false,
      subscriptions: 0,
      last_error: "mqtt_manager_unavailable",
    };
  }

  _topicContext() {
    const mqtt = this._mqttConfig();
    const topics = mqtt.topics ?? {};
    const commands = mqtt.commands ?? {};
    const external = mqtt.external_sensor_events ?? {};
    return {
      availability: topics.availability ?? "home_alarm/availability",
      state: topics.state ?? "home_alarm/state",
      status: topics.status ?? "home_alarm/status",
      event: topics.event ?? "home_alarm/event",
      command: commands.topic ?? topics.command ?? "home_alarm/command",
      command_result: topics.command_result ?? "home_alarm/command_result",
      sensor_event: external.topic ?? topics.sensor_event ?? "home_alarm/sensor_event",
    };
  }

  _mqttBindings() {
    const sensors = this.config?.sensor_manager?.sensors ?? {};
    const bindings = [];
    Object.entries(sensors).forEach(([sensorId, sensor]) => {
      if (!sensor || typeof sensor !== "object") return;
      (sensor.bindings ?? []).forEach((binding, index) => {
        if (binding?.kind !== "mqtt_state") return;
        bindings.push({
          key: `${sensorId}:${binding.id || index}`,
          sensorId,
          sensor,
          binding,
          config: binding.config ?? {},
        });
      });
    });
    return bindings.sort((a, b) => String(a.sensor.sensor_name || a.sensorId)
      .localeCompare(String(b.sensor.sensor_name || b.sensorId)));
  }

  _selectedHelpReader() {
    const readers = this._mqttTagReaders();
    return readers.find(reader => reader.reader_id === this._helpReaderId) || readers[0] || null;
  }

  _selectedHelpBinding() {
    const bindings = this._mqttBindings();
    return bindings.find(binding => binding.key === this._helpBindingId) || bindings[0] || null;
  }

  _setPayloadPath(target, path, value) {
    const parts = String(path || "").split(".").map(part => part.trim()).filter(Boolean);
    if (!parts.length) return;
    let cursor = target;
    parts.forEach((part, index) => {
      if (index === parts.length - 1) {
        cursor[part] = value;
      } else {
        if (!cursor[part] || typeof cursor[part] !== "object" || Array.isArray(cursor[part])) cursor[part] = {};
        cursor = cursor[part];
      }
    });
  }

  _payloadList(value) {
    if (Array.isArray(value)) return value.map(item => String(item));
    return String(value ?? "").split(",").map(item => item.trim()).filter(Boolean);
  }

  _readerPayload(binding) {
    if (String(binding?.payload_format || "plain") !== "json") return "<TAG_UID>";
    const payload = {};
    this._setPayloadPath(payload, binding?.json_path || "credential", "<TAG_UID>");
    this._setPayloadPath(payload, binding?.event_id_path || "event_id", "scan-1");
    return JSON.stringify(payload);
  }

  _bindingPayload(bindingRecord, active = true) {
    if (!bindingRecord) return active ? "ON" : "OFF";
    const cfg = bindingRecord.config ?? {};
    const sensorType = String(bindingRecord.sensor?.sensor_type || "unknown").toLowerCase();
    const activeKeys = ["door", "window", "contact"].includes(sensorType)
      ? ["open_payloads", "active_payloads", "detected_payloads", "wet_payloads"]
      : ["active_payloads", "open_payloads", "detected_payloads", "wet_payloads"];
    const inactiveKeys = ["door", "window", "contact"].includes(sensorType)
      ? ["closed_payloads", "inactive_payloads", "clear_payloads", "dry_payloads"]
      : ["inactive_payloads", "closed_payloads", "clear_payloads", "dry_payloads"];
    const keys = active ? activeKeys : inactiveKeys;
    let stateValue = "";
    for (const key of keys) {
      const values = this._payloadList(cfg[key]);
      if (values.length) {
        stateValue = String(values[0]);
        break;
      }
    }
    stateValue ||= active ? "ON" : "OFF";
    if (String(cfg.payload_format || "text").toLowerCase() !== "json") return stateValue;
    const payload = {};
    this._setPayloadPath(payload, cfg.json_state_path || "state", stateValue);
    if (cfg.match_sensor_id) {
      this._setPayloadPath(payload, cfg.json_sensor_id_path || "id", cfg.match_sensor_id);
    }
    if (cfg.json_event_path) {
      const eventValue = ["door", "window", "contact"].includes(sensorType)
        ? "contact"
        : sensorType === "motion" || sensorType === "pir"
          ? "motion"
          : "activity";
      this._setPayloadPath(payload, cfg.json_event_path, eventValue);
    }
    if (cfg.json_name_path) {
      this._setPayloadPath(payload, cfg.json_name_path, bindingRecord.sensor?.sensor_name || bindingRecord.sensorId);
    }
    return JSON.stringify(payload);
  }

  _publishExample(topic, payload) {
    const host = "<BROKER_HOST>";
    const renderedPayload = String(payload ?? "");
    if (this._helpPlatform === "raw") return renderedPayload;
    const escaped = renderedPayload.replace(/'/g, "''");
    if (this._helpPlatform === "powershell") {
      return `.\\mosquitto_pub -h ${host} -p 1883 -t '${topic}' -m '${escaped}'`;
    }
    return `mosquitto_pub -h ${host} -p 1883 -t '${topic}' -m '${renderedPayload.replace(/'/g, `'\\''`)}'`;
  }

  _commandExample(command) {
    const topic = this._topicContext().command;
    const payload = {
      command,
      request_id: crypto.randomUUID(),
      expires_at: new Date(Date.now() + 30000).toISOString(),
      source: "manual_test",
    };
    if (!["PING", "STATUS"].includes(command)) payload.code = "<YOUR_PIN>";
    if (this._helpPlatform === "powershell") {
      const lines = [
        "$payload = @{",
        `  command = "${command}"`,
      ];
      if (payload.code) lines.push('  code = "<YOUR_PIN>"');
      lines.push('  request_id = [guid]::NewGuid().ToString()', '  expires_at = [DateTime]::UtcNow.AddSeconds(30).ToString("o")', '  source = "manual_test"', '} | ConvertTo-Json -Compress', "", `.\\mosquitto_pub -h <BROKER_HOST> -p 1883 -t '${topic}' -m $payload`);
      return lines.join("\n");
    }
    return this._publishExample(topic, JSON.stringify(payload));
  }

  _subscribeExample(topic) {
    if (this._helpPlatform === "raw") return topic;
    const executable = this._helpPlatform === "powershell" ? ".\\mosquitto_sub" : "mosquitto_sub";
    return `${executable} -h <BROKER_HOST> -p 1883 -t '${topic}' -v`;
  }

  async _copyHelpText(text, id) {
    const t = this.t || ((key) => key);
    try {
      if (id === "command-publish") text = this._commandExample(this._helpCommand);
      if (!navigator.clipboard?.writeText) throw new Error("clipboard_unavailable");
      await navigator.clipboard.writeText(String(text || ""));
      this._copyStatus = id;
      this._actionMessage = t("mqttManager.help.copySuccess");
      setTimeout(() => {
        if (this._copyStatus === id) this._copyStatus = "";
      }, 1800);
    } catch (_) {
      this._error = t("mqttManager.help.copyFailed");
    }
  }

  _renderHelpCode(id, label, code) {
    const t = this.t || ((key) => key);
    return html`
      <div class="help-code">
        <div class="help-code-head">
          <span>${label}</span>
          <button type="button" @click=${() => this._copyHelpText(code, id)} aria-label=${t("mqttManager.help.copyLabel", { label })}>
            <ha-icon icon=${this._copyStatus === id ? "mdi:check" : "mdi:content-copy"}></ha-icon>
            ${this._copyStatus === id ? t("mqttManager.help.copied") : t("mqttManager.help.copy")}
          </button>
        </div>
        <pre>${code}</pre>
      </div>
    `;
  }

  _renderHelpSection(icon, title, content, open = false) {
    return html`
      <details class="help-section" ?open=${open}>
        <summary><ha-icon icon=${icon}></ha-icon><span>${title}</span></summary>
        <div class="help-body">${content}</div>
      </details>
    `;
  }

  _diagnosticResultLabel(value) {
    const t = this.t || ((key) => key);
    const key = `mqtt.diagnostics.results.${String(value || "observed")}`;
    const translated = t(key);
    return translated === key ? String(value || "observed") : translated;
  }

  _renderDiagnosticTrace(pipeline = []) {
    const t = this.t || ((key) => key);
    if (!pipeline.length) return html``;
    return html`
      <div class="diag-trace">
        ${pipeline.map(stage => html`
          <div>${t(`mqtt.diagnostics.stages.${stage.stage}`) === `mqtt.diagnostics.stages.${stage.stage}` ? stage.stage : t(`mqtt.diagnostics.stages.${stage.stage}`)}</div>
          <div>${this._diagnosticResultLabel(stage.result)}</div>
        `)}
      </div>
    `;
  }

  _renderDiagnosticEvent(event) {
    const t = this.t || ((key) => key);
    const quoteWarning = !event.payload_hidden && /^"'.*'"$/s.test(String(event.payload_escaped_safe || ""));
    return html`
      <article class="diag-event ${event.result || ""}">
        <div class="diag-event-head">
          <div>
            <div class="diag-event-topic">${event.topic || t("common.unknown")}</div>
            <div class="diag-meta">${this._formatDiagTime(event.timestamp)} · ${t("mqtt.diagnostics.qos")} ${event.qos ?? 0} · ${event.retained ? t("mqtt.diagnostics.retained") : t("mqtt.diagnostics.notRetained")}</div>
          </div>
          <span class="status-pill ${event.result === "accepted" ? "ok" : event.result === "rejected" ? "error" : ""}">${this._diagnosticResultLabel(event.result)}</span>
        </div>
        ${Number(event.repeat_count || 0) > 1 ? html`<div class="diag-warning">${t("mqtt.diagnostics.identicalRepeated", { count: event.repeat_count })}</div>` : ""}
        <div class="diag-meta">
          ${event.sensor_name ? `${event.sensor_name} · ${event.sensor_type || "unknown"} · ` : ""}
          ${event.binding_id ? t("mqtt.diagnostics.bindingMatched", { id: event.binding_id }) : t("mqtt.diagnostics.noBindingMatched")}
        </div>
        <div class="diag-payload">
          <div><strong>${t("mqtt.diagnostics.rawPayload")}</strong><br><code>${event.payload_hidden ? t("mqtt.diagnostics.sensitivePayloadHidden") : (event.payload_preview_safe ?? "")}</code></div>
          <div><strong>${t("mqtt.diagnostics.escapedPayload")}</strong><br><code>${event.payload_hidden ? t("mqtt.diagnostics.sensitivePayloadHidden") : (event.payload_escaped_safe ?? "")}</code></div>
          <div><strong>${t("mqtt.diagnostics.hexPreview")}</strong><br><code>${event.payload_hidden ? t("mqtt.diagnostics.sensitivePayloadHidden") : (event.payload_hex_safe || t("common.none"))}</code></div>
          <div><strong>${t("mqtt.diagnostics.payloadLength")}</strong><br>${event.payload_length ?? 0} bytes</div>
          <div><strong>${t("mqtt.diagnostics.normalizedPayload")}</strong><br><code>${event.payload_hidden ? t("mqtt.diagnostics.sensitivePayloadHidden") : (event.normalized_preview_safe ?? t("common.none"))}</code></div>
          <div><strong>${t("mqtt.diagnostics.expectedValues")}</strong><br>${[...(event.expected_values_safe?.active || []), ...(event.expected_values_safe?.inactive || [])].join(" / ") || t("common.none")}</div>
          <div><strong>${t("mqtt.diagnostics.mappingResult")}</strong><br>${event.interpreted_state || event.reason || t("common.none")}</div>
          <div><strong>${t("mqtt.diagnostics.pipelineResult")}</strong><br>${event.pipeline_submitted ? t("mqtt.diagnostics.submittedToPipeline") : t("mqtt.diagnostics.notSubmittedToPipeline")}</div>
        </div>
        ${event.reason ? html`<div class="diag-warning"><strong>${t(`mqtt.diagnostics.reasons.${event.reason}`) === `mqtt.diagnostics.reasons.${event.reason}` ? event.reason : t(`mqtt.diagnostics.reasons.${event.reason}`)}</strong><div class="diag-meta">${event.reason}</div></div>` : ""}
        ${quoteWarning ? html`<div class="diag-warning">${t("mqtt.diagnostics.windowsQuoteWarning")}</div>` : ""}
        ${event.closest_binding ? html`<div class="diag-warning">${t("mqtt.diagnostics.closestTopic", { topic: event.closest_binding.topic })}</div>` : ""}
        ${this._renderDiagnosticTrace(event.pipeline)}
      </article>
    `;
  }

  _renderDiagnostics() {
    const t = this.t || ((key) => key);
    const status = this._diagStatus || {};
    const bindings = this._diagBindings || [];
    const selected = bindings.find(item => item.binding_id === this._diagBindingId) || bindings[0] || null;
    const commands = this._diagnosticCommands(selected);
    const listening = status.listening?.active;
    return html`
      <ha-card class="tab-shell">
        ${this._renderTabHeading(t("mqtt.diagnostics.title"), t("mqtt.diagnostics.description"))}
        <div class="info-banner">
          <ha-icon icon="mdi:stethoscope"></ha-icon>
          <span>${t("mqtt.diagnostics.description")}</span>
        </div>
        <div class="diag-stack">
          <section class="diag-panel">
            <div class="diag-panel-head"><div class="diag-panel-title">${t("mqtt.diagnostics.bridgeHealth")}</div><rubise-button outlined @click=${() => this._loadDiagnostics()}>${t("common.refresh")}</rubise-button></div>
            <div class="diag-panel-body diag-health">
              ${[
                [t("mqtt.diagnostics.bridge"), status.available ? t("common.available") : t("common.unavailable")],
                [t("mqtt.diagnostics.bridgeEnabled"), status.enabled ? t("common.yes") : t("common.no")],
                [t("mqtt.diagnostics.haMqtt"), status.home_assistant_mqtt_available ? t("common.available") : t("common.unavailable")],
                [t("mqtt.diagnostics.subscriptions"), status.subscriptions ?? 0],
                [t("mqtt.diagnostics.bindingSubscriptions"), status.sensor_binding_subscriptions ?? 0],
                [t("mqtt.diagnostics.tagSubscriptions"), status.tag_reader_subscriptions ?? 0],
                [t("mqtt.diagnostics.commandSubscription"), status.command_subscription_active ? t("common.active") : t("common.inactive")],
                [t("mqtt.diagnostics.lastMessage"), this._formatDiagTime(status.last_mqtt_message_observed)],
                [t("mqttReliability.queueDepth"), (status.queue_depths || []).reduce((sum, n) => sum + n, 0)],
                [t("mqttReliability.overflow"), status.queue_overflow || 0],
                [t("mqttReliability.duplicates"), status.duplicate_commands || 0],
                [t("mqttReliability.expired"), status.expired_commands || 0],
                [t("mqttReliability.cleanup"), status.pending_cleanup || 0],
              ].map(([label, value]) => html`<div class="diag-stat"><span>${label}</span><strong>${value}</strong></div>`)}
            </div>
          </section>

          <section class="diag-panel">
            <div class="diag-panel-head"><div class="diag-panel-title">${t("mqtt.diagnostics.activeBindings")}</div><span class="status-pill">${bindings.length}</span></div>
            <div class="diag-panel-body">
              ${bindings.length ? html`<div class="diag-bindings">${bindings.map(binding => html`
                <div class="diag-binding">
                  <div class="diag-binding-top">
                    <div><div class="diag-binding-name">${binding.sensor_name}</div><div class="diag-meta">${binding.sensor_type} · ${binding.payload_format}</div></div>
                    <span class="status-pill ${binding.health === "healthy" ? "ok" : binding.health === "binding_conflict" ? "error" : ""}">${t(`mqtt.diagnostics.health.${binding.health}`) === `mqtt.diagnostics.health.${binding.health}` ? binding.health : t(`mqtt.diagnostics.health.${binding.health}`)}</span>
                  </div>
                  ${status.sensor_snapshots?.[binding.sensor_id]?.retained ? html`<div class="diag-meta">${t("mqttReliability.retainedState")} · ${this._formatDiagTime(status.sensor_snapshots[binding.sensor_id].received_at)}</div>` : ""}
                  <div class="diag-meta"><strong>${t("mqtt.diagnostics.topic")}</strong><br>${binding.topic || t("common.none")}</div>
                  <div class="diag-meta">${t("mqtt.diagnostics.expectedActive")}: ${(binding.expected_values?.active || []).join(", ") || t("common.none")}</div>
                  <div class="diag-meta">${t("mqtt.diagnostics.expectedInactive")}: ${(binding.expected_values?.inactive || []).join(", ") || t("common.none")}</div>
                  <div class="diag-meta">${t("mqtt.diagnostics.lastResult")}: ${binding.runtime?.last_result || t("common.never")}</div>
                  <div class="diag-actions">
                    <rubise-button outlined @click=${() => { this._diagBindingId = binding.binding_id; this._diagPayload = binding.expected_values?.active?.[0] || "ON"; }}>${t("mqtt.diagnostics.inspect")}</rubise-button>
                    <rubise-button outlined @click=${() => { this._diagBindingId = binding.binding_id; this._diagScope = "selected_binding"; this._startDiagnosticsListener(); }}>${t("mqtt.diagnostics.listenNext")}</rubise-button>
                    <rubise-button outlined @click=${() => { this._diagBindingId = binding.binding_id; this._diagPayload = binding.expected_values?.active?.[0] || "ON"; this._evaluateDiagnosticPayload(); }}>${t("mqtt.diagnostics.testPayload")}</rubise-button>
                    <rubise-button outlined @click=${this._openSensors}>${t("mqtt.diagnostics.openSensor")}</rubise-button>
                  </div>
                </div>
              `)}</div>` : html`<ha-alert alert-type="info">${t("mqtt.diagnostics.noBindings")}</ha-alert>`}
            </div>
          </section>

          <section class="diag-panel">
            <div class="diag-panel-head"><div class="diag-panel-title">${t("mqtt.diagnostics.liveInspector")}</div><span class="status-pill ${listening ? "ok" : ""}">${listening ? t("mqtt.diagnostics.listening") : t("mqtt.diagnostics.notListening")}</span></div>
            <div class="diag-panel-body">
              <div class="diag-controls">
                <label class="diag-control"><span>${t("mqtt.diagnostics.scope")}</span><select class="ha-select" @change=${e => { this._diagScope = e.target.value; }}>
                  <option value="configured" ?selected=${this._diagScope === "configured"}>${t("mqtt.diagnostics.scopeConfigured")}</option>
                  <option value="selected_binding" ?selected=${this._diagScope === "selected_binding"}>${t("mqtt.diagnostics.scopeBinding")}</option>
                  <option value="all_rubise" ?selected=${this._diagScope === "all_rubise"}>${t("mqtt.diagnostics.scopeAllRubise")}</option>
                  <option value="selected_topic" ?selected=${this._diagScope === "selected_topic"}>${t("mqtt.diagnostics.scopeTopic")}</option>
                </select></label>
                ${this._diagScope === "selected_topic" ? html`<label class="diag-control"><span>${t("mqtt.diagnostics.topic")}</span><rubise-textfield .value=${this._diagTopic} placeholder="zigbee2mqtt/Front Door" @input=${e => { this._diagTopic = e.target.value; }}></rubise-textfield></label>` : ""}
                <label class="diag-control"><span>${t("mqtt.diagnostics.binding")}</span><select class="ha-select" @change=${e => { this._diagBindingId = e.target.value; }}>${bindings.map(binding => html`<option value=${binding.binding_id} ?selected=${binding.binding_id === this._diagBindingId}>${binding.sensor_name}</option>`)}</select></label>
                <label class="diag-control"><span>${t("mqtt.diagnostics.duration")}</span><select class="ha-select" @change=${e => { this._diagDuration = Number(e.target.value); }}>${[1,5,10,15].map(value => html`<option value=${value} ?selected=${this._diagDuration === value}>${t("mqtt.diagnostics.durationMinutes", { count: value })}</option>`)}</select></label>
              </div>
              <div class="diag-actions">
                <rubise-button raised ?disabled=${listening || this._diagLoading || (this._diagScope === "selected_topic" && !String(this._diagTopic || "").trim())} @click=${this._startDiagnosticsListener}>${t("mqtt.diagnostics.startListening")}</rubise-button>
                <rubise-button outlined ?disabled=${!listening} @click=${this._stopDiagnosticsListener}>${t("mqtt.diagnostics.stopListening")}</rubise-button>
                <rubise-button outlined @click=${this._clearDiagnostics}>${t("mqtt.diagnostics.clear")}</rubise-button>
              </div>
              ${listening ? html`<div class="diag-warning">${t("mqtt.diagnostics.listeningUntil", { time: this._formatDiagTime(status.listening?.expires_at) })}</div>` : ""}
              <div class="diag-events">${this._diagEvents.length ? this._diagEvents.map(event => this._renderDiagnosticEvent(event)) : html`<div class="diag-meta">${t("mqtt.diagnostics.noEvents")}</div>`}</div>
            </div>
          </section>

          <section class="diag-panel">
            <div class="diag-panel-head"><div class="diag-panel-title">${t("mqtt.diagnostics.testPayload")}</div><span class="status-pill">${t("mqtt.diagnostics.dryRun")}</span></div>
            <div class="diag-panel-body">
              <div class="diag-controls">
                <label class="diag-control"><span>${t("mqtt.diagnostics.binding")}</span><select class="ha-select" @change=${e => { this._diagBindingId = e.target.value; this._diagEvaluation = null; }}>${bindings.map(binding => html`<option value=${binding.binding_id} ?selected=${binding.binding_id === this._diagBindingId}>${binding.sensor_name}</option>`)}</select></label>
                <label class="diag-control"><span>${t("mqtt.diagnostics.rawPayload")}</span><rubise-textfield .value=${this._diagPayload} @input=${e => { this._diagPayload = e.target.value; }}></rubise-textfield></label>
                <label class="diag-control"><span>${t("mqtt.diagnostics.qos")}</span><select class="ha-select" @change=${e => { this._diagQos = Number(e.target.value); }}>${[0,1,2].map(value => html`<option value=${value} ?selected=${this._diagQos === value}>${value}</option>`)}</select></label>
              </div>
              <label class="source-filter-item"><input type="checkbox" .checked=${this._diagRetained} @change=${e => { this._diagRetained = e.target.checked; }}><span>${t("mqtt.diagnostics.simulateRetained")}</span></label>
              <div class="diag-actions"><rubise-button raised ?disabled=${!selected || this._diagLoading} @click=${this._evaluateDiagnosticPayload}>${t("mqtt.diagnostics.evaluate")}</rubise-button></div>
              ${this._diagEvaluation ? html`
                <div class="diag-warning"><strong>${this._diagEvaluation.accepted ? t("mqtt.diagnostics.wouldAccept") : t("mqtt.diagnostics.wouldReject")}</strong><br>${t("mqtt.diagnostics.noPublishNoAlarm")}</div>
                ${this._diagEvaluation.windows_cmd_surrounding_apostrophes ? html`<div class="diag-warning">${t("mqtt.diagnostics.windowsQuoteWarning")}</div>` : ""}
                <div class="diag-payload">
                  <div><strong>${t("mqtt.diagnostics.rawPayload")}</strong><br><code>${this._diagEvaluation.payload_escaped_safe}</code></div>
                  <div><strong>${t("mqtt.diagnostics.normalizedPayload")}</strong><br><code>${this._diagEvaluation.normalized_payload_safe ?? this._diagEvaluation.normalized_payload}</code></div>
                  <div><strong>${t("mqtt.diagnostics.expectedValues")}</strong><br>${[...(this._diagEvaluation.expected_values?.active || []), ...(this._diagEvaluation.expected_values?.inactive || [])].join(" / ")}</div>
                  <div><strong>${t("mqtt.diagnostics.mappingResult")}</strong><br>${this._diagEvaluation.interpreted_state || this._diagEvaluation.reason || t("common.none")}</div>
                </div>
                ${this._renderDiagnosticTrace(this._diagEvaluation.pipeline)}
              ` : ""}
              ${commands ? html`
                <h4>${t("mqtt.diagnostics.generatedCommands")}</h4>
                ${this._renderHelpCode("diag-cmd", t("mqtt.diagnostics.windowsCmd"), commands.cmd)}
                ${this._renderHelpCode("diag-powershell", "PowerShell", commands.powershell)}
                ${this._renderHelpCode("diag-posix", t("mqtt.diagnostics.linuxMac"), commands.posix)}
                <div class="diag-warning">${t("mqtt.diagnostics.windowsQuoteWarning")}</div>
              ` : ""}
            </div>
          </section>
        </div>
      </ha-card>
    `;
  }

  _updateMqtt(patch) {
    this._dispatch("mqtt", patch);
  }

  _updateMqttNested(section, patch) {
    this._updateMqtt({ [section]: patch });
  }

  _discoverySensorSources(discovery) {
    return {
      mqtt: true,
      rf_bridge: true,
      esphome: true,
      ha_entity: true,
      manual: true,
      ...(discovery?.sensor_sources ?? {}),
    };
  }

  _updateDiscoverySensorSource(source, checked) {
    const discovery = this._mqttConfig().discovery ?? {};
    const sensor_sources = this._discoverySensorSources(discovery);
    sensor_sources[source] = checked;
    this._updateMqttNested("discovery", { sensor_sources });
  }

  _csvToList(value) {
    return String(value || "")
      .split(",")
      .map(item => item.trim())
      .filter(Boolean);
  }

  _unavailableReason(status = {}) {
    if (!(status.home_assistant_mqtt_available ?? status.mqtt_loaded)) return "haMqtt";
    if (!status.connected) return "broker";
    return null;
  }

  _statusText(mqtt, status) {
    const t = this.t || ((key) => key);
    if (!mqtt.enabled) return t("mqtt.status.disabled");
    if (status.available) return t("mqtt.status.available");
    const reason = this._unavailableReason(status);
    return reason ? t(`mqttManager.getStarted.status.${reason}`) : t("mqtt.status.unavailable");
  }

  async _openWalkTest() {
    try {
      const module = await import("./guided_test_dialog.js?v=16");
      await module.openGuidedTestDialog({ hass: this.hass, t: this.t, language: this.language, clockFormat: this.clockFormat, view: "setup" });
    } catch (error) {
      this._error = formatApiError(error, this.t?.("mqtt.errors.reloadFailed") || "Walk test could not open");
    }
  }

  _openZones() {
    this.dispatchEvent(new CustomEvent("navigate-tab", { bubbles: true, composed: true, detail: { tab: "zones" } }));
  }

  _getStartedChecks() {
    const mqtt = this._mqttConfig();
    const status = this._mqttStatus();
    const zones = this.config?.zones ?? {};
    const protectedIds = new Set(Object.values(zones).flatMap(zone => Array.isArray(zone?.sensors) ? zone.sensors : []));
    const sensorIds = [...new Set(this._mqttBindings().map(item => item.sensorId))];
    const haMqtt = Boolean(status.home_assistant_mqtt_available ?? status.mqtt_loaded);
    return [
      { key: "haMqtt", ok: haMqtt },
      { key: "broker", ok: haMqtt && Boolean(status.connected) },
      { key: "input", ok: Boolean(mqtt.enabled && mqtt.sensor_bindings?.enabled) },
      { key: "sensors", ok: sensorIds.length > 0, count: sensorIds.length },
      { key: "zones", ok: sensorIds.length > 0 && sensorIds.every(id => protectedIds.has(id)), count: sensorIds.filter(id => protectedIds.has(id)).length, total: sensorIds.length },
    ];
  }

  _renderGetStartedFix(key) {
    const t = this.t || ((value) => value);
    if (key === "haMqtt") return html`<a class="link-button" href="/config/integrations/dashboard/add?domain=mqtt" target="_top">${t("mqttManager.getStarted.fix.haMqtt")}</a>`;
    if (key === "broker") return html`<a class="link-button" href="/config/integrations/integration/mqtt" target="_top">${t("mqttManager.getStarted.fix.broker")}</a>`;
    if (key === "input") return html`<rubise-button outlined @click=${this._turnOnMqttInput}>${t("mqttManager.sensorsTab.turnOn")}</rubise-button>`;
    if (key === "sensors") return html`<rubise-button outlined @click=${() => this._openMqttWizard()}>${t("mqttManager.sensorsTab.add")}</rubise-button>`;
    return html`<rubise-button outlined @click=${this._openZones}>${t("mqttManager.getStarted.fix.zones")}</rubise-button>`;
  }

  _renderGetStarted() {
    const t = this.t || ((key) => key);
    const checks = this._getStartedChecks();
    if (checks.every(check => check.ok)) return html``;
    return html`
      <section class="modern-section get-started">
        <div class="modern-section-head"><div>
          <h3>${t("mqttManager.getStarted.title")}</h3>
          <p>${t("mqttManager.getStarted.description")}</p>
        </div></div>
        <div class="modern-section-body">
          <ol class="get-started-list">
            ${checks.map(check => html`<li>
              <ha-icon class=${check.ok ? "check-ok" : "check-todo"} icon=${check.ok ? "mdi:check-circle" : "mdi:circle-outline"}></ha-icon>
              <span>
                <strong>${t(`mqttManager.getStarted.steps.${check.key}`, { count: check.count ?? 0, total: check.total ?? 0 })}</strong>
                ${check.ok ? "" : html`<span class="field-desc">${t(`mqttManager.getStarted.help.${check.key}`)}</span>`}
              </span>
              ${check.ok ? html`<span></span>` : this._renderGetStartedFix(check.key)}
            </li>`)}
          </ol>
        </div>
      </section>
    `;
  }

  _statusClass(mqtt, status) {
    if (!mqtt.enabled) return "";
    return status.available ? "good" : "warn";
  }

  requestPanelRefresh() {
    this._error = null;
    this.requestUpdate();
  }

  async _callMqttAction(action, path, successKey, errorKey) {
    const t = this.t || ((key) => key);
    this._busyAction = action;
    this._error = null;
    this._actionMessage = null;
    try {
      const response = await this.hass.callApi("POST", path, {});
      const publishedCount = Number(response?.published);
      const invalidPublicationResult = (
        (action === "testPublish" && (!response?.event_published || !response?.status_published))
        || (action === "publishDiscovery" && (!Number.isFinite(publishedCount) || publishedCount < 1))
        || (action === "clearDiscovery" && !Array.isArray(response?.topics))
      );
      if (response?.result !== "ok" || Number(response?.failed || 0) > 0 || invalidPublicationResult) {
        this._error = `${t(errorKey)} (${response?.result || "unavailable"})`;
        this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
        return;
      }
      this._actionMessage = t(successKey);
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (e) {
      this._error = e?.body?.error || e.message || t(errorKey);
    } finally {
      this._busyAction = null;
    }
  }

  _mqttReload() {
    return this._callMqttAction(
      "reload",
      "home_alarm/mqtt/reload",
      "mqttManager.status.reloaded",
      "mqtt.errors.reloadFailed"
    );
  }

  _mqttTestPublish() {
    return this._callMqttAction(
      "testPublish",
      "home_alarm/mqtt/test_publish",
      "mqttManager.status.testPublished",
      "mqtt.errors.testPublishFailed"
    );
  }

  _mqttDiscoveryPublish() {
    return this._callMqttAction(
      "publishDiscovery",
      "home_alarm/mqtt/discovery/publish",
      "mqttManager.status.discoveryPublished",
      "mqtt.errors.discoveryPublishFailed"
    );
  }

  _mqttDiscoveryClear() {
    return this._callMqttAction(
      "clearDiscovery",
      "home_alarm/mqtt/discovery/clear",
      "mqttManager.status.discoveryCleared",
      "mqtt.errors.discoveryClearFailed"
    );
  }

  _credentialIdentity() {
    return this.config?.credential_identity ?? { readers: [], identities: [] };
  }

  _mqttTagReaders() {
    return (this._credentialIdentity().readers ?? [])
      .filter(reader => reader?.source_type === "mqtt");
  }

  _readerBinding(reader) {
    return reader?.source_binding ?? {};
  }

  _readerWithPatch(reader, patch = {}) {
    return {
      ...reader,
      ...patch,
      source_type: "mqtt",
      source_binding: {
        ...(reader?.source_binding ?? {}),
        ...(patch.source_binding ?? {}),
      },
      capabilities: {
        ...(reader?.capabilities ?? {}),
        ...(patch.capabilities ?? {}),
      },
    };
  }

  async _saveCredentialReader(reader) {
    const t = this.t || ((key) => key);
    const id = reader?.reader_id || "new";
    this._busyAction = `reader:${id}`;
    this._error = null;
    this._actionMessage = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action: "upsert",
        reader,
      });
      this.config = {
        ...this.config,
        credential_identity: response?.credential_identity ?? this.config?.credential_identity,
        mqtt_status: response?.mqtt_status ?? this.config?.mqtt_status,
      };
      this._actionMessage = t("mqtt.tagReaders.saved");
      this.requestUpdate();
    } catch (err) {
      this._error = err?.body?.error || err?.message || t("mqtt.tagReaders.saveFailed");
    } finally {
      this._busyAction = null;
    }
  }

  async _deleteCredentialReader(readerId, name = "") {
    const t = this.t || ((key) => key);
    if (!readerId) return;
    if (!await rubiseConfirm(this, t("common.deleteConfirm", { name: name || readerId }), { danger: true })) return;
    this._busyAction = `reader:${readerId}`;
    this._error = null;
    this._actionMessage = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action: "delete",
        reader_id: readerId,
      });
      this.config = {
        ...this.config,
        credential_identity: response?.credential_identity ?? this.config?.credential_identity,
        mqtt_status: response?.mqtt_status ?? this.config?.mqtt_status,
      };
      this._actionMessage = t("mqtt.tagReaders.deleted");
      this.requestUpdate();
    } catch (err) {
      this._error = err?.body?.error || err?.message || t("mqtt.tagReaders.deleteFailed");
    } finally {
      this._busyAction = null;
    }
  }

  _addMqttTagReader() {
    const stamp = Date.now().toString(36);
    const baseTopic = String(this._mqttConfig()?.base_topic || "home_alarm").replace(/\/+$/, "");
    const reader = {
      reader_id: `mqtt_tag_${stamp}`,
      name: "MQTT tag reader",
      enabled: true,
      source_type: "mqtt",
      source_binding: {
        topic: `${baseTopic}/tag_reader/${stamp}`,
        payload_format: "plain",
        json_path: "credential",
        normalization: "raw",
      },
      capabilities: {
        accepted_formats: ["mqtt_uid"],
        normalization: "raw",
      },
      trust_level: "trusted",
      // A new reader only records who scanned until somebody chooses more.
      operation_mode: "identity_only",
      direct_action: null,
      authentication_policy: "tag_only",
      allowed_user_roles: ["admin", "user"],
      allowed_credential_kinds: ["tag_identity"],
      scan_cooldown_seconds: 2,
      enrollment_enabled: true,
    };
    this._saveCredentialReader(reader);
  }

  _renderMqttSettingRow(label, description, control, options = {}) {
    return html`
      <div class="mqtt-setting-row ${options.className || ""}">
        <div class="mqtt-setting-copy">
          <div class="field-label">${label}</div>
          ${description ? html`<div class="field-desc">${description}</div>` : ""}
        </div>
        <div class="mqtt-setting-control">
          ${control}
        </div>
      </div>
    `;
  }

  _readerModeHelpKey(mode) {
    switch (mode) {
      case "identity_only":
        return "mqtt.tagReaders.identityOnlyHelp";
      case "direct_action":
        return "mqtt.tagReaders.directActionHelp";
      case "authenticate_pending_action":
      default:
        return "mqtt.tagReaders.pendingActionHelp";
    }
  }

  _readerModeLabel(mode) {
    const t = this.t || ((key) => key);
    const labels = {
      authenticate_pending_action: t("mqtt.tagReaders.modes.authenticatePending"),
      identity_only: t("mqtt.tagReaders.modes.identityOnly"),
      direct_action: t("mqtt.tagReaders.modes.directAction"),
    };
    return labels[mode || "authenticate_pending_action"] || labels.authenticate_pending_action;
  }

  _openCredentials() {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab: "credential_manager" },
    }));
  }

  _renderReaderModeNotices(reader, operationMode, busy) {
    const t = this.t || ((key) => key);
    const forgotten = reader.unapplied_operation_mode;
    const capability = reader.security_capability;
    // Reader trust is a separate limit; the mode can never go past it.
    const limited = Boolean(capability) && (operationMode === "direct_action"
      ? capability !== "direct_action"
      : operationMode === "authenticate_pending_action"
        ? !["authentication", "direct_action"].includes(capability)
        : capability === "untrusted");
    return html`
      ${forgotten && forgotten !== operationMode ? html`
        <ha-alert class="reader-mode-review" alert-type="warning">
          ${t("mqtt.tagReaders.modeReview", {
            chosen: this._readerModeLabel(forgotten),
            current: this._readerModeLabel(operationMode),
          })}
          <div class="reader-actions">
            <rubise-button outlined ?disabled=${busy} @click=${() => this._saveCredentialReader(this._readerWithPatch(reader, { operation_mode: forgotten }))}>
              ${t("mqtt.tagReaders.useMode", { mode: this._readerModeLabel(forgotten) })}
            </rubise-button>
            <rubise-button outlined ?disabled=${busy} @click=${() => this._saveCredentialReader(this._readerWithPatch(reader, { unapplied_operation_mode: null }))}>
              ${t("mqtt.tagReaders.useMode", { mode: this._readerModeLabel(operationMode) })}
            </rubise-button>
          </div>
        </ha-alert>
      ` : ""}
      ${limited ? html`
        <ha-alert class="reader-trust-limit" alert-type="warning">
          ${t("mqtt.tagReaders.trustLimit")}
          <div class="reader-actions">
            <rubise-button outlined @click=${this._openCredentials}>${t("users.credentialsManager.title")}</rubise-button>
          </div>
        </ha-alert>
      ` : ""}
    `;
  }

  _openSensors() {
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab: "sensors" },
    }));
  }

  _warningItems(mqtt, status) {
    const t = this.t || ((key) => key);
    const commands = mqtt.commands ?? {};
    const external = mqtt.external_sensor_events ?? {};
    const discovery = mqtt.discovery ?? {};
    const warnings = [];

    if (mqtt.enabled && !status.available) {
      const reason = this._unavailableReason(status);
      warnings.push(reason ? t(`mqttManager.getStarted.status.${reason}`) : t("mqttManager.warnings.mqttUnavailable"));
    }
    if (commands.enabled) warnings.push(t("mqttManager.warnings.commandTopicEnabled"));
    if (commands.enabled && commands.require_code === false) warnings.push(t("mqttManager.warnings.commandsWithoutPin"));
    if (commands.enabled && commands.allow_disarm_without_code) warnings.push(t("mqttManager.warnings.disarmWithoutPin"));
    if (external.enabled) warnings.push(t("mqttManager.warnings.genericSensorEvents"));
    if (external.allow_unknown_sensors) warnings.push(t("mqttManager.warnings.unknownSensors"));
    if (external.auto_promote_sensors) warnings.push(t("mqttManager.warnings.autoPromoteSensors"));
    if (mqtt.retain_events) warnings.push(t("mqttManager.warnings.retainEvents"));
    if (discovery.enabled) warnings.push(t("mqttManager.warnings.discoveryEnabled"));

    return warnings;
  }

  _renderWarningList(warnings) {
    if (!warnings.length) return html``;
    return html`
      <div class="warning-list">
        ${warnings.map(warning => html`
          <div class="warning-row">
            <ha-icon icon="mdi:alert-outline"></ha-icon>
            <span>${warning}</span>
          </div>
        `)}
      </div>
    `;
  }

  _renderActions(includeDiscovery = false) {
    const t = this.t || ((key) => key);
    // Repeat the result beside the buttons; the header alert is often off-screen.
    return html`
      ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
      ${this._actionMessage ? html`<ha-alert alert-type="success">${this._actionMessage}</ha-alert>` : ""}
      <div class="button-row">
        <rubise-button outlined ?disabled=${this._busyAction === "testPublish"} @click=${this._mqttTestPublish}>
          <ha-icon icon="mdi:publish" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
          ${t("mqtt.actions.testPublish")}
        </rubise-button>
        <rubise-button outlined ?disabled=${this._busyAction === "reload"} @click=${this._mqttReload}>
          <ha-icon icon="mdi:refresh" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
          ${t("mqtt.actions.reload")}
        </rubise-button>
        ${includeDiscovery ? html`
          <rubise-button outlined ?disabled=${this._busyAction === "publishDiscovery"} @click=${this._mqttDiscoveryPublish}>
            <ha-icon icon="mdi:upload-network" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
            ${t("mqtt.actions.publishDiscovery")}
          </rubise-button>
          <rubise-button outlined ?disabled=${this._busyAction === "clearDiscovery"} @click=${this._mqttDiscoveryClear}>
            <ha-icon icon="mdi:delete-sweep" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
            ${t("mqtt.actions.clearDiscovery")}
          </rubise-button>
        ` : ""}
      </div>
    `;
  }

  _renderOverview() {
    const t = this.t || ((key) => key);
    const mqtt = this._mqttConfig();
    const status = this._mqttStatus();
    const publish = mqtt.publish ?? {};
    const commands = mqtt.commands ?? {};
    const external = mqtt.external_sensor_events ?? {};
    const sensorBindings = mqtt.sensor_bindings ?? {};
    const discovery = mqtt.discovery ?? {};
    const topics = mqtt.topics ?? {};
    const yesNo = value => value ? t("common.enabled") : t("common.disabled");
    const warnings = this._warningItems(mqtt, status);

    const row = (label, value) => html`<div class="key-value-row"><span>${label}</span><strong>${value}</strong></div>`;
    return html`
      <ha-card class="tab-shell">
        ${this._renderTabHeading(t("mqttManager.sections.overview"), t("mqttManager.modern.overviewDescription"))}
        ${this._renderGetStarted()}
        <div class="overview-modern">
          ${this._renderModernSection(
            t("mqttManager.modern.bridgeHealth"),
            t("mqttManager.modern.bridgeHealthHelp"),
            html`<div class="key-value-list">
              ${row(t("mqttManager.status.bridge"), this._statusText(mqtt, status))}
              ${row(t("mqttManager.status.baseTopic"), mqtt.base_topic ?? "home_alarm")}
              ${row(t("mqttManager.modern.subscriptions"), status.subscriptions ?? 0)}
              ${row(t("mqttManager.status.stateTopic"), topics.state ?? "home_alarm/state")}
            </div>`,
            { status: this._statusText(mqtt, status), statusClass: this._statusClass(mqtt, status) }
          )}
          ${this._renderModernSection(
            t("mqttManager.sensorsTab.healthTitle"),
            t("mqttManager.sensorsTab.healthHelp"),
            html`<div class="key-value-list">
              ${row(t("mqttManager.sensorsTab.healthSensors"), status.sensor_health?.sensors ?? 0)}
              ${row(t("mqttManager.sensorsTab.online"), status.sensor_health?.online ?? 0)}
              ${row(t("mqttManager.sensorsTab.offline"), status.sensor_health?.offline ?? 0)}
              ${row(t("mqttManager.sensorsTab.lowBatteryCount"), status.sensor_health?.battery_low ?? 0)}
              ${row(t("mqttManager.sensorsTab.silent"), status.sensor_health?.silent ?? 0)}
              ${row(t("mqttManager.sensorsTab.tamper"), status.sensor_health?.tamper ?? 0)}
            </div>
            <div class="button-row"><rubise-button outlined @click=${() => this._selectSection("sensors")}>${t("mqttManager.sensorsTab.open")}</rubise-button></div>`,
            {
              status: String((status.sensor_health?.offline ?? 0) + (status.sensor_health?.battery_low ?? 0) + (status.sensor_health?.silent ?? 0) + (status.sensor_health?.tamper ?? 0)),
              statusClass: (status.sensor_health?.offline || status.sensor_health?.battery_low || status.sensor_health?.silent || status.sensor_health?.tamper) ? "warn" : "good",
            }
          )}
          ${this._renderModernSection(
            t("mqttManager.modern.outbound"),
            t("mqttManager.modern.outboundHelp"),
            html`<div class="key-value-list">
              ${row(t("mqtt.publishing.availability"), yesNo(publish.availability ?? true))}
              ${row(t("mqtt.publishing.state"), yesNo(publish.state ?? true))}
              ${row(t("mqtt.publishing.status"), yesNo(publish.status ?? true))}
              ${row(t("mqtt.publishing.events"), yesNo(publish.events ?? true))}
            </div>`
          )}
          ${this._renderModernSection(
            t("mqttManager.modern.inbound"),
            t("mqttManager.modern.inboundHelp"),
            html`<div class="key-value-list">
              ${row(t("mqttManager.status.commandTopic"), yesNo(commands.enabled))}
              ${row(t("mqttManager.status.genericSensorTopic"), yesNo(external.enabled))}
              ${row(t("mqttManager.status.sensorBindings"), yesNo(sensorBindings.enabled))}
              ${row(t("mqttManager.sections.tagReaders"), this._mqttTagReaders().filter(reader => reader.enabled !== false).length)}
            </div>`
          )}
          ${this._renderModernSection(
            t("mqttManager.modern.security"),
            t("mqttManager.modern.securityHelp"),
            html`<div class="key-value-list">
              ${row(t("mqtt.commands.requireCode"), yesNo(commands.require_code !== false))}
              ${row(t("mqtt.sensors.ignoreRetained"), yesNo(external.ignore_retained !== false))}
              ${row(t("mqttManager.status.discovery"), yesNo(discovery.enabled))}
              ${row(t("mqtt.publishing.sensorActivity"), yesNo(publish.sensor_activity))}
            </div>`
          )}
          ${this._renderModernSection(
            t("mqttManager.modern.attention"),
            t("mqttManager.modern.attentionHelp"),
            html`
              ${status.last_error ? html`<div class="dependency-note"><ha-icon icon="mdi:information-outline"></ha-icon><span>${t("mqtt.status.lastError", { error: status.last_error })}</span></div>` : ""}
              ${warnings.length ? this._renderWarningList(warnings) : html`<div class="reader-empty"><ha-icon icon="mdi:check-circle-outline"></ha-icon><div>${t("mqttManager.modern.noAttention")}</div></div>`}
            `,
            { className: "wide", status: String(warnings.length), statusClass: warnings.length ? "warn" : "good" }
          )}
        </div>
        <div class="info-banner">
          <ha-icon icon="mdi:stethoscope"></ha-icon>
          <span>${t("mqtt.diagnostics.overviewHelp")}</span>
          <rubise-button outlined @click=${() => this._selectSection("diagnostics")}>${t("mqtt.diagnostics.openDiagnostics")}</rubise-button>
        </div>
        <div class="modern-actions">${this._renderActions(false)}</div>
      </ha-card>
    `;
  }

  _renderPublishing() {
    const t = this.t || ((key) => key);
    const mqtt = this._mqttConfig();
    const publish = mqtt.publish ?? {};
    const topics = mqtt.topics ?? {};
    const topicRows = [
      { key: "availability", topicKey: "availability", labelKey: "availability", topicLabelKey: "availabilityTopic", defaultTopic: "home_alarm/availability", defaultEnabled: true },
      { key: "state", topicKey: "state", labelKey: "state", topicLabelKey: "stateTopic", defaultTopic: "home_alarm/state", defaultEnabled: true },
      { key: "status", topicKey: "status", labelKey: "status", topicLabelKey: "statusTopic", defaultTopic: "home_alarm/status", defaultEnabled: true },
      { key: "events", topicKey: "event", labelKey: "events", topicLabelKey: "eventTopic", defaultTopic: "home_alarm/event", defaultEnabled: true },
    ];

    return html`
      <ha-card class="tab-shell grouped-settings">
        ${this._renderTabHeading(t("mqttManager.sections.publishing"), t("mqttManager.modern.publishingDescription"))}
        <section class="modern-section">
          <div class="modern-section-body">
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.general.enable")}</div>
            <div class="field-desc">${t("mqtt.description")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(mqtt.enabled)}
            @change=${e => this._updateMqtt({ enabled: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.general.baseTopic")}</div>
            <div class="field-desc">${t("mqtt.general.baseTopicHelp")}</div>
          </div>
          <rubise-textfield
            class="topic-input"
            .value=${mqtt.base_topic ?? "home_alarm"}
            @change=${e => this._updateMqtt({ base_topic: e.target.value })}
          ></rubise-textfield>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.general.qos")}</div>
            <div class="field-desc">${t("mqtt.general.qosHelp")}</div>
          </div>
          <rubise-textfield
            class="field-input"
            type="number"
            min="0"
            max="2"
            .value=${String(mqtt.qos ?? 1)}
            @change=${e => this._updateMqtt({ qos: Number(e.target.value || 1) })}
          ></rubise-textfield>
        </div>
          </div>
        </section>
        <section class="modern-section">
          <div class="modern-section-head"><div><h3>${t("mqttManager.help.topics.title")}</h3><p>${t("mqttManager.modern.publishingDescription")}</p></div></div>
          <div class="modern-section-body">
        ${topicRows.map(row => html`
          <div class="field-row">
            <div>
              <div class="field-label">${t(`mqtt.publishing.${row.labelKey}`)}</div>
              <div class="field-desc">${t(`mqtt.publishing.${row.topicLabelKey}`)}</div>
            </div>
            <ha-switch
              .checked=${Boolean(publish[row.key] ?? row.defaultEnabled)}
              @change=${e => this._updateMqttNested("publish", { [row.key]: e.target.checked })}
            ></ha-switch>
          </div>
          <div class="field-row">
            <div class="field-label">${t(`mqtt.publishing.${row.topicLabelKey}`)}</div>
            <rubise-textfield
              class="topic-input"
              .value=${topics[row.topicKey] ?? row.defaultTopic}
              @change=${e => this._updateMqttNested("topics", { [row.topicKey]: e.target.value })}
            ></rubise-textfield>
          </div>
        `)}
          </div>
        </section>
        <section class="modern-section">
          <div class="modern-section-head"><div><h3>${t("mqtt.publishing.events")}</h3><p>${t("mqttManager.help.integrationEvents")}</p></div></div>
          <div class="modern-section-body">
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.publishing.sensorActivity")}</div>
            <div class="field-desc">${t("mqtt.publishing.sensorActivityHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(publish.sensor_activity)}
            @change=${e => this._updateMqttNested("publish", { sensor_activity: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqttManager.fields.securityEvents")}</div>
            <div class="field-desc">${t("mqttManager.help.securityEvents")}</div>
          </div>
          <ha-switch
            .checked=${publish.security_events !== false}
            @change=${e => this._updateMqttNested("publish", { security_events: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqttManager.fields.integrationEvents")}</div>
            <div class="field-desc">${t("mqttManager.help.integrationEvents")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(publish.integration_events)}
            @change=${e => this._updateMqttNested("publish", { integration_events: e.target.checked })}
          ></ha-switch>
        </div>
          </div>
        </section>
        <section class="modern-section">
          <div class="modern-section-body">
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.publishing.retainState")}</div>
            <div class="field-desc">${t("mqtt.publishing.retainStateHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(mqtt.retain_state ?? true)}
            @change=${e => this._updateMqtt({ retain_state: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.publishing.retainStatus")}</div>
            <div class="field-desc">${t("mqtt.publishing.retainStatusHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(mqtt.retain_status ?? true)}
            @change=${e => this._updateMqtt({ retain_status: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.publishing.retainEvents")}</div>
            <div class="field-desc">${t("mqtt.warnings.retainedEvents")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(mqtt.retain_events)}
            @change=${e => this._updateMqtt({ retain_events: e.target.checked })}
          ></ha-switch>
        </div>
        ${mqtt.retain_events ? this._renderWarningList([t("mqttManager.warnings.retainEvents")]) : ""}
          </div>
        </section>
      </ha-card>
    `;
  }

  _renderCommands() {
    const t = this.t || ((key) => key);
    const mqtt = this._mqttConfig();
    const commands = mqtt.commands ?? {};
    const topics = mqtt.topics ?? {};
    const warnings = [];
    if (commands.enabled) warnings.push(t("mqttManager.warnings.commandTopicEnabled"));
    if (commands.require_code === false) warnings.push(t("mqttManager.warnings.commandsWithoutPin"));
    if (commands.allow_disarm_without_code) warnings.push(t("mqttManager.warnings.disarmWithoutPin"));

    return html`
      <ha-card class="tab-shell grouped-settings">
        ${this._renderTabHeading(t("mqttManager.sections.commands"), t("mqttManager.modern.commandsDescription"))}
        <div class="info-banner">
          <ha-icon icon="mdi:shield-key-outline" style="--mdc-icon-size:18px"></ha-icon>
          <span>${t("mqttManager.help.commands.summary")}</span>
        </div>
        ${this._renderWarningList(warnings)}
        <section class="modern-section">
          <div class="modern-section-body">
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.commands.enable")}</div>
            <div class="field-desc">${t("mqtt.commands.enableHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(commands.enabled)}
            @change=${e => this._updateMqttNested("commands", { enabled: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div class="field-label">${t("mqtt.commands.commandTopic")}</div>
          <rubise-textfield
            class="topic-input"
            .value=${commands.topic ?? topics.command ?? "home_alarm/command"}
            @change=${e => this._updateMqttNested("commands", { topic: e.target.value })}
          ></rubise-textfield>
        </div>
          </div>
        </section>
        ${this._renderCommandProtocol(mqtt, commands, topics)}
        <section class="modern-section">
          <div class="modern-section-body">
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.commands.requireCode")}</div>
            <div class="field-desc">${t("mqtt.commands.requireCodeHelp")}</div>
          </div>
          <ha-switch
            .checked=${commands.require_code !== false}
            @change=${e => this._updateMqttNested("commands", { require_code: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.commands.allowArmWithoutCode")}</div>
            <div class="field-desc">${t("mqtt.commands.allowArmWithoutCodeHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(commands.allow_arm_without_code)}
            @change=${e => this._updateMqttNested("commands", { allow_arm_without_code: e.target.checked })}
          ></ha-switch>
        </div>
        ${commands.protocol === "compatible" ? html`
          <div class="field-desc">${t("mqttManager.commandsProtocol.disarmNeedsCode")}</div>
        ` : html`
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.commands.allowDisarmWithoutCode")}</div>
            <div class="field-desc">${t("mqtt.commands.allowDisarmWithoutCodeHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(commands.allow_disarm_without_code)}
            @change=${e => this._updateMqttNested("commands", { allow_disarm_without_code: e.target.checked })}
          ></ha-switch>
        </div>`}
          </div>
        </section>
        <section class="modern-section">
          <div class="modern-section-body">
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.commands.publishResults")}</div>
            <div class="field-desc">${t("mqtt.commands.publishResultsHelp")}</div>
          </div>
          <ha-switch
            .checked=${commands.publish_results !== false}
            @change=${e => this._updateMqttNested("commands", { publish_results: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div class="field-label">${t("mqtt.commands.commandResultTopic")}</div>
          <rubise-textfield
            class="topic-input"
            .value=${topics.command_result ?? "home_alarm/command_result"}
            @change=${e => this._updateMqttNested("topics", { command_result: e.target.value })}
          ></rubise-textfield>
        </div>
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.commands.allowedSources")}</div>
            <div class="field-desc">${t("mqtt.commands.allowedSourcesHelp")}</div>
          </div>
          <rubise-textfield
            class="sources-input"
            .value=${(commands.allowed_sources ?? []).join(", ")}
            @change=${e => this._updateMqttNested("commands", { allowed_sources: this._csvToList(e.target.value) })}
          ></rubise-textfield>
        </div>
          </div>
        </section>
      </ha-card>
    `;
  }

  _openMqttWizard(mode = "") {
    this._mqttWizard = { mode };
  }

  async _closeMqttWizard() {
    this._mqttWizard = null;
    await this._loadDiagnostics({ quiet: true });
  }

  _mqttWizardAdvanced() {
    this._mqttWizard = null;
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      detail: { tab: "sensors", action: "add_mqtt" },
      bubbles: true,
      composed: true,
    }));
  }

  _turnOnMqttInput() {
    this._updateMqtt({ enabled: true, sensor_bindings: { enabled: true } });
  }

  async _listenToBinding(bindingId) {
    await this._selectSection("diagnostics");
    this._diagBindingId = bindingId;
    this._diagScope = "selected_binding";
    await this._startDiagnosticsListener();
  }

  _mqttHealthChips(device = {}) {
    const t = this.t || ((key) => key);
    const chips = [];
    if (device.online === false) chips.push(html`<span class="status-pill warn">${t("mqttManager.sensorsTab.offline")}</span>`);
    else if (device.online === true) chips.push(html`<span class="status-pill good">${t("mqttManager.sensorsTab.online")}</span>`);
    if (device.silent) chips.push(html`<span class="status-pill warn">${t("mqttManager.sensorsTab.silent")}</span>`);
    if (device.battery_low) chips.push(html`<span class="status-pill warn">${t("mqttManager.sensorsTab.batteryLow", { value: device.battery ?? "?" })}</span>`);
    else if (device.battery !== null && device.battery !== undefined) chips.push(html`<span class="status-pill">${t("mqttManager.sensorsTab.battery", { value: device.battery })}</span>`);
    if (device.tamper) chips.push(html`<span class="status-pill warn">${t("mqttManager.sensorsTab.tamper")}</span>`);
    if (device.live_state) chips.push(html`<span class="status-pill">${t("mqttManager.sensorsTab.state", { value: device.live_state })}</span>`);
    return chips;
  }

  _renderMqttSensorRow(row) {
    const t = this.t || ((key) => key);
    const device = row.device_health ?? {};
    const bindingHealth = row.health ? t(`mqtt.diagnostics.health.${row.health}`) : "";
    return html`
      <div class="mqtt-sensor-row">
        <div class="mqtt-sensor-main">
          <strong>${row.sensor_name}</strong>
          <span class="diag-meta">${row.topic}</span>
          <span class="diag-meta">${bindingHealth} · ${t("mqttManager.sensorsTab.lastMessage", { value: this._formatDiagTime(device.last_seen) })}</span>
        </div>
        <div class="chip-row">${this._mqttHealthChips(device)}</div>
        <div class="button-row">
          <rubise-button outlined @click=${() => this._listenToBinding(row.binding_id)}>${t("mqttManager.sensorsTab.listen")}</rubise-button>
          <rubise-button outlined @click=${this._openSensors}>${t("mqttManager.sensorsTab.edit")}</rubise-button>
        </div>
      </div>
    `;
  }

  _renderSensors() {
    const t = this.t || ((key) => key);
    const mqtt = this._mqttConfig();
    const external = mqtt.external_sensor_events ?? {};
    const sensorBindings = mqtt.sensor_bindings ?? {};
    const topics = mqtt.topics ?? {};
    const health = this._mqttStatus().sensor_health ?? {};
    const rows = Array.isArray(this._diagBindings) ? this._diagBindings : [];
    const ready = Boolean(mqtt.enabled && sensorBindings.enabled);
    const warnings = [];
    if (external.enabled) warnings.push(t("mqttManager.warnings.genericSensorEvents"));
    if (external.allow_unknown_sensors) warnings.push(t("mqttManager.warnings.unknownSensors"));
    if (external.auto_promote_sensors) warnings.push(t("mqttManager.warnings.autoPromoteSensors"));

    return html`
      <ha-card class="tab-shell grouped-settings">
        ${this._renderTabHeading(
          t("mqttManager.sections.sensors"),
          t("mqttManager.sensorsTab.description"),
          html`
            <rubise-button raised @click=${() => this._openMqttWizard()}>${t("mqttManager.sensorsTab.add")}</rubise-button>
            <rubise-button outlined @click=${() => this._openMqttWizard("zigbee2mqtt_import")}>${t("mqttManager.sensorsTab.importZigbee2mqtt")}</rubise-button>
          `
        )}
        ${ready ? "" : html`
          <div class="info-banner">
            <ha-icon icon="mdi:alert-outline" style="--mdc-icon-size:18px"></ha-icon>
            <span>${t("mqttManager.sensorsTab.inputOff")}</span>
            <rubise-button outlined @click=${this._turnOnMqttInput}>${t("mqttManager.sensorsTab.turnOn")}</rubise-button>
          </div>
        `}
        <section class="modern-section">
          <div class="modern-section-head"><div>
            <h3>${t("mqttManager.sensorsTab.listTitle")}</h3>
            <p>${t("mqttManager.sensorsTab.summary", {
              sensors: health.sensors ?? rows.length,
              online: health.online ?? 0,
              offline: health.offline ?? 0,
              attention: (health.battery_low ?? 0) + (health.tamper ?? 0) + (health.silent ?? 0),
            })}</p>
          </div></div>
          <div class="modern-section-body">
            ${rows.length ? rows.map(row => this._renderMqttSensorRow(row)) : html`
              <div class="reader-empty"><ha-icon icon="mdi:motion-sensor-off"></ha-icon><div>${t("mqttManager.sensorsTab.empty")}</div></div>
            `}
          </div>
        </section>
        <section class="modern-section">
          <div class="modern-section-body">
            <div class="field-row">
              <div>
                <div class="field-label">${t("mqtt.sensors.enableBindings")}</div>
                <div class="field-desc">${t("mqtt.sensors.enableBindingsHelp")}</div>
              </div>
              <ha-switch
                .checked=${Boolean(sensorBindings.enabled)}
                @change=${e => this._updateMqttNested("sensor_bindings", { enabled: e.target.checked })}
              ></ha-switch>
            </div>
          </div>
        </section>
        <details class="advanced-block">
          <summary>${t("mqttManager.sensorsTab.genericTitle")}</summary>
          <p class="field-desc">${t("mqttManager.help.sensors")}</p>
          ${this._renderWarningList(warnings)}
          <section class="modern-section">
            <div class="modern-section-body">
              <div class="field-row">
                <div>
                  <div class="field-label">${t("mqtt.sensors.enableGeneric")}</div>
                  <div class="field-desc">${t("mqtt.sensors.enableGenericHelp")}</div>
                </div>
                <ha-switch
                  .checked=${Boolean(external.enabled)}
                  @change=${e => this._updateMqttNested("external_sensor_events", { enabled: e.target.checked })}
                ></ha-switch>
              </div>
              <div class="field-row">
                <div class="field-label">${t("mqtt.sensors.sensorEventTopic")}</div>
                <rubise-textfield
                  class="topic-input"
                  .value=${external.topic ?? topics.sensor_event ?? "home_alarm/sensor_event"}
                  @change=${e => this._updateMqttNested("external_sensor_events", { topic: e.target.value })}
                ></rubise-textfield>
              </div>
            </div>
          </section>
          <section class="modern-section">
            <div class="modern-section-body">
              <div class="field-row">
                <div>
                  <div class="field-label">${t("mqtt.sensors.allowUnknown")}</div>
                  <div class="field-desc">${t("mqtt.sensors.allowUnknownHelp")}</div>
                </div>
                <ha-switch
                  .checked=${Boolean(external.allow_unknown_sensors)}
                  @change=${e => this._updateMqttNested("external_sensor_events", { allow_unknown_sensors: e.target.checked })}
                ></ha-switch>
              </div>
              <div class="field-row">
                <div>
                  <div class="field-label">${t("mqtt.sensors.autoPromote")}</div>
                  <div class="field-desc">${t("mqtt.sensors.autoPromoteHelp")}</div>
                </div>
                <ha-switch
                  .checked=${Boolean(external.auto_promote_sensors)}
                  @change=${e => this._updateMqttNested("external_sensor_events", { auto_promote_sensors: e.target.checked })}
                ></ha-switch>
              </div>
            </div>
          </section>
          <section class="modern-section">
            <div class="modern-section-body">
              <div class="field-row">
                <div>
                  <div class="field-label">${t("mqtt.sensors.ignoreRetained")}</div>
                  <div class="field-desc">${t("mqtt.sensors.ignoreRetainedHelp")}</div>
                </div>
                <ha-switch
                  .checked=${external.ignore_retained !== false}
                  @change=${e => this._updateMqttNested("external_sensor_events", { ignore_retained: e.target.checked })}
                ></ha-switch>
              </div>
            </div>
          </section>
        </details>
      </ha-card>
    `;
  }

  _commandPayloadName(commands, key) {
    const value = commands.payloads?.[key];
    return typeof value === "string" ? value : "";
  }

  _setCommandPayloadName(commands, key, value) {
    const payloads = { ...(commands.payloads ?? {}) };
    // A settings patch cannot remove a key; blank means the default name.
    payloads[key] = String(value || "").trim();
    this._updateMqttNested("commands", { payloads });
  }

  _setStatePayloadName(mqtt, key, value) {
    const statePayloads = { ...(mqtt.state_payloads ?? {}) };
    statePayloads[key] = String(value || "").trim();
    this._updateMqtt({ state_payloads: statePayloads });
  }

  _renderCommandProtocol(mqtt, commands, topics) {
    const t = this.t || ((key) => key);
    const protocol = commands.protocol === "compatible" ? "compatible" : "strict";
    const commandTopic = commands.topic ?? topics.command ?? "home_alarm/command";
    const stateTopic = topics.state ?? "home_alarm/state";
    const away = this._commandPayloadName(commands, "arm_away") || "ARM_AWAY";
    const yaml = [
      "mqtt:",
      "  alarm_control_panel:",
      "    - name: RUBISE keypad",
      `      state_topic: "${stateTopic}"`,
      `      command_topic: "${commandTopic}"`,
      "      code: REMOTE_CODE",
      "      command_template: >-",
      "        {\"command\": \"{{ action }}\", \"code\": \"{{ code }}\"}",
    ].join("\n");
    const shell = `mosquitto_pub -t '${commandTopic}' -m '{"command":"${away}","code":"1234"}'`;
    return html`
      <section class="modern-section">
        <div class="modern-section-head"><div><h3>${t("mqttManager.commandsProtocol.title")}</h3><p>${t("mqttManager.commandsProtocol.help")}</p></div></div>
        <div class="modern-section-body">
          ${this._renderMqttChoiceGroup(
            [
              ["strict", t("mqttManager.commandsProtocol.strict"), "mdi:shield-lock-outline"],
              ["compatible", t("mqttManager.commandsProtocol.compatible"), "mdi:remote"],
            ],
            protocol,
            value => this._updateMqttNested("commands", value === "compatible"
              ? { protocol: value, allow_disarm_without_code: false }
              : { protocol: value }),
            { ariaLabel: t("mqttManager.commandsProtocol.title") }
          )}
          <p class="field-desc">${t(`mqttManager.commandsProtocol.${protocol}Help`)}</p>
          ${protocol === "compatible" ? html`
            <div class="dependency-note"><ha-icon icon="mdi:shield-alert-outline"></ha-icon><span>${t("mqttManager.commandsProtocol.compatibleRisk")}</span></div>
            <div class="field-label">${t("mqttManager.commandsProtocol.payloadNames")}</div>
            <div class="payload-grid">
              ${["arm_away", "arm_home", "arm_night", "arm_vacation", "arm_custom_bypass", "disarm"].map(key => html`
                <rubise-textfield
                  label=${t(`mqttManager.commandsProtocol.actions.${key}`)}
                  placeholder=${key.toUpperCase()}
                  .value=${this._commandPayloadName(commands, key)}
                  @change=${e => this._setCommandPayloadName(commands, key, e.target.value)}
                ></rubise-textfield>
              `)}
            </div>
            ${this._renderHelpCode("compat_yaml", t("mqttManager.commandsProtocol.haExample"), yaml)}
            ${this._renderHelpCode("compat_shell", t("mqttManager.commandsProtocol.shellExample"), shell)}
          ` : ""}
          <details class="advanced-block">
            <summary>${t("mqttManager.commandsProtocol.stateNames")}</summary>
            <p class="field-desc">${t("mqttManager.commandsProtocol.stateNamesHelp")}</p>
            <div class="payload-grid">
              ${["disarmed", "arming_home", "arming_away", "armed_home", "armed_away", "armed_night", "armed_vacation", "armed_custom_bypass", "pending", "triggered"].map(key => html`
                <rubise-textfield
                  label=${key}
                  placeholder=${key}
                  .value=${typeof mqtt.state_payloads?.[key] === "string" ? mqtt.state_payloads[key] : ""}
                  @change=${e => this._setStatePayloadName(mqtt, key, e.target.value)}
                ></rubise-textfield>
              `)}
            </div>
          </details>
        </div>
      </section>
    `;
  }

  _renderTagReaders() {
    const t = this.t || ((key) => key);
    const readers = this._mqttTagReaders();
    const status = this._mqttStatus();
    const formatOptions = [
      ["mqtt_uid", t("mqtt.tagReaders.formats.mqttUid"), "mdi:message-text-lock-outline"],
      ["nfc_uid", t("mqtt.tagReaders.formats.nfcUid"), "mdi:nfc"],
      ["rfid_uid", t("mqtt.tagReaders.formats.rfidUid"), "mdi:contactless-payment-circle-outline"],
      ["external_uid", t("mqtt.tagReaders.formats.externalUid"), "mdi:identifier"],
    ];
    const modeOptions = [
      ["authenticate_pending_action", t("mqtt.tagReaders.modes.authenticatePending"), "mdi:shield-key-outline"],
      ["identity_only", t("mqtt.tagReaders.modes.identityOnly"), "mdi:account-check-outline"],
      ["direct_action", t("mqtt.tagReaders.modes.directAction"), "mdi:gesture-tap-button"],
    ];
    const authPolicyOptions = [
      ["tag_only", t("mqtt.tagReaders.authPolicies.tagOnly"), "mdi:tag-check-outline"],
      ["tag_then_pin", t("mqtt.tagReaders.authPolicies.tagThenPin"), "mdi:two-factor-authentication"],
    ];
    const directActionOptions = [
      ["", t("mqtt.tagReaders.directActions.none"), "mdi:cancel"],
      ["arm_home", t("mqtt.tagReaders.directActions.armHome"), "mdi:home-lock"],
      ["arm_away", t("mqtt.tagReaders.directActions.armAway"), "mdi:shield-lock-outline"],
      ["arm_night", t("mqtt.tagReaders.directActions.armNight"), "mdi:weather-night"],
      ["disarm", t("mqtt.tagReaders.directActions.disarm"), "mdi:shield-off-outline"],
    ];
    const normalizationOptions = [
      ["raw", t("mqtt.tagReaders.normalization.raw"), "mdi:code-tags"],
      ["upper_hex", t("mqtt.tagReaders.normalization.upperHex"), "mdi:format-letter-case-upper"],
      ["lower", t("mqtt.tagReaders.normalization.lower"), "mdi:format-letter-case-lower"],
      ["strip_separators", t("mqtt.tagReaders.normalization.stripSeparators"), "mdi:format-clear"],
    ];
    const payloadFormatOptions = [
      ["plain", t("mqtt.tagReaders.payloadFormats.plain"), "mdi:text"],
      ["json", t("mqtt.tagReaders.payloadFormats.json"), "mdi:code-json"],
    ];
    const trustLabels = {
      trusted: t("mqtt.tagReaders.trust.trusted"),
      untrusted: t("mqtt.tagReaders.trust.untrusted"),
      enrollment_only: t("mqtt.tagReaders.trust.enrollmentOnly"),
    };
    return html`
      <ha-card class="tab-shell">
        ${this._renderTabHeading(t("mqttManager.sections.tagReaders"), t("mqttManager.modern.tagReadersDescription"), html`
          <rubise-button outlined @click=${this._addMqttTagReader}>
            <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${t("mqtt.tagReaders.add")}
          </rubise-button>
        `)}
        <div class="info-banner">
          <ha-icon icon="mdi:tag-multiple-outline" style="--mdc-icon-size:18px"></ha-icon>
          <span>${t("mqtt.tagReaders.help")}</span>
        </div>
        <div class="info-banner">
          <ha-icon icon="mdi:shield-check-outline" style="--mdc-icon-size:18px"></ha-icon>
          <span>${t("mqtt.tagReaders.safety")}</span>
        </div>
        ${readers.length ? html`
          <div class="mqtt-reader-list">
            ${readers.map(reader => {
              const binding = this._readerBinding(reader);
              const formats = reader.capabilities?.accepted_formats ?? ["mqtt_uid"];
              const format = formats[0] || "mqtt_uid";
              const busy = this._busyAction === `reader:${reader.reader_id}`;
              const payloadFormat = binding.payload_format || "plain";
              const operationMode = reader.operation_mode || "authenticate_pending_action";
              const modeHelp = t(this._readerModeHelpKey(operationMode));
              const topic = binding.topic || t("mqtt.tagReaders.noTopic");
              const trust = trustLabels[reader.trust_level || "trusted"] || reader.trust_level || t("mqtt.tagReaders.trust.trusted");
              const expanded = this._expandedReaders.has(reader.reader_id);
              return html`
                <article class="mqtt-reader-card modern-reader" data-reader-id=${reader.reader_id}>
                  <div class="mqtt-reader-header">
                    <div class="mqtt-reader-summary">
                      <ha-icon icon="mdi:access-point-check"></ha-icon>
                      <div>
                        <div class="mqtt-reader-title-line">
                          <span class="mqtt-reader-title">${reader.name || t("mqtt.tagReaders.defaultName")}</span>
                          <span class="status-pill ${reader.enabled !== false ? "good" : ""}">${trust}</span>
                          <span class="status-pill">${this._readerModeLabel(operationMode)}</span>
                        </div>
                        <div class="mqtt-reader-meta mqtt-reader-meta-row">
                          <span class="reader-technical-id">${reader.reader_id}</span>
                          ${reader.last_scan_at ? html`
                            <span>${t("mqtt.tagReaders.lastScan", { time: reader.last_scan_at })}</span>
                          ` : ""}
                        </div>
                        <div class="mqtt-reader-meta mqtt-reader-topic" title=${topic}>${topic}</div>
                      </div>
                    </div>
                    <div class="reader-head-actions">
                      <ha-switch
                        .checked=${reader.enabled !== false}
                        @change=${e => this._saveCredentialReader(this._readerWithPatch(reader, { enabled: e.target.checked }))}
                      ></ha-switch>
                      <button class="reader-expand" type="button" @click=${() => this._toggleReader(reader.reader_id)}
                        aria-expanded=${expanded ? "true" : "false"} aria-label=${expanded ? t("mqttManager.modern.collapseReader") : t("mqttManager.modern.editReader")}>
                        <ha-icon icon=${expanded ? "mdi:chevron-up" : "mdi:pencil-outline"}></ha-icon>
                      </button>
                    </div>
                  </div>
                  ${this._renderReaderModeNotices(reader, operationMode, busy)}
                  ${expanded ? html`<div class="reader-edit-body">
                  <div class="mqtt-reader-group">
                    <div class="mqtt-reader-group-title">${t("mqtt.tagReaders.readerIdentity")}</div>
                    ${this._renderMqttSettingRow(
                      t("mqtt.tagReaders.name"),
                      t("mqtt.tagReaders.nameHelp"),
                      html`
                      <rubise-textfield
                        .value=${reader.name ?? ""}
                        @change=${e => this._saveCredentialReader(this._readerWithPatch(reader, { name: e.target.value }))}
                      ></rubise-textfield>
                      `
                    )}
                    ${this._renderMqttSettingRow(
                      t("mqtt.tagReaders.topic"),
                      t("mqtt.tagReaders.topicHelp"),
                      html`
                      <rubise-textfield
                        .value=${binding.topic ?? ""}
                        @change=${e => this._saveCredentialReader(this._readerWithPatch(reader, { source_binding: { topic: e.target.value } }))}
                      ></rubise-textfield>
                      `
                    )}
                  </div>
                  <div class="mqtt-reader-group">
                    <div class="mqtt-reader-group-title">${t("mqtt.tagReaders.scanFormat")}</div>
                    ${this._renderMqttSettingRow(
                      t("mqtt.tagReaders.payloadFormat"),
                      t("mqtt.tagReaders.payloadFormatHelp"),
                      this._renderMqttChoiceGroup(
                        payloadFormatOptions,
                        binding.payload_format || "plain",
                        value => this._saveCredentialReader(this._readerWithPatch(reader, { source_binding: { payload_format: value } })),
                        { ariaLabel: t("mqtt.tagReaders.payloadFormat") }
                      )
                    )}
                    ${payloadFormat === "json" ? this._renderMqttSettingRow(
                      t("mqtt.tagReaders.jsonPath"),
                      t("mqtt.tagReaders.jsonPathHelp"),
                      html`
                      <rubise-textfield
                        .value=${binding.json_path ?? "credential"}
                        @change=${e => this._saveCredentialReader(this._readerWithPatch(reader, { source_binding: { json_path: e.target.value } }))}
                      ></rubise-textfield>
                      `
                    ) : ""}
                    ${this._renderMqttSettingRow(
                      t("mqtt.tagReaders.format"),
                      t("mqtt.tagReaders.formatHelp"),
                      this._renderMqttChoiceGroup(
                        formatOptions,
                        format,
                        value => this._saveCredentialReader(this._readerWithPatch(reader, { capabilities: { accepted_formats: [value] } })),
                        { ariaLabel: t("mqtt.tagReaders.format") }
                      )
                    )}
                    ${this._renderMqttSettingRow(
                      t("mqtt.tagReaders.normalization.label"),
                      t("mqtt.tagReaders.normalization.help"),
                      this._renderMqttChoiceGroup(
                        normalizationOptions,
                        binding.normalization || reader.capabilities?.normalization || "raw",
                        value => this._saveCredentialReader(this._readerWithPatch(reader, {
                          source_binding: { normalization: value },
                          capabilities: { normalization: value },
                        })),
                        { ariaLabel: t("mqtt.tagReaders.normalization.label") }
                      )
                    )}
                  </div>
                  <div class="mqtt-reader-group">
                    <div class="mqtt-reader-group-title">${t("mqtt.tagReaders.authenticationBehavior")}</div>
                    ${this._renderMqttSettingRow(
                      t("mqtt.tagReaders.operationMode"),
                      modeHelp,
                      this._renderMqttChoiceGroup(
                        modeOptions,
                        reader.operation_mode || "authenticate_pending_action",
                        value => this._saveCredentialReader(this._readerWithPatch(reader, { operation_mode: value })),
                        { ariaLabel: t("mqtt.tagReaders.operationMode"), columns: 3 }
                      )
                    )}
                    ${this._renderMqttSettingRow(
                      t("mqtt.tagReaders.authenticationPolicy"),
                      t("mqtt.tagReaders.authenticationPolicyHelp"),
                      this._renderMqttChoiceGroup(
                        authPolicyOptions,
                        reader.authentication_policy || "tag_only",
                        value => this._saveCredentialReader(this._readerWithPatch(reader, { authentication_policy: value })),
                        { ariaLabel: t("mqtt.tagReaders.authenticationPolicy") }
                      )
                    )}
                    ${operationMode === "direct_action" ? this._renderMqttSettingRow(
                      t("mqtt.tagReaders.directAction"),
                      t("mqtt.tagReaders.directActionSelectHelp"),
                      this._renderMqttChoiceGroup(
                        directActionOptions,
                        reader.direct_action || "",
                        value => this._saveCredentialReader(this._readerWithPatch(reader, { direct_action: value || null })),
                        { ariaLabel: t("mqtt.tagReaders.directAction"), columns: 3 }
                      )
                    ) : ""}
                  </div>
                  <div class="mqtt-reader-group">
                    <div class="mqtt-reader-group-title">${t("mqtt.tagReaders.safetyTiming")}</div>
                    ${this._renderMqttSettingRow(
                      t("mqtt.tagReaders.cooldown"),
                      t("mqtt.tagReaders.cooldownHelp"),
                      html`
                      <rubise-textfield
                        type="number"
                        min="0"
                        max="3600"
                        .value=${String(reader.scan_cooldown_seconds ?? 2)}
                        @change=${e => this._saveCredentialReader(this._readerWithPatch(reader, { scan_cooldown_seconds: Number(e.target.value || 0) }))}
                      ></rubise-textfield>
                      `
                    )}
                  </div>
                  <div class="reader-actions mqtt-reader-actions">
                    <rubise-button outlined ?disabled=${busy} @click=${() => this._deleteCredentialReader(reader.reader_id, reader.name)}>
                      ${t("mqtt.tagReaders.deleteReader")}
                    </rubise-button>
                  </div>
                  </div>` : ""}
                </article>
              `;
            })}
          </div>
        ` : html`
          <div class="empty-note">${t("mqtt.tagReaders.empty")}</div>
        `}
        <div class="mqtt-footer-actions">
          <span class="status-pill">${t("mqtt.tagReaders.subscriptionCount", { count: status.tag_reader_subscriptions ?? 0 })}</span>
        </div>
      </ha-card>
    `;
  }

  _renderDiscovery() {
    const t = this.t || ((key) => key);
    const mqtt = this._mqttConfig();
    const commands = mqtt.commands ?? {};
    const discovery = mqtt.discovery ?? {};
    const sensorSources = this._discoverySensorSources(discovery);
    const status = this._mqttStatus();
    const sourceOptions = [
      ["mqtt", t("mqtt.discovery.sourceMqtt")],
      ["rf_bridge", t("mqtt.discovery.sourceRfBridge")],
      ["esphome", t("mqtt.discovery.sourceEsphome")],
      ["ha_entity", t("mqtt.discovery.sourceHaEntity")],
      ["manual", t("mqtt.discovery.sourceManual")],
    ];
    const alarmDiscoveryUnavailable = Boolean(discovery.publish_alarm_control_panel) && !commands.enabled;
    const warnings = [t("mqtt.discovery.warning")];
    if (discovery.enabled) warnings.push(t("mqttManager.warnings.discoveryEnabled"));
    if (alarmDiscoveryUnavailable) warnings.push(t("mqttManager.help.commands.disabled"));
    // The backend joins "code" / "code:value" entries with "; ".
    for (const entry of String(status.discovery_warning || "").split(";").map(item => item.trim()).filter(Boolean)) {
      const [code, value = ""] = entry.split(":");
      const key = `mqtt.discovery.warnings.${code}`;
      const text = t(key, { value });
      warnings.push(text && text !== key ? text : t("mqtt.discovery.statusWarning", { warning: entry }));
    }

    return html`
      <ha-card class="tab-shell grouped-settings">
        ${this._renderTabHeading(t("mqttManager.sections.discovery"), t("mqttManager.modern.discoveryDescription"))}
        ${this._renderWarningList(warnings)}
        <section class="modern-section">
          <div class="modern-section-body">
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.discovery.enable")}</div>
            <div class="field-desc">${t("mqtt.discovery.enableHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(discovery.enabled)}
            @change=${e => this._updateMqttNested("discovery", { enabled: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div class="field-label">${t("mqtt.discovery.prefix")}</div>
          <rubise-textfield
            class="topic-input"
            .value=${discovery.prefix ?? "homeassistant"}
            @change=${e => this._updateMqttNested("discovery", { prefix: e.target.value })}
          ></rubise-textfield>
        </div>
          </div>
        </section>
        <section class="modern-section">
          <div class="modern-section-head"><div><h3>${t("mqtt.discovery.publishBinarySensors")}</h3><p>${t("mqtt.discovery.managedSensorSourcesHelp")}</p></div></div>
          <div class="modern-section-body">
        <div class="field-row">
          <div class="field-label">${t("mqtt.discovery.publishAlarmPanel")}</div>
          <ha-switch
            .checked=${Boolean(discovery.publish_alarm_control_panel)}
            @change=${e => this._updateMqttNested("discovery", { publish_alarm_control_panel: e.target.checked })}
          ></ha-switch>
        </div>
        <div class="field-row">
          <div class="field-label">${t("mqtt.discovery.publishBinarySensors")}</div>
          <ha-switch
            .checked=${Boolean(discovery.publish_binary_sensors)}
            @change=${e => this._updateMqttNested("discovery", { publish_binary_sensors: e.target.checked })}
          ></ha-switch>
        </div>
        ${this._renderMqttSettingRow(
          t("mqtt.discovery.managedSensorSources"),
          t("mqtt.discovery.managedSensorSourcesHelp"),
          html`
          <div class="mqtt-managed-source-grid">
            ${sourceOptions.map(([source, label]) => html`
              <label class="mqtt-managed-source-item">
                <input
                  type="checkbox"
                  .checked=${sensorSources[source] !== false}
                  @change=${e => this._updateDiscoverySensorSource(source, e.target.checked)}
                />
                <span>${label}</span>
              </label>
            `)}
          </div>
          `
        )}
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.discovery.publishSensorActivity")}</div>
            <div class="field-desc">${t("mqtt.discovery.publishSensorActivityHelp")}</div>
          </div>
          <ha-switch
            .checked=${Boolean(discovery.publish_sensor_activity)}
            @change=${e => this._updateMqttNested("discovery", { publish_sensor_activity: e.target.checked })}
          ></ha-switch>
        </div>
          </div>
        </section>
        <section class="modern-section">
          <div class="modern-section-body">
        <div class="field-row">
          <div>
            <div class="field-label">${t("mqtt.discovery.retainDiscovery")}</div>
            <div class="field-desc">${t("mqtt.discovery.retainDiscoveryHelp")}</div>
          </div>
          <ha-switch
            .checked=${discovery.retain_discovery !== false}
            @change=${e => this._updateMqttNested("discovery", { retain_discovery: e.target.checked })}
          ></ha-switch>
        </div>
          </div>
        </section>
        ${this._renderActions(true)}
      </ha-card>
    `;
  }

  _renderTabHeading(title, description, actions = html``) {
    return html`
      <div class="tab-heading">
        <div class="tab-heading-copy">
          <h2>${title}</h2>
          ${description ? html`<p>${description}</p>` : ""}
        </div>
        ${actions ? html`<div class="button-row">${actions}</div>` : ""}
      </div>
    `;
  }

  _renderModernSection(title, description, body, options = {}) {
    return html`
      <section class="modern-section ${options.className || ""}">
        <div class="modern-section-head">
          <div>
            <h3>${title}</h3>
            ${description ? html`<p>${description}</p>` : ""}
          </div>
          ${options.status ? html`<span class="status-pill ${options.statusClass || ""}">${options.status}</span>` : ""}
        </div>
        <div class="modern-section-body">${body}</div>
      </section>
    `;
  }

  _toggleReader(readerId) {
    const next = new Set(this._expandedReaders);
    next.has(readerId) ? next.delete(readerId) : next.add(readerId);
    this._expandedReaders = next;
  }

  _handleSectionKeydown(event, sections) {
    const direction = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    const boundary = event.key === "Home" || event.key === "End";
    if (!direction && !boundary) return;
    const currentIndex = Math.max(0, sections.findIndex(section => section.id === this._section));
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? sections.length - 1
        : (currentIndex + direction + sections.length) % sections.length;
    event.preventDefault();
    this._selectSection(sections[nextIndex].id);
    this.updateComplete.then(() => this.renderRoot
      ?.querySelector(`.section-btn[data-section="${sections[nextIndex].id}"]`)
      ?.focus());
  }

  _summaryMetrics() {
    const mqtt = this._mqttConfig();
    const status = this._mqttStatus();
    const warnings = this._warningItems(mqtt, status);
    return [
      [this.t("mqttManager.status.bridge"), this._statusText(mqtt, status)],
      [this.t("mqttManager.modern.subscriptions"), String(status.subscriptions ?? 0)],
      [this.t("mqttManager.status.sensorBindings"), String(this._mqttBindings().length)],
      [this.t("mqttManager.sections.tagReaders"), String(this._mqttTagReaders().length)],
      [this.t("mqttManager.status.discovery"), mqtt.discovery?.enabled ? this.t("common.enabled") : this.t("common.disabled")],
      [this.t("mqttManager.modern.attention"), String(warnings.length)],
    ];
  }

  _renderMqttChoiceGroup(options, selectedValue, onSelect, config = {}) {
    const columns = Number(config.columns) === 3 ? "columns-3" : "";
    return html`
      <div
        class="mqtt-choice-group ${columns}"
        role="radiogroup"
        aria-label=${config.ariaLabel || ""}
      >
        ${options.map(([value, label, icon = "mdi:circle-outline"]) => {
          const selected = selectedValue === value;
          return html`
            <button
              type="button"
              class="mqtt-choice-option ${selected ? "selected" : ""}"
              role="radio"
              aria-checked=${selected ? "true" : "false"}
              data-value=${value}
              @click=${() => onSelect(value)}
              @keydown=${event => this._handleMqttChoiceKeydown(event, options, onSelect)}
            >
              <ha-icon icon=${icon}></ha-icon>
              <span class="mqtt-choice-label">${label}</span>
              ${selected ? html`<ha-icon class="mqtt-choice-check" icon="mdi:check-circle"></ha-icon>` : html`<span></span>`}
            </button>
          `;
        })}
      </div>
    `;
  }

  _handleMqttChoiceKeydown(event, options, onSelect) {
    const direction = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    }[event.key];
    const isBoundaryKey = event.key === "Home" || event.key === "End";
    if (!direction && !isBoundaryKey) return;

    const buttons = Array.from(event.currentTarget.parentElement?.querySelectorAll(".mqtt-choice-option") || []);
    if (!buttons.length) return;
    const currentIndex = Math.max(0, buttons.indexOf(event.currentTarget));
    const nextIndex = event.key === "Home"
      ? 0
      : event.key === "End"
        ? buttons.length - 1
        : (currentIndex + direction + buttons.length) % buttons.length;
    event.preventDefault();
    buttons[nextIndex]?.focus();
    onSelect(options[nextIndex][0]);
  }

  _formatDiagTime(value) {
    if (!value) return this.t?.("common.never") || "Never";
    return formatDateTime(value, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      includeSeconds: true,
      fallback: String(value),
    });
  }

  async _loadDiagnostics({ quiet = false } = {}) {
    if (!this.hass || this._diagLoading || this._diagRequest) return;
    this._diagLoading = true;
    const epoch = this._diagEpoch;
    const request = {};
    this._diagRequest = request;
    try {
      const [status, bindings, events] = await Promise.all([
        this.hass.callApi("GET", "home_alarm/mqtt/diagnostics/status"),
        this.hass.callApi("GET", "home_alarm/mqtt/diagnostics/bindings"),
        this.hass.callApi("GET", "home_alarm/mqtt/diagnostics/events?limit=200"),
      ]);
      if (epoch !== this._diagEpoch) return;
      this._diagStatus = status?.status || {};
      this._diagBindings = Array.isArray(bindings?.bindings) ? bindings.bindings : [];
      this._diagEvents = Array.isArray(events?.events) ? events.events : [];
      if (!this._diagBindingId && this._diagBindings.length) this._diagBindingId = this._diagBindings[0].binding_id;
      this._error = null;
    } catch (err) {
      if (!quiet && epoch === this._diagEpoch) this._error = formatApiError(err, this.t?.("mqtt.diagnostics.loadFailed") || "MQTT diagnostics failed");
    } finally {
      if (this._diagRequest === request) {
        this._diagRequest = null;
        this._diagLoading = false;
      }
    }
  }

  _startDiagnosticsPolling() {
    this._stopDiagnosticsPolling();
    this._diagPoll = setInterval(() => {
      if (this._section === "diagnostics") this._loadDiagnostics({ quiet: true });
    }, 2000);
  }

  _stopDiagnosticsPolling() {
    if (this._diagPoll) clearInterval(this._diagPoll);
    this._diagPoll = null;
  }

  openSection(section) {
    const requested = String(section || "").trim();
    const allowed = new Set([
      "overview", "publishing", "commands", "sensors", "tag_readers",
      "diagnostics", "discovery", "advanced", "help",
    ]);
    if (!allowed.has(requested)) return;
    void this._selectSection(requested);
  }

  openCredentialReader(readerId = "") {
    const id = String(readerId || "").trim();
    void this._selectSection("tag_readers").then(() => {
      if (!id) return;
      this._expandedReaders = new Set([...this._expandedReaders, id]);
      this.updateComplete.then(() => {
        const cards = this.renderRoot?.querySelectorAll?.("[data-reader-id]") || [];
        for (const card of cards) {
          if (card.getAttribute("data-reader-id") === id) {
            card.scrollIntoView?.({ behavior: "smooth", block: "nearest" });
            break;
          }
        }
      });
    });
  }

  async _selectSection(section) {
    const epoch = ++this._diagEpoch;
    // Action results belong to the section where the action ran.
    if (section !== this._section) this._actionMessage = null;
    if (this._section === "diagnostics" && section !== "diagnostics") {
      this._stopDiagnosticsPolling();
      if (this._diagStatus?.listening?.active) {
        try { await this.hass.callApi("POST", "home_alarm/mqtt/diagnostics/stop", {}); } catch (_) { /* isolated */ }
      }
    }
    this._section = section;
    if (section === "diagnostics") {
      await this._loadDiagnostics();
      if (epoch === this._diagEpoch && this._section === "diagnostics" && this.isConnected) this._startDiagnosticsPolling();
    }
    if (section === "sensors" || section === "overview") await this._loadDiagnostics({ quiet: true });
  }

  async _startDiagnosticsListener() {
    this._diagLoading = true;
    try {
      const body = {
        scope: this._diagScope,
        duration_minutes: Number(this._diagDuration || 5),
        binding_id: this._diagBindingId || null,
      };
      if (this._diagScope === "selected_topic") body.topic = String(this._diagTopic || "").trim();
      const response = await this.hass.callApi("POST", "home_alarm/mqtt/diagnostics/listen", body);
      this._diagStatus = { ...this._diagStatus, listening: response?.listening || { active: true } };
      await this._loadDiagnostics({ quiet: true });
    } catch (err) {
      this._error = formatApiError(err, this.t?.("mqtt.diagnostics.listenFailed") || "MQTT diagnostics listener failed");
    } finally {
      this._diagLoading = false;
    }
  }

  async _stopDiagnosticsListener() {
    try {
      await this.hass.callApi("POST", "home_alarm/mqtt/diagnostics/stop", {});
      this._diagStatus = { ...this._diagStatus, listening: { active: false } };
    } catch (err) {
      this._error = formatApiError(err, this.t?.("mqtt.diagnostics.stopFailed") || "MQTT diagnostics stop failed");
    }
  }

  async _evaluateDiagnosticPayload() {
    if (!this._diagBindingId) return;
    this._diagLoading = true;
    try {
      this._diagEvaluation = await this.hass.callApi("POST", "home_alarm/mqtt/diagnostics/evaluate_binding", {
        binding_id: this._diagBindingId,
        payload: this._diagPayload,
        retained: Boolean(this._diagRetained),
        qos: Number(this._diagQos || 0),
        dry_run: true,
      });
      this._error = null;
    } catch (err) {
      this._error = formatApiError(err, this.t?.("mqtt.diagnostics.evaluateFailed") || "MQTT diagnostics evaluation failed");
    } finally {
      this._diagLoading = false;
    }
  }

  async _clearDiagnostics() {
    try {
      await this.hass.callApi("POST", "home_alarm/mqtt/diagnostics/clear", {});
      this._diagEvents = [];
      this._diagEvaluation = null;
      await this._loadDiagnostics({ quiet: true });
    } catch (err) {
      this._error = formatApiError(err, this.t?.("mqtt.diagnostics.clearFailed") || "MQTT diagnostics cleanup failed");
    }
  }

  _diagnosticCommands(binding) {
    if (!binding) return null;
    const payload = binding.expected_values?.active?.[0] || "ON";
    const topic = binding.topic || "<BINDING_TOPIC>";
    return {
      cmd: `mosquitto_pub -h <BROKER_HOST> -p 1883 -t "${topic}" -m ${payload}`,
      powershell: `mosquitto_pub -h <BROKER_HOST> -p 1883 -t '${topic}' -m '${payload}'`,
      posix: `mosquitto_pub -h <BROKER_HOST> -p 1883 \\\n+  -t '${topic}' \\\n+  -m '${payload}'`.replace(/\n\+/g, "\n"),
    };
  }

  _renderHelp() {
    const t = this.t || ((key) => key);
    const mqtt = this._mqttConfig();
    const status = this._mqttStatus();
    const topics = this._topicContext();
    const commands = mqtt.commands ?? {};
    const external = mqtt.external_sensor_events ?? {};
    const readers = this._mqttTagReaders();
    const reader = this._selectedHelpReader();
    const readerBinding = reader ? this._readerBinding(reader) : {};
    const bindings = this._mqttBindings();
    const selectedBinding = this._selectedHelpBinding();
    const bindingCfg = selectedBinding?.config ?? {};
    const commandOptions = ["PING", "STATUS", "ARM_HOME", "ARM_AWAY", "ARM_NIGHT", "ARM_VACATION", "ARM_CUSTOM_BYPASS", "DISARM"];
    const genericSensorPayload = JSON.stringify({
      sensor_id: "garage_door",
      sensor_name: "Garage Door",
      sensor_type: "door",
      event: "contact",
      state: "open",
      source: "manual_test",
    });
    const topicRows = [
      [t("mqttManager.help.topics.availability"), topics.availability, t("mqttManager.help.direction.outbound"), t("mqttManager.help.topics.availabilityDescription")],
      [t("mqttManager.help.topics.state"), topics.state, t("mqttManager.help.direction.outbound"), t("mqttManager.help.topics.stateDescription")],
      [t("mqttManager.help.topics.status"), topics.status, t("mqttManager.help.direction.outbound"), t("mqttManager.help.topics.statusDescription")],
      [t("mqttManager.help.topics.events"), topics.event, t("mqttManager.help.direction.outbound"), t("mqttManager.help.topics.eventsDescription")],
      [t("mqttManager.help.topics.commands"), topics.command, t("mqttManager.help.direction.inbound"), t("mqttManager.help.topics.commandsDescription")],
      [t("mqttManager.help.topics.commandResults"), topics.command_result, t("mqttManager.help.direction.outbound"), t("mqttManager.help.topics.commandResultsDescription")],
      [t("mqttManager.help.topics.sensorEvents"), topics.sensor_event, t("mqttManager.help.direction.inbound"), t("mqttManager.help.topics.sensorEventsDescription")],
    ];
    const bindingReady = Boolean(
      selectedBinding
      && mqtt.enabled
      && mqtt.sensor_bindings?.enabled
      && selectedBinding.sensor?.enabled !== false
      && selectedBinding.binding?.enabled !== false
      && bindingCfg.topic
      && !/[+#]/.test(bindingCfg.topic)
      && !Object.values(topics).includes(bindingCfg.topic)
    );
    const bindingReason = !selectedBinding
      ? t("mqttManager.help.bindings.noBindings")
      : !mqtt.enabled
        ? t("mqttManager.help.bindings.bridgeDisabled")
        : !mqtt.sensor_bindings?.enabled
          ? t("mqttManager.help.bindings.globalDisabled")
          : selectedBinding.sensor?.enabled === false
            ? t("mqttManager.help.bindings.sensorDisabled")
            : selectedBinding.binding?.enabled === false
              ? t("mqttManager.help.bindings.bindingDisabled")
              : !bindingCfg.topic
                ? t("mqttManager.help.bindings.topicMissing")
                : /[+#]/.test(bindingCfg.topic)
                  ? t("mqttManager.help.bindings.wildcardTopic")
                  : Object.values(topics).includes(bindingCfg.topic)
                    ? t("mqttManager.help.bindings.reservedTopic")
                    : t("mqttManager.help.bindings.ready");
    const readerPayload = this._readerPayload(readerBinding);

    return html`
      <ha-card class="tab-shell">
        ${this._renderTabHeading(t("mqttManager.sections.help"), t("mqttManager.help.intro"))}
        <div class="info-banner">
          <ha-icon icon="mdi:book-open-page-variant-outline" style="--mdc-icon-size:18px"></ha-icon>
          <span>${t("mqttManager.help.intro")}</span>
        </div>
        <div class="help-stack">
          <div class="help-controls">
            <label class="help-control">
              <span>${t("mqttManager.help.platform")}</span>
              <select class="ha-select" @change=${e => { this._helpPlatform = e.target.value; }}>
                <option value="powershell" ?selected=${this._helpPlatform === "powershell"}>${t("mqttManager.help.platforms.powershell")}</option>
                <option value="posix" ?selected=${this._helpPlatform === "posix"}>${t("mqttManager.help.platforms.posix")}</option>
                <option value="raw" ?selected=${this._helpPlatform === "raw"}>${t("mqttManager.help.platforms.raw")}</option>
              </select>
            </label>
            <span class="help-status ${status.available ? "good" : "warn"}">
              <ha-icon icon=${status.available ? "mdi:check-circle-outline" : "mdi:alert-circle-outline"} style="--mdc-icon-size:16px"></ha-icon>
              ${status.available
                ? t("mqttManager.help.bridgeAvailable", { count: status.subscriptions ?? 0 })
                : t("mqttManager.help.bridgeUnavailable")}
            </span>
          </div>

          ${this._renderHelpSection("mdi:server-network", t("mqttManager.help.broker.title"), html`
            <p>${t("mqttManager.help.broker.description")}</p>
            <div class="help-grid">
              <div class="help-note"><strong>${t("mqttManager.help.broker.whereTitle")}</strong>${t("mqttManager.help.broker.whereBody")}</div>
              <div class="help-note"><strong>${t("mqttManager.help.broker.addressTitle")}</strong>${t("mqttManager.help.broker.addressBody")}</div>
              <div class="help-note"><strong>${t("mqttManager.help.broker.integrationTitle")}</strong>${t("mqttManager.help.broker.integrationBody")}</div>
              <div class="help-note"><strong>${t("mqttManager.help.broker.securityTitle")}</strong>${t("mqttManager.help.broker.securityBody")}</div>
            </div>
            <ol class="help-list">
              <li>${t("mqttManager.help.broker.stepInstall")}</li>
              <li>${t("mqttManager.help.broker.stepIntegration")}</li>
              <li>${t("mqttManager.help.broker.stepEnable")}</li>
              <li>${t("mqttManager.help.broker.stepSubscribe")}</li>
            </ol>
            ${this._renderHelpCode("status-subscribe", t("mqttManager.help.examples.subscribeStatus"), this._subscribeExample(topics.status))}
            <p>${t("mqttManager.help.broker.authNote")}</p>
          `, true)}

          ${this._renderHelpSection("mdi:transit-connection-variant", t("mqttManager.help.topics.title"), html`
            <p>${t("mqttManager.help.topics.description")}</p>
            <div class="help-table">
              ${[t("mqttManager.help.topics.purpose"), t("mqttManager.help.topics.topic"), t("mqttManager.help.topics.direction"), t("mqttManager.help.topics.behavior")].map(value => html`<div class="help-table-head">${value}</div>`)}
              ${topicRows.map(row => row.map(value => html`<div>${value}</div>`))}
            </div>
            <p>${t("mqttManager.help.topics.retainWarning")}</p>
          `)}

          ${this._renderHelpSection("mdi:shield-key-outline", t("mqttManager.help.commands.title"), html`
            <p>${t("mqttManager.help.commands.description")}</p>
            <div class="help-controls">
              <label class="help-control">
                <span>${t("mqttManager.help.commands.choose")}</span>
                <select class="ha-select" @change=${e => { this._helpCommand = e.target.value; }}>
                  ${commandOptions.map(command => html`<option value=${command} ?selected=${this._helpCommand === command}>${command}</option>`)}
                </select>
              </label>
            </div>
            ${this._renderHelpCode("result-subscribe", t("mqttManager.help.examples.subscribeResults"), this._subscribeExample(topics.command_result))}
            ${this._renderHelpCode("command-publish", t("mqttManager.help.examples.publishCommand"), this._commandExample(this._helpCommand))}
            <div class="help-grid">
              <div class="help-note"><strong><code>code</code></strong>${t("mqttManager.help.commands.code")}</div>
              <div class="help-note"><strong><code>request_id</code></strong>${t("mqttManager.help.commands.requestId")}</div>
              <div class="help-note"><strong><code>source</code></strong>${t("mqttManager.help.commands.source")}</div>
              <div class="help-note"><strong>${t("mqttManager.help.commands.resultsTitle")}</strong>${t("mqttManager.help.commands.results")}</div>
            </div>
            <p>${commands.enabled ? t("mqttManager.help.commands.enabled") : t("mqttManager.help.commands.disabled")}</p>
            <p>${t("mqttManager.help.commands.denials")}</p>
          `, true)}

          ${this._renderHelpSection("mdi:motion-sensor", t("mqttManager.help.genericSensors.title"), html`
            <p>${t("mqttManager.help.genericSensors.description")}</p>
            ${this._renderHelpCode("sensor-event", t("mqttManager.help.examples.publishSensorEvent"), this._publishExample(topics.sensor_event, genericSensorPayload))}
            <p>${external.enabled ? t("mqttManager.help.genericSensors.enabled") : t("mqttManager.help.genericSensors.disabled")}</p>
            <p>${t("mqttManager.help.genericSensors.distinction")}</p>
          `)}

          ${this._renderHelpSection("mdi:link-variant", t("mqttManager.help.bindings.title"), html`
            <p>${t("mqttManager.help.bindings.description")}</p>
            <div class="button-row" style="padding:0;border:0">
              <rubise-button outlined @click=${this._openSensors}>
                <ha-icon icon="mdi:motion-sensor" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                ${t("mqttManager.help.bindings.openSensors")}
              </rubise-button>
            </div>
            <ol class="help-list">
              <li>${t("mqttManager.help.bindings.stepNew")}</li>
              <li>${t("mqttManager.help.bindings.stepExisting")}</li>
              <li>${t("mqttManager.help.bindings.stepConfigure")}</li>
              <li>${t("mqttManager.help.bindings.stepReload")}</li>
            </ol>
            ${bindings.length ? html`
              <div class="help-controls">
                <label class="help-control">
                  <span>${t("mqttManager.help.bindings.choose")}</span>
                  <select class="ha-select" @change=${e => { this._helpBindingId = e.target.value; }}>
                    ${bindings.map(item => html`
                      <option value=${item.key} ?selected=${selectedBinding?.key === item.key}>${item.sensor.sensor_name || item.sensorId} · ${item.config.topic || t("common.none")}</option>
                    `)}
                  </select>
                </label>
                <span class="help-status ${bindingReady ? "good" : "warn"}">
                  <ha-icon icon=${bindingReady ? "mdi:check-circle-outline" : "mdi:alert-circle-outline"} style="--mdc-icon-size:16px"></ha-icon>
                  ${bindingReason}
                </span>
              </div>
              <div class="help-grid">
                <div class="help-note"><strong>${t("mqttManager.help.bindings.topic")}</strong><code>${bindingCfg.topic || t("common.none")}</code></div>
                <div class="help-note"><strong>${t("mqttManager.help.bindings.format")}</strong>${bindingCfg.payload_format || "text"} · ${t("mqttManager.help.bindings.qos")} ${bindingCfg.qos ?? mqtt.qos ?? 1}</div>
                <div class="help-note"><strong>${t("mqttManager.help.bindings.acceptedActive")}</strong>${[...this._payloadList(bindingCfg.open_payloads), ...this._payloadList(bindingCfg.active_payloads), ...this._payloadList(bindingCfg.detected_payloads), ...this._payloadList(bindingCfg.wet_payloads)].join(", ") || t("common.none")}</div>
                <div class="help-note"><strong>${t("mqttManager.help.bindings.acceptedInactive")}</strong>${[...this._payloadList(bindingCfg.closed_payloads), ...this._payloadList(bindingCfg.inactive_payloads), ...this._payloadList(bindingCfg.clear_payloads), ...this._payloadList(bindingCfg.dry_payloads)].join(", ") || t("common.none")}</div>
              </div>
              ${String(bindingCfg.payload_format || "text") === "json" ? html`
                <p>${t("mqttManager.help.bindings.paths", {
                  state: bindingCfg.json_state_path || "state",
                  id: bindingCfg.json_sensor_id_path || "id",
                  match: bindingCfg.match_sensor_id || t("common.none"),
                })}</p>
                <div class="help-grid">
                  <div class="help-note"><strong>${t("sensors.bindings.jsonEventPath")}</strong><code>${bindingCfg.json_event_path || t("common.none")}</code></div>
                  <div class="help-note"><strong>${t("sensors.bindings.jsonNamePath")}</strong><code>${bindingCfg.json_name_path || t("common.none")}</code></div>
                </div>
              ` : ""}
              ${this._renderHelpCode("binding-active", t("mqttManager.help.examples.publishBindingActive"), this._publishExample(bindingCfg.topic || "<BINDING_TOPIC>", this._bindingPayload(selectedBinding, true)))}
              ${this._renderHelpCode("binding-inactive", t("mqttManager.help.examples.publishBindingInactive"), this._publishExample(bindingCfg.topic || "<BINDING_TOPIC>", this._bindingPayload(selectedBinding, false)))}
            ` : html`<ha-alert alert-type="info">${t("mqttManager.help.bindings.noBindings")}</ha-alert>`}
            <p>${t("mqttManager.help.bindings.mapping")}</p>
            <div class="help-table">
              ${[t("mqttManager.help.rejections.reason"), t("mqttManager.help.rejections.meaning"), t("mqttManager.help.rejections.action"), t("mqttManager.help.rejections.effect")].map(value => html`<div class="help-table-head">${value}</div>`)}
              ${[
                ["invalid_payload", t("mqttManager.help.rejections.invalidPayload"), t("mqttManager.help.rejections.checkJson"), t("mqttManager.help.rejections.noTrigger")],
                ["payload_not_mapped", t("mqttManager.help.rejections.notMapped"), t("mqttManager.help.rejections.checkLists"), t("mqttManager.help.rejections.noTrigger")],
                ["sensor_id_mismatch", t("mqttManager.help.rejections.idMismatch"), t("mqttManager.help.rejections.checkId"), t("mqttManager.help.rejections.intentionalIgnore")],
                ["retained_message_ignored", t("mqttManager.help.rejections.retained"), t("mqttManager.help.rejections.publishWithoutRetain"), t("mqttManager.help.rejections.noTrigger")],
                ["internal_error", t("mqttManager.help.rejections.internal"), t("mqttManager.help.rejections.checkLogs"), t("mqttManager.help.rejections.noTrigger")],
                [t("mqttManager.help.rejections.noSubscription"), t("mqttManager.help.rejections.noSubscriptionMeaning"), t("mqttManager.help.rejections.reload"), t("mqttManager.help.rejections.notReceived")],
              ].map(row => row.map(value => html`<div>${value}</div>`))}
            </div>
            <p>${t("mqttManager.help.bindings.observability")}</p>
          `)}

          ${this._renderHelpSection("mdi:tag-multiple-outline", t("mqttManager.help.readers.title"), html`
            <p>${t("mqttManager.help.readers.description")}</p>
            ${readers.length ? html`
              <div class="help-controls">
                <label class="help-control">
                  <span>${t("mqttManager.help.readers.choose")}</span>
                  <select class="ha-select" @change=${e => { this._helpReaderId = e.target.value; }}>
                    ${readers.map(item => html`<option value=${item.reader_id} ?selected=${reader?.reader_id === item.reader_id}>${item.name || item.reader_id}</option>`)}
                  </select>
                </label>
              </div>
              <div class="help-grid">
                <div class="help-note"><strong>${t("mqttManager.help.readers.topic")}</strong><code>${readerBinding.topic || t("common.none")}</code></div>
                <div class="help-note"><strong>${t("mqttManager.help.readers.payload")}</strong>${readerBinding.payload_format || "plain"}${readerBinding.payload_format === "json" ? ` · ${readerBinding.json_path || "credential"}` : ""}</div>
                <div class="help-note"><strong>${t("mqttManager.help.readers.mode")}</strong>${this._readerModeLabel(reader?.operation_mode)}</div>
                <div class="help-note"><strong>${t("mqttManager.help.readers.policy")}</strong>${reader?.authentication_policy || "tag_only"} · ${readerBinding.normalization || "raw"}</div>
              </div>
              ${this._renderHelpCode("reader-publish", t("mqttManager.help.examples.publishTagScan"), this._publishExample(readerBinding.topic || "<TAG_READER_TOPIC>", readerPayload))}
            ` : html`<ha-alert alert-type="info">${t("mqttManager.help.readers.noReaders")}</ha-alert>`}
            <p>${t("mqttManager.help.readers.safety")}</p>
          `)}

          ${this._renderHelpSection("mdi:alert-circle-outline", t("mqttManager.help.troubleshooting.title"), html`
            <ul class="help-list">
              <li>${t("mqttManager.help.troubleshooting.unavailable")}</li>
              <li>${t("mqttManager.help.troubleshooting.noResult")}</li>
              <li>${t("mqttManager.help.troubleshooting.invalidPayload")}</li>
              <li>${t("mqttManager.help.troubleshooting.retained")}</li>
              <li>${t("mqttManager.help.troubleshooting.reload")}</li>
            </ul>
            <p>${t("mqttManager.help.troubleshooting.privacy")}</p>
          `)}
        </div>
      </ha-card>
    `;
  }

  _renderAdvanced() {
    const t = this.t || ((key) => key);
    const mqtt = this._mqttConfig();
    const topicRows = this._topicContext();
    const commandExample = JSON.stringify({
      command: "ARM_HOME",
      code: "0012",
      request_id: crypto.randomUUID(),
      expires_at: new Date(Date.now() + 30000).toISOString(),
      source: "hallway_panel",
    }, null, 2);
    const sensorExample = JSON.stringify({
      sensor_id: "garage_door",
      sensor_name: "Garage Door",
      sensor_type: "door",
      event: "contact",
      state: "open",
      source: "mqtt",
    }, null, 2);

    return html`
      <ha-card class="tab-shell">
        ${this._renderTabHeading(t("mqttManager.sections.advanced"), t("mqttManager.modern.advancedDescription"))}
        <div class="info-banner">
          <ha-icon icon="mdi:code-json" style="--mdc-icon-size:18px"></ha-icon>
          <span>${t("mqttManager.help.advanced")}</span>
        </div>
        ${this._renderModernSection(
          t("mqttManager.fields.schema"),
          t("mqttManager.modern.schemaHelp"),
          html`<div class="key-value-list">${Object.entries(topicRows).map(([key, value]) => html`
            <div class="key-value-row"><span>${key}</span><strong class="reader-technical-id">${value}</strong></div>
          `)}</div>`,
          { status: MQTT_SCHEMA }
        )}
        <details class="modern-section collapsible-section">
          <summary>${t("mqttManager.fields.commandExample")}</summary>
          <div class="modern-section-body">${this._renderHelpCode("advanced-command", t("mqttManager.fields.commandExample"), commandExample)}</div>
        </details>
        <details class="modern-section collapsible-section">
          <summary>${t("mqttManager.fields.sensorEventExample")}</summary>
          <div class="modern-section-body">${this._renderHelpCode("advanced-sensor", t("mqttManager.fields.sensorEventExample"), sensorExample)}</div>
        </details>
        <div class="modern-actions">${this._renderActions(true)}</div>
      </ha-card>
    `;
  }

  _renderSection() {
    switch (this._section) {
      case "publishing": return this._renderPublishing();
      case "commands": return this._renderCommands();
      case "sensors": return this._renderSensors();
      case "tag_readers": return this._renderTagReaders();
      case "diagnostics": return this._renderDiagnostics();
      case "discovery": return this._renderDiscovery();
      case "advanced": return this._renderAdvanced();
      case "help": return this._renderHelp();
      case "overview":
      default: return this._renderOverview();
    }
  }

  render() {
    if (!this.config) return html``;
    const t = this.t || ((key) => key);
    const sections = [
      { id: "overview", icon: "mdi:view-dashboard-outline", label: t("mqttManager.sections.overview") },
      { id: "publishing", icon: "mdi:publish", label: t("mqttManager.sections.publishing") },
      { id: "commands", icon: "mdi:shield-key-outline", label: t("mqttManager.sections.commands") },
      { id: "sensors", icon: "mdi:motion-sensor", label: t("mqttManager.sections.sensors") },
      { id: "tag_readers", icon: "mdi:tag-multiple-outline", label: t("mqttManager.sections.tagReaders") },
      { id: "diagnostics", icon: "mdi:stethoscope", label: t("mqttManager.sections.diagnostics") },
      { id: "discovery", icon: "mdi:radar", label: t("mqttManager.sections.discovery") },
      { id: "advanced", icon: "mdi:tune-variant", label: t("mqttManager.sections.advanced") },
      { id: "help", icon: "mdi:help-circle-outline", label: t("mqttManager.sections.help") },
    ];

    const utilitySections = new Set(["advanced", "help"]);
    return html`
      <div class="mqtt-page">
        <ha-card>
          <header class="feature-header">
            <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:message-processing-outline"></ha-icon></div>
            <div class="feature-copy">
              <h1>${t("mqttManager.title")}</h1>
              <p class="feature-subtitle">${t("mqttManager.subtitle")}</p>
            </div>
            <div class="header-actions">
              <span class="status-pill ${this._statusClass(this._mqttConfig(), this._mqttStatus())}">
                ${this._statusText(this._mqttConfig(), this._mqttStatus())}
              </span>
            </div>
          </header>
          <div class="summary-strip" aria-label=${t("mqttManager.modern.summary")}>
            ${this._summaryMetrics().map(([label, value]) => html`
              <div class="summary-item"><span class="summary-value">${value}</span><span class="summary-label">${label}</span></div>
            `)}
          </div>
          <nav class="section-nav modern-nav" role="tablist" aria-label=${t("mqttManager.title")}>
            ${sections.map(section => html`
              <button
                class="section-btn ${utilitySections.has(section.id) ? "utility-tab" : ""} ${this._section === section.id ? "active" : ""}"
                data-section=${section.id}
                @click=${() => this._selectSection(section.id)}
                @keydown=${event => this._handleSectionKeydown(event, sections)}
                title=${section.label}
                aria-label=${section.label}
                role="tab"
                aria-selected=${this._section === section.id ? "true" : "false"}
                tabindex=${this._section === section.id ? "0" : "-1"}
              >
                <ha-icon icon=${section.icon}></ha-icon>
                <span>${section.label}</span>
              </button>
            `)}
          </nav>
          <label class="mobile-section-select">
            <span class="sr-only">${t("mqttManager.modern.section")}</span>
            <select class="ha-select" .value=${this._section} @change=${event => this._selectSection(event.target.value)}>
              ${sections.map(section => html`<option value=${section.id} ?selected=${String(section.id) === String(this._section)}>${section.label}</option>`)}
            </select>
          </label>
          ${this._error ? html`<ha-alert class="tab-error" alert-type="error" .title=${t("common.error")}>${this._error}</ha-alert>` : ""}
          ${this._actionMessage ? html`<ha-alert class="tab-error" alert-type="success">${this._actionMessage}</ha-alert>` : ""}
        </ha-card>
        ${this._renderSection()}
        ${this._mqttWizard ? html`<rubise-mqtt-sensor-wizard
          open
          start-mode=${this._mqttWizard.mode || ""}
          .hass=${this.hass}
          .config=${this.config}
          .t=${this.t}
          @mqtt-wizard-closed=${this._closeMqttWizard}
          @mqtt-wizard-walk-test=${this._openWalkTest}
          @mqtt-wizard-advanced=${this._mqttWizardAdvanced}></rubise-mqtt-sensor-wizard>` : ""}
      </div>
    `;
  }
}

customElements.define("ha-alarm-mqtt-manager", HomeAlarmMqttManager);
