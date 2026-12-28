// Per-mode sensor policy, the panel twin of zone_membership.py.
// Kept free of imports so it runs in node for the parity test.

export const UNASSIGNED_ZONE = "_unassigned";
export const SOS_ZONE = "_sos";
export const ALERT_ONLY_ZONE = "__alert_only__";
const NON_NORMAL_ZONE_IDS = new Set([SOS_ZONE, ALERT_ONLY_ZONE, UNASSIGNED_ZONE]);

const isObject = value => Boolean(value) && typeof value === "object" && !Array.isArray(value);

export const CONFIRMATION_WINDOW_DEFAULT = 60;
export const CONFIRMATION_WINDOW_MIN = 10;
export const CONFIRMATION_WINDOW_MAX = 600;

/** An Always on zone triggers the alarm in every state, Disarmed included. */
export function zoneIsAlwaysOn(zone) {
  return isObject(zone) && zone.always_on === true;
}

/** Seconds a second sensor has to confirm a trip, or null when off. */
export function zoneConfirmationWindow(zone) {
  if (!isObject(zone) || zoneIsAlwaysOn(zone)) return null;
  const confirmation = zone.confirmation;
  if (!isObject(confirmation) || confirmation.enabled !== true) return null;
  let raw = "window_seconds" in confirmation ? confirmation.window_seconds : CONFIRMATION_WINDOW_DEFAULT;
  if (typeof raw === "boolean") raw = CONFIRMATION_WINDOW_DEFAULT;
  let window = pythonInt(raw);
  if (!Number.isFinite(window)) window = CONFIRMATION_WINDOW_DEFAULT;
  return Math.min(CONFIRMATION_WINDOW_MAX, Math.max(CONFIRMATION_WINDOW_MIN, window));
}

export function normalZoneEntries(zones) {
  if (!isObject(zones)) return [];
  return Object.entries(zones)
    .filter(([zoneId, zone]) => !NON_NORMAL_ZONE_IDS.has(String(zoneId)) && isObject(zone))
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0));
}

/** Normal zones a user can pick (not hidden or system zones). */
export function selectableZones(zones) {
  return normalZoneEntries(zones)
    .filter(([, zone]) => zone.hidden !== true && !zone.system)
    .map(([zoneId, zone]) => ({ id: zoneId, name: String(zone.name || zoneId) }));
}

function members(zone) {
  return Array.isArray(zone?.sensors) ? zone.sensors : [];
}

export function sensorNormalZoneIds(zones, sensorId) {
  const value = String(sensorId);
  return normalZoneEntries(zones).filter(([, zone]) => members(zone).includes(value)).map(([zoneId]) => zoneId);
}

export function sensorSystemZoneId(zones, sensorId) {
  if (!isObject(zones)) return null;
  const value = String(sensorId);
  for (const zoneId of [SOS_ZONE, ALERT_ONLY_ZONE]) {
    if (isObject(zones[zoneId]) && members(zones[zoneId]).includes(value)) return zoneId;
  }
  return null;
}

// Python int(): numbers truncate, booleans are 1/0, strings must be integers.
function pythonInt(value) {
  if (typeof value === "boolean") return value ? 1 : 0;
  if (typeof value === "number") return Number.isFinite(value) ? Math.trunc(value) : NaN;
  if (typeof value === "string" && /^\s*[-+]?\d+\s*$/.test(value)) return Number.parseInt(value, 10);
  return NaN;
}

export function effectiveZoneDelaySeconds(mode, zoneId) {
  const settings = isObject(mode) ? mode : {};
  const delays = settings.zone_trigger_delays;
  const parsed = pythonInt(isObject(delays) ? delays[zoneId] : undefined);
  if (Number.isFinite(parsed) && parsed >= 0) return parsed;
  if (String(settings.trigger_type || "instant") !== "entry") return 0;
  const entry = pythonInt(settings.entry_delay === undefined ? 60 : settings.entry_delay);
  return Number.isFinite(entry) ? Math.max(0, entry) : 60;
}

