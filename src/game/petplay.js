// What he and his pet do together. No Jin and no dots, on purpose: it is play, and never sad about a missed day.
import { daysBetween } from "../dates.js";
import { WORDS } from "../words.js";

export const MEALS = 3; // a day. progress.fed = { day, n }
const FOODS = [
  { id: "fish", zh: "吃 chī|鱼 yú", en: "eat fish" }, { id: "egg", zh: "吃 chī|鸡 jī|蛋 dàn", en: "eat an egg" }, { id: "milk", zh: "喝 hē|牛 niú|奶 nǎi", en: "drink milk" }, { id: "melon", zh: "吃 chī|西 xī|瓜 guā", en: "eat watermelon" },
  { id: "rice", zh: "吃 chī|米 mǐ|饭 fàn", en: "eat rice" }, { id: "meat", zh: "吃 chī|肉 ròu", en: "eat meat" }, { id: "greens", zh: "吃 chī|青 qīng|菜 cài", en: "eat vegetables" }, { id: "biscuit", zh: "吃 chī|饼 bǐng|干 gān", en: "eat biscuits" },
];
export const mealsOn = (progress, today) => (progress.fed?.day === today ? progress.fed.n : 0);
export const feed = (progress, today) => ({ ...progress, fed: { day: today, n: mealsOn(progress, today) + 1 } });
// What it wants next, the same on the map and in its room, with two others to choose from. A rabbit eats no fish or meat.
export function mealOf(pet, today, n) {
  const foods = FOODS.filter((f) => pet.id !== "rabbit" || !["fish", "meat"].includes(f.id)), at = Math.abs(daysBetween("2026-01-01", today)) * MEALS + n;
  const food = (k) => foods[(at + k) % foods.length], three = [food(0), food(2), food(3)];
  return { want: food(0), from: three.map((_, i) => three[(i + at) % 3]) };
}

// Tricks it knows once he has met the character. look: a class in game.css; says: what it calls out
const TRICKS = [["坐", "sit", "sits"], ["笑", "laugh", "laughs"], ["跑", "run", "runs"], ["飞", "fly", "flies"], ["唱", "sing", "sings"], ["叫", "call", "calls"], ["跳", "jump", "jumps"], ["睡", "sleep", "sleeps"], ["爬", "climb", "climbs"]];
const FLIERS = ["bird", "dragon"];
export const tricksOf = (progress) => TRICKS.filter(([, en]) => en !== "fly" || FLIERS.includes(progress.pet?.id)).map(([hanzi, en, look]) => { const word = WORDS.find((w) => w.hanzi === hanzi); return { word, en, look, known: !!progress.words[word.id] }; });
export const CALLS = { dragon: ["吼 hǒu|！", "Roar!"], tiger: ["吼 hǒu|！", "Roar!"], rabbit: ["吱 zhī|吱 zhī|！", "Squeak!"], dog: ["汪 wāng|汪 wāng|！", "Woof!"], cat: ["喵 miāo|喵 miāo|！", "Meow!"], bird: ["叽 jī|叽 jī|！", "Cheep!"] };

// What it calls to him in a fight. It never helps with the answer.
const CHEERS = {
  start: [["加 jiā|油 yóu|！", "You can do it!"]],
  right: [["真 zhēn|棒 bàng|！", "Great!"], ["太 tài|好 hǎo|了 le|！", "Very good!"], ["打 dǎ|中 zhòng|了 le|！", "You got it!"], ["好 hǎo|厉 lì|害 hai|！", "So strong!"]],
  wrong: [["没 méi|关 guān|系 xi|！", "It's okay!"], ["再 zài|来 lái|！", "Try again!"], ["加 jiā|油 yóu|！", "You can do it!"]],
};
export const cheerFor = (right, n) => { const list = CHEERS[right === null ? "start" : right ? "right" : "wrong"]; return list[n % list.length]; };
