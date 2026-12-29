// His house: one room, filled with what he has earned. Drawn on the 1180x820 stage like the other scenes.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape, peak, TEAL, BLUE } from "./kit.js";
import { OUTFITS, HEADBANDS, ARMOURS, weaponArt } from "./chars.js";
import { itemSvg } from "./scenes.js";
import { medal } from "./boss.js";
import { ZODIAC, seal } from "./chest.js";
import { atTime, moonlight, twinkle, sun } from "./time.js";

const WOOD = "#B9794A", DARK = "#8A5A3A", LIGHT = "#D9A56C";
export const put = (svg, x, y, w, h) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
export const board = (x, y, w, h, c = WOOD, inside = "") => shape(`M${x} ${y} H${x + w} V${y + h} H${x} Z`, c, inside + flat(`M${x} ${y + h - 6} H${x + w} V${y + h} H${x} Z`, "#2B1238", 0.18), 3.6);

export const window_ = (time, [x, y, r] = [472, 212, 108]) => {
  const day = ell(x, y, r, r, "#9BD0BF") + flat(`M${x - r} ${y + 20} H${x + r} V${y + r} H${x - r} Z`, "#F8E6B0", 0.8) + peak(x - 60, y + 130, 120, 150, BLUE) + peak(x + 58, y + 130, 130, 125, TEAL);
  const light = time === "night" ? moonlight(x + 34, y - 46, 25) + twinkle([[x - 58, y - 48, 9], [x - 18, y - 78, 6], [x - 76, y - 4, 6], [x + 78, y - 8, 7]]) : time === "sunset" ? sun(x + 30, y - 30, 24) : "";
  return `<clipPath id="moon-gate"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#moon-gate)">${atTime(day, time)}${light}</g>${line(`M${x} ${y - r} V${y + r} M${x - r} ${y} H${x + r}`, DARK, 7)}<circle cx="${x}" cy="${y}" r="${r + 7}" fill="none" stroke="${INK}" stroke-width="22"/><circle cx="${x}" cy="${y}" r="${r + 7}" fill="none" stroke="${WOOD}" stroke-width="15"/>`;
};
// friends he has helped hang over the bed; the rest are empty frames
const photos = (friends) => friends.map((art, i) => { const x = 50 + (i % 4) * 72, y = 106 + Math.floor(i / 4) * 54; return board(x, y, 50, 50, art ? GOLD : "#E2C590") + `<rect x="${x + 6}" y="${y + 6}" width="38" height="38" fill="${art ? "#BFE3D8" : "#CDB383"}" stroke="${INK}" stroke-width="2"/>` + (art ? put(art.replace('viewBox="0 0 240 300"', 'viewBox="22 0 196 196"').replace('overflow="visible"', ""), x + 6, y + 6, 38, 38) : ""); }).join("");
const bed = (sleeper) => shape("M52 610 V372 Q52 338 86 344 Q188 306 290 344 Q324 338 324 372 V610 Z", WOOD, line("M78 372 Q188 336 298 372", LIGHT, 5) + line("M120 360 V600 M188 350 V600 M256 360 V600", DARK, 3, 0.5), 4) +
  shape("M84 448 C82 418 104 412 188 412 C272 412 294 418 292 448 C292 482 270 488 188 488 C106 488 84 482 84 448 Z", CREAM, flat("M84 470 H292 V490 H84 Z", "#D9CDB8", 0.8), 3.6) + (sleeper ? put(sleeper.replace('viewBox="0 0 240 300"', 'viewBox="22 0 196 196"').replace('overflow="visible"', ""), 110, 338, 156, 156) : "") +
  shape(`M58 ${sleeper ? 494 : 500} Q188 ${sleeper ? 456 : 486} 318 ${sleeper ? 494 : 500} L334 652 Q188 676 42 652 Z`, RED, [[100, 560], [188, 548], [276, 560], [136, 616], [240, 616]].map(([x, y]) => ell(x, y, 15, 15, "#F2A09A", 0.9) + ell(x, y, 6, 6, GOLD)).join("") + flat("M40 640 Q188 664 336 640 V680 H40 Z", GOLD), 4) +
  path(`M58 ${sleeper ? 494 : 500} Q188 ${sleeper ? 456 : 486} 318 ${sleeper ? 494 : 500} L321 526 Q188 ${sleeper ? 492 : 514} 55 526 Z`, CREAM, INK, 3.4);
const lamp = (on) => board(352, 540, 78, 14) + path("M362 554 H374 V630 H362 Z M408 554 H420 V630 H408 Z", DARK) + (on ? [92, 66, 44].map((r) => ell(391, 498, r, r, "#FFE27A", 0.2)).join("") : "") + path("M380 526 H402 V540 H380 Z", GOLD) + shape("M368 482 Q391 462 414 482 V520 Q391 534 368 520 Z", on ? "#FFE9A6" : "#D8B98A", line("M380 474 V526 M391 470 V530 M402 474 V526", on ? "#E8A93A" : "#A8815A", 2.5));
const shelf = (medals, seals) => board(604, 96, 262, 244, "#E9C58E") + [168, 246, 326].map((y) => board(604, y, 262, 14)).join("") +
  Array.from({ length: 5 }, (_, i) => put(medal(i < medals), 612 + i * 50, 101, 52, 65)).join("") + ZODIAC.map(([id], i) => put(seal(id, i < seals), 611 + (i % 6) * 42, 194 + Math.floor(i / 6) * 81, 40, 46)).join("");
