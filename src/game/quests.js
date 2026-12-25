// Villagers who ask for help, one a day. progress.helped maps a day to the villager helped then, so two devices can never count a day twice.
import { daysBetween } from "../dates.js";
import { WORDS } from "../words.js";
import { CHAPTERS, areaState } from "./areas.js";

export const QUEST_CHI = 30, FINDS = 3;
// ids are in saved progress and match the area each lives in
export const VILLAGERS = [
  { id: "home", zh: "奶 nǎi|奶 nai", en: "Grandma" },
  { id: "bamboo", zh: "熊 xióng|猫 māo", en: "Panda" },
  { id: "sea", zh: "爷 yé|爷 ye", en: "Grandpa" },
  { id: "cloud", zh: "白 bái|鸟 niǎo", en: "Crane" },
];
export const KINDS = {
  find: { zh: "我 wǒ|的 de|字 zì|不 bú|见 jiàn|了 le|！", en: "The wind blew my words away! Can you find 3 of them?" },
  bring: { zh: "请 qǐng|给 gěi|我 wǒ|三 sān|个 gè|字 zì|！", en: "Listen, and bring me the 3 characters I ask for!" },
  chase: { zh: "妖 yāo|怪 guài|来 lái|了 le|！", en: "Monsters are here! Can you chase all 3 away?" },
};
export const areaOf = (id) => CHAPTERS[0].areas.find((a) => a.id === id);

// Who asks today and for what, or nothing once he has helped or before he knows a few characters.
export function questOn(today, progress) {
  if (progress.helped?.[today] || Object.keys(progress.words || {}).length < 3) return null;
  const open = VILLAGERS.filter((v) => areaState(WORDS, progress, areaOf(v.id)).open);
  const n = daysBetween("2026-01-01", today);
  // the extra step every third day keeps a villager from always asking for the same thing
  return { villager: open[n % open.length], kind: Object.keys(KINDS)[(n + Math.floor(n / 3)) % 3] };
}
