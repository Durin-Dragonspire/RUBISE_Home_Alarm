export {};

import { layoutHas } from "./esphome_wiring_model.js?v=6";

// Turns a wiring model into one SVG string. Board pins sit on multiples of GRID
// and part pins half a step off it, so two different wires never share a line.

const GRID = 28;
const CARD_W = 292;
const HEAD = 56;
const LANE = 13;
const RAIL = 30;
const PILL_W = 64;
const COLORS = ["#2f9bff", "#a764f0", "#12a894", "#e0559b", "#d29a00", "#5c7cfa", "#53a93f", "#00a7c7", "#c2703d", "#8f63d9", "#c84b9f", "#7a9a01"];
const POWER = { GND: "var(--w-gnd)", "3V3": "#e5484d", "5V": "#f0801a" };
const BULB = { red: "#ff5a52", green: "#4cc764", blue: "#4a9dff", yellow: "#f5c542" };

export const escapeSvg = value => String(value ?? "")
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const esc = escapeSvg;
const clip = (value, max) => { const s = String(value ?? ""); return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s; };
// Chinese, Japanese and Korean characters take about twice the width of Latin ones.
const wide = ch => /[\u1100-\u11ff\u2e80-\u9fff\uac00-\ud7af\uff00-\uff60]/.test(ch) ? 1.9 : 1;
const widthOf = value => [...String(value ?? "")].reduce((sum, ch) => sum + wide(ch), 0);
// Type size of the note under a title, and how many letters of it fit on a card.
const NOTE_SIZE = 11, NOTE_CHARS = 46;
// A note that is a little too long gets smaller type; only a much longer one is cut.
export const fitNote = (value, max = NOTE_CHARS) => {
  let text = String(value ?? "");
  const scale = Math.max(0.76, Math.min(1, max / widthOf(text)));
  if (widthOf(text) * scale > max) { while (widthOf(text) * scale > max - 1) text = [...text].slice(0, -1).join(""); text = `${text.trimEnd()}…`; }
  return { text, scale };
};

export function wireColors(model) {
  const colors = new Map(Object.entries(POWER));
  model.connections.forEach(c => { if (c.net && !colors.has(c.net)) colors.set(c.net, COLORS[(colors.size - 3) % COLORS.length]); });
  return colors;
}

function boardPins(layout) {
  const pins = [];
  const pitch = layout.leftInner ? GRID * 2 : GRID;
  const add = (list, side, inner) => (list || []).forEach((net, row) => pins.push({ net, side, inner, dy: row * pitch, exitDy: row * pitch + (inner ? GRID : 0) }));
  add(layout.left, "left", false);
  add(layout.leftInner, "left", true);
  add(layout.rightInner, "right", true);
  add(layout.right, "right", false);
  pins.forEach(pin => { pin.hole = pin.dy / pitch + 1; });
  return pins;
}

const partRows = part => part.rows || Math.max(part.pins.length, 4);
const pinRow = (pin, i) => pin.row ?? i;
const partHeight = part => HEAD + partRows(part) * GRID + GRID;

// Try every way of splitting the parts over the two sides (at most 2^8) and
// keep the one with the fewest wires around the board and even columns.
function assignSides(parts, pins) {
  const has = { left: new Set(), right: new Set() };
  pins.forEach(pin => has[pin.side].add(pin.net));
  let best = null;
  for (let mask = 0; mask < 2 ** parts.length; mask += 1) {
    const height = { left: 0, right: 0 };
    let around = 0;
    parts.forEach((part, i) => {
      const side = mask & (1 << i) ? "left" : "right";
      height[side] += partHeight(part) + GRID;
      part.pins.forEach(pin => { if (pin.net && !has[side].has(pin.net) && has[side === "left" ? "right" : "left"].has(pin.net)) around += 1; });
    });
    const cost = around * 60 + Math.max(height.left, height.right);
    if (!best || cost < best.cost) best = { cost, mask };
  }
  return parts.map((_part, i) => (best.mask & (1 << i) ? "left" : "right"));
}

// Order the vertical runs of one channel so that wires cross as little as possible.
function orderLanes(runs) {
  const span = run => { const ys = [run.entry, ...run.extra, ...run.targets]; return [Math.min(...ys), Math.max(...ys)]; };
  const spans = runs.map(span);
  const inside = (y, [lo, hi]) => y > lo && y < hi;
  // Crossings when run a is nearer to the board than run b.
  const cost = runs.map((a, i) => runs.map((b, j) => (i === j ? 0
    : Number(inside(b.entry, spans[i])) + b.extra.filter(y => inside(y, spans[i])).length + a.targets.filter(y => inside(y, spans[j])).length)));
  const order = runs.map((_run, i) => i).sort((i, j) => runs[i].entry - runs[j].entry);
  const total = list => { let sum = 0; for (let i = 0; i < list.length; i += 1) for (let j = i + 1; j < list.length; j += 1) sum += cost[list[i]][list[j]]; return sum; };
  let current = total(order);
  for (let pass = 0, improved = true; improved && pass < 12; pass += 1) {
    improved = false;
    for (let from = 0; from < order.length; from += 1) {
      for (let to = 0; to < order.length; to += 1) {
        if (from === to) continue;
        const next = [...order];
        next.splice(to, 0, ...next.splice(from, 1));
        const value = total(next);
        if (value < current) { order.splice(0, order.length, ...next); current = value; improved = true; }
      }
    }
  }
  return order.map(i => runs[i]);
}

