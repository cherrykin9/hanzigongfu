// Chinese New Year: getting ready at home, 年兽 in the Dark City, visits and lantern riddles.
// progress.newyear = what he has done -> the day: "job:sweep", "visit:2027-02-06", "riddle:明". The prizes are counted from it.
// shortcut: the dates are for 2027 only, add the next year's (and its animal) before January 2028. The jobs and riddles he missed can be done then.
import { addDays, daysBetween } from "../dates.js";
import { WORDS } from "../words.js";
import { shuffle } from "./quiz.js";
import { VILLAGERS, areaOf } from "./quests.js";
import { areaState } from "./areas.js";

export const FROM = "2027-01-29", NIAN_ON = "2027-02-05", NEW_YEAR = "2027-02-06", RIDDLES_ON = "2027-02-20", TO = "2027-02-21";
export const isNewYear = (today) => today >= FROM && today <= TO;
export const RIDDLE_COUNT = 5, VISIT_JIN = 88;

export const JOBS = [
  { id: "broom", zh: "请 qǐng|扫 sǎo|地 dì|。", en: "Broom" },
  { id: "lantern", zh: "请 qǐng|挂 guà|红 hóng|灯 dēng|。", en: "Lantern" },
  { id: "fu", zh: "请 qǐng|贴 tiē|福 fú|字 zì|。", en: "福 sign" },
  { id: "fruit", zh: "请 qǐng|放 fàng|水 shuǐ|果 guǒ|。", en: "Oranges" },
  { id: "clothes", zh: "请 qǐng|穿 chuān|新 xīn|衣 yī|服 fu|。", en: "New clothes" },
];
const did = (progress, kind) => Object.keys(progress.newyear || {}).filter((k) => k.startsWith(kind + ":")).map((k) => k.slice(kind.length + 1));
export const jobsDone = (progress) => did(progress, "job");
export const riddlesDone = (progress) => did(progress, "riddle");
export const markDone = (progress, key, today) => ({ ...progress, newyear: { ...progress.newyear, [key]: today } });
export const won = (progress) => ({
  jobs: jobsDone(progress).length >= JOBS.length,
  nian: Object.keys(progress.bossHistory || {}).some((d) => d >= NIAN_ON && d < addDays(NIAN_ON, 3)),
  riddles: riddlesDone(progress).length >= RIDDLE_COUNT,
});

// one more job each day; a missed one waits
export const nextJob = (today, progress) => JOBS.slice(0, daysBetween(FROM, today) + 1).find((j) => !jobsDone(progress).includes(j.id));
// Who invites him on a day, and what he has to say there; nothing outside the two weeks of visits.
export function visitFor(day, progress) {
  if (day < NEW_YEAR || day >= RIDDLES_ON) return null;
  const n = daysBetween(NEW_YEAR, day), open = VILLAGERS.filter((v) => areaState(WORDS, progress, areaOf(v.id)).open);
  return { friend: open[n % open.length], ...SAYS[n % SAYS.length], wish: WISHES[n % WISHES.length] };
}
// what the 福 button opens: "riddles", "visit", "job", or nothing left today
export function taskOn(today, progress) {
  if (!isNewYear(today)) return null;
  if (today >= RIDDLES_ON && !won(progress).riddles) return "riddles";
  if (visitFor(today, progress) && !progress.newyear?.["visit:" + today]) return "visit";
  return nextJob(today, progress) ? "job" : null;
}

