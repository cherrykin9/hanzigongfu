// The pet's own room: what he can buy for it, the things to tidy, and its bath. Pieces stand on (0, 0); windows and pictures hang around it.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape, use } from "./kit.js";
import { board, window_ } from "./house.js";

const WOOD = "#C98F54", DARK = "#8A5A3A", LIGHT = "#E3B06A", GREEN = "#4F9A5B", SH = "#2B1238";
const box = (x, y, w, h, c, inside = "", r = 14) => shape(`M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`, c, inside, 4);
const leg = (x, h, w = 16) => path(`M${x - w / 2} 0 V${-h} H${x + w / 2} V0 Z`, DARK, INK, 3.4);
const paw = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${ell(0, 8, 13, 10, c)}${ell(-15, -5, 5, 7, c)}${ell(-5, -13, 5, 7, c)}${ell(6, -13, 5, 7, c)}${ell(16, -5, 5, 7, c)}</g>`;
const star = (x, y, r, c) => path(Array.from({ length: 10 }, (_, i) => { const a = (Math.PI * i) / 5, k = i % 2 ? r * 0.48 : r; return `${i ? "L" : "M"}${(x + k * Math.sin(a)).toFixed(1)} ${(y - k * Math.cos(a)).toFixed(1)}`; }).join("") + "Z", c, INK, 3);
const svg = (view, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" overflow="visible">${b}</svg>`;

// beds: the pet lies between the back and the front
const mat = (pet) => ell(0, 4, 128, 26, INK) + ell(0, 2, 124, 23, "#8CB8C9") + ell(0, -1, 104, 16, "#B9D8E2") + pet;
const smallBed = (pet) => shape("M-140 0 V-150 Q-140 -186 -106 -180 Q0 -214 106 -180 Q140 -186 140 -150 V0 Z", WOOD, line("M-112 -150 Q0 -184 112 -150", LIGHT, 6), 4) + paw(0, -138, 1.3, LIGHT) + pet + box(-126, -74, 252, 62, "#E98A7C", flat("M-130 -74 H130 V-54 H-130 Z", CREAM) + [-84, -28, 28, 84].map((x) => paw(x, -32, 0.7, "#F6C0B4")).join(""), 20) + box(-146, -36, 292, 38, WOOD, flat("M-150 -10 H150 V6 H-150 Z", SH, 0.18), 10);
const moonBed = (pet) => shape("M-132 -190 C-196 -96 -128 6 0 6 C128 6 196 -96 132 -190 C124 -112 72 -74 0 -74 C-72 -74 -124 -112 -132 -190 Z", "#F6C945", flat("M-150 -40 Q0 40 150 -40 V20 H-150 Z", "#D99A2C", 0.55) + ell(-120, -96, 9, 26, "#fff", 0.45), 4.5) + pet + shape("M-96 -52 Q0 -96 96 -52 Q72 -14 0 -12 Q-72 -14 -96 -52 Z", "#6E86C4", [[-54, -44], [0, -56], [54, -44]].map(([x, y]) => star(x, y, 11, "#FFF0B4")).join(""), 4) + star(-160, -206, 20, "#FFF0B4") + star(160, -222, 15, "#FFF0B4");

