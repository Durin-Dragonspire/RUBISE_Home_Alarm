import en from "./en.js?v=219";
import { LANGUAGE_REGISTRY, DEFAULT_LANGUAGE, FALLBACK_LANGUAGE } from "./registry.js?v=66";

// Keep only the English fallback in the initial module graph. Loading every
// catalog here previously forced the browser to download and parse ~26 MB
// before Home Assistant could define the panel custom element.
const CATALOGS = { en };
const CATALOG_PROMISES = new Map();
const CATALOG_LOADERS = {
  "fr": () => import("./fr.js?v=206"),
  "es": () => import("./es.js?v=208"),
  "pt-PT": () => import("./pt-PT.js?v=208"),
  "pt-BR": () => import("./pt-BR.js?v=208"),
  "it": () => import("./it.js?v=209"),
  "de": () => import("./de.js?v=208"),
  "nl": () => import("./nl.js?v=208"),
  "ru": () => import("./ru.js?v=208"),
  "ja": () => import("./ja.js?v=208"),
  "pl": () => import("./pl.js?v=208"),
  "cs": () => import("./cs.js?v=208"),
  "ro": () => import("./ro.js?v=208"),
  "uk": () => import("./uk.js?v=208"),
  "tr": () => import("./tr.js?v=209"),
  "el": () => import("./el.js?v=209"),
  "sv": () => import("./sv.js?v=208"),
  "nb": () => import("./nb.js?v=209"),
  "da": () => import("./da.js?v=208"),
  "fi": () => import("./fi.js?v=208"),
  "hu": () => import("./hu.js?v=208"),
  "sk": () => import("./sk.js?v=208"),
  "sl": () => import("./sl.js?v=209"),
  "hr": () => import("./hr.js?v=209"),
  "sr": () => import("./sr.js?v=208"),
  "zh-Hans": () => import("./zh-Hans.js?v=208"),
  "zh-Hant": () => import("./zh-Hant.js?v=209"),
  "ko": () => import("./ko.js?v=209"),
  "id": () => import("./id.js?v=208"),
  "x-orcish": () => import("./x-orcish.js?v=203"),
  "x-uwu": () => import("./x-uwu.js?v=205"),
  "x-medieval-peasant": () => import("./x-medieval-peasant.js?v=203"),
  "x-galactic-wise": () => import("./x-galactic-wise.js?v=203"),
  "x-shakespearean": () => import("./x-shakespearean.js?v=203"),
  "x-pirate": () => import("./x-pirate.js?v=205"),
  "x-caveman": () => import("./x-caveman.js?v=205"),
  "x-pig-latin": () => import("./x-pig-latin.js?v=203"),
};
export { LANGUAGE_REGISTRY, DEFAULT_LANGUAGE, FALLBACK_LANGUAGE };
export const DEFAULT_PANEL_LANGUAGE = DEFAULT_LANGUAGE;
export const DEFAULT_NOTIFICATION_LANGUAGE = DEFAULT_LANGUAGE;

const warnedMissingKeys = new Set();

function getPath(obj, path) {
  if (!obj || !path) return undefined;
  return String(path).split('.').reduce((acc, key) => (acc && Object.prototype.hasOwnProperty.call(acc, key) ? acc[key] : undefined), obj);
}

function interpolate(value, vars = {}) {
  if (typeof value !== 'string') return value;
  return value
    .replace(/\{\{(\w+)\}\}/g, (_, key) => (vars[key] ?? ''))
    .replace(/\{(\w+)\}/g, (_, key) => (vars[key] ?? ''));
}

function warnMissingOnce(key) {
  if (warnedMissingKeys.has(key)) return;
  warnedMissingKeys.add(key);
  if (typeof console !== 'undefined' && console.warn) {
    console.warn('[HomeAlarm i18n] Missing translation key:', key);
  }
}

function registryRecord(id) {
  return LANGUAGE_REGISTRY.find(item => item.id === id);
}

export function getSupportedLanguages() {
  return LANGUAGE_REGISTRY.map(item => ({ ...item, aliases: [...(item.aliases || [])] }));
}

export function getPanelLanguages() {
  return getSupportedLanguages().filter(item => item.panelSupported);
}

export function getNotificationLanguages() {
  return getSupportedLanguages().filter(item => item.notificationSupported);
}

export const SUPPORTED_PANEL_LANGUAGES = getPanelLanguages();
export const SUPPORTED_LANGUAGES = getSupportedLanguages();

export function normalizeLanguage(languageId) {
  const value = String(languageId || '').trim();
  if (!value) return DEFAULT_LANGUAGE;
  const direct = LANGUAGE_REGISTRY.find(item => item.id === value);
  if (direct) return direct.id;
  const alias = LANGUAGE_REGISTRY.find(item => (item.aliases || []).includes(value));
  return alias ? alias.id : DEFAULT_LANGUAGE;
}

export function normalizePanelLanguage(languageId) {
  const normalized = normalizeLanguage(languageId);
  const meta = registryRecord(normalized);
  return meta && meta.panelSupported ? normalized : DEFAULT_PANEL_LANGUAGE;
}

