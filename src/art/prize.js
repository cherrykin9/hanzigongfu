// What the twelve zodiac seals open: the golden cloud he rides, or a drum for his house.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape, cloud } from "./kit.js";
import { ZODIAC, seal } from "./chest.js";
import { put } from "./house.js";

const wrap = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" overflow="visible">${body}</svg>`;
// a cloud with a tail; his feet go at (0, -18)
export const goldCloud = () => wrap("-150 -70 300 130", ell(0, 46, 96, 9, INK, 0.14) + path("M-70 20 C-112 26 -122 -2 -146 8 C-134 22 -128 36 -92 34 Z", "#F6D980", "#B9762A", 4) + cloud(-6, 14, 1.18, ["#FFF3C2", "#F9D873", "#EDB73C"], "#B9762A") + [[-116, -22, 9], [104, -40, 11], [122, 4, 7]].map(([x, y, r]) => flat(`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`, "#FFF9E0")).join(""));
export const ring = (r, size, lit = 12) => ZODIAC.map(([id], i) => put(seal(id, i < lit), r * Math.sin((i * Math.PI) / 6) - size / 2, -r * Math.cos((i * Math.PI) / 6) - size / 2, size, size)).join("");
// tap an animal on it and it says its name
export const drum = () => wrap("-190 -200 380 400", path("M-120 190 L-84 90 M120 190 L84 90", "none", INK, 26) + path("M-120 190 L-84 90 M120 190 L84 90", "none", "#8A5A3A", 17) + oval(0, 0, 178, 178, RED, 5) + Array.from({ length: 24 }, (_, i) => oval(167 * Math.sin((i * Math.PI) / 12), 167 * Math.cos((i * Math.PI) / 12), 5, 5, GOLD, 2)).join("") + oval(0, 0, 155, 155, "#FBE9C0", 4) + ring(116, 62) + oval(0, 0, 66, 66, CREAM, 4) + `<text y="26" text-anchor="middle" font-family="LXGW WenKai" font-weight="700" font-size="76" fill="${RED}">福</text>`);
