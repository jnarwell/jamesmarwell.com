// All sounds are made in the browser, so there is nothing to download.
let ctx = null, out = null, muted = false, timer = null, beat = 0, nextAt = 0;

const tone = (from, to, len, type = 'square', vol = 0.12, at = 0) => {
  if (!ctx) return;
  const t = Math.max(ctx.currentTime, at), o = ctx.createOscillator(), a = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
  a.gain.setValueAtTime(vol, t); a.gain.exponentialRampToValueAtTime(0.001, t + len);
  o.connect(a).connect(out); o.start(t); o.stop(t + len);
};
const noise = (len, vol, cut, at = 0) => {
  if (!ctx) return;
  const t = Math.max(ctx.currentTime, at), b = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate), d = b.getChannelData(0);
  d.forEach((_, i) => { d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2; });
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), a = ctx.createGain();
  s.buffer = b; f.type = cut > 4000 ? 'highpass' : 'lowpass'; f.frequency.value = cut; a.gain.value = vol;
  s.connect(f).connect(a).connect(out); s.start(t);
};

const SOUNDS = {
  jump: () => tone(280, 560, 0.12, 'triangle', 0.16), hook: () => tone(900, 1500, 0.07, 'square', 0.06),
  pick: () => { tone(660, 660, 0.07); tone(990, 990, 0.12, 'square', 0.1, ctx.currentTime + 0.07); },
  fire: () => noise(0.35, 0.3, 1800), hit: () => { noise(0.3, 0.5, 900); tone(200, 50, 0.3, 'sawtooth', 0.2); },
  smash: () => noise(0.25, 0.5, 1400), drop: () => tone(180, 90, 0.1), freeze: () => tone(1800, 500, 0.35, 'sine', 0.16),
  swap: () => { tone(300, 900, 0.18, 'sine', 0.2); tone(900, 300, 0.18, 'sine', 0.2); },
  save: () => [392, 587, 784].forEach((f, i) => tone(f, f, 0.12, 'triangle', 0.16, ctx.currentTime + i * 0.06)),
  out: () => { noise(0.5, 0.6, 700); tone(500, 60, 0.5, 'sawtooth', 0.2); },
  count: () => tone(440, 440, 0.14), go: () => tone(880, 880, 0.4),
  win: () => [523, 659, 784].forEach((f, i) => tone(f, f, 0.2, 'square', 0.12, ctx.currentTime + i * 0.1)),
  match: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.35, 'square', 0.13, ctx.currentTime + i * 0.14)),
};

const BASS = [55, 55, 82.4, 55, 65.4, 65.4, 98, 65.4, 73.4, 73.4, 110, 73.4, 49, 49, 73.4, 82.4];
const LEAD = [440, 0, 523, 0, 659, 0, 523, 587, 0, 440, 0, 392, 440, 0, 0, 0];
function music() {
  while (nextAt < ctx.currentTime + 0.2) {
    const i = beat % 16, bar = Math.floor(beat / 16) % 4;
    tone(BASS[i], BASS[i], 0.13, 'sawtooth', 0.07, nextAt);
    if (i % 4 === 0) tone(130, 40, 0.14, 'sine', 0.3, nextAt);
    if (i % 8 === 4) noise(0.12, 0.14, 2500, nextAt);
    if (i % 2) noise(0.04, 0.07, 7000, nextAt);
    if (bar > 1 && LEAD[i]) tone(LEAD[i], LEAD[i], 0.15, 'triangle', 0.07, nextAt);
    beat++; nextAt += 60 / 156 / 4 * (i % 2 ? 0.94 : 1.06);
  }
}

export function startSound() {
  if (ctx) { ctx.resume(); return; }
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  ctx = new Audio(); out = ctx.createGain(); out.gain.value = muted ? 0 : 0.6; out.connect(ctx.destination);
  nextAt = ctx.currentTime + 0.1; timer = timer ?? setInterval(music, 60);
}
export const play = name => { if (ctx && SOUNDS[name]) SOUNDS[name](); };
export function toggleMute() { muted = !muted; if (out) out.gain.value = muted ? 0 : 0.6; return muted; }
