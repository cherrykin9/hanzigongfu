import test from "node:test";
import assert from "node:assert/strict";
import { chestOn, sealCount, CLUES } from "./hunt.js";
import { CHAPTERS, areaState } from "./areas.js";
import { defaultProgress } from "./rules.js";
import { combine } from "../save.js";
import { addDays } from "../dates.js";
import { WORDS } from "../words.js";

const AREAS = CHAPTERS.flatMap((c) => c.areas), MONDAY = "2026-12-28";
const knows = (n) => ({ ...defaultProgress(), words: Object.fromEntries(WORDS.slice(0, n).map((w) => [w.id, { level: 1, dueDate: "2030-01-01" }])) });

test("every place has its own clue", () => {
  assert.deepEqual(Object.keys(CLUES), AREAS.map((a) => a.id));
  assert.equal(new Set(Object.values(CLUES)).size, AREAS.length);
});

test("one chest a week, Monday to Sunday, in an open place", () => {
  assert.equal(chestOn(MONDAY, knows(2)), null);
  const p = knows(146), seen = new Set();
  for (let i = 0; i < 70; i++) {
    const day = addDays(MONDAY, i), c = chestOn(day, p);
    assert.equal(c.week, addDays(MONDAY, i - (i % 7)));
    assert.ok(areaState(WORDS, p, AREAS.find((a) => a.id === c.at)).open);
    seen.add(c.at);
  }
  assert.equal(seen.size, 4);
});

test("a read clue stays true when a new place opens, and an opened chest is gone until Monday", () => {
  const { week, at, isNew } = chestOn(MONDAY, knows(146)), read = { ...knows(364), hunt: { week, at } };
  assert.equal(isNew, true);
  assert.deepEqual(chestOn("2027-01-03", read), { week, at, isNew: false });
  assert.equal(chestOn("2027-01-04", read).isNew, true);
  const done = { ...read, chests: { [week]: true } };
  assert.equal(chestOn("2027-01-03", done), null);
  assert.ok(chestOn("2027-01-04", done));
});

test("seals count weeks once across devices, up to twelve", () => {
  const a = { ...knows(5), chests: { "2026-12-28": true, "2027-01-04": true } }, b = { ...knows(5), chests: { "2026-12-28": true, "2027-01-11": true } };
  assert.equal(sealCount(combine(knows(5), a, b)), 3);
  assert.equal(sealCount({ chests: Object.fromEntries(Array.from({ length: 14 }, (_, i) => [addDays(MONDAY, i * 7), true])) }), 12);
  assert.equal(sealCount({}), 0);
});
