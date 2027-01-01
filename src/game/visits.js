// Visits: to a friend's own home (looking round, hide and seek, a snack), and to the house of another player in the family.
// progress.visited = last day a visit to a friend was paid; progress.called = last day he thanked a friend who came to him.
// Presents between players: nobody ever writes in another player's save. The visitor keeps progress.left = player id -> { day, gift, note };
// the one visited reads it there and keeps progress.greeted = player id -> day of the last present seen.
import { HOMES } from "../art/homes.js";
import { shuffle } from "./quiz.js";
import { VILLAGERS } from "./quests.js";
import { helpedCount } from "./rules.js";
import { hash } from "./village.js";

export const HOME_JIN = 30, FINDS = 3; // the Jin is on top of the daily limit
export const SNACKS = { home: ["bun", "包 bāo|子 zi", "a steamed bun"], bamboo: ["melon", "西 xī|瓜 guā", "watermelon"], sea: ["fish", "鱼 yú", "fish"], cloud: ["rice", "米 mǐ|饭 fàn", "rice"],
  school: ["greens", "青 qīng|菜 cài", "green vegetables"], forest: ["fruit", "果 guǒ|子 zi", "fruit"], garden: ["cake", "蛋 dàn|糕 gāo", "cake"], star: ["milk", "牛 niú|奶 nǎi", "milk"],
  town: ["bread", "面 miàn|包 bāo", "bread"], bridge: ["peanut", "花 huā|生 shēng", "peanuts"], pond: ["biscuit", "饼 bǐng|干 gān", "biscuits"], rainbow: ["sweet", "糖 táng|果 guǒ", "sweets"] };
const EAT = "吃 chī", DRINK = "喝 hē", verb = (id) => (SNACKS[id][0] === "milk" ? DRINK : EAT);
export const GIFTS = [{ id: "cake", zh: "蛋 dàn|糕 gāo", en: "Cake" }, { id: "sweet", zh: "糖 táng", en: "Sweets" }, { id: "flower", zh: "红 hóng|花 huā", en: "Red flower" }];
// Their place in this list is saved, so only add at the end.
export const NOTES = [["你 nǐ|的 de|家 jiā|真 zhēn|好 hǎo|看 kàn|！", "Your home looks so nice!"], ["我 wǒ|喜 xǐ|欢 huan|你 nǐ|的 de|房 fáng|间 jiān|！", "I like your room!"], ["你 nǐ|的 de|小 xiǎo|动 dòng|物 wù|真 zhēn|可 kě|爱 ài|！", "Your pet is so cute!"],
  ["我 wǒ|们 men|一 yì|起 qǐ|玩 wán|吧 ba|！", "Let's play together!"], ["我 wǒ|下 xià|次 cì|再 zài|来 lái|！", "I'll come again!"], ["我 wǒ|爱 ài|你 nǐ|！", "I love you!"]];
const PET_NOTE = 2;
export const SAY = {
  welcome: ["欢 huān|迎 yíng|！|请 qǐng|进 jìn|！", "Welcome! Come in!"], found: ["你 nǐ|找 zhǎo|到 dào|我 wǒ|了 le|！", "You found me!"], not: ["我 wǒ|不 bú|在 zài|这 zhè|里 lǐ|。", "Not here. Read the clue again!"],
  again: ["下 xià|次 cì|再 zài|来 lái|！", "Come again!"], thanks: ["谢 xiè|谢 xie|你 nǐ|！", "Thank you!"],
};
export const yum = (id) => [`真 zhēn|好 hǎo|${verb(id)}|！`, "Yummy!"];
export const offer = (id) => [`请 qǐng|${verb(id)}|${SNACKS[id][1]}|！`, `Please have ${SNACKS[id][2]}!`];

// ---- a friend's home: open once he has helped them for a day
export const hasHome = (id) => id in HOMES;
export const canVisit = (progress, id) => hasHome(id) && (!!progress.admin || helpedCount(progress, id) > 0);
export const hidings = (id) => shuffle(HOMES[id].things).slice(0, FINDS);
export const payHome = (progress, today) => (progress.visited === today ? { paid: 0, progress } : { paid: HOME_JIN, progress: { ...progress, visited: today, totalStars: (progress.totalStars || 0) + HOME_JIN } });

// About one day in three, a friend he has helped is waiting in his living room: { friend, gift, note }, or null
export function callerOn(progress, today) {
  const friends = VILLAGERS.filter((v) => helpedCount(progress, v.id) > 0);
  if (!friends.length || progress.called === today || hash("call" + today) % 3) return null;
  const notes = NOTES.map((_, i) => i).filter((i) => i < 5 && (i !== PET_NOTE || progress.pet)), pick = (all, seed) => all[hash(seed + today) % all.length];
  return { friend: pick(friends, "who"), gift: pick(GIFTS, "gift").id, note: pick(notes, "note") };
}

// ---- the family
export const leftToday = (progress, to, today) => progress.left?.[to]?.day === today;
// One present a day for each person.
export const leave = (progress, to, today, gift, note) => (leftToday(progress, to, today) ? progress : { ...progress, left: { ...progress.left, [to]: { day: today, gift, note } } });
// The first present he has not seen yet. others: [{ id, name, progress }]
export function presentFor(progress, me, others) {
  for (const p of others) {
    const it = p.progress?.left?.[me];
    if (it && it.day > (progress.greeted?.[p.id] || "") && NOTES[it.note] && GIFTS.some((g) => g.id === it.gift)) return { ...it, from: p };
  }
  return null;
}
export const greet = (progress, from, day) => ({ ...progress, greeted: { ...progress.greeted, [from]: day } });
