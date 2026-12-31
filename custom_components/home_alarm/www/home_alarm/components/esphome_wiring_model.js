export {};

// What the wiring preview knows, without any drawing: which part pin goes to
// which board pin, where that pin sits on the real board, and what is wrong
// with the plan. Pure functions, so tests can run them without a browser.

const G = n => `GPIO${n}`;

// Pin order from the antenna end down to the USB end, board seen from above.
// `inner` columns are the second, inside row of holes on the D1 Mini32.
const SERIAL_SILK = { [G(36)]: "VP", [G(39)]: "VN", [G(1)]: "TX", [G(3)]: "RX" };
// `silk`: what the board has printed at a pin when that is not its GPIO number.
const DEVKIT_30 = {
  id: "30", chip: "ESP32", pinCount: 30, silk: { ...SERIAL_SILK, "5V": "VIN" },
  left: ["EN", G(36), G(39), G(34), G(35), G(32), G(33), G(25), G(26), G(27), G(14), G(12), G(13), "GND", "5V"],
  right: [G(23), G(22), G(1), G(3), G(21), G(19), G(18), G(5), G(17), G(16), G(4), G(2), G(15), "GND", "3V3"],
};
// Espressif ESP32-DevKitC V4 user guide, headers J2 and J3.
const DEVKIT_38 = {
  id: "38", chip: "ESP32", pinCount: 38,
  silk: { ...SERIAL_SILK, [G(6)]: "CLK", [G(7)]: "D0", [G(8)]: "D1", [G(9)]: "D2", [G(10)]: "D3", [G(11)]: "CMD" },
  left: ["3V3", "EN", G(36), G(39), G(34), G(35), G(32), G(33), G(25), G(26), G(27), G(14), G(12), "GND", G(13), G(9), G(10), G(11), "5V"],
  right: ["GND", G(23), G(22), G(1), G(3), G(21), "GND", G(19), G(18), G(5), G(17), G(16), G(4), G(0), G(2), G(15), G(8), G(7), G(6)],
};
// Pin labels from the RIOT-OS drawing of the MH-ET LIVE MiniKit, the design these boards copy.
const D1_MINI32 = {
  id: "d1", chip: "ESP32", pinCount: 40,
  silk: {
    [G(36)]: "SVP", [G(39)]: "SVN", [G(1)]: "TXD", [G(3)]: "RXD", [G(12)]: "TDI", [G(13)]: "TCK", [G(14)]: "TMS", [G(15)]: "TD0",
    [G(6)]: "CLK", [G(7)]: "SD0", [G(8)]: "SD1", [G(9)]: "SD2", [G(10)]: "SD3", [G(11)]: "CMD", EN: "RST", "5V": "VCC",
  },
  left: ["GND", "NC", G(39), G(35), G(33), G(34), G(14), "NC", G(9), G(11)],
  leftInner: ["EN", G(36), G(26), G(18), G(19), G(23), G(5), "3V3", G(13), G(10)],
  rightInner: [G(1), G(3), G(22), G(21), G(17), G(16), "GND", "5V", G(15), G(7)],
  right: ["GND", G(27), G(25), G(32), G(12), G(4), G(0), G(2), G(8), G(6)],
};

// LilyGO TTGO T-Display V1.1 pin map. The screen is part of the board, so its
// pins are fixed and most of them never reach the edge.
const T_DISPLAY = {
  id: "ttgo", chip: "ESP32", name: "T-Display", pinCount: 24, screen: true,
  left: ["GND", "GND", G(21), G(22), G(17), G(2), G(15), G(13), G(12), "GND", "GND", "3V3"],
  right: ["3V3", G(36), G(37), G(38), G(39), G(32), G(33), G(25), G(26), G(27), "GND", "5V"],
  screenPins: {
    spi_clk_gpio: G(18), spi_mosi_gpio: G(19), display_cs_gpio: G(5),
    display_dc_gpio: G(16), display_reset_gpio: G(23), display_backlight_gpio: G(4),
  },
};

