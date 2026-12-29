// Three opening screens without the hero, on the 1180 x 820 stage. t = seconds since it began, done = 0..1 once the game is ready.
import { INK, GOLD, CREAM, RED, path, line, flat, ell, oval, shape, use } from "../../src/art/kit.js";
import { wideSky, cloudArt, raysArt, pagoda } from "../../src/art/scenes.js";
import { redLantern } from "../../src/art/newyear.js";
import { WEAPONS } from "../../src/art/chars.js";
import { chars } from "./name.json";

const NAME = [..."文武小侠"], clamp = (x) => Math.min(1, Math.max(0, x)), ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, f = (n) => n.toFixed(1);
const list = (n, make) => Array.from({ length: n }, (_, i) => make(i)).join("");
const g = (move, inside, o = 1) => `<g transform="${move}" opacity="${o}">${inside}</g>`;
const box = (x, y, size, inside) => g(`translate(${x} ${y}) scale(${size / 1024} ${-size / 1024}) translate(0 -900)`, inside);
const word = (cx, y, size, fill, edge, w = 90) => NAME.map((c, i) => box(cx + (i - 2) * size, y, size, chars[c].strokes.map((d) => `<path d="${d}" fill="${edge}" stroke="${edge}" stroke-width="${w}" stroke-linejoin="round"/>`).join("") + chars[c].strokes.map((d) => `<path d="${d}" fill="${fill}"/>`).join(""))).join("");
const sky = wideSky(), puff = cloudArt(), rays = raysArt(), lamp = redLantern();

// --- 1. the gates
const TILE = "#2E7F72", DARK = "#1D5A54", LIGHT = "#6DB3A0", RUST = "#B8352A";
const wall = (x, w) => shape(`M${x} 430 H${x + w} V704 H${x} Z`, "#E9B48A", flat(`M${x} 610 H${x + w} V704 H${x} Z`, "#B9775A") + list(Math.ceil(w / 70), (i) => line(`M${x + i * 70} 610 V657 M${x + 35 + i * 70} 657 V704`, "#8E5340", 3, 0.6)) + line(`M${x} 657 H${x + w}`, "#8E5340", 3, 0.6), 5) +
  shape(`M${x - 6} 384 H${x + w + 6} V438 H${x - 6} Z`, TILE, list(Math.ceil(w / 30), (i) => line(`M${x + i * 30} 384 V438`, DARK, 4) + `<circle cx="${x + 15 + i * 30}" cy="436" r="11" fill="${LIGHT}" stroke="${INK}" stroke-width="3"/>`), 5) + path(`M${x - 10} 370 H${x + w + 10} V390 H${x - 10} Z`, DARK, INK, 5);
