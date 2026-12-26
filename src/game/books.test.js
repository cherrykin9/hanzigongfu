import test from "node:test";
import assert from "node:assert/strict";
import { TALES } from "../tales.js";
import { chiLeft, defaultProgress } from "./rules.js";
import { BOOK_JIN, charsOf, finishBook, hasRead, newBook, toLearn, wordOf } from "./books.js";
import { pagePicture, cover } from "../art/tales.js";
import { combine } from "../save.js";

const D = "2027-01-04", cat = TALES[0], ids = charsOf(cat).map((c) => wordOf(c).id);
const known = (n) => ({ ...defaultProgress(), words: Object.fromEntries(ids.slice(0, n).map((id) => [id, { level: 1, dueDate: D }])) });

test("a book opens when he knows all but three of its characters, and stays open once read", () => {
  assert.equal(toLearn(known(ids.length - 5), cat), 2);
  assert.ok(!newBook(known(ids.length - 5)) && newBook(known(ids.length - 3)));
  assert.equal(toLearn({ ...defaultProgress(), books: { cat: D } }, cat), 0);
});

test("a book pays once, on top of the daily limit, and both devices keep theirs", () => {
  const p = known(ids.length), { paid, progress: q } = finishBook(p, "cat", D);
  assert.deepEqual([paid, q.totalStars, chiLeft(q, D), hasRead(q, cat)], [BOOK_JIN, BOOK_JIN, chiLeft(p, D), true]);
  assert.equal(finishBook(q, "cat", "2027-01-05").paid, 0);
  assert.deepEqual(combine(p, q, finishBook(p, "fish", D).progress).books, { cat: D, fish: D });
});

test("every page has a picture", () => {
  for (const t of TALES) { cover(t.id); t.pages.forEach((_, i) => assert.ok(!/undefined|NaN/.test(pagePicture(t.id, i, { outfit: "blue" })), t.id + i)); }
});
