// Villagers who ask for help, one a day. progress.helped maps a day to the villager helped then, so two devices can never count a day twice.
import { daysBetween } from "../dates.js";
import { WORDS } from "../words.js";
import { CHAPTERS, areaState } from "./areas.js";
import { GIFT_AT, helpedCount } from "./rules.js";

export const FINDS = 3;
export const questPay = (kind) => (kind === "order" ? 45 : 30); // more to read
// ids are in saved progress and match the area each lives in
export const VILLAGERS = [
  { id: "home", zh: "奶 nǎi|奶 nai", en: "Grandma" },
  { id: "bamboo", zh: "熊 xióng|猫 māo", en: "Panda" },
  { id: "sea", zh: "爷 yé|爷 ye", en: "Grandpa" },
  { id: "cloud", zh: "白 bái|鸟 niǎo", en: "Crane" },
  { id: "school", zh: "石 shí|龟 guī", en: "Stone Tortoise" },
  { id: "forest", zh: "小 xiǎo|猴 hóu", en: "Little Monkey" },
  { id: "garden", zh: "姐 jiě|姐 jie", en: "Big Sister" },
  { id: "star", zh: "星 xīng|鹿 lù", en: "Star Deer" },
  { id: "town", zh: "叔 shū|叔 shu", en: "Uncle Postman" },
  { id: "bridge", zh: "大 dà|象 xiàng", en: "Elephant" },
  { id: "pond", zh: "青 qīng|蛙 wā", en: "Frog" },
  { id: "rainbow", zh: "孔 kǒng|雀 què", en: "Peacock" },
  { id: "market", zh: "阿 ā|姨 yí", en: "Auntie" },
  { id: "island", zh: "老 lǎo|鼠 shǔ", en: "Mouse" },
  { id: "street", zh: "蜜 mì|蜂 fēng", en: "Bee" },
  { id: "gold", zh: "狮 shī|子 zi", en: "Lion" },
];
export const KINDS = {
  find: { zh: "我 wǒ|的 de|字 zì|不 bú|见 jiàn|了 le|！", en: "The wind blew my words away! Can you find 3 of them?" },
  bring: { zh: "请 qǐng|给 gěi|我 wǒ|三 sān|个 gè|字 zì|！", en: "Listen, and bring me the 3 characters I ask for!" },
  chase: { zh: "妖 yāo|怪 guài|来 lái|了 le|！", en: "Demons are here! Can you chase all 3 away?" },
  order: { zh: "风 fēng|来 lái|了 le|，|我 wǒ|的 de|话 huà|乱 luàn|了 le|！", en: "The wind mixed up my words! Can you put 3 sentences in order?" },
};
export const areaOf = (id) => CHAPTERS.flatMap((c) => c.areas).find((a) => a.id === id);
export const bookOf = (id) => CHAPTERS.findIndex((c) => c.areas.some((a) => a.id === id));

// Who he may help today: nobody once he has helped or before he knows a few characters. Whoever has given a present rests until the others have too.
export function askersOn(today, progress) {
  if (progress.helped?.[today] || Object.keys(progress.words || {}).length < 3) return [];
  const open = VILLAGERS.filter((v) => areaState(WORDS, progress, areaOf(v.id)).open), owing = open.filter((v) => helpedCount(progress, v.id) < GIFT_AT);
  return owing.length ? owing : open;
}
// The quest of the day: the friend he chose, or else the earliest who still owes a present; once all have given one they take turns.
export function questOn(today, progress, chosen) {
  const asking = askersOn(today, progress);
  if (!asking.length) return null;
  const n = daysBetween("2026-01-01", today), owing = helpedCount(progress, asking[0].id) < GIFT_AT, kinds = Object.keys(KINDS);
  const villager = asking.find((v) => v.id === chosen) || asking[owing ? 0 : n % asking.length];
  // the same kind whoever he chooses, so nobody pays more
  return { villager, kind: kinds[(owing ? n : n + Math.floor(n / asking.length)) % kinds.length] };
}
