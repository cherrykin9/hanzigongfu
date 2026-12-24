// New art for the two-week boss: the Dark City at night, lanterns, medals and the three special items
import { pagoda } from "../../src/art/scenes.js";
import { path, shape, line, flat, ell, oval, ribbon, peak, cloud, INK, GOLD, PURPLE } from "../../src/art/kit.js";
import { hero, CAPES, HEADBANDS, WEAPONS } from "../../src/art/chars.js";

const DUSK = [[-1, 1, "#4A2E74"], [-0.5, 0.7, "#6A4596"], [0, 0.4, "#8D66B8"]];
const MIST = [["#C9B6E6", "#A78BD0", "#8467B4"], "#6A4596"];
export const mistCloud = (x, y, s) => cloud(x, y, s, ...MIST);
const wave = (y, amp, k) => Array.from({ length: 15 }, (_, i) => [-900 + i * 215, y + (i % 2 ? amp : -amp) * (0.6 + ((i * k) % 10) / 14)]);
export const cityScene = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 820" overflow="visible"><defs><linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241640"/><stop offset=".6" stop-color="#5A3E86"/><stop offset="1" stop-color="#B58BB8"/></linearGradient></defs>
  <rect x="-900" y="-900" width="3000" height="901" fill="#241640"/><rect x="-900" width="3000" height="820" fill="url(#dusk)"/>${Array.from({ length: 60 }, (_, i) => ell(-880 + ((i * 197) % 2900), 20 + ((i * 83) % 360), 2, 2, "#FBE9A6", 0.7)).join("")}
  ${[110, 88].map((r) => ell(590, 130, r, r, "#7CF0C4", 0.12)).join("")}${ell(590, 130, 66, 66, "#D9FBE9")}
  ${ribbon(wave(190, 40, 37), 92, DUSK, { stroke: "#8D66B8", taper: 0.12 })}
  ${Array.from({ length: 12 }, (_, i) => peak(-820 + i * 235, 820, 260, 470 + ((i * 67) % 130), PURPLE, i % 2 ? 9 : -8, "#8D66B8")).join("")}
  <g transform="translate(18 700) scale(1.9)">${pagoda(0, 0, 150, 4, "#53337A", "#2F1B4A")}</g><g transform="translate(1172 700) scale(2.1)">${pagoda(0, 0, 150, 4, "#53337A", "#2F1B4A")}</g>
  ${flat("M-900 690 H2100 V1720 H-900 Z", "#33204F")}${line("M-900 690 H2100", INK, 5)}${[720, 756, 800].map((y) => line(`M-900 ${y} H2100`, "#53337A", 3)).join("")}</svg>`;

export const lantern = (lit, heart = false) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-30 -36 60 78" overflow="visible">${lit ? ell(0, 0, 34, 34, "#FFD977", 0.4) : ""}${line("M0 -34 V-22", INK, 3)}${shape("M-22 0 C-22 -14 -13 -21 0 -21 C13 -21 22 -14 22 0 C22 14 13 21 0 21 C-13 21 -22 14 -22 0 Z", lit ? "#E8452F" : "#C9BFD6", lit ? ell(0, 2, 11, 14, "#FFD25A") + line("M-10 -20 Q-16 0 -10 20 M10 -20 Q16 0 10 20", "#8E2420", 2) : line("M-10 -20 Q-16 0 -10 20 M10 -20 Q16 0 10 20", "#8B7FA0", 2))}${path("M-11 -23 H11 V-17 H-11 Z M-11 17 H11 V23 H-11 Z", lit ? GOLD : "#A79DB8", INK, 2.4)}${line("M0 23 V38", lit ? "#C98639" : "#8B7FA0", 3)}${heart ? `<g transform="translate(6 -40) scale(.62)">${path("M19 31C4 21 3 13 5 8C8 1 16 2 19 9C22 2 30 1 33 8C35 13 34 21 19 31Z", "#D8432F", INK, 4)}</g>` : ""}</svg>`;

export const medal = (won = true) => won ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150">${shape("M30 4 H56 L70 66 H44 Z", "#6A4596", line("M44 4 L58 66", "#B79BE0", 6))}${shape("M90 4 H64 L50 66 H76 Z", "#53337A", line("M76 4 L62 66", "#B79BE0", 6))}${oval(60, 98, 46, 46, GOLD, 4)}${ell(60, 98, 36, 36, "#FBE9A6")}${line("M26 82 Q36 62 56 58", "#fff", 5, 0.9)}
  ${shape("M36 94 C36 78 46 70 60 70 C74 70 84 78 84 94 C84 104 79 108 75 109 L74 121 H46 L45 109 C41 108 36 104 36 94 Z", "#4B2A6C", "", 3)}${ell(50, 95, 6.5, 8, "#7CF0C4")}${ell(70, 95, 6.5, 8, "#7CF0C4")}${line("M53 112 V120 M60 112 V120 M67 112 V120", "#B79BE0", 2.4)}</svg>`
  : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 150"><circle cx="60" cy="98" r="44" fill="#F1E4C4" stroke="#B99B6B" stroke-width="4" stroke-dasharray="9 8"/></svg>`;