const rack = (weapons, colour, slots = Math.min(7, Math.max(4, weapons.length))) => board(596, 396, 278, 16) + board(596, 566, 278, 44) + path("M600 396 H614 V610 H600 Z M856 396 H870 V610 H856 Z", DARK) +
  Array.from({ length: slots }, (_, i) => { const x = 640 + (i * 190) / (slots - 1), id = weapons[i]; return id ? put(itemSvg(id, weaponArt(id, colour)).replace(/viewBox="[^"]*"/, 'viewBox="-60 -152 120 236"'), x - 52, 372, 104, 204) : line(`M${x} 424 V560`, "#C79A66", 5, 0.55); }).join("") + board(596, 540, 278, 12);
const robe = (x, c) => line(`M${x} 262 V274`, INK, 3) + shape(`M${x - 8} 274 H${x + 8} L${x + 32} 296 L${x + 24} 324 L${x + 15} 316 L${x + 20} 408 H${x - 20} L${x - 15} 316 L${x - 24} 324 L${x - 32} 296 Z`, c, line(`M${x - 6} 274 L${x + 4} 310 M${x + 6} 274 L${x - 8} 312`, CREAM, 5) + flat(`M${x - 18} 340 H${x + 18} V350 H${x - 18} Z`, GOLD), 3);
export const hanger = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 44">${line("M60 18 C60 4 74 6 70 14", INK, 5)}${path("M60 16 L112 38 H8 Z", "#C98A4B", INK, 4)}</svg>`;
const wardrobe = (outfits, bands, armour) => board(906, 128, 240, 490, "#7E4F3E") + board(920, 142, 212, 462, "#5D3B33") + line("M920 260 H1132", GOLD, 6) + outfits.slice(0, 4).map((id, i) => robe(952 + i * 49, OUTFITS[id][0])).join("") + board(920, 212, 212, 12) +
  bands.slice(0, 4).map((id, i) => shape(`M${934 + i * 50} 212 V190 Q${954 + i * 50} 166 ${974 + i * 50} 190 V212 Z`, HEADBANDS[id], oval(954 + i * 50, 194, 6, 6, GOLD, 2), 3)).join("") + board(920, 424, 212, 12) +
  ["leather", "iron", "gold"].map((id, i) => { const x = 934 + i * 66, c = armour.includes(id) && ARMOURS[id][0]; return board(x, 470, 54, 26, c || "#6E4A40") + board(x, 496, 54, 30, c ? RED : "#6E4A40"); }).join("") + board(920, 526, 212, 12) + board(926, 546, 98, 52, WOOD, oval(975, 572, 7, 7, GOLD, 2)) + board(1028, 546, 98, 52, WOOD, oval(1077, 572, 7, 7, GOLD, 2)) +
  shape("M906 128 L872 112 V636 L906 618 Z", WOOD, line("M884 150 V600", LIGHT, 4), 4) + shape("M1146 128 L1180 112 V636 L1146 618 Z", WOOD, line("M1168 150 V600", LIGHT, 4), 4);
const basket = () => `<g transform="translate(742 716)">${shape("M-86 0 Q0 26 86 0 Q80 48 0 52 Q-80 48 -86 0 Z", "#C99C54", line("M-78 14 Q0 42 78 14 M-66 30 Q0 54 66 30 M-40 14 V44 M0 20 V50 M40 14 V44", DARK, 3), 4)}</g>`;
const rug = ell(560, 742, 330, 52, "#8E2420") + ell(560, 742, 306, 43, "#D9803A") + ell(560, 742, 282, 35, "#C23A34") + ell(560, 742, 120, 14, GOLD, 0.5);

// owned: ids of { outfits, bands (4 at most), weapons (7), armour }, how many medals, seals, friends (a picture, or null for each not helped yet) }; sleeper: him in bed
export function houseScene({ outfits, bands, weapons, colour, armour, medals, seals, friends }, time, { sleeper, dark } = {}) {
  const room = `<rect x="-900" y="-900" width="3000" height="1520" fill="#F6E3B8"/>` + Array.from({ length: 30 }, (_, i) => line(`M${-880 + i * 100} 0 V470`, "#E8CE9A", 3, 0.6)).join("") + `<rect x="-900" y="470" width="3000" height="140" fill="#5FA08E"/>` + line("M-900 470 H2100", INK, 4) + line("M-900 484 H2100", GOLD, 4) +
    flat("M-900 606 H2100 V1720 H-900 Z", "#C98F54") + Array.from({ length: 9 }, (_, i) => line(`M-900 ${620 + i * 44 + i * i * 3} H2100`, DARK, 3, 0.5)).join("") + line("M-900 606 H2100", INK, 5) + rug + shape("M-900 -900 H2100 V34 H-900 Z", "#2E7F86", line("M-900 24 H2100", GOLD, 5), 4);
  const stuff = photos(friends) + lamp(!dark && time !== "day") + shelf(medals, seals) + rack(weapons, colour) + wardrobe(outfits, bands, armour), tone = (s) => (dark ? atTime(s, "night") : s);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 820" overflow="visible">${tone(room)}${window_(time)}${tone(stuff + bed(null) + basket())}${sleeper ? bed(sleeper) : ""}</svg>`;
}
