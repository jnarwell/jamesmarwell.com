import { TILE } from './config.js';

export const AIR = 0, SOLID = 1, HOOK = 2, UP = 3, DOWN = 4; // UP is a / slope, DOWN is a \ slope
export const isSolid = cell => cell === SOLID || cell === HOOK;

// Everything is solid until carved. Rectangles are [x, y, w, h] in tiles; later steps draw over earlier ones.
// Three floors down to the right, each ending in a drop, then back left and up on launch pads.
export const ROOFTOPS = {
  name: 'Rooftops', w: 272, h: 64,
  build: [
    [AIR, 6, 4, 109, 12], [AIR, 101, 16, 14, 2],    // 1: top, right, drop
    [AIR, 90, 18, 100, 12], [AIR, 176, 30, 14, 2],  // 2: right, drop
    [AIR, 165, 32, 100, 12], [AIR, 251, 44, 14, 2], // 3: right, drop
    [AIR, 128, 46, 137, 12], [AIR, 128, 44, 11, 2], // 4: bottom, left, launch
    [AIR, 57, 32, 82, 12], [AIR, 57, 30, 11, 2],    // 5: left, launch
    [AIR, 6, 18, 62, 12], [AIR, 6, 16, 12, 2],      // 6: left, launch to the top
    // 1
    [SOLID, 46, 12, 6, 4], [SOLID, 68, 12, 3, 4], [SOLID, 84, 9, 8, 6],
    // 2
    [HOOK, 116, 18, 28, 2], [SOLID, 126, 24, 10, 6], [SOLID, 152, 22, 8, 7], [SOLID, 172, 26, 4, 4],
    // 3
    [HOOK, 204, 32, 30, 2], [SOLID, 212, 38, 3, 6], [SOLID, 226, 38, 3, 6],
    // 4
    [SOLID, 234, 54, 6, 4], [AIR, 194, 58, 22, 3], [HOOK, 190, 46, 32, 2], [SOLID, 168, 50, 8, 7], [SOLID, 152, 54, 3, 4],
    // 5
    [HOOK, 84, 32, 28, 2], [SOLID, 92, 38, 10, 6],
    // 6
    [SOLID, 34, 26, 3, 4],
  ],
  // [kind, x, y, n]: n slope tiles from the left end, filled solid underneath
  ramps: [
    [UP, 42, 15, 4], [DOWN, 52, 12, 4], [UP, 168, 29, 4],
    [DOWN, 240, 54, 4], [UP, 230, 57, 4],
  ],
  pads: [[72, 15, 8, 1], [140, 29, 8, 1], [192, 43, 8, 1], [218, 57, 8, -1], [142, 57, 6, -1], [114, 43, 8, -1], [42, 29, 8, -1]],
  launchers: [[128, 57, 11], [57, 43, 11], [6, 29, 12]],
  boxes: [[76, 12], [147, 26], [220, 40], [224, 54], [160, 53], [97, 35], [48, 26], [60, 10]],
  signs: [[79, 13, 'down'], [113, 25, 'hook'], [148, 27, 'down'], [201, 39, 'hook'], [224, 50, 'hook'], [180, 55, 'down'], [115, 39, 'hook']],
  line: [[12, 12], [28, 14], [100, 14], [108, 22], [112, 28], [175, 28], [183, 36], [187, 42], [250, 42], [258, 50], [257, 56],
    [138, 56], [133, 50], [131, 40], [122, 42], [68, 42], [62, 36], [60, 26], [54, 28], [18, 28], [12, 22], [12, 12]],
  start: [34, 16],
};

export function buildTrack(def) {
  const cells = new Uint8Array(def.w * def.h).fill(SOLID);
  for (const [kind, x, y, w, h] of def.build) {
    for (let row = y; row < y + h; row++) cells.fill(kind, row * def.w + x, row * def.w + x + w);
  }
  for (const [kind, x, y, n] of def.ramps) {
    const base = kind === UP ? y : y + n - 1;
    for (let i = 0; i < n; i++) {
      const row = kind === UP ? y - i : y + i;
      cells[row * def.w + x + i] = kind;
      for (let r = row + 1; r <= base; r++) cells[r * def.w + x + i] = SOLID;
    }
  }
  const px = v => v * TILE;
  const pts = def.line.map(([x, y]) => ({ x: px(x), y: px(y) }));
  const segs = [];
  let length = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const a = pts[i], b = pts[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    segs.push({ x: a.x, y: a.y, dx: (b.x - a.x) / len, dy: (b.y - a.y) / len, len, at: length });
    length += len;
  }
  return Object.freeze({
    name: def.name, w: def.w, h: def.h, cells, segs, length,
    pads: def.pads.map(([x, y, w, dir]) => ({ x: px(x), y: px(y), w: px(w), dir })),
    launchers: def.launchers.map(([x, y, w]) => ({ x: px(x), y: px(y), w: px(w) })),
    signs: def.signs.map(([x, y, action]) => ({ x: px(x), y: px(y), action })),
    boxes: def.boxes.map(([x, y]) => ({ x: px(x), y: px(y) })),
    start: { x: px(def.start[0]), y: px(def.start[1]) },
  });
}

export function cellAt(track, x, y) {
  const c = Math.floor(x / TILE), r = Math.floor(y / TILE);
  return c < 0 || r < 0 || c >= track.w || r >= track.h ? SOLID : track.cells[r * track.w + c];
}

// Height of the slope under x, if there is one between `above` px over and `below` px under y.
export function slopeAt(track, x, y, above, below) {
  for (let r = Math.floor((y - above) / TILE); r <= Math.floor((y + below) / TILE); r++) {
    const cell = cellAt(track, x, r * TILE);
    if (cell !== UP && cell !== DOWN) continue;
    const part = x / TILE - Math.floor(x / TILE);
    const top = r * TILE + (cell === UP ? 1 - part : part) * TILE;
    if (top >= y - above && top <= y + below) return { y: top, rise: cell === UP ? 1 : -1 };
  }
  return null;
}

// Distance run along the track, counted on past each lap. Only looks near the last known distance,
// so being close to another part of the loop never counts as progress.
export function progress(track, x, y, last) {
  const reach = 500;
  const lap = Math.floor(last / track.length);
  let best = last, bestD = Infinity;
  for (let k = lap - 1; k <= lap + 1; k++) {
    const base = k * track.length;
    if (base > last + reach || base + track.length < last - reach) continue;
    for (const g of track.segs) {
      const from = base + g.at;
      if (from > last + reach || from + g.len < last - reach) continue;
      const along = Math.max(0, Math.min(g.len, (x - g.x) * g.dx + (y - g.y) * g.dy));
      const at = from + along;
      if (Math.abs(at - last) > reach) continue;
      const d = Math.hypot(x - g.x - g.dx * along, y - g.y - g.dy * along);
      if (d < bestD) { bestD = d; best = at; }
    }
  }
  return best;
}

export function headingAt(track, s) {
  const at = ((s % track.length) + track.length) % track.length;
  return track.segs.find(g => at < g.at + g.len) ?? track.segs[0];
}
