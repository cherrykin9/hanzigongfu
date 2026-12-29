// Belts, shop, daily Jin limit and saved-progress upgrades. Plain functions on the saved `progress`.
import { WORDS, isP2 } from "../words.js";
import { WRITE } from "../write.js";
import { addDays } from "../dates.js";
import { PLAIN } from "../players.js";
import { shuffle } from "./quiz.js";
import { won as wonAtNewYear } from "./newyear.js";

// `at` = mastered characters needed
export const BELTS = [
  { name: "White", zh: "白 bái", color: "#F4F0E4", at: 0 },
  { name: "Yellow", zh: "黄 huáng", color: "#FFD23F", at: 5 },
  { name: "Bright green", zh: "亮 liàng|绿 lǜ", color: "#86D145", at: 15 },
  { name: "Dark green", zh: "深 shēn|绿 lǜ", color: "#1F7A4A", at: 30 },
  { name: "Orange", zh: "橙 chéng", color: "#F28A2E", at: 50 },
  { name: "Light blue", zh: "浅 qiǎn|蓝 lán", color: "#6CC4EA", at: 80 },
  { name: "Dark blue", zh: "深 shēn|蓝 lán", color: "#27509E", at: 120 },
  { name: "Brown", zh: "棕 zōng", color: "#8A5530", at: 180 },
  { name: "Red", zh: "红 hóng", color: "#D8322B", at: 260 },
  { name: "Black", zh: "黑 hēi", color: "#2E2A33", at: 364 },
  { name: "Silver", zh: "银 yín", color: "#AEBBC7", at: 550 },
  { name: "Gold", zh: "金 jīn", color: "#DDA12B", at: 746 },
];
const YELLOW = 1, BRIGHT_GREEN = 2, DARK_GREEN = 3, ORANGE = 4, LIGHT_BLUE = 5, DARK_BLUE = 6, BROWN = 7;

export const MASTERED = 4; // review level
export const masteredCount = (progress) => Object.values(progress.words || {}).filter((w) => w.level >= MASTERED).length;

// progress.belt is the last belt celebrated; it holds even if characters slip back.
export function beltOf(progress) {
  const n = masteredCount(progress);
  const idx = Math.max(progress.belt ?? 0, BELTS.findLastIndex((b) => n >= b.at));
  const next = BELTS[idx + 1];
  return { ...BELTS[idx], idx, next, mastered: n, more: next ? next.at - n : 0 };
}

// --- pet. progress.pet = { id, from: characters mastered when it hatched, size: the last size celebrated }. It never shrinks.
export const PET_GROWS = [0, 60, 150]; // characters mastered since it hatched
export const hatchPet = (progress, id) => ({ ...progress, pet: { id, from: masteredCount(progress), size: 0 } });
export function petGrowth(progress) {
  const since = Math.max(0, masteredCount(progress) - progress.pet.from), size = Math.max(progress.pet.size, PET_GROWS.findLastIndex((n) => since >= n));
  return { size, more: size < 2 ? PET_GROWS[size + 1] - since : 0 };
}

