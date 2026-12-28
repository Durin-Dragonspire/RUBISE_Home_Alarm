export const DEFAULT_CONFIG = {
  entity: "",
  name: "RUBISE Home Alarm",
  layout: "auto",
  auto_profile: "balanced",
  update_mode: "auto",
  size: "auto",
  keypad_mode: "auto",
  fast_feedback: "auto",
  unavailable_grace_seconds: "auto",
  theme: "auto",
  match_theme_elements: "auto",
  show_header_icon: "auto",
  theme_glow: "auto",
  pin_takeover_enabled: "auto",
  pin_takeover_timeout: "auto",
  keypad_button_size: "auto",
  keypad_density: "auto",
  pin_prompt_arm: "system",
  pin_prompt_disarm: "system",
  pin_entry_mode: "auto",
  show_keypad: "auto",
  mask_pin: true,
  clear_pin_after_action: true,
  pin_clear_timeout: 15000,
  show_countdown: true,
  countdown_style: "auto",
  show_recent_sensors: true,
  recent_activity_limit: "auto",
  recent_sensor_count: "auto",
  show_active_sensors: true,
  active_sensor_limit: "auto",
  activity_time_format: "elapsed",
  more_view_mode: "takeover",
  show_sensor_source: "auto",
  show_sensor_duration: "auto",
  show_zones: "auto",
  show_user_feedback: true,
  show_source_health: false,
  show_history_button: true,
  show_sos_incidents: "auto",
  show_duress_incidents: "auto",
  show_sos_button: "auto",
  sos_button_hold_seconds: "auto",
  show_sos_acknowledge: "auto",
  show_sos_clear: "auto",
  monitor_controls: false,
  language: "auto",
  icon_url: "",
  hidden_action_enabled: false,
  hidden_action_type: "sos",
  hidden_action_profile: "duress",
  hidden_action_behavior: "silent_duress",
  hidden_action_gesture: "disabled",
  hidden_action_hold_seconds: 3,
  hidden_action_pin_button: "0",
  hidden_action_confirm: true,
  hidden_actions: [],
  sos: {
    enabled: false,
    gesture: "long_press_disarm",
    hold_seconds: 3,
    profile: "duress",
    behavior: "silent_duress",
    show_hint: false,
  },
};

export function mergeConfig(config = {}) {
  return {
    ...DEFAULT_CONFIG,
    ...config,
    sos: { ...DEFAULT_CONFIG.sos, ...(config.sos || {}) },
  };
}

export function clampChoice(value, allowed, fallback) {
  return allowed.includes(value) ? value : fallback;
}

// Theme glow level. Booleans are the earlier on/off form of the setting.
export const THEME_GLOW_LEVELS = ["off", "soft", "full"];
export function normalizeThemeGlow(value, fallback = "soft") {
  if (value === true || value === "true") return "soft";
  if (value === false || value === "false") return "off";
  const level = String(value ?? "").trim().toLowerCase();
  return THEME_GLOW_LEVELS.includes(level) ? level : fallback;
}

export function normalizeCardSize(value, fallback = 100) {
  if (value === "auto" || value === undefined || value === null || value === "") return fallback;
  if (typeof value === "boolean") return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  const clamped = Math.min(250, Math.max(50, parsed));
  return Number(clamped.toFixed(2));
}

// "auto" (or a value that isn't a number) follows the panel's global default.
function autoNumber(value, min, max) {
  if (value === null || value === "" || typeof value === "boolean") return "auto";
  const parsed = Number(value);
  return Number.isFinite(parsed) ? Math.min(max, Math.max(min, Math.round(parsed))) : "auto";
}