export function getLanguageMeta(languageId) {
  const normalized = normalizeLanguage(languageId);
  return registryRecord(normalized) || registryRecord(DEFAULT_LANGUAGE);
}

export function getPanelLanguageMeta(languageId) {
  const normalized = normalizePanelLanguage(languageId);
  return registryRecord(normalized) || registryRecord(DEFAULT_PANEL_LANGUAGE);
}

// Presentation-style IDs such as x-shakespearean are RUBISE identifiers, not
// Intl locale tags. Locale-sensitive sorting still uses their English base.
export function getFormattingLocale(languageId) {
  const normalized = normalizeLanguage(languageId);
  const meta = registryRecord(normalized);
  if (meta?.category === "fun" || normalized.startsWith("x-")) return "en";
  try {
    return Intl.getCanonicalLocales(normalized)[0] || DEFAULT_LANGUAGE;
  } catch (_error) {
    return DEFAULT_LANGUAGE;
  }
}

export function isCatalogLoaded(languageId) {
  return Boolean(CATALOGS[normalizeLanguage(languageId)]);
}

export async function loadCatalog(languageId) {
  const normalized = normalizeLanguage(languageId);
  if (CATALOGS[normalized]) return CATALOGS[normalized];
  const loader = CATALOG_LOADERS[normalized];
  if (!loader) return CATALOGS[FALLBACK_LANGUAGE];
  if (!CATALOG_PROMISES.has(normalized)) {
    const promise = loader()
      .then(module => {
        const catalog = module?.default;
        if (!catalog || typeof catalog !== "object") {
          throw new Error(`Invalid translation catalog: ${normalized}`);
        }
        CATALOGS[normalized] = catalog;
        return catalog;
      })
      .catch(error => {
        console.error(`[HomeAlarm i18n] Failed to load ${normalized}:`, error);
        return CATALOGS[FALLBACK_LANGUAGE];
      })
      .finally(() => CATALOG_PROMISES.delete(normalized));
    CATALOG_PROMISES.set(normalized, promise);
  }
  return CATALOG_PROMISES.get(normalized);
}

export function getCatalog(languageId) {
  const normalized = normalizeLanguage(languageId);
  return CATALOGS[normalized] || CATALOGS[FALLBACK_LANGUAGE];
}

function resolveFromCatalog(catalog, key, section = null) {
  if (!catalog) return undefined;
  if (section) {
    const scoped = getPath(catalog[section], key);
    if (scoped !== undefined) return scoped;
    return getPath(catalog, key);
  }
  const panelValue = getPath(catalog.panel, key);
  if (panelValue !== undefined) return panelValue;
  return getPath(catalog, key);
}

function createPluralRules(languageId) {
  // Fun styles use private-use tags (x-pirate, ...) and follow English rules.
  const locale = String(languageId || "").startsWith("x-") ? "en" : languageId;
  try {
    return new Intl.PluralRules(locale || "en");
  } catch (_) {
    try { return new Intl.PluralRules("en"); } catch (__) { return null; }
  }
}

export function createTranslator(languageId, section = null) {
  const normalized = normalizeLanguage(languageId);
  const selectedCatalog = getCatalog(normalized);
  const fallbackCatalog = getCatalog(FALLBACK_LANGUAGE);

  const pluralRules = createPluralRules(normalized);

  const translator = function t(key, vars = {}) {
    // `count` selects a `key_one` / `key_few` (etc.) variant when the
    // selected catalog defines one; otherwise the plain key is used.
    const count = vars && vars.count !== undefined && vars.count !== null && vars.count !== "" ? Number(vars.count) : NaN;
    if (pluralRules && Number.isFinite(count)) {
      const plural = resolveFromCatalog(selectedCatalog, `${key}_${pluralRules.select(count)}`, section);
      if (typeof plural === "string") return interpolate(plural, vars);
    }
    const selected = resolveFromCatalog(selectedCatalog, key, section);
    const fallback = resolveFromCatalog(fallbackCatalog, key, section);
    const value = selected ?? fallback;
    if (value === undefined) {
      warnMissingOnce(key);
      return key;
    }
    if (selected === undefined && normalized !== FALLBACK_LANGUAGE) {
      warnMissingOnce(`${normalized}:${section ? section + ":" : ""}${key}`);
    }
    return interpolate(value, vars);
  };
  translator.has = (key) => (
    resolveFromCatalog(selectedCatalog, key, section) !== undefined
    || resolveFromCatalog(fallbackCatalog, key, section) !== undefined
  );
  return translator;
}

export function getNotificationCatalog(languageId) {
  return getCatalog(languageId).notifications || {};
}

export function getNotificationMessage(languageId, eventType, key, fallbackLanguage = FALLBACK_LANGUAGE) {
  const selected = getPath(getNotificationCatalog(languageId), `${eventType}.${key}`);
  const fallback = getPath(getNotificationCatalog(fallbackLanguage), `${eventType}.${key}`);
  const english = getPath(getNotificationCatalog(FALLBACK_LANGUAGE), `${eventType}.${key}`);
  return selected ?? fallback ?? english ?? (key === 'title' ? eventType : '');
}
