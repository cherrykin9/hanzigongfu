// The pictures of the friends' stories. Each is drawn from what he chose the day before: b = the second choice.
import { INK, RED, path, line, flat, ell, oval, shape, use, cloud } from "../../src/art/kit.js";
import { petOf } from "../../src/art/pets.js";
import { hero, panda, crane, monkey } from "../../src/art/chars.js";
import { bird, sun, face, umbrella } from "../../src/art/tales.js";

const W = 560, H = 380;
const at = (x, y, s, body, turn = 0) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">${body}</g>`;
const turned = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${-s} ${s})">${body}</g>`;
const stand = (art, x, feet, w, mirror) => use(art, x - w / 2, feet - w * 1.19, w, mirror);
const pet = (id, mood = "idle") => petOf({ id }).draw(mood);
const tears = (x, y, s = 1) => [-1, 1].map((d) => at(x + d * 20 * s, y, s, path("M0 -12 C9 2 9 12 0 12 C-9 12 -9 2 0 -12 Z", "#BFE6F6", INK, 3))).join("");
const mark = (t, x, y, size = 64) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Andika" font-weight="700" font-size="${size}" fill="${RED}" stroke="#fff" stroke-width="9" paint-order="stroke">${t}</text>`;
const note = (x, y, s = 1, c = "#7E57B8") => at(x, y, s, line("M8 0 V-40 Q20 -34 26 -22", INK, 9) + line("M8 0 V-40 Q20 -34 26 -22", c, 5) + oval(0, 2, 11, 8, c, 3));
const heart = (x, y, s = 1) => at(x, y, s, path("M0 16 C-34 -8 -18 -30 0 -14 C18 -30 34 -8 0 16 Z", "#EF6A5B", INK, 4));
const zzz = (x, y) => mark("z", x, y, 30) + mark("z", x + 22, y - 22, 40) + mark("z", x + 50, y - 50, 52);
const sky = (c = "#BFE3EC") => flat(`M0 0 H${W} V${H} H0 Z`, c);
const hill = (y, c, bend = 40) => path(`M-10 ${y} Q280 ${y - bend * 2} 570 ${y} V400 H-10 Z`, c, INK, 4);
const grass = (y = 300) => sky() + ell(486, 62, 32, 32, "#FFD23F") + cloud(96, 84, 0.6) + hill(y - 56, "#B5DDB0", 26) + hill(y, "#86C480", 8);
const tuft = (x, y, s = 1) => at(x, y, s, line("M-16 0 Q-18 -20 -26 -30 M0 0 V-40 M16 0 Q18 -20 26 -30", INK, 9) + line("M-16 0 Q-18 -20 -26 -30 M0 0 V-40 M16 0 Q18 -20 26 -30", "#4E9A52", 5));
const thought = (x, y, rx, ry, dots, body) => ell(x, y, rx + 3, ry + 3, INK) + dots.map(([a, b, r]) => ell(a, b, r + 3, r + 3, INK) + ell(a, b, r, r, "#fff")).join("") + ell(x, y, rx, ry, "#fff") + body;

// ---- 小鱼看海
const fish = (x, y, s, { flip = true, turn = 0, glad, eyes = 1 } = {}) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${flip ? -s : s} ${s})">${shape("M28 0 L62 -26 Q50 0 62 26 Z", "#D9702E", "", 4) + shape("M-52 0 Q-14 -40 34 0 Q-14 40 -52 0 Z", "#F2A03C", flat("M-52 0 Q-14 40 34 0 Q0 12 -52 0 Z", "#D9702E", 0.5), 4) + shape("M-8 -4 Q12 -14 16 4 Q6 14 -8 -4 Z", "#D9702E", "", 3)}` +
  (glad ? line("M-37 -6 Q-29 -16 -21 -6", INK, 4) : ell(-28, -7, 6.5 * eyes, 6.5 * eyes, INK) + ell(-30, -9, 2.2, 2.2, "#fff")) + (glad ? path("M-46 5 Q-36 16 -28 6 Z", "#8E2B2B", INK, 2.5) : line("M-44 7 Q-38 12 -30 9", INK, 3)) + `</g>`;
