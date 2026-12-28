// A home for each demon, in the same frame as the Dark City (cityScene): the floor is at 690, the question covers the middle.
import { path, shape, line, flat, ell, oval, ribbon, peak, cloud, INK, GOLD } from "../../src/art/kit.js";
import { webArt } from "../../src/art/demons.js";

const scene = (id, sky, body, floor, edge, seams) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 820" overflow="visible"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${sky.map((c, i) => `<stop offset="${i / (sky.length - 1)}" stop-color="${c}"/>`).join("")}</linearGradient></defs>
<rect x="-900" y="-900" width="3000" height="901" fill="${sky[0]}"/><rect x="-900" width="3000" height="700" fill="url(#${id})"/>${body}${flat("M-900 690 H2100 V1720 H-900 Z", floor)}${line("M-900 690 H2100", INK, 5)}${seams ?? [720, 756, 800].map((y) => line(`M-900 ${y} H2100`, edge, 3)).join("")}</svg>`;
const each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const wave = (y, amp, k) => Array.from({ length: 15 }, (_, i) => [-900 + i * 215, y + (i % 2 ? amp : -amp) * (0.6 + ((i * k) % 10) / 14)]);
const flame = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${path("M0 0 C-34 0 -40 -30 -26 -52 C-22 -40 -14 -40 -14 -54 C-14 -76 0 -86 4 -106 C12 -84 32 -66 30 -34 C30 -12 20 0 0 0 Z", "#E4572E", INK, 3)}${flat("M0 -3 C-20 -3 -22 -20 -12 -36 C-6 -28 -2 -34 2 -56 C10 -42 20 -30 18 -18 C16 -8 10 -3 0 -3 Z", "#F9A63A")}${flat("M0 -4 C-9 -4 -9 -14 -2 -26 C6 -18 10 -4 0 -4 Z", "#FFE58A")}</g>`;

// 火山: a volcano on each side and cracks of lava in the ground
const ROCK = ["#5A1F24", "#7A2C28", "#9C3E2C"], volcano = (x, w, h) => shape(`M${x - w / 2} 700 C${x - w * 0.3} 620 ${x - w * 0.2} ${700 - h * 0.7} ${x - 58} ${700 - h} H${x + 58} C${x + w * 0.2} ${700 - h * 0.7} ${x + w * 0.3} 620 ${x + w / 2} 700 Z`, "#6B2527",
  flat(`M${x + 10} ${690 - h} C${x + w * 0.12} ${700 - h * 0.6} ${x + w * 0.2} 620 ${x + w * 0.3} 710 H${x + w / 2 + 10} V${690 - h} Z`, "#4E1A20", 0.8) + path(`M${x - 58} ${696 - h} Q${x} ${726 - h} ${x + 58} ${696 - h} C${x + 40} ${760 - h} ${x + 26} ${770 - h} ${x + 30} ${830 - h} C${x + 32} ${860 - h} ${x + 8} ${860 - h} ${x + 8} ${820 - h} C${x + 4} ${780 - h} ${x - 14} ${790 - h} ${x - 16} ${860 - h} C${x - 18} ${900 - h} ${x - 42} ${890 - h} ${x - 38} ${840 - h} C${x - 34} ${780 - h} ${x - 50} ${750 - h} ${x - 58} ${696 - h} Z`, "#F48A2E", INK, 3), 4) + ell(x, 700 - h, 58, 13, "#FFD977");
