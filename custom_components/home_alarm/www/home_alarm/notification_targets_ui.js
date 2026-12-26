export {};

const RUBISE_NATIVE_TYPE = "rubise_native_app";
const TERMINAL_LIFECYCLE_STATES = new Set(["excluded", "revoked"]);

function targetType(id, target) {
  const raw = String(target?.target_type || target?.type || "").trim().toLowerCase();
  if (raw === "custom_event") return "event_output";
  if (raw === "notify_service") return "legacy_notify_service";
  if (raw) return raw;
  const service = String(target?.service || id || "").replace(/^notify\./, "");
  return service.startsWith("mobile_app_") ? "mobile_app" : "legacy_notify_service";
}

function targetReadiness(target, isRubiseApp) {
  if (isRubiseApp && (
    String(target?.rubise_mobile_status || "").trim().toLowerCase() !== "active"
    // An Alarm Panel belongs to the home, not to a person.
    || (!String(target?.rubise_assigned_user_id || "").trim()
      && target?.rubise_usage_profile !== "shared_alarm_interface")
    || !String(target?.mobile_app_webhook_id || "").trim()
  )) return "needs_attention";
  if (target?.enabled !== true) return "disabled";
  if (target?.available === false) return "needs_attention";
  return "ready";
}

export function notificationTargetCatalog(notifications, users = []) {
  const source = notifications?.notifications && typeof notifications.notifications === "object"
    ? notifications.notifications
    : (notifications || {});
  const devices = source.devices && typeof source.devices === "object" ? source.devices : {};
  const userNames = new Map(
    (Array.isArray(users) ? users : [])
      .filter(user => user && typeof user === "object")
      .map(user => [String(user.id || ""), String(user.name || user.id || "")]),
  );

  return Object.entries(devices)
    .filter(([id, target]) => {
      if (!id || !target || typeof target !== "object") return false;
      const lifecycle = String(target.lifecycle_state || "active").trim().toLowerCase();
      const mobileStatus = String(target.rubise_mobile_status || "").trim().toLowerCase();
      if (TERMINAL_LIFECYCLE_STATES.has(lifecycle) || mobileStatus === "revoked") return false;
      const type = targetType(id, target);
      if (type === RUBISE_NATIVE_TYPE && !String(target.rubise_mobile_device_id || "").trim()) return false;
      return true;
    })
    .map(([id, target]) => {
      const type = targetType(id, target);
      const isRubiseApp = type === RUBISE_NATIVE_TYPE;
      // RUBISE phones carry their person directly; Companion phones in their
      // secure-device settings. Either way the phone belongs to that person.
      const assignedUserId = String(
        target.rubise_assigned_user_id || target.companion_security?.assigned_user_id || "",
      ).trim();
      return {
        id,
        target,
        type,
        label: String(target.name || target.service || id),
        enabled: target.enabled === true,
        available: target.available !== false,
        isRubiseApp,
        isCompanionApp: type === "mobile_app",
        assignedUserId,
        assignedUserName: userNames.get(assignedUserId) || assignedUserId,
        readiness: targetReadiness(target, isRubiseApp),
      };
    })
    .sort((left, right) => {
      if (left.isRubiseApp !== right.isRubiseApp) return left.isRubiseApp ? -1 : 1;
      return left.label.localeCompare(right.label) || left.id.localeCompare(right.id);
    });
}

/** "rubiseApp", "companionApp" or "" — the notifications.targets.* label key. */
export function notificationTargetAppKey(row) {
  if (row?.isRubiseApp) return "rubiseApp";
  if (row?.isCompanionApp) return "companionApp";
  return "";
}

/**
 * A name that tells two phones apart: "Pixel 9 · RUBISE app · Ana".
 * Two phones are often both called "Pixel 9", one per app or per person.
 */
export function notificationTargetDisplayName(row, t = (key) => key) {
  const appKey = notificationTargetAppKey(row);
  return [
    row?.label || row?.id || "",
    appKey ? t(`notifications.targets.${appKey}`) : "",
    row?.assignedUserName || "",
  ].filter(Boolean).join(" · ");
}

/**
 * Enabled alarm users, each with the enabled phones assigned to them.
 * Choosing a person notifies these phones; a phone with both apps alerts once.
 */
export function notificationPeople(users = [], catalog = []) {
  return (Array.isArray(users) ? users : [])
    .filter(user => user && typeof user === "object" && user.id && user.enabled !== false)
    .map(user => ({
      id: String(user.id),
      name: String(user.name || user.id),
      devices: catalog.filter(row => row.enabled && row.assignedUserId === String(user.id)),
    }))
    .sort((left, right) => left.name.localeCompare(right.name) || left.id.localeCompare(right.id));
}

export function notificationTargetEntries(notifications, users = []) {
  return notificationTargetCatalog(notifications, users).map(row => [
    row.id,
    { ...row.target, _notificationTarget: row },
  ]);
}