const waves = (y, c = "#BFE6EE") => [[60, 30], [220, 18], [400, 34], [140, 106], [330, 128], [470, 92]].map(([x, d]) => line(`M${x} ${y + d} q14 -10 28 0 t28 0`, c, 4)).join("");
const river = (y = 180) => path(`M-10 ${y} Q35 ${y - 12} 80 ${y} T170 ${y} T260 ${y} T350 ${y} T440 ${y} T530 ${y} T620 ${y} V400 H-10 Z`, "#4C9DBA", INK, 4) + flat(`M0 ${y + 84} Q280 ${y + 64} 560 ${y + 84} V400 H0 Z`, "#2F7594", 0.75) + waves(y);
const reeds = (x, b = 400) => [-14, 0, 14].map((d, i) => line(`M${x + d} ${b} Q${x + d * 2} ${b - 60} ${x + d * 2.6} ${b - 110 - i * 14}`, "#3F7F4A", 7)).join("");
const bank = (c) => sky(c) + hill(140, "#A8D8B0", 30) + hill(196, "#7CBB78", 14);
const drops = (x, y) => [[-60, -10, -30], [-30, -40, -10], [30, -44, 12], [62, -14, 32]].map(([a, b, r]) => at(x + a, y + b, 1, path("M0 -14 C10 0 9 10 0 10 C-9 10 -10 0 0 -14 Z", "#CFF0FA", INK, 3), r)).join("");
const stone = (x, y, s) => at(x, y, s, shape("M-92 40 C-104 -10 -66 -52 -8 -54 C56 -56 98 -16 94 40 Z", "#8E9BA8", flat("M-92 40 C-40 26 40 40 94 6 V60 H-92 Z", "#66747F", 0.7) + ell(-36, -26, 26, 10, "#fff", 0.25), 5));
const sea = () => sky("#BDE6F0") + sun(454, 80, 40) + cloud(110, 84, 0.7) + path("M-10 150 H570 V400 H-10 Z", "#3F8FC8", INK, 4) + flat("M0 250 Q280 230 560 250 V400 H0 Z", "#2B6FA6", 0.8) + waves(156, "#CFEAF6") + [[90, 176], [380, 200]].map(([x, y]) => path(`M${x} ${y} q26 -34 60 -12 q-22 -2 -20 16 Z`, "#EAF6FA", INK, 3)).join("");
const car = (x, y, s, rider = "") => at(x, y, s, `${path("M-60 -52 L-36 -100 H44 L66 -52 Z", "#CDEBF3", INK, 5)}${rider}${shape("M-120 -8 C-122 -44 -100 -54 -62 -56 H70 C106 -54 124 -40 122 -8 Z", "#D8432F", flat("M-124 -26 H126 V0 H-124 Z", "#8E2A20", 0.5) + ell(108, -36, 11, 9, "#FFE28A"), 5)}${[-66, 68].map((d) => oval(d, -6, 25, 25, "#3D3743", 5) + ell(d, -6, 10, 10, "#D5E0E8")).join("")}`);

// ---- 一粒豆子
const girl = (o = {}) => hero({ outfit: "blossom", lashes: true, brows: "soft", hairstyle: "buns", belt: "#E8BE4A", weapon: "none", headband: "white", pose: "idle", ...o });
const soil = (y = 200) => sky() + ell(486, 54, 30, 30, "#FFD23F") + cloud(100, 70, 0.6) + hill(y - 30, "#B5DDB0", 16) + path(`M-10 ${y} H570 V400 H-10 Z`, "#9A6440", INK, 4) + flat(`M0 ${y} H560 V${y + 20} H0 Z`, "#6FAF5E") + [[70, 60], [490, 74], [60, 140], [430, 150], [520, 134], [180, 160]].map(([x, d]) => oval(x, y + d, 13, 9, "#C79A6E", 3)).join("");
const bean = (x, y, s, mood = "", wear = "") => at(x, y, s, shape("M-34 6 C-40 -28 -4 -42 20 -30 C46 -16 40 30 10 34 C-2 36 -4 22 -12 22 C-22 24 -32 18 -34 6 Z", "#A9CF62", flat("M40 -20 C44 30 10 40 -12 26 C20 20 30 0 26 -30 Z", "#6E9A38", 0.55), 4) + wear +
  (mood === "glad" ? line("M-14 -8 Q-8 -16 -2 -8 M10 -8 Q16 -16 22 -8", INK, 4) + path("M-6 2 Q4 14 14 2 Z", "#8E2B2B", INK, 2.5) : mood === "cross" ? ell(-8, -6, 4, 5, INK) + ell(16, -6, 4, 5, INK) + line("M-16 -18 L-4 -13 M26 -18 L12 -13", INK, 3.5) + line("M-3 10 Q4 4 11 10", INK, 3.5) : line("M-14 -7 Q-8 -1 -2 -7 M10 -7 Q16 -1 22 -7", INK, 4)));
