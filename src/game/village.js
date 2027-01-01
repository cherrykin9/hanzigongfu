// 朋友村 (Friends' village): who lives there, what they say, and two small errands a day. progress.village = { day, done: [0, 1] }.
// 村 is not in the MOE lists: a name only, on the gate.
import { daysBetween } from "../dates.js";
import { WORDS } from "../words.js";
import { areaState } from "./areas.js";
import { CHATS } from "./chats.js";
import { VILLAGERS, areaOf } from "./quests.js";
import { weatherOn } from "./weather.js";

export const ERRANDS = 2, ERRAND_JIN = 20; // the Jin is on top of the daily limit
// days next to each other must give different answers, so the bits are mixed well at the end
export const hash = (s) => { let n = 2166136261; for (const c of s) n = Math.imul(n ^ c.charCodeAt(0), 16777619); n = Math.imul(n ^ (n >>> 16), 0x85ebca6b); n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35); return (n ^ (n >>> 16)) >>> 0; };

// Friends live here once their place on the map is open.
export const livesHere = (progress) => VILLAGERS.filter((v) => areaState(WORDS, progress, areaOf(v.id)).open);

// Along the road: buildings (id, width, height; door = the part he taps to go in, [width, height], as a tap on a wall or roof is only a walk) and, between them, whoever has moved in.
export const BUILDINGS = {
  gate: { w: 380, h: 330, door: [200, 170] }, home: { w: 420, h: 330, door: [124, 140], zh: "你 nǐ|的 de|家 jiā" }, school: { w: 480, h: 430, door: [110, 120], zh: "学 xué|校 xiào" },
  market: { w: 460, h: 270, door: [412, 150], zh: "市 shì|场 chǎng" }, shop: { w: 460, h: 350, door: [124, 140], zh: "商 shāng|店 diàn" }, tree: { w: 500, h: 520, door: [260, 130], zh: "大 dà|树 shù" },
  family: { w: 420, h: 330, door: [124, 140] }, // only with two or more players, and nothing is ever lost there
};
const ROAD = [["gate"], ["home", "home", "bamboo", "forest"], ["family"], ["school", "cloud", "school", "garden"], ["market", "market", "star", "town"], ["shop", "street", "bridge", "gold"], ["tree", "sea", "pond", "rainbow", "island"]];
const BUSH = 130, PERSON = 250;
export function streetOf(progress, family = false) {
  const here = livesHere(progress).map((v) => v.id), places = [], people = [];
  let x = 140;
  for (const [id, ...who] of ROAD) {
    if (id === "family" && !family) continue;
    const { w } = BUILDINGS[id], bush = id === "gate" ? 0 : BUSH;
    places.push({ id, x: x + bush + w / 2, left: x + bush / 2, right: x + bush * 1.5 + w });
    x += w + bush * 2 + 30;
    const living = who.filter((p) => here.includes(p));
    if (!living.length && id !== "gate") x += PERSON; // or it is not clear whose bush is whose
    for (const v of living) { people.push({ id: v, x: x + PERSON / 2 }); x += PERSON; }
  }
  return { places, people, width: x + 140 };
}

// What can be bought, with the measure word of each
export const GOODS = { egg: "个 gè|鸡 jī|蛋 dàn", melon: "个 gè|西 xī|瓜 guā", fish: "条 tiáo|鱼 yú", biscuit: "包 bāo|饼 bǐng|干 gān", milk: "包 bāo|牛 niú|奶 nǎi", greens: "包 bāo|青 qīng|菜 cài" };
const COUNT = { egg: ["一 yí", "两 liǎng", "三 sān", "四 sì"], fish: ["一 yì", "两 liǎng", "三 sān"], biscuit: ["一 yì", "两 liǎng", "三 sān"] }; // 一 changes its tone with what follows
export const listZh = (list) => Object.entries(list).map(([id, n]) => `${(COUNT[id] || (id === "melon" ? COUNT.egg : COUNT.biscuit))[n - 1]}|${GOODS[id]}`).join("|，|") + "|。";
export const LOST = { ball: "球 qiú", book: "书 shū", car: "小 xiǎo|车 chē" };

