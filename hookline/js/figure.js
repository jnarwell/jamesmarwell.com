import { C, LOOKS } from './palette.js';

const limb = (g, pts, color, w) => {
  for (const [style, width] of [[C.ink, w + 5], [color, w]]) {
    g.strokeStyle = style; g.lineWidth = width; g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke();
  }
};

// Two-part limb from a joint, by angles (0 is straight down, positive is forward).
const bend = (x, y, a, b, l1, l2) => {
  const kx = x + Math.sin(a) * l1, ky = y + Math.cos(a) * l1;
  return [[x, y], [kx, ky], [kx + Math.sin(b) * l2, ky + Math.cos(b) * l2]];
};

const HATS = [
  g => { g.moveTo(-9, -6); g.lineTo(-12, -20); g.lineTo(-2, -12); g.lineTo(6, -20); g.lineTo(9, -6); },           // ears
  g => { g.moveTo(-10, -4); g.quadraticCurveTo(-8, -18, 4, -14); g.lineTo(20, -7); g.lineTo(9, -4); },            // cap
  g => { g.moveTo(-12, 0); for (const [x, y] of [[-17, -12], [-8, -11], [-7, -22], [1, -12], [7, -20], [8, -6]]) g.lineTo(x, y); }, // spikes
  g => { g.moveTo(-3, -10); g.lineTo(-4, -22); g.lineTo(-9, -28); g.lineTo(2, -28); g.lineTo(0, -10); },          // antenna
  g => { g.moveTo(-11, -3); g.quadraticCurveTo(0, -26, 11, -3); },                                                // helmet
  g => { g.arc(-9, -11, 7, 0, 7); },                                                                              // bun
  g => { g.moveTo(-12, 2); g.lineTo(-22, -14); g.lineTo(2, -13); },                                               // fin
  g => { g.moveTo(-10, -8); g.lineTo(-12, -21); g.lineTo(-5, -14); g.lineTo(0, -23); g.lineTo(5, -14); g.lineTo(12, -21); g.lineTo(10, -8); }, // crown
];

function pose(r, time) {
  const speed = Math.abs(r.vx), step = r.x * 0.034 * r.face;
  if (r.stun > 0) return { hip: -15, lean: -1.1, legs: [[0.9, 0.2], [1.5, 0.6]], arms: [[-2.2, -2.6], [2.4, 2.8]] };
  if (r.rope) return { hip: -22, lean: 0.25, legs: [[-0.5, -1.1], [0.2, -0.7]], arms: [[-0.6, -0.2], null] };
  if (r.slide) return { hip: -7, lean: -1.25, legs: [[1.5, 1.55], [1.25, 1.8]], arms: [[-1.2, -1.5], [0.6, 1.3]] };
  if (!r.ground && r.wall) return { hip: -20, lean: -0.15, legs: [[0.9, -0.4], [0.3, -0.8]], arms: [[1.4, 2.4], [0.9, 2.2]] };
  if (!r.ground) return r.vy < 0
    ? { hip: -22, lean: 0.22, legs: [[1.1, -0.5], [-0.5, -1.0]], arms: [[2.2, 2.8], [-0.9, -0.3]] }
    : { hip: -22, lean: 0.1, legs: [[0.6, -0.1], [-0.3, -0.8]], arms: [[2.0, 2.4], [-1.9, -2.3]] };
  if (speed < 40) { const b = Math.sin(time * 4) * 0.05; return { hip: -21, lean: 0.05 + b, legs: [[0.25, 0], [-0.2, -0.1]], arms: [[0.3 + b, 0.9], [-0.3, 0.3]] }; }
  const s = Math.sin(step), k = Math.cos(step), stride = 0.5 + Math.min(speed / 860, 1) * 0.75;
  return {
    hip: -21 - Math.abs(k) * 3, lean: 0.12 + speed / 2400,
    legs: [[s * stride, s * stride - Math.max(0, k) * 1.5 - 0.1], [-s * stride, -s * stride - Math.max(0, -k) * 1.5 - 0.1]],
    arms: [[-s * 1.1, -s * 1.1 + 1.4], [s * 1.1, s * 1.1 + 1.4]],
  };
}

export function drawRunner(g, r, look, time, trail = [], { land = 0, flip = 0 } = {}) {
  const color = LOOKS[look % LOOKS.length], q = pose(r, time);
  g.save();
  g.lineCap = g.lineJoin = 'round';
  if (trail.length > 2) { // scarf follows the runner's recent path
    const pts = [[r.x - r.face * 3, r.y - 33 + (r.slide ? 18 : 0)], ...trail.slice(1, 5).map((p, i) => [p.x - r.face * i * 2, p.y - 33 + Math.sin(time * 18 - i) * i * 0.7 + (r.slide ? 18 : 0)])];
    limb(g, pts, C.white, 5);
  }
  g.translate(r.x, r.y);
  const tall = r.slide ? 0.94 : 1 + Math.min(0.32, Math.abs(r.ground || r.rope ? 0 : r.vy) / 3800) - land * 0.38;
  g.scale(r.face * 1.28 * (r.slide ? 1.3 : 1 / Math.sqrt(tall)), 1.28 * tall);
  if (flip) { g.translate(0, -24); g.rotate(flip * Math.PI * 2); g.translate(0, 24); }
  if (r.slope && r.ground) g.rotate(-r.slope * r.face * 0.35);
  const neck = [Math.sin(q.lean) * 16, q.hip - Math.cos(q.lean) * 16];
  const [a1, a2] = q.arms, [l1, l2] = q.legs;
  if (a1) limb(g, bend(neck[0], neck[1] + 3, a1[0], a1[1], 8, 8), color, 5);
  limb(g, bend(0, q.hip, l2[0], l2[1], 11, 11), C.wallHi, 6);
  limb(g, bend(0, q.hip, l1[0], l1[1], 11, 11), C.wallHi, 6);
  limb(g, [[0, q.hip], neck], color, 12);
  if (a2) limb(g, bend(neck[0], neck[1] + 3, a2[0], a2[1], 8, 8), color, 5);
  else if (r.rope) limb(g, [[neck[0], neck[1] + 3], [neck[0] + 11, neck[1] - 12]], color, 5);
  g.translate(neck[0] + Math.sin(q.lean) * 9, neck[1] - Math.cos(q.lean) * 9); g.rotate(q.lean * 0.5);
  g.fillStyle = color; g.strokeStyle = C.ink; g.lineWidth = 2.5;
  g.beginPath(); HATS[look % HATS.length](g); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill(); g.stroke();
  g.fillStyle = C.white; g.beginPath(); g.roundRect(0, -5, 11, 7, 3); g.fill(); g.stroke();
  g.restore();
  if (r.stun > 0.05) { g.strokeStyle = C.white; g.lineWidth = 3; g.beginPath(); for (let i = 0; i < 3; i++) { const a = time * 7 + i * 2.1; g.moveTo(r.x + Math.cos(a) * 20 + 3, r.y - 58 + Math.sin(a) * 6); g.arc(r.x + Math.cos(a) * 20, r.y - 58 + Math.sin(a) * 6, 3, 0, 7); } g.stroke(); }
}