// --- shop. Ids for hair, outfit, headband, weapon and cape are the ones already in saved progress.
const item = (id, zh, en, cost = 0, belt = 0) => ({ id, zh, en, cost, belt });
export const SHOP = [
  { slot: "outfit", zh: "衣 yī|服 fu", en: "Clothes", items: [
    item("blue", "蓝 lán|衣 yī", "Blue robe"), item("red", "红 hóng|衣 yī", "Red robe", 600), item("green", "绿 lǜ|衣 yī", "Green robe", 600), item("gold", "金 jīn|衣 yī", "Gold robe", 600), item("black", "黑 hēi|衣 yī", "Black robe", 600),
    ...[["wushured", "红 hóng", "Red"], ["wushu", "白 bái", "White"], ["wushublue", "蓝 lán", "Blue"], ["wushublack", "黑 hēi", "Black"]].map(([id, zh, en]) => item(id, zh + "|武 wǔ|术 shù|服 fú", en + " wushu suit", 2000))] },
  { slot: "outfit", zh: "戏 xì|服 fú", en: "Costumes", items: [ // the same slot as Clothes; prizes to wear are shown with these
    item("tiger", "老 lǎo|虎 hǔ|衣 yī", "Tiger suit", 5000), item("dragon", "龙 lóng|袍 páo", "Dragon robe", 6000), item("ninja", "忍 rěn|者 zhě|衣 yī", "Ninja suit", 5000), item("general", "小 xiǎo|将 jiāng|军 jūn", "Little general", 6000),
    item("blossom", "花 huā|裙 qún", "Blossom dress", 5000), item("fairy", "仙 xiān|女 nǚ|裙 qún", "Fairy dress", 6000), item("phoenix", "凤 fèng|凰 huáng|裙 qún", "Phoenix dress", 6000), item("rabbit", "玉 yù|兔 tù|衣 yī", "Moon rabbit", 5000)] },
  { slot: "shoes", zh: "鞋 xié|子 zi", en: "Shoes", items: [
    item("none", "靴 xuē|子 zi", "Boots"), item("white", "白 bái|武 wǔ|术 shù|鞋 xié", "White wushu shoes", 1500), item("red", "红 hóng|武 wǔ|术 shù|鞋 xié", "Red wushu shoes", 1500), item("sandals", "草 cǎo|鞋 xié", "Straw sandals", 1500), item("flower", "绣 xiù|花 huā|鞋 xié", "Flower shoes", 1500),
    item("cloud", "云 yún|靴 xuē", "Cloud boots", 3000), item("rabbit", "兔 tù|子 zi|鞋 xié", "Rabbit shoes", 4000), item("tiger", "虎 hǔ|头 tóu|鞋 xié", "Tiger shoes", 4000)] },
  { slot: "tie", zh: "腰 yāo|带 dài", en: "Belt", items: [ // how it is tied; its colour is only ever earned
    item("none", "平 píng|结 jié", "Knot"), item("long", "长 cháng|腰 yāo|带 dài", "Long ends", 1000), item("bow", "蝴 hú|蝶 dié|结 jié", "Bow", 1000), item("tassel", "玉 yù|佩 pèi", "Jade tassel", 2500)] },
  { slot: "armour", zh: "盔 kuī|甲 jiǎ", en: "Armour", items: [
    item("none", "没 méi|有 yǒu", "No armour"), item("leather", "皮 pí|甲 jiǎ", "Leather armour", 3000, BRIGHT_GREEN), item("iron", "铁 tiě|甲 jiǎ", "Iron armour", 6000, ORANGE), item("gold", "金 jīn|甲 jiǎ", "Golden armour", 12000, DARK_BLUE)] },
  { slot: "weapon", zh: "武 wǔ|器 qì", en: "Weapons", items: [
    item("none", "空 kōng|手 shǒu", "No weapon"), item("fan", "扇 shàn|子 zi", "Fan", 1000), item("staff", "长 cháng|棍 gùn", "Staff", 1500, YELLOW), item("sword", "宝 bǎo|剑 jiàn", "Sword", 2000, BRIGHT_GREEN), item("nunchaku", "双 shuāng|节 jié|棍 gùn", "Nunchaku", 2500, BRIGHT_GREEN),
    item("sabre", "大 dà|刀 dāo", "Sabre", 3000, DARK_GREEN), item("spear", "长 cháng|枪 qiāng", "Spear", 4000, ORANGE), item("hammer", "铜 tóng|锤 chuí", "Hammer", 5000, LIGHT_BLUE), item("bow", "长 cháng|弓 gōng", "Bow", 5000, LIGHT_BLUE), item("guandao", "关 guān|刀 dāo", "Moon blade", 6000, DARK_BLUE), item("daggers", "飞 fēi|刀 dāo", "Flying daggers", 6000, DARK_BLUE), item("swords", "双 shuāng|剑 jiàn", "Double swords", 7000, DARK_BLUE), item("sabres", "双 shuāng|刀 dāo", "Double sabres", 8000, DARK_BLUE), item("dart", "绳 shéng|镖 biāo", "Rope dart", 9000, BROWN)] },
  { slot: "colour", zh: "颜 yán|色 sè", en: "Colours", items: [ // of his weapon: one buy does for every weapon in DYES (chars.js)
    item("none", "本 běn|色 sè", "As it is"), ...[["red", "红 hóng"], ["blue", "蓝 lán"], ["green", "绿 lǜ"], ["gold", "金 jīn"], ["purple", "紫 zǐ"], ["black", "黑 hēi"]].map(([id, zh]) => item(id, zh + "|色 sè", id[0].toUpperCase() + id.slice(1) + " weapon", 800))] },
  { slot: "cape", zh: "披 pī|风 fēng", en: "Capes", items: [
    item("none", "没 méi|有 yǒu", "No cape"), item("red", "红 hóng|披 pī|风 fēng", "Red cape", 1500), item("gold", "金 jīn|披 pī|风 fēng", "Gold cape", 1500)] },
  { slot: "headband", zh: "头 tóu|带 dài", en: "Bands", items: [
    item("red", "红 hóng|头 tóu|带 dài", "Red band"), item("white", "白 bái|头 tóu|带 dài", "White band", 600), item("gold", "金 jīn|头 tóu|带 dài", "Gold band", 600), item("purple", "紫 zǐ|头 tóu|带 dài", "Purple band", 600)] },
  { slot: "hair", zh: "头 tóu|发 fa", en: "Hair", items: [
    item("black", "黑 hēi|发 fà", "Black hair"), item("brown", "棕 zōng|发 fà", "Brown hair", 600), item("blue", "蓝 lán|发 fà", "Blue hair", 600), item("silver", "银 yín|发 fà", "Silver hair", 600),
    ...[["red", "红 hóng"], ["green", "绿 lǜ"], ["purple", "紫 zǐ"], ["pink", "粉 fěn|红 hóng"]].map(([id, zh]) => item(id, zh + "|发 fà", id[0].toUpperCase() + id.slice(1) + " hair", 2000)), item("rainbow", "彩 cǎi|虹 hóng|发 fà", "Rainbow hair", 10000)] },
];
// won with boss medals, never sold
export const TREASURES = [
  { slot: "cape", id: "dragon", zh: "龙 lóng|披 pī|风 fēng", en: "Dragon cape", medals: 3 },
  { slot: "headband", id: "phoenix", zh: "凤 fèng|凰 huáng|头 tóu|带 dài", en: "Phoenix band", medals: 6 },
  { slot: "weapon", id: "jade", zh: "玉 yù|剑 jiàn", en: "Jade sword", medals: 9 },
];
// given by a villager after enough help, never sold; `friend` is an id in quests.js
export const GIFT_AT = 5;
export const PRESENTS = [
  { slot: "headband", id: "tiger", zh: "虎 hǔ|头 tóu|帽 mào", en: "Tiger hat", friend: "home" },
  { slot: "outfit", id: "panda", zh: "熊 xióng|猫 māo|衣 yī", en: "Panda robe", friend: "bamboo" },
  { slot: "weapon", id: "rod", zh: "鱼 yú|竿 gān", en: "Fishing rod", friend: "sea" },
  { slot: "cape", id: "feather", zh: "羽 yǔ|毛 máo|披 pī|风 fēng", en: "Feather cape", friend: "cloud" },
  { slot: "cape", id: "shell", zh: "龟 guī|壳 ké", en: "Tortoise shell", friend: "school" },
  { slot: "headband", id: "monkey", zh: "猴 hóu|王 wáng|冠 guān", en: "Monkey crown", friend: "forest" },
  { slot: "weapon", id: "umbrella", zh: "花 huā|伞 sǎn", en: "Flower umbrella", friend: "garden" },
  { slot: "outfit", id: "star", zh: "星 xīng|星 xing|衣 yī", en: "Star robe", friend: "star" },
  { slot: "weapon", id: "brush", zh: "大 dà|毛 máo|笔 bǐ", en: "Giant brush", friend: "town" },
  { slot: "headband", id: "elephant", zh: "大 dà|象 xiàng|帽 mào", en: "Elephant hat", friend: "bridge" },
  { slot: "outfit", id: "frog", zh: "青 qīng|蛙 wā|衣 yī", en: "Frog robe", friend: "pond" },
  { slot: "cape", id: "peacock", zh: "孔 kǒng|雀 què|披 pī|风 fēng", en: "Peacock cape", friend: "rainbow" },
  { slot: "weapon", id: "candy", zh: "糖 táng|葫 hú|芦 lu", en: "Giant candy stick", friend: "market" },
  { slot: "outfit", id: "carrot", zh: "红 hóng|萝 luó|卜 bo|衣 yī", en: "Carrot robe", friend: "island" },
  { slot: "cape", id: "bee", zh: "蜜 mì|蜂 fēng|翅 chì|膀 bǎng", en: "Bee wings", friend: "street" },
  { slot: "headband", id: "lion", zh: "狮 shī|子 zi|帽 mào", en: "Lion hat", friend: "gold" },
];
// from Chinese New Year, never sold; `won` is a part of it in newyear.js
export const FESTIVE = [
  { slot: "outfit", id: "newyear", zh: "新 xīn|年 nián|衣 yī", en: "New Year clothes", won: "jobs" },
  { slot: "headband", id: "goat", zh: "羊 yáng|帽 mào", en: "Goat hat", won: "nian" },
];
export const helpedCount = (progress, friend) => Object.values(progress.helped || {}).filter((id) => id === friend).length;
export const medalCount = (progress) => Object.keys(progress.bossHistory || {}).length;
const find = (slot, id) => [...SHOP.filter((s) => s.slot === slot).flatMap((s) => s.items), ...[...TREASURES, ...PRESENTS, ...FESTIVE].filter((t) => t.slot === slot)].find((i) => i.id === id);
export function owns(progress, slot, id) {
  if (progress.admin) return true;
  const { cost, medals, friend, won } = find(slot, id);
  if (won) return wonAtNewYear(progress)[won];
  if (friend) return helpedCount(progress, friend) >= GIFT_AT;
  return medals ? medalCount(progress) >= medals : cost === 0 || (progress.unlocked[slot] || []).includes(id);
}
export const wear = (progress, slot, id) => (owns(progress, slot, id) ? { ...progress, equipped: { ...progress.equipped, [slot]: id } } : progress);
export function buy(progress, slot, id) {
  const { cost, belt } = find(slot, id), chi = progress.totalStars || 0;
  if (!cost || owns(progress, slot, id) || chi < cost || beltOf(progress).idx < belt) return progress;
  return wear({ ...progress, totalStars: chi - cost, unlocked: { ...progress.unlocked, [slot]: [...(progress.unlocked[slot] || []), id] } }, slot, id);
}
// items a new belt opens up
export const openedBy = (from, to) => SHOP.flatMap((s) => s.items.filter((i) => i.belt > from && i.belt <= to).map((i) => ({ ...i, slot: s.slot })));

