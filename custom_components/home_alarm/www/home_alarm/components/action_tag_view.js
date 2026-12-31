export {};

// What an action tag does, and its label. The Credential Manager lists the same
// tags as Recipes > Tags, so both describe them with the text made here.
import "./rubise_dialog.js?v=6";
import { printLabel, qrSvg, saveLabel } from "./tag_label.js?v=1";

export const ALARM_ACTIONS = [
  { value: "arm_home", labelKey: "recipes.scheduler.actions.armHome" },
  { value: "arm_away", labelKey: "recipes.scheduler.actions.armAway" },
  { value: "arm_night", labelKey: "recipes.scheduler.actions.armNight" },
  { value: "arm_vacation", labelKey: "recipes.scheduler.actions.armVacation" },
  { value: "arm_custom_bypass", labelKey: "recipes.scheduler.actions.armCustomBypass" },
  { value: "disarm", labelKey: "recipes.scheduler.actions.disarm" },
];

const SERVICE_LABEL_IDS = {
  turn_on: "turnOn",
  turn_off: "turnOff",
  toggle: "toggle",
  lock: "lock",
  unlock: "unlock",
  open_cover: "openCover",
  close_cover: "closeCover",
  stop_cover: "stopCover",
  press: "press",
  volume_set: "volumeSet",
};

export function describeService(action, t) {
  const service = action?.service || "";
  if (!service) return "?";
  const domain = String(action?.domain || action?.entity_id || "").split(".")[0];
  let id = SERVICE_LABEL_IDS[service];
  if (service === "turn_on" && domain === "scene") id = "activate";
  if (service === "turn_on" && domain === "script") id = "run";
  return id ? t(`deviceCapabilities.capabilities.${id}`) : service;
}

export function describeActions(actions, { t, hass, config }) {
  if (!actions?.length) return t("recipes.noActions");
  return actions.map(action => {
    if (action.type === "event") return `${t("recipes.actions.customEvent")}: ${action.event_type || "?"}`;
    const targets = config?.sensor_manager?.action_targets ?? [];
    // Unregistered devices still have a Home Assistant name; show that
    // instead of the raw entity id.
    const name = targets.find(target => target.entity_id === action.entity_id)?.friendly_name
      || hass?.states?.[action.entity_id]?.attributes?.friendly_name
      || action.entity_id;
    return `${name} → ${describeService(action, t)}`;
  }).join(", ");
}

/** What a tag does, in the order it takes turns. */
export function tagDoes(tag, view) {
  const { t } = view;
  const alarm = tag.alarm_action === "switch"
    ? "recipes.tags.alarmSwitch" : ALARM_ACTIONS.find(item => item.value === tag.alarm_action)?.labelKey;
  return [
    alarm && t(alarm),
    tag.actions?.length && describeActions(tag.actions, view),
    tag.second_actions?.length
      && `${t(tag.alarm_action ? "recipes.tags.whenDisarming" : "recipes.tags.nextScan")}: ${describeActions(tag.second_actions, view)}`,
  ].filter(Boolean);
}

export function tagLastUsed(tag, { t, when, outcome = "" }) {
  if (!when) return t("recipes.tags.neverUsed");
  const { user_name: user, device_name: device } = tag.last_result || {};
  return t("recipes.tags.lastUsed", { details: [when, user, device, outcome].filter(Boolean).join(" · ") });
}

export async function loadTagLabel(hass, tagId) {
  const { url, name } = await hass.callApi("GET", `home_alarm/action_tags?label=${encodeURIComponent(tagId)}`);
  return { url, name };
}

/**
 * Give Home Assistant the tags that also start its automations, by name.
 * Only its own commands may change its tags, so this can't happen on the server.
 */
export async function addMissingHomeAssistantTags(hass, options = null) {
  try {
    options ??= await hass.callApi("GET", "home_alarm/action_tags");
  } catch {
    return; // Opening the tags again tries once more.
  }
  for (const { tag_id, name, exists } of options?.missing_home_assistant_tags ?? []) {
    try {
      await hass.callWS({ type: exists ? "tag/update" : "tag/create", tag_id, name });
    } catch (error) {
      // The tag's first scan adds it as well.
      console.warn("home_alarm: a tag could not be added to Home Assistant", error);
    }
  }
}

/** The QR label, to print or save. Needs the page's `.tag-label` styles. */
export function renderTagLabel({ url, name }, { html, t, onClose }) {
  const code = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSvg(url))}`;
  return html`
    <rubise-dialog open icon="mdi:qrcode" heading=${t("recipes.tags.label")} @closed=${onClose}>
      <div class="dialog-form">
        <div class="sub-note muted">${t("recipes.tags.labelHelp")}</div>
        <div class="tag-label"><img class="tag-code" alt="" src=${code}><strong dir="auto">${name}</strong></div>
      </div>
      <rubise-button slot="secondaryAction" @click=${onClose}>${t("common.close")}</rubise-button>
      <rubise-button slot="secondaryAction" outlined @click=${() => saveLabel(url, name)}>${t("esphome.ui.wiringSave")}</rubise-button>
      <rubise-button slot="primaryAction" raised @click=${() => printLabel(url, name)}>${t("common.print")}</rubise-button>
    </rubise-dialog>
  `;
}
