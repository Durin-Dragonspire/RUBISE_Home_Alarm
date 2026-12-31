export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";
import "./context_help_button.js?v=6";
import "./context_help_dialog.js?v=16";
import { submitDialogMutation, pendingFor } from "./dialog_commit.js?v=4";
import { sameValue } from "./config_mutation_helpers.js?v=3";
import { addMissingHomeAssistantTags, loadTagLabel, renderTagLabel, tagDoes, tagLastUsed } from "./action_tag_view.js?v=2";

import { formatDateTime, formatLocalizedApiError, formatNotificationGroupLabel, formatUserRole, getLit } from "../utils.js?v=34";
import { getFormattingLocale } from "../i18n/index.js?v=265";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";

const { LitElement, html, css } = getLit();

const ROLES = ["admin", "user", "guest"];
// Groups below the people in the Credential Manager. No person's ID looks like this.
const ACTION_TAGS = "#action-tags";
const HOME_ASSISTANT_TAGS = "#home-assistant-tags";

class HomeAlarmUsers extends LitElement {
  static properties = {
    hass:          { attribute: false },
    config:        { attribute: false },
    saveStatus:    { attribute: false },
    t:             { attribute: false },
    language:      { attribute: false },
    clockFormat:   { attribute: false },
    supportedPanelLanguages: { attribute: false },
    credentialManagerMode: { attribute: false },
    _dialog:       { state: true },   // null | { mode: "add"|"edit"|"pin"|"remove", user? }
    _form:         { state: true },
    _saving:       { state: true },
    _error:        { state: true },
    _lockoutForm:  { state: true },   // local copy of pin_lockout settings
    _lockoutDirty: { state: true },
    _lockoutError: { state: true },
    _sosForm:      { state: true },
    _sosDirty:     { state: true },
    _sosError:     { state: true },
    _sosDialog:    { state: true },
    _sosSourceForm:{ state: true },
    _credentialDialog: { state: true },
    _credentialForm:   { state: true },
    _credentialBusy:   { state: true },
    _credentialStatusBusy: { state: true },
    _credentialError:  { state: true },
    _credentialNotice: { state: true },
    _credentialNoticeType: { state: true },
    _credentialProtectionBusyAction: { state: true },
    _credentialProtectionBusyReaderId: { state: true },
    _userFilter:       { state: true },
    _userSearch:       { state: true },
    _expandedUsers:    { state: true },
    _activeSection:    { state: true },
    _credentialFilter: { state: true },
    _credentialSearch: { state: true },
    _credentialUserFilter: { state: true },
    _credentialReaderFilter: { state: true },
    _credentialSourceFilter: { state: true },
    _credentialAttentionOnly: { state: true },
    _credentialTestResults: { state: true },
    _expandedCredentials: { state: true },
    _credentialManagerTab: { state: true },
    _credentialPolicyBusy: { state: true },
    _credentialReaderOperations: { state: true },
    _newCredentialBinding: { state: true },
    _expandedCredentialUsers: { state: true },
    _homeAssistantTags: { state: true },
    _tagLabel: { state: true },
    _credentialUtilityDialog: { state: true },
    _credentialMenuKey: { state: true },
    _credentialConfirmAction: { state: true },
    _credentialConfirmBusy: { state: true },
    _credentialConfirmError: { state: true },
    _credentialActivityRows: { state: true },
    _credentialActivityPage: { state: true },
    _credentialActivityTotal: { state: true },
    _credentialActivityPages: { state: true },
    _credentialActivityBusy: { state: true },
    _credentialActivityFilters: { state: true },
    _credentialPolicyTest: { state: true },
    _credentialScanTest: { state: true },
    _haTagReaderCandidates: { state: true },
    _haTagReaderDiscoveryBusy: { state: true },
    _esphomeReaderCandidates: { state: true },
    _esphomeReaderDiscoveryBusy: { state: true },
    _credentialDiscoveryError: { state: true },
    _manualHaReaderDeviceId: { state: true },
    _helpOpen:         { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; min-width: 0; }
    ha-card { margin-bottom: var(--rubise-space-4); }

    /* ── Page header (shared pattern) ─────────────────────────── */
    .card-actions { display: flex; align-items: center; justify-content: flex-end; gap: var(--rubise-space-2); flex-wrap: wrap; }

    /* ── Legacy section blocks ────────────────────────────────── */
    .section-title {
      font: var(--rubise-font-card-title); color: var(--rubise-text);
      padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-2);
    }
    .section-heading {
      display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3);
      padding-right: var(--rubise-space-3);
    }
    .section-heading .section-title { flex: 1; min-width: 0; }
    .user-list { padding: 0 0 var(--rubise-space-2); }
    .user-row {
      display: flex; align-items: center; gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-5); border-top: 1px solid var(--rubise-border);
    }
    .user-info { flex: 1; min-width: 0; }
    .user-name { font: var(--rubise-font-label); color: var(--rubise-text); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .user-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .user-meta-line { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 4px; }

    /* ── Badges / pills (tinted, theme-safe) ──────────────────── */
    .badge, .status-badge, .pill {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 2px 9px; border-radius: var(--rubise-radius-pill);
      font: var(--rubise-font-eyebrow); letter-spacing: .04em; text-transform: uppercase; line-height: 18px;
      border: 1px solid var(--rubise-border); color: var(--rubise-text-2); background: var(--rubise-neutral-tint);
      white-space: nowrap;
    }
    .badge-admin, .status-badge.role { color: var(--rubise-accent-text); background: var(--rubise-accent-tint); border-color: transparent; }
    .badge-user { color: var(--rubise-info-text); background: var(--rubise-info-tint); border-color: transparent; }
    .badge-guest { color: var(--rubise-text-2); }
    .badge-disabled { opacity: .55; }
    .badge-temp-active, .status-badge.active, .pill-enabled { color: var(--rubise-success-text); background: var(--rubise-success-tint); border-color: transparent; }
    .badge-temp-scheduled, .status-badge.scheduled { color: var(--rubise-info-text); background: var(--rubise-info-tint); border-color: transparent; }
    .badge-temp-expired, .status-badge.expired, .pill-disabled { color: var(--rubise-warning-text); background: var(--rubise-warning-tint); border-color: transparent; }
    .badge-temp-unlimited { background: transparent; }
    .status-badge.disabled { color: var(--rubise-text-3); background: var(--rubise-surface-inset); border-color: transparent; }
    .status-badge.absent { color: var(--rubise-warning-text); background: var(--rubise-warning-tint); border-color: transparent; }
    .absence-effects { margin: 0 0 8px; padding-left: 20px; }
    .absence-effects li { margin: 4px 0; }
    .absence-choice { display: flex; align-items: center; gap: 8px; margin: 6px 0; }
    .status-badge.pending { color: var(--rubise-accent-text); border-color: transparent; background: transparent; padding: 0 4px; }
    .dirty-chip { font: var(--rubise-font-meta); font-weight: 600; color: var(--rubise-warning-text); }

    /* ── Toolbars & summaries ─────────────────────────────────── */
    .add-row { display: flex; justify-content: flex-end; gap: var(--rubise-space-2); flex-wrap: wrap; padding: var(--rubise-space-2) var(--rubise-space-5) var(--rubise-space-5); }
    .filter-row { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; padding: var(--rubise-space-2) var(--rubise-space-5) var(--rubise-space-3); border-top: 1px solid var(--rubise-border); }
    .filter-row rubise-button[active] { background: var(--rubise-accent-tint); border-radius: var(--rubise-radius-pill); }
    .users-surface { display: grid; gap: var(--rubise-space-4); margin-bottom: var(--rubise-space-4); min-width: 0; }
    .summary-strip {
      display: grid; grid-template-columns: repeat(6, minmax(0, 1fr));
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg); overflow: hidden;
      background: var(--rubise-surface); box-shadow: var(--rubise-shadow-sm);
    }
    .credential-summary { grid-template-columns: repeat(7, minmax(0, 1fr)); }
    .summary-item { padding: var(--rubise-space-3) var(--rubise-space-4); border-right: 1px solid var(--rubise-border); min-width: 0; }
    .summary-item:last-child { border-right: 0; }
    .summary-value { display: block; font-size: 22px; font-weight: 700; line-height: 1.1; color: var(--rubise-text); font-variant-numeric: tabular-nums; }
    .summary-label { display: block; margin-top: 3px; font: var(--rubise-font-eyebrow); letter-spacing: .05em; text-transform: uppercase; color: var(--rubise-text-2); }
    .user-tools {
      display: grid; grid-template-columns: minmax(0, 1fr) minmax(220px, 320px); gap: var(--rubise-space-3);
      align-items: center; padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg); background: var(--rubise-surface);
    }
    .filter-chips { display: flex; flex-wrap: wrap; gap: var(--rubise-space-2); }
    .filter-chip {
      appearance: none; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill);
      background: var(--rubise-surface-2); color: var(--rubise-text-2);
      font: var(--rubise-font-label); padding: 6px 12px; cursor: pointer; transition: var(--rubise-transition);
    }
    .filter-chip:hover { background: var(--rubise-surface-hover); color: var(--rubise-text); }
    .filter-chip[aria-pressed="true"] { border-color: transparent; background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .filter-chip:focus-visible, .expand-button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }

    /* ── Inner navigation (segmented) ─────────────────────────── */
    .inner-navigation {
      display: inline-flex; gap: 4px; padding: 4px; border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-md); background: var(--rubise-surface-inset); width: fit-content;
    }
    .inner-navigation button {
      appearance: none; border: 0; border-radius: var(--rubise-radius-sm); padding: 8px 16px; cursor: pointer;
      background: transparent; color: var(--rubise-text-2); font: var(--rubise-font-label); transition: var(--rubise-transition);
    }
    .inner-navigation button:hover { color: var(--rubise-text); }
    .inner-navigation button[aria-selected="true"] { background: var(--rubise-surface); color: var(--rubise-accent-text); box-shadow: var(--rubise-shadow-sm); }
    .credential-manager-navigation { width: 100%; flex-wrap: wrap; margin: 0; box-sizing: border-box; }
    .credential-manager-navigation button { flex: 1 1 150px; }

    /* ── User cards ───────────────────────────────────────────── */
    .user-card { margin: 0; overflow: hidden; border-left: 3px solid transparent; }
    .user-card.status-scheduled { border-left-color: var(--rubise-info); }
    .user-card.status-expired { border-left-color: var(--rubise-warning); }
    .user-card.status-disabled { border-left-color: var(--rubise-border-strong); opacity: .86; }
    .modern-user-head {
      display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--rubise-space-4);
      align-items: center; padding: var(--rubise-space-4) var(--rubise-space-5);
    }
    .user-symbol {
      width: 44px; height: 44px; border-radius: var(--rubise-radius-md); display: grid; place-items: center;
      color: var(--rubise-accent-text); background: var(--rubise-accent-tint);
    }
    .user-symbol ha-icon { --mdc-icon-size: 24px; }
    .user-heading { min-width: 0; }
    .user-title-line { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; }
    .user-title-line h2 { margin: 0; font: var(--rubise-font-card-title); font-size: 16px; color: var(--rubise-text); overflow-wrap: anywhere; }
    .user-summary { margin-top: 4px; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .expand-button {
      width: 36px; height: 36px; border: 0; border-radius: 50%; background: transparent;
      color: var(--rubise-text-2); cursor: pointer; display: grid; place-items: center; transition: var(--rubise-transition);
    }
    .expand-button:hover { background: var(--rubise-surface-hover); color: var(--rubise-text); }
    .expanded-user { border-top: 1px solid var(--rubise-border); padding: var(--rubise-space-4) var(--rubise-space-5) var(--rubise-space-5); display: grid; gap: var(--rubise-space-4); background: var(--rubise-surface-2); }
    .user-detail-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-3); }
    .detail-section { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-4); min-width: 0; background: var(--rubise-surface); }
    .detail-section h3 { margin: 0 0 var(--rubise-space-3); font: var(--rubise-font-eyebrow); letter-spacing: .06em; text-transform: uppercase; color: var(--rubise-text-2); }
    .detail-list { display: grid; grid-template-columns: minmax(120px, .7fr) minmax(0, 1.3fr); gap: 6px var(--rubise-space-3); margin: 0; font: var(--rubise-font-body); }
    .detail-list dt { color: var(--rubise-text-2); }
    .detail-list dd { margin: 0; font-weight: 500; color: var(--rubise-text); overflow-wrap: anywhere; }
    .detail-actions { display: flex; justify-content: flex-end; gap: var(--rubise-space-2); margin-top: var(--rubise-space-3); flex-wrap: wrap; }
    .empty-users, .credential-empty-state {
      padding: 28px 24px; text-align: center; border: 1px dashed var(--rubise-border-strong);
      border-radius: var(--rubise-radius-lg); color: var(--rubise-text-2); font: var(--rubise-font-body);
    }
    .credential-empty-state strong { color: var(--rubise-text); }
    .muted { color: var(--rubise-text-2); font: var(--rubise-font-body); }
    .warning-text { color: var(--rubise-warning-text); overflow-wrap: anywhere; }
    .remove-btn { --mdc-theme-primary: var(--rubise-danger); }

    /* ── Form rows (lockout) ──────────────────────────────────── */
    .field-row {
      display: flex; align-items: center; justify-content: space-between;
      padding: var(--rubise-space-3) var(--rubise-space-5); border-top: 1px solid var(--rubise-border); gap: var(--rubise-space-3);
    }
    .field-row > div:first-child { min-width: 0; }
    .role-field { display: grid; gap: 4px; }
    .field-label { font: var(--rubise-font-label); color: var(--rubise-text); flex: 1; }
    .field-desc { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; }
    .number-control { display: inline-flex; align-items: center; justify-content: flex-end; gap: var(--rubise-space-2); flex: 0 0 auto; min-width: 150px; }
    .number-control input {
      width: 96px; box-sizing: border-box; min-height: 40px;
      background: var(--rubise-surface-inset); color: var(--rubise-text);
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm);
      padding: 8px 10px; font: inherit; text-align: right; transition: var(--rubise-transition);
    }
    .number-control input:focus { outline: none; border-color: var(--rubise-accent); box-shadow: var(--rubise-focus-ring); }
    .number-unit { min-width: 42px; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .lockout-save-row { display: flex; justify-content: flex-end; align-items: center; gap: var(--rubise-space-2); padding: var(--rubise-space-2) var(--rubise-space-5) var(--rubise-space-5); }

    /* ── Dialog forms ─────────────────────────────────────────── */
    .dialog-form { display: flex; flex-direction: column; gap: var(--rubise-space-4); padding: 0; min-width: 0; }
    ha-alert { margin: 4px 0; display: block; }
    .actions { display: flex; gap: var(--rubise-space-2); }
    .dialog-actions {
      display: flex; justify-content: flex-end; gap: var(--rubise-space-2);
      padding: var(--rubise-space-4) 0 0; border-top: 1px solid var(--rubise-border); margin-top: 4px;
    }
    .ha-input {
      box-sizing: border-box; width: 100%; min-width: 0; min-height: 44px;
      padding: 0 14px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset); color: var(--rubise-text); font: inherit; transition: var(--rubise-transition);
    }
    .ha-input:focus { outline: none; border-color: var(--rubise-accent); box-shadow: var(--rubise-focus-ring); }
    .temporary-access-section {
      display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-4);
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2);
    }
    .temporary-access-heading { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3); }
    .temporary-access-title { font: var(--rubise-font-label); color: var(--rubise-text); }
    .temporary-access-help, .temporary-access-meta { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .temporary-access-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--rubise-space-3); }
    .temporary-quick-row { display: flex; flex-wrap: wrap; gap: var(--rubise-space-2); margin-top: 6px; }
    .temporary-quick-row rubise-button { --mdc-button-horizontal-padding: 10px; }
    .removal-impact { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--rubise-space-2); }
    .impact-item { padding: var(--rubise-space-3); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); text-align: center; background: var(--rubise-surface-2); font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .impact-item strong { display: block; font-size: 18px; color: var(--rubise-text); }

    /* ── SOS shortcut / sources (legacy) ──────────────────────── */
    .source-row { display: flex; align-items: center; gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-5); border-top: 1px solid var(--rubise-border); flex-wrap: wrap; }
    .source-info { flex: 1; min-width: 160px; }
    .source-name { font: var(--rubise-font-label); color: var(--rubise-text); }
    .source-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .sos-status { padding: var(--rubise-space-3) var(--rubise-space-5); font: var(--rubise-font-body); border-top: 1px solid var(--rubise-border); color: var(--rubise-text-2); }
    .stack { display: flex; flex-direction: column; gap: var(--rubise-space-3); padding: 0 var(--rubise-space-5) var(--rubise-space-5); }

    /* ── Credential panels (per-user) ─────────────────────────── */
    .credential-panel { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow: hidden; background: var(--rubise-surface-2); }
    .credential-header { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4); border-bottom: 1px solid var(--rubise-border); }
    .credential-title { font: var(--rubise-font-label); color: var(--rubise-text); }
    .credential-subtitle { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; }
    .credential-actions { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; justify-content: flex-end; }
    .credential-groups { display: grid; grid-template-columns: 1fr; gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4); }
    .credential-group { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow: hidden; background: var(--rubise-surface); }
    .credential-group-head { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-2); padding: 10px 12px; border-bottom: 1px solid var(--rubise-border); font: var(--rubise-font-label); color: var(--rubise-text); }
    .credential-count { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .credential-item { display: flex; gap: var(--rubise-space-3); align-items: flex-start; padding: var(--rubise-space-3); border-top: 1px solid var(--rubise-border); }
    .credential-item:first-child { border-top: none; }
    .credential-main { flex: 1; min-width: 0; }
    .credential-name { font: var(--rubise-font-label); color: var(--rubise-text); display: flex; align-items: center; flex-wrap: wrap; gap: 6px; }
    .credential-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 4px; }
    .credential-buttons { display: flex; gap: var(--rubise-space-2); flex-wrap: wrap; justify-content: flex-end; }
    .enrollment-card { padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4); }
    .enrollment-meta { font: var(--rubise-font-body); color: var(--rubise-text-2); margin-top: 6px; }
    .credential-empty { padding: var(--rubise-space-4); color: var(--rubise-text-2); font: var(--rubise-font-body); }

    /* ── Credential manager workspace ─────────────────────────── */
    .credential-workspace { display: grid; gap: var(--rubise-space-4); margin-bottom: var(--rubise-space-4); min-width: 0; }
    .credential-toolbar {
      display: grid; grid-template-columns: minmax(0, 1fr) minmax(180px, 260px) minmax(180px, 260px);
      gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg); background: var(--rubise-surface);
    }
    .credential-toolbar .switch-row { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-2); font: var(--rubise-font-label); color: var(--rubise-text); }
    .credential-list { display: grid; gap: var(--rubise-space-3); }
    .canonical-credential { margin: 0; overflow: hidden; border-left: 3px solid transparent; }
    .canonical-credential.needs_attention { border-left-color: var(--rubise-warning); }
    .canonical-credential.disabled, .canonical-credential.revoked, .canonical-credential.expired { opacity: .82; }
    .canonical-head { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--rubise-space-3); padding: var(--rubise-space-4); }
    .credential-symbol {
      width: 40px; height: 40px; display: grid; place-items: center; border-radius: var(--rubise-radius-md);
      color: var(--rubise-accent-text); background: var(--rubise-accent-tint);
    }
    .canonical-details { border-top: 1px solid var(--rubise-border); padding: var(--rubise-space-4); display: grid; gap: var(--rubise-space-3); background: var(--rubise-surface-2); }
    .binding-list, .alias-list { display: grid; gap: var(--rubise-space-2); }
    .binding-row, .alias-row {
      display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3);
      padding: 10px 12px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); background: var(--rubise-surface);
    }
    .binding-copy { min-width: 0; overflow-wrap: anywhere; }
    .credential-test-result {
      padding: 10px 12px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset); color: var(--rubise-text-2); font: var(--rubise-font-body);
    }
    .credential-test-result.ready { border-color: transparent; background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .credential-test-result.needs_attention { border-color: transparent; background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .credential-scan-test, .credential-scan-results { display: grid; gap: var(--rubise-space-3); min-width: 0; }
    .credential-scan-test label, .credential-policy-check label { display: grid; gap: var(--rubise-space-1); min-width: 0; }
    .credential-scan-test .ha-select, .credential-policy-check .ha-select { width: 100%; min-width: 0; }
    .credential-scan-results { margin: 0; padding: 0; list-style: none; }
    .credential-scan-results li { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--rubise-space-3); overflow-wrap: anywhere; }
    .credential-scan-results .muted { display: block; }
    .credential-test-result.refused { border-color: transparent; background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .credential-policy-check summary { cursor: pointer; padding: 10px 0; font: var(--rubise-font-label); color: var(--rubise-text); }
    .credential-policy-check > div { display: grid; gap: var(--rubise-space-3); }
    .credential-user-group { margin: 0; overflow: hidden; }
    .credential-user-head, .reader-compact-head {
      display: grid; grid-template-columns: auto minmax(0, 1fr) minmax(210px, auto); align-items: center;
      gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4);
    }
    .credential-user-body { display: grid; gap: 10px; padding: 0 var(--rubise-space-3) var(--rubise-space-3); border-top: 1px solid var(--rubise-border); background: var(--rubise-surface-2); }
    .credential-user-body .canonical-credential:first-child { margin-top: var(--rubise-space-3); }

    /* ── Credential action buttons ────────────────────────────── */
    .credential-action {
      appearance: none; box-sizing: border-box; min-height: 40px; max-width: 100%;
      display: inline-flex; align-items: center; justify-content: center; gap: 8px;
      padding: 0 14px; border: 1px solid var(--rubise-border-strong); border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface); color: var(--rubise-text);
      font: var(--rubise-font-label); line-height: 1.2; white-space: nowrap; cursor: pointer;
      transition: var(--rubise-transition);
    }
    .credential-action ha-icon { --mdc-icon-size: 18px; flex: 0 0 auto; }
    .credential-action:hover:not(:disabled) { border-color: var(--rubise-accent); background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .credential-action:active:not(:disabled) { transform: translateY(1px); }
    .credential-action:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .credential-action:disabled { cursor: not-allowed; opacity: .5; }
    .credential-action.primary { border-color: transparent; background: var(--rubise-accent); color: var(--rubise-on-accent); box-shadow: var(--rubise-shadow-sm); }
    .credential-action.primary:hover:not(:disabled) { background: color-mix(in srgb, var(--rubise-accent) 88%, var(--rubise-text)); color: var(--rubise-on-accent); }
    .credential-action.tonal { border-color: transparent; background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .credential-action.tonal:hover:not(:disabled) { background: var(--rubise-accent-tint-strong); }
    .credential-action.warning { border-color: transparent; background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .credential-action.danger, .credential-action.destructive { border-color: transparent; background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .credential-action.warning:hover:not(:disabled) { background: color-mix(in srgb, var(--rubise-warning) 22%, transparent); color: var(--rubise-warning-text); border-color: transparent; }
    .credential-action.danger:hover:not(:disabled), .credential-action.destructive:hover:not(:disabled) { background: color-mix(in srgb, var(--rubise-danger) 22%, transparent); color: var(--rubise-danger-text); border-color: transparent; }
    .credential-action-icon-only { width: 40px; padding: 0; border-radius: 50%; }
    .credential-action.compact { min-height: 36px; padding-inline: 11px; font-size: 12.5px; }
    .credential-action.icon-only { width: 40px; min-width: 40px; padding: 0; }
    .credential-action .spin { animation: credential-spin .85s linear infinite; }
    @keyframes credential-spin { to { transform: rotate(360deg); } }
    .credential-menu-wrap { position: relative; display: inline-flex; }
    .credential-action-menu {
      position: absolute; z-index: 12; top: calc(100% + 6px); right: 0;
      box-sizing: border-box; min-width: 220px; max-width: min(320px, calc(100vw - 32px));
      display: grid; gap: 4px; padding: 6px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface); box-shadow: var(--rubise-shadow-md);
    }
    .credential-action-menu .credential-action { width: 100%; justify-content: flex-start; box-shadow: none; border-color: transparent; }
    .credential-row-feedback { grid-column: 1 / -1; margin-top: 6px; font: var(--rubise-font-meta); }
    .credential-live-region { position: fixed; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    .reader-card-actions { min-width: 0; }

    /* ── Enrollment wizard ────────────────────────────────────── */
    .credential-wizard { width: min(760px, calc(100vw - 64px)); max-width: 100%; max-height: calc(100dvh - 160px); overflow: hidden; }
    .credential-wizard-shell { display: grid; grid-template-rows: auto minmax(0, 1fr) auto; max-height: calc(100dvh - 160px); min-height: min(480px, calc(100dvh - 160px)); }
    .credential-wizard-steps { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--rubise-space-2); padding: 4px 0 var(--rubise-space-4); }
    .credential-wizard-step { min-width: 0; display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: 8px; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .credential-wizard-step-index { width: 26px; height: 26px; display: grid; place-items: center; border: 1px solid var(--rubise-border-strong); border-radius: 50%; font-weight: 700; font-size: 12px; }
    .credential-wizard-step.current { color: var(--rubise-accent-text); font-weight: 700; }
    .credential-wizard-step.current .credential-wizard-step-index, .credential-wizard-step.complete .credential-wizard-step-index { border-color: transparent; background: var(--rubise-accent); color: var(--rubise-on-accent); }
    .credential-wizard-body { overflow: auto; padding: 2px 2px 18px; display: grid; align-content: start; gap: var(--rubise-space-3); }
    .credential-wizard-footer { position: sticky; bottom: 0; display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; padding-top: var(--rubise-space-3); border-top: 1px solid var(--rubise-border); background: var(--rubise-surface); }
    .credential-type-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .tag-purpose { grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); }
    .tag-purpose .credential-type-choice { padding-block: var(--rubise-space-3); }
    .tag-group-note { padding-top: var(--rubise-space-3); }
    .tag-label { display: grid; justify-items: center; gap: var(--rubise-space-2); padding: var(--rubise-space-3); border-radius: var(--rubise-radius-md); background: #fff; color: #000; }
    .tag-label .tag-code { display: block; width: 100%; max-width: 260px; }
    .tag-label strong { overflow-wrap: anywhere; text-align: center; }
    .credential-type-choice { min-height: 106px; white-space: normal; flex-direction: column; text-align: center; }
    .credential-type-choice .credential-action-copy { display: grid; gap: 2px; }
    .credential-type-choice small { font: var(--rubise-font-body); }
    .credential-type-choice[aria-pressed="true"] { border-color: var(--rubise-accent); background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }

    /* ── Readers / policies ───────────────────────────────────── */
    .reader-source-group { display: grid; gap: 10px; }
    .reader-source-title { margin: 8px 2px 0; color: var(--rubise-text-2); font: var(--rubise-font-eyebrow); letter-spacing: .06em; text-transform: uppercase; }
    .reader-compact { margin: 0; overflow: hidden; }
    .fingerprint-protection-card {
      display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 10px var(--rubise-space-3);
      align-items: center; padding: var(--rubise-space-3) var(--rubise-space-4); border-top: 1px solid var(--rubise-border);
      background: var(--rubise-surface-2);
    }
    .fingerprint-protection-card .card-actions { grid-column: 1 / -1; justify-content: flex-start; }
    .fingerprint-protection-card .card-actions > * { min-width: 148px; }
    .fingerprint-protection-card .reader-readiness-facts { grid-column: 1 / -1; width: 100%; }
    .fingerprint-operation-status { grid-column: 1 / -1; margin-top: 2px; }
    .reader-policy-details { border-top: 1px solid var(--rubise-border); padding: 0; }
    .reader-policy-details > summary {
      list-style: none; display: flex; align-items: center; gap: 9px; min-height: 46px;
      padding: 0 var(--rubise-space-4); color: var(--rubise-text); font: var(--rubise-font-label); cursor: pointer;
      transition: var(--rubise-transition);
    }
    .reader-policy-details > summary::-webkit-details-marker { display: none; }
    .reader-policy-details > summary::before { content: "▸"; color: var(--rubise-accent-text); transition: transform 140ms ease; }
    .reader-policy-details[open] > summary::before { transform: rotate(90deg); }
    .reader-policy-details > summary:hover { background: var(--rubise-surface-hover); }
    .reader-policy-details > summary:focus-visible { outline: none; box-shadow: inset var(--rubise-focus-ring); }
    .reader-policy-details > .policy-grid { padding: 0 var(--rubise-space-4) var(--rubise-space-4); }
    .manager-section { margin: 0 0 var(--rubise-space-4); overflow: hidden; }
    .manager-section-body { display: grid; gap: var(--rubise-space-4); padding: var(--rubise-space-4); }
    .reader-policy-head { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3); padding: var(--rubise-space-4); border-bottom: 1px solid var(--rubise-border); }
    .policy-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--rubise-space-3); }
    .policy-grid label { display: grid; align-content: start; gap: 6px; min-width: 0; }
    .policy-grid label > span { color: var(--rubise-text-2); font: var(--rubise-font-meta); font-weight: 600; }
    .policy-wide { grid-column: 1 / -1; }
    .behavior-choice-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: var(--rubise-space-2); grid-column: 1 / -1; }
    .behavior-choice {
      display: grid; gap: 4px; min-width: 0; padding: var(--rubise-space-3); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface); color: var(--rubise-text); text-align: left; cursor: pointer; font: inherit; transition: var(--rubise-transition);
    }
    .behavior-choice:hover { border-color: var(--rubise-border-strong); }
    .behavior-choice[aria-pressed="true"] { border-color: var(--rubise-accent); background: var(--rubise-accent-tint); }
    .behavior-choice .credential-action-copy { display: grid; gap: 4px; min-width: 0; }
    .behavior-choice .credential-action-copy strong { color: var(--rubise-text); font: var(--rubise-font-label); }
    .behavior-choice .credential-action-copy small { color: var(--rubise-text-2); font: var(--rubise-font-meta); white-space: normal; }
    .scope-help { grid-column: 1 / -1; padding: 10px 12px; border-radius: var(--rubise-radius-sm); background: var(--rubise-surface-inset); color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .surface-picker { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--rubise-space-2); grid-column: 1 / -1; }
    .surface-option { display: flex; align-items: flex-start; gap: 9px; padding: 10px 12px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); cursor: pointer; background: var(--rubise-surface); }
    .surface-option input { margin-top: 3px; accent-color: var(--rubise-accent); }
    .surface-option strong, .surface-option small { display: block; overflow-wrap: anywhere; }
    .surface-option strong { font: var(--rubise-font-label); color: var(--rubise-text); }
    .surface-option small { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .credential-default-list { display: grid; gap: var(--rubise-space-2); }
    .credential-default-card { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center; padding: 12px 14px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface); }
    .override-card { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow: hidden; background: var(--rubise-surface); }
    .override-card summary { cursor: pointer; padding: 14px 16px; font: var(--rubise-font-label); color: var(--rubise-text); }
    .override-body { display: grid; gap: var(--rubise-space-3); padding: 0 var(--rubise-space-4) var(--rubise-space-4); border-top: 1px solid var(--rubise-border); }
    .reader-discovery-list { display: grid; gap: var(--rubise-space-2); }
    .reader-discovery-row { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center; padding: 14px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); }
    .reader-discovery-actions { display: flex; align-items: center; justify-content: flex-end; gap: var(--rubise-space-2); flex-wrap: wrap; }
    .reader-discovery-meta { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin-top: 5px; }
    .reader-readiness-card { display: grid; gap: var(--rubise-space-3); min-width: 0; padding: 14px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); }
    .reader-readiness-head { display: flex; justify-content: space-between; align-items: flex-start; gap: var(--rubise-space-3); flex-wrap: wrap; }
    .reader-readiness-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: var(--rubise-space-2); }
    .reader-readiness-fact { min-width: 0; padding: 9px 10px; border-radius: var(--rubise-radius-sm); background: var(--rubise-surface); border: 1px solid var(--rubise-border); }
    .reader-readiness-fact small, .reader-readiness-fact strong { display: block; overflow-wrap: anywhere; }
    .reader-readiness-fact small { color: var(--rubise-text-2); font: var(--rubise-font-meta); margin-bottom: 3px; }
    .reader-readiness-fact strong { font: var(--rubise-font-label); color: var(--rubise-text); }
    .binding-create-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto; gap: 10px; align-items: center; }
    .binding-list { display: grid; gap: 10px; }
    .binding-policy-row, .binding-policy-card {
      display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: start; padding: 14px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface);
    }
    .binding-policy-card > .policy-grid, .binding-policy-card > .policy-wide { grid-column: 1 / -1; width: 100%; }

    /* ── Utility dialogs ──────────────────────────────────────── */
    .utility-dialog { box-sizing: border-box; width: min(880px, calc(100vw - 96px)); max-width: 100%; min-width: 0; overflow-x: hidden; }
    .fingerprint-protection-dialog { width: min(680px, calc(100vw - 96px)); }
    .fingerprint-dialog-device {
      display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--rubise-space-3); align-items: center; min-width: 0; padding: var(--rubise-space-4);
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2);
    }
    .fingerprint-dialog-device-icon { width: 40px; height: 40px; display: grid; place-items: center; border-radius: var(--rubise-radius-md); color: var(--rubise-accent-text); background: var(--rubise-accent-tint); }
    .fingerprint-dialog-device-icon ha-icon { --mdc-icon-size: 22px; }
    .fingerprint-dialog-device-copy { min-width: 0; overflow-wrap: anywhere; }
    .fingerprint-dialog-device-copy strong { display: block; font: var(--rubise-font-label); color: var(--rubise-text); }
    .fingerprint-dialog-device-copy .muted { margin-top: 4px; }
    .fingerprint-dialog-actions { display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap; }
    .activity-filters { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .activity-filters > * { box-sizing: border-box; width: 100%; min-width: 0; }
    .activity-list { display: grid; gap: var(--rubise-space-2); min-width: 0; }
    .activity-entry { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center; min-width: 0; padding: 12px 14px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface); }
    .activity-entry-copy { min-width: 0; overflow-wrap: anywhere; word-break: break-word; font: var(--rubise-font-body); color: var(--rubise-text); }
    .activity-entry-meta { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .activity-pagination { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: var(--rubise-space-3); text-align: center; min-width: 0; color: var(--rubise-text-2); font: var(--rubise-font-meta); }

    /* ── Help tab ─────────────────────────────────────────────── */
    .help-toc { display: flex; flex-wrap: wrap; gap: var(--rubise-space-2); margin-bottom: 18px; }
    .help-toc a { color: var(--rubise-accent-text); background: var(--rubise-accent-tint); border-radius: var(--rubise-radius-pill); padding: 6px 12px; text-decoration: none; font: var(--rubise-font-label); }
    .process-flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--rubise-space-2); margin: var(--rubise-space-3) 0; }
    .process-step { padding: var(--rubise-space-3); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); font: var(--rubise-font-body); color: var(--rubise-text-2); }
    .credential-help { display: grid; gap: 18px; min-width: 0; }
    .credential-help-hero {
      display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 18px; align-items: center;
      padding: 22px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg);
      background: radial-gradient(circle at 0% 0%, var(--rubise-accent-tint), transparent 60%), var(--rubise-surface);
    }
    .credential-help-hero-icon { width: 56px; height: 56px; display: grid; place-items: center; border-radius: var(--rubise-radius-md); color: var(--rubise-accent-text); background: var(--rubise-accent-tint); }
    .credential-help-hero-icon ha-icon { --mdc-icon-size: 30px; }
    .credential-help-hero h2 { margin: 0 0 6px; font: var(--rubise-font-page-title); color: var(--rubise-text); }
    .credential-help-hero p { margin: 0; color: var(--rubise-text-2); font: var(--rubise-font-body); }
    .credential-help-snapshot { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: var(--rubise-space-2); }
    .credential-help-stat { padding: 11px 12px; border-radius: var(--rubise-radius-md); background: var(--rubise-surface); border: 1px solid var(--rubise-border); }
    .credential-help-stat strong { display: block; color: var(--rubise-text); font-size: 20px; font-weight: 700; }
    .credential-help-stat span { color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .credential-help-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--rubise-space-3); }
    .credential-help-action, .credential-help-policy, .credential-help-security-card {
      min-width: 0; padding: var(--rubise-space-4); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface);
    }
    .credential-help-action { display: grid; grid-template-rows: auto auto minmax(42px, auto) auto; gap: 9px; }
    .credential-help-card-icon { width: 38px; height: 38px; display: grid; place-items: center; border-radius: var(--rubise-radius-md); color: var(--rubise-accent-text); background: var(--rubise-accent-tint); }
    .credential-help-action h3, .credential-help-policy h3, .credential-help-security-card h3 { margin: 0; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .credential-help-action p, .credential-help-policy p, .credential-help-security-card p { margin: 0; color: var(--rubise-text-2); font: var(--rubise-font-meta); overflow-wrap: anywhere; }
    .credential-help-action .credential-action { justify-self: start; }
    .credential-help-section { display: grid; gap: var(--rubise-space-3); padding: 18px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-lg); background: var(--rubise-surface); min-width: 0; }
    .credential-help-section-head { display: flex; align-items: flex-start; gap: var(--rubise-space-3); }
    .credential-help-section-head h2 { margin: 0; font: var(--rubise-font-card-title); font-size: 17px; color: var(--rubise-text); }
    .credential-help-section-head p { margin: 4px 0 0; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .credential-help-flow { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0; }
    .credential-help-flow .process-step { min-height: 92px; padding: var(--rubise-space-4); border-radius: 0; }
    .credential-help-flow .process-step:first-child { border-radius: var(--rubise-radius-md) 0 0 var(--rubise-radius-md); }
    .credential-help-flow .process-step:last-child { border-radius: 0 var(--rubise-radius-md) var(--rubise-radius-md) 0; }
    .credential-help-flow .process-step + .process-step { border-left: 0; }
    .credential-help-flow strong { display: flex; align-items: center; gap: 8px; margin-bottom: 7px; color: var(--rubise-text); }
    .credential-help-flow .step-number { display: inline-grid; place-items: center; width: 24px; height: 24px; flex: 0 0 24px; border-radius: 50%; background: var(--rubise-accent); color: var(--rubise-on-accent); font-size: 12px; font-weight: 700; }
    .credential-help-policy { display: grid; gap: 9px; border-top: 3px solid var(--rubise-border-strong); }
    .credential-help-policy.identify { border-top-color: var(--rubise-info); }
    .credential-help-policy.authenticate { border-top-color: var(--rubise-warning); }
    .credential-help-policy.direct { border-top-color: var(--rubise-danger); }
    .credential-help-policy .status-badge { justify-self: start; }
    .credential-help-security { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
    .credential-help-security-card { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: var(--rubise-space-3); align-items: start; }
    .credential-help-security-card .credential-help-card-icon { grid-row: 1 / span 2; }
    .credential-help-security-card.warning { border-color: color-mix(in srgb, var(--rubise-warning) 45%, var(--rubise-border)); }
    .credential-help-security-card.warning .credential-help-card-icon { color: var(--rubise-warning-text); background: var(--rubise-warning-tint); }
    .credential-help-details { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow: hidden; background: var(--rubise-surface-2); }
    .credential-help-details summary { cursor: pointer; padding: 14px 16px; font: var(--rubise-font-label); color: var(--rubise-text); }
    .credential-help-details > div { padding: 0 16px 16px; color: var(--rubise-text-2); font: var(--rubise-font-body); }
    .credential-help-details p { margin: 0 0 12px; }
    .credential-help-details .card-actions { justify-content: flex-start; }

    /* ── Responsive ───────────────────────────────────────────── */
    @media (max-width: 900px) {
      .summary-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); }
      .summary-item:nth-child(3) { border-right: 0; }
      .credential-summary { grid-template-columns: repeat(4, minmax(0, 1fr)); }
      .credential-summary .summary-item:nth-child(3) { border-right: 1px solid var(--rubise-border); }
      .credential-summary .summary-item:nth-child(4) { border-right: 0; }
      .user-tools { grid-template-columns: 1fr; }
      .credential-toolbar { grid-template-columns: 1fr 1fr; }
      .credential-toolbar rubise-textfield { grid-column: 1 / -1; }
      .binding-create-row, .binding-policy-row, .binding-policy-card { grid-template-columns: 1fr; align-items: stretch; }
      .binding-policy-card > .policy-grid, .binding-policy-card > .policy-wide { grid-column: 1; }
    }
    @media (max-width: 760px) {
      .summary-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .summary-item { border-right: 1px solid var(--rubise-border); }
      .summary-item:nth-child(even) { border-right: 0; }
      .credential-summary .summary-item:nth-child(odd) { border-right: 1px solid var(--rubise-border); }
      .credential-summary .summary-item:nth-child(even), .credential-summary .summary-item:last-child { border-right: 0; }
      .modern-user-head { grid-template-columns: auto minmax(0, 1fr); align-items: start; padding: var(--rubise-space-4); }
      .card-actions { grid-column: 1 / -1; justify-content: flex-start; }
      .user-detail-grid { grid-template-columns: 1fr; }
      .expanded-user { padding: var(--rubise-space-4); }
      .credential-header { align-items: flex-start; flex-direction: column; }
      .credential-actions { justify-content: flex-start; }
      .canonical-head { grid-template-columns: auto minmax(0, 1fr); }
      .canonical-head .card-actions { grid-column: 1 / -1; }
      .credential-wizard { width: calc(100vw - 32px); }
      .credential-wizard-steps { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .credential-type-grid { grid-template-columns: 1fr; }
      .credential-action-menu { position: static; width: 100%; max-width: none; margin-top: 6px; box-shadow: none; }
      .credential-menu-wrap { width: 100%; display: grid; }
    }
    @media (max-width: 700px) {
      .activity-filters, .process-flow, .credential-help-grid, .credential-help-security, .credential-help-snapshot { grid-template-columns: 1fr; }
      .credential-help-hero { grid-template-columns: 1fr; }
      .credential-help-hero-icon { width: 48px; height: 48px; }
      .credential-help-flow { grid-template-columns: 1fr; }
      .credential-help-flow .process-step:first-child { border-radius: var(--rubise-radius-md) var(--rubise-radius-md) 0 0; }
      .credential-help-flow .process-step:last-child { border-radius: 0 0 var(--rubise-radius-md) var(--rubise-radius-md); }
      .credential-help-flow .process-step + .process-step { border-left: 1px solid var(--rubise-border); border-top: 0; }
      .fingerprint-protection-card { grid-template-columns: 1fr; }
      .credential-user-head, .reader-compact-head { grid-template-columns: auto minmax(0, 1fr); }
      .credential-user-head .card-actions, .reader-compact-head .card-actions { grid-column: 1 / -1; justify-content: flex-start; }
      .credential-user-head.tag-group { grid-template-columns: auto minmax(0, 1fr) auto; }
      .credential-user-head.tag-group .card-actions { grid-column: auto; }
      .reader-card-actions .credential-action { flex: 1 1 180px; }
    }
    @media (max-width: 640px) {
      .field-row { align-items: flex-start; flex-direction: column; }
      .field-row ha-switch { align-self: flex-end; }
      .number-control { width: 100%; justify-content: flex-start; }
      .number-control input { flex: 1 1 auto; width: auto; max-width: 180px; }
      .temporary-access-grid { grid-template-columns: 1fr; }
    }
    @media (max-width: 480px) {
      .header-actions rubise-button { flex: 1 1 auto; }
      .header-actions .credential-action { flex: 1 1 calc(50% - 8px); }
      .filter-chip { flex: 1 1 calc(50% - 8px); }
      .card-actions rubise-button { flex: 1 1 auto; }
      .card-actions .credential-action { flex: 1 1 auto; }
      .detail-list { grid-template-columns: 1fr; gap: 2px; }
      .detail-list dd { margin-bottom: 8px; }
      .removal-impact { grid-template-columns: 1fr; }
      .credential-toolbar { grid-template-columns: 1fr; }
      .credential-toolbar rubise-textfield { grid-column: auto; }
      .binding-row, .alias-row { align-items: flex-start; flex-direction: column; }
      .reader-policy-head { align-items: flex-start; }
      .utility-dialog { width: calc(100vw - 32px); }
      .activity-entry, .credential-default-card, .reader-discovery-row { grid-template-columns: 1fr; }
      .reader-discovery-actions { justify-content: stretch; }
      .reader-discovery-actions .credential-action { flex: 1 1 170px; }
      .activity-pagination { grid-template-columns: 1fr 1fr; }
      .activity-pagination span { grid-column: 1 / -1; grid-row: 1; }
      .credential-wizard-footer { display: grid; grid-template-columns: 1fr; }
      .credential-wizard-footer .credential-action { width: 100%; min-height: 46px; }
      .canonical-head .card-actions > .credential-action { flex: 1 1 calc(100% - 52px); }
    }

  `);

  constructor() {
    super();
    this._lockoutForm  = null;
    this._lockoutDirty = false;
    this._lockoutError = null;
    this._sosForm      = null;
    this._sosDirty     = false;
    this._sosError     = null;
    this._sosDialog    = null;
    this._sosSourceForm = {};
    this._credentialDialog = null;
    this._credentialForm = {};
    this._credentialBusy = false;
    this._credentialStatusBusy = false;
    this._credentialError = null;
    this._credentialNotice = null;
    this._credentialNoticeType = "success";
    this._credentialEnrollmentSnapshot = null;
    this._credentialCancelReturn = null;
    this._credentialProtectionBusyAction = null;
    this._credentialProtectionBusyReaderId = null;
    this._userFilter = "all";
    this._userSearch = "";
    this._expandedUsers = new Set();
    this._activeSection = "users";
    this.credentialManagerMode = false;
    this._credentialManagerTab = "credentials";
    this._credentialPolicyBusy = false;
    this._credentialReaderOperations = {};
    this._newCredentialBinding = { credential_id: "", reader_id: "" };
    this._expandedCredentialUsers = new Set([ACTION_TAGS]);
    this._homeAssistantTags = undefined;
    this._tagLabel = null;
    this._credentialUtilityDialog = null;
    this._credentialScanTest = null;
    this._credentialMenuKey = null;
    this._credentialMenuInvoker = null;
    this._credentialConfirmAction = null;
    this._credentialConfirmBusy = false;
    this._credentialConfirmError = null;
    this._credentialConfirmReturnUtility = null;
    this._credentialActivityRows = [];
    this._credentialActivityPage = 1;
    this._credentialActivityTotal = 0;
    this._credentialActivityPages = 1;
    this._credentialActivityBusy = false;
    this._credentialActivityFilters = {};
    this._credentialPolicyTest = { credential_id: "", reader_id: "", result: null, busy: false };
    this._haTagReaderCandidates = [];
    this._haTagReaderDiscoveryBusy = false;
    this._esphomeReaderCandidates = [];
    this._esphomeReaderDiscoveryBusy = false;
    this._credentialDiscoveryError = null;
    this._manualHaReaderDeviceId = "";
    this._credentialFilter = "all";
    this._credentialSearch = "";
    this._credentialUserFilter = "all";
    this._credentialReaderFilter = "all";
    this._credentialSourceFilter = "all";
    this._credentialAttentionOnly = false;
    this._credentialTestResults = {};
    this._expandedCredentials = new Set();
    this._credentialLifecycleGeneration = 0;
    this._credentialOperationSequence = 0;
    this._credentialOperationTokens = new Map();
    this._credentialDocumentPointerDown = event => {
      if (!this._credentialMenuKey) return;
      if (event.composedPath().some(node => node?.classList?.contains?.("credential-menu-wrap"))) return;
      this._closeCredentialMenu(false);
    };
  }

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener("pointerdown", this._credentialDocumentPointerDown, true);
  }

  _beginCredentialOperation(scope, dialog = null) {
    const token = {
      scope,
      dialog,
      generation: this._credentialLifecycleGeneration,
      sequence: ++this._credentialOperationSequence,
    };
    this._credentialOperationTokens.set(scope, token);
    return token;
  }

  _credentialOperationIsCurrent(token) {
    return Boolean(token)
      && token.generation === this._credentialLifecycleGeneration
      && this._credentialOperationTokens.get(token.scope) === token
      && (!token.dialog || this._credentialDialog === token.dialog);
  }

  _credentialOperationOwnsScope(token) {
    return Boolean(token)
      && token.generation === this._credentialLifecycleGeneration
      && this._credentialOperationTokens.get(token.scope) === token;
  }

  _finishCredentialOperation(token) {
    if (this._credentialOperationTokens.get(token?.scope) === token) {
      this._credentialOperationTokens.delete(token.scope);
    }
  }

  _closeCredentialUtilityDialog() {
    this._endCredentialScanTest();
    this._credentialOperationTokens.delete("credential-activity");
    this._credentialOperationTokens.delete("credential-activity-mutation");
    this._credentialOperationTokens.delete("credential-policy-test");
    this._credentialActivityBusy = false;
    this._credentialPolicyTest = {
      ...(this._credentialPolicyTest || {}),
      busy: false,
    };
    this._credentialUtilityDialog = null;
    this._credentialActivityFilters = {
      ...(this._credentialActivityFilters || {}),
      admin_pin: "",
    };
  }

  updated(changedProps) {
    // Alarm Panels that can scan for a registration, for the header button,
    // the enrollment wizard and Help.
    if (this.credentialManagerMode && this.hass && this._registrationPanels === undefined && !this._registrationPanelsLoading) {
      this._registrationPanelsLoading = true;
      void this._loadRegistrationPanels().finally(() => { this._registrationPanelsLoading = false; });
    }
    if (this.credentialManagerMode && this.hass && changedProps.has("config")) void this._loadHomeAssistantTags();
    if (changedProps.has("hass")) {
      const previousHass = changedProps.get("hass");
      if (previousHass && previousHass.connected !== false && this.hass?.connected === false) {
        this._credentialLifecycleGeneration += 1;
        this._credentialOperationTokens.clear();
        this._credentialBusy = false;
        this._credentialStatusBusy = false;
        this._credentialPolicyBusy = false;
        this._credentialActivityBusy = false;
        this._credentialConfirmBusy = false;
        this._haTagReaderDiscoveryBusy = false;
        this._esphomeReaderDiscoveryBusy = false;
        this._credentialReaderOperations = {};
        this._credentialProtectionBusyAction = null;
        this._credentialProtectionBusyReaderId = null;
        this._credentialForm = { ...(this._credentialForm || {}), admin_pin: "" };
        this._credentialActivityFilters = { ...(this._credentialActivityFilters || {}), admin_pin: "" };
        this._form = { ...(this._form || {}), admin_pin: "", new_pin: "", confirm_pin: "" };
      }
      if (previousHass?.connected === false && this.hass?.connected !== false) {
        this._requestReload();
        if (this.credentialManagerMode && this._credentialManagerTab === "readers") {
          void this._discoverEsphomeReaders();
          void this._discoverHaTagReaders(false);
        }
        if (this._credentialUtilityDialog === "activity") void this._loadCredentialActivity();
      }
    }
    if (changedProps.has("config") && this.config) {
      const pl = this.config.security?.pin_lockout ?? {};
      if (!this._lockoutDirty) {
        this._lockoutForm = { ...pl };
      }
      const sos = this.config.security?.sos ?? {};
      if (!this._sosDirty) {
        this._sosForm = {
          ...sos,
          notification_targets: {
            groups: [...(sos.notification_targets?.groups ?? [])],
            devices: [...(sos.notification_targets?.devices ?? [])],
          },
        };
      }
      if (this._credentialDialog?.mode === "enrollment_wizard" && this._credentialDialog?.step === 4) {
        this._applyEnrollmentSnapshot(
          this.config?.security_runtime?.credential_enrollment,
        );
      }
    }
  }

  // ─────────────────────────────────────────────────────────────
  // Helpers
  // ─────────────────────────────────────────────────────────────
  _dispatch(section, data, pin = null, options = {}) {
    const detail = { section, data, ...options };
    if (pin !== null) detail.pin = pin;
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true, detail,
    }));
  }

  _openAdd() {
    this._dialog  = { mode: "add" };
    this._form    = { name: "", admin_pin: "", new_pin: "", role: "user", allow_personal_device_registration: true, temporary_access: this._emptyTemporaryAccess(false) };
    this._error   = null;
    this._saving  = false;
  }

  _openTemporaryGuest() {
    this._dialog = { mode: "add", temporaryGuest: true };
    this._form = {
      name: "",
      admin_pin: "",
      new_pin: "",
      role: "guest",
      // Short-lived guests should not enroll phones unless an admin opts in.
      allow_personal_device_registration: false,
      temporary_access: this._emptyTemporaryAccess(true),
    };
    this._applyTemporaryQuick("4h");
    this._error = null;
    this._saving = false;
  }

  _openEdit(user) {
    this._dialog = { mode: "edit", user };
    this._form   = {
      name: user.name,
      role: user.role,
      enabled: user.enabled !== false,
      allow_personal_device_registration: user.allow_personal_device_registration !== false,
      temporary_access: this._copyTemporaryAccess(user.temporary_access, false),
    };
    this._error  = null;
    this._saving = false;
  }

  _openPin(user) {
    this._dialog = { mode: "pin", user };
    this._form   = { admin_pin: "", new_pin: "", confirm_pin: "" };
    this._error  = null;
    this._saving = false;
  }

  _openAbsence(user) {
    const until = user?.absence?.until ? new Date(user.absence.until) : new Date(Date.now() + 7 * 86400000);
    const pad = value => String(value).padStart(2, "0");
    const local = `${until.getFullYear()}-${pad(until.getMonth() + 1)}-${pad(until.getDate())}T${pad(until.getHours())}:${pad(until.getMinutes())}`;
    this._dialog = { mode: "absence", user };
    this._form = {
      admin_pin: "",
      open_ended: Boolean(user?.absence) && !user.absence.until,
      until_local: local,
    };
    this._error = null;
    this._saving = false;
  }

  /**
   * What marking this person Absent does to the whole household: "on_hold"
   * when everyone would be absent and the safeguard holds it, "uncovered"
   * when everyone would be absent with the safeguard off, otherwise null.
   */
  _absenceHouseholdEffect(user) {
    const policy = this.config?.security?.absence;
    const members = policy?.household_member_ids;
    if (!Array.isArray(members) || members.length === 0) return null;
    const absent = new Set((this.config?.users ?? []).filter(item => item.absence).map(item => item.id));
    absent.add(user.id);
    if (!members.every(id => absent.has(id))) return null;
    return policy.household_safeguard === false ? "uncovered" : "on_hold";
  }

  _openAbsenceSafeguard() {
    const enabled = this.config?.security?.absence?.household_safeguard !== false;
    this._dialog = { mode: "absence_safeguard", enable: !enabled };
    this._form = { admin_pin: "" };
    this._error = null;
    this._saving = false;
  }

  _saveAbsenceSafeguard() {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    const { admin_pin } = this._form;
    if (!admin_pin) { this._error = t("users.absence.pinRequired"); return; }
    const data = { household_safeguard: Boolean(this._dialog.enable) };
    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.absence.saveFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("users_absence", data, admin_pin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _renderAbsenceSafeguard() {
    const t = this.t || ((key) => key);
    const policy = this.config?.security?.absence;
    if (!policy) return html``;
    const enabled = policy.household_safeguard !== false;
    return html`
      <ha-card class="absence-safeguard">
        <div class="section-title">${t("users.absence.safeguardTitle")}</div>
        <div style="padding:0 16px 16px">
          <div class="muted">${t("users.absence.safeguardExplain")}</div>
          <div style="margin-top:8px">
            <span class="status-badge ${enabled ? "active" : "absent"}">${enabled ? t("users.absence.safeguardOn") : t("users.absence.safeguardOff")}</span>
          </div>
          ${policy.on_hold ? html`<ha-alert alert-type="info" style="margin-top:12px">${t("users.absence.onHoldNow")}</ha-alert>` : ""}
          ${policy.alarm_alerts_uncovered ? html`<ha-alert alert-type="error" style="margin-top:12px">${t("users.absence.householdUncoveredNow")}</ha-alert>` : ""}
          <div class="actions" style="margin-top:12px">
            <rubise-button outlined icon="mdi:shield-home-outline" @click=${() => this._openAbsenceSafeguard()}>
              ${enabled ? t("users.absence.safeguardTurnOff") : t("users.absence.safeguardTurnOn")}
            </rubise-button>
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderAbsenceSafeguardDialog() {
    if (!this._dialog || this._dialog.mode !== "absence_safeguard") return html``;
    const t = this.t || ((key) => key);
    const enable = Boolean(this._dialog.enable);
    return html`
      <rubise-dialog open icon="mdi:shield-home-outline" heading=${enable ? t("users.absence.safeguardTurnOn") : t("users.absence.safeguardTurnOff")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <p class="muted">${t("users.absence.safeguardExplain")}</p>
          ${enable ? "" : html`<ha-alert alert-type="warning">${t("users.absence.safeguardOffWarning")}</ha-alert>`}
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("users.adminPin")}
            type="password"
            inputmode="numeric"
            autocomplete="current-password"
            .value=${this._form.admin_pin ?? ""}
            @input=${e => this._patchForm({ admin_pin: e.target.value })}
          ></rubise-textfield>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${() => this._saveAbsenceSafeguard()}>
              ${this._saving ? t("common.saving") : enable ? t("users.absence.safeguardTurnOn") : t("users.absence.safeguardTurnOff")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  /** Would every enabled administrator be absent once this person is? */
  _absenceLeavesNoAdmin(user) {
    const admins = (this.config?.users ?? []).filter(item => item.role === "admin" && item.enabled !== false);
    return admins.length > 0 && admins.every(item => item.id === user.id || Boolean(item.absence));
  }

  _saveAbsence(end = false) {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    const { admin_pin, open_ended, until_local } = this._form;
    if (!admin_pin) { this._error = t("users.absence.pinRequired"); return; }
    const data = { user_id: this._dialog.user.id };
    if (end) {
      data.end = true;
    } else if (open_ended) {
      data.until = null;
    } else {
      const until = new Date(until_local);
      if (!until_local || Number.isNaN(until.getTime())) { this._error = t("users.absence.untilInvalid"); return; }
      if (until.getTime() <= Date.now()) { this._error = t("users.absence.untilPast"); return; }
      data.until = until.toISOString();
    }
    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.absence.saveFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("users_absence", data, admin_pin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _absenceLabel(user) {
    const t = this.t || ((key) => key);
    if (!user?.absence) return "";
    if (user.absence.on_hold) return t("users.absence.badgeOnHold");
    return user.absence.until
      ? t("users.absence.badgeUntil", { until: this._formatTs(user.absence.until) })
      : t("users.absence.badge");
  }

  _renderAbsenceDialog() {
    if (!this._dialog || this._dialog.mode !== "absence") return html``;
    const t = this.t || ((key) => key);
    const f = this._form;
    const user = this._dialog.user;
    const absent = Boolean(user.absence);
    const household = this._absenceHouseholdEffect(user);
    return html`
      <rubise-dialog open icon="mdi:bag-suitcase-outline" heading=${t("users.absence.dialogTitle", { name: user.name })} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <p class="muted">${t("users.absence.explain")}</p>
          <ul class="absence-effects">
            <li>${t("users.absence.effectAlerts")}</li>
            <li>${t("users.absence.effectDeparture")}</li>
            <li>${t("users.absence.effectSos")}</li>
            <li>${t("users.absence.effectApp")}</li>
          </ul>
          ${absent ? html`<ha-alert alert-type="info">${this._absenceLabel(user)}</ha-alert>` : ""}
          ${household === "on_hold" ? html`<ha-alert alert-type="info">${t("users.absence.householdOnHold")}</ha-alert>` : ""}
          ${household === "uncovered" ? html`<ha-alert alert-type="error">${t("users.absence.householdUncovered")}</ha-alert>` : ""}
          ${!household && this._absenceLeavesNoAdmin(user) ? html`<ha-alert alert-type="warning">${t("users.absence.noAdminWarning")}</ha-alert>` : ""}
          <label class="absence-choice">
            <input type="radio" name="absence-end" .checked=${!f.open_ended} @change=${() => this._patchForm({ open_ended: false })}>
            ${t("users.absence.untilDate")}
          </label>
          ${f.open_ended ? "" : html`
            <rubise-textfield
              label=${t("users.absence.until")}
              type="datetime-local"
              .value=${f.until_local ?? ""}
              @input=${e => this._patchForm({ until_local: e.target.value })}
            ></rubise-textfield>
          `}
          <label class="absence-choice">
            <input type="radio" name="absence-end" .checked=${Boolean(f.open_ended)} @change=${() => this._patchForm({ open_ended: true })}>
            ${t("users.absence.untilTurnedOff")}
          </label>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("users.adminPin")}
            type="password"
            inputmode="numeric"
            autocomplete="current-password"
            .value=${f.admin_pin ?? ""}
            @input=${e => this._patchForm({ admin_pin: e.target.value })}
            helper=${t("users.absence.pinHelp")}
          ></rubise-textfield>
          <div class="dialog-actions">
            ${absent ? html`<rubise-button outlined ?disabled=${this._saving} @click=${() => this._saveAbsence(true)}>${t("users.absence.end")}</rubise-button>` : ""}
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${() => this._saveAbsence(false)}>
              ${this._saving ? t("common.saving") : absent ? t("users.absence.update") : t("users.absence.start")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _openRemove(user) {
    this._dialog = { mode: "remove", user };
    this._form   = { admin_pin: "" };
    this._error  = null;
    this._saving = false;
  }

  _closeDialog() {
    if (this._saving && this._dialog?.mode === "profile_auth") return;
    this._dialog = null;
    this._form   = {};
    this._error  = null;
    this._saving = false;
  }

  _patchForm(patch) {
    this._form = { ...this._form, ...patch };
  }

  _patchLockout(patch) {
    this._lockoutForm  = { ...this._lockoutForm, ...patch };
    this._lockoutDirty = true;
    this._lockoutError = null;
  }

  _lockoutInputValue(value, fallback) {
    if (value === "" || value === null) return "";
    return String(value ?? fallback);
  }

  _parseLockoutNumber(value, { integer = true, min, max, errorKey }) {
    const t = this.t || ((key) => key);
    if (value === "" || value === null || value === undefined) {
      throw new Error(t(errorKey));
    }
    const parsed = integer ? Number.parseInt(value, 10) : Number.parseFloat(value);
    if (!Number.isFinite(parsed) || parsed < min || parsed > max) {
      throw new Error(t(errorKey));
    }
    return integer ? Math.trunc(parsed) : parsed;
  }

  _patchSos(patch) {
    this._sosForm  = { ...this._sosForm, ...patch };
    this._sosDirty = true;
    this._sosError = null;
  }

  _requestReload() {
    this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
  }

  _managedAlarmPanels() {
    return this._managedCredentialDevices();
  }

  _managedCredentialDevices(type) {
    const devices = Object.values(this.config?.esphome_manager?.devices ?? {})
      .filter(device => ["alarm_panel", "credential_reader"].includes(device?.role) && device?.enabled !== false)
      .sort((a, b) => (a.label || a.esphome_node_name || "").localeCompare(b.label || b.esphome_node_name || ""));
    const wanted = type === "fingerprint"
      ? ["fingerprint"]
      : type === "rfid"
        ? ["rc522", "pn532", "pn532_ndef_v2"]
        : null;
    if (!wanted) return devices;
    return devices.filter(device => {
      const inputs = Array.isArray(device?.capabilities?.credential_inputs)
        ? device.capabilities.credential_inputs.map(value => String(value || "").toLowerCase())
        : [];
      if (inputs.length) return wanted.some(item => inputs.includes(item));
      const outgoing = device?.services?.outgoing || [];
      if (type === "fingerprint") return outgoing.includes("fingerprint_enroll");
      return true;
    });
  }

  _readerRef(row) {
    const ref = row?.reader_ref || {};
    return {
      reader_id: String(ref.reader_id || row?.reader_id || "").trim(),
      managed_device_id: String(
        ref.managed_device_id
        || row?.managed_device_id
        || row?.source_binding?.device_id
        || row?.fingerprint_module_protection?.managed_device_id
        || ""
      ).trim(),
      owner_incarnation_id: String(
        ref.owner_incarnation_id
        || row?.owner_incarnation_id
        || row?.source_binding?.owner_incarnation_id
        || ""
      ).trim(),
      ha_device_id: String(ref.ha_device_id || row?.ha_device_id || row?.source_binding?.ha_device_id || "").trim(),
      node_name: String(ref.node_name || row?.node_name || row?.node || row?.esphome_node_name || "").trim(),
    };
  }

  _readerOperationKey(row) {
    const ref = this._readerRef(row);
    return `${ref.reader_id || ref.managed_device_id || "unknown"}::${ref.owner_incarnation_id || "legacy"}`;
  }

  _readerBusyAction(row) {
    return this._credentialReaderOperations?.[this._readerOperationKey(row)] || null;
  }

  _setReaderBusy(row, action = null) {
    const operations = { ...(this._credentialReaderOperations || {}) };
    const key = this._readerOperationKey(row);
    if (action) operations[key] = action;
    else delete operations[key];
    this._credentialReaderOperations = operations;
  }

  _readerCredentialInputs(row) {
    return [...new Set([
      ...(Array.isArray(row?.credential_inputs) ? row.credential_inputs : []),
      ...(Array.isArray(row?.capabilities?.credential_inputs) ? row.capabilities.credential_inputs : []),
    ].map(value => String(value || "").trim().toLowerCase()).filter(Boolean))];
  }

  _fingerprintReadiness(row) {
    const runtime = row?.fingerprint_readiness || row?.runtime?.fingerprint_readiness || {};
    const protection = row?.fingerprint_module_protection || {};
    const enrollmentReady = runtime.enrollment_ready ?? runtime.ready ?? false;
    return {
      ...runtime,
      ready: Boolean(enrollmentReady),
      enrollment_ready: Boolean(enrollmentReady),
      reason: runtime.reason || protection.failure_reason || "",
      desired_method: runtime.desired_method || row?.desired_method || protection.security_method || "",
      expected_firmware: runtime.expected_firmware || row?.expected_firmware || null,
      observed_firmware: runtime.observed_firmware || row?.observed_firmware || null,
      grow_status: runtime.grow_status || protection.grow_status || protection.state || "unknown",
    };
  }

  _firmwareSummary(value) {
    const t = this.t || ((key) => key);
    if (!value) return t("common.unknown");
    if (typeof value === "string" || typeof value === "number") return String(value);
    const method = value.security_method || value.method || value.desired_method || "";
    const release = value.release_tag || value.component_version || value.version || "";
    const stage = value.native_stage || value.stage || "";
    return [method, release, stage ? `stage ${stage}` : ""].filter(Boolean).join(" · ") || t("common.unknown");
  }

  _fingerprintReaderOptionLabel(reader) {
    const t = this.t || ((key) => key);
    const ref = this._readerRef(reader);
    const readiness = this._fingerprintReadiness(reader);
    const readinessLabel = readiness.enrollment_ready
      ? t("credentialManager.readers.readiness.ready")
      : t("credentialManager.readers.readiness.notReady");
    return `${reader?.name || ref.reader_id} · ${readiness.desired_method || t("common.unknown")} · ${readinessLabel}`;
  }

  _selectFingerprintEnrollmentReader(operationKey) {
    const reader = this._fingerprintEnrollmentReaders()
      .find(row => this._readerOperationKey(row) === operationKey);
    const ref = this._readerRef(reader);
    this._patchCredentialForm({
      reader_id: ref.reader_id,
      managed_device_id: ref.managed_device_id,
      owner_incarnation_id: ref.owner_incarnation_id,
    });
    this._loadFingerprintEnrollmentPreflight(ref);
  }

  async _loadFingerprintEnrollmentPreflight(ref) {
    if (!this.hass || !ref?.managed_device_id) return;
    const token = this._beginCredentialOperation("fingerprint-enrollment-preflight", this._credentialDialog);
    this._patchCredentialForm({ preflight_loading: true, preflight_error: "" });
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/enroll/preflight", {
        managed_device_id: ref.managed_device_id,
        reader_id: ref.reader_id,
        owner_incarnation_id: ref.owner_incarnation_id,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      const policy = response?.default_template_policy === "erase" ? "erase" : "fresh";
      const occupiedSlots = response?.occupied_slots || [];
      const eraseAvailable = occupiedSlots.length > 0
        && response?.physical_delete_supported !== false;
      this._patchCredentialForm({
        template_policy: this._credentialForm?.template_policy_user_set
          ? (this._credentialForm.template_policy === "erase" && !eraseAvailable
            ? "fresh"
            : this._credentialForm.template_policy)
          : policy,
        unbound_slots: response?.unbound_slots || [],
        occupied_slots: occupiedSlots,
        restorable_slots: response?.restorable_slots || [],
        physical_delete_supported: response?.physical_delete_supported !== false,
        fingerprint_capacity: response?.fingerprint_capacity || 0,
        preflight_loading: false,
        preflight_error: "",
      });
    } catch (error) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._patchCredentialForm({
        preflight_loading: false,
        preflight_error: this._credentialApiErrorLabel(
          error,
          "users.errors.credentialStartFailed",
          { fingerprint: true },
        ),
      });
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  _fingerprintEnrollmentReaders() {
    return (this.config?.credential_identity?.readers || [])
      .filter(reader => {
        const ref = this._readerRef(reader);
        const inputs = this._readerCredentialInputs(reader);
        return reader?.source_type === "esphome"
          && (reader?.lifecycle_state || "active") === "active"
          && reader?.enabled !== false
          && reader?.enrollment_enabled !== false
          && Boolean(ref.reader_id && ref.owner_incarnation_id)
          && (inputs.includes("fingerprint") || reader?.fingerprint_module_protection?.supported === true);
      })
      .sort((a, b) => String(a?.name || a?.reader_id || "").localeCompare(String(b?.name || b?.reader_id || "")));
  }

  _formatTs(ts) {
    if (!ts) return "never";
    return formatDateTime(ts, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      fallback: ts,
    });
  }

  _defaultTimezone() {
    return this.hass?.config?.time_zone
      || Intl.DateTimeFormat().resolvedOptions().timeZone
      || "UTC";
  }

  _toDateTimeInput(value, timeZone = this._defaultTimezone()) {
    if (!value) return "";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "";
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      }).formatToParts(date);
      const part = type => parts.find(item => item.type === type)?.value;
      const year = part("year");
      const month = part("month");
      const day = part("day");
      const hour = part("hour");
      const minute = part("minute");
      return year && month && day && hour && minute
        ? `${year}-${month}-${day}T${hour}:${minute}`
        : "";
    } catch (_err) {
      return "";
    }
  }

  _dialogSaveFailed(error, fallbackKey) {
    const t = this.t || ((key) => key);
    this._saving = false;
    this._error = formatLocalizedApiError(error, t, fallbackKey);
  }
  _emptyTemporaryAccess(enabled = false) {
    return {
      enabled,
      starts_at: "",
      ends_at: "",
      timezone: this._defaultTimezone(),
      notify_on_start: false,
      notify_before_expiry: false,
      notify_on_expiry: false,
    };
  }

  _copyTemporaryAccess(access = {}, enabledFallback = false) {
    const source = access && typeof access === "object" ? access : {};
    return {
      enabled: source.enabled ?? enabledFallback,
      starts_at: this._toDateTimeInput(source.starts_at, this._defaultTimezone()),
      ends_at: this._toDateTimeInput(source.ends_at, this._defaultTimezone()),
      timezone: this._defaultTimezone(),
      notify_on_start: !!source.notify_on_start,
      notify_before_expiry: !!source.notify_before_expiry,
      notify_on_expiry: !!source.notify_on_expiry,
    };
  }

  _temporaryAccessPayload() {
    const f = this._form?.temporary_access ?? {};
    const enabled = !!f.enabled;
    return {
      enabled,
      starts_at: f.starts_at || null,
      ends_at: f.ends_at || null,
      timezone: f.timezone || this._defaultTimezone(),
      notify_on_start: !!f.notify_on_start,
      notify_before_expiry: !!f.notify_before_expiry,
      notify_on_expiry: !!f.notify_on_expiry,
    };
  }

  _validateTemporaryAccess() {
    const t = this.t || ((key) => key);
    const access = this._temporaryAccessPayload();
    if (!access.enabled) return null;
    if (!access.ends_at) return t("users.temporaryAccess.errors.endRequired");
    if (access.starts_at && access.ends_at <= access.starts_at) {
      return t("users.temporaryAccess.errors.invalidRange");
    }
    return null;
  }

  _patchTemporaryAccess(patch) {
    this._patchForm({
      temporary_access: {
        ...(this._form?.temporary_access ?? this._emptyTemporaryAccess(false)),
        ...patch,
      },
    });
  }

  _applyTemporaryQuick(duration) {
    const now = new Date();
    const timezone = this._defaultTimezone();
    const startsAt = this._toDateTimeInput(now, timezone);
    let endsAt = "";
    const durationHours = { "2h": 2, "4h": 4, "1d": 24, "1w": 168 }[duration];
    if (durationHours) {
      endsAt = this._toDateTimeInput(new Date(now.getTime() + durationHours * 3600000), timezone);
    } else if (duration === "weekend") {
      const [dateKey] = startsAt.split("T");
      const [year, month, day] = dateKey.split("-").map(Number);
      const localDate = new Date(Date.UTC(year, month - 1, day));
      const daysUntilSunday = (7 - localDate.getUTCDay()) % 7;
      localDate.setUTCDate(localDate.getUTCDate() + daysUntilSunday);
      endsAt = `${localDate.getUTCFullYear()}-${String(localDate.getUTCMonth() + 1).padStart(2, "0")}-${String(localDate.getUTCDate()).padStart(2, "0")}T23:59`;
    } else {
      return;
    }
    this._patchTemporaryAccess({
      enabled: true,
      starts_at: startsAt,
      ends_at: endsAt,
      timezone,
    });
  }
  _openCredentialEnrollDialog(user, type) {
    const fingerprintReader = type === "fingerprint" ? this._fingerprintEnrollmentReaders()[0] : null;
    const readerRef = this._readerRef(fingerprintReader);
    this._credentialDialog = { mode: "enrollment_wizard", step: 2, user, type, phase: "details" };
    this._credentialForm = {
      admin_pin: "",
      reader_id: readerRef.reader_id,
      managed_device_id: type === "fingerprint"
        ? readerRef.managed_device_id
        : this._managedCredentialDevices(type)[0]?.managed_id ?? "",
      owner_incarnation_id: readerRef.owner_incarnation_id,
      template_policy: "fresh",
      label: "",
    };
    this._credentialBusy = false;
    this._credentialError = null;
    if (type === "fingerprint") this._loadFingerprintEnrollmentPreflight(readerRef);
  }

  _openCredentialRemoveDialog(user, credentialType, credential) {
    this._credentialDialog = { mode: "remove", user, credentialType, credential };
    this._credentialForm = { admin_pin: "" };
    this._credentialBusy = false;
    this._credentialError = null;
  }

  _openCredentialToggleDialog(user, credentialType, credential, enabled) {
    this._credentialDialog = { mode: "toggle", user, credentialType, credential, enabled };
    this._credentialForm = { admin_pin: "" };
    this._credentialBusy = false;
    this._credentialError = null;
  }

  _openCredentialCancelDialog() {
    if (this._credentialDialog?.mode === "enrollment_wizard") {
      this._credentialCancelReturn = {
        dialog: { ...this._credentialDialog },
        form: { ...(this._credentialForm || {}) },
        snapshot: this._credentialEnrollmentSnapshot ? { ...this._credentialEnrollmentSnapshot } : null,
      };
    }
    const runtime = this._credentialCancelReturn?.snapshot
      || this._credentialEnrollmentSnapshot
      || this.config?.security_runtime?.credential_enrollment
      || {};
    this._credentialDialog = { mode: "cancel" };
    this._credentialForm = {
      admin_pin: "",
      enrollment_token: runtime.enrollment_token || runtime.enrollment_id || "",
    };
    this._credentialBusy = false;
    this._credentialError = null;
  }

  _credentialReadersForEnrollment() {
    const readers = this.config?.credential_identity?.readers ?? [];
    return readers
      .filter(reader => reader?.enabled !== false
        && reader?.enrollment_enabled !== false
        && (reader?.lifecycle_state || "active") === "active"
        && Boolean(this._credentialReaderEnrollmentFormat(reader)))
      .sort((a, b) => (a.name || a.reader_id || "").localeCompare(b.name || b.reader_id || ""));
  }

  _credentialReaderEnrollmentFormat(reader) {
    const formats = Array.isArray(reader?.capabilities?.accepted_formats)
      ? reader.capabilities.accepted_formats.map(value => String(value || "").trim())
      : [];
    const supported = new Set([
      "ha_tag_id", "rfid_uid", "nfc_uid", "mqtt_uid", "esphome_rfid_uid", "external_uid",
    ]);
    const usable = formats.filter(format => supported.has(format));
    const preferred = {
      esphome: ["rfid_uid", "esphome_rfid_uid", "nfc_uid"],
      mqtt: ["mqtt_uid", "rfid_uid", "nfc_uid", "external_uid"],
      home_assistant_tag: ["ha_tag_id", "nfc_uid", "external_uid"],
      companion_app: ["ha_tag_id", "nfc_uid", "external_uid"],
    }[reader?.source_type] || [];
    return preferred.find(format => usable.includes(format)) || usable[0] || "";
  }

  _credentialReaderType(readerOrSource, selectedFormat = "") {
    const sourceType = typeof readerOrSource === "string"
      ? readerOrSource
      : readerOrSource?.source_type;
    const format = selectedFormat || (typeof readerOrSource === "object"
      ? this._credentialReaderEnrollmentFormat(readerOrSource)
      : "");
    if (["rfid_uid", "nfc_uid", "esphome_rfid_uid"].includes(format)) return "rfid";
    return sourceType === "esphome" && !format ? "rfid" : "tag";
  }

  _credentialReaderAliasKind(format) {
    if (format === "ha_tag_id") return "home_assistant_tag";
    if (["rfid_uid", "nfc_uid", "esphome_rfid_uid"].includes(format)) return "hardware_uid";
    if (format === "mqtt_uid") return "mqtt_uid";
    return "external_uid";
  }

  _tagScanProgressText(scanCount) {
    const t = this.t || ((key) => key);
    const count = Number(scanCount) || 0;
    return count > 0
      ? t("users.credentialsPanel.tagScanProgress", { count })
      : t("users.credentialsPanel.tagScanFirst");
  }

  _credentialReaderOptionLabel(reader) {
    const t = this.t || ((key) => key);
    const typeLabel = this._credentialTypeLabel(this._credentialReaderType(reader) === "rfid" ? "rfid" : "tag");
    const parts = [reader?.name || reader?.reader_id || t("common.unknown"), this._readerSourceLabel(reader?.source_type), typeLabel];
    return [...new Set(parts.filter(Boolean))].join(" · ");
  }

  _defaultTagReaderForUser() {
    const readers = this._credentialReadersForEnrollment();
    return readers.find(reader => reader.source_type === "esphome")
      || readers.find(reader => reader.source_type === "home_assistant_tag")
      || readers.find(reader => reader.source_type === "mqtt")
      || readers[0]
      || null;
  }

  _openTagEnrollmentDialog(user, identity = null, { preferPanel = false, label = "" } = {}) {
    const reader = this._defaultTagReaderForUser();
    const sourceType = reader?.source_type || "home_assistant_tag";
    const format = this._credentialReaderEnrollmentFormat(reader) || "ha_tag_id";
    this._credentialDialog = { mode: "enrollment_wizard", step: 2, user, identity, type: "tag", phase: "details" };
    this._credentialForm = {
      admin_pin: "",
      label: identity?.label || label,
      reader_id: reader?.reader_id || "",
      source_type: sourceType,
      alias_kind: this._credentialReaderAliasKind(format),
      alias_format: format,
      normalization: reader?.source_binding?.normalization || reader?.capabilities?.normalization || "raw",
      panel_device_id: "",
    };
    this._credentialBusy = false;
    this._credentialError = null;
    const dialog = this._credentialDialog;
    void this._loadRegistrationPanels().then(() => {
      if (!preferPanel || this._credentialDialog !== dialog || this._credentialForm?.panel_device_id) return;
      const panel = (this._registrationPanels || []).find(row => !row.busy) || this._registrationPanels?.[0];
      if (panel) this._patchTagReaderSelection(`panel:${panel.device_id}`);
    });
  }

  _openTagAliasActionDialog(identity, alias, action) {
    this._credentialDialog = { mode: "tag_alias_action", identity, alias, action };
    this._credentialForm = { admin_pin: "" };
    this._credentialBusy = false;
    this._credentialError = null;
  }

  _closeCredentialDialog() {
    if (this._panelRegistrationTimer) {
      clearInterval(this._panelRegistrationTimer);
      this._panelRegistrationTimer = null;
    }
    this._credentialOperationTokens.delete("fingerprint-enrollment-preflight");
    this._credentialOperationTokens.delete("credential-enrollment-status");
    this._credentialOperationTokens.delete("credential-dialog-mutation");
    if (this._credentialCountdownTimer) {
      clearInterval(this._credentialCountdownTimer);
      this._credentialCountdownTimer = null;
    }
    this._credentialDialog = null;
    this._credentialForm = {};
    this._credentialBusy = false;
    this._credentialStatusBusy = false;
    this._credentialProtectionBusyAction = null;
    this._credentialProtectionBusyReaderId = null;
    this._credentialError = null;
    this._credentialEnrollmentSnapshot = null;
    this._credentialCancelReturn = null;
  }

  _openProfileAuth(user) {
    const available = this.config?.profile_auth_ha_users ?? [];
    this._dialog = { mode: "profile_auth", user, setupCode: null };
    this._form = { ha_user_id: available[0]?.id ?? "" };
    this._error = null;
    this._saving = false;
  }

  _linkProfileHaUser(linked = true, haUserId = null) {
    const user = this._dialog?.user;
    const id = haUserId ?? this._form?.ha_user_id;
    if (!user?.id || !id || this._saving) return;
    this._saving = true;
    this._dispatch("profile_auth_link", {
      user_id: user.id,
      ha_user_id: id,
      linked,
    }, null, {
      flushNow: true,
      onSuccess: () => { this._saving = false; },
      onError: () => { this._saving = false; },
      onDiscard: () => { this._saving = false; },
    });
  }

  _resetProfilePassword() {
    const user = this._dialog?.user;
    if (!user?.id || this._saving) return;
    this._saving = true;
    this._dispatch("profile_auth_reset", { user_id: user.id }, null, {
      flushNow: true,
      onSuccess: (result) => {
        this._saving = false;
        const setupCode = result?.response?.setup_code;
        this._dialog = { ...this._dialog, setupCode: typeof setupCode === "string" ? setupCode : null };
      },
      onError: () => { this._saving = false; },
      onDiscard: () => { this._saving = false; },
    });
  }

  _restoreEnrollmentWizard() {
    const previous = this._credentialCancelReturn;
    if (!previous) {
      this._closeCredentialDialog();
      return;
    }
    this._credentialDialog = previous.dialog;
    this._credentialForm = previous.form;
    this._credentialEnrollmentSnapshot = previous.snapshot;
    this._credentialCancelReturn = null;
    this._credentialBusy = false;
    this._credentialError = null;
    if (this._credentialDialog?.step === 4) this._startCredentialProgressTimer();
  }

  _closeCredentialDialogFor(mode) {
    if (this._credentialDialog?.mode !== mode) return;
    this._closeCredentialDialog();
  }

  _startCredentialProgressTimer() {
    if (this._credentialCountdownTimer) clearInterval(this._credentialCountdownTimer);
    this._credentialCountdownTimer = setInterval(async () => {
      if (this._credentialDialog?.mode !== "enrollment_wizard" || this._credentialDialog?.step !== 4) {
        clearInterval(this._credentialCountdownTimer);
        this._credentialCountdownTimer = null;
        return;
      }
      this.requestUpdate();
      await this._refreshCredentialEnrollmentStatus();
    }, 1000);
  }

  _stopCredentialProgressTimer() {
    if (!this._credentialCountdownTimer) return;
    clearInterval(this._credentialCountdownTimer);
    this._credentialCountdownTimer = null;
  }

  async _refreshCredentialEnrollmentStatus() {
    const dialog = this._credentialDialog;
    const enrollmentId = dialog?.enrollmentId;
    if (!enrollmentId || this._credentialStatusBusy) return;
    const token = this._beginCredentialOperation("credential-enrollment-status", dialog);
    this._credentialStatusBusy = true;
    try {
      const response = await this.hass.callApi(
        "GET",
        `home_alarm/credentials/enrollment/status?enrollment_id=${encodeURIComponent(enrollmentId)}`,
      );
      if (!this._credentialOperationIsCurrent(token)) return;
      const runtime = response?.credential_enrollment;
      if (!runtime || runtime.state === "not_found") {
        this._credentialDialog = { ...dialog, statusUnavailable: true };
        this._stopCredentialProgressTimer();
        this.requestUpdate();
        return;
      }
      this._credentialDialog = { ...dialog, statusUnavailable: false };
      this._applyCredentialIdentityResponse({ credential_enrollment: runtime });
      if (["completed", "cancelled", "expired", "failed"].includes(runtime.state)) {
        this._stopCredentialProgressTimer();
      }
    } catch (err) {
      if (this._credentialOperationIsCurrent(token)) {
        this._credentialDialog = { ...dialog, statusUnavailable: true };
        this.requestUpdate();
      }
    } finally {
      if (this._credentialOperationOwnsScope(token)) this._credentialStatusBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  _showEnrollmentProgress(user, type, runtime = {}) {
    this._credentialDialog = {
      mode: "enrollment_wizard",
      step: 4,
      phase: "capture",
      user,
      type,
      enrollmentId: runtime.enrollment_id || runtime.enrollment_token,
      runtime: { ...runtime },
      statusUnavailable: false,
    };
    this._credentialEnrollmentSnapshot = { ...runtime };
    this._credentialBusy = false;
    this._credentialError = null;
    this._startCredentialProgressTimer();
  }

  _closeCompletedCredentialDialog() {
    const completed = this._credentialEnrollmentSnapshot?.state === "completed";
    this._closeCredentialDialog();
    if (completed) this._requestReload();
  }

  _patchCredentialForm(patch) {
    this._credentialForm = { ...this._credentialForm, ...patch };
  }

  _patchTagReaderSelection(readerId) {
    if (String(readerId || "").startsWith("panel:")) {
      // An Alarm Panel scans and registers in one step; no reader fields apply.
      this._patchCredentialForm({ reader_id: "", panel_device_id: String(readerId).slice(6) });
      return;
    }
    const reader = (this.config?.credential_identity?.readers ?? []).find(row => row.reader_id === readerId);
    if (!reader) {
      this._patchCredentialForm({ reader_id: "", panel_device_id: "", source_type: "home_assistant_tag", alias_kind: "home_assistant_tag", alias_format: "ha_tag_id", normalization: "raw" });
      return;
    }
    const sourceType = reader.source_type || "external";
    const format = this._credentialReaderEnrollmentFormat(reader);
    this._patchCredentialForm({
      reader_id: reader.reader_id,
      panel_device_id: "",
      source_type: sourceType,
      alias_kind: this._credentialReaderAliasKind(format),
      alias_format: format,
      normalization: reader.source_binding?.normalization || reader.capabilities?.normalization || "raw",
    });
  }

  async _loadRegistrationPanels() {
    try {
      const response = await this.hass.callApi("GET", "home_alarm/credentials/panel_registration/panels");
      this._registrationPanels = Array.isArray(response?.panels) ? response.panels : [];
    } catch (_err) {
      // Older integrations or no RUBISE app: the panel option is simply absent.
      this._registrationPanels = [];
    }
    this.requestUpdate();
  }

  _registrationPanel(deviceId) {
    return (this._registrationPanels || []).find(panel => panel.device_id === deviceId) || null;
  }

  async _savePanelRegistrationStart() {
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const form = this._credentialForm ?? {};
    const t = this.t || ((key) => key);
    if (!dialog?.user || !form.panel_device_id) return;
    if (!form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/panel_registration/start", {
        admin_pin: form.admin_pin,
        device_id: form.panel_device_id,
        user_id: dialog.user.id,
        credential_id: dialog.identity?.credential_id || null,
        label: (form.label ?? "").trim(),
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialForm = { ...form, admin_pin: "" };
      this._credentialDialog = { mode: "panel_registration", user: dialog.user, registration: response?.registration || {} };
      this._credentialBusy = false;
      if (this._panelRegistrationTimer) clearInterval(this._panelRegistrationTimer);
      this._panelRegistrationTimer = setInterval(() => this._pollPanelRegistration(), 1500);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(err, "users.errors.credentialStartFailed");
      this._credentialForm = { ...form, admin_pin: "" };
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  async _pollPanelRegistration() {
    const dialog = this._credentialDialog;
    const requestId = dialog?.registration?.request_id;
    if (dialog?.mode !== "panel_registration" || !requestId || this._panelRegistrationPolling) return;
    this._panelRegistrationPolling = true;
    try {
      const response = await this.hass.callApi(
        "GET", `home_alarm/credentials/panel_registration/status?request_id=${encodeURIComponent(requestId)}`,
      );
      if (this._credentialDialog?.registration?.request_id !== requestId) return;
      const registration = response?.registration || {};
      this._credentialError = null;
      this._credentialDialog = { ...this._credentialDialog, registration };
      if (registration.status !== "waiting" && this._panelRegistrationTimer) {
        clearInterval(this._panelRegistrationTimer);
        this._panelRegistrationTimer = null;
      }
    } catch (err) {
      if (this._credentialDialog?.registration?.request_id !== requestId) return;
      this._credentialError = this._credentialApiErrorLabel(err, "credentialManager.errors.enrollmentStatusFailed");
    } finally {
      this._panelRegistrationPolling = false;
    }
  }

  async _cancelPanelRegistration() {
    const requestId = this._credentialDialog?.registration?.request_id;
    if (!requestId || this._credentialBusy) return;
    this._credentialBusy = true;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/panel_registration/cancel", { request_id: requestId });
      if (this._credentialDialog?.registration?.request_id === requestId) {
        this._credentialDialog = { ...this._credentialDialog, registration: response?.registration || {} };
      }
    } catch (err) {
      this._credentialError = this._credentialApiErrorLabel(err, "users.errors.credentialStartFailed");
    } finally {
      this._credentialBusy = false;
    }
  }

  _closePanelRegistration() {
    const registration = this._credentialDialog?.registration || {};
    if (this._credentialDialog?.mode !== "panel_registration") return;
    if (registration.status === "waiting") this._cancelPanelRegistration();
    const registered = registration.status === "registered";
    this._closeCredentialDialog();
    if (registered) this._requestReload();
  }

  _openSosPinDialog() {
    this._sosDialog = { mode: "pin" };
    this._form = { admin_pin: "", new_pin: "", confirm_pin: "" };
    this._error = null;
    this._saving = false;
  }

  _openSosClearDialog() {
    this._sosDialog = { mode: "clear" };
    this._form = { admin_pin: "" };
    this._error = null;
    this._saving = false;
  }

  _openSosSourceDialog(source = null) {
    const cfg = source?.config ?? {};
    this._sosDialog = { mode: "source", source };
    this._sosSourceForm = {
      id: source?.id,
      label: source?.label ?? "",
      kind: "managed_sensor",
      enabled: source?.enabled !== false,
      managed_sensor_id: cfg.managed_sensor_id ?? source?.managed_sensor_id ?? (
        cfg.sensor_id && this.config?.sensor_manager?.sensors?.[cfg.sensor_id] ? cfg.sensor_id : ""
      ),
    };
    this._sosError = null;
    this._saving = false;
  }

  _openSosClearPolicyDialog() {
    this._sosDialog = { mode: "clear_policy" };
    this._form = {
      admin_pin: "",
      require_admin_to_clear: this._sosForm?.require_admin_to_clear !== false,
    };
    this._error = null;
    this._saving = false;
  }

  _closeSosDialog() {
    this._sosDialog = null;
    this._sosSourceForm = {};
    this._form = {};
    this._error = null;
    // Dialog mutations are owned by the save queue after close. Clear busy so
    // Users/SOS actions are not stuck when a non-definitive failure is parked
    // on the status chip without reopening this dialog.
    this._saving = false;
  }

  // ─────────────────────────────────────────────────────────────
  // Actions
  // ─────────────────────────────────────────────────────────────
  async _saveAdd() {
    if (this._saving) return;
    const { name, admin_pin, new_pin, role, allow_personal_device_registration } = this._form;
    const t = this.t || ((key) => key);
    if (!admin_pin)        { this._error = t("users.errors.adminPinRequiredAdd"); return; }
    if (!name.trim())      { this._error = t("users.errors.nameRequired"); return; }
    if (!new_pin)          { this._error = t("users.errors.pinRequired"); return; }
    if (!/^[0-9]{4,10}$/.test(new_pin)){ this._error = t("users.pinRule"); return; }
    if (!ROLES.includes(role)) { this._error = t("validation.invalid"); return; }
    const temporaryError = this._validateTemporaryAccess();
    if (temporaryError) { this._error = temporaryError; return; }

    this._error = null;
    const createdId = this._dialog?.createdId
      || (globalThis.crypto?.randomUUID?.() || "").replace(/-/g, "").slice(0, 12)
      || Math.random().toString(16).slice(2, 14);
    this._dialog = { ...this._dialog, createdId };
    this._saving = true;
    const draft = { dialog: { ...this._dialog, createdId }, form: { ...this._form }, error: this._error };
    const data = {
      id: createdId,
      name: name.trim(),
      new_pin,
      role,
      allow_personal_device_registration: allow_personal_device_registration !== false,
      temporary_access: this._temporaryAccessPayload(),
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.errors.addFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("users_add", data, admin_pin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  // Changing what a profile may do is guarded by the alarm PIN on the server;
  // ask for it up front instead of after a refused save.
  _editNeedsAdminPin() {
    const user = this._dialog?.user;
    if (!user) return false;
    if (this._form.role !== user.role) return true;
    return user.role === "admin" && user.enabled === false && this._form.enabled !== false;
  }

  async _saveEdit() {
    if (this._saving) return;
    const { name, role, enabled, allow_personal_device_registration } = this._form;
    const t = this.t || ((key) => key);
    if (!name.trim()) { this._error = t("users.errors.nameRequired"); return; }
    if (!ROLES.includes(role)) { this._error = t("validation.invalid"); return; }
    const temporaryError = this._validateTemporaryAccess();
    if (temporaryError) { this._error = temporaryError; return; }
    const adminPin = this._editNeedsAdminPin() ? String(this._form.admin_pin || "") : null;
    if (adminPin === "") { this._error = t("users.errors.adminPinRequired"); return; }

    // Send only what was changed here. Someone else may have disabled this
    // person meanwhile, and saving a new name must not undo that.
    const user = this._dialog.user;
    const data = { id: user.id };
    if (name.trim() !== user.name) data.name = name.trim();
    if (role !== user.role) data.role = role;
    if ((enabled !== false) !== (user.enabled !== false)) data.enabled = enabled !== false;
    if ((allow_personal_device_registration !== false) !== (user.allow_personal_device_registration !== false)) {
      data.allow_personal_device_registration = allow_personal_device_registration !== false;
    }
    if (!sameValue(this._form.temporary_access, this._copyTemporaryAccess(user.temporary_access, false))) {
      data.temporary_access = this._temporaryAccessPayload();
    }
    if (Object.keys(data).length === 1) { this._closeDialog(); return; }

    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.errors.saveFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("users_edit", data, adminPin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  async _savePin() {
    if (this._saving) return;
    const { admin_pin, new_pin, confirm_pin } = this._form;
    const t = this.t || ((key) => key);
    if (!admin_pin)  { this._error = t("users.errors.currentAdminPinRequired"); return; }
    if (!new_pin)    { this._error = t("users.errors.newPinRequired"); return; }
    if (!/^[0-9]{4,10}$/.test(new_pin)) { this._error = t("users.pinRule"); return; }
    if (new_pin !== confirm_pin) { this._error = t("users.errors.pinsDoNotMatch"); return; }

    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    const userId = this._dialog.user.id;
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.errors.changePinFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("users_set_pin", {
          user_id: userId,
          new_pin,
        }, admin_pin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  async _saveRemove() {
    if (this._saving) return;
    const { admin_pin } = this._form;
    const t = this.t || ((key) => key);
    if (!admin_pin) { this._error = t("users.errors.adminPinRequiredRemove"); return; }

    this._error = null;
    this._saving = true;
    const draft = { dialog: this._dialog, form: { ...this._form }, error: this._error };
    const userId = this._dialog.user.id;
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.errors.removeFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("users_remove", { id: userId }, admin_pin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _saveLockout() {
    const f = this._lockoutForm ?? {};
    const current = this.config?.security?.pin_lockout ?? {};
    const lockoutValue = (key, fallback) => (
      f[key] === "" ? "" : f[key] ?? current[key] ?? fallback
    );
    let payload;
    try {
      payload = {
        enabled: f.enabled !== false,
        log_failed_attempts: f.log_failed_attempts !== false,
        max_failures: this._parseLockoutNumber(lockoutValue("max_failures", 5), {
          min: 1,
          max: 50,
          errorKey: "users.errors.lockoutMaxFailures",
        }),
        initial_lockout_seconds: this._parseLockoutNumber(lockoutValue("initial_lockout_seconds", 30), {
          min: 1,
          max: 86400,
          errorKey: "users.errors.lockoutInitial",
        }),
        multiplier: this._parseLockoutNumber(lockoutValue("multiplier", 2.0), {
          integer: false,
          min: 1,
          max: 100,
          errorKey: "users.errors.lockoutMultiplier",
        }),
      };
    } catch (err) {
      this._lockoutError = err.message;
      return;
    }

    this._lockoutError = null;
    this._dispatch("security", { pin_lockout: payload }, null, {
      onSuccess: () => {
        this._lockoutForm = { ...this._lockoutForm, ...payload };
        this._lockoutDirty = false;
        this._lockoutError = null;
      },
      onError: (error) => {
        this._lockoutError = formatLocalizedApiError(error, this.t, "errors.saveFailed");
      },
      onDiscard: () => {
        this._lockoutError = (this.t || ((key) => key))("errors.saveFailed");
      },
    });
  }

  _saveSos() {
    if (this._saving) return;
    const f = this._sosForm ?? {};
    const t = this.t || ((key) => key);
    if (f.enabled && f.pin_is_default && !f.confirm_default_pin) {
      this._sosError = t("users.errors.confirmDefaultSosPin");
      return;
    }
    const targets = f.notification_targets ?? { groups: [], devices: [] };
    this._sosError = null;
    this._saving = true;
    this._dispatch("security_sos", {
      enabled: !!f.enabled,
      pin_enabled: f.pin_enabled !== false,
      allow_lockout_bypass: f.allow_lockout_bypass !== false,
      silent_success: f.silent_success !== false,
      pin_behavior: f.pin_behavior ?? "silent_disarm",
      source_behavior: f.source_behavior ?? "standalone_sos",
      log_to_history: f.log_to_history !== false,
      notification_targets: {
        groups: targets.groups ?? [],
        devices: targets.devices ?? [],
      },
      confirm_default_pin: !!f.confirm_default_pin,
    }, null, {
      onSuccess: () => {
        this._saving = false;
        this._sosDirty = false;
        this._sosError = null;
      },
      onError: (error) => {
        this._saving = false;
        this._sosError = formatLocalizedApiError(error, this.t, "errors.saveFailed");
      },
      onDiscard: () => {
        this._saving = false;
      },
    });
  }

  _saveSosClearPolicy() {
    if (this._saving) return;
    const { admin_pin, require_admin_to_clear } = this._form;
    const t = this.t || ((key) => key);
    if (!admin_pin) { this._error = t("users.errors.adminPinRequired"); return; }
    this._error = null;
    this._saving = true;
    const requireAdmin = require_admin_to_clear !== false;
    const draft = { sosDialog: this._sosDialog, form: { ...this._form }, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeSosDialog(); },
      reopen: (remembered, error) => {
        this._sosDialog = remembered?.sosDialog ?? this._sosDialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.errors.saveFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("security_sos", {
          require_admin_to_clear: requireAdmin,
        }, admin_pin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => {
            this._saving = false;
            this._sosForm = {
              ...(this._sosForm ?? {}),
              require_admin_to_clear: requireAdmin,
            };
          },
        });
      },
    });
  }

  _saveSosPin() {
    if (this._saving) return;
    const { admin_pin, new_pin, confirm_pin } = this._form;
    const t = this.t || ((key) => key);
    if (!admin_pin) { this._error = t("users.errors.adminPinRequired"); return; }
    if (!new_pin || new_pin.length < 6) { this._error = t("users.errors.sosPinMin6"); return; }
    if (new_pin !== confirm_pin) { this._error = t("users.errors.pinsDoNotMatch"); return; }
    this._error = null;
    this._saving = true;
    const draft = { sosDialog: this._sosDialog, form: { ...this._form }, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeSosDialog(); },
      reopen: (remembered, error) => {
        this._sosDialog = remembered?.sosDialog ?? this._sosDialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.errors.saveFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("security_sos_set_pin", { new_pin }, admin_pin, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _clearSos() {
    if (this._saving) return;
    const requireAdmin = (this._sosForm?.require_admin_to_clear ?? true) !== false;
    const { admin_pin } = this._form;
    const t = this.t || ((key) => key);
    if (requireAdmin && !admin_pin) { this._error = t("users.errors.adminPinRequired"); return; }
    this._error = null;
    this._saving = true;
    const draft = { sosDialog: this._sosDialog, form: { ...this._form }, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeSosDialog(); },
      reopen: (remembered, error) => {
        this._sosDialog = remembered?.sosDialog ?? this._sosDialog;
        this._form = remembered?.form ? { ...remembered.form } : this._form;
        this._saving = false;
        this._dialogSaveFailed(error, "users.errors.saveFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("security_sos_clear", {}, requireAdmin ? admin_pin : null, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _testSos() {
    this._dispatch("security_sos_test", { behavior: "standalone_sos" });
  }

  _applyManagedSosSource(sensorId) {
    if (!sensorId) return;
    const sensor = this.config?.sensor_manager?.sensors?.[sensorId];
    if (!sensor) return;
    this._sosSourceForm = {
      ...this._sosSourceForm,
      label: sensor.sensor_name || sensor.sensor_id || sensorId,
      enabled: true,
      managed_sensor_id: sensor.sensor_id || sensorId,
      kind: "managed_sensor",
    };
  }

  _saveSosSource() {
    if (this._saving) return;
    const f = this._sosSourceForm ?? {};
    const t = this.t || ((key) => key);
    const managedSensorId = (f.managed_sensor_id ?? "").trim();
    if (!managedSensorId) { this._sosError = t("users.errors.pickManagedSensor"); return; }
    const managed = this.config?.sensor_manager?.sensors?.[managedSensorId];
    if (!managed) { this._sosError = t("users.errors.managedSensorNotFound"); return; }
    const label = (f.label ?? "").trim() || managed.sensor_name || managedSensorId;
    const existing = this._sosDialog?.source;
    const source = {
      id: f.id || existing?.id || `sos_${Math.random().toString(36).slice(2, 10)}`,
      label,
      enabled: f.enabled !== false,
      kind: "managed_sensor",
      config: { managed_sensor_id: managedSensorId },
    };
    this._sosSourceForm = { ...this._sosSourceForm, id: source.id };
    const sources = JSON.parse(JSON.stringify(this._sosForm?.trigger_sources ?? []));
    const idx = sources.findIndex(s => s.id === source.id);
    if (idx >= 0) sources[idx] = source; else sources.push(source);
    this._sosForm = { ...(this._sosForm ?? {}), trigger_sources: sources };
    this._sosError = null;
    this._saving = true;
    const draft = {
      sosDialog: { ...this._sosDialog, source },
      sosSourceForm: { ...this._sosSourceForm, id: source.id },
      sosForm: this._sosForm ? JSON.parse(JSON.stringify(this._sosForm)) : {},
      error: this._sosError,
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeSosDialog(); },
      reopen: (remembered, error) => {
        this._sosDialog = remembered?.sosDialog ?? this._sosDialog;
        this._sosSourceForm = remembered?.sosSourceForm ? { ...remembered.sosSourceForm } : this._sosSourceForm;
        if (remembered?.sosForm) this._sosForm = JSON.parse(JSON.stringify(remembered.sosForm));
        this._saving = false;
        this._dialogSaveFailed(error, "users.errors.saveFailed");
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("security_sos_sources", sources, null, {
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  async _deleteSosSource(source) {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    if (!await rubiseConfirm(this, t("common.deleteConfirm", { name: source.label || source.id }))) return;
    const previous = JSON.parse(JSON.stringify(this._sosForm?.trigger_sources ?? []));
    const sources = previous.filter(s => s.id !== source.id);
    this._sosForm = { ...(this._sosForm ?? {}), trigger_sources: sources };
    this._sosError = null;
    this._saving = true;
    this._dispatch("security_sos_sources", sources, null, {
      onSuccess: () => { this._saving = false; },
      onError: (error) => {
        this._sosForm = { ...(this._sosForm ?? {}), trigger_sources: previous };
        this._saving = false;
        this._sosError = formatLocalizedApiError(error, this.t, "errors.saveFailed");
      },
      onDiscard: () => {
        this._sosForm = { ...(this._sosForm ?? {}), trigger_sources: previous };
        this._saving = false;
      },
    });
  }

  hasUnsavedDraft() {
    return !!((this._sosDirty && !this._saving) || this._lockoutDirty);
  }

  discardUnsavedDraft() {
    this._sosDirty = false;
    this._lockoutDirty = false;
    this._sosForm = JSON.parse(JSON.stringify(this.config?.security?.sos ?? {}));
    this._lockoutForm = { ...(this.config?.security?.pin_lockout ?? {}) };
    this._sosError = null;
    this._lockoutError = null;
    this._saving = false;
  }

  async _completeFingerprintAdoption() {
    if (this._credentialBusy) return;
    const form = this._credentialForm ?? {};
    const dialog = this._credentialDialog;
    const t = this.t || ((key) => key);
    const userId = form.adopt_user_id || dialog?.user?.id;
    if (!form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    if (!userId) {
      this._credentialError = t("credentialManager.readers.chooseAdoptUser");
      return;
    }
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/enroll/adopt/complete", {
        user_id: userId,
        label: (form.label ?? "").trim(),
        admin_pin: form.admin_pin,
        enrollment_token: dialog?.enrollmentId
          || this._credentialEnrollmentSnapshot?.enrollment_token
          || this._credentialEnrollmentSnapshot?.enrollment_id,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialIdentityResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "users.errors.credentialStartFailed",
        { fingerprint: true },
      );
    } finally {
      if (this._credentialOperationOwnsScope(token)) this._credentialBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  async _saveCredentialEnroll() {
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const form = this._credentialForm ?? {};
    const t = this.t || ((key) => key);
    if (!dialog?.user || !dialog?.type) return;
    if (!form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    const fingerprintReader = dialog.type === "fingerprint"
      ? this._fingerprintEnrollmentReaders().find(reader => {
          const ref = this._readerRef(reader);
          return ref.reader_id === form.reader_id && ref.owner_incarnation_id === form.owner_incarnation_id;
        })
      : null;
    if (dialog.type === "fingerprint" && !fingerprintReader) {
      this._credentialError = t("credentialManager.readers.exactBindingRequired");
      return;
    }
    if (dialog.type !== "fingerprint" && !form.managed_device_id) {
      this._credentialError = t("users.errors.selectManagedPanel");
      return;
    }
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/enroll/start", {
        credential_type: dialog.type,
        user_id: dialog.user.id,
        ...(dialog.type === "fingerprint" ? {
          reader_id: form.reader_id,
          owner_incarnation_id: form.owner_incarnation_id,
          template_policy: form.template_policy || "fresh",
        } : {}),
        managed_device_id: form.managed_device_id,
        admin_pin: form.admin_pin,
        label: (form.label ?? "").trim(),
        ...(dialog.type === "fingerprint" && form.template_policy === "adopt"
          ? { user_id: "" }
          : { user_id: dialog.user.id }),
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialIdentityResponse(response);
      this._showEnrollmentProgress(dialog.user, dialog.type, response?.credential_enrollment);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "users.errors.credentialStartFailed",
        { fingerprint: dialog.type === "fingerprint" },
      );
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  _applyCredentialIdentityResponse(response) {
    const incomingEnrollment = response?.credential_enrollment;
    if (incomingEnrollment) this._applyEnrollmentSnapshot(incomingEnrollment);
    if (response?.credential_identity || response?.credential_enrollment) {
      this.config = {
        ...this.config,
        credential_identity: response?.credential_identity ?? this.config?.credential_identity,
        security_runtime: {
          ...(this.config?.security_runtime ?? {}),
          credential_enrollment: incomingEnrollment ?? this.config?.security_runtime?.credential_enrollment,
        },
      };
      this.requestUpdate();
      return;
    }
    this._requestReload();
  }

  _applyEnrollmentSnapshot(runtime) {
    if (!runtime || this._credentialDialog?.mode !== "enrollment_wizard" || this._credentialDialog?.step !== 4) return;
    const dialog = this._credentialDialog;
    const incomingId = runtime.enrollment_id || runtime.enrollment_token;
    if (!incomingId || incomingId !== dialog.enrollmentId) return;
    const current = this._credentialEnrollmentSnapshot || dialog.runtime || {};
    const terminal = new Set(["completed", "failed", "cancelled", "expired"]);
    if (terminal.has(current.state)) return;
    const rank = {
      starting: 0,
      waiting_first_scan: 1,
      waiting_for_scan: 1,
      waiting_for_adopt_match: 1,
      waiting_second_scan: 2,
      capturing: 2,
      verified_waiting_confirmation: 3,
      confirming: 4,
      finalizing: 3,
      waiting_for_adopt_assignment: 3,
      completed: 5,
      failed: 5,
      cancelled: 5,
      expired: 5,
    };
    if ((rank[runtime.state] ?? 0) < (rank[current.state] ?? 0)) return;
    this._credentialEnrollmentSnapshot = { ...current, ...runtime };
    this._credentialDialog = {
      ...dialog,
      runtime: this._credentialEnrollmentSnapshot,
    };
    this.requestUpdate();
  }

  _applyCredentialMutationResponse(response) {
    if (response?.credential_identity || response?.credential_enrollment) {
      this._applyCredentialIdentityResponse(response);
    }
    const t = this.t || (key => key);
    const partial = this._credentialMutationIsPartial(response);
    this._setCredentialNotice(
      t(partial ? "settingsSave.partialFailure" : "common.saved"),
      partial ? "warning" : "success",
    );
    this._requestReload();
  }

  _credentialMutationIsPartial(response) {
    const incomplete = new Set([
      "partial_failure", "failed", "outcome_unknown", "unavailable", "disabled",
    ]);
    return incomplete.has(String(response?.result || ""))
      || incomplete.has(String(response?.runtime_application?.status || ""));
  }

  _setCredentialNotice(message, type = "success") {
    this._credentialNotice = message;
    this._credentialNoticeType = type;
  }

  _credentialPhysicalCleanupIncomplete(response) {
    const cleanup = Array.isArray(response?.physical_cleanup)
      ? response.physical_cleanup
      : response?.physical_cleanup && typeof response.physical_cleanup === "object"
        ? [response.physical_cleanup]
        : [];
    return cleanup.some(item => item?.removed !== true);
  }

  async _saveTagEnrollmentStart() {
    if (this._credentialForm?.panel_device_id) return this._savePanelRegistrationStart();
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const form = this._credentialForm ?? {};
    const t = this.t || ((key) => key);
    if (!dialog?.user) return;
    if (!form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/tag_enrollment/start", {
        admin_pin: form.admin_pin,
        user_id: dialog.user.id,
        credential_id: dialog.identity?.credential_id || null,
        reader_id: form.reader_id || null,
        source_type: form.source_type || "home_assistant_tag",
        alias_kind: form.alias_kind || "home_assistant_tag",
        alias_format: form.alias_format || "ha_tag_id",
        normalization: form.normalization || "raw",
        credential_type: this._credentialReaderType(form.source_type, form.alias_format),
        label: (form.label ?? "").trim(),
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialIdentityResponse(response);
      this._showEnrollmentProgress(dialog.user, "tag_identity", response?.credential_enrollment);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(err, "users.errors.credentialStartFailed");
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  async _confirmTagEnrollment() {
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const form = this._credentialForm ?? {};
    const t = this.t || ((key) => key);
    if (!form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/tag_enrollment/confirm", {
        enrollment_id: dialog?.enrollmentId
          || this._credentialEnrollmentSnapshot?.enrollment_id
          || this.config?.security_runtime?.credential_enrollment?.enrollment_id,
        admin_pin: form.admin_pin,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._closeCredentialDialog();
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._tagEnrollmentApiError(err);
      this._credentialForm = { ...form, admin_pin: "" };
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  _openTagConfirmDialog() {
    const runtime = this._credentialEnrollmentSnapshot
      || this._credentialDialog?.runtime
      || this.config?.security_runtime?.credential_enrollment
      || {};
    this._credentialDialog = {
      ...(this._credentialDialog || {}),
      mode: "enrollment_wizard", step: 4, phase: "tag_confirm",
      enrollmentId: runtime.enrollment_id || runtime.enrollment_token,
      runtime,
    };
    this._credentialForm = { ...(this._credentialForm || {}), admin_pin: "" };
    this._credentialBusy = false;
    this._credentialError = null;
    if (this._credentialCountdownTimer) clearInterval(this._credentialCountdownTimer);
    this._credentialCountdownTimer = setInterval(() => this.requestUpdate(), 1000);
  }

  disconnectedCallback() {
    this._endCredentialScanTest();
    this._credentialLifecycleGeneration += 1;
    this._credentialOperationTokens.clear();
    if (this._credentialCountdownTimer) clearInterval(this._credentialCountdownTimer);
    this._credentialCountdownTimer = null;
    if (this._panelRegistrationTimer) clearInterval(this._panelRegistrationTimer);
    this._panelRegistrationTimer = null;
    this._credentialDialog = null;
    this._credentialForm = {};
    this._credentialCancelReturn = null;
    this._credentialEnrollmentSnapshot = null;
    this._credentialUtilityDialog = null;
    this._credentialActivityFilters = {};
    this._credentialConfirmAction = null;
    this._credentialConfirmReturnUtility = null;
    this._credentialConfirmError = null;
    this._credentialPolicyTest = { credential_id: "", reader_id: "", result: null, busy: false };
    this._credentialBusy = false;
    this._credentialStatusBusy = false;
    this._credentialPolicyBusy = false;
    this._credentialActivityBusy = false;
    this._credentialConfirmBusy = false;
    this._haTagReaderDiscoveryBusy = false;
    this._esphomeReaderDiscoveryBusy = false;
    this._credentialReaderOperations = {};
    this._credentialProtectionBusyAction = null;
    this._credentialProtectionBusyReaderId = null;
    this._dialog = null;
    this._form = {};
    this._sosDialog = null;
    this._sosSourceForm = {};
    this._saving = false;
    document.removeEventListener("pointerdown", this._credentialDocumentPointerDown, true);
    super.disconnectedCallback();
  }

  async _saveCredentialToggle() {
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const form = this._credentialForm || {};
    const t = this.t || ((key) => key);
    if (dialog?.mode !== "toggle" || !form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/toggle", {
        user_id: dialog.user.id,
        credential_type: dialog.credentialType,
        credential_id: dialog.credential.id,
        enabled: dialog.enabled,
        admin_pin: form.admin_pin,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._closeCredentialDialog();
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(err, "users.errors.credentialUpdateFailed");
      this._credentialForm = { ...form, admin_pin: "" };
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  _toggleTagIdentity(identity, enabled) {
    this._openIdentityAction(identity, enabled ? "enable" : "disable");
  }

  async _saveCredentialRemove() {
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const form = this._credentialForm ?? {};
    const t = this.t || ((key) => key);
    if (!dialog?.user || !dialog?.credential) return;
    if (!form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const path = dialog.credentialType === "rfid"
        ? "home_alarm/credentials/rfid/remove"
        : "home_alarm/credentials/fingerprint/remove";
      const response = await this.hass.callApi("POST", path, {
        user_id: dialog.user.id,
        credential_id: dialog.credential.id,
        admin_pin: form.admin_pin,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._closeCredentialDialog();
      this._applyCredentialMutationResponse(response);
      if (this._credentialPhysicalCleanupIncomplete(response)
          || this._credentialMutationIsPartial(response)) {
        this._setCredentialNotice(t("settingsSave.partialFailure"), "warning");
      }
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(err, "users.errors.credentialRemoveFailed");
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  async _saveCredentialCancel() {
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const runtime = this._credentialCancelReturn?.snapshot
      || this._credentialEnrollmentSnapshot
      || this.config?.security_runtime?.credential_enrollment
      || {};
    const t = this.t || ((key) => key);
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const path = runtime.type === "tag_identity"
        ? "home_alarm/credentials/tag_enrollment/cancel"
        : "home_alarm/credentials/enroll/cancel";
      const response = await this.hass.callApi("POST", path, {
        enrollment_token: this._credentialForm?.enrollment_token
          || runtime.enrollment_token
          || runtime.enrollment_id,
        admin_pin: this._credentialForm?.admin_pin || "",
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._closeCredentialDialog();
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(err, "users.errors.credentialCancelFailed");
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  async _saveTagAliasAction() {
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const form = this._credentialForm ?? {};
    const t = this.t || ((key) => key);
    if (!dialog?.alias || !dialog?.action) return;
    if (!form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    const path = dialog.action === "delete"
      ? "home_alarm/credentials/alias/delete"
      : "home_alarm/credentials/alias/revoke";
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const response = await this.hass.callApi("POST", path, {
        alias_id: dialog.alias.alias_id,
        admin_pin: form.admin_pin,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._closeCredentialDialog();
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(err, "users.errors.credentialRemoveFailed");
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  // ─────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────
  _managedSensorSourceSummary(sensor) {
    const t = this.t || ((key) => key);
    if (!sensor) return t("common.unknown");
    const bindings = sensor.bindings ?? [];
    const parts = [];
    if ((sensor.origin ?? "") === "rf_bridge" || sensor.sensor_type === "rf" || bindings.some(b => b.kind === "rf_bridge_event")) {
      parts.push(t("sensors.bindings.rfBridgeEvent"));
    }
    if (bindings.some(b => b.kind === "ha_entity_state")) {
      parts.push(t("sensors.bindings.entityBindings"));
    }
    if ((sensor.origin ?? "") === "external_event") {
      parts.push(t("sensors.external"));
    }
    parts.push(t("sensors.bindings.manualOnly"));
    return [...new Set(parts)].join(", ");
  }

  _sosSourceMeta(source) {
    const t = this.t || ((key) => key);
    const cfg = source?.config ?? {};
    const managedId = cfg.managed_sensor_id || (
      cfg.sensor_id && this.config?.sensor_manager?.sensors?.[cfg.sensor_id] ? cfg.sensor_id : ""
    );
    if (managedId) {
      return t("users.sos.sourceMetaManaged", {
        id: managedId,
        summary: this._managedSensorSourceSummary(this.config?.sensor_manager?.sensors?.[managedId]),
      });
    }
    return source.kind ?? t("users.sos.sourceMetaLegacy");
  }

  _temporaryStatusLabel(user) {
    const t = this.t || ((key) => key);
    const status = user?.temporary_access?.status || "unlimited";
    const key = `users.temporaryAccess.status.${status}`;
    const label = t(key);
    return label && label !== key ? label : status;
  }

  _renderTemporaryBadge(user) {
    const access = user?.temporary_access ?? {};
    const status = access.status || "unlimited";
    if (!access.enabled && status === "unlimited") return "";
    return html`<span class=${`badge badge-temp-${status}`}>${this._temporaryStatusLabel(user)}</span>`;
  }

  _renderTemporaryMeta(user) {
    const t = this.t || ((key) => key);
    const access = user?.temporary_access ?? {};
    const status = access.status || "unlimited";
    if (!access.enabled && status === "unlimited") return t("users.temporaryAccess.unlimited");
    if (status === "active" && access.ends_at) {
      return t("users.temporaryAccess.activeUntil", { time: this._formatTs(access.ends_at) });
    }
    if (status === "scheduled" && access.starts_at) {
      return t("users.temporaryAccess.startsAt", { time: this._formatTs(access.starts_at) });
    }
    if (status === "expired" && access.ends_at) {
      return t("users.temporaryAccess.expiredAt", { time: this._formatTs(access.ends_at) });
    }
    return this._temporaryStatusLabel(user);
  }

  _userMatchesFilter(user) {
    const filter = this._userFilter || "all";
    const status = this._userStatus(user);
    const locale = getFormattingLocale(this.language);
    const search = String(this._userSearch || "").trim().toLocaleLowerCase(locale);
    const matchesFilter = filter === "all"
      || (filter === "temporary" ? this._isTemporaryUser(user) : status === filter);
    if (!matchesFilter || !search) return matchesFilter;
    const t = this.t || ((key) => key);
    return [
      user?.name,
      formatUserRole(user?.role, t),
      this._userStatusLabel(status),
      this._isTemporaryUser(user) ? t("users.modern.temporary") : "",
    ].some(value => String(value || "").toLocaleLowerCase(locale).includes(search));
  }

  _userStatus(user) {
    if (user?.enabled === false) return "disabled";
    const status = String(user?.temporary_access?.status || "").toLowerCase();
    return ["scheduled", "expired"].includes(status) ? status : "active";
  }

  _userStatusLabel(status) {
    const t = this.t || ((key) => key);
    return t(`users.modern.status.${status}`);
  }

  _isTemporaryUser(user) {
    return user?.temporary_access?.enabled === true;
  }

  _credentialCounts(user) {
    const identities = this._credentialIdentities().filter(identity => identity.user_id === user?.id);
    const rfid = identities.filter(identity => identity.credential_type === "rfid").length;
    const fingerprints = identities.filter(identity => identity.credential_type === "fingerprint").length;
    const tags = identities.filter(identity => identity.credential_type === "tag").length;
    return { rfid, fingerprints, tags, total: rfid + fingerprints + tags };
  }

  _credentialIdentities() {
    return Array.isArray(this.config?.credential_identity?.identities)
      ? this.config.credential_identity.identities
      : [];
  }

  _openCredentialManager(userId = "all") {
    this._credentialUserFilter = userId || "all";
    if (this.credentialManagerMode) {
      this._credentialManagerTab = "credentials";
      return;
    }
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: { tab: "credential_manager" },
    }));
  }

  _toggleCredentialExpanded(credentialId) {
    const next = new Set(this._expandedCredentials || []);
    if (next.has(credentialId)) next.delete(credentialId);
    else next.add(credentialId);
    this._expandedCredentials = next;
  }

  _credentialMatches(identity) {
    const filter = this._credentialFilter || "all";
    const status = String(identity?.effective_status || "needs_attention");
    if (filter !== "all" && filter !== identity?.credential_type && filter !== status) return false;
    if (this._credentialUserFilter !== "all" && identity?.user_id !== this._credentialUserFilter) return false;
    if (this._credentialAttentionOnly && status !== "needs_attention") return false;
    const readerIds = [
      ...(identity?.aliases || []).map(alias => alias?.reader_id),
      ...(identity?.bindings || []).flatMap(binding => [binding?.reader_id, binding?.managed_device_id]),
    ].filter(Boolean);
    if (this._credentialReaderFilter !== "all" && !readerIds.includes(this._credentialReaderFilter)) return false;
    const sources = (identity?.aliases || []).flatMap(alias => [alias?.source, alias?.kind, alias?.format]).filter(Boolean);
    if (this._credentialSourceFilter !== "all" && !sources.includes(this._credentialSourceFilter)) return false;
    const search = String(this._credentialSearch || "").trim().toLocaleLowerCase(getFormattingLocale(this.language));
    if (!search) return true;
    return [
      identity?.label, identity?.user_name, identity?.credential_type,
    ].some(value => String(value || "").toLocaleLowerCase(getFormattingLocale(this.language)).includes(search));
  }

  // ── Tags that run actions, and Home Assistant's own ─────────────

  _actionTags() {
    return this.config?.sensor_manager?.recipes?.action_tags ?? [];
  }

  _actionTagStatus(tag) {
    if (tag.enabled === false) return "disabled";
    if (tag.operational_state && tag.operational_state !== "active") return "needs_attention";
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: this.hass?.config?.time_zone || undefined }).format(new Date());
    return tag.end_date && tag.end_date < today ? "expired" : "active";
  }

  _searchMatches(...values) {
    const locale = getFormattingLocale(this.language);
    const search = String(this._credentialSearch || "").trim().toLocaleLowerCase(locale);
    return !search || values.some(value => String(value || "").toLocaleLowerCase(locale).includes(search));
  }

  _actionTagMatches(tag) {
    const filter = this._credentialFilter || "all";
    const status = this._actionTagStatus(tag);
    if (!["all", "action_tag", status].includes(filter)) return false;
    if (this._credentialUserFilter !== "all" && !tag.user_ids?.includes(this._credentialUserFilter)) return false;
    if (this._credentialReaderFilter !== "all" && !tag.reader_ids?.includes(this._credentialReaderFilter)) return false;
    if (this._credentialSourceFilter !== "all") return false;
    if (this._credentialAttentionOnly && status !== "needs_attention") return false;
    return this._searchMatches(tag.name);
  }

  /** Home Assistant's tags that RUBISE uses for nothing yet. */
  _freeHomeAssistantTags() {
    const filtered = [
      this._credentialFilter, this._credentialUserFilter, this._credentialReaderFilter, this._credentialSourceFilter,
    ].some(value => value && value !== "all") || this._credentialAttentionOnly;
    return filtered ? [] : (this._homeAssistantTags || []).filter(tag => !tag.used_as && this._searchMatches(tag.name, tag.tag_id));
  }

  async _loadHomeAssistantTags() {
    if (this._homeAssistantTagsLoading) return;
    this._homeAssistantTagsLoading = true;
    try {
      const options = await this.hass.callApi("GET", "home_alarm/action_tags");
      this._homeAssistantTags = options?.home_assistant_tags || [];
      void addMissingHomeAssistantTags(this.hass, options);
    } catch (error) {
      console.warn("home_alarm: Home Assistant tags could not be loaded", error);
      // Say so: an empty group would look like there are none.
      this._homeAssistantTags = null;
    } finally {
      this._homeAssistantTagsLoading = false;
    }
  }

  _openRecipesTag(tag) {
    this._closeCredentialDialog();
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true, composed: true, detail: { tab: "recipes", section: "tags", tag },
    }));
  }

  async _openActionTagLabel(tag) {
    const token = this._beginCredentialOperation("tag-label");
    this._credentialError = null;
    try {
      const label = await loadTagLabel(this.hass, tag.id);
      if (this._credentialOperationIsCurrent(token)) this._tagLabel = label;
    } catch (error) {
      if (this._credentialOperationIsCurrent(token)) {
        this._credentialNoticeType = "error";
        this._credentialNotice = this._credentialApiErrorLabel(error, "credentialManager.actionTags.labelFailed");
      }
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  _makeTagPersonal(tag) {
    this._openAddCredentialPicker();
    this._credentialForm = { ...this._credentialForm, label: tag.name || "" };
  }

  _renderTagGroup(id, icon, title, summary, body) {
    const t = this.t || ((key) => key);
    const expanded = this._expandedCredentialUsers?.has(id) === true;
    const bodyId = `credential-group-${id.slice(1)}`;
    return html`<ha-card class="credential-user-group">
      <div class="credential-user-head tag-group">
        <div class="user-symbol" aria-hidden="true"><ha-icon icon=${icon}></ha-icon></div>
        <div class="user-heading"><div class="user-title-line"><h2>${title}</h2></div><div class="user-summary">${summary}</div></div>
        <div class="card-actions">
          <button class="expand-button" type="button" aria-expanded=${String(expanded)} aria-controls=${bodyId}
            aria-label=${t(expanded ? "users.modern.collapseUser" : "users.modern.expandUser", { name: title })}
            @click=${() => this._toggleCredentialUserExpanded(id)}><ha-icon icon=${expanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon></button>
        </div>
      </div>
      ${expanded ? html`<div id=${bodyId} class="credential-user-body">${body()}</div>` : ""}
    </ha-card>`;
  }

  _renderTagRow({ status = "", icon, name, badges = [], lines = [], actions = [] }) {
    return html`<ha-card class="canonical-credential ${status}"><div class="canonical-head">
      <div class="credential-symbol" aria-hidden="true"><ha-icon icon=${icon}></ha-icon></div>
      <div class="user-heading">
        <div class="user-title-line"><h2 dir="auto">${name}</h2>${badges}</div>
        ${lines.filter(Boolean).map(line => html`<div class="user-summary">${line}</div>`)}
      </div>
      <div class="card-actions">${actions.filter(Boolean).map(action => this._renderCredentialAction(action))}</div>
    </div></ha-card>`;
  }

  _renderActionTagGroup(tags) {
    const t = this.t || ((key) => key);
    const view = { t, hass: this.hass, config: this.config };
    return this._renderTagGroup(ACTION_TAGS, "mdi:gesture-tap-button", t("credentialManager.actionTags.title"),
      t("credentialManager.actionTags.count", { count: tags.length }),
      () => tags.map(tag => {
        const status = this._actionTagStatus(tag);
        return this._renderTagRow({
          status, icon: "mdi:tag-outline", name: tag.name,
          badges: html`<span class="status-badge ${status}">${this._credentialStatusLabel(status)}</span>`,
          lines: [
            tagDoes(tag, view).join(" · "),
            tagLastUsed(tag, { t, when: tag.last_run_at ? this._formatTs(tag.last_run_at) : "" }),
          ],
          actions: [
            { label: t("credentialManager.actionTags.edit"), icon: "mdi:pencil-outline", variant: "primary", onClick: () => this._openRecipesTag({ id: tag.id }) },
            tag.link?.type === "rubise" && { label: t("recipes.tags.label"), icon: "mdi:qrcode", onClick: () => this._openActionTagLabel(tag) },
          ],
        });
      }));
  }

  _renderHomeAssistantTagGroup(tags) {
    const t = this.t || ((key) => key);
    const failed = this._homeAssistantTags === null;
    return this._renderTagGroup(HOME_ASSISTANT_TAGS, "mdi:home-assistant", t("credentialManager.actionTags.homeAssistantTitle"),
      failed ? t("credentialManager.actionTags.loadFailed") : t("credentialManager.actionTags.count", { count: tags.length }),
      () => html`
        <div class="muted tag-group-note">${t(`credentialManager.actionTags.${failed ? "loadFailed" : "homeAssistantHelp"}`)}</div>
        ${tags.map(tag => this._renderTagRow({
          icon: "mdi:tag-outline", name: tag.name || tag.tag_id, lines: [tag.name && tag.tag_id],
          actions: [
            { label: t("credentialManager.actionTags.giveActions"), icon: "mdi:gesture-tap-button", onClick: () => this._openRecipesTag({ homeAssistantTag: { id: tag.tag_id, name: tag.name } }) },
            { label: t("credentialManager.actionTags.makePersonal"), icon: "mdi:account-key", onClick: () => this._makeTagPersonal(tag) },
          ],
        }))}`);
  }

  _toggleCredentialUserExpanded(userId) {
    const next = new Set(this._expandedCredentialUsers || []);
    if (next.has(userId)) next.delete(userId);
    else next.add(userId);
    this._expandedCredentialUsers = next;
  }

  async _openCredentialActivityDialog() {
    this._credentialError = null;
    this._credentialUtilityDialog = "activity";
    this._credentialActivityFilters = {
      ...(this._credentialActivityFilters || {}),
      admin_pin: "",
    };
    this._credentialActivityPage = 1;
    await this._loadCredentialActivity();
  }

  async _loadCredentialActivity() {
    const token = this._beginCredentialOperation("credential-activity");
    this._credentialActivityBusy = true;
    this._credentialError = null;
    try {
      const params = new URLSearchParams({ page: String(this._credentialActivityPage || 1), page_size: "20" });
      for (const [key, value] of Object.entries(this._credentialActivityFilters || {})) {
        if (key === "admin_pin") continue;
        if (String(value || "").trim()) params.set(key, value);
      }
      const response = await this.hass.callApi("GET", `home_alarm/credential_activity?${params}`);
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialActivityRows = response?.records || [];
      this._credentialActivityTotal = Number(response?.total || 0);
      this._credentialActivityPages = Number(response?.pages || 1);
      this._credentialError = null;
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.activityLoadFailed",
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._credentialActivityBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  async _mutateCredentialActivity(action) {
    const adminPin = String(this._credentialActivityFilters?.admin_pin || "").trim();
    if (!adminPin) {
      throw new Error((this.t || (key => key))("users.errors.adminPinRequired"));
    }
    this._credentialActivityFilters = {
      ...(this._credentialActivityFilters || {}),
      admin_pin: "",
    };
    const token = this._beginCredentialOperation("credential-activity-mutation");
    try {
      await this.hass.callApi("POST", "home_alarm/credential_activity", {
        action,
        admin_pin: adminPin,
        filters: Object.fromEntries(Object.entries(this._credentialActivityFilters || {}).filter(([key]) => key !== "admin_pin")),
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialActivityPage = 1;
      await this._loadCredentialActivity();
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.activityCleanupFailed",
      );
      throw err;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  _openCredentialTestDialog() {
    this._credentialPolicyTest = { credential_id: "", reader_id: "", result: null, busy: false };
    const readers = this._credentialTestReaders();
    this._credentialScanTest = { reader_id: readers.length === 1 ? readers[0].reader_id : "" };
    this._credentialUtilityDialog = "test";
  }

  _credentialTestReaders() {
    return (this.config?.credential_identity?.readers || [])
      .filter(reader => reader.lifecycle_state === "active" && reader.enabled !== false);
  }

  async _startCredentialScanTest() {
    const dialog = this._credentialScanTest;
    if (!dialog?.reader_id || dialog.busy || dialog.state?.active) return;
    const starting = { reader_id: dialog.reader_id, busy: true };
    this._credentialScanTest = starting;
    try {
      const state = await this.hass.callApi("POST", "home_alarm/credential_scan_test", {
        action: "start",
        reader_id: dialog.reader_id,
      });
      if (this._credentialScanTest !== starting) {
        // The dialog closed while the test was starting.
        this._stopCredentialScanTestOnServer(state?.test_id);
        return;
      }
      this._credentialScanTest = { reader_id: dialog.reader_id, state };
      this._credentialScanTimer = setInterval(() => this._refreshCredentialScanTest(), 1000);
    } catch (err) {
      if (this._credentialScanTest !== starting) return;
      this._credentialScanTest = {
        reader_id: dialog.reader_id,
        error: this._credentialApiErrorLabel(err, "credentialManager.test.failed"),
      };
    }
  }

  async _refreshCredentialScanTest() {
    const testId = this._credentialScanTest?.state?.test_id;
    if (!testId || this._credentialScanPolling) return;
    this._credentialScanPolling = true;
    let update;
    try {
      const state = await this.hass.callApi(
        "GET", `home_alarm/credential_scan_test?test_id=${encodeURIComponent(testId)}`,
      );
      // A restart forgets the test; keep the results that were already shown.
      update = { error: null, state: state?.test_id ? state : { ...this._credentialScanTest?.state, active: false } };
    } catch (err) {
      update = { error: this._credentialApiErrorLabel(err, "credentialManager.test.failed") };
    } finally {
      this._credentialScanPolling = false;
    }
    if (this._credentialScanTest?.state?.test_id !== testId || !this._credentialScanTest.state.active) return;
    this._credentialScanTest = { ...this._credentialScanTest, ...update };
    if (!this._credentialScanTest.state.active) this._clearCredentialScanTimer();
  }

  _clearCredentialScanTimer() {
    clearInterval(this._credentialScanTimer);
    this._credentialScanTimer = null;
  }

  _stopCredentialScanTestOnServer(testId) {
    if (!testId) return;
    // If this request is lost, the server ends the test by itself in seconds.
    Promise.resolve(this.hass?.callApi("POST", "home_alarm/credential_scan_test", { action: "stop", test_id: testId }))
      .catch(() => {});
  }

  _stopCredentialScanTest() {
    const test = this._credentialScanTest;
    if (!test?.state?.active) return;
    this._clearCredentialScanTimer();
    this._credentialScanTest = { ...test, error: null, state: { ...test.state, active: false, end_reason: "stopped" } };
    this._stopCredentialScanTestOnServer(test.state.test_id);
  }

  _endCredentialScanTest() {
    this._stopCredentialScanTest();
    this._credentialScanTest = null;
  }

  _credentialScanReasonLabel(reason) {
    const t = this.t || ((key) => key);
    const code = String(reason || "");
    const key = {
      credential_disabled: "credentialDisabled",
      user_disabled: "userDisabled",
      credential_kind_not_allowed_for_reader: "credentialKind",
      role_not_allowed_for_reader: "role",
      credential_not_allowed_on_reader: "credentialReader",
      reader_not_trusted_for_direct_action: "reader",
      direct_action_missing: "action",
      credential_action_not_allowed: "action",
      role_permission_denied: "action",
      reader_cannot_verify_composite: "tagContent",
      tag_content_changed: "tagContent",
      credential_scan_replayed: "tagContent",
      credential_value_missing: "tagContent",
      invalid_uid: "tagContent",
      invalid_rfid_uid: "tagContent",
      tag_not_for_this_reader: "tagReader",
      tag_needs_attention: "tagLimits",
      tag_paused: "tagLimits",
      tag_unavailable: "tagLimits",
      tag_expired: "tagLimits",
      tag_outside_schedule: "tagLimits",
      tag_wrong_mode: "tagLimits",
    }[code]
      || (code.startsWith("temporary_access") ? "access" : "")
      || (code.startsWith("reader_") ? "reader" : "")
      || (/^(?:ndef|tag)_/.test(code) ? "tagContent" : "")
      // These just mean "not recognized", which the result already says.
      || (["unknown_credential", "unknown_fingerprint", "fingerprint_unmatched", "fingerprint_invalid"].includes(code) ? "" : "fingerprintModule");
    return key ? t(`credentialManager.test.reasons.${key}`) : "";
  }

  _renderCredentialScanResult(result) {
    const t = this.t || ((key) => key);
    const [tone, icon, title] = !result.recognized
      ? ["refused", "mdi:help-circle-outline", "notRecognized"]
      : result.allowed ? ["ready", "mdi:check-circle-outline", "recognized"] : ["needs_attention", "mdi:cancel", "refused"];
    const outcome = [
      result.behavior === "direct_action" ? this._policyLabel(result.action) : result.behavior && this._policyLabel(result.behavior),
      result.pin_required && this._policyLabel("credential_then_pin"),
    ].filter(Boolean).join(" · ");
    const reason = result.reason ? this._credentialScanReasonLabel(result.reason) : "";
    const details = [
      this._credentialTypeLabel(result.credential_type), result.credential_label, result.masked_value, this._formatTs(result.ts),
    ].filter(Boolean).join(" · ");
    return html`<li class="credential-test-result ${tone}"><ha-icon icon=${icon} aria-hidden="true"></ha-icon><div>
      <strong>${t(`credentialManager.test.${title}`)}${result.user_name ? ` · ${result.user_name}` : ""}</strong>
      ${reason ? html`<div>${reason}</div>` : ""}
      ${outcome ? html`<div>${t("credentialManager.test.outcome", { result: outcome })}</div>` : ""}
      <span class="muted">${details}</span>
    </div></li>`;
  }

  _renderCredentialScanTest() {
    const t = this.t || ((key) => key);
    const test = this._credentialScanTest || {};
    const { state } = test;
    const active = Boolean(state?.active);
    const seconds = Number(state?.remaining_seconds) || 0;
    return html`<div class="credential-scan-test">
      <ha-alert alert-type="info">${t("credentialManager.test.scanHelp")}</ha-alert>
      <label><span>${t("credentialManager.labels.reader")}</span><select class="ha-select" ?disabled=${active || test.busy} @change=${event => { this._credentialScanTest = { reader_id: event.target.value }; }}><option value="">${t("credentialManager.labels.chooseReader")}</option>${this._credentialTestReaders().map(reader => html`<option value=${reader.reader_id} ?selected=${reader.reader_id === test.reader_id}>${reader.name} · ${this._readerSourceLabel(reader.source_type)}</option>`)}</select></label>
      <div class="card-actions">${active
        ? this._renderCredentialAction({ label: t("credentialManager.test.stop"), icon: "mdi:stop", onClick: this._stopCredentialScanTest })
        : this._renderCredentialAction({ label: t("credentialManager.test.start"), icon: "mdi:contactless-payment", variant: "primary", busy: test.busy, disabled: !test.reader_id, onClick: this._startCredentialScanTest })}</div>
      ${test.error ? html`<ha-alert alert-type="error">${test.error}</ha-alert>` : ""}
      ${active ? html`<div role="timer">${t("credentialManager.test.waiting", { time: `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}` })}</div>` : ""}
      <div class="credential-scan-test" aria-live="polite">
        ${state && !active ? html`<div>${t(state.end_reason === "alarm_not_disarmed" ? "credentialManager.test.endedArmed" : "credentialManager.test.ended")}</div>` : ""}
        ${state?.results?.length ? html`<ul class="credential-scan-results">${state.results.map(result => this._renderCredentialScanResult(result))}</ul>` : ""}
      </div>
    </div>`;
  }

  async _runCredentialPolicyTest() {
    const state = this._credentialPolicyTest || {};
    if (!state.credential_id || !state.reader_id || state.busy) return;
    const token = this._beginCredentialOperation("credential-policy-test");
    this._credentialPolicyTest = { ...state, busy: true, result: null };
    try {
      const result = await this.hass.callApi("POST", "home_alarm/credential_policy_test", {
        credential_id: state.credential_id,
        reader_id: state.reader_id,
      });
      if (!this._credentialOperationIsCurrent(token)
        || this._credentialPolicyTest?.credential_id !== state.credential_id
        || this._credentialPolicyTest?.reader_id !== state.reader_id) return;
      this._credentialPolicyTest = { ...state, busy: false, result };
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialPolicyTest = {
        ...state,
        busy: false,
        result: {
          error: this._credentialApiErrorLabel(err, "credentialManager.errors.policyTestFailed"),
        },
      };
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  async _testCredentialIdentity(identity) {
    const t = this.t || ((key) => key);
    const token = this._beginCredentialOperation(`credential-identity-test:${identity.credential_id}`);
    this._credentialTestResults = {
      ...(this._credentialTestResults || {}),
      [identity.credential_id]: { pending: true },
    };
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials", {
        action: "test_identity",
        credential_id: identity.credential_id,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialTestResults = {
        ...(this._credentialTestResults || {}),
        [identity.credential_id]: response?.test_result || { ready: false, status: "needs_attention" },
      };
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialTestResults = {
        ...(this._credentialTestResults || {}),
        [identity.credential_id]: {
          error: this._credentialApiErrorLabel(err, "users.credentialsManager.testFailed"),
        },
      };
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  /** The page's own add button: a tag can also run actions instead. */
  _openAddTagPicker() {
    this._openAddCredentialPicker();
    this._credentialDialog = { ...this._credentialDialog, asksPurpose: true };
  }

  _openAddCredentialPicker() {
    const firstUserId = this._credentialUserFilter !== "all"
      ? this._credentialUserFilter
      : this.config?.users?.[0]?.id || "";
    this._credentialDialog = { mode: "enrollment_wizard", step: 1, phase: "credential" };
    this._credentialForm = { user_id: firstUserId, credential_type: "tag" };
    this._credentialError = null;
  }

  /** Same wizard, with the first free Alarm Panel chosen as the scanner. */
  _openPanelScanPicker() {
    this._openAddCredentialPicker();
    this._credentialForm = { ...this._credentialForm, credential_type: "tag", prefer_panel: true };
  }

  _continueCredentialAdd() {
    if (this._credentialForm?.runs_actions) {
      this._openRecipesTag({});
      return;
    }
    const user = (this.config?.users || []).find(row => row.id === this._credentialForm?.user_id);
    if (!user) {
      this._credentialError = (this.t || (key => key))("users.credentialsManager.chooseUserError");
      return;
    }
    const type = this._credentialForm?.credential_type || "tag";
    if (type === "tag") this._openTagEnrollmentDialog(user, null, {
      preferPanel: Boolean(this._credentialForm?.prefer_panel), label: this._credentialForm?.label || "",
    });
    else this._openCredentialEnrollDialog(user, type);
  }

  _credentialWizardBack() {
    const dialog = this._credentialDialog;
    if (dialog?.mode !== "enrollment_wizard" || dialog.step <= 1 || dialog.step >= 4) return;
    this._credentialError = null;
    this._credentialDialog = { ...dialog, step: dialog.step - 1, phase: dialog.step - 1 === 1 ? "credential" : "details" };
  }

  async _credentialWizardContinue() {
    const dialog = this._credentialDialog;
    if (dialog?.mode !== "enrollment_wizard" || dialog.step !== 2 || this._credentialBusy) return;
    const form = this._credentialForm || {};
    const t = this.t || ((key) => key);
    if (dialog.type === "fingerprint" && (!form.reader_id || !form.owner_incarnation_id)) {
      this._credentialError = t("credentialManager.readers.exactBindingRequired");
      return;
    }
    if (dialog.type !== "fingerprint" && dialog.type !== "tag" && !form.managed_device_id) {
      this._credentialError = t("users.errors.selectManagedPanel");
      return;
    }
    const token = this._beginCredentialOperation("credential-wizard-continue", dialog);
    this._credentialError = null;
    this._credentialBusy = true;
    try {
      if (dialog.type === "fingerprint") {
        await this._loadFingerprintEnrollmentPreflight({
          reader_id: form.reader_id,
          owner_incarnation_id: form.owner_incarnation_id,
          managed_device_id: form.managed_device_id,
        });
      }
      if (!this._credentialOperationIsCurrent(token)) return;
      if (this._credentialDialog?.mode === "enrollment_wizard" && this._credentialDialog?.step === 2) {
        this._credentialDialog = { ...this._credentialDialog, step: 3, phase: "review" };
      }
    } finally {
      if (this._credentialOperationOwnsScope(token)) this._credentialBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  _renderCredentialWizardSteps(step) {
    const t = this.t || ((key) => key);
    const labels = [
      t("credentialManager.labels.credential"),
      t("credentialManager.labels.reader"),
      t("credentialManager.labels.review"),
      t("users.credentialEnrollment"),
    ];
    return html`<div class="credential-wizard-steps" aria-label=${t("users.credentialEnrollment")}>
      ${labels.map((label, index) => html`<div class="credential-wizard-step ${index + 1 === step ? "current" : index + 1 < step ? "complete" : ""}" aria-current=${index + 1 === step ? "step" : undefined}>
        <span class="credential-wizard-step-index">${index + 1 < step ? "✓" : index + 1}</span><span>${label}</span>
      </div>`)}
    </div>`;
  }

  _openIdentityAction(identity, action, extra = {}) {
    const systemBehavior = this.config?.credential_identity?.authorization_defaults?.behavior || "authorize_next_action";
    this._credentialDialog = { mode: "identity_action", identity, action, ...extra };
    this._credentialForm = action === "policy" ? {
      admin_pin: "",
      default_behavior: identity.default_behavior && identity.default_behavior !== "inherit"
        ? identity.default_behavior
        : systemBehavior,
      authorization_window_seconds: identity.authorization_window_seconds || 30,
      grant_scope: identity.grant_scope || "linked_control_surface",
      control_surface_ids: [...(identity.control_surface_ids || [])],
      direct_action_type: identity.direct_action_type || "single",
      direct_action: identity.direct_action || "arm_away",
      state_aware_arm_action: identity.state_aware_arm_action || "arm_away",
    } : {
      admin_pin: "",
      delete_physical_template: action === "delete" && identity?.credential_type === "fingerprint",
    };
    this._credentialError = null;
    this._credentialBusy = false;
  }

  async _saveIdentityAction() {
    if (this._credentialBusy) return;
    const dialog = this._credentialDialog;
    const form = this._credentialForm || {};
    const t = this.t || ((key) => key);
    if (!dialog?.identity || !form.admin_pin) {
      this._credentialError = t("users.errors.adminPinRequired");
      return;
    }
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const bindingAction = dialog.action === "binding_enable" || dialog.action === "binding_disable";
      const payload = {
        action: bindingAction
          ? "set_binding_enabled"
          : dialog.action === "delete" ? "delete_identity"
            : dialog.action === "policy" ? "update_identity" : "set_identity_enabled",
        credential_id: dialog.identity.credential_id,
        admin_pin: form.admin_pin,
      };
      if (dialog.action === "delete" && dialog.identity?.credential_type === "fingerprint") {
        payload.delete_physical_template = form.delete_physical_template !== false;
      }
      if (bindingAction) {
        payload.binding_id = dialog.binding?.binding_id;
        payload.enabled = dialog.action === "binding_enable";
      } else if (dialog.action === "policy") {
        payload.default_behavior = form.default_behavior;
        payload.authorization_window_seconds = Number(form.authorization_window_seconds);
        payload.grant_scope = form.grant_scope;
        payload.control_surface_ids = form.control_surface_ids || [];
        payload.direct_action_type = form.direct_action_type;
        payload.direct_action = form.direct_action;
        payload.state_aware_arm_action = form.state_aware_arm_action;
      } else if (dialog.action !== "delete") {
        payload.enabled = dialog.action === "enable";
      }
      const response = await this.hass.callApi("POST", "home_alarm/credentials", payload);
      if (!this._credentialOperationIsCurrent(token)) return;
      this._closeCredentialDialog();
      this._applyCredentialMutationResponse(response);
      if (this._credentialPhysicalCleanupIncomplete(response)) {
        this._setCredentialNotice(t("settingsSave.partialFailure"), "warning");
      }
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(err, "users.errors.credentialUpdateFailed");
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  _credentialTypeLabel(type) {
    const t = this.t || ((key) => key);
    return t(`users.credentialsManager.types.${type || "tag"}`);
  }

  _credentialStatusLabel(status) {
    const t = this.t || ((key) => key);
    return t(`users.credentialsManager.status.${status || "needs_attention"}`);
  }

  _toggleUserExpanded(userId) {
    const next = new Set(this._expandedUsers || []);
    if (next.has(userId)) next.delete(userId);
    else next.add(userId);
    this._expandedUsers = next;
  }

  _sortUsers(users) {
    const roleRank = { admin: 0, user: 1, guest: 2 };
    const statusRank = { active: 0, scheduled: 1, expired: 2, disabled: 3 };
    return [...users].sort((left, right) => {
      const statusDelta = statusRank[this._userStatus(left)] - statusRank[this._userStatus(right)];
      if (statusDelta) return statusDelta;
      if (this._userStatus(left) === "active") {
        const roleDelta = (roleRank[left.role] ?? 9) - (roleRank[right.role] ?? 9);
        if (roleDelta) return roleDelta;
      }
      return String(left.name || "").localeCompare(
        String(right.name || ""),
        getFormattingLocale(this.language),
        { sensitivity: "base" },
      );
    });
  }

  _renderBadge(user) {
    const t = this.t || ((key) => key);
    const roleLabel = formatUserRole(user.role, t);
    const disabled  = user.enabled === false;
    const cls       = `badge badge-${user.role}${disabled ? " badge-disabled" : ""}`;
    return html`
      <span class=${cls}>${disabled ? t("common.disabled") : roleLabel}</span>
      ${this._renderTemporaryBadge(user)}
    `;
  }

  _renderCredentialItem(user, credentialType, credential) {
    const enabled = credential.enabled !== false;
    const t = this.t || ((key) => key);
    const title = credential.label || (
      credentialType === "rfid"
        ? (credential.uid_masked || t("users.credentialsPanel.rfidTag"))
        : t("users.credentialsPanel.finger", { id: credential.finger_id })
    );
    const meta = [];
    if (credentialType === "rfid") {
      meta.push(credential.uid_masked || t("users.credentialsPanel.maskedUidUnavailable"));
    } else {
      meta.push(t("users.credentialsPanel.panel", { id: credential.managed_device_id || t("common.unknown") }));
      meta.push(t("users.credentialsPanel.finger", { id: credential.finger_id ?? "?" }));
      if (credential.last_confidence != null) meta.push(t("users.credentialsPanel.confidence", { value: credential.last_confidence }));
    }
    meta.push(t("users.credentialsPanel.created", { value: this._formatTs(credential.created_at) }));
    meta.push(t("users.credentialsPanel.lastUsed", { value: this._formatTs(credential.last_used_at) }));
    return html`
      <div class="credential-item">
        <div class="credential-main">
          <div class="credential-name">
            <span>${title}</span>
            <span class="pill ${enabled ? "pill-enabled" : "pill-disabled"}">${enabled ? t("common.enabled") : t("common.disabled")}</span>
          </div>
          <div class="credential-meta">${meta.join(" • ")}</div>
        </div>
        <div class="credential-buttons">
          ${this._renderCredentialAction({ label: enabled ? t("common.disable") : t("common.enable"), icon: enabled ? "mdi:pause-circle-outline" : "mdi:play-circle-outline", compact: true, onClick: () => this._openCredentialToggleDialog(user, credentialType, credential, !enabled) })}
          ${this._renderCredentialAction({ label: t("common.remove"), icon: "mdi:delete-outline", variant: "danger", compact: true, onClick: () => this._openCredentialRemoveDialog(user, credentialType, credential) })}
        </div>
      </div>
    `;
  }

  _userTagIdentities(user) {
    const identities = this.config?.credential_identity?.identities ?? [];
    return identities.filter(identity => identity.user_id === user.id);
  }

  /** Who and where. Steps such as "cancelled" have no reader, so none is named. */
  _filterActivityByCredential(value) {
    const allActionTags = value === ACTION_TAGS;
    this._credentialActivityFilters = {
      ...this._credentialActivityFilters,
      credential_id: allActionTags ? "" : value,
      credential_type: allActionTags ? "action_tag" : "",
    };
  }

  _credentialActivitySubject(entry) {
    const t = this.t || ((key) => key);
    const actionTag = entry.credential_type === "action_tag" ? entry.credential_label : "";
    const user = entry.user_name
      || (entry.user_id && (this.config?.users ?? []).find(row => row.id === entry.user_id)?.name)
      || (actionTag ? "" : t("credentialManager.labels.unknownUser"));
    const enrollmentStep = String(entry.action || "").startsWith("credential_enrollment_");
    const reader = entry.reader_name || this._readerLabel(entry.reader_id)
      || (enrollmentStep ? "" : t("credentialManager.labels.unknownReader"));
    return [actionTag, user, reader].filter(Boolean).join(" · ");
  }

  _readerLabel(readerId) {
    if (!readerId) return "";
    const reader = (this.config?.credential_identity?.readers ?? []).find(row => row.reader_id === readerId);
    return reader?.name || reader?.reader_id || readerId;
  }

  _tagEnrollmentErrorLabel(reason, reader = null) {
    const t = this.t || ((key) => key);
    if (reason === "wrong_reader" && reader?.name) {
      return t(
        `users.credentialsPanel.enrollmentErrors.${reader.enabled === false ? "wrong_reader_disabled" : "wrong_reader_named"}`,
        { reader: reader.name },
      );
    }
    for (const group of ["enrollmentErrors", "confirmErrors"]) {
      const key = `users.credentialsPanel.${group}.${reason}`;
      const label = t(key);
      if (label && label !== key) return label;
    }
    return t("credentialManager.errors.enrollmentFailed");
  }

  _credentialApiErrorLabel(err, fallbackKey, { fingerprint = false } = {}) {
    const t = this.t || ((key) => key);
    let reason = typeof err === "string"
      ? err
      : err?.body?.runtime?.reason || err?.body?.error || err?.error || err?.message || "";
    if (typeof err?.body === "string") {
      try {
        const parsed = JSON.parse(err.body);
        reason = parsed?.runtime?.reason || parsed?.error || reason;
      } catch (_ignored) {
        // An HTML/network error body is deliberately not shown to the user.
      }
    }
    let code = String(reason || "").trim();
    if (code === "Another credential enrollment is already active") code = "enrollment_active";
    if (fingerprint && code) {
      const specific = this._fingerprintReasonLabel(code);
      const unknown = t("credentialManager.fingerprintProtection.states.unknown");
      if (specific && specific !== unknown) return specific;
    }
    const candidates = [
      code.includes(".") ? code : "",
      code ? `users.errors.${code}` : "",
      code ? `users.credentialsPanel.confirmErrors.${code}` : "",
      code ? `users.credentialsPanel.enrollmentErrors.${code}` : "",
      code ? `credentialManager.errors.${code}` : "",
    ].filter(Boolean);
    for (const key of candidates) {
      const label = t(key);
      if (typeof label === "string" && label && label !== key) return label;
    }
    return t(fallbackKey);
  }

  _tagEnrollmentApiError(err) {
    const t = this.t || ((key) => key);
    let reason = err?.body?.error || err?.error || err?.message || "";
    if (typeof err?.body === "string") {
      try { reason = JSON.parse(err.body)?.error || reason; } catch (_ignored) { /* use fallback */ }
    }
    const key = `users.credentialsPanel.confirmErrors.${reason}`;
    const label = t(key);
    return label && label !== key ? label : t("users.credentialsPanel.confirmTagFailed");
  }

  _enrollmentRemaining(expiresAt) {
    const t = this.t || ((key) => key);
    const expiry = new Date(expiresAt || "").getTime();
    if (!Number.isFinite(expiry)) return t("common.unknown");
    const seconds = Math.max(0, Math.ceil((expiry - Date.now()) / 1000));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  }

  _renderTagIdentityItem(identity) {
    const t = this.t || ((key) => key);
    const enabled = identity.enabled !== false && identity.revoked !== true;
    const aliases = Array.isArray(identity.aliases) ? identity.aliases : [];
    const meta = [
      t("users.credentialsPanel.created", { value: this._formatTs(identity.created_at) }),
      t("users.credentialsPanel.lastUsed", { value: this._formatTs(identity.last_used_at) }),
    ];
    return html`
      <div class="credential-item">
        <div class="credential-main">
          <div class="credential-name">
            <span>${identity.label || t("users.credentialsPanel.tagIdentity")}</span>
            <span class="pill ${enabled ? "pill-enabled" : "pill-disabled"}">${enabled ? t("common.enabled") : t("common.disabled")}</span>
          </div>
          <div class="credential-meta">${meta.join(" • ")}</div>
          <div class="credential-meta">
            ${aliases.length ? aliases.map(alias => {
              const aliasEnabled = alias.enabled !== false && alias.revoked !== true;
              const readerLabel = this._readerLabel(alias.reader_id);
              return html`
                <div class="credential-name" style="margin-top:8px">
                  <span>${alias.masked_value || t("users.credentialsPanel.maskedUidUnavailable")}</span>
                  <span class="pill">${alias.kind || alias.format || t("common.unknown")}</span>
                  ${readerLabel ? html`<span class="pill">${readerLabel}</span>` : ""}
                  <span class="pill ${aliasEnabled ? "pill-enabled" : "pill-disabled"}">
                    ${alias.revoked ? t("users.credentialsPanel.revoked") : aliasEnabled ? t("common.enabled") : t("common.disabled")}
                  </span>
                  ${alias.verified === false ? html`<span class="pill pill-disabled">${t("users.credentialsPanel.unverified")}</span>` : ""}
                </div>
                <div class="credential-buttons" style="justify-content:flex-start;margin-top:6px">
                  ${this._renderCredentialAction({ label: t("users.credentialsPanel.revokeAlias"), icon: "mdi:link-off", compact: true, disabled: alias.revoked === true, onClick: () => this._openTagAliasActionDialog(identity, alias, "revoke") })}
                  ${this._renderCredentialAction({ label: t("users.credentialsPanel.deleteAlias"), icon: "mdi:delete-outline", variant: "danger", compact: true, onClick: () => this._openTagAliasActionDialog(identity, alias, "delete") })}
                </div>
              `;
            }) : html`<div>${t("users.credentialsPanel.noTagAliases")}</div>`}
          </div>
        </div>
        <div class="credential-buttons">
          ${identity.revoked === true ? "" : this._renderCredentialAction({ label: t("users.credentialsPanel.linkAlias"), icon: "mdi:link-plus", compact: true, onClick: () => this._openTagEnrollmentDialog({ id: identity.user_id, name: identity.user_name }, identity) })}
          ${identity.revoked === true ? "" : this._renderCredentialAction({ label: enabled ? t("common.disable") : t("common.enable"), icon: enabled ? "mdi:pause-circle-outline" : "mdi:play-circle-outline", compact: true, onClick: () => this._toggleTagIdentity(identity, !enabled) })}
        </div>
      </div>
    `;
  }

  _renderCredentialPanel(user) {
    const t = this.t || ((key) => key);
    const runtime = this.config?.security_runtime?.credential_enrollment ?? {};
    const enrollmentActive = runtime.active === true;
    const rfid = Array.isArray(user.rfid_tags) ? user.rfid_tags : [];
    const fingerprints = Array.isArray(user.fingerprints) ? user.fingerprints : [];
    const canonicalIdentities = this._userTagIdentities(user);
    const rfidIdentities = canonicalIdentities.filter(identity => identity.credential_type === "rfid");
    const tagIdentities = canonicalIdentities.filter(identity => identity.credential_type === "tag");
    const total = rfid.length + fingerprints.length + rfidIdentities.length + tagIdentities.length;
    return html`
      <div class="credential-panel">
        <div class="credential-header">
          <div>
            <div class="credential-title">${t("users.credentials")}</div>
            <div class="credential-subtitle">${t("users.credentialsPanel.help")}</div>
            <div class="credential-subtitle">${t("users.temporaryAccess.credentialsFollow")}</div>
          </div>
          <div class="credential-actions">
            ${this._renderCredentialAction({ label: `${t("users.credentialsPanel.addTag")} / ${t("users.credentialsPanel.addRfid")}`, icon: "mdi:nfc", disabled: enrollmentActive, onClick: () => this._openTagEnrollmentDialog(user) })}
            ${this._renderCredentialAction({ label: t("users.credentialsPanel.addFingerprint"), icon: "mdi:fingerprint", disabled: enrollmentActive, onClick: () => this._openCredentialEnrollDialog(user, "fingerprint") })}
          </div>
        </div>
        ${total === 0 ? html`
          <div class="credential-empty">
            <strong>${t("users.modern.noCredentials")}</strong><br>
            ${t("users.modern.noCredentialsHelp")}
          </div>
        ` : html`<div class="credential-groups">
          ${rfid.length || rfidIdentities.length ? html`<div class="credential-group">
            <div class="credential-group-head">
              <span>${t("users.credentialsPanel.rfidTags")}</span>
              <span class="credential-count">${rfid.length + rfidIdentities.length}</span>
            </div>
            ${rfid.map(tag => this._renderCredentialItem(user, "rfid", tag))}
            ${rfidIdentities.map(identity => this._renderTagIdentityItem(identity))}
          </div>` : ""}
          ${fingerprints.length ? html`<div class="credential-group">
            <div class="credential-group-head">
              <span>${t("users.credentialsPanel.fingerprints")}</span>
              <span class="credential-count">${fingerprints.length}</span>
            </div>
            ${fingerprints.map(fp => this._renderCredentialItem(user, "fingerprint", fp))}
          </div>` : ""}
          ${tagIdentities.length ? html`<div class="credential-group">
            <div class="credential-group-head">
              <span>${t("users.credentialsPanel.tagIdentities")}</span>
              <span class="credential-count">${tagIdentities.length}</span>
            </div>
            ${tagIdentities.map(identity => this._renderTagIdentityItem(identity))}
          </div>` : ""}
        </div>`}
      </div>
    `;
  }

  _renderCredentialEnrollmentCard() {
    const t = this.t || ((key) => key);
    const runtime = this.config?.security_runtime?.credential_enrollment ?? {};
    const devices = this.config?.esphome_manager?.devices ?? {};
    const managed = runtime.managed_device_id ? devices[runtime.managed_device_id] : null;
    if (!runtime.active) return html``;
    return html`
      <ha-card>
        <div class="section-title">${(this.t || ((key) => key))("users.credentialEnrollment")}</div>
        <div class="enrollment-card">
          ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
          <div class="credential-title">
            ${runtime.type === "fingerprint"
              ? t("users.credentialsPanel.fingerprintEnrollmentActive")
              : runtime.type === "tag_identity"
                ? t("users.credentialsPanel.tagEnrollmentActive")
                : t("users.credentialsPanel.rfidEnrollmentActive")}
          </div>
          <div class="enrollment-meta">
            ${t("users.credentialsPanel.enrollmentUser", { user: this.config?.users?.find(u => u.id === runtime.user_id)?.name || runtime.user_id || t("common.unknown") })}<br>
            ${runtime.type === "tag_identity"
              ? html`${t("users.credentialsPanel.enrollmentReader", { reader: this._readerLabel(runtime.expected_reader_id) || runtime.expected_source_type || t("common.unknown") })}<br>`
              : html`${t("users.credentialsPanel.enrollmentPanel", { panel: managed?.label || managed?.esphome_node_name || runtime.managed_device_id || t("common.unknown") })}<br>`}
            ${t("users.credentialsPanel.enrollmentStarted", { time: this._formatTs(runtime.started_at) })}<br>
            ${t("users.credentialsPanel.enrollmentExpires", { time: this._formatTs(runtime.expires_at) })}${runtime.finger_id != null ? html`<br>${t("users.credentialsPanel.fingerSlot", { id: runtime.finger_id })}` : ""}
            ${runtime.type === "fingerprint" ? html`
              <br>${t("users.credentialsPanel.fingerprintProgress", {
                current: Number(runtime.scan_count || 0),
                total: Number(runtime.num_scans || 2),
              })}
              ${Number(runtime.scan_count || 0) > 0 && Number(runtime.scan_count || 0) < Number(runtime.num_scans || 2)
                ? html`<br><strong>${t("users.credentialsPanel.fingerprintReposition")}</strong>`
                : ""}
            ` : ""}
            ${runtime.type === "tag_identity" ? html`
              <br>${runtime.state === "verified_waiting_confirmation"
                ? t("users.credentialsPanel.tagVerified")
                : this._tagScanProgressText(runtime.scan_count)}
              ${runtime.masked_value ? html`<br>${t("users.credentialsPanel.capturedAlias", { value: runtime.masked_value })}` : ""}
              ${runtime.state === "verified_waiting_confirmation" ? html`
                <br>${t("users.credentialsPanel.waitingForConfirmation")}
                <br>${t("users.credentialsPanel.confirmationExpiresIn", { time: this._enrollmentRemaining(runtime.confirmation_expires_at) })}
              ` : ""}
              ${runtime.last_error ? html`<br><span style="color:var(--rubise-danger-text)">${this._tagEnrollmentErrorLabel(runtime.last_error, runtime.last_error_reader)}</span>` : ""}
            ` : ""}
          </div>
          <div class="credential-actions" style="margin-top:12px">
            ${runtime.type === "tag_identity" ? html`
              ${this._renderCredentialAction({ label: t("users.credentialsPanel.confirmTag"), icon: "mdi:check", variant: "primary", disabled: !runtime.verification_ready, onClick: this._openTagConfirmDialog })}
            ` : ""}
            ${this._renderCredentialAction({ label: t("users.credentialsPanel.cancelEnrollment"), icon: "mdi:close", variant: "warning", onClick: this._openCredentialCancelDialog })}
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderUserCard(user) {
    const t = this.t || ((key) => key);
    const status = this._userStatus(user);
    const expanded = this._expandedUsers?.has(user.id) === true;
    const temporary = this._isTemporaryUser(user);
    const credentials = this._credentialCounts(user);
    const access = user.temporary_access ?? {};
    const icon = user.role === "admin" ? "mdi:shield-account" : user.role === "guest" ? "mdi:account-clock" : "mdi:account";
    const pinConfigured = user.pin_configured === true;
    const accessSummary = this._renderTemporaryMeta(user);

    const detailsId = `user-details-${String(user.id || "unknown").replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    return html`
      <ha-card class="user-card status-${status}">
        <div class="modern-user-head">
          <div class="user-symbol" aria-hidden="true"><ha-icon icon=${icon}></ha-icon></div>
          <div class="user-heading">
            <div class="user-title-line">
              <h2>${user.name}</h2>
              ${pendingFor(this.saveStatus, "users_edit", user.id) || pendingFor(this.saveStatus, "users_set_pin", user.id) || pendingFor(this.saveStatus, "users_remove", user.id)
                ? html`<span class="status-badge pending" title=${t("configLock.saving")}>•</span>`
                : ""}
              <span class="status-badge role">${formatUserRole(user.role, t)}</span>
              <span class="status-badge ${status}">${this._userStatusLabel(status)}</span>
              ${temporary ? html`<span class="status-badge">${t("users.modern.temporary")}</span>` : ""}
              ${user.absence ? html`<span class="status-badge absent">${this._absenceLabel(user)}</span>` : ""}
            </div>
            <div class="user-summary">${accessSummary}</div>
            <div class="user-summary">
              ${t("users.modern.credentialSummary", { count: credentials.total })}
              · ${pinConfigured ? t("users.modern.pinConfigured") : t("users.modern.noPin")}
            </div>
          </div>
          <div class="card-actions">
            ${expanded ? "" : html`
              <rubise-button outlined @click=${() => this._openPin(user)}>${t("users.modern.managePin")}</rubise-button>
              <rubise-button outlined @click=${() => this._openEdit(user)}>${t("common.edit")}</rubise-button>
              <rubise-button outlined icon="mdi:bag-suitcase-outline" @click=${() => this._openAbsence(user)}>${user.absence ? t("users.absence.manage") : t("users.absence.open")}</rubise-button>
              <rubise-button outlined class="remove-btn" @click=${() => this._openRemove(user)}>${t("common.delete")}</rubise-button>
            `}
            <button
              class="expand-button"
              type="button"
              aria-expanded=${String(expanded)}
              aria-controls=${detailsId}
              aria-label=${expanded ? t("users.modern.collapseUser", { name: user.name }) : t("users.modern.expandUser", { name: user.name })}
              @click=${() => this._toggleUserExpanded(user.id)}
            ><ha-icon icon=${expanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon></button>
          </div>
        </div>
        ${expanded ? html`
          <div class="expanded-user" id=${detailsId}>
            <div class="user-detail-grid">
              <section class="detail-section">
                <h3>${t("users.modern.accessPermissions")}</h3>
                <dl class="detail-list">
                  <dt>${t("users.role")}</dt><dd>${formatUserRole(user.role, t)}</dd>
                  <dt>${t("users.modern.currentAccess")}</dt><dd>${this._userStatusLabel(status)}</dd>
                  <dt>${t("users.modern.accessWindow")}</dt><dd>${accessSummary}</dd>
                  <dt>${t("users.modern.userEnabled")}</dt><dd>${user.enabled === false ? t("common.no") : t("common.yes")}</dd>
                  ${temporary ? html`
                    <dt>${t("users.temporaryAccess.starts")}</dt><dd>${access.starts_at ? this._formatTs(access.starts_at) : t("common.unknown")}</dd>
                    <dt>${t("users.temporaryAccess.ends")}</dt><dd>${access.ends_at ? this._formatTs(access.ends_at) : t("common.unknown")}</dd>
                    <dt>${t("users.temporaryAccess.timezone")}</dt><dd>${this._defaultTimezone()}</dd>
                  ` : ""}
                </dl>
                <p class="muted">${t(`users.modern.roleDescriptions.${user.role}`)}</p>
                <div class="detail-actions">
                  <rubise-button outlined @click=${() => this._openEdit(user)}>${t("users.modern.editUser")}</rubise-button>
                  <rubise-button outlined icon="mdi:bag-suitcase-outline" @click=${() => this._openAbsence(user)}>${user.absence ? t("users.absence.manage") : t("users.absence.open")}</rubise-button>
                </div>
              </section>
              <section class="detail-section">
                <h3>${t("users.modern.authentication")}</h3>
                <dl class="detail-list">
                  <dt>${t("users.pin")}</dt><dd>${pinConfigured ? t("users.modern.configured") : t("users.modern.notConfigured")}</dd>
                  <dt>${t("users.modern.lockoutPolicy")}</dt><dd>${t("users.modern.sharedLockoutPolicy")}</dd>
                  <dt>${t("users.modern.credentialAccess")}</dt><dd>${this._userStatusLabel(status)}</dd>
                </dl>
                <p class="muted">${status === "active" ? t("users.modern.pinSecurityHelp") : t("users.modern.pinInactiveHelp")}</p>
                <div class="detail-actions">
                  <rubise-button outlined icon="mdi:account-key" @click=${() => this._openProfileAuth(user)}>${t("users.profileAuth.open")}</rubise-button>
                  <rubise-button outlined @click=${() => this._openPin(user)}>${pinConfigured ? t("users.modern.changePin") : t("users.modern.setPin")}</rubise-button>
                </div>
              </section>
            </div>
            <section class="detail-section">
              <h3>${t("users.credentialsManager.title")}</h3>
              <div class="muted">${t("users.credentialsManager.userSummaryHelp")}</div>
              <div class="user-summary">
                ${t("users.credentialsManager.userSummary", {
                  total: credentials.total,
                  tag: credentials.tags,
                  rfid: credentials.rfid,
                  fingerprint: credentials.fingerprints,
                })}
              </div>
              <div class="detail-actions">
                <rubise-button outlined icon="mdi:key-chain" @click=${() => this._openCredentialManager(user.id)}>
                  ${t("users.credentialsManager.manageUser")}
                </rubise-button>
              </div>
            </section>
            <section class="detail-section">
              <h3>${t("users.modern.securityStatus")}</h3>
              <div class="muted">${t("users.modern.securitySummary", { status: this._userStatusLabel(status), count: credentials.total })}</div>
              <div class="user-summary">${t("users.modern.userId", { id: user.id })}</div>
            </section>
          </div>
        ` : ""}
      </ha-card>
    `;
  }

  _renderInnerNavigation() {
    const t = this.t || ((key) => key);
    return html`
      <nav class="inner-navigation" aria-label=${t("users.credentialsManager.navigationLabel")}>
        <button type="button" aria-selected=${String(this._activeSection !== "credentials")} @click=${() => { this._activeSection = "users"; }}>
          ${t("users.credentialsManager.usersTab")}
        </button>
        <button type="button" aria-selected=${String(this._activeSection === "credentials")} @click=${() => { this._activeSection = "credentials"; }}>
          ${t("users.credentialsManager.credentialsTab")}
        </button>
      </nav>
    `;
  }

  _openManualCredentialDialog() {
    const firstUserId = this._credentialUserFilter !== "all"
      ? this._credentialUserFilter
      : this.config?.users?.[0]?.id || "";
    this._credentialDialog = { mode: "manual_identity" };
    this._credentialForm = { user_id: firstUserId, credential_type: "tag", label: "", admin_pin: "" };
    this._credentialError = null;
  }

  async _saveManualCredential() {
    if (this._credentialBusy) return;
    const form = this._credentialForm || {};
    if (!form.user_id) {
      this._credentialError = (this.t || (key => key))("users.credentialsManager.chooseUserError");
      return;
    }
    if (!form.admin_pin) {
      this._credentialError = (this.t || (key => key))("users.errors.adminPinRequired");
      return;
    }
    const dialog = this._credentialDialog;
    const token = this._beginCredentialOperation("credential-dialog-mutation", dialog);
    this._credentialBusy = true;
    this._credentialError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials", {
        action: "create_identity",
        user_id: form.user_id,
        credential_type: form.credential_type || "tag",
        label: form.label.trim(),
        admin_pin: form.admin_pin,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._closeCredentialDialog();
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(err, "credentialManager.add.failed");
      this._credentialBusy = false;
    } finally {
      this._finishCredentialOperation(token);
    }
  }

  _renderCredentialManagerNavigation() {
    const t = this.t || ((key) => key);
    const tabs = [
      ["credentials", t("users.credentialsManager.credentialsTab")],
      ["readers", t("users.credentialsManager.readerBindings")],
      ["help", t("help.users.title")],
    ];
    return html`
      <nav class="inner-navigation credential-manager-navigation" aria-label=${t("users.credentialsManager.navigationLabel")}>
        ${tabs.map(([id, label]) => html`<button type="button"
          aria-selected=${String(this._credentialManagerTab === id)}
          @click=${() => this._selectCredentialManagerTab(id)}>${label}</button>`)}
      </nav>
    `;
  }

  _selectCredentialManagerTab(tabId) {
    const next = ["credentials", "readers", "help"].includes(tabId)
      ? tabId
      : "credentials";
    this._credentialManagerTab = next;
    if (next === "readers" && !this._esphomeReaderDiscoveryBusy) {
      void this._discoverEsphomeReaders();
    }
  }

  openCredentialManagerTab(tabId) {
    this._selectCredentialManagerTab(tabId);
  }

  openFingerprintAdoption(readerRef) {
    const user = (this.config?.users || []).find(row => row.enabled !== false);
    if (!user || !readerRef?.reader_id || !readerRef?.owner_incarnation_id) return;
    this._credentialManagerTab = "credentials";
    this._credentialDialog = { mode: "enrollment_wizard", step: 2, phase: "details", user, type: "fingerprint" };
    this._credentialForm = {
      admin_pin: "",
      reader_id: readerRef.reader_id,
      managed_device_id: readerRef.managed_device_id || "",
      owner_incarnation_id: readerRef.owner_incarnation_id,
      template_policy: "adopt",
      template_policy_user_set: true,
      label: "",
    };
    this._credentialBusy = false;
    this._credentialError = null;
    this._credentialEnrollmentSnapshot = null;
    void this._loadFingerprintEnrollmentPreflight(readerRef);
  }

  _renderCredentialAction({
    label, icon, variant = "secondary", busy = false, disabled = false, onClick,
    title = "", compact = false, iconOnly = false, ariaHaspopup = "",
    ariaExpanded = null, ariaPressed = null, controls = "", role = "", extraClass = "",
    description = "",
  }) {
    return html`<button
      type="button"
      class=${`credential-action ${variant}${compact ? " compact" : ""}${iconOnly ? " icon-only" : ""}${extraClass ? ` ${extraClass}` : ""}`}
      title=${title || label}
      aria-label=${label}
      aria-busy=${String(Boolean(busy))}
      aria-disabled=${String(Boolean(disabled || busy))}
      aria-haspopup=${ariaHaspopup || undefined}
      aria-expanded=${ariaExpanded === null ? undefined : String(Boolean(ariaExpanded))}
      aria-pressed=${ariaPressed === null ? undefined : String(Boolean(ariaPressed))}
      aria-controls=${controls || undefined}
      role=${role || undefined}
      ?disabled=${Boolean(disabled || busy)}
      @click=${onClick}>
      ${busy || icon ? html`<ha-icon class=${busy ? "spin" : ""} icon=${busy ? "mdi:loading" : icon}></ha-icon>` : ""}
      ${iconOnly ? "" : description
        ? html`<span class="credential-action-copy"><strong>${label}</strong><small>${description}</small></span>`
        : html`<span>${label}</span>`}
    </button>`;
  }

  _closeCredentialMenu(restoreFocus = true) {
    const invoker = this._credentialMenuInvoker;
    this._credentialMenuKey = null;
    this._credentialMenuInvoker = null;
    if (restoreFocus && invoker?.isConnected) this.updateComplete.then(() => invoker.focus());
  }

  _toggleCredentialMenu(key, event) {
    event?.stopPropagation();
    if (this._credentialMenuKey === key) {
      this._closeCredentialMenu();
      return;
    }
    this._credentialMenuKey = key;
    this._credentialMenuInvoker = event?.currentTarget || null;
    this.updateComplete.then(() => this.renderRoot.querySelector(`#${CSS.escape(`credential-menu-${key}`)} [role="menuitem"]`)?.focus());
  }

  _credentialMenuKeydown(event) {
    const items = [...event.currentTarget.querySelectorAll('[role="menuitem"]:not(:disabled)')];
    const index = items.indexOf(this.renderRoot.activeElement);
    if (event.key === "Escape") {
      event.preventDefault();
      this._closeCredentialMenu();
    } else if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key) && items.length) {
      event.preventDefault();
      const next = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1
        : event.key === "ArrowDown" ? (index + 1 + items.length) % items.length
          : (index - 1 + items.length) % items.length;
      items[next].focus();
    } else if (event.key === "Tab") {
      this._closeCredentialMenu(false);
    }
  }

  _renderCredentialMenu(key, actions = []) {
    const t = this.t || ((value) => value);
    const open = this._credentialMenuKey === key;
    const menuId = `credential-menu-${key}`;
    return html`<span class="credential-menu-wrap">
      ${this._renderCredentialAction({
        label: t("common.actions"), icon: "mdi:dots-vertical",
        compact: true, iconOnly: true, ariaHaspopup: "menu", ariaExpanded: open,
        controls: menuId, onClick: event => this._toggleCredentialMenu(key, event),
      })}
      ${open ? html`<div id=${menuId} class="credential-action-menu" role="menu" @keydown=${this._credentialMenuKeydown}>
        ${actions.filter(Boolean).map(action => this._renderCredentialAction({
          ...action, compact: true, role: "menuitem", onClick: event => {
            event.stopPropagation();
            this._closeCredentialMenu(false);
            action.onClick?.();
          },
        }))}
      </div>` : ""}
    </span>`;
  }

  _openCredentialConfirmation({ title, message, label, icon = "mdi:alert-outline", variant = "danger", run }) {
    this._closeCredentialMenu(false);
    this._credentialConfirmReturnUtility = this._credentialUtilityDialog;
    if (this._credentialUtilityDialog) this._credentialUtilityDialog = null;
    this._credentialConfirmAction = { title, message, label, icon, variant, run };
    this._credentialConfirmBusy = false;
    this._credentialConfirmError = null;
  }

  _closeCredentialConfirmation() {
    if (this._credentialConfirmBusy) return;
    this._credentialOperationTokens.delete("credential-confirmation");
    const returnUtility = this._credentialConfirmReturnUtility;
    this._credentialConfirmAction = null;
    this._credentialConfirmError = null;
    this._credentialConfirmReturnUtility = null;
    this._credentialActivityFilters = {
      ...(this._credentialActivityFilters || {}),
      admin_pin: "",
    };
    if (returnUtility) this._credentialUtilityDialog = returnUtility;
  }

  async _confirmCredentialMutation() {
    const confirmation = this._credentialConfirmAction;
    if (!confirmation || this._credentialConfirmBusy) return;
    const returnUtility = this._credentialConfirmReturnUtility;
    const token = this._beginCredentialOperation("credential-confirmation");
    this._credentialConfirmBusy = true;
    this._credentialConfirmError = null;
    try {
      await confirmation.run?.();
      if (!this._credentialOperationIsCurrent(token)
        || this._credentialConfirmAction !== confirmation) return;
      this._credentialConfirmAction = null;
      this._credentialConfirmReturnUtility = null;
      if (returnUtility) this._credentialUtilityDialog = returnUtility;
    } catch (error) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialConfirmError = this._credentialApiErrorLabel(error, "users.errors.credentialUpdateFailed");
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._credentialConfirmBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  _renderCredentialConfirmationDialog() {
    const confirmation = this._credentialConfirmAction;
    const t = this.t || ((key) => key);
    if (!confirmation) return html``;
    return html`<rubise-dialog open icon="mdi:key-chain" heading=${confirmation.title} @closed=${this._closeCredentialConfirmation}>
      <div class="dialog-form utility-dialog fingerprint-protection-dialog">
        ${this._credentialConfirmError ? html`<ha-alert alert-type="error">${this._credentialConfirmError}</ha-alert>` : ""}
        <ha-alert alert-type=${confirmation.variant === "danger" ? "warning" : "info"}>${confirmation.message}</ha-alert>
        <div class="dialog-actions">
          ${this._renderCredentialAction({ label: t("common.cancel"), icon: "mdi:close", disabled: this._credentialConfirmBusy, onClick: this._closeCredentialConfirmation })}
          ${this._renderCredentialAction({ label: confirmation.label, icon: confirmation.icon, variant: confirmation.variant, busy: this._credentialConfirmBusy, onClick: this._confirmCredentialMutation })}
        </div>
      </div>
    </rubise-dialog>`;
  }

  _handleCredentialWizardClosed() {
    const dialog = this._credentialDialog;
    if (dialog?.mode !== "enrollment_wizard") return;
    const runtime = this._credentialEnrollmentSnapshot || dialog.runtime || {};
    if (dialog.step === 4 && !["completed", "failed", "cancelled", "expired"].includes(runtime.state)) {
      this._openCredentialCancelDialog();
      return;
    }
    this._closeCredentialDialog();
  }

  _activityCodeLabel(kind, value) {
    const t = this.t || ((key) => key);
    const key = `credentialManager.activity.${kind}.${value}`;
    const label = t(key);
    return label && label !== key ? label : this._policyLabel(value);
  }

  _capabilityLabel(value) {
    const t = this.t || ((key) => key);
    const key = `credentialManager.capability.${value}`;
    const label = t(key);
    return label && label !== key ? label : this._policyLabel(value);
  }

  _policyLabel(value) {
    const t = this.t || ((key) => key);
    const labels = {
      inherit: t("credentialManager.behavior.inheritReader"),
      inherit_reader: t("credentialManager.behavior.inheritReader"),
      identify_only: t("credentialManager.behavior.identifyOnly"),
      authorize_next_action: t("credentialManager.behavior.authorizeNextAction"),
      direct_action: t("credentialManager.behavior.directAction"),
      credential_only: t("credentialManager.behavior.credentialOnly"),
      credential_then_pin: t("credentialManager.behavior.credentialThenPin"),
      single: t("credentialManager.behavior.singleAction"),
      state_aware: t("credentialManager.behavior.stateAware"),
      active: t("credentialManager.labels.active"), disabled: t("credentialManager.labels.disabled"),
      removed: t("credentialManager.labels.removed"), orphaned: t("credentialManager.labels.orphaned"),
      replaced: t("credentialManager.labels.replaced"), unavailable: t("credentialManager.labels.unavailable"),
    };
    if (value === "disarm" || String(value || "").startsWith("arm_")) {
      const key = `credentialManager.companion.actions.${value}`;
      const label = t(key);
      if (label && label !== key) return label;
    }
    return labels[value] || String(value || "").replaceAll("_", " ").replace(/\b\w/g, char => char.toUpperCase());
  }

  async _saveCredentialReader(reader, policyPatch, busyAction = "save") {
    if (this._readerBusyAction(reader)) return;
    const token = this._beginCredentialOperation(`reader-operation:${this._readerOperationKey(reader)}`);
    this._setReaderBusy(reader, busyAction);
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const topLevelKeys = new Set(["security_capability", "enabled", "lifecycle_state"]);
      const authorizationPolicy = {
        ...(reader?.authorization_policy || {}),
        ...Object.fromEntries(Object.entries(policyPatch).filter(([key]) => !topLevelKeys.has(key))),
      };
      if (Object.hasOwn(policyPatch, "security_capability")) {
        authorizationPolicy.security_capability = policyPatch.security_capability;
        authorizationPolicy.trust_level = {
          untrusted: "untrusted",
          identity_only: "identity_only",
          authentication: "trusted_authentication",
          direct_action: "trusted_direct_action",
        }[policyPatch.security_capability] || "untrusted";
      }
      const payloadReader = {
        ...reader,
        ...Object.fromEntries(Object.entries(policyPatch).filter(([key]) => topLevelKeys.has(key))),
        authorization_policy: authorizationPolicy,
      };
      delete payloadReader.metadata;
      delete payloadReader.fingerprint_module_protection;
      if (Object.hasOwn(policyPatch, "direct_action")) {
        payloadReader.direct_action = policyPatch.direct_action;
      }
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action: "upsert",
        reader: payloadReader,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.readerPolicySaveFailed",
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._setReaderBusy(reader);
      this._finishCredentialOperation(token);
    }
  }

  async _saveCredentialDefaults(patch) {
    if (this._credentialPolicyBusy) return;
    const token = this._beginCredentialOperation("credential-policy-mutation");
    this._credentialPolicyBusy = true;
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const defaults = {
        ...(this.config?.credential_identity?.authorization_defaults || {}),
        ...patch,
      };
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action: "update_defaults",
        defaults,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.defaultsSaveFailed",
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._credentialPolicyBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  async _saveCredentialBinding(binding) {
    if (this._credentialPolicyBusy) return;
    const token = this._beginCredentialOperation("credential-policy-mutation");
    this._credentialPolicyBusy = true;
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action: "upsert_binding",
        binding,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.bindingSaveFailed",
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._credentialPolicyBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  async _removeCredentialBinding(bindingId, { propagateError = false } = {}) {
    if (this._credentialPolicyBusy) return;
    const token = this._beginCredentialOperation("credential-policy-mutation");
    this._credentialPolicyBusy = true;
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action: "delete_binding",
        binding_id: bindingId,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.bindingRemoveFailed",
      );
      if (propagateError) throw err;
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._credentialPolicyBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  _credentialControlSurfaces() {
    return this.config?.credential_identity?.metadata?.control_surfaces || [];
  }

  _behaviorHelp(value) {
    const t = this.t || ((key) => key);
    return ({
      inherit: t("credentialManager.policy.inheritHelp"),
      identify_only: t("credentialManager.policy.identifyHelp"),
      authorize_next_action: t("credentialManager.policy.authenticateHelp"),
      direct_action: t("credentialManager.policy.directHelp"),
    })[value] || "";
  }

  _scopeHelp(value) {
    const t = this.t || ((key) => key);
    return ({
      linked_control_surface: t("credentialManager.scope.linkedHelp"),
      selected_control_surfaces: t("credentialManager.scope.selectedHelp"),
      any_rubise_control_surface: t("credentialManager.scope.anyHelp"),
    })[value] || "";
  }

  _toggleControlSurface(policy, surfaceId, checked, onPatch) {
    const selected = new Set(policy?.control_surface_ids || []);
    if (checked) selected.add(surfaceId);
    else selected.delete(surfaceId);
    onPatch({ control_surface_ids: [...selected] });
  }

  _renderCredentialPolicyFields(policy, onPatch, { allowInherit = true, disabled = false } = {}) {
    const t = this.t || ((key) => key);
    const metadata = this.config?.credential_identity?.metadata || {};
    const behaviorOptions = metadata.supported_authorization_behaviors || ["inherit", "identify_only", "authorize_next_action", "direct_action"];
    const scopeOptions = metadata.supported_grant_scopes || ["linked_control_surface", "selected_control_surfaces", "any_rubise_control_surface"];
    const min = metadata.authorization_window_min_seconds || 5;
    const max = metadata.authorization_window_max_seconds || 120;
    const selectedBehavior = policy?.behavior || (allowInherit ? "inherit" : "authorize_next_action");
    const selectedScope = policy?.grant_scope || "linked_control_surface";
    const knownSurfaces = this._credentialControlSurfaces();
    const knownIds = new Set(knownSurfaces.map(surface => surface.id));
    const manualIds = (policy?.control_surface_ids || []).filter(value => !knownIds.has(value));
    return html`
      <div class="policy-grid">
        <div class="policy-wide"><strong>${t("users.credentialsManager.authorization.behavior")}</strong></div>
        <div class="behavior-choice-grid">
          ${behaviorOptions.filter(value => allowInherit || value !== "inherit").map(value => this._renderCredentialAction({
            label: this._policyLabel(value),
            description: this._behaviorHelp(value),
            extraClass: "behavior-choice",
            ariaPressed: selectedBehavior === value,
            disabled,
            onClick: () => onPatch({ behavior: value }),
          }))}
        </div>
        <label><span>${t("users.credentialsManager.authorization.window")}</span><input class="ha-input" type="number" min=${min} max=${max}
          ?disabled=${disabled}
          .value=${String(policy?.authorization_window_seconds || 30)}
          @change=${event => onPatch({ authorization_window_seconds: Number(event.target.value) })}></label>
        <label><span>${t("users.credentialsManager.authorization.scope")}</span><select class="ha-select" ?disabled=${disabled} @change=${event => onPatch({ grant_scope: event.target.value })}>
          ${scopeOptions.map(value => html`<option value=${value} ?selected=${selectedScope === value}>${this._policyLabel(value)}</option>`)}
        </select></label>
        <div class="scope-help">${this._scopeHelp(selectedScope)}</div>
        ${selectedScope === "selected_control_surfaces" ? html`
          <div class="surface-picker">
            ${knownSurfaces.map(surface => html`<label class="surface-option"><input type="checkbox" ?disabled=${disabled} .checked=${(policy?.control_surface_ids || []).includes(surface.id)} @change=${event => this._toggleControlSurface(policy, surface.id, event.target.checked, onPatch)}><span><strong>${surface.name}</strong><small>${String(surface.type || "control").replaceAll("_", " ")}</small></span></label>`)}
          </div>
          <details class="policy-wide"><summary>${t("credentialManager.scope.manualCompatibility")}</summary><label><span>${t("users.credentialsManager.authorization.controlSurfaces")}</span><input class="ha-input" ?disabled=${disabled} .value=${manualIds.join(", ")} placeholder="legacy_surface_id" @change=${event => onPatch({ control_surface_ids: [...(policy?.control_surface_ids || []).filter(value => knownIds.has(value)), ...event.target.value.split(",").map(value => value.trim()).filter(Boolean)] })}></label></details>
        ` : ""}
        ${selectedBehavior === "direct_action" ? html`
          <label><span>${t("users.credentialsManager.authorization.directActionType")}</span><select class="ha-select"
            ?disabled=${disabled}
            @change=${event => onPatch({ direct_action_type: event.target.value })}>
            ${["single", "state_aware"].map(value => html`<option value=${value} ?selected=${(policy?.direct_action_type || "single") === value}>${this._policyLabel(value)}</option>`)}
          </select></label>
          ${(policy?.direct_action_type || "single") === "state_aware" ? html`
            <label><span>${t("users.credentialsManager.authorization.disarmedAction")}</span><select class="ha-select"
              ?disabled=${disabled}
              @change=${event => onPatch({ state_aware_arm_action: event.target.value })}>
              ${["arm_home", "arm_away", "arm_night", "arm_vacation", "arm_custom_bypass"].map(value => html`<option value=${value} ?selected=${(policy?.state_aware_arm_action || "arm_away") === value}>${this._policyLabel(value)}</option>`)}
            </select></label>
          ` : html`
            <label><span>${t("users.credentialsManager.authorization.directAction")}</span><select class="ha-select"
              ?disabled=${disabled}
              @change=${event => onPatch({ direct_action: event.target.value })}>
              ${["arm_home", "arm_away", "arm_night", "arm_vacation", "arm_custom_bypass", "disarm"].map(value => html`<option value=${value} ?selected=${(policy?.direct_action || "arm_away") === value}>${this._policyLabel(value)}</option>`)}
            </select></label>
          `}
        ` : ""}
      </div>
    `;
  }

  async _discoverHaTagReaders(includeAll = false) {
    if (this._haTagReaderDiscoveryBusy) return;
    const token = this._beginCredentialOperation("discover-ha-tag-readers");
    this._haTagReaderDiscoveryBusy = true;
    this._credentialDiscoveryError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", { action: "discover_ha_tag_readers", include_all: includeAll });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._haTagReaderCandidates = response?.candidates || [];
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialDiscoveryError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.haDiscoveryFailed",
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._haTagReaderDiscoveryBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  async _discoverEsphomeReaders() {
    if (this._esphomeReaderDiscoveryBusy) return;
    const token = this._beginCredentialOperation("discover-esphome-readers");
    this._esphomeReaderDiscoveryBusy = true;
    this._credentialDiscoveryError = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", { action: "discover_esphome_readers" });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._esphomeReaderCandidates = response?.candidates || [];
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialDiscoveryError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.esphomeDiscoveryFailed",
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._esphomeReaderDiscoveryBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  _esphomeCandidateAction(candidate) {
    const state = candidate?.candidate_state
      || (candidate?.registered ? (candidate?.enabled === false ? "disabled_current" : "active_current") : "not_registered");
    const preferred = ({
      not_registered: "add_to_reader_bindings",
      active_current: "open",
      disabled_current: "enable",
      excluded_current: "restore",
      suppressed: "forget_and_add",
      stale_incarnation: "retire_and_add",
      offline: "diagnose",
    })[state] || "diagnose";
    const allowed = Array.isArray(candidate?.allowed_actions) ? candidate.allowed_actions : [];
    return !allowed.length || allowed.includes(preferred) ? preferred : (allowed[0] || "diagnose");
  }

  async _applyEsphomeReaderCandidate(candidate, candidateAction = null) {
    const action = candidateAction || this._esphomeCandidateAction(candidate);
    if (["open", "diagnose"].includes(action)) {
      this._navigateReaderOwner({ ...candidate, source_type: "esphome" });
      return;
    }
    if (this._readerBusyAction(candidate)) return;
    const ref = this._readerRef(candidate);
    if (!ref.reader_id || !ref.owner_incarnation_id || !ref.managed_device_id) {
      this._credentialDiscoveryError = (this.t || (key => key))("credentialManager.readers.exactBindingRequired");
      return;
    }
    const token = this._beginCredentialOperation(`reader-operation:${this._readerOperationKey(candidate)}`);
    this._setReaderBusy(candidate, action);
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action: "register_esphome_reader",
        candidate_action: action,
        reader_id: ref.reader_id,
        owner_incarnation_id: ref.owner_incarnation_id,
        managed_device_id: ref.managed_device_id,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialMutationResponse(response);
      await this._discoverEsphomeReaders();
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialDiscoveryError = this._credentialApiErrorLabel(
        err,
        "credentialManager.discovery.actionFailed",
        { fingerprint: true },
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._setReaderBusy(candidate);
      this._finishCredentialOperation(token);
    }
  }

  async _registerHaTagReader(deviceId, manual = false) {
    if (!deviceId || this._credentialPolicyBusy) return;
    const token = this._beginCredentialOperation("credential-policy-mutation");
    this._credentialPolicyBusy = true;
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", { action: "register_ha_tag_reader", device_id: deviceId, manual });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialMutationResponse(response);
      this._manualHaReaderDeviceId = "";
      await this._discoverHaTagReaders(manual);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.haReaderAddFailed",
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._credentialPolicyBusy = false;
      this._finishCredentialOperation(token);
    }
  }

  async _restoreCredentialReader(reader) {
    if (this._readerBusyAction(reader)) return;
    const token = this._beginCredentialOperation(`reader-operation:${this._readerOperationKey(reader)}`);
    this._setReaderBusy(reader, "restore");
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const ref = this._readerRef(reader);
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action: "restore",
        reader_id: ref.reader_id,
        owner_incarnation_id: ref.owner_incarnation_id,
        managed_device_id: ref.managed_device_id,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.readerRestoreFailed",
      );
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._setReaderBusy(reader);
      this._finishCredentialOperation(token);
    }
  }

  _renderCredentialReaders() {
    const t = this.t || ((key) => key);
    const registry = this.config?.credential_identity || {};
    const readers = registry.readers || [];
    const bindings = registry.reader_bindings || [];
    const identities = registry.identities || [];
    const defaults = registry.authorization_defaults || {};
    return html`
      <ha-card class="manager-section">
        <div class="section-title">${t("users.credentialsManager.authorization.systemDefaults")}</div>
        <div class="manager-section-body">
          <div class="muted">${t("users.credentialsManager.authorization.systemDefaultsHelp")}</div>
          ${this._renderCredentialPolicyFields(defaults, patch => this._saveCredentialDefaults(patch), { allowInherit: false, disabled: this._credentialPolicyBusy })}
        </div>
      </ha-card>
      <div class="credential-list">
        ${readers.map(reader => {
          const policy = reader.authorization_policy || {};
          return html`<ha-card class="manager-section">
            <div class="reader-policy-head">
              <div><strong>${reader.name || reader.reader_id}</strong><div class="muted">${reader.source_type} · ${reader.reader_id}</div></div>
              <span class="status-badge ${reader.enabled === false ? "disabled" : "active"}">${reader.enabled === false ? t("common.disabled") : t("common.active")}</span>
            </div>
            <div class="manager-section-body">
              <div class="policy-grid">
                <label><span>${t("users.credentialsManager.authorization.readerTrust")}</span><select class="ha-select" ?disabled=${Boolean(this._readerBusyAction(reader))} @change=${event => this._saveCredentialReader(reader, { trust_level: event.target.value })}>
                  ${(registry.metadata?.supported_reader_trust_policies || []).map(value => html`<option value=${value} ?selected=${(policy.trust_level || "untrusted") === value}>${this._policyLabel(value)}</option>`)}
                </select></label>
                <label><span>${t("users.credentialsManager.authorization.authenticationPolicy")}</span><select class="ha-select" ?disabled=${Boolean(this._readerBusyAction(reader))} @change=${event => this._saveCredentialReader(reader, { authentication_policy: event.target.value })}>
                  ${(registry.metadata?.supported_authentication_policies || []).map(value => html`<option value=${value} ?selected=${(policy.authentication_policy || "tag_only") === value}>${this._policyLabel(value)}</option>`)}
                </select></label>
              </div>
              ${this._renderCredentialPolicyFields(policy, patch => this._saveCredentialReader(reader, patch), { disabled: Boolean(this._readerBusyAction(reader)) })}
            </div>
          </ha-card>`;
        })}
      </div>
      <ha-card class="manager-section">
        <div class="section-title">${t("users.credentialsManager.authorization.readerOverrides")}</div>
        <div class="manager-section-body">
          <div class="binding-create-row">
            <select class="ha-select" @change=${event => { this._newCredentialBinding = { ...this._newCredentialBinding, credential_id: event.target.value }; }}>
              <option value="">${t("users.credentialsManager.authorization.chooseCredential")}</option>
              ${identities.map(identity => html`<option value=${identity.credential_id}>${identity.label || identity.credential_id}</option>`)}
            </select>
            <select class="ha-select" @change=${event => { this._newCredentialBinding = { ...this._newCredentialBinding, reader_id: event.target.value }; }}>
              <option value="">${t("users.credentialsManager.authorization.chooseReader")}</option>
              ${readers.map(reader => html`<option value=${reader.reader_id}>${reader.name || reader.reader_id}</option>`)}
            </select>
            ${this._renderCredentialAction({ label: t("users.credentialsManager.authorization.addBinding"), icon: "mdi:link-plus", variant: "primary", busy: this._credentialPolicyBusy, disabled: !this._newCredentialBinding?.credential_id || !this._newCredentialBinding?.reader_id, onClick: () => this._saveCredentialBinding({ ...this._newCredentialBinding, enabled: true, behavior: "inherit" }) })}
          </div>
          <div class="binding-list">
            ${bindings.map(binding => html`<div class="binding-policy-card">
              <div class="binding-copy"><strong>${identities.find(row => row.credential_id === binding.credential_id)?.label || binding.credential_id}</strong>
                <div class="muted">${readers.find(row => row.reader_id === binding.reader_id)?.name || binding.reader_id}</div></div>
              ${this._renderCredentialAction({ label: t("common.remove"), icon: "mdi:delete-outline", variant: "danger", compact: true, onClick: () => this._openCredentialConfirmation({ title: t("common.remove"), message: t("common.deleteConfirm", { name: this._credentialReaderName(binding.reader_id) || binding.binding_id }), label: t("common.remove"), icon: "mdi:delete-outline", run: () => this._removeCredentialBinding(binding.binding_id, { propagateError: true }) }) })}
              ${this._renderCredentialPolicyFields(binding, patch => this._saveCredentialBinding({ ...binding, ...patch }), { disabled: this._credentialPolicyBusy })}
            </div>`)}
            ${bindings.length ? "" : html`<div class="muted">${t("users.credentialsManager.authorization.noOverrides")}</div>`}
          </div>
        </div>
      </ha-card>
    `;
  }

  _renderCredentialActivity() {
    const rows = [...(this.config?.credential_identity?.recent_scans || [])].reverse();
    return html`<ha-card class="manager-section"><div class="section-title">${(this.t || (key => key))("users.credentialsManager.activity")}</div>
      <div class="manager-section-body binding-list">${rows.map(entry => html`<div class="binding-row"><div><strong>${entry.user_name || entry.action || entry.result || "Credential activity"}</strong>
        <div class="muted">${entry.ts ? this._formatTs(entry.ts) : ""} · ${entry.reader_name || entry.reader_id || (this.t || (key => key))("users.credentialsManager.anyReader")}</div></div>
        <span class="status-badge ${entry.result === "accepted" ? "active" : "needs_attention"}">${entry.result || "Info"}</span></div>`)}
        ${rows.length ? "" : html`<div class="muted">${(this.t || (key => key))("users.credentialsManager.noActivity")}</div>`}</div></ha-card>`;
  }

  _readerSourceLabel(sourceType) {
    const t = this.t || ((key) => key);
    return ({
      esphome: t("credentialManager.readers.sources.esphome"),
      mqtt: t("credentialManager.readers.sources.mqtt"),
      home_assistant_tag: t("credentialManager.readers.sources.homeAssistant"),
      companion_app: t("credentialManager.readers.sources.companion"),
      rf_bridge: t("credentialManager.readers.sources.rfBridge"),
      service: t("credentialManager.readers.sources.external"),
    })[sourceType] || t("credentialManager.readers.sources.external");
  }

  _readerOwnerTab(reader) {
    if (reader?.source_type === "esphome") return "esphome_manager";
    if (reader?.source_type === "mqtt") return "mqtt_manager";
    return null;
  }

  _navigateReaderOwner(reader) {
    const tab = this._readerOwnerTab(reader);
    if (!tab) return;
    const ref = this._readerRef(reader);
    this.dispatchEvent(new CustomEvent("navigate-tab", {
      bubbles: true,
      composed: true,
      detail: {
        tab,
        subtab: "managed",
        managed_device_id: ref.managed_device_id,
        reader_id: ref.reader_id,
        owner_incarnation_id: ref.owner_incarnation_id,
        focus_reader: true,
      },
    }));
  }

  _managedDeviceIdForReader(reader) {
    return this._readerRef(reader).managed_device_id;
  }

  async _retireCredentialReader(reader, action = "delete") {
    if (this._readerBusyAction(reader)) return;
    const token = this._beginCredentialOperation(`reader-operation:${this._readerOperationKey(reader)}`);
    this._setReaderBusy(reader, action === "forget" ? "forget" : "remove");
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const ref = this._readerRef(reader);
      const response = await this.hass.callApi("POST", "home_alarm/credential_readers", {
        action,
        reader_id: ref.reader_id,
        owner_incarnation_id: ref.owner_incarnation_id,
        managed_device_id: ref.managed_device_id,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      this._applyCredentialMutationResponse(response);
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.readerLifecycleFailed",
      );
      throw err;
    } finally {
      if (this._credentialOperationIsCurrent(token)) this._setReaderBusy(reader);
      this._finishCredentialOperation(token);
    }
  }

  async _openFingerprintProtectionDialog(reader, action) {
    if (this._credentialBusy) return;
    const readerRef = this._readerRef(reader);
    const managedDeviceId = readerRef.managed_device_id;
    if (!managedDeviceId) {
      this._credentialError = this._fingerprintReasonLabel("managed_device_id_required");
      return;
    }
    const token = this._beginCredentialOperation("fingerprint-protection-preview");
    this._credentialBusy = true;
    this._credentialProtectionBusyAction = action;
    this._credentialProtectionBusyReaderId = reader.reader_id;
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/fingerprint_module", {
        action: "preview",
        requested_action: action,
        reader_id: readerRef.reader_id,
        owner_incarnation_id: readerRef.owner_incarnation_id,
        managed_device_id: managedDeviceId,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      if (response?.workflow?.requires_reflash) {
        this._credentialDialog = null;
        this._setCredentialNotice((this.t || (key => key))(
          "credentialManager.fingerprintProtection.nativeReflashRequired",
        ));
        this.dispatchEvent(new CustomEvent("navigate-tab", {
          bubbles: true,
          composed: true,
          detail: { tab: "esphome_manager", subtab: "builder", module_id: response.workflow.builder_module_id },
        }));
        return;
      }
      this._credentialDialog = {
        mode: "fingerprint_protection",
        reader,
        readerRef,
        managedDeviceId,
        action,
        preview: response?.preview || {},
      };
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.fingerprintPreviewFailed",
        { fingerprint: true },
      );
    } finally {
      if (this._credentialOperationOwnsScope(token)) {
        this._credentialBusy = false;
        this._credentialProtectionBusyAction = null;
        this._credentialProtectionBusyReaderId = null;
      }
      this._finishCredentialOperation(token);
    }
  }

  async _refreshFingerprintFirmwareStatus(reader) {
    if (this._credentialProtectionBusyReaderId === reader?.reader_id) return;
    const readerRef = this._readerRef(reader);
    const managedDeviceId = readerRef.managed_device_id;
    if (!managedDeviceId) {
      this._credentialError = this._fingerprintReasonLabel("managed_device_id_required");
      return;
    }
    const token = this._beginCredentialOperation("fingerprint-firmware-status");
    const t = this.t || ((key) => key);
    this._credentialProtectionBusyReaderId = reader.reader_id;
    this._credentialProtectionBusyAction = "refresh_status";
    this._credentialError = null;
    this._credentialNotice = null;
    this.requestUpdate();
    try {
      const response = await this.hass.callApi(
        "POST",
        "home_alarm/credentials/fingerprint_status",
        {
          reader_id: readerRef.reader_id,
          owner_incarnation_id: readerRef.owner_incarnation_id,
          managed_device_id: managedDeviceId,
        },
      );
      if (!this._credentialOperationIsCurrent(token)) return;
      this._setCredentialNotice(response?.runtime?.ready
        ? t("credentialManager.fingerprintProtection.statusReady")
        : this._fingerprintReasonLabel(response?.runtime?.reason));
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      const reason = err?.body?.runtime?.reason || err?.body?.error || err?.message;
      this._credentialError = this._fingerprintReasonLabel(reason || "fingerprint_firmware_manifest_timeout");
    } finally {
      if (this._credentialOperationIsCurrent(token)) {
        this._credentialProtectionBusyReaderId = null;
        this._credentialProtectionBusyAction = null;
        this.requestUpdate();
      }
      this._finishCredentialOperation(token);
    }
  }

  async _confirmFingerprintProtectionAction() {
    const dialog = this._credentialDialog;
    if (dialog?.mode !== "fingerprint_protection" || this._credentialBusy) return;
    const token = this._beginCredentialOperation("fingerprint-protection-action", dialog);
    this._credentialBusy = true;
    this._credentialProtectionBusyAction = dialog.action;
    this._credentialProtectionBusyReaderId = dialog.reader?.reader_id;
    this._credentialError = null;
    this._credentialNotice = null;
    try {
      const response = await this.hass.callApi("POST", "home_alarm/credentials/fingerprint_module", {
        action: dialog.action,
        reader_id: dialog.readerRef?.reader_id || this._readerRef(dialog.reader).reader_id,
        owner_incarnation_id: dialog.readerRef?.owner_incarnation_id || this._readerRef(dialog.reader).owner_incarnation_id,
        managed_device_id: dialog.managedDeviceId || this._managedDeviceIdForReader(dialog.reader),
        operation_id: dialog.preview?.operation_id,
        confirm_security_reduction: dialog.action === "disable",
        confirm_legacy_factory_state: dialog.action === "disable" && dialog.preview?.legacy_unprotected_allowed === true,
      });
      if (!this._credentialOperationIsCurrent(token)) return;
      if (response?.workflow?.requires_reflash) {
        this._credentialDialog = null;
        this._setCredentialNotice((this.t || (key => key))(
          "credentialManager.fingerprintProtection.nativeReflashRequired",
        ));
        this.dispatchEvent(new CustomEvent("navigate-tab", {
          bubbles: true,
          composed: true,
          detail: {
            tab: "esphome_manager",
            subtab: "builder",
            module_id: response.workflow.builder_module_id,
            fingerprint_workflow: response.workflow,
          },
        }));
        return;
      }
      this._applyCredentialMutationResponse(response);
      const state = response?.reader?.fingerprint_module_protection?.state;
      this._setCredentialNotice(state
        ? (this.t || (key => key))(`credentialManager.fingerprintProtection.states.${state}`)
        : (this.t || (key => key))("credentialManager.fingerprintProtection.working"));
      this._credentialDialog = null;
    } catch (err) {
      if (!this._credentialOperationIsCurrent(token)) return;
      this._credentialError = this._credentialApiErrorLabel(
        err,
        "credentialManager.errors.fingerprintOperationFailed",
        { fingerprint: true },
      );
    } finally {
      if (this._credentialOperationOwnsScope(token)) {
        this._credentialBusy = false;
        this._credentialProtectionBusyAction = null;
        this._credentialProtectionBusyReaderId = null;
      }
      this._finishCredentialOperation(token);
    }
  }

  _renderFingerprintProtection(reader) {
    const t = this.t || ((key) => key);
    const protection = reader?.fingerprint_module_protection;
    const inputs = this._readerCredentialInputs(reader);
    if (!protection?.supported && !inputs.includes("fingerprint")) return "";
    const readiness = this._fingerprintReadiness(reader);
    const reason = readiness.enrollment_ready
      ? ""
      : readiness.reason || protection?.failure_reason || "";
    return html`<div class="fingerprint-protection-card">
      <div class="binding-copy">
        <strong>${t("credentialManager.readers.physicalManagedByEsphome")}</strong>
        <div class="muted">${t("credentialManager.readers.physicalManagedByEsphomeHelp")}</div>
        ${reason ? html`<div class="warning-text">${this._fingerprintReasonLabel(reason)}</div>` : ""}
      </div>
      <span class="status-badge ${readiness.enrollment_ready ? "active" : "needs_attention"}">
        ${t(readiness.enrollment_ready
          ? "credentialManager.readers.readiness.ready"
          : "credentialManager.readers.readiness.notReady")}
      </span>
      <div class="reader-readiness-facts">
        <div class="reader-readiness-fact"><small>${t("credentialManager.readers.labels.desiredMethod")}</small><strong>${readiness.desired_method || t("common.unknown")}</strong></div>
        <div class="reader-readiness-fact"><small>${t("credentialManager.readers.labels.expectedFirmware")}</small><strong>${this._firmwareSummary(readiness.expected_firmware)}</strong></div>
        <div class="reader-readiness-fact"><small>${t("credentialManager.readers.labels.observedFirmware")}</small><strong>${this._firmwareSummary(readiness.observed_firmware)}</strong></div>
        <div class="reader-readiness-fact"><small>${t("credentialManager.readers.labels.growStatus")}</small><strong>${this._fingerprintReasonLabel(readiness.grow_status)}</strong></div>
      </div>
      <div class="card-actions">${this._renderCredentialAction({
        label: t("credentialManager.readers.openEsphomeManager"),
        icon: "mdi:open-in-new",
        variant: "tonal",
        onClick: () => this._navigateReaderOwner(reader),
      })}</div>
    </div>`;
  }

  _fingerprintReasonLabel(reason) {
    const t = this.t || ((key) => key);
    const code = String(reason || "").trim();
    if (["managed_device_id_required", "reader_id_required", "owner_incarnation_id_required"].includes(code)) {
      return t("credentialManager.readers.exactBindingRequired");
    }
    const stateByReason = {
      fingerprint_reader_offline: "offline",
      fingerprint_home_assistant_actions_disabled: "ha_actions_disabled",
      fingerprint_home_assistant_actions_unknown: "ha_actions_unknown",
      fingerprint_esphome_entry_unavailable: "esphome_entry_unavailable",
      fingerprint_enroll_action_registration_pending: "action_registration_pending",
      fingerprint_status_request_unavailable: "action_registration_pending",
      fingerprint_status_request_registration_pending: "action_registration_pending",
      fingerprint_firmware_update_required: "firmware_update_required",
      fingerprint_firmware_manifest_timeout: "firmware_response_timeout",
      fingerprint_module_control_registration_pending: "action_registration_pending",
      fingerprint_enrollment_not_supported: "action_registration_pending",
      fingerprint_grow_initialization_failed: "component_failed",
      provisioning_failed: "component_failed",
      uart_timeout: "component_failed",
      replacement_unreachable: "component_failed",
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
      fingerprint_module_control_unavailable: "verification_unavailable",
      fingerprint_module_verification_timeout: "verification_unavailable",
      configuration_revision_stale: "revision_stale",
      fingerprint_module_preview_required: "preview_required",
      fingerprint_module_preview_mismatch: "preview_required",
      service_call_failed: "service_rejected",
      MultipleInvalid: "service_rejected",
      fingerprint_module_verification_unavailable: "verification_unavailable",
      fingerprint_module_verification_required: "verification_required",
      fingerprint_module_not_verified: "verification_unavailable",
      fingerprint_module_provisioning_required: "provisioning_required",
      fingerprint_template_policy_required: "provisioning_required",
      fingerprint_reader_disabled: "offline",
      fingerprint_reader_incarnation_stale: "firmware_mismatch",
      fingerprint_reader_not_ready: "verification_unavailable",
      fingerprint_reader_not_found: "offline",
      fingerprint_inventory_mismatch: "inventory_mismatch",
      fingerprint_module_inventory_mismatch: "inventory_mismatch",
      inventory_mismatch: "inventory_mismatch",
      fingerprint_module_replacement_suspected: "replacement_suspected",
      replacement_suspected: "replacement_suspected",
      fingerprint_module_recovery_required: "recovery_required",
      recovery_required: "recovery_required",
      fingerprint_module_result_callback_unavailable: "action_registration_pending",
    };
    const state = stateByReason[code];
    return state
      ? t(`credentialManager.fingerprintProtection.states.${state}`)
      : t("credentialManager.fingerprintProtection.states.unknown");
  }

  _renderCredentialReaderCard(reader) {
    const t = this.t || ((key) => key);
    const registry = this.config?.credential_identity || {};
    const policy = reader.authorization_policy || {};
    const lifecycle = reader.lifecycle_state || (reader.enabled === false ? "disabled" : "active");
    const retired = ["removed", "orphaned", "replaced", "excluded", "suppressed", "stale_incarnation"].includes(lifecycle);
    const ownerTab = this._readerOwnerTab(reader);
    const rowBusyAction = this._readerBusyAction(reader);
    const actionsDisabled = Boolean(rowBusyAction);
    const toggleAction = reader.enabled === false ? "enable" : "disable";
    const toggleLabel = reader.enabled === false ? t("credentialManager.actions.enableReader") : t("credentialManager.actions.disableReader");
    const primaryAction = retired
      ? { label: t("credentialManager.actions.restoreReader"), icon: "mdi:restore", variant: "primary", busy: rowBusyAction === "restore", disabled: actionsDisabled, onClick: () => this._restoreCredentialReader(reader) }
      : reader.enabled === false
        ? { label: toggleLabel, icon: "mdi:play-circle-outline", variant: "primary", busy: rowBusyAction === toggleAction, disabled: actionsDisabled, onClick: () => this._saveCredentialReader(reader, { enabled: true, lifecycle_state: "active" }, toggleAction) }
        : ownerTab
          ? { label: t("credentialManager.actions.configureSource"), icon: "mdi:open-in-new", variant: "primary", disabled: actionsDisabled, onClick: () => this._navigateReaderOwner(reader) }
          : null;
    const menuActions = retired
      ? [{ label: t("credentialManager.actions.forgetReader"), icon: "mdi:delete-forever-outline", variant: "danger", busy: rowBusyAction === "forget", disabled: actionsDisabled, onClick: () => this._openCredentialConfirmation({ title: t("credentialManager.actions.forgetReader"), message: t("credentialManager.readers.retiredHelp"), label: t("credentialManager.actions.forgetReader"), icon: "mdi:delete-forever-outline", run: () => this._retireCredentialReader(reader, "forget") }) }]
      : [
          { label: toggleLabel, icon: reader.enabled === false ? "mdi:play-circle-outline" : "mdi:pause-circle-outline", busy: rowBusyAction === toggleAction, disabled: actionsDisabled, onClick: () => this._saveCredentialReader(reader, { enabled: reader.enabled === false, lifecycle_state: reader.enabled === false ? "active" : "disabled" }, toggleAction) },
          !ownerTab && { label: t("credentialManager.actions.removeSource"), icon: "mdi:source-branch-remove", variant: "danger", busy: rowBusyAction === "remove", disabled: actionsDisabled, onClick: () => this._openCredentialConfirmation({ title: t("credentialManager.actions.removeSource"), message: t("credentialManager.readers.retiredHelp"), label: t("credentialManager.actions.removeSource"), icon: "mdi:source-branch-remove", run: () => this._retireCredentialReader(reader) }) },
        ];
    return html`<ha-card class="reader-compact">
      <div class="reader-compact-head">
        <div class="credential-symbol" aria-hidden="true"><ha-icon icon=${reader.source_type === "esphome" ? "mdi:chip" : reader.source_type === "mqtt" ? "mdi:access-point" : "mdi:nfc"}></ha-icon></div>
        <div class="user-heading">
          <div class="user-title-line"><h2>${reader.name || reader.reader_id}</h2><span class="status-badge ${lifecycle === "active" ? "active" : "disabled"}">${this._policyLabel(lifecycle)}</span></div>
          <div class="user-summary">${this._readerSourceLabel(reader.source_type)} · ${reader.reader_id}</div>
          <div class="user-summary">${t("credentialManager.readers.policySummary", {
            behavior: this._policyLabel(policy.behavior || "inherit"),
            verification: this._policyLabel(reader.additional_verification || policy.additional_verification || "credential_only"),
            capability: this._capabilityLabel(reader.security_capability || "untrusted"),
          })}</div>
        </div>
        <div class="card-actions reader-card-actions">
          ${primaryAction ? this._renderCredentialAction(primaryAction) : ""}
          ${this._renderCredentialMenu(`reader-${this._readerOperationKey(reader)}`, menuActions)}
        </div>
      </div>
      ${this._renderFingerprintProtection(reader)}
      ${!retired ? html`<details class="reader-policy-details"><summary>${t("credentialManager.actions.configureBehavior")}</summary>
        <div class="policy-grid" style="margin-top:12px">
          <label><span>${t("credentialManager.labels.securityCapability")}</span><select class="ha-select" ?disabled=${actionsDisabled} @change=${event => this._saveCredentialReader(reader, { security_capability: event.target.value })}>
            ${(registry.metadata?.supported_reader_security_capabilities || []).map(value => html`<option value=${value} ?selected=${(reader.security_capability || "untrusted") === value}>${this._capabilityLabel(value)}</option>`)}</select></label>
          <label><span>${t("credentialManager.labels.additionalVerification")}</span><select class="ha-select" ?disabled=${actionsDisabled} @change=${event => this._saveCredentialReader(reader, { additional_verification: event.target.value })}>
            ${(registry.metadata?.supported_additional_verification || []).map(value => html`<option value=${value} ?selected=${(reader.additional_verification || policy.additional_verification || "credential_only") === value}>${this._policyLabel(value)}</option>`)}</select></label>
        </div>
        ${this._renderCredentialPolicyFields(policy, patch => this._saveCredentialReader(reader, patch), { disabled: actionsDisabled })}
      </details>` : html`<div class="reader-policy-details muted">${t("credentialManager.readers.retiredHelp")}</div>`}
    </ha-card>`;
  }

  _renderEsphomeReaderCandidate(candidate) {
    const t = this.t || ((key) => key);
    const ref = this._readerRef(candidate);
    const state = candidate?.candidate_state
      || (candidate?.registered ? (candidate?.enabled === false ? "disabled_current" : "active_current") : "not_registered");
    const action = this._esphomeCandidateAction(candidate);
    const busyAction = this._readerBusyAction(candidate);
    const inputs = this._readerCredentialInputs(candidate);
    const readiness = this._fingerprintReadiness(candidate);
    const hasFingerprint = inputs.includes("fingerprint");
    const actionConfig = {
      add_to_reader_bindings: ["mdi:link-plus", "primary"],
      open: ["mdi:open-in-new", "tonal"],
      enable: ["mdi:play-circle-outline", "primary"],
      restore: ["mdi:restore", "primary"],
      forget_and_add: ["mdi:link-plus", "warning"],
      retire_and_add: ["mdi:source-branch-sync", "warning"],
      diagnose: ["mdi:stethoscope", "secondary"],
    }[action] || ["mdi:stethoscope", "secondary"];
    return html`<div class="reader-discovery-row">
      <div class="binding-copy">
        <strong>${candidate?.name || ref.node_name || ref.reader_id || t("common.unknown")}</strong>
        <div class="reader-discovery-meta">
          <span>${ref.node_name || ref.managed_device_id || t("common.unknown")}</span>
          ${inputs.length ? html`<span>· ${inputs.join(", ")}</span>` : ""}
          <span class="status-badge ${state === "active_current" ? "active" : state === "offline" ? "needs_attention" : "disabled"}">
            ${t(`credentialManager.discovery.states.${state}`)}
          </span>
        </div>
        ${hasFingerprint ? html`<div class="muted">
          ${readiness.enrollment_ready
            ? t("credentialManager.readers.readiness.ready")
            : this._fingerprintReasonLabel(readiness.reason)}
        </div>` : ""}
      </div>
      <div class="reader-discovery-actions">
        ${this._renderCredentialAction({
          label: busyAction
            ? t("credentialManager.discovery.working")
            : t(`credentialManager.discovery.actions.${action}`),
          icon: actionConfig[0],
          variant: actionConfig[1],
          busy: Boolean(busyAction),
          disabled: Boolean(busyAction),
          onClick: () => this._applyEsphomeReaderCandidate(candidate, action),
        })}
      </div>
    </div>`;
  }

  _renderCredentialReadersModern() {
    const t = this.t || ((key) => key);
    const registry = this.config?.credential_identity || {};
    const readers = registry.readers || [];
    const bindings = registry.reader_bindings || [];
    const identities = registry.identities || [];
    const groups = new Map();
    for (const reader of readers) {
      const lifecycle = reader.lifecycle_state || "active";
      const key = ["removed", "orphaned", "replaced", "unavailable"].includes(lifecycle) ? "unavailable" : reader.source_type || "service";
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(reader);
    }
    const order = ["esphome", "mqtt", "home_assistant_tag", "companion_app", "rf_bridge", "service", "unavailable"];
    return html`
      <ha-card class="manager-section"><div class="section-title">${t("credentialManager.readers.safeFallback")}</div><div class="manager-section-body">
        <div class="muted">${t("credentialManager.readers.safeFallbackHelp")}</div>
        ${this._renderCredentialPolicyFields(registry.authorization_defaults || {}, patch => this._saveCredentialDefaults(patch), { allowInherit: false, disabled: this._credentialPolicyBusy })}
      </div></ha-card>
      <ha-card class="manager-section"><div class="section-title">${t("credentialManager.defaults.title")}</div><div class="manager-section-body">
        <div class="muted">${t("credentialManager.defaults.help")}</div>
        <div class="credential-default-list">${identities.map(identity => html`<div class="credential-default-card"><div class="binding-copy"><strong>${identity.label}</strong><div class="muted">${identity.user_name} · ${this._policyLabel(identity.default_behavior === "inherit" ? (registry.authorization_defaults?.behavior || "authorize_next_action") : identity.default_behavior)}</div></div>${this._renderCredentialAction({ label: t("credentialManager.actions.configureDefault"), icon: "mdi:tune-variant", compact: true, onClick: () => this._openIdentityAction(identity, "policy") })}</div>`)}</div>
      </div></ha-card>
      <ha-card class="manager-section"><div class="section-title">${t("credentialManager.discovery.title")}</div><div class="manager-section-body">
        <div class="muted">${t("credentialManager.discovery.help")}</div>
        ${this._credentialDiscoveryError ? html`<ha-alert alert-type="error">${this._credentialDiscoveryError}</ha-alert>` : ""}
        <div class="reader-discovery-block">
          <strong>${t("credentialManager.readers.availableUnlinked")}</strong>
          <div class="muted">${t("credentialManager.readers.availableUnlinkedHelp")}</div>
          <div class="card-actions">${this._renderCredentialAction({
            label: this._esphomeReaderDiscoveryBusy ? t("credentialManager.discovery.scanning") : t("credentialManager.discovery.scan"),
            icon: "mdi:refresh",
            variant: "tonal",
            busy: this._esphomeReaderDiscoveryBusy,
            disabled: this._esphomeReaderDiscoveryBusy,
            onClick: this._discoverEsphomeReaders,
          })}</div>
          <div class="reader-discovery-list">
            ${(this._esphomeReaderCandidates || []).length
              ? (this._esphomeReaderCandidates || []).map(candidate => this._renderEsphomeReaderCandidate(candidate))
              : html`<div class="credential-empty">${t("credentialManager.discovery.noEsphomeReaders")}</div>`}
          </div>
        </div>
        <div class="reader-discovery-block">
          <strong>${this._readerSourceLabel("home_assistant_tag")}</strong>
          <div class="card-actions">${this._renderCredentialAction({ label: this._haTagReaderDiscoveryBusy ? t("credentialManager.discovery.scanning") : t("credentialManager.discovery.scan"), icon: "mdi:refresh", busy: this._haTagReaderDiscoveryBusy, onClick: () => this._discoverHaTagReaders(false) })}${this._renderCredentialAction({ label: t("credentialManager.discovery.showAll"), icon: "mdi:format-list-bulleted", disabled: this._haTagReaderDiscoveryBusy, onClick: () => this._discoverHaTagReaders(true) })}</div>
          <div class="reader-discovery-list">${(this._haTagReaderCandidates || []).map(candidate => html`<div class="reader-discovery-row"><div class="binding-copy"><strong>${candidate.name}</strong><div class="muted">${candidate.integration_domains?.join(", ") || t("credentialManager.discovery.unknownIntegration")} · ${candidate.registered ? this._policyLabel(candidate.lifecycle_state || "active") : t("credentialManager.discovery.notAdded")}</div></div>${this._renderCredentialAction({ label: candidate.registered ? t("credentialManager.discovery.added") : t("credentialManager.discovery.add"), icon: candidate.registered ? "mdi:check" : "mdi:plus", compact: true, disabled: candidate.registered || this._credentialPolicyBusy, onClick: () => this._registerHaTagReader(candidate.device_id, true) })}</div>`)}</div>
          <details><summary>${t("credentialManager.discovery.manual")}</summary><div class="binding-create-row" style="margin-top:10px"><input class="ha-input" .value=${this._manualHaReaderDeviceId} placeholder=${t("credentialManager.discovery.deviceId")} @input=${event => { this._manualHaReaderDeviceId = event.target.value; }}><span></span>${this._renderCredentialAction({ label: t("credentialManager.discovery.add"), icon: "mdi:plus", disabled: !this._manualHaReaderDeviceId || this._credentialPolicyBusy, onClick: () => this._registerHaTagReader(this._manualHaReaderDeviceId, true) })}</div></details>
        </div>
      </div></ha-card>
      ${order.filter(key => groups.has(key)).map(key => html`<section class="reader-source-group">
        <div class="reader-source-title">${key === "unavailable" ? t("credentialManager.readers.inactiveGroup") : this._readerSourceLabel(key)}</div>
        ${groups.get(key).sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""))).map(reader => this._renderCredentialReaderCard(reader))}
      </section>`)}
      <ha-card class="manager-section"><div class="section-title">${t("credentialManager.readers.overrides")}</div><div class="manager-section-body">
        <div class="muted">${t("credentialManager.readers.overridesHelp")}</div>
        <div class="binding-create-row">
          <select class="ha-select" @change=${event => { this._newCredentialBinding = { ...this._newCredentialBinding, credential_id: event.target.value }; }}><option value="">${t("credentialManager.labels.chooseCredential")}</option>${identities.map(identity => html`<option value=${identity.credential_id}>${identity.user_name} · ${identity.label}</option>`)}</select>
          <select class="ha-select" @change=${event => { this._newCredentialBinding = { ...this._newCredentialBinding, reader_id: event.target.value }; }}><option value="">${t("credentialManager.labels.chooseReader")}</option>${readers.filter(reader => reader.lifecycle_state === "active" && reader.enabled !== false).map(reader => html`<option value=${reader.reader_id}>${reader.name}</option>`)}</select>
          ${this._renderCredentialAction({ label: t("credentialManager.actions.addOverride"), icon: "mdi:link-plus", variant: "primary", busy: this._credentialPolicyBusy, disabled: !this._newCredentialBinding?.credential_id || !this._newCredentialBinding?.reader_id, onClick: () => this._saveCredentialBinding({ ...this._newCredentialBinding, enabled: true, behavior: "inherit" }) })}
        </div>
        <div class="binding-list">${bindings.map(binding => html`<details class="override-card"><summary>${identities.find(row => row.credential_id === binding.credential_id)?.label || binding.credential_id} → ${readers.find(row => row.reader_id === binding.reader_id)?.name || binding.reader_id}${binding.orphaned ? ` · ${this._policyLabel("orphaned")}` : ""}</summary><div class="override-body">
          <div class="muted">${t("credentialManager.readers.pairHelp")}</div>
          ${this._renderCredentialPolicyFields(binding, patch => this._saveCredentialBinding({ ...binding, ...patch }), { disabled: this._credentialPolicyBusy })}
          <div class="card-actions">${this._renderCredentialAction({ label: t("credentialManager.actions.removeOverride"), icon: "mdi:link-off", variant: "danger", compact: true, disabled: this._credentialPolicyBusy, onClick: () => this._openCredentialConfirmation({ title: t("credentialManager.actions.removeOverride"), message: t("credentialManager.readers.pairHelp"), label: t("credentialManager.actions.removeOverride"), icon: "mdi:link-off", run: () => this._removeCredentialBinding(binding.binding_id, { propagateError: true }) }) })}</div>
        </div></details>`)}</div>
      </div></ha-card>
    `;
  }

  _renderCredentialHelp() {
    const t = this.t || ((key) => key);
    const registry = this.config?.credential_identity || {};
    const identities = registry.identities || [];
    const readers = registry.readers || [];
    const activeReaders = readers.filter(reader => reader.lifecycle_state === "active" && reader.enabled !== false);
    const attention = identities.filter(identity => identity.status === "needs_attention" || identity.enabled === false).length
      + readers.filter(reader => ["orphaned", "replaced", "unavailable"].includes(reader.lifecycle_state)).length;
    const composite = identities.filter(identity => identity.tag_material_binding?.mode === "uid_ndef_composite").length;
    return html`<div class="credential-help">
      <section class="credential-help-hero" aria-labelledby="credential-help-title">
        <div class="credential-help-hero-icon"><ha-icon icon="mdi:key-chain-variant"></ha-icon></div>
        <div><h2 id="credential-help-title">${t("users.credentialsManager.help.title")}</h2><p>${t("users.credentialsManager.help.intro")}</p></div>
        <div class="credential-help-snapshot" aria-label=${t("users.credentialsManager.summaryLabel")}>
          <div class="credential-help-stat"><strong>${identities.length}</strong><span>${t("users.credentialsManager.summary.total")}</span></div>
          <div class="credential-help-stat"><strong>${activeReaders.length}</strong><span>${t("users.credentialsManager.allReaders")}</span></div>
          <div class="credential-help-stat"><strong>${composite}</strong><span>${t("users.credentialsPanel.compositeProtected")}</span></div>
          <div class="credential-help-stat"><strong>${attention}</strong><span>${t("users.credentialsManager.filters.needs_attention")}</span></div>
        </div>
      </section>
      <nav class="help-toc" aria-label=${t("credentialManager.help.topics")}>
        <a href="#credential-help-start">${t("credentialManager.actions.enroll")}</a>
        <a href="#credential-help-flow">${t("credentialManager.help.flow")}</a>
        <a href="#credential-help-policy">${t("credentialManager.help.policy")}</a>
        <a href="#credential-help-security">${t("credentialManager.help.security")}</a>
        <a href="#credential-help-troubleshooting">${t("credentialManager.help.troubleshooting")}</a>
      </nav>
      <section class="credential-help-section" id="credential-help-start">
        <div class="credential-help-section-head"><div class="credential-help-card-icon"><ha-icon icon="mdi:map-marker-path"></ha-icon></div><div><h2>${t("users.credentialsManager.help.title")}</h2><p>${t("credentialManager.add.help")}</p></div></div>
        <div class="credential-help-grid">
          <article class="credential-help-action"><div class="credential-help-card-icon"><ha-icon icon="mdi:nfc"></ha-icon></div><h3>${t("credentialManager.actions.enroll")}</h3><p>${t("users.credentialsManager.enrollmentHelp")}</p>${this._renderCredentialAction({ label: t("credentialManager.actions.enroll"), icon: "mdi:nfc", variant: "primary", onClick: this._openAddCredentialPicker })}</article>
          <article class="credential-help-action"><div class="credential-help-card-icon"><ha-icon icon="mdi:tablet"></ha-icon></div><h3>${t("users.credentialsPanel.panelScanTitle")}</h3><p>${t("users.credentialsPanel.panelScanHelp")}</p>${(this._registrationPanels || []).length
            ? this._renderCredentialAction({ label: t("users.credentialsPanel.panelScanAction"), icon: "mdi:tablet", onClick: () => this._openPanelScanPicker() })
            : html`<p class="muted">${t("users.credentialsPanel.panelScanNoPanels")}</p>`}</article>
          <article class="credential-help-action"><div class="credential-help-card-icon"><ha-icon icon="mdi:access-point"></ha-icon></div><h3>${t("credentialManager.labels.reader")}</h3><p>${t("credentialManager.discovery.help")}</p>${this._renderCredentialAction({ label: t("credentialManager.labels.allReaders"), icon: "mdi:access-point", onClick: () => { this._credentialManagerTab = "readers"; } })}</article>
          <article class="credential-help-action"><div class="credential-help-card-icon"><ha-icon icon="mdi:test-tube"></ha-icon></div><h3>${t("credentialManager.test.title")}</h3><p>${t("credentialManager.test.help")}</p>${this._renderCredentialAction({ label: t("credentialManager.actions.runSafeTest"), icon: "mdi:test-tube", onClick: this._openCredentialTestDialog })}</article>
        </div>
      </section>
      <section class="credential-help-section" id="credential-help-flow">
        <div class="credential-help-section-head"><div class="credential-help-card-icon"><ha-icon icon="mdi:transit-connection-variant"></ha-icon></div><div><h2>${t("credentialManager.help.flowTitle")}</h2><p>${t("users.credentialsManager.help.ownershipBody")}</p></div></div>
        <div class="credential-help-flow">
          <div class="process-step"><strong><span class="step-number">1</span>${t("credentialManager.help.present")}</strong><span class="muted">${t("credentialManager.help.presentHelp")}</span></div>
          <div class="process-step"><strong><span class="step-number">2</span>${t("credentialManager.help.verify")}</strong><span class="muted">${t("credentialManager.help.verifyHelp")}</span></div>
          <div class="process-step"><strong><span class="step-number">3</span>${t("credentialManager.help.applyPolicy")}</strong><span class="muted">${t("credentialManager.help.applyPolicyHelp")}</span></div>
        </div>
      </section>
      <section class="credential-help-section" id="credential-help-policy">
        <div class="credential-help-section-head"><div class="credential-help-card-icon"><ha-icon icon="mdi:shield-account-outline"></ha-icon></div><div><h2>${t("users.credentialsManager.help.precedenceTitle")}</h2><p>${t("users.credentialsManager.help.precedenceBody")}</p></div></div>
        <div class="credential-help-grid">
          <article class="credential-help-policy identify"><span class="status-badge">${t("credentialManager.behavior.identifyOnly")}</span><h3>${t("credentialManager.behavior.identifyOnly")}</h3><p>${t("credentialManager.policy.identifyHelp")}</p></article>
          <article class="credential-help-policy authenticate"><span class="status-badge">${t("credentialManager.behavior.authorizeNextAction")}</span><h3>${t("users.credentialsManager.help.nextActionTitle")}</h3><p>${t("users.credentialsManager.help.nextActionBody")}</p></article>
          <article class="credential-help-policy direct"><span class="status-badge">${t("credentialManager.behavior.directAction")}</span><h3>${t("users.credentialsManager.help.directActionTitle")}</h3><p>${t("users.credentialsManager.help.directActionBody")}</p></article>
        </div>
        <ha-alert alert-type="info"><strong>${t("users.credentialsManager.help.trustTitle")}</strong><br>${t("users.credentialsManager.help.trustBody")}</ha-alert>
      </section>
      <section class="credential-help-section" id="credential-help-security">
        <div class="credential-help-section-head"><div class="credential-help-card-icon"><ha-icon icon="mdi:shield-lock-outline"></ha-icon></div><div><h2>${t("users.credentialsManager.help.privacyTitle")}</h2><p>${t("users.credentialsManager.help.privacyBody")}</p></div></div>
        <div class="credential-help-security">
          <article class="credential-help-security-card"><div class="credential-help-card-icon"><ha-icon icon="mdi:nfc-variant"></ha-icon></div><h3>${t("users.credentialsPanel.compositeProtected")}</h3><p>${t("users.credentialsPanel.compositeProtectedHelp")}</p></article>
          <article class="credential-help-security-card warning"><div class="credential-help-card-icon"><ha-icon icon="mdi:alert-outline"></ha-icon></div><h3>${t("users.credentialsPanel.uidOnlyLegacy")}</h3><p>${t("users.credentialsPanel.uidOnlyEnrollmentWarning")}</p></article>
          <article class="credential-help-security-card"><div class="credential-help-card-icon"><ha-icon icon="mdi:fingerprint"></ha-icon></div><h3>${t("credentialManager.fingerprintProtection.title")}</h3><p>${t("credentialManager.fingerprintProtection.states.protected_verified")}</p></article>
          <article class="credential-help-security-card"><div class="credential-help-card-icon"><ha-icon icon="mdi:account-lock-outline"></ha-icon></div><h3>${t("users.credentialsManager.help.ownershipTitle")}</h3><p>${t("users.credentialsManager.help.ownershipBody")}</p></article>
        </div>
      </section>
      <section class="credential-help-section" id="credential-help-troubleshooting">
        <div class="credential-help-section-head"><div class="credential-help-card-icon"><ha-icon icon="mdi:lifebuoy"></ha-icon></div><div><h2>${t("credentialManager.help.troubleshooting")}</h2><p>${t("credentialManager.help.troubleshootingHelp")}</p></div></div>
        <details class="credential-help-details" open><summary>${t("credentialManager.test.title")}</summary><div><p>${t("credentialManager.test.help")}</p><div class="card-actions">${this._renderCredentialAction({ label: t("credentialManager.actions.runSafeTest"), icon: "mdi:test-tube", onClick: this._openCredentialTestDialog })}${this._renderCredentialAction({ label: t("credentialManager.actions.activity"), icon: "mdi:history", onClick: this._openCredentialActivityDialog })}</div></div></details>
        <details class="credential-help-details"><summary>${t("credentialManager.readers.inactiveGroup")}</summary><div><p>${t("credentialManager.readers.retiredHelp")}</p>${this._renderCredentialAction({ label: t("credentialManager.labels.allReaders"), icon: "mdi:access-point", onClick: () => { this._credentialManagerTab = "readers"; } })}</div></details>
        <details class="credential-help-details"><summary>${t("users.credentialsPanel.compositeProtected")}</summary><div><p>${t("users.credentialsPanel.compositeEnrollmentHelp")}</p><p>${t("users.credentialsPanel.uidOnlyEnrollmentWarning")}</p></div></details>
      </section>
    </div>`;
  }

  _renderCredentialUtilityDialog() {
    const t = this.t || ((key) => key);
    const mode = this._credentialUtilityDialog;
    if (!mode) return html``;
    const identities = this._credentialIdentities();
    const readers = (this.config?.credential_identity?.readers || []).filter(reader => reader.lifecycle_state === "active" && reader.enabled !== false);
    if (mode === "test") {
      const state = this._credentialPolicyTest || {};
      const policy = state.result?.effective_policy;
      return html`<rubise-dialog open icon="mdi:key-chain" heading=${t("credentialManager.test.title")} @closed=${this._closeCredentialUtilityDialog}><div class="dialog-form utility-dialog">
        ${this._renderCredentialScanTest()}
        <details class="credential-policy-check"><summary>${t("credentialManager.test.withoutScan")}</summary><div>
        <p class="muted">${t("credentialManager.test.help")}</p>
        <label><span>${t("credentialManager.labels.credential")}</span><select class="ha-select" @change=${event => { this._credentialPolicyTest = { ...state, credential_id: event.target.value, result: null }; }}><option value="">${t("credentialManager.labels.chooseCredential")}</option>${identities.map(identity => html`<option value=${identity.credential_id}>${identity.user_name} · ${identity.label}</option>`)}</select></label>
        <label><span>${t("credentialManager.labels.reader")}</span><select class="ha-select" @change=${event => { this._credentialPolicyTest = { ...this._credentialPolicyTest, reader_id: event.target.value, result: null }; }}><option value="">${t("credentialManager.labels.chooseReader")}</option>${readers.map(reader => html`<option value=${reader.reader_id}>${reader.name} · ${this._readerSourceLabel(reader.source_type)}</option>`)}</select></label>
        ${state.result?.error ? html`<ha-alert alert-type="error">${state.result.error}</ha-alert>` : ""}
        ${policy ? html`<ha-alert alert-type=${state.result.ready ? "success" : "warning"}><strong>${state.result.ready ? t("credentialManager.test.ready") : t("credentialManager.test.needsAttention")}</strong><br>${this._policyLabel(policy.behavior)} · ${this._policyLabel(policy.source)} · ${this._policyLabel(policy.security_capability)} · ${this._policyLabel(policy.additional_verification)}</ha-alert>` : ""}
        <div class="card-actions">${this._renderCredentialAction({ label: state.busy ? t("credentialManager.test.testing") : t("credentialManager.actions.runSafeTest"), icon: "mdi:test-tube", busy: state.busy, disabled: !state.credential_id || !state.reader_id, onClick: this._runCredentialPolicyTest })}</div>
        </div></details>
        <div class="dialog-actions">${this._renderCredentialAction({ label: t("credentialManager.actions.close"), icon: "mdi:close", onClick: this._closeCredentialUtilityDialog })}</div>
      </div></rubise-dialog>`;
    }
    const filters = this._credentialActivityFilters || {};
    return html`<rubise-dialog open icon="mdi:key-chain" heading=${t("credentialManager.activity.title")} @closed=${this._closeCredentialUtilityDialog}><div class="dialog-form utility-dialog">
      <div class="activity-filters">
        <select class="ha-select" aria-label=${t("credentialManager.labels.allUsers")} @change=${event => { this._credentialActivityFilters = { ...filters, user_id: event.target.value }; }}><option value="">${t("credentialManager.labels.allUsers")}</option>${(this.config?.users || []).map(user => html`<option value=${user.id}>${user.name}</option>`)}</select>
        <select class="ha-select" aria-label=${t("credentialManager.labels.allCredentials")} @change=${event => this._filterActivityByCredential(event.target.value)}><option value="">${t("credentialManager.labels.allCredentials")}</option>${identities.map(identity => html`<option value=${identity.credential_id}>${identity.label}</option>`)}<option value=${ACTION_TAGS}>${t("credentialManager.actionTags.title")}</option>${this._actionTags().map(tag => html`<option value=${tag.id}>${tag.name}</option>`)}</select>
        <select class="ha-select" aria-label=${t("credentialManager.labels.allReaders")} @change=${event => { this._credentialActivityFilters = { ...this._credentialActivityFilters, reader_id: event.target.value }; }}><option value="">${t("credentialManager.labels.allReaders")}</option>${(this.config?.credential_identity?.readers || []).map(reader => html`<option value=${reader.reader_id}>${reader.name}</option>`)}</select>
        <rubise-textfield label=${t("credentialManager.labels.event")} .value=${filters.event || ""} @input=${event => { this._credentialActivityFilters = { ...this._credentialActivityFilters, event: event.target.value }; }}></rubise-textfield>
        <rubise-textfield label=${t("credentialManager.labels.result")} .value=${filters.result || ""} @input=${event => { this._credentialActivityFilters = { ...this._credentialActivityFilters, result: event.target.value }; }}></rubise-textfield>
        ${this._renderCredentialAction({ label: t("credentialManager.actions.applyFilters"), icon: "mdi:filter-check", onClick: () => { this._credentialActivityPage = 1; this._loadCredentialActivity(); } })}
      </div>
      <div class="activity-list">${this._credentialActivityBusy ? html`<div class="muted">${t("credentialManager.activity.loading")}</div>` : this._credentialActivityRows.map(entry => html`<div class="activity-entry"><div class="activity-entry-copy"><strong>${entry.action ? this._activityCodeLabel("actions", entry.action) : t("credentialManager.activity.entry")}</strong><div class="activity-entry-meta">${entry.ts ? this._formatTs(entry.ts) : ""}<br>${this._credentialActivitySubject(entry)}</div></div><span class="status-badge ${entry.result === "accepted" || entry.result === "success" ? "active" : entry.result === "failed" || entry.result === "failure" ? "needs_attention" : "disabled"}">${this._activityCodeLabel("results", entry.result || "info")}</span></div>`)}</div>
      <div class="activity-pagination">${this._renderCredentialAction({ label: t("credentialManager.actions.previous"), icon: "mdi:chevron-left", compact: true, disabled: this._credentialActivityBusy || this._credentialActivityPage <= 1, onClick: () => { this._credentialActivityPage = Math.max(1, this._credentialActivityPage - 1); this._loadCredentialActivity(); } })}<span>${t("credentialManager.activity.records", { count: this._credentialActivityTotal, page: this._credentialActivityPage, pages: this._credentialActivityPages || 1 })}</span>${this._renderCredentialAction({ label: t("credentialManager.actions.next"), icon: "mdi:chevron-right", compact: true, disabled: this._credentialActivityBusy || this._credentialActivityPage >= (this._credentialActivityPages || 1), onClick: () => { this._credentialActivityPage = Math.min(this._credentialActivityPages || 1, this._credentialActivityPage + 1); this._loadCredentialActivity(); } })}</div>
      <ha-alert alert-type="warning">${t("credentialManager.activity.cleanupHelp")}</ha-alert>
      <rubise-textfield label=${t("users.adminPin")} type="password" inputmode="numeric" .value=${filters.admin_pin || ""} @input=${event => { this._credentialActivityFilters = { ...this._credentialActivityFilters, admin_pin: event.target.value }; }}></rubise-textfield>
      <div class="card-actions">${this._renderCredentialAction({ label: t("credentialManager.actions.cleanupNow"), icon: "mdi:broom", disabled: !String(filters.admin_pin || "").trim(), onClick: () => this._openCredentialConfirmation({ title: t("credentialManager.actions.cleanupNow"), message: t("credentialManager.activity.cleanupHelp"), label: t("credentialManager.actions.cleanupNow"), icon: "mdi:broom", variant: "warning", run: () => this._mutateCredentialActivity("cleanup") }) })}${this._renderCredentialAction({ label: t("credentialManager.actions.deleteFiltered"), icon: "mdi:filter-remove", variant: "danger", disabled: !String(filters.admin_pin || "").trim(), onClick: () => this._openCredentialConfirmation({ title: t("credentialManager.actions.deleteFiltered"), message: t("credentialManager.activity.cleanupHelp"), label: t("credentialManager.actions.deleteFiltered"), icon: "mdi:filter-remove", run: () => this._mutateCredentialActivity("delete_filtered") }) })}${this._renderCredentialAction({ label: t("credentialManager.actions.clearAll"), icon: "mdi:delete-sweep", variant: "danger", disabled: !String(filters.admin_pin || "").trim(), onClick: () => this._openCredentialConfirmation({ title: t("credentialManager.actions.clearAll"), message: t("credentialManager.activity.cleanupHelp"), label: t("credentialManager.actions.clearAll"), icon: "mdi:delete-sweep", run: () => this._mutateCredentialActivity("clear") }) })}</div>
      <div class="dialog-actions">${this._renderCredentialAction({ label: t("credentialManager.actions.close"), icon: "mdi:close", onClick: this._closeCredentialUtilityDialog })}</div>
    </div></rubise-dialog>`;
  }

  _credentialUser(identity) {
    return (this.config?.users || []).find(user => user.id === identity?.user_id) || null;
  }

  _credentialIcon(type) {
    if (type === "fingerprint") return "mdi:fingerprint";
    if (type === "rfid") return "mdi:card-account-details-outline";
    return "mdi:tag-outline";
  }

  _credentialBindingLabel(binding) {
    const t = this.t || ((key) => key);
    if (binding?.type === "fingerprint_template") {
      return t("users.credentialsManager.fingerprintBinding", {
        reader: this._credentialReaderName(binding.reader_id || binding.managed_device_id) || t("common.unknown"),
        slot: binding.template_slot ?? t("common.unknown"),
      });
    }
    return this._credentialReaderName(binding?.reader_id || binding?.managed_device_id) || t("users.credentialsManager.readerBinding");
  }

  _credentialReaderName(id) {
    if (!id) return "";
    const readers = this.config?.credential_identity?.readers || [];
    return readers.find(reader => reader?.reader_id === id || (reader?.reader_id_aliases || []).includes(id)
      || reader?.source_binding?.device_id === id)?.name || String(id);
  }

  _renderCredentialCard(identity) {
    const t = this.t || ((key) => key);
    const status = identity.effective_status || "needs_attention";
    const expanded = this._expandedCredentials?.has(identity.credential_id) === true;
    const aliases = Array.isArray(identity.aliases) ? identity.aliases : [];
    const bindings = Array.isArray(identity.bindings) ? identity.bindings : [];
    const tagMaterial = identity.tag_material_binding || {};
    const compositeTag = tagMaterial.mode === "uid_ndef_composite";
    const detailsId = `credential-${String(identity.credential_id || "unknown").replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    const recentScans = (this.config?.credential_identity?.recent_scans || []).filter(entry =>
      entry?.credential_id === identity.credential_id ||
      (entry?.user_id === identity.user_id && !entry?.credential_id)
    ).slice(-5).reverse();
    const testResult = this._credentialTestResults?.[identity.credential_id];
    const needsAttention = status === "needs_attention";
    const revoked = identity.revoked === true || status === "revoked";
    const canEnable = !revoked && (identity.enabled === false || status === "disabled");
    const primaryAction = revoked
      ? { label: t("common.delete"), icon: "mdi:delete-outline", variant: "danger", onClick: () => this._openIdentityAction(identity, "delete") }
      : canEnable
      ? { label: t("common.enable"), icon: "mdi:play-circle-outline", variant: "primary", onClick: () => this._openIdentityAction(identity, "enable") }
      : needsAttention
        ? { label: t("users.credentialsManager.testCredential"), icon: "mdi:shield-search", variant: "warning", onClick: () => this._testCredentialIdentity(identity) }
        : { label: t("users.credentialsManager.authorization.editPolicy"), icon: "mdi:shield-key-outline", variant: "primary", onClick: () => this._openIdentityAction(identity, "policy") };
    const menuActions = [
      !revoked && !needsAttention && { label: t("users.credentialsManager.testCredential"), icon: "mdi:shield-search", onClick: () => this._testCredentialIdentity(identity) },
      !revoked && (canEnable || needsAttention) && { label: t("users.credentialsManager.authorization.editPolicy"), icon: "mdi:shield-key-outline", onClick: () => this._openIdentityAction(identity, "policy") },
      !revoked && ["tag", "rfid"].includes(identity.credential_type) && { label: t("users.credentialsPanel.linkAlias"), icon: "mdi:link-plus", onClick: () => this._openTagEnrollmentDialog({ id: identity.user_id, name: identity.user_name }, identity) },
      !revoked && !canEnable && { label: t("common.disable"), icon: "mdi:pause-circle-outline", onClick: () => this._openIdentityAction(identity, "disable") },
      { label: t("common.delete"), icon: "mdi:delete-outline", variant: "danger", onClick: () => this._openIdentityAction(identity, "delete") },
    ];
    return html`
      <ha-card class="canonical-credential ${status}">
        <div class="canonical-head">
          <div class="credential-symbol" aria-hidden="true"><ha-icon icon=${this._credentialIcon(identity.credential_type)}></ha-icon></div>
          <div class="user-heading">
            <div class="user-title-line">
              <h2>${identity.label || this._credentialTypeLabel(identity.credential_type)}</h2>
              <span class="status-badge role">${this._credentialTypeLabel(identity.credential_type)}</span>
              <span class="status-badge ${status}">${this._credentialStatusLabel(status)}</span>
              ${["tag", "rfid"].includes(identity.credential_type) ? html`
                <span class="status-badge ${compositeTag ? "active" : "needs_attention"}">
                  ${t(compositeTag ? "users.credentialsPanel.compositeProtected" : "users.credentialsPanel.uidOnlyLegacy")}
                </span>
              ` : ""}
            </div>
            <div class="user-summary">${identity.user_name || t("common.unknown")} · ${formatUserRole(identity.user_role || "user", t)}</div>
            <div class="user-summary">${t("users.credentialsManager.aliasBindingSummary", { aliases: aliases.length, bindings: bindings.length })}</div>
          </div>
          <div class="card-actions">
            ${this._renderCredentialAction(primaryAction)}
            ${this._renderCredentialMenu(`identity-${identity.credential_id}`, menuActions)}
            <button class="expand-button" type="button" aria-expanded=${String(expanded)} aria-controls=${detailsId}
              aria-label=${expanded ? t("users.credentialsManager.collapseCredential") : t("users.credentialsManager.expandCredential")}
              @click=${() => this._toggleCredentialExpanded(identity.credential_id)}>
              <ha-icon icon=${expanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon>
            </button>
          </div>
        </div>
        ${expanded ? html`
          <div class="canonical-details" id=${detailsId}>
            <section>
              <h3>${t("users.credentialsManager.identityDetails")}</h3>
              <dl class="detail-list">
                <dt>${t("users.credentialsManager.owner")}</dt><dd>${identity.user_name || identity.user_id || t("common.unknown")}</dd>
                <dt>${t("users.credentialsManager.allowedActions")}</dt><dd>${(identity.allowed_actions || []).map(action => this._policyLabel(action)).join(", ") || t("users.credentialsManager.inheritRole")}</dd>
                <dt>${t("users.credentialsManager.created")}</dt><dd>${identity.created_at ? this._formatTs(identity.created_at) : t("common.unknown")}</dd>
                <dt>${t("users.credentialsManager.lastUsed")}</dt><dd>${identity.last_used_at ? this._formatTs(identity.last_used_at) : t("users.credentialsManager.neverUsed")}</dd>
                <dt>${t("users.credentialsManager.lastReader")}</dt><dd>${this._credentialReaderName(identity.last_used_reader_id) || t(identity.last_used_at ? "common.unknown" : "users.credentialsManager.neverUsed")}</dd>
                ${["tag", "rfid"].includes(identity.credential_type) ? html`
                  <dt>${t("users.credentialsPanel.tagProtection")}</dt>
                  <dd>${t(compositeTag ? "users.credentialsPanel.compositeProtectedHelp" : "users.credentialsPanel.uidOnlyLegacyHelp")}</dd>
                  ${compositeTag ? html`
                    <dt>${t("users.credentialsPanel.tagDetails")}</dt>
                    <dd>${tagMaterial.tag_technology || t("common.unknown")} · UID ${tagMaterial.uid_byte_length || "?"} bytes · ${tagMaterial.ndef_record_count || 0} NDEF record(s) · ${tagMaterial.has_ha_tag_uuid ? t("users.credentialsPanel.haUuidPresent") : t("users.credentialsPanel.haUuidAbsent")}</dd>
                  ` : ""}
                ` : ""}
              </dl>
            </section>
            <section>
              <h3>${t("users.credentialsManager.aliases")}</h3>
              <div class="alias-list">
                ${aliases.length ? aliases.map(alias => html`
                  <div class="alias-row">
                    <div class="binding-copy">
                      <strong>${alias.masked_value || t("users.credentialsPanel.maskedUidUnavailable")}</strong>
                      <div class="muted">${alias.source ? `${this._readerSourceLabel(alias.source)} · ` : ""}${this._credentialReaderName(alias.reader_id) || t("users.credentialsManager.anyReader")}${alias.tag_material_mode === "uid_ndef_composite" ? ` · ${t("users.credentialsPanel.compositeProtected")}` : ""}</div>
                    </div>
                    <div class="card-actions">
                      <span class="status-badge ${alias.revoked ? "revoked" : "active"}">${alias.revoked ? t("users.credentialsPanel.revoked") : t("users.credentialsManager.status.active")}</span>
                      ${this._renderCredentialMenu(`alias-${alias.alias_id || alias.masked_value}`, [
                        { label: t("users.credentialsPanel.revokeAlias"), icon: "mdi:link-off", disabled: alias.revoked === true, onClick: () => this._openTagAliasActionDialog(identity, alias, "revoke") },
                        { label: t("users.credentialsPanel.deleteAlias"), icon: "mdi:delete-outline", variant: "danger", onClick: () => this._openTagAliasActionDialog(identity, alias, "delete") },
                      ])}
                    </div>
                  </div>
                `) : html`<div class="muted">${t("users.credentialsManager.noAliases")}</div>`}
              </div>
            </section>
            <section>
              <h3>${t("users.credentialsManager.readerBindings")}</h3>
              <div class="binding-list">
                ${bindings.length ? bindings.map(binding => html`
                  <div class="binding-row">
                    <div class="binding-copy">
                      <strong>${this._credentialBindingLabel(binding)}</strong>
                      <div class="muted">${this._credentialStatusLabel(binding.status || (binding.enabled === false ? "disabled" : "active"))}</div>
                    </div>
                    <div class="card-actions">
                      ${this._renderCredentialAction({
                        label: binding.enabled === false ? t("common.enable") : t("common.disable"),
                        icon: binding.enabled === false ? "mdi:play-circle-outline" : "mdi:pause-circle-outline",
                        compact: true,
                        onClick: () => this._openIdentityAction(identity, binding.enabled === false ? "binding_enable" : "binding_disable", { binding }),
                      })}
                    </div>
                  </div>
                `) : html`<div class="muted">${t("users.credentialsManager.noBindings")}</div>`}
              </div>
            </section>
            <section>
              <h3>${t("users.credentialsManager.activity")}</h3>
              ${testResult ? html`<div class="credential-test-result ${testResult.ready ? "ready" : "needs_attention"}">
                ${testResult.pending ? t("users.credentialsManager.testing") : testResult.error || t(testResult.ready ? "users.credentialsManager.testReady" : "users.credentialsManager.testNeedsAttention", { status: this._credentialStatusLabel(testResult.status) })}
              </div>` : ""}
              <div class="binding-list">
                ${recentScans.length ? recentScans.map(entry => html`<div class="binding-row">
                  <div class="binding-copy"><strong>${entry.action ? this._activityCodeLabel("actions", entry.action) : t("credentialManager.activity.entry")}</strong>
                    <div class="muted">${entry.ts ? this._formatTs(entry.ts) : ""} · ${entry.reader_name || entry.reader_id || (this.t || (key => key))("users.credentialsManager.anyReader")}</div>
                  </div><span class="status-badge ${["accepted", "success"].includes(entry.result) ? "active" : "needs_attention"}">${this._activityCodeLabel("results", entry.result || "info")}</span>
                </div>`) : html`<div class="muted">${t("users.credentialsManager.noActivity")}</div>`}
              </div>
            </section>
            <section>
              <h3>${t("users.credentialsManager.security")}</h3>
              <dl class="detail-list">
                <dt>${t("users.credentialsManager.effectiveStatus")}</dt><dd>${this._credentialStatusLabel(status)}</dd>
                <dt>${t("users.credentialsManager.userAccess")}</dt><dd>${this._renderTemporaryMeta({ temporary_access: identity.access })}</dd>
                <dt>${t("users.credentialsManager.hardwareAuthority")}</dt><dd>${t("users.credentialsManager.hardwareAuthorityHelp")}</dd>
              </dl>
            </section>
          </div>
        ` : ""}
      </ha-card>
    `;
  }

  _renderCredentialUserGroup(user, identities) {
    const t = this.t || ((key) => key);
    const expanded = this._expandedCredentialUsers?.has(user.id) === true;
    const active = identities.filter(identity => identity.effective_status === "active").length;
    const attention = identities.filter(identity => identity.effective_status === "needs_attention").length;
    const detailsId = `credential-user-${String(user.id || "unknown").replace(/[^a-zA-Z0-9_-]/g, "-")}`;
    return html`<ha-card class="credential-user-group">
      <div class="credential-user-head">
        <div class="user-symbol" aria-hidden="true"><ha-icon icon="mdi:account-key"></ha-icon></div>
        <div class="user-heading"><div class="user-title-line"><h2>${user.name}</h2><span class="status-badge role">${formatUserRole(user.role || "user", t)}</span></div>
          <div class="user-summary">${t("users.credentialsManager.userGroupSummary", { count: identities.length, active })}${attention ? ` · ${t("users.credentialsManager.userGroupAttention", { count: attention })}` : ""}</div>
        </div>
        <div class="card-actions">
          ${this._renderCredentialAction({ label: t("credentialManager.actions.enroll"), icon: "mdi:plus", variant: "tonal", onClick: () => { this._credentialUserFilter = user.id; this._openAddCredentialPicker(); } })}
          <button class="expand-button" type="button" aria-expanded=${String(expanded)} aria-controls=${detailsId}
            aria-label=${expanded ? t("users.modern.collapseUser", { name: user.name }) : t("users.modern.expandUser", { name: user.name })}
            @click=${() => this._toggleCredentialUserExpanded(user.id)}><ha-icon icon=${expanded ? "mdi:chevron-up" : "mdi:chevron-down"}></ha-icon></button>
        </div>
      </div>
      ${expanded ? html`<div id=${detailsId} class="credential-user-body">${identities.map(identity => this._renderCredentialCard(identity))}</div>` : ""}
    </ha-card>`;
  }

  _renderCredentialsWorkspace() {
    const t = this.t || ((key) => key);
    const all = this._credentialIdentities();
    const identities = all.filter(identity => this._credentialMatches(identity));
    const summary = this.config?.credential_identity?.summary || {};
    const filters = ["all", "tag", "rfid", "fingerprint", "action_tag", "active", "disabled", "expired", "needs_attention"];
    const allActionTags = this._actionTags();
    const actionTags = allActionTags.filter(tag => this._actionTagMatches(tag));
    const homeAssistantTags = this._freeHomeAssistantTags();
    const readers = [...new Set([...all.flatMap(identity => [
      ...(identity.aliases || []).map(alias => alias.reader_id),
      ...(identity.bindings || []).flatMap(binding => [binding.reader_id, binding.managed_device_id]),
    ]), ...allActionTags.flatMap(tag => tag.reader_ids || [])].filter(Boolean))].sort();
    const usable = allActionTags.filter(tag => tag.enabled !== false).length;
    const sources = [...new Set(all.flatMap(identity => (identity.aliases || []).flatMap(alias => [alias.source, alias.kind]).filter(Boolean)))].sort();
    const usersWithCredentials = (this.config?.users || []).map(user => ({
      user,
      identities: identities.filter(identity => identity.user_id === user.id),
    })).filter(group => group.identities.length > 0);
    return html`
      <section class="credential-workspace">
        <div class="credential-live-region" aria-live="polite" aria-atomic="true">${this._credentialNotice || this._credentialError || ""}</div>
        <header class="feature-header">
          <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:key-chain"></ha-icon></div>
          <div class="feature-copy">
            <h1>${t("users.credentialsManager.title")}</h1>
            <p class="feature-subtitle">${t("users.credentialsManager.subtitle")}</p>
          </div>
          <div class="header-actions">
            ${this._renderCredentialAction({ label: t("credentialManager.actions.addTag"), icon: "mdi:plus", variant: "primary", onClick: this._openAddTagPicker })}
            ${(this._registrationPanels || []).length ? this._renderCredentialAction({ label: t("users.credentialsPanel.panelScanAction"), icon: "mdi:tablet", onClick: () => this._openPanelScanPicker() }) : ""}
            ${this._renderCredentialAction({ label: t("credentialManager.actions.activity"), icon: "mdi:history", onClick: this._openCredentialActivityDialog })}
            ${this._renderCredentialAction({ label: t("credentialManager.actions.test"), icon: "mdi:test-tube", onClick: this._openCredentialTestDialog })}
            ${this._renderCredentialAction({ label: t("credentialManager.tabs.help"), icon: "mdi:help-circle-outline", onClick: () => { this._credentialManagerTab = "help"; } })}
          </div>
        </header>
        ${this._renderCredentialManagerNavigation()}
        ${this._credentialManagerTab === "readers" ? this._renderCredentialReadersModern() : ""}

        ${this._credentialManagerTab === "help" ? this._renderCredentialHelp() : ""}
        ${this._credentialManagerTab === "credentials" ? html`
          <div class="summary-strip credential-summary" aria-label=${t("users.credentialsManager.summaryLabel")}>
            ${[
              ["total", (summary.total ?? all.length) + allActionTags.length],
              ["enabled", (summary.enabled ?? all.filter(row => row.enabled !== false).length) + usable],
              ["disabled", (summary.disabled ?? all.filter(row => row.enabled === false).length) + allActionTags.length - usable],
              ["tag", all.filter(row => row.credential_type === "tag").length],
              ["rfid", all.filter(row => row.credential_type === "rfid").length],
              ["fingerprint", all.filter(row => row.credential_type === "fingerprint").length],
              ["action_tag", allActionTags.length],
            ].map(([key, value]) => html`<div class="summary-item"><span class="summary-value">${value}</span><span class="summary-label">${t(`users.credentialsManager.summary.${key}`)}</span></div>`)}
          </div>
          <div class="credential-toolbar">
            <rubise-textfield type="search" label=${t("users.credentialsManager.search")} .value=${this._credentialSearch || ""}
              @input=${event => { this._credentialSearch = event.target.value; }}></rubise-textfield>
            <select class="ha-select" aria-label=${t("users.credentialsManager.filterByUser")} @change=${event => { this._credentialUserFilter = event.target.value; }}>
              <option value="all">${t("users.credentialsManager.allUsers")}</option>
              ${(this.config?.users || []).map(user => html`<option value=${user.id} ?selected=${this._credentialUserFilter === user.id}>${user.name}</option>`)}
            </select>
            <select class="ha-select" aria-label=${t("users.credentialsManager.filterByTypeStatus")} @change=${event => { this._credentialFilter = event.target.value; }}>
              ${filters.map(value => html`<option value=${value} ?selected=${(this._credentialFilter || "all") === value}>${t(`users.credentialsManager.filters.${value}`)}</option>`)}
            </select>
            <select class="ha-select" aria-label=${t("users.credentialsManager.filterByReader")} @change=${event => { this._credentialReaderFilter = event.target.value; }}>
              <option value="all">${t("users.credentialsManager.allReaders")}</option>
              ${readers.map(value => html`<option value=${value} ?selected=${this._credentialReaderFilter === value}>${value}</option>`)}
            </select>
            <select class="ha-select" aria-label=${t("users.credentialsManager.filterBySource")} @change=${event => { this._credentialSourceFilter = event.target.value; }}>
              <option value="all">${t("users.credentialsManager.allSources")}</option>
              ${sources.map(value => html`<option value=${value} ?selected=${this._credentialSourceFilter === value}>${value}</option>`)}
            </select>
            <label class="switch-row compact"><span>${t("users.credentialsManager.attentionOnly")}</span><ha-switch .checked=${this._credentialAttentionOnly} @change=${event => { this._credentialAttentionOnly = event.target.checked; }}></ha-switch></label>
          </div>
          ${this._renderCredentialEnrollmentCard()}
          <div class="credential-list">${usersWithCredentials.map(group => this._renderCredentialUserGroup(group.user, group.identities))}
            ${actionTags.length ? this._renderActionTagGroup(actionTags) : ""}
            ${homeAssistantTags.length || this._homeAssistantTags === null ? this._renderHomeAssistantTagGroup(homeAssistantTags) : ""}</div>
          ${this._tagLabel ? renderTagLabel(this._tagLabel, { html, t, onClose: () => { this._tagLabel = null; } }) : ""}
          ${identities.length === 0 && !actionTags.length && !homeAssistantTags.length ? html`
            <div class="credential-empty-state"><strong>${t("users.credentialsManager.empty")}</strong><br>${t("users.credentialsManager.emptyHelp")}</div>
          ` : ""}
        ` : ""}
      </section>
    `;
  }

  _renderUserList() {
    const t = this.t || ((key) => key);
    const allUsers = Array.isArray(this.config?.users) ? this.config.users : [];
    const users = this._sortUsers(allUsers.filter(user => this._userMatchesFilter(user)));
    const counts = {
      total: allUsers.length,
      active: allUsers.filter(user => this._userStatus(user) === "active").length,
      scheduled: allUsers.filter(user => this._userStatus(user) === "scheduled").length,
      expired: allUsers.filter(user => this._userStatus(user) === "expired").length,
      disabled: allUsers.filter(user => this._userStatus(user) === "disabled").length,
      temporary: allUsers.filter(user => this._isTemporaryUser(user)).length,
    };
    const filters = ["all", "active", "scheduled", "expired", "disabled", "temporary"];
    return html`
      <section class="users-surface">
        <header class="feature-header">
          <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:account-multiple"></ha-icon></div>
          <div class="feature-copy">
            <h1>${t("users.title")}</h1>
            <p class="feature-subtitle">${t("users.modern.subtitle")}</p>
          </div>
          <div class="header-actions">
            <rubise-button outlined icon="mdi:account-clock" @click=${this._openTemporaryGuest}>${t("users.temporaryAccess.addGuest")}</rubise-button>
            <rubise-button raised icon="mdi:plus" @click=${this._openAdd}>${t("users.addUser")}</rubise-button>
            <rubise-context-help-button label=${t("help.users.title")} @click=${this._openHelp}></rubise-context-help-button>
          </div>
        </header>
        <div class="summary-strip" aria-label=${t("users.modern.summaryLabel")}>
          ${["total", "active", "scheduled", "expired", "disabled", "temporary"].map(key => html`
            <div class="summary-item"><span class="summary-value">${counts[key]}</span><span class="summary-label">${t(`users.modern.summary.${key}`)}</span></div>
          `)}
        </div>
        <div class="user-tools">
          <div class="filter-chips" role="group" aria-label=${t("users.modern.filterLabel")}>
            ${filters.map(value => html`
              <button class="filter-chip" type="button" aria-pressed=${String((this._userFilter || "all") === value)} @click=${() => { this._userFilter = value; }}>
                ${t(`users.temporaryAccess.filters.${value}`)}${value !== "all" ? ` ${counts[value]}` : ""}
              </button>
            `)}
          </div>
          <rubise-textfield
            type="search"
            label=${t("users.modern.search")}
            .value=${this._userSearch || ""}
            @input=${event => { this._userSearch = event.target.value; }}
          ></rubise-textfield>
        </div>
        ${users.map(user => this._renderUserCard(user))}
        ${users.length === 0 ? html`<div class="empty-users">${allUsers.length === 0 ? t("users.noUsers") : t("users.modern.noMatches")}</div>` : ""}
      </section>
    `;
  }

  _openHelp(event) {
    this._helpTrigger = event?.currentTarget ?? null;
    this._helpOpen = true;
  }

  _closeHelp() {
    this._helpOpen = false;
    requestAnimationFrame(() => this._helpTrigger?.focus());
  }

  _renderLockoutSettings() {
    const t = this.t || ((key) => key);
    const f = this._lockoutForm ?? this.config?.security?.pin_lockout ?? {};
    const enabled     = f.enabled !== false;
    const logFailed   = f.log_failed_attempts !== false;
    const maxFailures = this._lockoutInputValue(f.max_failures, 5);
    const initSecs    = this._lockoutInputValue(f.initial_lockout_seconds, 30);
    const multiplier  = this._lockoutInputValue(f.multiplier, 2.0);

    return html`
      <ha-card>
        <div class="section-title">${t("users.pinLockout")}</div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.lockout.enable")}</div>
            <div class="field-desc">${t("users.lockout.enableHelp")}</div>
          </div>
          <ha-switch
            .checked=${enabled}
            @change=${e => this._patchLockout({ enabled: e.target.checked })}
          ></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.lockout.logFailedAttempts")}</div>
            <div class="field-desc">${t("users.lockout.logFailedAttemptsHelp")}</div>
          </div>
          <ha-switch
            .checked=${logFailed}
            @change=${e => this._patchLockout({ log_failed_attempts: e.target.checked })}
          ></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.lockout.maxFailures")}</div>
            <div class="field-desc">${t("users.lockout.maxFailuresHelp")}</div>
          </div>
          <label class="number-control">
            <input
              type="number"
              min="1"
              max="50"
              step="1"
              inputmode="numeric"
              .value=${maxFailures}
              @input=${e => this._patchLockout({ max_failures: e.target.value })}
            />
            <span class="number-unit">${t("users.lockout.units.failures")}</span>
          </label>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.lockout.initialDuration")}</div>
            <div class="field-desc">${t("users.lockout.initialDurationHelp")}</div>
          </div>
          <label class="number-control">
            <input
              type="number"
              min="1"
              max="86400"
              step="1"
              inputmode="numeric"
              .value=${initSecs}
              @input=${e => this._patchLockout({ initial_lockout_seconds: e.target.value })}
            />
            <span class="number-unit">${t("users.lockout.units.seconds")}</span>
          </label>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.lockout.escalationMultiplier")}</div>
            <div class="field-desc">${t("users.lockout.escalationMultiplierHelp")}</div>
          </div>
          <label class="number-control">
            <input
              type="number"
              min="1"
              max="100"
              step="0.1"
              inputmode="decimal"
              .value=${multiplier}
              @input=${e => this._patchLockout({ multiplier: e.target.value })}
            />
            <span class="number-unit">${t("users.lockout.units.multiplier")}</span>
          </label>
        </div>

        ${this._lockoutError ? html`
          <ha-alert alert-type="error" style="margin:0 16px 8px">${this._lockoutError}</ha-alert>
        ` : ""}

        <div class="lockout-save-row">
          ${this._lockoutDirty ? html`<span class="dirty-chip">● ${t("common.unsaved")}</span>` : ""}
          <rubise-button
            raised
            ?disabled=${!this._lockoutDirty}
            @click=${this._saveLockout}
          >${t("common.save")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  _renderSosSettings() {
    const f = this._sosForm ?? this.config?.security?.sos ?? {};
    const runtime = this.config?.security_runtime ?? {};
    const sources = f.trigger_sources ?? [];
    const target = f.notification_targets ?? { groups: [], devices: [] };
    const groups = this.config?.notifications?.groups ?? {};
    const groupLabels = this.config?.notifications?.group_labels ?? {};
    const devices = this.config?.notifications?.devices ?? {};
    const t = this.t || ((key) => key);
    const groupOptions = [
      { key: "all", label: formatNotificationGroupLabel("all", null, t) },
      { key: "security_admin", label: formatNotificationGroupLabel("security_admin", null, t) },
      ...Object.keys(groups)
        .filter(g => !["all", "security_admin"].includes(g))
        .map(g => ({ key: g, label: groupLabels[g] ?? g })),
    ];
    const deviceOptions = Object.entries(devices)
      .filter(([, dev]) => dev?.enabled === true)
      .map(([id, dev]) => ({ key: id, label: dev?.name ?? id }));

    return html`
      <ha-card>
        <div class="section-title">${t("users.sosDuressMode")}</div>

        <ha-alert alert-type="warning" style="margin:8px 16px">
          ${t("users.sos.warning")}
        </ha-alert>

        ${runtime.sos_active ? html`
          <div class="sos-status">
            ${t("users.sos.activeIncident", { type: runtime.sos_trigger_type ?? t("common.unknown"), time: runtime.sos_triggered_at ?? t("common.unknown") })}
            <rubise-button outlined style="margin-left:8px" @click=${this._openSosClearDialog}>${t("common.clear")}</rubise-button>
          </div>
        ` : html`<div class="sos-status">${t("users.sos.noActiveIncident")}</div>`}

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.sos.enable")}</div>
            <div class="field-desc">${t("users.sos.enableHelp")}</div>
          </div>
          <ha-switch .checked=${!!f.enabled} @change=${e => this._patchSos({ enabled: e.target.checked })}></ha-switch>
        </div>

        ${f.pin_is_default && f.enabled ? html`
          <div class="field-row">
            <div>
              <div class="field-label">${t("users.sos.confirmDefaultPin")}</div>
              <div class="field-desc">${t("users.sos.confirmDefaultPinHelp")}</div>
            </div>
            <ha-checkbox
              .checked=${!!f.confirm_default_pin}
              @change=${e => this._patchSos({ confirm_default_pin: e.target.checked })}
            ></ha-checkbox>
          </div>
        ` : ""}

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.sos.enablePin")}</div>
            <div class="field-desc">${t("users.sos.enablePinHelp")}</div>
          </div>
          <ha-switch .checked=${f.pin_enabled !== false} @change=${e => this._patchSos({ pin_enabled: e.target.checked })}></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.sos.allowDuringLockout")}</div>
            <div class="field-desc">${t("users.sos.allowDuringLockoutHelp")}</div>
          </div>
          <ha-switch .checked=${f.allow_lockout_bypass !== false} @change=${e => this._patchSos({ allow_lockout_bypass: e.target.checked })}></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.sos.pinBehavior")}</div>
            <div class="field-desc">${t("users.sos.pinBehaviorHelp")}</div>
          </div>
          <select class="ha-select" style="max-width:180px" @change=${e => this._patchSos({ pin_behavior: e.target.value })}>
            <option value="silent_disarm" ?selected=${(f.pin_behavior ?? "silent_disarm") === "silent_disarm"}>${t("users.sos.silentDisarm")}</option>
            <option value="standalone_sos" ?selected=${f.pin_behavior === "standalone_sos"}>${t("users.sos.standaloneSos")}</option>
          </select>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.sos.sourceBehavior")}</div>
            <div class="field-desc">${t("users.sos.sourceBehaviorHelp")}</div>
          </div>
          <select class="ha-select" style="max-width:180px" @change=${e => this._patchSos({ source_behavior: e.target.value })}>
            <option value="standalone_sos" ?selected=${(f.source_behavior ?? "standalone_sos") === "standalone_sos"}>${t("users.sos.standaloneSos")}</option>
            <option value="silent_disarm" ?selected=${f.source_behavior === "silent_disarm"}>${t("users.sos.silentDisarm")}</option>
          </select>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.sos.logIncidents")}</div>
            <div class="field-desc">${t("users.sos.logIncidentsHelp")}</div>
          </div>
          <ha-switch .checked=${f.log_to_history !== false} @change=${e => this._patchSos({ log_to_history: e.target.checked })}></ha-switch>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.sos.requireAdminClear")}</div>
            <div class="field-desc">${t("users.sos.requireAdminClearHelp")}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="field-desc">${f.require_admin_to_clear === false ? t("common.disabled") : t("common.enabled")}</span>
            <rubise-button outlined @click=${this._openSosClearPolicyDialog}>${t("common.change")}</rubise-button>
          </div>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("notifications.notifyGroupsLabel")}</div>
            <div class="field-desc">${t("users.sos.notifyGroupsHelp")}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end">
            ${groupOptions.map(g => html`
              <label class="check-row" style="padding:0">
                <ha-checkbox
                  .checked=${(target.groups ?? []).includes(g.key)}
                  @change=${e => {
                    const current = [...(target.groups ?? [])];
                    const updated = e.target.checked ? [...current, g.key] : current.filter(x => x !== g.key);
                    this._patchSos({ notification_targets: { ...target, groups: updated } });
                  }}
                ></ha-checkbox>
                ${g.label}
              </label>
            `)}
          </div>
        </div>

        <div class="field-row">
          <div>
            <div class="field-label">${t("users.sos.notifyDevices")}</div>
            <div class="field-desc">${t("users.sos.notifyDevicesHelp")}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end">
            ${deviceOptions.map(d => html`
              <label class="check-row" style="padding:0">
                <ha-checkbox
                  .checked=${(target.devices ?? []).includes(d.key)}
                  @change=${e => {
                    const current = [...(target.devices ?? [])];
                    const updated = e.target.checked ? [...current, d.key] : current.filter(x => x !== d.key);
                    this._patchSos({ notification_targets: { ...target, devices: updated } });
                  }}
                ></ha-checkbox>
                ${d.label}
              </label>
            `)}
            ${deviceOptions.length === 0 ? html`<span class="field-desc">${t("users.sos.noEnabledDevices")}</span>` : ""}
          </div>
        </div>

        <div class="section-title" style="border-top:1px solid var(--rubise-border-soft)">${t("users.sosSources")}</div>
        ${sources.length === 0 ? html`<div class="source-row" style="color:var(--rubise-text-2);font-size:13px">${t("users.sos.noSources")}</div>` : ""}
        ${sources.map(src => html`
          <div class="source-row">
            <ha-icon icon=${src.kind === "managed_sensor" ? "mdi:motion-sensor" : (src.kind === "ha_entity_state" ? "mdi:toggle-switch" : "mdi:radio-tower")} style="--mdc-icon-size:24px;color:var(--rubise-text-2)"></ha-icon>
            <div class="source-info">
              <div class="source-name">${src.label}</div>
              <div class="source-meta">${t("users.sos.sourceStatus", { summary: this._sosSourceMeta(src), state: src.enabled === false ? t("common.disabled") : t("common.enabled") })}</div>
            </div>
            <rubise-button outlined @click=${() => this._openSosSourceDialog(src)}>${t("common.edit")}</rubise-button>
            <rubise-button outlined class="remove-btn" @click=${() => this._deleteSosSource(src)}>${t("common.delete")}</rubise-button>
          </div>
        `)}

        ${this._sosError ? html`<ha-alert alert-type="error" style="margin:0 16px 8px">${this._sosError}</ha-alert>` : ""}

        <div class="lockout-save-row">
          ${this._sosDirty ? html`<span class="dirty-chip">● ${t("common.unsaved")}</span>` : ""}
          <rubise-button outlined @click=${this._openSosPinDialog}>${t("users.sos.changePin")}</rubise-button>
          <rubise-button outlined @click=${() => this._openSosSourceDialog()}>${t("users.sos.addSource")}</rubise-button>
          <rubise-button outlined @click=${this._testSos}>${t("recipes.test")}</rubise-button>
          <rubise-button raised ?disabled=${!this._sosDirty || this._saving} @click=${this._saveSos}>${t("common.save")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  _renderTemporaryAccessEditor(form = {}) {
    const t = this.t || ((key) => key);
    const f = form.temporary_access ?? this._emptyTemporaryAccess(false);
    const quickOptions = [
      ["2h", t("users.temporaryAccess.quick2h")],
      ["4h", t("users.temporaryAccess.quick4h")],
      ["1d", t("users.temporaryAccess.quick1d")],
      ["weekend", t("users.temporaryAccess.quickWeekend")],
      ["1w", t("users.temporaryAccess.quick1w")],
    ];
    const sharedGuestAccount = String(form.name || "").trim().toLowerCase() === "guest";
    return html`
      <div class="temporary-access-section">
        <div class="temporary-access-heading">
          <div>
            <div class="temporary-access-title">${t("users.temporaryAccess.title")}</div>
            <div class="temporary-access-help">${t("users.temporaryAccess.help")}</div>
          </div>
          <ha-switch
            .checked=${!!f.enabled}
            @change=${e => this._patchTemporaryAccess({ enabled: e.target.checked })}
          ></ha-switch>
        </div>
        ${sharedGuestAccount ? html`
          <ha-alert alert-type="warning">${t("users.temporaryAccess.sharedGuestWarning")}</ha-alert>
        ` : ""}
        <div class="temporary-access-grid">
          <rubise-textfield
            label=${t("users.temporaryAccess.starts")}
            type="datetime-local"
            .value=${f.starts_at ?? ""}
            @input=${e => this._patchTemporaryAccess({ starts_at: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${t("users.temporaryAccess.ends")}
            type="datetime-local"
            .value=${f.ends_at ?? ""}
            @input=${e => this._patchTemporaryAccess({ ends_at: e.target.value })}
          ></rubise-textfield>
        </div>
        <div class="temporary-access-meta">${t("recipes.time.automaticTimezone", { timezone: this._defaultTimezone() })}</div>
        <div>
          <div class="temporary-access-meta">${t("users.temporaryAccess.quickDuration")}</div>
          <div class="temporary-quick-row">
            ${quickOptions.map(([value, label]) => html`
              <rubise-button outlined @click=${() => this._applyTemporaryQuick(value)}>${label}</rubise-button>
            `)}
          </div>
        </div>
      </div>
    `;
  }

  _renderAddDialog() {
    if (!this._dialog || this._dialog.mode !== "add") return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:account-multiple" heading=${this._dialog.temporaryGuest ? t("users.temporaryAccess.addGuest") : t("users.addUser")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${f.role === "admin" ? html`<ha-alert alert-type="info">${t("users.modern.adminManagementNote")}</ha-alert>` : ""}
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("users.adminPin")}
            type="password"
            inputmode="numeric"
            autocomplete="current-password"
            .value=${f.admin_pin ?? ""}
            @input=${e => this._patchForm({ admin_pin: e.target.value })}
            autofocus
            helper=${t("users.adminPinAddHelp")}
          ></rubise-textfield>
          <rubise-textfield
            label=${t("users.name")}
            .value=${f.name ?? ""}
            @input=${e => this._patchForm({ name: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${t("users.pin")}
            helper=${t("users.pinRule")}
            type="password"
            inputmode="numeric"
            autocomplete="new-password"
            .value=${f.new_pin ?? ""}
            @input=${e => this._patchForm({ new_pin: e.target.value })}
          ></rubise-textfield>
          <label class="role-field">
            <span class="field-label">${t("users.role")}</span>
            <select class="ha-select"
              @change=${e => this._patchForm({ role: e.target.value })}
            >
              ${ROLES.map(r => html`<option value=${r} ?selected=${(f.role ?? "user") === r}>${formatUserRole(r, t)}</option>`)}
            </select>
            ${f.role === "guest" ? html`<span class="field-desc">${t("users.guestCannotDisarm")}</span>` : ""}
          </label>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:16px">
            <div>
              <div class="field-label">${t("users.profileAuth.personalRegistration")}</div>
              <div class="field-desc">${t("users.profileAuth.personalRegistrationHelp")}</div>
            </div>
            <ha-switch
              aria-label=${t("users.profileAuth.personalRegistration")}
              .checked=${f.allow_personal_device_registration !== false}
              @change=${e => this._patchForm({ allow_personal_device_registration: e.target.checked })}
            ></ha-switch>
          </div>
          ${this._renderTemporaryAccessEditor(f)}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveAdd}>
              ${this._saving ? t("common.saving") : t("common.add")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderEditDialog() {
    if (!this._dialog || this._dialog.mode !== "edit") return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:account-multiple" heading=${t("users.editUser")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${f.role === "admin" ? html`<ha-alert alert-type="info">${t("users.modern.adminManagementNote")}</ha-alert>` : ""}
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          ${f.role !== this._dialog.user.role ? html`
            <ha-alert alert-type="warning">${t("users.modern.roleChangeWarning", {
              from: formatUserRole(this._dialog.user.role, t),
              to: formatUserRole(f.role, t),
            })}</ha-alert>
          ` : ""}
          ${this._dialog.user.enabled !== false && f.enabled === false ? html`
            <ha-alert alert-type="warning">${t("users.modern.disableWarning")}</ha-alert>
          ` : ""}
          <rubise-textfield
            label=${t("users.name")}
            .value=${f.name ?? ""}
            @input=${e => this._patchForm({ name: e.target.value })}
            autofocus
          ></rubise-textfield>
          <label class="role-field">
            <span class="field-label">${t("users.role")}</span>
            <select class="ha-select"
              @change=${e => this._patchForm({ role: e.target.value })}
            >
              ${ROLES.map(r => html`<option value=${r} ?selected=${(f.role ?? "user") === r}>${formatUserRole(r, t)}</option>`)}
            </select>
            ${f.role === "guest" ? html`<span class="field-desc">${t("users.guestCannotDisarm")}</span>` : ""}
          </label>
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span style="font-size:14px">${t("users.accountEnabled")}</span>
            <ha-switch
              .checked=${f.enabled !== false}
              @change=${e => this._patchForm({ enabled: e.target.checked })}
            ></ha-switch>
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:16px">
            <div>
              <div class="field-label">${t("users.profileAuth.personalRegistration")}</div>
              <div class="field-desc">${t("users.profileAuth.personalRegistrationHelp")}</div>
            </div>
            <ha-switch
              aria-label=${t("users.profileAuth.personalRegistration")}
              .checked=${f.allow_personal_device_registration !== false}
              @change=${e => this._patchForm({ allow_personal_device_registration: e.target.checked })}
            ></ha-switch>
          </div>
          ${this._renderTemporaryAccessEditor(f)}
          ${this._editNeedsAdminPin() ? html`
            <rubise-textfield
              label=${t("users.dialogs.currentAdminPin")}
              type="password"
              inputmode="numeric"
              autocomplete="current-password"
              .value=${f.admin_pin ?? ""}
              @input=${e => this._patchForm({ admin_pin: e.target.value })}
            ></rubise-textfield>
          ` : ""}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveEdit}>
              ${this._saving ? t("common.saving") : t("common.save")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderPinDialog() {
    if (!this._dialog || this._dialog.mode !== "pin") return html``;
    const f    = this._form;
    const user = this._dialog.user;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:account-multiple" heading=${t("users.dialogs.changePinTitle", { name: user.name })} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("users.dialogs.currentAdminPin")}
            type="password"
            inputmode="numeric"
            autocomplete="current-password"
            .value=${f.admin_pin ?? ""}
            @input=${e => this._patchForm({ admin_pin: e.target.value })}
            autofocus
          ></rubise-textfield>
          <rubise-textfield
            label=${t("users.dialogs.newPin")}
            type="password"
            inputmode="numeric"
            autocomplete="new-password"
            .value=${f.new_pin ?? ""}
            @input=${e => this._patchForm({ new_pin: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield
            label=${t("users.dialogs.confirmNewPin")}
            type="password"
            inputmode="numeric"
            autocomplete="new-password"
            .value=${f.confirm_pin ?? ""}
            @input=${e => this._patchForm({ confirm_pin: e.target.value })}
            @keydown=${e => { if (e.key === "Enter") this._savePin(); }}
          ></rubise-textfield>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._savePin}>
              ${this._saving ? t("common.saving") : t("common.change")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderRemoveDialog() {
    if (!this._dialog || this._dialog.mode !== "remove") return html``;
    const f    = this._form;
    const user = this._dialog.user;
    const t = this.t || ((key) => key);
    const counts = this._credentialCounts(user);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${t("users.dialogs.removeUserTitle", { name: user.name })} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <ha-alert alert-type="warning">
            ${t("users.dialogs.removeUserWarning", { name: user.name })}
          </ha-alert>
          <div class="removal-impact" aria-label=${t("users.modern.removalImpact")}>
            <div class="impact-item"><strong>${counts.rfid}</strong>${t("users.credentialsPanel.rfidTags")}</div>
            <div class="impact-item"><strong>${counts.fingerprints}</strong>${t("users.credentialsPanel.fingerprints")}</div>
            <div class="impact-item"><strong>${counts.tags}</strong>${t("users.credentialsPanel.tagIdentities")}</div>
          </div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield
            label=${t("users.adminPin")}
            type="password"
            inputmode="numeric"
            autocomplete="current-password"
            .value=${f.admin_pin ?? ""}
            @input=${e => this._patchForm({ admin_pin: e.target.value })}
            @keydown=${e => { if (e.key === "Enter") this._saveRemove(); }}
            autofocus
            helper=${t("users.dialogs.removalAuthHelp")}
          ></rubise-textfield>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button
              raised
              style="--mdc-theme-primary:var(--rubise-danger,#f44336)"
              ?disabled=${this._saving}
              @click=${this._saveRemove}
            >${this._saving ? t("users.credentialsPanel.removing") : t("users.dialogs.removeUser")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderProfileAuthDialog() {
    if (!this._dialog || this._dialog.mode !== "profile_auth") return html``;
    const t = this.t || ((key) => key);
    const user = this._dialog.user;
    const auth = user.profile_auth ?? {};
    const linked = Array.isArray(auth.linked_ha_user_ids) ? auth.linked_ha_user_ids : [];
    const haUsers = this.config?.profile_auth_ha_users ?? [];
    const setupCode = this._dialog.setupCode;
    return html`
      <rubise-dialog open icon="mdi:account-multiple" heading=${t("users.profileAuth.heading", { name: user.name })} @closed=${this._closeDialog}>
        <div class="dialog-body">
          <dl class="detail-list">
            <dt>${t("users.profileAuth.password")}</dt><dd>${auth.password_setup_required ? t("users.profileAuth.setupRequired") : auth.password_configured ? t("users.profileAuth.configured") : auth.password_required ? t("users.profileAuth.passwordRequired") : t("users.profileAuth.pinLogin")}</dd>
            <dt>${t("users.profileAuth.personalActivation")}</dt><dd>${user.allow_personal_device_registration !== false ? t("users.profileAuth.allowed") : t("users.profileAuth.adminApprovalRequired")}</dd>
          </dl>
          ${setupCode ? html`
            <ha-alert alert-type="warning" title=${t("users.profileAuth.setupCodeTitle")}>
              <code>${setupCode}</code>
              <p>${t("users.profileAuth.setupCodeHelp")}</p>
            </ha-alert>
          ` : html`
            <div class="field-grid">
              <label><span class="field-label">${t("users.profileAuth.haUser")}</span>
                <select class="ha-select" .value=${this._form?.ha_user_id ?? ""} @change=${event => { this._form = { ...this._form, ha_user_id: event.target.value }; }}>
                  ${haUsers.map(row => html`<option value=${row.id} ?selected=${String(row.id) === String(this._form?.ha_user_id ?? "")}>${row.name}</option>`)}
                </select>
              </label>
            </div>
            <ha-alert alert-type="warning">
              ${t("users.profileAuth.haLinkWarning")}
            </ha-alert>
            <div class="detail-actions">
              <rubise-button outlined icon="mdi:link" ?disabled=${this._saving || !this._form?.ha_user_id} @click=${() => this._linkProfileHaUser(true)}>${t("users.profileAuth.linkHaUser")}</rubise-button>
              <rubise-button outlined icon="mdi:lock-reset" ?disabled=${this._saving} @click=${this._resetProfilePassword}>${t("users.profileAuth.resetPassword")}</rubise-button>
            </div>
            ${linked.length ? html`
              <div class="credential-list">
                ${linked.map(id => html`<div class="credential-row"><span>${haUsers.find(row => row.id === id)?.name ?? id}</span><rubise-button outlined @click=${() => this._linkProfileHaUser(false, id)}>${t("users.profileAuth.unlink")}</rubise-button></div>`)}
              </div>
            ` : html`<p class="muted">${t("users.profileAuth.noLinks")}</p>`}
          `}
        </div>
        <rubise-button slot="primaryAction" dialogAction="close" ?disabled=${this._saving}>${t("common.close")}</rubise-button>
      </rubise-dialog>
    `;
  }

  _renderSosPinDialog() {
    if (!this._sosDialog || this._sosDialog.mode !== "pin") return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:account-multiple" heading=${t("users.sos.changePinTitle")} @closed=${this._closeSosDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield label=${t("users.adminPin")} type="password" inputmode="numeric"
            .value=${f.admin_pin ?? ""}
            @input=${e => this._patchForm({ admin_pin: e.target.value })}
            autofocus
          ></rubise-textfield>
          <rubise-textfield label=${t("users.sos.newPin")} type="password" inputmode="numeric"
            helper=${t("users.sos.pinMinHelp")}
            .value=${f.new_pin ?? ""}
            @input=${e => this._patchForm({ new_pin: e.target.value })}
          ></rubise-textfield>
          <rubise-textfield label=${t("users.dialogs.confirmNewPin")} type="password" inputmode="numeric"
            .value=${f.confirm_pin ?? ""}
            @input=${e => this._patchForm({ confirm_pin: e.target.value })}
            @keydown=${e => { if (e.key === "Enter") this._saveSosPin(); }}
          ></rubise-textfield>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeSosDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving} @click=${this._saveSosPin}>${t("common.change")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderSosClearDialog() {
    if (!this._sosDialog || this._sosDialog.mode !== "clear") return html``;
    const f = this._form;
    const requireAdmin = (this._sosForm?.require_admin_to_clear ?? true) !== false;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${t("users.sos.clearIncidentTitle")} @closed=${this._closeSosDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <ha-alert alert-type="warning">${t("users.sos.clearWarning")}</ha-alert>
          ${requireAdmin ? html`
            <rubise-textfield label=${t("users.adminPin")} type="password" inputmode="numeric"
              .value=${f.admin_pin ?? ""}
              @input=${e => this._patchForm({ admin_pin: e.target.value })}
              @keydown=${e => { if (e.key === "Enter") this._clearSos(); }}
              autofocus
            ></rubise-textfield>
          ` : html`<div class="field-desc">${t("users.sos.clearAdminDisabled")}</div>`}
          <div class="dialog-actions">
            <rubise-button @click=${this._closeSosDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised class="remove-btn" ?disabled=${this._saving} @click=${this._clearSos}>${t("common.clear")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderSosClearPolicyDialog() {
    if (!this._sosDialog || this._sosDialog.mode !== "clear_policy") return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:alert-outline" tone="danger" heading=${t("users.sos.clearPolicyTitle")} @closed=${this._closeSosDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <ha-alert alert-type="warning">${t("users.sos.clearPolicyWarning")}</ha-alert>
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span style="font-size:14px">${t("users.sos.requireAdminClear")}</span>
            <ha-switch
              .checked=${f.require_admin_to_clear !== false}
              @change=${e => this._patchForm({ require_admin_to_clear: e.target.checked })}
            ></ha-switch>
          </div>
          <rubise-textfield label=${t("users.adminPin")} type="password" inputmode="numeric"
            .value=${f.admin_pin ?? ""}
            @input=${e => this._patchForm({ admin_pin: e.target.value })}
            @keydown=${e => { if (e.key === "Enter") this._saveSosClearPolicy(); }}
            autofocus
          ></rubise-textfield>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeSosDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving || !f.admin_pin} @click=${this._saveSosClearPolicy}>${t("common.save")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderSosSourceDialog() {
    if (!this._sosDialog || this._sosDialog.mode !== "source") return html``;
    const f = this._sosSourceForm ?? {};
    const managedSensors = Object.values(this.config?.sensor_manager?.sensors ?? {})
      .filter(s => s?.sensor_id)
      .sort((a, b) => (a.sensor_name || a.sensor_id).localeCompare(b.sensor_name || b.sensor_id));
    const selectedSensor = f.managed_sensor_id
      ? this.config?.sensor_manager?.sensors?.[f.managed_sensor_id]
      : null;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:account-multiple" heading=${this._sosDialog.source ? t("users.sos.editSourceTitle") : t("users.sos.addSourceTitle")} @closed=${this._closeSosDialog}>
        <div class="dialog-form">
          ${this._sosError ? html`<ha-alert alert-type="error">${this._sosError}</ha-alert>` : ""}
          <ha-alert alert-type="warning">
            ${t("users.sos.sourceDialogWarning")}
          </ha-alert>
          <div class="field-desc">
            ${t("users.sos.sourceDialogHelp")}
          </div>
          ${managedSensors.length ? html`
            <select class="ha-select" @change=${e => this._applyManagedSosSource(e.target.value)}>
              <option value="">${t("users.sos.pickManagedSensor")}</option>
              ${managedSensors.map(sensor => html`
                <option value=${sensor.sensor_id} ?selected=${f.managed_sensor_id === sensor.sensor_id}>
                  ${sensor.sensor_name || sensor.sensor_id} (${sensor.sensor_id})
                </option>
              `)}
            </select>
          ` : html`
            <ha-alert alert-type="info">
              ${t("users.sos.noManagedSensors")}
            </ha-alert>
          `}
          ${selectedSensor ? html`
            <div class="field-desc">${t("users.sos.supportedThrough", { summary: this._managedSensorSourceSummary(selectedSensor) })}</div>
          ` : ""}
          <rubise-textfield label=${t("sensors.fields.label")} autofocus
            .value=${f.label ?? ""}
            @input=${e => { this._sosSourceForm = { ...this._sosSourceForm, label: e.target.value }; }}
          ></rubise-textfield>
          <div style="display:flex;align-items:center;justify-content:space-between">
            <span style="font-size:14px">${t("common.enabled")}</span>
            <ha-switch .checked=${f.enabled !== false}
              @change=${e => { this._sosSourceForm = { ...this._sosSourceForm, enabled: e.target.checked }; }}></ha-switch>
          </div>
          <div class="dialog-actions">
            <rubise-button @click=${this._closeSosDialog}>${t("common.cancel")}</rubise-button>
            <rubise-button raised ?disabled=${this._saving || !managedSensors.length} @click=${this._saveSosSource}>${t("common.save")}</rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderCredentialDialog() {
    if (!this._credentialDialog) return html``;
    const dialog = this._credentialDialog;
    const form = this._credentialForm ?? {};
    const managedPanels = this._managedCredentialDevices(dialog.type);
    const fingerprintReaders = dialog.type === "fingerprint" ? this._fingerprintEnrollmentReaders() : [];
    const selectedFingerprintReader = fingerprintReaders.find(reader => {
      const ref = this._readerRef(reader);
      return ref.reader_id === form.reader_id
        && ref.owner_incarnation_id === form.owner_incarnation_id;
    });
    const selectedFingerprintReadiness = this._fingerprintReadiness(selectedFingerprintReader);
    const t = this.t || ((key) => key);
    if (dialog.mode === "fingerprint_protection") {
      const action = dialog.action;
      const moduleControlUnavailable = dialog.preview?.module_control_available === false;
      const builderReflash = dialog.preview?.execution_mode === "builder_reflash";
      const legacyUnprotectedAllowed = action === "disable" && dialog.preview?.legacy_unprotected_allowed === true;
      const hardwareControlRequired = moduleControlUnavailable && !legacyUnprotectedAllowed && !builderReflash;
      const rawError = this._credentialError;
      const displayedError = rawError ? this._fingerprintReasonLabel(rawError) : "";
      const actionIcon = action === "replace"
        ? "mdi:swap-horizontal-bold"
        : action === "disable"
          ? "mdi:shield-off-outline"
          : action === "recover"
            ? "mdi:shield-refresh-outline"
            : "mdi:shield-check-outline";
      const actionVariant = action === "disable"
        ? "danger"
        : action === "replace"
          ? "warning"
          : "primary";
      return html`<rubise-dialog open icon="mdi:fingerprint" heading=${t(`credentialManager.fingerprintProtection.dialogTitles.${action}`)}
        @closed=${() => this._closeCredentialDialogFor("fingerprint_protection")}>
        <div class="dialog-form utility-dialog fingerprint-protection-dialog">
          ${displayedError ? html`<ha-alert alert-type="error">${displayedError}</ha-alert>` : ""}
          <ha-alert alert-type=${action === "disable" || action === "replace" ? "warning" : "info"}>
            ${legacyUnprotectedAllowed
              ? t("credentialManager.fingerprintProtection.states.unprotected")
              : t(`credentialManager.fingerprintProtection.previews.${action}`)}
          </ha-alert>
          ${hardwareControlRequired ? html`<ha-alert alert-type="warning">
            ${t("credentialManager.fingerprintProtection.states.verification_unavailable")}
          </ha-alert>` : ""}
          ${builderReflash ? html`<ha-alert alert-type="info">
            ${t("credentialManager.fingerprintProtection.nativeReflashRequired")}
          </ha-alert>` : ""}
          ${dialog.preview?.runtime_reason ? html`<ha-alert alert-type=${dialog.preview?.runtime_reason ? "warning" : "info"}>
            ${this._fingerprintReasonLabel(dialog.preview.runtime_reason)}
          </ha-alert>` : ""}
          <div class="fingerprint-dialog-device">
            <div class="fingerprint-dialog-device-icon"><ha-icon icon="mdi:fingerprint"></ha-icon></div>
            <div class="fingerprint-dialog-device-copy">
              <strong>${dialog.reader?.name || dialog.reader?.reader_id}</strong>
              <div class="muted">${t(`credentialManager.fingerprintProtection.states.${dialog.preview?.protection_state || "provisioning_required"}`)}</div>
            </div>
          </div>
          ${dialog.preview?.requires_fresh_enrollment ? html`<div class="warning-text">${t("credentialManager.fingerprintProtection.freshEnrollmentRequired")}</div>` : ""}
          <div class="fingerprint-dialog-actions">
            ${this._renderCredentialAction({
              label: t("common.cancel"), icon: "mdi:close", disabled: this._credentialBusy,
              onClick: () => this._closeCredentialDialog(),
            })}
            ${this._renderCredentialAction({
              label: this._credentialBusy ? t("credentialManager.fingerprintProtection.working") : t(`credentialManager.fingerprintProtection.actions.${action}`),
              icon: actionIcon, variant: actionVariant, busy: this._credentialBusy,
              disabled: hardwareControlRequired,
              onClick: () => this._confirmFingerprintProtectionAction(),
            })}
          </div>
        </div>
      </rubise-dialog>`;
    }
    if (dialog.mode === "manual_identity") {
      return html`<rubise-dialog open icon="mdi:key-chain" heading=${t("credentialManager.actions.add")} @closed=${() => this._closeCredentialDialogFor("manual_identity")}><div class="dialog-form">
        ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
        <ha-alert alert-type="info">${t("credentialManager.add.help")}</ha-alert>
        <label><span class="field-label">${t("users.credentialsManager.chooseUser")}</span><select class="ha-select" @change=${event => this._patchCredentialForm({ user_id: event.target.value })}>${(this.config?.users || []).map(user => html`<option value=${user.id} ?selected=${form.user_id === user.id}>${user.name}</option>`)}</select></label>
        <label><span class="field-label">${t("users.credentialsManager.credentialType")}</span><select class="ha-select" @change=${event => this._patchCredentialForm({ credential_type: event.target.value })}>${["tag", "rfid", "fingerprint"].map(type => html`<option value=${type} ?selected=${form.credential_type === type}>${this._credentialTypeLabel(type)}</option>`)}</select></label>
        <rubise-textfield label=${t("users.credentialsPanel.labelOptional")} .value=${form.label || ""} @input=${event => this._patchCredentialForm({ label: event.target.value })}></rubise-textfield>
        <rubise-textfield label=${t("users.adminPin")} type="password" inputmode="numeric" .value=${form.admin_pin || ""} @input=${event => this._patchCredentialForm({ admin_pin: event.target.value })}></rubise-textfield>
        <div class="dialog-actions">${this._renderCredentialAction({ label: t("common.cancel"), icon: "mdi:close", disabled: this._credentialBusy, onClick: this._closeCredentialDialog })}${this._renderCredentialAction({ label: t("credentialManager.actions.add"), icon: "mdi:plus", variant: "primary", busy: this._credentialBusy, disabled: !form.user_id || !form.admin_pin, onClick: this._saveManualCredential })}</div>
      </div></rubise-dialog>`;
    }
    if (dialog.mode === "enrollment_wizard" && dialog.step === 1) {
      return html`
        <rubise-dialog open icon="mdi:key-chain" heading=${t("users.credentialsManager.addCredential")} @closed=${this._handleCredentialWizardClosed}>
          <div class="dialog-form credential-wizard"><div class="credential-wizard-shell">
            ${this._renderCredentialWizardSteps(1)}
            <div class="credential-wizard-body">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            ${dialog.asksPurpose ? html`
              <fieldset><legend>${t("credentialManager.actionTags.purpose")}</legend><div class="credential-type-grid tag-purpose">
                ${[["person", "mdi:account-key", false], ["actions", "mdi:gesture-tap-button", true]].map(([id, icon, runs]) => this._renderCredentialAction({
                  label: t(`credentialManager.actionTags.${id}`), description: t(`credentialManager.actionTags.${id}Help`), icon,
                  extraClass: "credential-type-choice", ariaPressed: Boolean(form.runs_actions) === runs,
                  onClick: () => this._patchCredentialForm({ runs_actions: runs }),
                }))}
              </div></fieldset>` : ""}
            ${form.runs_actions ? "" : html`
            <label>
              <span class="field-label">${t("users.credentialsManager.chooseUser")}</span>
              <select class="ha-select" @change=${event => this._patchCredentialForm({ user_id: event.target.value })}>
                <option value="">${t("users.credentialsManager.chooseUser")}</option>
                ${(this.config?.users || []).map(user => html`
                  <option value=${user.id} ?selected=${form.user_id === user.id}>${user.name}</option>
                `)}
              </select>
            </label>
            <fieldset><legend>${t("users.credentialsManager.credentialType")}</legend><div class="credential-type-grid">
              ${["tag", "rfid", "fingerprint"].map(type => this._renderCredentialAction({ label: this._credentialTypeLabel(type), icon: this._credentialIcon(type), extraClass: "credential-type-choice", ariaPressed: (form.credential_type || "tag") === type, onClick: () => this._patchCredentialForm({ credential_type: type }) }))}
            </div></fieldset>`}
            </div>
            <div class="credential-wizard-footer">
              ${this._renderCredentialAction({ label: t("common.cancel"), icon: "mdi:close", onClick: this._closeCredentialDialog })}
              ${this._renderCredentialAction({ label: t("users.credentialsManager.continue"), icon: "mdi:arrow-right", variant: "primary", disabled: !form.user_id && !form.runs_actions, onClick: this._continueCredentialAdd })}
            </div>
          </div></div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "identity_action") {
      const action = dialog.action || "disable";
      const destructive = action === "delete";
      return html`
        <rubise-dialog open icon="mdi:key-chain" heading=${t(`users.credentialsManager.actionTitles.${action}`)} @closed=${() => this._closeCredentialDialogFor("identity_action")}>
          <div class="dialog-form">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            <ha-alert alert-type=${destructive ? "warning" : "info"}>
              ${t(`users.credentialsManager.actionHelp.${action}`, {
                name: dialog.identity?.label || this._credentialTypeLabel(dialog.identity?.credential_type),
                binding: dialog.binding ? this._credentialBindingLabel(dialog.binding) : "",
              })}
            </ha-alert>
            ${destructive && dialog.identity?.credential_type === "fingerprint" && (dialog.identity?.bindings || []).length ? html`
              <label class="surface-option">
                <input type="checkbox"
                  .checked=${form.delete_physical_template !== false}
                  @change=${event => this._patchCredentialForm({ delete_physical_template: event.target.checked })}>
                <span>
                  <strong>${t("credentialManager.fingerprintProtection.actions.delete_slot")}</strong>
                  <small>${t("credentialManager.fingerprintProtection.previews.delete_slot")}</small>
                </span>
              </label>
            ` : ""}
            ${action === "policy" ? this._renderCredentialPolicyFields({
              behavior: form.default_behavior,
              authorization_window_seconds: form.authorization_window_seconds,
              grant_scope: form.grant_scope,
              control_surface_ids: form.control_surface_ids,
              direct_action_type: form.direct_action_type,
              direct_action: form.direct_action,
              state_aware_arm_action: form.state_aware_arm_action,
            }, patch => this._patchCredentialForm({
              ...(Object.hasOwn(patch, "behavior") ? { default_behavior: patch.behavior } : {}),
              ...patch,
            }), { allowInherit: false, disabled: this._credentialBusy }) : ""}
            <rubise-textfield
              label=${t("users.adminPin")}
              type="password"
              inputmode="numeric"
              .value=${form.admin_pin ?? ""}
              @input=${event => this._patchCredentialForm({ admin_pin: event.target.value })}
              autofocus
            ></rubise-textfield>
            <div class="dialog-actions">
              ${this._renderCredentialAction({ label: t("common.cancel"), icon: "mdi:close", disabled: this._credentialBusy, onClick: this._closeCredentialDialog })}
              ${this._renderCredentialAction({ label: this._credentialBusy ? t("common.saving") : t("users.credentialsManager.confirmAction"), icon: destructive ? "mdi:delete-outline" : "mdi:check", variant: destructive ? "danger" : "primary", busy: this._credentialBusy, onClick: this._saveIdentityAction })}
            </div>
          </div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "enrollment_wizard" && [2, 3].includes(dialog.step) && dialog.type !== "tag") {
      const credentialLabel = dialog.type === "fingerprint" ? t("users.credentialsPanel.fingerprint") : t("users.credentialsPanel.rfidTag");
      const enrollmentEvent = dialog.type === "fingerprint" ? t("users.credentialsPanel.fingerprintCompletion") : t("users.credentialsPanel.rfidScan");
      return html`
        <rubise-dialog open icon="mdi:key-chain" heading=${t("users.credentialsPanel.addCredentialTitle", { type: credentialLabel, user: dialog.user.name })} @closed=${this._handleCredentialWizardClosed}>
          <div class="dialog-form credential-wizard"><div class="credential-wizard-shell">
            ${this._renderCredentialWizardSteps(dialog.step)}<div class="credential-wizard-body">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            ${form.preflight_error ? html`<ha-alert alert-type="warning">${form.preflight_error}</ha-alert>` : ""}
            <ha-alert alert-type="info">
              ${t("users.credentialsPanel.enrollHelp", { event: enrollmentEvent })}
            </ha-alert>
            <rubise-textfield
              label=${t("users.adminPin")}
              type="password"
              inputmode="numeric"
              .value=${form.admin_pin ?? ""}
              @input=${e => this._patchCredentialForm({ admin_pin: e.target.value })}
              autofocus
            ></rubise-textfield>
            ${dialog.type === "fingerprint" ? html`
              <label>
                <span class="field-label">${t("credentialManager.readers.chooseExactBinding")}</span>
                <select class="ha-select" @change=${e => this._selectFingerprintEnrollmentReader(e.target.value)}>
                  <option value="">${t("credentialManager.readers.chooseExactBinding")}</option>
                  ${fingerprintReaders.map(reader => html`
                    <option value=${this._readerOperationKey(reader)}
                      ?selected=${this._readerOperationKey(reader) === this._readerOperationKey(selectedFingerprintReader)}>
                      ${this._fingerprintReaderOptionLabel(reader)}
                    </option>
                  `)}
                </select>
              </label>
              ${selectedFingerprintReader ? html`
                <div class="reader-readiness-card">
                  <div class="reader-readiness-head">
                    <div class="binding-copy">
                      <strong>${t("credentialManager.readers.physicalManagedByEsphome")}</strong>
                      <div class="muted">${t("credentialManager.readers.physicalManagedByEsphomeHelp")}</div>
                    </div>
                    <span class="status-badge ${selectedFingerprintReadiness.enrollment_ready ? "active" : "needs_attention"}">
                      ${t(selectedFingerprintReadiness.enrollment_ready
                        ? "credentialManager.readers.readiness.ready"
                        : "credentialManager.readers.readiness.notReady")}
                    </span>
                  </div>
                  <div class="reader-readiness-facts">
                    <div class="reader-readiness-fact"><small>${t("credentialManager.readers.labels.desiredMethod")}</small><strong>${selectedFingerprintReadiness.desired_method || t("common.unknown")}</strong></div>
                    <div class="reader-readiness-fact"><small>${t("credentialManager.readers.labels.expectedFirmware")}</small><strong>${this._firmwareSummary(selectedFingerprintReadiness.expected_firmware)}</strong></div>
                    <div class="reader-readiness-fact"><small>${t("credentialManager.readers.labels.observedFirmware")}</small><strong>${this._firmwareSummary(selectedFingerprintReadiness.observed_firmware)}</strong></div>
                    <div class="reader-readiness-fact"><small>${t("credentialManager.readers.labels.growStatus")}</small><strong>${this._fingerprintReasonLabel(selectedFingerprintReadiness.grow_status)}</strong></div>
                  </div>
                  ${selectedFingerprintReadiness.reason ? html`<ha-alert alert-type="warning">${this._fingerprintReasonLabel(selectedFingerprintReadiness.reason)}</ha-alert>` : ""}
                  <div class="card-actions">${this._renderCredentialAction({
                    label: t("credentialManager.readers.openEsphomeManager"),
                    icon: "mdi:open-in-new",
                    variant: "tonal",
                    onClick: () => this._navigateReaderOwner(selectedFingerprintReader),
                  })}</div>
                    <fieldset class="template-policy">
                      <legend>${t("credentialManager.readers.templatePolicy")}</legend>
                      <div class="muted">${t("credentialManager.readers.templateInventory", {
                        occupied: form.occupied_slots?.length || 0,
                        capacity: form.fingerprint_capacity || 0,
                      })}</div>
                    <label><input type="radio" name="template_policy" value="fresh"
                      ?checked=${(form.template_policy || "fresh") === "fresh"}
                      @change=${() => this._patchCredentialForm({ template_policy: "fresh", template_policy_user_set: true })}>
                      ${t("credentialManager.readers.templatePolicyFresh")}</label>
                    <label><input type="radio" name="template_policy" value="adopt"
                      ?checked=${form.template_policy === "adopt"}
                      @change=${() => this._patchCredentialForm({ template_policy: "adopt", template_policy_user_set: true })}>
                      ${t("credentialManager.readers.templatePolicyAdopt")}</label>
                    <label><input type="radio" name="template_policy" value="erase"
                      ?checked=${form.template_policy === "erase"}
                      .disabled=${!(form.occupied_slots?.length > 0) || form.physical_delete_supported === false}
                      @change=${() => this._patchCredentialForm({ template_policy: "erase", template_policy_user_set: true })}>
                      ${t("credentialManager.readers.templatePolicyErase")}</label>
                    <div class="muted">${t("credentialManager.readers.templatePolicyHelp")}</div>
                  </fieldset>
                </div>
              ` : html`<ha-alert alert-type="warning">${t("credentialManager.readers.exactBindingRequired")}</ha-alert>`}
            ` : html`
              <select class="ha-select" @change=${e => this._patchCredentialForm({ managed_device_id: e.target.value })}>
                <option value="">${t("users.credentialsPanel.selectPanel")}</option>
                ${managedPanels.map(device => html`
                  <option value=${device.managed_id} ?selected=${form.managed_device_id === device.managed_id}>
                    ${device.label || device.esphome_node_name} (${device.esphome_node_name})
                  </option>
                `)}
              </select>
            `}
            <rubise-textfield
              label=${t("users.credentialsPanel.labelOptional")}
              helper=${dialog.type === "fingerprint" ? t("users.credentialsPanel.fingerprintLabelHelp") : t("users.credentialsPanel.rfidLabelHelp")}
              .value=${form.label ?? ""}
              @input=${e => this._patchCredentialForm({ label: e.target.value })}
            ></rubise-textfield>
            </div><div class="credential-wizard-footer fingerprint-dialog-actions">
              ${this._renderCredentialAction({ label: t("credentialManager.actions.previous"), icon: "mdi:arrow-left", disabled: this._credentialBusy, onClick: this._credentialWizardBack })}
              ${this._renderCredentialAction({
                label: t("common.cancel"),
                icon: "mdi:close",
                disabled: this._credentialBusy,
                onClick: this._closeCredentialDialog,
              })}
              ${dialog.step === 2
                ? this._renderCredentialAction({ label: t("users.credentialsManager.continue"), icon: "mdi:arrow-right", variant: "primary", busy: this._credentialBusy, disabled: dialog.type === "fingerprint" ? !selectedFingerprintReader : !managedPanels.length, onClick: this._credentialWizardContinue })
                : this._renderCredentialAction({ label: this._credentialBusy ? t("users.credentialsPanel.starting") : t("users.credentialsPanel.startEnrollment"), icon: "mdi:fingerprint", variant: "primary", busy: this._credentialBusy, disabled: dialog.type === "fingerprint" ? !selectedFingerprintReader || !selectedFingerprintReadiness.enrollment_ready : !managedPanels.length, onClick: this._saveCredentialEnroll })}
            </div>
          </div></div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "enrollment_wizard" && [2, 3].includes(dialog.step) && dialog.type === "tag") {
      const readers = this._credentialReadersForEnrollment();
      const selectedReader = readers.find(reader => reader.reader_id === form.reader_id);
      const selectedPanel = form.panel_device_id ? this._registrationPanel(form.panel_device_id) : null;
      const compositeCapable = selectedReader?.capabilities?.composite_tag_verification === true;
      return html`
        <rubise-dialog open icon="mdi:key-chain" heading=${dialog.identity
          ? t("users.credentialsPanel.linkAliasTitle", { name: dialog.identity.label || t("users.credentialsPanel.tagIdentity") })
          : t("users.credentialsPanel.addCredentialTitle", {
              type: this._credentialTypeLabel("tag"),
              user: dialog.user.name,
            })} @closed=${this._handleCredentialWizardClosed}>
          <div class="dialog-form credential-wizard"><div class="credential-wizard-shell">
            ${this._renderCredentialWizardSteps(dialog.step)}<div class="credential-wizard-body">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            <ha-alert alert-type="info">${dialog.step === 3 ? t("users.credentialsPanel.tagReviewHelp") : t("users.credentialsPanel.tagReaderChoiceHelp")}</ha-alert>
            ${selectedReader ? html`<ha-alert alert-type=${compositeCapable ? "success" : "warning"}>
              ${t(compositeCapable ? "users.credentialsPanel.compositeEnrollmentHelp" : "users.credentialsPanel.uidOnlyEnrollmentWarning")}
            </ha-alert>` : ""}
            ${selectedPanel ? html`<ha-alert alert-type="info">${t("users.credentialsPanel.panelScannerHelp")}</ha-alert>
              <div class="muted">${t("users.credentialsPanel.copyNote")}</div>` : ""}
            ${dialog.step === 3 ? html`
              <dl class="detail-list">
                <dt>${t("credentialManager.labels.user")}</dt><dd>${dialog.user?.name || ""}</dd>
                <dt>${t("credentialManager.labels.credential")}</dt><dd>${dialog.identity?.label || this._credentialTypeLabel("tag")}</dd>
                <dt>${t("credentialManager.labels.reader")}</dt><dd>${selectedPanel ? selectedPanel.name : selectedReader ? this._credentialReaderOptionLabel(selectedReader) : t("users.credentialsPanel.defaultHaTagReader")}</dd>
                ${!dialog.identity && String(form.label || "").trim() ? html`<dt>${t("credentialManager.labels.label")}</dt><dd>${form.label}</dd>` : ""}
              </dl>
              <rubise-textfield label=${t("users.adminPin")} type="password" inputmode="numeric" .value=${form.admin_pin || ""} @input=${event => this._patchCredentialForm({ admin_pin: event.target.value })}></rubise-textfield>
            ` : html`
            <select class="ha-select" @change=${e => this._patchTagReaderSelection(e.target.value)}>
              <option value="" ?selected=${!form.reader_id && !form.panel_device_id}>${t("users.credentialsPanel.defaultHaTagReader")}</option>
              ${readers.map(reader => html`
                <option value=${reader.reader_id} ?selected=${form.reader_id === reader.reader_id}>
                  ${this._credentialReaderOptionLabel(reader)}
                </option>
              `)}
              ${(this._registrationPanels || []).length ? html`
                <optgroup label=${t("users.credentialsPanel.panelScannerGroup")}>
                  ${this._registrationPanels.map(panel => html`
                    <option value=${`panel:${panel.device_id}`} ?selected=${form.panel_device_id === panel.device_id}>
                      ${panel.busy ? t("users.credentialsPanel.panelScannerBusy", { panel: panel.name }) : panel.name}
                    </option>
                  `)}
                </optgroup>
              ` : ""}
            </select>
            ${(this._registrationPanels || []).length ? html`
              <div class="credential-panel-choices">
                <div class="muted">${t("users.credentialsPanel.panelScannerChoose")}</div>
                <div class="card-actions">
                  ${this._registrationPanels.map(panel => this._renderCredentialAction({
                    label: panel.busy ? t("users.credentialsPanel.panelScannerBusy", { panel: panel.name }) : panel.name,
                    icon: "mdi:tablet",
                    variant: form.panel_device_id === panel.device_id ? "primary" : "secondary",
                    onClick: () => this._patchTagReaderSelection(`panel:${panel.device_id}`),
                  }))}
                </div>
              </div>
            ` : ""}
            ${!dialog.identity ? html`
              <rubise-textfield
                label=${t("users.credentialsPanel.labelOptional")}
                helper=${t("users.credentialsPanel.tagIdentityLabelHelp")}
                .value=${form.label ?? ""}
                @input=${e => this._patchCredentialForm({ label: e.target.value })}
              ></rubise-textfield>
            ` : html`
              <div class="muted">${t("users.credentialsPanel.linkAliasHelp")}</div>
            `}
            `}
            </div><div class="credential-wizard-footer">
              ${this._renderCredentialAction({ label: t("credentialManager.actions.previous"), icon: "mdi:arrow-left", disabled: this._credentialBusy, onClick: this._credentialWizardBack })}
              ${this._renderCredentialAction({ label: t("common.cancel"), icon: "mdi:close", disabled: this._credentialBusy, onClick: this._closeCredentialDialog })}
              ${dialog.step === 2
                ? this._renderCredentialAction({ label: t("users.credentialsManager.continue"), icon: "mdi:arrow-right", variant: "primary", busy: this._credentialBusy, onClick: this._credentialWizardContinue })
                : this._renderCredentialAction({ label: this._credentialBusy ? t("users.credentialsPanel.starting") : t("users.credentialsPanel.startEnrollment"), icon: "mdi:nfc", variant: "primary", busy: this._credentialBusy, onClick: this._saveTagEnrollmentStart })}
            </div>
          </div></div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "panel_registration") {
      const registration = dialog.registration || {};
      const status = registration.status || "waiting";
      const waiting = status === "waiting";
      const message = {
        waiting: t("users.credentialsPanel.panelScanWaiting", { panel: registration.device_name || "" }),
        registered: t("users.credentialsPanel.panelScanRegistered", { value: registration.masked_value || "" }),
        already_registered: t(registration.owner === "same_user"
          ? "users.credentialsPanel.panelScanSameUser"
          : "users.credentialsPanel.panelScanOtherUser"),
        expired: t("users.credentialsPanel.panelScanExpired"),
        cancelled: t("users.credentialsPanel.panelScanCancelled"),
      }[status] || status;
      return html`
        <rubise-dialog open icon="mdi:qrcode-scan" heading=${t("users.credentialsPanel.panelScanTitle")} @closed=${() => this._closePanelRegistration()}>
          <div class="dialog-form">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            <ha-alert alert-type=${status === "registered" ? "success" : waiting ? "info" : "warning"}>${message}</ha-alert>
            ${waiting ? html`<p>${t("users.credentialsPanel.panelScanHold", { panel: registration.device_name || "", user: registration.user_name || dialog.user?.name || "" })}</p>` : ""}
            <div class="enrollment-meta">
              ${t("users.credentialsPanel.enrollmentUser", { user: registration.user_name || dialog.user?.name || "" })}<br>
              ${t("users.credentialsPanel.enrollmentPanel", { panel: registration.device_name || "" })}
              ${waiting && registration.expires_at ? html`<br>${t("users.credentialsPanel.enrollmentExpiresIn", { time: this._enrollmentRemaining(registration.expires_at) })}` : ""}
            </div>
            <div class="dialog-actions">
              ${waiting
                ? this._renderCredentialAction({ label: t("users.credentialsPanel.cancelEnrollment"), icon: "mdi:close", variant: "warning", busy: this._credentialBusy, onClick: () => this._cancelPanelRegistration() })
                : this._renderCredentialAction({ label: t("common.close"), icon: "mdi:check", variant: status === "registered" ? "primary" : "secondary", onClick: () => this._closePanelRegistration() })}
            </div>
          </div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "enrollment_wizard" && dialog.step === 4 && dialog.phase !== "tag_confirm") {
      const runtime = this._credentialEnrollmentSnapshot || dialog.runtime || {};
      const devices = this.config?.esphome_manager?.devices ?? {};
      const managed = runtime.managed_device_id ? devices[runtime.managed_device_id] : null;
      const type = runtime.type || dialog.type;
      const isTag = type === "tag_identity";
      const readerCredentialType = runtime.credential_type
        || this._credentialReaderType(runtime.expected_source_type, runtime.expected_alias_format);
      const isRfidReader = isTag && readerCredentialType === "rfid";
      const isFingerprint = type === "fingerprint";
      // The backend forgets an enrollment once it times out, so a status lookup that fails after the
      // deadline means it expired; show that instead of an endless "active" countdown.
      const lapsedAt = Date.parse(runtime.confirmation_expires_at || runtime.expires_at || "");
      const lapsed = Boolean(dialog.statusUnavailable) && Number.isFinite(lapsedAt) && lapsedAt <= Date.now();
      const enrollmentState = lapsed ? "expired" : runtime.state;
      const completed = enrollmentState === "completed";
      const adoptAssign = enrollmentState === "waiting_for_adopt_assignment";
      const failed = ["failed", "cancelled", "expired"].includes(enrollmentState);
      const scanCount = Math.max(0, Number(runtime.scan_count || 0));
      const scanTotal = Math.max(1, Number(runtime.num_scans || 2));
      const eventLabel = isFingerprint
        ? t("users.credentialsPanel.fingerprintCompletion")
        : isTag ? this._tagScanProgressText(runtime.scan_count) : t("users.credentialsPanel.rfidScan");
      const expiresAt = runtime.confirmation_expires_at || runtime.expires_at;
      return html`
        <rubise-dialog open icon="mdi:key-chain" heading=${t("users.credentialEnrollment")} @closed=${this._handleCredentialWizardClosed}>
          <div class="dialog-form credential-wizard"><div class="credential-wizard-shell">
            ${this._renderCredentialWizardSteps(4)}<div class="credential-wizard-body">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            ${dialog.statusUnavailable && !lapsed ? html`<ha-alert alert-type="warning">${t("credentialManager.errors.enrollmentStatusFailed")}</ha-alert>` : ""}
            <ha-alert alert-type=${completed ? "success" : failed ? "error" : "info"}>
              ${completed
                ? (isFingerprint ? t("users.credentialsPanel.fingerprintSuccess") : t("users.credentialsPanel.tagVerified"))
                : failed
                  ? t(isFingerprint ? "users.credentialsPanel.fingerprintFailed" : "users.credentialsPanel.enrollmentEnded", { reason: this._tagEnrollmentErrorLabel(lapsed ? "expired" : (runtime.last_error || enrollmentState)) })
                  : adoptAssign
                    ? t("credentialManager.readers.templatePolicyAdoptMatched", { slot: runtime.finger_id ?? t("common.unknown") })
                    : isFingerprint
                    ? (runtime.state === "finalizing"
                        ? t("users.credentialsPanel.fingerprintFinalizing")
                        : scanCount > 0
                        ? t("users.credentialsPanel.fingerprintProgress", { current: scanCount, total: scanTotal })
                        : t("users.credentialsPanel.fingerprintReady", { total: scanTotal }))
                    : isTag ? this._tagScanProgressText(runtime.scan_count) : t("users.credentialsPanel.enrollHelp", { event: eventLabel })}
            </ha-alert>
            ${failed && runtime.last_error === "credential_used_by_action_tag" ? html`<div class="card-actions">${this._renderCredentialAction({
              label: t("credentialManager.actionTags.open"), icon: "mdi:tag-outline",
              onClick: () => this._openRecipesTag({ id: runtime.last_error_tag_id || "", list: true }),
            })}</div>` : ""}
            ${adoptAssign ? html`
              <label>
                <span class="field-label">${t("credentialManager.readers.chooseAdoptUser")}</span>
                <select class="ha-select" @change=${e => this._patchCredentialForm({ adopt_user_id: e.target.value })}>
                  ${(this.config?.users || []).filter(user => user.enabled !== false).map(user => html`
                    <option value=${user.id} ?selected=${(form.adopt_user_id || dialog.user?.id) === user.id}>${user.name}</option>
                  `)}
                </select>
              </label>
              <rubise-textfield
                label=${t("users.credentialsPanel.labelOptional")}
                .value=${form.label ?? runtime.label ?? ""}
                @input=${e => this._patchCredentialForm({ label: e.target.value })}
              ></rubise-textfield>
              <rubise-textfield
                label=${t("users.adminPin")}
                type="password"
                inputmode="numeric"
                .value=${form.admin_pin ?? ""}
                @input=${e => this._patchCredentialForm({ admin_pin: e.target.value })}
              ></rubise-textfield>
            ` : ""}
            <div class="credential-title">
              ${failed
                ? t("users.credentialsPanel.enrollmentFailed")
                : isFingerprint
                  ? t(completed ? "users.credentialsPanel.fingerprintEnrolled" : "users.credentialsPanel.fingerprintEnrollmentActive")
                  : isTag && !isRfidReader
                    ? t(completed ? "users.credentialsPanel.tagEnrolled" : "users.credentialsPanel.tagEnrollmentActive")
                    : t(completed ? "users.credentialsPanel.rfidEnrolled" : "users.credentialsPanel.rfidEnrollmentActive")}
            </div>
            <div class="enrollment-meta">
              ${t("users.credentialsPanel.enrollmentUser", { user: dialog.user?.name || runtime.user_id || t("common.unknown") })}<br>
              ${isTag
                ? html`${t("users.credentialsPanel.enrollmentReader", { reader: this._readerLabel(runtime.expected_reader_id) || runtime.expected_source_type || t("common.unknown") })}<br>`
                : html`${t("users.credentialsPanel.enrollmentPanel", { panel: managed?.label || managed?.esphome_node_name || runtime.managed_device_id || t("common.unknown") })}<br>`}
              ${runtime.started_at ? html`${t("users.credentialsPanel.enrollmentStarted", { time: this._formatTs(runtime.started_at) })}<br>` : ""}
              ${!completed && !failed && expiresAt ? t("users.credentialsPanel.enrollmentExpiresIn", { time: this._enrollmentRemaining(expiresAt) }) : ""}
              ${runtime.finger_id != null ? html`<br>${t("users.credentialsPanel.fingerSlot", { id: runtime.finger_id })}` : ""}
              ${isFingerprint ? html`
                <br>${t("users.credentialsPanel.fingerprintProgress", { current: scanCount, total: scanTotal })}
                ${!completed && !failed && scanCount > 0 && scanCount < scanTotal
                  ? html`<br><strong>${t("users.credentialsPanel.fingerprintReposition")}</strong>`
                  : ""}
                ${completed && runtime.label ? html`<br>${t("users.credentialsPanel.fingerprintSavedAs", { label: runtime.label })}` : ""}
                ${completed && runtime.completed_at ? html`<br>${t("users.credentialsPanel.created", { value: this._formatTs(runtime.completed_at) })}` : ""}
              ` : ""}
              ${isTag ? html`
                <br>${completed || runtime.state === "verified_waiting_confirmation"
                  ? t("users.credentialsPanel.tagVerified")
                  : this._tagScanProgressText(runtime.scan_count)}
                ${runtime.masked_value ? html`<br>${t("users.credentialsPanel.capturedAlias", { value: runtime.masked_value })}` : ""}
                ${runtime.label ? html`<br>${runtime.label}` : ""}
                ${runtime.completed_at ? html`<br>${t("users.credentialsPanel.created", { value: this._formatTs(runtime.completed_at) })}` : ""}
                ${runtime.last_error ? html`<br><span style="color:var(--rubise-danger-text)">${this._tagEnrollmentErrorLabel(runtime.last_error, runtime.last_error_reader)}</span>` : ""}
                ${["home_assistant_tag", "companion_app"].includes(runtime.expected_source_type) ? "" : html`
                  <br>${t("users.credentialsPanel.uidStage")}: ${runtime.uid_read ? "✓" : "…"}
                  <br>${t("users.credentialsPanel.ndefStage")}: ${runtime.tag_material_mode === "uid_ndef_composite" ? (runtime.ndef_read ? "✓" : "…") : t("users.credentialsPanel.notRequired")}
                  <br>${t("users.credentialsPanel.haUuidStage")}: ${runtime.ha_tag_uuid_present ? t("users.credentialsPanel.haUuidPresent") : t("users.credentialsPanel.haUuidAbsent")}
                `}
              ` : ""}
            </div>
            </div><div class="credential-wizard-footer">
              ${completed || failed
                ? this._renderCredentialAction({ label: t("common.close"), icon: "mdi:check", variant: completed ? "primary" : "secondary", onClick: this._closeCompletedCredentialDialog })
                : adoptAssign
                  ? html`
                    ${this._renderCredentialAction({ label: t("users.credentialsPanel.cancelEnrollment"), icon: "mdi:close", variant: "warning", onClick: this._openCredentialCancelDialog })}
                    ${this._renderCredentialAction({ label: this._credentialBusy ? t("common.saving") : t("credentialManager.readers.templatePolicyAdoptConfirm"), icon: "mdi:account-check", variant: "primary", busy: this._credentialBusy, onClick: this._completeFingerprintAdoption })}
                  `
                : this._renderCredentialAction({ label: t("users.credentialsPanel.cancelEnrollment"), icon: "mdi:close", variant: "warning", onClick: this._openCredentialCancelDialog })}
              ${dialog.statusUnavailable && !lapsed ? this._renderCredentialAction({ label: t("common.retry"), icon: "mdi:refresh", variant: "primary", busy: this._credentialStatusBusy, onClick: this._refreshCredentialEnrollmentStatus }) : ""}
            </div>
          </div></div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "enrollment_wizard" && dialog.step === 4 && dialog.phase === "tag_confirm") {
      const runtime = this._credentialEnrollmentSnapshot
        || dialog.runtime
        || this.config?.security_runtime?.credential_enrollment
        || {};
      return html`
        <rubise-dialog open icon="mdi:key-chain" heading=${t("users.credentialsPanel.confirmTagTitle")} @closed=${this._handleCredentialWizardClosed}>
          <div class="dialog-form credential-wizard"><div class="credential-wizard-shell">
            ${this._renderCredentialWizardSteps(4)}<div class="credential-wizard-body">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            <ha-alert alert-type="info">
              ${t("users.credentialsPanel.confirmTagHelp", { value: runtime.masked_value || t("users.credentialsPanel.maskedUidUnavailable") })}
            </ha-alert>
            <div class="enrollment-meta">
              ${t("users.credentialsPanel.enrollmentUser", { user: this.config?.users?.find(u => u.id === runtime.user_id)?.name || t("common.unknown") })}<br>
              ${t("users.credentialsPanel.enrollmentReader", { reader: this._readerLabel(runtime.reader_id || runtime.expected_reader_id) || runtime.expected_source_type || t("common.unknown") })}<br>
              ${t("users.credentialsPanel.confirmationExpiresIn", { time: this._enrollmentRemaining(runtime.confirmation_expires_at) })}
            </div>
            <rubise-textfield
              label=${t("users.adminPin")}
              type="password"
              inputmode="numeric"
              .value=${form.admin_pin ?? ""}
              @input=${e => this._patchCredentialForm({ admin_pin: e.target.value })}
              autofocus
            ></rubise-textfield>
            </div><div class="credential-wizard-footer">
              ${this._renderCredentialAction({ label: t("users.credentialsPanel.cancelEnrollment"), icon: "mdi:close", variant: "warning", disabled: this._credentialBusy, onClick: this._openCredentialCancelDialog })}
              ${this._renderCredentialAction({ label: this._credentialBusy ? t("users.credentialsPanel.confirming") : t("users.credentialsPanel.confirmTag"), icon: "mdi:check", variant: "primary", busy: this._credentialBusy, disabled: !runtime.verification_ready, onClick: this._confirmTagEnrollment })}
            </div>
          </div></div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "tag_alias_action") {
      const destructive = dialog.action === "delete";
      const title = destructive ? t("users.credentialsPanel.deleteAliasTitle") : t("users.credentialsPanel.revokeAliasTitle");
      return html`
        <rubise-dialog open icon="mdi:account-multiple" heading=${title} @closed=${() => this._closeCredentialDialogFor("tag_alias_action")}>
          <div class="dialog-form">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            <ha-alert alert-type=${destructive ? "warning" : "info"}>
              ${destructive
                ? t("users.credentialsPanel.deleteAliasHelp", { value: dialog.alias.masked_value || t("users.credentialsPanel.maskedUidUnavailable") })
                : t("users.credentialsPanel.revokeAliasHelp", { value: dialog.alias.masked_value || t("users.credentialsPanel.maskedUidUnavailable") })}
            </ha-alert>
            <rubise-textfield
              label=${t("users.adminPin")}
              type="password"
              inputmode="numeric"
              .value=${form.admin_pin ?? ""}
              @input=${e => this._patchCredentialForm({ admin_pin: e.target.value })}
              autofocus
            ></rubise-textfield>
            <div class="dialog-actions">
              ${this._renderCredentialAction({ label: t("common.cancel"), icon: "mdi:close", disabled: this._credentialBusy, onClick: this._closeCredentialDialog })}
              ${this._renderCredentialAction({ label: this._credentialBusy ? t("users.credentialsPanel.removing") : destructive ? t("users.credentialsPanel.deleteAlias") : t("users.credentialsPanel.revokeAlias"), icon: destructive ? "mdi:delete-outline" : "mdi:link-off", variant: destructive ? "danger" : "warning", busy: this._credentialBusy, onClick: this._saveTagAliasAction })}
            </div>
          </div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "toggle") {
      const actionLabel = dialog.enabled ? t("common.enable") : t("common.disable");
      const subtitle = dialog.credential?.uid_masked
        || dialog.credential?.label
        || t(`users.credentialsManager.types.${dialog.credentialType || "tag"}`);
      return html`
        <rubise-dialog open icon="mdi:account-multiple" heading="${actionLabel} - ${dialog.user.name}" @closed=${() => this._closeCredentialDialogFor("toggle")}>
          <div class="dialog-form">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            <ha-alert alert-type="info">${subtitle}</ha-alert>
            <rubise-textfield
              label=${t("users.adminPin")}
              type="password"
              inputmode="numeric"
              .value=${form.admin_pin ?? ""}
              @input=${event => this._patchCredentialForm({ admin_pin: event.target.value })}
              autofocus
            ></rubise-textfield>
            <div class="dialog-actions">
              ${this._renderCredentialAction({ label: t("common.cancel"), icon: "mdi:close", disabled: this._credentialBusy, onClick: this._closeCredentialDialog })}
              ${this._renderCredentialAction({ label: actionLabel, icon: dialog.enabled ? "mdi:play-circle-outline" : "mdi:pause-circle-outline", variant: "primary", busy: this._credentialBusy, onClick: this._saveCredentialToggle })}
            </div>
          </div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "remove") {
      const title = dialog.credentialType === "rfid" ? t("users.credentialsPanel.removeRfidTitle") : t("users.credentialsPanel.removeFingerprintTitle");
      const subtitle = dialog.credentialType === "rfid"
        ? (dialog.credential.uid_masked || dialog.credential.label || t("users.credentialsPanel.rfidTag"))
        : (dialog.credential.label || t("users.credentialsPanel.finger", { id: dialog.credential.finger_id }));
      return html`
        <rubise-dialog open icon="mdi:account-multiple" heading="${title} — ${dialog.user.name}" @closed=${() => this._closeCredentialDialogFor("remove")}>
          <div class="dialog-form">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            <ha-alert alert-type="warning">
              ${t("users.credentialsPanel.removeHelp", { name: subtitle })}
            </ha-alert>
            <rubise-textfield
              label=${t("users.adminPin")}
              type="password"
              inputmode="numeric"
              .value=${form.admin_pin ?? ""}
              @input=${e => this._patchCredentialForm({ admin_pin: e.target.value })}
              autofocus
            ></rubise-textfield>
            <div class="dialog-actions">
              ${this._renderCredentialAction({ label: t("common.cancel"), icon: "mdi:close", disabled: this._credentialBusy, onClick: this._closeCredentialDialog })}
              ${this._renderCredentialAction({ label: this._credentialBusy ? t("users.credentialsPanel.removing") : t("common.remove"), icon: "mdi:delete-outline", variant: "danger", busy: this._credentialBusy, onClick: this._saveCredentialRemove })}
            </div>
          </div>
        </rubise-dialog>
      `;
    }
    if (dialog.mode === "cancel") {
      return html`
        <rubise-dialog open icon="mdi:key-chain" heading=${t("users.credentialsPanel.cancelTitle")} @closed=${this._restoreEnrollmentWizard}>
          <div class="dialog-form">
            ${this._credentialError ? html`<ha-alert alert-type="error">${this._credentialError}</ha-alert>` : ""}
            <ha-alert alert-type="info">
              ${t("users.credentialsPanel.cancelHelp")}
            </ha-alert>
            <rubise-textfield
              label=${t("users.credentialsPanel.adminPinOptional")}
              type="password"
              inputmode="numeric"
              .value=${form.admin_pin ?? ""}
              @input=${e => this._patchCredentialForm({ admin_pin: e.target.value })}
              autofocus
            ></rubise-textfield>
            <div class="dialog-actions">
              ${this._renderCredentialAction({ label: t("common.close"), icon: "mdi:arrow-left", disabled: this._credentialBusy, onClick: this._restoreEnrollmentWizard })}
              ${this._renderCredentialAction({ label: this._credentialBusy ? t("users.credentialsPanel.cancelling") : t("users.credentialsPanel.cancelEnrollment"), icon: "mdi:close-circle-outline", variant: "warning", busy: this._credentialBusy, onClick: this._saveCredentialCancel })}
            </div>
          </div>
        </rubise-dialog>
      `;
    }
    return html``;
  }

  _renderSosShortcut() {
    const t = this.t || ((key) => key);
    return html`
      <ha-card>
        <div class="section-title">${t("tabs.sos")}</div>
        <div style="padding:0 16px 16px">
          <div class="muted">${t("users.sos.movedToTab")}</div>
          <div class="actions" style="margin-top:12px">
            <rubise-button outlined @click=${() => this.dispatchEvent(new CustomEvent("navigate-tab", {
              bubbles: true,
              composed: true,
              detail: { tab: "sos" },
            }))}>${t("users.sos.openSosTab")}</rubise-button>
          </div>
        </div>
      </ha-card>
    `;
  }

  render() {
    if (!this.config) return html``;
    return html`
      ${this._credentialError && !this._credentialDialog ? html`
        <ha-alert alert-type="error" style="margin:0 0 16px">${this._credentialError}</ha-alert>
      ` : ""}
      ${this._credentialNotice && !this._credentialDialog ? html`
        <ha-alert alert-type=${this._credentialNoticeType || "success"} style="margin:0 0 16px">${this._credentialNotice}</ha-alert>
      ` : ""}
      ${this.credentialManagerMode
        ? this._renderCredentialsWorkspace()
        : html`
          ${this._renderUserList()}
          ${this._renderAbsenceSafeguard()}
          ${this._renderLockoutSettings()}
          ${this._renderSosShortcut()}
        `}
      ${this._renderAddDialog()}
      ${this._renderEditDialog()}
      ${this._renderPinDialog()}
      ${this._renderRemoveDialog()}
      ${this._renderAbsenceDialog()}
      ${this._renderAbsenceSafeguardDialog()}
      ${this._renderProfileAuthDialog()}
      ${this._renderCredentialDialog()}

      ${this._renderCredentialUtilityDialog()}
      ${this._renderCredentialConfirmationDialog()}
      ${this._helpOpen ? html`
        <rubise-context-help-dialog
          section="users"
          .config=${this.config}
          .t=${this.t}
          @context-help-close=${this._closeHelp}
        ></rubise-context-help-dialog>
      ` : ""}
    `;
  }
}

if (!customElements.get("ha-alarm-users")) {
  customElements.define("ha-alarm-users", HomeAlarmUsers);
}