const coat = path("M-38 4 Q2 22 42 0 L44 34 Q4 52 -34 32 Z", RED, INK, 4) + line("M4 14 V42", INK, 3) + ell(-4, 26, 3, 3, "#FFD23F") + ell(12, 26, 3, 3, "#FFD23F") + path("M-24 -26 Q0 -72 32 -28 Z", "#2C6FB8", INK, 4) + ell(4, -56, 8, 8, "#fff");
const leaf = (x, y, s, turn) => at(x, y, s, shape("M0 0 C16 -34 56 -36 78 -8 C54 18 20 18 0 0 Z", "#7CC26B", line("M4 -1 Q36 -14 70 -8", "#3F7F4A", 3), 4), turn);
// n: how many pairs of leaves. The stalk stands at (x, y)
const plant = (x, y, n, more = "") => { const top = y - 34 - n * 40; return line(`M${x} ${y} Q${x - 10} ${(y + top) / 2} ${x} ${top}`, INK, 13) + line(`M${x} ${y} Q${x - 10} ${(y + top) / 2} ${x} ${top}`, "#5FA05A", 8) + Array.from({ length: n }, (_, i) => leaf(x - 2, y - 40 - i * 40, 0.95 - i * 0.07, -14) + `<g transform="translate(${2 * x - 4} 0) scale(-1 1)">${leaf(x - 2, y - 52 - i * 40, 0.95 - i * 0.07, -14)}</g>`).join("") + leaf(x, top + 4, 0.6, -70) + more; };
const bug = (x, y, s, mood = "") => at(x, y, s, [66, 44, 22].map((d, i) => oval(d, 2 - (i % 2) * 7, 16, 16, i % 2 ? "#F6D860" : "#F2A63B", 4)).join("") + line("M-8 -18 Q-14 -34 -24 -36 M8 -20 Q12 -36 22 -38", INK, 4) + ell(-25, -37, 5, 5, RED) + ell(23, -39, 5, 5, RED) + oval(0, 0, 23, 22, "#F6D860", 4) + (mood === "asleep" ? line("M-13 -3 Q-8 3 -3 -3 M5 -3 Q10 3 15 -3", INK, 3.5) : mood === "glad" ? line("M-13 -2 Q-8 -10 -3 -2 M5 -2 Q10 -10 15 -2", INK, 3.5) : ell(-8, -3, 4, 5, INK) + ell(9, -3, 4, 5, INK)) + path("M-6 7 Q1 15 8 7 Z", "#8E2B2B", INK, 2.5));
const can = (x, y, s) => at(x, y, s, line("M34 -20 C78 -34 78 26 34 16", INK, 13) + line("M34 -20 C78 -34 78 26 34 16", "#2C6FB8", 7) + path("M-34 4 L-78 -34 L-88 -26 L-36 24 Z", "#2C6FB8", INK, 4) + path("M-38 -32 H38 L32 38 H-32 Z", "#4C9DC4", INK, 4) + path("M-96 -22 L-72 -46 L-66 -38 L-90 -16 Z", "#E8BE4A", INK, 3.5), -16);
const flower = (x, y, s) => at(x, y, s, [0, 72, 144, 216, 288].map((a) => `<ellipse transform="rotate(${a})" cx="0" cy="-15" rx="10" ry="14" fill="#F7B7C5" stroke="${INK}" stroke-width="3"/>`).join("") + oval(0, 0, 8, 8, "#FFD23F", 3));
const pod = (x, y, s, turn = 0) => at(x, y, s, shape("M0 -46 C20 -30 20 34 0 50 C-20 34 -20 -30 0 -46 Z", "#7CC26B", ell(0, -20, 9, 9, "#A9CF62") + ell(0, 2, 10, 10, "#A9CF62") + ell(0, 25, 9, 9, "#A9CF62"), 4), turn);
const bowl = (x, y, s = 1) => at(x, y, s, ell(0, -12, 30, 8, INK) + ell(0, -12, 26, 5, "#D9C06A") + path("M-32 -12 H32 Q28 20 0 20 Q-28 20 -32 -12 Z", "#F6F1E0", INK, 4) + line("M-26 -2 H26", "#2C6FB8", 4));
const pot = (x, y) => at(x, y, 1, line("M-20 -66 q-10 -16 0 -30 M4 -70 q-10 -16 0 -30 M28 -66 q-10 -16 0 -30", "#fff", 6, 0.9) + path("M-66 -44 H-84 V-26 H-64 M66 -44 H84 V-26 H64", "none", INK, 7) + ell(0, -48, 70, 14, INK) + ell(0, -48, 64, 10, "#D9C06A") + [[-30, -48], [0, -45], [28, -50]].map(([a, b]) => ell(a, b, 8, 5, "#8DB84A")).join("") + path("M-70 -48 Q-66 20 -44 20 H44 Q66 20 70 -48 Q0 -26 -70 -48 Z", "#8E4A3A", INK, 5));

