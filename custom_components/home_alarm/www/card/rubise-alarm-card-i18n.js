import {
  createTranslator,
  getPanelLanguages,
  normalizePanelLanguage,
} from "../home_alarm/i18n/index.js?v=260";

export const CARD_LANGUAGE_AUTO = "auto";

export const CARD_MODE_KEYS = [
  "armed_home",
  "armed_away",
  "armed_night",
  "armed_vacation",
  "armed_custom_bypass",
];

export const CARD_STATE_KEYS = [
  "disarmed",
  "arming",
  "arming_home",
  "arming_away",
  "armed_home",
  "armed_away",
  "armed_night",
  "armed_vacation",
  "armed_custom_bypass",
  "pending",
  "triggered",
  "lockedOut",
  "unavailable",
  "unknown",
];

const LEGACY_DEFAULT_MODE_LABELS = {
  armed_home: ["home", "armed home", "arm home"],
  armed_away: ["away", "armed away", "arm away"],
  armed_night: ["night", "armed night", "arm night"],
  armed_vacation: ["vacation", "armed vacation", "arm vacation"],
  armed_custom_bypass: [
    "custom bypass",
    "custom bypass",
    "armed custom bypass",
    "arm custom",
    "arm custom bypass",
  ],
};

const ARM_ACTION_KEYS = {
  armed_home: "card.actions.armHome",
  armed_away: "card.actions.armAway",
  armed_night: "card.actions.armNight",
  armed_vacation: "card.actions.armVacation",
  armed_custom_bypass: "card.actions.armCustomBypass",
};

function translateWithFallback(language, key, vars) {
  const lang = normalizePanelLanguage(language || "en");
  const translated = createTranslator(lang)(key, vars);
  if (translated && translated !== key) return translated;
  const english = createTranslator("en")(key, vars);
  return english && english !== key ? english : "";
}

function cleanText(value) {
  return String(value ?? "").trim();
}

export function humanizeModeKey(modeKey) {
  return cleanText(modeKey)
    .replace(/^armed_/, "")
    .replace(/_/g, " ")
    .replace(/\b\w/g, char => char.toUpperCase()) || "Unknown";
}

export function cardLanguageOptions() {
  return [
    { id: CARD_LANGUAGE_AUTO, label: "Auto" },
    ...getPanelLanguages().map(lang => ({
      id: lang.id,
      label: lang.nativeLabel || lang.label || lang.id,
      name: lang.label || lang.nativeLabel || lang.id,
      category: lang.category,
    })),
  ];
}

export function resolveCardLanguage(config = {}, hass = null, status = null) {
  const configured = cleanText(config.language || CARD_LANGUAGE_AUTO);
  if (configured && configured !== CARD_LANGUAGE_AUTO) {
    return normalizePanelLanguage(configured);
  }
  return normalizePanelLanguage(status?.language || hass?.language || "en");
}

export function createCardTranslator(config = {}, hass = null, status = null) {
  return createTranslator(resolveCardLanguage(config, hass, status));
}

export function isCustomModeLabel(modeKey, mode = {}) {
  const label = cleanText(typeof mode === "string" ? mode : mode?.display_label_override ?? mode?.label);
  if (!label) return false;
  if (typeof mode === "object" && mode?.label_source === "custom") return true;
  if (typeof mode === "object" && mode?.label_source === "translated_default") return false;
  const normalized = label.toLowerCase();
  if (normalized === cleanText(modeKey).toLowerCase()) return false;
  return !(LEGACY_DEFAULT_MODE_LABELS[modeKey] || []).includes(normalized);
}

export function modeCustomLabel(modeKey, mode = {}) {
  if (!isCustomModeLabel(modeKey, mode)) return "";
  return cleanText(typeof mode === "string" ? mode : mode?.display_label_override ?? mode?.label);
}

export function resolveModeDisplayLabel(modeKey, language, mode = {}) {
  const custom = modeCustomLabel(modeKey, mode);
  if (custom) return custom;
  return translateWithFallback(language, `modes.labels.${modeKey}`)
    || translateWithFallback(language, `card.states.${modeKey}`)
    || humanizeModeKey(modeKey);
}

export function resolveArmActionLabel(modeKey, language, mode = {}) {
  const custom = modeCustomLabel(modeKey, mode);
  if (custom) return custom;
  const key = ARM_ACTION_KEYS[modeKey];
  return key
    ? (translateWithFallback(language, key) || humanizeModeKey(modeKey))
    : resolveModeDisplayLabel(modeKey, language, mode);
}

export function resolveStateDisplayLabel(state, language, mode = {}) {
  const stateKey = cleanText(state);
  if (stateKey.startsWith("armed_")) {
    const custom = modeCustomLabel(stateKey, mode);
    if (custom) return custom;
  }
  return translateWithFallback(language, `card.states.${stateKey}`)
    || translateWithFallback(language, `modes.labels.${stateKey}`)
    || humanizeModeKey(stateKey);
}

// Recent and active sensor rows carry raw keys from the card snapshot
// ("closed", "window", "ha_entity"); these turn them into readable labels.
const SENSOR_SOURCE_KEYS = new Set(["rf_bridge", "mqtt", "ha_entity", "custom"]);

function humanizeKey(value) {
  const text = cleanText(value).replace(/_/g, " ");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
}

export function resolveSensorStateLabel(state, language) {
  const key = cleanText(state).toLowerCase();
  if (!key) return "";
  return translateWithFallback(language, `card.sensorStates.${key}`) || humanizeKey(key);
}

export function resolveSensorTypeLabel(type, language) {
  const key = cleanText(type).toLowerCase();
  if (!key || key === "unknown") return "";
  return translateWithFallback(language, `sensorTypes.${key}`) || humanizeKey(key);
}

export function resolveSensorSourceLabel(source, language) {
  const key = cleanText(source).toLowerCase();
  // "unknown" means the sensor is no longer managed: saying so adds nothing.
  if (!SENSOR_SOURCE_KEYS.has(key)) return "";
  return translateWithFallback(language, `card.sensorSources.${key}`) || humanizeKey(key);
}
