// Spelling practice (听写). A parent sets the words: progress.spelling = { from, day, words: [{ zh, pinyin, en }] }, day = the test.
// progress.spelt = word -> the last two days he wrote it from memory; progress.spellDay = { day, done } = words written, and paid for, that day.
import { WORDS, sayOf } from "../words.js";
import { payChi, markWritten } from "./rules.js";
import { writeLevel } from "../write.js";
import { LISTS } from "../lists.js";
import { addDays } from "../dates.js";

export const MOST_WORDS = 24, LONGEST = 4, A_GO = 8, SPELL_CHI = 10; // Jin for each character
export const daysOf = (a, b) => [...new Set([...a, ...b])].sort().slice(-2);
const known = (hanzi) => WORDS.find((w) => w.hanzi === hanzi);

export const wordsIn = (typed) => [...new Set(typed.split(/[^\p{Script=Han}]+/u).filter(Boolean))];
export const meaningOf = (zh) => ([...zh].length === 1 && known(zh)?.meaning) || "";
// 0 not yet, 1 written once, 2 ready: from memory on two days
export const readyOf = (progress, zh, test = progress.spelling) => (progress.spelt?.[zh] || []).filter((d) => d >= (test?.from || "")).length;
// the school's next test, as in progress.spelling; practice counts from the day after the test before it, or two weeks before the first
export function schoolTest(today, lists = LISTS) {
  const i = lists.findIndex((l) => l.day >= today);
  return i < 0 ? null : { from: i ? addDays(lists[i - 1].day, 1) : addDays(lists[i].day, -14), day: lists[i].day, words: lists[i].words.map(([zh, pinyin, en = ""]) => ({ zh, pinyin, en })) };
}
export const ownTest = (progress, today) => (progress.spelling?.words.length && progress.spelling.day >= today ? progress.spelling : null);
// the list until the test is over: the parent's own, or the school's. The school's are for the first player only (sibling: any other).
export const spellingOn = (progress, today, lists) => ownTest(progress, today) || (progress.sibling ? null : schoolTest(today, lists));
const doneToday = (progress, today) => (progress.spellDay?.day === today ? progress.spellDay.done : []);
export const leftToday = (progress, today, lists) => (spellingOn(progress, today, lists)?.words || []).filter((w) => !doneToday(progress, today).includes(w.zh));
// The next go: words not done today, shakiest first; all of them again once each is done.
export function nextGo(progress, today, lists) {
  const left = leftToday(progress, today, lists), test = spellingOn(progress, today, lists);
  return [...(left.length ? left : test.words)].sort((a, b) => readyOf(progress, a.zh, test) - readyOf(progress, b.zh, test)).slice(0, A_GO);
}
// A finished word. fromMemory: without help, at the first try. Paid once a day, within the daily limit.
export function spelled(progress, today, zh, fromMemory) {
  const done = doneToday(progress, today), chars = [...zh];
  const { paid, progress: next } = payChi(progress, today, done.includes(zh) ? 0 : chars.length * SPELL_CHI);
  const ids = fromMemory ? chars.map(known).filter((w) => w && writeLevel(w)).map((w) => w.id) : [];
  return { paid, progress: { ...markWritten(next, today, ids), spellDay: { day: today, done: done.includes(zh) ? done : [...done, zh] }, ...(fromMemory && { spelt: { ...next.spelt, [zh]: daysOf(next.spelt?.[zh] || [], [today]) } }) } };
}
// How it is read out: twice, then in a sentence, as at school.
export function dictate(zh) {
  const word = known(zh), inWord = word && sayOf(word) !== zh ? `${sayOf(word)}的${zh}` : zh;
  const sentence = (word || WORDS.find((w) => w.example.includes(zh)))?.example;
  return [inWord, zh, sentence].filter(Boolean).join("。");
}