// --- Jin: class and adventures share a daily limit, boss rewards are on top
export const DAILY_CHI = 2000, FIGHT_JIN = 40; // FIGHT_JIN: a demon with three hearts
export const chiLeft = (progress, today) => DAILY_CHI - (progress.chiDay?.date === today ? progress.chiDay.earned : 0);
export function payChi(progress, today, amount) {
  const left = chiLeft(progress, today), paid = Math.max(0, Math.min(amount, left));
  return { paid, progress: { ...progress, totalStars: (progress.totalStars || 0) + paid, chiDay: { date: today, earned: DAILY_CHI - left + paid } } };
}

// --- the red packet of the day, on top of the daily limit. progress.gift = { day, n: how many he has opened }.
// A missed day loses nothing: the next one waits.
export const GIFTS = [50, 60, 70, 80, 90, 100, 200];
export const giftOn = (progress, today) => (progress.gift?.day === today ? null : (progress.gift?.n || 0) % GIFTS.length);
export function openGift(progress, today) {
  const at = giftOn(progress, today);
  return at === null ? progress : { ...progress, totalStars: (progress.totalStars || 0) + GIFTS[at], gift: { day: today, n: (progress.gift?.n || 0) + 1 } };
}

// --- reviews
export const PAUSE_ABOVE = 16; // no new characters while more reviews than this are waiting
export const isEnabled = (word, units) => !units?.length || units.includes(word.unit);
export const dueWords = (progress, today) => WORDS
  .filter((w) => isEnabled(w, progress.enabledUnits) && progress.words?.[w.id]?.dueDate <= today)
  .sort((a, b) => (progress.words[a.id].dueDate < progress.words[b.id].dueDate ? -1 : 1));

