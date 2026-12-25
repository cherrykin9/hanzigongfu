// All sounds and music, played by the browser itself: no recordings to download or license.
const hz = (note) => 440 * 2 ** ((note - 69) / 12); // note = MIDI number, 60 is middle C

// ---- instruments: each plays into `out` at time t (seconds)
const env = (ctx, out, t, peak, attack, fall) => {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + fall);
  g.connect(out);
  return g;
};
const tone = (ctx, out, t, type, from, to, len, peak, attack = 0.005) => {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(from, t);
  if (to !== from) o.frequency.exponentialRampToValueAtTime(to, t + len);
  o.connect(env(ctx, out, t, peak, attack, len));
  o.start(t);
  o.stop(t + attack + len + 0.02);
};

const kept = new Map(); // made once for each sample rate
const keep = (ctx, key, make) => {
  const k = key + "@" + ctx.sampleRate;
  if (!kept.has(k)) kept.set(k, make(ctx.sampleRate));
  return kept.get(k);
};
const buffer = (rate, seconds, fill) => {
  const b = new AudioBuffer({ length: Math.ceil(rate * seconds), sampleRate: rate, numberOfChannels: 1 });
  fill(b.getChannelData(0));
  return b;
};
const hiss = (ctx) => keep(ctx, "hiss", (r) => buffer(r, 1, (d) => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }));
const noise = (ctx, out, t, from, to, len, peak, attack = 0.005, q = 1) => {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter();
  s.buffer = hiss(ctx);
  s.loop = true;
  f.type = "bandpass";
  f.Q.value = q;
  f.frequency.setValueAtTime(from, t);
  f.frequency.exponentialRampToValueAtTime(to, t + len);
  s.connect(f).connect(env(ctx, out, t, peak, attack, len));
  s.start(t);
  s.stop(t + attack + len + 0.02);
};

// a plucked string (Karplus-Strong): a burst of noise going round a loop that softens it each time
export const pluck = (ctx, out, t, note, vol = 0.5, len = 1.8) => {
  const f = hz(note), N = Math.round(ctx.sampleRate / f);
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = keep(ctx, "string" + N, (rate) => buffer(rate, 2, (d) => {
    let last = 0;
    for (let i = 0; i < N; i++) d[i] = last = last * 0.45 + (Math.random() * 2 - 1) * 0.55; // softer burst, less metallic
    const mean = d.subarray(0, N).reduce((a, b) => a + b) / N;
    let top = 0;
    for (let i = 0; i < N; i++) top = Math.max(top, Math.abs((d[i] -= mean)));
    for (let i = 0; i < N; i++) d[i] /= top;
    const loss = 0.001 ** (1 / (f * 2.4)); // every note rings for about 2.4 seconds
    for (let i = N; i < d.length; i++) d[i] = loss * 0.5 * (d[i - N] + (i > N ? d[i - N - 1] : 0));
  }));
  s.playbackRate.value = (f * (N + 0.5)) / ctx.sampleRate; // loops are whole samples, so put the pitch exactly right
  g.gain.setValueAtTime(vol, t);
  g.gain.setValueAtTime(vol, t + len * 0.7);
  g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(g).connect(out);
  s.start(t);
  s.stop(t + len);
};

const flute = (ctx, out, t, note, vol, len) => {
  const f = hz(note), g = ctx.createGain(), wobble = ctx.createOscillator(), depth = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.07);
  g.gain.setValueAtTime(vol, t + Math.max(0.08, len - 0.12));
  g.gain.linearRampToValueAtTime(0, t + len);
  g.connect(out);
  wobble.frequency.value = 5;
  depth.gain.setValueAtTime(0, t);
  depth.gain.linearRampToValueAtTime(f * 0.006, t + 0.5);
  wobble.connect(depth);
  wobble.start(t);
  wobble.stop(t + len);
  for (const [times, part] of [[1, 1], [2, 0.22], [3, 0.08]]) {
    const o = ctx.createOscillator(), p = ctx.createGain();
    p.gain.value = part;
    o.frequency.value = f * times;
    depth.connect(o.frequency);
    o.connect(p).connect(g);
    o.start(t);
    o.stop(t + len);
  }
  noise(ctx, out, t, f * 2, f * 2, 0.12, vol * 0.35, 0.02, 2); // breath
};
const drum = (ctx, out, t, vol = 0.8, pitch = 95) => {
  tone(ctx, out, t, "sine", pitch * 1.7, pitch * 0.6, 0.32, vol);
  noise(ctx, out, t, 900, 300, 0.05, vol * 0.5);
};
const wood = (ctx, out, t, vol = 0.4, pitch = 820) => {
  tone(ctx, out, t, "sine", pitch, pitch * 0.92, 0.07, vol, 0.002);
  tone(ctx, out, t, "sine", pitch * 2.42, pitch * 2.3, 0.03, vol * 0.35, 0.002);
};
const bell = (ctx, out, t, note, vol = 0.25, len = 0.9) => {
  for (const [times, part] of [[1, 1], [2.76, 0.35], [5.4, 0.12]]) tone(ctx, out, t, "sine", hz(note) * times, hz(note) * times, len / times ** 0.5, vol * part, 0.003);
};
const gong = (ctx, out, t, vol = 0.4, pitch = 98) => {
  for (const [times, part, len] of [[1, 1, 3], [1.48, 0.6, 2.6], [2.09, 0.5, 2.1], [2.56, 0.35, 1.7], [3.39, 0.25, 1.2], [4.7, 0.15, 0.8]])
    tone(ctx, out, t, "sine", pitch * times * 1.02, pitch * times, len, vol * part, 0.02);
  noise(ctx, out, t, 2400, 500, 0.6, vol * 0.25, 0.03, 0.7);
};

