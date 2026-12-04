import { TILE } from './config.js';

export const AIR = 0, SOLID = 1, HOOK = 2, UP = 3, DOWN = 4; // UP is a / slope, DOWN is a \ slope
export const isSolid = cell => cell === SOLID || cell === HOOK;

// Everything is solid until carved. Rectangles are [x, y, w, h] in tiles; later steps draw over earlier ones.
export const ROOFTOPS = {
  name: 'Rooftops', w: 220, h: 38,
  build: [
    [AIR, 4, 21, 212, 12],    // lower street, run right
    [AIR, 4, 6, 212, 12],     // upper street, run left
    [AIR, 196, 6, 20, 27],    // climb
    [AIR, 4, 6, 16, 27],      // drop
    // lower street
    [SOLID, 43, 30, 6, 3], [SOLID, 56, 31, 3, 2], [SOLID, 66, 29, 4, 4],
    [SOLID, 80, 27, 9, 5],    // slide under or go over
    [AIR, 104, 33, 20, 3], [HOOK, 98, 21, 30, 2],
    [SOLID, 138, 30, 5, 3], [SOLID, 146, 27, 5, 2], [SOLID, 154, 30, 5, 3],
    [HOOK, 168, 21, 16, 2], [SOLID, 172, 29, 6, 4],
    // climb
    [SOLID, 201, 30, 15, 3], [SOLID, 207, 27, 9, 3], [SOLID, 212, 24, 4, 3], [SOLID, 201, 21, 5, 1],
    // upper street
    [SOLID, 172, 16, 3, 2], [HOOK, 146, 6, 22, 2], [SOLID, 152, 13, 8, 5],
    [SOLID, 122, 12, 10, 5],  // slide under or go over
    [SOLID, 104, 15, 4, 3], [SOLID, 94, 13, 5, 1], [HOOK, 62, 6, 24, 2], [SOLID, 68, 14, 4, 4], [SOLID, 78, 14, 4, 4],
    [SOLID, 52, 15, 6, 3],
    // drop
    [SOLID, 14, 25, 6, 1],
  ],
  // [kind, x, y, n]: n slope tiles from the left end, filled solid underneath
  ramps: [
    [UP, 40, 32, 3], [DOWN, 49, 30, 3], [UP, 168, 32, 4], [DOWN, 178, 29, 4],
    [UP, 198, 32, 3], [UP, 204, 29, 3], [UP, 209, 26, 3],
    [DOWN, 58, 15, 3], [UP, 49, 17, 3],
  ],
  pads: [[90, 32, 10], [158, 32, 8], [184, 17, 8], [110, 17, 8], [24, 17, 10]],
  boxes: [[62, 27], [114, 29], [148, 24], [180, 30], [164, 14], [116, 14], [74, 11], [32, 15]],
  line: [[24, 31], [196, 31], [206, 28], [212, 22], [202, 17], [190, 16], [20, 16], [12, 18], [10, 29], [24, 31]],
  start: [36, 33],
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
    pads: def.pads.map(([x, y, w]) => ({ x: px(x), y: px(y), w: px(w) })),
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
