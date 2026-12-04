import { NO_INPUT, stepRunner } from './physics.js';
import { headingAt } from './track.js';

const SEG = 12, SEGS = 5, REPLAN = 6;
const BUTTONS = ['none', 'none', 'jump', 'jump', 'hook', 'down', 'boost'];

const randomMove = (forward, rng) => ({
  dir: rng() < 0.85 ? forward : -forward,
  button: BUTTONS[Math.floor(rng() * BUTTONS.length)],
});

// Buttons are let go on the last frame of each move so the next move can press them again.
function inputFor(move, frame) {
  const held = frame < SEG - 1 || move.button === 'down' || move.button === 'boost' || move.button === 'hook';
  return { ...NO_INPUT, left: move.dir < 0, right: move.dir > 0, ...(held && move.button !== 'none' ? { [move.button]: true } : {}) };
}

function score(runner, plan, offset, track) {
  let p = runner;
  for (let f = offset; f < SEG * SEGS; f++) p = stepRunner(p, inputFor(plan[Math.floor(f / SEG)], f % SEG), track);
  return p.s - runner.s + Math.hypot(p.vx, p.vy) * 0.12;
}

// Tries several possible next seconds in the real physics and follows the best one.
export function botStep(brain, runner, track, tries, rng = Math.random) {
  const forward = Math.sign(headingAt(track, runner.s + 120).dx) || runner.face;
  let { plan, frame } = brain ?? { plan: null, frame: 0 };
  if (plan && frame >= SEG) { plan = [...plan.slice(1), randomMove(forward, rng)]; frame -= SEG; }
  if (!plan || frame % REPLAN === 0) {
    let best = plan ? score(runner, plan, frame, track) : -Infinity;
    for (let i = 0; i < tries; i++) {
      const keep = plan && i % 2 ? Math.floor(rng() * SEGS) : 0;
      const next = Array.from({ length: SEGS }, (_, k) => (k < keep ? plan[k] : randomMove(forward, rng)));
      const value = score(runner, next, frame, track);
      if (value > best) { best = value; plan = next; }
    }
  }
  return { brain: { plan, frame: frame + 1 }, input: inputFor(plan[0], frame) };
}