const ball = (r = 34) => shape(`M${-r} ${-r} A${r} ${r} 0 1 1 ${r} ${-r} A${r} ${r} 0 1 1 ${-r} ${-r} Z`, RED, flat(`M${-r} ${-r - 8} Q0 ${-r + 12} ${r} ${-r - 8} V${-r + 10} Q0 ${-r + 30} ${-r} ${-r + 10} Z`, CREAM) + ell(-r * 0.4, -r * 1.5, 8, 6, "#fff", 0.6), 4);
const car = () => shape("M-74 -18 V-42 Q-72 -52 -54 -52 L-34 -84 H22 L46 -52 Q74 -50 76 -34 V-18 Z", "#4C9DC4", flat("M-80 -30 H80 V-14 H-80 Z", "#2B6E94") + path("M-38 -54 L-24 -76 H-8 V-54 Z M2 -54 V-76 H18 L32 -54 Z", "#DDF1F6", INK, 3), 4) + [-40, 42].map((x) => oval(x, -17, 18, 17, "#4A3F4C", 4) + ell(x, -17, 7, 7, CREAM)).join("");
const flowers = () => shape("M-44 -58 H44 L34 0 H-34 Z", "#D9823B", flat("M10 -60 H50 V4 H6 Z", SH, 0.14), 4) + box(-52, -76, 104, 24, "#E99A55", "", 8) + [[-28, -140, "#F39AB4"], [30, -150, "#F6C945"], [0, -180, "#fff"]].map(([x, y, c]) => line(`M${x * 0.4} -76 Q${x * 0.3} ${y + 40} ${x} ${y}`, INK, 9) + line(`M${x * 0.4} -76 Q${x * 0.3} ${y + 40} ${x} ${y}`, GREEN, 4) + [0, 72, 144, 216, 288].map((a) => `<g transform="translate(${x} ${y}) rotate(${a})">${oval(0, -14, 9, 11, c, 2.6)}</g>`).join("") + oval(x, y, 7, 7, GOLD, 2.4)).join("");
const grass = () => [-40, -26, -12, 2, 16, 30, 42].map((x, i) => path(`M${x - 8} -58 Q${x + (i - 3) * 4} ${-100 - (i % 3) * 14} ${x + (i - 3) * 11} ${-134 - (i % 2) * 22} Q${x + (i - 3) * 6 + 10} -90 ${x + 8} -58 Z`, i % 2 ? "#6FBF73" : GREEN, INK, 3)).join("") + box(-62, -64, 124, 62, "#6FA8C9", paw(0, -30, 1.1, CREAM), 14);
const frame = (inside) => board(-112, -80, 224, 160, WOOD) + `<svg x="-96" y="-64" width="192" height="128" viewBox="-96 -64 192 128">${inside}</svg><rect x="-96" y="-64" width="192" height="128" fill="none" stroke="${INK}" stroke-width="3"/>`;
const fishPic = () => frame(flat("M-100 -70 H100 V70 H-100 Z", "#9BD3E4") + shape("M52 4 C26 -40 -30 -36 -50 4 C-30 42 26 44 52 4 Z", "#F2A63B", flat("M0 -40 q14 44 0 84 h16 q14 -44 0 -84 Z", CREAM), 4) + path("M-46 4 L-78 -22 Q-70 4 -78 30 Z", "#E07F2C", INK, 4) + oval(28, -8, 7, 8, "#fff", 2.6) + ell(30, -7, 3.4, 4.4, INK) + [[70, -30, 6], [78, -46, 4]].map(([x, y, r]) => oval(x, y, r, r, "#DDF1F6", 2.4)).join(""));
const sunPic = () => frame(flat("M-100 -70 H100 V70 H-100 Z", "#F9E3B0") + Array.from({ length: 10 }, (_, i) => `<g transform="rotate(${i * 36})">${path("M-8 -40 L0 -56 L8 -40 Z", "#F2A63B", INK, 2.6)}</g>`).join("") + oval(0, 0, 34, 34, "#FFD23F", 4) + line("M-16 -4 Q-11 -11 -6 -4 M6 -4 Q11 -11 16 -4 M-11 9 Q0 20 11 9", INK, 3.4) + flat("M-100 50 Q0 34 100 50 V70 H-100 Z", "#8CC98A"));
const roundWindow = (time) => window_(time, [0, 0, 92]);
const curtain = (d) => shape(`M${d * 122} -112 H${d * 30} Q${d * 44} -20 ${d * 98} 20 L${d * 92} 96 H${d * 130} Z`, "#E98A9C", line(`M${d * 60} -112 Q${d * 74} -30 ${d * 108} 14 M${d * 94} -112 Q${d * 100} -30 ${d * 116} 10`, "#C2476E", 3) + flat(`M${d * 86} 8 H${d * 134} V24 H${d * 86} Z`, GOLD), 4);
const bigWindow = (time) => `<svg x="-100" y="-96" width="200" height="180" viewBox="-100 -96 200 180">${window_(time, [0, 0, 150]).replaceAll("moon-gate", "pet-window")}</svg>${path("M-100 -96 H100 V84 H-100 Z M0 -96 V84 M-100 -6 H100", "none", INK, 13)}${path("M-100 -96 H100 V84 H-100 Z M0 -96 V84 M-100 -6 H100", "none", WOOD, 7)}${curtain(-1)}${curtain(1)}${box(-136, -124, 272, 18, GOLD, "", 9)}`;
const leaves = (x, y, r, c = GREEN) => shape(`M${x - r} ${y} Q${x - r * 1.2} ${y - r * 0.7} ${x - r * 0.5} ${y - r * 0.7} Q${x - r * 0.3} ${y - r * 1.2} ${x + r * 0.2} ${y - r} Q${x + r * 0.9} ${y - r * 1.1} ${x + r * 0.8} ${y - r * 0.5} Q${x + r * 1.3} ${y - r * 0.2} ${x + r} ${y + 4} Q${x} ${y + r * 0.35} ${x - r} ${y} Z`, c, "", 4);
// climbing pieces: the pet sits on the ledge
const tree = (pet) => leaves(20, -300, 92, "#5FAE64") + path("M-24 0 C-14 -90 -30 -180 -6 -300 H34 C22 -200 30 -90 46 0 Z", DARK, INK, 4.4) + line("M4 -40 q8 -30 0 -60 M12 -150 q8 -30 2 -60", LIGHT, 4) + leaves(-60, -270, 52) + leaves(96, -276, 50) + pet + box(-128, -168, 190, 24, WOOD, "", 10) + line("M-100 -144 L-22 -96", INK, 13) + line("M-100 -144 L-22 -96", WOOD, 7) + box(30, -86, 104, 20, WOOD, "", 10) + box(-86, -14, 190, 18, GREEN, "", 9);
const rocks = (pet) => pet + shape("M-140 0 C-150 -56 -110 -72 -86 -74 C-84 -140 -40 -168 14 -164 C66 -160 78 -124 78 -84 C120 -84 146 -48 138 0 Z", "#A9B3BE", flat("M20 -170 C90 -150 90 -90 70 -60 C110 -60 140 -20 130 10 H190 V-170 Z", SH, 0.13) + line("M-86 -74 Q-50 -66 -40 -40 M78 -84 Q44 -78 34 -50 M-20 -120 q20 8 34 -2", "#6E7A88", 4) + ell(-40, -136, 22, 8, "#fff", 0.35), 4.5) + leaves(-116, -2, 26) + leaves(112, 0, 22);

