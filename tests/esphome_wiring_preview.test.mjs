import assert from "node:assert/strict";
import test from "node:test";
import { boardLayouts, buildWiringModel, chipOf, fixAll, fixFor, placedFields, movesFor, partsList, pinChoices } from "../custom_components/home_alarm/www/home_alarm/components/esphome_wiring_model.js";
import { renderWiringSvg } from "../custom_components/home_alarm/www/home_alarm/components/esphome_wiring_svg.js";

const text = key => key;
const i2c = { bus_type: "i2c", label: "OLED", width: 128, height: 64 };
const spi = { ...i2c, bus_type: "spi" };
const base = {
  keypad_row_gpios: ["GPIO13", "GPIO14", "GPIO27", "GPIO26"], keypad_col_gpios: ["GPIO25", "GPIO33", "GPIO32", "GPIO23"],
  i2c_sda_gpio: "GPIO21", i2c_scl_gpio: "GPIO22", led_red_gpio: "GPIO16", led_green_gpio: "GPIO17", led_blue_gpio: "GPIO18",
};
const model = (cfg = {}, extra = {}) => buildWiringModel({ type: "alarm_panel", cfg: { ...base, ...cfg }, display: i2c, text, ...extra });
const keys = m => m.issues.map(issue => issue.key);

test("the default panel has no problems and every wire is drawn", () => {
  const m = model();
  assert.deepEqual(keys(m), []);
  const { svg } = renderWiringSvg(m);
  m.connections.forEach(c => assert.ok(svg.includes(`<g class="conn" data-conn="${c.key}"`), c.key));
  assert.equal(svg.match(/<clipPath/g).length, 1);
  assert.ok(!/NaN|undefined/.test(svg));
});

test("a pin used by two settings is a conflict, a shared SPI bus is not", () => {
  assert.deepEqual(keys(model({ led_red_gpio: "GPIO13" })), ["wiringIssueConflict"]);
  const shared = model({
    keypad_enabled: false, led_enabled: false, rc522_enabled: true, rc522_cs_gpio: "GPIO27",
    spi_clk_gpio: "GPIO18", spi_mosi_gpio: "GPIO23", spi_miso_gpio: "GPIO19", display_cs_gpio: "GPIO25", display_dc_gpio: "GPIO26",
  }, { display: spi });
  assert.deepEqual(keys(shared), []);
});

test("missing, input-only, flash and start-up pins are reported", () => {
  assert.deepEqual(keys(model({ led_red_gpio: "" })), ["wiringIssueMissing"]);
  assert.deepEqual(keys(model({ led_red_gpio: "GPIO34" })), ["wiringIssueInputOnly"]);
  assert.deepEqual(keys(model({ keypad_col_gpios: ["GPIO34", "GPIO33", "GPIO32", "GPIO23"] })), ["wiringIssueNoPull"]);
  assert.deepEqual(keys(model({ led_red_gpio: "GPIO6" })), ["wiringIssueFlash"]);
  assert.deepEqual(keys(model({ led_red_gpio: "GPIO15" })), ["wiringIssueBoot"]);
});

test("GPIO0 exists on the 38-pin board only", () => {
  assert.ok(keys(model({ led_red_gpio: "GPIO0" })).includes("wiringIssueNotOnBoard"));
  assert.ok(!keys(model({ led_red_gpio: "GPIO0" }, { layoutId: "38" })).includes("wiringIssueNotOnBoard"));
});

test("each known board exposes every GPIO once", () => {
  for (const preset of ["esp32dev", "nodemcu-32s", "wemos_d1_mini32"]) for (const layout of boardLayouts({ preset })) {
    const pins = [layout.left, layout.leftInner, layout.rightInner, layout.right].flat().filter(Boolean);
    const gpios = pins.filter(pin => pin.startsWith("GPIO"));
    assert.equal(pins.length, layout.pinCount);
    assert.equal(new Set(gpios).size, gpios.length);
  }
});

test("an unknown board lists the pins in use and only gets the rules of its chip", () => {
  const m = model({ led_red_gpio: "GPIO15" }, { board: { manual_board: "some-p4-board" } });
  assert.deepEqual(keys(m), []);
  assert.ok(m.layout.generic && renderWiringSvg(m).svg.includes(">GPIO15<"));
});