function roundedPath(points) {
  const list = points.filter((p, i) => !i || p[0] !== points[i - 1][0] || p[1] !== points[i - 1][1]);
  let d = `M${list[0][0]} ${list[0][1]}`;
  for (let i = 1; i < list.length - 1; i += 1) {
    const [px, py] = list[i - 1]; const [x, y] = list[i]; const [nx, ny] = list[i + 1];
    const before = Math.hypot(x - px, y - py); const after = Math.hypot(nx - x, ny - y);
    const r = Math.min(7, before / 2, after / 2);
    d += `L${x - ((x - px) / before) * r} ${y - ((y - py) / before) * r}Q${x} ${y} ${x + ((nx - x) / after) * r} ${y + ((ny - y) / after) * r}`;
  }
  const last = list[list.length - 1];
  return `${d}L${last[0]} ${last[1]}`;
}

const bulb = (x, y, color) => `<g transform="translate(${x} ${y})"><circle r="13" fill="${BULB[color] || BULB.yellow}" opacity=".22"/><path d="M-7 6V-2a7 7 0 0 1 14 0V6Z" fill="${BULB[color] || BULB.yellow}"/><path d="M-9 6H9" stroke="${BULB[color] || BULB.yellow}" stroke-width="3" stroke-linecap="round"/><path d="M-3-4a4 4 0 0 1 3-3" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".8"/></g>`;
const resistor = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-17 0H17" stroke="var(--w-muted)" stroke-width="1.6"/><rect x="-11" y="-4.5" width="22" height="9" rx="4" fill="#d9b98a"/><path d="M-6-4.5v9M-1-4.5v9M4-4.5v9" stroke="#8a4b20" stroke-width="2"/></g>`;

