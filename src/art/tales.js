// Story corner: the bookshelf, the covers, and the pictures in the books.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape, use, cloud } from "./kit.js";
import { petOf } from "./pets.js";
import { hero } from "./chars.js";

const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" preserveAspectRatio="xMidYMid slice" overflow="hidden">${body}</svg>`;
const stand = (art, x, feet, w, mirror) => use(art, x - w / 2, feet - w * 1.19, w, mirror);
const cat = (mood = "idle") => petOf({ id: "cat" }).draw(mood);

// an open umbrella; (x, y) is the foot of its handle
export const umbrella = (x, y, s = 1, front = "") => `<g transform="translate(${x} ${y}) scale(${s})">${path("M0 -150 V-14 Q0 8 20 8 Q38 8 38 -10", "none", INK, 17)}${path("M0 -150 V-14 Q0 8 20 8 Q38 8 38 -10", "none", "#B9774A", 10)}${front}` +
  shape("M-170 -130 C-166 -236 -86 -290 0 -290 C86 -290 166 -236 170 -130 Q142 -156 113 -132 Q85 -158 57 -132 Q28 -158 0 -132 Q-28 -158 -57 -132 Q-85 -158 -113 -132 Q-142 -156 -170 -130 Z", RED,
    flat("M-57 -132 C-58 -210 -30 -270 0 -290 C30 -270 58 -210 57 -132 Q28 -158 0 -132 Q-28 -158 -57 -132 Z M-170 -130 C-166 -236 -86 -290 0 -290 C-70 -262 -110 -200 -113 -132 Q-142 -156 -170 -130 Z M170 -130 C166 -236 86 -290 0 -290 C70 -262 110 -200 113 -132 Q142 -156 170 -130 Z", "#F2B63D") + ell(-96, -226, 12, 34, "#fff", 0.35), 5) + path("M0 -290 V-312", "none", INK, 10) + "</g>";

const rain = (n, [x0, y0, w, h]) => Array.from({ length: n }, (_, i) => { const x = x0 + ((i * 97) % w), y = y0 + ((i * 61) % h); return line(`M${x} ${y} l-7 26`, "#EAF6FA", 4, 0.9); }).join("");
const floor = (y = 430) => flat(`M0 ${y} H560 V560 H0 Z`, "#C98F54") + line(`M0 ${y} H560`, INK, 4) + line(`M0 ${y + 44} H560 M0 ${y + 92} H560`, "#A8703C", 3, 0.5);
const room = (sunny) => `<rect width="560" height="560" fill="#F6E3B8"/>${flat("M0 340 H560 V430 H0 Z", "#7DB8A4")}${line("M0 340 H560", INK, 3)}${floor()}`;
const pane = (sunny) => `<rect x="60" y="54" width="220" height="200" rx="14" fill="${sunny ? "#9ADBE8" : "#6F93A8"}" stroke="${INK}" stroke-width="5"/>` + (sunny ? ell(210, 114, 34, 34, "#FFD23F") + cloud(118, 176, 0.5) : cloud(120, 104, 0.6, ["#AEBCC8", "#93A5B4", "#7C90A1"], "#5F7486") + cloud(224, 92, 0.5, ["#AEBCC8", "#93A5B4", "#7C90A1"], "#5F7486") + rain(15, [82, 120, 190, 100])) +
  path("M170 54 V254 M60 154 H280", "none", INK, 13) + path("M170 54 V254 M60 154 H280", "none", "#B9774A", 7) + path("M60 54 H280 V254 H60 Z", "none", INK, 18) + path("M60 54 H280 V254 H60 Z", "none", "#B9774A", 11);
// the front door, open
const door = (sunny) => `<rect x="300" y="60" width="200" height="370" fill="${sunny ? "#9ADBE8" : "#6F93A8"}"/>${flat("M300 350 H500 V430 H300 Z", sunny ? "#7CC26B" : "#4F8068")}${sunny ? ell(430, 130, 40, 40, "#FFD23F") + cloud(360, 210, 0.5) : cloud(370, 110, 0.6, ["#AEBCC8", "#93A5B4", "#7C90A1"], "#5F7486") + rain(22, [312, 130, 180, 250])}` +
  path("M300 430 V60 H500 V430", "none", INK, 22) + path("M300 430 V60 H500 V430", "none", "#A8602F", 14);

export const PAGES = [
  (look) => room() + pane() + stand(hero({ ...look, weapon: "none" }), 340, 520, 250) + stand(cat(), 160, 526, 150),
  () => room() + door() + umbrella(210, 510, 1.05, use(cat(), -62, -138, 124)),
  (look) => room() + pane() + umbrella(400, 516, 0.92, use(cat("happy"), -66, -144, 132)) + stand(hero({ ...look, weapon: "none", pose: "attack" }), 128, 524, 230, true),
  (look) => room() + door(true) + umbrella(225, 522, 1.28, use(cat("happy"), -124, -112, 98) + use(hero({ ...look, weapon: "none", pose: "jump" }), 2, -146, 128)),
];
export const pagePicture = (i, look) => svg("0 0 560 560", PAGES[i](look));