test("typed board ids get their own drawing", () => {
  const drawn = { "esp32-s3-devkitc-1": [44, 36], "esp32-c3-devkitm-1": [30, 15], "esp32-c3-devkitc-02": [30, 15], "esp32-c6-devkitc-1": [32, 23], lolin_s2_mini: [32, 27], seeed_xiao_esp32c3: [14, 11], seeed_xiao_esp32s3: [14, 11] };
  for (const [manual_board, [pinCount, gpioCount]] of Object.entries(drawn)) {
    const layouts = boardLayouts({ preset: "esp32dev", manual_board });
    assert.equal(layouts[0].pinCount, pinCount, manual_board);
    for (const layout of layouts) {
      const pins = [layout.left, layout.leftInner, layout.rightInner, layout.right].flat().filter(Boolean);
      const gpios = pins.filter(pin => pin.startsWith("GPIO"));
      assert.equal(pins.length, layout.pinCount, layout.id);
      assert.equal(new Set(gpios).size, gpios.length, layout.id);
      if (layout === layouts[0]) assert.equal(gpios.length, gpioCount, layout.id);
      const { svg } = renderWiringSvg(model({}, { board: { manual_board }, layoutId: layout.id }));
      assert.ok(!/NaN|undefined/.test(svg), layout.id);
    }
  }
  assert.deepEqual(boardLayouts({ manual_board: "constructor" }), []);
});

test("pins that are ordinary on a newer chip are offered there", () => {
  const nets = manual_board => pinChoices(model({}, { board: { manual_board } }), "keypad.r0").map(c => c.net);
  for (const net of ["GPIO6", "GPIO10", "GPIO41"]) assert.ok(nets("esp32-s3-devkitc-1").includes(net), net);
  for (const net of ["GPIO0", "GPIO8"]) assert.ok(!nets("esp32dev").includes(net), net);
  assert.ok(nets("esp32-c3-devkitm-1").includes("GPIO10"));
});

test("a board from the list behaves like the same id typed by hand", () => {
  assert.equal(boardLayouts({ preset: "lolin_s2_mini" }), boardLayouts({ preset: "esp32dev", manual_board: "LOLIN_S2_mini" }));
  assert.equal(boardLayouts({})[0].id, "30");
  assert.equal(chipOf({}), "ESP32");
  assert.equal(chipOf({ manual_board: "some-esp32s3-board" }), "ESP32-S3");
});

test("fix all moves every misplaced wire once, each to its own pin", () => {
  const board = { preset: "esp32-s3-devkitc-1" };
  const before = model({ led_red_gpio: "GPIO13" }, { board });
  const moves = fixAll(before);
  assert.equal(new Set(moves.map(move => move.net)).size, moves.length);
  assert.equal(new Set(moves.map(move => move.field)).size, moves.length);
  const after = model(apply({ led_red_gpio: "GPIO13" }, moves), { board });
  assert.deepEqual(after.issues.filter(issue => issue.level === "error"), []);
});

test("the parts list counts what the plan needs", () => {
  const m = model({ speaker_enabled: true, speaker_gpio: "GPIO4", speaker_voltage: "5v" });
  const count = Object.fromEntries(partsList(m, { wires: 21, rails: 1, board: "X" }).map(item => [item.id, item.count]));
  assert.deepEqual(count, {
    board: 1, keypad: 1, display: 1, wiringNeedRgbCathode: 1, wiringNeedBuzzer5: 1, wiringNeedTransistor: 1, wiringNeedBaseResistor: 1,
    wiringNeedLedResistor: 3, wiringNeedBreadboard: 1, wiringNeedWires: 21, wiringNeedUsb: 1,
  });
  const relay = partsList(buildWiringModel({ type: "relay", cfg: {}, text }), { wires: 3 }).map(item => item.id);
  assert.deepEqual(relay, ["board", "receiver", "wiringNeedWires", "wiringNeedUsb"]);
});

test("fingerprint TX goes to the board's RX pin and its supply is left to the user", () => {
  const m = model({ fingerprint_enabled: true, fingerprint_uart_tx_gpio: "GPIO19", fingerprint_uart_rx_gpio: "GPIO4" });
  const net = key => m.connections.find(c => c.key === key);
  assert.equal(net("fingerprint.tx").net, "GPIO4");
  assert.equal(net("fingerprint.rx").net, "GPIO19");
  assert.equal(net("fingerprint.vcc").choice, "3V3 / 5V");
});

test("names typed by the user cannot add markup to the picture", () => {
  const { svg } = renderWiringSvg(model({ display_messages: { startup_title: "<img src=x>" } }), { name: "<script>" });
  assert.ok(!svg.includes("<script>") && !svg.includes("<img"));
});

