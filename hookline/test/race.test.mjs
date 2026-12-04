import test from 'node:test';
import assert from 'node:assert/strict';
import { ROOFTOPS, buildTrack } from '../js/track.js';
import { addPlayer, newWorld, startRound, stepWorld } from '../js/race.js';
import { stepRunner } from '../js/physics.js';
import { botStep } from '../js/bot.js';
import { cleanCode, cleanName, packRunner, readRunner } from '../js/protocol.js';

const track = buildTrack(ROOFTOPS);
const begin = () => startRound(addPlayer(newWorld(track), { id: 'me', name: 'Me', kind: 'human' }, track), track);
const toRace = w => { while (w.phase !== 'race') w = stepWorld(w, track, []).world; return w; };
const edit = (w, id, fn) => ({ ...w, players: w.players.map(p => (p.id === id ? fn(p) : p)) });

test('bots fill the empty places', () => {
  assert.deepEqual(begin().players.map(p => p.kind), ['human', 'bot', 'bot', 'bot']);
});

test('falling off-screen knocks a runner out, and the leader is never out', () => {
  let w = toRace(begin());
  w = edit(w, 'me', p => ({ ...p, r: { ...p.r, x: p.r.x + 1500, s: p.r.s + 1500 } }));
  w = stepWorld(w, track, []).world;
  assert.equal(w.players.filter(p => p.alive).length, 1);
  assert.equal(w.winner, 'me');
  assert.equal(w.players[0].wins, 1);
});

test('rocket trips the next runner ahead', () => {
  let w = toRace(begin());
  const ids = [...w.players].sort((a, b) => a.r.s - b.r.s).map(p => p.id);
  w = edit(w, ids[0], p => ({ ...p, item: 'rocket' }));
  let hit = [];
  for (let i = 0, uses = [ids[0]]; i < 60; i++, uses = []) { const r = stepWorld(w, track, uses); w = r.world; hit = [...hit, ...r.effects]; }
  assert.deepEqual(hit, [{ to: ids[1], kind: 'trip' }]);
});

test('bot matches finish, with a winner on 3 rounds', () => {
  let w = begin(), brains = {}, ticks = 0, lengths = [], raceT = 0;
  while (w.phase !== 'match' && ticks++ < 60 * 900) {
    if (w.phase === 'race') {
      raceT = w.t;
      w = { ...w, players: w.players.map(p => { if (!p.alive) return p; const b = botStep(brains[p.id], p.r, track, 4); brains = { ...brains, [p.id]: b.brain }; return { ...p, r: stepRunner(p.r, b.input, track) }; }) };
    }
    const before = w.phase;
    w = stepWorld(w, track, w.players.filter(p => p.item && Math.random() < 0.02).map(p => p.id)).world;
    if (before === 'race' && w.phase !== 'race') lengths = [...lengths, Math.round(raceT)];
  }
  console.log('round lengths (s):', lengths.join(' '));
  assert.equal(w.phase, 'match');
  assert.equal(Math.max(...w.players.map(p => p.wins)), 3);
});

test('messages from other devices are checked', () => {
  const last = begin().players[0].r;
  assert.equal(readRunner({ ...packRunner(last), x: 'no' }, last, track), null);
  assert.equal(readRunner(null, last, track), null);
  assert.ok(readRunner({ ...packRunner(last), s: 1e9 }, last, track).s <= last.s + 900);
  assert.equal(cleanName('<b>x</b>'), 'bxb');
  assert.equal(cleanCode('abc'), null);
  assert.equal(cleanCode('abcd2'), 'ABCD2');
});