// Espressif user guides, headers J1 and J3 of each board (esp-dev-kits repository).
const g = (...list) => list.map(item => (typeof item === "number" ? G(item) : item));
const S3_DEVKITC = {
  id: "s3-devkitc-1", chip: "ESP32-S3", module: "WROOM-1", name: "DevKitC-1", pinCount: 44,
  silk: { EN: "RST", [G(43)]: "TX", [G(44)]: "RX" },
  left: g("3V3", "3V3", "EN", 4, 5, 6, 7, 15, 16, 17, 18, 8, 3, 46, 9, 10, 11, 12, 13, 14, "5V", "GND"),
  right: g("GND", 43, 44, 1, 2, 42, 41, 40, 39, 38, 37, 36, 35, 0, 45, 48, 47, 21, 20, 19, "GND", "GND"),
};
const C3_DEVKITM = {
  id: "c3-devkitm-1", chip: "ESP32-C3", module: "MINI-1", name: "DevKitM-1", pinCount: 30,
  silk: { EN: "RST", [G(21)]: "TX", [G(20)]: "RX" },
  left: g("GND", "3V3", "3V3", 2, 3, "GND", "EN", "GND", 0, 1, 10, "GND", "5V", "5V", "GND"),
  right: g("GND", 21, 20, "GND", 9, 8, "GND", 7, 6, 5, 4, "GND", 18, 19, "GND"),
};
const C3_DEVKITC = {
  id: "c3-devkitc-02", chip: "ESP32-C3", module: "WROOM-02", name: "DevKitC-02", pinCount: 30,
  silk: { EN: "RST", [G(21)]: "TX", [G(20)]: "RX" },
  left: g("GND", "3V3", "3V3", "EN", "GND", 4, 5, 6, 7, "GND", 8, 9, "5V", "5V", "GND"),
  right: g("GND", 0, 1, 2, 3, "GND", 10, "GND", 20, 21, "GND", 18, 19, "GND", "GND"),
};
const C6_DEVKITC = {
  id: "c6-devkitc-1", chip: "ESP32-C6", module: "WROOM-1", name: "DevKitC-1", pinCount: 32,
  silk: { EN: "RST", [G(16)]: "TX", [G(17)]: "RX" },
  left: g("3V3", "EN", 4, 5, 6, 7, 0, 1, 8, 10, 11, 2, 3, "5V", "GND", "NC"),
  right: g("GND", 16, 17, 15, 23, 22, 21, 20, 19, 18, 9, "GND", 13, 12, "GND", "NC"),
};
// WEMOS picture of the S2 mini V1.0.0.
const S2_MINI = {
  id: "s2-mini", chip: "ESP32-S2", module: "S2 mini", name: "S2 mini", pinCount: 32, nativeUsb: true, silk: { "5V": "VBUS" },
  left: g("EN", 3, 5, 7, 9, 11, 12, "3V3"), leftInner: g(1, 2, 4, 6, 8, 10, 13, 14),
  rightInner: g(40, 38, 36, 34, 21, 17, "GND", 15), right: g(39, 37, 35, 33, 18, 16, "GND", "5V"),
};
// Small boards whose own USB socket sits at the end where makers draw the top, so
// their pictures (SuperMini, Seeed XIAO) are turned around here: USB at the bottom.
const C3_SUPERMINI = {
  id: "c3-supermini", chip: "ESP32-C3", name: "SuperMini", pinCount: 16, compact: true, nativeUsb: true,
  silk: { [G(21)]: "TX", [G(20)]: "RX" },
  left: g(21, 20, 10, 9, 8, 7, 6, 5), right: g(0, 1, 2, 3, 4, "3V3", "GND", "5V"),
};
const XIAO_C3 = {
  id: "xiao-c3", chip: "ESP32-C3", name: "XIAO", pinCount: 14, compact: true, nativeUsb: true,
  silk: { [G(20)]: "D7", [G(8)]: "D8", [G(9)]: "D9", [G(10)]: "D10", [G(21)]: "D6", [G(7)]: "D5", [G(6)]: "D4", [G(5)]: "D3", [G(4)]: "D2", [G(3)]: "D1", [G(2)]: "D0" },
  left: g(20, 8, 9, 10, "3V3", "GND", "5V"), right: g(21, 7, 6, 5, 4, 3, 2),
};
const XIAO_S3 = {
  id: "xiao-s3", chip: "ESP32-S3", name: "XIAO", pinCount: 14, compact: true, nativeUsb: true,
  silk: { [G(44)]: "D7", [G(7)]: "D8", [G(8)]: "D9", [G(9)]: "D10", [G(43)]: "D6", [G(6)]: "D5", [G(5)]: "D4", [G(4)]: "D3", [G(3)]: "D2", [G(2)]: "D1", [G(1)]: "D0" },
  left: g(44, 7, 8, 9, "3V3", "GND", "5V"), right: g(43, 6, 5, 4, 3, 2, 1),
};

