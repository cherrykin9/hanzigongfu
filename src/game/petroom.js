// The pet's room: what it asks him to put away and to wash. What he buys for it works like the living room's furniture (room.js).
import { partsOf } from "../art/petroom.js";
import { knows } from "./books.js";
import { shuffle } from "./quiz.js";

export const TIDY_JIN = 30, ROUND = 3; // the Jin is on top of the daily limit, once a day
export const THINGS = { ball: "球 qiú", book: "书 shū", fish: "小 xiǎo|鱼 yú", car: "小 xiǎo|车 chē" };
const BED = "床 chuáng", TABLE = "桌 zhuō|子 zi", BOX = "箱 xiāng|子 zi";
// place -> how it is said, the word that matters, and the places that would also be right or are in the way
export const ASKS = {
  "bed:on": { zh: `${BED}|上 shàng|面 miàn`, word: "上" }, "bed:under": { zh: `${BED}|下 xià|面 miàn`, word: "下" },
  "table:on": { zh: `${TABLE}|上 shàng|面 miàn`, word: "上" }, "table:under": { zh: `${TABLE}|下 xià|面 miàn`, word: "下" },
  "table:left": { zh: `${TABLE}|左 zuǒ|边 biān`, word: "左" }, "table:right": { zh: `${TABLE}|右 yòu|边 biān`, word: "右", not: ["box:beside"] },
  "box:in": { zh: `${BOX}|里 lǐ|面 miàn`, word: "里", not: ["box:behind"] }, "box:behind": { zh: `${BOX}|后 hòu|面 miàn`, word: "后", not: ["box:in"] },
  "box:front": { zh: `${BOX}|前 qián|面 miàn`, word: "前" }, "box:beside": { zh: `${BOX}|旁 páng|边 biān`, word: "旁", not: ["table:right"] },
};
const clash = (a, b) => ASKS[a].not?.includes(b);

// three things to put away, each with the places to choose from
export function tidyRound(progress) {
  const known = Object.keys(ASKS).filter((p) => "上下".includes(ASKS[p].word) || knows(progress, ASKS[p].word)), things = shuffle(Object.keys(THINGS));
  const goals = shuffle(known).reduce((out, p) => (out.length < ROUND && !out.some((q) => clash(p, q)) ? [...out, p] : out), []);
  return goals.map((place, i) => {
    const free = shuffle(known.filter((p) => !goals.includes(p) && !goals.some((g) => clash(g, p)))), extra = free.filter((p, k) => !free.slice(0, k).some((q) => clash(p, q)));
    return { thing: things[i], place, from: [...goals.slice(i), ...extra].slice(0, 5) }; // where something already lies is no choice
  });
}
export const askFor = ({ thing, place }) => `把 bǎ|${THINGS[thing]}|放 fàng|在 zài|${ASKS[place].zh}|！`;

export const finishTidy = (progress, today) => (progress.tidied === today ? { paid: 0, progress } : { paid: TIDY_JIN, progress: { ...progress, tidied: today, totalStars: (progress.totalStars || 0) + TIDY_JIN } });

export const PARTS = { head: "头 tóu", ear: "耳 ěr|朵 duo", face: "脸 liǎn", body: "身 shēn|体 tǐ", tail: "尾 wěi|巴 ba" };
export const bathRound = (pet) => shuffle(Object.keys(partsOf(pet.id))).slice(0, ROUND);