// --- special items, added to the game's own gear so the hero can wear them
const JADE = "#5DBE93";
CAPES.dragon = ["#1F6F5C", GOLD];
HEADBANDS.phoenix = "#E4672E";
WEAPONS.jade = () => shape("M-9 -24 L-8 -116 L0 -134 L8 -116 L9 -24 Z", "#A9EBCB", flat("M0 -136 H12 V-20 H0 Z", JADE, 0.8)) + line("M0 -112 V-34", "#fff", 2.4, 0.9) + path("M-26 -20 C-26 -34 -10 -34 0 -26 C10 -34 26 -34 26 -20 C16 -22 8 -14 0 -14 C-8 -14 -16 -22 -26 -20 Z", GOLD) + path("M-6 -14 H6 V16 H-6 Z", "#1F6F5C") + line("M-6 -6 L6 0 M-6 4 L6 10", GOLD, 2.4) + oval(0, 21, 8, 8, JADE, 2.8) + line("M0 29 Q-8 40 -4 54 M0 29 Q5 42 7 52", "#1F6F5C", 4);
const crest = path("M0 0 C-10 -8 -26 -8 -38 -22 C-24 -22 -18 -24 -12 -20 C-18 -30 -16 -38 -10 -46 C-8 -36 -4 -32 0 -34 C4 -32 8 -36 10 -46 C16 -38 18 -30 12 -20 C18 -24 24 -22 38 -22 C26 -8 10 -8 0 0 Z", GOLD, INK, 2.8) + line("M-24 -16 Q-12 -14 0 -6 Q12 -14 24 -16", "#FFF0B8", 2.4) + oval(0, -9, 7, 7, "#D8432F", 2.6);
export const kid = (look) => { const s = hero(look); return look.headband === "phoenix" ? s.replace(/<\/svg>$/, `<g transform="translate(121 96)">${crest}</g></svg>`) : s; };

const dragon = ribbon([[62, 146], [104, 158], [122, 132], [88, 112], [66, 90], [92, 66], [122, 74]], 26, [[-1, 1, "#C98639"], [-0.7, 0.8, GOLD], [-0.1, 0.55, "#FBE9A6"]], { stroke: INK, w: 2.4, taper: 0.45, wave: 0.12 }) +
  ["M98 158 L92 172 M92 172 l-9 1 M92 172 l-3 8 M92 172 l5 7", "M114 118 L132 116 M132 116 l7 -6 M132 116 l9 2 M132 116 l5 8", "M72 104 L56 108 M56 108 l-8 -5 M56 108 l-8 4 M56 108 l-3 8"].map((d) => line(d, INK, 8) + line(d, GOLD, 4)).join("") +
  path("M66 146 C56 138 46 142 40 134 C40 146 44 152 52 154 C46 158 42 164 44 172 C52 164 62 164 70 156 Z", "#D8432F", INK, 2.4) +
  path("M124 80 C108 86 94 78 82 84 C88 74 94 72 98 68 C88 66 82 58 74 58 C86 50 98 52 106 52 C102 44 98 40 98 32 C110 36 120 44 128 52 Z", "#D8432F", INK, 2.4) +
  shape("M112 62 C116 50 130 46 142 52 C152 52 160 58 160 66 C158 74 148 74 142 74 C136 86 118 86 112 76 Z", GOLD, line("M144 66 Q152 68 160 65", INK, 2.4), 2.8) + ell(134, 61, 3.4, 3.8, INK) + line("M120 52 Q114 38 104 34 M130 49 Q130 36 122 28", "#C98639", 5) + line("M156 58 Q170 54 172 44 M154 70 Q168 78 176 72", "#D8432F", 3);
export const ITEM = {
  dragon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 6 220 190">${shape("M84 20 Q120 40 156 20 C176 66 200 116 222 172 Q198 188 176 174 Q148 192 120 176 Q92 192 64 174 Q42 188 18 172 C40 116 64 66 84 20 Z", "#1F6F5C", line("M20 164 Q42 180 64 166 Q92 184 120 168 Q148 184 176 166 Q198 180 220 164", GOLD, 6) + line("M70 60 Q50 110 40 172 M170 60 Q190 110 200 172", "#124A3D", 3, 0.6), 4)}${dragon}${path("M82 14 Q120 34 158 14 L160 28 Q120 50 80 28 Z", GOLD, INK, 3.4)}</svg>`,
  phoenix: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 6 220 190">${ribbon([[186, 118], [208, 136], [204, 166], [222, 186]], 22, [[-1, 1, "#E4672E"], [-0.1, 0.6, "#F6A96C"]], { stroke: INK, w: 3, wave: 0.1 })}${ribbon([[182, 122], [190, 146], [182, 172], [192, 192]], 20, [[-1, 1, "#C94F22"], [-0.1, 0.6, "#F08A50"]], { stroke: INK, w: 3, wave: 0.1 })}${shape("M28 104 Q110 72 192 104 L192 136 Q110 104 28 136 Z", "#E4672E", line("M28 126 Q110 94 192 126", GOLD, 5), 4)}<g transform="translate(110 120) scale(1.9)">${crest}</g></svg>`,
  jade: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-110 -140 220 200"><g transform="rotate(38) translate(-10 34)">${WEAPONS.jade()}</g></svg>`,
};
