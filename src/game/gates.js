// 过关, the P1 check-up: a gate for each P1 lesson, one a day, asking every character of it he has met.
// progress.gates = lesson -> { day, asked: how many, miss: [word ids he got wrong] }
import { WORDS, isP2 } from "../words.js";

export const GATE_JIN = 50; // on top of the daily limit
export const LESSONS = [...new Set(WORDS.filter((w) => !isP2(w)).map((w) => w.unit))];
export const P1_COUNT = WORDS.filter((w) => !isP2(w)).length;
const wordsOf = (lesson) => WORDS.filter((w) => w.unit === lesson);
// the admin player asks a whole lesson, met or not
export const gateWords = (progress, lesson) => wordsOf(lesson).filter((w) => progress.admin || progress.words?.[w.id]);
export const numberOf = (lesson) => LESSONS.indexOf(lesson) + 1;

const doneIn = (progress) => LESSONS.filter((l) => progress.gates?.[l]);
export const gatesDone = (progress) => doneIn(progress).length;
export const allGates = (progress) => gatesDone(progress) === LESSONS.length;
export const gateToday = (progress, today) => doneIn(progress).some((l) => progress.gates[l].day === today);
// The next gate: lessons he has met all of come first, so the ones he is still learning are asked whole later. Nothing if he has met none of the rest.
export function nextGate(progress) {
  const left = LESSONS.filter((l) => !progress.gates?.[l]);
  return left.find((l) => gateWords(progress, l).length === wordsOf(l).length) || left.find((l) => gateWords(progress, l).length > 0);
}
export const gateOpen = (progress, today) => (gateToday(progress, today) ? undefined : nextGate(progress));

// The admin player tries any gate on any day, and nothing of it is saved.
export const canGo = (progress, today, lesson) => !!progress.admin || lesson === gateOpen(progress, today);

// pays once a gate, even if another device finished it meanwhile
export const passGate = (progress, lesson, asked, miss, today) => (progress.gates?.[lesson] ? { paid: 0, progress }
  : { paid: GATE_JIN, progress: { ...progress, gates: { ...progress.gates, [lesson]: { day: today, asked, miss } }, totalStars: (progress.totalStars || 0) + GATE_JIN } });

// missed at a gate, and not right since
const shakyOf = (progress, lesson) => progress.gates[lesson].miss.filter((id) => (progress.answers?.[id] || "0").at(-1) === "0");
export function checkUp(progress) {
  const rows = doneIn(progress).map((lesson) => { const { asked } = progress.gates[lesson], shaky = shakyOf(progress, lesson); return { lesson, asked, knows: asked - shaky.length, shaky }; });
  const sum = (key) => rows.reduce((n, r) => n + r[key], 0), ids = rows.flatMap((r) => r.shaky);
  return { rows, asked: sum("asked"), knows: sum("knows"), shaky: WORDS.filter((w) => ids.includes(w.id)) };
}
export const lastDay = (progress) => doneIn(progress).map((l) => progress.gates[l].day).sort().at(-1);
