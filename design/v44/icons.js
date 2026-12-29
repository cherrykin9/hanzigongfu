// Ideas for the app icon, each on a 512 square. Corners are rounded by the device.
import { INK, GOLD, CREAM, RED, path, line, flat, ell, shape, use } from "../../src/art/kit.js";
import { jiangshi, WEAPONS } from "../../src/art/chars.js";
import { redLantern } from "../../src/art/newyear.js";
import { gate } from "../../src/art/gates.js";
import { chars } from "../v43/name.json";
const glyph = (c, x, y, size, fill, edge, w = 0) => `<g transform="translate(${x} ${y}) scale(${size / 1024} ${-size / 1024}) translate(0 -900)">${chars[c].strokes.map((d) => `<path d="${d}" fill="${edge || fill}" stroke="${edge || fill}" stroke-width="${w}" stroke-linejoin="round"/>`).join("")}${edge ? chars[c].strokes.map((d) => `<path d="${d}" fill="${fill}"/>`).join("") : ""}</g>`;
const back = (c) => `<rect width="512" height="512" fill="${c}"/>`, g = (move, inside) => `<g transform="${move}">${inside}</g>`;
const sun = (c, o = 0.5) => ell(256, 256, 236, 236, c, o * 0.6) + ell(256, 256, 190, 190, c, o);
const brush = (x, y, turn, size) => g(`translate(${x} ${y}) rotate(${turn}) scale(${size}) translate(-5 154)`, WEAPONS.brush());
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${body}</svg>`;
export const ICONS = [
  ["write", "Brush and 文", svg(back("#FFF6DC") + line("M256 0 V512 M0 256 H512", "#EFCFA6", 7) + glyph("文", 14, 72, 400, "#2B2036", "", 30) + brush(338, 420, 208, 2.7))],
  ["seal", "Red seal", svg(back("#CF3427") + path("M42 42 H470 V470 H42 Z", "none", CREAM, 18) + glyph("侠", 52, 46, 408, CREAM, "", 34))],
  ["red", "Brush and 文, red", svg(back("#CF3427") + ell(256, 256, 218, 218, "#E8604A", 0.45) + glyph("文", 14, 72, 400, CREAM, "", 34) + brush(338, 420, 208, 2.7))],
  ["lantern", "Lantern", svg(back("#2F4F7F") + sun("#FFD977", 0.32) + use(redLantern(), 34, -92, 444) + glyph("文", 146, 88, 220, "#FFE9A6", INK, 70))],
  ["gate", "Gates", svg(back("#4FA9A6") + sun("#F8E6B0", 0.7) + use(gate("now"), -4, 18, 520))],
  ["foe", "Little demon", svg(back("#8A62C0") + sun("#F0D8FF", 0.4) + use(jiangshi(), -72, 28, 656))],
];