// ESPHome board ids, picked from the list or typed by hand. The SuperMini has no id of its own and is
// normally set up as an esp32-c3-devkitm-1.
const BOARDS = {
  esp32dev: [DEVKIT_30, DEVKIT_38], "esp32doit-devkit-v1": [DEVKIT_30, DEVKIT_38],
  "nodemcu-32s": [DEVKIT_38], wemos_d1_mini32: [D1_MINI32],
  "esp32-s3-devkitc-1": [S3_DEVKITC], "esp32-c3-devkitm-1": [C3_DEVKITM, C3_SUPERMINI], "esp32-c3-devkitc-02": [C3_DEVKITC],
  "esp32-c6-devkitc-1": [C6_DEVKITC], lolin_s2_mini: [S2_MINI], seeed_xiao_esp32c3: [XIAO_C3], seeed_xiao_esp32s3: [XIAO_S3],
};

// What each chip does with its pins, from the Espressif datasheets. `spare`:
// start-up pins that a fix may use when nothing better is left, least troublesome first.
const RULES = {
  ESP32: { flash: [6, 7, 8, 9, 10, 11], boot: [0, 2, 5, 12, 15], console: [1, 3], inputOnly: [34, 35, 36, 37, 38, 39], never: [0, 37, 38], spare: [15, 2, 5, 12] },
  "ESP32-S2": { flash: [26, 27, 28, 29, 30, 31, 32], boot: [0, 45, 46], console: [43, 44], usb: [19, 20], inputOnly: [46], never: [0, 45, 46], spare: [] },
  "ESP32-S3": { flash: [26, 27, 28, 29, 30, 31, 32], boot: [0, 3, 45, 46], console: [43, 44], usb: [19, 20], octal: [35, 36, 37], never: [0, 45, 46], spare: [3] },
  "ESP32-C3": { flash: [11, 12, 13, 14, 15, 16, 17], boot: [2, 8, 9], console: [20, 21], usb: [18, 19], never: [9], spare: [2, 8] },
  "ESP32-C6": { flash: [24, 25, 26, 27, 28, 29, 30], boot: [4, 5, 8, 9, 15], console: [16, 17], usb: [12, 13], never: [9], spare: [15, 5, 4, 8] },
};
const NO_RULES = { flash: [], boot: [], console: [], never: [], spare: [] };

const boardId = board => String(board.manual_board || "").trim().toLowerCase() || board.preset || "esp32dev";

export function chipOf(board = {}) {
  const known = Object.hasOwn(BOARDS, boardId(board)) && BOARDS[boardId(board)];
  if (known) return known[0].chip;
  const match = boardId(board).match(/(?:^|[^a-z0-9]|esp32)(s2|s3|c2|c3|c5|c6|c61|h2|p4)(?!\d)/i);
  return match ? `ESP32-${match[1].toUpperCase()}` : "ESP32";
}

export const usesTDisplay = ({ type, cfg = {}, board = {} }) => type !== "relay" && chipOf(board) === "ESP32"
  && (type === "state_checker" || cfg.display_enabled !== false) && cfg.display_preset === "st7789v_ttgo_135x240";

export function boardLayouts(board = {}, tDisplay = false) {
  if (tDisplay) return [T_DISPLAY, ...boardLayouts(board)];
  const id = boardId(board);
  return Object.hasOwn(BOARDS, id) ? BOARDS[id] : board.manual_board ? [] : BOARDS.esp32dev;
}

export function layoutHas(layout, net) {
  return ["left", "leftInner", "rightInner", "right"].some(side => (layout[side] || []).includes(net));
}

// A board whose real pin order is unknown: list the pins in use, nothing more.
function genericLayout(connections, name) {
  const gpios = [...new Set(connections.map(c => c.net).filter(net => /^GPIO\d+$/.test(net || "")))]
    .sort((a, b) => Number(a.slice(4)) - Number(b.slice(4)));
  const half = Math.ceil(gpios.length / 2);
  return {
    id: "generic", chip: name, pinCount: 0, generic: true,
    left: ["3V3", ...gpios.slice(0, half), "GND"],
    right: ["5V", ...gpios.slice(half), "GND"],
  };
}

