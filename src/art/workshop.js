// The character workshop: the room, its stones, and a character drawn from its strokes with each part in its own colour.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape } from "./kit.js";

const WOOD = "#B9794A", DARK = "#8A5A3A", LIGHT = "#D9A56C", SH = "#2B1238";
const svg = (view, b, extra = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" ${extra}>${b}</svg>`;
export const PART = ["#D8432F", "#2C76B8"]; // first part, second part

// strokes: from public/strokes; split: how many of them are the first part; show: which parts to draw
const inks = (strokes, split, show, colours) => strokes.map((d, i) => { const k = i < split ? 0 : 1; return show[k] ? `<path d="${d}" fill="${colours[k]}"/>` : ""; }).join("");
export const built = ({ strokes }, split, { show = [true, true], colours = PART } = {}) => svg("0 0 1024 1024", `<g transform="translate(0 900) scale(1 -1)">${inks(strokes, split, show, colours)}</g>`);
// where one part sits in a character drawn `size` wide
export function boxOf({ medians }, split, k, size) {
  const pts = medians.filter((_, i) => (i < split ? 0 : 1) === k).flat(), xs = pts.map((p) => p[0]), ys = pts.map((p) => 900 - p[1]), z = size / 1024, x = Math.min(...xs), y = Math.min(...ys);
  return { x: x * z, y: y * z, w: (Math.max(...xs) - x) * z, h: (Math.max(...ys) - y) * z };
}
// one part by itself, big enough to fill a stone
export function partArt({ strokes, medians }, split, k, colour = INK) {
  const { x, y, w, h } = boxOf({ medians }, split, k, 1024), side = Math.max(w, h, 420) + 130;
  return svg(`${x + w / 2 - side / 2} ${y + h / 2 - side / 2} ${side} ${side}`, `<g transform="translate(0 900) scale(1 -1)">${inks(strokes, split, [k === 0, k === 1], [colour, colour])}</g>`);
}
export const stone = (c = "#C9D1D6") => svg("0 0 150 150", ell(75, 142, 62, 8, SH, 0.22) + shape("M22 14 Q75 2 126 12 Q146 16 144 44 Q150 84 140 122 Q136 142 108 140 Q64 148 28 138 Q8 134 10 104 Q2 60 8 36 Q10 18 22 14 Z", c, flat("M120 0 Q132 80 100 150 H160 V0 Z M0 118 Q80 136 160 112 V160 H0 Z", SH, 0.12) + ell(46, 26, 26, 7, "#fff", 0.55) + line("M20 96 l12 8 M126 34 l8 12", "#8C98A2", 3), 4.5));

export function workshop() {
  const brick = Array.from({ length: 14 }, (_, r) => Array.from({ length: 24 }, (_, i) => `<rect x="${-900 + i * 130 + (r % 2) * 65}" y="${-340 + r * 62}" width="124" height="56" rx="7" fill="${(i * 3 + r * 5) % 7 ? "#7C5A57" : "#8A6660"}"/>`).join("")).join("");
  const fire = `<g transform="translate(1010 520)">${shape("M-130 0 V-190 Q-130 -300 0 -300 Q130 -300 130 -190 V0 Z", "#A79C97", line("M-130 -120 H-86 M-130 -60 H-86 M130 -120 H86 M130 -60 H86 M-60 -284 L-46 -240 M60 -284 L46 -240 M0 -300 V-252", "#6E625F", 4), 5)}${shape("M-84 0 V-150 Q-84 -236 0 -236 Q84 -236 84 -150 V0 Z", "#3A2330", ell(0, -10, 110, 90, "#F2843A", 0.45), 5)}${path("M-56 0 C-76 -60 -30 -74 -34 -128 C-4 -108 2 -86 8 -72 C18 -92 18 -104 14 -122 C56 -92 70 -36 52 0 Z", "#F2843A", INK, 4)}${path("M-28 0 C-36 -32 -10 -40 -8 -70 C16 -50 36 -26 26 0 Z", "#FFD25A")}${path("M-150 -14 H150 V10 H-150 Z", "#8E827D", INK, 4.5)}</g>`;
  const rack = `<g transform="translate(74 0)">${path("M-40 74 H250 V90 H-40 Z", WOOD, INK, 4)}${[["M0 90 V170 M-22 170 H22", 0], ["M90 90 V180", 1], ["M180 90 V166", 2]].map(([d], i) => line(d, INK, 13) + line(d, i ? LIGHT : "#A9B3BE", 7)).join("")}${shape("M74 176 H106 L100 214 H80 Z", "#A9B3BE", "", 4)}${shape("M156 162 H204 V192 H156 Z", "#8C98A2", "", 4)}</g>`;
  const bench = path("M-900 566 H2100 V606 H-900 Z", LIGHT, INK, 5) + flat("M-900 606 H2100 V1700 H-900 Z", WOOD) + line("M-900 608 H2100", INK, 5) + Array.from({ length: 24 }, (_, i) => line(`M${-900 + i * 130} 610 V1700`, DARK, 4, 0.6)).join("") + line("M-900 584 H2100", "#F0CB98", 4);
  return svg("0 0 1180 820", `<rect x="-900" y="-900" width="3000" height="2600" fill="#5E4245"/>` + brick + ell(1010, 400, 420, 330, "#F2A24A", 0.16) + fire + bench, 'overflow="visible"');
}
// the frame a character is built in
export const frame = (state) => svg("-20 -20 440 440", shape("M-6 -6 H406 V406 H-6 Z", state === "done" ? "#FFE27A" : "#FFFBEC", state === "done" ? "" : line("M200 0 V400 M0 200 H400", "#E08A78", 3, 0.7) + line("M0 0 L400 400 M400 0 L0 400", "#E08A78", 2, 0.35), 0) + path("M-6 -6 H406 V406 H-6 Z", "none", INK, 24) + path("M-6 -6 H406 V406 H-6 Z", "none", state === "done" ? GOLD : WOOD, 14) + [[-6, -6], [406, -6], [-6, 406], [406, 406]].map(([x, y]) => oval(x, y, 13, 13, GOLD, 4)).join(""));
export const stamp = (t) => svg("0 0 100 100", `<g transform="rotate(-8 50 50)">${path("M10 10 H90 V90 H10 Z", RED, INK, 4)}${path("M18 18 H82 V82 H18 Z", "none", CREAM, 3)}<text x="50" y="68" text-anchor="middle" font-size="50" font-weight="700" fill="${CREAM}" font-family="LXGW WenKai, Kaiti SC, sans-serif">${t}</text></g>`);
