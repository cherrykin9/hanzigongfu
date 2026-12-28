import test from "node:test";
import assert from "node:assert/strict";
import { SAYINGS } from "../sayings.js";
import { WORDS } from "../words.js";
import { addDays } from "../dates.js";
import { combine } from "../save.js";
import { ALOUD, ALOUD_JIN, aloudReady, aloudRound, lineOf, payAloud } from "./aloud.js";
import { LESSONS, P1_COUNT, checkUp, gateOpen, gateWords, nextGate, passGate, allGates } from "./gates.js";
import { defaultProgress, fightWord, gateWord } from "./rules.js";
import { CHAPTERS } from "./areas.js";
import { weatherOn } from "./weather.js";

const TODAY = "2026-12-28", TOMORROW = "2026-12-29";
const knowing = (words, level = 2, dueDate = "2027-02-01") => ({ ...defaultProgress(), words: Object.fromEntries(words.map((w) => [w.id, { level, dueDate }])) });
const lesson = (n) => WORDS.filter((w) => w.unit === LESSONS[n - 1]);

test("every sentence to read has one sound a character", () => {
  for (const [id, py] of Object.entries(SAYINGS)) {
    const word = WORDS.find((w) => w.id === id), chars = [...word.example].filter((c) => /[\u4e00-\u9fff]/.test(c));
    assert.equal(py.split(" ").length, chars.length, word.example);
    for (const c of chars) assert.ok(WORDS.some((w) => w.hanzi === c), `${c} in ${word.example}`);
  }
});

test("reading aloud: only sentences he can read, and paid once a day", () => {
  assert.equal(aloudReady(defaultProgress()), false);
  const p = knowing(WORDS.slice(0, 200)), round = aloudRound(p);
  assert.equal(new Set(round).size, ALOUD);
  for (const w of round) assert.ok(lineOf(p, w).filter((u) => u.met === false).length <= 1, w.example);
  const once = payAloud(p, TODAY);
  assert.deepEqual([once.paid, once.progress.totalStars, payAloud(once.progress, TODAY).paid, payAloud(once.progress, TOMORROW).paid], [ALOUD_JIN, ALOUD_JIN, 0, ALOUD_JIN]);
});

test("gates: one a day, only met characters, whole lessons first", () => {
  assert.equal(nextGate(defaultProgress()), undefined);
  const p = knowing([lesson(1)[0], ...lesson(2)]);
  assert.equal(nextGate(p), LESSONS[1]);
  const done = passGate(p, LESSONS[1], 19, [], TODAY);
  assert.equal(done.paid, 50);
  assert.equal(passGate(done.progress, LESSONS[1], 19, [], TOMORROW).paid, 0);
  assert.equal(gateOpen(done.progress, TODAY), undefined);
  assert.equal(gateOpen(done.progress, TOMORROW), LESSONS[0]);
  assert.deepEqual(gateWords(p, LESSONS[0]), [lesson(1)[0]]);
});

test("a miss at a gate takes no dot, comes back tomorrow, and is shaky until he gets it right", () => {
  const w = lesson(1)[0], p = knowing(lesson(1), 4), missed = gateWord(p, w.id, false, TODAY);
  assert.deepEqual(missed.words[w.id], { level: 4, dueDate: TOMORROW });
  const { progress } = passGate(missed, LESSONS[0], 10, [w.id], TODAY);
  assert.deepEqual(checkUp(progress).shaky, [w]);
  assert.equal(checkUp(progress).knows, 9);
  assert.equal(checkUp(fightWord(progress, w.id, true, TODAY)).knows, 10);
  assert.deepEqual(gateWord(defaultProgress(), w.id, false, TODAY).words, {}); // never met: nothing to bring back
});

test("all the gates, one on each of two devices, and the full count", () => {
  let p = knowing(WORDS), day = TODAY;
  for (let i = 0; i < 18; i++, day = addDays(day, 1)) { const l = gateOpen(p, day); p = passGate(p, l, gateWords(p, l).length, [], day).progress; }
  const other = passGate(p, LESSONS[18], 20, [], day).progress, joined = combine(p, { ...p, totalStars: 1 }, other);
  assert.ok(allGates(joined));
  assert.equal(checkUp(joined).knows, P1_COUNT);
});

test("weather: the same all day, clear about half the time, every kind turns up", () => {
  const seen = {};
  for (const area of CHAPTERS.flatMap((c) => c.areas)) for (let i = 0, d = TODAY; i < 60; i++, d = addDays(d, 1)) {
    const w = weatherOn(d, area)?.id || "clear";
    assert.equal(weatherOn(d, area)?.id || "clear", w);
    seen[w] = (seen[w] || 0) + 1;
  }
  const all = Object.values(seen).reduce((a, b) => a + b);
  assert.ok(seen.clear / all > 0.4 && seen.clear / all < 0.6, JSON.stringify(seen));
  for (const k of ["rain", "leaf", "petal"]) assert.ok(seen[k] / all > 0.08, k);
});
