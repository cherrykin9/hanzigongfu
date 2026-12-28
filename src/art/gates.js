// The gates of the P1 check-up, and the microphone.
import { path, shape, flat } from "./kit.js";

const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>`;
// state: "done" (open, light inside), "now" (red doors) or "shut" (grey)
export function gate(state) {
  const shut = state === "shut", post = shut ? "#A99C93" : "#C23A34";
  return svg("-70 -126 140 132", shape("M-50 0V-84H-32V0Z", post) + shape("M32 0V-84H50V0Z", post) + shape("M-66 -84C-40 -92 40 -92 66 -84L56 -112C30 -118 -30 -118 -56 -112Z", shut ? "#857A78" : "#2E7F72")
    + (state === "done" ? flat("M-32 0V-84H32V0Z", "#FFF0B4") : shut ? path("M-32 0V-84H32V0Z", "#6E6462")
      : path("M-32 0V-84H0V0ZM0 0V-84H32V0Z", "#8E4B2C") + `<circle cx="-8" cy="-40" r="4" fill="#E8BE4A"/><circle cx="8" cy="-40" r="4" fill="#E8BE4A"/>`));
}
// where each gate stands: three rows, there and back, and the last one below
const XS = [130, 310, 490, 670, 850, 1030];
export const GATE_AT = Array.from({ length: 19 }, (_, i) => (i === 18 ? [590, 745] : [Math.floor(i / 6) % 2 ? XS[5 - (i % 6)] : XS[i % 6], 290 + Math.floor(i / 6) * 150]));
export const gatePath = () => { const d = "M" + GATE_AT.slice(0, 18).map(([x, y]) => `${x} ${y - 6}`).join("L") + "L1030 739L590 739"; return svg("0 0 1180 820", path(d, "none", "#C99A52", 22) + path(d, "none", "#F6DFA4", 14)); };

export const micArt = (c = "currentColor") => svg("0 0 60 60", `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><rect x="21" y="6" width="18" height="30" rx="9" fill="${c}"/><path d="M12 28C12 50 48 50 48 28M30 45V55M20 55H40"/></g>`);
