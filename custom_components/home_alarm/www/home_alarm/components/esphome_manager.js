export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";
import { ModalFocusController } from "./modal_focus_controller.js?v=1";
import { stableOperation, submitDialogMutation } from "./dialog_commit.js?v=4";

import { formatLocalizedApiError, getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";

const { LitElement, html, css } = getLit();

const ROLE_LABELS = {
  relay: "Relay",
  state_checker: "State Checker",
  alarm_panel: "Alarm Panel",
  credential_reader: "Credential Reader",
};

const ROLE_HELP = {
  relay: "RF/event ingress device. Registers inbound RF sensor services and receives only minimal state updates.",
  state_checker: "Display/LED device. Receives alarm state, trigger, sensor activity, pairing, and SOS updates.",
  alarm_panel: "Keypad/display device. Receives status updates and exposes arm/disarm intent services.",
  credential_reader: "Dedicated NFC/fingerprint terminal. Sends credential presentations to the Credential Manager and receives safe feedback.",
};

function clone(value) {
  return JSON.parse(JSON.stringify(value == null ? null : value));
}

function slugifyService(value, fallback = "esphome_device") {
  const text = String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9_]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .replace(/_+/g, "_");
  // ESPHome keeps a leading digit of the node name in its action names.
  return (text || fallback).slice(0, 64);
}

function entityListText(values) {
  return Array.isArray(values) ? values.join(", ") : "";
}

function parseEntityList(value) {
  return String(value || "")
    .split(",")
    .map(v => v.trim())
    .filter(Boolean);
}

