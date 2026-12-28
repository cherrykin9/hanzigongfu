// The fight in the Dark City every two weeks: who comes and when, lanterns, and what they ask. Saved as progress.boss = { visit, left, total, tries, won }.
import { WORDS } from "../words.js";
import { addDays, daysBetween } from "../dates.js";
import { shuffle } from "./quiz.js";
import { trickyWords, logAnswers } from "./rules.js";
import { alikeOf } from "./alike.js";
import { maxHearts } from "./rest.js";
import { NIAN_ON } from "./newyear.js";

export const FIRST = "2027-01-08"; // a Friday; he is back every 14 days and stays 3
const EVERY = 14, STAY = 3;
export const LANTERNS = 10, HIT_CHI = 20, WIN_CHI = 100, EXTRA = 2; // hearts on top of his own, for this fight

// They take turns: the Demon King, then the demons that got out of 西游记 (Journey to the West). mode: the one kind of question they ask; he has three rounds.
export const DEMONS = [
  { id: "king", zh: "妖 yāo|王 wáng", en: "The Demon King" },
  { id: "bull", zh: "牛 niú|魔 mó|王 wáng", en: "Bull Demon King", mode: "meaning" },
  { id: "boy", zh: "红 hóng|孩 hái|儿 ér", en: "Red Boy", mode: "pinyin" },
  { id: "spider", zh: "蜘 zhī|蛛 zhū|精 jīng", en: "Spider Demon", mode: "web" },
  { id: "gold", zh: "金 jīn|角 jiǎo|大 dà|王 wáng", en: "Golden Horn King", mode: "sound" },
  { id: "bone", zh: "白 bái|骨 gǔ|精 jīng", en: "White Bone Demon", mode: "look" },
];
// comes for the New Year weekend instead of whoever is next, and everyone after comes one visit later
export const NIAN = { id: "nian", zh: "年 nián", en: "Nian", mode: "pinyin" };
const turnOf = (day) => Math.max(0, Math.floor(daysBetween(FIRST, day) / EVERY)), NIAN_TURN = turnOf(NIAN_ON);
export const demonOn = (day) => { const n = turnOf(day); return n === NIAN_TURN ? NIAN : DEMONS[(n - (n > NIAN_TURN)) % DEMONS.length]; };
// the next one out of the book after this visit, and the day it comes
export function nextFromBook(visit) {
  let day = addDays(visit, EVERY);
  while (!DEMONS.includes(demonOn(day)) || !demonOn(day).mode) day = addDays(day, EVERY);
  return { demon: demonOn(day), day };
}

// a visit by the demon of the admin player's choice, on any day; nothing of it is saved
export function tryOut(visit, demon) {
  let start = FIRST;
  while (demonOn(start).id !== demon.id) start = addDays(start, EVERY);
  return { ...visit, start, trial: true };
}

// He names the Demon King himself: progress.king = word ids, in order. Only characters that can make a kind or silly name.
export const NAMEABLE = [..."大小黑白红黄蓝绿牙头毛石火风云龙虎花牛马鸟鱼虫山水雨星月天金木土老高长胖快冷冰香甜苦怪黑笑哭飞跳饱元方圆米豆瓜果草叶竹田电雷光明乐王哥弟叔爷狗猫鸡鸭兔狮鼠象熊蛙蜂蚂蚁糖糕饼面汤茶蛋鞋帽包球刀车船灯纸"]
  .map((c) => WORDS.find((w) => w.hanzi === c)).filter((w, i, all) => w && all.indexOf(w) === i);
export const nameTiles = (progress) => { const known = NAMEABLE.filter((w) => progress.words[w.id]); return known.length >= 6 ? known : [...new Set([...known, ...NAMEABLE.slice(0, 6)])]; };
// a name from word ids, also for the pet (progress.petName); nothing if he has not chosen one
export function nameFrom(ids) {
  const own = (ids || []).map((id) => WORDS.find((w) => w.id === id)).filter(Boolean);
  return own.length ? { zh: own.map((w) => `${w.hanzi} ${w.pinyin}`).join("|"), en: own.map((w) => w.pinyin[0].toUpperCase() + w.pinyin.slice(1)).join(" ") } : null;
}
export const nameOf = (demon, progress) => (demon.id === "king" && nameFrom(progress.king)) || demon;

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
export const heartsFor = (look, lanterns) => maxHearts(look) + EXTRA + lanternHearts(lanterns);

// Up to 16 characters, tricky ones first and then the least known. The Demon King asks in three rounds: meaning, reading, listening.
export function newFight(progress, visit) {
  const met = WORDS.filter((w) => progress.words[w.id]).sort((a, b) => progress.words[a.id].level - progress.words[b.id].level);
  const known = progress.admin && met.length < 3 ? WORDS.slice(0, 16) : met; // a new player who only checks the game
  const tricky = trickyWords(progress).map((t) => t.word).filter((w) => progress.words[w.id]);
  const { mode } = demonOn(visit), all = [...new Set([...tricky, ...known])];
  if (mode === "look") all.sort((a, b) => !alikeOf(a.hanzi).length - !alikeOf(b.hanzi).length); // disguises need a look-alike
  const picked = shuffle(all.slice(0, 16));
  const sound = Math.max(1, Math.round(picked.length / 4)), meaning = Math.ceil((picked.length - sound) / 2);
  const left = picked.map((w, i) => ({ id: w.id, mode: mode || (i < meaning ? "meaning" : i < picked.length - sound ? "pinyin" : "sound") }));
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