// ---- short sounds
export const SOUNDS = {
  tap: (c, o, t) => wood(c, o, t, 0.4),
  jump: (c, o, t) => { noise(c, o, t, 500, 2200, 0.2, 0.9, 0.05, 1.4); tone(c, o, t, "sine", 260, 560, 0.17, 0.3, 0.03); },
  land: (c, o, t) => { tone(c, o, t, "sine", 130, 58, 0.13, 0.6); noise(c, o, t, 400, 200, 0.06, 0.35); },
  coin: (c, o, t) => { bell(c, o, t, 86, 0.22, 0.25); bell(c, o, t + 0.07, 91, 0.26, 0.7); },
  right: (c, o, t) => { pluck(c, o, t, 74, 0.5, 0.9); bell(c, o, t, 74, 0.14); pluck(c, o, t + 0.13, 81, 0.55, 1.3); bell(c, o, t + 0.13, 81, 0.18); },
  wrong: (c, o, t) => { tone(c, o, t, "triangle", hz(57), hz(54), 0.4, 0.38, 0.02); wood(c, o, t, 0.16, 360); },
  hit: (c, o, t) => { noise(c, o, t, 1500, 500, 0.08, 0.7); drum(c, o, t + 0.02, 0.8, 120); wood(c, o, t + 0.02, 0.25, 560); },
  poof: (c, o, t) => { noise(c, o, t, 1500, 260, 0.42, 0.75, 0.02, 0.8); [79, 83, 86].forEach((n, i) => bell(c, o, t + 0.12 + i * 0.07, n, 0.1, 0.5)); },
  dot: (c, o, t) => [81, 86].forEach((n, i) => bell(c, o, t + i * 0.09, n, 0.2, 0.7)),
  master: (c, o, t) => { [74, 76, 78, 81, 83, 86, 88, 90].forEach((n, i) => pluck(c, o, t + i * 0.065, n, 0.38, 1.4)); [86, 93].forEach((n, i) => bell(c, o, t + 0.55 + i * 0.12, n, 0.16, 1.3)); },
  belt: (c, o, t) => {
    gong(c, o, t, 0.36);
    [0, 0.18, 0.36].forEach((d) => drum(c, o, t + 0.3 + d, 0.5));
    [[0.9, 74], [1.1, 74], [1.3, 78], [1.5, 81], [1.9, 78], [2.1, 86]].forEach(([d, n], i) => { pluck(c, o, t + d, n, 0.4, 1.6); pluck(c, o, t + d, n - 12, 0.3, 1.6); if (i === 5) { flute(c, o, t + d, n, 0.14, 1.3); gong(c, o, t + d, 0.22, 147); } });
  },
};

// ---- music. Written in jianpu, one mark for each half beat: 1-6 are notes of the scale, ' is an octave up,
// a comma an octave down, - holds the note and . is a rest.
const STEPS = { 1: 0, 2: 2, 3: 4, 5: 7, 6: 9 };
export const notes = (text, key) => {
  const out = [];
  text.trim().split(/[\s|]+/).forEach((mark, at) => {
    if (mark === "-") out[out.length - 1].len++;
    else if (mark !== ".") out.push({ at, len: 1, note: key + STEPS[mark[0]] + 12 * (mark.split("'").length - mark.split(",").length) });
  });
  return out;
};
const hits = (text, times) => (text + " ").repeat(times).trim().split(/\s+/).flatMap((m, at) => (m === "." ? [] : [{ at, m }]));

