import test from "node:test";
import assert from "node:assert/strict";
import { TUNES, notes } from "./tunes.js";
import { play, music, hush, soundSettings } from "./sound.js";

test("every part of a tune is as long as the tune, so its loop stays in time", () => {
  for (const [name, t] of Object.entries(TUNES)) for (const part of ["pluck", "flute", "low"]) {
    assert.equal(t[part].trim().split(/[\s|]+/).length, t.bars * 8, `${name} ${part}`);
    for (const n of notes(t[part], t.key)) assert.ok(n.note >= 36 && n.note <= 96, `${name} ${part} at ${n.at}: ${n.note}`);
  }
});

test("jianpu marks become notes", () => {
  assert.deepEqual(notes("1 - 6' | . 5,", 60), [{ at: 0, len: 2, note: 60 }, { at: 2, len: 1, note: 81 }, { at: 4, len: 1, note: 55 }]);
});

test("without Web Audio the game is silent, not broken", () => {
  play("coin"); music("map"); hush()();
  assert.deepEqual(soundSettings(), { muted: false, music: true });
});
