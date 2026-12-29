// The game's name written with a brush on a scroll, and the red seal, which is also the app icon (public/icon-*.png).
import { INK, GOLD, CREAM, RED, path, flat, ell, shape } from "./kit.js";
import { WEAPONS } from "./chars.js";
import { chars } from "./name.json"; // stroke data, same licence as public/strokes

const clamp = (x) => Math.min(1, Math.max(0, x)), ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, f = (n) => n.toFixed(1);
const svg = (body, box = "0 0 1180 820") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" overflow="visible">${body}</svg>`;
const g = (move, inside, o = 1) => `<g transform="${move}" opacity="${o}">${inside}</g>`;
const box = (x, y, size, inside) => g(`translate(${x} ${y}) scale(${size / 1024} ${-size / 1024}) translate(0 -900)`, inside);
const filled = (c, colour, w) => chars[c].strokes.map((d) => `<path d="${d}" fill="${colour}" stroke="${colour}" stroke-width="${w}" stroke-linejoin="round"/>`).join("");

const SIZE = 212, X0 = 166, Y0 = 268, BLACK = "#2B2036";
const PEN = [..."文武小侠"].flatMap((c, i) => chars[c].strokes.map((d, k) => ({ i, d, m: chars[c].medians[k] })));
export const STROKES = PEN.length;
const DRY = PEN.map((s) => box(X0 + s.i * SIZE, Y0, SIZE, `<path d="${s.d}" fill="${BLACK}"/>`));
// the point a share k along a stroke
function along(m, k) {
  const len = m.slice(1).map((p, i) => Math.hypot(p[0] - m[i][0], p[1] - m[i][1]));
  let left = k * len.reduce((a, b) => a + b, 0);
  for (let i = 0; i < len.length; i++) {
    if (left <= len[i]) return [0, 1].map((n) => m[i][n] + ((m[i + 1][n] - m[i][n]) * left) / len[i]);
    left -= len[i];
  }
  return m.at(-1);
}
export const scrollArt = () => svg(ell(590, 560, 470, 22, "#1B2B3A", 0.16) +
  shape("M120 212 H1060 V548 H120 Z", "#FFF9E8", flat("M120 212 H1060 V232 H120 Z M120 528 H1060 V548 H120 Z", "#E8C98C") + [0, 1, 2, 3].map((i) => path(`M${X0 + i * SIZE + 6} ${Y0 - 2} h${SIZE - 12} v${SIZE + 4} h${12 - SIZE} Z`, "none", "#EBD3AE", 3, 'stroke-dasharray="9 9"')).join(""), 5) +
  [88, 1060].map((x) => path(`M${x + 4} 172 H${x + 28} V588 H${x + 4} Z`, GOLD, INK, 5) + shape(`M${x} 196 H${x + 32} V564 H${x} Z`, RED, flat(`M${x + 20} 196 H${x + 34} V564 H${x + 20} Z`, "#8E2420", 0.5), 5)).join(""));
// drawn: strokes written so far, 2.5 = halfway through the third; after: seconds since the last one
export function writing(drawn, after = 0) {
  const n = Math.min(STROKES - 1, Math.floor(drawn)), k = drawn - n, cur = PEN[n], [mx, my] = along(cur.m, k), away = ease(after / 0.4), stamp = ease((after - 0.15) / 0.25);
  const wet = k >= 1 ? DRY[n] : box(X0 + cur.i * SIZE, Y0, SIZE, `<clipPath id="wet"><path d="${cur.d}"/></clipPath><path clip-path="url(#wet)" d="M${cur.m.map((p) => p.join(" ")).join(" L")}" pathLength="100" fill="none" stroke="${BLACK}" stroke-width="190" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(k * 100 + 1)} 300"/>`);
  return svg(DRY.slice(0, n).join("") + wet +
    (stamp > 0 ? g(`translate(1016 506) rotate(-6) scale(${(2 - stamp).toFixed(2)})`, path("M-26 -26 H26 V26 H-26 Z", "#D8322F", "#A8241F", 3) + box(-22, -22, 44, filled("侠", CREAM, 20)), Math.min(1, stamp * 2)) : "") +
    g(`translate(${f(X0 + cur.i * SIZE + (mx / 1024) * SIZE + 330 * away)} ${f(Y0 + ((900 - my) / 1024) * SIZE - 170 * away)}) rotate(${f(208 + 3 * Math.sin(drawn) - 14 * away)}) scale(1.75) translate(-5 154)`, WEAPONS.brush()));
}
// size: how much of the square the seal fills; smaller where a phone may cut the icon to a circle
export const sealIcon = (size = 1) => svg(`<rect width="512" height="512" fill="#CF3427"/>` + g(`translate(256 256) scale(${size}) translate(-256 -256)`, `<rect x="50" y="50" width="412" height="412" rx="22" fill="none" stroke="${CREAM}" stroke-width="18"/>` + box(60, 54, 392, filled("侠", CREAM, 34))), "0 0 512 512");
