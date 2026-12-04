import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOFTOPS, buildTrack } from '../js/track.js';
import { NO_INPUT, blocked, newRunner, stepRunner } from '../js/physics.js';
import { botStep } from '../js/bot.js';
import { BODY, MOVE } from '../js/config.js';

const track = buildTrack(ROOFTOPS);
const run = (p, input, n) => { for (let i = 0; i < n; i++) p = stepRunner(p, { ...NO_INPUT, ...input }, track); return p; };
const seeded = seed => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

const floor = track.start.y;

test('running reaches top speed and stays on the floor', () => {
  const p = run({ ...newRunner(track), x: 22 * 32 }, { right: true }, 30);
  assert.equal(Math.round(p.vx), MOVE.run);
  assert.equal(p.y, floor);
});

test('a held jump rises more than seven tiles, then lands', () => {
  let p = newRunner(track), top = p.y;
  for (let i = 0; i < 70; i++) { p = run(p, { jump: true }, 1); top = Math.min(top, p.y); }
  assert.ok(floor - top > 225, String(floor - top));
  assert.ok(p.ground);
});

test('second jump works in the air, third does not', () => {
  let p = run(run(newRunner(track), { jump: true }, 15), {}, 2);
  p = run(p, { jump: true }, 1); assert.ok(p.vy < -800);
  p = run(p, {}, 8); const before = p.vy;
  p = run(p, { jump: true }, 1); assert.ok(p.vy >= before);
});

test('starting a slide gives a burst of speed', () => {
  const p = { ...newRunner(track), x: 22 * 32, vx: MOVE.run };
  assert.ok(run(p, { right: true, down: true }, 3).vx > MOVE.run + 200);
});

test('letting go keeps you gliding', () => {
  assert.ok(run({ ...newRunner(track), x: 20 * 32, vx: MOVE.run }, {}, 20).vx > 600);
});

test('hook grabs a white ceiling and swings the runner forward', () => {
  const p0 = { ...newRunner(track), x: 112 * 32, y: 28 * 32, vx: 800, ground: false };
  const hooked = run(p0, { right: true, hook: true }, 1);
  assert.ok(hooked.rope);
  assert.ok(run(hooked, { right: true, hook: true }, 20).x > p0.x + 200);
});

test('running goes up and over a hill without stopping', () => {
  let p = newRunner(track), top = p.y;
  for (let i = 0; i < 110 && p.x < 58 * 32; i++) { p = run(p, { right: true }, 1); top = Math.min(top, p.y); }
  assert.equal(top, 12 * 32);
  assert.ok(p.x >= 58 * 32 && p.vx > 700, `x ${p.x / 32} vx ${p.vx}`);
});

test('sliding downhill is faster than running', () => {
  const top = { ...newRunner(track), x: 51.5 * 32, y: 12 * 32, vx: 800 };
  assert.ok(run(top, { right: true, down: true }, 10).vx > run(top, { right: true }, 10).vx + 200);
});

test('running off the first drop carries on to the next floor down', () => {
  let p = { ...newRunner(track), x: 96 * 32, vx: MOVE.run, s: 88 * 32 };
  p = run(p, { right: true }, 90);
  assert.ok(p.y > 24 * 32 && p.x > 115 * 32, `${p.x / 32},${p.y / 32}`);
});

test('launch pads throw a runner up to the next floor', () => {
  let p = { ...newRunner(track), x: 145 * 32, y: 58 * 32, vx: -MOVE.run, s: 400 * 32 }, top = p.y;
  for (let i = 0; i < 70; i++) { p = run(p, { left: true }, 1); top = Math.min(top, p.y); }
  assert.ok(top < 43 * 32 && p.y <= 44 * 32 && p.x < 128 * 32, `${p.x / 32},${p.y / 32}`);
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
