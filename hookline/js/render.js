import { HUD, RACE, TILE, VIEW } from './config.js';
import { C, LOOKS } from './palette.js';
import { makeScenery } from './scenery.js';
import { drawRunner } from './figure.js';

const FONT = "800 italic 1px 'Barlow Condensed', 'Arial Narrow', sans-serif";
const touch = matchMedia('(pointer: coarse)').matches;
const font = px => FONT.replace('1px', `${px}px`);

function label(g, text, x, y, px, { color = C.white, align = 'center', edge = px / 6 } = {}) {
  g.font = font(px); g.textAlign = align; g.textBaseline = 'middle'; g.lineJoin = 'round';
  g.strokeStyle = C.ink; g.lineWidth = edge; g.strokeText(text, x, y); g.fillStyle = color; g.fillText(text, x, y);
}

function itemIcon(g, item, x, y, s) {
  g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = C.ink; g.lineWidth = 3; g.lineJoin = 'round'; g.lineCap = 'round';
  const shape = (color, draw) => { g.fillStyle = color; g.beginPath(); draw(); g.closePath(); g.fill(); g.stroke(); };
  if (item === 'rocket') { shape('#ff5a36', () => { g.moveTo(-14, -6); g.lineTo(6, -6); g.lineTo(17, 0); g.lineTo(6, 6); g.lineTo(-14, 6); }); shape(C.trim, () => { g.moveTo(-14, -6); g.lineTo(-21, 0); g.lineTo(-14, 6); }); }
  if (item === 'crate') { shape('#d9964a', () => g.rect(-13, -13, 26, 26)); g.beginPath(); g.moveTo(-13, -13); g.lineTo(13, 13); g.moveTo(13, -13); g.lineTo(-13, 13); g.stroke(); }
  if (item === 'freeze') { for (const [c, w] of [[C.ink, 8], ['#7fe0ff', 4]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; g.moveTo(Math.cos(a) * 14, Math.sin(a) * 14); g.lineTo(-Math.cos(a) * 14, -Math.sin(a) * 14); } g.stroke(); } }
  if (item === 'swap') { for (const f of [1, -1]) shape(f > 0 ? '#35b561' : '#b65cff', () => { g.moveTo(-14 * f, -9 * f); g.lineTo(4 * f, -9 * f); g.lineTo(4 * f, -15 * f); g.lineTo(16 * f, -6 * f); g.lineTo(4 * f, 2 * f); g.lineTo(4 * f, -3 * f); g.lineTo(-14 * f, -3 * f); }); }
  g.restore();
}

