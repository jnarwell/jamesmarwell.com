import { DT, RACE } from './config.js';
import { ROOFTOPS, buildTrack } from './track.js';
import { newRunner, stepRunner, withPush } from './physics.js';
import { botStep } from './bot.js';
import { addPlayer, applyEffect, leadDistance, newWorld, removePlayer, startRound, stepWorld } from './race.js';
import { cleanCode, cleanName, packRunner, packWorld, readRunner } from './protocol.js';
import { hostRoom, joinRoom } from './net.js';
import { makeRenderer } from './render.js';
import { makeInput } from './input.js';
import { play, startSound, toggleMute } from './sound.js';

const $ = id => document.getElementById(id);
const track = buildTrack(ROOFTOPS), readKeys = makeInput($('touch')), renderer = makeRenderer($('game'), track);
const BOT_TRIES = { easy: 2, normal: 6, hard: 24 };
const SILENT = 5, GONE = 10; // seconds without news before a friend reconnects, and before the host drops a player
const DELAY = 0.09; // seconds other players are drawn behind live, to smooth out network gaps

const ME = 'host';
let mode = 'menu', world = newWorld(track), before = world, brains = new Map(), room = null;
let mine = null, mineBefore = null, myId = ME, snaps = [], round = -1, uses = 0, useHeld = false, seenUses = new Map(), pending = new Set();
let heard = new Map();
let ticks = 0, owed = 0, lastTick = performance.now(), lastEvent = 0, lastCount = 0, retries = 0;

const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* private window: settings just aren't kept */ } } };
const joinCode = () => cleanCode(location.hash.slice(1));
const say = text => { $('status').textContent = text; };

// ---- playing on the device that runs the race ----

const useEdge = keys => { const pressed = keys.item && !useHeld; useHeld = keys.item; return pressed; };

function ownSounds(a, b) {
  if (b.vy < -500 && a.vy > -300 && b.stun <= 0) play('jump');
  if (b.rope && !a.rope) play('hook');
}

function hostTick() {
  if (ticks % 60 === 0) dropSilent();
  const keys = readKeys(), moving = world.phase !== 'count' && world.phase !== 'idle';
  if (useEdge(keys)) pending = new Set(pending).add(ME);
  const tries = BOT_TRIES[$('bots').value] ?? BOT_TRIES.normal;
  before = world;
  const lead = leadDistance(world);
  const players = world.players.map(q => {
    if (!moving || !q.alive || q.kind === 'remote') return q;
    const p = { ...q, r: withPush(q.r, lead) };
    if (p.kind === 'human') { const r = stepRunner(p.r, keys, track); ownSounds(p.r, r); return { ...p, r }; }
    const b = botStep(brains.get(p.id), p.r, track, tries);
    brains = new Map(brains).set(p.id, b.brain);
    if (p.item && Math.random() < 0.012) pending = new Set(pending).add(p.id);
    return { ...p, r: stepRunner(p.r, b.input, track) };
  });
  const step = stepWorld({ ...world, players }, track, pending);
  world = step.world; pending = new Set();
  for (const fx of step.effects) room?.send(fx.to, { t: 'fx', fx, round: world.round });
  if (ticks % 2 === 0) room?.sendAll({ t: 'world', w: packWorld(world) });
}

function dropSilent() {
  const now = performance.now() / 1000;
  for (const p of world.players) if (p.kind === 'remote' && now - (heard.get(p.id) ?? now) > GONE) world = removePlayer(world, p.id);
}

function hostMessage(id, m) {
  heard = new Map(heard).set(id, performance.now() / 1000);
  if (m.t === 'hi') {
    if (world.players.filter(p => p.kind !== 'bot').length >= RACE.maxPlayers) { room.send(id, { t: 'full' }); return; }
    world = addPlayer(world, { id, name: cleanName(m.name), kind: 'remote' }, track);
    room.send(id, { t: 'you', id });
    return;
  }
  const p = world.players.find(q => q.id === id);
  if (m.t !== 'me' || !p || m.round !== world.round || !p.alive || world.phase === 'count') return;
  const r = readRunner(m.r, p.r, track);
  if (r) world = { ...world, players: world.players.map(q => (q.id === id ? { ...q, r } : q)) };
  if (Number.isInteger(m.uses) && m.uses > (seenUses.get(id) ?? 0)) { seenUses = new Map(seenUses).set(id, m.uses); pending = new Set(pending).add(id); }
}

