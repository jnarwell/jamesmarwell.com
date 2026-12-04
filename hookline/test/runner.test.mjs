import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOFTOPS, buildTrack } from '../js/track.js';
import { NO_INPUT, blocked, newRunner, stepRunner } from '../js/physics.js';
import { botStep } from '../js/bot.js';
import { BODY, MOVE } from '../js/config.js';

const track = buildTrack(ROOFTOPS);
const run = (p, input, n) => { for (let i = 0; i < n; i++) p = stepRunner(p, { ...NO_INPUT, ...input }, track); return p; };
const seeded = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

test('running reaches top speed and stays on the floor', () => {
  const p = run({ ...newRunner(track), x: 24 * 32 }, { right: true }, 30);
  assert.equal(Math.round(p.vx), MOVE.run);
  assert.equal(p.y, track.start.y);
  assert.ok(p.ground);
});

test('a held jump rises about four tiles, then lands', () => {
  let p = newRunner(track), top = p.y;
  for (let i = 0; i < 60; i++) { p = run(p, { jump: true }, 1); top = Math.min(top, p.y); }
  assert.ok(track.start.y - top > 120 && track.start.y - top < 145, String(track.start.y - top));
  assert.ok(p.ground);
});

test('second jump works in the air, third does not', () => {
  let p = run(run(newRunner(track), { jump: true }, 15), {}, 2);
  p = run(p, { jump: true }, 1); assert.ok(p.vy < -500);
  p = run(p, {}, 15); const before = p.vy;
  p = run(p, { jump: true }, 1); assert.ok(p.vy >= before);
});

test('hook grabs a white ceiling and swings the runner forward', () => {
  const p0 = { ...newRunner(track), x: 102 * 32, y: 31 * 32, vx: 600, ground: false, s: 78 * 32 };
  const hooked = run(p0, { right: true, hook: true }, 1);
  assert.ok(hooked.rope);
  assert.ok(run(hooked, { right: true, hook: true }, 30).x > p0.x + 200);
});

test('running goes up and over a hill without stopping', () => {
  let p = newRunner(track), top = p.y;
  for (let i = 0; i < 110 && p.x < 54 * 32; i++) { p = run(p, { right: true }, 1); top = Math.min(top, p.y); }
  assert.equal(top, 30 * 32);
  assert.ok(p.x >= 54 * 32 && p.vx > 450, `x ${p.x / 32} vx ${p.vx}`);
});

test('sliding downhill is faster than running', () => {
  const top = { ...newRunner(track), x: 48 * 32, y: 30 * 32, vx: 620, s: 24 * 32 };
  assert.ok(run(top, { right: true, down: true }, 14).vx > run(top, { right: true }, 14).vx + 30);
});

test('input does nothing while stunned', () => {
  assert.equal(run({ ...newRunner(track), stun: 1 }, { right: true }, 20).vx, 0);
});

test('bots lap the track without getting inside walls', () => {
  for (const seed of [1, 2, 3, 4, 5, 6]) {
    const rng = seeded(seed);
    let p = newRunner(track), brain = null, frames = 0;
    const from = p.s;
    while (p.s - from < track.length * 2 && frames < 60 * 90) {
      const r = botStep(brain, p, track, 24, rng);
      brain = r.brain; p = stepRunner(p, r.input, track); frames++;
      assert.ok(!blocked(track, p.x, p.y, p.slide ? BODY.slide : BODY.stand, 24), `in wall at ${p.x},${p.y}`);
    }
    console.log(`seed ${seed}: ${((p.s - from) / track.length).toFixed(2)} laps in ${(frames / 60).toFixed(1)}s, at tile ${(p.x / 32).toFixed(0)},${(p.y / 32).toFixed(0)}`);
    assert.ok(p.s - from >= track.length * 2);
  }
});
