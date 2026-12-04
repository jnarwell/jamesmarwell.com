import { BODY, DT, RACE, TILE, VIEW } from './config.js';
import { newRunner } from './physics.js';
import { cellAt, headingAt, isSolid } from './track.js';

const BOT_NAMES = ['Bolt', 'Moss', 'Juno', 'Pike', 'Wren', 'Otto', 'Fig'];
export const ITEMS = ['rocket', 'swap', 'freeze', 'crate'];

export const newWorld = track => ({
  phase: 'idle', t: 0, round: 0, box: 1, winner: null, players: [], shots: [], crates: [],
  boxes: track.boxes.map(() => 0), cam: { x: track.start.x, y: track.start.y - 150 }, events: [], seq: 0,
});

const freeLook = players => [0, 1, 2, 3, 4, 5, 6, 7].find(n => !players.some(p => p.look === n)) ?? 0;

export function addPlayer(world, { id, name, kind }, track) {
  if (world.players.some(p => p.id === id)) return world;
  const player = { id, name, kind, look: freeLook(world.players), alive: false, away: 0, saves: 0, wins: 0, item: null, r: newRunner(track) };
  return { ...world, players: [...world.players, player] };
}

export const removePlayer = (world, id) => ({ ...world, players: world.players.filter(p => p.id !== id) });

function fillWithBots(world, track) {
  const people = world.players.filter(p => p.kind !== 'bot');
  const want = Math.max(0, RACE.minRunners - people.length);
  const bots = world.players.filter(p => p.kind === 'bot').slice(0, want);
  let next = { ...world, players: [...people, ...bots] };
  for (let i = 0; next.players.length < people.length + want; i++) {
    const name = BOT_NAMES[i];
    next = addPlayer(next, { id: `bot-${name}`, name, kind: 'bot' }, track);
  }
  return next;
}

export function startRound(world, track) {
  const fresh = world.phase === 'match' || world.phase === 'idle';
  const filled = fillWithBots(world, track);
  const n = filled.players.length;
  return {
    ...filled, phase: 'count', t: RACE.countdown, round: world.round + 1, box: 1, winner: null, shots: [], crates: [],
    boxes: track.boxes.map(() => 0), cam: { x: track.start.x + 120, y: track.start.y - 190 },
    players: filled.players.map((p, i) => ({ ...p, wins: fresh ? 0 : p.wins, alive: true, away: 0, saves: RACE.saves, item: null, r: newRunner(track, (i + world.round) % n) })),
  };
}

const emit = (world, ...list) => {
  const events = list.map((e, i) => ({ ...e, seq: world.seq + 1 + i }));
  return { ...world, seq: world.seq + list.length, events: [...world.events, ...events].slice(-16) };
};

const running = world => world.players.filter(p => p.alive);
export const leadDistance = world => Math.max(0, ...running(world).map(p => p.r.s));
const leaderOf = world => running(world).reduce((a, b) => (!a || b.r.s > a.r.s ? b : a), null);
const nextAhead = (world, me) => running(world).filter(p => p.r.s > me.r.s && p.id !== me.id)
  .reduce((a, b) => (!a || b.r.s < a.r.s ? b : a), null);

export function applyEffect(r, fx) {
  if (fx.kind === 'trip') return { ...r, stun: RACE.trip, vx: r.vx * 0.4, vy: -320, ground: false, rope: null };
  if (fx.kind === 'freeze') return { ...r, stun: RACE.freeze, vx: 0, rope: null };
  if (fx.kind === 'move') return { ...r, x: fx.x, y: fx.y, vx: fx.vx, vy: fx.vy, s: fx.s, slide: fx.slide, lift: fx.lift, rope: null, ground: false };
  return r;
}

const moveTo = ({ x, y, vx, vy, s, slide, lift }) => ({ kind: 'move', x, y, vx, vy, s, slide, lift });

function affect(world, effects) {
  return { ...world, players: world.players.map(p => effects.filter(f => f.to === p.id).reduce((q, f) => ({ ...q, r: applyEffect(q.r, f) }), p)) };
}

