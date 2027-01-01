// How to play (怎么玩): the guide behind the ? on the map. Amounts come from the rules, so they can't go out of date here.
import { ALOUD_JIN, aloudReady } from "./aloud.js";
import { BOOK_JIN, newBook } from "./books.js";
import { WIN_CHI } from "./boss.js";
import { GATE_JIN, gateOpen, gateToday } from "./gates.js";
import { GOALS, GOALS_JIN, allDone, goalsOn, listOf } from "./goals.js";
import { CHEST_CHI } from "./hunt.js";
import { CATCH_JIN, naughty } from "./naughty.js";
import { TIDY_JIN } from "./petroom.js";
import { mealsOn } from "./petplay.js";
import { VILLAGERS, questPay } from "./quests.js";
import { DOTS, FIGHT_JIN, GIFTS, GIFT_AT, GOLD_JIN } from "./rules.js";
import { TOLD_JIN, tellOn } from "./telling.js";
import { HOME_JIN, canVisit } from "./visits.js";
import { ERRANDS, ERRAND_JIN, doneOn } from "./village.js";
import { PIN_JIN, ready } from "./workshop.js";

// steps: [picture, Chinese, English]; rows: the same, and where Go leads
export const GUIDE = [
  { id: "now", zh: "现 xiàn|在 zài|做 zuò|什 shén|么 me", tab: "What can I do now?", en: "What can I do now? Tap Go!" },
  { id: "jin", zh: "金 jīn|从 cóng|哪 nǎ|里 lǐ|来 lái", tab: "How to earn Jin", en: "Where does Jin come from? Tap one to go there." },
  { id: "move", zh: "怎 zěn|么 me|玩 wán", tab: "Move and fight", en: "How to move and fight",
    steps: [["walk", "点 diǎn|地 dì|上 shang", "Tap the ground to walk"], ["jump", "点 diǎn|高 gāo|一 yì|点 diǎn", "Tap up high to jump"], ["demon", "打 dǎ|妖 yāo|怪 guài", "Walk up to a demon, then tap Attack"]],
    rows: [["hero", "看 kàn|好 hǎo|再 zài|答 dá", "Look at the character, then choose. Every right answer hits the demon!"], ["bounce", "跳 tiào|上 shàng|去 qù|，|飞 fēi|高 gāo|高 gāo", "Jump on a red mushroom to fly up high. The wind carries you over the water."], ["keys", "用 yòng|电 diàn|脑 nǎo|玩 wán", "On a computer: arrows move and jump. Space attacks when a demon is near, or else jumps. 1 to 3 answer. Esc goes back to the map."]] },
  { id: "dots", zh: "学 xué|会 huì|了 le|吗 ma", tab: "Dots and belts", en: "How to master a character",
    steps: [["learn", "学 xué|一 yì|学 xué", "Learn it at School"], ["dots", "答 dá|对 duì|三 sān|次 cì", `Get it right ${DOTS} times, in class or in a fight`], ["gold", "学 xué|会 huì|了 le", `It turns gold, and you get ${GOLD_JIN} Jin!`]],
    rows: [["belt", "学 xué|会 huì|更 gèng|多 duō|字 zì", "Master more characters to get a new belt.", "belts"], ["teacher", "没 méi|答 dá|对 duì|？|再 zài|来 lái", "A wrong answer in a School review takes one dot away. You can win it back."]] },
  { id: "hearts", zh: "红 hóng|心 xīn", tab: "Hearts and rest", en: "Hearts and rest",
    steps: [["two", "没 méi|答 dá|对 duì", "A wrong answer in a fight or a fall costs one heart"], ["house", "回 huí|家 jiā|睡 shuì|觉 jiào", "No hearts? Go home and rest"], ["three", "红 hóng|心 xīn|满 mǎn|了 le", "Now they are full again!"]],
    rows: [["armour", "看 kàn|见 jiàn|金 jīn|色 sè|，|点 diǎn|一 yí|下 xià", "Block! After a wrong answer, tap when the ring turns gold and keep your heart. Once for each demon."], ["teacher", "上 shàng|学 xué|不 bú|用 yòng|红 hóng|心 xīn", "School never costs hearts. Every new day fills them too."], ["armour", "想 xiǎng|多 duō|一 yí|个 gè|红 hóng|心 xīn|？", "Armour from the shop gives you one more heart.", "shop"]] },
  { id: "city", zh: "黑 hēi|城 chéng", tab: "The Dark City", en: "The Dark City",
    steps: [["king", "妖 yāo|怪 guài|来 lái|了 le", "A demon comes every two weeks, from Friday to Sunday"], ["lantern", "上 shàng|学 xué|，|点 diǎn|灯 dēng", "Each day at School lights a lantern. Five give you one more heart there"], ["medal", "打 dǎ|妖 yāo|怪 guài", `Beat the demon: a medal and ${WIN_CHI} Jin`]],
    rows: [["hero", "没 méi|打 dǎ|完 wán|？|再 zài|来 lái", "Try again before it leaves. It stays as tired as you left it."]] },
  { id: "more", zh: "宝 bǎo|箱 xiāng|和 hé|朋 péng|友 you", tab: "Chests and friends", en: "Chests, friends and your pet",
    steps: [["chest", "找 zhǎo|宝 bǎo|箱 xiāng", "A chest hides every week. The clue says where"], ["village", "帮 bāng|朋 péng|友 you", `Choose who to help in Stickers, one a day. ${GIFT_AT} days gives a present`], ["pet", "小 xiǎo|动 dòng|物 wù", "Feed your pet three times a day. Buy things for it at the village market"]],
    rows: [["seal", "十 shí|二 èr|个 gè|宝 bǎo|箱 xiāng", "Every chest gives you a seal. Find all twelve for a big prize!"], ["shop", "买 mǎi|东 dōng|西 xi", "Clothes, shoes and weapons are in the shop. Tap a weapon to see its move. Furniture is in your house.", "shop"], ["hero", "我 wǒ|的 de|新 xīn|样 yàng|子 zi", "In your house, My look changes your face and hair for free. The wardrobe has three hangers to save whole looks."]] },
];

