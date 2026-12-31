export {};

// The QR label of an action tag: the code, a printable page and a picture.
//
// Every label holds "https://rubise.eu/t#" and 22 characters, so one size of QR
// code is enough: version 3 (29 × 29) with medium error correction, 42 bytes.
const SIZE = 29;
const DATA_WORDS = 44;
const CHECK_WORDS = 26;
const MAX_BYTES = 42;
const BORDER = 4;

function multiply(a, b) {
  let product = 0;
  for (let bit = 7; bit >= 0; bit -= 1) {
    product = (product << 1) ^ ((product >> 7) * 0x11d);
    product ^= ((b >> bit) & 1) * a;
  }
  return product;
}

function checkWords(data) {
  const divisor = new Array(CHECK_WORDS).fill(0);
  divisor[CHECK_WORDS - 1] = 1;
  let root = 1;
  for (let i = 0; i < CHECK_WORDS; i += 1) {
    for (let j = 0; j < CHECK_WORDS; j += 1) {
      divisor[j] = multiply(divisor[j], root) ^ (divisor[j + 1] ?? 0);
    }
    root = multiply(root, 2);
  }
  const rest = new Array(CHECK_WORDS).fill(0);
  for (const word of data) {
    const factor = word ^ rest.shift();
    rest.push(0);
    divisor.forEach((value, i) => { rest[i] ^= multiply(value, factor); });
  }
  return rest;
}

function codeWords(text) {
  const bytes = [...new TextEncoder().encode(text)];
  if (bytes.length > MAX_BYTES) throw new Error("label_too_long");
  const bits = [];
  const add = (value, length) => {
    for (let i = length - 1; i >= 0; i -= 1) bits.push((value >> i) & 1);
  };
  add(0b0100, 4);
  add(bytes.length, 8);
  bytes.forEach(byte => add(byte, 8));
  add(0, 4);
  const data = [];
  for (let i = 0; i < bits.length; i += 8) data.push(parseInt(bits.slice(i, i + 8).join(""), 2));
  for (let pad = 0xec; data.length < DATA_WORDS; pad ^= 0xec ^ 0x11) data.push(pad);
  return [...data, ...checkWords(data)];
}

const MASKS = [
  (x, y) => (x + y) % 2,
  (_x, y) => y % 2,
  x => x % 3,
  (x, y) => (x + y) % 3,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2,
  (x, y) => ((x * y) % 2) + ((x * y) % 3),
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2,
];

// How hard a pattern is to read: long runs, blocks, false corners, imbalance.
function penalty(grid) {
  const lines = [...grid, ...grid.map((_, x) => grid.map(row => row[x]))].map(line => line.join(""));
  let score = 0;
  for (const line of lines) {
    for (const run of line.match(/0{5,}|1{5,}/g) || []) score += run.length - 2;
    for (const corner of ["10111010000", "00001011101"]) {
      for (let at = line.indexOf(corner); at >= 0; at = line.indexOf(corner, at + 1)) score += 40;
    }
  }
  let dark = 0;
  for (let y = 0; y < SIZE; y += 1) {
    for (let x = 0; x < SIZE; x += 1) {
      dark += grid[y][x];
      const sum = grid[y][x] + grid[y][x + 1] + grid[y + 1]?.[x] + grid[y + 1]?.[x + 1];
      if (sum === 0 || sum === 4) score += 3;
    }
  }
  return score + 10 * Math.floor(Math.abs((dark * 100) / (SIZE * SIZE) - 50) / 5);
}

