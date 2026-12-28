import { WORDS } from "../words.js";
import { CHAPTERS, areaState } from "./areas.js";
import { FIRST, demonOn } from "./boss.js";
import { addDays, todayStr } from "../dates.js";

// 字不见了: the boss cannot read, so he took every character. Each place he opens tells a little more.
// at: the map area that opens the scene, "win" for his first medal from the Demon King, or "book" once the first visit is over. Lines are [who speaks, Chinese, English]; no name means the storyteller.
const TELLER = null, GRANDMA = ["奶 nǎi|奶 nai", "Grandma"], TEACHER = ["师 shī|父 fu", "Master"], PANDA = ["熊 xióng|猫 māo", "Panda"], GRANDPA = ["爷 yé|爷 ye", "Grandpa"], CRANE = ["白 bái|鸟 niǎo", "Crane"], ME = ["我 wǒ", "Me"];
const POST = ["叔 shū|叔 shu", "Uncle Postman"], ELEPHANT = ["大 dà|象 xiàng", "Elephant"], FROG = ["青 qīng|蛙 wā", "Frog"], PEACOCK = ["孔 kǒng|雀 què", "Peacock"];
const AUNTIE = ["阿 ā|姨 yí", "Auntie"], MOUSE = ["老 lǎo|鼠 shǔ", "Mouse"], BEE = ["蜜 mì|蜂 fēng", "Bee"], LION = ["狮 shī|子 zi", "Lion"], KING = ["{king}", "{king}"]; // the name he gave him