// Each picture is drawn inside a w × h box whose corner is at 0,0.
const ART = {
  display(w, h, { width, height, message }) {
    const tall = height > width;
    const pw = tall ? 74 : 142; const ph = tall ? 118 : Math.max(58, Math.round(118 * height / width) + 34);
    const x = (w - pw) / 2; const y = Math.max(0, (h - ph) / 2);
    const sw = pw - 18; const sh = ph - (tall ? 24 : 30);
    return `<g transform="translate(${x} ${y})"><rect width="${pw}" height="${ph}" rx="6" fill="#1f4e8c"/>
      ${[[6, 6], [pw - 6, 6], [6, ph - 6], [pw - 6, ph - 6]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="2.6" fill="#d8b45a"/>`).join("")}
      <rect x="9" y="${tall ? 12 : 15}" width="${sw}" height="${sh}" rx="3" fill="#070b12"/>
      <text x="${pw / 2}" y="${(tall ? 12 : 15) + sh / 2 - 2}" text-anchor="middle" font-size="${tall ? 8 : 11}" font-weight="700" fill="#7fd6ff">${esc(clip(message || "RUBISE", tall ? 11 : 17))}</text>
      <path d="M${pw / 2 - 20} ${(tall ? 12 : 15) + sh / 2 + 9}h40" stroke="#7fd6ff" stroke-width="2" opacity=".55"/></g>`;
  },
  keypad(w, h, { count }) {
    const keys = count === 4 ? ["123A", "456B", "789C", "*0#D"] : ["123", "456", "789"];
    const cell = count === 4 ? 32 : 40; const size = count * cell + 16;
    const x = (w - size) / 2; const y = Math.max(0, (h - size) / 2);
    return `<g transform="translate(${x} ${y})"><rect width="${size}" height="${size}" rx="9" fill="#23272f"/>
      ${keys.map((row, r) => [...row].map((key, c) => {
        const red = /[A-D*#]/.test(key);
        return `<rect x="${10 + c * cell}" y="${10 + r * cell}" width="${cell - 4}" height="${cell - 4}" rx="5" fill="${red ? "#c43d45" : "#3a6fb5"}"/><text x="${8 + c * cell + cell / 2}" y="${13 + r * cell + cell / 2}" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">${key}</text>`;
      }).join("")).join("")}</g>`;
  },
  rfid(w, h, { hue }) {
    const pw = 132; const ph = Math.min(h, 118); const x = (w - pw) / 2; const y = (h - ph) / 2;
    const base = hue === "red" ? "#a8323a" : "#1d5fa8";
    return `<g transform="translate(${x} ${y})"><rect width="${pw}" height="${ph}" rx="7" fill="${base}"/>
      ${[0, 7, 14].map(i => `<rect x="${10 + i}" y="${10 + i}" width="${pw - 50 - i * 2}" height="${ph - 20 - i * 2}" rx="9" fill="none" stroke="#f1d38a" stroke-width="2" opacity=".85"/>`).join("")}
      <path d="M${36} ${ph / 2 + 10}a10 10 0 0 0 0-20M${44} ${ph / 2 + 16}a18 18 0 0 0 0-32" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <rect x="${pw - 32}" y="${ph / 2 - 13}" width="24" height="26" rx="2" fill="#14181f"/></g>`;
  },
  fingerprint(w, h) {
    return `<g transform="translate(${w / 2} ${h / 2})"><circle r="52" fill="#9aa3b1"/><circle r="45" fill="#171b22"/><circle r="45" fill="none" stroke="#4fb4ff" stroke-width="2.5" opacity=".8"/>
      <g fill="none" stroke="#8fd0ff" stroke-width="2.6" stroke-linecap="round"><path d="M-22 8c-4-26 12-36 24-35s24 12 21 34"/><path d="M-13 17c-6-26 2-34 13-34s18 10 14 33"/><path d="M-3 21c-6-20-3-28 3-28s9 7 5 28"/></g></g>`;
  },
  rgb(w, h) {
    return `<g transform="translate(${w / 2 + 12} ${h / 2 - 6})"><circle r="46" fill="#8b7cf6" opacity=".14"/><path d="M-24 22V-10a24 24 0 0 1 48 0V22Z" fill="#dfe6f2"/><rect x="-29" y="20" width="58" height="9" rx="3" fill="#b9c3d4"/>
      <circle cx="-9" cy="-4" r="7" fill="${BULB.red}"/><circle cx="9" cy="-4" r="7" fill="${BULB.blue}"/><circle cy="9" r="7" fill="${BULB.green}"/>
      <path d="M-18 29v18M-6 29v26M6 29v18M18 29v13" stroke="#9aa5b8" stroke-width="2.6" stroke-linecap="round"/></g>`;
  },
  buzzer(w, h, { driver }, flip) {
    if (driver) {
      // Drawn from the pin edge inwards; `X` mirrors it for parts on the left.
      const X = u => (flip ? w - u : u);
      const wire = (color, points) => `<path d="M${points.map(([u, v]) => `${X(u)} ${v}`).join("L")}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
      const letter = (u, v, t) => `<text x="${X(u)}" y="${v}" text-anchor="middle" font-size="10" font-weight="700" fill="var(--w-muted)">${t}</text>`;
      return `${wire(POWER["5V"], [[-28, 14], [132, 14], [132, 28]])}${wire("var(--w-text)", [[-34, 70], [70, 70], [70, 92], [104, 92]])}
        ${wire("var(--w-text)", [[132, 66], [132, 78], [105, 88]])}${wire(POWER.GND, [[105, 96], [132, 108], [132, 126], [-20, 126]])}
        <circle cx="${X(132)}" cy="47" r="21" fill="#20242c"/><circle cx="${X(132)}" cy="47" r="4" fill="#07090d"/><text x="${X(132)}" y="38" text-anchor="middle" font-size="12" font-weight="700" fill="#cfd6e2">+</text>
        <circle cx="${X(114)}" cy="92" r="23" fill="none" stroke="var(--w-muted)" stroke-width="1.6"/><path d="M${X(104)} 80V104" stroke="var(--w-text)" stroke-width="4"/>
        <path d="M${X(127)} 106l${flip ? 8 : -8} 0.5l${flip ? -4.6 : 4.6}-7Z" fill="${POWER.GND}"/>
        <rect x="${X(33) - 14}" y="64.5" width="28" height="11" rx="5" fill="#d9b98a"/><path d="M${X(33) - 6} 64.5v11M${X(33)} 64.5v11M${X(33) + 6} 64.5v11" stroke="#8a4b20" stroke-width="2"/>
        <text x="${X(33)}" y="58" text-anchor="middle" font-size="10" font-weight="700" fill="var(--w-text)">1 kΩ</text>
        ${letter(84, 88, "B")}${letter(142, 80, "C")}${letter(142, 112, "E")}<text x="${X(66)}" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="var(--w-text)">NPN</text>`;
    }
    return `<g transform="translate(${w / 2} ${h / 2})"><circle r="42" fill="#20242c"/><circle r="33" fill="none" stroke="#3a414e" stroke-width="3"/><circle r="7" fill="#07090d"/><text x="-23" y="-13" font-size="17" font-weight="700" fill="#cfd6e2">+</text></g>`;
  },
  receiver(w, h) {
    const pw = 150; const ph = 74; const x = (w - pw) / 2; const y = (h - ph) / 2;
    return `<g transform="translate(${x} ${y})"><path d="M${pw - 14} 0V-16" stroke="#d8b45a" stroke-width="3" stroke-linecap="round"/><path d="M${pw - 24}-20a14 14 0 0 1 20 0M${pw - 30}-27a23 23 0 0 1 32 0" fill="none" stroke="var(--w-accent)" stroke-width="2.4" stroke-linecap="round"/>
      <rect width="${pw}" height="${ph}" rx="5" fill="#1f7a4d"/><rect x="12" y="20" width="36" height="34" rx="3" fill="#c9ced8"/><rect x="60" y="24" width="30" height="24" rx="2" fill="#14181f"/>
      ${[0, 1, 2, 3].map(i => `<circle cx="${107 + i * 8}" cy="37" r="6" fill="none" stroke="#e0a458" stroke-width="2"/>`).join("")}</g>`;
  },
};

