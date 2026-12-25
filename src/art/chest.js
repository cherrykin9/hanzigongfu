// The weekly treasure chest and its twelve zodiac seals.
import { INK, GOLD, CREAM, path, line, flat, ell, oval, shape } from "./kit.js";

const both = (s) => s + `<g transform="scale(-1 1)">${s}</g>`;
const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" overflow="visible">${body}</svg>`;

// --- chest: `locks` still shut (3 to 0), or open
const box = shape("M-88 -8 H88 L82 74 Q0 86 -82 74 Z", "#A65A34", flat("M-90 44 H90 V90 H-90 Z", "#8A4528", 0.7) + flat("M-62 -10 H-40 V84 H-62 Z M40 -10 H62 V84 H40 Z", GOLD) + line("M-90 20 H-62 M-40 20 H40 M62 20 H90 M-90 48 H-62 M-40 48 H40 M62 48 H90", "#7A3A22", 2.5), 4);
const lidShut = shape("M-94 -6 C-94 -62 -56 -76 0 -76 C56 -76 94 -62 94 -6 Q0 6 -94 -6 Z", "#C0683A", flat("M-96 -6 C-90 -36 -60 -44 0 -44 C60 -44 90 -36 96 -6 Z", "#A65A34") + flat("M-66 -80 H-42 V6 H-66 Z M42 -80 H66 V6 H42 Z", GOLD), 4);
const lidOpen = shape("M-90 -40 C-98 -96 -60 -128 0 -128 C60 -128 98 -96 90 -40 Q0 -26 -90 -40 Z", "#6E3520", flat("M-78 -44 C-82 -88 -54 -112 0 -112 C54 -112 82 -88 78 -44 Q0 -30 -78 -44 Z", "#4F2418") + flat("M-62 -130 H-44 V-30 H-62 Z M44 -130 H62 V-30 H44 Z", "#C99A35"), 4);
const lock = (x, on) => `<g transform="translate(${x} 14)">${on ? path("M-9 -8 V-18 A9 9 0 0 1 9 -18 V-8", "none", INK, 5) : path("M-9 -8 V-20 A9 9 0 0 1 8 -24", "none", INK, 5)}${path("M-15 -9 H15 V15 Q0 23 -15 15 Z", on ? "#E4672E" : "#7FC0A0", INK, 3)}${on ? ell(0, 0, 4, 4, INK) + line("M0 0 V9", INK, 3.5) : line("M-7 3 L-2 9 L8 -3", CREAM, 4)}</g>`;
export const chest = ({ locks = 3, open = false } = {}) => svg("-110 -140 220 230", open
  ? lidOpen + [150, 112, 76].map((r) => ell(0, -34, r * 0.72, r * 0.5, "#FFE27A", 0.3)).join("") + [[-52, -12], [-20, -20], [16, -22], [50, -12], [-34, -30], [32, -32], [0, -38]].map(([x, y]) => oval(x, y, 19, 13, GOLD, 3) + path(`M${x - 5} ${y - 4} H${x + 5} V${y + 4} H${x - 5} Z`, CREAM, INK, 2)).join("") + box
  : box + lidShut + [-30, 0, 30].map((x, i) => lock(x, i >= 3 - locks)).join(""));

const leaves = () => shape("M-120 12 C-136 -26 -104 -52 -78 -44 C-72 -84 -26 -98 -4 -72 C20 -104 74 -84 76 -46 C108 -52 134 -20 118 12 Q0 22 -120 12 Z", "#4F9A5C", flat("M-124 20 C-90 -20 -40 2 -10 -16 C30 -34 70 4 124 -14 V24 Z", "#3A7F4E") + line("M-84 -22 q10 -12 20 0 M-14 -46 q10 -12 20 0 M52 -28 q10 -12 20 0", "#8CCB7E", 4), 4) + [[-60, -10], [28, -24], [84, -4]].map(([x, y]) => ell(x, y, 6, 6, "#F0AE9C")).join("");
export const bush = () => svg("-130 -110 260 130", leaves());
// the chest peeping out from behind the bush, for the adventure; the ground is at y = 14
export const HIDDEN_SIZE = [260, 176];
export const hiddenChest = () => svg("-130 -152 260 176", `<g transform="translate(0 -84) scale(.8)">${box + lidShut}</g>` + leaves());