const INTERVALS = [0, 1, 2, 4, 7, 14]; // days until the next review, by level
export const DOTS = MASTERED - 1; // right answers to master a character; meeting it gives level 1
export const dotsOf = (word) => Math.min(DOTS, Math.max(0, (word?.level || 0) - 1));
const setLevel = (progress, id, level, days, today) => ({ ...progress, words: { ...progress.words, [id]: { level, dueDate: addDays(today, days) } } });
export const meetWord = (progress, id, today) => (progress.words?.[id] ? progress : setLevel(progress, id, 1, INTERVALS[1], today));
// Mastering a character pays once, on top of the daily limit. progress.gold = word id -> 1 paid, 0 mastered before this came
export const GOLD_JIN = 20;
// Every right answer fills a dot, on any day. Once mastered, only a due review moves the next one further away.
const isDue = (word, today) => word?.dueDate <= today;
function rightAnswer(progress, id, today) {
  const word = progress.words?.[id], next = logAnswers(progress, [[id, true]]);
  if (!word || (word.level >= MASTERED && !isDue(word, today))) return next;
  const level = Math.min(Math.max(word.level, 1) + 1, INTERVALS.length - 1);
  const got = setLevel(next, id, level, INTERVALS[level], today);
  if (level < MASTERED || word.level >= MASTERED || progress.gold?.[id] !== undefined) return got;
  return { ...got, gold: { ...got.gold, [id]: 1 }, totalStars: (got.totalStars || 0) + GOLD_JIN };
}
// A due review in class: a miss takes a dot away, unless another device has asked it since this class began.
export function reviewWord(progress, id, right, today) {
  if (right) return rightAnswer(progress, id, today);
  const next = logAnswers(progress, [[id, false]]), word = progress.words?.[id];
  if (!isDue(word, today)) return next;
  const missed = setLevel(next, id, Math.max(word.level - 1, 0), 1, today);
  return word.level >= MASTERED && progress.gold?.[id] === undefined ? { ...missed, gold: { ...missed.gold, [id]: 0 } } : missed;
}
// Fights, quests and the pop quiz: a miss takes no dot away, and one that was due is asked again tomorrow.
export function fightWord(progress, id, right, today) {
  if (right) return rightAnswer(progress, id, today);
  const next = logAnswers(progress, [[id, false]]), word = progress.words?.[id];
  return isDue(word, today) ? setLevel(next, id, word.level, 1, today) : next;
}