export const STORY = [
  { at: "home", zh: "字 zì|不 bú|见 jiàn|了 le", en: "The words are gone", lines: [
    [GRANDMA, "我 wǒ|的 de|书 shū|没 méi|有 yǒu|字 zì|了 le|！", "My book has no words left!"],
    [TELLER, "妖 yāo|王 wáng|拿 ná|走 zǒu|了 le|字 zì|。", "The Demon King took all the characters."],
    [TEACHER, "你 nǐ|来 lái|帮 bāng|我 wǒ|们 men|，|好 hǎo|吗 ma|？", "Will you come and help us?"],
    [TELLER, "学 xué|一 yí|个 gè|字 zì|，|字 zì|就 jiù|回 huí|来 lái|！", "Learn a character, and it comes back!"],
  ] },
  { at: "bamboo", zh: "家 jiā|在 zài|哪 nǎ|里 lǐ", en: "Which way is home?", lines: [
    [PANDA, "我 wǒ|的 de|家 jiā|在 zài|哪 nǎ|里 lǐ|？", "Where is my home? The signs are empty!"],
    [ME, "我 wǒ|会 huì|读 dú|这 zhè|个 ge|字 zì|！", "I can read this one!"],
    [PANDA, "到 dào|家 jiā|了 le|！|谢 xiè|谢 xie|你 nǐ|！", "I am home! Thank you!"],
  ] },
  { at: "sea", zh: "天 tiān|上 shàng|的 de|黑 hēi|云 yún", en: "Dark clouds", lines: [
    [GRANDPA, "看 kàn|！|天 tiān|上 shàng|有 yǒu|黑 hēi|云 yún|。", "Look! There are dark clouds in the sky."],
    [ME, "云 yún|里 lǐ|有 yǒu|很 hěn|多 duō|字 zì|！", "The clouds are full of characters!"],
    [GRANDPA, "它 tā|们 men|去 qù|了 le|黑 hēi|城 chéng|。", "They went to the Dark City."],
  ] },
  { at: "cloud", zh: "一 yí|个 gè|蛋 dàn", en: "An egg", lines: [
    [CRANE, "我 wǒ|找 zhǎo|到 dào|一 yí|个 gè|蛋 dàn|。", "I found an egg."],
    [ME, "蛋 dàn|里 lǐ|有 yǒu|一 yí|个 gè|字 zì|！", "There is a character inside!"],
    [ME, "我 wǒ|带 dài|它 tā|回 huí|家 jiā|。", "I will take it home."],
  ] },
  // after line `pick` he chooses who hatches; {pet} is its name
  { at: "school", zh: "你 nǐ|是 shì|谁 shéi", en: "Who are you?", pick: 1, lines: [
    [GRANDMA, "看 kàn|！|蛋 dàn|在 zài|动 dòng|！", "Look! The egg is moving!"],
    [ME, "谁 shéi|在 zài|里 lǐ|面 mian|？", "Who is inside?"],
    [ME, "你 nǐ|好 hǎo|，|{pet}|！", "Hello, {pet}!"],
    [ME, "我 wǒ|们 men|是 shì|好 hǎo|朋 péng|友 you|！", "We are good friends!"],
  ] },
  { at: "win", zh: "妖 yāo|王 wáng|的 de|字 zì", en: "The Demon King's writing", lines: [
    [TELLER, "妖 yāo|王 wáng|走 zǒu|了 le|！", "The Demon King ran away! He dropped something."],
    [ME, "他 tā|在 zài|写 xiě|“|我 wǒ|”|字 zì|。", "He was trying to write 我."],
    [ME, "他 tā|不 bú|会 huì|写 xiě|字 zì|吗 ma|？", "Can't he write?"],
  ] },
  { at: "book", zh: "书 shū|里 lǐ|的 de|妖 yāo|怪 guài", en: "The demons in the book", lines: [
    [TELLER, "妖 yāo|王 wáng|看 kàn|不 bu|懂 dǒng|《|西 xī|游 yóu|记 jì|》|。", "The Demon King could not read “Journey to the West”."],
    [TELLER, "书 shū|里 lǐ|的 de|妖 yāo|怪 guài|跑 pǎo|出 chū|来 lái|了 le|！", "The demons in the book got out!"],
    [TEACHER, "打 dǎ|跑 pǎo|它 tā|们 men|，|它 tā|们 men|就 jiù|回 huí|到 dào|书 shū|里 lǐ|！", "Beat them, and they go back into the book!"],
  ] },
  // Book 2A: after line 0 he puts the boss's letter right. text: as the boss wrote it, with the sound of what he meant (a clue, on purpose);
  // wrong: which part is the mistake; say: for the voice, where it would read the right letter badly
  { at: "town", zh: "一 yì|封 fēng|信 xìn", en: "A letter", fix: { text: "你 nǐ|门 men|好 hǎo|！", wrong: 1, from: ["问", "们", "间"], right: "们", en: "Hello, everyone!" }, lines: [
    [POST, "这 zhè|封 fēng|信 xìn|是 shì|谁 shéi|写 xiě|的 de|？", "Who wrote this letter?"],
    [POST, "信 xìn|里 lǐ|说 shuō|：|“|你 nǐ|们 men|好 hǎo|！|”", "The letter says hello to us!"],
    [ME, "谁 shéi|在 zài|那 nà|里 lǐ|？", "Who is there?"],
  ] },
  { at: "bridge", zh: "水 shuǐ|有 yǒu|心 xīn|吗 ma", en: "A funny sign", fix: { text: "水 xiǎo|心 xīn|！", wrong: 0, from: ["小", "少", "天"], right: "小", en: "Be careful!" }, lines: [
    [ELEPHANT, "“|水 shuǐ|心 xīn|”|？|水 shuǐ|有 yǒu|心 xīn|吗 ma|？", "“Water heart”? Does water have a heart?"],
    [ELEPHANT, "小 xiǎo|心 xīn|！|桥 qiáo|坏 huài|了 le|。", "Be careful! The bridge is broken."],
    [ME, "他 tā|在 zài|帮 bāng|我 wǒ|们 men|！", "He is helping us!"],
  ] },
  { at: "pond", zh: "他 tā|没 méi|有 yǒu|朋 péng|友 you", en: "All by himself", fix: { text: "我 wǒ|白 zì|己 jǐ|一 yí|个 gè|人 rén|。", wrong: 1, from: ["目", "日", "自"], right: "自", en: "I am all by myself." }, lines: [
    [FROG, "水 shuǐ|里 lǐ|有 yǒu|一 yì|封 fēng|信 xìn|！", "There is a letter in the water!"],
    [FROG, "他 tā|没 méi|有 yǒu|朋 péng|友 you|。", "He has no friends."],
    [ME, "他 tā|也 yě|想 xiǎng|玩 wán|。", "He wants to play too."],
  ] },
  { at: "rainbow", zh: "我 wǒ|来 lái|教 jiāo|你 nǐ", en: "I will teach you", fix: { text: "请 qǐng|教 jiāo|我 wǒ|写 xiě|子 zì|。", wrong: 4, from: ["字", "学", "家"], right: "字", en: "Please teach me to write.", say: "请，教我写字。" }, lines: [
    [PEACOCK, "这 zhè|是 shì|给 gěi|你 nǐ|的 de|信 xìn|。", "This letter is for you."],
    [TELLER, "他 tā|想 xiǎng|学 xué|写 xiě|字 zì|。", "The Demon King wants to learn to write."],
    [ME, "我 wǒ|来 lái|教 jiāo|你 nǐ|！", "I will teach you!"],
  ] },
  // Book 2B: after line 0 he shows the Demon King how to write these; "name" is the name he gave him
  { at: "market", zh: "第 dì|一 yí|个 gè|字 zì", en: "His first character", teach: "我", lines: [
    [AUNTIE, "他 tā|天 tiān|天 tiān|来 lái|这 zhè|里 lǐ|写 xiě|字 zì|。", "He comes here to write every day."],
    [ME, "你 nǐ|看 kàn|，|“|我 wǒ|”|这 zhè|样 yàng|写 xiě|！", "Look, this is how to write 我!"],
    [KING, "我 wǒ|会 huì|写 xiě|“|我 wǒ|”|了 le|！", "I can write 我 now!"],
  ] },
  { at: "island", zh: "他 tā|的 de|名 míng|字 zi", en: "His name", teach: "name", lines: [
    [KING, "我 wǒ|想 xiǎng|写 xiě|我 wǒ|的 de|名 míng|字 zi|。", "I want to write my name."],
    [MOUSE, "这 zhè|个 ge|名 míng|字 zi|真 zhēn|好 hǎo|听 tīng|！", "What a lovely name!"],
    [KING, "谢 xiè|谢 xie|你 nǐ|，|我 wǒ|的 de|朋 péng|友 you|！", "Thank you, my friend!"],
  ] },
  { at: "street", zh: "对 duì|不 bu|起 qǐ", en: "Sorry", teach: "对", lines: [
    [BEE, "花 huā|街 jiē|上 shang|有 yǒu|一 yì|封 fēng|信 xìn|！", "There is a letter on Flower Street!"],
    [KING, "对 duì|不 bu|起 qǐ|，|我 wǒ|以 yǐ|前 qián|很 hěn|坏 huài|。", "I am sorry. I was bad before."],
    [ME, "没 méi|关 guān|系 xi|，|我 wǒ|们 men|是 shì|朋 péng|友 you|！", "It's okay. We are friends!"],
  ] },
  // from here on he comes to the Dark City as a friend
  { at: "gold", zh: "上 shàng|学 xué|了 le", en: "Off to school", teach: "学", lines: [
    [LION, "今 jīn|天 tiān|有 yǒu|新 xīn|同 tóng|学 xué|！", "We have a new classmate today!"],
    [TEACHER, "欢 huān|迎 yíng|你 nǐ|来 lái|学 xué|校 xiào|！", "Welcome to our school!"],
    [KING, "我 wǒ|是 shì|学 xué|生 sheng|了 le|！", "I am a pupil now!"],
    [TELLER, "我 wǒ|们 men|都 dōu|是 shì|好 hǎo|朋 péng|友 you|。", "We are all good friends."],
  ] },
];