export const fireMountain = () => scene("lair-bull", ["#43121F", "#A33327", "#F2994A"],
  [170, 1040].map((x) => ell(x, 250, 190, 130, "#FFB347", 0.18) + ell(x, 250, 120, 84, "#FFB347", 0.22)).join("") + ribbon(wave(120, 34, 37), 80, [[-1, 1, "#5E1B26"], [-0.5, 0.7, "#7E2A2C"], [0, 0.4, "#A24232"]], { stroke: "#A24232", taper: 0.12 }) +
  each(12, (i) => peak(-820 + i * 235, 760, 270, 330 + ((i * 67) % 110), ROCK, i % 2 ? 9 : -8, "#B9553A")) + volcano(150, 470, 420) + volcano(1050, 500, 460) + volcano(-520, 480, 400) + volcano(1720, 480, 420) +
  [[150, 262], [1050, 222]].map(([x, y]) => cloud(x - 30, y - 70, 1.1, ["#7B4A4A", "#64383C", "#4E2A31"], "#3A1B24") + cloud(x + 40, y - 130, 1.35, ["#7B4A4A", "#64383C", "#4E2A31"], "#3A1B24")).join("") +
  each(34, (i) => ell(-300 + ((i * 211) % 1800), 90 + ((i * 97) % 520), 3 + (i % 3), 3 + (i % 3), "#FFD25A", 0.85)),
  "#3F1A20", "#6B2527", each(9, (i) => { const x = -860 + i * 330; return line(`M${x} 724 l70 14 l46 -10 l60 26 l90 -8 M${x + 116} 728 l-20 44 l60 40`, "#F48A2E", 8) + line(`M${x} 724 l70 14 l46 -10 l60 26 l90 -8 M${x + 116} 728 l-20 44 l60 40`, "#FFE08A", 3); }));

// 火云: Red Boy's pine wood at sunset, with fire along the ground
const pine = (x, h, s, c) => `<g transform="translate(${x} 700) scale(${s})">${path(`M-13 0 C-8 -${h * 0.5} -8 -${h * 0.8} -4 -${h} H6 C8 -${h * 0.8} 10 -${h * 0.5} 15 0 Z`, "#4A2420", INK, 3)}${[[0.42, 104], [0.6, 88], [0.77, 68], [0.94, 46]].map(([k, w]) => path(`M${-w} ${-h * k + 24} C${-w * 0.8} ${-h * k - 14} ${-w * 0.4} ${-h * k - 34} 0 ${-h * k - 42} C${w * 0.4} ${-h * k - 34} ${w * 0.8} ${-h * k - 14} ${w} ${-h * k + 24} C${w * 0.6} ${-h * k + 10} ${w * 0.3} ${-h * k + 30} 0 ${-h * k + 16} C${-w * 0.3} ${-h * k + 30} ${-w * 0.6} ${-h * k + 10} ${-w} ${-h * k + 24} Z`, c, INK, 3)).join("")}</g>`;
export const fireWood = () => scene("lair-boy", ["#7E2B4A", "#E0633F", "#FFD08A"],
  ell(590, 330, 200, 200, "#FFE9A8", 0.35) + ell(590, 330, 128, 128, "#FFE9A8") + [[90, 120, 1.7], [330, 70, 1.2], [880, 80, 1.4], [1120, 170, 1.7], [-420, 130, 1.8], [1560, 110, 1.8]].map(([x, y, s]) => cloud(x, y, s, ["#FFD98A", "#F79A4C", "#DE5A38"], "#8E2B2B")).join("") +
  each(14, (i) => pine(-840 + i * 205, 330 + ((i * 53) % 70), 0.85, "#A04A3C")) + [[60, 460, 1.05], [250, 380, 0.95], [960, 390, 0.95], [1130, 480, 1.08], [-190, 430, 1], [-420, 470, 1.05], [1400, 440, 1], [1640, 470, 1.05]].map(([x, h, s]) => pine(x, h, s, "#5E3A34")).join("") +
  each(22, (i) => flame(-880 + i * 134 + (i % 3) * 18, 704, 0.62 + ((i * 7) % 5) * 0.13)), "#7A3B2C", "#9C5238");

