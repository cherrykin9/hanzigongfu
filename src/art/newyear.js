// Chinese New Year. The old 年 of the story: big, blue, from the dark, afraid of red, fire and noise.
import { nian } from "./chars.js";
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape } from "./kit.js";
import { glow } from "./story.js";

const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" overflow="visible">${body}</svg>`;
const NIGHT = { "#D9412F": "#3E6FB0", "#8E2420": "#233F70", "#F2B53A": "#8F7BD6", "#B97516": "#4F3E96", "#F7C95C": "#A9C8EE", "#C98A24": "#5E86BE" };
// scared: paws over its ears
export const bigNian = ({ scared } = {}) => nian().replace(/#[0-9A-F]{6}/g, (c) => NIGHT[c] || c).replace(/<\/svg>$/, scared
  ? [-1, 1].map((d) => `<g transform="translate(120 0) scale(${d} 1)">${oval(56, 98, 25, 21, "#3E6FB0", 3.4)}${line("M44 90 L42 98 M56 86 V95 M68 90 L70 98", CREAM, 4)}${path("M96 34 q-12 18 0 22 q12 -4 0 -22 Z", "#CFEBF7", INK, 2.6)}${line("M12 101 Q26 86 42 92", INK, 7)}</g>`).join("") + "</svg>" : "</svg>");

