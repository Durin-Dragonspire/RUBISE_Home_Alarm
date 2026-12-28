import { formatModeLabel, formatNotificationGroupLabel, getLit } from "../utils.js?v=34";
import {
  isHazardType, modePolicySummary, placementFromKey, placementKey, placementModePolicy,
  selectableZones, suggestedPlacement, typeCanTriggerAlarm,
} from "./zone_policy.js?v=6";

const { html, css } = getLit();

const text = (t, key, params) => (t || (value => value))(`mqttWizard.protect.${key}`, params);

/** Buttons never sound the alarm, so there is nothing to choose for them. */
export function needsProtectionChoice(sensorType) {
  return typeCanTriggerAlarm(sensorType) || isHazardType(sensorType);
}

export function suggestedPlacementKey(config, sensorType, sensorName = "", deviceClass = "") {
  return placementKey(suggestedPlacement(config, sensorType, sensorName, deviceClass));
}

/** The server's `protection` field for a chosen placement key. */
export function protectionPayload(key) {
  const placement = placementFromKey(key);
  if (placement.notify) return { notify: true };
  return placement.zoneId ? { zone_id: placement.zoneId } : {};
}

export function placementOptions(config, t) {
  return [
    ...selectableZones(config?.zones).map(zone => ({ key: `zone:${zone.id}`, label: zone.name })),
    { key: "notify", label: text(t, "notify") },
    { key: "none", label: text(t, "none") },
  ];
}

export function placementSummary(config, t, key) {
  return modePolicySummary(
    placementModePolicy(config, placementFromKey(key)), t, modeKey => formatModeLabel(modeKey, config, t),
  );
}

/** Who a new "notify me" alert tells; the server chooses the same way. */
export function alertTarget(config, t) {
  const notifications = config?.notifications ?? {};
  let group = notifications.sensor_alerts?.settings?.default_group || "security_admin";
  const devices = notifications.devices ?? {};
  const reaches = ids => ids.some(id => devices[id] && devices[id].enabled !== false);
  let empty = !reaches(notifications.groups?.[group] ?? []);
  if (empty && group === "security_admin") {
    const admins = new Set(Object.values(config?.users ?? {}).filter(user => user.role === "admin" && user.enabled !== false).map(user => user.id));
    empty = !reaches(Object.keys(devices).filter(id =>
      admins.has(devices[id]?.companion_security?.assigned_user_id || devices[id]?.rubise_assigned_user_id)));
    // Until an administrator has a phone, every phone is told instead.
    if (empty) {
      group = "all";
      empty = !reaches(Object.keys(devices));
    }
  }
  return { group, empty, label: formatNotificationGroupLabel(group, { name: notifications.group_labels?.[group] }, t) };
}

/** "What should this sensor protect?", with the suggestion marked. */
export function renderProtectionChoice({ config, t, sensorType, sensorName = "", deviceClass = "", value, label, onChange }) {
  const target = alertTarget(config, t);
  const suggested = suggestedPlacementKey(config, sensorType, sensorName, deviceClass);
  return html`
    <p class="placement-intro">${text(t, isHazardType(sensorType) ? "introHazard" : "intro")}</p>
    <div class="placement-list" role="radiogroup" aria-label=${label}>
      ${placementOptions(config, t).map(option => html`
        <button type="button" role="radio" class="placement-card ${option.key === "none" ? "warn-card" : ""}"
          data-placement=${option.key}
          aria-checked=${value === option.key ? "true" : "false"}
          @click=${() => onChange(option.key)}>
          <span class="placement-name">${option.label}${suggested === option.key
            ? html` <span class="placement-badge">${text(t, "suggested")}</span>` : ""}</span>
          <span class="placement-desc">${option.key === "notify"
            ? text(t, "notifyHelp", { group: target.label })
            : option.key === "none" ? text(t, "noneHelp") : placementSummary(config, t, option.key)}</span>
        </button>`)}
    </div>
    ${value === "notify" && target.empty
      ? html`<ha-alert alert-type="warning">${text(t, "noTargets", { group: target.label })}</ha-alert>` : ""}
    ${value === "none"
      ? html`<ha-alert alert-type="warning">${text(t, "noneWarning", { summary: placementSummary(config, t, "none") })}</ha-alert>` : ""}
  `;
}

export const protectionChoiceStyles = css`
  .placement-intro { margin: 0; font: var(--rubise-font-meta); color: var(--rubise-text-2); }
  .placement-list { display: grid; gap: var(--rubise-space-2); }
  .placement-card {
    display: grid; gap: 2px; text-align: left; padding: var(--rubise-space-3); border-radius: var(--rubise-radius-md);
    border: 1px solid var(--rubise-border); background: var(--rubise-surface); color: var(--rubise-text); cursor: pointer; font: inherit;
  }
  .placement-card[aria-checked="true"] { border-color: var(--rubise-accent, var(--primary-color)); box-shadow: 0 0 0 1px var(--rubise-accent, var(--primary-color)); }
  .placement-card.warn-card { border-style: dashed; }
  .placement-name { font-weight: 600; }
  .placement-desc { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
  .placement-badge { font: var(--rubise-font-meta); padding: 1px 8px; border-radius: 999px; background: var(--rubise-success-tint, rgba(46,160,67,.15)); color: var(--rubise-text); font-weight: 400; }
`;
