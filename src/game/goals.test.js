import test from "node:test";
import assert from "node:assert/strict";
import { WORDS } from "../words.js";
import { addDays } from "../dates.js";
import { combine } from "../save.js";
import { GOLD_JIN, defaultProgress, fightWord, reviewWord } from "./rules.js";
import { GOALS_JIN, allDone, goalsOn, joinGoals, listOf, markGoal } from "./goals.js";
import { GUIDE, waysOf } from "./guide.js";
import { picOf } from "./pics.js";

const D = "2027-01-04", words = (n, level = 2) => Object.fromEntries(WORDS.slice(0, n).map((w) => [w.id, { level, dueDate: D }]));
const make = (extra) => ({ ...defaultProgress(), words: words(120), ...extra });
const doAll = (p, day = D) => listOf(goalsOn(p, day)).reduce((q, k) => markGoal(q, k, day), p);

test("three things pay once, and a new day brings new ones", () => {
  const p = doAll(make());
  assert.deepEqual([p.totalStars, p.goals.open, doAll(p).totalStars], [GOALS_JIN, true, GOALS_JIN]);
  assert.equal(allDone(goalsOn(p, addDays(D, 1))), false);
  assert.equal(doAll(p, addDays(D, 1)).totalStars, 2 * GOALS_JIN);
  assert.equal(markGoal(make(), "nothing", D).goals, undefined);
});
test("the third is always something he can do, and changes", () => {
  const thirds = (p) => new Set(Array.from({ length: 6 }, (_, i) => goalsOn(p, addDays(D, i)).third));
  assert.ok(thirds(make()).size >= 3);
  assert.deepEqual([...thirds(defaultProgress())], ["write"]);
  assert.ok(!thirds(make()).has("tidy") && thirds(make({ pet: { id: "cat", from: 0, size: 0 } })).has("tidy"));
});
test("the third stays the same once something is done", () => {
  const day = Array.from({ length: 6 }, (_, i) => addDays(D, i)).find((d) => goalsOn(make(), d).third === "help");
  const p = { ...markGoal(make(), "help", day), helped: { [day]: "home" } };
  assert.deepEqual([goalsOn(p, day).third, p.goals.done], ["help", { help: true }]);
});
test("two devices: the chest pays once, and halves add up", () => {
  const base = make({ totalStars: 50 }), all = doAll(base);
  assert.equal(combine(base, all, doAll(base)).totalStars, 50 + GOALS_JIN);
  assert.equal(combine(base, all, base).totalStars, 50 + GOALS_JIN);
  assert.equal(combine(all, { ...all, goals: { ...all.goals, open: false } }, all).goals.open, false);
  const [a, b, c] = listOf(goalsOn(base, D)), one = markGoal(markGoal(base, a, D), b, D), two = markGoal(base, c, D), both = combine(base, one, two);
  assert.deepEqual([both.totalStars, both.goals.open], [50 + GOALS_JIN, true]);
  assert.equal(joinGoals(base, base, base, base), base);
});

const id = WORDS[0].id;
test("a character pays when its last dot fills, once", () => {
  let p = make({ words: { [id]: { level: 3, dueDate: D } } });
  p = fightWord(p, id, true, D);
  assert.equal(p.totalStars, GOLD_JIN);
  p = fightWord(reviewWord({ ...p, words: { [id]: { level: 4, dueDate: D } } }, id, false, D), id, true, D);
  assert.deepEqual([p.words[id].level, p.totalStars], [4, GOLD_JIN]);
});
test("one mastered before this never pays, not even after a missed review", () => {
  let p = reviewWord(make({ words: { [id]: { level: 4, dueDate: D } } }), id, false, D);
  p = fightWord(p, id, true, D);
  assert.deepEqual([p.words[id].level, p.totalStars], [4, 0]);
});
test("the same character mastered on two devices pays once", () => {
  const base = make({ words: { [id]: { level: 3, dueDate: D } }, totalStars: 10 }), on = fightWord(base, id, true, D);
  assert.equal(combine(base, on, fightWord(base, id, true, D)).totalStars, 10 + GOLD_JIN);
  assert.equal(combine(base, on, base).totalStars, 10 + GOLD_JIN);
});

test("every way to earn and every step in the guide has a picture", () => {
  for (const name of [...waysOf(make(), D, {}).map((w) => w.id), ...GUIDE.flatMap((g) => (g.steps || []).map((s) => s[0]))]) assert.match(picOf(name, { look: {} }), /^<svg/, name);
});

test("the guide's Chinese is from his lists", () => {
  const known = new Set(WORDS.map((w) => w.hanzi)), names = new Set("妖拼拾捉捣脑"); // names in the game, as elsewhere
  const text = JSON.stringify([GUIDE, waysOf(make(), D, {})]).replace(/[^\u4e00-\u9fff]/g, "");
  assert.deepEqual([...new Set(text)].filter((c) => !known.has(c) && !names.has(c)), []);
});
