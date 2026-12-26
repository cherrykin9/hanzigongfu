// Sunset and night: every colour of a finished picture, shifted. Draw people and buttons on top afterwards, so they stay bright.
import { ell, path } from "./kit.js";

// sky colours, and lights that glow after dark; everything else is multiplied by `by` and lifted by `add`
const LOOKS = {
  sunset: { by: [1, 0.8, 0.74], add: [0, 0, 6], keep: { "#4FA9A6": "#6B4E92", "#9BD0BF": "#F08E72", "#F8E6B0": "#FFD58A", "#8CC7C0": "#C97E8E", "#A3D3C7": "#DE9A92", "#BDE0CE": "#EFB79C", "#F2B64C": "#FFCF5C" } },
  night: { by: [0.36, 0.42, 0.62], add: [8, 10, 34], keep: { "#4FA9A6": "#10173F", "#9BD0BF": "#26356F", "#F8E6B0": "#4A5A96", "#8CC7C0": "#2A3870", "#A3D3C7": "#34447F", "#BDE0CE": "#40528F", "#F2B64C": "#FFD86B", "#FFF3C4": "#FFF3C4", "#7CF0C4": "#7CF0C4" } },
};
const hex = (n) => Math.min(255, Math.round(n)).toString(16).padStart(2, "0");
export function atTime(art, time) {
  if (!LOOKS[time]) return art;
  const { by, add, keep } = LOOKS[time];
  return art.replace(/#[0-9a-f]{6}\b/gi, (c) => keep[c.toUpperCase()] || "#" + [1, 3, 5].map((at, i) => hex(parseInt(c.slice(at, at + 2), 16) * by[i] + add[i])).join(""));
}
export const timeAt = (hour = new Date().getHours()) => (hour >= 19 || hour < 6 ? "night" : hour >= 18 ? "sunset" : "day");

// a picture with the moon and stars, or the low sun, on top at x, y
export const withSky = (art, time, x, y, r, stars) => art.replace(/<\/svg>$/, (time === "night" ? moonlight(x, y, r) + twinkle(stars) : time === "sunset" ? sun(x, y, r) : "") + "</svg>");
export const moonlight = (x, y, r) => [2.1, 1.6, 1.25].map((k) => ell(x, y, r * k, r * k, "#FFF3C4", 0.1)).join("") + path(`M${x} ${y - r} A${r} ${r} 0 1 0 ${x + r * 0.94} ${y + r * 0.34} A${r * 0.82} ${r * 0.82} 0 0 1 ${x} ${y - r} Z`, "#FFF1B8", "#D9B65A", 2.5);
export const twinkle = (list) => list.map(([x, y, s]) => path(`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`, "#FFF3C4", "none", 0)).join("");
export const sun = (x, y, r) => [1.9, 1.45].map((k) => ell(x, y, r * k, r * k, "#FFE29A", 0.25)).join("") + ell(x, y, r, r, "#FFB65C");