// the characters he teaches in a scene; a Demon King with no name yet writes 大王. king: progress.king
export const kingWords = (king) => { const own = (king || []).map((id) => WORDS.find((w) => w.id === id)).filter(Boolean); return own.length ? own : lookUp("大王"); };
const lookUp = (text) => [...text].map((c) => WORDS.find((w) => w.hanzi === c));
export const teaches = (scene, king) => (scene.teach === "name" ? kingWords(king) : lookUp(scene.teach));

// a letter with the mistake put right, for the voice
export const righted = ({ text, wrong, right, say }) => say || text.split("|").map((p, i) => (i === wrong ? right : p.split(" ")[0])).join("");

const areas = CHAPTERS.flatMap((c) => c.areas);
export const placeOf = (scene) => areas.find((a) => a.id === scene.at);
export const BOOK_DAY = addDays(FIRST, 3); // the Monday after his first visit, so before the first of them comes
// medals from before the two-week fights do not count: he had not met the Demon King yet
export const sceneOpen = (scene, progress, today = todayStr()) => !!progress.admin || (scene.at === "book" ? today >= BOOK_DAY : scene.at === "win" ? Object.keys(progress.bossHistory || {}).some((day) => day >= FIRST && demonOn(day).id === "king") : areaState(WORDS, progress, placeOf(scene)).open);

// progress.story: scene -> the day he saw it, or "" while it waits in the storybook.
// The opening always comes first. For the admin player the others stay in the storybook, all open.
// Whatever is open by then waits in the book, so scenes never pile up.
export const nextScene = (progress, today) => (!progress.story?.home ? STORY[0] : progress.admin ? undefined : STORY.find((s) => !(s.at in progress.story) && sceneOpen(s, progress, today)));
export function seeScene(progress, at, today) {
  const waiting = progress.story?.home || progress.admin ? {} : Object.fromEntries(STORY.filter((s) => sceneOpen(s, progress, today)).map((s) => [s.at, ""]));
  return { ...progress, story: { ...waiting, ...progress.story, [at]: today } };
}
