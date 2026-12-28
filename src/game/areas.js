import { isP2 } from "../words.js";

// Map areas by lesson. Place names use characters from the MOE P1/P2 lists.
export const CHAPTERS = [
  { zh: "一 yī|上 shàng", en: "Book 1A", areas: [
    { id: "home", type: "home", zh: "家 jiā|园 yuán", en: "Home", from: 1, to: 2 },
    { id: "bamboo", type: "bamboo", zh: "竹 zhú|林 lín", en: "Bamboo Forest", from: 3, to: 5 },
    { id: "sea", type: "flower", zh: "花 huā|海 hǎi", en: "Flower Sea", from: 6, to: 8 },
    { id: "cloud", type: "cloud", zh: "云 yún|山 shān", en: "Cloud Mountain", from: 9, to: 10 },
  ] },
  { zh: "一 yī|下 xià", en: "Book 1B", areas: [
    { id: "school", type: "home", zh: "石 shí|屋 wū", en: "Stone House", from: 11, to: 12 },
    { id: "forest", type: "bamboo", zh: "森 sēn|林 lín", en: "Deep Forest", from: 13, to: 14 },
    { id: "garden", type: "flower", zh: "花 huā|园 yuán", en: "Flower Garden", from: 15, to: 17 },
    { id: "star", type: "cloud", zh: "星 xīng|山 shān", en: "Star Mountain", from: 18, to: 19 },
  ] },
  { zh: "二 èr|上 shàng", en: "Book 2A", areas: [
    { id: "town", p2: true, type: "home", zh: "新 xīn|城 chéng", en: "New Town", from: 1, to: 3 },
    { id: "bridge", p2: true, type: "bamboo", zh: "竹 zhú|桥 qiáo", en: "Bamboo Bridge", from: 4, to: 5 },
    { id: "pond", p2: true, type: "flower", zh: "花 huā|池 chí", en: "Flower Pond", from: 6, to: 8 },
    { id: "rainbow", p2: true, type: "cloud", zh: "彩 cǎi|山 shān", en: "Rainbow Mountain", from: 9, to: 10 },
  ] },
  { zh: "二 èr|下 xià", en: "Book 2B", areas: [
    { id: "market", p2: true, type: "home", zh: "夜 yè|市 shì", en: "Night Market", from: 11, to: 13 },
    { id: "island", p2: true, type: "bamboo", zh: "竹 zhú|岛 dǎo", en: "Bamboo Island", from: 14, to: 15 },
    { id: "street", p2: true, type: "flower", zh: "花 huā|街 jiē", en: "Flower Street", from: 16, to: 17 },
    { id: "gold", p2: true, type: "cloud", zh: "金 jīn|山 shān", en: "Gold Mountain", from: 18, to: 19 },
  ] },
];

const lesson = (w) => Number(w.unit.split(" ").at(-1));
export const wordsIn = (words, area) => words.filter((w) => isP2(w) === !!area.p2 && lesson(w) >= area.from && lesson(w) <= area.to);

// An area opens once class has taught one of its characters; the first is always open, and all are for the admin player.
export function areaState(words, progress, area) {
  const all = wordsIn(words, area), learned = all.filter((w) => progress.words?.[w.id]).length;
  return { open: area.id === "home" || learned > 0 || !!progress.admin, learned, total: all.length };
}