export function sanitizeConfig(config = {}) {
  const merged = mergeConfig(config);
  const rawName = String(merged.name || "").trim();
  merged.name = rawName ? rawName.slice(0, 128) : DEFAULT_CONFIG.name;
  merged.icon_url = String(merged.icon_url || "").trim();
  merged.layout = clampChoice(merged.layout, ["auto", "compact", "standard", "monitor", "wall", "wall_panel"], "auto");
  merged.auto_profile = clampChoice(merged.auto_profile, ["balanced", "control_first", "monitor_first"], "balanced");
  merged.update_mode = clampChoice(merged.update_mode, ["auto", "events", "polling"], "auto");
  merged.size = merged.size === "auto" ? "auto" : normalizeCardSize(merged.size, 100);
  merged.keypad_mode = clampChoice(merged.keypad_mode, ["auto", "always", "hidden"], "always");
  merged.fast_feedback = merged.fast_feedback === "auto" ? "auto" : merged.fast_feedback !== false;
  merged.unavailable_grace_seconds = autoNumber(merged.unavailable_grace_seconds, 0, 30);
  merged.theme = clampChoice(merged.theme, ["auto", "rubise", "merlot", "blue", "noir", "red", "gold", "green", "pink"], "auto");
  merged.language = String(merged.language || "auto").trim() || "auto";
  merged.match_theme_elements = merged.match_theme_elements === "auto" ? "auto" : merged.match_theme_elements !== false;
  merged.show_header_icon = merged.show_header_icon === "auto" ? "auto" : merged.show_header_icon !== false;
  merged.theme_glow = normalizeThemeGlow(merged.theme_glow, "auto");
  merged.pin_takeover_enabled = merged.pin_takeover_enabled === "auto" ? "auto" : merged.pin_takeover_enabled !== false;
  merged.pin_takeover_timeout = autoNumber(merged.pin_takeover_timeout, 10, 120);
  merged.keypad_button_size = clampChoice(merged.keypad_button_size, ["auto", "small", "medium", "large", "xl", "custom"], "auto");
  merged.keypad_density = clampChoice(merged.keypad_density, ["auto", "compact", "balanced", "comfortable"], "auto");
  merged.activity_time_format = clampChoice(merged.activity_time_format, ["elapsed", "clock", "both"], "elapsed");
  merged.more_view_mode = clampChoice(merged.more_view_mode, ["dialog", "takeover"], "takeover");
  merged.pin_prompt_arm = clampChoice(merged.pin_prompt_arm, ["system", "always", "on_reject"], "system");
  merged.pin_prompt_disarm = clampChoice(merged.pin_prompt_disarm, ["system", "always", "on_reject"], "system");
  merged.pin_entry_mode = clampChoice(merged.pin_entry_mode, ["auto", "keypad", "text", "hidden_until_needed"], "auto");
  merged.countdown_style = clampChoice(merged.countdown_style, ["auto", "bar", "ring", "text"], "auto");
  merged.show_sos_incidents = merged.show_sos_incidents === "auto" ? "auto" : merged.show_sos_incidents !== false;
  merged.show_duress_incidents = merged.show_duress_incidents === "auto" ? "auto" : merged.show_duress_incidents === true;
  merged.show_sos_button = merged.show_sos_button === "auto" ? "auto" : merged.show_sos_button === true;
  merged.show_sos_acknowledge = merged.show_sos_acknowledge === "auto" ? "auto" : merged.show_sos_acknowledge !== false;
  merged.show_sos_clear = merged.show_sos_clear === "auto" ? "auto" : merged.show_sos_clear !== false;
  merged.sos_button_hold_seconds = autoNumber(merged.sos_button_hold_seconds, 2, 10);
  merged.sos.gesture = clampChoice(merged.sos.gesture, ["long_press_disarm", "long_press_title", "hidden_corner"], "long_press_disarm");
  merged.sos.profile = clampChoice(merged.sos.profile, ["duress", "sos"], "duress");
  merged.sos.behavior = clampChoice(
    merged.sos.behavior,
    ["silent_duress", "loud_panic", "incident_only", "trigger_alarm", "silent_disarm", "standalone_sos"],
    merged.sos.profile === "sos" ? "loud_panic" : "silent_duress"
  );
  merged.pin_clear_timeout = Math.max(1000, Number(merged.pin_clear_timeout) || 15000);
  merged.sos.hold_seconds = Math.max(1, Number(merged.sos.hold_seconds) || 3);
  merged.hidden_action_enabled = merged.hidden_action_enabled === true;
  merged.hidden_action_type = clampChoice(merged.hidden_action_type, ["sos"], "sos");
  merged.hidden_action_profile = clampChoice(merged.hidden_action_profile, ["duress", "sos"], "duress");
  merged.hidden_action_behavior = clampChoice(
    merged.hidden_action_behavior,
    ["silent_duress", "loud_panic", "incident_only", "trigger_alarm", "silent_disarm", "standalone_sos"],
    merged.hidden_action_profile === "sos" ? "loud_panic" : "silent_duress"
  );
  merged.hidden_action_gesture = clampChoice(merged.hidden_action_gesture, [
    "corner_top_left",
    "corner_top_right",
    "corner_bottom_left",
    "corner_bottom_right",
    "hold_disarm",
    "hold_pin_button",
    "disabled",
  ], "disabled");
  const holdSeconds = Number(merged.hidden_action_hold_seconds);
  merged.hidden_action_hold_seconds = Number.isFinite(holdSeconds) ? Math.min(10, Math.max(2, Math.round(holdSeconds))) : 3;
  merged.hidden_action_pin_button = clampChoice(String(merged.hidden_action_pin_button || "0"), ["0","1","2","3","4","5","6","7","8","9","clear","enter"], "0");
  merged.hidden_action_confirm = merged.hidden_action_confirm !== false;
  if (!Array.isArray(merged.hidden_actions)) merged.hidden_actions = [];
  return merged;
}

