// How the staff and the sabre move when he gets an answer right. t runs from 0 to 1; other weapons just strike.
import { hero } from "./chars.js";

const ease = (t) => { const x = Math.min(1, Math.max(0, t)); return x * x * (3 - 2 * x); }, RAD = Math.PI / 180;
// [arm, weapon] in degrees: the staff turns twice, the sabre goes up and sweeps down
const MOVES = {
  staff: { at: (t) => (t < 0.2 ? [20 + t * 260, -24 - t * 150] : [72 - 10 * t, -54 - 744 * ease((t - 0.2) / 0.6)]), from: 0.2, to: 0.9, back: 0.11, streaks: [[122, 60], [-70, -34]], color: "#FFE48A" },
  sabre: { at: (t) => (t < 0.35 ? [20 + 98 * ease(t / 0.35), -24 + 40 * ease(t / 0.35)] : [118 - 68 * ease((t - 0.35) / 0.35), 16 - 118 * ease((t - 0.35) / 0.35)]), from: 0.36, to: 0.85, back: 0.2, streaks: [[124, 40]], color: "#BFE6F5" },
};
export const moves = (weapon) => weapon in MOVES;

const N = 14;
// a point on the weapon, r away from his hand
function point([arm, weapon], r) {
  const a = arm * RAD, w = weapon * RAD; // the hand hangs at 58,217 and turns about the shoulder at 98,162
  return `${(98 - 40 * Math.cos(a) - 55 * Math.sin(a) + r * Math.sin(w)).toFixed(1)} ${(162 - 40 * Math.sin(a) + 55 * Math.cos(a) - r * Math.cos(w)).toFixed(1)}`;
}
// what the weapon leaves behind it: wide at the weapon, thin at the tail
function streak({ at, back, color }, t, [tip, inner]) {
  const ways = Array.from({ length: N + 1 }, (_, i) => at(Math.max(0, t - (back * i) / N)));
  const out = ways.map((w) => point(w, tip)), inside = ways.map((w, i) => point(w, tip + (inner - tip) * (1 - i / N))).reverse();
  return `<path d="M${out.join(" L")} L${inside.join(" L")} Z" fill="${color}" opacity=".6"/><path d="M${out.slice(0, 11).join(" L")}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>`;
}
export function strike(look, t) {
  const move = MOVES[look.weapon];
  return hero({ ...look, pose: t < 0.2 ? "mabu" : "gongbu", swing: move.at(t), trail: t >= move.from && t <= move.to ? move.streaks.map((s) => streak(move, t, s)).join("") : "" });
}