// ---- 竹子不见了
const stalk = (x, y, h, w = 15) => path(`M${x - w / 2} ${y} V${y - h} H${x + w / 2} V${y} Z`, "#7DB85A", INK, 4) + Array.from({ length: Math.floor(h / 44) }, (_, i) => line(`M${x - w / 2} ${y - 34 - i * 44} H${x + w / 2}`, INK, 3)).join("") + at(x, y - h + 12, 0.5, path("M0 0 C18 -26 48 -30 70 -20 C52 2 24 10 0 0 Z", "#4E9A52", INK, 5) + path("M0 0 C-16 -28 -42 -34 -62 -26 C-48 -4 -24 8 0 0 Z", "#4E9A52", INK, 5));
const fallen = (list) => list.map(([x, y, r]) => at(x, y, 0.55, path("M-36 0 C-14 -20 18 -18 40 0 C16 16 -14 16 -36 0 Z", "#4E9A52", INK, 6) + line("M-26 0 H28", "#A8D47A", 4), r)).join("");
const bed = (x, y, s, mood) => at(x, y, s, path("M-150 40 V-86 Q-150 -100 -136 -100 H-122 Q-108 -100 -108 -86 V40 Z", "#A8602F", INK, 5) + path("M120 40 V-40 Q134 -54 150 -40 V40 Z", "#A8602F", INK, 5) + path("M-108 -20 H122 V26 H-108 Z", "#C98048", INK, 5) + path("M-104 -46 Q-104 -56 -90 -56 H112 Q122 -56 122 -44 V-14 H-104 Z", "#F6F1E0", INK, 4) + path("M-24 -58 H122 V2 Q48 14 -24 2 Z", "#2E7F86", INK, 4) + shape("M-98 -52 Q-104 -78 -70 -78 Q-34 -78 -40 -50 Q-68 -42 -98 -52 Z", "#fff", "", 4) + (mood ? at(50, -26, 0.95, line("M-26 -6 Q-18 2 -10 -6 M10 -6 Q18 2 26 -6", "#fff", 5) + line("M-10 12 H10", "#fff", 5)) : ""));
const room = () => sky("#F6E3B8") + path("M-10 284 H570 V400 H-10 Z", "#C98F54", INK, 4) + line("M0 324 H560 M0 356 H560", "#A8703C", 3, 0.5);
const door = (x) => path(`M${x} 284 V70 Q${x + 60} 30 ${x + 120} 70 V284 Z`, "#BFE3EC", INK, 5) + flat(`M${x + 3} 230 Q${x + 60} 206 ${x + 117} 230 V282 H${x + 3} Z`, "#86C480") + path(`M${x} 284 V70 Q${x + 60} 30 ${x + 120} 70 V284`, "none", INK, 16) + path(`M${x} 284 V70 Q${x + 60} 30 ${x + 120} 70 V284`, "none", "#A8602F", 9);
const ball = (x, y, s = 1) => at(x, y, s, shape("M0 -34 A34 34 0 1 1 -0.1 -34 Z", RED, flat("M-40 -10 Q0 10 40 -10 V10 Q0 30 -40 10 Z", "#FFF6DC") + ell(-12, -18, 9, 5, "#fff", 0.6), 4));
const brook = (dx = 0) => sky() + cloud(110, 70, 0.6) + hill(170, "#A8D8B0", 24) + hill(214, "#86C480", 6) + `<g transform="translate(${dx} 0)">${path("M300 206 C260 260 330 300 290 400 H570 V212 Q440 196 300 206 Z", "#4C9DBA", INK, 4)}</g>` + [[360, 240], [450, 262], [340, 322], [470, 340]].map(([x, y]) => line(`M${x + dx * 0.6} ${y} q12 -8 24 0 t24 0`, "#BFE6EE", 4)).join("");
const bubble = (x, y, w, h, tail, body) => path(`M${x} ${y + 20} Q${x} ${y} ${x + 20} ${y} H${x + w - 20} Q${x + w} ${y} ${x + w} ${y + 20} V${y + h - 20} Q${x + w} ${y + h} ${x + w - 20} ${y + h} H${x + tail + 26} L${x + tail - 6} ${y + h + 26} L${x + tail} ${y + h} H${x + 20} Q${x} ${y + h} ${x} ${y + h - 20} Z`, "#fff", INK, 4) + body;

// ---- 怕高的小鸟: Crane as a chick, with Crane's red cap and green scarf. up: wings spread
const chick = (x, y, s, { mood = "", up, turn = 0 } = {}) => at(x, y, s, line("M-14 38 V58 M14 38 V58 M-24 58 H-6 M6 58 H24", INK, 6) + (up ? [-1, 1].map((d) => `<g transform="scale(${d} 1)">${shape("M28 4 C52 -40 92 -52 118 -44 C112 -26 104 -20 96 -16 C98 -4 86 4 78 4 C76 16 52 24 32 20 Z", "#fff", flat("M96 -60 H130 V10 H76 Z", "#4A4658", 0.9), 4)}</g>`).join("") : "") +
  shape("M-46 4 C-48 -44 -26 -66 0 -66 C26 -66 48 -44 46 4 C46 34 24 44 0 44 C-24 44 -46 34 -46 4 Z", "#fff", flat("M20 -70 C60 -40 50 30 0 50 H60 V-70 Z", "#8FA9BC", 0.25) + flat("M-40 -70 H40 V-46 Q0 -28 -40 -46 Z", RED), 4) + line("M0 -66 Q-4 -82 -14 -86 M2 -66 Q8 -82 18 -80", INK, 5) +
  path("M-42 12 Q0 32 42 12 L42 24 Q0 44 -42 24 Z", "#2E8F8A", INK, 3.5) + (up ? "" : [-1, 1].map((d) => `<g transform="scale(${d} 1)">${path("M42 -4 C60 6 60 26 44 32 C38 20 38 8 42 -4 Z", "#fff", INK, 4)}</g>`).join("")) +
  (mood === "glad" ? line("M-26 -16 Q-18 -28 -10 -16 M10 -16 Q18 -28 26 -16", INK, 5) : ell(-17, -18, 7, 9, INK) + ell(17, -18, 7, 9, INK) + ell(-19, -21, 2.6, 3, "#fff") + ell(15, -21, 2.6, 3, "#fff")) + (mood === "scared" ? line("M-28 -34 L-12 -38 M28 -34 L12 -38", INK, 4) : "") + ell(-31, -4, 7, 4.5, "#EE6F5E", 0.5) + ell(31, -4, 7, 4.5, "#EE6F5E", 0.5) + path("M-10 -8 Q0 -16 10 -8 L0 8 Z", "#F2A63B", INK, 3.5), turn);