const apply = (cfg, moves) => {
  const next = structuredClone({ ...base, ...cfg });
  moves.forEach(({ field, net }) => {
    const [, kind, index] = field.match(/^(keypad_row|keypad_col)_(\d)$/) || [];
    if (kind) next[`${kind}_gpios`][index] = net; else next[field] = net;
  });
  return next;
};

test("a fix removes its problem and never adds an error", () => {
  for (const cfg of [{ led_red_gpio: "" }, { led_red_gpio: "GPIO13" }, { led_red_gpio: "GPIO34" }, { led_red_gpio: "GPIO6" }, { led_red_gpio: "GPIO0" }, { led_red_gpio: "GPIO15" }]) {
    const before = model(cfg);
    const moves = fixFor(before, before.issues[0]);
    assert.ok(moves, JSON.stringify(cfg));
    assert.deepEqual(keys(model(apply(cfg, moves))), [], JSON.stringify(cfg));
  }
});

test("a conflict moves the second user and leaves the first one wired", () => {
  const m = model({ led_red_gpio: "GPIO13" });
  assert.deepEqual(fixFor(m, m.issues[0]).map(move => move.field), ["led_red_gpio"]);
});

test("pins offered for a wire suit it, and taken pins swap", () => {
  const m = model();
  const states = Object.fromEntries(pinChoices(m, "keypad.r0").map(c => [c.net, c.state]));
  assert.equal(states.GPIO4, "free");
  assert.equal(states.GPIO15, "caution");
  assert.equal(states.GPIO21, "swap");
  for (const net of ["GPIO13", "GPIO34", "GPIO6", "GPIO0"]) assert.equal(states[net], undefined, net);
  assert.deepEqual(movesFor(m, "keypad.r0", "GPIO21"), [{ field: "keypad_row_0", net: "GPIO21" }, { field: "i2c_sda_gpio", net: "GPIO13" }]);
  assert.deepEqual(movesFor(m, "keypad.r0", "GPIO34"), []);
});

test("every wired setting is known, so saving can leave it alone", () => {
  const fields = placedFields(model({ led_blue_gpio: "", action_buttons_enabled: true, action_buttons: [{ id: "a", gpio: "GPIO4" }] }));
  for (const field of ["keypad_row_0", "keypad_col_3", "i2c_sda_gpio", "led_red_gpio", "action_button_1"]) assert.ok(fields.includes(field), field);
  assert.ok(!fields.includes("led_blue_gpio"));
});

test("the T-Display keeps its screen pins and needs no screen wires", () => {
  const cfg = { display_preset: "st7789v_ttgo_135x240" };
  const before = model(cfg, { display: spi });
  assert.equal(before.issues[0].key, "wiringIssueBuiltIn");
  let current = apply(cfg, fixFor(before, before.issues[0]));
  for (let round = 0; round < 10; round += 1) {
    const m = model(current, { display: spi });
    const issue = m.issues.find(item => item.level === "error");
    if (!issue) break;
    current = apply(current, fixFor(m, issue));
  }
  const done = model(current, { display: spi });
  assert.deepEqual(done.issues.filter(issue => issue.level === "error"), []);
  assert.equal(current.spi_clk_gpio, "GPIO18");
  assert.ok(!renderWiringSvg(done).svg.includes('class="conn" data-conn="display.'));
});

test("parts that share a power pin are fed by one rail wire", () => {
  const m = model({ rc522_enabled: true, rc522_cs_gpio: "GPIO4", spi_clk_gpio: "GPIO18", spi_mosi_gpio: "GPIO23", spi_miso_gpio: "GPIO19" });
  const { rails, feeds, sources } = renderWiringSvg(m);
  assert.ok(rails.some(rail => rail.net === "3V3"));
  // Every power wire ends at a board pin or on a rail, and no board pin takes two of them.
  const direct = m.connections.filter(c => c.kind === "power" && !feeds.get(c.key)).map(c => c.key);
  const ends = [...direct, ...rails.filter(rail => !rail.fromRail).map(rail => rail.key)].map(key => sources.get(key));
  assert.ok(ends.every(Boolean));
  assert.equal(new Set(ends).size, ends.length);
});

test("a pin typed with a space is the same pin the server reads", () => {
  assert.deepEqual(keys(model({ led_red_gpio: "GPIO 4" })), []);
  assert.ok(model({ led_red_gpio: "gpio 4" }).connections.some(c => c.net === "GPIO4"));
});