function startHost() {
  mode = 'host'; myId = ME;
  world = startRound(addPlayer(newWorld(track), { id: ME, name: cleanName($('name').value), kind: 'human' }, track), track);
  before = world;
  openRoom();
}

function openRoom() {
  $('invite').textContent = 'Opening room…'; $('invite').disabled = true;
  room?.close();
  room = hostRoom(cleanCode(sessionStorage.getItem('room')), {
    ready: code => { sessionStorage.setItem('room', code); $('invite').textContent = 'Copy invite link'; $('invite').dataset.link = `${location.origin}${location.pathname}#${code}`; $('invite').disabled = false; },
    message: hostMessage,
    leave: id => { world = removePlayer(world, id); seenUses = new Map([...seenUses].filter(([k]) => k !== id)); },
    fail: () => { delete $('invite').dataset.link; $('invite').textContent = 'Can’t go online. Try again'; $('invite').disabled = false; },
  });
}

// ---- playing in a friend's race ----

function startJoin() {
  mode = 'joining'; snaps = []; round = -1; uses = 0; mine = null;
  say('Joining…'); $('retry').hidden = true;
  room?.close();
  room = joinRoom(joinCode(), {
    ready: () => room.send({ t: 'hi', name: cleanName($('name').value) }),
    message: (_, m) => joinMessage(m),
    fail: why => {
      mode = 'lost'; $('menu').hidden = false; $('play').hidden = true;
      if (why !== 'full' && retries++ < 4) { say('Connection lost. Reconnecting…'); setTimeout(startJoin, 1500); return; }
      say(why === 'no room' || why === 'host left' ? 'That race isn’t running right now. Ask your friend for a new link.' : why === 'full' ? 'That race is full.' : 'Couldn’t connect to the race.'); $('retry').hidden = false;
    },
  });
}

function joinMessage(m) {
  if (m.t === 'full') { say('That race is full.'); return; }
  if (m.t === 'you') { myId = m.id; mode = 'client'; retries = 0; $('menu').hidden = true; return; }
  if (m.t === 'fx' && mine && m.round === round) { mine = applyEffect(mine, m.fx); mineBefore = mine; return; }
  if (m.t !== 'world' || !Array.isArray(m.w?.players)) return;
  snaps = [...snaps, { at: performance.now() / 1000, w: m.w }].slice(-12);
  if (m.w.round === round) return;
  round = m.w.round;
  const p = m.w.players.find(q => q.id === myId);
  mine = p ? { ...newRunner(track), ...p.r } : null; mineBefore = mine;
}

function clientTick() {
  const w = snaps.at(-1)?.w, p = w?.players.find(q => q.id === myId);
  if (snaps.length && performance.now() / 1000 - snaps.at(-1).at > SILENT) { room.drop(); return; }
  if (w && !p && ticks % 60 === 0) room.send({ t: 'hi', name: cleanName($('name').value) }); // dropped while this device was asleep
  if (!p || !mine) return;
  const keys = readKeys();
  if (useEdge(keys)) uses++;
  mineBefore = mine;
  if (p.alive && w.phase !== 'count') { mine = stepRunner(withPush(mine, leadDistance(w)), keys, track); ownSounds(mineBefore, mine); }
  if (ticks % 2 === 0) room.send({ t: 'me', round, uses, r: packRunner(mine) });
}

// ---- drawing ----

