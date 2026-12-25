// What he sets out to do in an adventure; a different one each time he plays. hp: hearts of each foe, first to last.
// At the most 9 right answers, the same as chasing off three monsters.
export const AIMS = {
  chase: { hp: [3, 3, 3], zh: "打 dǎ|跑 pǎo|三 sān|个 ge|妖 yāo|怪 guài", en: "Chase off 3 monsters", won: "You chased them all away!" },
  rescue: { hp: [3, 3, 3], zh: "救 jiù|朋 péng|友 you", en: "Free your friend", won: "You set your friend free!" }, // two guards, then the cage, where a wrong answer costs no heart
  race: { hp: [3, 3, 3], zh: "快 kuài|追 zhuī|！", en: "Catch the lantern thief", won: "You got the lantern back!" }, // the same fox three times
  big: { hp: [6], zh: "打 dǎ|大 dà|妖 yāo|怪 guài", en: "One big monster!", won: "You beat the big monster!" },
};

const ORDER = Object.keys(AIMS);
let turn = Math.floor(Math.random() * ORDER.length);
export const nextAim = () => ORDER[turn++ % ORDER.length];
