export {};

import { getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";
import "./rubise_button.js?v=5";
import { boardLayouts, buildWiringModel, fixAll, fixFor, movesFor, partsList, pinChoices, usesTDisplay } from "./esphome_wiring_model.js?v=6";
import { escapeSvg, fitNote, renderWiringSvg, wireColors } from "./esphome_wiring_svg.js?v=5";

const { LitElement, html, css } = getLit();

// New wording for this preview. A catalog entry under esphome.ui wins, so these
// can move into the language files without touching this component.
const TEXT = {
  wiringIntro: "Point at a wire, a pin or a part to follow it. Tick each connection off as you make it.",
  wiringBoardPins: "Pins on your board",
  wiringPinCount: "{{count}} pins",
  wiringBoardPinsHelp: "Count the pins along both edges of your board and pick the same number here.",
  wiringGenericBoard: "RUBISE does not know where the pins are on this board, so it only lists the ones in use. Go by the names printed on the board.",
  wiringProgress: "{{done}} of {{total}} connected",
  wiringClear: "Clear ticks",
  wiringZoomIn: "Zoom in",
  wiringZoomOut: "Zoom out",
  wiringFit: "Fit to window",
  wiringSave: "Save picture",
  wiringTick: "{{part}}: {{pin}} to {{target}}",
  wiringNotConnected: "Not connected",
  wiringChoosePin: "Choose a pin",
  wiringResistor: "A 220–330 Ω resistor in series with each color",
  wiringUartCross: "TX and RX cross over between module and board",
  wiringVoltageChoice: "Check your module: some need 3.3 V, others 5 V.",
  wiringTransistor: "Use an NPN transistor such as a BC547 or 2N2222. The order of its legs (C, B, E) differs between types, so check yours.",
  wiringRails: "Power rails",
  wiringRail: "{{net}} rail",
  wiringRailHint: "A rail is one long line of a breadboard, or a small connector block. One wire from the board feeds it, and every part that needs {{net}} connects to it.",
  wiringBuiltInScreen: "Built into the board, nothing to connect.",
  wiringMove: "{{pin}} is on {{net}}. Pick a lit pin to move it. Green pins are free. Orange ones are taken by another wire, which then swaps places, or have a second job on the ESP32.",
  wiringMoveMissing: "{{pin}} has no pin yet. Pick one of the lit pins.",
  wiringMoveNone: "No other pin on this board suits {{pin}}.",
  wiringMoveTo: "Move to",
  wiringChoiceSwap: "{{net}}, swap with {{pin}}",
  wiringChoiceCaution: "{{net}}, also used by the ESP32 itself",
  wiringNoFreePin: "No free pin is left for this. Turn off a part, or use a board with more pins.",
  wiringFixAll: "Fix all",
  wiringFixMove: "Move to {{pins}}",
  wiringFixUse: "Use {{pins}}",
  wiringFixScreen: "Use these pins",
  wiringSteps: "Wire it step by step",
  wiringStepsLeave: "Show everything",
  wiringStepCount: "Wire {{step}} of {{total}}",
  wiringStepBack: "Back",
  wiringStepDone: "Done, next",
  wiringStepSkip: "Skip",
  wiringStepPower: "Keep the board unplugged while you connect the wires.",
  wiringStepsFinished: "Everything is connected",
  wiringStepsFinishedHelp: "Before you plug the board in, check once more that no 3V3 or 5V wire touches GND.",
  wiringPlaceLeft: "Left edge of the board, pin {{hole}} from the antenna end",
  wiringPlaceRight: "Right edge of the board, pin {{hole}} from the antenna end",
  wiringPlaceLeftInner: "Left side, inner row, pin {{hole}} from the antenna end",
  wiringPlaceRightInner: "Right side, inner row, pin {{hole}} from the antenna end",
  wiringIssueBuiltIn: "The screen on this board is wired to fixed pins, so the settings must match: {{pins}}.",
  wiringIssueNoPull: "{{pin}} has no pull resistor inside the ESP32, so {{parts}} would need one added by hand.",
  wiringIssueMissing: "{{pin}} has no pin yet.",
  wiringIssueConflict: "{{pin}} is used more than once: {{parts}}.",
  wiringIssueFlash: "{{pin}} belongs to the ESP32's own memory and can't be used.",
  wiringIssueNotOnBoard: "{{pin}} is not among the pins of this board.",
  wiringIssueInputOnly: "{{pin}} can only read signals, so it can't drive {{parts}}.",
  wiringIssueBoot: "The ESP32 also checks these pins when it starts: {{pins}}. If the board won't start with everything connected, move one of them to another pin.",
  wiringIssueConsole: "The USB connection also uses these pins: {{pins}}. Uploading by USB can fail while something is connected to them.",
  wiringIssueOctal: "Boards with extra memory (their module name ends in R8 or R16) use these pins for it: {{pins}}. Check yours before you connect anything there.",
  wiringWhichBoard: "Your board",
  wiringWhichBoardHelp: "Boards with this id come in more than one shape. Pick the one that looks like yours.",
  wiringNeeds: "What you need",
  wiringNeedLed: "LED",
  wiringNeedRgbCathode: "RGB LED, common cathode",
  wiringNeedRgbAnode: "RGB LED, common anode",
  wiringNeedButton: "Push button",
  wiringNeedBuzzer3: "Active buzzer, 3.3 V",
  wiringNeedBuzzer5: "Active buzzer, 5 V",
  wiringNeedTransistor: "NPN transistor, such as a BC547 or 2N2222",
  wiringNeedBaseResistor: "1 kΩ resistor, for the transistor",
  wiringNeedLedResistor: "220–330 Ω resistor, for the LEDs",
  wiringNeedPullResistor: "10 kΩ resistor, for pins without one inside",
  wiringNeedBreadboard: "Breadboard, or a circuit board to solder on",
  wiringNeedWires: "Jumper wires, or a few more",
  wiringNeedUsb: "USB cable that also carries data, not only power",
  wiringPrint: "Print",
  wiringPrintPart: "Part",
  wiringPrintPin: "Pin on the part",
  wiringPrintTarget: "Connects to",
  wiringPrintPlace: "Where to find it",
  wiringPrintCheck: "Check before you connect anything",
  wiringPrintWires: "Connections",
  wiringPrintProblems: "Solve these problems before you connect anything",
};

const read = (key, fallback) => {
  try { return JSON.parse(globalThis.localStorage.getItem(key)) ?? fallback; } catch (_err) { return fallback; }
};
const write = (key, value) => {
  try { globalThis.localStorage.setItem(key, JSON.stringify(value)); } catch (_err) { /* private browsing */ }
};
const LAYOUT_KEY = "rubise-wiring-board-pins";
// Paper is white, whatever theme the panel uses.
const PAPER_VARS = "--w-bg:#fff;--w-card:#fff;--w-border:#9aa3b1;--w-text:#14181f;--w-muted:#5b6472;--w-gnd:#3b424d;--w-danger:#c62828;--w-accent:#0b7fab;--w-font:Roboto,'Segoe UI',sans-serif";
const EXPORT_VARS = ["--w-bg", "--w-card", "--w-border", "--w-text", "--w-muted", "--w-gnd", "--w-danger", "--w-accent", "--w-font"];

class RubiseWiringPreview extends LitElement {
  static properties = {
    // { type, cfg, board, display, connectorOrder, singleLeds, slots, sensorNames }
    plan: { attribute: false },
    t: { attribute: false },
    moduleId: { attribute: false },
    name: { attribute: false },
    boardLabel: { attribute: false },
    help: { attribute: false },
    editable: { attribute: false },
    _layoutId: { state: true },
    _editKey: { state: true },
    _step: { state: true },
    _done: { state: true },
    _full: { state: true },
    _zoom: { state: true },
  };

  static styles = rubiseStyles(css`
    :host { display: block; min-width: 0; }
    .shell { border: 1px solid var(--rubise-border-soft); border-radius: var(--rubise-radius-md); background: var(--rubise-surface); overflow: hidden; }
    .head { display: flex; flex-wrap: wrap; gap: var(--rubise-space-3); align-items: flex-start; justify-content: space-between; padding: var(--rubise-space-4); }
    .head > div:first-child { flex: 1 1 260px; min-width: 0; }
    h3 { margin: 0 0 4px; font: var(--rubise-font-card-title); color: var(--rubise-text); }
    .meta { font: var(--rubise-font-meta); color: var(--rubise-text-2); }
    .layout { display: grid; gap: 4px; justify-items: end; }
    .segments { display: inline-flex; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); overflow: hidden; }
    .segments button { border: 0; background: transparent; color: var(--rubise-text-2); font: var(--rubise-font-label); min-height: 36px; padding: 0 12px; cursor: pointer; }
    .segments button[aria-pressed="true"] { background: var(--rubise-accent-tint-strong); color: var(--rubise-text); }
    .issues { list-style: none; margin: 0; padding: 0 var(--rubise-space-4) var(--rubise-space-3); display: grid; gap: 6px; }
    .fixall { padding: 0 var(--rubise-space-4) var(--rubise-space-3); }
    .issues li { display: flex; gap: 6px; align-items: stretch; }
    .issues button.find { flex: 1; min-width: 0; }
    .side .issues li { flex-direction: column; align-items: flex-start; margin-bottom: 4px; }
    .side .issues button.find { width: 100%; }
    .side .issues button.fix { align-self: flex-end; }
    .stepping .tools { display: none; }
    .issues button.fix { flex: none; align-self: center; align-items: center; min-height: 36px; font-weight: 600; background: var(--rubise-surface); border: 1px solid var(--rubise-border-strong); }
    .issues button { display: flex; gap: 8px; align-items: flex-start; text-align: start; border: 0; border-radius: var(--rubise-radius-sm); padding: 8px 10px; cursor: pointer; font: var(--rubise-font-body); font-size: 13px; background: var(--rubise-warning-tint); color: var(--rubise-text); }
    .issues .find.error { background: var(--rubise-danger-tint); }
    .issues ha-icon { --mdc-icon-size: 18px; flex: none; color: var(--rubise-warning-text); }
    .issues .error ha-icon { color: var(--rubise-danger-text); }
    button:focus-visible, input:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }

    .stage { position: relative; min-width: 0; min-height: 0; border-block: 1px solid var(--rubise-border-soft); }
    .scroll { overflow: auto; max-height: 78vh; height: 100%; background: var(--rubise-surface-inset); overscroll-behavior: contain; }
    .canvas {
      --w-bg: var(--rubise-surface-inset); --w-card: var(--rubise-surface); --w-border: var(--rubise-border-strong);
      --w-text: var(--rubise-text); --w-muted: var(--rubise-text-2); --w-danger: var(--rubise-danger); --w-accent: var(--rubise-accent);
      --w-gnd: color-mix(in srgb, var(--rubise-text) 72%, var(--rubise-surface)); --w-font: var(--rubise-font-family);
      margin: 0 auto;
    }
    .canvas svg { display: block; width: 100%; height: auto; }
    .tools { position: absolute; inset-inline-end: 10px; bottom: 10px; display: flex; gap: 2px; padding: 3px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); background: var(--rubise-surface); box-shadow: var(--rubise-shadow-sm); }
    .tools button { width: 36px; height: 36px; display: grid; place-items: center; border: 0; border-radius: var(--rubise-radius-xs); background: transparent; color: var(--rubise-text); cursor: pointer; }
    .tools button:hover { background: var(--rubise-surface-hover); }
    .tools ha-icon { --mdc-icon-size: 20px; }
    .shell .tools { position: static; justify-content: flex-end; border: 0; border-top: 1px solid var(--rubise-border-soft); border-radius: 0; box-shadow: none; }
    .move { display: flex; flex-wrap: wrap; gap: var(--rubise-space-3); align-items: center; padding: 10px var(--rubise-space-4); background: var(--rubise-accent-tint); font: var(--rubise-font-body); color: var(--rubise-text); }
    .move > span { flex: 1 1 240px; }
    .move label { display: inline-flex; max-width: 100%; gap: 8px; align-items: center; font: var(--rubise-font-label); }
    .move select { flex: 0 1 260px; min-width: 0; min-height: 36px; max-width: 260px; border: 1px solid var(--rubise-border); border-radius: var(--rubise-radius-sm); background: var(--rubise-surface); color: var(--rubise-text); font: inherit; padding: 0 8px; }
    .step { display: grid; gap: var(--rubise-space-3); padding: var(--rubise-space-3) var(--rubise-space-4) var(--rubise-space-4); font: var(--rubise-font-body); }
    .step .from { font: var(--rubise-font-label); color: var(--rubise-text-2); }
    .step .route { display: flex; align-items: center; gap: 12px; font-size: 20px; font-weight: 700; line-height: 1.25; }
    .step .route i { flex: 0 0 44px; height: 6px; border-radius: 3px; --w-gnd: var(--rubise-text-2); }
    .step .note { padding: 8px 10px; border-radius: var(--rubise-radius-sm); background: var(--rubise-warning-tint); font-size: 13px; }
    .step .buttons { display: flex; gap: 8px; }
    .step .buttons button { min-height: 48px; border-radius: var(--rubise-radius-sm); border: 1px solid var(--rubise-border); background: var(--rubise-surface); color: var(--rubise-text); font: var(--rubise-font-label); padding: 0 16px; cursor: pointer; }
    .step .buttons .next { flex: 1; border: 0; background: var(--rubise-accent); color: var(--rubise-on-accent); font-weight: 600; font-size: 16px; }
    .step .buttons button:disabled { opacity: .45; cursor: default; }
    .actions { display: flex; flex-wrap: wrap; gap: 8px; }
    .below { display: flex; flex-wrap: wrap; gap: var(--rubise-space-3); align-items: center; justify-content: space-between; padding: var(--rubise-space-3) var(--rubise-space-4); }
    .below .meta { flex: 1 1 260px; }

    .progress { display: flex; align-items: center; gap: var(--rubise-space-3); padding: 0 var(--rubise-space-4) var(--rubise-space-3); font: var(--rubise-font-label); color: var(--rubise-text); }
    .bar { flex: 1; height: 6px; border-radius: 3px; background: var(--rubise-neutral-tint); overflow: hidden; }
    .bar i { display: block; height: 100%; background: var(--rubise-success); transition: width var(--rubise-transition); }
    .link { border: 0; background: none; color: var(--rubise-accent-text); font: var(--rubise-font-label); cursor: pointer; min-height: 32px; border-radius: var(--rubise-radius-xs); }
    .needs { margin: 0 var(--rubise-space-4) var(--rubise-space-4); border: 1px solid var(--rubise-border-soft); border-radius: var(--rubise-radius-sm); }
    .needs summary { padding: 10px 12px; min-height: 24px; cursor: pointer; font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); }
    .needs summary:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); border-radius: var(--rubise-radius-sm); }
    .needs ul { list-style: none; margin: 0; padding: 0 12px 10px; columns: 290px; column-gap: var(--rubise-space-5); font: var(--rubise-font-body); font-size: 13px; }
    .needs li { display: grid; grid-template-columns: 40px minmax(0, 1fr); gap: 4px; padding: 6px 0; break-inside: avoid; }
    .needs b { font-variant-numeric: tabular-nums; }
    .lists { columns: 290px; column-gap: var(--rubise-space-5); padding: 0 var(--rubise-space-4) var(--rubise-space-4); }
    .group { break-inside: avoid; margin-bottom: var(--rubise-space-4); }
    .group h4 { margin: 0; padding: 6px 0; font: var(--rubise-font-label); font-weight: 600; color: var(--rubise-text); border-bottom: 1px solid var(--rubise-border); }
    .row { display: grid; grid-template-columns: 22px minmax(0, 1fr) 26px minmax(74px, auto); align-items: center; gap: 8px; min-height: 36px; padding: 0 4px; border-bottom: 1px solid var(--rubise-border-soft); font: var(--rubise-font-body); font-size: 13px; color: var(--rubise-text); cursor: pointer; }
    .row:hover, .row[data-on] { background: var(--rubise-accent-tint); }
    .row input { width: 18px; height: 18px; margin: 0; accent-color: var(--rubise-success); cursor: pointer; }
    .row .pin { overflow-wrap: anywhere; }
    .row .wire { height: 4px; border-radius: 2px; }
    .row .target { font-weight: 600; }
    .row.done .pin, .row.done .target { color: var(--rubise-text-2); text-decoration: line-through; }
    .row.off { cursor: default; color: var(--rubise-text-2); }
    .row.hint { grid-template-columns: 1fr; padding: 8px 4px; }
    .row .bad { color: var(--rubise-danger-text); }

    dialog { width: 100vw; height: 100dvh; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; background: var(--rubise-surface); color: var(--rubise-text); }
    dialog:focus { outline: none; }
    dialog[open] { display: grid; grid-template-rows: auto minmax(0, 1fr); }
    dialog::backdrop { background: #000; }
    dialog .head { padding: var(--rubise-space-3) var(--rubise-space-4); align-items: center; }
    .split { display: grid; grid-template-columns: minmax(0, 1fr) 340px; min-height: 0; border-top: 1px solid var(--rubise-border); }
    .split .stage { border: 0; }
    .split .scroll { max-height: none; display: grid; place-content: safe center; }
    .side { overflow: auto; padding-top: var(--rubise-space-3); border-inline-start: 1px solid var(--rubise-border); }
    @media (max-width: 560px) {
      .issues li { flex-direction: column; }
      .issues button.fix { align-self: flex-end; }
    }
    @media (max-width: 860px) {
      .split { grid-template-columns: 1fr; grid-template-rows: minmax(0, 1fr) minmax(0, 40%); }
      .split.stepping { grid-template-rows: minmax(0, 1fr) auto; }
      .side { border-inline-start: 0; border-top: 1px solid var(--rubise-border); }
      .layout { justify-items: start; }
    }
  `);

  constructor() {
    super();
    this.plan = null;
    this.moduleId = "";
    this.name = "";
    this.boardLabel = "";
    this.help = "";
    this.editable = false;
    this._layoutIds = read(LAYOUT_KEY, {}) || {};
    this._layoutId = "";
    this._editKey = "";
    this._step = "";
    this._done = [];
    this._full = false;
    this._zoom = 1;
    this._selected = null;
    this._drawn = "";
    this._picture = null;
    this._text = this._text.bind(this);
    this._onWheel = { handleEvent: event => this._wheel(event), passive: false };
  }

  _text(key, vars = {}) {
    const path = `esphome.ui.${key}`;
    if (this.t && (!(key in TEXT) || (typeof this.t.has === "function" && this.t.has(path)))) return this.t(path, vars);
    return (TEXT[key] || key).replace(/\{\{(\w+)\}\}/g, (_match, name) => vars[name] ?? "");
  }

  connectedCallback() {
    super.connectedCallback();
    if (globalThis.ResizeObserver) {
      this._observer = new ResizeObserver(() => this._applySize());
      this._observer.observe(this);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._observer?.disconnect();
    this._stopSteps();
    this._full = false;
  }

  willUpdate(changed) {
    if (changed.has("moduleId")) {
      const saved = this.moduleId ? read(`rubise-wiring:${this.moduleId}`, []) : [];
      this._done = Array.isArray(saved) ? saved : [];
    }
    if (!this.plan) return;
    if (changed.has("plan") && changed.get("plan")?.type !== this.plan.type) this._selected = null;
    // The T-Display brings its own list of boards, so its choice is remembered apart.
    // So is the choice for each typed-in board that comes in more than one shape.
    const [first] = boardLayouts(this.plan.board);
    this._layoutFor = usesTDisplay(this.plan) ? "tDisplay" : first && first.chip !== "ESP32" ? first.id : "board";
    this._layoutId = this._layoutIds[this._layoutFor] || "";
    if (["plan", "t", "name", "boardLabel", "_layoutId"].some(key => changed.has(key)) || !this._picture) {
      this._model = buildWiringModel({ ...this.plan, layoutId: this._layoutId, text: this._text });
      this._colors = wireColors(this._model);
      this._picture = renderWiringSvg(this._model, { name: this.name, label: this._text("wiringPreview") });
      const rails = this._picture.rails.map(rail => ({
        ...rail, part: "rails", partTitle: this._text("wiringRails"), label: this._text("wiringRail", { net: rail.net }), kind: "feed",
        target: rail.fromRail ? this._text("wiringRail", { net: rail.net }) : rail.net,
      }));
      const parts = this._model.connections.filter(c => c.kind !== "builtin").map(c => ({
        ...c, onRail: Boolean(this._picture.feeds.get(c.key)),
        target: this._picture.feeds.get(c.key) ? this._text("wiringRail", { net: c.net }) : c.net || c.choice || "",
      }));
      this._conns = [...rails, ...parts];
      this._wired = this._conns.filter(c => c.kind !== "nc");
      const { layout } = this._model;
      const typed = String(this.plan.board?.manual_board || "").trim();
      const board = layout.screen ? "TTGO T-Display" : layout.chip !== "ESP32" && layout.name ? `${layout.chip} ${layout.name}` : typed || String(this.boardLabel || "").split(" · ")[0];
      this._needs = partsList(this._model, { wires: this._wired.length, rails: rails.length, board })
        .map(item => ({ ...item, title: item.title || this._text(item.id) }));
    }
    const edited = this._conns.find(c => c.key === this._editKey);
    if (!this.editable || edited?.kind !== "signal") this._editKey = "";
    this._choices = this._editKey ? pinChoices(this._model, this._editKey) : [];
  }

  updated(changed) {
    if (!this._model) return;
    if (changed.has("_full")) {
      const dialog = this.renderRoot.querySelector("dialog");
      if (this._full && dialog && !dialog.open) dialog.showModal();
      if (this._full) this._observer?.observe(dialog);
    }
    this.renderRoot.querySelectorAll(".canvas").forEach(canvas => {
      if (canvas.drawn === this._picture.svg) return;
      canvas.innerHTML = this._picture.svg;
      canvas.drawn = this._picture.svg;
    });
    this._applySize();
    this._paint(this._selected);
    if (this._step && (changed.has("_step") || changed.has("_full"))) this._showStep();
    // The button that had the focus can disappear with its step. Without focus in here,
    // Escape would close the form behind the picture and lose unsaved pins.
    if (this._full && !this.renderRoot.activeElement) this.renderRoot.querySelector("dialog")?.focus();
  }

  // Zoom 1 shows the whole picture. Inline it never gets too small to read:
  // on a phone it scrolls sideways instead.
  _applySize() {
    if (!this._picture) return;
    this.renderRoot.querySelectorAll(".scroll").forEach(scroll => {
      const { width, height } = this._picture;
      const full = Boolean(scroll.closest("dialog"));
      const room = scroll.clientWidth;
      if (!room) return;
      const base = full ? Math.min(room, scroll.clientHeight * (width / height)) : Math.min(width * 1.15, Math.max(room, 700));
      scroll.firstElementChild.style.width = `${Math.floor(base * this._zoom)}px`;
    });
  }

  _setZoom(zoom, scroll, clientX, clientY) {
    const next = Math.min(9, Math.max(0.5, zoom));
    const area = scroll || this.renderRoot.querySelector(this._full ? "dialog .scroll" : ".scroll");
    const rect = area.getBoundingClientRect();
    const x = clientX === undefined ? rect.width / 2 : clientX - rect.left;
    const y = clientY === undefined ? rect.height / 2 : clientY - rect.top;
    const ratio = next / this._zoom;
    const left = (area.scrollLeft + x) * ratio - x;
    const topEdge = (area.scrollTop + y) * ratio - y;
    this._zoom = next;
    this._applySize();
    area.scrollLeft = left;
    area.scrollTop = topEdge;
  }

  _wheel(event) {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    this._setZoom(this._zoom * Math.exp(-event.deltaY * 0.002), event.currentTarget || event.target.closest(".scroll"), event.clientX, event.clientY);
  }

  _dragStart(event) {
    this._dragged = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const area = event.currentTarget;
    const start = { x: event.clientX, y: event.clientY, left: area.scrollLeft, top: area.scrollTop };
    const move = e => {
      if (Math.abs(e.clientX - start.x) + Math.abs(e.clientY - start.y) > 5) this._dragged = true;
      if (!this._dragged) return;
      area.scrollLeft = start.left - (e.clientX - start.x);
      area.scrollTop = start.top - (e.clientY - start.y);
    };
    const stop = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", stop); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
  }

  _targetOf(event) {
    const node = event.composedPath().find(item => item?.dataset && (item.dataset.conn || item.dataset.net || item.dataset.part));
    if (!node) return null;
    if (node.dataset.conn) return { conns: [node.dataset.conn] };
    if (node.dataset.part) return { part: node.dataset.part };
    return this._conns.some(c => c.net === node.dataset.net) ? { net: node.dataset.net } : null;
  }

  _select(focus) {
    const same = JSON.stringify(focus) === JSON.stringify(this._selected);
    this._selected = same ? null : focus;
    const only = this._selected?.conns?.length === 1 ? this._selected.conns[0] : "";
    const kind = this._conns.find(c => c.key === only)?.kind;
    this._editKey = this.editable && kind === "signal" ? only : "";
    this._paint(this._selected);
  }

  _emitMoves(moves) {
    if (moves?.length) this.dispatchEvent(new CustomEvent("wiring-pins", { detail: { moves } }));
  }

  _clickStage(event) {
    if (this._dragged) { this._dragged = false; return; }
    const pin = event.composedPath().find(node => node?.classList?.contains("bpin"));
    // While a wire is being moved, a lit board pin is its new place.
    if (pin && this._choices.some(choice => choice.net === pin.dataset.net)) this._emitMoves(movesFor(this._model, this._editKey, pin.dataset.net));
    else this._select(this._targetOf(event));
  }

  // Highlighting only sets attributes, so moving the mouse never redraws the picture.
  _paint(focus) {
    const root = this.renderRoot;
    root.querySelectorAll("[data-on]").forEach(node => node.removeAttribute("data-on"));
    root.querySelectorAll(".canvas").forEach(canvas => canvas.classList.toggle("focus", Boolean(focus)));
    const choices = new Map(this._choices.map(choice => [choice.net, choice.state]));
    root.querySelectorAll(".bpin").forEach(node => {
      const state = choices.get(node.dataset.net);
      if (state) node.setAttribute("data-choice", state);
      else node.removeAttribute("data-choice");
    });
    if (!focus) return;
    const matched = this._conns.filter(c => (focus.conns ? focus.conns.includes(c.key)
      : focus.part ? c.part === focus.part : c.net === focus.net));
    // Follow a power wire through its rail, all the way back to the board.
    const keys = new Set(matched.flatMap(c => [c.key, ...(this._picture.feeds.get(c.key) || [])]));
    const nets = new Set(matched.map(c => c.net).filter(Boolean));
    root.querySelectorAll("[data-conn]").forEach(node => { if (keys.has(node.dataset.conn)) node.setAttribute("data-on", ""); });
    root.querySelectorAll(".bpin").forEach(node => { if (nets.has(node.dataset.net)) node.setAttribute("data-on", ""); });
  }

  // The pin is part of the tick, so moving a wire to another pin unticks it.
  _tickKey(c) { return `${c.key}@${c.net}${c.onRail ? "+rail" : ""}`; }

  _toggle(c) {
    const key = this._tickKey(c);
    this._setDone(this._done.includes(key) ? this._done.filter(item => item !== key) : [...this._done, key]);
  }

  _setDone(done) {
    this._done = done;
    if (this.moduleId) write(`rubise-wiring:${this.moduleId}`, done);
  }

  _setLayout(id) {
    this._layoutIds = { ...this._layoutIds, [this._layoutFor]: id };
    this._layoutId = id;
    this._selected = null;
    this._editKey = "";
    write(LAYOUT_KEY, this._layoutIds);
  }

  _toggleFull(open) {
    if (!open) this.renderRoot.querySelector("dialog")?.close();
    this._zoom = 1;
    if (!open) this._stopSteps();
    this._full = open;
  }

  // ── Step by step ────────────────────────────────────────────

  _stepList() { return this._wired.filter(c => c.target); }

  _nextStep(after = -1) {
    const steps = this._stepList();
    const order = [...steps.slice(after + 1), ...steps.slice(0, after + 1)];
    return order.find(c => !this._done.includes(this._tickKey(c)))?.key || "end";
  }

  async _startSteps() {
    this._editKey = "";
    this._goStep(this._nextStep());
    if (!this._full) this._toggleFull(true);
    // Hands are busy with wires, so keep the phone from going dark.
    try {
      const wake = await navigator.wakeLock?.request("screen");
      // The steps may have been closed, or started again, before the phone answered.
      if (!this._step || this._wake) wake?.release();
      else this._wake = wake;
    } catch (_err) { /* not allowed here */ }
  }

  _stopSteps() {
    if (!this._step) return;
    this._step = "";
    this._selected = null;
    this._zoom = 1;
    this._wake?.release?.();
    this._wake = null;
  }

  _goStep(key) {
    this._step = key;
    this._selected = key === "end" ? null : { conns: [key] };
  }

  _stepDone(conn, index) {
    const key = this._tickKey(conn);
    if (!this._done.includes(key)) this._setDone([...this._done, key]);
    this._goStep(this._nextStep(index));
  }

  // Zoom until this one wire, with both of its ends, fills the picture.
  _showStep() {
    const area = this.renderRoot.querySelector("dialog .scroll");
    if (!area?.clientWidth) return;
    const nodes = this._step === "end" ? [] : [...area.querySelectorAll(`[data-conn="${CSS.escape(this._step)}"]`)];
    if (!nodes.length) { this._setZoom(1); return; }
    const boxes = nodes.map(node => node.getBBox());
    const source = this._picture.sources.get(this._step);
    if (source) boxes.push({ x: source.x - 80, y: source.y - 16, width: 160, height: 32 });
    const x = Math.min(...boxes.map(b => b.x)) - 24; const y = Math.min(...boxes.map(b => b.y)) - 40;
    const w = Math.max(...boxes.map(b => b.x + b.width)) + 24 - x; const h = Math.max(...boxes.map(b => b.y + b.height)) + 40 - y;
    this._zoom = 1;
    this._applySize();
    const unit = area.firstElementChild.offsetWidth / this._picture.width;
    const scale = Math.min(area.clientWidth / w, area.clientHeight / h, 1.8);
    this._zoom = Math.max(1, Math.min(9, scale / unit));
    this._applySize();
    const now = area.firstElementChild.offsetWidth / this._picture.width;
    area.scrollLeft = (x + w / 2) * now - area.clientWidth / 2;
    area.scrollTop = (y + h / 2 - this._picture.y) * now - area.clientHeight / 2;
  }

  _renderSteps() {
    const steps = this._stepList();
    const index = steps.findIndex(c => c.key === this._step);
    const conn = steps[index];
    const back = target => html`<button type="button" ?disabled=${!target} @click=${() => this._goStep(target.key)}>${this._text("wiringStepBack")}</button>`;
    if (!conn) {
      return html`<div class="step"><div class="route">${this._text("wiringStepsFinished")}</div>
        <div class="note">${this._text("wiringStepsFinishedHelp")}</div>
        <div class="buttons">${back(steps.at(-1))}<button type="button" class="next" @click=${() => this._stopSteps()}>${this._text("wiringStepsLeave")}</button></div></div>`;
    }
    const place = this._place(conn);
    const notes = [
      index === 0 ? this._text("wiringStepPower") : "",
      conn.kind === "feed" ? this._text("wiringRailHint", { net: conn.net }) : "",
      conn.noteKey ? this._text(conn.noteKey) : "", conn.stepNote ? this._text(conn.stepNote) : "",
    ].filter(Boolean);
    return html`<div class="step" aria-live="polite">
      <div class="from">${this._text("wiringStepCount", { step: index + 1, total: steps.length })} · ${conn.partTitle}</div>
      <div class="route"><span>${conn.label}</span><i style="background:${this._colors.get(conn.net) || "var(--rubise-border-strong)"}"></i><span>${conn.target}</span></div>
      ${place ? html`<div>${place}</div>` : ""}
      ${notes.map(note => html`<div class="note">${note}</div>`)}
      <div class="buttons">${back(steps[index - 1])}
        <button type="button" @click=${() => this._goStep(steps[index + 1]?.key || "end")}>${this._text("wiringStepSkip")}</button>
        <button type="button" class="next" @click=${() => this._stepDone(conn, index)}>${this._text("wiringStepDone")}</button></div>
    </div>`;
  }

  // Where on the board a wire ends, in words.
  _place(conn) {
    const source = this._picture.sources.get(conn.key);
    return source && !this._model.layout.generic
      ? this._text(`wiringPlace${source.side === "left" ? "Left" : "Right"}${source.inner ? "Inner" : ""}`, { hole: source.hole }) : "";
  }

  // One page to take to the workbench: the picture, what to buy and every wire.
  _printHtml() {
    const esc = escapeSvg;
    const { issues } = this._model;
    const title = `${this._text("wiringPreview")}${this.name ? ` · ${this.name}` : ""}`;
    const rows = this._wired.map((c, i) => `<tr${c.part !== this._wired[i - 1]?.part ? ' class="first"' : ""}><td class="tick"><i></i></td>
      <td>${esc(c.partTitle)}</td><td>${esc(c.label)}${c.noteKey ? `<small>${esc(this._text(c.noteKey))}</small>` : ""}</td>
      <td><b style="border-color:${this._colors.get(c.net) || "#9aa3b1"}">${esc(c.target || "?")}</b></td><td>${esc(this._place(c))}</td></tr>`).join("");
    const heads = ["", "wiringPrintPart", "wiringPrintPin", "wiringPrintTarget", "wiringPrintPlace"].map(key => `<th>${key ? esc(this._text(key)) : ""}</th>`).join("");
    return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>
      @page{margin:12mm} *{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
      body{margin:0;font:12px/1.4 Roboto,"Segoe UI",sans-serif;color:#14181f;--w-gnd:#3b424d} h1{font-size:20px;margin:0} h2{font-size:14px;margin:16px 0 6px;break-after:avoid} p{margin:2px 0 10px;color:#5b6472}
      .picture{${PAPER_VARS}} .picture svg{display:block;width:100%;height:auto;max-height:150mm} .problems{border:1.5px solid #c62828;border-radius:6px;padding:8px 12px;margin:0 0 10px} .problems h2{margin:0 0 4px}
      ul{margin:0;padding:0;list-style:none} .needs{columns:2;column-gap:24px} li{display:flex;gap:8px;padding:2px 0;break-inside:avoid} li b{flex:0 0 30px}
      i{display:inline-block;flex:none;width:12px;height:12px;border:1.4px solid #14181f;border-radius:2px;margin-top:2px}
      table{width:100%;border-collapse:collapse} thead{display:table-header-group} tr{break-inside:avoid} th{text-align:start;color:#5b6472;font-weight:600} th,td{padding:4px 8px 4px 0;border-bottom:1px solid #d5dae1;vertical-align:top}
      .first td{border-top:1.5px solid #9aa3b1} td b{border-inline-start:5px solid;padding-inline-start:6px;white-space:nowrap} .tick{width:22px} td:nth-child(3){width:28%} td:last-child{white-space:nowrap} small{display:block;color:#5b6472}
    </style></head><body><h1>${esc(title)}</h1><p>${esc(this.boardLabel)}</p>
      ${issues.length ? `<div class="problems"><h2>${esc(this._text(issues.some(issue => issue.level === "error") ? "wiringPrintProblems" : "wiringPrintCheck"))}</h2>${issues.map(issue => `<div>${esc(this._text(issue.key, issue.vars))}</div>`).join("")}</div>` : ""}
      <div class="picture">${this._picture.svg}</div>
      <h2>${esc(this._text("wiringNeeds"))}</h2><ul class="needs">${this._needs.map(item => `<li><i></i><b>${item.count} ×</b><span>${esc(item.title)}</span></li>`).join("")}</ul>
      <h2>${esc(this._text("wiringPrintWires"))}</h2><p>${esc(this._text("wiringStepPower"))}</p><table><thead><tr>${heads}</tr></thead><tbody>${rows}</tbody></table>
    </body></html>`;
  }

  _print() {
    // Printing from a hidden frame needs no pop-up permission.
    const frame = document.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = "position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0";
    document.body.appendChild(frame);
    const page = frame.contentWindow;
    page.onafterprint = () => setTimeout(() => frame.remove(), 250);
    setTimeout(() => frame.remove(), 60000);
    page.document.write(this._printHtml());
    page.document.close();
    page.focus();
    page.print();
  }

  _renderNeeds() {
    return html`<details class="needs"><summary>${this._text("wiringNeeds")}</summary>
      <ul>${this._needs.map(item => html`<li><b>${item.count} ×</b><span>${item.title}</span></li>`)}</ul></details>`;
  }

  _renderMove() {
    if (!this._editKey || this._step) return "";
    const conn = this._conns.find(c => c.key === this._editKey);
    const pin = `${conn.partTitle} (${conn.label})`;
    const key = !this._choices.length ? "wiringMoveNone" : conn.net ? "wiringMove" : "wiringMoveMissing";
    const label = choice => (choice.state === "swap" ? this._text("wiringChoiceSwap", { net: choice.net, pin: `${choice.other.partTitle} (${choice.other.label})` })
      : choice.state === "caution" ? this._text("wiringChoiceCaution", { net: choice.net }) : choice.net);
    return html`<div class="move"><span>${this._text(key, { pin, net: conn.net })}</span>
      ${this._choices.length ? html`<label>${this._text("wiringMoveTo")}
        <select @change=${event => { const net = event.target.value; event.target.value = ""; this._emitMoves(movesFor(this._model, this._editKey, net)); }}>
          <option value="">…</option>
          ${["free", "caution", "swap"].flatMap(state => this._choices.filter(choice => choice.state === state)).map(choice => html`<option value=${choice.net}>${label(choice)}</option>`)}
        </select></label>` : ""}</div>`;
  }

  async _savePicture() {
    const styles = getComputedStyle(this.renderRoot.querySelector(".canvas"));
    const vars = EXPORT_VARS.map(name => `${name}:${styles.getPropertyValue(name).trim()}`).join(";").replace(/"/g, "'");
    const { width, height, svg } = this._picture;
    const source = svg.replace("<svg ", `<svg width="${width * 2}" height="${height * 2}" style="${vars}" `);
    const image = new Image();
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`;
    await image.decode();
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * 2);
    canvas.height = Math.round(height * 2);
    canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${(this.name || "rubise").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-")}-wiring.png`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 10000);
  }

  _renderStage() {
    const tool = (icon, key, action) => html`<button type="button" title=${this._text(key)} aria-label=${this._text(key)} @click=${action}><ha-icon icon=${icon}></ha-icon></button>`;
    return html`
      <div class="stage">
        <div class="scroll" @wheel=${this._onWheel} @pointerdown=${this._dragStart}
          @pointerover=${event => { if (event.pointerType === "mouse" && !event.buttons) this._paint(this._targetOf(event) || this._selected); }}
          @pointerleave=${() => this._paint(this._selected)}
          @click=${this._clickStage}>
          <div class="canvas"></div>
        </div>
        <div class="tools">
          ${tool("mdi:magnify-minus-outline", "wiringZoomOut", () => this._setZoom(this._zoom / 1.3))}
          ${tool("mdi:magnify-plus-outline", "wiringZoomIn", () => this._setZoom(this._zoom * 1.3))}
          ${tool("mdi:fit-to-screen-outline", "wiringFit", () => this._setZoom(1))}
          ${tool("mdi:download", "wiringSave", () => this._savePicture())}
          ${tool("mdi:printer-outline", "wiringPrint", () => this._print())}
        </div>
      </div>
    `;
  }

  _renderIssues() {
    if (!this._model.issues.length) return "";
    const errors = this._model.issues.filter(issue => issue.level === "error");
    const moves = this.editable && errors.length > 1 ? fixAll(this._model) : [];
    return html`${moves.length > 1 ? html`<div class="fixall"><rubise-button raised @click=${() => this._emitMoves(moves)}>
        <ha-icon icon="mdi:auto-fix" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${this._text("wiringFixAll")}
      </rubise-button></div>` : ""}<ul class="issues">${this._model.issues.map(issue => html`
      <li><button type="button" class="find ${issue.level}" @click=${() => this._select({ conns: issue.conns })}>
        <ha-icon icon=${issue.level === "error" ? "mdi:alert-circle-outline" : "mdi:alert-outline"}></ha-icon>
        <span>${this._text(issue.key, issue.vars)}</span>
      </button>${this._renderFix(issue)}</li>`)}</ul>`;
  }

  _renderFix(issue) {
    const moves = this.editable ? fixFor(this._model, issue) : null;
    if (!moves) {
      return this.editable && issue.level === "error" && !this._model.layout.generic
        ? html`<span class="meta">${this._text("wiringNoFreePin")}</span>` : "";
    }
    const pins = issue.key === "wiringIssueBuiltIn" ? issue.vars.pins : moves.map(move => move.net).join(", ");
    const key = ["wiringIssueMissing", "wiringIssueBuiltIn"].includes(issue.key) ? "wiringFixUse" : "wiringFixMove";
    return html`<button type="button" class="fix" @click=${() => this._emitMoves(moves)}>${issue.key === "wiringIssueBuiltIn" ? this._text("wiringFixScreen") : this._text(key, { pins })}</button>`;
  }

  _renderRow(c) {
    if (c.kind === "nc") return html`<div class="row off"><span></span><span class="pin">${c.label}</span><span></span><span class="target">${this._text("wiringNotConnected")}</span></div>`;
    const done = this._done.includes(this._tickKey(c));
    const target = c.target;
    const bad = this._model.levels.get(c.key) === "error";
    return html`
      <div class="row ${done ? "done" : ""}" data-conn=${c.key} title=${c.noteKey ? this._text(c.noteKey) : ""}
        @pointerenter=${event => { if (event.pointerType === "mouse") this._paint({ conns: [c.key] }); }}
        @pointerleave=${() => this._paint(this._selected)}
        @click=${event => { if (event.target.localName !== "input") this._select({ conns: [c.key] }); }}>
        <input type="checkbox" .checked=${done} ?disabled=${!target}
          aria-label=${this._text("wiringTick", { part: c.partTitle, pin: c.label, target })}
          @change=${() => this._toggle(c)}
          @focus=${() => this._paint({ conns: [c.key] })} @blur=${() => this._paint(this._selected)}>
        <span class="pin">${c.label}${c.noteKey ? html`<br><span class="meta">${this._text(c.noteKey)}</span>` : ""}</span>
        <span class="wire" style="background:${this._colors.get(c.net) || "var(--rubise-border-strong)"};--w-gnd:var(--rubise-text-2)"></span>
        <span class="target ${bad ? "bad" : ""}">${target || this._text("wiringChoosePin")}</span>
      </div>`;
  }

  _renderLists() {
    const wired = this._wired;
    const rail = this._conns.find(c => c.kind === "feed");
    const groups = [
      ...(rail ? [{ id: "rails", title: this._text("wiringRails"), hint: this._text("wiringRailHint", { net: rail.net }) }] : []),
      ...this._model.parts.map(part => (part.builtin ? { ...part, hint: this._text("wiringBuiltInScreen") } : fitNote(part.subtitle).text !== (part.subtitle || "") ? { ...part, hint: part.subtitle } : part)),
    ];
    const done = wired.filter(c => this._done.includes(this._tickKey(c))).length;
    return html`
      <div class="progress">
        <span>${this._text("wiringProgress", { done, total: wired.length })}</span>
        <span class="bar"><i style="width:${wired.length ? (done / wired.length) * 100 : 0}%"></i></span>
        ${done ? html`<button type="button" class="link" @click=${() => this._setDone([])}>${this._text("wiringClear")}</button>` : ""}
      </div>
      ${this._renderNeeds()}
      <div class="lists">${groups.map(part => html`
        <section class="group"><h4>${part.title}</h4>
          ${part.hint ? html`<div class="row off hint"><span class="meta">${part.hint}</span></div>` : ""}
          ${this._conns.filter(c => c.part === part.id).map(c => this._renderRow(c))}</section>`)}
      </div>`;
  }

  render() {
    if (!this._model) return html``;
    const { layout, layouts } = this._model;
    const shapes = layouts.every(item => item.name);
    return html`
      <div class="shell">
        <div class="head">
          <div><h3>${this._text("wiringPreview")}</h3>
            <div class="meta">${this.help}</div>
            <div class="meta">${this.boardLabel}</div></div>
          ${layouts.length > 1 ? html`
            <div class="layout" title=${this._text(shapes ? "wiringWhichBoardHelp" : "wiringBoardPinsHelp")}>
              <span class="meta">${this._text(shapes ? "wiringWhichBoard" : "wiringBoardPins")}</span>
              <div class="segments" role="group" aria-label=${this._text(shapes ? "wiringWhichBoard" : "wiringBoardPins")}>
                ${layouts.map(item => html`<button type="button" aria-pressed=${item.id === layout.id ? "true" : "false"} @click=${() => this._setLayout(item.id)}>${item.name || this._text("wiringPinCount", { count: item.pinCount })}</button>`)}
              </div>
            </div>` : ""}
        </div>
        ${this._renderIssues()}
        ${this._renderMove()}
        ${this._renderStage()}
        <div class="below">
          <span class="meta">${this._text(layout.generic ? "wiringGenericBoard" : "wiringIntro")}</span>
          <div class="actions"><rubise-button raised @click=${() => this._startSteps()}>
            <ha-icon icon="mdi:format-list-checks" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${this._text("wiringSteps")}
          </rubise-button>
          <rubise-button outlined @click=${() => this._toggleFull(true)}>
            <ha-icon icon="mdi:arrow-expand" style="--mdc-icon-size:16px;margin-right:4px"></ha-icon>${this._text("expandPreview")}
          </rubise-button></div>
        </div>
        ${this._renderLists()}
      </div>
      ${this._full ? html`
        <dialog tabindex="-1" aria-label=${this._text("wiringPreview")} @close=${() => this._toggleFull(false)}
          @keydown=${event => { if (event.key === "Escape") event.stopPropagation(); }}>
          <div class="head">
            <div><h3>${this._text("wiringPreview")}</h3><div class="meta">${this.name} · ${this.boardLabel}</div></div>
            <div class="actions"><rubise-button outlined @click=${() => (this._step ? this._stopSteps() : this._startSteps())}>${this._text(this._step ? "wiringStepsLeave" : "wiringSteps")}</rubise-button>
            <rubise-button @click=${() => this._toggleFull(false)}>
              <ha-icon icon="mdi:close" style="--mdc-icon-size:18px;margin-right:4px"></ha-icon>${this.t ? this.t("esphome.builder.close") : "Close"}
            </rubise-button></div>
          </div>
          <div class="split ${this._step ? "stepping" : ""}">${this._renderStage()}<div class="side">${this._step ? this._renderSteps() : html`${this._renderMove()}${this._renderIssues()}${this._renderLists()}`}</div></div>
        </dialog>` : ""}
    `;
  }
}

if (!customElements.get("rubise-wiring-preview")) customElements.define("rubise-wiring-preview", RubiseWiringPreview);