// All the ways to earn Jin. done: finished for today (or this week); go: where a tap leads, nothing while it can't be done yet
export function waysOf(progress, today, { quest, chest, cityOpen }) {
  const goals = goalsOn(progress, today), met = Object.keys(progress.words || {}).length > 0, pinned = progress.pinDay === today, tidied = progress.tidied === today;
  return [
    { id: "goals", en: "Three things a day", jin: GOALS_JIN, done: allDone(goals), go: "goals" },
    { id: "school", en: "School", jin: "10 to 15 each", done: !!goals.done.school, go: "school" },
    { id: "win", en: "Chase off a demon", jin: FIGHT_JIN, go: "win" },
    { id: "gold", en: "Master a character", jin: GOLD_JIN, go: "school" },
    { id: "help", en: "Help a friend", jin: `${questPay("find")} to ${questPay("order")}`, done: !!progress.helped?.[today], go: quest && "help" },
    { id: "village", en: "Errands in the village", jin: `${ERRAND_JIN} each`, done: doneOn(progress, today).length >= ERRANDS, go: "village" },
    { id: "visit", en: "Visit a friend's home", jin: `${HOME_JIN} a day`, done: progress.visited === today, go: VILLAGERS.some((v) => canVisit(progress, v.id)) && "village" },
    { id: "told", en: "Hear a friend's story", jin: TOLD_JIN, go: tellOn(progress, today) && "village" },
    { id: "gift", en: "Daily red packet", jin: `${GIFTS[0]} to ${GIFTS.at(-1)}`, done: progress.gift?.day === today },
    { id: "chest", en: "Weekly chest", jin: CHEST_CHI, done: met && !chest && Object.keys(progress.words).length >= 3, go: chest && "chest" },
    { id: "city", en: "Win in the Dark City", jin: WIN_CHI, go: cityOpen && "city" },
    { id: "book", en: "Finish a new book", jin: BOOK_JIN, go: newBook(progress) && "book" },
    { id: "build", en: "Build characters", jin: `${PIN_JIN} a day`, done: pinned, go: ready(progress) && "build" },
    { id: "aloud", en: "Read aloud", jin: `${ALOUD_JIN} a day`, done: progress.aloudDay === today, go: aloudReady(progress) && "aloud" },
    { id: "gate", en: "Go through a P1 gate", jin: `${GATE_JIN} a day`, done: gateToday(progress, today), go: gateOpen(progress, today) && "gate" },
    { id: "naughty", en: "Catch naughty words", jin: `${CATCH_JIN} each`, go: naughty(progress).length > 0 && "naughty" },
    { id: "tidy", en: "Tidy your pet's room", jin: `${TIDY_JIN} a day`, done: tidied, go: progress.pet && "tidy" },
  ];
}

// What waits for him now, most useful first: [picture, Chinese, English, where Go leads]
export function nowOf(progress, today, { quest, chest, cityOpen, hearts, spelling, newYear }) {
  const goals = goalsOn(progress, today), left = listOf(goals).filter((k) => !goals.done[k]), has = Object.keys(progress.words || {}).length > 0;
  const out = [
    !hearts && ["house", "回 huí|家 jiā|睡 shuì|觉 jiào", "No hearts left. Rest at home first!", "rest"],
    ...left.map((k) => [k, GOALS[k].zh, `One of your three things: ${GOALS[k].en[0].toLowerCase()}${GOALS[k].en.slice(1)}`, k]),
    cityOpen && ["king", "黑 hēi|城 chéng|有 yǒu|妖 yāo|怪 guài", "The demon is in the Dark City now!", "city"],
    newYear?.task && ["newyear", "过 guò|新 xīn|年 nián", "A New Year job is waiting", "newyear"],
    spelling && progress.spellDay?.day !== today && ["write", "听 tīng|写 xiě", "Practise your spelling words", "spelling"],
    chest && ["chest", "找 zhǎo|宝 bǎo|箱 xiāng", "A treasure chest is hiding this week. Read the clue!", "chest"],
    quest && goals.third !== "help" && ["help", GOALS.help.zh, `${quest.villager.en} needs help. You get ${questPay(quest.kind)} Jin.`, "help"],
    progress.pet && !mealsOn(progress, today) && ["pet", "小 xiǎo|动 dòng|物 wù|想 xiǎng|吃 chī", "Your pet is hungry", "pet"],
    newBook(progress) && goals.third !== "book" && ["book", GOALS.book.zh, "A new story is open in your house", "book"],
    !left.includes("win") && ["win", GOALS.win.zh, "Chase more demons and fill more dots", "win"],
    has && ["write", GOALS.write.zh, "Write a character in My words", "write"],
  ];
  return out.filter(Boolean).filter(([, , , go], i, all) => all.findIndex((r) => r[3] === go) === i).slice(0, 4);
}