export const PET_THINGS = [
  { spot: "pet-bed", id: "small", sits: [0, 170, -232], zh: "小 xiǎo|床 chuáng", en: "Little bed", cost: 800, draw: smallBed }, { spot: "pet-bed", id: "moon", sits: [0, 176, -238], zh: "月 yuè|亮 liang|床 chuáng", en: "Moon bed", cost: 1500, draw: moonBed },
  { spot: "pet-climb", id: "tree", sits: [-76, 116, -303], zh: "大 dà|树 shù", en: "Climbing tree", cost: 1200, draw: tree }, { spot: "pet-climb", id: "rocks", sits: [10, 136, -322], zh: "小 xiǎo|石 shí|山 shān", en: "Little rock hill", cost: 1000, draw: rocks },
  { spot: "pet-window", id: "round", zh: "圆 yuán|窗 chuāng", en: "Round window", cost: 800, draw: roundWindow }, { spot: "pet-window", id: "big", zh: "大 dà|窗 chuāng", en: "Big window", cost: 1000, draw: bigWindow },
  { spot: "pet-picture", id: "fish", zh: "小 xiǎo|鱼 yú|画 huà", en: "Fish picture", cost: 500, draw: fishPic }, { spot: "pet-picture", id: "sun", zh: "太 tài|阳 yáng|画 huà", en: "Sun picture", cost: 500, draw: sunPic },
  { spot: "pet-toy", id: "ball", zh: "红 hóng|球 qiú", en: "Red ball", cost: 400, draw: () => ball(40) }, { spot: "pet-toy", id: "car", zh: "小 xiǎo|车 chē", en: "Toy car", cost: 600, draw: car },
  { spot: "pet-plant", id: "flowers", zh: "小 xiǎo|花 huā", en: "Flowers", cost: 500, draw: flowers }, { spot: "pet-plant", id: "grass", zh: "小 xiǎo|草 cǎo", en: "Pot of grass", cost: 400, draw: grass },
];
const SPOT = { window: [214, 268], picture: [560, 232], climb: [980, 640], bed: [236, 672], plant: [470, 610], toy: [830, 752] };
const HOLE = { window: [-110, -110, 220, 220], picture: [-112, -80, 224, 160], climb: [-120, -290, 240, 290], bed: null, plant: [-62, -170, 124, 170], toy: [-66, -84, 132, 84] };
const VIEW = { window: "-150 -135 300 250", picture: "-130 -95 260 190", climb: "-190 -400 380 420", bed: "-200 -250 400 275", plant: "-120 -205 240 220", toy: "-90 -95 180 105" };
export const thingArt = (f) => svg(VIEW[f.spot.slice(4)], f.draw(f.spot === "pet-window" ? "day" : ""));
const wall = () => `<rect x="-900" y="-900" width="3000" height="1460" fill="#CFE6DC"/>` + Array.from({ length: 15 }, (_, i) => [130, 290, 430].map((y, k) => paw(-840 + i * 200 + (k % 2) * 100, y, 0.9, "#B4D6C8")).join("")).join("") + `<rect x="-900" y="500" width="3000" height="60" fill="#F7EBCB"/>` + line("M-900 500 H2100 M-900 560 H2100", INK, 4) + flat("M-900 562 H2100 V1720 H-900 Z", "#E0B27A") + [600, 650, 710, 780].map((y) => line(`M-900 ${y} H2100`, "#B98650", 3, 0.6)).join("");
const put = ([x, y], s) => `<g transform="translate(${x} ${y})">${s}</g>`;
// where each place is on the stage, to tap: [left, top, width, height]
export const HITS = Object.fromEntries(Object.entries(SPOT).map(([k, [x, y]]) => { const [dx, dy, w, h] = HOLE[k] || [-150, -200, 300, 214]; return ["pet-" + k, [x + dx, y + dy, w, h]]; }));
// inside: { bed or climb: the pet, drawn where it lies or sits }
export function petRoom(out, { time = "day", hint = true, inside = {} } = {}) {
  const piece = (spot) => { const f = PET_THINGS.find((t) => t.spot === "pet-" + spot && t.id === out["pet-" + spot]), h = HOLE[spot], [x, w, y] = f?.sits || [0, 150, -184], pet = inside[spot] ? use(inside[spot], x - w / 2, y, w) : ""; return put(SPOT[spot], f ? f.draw(spot === "window" ? time : pet) : !h ? mat(pet) : hint ? `<rect x="${h[0]}" y="${h[1]}" width="${h[2]}" height="${h[3]}" rx="18" fill="#FFF6DC" fill-opacity=".4" stroke="#7FA898" stroke-width="4" stroke-dasharray="13 11"/><text x="0" y="${h[1] + h[3] / 2 + 14}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="42" fill="#7FA898">?</text>` : ""); };
  return svg("0 0 1180 820", wall() + ["window", "picture", "climb", "plant", "bed", "toy"].map(piece).join(""));
}

