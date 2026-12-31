// ─── theme.js — Alarm History theme management ────────────────────────────────
// Handles system detection, localStorage persistence, and live switching.
// Safe to import multiple times — idempotent side effects.

const STORAGE_KEY = 'alarm-history-theme';
const HISTORY_FAMILY_STORAGE_KEY = 'alarm-history-family';
const HISTORY_ELEMENTS_STORAGE_KEY = 'alarm-history-event-colors';
export const DEFAULT_HISTORY_THEME = "blue";
export const DEFAULT_HISTORY_UI_ELEMENTS = "semantic";
export const SUPPORTED_HISTORY_THEMES = ["blue", "noir", "red", "gold", "green", "pink", "barebones"];
export const HISTORY_THEME_ALIASES = { black: "noir", wine: "red" };
export const SUPPORTED_HISTORY_UI_ELEMENTS = ["semantic", "themed"];

function safeStorageGet(key) {
  try {
    return window.localStorage.getItem(key);
  } catch (_error) {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch (_error) {
    // Storage may be disabled by browser privacy policy. The active page can
    // still apply the selected theme without making persistence mandatory.
  }
}

// ── System detection ──────────────────────────────────────────────────────────

export function getSystemTheme() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getSavedPreference() {
  return safeStorageGet(STORAGE_KEY) || 'system';
}

export function getSavedHistoryTheme() {
  const saved = safeStorageGet(HISTORY_FAMILY_STORAGE_KEY);
  return saved == null ? null : normalizeHistoryTheme(saved);
}

export function getSavedHistoryUiElements() {
  const saved = safeStorageGet(HISTORY_ELEMENTS_STORAGE_KEY);
  return saved == null ? null : normalizeHistoryUiElements(saved);
}

export function resolveTheme(preference) {
  return preference === 'system' ? getSystemTheme() : preference;
}

// ── Application ───────────────────────────────────────────────────────────────

export function normalizeHistoryTheme(value) {
  const raw = String(value || "").trim().toLowerCase();
  const normalized = HISTORY_THEME_ALIASES[raw] || raw;
  return SUPPORTED_HISTORY_THEMES.includes(normalized) ? normalized : DEFAULT_HISTORY_THEME;
}

export function getHistoryThemeClass(theme) {
  return `history-theme-${normalizeHistoryTheme(theme)}`;
}

export function normalizeHistoryUiElements(value) {
  const normalized = String(value || "").trim().toLowerCase();
  return SUPPORTED_HISTORY_UI_ELEMENTS.includes(normalized) ? normalized : DEFAULT_HISTORY_UI_ELEMENTS;
}

export function getHistoryUiElementsClass(value) {
  return `history-ui-elements-${normalizeHistoryUiElements(value)}`;
}

export function getHistoryThemeMeta() {
  return SUPPORTED_HISTORY_THEMES.map((theme) => ({ id: theme, className: getHistoryThemeClass(theme) }));
}

export function setThemePreference(preference) {
  safeStorageSet(STORAGE_KEY, preference);
}

export function setHistoryTheme(theme) {
  const normalized = normalizeHistoryTheme(theme);
  safeStorageSet(HISTORY_FAMILY_STORAGE_KEY, normalized);
  return normalized;
}

export function setHistoryUiElements(value) {
  const normalized = normalizeHistoryUiElements(value);
  safeStorageSet(HISTORY_ELEMENTS_STORAGE_KEY, normalized);
  return normalized;
}
