// Naughty words: the ones he keeps missing, to catch, trace and put in a jar. Three days later each asks if he still knows it.
// progress.jar = word id -> { on: day of the last change, and one of due: day it wants out, star: true, out: true }
import { WORDS } from "../words.js";
import { addDays } from "../dates.js";
import { isEnabled, trickyWords } from "./rules.js";

export const HUNT = 5, CATCH_JIN = 10; // the Jin is on top of the daily limit
const DAYS = 3;
const mark = (progress, id, state) => ({ ...progress, jar: { ...progress.jar, [id]: state } });
const having = (progress, what) => WORDS.filter((w) => progress.jar?.[w.id]?.[what]);

// the ones on the loose, missed most first
export const naughty = (progress) => [...new Set([...trickyWords(progress).map((t) => t.word), ...having(progress, "out")])]
  .filter((w) => progress.words?.[w.id] && isEnabled(w, progress.enabledUnits) && !progress.jar?.[w.id]?.due);
export const inJar = (progress) => having(progress, "due").sort((a, b) => (progress.jar[a.id].due < progress.jar[b.id].due ? -1 : 1));
export const wantsOut = (progress, today) => inJar(progress).filter((w) => progress.jar[w.id].due <= today);
export const starred = (progress) => having(progress, "star").sort((a, b) => (progress.jar[a.id].on < progress.jar[b.id].on ? 1 : -1));

export function catchWord(progress, id, today) {
  if (progress.jar?.[id]?.due) return { paid: 0, progress }; // another device has it already
  return { paid: CATCH_JIN, progress: { ...mark(progress, id, { on: today, due: addDays(today, DAYS) }), totalStars: (progress.totalStars || 0) + CATCH_JIN } };
}
// Remembered: a star, and its old misses are forgotten, so it leaves the tricky list. Missed: it gets away again.
export const askAgain = (progress, id, right, today) => (right
  ? { ...mark(progress, id, { on: today, star: true }), answers: { ...progress.answers, [id]: "1" } }
  : mark(progress, id, { on: today, out: true }));