const door = (open, right) => {
  const inside = shape("M0 322 H188 V700 H0 Z", "#C5362B", flat("M150 322 H190 V700 H150 Z", "#8E2420", 0.35) + line("M14 322 V700", "#F08468", 4, 0.6), 5) + list(5, (r) => list(3, (c) => `<circle cx="${34 + c * 46}" cy="${356 + r * 76}" r="11" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><circle cx="${31 + c * 46}" cy="${353 + r * 76}" r="3.5" fill="#FFF6DC"/>`)) +
    oval(158, 520, 21, 21, GOLD, 4) + `<circle cx="158" cy="546" r="19" fill="none" stroke="${INK}" stroke-width="11"/><circle cx="158" cy="546" r="19" fill="none" stroke="#F6D980" stroke-width="5"/>` + ell(151, 515, 3, 3, INK) + ell(165, 515, 3, 3, INK);
  const w = 1 - 0.82 * open;
  return g(right ? `translate(778 0) skewY(${f(-6 * open)}) scale(${-w} 1)` : `translate(402 0) skewY(${f(6 * open)}) scale(${w} 1)`, inside);
};
export function gates(t, done) {
  const open = ease(done), swing = (k) => 5 * Math.sin(t * 2 + k);
  return use(sky, 0, 0, 1180) + use(puff, 20, 90, 230) + use(puff, 930, 60, 240) + wall(-900, 1270) + wall(810, 1270) +
    shape("M402 320 H778 V704 H402 Z", "#FFE9A6", use(rays, 230, 160, 720) + ell(590, 520, 120 + 90 * open, 150 + 90 * open, "#FFFBE6", 0.9) + pagoda(590, 640, 190, 4, "#D8705A", "#FFF0CF") + path("M560 704 Q572 670 584 640 H598 Q612 670 626 704 Z", "#E9C58E", "none", 0) + use(puff, 380, 590, 190) + use(puff, 612, 596, 190), 5) +
    door(open, false) + door(open, true) +
    [[356, 46], [778, 46]].map(([x, w]) => shape(`M${x} 300 H${x + w} V704 H${x} Z`, RUST, flat(`M${x + 30} 300 H${x + 50} V704 H${x + 30} Z`, "#7E211C", 0.4), 5) + path(`M${x - 8} 676 H${x + w + 8} V708 H${x - 8} Z`, "#CFC4B2", INK, 5)).join("") +
    shape("M330 270 H850 V326 H330 Z", "#2F6F8F", list(9, (i) => oval(362 + i * 57, 298, 15, 12, i % 2 ? GOLD : "#7FC0B0", 3)), 5) +
    shape("M250 268 C300 250 330 214 352 168 H828 C850 214 880 250 930 268 C940 238 936 226 960 214 L972 258 C960 286 930 292 900 290 H280 C250 292 220 286 208 258 L220 214 C244 226 240 238 250 268 Z", TILE, list(24, (i) => line(`M${360 + i * 20} 168 L${270 + i * 28} 292`, DARK, 5)) + line("M250 282 H930", LIGHT, 10), 5) + path("M334 146 H846 V174 H334 Z", DARK, INK, 5) + path("M334 174 C306 160 306 124 330 112 C330 132 350 130 356 146 Z M846 174 C874 160 874 124 850 112 C850 132 830 130 824 146 Z", GOLD, INK, 4) +
    shape("M352 52 H828 V196 H352 Z", "#7E211C", flat("M352 160 H828 V196 H352 Z", "#4E1512", 0.4), 6) + path("M364 64 H816 V184 H364 Z", "none", GOLD, 6) + word(590, 71, 106, "#FFE48A", INK, 60) +
    [[290, 0], [890, 1.4]].map(([x, k]) => g(`rotate(${f(swing(k))} ${x} 288)`, [96, 74, 54].map((r) => ell(x, 350, r, r, "#FFE27A", 0.13)).join("") + use(lamp, x - 48, 284, 96))).join("") +
    shape("M-900 704 H2080 V1200 H-900 Z", "#D9A877", flat("M-900 704 H2080 V722 H-900 Z", "#FFE3B4", 0.6), 5) + path("M370 704 H810 L850 736 H330 Z", "#E9DCC6", INK, 5) + path("M330 736 H850 L892 772 H288 Z", "#D9C9AE", INK, 5);
}

// --- 2. the brush
const STROKES = NAME.flatMap((c, i) => chars[c].strokes.map((d, k) => ({ i, d, m: chars[c].medians[k] }))), SIZE = 212, X0 = 166, Y0 = 268, EACH = 0.1;
const along = (m, k) => { const len = m.slice(1).map((p, i) => Math.hypot(p[0] - m[i][0], p[1] - m[i][1])), all = len.reduce((a, b) => a + b, 0); let left = k * all; for (let i = 0; i < len.length; i++) { if (left <= len[i]) { const q = left / len[i]; return [m[i][0] + (m[i + 1][0] - m[i][0]) * q, m[i][1] + (m[i + 1][1] - m[i][1]) * q]; } left -= len[i]; } return m.at(-1); };
export const WRITE_S = STROKES.length * EACH;
export function brush(t, done) {
  const at = t / EACH, now = Math.min(STROKES.length - 1, Math.floor(at)), k = clamp((at - now) * 1.15), cur = STROKES[now], [mx, my] = along(cur.m, k), px = X0 + cur.i * SIZE + (mx / 1024) * SIZE, py = Y0 + ((900 - my) / 1024) * SIZE, off = ease((t - WRITE_S) / 0.4);
  const ink = STROKES.slice(0, now + 1).map((s, n) => box(X0 + s.i * SIZE, Y0, SIZE, n < now || k >= 1 ? `<path d="${s.d}" fill="#2B2036"/>` : `<clipPath id="nw${n}"><path d="${s.d}"/></clipPath><path clip-path="url(#nw${n})" d="M${s.m.map((p) => p.join(" ")).join(" L")}" pathLength="100" fill="none" stroke="#2B2036" stroke-width="190" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(k * 100 + 1)} 300"/>`)).join("");
  const stamp = ease((t - WRITE_S - 0.15) / 0.25);
  return use(sky, 0, 0, 1180) + use(puff, 10, 560, 260) + use(puff, 920, 110, 240) + ell(590, 560, 470, 22, "#1B2B3A", 0.16) +
    shape("M120 212 H1060 V548 H120 Z", "#FFF9E8", flat("M120 212 H1060 V232 H120 Z M120 528 H1060 V548 H120 Z", "#E8C98C") + list(4, (i) => path(`M${X0 + i * SIZE + 6} ${Y0 - 2} h${SIZE - 12} v${SIZE + 4} h${-(SIZE - 12)} Z`, "none", "#EBD3AE", 3, 'stroke-dasharray="9 9"')), 5) +
    [88, 1060].map((x) => path(`M${x + 4} 172 H${x + 28} V588 H${x + 4} Z`, GOLD, INK, 5) + shape(`M${x} 196 H${x + 32} V564 H${x} Z`, RED, flat(`M${x + 20} 196 H${x + 34} V564 H${x + 20} Z`, "#8E2420", 0.5), 5)).join("") + ink +
    (stamp > 0 ? g(`translate(1016 506) rotate(-6) scale(${f(20 - 10 * stamp)}) scale(.1)`, path("M-26 -26 H26 V26 H-26 Z", "#D8322F", "#A8241F", 3) + box(-22, -22, 44, chars["侠"].strokes.map((d) => `<path d="${d}" fill="#FFF6DC" stroke="#FFF6DC" stroke-width="20"/>`).join("")), Math.min(1, stamp * 2)) : "") +
    g(`translate(${f(px + 330 * off)} ${f(py - 170 * off)}) rotate(${f(208 + 3 * Math.sin(t * 9) - 14 * off)}) scale(1.75) translate(-5 154)`, WEAPONS.brush());
}

