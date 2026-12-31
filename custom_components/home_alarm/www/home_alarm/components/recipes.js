export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";
import "./context_help_button.js?v=6";
import "./context_help_dialog.js?v=16";
import { submitDialogMutation } from "./dialog_commit.js?v=4";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";
import "./home_zone_map.js?v=6";
import {
  ALARM_ACTIONS as ALARM_SCHEDULE_ACTIONS,
  addMissingHomeAssistantTags,
  describeActions,
  loadTagLabel,
  renderTagLabel,
  tagDoes,
  tagLastUsed,
} from "./action_tag_view.js?v=2";

import {
  formatAlarmState,
  formatDateTime,
  formatLocalDate,
  formatTime,
  formatTimeRange,
  getLit,
} from "../utils.js?v=34";

const { LitElement, html, css } = getLit();

const SECTIONS = ["alarm_scheduler", "smart_arm", "reactions", "action_schedules", "vacation_schedules", "tags"];
// Steps that open something, or whose effect RUBISE can't see.
const CARE_DOMAINS = ["lock", "cover", "valve", "script", "automation"];

const ALARM_STATES = [
  { value: "triggered",           label: "Alarm Triggered" },
  { value: "armed_home",          label: "Armed: Home" },
  { value: "armed_away",          label: "Armed: Away" },
  { value: "armed_night",         label: "Armed: Night" },
  { value: "armed_vacation",      label: "Armed: Vacation" },
  { value: "armed_custom_bypass", label: "Armed: Custom Bypass" },
  { value: "disarmed",            label: "Disarmed" },
  { value: "pending",             label: "Pending" },
  { value: "sos_triggered",       label: "SOS / Duress Triggered" },
  { value: "sos_cleared",         label: "SOS / Duress Cleared" },
];

const DAY_IDS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const MODE_FILTER_OPTIONS = [
  { value: "always", labelKey: "recipes.modeFilters.always" },
  { value: "disarmed", labelKey: "recipes.modeFilters.disarmed" },
  { value: "armed_home", labelKey: "recipes.modeFilters.armedHome" },
  { value: "armed_away", labelKey: "recipes.modeFilters.armedAway" },
  { value: "armed_night", labelKey: "recipes.modeFilters.armedNight" },
  { value: "armed_vacation", labelKey: "recipes.modeFilters.armedVacation" },
  { value: "armed_custom_bypass", labelKey: "recipes.modeFilters.armedCustomBypass" },
];
const SMART_ARM_ACTIONS = ALARM_SCHEDULE_ACTIONS.filter(opt => opt.value !== "disarm");
const SMART_ARM_TRIGGERS = [
  { value: "becomes_active", labelKey: "recipes.smartArm.triggers.becomesActive" },
  { value: "becomes_inactive", labelKey: "recipes.smartArm.triggers.becomesInactive" },
  { value: "opens", labelKey: "recipes.smartArm.triggers.opens" },
  { value: "closes", labelKey: "recipes.smartArm.triggers.closes" },
  { value: "active_for", labelKey: "recipes.smartArm.triggers.activeFor" },
  { value: "inactive_for", labelKey: "recipes.smartArm.triggers.inactiveFor" },
  { value: "opens_then_closes", labelKey: "recipes.smartArm.triggers.opensThenCloses" },
];
const SMART_ARM_PIN_POLICIES = [
  { value: "use_alarm_settings", labelKey: "recipes.smartArm.pinPolicies.useAlarmSettings" },
  { value: "never_require_pin", labelKey: "recipes.smartArm.pinPolicies.neverRequirePin" },
  { value: "require_confirmation", labelKey: "recipes.smartArm.pinPolicies.requireConfirmation" },
];
const SMART_ARM_TEMPLATE_IDS = ["leave_house", "bedtime", "manual_sensor", "area_protection"];
const LOCATION_AWARE_POLICIES = [
  { value: "specific_person", labelKey: "recipes.locationAware.policies.specificPerson" },
  { value: "any_selected", labelKey: "recipes.locationAware.policies.anySelected" },
  { value: "everyone_selected", labelKey: "recipes.locationAware.policies.everyoneSelected" },
];
const LOCATION_AWARE_BEHAVIORS = [
  { value: "auto_arm", labelKey: "recipes.locationAware.behavior.autoArm" },
  { value: "quick_arm_prompt", labelKey: "recipes.locationAware.behavior.quickArmPrompt" },
  { value: "monitor_only", labelKey: "recipes.locationAware.behavior.monitorOnly" },
];
const LOCATION_AWARE_QUICK_ARM_AUTH = [
  { value: "pin_required", labelKey: "recipes.locationAware.quickArm.requirePin" },
  { value: "no_pin", labelKey: "recipes.locationAware.quickArm.noPin" },
];
// "rule_only" is a display choice. It is stored as the rule's devices plus no
// one else, which the previous release also keeps, so it survives a rollback.
const LOCATION_CONFIRMATION_DEFAULT = "phone_arming_devices";
const LOCATION_AWARE_CONFIRMATION_ROUTES = [
  { value: LOCATION_CONFIRMATION_DEFAULT, labelKey: "recipes.locationAware.confirmation.phoneArmingDevices" },
  { value: "rule_only", labelKey: "recipes.locationAware.confirmation.initiatorOnly" },
  { value: "initiator_plus_selected", labelKey: "recipes.locationAware.confirmation.initiatorPlusSelected", needsTargets: true },
  { value: "selected", labelKey: "recipes.locationAware.confirmation.selectedRecipients", needsTargets: true },
  { value: "all_enabled", labelKey: "recipes.locationAware.confirmation.allEnabledDevices" },
];
function locationConfirmationChoice(route, targets) {
  const hasTargets = Array.isArray(targets) && targets.length > 0;
  if (route === "initiator_plus_selected" && !hasTargets) return "rule_only";
  if (route === "initiator_only") return hasTargets ? "rule_only" : LOCATION_CONFIRMATION_DEFAULT;
  return route || LOCATION_CONFIRMATION_DEFAULT;
}
function locationConfirmationPatch(choice, targets) {
  if (choice === "rule_only") return { confirmation_route: "initiator_plus_selected", confirmation_targets: [] };
  return { confirmation_route: choice, confirmation_targets: [...(targets || [])] };
}
const LOCATION_AWARE_BLOCKED_ROUTES = [
  { value: "off", labelKey: "recipes.locationAware.blockedRoute.off" },
  { value: "initiator_only", labelKey: "recipes.locationAware.blockedRoute.initiatorOnly" },
  { value: "fallback", labelKey: "recipes.locationAware.blockedRoute.fallback" },
];
const LOCATION_AWARE_HISTORY_CATEGORIES = ["tracker", "refresh", "episode", "grace", "arm", "quick_arm", "profile", "system"];
const LOCATION_AWARE_HISTORY_OUTCOMES = ["success", "failure", "blocked", "skipped", "cancelled", "info", "pending", "no_timely_response", "no_response"];
const LOCATION_AWARE_HISTORY_DETAILS = ["summary", "detailed"];
const LOCATION_AWARE_COORDINATE_POLICIES = ["global", "none", "approximate", "exact"];
const LOCATION_AWARE_GLOBAL_COORDINATE_POLICIES = ["none", "approximate", "exact"];
const LOCATION_AWARE_COORDINATE_SCOPES = ["significant", "detailed"];
const PHONE_DEPARTURE_HISTORY_DEFAULT_FILTERS = {
  days: "1",
  date: "",
  profile_id: "",
  entity_id: "",
  category: "",
  outcome: "",
  detail_level: "",
  coordinates: "",
};
const LOCATION_AWARE_CONDITION_OPERATORS = [
  { value: "state_equals", labelKey: "recipes.locationAware.conditions.operators.stateEquals" },
  { value: "state_not_equals", labelKey: "recipes.locationAware.conditions.operators.stateNotEquals" },
  { value: "state_in", labelKey: "recipes.locationAware.conditions.operators.stateIn" },
  { value: "numeric_above", labelKey: "recipes.locationAware.conditions.operators.numericAbove" },
  { value: "numeric_below", labelKey: "recipes.locationAware.conditions.operators.numericBelow" },
  { value: "is_unknown", labelKey: "recipes.locationAware.conditions.operators.isUnknown" },
  { value: "is_unavailable", labelKey: "recipes.locationAware.conditions.operators.isUnavailable" },
];

// Home Assistant services shown by name in recipe list summaries; anything
// else keeps its service id.
// Static caps for simple domains that need no state inspection.
// Entity-aware domains (light, media_player, climate, etc.) are handled
// by _getEntityCaps() which reads live hass.states attributes.
const STATIC_CAPS = {
  switch: {
    label: "Switch", icon: "mdi:toggle-switch",
    services: [
      { service: "turn_on",  label: "Turn On",  params: [] },
      { service: "turn_off", label: "Turn Off", params: [] },
    ],
  },
  button: {
    label: "Button", icon: "mdi:gesture-tap-button",
    services: [{ service: "press", label: "Press", params: [] }],
  },
  scene: {
    label: "Scene", icon: "mdi:palette",
    services: [{ service: "turn_on", label: "Activate", params: [] }],
  },
  script: {
    label: "Script", icon: "mdi:script-text",
    services: [{ service: "turn_on", label: "Run", params: [] }],
  },
  input_boolean: {
    label: "Input Boolean", icon: "mdi:toggle-switch-off",
    services: [
      { service: "turn_on",  label: "Turn On",  params: [] },
      { service: "turn_off", label: "Turn Off", params: [] },
    ],
  },
  notify: {
    label: "Notification", icon: "mdi:bell",
    services: [
      { service: "notify", label: "Send", params: [
        { key: "message", label: "Message", type: "text" },
        { key: "title",   label: "Title",   type: "text", optional: true },
      ]},
    ],
  },
};

function uuid() { return Math.random().toString(36).slice(2, 10); }

function inferDomain(entity_id) {
  return (entity_id || "").split(".")[0] || "";
}

function hexToRgb(hex) {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0,2),16), parseInt(h.slice(2,4),16), parseInt(h.slice(4,6),16)];
}

function rgbToHex(rgb) {
  return "#" + (rgb || [255,255,255]).map(c => Math.max(0,Math.min(255,c)).toString(16).padStart(2,"0")).join("");
}

function newAction() {
  return { type: "service", ui_type: "device", entity_id: "", domain: "", service: "", params: {} };
}

function scheduleName(schedule) {
  return schedule?.name || schedule?.label || "Schedule";
}

function scheduleDays(schedule) {
  if (Array.isArray(schedule?.days) && schedule.days.length) return schedule.days;
  if (Array.isArray(schedule?.days_of_week)) {
    return schedule.days_of_week
      .map(value => Number.isInteger(value) && value >= 0 && value < DAY_IDS.length ? DAY_IDS[value] : null)
      .filter(Boolean);
  }
  return [];
}

function scheduleStartActions(schedule) {
  return schedule?.start_actions || schedule?.on_actions || schedule?.actions || [];
}

function scheduleEndActions(schedule) {
  return schedule?.end_actions || schedule?.off_actions || [];
}

function actionFromStorage(action) {
  if (!action) return newAction();
  if (action.type === "event") {
    return {
      type:       "event",
      event_type: action.event_type || "",
      event_data: typeof action.event_data === "string"
        ? action.event_data
        : JSON.stringify(action.event_data || {}, null, 2),
      advanced_manual: action.advanced_manual !== false,
      risk_acknowledged: action.risk_acknowledged === true,
    };
  }
  const rawParams = { ...(action.params || action.service_data || {}) };
  if (Array.isArray(rawParams.rgb_color)) rawParams.rgb_color = rgbToHex(rawParams.rgb_color);
  const domain = action.domain || inferDomain(action.entity_id);
  const uiType = action.ui_type || (["scene", "script"].includes(domain) ? "scene_script" : "device");
  return {
    ui_type:   uiType,
    type:      "service",
    entity_id: action.entity_id || "",
    domain,
    service:   action.service || "",
    params:    rawParams,
    service_name: action.domain && action.service ? `${action.domain}.${action.service}` : action.service || "",
    params_text: JSON.stringify(rawParams || {}, null, 2),
    target_id: action.target_id || "",
    capability_id: action.capability_id || "",
    advanced_manual: action.advanced_manual === true,
    risk_acknowledged: action.risk_acknowledged === true,
  };
}

/** Whether the server can create the matching end action by itself. */
function canSwitchBack(action) {
  return action.type === "service" && !["scene", "script"].includes(action.domain)
    && ["turn_on", "media_play"].includes(action.service);
}

function actionToStorage(action) {
  const uiType = action.ui_type || action.type || "device";
  if ((action.type || "service") === "event" || uiType === "event") {
    const event_data = JSON.parse(action.event_data || "{}");
    return {
      type: "event",
      event_type: (action.event_type || "").trim(),
      event_data,
      advanced_manual: true,
      risk_acknowledged: action.risk_acknowledged === true,
    };
  }
  let params = { ...(action.params ?? {}) };
  if (uiType === "ha_service" && action.params_text !== undefined) {
    params = JSON.parse(action.params_text || "{}");
  }
  if (typeof params.rgb_color === "string" && params.rgb_color.startsWith("#")) {
    params.rgb_color = hexToRgb(params.rgb_color);
  }
  // brightness_pct/brightness = 0 tells HA to turn the light off, even inside turn_on.
  // Treat 0 as "not set" for brightness keys to avoid silently inverting the intent.
  if (params.brightness_pct === 0) delete params.brightness_pct;
  if (params.brightness === 0)     delete params.brightness;
  Object.keys(params).forEach(k => { if (params[k] === undefined || params[k] === "") delete params[k]; });
  let domain = action.domain || inferDomain(action.entity_id);
  let service = (action.service || "").trim();
  if (uiType === "ha_service") {
    const serviceName = (action.service_name || action.service || "").trim();
    if (serviceName.includes(".")) {
      [domain, service] = serviceName.split(".", 2);
    } else {
      service = serviceName;
    }
  } else if (uiType === "scene_script") {
    domain = inferDomain(action.entity_id);
    service = "turn_on";
  }
  return {
    type:      "service",
    entity_id: (action.entity_id || "").trim(),
    domain,
    service,
    params,
    target_id: (action.target_id || "").trim(),
    capability_id: (action.capability_id || "").trim(),
    advanced_manual: uiType === "ha_service" || action.advanced_manual === true,
    risk_acknowledged: action.risk_acknowledged === true,
  };
}

class HomeAlarmRecipes extends LitElement {
  static properties = {
    hass:        { attribute: false },
    config:      { attribute: false },
    t:           { attribute: false },
    language:    { attribute: false },
    clockFormat: { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _section:    { state: true },
    _dialog:     { state: true },
    _form:       { state: true },
    _saving:     { state: true },
    _error:      { state: true },
    _testResult: { state: true },
    _locationGuideResult: { state: true },
    _registeringTarget: { state: true },
    _registeredHere: { state: true },
    _locationSimulationResult: { state: true },
    _now:        { state: true },
    _helpOpen:   { state: true },
    _helpTopic:  { state: true },
    _pendingRecipeIds: { state: true },
    _phoneHistoryMutationBusy: { state: true },
    _tagOptions: { state: true },
    _tagLabel:   { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; min-width: 0; }
    ha-card { margin-bottom: var(--rubise-space-4); }

    /* ── Page header (shared pattern) ─────────────────────────── */
    .toolbar { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-2); flex-wrap: wrap; margin-bottom: var(--rubise-space-4); min-width: 0; }
    .seg-control {
      display: flex; gap: 4px; flex-wrap: wrap; min-width: 0; padding: 4px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-inset);
    }
    .seg-btn {
      padding: 7px 14px; border: none; border-radius: var(--rubise-radius-sm); cursor: pointer;
      font: var(--rubise-font-label); background: transparent; color: var(--rubise-text-2); transition: var(--rubise-transition);
    }
    .seg-btn:hover { color: var(--rubise-text); }
    .seg-btn.active { background: var(--rubise-surface); color: var(--rubise-accent-text); box-shadow: var(--rubise-shadow-sm); }

    /* ── Section cards & rows ─────────────────────────────────── */
    .section-title { font: var(--rubise-font-card-title); color: var(--rubise-text); padding: var(--rubise-space-4) var(--rubise-space-4) var(--rubise-space-2); }
    .section-description { color: var(--rubise-text-2); font: var(--rubise-font-meta); padding: 0 var(--rubise-space-4) var(--rubise-space-3); }
    .item-row {
      display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center;
      gap: var(--rubise-space-3) var(--rubise-space-4); padding: var(--rubise-space-3) var(--rubise-space-4); border-top: 1px solid var(--rubise-border);
    }
    .item-info { flex: 1; min-width: 0; }
    .item-label { font: var(--rubise-font-label); color: var(--rubise-text); }
    .item-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; overflow-wrap: break-word; }
    .pill {
      display: inline-flex; align-items: center; padding: 1px 8px; border-radius: var(--rubise-radius-pill);
      font: var(--rubise-font-eyebrow); letter-spacing: .04em; text-transform: uppercase; line-height: 16px; margin: 2px 2px 2px 0;
      background: var(--rubise-accent-tint); color: var(--rubise-accent-text);
    }
    .pill-warn { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .pill-info { background: var(--rubise-info-tint); color: var(--rubise-info-text); }
    .pill-neutral { background: var(--rubise-surface-2); color: var(--rubise-text-2); }
    .pill-ok { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .pill-err { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .pill-action { border: 0; cursor: pointer; font: var(--rubise-font-eyebrow); letter-spacing: .04em; }
    .pill-action:hover { filter: brightness(1.08); }
    .actions { display: flex; gap: 6px; align-items: center; justify-content: flex-end; flex-wrap: wrap; }
    .toggle-label { display: inline-flex; align-items: center; gap: var(--rubise-space-2); color: var(--rubise-text); font: var(--rubise-font-body); }
    .item-row > .actions { justify-self: end; }
    .add-row { display: flex; justify-content: flex-end; padding: var(--rubise-space-2) var(--rubise-space-4) var(--rubise-space-4); }
    .empty-row { padding: var(--rubise-space-4); font: var(--rubise-font-body); color: var(--rubise-text-2); }

    /* ── Dialog shells (viewport constrained; asserted by tests) ── */
    /* Scroll lives only on rubise-dialog .content — do not nest overflow here. */
    .dialog-form {
      display: flex; flex-direction: column; gap: var(--rubise-space-3);
      padding: 0;
      min-width: 0;
      width: min(720px, 100%);
      max-width: min(720px, calc(100dvw - 64px));
      inline-size: min(720px, 100%);
      max-inline-size: min(720px, calc(100dvw - 64px));
      box-sizing: border-box;
      overflow-x: clip;
    }
    rubise-dialog {
      --rubise-dialog-min-width: 0px;
      --rubise-dialog-max-width: min(768px, calc(100dvw - 24px));
      --rubise-dialog-max-height: calc(100dvh - 24px);
      box-sizing: border-box;
      max-width: 100dvw;
      overflow-x: clip;
    }
    rubise-dialog::part(surface) {
      width: min(768px, calc(100dvw - 24px));
      max-width: calc(100dvw - 24px);
      min-width: 0;
      overflow-x: clip;
    }
    .dialog-form > *, .dialog-form *, .item-row *, .recipe-action-card * { min-width: 0; max-width: 100%; box-sizing: border-box; }
    .dialog-form pre, .dialog-form code { white-space: pre-wrap; overflow-wrap: anywhere; word-break: break-word; }
    .dialog-form textarea, .dialog-form rubise-textfield, .dialog-form select,
    .dialog-form input, .dialog-form ha-alert { width: 100%; max-width: 100%; }
    .dialog-form ha-alert, .dialog-form p, .dialog-form li, .dialog-form .sub-note,
    .dialog-form .field-label, .dialog-form .recipe-action-help { white-space: normal; overflow-wrap: anywhere; }
    ha-alert { margin: 4px 0; display: block; }
    .dialog-actions {
      display: flex; justify-content: flex-end; gap: var(--rubise-space-2);
      padding: var(--rubise-space-4) 0 0; border-top: 1px solid var(--rubise-border); margin-top: 4px; flex-wrap: wrap;
    }
    .field-row { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3); flex-wrap: wrap; }
    .dialog-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--rubise-space-3); min-width: 0; max-width: 100%; }
    .settings-subsection {
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3);
      display: flex; flex-direction: column; gap: 10px; background: var(--rubise-surface-2);
    }
    .field-label { font: var(--rubise-font-label); color: var(--rubise-text); }
    .states-grid { display: flex; flex-wrap: wrap; gap: 6px; }
    .state-chip, .day-chip {
      display: inline-flex; align-items: center; gap: 4px; padding: 5px 11px;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-pill);
      cursor: pointer; font: var(--rubise-font-label); font-size: 12.5px;
      background: var(--rubise-surface-2); color: var(--rubise-text-2); transition: var(--rubise-transition);
    }
    .state-chip:hover, .day-chip:hover { color: var(--rubise-text); border-color: var(--rubise-border-strong); }
    .state-chip.active, .day-chip.active { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); border-color: transparent; }
    .days-row { display: flex; gap: 4px; flex-wrap: wrap; }
    .day-chip { padding: 4px 9px; border-radius: var(--rubise-radius-sm); }
    .tag-label { display: grid; justify-items: center; gap: var(--rubise-space-2); padding: var(--rubise-space-3); border-radius: var(--rubise-radius-md); background: #fff; color: #000; align-self: center; width: min(260px, 100%); }
    .tag-label .tag-code, .tag-label svg { display: block; width: 100%; }
    .tag-label strong { overflow-wrap: anywhere; text-align: center; }
    .state-chip:focus-visible, .day-chip:focus-visible, .seg-btn:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .dependency-message { display: block; overflow-wrap: anywhere; color: var(--rubise-warning-text); }
    .ack-row { display: flex; gap: 10px; align-items: flex-start; line-height: 1.4; }

    /* ── Recipe action cards ──────────────────────────────────── */
    .recipe-action-card {
      border: 1px solid var(--rubise-border); border-left: 3px solid var(--rubise-accent);
      border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4);
      display: flex; flex-direction: column; gap: var(--rubise-space-3); background: var(--rubise-surface-2);
    }
    .recipe-action-header { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-3); }
    .recipe-action-title { display: flex; align-items: center; gap: var(--rubise-space-2); min-width: 0; font: var(--rubise-font-label); color: var(--rubise-text); }
    .recipe-action-title ha-icon { --mdc-icon-size: 18px; color: var(--rubise-accent-text); flex: 0 0 auto; }
    .recipe-action-help { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: -4px; }
    .recipe-action-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: var(--rubise-space-3) var(--rubise-space-3); }
    .recipe-action-grid .full { grid-column: 1 / -1; }
    .param-row { display: flex; flex-direction: column; gap: 4px; }
    .param-label { font: var(--rubise-font-label); font-size: 13.5px; color: var(--rubise-text); }
    .param-slider-row { display: flex; align-items: center; gap: var(--rubise-space-2); }
    .param-slider-row input[type=range] { flex: 1; accent-color: var(--rubise-accent); }
    .param-slider-val { min-width: 42px; font: var(--rubise-font-body); color: var(--rubise-text); }
    .param-color-row { display: flex; align-items: center; gap: var(--rubise-space-2); }
    .param-color-row input[type=color] { width: 40px; height: 32px; border: none; border-radius: var(--rubise-radius-xs); cursor: pointer; padding: 0; }
    .param-color-val { font: var(--rubise-font-body); color: var(--rubise-text-2); }
    .actions-header { font: var(--rubise-font-eyebrow); letter-spacing: .06em; text-transform: uppercase; color: var(--rubise-text-2); margin-top: 4px; }
    .actions-divider { border-top: 1px solid var(--rubise-border); margin: 28px 0 12px; }
    .icon-button {
      width: 34px; height: 34px; border: 0; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;
      background: transparent; color: var(--rubise-text-2); cursor: pointer; flex: 0 0 auto; transition: var(--rubise-transition);
    }
    .icon-button:hover { background: var(--rubise-surface-hover); color: var(--rubise-text); }
    .icon-button.danger { color: var(--rubise-danger-text); }
    .row-actions { justify-self: end; }
    .danger-btn { --mdc-theme-primary: var(--rubise-danger); }
    .sub-note { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-top: 2px; }
    .text-link { padding: 0; border: 0; background: none; color: var(--rubise-accent-text); font: inherit; text-decoration: underline; cursor: pointer; }
    .entity-hint { font: var(--rubise-font-meta); color: var(--rubise-text-2); padding: 2px 0; }
    .time-info-bar {
      display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap;
      margin: 0 var(--rubise-space-4) var(--rubise-space-3); padding: 8px 12px; border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface-inset); font: var(--rubise-font-body); color: var(--rubise-text);
    }
    .time-info-bar.time-warn { background: var(--rubise-warning-tint); border: 1px solid color-mix(in srgb, var(--rubise-warning) 40%, transparent); }
    .tz-name { font: var(--rubise-font-meta); color: var(--rubise-text-2); margin-left: 4px; }
    .time-sep { color: var(--rubise-border-strong); }
    .time-mismatch-note { color: var(--rubise-warning-text); font: var(--rubise-font-meta); font-weight: 500; }
    textarea.json-textarea {
      width: 100%; min-height: 96px; box-sizing: border-box; border-radius: var(--rubise-radius-sm); border: 1px solid var(--rubise-border);
      background: var(--rubise-surface-inset); color: var(--rubise-text); padding: 10px 12px;
      font: 13px/1.45 ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace; resize: vertical; overflow: hidden;
    }
    textarea.json-textarea:focus { outline: none; border-color: var(--rubise-accent); box-shadow: var(--rubise-focus-ring); }
    .warning-box {
      border: 1px solid color-mix(in srgb, var(--rubise-warning) 40%, transparent); background: var(--rubise-warning-tint);
      border-radius: var(--rubise-radius-md); padding: 10px 12px; color: var(--rubise-text); font: var(--rubise-font-body);
    }

    /* ── Smart arm ────────────────────────────────────────────── */
    .smart-arm-template-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 10px; }
    .smart-arm-template {
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: 10px 12px;
      background: var(--rubise-surface-2); cursor: pointer; transition: var(--rubise-transition);
    }
    .smart-arm-template:hover { border-color: var(--rubise-border-strong); }
    .smart-arm-template.active { border-color: var(--rubise-accent); background: var(--rubise-accent-tint); }
    .smart-arm-summary { display: flex; flex-wrap: wrap; gap: 6px 10px; margin-top: 6px; color: var(--rubise-text-2); font: var(--rubise-font-meta); }
    .smart-arm-pending {
      display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center;
      margin: 0 var(--rubise-space-4) var(--rubise-space-3); padding: var(--rubise-space-3); border-radius: var(--rubise-radius-md);
      border: 1px solid transparent; background: var(--rubise-accent-tint);
    }
    .smart-arm-source-note { padding: 10px 12px; border-radius: var(--rubise-radius-md); background: var(--rubise-accent-tint); font: var(--rubise-font-meta); color: var(--rubise-text-2); }

    /* ── Location aware ───────────────────────────────────────── */
    .location-aware-panel { margin: 18px var(--rubise-space-4) var(--rubise-space-4); padding-top: var(--rubise-space-4); border-top: 1px solid var(--rubise-border); }
    .location-aware-header { display: flex; justify-content: space-between; align-items: flex-start; gap: var(--rubise-space-3); flex-wrap: wrap; margin-bottom: var(--rubise-space-3); }
    .location-status-card {
      display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center; padding: var(--rubise-space-3);
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); margin-bottom: var(--rubise-space-3);
    }
    .location-profile-state { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; margin-top: 6px; }
    .location-preview { margin: var(--rubise-space-3) 0; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); overflow: hidden; background: var(--rubise-surface-2); }
    .location-preview summary { cursor: pointer; padding: var(--rubise-space-3); font: var(--rubise-font-label); color: var(--rubise-text); }
    .location-map-grid { display: grid; grid-template-columns: minmax(240px, 1.1fr) minmax(0, 1fr); gap: var(--rubise-space-3); padding: 0 var(--rubise-space-3) var(--rubise-space-3); }
    .location-map-canvas {
      position: relative; aspect-ratio: 1; min-height: 220px; border-radius: var(--rubise-radius-md);
      border: 1px solid color-mix(in srgb, var(--rubise-accent) 36%, transparent);
      background: radial-gradient(circle at center, var(--rubise-accent-tint) 0 34%, transparent 35%), var(--rubise-surface);
      overflow: hidden;
    }
    .location-zone-circle { position: absolute; inset: 17%; border-radius: 50%; border: 2px solid color-mix(in srgb, var(--rubise-accent) 68%, transparent); background: var(--rubise-accent-tint); }
    .location-zone-center, .location-marker { position: absolute; transform: translate(-50%, -50%); border-radius: 999px; }
    .location-zone-center { left: 50%; top: 50%; width: 12px; height: 12px; background: var(--rubise-accent); box-shadow: 0 0 0 5px var(--rubise-accent-tint); }
    .location-marker { width: 18px; height: 18px; background: var(--rubise-warning); border: 2px solid var(--rubise-surface); box-shadow: var(--rubise-shadow-md); }
    .location-marker.home { background: var(--rubise-success); }
    .location-marker.away { background: var(--rubise-danger); }
    .location-map-list { display: flex; flex-direction: column; gap: var(--rubise-space-2); min-width: 0; }
    .location-map-row { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 10px; align-items: start; padding: 9px 10px; border-radius: var(--rubise-radius-md); border: 1px solid var(--rubise-border); background: var(--rubise-surface); }
    .location-preview summary { display: flex; align-items: baseline; justify-content: space-between; gap: var(--rubise-space-3); flex-wrap: wrap; }
    .location-preview-meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .location-preview-meta.warn { color: var(--rubise-warning-text); }
    .location-map { border-radius: var(--rubise-radius-md); overflow: hidden; border: 1px solid var(--rubise-border); }
    .location-dot { width: 10px; height: 10px; margin-top: 5px; border-radius: 50%; background: var(--rubise-danger); }
    .location-dot.home { background: var(--rubise-success); }
    .location-rule-list { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface); margin-bottom: var(--rubise-space-3); }
    .location-rule-list > .item-row:first-child { border-top: 0; }
    .location-rule-icon { color: var(--rubise-text-2); --mdc-icon-size: 26px; align-self: start; margin-top: 2px; }
    .location-rule.is-off .item-info { opacity: .7; }
    .location-rule-title { display: flex; align-items: center; gap: var(--rubise-space-2); flex-wrap: wrap; }
    .location-rule-title .pill { margin: 0; }
    .location-rule-note { color: var(--rubise-warning-text); }
    .location-rule-actions { flex-wrap: nowrap; }
    .location-history-head { display: flex; justify-content: space-between; align-items: center; gap: var(--rubise-space-3); flex-wrap: wrap; }
    .action-menu { position: relative; }
    .action-menu summary {
      list-style: none; cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
      min-height: 38px; min-width: 38px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm);
      color: var(--rubise-text-2); background: var(--rubise-surface);
    }
    .action-menu summary::-webkit-details-marker { display: none; }
    .action-menu summary ha-icon { --mdc-icon-size: 20px; }
    .action-menu[open] summary, .action-menu summary:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .menu-popover {
      position: absolute; z-index: 10; right: 0; top: calc(100% + 6px); width: max-content; min-width: 200px;
      display: grid; padding: 6px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface); box-shadow: var(--rubise-shadow-md);
    }
    .menu-popover button {
      border: 0; border-radius: var(--rubise-radius-xs); padding: 9px 12px; text-align: left; cursor: pointer;
      color: var(--rubise-text); background: transparent; font: inherit; font-size: 13.5px;
    }
    .menu-popover button:hover, .menu-popover button:focus-visible { background: var(--rubise-neutral-tint); outline: none; }
    .menu-popover button.danger { color: var(--rubise-danger-text); }
    rubise-dialog.setup-guide-dialog {
      --rubise-dialog-min-width: min(320px, calc(100vw - 24px));
      --rubise-dialog-max-width: min(920px, calc(100vw - 32px));
      --rubise-dialog-max-height: calc(100vh - 48px);
    }
    rubise-dialog.setup-guide-dialog::part(surface),
    rubise-dialog.phone-history-dialog::part(surface) { width: min(920px, calc(100dvw - 32px)); max-width: calc(100dvw - 32px); min-width: 0; overflow-x: clip; }
    .setup-guide-dialog .dialog-form { max-width: 860px; width: 100%; box-sizing: border-box; overflow-x: hidden; min-width: 0; }
    .setup-guide-dialog .dialog-form, .setup-guide-dialog .dialog-form *,
    .phone-history-dialog .dialog-form, .phone-history-dialog .dialog-form * { box-sizing: border-box; }
    .setup-guide-dialog .dialog-form *, .phone-history-dialog .dialog-form * { min-width: 0; max-width: 100%; }
    .setup-guide-dialog .dialog-form > * { min-width: 0; max-width: 100%; box-sizing: border-box; }
    .setup-step { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-4); background: var(--rubise-surface-2); min-width: 0; max-width: 100%; box-sizing: border-box; }
    .setup-step h3 { margin: 0 0 8px; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .setup-step p { margin: 0 0 8px; color: var(--rubise-text-2); font: var(--rubise-font-body); }
    .setup-step ul, .setup-step ol { margin: 8px 0 0 20px; padding: 0; color: var(--rubise-text-2); font: var(--rubise-font-body); }
    .setup-step details { margin-top: 10px; }
    .setup-guide-dialog .sub-note, .phone-history-dialog .sub-note,
    .setup-guide-dialog p, .phone-history-dialog p,
    .setup-guide-dialog li, .phone-history-dialog li,
    .setup-guide-dialog .location-map-row, .phone-history-dialog .location-map-row,
    .setup-guide-dialog ha-alert, .phone-history-dialog ha-alert,
    .setup-step, .history-modal-section, .history-selected-day, .history-detail-card, .location-history-row {
      min-width: 0; max-width: 100%; white-space: normal; overflow-wrap: anywhere; word-break: normal; box-sizing: border-box;
    }
    .setup-guide-dialog ol, .setup-guide-dialog ul { padding-left: 20px; margin-left: 0; }
    .setup-guide-dialog .location-map-grid { grid-template-columns: minmax(0, 1fr); padding: 0 10px 10px; }
    .setup-guide-dialog .actions, .phone-history-dialog .actions { justify-content: flex-start; }
    .setup-guide-dialog .actions rubise-button, .phone-history-dialog .actions rubise-button { flex: 1 1 auto; min-width: 0; }
    .location-grace-radius-grid, .location-reliability-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(120px, .45fr); gap: var(--rubise-space-3); align-items: end; }
    .location-reliability-grid { grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); }
    .setup-result { margin-top: 10px; padding: 10px 12px; border-radius: var(--rubise-radius-md); border: 1px solid transparent; background: var(--rubise-accent-tint); font: var(--rubise-font-body); color: var(--rubise-text); }
    .location-entity-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: var(--rubise-space-2); }
    .location-entity-option { display: flex; align-items: center; gap: 10px; padding: 9px 10px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); }
    .location-condition-row { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr) minmax(0, 1fr) auto; gap: 10px; align-items: end; padding: 10px 0; border-bottom: 1px solid var(--rubise-border); }
    rubise-dialog.phone-history-dialog {
      --rubise-dialog-min-width: min(320px, calc(100vw - 24px));
      --rubise-dialog-max-width: min(920px, calc(100vw - 32px));
      --rubise-dialog-max-height: calc(100vh - 48px);
    }
    .phone-history-dialog .dialog-form { width: 100%; max-width: 860px; overflow-x: hidden; box-sizing: border-box; min-width: 0; }
    .phone-history-modal > * { min-width: 0; max-width: 100%; box-sizing: border-box; }
    .location-history-panel, .location-history-compact { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); overflow: hidden; }
    .location-history-compact { display: grid; gap: var(--rubise-space-2); padding: var(--rubise-space-3) var(--rubise-space-4); overflow: visible; }
    .location-history-panel summary { cursor: pointer; padding: var(--rubise-space-4) 18px; font: var(--rubise-font-label); color: var(--rubise-text); }
    .location-history-content { padding: 0 18px 18px; display: grid; gap: var(--rubise-space-3); }
    .history-settings-grid, .history-filter-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: var(--rubise-space-3); align-items: end; }
    .history-summary-row { display: flex; flex-wrap: wrap; gap: var(--rubise-space-2); }
    .history-compact-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; }
    .history-actions { align-self: end; justify-content: flex-start; flex-wrap: wrap; }
    .history-modal-section { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface-2); overflow: hidden; }
    .history-modal-section > summary { cursor: pointer; padding: 12px 14px; font: var(--rubise-font-label); color: var(--rubise-text); }
    .history-modal-section > div { padding: 0 14px 14px; }
    .history-modal-layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--rubise-space-3); align-items: start; }
    .history-calendar-column, .history-timeline-column, .history-detail-panel { min-width: 0; display: grid; gap: 10px; align-content: start; }
    .history-calendar-card { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3); background: var(--rubise-surface); min-width: 0; width: 100%; }
    .history-calendar-header { display: flex; align-items: center; justify-content: space-between; gap: var(--rubise-space-2); margin-bottom: 10px; flex-wrap: wrap; }
    .history-calendar-header strong { flex: 1 1 100%; order: -1; text-align: center; overflow-wrap: anywhere; color: var(--rubise-text); }
    .history-calendar-header rubise-button { flex: 1 1 160px; min-width: 0; }
    .history-calendar-weekdays, .history-calendar-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px; width: 100%; min-width: 0; overflow: hidden; }
    .history-calendar-weekdays { color: var(--rubise-text-2); font: var(--rubise-font-meta); text-align: center; margin-bottom: 6px; }
    .history-day-button, .history-day-empty {
      min-height: 72px; min-width: 0; border-radius: var(--rubise-radius-md); border: 1px solid var(--rubise-border);
      background: var(--rubise-surface-2); color: var(--rubise-text); padding: 6px; text-align: left;
      display: flex; flex-direction: column; gap: 3px; overflow: hidden; font: inherit;
    }
    .history-day-button { cursor: pointer; transition: var(--rubise-transition); }
    .history-day-button:hover { border-color: var(--rubise-border-strong); }
    .history-day-button.has-events { border-color: color-mix(in srgb, var(--rubise-accent) 42%, var(--rubise-border)); background: var(--rubise-accent-tint); }
    .history-day-button.selected { outline: 2px solid var(--rubise-accent); outline-offset: 1px; }
    .history-day-number { font-weight: 700; }
    .history-day-count, .history-day-warn, .history-day-loc { font-size: 11px; color: var(--rubise-text-2); line-height: 1.2; white-space: normal; overflow: hidden; text-overflow: clip; overflow-wrap: anywhere; }
    .history-day-warn { color: var(--rubise-warning-text); }
    .history-selected-day { padding: 10px 12px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); background: var(--rubise-surface); }
    .location-history-list { display: grid; gap: var(--rubise-space-2); }
    .location-history-row {
      width: 100%; display: grid; grid-template-columns: minmax(96px, .7fr) minmax(0, 1.4fr) minmax(0, 1fr) minmax(100px, .75fr);
      gap: var(--rubise-space-3); align-items: center; text-align: left; color: inherit; font: inherit;
      background: var(--rubise-surface); border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3); cursor: pointer; transition: var(--rubise-transition);
    }
    .location-history-row > span { min-width: 0; overflow-wrap: anywhere; }
    .location-history-row:hover { border-color: var(--rubise-accent); }
    .location-history-row small { display: block; color: var(--rubise-text-2); margin-top: 3px; overflow-wrap: anywhere; }
    .history-detail-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; }
    .history-detail-card { border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3); background: var(--rubise-surface); }
    .history-detail-panel { grid-column: 1 / -1; border: 1px solid color-mix(in srgb, var(--rubise-accent) 38%, var(--rubise-border)); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3); background: var(--rubise-accent-tint); width: 100%; }
    .history-detail-header { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
    .location-reliability-warning { margin-bottom: var(--rubise-space-3); }
    .location-reliability-warning-content { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--rubise-space-3); align-items: center; }
    .safe-json {
      max-height: 240px; overflow: auto; white-space: pre-wrap; word-break: break-word; overflow-wrap: anywhere;
      border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-md); padding: var(--rubise-space-3); background: var(--rubise-surface-inset);
      font: 12px/1.45 ui-monospace, SFMono-Regular, Consolas, monospace; color: var(--rubise-text);
    }

    /* ── Responsive ───────────────────────────────────────────── */
    @media (max-width: 720px) {
      .dialog-form { padding: 0; min-width: 0; width: 100%; inline-size: 100%; max-width: calc(100dvw - 40px); max-inline-size: calc(100dvw - 40px); }
      .dialog-grid { grid-template-columns: minmax(0, 1fr); }
      .item-row { grid-template-columns: auto minmax(0, 1fr); align-items: flex-start; }
      .actions { width: 100%; }
      .item-row > .actions { grid-column: 1 / -1; justify-self: start; justify-content: flex-start; }
      .row-actions { grid-column: 1 / -1; justify-self: start; }
      .actions rubise-button { flex: 1 1 auto; }
      .recipe-action-grid { grid-template-columns: 1fr; }
      .recipe-action-grid .full { grid-column: auto; }
      .smart-arm-pending { grid-template-columns: 1fr; }
      .location-status-card { grid-template-columns: 1fr; }
      .location-rule-actions { flex-wrap: wrap; }
      .location-rule-actions .action-menu, .location-rule-actions ha-switch { flex: 0 0 auto; }
      .location-map-grid { grid-template-columns: 1fr; }
      .location-condition-row { grid-template-columns: 1fr; }
      .location-grace-radius-grid, .location-reliability-grid { grid-template-columns: 1fr; }
      .phone-history-dialog .dialog-form, .setup-guide-dialog .dialog-form { width: 100%; }
      .history-modal-layout, .location-reliability-warning-content { grid-template-columns: 1fr; }
      .history-day-button, .history-day-empty { min-height: 58px; }
      .history-settings-grid, .history-filter-grid, .location-history-row { grid-template-columns: 1fr; }
    }

  `);

  constructor() {
    super();
    this._section      = "alarm_scheduler";
    this._dialog       = null;
    this._form         = {};
    this._saving       = false;
    this._error        = null;
    this._testResult   = null;
    this._pendingRecipeIds = new Set();
    this._locationGuideResult = null;
    this._locationSimulationResult = null;
    this._locationMapDialogEl = null;
    this._phoneDepartureHistory = null;
    this._phoneDepartureHistoryLoading = false;
    this._phoneDepartureHistoryError = null;
    this._phoneDepartureHistoryCalendar = null;
    this._phoneDepartureHistoryCalendarLoading = false;
    this._phoneDepartureHistoryCalendarError = null;
    this._phoneDepartureHistoryMonth = this._currentMonthKey();
    this._phoneDepartureHistoryDetail = null;
    this._phoneHistoryMutationBusy = false;
    this._localPhoneDepartureWarningDismissed = false;
    this._helpOpen = false;
    this._helpTopic = "overview";
    this._helpReturnTarget = null;
    this._helpReturnScrollY = 0;
    this._phoneDepartureHistoryFilters = { ...PHONE_DEPARTURE_HISTORY_DEFAULT_FILTERS };
    this._now          = new Date();
    this._clockInterval = null;
    this._viewGeneration = 0;
    this._viewConnected = false;
    this._testRequestId = 0;
    this._locationGuideRequestId = 0;
    this._locationSimulationRequestId = 0;
    this._phoneHistoryRequestId = 0;
    this._phoneCalendarRequestId = 0;
    this._phoneDetailRequestId = 0;
    this._locationMapRequestId = 0;
  }

  connectedCallback() {
    super.connectedCallback();
    this._viewConnected = true;
    this._viewGeneration += 1;
    clearInterval(this._clockInterval);
    this._clockInterval = setInterval(() => { this._now = new Date(); }, 60000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._viewConnected = false;
    this._viewGeneration += 1;
    this._testRequestId += 1;
    this._locationGuideRequestId += 1;
    this._locationSimulationRequestId += 1;
    this._phoneHistoryRequestId += 1;
    this._phoneCalendarRequestId += 1;
    this._phoneDetailRequestId += 1;
    this._locationMapRequestId += 1;
    clearInterval(this._clockInterval);
    this._clockInterval = null;
    if (this._locationMapDialogEl?.close) {
      this._locationMapDialogEl.close();
    }
    this._locationMapDialogEl = null;
  }

  _viewRequestIsCurrent(generation, connection = null) {
    return this._viewConnected
      && this._viewGeneration === generation
      && (!connection || this.hass?.connection === connection);
  }

  _recipeTestSucceeded(result) {
    const outcome = String(result?.result || result?.outcome || result?.status || "").toLowerCase();
    return result?.ok === true
      && !["error", "failed", "partial_failure", "outcome_unknown", "unavailable"].includes(outcome);
  }

  _helpTopicForSection(section = this._section) {
    return ({
      alarm_scheduler: "alarmScheduler",
      smart_arm: "smartArm",
      reactions: "alarmReactions",
      action_schedules: "actionSchedules",
      vacation_schedules: "vacationSchedules",
      tags: "tags",
    })[section] || "overview";
  }

  _openRecipesHelp(event) {
    this._helpReturnTarget = event?.currentTarget || null;
    this._helpReturnScrollY = window.scrollY;
    this._helpTopic = this._helpTopicForSection();
    this._helpOpen = true;
  }

  _closeRecipesHelp() {
    const target = this._helpReturnTarget;
    const scrollY = this._helpReturnScrollY;
    this._helpOpen = false;
    requestAnimationFrame(() => {
      window.scrollTo({ top: scrollY, behavior: "auto" });
      target?.focus?.();
    });
  }

  _handleRecipesHelpLocal(event) {
    const section = String(event?.detail?.tab || "");
    if (section === "phone_departure_setup") {
      this._section = "smart_arm";
      requestAnimationFrame(() => this._openLocationAwareGuide());
      return;
    }
    if (SECTIONS.includes(section)) {
      this._section = section;
    }
  }

  openSection(section) {
    const requested = String(section || "").trim();
    if (SECTIONS.includes(requested)) {
      this._section = requested;
    }
  }

  updated(changedProps) {
    if (!this._locationMapDialogEl) return;
    if (changedProps.has("hass")) {
      this._locationMapDialogEl.hass = this.hass;
    }
    if (changedProps.has("config")) {
      this._locationMapDialogEl.profiles = this._locationAwareProfiles();
      this._locationMapDialogEl.location = this._locationAwareConfig();
    }
  }

  _dispatch(section, data, options = {}) {
    this.dispatchEvent(new CustomEvent("config-update", {
      bubbles: true, composed: true, detail: { section, data, ...options },
    }));
  }

  _closeDialog() {
    this._dialog = null;
    this._form = {};
    this._error = null;
    this._saving = false;
    this._locationGuideRequestId += 1;
    this._locationSimulationRequestId += 1;
    this._phoneDetailRequestId += 1;
  }
  _patchForm(patch) { this._form = { ...this._form, ...patch }; }

  // ── Entity-aware capability discovery ────────────────────────────
  // Reads live hass.states attributes to build a per-entity service/param map.
  // Falls back to STATIC_CAPS for simple domains that need no inspection.

  _registryCapability(entity_id) {
    const entities = this.config?.device_capability_registry?.entities ?? [];
    const registered = this.config?.device_capability_registry?.registered_targets ?? [];
    const found = entities.find(item => item.entity_id === entity_id)
      || registered.find(item => item.entity_id === entity_id)?.capability;
    return found || null;
  }

  _capsFromRegistry(entity_id) {
    const t = this.t || ((key) => key);
    const cap = this._registryCapability(entity_id);
    if (!cap) return null;
    const actions = Array.isArray(cap.actions)
      ? cap.actions
      : Object.values(cap.capabilities || {});
    const services = actions
      .filter(action => action && action.supported !== false && action.service)
      .map(action => ({
        service: action.service,
        action_id: action.id,
        label: t(action.label_key || `deviceCapabilities.capabilities.${action.id || action.service}`),
        params: Object.values(action.parameters || {}).map(param => ({
          key: param.key || param.id,
          label: t(param.label_key || `deviceCapabilities.parameters.${param.key || param.id}`),
          type: param.type === "integer" ? "number" : param.type,
          min: param.min,
          max: param.max,
          options: param.options || [],
          optional: param.optional !== false,
        })),
        warnings: action.warnings || [],
        requires_confirmation: Boolean(action.requires_confirmation),
      }));
    if (!services.length) return null;
    return {
      label: cap.name || cap.domain || "Device",
      icon: "mdi:gesture-tap-button",
      services,
      warnings: cap.warnings || [],
    };
  }

  _getEntityCaps(entity_id) {
    const registryCaps = this._capsFromRegistry(entity_id);
    if (registryCaps) return registryCaps;
    const domain = inferDomain(entity_id);
    const state  = this.hass?.states?.[entity_id];
    const attrs  = state?.attributes ?? {};

    if (domain === "light") {
      const colorModes = attrs.supported_color_modes ?? [];
      const hasBrightness = !colorModes.length ||
        colorModes.some(m => ["brightness","rgb","rgbw","rgbww","color_temp","hs","xy","white"].includes(m));
      const hasColor    = colorModes.some(m => ["rgb","rgbw","rgbww","hs","xy"].includes(m));
      const hasColorTemp = colorModes.includes("color_temp");
      const turnOnParams = [];
      if (hasBrightness)
        turnOnParams.push({ key:"brightness_pct", label:"Brightness", type:"percent", optional:true });
      if (hasColor)
        turnOnParams.push({ key:"rgb_color", label:"Color", type:"color", optional:true });
      if (hasColorTemp)
        turnOnParams.push({
          key:"color_temp_kelvin", label:"Color Temp (K)", type:"number",
          min: attrs.min_color_temp_kelvin ?? 2000,
          max: attrs.max_color_temp_kelvin ?? 6500, optional:true,
        });
      turnOnParams.push({ key:"transition", label:"Transition (s)", type:"number", min:0, max:60, optional:true });
      return {
        label:"Light", icon:"mdi:lightbulb",
        services:[
          { service:"turn_on",  label:"Turn On",  params: turnOnParams },
          { service:"turn_off", label:"Turn Off", params:[
            { key:"transition", label:"Transition (s)", type:"number", min:0, max:60, optional:true },
          ]},
        ],
      };
    }

    if (domain === "media_player") {
      const sf = attrs.supported_features ?? 0;
      const svcs = [];
      if (!sf || sf & 128)   svcs.push({ service:"turn_on",    label:"Turn On",    params:[] });
      if (!sf || sf & 256)   svcs.push({ service:"turn_off",   label:"Turn Off",   params:[] });
      if (!sf || sf & 16384) svcs.push({ service:"media_play", label:"Play",       params:[] });
      if (!sf || sf & 1)     svcs.push({ service:"media_pause",label:"Pause",      params:[] });
      if (!sf || sf & 8192)  svcs.push({ service:"media_stop", label:"Stop",       params:[] });
      if (!sf || sf & 4)     svcs.push({ service:"volume_set", label:"Set Volume", params:[
        { key:"volume_level", label:"Volume", type:"percent" },
      ]});
      return { label:"Media Player", icon:"mdi:cast", services: svcs.length ? svcs : [
        { service:"turn_on",    label:"Turn On",  params:[] },
        { service:"turn_off",   label:"Turn Off", params:[] },
        { service:"media_play", label:"Play",     params:[] },
        { service:"media_pause",label:"Pause",    params:[] },
      ]};
    }

    if (domain === "climate") {
      const modes = attrs.hvac_modes?.length ? attrs.hvac_modes : ["heat","cool","auto","off"];
      const minT = attrs.min_temp ?? 10;
      const maxT = attrs.max_temp ?? 35;
      return {
        label:"Climate", icon:"mdi:thermostat",
        services:[
          { service:"set_hvac_mode", label:"Set Mode", params:[
            { key:"hvac_mode", label:"Mode", type:"select", options:modes },
          ]},
          { service:"set_temperature", label:"Set Temperature", params:[
            { key:"temperature", label:"Temperature", type:"number", min:minT, max:maxT },
          ]},
          { service:"turn_off", label:"Turn Off", params:[] },
        ],
      };
    }

    if (domain === "input_select" || domain === "select") {
      const opts = attrs.options ?? [];
      return {
        label: domain === "input_select" ? "Input Select" : "Select",
        icon:"mdi:form-dropdown",
        services:[
          { service:"select_option", label:"Select Option", params:[
            { key:"option", label:"Option", type: opts.length ? "select" : "text", options:opts },
          ]},
        ],
      };
    }

    if (domain === "input_number" || domain === "number") {
      return {
        label: domain === "input_number" ? "Input Number" : "Number",
        icon:"mdi:numeric",
        services:[
          { service:"set_value", label:"Set Value", params:[
            { key:"value", label:"Value", type:"number",
              min: attrs.min ?? 0, max: attrs.max ?? 100, step: attrs.step ?? 1 },
          ]},
        ],
      };
    }

    if (domain === "fan") {
      const sf = attrs.supported_features ?? 0;
      const svcs = [
        { service:"turn_on",  label:"Turn On",  params:[] },
        { service:"turn_off", label:"Turn Off", params:[] },
      ];
      if (!sf || sf & 1)
        svcs.push({ service:"set_percentage", label:"Set Speed", params:[
          { key:"percentage", label:"Speed %", type:"percent" },
        ]});
      return { label:"Fan", icon:"mdi:fan", services:svcs };
    }

    if (domain === "cover") {
      const sf = attrs.supported_features ?? 0;
      const svcs = [];
      if (!sf || sf & 1)   svcs.push({ service:"open_cover",  label:"Open",  params:[] });
      if (!sf || sf & 2)   svcs.push({ service:"close_cover", label:"Close", params:[] });
      if (!sf || sf & 4)   svcs.push({ service:"stop_cover",  label:"Stop",  params:[] });
      if (!sf || sf & 128) svcs.push({ service:"set_cover_position", label:"Set Position", params:[
        { key:"position", label:"Position %", type:"percent" },
      ]});
      return { label:"Cover", icon:"mdi:window-shutter", services: svcs.length ? svcs : [
        { service:"open_cover",  label:"Open",  params:[] },
        { service:"close_cover", label:"Close", params:[] },
      ]};
    }

    // Simple domains — use static map
    return STATIC_CAPS[domain] ?? null;
  }

  // ── State / day toggle helpers ────────────────────────────────────

  _toggleState(state) {
    const cur = this._form.trigger_states ?? [];
    this._patchForm({ trigger_states: cur.includes(state) ? cur.filter(s => s !== state) : [...cur, state] });
  }

  _toggleSensorAlertRule(ruleId) {
    const cur = this._form.sensor_alert_rule_ids ?? [];
    this._patchForm({
      sensor_alert_rule_ids: cur.includes(ruleId) ? cur.filter(id => id !== ruleId) : [...cur, ruleId],
    });
  }

  _sensorAlertRules() {
    const rules = this.config?.notifications?.sensor_alerts?.rules;
    return (Array.isArray(rules) ? rules : []).filter(rule => rule && rule.id);
  }

  _sensorAlertRuleLabel(ruleId) {
    const t = this.t || ((key) => key);
    const rule = this._sensorAlertRules().find(item => item.id === ruleId);
    return rule ? (rule.name || rule.id) : t("recipes.reactions.ruleRemoved");
  }

  _toggleDay(idx) {
    const dayId = DAY_IDS[idx];
    const cur = this._form.days ?? [...DAY_IDS];
    const next = cur.includes(dayId) ? cur.filter(d => d !== dayId) : [...cur, dayId];
    next.sort((a, b) => DAY_IDS.indexOf(a) - DAY_IDS.indexOf(b));
    this._patchForm({ days: next });
  }

  _scheduleName(schedule) {
    return scheduleName(schedule);
  }

  _scheduleDays(schedule) {
    return scheduleDays(schedule);
  }

  _scheduleStartActions(schedule) {
    return scheduleStartActions(schedule);
  }

  _scheduleEndActions(schedule) {
    return scheduleEndActions(schedule);
  }

  _formatScheduleDays(schedule) {
    const t = this.t || ((key) => key);
    if (schedule?.recurrence?.type === "once" && schedule.recurrence.date) {
      return t("recipes.repeat.onceOn", { date: this._formatRecipeDate(schedule.recurrence.date) });
    }
    const days = this._scheduleDays(schedule);
    if (!days.length || days.length === 7) return t("recipes.vacation.everyDay");
    return days.map(day => this._weekdayLabel(day)).join(" ");
  }

  _weekdayLabel(day) {
    const t = this.t || ((key) => key);
    const key = `recipes.locationAware.history.weekdays.${day}`;
    const translated = t(key);
    return translated && translated !== key ? translated : String(day || "").toUpperCase();
  }

  _modeFilterLabel(modeFilter) {
    const t = this.t || ((key) => key);
    const mode = modeFilter?.mode || modeFilter || "always";
    const option = MODE_FILTER_OPTIONS.find(item => item.value === mode);
    return option ? t(option.labelKey) : String(mode || "").replace(/_/g, " ");
  }

  _alarmScheduleActionLabel(action) {
    const t = this.t || ((key) => key);
    const option = ALARM_SCHEDULE_ACTIONS.find(item => item.value === action);
    return option ? t(option.labelKey) : formatAlarmState(action, t);
  }

  _jsonErrorForAction(action) {
    const uiType = action?.ui_type || action?.type || "device";
    const jsonText = uiType === "ha_service" ? action?.params_text : action?.event_data;
    if (uiType !== "event" && uiType !== "ha_service" && (action?.type || "service") !== "event") return null;
    try {
      const parsed = JSON.parse(jsonText || "{}");
      if (!parsed || Array.isArray(parsed) || typeof parsed !== "object") {
        return (this.t || ((key) => key))("recipes.validation.invalidJson");
      }
      return null;
    } catch {
      return (this.t || ((key) => key))("recipes.validation.invalidJson");
    }
  }

  _actionTypeInfo(action) {
    const t = this.t || ((key) => key);
    const uiType = action?.ui_type || ((action?.type || "service") === "event" ? "event" : "device");
    const map = {
      device: {
        value: "device",
        icon: "mdi:gesture-tap-button",
        label: t("recipes.actions.types.device"),
        help: t("recipes.actions.helpers.device"),
      },
      ha_service: {
        value: "ha_service",
        icon: "mdi:home-assistant",
        label: t("recipes.actions.types.homeAssistantService"),
        help: t("recipes.actions.helpers.homeAssistantService"),
      },
      scene_script: {
        value: "scene_script",
        icon: "mdi:script-text-play-outline",
        label: t("recipes.actions.types.sceneScript"),
        help: t("recipes.actions.helpers.sceneScript"),
      },
      event: {
        value: "event",
        icon: "mdi:broadcast",
        label: t("recipes.actions.types.customEvent"),
        help: t("recipes.actions.helpers.customEvent"),
      },
    };
    return map[uiType] || map.device;
  }

  _autoGrowTextarea(event) {
    const el = event?.target;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(96, el.scrollHeight)}px`;
  }

  _formatInHaTimezone(value, options) {
    const timeZone = this.hass?.config?.time_zone;
    return formatDateTime(value, {
      ...options,
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone,
      fallback: null,
    }) || null;
  }

  _formatScheduleNextRun(value) {
    if (!value) return null;
    return this._formatInHaTimezone(value, {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  }

  _formatScheduleLastRun(value) {
    if (!value) return null;
    return this._formatInHaTimezone(value, {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  _scheduleStatusLabel(schedule) {
    const t = this.t || ((key) => key);
    const status = schedule?.scheduler_status || (schedule?.enabled === false ? "disabled" : "scheduled");
    return t(`recipes.vacation.status.${status}`);
  }

  _scheduleLastResultLabel(schedule) {
    const t = this.t || ((key) => key);
    const result = schedule?.last_result;
    if (!result) return t("recipes.vacation.neverRun");
    if (result.ok) return "OK";
    if (result.error === "household_home" && result.household_name) {
      return t("recipes.results.householdHomeNamed", { name: result.household_name });
    }
    return result.error ? this._recipeCodeLabel(result.error) : t("recipes.vacation.errors.scheduleFailed");
  }

  // Server reason codes shown as text when a translation exists.
  _recipeCodeLabel(code) {
    const t = this.t || ((key) => key);
    for (const prefix of ["recipes.results", "recipes.errors", "recipes.locationAware.readinessDescriptions"]) {
      const key = `${prefix}.${code}`;
      const text = t(key);
      if (text && text !== key) return text;
    }
    return code;
  }

  _formatRecipeDate(value) {
    if (!value) return "";
    const parsed = new Date(`${value}T12:00:00Z`);
    if (Number.isNaN(parsed.getTime())) return value;
    try {
      return new Intl.DateTimeFormat(this.language || undefined, {
        weekday: "short", day: "numeric", month: "short", timeZone: "UTC",
      }).format(parsed);
    } catch {
      return value;
    }
  }

  _rearmRecipe(collection, record) {
    this._recipeMutation(collection, "rearm", {
      id: record.id,
      onError: error => { this._error = this._saveErrorMessage(error); },
    });
  }

  _toggleSkipNext(collection, record) {
    this._recipeMutation(collection, record.skipped_occurrence ? "clear_skip" : "skip_next", {
      id: record.id,
      onError: error => { this._error = this._saveErrorMessage(error); },
    });
  }

  _renderRecipeStatePills(record, collection) {
    const t = this.t || ((key) => key);
    return html`
      ${record?.skipped_occurrence ? html`<span class="pill pill-warn">${t("recipes.skip.skipping", { date: this._formatRecipeDate(record.skipped_occurrence) })}</span>` : ""}
      ${record?.require_nobody_home || record?.conditions?.require_nobody_home ? html`<span class="pill">${t("recipes.nobodyHome.badge")}</span>` : ""}
      ${record?.run_once ? html`<span class="pill">${t("recipes.runOnce.badge")}</span>` : ""}
      ${collection === "vacation_schedules" && record?.date_range?.start_date ? html`<span class="pill">${t("recipes.dateRange.badge", { start: this._formatRecipeDate(record.date_range.start_date), end: this._formatRecipeDate(record.date_range.end_date) })}</span>` : ""}
      ${collection === "vacation_schedules" && record?.random_offset_minutes ? html`<span class="pill">${t("recipes.randomOffset.badge", { minutes: record.random_offset_minutes })}</span>` : ""}
    `;
  }

  _renderRecipeLifecycleButtons(collection, record, { skippable = false } = {}) {
    const t = this.t || ((key) => key);
    const busy = this._recipeBusy(collection, record.id);
    const completed = (record.scheduler_status || record.status) === "completed";
    return html`
      ${completed ? html`<rubise-button outlined ?disabled=${busy} @click=${() => this._rearmRecipe(collection, record)}>${t("recipes.runOnce.rearm")}</rubise-button>` : ""}
      ${skippable && !completed && record.enabled !== false ? html`
        <rubise-button outlined ?disabled=${busy} @click=${() => this._toggleSkipNext(collection, record)}>
          ${record.skipped_occurrence ? t("recipes.skip.undo") : t("recipes.skip.skipNext")}
        </rubise-button>
      ` : ""}
    `;
  }

  _renderRepeatFields(f) {
    const t = this.t || ((key) => key);
    const once = f.repeat === "once";
    return html`
      <div>
        <div class="param-label">${t("recipes.repeat.label")}</div>
        <select class="ha-select"
          @change=${e => this._patchForm({ repeat: e.target.value, once_date: f.once_date || this._currentDateKey() })}>
          <option value="weekly" ?selected=${!once}>${t("recipes.repeat.weekly")}</option>
          <option value="once" ?selected=${once}>${t("recipes.repeat.once")}</option>
        </select>
        ${once ? html`
          <rubise-textfield label=${t("recipes.repeat.date")} type="date"
            .value=${f.once_date || ""}
            @input=${e => this._patchForm({ once_date: e.target.value })}></rubise-textfield>
          <div class="sub-note">${t("recipes.repeat.onceHelp")}</div>
        ` : ""}
      </div>
    `;
  }

  _repeatFormFrom(record) {
    const once = record?.recurrence?.type === "once";
    return { repeat: once ? "once" : "weekly", once_date: once ? record.recurrence.date : "" };
  }

  _recurrenceFromForm(f) {
    return f.repeat === "once" ? { type: "once", date: f.once_date } : { type: "weekly" };
  }

  _repeatValidationError(f) {
    const t = this.t || ((key) => key);
    if (f.repeat === "once") {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(f.once_date || "")) return t("recipes.repeat.dateRequired");
      return null;
    }
    if (!f.days?.length) return t("recipes.validation.daysRequired");
    return null;
  }

  _renderSwitchRow(label, help, checked, onChange) {
    return html`
      <div class="field-row">
        <div>
          <span class="field-label">${label}</span>
          ${help ? html`<div class="sub-note">${help}</div>` : ""}
        </div>
        <ha-switch .checked=${checked} @change=${onChange}></ha-switch>
      </div>
    `;
  }

  _renderNobodyHomeField(f) {
    const t = this.t || ((key) => key);
    return this._renderSwitchRow(
      t("recipes.nobodyHome.label"), t("recipes.nobodyHome.help"), f.require_nobody_home === true,
      e => this._patchForm({ require_nobody_home: this._switchCheckedFromEvent(e, f.require_nobody_home === true) }),
    );
  }

  _renderRunOnceField(f) {
    const t = this.t || ((key) => key);
    return this._renderSwitchRow(
      t("recipes.runOnce.label"), t("recipes.runOnce.help"), f.run_once === true,
      e => this._patchForm({ run_once: this._switchCheckedFromEvent(e, f.run_once === true) }),
    );
  }

  // ── Action list helpers ───────────────────────────────────────────

  _patchAction(idx, patch, listKey = "actions") {
    const actions = JSON.parse(JSON.stringify(this._form[listKey] ?? []));
    if (patch.ui_type && patch.ui_type !== (actions[idx]?.ui_type || (actions[idx]?.type === "event" ? "event" : "device"))) {
      actions[idx] = patch.ui_type === "event"
        ? { type: "event", ui_type: "event", event_type: patch.event_type || "", event_data: "{}" }
        : { ...newAction(), ui_type: patch.ui_type, type: "service" };
    } else {
      actions[idx] = { ...actions[idx], ...patch };
    }
    this._patchForm({ [listKey]: actions });
  }

  _patchActionParam(idx, key, value, listKey = "actions") {
    const actions = JSON.parse(JSON.stringify(this._form[listKey] ?? []));
    if (!actions[idx]) return;
    if (value === undefined) {
      delete (actions[idx].params ?? {})[key];
    } else {
      actions[idx].params = { ...(actions[idx].params ?? {}), [key]: value };
    }
    this._patchForm({ [listKey]: actions });
  }

  _removeAction(idx, listKey = "actions") {
    this._patchForm({ [listKey]: (this._form[listKey] ?? []).filter((_, i) => i !== idx) });
  }

  _addAction(listKey = "actions") {
    this._patchForm({ [listKey]: [...(this._form[listKey] ?? []), newAction()] });
  }

  // ── Test actions ──────────────────────────────────────────────────

  async _confirmLiveTest(payload) {
    const t = this.t || ((key) => key);
    const result = await this.hass.callApi("POST", "home_alarm/recipes/test", {
      ...payload,
      preview_only: true,
    });
    if (result?.ok !== true || result?.result !== "preview" || !result?.preview) {
      throw new Error(result?.error || result?.reason || "recipe_test_preview_unavailable");
    }
    const preview = result?.preview || {};
    const count = Number(preview.action_count || 0);
    return await rubiseConfirm(this, t("recipes.testLiveConfirm", {
      count,
      name: preview.name || t("recipes.testUnnamedRecipe"),
    }));
  }

  async _testActions(itemId, actions) {
    if (!actions?.length) return;
    const requestId = ++this._testRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._testResult = { id: itemId, status: "pending" };
    try {
      const storedActions = actions.map(actionToStorage);
      if (!await this._confirmLiveTest({ actions: storedActions })) {
        if (requestId === this._testRequestId) this._testResult = null;
        return;
      }
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      const result = await this.hass.callApi("POST", "home_alarm/recipes/test", {
        actions: storedActions,
        confirm_live: true,
      });
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      this._testResult = { id: itemId, status: this._recipeTestSucceeded(result) ? "ok" : "error", msg: result?.error ? this._recipeCodeLabel(result.error) : (result?.reason || null) };
    } catch (e) {
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      this._testResult = { id: itemId, status: "error", msg: e.message || "Error" };
    }
    const snap = this._testResult;
    setTimeout(() => { if (this._testResult === snap) this._testResult = null; }, 3500);
  }

  async _testSchedule(itemId, scheduleId, phase = "start", kind = "vacation") {
    if (!scheduleId) return;
    const requestId = ++this._testRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._testResult = { id: itemId, status: "pending" };
    try {
      const payload = { schedule_id: scheduleId, kind, phase };
      if (!await this._confirmLiveTest(payload)) {
        if (requestId === this._testRequestId) this._testResult = null;
        return;
      }
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      const result = await this.hass.callApi("POST", "home_alarm/recipes/test", {
        ...payload,
        confirm_live: true,
      });
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      this._testResult = { id: itemId, status: this._recipeTestSucceeded(result) ? "ok" : "error", msg: result?.error ? this._recipeCodeLabel(result.error) : (result?.reason || null) };
    } catch (e) {
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      this._testResult = { id: itemId, status: "error", msg: e.message || "Error" };
    }
    const snap = this._testResult;
    setTimeout(() => { if (this._testResult === snap) this._testResult = null; }, 3500);
  }

  // ── Validation ────────────────────────────────────────────────────

  _validateActions({ optional = false } = {}) {
    const actions = this._form.actions ?? [];
    return this._validateActionList(actions, { optional });
  }

  _validateActionList(actions, { optional = false } = {}) {
    const t = this.t || ((key) => key);
    if (!actions.length) return optional ? null : t("recipes.vacation.validation.actionRequired");
    for (const a of actions) {
      const uiType = a.ui_type || ((a.type || "service") === "event" ? "event" : "device");
      if (uiType === "event") {
        if (!a.event_type?.trim()) return t("devices.errors.eventTypeRequired");
        const jsonErr = this._jsonErrorForAction(a);
        if (jsonErr) return jsonErr;
      } else if (uiType === "ha_service") {
        if (!(a.service_name || a.service)?.trim()) return t("recipes.vacation.validation.actionRequired");
        const jsonErr = this._jsonErrorForAction(a);
        if (jsonErr) return jsonErr;
      } else {
        if (!a.entity_id?.trim()) return t("recipes.vacation.validation.actionRequired");
        // RUBISE only runs actions on registered devices, so saving this
        // would leave a siren that stays silent when the alarm sounds.
        const unregistered = this._unregisteredTarget(a);
        if (unregistered) {
          return t(this.hass?.states?.[unregistered]
            ? "recipes.results.action_target_not_registered"
            : "recipes.actions.entityNotFound");
        }
        if (uiType !== "scene_script" && !a.service?.trim()) return t("recipes.vacation.validation.actionRequired");
      }
    }
    return null;
  }

  /** The entity of a device or scene action that isn't an Alarm Action yet. */
  _unregisteredTarget(action) {
    const uiType = action?.ui_type || ((action?.type || "service") === "event" ? "event" : "device");
    if (uiType === "event" || uiType === "ha_service") return "";
    if (action.advanced_manual === true && action.risk_acknowledged === true) return "";
    const entityId = (action.entity_id || "").trim();
    if (!entityId) return "";
    const known = (this.config?.sensor_manager?.action_targets ?? [])
      .some(target => target?.type !== "event" && (target?.entity_id === entityId
        || (action.target_id && target?.id === action.target_id)));
    return known || this._registeredHere?.has(entityId) ? "" : entityId;
  }

  async _registerActionTarget(entityId) {
    if (this._registeringTarget) return;
    const t = this.t || ((key) => key);
    this._registeringTarget = entityId;
    this._error = null;
    const name = this.hass?.states?.[entityId]?.attributes?.friendly_name || entityId;
    const domain = inferDomain(entityId);
    // One ID per entity, so a retry after a lost answer adds no twin.
    this._newTargetIds ??= new Map();
    if (!this._newTargetIds.has(entityId)) {
      this._newTargetIds.set(entityId, `target_${globalThis.crypto?.randomUUID?.().replace(/-/g, "") || Math.random().toString(36).slice(2)}`);
    }
    try {
      await this.hass.callApi("POST", "home_alarm/device_capabilities/register_target", {
        id: this._newTargetIds.get(entityId),
        entity_id: entityId,
        friendly_name: name,
        name,
        domain,
        category: domain,
        preferred_action: "turn_on",
        auto_added: false,
      });
      this._registeredHere = new Set([...(this._registeredHere ?? []), entityId]);
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (error) {
      this._error = error?.body?.message || error?.body?.error || error?.message || t("errors.saveFailed");
    } finally {
      this._registeringTarget = "";
    }
  }

  _renderUnregisteredTarget(action) {
    const t = this.t || ((key) => key);
    const entityId = this._unregisteredTarget(action);
    if (!entityId || !this.hass?.states?.[entityId]) return "";
    return html`
      <ha-alert class="full" alert-type="warning">
        ${t("recipes.results.action_target_not_registered")}
        <div>
          <rubise-button outlined ?disabled=${Boolean(this._registeringTarget)} @click=${() => this._registerActionTarget(entityId)}>
            ${t("devices.actions.registerAsTarget")}
          </rubise-button>
        </div>
      </ha-alert>
    `;
  }

  // ── Smart Arm Triggers ───────────────────────────────────────────

  _smartArmConfig() {
    return this.config?.sensor_manager?.recipes?.smart_arm_triggers || {
      enabled: true,
      rules: [],
      runtime: { pending: null, recent_evaluations: [] },
      templates: [],
      source_options: { managed: [], rf_bridge: [], binary_sensors: [] },
    };
  }

  _smartArmRules() {
    return this._smartArmConfig().rules || [];
  }

  _smartArmTemplates() {
    const backendTemplates = this._smartArmConfig().templates || [];
    if (backendTemplates.length) return backendTemplates;
    return SMART_ARM_TEMPLATE_IDS.map(id => ({ id, defaults: {} }));
  }

  _smartArmTemplateLabel(id) {
    const t = this.t || ((key) => key);
    return t(`recipes.smartArm.templates.${id}.title`);
  }

  _smartArmTemplateDescription(id) {
    const t = this.t || ((key) => key);
    return t(`recipes.smartArm.templates.${id}.description`);
  }

  _smartArmActionLabel(action) {
    const t = this.t || ((key) => key);
    const option = SMART_ARM_ACTIONS.find(item => item.value === action);
    return option ? t(option.labelKey) : action || "?";
  }

  _smartArmTriggerLabel(type) {
    const t = this.t || ((key) => key);
    const option = SMART_ARM_TRIGGERS.find(item => item.value === type);
    return option ? t(option.labelKey) : type || "?";
  }

  _smartArmBlockReasonLabel(reason) {
    const t = this.t || ((key) => key);
    if (!reason) return t("recipes.smartArm.blockReasons.none");
    const key = `recipes.smartArm.blockReasons.${reason}`;
    const label = t(key);
    return label === key ? String(reason).replace(/_/g, " ") : label;
  }

  _smartArmSourceKindLabel(kind) {
    const t = this.t || ((key) => key);
    const key = `recipes.smartArm.sources.${kind || "sensor"}`;
    const label = t(key);
    return label === key ? String(kind || "sensor").replace(/_/g, " ") : label;
  }

  _smartArmSourceOptions() {
    const options = this._smartArmConfig().source_options || {};
    const managed = (options.managed || []).map(item => ({
      ...item,
      kind: "sensor",
      value: `sensor|${item.id || item.sensor_id || item.entity_id}`,
      label: item.name || item.sensor_name || item.id || item.entity_id,
    }));
    const rf = (options.rf_bridge || []).map(item => ({
      ...item,
      kind: "rf_bridge_sensor",
      value: `rf_bridge_sensor|${item.id || item.sensor_id || item.entity_id}`,
      label: item.name || item.sensor_name || item.id || item.entity_id,
    }));
    const binary = (options.binary_sensors || []).map(item => ({
      ...item,
      kind: "ha_binary_sensor",
      value: `ha_binary_sensor|${item.entity_id || item.id}`,
      label: item.name || item.friendly_name || item.entity_id || item.id,
    }));
    return { managed, rf, binary };
  }

  _smartArmSelectedSourceValue() {
    const f = this._form || {};
    return `${f.source_kind || "sensor"}|${f.source_kind === "ha_binary_sensor" ? (f.source_entity_id || f.source_id || "") : (f.source_id || f.source_entity_id || "")}`;
  }

  _patchSmartArmSource(value) {
    const [kind, id] = String(value || "").split("|", 2);
    const all = Object.values(this._smartArmSourceOptions()).flat();
    const selected = all.find(item => item.value === value);
    this._patchForm({
      source_kind: kind || "sensor",
      source_id: kind === "ha_binary_sensor" ? "" : (id || ""),
      source_entity_id: kind === "ha_binary_sensor" ? (id || "") : (selected?.entity_id || ""),
      source_name: selected?.label || id || "",
    });
  }

  _toggleSmartArmDay(day) {
    const current = this._form.schedule_days || [];
    const next = current.includes(day)
      ? current.filter(item => item !== day)
      : [...current, day];
    this._patchForm({ schedule_days: next });
  }

  _smartArmTemplateDefaults(templateId) {
    const template = this._smartArmTemplates().find(item => item.id === templateId) || {};
    return JSON.parse(JSON.stringify(template.defaults || {}));
  }

  _defaultSmartArmForm(templateId = "manual_sensor") {
    const defaults = this._smartArmTemplateDefaults(templateId);
    const trigger = defaults.trigger || {};
    const action = defaults.action || {};
    const schedule = defaults.schedule || {};
    const conditions = defaults.conditions || {};
    return {
      name: "",
      enabled: true,
      template: templateId,
      source_kind: "sensor",
      source_id: "",
      source_entity_id: "",
      source_name: "",
      trigger_type: trigger.type || "becomes_active",
      duration_seconds: trigger.duration_seconds ?? 0,
      window_seconds: trigger.window_seconds ?? 120,
      alarm_action: action.alarm_action || "arm_home",
      delay_seconds: action.delay_seconds ?? 10,
      pin_policy: action.pin_policy || "use_alarm_settings",
      allow_cancel: action.allow_cancel !== false,
      schedule_mode: schedule.mode || "always",
      schedule_start: schedule.start || "22:00",
      schedule_end: schedule.end || "06:00",
      schedule_days: schedule.days || [...DAY_IDS],
      only_when_alarm_states: conditions.only_when_alarm_states || ["disarmed"],
      block_when_alarm_triggered: conditions.block_when_alarm_triggered !== false,
      block_when_pending: conditions.block_when_pending !== false,
      block_when_sos_active: conditions.block_when_sos_active !== false,
      once_per_schedule_window: conditions.once_per_schedule_window === true,
      cooldown_seconds: conditions.cooldown_seconds ?? 600,
      manual_disarm_block_seconds: conditions.manual_disarm_block_seconds ?? 600,
      require_nobody_home: false,
      run_once: false,
    };
  }

  _openAddSmartArm(templateId = "manual_sensor") {
    this._dialog = { mode: "smart_arm_add" };
    this._form = this._defaultSmartArmForm(templateId);
    this._error = null;
    this._saving = false;
  }

  _openEditSmartArm(rule) {
    this._dialog = { mode: "smart_arm_edit", id: rule.id };
    const source = rule.source || {};
    const trigger = rule.trigger || {};
    const action = rule.action || {};
    const schedule = rule.schedule || {};
    const conditions = rule.conditions || {};
    this._form = {
      name: rule.name || "",
      enabled: rule.enabled !== false,
      template: rule.template || "custom",
      source_kind: source.kind || "sensor",
      source_id: source.id || "",
      source_entity_id: source.entity_id || "",
      source_name: source.name || "",
      trigger_type: trigger.type || "becomes_active",
      duration_seconds: trigger.duration_seconds ?? 0,
      window_seconds: trigger.window_seconds ?? 120,
      alarm_action: action.alarm_action || "arm_home",
      delay_seconds: action.delay_seconds ?? 0,
      pin_policy: action.pin_policy || "use_alarm_settings",
      allow_cancel: action.allow_cancel !== false,
      schedule_mode: schedule.mode || "always",
      schedule_start: schedule.start || "22:00",
      schedule_end: schedule.end || "06:00",
      schedule_days: schedule.days || [...DAY_IDS],
      only_when_alarm_states: conditions.only_when_alarm_states || ["disarmed"],
      block_when_alarm_triggered: conditions.block_when_alarm_triggered !== false,
      block_when_pending: conditions.block_when_pending !== false,
      block_when_sos_active: conditions.block_when_sos_active !== false,
      once_per_schedule_window: conditions.once_per_schedule_window === true,
      cooldown_seconds: conditions.cooldown_seconds ?? 600,
      manual_disarm_block_seconds: conditions.manual_disarm_block_seconds ?? 600,
      require_nobody_home: conditions.require_nobody_home === true,
      run_once: rule.run_once === true,
      revision: rule.revision,
    };
    this._error = null;
    this._saving = false;
  }

  _smartArmRecordFromForm() {
    const f = this._form;
    return {
      id: this._dialog?.id ?? uuid(),
      name: (f.name || "").trim(),
      enabled: f.enabled !== false,
      run_once: f.run_once === true,
      ...(f.revision != null ? { revision: f.revision } : {}),
      template: f.template || "custom",
      source: {
        kind: f.source_kind || "sensor",
        id: f.source_kind === "ha_binary_sensor" ? "" : (f.source_id || ""),
        entity_id: f.source_entity_id || "",
        name: f.source_name || "",
      },
      trigger: {
        type: f.trigger_type || "becomes_active",
        duration_seconds: Number(f.duration_seconds || 0),
        window_seconds: Number(f.window_seconds || 120),
      },
      action: {
        alarm_action: f.alarm_action || "arm_home",
        pin_policy: f.pin_policy || "use_alarm_settings",
        delay_seconds: Number(f.delay_seconds || 0),
        allow_cancel: f.allow_cancel !== false,
      },
      schedule: {
        mode: f.schedule_mode || "always",
        start: f.schedule_start || "22:00",
        end: f.schedule_end || "06:00",
        days: f.schedule_days || [...DAY_IDS],
        timezone: "",
      },
      conditions: {
        only_when_alarm_states: f.only_when_alarm_states || ["disarmed"],
        block_when_alarm_triggered: f.block_when_alarm_triggered !== false,
        block_when_pending: f.block_when_pending !== false,
        block_when_sos_active: f.block_when_sos_active !== false,
        required_clear_zones: [],
        required_clear_sensors: [],
        required_active_entities: [],
        required_inactive_entities: [],
        no_motion_sensors: [],
        no_motion_for_seconds: 0,
        presence_entities_home: [],
        presence_entities_away: [],
        once_per_schedule_window: f.once_per_schedule_window === true,
        cooldown_seconds: Number(f.cooldown_seconds || 0),
        manual_disarm_block_seconds: Number(f.manual_disarm_block_seconds ?? 600),
        ...(f.require_nobody_home === true ? { require_nobody_home: true } : {}),
      },
    };
  }

  _saveErrorMessage(error, fallback = "save_failed") {
    const candidate = error?.body?.error ?? error?.error ?? error?.message ?? error;
    if (typeof candidate === "string" && candidate.trim()) return this._recipeCodeLabel(candidate.trim());
    if (candidate && typeof candidate === "object") {
      for (const key of ["message", "reason", "code"]) {
        if (typeof candidate[key] === "string" && candidate[key].trim()) return candidate[key];
      }
    }
    return fallback;
  }

  _recipeMutation(collection, action, options = {}) {
    const record = options.record;
    const id = String(options.id || record?.id || "");
    const current = (this.config?.sensor_manager?.recipes?.[collection] || [])
      .find(item => String(item?.id || item?.schedule_id || "") === id);
    const data = {
      collection,
      action,
      id,
      ...(record ? { record } : {}),
      ...(current?.revision != null ? { expected_revision: current.revision } : {}),
      ...(options.values || {}),
    };
    const pendingKey = `${collection}:${id}`;
    this._pendingRecipeIds = new Set([...this._pendingRecipeIds, pendingKey]);
    const finishPending = callback => value => {
      const next = new Set(this._pendingRecipeIds);
      next.delete(pendingKey);
      this._pendingRecipeIds = next;
      callback?.(value);
    };
    // Runtime fields (next run, scheduler status) are computed by the backend,
    // so refresh them once the mutation is stored.
    const refreshRuntime = () => this.dispatchEvent(new CustomEvent("reload-config", {
      bubbles: true, composed: true, detail: { reason: "recipes_runtime_refresh" },
    }));
    this._dispatch("recipes_mutation", data, {
      immediate: true,
      onSuccess: finishPending(value => { options.onSuccess?.(value); refreshRuntime(); }),
      onError: finishPending(options.onError),
      onDiscard: finishPending(options.onDiscard),
    });
  }

  _recipeBusy(collection, id) {
    return this._pendingRecipeIds.has(`${collection}:${id}`);
  }

  _saveRecipeRecord(collection, record, { values, onSaved } = {}) {
    this._error = null;
    // Keep the minted id on live dialog + reopen so a second Save upserts instead of duplicating.
    this._dialog = { ...this._dialog, id: record.id };
    this._saving = true;
    const draft = { dialog: { ...this._dialog, id: record.id }, form: this._form ? JSON.parse(JSON.stringify(this._form)) : {}, error: this._error };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? JSON.parse(JSON.stringify(remembered.form)) : this._form;
        this._saving = false;
        this._error = this._saveErrorMessage(error);
      },
      dispatch: ({ onError, onDiscard }) => {
        this._recipeMutation(collection, "upsert", {
          record,
          values,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; onSaved?.(); },
        });
      },
    });
  }

  _setRecipeEnabled(collection, record) {
    this._recipeMutation(collection, "set_enabled", {
      id: record.id,
      values: { enabled: record.enabled === false },
      onError: error => { this._error = this._saveErrorMessage(error); },
    });
  }

  async _deleteRecipeRecord(collection, record) {
    const t = this.t || (key => key);
    if (!(await rubiseConfirm(this, t("recipes.confirmDelete", { name: this._scheduleName(record) || record.label || record.id }), { danger: true }))) return;
    this._recipeMutation(collection, "delete", {
      id: record.id,
      onError: error => { this._error = this._saveErrorMessage(error); },
    });
  }

  _duplicateRecipeRecord(collection, source) {
    const t = this.t || (key => key);
    const record = JSON.parse(JSON.stringify(source || {}));
    record.id = uuid();
    record.enabled = false;
    if (Object.prototype.hasOwnProperty.call(record, "label")) {
      record.label = `${record.label || record.id} (${t("common.duplicate")})`;
    } else {
      record.name = `${record.name || record.id} (${t("common.duplicate")})`;
    }
    for (const key of [
      "revision", "operational_state", "dependency_issues", "dependency_suspension",
      "validation_errors", "authorization", "authorization_status", "next_run_at",
      "next_start_at", "next_end_at", "last_run_at", "last_result", "scheduler_status",
      "completed_at", "skip_next", "skipped_occurrence", "status",
    ]) delete record[key];
    this._recipeMutation(collection, "upsert", {
      record,
      onError: error => { this._error = this._saveErrorMessage(error); },
    });
  }

  _saveSmartArm() {
    const t = this.t || ((key) => key);
    if (this._saving) return;
    const f = this._form;
    if (!f.name?.trim()) { this._error = t("recipes.validation.nameRequired"); return; }
    if (!f.source_id && !f.source_entity_id) { this._error = t("recipes.smartArm.validation.sourceRequired"); return; }
    if (!f.schedule_days?.length) { this._error = t("recipes.validation.daysRequired"); return; }
    const record = this._smartArmRecordFromForm();
    const config = JSON.parse(JSON.stringify(this._smartArmConfig()));
    const rules = config.rules || [];
    const idx = rules.findIndex(rule => rule.id === record.id);
    if (idx >= 0) rules[idx] = { ...rules[idx], ...record };
    else rules.push(record);
    this._error = null;
    this._dialog = { ...this._dialog, id: record.id };
    this._saving = true;
    const draft = { dialog: { ...this._dialog, id: record.id }, form: this._form ? JSON.parse(JSON.stringify(this._form)) : {}, error: this._error };
    const payload = {
      enabled: config.enabled !== false,
      rules,
      runtime: config.runtime || { pending: null },
      location_aware_arming: config.location_aware_arming || { enabled: false, profiles: [] },
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? JSON.parse(JSON.stringify(remembered.form)) : this._form;
        this._saving = false;
        this._error = this._saveErrorMessage(error, t("errors.saveFailed"));
        this.requestUpdate();
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("recipes_smart_arm_triggers", payload, {
          atomicSection: true,
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _switchCheckedFromEvent(ev, fallback = false) {
    for (const source of [ev?.currentTarget, ev?.target]) {
      if (source && typeof source.checked === "boolean") return source.checked;
    }
    if (typeof ev?.detail?.checked === "boolean") return ev.detail.checked;
    return Boolean(fallback);
  }

  _toggleSmartArmGlobal(value) {
    const config = JSON.parse(JSON.stringify(this._smartArmConfig()));
    const current = config.enabled !== false;
    const enabled = typeof value === "boolean"
      ? value
      : this._switchCheckedFromEvent(value, !current);
    this._error = null;
    this._dispatch("recipes_smart_arm_triggers", {
      enabled,
      rules: config.rules || [],
      runtime: config.runtime || { pending: null },
      location_aware_arming: config.location_aware_arming || { enabled: false, profiles: [] },
    }, {
      atomicSection: true,
      flushNow: true,
      onError: (error) => {
        this._error = this._saveErrorMessage(error);
        this.requestUpdate();
      },
    });
  }

  _toggleSmartArmRule(rule) {
    const config = JSON.parse(JSON.stringify(this._smartArmConfig()));
    const rules = config.rules || [];
    const idx = rules.findIndex(item => item.id === rule.id);
    if (idx >= 0) rules[idx].enabled = rules[idx].enabled === false;
    this._error = null;
    this._dispatch("recipes_smart_arm_triggers", {
      enabled: config.enabled !== false,
      rules,
      runtime: config.runtime || { pending: null },
      location_aware_arming: config.location_aware_arming || { enabled: false, profiles: [] },
    }, {
      atomicSection: true,
      flushNow: true,
      onError: (error) => {
        this._error = this._saveErrorMessage(error);
        this.requestUpdate();
      },
    });
  }

  async _deleteSmartArmRule(rule) {
    if (!(await rubiseConfirm(this, (this.t || ((key) => key))("common.deleteConfirm", { name: rule.name || rule.id }), { danger: true }))) return;
    const config = JSON.parse(JSON.stringify(this._smartArmConfig()));
    this._error = null;
    this._dispatch("recipes_smart_arm_triggers", {
      enabled: config.enabled !== false,
      rules: (config.rules || []).filter(item => item.id !== rule.id),
      // A save without a rule keeps it (stale pages must not drop rules
      // created elsewhere), so deletion is explicit.
      deleted_rule_ids: [rule.id],
      runtime: config.runtime || { pending: null },
      location_aware_arming: config.location_aware_arming || { enabled: false, profiles: [] },
    }, {
      atomicSection: true,
      flushNow: true,
      onError: (error) => {
        this._error = this._saveErrorMessage(error);
        this.requestUpdate();
      },
    });
  }

  async _testSmartArmRule(rule) {
    const t = this.t || ((key) => key);
    const requestId = ++this._testRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._testResult = { id: rule.id, status: "pending" };
    try {
      const result = await this.hass.callApi("POST", `home_alarm/smart_arm_triggers/${rule.id}/test`, {});
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      const reason = result?.reason || result?.error;
      const msg = result?.would_run
        ? `${t("recipes.smartArm.testWouldRun")} · ${this._smartArmActionLabel(result.action)}`
        : `${t("recipes.smartArm.testWouldNotRun")} · ${this._smartArmBlockReasonLabel(reason)}`;
      this._testResult = { id: rule.id, status: result?.would_run ? "ok" : "error", msg, dryRun: true };
    } catch (e) {
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      this._testResult = { id: rule.id, status: "error", msg: e.message || "Error", dryRun: true };
    }
  }

  async _cancelSmartArmPending() {
    try {
      await this.hass.callApi("POST", "home_alarm/smart_arm_triggers/pending/cancel", {});
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (e) {
      this._error = e.message || "Error";
    }
  }

  _locationAwareConfig() {
    return this._smartArmConfig().location_aware_arming || {
      enabled: false,
      profiles: [],
      runtime: { runtime: {} },
      presence_entities: [],
    };
  }

  _locationAwareProfiles() {
    return this._locationAwareConfig().profiles || [];
  }

  async _toggleLocationAwareEnabled(ev) {
    const t = this.t || ((key) => key);
    const config = this._smartArmConfig();
    const location = JSON.parse(JSON.stringify(config.location_aware_arming || { enabled: false, profiles: [] }));
    const current = location.enabled === true;
    location.enabled = this._switchCheckedFromEvent(ev, !current);
    if (location.enabled && (location.profiles || []).some(profile => this._locationProfileNeedsNotificationTarget(profile))) {
      this._error = t("recipes.locationAware.validation.notificationTargetRequired");
      this.requestUpdate();
      return;
    }
    this._error = null;
    this._dispatch("recipes_smart_arm_triggers", {
      enabled: config.enabled !== false,
      rules: config.rules || [],
      runtime: config.runtime || { pending: null },
      location_aware_arming: location,
    }, {
      reload: false,
      atomicSection: true,
      flushNow: true,
      onError: (error) => {
        this._error = this._saveErrorMessage(error);
        this.requestUpdate();
      },
    });
  }

  _presenceOptions() {
    const options = this._locationAwareConfig().presence_entities || [];
    if (options.length) return options;
    const states = this.hass?.states || {};
    return Object.keys(states)
      .filter(entityId => entityId.startsWith("person.") || entityId.startsWith("device_tracker."))
      .map(entityId => ({
        entity_id: entityId,
        name: states[entityId]?.attributes?.friendly_name || entityId,
        domain: entityId.split(".")[0],
        state: states[entityId]?.state || "",
      }));
  }

  _presenceLabel(entityId) {
    const option = this._presenceOptions().find(item => item.entity_id === entityId);
    return option ? `${option.name || option.entity_id} (${option.entity_id})` : entityId || "";
  }

  _locationReliabilityFor(profile) {
    return this._locationReadinessStatus(profile)?.reliability || profile?.reliability || {};
  }

  _locationRefreshCapabilityFor(profile) {
    return this._locationReliabilityFor(profile)?.refresh_capability || {};
  }

  _locationRefreshServiceYaml(profile) {
    const capability = this._locationRefreshCapabilityFor(profile);
    const service = String(capability.notify_service || "").replace(/^notify\./, "");
    const serviceName = service || "mobile_app_your_phone";
    return [
      `service: notify.${serviceName}`,
      "data:",
      "  message: request_location_update",
    ].join("\n");
  }

  _locationRefreshWatchedEntities(profile) {
    const reliability = this._locationReliabilityFor(profile);
    const capability = reliability.refresh_capability || {};
    const runtime = reliability.runtime || profile?.runtime?.reliability || {};
    const pending = runtime.pending_request || {};
    return [
      profile?.primary_entity,
      ...(profile?.entities || []),
      ...(capability.tracker_entity_ids || []),
      ...(capability.related_entities || []),
      ...(pending.related_entities || []),
    ].filter(Boolean).filter((value, index, array) => array.indexOf(value) === index);
  }

  _openLocationAwareGuide(profile = null) {
    this._dialog = { mode: "location_aware_setup", profile_id: profile?.id || null };
    this._locationGuideResult = null;
    this._locationSimulationResult = null;
    this._error = null;
  }

  async _openLocationMapDialog(profile = null, historicalSnapshot = null) {
    const t = this.t || ((key) => key);
    const requestId = ++this._locationMapRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._error = null;
    try {
      const module = await import("./location_map_dialog.js?v=11");
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._locationMapRequestId) return;
      const dialog = await module.openLocationMapDialog({
        hass: this.hass,
        profiles: this._locationAwareProfiles(),
        location: this._locationAwareConfig(),
        selectedProfileId: profile?.id || "",
        historicalSnapshot,
        t,
        openZoneSettings: () => this._openHaPath("/config/zone"),
        runReadinessTest: async (profileId) => this._runLocationReadinessTestById(profileId),
        simulateDeparture: async (profileId) => this._simulateLocationDepartureById(profileId),
        requestLocationRefresh: async (profileId) => this._requestLocationRefreshById(profileId),
        runReliabilityTest: async (profileId) => this._runLocationReliabilityTestById(profileId),
      });
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._locationMapRequestId) {
        dialog?.close?.();
        return;
      }
      this._locationMapDialogEl = dialog;
      dialog.addEventListener("location-map-closed", () => {
        if (this._locationMapDialogEl === dialog) this._locationMapDialogEl = null;
      }, { once: true });
    } catch (error) {
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._locationMapRequestId) return;
      console.warn("[HomeAlarm] Live location test unavailable", error);
      this._dialog = {
        mode: "location_map_unavailable",
        profile_id: profile?.id || null,
        error: error?.message || String(error || ""),
      };
    }
  }

  _locationReadinessFor(profile) {
    const location = this._locationAwareConfig();
    const list = location.readiness?.profiles || [];
    return list.find(item => item.profile_id === profile?.id) || null;
  }

  _locationReadinessStatus(profile) {
    const readiness = this._locationReadinessFor(profile);
    if (readiness) return readiness;
    if (profile?.validation_errors?.length) {
      return { status: "invalid_profile", reason: "invalid_profile", automation_blocking: profile.validation_errors };
    }
    if (profile?.runtime?.episode?.status === "pending") {
      return { status: "grace_active", reason: "grace_active", automation_blocking: [] };
    }
    if (profile?.enabled === false) {
      return { status: "paused", reason: "location_profile_disabled", automation_blocking: [] };
    }
    return { status: "waiting_for_departure", reason: "waiting_for_departure", automation_blocking: [] };
  }

  _locationStatusLabel(status) {
    const t = this.t || ((key) => key);
    return t(`recipes.locationAware.readiness.${status || "ready"}`);
  }

  _locationReasonDescription(reason) {
    const t = this.t || ((key) => key);
    const key = `recipes.locationAware.readinessDescriptions.${reason || "ready"}`;
    const value = t(key);
    return value === key ? this._smartArmBlockReasonLabel(reason) : value;
  }

  _locationBadgeClass(status) {
    if (["ready", "waiting_for_departure"].includes(status)) return "pill-ok";
    if (["grace_active", "paused", "suppressed", "already_armed"].includes(status)) return "pill-info";
    if (["blocked", "needs_home_zone", "needs_presence_entity", "entity_unavailable", "presence_stale", "invalid_profile"].includes(status)) return "pill-warn";
    return "pill-info";
  }

  _locationHomeZone() {
    const location = this._locationAwareConfig();
    const fromPayload = location.home_zone || location.readiness?.home_zone || {};
    const zone = this.hass?.states?.["zone.home"];
    const attrs = zone?.attributes || {};
    const lat = Number(attrs.latitude);
    const lon = Number(attrs.longitude);
    const radius = Number(attrs.radius ?? fromPayload.radius);
    return {
      ...fromPayload,
      name: attrs.friendly_name || attrs.name || fromPayload.name || "Home",
      radius: Number.isFinite(radius) ? radius : fromPayload.radius,
      available: Boolean(fromPayload.available || (zone && Number.isFinite(lat) && Number.isFinite(lon) && Number.isFinite(radius) && radius > 0)),
      latitude: Number.isFinite(lat) ? lat : null,
      longitude: Number.isFinite(lon) ? lon : null,
      has_center: Boolean(fromPayload.has_center || (Number.isFinite(lat) && Number.isFinite(lon))),
    };
  }

  _locationEntityPreviewRows(profile = null) {
    const ids = profile ? (profile.entities || []) : [...new Set(this._locationAwareProfiles().flatMap(item => item.entities || []))];
    return ids.map(entityId => {
      const state = this.hass?.states?.[entityId];
      const attrs = state?.attributes || {};
      const lat = Number(attrs.latitude);
      const lon = Number(attrs.longitude);
      const accuracy = Number(attrs.gps_accuracy ?? attrs.accuracy);
      const diagnostic = this._locationReadinessFor(profile)?.entities?.find(item => item.entity_id === entityId);
      return {
        entity_id: entityId,
        name: attrs.friendly_name || attrs.name || diagnostic?.name || entityId,
        state: state?.state || diagnostic?.state || "unknown",
        latitude: Number.isFinite(lat) ? lat : null,
        longitude: Number.isFinite(lon) ? lon : null,
        accuracy: Number.isFinite(accuracy) ? accuracy : null,
        coordinates_available: Number.isFinite(lat) && Number.isFinite(lon),
        updated_recently: diagnostic?.updated_recently,
        last_updated: diagnostic?.last_updated,
        age_seconds: diagnostic?.age_seconds,
      };
    });
  }

  _locationMarkerPosition(row, home, rows) {
    if (!row.coordinates_available || home.latitude === null || home.longitude === null) return null;
    const metersPerDegree = 111320;
    const cos = Math.cos((home.latitude * Math.PI) / 180) || 1;
    const dx = (row.longitude - home.longitude) * metersPerDegree * cos;
    const dy = (row.latitude - home.latitude) * metersPerDegree;
    const maxDistance = Math.max(
      Number(home.radius || 100) * 1.35,
      ...rows
        .filter(item => item.coordinates_available)
        .map(item => {
          const x = (item.longitude - home.longitude) * metersPerDegree * cos;
          const y = (item.latitude - home.latitude) * metersPerDegree;
          return Math.sqrt(x * x + y * y) * 1.15;
        }),
      50,
    );
    return {
      left: Math.max(6, Math.min(94, 50 + (dx / maxDistance) * 42)),
      top: Math.max(6, Math.min(94, 50 - (dy / maxDistance) * 42)),
    };
  }

  _openHaPath(path) {
    try {
      window.history.pushState(null, "", path);
      window.dispatchEvent(new Event("location-changed"));
    } catch (err) {
      window.location.href = path;
    }
  }

  async _runLocationReadinessTest(profile = null) {
    const profiles = this._locationAwareProfiles();
    const selected = profile || profiles.find(item => item.id === this._dialog?.profile_id) || profiles[0];
    if (!selected) return;
    const requestId = ++this._locationGuideRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._locationGuideResult = { pending: true };
    try {
      const result = await this.hass.callApi("POST", "home_alarm/location_aware_arming/test", { profile_id: selected.id });
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._locationGuideRequestId || this._dialog?.mode !== "location_aware_setup") return;
      this._locationGuideResult = result;
    } catch (e) {
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._locationGuideRequestId || this._dialog?.mode !== "location_aware_setup") return;
      this._locationGuideResult = { ok: false, error: e.message || "Error" };
    }
  }

  async _runLocationReadinessTestById(profileId = "") {
    const profiles = this._locationAwareProfiles();
    const selected = profiles.find(item => item.id === profileId) || profiles[0];
    if (!selected) return { ok: false, error: "no_profile" };
    try {
      return await this.hass.callApi("POST", "home_alarm/location_aware_arming/test", { profile_id: selected.id });
    } catch (e) {
      return { ok: false, error: e.message || "Error" };
    }
  }

  async _simulateLocationDeparture(profile = null) {
    const profiles = this._locationAwareProfiles();
    const selected = profile || profiles.find(item => item.id === this._dialog?.profile_id) || profiles[0];
    if (!selected) return;
    const requestId = ++this._locationSimulationRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._locationSimulationResult = { pending: true };
    try {
      const result = await this.hass.callApi("POST", "home_alarm/location_aware_arming/simulate_departure", { profile_id: selected.id });
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._locationSimulationRequestId || this._dialog?.mode !== "location_aware_setup") return;
      this._locationSimulationResult = result;
    } catch (e) {
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._locationSimulationRequestId || this._dialog?.mode !== "location_aware_setup") return;
      this._locationSimulationResult = { ok: false, error: e.message || "Error" };
    }
  }

  async _simulateLocationDepartureById(profileId = "") {
    const profiles = this._locationAwareProfiles();
    const selected = profiles.find(item => item.id === profileId) || profiles[0];
    if (!selected) return { ok: false, error: "no_profile" };
    try {
      return await this.hass.callApi("POST", "home_alarm/location_aware_arming/simulate_departure", { profile_id: selected.id });
    } catch (e) {
      return { ok: false, error: e.message || "Error" };
    }
  }

  async _requestLocationRefreshById(profileId = "") {
    const selected = this._locationAwareProfiles().find(profile => profile.id === profileId) || this._locationAwareProfiles()[0];
    if (!selected) return { ok: false, error: "profile_not_found", no_alarm_action_performed: true };
    try {
      return await this.hass.callApi("POST", "home_alarm/location_aware_arming/request_location_refresh", {
        profile_id: selected.id,
        reason: "manual_debug_refresh",
        wait: true,
        force: true,
        mode: "full_debug",
        bypass_cooldown: true,
        allow_sensor_update_fallback: true,
        allow_high_accuracy_pulse: true,
      });
    } catch (error) {
      return { ok: false, error: error?.message || String(error || "Error"), no_alarm_action_performed: true };
    }
  }

  async _runLocationReliabilityTestById(profileId = "") {
    const selected = this._locationAwareProfiles().find(profile => profile.id === profileId) || this._locationAwareProfiles()[0];
    if (!selected) return { ok: false, error: "profile_not_found", no_alarm_action_performed: true };
    try {
      return await this.hass.callApi("POST", "home_alarm/location_aware_arming/test_reliability", { profile_id: selected.id });
    } catch (error) {
      return { ok: false, error: error?.message || String(error || "Error"), no_alarm_action_performed: true };
    }
  }

  _locationPolicyLabel(policy) {
    const t = this.t || ((key) => key);
    const option = LOCATION_AWARE_POLICIES.find(item => item.value === policy);
    return option ? t(option.labelKey) : policy || "";
  }

  _locationBehaviorLabel(behavior) {
    const t = this.t || ((key) => key);
    const option = LOCATION_AWARE_BEHAVIORS.find(item => item.value === (behavior || "auto_arm"));
    return option ? t(option.labelKey) : behavior || "";
  }

  _notificationDeviceOptions() {
    const devices = this.config?.notifications?.devices || {};
    return Object.entries(devices)
      .filter(([, device]) => device && typeof device === "object" && device.lifecycle_state !== "excluded")
      .map(([id, device]) => ({
        id,
        name: device.name || device.display_name || id,
        enabled: device.enabled !== false,
        language: device.language || device.notification_language || "",
      }))
      .sort((a, b) => String(a.name).localeCompare(String(b.name)));
  }

  _notificationGroupOptions() {
    const notifications = this.config?.notifications || {};
    const groups = notifications.groups || {};
    const labels = notifications.group_labels || {};
    const devices = notifications.devices || {};
    return Object.entries(groups)
      .filter(([, members]) => Array.isArray(members))
      .map(([id, members]) => ({
        id,
        name: labels[id] || id,
        memberCount: members.length,
        enabledCount: members.filter(deviceId => devices?.[deviceId]?.enabled !== false).length,
      }))
      .sort((a, b) => String(a.name).localeCompare(String(b.name)));
  }

  _normalizeLocationNotificationTarget(target = {}, legacyDeviceId = "") {
    const normalized = { devices: [], groups: [] };
    const add = (kind, value) => {
      let text = String(value || "").trim();
      if (!text) return;
      if (text.startsWith("device:")) text = text.slice(7);
      if (text.startsWith("group:")) text = text.slice(6);
      const bucket = kind === "groups" ? normalized.groups : normalized.devices;
      if (text && !bucket.includes(text)) bucket.push(text);
    };
    const source = target && typeof target === "object" ? target : {};
    (Array.isArray(source.devices) ? source.devices : []).forEach(item => add("devices", item));
    (Array.isArray(source.groups) ? source.groups : []).forEach(item => add("groups", item));
    if (legacyDeviceId) add("devices", legacyDeviceId);
    return normalized;
  }

  _locationTargetHasSelection(target = {}) {
    return Boolean((target.devices || []).length || (target.groups || []).length);
  }

  _locationProfileNeedsNotificationTarget(profile = {}) {
    if (!profile || profile.enabled === false) return false;
    const behavior = profile.behavior || "auto_arm";
    if (!["auto_arm", "quick_arm_prompt"].includes(behavior)) return false;
    const target = this._normalizeLocationNotificationTarget(profile.notification_target, profile.quick_arm_device_id || "");
    return !this._locationTargetHasSelection(target);
  }

  _toggleLocationNotificationTarget(kind, id, checked) {
    const target = this._normalizeLocationNotificationTarget(this._form?.notification_target, this._form?.quick_arm_device_id);
    const key = kind === "groups" ? "groups" : "devices";
    const set = new Set(target[key] || []);
    if (checked) set.add(id);
    else set.delete(id);
    target[key] = [...set];
    this._patchForm({
      notification_target: target,
      quick_arm_device_id: target.devices[0] || "",
    });
  }

  _userOptions() {
    const users = this.config?.users || [];
    return (Array.isArray(users) ? users : [])
      .filter(user => user && typeof user === "object")
      .map(user => ({
        id: user.id || "",
        name: user.name || user.id || "",
        enabled: user.enabled !== false,
      }))
      .filter(user => user.id)
      .sort((a, b) => String(a.name).localeCompare(String(b.name)));
  }

  _conditionOperatorLabel(operator) {
    const t = this.t || ((key) => key);
    const option = LOCATION_AWARE_CONDITION_OPERATORS.find(item => item.value === operator);
    return option ? t(option.labelKey) : operator || "";
  }

  _defaultLocationAwareForm() {
    const options = this._presenceOptions();
    const firstPerson = options.find(item => item.entity_id?.startsWith("person."));
    const first = firstPerson || options[0] || {};
    return {
      name: "",
      enabled: true,
      trigger_policy: "specific_person",
      primary_entity: first.entity_id || "",
      entities: first.entity_id ? [first.entity_id] : [],
      behavior: "auto_arm",
      target_action: "arm_away",
      notification_target: { devices: [], groups: [] },
      quick_arm_device_id: "",
      assigned_user_id: "",
      quick_arm_authentication: "pin_required",
      no_pin_acknowledged: false,
      confirmation_route: LOCATION_CONFIRMATION_DEFAULT,
      confirmation_targets: [],
      blocked_result_route: "off",
      fallback_targets: [],
      grace_minutes: 5,
      grace_radius_enabled: false,
      grace_radius_distance: 0,
      grace_radius_unit: "m",
      manual_disarm_suppression: true,
      require_recent_update: true,
      require_confirmed_location: true,
      recent_update_hours: 24,
      location_reliability: this._defaultLocationReliabilityForm(),
      activity_history: this._defaultLocationActivityHistoryForm(),
      safety_acknowledged: false,
      conditions: [],
      owner_device_id: "",
      household_guard_exempt: false,
      household_guard_exempt_acknowledged: false,
      wifi_arming: this._defaultWifiArmingForm(),
    };
  }

  _defaultWifiArmingForm() {
    return { enabled: false, mode: "wifi_and_location", grace_minutes: 10, wifi_only_acknowledged: false };
  }

  _normalizeWifiArmingForm(value = {}) {
    const source = value && typeof value === "object" ? value : {};
    const mode = ["wifi_and_location", "wifi_or_location", "wifi_only"].includes(source.mode) ? source.mode : "wifi_and_location";
    return {
      enabled: source.enabled === true,
      mode,
      grace_minutes: Math.max(3, Math.min(60, Number(source.grace_minutes ?? 10) || 10)),
      wifi_only_acknowledged: source.wifi_only_acknowledged === true,
    };
  }

  _defaultLocationReliabilityForm() {
    return {
      stale_home_verification_enabled: false,
      maximum_home_update_age_seconds: 1800,
      minimum_refresh_interval_seconds: 3600,
      refresh_response_window_seconds: 60,
      late_refresh_response_window_seconds: 900,
      wifi_departure_hint_enabled: false,
      wifi_status_entity_id: "",
      notify_on_stale: false,
      notify_on_refresh_failure: false,
      notify_on_recovery: false,
    };
  }

  _normalizeLocationReliabilityForm(value = {}) {
    const source = value && typeof value === "object" ? value : {};
    const defaults = this._defaultLocationReliabilityForm();
    const clamp = (raw, fallback, min, max) => Math.max(min, Math.min(max, Number(raw ?? fallback) || fallback));
    return {
      stale_home_verification_enabled: source.stale_home_verification_enabled === true,
      maximum_home_update_age_seconds: clamp(source.maximum_home_update_age_seconds, defaults.maximum_home_update_age_seconds, 300, 86400),
      minimum_refresh_interval_seconds: clamp(source.minimum_refresh_interval_seconds, defaults.minimum_refresh_interval_seconds, 300, 86400),
      refresh_response_window_seconds: clamp(source.refresh_response_window_seconds, defaults.refresh_response_window_seconds, 30, 300),
      late_refresh_response_window_seconds: clamp(source.late_refresh_response_window_seconds, defaults.late_refresh_response_window_seconds, 300, 3600),
      wifi_departure_hint_enabled: source.wifi_departure_hint_enabled === true,
      wifi_status_entity_id: source.wifi_status_entity_id || "",
      notify_on_stale: source.notify_on_stale === true,
      notify_on_refresh_failure: source.notify_on_refresh_failure === true,
      notify_on_recovery: source.notify_on_recovery === true,
    };
  }

  _defaultLocationActivityHistoryForm() {
    return {
      record_detailed_updates: false,
      coordinate_policy: "global",
    };
  }

  _normalizeLocationActivityHistoryForm(value = {}) {
    const source = value && typeof value === "object" ? value : {};
    const policy = String(source.coordinate_policy || source.coordinate_snapshot_policy || "global").trim().toLowerCase();
    return {
      record_detailed_updates: source.record_detailed_updates === true,
      coordinate_policy: LOCATION_AWARE_COORDINATE_POLICIES.includes(policy) ? policy : "global",
    };
  }

  _patchLocationReliability(patch) {
    const current = this._normalizeLocationReliabilityForm(this._form?.location_reliability);
    this._patchForm({ location_reliability: { ...current, ...(patch || {}) } });
  }

  _patchLocationActivityHistory(patch) {
    const current = this._normalizeLocationActivityHistoryForm(this._form?.activity_history);
    this._patchForm({ activity_history: { ...current, ...(patch || {}) } });
  }

  _openAddLocationAware() {
    this._dialog = { mode: "location_aware_add" };
    this._form = this._defaultLocationAwareForm();
    this._error = null;
    this._saving = false;
  }

  _openEditLocationAware(profile) {
    this._dialog = { mode: "location_aware_edit", id: profile.id };
    this._form = {
      name: profile.name || "",
      enabled: profile.enabled !== false,
      trigger_policy: profile.trigger_policy || "specific_person",
      primary_entity: profile.primary_entity || (profile.entities || [])[0] || "",
      entities: [...(profile.entities || [])],
      behavior: profile.behavior || "auto_arm",
      target_action: profile.target_action || "arm_away",
      notification_target: this._normalizeLocationNotificationTarget(profile.notification_target, profile.quick_arm_device_id || ""),
      quick_arm_device_id: profile.quick_arm_device_id || "",
      assigned_user_id: profile.assigned_user_id || "",
      quick_arm_authentication: profile.quick_arm_authentication || "pin_required",
      no_pin_acknowledged: profile.no_pin_acknowledged === true,
      confirmation_route: profile.confirmation_route || LOCATION_CONFIRMATION_DEFAULT,
      confirmation_targets: [...(profile.confirmation_targets || [])],
      blocked_result_route: profile.blocked_result_route || "off",
      fallback_targets: [...(profile.fallback_targets || [])],
      grace_minutes: Number(profile.grace_minutes ?? 5),
      grace_radius_enabled: profile.grace_radius_enabled === true,
      grace_radius_distance: Number(profile.grace_radius_distance ?? 0),
      grace_radius_unit: profile.grace_radius_unit === "ft" ? "ft" : "m",
      manual_disarm_suppression: profile.manual_disarm_suppression !== false,
      require_recent_update: profile.require_recent_update !== false,
      require_confirmed_location: profile.require_confirmed_location !== false,
      recent_update_hours: Number(profile.recent_update_hours ?? 24),
      location_reliability: this._normalizeLocationReliabilityForm(profile.location_reliability),
      activity_history: this._normalizeLocationActivityHistoryForm(profile.activity_history),
      safety_acknowledged: profile.safety_acknowledged === true,
      conditions: JSON.parse(JSON.stringify(profile.conditions || [])),
      owner_device_id: profile.owner_device_id || "",
      owner_name: profile.owner?.name || "",
      household_guard_exempt: profile.household_guard_exempt === true,
      household_guard_exempt_acknowledged: profile.household_guard_exempt_acknowledged === true,
      wifi_arming: this._normalizeWifiArmingForm(profile.wifi_arming),
    };
    this._error = null;
    this._saving = false;
  }

  _toggleLocationEntity(entityId) {
    const current = this._form.entities || [];
    const next = current.includes(entityId)
      ? current.filter(item => item !== entityId)
      : [...current, entityId];
    const primary = next.includes(this._form.primary_entity) ? this._form.primary_entity : (next[0] || "");
    this._patchForm({ entities: next, primary_entity: primary });
  }

  _addLocationCondition() {
    const conditions = [...(this._form.conditions || [])];
    conditions.push({ id: uuid(), enabled: true, entity_id: "", operator: "state_equals", value: "" });
    this._patchForm({ conditions });
  }

  _patchLocationCondition(index, patch) {
    const conditions = [...(this._form.conditions || [])];
    conditions[index] = { ...conditions[index], ...patch };
    this._patchForm({ conditions });
  }

  _deleteLocationCondition(index) {
    const conditions = [...(this._form.conditions || [])];
    conditions.splice(index, 1);
    this._patchForm({ conditions });
  }

  _locationAwareRecordFromForm() {
    const f = this._form || {};
    const notificationTarget = this._normalizeLocationNotificationTarget(f.notification_target, f.quick_arm_device_id || "");
    return {
      id: this._dialog?.id ?? uuid(),
      name: (f.name || "").trim(),
      enabled: f.enabled !== false,
      trigger_policy: f.trigger_policy || "specific_person",
      primary_entity: f.primary_entity || (f.entities || [])[0] || "",
      entities: f.entities || [],
      behavior: f.behavior || "auto_arm",
      target_action: f.target_action || "arm_away",
      notification_target: notificationTarget,
      quick_arm_device_id: (notificationTarget.devices[0] || f.quick_arm_device_id || "").trim(),
      assigned_user_id: (f.assigned_user_id || "").trim(),
      quick_arm_authentication: f.quick_arm_authentication || "pin_required",
      no_pin_acknowledged: f.no_pin_acknowledged === true,
      confirmation_route: f.confirmation_route || LOCATION_CONFIRMATION_DEFAULT,
      confirmation_targets: f.confirmation_targets || [],
      blocked_result_route: f.blocked_result_route || "off",
      fallback_targets: f.fallback_targets || [],
      grace_minutes: Number(f.grace_minutes ?? 5),
      grace_radius_enabled: f.grace_radius_enabled === true,
      grace_radius_distance: Number(f.grace_radius_distance ?? 0),
      grace_radius_unit: f.grace_radius_unit === "ft" ? "ft" : "m",
      manual_disarm_suppression: f.manual_disarm_suppression !== false,
      require_recent_update: f.require_recent_update !== false,
      require_confirmed_location: f.require_confirmed_location !== false,
      recent_update_hours: Number(f.recent_update_hours ?? 24),
      location_reliability: this._normalizeLocationReliabilityForm(f.location_reliability),
      activity_history: this._normalizeLocationActivityHistoryForm(f.activity_history),
      safety_acknowledged: f.safety_acknowledged === true,
      conditions: JSON.parse(JSON.stringify(f.conditions || [])),
      notifications: { enabled: false },
      household_guard_exempt: f.household_guard_exempt === true,
      household_guard_exempt_acknowledged: f.household_guard_exempt === true && f.household_guard_exempt_acknowledged === true,
      // Wi-Fi evidence only comes from the rule's own phone.
      ...(f.owner_device_id ? { wifi_arming: this._normalizeWifiArmingForm(f.wifi_arming) } : {}),
    };
  }

  _saveLocationAware() {
    if (this._saving) return;
    const t = this.t || ((key) => key);
    const f = this._form || {};
    if (!f.name?.trim()) { this._error = t("recipes.validation.nameRequired"); return; }
    if (!f.entities?.length) { this._error = t("recipes.locationAware.validation.entityRequired"); return; }
    if (f.trigger_policy === "specific_person" && !f.primary_entity) {
      this._error = t("recipes.locationAware.validation.primaryRequired");
      return;
    }
    if (f.enabled !== false && f.safety_acknowledged !== true) {
      this._error = t("recipes.locationAware.validation.safetyAckRequired");
      return;
    }
    if (f.household_guard_exempt === true && f.household_guard_exempt_acknowledged !== true) {
      this._error = t("recipes.locationAware.departureSystem.exemptAckRequired");
      return;
    }
    const wifi = this._normalizeWifiArmingForm(f.wifi_arming);
    if (f.owner_device_id && wifi.enabled && wifi.mode === "wifi_only" && !wifi.wifi_only_acknowledged) {
      this._error = t("recipes.locationAware.departureSystem.wifiOnlyAckRequired");
      return;
    }
    const behavior = f.behavior || "auto_arm";
    const notificationTarget = this._normalizeLocationNotificationTarget(f.notification_target, f.quick_arm_device_id || "");
    if (f.enabled !== false && ["auto_arm", "quick_arm_prompt"].includes(behavior) && !this._locationTargetHasSelection(notificationTarget)) {
      this._error = t("recipes.locationAware.validation.notificationTargetRequired");
      return;
    }
    if (behavior === "quick_arm_prompt") {
      if (!this._locationTargetHasSelection(notificationTarget)) {
        this._error = t("recipes.locationAware.validation.quickArmDeviceRequired");
        return;
      }
      if ((f.quick_arm_authentication || "pin_required") === "no_pin") {
        if (!String(f.assigned_user_id || "").trim()) {
          this._error = t("recipes.locationAware.validation.quickArmUserRequired");
          return;
        }
        if (f.no_pin_acknowledged !== true) {
          this._error = t("recipes.locationAware.validation.quickArmNoPinAckRequired");
          return;
        }
      }
    }
    const config = JSON.parse(JSON.stringify(this._smartArmConfig()));
    const location = JSON.parse(JSON.stringify(config.location_aware_arming || { enabled: false, profiles: [] }));
    const record = this._locationAwareRecordFromForm();
    const profiles = location.profiles || [];
    const idx = profiles.findIndex(item => item.id === record.id);
    if (idx >= 0) profiles[idx] = { ...profiles[idx], ...record };
    else profiles.push(record);
    location.profiles = profiles;
    this._error = null;
    this._dialog = { ...this._dialog, id: record.id };
    this._saving = true;
    const draft = { dialog: { ...this._dialog, id: record.id }, form: this._form ? JSON.parse(JSON.stringify(this._form)) : {}, error: this._error };
    const payload = {
      enabled: config.enabled !== false,
      rules: config.rules || [],
      runtime: config.runtime || { pending: null },
      location_aware_arming: location,
    };
    submitDialogMutation({
      draft,
      close: () => { this._closeDialog(); },
      reopen: (remembered, error) => {
        this._dialog = remembered?.dialog ?? this._dialog;
        this._form = remembered?.form ? JSON.parse(JSON.stringify(remembered.form)) : this._form;
        this._saving = false;
        this._error = error?.body?.error || error?.message || t("errors.saveFailed");
        this.requestUpdate();
      },
      dispatch: ({ onError, onDiscard }) => {
        this._dispatch("recipes_smart_arm_triggers", payload, {
          atomicSection: true,
          flushNow: true,
          onError,
          onDiscard: () => { this._saving = false; },
          onSuccess: () => { this._saving = false; },
        });
      },
    });
  }

  _renderDepartureOwnerSummary(profile) {
    const t = this.t || ((key) => key);
    const owner = profile.owner;
    if (!profile.owner_device_id) return "";
    const reporting = owner?.reporting;
    const reportingText = !reporting || reporting.mode === "off"
      ? t("recipes.locationAware.departureSystem.reportingOff")
      : reporting.mode === "zone_only"
        ? t("recipes.locationAware.departureSystem.reportingZones")
        : `${reporting.background_execution === "system_managed" ? "≈ " : ""}${t("recipes.locationAware.departureSystem.reportingInterval", { minutes: reporting.interval_minutes || 5 })}`;
    const parts = [
      t("recipes.locationAware.departureSystem.createdOn", { name: owner?.name || t("recipes.locationAware.departureSystem.unknownPhone") }),
      reportingText,
      reporting ? t("recipes.locationAware.departureSystem.homeNetworks", { count: reporting.home_wifi_network_count || 0 }) : "",
      reporting?.departure_grace_meters > 0 ? t("recipes.locationAware.departureSystem.departureGrace", { meters: reporting.departure_grace_meters }) : "",
      profile.wifi_arming?.enabled ? t("recipes.locationAware.departureSystem.wifiArming") : "",
    ].filter(Boolean);
    return html`
      <div class="item-meta">
        ${parts.join(" · ")}
        ${profile.household_guard_exempt ? html`<span class="pill pill-warn">${t("recipes.locationAware.departureSystem.exempt")}</span>` : ""}
      </div>
    `;
  }

  _renderDepartureSystemFields(f) {
    const t = this.t || ((key) => key);
    const wifi = this._normalizeWifiArmingForm(f.wifi_arming);
    const patchWifi = (patch) => this._patchForm({ wifi_arming: { ...wifi, ...patch } });
    return html`
      <div class="field-row">
        <div>
          <span class="field-label">${t("recipes.locationAware.departureSystem.exemptLabel")}</span>
          <div class="sub-note">${t("recipes.locationAware.departureSystem.exemptHelp")}</div>
        </div>
        <ha-switch .checked=${f.household_guard_exempt === true}
          @change=${e => this._patchForm({ household_guard_exempt: e.target.checked, household_guard_exempt_acknowledged: false })}></ha-switch>
      </div>
      ${f.household_guard_exempt === true ? html`
        <label class="location-entity-option">
          <input type="checkbox" .checked=${f.household_guard_exempt_acknowledged === true}
            @change=${e => this._patchForm({ household_guard_exempt_acknowledged: e.target.checked })}>
          <span>${t("recipes.locationAware.departureSystem.exemptAck")}</span>
        </label>
      ` : ""}
      ${f.owner_device_id ? html`
        <div class="field-row">
          <div>
            <span class="field-label">${t("recipes.locationAware.departureSystem.wifiArming")}</span>
            <div class="sub-note">${t("recipes.locationAware.departureSystem.wifiArmingHelp", { name: f.owner_name || t("recipes.locationAware.departureSystem.unknownPhone") })}</div>
          </div>
          <ha-switch .checked=${wifi.enabled} @change=${e => patchWifi({ enabled: e.target.checked })}></ha-switch>
        </div>
        ${wifi.enabled ? html`
          <div class="dialog-grid">
            <select class="ha-select" @change=${e => patchWifi({ mode: e.target.value, wifi_only_acknowledged: false })}>
              ${["wifi_and_location", "wifi_or_location", "wifi_only"].map(mode => html`
                <option value=${mode} ?selected=${wifi.mode === mode}>${t(`recipes.locationAware.departureSystem.wifiModes.${mode}`)}</option>
              `)}
            </select>
            <rubise-textfield label=${t("recipes.locationAware.departureSystem.wifiGrace")} type="number" min="3" max="60"
              .value=${String(wifi.grace_minutes)}
              @input=${e => patchWifi({ grace_minutes: Math.max(3, Math.min(60, Number(e.target.value || 10))) })}></rubise-textfield>
          </div>
          ${wifi.mode === "wifi_only" ? html`
            <ha-alert alert-type="warning">${t("recipes.locationAware.departureSystem.wifiOnlyWarning")}</ha-alert>
            <label class="location-entity-option">
              <input type="checkbox" .checked=${wifi.wifi_only_acknowledged}
                @change=${e => patchWifi({ wifi_only_acknowledged: e.target.checked })}>
              <span>${t("recipes.locationAware.departureSystem.wifiOnlyAck")}</span>
            </label>
          ` : ""}
        ` : ""}
      ` : ""}
    `;
  }

  _renderHouseholdGuard(location) {
    const t = this.t || ((key) => key);
    const guard = {
      enabled: location.household_guard?.enabled !== false,
      unknown_policy: location.household_guard?.unknown_policy === "treat_as_home" ? "treat_as_home" : "ignore",
      extra_entities: [...(location.household_guard?.extra_entities || [])],
      peer_refresh: {
        enabled: location.household_guard?.peer_refresh?.enabled !== false,
        max_wait_seconds: Number(location.household_guard?.peer_refresh?.max_wait_seconds ?? 60),
        confirm_departing: location.household_guard?.peer_refresh?.confirm_departing !== false,
      },
    };
    const members = location.household?.members || [];
    const people = (location.presence_entities || []).filter(item => String(item.entity_id || "").startsWith("person."));
    const stateLabel = (kind) => {
      const key = `recipes.locationAware.departureSystem.state.${["home", "away", "absent"].includes(kind) ? kind : "unknown"}`;
      const label = t(key);
      return label === key && kind === "absent" ? "Absent" : label;
    };
    // Absent members are listed but do not count: a neutral pill, not "home".
    const statePill = (kind) => kind === "home" ? "pill-ok" : kind === "absent" ? "pill-neutral" : "pill-info";
    return html`
      <div class="location-status-card household-guard-card">
        <div>
          <div class="item-label">${t("recipes.locationAware.departureSystem.householdTitle")}</div>
          <div class="item-meta">${t("recipes.locationAware.departureSystem.householdHelp")}</div>
          ${members.length ? html`
            <div class="location-profile-state">
              ${members.map(member => html`<span class="pill ${statePill(member.state_kind)}">${member.name} · ${stateLabel(member.state_kind)}</span>`)}
            </div>
          ` : ""}
          ${guard.enabled ? html`
            <label class="location-entity-option">
              <input type="checkbox" .checked=${guard.unknown_policy === "treat_as_home"}
                @change=${e => this._saveHouseholdGuard({ ...guard, unknown_policy: e.target.checked ? "treat_as_home" : "ignore" })}>
              <span>${t("recipes.locationAware.departureSystem.unknownAsHome")}</span>
            </label>
            <div class="sub-note">${t("recipes.locationAware.departureSystem.unknownAsHomeWarning")}</div>
            <label class="location-entity-option">
              <input type="checkbox" .checked=${guard.peer_refresh.enabled}
                @change=${e => this._saveHouseholdGuard({ ...guard, peer_refresh: { ...guard.peer_refresh, enabled: e.target.checked } })}>
              <span>${t("recipes.locationAware.departureSystem.peerRefresh")}</span>
            </label>
            <div class="sub-note">${t("recipes.locationAware.departureSystem.peerRefreshHelp")}</div>
            ${people.length ? html`
              <div class="sub-note">${t("recipes.locationAware.departureSystem.extraPeople")}</div>
              <div class="location-profile-state">
                ${people.map(person => html`
                  <label class="location-entity-option">
                    <input type="checkbox" .checked=${guard.extra_entities.includes(person.entity_id)}
                      @change=${e => this._saveHouseholdGuard({
                        ...guard,
                        extra_entities: e.target.checked
                          ? [...guard.extra_entities, person.entity_id]
                          : guard.extra_entities.filter(item => item !== person.entity_id),
                      })}>
                    <span>${person.name || person.entity_id}</span>
                  </label>
                `)}
              </div>
            ` : ""}
          ` : html`<ha-alert alert-type="warning">${t("recipes.locationAware.departureSystem.householdOffWarning")}</ha-alert>`}
        </div>
        <ha-switch .checked=${guard.enabled} @change=${e => this._saveHouseholdGuard({ ...guard, enabled: e.target.checked })}></ha-switch>
      </div>
    `;
  }

  _saveHouseholdGuard(guard) {
    const config = JSON.parse(JSON.stringify(this._smartArmConfig()));
    const location = JSON.parse(JSON.stringify(config.location_aware_arming || { enabled: false, profiles: [] }));
    location.household_guard = guard;
    this._error = null;
    this._dispatch("recipes_smart_arm_triggers", {
      enabled: config.enabled !== false,
      rules: config.rules || [],
      runtime: config.runtime || { pending: null },
      location_aware_arming: location,
    }, {
      atomicSection: true,
      flushNow: true,
      onError: (error) => {
        this._error = this._saveErrorMessage(error);
        this.requestUpdate();
      },
    });
  }

  async _deleteLocationAware(profile) {
    if (!(await rubiseConfirm(this, (this.t || ((key) => key))("common.deleteConfirm", { name: profile.name || profile.id }), { danger: true }))) return;
    const config = JSON.parse(JSON.stringify(this._smartArmConfig()));
    const location = JSON.parse(JSON.stringify(config.location_aware_arming || { enabled: false, profiles: [] }));
    location.profiles = (location.profiles || []).filter(item => item.id !== profile.id);
    location.deleted_profile_ids = [profile.id];
    this._error = null;
    this._dispatch("recipes_smart_arm_triggers", {
      enabled: config.enabled !== false,
      rules: config.rules || [],
      runtime: config.runtime || { pending: null },
      location_aware_arming: location,
    }, {
      atomicSection: true,
      flushNow: true,
      onError: (error) => {
        this._error = this._saveErrorMessage(error);
        this.requestUpdate();
      },
    });
  }

  _toggleLocationAwareProfile(profile) {
    const config = JSON.parse(JSON.stringify(this._smartArmConfig()));
    const location = JSON.parse(JSON.stringify(config.location_aware_arming || { enabled: false, profiles: [] }));
    const profiles = location.profiles || [];
    const idx = profiles.findIndex(item => item.id === profile.id);
    if (idx >= 0) profiles[idx].enabled = profiles[idx].enabled === false;
    this._error = null;
    this._dispatch("recipes_smart_arm_triggers", {
      enabled: config.enabled !== false,
      rules: config.rules || [],
      runtime: config.runtime || { pending: null },
      location_aware_arming: location,
    }, {
      reload: false,
      atomicSection: true,
      flushNow: true,
      onError: (error) => {
        this._error = this._saveErrorMessage(error);
        this.requestUpdate();
      },
    });
  }

  async _testLocationAwareProfile(profile) {
    const t = this.t || ((key) => key);
    if (!await rubiseConfirm(this, t("recipes.testLiveConfirm", {
      name: profile.name || profile.id,
      count: 1,
    }))) {
      return;
    }
    const requestId = ++this._testRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._testResult = { id: profile.id, status: "pending" };
    try {
      const result = await this.hass.callApi(
        "POST",
        `home_alarm/location_aware_arming/${profile.id}/test_arm`,
        { confirm_live: true },
      );
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      const reason = result?.reason || result?.error || result?.alarm_result?.reason;
      const accepted = result?.accepted === true && result?.ok === true && result?.would_arm === true;
      const msg = result?.would_arm
        ? `${t("recipes.locationAware.testArmAccepted")} · ${this._smartArmActionLabel(result.target_action)}`
        : `${t("recipes.locationAware.testArmFailed")} · ${this._smartArmBlockReasonLabel(reason)}`;
      this._testResult = { id: profile.id, status: accepted ? "ok" : "warn", msg };
    } catch (e) {
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._testRequestId) return;
      this._testResult = { id: profile.id, status: "error", msg: e.message || "Error" };
    }
  }

  async _resetLocationAwareEpisode(profile) {
    try {
      await this.hass.callApi("POST", `home_alarm/location_aware_arming/${profile.id}/reset_episode`, {});
      this.dispatchEvent(new CustomEvent("reload-config", { bubbles: true, composed: true }));
    } catch (e) {
      this._error = e.message || "Error";
    }
  }

  _currentDateKey(date = new Date()) {
    return formatLocalDate(date, {
      language: this.language,
      timeZone: this.hass?.config?.time_zone,
      isoLike: true,
      fallback: "",
    });
  }

  _currentMonthKey(date = new Date()) {
    return this._currentDateKey(date).slice(0, 7);
  }

  _monthLabel(monthKey) {
    const [year, month] = String(monthKey || this._currentMonthKey()).split("-").map(Number);
    const date = new Date(Date.UTC(year || new Date().getUTCFullYear(), Math.max(0, (month || 1) - 1), 1, 12));
    try {
      return new Intl.DateTimeFormat(this.language || undefined, {
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(date);
    } catch (_err) {
      return monthKey || "";
    }
  }

  _dayLabel(dateKey) {
    const [year, month, day] = String(dateKey || "").split("-").map(Number);
    if (!year || !month || !day) return "";
    const date = new Date(Date.UTC(year, month - 1, day, 12));
    try {
      return new Intl.DateTimeFormat(this.language || undefined, {
        weekday: "short",
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      }).format(date);
    } catch (_err) {
      return dateKey;
    }
  }
  _phoneDepartureHistoryFiltersOrDefault() {
    return {
      ...PHONE_DEPARTURE_HISTORY_DEFAULT_FILTERS,
      ...(this._phoneDepartureHistoryFilters || {}),
    };
  }

  _phoneDepartureHistoryLabel(group, value) {
    const t = this.t || ((key) => key);
    const key = `recipes.locationAware.history.${group}.${value || "all"}`;
    const label = t(key);
    return label === key ? String(value || "").replaceAll("_", " ") : label;
  }

  _phoneDepartureHistoryEventLabel(record) {
    const t = this.t || ((key) => key);
    const eventType = record?.event_type || "";
    const key = `recipes.locationAware.history.events.${eventType}`;
    const translated = t(key, {
      profile: record?.profile_name || "",
      entity: record?.entity_name || record?.entity_id || "",
      reason: record?.reason || "",
    });
    return translated === key ? String(eventType || "").replaceAll("_", " ") : translated;
  }

  _phoneDepartureHistoryTime(value) {
    return this._formatInHaTimezone(value, {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }) || value || "";
  }

  _phoneDepartureHistoryQuery({ append = false, limit = 50, cursor = null } = {}) {
    const filters = this._phoneDepartureHistoryFiltersOrDefault();
    const params = new URLSearchParams();
    if (filters.date) {
      params.set("date", filters.date);
    } else {
      params.set("days", filters.days || "1");
    }
    params.set("limit", String(limit || 50));
    for (const key of ["profile_id", "entity_id", "category", "outcome", "detail_level", "coordinates"]) {
      if (filters[key]) params.set(key, filters[key]);
    }
    if (cursor !== null && cursor !== undefined && cursor !== "") {
      params.set("cursor", String(cursor));
    } else if (append && this._phoneDepartureHistory?.next_cursor) {
      params.set("cursor", this._phoneDepartureHistory.next_cursor);
    }
    return params.toString();
  }

  async _loadPhoneDepartureHistory({ append = false } = {}) {
    const requestId = ++this._phoneHistoryRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._phoneDepartureHistoryLoading = true;
    this._phoneDepartureHistoryError = null;
    this.requestUpdate();
    try {
      const payload = await this.hass.callApi("GET", `home_alarm/phone_departure_history?${this._phoneDepartureHistoryQuery({ append })}`);
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._phoneHistoryRequestId) return;
      if (append && this._phoneDepartureHistory?.records) {
        payload.records = [...this._phoneDepartureHistory.records, ...(payload.records || [])];
      }
      this._phoneDepartureHistory = payload;
    } catch (e) {
      if (this._viewRequestIsCurrent(generation, connection) && requestId === this._phoneHistoryRequestId) {
        this._phoneDepartureHistoryError = e?.message || "Error";
      }
    } finally {
      if (requestId === this._phoneHistoryRequestId) {
        this._phoneDepartureHistoryLoading = false;
        this.requestUpdate();
      }
    }
  }

  _phoneDepartureHistoryCalendarQuery() {
    const filters = this._phoneDepartureHistoryFiltersOrDefault();
    const params = new URLSearchParams();
    params.set("month", this._phoneDepartureHistoryMonth || this._currentMonthKey());
    for (const key of ["profile_id", "entity_id", "category", "outcome", "detail_level", "coordinates"]) {
      if (filters[key]) params.set(key, filters[key]);
    }
    return params.toString();
  }

  async _loadPhoneDepartureHistoryCalendar() {
    const requestId = ++this._phoneCalendarRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    this._phoneDepartureHistoryCalendarLoading = true;
    this._phoneDepartureHistoryCalendarError = null;
    this.requestUpdate();
    try {
      const result = await this.hass.callApi(
        "GET",
        `home_alarm/phone_departure_history/calendar?${this._phoneDepartureHistoryCalendarQuery()}`,
      );
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._phoneCalendarRequestId) return;
      this._phoneDepartureHistoryCalendar = result;
    } catch (e) {
      if (this._viewRequestIsCurrent(generation, connection) && requestId === this._phoneCalendarRequestId) {
        this._phoneDepartureHistoryCalendarError = e?.message || "Error";
      }
    } finally {
      if (requestId === this._phoneCalendarRequestId) {
        this._phoneDepartureHistoryCalendarLoading = false;
        this.requestUpdate();
      }
    }
  }

  _setPhoneDepartureHistoryFilter(key, value) {
    const next = {
      ...this._phoneDepartureHistoryFiltersOrDefault(),
      [key]: value,
    };
    if (key === "days") next.date = "";
    if (key === "date") next.days = "";
    this._phoneDepartureHistoryFilters = next;
    if (["profile_id", "entity_id", "category", "outcome", "detail_level", "coordinates"].includes(key)) {
      this._loadPhoneDepartureHistoryCalendar();
    }
    this._loadPhoneDepartureHistory();
  }

  _resetPhoneDepartureHistoryFilters() {
    this._phoneDepartureHistoryFilters = {
      ...PHONE_DEPARTURE_HISTORY_DEFAULT_FILTERS,
      date: this._currentDateKey(),
      days: "",
    };
    this._phoneDepartureHistoryDetail = null;
    this._loadPhoneDepartureHistoryCalendar();
    this._loadPhoneDepartureHistory();
  }

  _selectPhoneDepartureHistoryDate(dateKey) {
    this._phoneDepartureHistoryFilters = {
      ...this._phoneDepartureHistoryFiltersOrDefault(),
      date: dateKey,
      days: "",
    };
    const month = String(dateKey || "").slice(0, 7);
    if (month && month !== this._phoneDepartureHistoryMonth) {
      this._phoneDepartureHistoryMonth = month;
      this._loadPhoneDepartureHistoryCalendar();
    }
    this._phoneDepartureHistoryDetail = null;
    this._loadPhoneDepartureHistory();
  }

  _shiftPhoneDepartureHistoryMonth(delta) {
    const [year, month] = String(this._phoneDepartureHistoryMonth || this._currentMonthKey()).split("-").map(Number);
    const date = new Date(year || new Date().getFullYear(), Math.max(0, (month || 1) - 1) + Number(delta || 0), 1, 12, 0, 0);
    this._phoneDepartureHistoryMonth = this._currentMonthKey(date);
    this._phoneDepartureHistoryDetail = null;
    this._loadPhoneDepartureHistoryCalendar();
  }

  _openPhoneDepartureHistory(profile = null) {
    const today = this._currentDateKey();
    this._phoneDepartureHistoryMonth = today.slice(0, 7);
    this._phoneDepartureHistoryFilters = {
      ...PHONE_DEPARTURE_HISTORY_DEFAULT_FILTERS,
      days: "",
      date: today,
      profile_id: profile?.id || "",
    };
    this._phoneDepartureHistoryDetail = null;
    this._dialog = { mode: "phone_departure_history" };
    this._loadPhoneDepartureHistoryCalendar();
    this._loadPhoneDepartureHistory();
  }

  async _updatePhoneDepartureHistorySettings(patch) {
    if (this._phoneHistoryMutationBusy) return;
    const t = this.t || ((key) => key);
    const nextRetention = Number(patch?.retention_days);
    const nextPolicy = String(patch?.coordinate_policy || "").trim().toLowerCase();
    const body = { ...(patch || {}) };
    if (nextRetention > 30) {
      if (!await rubiseConfirm(this, t("recipes.locationAware.history.longRetentionConfirm"))) return;
      body.allow_long_retention = true;
    }
    if (nextPolicy === "exact" && this._phoneDepartureHistory?.coordinate_policy !== "exact") {
      if (!await rubiseConfirm(this, t("recipes.locationAware.history.exactCoordinatesConfirm"))) return;
      body.allow_exact_coordinates = true;
    }
    this._phoneHistoryMutationBusy = true;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/phone_departure_history/settings", body);
      if (result?.ok !== true) throw new Error(result?.error || "phone_departure_history_settings_failed");
      await Promise.all([
        this._loadPhoneDepartureHistoryCalendar(),
        this._loadPhoneDepartureHistory(),
      ]);
    } catch (e) {
      this._phoneDepartureHistoryError = e?.message || "Error";
      this.requestUpdate();
    } finally {
      this._phoneHistoryMutationBusy = false;
    }
  }

  async _clearPhoneDepartureHistory() {
    if (this._phoneHistoryMutationBusy) return;
    const t = this.t || ((key) => key);
    if (!await rubiseConfirm(this, t("recipes.locationAware.history.clearConfirm"))) return;
    this._phoneHistoryMutationBusy = true;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/phone_departure_history/clear", {});
      if (result?.ok !== true) throw new Error(result?.error || "phone_departure_history_clear_failed");
      await Promise.all([
        this._loadPhoneDepartureHistoryCalendar(),
        this._loadPhoneDepartureHistory(),
      ]);
    } catch (e) {
      this._phoneDepartureHistoryError = e?.message || "Error";
      this.requestUpdate();
    } finally {
      this._phoneHistoryMutationBusy = false;
    }
  }

  async _downloadPhoneDepartureHistorySnapshot() {
    const t = this.t || ((key) => key);
    const filters = this._phoneDepartureHistoryFiltersOrDefault();
    const records = [];
    let payload = null;
    let cursor = null;
    let pageCount = 0;
    try {
      do {
        const query = this._phoneDepartureHistoryQuery({ limit: 200, cursor });
        payload = await this.hass.callApi("GET", `home_alarm/phone_departure_history?${query}`);
        records.push(...(payload?.records || []));
        cursor = payload?.next_cursor || null;
        pageCount += 1;
      } while (cursor && pageCount < 5);

      const snapshot = {
        format: "rubise_phone_departure_activity_history_snapshot_v1",
        exported_at: new Date().toISOString(),
        source: "RUBISE Home Alarm Phone Departure Activity History",
        privacy_note: t("recipes.locationAware.history.downloadSnapshotPrivacy"),
        filters,
        record_count: records.length,
        truncated: Boolean(cursor),
        history: {
          ...(payload || {}),
          records,
          next_cursor: cursor,
        },
      };
      const blob = new Blob([JSON.stringify(snapshot, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      link.href = url;
      link.download = `rubise-phone-departure-history-${stamp}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 0);
    } catch (e) {
      this._phoneDepartureHistoryError = `${t("recipes.locationAware.history.downloadSnapshotFailed")} ${e?.message || e || ""}`.trim();
      this.requestUpdate();
    }
  }

  async _openPhoneDepartureHistoryDetail(record) {
    if (!record?.id) return;
    const requestId = ++this._phoneDetailRequestId;
    const generation = this._viewGeneration;
    const connection = this.hass?.connection;
    if (this._dialog?.mode === "phone_departure_history") {
      this._phoneDepartureHistoryDetail = { record, loading: true };
      this.requestUpdate();
      try {
        const detail = await this.hass.callApi("GET", `home_alarm/phone_departure_history/${encodeURIComponent(record.id)}?include_coordinates=1`);
        if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._phoneDetailRequestId || this._dialog?.mode !== "phone_departure_history") return;
        this._phoneDepartureHistoryDetail = { record: detail.record || record, loading: false };
      } catch (e) {
        if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._phoneDetailRequestId || this._dialog?.mode !== "phone_departure_history") return;
        this._phoneDepartureHistoryDetail = {
          record,
          loading: false,
          error: e?.message || "Error",
        };
      }
      this.requestUpdate();
      return;
    }
    this._dialog = { mode: "phone_departure_history_detail", record, loading: true };
    this.requestUpdate();
    try {
      const detail = await this.hass.callApi("GET", `home_alarm/phone_departure_history/${encodeURIComponent(record.id)}?include_coordinates=1`);
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._phoneDetailRequestId || this._dialog?.mode !== "phone_departure_history_detail") return;
      this._dialog = { mode: "phone_departure_history_detail", record: detail.record || record, loading: false };
    } catch (e) {
      if (!this._viewRequestIsCurrent(generation, connection) || requestId !== this._phoneDetailRequestId || this._dialog?.mode !== "phone_departure_history_detail") return;
      this._dialog = {
        mode: "phone_departure_history_detail",
        record,
        loading: false,
        error: e?.message || "Error",
      };
    }
  }

  _smartArmScheduleSummary(rule) {
    const t = this.t || ((key) => key);
    const schedule = rule.schedule || {};
    if ((schedule.mode || "always") === "disabled") return t("recipes.smartArm.schedule.disabled");
    if ((schedule.mode || "always") === "always") return t("recipes.smartArm.schedule.always");
    return `${t("recipes.smartArm.schedule.scheduled")} ${formatTimeRange(schedule.start || "", schedule.end || "", {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
      fallback: `${schedule.start || "?"}–${schedule.end || "?"}`,
    })} · ${this._formatScheduleDays({ days: schedule.days || DAY_IDS })}`;
  }

  _smartArmSourceSummary(rule) {
    const t = this.t || ((key) => key);
    const source = rule.source || {};
    const name = source.name || source.entity_id || source.id || t("recipes.smartArm.sourceUnknown");
    return `${this._smartArmSourceKindLabel(source.kind)} · ${name}`;
  }

  _toggleHomeZonePreview(key, open) {
    if (!this._homeZonePreviewOpen) this._homeZonePreviewOpen = new Set();
    const was = this._homeZonePreviewOpen.has(key);
    if (open) this._homeZonePreviewOpen.add(key);
    else this._homeZonePreviewOpen.delete(key);
    if (was !== open) this.requestUpdate();
  }

  _renderLocationMapPreview(profile = null) {
    const t = this.t || ((key) => key);
    const home = this._locationHomeZone();
    const rows = this._locationEntityPreviewRows(profile);
    const key = profile?.id || "";
    // The map (and its tiles) only loads once someone opens the preview.
    const open = Boolean(this._homeZonePreviewOpen?.has(key));
    const drawing = html`
      <div class="location-map-canvas" slot="fallback" aria-label=${t("recipes.locationAware.map.title")}>
        <div class="location-zone-circle"></div>
        <div class="location-zone-center" title=${home.name || "Home"}></div>
        ${home.available ? rows.map(row => {
          const pos = this._locationMarkerPosition(row, home, rows);
          return pos ? html`
            <div class="location-marker ${String(row.state).toLowerCase() === "home" ? "home" : "away"}"
              title=${`${row.name}: ${row.state}`}
              style=${`left:${pos.left}%;top:${pos.top}%`}></div>
          ` : "";
        }) : ""}
      </div>
    `;
    return html`
      <details class="location-preview" ?open=${open}
        @toggle=${(ev) => this._toggleHomeZonePreview(key, ev.currentTarget.open)}>
        <summary>
          <span>${t("recipes.locationAware.map.title")}</span>
          <span class="location-preview-meta ${home.available ? "" : "warn"}">
            ${home.available
              ? `${home.name || "Home"} · ${t("recipes.locationAware.map.radius", { radius: Math.round(Number(home.radius || 0)) })}`
              : t("recipes.locationAware.readiness.needs_home_zone")}
          </span>
        </summary>
        <div class="location-map-grid">
          ${open ? html`
            <rubise-home-zone-map class="location-map"
              .hass=${this.hass}
              .entities=${rows.filter(row => row.coordinates_available).map(row => row.entity_id)}>
              ${drawing}
            </rubise-home-zone-map>
          ` : ""}
          <div class="location-map-list">
            ${home.available ? "" : html`
              <ha-alert alert-type="warning">${t("recipes.locationAware.map.homeZoneNeedsAttention")}</ha-alert>
            `}
            ${rows.length ? rows.map(row => html`
              <div class="location-map-row">
                <span class="location-dot ${String(row.state).toLowerCase() === "home" ? "home" : "away"}"></span>
                <div>
                  <strong>${row.name}</strong>
                  <div class="item-meta">
                    ${row.state || "unknown"}
                    ${row.accuracy != null ? html` · ${t("recipes.locationAware.map.accuracy", { meters: Math.round(row.accuracy) })}` : ""}
                    ${row.age_seconds != null ? html` · ${t("recipes.locationAware.map.updatedSeconds", { seconds: row.age_seconds })}` : ""}
                  </div>
                  ${row.coordinates_available ? "" : html`
                    <div class="item-meta">${t("recipes.locationAware.map.coordinatesUnavailable")}</div>
                  `}
                </div>
              </div>
            `) : html`
              <div class="item-meta">${t("recipes.locationAware.map.noSelectedTrackers")}</div>
            `}
            <div class="sub-note">${t("recipes.locationAware.map.liveLocationNote")} ${t("recipes.locationAware.map.diagnosticOnly")}</div>
          </div>
        </div>
      </details>
    `;
  }

  _renderPhoneDepartureActivityHistory() {
    const t = this.t || ((key) => key);
    const history = this._phoneDepartureHistory;
    const summary = history?.summary || {};
    const records = history?.records || [];
    const latest = records[0];
    if (!history && !this._phoneDepartureHistoryLoading) {
      setTimeout(() => {
        if (this._viewConnected && !this._phoneDepartureHistory && !this._phoneDepartureHistoryLoading) {
          this._loadPhoneDepartureHistory();
        }
      }, 0);
    }
    // Zero counts say nothing; the total always shows.
    const counts = ["total", "success", "failure", "blocked", "with_coordinates"]
      .filter(key => key === "total" || Number(summary[key] || 0) > 0)
      .map(key => t(`recipes.locationAware.history.summary.${key}`, { count: summary[key] || 0 }));
    const details = [
      `${t("recipes.locationAware.history.lastActivity")}: ${latest ? this._phoneDepartureHistoryTime(latest.created_at) : t("recipes.locationAware.history.noRecentActivity")}`,
      `${t("recipes.locationAware.history.retention")}: ${t("recipes.locationAware.history.days", { count: history?.retention_days || 7 })}`,
      `${t("recipes.locationAware.history.coordinatePolicy")}: ${t(`recipes.locationAware.history.coordinatePolicies.${history?.coordinate_policy || "none"}`)}`,
    ];
    return html`
      <div class="location-history-compact">
        <div class="location-history-head">
          <div>
            <div class="item-label" title=${t("recipes.locationAware.history.description")}>${t("recipes.locationAware.history.title")}</div>
            <div class="item-meta">${counts.join(" · ")}</div>
            <div class="item-meta">${details.join(" · ")}</div>
          </div>
          <div class="actions history-actions">
            <rubise-button outlined @click=${() => this._openPhoneDepartureHistory()}>
              ${t("recipes.locationAware.history.open")}
            </rubise-button>
            <rubise-button outlined icon="mdi:download" @click=${() => this._downloadPhoneDepartureHistorySnapshot()}>
              ${t("recipes.locationAware.history.downloadSnapshot")}
            </rubise-button>
          </div>
        </div>
        ${this._phoneDepartureHistoryError ? html`
          <ha-alert alert-type="warning">${t("recipes.locationAware.history.unavailable")} ${this._phoneDepartureHistoryError}</ha-alert>
        ` : ""}
        ${history?.capacity_warning ? html`
          <div class="sub-note">${t("recipes.locationAware.history.capacityWarning")}</div>
        ` : ""}
      </div>
    `;
  }

  _renderPhoneDepartureHistorySettings(history) {
    const t = this.t || ((key) => key);
    return html`
      <details class="history-modal-section" open>
        <summary>${t("recipes.locationAware.history.settings")}</summary>
        <div class="history-settings-grid">
          <div class="field-row compact">
            <div>
              <span class="field-label">${t("recipes.locationAware.history.enabled")}</span>
              <div class="sub-note">${t("recipes.locationAware.history.enabledHelp")}</div>
            </div>
            <ha-switch ?disabled=${this._phoneHistoryMutationBusy} .checked=${history?.enabled !== false}
              @change=${e => this._updatePhoneDepartureHistorySettings({ enabled: this._switchCheckedFromEvent(e, history?.enabled !== false) })}></ha-switch>
          </div>
          <div>
            <div class="param-label">${t("recipes.locationAware.history.retention")}</div>
            <select class="ha-select" ?disabled=${this._phoneHistoryMutationBusy} @change=${e => this._updatePhoneDepartureHistorySettings({ retention_days: Number(e.target.value || 7) })}>
              ${[1, 3, 7, 14, 30, 60, 90].map(days => html`
                <option value=${days} ?selected=${Number(history?.retention_days || 7) === days}>
                  ${t("recipes.locationAware.history.days", { count: days })}
                </option>
              `)}
            </select>
            <div class="sub-note">${t("recipes.locationAware.history.retentionHelp")}</div>
          </div>
          <div>
            <div class="param-label">${t("recipes.locationAware.history.coordinatePolicy")}</div>
            <select class="ha-select" ?disabled=${this._phoneHistoryMutationBusy} @change=${e => this._updatePhoneDepartureHistorySettings({ coordinate_policy: e.target.value })}>
              ${LOCATION_AWARE_GLOBAL_COORDINATE_POLICIES.map(policy => html`
                <option value=${policy} ?selected=${(history?.coordinate_policy || "none") === policy}>
                  ${t(`recipes.locationAware.history.coordinatePolicies.${policy}`)}
                </option>
              `)}
            </select>
            <div class="sub-note">${t("recipes.locationAware.history.coordinatePolicyHelp")}</div>
          </div>
          <div class="field-row compact">
            <div>
              <span class="field-label">${t("recipes.locationAware.history.detailedUpdates")}</span>
              <div class="sub-note">${t("recipes.locationAware.history.detailedUpdatesHelp")}</div>
            </div>
            <ha-switch ?disabled=${this._phoneHistoryMutationBusy} .checked=${history?.detailed_updates_enabled === true}
              @change=${e => this._updatePhoneDepartureHistorySettings({ detailed_updates_enabled: this._switchCheckedFromEvent(e, history?.detailed_updates_enabled === true) })}></ha-switch>
          </div>
          <div>
            <div class="param-label">${t("recipes.locationAware.history.coordinateScope")}</div>
            <select class="ha-select" ?disabled=${this._phoneHistoryMutationBusy} @change=${e => this._updatePhoneDepartureHistorySettings({ coordinate_capture_scope: e.target.value })}>
              ${LOCATION_AWARE_COORDINATE_SCOPES.map(scope => html`
                <option value=${scope} ?selected=${(history?.coordinate_capture_scope || "significant") === scope}>
                  ${t(`recipes.locationAware.history.coordinateScopes.${scope}`)}
                </option>
              `)}
            </select>
          </div>
          <div class="actions history-actions">
            <rubise-button outlined @click=${() => this._downloadPhoneDepartureHistorySnapshot()}>
              ${t("recipes.locationAware.history.downloadSnapshot")}
            </rubise-button>
            <rubise-button outlined class="danger-btn" ?disabled=${this._phoneHistoryMutationBusy} @click=${this._clearPhoneDepartureHistory}>
              ${t("recipes.locationAware.history.clear")}
            </rubise-button>
          </div>
        </div>
      </details>
    `;
  }

  _renderPhoneDepartureHistoryFilters(history) {
    const t = this.t || ((key) => key);
    const filters = this._phoneDepartureHistoryFiltersOrDefault();
    const profiles = history?.profiles || [];
    const entities = history?.entities || [];
    return html`
      <div class="history-filter-grid">
        <div>
          <div class="param-label">${t("recipes.locationAware.history.filters.profile")}</div>
          <select class="ha-select" @change=${e => this._setPhoneDepartureHistoryFilter("profile_id", e.target.value)}>
            <option value="" ?selected=${!filters.profile_id}>${t("recipes.locationAware.history.filters.allProfiles")}</option>
            ${profiles.map(profile => html`<option value=${profile.id} ?selected=${filters.profile_id === profile.id}>${profile.name}</option>`)}
          </select>
        </div>
        <div>
          <div class="param-label">${t("recipes.locationAware.history.filters.entity")}</div>
          <select class="ha-select" @change=${e => this._setPhoneDepartureHistoryFilter("entity_id", e.target.value)}>
            <option value="" ?selected=${!filters.entity_id}>${t("recipes.locationAware.history.filters.allEntities")}</option>
            ${entities.map(entity => html`<option value=${entity.id} ?selected=${filters.entity_id === entity.id}>${entity.name}</option>`)}
          </select>
        </div>
        <div>
          <div class="param-label">${t("recipes.locationAware.history.filters.category")}</div>
          <select class="ha-select" @change=${e => this._setPhoneDepartureHistoryFilter("category", e.target.value)}>
            <option value="" ?selected=${!filters.category}>${t("recipes.locationAware.history.filters.allCategories")}</option>
            ${LOCATION_AWARE_HISTORY_CATEGORIES.map(category => html`
              <option value=${category} ?selected=${filters.category === category}>${t(`recipes.locationAware.history.categories.${category}`)}</option>
            `)}
          </select>
        </div>
        <div>
          <div class="param-label">${t("recipes.locationAware.history.filters.outcome")}</div>
          <select class="ha-select" @change=${e => this._setPhoneDepartureHistoryFilter("outcome", e.target.value)}>
            <option value="" ?selected=${!filters.outcome}>${t("recipes.locationAware.history.filters.allOutcomes")}</option>
            ${LOCATION_AWARE_HISTORY_OUTCOMES.map(outcome => html`
              <option value=${outcome} ?selected=${filters.outcome === outcome}>${t(`recipes.locationAware.history.outcomes.${outcome}`)}</option>
            `)}
          </select>
        </div>
      </div>
      <details class="history-modal-section">
        <summary>${t("recipes.locationAware.history.advancedFilters")}</summary>
        <div class="history-filter-grid">
          <div>
            <div class="param-label">${t("recipes.locationAware.history.filters.detailLevel")}</div>
            <select class="ha-select" @change=${e => this._setPhoneDepartureHistoryFilter("detail_level", e.target.value)}>
              <option value="" ?selected=${!filters.detail_level}>${t("recipes.locationAware.history.filters.allDetails")}</option>
              ${LOCATION_AWARE_HISTORY_DETAILS.map(detail => html`
                <option value=${detail} ?selected=${filters.detail_level === detail}>${t(`recipes.locationAware.history.detailLevels.${detail}`)}</option>
              `)}
            </select>
          </div>
          <div>
            <div class="param-label">${t("recipes.locationAware.history.filters.coordinates")}</div>
            <select class="ha-select" @change=${e => this._setPhoneDepartureHistoryFilter("coordinates", e.target.value)}>
              <option value="" ?selected=${!filters.coordinates}>${t("recipes.locationAware.history.filters.allCoordinates")}</option>
              <option value="with" ?selected=${filters.coordinates === "with"}>${t("recipes.locationAware.history.filters.withCoordinates")}</option>
              <option value="without" ?selected=${filters.coordinates === "without"}>${t("recipes.locationAware.history.filters.withoutCoordinates")}</option>
            </select>
          </div>
          <div class="actions history-actions">
            <rubise-button outlined @click=${() => this._resetPhoneDepartureHistoryFilters()}>
              ${t("recipes.locationAware.history.filters.clear")}
            </rubise-button>
            <rubise-button outlined @click=${() => {
              this._loadPhoneDepartureHistoryCalendar();
              this._loadPhoneDepartureHistory();
            }}>${t("recipes.locationAware.history.retry")}</rubise-button>
          </div>
        </div>
      </details>
    `;
  }

  _renderPhoneDepartureHistoryCalendar() {
    const t = this.t || ((key) => key);
    const filters = this._phoneDepartureHistoryFiltersOrDefault();
    const monthKey = this._phoneDepartureHistoryMonth || this._currentMonthKey();
    const [year, month] = monthKey.split("-").map(Number);
    const first = new Date(year || new Date().getFullYear(), Math.max(0, (month || 1) - 1), 1);
    const dayCount = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const startOffset = first.getDay();
    const buckets = new Map((this._phoneDepartureHistoryCalendar?.days || []).map(day => [day.date, day]));
    const cells = [];
    for (let i = 0; i < startOffset; i += 1) cells.push(null);
    for (let day = 1; day <= dayCount; day += 1) {
      const dateKey = `${monthKey}-${String(day).padStart(2, "0")}`;
      cells.push({ dateKey, bucket: buckets.get(dateKey) || null });
    }
    return html`
      <div class="history-calendar-card">
        <div class="history-calendar-header">
          <rubise-button outlined dense @click=${() => this._shiftPhoneDepartureHistoryMonth(-1)}>
            ${t("recipes.locationAware.history.monthPrevious")}
          </rubise-button>
          <strong>${this._monthLabel(monthKey)}</strong>
          <rubise-button outlined dense @click=${() => this._shiftPhoneDepartureHistoryMonth(1)}>
            ${t("recipes.locationAware.history.monthNext")}
          </rubise-button>
        </div>
        ${this._phoneDepartureHistoryCalendarError ? html`
          <ha-alert alert-type="warning">${t("recipes.locationAware.history.calendarUnavailable")} ${this._phoneDepartureHistoryCalendarError}</ha-alert>
        ` : ""}
        <div class="history-calendar-weekdays">
          ${["sun", "mon", "tue", "wed", "thu", "fri", "sat"].map(day => html`<span>${t(`recipes.locationAware.history.weekdays.${day}`)}</span>`)}
        </div>
        <div class="history-calendar-grid" aria-label=${t("recipes.locationAware.history.calendarView")}>
          ${cells.map(cell => cell ? html`
            <button
              type="button"
              class="history-day-button ${filters.date === cell.dateKey ? "selected" : ""} ${cell.bucket ? "has-events" : ""}"
              @click=${() => this._selectPhoneDepartureHistoryDate(cell.dateKey)}
              title=${this._dayLabel(cell.dateKey)}>
              <span class="history-day-number">${Number(cell.dateKey.slice(-2))}</span>
              ${cell.bucket ? html`
                <span class="history-day-count">${cell.bucket.total || 0}</span>
                ${(cell.bucket.failure || cell.bucket.failed || cell.bucket.blocked) ? html`
                  <span class="history-day-warn">${Number(cell.bucket.failure || cell.bucket.failed || 0) + Number(cell.bucket.blocked || 0)}</span>
                ` : ""}
                ${cell.bucket.with_coordinates ? html`<span class="history-day-loc">${t("recipes.locationAware.history.coordinateMarker", { count: cell.bucket.with_coordinates })}</span>` : ""}
              ` : ""}
            </button>
          ` : html`<span class="history-day-empty"></span>`)}
        </div>
      </div>
    `;
  }

  _renderPhoneDepartureHistoryDetailPanel() {
    const t = this.t || ((key) => key);
    const state = this._phoneDepartureHistoryDetail;
    if (!state) return html``;
    const record = state.record || {};
    const coordinate = record.coordinate_snapshot || null;
    const extra = record.extra && Object.keys(record.extra || {}).length
      ? JSON.stringify(record.extra, null, 2)
      : "";
    const params = record.summary_params && Object.keys(record.summary_params || {}).length
      ? JSON.stringify(record.summary_params, null, 2)
      : "";
    return html`
      <aside class="history-detail-panel">
        <div class="history-detail-header">
          <strong>${t("recipes.locationAware.history.detailTitle")}</strong>
          <rubise-button dense @click=${() => { this._phoneDepartureHistoryDetail = null; }}>
            ${t("recipes.locationAware.history.closeDetail")}
          </rubise-button>
        </div>
        ${state.loading ? html`<div class="empty-row">${t("common.loading")}</div>` : ""}
        ${state.error ? html`<ha-alert alert-type="warning">${state.error}</ha-alert>` : ""}
        <div class="history-detail-grid">
          <div class="history-detail-card">
            <div class="param-label">${t("recipes.locationAware.history.detail.event")}</div>
            <strong>${this._phoneDepartureHistoryEventLabel(record)}</strong>
            <div class="sub-note">${record.event_type || ""}</div>
          </div>
          <div class="history-detail-card">
            <div class="param-label">${t("recipes.locationAware.history.detail.time")}</div>
            <strong>${this._phoneDepartureHistoryTime(record.created_at)}</strong>
          </div>
          <div class="history-detail-card">
            <div class="param-label">${t("recipes.locationAware.history.detail.outcome")}</div>
            <span class="pill ${record.outcome === "success" ? "pill-ok" : record.outcome === "failure" || record.outcome === "blocked" ? "pill-err" : record.outcome === "cancelled" ? "pill-warn" : "pill-info"}">
              ${t(`recipes.locationAware.history.outcomes.${record.outcome || "info"}`)}
            </span>
          </div>
          <div class="history-detail-card">
            <div class="param-label">${t("recipes.locationAware.history.detail.profile")}</div>
            <strong>${record.profile_name || t("recipes.locationAware.history.unknownProfile")}</strong>
            <div class="sub-note">${record.profile_id || ""}</div>
          </div>
          <div class="history-detail-card">
            <div class="param-label">${t("recipes.locationAware.history.detail.entity")}</div>
            <strong>${record.entity_name || record.entity_id || t("common.unknown")}</strong>
            <div class="sub-note">${record.entity_id || ""}</div>
          </div>
          <div class="history-detail-card">
            <div class="param-label">${t("recipes.locationAware.history.detail.state")}</div>
            <strong>${record.old_state || "?"} -> ${record.new_state || "?"}</strong>
          </div>
        </div>
        <div class="history-detail-card">
          <div class="param-label">${t("recipes.locationAware.history.detail.reason")}</div>
          <div>${record.reason || t("recipes.locationAware.history.noReason")}</div>
        </div>
        <div class="history-detail-card">
          <div class="param-label">${t("recipes.locationAware.history.detail.coordinates")}</div>
          ${coordinate ? html`
            <div>${t(`recipes.locationAware.history.coordinatePolicies.${coordinate.policy || "none"}`)}</div>
            <div class="sub-note">
              ${t("recipes.locationAware.history.coordinateSnapshotVisible")}
              ${coordinate.accuracy_meters != null ? html` · ${t("recipes.locationAware.liveMap.accuracy", { meters: coordinate.accuracy_meters })}` : ""}
            </div>
            <pre class="safe-json">${JSON.stringify(coordinate, null, 2)}</pre>
          ` : html`
            <div>${t("recipes.locationAware.history.coordinatesHidden")}</div>
            <div class="sub-note">${t("recipes.locationAware.history.coordinatesHiddenHelp")}</div>
          `}
        </div>
        ${params ? html`
          <div>
            <div class="param-label">${t("recipes.locationAware.history.detail.safeSummaryParams")}</div>
            <pre class="safe-json">${params}</pre>
          </div>
        ` : ""}
        ${extra ? html`
          <div>
            <div class="param-label">${t("recipes.locationAware.history.detail.safeDiagnostics")}</div>
            <pre class="safe-json">${extra}</pre>
          </div>
        ` : ""}
        <ha-alert alert-type="info">${t("recipes.locationAware.history.detail.privacyNote")}</ha-alert>
      </aside>
    `;
  }

  _renderPhoneDepartureHistoryDialog() {
    if (this._dialog?.mode !== "phone_departure_history") return html``;
    const t = this.t || ((key) => key);
    const history = this._phoneDepartureHistory;
    const records = history?.records || [];
    const summary = history?.summary || {};
    const filters = this._phoneDepartureHistoryFiltersOrDefault();
    return html`
      <rubise-dialog open icon="mdi:auto-fix" class="phone-history-dialog" heading=${t("recipes.locationAware.history.modalTitle")} @closed=${this._closeDialog}>
        <div class="dialog-form phone-history-modal">
          <div class="sub-note">${t("recipes.locationAware.history.modalDescription")}</div>
          ${this._phoneDepartureHistoryError ? html`
            <ha-alert alert-type="warning">${t("recipes.locationAware.history.unavailable")} ${this._phoneDepartureHistoryError}</ha-alert>
          ` : ""}
          ${history?.enabled === false ? html`
            <ha-alert alert-type="info">${t("recipes.locationAware.history.disabledNotice")}</ha-alert>
          ` : ""}
          ${history?.capacity_warning ? html`
            <ha-alert alert-type="warning">${t("recipes.locationAware.history.capacityWarning")}</ha-alert>
          ` : ""}
          ${this._renderPhoneDepartureHistorySettings(history)}
          ${this._renderPhoneDepartureHistoryFilters(history)}
          <div class="history-modal-layout">
            <div class="history-calendar-column">
              ${this._renderPhoneDepartureHistoryCalendar()}
              <div class="history-summary-row">
                ${["total", "success", "failure", "blocked", "cancelled", "with_coordinates"].map(key => html`
                  <span class="pill">${t(`recipes.locationAware.history.summary.${key}`, { count: summary[key] || 0 })}</span>
                `)}
              </div>
            </div>
            <div class="history-timeline-column">
              <div class="history-selected-day">
                <strong>${t("recipes.locationAware.history.selectedDay", {
                  day: filters.date ? this._dayLabel(filters.date) : t(`recipes.locationAware.history.ranges.${filters.days || "1"}`),
                })}</strong>
              </div>
              ${this._phoneDepartureHistoryLoading && !records.length ? html`<div class="empty-row">${t("common.loading")}</div>` : ""}
              ${!this._phoneDepartureHistoryLoading && history && !records.length ? html`<div class="empty-row">${t("recipes.locationAware.history.noActivityForDay")}</div>` : ""}
              ${records.length ? html`
                <div class="location-history-list">
                  ${records.map(record => html`
                    <button type="button" class="location-history-row" @click=${() => this._openPhoneDepartureHistoryDetail(record)}>
                      <span>
                        <strong>${this._phoneDepartureHistoryTime(record.created_at)}</strong>
                        <small>${t(`recipes.locationAware.history.categories.${record.category || "system"}`)}</small>
                      </span>
                      <span>
                        <strong>${this._phoneDepartureHistoryEventLabel(record)}</strong>
                        <small>${this._locationReasonDescription(record.reason || "") || record.reason || ""}</small>
                      </span>
                      <span>
                        <strong>${record.profile_name || t("recipes.locationAware.history.unknownProfile")}</strong>
                        <small>${record.entity_name || record.entity_id || ""}</small>
                      </span>
                      <span>
                        <span class="pill ${record.outcome === "success" ? "pill-ok" : record.outcome === "failure" || record.outcome === "blocked" ? "pill-err" : record.outcome === "cancelled" ? "pill-warn" : "pill-info"}">
                          ${t(`recipes.locationAware.history.outcomes.${record.outcome || "info"}`)}
                        </span>
                        <small>${record.coordinates_available ? t("recipes.locationAware.history.coordinatesStored") : t("recipes.locationAware.history.coordinatesHidden")}</small>
                      </span>
                    </button>
                  `)}
                </div>
                ${history?.next_cursor ? html`
                  <div class="actions history-actions">
                    <rubise-button outlined ?disabled=${this._phoneDepartureHistoryLoading} @click=${() => this._loadPhoneDepartureHistory({ append: true })}>
                      ${t("recipes.locationAware.history.loadMore")}
                    </rubise-button>
                  </div>
                ` : ""}
              ` : ""}
            </div>
            ${this._renderPhoneDepartureHistoryDetailPanel()}
          </div>
        </div>
        <rubise-button slot="secondaryAction" outlined @click=${() => {
          this._loadPhoneDepartureHistoryCalendar();
          this._loadPhoneDepartureHistory();
        }}>${t("recipes.locationAware.history.retry")}</rubise-button>
        <rubise-button slot="primaryAction" @click=${this._closeDialog}>${t("common.close")}</rubise-button>
      </rubise-dialog>
    `;
  }

  _phoneDepartureReliabilityWarningDismissed() {
    return this._localPhoneDepartureWarningDismissed
      || this.config?.ui?.ui_warnings?.phone_departure_reliability_warning_dismissed === true;
  }

  async _dismissPhoneDepartureReliabilityWarning() {
    const t = this.t || ((key) => key);
    if (!await rubiseConfirm(this, t("recipes.locationAware.warning.dismissConfirmBody"))) return;
    this._localPhoneDepartureWarningDismissed = true;
    this._dispatch("ui", {
      ui_warnings: {
        ...(this.config?.ui?.ui_warnings || {}),
        phone_departure_reliability_warning_dismissed: true,
      },
    }, { reload: false });
    this.requestUpdate();
  }

  _renderPhoneDepartureReliabilityWarning() {
    if (this._phoneDepartureReliabilityWarningDismissed()) return html``;
    const t = this.t || ((key) => key);
    return html`
      <ha-alert alert-type="warning" class="location-reliability-warning">
        <div class="location-reliability-warning-content">
          <div>
            <strong>${t("recipes.locationAware.warning.title")}</strong>
            <div>${t("recipes.locationAware.warning.body")}</div>
          </div>
          <div class="actions">
            <rubise-button outlined @click=${() => this._openLocationAwareGuide()}>
              ${t("recipes.locationAware.warning.learnMore")}
            </rubise-button>
            <rubise-button outlined @click=${() => this._dismissPhoneDepartureReliabilityWarning()}>
              ${t("recipes.locationAware.warning.dismissForever")}
            </rubise-button>
          </div>
        </div>
      </ha-alert>
    `;
  }

  _renderLocationAwareArming() {
    const t = this.t || ((key) => key);
    const smartArmEnabled = this._smartArmConfig().enabled !== false;
    const location = this._locationAwareConfig();
    const profiles = this._locationAwareProfiles();
    const enabledCount = profiles.filter(profile => profile.enabled !== false).length;
    // Readiness and monitoring are deliberately separate. A profile remains
    // monitored while it is waiting, stale, already armed, or needs repair.
    // Fall back to the visible canonical profiles when an older/stale runtime
    // projection has not caught up with an in-flight configuration commit yet.
    const monitoringCount = location.readiness?.monitoring_profile_count ?? enabledCount;
    const runtimeAvailable = location.runtime?.active !== false;
    const effectivelyEnabled = smartArmEnabled && location.enabled === true && runtimeAvailable;
    const statusText = profiles.length
      ? (effectivelyEnabled
        ? t("recipes.locationAware.status.monitoring", { count: monitoringCount })
        : t("recipes.locationAware.status.paused"))
      : t("recipes.locationAware.status.noProfiles");
    return html`
      <div class="location-aware-panel">
        <div class="location-aware-header">
          <div>
            <div class="section-title" style="padding:0">${t("recipes.locationAware.title")}</div>
            <div class="section-description" style="padding:4px 0 0">${t("recipes.locationAware.description")}</div>
            <div class="location-profile-state">
              <span class="pill ${effectivelyEnabled && profiles.length ? "pill-ok" : "pill-info"}">${statusText}</span>
            </div>
          </div>
          <div class="actions">
            <rubise-button outlined @click=${() => this._openLocationMapDialog()} icon="mdi:map-marker-radius-outline">${t("recipes.locationAware.liveMap.action")}</rubise-button>
            <rubise-button outlined @click=${() => this._openLocationAwareGuide()} icon="mdi:help-circle-outline">${t("recipes.locationAware.setupAndTest")}</rubise-button>
            <rubise-button raised @click=${this._openAddLocationAware}>${profiles.length ? t("recipes.locationAware.add") : t("recipes.locationAware.onboardingAction")}</rubise-button>
          </div>
        </div>
        <ha-alert alert-type="info" style="margin-bottom:12px">
          ${t("recipes.locationAware.safetyNote")}
        </ha-alert>
        ${this._renderPhoneDepartureReliabilityWarning()}
        ${!smartArmEnabled ? html`
          <ha-alert alert-type="warning" style="margin-bottom:12px">
            ${t("recipes.smartArm.globalStatus")}: <strong>${t("recipes.smartArm.disabled")}</strong>
            <rubise-button outlined @click=${() => this._toggleSmartArmGlobal(true)}>${t("common.enable")}</rubise-button>
          </ha-alert>
        ` : ""}
        ${profiles.length ? html`
          <div class="location-status-card">
            <div>
              <div class="item-label">${t("recipes.locationAware.master.title")}</div>
              <div class="item-meta">${t("recipes.locationAware.master.description")}</div>
            </div>
            <ha-switch .checked=${location.enabled === true} @change=${(ev) => this._toggleLocationAwareEnabled(ev)}></ha-switch>
          </div>
        ` : ""}
        ${profiles.length === 0 ? html`
          <div class="empty-row">
            <div style="font-weight:600;margin-bottom:4px">${t("recipes.locationAware.empty.title")}</div>
            <div>${t("recipes.locationAware.empty.description")}</div>
            <div class="actions" style="justify-content:flex-start;margin-top:12px">
              <rubise-button raised @click=${() => this._openLocationAwareGuide()}>${t("recipes.locationAware.setupPrimary")}</rubise-button>
              <rubise-button outlined @click=${this._openAddLocationAware}>${t("recipes.locationAware.add")}</rubise-button>
            </div>
          </div>
        ` : ""}
        ${profiles.length ? html`
          <div class="location-rule-list">
            ${profiles.map(profile => this._renderLocationProfileRow(profile))}
          </div>
        ` : ""}
        ${profiles.length ? this._renderHouseholdGuard(location) : ""}
        ${this._renderLocationMapPreview()}
        ${this._renderPhoneDepartureActivityHistory()}
      </div>
    `;
  }

  _menuAction(ev, action) {
    ev.currentTarget.closest("details")?.removeAttribute("open");
    action();
  }

  _renderLocationProfileRow(profile) {
    const t = this.t || ((key) => key);
    const runtime = profile.runtime?.episode;
    const readiness = this._locationReadinessStatus(profile);
    // Its person is marked Absent: the rule is paused until they are back.
    const pausedAbsent = (profile.paused_reason || readiness.paused_reason) === "user_absent";
    const status = pausedAbsent ? "paused" : (readiness.status || "ready");
    const statusLabel = pausedAbsent
      ? (t("recipes.locationAware.pausedAbsent") === "recipes.locationAware.pausedAbsent"
        ? "Paused: absent"
        : t("recipes.locationAware.pausedAbsent"))
      : this._locationStatusLabel(status);
    // A normal state needs no explanation; only problems get a sentence.
    const quiet = ["ready", "waiting_for_departure", "paused", "grace_active", "already_armed"].includes(status);
    const notes = [
      quiet ? "" : this._locationReasonDescription(readiness.reason || status),
      readiness.map_warnings?.includes("coordinates_unavailable") ? t("recipes.locationAware.map.coordinatesUnavailableShort") : "",
    ].filter(Boolean);
    const summary = [
      this._locationPolicyLabel(profile.trigger_policy),
      this._locationBehaviorLabel(profile.behavior),
      this._smartArmActionLabel(profile.target_action),
      `${Number(profile.grace_minutes || 0)} ${t("recipes.locationAware.minutes")}`,
      profile.grace_radius_enabled === true && Number(profile.grace_radius_distance || 0) > 0
        ? t("recipes.locationAware.graceRadiusSummary", {
          distance: Number(profile.grace_radius_distance || 0),
          unit: profile.grace_radius_unit === "ft" ? t("recipes.locationAware.units.feetShort") : t("recipes.locationAware.units.metersShort"),
        })
        : "",
      profile.location_reliability?.stale_home_verification_enabled === true
        ? t("recipes.locationAware.reliability.summary", {
          minutes: Math.round(Number(profile.location_reliability.maximum_home_update_age_seconds || 1800) / 60),
        })
        : "",
    ].filter(Boolean);
    return html`
      <div class="item-row location-rule ${profile.enabled === false ? "is-off" : ""}">
        <ha-icon icon="mdi:map-marker-path" class="location-rule-icon"></ha-icon>
        <div class="item-info">
          <div class="location-rule-title">
            <span class="item-label">${profile.name}</span>
            <button class="pill pill-action ${this._locationBadgeClass(status)}"
              type="button"
              title=${t("recipes.locationAware.liveMap.openForProfile")}
              @click=${() => this._openLocationMapDialog(profile)}>
              ${statusLabel}
            </button>
            ${runtime ? html`<span class="pill pill-info">${t("recipes.locationAware.episode")}: ${runtime.status || "pending"}</span>` : ""}
          </div>
          <div class="item-meta">${summary.join(" · ")}</div>
          <div class="item-meta">${(profile.entities || []).map(entityId => this._presenceLabel(entityId)).join(" · ")}</div>
          ${this._renderDepartureOwnerSummary(profile)}
          ${notes.map(note => html`<div class="item-meta location-rule-note">${note}</div>`)}
        </div>
        <div class="actions location-rule-actions">
          ${this._renderTestBadge(profile.id)}
          <ha-switch .checked=${profile.enabled !== false} @change=${() => this._toggleLocationAwareProfile(profile)}></ha-switch>
          <rubise-button outlined @click=${() => this._openEditLocationAware(profile)}>${t("common.edit")}</rubise-button>
          <details class="action-menu">
            <summary aria-label=${t("common.actions")} title=${t("common.actions")}><ha-icon icon="mdi:dots-vertical"></ha-icon></summary>
            <div class="menu-popover">
              <button type="button" @click=${(ev) => this._menuAction(ev, () => this._testLocationAwareProfile(profile))}>${t("recipes.smartArm.test")}</button>
              <button type="button" @click=${(ev) => this._menuAction(ev, () => this._openLocationMapDialog(profile))}>${t("recipes.locationAware.liveMap.actionShort")}</button>
              <button type="button" @click=${(ev) => this._menuAction(ev, () => this._openLocationAwareGuide(profile))}>${t("recipes.locationAware.viewSetupSteps")}</button>
              <button type="button" @click=${(ev) => this._menuAction(ev, () => this._openPhoneDepartureHistory(profile))}>${t("recipes.locationAware.history.viewActivity")}</button>
              ${runtime ? html`<button type="button" @click=${(ev) => this._menuAction(ev, () => this._resetLocationAwareEpisode(profile))}>${t("recipes.locationAware.resetEpisode")}</button>` : ""}
              <button type="button" class="danger" @click=${(ev) => this._menuAction(ev, () => this._deleteLocationAware(profile))}>${t("common.delete")}</button>
            </div>
          </details>
        </div>
      </div>
    `;
  }

  _renderSmartArmTriggers() {
    const t = this.t || ((key) => key);
    const config = this._smartArmConfig();
    const rules = config.rules || [];
    const pending = config.runtime?.pending;
    const templates = this._smartArmTemplates();
    return html`
      <ha-card>
        <div class="section-title">${t("recipes.tabs.smartArmTriggers")}</div>
        <div class="section-description">${t("recipes.help.smartArmTriggers")}</div>
        <div class="time-info-bar">
          <ha-icon icon="mdi:shield-check-outline" style="--mdc-icon-size:18px;color:var(--rubise-text-2)"></ha-icon>
          <span>${t("recipes.smartArm.globalStatus")}: <strong>${config.enabled !== false ? t("recipes.smartArm.enabled") : t("recipes.smartArm.disabled")}</strong></span>
          <span class="time-sep">·</span>
          <span>${rules.length} ${t("recipes.smartArm.rulesConfigured")}</span>
        </div>
        <ha-alert alert-type="info" style="margin:0 16px 12px">
          ${t("recipes.smartArm.safetyNote")}
        </ha-alert>
        ${this._error && !this._dialog ? html`
          <ha-alert alert-type="error" style="margin:0 16px 12px">${this._error}</ha-alert>
        ` : ""}
        ${pending ? html`
          <div class="smart-arm-pending">
            <ha-icon icon="mdi:timer-sand" style="color:var(--rubise-accent-text);--mdc-icon-size:28px"></ha-icon>
            <div>
              <div class="item-label">${t("recipes.smartArm.pending.title")}</div>
              <div class="item-meta">
                ${pending.rule_name || pending.rule_id || ""}
                ${pending.action ? html` · ${this._smartArmActionLabel(pending.action)}` : ""}
                ${Number.isFinite(Number(pending.execute_at_ts)) ? html`
                  · ${t("recipes.smartArm.pending.runsAt")} ${formatDateTime(new Date(Number(pending.execute_at_ts) * 1000), {
                    language: this.language,
                    clockFormat: this.clockFormat,
                    timeZone: this.hass?.config?.time_zone,
                    fallback: pending.execute_at || "",
                  })}
                ` : ""}
              </div>
            </div>
            <rubise-button outlined @click=${this._cancelSmartArmPending}>${t("recipes.smartArm.pending.cancel")}</rubise-button>
          </div>
        ` : ""}
        ${rules.length === 0 ? html`
          <div class="empty-row">
            <div style="font-weight:600;margin-bottom:4px">${t("recipes.smartArm.empty.title")}</div>
            <div>${t("recipes.smartArm.empty.description")}</div>
          </div>
        ` : ""}
        ${rules.map(rule => {
          const validationErrors = rule.validation_errors || [];
          const last = rule.runtime?.last_result;
          return html`
            <div class="item-row">
              <ha-icon icon="mdi:shield-arrow-up-outline" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
              <div class="item-info">
                <div class="item-label">${rule.name}</div>
                <div class="item-meta">
                  ${this._smartArmSourceSummary(rule)}
                  &nbsp;·&nbsp; ${this._smartArmTriggerLabel(rule.trigger?.type)}
                  &nbsp;·&nbsp; ${this._smartArmActionLabel(rule.action?.alarm_action)}
                  ${Number(rule.action?.delay_seconds || 0) > 0 ? html`&nbsp;·&nbsp; ${Number(rule.action.delay_seconds)}s ${t("recipes.smartArm.delay")}` : ""}
                  <span class="pill ${rule.enabled === false ? "pill-warn" : ""}">${rule.scheduler_status === "completed" ? t("recipes.vacation.status.completed") : rule.enabled === false ? t("recipes.smartArm.disabled") : t("recipes.smartArm.enabled")}</span>
                  ${this._renderRecipeStatePills(rule, "smart_arm")}
                  ${rule.scheduler_status === "suspended" ? html`<span class="pill pill-warn">${this._smartArmBlockReasonLabel("dependency_suspended")}</span>` : ""}
                  ${validationErrors.length ? html`<span class="pill pill-err">${t("recipes.smartArm.invalid")}</span>` : ""}
                  <br>${this._smartArmScheduleSummary(rule)}
                  <br>
                  ${t("recipes.smartArm.conditions")}: ${rule.conditions?.once_per_schedule_window ? t("recipes.smartArm.oncePerWindow") : t("recipes.smartArm.cooldown", { seconds: rule.conditions?.cooldown_seconds ?? 0 })}
                  ${last ? html`
                    <br>${t("recipes.smartArm.lastResult")}: <strong>${last.ok ? t("recipes.smartArm.lastOk") : (last.reason || last.error) === "household_home" ? this._scheduleLastResultLabel({ last_result: { ...last, error: "household_home" } }) : this._smartArmBlockReasonLabel(last.reason || last.error)}</strong>
                  ` : ""}
                </div>
              </div>
              <div class="actions">
                ${this._renderTestBadge(rule.id)}
                <rubise-button outlined @click=${() => this._testSmartArmRule(rule)}>${t("recipes.smartArm.test")}</rubise-button>
                ${rule.scheduler_status === "completed" ? html`<rubise-button outlined @click=${() => this._toggleSmartArmRule(rule)}>${t("recipes.runOnce.rearm")}</rubise-button>` : ""}
                <ha-switch .checked=${rule.enabled !== false} @change=${() => this._toggleSmartArmRule(rule)}></ha-switch>
                <rubise-button outlined @click=${() => this._openEditSmartArm(rule)}>${t("common.edit")}</rubise-button>
                <rubise-button outlined class="danger-btn" @click=${() => this._deleteSmartArmRule(rule)}>${t("common.delete")}</rubise-button>
              </div>
            </div>
          `;
        })}
        <div class="add-row" style="align-items:stretch;gap:12px;flex-direction:column">
          <div class="smart-arm-template-grid">
            ${templates.map(template => html`
              <div class="smart-arm-template" @click=${() => this._openAddSmartArm(template.id)}>
                <div class="item-label">${this._smartArmTemplateLabel(template.id)}</div>
                <div class="item-meta">${this._smartArmTemplateDescription(template.id)}</div>
              </div>
            `)}
          </div>
          <div class="actions" style="justify-content:space-between;width:100%">
            <div class="field-row" style="gap:10px">
              <span class="field-label">${t("recipes.smartArm.enableFeature")}</span>
              <ha-switch .checked=${config.enabled !== false}
                @change=${e => this._toggleSmartArmGlobal(e)}></ha-switch>
            </div>
            <rubise-button raised @click=${() => this._openAddSmartArm("manual_sensor")}>${t("recipes.smartArm.add")}</rubise-button>
          </div>
        </div>
        ${this._renderLocationAwareArming()}
      </ha-card>
    `;
  }

  _renderSmartArmDialog() {
    const isAdd = this._dialog?.mode === "smart_arm_add";
    const isEdit = this._dialog?.mode === "smart_arm_edit";
    if (!isAdd && !isEdit) return html``;
    const f = this._form || {};
    const t = this.t || ((key) => key);
    const sourceOptions = this._smartArmSourceOptions();
    const selectedSource = this._smartArmSelectedSourceValue();
    const triggerNeedsDuration = ["active_for", "inactive_for"].includes(f.trigger_type);
    const triggerNeedsWindow = f.trigger_type === "opens_then_closes";
    return html`
      <rubise-dialog open icon="mdi:auto-fix" heading=${isAdd ? t("recipes.smartArm.dialog.add") : t("recipes.smartArm.dialog.edit")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="sub-note">${t("recipes.smartArm.dialog.subtitle")}</div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}

          <rubise-textfield label=${t("recipes.smartArm.fields.name")} autofocus
            .value=${f.name ?? ""}
            @input=${e => this._patchForm({ name: e.target.value })}></rubise-textfield>

          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.vacation.enabled")}</span>
              <div class="sub-note">${t("recipes.smartArm.fields.enabledHelp")}</div>
            </div>
            <ha-switch .checked=${f.enabled !== false}
              @change=${e => this._patchForm({ enabled: this._switchCheckedFromEvent(e, f.enabled !== false) })}></ha-switch>
          </div>

          <div>
            <div class="actions-header">${t("recipes.smartArm.templates.title")}</div>
            <div class="smart-arm-template-grid">
              ${this._smartArmTemplates().map(template => html`
                <div class="smart-arm-template ${(f.template || "manual_sensor") === template.id ? "active" : ""}"
                  @click=${() => this._patchForm({ ...this._defaultSmartArmForm(template.id), name: f.name || "" })}>
                  <div class="item-label">${this._smartArmTemplateLabel(template.id)}</div>
                  <div class="item-meta">${this._smartArmTemplateDescription(template.id)}</div>
                </div>
              `)}
            </div>
          </div>

          <div>
            <div class="actions-header">${t("recipes.smartArm.sections.source")}</div>
            <select class="ha-select" @change=${e => this._patchSmartArmSource(e.target.value)}>
              <option value="" ?selected=${!f.source_id && !f.source_entity_id}>${t("recipes.smartArm.sources.choose")}</option>
              ${sourceOptions.managed.length ? html`
                <optgroup label=${t("recipes.smartArm.sources.managed")}>
                  ${sourceOptions.managed.map(item => html`
                    <option value=${item.value} ?selected=${selectedSource === item.value}>${item.label}</option>
                  `)}
                </optgroup>
              ` : ""}
              ${sourceOptions.rf.length ? html`
                <optgroup label=${t("recipes.smartArm.sources.rfBridge")}>
                  ${sourceOptions.rf.map(item => html`
                    <option value=${item.value} ?selected=${selectedSource === item.value}>${item.label}</option>
                  `)}
                </optgroup>
              ` : ""}
              ${sourceOptions.binary.length ? html`
                <optgroup label=${t("recipes.smartArm.sources.binarySensors")}>
                  ${sourceOptions.binary.map(item => html`
                    <option value=${item.value} ?selected=${selectedSource === item.value}>${item.label}</option>
                  `)}
                </optgroup>
              ` : ""}
            </select>
            <div class="smart-arm-source-note">${t("recipes.smartArm.sourceHelp")}</div>
          </div>

          <rubise-textfield label=${t("recipes.smartArm.fields.manualEntity")}
            .value=${f.source_entity_id ?? ""}
            @input=${e => this._patchForm({
              source_kind: f.source_kind || "ha_binary_sensor",
              source_entity_id: e.target.value,
              source_id: f.source_kind === "ha_binary_sensor" ? "" : f.source_id,
            })}></rubise-textfield>

          <div>
            <div class="actions-header">${t("recipes.smartArm.sections.trigger")}</div>
            <select class="ha-select"
              @change=${e => this._patchForm({ trigger_type: e.target.value })}>
              ${SMART_ARM_TRIGGERS.map(opt => html`
                <option value=${opt.value} ?selected=${(f.trigger_type || "becomes_active") === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
            <div class="sub-note">${t("recipes.smartArm.triggerHelp")}</div>
          </div>

          ${triggerNeedsDuration ? html`
            <rubise-textfield label=${t("recipes.smartArm.fields.durationSeconds")} type="number" min="1"
              .value=${String(f.duration_seconds ?? 60)}
              @input=${e => this._patchForm({ duration_seconds: Number(e.target.value || 0) })}></rubise-textfield>
          ` : ""}
          ${triggerNeedsWindow ? html`
            <rubise-textfield label=${t("recipes.smartArm.fields.windowSeconds")} type="number" min="1"
              .value=${String(f.window_seconds ?? 120)}
              @input=${e => this._patchForm({ window_seconds: Number(e.target.value || 0) })}></rubise-textfield>
          ` : ""}

          <div>
            <div class="actions-header">${t("recipes.smartArm.sections.action")}</div>
            <select class="ha-select"
              @change=${e => this._patchForm({ alarm_action: e.target.value })}>
              ${SMART_ARM_ACTIONS.map(opt => html`
                <option value=${opt.value} ?selected=${(f.alarm_action || "arm_home") === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
            <div class="warning-box">${t("recipes.smartArm.armOnlyWarning")}</div>
          </div>

          <div class="dialog-grid">
            <rubise-textfield label=${t("recipes.smartArm.fields.delaySeconds")} type="number" min="0"
              .value=${String(f.delay_seconds ?? 0)}
              @input=${e => this._patchForm({ delay_seconds: Number(e.target.value || 0) })}></rubise-textfield>
            <div>
              <div class="param-label">${t("recipes.smartArm.fields.pinPolicy")}</div>
              <select class="ha-select"
                @change=${e => this._patchForm({ pin_policy: e.target.value })}>
                ${SMART_ARM_PIN_POLICIES.map(opt => html`
                  <option value=${opt.value} ?selected=${(f.pin_policy || "use_alarm_settings") === opt.value}>${t(opt.labelKey)}</option>
                `)}
              </select>
            </div>
          </div>
          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.smartArm.fields.allowCancel")}</span>
              <div class="sub-note">${t("recipes.smartArm.fields.allowCancelHelp")}</div>
            </div>
            <ha-switch .checked=${f.allow_cancel !== false}
              @change=${e => this._patchForm({ allow_cancel: this._switchCheckedFromEvent(e, f.allow_cancel !== false) })}></ha-switch>
          </div>

          <div>
            <div class="actions-header">${t("recipes.smartArm.sections.schedule")}</div>
            <select class="ha-select"
              @change=${e => this._patchForm({ schedule_mode: e.target.value })}>
              <option value="always" ?selected=${(f.schedule_mode || "always") === "always"}>${t("recipes.smartArm.schedule.always")}</option>
              <option value="scheduled" ?selected=${f.schedule_mode === "scheduled"}>${t("recipes.smartArm.schedule.scheduled")}</option>
              <option value="disabled" ?selected=${f.schedule_mode === "disabled"}>${t("recipes.smartArm.schedule.disabled")}</option>
            </select>
            <div class="sub-note">${t(`recipes.smartArm.scheduleHelp.${f.schedule_mode || "always"}`)}</div>
          </div>

          ${f.schedule_mode === "scheduled" ? html`
            <div class="dialog-grid">
              <rubise-textfield label=${t("recipes.smartArm.fields.from")} type="time"
                .value=${f.schedule_start ?? "22:00"}
                @input=${e => this._patchForm({ schedule_start: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("recipes.smartArm.fields.to")} type="time"
                .value=${f.schedule_end ?? "06:00"}
                @input=${e => this._patchForm({ schedule_end: e.target.value })}></rubise-textfield>
            </div>
            <div>
              <div class="param-label" style="margin-bottom:6px">${t("recipes.vacation.days")}:</div>
              <div class="days-row">
                ${DAY_IDS.map(day => html`
                  <button type="button" class="day-chip ${(f.schedule_days ?? []).includes(day) ? "active" : ""}"
                    aria-pressed=${(f.schedule_days ?? []).includes(day) ? "true" : "false"}
                    @click=${() => this._toggleSmartArmDay(day)}>${this._weekdayLabel(day)}</button>
                `)}
              </div>
            </div>
            <div class="sub-note">${t("recipes.time.automaticTimezone", { timezone: this.hass?.config?.time_zone || "UTC" })}</div>
            <div class="sub-note">${t("recipes.dialogs.overnightHelp")}</div>
          ` : ""}

          <div>
            <div class="actions-header">${t("recipes.smartArm.sections.conditions")}</div>
            <div class="field-row">
              <div>
                <span class="field-label">${t("recipes.smartArm.fields.blockTriggered")}</span>
                <div class="sub-note">${t("recipes.smartArm.fields.blockTriggeredHelp")}</div>
              </div>
              <ha-switch .checked=${f.block_when_alarm_triggered !== false}
                @change=${e => this._patchForm({ block_when_alarm_triggered: this._switchCheckedFromEvent(e, f.block_when_alarm_triggered !== false) })}></ha-switch>
            </div>
            <div class="field-row">
              <div>
                <span class="field-label">${t("recipes.smartArm.fields.blockPending")}</span>
                <div class="sub-note">${t("recipes.smartArm.fields.blockPendingHelp")}</div>
              </div>
              <ha-switch .checked=${f.block_when_pending !== false}
                @change=${e => this._patchForm({ block_when_pending: this._switchCheckedFromEvent(e, f.block_when_pending !== false) })}></ha-switch>
            </div>
            <div class="field-row">
              <div>
                <span class="field-label">${t("recipes.smartArm.fields.blockSos")}</span>
                <div class="sub-note">${t("recipes.smartArm.fields.blockSosHelp")}</div>
              </div>
              <ha-switch .checked=${f.block_when_sos_active !== false}
                @change=${e => this._patchForm({ block_when_sos_active: this._switchCheckedFromEvent(e, f.block_when_sos_active !== false) })}></ha-switch>
            </div>
            <div class="dialog-grid">
              <rubise-textfield label=${t("recipes.smartArm.fields.cooldownSeconds")} type="number" min="0"
                .value=${String(f.cooldown_seconds ?? 0)}
                @input=${e => this._patchForm({ cooldown_seconds: Number(e.target.value || 0) })}></rubise-textfield>
              <div class="field-row">
                <div>
                  <span class="field-label">${t("recipes.smartArm.fields.oncePerWindow")}</span>
                  <div class="sub-note">${t("recipes.smartArm.fields.oncePerWindowHelp")}</div>
                </div>
                <ha-switch .checked=${f.once_per_schedule_window === true}
                  @change=${e => this._patchForm({ once_per_schedule_window: this._switchCheckedFromEvent(e, f.once_per_schedule_window === true) })}></ha-switch>
              </div>
            </div>
            <rubise-textfield label=${t("recipes.smartArm.fields.disarmBlockSeconds")} type="number" min="0" max="86400"
              .value=${String(f.manual_disarm_block_seconds ?? 600)}
              @input=${e => this._patchForm({ manual_disarm_block_seconds: Number(e.target.value || 0) })}></rubise-textfield>
            <div class="sub-note">${t("recipes.smartArm.fields.disarmBlockHelp")}</div>
            ${this._renderNobodyHomeField(f)}
            ${this._renderRunOnceField(f)}
          </div>

        </div>
        <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
        <rubise-button slot="primaryAction" raised ?disabled=${this._saving} @click=${this._saveSmartArm}>
          ${this._saving ? t("common.saving") : isAdd ? t("common.add") : t("common.save")}
        </rubise-button>
      </rubise-dialog>
    `;
  }

  _renderLocationAwareSetupDialog() {
    if (this._dialog?.mode !== "location_aware_setup") return html``;
    const t = this.t || ((key) => key);
    const profiles = this._locationAwareProfiles();
    const selected = profiles.find(item => item.id === this._dialog?.profile_id) || profiles[0] || null;
    const readiness = selected ? this._locationReadinessStatus(selected) : null;
    const home = this._locationHomeZone();
    const result = this._locationGuideResult;
    const simulation = this._locationSimulationResult;
    return html`
      <rubise-dialog open icon="mdi:auto-fix" class="setup-guide-dialog" heading=${t("recipes.locationAware.setup.title")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="sub-note">${t("recipes.locationAware.setup.subtitle")}</div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.homeBoundary")}</h3>
            <p>${t("recipes.locationAware.setup.homeBoundaryIntro")}</p>
            <div class="location-map-row">
              <strong>${t("recipes.locationAware.map.currentHomeZone")}</strong>
              <div class="item-meta">
                ${home.available
                  ? `${home.name || "Home"} · ${t("recipes.locationAware.map.radius", { radius: Math.round(Number(home.radius || 0)) })}`
                  : t("recipes.locationAware.map.homeZoneNeedsAttention")}
              </div>
            </div>
            <div class="actions" style="justify-content:flex-start;margin-top:10px">
              <rubise-button outlined @click=${() => this._openHaPath("/config/zone")}>${t("recipes.locationAware.setup.openZoneSettings")}</rubise-button>
            </div>
            <ol>
              <li>${t("recipes.locationAware.setup.zoneSteps.openSettings")}</li>
              <li>${t("recipes.locationAware.setup.zoneSteps.openZones")}</li>
              <li>${t("recipes.locationAware.setup.zoneSteps.selectHome")}</li>
              <li>${t("recipes.locationAware.setup.zoneSteps.adjust")}</li>
              <li>${t("recipes.locationAware.setup.zoneSteps.save")}</li>
            </ol>
          </div>

          ${this._renderLocationMapPreview(selected)}

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.phoneTracking")}</h3>
            <p>${t("recipes.locationAware.setup.phoneTrackingIntro")}</p>
            <details open>
              <summary>${t("recipes.locationAware.setup.iphoneTitle")}</summary>
              <ul>
                <li>${t("recipes.locationAware.setup.iphoneInstall")}</li>
                <li>${t("recipes.locationAware.setup.iphoneAlways")}</li>
                <li>${t("recipes.locationAware.setup.iphonePrecise")}</li>
                <li>${t("recipes.locationAware.setup.confirmTracker")}</li>
              </ul>
            </details>
            <details>
              <summary>${t("recipes.locationAware.setup.androidTitle")}</summary>
              <ul>
                <li>${t("recipes.locationAware.setup.androidInstall")}</li>
                <li>${t("recipes.locationAware.setup.androidAlways")}</li>
                <li>${t("recipes.locationAware.setup.androidBackground")}</li>
                <li>${t("recipes.locationAware.setup.confirmTracker")}</li>
              </ul>
            </details>
            <ha-alert alert-type="info">${t("recipes.locationAware.setup.mapPrivacy")}</ha-alert>
            <ha-alert alert-type="info">${t("recipes.locationAware.setup.reliabilityRefresh")}</ha-alert>
          </div>

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.refreshTroubleshooting")}</h3>
            <p>${t("recipes.locationAware.setup.refreshTroubleshootingIntro")}</p>
            ${selected ? html`
              <div class="location-map-row">
                <strong>${t("recipes.locationAware.setup.refreshTarget")}</strong>
                <div class="item-meta">
                  ${this._locationRefreshCapabilityFor(selected).supported
                    ? `${this._locationRefreshCapabilityFor(selected).device_name || this._locationRefreshCapabilityFor(selected).device_id || selected.name} · notify.${String(this._locationRefreshCapabilityFor(selected).notify_service || "").replace(/^notify\./, "")}`
                    : t("recipes.locationAware.setup.refreshTargetUnavailable")}
                </div>
              </div>
              <div class="location-map-row" style="margin-top:8px">
                <strong>${t("recipes.locationAware.setup.refreshWatchedEntities")}</strong>
                <div class="item-meta">${this._locationRefreshWatchedEntities(selected).join(", ") || t("recipes.locationAware.setup.refreshWatchedUnavailable")}</div>
              </div>
              <p style="margin-top:10px">${t("recipes.locationAware.setup.directServiceIntro")}</p>
              <pre class="safe-json">${this._locationRefreshServiceYaml(selected)}</pre>
              <p>${t("recipes.locationAware.setup.directServiceAfter")}</p>
            ` : html`
              <p>${t("recipes.locationAware.setup.directServiceNeedsProfile")}</p>
            `}
            <details open>
              <summary>${t("recipes.locationAware.setup.androidChecklist")}</summary>
              <ul>
                <li>${t("recipes.locationAware.setup.androidAlways")}</li>
                <li>${t("recipes.locationAware.setup.androidPrecise")}</li>
                <li>${t("recipes.locationAware.setup.androidBackground")}</li>
                <li>${t("recipes.locationAware.setup.androidSingleAccurate")}</li>
                <li>${t("recipes.locationAware.setup.androidNotifications")}</li>
                <li>${t("recipes.locationAware.setup.androidBattery")}</li>
                <li>${t("recipes.locationAware.setup.androidBackgroundData")}</li>
                <li>${t("recipes.locationAware.setup.remoteAccess")}</li>
              </ul>
            </details>
            <details>
              <summary>${t("recipes.locationAware.setup.iosChecklist")}</summary>
              <ul>
                <li>${t("recipes.locationAware.setup.iphoneAlways")}</li>
                <li>${t("recipes.locationAware.setup.iphonePrecise")}</li>
                <li>${t("recipes.locationAware.setup.iosBackgroundRefresh")}</li>
                <li>${t("recipes.locationAware.setup.iosNotifications")}</li>
                <li>${t("recipes.locationAware.setup.remoteAccess")}</li>
              </ul>
            </details>
            <ha-alert alert-type="warning">${t("recipes.locationAware.setup.remoteAccessWarning")}</ha-alert>
          </div>

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.personSetup")}</h3>
            <p>${t("recipes.locationAware.setup.personIntro")}</p>
            <div class="actions" style="justify-content:flex-start">
              <rubise-button outlined @click=${() => this._openHaPath("/config/person")}>${t("recipes.locationAware.setup.openPeopleSettings")}</rubise-button>
            </div>
            <ha-alert alert-type="warning">${t("recipes.locationAware.setup.personCaution")}</ha-alert>
          </div>

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.createProfile")}</h3>
            <p>${t("recipes.locationAware.setup.createProfileIntro")}</p>
            <ul>
              <li><strong>${t("recipes.locationAware.policies.specificPerson")}:</strong> ${t("recipes.locationAware.setup.specificExample")}</li>
              <li><strong>${t("recipes.locationAware.policies.anySelected")}:</strong> ${t("recipes.locationAware.setup.anyExample")}</li>
              <li><strong>${t("recipes.locationAware.policies.everyoneSelected")}:</strong> ${t("recipes.locationAware.setup.everyoneExample")}</li>
            </ul>
            <ha-alert alert-type="warning">${t("recipes.locationAware.setup.anyWarning")}</ha-alert>
          </div>

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.safetyBehavior")}</h3>
            <p>${t("recipes.locationAware.setup.lifecycle")}</p>
            <ul>
              <li>${t("recipes.locationAware.setup.graceExplanation")}</li>
              <li>${t("recipes.locationAware.setup.alreadyArmedProtection")}</li>
              <li>${t("recipes.locationAware.setup.manualDisarmProtection")}</li>
            </ul>
          </div>

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.safeTest")}</h3>
            ${selected ? html`
              <div class="location-map-row">
                <strong>${selected.name}</strong>
                <div class="item-meta">
                  ${this._locationStatusLabel(readiness?.status)} · ${this._locationReasonDescription(readiness?.reason)}
                </div>
              </div>
              <div class="actions" style="justify-content:flex-start;margin-top:10px">
                <rubise-button raised ?disabled=${result?.pending} @click=${() => this._runLocationReadinessTest(selected)}>
                  ${t("recipes.locationAware.test.safeReadiness")}
                </rubise-button>
                <rubise-button outlined ?disabled=${simulation?.pending} @click=${() => this._simulateLocationDeparture(selected)}>
                  ${t("recipes.locationAware.test.simulateDeparture")}
                </rubise-button>
              </div>
              ${result ? html`
                <div class="setup-result">
                  <strong>${result.pending ? t("common.loading") : result.would_arm ? t("recipes.locationAware.test.wouldRequest") : t("recipes.locationAware.test.wouldNotRequest")}</strong>
                  ${result.pending ? "" : html`<div>${result.error || this._locationReasonDescription(result.reason)}</div>`}
                  <div class="item-meta">${t("recipes.locationAware.test.noAlarmActionPerformed")}</div>
                </div>
              ` : ""}
              ${simulation ? html`
                <div class="setup-result">
                  <strong>${simulation.pending ? t("common.loading") : t("recipes.locationAware.test.simulationComplete")}</strong>
                  ${simulation.pending ? "" : html`
                    <div>${simulation.would_arm ? t("recipes.locationAware.test.simulationWouldArm", { action: this._smartArmActionLabel(simulation.target_action) }) : this._locationReasonDescription(simulation.reason)}</div>
                  `}
                  <div class="item-meta">${t("recipes.locationAware.test.noAlarmActionPerformed")}</div>
                </div>
              ` : ""}
            ` : html`
              <ha-alert alert-type="warning">${t("recipes.locationAware.empty.description")}</ha-alert>
              <rubise-button raised @click=${this._openAddLocationAware}>${t("recipes.locationAware.add")}</rubise-button>
            `}
          </div>

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.realWorldTest")}</h3>
            <ol>
              <li>${t("recipes.locationAware.setup.realSteps.enableAfterSafe")}</li>
              <li>${t("recipes.locationAware.setup.realSteps.shortGrace")}</li>
              <li>${t("recipes.locationAware.setup.realSteps.disarmed")}</li>
              <li>${t("recipes.locationAware.setup.realSteps.leave")}</li>
              <li>${t("recipes.locationAware.setup.realSteps.confirm")}</li>
              <li>${t("recipes.locationAware.setup.realSteps.disarm")}</li>
              <li>${t("recipes.locationAware.setup.realSteps.noSecondArm")}</li>
            </ol>
            <ha-alert alert-type="warning">${t("recipes.locationAware.setup.realCaution")}</ha-alert>
          </div>

          <div class="setup-step">
            <h3>${t("recipes.locationAware.setup.troubleshooting")}</h3>
            ${["phoneNeverLeaves", "markerMissing", "personStaysHome", "needsAttention", "didNotArm"].map(key => html`
              <details>
                <summary>${t(`recipes.locationAware.troubleshooting.${key}.title`)}</summary>
                <p>${t(`recipes.locationAware.troubleshooting.${key}.body`)}</p>
              </details>
            `)}
          </div>

        </div>
        <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${t("common.close")}</rubise-button>
        <rubise-button slot="primaryAction" raised @click=${this._openAddLocationAware}>${t("recipes.locationAware.add")}</rubise-button>
      </rubise-dialog>
    `;
  }

  _renderLocationMapUnavailableDialog() {
    if (this._dialog?.mode !== "location_map_unavailable") return html``;
    const t = this.t || ((key) => key);
    const profile = this._locationAwareProfiles().find(item => item.id === this._dialog?.profile_id) || null;
    const home = this._locationHomeZone();
    const rows = this._locationEntityPreviewRows(profile);
    return html`
      <rubise-dialog open icon="mdi:auto-fix" heading=${t("recipes.locationAware.liveMap.title")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="sub-note">${t("recipes.locationAware.liveMap.description")}</div>
          <ha-alert alert-type="warning">${t("recipes.locationAware.liveMap.mapUnavailable")}</ha-alert>
          <ha-alert alert-type="info">${t("recipes.locationAware.liveMap.diagnosticListAvailable")}</ha-alert>

          <div class="location-map-list">
            <div class="location-map-row">
              <div>
                <strong>${t("recipes.locationAware.liveMap.homeZone")}</strong>
                <div class="item-meta">
                  ${home.available
                    ? `${home.name || "Home"} · ${t("recipes.locationAware.map.radius", { radius: Math.round(Number(home.radius || 0)) })}`
                    : t("recipes.locationAware.map.homeZoneNeedsAttention")}
                </div>
              </div>
              <span class="pill ${home.available ? "pill-ok" : "pill-warn"}">
                ${home.available ? t("recipes.locationAware.liveMap.available") : t("recipes.locationAware.liveMap.needsAttention")}
              </span>
            </div>
            ${rows.length ? rows.map(row => html`
              <div class="location-map-row">
                <div>
                  <strong>${row.name}</strong>
                  <div class="item-meta">${row.entity_id} · ${row.state || "unknown"}</div>
                </div>
                <span class="pill ${row.coordinates_available ? "pill-ok" : "pill-info"}">
                  ${row.coordinates_available ? t("recipes.locationAware.liveMap.coordinatesAvailable") : t("recipes.locationAware.liveMap.coordinatesUnavailable")}
                </span>
              </div>
            `) : html`
              <div class="location-map-row item-meta">${t("recipes.locationAware.map.noSelectedTrackers")}</div>
            `}
          </div>

          <ha-alert alert-type="info">${t("recipes.locationAware.liveMap.notStored")}</ha-alert>
        </div>
        <rubise-button slot="secondaryAction" outlined @click=${() => this._openLocationMapDialog(profile)}>${t("recipes.locationAware.liveMap.retryRenderer")}</rubise-button>
        <rubise-button slot="primaryAction" @click=${this._closeDialog}>${t("common.close")}</rubise-button>
      </rubise-dialog>
    `;
  }

  _renderPhoneDepartureHistoryDetailDialog() {
    if (this._dialog?.mode !== "phone_departure_history_detail") return html``;
    const t = this.t || ((key) => key);
    const record = this._dialog?.record || {};
    const coordinate = record.coordinate_snapshot || null;
    const extra = record.extra && Object.keys(record.extra || {}).length
      ? JSON.stringify(record.extra, null, 2)
      : "";
    const params = record.summary_params && Object.keys(record.summary_params || {}).length
      ? JSON.stringify(record.summary_params, null, 2)
      : "";
    return html`
      <rubise-dialog open icon="mdi:auto-fix" heading=${t("recipes.locationAware.history.detailTitle")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._dialog.loading ? html`<div class="empty-row">${t("common.loading")}</div>` : ""}
          ${this._dialog.error ? html`<ha-alert alert-type="warning">${this._dialog.error}</ha-alert>` : ""}
          <div class="history-detail-grid">
            <div class="history-detail-card">
              <div class="param-label">${t("recipes.locationAware.history.detail.event")}</div>
              <strong>${this._phoneDepartureHistoryEventLabel(record)}</strong>
              <div class="sub-note">${record.event_type || ""}</div>
            </div>
            <div class="history-detail-card">
              <div class="param-label">${t("recipes.locationAware.history.detail.time")}</div>
              <strong>${this._phoneDepartureHistoryTime(record.created_at)}</strong>
            </div>
            <div class="history-detail-card">
              <div class="param-label">${t("recipes.locationAware.history.detail.outcome")}</div>
              <span class="pill ${record.outcome === "success" ? "pill-ok" : record.outcome === "failure" || record.outcome === "blocked" ? "pill-err" : record.outcome === "cancelled" ? "pill-warn" : "pill-info"}">
                ${t(`recipes.locationAware.history.outcomes.${record.outcome || "info"}`)}
              </span>
            </div>
            <div class="history-detail-card">
              <div class="param-label">${t("recipes.locationAware.history.detail.profile")}</div>
              <strong>${record.profile_name || t("recipes.locationAware.history.unknownProfile")}</strong>
              <div class="sub-note">${record.profile_id || ""}</div>
            </div>
            <div class="history-detail-card">
              <div class="param-label">${t("recipes.locationAware.history.detail.entity")}</div>
              <strong>${record.entity_name || record.entity_id || t("common.unknown")}</strong>
              <div class="sub-note">${record.entity_id || ""}</div>
            </div>
            <div class="history-detail-card">
              <div class="param-label">${t("recipes.locationAware.history.detail.state")}</div>
              <strong>${record.old_state || "?"} -> ${record.new_state || "?"}</strong>
            </div>
            <div class="history-detail-card">
              <div class="param-label">${t("recipes.locationAware.history.detail.category")}</div>
              <strong>${t(`recipes.locationAware.history.categories.${record.category || "system"}`)}</strong>
            </div>
            <div class="history-detail-card">
              <div class="param-label">${t("recipes.locationAware.history.detail.detailLevel")}</div>
              <strong>${t(`recipes.locationAware.history.detailLevels.${record.detail_level || "summary"}`)}</strong>
            </div>
          </div>
          <div class="history-detail-card">
            <div class="param-label">${t("recipes.locationAware.history.detail.reason")}</div>
            <div>${record.reason || t("recipes.locationAware.history.noReason")}</div>
          </div>
          <div class="history-detail-card">
            <div class="param-label">${t("recipes.locationAware.history.detail.coordinates")}</div>
            ${coordinate ? html`
              <div>${t(`recipes.locationAware.history.coordinatePolicies.${coordinate.policy || "none"}`)}</div>
              <div class="sub-note">
                ${t("recipes.locationAware.history.coordinateSnapshotVisible")}
                ${coordinate.accuracy_meters != null ? html` · ${t("recipes.locationAware.liveMap.accuracy", { meters: coordinate.accuracy_meters })}` : ""}
              </div>
              <pre class="safe-json">${JSON.stringify(coordinate, null, 2)}</pre>
              <div class="actions">
                <rubise-button outlined @click=${() => {
                  const snapshot = {
                    coordinate_snapshot: coordinate,
                    entity_id: record.entity_id,
                    name: record.entity_name || record.entity_id,
                    state: record.new_state || record.old_state || "unknown",
                    created_at: record.created_at,
                  };
                  this._closeDialog();
                  this._openLocationMapDialog(null, snapshot);
                }}>${t("recipes.locationAware.history.viewOnMap")}</rubise-button>
              </div>
            ` : html`
              <div>${t("recipes.locationAware.history.coordinatesHidden")}</div>
              <div class="sub-note">${t("recipes.locationAware.history.coordinatesHiddenHelp")}</div>
            `}
          </div>
          ${params ? html`
            <div>
              <div class="param-label">${t("recipes.locationAware.history.detail.safeSummaryParams")}</div>
              <pre class="safe-json">${params}</pre>
            </div>
          ` : ""}
          ${extra ? html`
            <div>
              <div class="param-label">${t("recipes.locationAware.history.detail.safeDiagnostics")}</div>
              <pre class="safe-json">${extra}</pre>
            </div>
          ` : ""}
          <ha-alert alert-type="info">${t("recipes.locationAware.history.detail.privacyNote")}</ha-alert>
        </div>
        <rubise-button slot="primaryAction" @click=${this._closeDialog}>${t("common.close")}</rubise-button>
      </rubise-dialog>
    `;
  }

  _renderLocationAwareDialog() {
    const isAdd = this._dialog?.mode === "location_aware_add";
    const isEdit = this._dialog?.mode === "location_aware_edit";
    if (!isAdd && !isEdit) return html``;
    const f = this._form || {};
    const t = this.t || ((key) => key);
    const presenceOptions = this._presenceOptions();
    const notificationDevices = this._notificationDeviceOptions();
    const notificationGroups = this._notificationGroupOptions();
    const users = this._userOptions();
    const quickArm = (f.behavior || "auto_arm") === "quick_arm_prompt";
    const needsNotificationRoute = ["auto_arm", "quick_arm_prompt"].includes(f.behavior || "auto_arm");
    const notificationTarget = this._normalizeLocationNotificationTarget(f.notification_target, f.quick_arm_device_id || "");
    const noPinQuickArm = quickArm && (f.quick_arm_authentication || "pin_required") === "no_pin";
    return html`
      <rubise-dialog open icon="mdi:auto-fix" heading=${isAdd ? t("recipes.locationAware.dialog.add") : t("recipes.locationAware.dialog.edit")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="sub-note">${t("recipes.locationAware.dialog.subtitle")}</div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}

          <rubise-textfield label=${t("recipes.locationAware.fields.name")} autofocus
            .value=${f.name ?? ""}
            @input=${e => this._patchForm({ name: e.target.value })}></rubise-textfield>

          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.vacation.enabled")}</span>
              <div class="sub-note">${t("recipes.locationAware.fields.enabledHelp")}</div>
            </div>
            <ha-switch .checked=${f.enabled !== false}
              @change=${e => this._patchForm({ enabled: this._switchCheckedFromEvent(e, f.enabled !== false) })}></ha-switch>
          </div>

          <div>
            <div class="actions-header">${t("recipes.locationAware.sections.departure")}</div>
            <div class="param-label">${t("recipes.locationAware.fields.triggerPolicy")}</div>
            <select class="ha-select" @change=${e => this._patchForm({ trigger_policy: e.target.value })}>
              ${LOCATION_AWARE_POLICIES.map(opt => html`
                <option value=${opt.value} ?selected=${(f.trigger_policy || "specific_person") === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
            <div class="sub-note">${t("recipes.locationAware.policyHelp")}</div>
          </div>

          <div>
            <div class="param-label">${t("recipes.locationAware.fields.entities")}</div>
            ${presenceOptions.length ? html`
              <div class="location-entity-grid">
                ${presenceOptions.map(option => html`
                  <label class="location-entity-option">
                    <input type="checkbox" .checked=${(f.entities || []).includes(option.entity_id)}
                      @change=${() => this._toggleLocationEntity(option.entity_id)}>
                    <span>
                      <strong>${option.name || option.entity_id}</strong>
                      <div class="sub-note">${option.entity_id} · ${option.state || t("common.unknown")}</div>
                    </span>
                  </label>
                `)}
              </div>
            ` : html`<ha-alert alert-type="warning">${t("recipes.locationAware.noPresenceEntities")}</ha-alert>`}
          </div>

          ${f.trigger_policy === "specific_person" ? html`
            <div>
              <div class="param-label">${t("recipes.locationAware.fields.primaryEntity")}</div>
              <select class="ha-select" @change=${e => this._patchForm({ primary_entity: e.target.value })}>
                ${(f.entities || []).map(entityId => html`
                  <option value=${entityId} ?selected=${(f.primary_entity || "") === entityId}>${this._presenceLabel(entityId)}</option>
                `)}
              </select>
            </div>
          ` : ""}

          <div>
            <div class="actions-header">${t("recipes.locationAware.sections.armRequest")}</div>
            <div class="param-label">${t("recipes.locationAware.fields.behavior")}</div>
            <select class="ha-select" @change=${e => this._patchForm({ behavior: e.target.value })}>
              ${LOCATION_AWARE_BEHAVIORS.map(opt => html`
                <option value=${opt.value} ?selected=${(f.behavior || "auto_arm") === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
            <div class="sub-note">${t("recipes.locationAware.behavior.help")}</div>
          </div>

          <div>
            <div class="param-label">${t("recipes.locationAware.fields.targetArmMode")}</div>
            <select class="ha-select" @change=${e => this._patchForm({ target_action: e.target.value })}>
              ${SMART_ARM_ACTIONS.map(opt => html`
                <option value=${opt.value} ?selected=${(f.target_action || "arm_away") === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
            <div class="warning-box" style="margin-top:10px">${t("recipes.locationAware.armOnlyWarning")}</div>
          </div>

          ${needsNotificationRoute ? html`
            <div class="settings-subsection">
              <div class="actions-header">${t("recipes.locationAware.notificationRouting.title")}</div>
              <div class="sub-note">${t("recipes.locationAware.notificationRouting.description")}</div>
              <div class="param-label">${t("recipes.locationAware.fields.primaryNotificationTarget")}</div>
              ${notificationDevices.length ? html`
                <div class="location-entity-grid">
                  ${notificationDevices.map(device => html`
                    <label class="location-entity-option">
                      <input type="checkbox"
                        .checked=${(notificationTarget.devices || []).includes(device.id)}
                        @change=${e => this._toggleLocationNotificationTarget("devices", device.id, e.target.checked)}>
                      <span>
                        <strong>${device.name}</strong>
                        <div class="sub-note">${device.id}${device.enabled ? "" : ` · ${t("recipes.smartArm.disabled")}`}</div>
                      </span>
                    </label>
                  `)}
                </div>
              ` : html`<ha-alert alert-type="warning">${t("recipes.locationAware.noNotificationDestination")}</ha-alert>`}

              ${notificationGroups.length ? html`
                <div class="param-label" style="margin-top:12px">${t("recipes.locationAware.fields.notificationGroups")}</div>
                <div class="location-entity-grid">
                  ${notificationGroups.map(group => html`
                    <label class="location-entity-option">
                      <input type="checkbox"
                        .checked=${(notificationTarget.groups || []).includes(group.id)}
                        @change=${e => this._toggleLocationNotificationTarget("groups", group.id, e.target.checked)}>
                      <span>
                        <strong>${group.name}</strong>
                        <div class="sub-note">${group.enabledCount}/${group.memberCount} ${t("recipes.locationAware.notificationRouting.enabledDevices")}</div>
                      </span>
                    </label>
                  `)}
                </div>
              ` : ""}
              ${!this._locationTargetHasSelection(notificationTarget) ? html`
                <ha-alert alert-type="warning">${t("recipes.locationAware.notificationRouting.required")}</ha-alert>
              ` : ""}
              <div class="sub-note">${t("recipes.locationAware.notificationRouting.help")}</div>
            </div>
          ` : ""}

          ${quickArm ? html`
            <div class="settings-subsection">
              <div class="actions-header">${t("recipes.locationAware.quickArm.title")}</div>
              <div class="sub-note">${t("recipes.locationAware.quickArm.description")}</div>
              <div class="param-label">${t("recipes.locationAware.fields.quickArmAuthentication")}</div>
              <select class="ha-select" @change=${e => this._patchForm({ quick_arm_authentication: e.target.value })}>
                ${LOCATION_AWARE_QUICK_ARM_AUTH.map(opt => html`
                  <option value=${opt.value} ?selected=${(f.quick_arm_authentication || "pin_required") === opt.value}>${t(opt.labelKey)}</option>
                `)}
              </select>

              ${noPinQuickArm ? html`
                <ha-alert alert-type="warning">${t("recipes.locationAware.quickArm.noPinWarning")}</ha-alert>
                <div class="param-label">${t("recipes.locationAware.fields.assignedUser")}</div>
                <select class="ha-select" @change=${e => this._patchForm({ assigned_user_id: e.target.value })}>
                  <option value="" ?selected=${!f.assigned_user_id}>${t("recipes.locationAware.fields.chooseUser")}</option>
                  ${users.map(user => html`
                    <option value=${user.id} ?selected=${(f.assigned_user_id || "") === user.id}>
                      ${user.name}${user.enabled ? "" : ` · ${t("recipes.smartArm.disabled")}`}
                    </option>
                  `)}
                </select>
                <div class="sub-note">${t("recipes.locationAware.fields.assignedUserHelp")}</div>
                <label class="location-entity-option">
                  <input type="checkbox" .checked=${f.no_pin_acknowledged === true}
                    @change=${e => this._patchForm({ no_pin_acknowledged: e.target.checked })}>
                  <span>${t("recipes.locationAware.quickArm.noPinAck")}</span>
                </label>
              ` : ""}
            </div>
          ` : ""}

          <div class="settings-subsection">
            <div class="actions-header">${t("recipes.locationAware.confirmation.title")}</div>
            <div class="sub-note">${t("recipes.locationAware.confirmation.description")}</div>
            <select class="ha-select" @change=${e => this._patchForm(locationConfirmationPatch(e.target.value, f.confirmation_targets))}>
              ${LOCATION_AWARE_CONFIRMATION_ROUTES
                .filter(opt => !opt.needsTargets || (f.confirmation_targets || []).length > 0)
                .map(opt => html`
                <option value=${opt.value} ?selected=${locationConfirmationChoice(f.confirmation_route, f.confirmation_targets) === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
            <div class="param-label" style="margin-top:12px">${t("recipes.locationAware.fields.blockedResultRoute")}</div>
            <select class="ha-select" @change=${e => this._patchForm({ blocked_result_route: e.target.value })}>
              ${LOCATION_AWARE_BLOCKED_ROUTES.map(opt => html`
                <option value=${opt.value} ?selected=${(f.blocked_result_route || "off") === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
          </div>

          <div class="dialog-grid">
            <rubise-textfield label=${t("recipes.locationAware.fields.graceMinutes")} type="number" min="0" max="60"
              .value=${String(f.grace_minutes ?? 5)}
              @input=${e => this._patchForm({ grace_minutes: Number(e.target.value || 0) })}></rubise-textfield>
            <rubise-textfield label=${t("recipes.locationAware.fields.recentUpdateHours")} type="number" min="1" max="168"
              .value=${String(f.recent_update_hours ?? 24)}
              @input=${e => this._patchForm({ recent_update_hours: Number(e.target.value || 24) })}></rubise-textfield>
          </div>

          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.locationAware.fields.graceRadiusEnabled")}</span>
              <div class="sub-note">${t("recipes.locationAware.fields.graceRadiusHelp")}</div>
            </div>
            <ha-switch .checked=${f.grace_radius_enabled === true}
              @change=${e => this._patchForm({ grace_radius_enabled: this._switchCheckedFromEvent(e, f.grace_radius_enabled !== true) })}></ha-switch>
          </div>
          ${f.grace_radius_enabled === true ? html`
            <div class="location-grace-radius-grid">
              <rubise-textfield label=${t("recipes.locationAware.fields.graceRadiusDistance")} type="number" min="0"
                max=${(f.grace_radius_unit || "m") === "ft" ? "16400" : "5000"}
                .value=${String(f.grace_radius_distance ?? 0)}
                @input=${e => this._patchForm({ grace_radius_distance: Number(e.target.value || 0) })}></rubise-textfield>
              <div>
                <div class="param-label">${t("recipes.locationAware.fields.graceRadiusUnit")}</div>
                <select class="ha-select" @change=${e => this._patchForm({ grace_radius_unit: e.target.value })}>
                  <option value="m" ?selected=${(f.grace_radius_unit || "m") !== "ft"}>${t("recipes.locationAware.units.meters")}</option>
                  <option value="ft" ?selected=${(f.grace_radius_unit || "m") === "ft"}>${t("recipes.locationAware.units.feet")}</option>
                </select>
              </div>
            </div>
          ` : ""}

          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.locationAware.fields.requireRecentUpdate")}</span>
              <div class="sub-note">${t("recipes.locationAware.fields.requireRecentUpdateHelp")}</div>
            </div>
            <ha-switch .checked=${f.require_recent_update !== false}
              @change=${e => this._patchForm({ require_recent_update: this._switchCheckedFromEvent(e, f.require_recent_update !== false) })}></ha-switch>
          </div>

          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.locationAware.fields.requireConfirmedLocation")}</span>
              <div class="sub-note">${t("recipes.locationAware.fields.requireConfirmedLocationHelp")}</div>
            </div>
            <ha-switch .checked=${f.require_confirmed_location !== false}
              @change=${e => this._patchForm({ require_confirmed_location: this._switchCheckedFromEvent(e, f.require_confirmed_location !== false) })}></ha-switch>
          </div>

          <div class="settings-subsection">
            <div class="actions-header">${t("recipes.locationAware.reliability.title")}</div>
            <div class="sub-note">${t("recipes.locationAware.reliability.description")}</div>
            <div class="field-row">
              <div>
                <span class="field-label">${t("recipes.locationAware.reliability.staleHomeVerification")}</span>
                <div class="sub-note">${t("recipes.locationAware.reliability.staleHomeHelp")}</div>
              </div>
              <ha-switch
                .checked=${f.location_reliability?.stale_home_verification_enabled === true}
                @change=${e => this._patchLocationReliability({ stale_home_verification_enabled: this._switchCheckedFromEvent(e, f.location_reliability?.stale_home_verification_enabled === true) })}></ha-switch>
            </div>
            ${f.location_reliability?.stale_home_verification_enabled === true ? html`
              <div class="location-reliability-grid">
                <rubise-textfield
                  label=${t("recipes.locationAware.reliability.maxHomeAgeMinutes")}
                  type="number"
                  min="5"
                  max="1440"
                  .value=${String(Math.round(Number(f.location_reliability?.maximum_home_update_age_seconds || 1800) / 60))}
                  @input=${e => this._patchLocationReliability({ maximum_home_update_age_seconds: Math.max(5, Number(e.target.value || 30)) * 60 })}></rubise-textfield>
                <rubise-textfield
                  label=${t("recipes.locationAware.reliability.minRefreshIntervalMinutes")}
                  type="number"
                  min="5"
                  max="1440"
                  .value=${String(Math.round(Number(f.location_reliability?.minimum_refresh_interval_seconds || 3600) / 60))}
                  @input=${e => this._patchLocationReliability({ minimum_refresh_interval_seconds: Math.max(5, Number(e.target.value || 60)) * 60 })}></rubise-textfield>
                <rubise-textfield
                  label=${t("recipes.locationAware.reliability.responseWindowSeconds")}
                  type="number"
                  min="30"
                  max="300"
                  .value=${String(Number(f.location_reliability?.refresh_response_window_seconds || 60))}
                  @input=${e => this._patchLocationReliability({ refresh_response_window_seconds: Number(e.target.value || 60) })}></rubise-textfield>
                <rubise-textfield
                  label=${t("recipes.locationAware.reliability.lateWindowMinutes")}
                  type="number"
                  min="5"
                  max="60"
                  .value=${String(Math.round(Number(f.location_reliability?.late_refresh_response_window_seconds || 900) / 60))}
                  @input=${e => this._patchLocationReliability({ late_refresh_response_window_seconds: Math.max(5, Number(e.target.value || 15)) * 60 })}></rubise-textfield>
              </div>
              <div class="field-row">
                <div>
                  <span class="field-label">${t("recipes.locationAware.reliability.wifiHint")}</span>
                  <div class="sub-note">${t("recipes.locationAware.reliability.wifiHintHelp")}</div>
                </div>
                <ha-switch
                  .checked=${f.location_reliability?.wifi_departure_hint_enabled === true}
                  @change=${e => this._patchLocationReliability({ wifi_departure_hint_enabled: this._switchCheckedFromEvent(e, f.location_reliability?.wifi_departure_hint_enabled === true) })}></ha-switch>
              </div>
              ${f.location_reliability?.wifi_departure_hint_enabled === true ? html`
                <rubise-textfield
                  label=${t("recipes.locationAware.reliability.wifiStatusEntity")}
                  .value=${f.location_reliability?.wifi_status_entity_id || ""}
                  @input=${e => this._patchLocationReliability({ wifi_status_entity_id: e.target.value })}></rubise-textfield>
                <ha-alert alert-type="info">${t("recipes.locationAware.reliability.wifiHintNotice")}</ha-alert>
              ` : ""}
              <div class="location-entity-grid">
                <label class="location-entity-option">
                  <input type="checkbox"
                    .checked=${f.location_reliability?.notify_on_stale === true}
                    @change=${e => this._patchLocationReliability({ notify_on_stale: e.target.checked })}>
                  <span>${t("recipes.locationAware.reliability.notifyOnStale")}</span>
                </label>
                <label class="location-entity-option">
                  <input type="checkbox"
                    .checked=${f.location_reliability?.notify_on_refresh_failure === true}
                    @change=${e => this._patchLocationReliability({ notify_on_refresh_failure: e.target.checked })}>
                  <span>${t("recipes.locationAware.reliability.notifyOnRefreshFailure")}</span>
                </label>
                <label class="location-entity-option">
                  <input type="checkbox"
                    .checked=${f.location_reliability?.notify_on_recovery === true}
                    @change=${e => this._patchLocationReliability({ notify_on_recovery: e.target.checked })}>
                  <span>${t("recipes.locationAware.reliability.notifyOnRecovery")}</span>
                </label>
              </div>
            ` : ""}
          </div>

          <div class="settings-subsection">
            <div class="actions-header">${t("recipes.locationAware.history.profileSection")}</div>
            <div class="sub-note">${t("recipes.locationAware.history.profileSectionHelp")}</div>
            <div class="field-row">
              <div>
                <span class="field-label">${t("recipes.locationAware.history.profileDetailedUpdates")}</span>
                <div class="sub-note">${t("recipes.locationAware.history.profileDetailedUpdatesHelp")}</div>
              </div>
              <ha-switch
                .checked=${f.activity_history?.record_detailed_updates === true}
                @change=${e => this._patchLocationActivityHistory({ record_detailed_updates: this._switchCheckedFromEvent(e, f.activity_history?.record_detailed_updates === true) })}></ha-switch>
            </div>
            <div>
              <div class="param-label">${t("recipes.locationAware.history.profileCoordinatePolicy")}</div>
              <select class="ha-select" @change=${e => this._patchLocationActivityHistory({ coordinate_policy: e.target.value })}>
                ${LOCATION_AWARE_COORDINATE_POLICIES.map(policy => html`
                  <option value=${policy} ?selected=${(f.activity_history?.coordinate_policy || "global") === policy}>
                    ${t(`recipes.locationAware.history.coordinatePolicies.${policy}`)}
                  </option>
                `)}
              </select>
              <div class="sub-note">${t("recipes.locationAware.history.profileCoordinatePolicyHelp")}</div>
            </div>
          </div>

          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.locationAware.fields.manualDisarmSuppression")}</span>
              <div class="sub-note">${t("recipes.locationAware.fields.manualDisarmSuppressionHelp")}</div>
            </div>
            <ha-switch .checked=${f.manual_disarm_suppression !== false}
              @change=${e => this._patchForm({ manual_disarm_suppression: this._switchCheckedFromEvent(e, f.manual_disarm_suppression !== false) })}></ha-switch>
          </div>

          <div>
            <div class="actions-header">${t("recipes.locationAware.sections.conditions")}</div>
            <div class="sub-note">${t("recipes.locationAware.conditions.help")}</div>
            ${(f.conditions || []).map((condition, index) => html`
              <div class="location-condition-row">
                <rubise-textfield label=${t("recipes.locationAware.conditions.entity")}
                  .value=${condition.entity_id || ""}
                  @input=${e => this._patchLocationCondition(index, { entity_id: e.target.value })}></rubise-textfield>
                <div>
                  <div class="param-label">${t("recipes.locationAware.conditions.operator")}</div>
                  <select class="ha-select" @change=${e => this._patchLocationCondition(index, { operator: e.target.value })}>
                    ${LOCATION_AWARE_CONDITION_OPERATORS.map(opt => html`
                      <option value=${opt.value} ?selected=${(condition.operator || "state_equals") === opt.value}>${t(opt.labelKey)}</option>
                    `)}
                  </select>
                </div>
                <rubise-textfield label=${t("recipes.locationAware.conditions.value")}
                  .value=${condition.value || ""}
                  @input=${e => this._patchLocationCondition(index, { value: e.target.value })}></rubise-textfield>
                <button class="icon-button danger" title=${t("common.delete")} @click=${() => this._deleteLocationCondition(index)}>
                  <ha-icon icon="mdi:close"></ha-icon>
                </button>
              </div>
            `)}
            <rubise-button outlined @click=${this._addLocationCondition}>${t("recipes.locationAware.conditions.add")}</rubise-button>
          </div>

          ${this._renderDepartureSystemFields(f)}

          <ha-alert alert-type="warning">${t("recipes.locationAware.safetyAckText")}</ha-alert>
          <label class="location-entity-option">
            <input type="checkbox" .checked=${f.safety_acknowledged === true}
              @change=${e => this._patchForm({ safety_acknowledged: e.target.checked })}>
            <span>${t("recipes.locationAware.fields.safetyAcknowledged")}</span>
          </label>

        </div>
        <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
        <rubise-button slot="primaryAction" raised ?disabled=${this._saving} @click=${this._saveLocationAware}>
          ${this._saving ? t("common.saving") : isAdd ? t("common.add") : t("common.save")}
        </rubise-button>
      </rubise-dialog>
    `;
  }

  // ── Alarm Reactions ───────────────────────────────────────────────

  _openAddReaction() {
    this._dialog = { mode: "reaction_add" };
    this._form = {
      label: "", trigger_states: ["triggered"], sensor_alert_rule_ids: [], actions: [newAction()],
      run_once: false, cooldown_minutes: 0, delay_seconds: 0, days: [...DAY_IDS],
      limit_window: false, window_start: "22:00", window_end: "06:00",
      mode_filter: { mode: "always", modes: [] },
    };
    this._error = null;
    this._saving = false;
  }

  _openEditReaction(rxn) {
    this._dialog = { mode: "reaction_edit", id: rxn.id };
    const storedActions = rxn.actions || (rxn.action ? [rxn.action] : [newAction()]);
    this._form = {
      label:          rxn.label ?? "",
      trigger_states: rxn.trigger_states ?? [],
      sensor_alert_rule_ids: [...(rxn.sensor_alert_rule_ids ?? [])],
      actions:        storedActions.map(actionFromStorage),
      run_once:       rxn.run_once === true,
      cooldown_minutes: Math.round((rxn.cooldown_seconds || 0) / 60),
      delay_seconds:  rxn.delay_seconds || 0,
      days:           rxn.days?.length ? [...rxn.days] : [...DAY_IDS],
      limit_window:   Boolean(rxn.time_window?.start),
      window_start:   rxn.time_window?.start || "22:00",
      window_end:     rxn.time_window?.end || "06:00",
      mode_filter:    rxn.mode_filter || { mode: "always", modes: [] },
    };
    this._error = null;
    this._saving = false;
  }

  _saveReaction() {
    if (this._saving) return;
    const f = this._form;
    if (!f.label.trim())            { this._error = (this.t || ((key) => key))("sensors.validation.labelRequired"); return; }
    if (!f.trigger_states?.length && !f.sensor_alert_rule_ids?.length) {
      this._error = (this.t || ((key) => key))("recipes.validation.triggerRequired");
      return;
    }
    const actionErr = this._validateActions();
    if (actionErr) { this._error = actionErr; return; }
    let storedActions;
    try {
      storedActions = f.actions.map(actionToStorage);
    } catch {
      this._error = (this.t || ((key) => key))("recipes.validation.invalidJson");
      return;
    }

    const existing = (this.config?.sensor_manager?.recipes?.alarm_reactions ?? [])
      .find(r => r.id === this._dialog.id) || {};
    const id = this._dialog.id ?? uuid();
    this._dialog = { ...this._dialog, id };
    const t = this.t || ((key) => key);
    if (!f.days?.length) { this._error = t("recipes.validation.daysRequired"); return; }
    const cooldown = Number(f.cooldown_minutes || 0);
    const delay = Number(f.delay_seconds || 0);
    if (!Number.isInteger(cooldown) || cooldown < 0 || cooldown > 1440) { this._error = t("recipes.errors.invalid_cooldown_seconds"); return; }
    if (!Number.isInteger(delay) || delay < 0 || delay > 3600) { this._error = t("recipes.errors.invalid_delay_seconds"); return; }
    if (f.limit_window && (!f.window_start || !f.window_end || f.window_start === f.window_end)) {
      this._error = t("recipes.errors.invalid_time_window");
      return;
    }
    const record = {
      id,
      label:          f.label.trim(),
      enabled:        existing.enabled !== false,
      trigger_states: f.trigger_states ?? [],
      ...(f.sensor_alert_rule_ids?.length ? { sensor_alert_rule_ids: [...f.sensor_alert_rule_ids] } : {}),
      actions:        storedActions,
      run_once:       f.run_once === true,
      cooldown_seconds: cooldown * 60,
      delay_seconds:  delay,
      days:           f.days,
      ...(f.limit_window ? { time_window: { start: f.window_start, end: f.window_end } } : {}),
      mode_filter:    f.mode_filter || { mode: "always", modes: [] },
    };
    this._saveRecipeRecord("alarm_reactions", record);
  }

  _toggleReactionEnabled(rxn) {
    this._setRecipeEnabled("alarm_reactions", rxn);
  }

  _deleteReaction(rxn) {
    this._deleteRecipeRecord("alarm_reactions", rxn);
  }

  // ── Vacation Schedules ────────────────────────────────────────────

  _openAddSchedule() {
    this._dialog = { mode: "schedule_add" };
    this._form = {
      name: "",
      enabled: true,
      manual_on: false,
      only_when_armed_vacation: true,
      start_time: "07:00",
      end_time: "23:00",
      days: [...DAY_IDS],
      actions: [newAction()],
      end_actions: [],
      limit_dates: false,
      start_date: "",
      end_date: "",
      random_offset_minutes: 0,
    };
    this._error = null;
    this._saving = false;
  }

  _openEditSchedule(sched) {
    this._dialog = { mode: "schedule_edit", id: sched.id };
    const storedActions = this._scheduleStartActions(sched);
    const storedEndActions = this._scheduleEndActions(sched);
    this._form = {
      name: this._scheduleName(sched),
      enabled: sched.enabled !== false,
      manual_on: sched.manual_on === true || sched.manual_active === true,
      only_when_armed_vacation: sched.only_when_armed_vacation === true,
      start_time: sched.start_time || (sched.on_time ?? "07:00:00").slice(0, 5),
      end_time: sched.end_time || (sched.off_time ?? "23:00:00").slice(0, 5),
      days: this._scheduleDays(sched).length ? this._scheduleDays(sched) : [...DAY_IDS],
      actions: (storedActions.length ? storedActions : [newAction()]).map(actionFromStorage),
      end_actions: storedEndActions.map(actionFromStorage),
      limit_dates: Boolean(sched.date_range?.start_date),
      start_date: sched.date_range?.start_date || "",
      end_date: sched.date_range?.end_date || "",
      random_offset_minutes: sched.random_offset_minutes || 0,
    };
    this._error = null;
    this._saving = false;
  }

  _saveSchedule() {
    if (this._saving) return;
    const f = this._form;
    const t = this.t || ((key) => key);
    if (!f.name?.trim())        { this._error = t("recipes.vacation.validation.nameRequired"); return; }
    if (!f.days?.length)        { this._error = t("recipes.vacation.validation.daysRequired"); return; }
    if (!f.start_time)          { this._error = t("recipes.vacation.validation.invalidTime"); return; }
    const actionErr = this._validateActions();
    if (actionErr) {
      this._error = actionErr;
      return;
    }
    let storedActions;
    let storedEndActions = [];
    try {
      storedActions = f.actions.map(actionToStorage);
      storedEndActions = (f.end_actions || []).map(actionToStorage);
    } catch {
      this._error = t("recipes.validation.invalidJson");
      return;
    }
    const endActionErr = this._validateActionList(f.end_actions || [], { optional: true });
    if (endActionErr) { this._error = endActionErr; return; }
    if (f.limit_dates && (!f.start_date || !f.end_date || f.end_date < f.start_date)) {
      this._error = t("recipes.errors.invalid_date_range");
      return;
    }
    const offset = Number(f.random_offset_minutes || 0);
    if (!Number.isInteger(offset) || offset < 0 || offset > 60) {
      this._error = t("recipes.errors.invalid_random_offset");
      return;
    }

    // Without end actions the server switches the same devices off again. It
    // can't undo a scene, a script, an event or a toggle, so those need one.
    const generateEnd = Boolean(f.end_time) && !storedEndActions.length;
    if (generateEnd && !storedActions.every(canSwitchBack)) {
      this._error = t("recipes.issues.no_end_action");
      return;
    }

    const record = {
      id: this._dialog.id ?? uuid(),
      name: f.name.trim(),
      enabled: f.enabled !== false,
      manual_on: f.manual_on === true,
      only_when_armed_vacation: f.only_when_armed_vacation === true,
      days: f.days,
      start_time: f.start_time,
      end_time: f.end_time || null,
      start_actions: storedActions,
      ...(generateEnd ? {} : { end_actions: f.end_time ? storedEndActions : [] }),
      ...(f.limit_dates ? { date_range: { start_date: f.start_date, end_date: f.end_date } } : {}),
      random_offset_minutes: offset,
    };
    this._dialog = { ...this._dialog, id: record.id };
    this._saveRecipeRecord("vacation_schedules", record);
  }

  _toggleScheduleEnabled(sched) {
    this._setRecipeEnabled("vacation_schedules", sched);
  }

  _toggleScheduleManual(sched) {
    const current = sched.manual_on === true || sched.manual_active === true;
    this._recipeMutation("vacation_schedules", "set_manual", {
      id: sched.id,
      values: { manual_on: !current },
      onError: error => { this._error = this._saveErrorMessage(error); },
    });
  }

  _deleteSchedule(sched) {
    this._deleteRecipeRecord("vacation_schedules", sched);
  }

  // ── Action Schedules ─────────────────────────────────────────────

  _openAddActionSchedule() {
    this._dialog = { mode: "action_schedule_add" };
    this._form = {
      name: "",
      enabled: true,
      start_time: "23:00",
      end_time: "",
      days: [...DAY_IDS],
      mode_filter: { mode: "always", modes: [] },
      actions: [newAction()],
      end_actions: [],
      repeat: "weekly",
      once_date: "",
    };
    this._error = null;
    this._saving = false;
  }

  _openEditActionSchedule(sched) {
    this._dialog = { mode: "action_schedule_edit", id: sched.id };
    const storedActions = this._scheduleStartActions(sched);
    const storedEndActions = this._scheduleEndActions(sched);
    this._form = {
      name: this._scheduleName(sched),
      enabled: sched.enabled !== false,
      start_time: sched.start_time || "23:00",
      end_time: sched.end_time || "",
      days: this._scheduleDays(sched).length ? this._scheduleDays(sched) : [...DAY_IDS],
      mode_filter: sched.mode_filter || { mode: "always", modes: [] },
      actions: (storedActions.length ? storedActions : [newAction()]).map(actionFromStorage),
      end_actions: storedEndActions.map(actionFromStorage),
      ...this._repeatFormFrom(sched),
    };
    this._error = null;
    this._saving = false;
  }

  _saveActionSchedule() {
    if (this._saving) return;
    const f = this._form;
    const t = this.t || ((key) => key);
    if (!f.name?.trim()) { this._error = t("recipes.validation.nameRequired"); return; }
    const repeatErr = this._repeatValidationError(f);
    if (repeatErr) { this._error = repeatErr; return; }
    if (!f.start_time) { this._error = t("recipes.validation.invalidTime"); return; }
    const actionErr = this._validateActions();
    if (actionErr) { this._error = actionErr; return; }
    let storedActions;
    let storedEndActions;
    try {
      storedActions = f.actions.map(actionToStorage);
      storedEndActions = (f.end_actions || []).map(actionToStorage);
    } catch {
      this._error = t("recipes.validation.invalidJson");
      return;
    }

    const endActionErr = this._validateActionList(f.end_actions || [], { optional: true });
    if (endActionErr) { this._error = endActionErr; return; }
    const record = {
      id: this._dialog.id ?? uuid(),
      name: f.name.trim(),
      enabled: f.enabled !== false,
      days: f.days,
      start_time: f.start_time,
      end_time: f.end_time || null,
      mode_filter: f.mode_filter || { mode: "always", modes: [] },
      start_actions: storedActions,
      end_actions: f.end_time ? storedEndActions : [],
      end_actions_origin: "custom",
      recurrence: this._recurrenceFromForm(f),
    };
    this._dialog = { ...this._dialog, id: record.id };
    this._saveRecipeRecord("action_schedules", record);
  }

  _toggleActionScheduleEnabled(sched) {
    this._setRecipeEnabled("action_schedules", sched);
  }

  _deleteActionSchedule(sched) {
    this._deleteRecipeRecord("action_schedules", sched);
  }

  // ── Alarm Scheduler ──────────────────────────────────────────────

  _openAddAlarmSchedule() {
    this._dialog = { mode: "alarm_schedule_add" };
    this._form = {
      name: "",
      enabled: false,
      action: "arm_home",
      time: "22:00",
      days: [...DAY_IDS],
      allow_scheduled_disarm: false,
      actions: [],
      repeat: "weekly",
      once_date: "",
      require_nobody_home: false,
    };
    this._error = null;
  }

  _openEditAlarmSchedule(sched) {
    this._dialog = { mode: "alarm_schedule_edit", id: sched.id };
    this._form = {
      name: this._scheduleName(sched),
      enabled: sched.enabled !== false,
      action: sched.action || "arm_home",
      time: sched.time || "22:00",
      days: this._scheduleDays(sched).length ? this._scheduleDays(sched) : [...DAY_IDS],
      allow_scheduled_disarm: sched.allow_scheduled_disarm === true,
      actions: (sched.success_actions || []).map(actionFromStorage),
      require_nobody_home: sched.require_nobody_home === true,
      ...this._repeatFormFrom(sched),
    };
    this._error = null;
  }

  _saveAlarmSchedule() {
    if (this._saving) return;
    const f = this._form;
    const t = this.t || ((key) => key);
    if (!f.name?.trim()) { this._error = t("recipes.validation.nameRequired"); return; }
    const repeatErr = this._repeatValidationError(f);
    if (repeatErr) { this._error = repeatErr; return; }
    if (!f.time) { this._error = t("recipes.validation.invalidTime"); return; }
    if (f.action === "disarm" && f.allow_scheduled_disarm !== true) {
      this._error = t("recipes.scheduler.validation.disarmRequiresConfirmation");
      return;
    }
    const actionErr = this._validateActions({ optional: true });
    if (actionErr) { this._error = actionErr; return; }
    let successActions = [];
    try {
      successActions = (f.actions || []).map(actionToStorage);
    } catch {
      this._error = t("recipes.validation.invalidJson");
      return;
    }

    const record = {
      id: this._dialog.id ?? uuid(),
      name: f.name.trim(),
      enabled: f.enabled !== false,
      action: f.action || "arm_home",
      days: f.days,
      time: f.time,
      timezone: "",
      allow_scheduled_disarm: f.allow_scheduled_disarm === true,
      cooldown_seconds: 60,
      success_actions: successActions,
      recurrence: this._recurrenceFromForm(f),
      require_nobody_home: f.action !== "disarm" && f.require_nobody_home === true,
    };
    this._dialog = { ...this._dialog, id: record.id };
    this._saveRecipeRecord("alarm_schedules", record);
  }

  _toggleAlarmScheduleEnabled(sched) {
    this._setRecipeEnabled("alarm_schedules", sched);
  }

  _deleteAlarmSchedule(sched) {
    this._deleteRecipeRecord("alarm_schedules", sched);
  }

  async _approveAlarmSchedule(sched) {
    const t = this.t || (key => key);
    const summary = [
      this._scheduleName(sched),
      this._alarmScheduleActionLabel(sched.action),
      formatTime(sched.time || "", {
        language: this.language,
        clockFormat: this.clockFormat,
        timeZone: this.hass?.config?.time_zone,
        fallback: sched.time || "?",
      }),
      this._formatScheduleDays(sched),
      this.hass?.config?.time_zone || "UTC",
    ].filter(Boolean).join(" · ");
    if (!(await rubiseConfirm(this, `${t("recipes.scheduler.approvalConfirm")}\n\n${summary}`, { title: t("recipes.scheduler.reviewApprove") }))) return;
    this._recipeMutation("alarm_schedules", "approve", {
      id: sched.id,
      onError: error => { this._error = this._saveErrorMessage(error); },
    });
  }

  async _regenerateEndActions(collection, sched) {
    const t = this.t || (key => key);
    if (!(await rubiseConfirm(this, t("recipes.actionSchedules.regenerateConfirm")))) return;
    this._recipeMutation(collection, "regenerate_end_actions", {
      id: sched.id,
      onError: error => { this._error = this._saveErrorMessage(error); },
    });
  }

  // ── Action builder render ─────────────────────────────────────────

  _renderParam(param, action, idx, listKey = "actions") {
    const params = action.params ?? {};
    const val    = params[param.key];
    const lbl    = param.optional ? `${param.label} (optional)` : param.label;

    if (param.type === "percent") {
      // Optional percent params start at null (not sent). Min is 1 for optional because
      // sending 0% brightness to HA light.turn_on is equivalent to turn_off.
      const sliderMin = param.optional ? 1 : 0;
      const cur = val !== undefined ? val : (param.optional ? null : 0);
      return html`
        <div class="param-row">
          <div class="param-label">${lbl}</div>
          <div class="param-slider-row">
            <input type="range" min=${sliderMin} max="100" .value=${cur ?? sliderMin}
              @input=${e => this._patchActionParam(idx, param.key, parseInt(e.target.value), listKey)} />
            <span class="param-slider-val">${cur !== null ? cur + "%" : "—"}</span>
            ${param.optional ? html`
              <rubise-button style="--mdc-button-height:26px"
                @click=${() => this._patchActionParam(idx, param.key, cur !== null ? undefined : 50, listKey)}>
                ${cur !== null ? "Clear" : "Set"}
              </rubise-button>
            ` : ""}
          </div>
        </div>
      `;
    }

    if (param.type === "color") {
      const hexVal = typeof val === "string" ? val : "#ffffff";
      return html`
        <div class="param-row">
          <div class="param-label">${lbl}</div>
          <div class="param-color-row">
            <input type="color" .value=${hexVal}
              @input=${e => this._patchActionParam(idx, param.key, e.target.value, listKey)} />
            <span class="param-color-val">${val ? hexVal : "not set"}</span>
            ${param.optional ? html`
              <rubise-button style="--mdc-button-height:26px"
                @click=${() => this._patchActionParam(idx, param.key, val ? undefined : "#ffffff", listKey)}>
                ${val ? "Clear" : "Set"}
              </rubise-button>
            ` : ""}
          </div>
        </div>
      `;
    }

    if (param.type === "select") {
      const options = param.options ?? [];
      return html`
        <div class="param-row">
          <div class="param-label">${lbl}</div>
          <select class="ha-select"
            @change=${e => this._patchActionParam(idx, param.key, e.target.value, listKey)}>
            <option value="">— select —</option>
            ${options.map(opt => html`
              <option value=${opt} ?selected=${val === opt}>${opt}</option>
            `)}
          </select>
        </div>
      `;
    }

    if (param.type === "number") {
      return html`
        <rubise-textfield label=${lbl} type="number"
          min=${param.min ?? ""} max=${param.max ?? ""} step=${param.step ?? ""}
          .value=${val !== undefined ? String(val) : ""}
          @input=${e => {
            const v = e.target.value.trim();
            this._patchActionParam(idx, param.key, v === "" ? undefined : parseFloat(v), listKey);
          }}></rubise-textfield>
      `;
    }

    return html`
      <rubise-textfield label=${lbl}
        .value=${val ?? ""}
        @input=${e => this._patchActionParam(idx, param.key, e.target.value, listKey)}></rubise-textfield>
    `;
  }

  _renderActionBlock(action, idx, listKey = "actions") {
    const t = this.t || ((key) => key);
    const targets  = (this.config?.sensor_manager?.action_targets ?? []);
    const info = this._actionTypeInfo(action);
    const uiType = info.value;
    const isEvent = uiType === "event";
    const isHaService = uiType === "ha_service";
    const isSceneScript = uiType === "scene_script";
    const domain   = action.domain || inferDomain(action.entity_id);
    const caps     = !isEvent && !isHaService && !isSceneScript ? this._getEntityCaps(action.entity_id || "") ?? (domain ? STATIC_CAPS[domain] ?? null : null) : null;
    const svcDef   = caps?.services.find(s => s.service === action.service);

    // Separate entity targets and event targets for the dropdown
    const entityTargets = targets.filter(t => t.type !== "event");
    const eventTargets  = targets.filter(t => t.type === "event");

    // Find selected target id for dropdown
    const selectedTgtId = action.target_id
      || entityTargets.find(t => t.entity_id === action.entity_id)?.id
      || "";

    return html`
      <div class="recipe-action-card">
        <div class="recipe-action-header">
          <div class="recipe-action-title">
            <ha-icon icon=${info.icon}></ha-icon>
            <span>${info.label}</span>
          </div>
          <button
            class="icon-button danger"
            title=${t("recipes.actions.editor.remove")}
            aria-label=${t("recipes.actions.editor.remove")}
            @click=${() => this._removeAction(idx, listKey)}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        <div class="recipe-action-help">${info.help}</div>
        <div>
          <div class="param-label">${t("recipes.actions.editor.type")}</div>
          <select class="ha-select"
            @change=${e => this._patchAction(idx, { ui_type: e.target.value }, listKey)}>
            <option value="device" ?selected=${uiType === "device"}>${t("recipes.actions.types.device")}</option>
            <option value="ha_service" ?selected=${uiType === "ha_service"}>${t("recipes.actions.types.homeAssistantService")}</option>
            <option value="scene_script" ?selected=${uiType === "scene_script"}>${t("recipes.actions.types.sceneScript")}</option>
            <option value="event" ?selected=${uiType === "event"}>${t("recipes.actions.types.customEvent")}</option>
          </select>
        </div>

        ${isEvent ? html`
          <ha-alert alert-type="warning">${t("recipes.actions.compatibilityWarning")}</ha-alert>
          <div class="recipe-action-grid">
            <rubise-textfield class="full" label=${t("recipes.actions.eventType")} autofocus placeholder="my_alarm_event"
              .value=${action.event_type ?? ""}
              @input=${e => this._patchAction(idx, { event_type: e.target.value }, listKey)}></rubise-textfield>
          </div>
          <div class="param-row full">
            <div class="param-label">${t("recipes.actions.eventData")}</div>
            <textarea class="json-textarea" placeholder="{}"
              .value=${action.event_data ?? "{}"}
              @input=${e => { this._autoGrowTextarea(e); this._patchAction(idx, { event_data: e.target.value }, listKey); }}
              @blur=${this._autoGrowTextarea}></textarea>
            <div class="sub-note">${t("recipes.actions.helpers.eventData")}</div>
            ${this._jsonErrorForAction(action) ? html`
              <ha-alert alert-type="error">${this._jsonErrorForAction(action)}</ha-alert>
            ` : ""}
            <label class="ack-row">
              <input type="checkbox" .checked=${action.risk_acknowledged === true}
                @change=${e => this._patchAction(idx, {
                  advanced_manual: true,
                  risk_acknowledged: e.target.checked,
                }, listKey)}>
              <span>${t("recipes.actions.compatibilityAcknowledge")}</span>
            </label>
          </div>
        ` : isHaService ? html`
          <ha-alert alert-type="warning">${t("recipes.actions.compatibilityWarning")}</ha-alert>
          <div class="recipe-action-grid">
            <rubise-textfield label=${t("recipes.actions.editor.serviceName")} placeholder="light.turn_on"
              .value=${action.service_name ?? (action.domain && action.service ? `${action.domain}.${action.service}` : action.service ?? "")}
              @input=${e => this._patchAction(idx, { service_name: e.target.value }, listKey)}></rubise-textfield>
            <rubise-textfield label=${t("recipes.actions.entityId")} placeholder="light.living_room"
              .value=${action.entity_id ?? ""}
              @input=${e => this._patchAction(idx, { entity_id: e.target.value }, listKey)}></rubise-textfield>
            <div class="param-row full">
              <div class="param-label">${t("recipes.actions.editor.serviceData")}</div>
              <textarea class="json-textarea" placeholder="{}"
                .value=${action.params_text ?? "{}"}
                @input=${e => { this._autoGrowTextarea(e); this._patchAction(idx, { params_text: e.target.value }, listKey); }}
                @blur=${this._autoGrowTextarea}></textarea>
              <div class="sub-note">${t("recipes.actions.helpers.serviceData")}</div>
              ${this._jsonErrorForAction(action) ? html`
                <ha-alert alert-type="error">${this._jsonErrorForAction(action)}</ha-alert>
              ` : ""}
            </div>
            <label class="ack-row full">
              <input type="checkbox" .checked=${action.risk_acknowledged === true}
                @change=${e => this._patchAction(idx, {
                  advanced_manual: true,
                  risk_acknowledged: e.target.checked,
                }, listKey)}>
              <span>${t("recipes.actions.compatibilityAcknowledge")}</span>
            </label>
          </div>
        ` : isSceneScript ? html`
          <div class="recipe-action-grid">
            <rubise-textfield label=${t("recipes.actions.entityId")} placeholder="scene.evening"
              .value=${action.entity_id ?? ""}
              @input=${e => {
                const eid = e.target.value;
                this._patchAction(idx, {
                  entity_id: eid,
                  domain: inferDomain(eid),
                  service: "turn_on",
                  params: {},
                }, listKey);
              }}></rubise-textfield>
            <div class="entity-hint">
              ${t("recipes.actions.helpers.sceneScript")}
            </div>
            ${this._renderUnregisteredTarget(action)}
          </div>
        ` : html`
          <div class="recipe-action-grid">
            <div class="param-row full">
              <div class="param-label">${t("recipes.actions.editor.target")}</div>
              ${targets.length > 0 ? html`
                <select class="ha-select"
                  @change=${e => {
                    const selId = e.target.value;
                    // Check if it's an event target
                    const evtTgt = eventTargets.find(t => t.id === selId);
                    if (evtTgt) {
                      this._patchAction(idx, { ui_type: "event", type: "event", event_type: evtTgt.event_type || "", event_data: "{}" }, listKey);
                      return;
                    }
                    const tgt = entityTargets.find(t => t.id === selId);
                    if (!tgt) return;
                    const newCaps = this._getEntityCaps(tgt.entity_id);
                    this._patchAction(idx, {
                      entity_id: tgt.entity_id,
                      target_id: tgt.id,
                      domain:    tgt.domain || inferDomain(tgt.entity_id),
                      service:   newCaps?.services[0]?.service || "",
                      capability_id: newCaps?.services[0]?.action_id || "",
                      advanced_manual: false,
                      risk_acknowledged: false,
                      params:    {},
                    }, listKey);
                  }}>
                  <option value="">${t("recipes.actions.editor.chooseRegisteredTarget")}</option>
                  ${entityTargets.length > 0 ? html`
                    <optgroup label=${t("recipes.actions.devicesGroup")}>
                      ${entityTargets.map(t => html`
                        <option value=${t.id} ?selected=${t.id === selectedTgtId}>
                          ${t.friendly_name || t.entity_id}
                        </option>
                      `)}
                    </optgroup>
                  ` : ""}
                  ${eventTargets.length > 0 ? html`
                    <optgroup label=${t("recipes.actions.customEvents")}>
                      ${eventTargets.map(tgt => html`
                        <option value=${tgt.id}>${t("recipes.actions.eventOptionPrefix", { name: tgt.friendly_name || tgt.event_type })}</option>
                      `)}
                    </optgroup>
                  ` : ""}
                </select>
              ` : html`
                <div class="sub-note">${t("recipes.actions.editor.noTargets")}</div>
              `}
            </div>

            <rubise-textfield label=${t("recipes.actions.editor.manualEntityId")} placeholder="light.living_room"
              .value=${action.entity_id ?? ""}
              @input=${e => {
                const eid = e.target.value;
                const dom = inferDomain(eid);
                this._patchAction(idx, {
                  entity_id: eid,
                  target_id: "",
                  capability_id: "",
                  domain: dom,
                  service: dom !== domain ? "" : action.service,
                  params:  dom !== domain ? {} : action.params,
                }, listKey);
              }}></rubise-textfield>
            <div class="sub-note">${t("recipes.actions.editor.manualEntityHelp")}</div>

            ${action.entity_id && this.hass?.states?.[action.entity_id]
              ? html`<div class="entity-hint">
                  ${t("recipes.actions.state")}: <strong>${this.hass.states[action.entity_id].state}</strong>
                </div>`
              : action.entity_id ? html`<div class="entity-hint" style="color:var(--rubise-warning-text)">${t("recipes.actions.entityNotFound")}</div>` : ""}
            ${this._renderUnregisteredTarget(action)}

            ${caps ? html`
              <div class="param-row">
                <div class="param-label">${t("recipes.actions.state")}</div>
                <select class="ha-select"
                  @change=${e => {
                    const selected = caps.services.find(item => item.service === e.target.value);
                    this._patchAction(idx, {
                      service: e.target.value,
                      capability_id: selected?.action_id || "",
                      params: {},
                    }, listKey);
                  }}>
                  <option value="">${t("recipes.actions.selectAction")}</option>
                  ${caps.services.map(s => html`
                    <option value=${s.service} ?selected=${action.service === s.service}>${s.label}</option>
                  `)}
                </select>
              </div>
              ${svcDef?.params.length ? html`
                <div class="param-row full" style="gap:10px">
                  ${svcDef.params.map(p => this._renderParam(p, action, idx, listKey))}
                </div>
              ` : ""}
            ` : action.entity_id ? html`
              <rubise-textfield label=${t("recipes.actions.service")}
                .value=${action.service ?? ""}
                @input=${e => this._patchAction(idx, { service: e.target.value }, listKey)}></rubise-textfield>
            ` : ""}
          </div>
        `}
      </div>
    `;
  }

  _renderActionsSection(options = {}) {
    const t = this.t || ((key) => key);
    const listKey = options.listKey || "actions";
    const actions = this._form[listKey] ?? [];
    return html`
      <div class="actions-header">${options.title || t("recipes.actions.title")}</div>
      ${options.help ? html`<div class="sub-note">${options.help}</div>` : ""}
      ${actions.map((a, i) => this._renderActionBlock(a, i, listKey))}
      <rubise-button outlined @click=${() => this._addAction(listKey)}>+ ${options.addLabel || t("recipes.actions.add")}</rubise-button>
    `;
  }

  // ── List view renderers ───────────────────────────────────────────

  _textView() {
    return { t: this.t || ((key) => key), hass: this.hass, config: this.config };
  }

  _describeActions(item) {
    return describeActions(item.actions || (item.action ? [item.action] : []), this._textView());
  }

  _renderOperationalState(item) {
    const t = this.t || (key => key);
    const state = item?.operational_state || (item?.validation_errors?.length ? "invalid" : "active");
    const cls = state === "active" ? "pill-ok" : state === "suspended" ? "pill-warn" : "pill-err";
    const issues = [
      ...(item?.validation_errors || []),
      ...(item?.dependency_issues || []).map(issue => issue?.code || issue),
    ].filter(Boolean);
    const messages = [
      ...(item?.validation_errors || []).map(code => ({ code, targets: [] })),
      ...(item?.dependency_issues || []).map(issue => ({ code: issue?.code || issue, targets: issue?.target_ids || [] })),
    ].filter(entry => entry.code).map(({ code, targets }) => {
      const key = `recipes.issues.${code}`;
      const translated = t(key);
      // Action readiness codes share their wording with "Last result".
      const label = translated && translated !== key ? translated : this._recipeCodeLabel(code);
      const names = targets.map(id => this.hass?.states?.[id]?.attributes?.friendly_name || id);
      return names.length ? `${label} (${names.join(", ")})` : label;
    });
    return html`
      <span class="pill ${cls}" title=${issues.join(", ")}>${t(`recipes.operationalStates.${state}`)}</span>
      ${messages.length ? html`<span class="dependency-message">${messages.join(" · ")}</span>` : ""}
    `;
  }

  _renderTestBadge(itemId) {
    const t = this.t || ((key) => key);
    const r = this._testResult;
    if (!r || r.id !== itemId) return "";
    if (r.status === "pending") return html`<span class="pill">${t("recipes.testing")}</span>`;
    // A Smart Arm test is a dry run: say what would happen instead of claiming it fired.
    if (r.dryRun && r.msg) return html`<span class="pill ${r.status === "ok" ? "pill-ok" : "pill-err"}" title=${r.msg}>${r.status === "ok" ? "✓" : "✗"} ${r.msg}</span>`;
    if (r.status === "ok")     return html`<span class="pill pill-ok">✓ ${t("recipes.fired")}</span>`;
    if (r.status === "warn")   return html`<span class="pill pill-warn" title=${r.msg ?? ""}>! ${t("recipes.locationAware.testWouldNotArm")}</span>`;
    return html`<span class="pill pill-err" title=${r.msg ?? ""}>✗ ${t("common.error")}</span>`;
  }

  _renderReactions() {
    const t = this.t || ((key) => key);
    const reactions = this.config?.sensor_manager?.recipes?.alarm_reactions ?? [];
    return html`
      <ha-card>
        <div class="section-title">${t("recipes.tabs.alarmReactions")}</div>
        <div class="section-description">${t("recipes.help.alarmReactions")}</div>
        ${reactions.length === 0 ? html`<div class="empty-row">${t("recipes.noAlarmActions")}</div>` : ""}
        ${reactions.map(r => html`
          <div class="item-row">
            <ha-icon icon="mdi:lightning-bolt" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
            <div class="item-info">
              <div class="item-label">${r.label}</div>
              <div class="item-meta">
                ${this._renderOperationalState(r)}
                ${(r.trigger_states ?? []).map(s => {
                  return html`<span class="pill">${formatAlarmState(s, t)}</span>`;
                })}
                ${(r.sensor_alert_rule_ids ?? []).map(ruleId => html`
                  <span class="pill sensor-alert-trigger">${t("recipes.reactions.sensorAlertBadge", { name: this._sensorAlertRuleLabel(ruleId) })}</span>
                `)}
                ${r.status === "completed" ? html`<span class="pill">${t("recipes.vacation.status.completed")}</span>` : ""}
                ${this._renderRecipeStatePills(r, "alarm_reactions")}
                ${r.delay_seconds ? html`<span class="pill">${t("recipes.reactionLimits.delayBadge", { seconds: r.delay_seconds })}</span>` : ""}
                ${r.cooldown_seconds ? html`<span class="pill">${t("recipes.reactionLimits.cooldownBadge", { minutes: Math.round(r.cooldown_seconds / 60) })}</span>` : ""}
                <br>${this._describeActions(r)}
                <br>${t("recipes.vacation.lastRun")}: <strong>${this._formatScheduleLastRun(r.last_run_at) || t("recipes.vacation.neverRun")}</strong>
                &nbsp;·&nbsp; ${t("recipes.vacation.lastResult")}: <strong>${this._scheduleLastResultLabel(r)}</strong>
              </div>
            </div>
            <div class="actions">
              ${this._renderTestBadge(r.id)}
              <rubise-button outlined
                @click=${() => this._testActions(r.id, (r.actions || (r.action ? [r.action] : [])).map(actionFromStorage))}>
                ${t("recipes.test")}
              </rubise-button>
              ${this._renderRecipeLifecycleButtons("alarm_reactions", r)}
              <ha-switch ?disabled=${this._recipeBusy("alarm_reactions", r.id)} .checked=${r.enabled !== false} @change=${() => this._toggleReactionEnabled(r)}></ha-switch>
              <rubise-button outlined ?disabled=${this._recipeBusy("alarm_reactions", r.id)} @click=${() => this._duplicateRecipeRecord("alarm_reactions", r)}>${t("common.duplicate")}</rubise-button>
              <rubise-button outlined ?disabled=${this._recipeBusy("alarm_reactions", r.id)} @click=${() => this._openEditReaction(r)}>${t("common.edit")}</rubise-button>
              <rubise-button outlined ?disabled=${this._recipeBusy("alarm_reactions", r.id)} class="danger-btn" @click=${() => this._deleteReaction(r)}>${t("common.delete")}</rubise-button>
            </div>
          </div>
        `)}
        <div class="add-row">
          <rubise-button raised @click=${this._openAddReaction}>${t("recipes.actions.addReaction")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  _renderTimeInfo() {
    const t = this.t || ((key) => key);
    const now     = this._now;
    const haTz    = this.hass?.config?.time_zone;
    const localTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const fmt = (tz) => formatTime(now, {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: tz,
      fallback: "—",
    });
    const haTime   = haTz ? fmt(haTz) : null;
    const mismatch = haTz && haTz !== localTz;
    return html`
      <div class="time-info-bar ${mismatch ? "time-warn" : ""}">
        <ha-icon icon="mdi:clock-outline" style="--mdc-icon-size:18px;color:var(--rubise-text-2)"></ha-icon>
        <span>${t("recipes.vacation.haTime")}: <strong>${haTime ?? "—"}</strong>${haTz
          ? html`<span class="tz-name">(${haTz})</span>` : ""}</span>
        ${mismatch ? html`
          <span class="time-sep">·</span>
          <span>${t("recipes.vacation.browserTime")}: <strong>${fmt(localTz)}</strong>
            <span class="tz-name">(${localTz})</span></span>
          <ha-icon icon="mdi:alert" style="--mdc-icon-size:16px;color:var(--rubise-warning-text,#ff9800)"></ha-icon>
          <span class="time-mismatch-note">${t("recipes.vacation.timezoneMismatch")}</span>
        ` : ""}
      </div>
    `;
  }

  _renderSchedules() {
    const t = this.t || ((key) => key);
    const schedules = this.config?.sensor_manager?.recipes?.vacation_schedules ?? [];
    const scheduler = this.config?.sensor_manager?.recipes?.vacation_scheduler ?? {};
    return html`
      <ha-card>
        <div class="section-title">${t("recipes.tabs.vacationSchedules")}</div>
        <div class="section-description">${t("recipes.help.vacationSchedules")}</div>
        ${this._renderTimeInfo()}
        <div class="time-info-bar">
          <ha-icon icon="mdi:calendar-clock" style="--mdc-icon-size:18px;color:var(--rubise-text-2)"></ha-icon>
          <span>${t("recipes.vacation.schedulerStatus")}: <strong>${scheduler.active ? t("recipes.vacation.schedulerActive") : t("recipes.vacation.schedulerDisabled")}</strong></span>
          <span class="time-sep">·</span>
          <span>${scheduler.registered_schedules ?? 0} ${t("recipes.vacation.registeredSchedules")}</span>
        </div>
        ${(scheduler.invalid_schedules?.length ?? 0) > 0 ? html`
          <ha-alert alert-type="warning" style="margin:0 16px 12px">
            ${t("recipes.vacation.invalidSchedulesWarning", { count: scheduler.invalid_schedules.length })}
          </ha-alert>
        ` : ""}
        ${schedules.length === 0 ? html`
          <div class="empty-row">
            <div style="font-weight:600;margin-bottom:4px">${t("recipes.vacation.empty.title")}</div>
            <div>${t("recipes.vacation.empty.description")}</div>
          </div>
        ` : ""}
        ${schedules.map(s => html`
          <div class="item-row">
            <ha-icon icon="mdi:clock-outline" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
            <div class="item-info">
              <div class="item-label">${this._scheduleName(s)}</div>
              <div class="item-meta">
                ${this._renderOperationalState(s)}
                ${formatTimeRange(
                  s.start_time || s.on_time?.slice(0,5) || "",
                  s.end_time || s.off_time?.slice(0,5) || "",
                  {
                    language: this.language,
                    clockFormat: this.clockFormat,
                    timeZone: this.hass?.config?.time_zone,
                    fallback: s.start_time || s.on_time?.slice(0,5) || "?",
                  },
                )}
                &nbsp;·&nbsp; ${this._formatScheduleDays(s)}
                <span class="pill">${this._scheduleStatusLabel(s)}</span>
                ${s.manual_on || s.manual_active ? html`<span class="pill pill-warn">${t("recipes.vacation.manualSimulation.badge")}</span>` : ""}
                ${s.only_when_armed_vacation ? html`<span class="pill">${t("recipes.vacation.onlyVacationMode.badge")}</span>` : ""}
                ${this._renderRecipeStatePills(s, "vacation_schedules")}
                <br>${this._describeActions({ actions: this._scheduleStartActions(s) })}
                <br>
                ${t("recipes.vacation.nextRun")}: <strong>${this._formatScheduleNextRun(s.next_run_at) || t("recipes.vacation.nextRunNone")}</strong>
                &nbsp;·&nbsp;
                ${t("recipes.vacation.lastRun")}: <strong>${this._formatScheduleLastRun(s.last_run_at) || t("recipes.vacation.neverRun")}</strong>
                &nbsp;·&nbsp;
                ${t("recipes.vacation.lastResult")}: <strong>${this._scheduleLastResultLabel(s)}</strong>
                <br>
                ${t("recipes.vacation.controls")}: <strong>${s.enabled !== false ? t("recipes.vacation.enabledBadge") : t("recipes.vacation.disabledBadge")}</strong>
                &nbsp;·&nbsp;
                <strong>${s.manual_on || s.manual_active ? t("recipes.vacation.manualSimulation.on") : t("recipes.vacation.manualSimulation.off")}</strong>
              </div>
            </div>
            <div class="actions row-actions" aria-busy=${this._recipeBusy("vacation_schedules", s.id) ? "true" : "false"}>
              ${this._renderTestBadge(s.id)}
              <rubise-button outlined
                @click=${() => this._testSchedule(s.id, s.id, "start")}>
                ${t("recipes.vacation.test")}
              </rubise-button>
              ${this._renderRecipeLifecycleButtons("vacation_schedules", s)}
              <rubise-button outlined ?disabled=${this._recipeBusy("vacation_schedules", s.id)} @click=${() => this._duplicateRecipeRecord("vacation_schedules", s)}>${t("common.duplicate")}</rubise-button>
              <rubise-button outlined ?disabled=${this._recipeBusy("vacation_schedules", s.id)} @click=${() => this._openEditSchedule(s)}>${t("recipes.vacation.editSchedule")}</rubise-button>
              <ha-switch ?disabled=${this._recipeBusy("vacation_schedules", s.id)} .checked=${s.enabled !== false} @change=${() => this._toggleScheduleEnabled(s)}></ha-switch>
              <rubise-button outlined ?disabled=${this._recipeBusy("vacation_schedules", s.id)} class="danger-btn" @click=${() => this._deleteSchedule(s)}>${t("common.delete")}</rubise-button>
            </div>
          </div>
        `)}
        <div class="add-row">
          <rubise-button raised @click=${this._openAddSchedule}>${t("recipes.vacation.addSchedule")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  _renderActionSchedules() {
    const t = this.t || ((key) => key);
    const schedules = this.config?.sensor_manager?.recipes?.action_schedules ?? [];
    const scheduler = this.config?.sensor_manager?.recipes?.action_scheduler ?? {};
    return html`
      <ha-card>
        <div class="section-title">${t("recipes.tabs.actionSchedules")}</div>
        <div class="section-description">${t("recipes.help.actionSchedules")}</div>
        ${this._renderTimeInfo()}
        <div class="time-info-bar">
          <ha-icon icon="mdi:calendar-clock" style="--mdc-icon-size:18px;color:var(--rubise-text-2)"></ha-icon>
          <span>${t("recipes.vacation.schedulerStatus")}: <strong>${scheduler.active ? t("recipes.vacation.schedulerActive") : t("recipes.vacation.schedulerDisabled")}</strong></span>
          <span class="time-sep">·</span>
          <span>${scheduler.registered_schedules ?? 0} ${t("recipes.vacation.registeredSchedules")}</span>
        </div>
        ${schedules.length === 0 ? html`
          <div class="empty-row">
            <div style="font-weight:600;margin-bottom:4px">${t("recipes.actionSchedules.empty.title")}</div>
            <div>${t("recipes.actionSchedules.empty.description")}</div>
          </div>
        ` : ""}
        ${schedules.map(s => html`
          <div class="item-row">
            <ha-icon icon="mdi:calendar-clock" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
            <div class="item-info">
              <div class="item-label">${this._scheduleName(s)}</div>
              <div class="item-meta">
                ${this._renderOperationalState(s)}
                ${formatTimeRange(s.start_time || "", s.end_time || "", {
                  language: this.language,
                  clockFormat: this.clockFormat,
                  timeZone: this.hass?.config?.time_zone,
                  fallback: s.start_time || "?",
                })}
                &nbsp;·&nbsp; ${this._formatScheduleDays(s)}
                &nbsp;·&nbsp; ${this._modeFilterLabel(s.mode_filter)}
                <span class="pill">${this._scheduleStatusLabel(s)}</span>
                ${this._renderRecipeStatePills(s, "action_schedules")}
                <br>${this._describeActions({ actions: this._scheduleStartActions(s) })}
                ${this._scheduleEndActions(s).length ? html`
                  <br>${t("recipes.actionSchedules.endActions")}: ${this._describeActions({ actions: this._scheduleEndActions(s) })}
                ` : ""}
                <br>
                ${t("recipes.vacation.nextRun")}: <strong>${this._formatScheduleNextRun(s.next_run_at) || t("recipes.vacation.nextRunNone")}</strong>
                &nbsp;·&nbsp;
                ${t("recipes.vacation.lastResult")}: <strong>${this._scheduleLastResultLabel(s)}</strong>
              </div>
            </div>
            <div class="actions">
              ${this._renderTestBadge(s.id)}
              <rubise-button outlined @click=${() => this._testSchedule(s.id, s.id, "start", "action")}>${t("recipes.vacation.test")}</rubise-button>
              ${this._renderRecipeLifecycleButtons("action_schedules", s, { skippable: true })}
              <ha-switch ?disabled=${this._recipeBusy("action_schedules", s.id)} .checked=${s.enabled !== false} @change=${() => this._toggleActionScheduleEnabled(s)}></ha-switch>
              <rubise-button outlined ?disabled=${this._recipeBusy("action_schedules", s.id)} @click=${() => this._duplicateRecipeRecord("action_schedules", s)}>${t("common.duplicate")}</rubise-button>
              <rubise-button outlined ?disabled=${this._recipeBusy("action_schedules", s.id)} @click=${() => this._openEditActionSchedule(s)}>${t("common.edit")}</rubise-button>
              <rubise-button outlined ?disabled=${this._recipeBusy("action_schedules", s.id)} class="danger-btn" @click=${() => this._deleteActionSchedule(s)}>${t("common.delete")}</rubise-button>
            </div>
          </div>
        `)}
        <div class="add-row">
          <rubise-button raised @click=${this._openAddActionSchedule}>${t("recipes.actionSchedules.add")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  _renderAlarmScheduler() {
    const t = this.t || ((key) => key);
    const schedules = this.config?.sensor_manager?.recipes?.alarm_schedules ?? [];
    const scheduler = this.config?.sensor_manager?.recipes?.alarm_scheduler ?? {};
    return html`
      <ha-card>
        <div class="section-title">${t("recipes.tabs.alarmScheduler")}</div>
        <div class="section-description">${t("recipes.help.alarmScheduler")}</div>
        ${this._renderTimeInfo()}
        <div class="time-info-bar">
          <ha-icon icon="mdi:shield-clock-outline" style="--mdc-icon-size:18px;color:var(--rubise-text-2)"></ha-icon>
          <span>${t("recipes.vacation.schedulerStatus")}: <strong>${scheduler.active ? t("recipes.vacation.schedulerActive") : t("recipes.vacation.schedulerDisabled")}</strong></span>
          <span class="time-sep">·</span>
          <span>${scheduler.registered_schedules ?? 0} ${t("recipes.vacation.registeredSchedules")}</span>
        </div>
        <ha-alert alert-type="warning" style="margin:0 16px 12px">${t("recipes.scheduler.disarmWarning")}</ha-alert>
        ${schedules.length === 0 ? html`
          <div class="empty-row">
            <div style="font-weight:600;margin-bottom:4px">${t("recipes.scheduler.empty.title")}</div>
            <div>${t("recipes.scheduler.empty.description")}</div>
          </div>
        ` : ""}
        ${schedules.map(s => html`
          <div class="item-row">
            <ha-icon icon="mdi:shield-clock-outline" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
            <div class="item-info">
              <div class="item-label">${this._scheduleName(s)}</div>
              <div class="item-meta">
                ${this._renderOperationalState(s)}
                ${this._alarmScheduleActionLabel(s.action)}
                &nbsp;·&nbsp; ${formatTime(s.time || "", {
                  language: this.language,
                  clockFormat: this.clockFormat,
                  timeZone: this.hass?.config?.time_zone,
                  fallback: s.time || "?",
                })}
                &nbsp;·&nbsp; ${this._formatScheduleDays(s)}
                <span class="pill">${this._scheduleStatusLabel(s)}</span>
                ${s.action === "disarm" ? html`<span class="pill pill-warn">${t("recipes.scheduler.disarmBadge")}</span>` : ""}
                ${this._renderRecipeStatePills(s, "alarm_schedules")}
                <span class="pill ${s.authorization_status === "approved" ? "pill-ok" : "pill-warn"}">
                  ${s.authorization_status === "approved" ? t("recipes.scheduler.approved") : t("recipes.scheduler.approvalRequired")}
                </span>
                <br>
                ${t("recipes.vacation.nextRun")}: <strong>${this._formatScheduleNextRun(s.next_run_at) || t("recipes.vacation.nextRunNone")}</strong>
                &nbsp;·&nbsp;
                ${t("recipes.vacation.lastResult")}: <strong>${this._scheduleLastResultLabel(s)}</strong>
              </div>
            </div>
            <div class="actions">
              ${this._renderTestBadge(s.id)}
              <rubise-button outlined @click=${() => this._testSchedule(s.id, s.id, "start", "alarm")}>${t("recipes.vacation.test")}</rubise-button>
              ${s.authorization_status !== "approved" ? html`
                <rubise-button outlined @click=${() => this._approveAlarmSchedule(s)}>${t("recipes.scheduler.reviewApprove")}</rubise-button>
              ` : ""}
              ${this._renderRecipeLifecycleButtons("alarm_schedules", s, { skippable: true })}
              <ha-switch ?disabled=${this._recipeBusy("alarm_schedules", s.id)} .checked=${s.enabled !== false} @change=${() => this._toggleAlarmScheduleEnabled(s)}></ha-switch>
              <rubise-button outlined ?disabled=${this._recipeBusy("alarm_schedules", s.id)} @click=${() => this._duplicateRecipeRecord("alarm_schedules", s)}>${t("common.duplicate")}</rubise-button>
              <rubise-button outlined ?disabled=${this._recipeBusy("alarm_schedules", s.id)} @click=${() => this._openEditAlarmSchedule(s)}>${t("common.edit")}</rubise-button>
              <rubise-button outlined ?disabled=${this._recipeBusy("alarm_schedules", s.id)} class="danger-btn" @click=${() => this._deleteAlarmSchedule(s)}>${t("common.delete")}</rubise-button>
            </div>
          </div>
        `)}
        <div class="add-row">
          <rubise-button raised @click=${this._openAddAlarmSchedule}>${t("recipes.scheduler.add")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  // ── Dialogs ───────────────────────────────────────────────────────

  _renderReactionDialog() {
    const isAdd  = this._dialog?.mode === "reaction_add";
    const isEdit = this._dialog?.mode === "reaction_edit";
    if (!isAdd && !isEdit) return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:auto-fix" heading=${isAdd ? t("recipes.dialogs.addReaction") : t("recipes.dialogs.editReaction")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="sub-note">${t("recipes.dialogs.reactionSubtitle")}</div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield label=${t("recipes.fields.label")} autofocus
            .value=${f.label ?? ""}
            @input=${e => this._patchForm({ label: e.target.value })}></rubise-textfield>

          <div>
            <div class="param-label" style="margin-bottom:6px">${t("recipes.fields.triggerWhenAlarmStateIs")}</div>
            <div class="sub-note">${t("recipes.dialogs.triggerHelp")}</div>
            <div class="states-grid">
              ${ALARM_STATES.map(s => html`
                <button type="button" class="state-chip ${(f.trigger_states ?? []).includes(s.value) ? "active" : ""}"
                  aria-pressed=${(f.trigger_states ?? []).includes(s.value) ? "true" : "false"}
                  @click=${() => this._toggleState(s.value)}>
                  ${formatAlarmState(s.value, t)}
                </button>
              `)}
            </div>
          </div>

          <div>
            <div class="param-label" style="margin-bottom:6px">${t("recipes.fields.triggerWhenSensorAlertFires")}</div>
            <div class="sub-note">${t("recipes.dialogs.sensorAlertTriggerHelp")}</div>
            ${this._renderSensorAlertRuleChips(f)}
          </div>

          <div class="actions-header">${t("recipes.reactionLimits.title")}</div>
          <div class="dialog-grid">
            <rubise-textfield label=${t("recipes.reactionLimits.delay")} type="number" min="0" max="3600"
              .value=${String(f.delay_seconds ?? 0)}
              @input=${e => this._patchForm({ delay_seconds: Number(e.target.value || 0) })}></rubise-textfield>
            <rubise-textfield label=${t("recipes.reactionLimits.cooldown")} type="number" min="0" max="1440"
              .value=${String(f.cooldown_minutes ?? 0)}
              @input=${e => this._patchForm({ cooldown_minutes: Number(e.target.value || 0) })}></rubise-textfield>
          </div>
          <div class="sub-note">${t("recipes.reactionLimits.delayHelp")}</div>
          <div>
            <div class="param-label" style="margin-bottom:6px">${t("recipes.vacation.days")}:</div>
            <div class="days-row">
              ${DAY_IDS.map((day, i) => html`
                <button type="button" class="day-chip ${(f.days ?? []).includes(day) ? "active" : ""}"
                  aria-pressed=${(f.days ?? []).includes(day) ? "true" : "false"}
                  @click=${() => this._toggleDay(i)}>${this._weekdayLabel(day)}</button>
              `)}
            </div>
          </div>
          ${this._renderSwitchRow(
            t("recipes.reactionLimits.window"), t("recipes.reactionLimits.windowHelp"), f.limit_window === true,
            e => this._patchForm({ limit_window: this._switchCheckedFromEvent(e, f.limit_window === true) }),
          )}
          ${f.limit_window ? html`
            <div class="dialog-grid">
              <rubise-textfield label=${t("recipes.vacation.startTime")} type="time"
                .value=${f.window_start ?? "22:00"}
                @input=${e => this._patchForm({ window_start: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("recipes.vacation.endTime")} type="time"
                .value=${f.window_end ?? "06:00"}
                @input=${e => this._patchForm({ window_end: e.target.value })}></rubise-textfield>
            </div>
          ` : ""}
          <div>
            <div class="param-label">${t("recipes.reactionLimits.mode")}</div>
            <select class="ha-select"
              @change=${e => this._patchForm({ mode_filter: { mode: e.target.value, modes: [] } })}>
              ${MODE_FILTER_OPTIONS.map(opt => html`
                <option value=${opt.value} ?selected=${(f.mode_filter?.mode || "always") === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
            <div class="sub-note">${t("recipes.reactionLimits.modeHelp")}</div>
          </div>
          ${this._renderRunOnceField(f)}

          ${this._renderActionsSection({ addLabel: t("recipes.actions.editor.addReactionAction") })}

        </div>
        <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
        <rubise-button slot="primaryAction" raised ?disabled=${this._saving} @click=${this._saveReaction}>
          ${this._saving ? t("common.saving") : isAdd ? t("common.add") : t("common.save")}
        </rubise-button>
      </rubise-dialog>
    `;
  }

  _renderSensorAlertRuleChips(f) {
    const t = this.t || ((key) => key);
    const selected = f.sensor_alert_rule_ids ?? [];
    const rules = this._sensorAlertRules();
    const known = new Set(rules.map(rule => rule.id));
    const removed = selected.filter(id => !known.has(id));
    if (!rules.length && !removed.length) {
      return html`<div class="sub-note">${t("recipes.dialogs.noSensorAlertRules")}</div>`;
    }
    return html`
      <div class="states-grid sensor-alert-rules">
        ${rules.map(rule => html`
          <button type="button" class="state-chip ${selected.includes(rule.id) ? "active" : ""}"
            aria-pressed=${selected.includes(rule.id) ? "true" : "false"}
            @click=${() => this._toggleSensorAlertRule(rule.id)}>
            ${rule.name || rule.id}
          </button>
        `)}
        ${removed.map(ruleId => html`
          <button type="button" class="state-chip active" aria-pressed="true"
            @click=${() => this._toggleSensorAlertRule(ruleId)}>
            ${t("recipes.reactions.ruleRemoved")}
          </button>
        `)}
      </div>
      ${selected.length ? html`<div class="sub-note">${t("recipes.reactionLimits.sensorAlertNote")}</div>` : ""}
    `;
  }

  _renderScheduleDialog() {
    const isAdd  = this._dialog?.mode === "schedule_add";
    const isEdit = this._dialog?.mode === "schedule_edit";
    if (!isAdd && !isEdit) return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:auto-fix" heading=${isAdd ? t("recipes.vacation.addSchedule") : t("recipes.vacation.editSchedule")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="sub-note">${t("recipes.dialogs.vacationSubtitle")}</div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield label=${t("recipes.vacation.name")} autofocus
            .value=${f.name ?? ""}
            @input=${e => this._patchForm({ name: e.target.value })}></rubise-textfield>

          <div class="actions-header">${t("recipes.vacation.scheduleControls")}</div>
          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.vacation.enabled")}</span>
              <div class="sub-note">${t("recipes.vacation.enabledHelp")}</div>
            </div>
            <ha-switch .checked=${f.enabled !== false}
              @change=${e => this._patchForm({ enabled: this._switchCheckedFromEvent(e, f.enabled !== false) })}></ha-switch>
          </div>

          <div class="dialog-grid">
            <rubise-textfield label=${t("recipes.vacation.startTime")} type="time"
              .value=${f.start_time ?? "07:00"}
              @input=${e => this._patchForm({ start_time: e.target.value })}></rubise-textfield>
            <rubise-textfield label=${t("recipes.vacation.endTime")} type="time"
              .value=${f.end_time ?? "23:00"}
              @input=${e => this._patchForm({ end_time: e.target.value })}></rubise-textfield>
          </div>
          <div class="sub-note">${t("recipes.dialogs.overnightHelp")}</div>

          <div>
            <div class="param-label" style="margin-bottom:6px">${t("recipes.vacation.days")}:</div>
            <div class="days-row">
              ${DAY_IDS.map((day, i) => html`
                <button type="button" class="day-chip ${(f.days ?? []).includes(day) ? "active" : ""}"
                  aria-pressed=${(f.days ?? []).includes(day) ? "true" : "false"}
                  @click=${() => this._toggleDay(i)}>${this._weekdayLabel(day)}</button>
              `)}
            </div>
          </div>

          ${this._renderSwitchRow(
            t("recipes.dateRange.label"), t("recipes.dateRange.help"), f.limit_dates === true,
            e => this._patchForm({
              limit_dates: this._switchCheckedFromEvent(e, f.limit_dates === true),
              start_date: f.start_date || this._currentDateKey(),
              end_date: f.end_date || this._currentDateKey(),
            }),
          )}
          ${f.limit_dates ? html`
            <div class="dialog-grid">
              <rubise-textfield label=${t("recipes.dateRange.from")} type="date"
                .value=${f.start_date || ""}
                @input=${e => this._patchForm({ start_date: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("recipes.dateRange.to")} type="date"
                .value=${f.end_date || ""}
                @input=${e => this._patchForm({ end_date: e.target.value })}></rubise-textfield>
            </div>
          ` : ""}
          <rubise-textfield label=${t("recipes.randomOffset.label")} type="number" min="0" max="60"
            .value=${String(f.random_offset_minutes ?? 0)}
            @input=${e => this._patchForm({ random_offset_minutes: Number(e.target.value || 0) })}></rubise-textfield>
          <div class="sub-note">${t("recipes.randomOffset.help")}</div>

          <div class="actions-header">${t("recipes.vacation.scopeAndControl")}</div>
          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.vacation.onlyVacationMode.label")}</span>
              <div class="sub-note">${t("recipes.vacation.onlyVacationMode.description")}</div>
            </div>
            <ha-switch .checked=${f.only_when_armed_vacation === true}
              @change=${e => this._patchForm({ only_when_armed_vacation: this._switchCheckedFromEvent(e, f.only_when_armed_vacation === true) })}></ha-switch>
          </div>

          <div class="field-row">
            <div>
              <span class="field-label">${t("recipes.vacation.manualSimulation.label")}</span>
              <div class="sub-note">${t("recipes.vacation.manualSimulation.description")}</div>
            </div>
            <ha-switch .checked=${f.manual_on === true}
              @change=${e => this._patchForm({ manual_on: this._switchCheckedFromEvent(e, f.manual_on === true) })}></ha-switch>
          </div>

          <div>
            <div class="sub-note">${t("recipes.vacation.actionsHelp")}</div>
            ${this._renderActionsSection({
              title: t("recipes.vacation.startActions"),
              addLabel: t("recipes.actions.editor.addStartAction"),
            })}
            ${f.end_time ? html`
              <div class="actions-divider"></div>
              ${this._renderActionsSection({
                listKey: "end_actions",
                title: t("recipes.vacation.endActions"),
                addLabel: t("recipes.actions.editor.addEndAction"),
                help: t("recipes.vacation.endActionsHelp"),
              })}
            ` : ""}
          </div>

        </div>
        <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
        <rubise-button slot="primaryAction" raised ?disabled=${this._saving} @click=${this._saveSchedule}>
          ${this._saving ? t("common.saving") : isAdd ? t("common.add") : t("common.save")}
        </rubise-button>
      </rubise-dialog>
    `;
  }

  _renderActionScheduleDialog() {
    const isAdd = this._dialog?.mode === "action_schedule_add";
    const isEdit = this._dialog?.mode === "action_schedule_edit";
    if (!isAdd && !isEdit) return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    return html`
      <rubise-dialog open icon="mdi:auto-fix" heading=${isAdd ? t("recipes.actionSchedules.add") : t("recipes.actionSchedules.edit")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="sub-note">${t("recipes.dialogs.actionScheduleSubtitle")}</div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield label=${t("recipes.vacation.name")} autofocus
            .value=${f.name ?? ""}
            @input=${e => this._patchForm({ name: e.target.value })}></rubise-textfield>

          <div class="field-row">
            <span class="field-label">${t("recipes.vacation.enabled")}</span>
            <ha-switch .checked=${f.enabled !== false}
              @change=${e => this._patchForm({ enabled: this._switchCheckedFromEvent(e, f.enabled !== false) })}></ha-switch>
          </div>

          <div class="dialog-grid">
            <rubise-textfield label=${t("recipes.vacation.startTime")} type="time"
              .value=${f.start_time ?? "23:00"}
              @input=${e => this._patchForm({ start_time: e.target.value })}></rubise-textfield>
            <rubise-textfield label=${t("recipes.vacation.endTime")} type="time"
              .value=${f.end_time ?? ""}
              @input=${e => this._patchForm({ end_time: e.target.value })}></rubise-textfield>
          </div>

          ${this._renderRepeatFields(f)}
          ${f.repeat === "once" ? html`<div class="sub-note">${t("recipes.dialogs.overnightHelp")}</div>` : html`
          <div>
            <div class="param-label" style="margin-bottom:6px">${t("recipes.vacation.days")}:</div>
            <div class="days-row">
              ${DAY_IDS.map((day, i) => html`
                <button type="button" class="day-chip ${(f.days ?? []).includes(day) ? "active" : ""}"
                  aria-pressed=${(f.days ?? []).includes(day) ? "true" : "false"}
                  @click=${() => this._toggleDay(i)}>${this._weekdayLabel(day)}</button>
              `)}
            </div>
            <div class="sub-note">${t("recipes.dialogs.overnightHelp")}</div>
          </div>`}

          <div>
            <div class="param-label">${t("recipes.actionSchedules.modeFilter")}</div>
            <select class="ha-select"
              @change=${e => this._patchForm({ mode_filter: { mode: e.target.value, modes: [] } })}>
              ${MODE_FILTER_OPTIONS.map(opt => html`
                <option value=${opt.value} ?selected=${(f.mode_filter?.mode || "always") === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
          </div>

          ${this._renderActionsSection({
            title: t("recipes.actionSchedules.startActions"),
            help: t("recipes.actions.editorHelp"),
            addLabel: t("recipes.actions.editor.addScheduledAction"),
          })}
          ${f.end_time ? html`
            <div class="actions-divider"></div>
            ${this._renderActionsSection({
              listKey: "end_actions",
              title: t("recipes.actionSchedules.endActions"),
              help: t("recipes.actionSchedules.endActionsHelp"),
              addLabel: t("recipes.actions.editor.addEndAction"),
            })}
            ${isEdit ? html`
              <rubise-button outlined @click=${() => {
                const schedule = (this.config?.sensor_manager?.recipes?.action_schedules || [])
                  .find(item => item.id === this._dialog.id);
                if (schedule) this._regenerateEndActions("action_schedules", schedule);
              }}>${t("recipes.actionSchedules.regenerateEndActions")}</rubise-button>
            ` : ""}
          ` : ""}

        </div>
        <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
        <rubise-button slot="primaryAction" raised ?disabled=${this._saving} @click=${this._saveActionSchedule}>
          ${this._saving ? t("common.saving") : isAdd ? t("common.add") : t("common.save")}
        </rubise-button>
      </rubise-dialog>
    `;
  }

  _renderAlarmScheduleDialog() {
    const isAdd = this._dialog?.mode === "alarm_schedule_add";
    const isEdit = this._dialog?.mode === "alarm_schedule_edit";
    if (!isAdd && !isEdit) return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    const isDisarm = f.action === "disarm";
    return html`
      <rubise-dialog open icon="mdi:auto-fix" heading=${isAdd ? t("recipes.scheduler.add") : t("recipes.scheduler.edit")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="sub-note">${t("recipes.dialogs.alarmScheduleSubtitle")}</div>
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          <rubise-textfield label=${t("recipes.vacation.name")} autofocus
            .value=${f.name ?? ""}
            @input=${e => this._patchForm({ name: e.target.value })}></rubise-textfield>

          <div class="field-row">
            <span class="field-label">${t("recipes.vacation.enabled")}</span>
            <ha-switch .checked=${f.enabled !== false}
              @change=${e => this._patchForm({ enabled: this._switchCheckedFromEvent(e, f.enabled !== false) })}></ha-switch>
          </div>

          <div>
            <div class="param-label">${t("recipes.scheduler.alarmAction")}</div>
            <select class="ha-select"
              @change=${e => this._patchForm({ action: e.target.value, allow_scheduled_disarm: e.target.value === "disarm" ? false : f.allow_scheduled_disarm })}>
              ${ALARM_SCHEDULE_ACTIONS.map(opt => html`
                <option value=${opt.value} ?selected=${f.action === opt.value}>${t(opt.labelKey)}</option>
              `)}
            </select>
          </div>

          <rubise-textfield label=${t("recipes.scheduler.time")} type="time"
            .value=${f.time ?? "22:00"}
            @input=${e => this._patchForm({ time: e.target.value })}></rubise-textfield>

          ${this._renderRepeatFields(f)}
          ${f.repeat === "once" ? "" : html`
          <div>
            <div class="param-label" style="margin-bottom:6px">${t("recipes.vacation.days")}:</div>
            <div class="days-row">
              ${DAY_IDS.map((day, i) => html`
                <button type="button" class="day-chip ${(f.days ?? []).includes(day) ? "active" : ""}"
                  aria-pressed=${(f.days ?? []).includes(day) ? "true" : "false"}
                  @click=${() => this._toggleDay(i)}>${this._weekdayLabel(day)}</button>
              `)}
            </div>
          </div>`}

          <div class="sub-note">${t("recipes.time.automaticTimezone", { timezone: this.hass?.config?.time_zone || "UTC" })}</div>
          ${isDisarm ? "" : this._renderNobodyHomeField(f)}

          <ha-alert alert-type="info">${t("recipes.scheduler.scopedApprovalHelp")}</ha-alert>

          ${isDisarm ? html`
            <div class="warning-box">${t("recipes.scheduler.disarmWarning")}</div>
            <div class="field-row">
              <div>
                <span class="field-label">${t("recipes.scheduler.allowDisarm")}</span>
                <div class="sub-note">${t("recipes.scheduler.allowDisarmHelp")}</div>
              </div>
              <ha-switch .checked=${f.allow_scheduled_disarm === true}
                @change=${e => this._patchForm({ allow_scheduled_disarm: this._switchCheckedFromEvent(e, f.allow_scheduled_disarm === true) })}></ha-switch>
            </div>
          ` : ""}

          ${this._renderActionsSection({
            optional: true,
            title: t("recipes.scheduler.successActions"),
            help: t("recipes.scheduler.successActionsHelp"),
            addLabel: t("recipes.actions.editor.addSuccessAction"),
          })}

        </div>
        <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
        <rubise-button slot="primaryAction" raised ?disabled=${this._saving} @click=${this._saveAlarmSchedule}>
          ${this._saving ? t("common.saving") : isAdd ? t("common.add") : t("common.save")}
        </rubise-button>
      </rubise-dialog>
    `;
  }

  // ── Tags ─────────────────────────────────────────────────────────

  _tagLastUsed(record) {
    return tagLastUsed(record, {
      t: this.t || ((key) => key),
      when: this._formatScheduleLastRun(record.last_run_at),
      outcome: this._scheduleLastResultLabel(record),
    });
  }

  /** Open what the Credential Manager links to: a tag, or the form for a new one. */
  openTag({ id = "", homeAssistantTag = null, list = false } = {}) {
    this._section = "tags";
    if (id || list) {
      const tag = this.config?.sensor_manager?.recipes?.action_tags?.find(item => item.id === id);
      // Deleted in the meantime: the list says as much.
      if (tag) this._openEditTag(tag);
      return;
    }
    this._openAddTag();
    if (homeAssistantTag) {
      this._patchForm({ link: `ha:${homeAssistantTag.id}`, name: homeAssistantTag.name || "" });
    }
  }

  async _loadTagOptions() {
    try {
      this._tagOptions = await this.hass.callApi("GET", "home_alarm/action_tags");
      void addMissingHomeAssistantTags(this.hass, this._tagOptions);
    } catch (error) {
      this._error = this._saveErrorMessage(error);
    }
  }

  _openAddTag() {
    this._loadTagOptions();
    this._dialog = { mode: "tag_add" };
    this._form = {
      name: "", enabled: true, alarm_action: "", arm_action: "arm_home", actions: [], second_actions: [],
      start_home_assistant: false, notify_admins: false, who: "", user_ids: [], device_ids: [],
      reader_ids: [], days: [...DAY_IDS],
      start_time: "", end_time: "", mode_filter: { mode: "always", modes: [] },
      end_date: "", cooldown_seconds: 3, link: "rubise",
    };
    this._error = null;
    this._saving = false;
  }

  /** Fill the form from a ready-made tag. Everything can still be changed. */
  _useReadyMadeTag({ id, record }) {
    const t = this.t || ((key) => key);
    this._patchForm({
      name: t(`recipes.tags.start.${id}`),
      alarm_action: record.alarm_action || "",
      actions: (record.actions || []).map(actionFromStorage),
      second_actions: (record.second_actions || []).map(actionFromStorage),
      // "Anyone" is only right until an action is added that needs care.
      who: record.who === "anyone" ? "" : record.who || "",
    });
  }

  _openEditTag(tag) {
    this._loadTagOptions();
    this._dialog = { mode: "tag_edit", id: tag.id };
    this._form = {
      name: tag.name || "",
      enabled: tag.enabled !== false,
      alarm_action: tag.alarm_action || "",
      arm_action: tag.arm_action || "arm_home",
      actions: (tag.actions || []).map(actionFromStorage),
      second_actions: (tag.second_actions || []).map(actionFromStorage),
      start_home_assistant: tag.start_home_assistant === true,
      notify_admins: tag.notify_admins === true,
      who: tag.who || "identity",
      user_ids: [...(tag.user_ids || [])],
      device_ids: [...(tag.device_ids || [])],
      reader_ids: [...(tag.reader_ids || [])],
      days: tag.days?.length ? [...tag.days] : [...DAY_IDS],
      start_time: tag.time_window?.start || "",
      end_time: tag.time_window?.end || "",
      mode_filter: tag.mode_filter || { mode: "always", modes: [] },
      end_date: tag.end_date || "",
      cooldown_seconds: tag.cooldown_seconds ?? 3,
      // "" keeps the sticker, label or Home Assistant tag it has.
      link: "",
    };
    this._error = null;
    this._saving = false;
  }

  /** A tag that only arms, or only disarms, has no second set of actions. */
  _tagSecondActions(f) {
    return !f.alarm_action || f.alarm_action === "switch" ? f.second_actions || [] : [];
  }

  _tagNeedsCare(f) {
    return [...(f.actions || []), ...this._tagSecondActions(f)].some(action => (
      action.type === "event" || action.ui_type === "event"
      || CARE_DOMAINS.includes(inferDomain(action.entity_id)) || CARE_DOMAINS.includes(action.domain)
      || CARE_DOMAINS.includes(inferDomain(action.service_name))));
  }

  /** Until someone chooses, a panel only asks who it is when a step needs care. */
  _tagWho(f) {
    return f.who || (this._tagNeedsCare(f) ? "identity" : "anyone");
  }

  _saveTag() {
    if (this._saving) return;
    const f = this._form;
    const t = this.t || ((key) => key);
    const fail = text => { this._error = text; };
    if (!f.name?.trim()) return fail(t("recipes.validation.nameRequired"));
    const currentLink = (this.config?.sensor_manager?.recipes?.action_tags || [])
      .find(tag => tag.id === this._dialog.id)?.link?.type;
    const homeAssistantTag = f.link ? f.link.startsWith("ha:") : currentLink === "home_assistant";
    const second = this._tagSecondActions(f);
    if (!f.actions.length && !second.length && !f.alarm_action && !f.start_home_assistant && !homeAssistantTag) {
      return fail(t("recipes.tags.nothing"));
    }
    const actionError = this._validateActions({ optional: true })
      || this._validateActionList(second, { optional: true });
    if (actionError) return fail(actionError);
    let actions;
    let secondActions;
    try {
      actions = f.actions.map(actionToStorage);
      secondActions = second.map(actionToStorage);
    } catch {
      return fail(t("recipes.validation.invalidJson"));
    }
    if ([...actions, ...secondActions].some(action => ["alarm_control_panel", "home_alarm"].includes(action.domain))) {
      return fail(this._recipeCodeLabel("alarm_step_not_allowed"));
    }
    if (!f.days.length) return fail(t("recipes.validation.daysRequired"));
    if (Boolean(f.start_time) !== Boolean(f.end_time)) return fail(t("recipes.validation.invalidTime"));
    const cooldown = Number(f.cooldown_seconds);
    if (!Number.isInteger(cooldown) || cooldown < 0 || cooldown > 3600) {
      return fail(t("recipes.issues.invalid_cooldown_seconds"));
    }
    const record = {
      id: this._dialog.id ?? uuid(),
      name: f.name.trim(),
      enabled: f.enabled !== false,
      alarm_action: f.alarm_action || null,
      arm_action: f.alarm_action === "switch" ? f.arm_action : null,
      actions,
      second_actions: secondActions,
      start_home_assistant: f.start_home_assistant === true,
      notify_admins: f.notify_admins === true,
      who: this._tagWho(f),
      user_ids: f.user_ids,
      device_ids: f.device_ids,
      reader_ids: f.reader_ids,
      days: f.days,
      time_window: f.start_time ? { start: f.start_time, end: f.end_time } : null,
      mode_filter: f.mode_filter,
      end_date: f.end_date || null,
      cooldown_seconds: cooldown,
    };
    const link = f.link === "rubise" ? { type: "rubise" }
      : f.link.startsWith("ha:") ? { type: "home_assistant", tag_id: f.link.slice(3) } : null;
    this._saveRecipeRecord("action_tags", record, {
      values: link ? { link } : {},
      // Its new code still has to get onto a sticker or a label.
      onSaved: () => {
        if (record.start_home_assistant) void addMissingHomeAssistantTags(this.hass);
        if (f.link === "rubise" && !this._dialog) this._openTagLabel(record);
      },
    });
  }

  async _openTagLabel(tag) {
    const generation = this._viewGeneration;
    this._error = null;
    try {
      const label = await loadTagLabel(this.hass, tag.id);
      if (this._viewRequestIsCurrent(generation)) this._tagLabel = label;
    } catch (error) {
      this._error = this._saveErrorMessage(error);
    }
  }

  _renderTags() {
    const t = this.t || ((key) => key);
    const tags = this.config?.sensor_manager?.recipes?.action_tags ?? [];
    return html`
      <ha-card>
        <div class="section-title">${t("recipes.tabs.tags")}</div>
        <div class="section-description">${t("recipes.tags.help")}</div>
        <div class="section-description">${t("recipes.tags.personalNote")}
          <button type="button" class="text-link" @click=${() => this.dispatchEvent(new CustomEvent("navigate-tab", {
            bubbles: true, composed: true, detail: { tab: "credential_manager", innerTab: "credentials" },
          }))}>${t("recipes.tags.openCredentialManager")}</button>
        </div>
        ${tags.length === 0 ? html`<div class="empty-row">${t("recipes.tags.empty")}</div>` : ""}
        ${tags.map(tag => {
          const busy = this._recipeBusy("action_tags", tag.id);
          const does = tagDoes(tag, this._textView());
          return html`
          <div class="item-row">
            <ha-icon icon="mdi:tag-outline" style="color:var(--rubise-text-2);--mdc-icon-size:28px"></ha-icon>
            <div class="item-info">
              <div class="item-label">${tag.name}</div>
              <div class="item-meta">
                ${this._renderOperationalState(tag)}
                ${does.join(" · ")}
                <br>${this._tagLastUsed(tag)}
              </div>
            </div>
            <div class="actions">
              ${tag.link?.type === "rubise" ? html`<rubise-button outlined @click=${() => this._openTagLabel(tag)}>${t("recipes.tags.label")}</rubise-button>` : ""}
              <ha-switch ?disabled=${busy} .checked=${tag.enabled !== false} @change=${() => this._setRecipeEnabled("action_tags", tag)}></ha-switch>
              <rubise-button outlined ?disabled=${busy} @click=${() => this._duplicateRecipeRecord("action_tags", tag)}>${t("common.duplicate")}</rubise-button>
              <rubise-button outlined ?disabled=${busy} @click=${() => this._openEditTag(tag)}>${t("common.edit")}</rubise-button>
              <rubise-button outlined ?disabled=${busy} class="danger-btn" @click=${() => this._deleteRecipeRecord("action_tags", tag)}>${t("common.delete")}</rubise-button>
            </div>
          </div>`;
        })}
        <div class="add-row">
          <rubise-button raised @click=${this._openAddTag}>${t("recipes.tags.add")}</rubise-button>
        </div>
      </ha-card>
    `;
  }

  /** Names to choose from. One that no longer exists stays, because it still counts. */
  _renderTagChoices(label, key, choices) {
    const t = this.t || ((k) => k);
    const selected = this._form[key] || [];
    const gone = selected.filter(id => !choices.some(choice => choice.id === id)).map(id => ({ id, name: t("common.unavailable") }));
    const toggle = id => this._patchForm({
      [key]: selected.includes(id) ? selected.filter(item => item !== id) : [...selected, id],
    });
    return html`
      <div>
        <div class="param-label">${label}</div>
        <div class="days-row">
          ${[...choices, ...(this._tagOptions ? gone : [])].map(({ id, name }) => html`
            <button type="button" class="state-chip ${selected.includes(id) ? "active" : ""}"
              aria-pressed=${String(selected.includes(id))} @click=${() => toggle(id)}>${name}</button>
          `)}
        </div>
      </div>
    `;
  }

  _renderTagLinkField(f, tag) {
    const t = this.t || ((key) => key);
    const homeAssistantTags = this._tagOptions?.home_assistant_tags ?? [];
    const homeAssistantName = id => t("recipes.tags.linkHomeAssistant", {
      name: homeAssistantTags.find(item => item.tag_id === id)?.name || id,
    });
    const current = tag?.link;
    const currentText = current?.type === "home_assistant" ? homeAssistantName(current.tag_id)
      : t(current?.type === "scan" ? "recipes.tags.linkScanned" : "recipes.tags.linkRubise");
    return html`
      <div>
        <div class="param-label">${t("recipes.tags.link")}</div>
        <select class="ha-select" @change=${e => this._patchForm({ link: e.target.value })}>
          ${tag ? html`<option value="" ?selected=${!f.link}>${currentText}</option>` : ""}
          <option value="rubise" ?selected=${f.link === "rubise"}>${t(
            !tag ? "recipes.tags.linkRubise" : current?.type === "rubise" ? "recipes.tags.replace" : "recipes.tags.linkRubise",
          )}</option>
          ${homeAssistantTags.filter(item => item.tag_id !== current?.tag_id && (!item.used_as || f.link === `ha:${item.tag_id}`)).map(item => html`
            <option value=${`ha:${item.tag_id}`} ?selected=${f.link === `ha:${item.tag_id}`}>${homeAssistantName(item.tag_id)}</option>
          `)}
        </select>
        ${tag && f.link && current?.type === "rubise" ? html`<div class="sub-note">${t("recipes.tags.replaceBody")}</div>` : ""}
      </div>
    `;
  }

  _renderTagDialog() {
    const isAdd = this._dialog?.mode === "tag_add";
    if (!isAdd && this._dialog?.mode !== "tag_edit") return html``;
    const f = this._form;
    const t = this.t || ((key) => key);
    const tag = isAdd ? null : (this.config?.sensor_manager?.recipes?.action_tags || []).find(item => item.id === this._dialog.id);
    const who = this._tagWho(f);
    const checked = (event, fallback) => this._switchCheckedFromEvent(event, fallback);
    return html`
      <rubise-dialog open icon="mdi:tag-outline" heading=${isAdd ? t("recipes.tags.add") : tag?.name || f.name} @closed=${this._closeDialog}>
        <div class="dialog-form">
          ${this._error ? html`<ha-alert alert-type="error">${this._error}</ha-alert>` : ""}
          ${isAdd && this._tagOptions?.ready_made?.length ? html`
            <div>
              <div class="param-label">${t("recipes.tags.start.title")}</div>
              <div class="days-row">
                ${this._tagOptions.ready_made.map(start => html`
                  <button type="button" class="state-chip" @click=${() => this._useReadyMadeTag(start)}>${t(`recipes.tags.start.${start.id}`)}</button>
                `)}
              </div>
            </div>` : ""}
          <rubise-textfield label=${t("users.name")} autofocus maxlength="80"
            .value=${f.name ?? ""}
            @input=${e => this._patchForm({ name: e.target.value })}></rubise-textfield>
          ${this._renderSwitchRow(t("recipes.vacation.enabled"), "", f.enabled !== false,
            e => this._patchForm({ enabled: checked(e, f.enabled !== false) }))}

          <div class="dialog-grid">
            <div>
              <div class="param-label">${t("common.alarm")}</div>
              <select class="ha-select" @change=${e => this._patchForm({ alarm_action: e.target.value })}>
                <option value="" ?selected=${!f.alarm_action}>${t("recipes.tags.alarmNone")}</option>
                ${ALARM_SCHEDULE_ACTIONS.map(item => html`
                  <option value=${item.value} ?selected=${f.alarm_action === item.value}>${t(item.labelKey)}</option>
                `)}
                <option value="switch" ?selected=${f.alarm_action === "switch"}>${t("recipes.tags.alarmSwitch")}</option>
              </select>
            </div>
            ${f.alarm_action === "switch" ? html`
              <div>
                <div class="param-label">${t("recipes.tags.alarmMode")}</div>
                <select class="ha-select" @change=${e => this._patchForm({ arm_action: e.target.value })}>
                  ${SMART_ARM_ACTIONS.map(item => html`
                    <option value=${item.value} ?selected=${f.arm_action === item.value}>${t(item.labelKey)}</option>
                  `)}
                </select>
              </div>
            ` : ""}
          </div>

          ${this._renderActionsSection({
            title: t("common.actions"),
            help: f.alarm_action ? t("recipes.tags.actionsAfterAlarm") : "",
          })}
          ${!f.alarm_action || f.alarm_action === "switch" ? html`
            <div class="actions-divider"></div>
            ${this._renderActionsSection({
              listKey: "second_actions",
              title: t(f.alarm_action ? "recipes.tags.whenDisarming" : "recipes.tags.nextScan"),
              help: t(f.alarm_action ? "recipes.tags.whenDisarmingHelp" : "recipes.tags.nextScanHelp"),
            })}
            <div class="actions-divider"></div>` : ""}
          ${this._renderSwitchRow(t("recipes.tags.homeAssistant"), t("recipes.tags.homeAssistantHelp"), f.start_home_assistant === true,
            e => this._patchForm({ start_home_assistant: checked(e, f.start_home_assistant === true) }))}
          ${this._renderSwitchRow(t("recipes.tags.notify"), t("recipes.tags.notifyHelp"), f.notify_admins === true,
            e => this._patchForm({ notify_admins: checked(e, f.notify_admins === true) }))}

          <div class="actions-divider"></div>
          <div class="actions-header">${t("recipes.tags.who")}</div>
          <div>
            <div class="param-label">${t("recipes.tags.onPanel")}</div>
            <select class="ha-select" @change=${e => this._patchForm({ who: e.target.value })}>
              <option value="identity" ?selected=${who === "identity"}>${t("recipes.tags.ask")}</option>
              <option value="anyone" ?selected=${who === "anyone"}>${t("recipes.tags.anyone")}</option>
            </select>
            <div class="sub-note">${t("recipes.tags.onPanelHelp")}</div>
          </div>
          ${who === "anyone" && !f.alarm_action && this._tagNeedsCare(f) ? html`
            <ha-alert alert-type="warning">${t("recipes.tags.anyoneWarning")}</ha-alert>` : ""}
          ${this._renderTagChoices(t("recipes.tags.people"), "user_ids", this._tagOptions?.people ?? [])}
          ${this._tagOptions?.devices?.length || f.device_ids?.length
            ? this._renderTagChoices(t("recipes.tags.devices"), "device_ids", this._tagOptions?.devices ?? []) : ""}
          <div class="sub-note">${t("recipes.tags.noneIsAll")}</div>
          ${this._tagOptions?.readers?.length || f.reader_ids?.length ? html`
            ${this._renderTagChoices(t("recipes.tags.readers"), "reader_ids", this._tagOptions?.readers ?? [])}
            <div class="sub-note">${t("recipes.tags.readersHelp")}</div>` : ""}

          <div class="actions-divider"></div>
          <div class="actions-header">${t("recipes.tags.when")}</div>
          <div class="days-row">
            ${DAY_IDS.map((day, i) => html`
              <button type="button" class="day-chip ${f.days.includes(day) ? "active" : ""}"
                aria-pressed=${String(f.days.includes(day))} @click=${() => this._toggleDay(i)}>${this._weekdayLabel(day)}</button>
            `)}
          </div>
          ${this._renderSwitchRow(t("recipes.tags.onlyBetween"), "", Boolean(f.start_time || f.end_time),
            e => this._patchForm(checked(e, Boolean(f.start_time)) ? { start_time: "07:00", end_time: "22:00" } : { start_time: "", end_time: "" }))}
          ${f.start_time || f.end_time ? html`
            <div class="dialog-grid">
              <rubise-textfield label=${t("recipes.vacation.startTime")} type="time" .value=${f.start_time}
                @input=${e => this._patchForm({ start_time: e.target.value })}></rubise-textfield>
              <rubise-textfield label=${t("recipes.vacation.endTime")} type="time" .value=${f.end_time}
                @input=${e => this._patchForm({ end_time: e.target.value })}></rubise-textfield>
            </div>` : ""}
          <div>
            <div class="param-label">${t("recipes.actionSchedules.modeFilter")}</div>
            <select class="ha-select" @change=${e => this._patchForm({ mode_filter: { mode: e.target.value, modes: [] } })}>
              ${MODE_FILTER_OPTIONS.map(option => html`
                <option value=${option.value} ?selected=${(f.mode_filter?.mode || "always") === option.value}>${t(option.labelKey)}</option>
              `)}
            </select>
          </div>
          ${this._renderSwitchRow(t("recipes.tags.ends"), "", Boolean(f.end_date),
            e => this._patchForm({ end_date: checked(e, Boolean(f.end_date)) ? this._currentDateKey() : "" }))}
          ${f.end_date ? html`
            <rubise-textfield label=${t("recipes.tags.lastDay")} type="date" .value=${f.end_date}
              @input=${e => { if (e.target.value) this._patchForm({ end_date: e.target.value }); }}></rubise-textfield>` : ""}
          <rubise-textfield label=${t("recipes.tags.pause")} type="number" min="0" max="3600"
            .value=${String(f.cooldown_seconds ?? 3)}
            @input=${e => this._patchForm({ cooldown_seconds: e.target.value })}></rubise-textfield>

          <div class="actions-divider"></div>
          ${this._renderTagLinkField(f, tag)}
        </div>
        <rubise-button slot="secondaryAction" @click=${this._closeDialog}>${t("common.cancel")}</rubise-button>
        <rubise-button slot="primaryAction" raised ?disabled=${this._saving} @click=${this._saveTag}>
          ${this._saving ? t("common.saving") : isAdd ? t("common.add") : t("common.save")}
        </rubise-button>
      </rubise-dialog>
    `;
  }

  _renderTagLabelDialog() {
    if (!this._tagLabel) return html``;
    return renderTagLabel(this._tagLabel, {
      html, t: this.t || ((key) => key), onClose: () => { this._tagLabel = null; },
    });
  }

  render() {
    if (!this.config) return html``;
    const t = this.t || ((key) => key);
    const activeSection = SECTIONS.includes(this._section) ? this._section : "alarm_scheduler";
    const dependencyIssues = Object.values(this.config?.notifications?.devices || {}).reduce((count, device) => {
      if (device?.lifecycle_state !== "excluded") return count;
      const bindings = Array.isArray(device?.exclusion_recovery?.bindings) ? device.exclusion_recovery.bindings : [];
      const manual = Array.isArray(device?.exclusion_recovery?.manual_dependencies) ? device.exclusion_recovery.manual_dependencies : [];
      return count + bindings.filter(item => item?.kind === "smart_arm_profile").length
        + manual.filter(item => item?.kind === "quick_arm_device").length;
    }, 0);
    return html`
      ${this._error && !this._dialog ? html`
        <ha-alert alert-type="error" role="status" aria-live="assertive">${this._error}</ha-alert>
      ` : ""}
      ${dependencyIssues ? html`<ha-alert alert-type="warning">
        ${t("notificationDependencyHealth.recipes", { count: dependencyIssues })}
        <rubise-button dense @click=${() => this.dispatchEvent(new CustomEvent("navigate-tab", { bubbles: true, composed: true, detail: { tab: "devices", section: "mobile" } }))}>${t("notificationDependencyHealth.action")}</rubise-button>
      </ha-alert>` : ""}
      <header class="feature-header">
        <div class="feature-icon" aria-hidden="true"><ha-icon icon="mdi:auto-fix"></ha-icon></div>
        <div class="feature-copy">
          <h1>${t("recipes.title")}</h1>
          <p class="feature-subtitle">${t("recipes.description")}</p>
        </div>
        <div class="header-actions">
          <rubise-context-help-button label=${t("help.recipes.openAria")} @click=${this._openRecipesHelp}></rubise-context-help-button>
        </div>
      </header>
      <div class="toolbar">
        <div class="seg-control" role="tablist" aria-label=${t("recipes.title")}>
          <button class="seg-btn ${activeSection === "alarm_scheduler" ? "active" : ""}" role="tab" aria-selected=${String(activeSection === "alarm_scheduler")}
            @click=${() => { this._section = "alarm_scheduler"; }}>${t("recipes.tabs.alarmScheduler")}</button>
          <button class="seg-btn ${activeSection === "smart_arm" ? "active" : ""}" role="tab" aria-selected=${String(activeSection === "smart_arm")}
            @click=${() => { this._section = "smart_arm"; }}>${t("recipes.tabs.smartArmTriggers")}</button>
          <button class="seg-btn ${activeSection === "reactions" ? "active" : ""}" role="tab" aria-selected=${String(activeSection === "reactions")}
            @click=${() => { this._section = "reactions"; }}>${t("recipes.tabs.alarmReactions")}</button>
          <button class="seg-btn ${activeSection === "action_schedules" ? "active" : ""}" role="tab" aria-selected=${String(activeSection === "action_schedules")}
            @click=${() => { this._section = "action_schedules"; }}>${t("recipes.tabs.actionSchedules")}</button>
          <button class="seg-btn ${activeSection === "vacation_schedules" ? "active" : ""}" role="tab" aria-selected=${String(activeSection === "vacation_schedules")}
            @click=${() => { this._section = "vacation_schedules"; }}>${t("recipes.tabs.vacationSchedules")}</button>
          <button class="seg-btn ${activeSection === "tags" ? "active" : ""}" role="tab" aria-selected=${String(activeSection === "tags")}
            @click=${() => { this._section = "tags"; }}>${t("recipes.tabs.tags")}</button>
        </div>
      </div>
      ${activeSection === "alarm_scheduler" ? this._renderAlarmScheduler() : ""}
      ${activeSection === "smart_arm" ? this._renderSmartArmTriggers() : ""}
      ${activeSection === "reactions" ? this._renderReactions() : ""}
      ${activeSection === "action_schedules" ? this._renderActionSchedules() : ""}
      ${activeSection === "vacation_schedules" ? this._renderSchedules() : ""}
      ${activeSection === "tags" ? this._renderTags() : ""}
      ${this._renderSmartArmDialog()}
      ${this._renderLocationAwareSetupDialog()}
      ${this._renderLocationMapUnavailableDialog()}
      ${this._renderPhoneDepartureHistoryDialog()}
      ${this._renderPhoneDepartureHistoryDetailDialog()}
      ${this._renderLocationAwareDialog()}
      ${this._renderReactionDialog()}
      ${this._renderScheduleDialog()}
      ${this._renderActionScheduleDialog()}
      ${this._renderAlarmScheduleDialog()}
      ${this._renderTagDialog()}
      ${this._renderTagLabelDialog()}
      ${this._helpOpen ? html`
        <rubise-context-help-dialog
          section="recipes"
          .config=${this.config}
          .context=${{ activeSection }}
          .t=${this.t}
          .initialTopic=${this._helpTopic}
          @context-help-close=${this._closeRecipesHelp}
          @context-help-local=${this._handleRecipesHelpLocal}>
        </rubise-context-help-dialog>
      ` : ""}
    `;
  }
}

customElements.define("ha-alarm-recipes", HomeAlarmRecipes);