export function findAlarmEntity(hass, configuredEntity) {
  if (configuredEntity && hass?.states?.[configuredEntity]) return configuredEntity;
  const ids = Object.keys(hass?.states || {});
  return ids.find(id => id === "alarm_control_panel.home_alarm")
    || ids.find(id => id.startsWith("alarm_control_panel.") && hass?.entities?.[id]?.platform === "home_alarm")
    || ids.find(id => id.startsWith("alarm_control_panel.") && id.includes("home_alarm"))
    || ids.find(id => id.startsWith("alarm_control_panel."));
}

export function commandForMode(modeId) {
  return {
    armed_home: "arm_home",
    armed_away: "arm_away",
    armed_night: "arm_night",
    armed_vacation: "arm_vacation",
    armed_custom_bypass: "arm_custom_bypass",
  }[modeId];
}

export function targetStateForCommand(command) {
  return {
    arm_home: "armed_home",
    arm_away: "armed_away",
    arm_night: "armed_night",
    arm_vacation: "armed_vacation",
    arm_custom_bypass: "armed_custom_bypass",
    disarm: "disarmed",
  }[command] || null;
}

export function modeForCommand(command) {
  const target = targetStateForCommand(command);
  return target && target.startsWith("armed_") ? target : null;
}

export function resolveLayout(config, width, viewport = window) {
  const configuredLayout = config.layout === "wall_panel" ? "wall" : config.layout;
  if (configuredLayout && configuredLayout !== "auto") return configuredLayout;
  const vw = viewport.innerWidth || width || 0;
  const vh = viewport.innerHeight || 0;
  const coarse = viewport.matchMedia?.("(pointer: coarse)")?.matches || false;
  const w = width || vw;
  if (w <= 360 || vw <= 480) return "compact";
  if (config.auto_profile === "monitor_first") {
    if (w >= 650 && !coarse) return "monitor";
    if (w >= 700 && vh >= 700 && coarse) return "wall";
    return "standard";
  }
  if (config.auto_profile === "control_first") {
    if (w >= 700 && vh >= 700 && coarse) return "wall";
    return "standard";
  }
  if (w >= 820 && vh >= 760 && coarse) return "wall";
  return "standard";
}

export function formatClock(ts, { language = undefined, timeZone = undefined } = {}) {
  if (!ts) return "";
  const date = new Date(ts);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleTimeString(language ? [language] : [], {
    hour: "2-digit",
    minute: "2-digit",
    ...(timeZone ? { timeZone } : {}),
  });
}

export function secondsRemaining(endsAt, now = Date.now()) {
  if (!endsAt) return 0;
  const end = new Date(endsAt).getTime();
  if (!Number.isFinite(end)) return 0;
  return Math.max(0, Math.ceil((end - now) / 1000));
}

