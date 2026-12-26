// The weekly treasure chest: one hides in an open place each week, and a clue in Chinese says where.
// progress.hunt = { week, at } keeps it in the same place once the clue is read; progress.chests = week opened -> true, so two devices can't count one twice.
import { addDays, daysBetween } from "../dates.js";
import { WORDS } from "../words.js";
import { CHAPTERS, areaState } from "./areas.js";
import { ZODIAC } from "../art/chest.js";

export const LOCKS = 3, CHEST_CHI = 200;
const FIRST = "2026-01-05"; // a Monday

export const CLUES = {
  home: "爸 bà|爸 ba|妈 mā|妈 ma|在 zài|这 zhè|里 lǐ|。",
  bamboo: "熊 xióng|猫 māo|住 zhù|在 zài|这 zhè|里 lǐ|。",
  sea: "这 zhè|里 lǐ|有 yǒu|花 huā|也 yě|有 yǒu|海 hǎi|。",
  cloud: "山 shān|上 shàng|有 yǒu|很 hěn|多 duō|白 bái|云 yún|。",
  school: "这 zhè|里 lǐ|有 yǒu|石 shí|头 tou|房 fáng|子 zi|。",
  forest: "这 zhè|里 lǐ|有 yǒu|很 hěn|多 duō|大 dà|树 shù|。",
  garden: "姐 jiě|姐 jie|在 zài|这 zhè|里 lǐ|种 zhòng|花 huā|。",
  star: "这 zhè|里 lǐ|能 néng|看 kàn|见 jiàn|星 xīng|星 xing|。",
  town: "这 zhè|里 lǐ|的 de|房 fáng|子 zi|很 hěn|新 xīn|。",
  bridge: "河 hé|上 shàng|有 yǒu|一 yí|座 zuò|竹 zhú|桥 qiáo|。",
  pond: "小 xiǎo|鱼 yú|在 zài|花 huā|下 xià|面 miàn|游 yóu|。",
  rainbow: "这 zhè|座 zuò|山 shān|有 yǒu|七 qī|种 zhǒng|颜 yán|色 sè|。",
  market: "晚 wǎn|上 shang|这 zhè|里 lǐ|很 hěn|热 rè|闹 nao|。",
  island: "这 zhè|里 lǐ|的 de|四 sì|面 miàn|都 dōu|是 shì|海 hǎi|。",
  street: "街 jiē|上 shàng|有 yǒu|很 hěn|多 duō|人 rén|卖 mài|花 huā|。",
  gold: "这 zhè|座 zuò|山 shān|是 shì|金 jīn|色 sè|的 de|。",
};

// all twelve found and the prize not opened yet. progress.cloud: true = he rides it, false = he walks
export const prizeWaits = (progress) => sealCount(progress) === ZODIAC.length && progress.cloud === undefined;
export const sealCount = (progress) => Math.min(Object.keys(progress.chests || {}).length, ZODIAC.length);

// This week's chest, or nothing once he has opened it or before he knows a few characters. isNew: he has not read the clue.
export function chestOn(today, progress) {
  const n = Math.floor(daysBetween(FIRST, today) / 7), week = addDays(FIRST, n * 7);
  if (progress.chests?.[week] || Object.keys(progress.words || {}).length < 3) return null;
  if (progress.hunt?.week === week) return { ...progress.hunt, isNew: false };
  const open = CHAPTERS.flatMap((c) => c.areas).filter((a) => areaState(WORDS, progress, a).open);
  return { week, at: open[n % open.length].id, isNew: true };
}
