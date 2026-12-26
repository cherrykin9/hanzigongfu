import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { A_GO, dictate, leftToday, nextGo, readyOf, spelled, spellingOn, wordsIn } from "./spelling.js";
import { defaultProgress, DAILY_CHI } from "./rules.js";
import { WRITE, WRITE_LESSONS } from "../write.js";
import { WORDS } from "../words.js";
import { combine } from "../save.js";

const word = (zh) => ({ zh, pinyin: "", en: "" }), MON = "2027-01-11", TUE = "2027-01-12";
const set = (...words) => ({ ...defaultProgress(), spelling: { from: MON, day: "2027-01-15", words: words.map(word) } });

test("words are read from anything a parent pastes", () => {
  assert.deepEqual(wordsIn(" 朋友、汽车, 1. 杯子\n朋友 bēi 送"), ["朋友", "汽车", "杯子", "送"]);
});

test("a word is ready after two different days, paid once a day, and help does not count", () => {
  let { paid, progress: p } = spelled(set("朋友", "送"), MON, "朋友", true);
  assert.deepEqual([paid, readyOf(p, "朋友"), leftToday(p, MON).map((w) => w.zh)], [20, 1, ["送"]]);
  ({ paid, progress: p } = spelled(p, MON, "朋友", true));
  assert.deepEqual([paid, readyOf(p, "朋友"), p.totalStars], [0, 1, 20]);
  ({ paid, progress: p } = spelled(p, MON, "送", false));
  assert.deepEqual([paid, readyOf(p, "送"), leftToday(p, MON).length], [10, 0, 0]);
  p = spelled(p, TUE, "朋友", true).progress;
  assert.equal(readyOf(p, "朋友"), 2);
  assert.deepEqual(nextGo(p, TUE).map((w) => w.zh), ["送"]);
  assert.equal(readyOf({ ...p, spelling: { ...p.spelling, from: "2027-02-01" } }, "朋友"), 0); // a new list starts afresh
  assert.equal(spelled({ ...p, chiDay: { date: TUE, earned: DAILY_CHI } }, TUE, "送", true).paid, 0);
});

test("the list goes away after the test day, and a go is never too long", () => {
  const p = set(..."一二五口人木土八也不");
  assert.ok(spellingOn(p, "2027-01-15"));
  assert.equal(spellingOn(p, "2027-01-16"), null);
  assert.equal(spellingOn(defaultProgress(), MON), null);
  assert.equal(nextGo(p, MON).length, A_GO);
});

test("practice on two devices the same day is all kept", () => {
  const p = set("朋友", "送"), both = combine(p, spelled(p, MON, "朋友", true).progress, spelled(p, MON, "送", true).progress);
  assert.deepEqual([leftToday(both, MON).length, readyOf(both, "朋友"), readyOf(both, "送"), both.totalStars], [0, 1, 1, 30]);
});

test("the voice says a character with two readings inside a word", () => {
  assert.match(dictate("长"), /^很长的长。长。/);
  assert.match(dictate("耳朵"), /^耳朵。耳朵。.*耳朵/);
});

test("lessons hold the whole writing list, and every syllabus character has strokes", () => {
  assert.equal(WRITE_LESSONS.length, 38);
  assert.equal(WRITE_LESSONS.map(([, c]) => c).join(""), [...WRITE.P1, ...WRITE.P2].map((w) => w.hanzi).join(""));
  const file = (n) => JSON.parse(readFileSync(new URL(`../../public/strokes/${n}.json`, import.meta.url))), own = { ...file("p1"), ...file("p2") };
  for (const { hanzi } of WORDS) assert.ok((own[hanzi] || file(`more/${hanzi.codePointAt(0) % 64}`)[hanzi])?.strokes.length, hanzi);
});
