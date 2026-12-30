// Story corner: the bookshelf, the covers, and the pictures in the books.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape, use, cloud } from "./kit.js";
import { petOf } from "./pets.js";
import { bee, hero, parent, sister } from "./chars.js";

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

const plain = (look) => ({ ...look, weapon: "none" });
const words = (t, x, y, size, fill = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="700" fill="${fill}" font-family="LXGW WenKai, Kaiti SC, KaiTi, sans-serif">${t}</text>`;
const GREY = [["#C3CFD9", "#A9B8C6", "#93A5B4"], "#6F8698"];
const sky = (c = "#A6DDEB") => `<rect width="560" height="560" fill="${c}"/>`;
const hill = (y, c, bend = 50) => path(`M-10 ${y} Q280 ${y - bend * 2} 570 ${y} V570 H-10 Z`, c, INK, 4);

// --- the flying fish. up: its fins are spread like wings
const fish = (x, y, s, { turn = 0, up, glad } = {}) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">${up ? path("M10 -12 C0 -64 -34 -84 -62 -80 C-56 -52 -44 -30 -20 -10 Z", "#FFE9B8", INK, 4) : ""}${path("M-54 0 L-94 -32 Q-84 0 -94 32 Z", "#E07F2C", INK, 4)}${shape("M70 0 C40 -50 -34 -48 -62 0 C-34 48 40 50 70 0 Z", "#F2A63B", flat("M70 0 C40 50 -34 48 -62 0 Q0 26 70 0 Z", "#E07F2C"), 4)}${up ? path("M8 -10 C10 -70 -14 -96 -44 -98 C-42 -64 -34 -34 -16 -8 Z", CREAM, INK, 4) : path("M4 4 C-6 24 -22 30 -34 28 C-32 14 -24 4 -12 0 Z", "#FFE9B8", INK, 3.4)}${oval(38, -10, 10, 11, "#fff", 3)}${ell(41, -9, 5, 6, INK)}${line(glad ? "M44 12 Q54 22 62 8" : "M46 14 Q54 18 60 10", INK, 4)}</g>`;
export const bird = (x, y, s, mirror) => `<g transform="translate(${x} ${y}) scale(${mirror ? -s : s} ${s})">${path("M-44 4 L-84 -12 L-78 6 L-88 20 Z", "#2F7D9A", INK, 4)}${path("M-6 -10 C-26 -60 -58 -74 -80 -70 C-72 -40 -50 -8 -18 6 Z", "#8CC9D8", INK, 4)}${shape("M-52 6 C-34 -26 0 -34 22 -34 C46 -36 62 -18 58 2 C54 30 10 42 -18 32 C-34 28 -46 18 -52 6 Z", "#4FA8C6", flat("M58 2 C54 30 10 42 -18 32 C10 26 36 14 40 0 Z", CREAM), 4)}${path("M54 -14 L78 -6 L55 4 Z", "#F2B63D", INK, 3.4)}${oval(36, -14, 7, 8, "#fff", 2.6)}${ell(38, -13, 3.6, 4.6, INK)}${path("M2 -8 C-6 -62 -34 -86 -58 -88 C-56 -54 -40 -14 -14 6 Z", "#6FBAD0", INK, 4)}</g>`;
const river = (y = 330) => `${flat(`M0 ${y} Q35 ${y - 16} 70 ${y} T140 ${y} T210 ${y} T280 ${y} T350 ${y} T420 ${y} T490 ${y} T560 ${y} V560 H0 Z`, "#4FA8C6")}${line(`M0 ${y} Q35 ${y - 16} 70 ${y} T140 ${y} T210 ${y} T280 ${y} T350 ${y} T420 ${y} T490 ${y} T560 ${y}`, "#EAF6FA", 6)}${line(`M60 ${y + 80} q20 -10 40 0 t40 0 M360 ${y + 60} q20 -10 40 0 t40 0 M250 ${y + 170} q20 -10 40 0 t40 0`, "#8CD0E4", 5)}`;
const weed = (x) => line(`M${x} 560 q-22 -34 0 -60 t0 -56 M${x + 26} 560 q18 -30 0 -50 t2 -40`, "#2F7A5C", 9);
const drops = (list) => list.map(([x, y, s]) => path(`M${x} ${y - 14 * s} C${x + 10 * s} ${y} ${x + 9 * s} ${y + 10 * s} ${x} ${y + 10 * s} C${x - 9 * s} ${y + 10 * s} ${x - 10 * s} ${y} ${x} ${y - 14 * s} Z`, "#CFF0FA", INK, 3)).join("");
const banks = () => hill(330, "#8CC98A", 40);

// --- the buns
const bun = (x, y, s = 1, bite) => `<g transform="translate(${x} ${y}) scale(${s})">${shape(bite ? "M-44 0 C-45 -10 -44 -18 -40 -25 Q-22 -24 -24 -38 Q-10 -40 -12 -56 L0 -66 C14 -54 48 -40 44 0 Z" : "M-44 0 C-48 -40 -14 -54 0 -66 C14 -54 48 -40 44 0 Z", "#FFF9EA", flat("M44 0 C46 -30 30 -44 14 -54 C30 -30 28 -12 16 0 Z", "#EADDBE") + (bite ? flat("M-34 -6 q14 -26 26 -34 l6 14 q-10 18 -20 22 z", "#76BB84") : line("M0 -62 V-46 M-8 -56 Q-12 -48 -18 -44 M8 -56 Q12 -48 18 -44", "#D9C49A", 4)), 4)}</g>`;
const table = (things) => `${path("M70 470 V570 M490 470 V570", "none", INK, 30)}${path("M70 470 V570 M490 470 V570", "none", "#A8602F", 20)}${path("M20 430 H540 V474 H20 Z", "#C98048", INK, 5)}${line("M40 452 H520", "#A8602F", 4)}${path("M170 408 H410 L388 432 H192 Z", "#8CC0CF", INK, 4)}${things}`;
const mark = (t, x, y, size = 80) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="${size}" fill="${RED}" stroke="#fff" stroke-width="10" paint-order="stroke">${t}</text>`;

// --- the tiger king
const king = (mood, x, feet, w) => stand(petOf({ id: "tiger" }).draw(mood), x, feet, w) + `<g transform="translate(${x} ${feet - w * 0.98}) scale(${w / 170})">${path("M-34 0 L-42 -40 L-18 -20 L0 -48 L18 -20 L42 -40 L34 0 Q0 12 -34 0 Z", "#FFD23F", INK, 4)}${ell(0, -8, 6, 6, RED)}</g>`;
const sheet = (x, y, s, t, extra = "") => `<g transform="translate(${x} ${y}) scale(${s})">${path("M-70 -70 H70 V70 H-70 Z", "#fff", INK, 5)}${line("M0 -66 V66 M-66 0 H66", "#E08A78", 2.5, 0.8)}${words(t, 0, 42, 116)}${extra}</g>`;
const woods = () => sky("#CDEBDD") + hill(330, "#9AD0A0", 60) + hill(430, "#76BB84", 26) + [[40, 420], [84, 390], [500, 410], [540, 440]].map(([x, y]) => line(`M${x} ${y} V-10`, INK, 19) + line(`M${x} ${y} V-10`, "#5FA05A", 13) + line(`M${x - 7} ${y - 90} h14 M${x - 7} ${y - 190} h14 M${x - 7} ${y - 290} h14`, INK, 3)).join("");

// --- the seaside. shell: legs and eyes come out when it walks
const shellArt = (x, y, s, alive) => `<g transform="translate(${x} ${y}) scale(${s})">${alive ? line("M-34 -8 L-58 14 M-18 -4 L-32 20 M18 -4 L30 20 M34 -8 L56 14", INK, 12) + line("M-34 -8 L-58 14 M-18 -4 L-32 20 M18 -4 L30 20 M34 -8 L56 14", "#E0653F", 7) + line("M44 -34 L58 -62 M56 -30 L76 -54", INK, 8) + oval(58, -66, 10, 11, "#fff", 3) + oval(78, -58, 10, 11, "#fff", 3) + ell(60, -65, 5, 6, INK) + ell(80, -57, 5, 6, INK) + shape("M36 -40 C58 -46 74 -34 70 -16 C62 -4 44 -4 34 -10 Z", "#F08A5A", line("M50 -18 Q58 -12 64 -20", INK, 3), 4) : ""}${shape("M-46 0 C-66 -46 -34 -86 0 -86 C34 -86 66 -46 46 0 Q0 16 -46 0 Z", "#F4A6B0", flat("M46 0 C66 -46 34 -86 0 -86 C30 -60 34 -26 20 6 Z", "#E07F92", 0.8) + line("M0 -80 V4 M-22 -74 L-28 2 M22 -74 L28 2", "#A8505E", 4), 4)}</g>`;
const beach = () => sky() + ell(470, 82, 40, 40, "#FFD23F") + cloud(110, 90, 0.7) + river(230) + shape("M-10 350 Q120 326 280 346 Q440 366 570 340 V570 H-10 Z", "#F3DCA2", line("M60 430 q12 -6 24 0 M400 470 q12 -6 24 0 M240 520 q12 -6 24 0", "#D9B870", 4), 4);

// --- the rainbow
const arcs = (x, y, k) => [[230, RED], [208, "#F2A63B"], [186, "#F6D860"], [164, "#76BB84"], [142, "#4C9DC4"], [120, "#8F74C6"]].map(([r, c]) => path(`M${x - r * k} ${y} A${r * k} ${r * k} 0 0 1 ${x + r * k} ${y}`, "none", c, 23 * k)).join("");
const ant = (x, feet, s) => `<g transform="translate(${x} ${feet}) scale(${s})">${line("M-34 -26 L-52 0 M-20 -24 L-24 0 M14 -26 L14 0 M30 -30 L46 0", INK, 8)}${oval(-44, -44, 36, 27, "#8E4A3A", 4)}${oval(0, -46, 23, 20, "#A85A44", 4)}${line("M30 -98 Q26 -122 12 -126 M52 -98 Q60 -122 74 -122", INK, 6)}${ell(12, -127, 7, 7, INK)}${ell(75, -122, 7, 7, INK)}${oval(40, -72, 37, 34, "#A85A44", 4)}${oval(30, -76, 8, 10, "#fff", 2.6)}${oval(56, -76, 8, 10, "#fff", 2.6)}${ell(32, -75, 4.4, 6, INK)}${ell(58, -75, 4.4, 6, INK)}${line("M34 -56 Q44 -46 54 -56", INK, 4)}</g>`;
export const face = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${line("M-26 -8 Q-18 -20 -10 -8 M10 -8 Q18 -20 26 -8", INK, 5)}${path("M-16 8 Q0 18 16 8 Q10 28 0 28 Q-10 28 -16 8 Z", "#8E2B2B", INK, 3)}${ell(-34, 8, 9, 6, "#EE6F5E", 0.5)}${ell(34, 8, 9, 6, "#EE6F5E", 0.5)}</g>`;
export const sun = (x, y, r) => Array.from({ length: 12 }, (_, i) => `<path transform="translate(${x} ${y}) rotate(${i * 30})" d="M-11 ${-r - 8} L0 ${-r - 32} L11 ${-r - 8} Z" fill="#F2A63B" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`).join("") + oval(x, y, r, r, "#FFD23F", 5) + face(x, y, r / 46);
const meadow = () => hill(430, "#8CC98A", 30) + hill(500, "#6FAF68", 12);

const PAGES = {
  cat: [
    (look) => room() + pane() + stand(hero(plain(look)), 340, 520, 250) + stand(cat(), 160, 526, 150),
    () => room() + door() + umbrella(210, 510, 1.05, use(cat(), -62, -138, 124)),
    (look) => room() + pane() + umbrella(380, 516, 0.88, use(cat("happy"), -66, -144, 132)) + stand(hero({ ...plain(look), pose: "attack" }), 134, 524, 230, true),
    (look) => room() + door(true) + umbrella(232, 522, 1.28, use(cat("happy"), -124, -114, 98) + use(hero({ ...plain(look), pose: "sit" }), 2, -136, 128)),
  ],
  fish: [
    () => sky() + cloud(430, 230, 0.6) + banks() + river() + weed(60) + weed(470) + fish(210, 450, 1) + bird(370, 120, 1),
    () => sky() + cloud(110, 110, 0.7) + banks() + fish(180, 320, 1.1, { turn: -32 }) + river(350) + weed(470) + bird(370, 170, 1.15, true),
    () => sky() + cloud(450, 120, 0.7) + banks() + river(390) + line("M110 390 Q130 270 200 230", "#EAF6FA", 9, 0.9) + drops([[90, 340, 1.2], [140, 312, 1], [66, 292, 0.8], [172, 360, 1.3], [210, 330, 0.9]]) + ell(120, 394, 64, 11, "#EAF6FA", 0.9) + fish(310, 180, 1.35, { turn: -22, up: true }),
    () => sky() + cloud(110, 400, 0.9) + cloud(440, 440, 1) + fish(190, 290, 1.3, { turn: -10, up: true, glad: true }) + bird(390, 150, 1.2, true) + hill(560, "#8CC98A", 26),
  ],
  bun: [
    (look) => room() + pane(true) + stand(parent(), 436, 476, 240) + stand(hero(plain(look)), 116, 490, 210) + table(bun(226, 414, 0.72) + bun(290, 414, 0.72) + bun(354, 414, 0.72)),
    (look) => room() + pane(true) + stand(hero({ ...plain(look), pose: "jump", sad: true }), 150, 470, 240) + mark("?", 330, 250) + mark("?", 392, 210, 56) + table(bun(236, 414, 0.72) + bun(354, 414, 0.72)),
    (look) => room() + pane(true) + stand(petOf({ id: "dog" }).draw("idle"), 400, 526, 200) + stand(hero({ ...plain(look), pose: "attack" }), 150, 526, 240, true) + mark("?", 300, 250),
    (look) => room() + door(true) + stand(parent(true), 384, 520, 230) + bun(312, 446, 0.72, true) + shape("M400 52 L520 24 V500 L400 436 Z", "#C98048", line("M420 84 L502 66 V230 L420 236 Z M420 266 L502 262 V450 L420 412 Z", "#A8602F", 5), 5) + ell(412, 262, 7, 9, GOLD) + stand(hero({ ...plain(look), pose: "attack" }), 110, 530, 200, true) + stand(petOf({ id: "dog" }).draw("happy"), 230, 544, 106),
  ],
  tiger: [
    (look) => woods() + king("idle", 380, 500, 230) + stand(hero(plain(look)), 160, 520, 230),
    (look) => woods() + sheet(150, 160, 1.1, "大") + sheet(390, 160, 1.1, "太") + king("happy", 390, 520, 200) + stand(hero(plain(look)), 160, 530, 210),
    (look) => woods() + sheet(370, 170, 1.5, "太", `<circle cx="-7" cy="36" r="21" fill="none" stroke="${RED}" stroke-width="6"/>`) + king("idle", 420, 530, 180) + stand(hero({ ...plain(look), pose: "attack" }), 150, 520, 230, true),
    (look) => woods() + path("M150 60 H410 V200 H150 Z", "#fff", INK, 5) + line("M280 62 V198", "#E08A78", 3) + words("大", 215, 172, 112) + words("王", 345, 172, 112) + king("happy", 380, 520, 230) + stand(hero({ ...plain(look), pose: "jump" }), 160, 526, 230),
  ],
  sea: [
    (look) => beach() + stand(parent(true), 150, 500, 220) + stand(sister({ pot: false }), 420, 526, 170) + stand(hero(plain(look)), 296, 534, 190),
    (look) => beach() + stand(hero({ ...plain(look), pose: "sit" }), 160, 520, 220) + stand(sister({ pot: false }), 430, 480, 190) + shellArt(294, 520, 1.2) + shellArt(420, 530, 0.4) + shellArt(82, 540, 0.42),
    (look) => beach() + stand(sister({ pot: false }), 120, 500, 190) + stand(hero({ ...plain(look), pose: "jump", }), 250, 470, 180) + line("M250 526 h-26 M262 546 h-34", "#C9A25E", 5) + shellArt(390, 520, 1.5, true),
    (look) => beach() + shellArt(400, 326, 0.95, true) + ell(400, 336, 74, 9, "#EAF6FA", 0.9) + stand(hero({ ...plain(look), pose: "jump" }), 230, 530, 210) + stand(sister({ pot: false }), 90, 520, 170),
  ],
  rainbow: [
    () => sky("#BFE4EE") + arcs(290, 420, 1) + cloud(90, 120, 0.8, ...GREY) + cloud(210, 70, 0.6, ...GREY) + drops([[70, 190, 0.8], [120, 210, 0.8], [96, 240, 0.7]]) + ell(480, 84, 38, 38, "#FFD23F") + meadow(),
    () => sky("#BFE4EE") + arcs(330, 400, 0.72) + meadow() + ant(170, 520, 1.35) + stand(bee(), 400, 510, 190),
    () => sky("#BFE4EE") + cloud(90, 150, 0.7) + arcs(420, 330, 0.36) + cloud(500, 336, 0.4) + hill(360, "#A8D8B0", 30) + hill(440, "#8CC98A", 30) + line("M30 470 Q90 380 150 420 T250 350", "#fff", 6, 0.9) + stand(bee(), 290, 420, 130),
    () => sky("#BFE4EE") + arcs(280, 440, 0.95) + sun(438, 110, 58) + cloud(116, 110, 1.1, ["#E3EEF5", "#C9DBE7", "#B3CAD9"], "#7F9AAE") + face(116, 112, 1) + drops([[70, 190, 1], [120, 206, 1], [164, 188, 1]]) + meadow() + ant(190, 530, 1) + stand(bee(), 370, 524, 130),
  ],
};
export const pagePicture = (id, i, look) => svg("0 0 560 560", PAGES[id][i](look));

const wave = (y, c) => flat(`M0 ${y} Q30 ${y - 22} 60 ${y} T120 ${y} T180 ${y} T240 ${y} V240 H0 Z`, c);
const COVERS = {
  cat: ["#5DB0C4", () => umbrella(120, 214, 0.62, use(cat(), -60, -134, 120))],
  fish: ["#8F74C6", () => cloud(66, 178, 0.6) + cloud(186, 66, 0.45) + fish(126, 128, 1.05, { turn: -12, up: true })],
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