function drawPart(part, side, x, y, model, colors, wires) {
  const h = partHeight(part);
  const edge = side === "left" ? x + CARD_W : x;
  const dir = side === "left" ? -1 : 1;
  const anchor = side === "left" ? "end" : "start";
  const note = fitNote(part.subtitle, NOTE_CHARS);
  const out = [`<g data-part="${part.id}"><rect class="card" x="${x}" y="${y}" width="${CARD_W}" height="${h - 14}" rx="14"/>
    <text class="title" x="${x + 16}" y="${y + 25}">${esc(clip(part.title, 31))}</text>
    ${part.subtitle ? `<text class="sub" x="${x + 16}" y="${y + 43}"${note.scale < 1 ? ` style="font-size:${(NOTE_SIZE * note.scale).toFixed(2)}px"` : ""}>${esc(note.text)}<title>${esc(part.subtitle)}</title></text>` : ""}`];
  const labelRoom = part.wideLabels ? CARD_W : 78;
  if (ART[part.art]) {
    const w = CARD_W - labelRoom - 8;
    out.push(`<g transform="translate(${side === "left" ? x + 8 : x + labelRoom} ${y + HEAD})">${ART[part.art](w, partRows(part) * GRID, part.artData || {}, side === "left")}</g>`);
  }
  out.push("</g>");
  part.pins.forEach((pin, i) => {
    const py = y + HEAD + GRID / 2 + pinRow(pin, i) * GRID;
    const level = model.levels.get(pin.key);
    const color = level === "error" ? "var(--w-danger)" : colors.get(pin.net) || "var(--w-muted)";
    const pill = pin.kind === "nc" ? "—" : pin.kind === "choice" ? pin.choice : pin.net || "?";
    const px = side === "left" ? edge : edge - PILL_W;
    out.push(`<g class="pin" data-conn="${pin.key}" data-net="${pin.net}" data-owner="${part.id}">
      <rect class="hit" x="${side === "left" ? edge - labelRoom + 4 : px}" y="${py - 14}" width="${labelRoom + PILL_W - 4}" height="28"/>
      <text class="pinlabel" x="${edge + dir * 16}" y="${py + 4.5}" text-anchor="${anchor}">${esc(clip(pin.label, part.wideLabels ? 22 : 9))}<title>${esc(pin.label)}</title></text>
      ${part.wideLabels && pin.bulb ? bulb(side === "left" ? x + 24 : x + CARD_W - 24, py, pin.bulb) : ""}
      ${part.wideLabels && pin.resistor ? resistor(side === "left" ? x + 60 : x + CARD_W - 60, py) : ""}
      ${part.art === "buttons" && pin.kind === "signal" ? `<g transform="translate(${side === "left" ? x + 28 : x + CARD_W - 28} ${py})"><rect x="-11" y="-11" width="22" height="22" rx="4" fill="#aab2c0"/><circle r="7" fill="#20242c"/></g>` : ""}
      <circle cx="${edge + dir * 7}" cy="${py}" r="3.6" fill="${color}"/>
      <rect class="pill ${pin.kind} ${level || ""}" x="${px + 3}" y="${py - 9.5}" width="${PILL_W - 6}" height="19" rx="9.5" style="stroke:${color}"/>
      <text class="pilltext" x="${px + PILL_W / 2}" y="${py + 4}" text-anchor="middle">${esc(pill)}</text></g>`);
    if (pin.net && layoutHas(model.layout, pin.net)) wires.push({ pin, part, side, x: side === "left" ? edge + PILL_W - 3 : edge - PILL_W + 3, y: py });
  });
  return out.join("");
}