// --- 3. the crest
export const crest = (t = 0, plain) => (plain ? "" : list(24, (i) => g(`rotate(${f(i * 15 + t * 12)})`, path("M-15 -196 Q0 -238 15 -196 Z", GOLD, INK, 5)))) + oval(0, 0, 200, 200, GOLD, 8) + oval(0, 0, 178, 178, "#F6D980", 4) + shape("M-160 0 A160 160 0 1 1 160 0 A160 160 0 1 1 -160 0 Z", "#C5362B", ell(-50, -70, 130, 90, "#F08468", 0.35) + flat("M-170 60 C-90 20 -40 110 30 64 C80 34 120 70 170 40 V170 H-170 Z", "#8E2420", 0.45), 6) +
  g("rotate(-42) translate(0 60) scale(2.25 1.6)", WEAPONS.brush()) + g("rotate(42) translate(0 72) scale(2.3 1.75)", WEAPONS.sword());
export function badge(t, done) {
  const pop = 1 + 0.06 * Math.sin(clamp(done) * Math.PI), shine = ((t % 2.4) / 2.4) * 900 - 450;
  return use(sky, 0, 0, 1180) + g(`rotate(${f(t * 6)} 590 300)`, use(rays, 60, -230, 1060), 0.55) + use(puff, 20, 540, 280) + use(puff, 880, 520, 300) + ell(590, 556, 190, 16, "#1B2B3A", 0.14) +
    g(`translate(590 ${f(290 + 7 * Math.sin(t * 2.4))}) scale(${(1.08 * pop).toFixed(3)})`, crest(t) + `<clipPath id="disc"><circle r="200"/></clipPath><g clip-path="url(#disc)">${g(`translate(${f(shine)} 0) rotate(24)`, flat("M-26 -320 H26 V320 H-26 Z", "#fff", 0.45))}</g>`) +
    path("M214 520 L126 506 L160 568 L126 632 L268 640 Z M966 520 L1054 506 L1020 568 L1054 632 L912 640 Z", "#8E2420", INK, 6) + shape("M206 486 Q590 532 974 486 V622 Q590 668 206 622 Z", RED, flat("M206 594 Q590 640 974 594 V630 Q590 676 206 630 Z", "#8E2420", 0.45) + line("M206 502 Q590 548 974 502", "#F9A98A", 5), 6) + word(590, 510, 134, CREAM, INK, 80);
}
export const icon = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="-256 -256 512 512"><rect x="-256" y="-256" width="512" height="512" fill="#4FA9A6"/>${ell(0, 0, 250, 250, "#F8E6B0", 0.45)}${g("scale(1.12)", crest(0, true))}</svg>`;