export function makeRenderer(canvas, track) {
  const g = canvas.getContext('2d'), scenery = makeScenery(track);
  let moves = new Map(), firstRound = null;
  let bits = [], trails = new Map(), shake = 0, flash = null, last = 0;

  const burst = (x, y, color, n, speed, life = 0.5, size = 7) => {
    bits = [...bits, ...Array.from({ length: n }, () => { const a = Math.random() * 6.3, v = speed * (0.3 + Math.random()); return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, t: life, life, size, color }; })].slice(-260);
  };

  function onEvent(e) {
    if (e.k === 'hit' || e.k === 'smash') { burst(e.x, e.y, C.trim, 18, 420); burst(e.x, e.y, C.white, 10, 260, 0.4, 11); shake = 9; }
    if (e.k === 'out') { burst(e.x, e.y, LOOKS[e.look] ?? C.white, 34, 700, 0.8, 11); shake = 14; }
    if (e.k === 'freeze') burst(e.x, e.y, '#7fe0ff', 16, 240, 0.7);
    if (e.k === 'swap') { burst(e.x, e.y, '#35b561', 16, 300); burst(e.x2, e.y2, '#b65cff', 16, 300); }
    if (e.k === 'pick') burst(e.x, e.y, C.white, 8, 200, 0.3);
    if (e.k === 'save') burst(e.x, e.y, LOOKS[e.look] ?? C.white, 24, 420, 0.6, 10);
    if (e.k === 'go') flash = { text: 'Go!', t: 0.7 };
  }

  function runnerFx(p, dt) {
    const r = p.r, old = trails.get(p.id) ?? [];
    const jumped = old[0] && Math.hypot(old[0].x - r.x, old[0].y - r.y) > 150;
    trails = new Map(trails).set(p.id, [{ x: r.x, y: r.y }, ...(jumped ? [] : old)].slice(0, 16));
    if (!p.alive) return;
    const fast = Math.hypot(r.vx, r.vy) > 950;
    if (r.ground && Math.abs(r.vx) > 300 && Math.random() < dt * (r.slide ? 60 : 14)) bits = [...bits, { x: r.x - r.face * 12, y: r.y - 3, vx: -r.vx * 0.15, vy: -40 - Math.random() * 60, t: 0.35, life: 0.35, size: 6, color: r.slide ? C.trim : C.white }];
    if (fast && trails.get(p.id).length > 3) {
      const pts = trails.get(p.id);
      g.strokeStyle = LOOKS[p.look]; g.lineCap = 'round';
      for (let i = 1; i < pts.length; i++) { g.globalAlpha = 0.4 * (1 - i / pts.length); g.lineWidth = 26 * (1 - i / pts.length); g.beginPath(); g.moveTo(pts[i - 1].x, pts[i - 1].y - 22); g.lineTo(pts[i].x, pts[i].y - 22); g.stroke(); }
      g.globalAlpha = 1;
    }
  }

  // Landing squash and the flip on a second jump, worked out from how each runner moves.
  function motion(p, dt) {
    const o = moves.get(p.id) ?? { land: 0, flip: 0, vy: 0, ground: true };
    const landed = p.r.ground && !o.ground && o.vy > 500, flipped = !p.r.ground && !o.ground && !p.r.rope && p.r.vy < -500 && p.r.vy < o.vy - 300;
    const next = { land: landed ? 1 : Math.max(0, o.land - dt * 6), flip: p.r.ground || p.r.rope ? 0 : flipped ? 0.001 : o.flip && o.flip + dt * 2.6 < 1 ? o.flip + dt * 2.6 : 0, vy: p.r.vy, ground: p.r.ground };
    moves = new Map(moves).set(p.id, next);
    if (landed) bits = [...bits, ...[-1, 1].flatMap(d => [1, 2, 3].map(n => ({ x: p.r.x, y: p.r.y - 4, vx: d * n * 110, vy: -60 * n, t: 0.35, life: 0.35, size: 10, color: C.white })))];
    return next;
  }

  function drawWorld(w, me, time, dt) {
    for (const pad of track.pads) for (let x = 0; x < pad.w; x += 32) {
      const on = (Math.floor(time * 12) - x / 32) % 5 === 0;
      g.fillStyle = on ? C.white : '#ff5a36'; g.beginPath();
      const y = pad.y + TILE, { dir } = pad, cx = pad.x + x + 16;
      g.moveTo(cx - 9 * dir, y); g.lineTo(cx + 2 * dir, y); g.lineTo(cx + 11 * dir, y + 5); g.lineTo(cx + 2 * dir, y + 10); g.lineTo(cx - 9 * dir, y + 10); g.lineTo(cx, y + 5); g.fill();
    }
    for (const l of track.launchers) for (let x = 8; x < l.w; x += 44) {
      const up = (time * 2.4 + x / 200) % 1, y = l.y + TILE;
      g.fillStyle = '#ff5a36'; g.fillRect(l.x + x, y - 5, 30, 11);
      g.strokeStyle = '#ff5a36'; g.lineWidth = 7; g.lineCap = g.lineJoin = 'round'; g.globalAlpha = 1 - up;
      g.beginPath(); g.moveTo(l.x + x + 2, y - 18 - up * 130); g.lineTo(l.x + x + 15, y - 32 - up * 130); g.lineTo(l.x + x + 28, y - 18 - up * 130); g.stroke(); g.globalAlpha = 1;
    }
    for (const s of track.signs) {
      const text = (touch ? { down: 'Slide', hook: 'Hold Hook' } : { down: '↓ slide', hook: 'Hold X' })[s.action];
      g.font = font(30); const w2 = g.measureText(text).width / 2 + 16;
      g.fillStyle = C.trim; g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.roundRect(s.x - w2, s.y - 22, w2 * 2, 44, 6); g.fill(); g.stroke();
      g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, s.x, s.y + 2);
    }
    track.boxes.forEach((b, i) => {
      if (w.boxes[i] > 0) return;
      g.save(); g.translate(b.x, b.y + Math.sin(time * 3 + i) * 5); g.rotate(Math.sin(time * 2 + i) * 0.12);
      g.fillStyle = C.trim; g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.roundRect(-18, -18, 36, 36, 7); g.fill(); g.stroke(); g.restore();
      label(g, '?', b.x - 1, b.y + Math.sin(time * 3 + i) * 5 + 1, 30);
    });
    for (const c of w.crates) itemIcon(g, 'crate', c.x, c.y - 15, 1.1);
    for (const p of w.players) {
      if (!p.alive || !p.r.rope) continue;
      const x = p.r.x + p.r.face * 14, y = p.r.y - 48;
      for (const [c, lw] of [[C.ink, 7], [C.white, 3]]) { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(x, y); g.lineTo(p.r.rope.x, p.r.rope.y); g.stroke(); }
      g.fillStyle = LOOKS[p.look]; g.beginPath(); g.arc(p.r.rope.x, p.r.rope.y, 7, 0, 7); g.fill(); g.stroke();
    }
    for (const p of w.players) { runnerFx(p, dt); motion(p, dt); }
    for (const p of w.players) if (p.alive && p.id !== me) drawRunner(g, p.r, p.look, time, trails.get(p.id), moves.get(p.id));
    const mine = w.players.find(p => p.id === me);
    if (mine?.alive) drawRunner(g, mine.r, mine.look, time, trails.get(me), moves.get(me));
    for (const p of w.players) if (p.alive) label(g, p.id === me ? '▼' : p.name, p.r.x, p.r.y - 94, p.id === me ? 20 : 19, { color: LOOKS[p.look], edge: 5 });
    for (const s of w.shots) { g.save(); g.translate(s.x, s.y); g.rotate(s.a ?? 0); itemIcon(g, 'rocket', 0, 0, 1.2); g.restore(); if (Math.random() < dt * 60) bits = [...bits, { x: s.x, y: s.y, vx: 0, vy: 0, t: 0.4, life: 0.4, size: 11, color: C.white }]; }
    bits = bits.flatMap(b => (b.t > dt ? [{ ...b, x: b.x + b.vx * dt, y: b.y + b.vy * dt, vy: b.vy + 500 * dt, t: b.t - dt }] : []));
    for (const b of bits) { g.fillStyle = b.color; g.globalAlpha = Math.min(1, b.t / b.life * 1.5); const s = b.size * b.t / b.life; g.fillRect(b.x - s / 2, b.y - s / 2, s, s); }
    g.globalAlpha = 1;
  }

  function drawFrame(box) {
    if (box >= 0.999) return;
    const w = VIEW.w * box, h = VIEW.h * box, x = (VIEW.w - w) / 2, y = (VIEW.h - h) / 2;
    g.fillStyle = C.danger; g.globalAlpha = 0.82; g.beginPath(); g.rect(0, 0, VIEW.w, VIEW.h); g.rect(x, y, w, h); g.fill('evenodd'); g.globalAlpha = 1;
    g.strokeStyle = C.white; g.lineWidth = 5; g.strokeRect(x, y, w, h);
  }

  // Runners off the edge get a marker there, filling red as their time runs out.
  function drawAway(w) {
    for (const p of w.players) {
      if (!p.alive || !p.away) continue;
      const halfW = VIEW.w / 2 * w.box - 60, halfH = VIEW.h / 2 * w.box - 60, dx = p.r.x - w.cam.x, dy = p.r.y - 22 - w.cam.y;
      const x = VIEW.w / 2 + Math.max(-halfW, Math.min(halfW, dx)), y = VIEW.h / 2 + Math.max(-halfH, Math.min(halfH, dy));
      const a = Math.atan2(VIEW.h / 2 + dy - y, VIEW.w / 2 + dx - x);
      g.save(); g.translate(x, y); g.fillStyle = LOOKS[p.look]; g.strokeStyle = C.ink; g.lineWidth = 5;
      g.beginPath(); g.arc(0, 0, 34, 0, 7); g.fill(); g.stroke();
      g.rotate(a); g.beginPath(); g.moveTo(40, -14); g.lineTo(58, 0); g.lineTo(40, 14); g.fill(); g.restore();
      g.strokeStyle = C.danger; g.lineWidth = 10; g.beginPath(); g.arc(x, y, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, p.away / RACE.grace)); g.stroke();
      label(g, '!', x, y + 2, 48);
    }
  }

  function drawHud(w, me, time) {
    const n = w.players.length, gap = Math.min(190, (HUD.w - 420) / Math.max(n, 1));
    w.players.forEach((p, i) => {
      const x = HUD.w / 2 + (i - (n - 1) / 2) * gap;
      g.globalAlpha = p.alive || w.phase === 'count' ? 1 : 0.4;
      g.fillStyle = LOOKS[p.look]; g.strokeStyle = C.ink; g.lineWidth = 4;
      g.beginPath(); g.roundRect(x - gap / 2 + 8, 18, gap - 16, 36, 6); g.fill(); g.stroke();
      label(g, p.name, x, 37, 24, { edge: 5 });
      if (p.alive && p.saves) { g.fillStyle = C.white; g.beginPath(); g.arc(x + gap / 2 - 12, 20, 11, 0, 7); g.fill(); g.stroke(); g.fillStyle = C.ink; g.fillRect(x + gap / 2 - 18, 18, 12, 4); g.fillRect(x + gap / 2 - 14, 14, 4, 12); }
      for (let k = 0; k < RACE.winsNeeded; k++) { g.beginPath(); g.arc(x + (k - 1) * 22, 70, 8, 0, 7); g.fillStyle = k < p.wins ? C.trim : C.ink; g.fill(); g.stroke(); }
      g.globalAlpha = 1;
    });
    const mine = w.players.find(p => p.id === me);
    const base = touch ? 220 : HUD.h; // thumbs cover the bottom corners
    if (mine?.alive) {
      g.fillStyle = C.ink; g.beginPath(); g.roundRect(28, base - 108, 80, 80, 10); g.fill();
      if (mine.item) itemIcon(g, mine.item, 68, base - 68, 1.7);
      g.fillStyle = C.ink; g.beginPath(); g.roundRect(120, base - 58, 300, 30, 8); g.fill();
      g.fillStyle = C.trim; if (mine.r.boost > 0.01) { g.beginPath(); g.roundRect(126, base - 52, 288 * mine.r.boost, 18, 4); g.fill(); }
      label(g, 'Boost', 124, base - 76, 26, { align: 'left' });
    }
    firstRound = me ? firstRound ?? w.round : null;
    if (mine && !touch && (w.phase === 'count' || w.round <= firstRound + 1) && (mine.alive || w.phase === 'count')) {
      const keys = [['← →', 'run'], ['Space', 'jump ×2'], ['↓', 'slide'], ['X', 'hold to swing'], ['Shift', 'boost'], ['C', 'item']];
      g.font = font(28);
      const sizes = keys.map(([k, t]) => [g.measureText(k).width + 24, g.measureText(t).width]);
      let x = HUD.w / 2 - sizes.reduce((n, [a, b]) => n + a + b + 42, -32) / 2;
      keys.forEach(([k, t], i) => {
        g.fillStyle = C.white; g.strokeStyle = C.ink; g.lineWidth = 4; g.beginPath(); g.roundRect(x, 104, sizes[i][0], 42, 7); g.fill(); g.stroke();
        g.fillStyle = C.ink; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = font(28); g.fillText(k, x + sizes[i][0] / 2, 127);
        label(g, t, x + sizes[i][0] + 10, 127, 28, { align: 'left', edge: 6 });
        x += sizes[i][0] + sizes[i][1] + 42;
      });
    }
    const mid = HUD.h * 0.36;
    if (w.phase === 'count') { const k = Math.ceil(w.t); label(g, String(k), HUD.w / 2, mid, 190 + (w.t % 1) * 90, { color: C.trim }); }
    if (flash) label(g, flash.text, HUD.w / 2, mid, 240, { color: C.trim });
    const won = w.players.find(p => p.id === w.winner);
    if (won && w.phase === 'round') label(g, `${won.name} takes the round`, HUD.w / 2, mid, 104, { color: LOOKS[won.look] });
    if (won && w.phase === 'match') {
      g.fillStyle = C.ink; g.globalAlpha = 0.8; g.fillRect(0, mid - 120, HUD.w, 240); g.globalAlpha = 1;
      label(g, `${won.name} wins!`, HUD.w / 2, mid - 12, 170, { color: LOOKS[won.look] });
      label(g, `Next match in ${Math.ceil(w.t)}`, HUD.w / 2, mid + 86, 34);
    }
    if (mine && !mine.alive && w.phase === 'race') label(g, mine.wins || w.t > 1 ? 'You’re out. Next round soon.' : 'You’re in next round', HUD.w / 2, HUD.h - 60, 40);
  }

  return {
    onEvent,
    draw(w, me, now) {
      const dt = Math.min(0.05, now - last); last = now;
      const dpr = Math.min(devicePixelRatio || 1, 2), bw = Math.round(canvas.clientWidth * dpr), bh = Math.round(canvas.clientHeight * dpr);
      if (canvas.width !== bw || canvas.height !== bh) { canvas.width = bw; canvas.height = bh; }
      const k = bw / VIEW.w;
      g.setTransform(k, 0, 0, k, 0, 0);
      scenery.back(g, w.cam);
      shake *= Math.exp(-9 * dt);
      const sx = (Math.random() - 0.5) * shake, sy = (Math.random() - 0.5) * shake;
      g.save(); g.translate(VIEW.w / 2 - w.cam.x + sx, VIEW.h / 2 - w.cam.y + sy);
      scenery.front(g, w.cam, Math.min(2, Math.max(1, Math.ceil(k * 2) / 2)));
      drawWorld(w, me, now, dt);
      g.restore();
      drawFrame(w.box);
      drawAway(w);
      if (flash) { flash = flash.t > dt ? { ...flash, t: flash.t - dt } : null; }
      g.setTransform(bw / HUD.w, 0, 0, bw / HUD.w, 0, 0);
      drawHud(w, me, now);
    },
  };
}