const pick = (all, seed) => all[hash(seed) % all.length];
// Today's two errands, by the day alone: { kind, from, to, and what it needs }. deliver only once somebody else lives here too.
export function errandsOn(today, progress) {
  const here = livesHere(progress).map((v) => v.id), kinds = here.length > 1 ? ["deliver", "shop", "find"] : ["shop", "find"], first = daysBetween("2026-01-01", today) % kinds.length;
  const givers = [...here].sort((a, b) => hash(today + a) - hash(today + b));
  return [0, 1].map((i) => {
    const kind = kinds[(first + i) % kinds.length], from = givers[i % givers.length];
    if (kind === "deliver") return { kind, from, to: pick(here.filter((id) => id !== from), "to" + today) };
    if (kind === "find") {
      const place = pick(Object.keys(BUILDINGS).filter((b) => BUILDINGS[b].zh), "place" + today), side = pick(["left", "right"], "side" + today), thing = pick(Object.keys(LOST), "thing" + today);
      return { kind, from, to: from, thing, place, side, clue: `${LOST[thing]}|在 zài|${BUILDINGS[place].zh}|${side === "left" ? "左 zuǒ" : "右 yòu"}|边 biān|。` };
    }
    const goods = Object.keys(GOODS).sort((a, b) => hash(today + a) - hash(today + b)).slice(0, 3);
    return { kind, from, to: from, list: Object.fromEntries(goods.map((g) => [g, 1 + (hash(g + today) % 3)])) };
  });
}
export const doneOn = (progress, today) => (progress.village?.day === today ? progress.village.done : []);
export const boughtAll = (list, bag) => Object.keys({ ...list, ...bag }).every((k) => (list[k] || 0) === (bag[k] || 0));
// Pays each errand once a day.
export function payErrand(progress, today, i) {
  const done = doneOn(progress, today);
  if (done.includes(i)) return { paid: 0, progress };
  return { paid: ERRAND_JIN, progress: { ...progress, village: { day: today, done: [...done, i] }, totalStars: (progress.totalStars || 0) + ERRAND_JIN } };
}
// Two devices: what either has done counts, and the same errand done on both is paid once. `old` is the last copy both had.
export function joinVillage(old, mine, theirs, out) {
  const [a, b] = [mine.village, theirs.village];
  if (!a || !b) return a || b ? { village: a || b } : {};
  if (a.day !== b.day) return { village: a.day > b.day ? a : b };
  const twice = old ? a.done.filter((i) => b.done.includes(i) && !doneOn(old, a.day).includes(i)).length : 0;
  return { village: { day: a.day, done: [...new Set([...a.done, ...b.done])] }, totalStars: Math.max(0, out.totalStars - twice * ERRAND_JIN) };
}

// Characters he has learned lose their pinyin, for what he has to read himself.
export function toRead(zh, progress) {
  const met = new Set(WORDS.filter((w) => progress.words?.[w.id]).map((w) => w.hanzi));
  return zh.split("|").map((p) => (met.has(p[0]) ? p[0] : p)).join("|");
}
// What someone can talk about today: two things of their own and one about today. n: how often he has talked to them.
export function chatOn(today, progress, id, n, { time, demonHere }) {
  const weather = weatherOn(today, { id: "village", type: "home" });
  const now = [weather?.id, time === "night" && "night", progress.pet && "pet", demonHere && "demon", progress.equipped?.outfit && progress.equipped.outfit !== "blue" && "clothes"].filter(Boolean);
  const own = CHATS[id], all = now.length ? [own[0], ...CHATS[pick(now, today + id)], own[1]] : own;
  return all[(hash(today + id) + n) % all.length];
}
