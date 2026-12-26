// What the pet eats and drinks, 140x120 around 0,0, and the red packet of the day, 120x160 around 0,0.
import { INK, path, shape, line, ell } from "./kit.js";

const ART = {
  fish: shape("M-52 0 Q-14 -40 34 0 Q-14 40 -52 0 Z", "#6FB6D8", "", 4) + shape("M30 0 L62 -26 V26 Z", "#4C93B8", "", 4) + ell(-30, -6, 5, 5, INK) + line("M-8 -18 Q2 0 -8 18"),
  egg: shape("M0 -44 C28 -44 40 14 34 26 C26 46 -26 46 -34 26 C-40 14 -28 -44 0 -44 Z", "#F6D9B4", "", 4) + ell(-12, -14, 7, 11, "#fff"),
  melon: shape("M-56 -18 A56 56 0 0 0 56 -18 Z", "#3F9A5C", "", 4) + shape("M-43 -18 A43 43 0 0 0 43 -18 Z", "#E8574A") + [[-20, -4], [0, 6], [20, -4]].map(([x, y]) => ell(x, y, 3.4, 5.5, INK)).join(""),
  rice: shape("M-40 -4 C-44 -30 -16 -44 0 -42 C16 -44 44 -30 40 -4 Z", "#FFFDF4", line("M-20 -20 l6 4 M-2 -30 l6 4 M14 -18 l6 -4 M-4 -14 l6 3", "#C9BFA8"), 4) + shape("M-52 -4 H52 C52 24 30 42 0 42 C-30 42 -52 24 -52 -4 Z", "#D8432F", line("M-36 12 Q0 26 36 12", "#F6C9A0", 4), 4),
  greens: shape("M-2 -6 C-44 -4 -56 -40 -30 -48 C-14 -56 0 -40 -2 -6 Z", "#4FA765", "", 4) + shape("M2 -6 C44 -4 56 -40 30 -48 C14 -56 0 -40 2 -6 Z", "#63BE79", "", 4) + shape("M-16 -10 H16 C22 14 18 44 0 46 C-18 44 -22 14 -16 -10 Z", "#EAF6DC", line("M-6 2 V34 M6 2 V34", "#A9CF9A"), 4),
  meat: path("M16 14 L42 34 M42 34 m-2 8 a7 7 0 1 0 6 -8 a7 7 0 1 0 -4 -6", "none", INK, 17, 'stroke-linecap="round"') + path("M16 14 L42 34 M42 34 m-2 8 a7 7 0 1 0 6 -8 a7 7 0 1 0 -4 -6", "none", "#FFF6DC", 9, 'stroke-linecap="round"') + shape("M-50 -14 C-50 -44 -14 -52 8 -34 C28 -18 34 6 22 18 C10 30 -14 28 -30 18 C-44 10 -50 0 -50 -14 Z", "#C4703D", ell(-22, -20, 14, 8, "#EBA66C"), 4),
  biscuit: shape("M-40 0 A40 40 0 1 1 40 0 A40 40 0 1 1 -40 0 Z", "#E3B06A", [[-16, -14], [12, -20], [20, 8], [-6, 6], [-20, 16], [6, 24]].map(([x, y]) => ell(x, y, 5, 5, "#7A4A2C")).join(""), 4),
  milk: shape("M-24 -22 L-14 -36 V-46 H14 V-36 L24 -22 V44 H-24 Z", "#FFFDF4", "", 4) + shape("M-24 -4 H24 V26 H-24 Z", "#6FB6D8", ell(0, 11, 9, 9, "#fff")),
};
export const foodArt = (id) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-70 -60 140 120">${ART[id]}</svg>`;

const coin = (x, y) => `<circle cx="${x}" cy="${y}" r="19" fill="#FFD23F" stroke="${INK}" stroke-width="4"/><rect x="${x - 6}" y="${y - 6}" width="12" height="12" rx="2" fill="#FFF4D8" stroke="${INK}" stroke-width="3"/>`;
const seal = (y) => `<circle cy="${y}" r="17" fill="#FFD23F" stroke="${INK}" stroke-width="4"/><text y="${y + 7}" text-anchor="middle" font-size="21" font-weight="700" fill="${INK}" font-family="LXGW WenKai, serif">金</text>`;
// state: "open", "today" or "later"
export const packetArt = (state) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -80 120 160">${state === "open"
  ? path("M-46 -34 L0 -72 L46 -34 V68 Q46 74 40 74 H-40 Q-46 74 -46 68 Z", "#A8281F", INK, 5) + coin(-20, -44) + coin(20, -44) + coin(0, -52) + path("M-46 -34 Q0 6 46 -34 V68 Q46 74 40 74 H-40 Q-46 74 -46 68 Z", "#D8432F", INK, 5) + seal(14)
  : path("M-46 -72 H46 V68 Q46 74 40 74 H-40 Q-46 74 -46 68 V-72 Z", state === "today" ? "#D8432F" : "#C98B78", INK, 5) + path("M-46 -72 H46 V-44 Q0 -6 -46 -44 Z", state === "today" ? "#A8281F" : "#B0705E", INK, 4) + seal(-20)}</svg>`;
