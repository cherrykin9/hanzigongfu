// 读一读 (Say it aloud): which sentences he reads today, and the pay. progress.aloudDay = the day it last paid.
import { SAYINGS } from "../sayings.js";
import { WORDS } from "../words.js";
import { shuffle } from "./quiz.js";
import { isEnabled } from "./rules.js";

export const ALOUD = 5, ALOUD_JIN = 30, NEW_ALLOWED = 1; // the Jin is on top of the daily limit; one character may still be new, and shows its pinyin
const HANZI = /[\u4e00-\u9fff]/;

const metOf = (progress) => new Set(WORDS.filter((w) => progress.words?.[w.id]).map((w) => w.hanzi));
// each character with its pinyin, and whether he has met it; marks like 。 have neither
export function lineOf(progress, word, met = metOf(progress)) {
  const sounds = SAYINGS[word.id].split(" ");
  return [...word.example].map((c) => (HANZI.test(c) ? { c, py: sounds.shift(), met: met.has(c) } : { c }));
}
export function readable(progress) {
  const met = metOf(progress);
  return WORDS.filter((w) => SAYINGS[w.id] && (progress.admin || (progress.words?.[w.id] && isEnabled(w, progress.enabledUnits) && lineOf(progress, w, met).filter((u) => u.met === false).length <= NEW_ALLOWED)));
}
export const aloudReady = (progress) => readable(progress).length >= ALOUD;
export const aloudRound = (progress) => shuffle(readable(progress)).slice(0, ALOUD).sort((a, b) => a.example.length - b.example.length);

export const payAloud = (progress, today) => (progress.aloudDay === today ? { paid: 0, progress }
  : { paid: ALOUD_JIN, progress: { ...progress, aloudDay: today, totalStars: (progress.totalStars || 0) + ALOUD_JIN } });