function useItem(world, id) {
  const me = world.players.find(p => p.id === id);
  if (!me?.alive || !me.item || me.r.stun > 0) return { world, effects: [] };
  const target = nextAhead(world, me);
  if (me.item !== 'crate' && !target) return { world, effects: [] };
  const spent = { ...world, players: world.players.map(p => (p.id === id ? { ...p, item: null } : p)) };
  const at = { x: me.r.x, y: me.r.y - 22 };
  switch (me.item) {
    case 'rocket':
      return { world: emit({ ...spent, shots: [...spent.shots, { ...at, by: id, to: target.id, t: 4 }] }, { k: 'fire', ...at }), effects: [] };
    case 'crate':
      return { world: emit({ ...spent, crates: [...spent.crates, { x: me.r.x - me.r.face * 30, y: me.r.y, by: id, t: RACE.crateLife }] }, { k: 'drop', ...at }), effects: [] };
    case 'swap': {
      const effects = [{ to: id, ...moveTo(target.r) }, { to: target.id, ...moveTo(me.r) }];
      return { world: emit(spent, { k: 'swap', ...at, x2: target.r.x, y2: target.r.y - 22 }), effects };
    }
    default: {
      const hit = running(world).filter(p => p.r.s > me.r.s && p.id !== id);
      return { world: emit(spent, ...hit.map(p => ({ k: 'freeze', x: p.r.x, y: p.r.y - 22 }))), effects: hit.map(p => ({ to: p.id, kind: 'freeze' })) };
    }
  }
}

function stepShots(world) {
  const effects = [], hits = [];
  const shots = world.shots.flatMap(shot => {
    const target = world.players.find(p => p.id === shot.to && p.alive);
    if (!target || shot.t <= 0) return [];
    const dx = target.r.x - shot.x, dy = target.r.y - 22 - shot.y, d = Math.hypot(dx, dy), go = RACE.rocketSpeed * DT;
    if (d < go + 14) {
      effects.push({ to: target.id, kind: 'trip' });
      hits.push({ k: 'hit', x: target.r.x, y: target.r.y - 22 });
      return [];
    }
    return [{ ...shot, x: shot.x + dx / d * go, y: shot.y + dy / d * go, a: Math.atan2(dy, dx), t: shot.t - DT }];
  });
  return { world: emit({ ...world, shots }, ...hits), effects };
}

function stepCrates(world, track) {
  const effects = [], hits = [];
  const crates = world.crates.flatMap(c => {
    const age = RACE.crateLife - c.t;
    const victim = running(world).find(p => (p.id !== c.by || age > 1) && p.r.stun <= 0 && Math.abs(p.r.x - c.x) < 28 && c.y - p.r.y < 30 && p.r.y - c.y < BODY.stand);
    if (victim) {
      effects.push({ to: victim.id, kind: 'trip' });
      hits.push({ k: 'smash', x: c.x, y: c.y - 14 });
      return [];
    }
    const falling = !isSolid(cellAt(track, c.x, c.y + 8)) && !cellAt(track, c.x, c.y + 2);
    const y = falling ? c.y + 8 : cellAt(track, c.x, c.y + 8) && isSolid(cellAt(track, c.x, c.y + 8)) ? Math.floor((c.y + 8) / TILE) * TILE : c.y;
    return c.t > 0 ? [{ ...c, y, t: c.t - DT }] : [];
  });
  return { world: emit({ ...world, crates }, ...hits), effects };
}