function drawBoard(model, x, y, w, pins, colors, used, name) {
  const { layout } = model;
  const height = Math.max(...pins.map(pin => pin.y)) - y + (layout.leftInner ? 66 : layout.screen ? 74 : 46);
  const cx = x + w / 2;
  const inset = layout.leftInner ? 146 : 92;
  const out = [`<rect class="board" x="${x}" y="${y}" width="${w}" height="${height}" rx="16"/>`];
  if (layout.generic) {
    out.push(`<text class="chipname" x="${cx}" y="${y + 38}" text-anchor="middle">${esc(clip(layout.chip, 26))}</text>`);
  } else if (layout.screen) {
    const message = model.parts.find(part => part.builtin)?.artData.message || "RUBISE";
    out.push(`<rect x="${cx - 62}" y="${y + 16}" width="124" height="${height - 74}" rx="6" fill="#2b3644"/><rect x="${cx - 54}" y="${y + 24}" width="108" height="${height - 106}" rx="3" fill="#070b12"/>
      <text x="${cx}" y="${y + 120}" text-anchor="middle" font-size="12" font-weight="700" fill="#7fd6ff">${esc(clip(message, 15))}</text><path d="M${cx - 26} ${y + 132}h52" stroke="#7fd6ff" stroke-width="2" opacity=".55"/>
      <text class="silk" x="${cx}" y="${y + height - 64}" text-anchor="middle">${esc(layout.name)}</text>
      <rect x="${cx - 25}" y="${y + height - 30}" width="50" height="38" rx="5" fill="#aeb6c3"/><rect x="${cx - 17}" y="${y + height - 2}" width="34" height="7" rx="2" fill="#666f7e"/>
      ${[-58, 58].map(dx => `<rect x="${cx + dx - 12}" y="${y + height - 32}" width="24" height="20" rx="4" fill="#d9dde5"/><rect x="${cx + dx - 6}" y="${y + height - 27}" width="12" height="10" rx="4" fill="#8791a1"/>`).join("")}
      <text class="silk" x="${cx}" y="${y + height - 38}" text-anchor="middle">USB</text>`);
  } else if (layout.compact) {
    out.push(`<path d="M${cx - 34} ${y + 32}v-16h11v12h11v-12h11v12h11v-12h11v16" fill="none" stroke="#c9a45a" stroke-width="2.6"/>
      <rect x="${cx - 48}" y="${y + 44}" width="96" height="70" rx="4" fill="#c5cbd5"/><rect x="${cx - 42}" y="${y + 50}" width="84" height="58" rx="3" fill="#dfe3ea"/>
      <text x="${cx}" y="${y + 77}" text-anchor="middle" font-size="14" font-weight="800" fill="#48505d">${layout.chip}</text>
      <text x="${cx}" y="${y + 94}" text-anchor="middle" font-size="10" fill="#6b7482">${esc(layout.name)}</text>
      <rect x="${cx - 25}" y="${y + height - 30}" width="50" height="38" rx="5" fill="#aeb6c3"/><rect x="${cx - 17}" y="${y + height - 2}" width="34" height="7" rx="2" fill="#666f7e"/>
      <text class="silk" x="${cx}" y="${y + height - 38}" text-anchor="middle">USB</text>`);
  } else {
    const chipW = w - inset * 2; const chipH = 178;
    out.push(`<rect x="${cx - chipW / 2 - 6}" y="${y + 10}" width="${chipW + 12}" height="40" rx="3" fill="#15181e"/>
      <path d="M${cx - chipW / 2 + 4} ${y + 42}v-24h12v18h12v-18h12v18h12v-18h12v24" fill="none" stroke="#c9a45a" stroke-width="3"/>
      <rect x="${cx - chipW / 2 - 6}" y="${y + 50}" width="${chipW + 12}" height="${chipH}" rx="4" fill="#c5cbd5"/><rect x="${cx - chipW / 2 + 2}" y="${y + 58}" width="${chipW - 4}" height="${chipH - 16}" rx="3" fill="#dfe3ea"/>
      <text x="${cx}" y="${y + 140}" text-anchor="middle" font-size="${layout.chip.length > 5 ? 17 : 21}" font-weight="800" fill="#48505d">${layout.chip}</text>
      <text x="${cx}" y="${y + 160}" text-anchor="middle" font-size="10" fill="#6b7482">${esc(layout.module || "WROOM-32")}</text>
      <rect x="${cx - 25}" y="${y + height - 30}" width="50" height="38" rx="5" fill="#aeb6c3"/><rect x="${cx - 17}" y="${y + height - 2}" width="34" height="7" rx="2" fill="#666f7e"/>
      <text class="silk" x="${cx}" y="${y + height - 38}" text-anchor="middle">USB</text>`);
  }
  const nameY = layout.generic ? y + 58 : layout.screen ? y + height - 94 : layout.compact ? y + 140 : y + 262;
  out.push(`<text class="boardname" x="${cx}" y="${nameY}" text-anchor="middle">${esc(clip(name, 16))}<title>${esc(name)}</title></text>`);
  pins.forEach(pin => {
    const dir = pin.side === "left" ? 1 : -1;
    const on = used.has(pin);
    const color = colors.get(pin.net) || "var(--w-muted)";
    const lx = pin.x + dir * 13;
    const silk = layout.silk?.[pin.net];
    out.push(`<g class="bpin ${on ? "used" : "idle"}" data-net="${pin.net}"><rect class="hit" x="${pin.side === "left" ? pin.x - 9 : pin.x - 56}" y="${pin.y - 13}" width="65" height="26"/>
      <circle class="ring" cx="${pin.x}" cy="${pin.y}" r="11"/><circle cx="${pin.x}" cy="${pin.y}" r="6.5" fill="${on ? color : "#c9a45a"}" stroke="#14181f" stroke-width="2"/><circle cx="${pin.x}" cy="${pin.y}" r="2.4" fill="#14181f"/>
      <text class="bpintext" x="${lx}" y="${pin.y + 4}" text-anchor="${pin.side === "left" ? "start" : "end"}">${layout.leftInner ? pin.net.replace("GPIO", "") : pin.net}${silk ? `<tspan class="alias"> ${silk}</tspan>` : ""}</text></g>`);
  });
  return { svg: out.join(""), height };
}

