// The two-week boss: when he comes, lanterns, and what he asks. Saved as progress.boss = { visit, left, total, tries, won }.
import { WORDS } from "../words.js";
import { addDays, daysBetween } from "../dates.js";
import { shuffle } from "./quiz.js";
import { trickyWords, logAnswers } from "./rules.js";

export const FIRST = "2027-01-08"; // a Friday; he is back every 14 days and stays 3
const EVERY = 14, STAY = 3;
export const LANTERNS = 10, HIT_CHI = 20, WIN_CHI = 100;

// The visit going on now, or the next one if he is away or already beaten.
export function visitOn(today, progress) {
  const wins = Object.keys(progress.bossHistory || {});
  const wonDuring = (start) => wins.find((d) => d >= start && d < addDays(start, STAY));
  let start = addDays(FIRST, EVERY * Math.max(0, Math.floor(daysBetween(FIRST, today) / EVERY)));
  const here = today >= start && today < addDays(start, STAY) && !wonDuring(start);
  if (today >= start && !here) start = addDays(start, EVERY);

  // a lantern for each day in class since he was last here
  const before = addDays(start, -EVERY), won = wonDuring(before);
  const from = won ? addDays(won, 1) : start === FIRST ? addDays(before, -STAY) : addDays(before, STAY);
  const days = new Set((progress.history || []).filter((h) => h.reviewed + h.learned > 0 && h.date >= from && h.date <= today).map((h) => h.date));
  return { start, end: addDays(start, STAY - 1), here, daysTo: daysBetween(today, start), daysLeft: STAY - daysBetween(start, today), lanterns: Math.min(days.size, LANTERNS) };
}

export const lanternHearts = (lanterns) => Math.floor(lanterns / 5);
export const heartsFor = (look, lanterns) => 5 + (look.armour === "none" ? 0 : 1) + lanternHearts(lanterns);

// Up to 16 characters, tricky ones first and then the least known, over three rounds: meaning, reading, listening.
export function newFight(progress, visit) {
  const known = WORDS.filter((w) => progress.words[w.id]).sort((a, b) => progress.words[a.id].level - progress.words[b.id].level);
  const tricky = trickyWords(progress).map((t) => t.word).filter((w) => progress.words[w.id]);
  const picked = shuffle([...new Set([...tricky, ...known])].slice(0, 16));
  const sound = Math.max(1, Math.round(picked.length / 4)), meaning = Math.ceil((picked.length - sound) / 2);
  const left = picked.map((w, i) => ({ id: w.id, mode: i < meaning ? "meaning" : i < picked.length - sound ? "pinyin" : "sound" }));
  return { visit, left, total: left.length, tries: 1, won: false };
}
export const roundOf = (item) => (item.again ? 2 : ["meaning", "pinyin", "sound"].indexOf(item.mode));

// A right answer takes that character away for good; a missed one comes back at the end.
export const afterAnswer = ([item, ...rest], right) => (right ? rest : [...rest, { ...item, again: true }]);

// hits: right answers since the last save
export function saveFight(progress, today, fight, answers, hits) {
  const won = !fight.left.length, chi = hits * HIT_CHI + (won ? WIN_CHI : 0);
  return {
    chi,
    progress: {
      ...logAnswers(progress, answers),
      boss: { ...fight, won },
      totalStars: (progress.totalStars || 0) + chi,
      bossHistory: won ? { ...progress.bossHistory, [today]: true } : progress.bossHistory,
    },
  };
}