// A gate of the P1 check-up: a miss takes no dot away, but the character is asked in class tomorrow, however far off it was.
export function gateWord(progress, id, right, today) {
  const next = fightWord(progress, id, right, today), word = next.words?.[id];
  return !right && word?.dueDate > addDays(today, 1) ? setLevel(next, id, word.level, 1, today) : next;
}

// The pop quiz before new characters: any he has learned, P1 or P2, except this class's reviews.
// Three are tricky ones, if he has them.
export const QUIZ = 5, QUIZ_TRICKY = 3;
export function quizWords(progress, review, n = QUIZ) {
  const pool = shuffle(WORDS.filter((w) => progress.words?.[w.id] && isEnabled(w, progress.enabledUnits) && !review.includes(w)));
  const missed = new Set(trickyWords(progress).map((t) => t.word)), first = pool.filter((w) => missed.has(w)).slice(0, QUIZ_TRICKY);
  return shuffle([...first, ...pool.filter((w) => !first.includes(w))].slice(0, n));
}

// characters not met yet, from the level the parent chose first
export const newWords = (progress) => WORDS
  .filter((w) => isEnabled(w, progress.enabledUnits) && !progress.words?.[w.id])
  .sort((a, b) => (progress.newFrom === "P2" ? isP2(b) - isP2(a) : 0));

