import { TILE as T, VIEW } from './config.js';
import { AIR, DOWN, HOOK, UP, isSolid } from './track.js';
import { C } from './palette.js';

const CHUNK = 16, KEEP = matchMedia('(pointer: coarse)').matches ? 34 : 56;
const hash = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };
const canvas = (w, h) => Object.assign(document.createElement('canvas'), { width: Math.ceil(w), height: Math.ceil(h) });

function skyline(color, width, height, minH, seed, lit) {
  const cv = canvas(width, height), g = cv.getContext('2d');
  for (let x = 0, i = 0; x < width; i++) {
    const w = Math.min(70 + hash(i, seed) * 110, width - x), h = minH + hash(i, seed + 1) * (height - minH - 40), top = height - h;
    g.fillStyle = color;
    g.fillRect(x, top, w + 1, h);
    if (hash(i, seed + 2) > 0.6) g.fillRect(x + w * 0.45, top - 34, 5, 34);
    if (hash(i, seed + 3) > 0.65) { g.beginPath(); g.moveTo(x, top + 1); g.lineTo(x + w, top - 28); g.lineTo(x + w, top + 1); g.fill(); }
    if (lit) for (let wy = top + 18; wy < height; wy += 30) for (let wx = x + 12; wx < x + w - 18; wx += 24) {
      if (hash(wx, wy) > 0.62) { g.fillStyle = C.glass; g.globalAlpha = 0.55; g.fillRect(wx, wy, 11, 15); g.globalAlpha = 1; }
    }
    x += w;
  }
  return cv;
}