const flying = (x, y, s) => at(x, y, s, line("M-60 10 L-128 26 M-60 16 L-124 36", INK, 5) + path("M4 -8 C-6 -60 -40 -92 -74 -96 L-60 -72 L-76 -70 L-54 -48 L-62 -42 C-48 -20 -30 -4 -10 4 Z", "#DCE6EC", INK, 4) + shape("M-70 14 C-40 -16 10 -22 40 -8 C62 -8 84 -34 104 -40 C114 -48 130 -44 128 -32 C126 -24 116 -24 108 -26 C92 -14 74 18 44 22 C4 34 -40 30 -70 14 Z", "#fff", flat("M-74 0 H-34 V34 H-74 Z", "#4A4658") + ell(116, -42, 14, 7, RED), 4) + path("M126 -36 L152 -32 L126 -27 Z", "#F2A63B", INK, 3) + ell(117, -33, 2.8, 2.8, INK) + shape("M22 -4 C24 -58 2 -98 -30 -112 L-24 -86 L-42 -88 L-28 -62 L-40 -58 C-34 -30 -18 -6 2 6 Z", "#fff", flat("M-50 -120 H6 L-14 -50 H-50 Z", "#4A4658", 0.9), 4));
const peaks = () => sky("#CDEAF0") + path("M-40 380 L110 60 L230 300 L330 150 L470 380 Z", "#A3CDC7", INK, 4) + flat("M110 60 L78 128 L104 116 L122 134 L146 130 Z", "#fff");
const ledge = (x, y) => path(`M${x} ${y} Q${x + 90} ${y - 16} 580 ${y - 6} V400 H${x + 40} Q${x + 10} ${y + 70} ${x} ${y} Z`, "#7C9A72", INK, 4) + flat(`M${x + 6} ${y + 14} Q${x + 100} ${y + 2} 560 ${y + 8} V${y + 24} Q${x + 100} ${y + 20} ${x + 14} ${y + 34} Z`, "#A8D47A", 0.7);
const puff = (x, y, s, mirror) => (mirror ? turned : at)(x, y, s, line("M0 0 H90 Q124 -2 120 -28 Q112 -48 92 -36 M-10 22 H130 Q160 24 154 48 Q144 64 126 54 M20 -22 H64", "#fff", 8));
const plane = (x, y, s, rider = "") => at(x, y, s, path("M-120 -8 L-168 -64 L-136 -66 L-82 -24 Z", "#D8432F", INK, 5) + shape("M-140 0 C-130 -40 -60 -52 30 -50 C100 -48 142 -22 142 4 C142 34 90 46 20 46 C-60 46 -130 34 -140 0 Z", "#F6F1E0", flat("M-150 16 H150 V60 H-150 Z", "#4C9DC4", 0.8), 5) + [-66, -22].map((d) => oval(d, -16, 13, 13, "#9ADBE8", 4)).join("") + rider + path("M-30 22 L-84 82 L-46 84 L34 26 Z", "#D8432F", INK, 5) + at(104, 0, 0.8, face(0, 0, 1)));
const steps = [[120, 330, 0.5], [260, 330, 0.8], [430, 330, 1.15]];
const training = (extra = "") => grass(306) + extra + steps.map(([x, y, s]) => stone(x, y - 40 * s, s)).join("");
const windy = () => sky("#B5CFDA") + cloud(90, 70, 0.8, ["#D5DEE6", "#BAC8D4", "#A2B4C2"], "#6F8698") + cloud(400, 54, 0.6, ["#D5DEE6", "#BAC8D4", "#A2B4C2"], "#6F8698") + hill(258, "#9CCB9A", 26) + hill(314, "#78B373", 8) + puff(40, 150, 0.9) + puff(330, 190, 0.7);
const rabbit = (mood, x, feet, w) => stand(pet("rabbit", mood), x, feet, w);