class HomeAlarmESPHomeManager extends LitElement {
  static properties = {
    hass:              { attribute: false },
    config:            { attribute: false },
    t:                 { attribute: false },
    language:          { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _section:          { state: true },
    _manager:          { state: true },
    _discovery:        { state: true },
    _loading:          { state: true },
    _discovering:      { state: true },
    _saving:           { state: true },
    _error:            { state: true },
    _status:           { state: true },
    _deviceDialog:     { state: true },
    _deviceForm:       { state: true },
    _fingerprintDialog:{ state: true },
    _fingerprintDetections: { state: true },
    _readerOperations: { state: true },
    _helpLoaded:       { state: true },
    _helpError:        { state: true },
    _purgeDialog:      { state: true },
    _deviceDrawer:     { state: true },
    _drawerSection:    { state: true },
    _drawerNotice:     { state: true },
    _deviceMutations:  { state: true },
  };

  static styles = rubiseStyles(css`
    :host {
      display: block;
      width: 100%;
      max-width: 100%;
      min-width: 0;
      box-sizing: border-box;
    }
    :host *, :host *::before, :host *::after { box-sizing: border-box; }
    ha-card {
      display: block;
      margin-bottom: var(--rubise-space-4);
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      overflow: hidden;
    }

    /* ── Page header + section navigation ───────────────────── */
    .section-tabs {
      display: inline-flex;
      gap: 4px;
      padding: 4px;
      margin: 0 0 var(--rubise-space-4);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      flex-wrap: wrap;
      max-width: 100%;
    }
    .section-tabs button {
      border: none;
      background: transparent;
      color: var(--rubise-text-2);
      border-radius: var(--rubise-radius-sm);
      min-height: 36px;
      padding: 7px 14px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .section-tabs button:hover { color: var(--rubise-text); background: var(--rubise-surface-hover); }
    .section-tabs button.active {
      color: var(--rubise-accent-text);
      background: var(--rubise-surface);
      box-shadow: var(--rubise-shadow-sm);
    }

    /* ── Managed devices card ───────────────────────────────── */
    .manager-surface { position: relative; z-index: 2; overflow: visible; }
    .manager-heading {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-4);
      min-width: 0;
      padding: var(--rubise-space-4) var(--rubise-space-5);
      border-bottom: 1px solid var(--rubise-border);
    }
    .manager-heading-copy { min-width: 0; display: grid; gap: 2px; }
    .manager-heading h2 {
      margin: 0;
      font: var(--rubise-font-card-title);
      color: var(--rubise-text);
    }
    .manager-heading p {
      margin: 0;
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    .manager-heading-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
    }
    .role-groups { display: grid; gap: 0; }
    .role-group { min-width: 0; border-top: 1px solid var(--rubise-border-soft); }
    .role-group:first-child { border-top: 0; }
    .role-group-head {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      padding: 9px var(--rubise-space-5);
      color: var(--rubise-text-2);
      background: var(--rubise-surface-inset);
    }
    .role-group-head ha-icon { --mdc-icon-size: 18px; color: var(--rubise-accent-text); }
    .role-group-head h3 {
      margin: 0;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .role-count {
      margin-left: auto;
      font: var(--rubise-font-meta);
      font-variant-numeric: tabular-nums;
    }
    .device-list { min-width: 0; }
    .device-row {
      display: grid;
      grid-template-columns: minmax(220px, 1.2fr) minmax(120px, .55fr) minmax(220px, 1.35fr) auto;
      align-items: center;
      gap: var(--rubise-space-4);
      min-width: 0;
      max-width: 100%;
      padding: 11px var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border-soft);
      transition: background var(--rubise-transition);
    }
    .device-row:first-child { border-top: 0; }
    .device-row:hover { background: color-mix(in srgb, var(--rubise-accent) 4%, transparent); }
    .device-identity {
      display: grid;
      grid-template-columns: 36px minmax(0, 1fr);
      align-items: center;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .device-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      display: grid;
      place-items: center;
      background: var(--rubise-accent-tint);
      color: var(--rubise-accent-text);
      flex: 0 0 auto;
    }
    .device-icon ha-icon { --mdc-icon-size: 20px; }
    .device-title { min-width: 0; flex: 1; }
    .device-name {
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .device-name-button {
      display: block;
      width: 100%;
      min-width: 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--rubise-text);
      font: inherit;
      font-weight: 600;
      text-align: left;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
    }
    .device-name-button:hover { color: var(--rubise-accent-text); }
    .device-node,
    .device-health-copy {
      min-width: 0;
      max-width: 100%;
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .device-meta {
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .device-state {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      flex-wrap: wrap;
    }
    .device-health {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      min-width: 0;
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .device-health > ha-icon { --mdc-icon-size: 18px; flex: 0 0 auto; }
    .device-health.problem { color: var(--rubise-danger-text); }
    .device-health.warning { color: var(--rubise-warning-text); }
    .device-health.ready { color: var(--rubise-success-text); }
    .device-row-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 6px;
      min-width: 0;
    }
    .device-row-actions rubise-button {
      min-width: 0;
      max-width: min(230px, 100%);
      overflow: hidden;
    }
    .badges { display: flex; gap: 6px; flex-wrap: wrap; }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 22px;
      border-radius: var(--rubise-radius-pill);
      padding: 2px 9px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      white-space: nowrap;
    }
    .badge.ok { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .badge.warn { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .badge.off { background: var(--rubise-neutral-tint); color: var(--rubise-text-3); }
    .actions {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .empty {
      padding: var(--rubise-space-6) var(--rubise-space-4);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      text-align: center;
      display: grid;
      justify-items: center;
      gap: var(--rubise-space-3);
    }
    .details {
      display: grid;
      gap: 4px;
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    .details strong { color: var(--rubise-text); }
    .danger-btn { --mdc-theme-primary: var(--rubise-danger); }
    .danger-btn[raised] { --mdc-theme-on-primary: #fff; }

    /* ── Action menu ────────────────────────────────────────── */
    .action-menu { position: relative; flex: 0 0 auto; }
    .action-menu summary {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text-2);
      cursor: pointer;
      list-style: none;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .action-menu summary::-webkit-details-marker { display: none; }
    .action-menu[open] summary,
    .action-menu summary:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .action-menu summary:focus-visible,
    .section-tabs button:focus-visible,
    .device-name-button:focus-visible,
    .drawer-tabs button:focus-visible,
    .icon-button:focus-visible {
      outline: none;
      box-shadow: var(--rubise-focus-ring);
    }
    .menu-popover {
      position: absolute;
      z-index: 8;
      top: calc(100% + 4px);
      right: 0;
      width: max-content;
      max-width: min(260px, calc(100vw - 40px));
      padding: 5px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface);
      box-shadow: var(--rubise-shadow-md);
    }
    .menu-popover button {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 9px 10px;
      border: 0;
      border-radius: var(--rubise-radius-xs);
      background: transparent;
      color: var(--rubise-text);
      font: inherit;
      font-size: 13px;
      text-align: left;
      cursor: pointer;
    }
    .menu-popover button:hover,
    .menu-popover button:focus-visible { background: var(--rubise-surface-hover); outline: none; }
    .menu-popover button.danger { color: var(--rubise-danger-text); }
    .menu-popover ha-icon { --mdc-icon-size: 17px; flex: 0 0 auto; }

    /* ── Lifecycle / discovery sections ─────────────────────── */
    .lifecycle-section {
      margin-top: var(--rubise-space-4);
      border-radius: var(--rubise-radius-lg);
      overflow: hidden;
      background: var(--rubise-surface);
    }
    .lifecycle-section > header {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      min-width: 0;
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-bottom: 1px solid var(--rubise-border);
    }
    .lifecycle-section h2 { margin: 0; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .lifecycle-section p { margin: 0 0 0 6px; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .lifecycle-count {
      margin-left: auto;
      display: inline-flex;
      align-items: center;
      min-height: 22px;
      padding: 0 9px;
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font-size: 12px;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .lifecycle-row {
      display: grid;
      grid-template-columns: minmax(180px, 1fr) minmax(150px, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-3);
      min-width: 0;
      padding: 10px var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .lifecycle-row:first-child { border-top: 0; }
    .bounded-text {
      min-width: 0;
      max-width: 100%;
      overflow-wrap: anywhere;
      word-break: break-word;
    }
    .technical { font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace); font-size: 12.5px; }

    /* ── Fingerprint status ─────────────────────────────────── */
    .fingerprint-status {
      border-top: 1px solid var(--rubise-border-soft);
      margin-top: 2px;
      padding-top: 10px;
      display: grid;
      gap: 9px;
      min-width: 0;
    }
    .fingerprint-status-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      min-width: 0;
    }
    .fingerprint-status-title {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
    }
    .fingerprint-status-title ha-icon {
      color: var(--rubise-accent-text);
      --mdc-icon-size: 20px;
      flex: 0 0 auto;
    }
    .fingerprint-facts {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--rubise-space-2);
      min-width: 0;
    }
    .fingerprint-fact {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset);
      padding: 8px 10px;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .fingerprint-fact small {
      display: block;
      font: var(--rubise-font-eyebrow);
      font-size: 10.5px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .fingerprint-fact strong {
      display: block;
      margin-top: 3px;
      color: var(--rubise-text);
      font-size: 12.5px;
      font-weight: 600;
      line-height: 1.35;
    }
    .reader-row-status {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }
    .reader-row-status.error { color: var(--rubise-danger-text); }
    .reader-row-status.success { color: var(--rubise-success-text); }

    /* ── Device drawer ──────────────────────────────────────── */
    .drawer-layer {
      position: fixed;
      inset: 0;
      z-index: 30;
      pointer-events: none;
    }
    .drawer-scrim {
      position: absolute;
      inset: 0;
      border: 0;
      background: color-mix(in srgb, #000 50%, transparent);
      pointer-events: auto;
      cursor: default;
    }
    .device-drawer {
      position: absolute;
      inset: 0 0 0 auto;
      width: min(620px, calc(100vw - 24px));
      display: grid;
      grid-template-rows: auto auto minmax(0, 1fr);
      min-width: 0;
      max-width: 100%;
      background: var(--rubise-surface);
      border-left: 1px solid var(--rubise-border);
      box-shadow: var(--rubise-shadow-md);
      color: var(--rubise-text);
      pointer-events: auto;
      animation: drawer-in .16s ease-out;
    }
    @keyframes drawer-in { from { transform: translateX(20px); opacity: .7; } }
    .drawer-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      min-width: 0;
      padding: var(--rubise-space-5) var(--rubise-space-5) var(--rubise-space-4);
      border-bottom: 1px solid var(--rubise-border);
    }
    .drawer-heading { min-width: 0; display: grid; gap: 3px; }
    .drawer-heading h2 { margin: 0; font: var(--rubise-font-card-title); font-size: 18px; color: var(--rubise-text); overflow-wrap: anywhere; }
    .drawer-heading p { margin: 0; color: var(--rubise-text-2); font: var(--rubise-font-meta); overflow-wrap: anywhere; }
    .icon-button {
      width: 36px;
      height: 36px;
      display: grid;
      place-items: center;
      flex: 0 0 auto;
      border: 0;
      border-radius: var(--rubise-radius-sm);
      background: transparent;
      color: var(--rubise-text-2);
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .icon-button:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .drawer-tabs {
      display: flex;
      gap: 4px;
      min-width: 0;
      margin: var(--rubise-space-3) var(--rubise-space-5) 0;
      padding: 4px;
      overflow-x: auto;
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
    }
    .drawer-tabs button {
      flex: 1 0 auto;
      min-height: 34px;
      padding: 6px 12px;
      border: 0;
      border-radius: var(--rubise-radius-sm);
      background: transparent;
      color: var(--rubise-text-2);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .drawer-tabs button:hover { color: var(--rubise-text); background: var(--rubise-surface-hover); }
    .drawer-tabs button[aria-selected="true"] {
      color: var(--rubise-accent-text);
      background: var(--rubise-surface);
      box-shadow: var(--rubise-shadow-sm);
    }
    .drawer-body {
      min-width: 0;
      overflow: auto;
      padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-6);
    }
    .drawer-notice {
      min-height: 18px;
      margin-bottom: var(--rubise-space-2);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .drawer-section { display: grid; gap: var(--rubise-space-4); min-width: 0; }
    .drawer-section h3 {
      margin: 0;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .key-values {
      display: grid;
      grid-template-columns: minmax(120px, .55fr) minmax(0, 1fr);
      margin: 0;
      border-top: 1px solid var(--rubise-border-soft);
    }
    .key-values dt,
    .key-values dd {
      min-width: 0;
      margin: 0;
      padding: 9px 0;
      border-bottom: 1px solid var(--rubise-border-soft);
      font-size: 13px;
      line-height: 1.4;
    }
    .key-values dt { padding-right: 14px; color: var(--rubise-text-2); }
    .key-values dd { overflow-wrap: anywhere; color: var(--rubise-text); }
    .bounded-list { display: grid; min-width: 0; border-top: 1px solid var(--rubise-border-soft); }
    .bounded-list-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: 10px;
      min-width: 0;
      padding: 8px 0;
      border-bottom: 1px solid var(--rubise-border-soft);
    }
    .bounded-list-row code { min-width: 0; white-space: normal; overflow-wrap: anywhere; word-break: break-word; }
    .copy-button { width: 32px; height: 32px; }
    .drawer-actions {
      display: flex;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
      padding-top: 2px;
    }
    .drawer-subsection { display: grid; gap: var(--rubise-space-2); min-width: 0; }
    .drawer-section .fingerprint-status { border-top: 0; margin: 0; padding: 0; }
    .drawer-section .fingerprint-facts {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 0;
      border-top: 1px solid var(--rubise-border-soft);
    }
    .drawer-section .fingerprint-fact {
      border: 0;
      border-bottom: 1px solid var(--rubise-border-soft);
      border-radius: 0;
      background: transparent;
      padding: 9px 6px 9px 0;
    }
    .drawer-section .fingerprint-fact:nth-child(even) { padding-left: 12px; border-left: 1px solid var(--rubise-border-soft); }

    /* ── Dialogs ────────────────────────────────────────────── */
    rubise-dialog { --rubise-dialog-max-width: min(720px, calc(100vw - 32px)); }
    .dialog-form {
      display: flex;
      flex-direction: column;
      gap: var(--rubise-space-4);
      padding: 0;
      min-width: 0;
      max-width: 720px;
    }
    .field-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--rubise-space-3);
    }
    .field-wide { grid-column: 1 / -1; }
    .field-label {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      margin: 0 0 5px;
    }
    .field-help {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      margin: 4px 0 0;
    }
    input.ha-input,
    textarea.ha-textarea {
      width: 100%;
      min-height: 42px;
      background: var(--rubise-surface-2);
      color: var(--rubise-text);
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      padding: 9px 12px;
      font: inherit;
      font-size: 14px;
    }
    input.ha-input:focus,
    textarea.ha-textarea:focus {
      outline: none;
      border-color: var(--rubise-accent);
      box-shadow: 0 0 0 1px var(--rubise-accent);
    }
    select.ha-select { width: 100%; }
    textarea.ha-textarea { min-height: 76px; resize: vertical; }
    .dialog-form label { font: var(--rubise-font-body); color: var(--rubise-text); }
    .dialog-form label input[type="checkbox"] { accent-color: var(--rubise-accent); margin-right: 8px; }
    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-4) 0 0;
      border-top: 1px solid var(--rubise-border);
      margin-top: 4px;
    }
    .summary {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      padding: 10px 14px;
      background: var(--rubise-surface-inset);
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    .summary strong { color: var(--rubise-text); }
    .entity-list { display: grid; gap: 0; }
    .entity-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      min-width: 0;
      padding: 9px 0;
      border-bottom: 1px solid var(--rubise-border-soft);
    }
    .entity-row > div { min-width: 0; }
    .service-list {
      display: grid;
      gap: 6px;
      margin: 0;
      padding: 0;
      list-style: none;
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace);
      font-size: 12px;
    }
    .service-list li {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-xs);
      padding: 7px 9px;
      background: var(--rubise-surface-inset);
      overflow-wrap: anywhere;
    }
    .hint {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    ha-alert { display: block; margin: 0 0 var(--rubise-space-3); }
    .dialog-form ha-alert { margin: 0; }

    /* ── Responsive ─────────────────────────────────────────── */
    @media (max-width: 900px) {
      .device-row {
        grid-template-columns: minmax(190px, 1fr) minmax(0, 1fr) auto;
      }
      .device-row > .device-state { display: none; }
    }
    @media (max-width: 640px) {
      .field-grid { grid-template-columns: 1fr; }
      .fingerprint-facts { grid-template-columns: 1fr; }
      .drawer-section .fingerprint-fact:nth-child(even) { padding-left: 0; border-left: 0; }
      .actions, .manager-heading-actions { justify-content: flex-start; }
      .section-tabs { display: flex; width: 100%; }
      .section-tabs button { flex: 1 1 140px; justify-content: center; }
      .manager-heading { align-items: flex-start; flex-direction: column; padding: var(--rubise-space-4); }
      .manager-heading-actions { width: 100%; justify-content: flex-start; }
      .manager-heading-actions rubise-button { flex: 1 1 130px; }
      .role-group-head, .device-row, .lifecycle-row, .lifecycle-section > header { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .device-row {
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 10px;
        margin: 10px;
        padding: 12px;
        border: 1px solid var(--rubise-border-soft);
        border-radius: var(--rubise-radius-md);
      }
      .device-row:first-child { border-top: 1px solid var(--rubise-border-soft); }
      .device-health { grid-column: 1 / -1; }
      .device-row-actions { grid-column: 1 / -1; justify-content: flex-start; flex-wrap: wrap; }
      .device-row-actions rubise-button { flex: 1 1 150px; max-width: 100%; }
      .lifecycle-section > header { align-items: flex-start; flex-wrap: wrap; }
      .lifecycle-section p { width: 100%; margin-left: 0; }
      .lifecycle-row { grid-template-columns: minmax(0, 1fr); }
      .lifecycle-row .actions { justify-content: flex-start; }
      .device-drawer { width: 100%; }
      .drawer-header { padding: var(--rubise-space-4); }
      .drawer-tabs { margin: var(--rubise-space-3) var(--rubise-space-4) 0; }
      .drawer-body { padding: var(--rubise-space-4) var(--rubise-space-4) var(--rubise-space-6); }
      .key-values { grid-template-columns: 1fr; }
      .key-values dt { padding-bottom: 2px; border-bottom: 0; }
      .key-values dd { padding-top: 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      .device-drawer { animation: none; }
    }

  `);

  constructor() {
    super();
    this._section = "devices";
    this._manager = null;
    this._discovery = null;
    this._loading = false;
    this._managerLoadPromise = null;
    this._managerReloadQueued = false;
    this._managerPollTimer = null;
    this._viewEpoch = 0;
    this._managerLoadToken = null;
    this._panelConnected = false;
    this._discovering = false;
    this._saving = false;
    this._error = null;
    this._status = "";
    this._deviceDialog = null;
    this._deviceForm = null;
    this._fingerprintDialog = null;
    this._fingerprintDialogTrigger = null;
    this._fingerprintDetections = {};
    this._fingerprintDetectionPending = new Map();
    this._fingerprintDetectionEpoch = 0;
    this._fingerprintDialogEpoch = 0;
    this._purgeDialog = null;
    this._readerOperations = {};
    this._deviceDrawer = null;
    this._drawerSection = "overview";
    this._drawerNotice = "";
    this._deviceMutations = {};
    const drawerOwner = this;
    this._drawerFocus = new ModalFocusController({
      get renderRoot() {
        return drawerOwner.renderRoot?.querySelector?.(".device-drawer") || null;
      },
    }, () => this._closeDeviceDrawer());
    this._helpLoaded = false;
    this._helpError = "";
  }

  connectedCallback() {
    super.connectedCallback();
    this._panelConnected = true;
    this._viewEpoch += 1;
    this._loadManager();
    this._startManagerPolling();
  }

  updated(changedProperties) {
    if (changedProperties.has("hass") && this.hass) {
      const previousHass = changedProperties.get("hass");
      const wasConnected = previousHass?.connected !== false;
      const isConnected = this.hass.connected !== false;
      if (isConnected && ((!this._manager && !this._loading) || !wasConnected)) {
        this._loadManager();
      }
    }
    if (changedProperties.has("_deviceDrawer")) {
      if (this._deviceDrawer) {
        queueMicrotask(() => this._drawerFocus.activate("[data-drawer-close]"));
      } else {
        this._drawerFocus.deactivate();
      }
    }
    if (
      changedProperties.has("_manager")
      && this._deviceDrawer?.managed_id
      && this._manager
      && !this._manager.devices?.[this._deviceDrawer.managed_id]
    ) {
      this._closeDeviceDrawer();
    }
  }

  disconnectedCallback() {
    this._panelConnected = false;
    this._viewEpoch += 1;
    this._managerLoadToken = null;
    this._managerLoadPromise = null;
    this._managerReloadQueued = false;
    this._loading = false;
    this._discovering = false;
    this._saving = false;
    this._deviceMutations = {};
    this._stopManagerPolling();
    this._fingerprintDetectionEpoch += 1;
    this._fingerprintDialogEpoch += 1;
    this._fingerprintDetectionPending.clear();
    this._fingerprintDialog = null;
    this._fingerprintDialogTrigger = null;
    this._readerOperations = {};
    this._purgeDialog = null;
    this._drawerFocus.deactivate({ restoreFocus: false });
    super.disconnectedCallback();
  }

  _startManagerPolling() {
    this._stopManagerPolling();
    this._managerPollTimer = globalThis.setInterval(() => {
      if (this.isConnected && this.hass?.connected !== false) void this._loadManager();
    }, 30000);
  }

  _stopManagerPolling() {
    if (this._managerPollTimer !== null) {
      globalThis.clearInterval(this._managerPollTimer);
      this._managerPollTimer = null;
    }
  }

  async _loadManager() {
    if (!this.hass || !this._panelConnected) return;
    if (this._loading) {
      this._managerReloadQueued = true;
      return this._managerLoadPromise;
    }
    this._loading = true;
    this._error = null;
    const viewEpoch = this._viewEpoch;
    const loadToken = Symbol("manager-load");
    this._managerLoadToken = loadToken;
    this._managerLoadPromise = (async () => {
      let failure = null;
      do {
        this._managerReloadQueued = false;
        const hass = this.hass;
        if (!hass || !this._isViewCurrent(viewEpoch)) return;
        try {
          const response = await hass.callApi("GET", "home_alarm/esphome_manager/devices");
          if (!this._isViewCurrent(viewEpoch) || this._managerLoadToken !== loadToken) return;
          this._manager = response;
          failure = null;
        } catch (error) {
          if (!this._isViewCurrent(viewEpoch) || this._managerLoadToken !== loadToken) return;
          failure = error;
          if (!this._managerReloadQueued) throw error;
          continue;
        }
        this._fingerprintDetectionEpoch += 1;
        this._fingerprintDetectionPending.clear();
        this._fingerprintDetections = {};
        const detectionEpoch = this._fingerprintDetectionEpoch;
        queueMicrotask(() => this._detectUnreadyFingerprintModules(detectionEpoch));
      } while (this._managerReloadQueued);
      if (failure) throw failure;
    })();
    try {
      await this._managerLoadPromise;
    } catch (e) {
      if (this._isViewCurrent(viewEpoch) && this._managerLoadToken === loadToken) {
        this._error = this._apiErrorMessage(e);
      }
    } finally {
      if (this._managerLoadToken === loadToken) {
        this._loading = false;
        this._managerLoadPromise = null;
        this._managerLoadToken = null;
      }
    }
  }

  _isViewCurrent(viewEpoch) {
    return this._panelConnected && viewEpoch === this._viewEpoch;
  }

  _viewContext() {
    return { viewEpoch: this._viewEpoch, hass: this.hass };
  }

  _isContextCurrent(context) {
    return Boolean(context?.hass) && this._isViewCurrent(context.viewEpoch);
  }

  requestPanelRefresh() {
    return this._loadManager();
  }

  _apiErrorMessage(error) {
    return formatLocalizedApiError(error, this.t, "errors.unexpected");
  }

  _applyMutationResponse(response, successKey) {
    const t = this.t || (key => key);
    if (!response || typeof response !== "object") {
      throw new Error("esphome_manager_invalid_response");
    }
    if (response.devices && typeof response.devices === "object") {
      this._manager = response;
    }
    const result = String(response.result || "").trim();
    const runtimeFailed = ["failed", "partial_failure"].includes(
      response.runtime_application?.status,
    );
    const cleanupPending = Number(response.hardware_cleanup?.pending || 0) > 0
      || response.hardware_cleanup?.pending === true;
    if ((result === "ok" || result === "success") && !runtimeFailed && !cleanupPending) {
      this._status = t(successKey);
      return true;
    }
    this._status = "";
    this._error = t(
      result === "partial_failure" || runtimeFailed || cleanupPending
        ? "esphome.manager.modern.feedback.partialFailure"
        : "esphome.manager.modern.feedback.operationFailed",
    );
    return false;
  }

  async openManagedDevice(managedId) {
    this._section = "devices";
    if (!this._manager) await this._loadManager();
    const device = this._manager?.devices?.[managedId];
    if (!device) {
      await this._discover();
      return false;
    }
    this._openDeviceDrawer(device);
    return true;
  }

  _openDeviceDrawer(device, section = "overview") {
    if (!device) return;
    this._drawerSection = section;
    this._drawerNotice = "";
    this._deviceDrawer = device;
  }

  _closeDeviceDrawer() {
    this._deviceDrawer = null;
    this._drawerNotice = "";
  }

  async _onSectionTabKeydown(event) {
    const tabs = ["devices", "builder", "help"];
    const current = Math.max(0, tabs.indexOf(this._section));
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    await this._selectSection(tabs[next]);
    await this.updateComplete;
    this.renderRoot?.querySelector?.(`[data-section-tab="${tabs[next]}"]`)?.focus();
  }

  async _onDrawerTabKeydown(event) {
    const tabs = ["overview", "entities", "services", "diagnostics"];
    const current = Math.max(0, tabs.indexOf(this._drawerSection));
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % tabs.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    this._drawerSection = tabs[next];
    await this.updateComplete;
    this.renderRoot?.querySelector?.(`[data-drawer-tab="${tabs[next]}"]`)?.focus();
  }

  async _copyText(value) {
    const text = String(value || "");
    if (!text) return;
    const viewEpoch = this._viewEpoch;
    try {
      await navigator.clipboard.writeText(text);
      if (!this._isViewCurrent(viewEpoch)) return;
      const message = (this.t || (key => key))("esphome.manager.modern.copied");
      if (this._deviceDrawer) this._drawerNotice = message;
      else this._status = message;
    } catch (_error) {
      if (!this._isViewCurrent(viewEpoch)) return;
      const message = (this.t || (key => key))("esphome.manager.modern.copyFailed");
      if (this._deviceDrawer) this._drawerNotice = message;
      else this._status = message;
    }
  }

  async openFingerprintWorkflow(workflow = {}) {
    const viewEpoch = this._viewEpoch;
    const moduleId = String(workflow.builder_module_id || workflow.module_id || "").trim();
    if (!moduleId) {
      this._error = "fingerprint_builder_module_required";
      return false;
    }
    this._section = "builder";
    await this.updateComplete;
    const builder = this.renderRoot?.querySelector("ha-alarm-esphome-builder");
    if (!builder?.openFingerprintWorkflow) {
      this._error = "fingerprint_builder_unavailable";
      return false;
    }
    return builder.openFingerprintWorkflow({ ...workflow, builder_module_id: moduleId });
  }

  async _selectSection(section) {
    if (this._deviceDrawer) this._closeDeviceDrawer();
    this._section = section;
    if (section !== "help" || this._helpLoaded) return;
    const viewEpoch = this._viewEpoch;
    this._helpError = "";
    try {
      await import("./esphome_help.js?v=8");
      if (!this._isViewCurrent(viewEpoch) || this._section !== "help") return;
      this._helpLoaded = true;
    } catch (error) {
      if (this._isViewCurrent(viewEpoch) && this._section === "help") {
        this._helpError = "help_unavailable";
      }
    }
  }

  _renderHelp() {
    const t = this.t || (key => key);
    if (this._helpError) return html`
      <ha-card>
        <div class="empty">
          <ha-alert alert-type="error">${t("esphome.help.unavailable")}</ha-alert>
          <rubise-button outlined @click=${() => { this._helpLoaded = false; this._selectSection("help"); }}>${t("common.retry")}</rubise-button>
        </div>
      </ha-card>
    `;
    if (!this._helpLoaded) return html`<ha-card><div class="empty"><ha-circular-progress active></ha-circular-progress></div></ha-card>`;
    return html`
      <ha-alarm-esphome-help
        .hass=${this.hass}
        .t=${t}
        @esphome-help-navigate=${event => this._selectSection(event.detail && event.detail.section)}
      ></ha-alarm-esphome-help>
    `;
  }

  async _discover() {
    if (!this.hass || !this._panelConnected || this._discovering) return;
    const context = this._viewContext();
    this._discovering = true;
    this._error = null;
    this._status = "";
    try {
      const discovery = await context.hass.callApi("GET", "home_alarm/esphome_manager/discover");
      if (!this._isContextCurrent(context)) return;
      this._discovery = discovery;
      this._status = (this.t || (key => key))("esphome.manager.modern.feedback.discoveryFound", {
        count: ((this._discovery && this._discovery.devices) || []).length,
      });
    } catch (e) {
      if (this._isContextCurrent(context)) this._error = this._apiErrorMessage(e);
    } finally {
      if (this._isContextCurrent(context)) this._discovering = false;
    }
  }

  _roleIcon(role) {
    if (role === "relay") return "mdi:radio-tower";
    if (role === "state_checker") return "mdi:led-on";
    if (role === "alarm_panel") return "mdi:dialpad";
    if (role === "credential_reader") return "mdi:card-account-details-outline";
    return "mdi:chip";
  }

  _serviceNames(device) {
    const serviceNames = (this._manager && this._manager.service_names) || {};
    if (serviceNames[device.managed_id]) return serviceNames[device.managed_id];
    const node = device.esphome_node_name || "";
    const services = device.services || { outgoing: [], incoming: [] };
    return {
      outgoing: (services.outgoing || []).map(key => ({ key, service: `${node}_${key}` })),
      incoming: (services.incoming || []).map(key => ({ key, service: `${node}_${key}` })),
    };
  }

  _defaultDeviceFromDiscovery(row) {
    const label = (row && row.label) || (row && row.ha_device_name) || "ESPHome Device";
    const role = row && row.inferred_role && row.inferred_role !== "unknown" ? row.inferred_role : "";
    return {
      managed_id: "",
      label,
      ha_device_id: (row && row.ha_device_id) || "",
      entity_ids: (row && row.entity_ids) || [],
      esphome_node_name: (row && row.esphome_node_name) || slugifyService(label),
      role,
      origin: (row && row.origin) || "discovered",
      enabled: true,
      capabilities: {
        guessed_from_entities: (row && row.entity_ids) || [],
        yaml_profile: null,
      },
    };
  }

  _openManual() {
    this._deviceDialog = { mode: "create", source: "manual" };
    this._deviceForm = {
      managed_id: "",
      label: "ESPHome Device",
      ha_device_id: "",
      entity_ids: [],
      esphome_node_name: "esphome_device",
      role: "",
      origin: "manual",
      enabled: true,
      capabilities: { guessed_from_entities: [], yaml_profile: null },
    };
    this._error = null;
    this._saving = false;
  }

  _openDiscovered(row) {
    this._deviceDialog = { mode: "create", source: "discovered", inference: (row && row.inference) || null };
    this._deviceForm = this._defaultDeviceFromDiscovery(row);
    this._error = null;
    this._saving = false;
  }

  _openEdit(device) {
    this._deviceDialog = { mode: "update", source: device.origin || "manual" };
    this._deviceForm = clone(device);
    this._error = null;
    this._saving = false;
  }

  _closeDeviceDialog() {
    this._deviceDialog = null;
    this._deviceForm = null;
  }

  _patchDevice(patch) {
    this._deviceForm = { ...(this._deviceForm || {}), ...patch };
  }

  _setDeviceLabel(label) {
    const previous = (this._deviceForm && this._deviceForm.label) || "";
    const currentNode = (this._deviceForm && this._deviceForm.esphome_node_name) || "";
    const next = { label };
    if (!currentNode || currentNode === slugifyService(previous)) {
      next.esphome_node_name = slugifyService(label);
    }
    this._patchDevice(next);
  }

  async _saveDevice() {
    if (!this._deviceForm) return;
    if (!this._deviceForm.role) {
      this._error = (this.t || (key => key))("esphome.manager.modern.form.roleRequired");
      return;
    }
    this._error = null;
    this._status = "";
    const deviceForm = clone(this._deviceForm);
    const deviceDialog = this._deviceDialog ? { ...this._deviceDialog } : null;
    const action = deviceDialog && deviceDialog.mode === "update" ? "update" : "create";
    const intent = { action, device: deviceForm };
    if (action === "update") intent.id = deviceForm.managed_id;
    const operation = stableOperation(deviceDialog?.operation, intent);
    const body = { ...intent, operation_id: operation.operationId };
    this._saving = true;
    this._deviceDialog = { ...deviceDialog, operation };
    try {
      await submitDialogMutation({
        draft: { deviceDialog: { ...deviceDialog, operation }, deviceForm, error: this._error },
        close: () => { this._closeDeviceDialog(); },
        reopen: (remembered, error) => {
          this._deviceDialog = remembered?.deviceDialog ?? this._deviceDialog;
          this._deviceForm = remembered?.deviceForm ? clone(remembered.deviceForm) : this._deviceForm;
          this._saving = false;
          this._error = this._apiErrorMessage(error);
        },
        dispatch: async () => {
          const context = this._viewContext();
          const response = await context.hass.callApi("POST", "home_alarm/esphome_manager/device", body);
          if (!this._isContextCurrent(context)) {
            this._saving = false;
            return;
          }
          try {
            this._applyMutationResponse(response, "esphome.manager.modern.feedback.saved");
          } catch (error) {
            this._error = this._apiErrorMessage(error);
          }
          this._saving = false;
        },
      });
    } catch (_error) {
      // reopen already handled by submitDialogMutation
    }
  }

  async _toggleDevice(device, enabled) {
    const id = String(device?.managed_id || "").trim();
    if (!id || this._deviceMutations[id]) return;
    this._deviceMutations = { ...this._deviceMutations, [id]: true };
    this._error = null;
    this._status = "";
    const context = this._viewContext();
    try {
      const response = await context.hass.callApi("POST", "home_alarm/esphome_manager/device", {
        action: "toggle",
        id: device.managed_id,
        enabled,
      });
      if (!this._isContextCurrent(context)) return;
      this._applyMutationResponse(
        response,
        enabled ? "esphome.manager.modern.feedback.enabled" : "esphome.manager.modern.feedback.disabled",
      );
    } catch (e) {
      if (this._isContextCurrent(context)) this._error = this._apiErrorMessage(e);
    } finally {
      if (!this._isContextCurrent(context)) return;
      const next = { ...this._deviceMutations };
      delete next[id];
      this._deviceMutations = next;
    }
  }

  async _deleteDevice(device) {
    const label = device?.label || device?.managed_id || "device";
    if (!(await rubiseConfirm(this, (this.t || (key => key))("esphome.manager.modern.confirm.remove", { name: label }), { danger: true }))) return;
    this._error = null;
    this._status = "";
    const context = this._viewContext();
    try {
      const preview = await context.hass.callApi("POST", "home_alarm/esphome_manager/device", {
        action: "lifecycle_preview",
        lifecycle_action: "exclude",
        id: device.managed_id,
      });
      if (!this._isContextCurrent(context)) return;
      const response = await context.hass.callApi("POST", "home_alarm/esphome_manager/device", {
        action: "exclude",
        id: device.managed_id,
        preview_token: preview.preview_token,
      });
      if (!this._isContextCurrent(context)) return;
      this._applyMutationResponse(response, "esphome.manager.modern.feedback.excluded");
    } catch (e) {
      if (this._isContextCurrent(context)) this._error = this._apiErrorMessage(e);
    }
  }

  async _applyRemovedDevice(device, lifecycleAction) {
    if (lifecycleAction !== "purge") {
      const key = lifecycleAction === "restore"
        ? "esphome.manager.modern.confirm.restore"
        : "esphome.manager.modern.confirm.rediscovery";
      if (!await rubiseConfirm(this, (this.t || (value => value))(key, {
        name: device.label || device.managed_id,
      }))) return;
    }
    this._error = null;
    this._status = "";
    const context = this._viewContext();
    try {
      const preview = await context.hass.callApi("POST", "home_alarm/esphome_manager/device", {
        action: "lifecycle_preview", lifecycle_action: lifecycleAction, id: device.managed_id,
      });
      if (!this._isContextCurrent(context)) return;
      if (lifecycleAction === "purge") {
        this._purgeDialog = {
          device,
          preview_token: preview.preview_token,
          delete_all: true,
          reset_security: true,
          delete_slot_enabled: false,
          delete_slot: "",
          busy: false,
        };
        return;
      }
      const response = await context.hass.callApi("POST", "home_alarm/esphome_manager/device", {
        action: lifecycleAction, id: device.managed_id, preview_token: preview.preview_token,
      });
      if (!this._isContextCurrent(context)) return;
      this._applyMutationResponse(
        response,
        lifecycleAction === "restore"
          ? "esphome.manager.modern.feedback.restored"
          : "esphome.manager.modern.feedback.rediscoveryAllowed",
      );
    } catch (e) {
      if (this._isContextCurrent(context)) this._error = this._apiErrorMessage(e);
    }
  }

  async _confirmPurgeDialog() {
    const dialog = this._purgeDialog;
    if (!dialog || dialog.busy) return;
    const cleanup = [];
    if (dialog.delete_slot_enabled && dialog.delete_slot) cleanup.push("delete_slot");
    if (dialog.delete_all) cleanup.push("delete_all");
    if (dialog.reset_security) cleanup.push("reset_security");
    this._purgeDialog = { ...dialog, busy: true };
    this._error = null;
    this._status = "";
    const context = this._viewContext();
    try {
      const response = await context.hass.callApi("POST", "home_alarm/esphome_manager/device", {
        action: "purge",
        id: dialog.device.managed_id,
        preview_token: dialog.preview_token,
        fingerprint_cleanup: cleanup,
        fingerprint_delete_slot: dialog.delete_slot_enabled ? dialog.delete_slot : null,
      });
      if (!this._isContextCurrent(context) || this._purgeDialog?.preview_token !== dialog.preview_token) return;
      const complete = this._applyMutationResponse(response, "esphome.manager.modern.feedback.purged");
      if (response?.devices) this._purgeDialog = null;
      if (!complete) return;
    } catch (e) {
      if (this._isContextCurrent(context)) {
        this._error = this._apiErrorMessage(e);
        if (this._purgeDialog?.preview_token === dialog.preview_token) {
          this._purgeDialog = { ...dialog, busy: false };
        }
      }
    }
  }

  async _reloadBridge() {
    this._error = null;
    this._status = "";
    const context = this._viewContext();
    try {
      const response = await context.hass.callApi("POST", "home_alarm/esphome_manager/reload_bridge", {});
      if (!this._isContextCurrent(context)) return;
      this._applyMutationResponse(response, "esphome.manager.modern.feedback.reloaded");
    } catch (e) {
      if (this._isContextCurrent(context)) this._error = this._apiErrorMessage(e);
    }
  }

  async _openReaderTest(device = null) {
    const context = this._viewContext();
    try {
      const module = await import("./guided_test_dialog.js?v=17");
      if (!this._isContextCurrent(context)) return;
      await module.openGuidedTestDialog({
        hass: context.hass,
        t: this.t,
        language: this.language,
        view: "setup",
        readerId: device ? this._credentialReaderId(device) : "",
      });
    } catch (error) {
      if (this._isContextCurrent(context)) this._error = this._apiErrorMessage(error);
    }
  }

  _readerInputs(device) {
    const values = device?.capabilities?.credential_inputs;
    return Array.isArray(values) ? values.map(value => String(value).toLowerCase()) : [];
  }

  _readerRuntime(device) {
    return this._manager?.reader_diagnostics?.[device?.managed_id] || {};
  }

  _relayTransportRuntime(device) {
    return this._manager?.relay_transport_diagnostics?.[device?.managed_id] || {};
  }

  _connectionRuntime(device) {
    return this._manager?.connection_diagnostics?.[device?.managed_id] || {};
  }

  _transportRuntime(device) {
    const runtime = this._manager?.transport_diagnostics?.[device?.managed_id] || {};
    return { ...runtime, ...this._connectionRuntime(device) };
  }

  _credentialReaderId(device) {
    const runtime = this._readerRuntime(device);
    return String(
      this._fingerprintReadiness(device)?.reader_ref?.reader_id
      || runtime.reader_id
      || device?.reader_id
      || device?.capabilities?.reader_id
      || device?.managed_id
      || "",
    ).trim();
  }

  _fingerprintReadiness(device) {
    const runtime = this._readerRuntime(device);
    return runtime?.fingerprint_readiness || {};
  }

  _fingerprintMethodKey(method) {
    const value = String(method || "").trim().toLowerCase().replace(/[\s-]+/g, "_");
    return [
      "enhanced_github",
      "enhanced_local_copy",
      "native_two_flash",
      "unprotected_native",
    ].includes(value) ? value : "unknown";
  }

  _fingerprintMethodLabel(method) {
    const t = this.t || ((key) => key);
    return t(`esphome.manager.fingerprint.methods.${this._fingerprintMethodKey(method)}`);
  }

  _fingerprintExpected(device) {
    const readiness = this._fingerprintReadiness(device);
    const capabilities = device?.capabilities || {};
    const expected = readiness.expected_firmware && typeof readiness.expected_firmware === "object"
      ? readiness.expected_firmware
      : {};
    return {
      ...expected,
      security_method: expected.security_method
        || readiness.desired_method
        || capabilities.expected_fingerprint_security_method
        || capabilities.fingerprint_security_method
        || "",
      native_stage: expected.native_stage
        ?? capabilities.expected_fingerprint_native_stage
        ?? capabilities.fingerprint_native_stage,
      component_version: expected.component_version
        || capabilities.expected_fingerprint_component_version
        || capabilities.fingerprint_component_version
        || "",
    };
  }

  _fingerprintObserved(device) {
    const readiness = this._fingerprintReadiness(device);
    if (readiness.observed_firmware && typeof readiness.observed_firmware === "object") {
      return readiness.observed_firmware;
    }
    return readiness.manifest && typeof readiness.manifest === "object" ? readiness.manifest : {};
  }

  _fingerprintFirmwareSummary(value) {
    const t = this.t || ((key) => key);
    if (typeof value === "string" && value.trim()) return value.trim();
    const firmware = value && typeof value === "object" ? value : {};
    const parts = [];
    const method = firmware.security_method || firmware.method || "";
    if (method) parts.push(this._fingerprintMethodLabel(method));
    const stage = firmware.native_stage ?? firmware.stage;
    if (stage !== undefined && stage !== null && String(stage).trim()) {
      parts.push(t("esphome.manager.fingerprint.stage", { stage: String(stage) }));
    }
    const version = firmware.component_version || firmware.version || "";
    if (version) parts.push(`v${String(version).replace(/^v/i, "")}`);
    return parts.length ? parts.join(" · ") : t("esphome.manager.fingerprint.notObserved");
  }

  _fingerprintReasonLabel(reason) {
    const t = this.t || ((key) => key);
    const detailByReason = {
      security_tuple_no_response: "The module returned no bytes to any known address/password probe. Check common ground and 57,600 baud, and verify ESP32 TX is connected to module RX and ESP32 RX to module TX. UART uses 3.3 V logic, but module V+ must use the supply required by its datasheet (commonly 5 V for optical 300-slot Grow modules). An interrupted address change can also cause this result; use Recover before replacing the module.",
      actual_transport_uart_absence: "No UART traffic was received from the fingerprint module. Check common ground, crossed TX/RX wiring, the configured baud rate, and the module V+ supply. UART logic voltage and module supply voltage are not the same specification.",
      wrong_password: "The module answered, but rejected the password. Recover with the staged vault secret; do not create a replacement binding unless the physical module was replaced.",
      wrong_address: "The module did not answer at the expected address. Recover the staged operation so RUBISE can probe persisted partial-stage addresses.",
      malformed_module_response: "The module answered with a malformed or checksum-invalid packet. Check supply stability, logic voltage, baud rate, and UART wiring.",
      security_command_rejected: "The module answered but rejected the security command. Recover the staged operation and inspect diagnostics before replacing it.",
      module_parameter_read_failed: "The module authenticated, but its system parameters could not be read. Check supply stability and UART signal quality.",
      inventory_unavailable: "The module authenticated, but its template inventory could not be verified.",
      fingerprint_module_confirmation_expired: "This confirmation reached its ten-minute limit. Open the action again to review the current reader state.",
      fingerprint_module_confirmation_replayed: "This confirmation was already used. The reader card now shows the resulting state.",
      fingerprint_module_boot_session_changed: "The ESPHome reader restarted after this confirmation opened. Review its current state and start the action again.",
      fingerprint_reader_binding_changed: "This reader is no longer attached to the confirmed managed device.",
      fingerprint_reader_incarnation_stale: "The managed reader was replaced or re-registered after this confirmation opened. Review the current reader and start again.",
      fingerprint_module_binding_changed: "The protected module binding or generation changed after this confirmation opened.",
      fingerprint_module_manifest_regressed: "The reader reported an older firmware state than the one that was confirmed. Refresh the reader before retrying.",
      fingerprint_firmware_contract_changed: "The reader firmware contract changed after this confirmation opened. Review the current firmware state.",
      fingerprint_module_inventory_changed: "The module's occupied fingerprint slots changed after this confirmation opened. Review saved fingerprints before continuing.",
      fingerprint_binding_generation_mismatch: "The Grow module is verified, but active fingerprint assignments belong to another protected-module generation. Reconnect the registered module to restore an exact matching assignment set, or review saved fingerprints.",
      fingerprint_module_live_state_unavailable: "RUBISE could not obtain a fresh reader state for this confirmation. Wait for the reader to reconnect and retry.",
    };
    const detailed = detailByReason[String(reason || "").trim()];
    if (detailed) return detailed;
    const stateByReason = {
      fingerprint_reader_offline: "offline",
      fingerprint_home_assistant_actions_disabled: "ha_actions_disabled",
      fingerprint_home_assistant_actions_unknown: "ha_actions_unknown",
      fingerprint_esphome_entry_unavailable: "esphome_entry_unavailable",
      fingerprint_enroll_action_registration_pending: "action_registration_pending",
      fingerprint_status_request_unavailable: "action_registration_pending",
      fingerprint_status_request_registration_pending: "action_registration_pending",
      fingerprint_module_result_callback_unavailable: "action_registration_pending",
      fingerprint_firmware_update_required: "firmware_update_required",
      fingerprint_firmware_contract_update_required: "firmware_update_required",
      fingerprint_firmware_manifest_timeout: "firmware_response_timeout",
      fingerprint_firmware_manifest_unavailable: "firmware_manifest_unavailable",
      fingerprint_firmware_manifest_malformed: "firmware_manifest_unavailable",
      fingerprint_firmware_manifest_stale: "firmware_mismatch",
      fingerprint_firmware_manifest_incompatible: "firmware_mismatch",
      fingerprint_security_method_incompatible: "firmware_mismatch",
      unsupported_fingerprint_component_protocol: "firmware_mismatch",
      fingerprint_firmware_method_mismatch: "firmware_mismatch",
      fingerprint_firmware_release_mismatch: "firmware_mismatch",
      fingerprint_firmware_stage_mismatch: "firmware_mismatch",
      fingerprint_native_stage_two_required: "native_stage2_required",
      fingerprint_grow_initialization_failed: "component_failed",
      fingerprint_module_control_unavailable: "verification_unavailable",
      fingerprint_module_verification_timeout: "verification_unavailable",
      fingerprint_module_verification_unavailable: "verification_unavailable",
      fingerprint_module_verification_required: "verification_required",
      fingerprint_module_not_verified: "verification_unavailable",
      fingerprint_module_provisioning_required: "provisioning_required",
      configuration_revision_stale: "revision_stale",
      fingerprint_module_preview_required: "preview_required",
      fingerprint_module_preview_mismatch: "preview_required",
      service_call_failed: "service_rejected",
      fingerprint_reader_not_ready: "verification_unavailable",
      fingerprint_inventory_mismatch: "inventory_mismatch",
      fingerprint_module_inventory_mismatch: "inventory_mismatch",
      fingerprint_inventory_review_required: "inventory_mismatch",
      fingerprint_module_generation_mismatch: "replacement_suspected",
      fingerprint_binding_generation_mismatch: "inventory_mismatch",
      fingerprint_module_boot_session_mismatch: "verification_unavailable",
      fingerprint_module_manifest_sequence_mismatch: "verification_unavailable",
      fingerprint_module_replacement_suspected: "replacement_suspected",
      fingerprint_module_recovery_required: "recovery_required",
    };
    const code = String(reason || "").trim();
    const state = stateByReason[code];
    return state
      ? t(`credentialManager.fingerprintProtection.states.${state}`)
      : t("credentialManager.fingerprintProtection.states.unknown");
  }

  _fingerprintPermissionLabel(device) {
    const t = this.t || ((key) => key);
    const permission = this._fingerprintReadiness(device)?.ha_action_permission;
    const status = typeof permission === "object" ? permission.status : permission;
    if (permission?.allowed === true || status === "enabled") {
      return t("esphome.manager.fingerprint.permission.enabled");
    }
    if (permission?.allowed === false || status === "disabled") {
      return t("esphome.manager.fingerprint.permission.disabled");
    }
    return t("esphome.manager.fingerprint.permission.unknown");
  }

  _fingerprintRegistrationLabel(device) {
    const t = this.t || ((key) => key);
    const readiness = this._fingerprintReadiness(device);
    const desired = this._fingerprintMethodKey(
      readiness.desired_method || this._fingerprintExpected(device).security_method,
    );
    const enhanced = ["enhanced_github", "enhanced_local_copy"].includes(desired);
    const known = [
      readiness.enroll_action_available,
      readiness.status_request_available,
      readiness.module_control_available,
      readiness.module_result_callback_available,
      readiness.required_actions_registered,
    ].some(value => typeof value === "boolean");
    const ready = readiness.required_actions_registered === true
      || (readiness.enroll_action_available === true
        && readiness.status_request_available !== false
        && (!enhanced || (
          readiness.module_control_available === true
          && readiness.module_result_callback_available === true
        )));
    if (ready) return t("esphome.manager.fingerprint.registration.ready");
    return known
      ? t("esphome.manager.fingerprint.registration.pending")
      : t("esphome.manager.fingerprint.registration.unknown");
  }

  _fingerprintGrowLabel(device) {
    const t = this.t || ((key) => key);
    const readiness = this._fingerprintReadiness(device);
    const observed = this._fingerprintObserved(device);
    const status = String(readiness.grow_status || observed.grow_status || "").trim().toLowerCase();
    if (["ready", "initialized", "online", "ok"].includes(status)) {
      return t("esphome.manager.fingerprint.grow.ready");
    }
    if (["failed", "error", "unavailable"].includes(status)) {
      return t("esphome.manager.fingerprint.grow.failed");
    }
    return t("esphome.manager.fingerprint.grow.unknown");
  }

  _readerOperation(device) {
    return this._readerOperations?.[device?.managed_id] || {};
  }

  _setReaderOperation(device, patch = null) {
    const id = String(device?.managed_id || "").trim();
    if (!id) return;
    const next = { ...(this._readerOperations || {}) };
    if (!patch) delete next[id];
    else next[id] = { ...(next[id] || {}), ...patch };
    this._readerOperations = next;
  }

  async _refreshFingerprintReadiness(device) {
    const t = this.t || ((key) => key);
    if (!this.hass || this._readerOperation(device).busy) return;
    const ref = this._fingerprintReaderRef(device);
    if (!ref.reader_id || !ref.owner_incarnation_id || !ref.managed_device_id) {
      this._setReaderOperation(device, {
        busy: false,
        message: t("credentialManager.readers.exactBindingRequired"),
        error: true,
        success: false,
      });
      return;
    }
    this._setReaderOperation(device, {
      busy: true,
      message: t("esphome.manager.fingerprint.refreshing"),
      error: false,
      success: false,
    });
    const context = this._viewContext();
    let readinessError = null;
    try {
      await context.hass.callApi(
        "POST",
        "home_alarm/credentials/fingerprint_status",
        ref,
      );
    } catch (error) {
      if (!this._isContextCurrent(context)) return;
      readinessError = error;
    }
    if (!this._isContextCurrent(context)) return;
    try {
      const manager = await context.hass.callApi("GET", "home_alarm/esphome_manager/devices");
      if (!this._isContextCurrent(context)) return;
      this._manager = manager;
      const refreshedDevice = this._manager?.devices?.[device?.managed_id] || device;
      const refreshedReadiness = this._fingerprintReadiness(refreshedDevice);
      if (refreshedReadiness.ready === true || refreshedReadiness.enrollment_ready === true) {
        const id = String(refreshedDevice?.managed_id || "").trim();
        const detections = { ...(this._fingerprintDetections || {}) };
        delete detections[id];
        this._fingerprintDetections = detections;
      } else {
        await this._detectFingerprintModule(
          refreshedDevice,
          true,
          this._fingerprintDetectionEpoch,
        );
        if (!this._isContextCurrent(context)) return;
      }
    } catch (error) {
      if (!this._isContextCurrent(context)) return;
      readinessError ||= error;
    }
    if (!readinessError) {
      this._setReaderOperation(device, {
        busy: false,
        message: t("esphome.manager.fingerprint.statusRefreshed"),
        error: false,
        success: true,
      });
    } else {
      const reason = readinessError?.body?.runtime?.reason
        || readinessError?.body?.error
        || readinessError?.message
        || "fingerprint_firmware_manifest_timeout";
      this._setReaderOperation(device, {
        busy: false,
        message: this._fingerprintReasonLabel(reason),
        error: true,
        success: false,
      });
    }
  }

  _fingerprintPrimarySecurityAction(device) {
    const readiness = this._fingerprintReadiness(device);
    const ready = readiness.ready === true || readiness.enrollment_ready === true;
    const detection = ready ? null : this._fingerprintDetections?.[device?.managed_id] || null;
    const reconciliation = readiness.last_reconciliation || {};
    const recommendedAction = ready
      ? ""
      : detection?.recommended_action || reconciliation.recommended_action || "";
    const protectionState = String(readiness.protection_state || "").trim();
    if (["setup_new", "setup_with_templates", "reconnect_existing", "replace"].includes(recommendedAction)) {
      return recommendedAction;
    }
    if (detection?.recoverable_existing_binding === true) return "recover";
    if (protectionState === "protected_verified") return "verify";
    if (protectionState === "disabling") return "disable";
    if ([
      "provisioning",
      "recovery_required",
      "verification_unavailable",
      "replacement_suspected",
      "inventory_mismatch",
    ].includes(protectionState)) return "recover";
    if (protectionState === "unprotected") return "provision";
    return "";
  }

  _fingerprintBuilderModuleId(device) {
    const capabilities = device?.capabilities || {};
    return device?.builder_module_id
      || capabilities.builder_module_id
      || capabilities.yaml_profile?.module_id
      || "";
  }

  _fingerprintNeedsBuilder(device) {
    if (!this._fingerprintBuilderModuleId(device)) return false;
    const readiness = this._fingerprintReadiness(device);
    const observed = this._fingerprintObserved(device);
    const readinessReason = String(readiness.reason || "").trim();
    const observedReason = String(observed.failure_reason || "").trim();
    const broadReadinessReasons = new Set([
      "fingerprint_module_verification_unavailable",
      "fingerprint_module_not_verified",
      "fingerprint_module_provisioning_required",
    ]);
    const reason = broadReadinessReasons.has(readinessReason) && observedReason
      ? observedReason
      : readinessReason || observedReason || String(readiness.protection_failure_reason || "").trim();
    return new Set([
      "fingerprint_enroll_action_registration_pending",
      "fingerprint_status_request_unavailable",
      "fingerprint_status_request_registration_pending",
      "fingerprint_module_result_callback_unavailable",
      "fingerprint_firmware_update_required",
      "fingerprint_firmware_contract_update_required",
      "fingerprint_firmware_manifest_unavailable",
      "fingerprint_firmware_manifest_malformed",
      "fingerprint_firmware_manifest_stale",
      "fingerprint_firmware_manifest_incompatible",
      "fingerprint_security_method_incompatible",
      "unsupported_fingerprint_component_protocol",
      "fingerprint_firmware_method_mismatch",
      "fingerprint_firmware_release_mismatch",
      "fingerprint_firmware_stage_mismatch",
      "fingerprint_native_stage_two_required",
    ]).has(reason);
  }

  _fingerprintReaderRef(device) {
    const ref = this._fingerprintReadiness(device)?.reader_ref || {};
    return {
      reader_id: String(ref.reader_id || "").trim(),
      owner_incarnation_id: String(ref.owner_incarnation_id || "").trim(),
      managed_device_id: String(ref.managed_device_id || device?.managed_id || "").trim(),
    };
  }

  async _detectFingerprintModule(
    device,
    force = false,
    detectionEpoch = this._fingerprintDetectionEpoch,
  ) {
    const id = String(device?.managed_id || "").trim();
    const ref = this._fingerprintReaderRef(device);
    if (!this.hass || !id || !ref.reader_id || !ref.owner_incarnation_id) return null;
    if (!force && this._fingerprintDetections?.[id]) return this._fingerprintDetections[id];
    if (this._fingerprintDetectionPending.has(id)) return null;
    const pendingToken = Symbol(id);
    this._fingerprintDetectionPending.set(id, pendingToken);
    try {
      const response = await this.hass.callApi(
        "POST",
        "home_alarm/credentials/fingerprint_module",
        { action: "detect", ...ref },
      );
      const detection = response?.detection || null;
      const currentDevice = this._manager?.devices?.[id];
      const currentReadiness = this._fingerprintReadiness(currentDevice);
      if (
        detectionEpoch !== this._fingerprintDetectionEpoch
        || currentReadiness.ready === true
        || currentReadiness.enrollment_ready === true
      ) {
        return null;
      }
      this._fingerprintDetections = { ...(this._fingerprintDetections || {}), [id]: detection };
      return detection;
    } catch (_error) {
      return null;
    } finally {
      if (this._fingerprintDetectionPending.get(id) === pendingToken) {
        this._fingerprintDetectionPending.delete(id);
      }
    }
  }

  async _detectUnreadyFingerprintModules(
    detectionEpoch = this._fingerprintDetectionEpoch,
  ) {
    if (detectionEpoch !== this._fingerprintDetectionEpoch) return;
    const devices = Object.values(this._manager?.devices || {});
    await Promise.allSettled(devices.map(device => {
      const readiness = this._fingerprintReadiness(device);
      const method = this._fingerprintMethodKey(
        readiness.desired_method || this._fingerprintExpected(device).security_method,
      );
      if (readiness.ready === true || readiness.enrollment_ready === true) return null;
      if (!["enhanced_github", "enhanced_local_copy"].includes(method)) return null;
      return this._detectFingerprintModule(device, false, detectionEpoch);
    }));
  }

  _openFingerprintCredentials(device, trigger = null) {
    const ref = this._fingerprintReaderRef(device);
    if (!ref.reader_id || !ref.owner_incarnation_id || !ref.managed_device_id) return;
    if (this._deviceDrawer) {
      this._drawerFocus.deactivate();
      this._deviceDrawer = null;
      trigger = null;
    }
    this._fingerprintDialogEpoch += 1;
    this._fingerprintDialogTrigger = trigger;
    this._fingerprintDialog = {
      device,
      action: "restore_credentials_input",
      ref,
      modulePassword: "",
      moduleAddress: "FFFFFFFF",
      acknowledged: false,
      busy: false,
      error: "",
    };
  }

  async _previewFingerprintCredentials() {
    const dialog = this._fingerprintDialog;
    if (!dialog || dialog.action !== "restore_credentials_input" || dialog.busy) return;
    const context = this._viewContext();
    const dialogEpoch = this._fingerprintDialogEpoch;
    this._fingerprintDialog = { ...dialog, busy: true, error: "" };
    try {
      const response = await context.hass.callApi(
        "POST",
        "home_alarm/credentials/fingerprint_module",
        {
          action: "restore_credentials_preview",
          ...dialog.ref,
          module_password: dialog.modulePassword,
          module_address: dialog.moduleAddress,
        },
      );
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      this._fingerprintDialog = {
        ...dialog,
        action: "restore_credentials",
        preview: response?.preview || {},
        modulePassword: "",
        moduleAddress: "",
        acknowledged: false,
        busy: false,
        error: "",
      };
    } catch (error) {
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      this._fingerprintDialog = {
        ...dialog,
        modulePassword: "",
        busy: false,
        error: this._fingerprintReasonLabel(error?.body?.error || error?.message || "fingerprint_module_credentials_invalid"),
      };
    }
  }

  async _openFingerprintOperation(device, action, trigger = null) {
    const t = this.t || ((key) => key);
    if (!this.hass || this._readerOperation(device).busy) return;
    const ref = this._fingerprintReaderRef(device);
    if (!ref.reader_id || !ref.owner_incarnation_id || !ref.managed_device_id) {
      this._setReaderOperation(device, {
        busy: false,
        error: true,
        success: false,
        message: t("credentialManager.readers.exactBindingRequired"),
      });
      return;
    }
    if (this._deviceDrawer) {
      this._drawerFocus.deactivate();
      this._deviceDrawer = null;
      trigger = null;
    }
    this._fingerprintDialogEpoch += 1;
    const dialogEpoch = this._fingerprintDialogEpoch;
    const context = this._viewContext();
    this._fingerprintDialogTrigger = trigger;
    this._setReaderOperation(device, {
      busy: true,
      error: false,
      success: false,
      message: t("credentialManager.fingerprintProtection.working"),
    });
    try {
      const response = await context.hass.callApi(
        "POST",
        "home_alarm/credentials/fingerprint_module",
        {
          action: "preview",
          requested_action: action,
          ...ref,
        },
      );
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      this._fingerprintDialog = {
        device,
        action,
        ref,
        preview: response?.preview || {},
        busy: false,
        error: "",
      };
      this._setReaderOperation(device, null);
    } catch (error) {
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      const reason = error?.body?.error || error?.message || "fingerprint_module_preview_required";
      this._setReaderOperation(device, {
        busy: false,
        error: true,
        success: false,
        message: this._fingerprintReasonLabel(reason),
      });
    }
  }

  async _openFingerprintSlots(device, trigger = null) {
    if (!this.hass || this._readerOperation(device).busy) return;
    const ref = this._fingerprintReaderRef(device);
    if (!ref.reader_id || !ref.owner_incarnation_id || !ref.managed_device_id) return;
    if (this._deviceDrawer) {
      this._drawerFocus.deactivate();
      this._deviceDrawer = null;
      trigger = null;
    }
    this._fingerprintDialogEpoch += 1;
    const dialogEpoch = this._fingerprintDialogEpoch;
    const context = this._viewContext();
    this._fingerprintDialogTrigger = trigger;
    this._fingerprintDialog = { device, action: "slots", ref, busy: true, error: "" };
    try {
      const response = await context.hass.callApi(
        "POST",
        "home_alarm/credentials/fingerprint_module",
        { action: "inventory", ...ref },
      );
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      this._fingerprintDialog = {
        device,
        action: "slots",
        ref,
        inventory: response?.inventory || {},
        busy: false,
        error: "",
      };
    } catch (error) {
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      this._fingerprintDialog = {
        device,
        action: "slots",
        ref,
        inventory: {},
        busy: false,
        error: this._fingerprintReasonLabel(error?.body?.error || error?.message),
      };
    }
  }

  _openFingerprintAdoption() {
    const dialog = this._fingerprintDialog;
    if (!dialog?.ref) return;
    this._closeFingerprintDialog();
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: {
        tab: "credential_manager",
        innerTab: "credentials",
        fingerprintAdoption: { ...dialog.ref },
      },
    }));
  }

  async _previewFingerprintSlotDelete(slot) {
    const dialog = this._fingerprintDialog;
    if (!dialog || dialog.action !== "slots" || dialog.busy) return;
    const context = this._viewContext();
    const dialogEpoch = this._fingerprintDialogEpoch;
    this._fingerprintDialog = { ...dialog, busy: true, error: "" };
    try {
      const response = await context.hass.callApi(
        "POST",
        "home_alarm/credentials/fingerprint_module",
        {
          action: "preview",
          requested_action: "delete_slot",
          slot,
          ...dialog.ref,
        },
      );
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      this._fingerprintDialog = {
        ...dialog,
        action: "delete_slot",
        preview: response?.preview || {},
        busy: false,
        error: "",
      };
    } catch (error) {
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      this._fingerprintDialog = {
        ...dialog,
        busy: false,
        error: this._fingerprintReasonLabel(error?.body?.error || error?.message),
      };
    }
  }

  _closeFingerprintDialog() {
    if (this._fingerprintDialog?.busy) return;
    const refreshAfterClose = this._fingerprintDialog?.completed === true;
    this._fingerprintDialogEpoch += 1;
    this._fingerprintDialog = null;
    const trigger = this._fingerprintDialogTrigger;
    this._fingerprintDialogTrigger = null;
    this.updateComplete.then(() => trigger?.focus?.());
    if (refreshAfterClose) void this._loadManager();
  }

  async _confirmFingerprintOperation() {
    const dialog = this._fingerprintDialog;
    if (!dialog || dialog.busy) return;
    const context = this._viewContext();
    const dialogEpoch = this._fingerprintDialogEpoch;
    const t = this.t || ((key) => key);
    this._fingerprintDialog = { ...dialog, busy: true, error: "" };
    this._setReaderOperation(dialog.device, {
      busy: true,
      error: false,
      success: false,
      message: t("credentialManager.fingerprintProtection.working"),
    });
    try {
      const response = await context.hass.callApi(
        "POST",
        "home_alarm/credentials/fingerprint_module",
        {
          action: dialog.action,
          operation_id: dialog.preview?.operation_id,
          ...dialog.ref,
          confirm_security_reduction: dialog.action === "disable",
          confirm_legacy_factory_state: dialog.action === "disable"
            && dialog.preview?.legacy_unprotected_allowed === true,
          confirm_module_lock_in: [
            "setup_new", "setup_with_templates", "reconnect_existing",
            "restore_credentials",
          ].includes(dialog.action)
            && dialog.acknowledged === true,
          confirm_fresh_enrollment: [
            "setup_new", "setup_with_templates", "restore_credentials",
          ].includes(dialog.action)
            && dialog.freshEnrollmentAcknowledged === true,
          confirm_module_credentials: dialog.action === "restore_credentials"
            && dialog.acknowledged === true,
        },
      );
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      if (response?.workflow?.requires_reflash) {
        await this.openFingerprintWorkflow({
          ...response.workflow,
          module_id: response.workflow.builder_module_id,
        });
        if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      }
      const protectionState = String(
        response?.reader?.fingerprint_module_protection?.state || "",
      );
      const resultMessage = response?.workflow?.requires_reflash
        ? t("credentialManager.fingerprintProtection.nativeReflashRequired")
        : dialog.action === "disable"
          ? t("credentialManager.fingerprintProtection.states.unprotected")
            : dialog.action === "replace" || (["setup_new", "setup_with_templates"].includes(dialog.action) && dialog.preview?.detection?.suspends_existing_bindings)
              ? t("credentialManager.fingerprintProtection.freshEnrollmentRequired")
              : dialog.action === "restore_credentials"
                ? t("credentialManager.fingerprintProtection.credentialsRestored")
                : dialog.action === "delete_slot"
                  ? t("credentialManager.fingerprintProtection.slots.deleted")
            : protectionState === "protected_verified"
              ? t("credentialManager.fingerprintProtection.statusReady")
              : this._fingerprintReasonLabel(protectionState || "fingerprint_module_verification_unavailable");
      this._setReaderOperation(dialog.device, {
        busy: false,
        error: false,
        success: true,
        message: resultMessage,
      });
      this._fingerprintDialog = {
        ...dialog,
        completed: true,
        busy: false,
        error: "",
        resultMessage,
        inventory: response?.slot_inventory || dialog.inventory,
      };
      void this._loadManager();
    } catch (error) {
      if (!this._isContextCurrent(context) || dialogEpoch !== this._fingerprintDialogEpoch) return;
      const reason = error?.body?.error || error?.message || "fingerprint_module_verification_unavailable";
      this._fingerprintDialog = {
        ...dialog,
        busy: false,
        error: this._fingerprintReasonLabel(reason),
      };
      this._setReaderOperation(dialog.device, {
        busy: false,
        error: true,
        success: false,
        message: this._fingerprintReasonLabel(reason),
      });
      void this._loadManager();
    }
  }

  _fingerprintBuilderActionKey(device) {
    const readiness = this._fingerprintReadiness(device);
    const expected = this._fingerprintExpected(device);
    const desired = this._fingerprintMethodKey(readiness.desired_method || expected.security_method);
    const stage = expected.native_stage ?? readiness.native_stage;
    if (desired === "native_two_flash" && String(stage || "") === "1") {
      return "openStage2";
    }
    if (desired === "unprotected_native") return "reviewUnprotected";
    return "openBuilder";
  }

  async _openFingerprintBuilder(device) {
    const t = this.t || ((key) => key);
    if (this._readerOperation(device).busy) return;
    if (this._deviceDrawer) {
      this._drawerFocus.deactivate();
      this._deviceDrawer = null;
    }
    const builderModuleId = this._fingerprintBuilderModuleId(device);
    if (!builderModuleId) {
      this._setReaderOperation(device, {
        busy: false,
        message: t("esphome.manager.fingerprint.builderUnavailable"),
        error: true,
        success: false,
      });
      return;
    }
    this._setReaderOperation(device, {
      busy: true,
      message: t("esphome.manager.fingerprint.openingBuilder"),
      error: false,
      success: false,
    });
    const viewEpoch = this._viewEpoch;
    const opened = await this.openFingerprintWorkflow({
      builder_module_id: builderModuleId,
      managed_device_id: device.managed_id,
      desired_method: this._fingerprintExpected(device).security_method,
    });
    if (!this._isViewCurrent(viewEpoch)) return;
    if (opened === false) {
      this._error = null;
      this._setReaderOperation(device, {
        busy: false,
        message: t("esphome.manager.fingerprint.builderUnavailable"),
        error: true,
        success: false,
      });
      return;
    }
    this._setReaderOperation(device, null);
  }

  _renderFingerprintStatus(device) {
    const t = this.t || ((key) => key);
    const readiness = this._fingerprintReadiness(device);
    const expected = this._fingerprintExpected(device);
    const observed = this._fingerprintObserved(device);
    const storedOperation = this._readerOperation(device);
    const hasReadiness = Object.keys(readiness || {}).length > 0;
    const ready = readiness.ready === true || readiness.enrollment_ready === true;
    const reconnect = readiness.reconnect || {};
    const reconnecting = !ready && reconnect.state === "reconnecting";
    const operation = ready && storedOperation.error && !storedOperation.busy
      ? {}
      : storedOperation;
    const broadReadinessReasons = new Set([
      "fingerprint_module_verification_unavailable",
      "fingerprint_module_not_verified",
      "fingerprint_module_provisioning_required",
    ]);
    const readinessReason = String(readiness.reason || "").trim();
    const observedReason = String(observed.failure_reason || "").trim();
    const persistedReason = String(readiness.protection_failure_reason || "").trim();
    const reason = ready
      ? ""
      : reconnect.failure_reason || (broadReadinessReasons.has(readinessReason) && observedReason
        ? observedReason
        : readinessReason || observedReason || persistedReason);
    const lastOperationReason = !ready && persistedReason && persistedReason !== reason
      ? persistedReason
      : "";
    const actionKey = this._fingerprintBuilderActionKey(device);
    const method = this._fingerprintMethodKey(
      readiness.desired_method || expected.security_method,
    );
    const enhanced = ["enhanced_github", "enhanced_local_copy"].includes(method);
    const detection = ready
      ? null
      : this._fingerprintDetections?.[device?.managed_id] || null;
    const reconciliation = readiness.last_reconciliation || {};
    const protectionState = String(readiness.protection_state || "").trim();
    const primarySecurityAction = this._fingerprintPrimarySecurityAction(device);
    return html`
      <section class="fingerprint-status" aria-label=${t("esphome.manager.fingerprint.title")}>
        <div class="fingerprint-status-head">
          <div class="fingerprint-status-title">
            <ha-icon icon="mdi:fingerprint"></ha-icon>
            <span>${t("esphome.manager.fingerprint.title")}</span>
          </div>
          <span class="badge ${ready ? "ok" : hasReadiness ? "warn" : "off"}">
            ${ready
              ? t("credentialManager.readers.readiness.ready")
              : reconnecting
                ? t("credentialManager.fingerprintProtection.uiStates.reconnecting")
                : reconnect.state === "intervention_required"
                  ? t("credentialManager.test.needsAttention")
              : hasReadiness
                ? t("credentialManager.readers.readiness.notReady")
                : t("esphome.manager.fingerprint.readiness.unknown")}
          </span>
        </div>
        <div class="hint">${t("esphome.manager.fingerprint.help")}</div>
        <div class="fingerprint-facts">
          <div class="fingerprint-fact">
            <small>${t("credentialManager.readers.labels.desiredMethod")}</small>
            <strong>${this._fingerprintMethodLabel(readiness.desired_method || expected.security_method)}</strong>
          </div>
          <div class="fingerprint-fact">
            <small>${t("credentialManager.readers.labels.expectedFirmware")}</small>
            <strong>${this._fingerprintFirmwareSummary(expected)}</strong>
          </div>
          <div class="fingerprint-fact">
            <small>${t("credentialManager.readers.labels.observedFirmware")}</small>
            <strong>${this._fingerprintFirmwareSummary(observed)}</strong>
          </div>
          <div class="fingerprint-fact">
            <small>${t("esphome.manager.fingerprint.labels.haPermission")}</small>
            <strong>${this._fingerprintPermissionLabel(device)}</strong>
          </div>
          <div class="fingerprint-fact">
            <small>${t("esphome.manager.fingerprint.labels.actionRegistration")}</small>
            <strong>${this._fingerprintRegistrationLabel(device)}</strong>
          </div>
          <div class="fingerprint-fact">
            <small>${t("credentialManager.readers.labels.growStatus")}</small>
            <strong>${this._fingerprintGrowLabel(device)}</strong>
          </div>
        </div>
        ${reason && !reconnecting ? html`<div class="reader-row-status error">${this._fingerprintReasonLabel(reason)}</div>` : ""}
        ${lastOperationReason ? html`<div class="reader-row-status error">
          Last module operation: ${this._fingerprintReasonLabel(lastOperationReason)}
        </div>` : ""}
        ${detection ? html`<div class="reader-row-status ${["factory_empty", "known_protected", "known_recoverable"].includes(detection.classification) ? "success" : ""}">
          ${t(`credentialManager.fingerprintProtection.detection.${detection.classification}`)}
          ${detection.factory_profile_label ? ` · ${detection.factory_profile_label}` : ""}
        </div>` : ""}
        ${operation.message ? html`
          <div
            class="reader-row-status ${operation.error ? "error" : operation.success ? "success" : ""}"
            role="status"
            aria-live="polite"
          >${operation.message}</div>
        ` : ""}
        ${!operation.message && !ready && reconciliation.classification && reconciliation.classification !== "unknown" ? html`
          <div class="reader-row-status" role="status" aria-live="polite">
            ${t(`credentialManager.fingerprintProtection.reconciliation.${reconciliation.classification}`)}
          </div>
        ` : ""}
        ${!operation.message && reconnecting && enhanced && !detection ? html`
          <div class="reader-row-status" role="status" aria-live="polite">
            ${t("credentialManager.fingerprintProtection.uiStates.reconnecting")}
          </div>
        ` : ""}
        <div class="actions">
          ${enhanced ? html`
            ${["setup_new", "setup_with_templates", "reconnect_existing"].includes(primarySecurityAction) ? html`<rubise-button
              raised
              .disabled=${operation.busy === true}
              @click=${event => this._openFingerprintOperation(device, primarySecurityAction, event.currentTarget)}
            >
              <ha-icon icon="mdi:shield-plus-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
              ${t(`credentialManager.fingerprintProtection.actions.${primarySecurityAction}`)}
            </rubise-button>` : html`<rubise-button
              raised
              .disabled=${operation.busy === true}
              @click=${event => this._openFingerprintOperation(device, primarySecurityAction, event.currentTarget)}
            >
              <ha-icon icon=${primarySecurityAction === "recover" ? "mdi:shield-refresh-outline" : "mdi:shield-check-outline"} style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
              ${detection?.recoverable_existing_binding === true && primarySecurityAction === "recover"
                  ? t("credentialManager.fingerprintProtection.actions.recoverExisting")
                  : t(`credentialManager.fingerprintProtection.actions.${primarySecurityAction}`)}
            </rubise-button>`}
            ${detection?.classification === "credentials_required" ? html`<rubise-button
              outlined
              .disabled=${operation.busy === true}
              @click=${event => this._openFingerprintCredentials(device, event.currentTarget)}
            >${t("credentialManager.fingerprintProtection.actions.enterCredentials")}</rubise-button>` : ""}
            ${protectionState === "protected_verified" && detection?.reconnect_eligible !== true ? html`<rubise-button
              outlined
              .disabled=${operation.busy === true}
              @click=${event => this._openFingerprintOperation(device, "recover", event.currentTarget)}
            >${t("credentialManager.fingerprintProtection.actions.recover")}</rubise-button>` : ""}
            ${!ready && !["setup_new", "setup_with_templates", "replace"].includes(primarySecurityAction) ? html`<rubise-button
              outlined
              class="danger-btn"
              .disabled=${operation.busy === true}
              @click=${event => this._openFingerprintOperation(device, "replace", event.currentTarget)}
            >${t("credentialManager.fingerprintProtection.actions.replace")}</rubise-button>` : ""}
            ${!String(detection?.classification || "").startsWith("factory_") ? html`<rubise-button
              outlined
              class="danger-btn"
              .disabled=${operation.busy === true}
              @click=${event => this._openFingerprintOperation(device, "disable", event.currentTarget)}
            >${t("credentialManager.fingerprintProtection.actions.disable")}</rubise-button>` : ""}
            ${["protected_verified", "inventory_mismatch"].includes(protectionState) ? html`<rubise-button
              outlined
              .disabled=${operation.busy === true}
              @click=${event => this._openFingerprintSlots(device, event.currentTarget)}
            >
              <ha-icon icon="mdi:database-search-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
              ${t("credentialManager.fingerprintProtection.actions.manageSlots")}
            </rubise-button>` : ""}
          ` : ""}
          <rubise-button
            outlined
            .disabled=${operation.busy === true}
            @click=${() => this._refreshFingerprintReadiness(device)}
          >
            <ha-icon icon="mdi:refresh" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
            ${operation.busy ? t("esphome.manager.fingerprint.refreshing") : t("esphome.manager.fingerprint.actions.refresh")}
          </rubise-button>
          <rubise-button
            outlined
            .disabled=${operation.busy === true}
            @click=${() => this._openFingerprintBuilder(device)}
          >
            <ha-icon icon="mdi:file-cog-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
            ${t(`esphome.manager.fingerprint.actions.${actionKey}`)}
          </rubise-button>
        </div>
      </section>
    `;
  }

  _readerAvailability(device) {
    const connection = this._connectionRuntime(device);
    if (connection.availability) {
      if (connection.availability === "available") return "online";
      if (connection.availability === "unavailable") return "unavailable";
      return "waiting";
    }
    const runtime = this._readerRuntime(device);
    if (runtime?.status) {
      const status = String(runtime.status).toLowerCase();
      if (status === "online") return "online";
      if (["offline", "unavailable", "disconnected"].includes(status)) return "unavailable";
      return "waiting";
    }
    return this._entityAvailability(device);
  }

  _entityAvailability(device) {
    // Entities that answer don't prove that the device can reach RUBISE.
    const states = (device?.entity_ids || []).map(id => this.hass?.states?.[id]).filter(Boolean);
    return states.length && states.every(state => ["unavailable", "unknown"].includes(state.state))
      ? "unavailable"
      : "waiting";
  }

  _needsNewFirmware(device) {
    return this._connectionRuntime(device).connection_state === "firmware_outdated";
  }

  async _openDeviceBuilder(device) {
    const viewEpoch = this._viewEpoch;
    if (this._deviceDrawer) {
      this._drawerFocus.deactivate();
      this._deviceDrawer = null;
    }
    this._section = "builder";
    await this.updateComplete;
    if (!this._isViewCurrent(viewEpoch)) return false;
    const builder = this.renderRoot?.querySelector("ha-alarm-esphome-builder");
    if (!builder?.openFirmwareWorkflow) return false;
    return builder.openFirmwareWorkflow({
      builder_module_id: this._relayTransportRuntime(device)?.artifact?.builder_module_id
        || this._fingerprintBuilderModuleId(device),
      node_name: device?.esphome_node_name,
    });
  }

  _deviceAvailability(device) {
    const connection = this._connectionRuntime(device);
    if (connection.availability) {
      if (connection.availability === "available") return "online";
      if (connection.availability === "unavailable") return "unavailable";
      return "waiting";
    }
    if (device?.role === "credential_reader") return this._readerAvailability(device);
    if (device?.role === "relay") {
      const state = String(this._relayTransportRuntime(device)?.connection_state || "waiting");
      if (state === "online") return "online";
      if (["permission_disabled", "config_entry_error", "disconnected"].includes(state)) return "unavailable";
      return "waiting";
    }
    return this._entityAvailability(device);
  }

  _credentialInputLabel(input) {
    const value = String(input || "").trim().toLowerCase();
    if (["rc522", "pn532", "nfc", "tag"].includes(value)) return "NFC";
    if (value === "fingerprint") return "Fingerprint";
    return value ? value.replaceAll("_", " ") : "";
  }

  _deviceHealthModel(device) {
    const t = this.t || ((key) => key);
    const enabled = device?.enabled !== false;
    const availability = this._deviceAvailability(device);
    const inputs = device?.role === "credential_reader" ? this._readerInputs(device) : [];
    const fingerprint = inputs.includes("fingerprint");
    const readiness = fingerprint ? this._fingerprintReadiness(device) : {};
    const ready = fingerprint && (readiness.ready === true || readiness.enrollment_ready === true);
    const operation = fingerprint ? this._readerOperation(device) : {};
    const relayTransport = device?.role === "relay" ? this._relayTransportRuntime(device) : {};
    if (!enabled) {
      return { severity: 2, kind: "warning", icon: "mdi:pause-circle-outline", summary: t("esphome.manager.modern.health.disabled"), availability };
    }
    if (this._needsNewFirmware(device)) {
      return {
        severity: 0,
        kind: "problem",
        icon: "mdi:chip",
        summary: t("esphome.manager.relay.health.firmwareUpdateRequired"),
        availability,
        primaryAction: "firmware_builder",
      };
    }
    if (device?.role === "relay" && relayTransport.status === "application_error") {
      return {
        severity: 0,
        kind: "problem",
        icon: "mdi:alert-circle-outline",
        summary: t("esphome.manager.relay.health.applicationError"),
        availability,
      };
    }
    if (availability === "unavailable") {
      return { severity: 1, kind: "warning", icon: "mdi:lan-disconnect", summary: t("esphome.manager.modern.health.unavailable"), availability };
    }
    if (availability === "waiting") {
      return { severity: 1, kind: "warning", icon: "mdi:clock-outline", summary: t("esphome.manager.modern.health.waiting"), availability };
    }
    if (fingerprint && !ready) {
      if (readiness.reconnect?.state === "reconnecting") {
        return {
          severity: 2, kind: "warning", icon: "mdi:progress-clock",
          summary: t("credentialManager.fingerprintProtection.uiStates.reconnecting"),
          availability, busy: true,
        };
      }
      const builderRequired = this._fingerprintNeedsBuilder(device);
      return {
        severity: 0,
        kind: "problem",
        icon: operation.busy ? "mdi:progress-clock" : "mdi:alert-circle-outline",
        summary: operation.busy && operation.message
          ? operation.message
          : t(builderRequired
            ? "esphome.manager.modern.health.firmwareAction"
            : "esphome.manager.modern.health.fingerprintAction"),
        availability,
        primaryAction: builderRequired ? "builder" : "security",
        primarySecurityAction: builderRequired ? "" : this._fingerprintPrimarySecurityAction(device),
        busy: operation.busy === true,
      };
    }
    if (fingerprint && ready) {
      return { severity: 3, kind: "ready", icon: "mdi:shield-check-outline", summary: t("esphome.manager.modern.health.fingerprintReady"), availability };
    }
    if (availability === "online") {
      return { severity: 3, kind: "ready", icon: "mdi:check-circle-outline", summary: t("esphome.manager.modern.health.online"), availability };
    }
    return { severity: 3, kind: "ready", icon: "mdi:check-circle-outline", summary: t("esphome.manager.modern.health.online"), availability };
  }

  _managedDeviceGroups(devices) {
    const roleOrder = ["credential_reader", "alarm_panel", "relay", "state_checker"];
    const groups = new Map();
    for (const device of devices) {
      const role = roleOrder.includes(device.role) ? device.role : "other";
      if (!groups.has(role)) groups.set(role, []);
      groups.get(role).push(device);
    }
    return [...groups.entries()]
      .map(([role, rows]) => ({
        role,
        rows: rows.sort((left, right) => {
          const severity = this._deviceHealthModel(left).severity - this._deviceHealthModel(right).severity;
          return severity || String(left.label || left.managed_id).localeCompare(String(right.label || right.managed_id));
        }),
      }))
      .sort((left, right) => {
        const severity = this._deviceHealthModel(left.rows[0]).severity - this._deviceHealthModel(right.rows[0]).severity;
        const leftRole = roleOrder.includes(left.role) ? roleOrder.indexOf(left.role) : roleOrder.length;
        const rightRole = roleOrder.includes(right.role) ? roleOrder.indexOf(right.role) : roleOrder.length;
        return severity || leftRole - rightRole;
      });
  }

  _runMenuAction(event, callback) {
    const details = event?.currentTarget?.closest?.("details");
    details?.removeAttribute("open");
    details?.querySelector?.("summary")?.focus?.();
    callback?.();
  }

  _onMenuToggle(event) {
    const current = event.currentTarget;
    if (!current?.open) return;
    this.renderRoot?.querySelectorAll?.("details.action-menu[open]")?.forEach(menu => {
      if (menu !== current) menu.removeAttribute("open");
    });
  }

  _onMenuKeydown(event) {
    const menu = event.currentTarget;
    const buttons = [...menu.querySelectorAll("button:not([disabled])")];
    const index = buttons.indexOf(event.target);
    let next = null;
    if (event.key === "ArrowDown") next = buttons[(index + 1 + buttons.length) % buttons.length];
    if (event.key === "ArrowUp") next = buttons[(index - 1 + buttons.length) % buttons.length];
    if (event.key === "Home") next = buttons[0];
    if (event.key === "End") next = buttons.at(-1);
    if (event.key === "Escape") {
      event.preventDefault();
      menu.closest("details")?.removeAttribute("open");
      menu.closest("details")?.querySelector("summary")?.focus();
      return;
    }
    if (!next) return;
    event.preventDefault();
    next.focus();
  }

  _renderDeviceMenu(device) {
    const t = this.t || ((key) => key);
    const isReader = device.role === "credential_reader";
    const fingerprint = isReader && this._readerInputs(device).includes("fingerprint");
    return html`
      <details class="action-menu" @toggle=${this._onMenuToggle}>
        <summary title=${t("esphome.manager.modern.actions.more")} aria-label=${t("esphome.manager.modern.actions.more")} aria-haspopup="menu">
          <ha-icon icon="mdi:dots-vertical"></ha-icon>
        </summary>
        <div class="menu-popover" role="menu" @keydown=${this._onMenuKeydown}>
          <button role="menuitem" @click=${event => this._runMenuAction(event, () => this._openDeviceDrawer(device))}><ha-icon icon="mdi:information-outline"></ha-icon>${t("esphome.manager.modern.actions.details")}</button>
          <button role="menuitem" @click=${event => this._runMenuAction(event, () => this._openEdit(device))}><ha-icon icon="mdi:pencil-outline"></ha-icon>${t("common.edit")}</button>
          <button role="menuitem" @click=${event => this._runMenuAction(event, () => this._openDeviceDrawer(device, "services"))}><ha-icon icon="mdi:swap-horizontal"></ha-icon>${t("esphome.manager.modern.drawer.services")}</button>
          ${isReader ? html`<button role="menuitem" @click=${event => this._runMenuAction(event, () => this._openReaderTest(device))}><ha-icon icon="mdi:test-tube"></ha-icon>${t("esphome.manager.modern.actions.testReader")}</button>` : ""}
          ${fingerprint ? html`<button role="menuitem" @click=${event => this._runMenuAction(event, () => this._openFingerprintBuilder(device))}><ha-icon icon="mdi:file-cog-outline"></ha-icon>${t("esphome.manager.fingerprint.actions.openBuilder")}</button>` : ""}
          ${device.role === "relay" ? html`<button role="menuitem" @click=${event => this._runMenuAction(event, () => this._openDeviceBuilder(device))}><ha-icon icon="mdi:file-cog-outline"></ha-icon>${t("esphome.manager.relay.actions.openBuilder")}</button>` : ""}
          ${isReader ? html`<button role="menuitem" @click=${event => this._runMenuAction(event, () => this._openDeviceDrawer(device, "diagnostics"))}><ha-icon icon="mdi:stethoscope"></ha-icon>${t("esphome.manager.fingerprint.actions.diagnostics")}</button>` : ""}
          <button role="menuitem" class="danger" @click=${event => this._runMenuAction(event, () => this._deleteDevice(device))}><ha-icon icon="mdi:delete-outline"></ha-icon>${t("common.remove")}</button>
        </div>
      </details>
    `;
  }

  _renderManagedRow(device) {
    const t = this.t || ((key) => key);
    const health = this._deviceHealthModel(device);
    const availabilityClass = health.availability === "online" ? "ok" : health.availability === "unavailable" ? "warn" : "off";
    return html`
      <article class="device-row" data-device-id=${device.managed_id}>
        <div class="device-identity">
          <div class="device-icon"><ha-icon icon=${this._roleIcon(device.role)}></ha-icon></div>
          <div class="device-title">
            <button class="device-name-button" title=${device.label || device.managed_id} @click=${() => this._openDeviceDrawer(device)}>${device.label || device.managed_id}</button>
            <div class="device-node" title=${device.esphome_node_name || ""}>${device.esphome_node_name || t("esphome.manager.modern.notLinked")}</div>
          </div>
        </div>
        <div class="device-state">
          <span class="badge ${device.enabled !== false ? "ok" : "off"}">${device.enabled !== false ? t("common.enabled") : t("common.disabled")}</span>
          <span class="badge ${availabilityClass}">${t(`esphome.manager.modern.availability.${health.availability}`)}</span>
        </div>
        <div class=${`device-health ${health.kind}`} title=${health.summary}>
          <ha-icon icon=${health.icon}></ha-icon>
          <span class="device-health-copy">${health.summary}</span>
        </div>
        <div class="device-row-actions">
          <ha-switch aria-label=${t("esphome.manager.modern.actions.toggle", { name: device.label || device.managed_id })} .checked=${device.enabled !== false} .disabled=${Boolean(this._deviceMutations[device.managed_id])} @change=${event => this._toggleDevice(device, event.target.checked)}></ha-switch>
          ${health.primaryAction === "builder" ? html`
            <rubise-button outlined .disabled=${health.busy} @click=${() => this._openFingerprintBuilder(device)}>
              ${t(`esphome.manager.fingerprint.actions.${this._fingerprintBuilderActionKey(device)}`)}
            </rubise-button>
          ` : health.primaryAction === "firmware_builder" ? html`
            <rubise-button outlined @click=${() => this._openDeviceBuilder(device)}>
              ${t("esphome.manager.relay.actions.regenerateV3")}
            </rubise-button>
          ` : health.primarySecurityAction ? html`
            <rubise-button outlined .disabled=${health.busy} @click=${event => this._openFingerprintOperation(device, health.primarySecurityAction, event.currentTarget)}>
              ${health.busy ? t("credentialManager.fingerprintProtection.working") : t(`credentialManager.fingerprintProtection.actions.${health.primarySecurityAction}`)}
            </rubise-button>
          ` : html`<rubise-button outlined @click=${() => this._openDeviceDrawer(device)}>${t("esphome.manager.modern.actions.details")}</rubise-button>`}
          ${this._renderDeviceMenu(device)}
        </div>
      </article>
    `;
  }

  _renderManagedDevices() {
    const t = this.t || ((key) => key);
    const devices = Object.values((this._manager && this._manager.devices) || {});
    const removed = Object.values((this._manager && this._manager.excluded_devices) || {});
    const suppressed = Object.values((this._manager && this._manager.suppression_tombstones) || {});
    return html`
      <ha-card class="manager-surface">
        <header class="manager-heading">
          <div class="manager-heading-copy">
            <h2>${t("esphome.managedDevices")}</h2>
            <p>${t("esphome.manager.modern.subtitle", { count: devices.length })}</p>
          </div>
          <div class="manager-heading-actions">
            <rubise-button outlined .disabled=${this._discovering} @click=${this._discover}>
              <ha-icon icon="mdi:refresh" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
              ${this._discovering ? t("esphome.manager.discovering") : t("esphome.manager.discover")}
            </rubise-button>
            <rubise-button outlined @click=${this._reloadBridge}>
              <ha-icon icon="mdi:restart" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
              ${t("esphome.manager.reloadBridge")}
            </rubise-button>
            <rubise-button raised @click=${this._openManual}>
              <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
              ${t("esphome.manager.addManually")}
            </rubise-button>
          </div>
        </header>

        ${this._loading
          ? html`<div class="empty"><ha-circular-progress active></ha-circular-progress></div>`
          : devices.length
            ? html`<div class="role-groups">${this._managedDeviceGroups(devices).map(group => html`
                <section class="role-group" aria-labelledby=${`role-${group.role}`}>
                  <header class="role-group-head">
                    <ha-icon icon=${this._roleIcon(group.role)}></ha-icon>
                    <h3 id=${`role-${group.role}`}>${t(`esphome.manager.modern.groups.${group.role}`)}</h3>
                    <span class="role-count">${t(group.rows.length === 1 ? "esphome.manager.modern.deviceCountOne" : "esphome.manager.modern.deviceCount", { count: group.rows.length })}</span>
                  </header>
                  <div class="device-list">${group.rows.map(device => this._renderManagedRow(device))}</div>
                </section>
              `)}</div>`
            : html`<div class="empty">${t("esphome.manager.noManagedDevices")}</div>`}
      </ha-card>

      ${this._renderDiscovery()}

      ${removed.length ? html`
        <section class="lifecycle-section">
          <header><h2>${t("esphome.manager.modern.sections.removed")}</h2><p>${t("esphome.manager.modern.sectionHelp.removed")}</p><span class="lifecycle-count">${removed.length}</span></header>
          <div>${removed.map(device => html`
            <div class="lifecycle-row">
              <div><strong class="bounded-text">${device.label || device.managed_id}</strong><div class="device-node">${device.esphome_node_name || t("esphome.manager.modern.unknownNode")}</div></div>
              <div class="device-node">${ROLE_LABELS[device.role] || device.role}</div>
              <div class="actions">
                <rubise-button dense @click=${() => this._applyRemovedDevice(device, "restore")}>${t("devices.lifecycle.actions.restore")}</rubise-button>
                <rubise-button dense class="danger-btn" @click=${() => this._applyRemovedDevice(device, "purge")}>${t("devices.lifecycle.actions.purge")}</rubise-button>
              </div>
            </div>`)}
          </div>
        </section>` : ""}

      ${suppressed.length ? html`
        <section class="lifecycle-section">
          <header><h2>${t("esphome.manager.modern.sections.suppressed")}</h2><p>${t("esphome.manager.modern.sectionHelp.suppressed")}</p><span class="lifecycle-count">${suppressed.length}</span></header>
          <div>${suppressed.map(device => html`
            <div class="lifecycle-row">
              <div><strong class="bounded-text">${device.label || device.managed_id}</strong><div class="device-node">${device.esphome_node_name || t("esphome.manager.modern.unknownNode")}</div></div>
              <div></div>
              <div class="actions"><rubise-button dense @click=${() => this._applyRemovedDevice(device, "forget")}>${t("devices.lifecycle.actions.forget")}</rubise-button></div>
            </div>`)}
          </div>
        </section>` : ""}
    `;
  }

  _renderDiscovery() {
    const t = this.t || ((key) => key);
    if (!this._discovery) return html``;
    const rows = this._discovery.devices || [];
    return html`
      <section class="lifecycle-section">
        <header><h2>${t("esphome.discoveryResults")}</h2><p>${t("esphome.manager.modern.sectionHelp.discovered")}</p><span class="lifecycle-count">${rows.length}</span></header>
        ${rows.length ? html`
          <div>
            ${rows.map(row => this._renderDiscoveryCard(row))}
          </div>
        ` : html`<div class="empty">${t("esphome.manager.noDiscoveryResults")}</div>`}
      </section>
    `;
  }

  _renderDiscoveryCard(row) {
    const already = row.already_managed;
    const adoptionBlocked = Boolean(row.adoption_blocked);
    const role = row.inferred_role || "unknown";
    const t = this.t || ((key) => key);
    return html`
      <div class="lifecycle-row">
        <div class="device-identity">
          <div class="device-icon"><ha-icon icon="mdi:chip"></ha-icon></div>
          <div class="device-title">
            <div class="device-name bounded-text">${row.label || row.ha_device_name || row.esphome_node_name}</div>
            <div class="device-node">${row.esphome_node_name || t("esphome.manager.modern.unknownNode")}</div>
          </div>
        </div>
        <div class="device-state">
          <span class="badge ${row.available ? "ok" : "warn"}">${row.available ? t("esphome.manager.modern.discovery.reachable") : t("esphome.manager.modern.discovery.noLiveEntities")}</span>
          <span class="badge ${role === "unknown" ? "warn" : "ok"}">${ROLE_LABELS[role] || t("esphome.manager.modern.discovery.unknownRole")}</span>
          ${already ? html`<span class="badge ok">${t("common.managed")}</span>` : ""}
          ${row.service_prefix_conflict ? html`<span class="badge warn">${t("esphome.manager.modern.discovery.prefixConflict")}</span>` : ""}
          ${row.address_conflict ? html`<span class="badge warn">${t("esphome.manager.modern.discovery.addressConflict")}</span>` : ""}
          ${row.managed_node_mismatch ? html`<span class="badge warn">${t("esphome.manager.modern.discovery.identityChanged")}</span>` : ""}
          ${row.ha_cleanup_candidate ? html`<span class="badge warn">${t("esphome.manager.modern.discovery.cleanupCandidate")}</span>` : ""}
        </div>
        <div class="actions">
          <rubise-button
            dense
            raised
            .disabled=${already || adoptionBlocked}
            title=${adoptionBlocked ? t("esphome.manager.modern.discovery.conflictHelp") : ""}
            @click=${() => this._openDiscovered(row)}
          >
            ${already ? t("esphome.manager.alreadyManaged") : adoptionBlocked ? t("esphome.manager.modern.discovery.resolveFirst") : t("common.add")}
          </rubise-button>
        </div>
      </div>
    `;
  }

  _currentDrawerDevice() {
    const id = this._deviceDrawer?.managed_id;
    if (!id) return null;
    return this._manager ? this._manager.devices?.[id] || null : this._deviceDrawer;
  }

  _runDrawerAction(callback) {
    const device = this._currentDrawerDevice();
    this._drawerFocus.deactivate();
    this._deviceDrawer = null;
    callback?.(device);
  }

  _renderCopyRow(value) {
    const t = this.t || ((key) => key);
    return html`
      <div class="bounded-list-row">
        <code>${value}</code>
        <button class="icon-button copy-button" title=${t("esphome.manager.modern.actions.copy")} aria-label=${t("esphome.manager.modern.actions.copy")} @click=${() => this._copyText(value)}>
          <ha-icon icon="mdi:content-copy"></ha-icon>
        </button>
      </div>
    `;
  }

  _renderDrawerOverview(device) {
    const t = this.t || ((key) => key);
    const health = this._deviceHealthModel(device);
    const names = this._serviceNames(device);
    const runtime = device.role === "credential_reader" ? this._readerRuntime(device) : {};
    const inputs = device.role === "credential_reader" ? this._readerInputs(device) : [];
    const capabilities = [...new Set([
      ...inputs.map(input => this._credentialInputLabel(input)).filter(Boolean),
      ...(device.capabilities?.display_enabled ? ["OLED"] : []),
      ...(device.capabilities?.led_enabled ? ["LED"] : []),
    ])];
    return html`
      <section class="drawer-section">
        <div class=${`device-health ${health.kind}`} role="status"><ha-icon icon=${health.icon}></ha-icon><span class="bounded-text">${health.summary}</span></div>
        ${health.primaryAction === "firmware_builder" ? this._renderFirmwareAction() : ""}
        <dl class="key-values">
          <dt>${t("esphome.manager.modern.labels.role")}</dt><dd>${ROLE_LABELS[device.role] || device.role}</dd>
          <dt>${t("esphome.manager.modern.labels.node")}</dt><dd class="technical">${device.esphome_node_name || t("esphome.manager.modern.notLinked")}</dd>
          <dt>${t("esphome.manager.modern.labels.state")}</dt><dd>${device.enabled !== false ? t("common.enabled") : t("common.disabled")} · ${t(`esphome.manager.modern.availability.${health.availability}`)}</dd>
          <dt>${t("esphome.manager.modern.labels.origin")}</dt><dd>${device.origin || t("esphome.manager.modern.manual")}</dd>
          <dt>${t("esphome.manager.modern.labels.haDevice")}</dt><dd class="technical">${device.ha_device_id || t("esphome.manager.modern.notLinked")}</dd>
          <dt>${t("esphome.manager.modern.labels.capabilities")}</dt><dd>${capabilities.length ? capabilities.join(", ") : t("common.none")}</dd>
          <dt>${t("esphome.manager.modern.labels.entities")}</dt><dd>${(device.entity_ids || []).length}</dd>
          <dt>${t("esphome.manager.modern.labels.services")}</dt><dd>${t("esphome.manager.modern.serviceCount", { incoming: names.incoming.length, outgoing: names.outgoing.length })}</dd>
          ${device.role === "credential_reader" ? html`<dt>${t("esphome.manager.modern.labels.lastActivity")}</dt><dd>${runtime.last_activity_at || t("esphome.manager.modern.notObserved")}</dd>` : ""}
        </dl>
        <div class="drawer-subsection"><h3>${t("esphome.manager.modern.labels.profile")}</h3><div class="hint bounded-text">${ROLE_HELP[device.role] || ""}</div></div>
        <div class="drawer-actions">
          <rubise-button outlined @click=${() => this._runDrawerAction(current => this._openEdit(current))}><ha-icon icon="mdi:pencil-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${t("common.edit")}</rubise-button>
          ${device.role === "credential_reader" ? html`<rubise-button outlined @click=${() => this._runDrawerAction(current => this._openReaderTest(current))}><ha-icon icon="mdi:test-tube" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${t("esphome.manager.modern.actions.testReader")}</rubise-button>` : ""}
          <rubise-button outlined class="danger-btn" @click=${() => this._deleteDevice(device)}><ha-icon icon="mdi:delete-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${t("common.remove")}</rubise-button>
        </div>
      </section>
    `;
  }

  _renderDrawerEntities(device) {
    const t = this.t || ((key) => key);
    const entities = device.entity_ids || [];
    return html`
      <section class="drawer-section">
        <div class="hint">${t("esphome.manager.modern.entitySummary", { count: entities.length })}</div>
        ${entities.length ? html`<div class="bounded-list technical">${entities.map(entity => this._renderCopyRow(entity))}</div>` : html`<div class="empty">${t("esphome.manager.modern.noEntities")}</div>`}
      </section>
    `;
  }

  _renderDrawerServices(device) {
    const t = this.t || ((key) => key);
    const names = this._serviceNames(device);
    return html`
      <section class="drawer-section">
        <div class="drawer-subsection">
          <h3>${t("esphome.manager.modern.outgoingServices")}</h3>
          ${names.outgoing.length ? html`<div class="bounded-list technical">${names.outgoing.map(item => this._renderCopyRow(`esphome.${item.service}`))}</div>` : html`<div class="hint">${t("esphome.manager.modern.noOutgoingServices")}</div>`}
        </div>
        <div class="drawer-subsection">
          <h3>${t("esphome.manager.modern.incomingServices")}</h3>
          ${names.incoming.length ? html`<div class="bounded-list technical">${names.incoming.map(item => this._renderCopyRow(`home_alarm.${item.service}`))}</div>` : html`<div class="hint">${t("esphome.manager.modern.noIncomingServices")}</div>`}
        </div>
      </section>
    `;
  }

  _renderFirmwareAction() {
    const t = this.t || ((key) => key);
    return html`
      <div class="drawer-actions">
        <rubise-button raised @click=${() => this._runDrawerAction(current => this._openDeviceBuilder(current))}>
          <ha-icon icon="mdi:file-cog-outline" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
          ${t("esphome.manager.relay.actions.regenerateV3")}
        </rubise-button>
      </div>
    `;
  }

  _renderDrawerDiagnostics(device) {
    const t = this.t || ((key) => key);
    const isReader = device.role === "credential_reader";
    const isRelay = device.role === "relay";
    const runtime = isReader ? this._readerRuntime(device) : {};
    const relayTransport = isRelay ? this._relayTransportRuntime(device) : {};
    const transport = !isRelay ? this._transportRuntime(device) : {};
    const inputs = isReader ? this._readerInputs(device) : [];
    const fingerprint = inputs.includes("fingerprint");
    const connection = this._connectionRuntime(device);
    return html`
      <section class="drawer-section">
        ${this._needsNewFirmware(device) ? html`
          <div class="device-health problem" role="alert">
            <ha-icon icon="mdi:chip"></ha-icon>
            <span>${t("esphome.manager.relay.health.firmwareUpdateRequired")}</span>
          </div>
          <dl class="key-values">
            <dt>${t("esphome.manager.relay.labels.observedFirmware")}</dt><dd class="technical">${connection.observed_firmware?.project_name || t("esphome.manager.modern.notObserved")} · ${connection.observed_firmware?.project_version || t("esphome.manager.modern.notObserved")}</dd>
          </dl>
          ${this._renderFirmwareAction()}
        ` : ""}
        ${isReader ? html`
          <dl class="key-values">
            <dt>${t("esphome.manager.modern.labels.availability")}</dt><dd>${t(`esphome.manager.modern.availability.${this._readerAvailability(device)}`)}</dd>
            <dt>${t("esphome.manager.modern.labels.inputs")}</dt><dd>${inputs.length ? inputs.join(", ") : t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.lastEvent")}</dt><dd class="bounded-text">${runtime.last_event || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.readerChannel")}</dt><dd>${runtime.last_reader_channel || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.credentialClass")}</dt><dd>${runtime.last_credential_type || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.transport")}</dt><dd>${t(`esphome.manager.modern.relayTransport.${transport.status || "unknown"}`)}</dd>
            <dt>${t("esphome.manager.modern.labels.synchronization")}</dt><dd>${t(`esphome.manager.modern.synchronization.${transport.synchronization || "unknown"}`)}</dd>
          </dl>
          ${transport.status === "healthy" && transport.synchronization === "unavailable" ? html`<div class="device-health warning" role="status">${t("esphome.manager.modern.transportHealthySyncUnavailable")}</div>` : ""}
          ${fingerprint ? this._renderFingerprintStatus(device) : html`<div class="hint">${t("esphome.manager.modern.noFingerprint")}</div>`}
        ` : isRelay ? html`
          <dl class="key-values">
            <dt>${t("esphome.manager.relay.labels.connection")}</dt><dd>${relayTransport.connection_state || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.relay.labels.connectionEvidence")}</dt><dd class="bounded-text technical">${relayTransport.connection_evidence || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.relay.labels.actionPermission")}</dt><dd>${relayTransport.ha_action_permission || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.relay.labels.actionRegistered")}</dt><dd>${relayTransport.action_registered ? t("common.yes") : t("common.no")}</dd>
            <dt>${t("esphome.manager.relay.labels.expectedFirmware")}</dt><dd class="technical">${relayTransport.expected_project_name || t("esphome.manager.modern.notObserved")} · ${relayTransport.expected_project_version || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.relay.labels.observedFirmware")}</dt><dd class="technical">${relayTransport.observed_firmware?.project_name || t("esphome.manager.modern.notObserved")} · ${relayTransport.observed_firmware?.project_version || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.relayTransport")}</dt><dd>${t(`esphome.manager.modern.relayTransport.${relayTransport.status || "unknown"}`)}</dd>
            <dt>${t("esphome.manager.modern.labels.probeResult")}</dt><dd class="bounded-text technical">${relayTransport.reason || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.lastProbe")}</dt><dd class="bounded-text">${relayTransport.last_probe_at || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.lastProbeSuccess")}</dt><dd class="bounded-text">${relayTransport.last_success_at || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.relay.labels.lastIngress")}</dt><dd class="bounded-text">${relayTransport.last_ingress_at || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.relay.labels.ingressCounts")}</dt><dd>${relayTransport.received_count || 0} / ${relayTransport.accepted_count || 0} / ${relayTransport.rejected_count || 0}</dd>
            <dt>${t("esphome.manager.relay.labels.lastIngressResult")}</dt><dd class="bounded-text technical">${relayTransport.last_ingress_result || t("esphome.manager.modern.notObserved")}${relayTransport.last_rejection_reason ? ` · ${relayTransport.last_rejection_reason}` : ""}</dd>
          </dl>
        ` : html`
          <dl class="key-values">
            <dt>${t("esphome.manager.modern.labels.transport")}</dt><dd>${t(`esphome.manager.modern.relayTransport.${transport.status || "unknown"}`)}</dd>
            <dt>${t("esphome.manager.modern.labels.probeResult")}</dt><dd class="bounded-text technical">${transport.reason || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.lastProbe")}</dt><dd class="bounded-text">${transport.last_probe_at || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.lastProbeSuccess")}</dt><dd class="bounded-text">${transport.last_success_at || t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.bootAnnouncement")}</dt><dd>${t(`esphome.manager.modern.bootAnnouncement.${transport.boot_announcement || "pending"}`)}</dd>
            <dt>${t("esphome.manager.modern.labels.synchronization")}</dt><dd>${t(`esphome.manager.modern.synchronization.${transport.synchronization || "unknown"}`)}</dd>
            <dt>${t("esphome.manager.modern.labels.recoveryLevel")}</dt><dd>${Number.isFinite(Number(transport.recovery_level)) ? transport.recovery_level : t("esphome.manager.modern.notObserved")}</dd>
            <dt>${t("esphome.manager.modern.labels.pendingReboot")}</dt><dd class="bounded-text technical">${transport.pending_reboot_reason || t("esphome.manager.modern.notObserved")}</dd>
          </dl>
          ${transport.status === "healthy" && transport.synchronization === "unavailable" ? html`<div class="device-health warning" role="status">${t("esphome.manager.modern.transportHealthySyncUnavailable")}</div>` : ""}
        `}
      </section>
    `;
  }

  _renderDeviceDrawer() {
    const device = this._currentDrawerDevice();
    if (!device) return html``;
    const t = this.t || ((key) => key);
    const tabs = ["overview", "entities", "services", "diagnostics"];
    return html`
      <div class="drawer-layer">
        <button class="drawer-scrim" tabindex="-1" aria-label=${t("common.close")} @click=${this._closeDeviceDrawer}></button>
        <aside class="device-drawer" role="dialog" aria-modal="true" aria-labelledby="esphome-device-drawer-title">
          <header class="drawer-header">
            <div class="drawer-heading">
              <h2 id="esphome-device-drawer-title">${device.label || device.managed_id}</h2>
              <p>${ROLE_LABELS[device.role] || device.role} · ${device.esphome_node_name || t("esphome.manager.modern.unknownNode")}</p>
            </div>
            <button class="icon-button" data-drawer-close title=${t("common.close")} aria-label=${t("common.close")} @click=${this._closeDeviceDrawer}><ha-icon icon="mdi:close"></ha-icon></button>
          </header>
          <div class="drawer-tabs" role="tablist" aria-label=${t("esphome.manager.modern.drawer.navigation")}>
            ${tabs.map(tab => html`<button
              id=${`esphome-device-drawer-tab-${tab}`}
              data-drawer-tab=${tab}
              role="tab"
              aria-controls="esphome-device-drawer-panel"
              aria-selected=${String(this._drawerSection === tab)}
              tabindex=${this._drawerSection === tab ? "0" : "-1"}
              @click=${() => { this._drawerSection = tab; }}
              @keydown=${this._onDrawerTabKeydown}
            >${t(`esphome.manager.modern.drawer.${tab}`)}</button>`)}
          </div>
          <div
            id="esphome-device-drawer-panel"
            class="drawer-body"
            role="tabpanel"
            aria-labelledby=${`esphome-device-drawer-tab-${this._drawerSection}`}
          >
            <div class="drawer-notice" role="status" aria-live="polite" aria-atomic="true">${this._drawerNotice}</div>
            ${this._drawerSection === "entities"
              ? this._renderDrawerEntities(device)
              : this._drawerSection === "services"
                ? this._renderDrawerServices(device)
                : this._drawerSection === "diagnostics"
                  ? this._renderDrawerDiagnostics(device)
                  : this._renderDrawerOverview(device)}
          </div>
        </aside>
      </div>
    `;
  }

  _renderDeviceDialog() {
    if (!this._deviceDialog || !this._deviceForm) return html``;
    const form = this._deviceForm;
    const isUpdate = this._deviceDialog.mode === "update";
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:chip" heading=${isUpdate ? t("esphome.manager.editDevice") : t("esphome.manager.addDevice")} @closed=${this._closeDeviceDialog}>
        <div class="dialog-form">
          ${this._deviceDialog.inference ? html`
            <ha-alert alert-type=${this._deviceDialog.inference.role === "unknown" ? "warning" : "info"}>
              ${t("esphome.manager.modern.form.suggestedRole", {
                role: ROLE_LABELS[this._deviceDialog.inference.role] || t("common.unknown"),
              })}
              ${this._deviceDialog.inference.reason || ""}
            </ha-alert>
          ` : ""}
          <div class="field-grid">
            <div>
              <div class="field-label">${t("esphome.manager.modern.form.deviceLabel")}</div>
              <rubise-textfield
                .value=${form.label || ""}
                @input=${e => this._setDeviceLabel(e.target.value)}
              ></rubise-textfield>
              <div class="field-help">${t("esphome.manager.modern.form.deviceLabelHelp")}</div>
            </div>
            <div>
              <div class="field-label">${t("esphome.manager.modern.form.role")}</div>
              <select class="ha-select" .value=${form.role || ""} @change=${e => this._patchDevice({ role: e.target.value })}>
                <option value="">${t("esphome.manager.modern.form.chooseRole")}</option>
                <option value="relay">${t("esphome.relay")}</option>
                <option value="state_checker">${t("esphome.stateChecker")}</option>
                <option value="alarm_panel">${t("esphome.alarmPanel")}</option>
                <option value="credential_reader">${t("esphome.manager.modern.form.credentialReader")}</option>
              </select>
              <div class="field-help">${t("esphome.manager.modern.form.roleHelp")}</div>
            </div>
            <div>
              <div class="field-label">${t("esphome.manager.modern.form.node")}</div>
              <rubise-textfield
                .value=${form.esphome_node_name || ""}
                @input=${e => this._patchDevice({ esphome_node_name: slugifyService(e.target.value) })}
              ></rubise-textfield>
              <div class="field-help">${t("esphome.manager.modern.form.nodeHelp")}</div>
            </div>
            <div>
              <div class="field-label">${t("esphome.manager.modern.form.haDeviceId")}</div>
              <rubise-textfield
                .value=${form.ha_device_id || ""}
                @input=${e => this._patchDevice({ ha_device_id: e.target.value })}
              ></rubise-textfield>
              <div class="field-help">${t("esphome.manager.modern.form.haDeviceIdHelp")}</div>
            </div>
            ${((this.config && this.config.esphome_builder && this.config.esphome_builder.modules) || []).length ? html`
              <div class="field-wide">
                <div class="field-label">${t("esphome.manager.modern.form.builderModule")}</div>
                <select class="ha-select" .value=${form.builder_module_id || ""} @change=${e => this._patchDevice({ builder_module_id: e.target.value })}>
                  <option value="">${t("esphome.manager.modern.form.noBuilderLink")}</option>
                  ${((this.config && this.config.esphome_builder && this.config.esphome_builder.modules) || []).map(module => html`
                    <option value=${module.id} ?selected=${String(module.id) === String(form.builder_module_id || "")}>${module.label} (${module.type})</option>
                  `)}
                </select>
                <div class="field-help">${t("esphome.manager.modern.form.builderModuleHelp")}</div>
              </div>
            ` : ""}
            <div class="field-wide">
              <div class="field-label">${t("esphome.manager.modern.form.entityIds")}</div>
              <textarea
                class="ha-textarea"
                .value=${entityListText(form.entity_ids)}
                @input=${e => this._patchDevice({ entity_ids: parseEntityList(e.target.value) })}
              ></textarea>
              <div class="field-help">${t("esphome.manager.modern.form.entityIdsHelp")}</div>
            </div>
          </div>
          <div class="summary">
            <strong>${t("esphome.manager.modern.form.bridgeBehavior")}</strong><br>
            ${t("esphome.manager.modern.form.bridgeBehaviorHelp")}
          </div>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDeviceDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised .disabled=${this._saving} @click=${this._saveDevice}>
              ${this._saving ? t("common.saving") : t("common.save")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  render() {
    const t = this.t || ((key) => key);
    return html`
      <header class="feature-header">
        <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:chip"></ha-icon></div>
        <div class="feature-copy">
          <h1>${t("tabs.esphomeManager")}</h1>
          <p class="feature-subtitle">${t("tabs.help.esphomeManager")}</p>
        </div>
      </header>
      <div class="section-tabs" role="tablist" aria-label=${t("esphome.manager.modern.navigation")}>
        <button id="esphome-manager-tab-devices" data-section-tab="devices" role="tab" aria-controls="esphome-manager-view" aria-selected=${String(this._section === "devices")} tabindex=${this._section === "devices" ? "0" : "-1"} class=${this._section === "devices" ? "active" : ""} @keydown=${this._onSectionTabKeydown} @click=${() => this._selectSection("devices")}>
          <ha-icon icon="mdi:devices" style="--mdc-icon-size:16px"></ha-icon>
          ${t("esphome.devices")}
        </button>
        <button id="esphome-manager-tab-builder" data-section-tab="builder" role="tab" aria-controls="esphome-manager-view" aria-selected=${String(this._section === "builder")} tabindex=${this._section === "builder" ? "0" : "-1"} class=${this._section === "builder" ? "active" : ""} @keydown=${this._onSectionTabKeydown} @click=${() => this._selectSection("builder")}>
          <ha-icon icon="mdi:file-code" style="--mdc-icon-size:16px"></ha-icon>
          ${t("esphome.yamlBuilder")}
        </button>
        <button id="esphome-manager-tab-help" data-section-tab="help" role="tab" aria-controls="esphome-manager-view" aria-selected=${String(this._section === "help")} tabindex=${this._section === "help" ? "0" : "-1"} class=${this._section === "help" ? "active" : ""} @keydown=${this._onSectionTabKeydown} @click=${() => this._selectSection("help")}>
          <ha-icon icon="mdi:help-circle-outline" style="--mdc-icon-size:16px"></ha-icon>
          ${t("esphome.help.title")}
        </button>
      </div>

      ${this._error ? html`<ha-alert alert-type="error" .title=${t("common.error")}>${this._error}</ha-alert>` : ""}
      ${this._status ? html`<ha-alert alert-type="info" role="status" aria-live="polite">${this._status}</ha-alert>` : ""}

      <div id="esphome-manager-view" role="tabpanel" aria-labelledby=${`esphome-manager-tab-${this._section}`}>
        ${this._section === "builder"
          ? html`<ha-alarm-esphome-builder .hass=${this.hass} .config=${this.config} .t=${t} .language=${this.language} .supportedPanelLanguages=${this.supportedPanelLanguages}></ha-alarm-esphome-builder>`
          : this._section === "help" ? this._renderHelp() : this._renderManagedDevices()}
      </div>

      ${this._renderDeviceDrawer()}
      ${this._renderDeviceDialog()}
      ${this._renderFingerprintDialog()}
      ${this._renderPurgeDialog()}
    `;
  }

  _renderFingerprintDialog() {
    const dialog = this._fingerprintDialog;
    if (!dialog) return html``;
    const t = this.t || ((key) => key);
    const action = dialog.action;
    const credentialInput = action === "restore_credentials_input";
    const credentialRestore = action === "restore_credentials";
    const setupNew = action === "setup_new";
    const setupWithTemplates = action === "setup_with_templates";
    const reconnectExisting = action === "reconnect_existing";
    const setupFlow = setupNew || setupWithTemplates || reconnectExisting;
    const slotInventory = action === "slots";
    const deleteSlot = action === "delete_slot";
    const destructive = action === "disable" || action === "replace" || deleteSlot;
    const moduleControlUnavailable = dialog.preview?.module_control_available === false
      && dialog.preview?.execution_mode !== "builder_reflash"
      && dialog.preview?.legacy_unprotected_allowed !== true;
    const detectionClassification = String(
      dialog.preview?.detection?.classification || "",
    );
    const freshDetectionSupersedesStoredFailure = [
      "factory_empty",
      "factory_with_templates",
      "known_protected",
      "known_recoverable",
    ].includes(detectionClassification);
    const previewReasons = freshDetectionSupersedesStoredFailure
      ? []
      : [
          dialog.preview?.runtime_reason,
          dialog.preview?.protection_failure_reason,
        ].filter((value, index, values) => value && values.indexOf(value) === index);
    return html`
      <rubise-dialog
        open
        heading=${t(`credentialManager.fingerprintProtection.dialogTitles.${action}`)}
        @closed=${this._closeFingerprintDialog}
      >
        <div class="dialog-form" role="region" aria-live="polite">
          ${dialog.error ? html`<ha-alert alert-type="error">${dialog.error}</ha-alert>` : ""}
          ${dialog.completed ? html`
            <ha-alert alert-type="success">${dialog.resultMessage}</ha-alert>
            <div class="dialog-actions">
              ${dialog.inventory ? html`<rubise-button outlined @click=${() => {
                this._fingerprintDialog = {
                  ...dialog,
                  action: "slots",
                  completed: false,
                  inventory: dialog.inventory,
                  preview: undefined,
                };
              }}>${t("credentialManager.fingerprintProtection.actions.reviewSlots")}</rubise-button>` : ""}
              <rubise-button raised @click=${this._closeFingerprintDialog}>${t("common.close")}</rubise-button>
            </div>
          ` : html`
          <ha-alert alert-type=${destructive || setupFlow ? "warning" : "info"}>
            ${reconnectExisting && detectionClassification === "known_protected"
              ? t("credentialManager.fingerprintProtection.detection.known_protected")
              : t(`credentialManager.fingerprintProtection.previews.${action}`)}
          </ha-alert>
          ${slotInventory ? html`
            <div class="summary">
              <strong>${t("credentialManager.fingerprintProtection.slots.summary", {
                occupied: dialog.inventory?.occupied_count || 0,
                capacity: dialog.inventory?.capacity || 0,
              })}</strong><br>
              ${t("credentialManager.fingerprintProtection.slots.empty", {
                count: dialog.inventory?.empty_count || 0,
              })}<br>
              ${t("credentialManager.fingerprintProtection.slots.bindingSummary", {
                bound: dialog.inventory?.bound_count || 0,
                unbound: dialog.inventory?.unbound_count || 0,
              })}
            </div>
            ${(dialog.inventory?.unbound_count || 0) > 0 && dialog.inventory?.inventory_matches !== false ? html`
              <rubise-button raised @click=${this._openFingerprintAdoption}>
                <ha-icon icon="mdi:fingerprint" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                ${t("credentialManager.fingerprintProtection.slots.identifyAssign")}
              </rubise-button>
            ` : ""}
            ${(dialog.inventory?.slots || []).length ? html`
              <div class="entity-list">
                ${(dialog.inventory?.slots || []).map(row => html`
                  <div class="entity-row">
                    <div>
                      <strong>${t("credentialManager.fingerprintProtection.slots.slot", { slot: row.slot })}</strong>
                      <div class="hint">${row.bound
                        ? t("credentialManager.fingerprintProtection.slots.bound", { name: row.user_name || row.credential_label || "" })
                        : t("credentialManager.fingerprintProtection.slots.unbound")}</div>
                    </div>
                    <rubise-button
                      outlined
                      class="danger-btn"
                      .disabled=${dialog.busy || !dialog.inventory?.delete_supported || !row.manual_delete_allowed}
                      @click=${() => this._previewFingerprintSlotDelete(row.slot)}
                    >${t("credentialManager.fingerprintProtection.slots.delete")}</rubise-button>
                  </div>
                `)}
              </div>
            ` : html`<ha-alert alert-type="info">${t("credentialManager.fingerprintProtection.slots.none")}</ha-alert>`}
          ` : ""}
          ${deleteSlot ? html`<ha-alert alert-type="warning">
            ${t("credentialManager.fingerprintProtection.slots.deleteWarning", {
              slot: dialog.preview?.delete_slot,
            })}
          </ha-alert>` : ""}
          ${credentialInput ? html`
            <div class="field-grid">
              <label>
                <div class="field-label">${t("credentialManager.fingerprintProtection.credentials.password")}</div>
                <input class="ha-input" type="password" inputmode="text" maxlength="10" autocomplete="new-password"
                  .value=${dialog.modulePassword || ""}
                  @input=${event => { this._fingerprintDialog = { ...dialog, modulePassword: event.target.value }; }}>
                <div class="field-help">${t("credentialManager.fingerprintProtection.credentials.passwordHelp")}</div>
              </label>
              <label>
                <div class="field-label">${t("credentialManager.fingerprintProtection.credentials.address")}</div>
                <input class="ha-input" type="text" inputmode="text" maxlength="10" autocomplete="off"
                  .value=${dialog.moduleAddress || ""}
                  @input=${event => { this._fingerprintDialog = { ...dialog, moduleAddress: event.target.value }; }}>
                <div class="field-help">${t("credentialManager.fingerprintProtection.credentials.addressHelp")}</div>
              </label>
            </div>
            <rubise-button outlined @click=${() => {
              this._fingerprintDialog = {
                ...dialog,
                modulePassword: "00000000",
                moduleAddress: "FFFFFFFF",
              };
            }}>${t("credentialManager.fingerprintProtection.actions.useFactoryProfile")}</rubise-button>
          ` : ""}
          ${setupFlow ? html`
            <ha-alert alert-type="warning">${t("credentialManager.fingerprintProtection.setupWarnings")}</ha-alert>
            <label><input type="checkbox" .checked=${dialog.acknowledged === true}
              @change=${event => { this._fingerprintDialog = { ...dialog, acknowledged: event.target.checked }; }}>
              ${t("credentialManager.fingerprintProtection.setupAcknowledgement")}
            </label>
            ${dialog.preview?.will_suspend_existing_bindings ? html`<label><input type="checkbox" .checked=${dialog.freshEnrollmentAcknowledged === true}
              @change=${event => { this._fingerprintDialog = { ...dialog, freshEnrollmentAcknowledged: event.target.checked }; }}>
              ${t("credentialManager.fingerprintProtection.freshEnrollmentAcknowledgement")}
            </label>` : ""}
          ` : ""}
          ${credentialRestore ? html`
            <div class="summary">
              <strong>${t(`credentialManager.fingerprintProtection.credentialResults.${dialog.preview?.credential_probe?.classification}`)}</strong><br>
              ${t("credentialManager.fingerprintProtection.inventoryCount", { count: dialog.preview?.credential_probe?.inventory_count || 0 })}
            </div>
            ${dialog.preview?.credential_probe?.classification === "setup_empty" ? html`
              <ha-alert alert-type="warning">${t("credentialManager.fingerprintProtection.setupWarnings")}</ha-alert>
            ` : ""}
            <label><input type="checkbox" .checked=${dialog.acknowledged === true}
              @change=${event => { this._fingerprintDialog = { ...dialog, acknowledged: event.target.checked }; }}>
              ${t(dialog.preview?.credential_probe?.classification === "setup_empty"
                ? "credentialManager.fingerprintProtection.setupAcknowledgement"
                : "credentialManager.fingerprintProtection.credentialsAcknowledgement")}
            </label>
            ${dialog.preview?.credential_probe?.suspends_existing_bindings ? html`<label><input type="checkbox" .checked=${dialog.freshEnrollmentAcknowledged === true}
              @change=${event => { this._fingerprintDialog = { ...dialog, freshEnrollmentAcknowledged: event.target.checked }; }}>
              ${t("credentialManager.fingerprintProtection.freshEnrollmentAcknowledgement")}
            </label>` : ""}
          ` : ""}
          ${previewReasons.map(reason => html`<ha-alert alert-type="warning">
            ${this._fingerprintReasonLabel(reason)}
          </ha-alert>`)}
          ${dialog.preview?.requires_fresh_enrollment ? html`<ha-alert alert-type="warning">
            ${t("credentialManager.fingerprintProtection.freshEnrollmentRequired")}
          </ha-alert>` : ""}
          ${moduleControlUnavailable ? html`<ha-alert alert-type="error">
            ${t("credentialManager.fingerprintProtection.states.verification_unavailable")}
          </ha-alert>` : ""}
          ${credentialInput || slotInventory ? "" : html`<div class="summary">
            <strong>${dialog.device?.label || dialog.ref.managed_device_id}</strong><br>
            ${setupFlow
              ? detectionClassification === "known_protected"
                ? t("credentialManager.fingerprintProtection.detection.known_protected")
                : `${dialog.preview?.detection?.factory_profile_label || ""} · ${t("credentialManager.fingerprintProtection.appearsFactoryDefault")}`
              : dialog.preview?.provisioning_state
              ? `Last safe stage: ${String(dialog.preview.provisioning_state).replaceAll("_", " ")}`
              : t(`credentialManager.fingerprintProtection.states.${dialog.preview?.protection_state || "provisioning_required"}`)}
          </div>`}
          <div class="dialog-actions">
            <rubise-button .disabled=${dialog.busy} @click=${this._closeFingerprintDialog}>
              ${slotInventory ? t("common.close") : t("common.cancel")}
            </rubise-button>
            ${slotInventory ? "" : html`<rubise-button
              raised
              class=${destructive ? "danger-btn" : ""}
              .disabled=${dialog.busy || moduleControlUnavailable
                || (setupFlow && (!dialog.acknowledged || (dialog.preview?.will_suspend_existing_bindings && !dialog.freshEnrollmentAcknowledged)))
                || (credentialRestore && !dialog.acknowledged)
                || (credentialRestore && dialog.preview?.credential_probe?.suspends_existing_bindings && !dialog.freshEnrollmentAcknowledged)
                || (credentialInput && (!dialog.modulePassword || !dialog.moduleAddress))}
              @click=${credentialInput ? this._previewFingerprintCredentials : this._confirmFingerprintOperation}
            >
              ${dialog.busy
                ? t("credentialManager.fingerprintProtection.working")
                : credentialInput
                  ? t("credentialManager.fingerprintProtection.actions.verifyCredentials")
                   : t(`credentialManager.fingerprintProtection.actions.${action}`)}
            </rubise-button>
            `}
          </div>
          `}
        </div>
      </rubise-dialog>
    `;
  }

  _renderPurgeDialog() {
    const dialog = this._purgeDialog;
    if (!dialog) return html``;
    const t = this.t || ((key) => key);
    const name = dialog.device?.label || dialog.device?.managed_id || t("common.unknown");
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${t("esphome.manager.modern.purge.title", { name })} @closed=${() => { if (!dialog.busy) this._purgeDialog = null; }}>
        <div class="dialog-form">
          <ha-alert alert-type="warning">
            ${t("esphome.manager.modern.purge.warning")}
          </ha-alert>
          <label><input type="checkbox" .checked=${dialog.delete_all}
            @change=${e => { this._purgeDialog = { ...dialog, delete_all: e.target.checked }; }}>
            ${t("esphome.manager.modern.purge.deleteAll")}
          </label>
          <label><input type="checkbox" .checked=${dialog.reset_security}
            @change=${e => { this._purgeDialog = { ...dialog, reset_security: e.target.checked }; }}>
            ${t("esphome.manager.modern.purge.resetSecurity")}
          </label>
          ${dialog.reset_security ? "" : html`<div class="hint">${t("esphome.manager.modern.purge.keepSecurityHelp")}</div>`}
          <label><input type="checkbox" .checked=${dialog.delete_slot_enabled}
            @change=${e => { this._purgeDialog = { ...dialog, delete_slot_enabled: e.target.checked }; }}>
            ${t("esphome.manager.modern.purge.deleteSlot")}
          </label>
          ${dialog.delete_slot_enabled ? html`
            <input class="ha-input" type="number" min="0" .value=${dialog.delete_slot}
              @input=${e => { this._purgeDialog = { ...dialog, delete_slot: e.target.value }; }}>
          ` : ""}
          <div class="dialog-actions">
            <rubise-button @click=${() => { this._purgeDialog = null; }} .disabled=${dialog.busy}>${t("common.cancel")}</rubise-button>
            <rubise-button raised class="danger-btn" .disabled=${dialog.busy} @click=${this._confirmPurgeDialog}>
              ${dialog.busy ? t("common.saving") : t("devices.lifecycle.actions.purge")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }
}

if (!customElements.get("ha-alarm-esphome-manager")) {
  customElements.define("ha-alarm-esphome-manager", HomeAlarmESPHomeManager);
}