// ask: what happens; the first of `say` is the right answer
export const SAYS = [
  { ask: "What do you say to NAME?", say: ["新 xīn|年 nián|快 kuài|乐 lè|！", "生 shēng|日 rì|快 kuài|乐 lè|！", "再 zài|见 jiàn|！"] },
  { ask: "NAME gives you a red packet.", say: ["谢 xiè|谢 xie|！", "对 duì|不 bu|起 qǐ|！", "没 méi|关 guān|系 xi|！"] },
  { ask: "NAME has cooked. It tastes good!", say: ["真 zhēn|好 hǎo|吃 chī|！", "真 zhēn|好 hǎo|看 kàn|！", "真 zhēn|好 hǎo|听 tīng|！"] },
  { ask: "NAME is wearing new clothes.", say: ["真 zhēn|好 hǎo|看 kàn|！", "真 zhēn|好 hǎo|吃 chī|！", "真 zhēn|好 hǎo|玩 wán|！"] },
  { ask: "You knock at the door. NAME opens it.", say: ["新 xīn|年 nián|好 hǎo|！", "晚 wǎn|安 ān|！", "再 zài|见 jiàn|！"] },
  { ask: "NAME sings a New Year song.", say: ["真 zhēn|好 hǎo|听 tīng|！", "真 zhēn|好 hǎo|吃 chī|！", "对 duì|不 bu|起 qǐ|！"] },
  { ask: "It is time to go home.", say: ["再 zài|见 jiàn|！", "你 nǐ|好 hǎo|！", "请 qǐng|进 jìn|！"] },
];
const WISHES = [["身 shēn|体 tǐ|健 jiàn|康 kāng|！", "Good health to you!"], ["学 xué|习 xí|进 jìn|步 bù|！", "Do well at school!"], ["快 kuài|高 gāo|长 zhǎng|大 dà|！", "Grow up tall and strong!"]];

// [answer, clue, in English, two wrong characters]
const TOGETHER = "在 zài|一 yì|起 qǐ|。", ON = "上 shàng|面 miàn|。", IN = "里 lǐ|面 miàn|。";
export const RIDDLES = [
  ["明", `日 rì|和 hé|月 yuè|${TOGETHER}`, "Sun and moon together.", "朋早"],
  ["好", `女 nǚ|和 hé|子 zǐ|${TOGETHER}`, "Girl and child together.", "她妈"],
  ["早", `日 rì|在 zài|十 shí|${ON}`, "Sun on top of ten.", "明是"],
  ["男", `田 tián|在 zài|力 lì|${ON}`, "Field on top of strength.", "里果"],
  ["尖", `小 xiǎo|在 zài|大 dà|${ON}`, "Small on top of big.", "天看"],
  ["看", `手 shǒu|在 zài|目 mù|${ON}`, "A hand above an eye.", "早是"],
  ["笔", `竹 zhú|在 zài|毛 máo|${ON}`, "Bamboo on top of hair.", "竹尖"],
  ["国", `玉 yù|在 zài|口 kǒu|${IN}`, "Jade inside a box.", "回园"],
  ["回", `口 kǒu|在 zài|口 kǒu|${IN}`, "A mouth inside a mouth.", "国园"],
  ["朋", `月 yuè|和 hé|月 yuè|${TOGETHER}`, "Two moons together.", "明好"],
  ["叶", `口 kǒu|和 hé|十 shí|${TOGETHER}`, "Mouth and ten together.", "听早"],
  ["问", `口 kǒu|在 zài|门 mén|${IN}`, "A mouth inside a door.", "间们"],
  ["间", `日 rì|在 zài|门 mén|${IN}`, "The sun inside a door.", "问们"],
  ["星", `日 rì|在 zài|生 shēng|${ON}`, "Sun on top of born.", "早明"],
  ["坐", "两 liǎng|个 gè|人 rén|在 zài|土 tǔ|上 shàng|。", "Two people on the ground.", "天里"],
  ["林", `木 mù|和 hé|木 mù|${TOGETHER}`, "Two trees together.", "树本"],
  ["从", "人 rén|跟 gēn|着 zhe|人 rén|走 zǒu|。", "One person follows another.", "众们"],
  ["众", `三 sān|个 gè|人 rén|${TOGETHER}`, "Three people together.", "从们"],
  ["晴", `日 rì|和 hé|青 qīng|${TOGETHER}`, "Sun and green together.", "明青"],
  ["闻", `耳 ěr|在 zài|门 mén|${IN}`, "An ear inside a door.", "问间"],
].map(([answer, clue, en, wrong]) => ({ word: WORDS.find((w) => w.hanzi === answer), clue, en, choices: [answer, ...wrong] }));
// The ones still to solve, about characters he has learned. The first of the list fill up for a beginner.
export function riddlesLeft(progress) {
  const done = riddlesDone(progress), left = RIDDLES.filter((r) => !done.includes(r.word.hanzi)), known = (r) => !!progress.words?.[r.word.id];
  return [...shuffle(left.filter(known)), ...left.filter((r) => !known(r))].slice(0, Math.max(0, RIDDLE_COUNT - done.length));
}