export const PICS = {
  // Grandpa
  river: () => bank() + river() + reeds(50) + reeds(516) + fish(280, 280, 1.5),
  dream: () => bank() + river() + thought(392, 98, 140, 82, [[262, 176, 14], [236, 204, 8]], `<g transform="translate(392 98)">${path("M-112 14 Q-84 -4 -56 14 T0 14 T56 14 T112 14 Q92 62 0 72 Q-92 62 -112 14 Z", "#3F8FC8", INK, 3)}${ell(64, -34, 20, 20, "#FFC94A")}</g>` + fish(384, 128, 0.7, { glad: true })) + fish(170, 280, 1.5),
  how: () => bank() + river() + reeds(50) + fish(200, 284, 1.5) + mark("?", 292, 232) + path("M416 176 H432 V310 H416 Z", "#A87B3A", INK, 4) + path("M356 106 H486 L522 134 L486 162 H356 Z", "#E8C27A", INK, 4) + `<text x="430" y="147" text-anchor="middle" font-size="36" font-weight="700" fill="${INK}" font-family="'LXGW WenKai','Kaiti SC',KaiTi,serif">大海</text>`,
  follow: () => bank() + river() + reeds(40) + [[330, 226], [400, 256], [340, 330]].map(([x, y]) => line(`M${x} ${y} h70 M${x + 50} ${y - 15} l22 15 l-22 15`, "#fff", 8)).join("") + fish(190, 280, 1.5, { glad: true }),
  fishcar: () => grass(300) + car(280, 330, 1.35, fish(8, -72, 0.74, { eyes: 1.25 })) + line("M60 290 H100 M46 312 H92", "#fff", 7) + mark("?", 452, 120) + mark("!", 484, 120),
  swim: (b) => b ? bank() + car(96, 176, 0.62) + river(210) + line("M150 128 Q280 20 356 176", "#fff", 7, 0.9) + fish(330, 150, 1.25, { turn: 52 }) + drops(370, 226) : bank() + river() + reeds(500) + line("M40 268 H96 M30 294 H84", "#BFE6EE", 7) + fish(230, 280, 1.5, { glad: true }),
  hungry: () => bank("#F7C98B") + ell(440, 96, 40, 40, "#F2803C") + river(170) + reeds(60) + fish(300, 270, 1.6, { turn: 8 }) + thought(150, 90, 78, 52, [[236, 160, 12], [256, 186, 7]], at(150, 98, 0.9, path("M-44 -6 H44 Q38 30 0 30 Q-38 30 -44 -6 Z", "#F6F1E0", INK, 4) + line("M20 -14 L48 -44 M30 -10 L60 -36", INK, 5))) ,
  birdcomes: () => bank() + cloud(80, 60, 0.5) + bird(320, 104, 1.5, true) + river(226) + fish(170, 320, 1.2, { eyes: 1.35 }) + mark("!", 250, 296, 52),
  hide: () => bank() + bird(360, 92, 1.3) + mark("?", 500, 80, 56) + river(190) + at(200, 296, 1.5, shape("M-104 44 C-116 -20 -66 -58 -8 -60 C56 -62 108 -20 104 44 H70 C70 -4 -22 -10 -26 44 Z", "#8E9BA8", ell(-46, -34, 26, 10, "#fff", 0.25), 4)) + flat("M162 362 C168 288 304 282 304 362 Z", "#1F4C68") + fish(244, 334, 1.05, { eyes: 1.3 }) + reeds(500),
  friends: () => bank() + bird(330, 116, 1.5, true) + river(230) + fish(180, 280, 1.4, { turn: -24, glad: true }) + heart(200, 160, 1) + heart(150, 110, 0.7) + drops(170, 336),
  onward: (b) => bank() + (b ? bird(330, 90, 1.25) : bird(470, 66, 0.65)) + river(190) + line("M40 288 H96 M30 314 H84", "#BFE6EE", 7) + fish(240, 292, 1.4, { glad: b }),
  wide: (b) => sky() + cloud(110, 70, 0.7) + hill(120, "#A8D8B0", 16) + (b ? bird(420, 70, 0.9) : "") + river(118) + waves(180) + fish(150, 262, 0.95) ,
  sea: (b) => sea() + (b ? bird(250, 84, 1, false) : "") + fish(230, 268, 1.35, { turn: -14 }) + mark("!", 330, 236),
  tell: (b) => sea() + (b ? bird(150, 80, 0.85, false) : "") + thought(392, 118, 122, 74, [[286, 192, 13], [262, 218, 8]], fish(366, 116, 1.05, { flip: false, glad: true }) + fish(446, 132, 0.6, { glad: true })) + fish(170, 282, 1.5, { turn: -10, glad: true }) + drops(180, 350),

  // Grandma
  onebean: () => grass(300) + stand(girl(), 200, 352, 236) + tuft(60, 340) + tuft(500, 346) + at(390, 170, 1, oval(0, 0, 82, 82, "#FFF6DC", 5)) + bean(388, 172, 1.4, "glad"),
  plantit: () => soil() + stand(girl({ pose: "sit" }), 150, 206, 158) + line("M280 208 V262 M262 244 L280 264 L298 244", "#fff", 7) + bean(280, 306, 1.05),
  wait: () => soil() + stand(girl({ pose: "sit" }), 150, 206, 158) + bean(280, 296, 1.05) + zzz(320, 270) + mark("?", 250, 90) + [0, 1, 2].map((i) => oval(340 + i * 56, 132, 22, 22, "#FFD23F", 4) + `<text x="${340 + i * 56}" y="141" text-anchor="middle" font-size="25" font-weight="700" font-family="Andika" fill="${INK}">${i + 1}</text>`).join(""),
  water: () => soil() + stand(girl({ pose: "attack" }), 440, 208, 160) + can(338, 92, 0.85) + [[258, 110], [246, 146], [270, 140], [252, 178], [276, 172]].map(([x, y]) => at(x, y, 0.8, path("M0 -14 C10 0 9 10 0 10 C-9 10 -10 0 0 -14 Z", "#BFE6F6", INK, 3))).join("") + flat("M220 222 Q262 214 304 222 L292 262 H232 Z", "#6B422A", 0.6) + bean(262, 304, 1.3, "glad"),
  beancoat: () => soil(150) + ell(282, 262, 124, 92, "#7A4C2E", 0.55) + bean(280, 270, 2, "cross", coat) + mark("!", 420, 250),
  sprout: (b) => soil() + stand(girl({ pose: "jump" }), 120, 196, 150) + bean(320, 270, 0.7, "glad") + line("M316 244 V206", "#A9CF62", 7) + plant(316, 204, 1) + (b ? at(452, 190, 0.8, coat) : ""),
  leaves: () => soil(290) + plant(280, 292, 4) + bug(430, 276, 0.9),
  bugeats: () => soil(300) + plant(230, 302, 4) + bug(300, 184, 0.95) + ell(352, 214, 13, 9, "#BFE3EC") + ell(330, 218, 10, 8, "#BFE3EC") + stand(girl({ sad: true }), 470, 330, 170) + mark("?", 392, 110),
  bugmoves: () => grass(292) + [[60, 330], [130, 350], [250, 326], [430, 352], [510, 330], [340, 366], [200, 372]].map(([x, y]) => tuft(x, y, 1.5)).join("") + bug(270, 296, 1.7, "glad") + heart(330, 180) + heart(210, 196, 0.7),
  sing: () => soil(300) + plant(400, 302, 4) + bug(440, 160, 1.05, "glad") + stand(girl({ pose: "attack" }), 130, 336, 220, true) + note(238, 130, 1.2) + note(294, 92, 1, "#D8432F") + note(300, 172, 0.9, "#2E8F8A"),
  bugrests: (b) => b ? soil(300) + plant(280, 302, 4) + bug(326, 186, 1.05, "asleep") + zzz(330, 120) : grass(292) + [[60, 330], [130, 350], [400, 352], [510, 330], [200, 372]].map(([x, y]) => tuft(x, y, 1.5)).join("") + bug(230, 300, 1.6, "glad") + line("M206 316 Q190 300 180 270", "#4E9A52", 8) + plant(450, 296, 3),
  flowers: () => soil(300) + plant(280, 302, 5) + [[226, 236], [338, 214], [236, 150], [322, 128], [282, 56]].map(([x, y]) => flower(x, y, 1)).join("") + pod(196, 186, 0.8, 12) + pod(364, 262, 0.85, -10) + pod(360, 164, 0.7, -12) + stand(girl({ pose: "jump" }), 90, 326, 150),
  soup: () => grass(300) + stand(panda(), 106, 300, 176) + stand(monkey(), 452, 296, 170) + stand(girl({ pose: "jump" }), 280, 254, 164) + path("M10 296 H550 V324 H10 Z", "#C98048", INK, 5) + path("M44 324 V390 M516 324 V390", "none", INK, 22) + path("M44 324 V390 M516 324 V390", "none", "#A8602F", 13) + pot(280, 280) + bowl(110, 280) + bowl(452, 280),
  full: () => grass(300) + stand(panda(), 96, 336, 190) + stand(monkey(), 220, 340, 180) + stand(girl({ pose: "jump" }), 344, 330, 180) + stand(pet("cat", "happy"), 470, 344, 150) + [[96, 356], [220, 360], [344, 356], [470, 360]].map(([x, y]) => bowl(x, y, 0.75)).join("") + heart(160, 90) + heart(400, 80, 0.8) + bean(282, 70, 0.8, "glad"),

  // Panda
  gone: () => room() + bed(210, 270, 1.05) + stand(panda({ bamboo: false }), 420, 350, 210) + mark("?", 300, 110) + mark("!", 334, 110),
  trail: () => room() + door(390) + stand(panda({ bamboo: false }), 130, 340, 200) + fallen([[236, 338, 10], [290, 316, -24], [340, 336, 18], [388, 306, -14], [432, 290, 8], [470, 252, -20]]),
  walk: () => grass(290) + [40, 90, 500, 536].map((x, i) => stalk(x, 300 + (i % 2) * 14, 260)).join("") + stand(panda({ bamboo: false }), 210, 350, 200) + fallen([[320, 340, 10], [370, 318, -24], [420, 334, 18], [456, 306, -14], [130, 356, 12]]),
  askbed: () => room() + bed(360, 300, 1.2, true) + stand(panda({ bamboo: false }), 104, 346, 200) + bubble(170, 34, 130, 84, 30, mark("?", 235, 100)) + bubble(364, 60, 120, 72, 60, mark("…", 424, 108, 56)),
  brook: () => brook() + stand(panda({ bamboo: false }), 150, 344, 200) + fallen([[250, 340, 10], [56, 350, -20], [274, 296, -24], [248, 252, 14]]) + ball(450, 292, 0.8),
  kitten: () => brook() + stalk(262, 336, 92, 13) + stand(pet("cat", "asleep"), 180, 344, 170) + tears(180, 254, 0.9) + ball(450, 280, 1),
  longone: () => brook(100) + `<g transform="rotate(12 210 330)">${stalk(236, 350, 330, 16)}</g>` + stand(panda({ bamboo: false }), 150, 346, 200) + stand(pet("cat", "happy"), 320, 356, 120) + mark("!", 60, 110),
  drink: () => brook() + path("M300 206 C260 260 330 300 290 400 H570 V212 Q440 196 300 206 Z", "#B98F5C", INK, 4) + path("M326 262 C300 300 340 330 320 400 H570 V262 Q440 246 326 262 Z", "#4C9DBA", INK, 4) + ball(470, 290, 0.9) + stand(panda({ bamboo: false }), 150, 350, 220) + shape("M66 292 C62 226 236 226 234 292 C234 354 66 354 66 292 Z", "#FFFDF4", ell(150, 318, 70, 30, "#BFE6F6", 0.8) + flat("M190 220 H250 V360 H170 Q230 300 190 220 Z", "#8FA9BC", 0.2), 5) + line("M142 306 q8 8 16 0", INK, 3) + drops(420, 250),
  reach: () => brook(20) + ball(446, 214, 1) + `<g transform="rotate(68 170 290)">${stalk(170, 330, 300, 15)}</g>` + stand(panda({ bamboo: false }), 120, 346, 200) + stand(pet("cat", "happy"), 232, 358, 116),
  sorry: () => brook(140) + stand(panda(), 140, 346, 200) + stand(pet("cat"), 340, 350, 160) + ball(240, 340, 0.75) + stalk(60, 340, 150),
  promise: () => brook(160) + stand(panda(), 180, 346, 210) + stand(pet("cat", "happy"), 370, 352, 160) + ball(276, 342, 0.75) + heart(280, 130, 1.2),
  play: () => grass(296) + stalk(40, 316, 250) + stalk(520, 316, 270) + line("M170 150 Q280 20 392 160", "#fff", 6, 0.9) + ball(290, 82, 1) + stand(panda(), 150, 352, 200) + stand(pet("cat", "happy"), 410, 356, 170),

  // Crane
  mountain: () => peaks() + cloud(120, 250, 0.7) + ledge(250, 262) + chick(390, 216, 1.15),
  allfly: () => peaks() + flying(110, 100, 0.8) + flying(300, 76, 0.62) + flying(214, 176, 0.5) + ledge(300, 290) + chick(430, 240, 1.25, { mood: "scared" }) + line("M362 216 l-10 10 l10 10 M498 216 l10 10 l-10 10", INK, 4),
  hop: () => grass(300) + stone(190, 300, 1.05) + line("M210 216 Q300 120 366 226", "#fff", 7) + chick(346, 180, 1.15, { mood: "glad", up: true, turn: 8 }) + [["1", 80, 210], ["2", 124, 164], ["3", 176, 124]].map(([t, x, y]) => mark(t, x, y, 50)).join(""),
  plane: () => sky() + cloud(90, 310, 0.9) + cloud(450, 330, 1) + cloud(450, 60, 0.5) + plane(290, 200, 1.35, oval(28, -18, 25, 24, "#9ADBE8", 4) + chick(28, -10, 0.36)) ,
  higher: (b) => training(b ? plane(120, 150, 0.5) : "") + line("M130 262 Q180 180 236 238 M280 210 Q350 100 400 190", "#fff", 7) + chick(430, 170, 1, { mood: "glad" }),
  windy: () => windy() + at(400, 200, 0.62, umbrella(0, 0), 28) + rabbit("asleep", 170, 352, 190) + tears(170, 256, 1),
  howhelp: () => windy() + at(486, 130, 0.4, umbrella(0, 0), 28) + rabbit("asleep", 150, 352, 180) + tears(150, 262, 0.95) + chick(330, 296, 1.05) + mark("?", 396, 224),
  flyup: () => windy() + at(440, 170, 0.6, umbrella(0, 0), 24) + line("M150 330 Q170 260 214 220", "#fff", 8) + chick(256, 176, 1.15, { mood: "glad", up: true, turn: 14 }) + rabbit("idle", 80, 364, 120),
  callwind: () => windy() + puff(500, 250, 0.9, true) + at(420, 96, 0.34, umbrella(0, 0), 34) + line("M420 230 V130 M400 152 L420 128 L440 152", "#fff", 8) + chick(200, 292, 1.2, { mood: "scared" }) + bubble(236, 150, 74, 62, 14, mark("!", 273, 200, 48)),
  catch: () => sky() + cloud(80, 90, 0.7) + cloud(490, 230, 0.7) + hill(366, "#78B373", 8) + at(330, 250, 0.82, umbrella(0, 0), 10) + chick(250, 236, 1.25, { mood: "glad", up: true, turn: 6 }) + rabbit("happy", 90, 374, 100),
  shout: () => grass(300) + rabbit("happy", 150, 354, 200) + at(400, 300, 0.75, umbrella(0, 0), 8) + chick(340, 214, 1.05, { mood: "glad", up: true }) + mark("!", 240, 130),
  forgot: () => grass(300) + at(250, 350, 0.98, umbrella(0, 0)) + rabbit("happy", 178, 356, 140) + chick(330, 304, 1.05, { mood: "glad" }) + heart(456, 200),
  me: () => peaks() + ledge(-60, 320) + stand(crane(), 160, 360, 260) + thought(410, 128, 104, 92, [[290, 190, 13], [262, 206, 7]], chick(410, 134, 1.1, { mood: "glad" })),
};
export const picture = (id, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" overflow="hidden">${PICS[id](!!b)}</svg>`;
