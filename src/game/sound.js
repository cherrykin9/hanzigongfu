// Plays the sounds and music. Without Web Audio the game is simply silent.
import { SOUNDS, makeLoop } from "./tunes.js";

const KEY = "zi-bao-sound"; // each device remembers its own, so muting a phone does not mute the iPad
const MUSIC_VOL = 0.55, UNDER_VOICE = 0.12, FANFARE_MS = 4000;
let settings = { muted: false, music: true };
try { settings = { ...settings, ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
export const soundSettings = () => settings;
export function setSound(change) {
  settings = { ...settings, ...change };
  try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch {}
  if (!settings.muted) wake();
  refresh();
}

let ctx = null, sfx, duck, want = null, now = null; // want: the tune this screen asks for. now: the one playing
const loops = {}, holds = new Set();

// Call inside a tap: the iPad keeps a page silent until then, and stops it again after a call or a switch of app.
export function wake() {
  if (settings.muted) return;
  try {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      const limit = ctx.createDynamicsCompressor(), music = ctx.createGain();
      limit.threshold.value = -10;
      limit.connect(ctx.destination);
      (sfx = ctx.createGain()).connect(limit);
      music.gain.value = MUSIC_VOL;
      music.connect(limit);
      (duck = ctx.createGain()).connect(music);
      soften();
      refresh();
    }
    if (ctx.state !== "running") ctx.resume().catch(() => {});
  } catch { ctx = null; }
}

export function play(name, delay = 0) {
  if (ctx && !settings.muted && !document.hidden) SOUNDS[name](ctx, sfx, ctx.currentTime + 0.01 + delay);
}

export function music(name) { want = name; refresh(); }
async function refresh() {
  const name = settings.muted || !settings.music ? null : want;
  if (!ctx || now?.name === name) return;
  if (now) { now.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.15); now.source?.stop(ctx.currentTime + 1); }
  if (!name) return void (now = null);
  const mine = (now = { name, gain: ctx.createGain() });
  mine.gain.connect(duck);
  try {
    const loop = await (loops[name] ||= makeLoop(name));
    if (now !== mine) return; // another tune was asked for meanwhile
    mine.source = ctx.createBufferSource();
    mine.source.buffer = loop;
    mine.source.loop = true;
    mine.source.connect(mine.gain);
    mine.source.start();
  } catch { delete loops[name]; }
}

// Turns the music down until the function it gives back is called. Several can hold it down at once.
export function hush(level = UNDER_VOICE) {
  const hold = { level };
  holds.add(hold);
  soften();
  return () => { if (holds.delete(hold)) soften(); };
}
function soften() {
  const level = Math.min(1, ...[...holds].map((h) => h.level));
  duck?.gain.setTargetAtTime(level, ctx.currentTime, level < 1 ? 0.05 : 0.4);
}

export function fanfare() { play("belt"); setTimeout(hush(0), FANFARE_MS); }

// The first tap starts the sound, and every button gives a soft knock. Answers have sounds of their own.
export function listenForTaps() {
  const onTap = (e) => {
    wake();
    if (e.type === "click" && e.target.closest?.(".hz button:not(.opt, .tile3)")) play("tap");
  };
  const onHide = () => { if (document.hidden) ctx?.suspend().catch(() => {}); else if (ctx) wake(); };
  const taps = ["touchend", "click", "keydown"];
  taps.forEach((t) => window.addEventListener(t, onTap, true));
  document.addEventListener("visibilitychange", onHide);
  return () => { taps.forEach((t) => window.removeEventListener(t, onTap, true)); document.removeEventListener("visibilitychange", onHide); };
}