// --- tidy up: a bed, a table and a box, and the places a thing can go
const tidyBed = leg(-150, 70, 18) + leg(150, 70, 18) + box(-172, -190, 34, 150, WOOD, "", 12) + box(-160, -112, 320, 50, "#E98A7C", flat("M-170 -112 H170 V-94 H-170 Z", CREAM) + [-70, 0, 70, 130].map((x) => paw(x, -76, 0.6, "#F6C0B4")).join(""), 16) + box(-166, -72, 332, 26, WOOD, "", 8) + box(-134, -136, 74, 34, CREAM, "", 14);
const tidyTable = leg(-96, 130, 18) + leg(96, 130, 18) + board(-128, -150, 256, 24, WOOD);
const tidyBox = (inside) => shape("M-92 -106 L-70 -128 H70 L92 -106 Z", "#7A4F2A", "", 4) + inside + box(-96, -108, 192, 108, "#D9A45C", flat("M-100 -12 H100 V4 H-100 Z", SH, 0.16) + line("M-96 -54 H96", "#A87436", 4), 8) + paw(0, -56, 1.7, CREAM);
export const PLACES = { "bed:on": [280, 508], "bed:under": [230, 640], "table:left": [448, 650], "table:on": [610, 490], "table:under": [610, 640], "table:right": [764, 650], "box:in": [900, 538], "box:behind": [900, 538], "box:front": [900, 748], "box:beside": [1068, 640] };
const book = `<g transform="rotate(-6)">${box(-40, -24, 80, 24, "#4C9DC4", flat("M-44 -8 H44 V-2 H-44 Z", CREAM), 5)}</g>`, fish = path("M-26 -28 L-52 -50 Q-44 -28 -52 -6 Z", "#E07F2C", INK, 4) + shape("M44 -28 C24 -62 -20 -60 -36 -28 C-20 2 24 4 44 -28 Z", "#F2A63B", flat("M-2 -64 q12 34 0 66 h12 q12 -34 0 -66 Z", CREAM), 4) + oval(24, -36, 6, 7, "#fff", 2.4) + ell(26, -35, 3, 4, INK);
export const THING = { ball: ball(30), book, fish, car: `<g transform="scale(.72)">${car()}</g>` };
const drawn = [["bed:on", "bed:under", "table:left", "table:on", "table:under", "table:right", "box:behind"], ["box:beside", "box:front"]]; // behind the box, and in front of it
export function tidyRoom(lies = {}) {
  const at = (p) => (lies[p] ? put(PLACES[p], THING[lies[p]]) : "");
  return svg("0 0 1180 820", wall() + put([560, 232], fishPic()) + put([214, 228], `<g transform="scale(.85)">${roundWindow("day")}</g>`) + put([230, 646], tidyBed) + put([610, 646], tidyTable) + drawn[0].map(at).join("") + put([900, 646], tidyBox(lies["box:in"] ? `<g transform="translate(0 -108)">${THING[lies["box:in"]]}</g>` : "")) + drawn[1].map(at).join(""));
}
export const thingIcon = (id) => svg("-60 -90 120 110", THING[id]);