/** Same result as zone_membership.resolve_sensor_mode_policy. */
export function resolveSensorModePolicy(zones, mode, sensorId) {
  const systemZone = sensorSystemZoneId(zones, sensorId);
  const memberships = sensorNormalZoneIds(zones, sensorId);
  const inactive = selected => ({
    active: false, system_zone_id: systemZone, zone_ids: memberships,
    active_zone_ids: [], selected_zone_id: selected, effective_delay_seconds: 0,
  });
  if (systemZone) return inactive(systemZone);
  const zoneMap = isObject(zones) ? zones : {};
  const alwaysOnIds = memberships.filter(zoneId => zoneIsAlwaysOn(zoneMap[zoneId]));
  if (alwaysOnIds.length) {
    // No mode, exclusion or zone switch can silence an Always on sensor.
    return {
      active: true, system_zone_id: null, zone_ids: memberships, active_zone_ids: alwaysOnIds,
      selected_zone_id: alwaysOnIds[0], effective_delay_seconds: 0,
      zone_delays: Object.fromEntries(alwaysOnIds.map(zoneId => [zoneId, 0])), always_on: true,
    };
  }
  const settings = isObject(mode) ? mode : {};
  const excluded = settings.excluded_sensors;
  if (Array.isArray(excluded) && excluded.includes(String(sensorId))) {
    return inactive(memberships[0] ?? UNASSIGNED_ZONE);
  }
  const candidates = memberships.length ? memberships : [UNASSIGNED_ZONE];
  const switches = isObject(settings.zones) ? settings.zones : {};
  const activeIds = candidates.filter(zoneId => (zoneId in switches ? Boolean(switches[zoneId]) : true));
  if (!activeIds.length) return inactive(candidates[0]);
  const delays = Object.fromEntries(activeIds.map(zoneId => [zoneId, effectiveZoneDelaySeconds(settings, zoneId)]));
  const selected = [...activeIds].sort((left, right) => (delays[left] - delays[right]) || (left < right ? -1 : left > right ? 1 : 0))[0];
  const policy = {
    active: true, system_zone_id: null, zone_ids: memberships, active_zone_ids: activeIds,
    selected_zone_id: selected, effective_delay_seconds: delays[selected], zone_delays: delays,
  };
  // A second sensor is needed only when every active zone asks for one.
  const windows = activeIds.map(zoneId => zoneConfirmationWindow(zoneMap[zoneId]));
  if (windows.length && windows.every(window => window !== null)) {
    policy.confirmation_window_seconds = Math.min(...windows);
  }
  return policy;
}

/**
 * What a sensor does in each enabled mode if it were placed as described.
 * placement: { zoneId } | { notify: true } | {} (no zone).
 * Returns [{ modeKey, active, delay }] in the config's mode order.
 */
export function placementModePolicy(config, placement = {}, sensorId = "__new_sensor__") {
  const zones = JSON.parse(JSON.stringify(config?.zones ?? {}));
  for (const zone of Object.values(zones)) {
    if (isObject(zone) && Array.isArray(zone.sensors)) zone.sensors = zone.sensors.filter(id => id !== sensorId);
  }
  if (placement.notify) {
    zones[ALERT_ONLY_ZONE] = { ...(zones[ALERT_ONLY_ZONE] ?? {}), sensors: [...members(zones[ALERT_ONLY_ZONE]), sensorId] };
  } else if (placement.zoneId && isObject(zones[placement.zoneId])) {
    zones[placement.zoneId].sensors = [...members(zones[placement.zoneId]), sensorId];
  }
  return sensorModePolicy({ ...config, zones }, sensorId);
}