export function normalizeGpio(value) {
  const match = String(value ?? "").replace(/ /g, "").trim().match(/^(?:GPIO)?(\d{1,2})$/i);
  return match ? G(Number(match[1])) : "";
}

const signal = (id, label, value, field, extra = {}) =>
  ({ id, label, net: normalizeGpio(value), field, kind: "signal", ...extra });
const power = (id, label, net) => ({ id, label, net, kind: "power" });
const input = { input: true };
// Inputs that rely on the pull resistor inside the ESP32.
const pulled = { input: true, pull: true };

function displayPart(cfg, display, text, layout) {
  if (layout?.screen) {
    const pin = (id, label, field) => ({ ...signal(id, label, cfg[field], field), kind: "builtin" });
    return {
      id: "display", builtin: true, title: display.label || text("display"),
      artData: { message: (cfg.display_messages || {}).startup_title || "" },
      pins: [
        pin("clk", "CLK", "spi_clk_gpio"), pin("mosi", "MOSI", "spi_mosi_gpio"), pin("cs", "CS", "display_cs_gpio"),
        pin("dc", "DC", "display_dc_gpio"), pin("rst", "RST", "display_reset_gpio"), pin("bl", "BL", "display_backlight_gpio"),
      ],
    };
  }
  const pins = [power("gnd", "GND", "GND"), power("vcc", "VCC", "3V3")];
  if (display.bus_type === "i2c") {
    pins.push(signal("scl", "SCL", cfg.i2c_scl_gpio, "i2c_scl_gpio"), signal("sda", "SDA", cfg.i2c_sda_gpio, "i2c_sda_gpio"));
  } else {
    pins.push(
      signal("clk", "CLK", cfg.spi_clk_gpio, "spi_clk_gpio"),
      signal("mosi", "MOSI", cfg.spi_mosi_gpio, "spi_mosi_gpio"),
      signal("cs", "CS", cfg.display_cs_gpio, "display_cs_gpio"),
      signal("dc", "DC", cfg.display_dc_gpio, "display_dc_gpio"),
    );
  }
  if (cfg.display_reset_gpio) pins.push(signal("rst", "RST", cfg.display_reset_gpio, "display_reset_gpio"));
  if (cfg.display_backlight_gpio) pins.push(signal("bl", "BL", cfg.display_backlight_gpio, "display_backlight_gpio"));
  return {
    id: "display", art: "display", title: display.label || text("display"), pins,
    artData: { width: display.width || 128, height: display.height || 64, message: (cfg.display_messages || {}).startup_title || "" },
  };
}

function keypadPart(cfg, order, text) {
  const count = cfg.keypad_size === "3x3" ? 3 : 4;
  const row = i => signal(`r${i}`, `R${i + 1}`, (cfg.keypad_row_gpios || [])[i], `keypad_row_${i}`);
  const col = i => signal(`c${i}`, `C${i + 1}`, (cfg.keypad_col_gpios || [])[i], `keypad_col_${i}`, pulled);
  const range = Array.from({ length: count }, (_, i) => i);
  const pins = order === "columns_first" ? [...range.map(col), ...range.map(row)] : [...range.map(row), ...range.map(col)];
  pins.forEach((pin, i) => { pin.label = `${i + 1} · ${pin.label}`; });
  return {
    id: "keypad", art: "keypad", title: text("keypadWithSize", { size: cfg.keypad_size || "4x4" }),
    subtitle: text("connectorShort", { order: text(order === "columns_first" ? "columnsFirst" : "rowsFirst") }),
    pins, artData: { count },
  };
}

