// Three things a day (今天三件事): a class, an adventure, and one that changes. Doing all three pays, on top of the daily limit.
// progress.goals = { day, third, done: { school, win, <third> }, open: true until he has seen the chest open }
import { daysBetween } from "../dates.js";
import { TALES } from "../tales.js";
import { toLearn } from "./books.js";
import { naughty } from "./naughty.js";
import { questOn } from "./quests.js";
import { ready } from "./workshop.js";

export const GOALS_JIN = 100;
export const GOALS = {
  school: { zh: "去 qù|上 shàng|学 xué", en: "Finish a class at School" },
  win: { zh: "打 dǎ|妖 yāo|怪 guài", en: "Win an adventure" },
  help: { zh: "帮 bāng|朋 péng|友 you", en: "Help the friend who is asking" },
  book: { zh: "读 dú|一 yì|本 běn|书 shū", en: "Read a story in your house" },
  build: { zh: "拼 pīn|字 zì", en: "Build characters in the workshop" },
  tidy: { zh: "收 shōu|拾 shi|房 fáng|间 jiān", en: "Tidy your pet's room" },
  naughty: { zh: "捉 zhuō|捣 dǎo|蛋 dàn|字 zì", en: "Catch a naughty word" },
  write: { zh: "写 xiě|一 yí|个 gè|字 zì", en: "Write a character in My words" },
};
// the third one: what he can do today, in turn. Writing is always there
const CAN = {
  help: (p, today) => !!questOn(today, p),
  book: (p) => TALES.some((t) => !toLearn(p, t)),
  build: ready,
  tidy: (p) => !!p.pet,
  naughty: (p) => naughty(p).length > 0,
  write: () => true,
};
export function goalsOn(progress, today) {
  if (progress.goals?.day === today) return progress.goals;
  const kinds = Object.keys(CAN), n = daysBetween("2026-01-01", today) % kinds.length;
  return { day: today, third: [...kinds.slice(n), ...kinds.slice(0, n)].find((k) => CAN[k](progress, today)), done: {} };
}
export const listOf = (goals) => ["school", "win", goals.third];
export const allDone = (goals) => listOf(goals).every((k) => goals.done[k]);

// Call it on the progress from before the thing was done: helping a friend, for one, can no longer be asked for afterwards.
export function markGoal(progress, what, today) {
  const was = goalsOn(progress, today);
  if (!listOf(was).includes(what) || was.done[what]) return progress;
  return pay({ ...progress, goals: { ...was, done: { ...was.done, [what]: true } } });
}
const pay = (progress) => (allDone(progress.goals) && !("open" in progress.goals)
  ? { ...progress, goals: { ...progress.goals, open: true }, totalStars: (progress.totalStars || 0) + GOALS_JIN } : progress);

// Two devices: what was done on either counts, and the chest pays once. `both` already has the Jin of the two added up.
export function joinGoals(old, mine, theirs, both) {
  const [a, b] = [mine.goals, theirs.goals];
  if (!a || !b) return both;
  if (a.day !== b.day) return { ...both, goals: a.day > b.day ? a : b };
  const paid = [a, b].filter((g) => "open" in g), goals = { ...(paid[0] || a), done: { ...a.done, ...b.done }, ...(paid.length && { open: paid.every((g) => g.open) }) };
  const twice = old && paid.length === 2 && !(old.goals?.day === a.day && "open" in old.goals);
  return pay({ ...both, goals, totalStars: Math.max(0, both.totalStars - (twice ? GOALS_JIN : 0)) });
}