// 盘丝洞: the spider's cave
export const webCave = () => scene("lair-spider", ["#120E2A", "#2C2460", "#5A4A9C"],
  ell(590, 420, 420, 300, "#8E7BE0", 0.18) + ell(590, 440, 270, 200, "#B7A6FF", 0.16) +
  each(9, (i) => `<g transform="translate(${-860 + i * 340} 700)">${shape("M-120 0 C-90 -60 -70 -110 -50 -190 C-20 -110 20 -120 40 -70 C60 -110 90 -60 130 0 Z", i % 2 ? "#2B2358" : "#352B6B", flat("M-10 0 C0 -60 30 -70 40 -70 C60 -110 90 -60 130 0 Z", "#1D1742", 0.7), 3)}</g>`) +
  each(26, (i) => { const x = -880 + i * 118, h = 90 + ((i * 71) % 130); return shape(`M${x - 62} -20 C${x - 34} ${h * 0.4} ${x - 12} ${h * 0.7} ${x} ${h} C${x + 12} ${h * 0.7} ${x + 34} ${h * 0.4} ${x + 62} -20 Z`, i % 2 ? "#241C4C" : "#2E2560", flat(`M${x + 4} ${h} C${x + 12} ${h * 0.7} ${x + 34} ${h * 0.4} ${x + 62} -20 H${x + 20} Z`, "#171237", 0.8), 3); }) + flat("M-900 -900 H2100 V6 H-900 Z", "#171237") +
  [[96, 330, 1.75], [1130, 210, 1.7], [-380, 300, 2], [1560, 330, 2]].map(([x, y, s]) => `<g transform="translate(${x} ${y})">${webArt(100 * s, 0.6)}</g>`).join("") +
  [[300, 250], [880, 180], [40, 170], [-240, 230], [1390, 210]].map(([x, h]) => line(`M${x} 0 V${h}`, "#D9CFFF", 3, 0.8) + `<g transform="translate(${x} ${h + 44})">${shape("M0 -46 C26 -40 32 10 18 36 Q0 52 -18 36 C-32 10 -26 -40 0 -46 Z", "#E9E2FF", line("M-30 -18 Q0 -4 30 -22 M-32 4 Q0 20 32 0 M-26 26 Q0 40 26 22", "#A99AD8", 3), 3)}</g>`).join("") +
  [[70, 0.95], [170, 0.65], [1010, 0.7], [1120, 1], [-300, 1], [1450, 0.9]].map(([x, s]) => `<g transform="translate(${x} 696) scale(${s})">${ell(0, -46, 70, 58, "#7CF0C4", 0.2)}${path("M-12 0 C-8 -24 -8 -34 -10 -48 H10 C8 -34 8 -24 12 0 Z", "#E9FFF4", INK, 3)}${path("M-46 -44 C-42 -84 42 -84 46 -44 C20 -34 -20 -34 -46 -44 Z", "#4FC6A2", INK, 3)}${ell(-18, -60, 7, 5, "#D9FBE9")}${ell(14, -64, 8, 6, "#D9FBE9")}</g>`).join(""), "#1E1840", "#3A2F78");