function ledPart(cfg, singleLeds, text) {
  const type = cfg.led_type || "rgb_common_cathode";
  if (type === "single") {
    const count = Math.max(1, Math.min(3, Number(cfg.single_led_count) || 1));
    const leds = singleLeds.slice(0, count);
    return {
      id: "leds", art: "bulbs", title: text("leds"), subtitle: text("wiringResistor"), wideLabels: true,
      pins: [...leds.map((led, i) => signal(`led${i}`, `LED ${i + 1}`, led.gpio, `single_led_${i}`, { bulb: led.color, resistor: true, stepNote: "wiringResistor" })), power("gnd", "GND", "GND")],
    };
  }
  const anode = type === "rgb_common_anode";
  const channels = cfg.led_enabled_channels || ["red", "green", "blue"];
  return {
    id: "leds", art: "rgb", title: "RGB LED", subtitle: text("wiringResistor"),
    pins: [
      ...["red", "green", "blue"].filter(c => channels.includes(c))
        .map(c => signal(c, c[0].toUpperCase(), cfg[`led_${c}_gpio`], `led_${c}_gpio`, { bulb: c, resistor: true, stepNote: "wiringResistor" })),
      power("com", anode ? "COM +" : "COM −", anode ? "3V3" : "GND"),
    ],
  };
}

function buttonsPart(cfg, text) {
  const buttons = cfg.action_buttons || [];
  const returns = new Set(buttons.map(b => {
    const mode = String(b.mode || "INPUT_PULLUP");
    if (mode === "INPUT_PULLUP") return "GND";
    if (mode === "INPUT_PULLDOWN") return "3V3";
    return b.inverted === false ? "3V3" : "GND";
  }));
  return {
    id: "buttons", art: "buttons", title: text("actionButtons"), wideLabels: true,
    pins: [
      ...buttons.map((b, i) => signal(`b${i}`, b.label || `${i + 1}`, b.gpio, `action_button_${i + 1}`, String(b.mode || "INPUT_PULLUP") === "INPUT" ? input : pulled)),
      ...[...returns].map(net => power(`com_${net}`, net, net)),
    ],
  };
}

function buzzerPart(cfg, text) {
  const five = cfg.speaker_voltage === "5v";
  return {
    id: "buzzer", art: "buzzer", title: text("activeBuzzer"),
    subtitle: text(five ? "n5vActiveBuzzerDriverTransistor" : "n33vActiveBuzzerDirect"),
    ...(five ? { rows: 5 } : {}),
    // The rows line up with the ends of the drawn transistor circuit.
    pins: five ? [
      { ...power("vcc", "5V", "5V"), row: 0 },
      { ...signal("sig", "IN", cfg.speaker_gpio, "speaker_gpio"), row: 2, noteKey: "wiringTransistor" },
      { ...power("gnd", "GND", "GND"), row: 4 },
    ] : [signal("sig", "+", cfg.speaker_gpio, "speaker_gpio"), power("gnd", "−", "GND")],
    artData: { driver: five },
  };
}

const spiPins = cfg => [
  signal("clk", "SCK", cfg.spi_clk_gpio, "spi_clk_gpio"),
  signal("mosi", "MOSI", cfg.spi_mosi_gpio, "spi_mosi_gpio"),
  signal("miso", "MISO", cfg.spi_miso_gpio, "spi_miso_gpio", input),
];
const unused = (id, label) => ({ id, label, net: "", kind: "nc" });

function rc522Part(cfg, text) {
  return {
    id: "rc522", art: "rfid", title: "RC522 RFID", subtitle: text("vcc3v3GndGroundIrq"), artData: { hue: "blue" },
    pins: [
      signal("cs", "SDA/CS", cfg.rc522_cs_gpio, "rc522_cs_gpio"), ...spiPins(cfg), unused("irq", "IRQ"),
      power("gnd", "GND", "GND"),
      cfg.rc522_reset_gpio ? signal("rst", "RST", cfg.rc522_reset_gpio, "rc522_reset_gpio") : unused("rst", "RST"),
      power("vcc", "3.3V", "3V3"),
    ],
  };
}

function pn532Part(cfg, text) {
  return {
    id: "pn532", art: "rfid", title: "PN532 NFC (SPI)", subtitle: text("setHardwareSwitchesJumpersSpi"), artData: { hue: "red" },
    pins: [...spiPins(cfg), signal("cs", "SS/CS", cfg.pn532_cs_gpio, "pn532_cs_gpio"), power("vcc", "VCC", "3V3"), power("gnd", "GND", "GND")],
  };
}

