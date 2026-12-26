import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { WORDS } from "../words.js";
import { FAMILIES, SPLITS } from "../parts.js";
import { chiLeft, defaultProgress } from "./rules.js";
import { combine } from "../save.js";
import { PIN_JIN, ROUND, STONES, alike, buildable, gapOf, markBuilt, payRound, ready, tells, workRound } from "./workshop.js";

const D = "2027-01-04", learned = (words) => ({ ...defaultProgress(), words: Object.fromEntries(words.map((w) => [w.id, { level: 1, dueDate: D }])) }), all = learned(WORDS);
const book = (n) => JSON.parse(readFileSync(new URL(`../../public/strokes/${n}.json`, import.meta.url))), strokes = Object.assign({}, ...["p1", "p2", "parts"].map(book));

test("every split is of a character in the lists, with strokes for both parts", () => {
  for (const [c, { parts, first }] of Object.entries(SPLITS)) {
    assert.ok(WORDS.some((w) => w.hanzi === c), c);
    assert.ok(parts[0] && parts[1] && first > 0 && first < strokes[c]?.strokes.length, c);
  }
  // the same part always has the same number of strokes
  const count = {};
  for (const [c, { parts, first }] of Object.entries(SPLITS)) parts.forEach((p, k) => (count[p] ||= {}, (count[p][k ? strokes[c].strokes.length - first : first] ||= []).push(c)));
  assert.deepEqual(Object.entries(count).filter(([, n]) => Object.keys(n).length > 1), []);
  assert.ok(book("parts").notice);
});

test("every character in a family has the family's part", () => {
  for (const f of FAMILIES) for (const w of f.kids) assert.ok(SPLITS[w?.hanzi]?.parts.includes(f.part), f.part + w?.hanzi);
});

test("a round has five different characters he has learned, and stones that build only the one asked for", () => {
  const few = learned(WORDS.filter((w) => SPLITS[w.hanzi]).slice(0, 5));
  assert.ok(!ready(defaultProgress()) && ready(few));
  let swaps = 0;
  for (const p of [few, learned(WORDS.slice(0, 146)), all]) for (let n = 0; n < 200; n++) {
    const round = workRound(p);
    assert.equal(new Set(round.map((r) => r.word)).size, ROUND);
    for (const { word, from, need, stones } of round) {
      const goal = SPLITS[word.hanzi].parts;
      assert.ok(buildable(p).includes(word) && stones.length === STONES);
      assert.deepEqual(stones.filter((s) => s.word === word).map((s) => s.k).sort(), need);
      assert.ok(stones.every((s) => s.word === word || !goal.some((g) => alike(g, s.part))), word.hanzi);
      if (!from) continue;
      swaps++;
      const was = SPLITS[from.hanzi].parts, [k] = need;
      assert.ok(was[1 - k] === goal[1 - k] && was[k] !== goal[k] && !stones.some((s) => s.part === was[k]));
    }
  }
  assert.ok(swaps > 350);
});

test("tricky ones come first, then those not built yet", () => {
  const words = buildable(all), p = { ...all, answers: { [words[7].id]: "00" }, built: Object.fromEntries(words.slice(20).map((w) => [w.id, D])) };
  for (let n = 0; n < 50; n++) { const ids = workRound(p).map((r) => r.word); assert.ok(ids.includes(words[7]) && ids.every((w) => words.indexOf(w) < 20)); }
});

test("a round pays once a day, on top of the daily limit, and what is built on two devices is kept", () => {
  const first = payRound(all, D), again = payRound(first.progress, D);
  assert.deepEqual([first.paid, again.paid, first.progress.totalStars, payRound(first.progress, "2027-01-05").paid], [PIN_JIN, 0, PIN_JIN, PIN_JIN]);
  assert.equal(chiLeft(first.progress, D), chiLeft(all, D));
  assert.deepEqual(combine(all, markBuilt(all, "w16", D), markBuilt(all, "w19", D)).built, { w16: D, w19: D });
  assert.equal(markBuilt(markBuilt(all, "w16", D), "w16", "2027-02-01").built.w16, D);
});

test("each part says what it means or how it sounds, and every example has a gap", () => {
  const word = (c) => WORDS.find((w) => w.hanzi === c);
  assert.deepEqual([tells(word("晴"), 0), tells(word("晴"), 1), tells(word("河"), 1)], ["sun, day", "sounds like qīng", "kě"]);
  for (const c of Object.keys(SPLITS)) assert.ok(gapOf(word(c)).length > 1, c);
});
