// Map areas by lesson. Place names use characters from the MOE P1/P2 lists.
export const CHAPTERS = [
  { zh: "一 yī|上 shàng", en: "Book 1A", areas: [
    { id: "home", type: "home", zh: "家 jiā|园 yuán", en: "Home", from: 1, to: 2 },
    { id: "bamboo", type: "bamboo", zh: "竹 zhú|林 lín", en: "Bamboo Forest", from: 3, to: 5 },
    { id: "sea", type: "flower", zh: "花 huā|海 hǎi", en: "Flower Sea", from: 6, to: 8 },
    { id: "cloud", type: "cloud", zh: "云 yún|山 shān", en: "Cloud Mountain", from: 9, to: 10 },
  ] },
  { zh: "一 yī|下 xià", en: "Book 1B", areas: [
    { id: "school", type: "home", zh: "学 xué|校 xiào", en: "School", from: 11, to: 12 },
    { id: "forest", type: "bamboo", zh: "森 sēn|林 lín", en: "Deep Forest", from: 13, to: 14 },
    { id: "garden", type: "flower", zh: "花 huā|园 yuán", en: "Flower Garden", from: 15, to: 17 },
    { id: "star", type: "cloud", zh: "星 xīng|山 shān", en: "Star Mountain", from: 18, to: 19 },
  ] },
];

const lesson = (w) => Number(w.unit.replace(/\D/g, ""));
export const wordsIn = (words, area) => words.filter((w) => lesson(w) >= area.from && lesson(w) <= area.to);

// An area opens once class has taught one of its characters; the first is always open.
export function areaState(words, progress, area) {
  const all = wordsIn(words, area), learned = all.filter((w) => progress.words?.[w.id]).length;
  return { open: area.id === "home" || learned > 0, done: learned === all.length };
}