const TUNES = {
  map: { beat: 60 / 80, key: 62, bars: 16,
    pluck: `5 - 6 - 1' - 6 5 | 3 - 5 - - - . . | 2 - 3 - 5 - 3 2 | 1 - 2 - - - . . | 5 - 6 - 1' - 2' - | 3' - 2' 1' 6 - - . | 5 - 3 - 2 - 3 5 | 1 - - - - - . . |
            1' - - - 6 - 5 - | 6 - - - - - . . | 5 - - - 3 - 2 - | 3 - - - - - . . | 6 - 1' - 2' - 1' 6 | 5 - 6 - 3 - - . | 2 - 3 - 5 - 2 - | 1 - - - - - . .`,
    flute: `${". ".repeat(64)} 3' - - 2' 1' - 2' - | 6 - - - - - . . | 1' - - 6 5 - 6 - | 5 - - - - - . . | 6 - - 5 6 - 1' - | 2' - - - 6 - - . | 5 - - - 3 - 2 - | 1 - - - - - . .`,
    low: `1, 5, 1 3 5 3 1 5, | 6,, 3, 6, 1 3 1 6, 3, | 2, 6, 2 3 6 3 2 6, | 5,, 2, 5, 6, 2 6, 5, 2, | 1, 5, 1 3 5 3 1 5, | 6,, 3, 6, 1 3 1 6, 3, | 5,, 2, 5, 6, 2 6, 5, 2, | 1, 5, 1 3 1 - - . |
          1, 5, 1 3 5 3 1 5, | 6,, 3, 6, 1 3 1 6, 3, | 1, 5, 1 3 5 3 1 5, | 6,, 3, 6, 1 3 1 6, 3, | 2, 6, 2 3 6 3 2 6, | 6,, 3, 6, 1 3 1 6, 3, | 5,, 2, 5, 6, 2 6, 5, 2, | 1, 5, 1 3 1 - - .` },
  adventure: { beat: 60 / 126, key: 67, bars: 16,
    pluck: `1 1 3 5 6 - 5 - | 3 5 3 2 1 - . . | 2 2 3 5 3 - 2 - | 5, 6, 1 2 3 - . . | 1 1 3 5 6 - 1' - | 6 1' 6 5 3 - . . | 2 3 5 3 2 1 6, 5, | 1 - 1 1 1 - . . |
            6 6 1' 6 5 - 3 - | 5 6 5 3 2 - . . | 3 3 5 3 2 - 1 - | 2 3 2 1 6, - . . | 6 6 1' 2' 1' - 6 - | 5 6 1' 6 5 - 3 5 | 6 5 3 2 3 2 1 6, | 1 - 1 1 1 - . .`,
    flute: `${". ".repeat(64)} 6 - - - 5 - 3 - | 5 - - - 2 - . . | 3 - - - 2 - 1 - | 2 - - - - - . . | 6 - - - 1' - 6 - | 5 - - - - - . . | 6 - 5 - 3 - 2 - | 1 - - - - - . .`,
    low: `1, . 5, . 1, . 5, 5, | 1, . 5, . 1, . 5, 5, | 2, . 6, . 2, . 6, 6, | 6,, . 3, . 6,, . 3, 3, | 1, . 5, . 1, . 5, 5, | 6,, . 3, . 6,, . 3, 3, | 5,, . 2, . 5,, . 2, 2, | 1, . 5, . 1, - . . |
          6,, . 3, . 6,, . 3, 3, | 5,, . 2, . 5,, . 2, 2, | 1, . 5, . 1, . 5, 5, | 2, . 6, . 2, . 6, 6, | 6,, . 3, . 6,, . 3, 3, | 1, . 5, . 1, . 5, 5, | 5,, . 2, . 5,, . 2, 2, | 1, . 5, . 1, - . .`,
    beat8: "D . w . d w w ." },
  boss: { beat: 60 / 104, key: 60, bars: 16, // same five notes, but resting on 6 makes it dark
    pluck: `6, . 6, 1 2 - 1 - | 6, . 6, 1 3 - 2 - | 6, . 6, 1 2 3 5 3 | 2 1 6, 5, 6, - . . | 6, . 6, 1 2 - 1 - | 6, . 6, 1 5 - 3 - | 6 - 5 3 2 3 2 1 | 6, - 6, 6, 6, - . . |
            3 - - 5 3 2 1 2 | 3 - - - . . . . | 2 - - 3 2 1 6, 1 | 2 - - - . . . . | 6 - - 5 6 - 1' - | 6 5 3 5 6 - - . | 5 3 2 3 1 2 6, 5, | 6, - 6, 6, 6, - . .`,
    flute: `${". ".repeat(64)} 6 - - - - - - - | 5 - - - 3 - - - | 5 - - - - - - - | 2 - - - 3 - . . | 6 - - - - - - - | 1' - - - 6 - - - | 5 - - - 3 - - - | 6 - - - - - . .`,
    low: `${"6,, . 6,, 6,, . 6,, 3, . | 6,, . 6,, 6,, . 6,, 5,, . | ".repeat(4)}${"6,, . 6,, 6,, . 6,, 3, . | 5,, . 5,, 5,, . 5,, 2, . | ".repeat(3)} 5,, . 5,, 5,, . 5,, 2, . | 6,, . 6,, 6,, 6,, - . .`,
    beat8: "D . d D . d D d", gongs: [0, 64] },
};
export const MUSIC = Object.keys(TUNES);