// --- writing. progress.written holds the day he last wrote each character from memory
export const WRITE_CHI = 10;
export const markWritten = (progress, today, ids) => ({ ...progress, written: { ...progress.written, ...Object.fromEntries(ids.map((id) => [id, today])) } });
// Two to write in class: characters he has met (`fresh` = met in this class), never written first, then longest ago.
export function toWrite(progress, fresh = []) {
  const last = (w) => progress.written?.[w.id] || "";
  return (progress.newFrom === "P2" ? [...WRITE.P2, ...WRITE.P1] : [...WRITE.P1, ...WRITE.P2])
    .filter((w) => fresh.includes(w) || (progress.words?.[w.id] && isEnabled(w, progress.enabledUnits)))
    .sort((a, b) => (last(a) < last(b) ? -1 : last(a) > last(b) ? 1 : 0))
    .slice(0, 2);
}

// The last 8 answers per character, e.g. "1011" (1 = right).
export function logAnswers(progress, list) {
  const answers = { ...progress.answers };
  for (const [id, right] of list) answers[id] = ((answers[id] || "") + (right ? 1 : 0)).slice(-8);
  return { ...progress, answers };
}
export const trickyWords = (progress) => WORDS
  .map((word) => { const a = progress.answers?.[word.id] || ""; return { word, asked: a.length, missed: a.split("0").length - 1 }; })
  .filter((t) => t.missed >= 2)
  .sort((a, b) => b.missed / b.asked - a.missed / a.asked || b.missed - a.missed);

// --- saved progress
export const defaultProgress = () => ({
  words: {},
  streak: 0,
  lastActiveDate: null,
  totalStars: 0,
  bossHistory: {},
  helped: {}, // day -> villager helped
  chests: {}, // Monday of the week -> treasure chest opened
  history: [],
  answers: {},
  unlocked: {},
  equipped: { outfit: "blue", headband: "red", hair: "black", weapon: "none", colour: "none", cape: "none", armour: "none", shoes: "none", tie: "none" },
  enabledUnits: null, // null = all lessons in play; otherwise an array of enabled unit names
  newFrom: "P1", // where new characters come from first: "P1" or "P2"
  belt: 0, // null = playing since before the ten belts, so 师父 introduces them
  gear: 2, // shop version, so the upgrade below runs once
});
// The one player who checks the game: progress.admin opens every place and owns everything, without writing any of it down.
// Turned off, he keeps on only what he really has.
export function setAdmin(progress, on) {
  const next = { ...progress, admin: on };
  return on ? next : { ...next, equipped: onlyHis(next, progress.equipped) };
}
function onlyHis(progress, equipped) {
  const base = defaultProgress().equipped;
  return Object.fromEntries(Object.entries({ ...base, ...equipped }).map(([slot, id]) => [slot, owns(progress, slot, id) ? id : base[slot]]));
}
// --- three hangers in the wardrobe: progress.looks = 0, 1 or 2 -> { hero, equipped }
export const HANGERS = [0, 1, 2];
export const keepLook = (progress, at) => ({ ...progress, looks: { ...progress.looks, [at]: { hero: { ...PLAIN, ...progress.hero }, equipped: progress.equipped } } });
export const wearLook = (progress, at) => ({ ...progress, hero: progress.looks[at].hero, equipped: onlyHis(progress, progress.looks[at].equipped) });
export function loadSave(saved) {
  const base = defaultProgress();
  const p = { ...base, ...saved, unlocked: { ...saved.unlocked }, equipped: { ...base.equipped, ...saved.equipped } };
  if (saved.gear) return p;
  p.belt = Object.keys(p.words).length ? null : 0;
  // Red was the old free robe and blue cost 30; blue is the free one now. Red stays his.
  if (p.unlocked.outfit?.includes("blue")) p.totalStars += 30;
  if (p.equipped.outfit === "red") p.equipped.outfit = "blue";
  return p;
}