export function makeScenery(track) {
  const cell = (c, r) => (c < 0 || r < 0 || c >= track.w || r >= track.h ? 1 : track.cells[r * track.w + c]);
  const layers = [
    { img: skyline(C.far, 2000, 520, 160, 3, false), speed: 0.08, drop: 0 },
    { img: skyline(C.mid, 2400, 460, 120, 9, false), speed: 0.18, drop: 50 },
    { img: skyline(C.near, 2800, 420, 90, 17, true), speed: 0.34, drop: 120 },
  ];
  const chunks = new Map();

  function drawCell(g, c, r, kind) {
    const x = c * T, y = r * T;
    if (kind === UP || kind === DOWN) {
      g.fillStyle = C.wall;
      g.beginPath(); g.moveTo(x, y + T); g.lineTo(x + T, y + T); g.lineTo(kind === UP ? x + T : x, y); g.fill();
      return;
    }
    g.fillStyle = C.wall; g.fillRect(x, y, T, T);
    const bay = hash(Math.floor(c / 3), Math.floor(r / 3));
    const deep = isSolid(cell(c, r - 1)) && isSolid(cell(c, r + 1)) && isSolid(cell(c - 1, r)) && isSolid(cell(c + 1, r));
    if (deep && c % 3 === 1 && bay > 0.4) {
      g.fillStyle = bay > 0.78 ? C.glass : C.ink; g.globalAlpha = bay > 0.78 ? 0.85 : 0.55;
      g.fillRect(x + 5, y + 6, T - 10, T - 12); g.globalAlpha = 1;
    } else if (hash(c, r) > 0.7) {
      g.fillStyle = C.wallHi; g.fillRect(x + 4, y + 8 + hash(r, c) * 12, 18, 5);
    }
  }

  function drawEdges(g, c, r, kind) {
    const x = c * T, y = r * T;
    if (kind === AIR) return;
    if (kind === UP || kind === DOWN) {
      g.strokeStyle = C.trim; g.lineWidth = 7; g.lineCap = 'round';
      g.beginPath(); g.moveTo(x, kind === UP ? y + T + 2 : y + 2); g.lineTo(x + T, kind === UP ? y + 2 : y + T + 2); g.stroke();
      return;
    }
    if (cell(c, r - 1) === AIR) { g.fillStyle = C.trim; g.fillRect(x, y, T, 6); g.fillStyle = C.ink; g.fillRect(x, y + 6, T, 3); }
    if (cell(c - 1, r) === AIR) { g.fillStyle = C.ink; g.fillRect(x, y, 4, T); }
    if (cell(c + 1, r) === AIR) { g.fillStyle = C.ink; g.fillRect(x + T - 4, y, 4, T); }
    if (cell(c, r + 1) !== AIR) return;
    if (kind === HOOK) {
      g.fillStyle = C.white; g.fillRect(x, y + T - 16, T, 16);
      g.fillStyle = C.hookShade;
      g.beginPath(); g.moveTo(x + 4, y + T); g.lineTo(x + 14, y + T - 16); g.lineTo(x + 22, y + T - 16); g.lineTo(x + 12, y + T); g.fill();
    } else { g.fillStyle = C.ink; g.fillRect(x, y + T - 5, T, 5); }
  }

  function drawProp(g, c, r) {
    const pick = hash(c, r + 50), x = c * T + T / 2, y = r * T;
    g.fillStyle = C.near; g.strokeStyle = C.near; g.lineCap = 'round';
    if (pick > 0.86) { // street light
      g.lineWidth = 6; g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 150); g.lineTo(x + 34, y - 160); g.stroke();
      g.fillStyle = C.glass; g.fillRect(x + 24, y - 158, 26, 8);
      g.globalAlpha = 0.16; g.beginPath(); g.moveTo(x + 26, y - 150); g.lineTo(x + 48, y - 150); g.lineTo(x + 92, y); g.lineTo(x - 18, y); g.fill(); g.globalAlpha = 1;
    } else if (pick > 0.7) { // planter
      g.fillRect(x - 18, y - 16, 36, 16);
      g.fillStyle = '#4f9e6b';
      for (const [dx, dy, s] of [[-10, -26, 14], [9, -28, 15], [0, -40, 15]]) { g.beginPath(); g.arc(x + dx, y + dy, s, 0, 7); g.fill(); }
    } else if (pick > 0.58) { // vent
      g.fillRect(x - 22, y - 34, 44, 34); g.fillStyle = C.mid;
      for (let i = 0; i < 4; i++) g.fillRect(x - 16, y - 29 + i * 7, 32, 3);
    }
  }

  function chunk(i, j, scale) {
    const key = `${i}:${j}:${scale}`;
    if (chunks.has(key)) return chunks.get(key);
    const size = (CHUNK * T + 4) * scale, cv = canvas(size, size), g = cv.getContext('2d');
    g.scale(scale, scale); g.translate(2 - i * CHUNK * T, 2 - j * CHUNK * T);
    const each = (fn, pad, below = pad) => { for (let r = j * CHUNK - pad; r < (j + 1) * CHUNK + below; r++) for (let c = i * CHUNK - pad; c < (i + 1) * CHUNK + pad; c++) fn(c, r, cell(c, r)); };
    each((c, r, k) => { if (c % 3 === 0 && isSolid(k) && cell(c, r - 1) === AIR && cell(c, r - 5) === AIR) drawProp(g, c, r); }, 4, 7);
    each((c, r, k) => { if (k !== AIR) drawCell(g, c, r, k); }, 1);
    each((c, r, k) => drawEdges(g, c, r, k), 1);
    if (chunks.size > KEEP) chunks.delete(chunks.keys().next().value);
    chunks.set(key, cv);
    return cv;
  }

  return {
    back(g, cam) {
      const sky = g.createLinearGradient(0, 0, 0, VIEW.h);
      C.sky.forEach((c, i) => sky.addColorStop(i / 2, c));
      g.fillStyle = sky; g.fillRect(0, 0, VIEW.w, VIEW.h);
      g.fillStyle = C.white; g.globalAlpha = 0.75; g.beginPath(); g.arc(VIEW.w * 0.72 - cam.x * 0.015, 230, 92, 0, 7); g.fill(); g.globalAlpha = 1;
      for (const { img, speed, drop } of layers) {
        const y = VIEW.h - img.height + drop - cam.y * speed * 0.4 + 120;
        for (let x = -((cam.x * speed) % img.width); x < VIEW.w; x += img.width) g.drawImage(img, Math.floor(x), y);
        g.fillStyle = C.near; if (y + img.height < VIEW.h) g.fillRect(0, y + img.height - 1, VIEW.w, VIEW.h);
      }
    },
    front(g, cam, scale) {
      const size = CHUNK * T, left = cam.x - VIEW.w / 2, top = cam.y - VIEW.h / 2;
      const range = (from, span, cells) => [Math.max(0, Math.floor(from / size)), Math.min(Math.ceil(cells / CHUNK) - 1, Math.floor((from + span) / size))];
      const [i0, i1] = range(left, VIEW.w, track.w), [j0, j1] = range(top, VIEW.h, track.h);
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) g.drawImage(chunk(i, j, scale), i * size - 2, j * size - 2, size + 4, size + 4);
      const w = track.w * T, h = track.h * T, far = VIEW.w;
      g.fillStyle = C.wall;
      g.fillRect(-far, h - 1, w + far * 2, far); g.fillRect(-far, -far, w + far * 2, far + 1);
      g.fillRect(-far, 0, far + 1, h); g.fillRect(w - 1, 0, far, h);
    },
  };
}