const wave = (y, c) => flat(`M0 ${y} Q30 ${y - 22} 60 ${y} T120 ${y} T180 ${y} T240 ${y} V240 H0 Z`, c);
const COVERS = {
  cat: ["#5DB0C4", () => umbrella(120, 214, 0.62, use(cat(), -60, -134, 120))],
  fish: ["#8F74C6", () => cloud(66, 178, 0.6) + cloud(186, 66, 0.45) + `<g transform="translate(118 122) rotate(-12)">${shape("M-70 0 C-40 -50 34 -48 62 0 C34 48 -40 50 -70 0 Z", "#F2A63B", flat("M-70 0 C-40 50 34 48 62 0 Q0 26 -70 0 Z", "#E07F2C"), 4)}${path("M58 0 L96 -32 Q86 0 96 32 Z", "#E07F2C", INK, 4)}${path("M-10 -18 C-8 -74 34 -92 62 -84 C54 -58 44 -32 22 -14 Z", CREAM, INK, 4)}${oval(-40, -8, 9, 10, "#fff", 3)}${ell(-42, -7, 4, 5, INK)}</g>`],
  tiger: ["#E9C46A", () => [-1, 1].map((d) => oval(120 + d * 62, 66, 27, 27, "#F2A03C", 5) + ell(120 + d * 62, 68, 13, 13, "#F9C9B6")).join("") + shape("M120 44 C186 44 212 90 208 136 C204 190 168 212 120 212 C72 212 36 190 32 136 C28 90 54 44 120 44 Z", "#F2A03C", flat("M20 108 l44 12 l-40 14 Z M20 146 l42 8 l-34 18 Z M220 108 l-44 12 l40 14 Z M220 146 l-42 8 l34 18 Z", "#5A3A2E") + ell(120, 176, 48, 34, CREAM), 5) + line("M98 62 H142 M100 78 H140 M96 94 H144 M120 62 V94", "#5A3A2E", 8) + [-1, 1].map((d) => oval(120 + d * 36, 126, 12, 15, "#fff", 3) + ell(120 + d * 34, 128, 6, 8, INK)).join("") + path("M106 154 H134 L120 168 Z", "#8E2420", INK, 3) + line("M120 168 V178 M100 180 Q110 194 120 180 Q130 194 140 180", INK, 4)],
  bun: ["#76BB84", () => path("M34 190 H206 L190 218 H50 Z", "#B9774A", INK, 5) + shape("M44 190 C40 118 92 92 120 72 C148 92 200 118 196 190 Z", "#FFF9EA", flat("M196 190 C200 130 170 104 140 90 C172 130 168 170 150 190 Z", "#EADDBE") + line("M120 78 V112 M104 92 Q98 108 88 116 M136 92 Q142 108 152 116", "#D9C49A", 5), 5) + flat("M150 104 a24 24 0 1 0 50 26 l6 -40 z", "#76BB84") + path("M151 107 Q150 132 172 134 Q178 150 197 143", "none", INK, 5)],
  sea: ["#BDE6F0", () => ell(178, 60, 28, 28, "#FFD23F") + wave(118, "#4FA8C6") + wave(150, "#2F7D9A") + flat("M0 190 Q120 166 240 190 V240 H0 Z", "#F1D9A0") + path("M92 206 C80 176 100 158 120 158 C140 158 160 176 148 206 Q120 218 92 206 Z", "#F4A6A0", INK, 4) + line("M120 162 V208 M106 166 L102 206 M134 166 L138 206", INK, 3)],
  rainbow: ["#CFEBF7", () => [[96, "#D8432F"], [80, "#F2A63B"], [64, "#F6D860"], [48, "#76BB84"], [32, "#4C9DC4"]].map(([r, c]) => path(`M${120 - r} 176 A${r} ${r} 0 0 1 ${120 + r} 176`, "none", c, 17)).join("") + cloud(40, 190, 0.5) + cloud(200, 190, 0.5)],
};
export const cover = (id) => svg("0 0 240 240", `<rect width="240" height="240" fill="${COVERS[id][0]}"/>${COVERS[id][1]()}`);

// the small shelf on the living room wall
export function shelf() {
  const books = [[0, "#C2553A", 26, 92], [30, "#2F7D9A", 22, 80], [56, "#E8BE4A", 28, 98], [88, "#3E8A5A", 24, 84]], row = (x, y, list) => list.map(([dx, c, w, h]) => shape(`M${x + dx} ${y} V${y - h} H${x + dx + w} V${y} Z`, c, flat(`M${x + dx} ${y - h + 12} h${w} v8 h${-w} Z M${x + dx} ${y - 22} h${w} v6 h${-w} Z`, CREAM, 0.8), 3.4)).join("");
  return svg("0 0 200 270", path("M8 10 H192 V262 H8 Z", "#8A4E2A", INK, 5) + flat("M18 20 H182 V124 H18 Z M18 144 H182 V250 H18 Z", "#5D3B33") + row(26, 124, books) + row(100, 250, books.slice(0, 3)) + `<g transform="translate(142 124) rotate(9)">${row(0, 0, [[0, "#8F74C6", 22, 84]])}</g>` + stand(cat("asleep"), 60, 252, 74) + path("M8 124 H192 V142 H8 Z M4 248 H196 V266 H4 Z", "#B9774A", INK, 4));
}