// Plays a tune once into a buffer, then folds the ring of its last notes back onto the start, so it loops without a gap.
export async function makeLoop(name, rate = 44100) {
  const { beat, key, bars, beat8, gongs = [], ...parts } = TUNES[name];
  const half = beat / 2, length = Math.round(bars * 8 * half * rate), tail = Math.round(2.5 * rate);
  const ctx = new OfflineAudioContext(1, length + tail, rate);
  const out = ctx.createGain(), echo = ctx.createDelay(1), wet = ctx.createGain();
  echo.delayTime.value = beat * 0.75;
  wet.gain.value = 0.22;
  out.connect(ctx.destination);
  out.connect(echo).connect(wet).connect(ctx.destination);
  const lead = name === "boss" ? 0 : 0.012; // a touch of human looseness
  notes(parts.pluck, key).forEach(({ at, len, note }, i) => pluck(ctx, out, at * half + (i % 3) * lead, note, at % 8 ? 0.3 : 0.36, Math.min(1.9, Math.max(0.9, (len + 1) * half))));
  notes(parts.low, key).forEach(({ at, note }) => pluck(ctx, out, at * half, note, at % 8 ? 0.2 : 0.28, 1.4));
  notes(parts.flute, key + (name === "boss" ? 0 : 12)).forEach(({ at, len, note }) => flute(ctx, out, at * half, note, 0.075, len * half * 0.96));
  if (beat8) for (const { at, m } of hits(beat8, bars)) m === "w" ? wood(ctx, ctx.destination, at * half, 0.07, 700) : drum(ctx, ctx.destination, at * half, m === "D" ? 0.34 : 0.17, m === "D" ? 80 : 115);
  for (const at of gongs) gong(ctx, ctx.destination, at * half, 0.12, 82);
  const long = await ctx.startRendering(), d = long.getChannelData(0);
  const loop = new AudioBuffer({ length, sampleRate: rate, numberOfChannels: 1 });
  const l = loop.getChannelData(0);
  l.set(d.subarray(0, length));
  for (let i = 0; i < tail; i++) l[i] += d[length + i];
  return loop;
}

// ---- the player. Make it inside a tap: iPad stays silent otherwise.
export function createPlayer() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const limit = ctx.createDynamicsCompressor(), sfx = ctx.createGain(), music = ctx.createGain(), duck = ctx.createGain();
  limit.threshold.value = -10;
  limit.connect(ctx.destination);
  sfx.connect(limit);
  music.connect(duck).connect(limit);
  music.gain.value = 0.55;
  const loops = {};
  let now = null, want = null;
  return {
    wake: () => ctx.resume(), // the iPad pauses sound after a call or when the app is put away
    play: (name) => SOUNDS[name](ctx, sfx, ctx.currentTime + 0.01),
    async music(name) {
      if (want === name) return;
      want = name;
      if (now) { const old = now; now = null; old.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15); old.source.stop(ctx.currentTime + 1); }
      if (!name) return;
      const loop = await (loops[name] ||= makeLoop(name, 44100));
      if (want !== name || now) return; // another tune was asked for meanwhile
      const source = ctx.createBufferSource(), gain = ctx.createGain();
      source.buffer = loop;
      source.loop = true;
      source.connect(gain).connect(music);
      source.start();
      now = { source, gain };
    },
    hush: (on) => duck.gain.setTargetAtTime(on ? 0.12 : 1, ctx.currentTime, on ? 0.05 : 0.4), // while a character is read aloud
  };
}