/** What an existing sensor does in each enabled mode. */
export function sensorModePolicy(config, sensorId) {
  return Object.entries(config?.modes ?? {})
    .filter(([, mode]) => isObject(mode) && mode.enabled !== false)
    .map(([modeKey, mode]) => {
      const policy = resolveSensorModePolicy(config?.zones ?? {}, mode, sensorId);
      return { modeKey, active: policy.active, delay: policy.active ? policy.effective_delay_seconds : 0 };
    });
}

const SUGGESTED_ZONE = {
  door: "entrance", contact: "entrance", window: "perimeter",
  pir: "interior", motion: "interior", vibration: "perimeter",
};
const HAZARD_TYPES = new Set(["smoke", "water", "co"]);
// Same as NON_ALARM_SENSOR_TYPES in zone_membership.py.
const NO_ALARM_TYPES = new Set(["remote"]);

/** Whether a sensor type triggers the burglar alarm at all. */
export function typeCanTriggerAlarm(sensorType) {
  return !NO_ALARM_TYPES.has(String(sensorType || ""));
}

export function isHazardType(sensorType) {
  return HAZARD_TYPES.has(String(sensorType || ""));
}

// Zigbee2MQTT reports every door and window contact as "contact", so the name
// is the only hint. Beginnings of words, without accents.
const PERIMETER_NAME = /(^|[^a-z])(window|back ?door|rear|garden|patio|balcon|terra[cs]|garage|cellar|basement|janela|traseir|jardim|varanda|garagem|ventana|puerta trasera|jardin|garaje|fenetre|arriere|fenster|hintertur|garten|keller|finestra|retro|giardin|raam|achterdeur|tuin|okno|vindue|fonster|vindu)/;

function normalizedName(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[_-]+/g, " ").trim();
}

// Home Assistant classes that warn about the house or a device, not a burglar.
const WARNING_CLASSES = new Set([
  "problem", "safety", "heat", "cold", "battery", "connectivity", "power", "plug", "running", "update",
]);

/** Suggested placement for a new sensor of this type; its name and class can refine it. */
export function suggestedPlacement(config, sensorType, sensorName = "", deviceClass = "") {
  const type = String(sensorType || "unknown");
  if (HAZARD_TYPES.has(type)) return { notify: true };
  if (type === "unknown" && WARNING_CLASSES.has(String(deviceClass || ""))) return { notify: true };
  if (NO_ALARM_TYPES.has(type)) return {};
  const zones = selectableZones(config?.zones);
  const name = normalizedName(sensorName);
  const named = name && zones.find(zone => {
    const label = normalizedName(zone.name);
    return label.length > 2 && ` ${name} `.includes(` ${label} `);
  });
  if (named) return { zoneId: named.id };
  const wanted = ["door", "contact"].includes(type) && PERIMETER_NAME.test(name)
    ? "perimeter" : SUGGESTED_ZONE[type];
  if (wanted && zones.some(zone => zone.id === wanted)) return { zoneId: wanted };
  // A door is most often the way in: the entry-delay zone, if any.
  return zones.length ? { zoneId: zones[0].id } : {};
}

export function placementKey(placement = {}) {
  if (placement.notify) return "notify";
  return placement.zoneId ? `zone:${placement.zoneId}` : "none";
}

export function placementFromKey(key) {
  if (key === "notify") return { notify: true };
  if (String(key || "").startsWith("zone:")) return { zoneId: String(key).slice(5) };
  return {};
}

/** Short text for one mode: "Off", "Instant" or "60 s to disarm". */
export function modePolicyText(entry, t) {
  if (!entry.active) return t("zonePolicy.off");
  return entry.delay > 0 ? t("zonePolicy.delay", { seconds: entry.delay }) : t("zonePolicy.instant");
}

/** "Away: 60 s to disarm · Home: Off". formatLabel(modeKey) gives the mode name. */
export function modePolicySummary(entries, t, formatLabel) {
  return entries.map(entry => `${formatLabel(entry.modeKey)}: ${modePolicyText(entry, t)}`).join(" · ");
}
