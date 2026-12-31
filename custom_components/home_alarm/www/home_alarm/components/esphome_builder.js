export {};

import { rubiseConfirm } from "./confirm_dialog.js?v=6";
import "./rubise_button.js?v=5";
import "./form_controls.js?v=12";

import { formatLocalizedApiError, getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_dialog.js?v=6";
import "./esphome_wiring.js?v=7";
import { buildWiringModel, chipOf, fixAll, placedFields } from "./esphome_wiring_model.js?v=6";

const { LitElement, html, css } = getLit();

// Builder wording lives under panel.esphome.ui; render() binds the panel translator.
let activeTranslator = (key) => key;
function ui(key, vars) {
  return activeTranslator(`esphome.ui.${key}`, vars);
}
function uiOr(key, fallback) {
  const has = activeTranslator.has;
  return typeof has === "function" && has(`esphome.ui.${key}`) ? ui(key) : fallback;
}
// Translate a sentence whose {{placeholders}} are filled with rendered parts.
function uiHtml(key, parts) {
  const marks = {};
  Object.keys(parts).forEach((name) => { marks[name] = `\u0000${name}\u0000`; });
  return ui(key, marks).split("\u0000").map((piece, idx) => (idx % 2 ? parts[piece] : piece));
}

const FALLBACK_TYPES = {
  relay: {
    label: "Relay",
    implemented: true,
    description: "ESP32 RF receiver bridge for 433 MHz events.",
  },
  state_checker: {
    label: "State Checker",
    implemented: true,
    description: "ESP32 alarm activity dashboard with per-sensor LEDs and a shared status display.",
  },
  alarm_panel: {
    label: "Alarm Panel",
    implemented: true,
    description: "Keypad/display alarm panel with LEDs and optional RFID/fingerprint readers.",
  },
  credential_reader: {
    label: "Credential Reader",
    implemented: true,
    description: "Dedicated NFC/fingerprint reader with optional display or status LED.",
  },
};

const CLASSIC_ESP32_GPIO_CAPABILITIES = {
  exposed: [0, 1, 2, 3, 4, 5, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33, 34, 35, 36, 39],
  safe_output: [13, 14, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33, 4],
  safe_input: [13, 14, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33],
  input_only: [34, 35, 36, 39], reserved: [6, 7, 8, 9, 10, 11], bootstrap: [0, 2, 5, 12, 15], uart_console: [1, 3],
};
const CLASSIC_ESP32_BUSES = {
  spi: { clk_pin: "GPIO18", mosi_pin: "GPIO23", miso_pin: "GPIO19" },
  i2c: { sda_pin: "GPIO21", scl_pin: "GPIO22" },
  uart: { tx_pin: "GPIO17", rx_pin: "GPIO16" },
};
const FALLBACK_PRESETS = [
  { id: "esp32dev", label: "ESP32 DevKit / generic ESP32", family: "esp32", board: "esp32dev", framework: "esp-idf", recommended_buses: CLASSIC_ESP32_BUSES, gpio_capabilities: CLASSIC_ESP32_GPIO_CAPABILITIES },
  { id: "nodemcu-32s", label: "NodeMCU-32S", family: "esp32", board: "nodemcu-32s", framework: "esp-idf", recommended_buses: CLASSIC_ESP32_BUSES, gpio_capabilities: CLASSIC_ESP32_GPIO_CAPABILITIES },
  { id: "wemos_d1_mini32", label: "Wemos D1 Mini ESP32", family: "esp32", board: "wemos_d1_mini32", framework: "esp-idf", recommended_buses: CLASSIC_ESP32_BUSES, gpio_capabilities: CLASSIC_ESP32_GPIO_CAPABILITIES },
];

const FALLBACK_FRAMEWORKS = ["esp-idf", "arduino"];
const FALLBACK_LOG_LEVELS = ["NONE", "ERROR", "WARN", "INFO", "DEBUG", "VERBOSE", "VERY_VERBOSE"];
const FALLBACK_RELAY_META = {
  service_profile: {
    outgoing: ["alarm_state_update"],
    incoming: ["rf_sensor_event", "pairing_signal", "status_ping"],
  },
};

const MODULE_LABEL_BASES = {
  relay: "Alarm Relay",
  state_checker: "State Checker",
  alarm_panel: "Alarm Panel",
  credential_reader: "Credential Reader",
};

const GPIO_RECOMMENDATIONS = {
  relay: {
    rf_gpio: [{ pin: 4, label: "recommended RF receiver" }],
  },
  state_checker: {
    i2c_sda_gpio: [{ pin: 21, label: "common I2C SDA" }, { pin: 22, label: "alternate I2C SDA" }],
    i2c_scl_gpio: [{ pin: 22, label: "common I2C SCL" }, { pin: 23, label: "alternate I2C SCL" }],
    spi_clk_gpio: [{ pin: 18, label: "recommended SPI CLK" }],
    spi_mosi_gpio: [{ pin: 23, label: "recommended SPI MOSI" }],
    spi_miso_gpio: [{ pin: 19, label: "recommended SPI MISO" }],
    display_cs_gpio: [{ pin: 5, label: "common display CS" }],
    display_dc_gpio: [{ pin: 16, label: "common display DC" }],
    display_reset_gpio: [{ pin: 17, label: "common display reset" }],
    display_backlight_gpio: [{ pin: 4, label: "common backlight control" }],
    state_led_0: [{ pin: 4, label: "legacy LED 1" }],
    state_led_1: [{ pin: 5, label: "legacy LED 2" }],
    state_led_2: [{ pin: 16, label: "legacy LED 3" }],
    state_led_3: [{ pin: 17, label: "legacy LED 4" }],
    state_led_4: [{ pin: 18, label: "legacy LED 5" }],
    state_led_5: [{ pin: 19, label: "legacy LED 6" }],
    state_led_6: [{ pin: 23, label: "legacy LED 7" }],
    state_led_7: [{ pin: 25, label: "legacy LED 8" }],
    state_led_8: [{ pin: 26, label: "legacy LED 9" }],
    state_led_9: [{ pin: 27, label: "legacy LED 10" }],
    state_led_10: [{ pin: 32, label: "legacy LED 11" }],
    state_led_11: [{ pin: 33, label: "legacy LED 12" }],
    state_led_12: [{ pin: 13, label: "legacy LED 13" }],
    state_led_13: [{ pin: 14, label: "legacy LED 14" }],
  },
};

const FALLBACK_ALARM_PANEL = {
  display_presets: [
    { id: "ssd1306_i2c_128x64", label: "0.96 OLED SSD1306 128x64 (I2C)", bus_type: "i2c", width: 128, height: 64, font_profile: "small_oled", supported: true },
    { id: "sh1106_i2c_128x64", label: "1.3 OLED SH1106 128x64 (I2C)", bus_type: "i2c", width: 128, height: 64, font_profile: "small_oled", supported: true },
    { id: "ssd1306_i2c_128x32", label: "0.91 OLED SSD1306 128x32 (I2C)", bus_type: "i2c", width: 128, height: 32, font_profile: "tiny_oled", supported: true },
    { id: "ssd1306_spi_128x64", label: "OLED SSD1306 128x64 (4-wire SPI)", bus_type: "spi", width: 128, height: 64, font_profile: "small_oled", supported: true },
    { id: "st7789v_ttgo_135x240", label: "ST7789V TFT TTGO T-Display 135x240 (SPI)", bus_type: "spi", width: 135, height: 240, font_profile: "small_tft", supported: true },
  ],
  led_types: {
    single: { label: "Discrete single-color LEDs (1-3)", channels: ["status"] },
    rgb_common_cathode: { label: "RGB LED - common cathode", channels: ["red", "green", "blue"] },
    rgb_common_anode: { label: "RGB LED - common anode", channels: ["red", "green", "blue"] },
  },
  service_profile: {
    outgoing: [
      "alarm_state_update",
      "alarm_triggered",
      "sensor_activity",
      "pairing_started",
      "pairing_result",
      "credential_enrollment_update",
      "command_result",
      "command_policy_update",
      "sos_triggered",
      "sos_cleared",
      "fingerprint_enroll",
      "fingerprint_cancel_enroll",
      "fingerprint_delete",
    ],
    incoming: [
      "arm_home",
      "arm_away",
      "arm_night",
      "arm_vacation",
      "arm_custom_bypass",
      "disarm",
      "keypad_intent",
      "status_ping",
    ],
  },
  actions: ["arm_home", "arm_away", "arm_night", "arm_vacation", "arm_custom_bypass", "disarm", "pairing_start", "clear_input", "wake_status", "noop"],
};

const FALLBACK_STATE_CHECKER = {
  display_presets: [
    { id: "ssd1306_i2c_128x64", label: "0.96 OLED SSD1306 128x64 (I2C)", bus_type: "i2c", width: 128, height: 64, font_profile: "small_oled", supported: true },
    { id: "sh1106_i2c_128x64", label: "1.3 OLED SH1106 128x64 (I2C)", bus_type: "i2c", width: 128, height: 64, font_profile: "small_oled", supported: true },
    { id: "ssd1306_i2c_128x32", label: "0.91 OLED SSD1306 128x32 (I2C)", bus_type: "i2c", width: 128, height: 32, font_profile: "tiny_oled", supported: true },
    { id: "ssd1306_spi_128x64", label: "OLED SSD1306 128x64 (4-wire SPI)", bus_type: "spi", width: 128, height: 64, font_profile: "small_oled", supported: true },
    { id: "st7789v_ttgo_135x240", label: "ST7789V TFT TTGO T-Display 135x240 (SPI)", bus_type: "spi", width: 135, height: 240, font_profile: "small_tft", supported: true },
  ],
  service_profile: {
    outgoing: ["alarm_state_update", "alarm_triggered", "sensor_activity", "pairing_started", "pairing_result", "sos_triggered", "sos_cleared"],
    incoming: ["status_ping"],
  },
  managed_sensors: [],
};

const ALARM_PANEL_TEXT_DEFAULTS = {
  startup_title: "PANEL READY",
  startup_line1: "Waiting",
  startup_line2: "for Home Assistant",
  pairing_title: "PAIRING",
  pairing_result_title: "PAIRING RESULT",
  pairing_success: "PAIR OK",
  pairing_duplicate: "DUPLICATE",
  pairing_fail: "PAIR FAIL",
  sensor_title: "SENSOR EVENT",
  sensor_fallback: "SENSOR",
  alarm_fallback: "ALARM",
  command_title: "COMMAND",
  cmd_pin_entry: "PIN",
  cmd_pin_ready: "PIN READY",
  pin_ready_title: "PIN READY",
  pin_ready_detail: "Choose action",
  action_selected_title: "SELECTED",
  pin_confirm_detail: "Enter PIN then #",
  pinless_confirm_detail: "Press # to send",
  no_time: "NO TIME",
  ha_off: "HA OFF",
  pending_title: "ARMING",
  entry_title: "TIME TO DISARM",
  pending_default_mode: "ARMING",
  cmd_panel_ready: "PANEL READY",
  cmd_waiting_for_ha: "WAITING FOR HA",
  cmd_sent: "SENT",
  cmd_accepted: "ACCEPTED",
  cmd_rejected: "REJECTED",
  cmd_invalid_pin: "INVALID PIN",
  cmd_locked_out: "LOCKED OUT",
  cmd_expired: "EXPIRED",
  cmd_cancelled: "CANCELLED",
  cmd_error: "ERROR",
  cmd_disarm_first: "DISARM FIRST",
  cmd_ha_connected: "HA CONNECTED",
  cmd_wifi_lost: "WIFI LOST",
  cmd_cleared: "CLEARED",
  cmd_arm_home: "ARM HOME",
  cmd_arm_away: "ARM AWAY",
  cmd_arm_night: "ARM NIGHT",
  cmd_arm_vacation: "ARM VACATION",
  cmd_arm_custom_bypass: "CUSTOM BYPASS",
  cmd_disarm: "DISARM",
  cmd_pairing: "PAIRING",
  cmd_no_action: "NO ACTION",
  cmd_rfid_tag: "RFID TAG",
  cmd_finger: "FINGER",
  cmd_finger_ok: "FINGER OK",
  cmd_finger_fail: "FINGER FAIL",
};

const STATE_CHECKER_TEXT_DEFAULTS = {
  startup_title: "STATE CHECKER",
  startup_line1: "Waiting",
  startup_line2: "for Home Assistant",
  pairing_title: "PAIRING",
  pairing_result_title: "PAIRING RESULT",
  pairing_success: "PAIR OK",
  pairing_duplicate: "DUPLICATE",
  pairing_fail: "PAIR FAIL",
  sensor_title: "SENSOR EVENT",
  sensor_fallback: "SENSOR",
  alarm_fallback: "ALARM",
  no_time: "NO TIME",
  ha_off: "HA OFF",
  pending_title: "ARMING",
  entry_title: "TIME TO DISARM",
  pending_default_mode: "ARMING",
};

const STATE_CHECKER_MESSAGE_SECTIONS = [
  {
    key: "state_checker_startup",
    title: "Startup and idle",
    description: "Opens the text shown while the display is booting, waiting for time, or disconnected from Home Assistant.",
    fields: [
      { key: "startup_title", label: "Startup title", help: "Top heading shown during boot." },
      { key: "startup_line1", label: "Startup line 1", help: "Main startup line while the checker is coming online." },
      { key: "startup_line2", label: "Startup line 2", help: "Secondary startup line under the heading." },
      { key: "no_time", label: "No-time label", help: "Shown when the checker has no valid clock yet." },
      { key: "ha_off", label: "HA offline label", help: "Shown when Wi-Fi is up but the HA API is offline." },
    ],
  },
  {
    key: "state_checker_sensor_alarm",
    title: "Sensor and alarm overlays",
    description: "Opens the labels used for current sensor activity, fallback sensor naming, and arming/countdown messages.",
    fields: [
      { key: "sensor_title", label: "Sensor event title", help: "Shown while a sensor LED/event overlay is active." },
      { key: "sensor_fallback", label: "Sensor fallback name", help: "Used when Home Assistant does not provide a sensor name." },
      { key: "alarm_fallback", label: "Alarm fallback label", help: "Fallback text if a triggered alarm has no sensor label." },
      { key: "pending_title", label: "Arming title", help: "Shown while the system is counting down to an armed state." },
      { key: "entry_title", label: "Entry delay title", help: "Shown while the entry delay counts down and the alarm can still be disarmed." },
      { key: "pending_default_mode", label: "Arming fallback mode", help: "Used when the armed mode text is missing." },
    ],
  },
  {
    key: "state_checker_pairing",
    title: "Pairing messages",
    description: "Opens the labels used while pairing is active and for pairing success, duplicate, or failure results.",
    fields: [
      { key: "pairing_title", label: "Pairing title", help: "Heading shown while pairing mode is active." },
      { key: "pairing_result_title", label: "Pairing result title", help: "Heading shown when pairing completes." },
      { key: "pairing_success", label: "Pairing success text", help: "Main text shown for successful pairing." },
      { key: "pairing_duplicate", label: "Pairing duplicate text", help: "Main text shown when the sensor is already known." },
      { key: "pairing_fail", label: "Pairing failure text", help: "Main text shown when pairing fails." },
    ],
  },
];

const DISPLAY_MESSAGE_SECTIONS = [
  {
    key: "startup_idle",
    title: "Startup and idle",
    description: "Opens the text shown while the panel boots, waits for time, or is idle but not fully connected yet.",
    fields: [
      { key: "startup_title", label: "Startup title", help: "Top heading shown during the startup screen." },
      { key: "startup_line1", label: "Startup line 1", help: "Main first line shown while the panel is coming online." },
      { key: "startup_line2", label: "Startup line 2", help: "Secondary line shown under the startup message." },
      { key: "no_time", label: "No-time label", help: "Shown when the panel has no valid clock yet." },
      { key: "ha_off", label: "HA offline label", help: "Shown when the panel has power but Home Assistant is not connected." },
    ],
  },
  {
    key: "arming_pin",
    title: "Arming and PIN prompts",
    description: "Opens the text used for countdown, PIN entry readiness, and the local keypad flow.",
    fields: [
      { key: "pending_title", label: "Arming title", help: "Heading shown while the system is counting down to an armed mode." },
      { key: "entry_title", label: "Entry delay title", help: "Shown while the entry delay counts down and the alarm can still be disarmed." },
      { key: "pending_default_mode", label: "Arming fallback mode", help: "Fallback mode text shown when the specific armed mode is not available." },
      { key: "pin_ready_title", label: "PIN-ready title", help: "Heading shown after digits have been entered and the panel is waiting for an action." },
      { key: "pin_ready_detail", label: "PIN-ready detail", help: "Smaller helper line shown under the PIN-ready heading." },
      { key: "action_selected_title", label: "Action selected title", help: "Small heading shown after an arm/disarm action is chosen and the panel is waiting for authentication." },
      { key: "pin_confirm_detail", label: "Confirm detail", help: "Smaller helper line shown after an action is chosen, usually telling the user to enter the PIN and confirm with #." },
      { key: "pinless_confirm_detail", label: "Pinless confirm detail", help: "Helper line shown when a PIN-free action is staged for confirmation." },
      { key: "cmd_pin_entry", label: "PIN entry label", help: "Command overlay text shown while digits are being typed." },
      { key: "cmd_pin_ready", label: "PIN ready label", help: "Command overlay text used when the keypad flow reports PIN readiness." },
    ],
  },
  {
    key: "sensor_alarm",
    title: "Sensor and alarm overlays",
    description: "Opens the labels used when sensor activity, alarm fallback state, or generic command overlays appear on-screen.",
    fields: [
      { key: "sensor_title", label: "Sensor event title", help: "Heading shown above the current sensor/event overlay." },
      { key: "sensor_fallback", label: "Sensor fallback name", help: "Used when no sensor name is available from Home Assistant." },
      { key: "alarm_fallback", label: "Alarm fallback label", help: "Fallback label used when the panel needs a generic alarm name." },
      { key: "command_title", label: "Command title", help: "Heading shown above temporary command/action messages." },
    ],
  },
  {
    key: "pairing",
    title: "Pairing messages",
    description: "Opens the text used during pairing mode and for pairing success, duplicate, or failure results.",
    fields: [
      { key: "pairing_title", label: "Pairing title", help: "Heading shown while pairing mode is active." },
      { key: "pairing_result_title", label: "Pairing result title", help: "Heading shown when a pairing result is displayed." },
      { key: "pairing_success", label: "Pairing success text", help: "Main result text shown for a successful pair." },
      { key: "pairing_duplicate", label: "Pairing duplicate text", help: "Main result text shown when the sensor is already known." },
      { key: "pairing_fail", label: "Pairing failure text", help: "Main result text shown when pairing fails." },
    ],
  },
  {
    key: "commands",
    title: "Command and action labels",
    description: "Opens the short labels used for local feedback when the panel wakes, connects, loses Wi-Fi, runs actions, or reads RFID/fingerprint events.",
    fields: [
      { key: "cmd_panel_ready", label: "Panel ready", help: "Shown when the panel has booted and is ready." },
      { key: "cmd_waiting_for_ha", label: "Waiting for HA", help: "Shown while a command awaits Home Assistant or when the API connection is unavailable." },
      { key: "cmd_ha_connected", label: "HA connected", help: "Shown when the HA API connection comes back." },
      { key: "cmd_wifi_lost", label: "Wi-Fi lost", help: "Shown when the panel loses Wi-Fi connectivity." },
      { key: "cmd_cleared", label: "Input cleared", help: "Shown after the clear-input action wipes the entered PIN." },
      { key: "cmd_disarm_first", label: "Disarm-first warning", help: "Shown when an arm action is attempted while the alarm is triggered." },
      { key: "cmd_arm_home", label: "Arm Home", help: "Action label shown when the panel requests Arm Home." },
      { key: "cmd_arm_away", label: "Arm Away", help: "Action label shown when the panel requests Arm Away." },
      { key: "cmd_arm_night", label: "Arm Night", help: "Action label shown when the panel requests Arm Night." },
      { key: "cmd_arm_vacation", label: "Arm Vacation", help: "Action label shown when the panel requests Arm Vacation." },
      { key: "cmd_arm_custom_bypass", label: "Custom bypass", help: "Action label shown when the panel requests Custom Bypass." },
      { key: "cmd_disarm", label: "Disarm", help: "Action label shown when the panel requests Disarm." },
      { key: "cmd_pairing", label: "Pairing action", help: "Action label shown when the panel starts pairing." },
      { key: "cmd_no_action", label: "No action", help: "Shown when a key/button is intentionally mapped to do nothing." },
      { key: "cmd_rfid_tag", label: "RFID tag", help: "Shown when an RFID/NFC tag is scanned." },
      { key: "cmd_finger", label: "Finger scan", help: "Shown while the fingerprint reader is waiting for a finger." },
      { key: "cmd_finger_ok", label: "Finger match", help: "Shown when the fingerprint reader reports a successful match." },
      { key: "cmd_finger_fail", label: "Finger fail", help: "Shown when the fingerprint reader reports no match." },
    ],
  },
];

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, 63) || "home-alarm-device";
}

const STATE_CHECKER_LED_GPIOS = [
  "GPIO4", "GPIO5", "GPIO16", "GPIO17", "GPIO18", "GPIO19", "GPIO23",
  "GPIO25", "GPIO26", "GPIO27", "GPIO32", "GPIO33", "GPIO13", "GPIO14",
];

function defaultSecretPrefix(label) {
  return slugify(label).replace(/-/g, "_") || "alarm_relay";
}

function defaultFrameworkForType(type) {
  return type === "relay" ? "esp-idf" : "arduino";
}

function clone(value) {
  return JSON.parse(JSON.stringify(value == null ? null : value));
}