export function formatCountdown(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const minutes = Math.floor(total / 60);
  const secs = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function formatElapsedDuration(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const days = Math.floor(total / 86400);
  const hours = Math.floor((total % 86400) / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  const clock = [hours, minutes, secs]
    .map(part => String(part).padStart(2, "0"))
    .join(":");
  if (days > 0) return `${days}d ${clock}`;
  if (hours > 0) return clock;
  return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function formatActivityElapsed(value, { now = Date.now(), fallback = "\u2014" } = {}) {
  try {
    if (!value) return fallback;
    const ts = new Date(value).getTime();
    if (!Number.isFinite(ts)) return fallback;
    const seconds = Math.max(0, Math.floor((Number(now) - ts) / 1000));
    return formatElapsedDuration(seconds);
  } catch (_err) {
    return fallback;
  }
}

export function formatActivityClock(value, {
  clockFormat = "auto",
  language = undefined,
  timeZone = undefined,
  fallback = "\u2014",
} = {}) {
  try {
    if (!value) return fallback;
    const date = new Date(value);
    if (!Number.isFinite(date.getTime())) return fallback;
    const locale = String(language || "").startsWith("x-") ? undefined : language;
    const options = {
      hour: clockFormat === "12h" ? "numeric" : "2-digit",
      minute: "2-digit",
    };
    if (clockFormat === "12h") options.hour12 = true;
    if (clockFormat === "24h") options.hour12 = false;
    if (timeZone) options.timeZone = timeZone;
    return new Intl.DateTimeFormat(locale || undefined, options).format(date);
  } catch (_err) {
    return fallback;
  }
}

export function formatActivityTime(value, {
  mode = "elapsed",
  now = Date.now(),
  clockFormat = "auto",
  language = undefined,
  timeZone = undefined,
  fallback = "\u2014",
} = {}) {
  const normalized = ["elapsed", "clock", "both"].includes(mode) ? mode : "elapsed";
  const elapsed = formatActivityElapsed(value, { now, fallback });
  const clock = formatActivityClock(value, { clockFormat, language, timeZone, fallback });
  if (normalized === "clock") return clock;
  if (normalized === "both") {
    if (clock === fallback && elapsed === fallback) return fallback;
    if (clock === fallback) return elapsed;
    if (elapsed === fallback) return clock;
    return `${clock} \u00b7 ${elapsed}`;
  }
  return elapsed;
}

export function createLocalCountdown(delayInfo, { now = Date.now(), targetState = null, clockOffset = 0 } = {}) {
  if (!delayInfo?.kind) return null;
  const kind = String(delayInfo.kind || "").trim().toLowerCase();
  const total = Math.max(
    0,
    Number(delayInfo.total ?? delayInfo.durationSec ?? delayInfo.remaining ?? delayInfo.remainingAtReceiveSec) || 0,
  );
  const remaining = Math.max(0, Number(delayInfo.remaining ?? delayInfo.remainingAtReceiveSec) || 0);
  const parsedEndsAt = delayInfo.ends_at ? new Date(delayInfo.ends_at).getTime() : NaN;
  // ends_at is on Home Assistant's clock; clockOffset is how far that clock
  // runs ahead of this device's.
  const endsAtMs = Number.isFinite(parsedEndsAt)
    ? parsedEndsAt - clockOffset
    : (remaining > 0 ? now + (remaining * 1000) : now);

  return {
    kind,
    durationSec: total || remaining,
    remainingAtReceiveSec: remaining,
    receivedAtMs: now,
    endsAtMs,
    targetState: targetState || delayInfo.targetState || null,
  };
}

export function getCountdownRemaining(countdown, now = Date.now()) {
  if (!countdown) return 0;
  if (Number.isFinite(countdown.endsAtMs)) {
    return Math.max(0, Math.ceil((countdown.endsAtMs - now) / 1000));
  }
  const elapsed = Math.max(0, Math.floor((now - Number(countdown.receivedAtMs || now)) / 1000));
  return Math.max(0, Number(countdown.remainingAtReceiveSec || 0) - elapsed);
}

export function resolveOptimisticDisplayState(realState, pendingCommand, countdown, now = Date.now()) {
  const current = String(realState || "unknown");
  if (!pendingCommand) return current;

  const remaining = countdown ? getCountdownRemaining(countdown, now) : 0;
  if (countdown?.kind === "exit_delay") {
    if (remaining > 0) return "arming";
    return current;
  }
  if (countdown?.kind === "entry_delay") {
    if (remaining > 0) return "pending";
    return current;
  }
  if (countdown?.kind === "lockout") {
    return "lockout";
  }
  if (!pendingCommand.accepted) {
    if (String(pendingCommand.command || "").startsWith("arm_")) return "arming";
    return current;
  }
  if (String(pendingCommand.command || "").startsWith("arm_")) {
    if (current.startsWith("armed_")) return current;
    if (current === "arming" || current.startsWith("arming")) return current;
    return "arming";
  }
  return current;
}

export function requestId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `card_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

export function commandPinPromptKind(command) {
  if (command === "disarm") return "disarm";
  if (String(command || "").startsWith("arm_")) return "arm";
  return "other";
}

function boolish(value) {
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (["true", "yes", "on", "1", "required", "requires_pin"].includes(normalized)) return true;
    if (["false", "no", "off", "0", "none", "not_required", "no_pin_required"].includes(normalized)) return false;
  }
  return undefined;
}

function readPath(source, path) {
  if (!source || typeof source !== "object") return undefined;
  let cursor = source;
  for (const part of path) {
    if (!cursor || typeof cursor !== "object" || !(part in cursor)) return undefined;
    cursor = cursor[part];
  }
  return cursor;
}

function explicitActionPinRequirement(action, sources = []) {
  const kind = commandPinPromptKind(action);
  const keys = [
    action,
    `${action}_requires_pin`,
    `${action}_pin_required`,
    `${action}_requires_code`,
    kind === "disarm" ? "disarm_requires_pin" : "arm_requires_pin",
    kind === "disarm" ? "pin_required_for_disarm" : "pin_required_for_arm",
  ].filter(Boolean);

  for (const source of sources) {
    if (!source || typeof source !== "object") continue;
    const candidateMaps = [
      source,
      source.action_pin_requirements,
      source.pin_requirements,
      source.requires_pin,
      source.pin_required_actions,
      readPath(source, ["capabilities", "action_pin_requirements"]),
      readPath(source, ["attributes", "action_pin_requirements"]),
    ];
    for (const map of candidateMaps) {
      if (!map || typeof map !== "object" || Array.isArray(map)) continue;
      for (const key of keys) {
        if (Object.prototype.hasOwnProperty.call(map, key)) {
          const parsed = boolish(map[key]);
          if (parsed !== undefined) return parsed;
        }
      }
    }

    const actionLists = [
      source.pin_required_actions,
      source.requires_pin_actions,
      source.actions_requiring_pin,
      readPath(source, ["attributes", "pin_required_actions"]),
    ];
    for (const list of actionLists) {
      if (!Array.isArray(list)) continue;
      if (list.includes(action) || list.includes(kind)) return true;
    }
  }
  return undefined;
}

function backendPinPolicyRequires(action, sources = []) {
  const kind = commandPinPromptKind(action);
  for (const source of sources) {
    const policy = String(
      source?.pin_policy
      || source?.backend_pin_policy
      || source?.external_pin_policy
      || readPath(source, ["attributes", "pin_policy"])
      || "",
    ).trim();
    if (!policy) continue;
    if (policy === "no_pin_required") return false;
    if (policy === "always_require_pin") return true;
    if (policy === "arm_without_pin") return kind === "disarm";
  }
  return undefined;
}

export function pinRequiredForCommand(command, status, alarmAttributes = {}) {
  const sources = [status, alarmAttributes].filter(Boolean);
  if (status?.lockout?.active) return true;

  const explicit = explicitActionPinRequirement(command, sources);
  if (explicit !== undefined) return explicit;

  const policy = backendPinPolicyRequires(command, sources);
  if (policy !== undefined) return policy;

  if (commandPinPromptKind(command) === "disarm") return true;
  return false;
}

export function actionRequiresPin(command, state, config = {}, alarmAttributes = {}, status = {}) {
  const kind = commandPinPromptKind(command);
  const preference = kind === "arm"
    ? config.pin_prompt_arm
    : kind === "disarm"
      ? config.pin_prompt_disarm
      : "system";
  if (preference === "always") return true;
  if (preference === "on_reject") return false;
  return pinRequiredForCommand(command, {
    ...(status || {}),
    state: status?.state || state,
  }, alarmAttributes);
}

export function shouldPromptForPin(command, status, prompts = {}) {
  return actionRequiresPin(command, status?.state, prompts, status?.attributes || {}, status);
}