// 莲花洞: the horn kings' golden hall, with their treasure
const COIN = (x, y) => oval(x, y, 15, 7, GOLD, 2.4), heap = (x, s) => `<g transform="translate(${x} 704) scale(${s})">${path("M-110 0 C-80 -50 -40 -82 0 -84 C44 -82 84 -48 112 0 Z", "#D9A330", INK, 3.4)}${each(22, (i) => { const r = Math.floor(i / 7), n = i % 7; return COIN(-78 + n * 26 + r * 12 - (r === 3 ? 10 : 0), -8 - r * 21 + Math.abs(n - 3 + r / 2) * 2.4); })}</g>`;
const pillar = (x) => path(`M${x - 34} 40 H${x + 34} V690 H${x - 34} Z`, "#B8322E", INK, 4) + flat(`M${x + 8} 42 H${x + 32} V688 H${x + 8} Z`, "#8E2420", 0.7) + [110, 590].map((y) => path(`M${x - 40} ${y} H${x + 40} V${y + 26} H${x - 40} Z`, GOLD, INK, 3)).join("") + ribbon(Array.from({ length: 9 }, (_, i) => [x + (i % 2 ? 26 : -26), 160 + i * 52]), 22, [[-1, 1, "#C98639"], [-0.6, 0.75, GOLD], [0, 0.45, "#FBE9A6"]], { stroke: INK, w: 2.2, taper: 0.4 }) + path(`M${x - 50} 650 H${x + 50} V692 H${x - 50} Z`, "#E8D3A0", INK, 4);
const lotus = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${[-72, 72, -46, 46, -22, 22, 0].map((a) => `<g transform="rotate(${a})">${path("M0 0 C-22 -22 -18 -56 0 -76 C18 -56 22 -22 0 0 Z", a ? "#F2C14E" : "#FFE9A6", "#A8741F", 3)}</g>`).join("")}</g>`;
export const goldHall = () => scene("lair-gold", ["#6E3A12", "#C98A2B", "#FBE3A0"],
  each(16, (i) => path(`M${-880 + i * 190} 120 H${-720 + i * 190} V640 H${-880 + i * 190} Z`, "#E3B34C", "#A8741F", 4) + lotus(-800 + i * 190, 420, 0.95) + line(`M${-862 + i * 190} 470 H${-738 + i * 190} M${-862 + i * 190} 200 H${-738 + i * 190}`, "#A8741F", 4)) +
  [40, 1140, -420, 1600].map(pillar).join("") + shape("M-900 -900 H2100 V52 H-900 Z", "#2E7F86", line("M-900 40 H2100", GOLD, 6) + each(30, (i) => oval(-870 + i * 100, 14, 12, 12, GOLD, 3)), 5) + heap(150, 0.95) + heap(1010, 1.2) + heap(-180, 1.1) + heap(1380, 1.1), "#A8662A", "#D9A34A",
  each(20, (i) => line(`M${590 + (i - 10) * 90} 690 L${590 + (i - 10) * 210} 900`, "#D9A34A", 3)) + line("M-900 740 H2100 M-900 800 H2100", "#D9A34A", 3));

// 白骨: a cold hill in the mist, bare trees and big old bones
const bare = (x, s) => `<g transform="translate(${x} 700) scale(${s})">${path("M-16 0 C-6 -70 -14 -130 -4 -200 M-6 -96 C-40 -130 -60 -140 -84 -190 M-48 -142 C-70 -150 -84 -150 -104 -146 M-6 -140 C24 -170 44 -190 56 -240 M32 -178 C54 -186 70 -190 92 -186 M-4 -200 C-10 -230 -24 -250 -30 -280 M-4 -200 C6 -226 10 -250 8 -284", "none", INK, 21)}${path("M-16 0 C-6 -70 -14 -130 -4 -200 M-6 -96 C-40 -130 -60 -140 -84 -190 M-48 -142 C-70 -150 -84 -150 -104 -146 M-6 -140 C24 -170 44 -190 56 -240 M32 -178 C54 -186 70 -190 92 -186 M-4 -200 C-10 -230 -24 -250 -30 -280 M-4 -200 C6 -226 10 -250 8 -284", "none", "#5B6F78", 14)}</g>`;
const ribs = (x, s) => `<g transform="translate(${x} 700) scale(${s})">${[0, 1, 2, 3].map((i) => path(`M${i * 46} 0 C${i * 46 - 34} -70 ${i * 46 - 10} ${-150 + i * 14} ${i * 46 + 44} ${-160 + i * 16}`, "none", INK, 23) + path(`M${i * 46} 0 C${i * 46 - 34} -70 ${i * 46 - 10} ${-150 + i * 14} ${i * 46 + 44} ${-160 + i * 16}`, "none", "#F1EFE2", 15)).join("")}</g>`;
export const boneHill = () => scene("lair-bone", ["#1C3140", "#4E7580", "#C9DCD6"],
  [150, 112].map((r) => ell(820, 150, r, r, "#F4FBEF", 0.14)).join("") + ell(820, 150, 78, 78, "#F4FBEF") + ell(796, 134, 13, 10, "#D3E2D8") + ell(846, 170, 18, 13, "#D3E2D8") +
  each(12, (i) => peak(-820 + i * 235, 780, 300, 330 + ((i * 67) % 120), ["#44626C", "#587B84", "#73989C"], i % 2 ? 9 : -8, "#A9C6C2")) +
  [[90, 1.35], [1110, 1.45], [-330, 1.4], [1500, 1.3]].map(([x, s]) => bare(x, s)).join("") + ribs(180, 0.8) + ribs(930, 0.62) + ribs(-640, 0.9) + ribs(1700, 0.9) +
  each(12, (i) => cloud(-860 + i * 250, 690 - (i % 3) * 40, 1.25 + (i % 2) * 0.35, ["#F7FBF6", "#E2EEE9", "#C6DAD6"], "#9DB9B7")), "#5F7F7E", "#7E9E9A");

export const LAIRS = { bull: fireMountain, boy: fireWood, spider: webCave, gold: goldHall, bone: boneHill };
