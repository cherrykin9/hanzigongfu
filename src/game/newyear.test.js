import test from "node:test";
import assert from "node:assert/strict";
import { WORDS, isP2 } from "../words.js";
import { addDays } from "../dates.js";
import { NIAN, demonOn } from "./boss.js";
import { FESTIVE, defaultProgress, owns } from "./rules.js";
import { FROM, JOBS, NEW_YEAR, NIAN_ON, RIDDLES, RIDDLES_ON, RIDDLE_COUNT, SAYS, TO, isNewYear, markDone, nextJob, riddlesLeft, taskOn, visitFor, won } from "./newyear.js";
import { combine } from "../save.js";

const none = defaultProgress(), doJob = (p, day) => markDone(p, "job:" + nextJob(day, p).id, day);

test("one more job a day, a missed one waits, and all five give the clothes", () => {
  const first = doJob(none, FROM);
  assert.equal(nextJob(FROM, first), undefined);
  assert.equal(nextJob(addDays(FROM, 1), first), JOBS[1]);
  let late = none;
  for (let i = 0; i < 5; i++) { assert.ok(!owns(late, "outfit", "newyear")); late = doJob(late, "2027-02-10"); }
  assert.ok(owns(late, "outfit", "newyear") && !won(late).nian);
});

test("each day has its part, and nothing shows before or after", () => {
  const ready = JOBS.reduce((p, j) => markDone(p, "job:" + j.id, FROM), none);
  assert.deepEqual([addDays(FROM, -1), FROM, NEW_YEAR, RIDDLES_ON, TO, addDays(TO, 1)].map((d) => [isNewYear(d), taskOn(d, none)]), [[false, null], [true, "job"], [true, "visit"], [true, "riddles"], [true, "riddles"], [false, null]]);
  assert.equal(taskOn(NEW_YEAR, markDone(none, "visit:" + NEW_YEAR, NEW_YEAR)), "job"); // the visit first, then a missed job
  assert.equal(taskOn(NEW_YEAR, markDone(ready, "visit:" + NEW_YEAR, NEW_YEAR)), null);
  for (let d = NEW_YEAR; d < RIDDLES_ON; d = addDays(d, 1)) assert.ok(visitFor(d, none).friend);
  assert.deepEqual([visitFor(addDays(NEW_YEAR, -1), none), visitFor(RIDDLES_ON, none)], [null, null]);
  for (const s of SAYS) assert.equal(new Set(s.say).size, 3);
});

test("Nian comes on the New Year weekend, and only beating him then gives the goat hat", () => {
  assert.equal(demonOn(NIAN_ON), NIAN);
  assert.ok(owns({ ...none, bossHistory: { "2027-02-07": true } }, "headband", "goat"));
  assert.ok(!owns({ ...none, bossHistory: { "2027-01-24": true, "2027-02-19": true } }, "headband", "goat"));
  assert.equal(FESTIVE.length, 2);
});

test("riddles: real characters, one right answer, known ones first, five in all", () => {
  for (const r of RIDDLES) {
    assert.ok(r.word); assert.equal(new Set(r.choices).size, 3);
    for (const c of r.choices) { const w = WORDS.find((x) => x.hanzi === c); assert.ok(w, c); assert.ok(isP2(r.word) || !isP2(w), r.word.hanzi + c); }
  }
  assert.equal(riddlesLeft(none).length, RIDDLE_COUNT);
  const known = RIDDLES.slice(-6).map((r) => r.word), p = { ...none, words: Object.fromEntries(known.map((w) => [w.id, { level: 1 }])) };
  assert.ok(riddlesLeft(p).every((r) => known.includes(r.word)));
  const two = markDone(markDone(p, "riddle:" + known[0].hanzi, TO), "riddle:" + known[1].hanzi, TO);
  assert.ok(riddlesLeft(two).length === 3 && riddlesLeft(two).every((r) => !known.slice(0, 2).includes(r.word)));
});

test("parts done on two devices are all kept", () => {
  assert.deepEqual(Object.keys(combine(none, markDone(none, "job:broom", FROM), markDone(none, "job:fu", FROM)).newyear).sort(), ["job:broom", "job:fu"]);
});
