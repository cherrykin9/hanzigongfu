// Words he keeps missing, as small ink creatures that got away, and the jar he puts them in.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape } from "./kit.js";

const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" overflow="visible">${body}</svg>`;
const INKS = [["#6B4FA0", "#8F74C6"], ["#2F7D9A", "#5DB0C4"], ["#C2553A", "#E48A62"], ["#3E8A5A", "#76BB84"], ["#B0477C", "#DA7FAC"]];
const both = (s) => s + `<g transform="scale(-1 1)">${s}</g>`;
// mood: "cheeky" (free), "caught" (worried), "calm" (in the jar), "good" (remembered: it has a star). hue: any number
export function impBody(hanzi, { mood = "cheeky", hue = 0 } = {}) {
  const [c, light] = INKS[hue % INKS.length], cheeky = mood === "cheeky", good = mood === "good" || mood === "calm";
  const arms = cheeky ? both(path("M50 -4 C74 -10 84 -30 78 -50", "none", INK, 17) + path("M50 -4 C74 -10 84 -30 78 -50", "none", c, 10)) : both(path("M48 4 C68 12 66 32 52 38", "none", INK, 17) + path("M48 4 C68 12 66 32 52 38", "none", c, 10));
  const legs = both(path("M22 56 V78 H40", "none", INK, 17) + path("M22 56 V78 H40", "none", c, 10));
  const tail = path("M-50 34 C-84 44 -94 18 -78 6 C-70 0 -64 12 -72 16", "none", INK, 13) + path("M-50 34 C-84 44 -94 18 -78 6 C-70 0 -64 12 -72 16", "none", c, 6);
  const body = shape("M0 -112 C6 -92 26 -84 42 -66 C66 -40 66 28 46 54 C30 70 -30 70 -46 54 C-66 28 -66 -40 -42 -66 C-24 -84 -14 -90 0 -112 Z", c, ell(-24, -44, 26, 34, light, 0.7) + flat("M66 -60 C60 40 20 60 -40 70 H80 Z", INK, 0.14), 4);
  const eye = good ? line("M10 -46 Q19 -56 28 -46", INK, 4) : oval(19, -46, 11, 13, "#fff", 3) + ell(cheeky ? 22 : 19, cheeky ? -44 : -50, 5, 6.5, INK);
  const face = both(eye) + (cheeky ? both(line("M8 -64 L28 -70", INK, 4)) + path("M-14 -26 Q0 -14 14 -26 Q8 -12 0 -12 Q-8 -12 -14 -26 Z", "#7A2430", INK, 3) + path("M2 -17 h11 v7 a5.5 5.5 0 0 1 -11 0 Z", "#F08A93", INK, 2.4)
    : good ? line("M-11 -28 Q0 -17 11 -28", INK, 4) + both(ell(32, -34, 7, 4.5, "#F08A93", 0.8)) : both(line("M10 -68 L28 -62", INK, 4)) + line("M-9 -20 Q0 -28 9 -20", INK, 4) + path("M48 -72 q-9 14 0 17 q9 -3 0 -17 Z", "#CFEBF7", INK, 2.4));
  const tag = `<rect x="-32" y="-10" width="64" height="62" rx="12" fill="#FFFDF4" stroke="${INK}" stroke-width="3.4"/><text y="39" text-anchor="middle" font-size="52" font-weight="700" fill="${INK}" font-family="LXGW WenKai, Kaiti SC, KaiTi, sans-serif">${hanzi}</text>`;
  return tail + legs + body + arms + face + tag + (mood === "good" ? path("M0 -140 L7 -126 L22 -124 L11 -113 L14 -98 L0 -105 L-14 -98 L-11 -113 L-22 -124 L-7 -126 Z", "#FFD23F", INK, 3) : "");
}
export const imp = (hanzi, look) => svg("-100 -145 200 240", ell(0, 84, 56, 8, "#1B2B3A", 0.25) + impBody(hanzi, look));

const BAG = "M-92 -70 C-104 10 -70 96 0 104 C70 96 104 10 92 -70 Z";
// a bamboo net, over whatever is `inside`
export const net = (inside) => svg("-120 -160 330 300", path("M84 -92 L196 -150", "none", INK, 20) + path("M84 -92 L196 -150", "none", "#B9C46A", 13) + inside + `<g opacity=".9">${shape(BAG, "none", [-90, -60, -30, 0, 30, 60, 90].map((x) => line(`M${x - 60} -80 L${x + 60} 110 M${x + 60} -80 L${x - 60} 110`, "#FFF6DC", 3)).join(""), 4, "#FFF6DC")}</g>` + `<ellipse cx="0" cy="-72" rx="96" ry="17" fill="none" stroke="${INK}" stroke-width="15"/><ellipse cx="0" cy="-72" rx="96" ry="17" fill="none" stroke="#D9B26A" stroke-width="8"/>`);

// places in the jar for those inside
const SEATS = [[-62, 92, 0.62, -5], [62, 92, 0.62, 5], [0, 100, 0.62, 0], [-66, -8, 0.58, 8], [64, -10, 0.58, -8], [0, -4, 0.58, 0]];
export const jar = (inside = [], label = "字") => svg("-170 -230 340 420", ell(0, 172, 140, 14, "#1B2B3A", 0.25) +
  shape("M-86 -150 H86 C86 -128 138 -118 138 -70 V130 C138 160 116 172 92 172 H-92 C-116 172 -138 160 -138 130 V-70 C-138 -118 -86 -128 -86 -150 Z", "#DFF3F2", flat("M-138 120 C-60 104 60 136 138 118 V172 H-138 Z", "#BFE3DF") + inside.map((body, i) => { const [x, y, s, r] = SEATS[i]; return `<g transform="translate(${x} ${y}) scale(${s}) rotate(${r})">${body}</g>`; }).join("") + ell(-104, -20, 10, 74, "#fff", 0.75) + ell(-100, 88, 8, 14, "#fff", 0.7), 5) +
  path("M-98 -192 H98 V-148 H-98 Z", RED, INK, 5) + flat("M-94 -166 H94 V-160 H-94 Z", GOLD) + path("M-62 -214 H62 V-192 H-62 Z", "#B3261F", INK, 5) +
  `<g transform="translate(0 -128) rotate(-3)"><rect x="-30" y="-22" width="60" height="50" rx="8" fill="${CREAM}" stroke="${INK}" stroke-width="3.4"/><text y="18" text-anchor="middle" font-size="40" font-weight="700" fill="${RED}" font-family="LXGW WenKai, Kaiti SC, KaiTi, sans-serif">${label}</text></g>`);