const mix = (a, b, k) => a + (b - a) * k;
const mixRunner = (a, b, k) => (Math.hypot(a.x - b.x, a.y - b.y) > 150 ? b : { ...b, x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) });
function mixWorld(a, b, k) {
  if (a === b || a.round !== b.round) return b;
  return { ...b, cam: { x: mix(a.cam.x, b.cam.x, k), y: mix(a.cam.y, b.cam.y, k) }, box: mix(a.box, b.box, k),
    players: b.players.map(p => { const q = a.players.find(o => o.id === p.id); return q ? { ...p, r: mixRunner(q.r, p.r, k) } : p; }) };
}

function view(now) {
  const k = Math.min(1, owed / DT);
  if (mode !== 'client') return mixWorld(before, world, k);
  const at = now - DELAY, i = snaps.findIndex(s => s.at > at);
  if (!snaps.length) return world;
  const b = i < 0 ? snaps.at(-1) : snaps[i], a = i > 0 ? snaps[i - 1] : b;
  const w = mixWorld(a.w, b.w, a === b ? 1 : (at - a.at) / (b.at - a.at));
  return w.round !== round || !mine ? w : { ...w, players: w.players.map(p => (p.id === myId ? { ...p, r: mixRunner(mineBefore, mine, k) } : p)) };
}

function frame() {
  const now = performance.now() / 1000, w = view(now);
  const fresh = w.events.filter(e => e.seq > lastEvent);
  if (w.seq < lastEvent) lastEvent = w.seq;
  for (const e of fresh) { renderer.onEvent(e); if (mode !== 'demo') play(e.k); lastEvent = e.seq; }
  const count = w.phase === 'count' ? Math.ceil(w.t) : 0;
  if (count && count !== lastCount && mode !== 'demo') play('count');
  lastCount = count;
  renderer.draw(w, mode === 'demo' ? null : myId, now);
  requestAnimationFrame(frame);
}

function tick() {
  const now = performance.now(); owed = Math.min(owed + (now - lastTick) / 1000, 0.25); lastTick = now;
  while (owed >= DT) {
    owed -= DT; ticks++;
    if (mode === 'host' || mode === 'demo') hostTick(); else if (mode === 'client') clientTick();
  }
}

// ---- page ----

function startDemo() { mode = 'demo'; world = startRound(newWorld(track), track); before = world; }

$('name').value = store.get('hookline.name') ?? ''; $('bots').value = store.get('hookline.bots') ?? 'normal';
$('play').textContent = joinCode() ? 'Join race' : 'Race';
$('botrow').hidden = Boolean(joinCode());
$('start').addEventListener('submit', e => {
  e.preventDefault(); startSound(); $('name').blur(); $('play').blur();
  store.set('hookline.name', $('name').value); store.set('hookline.bots', $('bots').value);
  if (joinCode()) { retries = 0; startJoin(); } else { startHost(); $('menu').hidden = true; $('invite').hidden = false; }
});
$('retry').addEventListener('click', () => { retries = 0; startJoin(); });
$('invite').addEventListener('click', async () => {
  const link = $('invite').dataset.link;
  $('invite').blur();
  if (!link) { openRoom(); return; }
  try {
    if (navigator.share && matchMedia('(pointer: coarse)').matches) await navigator.share({ url: link }); else await navigator.clipboard.writeText(link);
    $('invite').textContent = 'Link copied'; setTimeout(() => { $('invite').textContent = 'Copy invite link'; }, 1600);
  } catch (e) { if (e.name !== 'AbortError') window.prompt('Invite link', link); }
});
$('mute').addEventListener('click', () => { $('mute').textContent = toggleMute() ? 'Sound off' : 'Sound on'; $('mute').blur(); });
addEventListener('hashchange', () => location.reload());

// A worker keeps time, so a race doesn't freeze for everyone when its host switches tabs.
const clock = new Worker(URL.createObjectURL(new Blob(['setInterval(() => postMessage(0), 1000 / 60)'], { type: 'text/javascript' })));
clock.onmessage = tick;
startDemo();
requestAnimationFrame(frame);
window.hookline = { get state() { return { mode, myId, world: mode === 'client' ? snaps.at(-1)?.w : world, mine }; } };