// --- the bath. mud: what is still dirty; foam: what is being washed. A bird shows no ears, and its tail is behind it
const PART = { head: [126, 62], face: [160, 164], body: [92, 236] }, EAR = { dragon: [27, 87], tiger: [57, 72], rabbit: [79, 34], dog: [62, 58], cat: [62, 62] }, TAIL = { dragon: [210, 212], tiger: [208, 218], dog: [210, 214], cat: [208, 218] };
export const partsOf = (id) => ({ ...PART, ...(EAR[id] && { ear: EAR[id] }), ...(TAIL[id] && { tail: TAIL[id] }) });
export const onStage = ([x, y]) => [160 + 1.42 * x, 242 + 1.42 * y];
const splat = (x, y) => shape(`M${x - 18} ${y} C${x - 24} ${y - 14} ${x - 8} ${y - 20} ${x} ${y - 14} C${x + 12} ${y - 22} ${x + 24} ${y - 8} ${x + 17} ${y + 2} C${x + 22} ${y + 14} ${x + 4} ${y + 18} ${x - 2} ${y + 11} C${x - 14} ${y + 16} ${x - 24} ${y + 8} ${x - 18} ${y} Z`, "#8A6242", "", 2.6);
const bubble = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#F4FBFF" stroke="#7FB6CF" stroke-width="2.6"/>` + ell(x - r * 0.35, y - r * 0.35, r * 0.26, r * 0.2, "#fff");
export function bath(pet, { mud = [], foam, kind } = {}) {
  const PARTS = partsOf(kind), [fx, fy] = PARTS[foam] || [], marks = mud.map((m) => splat(...PARTS[m])).join("") + (foam ? [[-22, 4, 15], [18, 8, 16], [0, -14, 17], [-4, 14, 13], [26, -14, 10], [-30, -14, 9]].map(([x, y, r]) => bubble(fx + x, fy + y, r)).join("") : "");
  const tub = shape("M-250 -120 H250 C246 -30 220 0 180 0 H-180 C-220 0 -246 -30 -250 -120 Z", WOOD, [-170, -88, 0, 88, 170].map((x) => line(`M${x} -120 L${x * 0.82} 0`, DARK, 3, 0.6)).join("") + flat("M-260 -84 H260 V-64 H-260 Z M-260 -28 H260 V-12 H-260 Z", GOLD), 5);
  return svg("0 0 1180 820", wall() + put([330, 720], ell(0, -120, 246, 46, INK) + ell(0, -120, 240, 41, "#8FD0DC") + `<g transform="translate(-170 -478) scale(1.42)">${pet.replace("<svg ", '<svg width="240" height="300" ')}${marks}</g>` + [[-190, -128, 26], [-146, -112, 30], [-92, -102, 24], [96, -104, 26], [148, -114, 30], [194, -130, 24], [-40, -96, 20], [36, -96, 22]].map((q) => bubble(...q)).join("") + tub + [[-226, -300, 13], [226, -330, 17], [252, -270, 9], [-250, -240, 9]].map((q) => bubble(...q)).join("")));
}
export const brush = svg("-60 -50 120 100", box(-44, -20, 88, 36, "#F6C945", ell(-22, -4, 5, 4, "#D99A2C") + ell(6, 4, 6, 4, "#D99A2C") + ell(26, -6, 4, 4, "#D99A2C"), 14) + bubble(-40, -22, 11) + bubble(38, -26, 13) + bubble(14, -30, 9));