function fingerprintPart(cfg, text) {
  return {
    id: "fingerprint", art: "fingerprint", title: text("fingerprintReader"), subtitle: text("wiringUartCross"),
    pins: [
      // Modules exist for 3.3 V and for 5 V, and the builder does not ask which.
      { id: "vcc", label: "VCC", net: "", kind: "choice", choice: "3V3 / 5V", noteKey: "wiringVoltageChoice" },
      power("gnd", "GND", "GND"),
      signal("tx", "TX", cfg.fingerprint_uart_rx_gpio, "fingerprint_uart_rx_gpio", input),
      signal("rx", "RX", cfg.fingerprint_uart_tx_gpio, "fingerprint_uart_tx_gpio"),
      ...(cfg.fingerprint_sensing_gpio ? [signal("sense", "WAKE", cfg.fingerprint_sensing_gpio, "fingerprint_sensing_gpio", input)] : []),
    ],
  };
}

const SLOT_COLORS = ["red", "green", "blue", "yellow"];

function sensorLedsPart(slots, sensorNames, text) {
  return {
    id: "sensor_leds", art: "bulbs", title: text("sensorLeds"), subtitle: text("wiringResistor"), wideLabels: true,
    pins: [
      ...slots.map((slot, i) => signal(
        `slot${i}`, `${i + 1} · ${sensorNames.get(slot.managed_sensor_id) || slot.managed_sensor_id || text("unassigned")}`,
        slot.gpio, `led_slot_${i}`, { bulb: SLOT_COLORS[i % SLOT_COLORS.length], resistor: true, stepNote: "wiringResistor" },
      )),
      power("gnd", "GND", "GND"),
    ],
  };
}

function partsFor({ type, cfg, display, connectorOrder, singleLeds, slots, sensorNames, text, layout }) {
  if (type === "relay") {
    return [{
      id: "receiver", art: "receiver", title: text("n433MhzRfReceiver"),
      pins: [power("vcc", "VCC", "3V3"), signal("data", "DATA", cfg.rf_gpio || "GPIO4", "rf_gpio", input), power("gnd", "GND", "GND")],
    }];
  }
  if (type === "state_checker") return [displayPart(cfg, display, text, layout), sensorLedsPart(slots, sensorNames, text)];
  return [
    cfg.keypad_enabled !== false && keypadPart(cfg, connectorOrder, text),
    cfg.display_enabled !== false && displayPart(cfg, display, text, layout),
    cfg.led_enabled !== false && ledPart(cfg, singleLeds, text),
    cfg.rc522_enabled && rc522Part(cfg, text),
    cfg.pn532_enabled && pn532Part(cfg, text),
    cfg.fingerprint_enabled && fingerprintPart(cfg, text),
    cfg.action_buttons_enabled && buttonsPart(cfg, text),
    cfg.speaker_enabled === true && buzzerPart(cfg, text),
  ].filter(Boolean);
}

// Boards with their own USB socket do not upload over the serial pins.
const consolePins = (rules, layout) => [...(layout.nativeUsb ? [] : rules.console), ...(rules.usb || [])];

// The same rules as the server's validation, so the picture shows a problem
// while the pins are being chosen instead of after saving.
function findIssues(connections, layout, rules) {
  const issues = [];
  const add = (level, key, net, conns, vars = {}) => issues.push({ level, key, net, conns: conns.map(c => c.key), vars });
  const name = c => `${c.partTitle} (${c.label})`;
  const signals = connections.filter(c => c.field);
  const wired = list => list.filter(c => c.kind === "signal");
  if (layout.screen) {
    const wrong = signals.filter(c => c.kind === "builtin" && c.net !== layout.screenPins[c.field]);
    if (wrong.length) {
      add(wrong.every(c => c.field === "display_backlight_gpio") ? "warning" : "error", "wiringIssueBuiltIn", "", wrong,
        { pins: wrong.map(c => `${c.label} ${layout.screenPins[c.field]}`).join(", ") });
    }
  }
  wired(signals).filter(c => !c.net).forEach(c => add("error", "wiringIssueMissing", "", [c], { pin: name(c) }));
  const byNet = new Map();
  signals.filter(c => c.net).forEach(c => byNet.set(c.net, [...(byNet.get(c.net) || []), c]));
  const shared = { wiringIssueBoot: [], wiringIssueConsole: [], wiringIssueOctal: [] };
  byNet.forEach((conns, net) => {
    const number = Number(net.slice(4));
    // Parts on one SPI bus use the same setting, and that sharing is intended.
    if (new Set(conns.map(c => c.field)).size > 1) {
      add("error", "wiringIssueConflict", net, conns, { pin: net, parts: conns.map(name).join(" + ") });
    }
    if (rules.flash.includes(number)) add("error", "wiringIssueFlash", net, conns, { pin: net });
    else if (!layoutHas(layout, net) && wired(conns).length === conns.length) add("error", "wiringIssueNotOnBoard", net, wired(conns), { pin: net });
    // The input-only pins are also the ones without a pull resistor inside.
    if (rules.inputOnly?.includes(number)) {
      const outputs = conns.filter(c => !c.input);
      const needsPull = conns.filter(c => c.pull);
      if (outputs.length) add("error", "wiringIssueInputOnly", net, outputs, { pin: net, parts: outputs.map(name).join(" + ") });
      if (needsPull.length) add("warning", "wiringIssueNoPull", net, needsPull, { pin: net, parts: needsPull.map(name).join(" + ") });
    }
    if (rules.boot.includes(number)) shared.wiringIssueBoot.push(...wired(conns));
    if (consolePins(rules, layout).includes(number)) shared.wiringIssueConsole.push(...wired(conns));
    if (rules.octal?.includes(number)) shared.wiringIssueOctal.push(...wired(conns));
  });
  // One line for all pins with the same caution.
  Object.entries(shared).forEach(([key, conns]) => {
    if (conns.length) add("warning", key, "", conns, { pins: [...new Set(conns.map(c => c.net))].sort((a, b) => a.slice(4) - b.slice(4)).join(", ") });
  });
  return issues.sort((a, b) => (a.level === b.level ? 0 : a.level === "error" ? -1 : 1));
}