function generateApiEncryptionKey() {
  const bytes = new Uint8Array(32);
  if (globalThis.crypto && globalThis.crypto.getRandomValues) {
    globalThis.crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let binary = "";
  bytes.forEach(byte => { binary += String.fromCharCode(byte); });
  return btoa(binary);
}

class HomeAlarmESPHomeBuilder extends LitElement {
  static properties = {
    hass:        { attribute: false },
    config:      { attribute: false },
    t:           { attribute: false },
    language:    { attribute: false },
    supportedPanelLanguages: { attribute: false },
    _data:       { state: true },
    _loading:    { state: true },
    _error:      { state: true },
    _dialog:     { state: true },
    _form:       { state: true },
    _saving:     { state: true },
    _yaml:       { state: true },
    _secretsYaml:{ state: true },
    _validation: { state: true },
    _selectedId: { state: true },
    _status:     { state: true },
    _copiedTarget:{ state: true },
    _advancedOpen:{ state: true },
    _durationUnit:{ state: true },
    _messageEditorOpen:{ state: true },
    _messageSectionsOpen:{ state: true },
    _gpioPlan:{ state: true },
    _planningGpios:{ state: true },
    _fingerprintStages:{ state: true },
    _fingerprintStageOneAcknowledged:{ state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; }
    :host *, :host *::before, :host *::after { box-sizing: border-box; }
    ha-card {
      display: block;
      margin-bottom: var(--rubise-space-4);
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      overflow: hidden;
    }
    .section-title {
      font: var(--rubise-font-card-title);
      color: var(--rubise-text);
      padding: var(--rubise-space-4) var(--rubise-space-5) 2px;
    }
    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      padding: 0 var(--rubise-space-5) var(--rubise-space-4);
      flex-wrap: wrap;
    }
    .toolbar .hint { flex: 1 1 320px; }
    .intro {
      padding: 0 var(--rubise-space-5) var(--rubise-space-3);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .module-list {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: var(--rubise-space-3);
      padding: 0 var(--rubise-space-5) var(--rubise-space-5);
    }
    .module-card {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      display: flex;
      flex-direction: column;
      gap: 10px;
      min-width: 0;
      transition: border-color var(--rubise-transition);
    }
    .module-card:hover { border-color: color-mix(in srgb, var(--rubise-accent) 40%, var(--rubise-border)); }
    .module-head {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .module-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      display: grid;
      place-items: center;
      background: var(--rubise-accent-tint);
      color: var(--rubise-accent-text);
      flex: 0 0 auto;
    }
    .module-icon ha-icon { --mdc-icon-size: 20px; }
    .module-title { min-width: 0; flex: 1; }
    .module-name {
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .module-meta {
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .badges { display: flex; gap: 6px; flex-wrap: wrap; }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-height: 22px;
      border-radius: var(--rubise-radius-pill);
      padding: 2px 9px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.02em;
      text-transform: uppercase;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      white-space: nowrap;
    }
    .badge.ok { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .badge.warn { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .badge.error { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .module-validation-summary {
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      overflow-wrap: anywhere;
    }
    .module-validation-summary.error { color: var(--rubise-danger-text); }
    .actions {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .danger-btn { --mdc-theme-primary: var(--rubise-danger); }
    .danger-btn[raised] { --mdc-theme-on-primary: #fff; }
    .security-method-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--rubise-space-3);
    }
    .security-method-card {
      appearance: none;
      width: 100%;
      min-width: 0;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-md);
      padding: var(--rubise-space-4);
      color: var(--rubise-text);
      background: var(--rubise-surface-inset);
      text-align: left;
      cursor: pointer;
      font: inherit;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .security-method-card:hover { border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border)); }
    .security-method-card:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .security-method-card.selected {
      border-color: color-mix(in srgb, var(--rubise-accent) 55%, var(--rubise-border));
      background: var(--rubise-accent-tint);
      box-shadow: inset 3px 0 0 var(--rubise-accent);
    }
    .security-method-title {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-2);
      font: var(--rubise-font-label);
      font-weight: 600;
    }
    .security-method-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin: 9px 0;
    }
    .security-method-meta span {
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-pill);
      padding: 2px 8px;
      color: var(--rubise-text-2);
      font-size: 11px;
      font-weight: 600;
    }
    .stage-card {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      margin-top: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      min-width: 0;
      background: var(--rubise-surface-inset);
    }
    .stage-card.locked { opacity: 0.68; }
    .stage-acknowledgement {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-2);
      margin: var(--rubise-space-3) 0;
      font: var(--rubise-font-meta);
      color: var(--rubise-text);
    }
    .stage-acknowledgement input[type="checkbox"] { accent-color: var(--rubise-accent); margin-top: 2px; }
    .empty {
      padding: var(--rubise-space-6) var(--rubise-space-4);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
      text-align: center;
    }

    /* ── Dialogs ────────────────────────────────────────────── */
    rubise-dialog { --rubise-dialog-max-width: min(680px, calc(100vw - 32px)); }
    .dialog-form {
      display: flex;
      flex-direction: column;
      gap: var(--rubise-space-4);
      padding: 0;
      min-width: 0;
      max-width: 640px;
    }
    .dialog-actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-4) 0 0;
      border-top: 1px solid var(--rubise-border);
      margin-top: 4px;
    }
    .field-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--rubise-space-3);
    }
    .field-wide { grid-column: 1 / -1; }
    .field-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
    }
    .field-label {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      margin: 0 0 5px;
    }
    .field-help {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      margin: 4px 0 0;
    }
    rubise-textfield { width: 100%; }
    .value-action-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto;
      gap: var(--rubise-space-2);
      align-items: center;
    }
    .secret-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: var(--rubise-space-2);
      align-items: center;
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      padding: 10px 12px;
      background: var(--rubise-surface-inset);
    }
    .secret-value {
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace);
      font-size: 12px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      color: var(--rubise-text);
    }
    select.ha-select { width: 100%; }
    .summary {
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      padding: 10px 14px;
      background: var(--rubise-surface-inset);
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    .summary strong { color: var(--rubise-text); }
    .mini-heading {
      grid-column: 1 / -1;
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      padding-top: var(--rubise-space-3);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .switch-line {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-sm);
      padding: 10px 14px;
      background: var(--rubise-surface-inset);
      font: var(--rubise-font-body);
      color: var(--rubise-text);
    }
    .compact-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: var(--rubise-space-2);
    }
    .choice-toggle {
      display: inline-flex;
      gap: 4px;
      padding: 4px;
      border-radius: var(--rubise-radius-pill);
      background: var(--rubise-surface-inset);
      border: 1px solid var(--rubise-border-soft);
      flex-wrap: wrap;
    }
    .choice-chip {
      appearance: none;
      border: none;
      border-radius: var(--rubise-radius-pill);
      padding: 7px 12px;
      background: transparent;
      color: var(--rubise-text-2);
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .choice-chip:hover { color: var(--rubise-text); }
    .choice-chip:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .choice-chip.active {
      background: var(--rubise-surface);
      color: var(--rubise-accent-text);
      box-shadow: var(--rubise-shadow-sm);
    }
    .advanced-wrap {
      grid-column: 1 / -1;
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      overflow: hidden;
    }
    .advanced-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
    }
    .advanced-body {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .advanced-unit-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      grid-column: 1 / -1;
      padding-top: 0;
    }
    .nested-wrap {
      grid-column: 1 / -1;
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface);
      overflow: hidden;
    }
    .nested-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
    }
    .nested-body {
      display: grid;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4);
      border-top: 1px solid var(--rubise-border-soft);
    }
    .message-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: var(--rubise-space-3);
    }

    .tool-actions {
      display: flex;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
      align-items: center;
    }
    .tool-btn {
      appearance: none;
      min-height: 36px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      color: var(--rubise-text);
      padding: 7px 12px;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      cursor: pointer;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .tool-btn:hover {
      border-color: color-mix(in srgb, var(--rubise-accent) 42%, var(--rubise-border));
      background: var(--rubise-accent-tint);
    }
    .tool-btn:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .tool-btn ha-icon {
      --mdc-icon-size: 16px;
      color: var(--rubise-accent-text);
    }
    .preview-wrap {
      padding: var(--rubise-space-3) var(--rubise-space-5) var(--rubise-space-5);
      display: grid;
      gap: var(--rubise-space-3);
    }
    .validation-list {
      margin: 0;
      padding-left: 18px;
      font: var(--rubise-font-body);
      font-size: 13px;
    }
    pre {
      margin: 0;
      max-height: 520px;
      overflow: auto;
      padding: var(--rubise-space-4);
      border-radius: var(--rubise-radius-sm);
      border: 1px solid var(--rubise-border-soft);
      background: var(--code-editor-background-color, var(--rubise-surface-inset));
      color: var(--rubise-text);
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Consolas, "Liberation Mono", monospace);
      font-size: 12px;
      line-height: 1.45;
      white-space: pre;
    }
    .hint {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    ha-alert { display: block; margin: 0 0 var(--rubise-space-3); }
    .dialog-form ha-alert { margin: 0; }
    ha-alert.guideline { margin: 0 var(--rubise-space-5) var(--rubise-space-4); }
    @media (max-width: 640px) {
      .section-title, .intro, .toolbar, .preview-wrap { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      ha-alert.guideline { margin-left: var(--rubise-space-4); margin-right: var(--rubise-space-4); }
      .module-list { padding: 0 var(--rubise-space-4) var(--rubise-space-4); }
      .field-grid { grid-template-columns: 1fr; }
      .compact-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .advanced-body { grid-template-columns: 1fr; }
      .message-grid { grid-template-columns: 1fr; }
      .security-method-grid { grid-template-columns: 1fr; }
      .actions { justify-content: flex-start; }
    }

  `);

  constructor() {
    super();
    this._data = null;
    this._loading = false;
    this._error = null;
    this._dialog = null;
    this._form = null;
    this._saving = false;
    this._yaml = "";
    this._secretsYaml = "";
    this._validation = null;
    this._selectedId = null;
    this._status = "";
    this._copiedTarget = "";
    this._advancedOpen = false;
    this._durationUnit = "s";
    this._messageEditorOpen = false;
    this._messageSectionsOpen = this._defaultMessageSectionState();
    this._gpioPlan = null;
    this._planningGpios = false;
    this._gpioPlanRequestId = 0;
    this._gpioPlanTimer = null;
    this._fingerprintStages = null;
    this._fingerprintStageOneAcknowledged = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this._load();
  }

  updated(changedProperties) {
    if (changedProperties.has("hass") && this.hass && !this._data && !this._loading) {
      this._load();
    }
    if (changedProperties.has("_form") || changedProperties.has("_data") || changedProperties.has("_dialog")) {
      queueMicrotask(() => this._syncNativeSelects());
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._copyTimer);
    clearTimeout(this._gpioPlanTimer);
    this._gpioPlanRequestId += 1;
  }

  async _load() {
    if (!this.hass) return;
    this._loading = true;
    this._error = null;
    try {
      this._data = await this.hass.callApi("GET", "home_alarm/esphome_builder");
    } catch (e) {
      this._error = formatLocalizedApiError(e, this.t, "errors.unexpected");
    } finally {
      this._loading = false;
    }
  }

  async openFingerprintWorkflow(workflow = {}) {
    const moduleId = String(workflow.builder_module_id || workflow.module_id || "").trim();
    if (!moduleId) {
      this._error = "fingerprint_builder_module_required";
      return false;
    }
    if (!this._data) await this._load();
    const module = (this._data?.modules || []).find(row => String(row?.id || "") === moduleId);
    if (!module) {
      this._error = "fingerprint_builder_module_not_found";
      return false;
    }
    this._selectedId = module.id;
    await this._validateModule(module);
    if (Number(workflow.next_stage || 0) === 2) {
      this._fingerprintStageOneAcknowledged = true;
    }
    const action = String(workflow.action || "recover").replace(/_/g, " ");
    const stage = Number(workflow.next_stage || 0);
    this._status = stage
      ? ui("fingerprintWorkflowStage", { action, stage })
      : ui("fingerprintWorkflow", { action });
    await this.updateComplete;
    this.renderRoot?.querySelector(".yaml-output")?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    return true;
  }

  async openFirmwareWorkflow(workflow = {}) {
    const moduleId = String(workflow.builder_module_id || "").trim();
    const nodeName = String(workflow.node_name || "").trim().replaceAll("-", "_");
    if (!this._data) await this._load();
    const modules = this._data?.modules || [];
    const module = (moduleId && modules.find(row => String(row?.id || "") === moduleId))
      || (nodeName && modules.find(
        row => String(row?.config?.device_slug || "").replaceAll("-", "_") === nodeName
      ));
    if (!module) return false;
    this._selectedId = module.id;
    await this._validateModule(module);
    this._status = ui("relayV3WorkflowOpenedRegenerate");
    await this.updateComplete;
    this.renderRoot?.querySelector(".yaml-output")?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    return true;
  }

  get _types() {
    return (this._data && this._data.module_types) || FALLBACK_TYPES;
  }

  get _presets() {
    return (this._data && this._data.board_presets) || FALLBACK_PRESETS;
  }

  get _frameworks() {
    return (this._data && this._data.frameworks) || FALLBACK_FRAMEWORKS;
  }

  get _loggerLevels() {
    return (this._data && this._data.logger_levels) || FALLBACK_LOG_LEVELS;
  }

  get _alarmPanelMeta() {
    return (this._data && this._data.alarm_panel) || FALLBACK_ALARM_PANEL;
  }

  get _credentialReaderMeta() {
    return (this._data && this._data.credential_reader) || this._alarmPanelMeta;
  }

  get _relayMeta() {
    return (this._data && this._data.relay) || FALLBACK_RELAY_META;
  }

  get _stateCheckerMeta() {
    return (this._data && this._data.state_checker) || FALLBACK_STATE_CHECKER;
  }

  get _managedSensors() {
    const stateCheckerMeta = this._stateCheckerMeta || {};
    return stateCheckerMeta.managed_sensors || (this._data && this._data.managed_sensors) || [];
  }

  _typeLabel(type) {
    const types = this._types || {};
    return (types[type] && types[type].label) || type;
  }

  _typeIcon(type) {
    if (type === "relay") return "mdi:radio-tower";
    if (type === "state_checker") return "mdi:led-on";
    if (type === "alarm_panel") return "mdi:dialpad";
    if (type === "credential_reader") return "mdi:card-account-details-outline";
    return "mdi:chip";
  }

  _boardLabel(module) {
    const board = (module && module.board) || {};
    const moduleType = (module && module.type) || "relay";
    const framework = board.framework || defaultFrameworkForType(moduleType);
    if (board.manual_board) return `${board.manual_board} (manual) · ${framework}`;
    const preset = this._presets.find(p => p.id === board.preset);
    return `${(preset && preset.label) || board.preset || ui("noBoardSelected")} · ${framework}`;
  }

  // ESPHome builds only these chips with Arduino; the newer ones need ESP-IDF.
  _boardFrameworks(board) {
    return ["ESP32", "ESP32-S2", "ESP32-S3", "ESP32-C3"].includes(chipOf(board)) ? this._frameworks : ["esp-idf"];
  }

  _boardPresetsForType(type = "relay") {
    const preferredFramework = defaultFrameworkForType(type);
    const deduped = new Map();
    for (const preset of this._presets) {
      const key = preset.board || preset.id;
      if (!deduped.has(key) || preset.framework === preferredFramework) {
        deduped.set(key, { ...preset, id: key });
      }
    }
    return [...deduped.values()];
  }

  _moduleLabelBase(type = "relay") {
    return MODULE_LABEL_BASES[type] || this._typeLabel(type) || "ESPHome Module";
  }

  _moduleExistsByLabel(label, excludeId = "") {
    const wanted = String(label || "").trim().toLowerCase();
    return (((this._data && this._data.modules) || [])).some(module =>
      module.id !== excludeId && String(module.label || "").trim().toLowerCase() === wanted
    );
  }

  _moduleExistsBySlug(slug, excludeId = "") {
    const wanted = String(slug || "").trim().toLowerCase();
    return (((this._data && this._data.modules) || [])).some(module => {
      const config = module.config || {};
      return module.id !== excludeId && String(config.device_slug || "").trim().toLowerCase() === wanted;
    }
    );
  }

  _uniqueModuleLabel(type = "relay", excludeId = "") {
    const base = this._moduleLabelBase(type);
    for (let idx = 1; idx < 1000; idx += 1) {
      const label = `${base} ${idx}`;
      if (!this._moduleExistsByLabel(label, excludeId) && !this._moduleExistsBySlug(slugify(label), excludeId)) {
        return label;
      }
    }
    return `${base} ${Date.now()}`;
  }

  _uniqueSlugForLabel(label, excludeId = "") {
    const base = slugify(label);
    if (!this._moduleExistsBySlug(base, excludeId)) return base;
    for (let idx = 2; idx < 1000; idx += 1) {
      const candidate = `${base}-${idx}`;
      if (!this._moduleExistsBySlug(candidate, excludeId)) return candidate;
    }
    return `${base}-${Date.now()}`;
  }

  _defaultModule(type = "relay", excludeId = "") {
    const label = this._uniqueModuleLabel(type, excludeId);
    const prefix = defaultSecretPrefix(label);
    const slotSensors = this._managedSensors.filter(sensor => sensor.enabled !== false).slice(0, STATE_CHECKER_LED_GPIOS.length);
    const base = {
      id: "",
      type,
      label,
      board: { preset: "esp32dev", manual_board: "", framework: defaultFrameworkForType(type) },
      config: {},
    };
    if (type === "relay") {
      base.config = {
        friendly_name: label,
        device_slug: slugify(label),
        rf_bridge_target: "integrated",
        rf_gpio: "GPIO4",
        logger_level: "INFO",
        credential_mode: "secrets",
        ap_open: false,
        api_secret_name: `${prefix}_api_key`,
        ota_auth_mode: "encryption",
        ota_secret_name: `${prefix}_ota_password`,
        ap_secret_name: `${prefix}_ap_password`,
        api_key_value: "",
        ota_password_value: "",
        ap_password_value: "",
      };
    } else if (type === "state_checker") {
      base.config = {
        friendly_name: label,
        device_slug: slugify(label),
        logger_level: "INFO",
        credential_mode: "secrets",
        ap_open: false,
        api_secret_name: `${prefix}_api_key`,
        ota_auth_mode: "encryption",
        ota_secret_name: `${prefix}_ota_password`,
        ap_secret_name: `${prefix}_ap_password`,
        api_key_value: "",
        ota_password_value: "",
        ap_password_value: "",
        display_enabled: true,
        display_preset: "ssd1306_i2c_128x64",
        display_address: "0x3C",
        i2c_frequency: "10kHz",
        i2c_timeout: "10ms",
        display_update_interval_ms: 1000,
        startup_message_ms: 10000,
        display_wake_ms_state: 60000,
        display_wake_ms_sensor: 30000,
        display_wake_ms_pairing_result: 5000,
        sensor_led_hold_ms: 10000,
        i2c_sda_gpio: "GPIO21",
        i2c_scl_gpio: "GPIO22",
        spi_clk_gpio: "",
        spi_mosi_gpio: "",
        spi_miso_gpio: "",
        display_cs_gpio: "",
        display_dc_gpio: "",
        display_reset_gpio: "",
        display_backlight_gpio: "",
        // Every slot needs a sensor, so start with one slot per sensor.
        led_count: Math.max(1, slotSensors.length),
        led_slots: STATE_CHECKER_LED_GPIOS.map((gpio, idx) => ({
          managed_sensor_id: slotSensors[idx]?.sensor_id || "", gpio,
        })),
        display_messages: { ...STATE_CHECKER_TEXT_DEFAULTS },
      };
    } else {
      base.config = {
        friendly_name: label,
        device_slug: slugify(label),
        logger_level: "INFO",
        credential_mode: "secrets",
        ap_open: false,
        api_secret_name: `${prefix}_api_key`,
        ota_auth_mode: "encryption",
        ota_secret_name: `${prefix}_ota_password`,
        ap_secret_name: `${prefix}_ap_password`,
        api_key_value: "",
        ota_password_value: "",
        ap_password_value: "",
        display_preset: "ssd1306_i2c_128x64",
        display_address: "0x3C",
        i2c_frequency: "10kHz",
        i2c_timeout: "10ms",
        display_update_interval_ms: 250,
        startup_message_ms: 10000,
        display_wake_ms_state: 15000,
        display_wake_ms_heartbeat: 0,
        display_wake_ms_input: 2500,
        display_wake_ms_command: 3000,
        display_wake_ms_sensor: 15000,
        display_wake_ms_triggered: 30000,
        display_wake_ms_pairing_result: 10000,
        led_test_enabled: true,
        led_test_ms: 1200,
        led_state_enabled: false,
        led_heartbeat_enabled: false,
        led_heartbeat_ms: 1000,
        led_sensor_enabled: true,
        led_sensor_ms: 3000,
        led_command_enabled: false,
        led_command_ms: 2000,
        led_triggered_enabled: true,
        led_pairing_enabled: true,
        led_pairing_result_enabled: true,
        speaker_enabled: false,
        speaker_gpio: "",
        speaker_voltage: "3.3v",
        speaker_tone_hz: 2200,
        speaker_level_pct: 55,
        speaker_beep_ms: 120,
        speaker_trigger_enabled: true,
        speaker_trigger_interval_ms: 900,
        speaker_sensor_enabled: false,
        speaker_sensor_interval_ms: 3000,
        speaker_state_enabled: false,
        speaker_state_interval_ms: 2500,
        speaker_arming_enabled: true,
        speaker_arming_interval_ms: 1000,
        i2c_sda_gpio: "GPIO21",
        i2c_scl_gpio: "GPIO22",
        spi_clk_gpio: "",
        spi_mosi_gpio: "",
        spi_miso_gpio: "",
        display_cs_gpio: "",
        display_dc_gpio: "",
        display_reset_gpio: "",
        display_backlight_gpio: "",
        keypad_enabled: true,
        keypad_size: "4x4",
        keypad_connector_order: "rows_first",
        keypad_row_gpios: ["GPIO13", "GPIO14", "GPIO27", "GPIO26"],
        keypad_col_gpios: ["GPIO25", "GPIO33", "GPIO32", "GPIO23"],
        pin_required_for_arm: "backend",
        pin_required_for_disarm: "backend",
        require_confirmation_for_pinless: true,
        clock_format: "auto",
        pin_min_length: 1,
        pin_max_length: 8,
        key_action_map: { A: "arm_home", B: "arm_away", C: "clear_input", D: "disarm", "#": "disarm", "*": "clear_input" },
        led_enabled: true,
        led_type: "rgb_common_cathode",
        led_enabled_channels: ["red", "green", "blue"],
        led_status_gpio: "GPIO16",
        single_led_count: 1,
        single_leds: [
          { gpio: "GPIO16", color: "red" },
          { gpio: "", color: "green" },
          { gpio: "", color: "blue" },
        ],
        led_red_gpio: "GPIO16",
        led_green_gpio: "GPIO17",
        led_blue_gpio: "GPIO18",
        action_buttons_enabled: false,
        action_buttons: [
          { id: "button_arm_home", label: "Arm Home", actions: { press: "arm_home", hold_3s: "noop", hold_5s: "noop", hold_10s: "noop" }, gpio: "", mode: "INPUT_PULLUP", inverted: true },
          { id: "button_arm_away", label: "Arm Away", actions: { press: "arm_away", hold_3s: "noop", hold_5s: "noop", hold_10s: "noop" }, gpio: "", mode: "INPUT_PULLUP", inverted: true },
          { id: "button_disarm", label: "Disarm", actions: { press: "disarm", hold_3s: "noop", hold_5s: "noop", hold_10s: "noop" }, gpio: "", mode: "INPUT_PULLUP", inverted: true },
        ],
        rc522_enabled: false,
        rc522_use_board_spi_defaults: true,
        rc522_cs_gpio: "GPIO27",
        rc522_reset_gpio: "",
        pn532_enabled: false,
        pn532_use_board_spi_defaults: true,
        pn532_cs_gpio: "GPIO27",
        fingerprint_enabled: false,
        fingerprint_uart_tx_gpio: "",
        fingerprint_uart_rx_gpio: "",
        fingerprint_sensing_gpio: "",
        fingerprint_baud_rate: 57600,
        fingerprint_diagnostics_enabled: false,
        fingerprint_module_security_method: "enhanced_github",
        fingerprint_module_protection_enabled: false,
        gpio_assignment_sources: {},
        allow_unverified_board_gpios: false,
        display_messages: { ...ALARM_PANEL_TEXT_DEFAULTS },
      };
      if (type === "credential_reader") {
        Object.assign(base.config, {
          display_enabled: false,
          keypad_enabled: false,
          action_buttons_enabled: false,
          speaker_enabled: false,
          led_enabled: false,
          rc522_enabled: true,
          credential_reader_role: true,
          fingerprint_diagnostics_enabled: true,
        });
      }
    }
    return base;
  }

  _openAdd() {
    this._dialog = { mode: "create" };
    this._form = this._defaultModule("relay");
    this._error = null;
    this._advancedOpen = false;
    this._durationUnit = "s";
    this._messageEditorOpen = false;
    this._messageSectionsOpen = this._defaultMessageSectionState();
  }

  _openEdit(module) {
    this._dialog = { mode: "update" };
    this._form = clone(module);
    this._error = null;
    this._advancedOpen = false;
    this._durationUnit = "s";
    this._messageEditorOpen = false;
    this._messageSectionsOpen = this._defaultMessageSectionState();
  }

  _closeDialog() {
    if (this._saving) return;
    this._dialog = null;
    this._form = null;
    this._saving = false;
  }

  _patchForm(patch) {
    this._form = { ...(this._form || {}), ...patch };
  }

  _patchBoard(patch) {
    const nextBoard = { ...((this._form && this._form.board) || {}), ...patch };
    const frameworks = this._boardFrameworks(nextBoard);
    // Coming back from a board that forced ESP-IDF, the usual framework returns.
    const wasForced = this._boardFrameworks((this._form && this._form.board) || {}).length < frameworks.length;
    if (wasForced && !patch.framework) nextBoard.framework = defaultFrameworkForType((this._form && this._form.type) || "relay");
    else if (!frameworks.includes(nextBoard.framework)) nextBoard.framework = "esp-idf";
    const currentConfig = { ...((this._form && this._form.config) || {}) };
    const readerUsesBoardDefaults =
      (currentConfig.rc522_enabled && currentConfig.rc522_use_board_spi_defaults !== false)
      || (currentConfig.pn532_enabled && currentConfig.pn532_use_board_spi_defaults !== false);
    if (readerUsesBoardDefaults) {
      const defaults = this._boardSpiDefaults(nextBoard);
      currentConfig.spi_clk_gpio = (defaults && defaults.clk_pin) || "";
      currentConfig.spi_mosi_gpio = (defaults && defaults.mosi_pin) || "";
      currentConfig.spi_miso_gpio = (defaults && defaults.miso_pin) || "";
    }
    this._form = {
      ...this._form,
      board: nextBoard,
      config: currentConfig,
    };
    if (["alarm_panel", "credential_reader"].includes(this._form.type)) this._requestGpioPlan(false);
  }

  _openEditRc522(module) {
    this._openEdit(module);
    this.updateComplete.then(() => {
      this.renderRoot?.querySelector("#rc522-spi-section")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  _patchConfig(patch) {
    this._form = {
      ...this._form,
      config: { ...((this._form && this._form.config) || {}), ...patch },
    };
  }

  _markGpioCustom(key) {
    const cfg = (this._form && this._form.config) || {};
    this._patchConfig({
      gpio_assignment_sources: { ...(cfg.gpio_assignment_sources || {}), [key]: "custom" },
    });
  }

  async _requestGpioPlan(reapply = false) {
    if (!this.hass || !this._form || !["alarm_panel", "credential_reader"].includes(this._form.type)) return;
    const requestId = ++this._gpioPlanRequestId;
    this._planningGpios = true;
    this._error = null;
    try {
      const result = await this.hass.callApi("POST", "home_alarm/esphome_builder/gpio_plan", {
        module: this._form,
        reapply,
      });
      if (requestId !== this._gpioPlanRequestId) return;
      this._form = result.module;
      this._gpioPlan = result.gpio_plan;
      const t = this.t || (key => key);
      this._status = result.gpio_plan && result.gpio_plan.ok
        ? t("esphome.gpioPlanner.applied")
        : t("esphome.gpioPlanner.insufficient");
    } catch (error) {
      if (requestId !== this._gpioPlanRequestId) return;
      this._error = formatLocalizedApiError(error, this.t, "errors.unexpected");
    } finally {
      if (requestId === this._gpioPlanRequestId) this._planningGpios = false;
    }
  }

  _scheduleGpioPlan() {
    if (!this._form || !["alarm_panel", "credential_reader"].includes(this._form.type)) return;
    this._gpioPlanRequestId += 1;
    clearTimeout(this._gpioPlanTimer);
    this._gpioPlanTimer = setTimeout(() => this._requestGpioPlan(false), 150);
  }

  _patchConfigAndPlan(patch) {
    this._patchConfig(patch);
    this._requestGpioPlan(false);
  }

  _boardSpiDefaults(board = ((this._form && this._form.board) || {})) {
    if (String((board && board.manual_board) || "").trim()) return null;
    const presetId = (board && board.preset) || "esp32dev";
    const preset = this._presets.find(item => item.id === presetId || item.board === presetId);
    const spi = preset && preset.recommended_buses && preset.recommended_buses.spi;
    if (!spi || !spi.clk_pin || !spi.mosi_pin || !spi.miso_pin) return null;
    return { clk_pin: spi.clk_pin, mosi_pin: spi.mosi_pin, miso_pin: spi.miso_pin };
  }

  _resolvedRc522Config(cfg, board = ((this._form && this._form.board) || {})) {
    if (!cfg || !cfg.rc522_enabled || cfg.rc522_use_board_spi_defaults === false) return { ...(cfg || {}) };
    const defaults = this._boardSpiDefaults(board);
    if (!defaults) return { ...cfg, spi_clk_gpio: "", spi_mosi_gpio: "", spi_miso_gpio: "" };
    return {
      ...cfg,
      spi_clk_gpio: defaults.clk_pin,
      spi_mosi_gpio: defaults.mosi_pin,
      spi_miso_gpio: defaults.miso_pin,
    };
  }

  _setRc522Enabled(enabled) {
    this._patchConfigAndPlan({
      rc522_enabled: enabled,
      ...(enabled ? { pn532_enabled: false } : {}),
    });
  }

  _setRc522BoardDefaults(enabled) {
    const patch = { rc522_use_board_spi_defaults: enabled };
    if (enabled) {
      const defaults = this._boardSpiDefaults();
      patch.spi_clk_gpio = (defaults && defaults.clk_pin) || "";
      patch.spi_mosi_gpio = (defaults && defaults.mosi_pin) || "";
      patch.spi_miso_gpio = (defaults && defaults.miso_pin) || "";
    }
    this._patchConfig(patch);
    this._requestGpioPlan(false);
  }

  _resolvedPn532Config(cfg, board = ((this._form && this._form.board) || {})) {
    if (!cfg || !cfg.pn532_enabled || cfg.pn532_use_board_spi_defaults === false) return { ...(cfg || {}) };
    const defaults = this._boardSpiDefaults(board);
    if (!defaults) return { ...cfg, spi_clk_gpio: "", spi_mosi_gpio: "", spi_miso_gpio: "" };
    return {
      ...cfg,
      spi_clk_gpio: defaults.clk_pin,
      spi_mosi_gpio: defaults.mosi_pin,
      spi_miso_gpio: defaults.miso_pin,
    };
  }

  _setPn532Enabled(enabled) {
    this._patchConfigAndPlan({
      pn532_enabled: enabled,
      ...(enabled ? { rc522_enabled: false } : {}),
    });
  }

  _setPn532BoardDefaults(enabled) {
    const patch = { pn532_use_board_spi_defaults: enabled };
    if (enabled) {
      const defaults = this._boardSpiDefaults();
      patch.spi_clk_gpio = (defaults && defaults.clk_pin) || "";
      patch.spi_mosi_gpio = (defaults && defaults.mosi_pin) || "";
      patch.spi_miso_gpio = (defaults && defaults.miso_pin) || "";
    }
    this._patchConfig(patch);
    this._requestGpioPlan(false);
  }

  _setType(type) {
    const currentId = (this._form && this._form.id) || "";
    const next = this._defaultModule(type, currentId);
    next.id = currentId;
    this._form = next;
    if (["alarm_panel", "credential_reader"].includes(type)) this._requestGpioPlan(false);
    this._advancedOpen = false;
    this._messageEditorOpen = false;
    this._messageSectionsOpen = this._defaultMessageSectionState();
  }

  _setLabel(label) {
    const oldLabel = (this._form && this._form.label) || "";
    const cfg = (this._form && this._form.config) || {};
    const oldPrefix = defaultSecretPrefix(oldLabel);
    const nextPrefix = defaultSecretPrefix(label);
    const patch = { label };
    this._patchForm(patch);
    if (["relay", "state_checker", "alarm_panel", "credential_reader"].includes((this._form && this._form.type))) {
      const autoFriendly = !cfg.friendly_name || cfg.friendly_name === oldLabel;
      const autoSlug = !cfg.device_slug || cfg.device_slug === slugify(oldLabel);
      const autoApiSecret = !cfg.api_secret_name || cfg.api_secret_name === `${oldPrefix}_api_key`;
      const autoOtaSecret = !cfg.ota_secret_name || cfg.ota_secret_name === `${oldPrefix}_ota_password`;
      const autoApSecret = !cfg.ap_secret_name || cfg.ap_secret_name === `${oldPrefix}_ap_password`;
      const configPatch = {};
      if (autoFriendly) configPatch.friendly_name = label;
      if (autoSlug) configPatch.device_slug = this._uniqueSlugForLabel(label, (this._form && this._form.id) || "");
      if (autoApiSecret) configPatch.api_secret_name = `${nextPrefix}_api_key`;
      if (autoOtaSecret) configPatch.ota_secret_name = `${nextPrefix}_ota_password`;
      if (autoApSecret) configPatch.ap_secret_name = `${nextPrefix}_ap_password`;
      if (Object.keys(configPatch).length) this._patchConfig(configPatch);
    }
  }

  _generateApiKey() {
    const key = generateApiEncryptionKey();
    this._patchConfig({ api_key_value: key });
    this._status = ui("apiEncryptionKeyGeneratedSave");
  }

  async _saveDialog() {
    if (!this._form || this._saving) return;
    this._saving = true;
    this._error = null;
    try {
      const action = this._dialog && this._dialog.mode === "update" ? "update" : "create";
      if (action === "create" && !String(this._form.id || "").trim()) {
        const minted = (globalThis.crypto?.randomUUID?.() || "").replace(/-/g, "").slice(0, 16)
          || `mod_${Date.now().toString(36)}`;
        this._form = { ...this._form, id: minted };
      }
      const body = { action, module: this._form };
      if (action === "update" || action === "create") body.id = this._form.id;
      this._data = await this.hass.callApi("POST", "home_alarm/esphome_builder/module", body);
      // _closeDialog() refuses to run mid-save, so release the guard first.
      this._saving = false;
      this._closeDialog();
      this._status = ui("moduleSaved");
    } catch (e) {
      this._error = formatLocalizedApiError(e, this.t, "errors.unexpected");
    } finally {
      this._saving = false;
    }
  }

  async _deleteModule(module) {
    if (!(await rubiseConfirm(this, (this.t || (k => k))("esphome.builder.deleteConfirm", { name: module.label }), { danger: true }))) return;
    this._error = null;
    try {
      this._data = await this.hass.callApi("POST", "home_alarm/esphome_builder/module", {
        action: "delete",
        id: module.id,
      });
      if (this._selectedId === module.id) {
        this._selectedId = null;
        this._yaml = "";
        this._secretsYaml = "";
        this._validation = null;
      }
      this._status = (this.t || (k => k))("esphome.builder.moduleDeleted");
    } catch (e) {
      this._error = formatLocalizedApiError(e, this.t, "errors.unexpected");
    }
  }

  async _duplicateModule(module) {
    this._error = null;
    try {
      this._data = await this.hass.callApi("POST", "home_alarm/esphome_builder/module", {
        action: "duplicate",
        id: module.id,
      });
      this._status = ui("moduleDuplicated");
    } catch (e) {
      this._error = formatLocalizedApiError(e, this.t, "errors.unexpected");
    }
  }

  async _validateModule(module) {
    this._selectedId = module.id;
    this._yaml = "";
    this._secretsYaml = "";
    this._error = null;
    try {
      const res = await this.hass.callApi("POST", "home_alarm/esphome_builder/validate", {
        id: module.id,
        for_generation: true,
      });
      this._validation = res.validation;
      this._fingerprintStages = Array.isArray(res.fingerprint_stages) ? res.fingerprint_stages : null;
      this._fingerprintStageOneAcknowledged = false;
      await this._load();
      this._status = res.validation && res.validation.ok ? ui("definitionValidationPassed") : ui("definitionValidationFoundIssues");
    } catch (e) {
      this._error = formatLocalizedApiError(e, this.t, "errors.unexpected");
    }
  }

  async _generateModule(module) {
    this._selectedId = module.id;
    this._error = null;
    this._status = "";
    try {
      const res = await this.hass.callApi("POST", "home_alarm/esphome_builder/generate", { id: module.id });
      this._yaml = res.yaml || "";
      this._secretsYaml = res.secrets_yaml || "";
      this._validation = res.validation;
      await this._load();
      this._status = res.validation && res.validation.ok ? ui("yamlGenerated") : ui("generationBlockedValidation");
    } catch (e) {
      this._error = formatLocalizedApiError(e, this.t, "errors.unexpected");
    }
  }

  async _copyText(text, target) {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      this._copiedTarget = target;
      this._status =
        target === "secrets" ? "secrets.yaml copied." :
        target === "api-key" ? ui("apiEncryptionKeyCopied") :
        ui("yamlCopied");
      clearTimeout(this._copyTimer);
      this._copyTimer = setTimeout(() => {
        this._copiedTarget = "";
      }, 2000);
    } catch (_) {
      this._status = ui("copyFailedSelectTextCopy");
    }
  }

  _downloadText(text, filename) {
    if (!text) return;
    const modules = (this._data && this._data.modules) || [];
    const module = modules.find(m => m.id === this._selectedId);
    const moduleConfig = (module && module.config) || {};
    const slug = moduleConfig.device_slug || slugify((module && module.label) || "home-alarm-device");
    const blob = new Blob([text], { type: "text/yaml" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = filename || `${slug}.yaml`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  _gpioNumber(value) {
    const match = String(value || "").match(/(\d+)/);
    if (!match) return null;
    const pin = Number(match[1]);
    return pin >= 1 && pin <= 50 ? pin : null;
  }

  _actionLabel(action) {
    if (action === "wake_status") return ui("wakeDisplayShowState");
    return String(action || "noop").replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  }

  _defaultMessageSectionState() {
    return DISPLAY_MESSAGE_SECTIONS.reduce((state, section) => {
      state[section.key] = false;
      return state;
    }, {});
  }

  _setMessageSectionOpen(key, open) {
    this._messageSectionsOpen = {
      ...(this._messageSectionsOpen || this._defaultMessageSectionState()),
      [key]: Boolean(open),
    };
  }

  // The numbers to offer for a pin. The original ESP32 keeps its full list; other
  // chips offer the pins their board has.
  _boardGpioNumbers(last = 39) {
    const board = (this._form && this._form.board) || {};
    if (chipOf(board) === "ESP32") return Array.from({ length: last }, (_, i) => i + 1);
    const preset = this._presets.find(item => item.id === (String(board.manual_board || "").trim().toLowerCase() || board.preset));
    if (preset) return preset.gpio_capabilities.exposed;
    return Array.from({ length: 55 }, (_, i) => i);
  }

  _recommendedGpiosFor(currentKey) {
    const type = (this._form && this._form.type) || "relay";
    // The fixed recommendations below are pins of the original ESP32.
    if (chipOf((this._form && this._form.board) || {}) !== "ESP32") return [];
    const recommendations = GPIO_RECOMMENDATIONS[type] || {};
    return recommendations[currentKey] || [];
  }

  _gpioOptionSuffix(pin, currentKey) {
    const recommendation = this._recommendedGpiosFor(currentKey).find(item => item.pin === pin);
    return recommendation ? ` - ${recommendation.label}` : "";
  }

  _durationValue(ms, fallback = 0) {
    const safe = Number.isFinite(Number(ms)) ? Number(ms) : fallback;
    if (this._durationUnit === "ms") return String(Math.round(safe));
    const seconds = safe / 1000;
    if (Number.isInteger(seconds)) return String(seconds);
    return String(Number(seconds.toFixed(safe < 1000 ? 2 : 1)));
  }

  _durationInputToMs(value, fallback = 0) {
    const parsed = Number.parseFloat(value);
    if (!Number.isFinite(parsed)) return fallback;
    return this._durationUnit === "ms" ? Math.round(parsed) : Math.round(parsed * 1000);
  }

  _formatPinList(values = [], count = 0) {
    return (values || [])
      .slice(0, count || values.length)
      .map(v => String(v || "").trim() || "unset")
      .join(", ");
  }

  _renderChoiceToggle(value, options, onSelect) {
    return html`
      <div class="choice-toggle">
        ${options.map(option => html`
          <button
            type="button"
            class="choice-chip ${value === option.value ? "active" : ""}"
            @click=${() => onSelect(option.value)}
          >
            ${option.label}
          </button>
        `)}
      </div>
    `;
  }

  _renderFingerprintSecurityMethods(cfg) {
    const t = this.t || (key => key);
    const legacy = cfg.fingerprint_module_protection_enabled === true;
    const selected = cfg.fingerprint_module_security_method ||
      (legacy ? "enhanced_github" : "unprotected_native");
    const methods = [
      {
        value: "enhanced_github",
        title: t("esphome.fingerprintSecurity.methods.github.title"),
        recommended: true,
        meta: ["oneFlash", "firstCompileInternet", "noManualFiles", "enhanced"].map(key => t(`esphome.fingerprintSecurity.meta.${key}`)),
        body: t("esphome.fingerprintSecurity.methods.github.body"),
        risk: t("esphome.fingerprintSecurity.methods.github.risk"),
      },
      {
        value: "native_two_flash",
        title: t("esphome.fingerprintSecurity.methods.native.title"),
        meta: ["twoFlashes", "stockEsphome", "noManualFiles", "passwordBinding"].map(key => t(`esphome.fingerprintSecurity.meta.${key}`)),
        body: t("esphome.fingerprintSecurity.methods.native.body"),
        risk: t("esphome.fingerprintSecurity.methods.native.risk"),
      },
      {
        value: "enhanced_local_copy",
        title: t("esphome.fingerprintSecurity.methods.local.title"),
        meta: ["oneFlash", "offlineCompile", "manualCopy", "enhanced"].map(key => t(`esphome.fingerprintSecurity.meta.${key}`)),
        body: t("esphome.fingerprintSecurity.methods.local.body"),
        risk: t("esphome.fingerprintSecurity.methods.local.risk"),
      },
      {
        value: "unprotected_native",
        title: t("esphome.fingerprintSecurity.methods.unprotected.title"),
        meta: ["oneFlash", "stockEsphome", "noManualFiles", "noModuleIdentity"].map(key => t(`esphome.fingerprintSecurity.meta.${key}`)),
        body: t("esphome.fingerprintSecurity.methods.unprotected.body"),
        risk: t("esphome.fingerprintSecurity.methods.unprotected.risk"),
      },
    ];
    return html`
      <div class="field-wide">
        <div class="field-label">${t("esphome.fingerprintSecurity.title")}</div>
        <div class="security-method-grid">
          ${methods.map(method => html`
            <button
              type="button"
              class="security-method-card ${selected === method.value ? "selected" : ""}"
              aria-pressed=${selected === method.value ? "true" : "false"}
              @click=${() => this._patchConfig({
                fingerprint_module_security_method: method.value,
                fingerprint_module_protection_enabled:
                  method.value === "enhanced_github" || method.value === "enhanced_local_copy",
              })}
            >
              <div class="security-method-title">
                <span>${method.title}</span>
                ${method.recommended ? html`<span class="badge ok">${t("esphome.fingerprintSecurity.default")}</span>` : ""}
              </div>
              <div class="security-method-meta">
                ${method.meta.map(item => html`<span>${item}</span>`)}
              </div>
              <div class="field-help">${method.body}</div>
              <div class="field-help"><strong>${t("esphome.fingerprintSecurity.consider")}</strong> ${method.risk}</div>
            </button>
          `)}
        </div>
        ${selected === "enhanced_local_copy" ? html`
          <ha-alert alert-type="info">
            ${t("esphome.fingerprintSecurity.localIntro")}
            <code>/config/custom_components/home_alarm/esphome_components/fingerprint_grow</code>
            ${t("esphome.fingerprintSecurity.localTo")} <code>/config/esphome/components/fingerprint_grow</code>. ${t("esphome.fingerprintSecurity.localFiles")}
            <code>__init__.py</code>, <code>binary_sensor.py</code>, <code>sensor.py</code>,
            <code>fingerprint_grow.cpp</code>, and <code>fingerprint_grow.h</code>.
          </ha-alert>
        ` : ""}
        ${selected === "native_two_flash" ? html`
          <ha-alert alert-type="warning">
            ${t("esphome.fingerprintSecurity.nativeWarning")}
          </ha-alert>
        ` : ""}
      </div>
    `;
  }

  _renderDurationField(label, key, fallback, maxMs, help = "") {
    const formConfig = (this._form && this._form.config) || {};
    const currentMs = Number(formConfig[key]);
    const safeMs = Number.isFinite(currentMs) ? currentMs : fallback;
    const value = this._durationValue(safeMs, fallback);
    const max = this._durationUnit === "ms" ? maxMs : maxMs / 1000;
    let step = "100";
    if (this._durationUnit === "ms") {
      step = key === "display_update_interval_ms" ? "50" : "100";
    } else {
      step = key === "display_update_interval_ms" ? "0.05" : "0.1";
    }
    const unitLabel = this._durationUnit === "ms" ? "ms" : "s";
    return html`
      <div>
        <div class="field-label">${label} (${unitLabel})</div>
        <rubise-textfield
          type="number"
          min="0"
          max=${String(max)}
          step=${step}
          .value=${value}
          @input=${e => this._patchConfig({ [key]: this._durationInputToMs(e.target.value, fallback) })}
        ></rubise-textfield>
        ${help ? html`<div class="field-help">${help}</div>` : ""}
      </div>
    `;
  }

  _renderNumberField(label, key, fallback, min, max, help = "", { step = "1", suffix = "" } = {}) {
    const formConfig = (this._form && this._form.config) || {};
    const raw = Number(formConfig[key]);
    const safe = Number.isFinite(raw) ? raw : fallback;
    return html`
      <div>
        <div class="field-label">${label}${suffix ? ` (${suffix})` : ""}</div>
        <rubise-textfield
          type="number"
          min=${String(min)}
          max=${String(max)}
          step=${step}
          .value=${String(safe)}
          @input=${e => this._patchConfig({ [key]: Number(e.target.value) })}
        ></rubise-textfield>
        ${help ? html`<div class="field-help">${help}</div>` : ""}
      </div>
    `;
  }

  _renderDisplayMessageField(cfg, key, label, help = "") {
    const messages = this._alarmPanelDisplayMessages(cfg);
    return html`
      <div>
        <div class="field-label">${label}</div>
        <rubise-textfield
          .value=${messages[key] || ""}
          @input=${e => this._updateDisplayMessage(key, e.target.value)}
        ></rubise-textfield>
        ${help ? html`<div class="field-help">${help}</div>` : ""}
      </div>
    `;
  }

  _renderDisplayMessageSection(cfg, section) {
    const isOpen = Boolean(this._messageSectionsOpen && this._messageSectionsOpen[section.key]);
    return html`
      <div class="nested-wrap">
        <div class="nested-header">
          <div>
            <strong>${uiOr(`messages.${section.key}.title`, section.title)}</strong>
            <div class="field-help">${uiOr(`messages.${section.key}.description`, section.description)}</div>
          </div>
          <ha-switch
            .checked=${isOpen}
            @change=${e => this._setMessageSectionOpen(section.key, e.target.checked)}
          ></ha-switch>
        </div>
        ${isOpen ? html`
          <div class="nested-body">
            <div class="message-grid">
              ${section.fields.map(field => this._renderDisplayMessageField(cfg, field.key, uiOr(`messages.${section.key}.fields.${field.key}.label`, field.label), uiOr(`messages.${section.key}.fields.${field.key}.help`, field.help)))}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  _renderDisplayMessageEditor(cfg) {
    return html`
      <div class="nested-wrap field-wide">
        <div class="nested-header">
          <div>
            <strong>${ui("screenText")}</strong>
            <div class="field-help">${ui("openSectionTuneTextPrinted")}</div>
          </div>
          <ha-switch
            .checked=${this._messageEditorOpen}
            @change=${e => { this._messageEditorOpen = e.target.checked; }}
          ></ha-switch>
        </div>
        ${this._messageEditorOpen ? html`
          <div class="nested-body">
            <div class="field-help">${ui("theseLabelsFeedStraightGenerated")}</div>
            ${DISPLAY_MESSAGE_SECTIONS.map(section => this._renderDisplayMessageSection(cfg, section))}
          </div>
        ` : ""}
      </div>
    `;
  }

  _renderStateCheckerDisplayMessageField(cfg, key, label, help = "") {
    const messages = this._stateCheckerDisplayMessages(cfg);
    return html`
      <div>
        <div class="field-label">${label}</div>
        <rubise-textfield
          .value=${messages[key] || ""}
          @input=${e => this._updateStateCheckerDisplayMessage(key, e.target.value)}
        ></rubise-textfield>
        ${help ? html`<div class="field-help">${help}</div>` : ""}
      </div>
    `;
  }

  _renderStateCheckerDisplayMessageSection(cfg, section) {
    const isOpen = Boolean(this._messageSectionsOpen && this._messageSectionsOpen[section.key]);
    return html`
      <div class="nested-wrap">
        <div class="nested-header">
          <div>
            <strong>${uiOr(`messages.${section.key}.title`, section.title)}</strong>
            <div class="field-help">${uiOr(`messages.${section.key}.description`, section.description)}</div>
          </div>
          <ha-switch
            .checked=${isOpen}
            @change=${e => this._setMessageSectionOpen(section.key, e.target.checked)}
          ></ha-switch>
        </div>
        ${isOpen ? html`
          <div class="nested-body">
            <div class="message-grid">
              ${section.fields.map(field => this._renderStateCheckerDisplayMessageField(cfg, field.key, uiOr(`messages.${section.key}.fields.${field.key}.label`, field.label), uiOr(`messages.${section.key}.fields.${field.key}.help`, field.help)))}
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  _renderStateCheckerDisplayMessageEditor(cfg) {
    return html`
      <div class="nested-wrap field-wide">
        <div class="nested-header">
          <div>
            <strong>${ui("screenText")}</strong>
            <div class="field-help">${ui("openSectionTuneDisplayWording")}</div>
          </div>
          <ha-switch
            .checked=${this._messageEditorOpen}
            @change=${e => { this._messageEditorOpen = e.target.checked; }}
          ></ha-switch>
        </div>
        ${this._messageEditorOpen ? html`
          <div class="nested-body">
            <div class="field-help">${ui("theseLabelsFeedStraightGenerated2")}</div>
            ${STATE_CHECKER_MESSAGE_SECTIONS.map(section => this._renderStateCheckerDisplayMessageSection(cfg, section))}
          </div>
        ` : ""}
      </div>
    `;
  }

  _keypadConnectorOrder(cfg = ((this._form && this._form.config) || {})) {
    return cfg.keypad_connector_order === "columns_first" ? "columns_first" : "rows_first";
  }

  _setKeypadConnectorOrder(order) {
    const cfg = (this._form && this._form.config) || {};
    const current = this._keypadConnectorOrder(cfg);
    if (order === current) return;
    const nextRows = [...(cfg.keypad_col_gpios || [])];
    const nextCols = [...(cfg.keypad_row_gpios || [])];
    this._patchConfig({
      keypad_connector_order: order,
      keypad_row_gpios: nextRows,
      keypad_col_gpios: nextCols,
    });
    const connectorLabel = order === "columns_first" ? ui("columnsFirst") : ui("rowsFirst");
    this._status = ui("keypadConnectorStatus", { order: connectorLabel, rows: this._formatPinList(nextRows), columns: this._formatPinList(nextCols) });
  }

  _singleLedEntries(cfg = ((this._form && this._form.config) || {})) {
    const raw = Array.isArray(cfg.single_leds) ? cfg.single_leds : [];
    const defaults = [
      { gpio: cfg.led_status_gpio || "GPIO16", color: "red" },
      { gpio: "", color: "green" },
      { gpio: "", color: "blue" },
    ];
    return Array.from({ length: 3 }, (_, idx) => ({
      gpio: (raw[idx] && raw[idx].gpio) || defaults[idx].gpio || "",
      color: (raw[idx] && raw[idx].color) || defaults[idx].color || "",
    }));
  }

  _alarmPanelDisplayMessages(cfg = ((this._form && this._form.config) || {})) {
    const raw = cfg.display_messages && typeof cfg.display_messages === "object" ? cfg.display_messages : {};
    return { ...ALARM_PANEL_TEXT_DEFAULTS, ...raw };
  }

  _stateCheckerDisplayPreset(cfg = ((this._form && this._form.config) || {})) {
    return (this._stateCheckerMeta.display_presets || []).find(p => p.id === cfg.display_preset)
      || (this._stateCheckerMeta.display_presets || [])[0]
      || FALLBACK_STATE_CHECKER.display_presets[0];
  }

  _stateCheckerDisplayMessages(cfg = ((this._form && this._form.config) || {})) {
    const raw = cfg.display_messages && typeof cfg.display_messages === "object" ? cfg.display_messages : {};
    return { ...STATE_CHECKER_TEXT_DEFAULTS, ...raw };
  }

  _stateCheckerActiveSlots(cfg = ((this._form && this._form.config) || {})) {
    const raw = Array.isArray(cfg.led_slots) ? cfg.led_slots : [];
    const count = Math.max(1, Math.min(14, Number(cfg.led_count) || 14));
    const defaults = STATE_CHECKER_LED_GPIOS;
    return Array.from({ length: count }, (_unused, idx) => ({
      managed_sensor_id: (raw[idx] && raw[idx].managed_sensor_id) || "",
      gpio: (raw[idx] && raw[idx].gpio) || defaults[idx] || "",
    }));
  }

  _updateStateCheckerSlot(index, patch) {
    const formConfig = (this._form && this._form.config) || {};
    const slots = this._stateCheckerActiveSlots({ ...formConfig, led_count: 14 });
    slots[index] = { ...(slots[index] || { managed_sensor_id: "", gpio: "" }), ...patch };
    this._patchConfig({ led_slots: slots });
  }

  _applyRecommendedStateCheckerGpios() {
    const formConfig = (this._form && this._form.config) || {};
    const currentSlots = this._stateCheckerActiveSlots({ ...formConfig, led_count: 14 });
    const defaults = STATE_CHECKER_LED_GPIOS;
    const nextSlots = defaults.map((gpio, idx) => ({
      managed_sensor_id: (currentSlots[idx] && currentSlots[idx].managed_sensor_id) || "",
      gpio,
    }));
    this._patchConfig({
      i2c_sda_gpio: "GPIO21",
      i2c_scl_gpio: "GPIO22",
      led_slots: nextSlots,
    });
  }

  _clearStateCheckerGpios() {
    const formConfig = (this._form && this._form.config) || {};
    const slots = this._stateCheckerActiveSlots({ ...formConfig, led_count: 14 }).map(slot => ({
      managed_sensor_id: slot.managed_sensor_id || "",
      gpio: "",
    }));
    this._patchConfig({
      i2c_sda_gpio: "",
      i2c_scl_gpio: "",
      spi_clk_gpio: "",
      spi_mosi_gpio: "",
      spi_miso_gpio: "",
      display_cs_gpio: "",
      display_dc_gpio: "",
      display_reset_gpio: "",
      display_backlight_gpio: "",
      led_slots: slots,
    });
  }

  _updateStateCheckerDisplayMessage(key, value) {
    const cfg = (this._form && this._form.config) || {};
    const messages = this._stateCheckerDisplayMessages(cfg);
    this._patchConfig({
      display_messages: {
        ...messages,
        [key]: value,
      },
    });
  }

  _updateDisplayMessage(key, value) {
    const cfg = (this._form && this._form.config) || {};
    const messages = this._alarmPanelDisplayMessages(cfg);
    this._patchConfig({
      display_messages: {
        ...messages,
        [key]: value,
      },
    });
  }

  _setSingleLedCount(count) {
    const safeCount = Math.max(1, Math.min(3, Number(count) || 1));
    this._patchConfigAndPlan({
      single_led_count: safeCount,
      single_leds: this._singleLedEntries(),
    });
  }

  _updateSingleLed(index, patch) {
    const leds = this._singleLedEntries();
    leds[index] = { ...leds[index], ...patch };
    this._patchConfig({ single_leds: leds });
  }

  _alarmPanelDisplayPreset(cfg = ((this._form && this._form.config) || {})) {
    return (this._alarmPanelMeta.display_presets || []).find(p => p.id === cfg.display_preset)
      || (this._alarmPanelMeta.display_presets || [])[0]
      || FALLBACK_ALARM_PANEL.display_presets[0];
  }

  _selectValue(value, fallback = "") {
    if (value === undefined || value === null || value === "") return String(fallback == null ? "" : fallback);
    return String(value);
  }

  _selectOption(currentValue, optionValue, label, { disabled = false } = {}) {
    const current = this._selectValue(currentValue);
    const option = this._selectValue(optionValue);
    return html`<option value=${option} ?selected=${current === option} ?disabled=${disabled}>${label}</option>`;
  }

  _syncNativeSelects() {
    const root = this.renderRoot;
    if (!root) return;
    root.querySelectorAll("select.ha-select[data-current]").forEach(select => {
      const attr = select.getAttribute("data-current");
      const target = attr == null ? "" : attr;
      if (select.value !== target && Array.from(select.options).some(option => option.value === target)) {
        select.value = target;
      }
    });
  }

  _renderGpioSelect(label, value, currentKey, onChange, help = "", { optional = false, disabled = false } = {}) {
    const current = value ? String(value).toUpperCase() : "";
    const cfg = (this._form && this._form.config) || {};
    const t = this.t || (key => key);
    const source = (cfg.gpio_assignment_sources || {})[currentKey] || (current ? "custom" : "automatic");
    const plannedAssignment = this._gpioPlan && (this._gpioPlan.assignments || []).find(item => item.key === currentKey);
    const assignmentText = plannedAssignment && plannedAssignment.share_group
      ? t("esphome.gpioPlanner.shared", { source: source === "automatic" ? t("esphome.gpioPlanner.auto") : t("esphome.gpioPlanner.custom"), bus: plannedAssignment.share_group.toUpperCase() })
      : `${source === "automatic" ? t("esphome.gpioPlanner.auto") : t("esphome.gpioPlanner.custom")}.`;
    const recommended = this._recommendedGpiosFor(currentKey);
    const recommendationText = recommended.length
      ? `Recommended: ${recommended.map(item => `GPIO${item.pin}`).join(", ")}.`
      : "";
    if ((((this._form && this._form.config) || {}).allow_unverified_board_gpios) === true) {
      return html`
        <div>
          <div class="field-label">${label}</div>
          <rubise-textfield
            .value=${current}
            .disabled=${disabled}
            placeholder=${optional ? ui("notUsed") : ui("gpioNumber")}
            @input=${e => {
              this._markGpioCustom(currentKey);
              onChange(String(e.target.value || "").trim().toUpperCase());
              this._scheduleGpioPlan();
            }}
          ></rubise-textfield>
          <div class="field-help">${[assignmentText, recommendationText, help].filter(Boolean).join(" ")}</div>
        </div>
      `;
    }
    return html`
      <div>
        <div class="field-label">${label}</div>
        <select class="ha-select" .value=${current} data-current=${current} ?disabled=${disabled} @change=${e => {
          this._markGpioCustom(currentKey);
          onChange(e.target.value || "");
          this._scheduleGpioPlan();
        }}>
          ${this._selectOption(current, "", optional ? ui("notUsed") : ui("selectGpio"))}
          ${this._gpioChoices(current, 39).map(pin => html`
            ${this._selectOption(current, `GPIO${pin}`, `GPIO${pin}${this._gpioOptionSuffix(pin, currentKey)}`)}
          `)}
        </select>
        <div class="field-help">${[assignmentText, recommendationText, help].filter(Boolean).join(" ")}</div>
      </div>
    `;
  }

  // Keeps a pin the board lacks in the list, so the form shows what is stored.
  _gpioChoices(current, last) {
    const numbers = this._boardGpioNumbers(last);
    const own = /^GPIO(\d{1,2})$/.exec(current || "");
    return own && !numbers.includes(Number(own[1])) ? [Number(own[1]), ...numbers] : numbers;
  }

  _applyRecommendedAlarmPanelGpios() {
    this._requestGpioPlan(true);
  }

  _updateArrayConfig(key, index, value) {
    const formConfig = (this._form && this._form.config) || {};
    const arr = [...(formConfig[key] || [])];
    arr[index] = value;
    this._patchConfig({ [key]: arr });
  }

  _updateActionButton(index, patch) {
    const formConfig = (this._form && this._form.config) || {};
    const buttons = [...(formConfig.action_buttons || [])];
    buttons[index] = { ...(buttons[index] || {}), ...patch };
    this._patchConfig({ action_buttons: buttons });
  }

  _addActionButton() {
    const cfg = (this._form && this._form.config) || {};
    const buttons = [...(cfg.action_buttons || [])];
    if (buttons.length >= 8) return;
    const id = `button_${Date.now().toString(36)}_${buttons.length + 1}`;
    buttons.push({
      id,
      label: `Button ${buttons.length + 1}`,
      gpio: "",
      mode: "INPUT_PULLUP",
      inverted: true,
      actions: { press: "noop", hold_3s: "noop", hold_5s: "noop", hold_10s: "noop" },
    });
    this._patchConfig({
      action_buttons: buttons,
      gpio_assignment_sources: { ...(cfg.gpio_assignment_sources || {}), [`action_button_${id}`]: "automatic" },
    });
    this._requestGpioPlan(false);
  }

  _removeActionButton(index) {
    const cfg = (this._form && this._form.config) || {};
    const buttons = [...(cfg.action_buttons || [])];
    const [removed] = buttons.splice(index, 1);
    const sources = { ...(cfg.gpio_assignment_sources || {}) };
    if (removed) delete sources[`action_button_${removed.id}`];
    this._patchConfig({ action_buttons: buttons, gpio_assignment_sources: sources });
    this._requestGpioPlan(false);
  }

  _moveActionButton(index, direction) {
    const cfg = (this._form && this._form.config) || {};
    const buttons = [...(cfg.action_buttons || [])];
    const target = index + direction;
    if (target < 0 || target >= buttons.length) return;
    [buttons[index], buttons[target]] = [buttons[target], buttons[index]];
    this._patchConfig({ action_buttons: buttons });
  }

  _toggleLedChannel(channel, checked) {
    const formConfig = (this._form && this._form.config) || {};
    const current = [...(formConfig.led_enabled_channels || ["red", "green", "blue"])];
    const next = checked
      ? [...new Set([...current, channel])]
      : current.filter(value => value !== channel);
    this._patchConfig({ led_enabled_channels: next });
    this._requestGpioPlan(false);
  }

  _clearAlarmPanelGpios() {
    const formConfig = (this._form && this._form.config) || {};
    const buttons = (formConfig.action_buttons || []).map(button => ({ ...button, gpio: "" }));
    this._patchConfig({
      i2c_sda_gpio: "",
      i2c_scl_gpio: "",
      spi_clk_gpio: "",
      spi_mosi_gpio: "",
      spi_miso_gpio: "",
      rc522_use_board_spi_defaults: false,
      display_cs_gpio: "",
      display_dc_gpio: "",
      display_reset_gpio: "",
      display_backlight_gpio: "",
      keypad_row_gpios: ["", "", "", ""],
      keypad_col_gpios: ["", "", "", ""],
      led_status_gpio: "",
      single_leds: [
        { gpio: "", color: "red" },
        { gpio: "", color: "green" },
        { gpio: "", color: "blue" },
      ],
      led_red_gpio: "",
      led_green_gpio: "",
      led_blue_gpio: "",
      speaker_gpio: "",
      rc522_cs_gpio: "",
      rc522_reset_gpio: "",
      fingerprint_uart_tx_gpio: "",
      fingerprint_uart_rx_gpio: "",
      fingerprint_sensing_gpio: "",
      action_buttons: buttons,
    });
  }

  _renderTypeFields() {
    const type = (this._form && this._form.type) || "relay";
    const cfg = (this._form && this._form.config) || {};
    if (type === "relay") {
      const credentialMode = cfg.credential_mode || "secrets";
      const rfBridgeTarget = "integrated";
      const gpioNumber = this._gpioNumber(cfg.rf_gpio);
      const apOpen = cfg.ap_open === true;
      const relayProfile = (this._relayMeta && this._relayMeta.service_profile) || FALLBACK_RELAY_META.service_profile;
      const relayIncoming = (relayProfile.incoming || []).join(", ");
      const relayOutgoing = (relayProfile.outgoing || []).join(", ");
      const relayServicePrefix = defaultSecretPrefix(cfg.device_slug || "alarm-relay");
      const relayBurstAction = `home_alarm.${relayServicePrefix}_rf_sensor_event`;
      let relayApHelp = ui("writtenDirectlyMainYamlMust");
      if (apOpen) {
        relayApHelp = ui("disabledBecauseSetupApOpen");
      } else if (credentialMode === "secrets") {
        relayApHelp = ui("usedGenerateOptionalSecretsYaml");
      }
      return html`
        <div class="field-grid">
          <div>
            <div class="field-label">${ui("friendlyDeviceName")}</div>
            <rubise-textfield
              .value=${cfg.friendly_name || ""}
              @input=${e => this._patchConfig({ friendly_name: e.target.value })}
            ></rubise-textfield>
            <div class="field-help">${ui("displayedHomeAssistantUsedFallback")}</div>
          </div>
          <div>
            <div class="field-label">${ui("deviceSlug")}</div>
            <rubise-textfield
              .value=${cfg.device_slug || ""}
              @input=${e => this._patchConfig({ device_slug: e.target.value })}
            ></rubise-textfield>
            <div class="field-help">${ui("esphomeNodeNameLowercaseLetters")}</div>
          </div>
          <div>
            <div class="field-label">${ui("rfReceiverGpio")}</div>
            <select class="ha-select" .value=${`GPIO${gpioNumber == null ? 4 : gpioNumber}`} data-current=${this._selectValue(`GPIO${gpioNumber == null ? 4 : gpioNumber}`)} @change=${e => this._patchConfig({ rf_gpio: e.target.value || "GPIO4" })}>
              ${this._gpioChoices(cfg.rf_gpio || "GPIO4", 50).map(pin => this._selectOption(`GPIO${gpioNumber == null ? 4 : gpioNumber}`, `GPIO${pin}`, `GPIO${pin}${this._gpioOptionSuffix(pin, "rf_gpio")}`))}
            </select>
            <div class="field-help">${ui("gpio4RecommendedDefaultCommonEsp32")}</div>
          </div>
          <div>
            <div class="field-label">${ui("rfBurstTarget")}</div>
            <select class="ha-select" .value=${rfBridgeTarget} data-current=${this._selectValue(rfBridgeTarget)} disabled>
              ${this._selectOption(rfBridgeTarget, "integrated", ui("integratedHomeAlarmRfBridge"))}
            </select>
            <div class="field-help">${ui("relayV3SendsRawRf")}</div>
          </div>
          <div>
            <div class="field-label">${ui("loggerLevel")}</div>
            <select class="ha-select" .value=${cfg.logger_level || "INFO"} data-current=${this._selectValue(cfg.logger_level, "INFO")} @input=${e => this._patchConfig({ logger_level: e.currentTarget.value })} @change=${e => this._patchConfig({ logger_level: e.currentTarget.value })}>
              ${this._loggerLevels.map(level => this._selectOption(cfg.logger_level || "INFO", level, level))}
            </select>
            <div class="field-help">${ui("allListedLevelsEmittedExactly")}</div>
          </div>
          <div class="field-wide">
            <div class="field-label">${ui("credentialOutput")}</div>
            <select class="ha-select" .value=${credentialMode} data-current=${this._selectValue(credentialMode)} @change=${e => this._patchConfig({ credential_mode: e.target.value })}>
              ${this._selectOption(credentialMode, "secrets", ui("esphomeSecretsYamlReferences"))}
              ${this._selectOption(credentialMode, "inline", ui("writePlainValuesYaml"))}
            </select>
            <div class="field-help">
              ${ui("secretsModeExplainer")}
            </div>
          </div>
          <div>
            <div class="field-label">${ui("apiSecretName")}</div>
            <rubise-textfield
              .disabled=${credentialMode !== "secrets"}
              .value=${cfg.api_secret_name || ""}
              @input=${e => this._patchConfig({ api_secret_name: e.target.value })}
            ></rubise-textfield>
            <div class="field-help">${ui("secretsYamlKeyUsedEsphome")}</div>
          </div>
          ${this._renderOtaAuthField(cfg)}
          ${this._otaUsesPassword(cfg) ? html`
          <div>
            <div class="field-label">${ui("otaSecretName")}</div>
            <rubise-textfield
              .disabled=${credentialMode !== "secrets"}
              .value=${cfg.ota_secret_name || ""}
              @input=${e => this._patchConfig({ ota_secret_name: e.target.value })}
            ></rubise-textfield>
            <div class="field-help">${ui("secretsYamlKeyUsedLegacy")}</div>
          </div>
          ` : ""}
          <div>
            <div class="field-label">${ui("setupApSecretName")}</div>
            <rubise-textfield
              .disabled=${credentialMode !== "secrets" || apOpen}
              .value=${cfg.ap_secret_name || ""}
              @input=${e => this._patchConfig({ ap_secret_name: e.target.value })}
            ></rubise-textfield>
            <div class="field-help">${ui("secretsYamlKeyFallbackProvisioning")}</div>
          </div>
          <div class="field-wide">
            <div class="field-label">${ui("setupApSecurity")}</div>
            <div class="summary">
              <div class="field-row">
                <div>
                  <strong>${ui("openSetupApWithoutPassword")}</strong>
                  <div class="field-help">${ui("allowedControlledBenchSetupBut")}</div>
                </div>
                <ha-switch
                  .checked=${apOpen}
                  @change=${e => this._patchConfig({ ap_open: e.target.checked })}
                ></ha-switch>
              </div>
            </div>
          </div>
          <div>
            <div class="field-label">${ui("apiEncryptionKeyValue")}</div>
            <div class="value-action-row">
              <rubise-textfield
                .value=${cfg.api_key_value || ""}
                @input=${e => this._patchConfig({ api_key_value: e.target.value })}
              ></rubise-textfield>
              <rubise-button outlined @click=${this._generateApiKey}>${(this.t || (key => key))("esphome.builder.generate")}</rubise-button>
              <rubise-button outlined .disabled=${!cfg.api_key_value} @click=${() => this._copyText(cfg.api_key_value, "api-key")}>
                ${this._copiedTarget === "api-key" ? ui("copied") : ui("copy")}
              </rubise-button>
            </div>
            <div class="field-help">${credentialMode === "secrets" ? ui("savedModuleUsedOptionalSecrets") : ui("savedModuleWrittenDirectlyMain")} ${ui("base64Hint")}</div>
          </div>
          ${this._otaUsesPassword(cfg) ? html`
          <div>
            <div class="field-label">${ui("otaPasswordValue")}</div>
            <rubise-textfield
              type="password"
              .value=${cfg.ota_password_value || ""}
              @input=${e => this._patchConfig({ ota_password_value: e.target.value })}
            ></rubise-textfield>
            <div class="field-help">${credentialMode === "secrets" ? ui("usedGenerateOptionalSecretsYaml2") : ui("writtenDirectlyMainYaml")}</div>
          </div>
          ` : ""}
          <div>
            <div class="field-label">${ui("setupApPasswordValue")}</div>
            <rubise-textfield
              type="password"
              .disabled=${apOpen}
              .value=${cfg.ap_password_value || ""}
              @input=${e => this._patchConfig({ ap_password_value: e.target.value })}
            ></rubise-textfield>
            <div class="field-help">${relayApHelp}</div>
          </div>
        </div>
        ${this._renderWiringPreview("relay", cfg)}
        <div class="summary field-wide">
          <strong>${ui("esphomeManagerCompatibility")}</strong><br>
          ${uiHtml("relayManagerCompat", {
            burst: html`<code>${relayBurstAction}</code>`,
            ping: html`<code>home_alarm.${relayServicePrefix}_status_ping</code>`,
            outgoing: html`<code>${relayOutgoing || ui("noOutgoingServices")}</code>`,
            incoming: html`<code>${relayIncoming || ui("none")}</code>`,
          })}
        </div>
      `;
    }
    if (type === "state_checker") {
      return this._renderStateCheckerFields(cfg);
    }
    return this._renderAlarmPanelFields(cfg);
  }

  _otaUsesPassword(cfg) {
    return (cfg && cfg.ota_auth_mode) === "password";
  }

  _renderOtaAuthField(cfg) {
    const mode = this._otaUsesPassword(cfg) ? "password" : "encryption";
    return html`
      <div class="field-wide">
        <div class="field-label">${ui("otaUpdateSecurity")}</div>
        <select class="ha-select" .value=${mode} data-current=${this._selectValue(mode)} @change=${e => this._patchConfig({ ota_auth_mode: e.target.value })}>
          ${this._selectOption(mode, "encryption", ui("encryptedApiKeyEsphome2026"))}
          ${this._selectOption(mode, "password", ui("legacyOtaPasswordEsphomeDevice"))}
        </select>
        <div class="field-help">
          ${mode === "encryption"
            ? ui("firmwareUpdatesApiEncryptionKey")
            : ui("esphomeDeviceBuilderOlderThan")}
        </div>
      </div>
    `;
  }

  _renderCredentialFields(cfg) {
    const credentialMode = cfg.credential_mode || "secrets";
    const apOpen = cfg.ap_open === true;
    const otaPassword = this._otaUsesPassword(cfg);
    return html`
      <div class="mini-heading">${ui("credentials")}</div>
      <div class="field-wide">
        <div class="field-label">${ui("credentialOutput")}</div>
        <select class="ha-select" .value=${credentialMode} data-current=${this._selectValue(credentialMode)} @change=${e => this._patchConfig({ credential_mode: e.target.value })}>
          ${this._selectOption(credentialMode, "secrets", ui("esphomeSecretsYamlReferences"))}
          ${this._selectOption(credentialMode, "inline", ui("writePlainValuesYaml"))}
        </select>
        <div class="field-help">${ui("secretsModeKeepsMainYaml")}</div>
      </div>
      <div>
        <div class="field-label">${ui("apiSecretName")}</div>
        <rubise-textfield .disabled=${credentialMode !== "secrets"} .value=${cfg.api_secret_name || ""} @input=${e => this._patchConfig({ api_secret_name: e.target.value })}></rubise-textfield>
      </div>
      ${this._renderOtaAuthField(cfg)}
      ${otaPassword ? html`
      <div>
        <div class="field-label">${ui("otaSecretName")}</div>
        <rubise-textfield .disabled=${credentialMode !== "secrets"} .value=${cfg.ota_secret_name || ""} @input=${e => this._patchConfig({ ota_secret_name: e.target.value })}></rubise-textfield>
      </div>
      ` : ""}
      <div>
        <div class="field-label">${ui("setupApSecretName")}</div>
        <rubise-textfield .disabled=${credentialMode !== "secrets" || apOpen} .value=${cfg.ap_secret_name || ""} @input=${e => this._patchConfig({ ap_secret_name: e.target.value })}></rubise-textfield>
      </div>
      <div class="field-wide switch-line">
        <div>
          <strong>${ui("openSetupApWithoutPassword")}</strong>
          <div class="field-help">${ui("allowedControlledBenchSetupBut2")}</div>
        </div>
        <ha-switch .checked=${apOpen} @change=${e => this._patchConfig({ ap_open: e.target.checked })}></ha-switch>
      </div>
      <div>
        <div class="field-label">${ui("apiEncryptionKeyValue")}</div>
        <div class="value-action-row">
          <rubise-textfield .value=${cfg.api_key_value || ""} @input=${e => this._patchConfig({ api_key_value: e.target.value })}></rubise-textfield>
          <rubise-button outlined @click=${this._generateApiKey}>${(this.t || (key => key))("esphome.builder.generate")}</rubise-button>
          <rubise-button outlined .disabled=${!cfg.api_key_value} @click=${() => this._copyText(cfg.api_key_value, "api-key")}>${this._copiedTarget === "api-key" ? ui("copied") : ui("copy")}</rubise-button>
        </div>
        <div class="field-help">${ui("esphomeApiEncryptionExpectsBase64")}</div>
      </div>
      ${otaPassword ? html`
      <div>
        <div class="field-label">${ui("otaPasswordValue")}</div>
        <rubise-textfield type="password" .value=${cfg.ota_password_value || ""} @input=${e => this._patchConfig({ ota_password_value: e.target.value })}></rubise-textfield>
      </div>
      ` : ""}
      <div>
        <div class="field-label">${ui("setupApPasswordValue")}</div>
        <rubise-textfield type="password" .disabled=${apOpen} .value=${cfg.ap_password_value || ""} @input=${e => this._patchConfig({ ap_password_value: e.target.value })}></rubise-textfield>
        <div class="field-help">${apOpen ? ui("disabledBecauseSetupApOpen") : ui("mustLeast8CharactersUsed")}</div>
      </div>
    `;
  }

  // Pins picked on the wiring picture. Unlike the GPIO lists in the form, this does
  // not run the pin planner: it would also move automatic pins, and those wires may
  // already be connected. Only the chosen wires move, now and when the module is saved.
  _applyWiringPins(moves) {
    if (!this._form || !moves.length) return;
    const { type, config: before, board } = this._form;
    if (["alarm_panel", "credential_reader"].includes(type)) {
      const readerSpi = ["rc522", "pn532"].some(reader => before[`${reader}_enabled`] && before[`${reader}_use_board_spi_defaults`] !== false);
      placedFields(buildWiringModel({ ...this._wiringPlan(type, before, board), text: key => key })).forEach(field => {
        const button = field.match(/^action_button_(\d+)$/);
        if (field.startsWith("spi_") && readerSpi) return;
        this._markGpioCustom(button ? `action_button_${before.action_buttons[button[1] - 1].id}` : field);
      });
    }
    if (moves.some(move => move.field.startsWith("spi_"))) {
      // The reader follows the board's SPI pins until one of them is chosen by hand.
      const cfg = this._form.config || {};
      const { spi_clk_gpio, spi_mosi_gpio, spi_miso_gpio } = this._resolvedRc522Config(cfg.pn532_enabled ? this._resolvedPn532Config(cfg) : cfg);
      this._patchConfig({
        spi_clk_gpio, spi_mosi_gpio, spi_miso_gpio,
        ...(cfg.rc522_enabled ? { rc522_use_board_spi_defaults: false } : {}),
        ...(cfg.pn532_enabled ? { pn532_use_board_spi_defaults: false } : {}),
      });
    }
    moves.forEach(({ field, net }) => {
      const [, kind, number] = field.match(/^(keypad_row|keypad_col|single_led|led_slot|action_button)_(\d+)$/) || [];
      const index = Number(number);
      if (kind === "action_button") {
        this._markGpioCustom(`action_button_${this._form.config.action_buttons[index - 1].id}`);
        this._updateActionButton(index - 1, { gpio: net });
        return;
      }
      this._markGpioCustom(kind === "led_slot" ? `state_led_${index}` : field);
      if (kind === "keypad_row" || kind === "keypad_col") this._updateArrayConfig(`${kind}_gpios`, index, net);
      else if (kind === "single_led") this._updateSingleLed(index, { gpio: net });
      else if (kind === "led_slot") this._updateStateCheckerSlot(index, { gpio: net });
      else this._patchConfig({ [field]: net });
    });
  }

  // Panels and readers are planned by the server. For the other roles, move the
  // pins that the newly picked board does not have.
  _fitPinsToBoard() {
    const { type, config, board } = this._form;
    if (!["relay", "state_checker"].includes(type)) return;
    const model = buildWiringModel({ ...this._wiringPlan(type, config, board), text: key => key });
    model.issues = model.issues.filter(issue => ["wiringIssueNotOnBoard", "wiringIssueFlash", "wiringIssueInputOnly"].includes(issue.key));
    this._applyWiringPins(fixAll(model));
  }

  _wiringPlan(type, cfg, board) {
    return {
      type, cfg, board,
      display: type === "state_checker" ? this._stateCheckerDisplayPreset(cfg) : this._alarmPanelDisplayPreset(cfg),
      connectorOrder: this._keypadConnectorOrder(cfg),
      singleLeds: this._singleLedEntries(cfg),
      slots: type === "state_checker" ? this._stateCheckerActiveSlots(cfg) : [],
      sensorNames: new Map(this._managedSensors.map(sensor => [sensor.sensor_id, sensor.sensor_name || ""])),
    };
  }

  // The picture, the pin checks and the connection list live in esphome_wiring.js.
  _renderWiringPreview(type, cfg, board = ((this._form && this._form.board) || {}), moduleId = ((this._form && this._form.id) || ""), editable = true) {
    const helpKeys = { relay: "visualGuideEsp32RelayBoard", state_checker: "visualGuideDisplayBusSensor" };
    if (cfg.pn532_enabled) cfg = this._resolvedPn532Config(cfg, board);
    cfg = this._resolvedRc522Config(cfg, board);
    const plan = this._wiringPlan(type, cfg, board);
    return html`
      <rubise-wiring-preview class="field-wide" .t=${this.t} .plan=${plan} .moduleId=${moduleId}
        .editable=${editable} @wiring-pins=${event => this._applyWiringPins(event.detail.moves)}
        .name=${cfg.friendly_name || ""} .boardLabel=${this._boardLabel({ type, board })}
        .help=${ui(helpKeys[type] || "quickVisualCheckBeforeSaving")}></rubise-wiring-preview>
    `;
  }

  _renderStateCheckerFields(cfg) {
    const display = this._stateCheckerDisplayPreset(cfg);
    const displayIsI2c = display && display.bus_type === "i2c";
    const slots = this._stateCheckerActiveSlots(cfg);
    const sensors = this._managedSensors;
    return html`
      <div class="field-grid">
        <div>
          <div class="field-label">${ui("friendlyDeviceName")}</div>
          <rubise-textfield .value=${cfg.friendly_name || ""} @input=${e => this._patchConfig({ friendly_name: e.target.value })}></rubise-textfield>
          <div class="field-help">${ui("shownHomeAssistantUsedSetup")}</div>
        </div>
        <div>
          <div class="field-label">${ui("deviceSlug")}</div>
          <rubise-textfield .value=${cfg.device_slug || ""} @input=${e => this._patchConfig({ device_slug: e.target.value })}></rubise-textfield>
          <div class="field-help">${ui("esphomeNodeNameKeepLowercase")}</div>
        </div>
        <div>
          <div class="field-label">${ui("loggerLevel")}</div>
          <select class="ha-select" .value=${cfg.logger_level || "INFO"} data-current=${this._selectValue(cfg.logger_level, "INFO")} @input=${e => this._patchConfig({ logger_level: e.currentTarget.value })} @change=${e => this._patchConfig({ logger_level: e.currentTarget.value })}>
            ${this._loggerLevels.map(level => this._selectOption(cfg.logger_level || "INFO", level, level))}
          </select>
          <div class="field-help">${ui("allListedLevelsEmittedExactly")}</div>
        </div>

        ${this._renderCredentialFields(cfg)}

        <div class="field-wide summary">
          <div class="field-row">
            <div>
              <strong>${ui("gpioAssignments")}</strong>
              <div class="field-help">${ui("recommendedGpiosMirrorKnownGood")}</div>
            </div>
            <div class="tool-actions">
              <button type="button" class="tool-btn" @click=${this._applyRecommendedStateCheckerGpios}>
                <ha-icon icon="mdi:flash-auto"></ha-icon>
                <span>${ui("recommendedGpios")}</span>
              </button>
              <button type="button" class="tool-btn" @click=${this._clearStateCheckerGpios}>
                <ha-icon icon="mdi:eraser"></ha-icon>
                <span>${ui("clearGpios")}</span>
              </button>
            </div>
          </div>
        </div>

        <div class="mini-heading">${ui("display")}</div>
        <div class="field-wide">
          <div class="field-label">${ui("displayPreset")}</div>
          <select class="ha-select" .value=${cfg.display_preset || "ssd1306_i2c_128x64"} data-current=${this._selectValue(cfg.display_preset, "ssd1306_i2c_128x64")} @change=${e => this._patchConfig({ display_preset: e.target.value })}>
            ${(this._stateCheckerMeta.display_presets || []).map(p => this._selectOption(cfg.display_preset || "ssd1306_i2c_128x64", p.id, `${p.label}${p.supported === false ? ` — ${ui("future")}` : ""}`, { disabled: p.supported === false }))}
          </select>
          <div class="field-help">${ui("stateCheckerReusesVerifiedDisplay")}</div>
        </div>
        <div>
          <div class="field-label">${ui("ledSlotCount")}</div>
          <rubise-textfield
            type="number"
            min="1"
            max="14"
            .value=${String(Math.max(1, Math.min(14, Number(cfg.led_count) || 14)))}
            @input=${e => this._patchConfig({ led_count: Number(e.target.value) })}
          ></rubise-textfield>
          <div class="field-help">${ui("howManyPerSensorLeds")}</div>
        </div>
        ${displayIsI2c ? html`
          <div>
            <div class="field-label">${ui("displayI2cAddress")}</div>
            <rubise-textfield .value=${cfg.display_address || "0x3C"} @input=${e => this._patchConfig({ display_address: e.target.value })}></rubise-textfield>
            <div class="field-help">Usually <code>0x3C</code> or <code>0x3D</code> for OLED builds.</div>
          </div>
          <div>
            <div class="field-label">${ui("i2cBusSpeed")}</div>
            <select class="ha-select" .value=${cfg.i2c_frequency || "10kHz"} data-current=${this._selectValue(cfg.i2c_frequency, "10kHz")} @change=${e => this._patchConfig({ i2c_frequency: e.target.value })}>
              ${this._selectOption(cfg.i2c_frequency || "10kHz", "default", ui("esphomeDefault50khz"))}
              ${this._selectOption(cfg.i2c_frequency || "10kHz", "10kHz", ui("n10khzConservativeOledDefault"))}
              ${this._selectOption(cfg.i2c_frequency || "10kHz", "50kHz", ui("n50khzModerate"))}
              ${this._selectOption(cfg.i2c_frequency || "10kHz", "100kHz", ui("n100khzStandardMode"))}
            </select>
          </div>
          <div>
            <div class="field-label">${ui("i2cTimeout")}</div>
            <select class="ha-select" .value=${cfg.i2c_timeout || "10ms"} data-current=${this._selectValue(cfg.i2c_timeout, "10ms")} @change=${e => this._patchConfig({ i2c_timeout: e.target.value })}>
              ${this._selectOption(cfg.i2c_timeout || "10ms", "default", ui("esphomeFrameworkDefault"))}
              ${this._selectOption(cfg.i2c_timeout || "10ms", "5ms", "5ms")}
              ${this._selectOption(cfg.i2c_timeout || "10ms", "10ms", "10ms - recommended")}
              ${this._selectOption(cfg.i2c_timeout || "10ms", "13ms", "13ms")}
              ${this._selectOption(cfg.i2c_timeout || "10ms", "50ms", "50ms - forgiving")}
            </select>
          </div>
          ${this._renderGpioSelect("I2C SDA", cfg.i2c_sda_gpio, "i2c_sda_gpio", value => this._patchConfig({ i2c_sda_gpio: value }), ui("usedOledDisplayBus"))}
          ${this._renderGpioSelect("I2C SCL", cfg.i2c_scl_gpio, "i2c_scl_gpio", value => this._patchConfig({ i2c_scl_gpio: value }), ui("usedOledDisplayBus"))}
          ${this._renderGpioSelect(ui("displayReset"), cfg.display_reset_gpio, "display_reset_gpio", value => this._patchConfig({ display_reset_gpio: value }), ui("optionalResetLineDisplaysExpose"), { optional: true })}
        ` : html`
          ${this._renderGpioSelect("SPI CLK", cfg.spi_clk_gpio, "spi_clk_gpio", value => this._patchConfig({ spi_clk_gpio: value }))}
          ${this._renderGpioSelect("SPI MOSI", cfg.spi_mosi_gpio, "spi_mosi_gpio", value => this._patchConfig({ spi_mosi_gpio: value }))}
          ${this._renderGpioSelect("Display CS", cfg.display_cs_gpio, "display_cs_gpio", value => this._patchConfig({ display_cs_gpio: value }))}
          ${this._renderGpioSelect("Display DC", cfg.display_dc_gpio, "display_dc_gpio", value => this._patchConfig({ display_dc_gpio: value }))}
          ${this._renderGpioSelect(ui("displayReset"), cfg.display_reset_gpio, "display_reset_gpio", value => this._patchConfig({ display_reset_gpio: value }), "", { optional: true })}
          ${display && display.platform === "st7789v"
            ? this._renderGpioSelect(ui("backlightGpio"), cfg.display_backlight_gpio, "display_backlight_gpio", value => this._patchConfig({ display_backlight_gpio: value }), ui("optionalBacklightControlTftPresets"), { optional: true })
            : ""}
        `}

        <div class="mini-heading">${ui("managedSensorLedMap")}</div>
        <div class="field-wide">
          <div class="field-help">
            ${uiHtml("bindEachLed", { first: html`<code>sensor_1</code>`, second: html`<code>sensor_2</code>` })}
          </div>
        </div>
        ${!sensors.length ? html`
          <ha-alert alert-type="warning">${ui("noManagedSensorsAvailableYet")}</ha-alert>
        ` : ""}
        <div class="field-wide message-grid">
          ${slots.map((slot, idx) => {
            const selectedSensor = sensors.find(sensor => sensor.sensor_id === slot.managed_sensor_id);
            return html`
              <div class="nested-wrap">
                <div class="nested-header">
                  <div>
                    <strong>LED slot ${idx + 1}</strong>
                    <div class="field-help">${ui("mapsOneGpioOutputOne")}</div>
                  </div>
                </div>
                <div class="nested-body">
                  <div>
                    <div class="field-label">${ui("managedSensor")}</div>
                    <select class="ha-select" .value=${slot.managed_sensor_id || ""} data-current=${this._selectValue(slot.managed_sensor_id)} @change=${e => this._updateStateCheckerSlot(idx, { managed_sensor_id: e.target.value })}>
                      ${this._selectOption(slot.managed_sensor_id || "", "", ui("selectManagedSensor"))}
                      ${sensors.map(sensor => this._selectOption(
                        slot.managed_sensor_id || "",
                        sensor.sensor_id,
                        `${sensor.sensor_name} · ${sensor.sensor_id}${sensor.enabled === false ? ` (${ui("disabled")})` : ""}`,
                      ))}
                    </select>
                    <div class="field-help">${selectedSensor ? `${ui("sensorOfType", { type: selectedSensor.sensor_type || ui("genericSensorType") })}${selectedSensor.enabled === false ? ` — ${ui("currentlyDisabled")}` : ""}` : ui("chooseHomeAlarmManagedSensor")}</div>
                  </div>
                  ${this._renderGpioSelect(`LED GPIO`, slot.gpio, `state_led_${idx}`, value => this._updateStateCheckerSlot(idx, { gpio: value }), ui("outputStaysConfiguredHoldTime"))}
                </div>
              </div>
            `;
          })}
        </div>

        <div class="advanced-wrap">
          <div class="advanced-header">
            <div>
              <strong>${ui("advanced")}</strong>
              <div class="field-help">${ui("timingsOptionalDisplayWordingState")}</div>
            </div>
            <ha-switch .checked=${this._advancedOpen} @change=${e => { this._advancedOpen = e.target.checked; }}></ha-switch>
          </div>
          ${this._advancedOpen ? html`
            <div class="advanced-body">
              <div class="advanced-unit-row">
                <div>
                  <strong>${ui("timingEditorUnits")}</strong>
                  <div class="field-help">${ui("switchBetweenSecondsMillisecondsEditing")}</div>
                </div>
                ${this._renderChoiceToggle(this._durationUnit, [
                  { value: "s", label: ui("seconds") },
                  { value: "ms", label: ui("milliseconds") },
                ], value => { this._durationUnit = value; })}
              </div>
              ${this._renderDurationField(ui("displayUpdateInterval"), "display_update_interval_ms", 1000, 5000, ui("lowerValuesRedrawOledMore"))}
              ${this._renderDurationField(ui("startupMessageDuration"), "startup_message_ms", 10000, 120000, ui("howLongStartupScreenStays"))}
              ${this._renderDurationField(ui("stateWakeDuration"), "display_wake_ms_state", 60000, 300000, ui("howLongDisplayStaysAwake"))}
              ${this._renderDurationField(ui("sensorWakeDuration"), "display_wake_ms_sensor", 30000, 300000, ui("howLongSensorActivityStays"))}
              ${this._renderDurationField(ui("pairingResultWakeDuration"), "display_wake_ms_pairing_result", 5000, 120000, ui("howLongPairingSuccessDuplicate"))}
              ${this._renderDurationField(ui("ledHoldDuration"), "sensor_led_hold_ms", 10000, 300000, ui("howLongEachSensorLed"))}
              ${this._renderStateCheckerDisplayMessageEditor(cfg)}
            </div>
          ` : ""}
        </div>

        ${this._renderWiringPreview("state_checker", cfg)}
      </div>
    `;
  }

  _renderAlarmPanelFields(cfg) {
    const t = this.t || ((key) => key);
    const readerOnly = (this._form && this._form.type) === "credential_reader";
    const display = this._alarmPanelDisplayPreset(cfg);
    const displayIsI2c = display && display.bus_type === "i2c";
    const displayIsSpi = display && display.bus_type === "spi";
    const keypadSize = cfg.keypad_size || "4x4";
    const keypadCount = keypadSize === "3x3" ? 3 : 4;
    const connectorOrder = this._keypadConnectorOrder(cfg);
    const connectorHelp = connectorOrder === "rows_first"
      ? ui("pinsRowsThenColumns", { count: keypadCount, start: keypadCount + 1, end: keypadCount * 2 })
      : ui("pinsColumnsThenRows", { count: keypadCount, start: keypadCount + 1, end: keypadCount * 2 });
    const keypadPrimaryFields = connectorOrder === "rows_first"
      ? Array.from({ length: keypadCount }, (_, idx) => this._renderGpioSelect(`Row ${idx + 1}`, (cfg.keypad_row_gpios || [])[idx], `keypad_row_${idx}`, value => this._updateArrayConfig("keypad_row_gpios", idx, value)))
      : Array.from({ length: keypadCount }, (_, idx) => this._renderGpioSelect(`Column ${idx + 1}`, (cfg.keypad_col_gpios || [])[idx], `keypad_col_${idx}`, value => this._updateArrayConfig("keypad_col_gpios", idx, value)));
    const keypadSecondaryFields = connectorOrder === "rows_first"
      ? Array.from({ length: keypadCount }, (_, idx) => this._renderGpioSelect(`Column ${idx + 1}`, (cfg.keypad_col_gpios || [])[idx], `keypad_col_${idx}`, value => this._updateArrayConfig("keypad_col_gpios", idx, value)))
      : Array.from({ length: keypadCount }, (_, idx) => this._renderGpioSelect(`Row ${idx + 1}`, (cfg.keypad_row_gpios || [])[idx], `keypad_row_${idx}`, value => this._updateArrayConfig("keypad_row_gpios", idx, value)));
    const ledType = cfg.led_type || "rgb_common_cathode";
    const rgbEnabledChannels = cfg.led_enabled_channels || ["red", "green", "blue"];
    const singleLedCount = Math.max(1, Math.min(3, Number(cfg.single_led_count) || 1));
    const singleLeds = this._singleLedEntries(cfg);
    const actions = this._alarmPanelMeta.actions || FALLBACK_ALARM_PANEL.actions;
    const renderActionOptions = current => actions.map(action => this._selectOption(current, action, this._actionLabel(action)));
    const displayPresetOptions = (this._alarmPanelMeta.display_presets || []).map(p =>
      this._selectOption(
        cfg.display_preset || "ssd1306_i2c_128x64",
        p.id,
        `${p.label}${p.supported === false ? ` — ${ui("future")}` : ""}`,
        { disabled: p.supported === false },
      )
    );
    let displayConfigFields = "";
    if (displayIsI2c) {
      displayConfigFields = html`
        ${this._renderGpioSelect("I2C SDA", cfg.i2c_sda_gpio, "i2c_sda_gpio", value => this._patchConfig({ i2c_sda_gpio: value }))}
        ${this._renderGpioSelect("I2C SCL", cfg.i2c_scl_gpio, "i2c_scl_gpio", value => this._patchConfig({ i2c_scl_gpio: value }))}
        <div>
          <div class="field-label">${ui("i2cAddress")}</div>
          <rubise-textfield .value=${cfg.display_address || "0x3C"} @input=${e => this._patchConfig({ display_address: e.target.value })}></rubise-textfield>
          <div class="field-help">${ui("mostSmallOleds0x3cTry")}</div>
        </div>
        <div>
          <div class="field-label">${ui("i2cBusSpeed")}</div>
          <select class="ha-select" .value=${cfg.i2c_frequency || "default"} data-current=${this._selectValue(cfg.i2c_frequency, "default")} @change=${e => this._patchConfig({ i2c_frequency: e.target.value })}>
            ${this._selectOption(cfg.i2c_frequency || "default", "default", ui("esphomeDefault50khz"))}
            ${this._selectOption(cfg.i2c_frequency || "default", "10kHz", ui("n10khzTroubleshootingLongWires"))}
            ${this._selectOption(cfg.i2c_frequency || "default", "50kHz", ui("n50khzConservative"))}
            ${this._selectOption(cfg.i2c_frequency || "default", "100kHz", ui("n100khzStandardMode"))}
          </select>
          <div class="field-help">${ui("esphomeReportsDisplayCommunicationFailed")}</div>
        </div>
        <div>
          <div class="field-label">${ui("i2cTimeout")}</div>
          <select class="ha-select" .value=${cfg.i2c_timeout || "10ms"} data-current=${this._selectValue(cfg.i2c_timeout, "10ms")} @change=${e => this._patchConfig({ i2c_timeout: e.target.value })}>
            ${this._selectOption(cfg.i2c_timeout || "10ms", "default", ui("esphomeFrameworkDefault"))}
            ${this._selectOption(cfg.i2c_timeout || "10ms", "5ms", "5ms")}
            ${this._selectOption(cfg.i2c_timeout || "10ms", "10ms", ui("n10msRecommendedEspIdfOled"))}
            ${this._selectOption(cfg.i2c_timeout || "10ms", "13ms", ui("n13msEspIdfMaximum"))}
            ${this._selectOption(cfg.i2c_timeout || "10ms", "50ms", ui("n50msArduinoStyleForgivingTimeout"))}
          </select>
          <div class="field-help">${ui("espIdfDefaultsCanVery")}</div>
        </div>
      `;
    }
    let spiSharedFields = "";
    if (displayIsSpi && !cfg.rc522_enabled && !cfg.pn532_enabled) {
      spiSharedFields = html`
        ${this._renderGpioSelect("SPI CLK", cfg.spi_clk_gpio, "spi_clk_gpio", value => this._patchConfig({ spi_clk_gpio: value }))}
        ${this._renderGpioSelect("SPI MOSI", cfg.spi_mosi_gpio, "spi_mosi_gpio", value => this._patchConfig({ spi_mosi_gpio: value }))}
      `;
    }
    let spiDisplayFields = "";
    if (displayIsSpi) {
      spiDisplayFields = html`
        ${this._renderGpioSelect("Display CS", cfg.display_cs_gpio, "display_cs_gpio", value => this._patchConfig({ display_cs_gpio: value }))}
        ${this._renderGpioSelect("Display DC", cfg.display_dc_gpio, "display_dc_gpio", value => this._patchConfig({ display_dc_gpio: value }))}
      `;
    }
    const displayBacklightField = displayIsSpi
      ? this._renderGpioSelect(ui("displayBacklight"), cfg.display_backlight_gpio, "display_backlight_gpio", value => this._patchConfig({ display_backlight_gpio: value }), ui("optionalTftBacklightControl"), { optional: true })
      : "";
    let keypadFields = "";
    if (cfg.keypad_enabled !== false) {
      let keypadActionFields = html`<ha-alert alert-type="warning">${ui("n3x3KeypadsCanCollectDigits")}</ha-alert>`;
      if (keypadSize === "4x4") {
        keypadActionFields = html`
          <div class="field-wide summary">
            ${ui("keypadRecommendedDefaults")}
          </div>
          <div class="field-wide compact-grid">
            ${["A", "B", "C", "D", "*", "#"].map(key => {
              const currentKeyMap = cfg.key_action_map || {};
              const currentAction = currentKeyMap[key] || "noop";
              return html`
                <div>
                  <div class="field-label">Key ${key}</div>
                  <select class="ha-select" .value=${currentAction} data-current=${this._selectValue(currentAction, "noop")} @change=${e => {
                    const nextKeyActionMap = Object.assign({}, currentKeyMap);
                    nextKeyActionMap[key] = e.target.value;
                    this._patchConfig({ key_action_map: nextKeyActionMap });
                  }}>
                    ${renderActionOptions(currentAction)}
                  </select>
                </div>
              `;
            })}
          </div>
        `;
      }
      keypadFields = html`
        <div>
          <div class="field-label">${ui("keypadSize")}</div>
          <select class="ha-select" .value=${keypadSize} data-current=${this._selectValue(keypadSize, "4x4")} @change=${e => {
            const count = e.target.value === "3x3" ? 3 : 4;
            const nextRowGpios = (cfg.keypad_row_gpios || []).slice();
            const nextColGpios = (cfg.keypad_col_gpios || []).slice();
            while (nextRowGpios.length < 4) nextRowGpios.push("");
            while (nextColGpios.length < 4) nextColGpios.push("");
            this._patchConfigAndPlan({
              keypad_size: e.target.value,
              keypad_row_gpios: nextRowGpios.slice(0, count),
              keypad_col_gpios: nextColGpios.slice(0, count),
            });
          }}>
            ${this._selectOption(keypadSize, "3x3", "3 x 3")}
            ${this._selectOption(keypadSize, "4x4", "4 x 4")}
          </select>
        </div>
        <div class="field-wide">
          <div class="field-label">${ui("connectorOrder")}</div>
          ${this._renderChoiceToggle(connectorOrder, [
            { value: "rows_first", label: ui("rowsFirst2") },
            { value: "columns_first", label: ui("columnsFirst2") },
          ], value => this._setKeypadConnectorOrder(value))}
          <div class="field-help">${connectorHelp}</div>
          <div class="summary" style="margin-top:8px;">
            <strong>${ui("effectiveMatrixMapping")}</strong><br>
            ${ui("matrixRows", { pins: this._formatPinList(cfg.keypad_row_gpios || [], keypadCount) })}<br>
            ${ui("matrixColumns", { pins: this._formatPinList(cfg.keypad_col_gpios || [], keypadCount) })}<br>
            ${ui("saveBeforeGenerating")}
          </div>
        </div>
        <div>
          <div class="field-label">${ui("pinMaxLength")}</div>
          <rubise-textfield type="number" min="1" max="16" .value=${String(cfg.pin_max_length || 8)} @input=${e => this._patchConfig({ pin_max_length: Number(e.target.value) })}></rubise-textfield>
        </div>
        <div class="field-wide compact-grid">
          ${keypadPrimaryFields}
          ${keypadSecondaryFields}
        </div>
        <div class="field-wide summary">
          ${ui("keypadTransposedHint")}
        </div>
        ${keypadActionFields}
      `;
    }
    let ledFields = "";
    if (ledType === "single") {
      ledFields = html`
        <div>
          <div class="field-label">${ui("discreteLedCount")}</div>
          <select class="ha-select" .value=${String(singleLedCount)} data-current=${this._selectValue(String(singleLedCount), "1")} @change=${e => this._setSingleLedCount(e.target.value)}>
            ${this._selectOption(String(singleLedCount), "1", ui("n1Led"))}
            ${this._selectOption(String(singleLedCount), "2", ui("n2Leds"))}
            ${this._selectOption(String(singleLedCount), "3", ui("n3Leds"))}
          </select>
          <div class="field-help">${ui("upThreeSeparateSingleColor")}</div>
        </div>
        <div class="field-wide compact-grid">
          ${singleLeds.slice(0, singleLedCount).map((led, idx) => html`
            <div class="summary">
              <div class="field-label">LED ${idx + 1}</div>
              ${this._renderGpioSelect(`LED ${idx + 1} GPIO`, led.gpio, `single_led_${idx}`, value => this._updateSingleLed(idx, { gpio: value }))}
              <div style="margin-top:8px;">
                <div class="field-label">${ui("colorTag")}</div>
                <select class="ha-select" .value=${led.color || ""} data-current=${this._selectValue(led.color)} @change=${e => this._updateSingleLed(idx, { color: e.target.value })}>
                  ${this._selectOption(led.color || "", "", ui("noTagGeneric"))}
                  ${this._selectOption(led.color || "", "red", ui("taggedRed"))}
                  ${this._selectOption(led.color || "", "green", ui("taggedGreen"))}
                  ${this._selectOption(led.color || "", "blue", ui("taggedBlue"))}
                </select>
              </div>
            </div>
          `)}
        </div>
      `;
    } else {
      const redField = rgbEnabledChannels.includes("red")
        ? this._renderGpioSelect(ui("redLed"), cfg.led_red_gpio, "led_red_gpio", value => this._patchConfig({ led_red_gpio: value }))
        : "";
      const greenField = rgbEnabledChannels.includes("green")
        ? this._renderGpioSelect(ui("greenLed"), cfg.led_green_gpio, "led_green_gpio", value => this._patchConfig({ led_green_gpio: value }))
        : "";
      const blueField = rgbEnabledChannels.includes("blue")
        ? this._renderGpioSelect(ui("blueLed"), cfg.led_blue_gpio, "led_blue_gpio", value => this._patchConfig({ led_blue_gpio: value }))
        : "";
      ledFields = html`
        <div class="field-wide">
          <div class="field-label">${ui("enabledLedChannels")}</div>
          <div class="field-help">${ui("oneTwoThreeChannelsDepending")}</div>
          <div class="field-row" style="gap:16px; flex-wrap:wrap; margin-top:8px;">
            ${["red", "green", "blue"].map(channel => html`
              <label style="display:flex; align-items:center; gap:8px;">
                <input type="checkbox" .checked=${rgbEnabledChannels.includes(channel)} @change=${e => this._toggleLedChannel(channel, e.target.checked)}>
                <span>${channel[0].toUpperCase()}${channel.slice(1)}</span>
              </label>
            `)}
          </div>
        </div>
        ${redField}
        ${greenField}
        ${blueField}
      `;
    }
    let buzzerFields = "";
    if (cfg.speaker_enabled) {
      const buzzerSignalHelp = cfg.speaker_voltage === "5v"
        ? ui("n5vActiveBuzzersShouldDriven")
        : ui("lowCurrent33vActive");
      const buzzerVoltageHelp = (cfg.speaker_voltage || "3.3v") === "5v"
        ? ui("transistorDriverStage5vActive")
        : ui("defaultPathLowCurrentActive");
      buzzerFields = html`
        ${this._renderGpioSelect(ui("buzzerSignalGpio"), cfg.speaker_gpio, "speaker_gpio", value => this._patchConfig({ speaker_gpio: value }), buzzerSignalHelp)}
        <div>
          <div class="field-label">${ui("buzzerVoltage")}</div>
          <select class="ha-select" .value=${cfg.speaker_voltage || "3.3v"} data-current=${this._selectValue(cfg.speaker_voltage, "3.3v")} @change=${e => this._patchConfig({ speaker_voltage: e.target.value })}>
            ${this._selectOption(cfg.speaker_voltage || "3.3v", "3.3v", ui("n33vActiveBuzzer"))}
            ${this._selectOption(cfg.speaker_voltage || "3.3v", "5v", ui("n5vActiveBuzzer"))}
          </select>
          <div class="field-help">${buzzerVoltageHelp}</div>
        </div>
        ${this._renderDurationField(ui("buzzerBeepDuration"), "speaker_beep_ms", 120, 5000, ui("lengthEachOffBeepPulse"))}
        <div class="field-wide compact-grid">
          <div class="summary">
            <div class="switch-line">
              <div><strong>${ui("beepDuringTrigger")}</strong></div>
              <ha-switch .checked=${cfg.speaker_trigger_enabled !== false} @change=${e => this._patchConfig({ speaker_trigger_enabled: e.target.checked })}></ha-switch>
            </div>
            ${this._renderDurationField(ui("triggerRepeatInterval"), "speaker_trigger_interval_ms", 900, 120000, ui("enabledDefaultPanelSoundsAlive"))}
          </div>
          <div class="summary">
            <div class="switch-line">
              <div><strong>${ui("beepSensorEvents")}</strong></div>
              <ha-switch .checked=${cfg.speaker_sensor_enabled === true} @change=${e => this._patchConfig({ speaker_sensor_enabled: e.target.checked })}></ha-switch>
            </div>
            ${this._renderDurationField(ui("sensorEventRepeatInterval"), "speaker_sensor_interval_ms", 3000, 120000, ui("offDefaultKeepNormalActivity"))}
          </div>
          <div class="summary">
            <div class="switch-line">
              <div><strong>${ui("beepStateChanges")}</strong></div>
              <ha-switch .checked=${cfg.speaker_state_enabled === true} @change=${e => this._patchConfig({ speaker_state_enabled: e.target.checked })}></ha-switch>
            </div>
            ${this._renderDurationField(ui("stateChangeRepeatInterval"), "speaker_state_interval_ms", 2500, 120000, ui("offDefaultBecauseStateChanges"))}
          </div>
          <div class="summary">
            <div class="switch-line">
              <div><strong>${ui("beepDuringArmingCountdown")}</strong></div>
              <ha-switch .checked=${cfg.speaker_arming_enabled !== false} @change=${e => this._patchConfig({ speaker_arming_enabled: e.target.checked })}></ha-switch>
            </div>
            ${this._renderDurationField(ui("armingRepeatInterval"), "speaker_arming_interval_ms", 1000, 120000, ui("defaultOneBeepPerSecond"))}
          </div>
        </div>
      `;
    }
    let actionButtonFields = "";
    if (cfg.action_buttons_enabled) {
      actionButtonFields = html`
        ${(cfg.action_buttons || []).map((button, idx) => html`
          <div class="field-wide summary">
            <div class="field-row">
              <strong>Button ${idx + 1}</strong>
              <div class="tool-actions">
                <button type="button" class="tool-btn" ?disabled=${idx === 0} @click=${() => this._moveActionButton(idx, -1)} aria-label=${t("esphome.gpioPlanner.moveUp")}><ha-icon icon="mdi:arrow-up"></ha-icon></button>
                <button type="button" class="tool-btn" ?disabled=${idx === (cfg.action_buttons || []).length - 1} @click=${() => this._moveActionButton(idx, 1)} aria-label=${t("esphome.gpioPlanner.moveDown")}><ha-icon icon="mdi:arrow-down"></ha-icon></button>
                <button type="button" class="tool-btn danger" @click=${() => this._removeActionButton(idx)} aria-label=${t("esphome.gpioPlanner.removeButton")}><ha-icon icon="mdi:delete-outline"></ha-icon></button>
              </div>
            </div>
            <div class="field-grid" style="margin-top:10px;">
              <div>
                <div class="field-label">${ui("label")}</div>
                <rubise-textfield .value=${button.label || ""} @input=${e => this._updateActionButton(idx, { label: e.target.value })}></rubise-textfield>
              </div>
              ${this._renderGpioSelect("GPIO", button.gpio, `action_button_${button.id}`, value => this._updateActionButton(idx, { gpio: value }))}
              ${[
                ["press", t("esphome.gpioPlanner.press")],
                ["hold_3s", t("esphome.gpioPlanner.hold3")],
                ["hold_5s", t("esphome.gpioPlanner.hold5")],
                ["hold_10s", t("esphome.gpioPlanner.hold10")],
              ].map(([gesture, label]) => {
                const current = (button.actions || {})[gesture] || "noop";
                return html`<div>
                  <div class="field-label">${label}</div>
                  <select class="ha-select" .value=${current} data-current=${current} @change=${e => this._updateActionButton(idx, { actions: { ...(button.actions || {}), [gesture]: e.target.value } })}>
                    ${renderActionOptions(current)}
                  </select>
                </div>`;
              })}
            </div>
          </div>
        `)}
        <div class="field-wide">
          <button type="button" class="tool-btn" ?disabled=${(cfg.action_buttons || []).length >= 8} @click=${this._addActionButton}>
            <ha-icon icon="mdi:plus"></ha-icon><span>${t("esphome.gpioPlanner.addButton")}</span>
          </button>
          <div class="field-help">${t("esphome.gpioPlanner.buttonLimit")}</div>
        </div>
      `;
    }
    const effectiveRc522 = this._resolvedRc522Config(cfg);
    const rc522UsesDefaults = cfg.rc522_use_board_spi_defaults !== false;
    const rc522BoardDefaults = this._boardSpiDefaults();
    const rc522Fields = cfg.rc522_enabled ? html`
      <div id="rc522-spi-section" class="field-wide summary">
        <div class="switch-line">
          <div>
            <strong>${t("esphome.rc522.spi.title")}</strong>
            <div class="field-help">${t("esphome.rc522.description")}</div>
          </div>
          <label class="switch-line">
            <span>${t("esphome.rc522.spi.useBoardDefaults")}</span>
            <ha-switch .checked=${rc522UsesDefaults} @change=${e => this._setRc522BoardDefaults(e.target.checked)}></ha-switch>
          </label>
        </div>
        <div class="field-help">${rc522UsesDefaults
          ? rc522BoardDefaults
            ? t("esphome.rc522.spi.resolved", { clk: rc522BoardDefaults.clk_pin, mosi: rc522BoardDefaults.mosi_pin, miso: rc522BoardDefaults.miso_pin })
            : t("esphome.rc522.spi.unknownBoard")
          : t("esphome.rc522.spi.custom")}</div>
      </div>
      ${this._renderGpioSelect(t("esphome.rc522.pins.clock"), effectiveRc522.spi_clk_gpio, "spi_clk_gpio", value => this._patchConfig({ spi_clk_gpio: value }), t("esphome.rc522.pins.clockHelp"), { disabled: rc522UsesDefaults })}
      ${this._renderGpioSelect(t("esphome.rc522.pins.mosi"), effectiveRc522.spi_mosi_gpio, "spi_mosi_gpio", value => this._patchConfig({ spi_mosi_gpio: value }), t("esphome.rc522.pins.mosiHelp"), { disabled: rc522UsesDefaults })}
      ${this._renderGpioSelect(t("esphome.rc522.pins.miso"), effectiveRc522.spi_miso_gpio, "spi_miso_gpio", value => this._patchConfig({ spi_miso_gpio: value }), t("esphome.rc522.pins.misoHelp"), { disabled: rc522UsesDefaults })}
      ${this._renderGpioSelect(t("esphome.rc522.pins.cs"), cfg.rc522_cs_gpio, "rc522_cs_gpio", value => this._patchConfig({ rc522_cs_gpio: value }), t("esphome.rc522.pins.csHelp"))}
      ${this._renderGpioSelect(t("esphome.rc522.pins.reset"), cfg.rc522_reset_gpio, "rc522_reset_gpio", value => this._patchConfig({ rc522_reset_gpio: value }), t("esphome.rc522.pins.resetHelp"), { optional: true })}
      <ha-alert class="field-wide" alert-type="warning">${t("esphome.rc522.powerWarning")}</ha-alert>
    ` : "";
    const effectivePn532 = this._resolvedPn532Config(cfg);
    const pn532UsesDefaults = cfg.pn532_use_board_spi_defaults !== false;
    const pn532BoardDefaults = this._boardSpiDefaults();
    const pn532Fields = cfg.pn532_enabled ? html`
      <div id="pn532-spi-section" class="field-wide summary">
        <div class="switch-line">
          <div>
            <strong>${ui("pn532SpiWiring")}</strong>
            <div class="field-help">${ui("readsIso14443NfcTags")}</div>
          </div>
          <label class="switch-line">
            <span>${ui("boardSpiDefaults")}</span>
            <ha-switch .checked=${pn532UsesDefaults} @change=${e => this._setPn532BoardDefaults(e.target.checked)}></ha-switch>
          </label>
        </div>
        <div class="field-help">${pn532UsesDefaults
          ? pn532BoardDefaults
            ? ui("resolvedSpiBus", { clk: pn532BoardDefaults.clk_pin, mosi: pn532BoardDefaults.mosi_pin, miso: pn532BoardDefaults.miso_pin })
            : ui("customBoardHasNoKnown")
          : ui("customSpiStored")}</div>
      </div>
      ${this._renderGpioSelect(ui("pn532SpiClock"), effectivePn532.spi_clk_gpio, "spi_clk_gpio", value => this._patchConfig({ spi_clk_gpio: value }), ui("connectPn532Sck"), { disabled: pn532UsesDefaults })}
      ${this._renderGpioSelect("PN532 SPI MOSI", effectivePn532.spi_mosi_gpio, "spi_mosi_gpio", value => this._patchConfig({ spi_mosi_gpio: value }), ui("esp32ControllerOutputPn532Mosi"), { disabled: pn532UsesDefaults })}
      ${this._renderGpioSelect("PN532 SPI MISO", effectivePn532.spi_miso_gpio, "spi_miso_gpio", value => this._patchConfig({ spi_miso_gpio: value }), ui("pn532OutputEsp32ControllerInput"), { disabled: pn532UsesDefaults })}
      ${this._renderGpioSelect(ui("pn532Cs"), cfg.pn532_cs_gpio, "pn532_cs_gpio", value => this._patchConfig({ pn532_cs_gpio: value }), ui("dedicatedPn532ChipSelectPin"))}
      <ha-alert class="field-wide" alert-type="warning">${ui("setPn532BoardSwitchesJumpers")}</ha-alert>
    ` : "";
    const fingerprintFields = cfg.fingerprint_enabled ? html`
      ${this._renderGpioSelect("ESP32 UART TX", cfg.fingerprint_uart_tx_gpio, "fingerprint_uart_tx_gpio", value => this._patchConfig({ fingerprint_uart_tx_gpio: value }), ui("anyOutputCapableGpioChoose"))}
      ${this._renderGpioSelect("ESP32 UART RX", cfg.fingerprint_uart_rx_gpio, "fingerprint_uart_rx_gpio", value => this._patchConfig({ fingerprint_uart_rx_gpio: value }), ui("anyInputCapableGpioChoose"))}
      ${this._renderGpioSelect(ui("fingerprintSensing"), cfg.fingerprint_sensing_gpio, "fingerprint_sensing_gpio", value => this._patchConfig({ fingerprint_sensing_gpio: value }), ui("optionalConnectReaderPinExplicitly"), { optional: true })}
      <div>
        <div class="field-label">${ui("fingerprintUartBaudRate")}</div>
        <select class="ha-select" .value=${String(cfg.fingerprint_baud_rate || 57600)} @change=${e => this._patchConfig({ fingerprint_baud_rate: Number(e.target.value) })}>
          ${[9600, 19200, 28800, 38400, 57600, 115200].map(value => this._selectOption(String(cfg.fingerprint_baud_rate || 57600), String(value), `${value} baud`))}
        </select>
        <div class="field-help">${ui("mostGrowCompatibleReaders57600")}</div>
      </div>
      <div class="switch-line field-wide">
        <div>
          <strong>${ui("fingerprintStartupDiagnostics")}</strong>
          <div class="field-help">${ui("enablesDetailedFingerprintComponentMessages")}</div>
        </div>
        <ha-switch .checked=${cfg.fingerprint_diagnostics_enabled === true} @change=${e => this._patchConfig({ fingerprint_diagnostics_enabled: e.target.checked })}></ha-switch>
      </div>
      ${this._renderFingerprintSecurityMethods(cfg)}
      <ha-alert class="field-wide" alert-type="info">${ui("uartLinesCrossEsp32Tx")}</ha-alert>
    ` : "";
    const advancedBody = this._advancedOpen ? html`
      <div class="advanced-body">
        <div class="advanced-unit-row">
          <div class="field-help">${ui("timingValuesStoredMillisecondsCan")}</div>
          ${this._renderChoiceToggle(this._durationUnit, [
            { value: "s", label: ui("editSeconds") },
            { value: "ms", label: ui("editMs") },
          ], value => { this._durationUnit = value; })}
        </div>
        ${this._renderDurationField(ui("displayUpdateInterval"), "display_update_interval_ms", 250, 5000, ui("lowerValuesMakeKeypadPresses"))}
        ${this._renderDurationField(ui("startupScreenDuration"), "startup_message_ms", 10000, 120000, ui("howLongStartupStatusLed"))}
        ${this._renderDurationField(ui("stateUpdateWakeDuration"), "display_wake_ms_state", 15000, 120000)}
        ${this._renderDurationField(ui("stateHeartbeatWakeDuration"), "display_wake_ms_heartbeat", 0, 120000, ui("keep0DoNotWant"))}
        ${this._renderDurationField(ui("inputFeedbackWakeDuration"), "display_wake_ms_input", 2500, 120000)}
        ${this._renderDurationField(ui("commandFeedbackWakeDuration"), "display_wake_ms_command", 3000, 120000)}
        ${this._renderDurationField(ui("sensorEventWakeDuration"), "display_wake_ms_sensor", 15000, 120000)}
        ${this._renderDurationField(ui("triggeredWakeDuration"), "display_wake_ms_triggered", 30000, 300000)}
        ${this._renderDurationField(ui("pairingResultWakeDuration"), "display_wake_ms_pairing_result", 10000, 120000)}
        <div class="switch-line">
          <div><strong>${ui("ledStartupSelfTest")}</strong></div>
          <ha-switch .checked=${cfg.led_test_enabled !== false} @change=${e => this._patchConfig({ led_test_enabled: e.target.checked })}></ha-switch>
        </div>
        ${this._renderDurationField(ui("ledSelfTestDuration"), "led_test_ms", 1200, 30000)}
        <div class="switch-line">
          <div><strong>${ui("ledStateUpdates")}</strong></div>
          <ha-switch .checked=${cfg.led_state_enabled === true} @change=${e => this._patchConfig({ led_state_enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="switch-line">
          <div><strong>${ui("ledStateHeartbeat")}</strong></div>
          <ha-switch .checked=${cfg.led_heartbeat_enabled === true} @change=${e => this._patchConfig({ led_heartbeat_enabled: e.target.checked })}></ha-switch>
        </div>
        ${this._renderDurationField(ui("ledHeartbeatDuration"), "led_heartbeat_ms", 1000, 120000)}
        <div class="switch-line">
          <div><strong>${ui("ledSensorEvents")}</strong></div>
          <ha-switch .checked=${cfg.led_sensor_enabled !== false} @change=${e => this._patchConfig({ led_sensor_enabled: e.target.checked })}></ha-switch>
        </div>
        ${this._renderDurationField(ui("ledSensorEventDuration"), "led_sensor_ms", 3000, 120000)}
        <div class="switch-line">
          <div><strong>${ui("ledCommandFeedback")}</strong></div>
          <ha-switch .checked=${cfg.led_command_enabled === true} @change=${e => this._patchConfig({ led_command_enabled: e.target.checked })}></ha-switch>
        </div>
        ${this._renderDurationField(ui("ledCommandDuration"), "led_command_ms", 2000, 120000)}
        <div class="switch-line">
          <div><strong>${ui("ledTriggeredAlarm")}</strong></div>
          <ha-switch .checked=${cfg.led_triggered_enabled !== false} @change=${e => this._patchConfig({ led_triggered_enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="switch-line">
          <div><strong>${ui("ledDuringPairing")}</strong></div>
          <ha-switch .checked=${cfg.led_pairing_enabled !== false} @change=${e => this._patchConfig({ led_pairing_enabled: e.target.checked })}></ha-switch>
        </div>
        <div class="switch-line">
          <div><strong>${ui("ledPairingResult")}</strong></div>
          <ha-switch .checked=${cfg.led_pairing_result_enabled !== false} @change=${e => this._patchConfig({ led_pairing_result_enabled: e.target.checked })}></ha-switch>
        </div>
        ${this._renderDisplayMessageEditor(cfg)}
      </div>
    ` : "";
    return html`
      <div class="field-grid">
        <div>
          <div class="field-label">${ui("friendlyDeviceName")}</div>
          <rubise-textfield .value=${cfg.friendly_name || ""} @input=${e => this._patchConfig({ friendly_name: e.target.value })}></rubise-textfield>
          <div class="field-help">${ui("displayedHomeAssistantUsedSetup")}</div>
        </div>
        <div>
          <div class="field-label">${ui("deviceSlug")}</div>
          <rubise-textfield .value=${cfg.device_slug || ""} @input=${e => this._patchConfig({ device_slug: e.target.value })}></rubise-textfield>
          <div class="field-help">${ui("esphomeNodeNameHaService")}</div>
        </div>
        <div>
          <div class="field-label">${ui("loggerLevel")}</div>
          <select class="ha-select" .value=${cfg.logger_level || "INFO"} data-current=${this._selectValue(cfg.logger_level, "INFO")} @input=${e => this._patchConfig({ logger_level: e.currentTarget.value })} @change=${e => this._patchConfig({ logger_level: e.currentTarget.value })}>
            ${this._loggerLevels.map(level => this._selectOption(cfg.logger_level || "INFO", level, level))}
          </select>
          <div class="field-help">${ui("allListedLevelsEmittedExactly")}</div>
        </div>
        ${readerOnly ? "" : html`<div>
          <div class="field-label">${ui("clockFormat")}</div>
          <select class="ha-select" .value=${cfg.clock_format || "auto"} data-current=${this._selectValue(cfg.clock_format, "auto")} @change=${e => this._patchConfig({ clock_format: e.target.value })}>
            ${this._selectOption(cfg.clock_format || "auto", "auto", ui("rubisePanelSetting"))}
            ${this._selectOption(cfg.clock_format || "auto", "24h", "24-hour")}
            ${this._selectOption(cfg.clock_format || "auto", "12h", "12-hour")}
          </select>
          <div class="field-help">${ui("controlsSmallClockShownGenerated")}</div>
        </div>
        <div>
          <div class="field-label">${ui("pinPolicyArming")}</div>
          <select class="ha-select" .value=${cfg.pin_required_for_arm || "backend"} data-current=${this._selectValue(cfg.pin_required_for_arm, "backend")} @change=${e => this._patchConfig({ pin_required_for_arm: e.target.value })}>
            ${this._selectOption(cfg.pin_required_for_arm || "backend", "backend", ui("followRubiseBackendPolicy"))}
            ${this._selectOption(cfg.pin_required_for_arm || "backend", "always", ui("alwaysRequirePinLocally"))}
            ${this._selectOption(cfg.pin_required_for_arm || "backend", "never", ui("sendWithoutPin"))}
          </select>
          <div class="field-help">${ui("backendStillValidatesEveryCommand")}</div>
        </div>
        <div>
          <div class="field-label">${ui("pinPolicyDisarming")}</div>
          <select class="ha-select" .value=${cfg.pin_required_for_disarm || "backend"} data-current=${this._selectValue(cfg.pin_required_for_disarm, "backend")} @change=${e => this._patchConfig({ pin_required_for_disarm: e.target.value })}>
            ${this._selectOption(cfg.pin_required_for_disarm || "backend", "backend", ui("followRubiseBackendPolicy"))}
            ${this._selectOption(cfg.pin_required_for_disarm || "backend", "always", ui("alwaysRequirePinLocally"))}
            ${this._selectOption(cfg.pin_required_for_disarm || "backend", "never", ui("sendWithoutPin"))}
          </select>
          <div class="field-help">${ui("defaultBackendBehaviorRequiresPin")}</div>
        </div>
        <div class="field-wide switch-line">
          <div>
            <strong>${ui("requireConfirmationPinFreeActions")}</strong>
            <div class="field-help">${ui("recommendedHomeAssistantAllowsAction")}</div>
          </div>
          <ha-switch .checked=${cfg.require_confirmation_for_pinless !== false} @change=${e => this._patchConfig({ require_confirmation_for_pinless: e.target.checked })}></ha-switch>
        </div>`}

        ${this._renderCredentialFields(cfg)}

        <div class="field-wide summary">
          <div class="field-row">
            <div>
              <strong>${ui("gpioAssignments")}</strong>
              <div class="field-help">${ui("recommendedGpiosPreselectedWorkingBaseline")}</div>
            </div>
            <div class="tool-actions">
              <button type="button" class="tool-btn" ?disabled=${this._planningGpios} @click=${this._applyRecommendedAlarmPanelGpios}>
                <ha-icon icon="mdi:flash-auto"></ha-icon>
                <span>${this._planningGpios ? t("esphome.gpioPlanner.planning") : t("esphome.gpioPlanner.resolve")}</span>
              </button>
            </div>
          </div>
        </div>

        ${this._gpioPlan && (this._gpioPlan.conflicts || []).length ? html`
          <ha-alert class="field-wide" alert-type="error">${this._gpioPlan.conflicts.join(" ")}</ha-alert>
        ` : ""}
        ${this._gpioPlan && (this._gpioPlan.capacity || []).length ? html`
          <ha-alert class="field-wide" alert-type="warning">${t("esphome.gpioPlanner.capacity", { roles: this._gpioPlan.capacity.join(", ") })}</ha-alert>
        ` : ""}
        ${this._gpioPlan && (this._gpioPlan.risks || []).length ? html`
          <ha-alert class="field-wide" alert-type="warning">${t("esphome.gpioPlanner.risky", { details: this._gpioPlan.risks.map(item => item.message).join("; ") })}</ha-alert>
        ` : ""}
        ${this._gpioPlan && (this._gpioPlan.unverified || []).length ? html`
          <ha-alert class="field-wide" alert-type="warning">${t("esphome.gpioPlanner.unverified", { details: this._gpioPlan.unverified.map(item => item.message).join("; ") })}</ha-alert>
        ` : ""}
        ${this._gpioPlan && (this._gpioPlan.sharing || []).map(item => html`
          <ha-alert class="field-wide" alert-type="info">${item.message}</ha-alert>
        `)}
        <div class="field-wide summary">
          <label style="display:flex;align-items:flex-start;gap:10px;">
            <input type="checkbox" .checked=${cfg.allow_unverified_board_gpios === true} @change=${e => this._patchConfigAndPlan({ allow_unverified_board_gpios: e.target.checked })}>
            <span><strong>${t("esphome.gpioPlanner.extendedTitle")}</strong><br><span class="field-help">${t("esphome.gpioPlanner.extendedHelp")}</span></span>
          </label>
        </div>

        <div class="mini-heading">${ui("display")}</div>
        <div class="field-wide switch-line">
          <div><strong>${t("esphome.gpioPlanner.displayEnable")}</strong><div class="field-help">${t("esphome.gpioPlanner.displayHelp")}</div></div>
          <ha-switch .checked=${cfg.display_enabled !== false} @change=${e => this._patchConfigAndPlan({ display_enabled: e.target.checked })}></ha-switch>
        </div>
        ${cfg.display_enabled !== false ? html`<div class="field-wide">
          <div class="field-label">${ui("displayPreset")}</div>
          <select class="ha-select" .value=${cfg.display_preset || "ssd1306_i2c_128x64"} data-current=${this._selectValue(cfg.display_preset, "ssd1306_i2c_128x64")} @change=${e => this._patchConfigAndPlan({ display_preset: e.target.value })}>
            ${displayPresetOptions}
          </select>
          <div class="field-help">${ui("presetsLimitedVerifiedEsphomeDriver")}</div>
        </div>
        ${displayConfigFields}
        ${spiSharedFields}
        ${spiDisplayFields}
        ${this._renderGpioSelect("Display RESET", cfg.display_reset_gpio, "display_reset_gpio", value => this._patchConfig({ display_reset_gpio: value }), ui("optionalOledsRequiredSomeTft"), { optional: true })}
        ${displayBacklightField}` : ""}

        ${readerOnly ? "" : html`<div class="mini-heading">${ui("keypad")}</div>
        <div class="field-wide switch-line">
          <div>
            <strong>${ui("enableMatrixKeypad")}</strong>
            <div class="field-help">${ui("builderGeneratesEsphomeMatrixKeypad")}</div>
          </div>
          <ha-switch .checked=${cfg.keypad_enabled !== false} @change=${e => this._patchConfigAndPlan({ keypad_enabled: e.target.checked })}></ha-switch>
        </div>
        ${keypadFields}`}

        <div class="mini-heading">${ui("leds")}</div>
        <div class="field-wide switch-line">
          <div><strong>${t("esphome.gpioPlanner.ledEnable")}</strong><div class="field-help">${t("esphome.gpioPlanner.ledHelp")}</div></div>
          <ha-switch .checked=${cfg.led_enabled !== false} @change=${e => this._patchConfigAndPlan({ led_enabled: e.target.checked })}></ha-switch>
        </div>
        ${cfg.led_enabled !== false ? html`<div class="field-wide">
          <div class="field-label">${ui("ledType")}</div>
          <select class="ha-select" .value=${ledType} data-current=${this._selectValue(ledType)} @change=${e => this._patchConfigAndPlan({ led_type: e.target.value })}>
            ${Object.entries(this._alarmPanelMeta.led_types || FALLBACK_ALARM_PANEL.led_types).map(([key, info]) => this._selectOption(ledType, key, info.label))}
          </select>
        </div>
        ${ledFields}` : ""}

        ${readerOnly ? "" : html`<div class="mini-heading">${ui("activeBuzzerSounder")}</div>
        <div class="field-wide switch-line">
          <div>
            <strong>${ui("enableActiveBuzzerSounder")}</strong>
            <div class="field-help">${ui("pathDesignedActiveBuzzersBuilt")}</div>
          </div>
          <ha-switch .checked=${cfg.speaker_enabled === true} @change=${e => this._patchConfigAndPlan({ speaker_enabled: e.target.checked })}></ha-switch>
        </div>
        ${buzzerFields}`}

        ${readerOnly ? "" : html`<div class="mini-heading">${ui("actionButtons")}</div>
        <div class="field-wide switch-line">
          <div>
            <strong>${ui("enablePhysicalActionButtons")}</strong>
            <div class="field-help">${ui("useful3x3KeypadsPanelsDedicated")}</div>
          </div>
          <ha-switch .checked=${cfg.action_buttons_enabled === true} @change=${e => this._patchConfigAndPlan({ action_buttons_enabled: e.target.checked })}></ha-switch>
        </div>
        ${actionButtonFields}`}

        <div class="mini-heading">${ui("optionalModules")}</div>
        <div class="field-wide switch-line">
          <div>
            <strong>${t("esphome.rc522.enable")}</strong>
            <div class="field-help">${t("esphome.rc522.description")}</div>
          </div>
          <ha-switch .checked=${cfg.rc522_enabled === true} @change=${e => this._setRc522Enabled(e.target.checked)}></ha-switch>
        </div>
        ${rc522Fields}
        <div class="field-wide switch-line">
          <div>
            <strong>${ui("enablePn532NfcReaderSpi")}</strong>
            <div class="field-help">${ui("recommendedAlternativeRc522Rc522Pn532")}</div>
          </div>
          <ha-switch .checked=${cfg.pn532_enabled === true} @change=${e => this._setPn532Enabled(e.target.checked)}></ha-switch>
        </div>
        ${pn532Fields}
        <div class="field-wide switch-line">
          <div>
            <strong>${ui("enableAs608GrowFingerprintReader")}</strong>
            <div class="field-help">${ui("usesEsphomeFingerprintGrowOver")}</div>
          </div>
          <ha-switch .checked=${cfg.fingerprint_enabled === true} @change=${e => this._patchConfigAndPlan({ fingerprint_enabled: e.target.checked })}></ha-switch>
        </div>
        ${fingerprintFields}

        ${readerOnly ? "" : html`<div class="advanced-wrap">
          <div class="advanced-header">
            <div>
              <strong>${ui("advanced")}</strong>
              <div class="field-help">${ui("expandTimingLedBehaviorControls")}</div>
            </div>
            <ha-switch .checked=${this._advancedOpen} @change=${e => { this._advancedOpen = e.target.checked; }}></ha-switch>
          </div>
          ${advancedBody}
        </div>`}

        ${this._renderWiringPreview(this._form.type, cfg)}

        <div class="summary field-wide">
          <strong>${ui("esphomeManagerCompatibility")}</strong><br>
          ${readerOnly
            ? ui("generatedServicesMatchCredentialReader")
            : ui("generatedPanelServicesMatchAlarm")}
        </div>
      </div>
    `;
  }

  _renderBoardFields() {
    const board = (this._form && this._form.board) || {};
    const type = (this._form && this._form.type) || "relay";
    const availablePresets = this._boardPresetsForType(type);
    const usingManual = Boolean(board.manual_board);
    return html`
      <div class="field-grid">
          <div>
            <div class="field-label">${ui("boardPreset")}</div>
          <select
            class="ha-select"
            .value=${usingManual ? "__manual__" : (board.preset || "esp32dev")}
            data-current=${this._selectValue(usingManual ? "__manual__" : (board.preset || "esp32dev"))}
            @change=${e => {
              if (e.target.value === "__manual__") {
                const preset = availablePresets.find(p => p.id === board.preset) || availablePresets[0];
                this._patchBoard({
                  preset: board.preset || (preset && preset.id) || "esp32dev",
                  manual_board: board.manual_board || (preset && preset.board) || board.preset || "esp32dev",
                });
              } else {
                this._patchBoard({ preset: e.target.value, manual_board: "" });
                this._fitPinsToBoard();
              }
            }}
          >
            ${availablePresets.map(p => this._selectOption(usingManual ? "__manual__" : (board.preset || "esp32dev"), p.id, p.label))}
            ${this._selectOption(usingManual ? "__manual__" : (board.preset || "esp32dev"), "__manual__", ui("manualBoardId"))}
          </select>
          <div class="field-help">
            ${ui("boardIdHint")}
          </div>
        </div>
        <div>
          <div class="field-label">${ui("framework")}</div>
          <select class="ha-select" .value=${board.framework || defaultFrameworkForType(type)} data-current=${this._selectValue(board.framework, defaultFrameworkForType(type))} @change=${e => this._patchBoard({ framework: e.target.value })}>
            ${this._boardFrameworks(board).map(framework => this._selectOption(board.framework || defaultFrameworkForType(type), framework, framework))}
          </select>
          <div class="field-help">
            ${type === "relay"
              ? ui("espIdfDefaultRelayBuilds")
              : ui("arduinoDefaultAlarmPanelCredential")}
          </div>
        </div>
        <div>
          <div class="field-label">${ui("manualBoardId")}</div>
          <rubise-textfield
            .disabled=${!usingManual}
            .value=${board.manual_board || ""}
            @input=${e => this._patchBoard({ manual_board: e.target.value })}
          ></rubise-textfield>
          <div class="field-help">${ui("advancedPathBoardsNotListed")}</div>
        </div>
      </div>
    `;
  }

  _renderDialog() {
    if (!this._dialog || !this._form) return html``;
    const t = this.t || ((key) => key);
    const isUpdate = this._dialog.mode === "update";
    const type = this._form.type || "relay";
    const typeInfo = (this._types && this._types[type]) || FALLBACK_TYPES[type] || {};
    return html`
      <rubise-dialog open icon="mdi:chip" heading=${isUpdate ? t("esphome.builder.editModule") : t("esphome.builder.addModuleHeading")} @closed=${this._closeDialog}>
        <div class="dialog-form">
          <div class="field-grid">
            <div>
              <div class="field-label">${t("esphome.builder.moduleType")}</div>
              <select class="ha-select" .value=${type} data-current=${this._selectValue(type)} @change=${e => this._setType(e.target.value)}>
                ${Object.entries(this._types).map(([key, info]) => this._selectOption(type, key, info.label))}
              </select>
              <div class="field-help">${t("esphome.builder.moduleTypeHelp")}</div>
            </div>
            <div>
              <div class="field-label">${t("esphome.builder.moduleLabel")}</div>
              <rubise-textfield
                .value=${this._form.label || ""}
                @input=${e => this._setLabel(e.target.value)}
              ></rubise-textfield>
              <div class="field-help">${t("esphome.builder.moduleLabelHelp")}</div>
            </div>
          </div>

          ${this._renderBoardFields()}
          ${this._renderTypeFields()}

          <div class="summary">
            <strong>${typeInfo.label || type}</strong><br>
            ${uiOr(`types.${type}`, typeInfo.description || "")}
            ${typeInfo.implemented ? "" : html`<br>${t("esphome.builder.scaffoldOnly")}`}
          </div>

          <div class="dialog-actions">
            <rubise-button @click=${this._closeDialog} ?disabled=${this._saving}>${t("common.cancel")}</rubise-button>
            <rubise-button raised .disabled=${this._saving} @click=${this._saveDialog}>
              ${this._saving ? t("esphome.builder.saving") : t("esphome.builder.save")}
            </rubise-button>
          </div>
        </div>
      </rubise-dialog>
    `;
  }

  _renderValidation(validation) {
    if (!validation) return html``;
    const hasErrors = (validation.errors || []).length > 0;
    const hasWarnings = (validation.warnings || []).length > 0;
    let alertType = "success";
    const t = this.t || ((key) => key);
    let alertText = t("esphome.builder.validationPassed");
    if (hasErrors) {
      alertType = "error";
      alertText = t("esphome.builder.validationBlocked");
    } else if (hasWarnings) {
      alertType = "warning";
      alertText = t("esphome.builder.validationWarnings");
    }
    return html`
      <ha-alert alert-type=${alertType}>
        ${alertText}
      </ha-alert>
      ${hasErrors ? html`
        <ul class="validation-list">
          ${validation.errors.map(err => html`<li>${err}</li>`)}
        </ul>
      ` : ""}
      ${hasWarnings ? html`
        <ul class="validation-list">
          ${validation.warnings.map(warn => html`<li>${warn}</li>`)}
        </ul>
      ` : ""}
    `;
  }

  _renderModules() {
    const modules = (this._data && this._data.modules) || [];
    if (!modules.length) {
      const t = this.t || ((key) => key);
      return html`<div class="empty">${t("esphome.builder.empty")}</div>`;
    }
    return html`
      <div class="module-list">
        ${modules.map(module => {
          const typeInfo = (this._types && this._types[module.type]) || {};
          const implemented = typeInfo.implemented;
          const validation = module.validation || {};
          const validationErrors = validation.errors || [];
          const validationWarnings = validation.warnings || [];
          const t = this.t || ((key) => key);
          let stateClass = "warn";
          let stateText = t("esphome.builder.notValidated");
          if (validation.ok) {
            stateClass = "ok";
            stateText = validationWarnings.length ? t("esphome.builder.definitionValidWarnings") : t("esphome.builder.definitionValid");
          } else if (validationErrors.length) {
            stateClass = "error";
            stateText = t("esphome.builder.needsConfiguration");
          }
          const firstIssue = validationErrors[0] || validationWarnings[0] || "";
          const rc522NeedsConfiguration = validationErrors.some(error => String(error).includes("RC522 SPI bus is incomplete"));
          return html`
            <div class="module-card">
              <div class="module-head">
                <div class="module-icon"><ha-icon icon=${this._typeIcon(module.type)}></ha-icon></div>
                <div class="module-title">
                  <div class="module-name">${module.label}</div>
                  <div class="module-meta">${this._typeLabel(module.type)} · ${this._boardLabel(module)}</div>
                </div>
              </div>
              <div class="badges">
                <span class="badge ${implemented ? "ok" : "warn"}">${implemented ? t("esphome.builder.currentGenerator") : t("esphome.builder.scaffold")}</span>
                <span class="badge ${stateClass}">${stateText}</span>
              </div>
              ${firstIssue ? html`
                <div class="module-validation-summary ${validationErrors.length ? "error" : ""}">${firstIssue}</div>
              ` : ""}
              <div class="actions">
                <rubise-button dense @click=${() => this._openEdit(module)}>${(this.t || (key => key))("common.edit")}</rubise-button>
                ${rc522NeedsConfiguration ? html`<rubise-button dense @click=${() => this._openEditRc522(module)}>${(this.t || (key => key))("esphome.builder.configureRc522")}</rubise-button>` : ""}
                <rubise-button dense @click=${() => this._duplicateModule(module)}>${(this.t || (key => key))("common.duplicate")}</rubise-button>
                <rubise-button dense @click=${() => this._validateModule(module)}>${(this.t || (key => key))("common.validate")}</rubise-button>
                <rubise-button dense raised .disabled=${!implemented} @click=${() => this._generateModule(module)}>${(this.t || (key => key))("esphome.builder.generate")}</rubise-button>
                <rubise-button dense class="danger-btn" @click=${() => this._deleteModule(module)}>${(this.t || (key => key))("common.delete")}</rubise-button>
              </div>
            </div>
          `;
        })}
      </div>
    `;
  }

  _renderPreview() {
    const t = this.t || (key => key);
    if (!this._validation && !this._yaml) return html``;
    const ok = this._validation && this._validation.ok && this._yaml;
    const modules = (this._data && this._data.modules) || [];
    const module = modules.find(m => m.id === this._selectedId);
    const moduleConfig = (module && module.config) || {};
    const apiKey = moduleConfig.api_key_value || "";
    const stages = Array.isArray(this._fingerprintStages) ? this._fingerprintStages : [];
    const stageOne = stages.find(stage => Number(stage.stage) === 1);
    const stageTwo = stages.find(stage => Number(stage.stage) === 2);
    const wiringPreview = module && FALLBACK_TYPES[module.type]
      ? this._renderWiringPreview(module.type, module.config || {}, module.board || {}, module.id, false)
      : "";
    return html`
      <ha-card>
        <div class="section-title">${t("esphome.fingerprintSecurity.output.title")}</div>
        <div class="preview-wrap">
          ${this._renderValidation(this._validation)}
          ${wiringPreview}
          ${this._yaml ? html`
            ${apiKey ? html`
              <div class="secret-row">
                <div>
                  <div class="field-label">${t("esphome.fingerprintSecurity.output.savedApiKey")}</div>
                  <div class="secret-value">${apiKey}</div>
                  <div class="field-help">${t("esphome.fingerprintSecurity.output.savedApiKeyHelp")}</div>
                </div>
                <rubise-button outlined @click=${() => this._copyText(apiKey, "api-key")}>
                  ${this._copiedTarget === "api-key" ? t("esphome.fingerprintSecurity.output.copied") : t("esphome.fingerprintSecurity.output.copyKey")}
                </rubise-button>
              </div>
            ` : ""}
            ${stageOne && stageTwo ? html`
              <div class="stage-card">
                <strong>${t("esphome.fingerprintSecurity.output.stageOneTitle")}</strong>
                <div class="field-help">${t("esphome.fingerprintSecurity.output.stageOneHelp")}</div>
                <div class="actions">
                  <rubise-button outlined .disabled=${!ok} @click=${() => this._copyText(stageOne.yaml, "stage-1")}>
                    <ha-icon icon="mdi:content-copy" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                    ${this._copiedTarget === "stage-1" ? t("esphome.fingerprintSecurity.output.copied") : t("esphome.fingerprintSecurity.output.copyStageOne")}
                  </rubise-button>
                  <rubise-button outlined .disabled=${!ok} @click=${() => this._downloadText(stageOne.yaml, stageOne.filename)}>
                    <ha-icon icon="mdi:download" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                    ${t("esphome.fingerprintSecurity.output.downloadStageOne")}
                  </rubise-button>
                </div>
                <pre><code>${stageOne.yaml}</code></pre>
              </div>
              <label class="stage-acknowledgement">
                <ha-checkbox
                  .checked=${this._fingerprintStageOneAcknowledged}
                  @change=${event => { this._fingerprintStageOneAcknowledged = event.target.checked; }}
                ></ha-checkbox>
                <span>${t("esphome.fingerprintSecurity.output.stageOneAck")}</span>
              </label>
              <div class="stage-card ${this._fingerprintStageOneAcknowledged ? "" : "locked"}">
                <strong>${t("esphome.fingerprintSecurity.output.stageTwoTitle")}</strong>
                <div class="field-help">${t("esphome.fingerprintSecurity.output.stageTwoHelp")}</div>
                <div class="actions">
                  <rubise-button outlined .disabled=${!ok || !this._fingerprintStageOneAcknowledged} @click=${() => this._copyText(stageTwo.yaml, "stage-2")}>
                    <ha-icon icon="mdi:content-copy" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                    ${this._copiedTarget === "stage-2" ? t("esphome.fingerprintSecurity.output.copied") : t("esphome.fingerprintSecurity.output.copyStageTwo")}
                  </rubise-button>
                  <rubise-button outlined .disabled=${!ok || !this._fingerprintStageOneAcknowledged} @click=${() => this._downloadText(stageTwo.yaml, stageTwo.filename)}>
                    <ha-icon icon="mdi:download" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                    ${t("esphome.fingerprintSecurity.output.downloadStageTwo")}
                  </rubise-button>
                </div>
                ${this._fingerprintStageOneAcknowledged
                  ? html`<pre><code>${stageTwo.yaml}</code></pre>`
                  : html`<div class="hint">${t("esphome.fingerprintSecurity.output.stageTwoLocked")}</div>`}
              </div>
            ` : html`
              <div class="actions">
                <rubise-button outlined .disabled=${!ok} @click=${() => this._copyText(this._yaml, "main")}>
                  <ha-icon icon="mdi:content-copy" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                  ${this._copiedTarget === "main" ? t("esphome.fingerprintSecurity.output.copied") : t("esphome.fingerprintSecurity.output.copyYaml")}
                </rubise-button>
                <rubise-button outlined .disabled=${!ok} @click=${() => this._downloadText(this._yaml)}>
                  <ha-icon icon="mdi:download" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                  ${t("esphome.fingerprintSecurity.output.download")}
                </rubise-button>
              </div>
              <pre><code>${this._yaml}</code></pre>
            `}
            ${this._secretsYaml ? html`
              <div class="summary">
                <strong>${t("esphome.builder.generatedSecrets")}</strong><br>
                ${t("esphome.builder.generatedSecretsHelp")}
              </div>
              <div class="actions">
                <rubise-button outlined @click=${() => this._copyText(this._secretsYaml, "secrets")}>
                  <ha-icon icon="mdi:content-copy" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                  ${this._copiedTarget === "secrets" ? t("esphome.builder.copied") : t("esphome.builder.copySecrets")}
                </rubise-button>
                <rubise-button outlined @click=${() => this._downloadText(this._secretsYaml, "secrets.yaml")}>
                  <ha-icon icon="mdi:download" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
                  ${t("esphome.builder.downloadSecrets")}
                </rubise-button>
              </div>
              <pre><code>${this._secretsYaml}</code></pre>
            ` : ""}
          ` : html`
            <div class="hint">${t("esphome.builder.noYamlUntilValid")}</div>
          `}
        </div>
      </ha-card>
    `;
  }

  render() {
    if (this.t) activeTranslator = this.t;
    const t = this.t || ((key) => key);
    return html`
      ${this._error ? html`<ha-alert alert-type="error" .title=${t("common.error")}>${this._error}</ha-alert>` : ""}
      ${this._status ? html`<ha-alert alert-type="info">${this._status}</ha-alert>` : ""}

      <ha-card>
        <div class="section-title">${t("esphome.yamlBuilder")}</div>
        <div class="intro">
          ${t("esphome.builder.intro")}
        </div>
        <ha-alert class="guideline" alert-type="info" .title=${t("esphome.builder.guidelineTitle")}>
          ${t("esphome.builder.guidelineNotice")}
        </ha-alert>
        <div class="toolbar">
          <div class="hint">${t("esphome.builder.toolbarHint")}</div>
          <rubise-button raised @click=${this._openAdd}>
            <ha-icon icon="mdi:plus" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>
            ${t("esphome.builder.addModule")}
          </rubise-button>
        </div>
        ${this._loading
          ? html`<div class="empty"><ha-circular-progress active></ha-circular-progress></div>`
          : this._renderModules()}
      </ha-card>

      ${this._renderPreview()}
      ${this._renderDialog()}
    `;
  }
}

if (!customElements.get("ha-alarm-esphome-builder")) {
  customElements.define("ha-alarm-esphome-builder", HomeAlarmESPHomeBuilder);
}