const STYLE = `
  text{font-family:var(--w-font,Roboto,"Segoe UI",sans-serif)}
  .bg{fill:var(--w-bg)} .card{fill:var(--w-card);stroke:var(--w-border);stroke-width:1.4}
  .title{font-size:15px;font-weight:700;fill:var(--w-text)} .sub{font-size:${NOTE_SIZE}px;fill:var(--w-muted)}
  .pinlabel{font-size:12.5px;font-weight:600;fill:var(--w-text)}
  .pill{fill:var(--w-card);stroke-width:1.8} .pill.nc,.pill.choice{stroke-dasharray:4 3} .pill.error{fill:color-mix(in srgb,var(--w-danger) 20%,var(--w-card))}
  .pilltext{font-size:11px;font-weight:700;fill:var(--w-text)}
  .board{fill:#1d2733;stroke:#3d4c5e;stroke-width:2} .chipname{font-size:15px;font-weight:700;fill:#eef2f7} .boardname{font-size:12px;font-weight:600;fill:#b8c4d3}
  .silk,.alias{font-size:10px;fill:#8d9bad} .bpintext{font-size:11.5px;font-weight:700;fill:#eef2f7} .bpin.idle .bpintext{fill:#8492a4;font-weight:500}
  .wire{fill:none;stroke-width:2.8;stroke-linejoin:round} .casing{fill:none;stroke:var(--w-bg);stroke-width:6.5}
  .wire.power{stroke-width:2.2;opacity:.8} .wire.error{stroke-dasharray:7 5} .hit{fill:transparent}
  .rail{fill:var(--w-card);stroke-width:1.8} .railname{font-size:10.5px;font-weight:700;fill:var(--w-text)}
  .ring{fill:none;stroke:none;stroke-width:3} .bpin[data-choice]{opacity:1!important} .bpin[data-choice] .bpintext{fill:#fff;font-weight:700}
  .bpin[data-choice=free] .ring{stroke:#4cc764} .bpin[data-choice=caution] .ring,.bpin[data-choice=swap] .ring{stroke:#f5a524;stroke-dasharray:4 3}
  .conn,.pin,.bpin,[data-part]{cursor:pointer;transition:opacity .12s}
  .focus .casing{opacity:0} .focus .conn:not([data-on]){opacity:.1} .focus .pin:not([data-on]),.focus .strip:not([data-on]){opacity:.35} .focus .bpin.used:not([data-on]){opacity:.4}
  .focus .conn[data-on] .wire{stroke-width:4;opacity:1}
  @media (prefers-reduced-motion:reduce){.conn,.pin,.bpin,[data-part]{transition:none}}`;