function pickUps(world, track, rng) {
  const lead = leaderOf(world);
  const taken = new Map();
  const boxes = world.boxes.map((wait, i) => {
    if (wait > 0) return wait - DT;
    const b = track.boxes[i];
    const who = running(world).find(p => !p.item && !taken.has(p.id) && Math.hypot(p.r.x - b.x, p.r.y - 22 - b.y) < 46);
    if (!who) return 0;
    taken.set(who.id, who === lead ? 'crate' : ITEMS[Math.floor(rng() * ITEMS.length)]);
    return RACE.boxRespawn;
  });
  if (!taken.size) return { ...world, boxes };
  const got = [...taken.keys()].map(id => world.players.find(p => p.id === id)).map(p => ({ k: 'pick', x: p.r.x, y: p.r.y - 22 }));
  return emit({ ...world, boxes, players: world.players.map(p => (taken.has(p.id) ? { ...p, item: taken.get(p.id) } : p)) }, ...got);
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

function followLeader(world, track) {
  const lead = leaderOf(world);
  if (!lead) return world;
  const h = headingAt(track, lead.r.s + 100), ease = 1 - Math.exp(-5 * DT);
  const tx = lead.r.x + h.dx * -60, ty = lead.r.y - 60 + h.dy * 20;
  const x = world.cam.x + (tx - world.cam.x) * ease, y = world.cam.y + (ty - world.cam.y) * ease;
  const roomX = VIEW.w * 0.36 * world.box, roomY = VIEW.h * 0.36 * world.box;
  return { ...world, cam: { x: clamp(x, lead.r.x - roomX, lead.r.x + roomX), y: clamp(y, lead.r.y - 22 - roomY, lead.r.y - 22 + roomY) } };
}

export const offScreen = (world, r) => Math.abs(r.x - world.cam.x) > VIEW.w / 2 * world.box + 12
  || Math.abs(r.y - 22 - world.cam.y) > VIEW.h / 2 * world.box + 22;

// Being off-screen only counts after a moment.
function trackAway(world) {
  const lead = leaderOf(world);
  return { ...world, players: world.players.map(p => ({ ...p, away: p.alive && p.id !== lead?.id && offScreen(world, p.r) ? p.away + DT : 0 })) };
}

// The first time a runner is lost they rejoin beside whoever is last on screen.
function rescue(world) {
  const lost = running(world).filter(p => p.away >= RACE.grace && p.saves > 0);
  const last = running(world).filter(p => !p.away).reduce((a, b) => (!a || b.r.s < a.r.s ? b : a), null);
  if (!lost.length || !last) return { world, effects: [] };
  const effects = lost.map(p => ({ to: p.id, ...moveTo(last.r) }));
  const players = world.players.map(p => (lost.includes(p) ? { ...p, saves: p.saves - 1, away: 0 } : p));
  return { world: emit({ ...world, players }, ...lost.map(p => ({ k: 'save', x: last.r.x, y: last.r.y - 22, look: p.look }))), effects };
}

function knockOut(world) {
  const alive = running(world), lead = leaderOf(world);
  const out = alive.filter(p => p.away >= RACE.grace);
  const next = out.length ? emit({ ...world, players: world.players.map(p => (out.includes(p) ? { ...p, alive: false, item: null } : p)) },
    ...out.map(p => ({ k: 'out', x: p.r.x, y: p.r.y - 22, look: p.look, id: p.id }))) : world;
  if (alive.length - out.length > 1) return next;
  if (!lead) return { ...next, phase: 'round', t: RACE.roundEnd, winner: null };
  const wins = lead.wins + 1, done = wins >= RACE.winsNeeded;
  return emit({ ...next, phase: done ? 'match' : 'round', t: done ? RACE.matchEnd : RACE.roundEnd, winner: lead.id,
    players: next.players.map(p => (p.id === lead.id ? { ...p, wins } : p)) }, { k: done ? 'match' : 'win', x: lead.r.x, y: lead.r.y - 22 });
}

// One tick of everything except the runners' own movement. Effects are returned too, so they can be sent to
// the device that owns each runner.
export function stepWorld(world, track, uses, rng = Math.random) {
  if (world.phase === 'idle') return { world, effects: [] };
  if (world.phase === 'count') {
    const t = world.t - DT;
    return { world: t > 0 ? { ...world, t } : emit({ ...world, phase: 'race', t: 0 }, { k: 'go', x: 0, y: 0 }), effects: [] };
  }
  if (world.phase !== 'race') {
    const t = world.t - DT;
    return { world: t > 0 ? followLeader({ ...world, t }, track) : startRound(world, track), effects: [] };
  }
  let next = pickUps({ ...world, t: world.t + DT }, track, rng), effects = [];
  const apply = r => { next = affect(r.world, r.effects); effects = [...effects, ...r.effects]; };
  for (const id of uses) apply(useItem(next, id));
  apply(stepShots(next));
  apply(stepCrates(next, track));
  if (running(next).length === 2 || next.t > RACE.closeAfter) next = { ...next, box: Math.max(RACE.closeMin, next.box - RACE.closeRate * DT) };
  next = followLeader(next, track);
  next = trackAway(next);
  apply(rescue(next));
  return { world: knockOut(next), effects };
}

