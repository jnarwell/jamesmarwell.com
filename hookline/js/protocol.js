// Messages between devices. Everything received is checked here before the game uses it.
import { TILE } from './config.js';

const num = (v, lo, hi) => (Number.isFinite(v) ? Math.max(lo, Math.min(hi, v)) : null);
const round = v => Math.round(v * 10) / 10;

export const cleanName = v => String(v ?? '').replace(/[^\p{L}\p{N} _.'-]/gu, '').trim().slice(0, 12) || 'Runner';
export const cleanCode = v => (/^[A-Z2-9]{5}$/.test(String(v ?? '').toUpperCase()) ? String(v).toUpperCase() : null);
export const makeCode = (rng = Math.random) => Array.from({ length: 5 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(rng() * 31)]).join('');

export const packRunner = r => ({
  x: round(r.x), y: round(r.y), vx: Math.round(r.vx), vy: Math.round(r.vy), face: r.face, ground: r.ground, wall: r.wall,
  slide: r.slide, slope: r.slope, lift: r.lift, rope: r.rope && { x: round(r.rope.x), y: round(r.rope.y) },
  boost: Math.round(r.boost * 100) / 100, stun: Math.round(r.stun * 100) / 100, s: round(r.s),
});

export const packWorld = w => ({ ...w, players: w.players.map(p => ({ ...p, r: packRunner(p.r) })) });

export function readRunner(m, last, track) {
  if (!m || typeof m !== 'object') return null;
  const x = num(m.x, 0, track.w * TILE), y = num(m.y, 0, track.h * TILE), vx = num(m.vx, -2000, 2000), vy = num(m.vy, -2000, 2000);
  const s = num(m.s, last.s - 900, last.s + 900), boost = num(m.boost, 0, 1), stun = num(m.stun, 0, 2);
  if ([x, y, vx, vy, s, boost, stun].includes(null)) return null;
  const rx = num(m.rope?.x, 0, track.w * TILE), ry = num(m.rope?.y, 0, track.h * TILE);
  return { ...last, x, y, vx, vy, s, boost, stun, face: m.face < 0 ? -1 : 1, wall: Math.sign(m.wall) || 0, ground: Boolean(m.ground),
    slide: Boolean(m.slide), slope: Math.sign(m.slope) || 0, lift: num(m.lift, 0, 4) ?? 0, rope: rx === null || ry === null ? null : { x: rx, y: ry } };
}