// --- zodiac seals, in their order
const eyes = (x = 15, y = -2, r = 5) => both(ell(x, y, r, r * 1.15, INK) + ell(x + 1.5, y - 2, r * 0.35, r * 0.35, "#fff")), blush = (y = 11, x = 24) => both(ell(x, y, 6, 4, "#F08A7A", 0.6));
const smile = (y) => line(`M-7 ${y} Q-3.5 ${y + 5} 0 ${y} Q3.5 ${y + 5} 7 ${y}`, INK, 2.6), nose = (y, c = INK) => ell(0, y, 4.5, 3.2, c);
const head = (c, inside = "", w = 34, h = 31) => shape(`M0 ${-h} C${w * 0.75} ${-h} ${w} ${-h * 0.5} ${w} 2 C${w} ${h * 0.75} ${w * 0.55} ${h} 0 ${h} C${-w * 0.55} ${h} ${-w} ${h * 0.75} ${-w} 2 C${-w} ${-h * 0.5} ${-w * 0.75} ${-h} 0 ${-h} Z`, c, inside);
const ear = (d, c, inner) => both(shape(d, c, inner));
const FACES = {
  rat: ear("M22 -40 A15 15 0 1 1 21 -39 Z", "#A7A3B8", ell(29, -26, 9, 9, "#F3B8B0")) + head("#B9B5C8", ell(0, 20, 19, 15, "#F1EDF4")) + eyes() + blush() + nose(10, "#E07A7A") + smile(15) + both(line("M16 14 L34 10 M16 18 L34 20", INK, 1.8)),
  ox: both(path("M18 -26 C24 -46 40 -44 42 -32 C38 -36 32 -32 30 -20 Z", CREAM)) + ear("M30 -16 C44 -22 50 -10 46 -2 C38 0 32 -4 30 -10 Z", "#8A5530", ell(41, -10, 5, 4, "#F0AE9C")) + head("#A5683C", flat("M-13 -34 H13 L6 -4 H-6 Z", "#F6E3C2")) + eyes(15, -4) + shape("M0 6 C18 4 26 12 24 21 C22 32 -22 32 -24 21 C-26 12 -18 4 0 6 Z", "#F3C9B0") + both(ell(9, 17, 3, 4, INK)) + line("M-6 25 Q0 28 6 25", INK, 2.4),
  tiger: ear("M14 -24 C16 -42 36 -40 34 -18 Z", "#F2A03C", ell(26, -27, 6, 6, "#FFF0CF")) + head("#F2A03C", ell(0, 22, 22, 16, "#FFF6E0") + line("M0 -32 V-18 M-9 -31 V-22 M9 -31 V-22", INK, 4) + both(line("M36 0 H26 M36 9 H27", INK, 4))) + line("M-6 -14 H6 M-4 -14 V-14", INK, 3) + eyes(15, 0) + nose(10) + smile(15) + blush(14, 25),
  rabbit: ear("M8 -24 C2 -60 24 -66 24 -40 C24 -32 22 -26 20 -20 Z", "#FFFDF4", flat("M12 -26 C8 -52 20 -56 19 -38 L17 -24 Z", "#F6B9B0")) + head("#FFFDF4") + eyes(14, 0) + blush() + nose(9, "#E98A86") + smile(14),
  dragon: both(path("M12 -26 C12 -42 20 -40 20 -54 C28 -46 26 -40 24 -36 C32 -40 36 -38 38 -46 C42 -32 32 -26 24 -20 Z", GOLD)) + both(shape("M28 -8 C44 -18 50 -6 44 0 C52 4 46 16 34 14 Z", "#E4672E")) + head("#3E9A74", ell(0, 24, 24, 15, "#BFE3B0") + flat("M-9 -34 L0 -14 L9 -34 Z", "#E8BE4A")) + eyes(15, -3) + both(ell(8, 10, 2.6, 3, INK) + line("M20 12 C34 8 36 24 48 18", "#C9892B", 3)) + smile(17) + blush(9, 25),
  snake: shape("M-40 34 C-52 14 -20 10 0 16 C24 10 52 16 40 34 C20 44 -20 44 -40 34 Z", "#6FAF4A", line("M-30 30 Q0 20 30 30", "#CFE59A", 5)) + `<g transform="translate(0 -12)">${head("#86C75A", ell(0, 20, 22, 13, "#E4F2B4") + flat("M0 -34 L10 -22 L0 -10 L-10 -22 Z", "#4F8F3A"), 31, 27)}${eyes(14, -2)}${both(ell(5, 9, 1.8, 2, INK))}${line("M-9 14 Q0 20 9 14", INK, 2.6)}${line("M0 18 V26 M0 26 L-4 31 M0 26 L4 31", "#D8432F", 3)}${blush(8, 22)}</g>`,
  horse: ear("M12 -26 C10 -46 26 -46 26 -20 Z", "#B8703F", ell(19, -32, 4, 7, "#F0C9A0")) + head("#C98148", flat("M-7 -34 H7 L5 4 H-5 Z", CREAM), 30, 33) + shape("M-16 -30 C-14 -48 12 -48 16 -32 C8 -34 8 -20 2 -18 C0 -26 -8 -20 -12 -14 C-14 -20 -14 -26 -16 -30 Z", "#5A3222") + eyes(15, -2) + shape("M0 8 C16 8 24 16 20 25 C16 35 -16 35 -20 25 C-24 16 -16 8 0 8 Z", "#EBC19A") + both(ell(8, 18, 2.6, 3.4, INK)) + line("M-6 26 Q0 30 6 26", INK, 2.4),
  goat: both(path("M20 -20 C34 -44 54 -26 44 -10 C42 -2 34 -4 36 -10 C42 -18 36 -26 28 -14 Z", "#D9A94E")) + both(shape("M26 2 C40 0 46 10 40 16 C34 18 28 14 26 8 Z", "#F3DDBE")) + head("#F8E8CC", "", 28, 30) + path("M-24 -14 C-34 -24 -22 -36 -14 -32 C-10 -44 10 -44 14 -32 C22 -36 34 -24 24 -14 C18 -8 10 -12 8 -16 C2 -8 -4 -10 -8 -16 C-12 -10 -20 -8 -24 -14 Z", "#FFFDF6") + eyes(13, 0) + nose(12, "#D98A80") + smile(17) + blush(11, 20),
  monkey: ear("M30 -14 A13 13 0 1 1 30 10 Z", "#9A6238", ell(37, -2, 7, 7, "#F3CFA6")) + head("#A86E40", ell(-11, -4, 15, 15, "#F6D9B2") + ell(11, -4, 15, 15, "#F6D9B2") + ell(0, 14, 23, 17, "#F6D9B2")) + eyes(11, -3) + both(ell(3, 8, 1.6, 2, INK)) + line("M-11 15 Q0 25 11 15", INK, 2.8) + blush(12, 21),
  rooster: path("M-16 -26 C-22 -44 -8 -46 -6 -38 C-4 -54 10 -52 8 -38 C16 -46 24 -38 16 -24 Z", "#D8432F") + head("#FFF6E0", flat("M-36 14 C-10 30 10 30 36 14 V40 H-36 Z", "#F0C9A0")) + eyes(16, -4) + shape("M-10 4 Q0 -4 10 4 Q6 16 0 18 Q-6 16 -10 4 Z", "#F0A52E", line("M-9 6 H9", INK, 2)) + shape("M-1 17 C-12 20 -10 34 -4 34 C0 34 0 30 0 27 C0 30 2 34 5 34 C11 34 12 20 1 17 Z", "#D8432F") + blush(8, 25),
  dog: head("#EFC98C", ell(0, 20, 20, 16, "#FFF6E0") + ell(17, -5, 12, 14, "#C98A4C")) + ear("M22 -26 C44 -32 48 -4 38 8 C28 8 26 -8 18 -20 Z", "#A5683C", "") + eyes(15, -3) + nose(9) + smile(14) + path("M-5 18 H5 V24 Q0 30 -5 24 Z", "#F08A7A", INK, 2.2) + blush(12, 25),
  pig: ear("M12 -26 C18 -44 40 -40 34 -14 Z", "#EFA3A0", flat("M18 -26 C22 -36 34 -34 30 -18 Z", "#D9807E")) + head("#F7BDB6") + eyes(17, -4) + oval(0, 11, 14, 10, "#EFA09A") + both(ell(5, 11, 2.6, 4, INK)) + line("M-7 25 Q0 29 7 25", INK, 2.6) + blush(10, 26),
};
export const ZODIAC = [["rat", "鼠 shǔ", "Rat"], ["ox", "牛 niú", "Ox"], ["tiger", "虎 hǔ", "Tiger"], ["rabbit", "兔 tù", "Rabbit"], ["dragon", "龙 lóng", "Dragon"], ["snake", "蛇 shé", "Snake"], ["horse", "马 mǎ", "Horse"], ["goat", "羊 yáng", "Goat"], ["monkey", "猴 hóu", "Monkey"], ["rooster", "鸡 jī", "Rooster"], ["dog", "狗 gǒu", "Dog"], ["pig", "猪 zhū", "Pig"]];
export const seal = (id, won = true) => svg("-70 -70 140 140", won
  ? oval(0, 0, 66, 66, GOLD, 4) + `<circle r="56" fill="#C8463A" stroke="${INK}" stroke-width="2.5"/>` + Array.from({ length: 12 }, (_, i) => `<circle cx="${61 * Math.sin(i * Math.PI / 6)}" cy="${61 * Math.cos(i * Math.PI / 6)}" r="2.6" fill="${CREAM}"/>`).join("") + `<g transform="translate(0 5) scale(.96)">${FACES[id]}</g>`
  : `<circle r="66" fill="#E4DAC0" stroke="#B9A67E" stroke-width="4" stroke-dasharray="10 8"/><g transform="translate(0 5) scale(.96)" style="filter:brightness(0)" opacity=".18">${FACES[id]}</g>`);