const bang = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${path("M0 -34 L9 -13 L30 -20 L18 0 L34 12 L12 14 L8 36 L-5 17 L-26 26 L-18 6 L-36 -6 L-14 -11 Z", "#FFD23F", RED, 5)}${ell(0, 1, 9, 9, "#FFF9E0")}</g>`;
// a string of firecrackers; the first `lit` have gone off
export const crackers = (n = 16, lit = 0) => svg(`-50 -30 100 ${n * 17 + 70}`, line(`M0 -30 V${n * 17 + 6}`, "#8A5A3A", 5) + Array.from({ length: n }, (_, i) => {
  const k = n - 1 - i, y = 8 + k * 17, d = k % 2 ? 1 : -1;
  return i < lit ? (i === lit - 1 ? bang(d * 10, y, 0.95) : ell(d * 14, y, 5, 4, "#8A5A3A", 0.6)) : `<g transform="translate(0 ${y}) scale(${d} 1) rotate(24)">${path("M4 -8 H34 V8 H4 Z", RED, INK, 3)}${flat("M8 -6 H13 V6 H8 Z M27 -6 H31 V6 H27 Z", GOLD)}</g>`;
}).join(""));

export const fu = () => svg("-70 -70 140 140", path("M0 -66 L66 0 L0 66 L-66 0 Z", RED, INK, 4) + path("M0 -54 L54 0 L0 54 L-54 0 Z", "none", GOLD, 3.4) + `<text y="22" text-anchor="middle" font-size="62" font-weight="700" fill="#FFD966" font-family="LXGW WenKai, serif">福</text>`);
export const broom = () => svg("-70 -70 140 140", `<g transform="rotate(32)">${path("M-5 -72 H5 V14 H-5 Z", "#B9794A")}${shape("M-14 10 H14 C20 28 32 48 34 66 H-34 C-32 48 -20 28 -14 10 Z", "#E8BE6A", line("M-12 30 L-20 66 M0 28 V66 M12 30 L20 66", "#A87B3A", 3))}${path("M-17 8 H17 V20 H-17 Z", RED)}</g>`);
export const redLantern = (mark = "") => svg("-60 -74 120 170", line("M0 -74 V-46", INK, 4) + shape("M-50 0 C-50 -30 -28 -44 0 -44 C28 -44 50 -30 50 0 C50 30 28 44 0 44 C-28 44 -50 30 -50 0 Z", "#E8452F", ell(0, 0, 32, 34, "#F9824A", 0.75) + line("M-22 -42 Q-36 0 -22 42 M22 -42 Q36 0 22 42", "#A8281F", 3), 4) + path("M-24 -50 H24 V-38 H-24 Z M-24 38 H24 V50 H-24 Z", GOLD, INK, 3.4) + line("M-9 50 V84 M0 50 V90 M9 50 V84", "#E8A93A", 4) + (mark && `<text y="17" text-anchor="middle" font-size="48" font-weight="700" fill="#FFF1B8" font-family="LXGW WenKai, serif">${mark}</text>`));
const orange = (x, y) => oval(x, y, 23, 21, "#F2932F", 3.4) + ell(x - 7, y - 7, 6, 4, "#fff", 0.45) + path(`M${x} ${y - 20} q12 -14 22 -6 q-8 12 -22 6 Z`, "#4F9A5B", INK, 2.6);
export const oranges = () => svg("-70 -70 140 140", orange(0, -18) + orange(-24, 14) + orange(24, 14) + shape("M-62 20 H62 C58 48 38 58 24 60 H-24 C-38 58 -58 48 -62 20 Z", "#4C86B8", flat("M-70 30 H70 V38 H-70 Z", CREAM), 4));
// lit from inside, for his living room
export const goatLantern = () => svg("-120 -150 240 260", glow(0, -10, 120) + line("M0 -150 V-92", INK, 5) + [[-34, 58], [-12, 64], [16, 64], [38, 58]].map(([x, y]) => path(`M${x - 8} ${y - 18} H${x + 8} V${y + 22} H${x - 8} Z`, "#C98639", INK, 3.6)).join("") +
  [[-62, 6, 25], [62, 6, 25], [-48, 36, 25], [48, 36, 25], [-24, 50, 25], [24, 50, 25], [0, 54, 24], [-54, -20, 23], [54, -20, 23]].map(([x, y, r]) => oval(x, y, r, r, "#FFF3C9", 3.6)).join("") + ell(0, 12, 60, 46, "#FFF3C9") + line("M-46 26 a10 10 0 1 1 16 8 M30 30 a10 10 0 1 1 16 8 M-8 46 a10 10 0 1 1 16 8", "#E8A93A", 4) +
  [-1, 1].map((d) => `<g transform="scale(${d} 1)">${shape("M32 -34 C52 -46 72 -36 78 -20 C64 -10 44 -12 32 -20 Z", "#FFE3A6", "", 3.6)}${shape("M14 -76 C24 -104 54 -108 68 -90 C80 -72 68 -52 52 -56 C44 -60 48 -72 56 -72 C50 -84 36 -78 32 -62 Z", GOLD, line("M34 -92 L40 -82 M54 -98 L53 -86 M70 -84 L61 -79", "#A8641E", 3.4), 3.6)}</g>`).join("") +
  shape("M-38 -44 C-38 -72 38 -72 38 -44 C38 -16 22 14 0 14 C-22 14 -38 -16 -38 -44 Z", "#FFE9B4", "", 4) + [[-22, -66], [0, -72], [22, -66]].map(([x, y]) => oval(x, y, 15, 14, "#FFFBEA", 3.4)).join("") +
  [-1, 1].map((d) => ell(d * 17, -34, 5, 6.5, INK) + ell(d * 17 - 2, -37, 1.8, 2.2, "#fff") + ell(d * 25, -20, 7, 4.5, "#F2A09A", 0.9)).join("") + line("M-6 -10 Q0 -4 6 -10 M0 -14 V-8", INK, 3) + path("M-34 24 Q0 40 34 24 L34 34 Q0 50 -34 34 Z", RED, INK, 3) + oval(0, 40, 9, 9, GOLD, 3));
export const firework = (c = "#FFD23F", r = 60) => svg("-70 -70 140 140", Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, k = i % 2 ? 0.72 : 1; return line(`M${Math.cos(a) * r * 0.3} ${Math.sin(a) * r * 0.3} L${Math.cos(a) * r * k} ${Math.sin(a) * r * k}`, c, 5) + ell(Math.cos(a) * r * k, Math.sin(a) * r * k, 5, 5, "#FFF6DC"); }).join(""));