export function buildWiringModel(options) {
  const { board = {}, layoutId = "", text } = options;
  const layouts = boardLayouts(board, usesTDisplay(options));
  const known = layouts.find(item => item.id === layoutId) || layouts[0];
  const parts = partsFor({ singleLeds: [], slots: [], sensorNames: new Map(), connectorOrder: "rows_first", ...options, layout: known });
  const connections = parts.flatMap(part => part.pins.map(pin => {
    pin.key = `${part.id}.${pin.id}`;
    return { ...pin, part: part.id, partTitle: part.title };
  }));
  const layout = known || genericLayout(connections, String(board.manual_board || "").trim());
  const chip = known?.chip || chipOf(board);
  const rules = RULES[chip] || NO_RULES;
  const issues = findIssues(connections, layout, rules);
  const levels = new Map();
  issues.forEach(issue => issue.conns.forEach(key => {
    if (levels.get(key) !== "error") levels.set(key, issue.level);
  }));
  return { parts, connections, layout, layouts, issues, levels, rules };
}

const pinNumber = net => Number(net.slice(4));
const suits = (model, net, conns) => !model.rules.inputOnly?.includes(pinNumber(net)) || conns.every(c => c.input && !c.pull);

// The board pins one wire could move to. `free` pins just work, `caution` pins
// have a second job on the ESP32, and `swap` pins trade places with another wire.
export function pinChoices(model, key, avoid = new Set()) {
  const conn = model.connections.find(c => c.key === key);
  if (!conn || conn.kind !== "signal" || model.layout.generic) return [];
  const mine = model.connections.filter(c => c.field === conn.field);
  if (mine.some(c => c.kind === "builtin")) return [];
  const nets = new Set(["left", "leftInner", "rightInner", "right"].flatMap(side => model.layout[side] || []).filter(net => net.startsWith("GPIO")));
  // `never` on the original ESP32: pins missing from the builder's own lists.
  const { never, flash, boot, octal = [] } = model.rules;
  const second = [...boot, ...octal, ...consolePins(model.rules, model.layout)];
  return [...nets].filter(net => net !== conn.net && !avoid.has(net) && ![...never, ...flash].includes(pinNumber(net)) && suits(model, net, mine))
    .sort((a, b) => pinNumber(a) - pinNumber(b))
    .flatMap(net => {
      const others = model.connections.filter(c => c.field && c.net === net && c.field !== conn.field);
      if (!others.length) return [{ net, state: second.includes(pinNumber(net)) ? "caution" : "free" }];
      const sole = new Set(others.map(c => c.field)).size === 1 && !others.some(c => c.kind === "builtin");
      const clash = model.connections.some(c => c.field && c.net === conn.net && c.field !== conn.field);
      return sole && conn.net && !clash && layoutHas(model.layout, conn.net) && suits(model, conn.net, others)
        ? [{ net, state: "swap", other: others[0] }] : [];
    });
}

