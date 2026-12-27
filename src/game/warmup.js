// The wushu warm-up (热身) before the first class of the day: rules and stances. 仆, 虚 and 歇 are not in the MOE lists: names only.
import { shuffle } from "./quiz.js";

// pose in chars.js, pinyin, English, and what the voice says if not the name (it can read 仆 as pú; 扑 sounds right)
export const WUSHU = [
  { pose: "mabu", zh: "马 mǎ|步 bù", en: "Horse stance", say: "马步" },
  { pose: "gongbu", zh: "弓 gōng|步 bù", en: "Bow stance", say: "弓步" },
  { pose: "pubu", zh: "仆 pū|步 bù", en: "Drop stance", say: "扑步" },
  { pose: "xubu", zh: "虚 xū|步 bù", en: "Empty stance", say: "虚步" },
  { pose: "xiebu", zh: "歇 xiē|步 bù", en: "Resting stance", say: "歇步" },
];
export const ROUNDS = 3;

// Once a day, unless a parent turned it off. Not in his very first class, which has enough that is new.
export const warmupDue = (progress, today) => !progress.noWarmup && progress.warmed !== today && Object.keys(progress.words || {}).length > 0;

// three different stances, each with three pictures to pick from
export const warmupRounds = () => shuffle(WUSHU).slice(0, ROUNDS).map((stance) => ({ stance, choices: shuffle([stance, ...shuffle(WUSHU.filter((s) => s !== stance)).slice(0, 2)]) }));