/** The QR code of a label's link: rows of 0 (light) and 1 (dark). */
export function qrGrid(text) {
  const grid = Array.from({ length: SIZE }, () => new Array(SIZE).fill(0));
  const fixed = Array.from({ length: SIZE }, () => new Array(SIZE).fill(false));
  const set = (x, y, dark) => {
    if (x < 0 || y < 0 || x >= SIZE || y >= SIZE) return;
    grid[y][x] = dark ? 1 : 0;
    fixed[y][x] = true;
  };
  for (let i = 0; i < SIZE; i += 1) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
  for (const [cx, cy] of [[3, 3], [SIZE - 4, 3], [3, SIZE - 4]]) {
    for (let dy = -4; dy <= 4; dy += 1) {
      for (let dx = -4; dx <= 4; dx += 1) {
        const ring = Math.max(Math.abs(dx), Math.abs(dy));
        set(cx + dx, cy + dy, ring !== 2 && ring !== 4);
      }
    }
  }
  for (let dy = -2; dy <= 2; dy += 1) {
    for (let dx = -2; dx <= 2; dx += 1) {
      set(SIZE - 7 + dx, SIZE - 7 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }
  }
  // Medium error correction is 0 in the format bits, so only the mask counts.
  const drawFormat = mask => {
    let rest = mask;
    for (let i = 0; i < 10; i += 1) rest = (rest << 1) ^ ((rest >> 9) * 0x537);
    const format = ((mask << 10) | rest) ^ 0x5412;
    const bit = i => (format >> i) & 1;
    for (let i = 0; i <= 5; i += 1) set(8, i, bit(i));
    set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8));
    for (let i = 9; i < 15; i += 1) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i += 1) set(SIZE - 1 - i, 8, bit(i));
    for (let i = 8; i < 15; i += 1) set(8, SIZE - 15 + i, bit(i));
    set(8, SIZE - 8, true);
  };
  drawFormat(0);

  const words = codeWords(text);
  let index = 0;
  for (let right = SIZE - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    const upward = ((right + 1) & 2) === 0;
    for (let step = 0; step < SIZE; step += 1) {
      const y = upward ? SIZE - 1 - step : step;
      for (const x of [right, right - 1]) {
        if (fixed[y][x]) continue;
        grid[y][x] = ((words[index >> 3] ?? 0) >> (7 - (index & 7))) & 1;
        index += 1;
      }
    }
  }

  let best = null;
  MASKS.forEach((mask, number) => {
    drawFormat(number);
    const masked = grid.map((row, y) => row.map((value, x) => (
      fixed[y][x] ? value : value ^ (mask(x, y) === 0 ? 1 : 0))));
    const score = penalty(masked);
    if (!best || score < best.score) best = { score, masked };
  });
  return best.masked;
}

const escapeText = value => String(value ?? "").replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`);

/** The code with the white border scanners need, as an SVG picture. */
export function qrSvg(url) {
  const path = qrGrid(url).flatMap((row, y) => row.map((dark, x) => (
    dark ? `M${x + BORDER} ${y + BORDER}h1v1h-1z` : ""))).join("");
  const side = SIZE + 2 * BORDER;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${side} ${side}" shape-rendering="crispEdges">`
    + `<path fill="#fff" d="M0 0h${side}v${side}H0z"/><path fill="#000" d="${path}"/></svg>`;
}

/** Print the label from a hidden frame, which needs no pop-up permission. */
export function printLabel(url, name) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0";
  document.body.appendChild(frame);
  const page = frame.contentWindow;
  page.onafterprint = () => setTimeout(() => frame.remove(), 250);
  setTimeout(() => frame.remove(), 60000);
  page.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${escapeText(name)}</title><style>
    @page{margin:10mm} body{margin:0;color:#000;background:#fff;font:600 14px/1.3 Roboto,"Segoe UI",sans-serif}
    figure{margin:0;width:60mm;text-align:center;break-inside:avoid} svg{display:block;width:60mm;height:60mm} figcaption{overflow-wrap:anywhere}
  </style></head><body><figure>${qrSvg(url)}<figcaption dir="auto">${escapeText(name)}</figcaption></figure></body></html>`);
  page.document.close();
  page.focus();
  page.print();
}

/** Save the label as a picture, for a label printer or another program. */
export async function saveLabel(url, name) {
  const scale = 24;
  const side = (SIZE + 2 * BORDER) * scale;
  const canvas = document.createElement("canvas");
  canvas.width = side;
  canvas.height = side + 60;
  const paint = canvas.getContext("2d");
  paint.fillStyle = "#fff";
  paint.fillRect(0, 0, canvas.width, canvas.height);
  paint.fillStyle = "#000";
  qrGrid(url).forEach((row, y) => row.forEach((dark, x) => {
    if (dark) paint.fillRect((x + BORDER) * scale, (y + BORDER) * scale, scale, scale);
  }));
  paint.font = "600 52px Roboto, 'Segoe UI', sans-serif";
  paint.textAlign = "center";
  paint.fillText(name, side / 2, side + 24, side - 2 * scale);
  const blob = await new Promise(resolve => canvas.toBlob(resolve, "image/png"));
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "tag"}.png`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10000);
}
