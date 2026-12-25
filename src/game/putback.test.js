import test from "node:test";
import assert from "node:assert/strict";
import { putBack } from "./putback.js";
import { defaultProgress, dueWords, newWords, masteredCount, PAUSE_ABOVE } from "./rules.js";
import { nextScene } from "./story.js";
import { addDays } from "../dates.js";
import { WORDS } from "../words.js";

const TODAY = "2026-12-25";
test("lost progress goes on top of what he has done since the reset", () => {
  const now = { ...defaultProgress(), resetAt: 5, totalStars: 40, story: { home: TODAY }, unlocked: { cape: ["gold"] }, words: { w1: { level: 3, dueDate: "2027-01-01" }, w2: { level: 1, dueDate: "2026-12-26" } } };
  const p = putBack(now, { learned: 146, chi: 4000, items: ["cape:red", "weapon:sword"] }, TODAY);
  assert.equal(Object.keys(p.words).length, 146);
  assert.deepEqual([p.words.w1, p.words.w2], [now.words.w1, now.words.w2]); // today's work is untouched
  assert.equal(newWords(p)[0].id, WORDS[146].id);
  assert.deepEqual([p.totalStars, p.unlocked, p.resetAt, masteredCount(p)], [4040, { cape: ["gold", "red"], weapon: ["sword"] }, 5, 0]);
  for (let d = 0, before = 0; d < 14; d++) { const due = dueWords(p, addDays(TODAY, d)).length; assert.ok(due - before <= PAUSE_ABOVE); before = due; }
  assert.equal(nextScene(p), undefined); // no queue of story scenes
  assert.equal(Object.keys(putBack(p, { learned: 10, chi: 0, items: [] }, TODAY).words).length, 146); // never fewer
});
