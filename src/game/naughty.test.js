import test from "node:test";
import assert from "node:assert/strict";
import { WORDS } from "../words.js";
import { chiLeft, defaultProgress, logAnswers, quizWords, trickyWords } from "./rules.js";
import { CATCH_JIN, askAgain, catchWord, inJar, naughty, starred, wantsOut } from "./naughty.js";
import { combine } from "../save.js";

const [a, b] = WORDS, D = "2027-01-04", LATER = "2027-01-07";
const known = { ...defaultProgress(), words: Object.fromEntries(WORDS.slice(0, 40).map((w) => [w.id, { level: 2, dueDate: "2027-02-01" }])) };
const p = logAnswers(known, [[a.id, false], [a.id, false], [b.id, false], [b.id, false], [b.id, true]]);

test("a caught word pays a bonus once, waits three days, and a star clears its misses", () => {
  assert.deepEqual(naughty(p), [a, b]);
  const { paid, progress: c } = catchWord(p, a.id, D);
  assert.deepEqual([paid, c.totalStars, chiLeft(c, D)], [CATCH_JIN, CATCH_JIN, chiLeft(p, D)]);
  assert.equal(catchWord(c, a.id, D).paid, 0);
  assert.deepEqual([naughty(c), inJar(c), wantsOut(c, "2027-01-06"), wantsOut(c, LATER)], [[b], [a], [], [a]]);
  const good = askAgain(c, a.id, true, LATER);
  assert.deepEqual([starred(good), naughty(good), trickyWords(good).map((t) => t.word)], [[a], [b], [b]]);
  assert.ok(naughty(logAnswers(good, [[a.id, false], [a.id, false]])).includes(a)); // missed again later
});

test("a word he forgot gets away, even when it is no longer on the tricky list", () => {
  const c = catchWord(p, a.id, D).progress, lost = askAgain({ ...c, answers: {} }, a.id, false, LATER);
  assert.deepEqual([naughty(lost), inJar(lost)], [[a], []]);
});

test("the jar from two devices: the latest news of each word", () => {
  const c = catchWord(p, a.id, D).progress, both = combine(c, askAgain(c, a.id, true, LATER), catchWord(c, b.id, D).progress);
  assert.deepEqual([starred(both), inJar(both)], [[a], [b]]);
});

test("the pop quiz asks up to three tricky words", () => {
  const many = logAnswers(known, WORDS.slice(0, 10).flatMap((w) => [[w.id, false], [w.id, false]])), hard = WORDS.slice(0, 10);
  for (let i = 0; i < 20; i++) {
    const quiz = quizWords(many, []), two = quizWords(p, []);
    assert.equal(new Set(quiz).size, 5); assert.ok(quiz.filter((w) => hard.includes(w)).length >= 3);
    assert.ok(two.includes(a) && two.includes(b) && new Set(two).size === 5);
    assert.ok(!quizWords(p, [a]).includes(a));
  }
});
