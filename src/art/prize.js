// What the twelve zodiac seals open: the golden cloud he rides in adventures.
import { path, flat, cloud } from "./kit.js";
import { ZODIAC, seal } from "./chest.js";
import { put } from "./house.js";

const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" overflow="visible">${body}</svg>`;
// a cloud with a tail; his feet go at (0, -18)
export const goldCloud = () => svg("-150 -70 300 130", path("M-70 20 C-112 26 -122 -2 -146 8 C-134 22 -128 36 -92 34 Z", "#F6D980", "#B9762A", 4) + cloud(-6, 14, 1.18, ["#FFF3C2", "#F9D873", "#EDB73C"], "#B9762A") + [[-116, -22, 9], [104, -40, 11], [122, 4, 7]].map(([x, y, r]) => flat(`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r} Z`, "#FFF9E0")).join(""));
// the twelve seals in a circle
export const ring = (r, size) => svg(`${-r - size} ${-r - size} ${2 * (r + size)} ${2 * (r + size)}`, ZODIAC.map(([id], i) => put(seal(id), r * Math.sin((i * Math.PI) / 6) - size / 2, -r * Math.cos((i * Math.PI) / 6) - size / 2, size, size)).join(""));