export function renderWiringSvg(model, { name = "", label = "" } = {}) {
  const pins = boardPins(model.layout);
  const colors = wireColors(model);
  const used = new Set(model.connections.map(c => c.net).filter(Boolean));
  const parts = model.parts.filter(part => !part.builtin);
  const sides = assignSides(parts, pins);
  const boardW = model.layout.leftInner ? 400 : 292;

  const meanY = part => {
    const ys = part.pins.filter(p => p.kind === "signal").map(p => pins.find(b => b.net === p.net)?.exitDy).filter(v => v !== undefined);
    return ys.length ? ys.reduce((a, b) => a + b, 0) / ys.length : 0;
  };
  const columns = { left: [], right: [] };
  parts.forEach((part, i) => columns[sides[i]].push(part));
  Object.values(columns).forEach(list => list.sort((a, b) => meanY(a) - meanY(b)));

  // Which nets have to go over the top of the board to reach the other side.
  const sideNets = { left: new Set(), right: new Set() };
  pins.forEach(pin => sideNets[pin.side].add(pin.net));
  const over = [];
  ["left", "right"].forEach(side => columns[side].forEach(part => part.pins.forEach(pin => {
    const key = `${pin.net}>${side}`;
    if (pin.net && used.has(pin.net) && !sideNets[side].has(pin.net) && layoutHas(model.layout, pin.net) && !over.includes(key)) over.push(key);
  })));
  const top = over.length ? Math.ceil((over.length * (GRID / 3) + 12) / GRID) * GRID : 0;
  const firstPin = top + GRID * (model.layout.generic ? 3 : 1);
  pins.forEach(pin => { pin.y = firstPin + pin.dy; pin.exitY = firstPin + pin.exitDy; });
  const boardBottom = Math.max(...pins.map(pin => pin.y)) + 46;

  const columnHeight = side => columns[side].reduce((sum, part) => sum + partHeight(part) + GRID / 2, 0);
  const rowsY = {};
  ["left", "right"].forEach(side => {
    let y = Math.max(0, Math.floor((boardBottom - columnHeight(side)) / 2 / GRID) * GRID);
    columns[side].forEach(part => { rowsY[part.id] = y; y += Math.ceil(partHeight(part) / GRID) * GRID; });
  });

  // Geometry of the wires needs the part rows only, so collect targets first.
  const runs = { left: new Map(), right: new Map() };
  const trackY = net => over.findIndex(key => key.startsWith(`${net}>`)) * (GRID / 3);
  const sourceFor = new Map();
  ["left", "right"].forEach(side => columns[side].forEach(part => part.pins.forEach((pin, i) => {
    if (!pin.net || !layoutHas(model.layout, pin.net)) return;
    const y = rowsY[part.id] + HEAD + GRID / 2 + pinRow(pin, i) * GRID;
    const run = runs[side].get(pin.net) || { net: pin.net, entry: 0, extra: [], targets: [] };
    run.targets.push(y);
    runs[side].set(pin.net, run);
  })));
  ["left", "right"].forEach(side => runs[side].forEach(run => {
    if (!sideNets[side].has(run.net)) return;
    const mean = run.targets.reduce((a, b) => a + b, 0) / run.targets.length;
    const source = pins.filter(p => p.net === run.net && p.side === side).sort((a, b) => Math.abs(a.exitY - mean) - Math.abs(b.exitY - mean))[0];
    sourceFor.set(`${run.net}>${side}`, source);
    run.entry = source.exitY;
  }));
  over.forEach(key => {
    const [net, side] = key.split(">");
    const other = side === "left" ? "right" : "left";
    const home = runs[other].get(net) || { net, entry: 0, extra: [], targets: [] };
    if (!sourceFor.has(`${net}>${other}`)) {
      const source = pins.find(p => p.net === net && p.side === other);
      sourceFor.set(`${net}>${other}`, source);
      home.entry = source.exitY;
    }
    home.extra.push(trackY(net));
    runs[other].set(net, home);
    runs[side].get(net).entry = trackY(net);
  });
  // Two or more parts on one power pin get a rail: a breadboard line that a
  // single wire from the board feeds. Rails stand next to the parts.
  const isRail = run => Boolean(POWER[run.net]) && run.targets.length + run.extra.length > 1 && run.targets.length > 0;
  const lanes = {};
  const offsets = {};
  ["left", "right"].forEach(side => {
    const all = [...runs[side].values()];
    lanes[side] = [...orderLanes(all.filter(run => !isRail(run))), ...all.filter(isRail)];
    let at = 16;
    offsets[side] = lanes[side].map(run => {
      if (isRail(run)) at += (RAIL - LANE) / 2;
      const here = at;
      at += isRail(run) ? (RAIL + LANE) / 2 : LANE;
      return here;
    });
    offsets[side].width = at;
  });
  const channel = side => (columns[side].length || lanes[side].length ? offsets[side].width + 10 + (columns[side].length ? PILL_W : 0) : 0);

  const pad = 24;
  const leftCard = columns.left.length ? CARD_W : 0;
  const boardX = pad + leftCard + channel("left");
  const rightCardX = boardX + boardW + channel("right");
  const width = rightCardX + (columns.right.length ? CARD_W : 0) + pad;
  pins.forEach(pin => { pin.x = pin.side === "left" ? boardX + (pin.inner ? 82 : 12) : boardX + boardW - (pin.inner ? 82 : 12); });
  const laneX = (net, side) => {
    const index = lanes[side].findIndex(run => run.net === net);
    return side === "left" ? boardX - offsets.left[index] : boardX + boardW + offsets.right[index];
  };

  const wires = [];
  const cards = ["left", "right"].flatMap(side => columns[side].map(part =>
    drawPart(part, side, side === "left" ? pad : rightCardX, rowsY[part.id], model, colors, wires))).join("");
  const board = drawBoard(model, boardX, top, boardW, pins, colors, new Set(sourceFor.values()), name);

  // From the board pin, or from the rail on the other side, up to the lane.
  const approach = (net, side) => {
    const lane = laneX(net, side);
    const own = sourceFor.get(`${net}>${side}`);
    if (own) return { source: own, points: [[own.x, own.y], [own.x, own.exitY], [lane, own.exitY]] };
    const other = side === "left" ? "right" : "left";
    const out = laneX(net, other);
    const track = trackY(net);
    const home = runs[other].get(net);
    if (isRail(home)) return { fromRail: other, points: [[out, Math.min(...home.targets, home.entry) - 12], [out, track], [lane, track]] };
    const source = sourceFor.get(`${net}>${other}`);
    return { source, points: [[source.x, source.y], [source.x, source.exitY], [out, source.exitY], [out, track], [lane, track]] };
  };
  const connSvg = (key, net, owner, d, kind, level, onRail = false) => ({
    net, power: kind === "power",
    // No outline where a wire joins a rail: it would cut into the rail.
    casing: onRail ? "" : `<path class="casing" clip-path="url(#w-outside)" d="${d}"/>`,
    svg: `<g class="conn" data-conn="${key}" data-net="${net}" data-owner="${owner}"><path class="wire ${kind} ${level}" d="${d}" style="stroke:${level ? "var(--w-danger)" : colors.get(net)}"/></g>`,
  });
  // `sources`: the board pin each connection ends at. `feeds`: the feed wires behind a rail.
  const sources = new Map();
  const feeds = new Map();
  const rails = [];
  const strips = [];
  const holes = [];
  const drawn = [];
  ["left", "right"].forEach(side => lanes[side].filter(isRail).forEach(run => {
    const { source, fromRail, points } = approach(run.net, side);
    const key = `rail.${run.net}.${side}`;
    const x = laneX(run.net, side);
    const ys = source ? [...run.targets, run.entry] : run.targets;
    const from = Math.min(...ys) - 12; const to = Math.max(...ys) + 12;
    rails.push({ key, net: run.net, side, fromRail });
    if (source) sources.set(key, source);
    feeds.set(key, fromRail ? [`rail.${run.net}.${fromRail}`] : []);
    drawn.push(connSvg(key, run.net, "rails", roundedPath(source ? points : [...points, [x, from]]), "power", "", true));
    strips.push(`<g class="strip" data-conn="${key}" data-net="${run.net}"><rect class="rail" x="${x - 8}" y="${from}" width="16" height="${to - from}" rx="5" style="stroke:${colors.get(run.net)}"/>
      <text class="railname" x="${x}" y="${to + 12}" text-anchor="middle">${run.net}</text></g>`);
    ys.forEach(y => holes.push(`<circle cx="${x}" cy="${y}" r="3.4" style="fill:${colors.get(run.net)}"/>`));
  }));
  wires.forEach(({ pin, part, side, x, y }) => {
    const run = runs[side].get(pin.net);
    const lane = laneX(pin.net, side);
    const level = model.levels.get(pin.key) === "error" ? "error" : "";
    let points;
    if (isRail(run)) {
      feeds.set(pin.key, [`rail.${pin.net}.${side}`, ...(feeds.get(`rail.${pin.net}.${side}`) || [])]);
      points = [[lane, y], [x, y]];
    } else {
      const route = approach(pin.net, side);
      if (route.source) sources.set(pin.key, route.source);
      else feeds.set(pin.key, [`rail.${pin.net}.${route.fromRail}`]);
      points = [...route.points, [lane, y], [x, y]];
    }
    const item = connSvg(pin.key, pin.net, part.id, roundedPath(points), pin.kind, level, isRail(run));
    const shared = !isRail(run) && run.targets.length > 1 && (y !== Math.max(...run.targets) || run.entry > y) && (y !== Math.min(...run.targets) || run.entry < y);
    if (shared) item.svg = item.svg.replace("</g>", `<circle cx="${lane}" cy="${y}" r="4.2" style="fill:${level ? "var(--w-danger)" : colors.get(pin.net)}"/></g>`);
    drawn.push(item);
  });
  // Whole nets at a time, outlines first, so a wire never cuts its own junctions.
  const wireSvg = [...new Set(drawn.sort((a, b) => Number(b.power) - Number(a.power)).map(item => item.net))].map(net => {
    const own = drawn.filter(item => item.net === net);
    return own.map(item => item.casing).join("") + own.map(item => item.svg).join("");
  }).join("");

  const bottom = Math.max(top + board.height + 14, ...["left", "right"].map(side => {
    const last = columns[side].at(-1);
    return last ? rowsY[last.id] + partHeight(last) - 14 : 0;
  }));
  const box = { x: 0, y: -pad, width, height: bottom + pad * 2 };
  return {
    ...box, rails, feeds, sources,
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.x} ${box.y} ${box.width} ${box.height}" role="img" aria-label="${esc(label)}"><style>${STYLE}</style><clipPath id="w-outside"><path clip-rule="evenodd" d="M0 ${box.y}h${width}v${box.height}h${-width}ZM${boardX} ${top}v${board.height}h${boardW}v${-board.height}Z"/></clipPath><rect class="bg" x="${box.x}" y="${box.y}" width="${box.width}" height="${box.height}"/>${board.svg}${strips.join("")}${wireSvg}${holes.join("")}${cards}</svg>`,
  };
}