export function movesFor(model, key, net) {
  const conn = model.connections.find(c => c.key === key);
  const choice = pinChoices(model, key).find(item => item.net === net);
  if (!choice) return [];
  return [{ field: conn.field, net }, ...(choice.other ? [{ field: choice.other.field, net: conn.net }] : [])];
}

// Pin changes that solve one problem without causing another error, or null when
// the board has no suitable pin left.
export function fixFor(model, issue, taken = new Set()) {
  const conns = issue.conns.map(key => model.connections.find(c => c.key === key));
  if (issue.key === "wiringIssueBuiltIn") return conns.map(c => ({ field: c.field, net: model.layout.screenPins[c.field] }));
  const fixed = new Set(model.connections.filter(c => c.kind === "builtin").map(c => c.field));
  let fields = [...new Set(conns.map(c => c.field))];
  // One user of a shared pin may stay: the built-in screen, or else the first.
  if (issue.key === "wiringIssueConflict") {
    const stays = fields.find(field => fixed.has(field)) || fields[0];
    fields = fields.filter(field => field !== stays);
  }
  const moves = [];
  for (const field of fields) {
    const conn = conns.find(c => c.field === field);
    const choices = pinChoices(model, conn.key, taken);
    const free = choices.find(item => item.state === "free")
      || (issue.level === "error" && model.rules.spare.map(pin => choices.find(item => item.net === G(pin) && item.state === "caution")).find(Boolean));
    if (!free) return null;
    taken.add(free.net);
    moves.push({ field, net: free.net });
  }
  return moves.length ? moves : null;
}

// One set of changes for every error that can be solved, each on a pin of its own.
export function fixAll(model) {
  const taken = new Set();
  const moves = new Map();
  model.issues.filter(issue => issue.level === "error").forEach(issue => {
    const open = { ...issue, conns: issue.conns.filter(key => !moves.has(model.connections.find(c => c.key === key).field)) };
    (open.conns.length ? fixFor(model, open, taken) || [] : []).forEach(({ field, net }) => { moves.set(field, net); taken.add(net); });
  });
  return [...moves].map(([field, net]) => ({ field, net }));
}

// The settings behind every wire that has a pin. After a change on the picture all of
// them count as placed by hand, or saving would plan the untouched wires anew.
export function placedFields(model) {
  return [...new Set(model.connections.filter(c => c.field && c.net).map(c => c.field))];
}

// What to buy or look out for this plan. `names` are texts of the preview; parts
// already have a title of their own.
export function partsList(model, { wires = 0, rails = 0, board = "" } = {}) {
  const list = [{ id: "board", title: board || model.layout.chip, count: 1 }];
  const add = (id, count, extra = {}) => { if (count) list.push({ id, count, ...extra }); };
  let resistors = 0; let loose = rails;
  model.parts.filter(part => !part.builtin).forEach(part => {
    const lights = part.pins.filter(pin => pin.resistor);
    resistors += lights.length;
    if (part.art === "bulbs") add("wiringNeedLed", lights.length);
    else if (part.art === "rgb") add(part.pins.some(pin => pin.net === "3V3") ? "wiringNeedRgbAnode" : "wiringNeedRgbCathode", 1);
    else if (part.art === "buttons") add("wiringNeedButton", part.pins.filter(pin => pin.kind === "signal").length);
    else if (part.art === "buzzer") add(part.artData.driver ? "wiringNeedBuzzer5" : "wiringNeedBuzzer3", 1);
    else list.push({ id: part.id, title: part.title, count: 1 });
    if (["bulbs", "rgb", "buttons"].includes(part.art) || part.artData?.driver) loose += 1;
    if (part.artData?.driver) { add("wiringNeedTransistor", 1); add("wiringNeedBaseResistor", 1); }
  });
  add("wiringNeedLedResistor", resistors);
  const pulls = new Set(model.issues.filter(issue => issue.key === "wiringIssueNoPull").flatMap(issue => issue.conns)).size;
  add("wiringNeedPullResistor", pulls);
  add("wiringNeedBreadboard", loose + pulls ? 1 : 0);
  add("wiringNeedWires", wires);
  add("wiringNeedUsb", 1);
  return list;
}
