// Small pictures for the guide and the three things a day, by name.
import { mushroom } from "../art/stages.js";
import { FRIENDS, WEAPONS, hero, jiangshi, necromancer, teacher } from "../art/chars.js";
import { chest, hiddenChest, seal } from "../art/chest.js";
import { packetArt } from "../art/food.js";
import { impBody } from "../art/imps.js";
import { INK, path, shape, line } from "../art/kit.js";
import { petOf } from "../art/pets.js";
import { beltArt, coinArt, house, itemSvg } from "../art/scenes.js";
import { lantern, medal } from "../art/boss.js";
import { cover } from "../art/tales.js";
import { stone } from "../art/workshop.js";
import { gate, micArt } from "../art/gates.js";
import { family, gate as villageGate, tree as villageTree } from "../art/village.js";
import { fu } from "../art/newyear.js";

const face = (svg) => svg.replace('viewBox="0 0 240 300"', 'viewBox="22 0 196 196"').replace('overflow="visible"', "");
const svg = (w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
const hearts = (n) => svg(190, 80, [0, 1, 2].map((i) => `<g transform="translate(${10 + i * 58} 14)" opacity="${i < n ? 1 : 0.22}">${path("M27 50C-14 24 4 -6 27 12C50 -6 68 24 27 50Z", "#D8432F", INK, 4)}</g>`).join(""));
const dots = svg(170, 60, [0, 1, 2].map((i) => `<circle cx="${32 + i * 53}" cy="30" r="20" fill="#3f9b72" stroke="${INK}" stroke-width="5"/>`).join(""));
const grid = (gold) => svg(120, 120, `<rect x="5" y="5" width="110" height="110" fill="${gold ? "#ffe27a" : "#fff"}" stroke="${gold ? "#c98a1e" : "#D8432F"}" stroke-width="5"/><path d="M60 5V115M5 60H115" stroke="#e08a78" stroke-dasharray="4 4"/><text x="60" y="92" text-anchor="middle" font-size="88" font-family="LXGW WenKai, KaiTi, sans-serif" fill="${INK}">林</text>`);
const pen = svg(60, 60, shape("M8 6H44V54H8Z", "#fffdf4", line("M26 6V54M8 30H44", "#e08a78", 2)) + path("M50 8L57 15L33 41L23 44L26 34Z", "#F6C945"));
const keys = svg(100, 70, [[38, 6, "↑"], [6, 36, "←"], [38, 36, "↓"], [70, 36, "→"]].map(([x, y, t]) => `<rect x="${x}" y="${y}" width="26" height="26" rx="6" fill="#fffdf4" stroke="${INK}" stroke-width="3"/><text x="${x + 13}" y="${y + 20}" text-anchor="middle" font-size="18" font-family="Andika, sans-serif" fill="${INK}">${t}</text>`).join(""));

// who: { look, friend: id of the villager who asks, pet }
export function picOf(name, { look, friend = "home", pet = look.pet } = {}) {
  const pets = () => petOf(pet || { id: "cat" }).draw("idle");
  const PICS = {
    now: () => face(hero(look)), hero: () => face(hero(look)), walk: () => hero({ ...look, pose: "walkA" }), jump: () => hero({ ...look, pose: "jump" }), move: () => hero({ ...look, pose: "jump" }),
    school: () => face(teacher()), teacher: () => face(teacher()), win: () => face(jiangshi()), demon: jiangshi, king: () => face(necromancer()), city: () => face(necromancer()),
    help: () => face(FRIENDS[friend]()), friend: () => face(FRIENDS[friend]()), book: () => cover("rainbow"), build: () => stone(), tidy: pets, pet: pets,
    naughty: () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-100 -110 200 210">${impBody("天")}</svg>`, write: () => pen, keys: () => keys, bounce: mushroom,
    jin: coinArt, belt: () => beltArt(look.belt), dots: () => dots, gold: () => grid(true), learn: () => grid(false),
    hearts: () => svg(60, 60, path("M30 54C-14 28 5 -4 30 15C55 -4 74 28 30 54Z", "#D8432F", INK, 4)), two: () => hearts(2), three: () => hearts(3), house: () => svg(190, 150, house(95, 140, 170, "#D8432F")),
    armour: () => face(hero({ ...look, armour: "leather" })), shop: () => itemSvg("sword", WEAPONS.sword()), lantern: () => lantern(true, true), medal, chest: () => chest({ locks: 0 }), goals: () => chest({ locks: 0 }), more: () => chest({ locks: 0 }), hidden: hiddenChest,
    gift: () => packetArt("today"), seal: () => seal("tiger"), aloud: () => micArt("#D8432F"), gate: () => gate("now"), village: villageGate, visit: family, told: () => villageTree(), newyear: fu,
  };
  return PICS[name]();
}
