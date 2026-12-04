import { BODY, DT, MOVE as M, TILE } from './config.js';
import { AIR, HOOK, cellAt, isSolid, progress, slopeAt } from './track.js';

export const NO_INPUT = Object.freeze({ left: false, right: false, down: false, jump: false, hook: false, boost: false });

// x is the middle of the runner, y is the feet.
export function newRunner(track, slot = 0) {
  const x = track.start.x - slot * 46, y = track.start.y;
  return { x, y, vx: 0, vy: 0, face: 1, ground: true, air: 0, wall: 0, airJump: true, slide: false, slideRest: 0, cut: false, slope: 0, lift: 0,
    rope: null, boost: 0.5, stun: 0, push: 0, heldJump: false, heldHook: false, s: progress(track, x, y, track.start.x - track.segs[0].x) };
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const toward = (v, target, by) => v < target ? Math.min(target, v + by) : Math.max(target, v - by);

// Feet may overlap the corner of the next tile while on a slope; `lift` ignores that much above the feet.
const SLOPE_LIFT = 18;

export function blocked(track, x, y, h, lift = 0) {
  const l = x - BODY.halfW, r = x + BODY.halfW - 0.01, top = y - h, bottom = Math.max(top, y - lift - 0.01);
  for (let yy = top; ; yy = Math.min(yy + TILE, bottom)) {
    if (isSolid(cellAt(track, l, yy)) || isSolid(cellAt(track, r, yy))) return true;
    if (yy >= bottom) return false;
  }
}

function castHook(track, x, y, face) {
  const step = 6, d = Math.SQRT1_2 * step;
  for (let i = 1; i * step <= M.hookRange; i++) {
    const hx = x + face * d * i, hy = y - d * i, cell = cellAt(track, hx, hy);
    if (cell === AIR) continue;
    const len = Math.hypot(hx - x, hy - y);
    return cell === HOOK ? { x: hx, y: hy, len, min: len * M.hookMinScale } : null;
  }
  return null;
}

function runSpeed(vx, dir, ground, slide, boosting, push) {
  if (slide && ground) {
    return dir && Math.abs(vx) < M.crawl ? toward(vx, dir * M.crawl, M.groundAccel * DT) : toward(vx, 0, M.slideDrag * DT);
  }
  if (!dir) return toward(vx, 0, (ground ? M.friction : M.friction * 0.15) * DT);
  const top = (boosting ? M.boostSpeed : M.run) * (1 + push);
  if (vx * dir > top) return toward(vx, dir * top, M.overspeedDrag * DT);
  const accel = (ground ? M.groundAccel : M.airAccel) + (boosting ? M.boostAccel : 0);
  return toward(vx, dir * top, accel * DT);
}

function swing(p, h, vx, vy) {
  const cy = p.y - h / 2, len = Math.max(p.rope.min, p.rope.len - M.hookReel * DT);
  const nx = p.x + vx * DT, ny = cy + vy * DT;
  const dx = nx - p.rope.x, dy = ny - p.rope.y, d = Math.hypot(dx, dy);
  const rope = { ...p.rope, len };
  if (d <= len) return { vx, vy, rope };
  return { vx: (p.rope.x + dx / d * len - p.x) / DT, vy: (p.rope.y + dy / d * len - cy) / DT, rope };
}

function moveX(track, x, y, h, dx, lift) {
  const nx = x + dx;
  if (!dx || !blocked(track, nx, y, h, lift)) return { x: nx, hit: 0 };
  const dir = Math.sign(dx);
  const edge = dir > 0 ? Math.floor((nx + BODY.halfW) / TILE) * TILE - BODY.halfW : Math.ceil((nx - BODY.halfW) / TILE) * TILE + BODY.halfW;
  return { x: dir > 0 ? Math.max(x, Math.min(nx, edge)) : Math.min(x, Math.max(nx, edge)), hit: dir };
}

function moveY(track, x, y, h, dy, lift) {
  const ny = y + dy;
  if (!dy || !blocked(track, x, ny, h, dy < 0 ? lift : 0)) return { y: ny, hit: 0 };
  return dy > 0 ? { y: Math.max(y - lift, Math.floor(ny / TILE) * TILE), hit: 1 }
    : { y: Math.min(y, Math.ceil((ny - h) / TILE) * TILE + h), hit: -1 };
}

// Runners far behind the leader run a little faster.
export const withPush = (p, leadS) => ({ ...p, push: M.catchUp * clamp((leadS - p.s) / M.catchUpAt, 0, 1) });

export function stepRunner(p, rawInput, track) {
  const input = p.stun > 0 ? NO_INPUT : rawInput;
  const dir = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  const pressJump = input.jump && !p.heldJump, pressHook = input.hook && !p.heldHook;
  const slide = input.down || (p.slide && blocked(track, p.x, p.y, BODY.stand, p.lift && SLOPE_LIFT));
  const h = slide ? BODY.slide : BODY.stand;
  let face = dir || p.face, { airJump } = p;

  const boosting = input.boost && p.boost > 0 && dir !== 0;
  let vx = runSpeed(p.vx, dir, p.ground, slide, boosting, p.push) - p.slope * (slide ? M.slideSlope : M.slopeRun) * DT, vy = p.vy;

  const kick = slide && !p.slide && p.ground && p.slideRest <= 0 && Math.abs(vx) > 250;
  if (kick) vx = Math.sign(vx) * Math.max(Math.abs(vx), Math.min(Math.abs(vx) + M.slideKick, M.slideTop));

  let rope = input.hook ? p.rope : null, { cut } = p;
  if (pressHook) {
    rope = castHook(track, p.x, p.y - h / 2, face);
    if (rope) { // carry all speed into the swing
      const v = Math.max(Math.hypot(vx, vy), M.run * 0.8);
      vx = face * v * Math.SQRT1_2; vy = v * Math.SQRT1_2;
    }
  }

  if (pressJump) {
    cut = true;
    if (rope) { rope = null; vy = Math.min(vy, 0) - M.airJump * 0.6; }
    else if (p.ground || p.air < M.coyote) vy = -M.jump;
    else if (p.wall) { vx = -p.wall * M.wallJumpX; vy = -M.wallJumpY; face = -p.wall; airJump = true; }
    else if (airJump) { vy = -M.airJump; airJump = false; }
  } else if (!input.jump && p.heldJump && vy < 0 && cut && !p.rope) { vy *= M.jumpCut; cut = false; }

  vy = Math.min(vy + M.gravity * DT, M.maxFall);
  if (p.wall && dir === p.wall && !rope && vy > M.wallSlide) vy = M.wallSlide;
  if (rope) ({ vx, vy, rope } = swing({ ...p, rope }, h, vx + face * M.hookPump * DT, vy));
  const speed = Math.hypot(vx, vy);
  if (rope && speed > M.maxSpeed) { vx *= M.maxSpeed / speed; vy *= M.maxSpeed / speed; }

  const lift = p.lift && SLOPE_LIFT;
  const mx = moveX(track, p.x, p.y, h, vx * DT, lift);
  const sticky = p.ground && vy >= 0 && !rope;
  const under = vy >= 0 ? slopeAt(track, mx.x, p.y, SLOPE_LIFT + Math.abs(vx * DT), (sticky ? Math.abs(vx * DT) + 4 : 0) + vy * DT) : null;
  const my = under ? { y: under.y, hit: 1 } : moveY(track, mx.x, p.y, h, vy * DT, lift);
  const ground = my.hit > 0;
  const over = list => ground && list.some(a => mx.x > a.x && mx.x < a.x + a.w && Math.abs(my.y - a.y - TILE) < 4);
  const onPad = over(track.pads), launched = over(track.launchers);
  const side = mx.hit || (dir && blocked(track, mx.x + dir * 2, my.y, h, SLOPE_LIFT) ? dir : 0);

  return {
    x: mx.x, y: my.y, vx: mx.hit ? 0 : vx, vy: launched ? -M.launch : my.hit ? 0 : vy, face, ground: ground && !launched,
    air: launched ? 1 : ground ? 0 : (vy < 0 && p.ground ? 1 : p.air + DT), wall: ground ? 0 : side,
    airJump: ground || Boolean(rope) || airJump, slide, rope, cut: cut && !launched && !ground,
    slideRest: kick ? M.slideRest : Math.max(0, p.slideRest - DT),
    slope: under ? under.rise : 0, lift: under ? 4 : Math.max(0, p.lift - 1),
    boost: clamp(p.boost + (onPad ? M.boostPad : 0) * DT - (boosting ? M.boostDrain * DT : 0), 0, 1),
    push: p.push, stun: Math.max(0, p.stun - DT), heldJump: input.jump, heldHook: input.hook,
    s: progress(track, mx.x, my.y, p.s),
  };
}
