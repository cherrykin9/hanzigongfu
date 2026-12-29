// Scenery as SVG strings. Full screens are drawn on an 1180x820 stage and overflow it, so other screen shapes show more scenery instead of bars.
import { INK, GOLD, RED, path, line, flat, ell, oval, shape, ribbon, peak, cloud, use, GOLD_BANDS, PINK_BANDS, BLUE, TEAL, FAR } from "./kit.js";

const defs = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FA9A6"/><stop offset=".55" stop-color="#9BD0BF"/><stop offset="1" stop-color="#F8E6B0"/></linearGradient><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE9C0" stop-opacity="0"/><stop offset=".55" stop-color="#FBE9C0" stop-opacity=".75"/><stop offset="1" stop-color="#FBE9C0" stop-opacity="0"/></linearGradient><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8E6B0" stop-opacity="0"/><stop offset=".85" stop-color="#F8E6B0"/></linearGradient></defs>`;
const svg = (body, w = 1180, h = 820) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" overflow="visible">${defs}${body}</svg>`;
const sky = (x = -900, w = 3000) => `<rect x="${x}" y="-900" width="${w}" height="901" fill="#4FA9A6"/><rect x="${x}" width="${w}" height="820" fill="url(#sky)"/><rect x="${x}" y="819" width="${w}" height="900" fill="#F8E6B0"/>` + Array.from({ length: Math.round(w / 20) }, (_, i) => ell(x + ((i * 197) % w), (i * 89) % 420, 1.6, 1.6, "#FFF3C4", 0.6)).join("");
const mist = (y, h, x = -900, w = 3000) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#mist)"/>`;

const roof = (x, y, w, h, c) => { const k = w / 2; return shape(`M${x - k - 10} ${y - 10} C${x - k + 4} ${y - 2} ${x - k * 0.55} ${y - h * 0.4} ${x - k * 0.34} ${y - h} L${x + k * 0.34} ${y - h} C${x + k * 0.55} ${y - h * 0.4} ${x + k - 4} ${y - 2} ${x + k + 10} ${y - 10} C${x + k + 8} ${y + 2} ${x + k} ${y + 7} ${x + k - 10} ${y + 7} L${x - k + 10} ${y + 7} C${x - k} ${y + 7} ${x - k - 8} ${y + 2} ${x - k - 10} ${y - 10} Z`, c, [-0.4, -0.2, 0, 0.2, 0.4].map((t) => line(`M${x + t * w * 0.6} ${y - h} Q${x + t * w * 0.75} ${y - h * 0.4} ${x + t * w * 1.2} ${y + 8}`, INK, 2, 0.35)).join("")) + line(`M${x - k * 0.36} ${y - h} H${x + k * 0.36}`, GOLD, 5); };
export const house = (x, y, w, c, wall = "#FFF0CF") => path(`M${x - w * 0.36} ${y} V${y - w * 0.42} H${x + w * 0.36} V${y} Z`, wall) + path(`M${x - w * 0.11} ${y} V${y - w * 0.27} Q${x} ${y - w * 0.36} ${x + w * 0.11} ${y - w * 0.27} V${y} Z`, "#9A4B34", INK, 2.4) + ell(x - w * 0.23, y - w * 0.2, w * 0.055, w * 0.055, "#F2B64C") + ell(x + w * 0.23, y - w * 0.2, w * 0.055, w * 0.055, "#F2B64C") + roof(x, y - w * 0.42, w, w * 0.34, c);
export const pagoda = (x, y, w, n, c, wall) => { let o = "", yy = y; for (let i = 0; i < n; i++) { const k = w * (1 - i * 0.17); o += path(`M${x - k * 0.32} ${yy} V${yy - 40} H${x + k * 0.32} V${yy} Z`, wall) + path(`M${x - 8} ${yy - 4} V${yy - 24} Q${x} ${yy - 32} ${x + 8} ${yy - 24} V${yy - 4} Z`, "#7CF0C4", INK, 2); yy -= 40; } let o2 = ""; yy = y; for (let i = 0; i < n; i++) { yy -= 40; o2 += roof(x, yy, w * (1 - i * 0.17), 20, c); } return o + o2 + line(`M${x} ${yy - 20} V${yy - 44}`, INK, 5) + oval(x, yy - 44, 5, 5, GOLD, 2); };
const bamboo = (x, y, h, lean = 0, s = 1) => { const top = x + lean; let o = path(`M${x - 6 * s} ${y} Q${(x + top) / 2 - 7 * s} ${y - h / 2} ${top - 4 * s} ${y - h} L${top + 4 * s} ${y - h} Q${(x + top) / 2 + 6 * s} ${y - h / 2} ${x + 7 * s} ${y} Z`, "#5FA45A", INK, 2.4); for (let i = 1; i < h / (38 * s); i++) { const t = (i * 38 * s) / h, px = x + lean * t * t; o += line(`M${px - 7 * s} ${y - h * t} H${px + 7 * s}`, "#2C6650", 3 * s); } const leaf = (a, k) => { const ly = y - h * k, lx = x + lean * k * k; return `<g transform="translate(${lx} ${ly}) rotate(${a}) scale(${s})">${path("M0 0 C12 -11 34 -11 48 0 C34 7 12 8 0 0 Z", a % 2 ? "#7DBE6A" : "#4E9A5E", INK, 2)}</g>`; }; return o + [[-25, 0.98], [20, 0.97], [205, 0.98], [165, 0.95], [31, 0.75], [190, 0.72], [-12, 0.55]].map(([a, k]) => leaf(a, k)).join(""); };
const lotus = (x, y, s, c = "#F2A09A") => `<g transform="translate(${x} ${y}) scale(${s})">${[-62, 62, -34, 34, 0].map((a, i) => `<g transform="rotate(${a})">${path("M0 0 C-17 -16 -13 -38 0 -50 C13 -38 17 -16 0 0 Z", i < 2 ? "#E07F7C" : i < 4 ? c : "#FCD3C8", INK, 2.6)}</g>`).join("")}${path("M-34 2 Q0 14 34 2 Q22 -8 0 -6 Q-22 -8 -34 2 Z", "#5FA45A", INK, 2.6)}</g>`;
const island = (x, y, w, grass = ["#6FAF68", "#9CCB7C"], rock = ["#8A5A48", "#B07A58", "#D3A273"]) => rock.map((c, i) => { const k = 1 - i * 0.26; return path(`M${x - (w / 2) * k} ${y + 6} C${x - w * 0.42 * k} ${y + w * 0.2 * k} ${x - w * 0.16 * k} ${y + w * 0.22 * k} ${x - w * 0.06 * k} ${y + w * 0.4 * k} C${x + w * 0.08 * k} ${y + w * 0.28 * k} ${x + w * 0.36 * k} ${y + w * 0.26 * k} ${x + (w / 2) * k} ${y + 6} Z`, c, INK, i ? 1.6 : 3); }).join("") + oval(x, y, w / 2, w * 0.13, grass[0]) + ell(x - w * 0.03, y - w * 0.018, w * 0.42, w * 0.085, grass[1]);


const ledge = (x, y, w) => shape(`M${x} ${y} H${x + w} C${x + w + 14} ${y + 8} ${x + w} ${y + 34} ${x + w - 26} ${y + 32} C${x + w * 0.7} ${y + 62} ${x + w * 0.4} ${y + 58} ${x + w * 0.32} ${y + 36} C${x + 30} ${y + 44} ${x - 16} ${y + 24} ${x} ${y} Z`, "#A06C50", line(`M${x + 20} ${y + 28} Q${x + w / 2} ${y + 44} ${x + w - 20} ${y + 24}`, "#D3A273", 4)) + shape(`M${x - 8} ${y - 4} Q${x + w / 2} ${y - 16} ${x + w + 8} ${y - 4} C${x + w + 10} ${y + 12} ${x + w * 0.85} ${y + 8} ${x + w * 0.76} ${y + 16} C${x + w * 0.66} ${y + 8} ${x + w * 0.55} ${y + 10} ${x + w * 0.45} ${y + 18} C${x + w * 0.35} ${y + 8} ${x + w * 0.2} ${y + 12} ${x + w * 0.12} ${y + 16} C${x + 6} ${y + 10} ${x - 12} ${y + 12} ${x - 8} ${y - 4} Z`, "#6FAF68", line(`M${x + 6} ${y - 2} Q${x + w / 2} ${y - 11} ${x + w - 6} ${y - 2}`, "#B9DE8E", 4));

const farPeaks = (from, to) => { let o = ""; for (let x = from, i = 0; x < to; x += 235, i++) o += peak(x, 860, 235 + (i % 3) * 18, 560 + ((i * 67) % 150), FAR, i % 2 ? 9 : -8); return o; };
// a long wavy ribbon from x0 to x1
const wavy = (x0, x1, y, amp, width, bands, o) => ribbon(Array.from({ length: Math.round((x1 - x0) / 210) }, (_, i) => [x0 + i * 210, y + (i % 2 ? amp : -amp) * (0.6 + ((i * 37) % 10) / 14)]), width, bands, { taper: 0.12, ...o });

// --- islands on the map, in the order of a chapter's areas; the hero stands at `hero`
export const ISLANDS = [
  { box: [55, 440, 300, 335], hero: [228, 440], cover: [[130, 548], [280, 552], [205, 580]] },
  { box: [345, 290, 260, 385], hero: [420, 330], cover: [[410, 452], [550, 456], [478, 486]] },
  { box: [622, 520, 262, 255], hero: [606, 415], cover: [[680, 552], [830, 556], [752, 584]] },
  { box: [705, 175, 215, 345], hero: [752, 195], cover: [[752, 318], [880, 330], [815, 352]] },
];
export const BOSS_BOX = [915, 145, 260, 380];

const island4 = [
  () => island(205, 570, 300) + house(130, 562, 104, "#4B8E8B") + house(282, 564, 100, RED) + house(207, 576, 128, "#D9803A"),
  () => island(478, 470, 250) + bamboo(395, 470, 150, -14, 0.8) + bamboo(560, 472, 165, 16, 0.85) + bamboo(432, 478, 175, 6, 0.9) + bamboo(528, 482, 135, -6, 0.8),
  () => island(752, 566, 260, ["#3F8FA8", "#7CC3C9"]) + lotus(675, 568, 0.8) + lotus(828, 570, 0.85, "#F6C1A6") + lotus(752, 584, 1.15),
  () => island(815, 330, 200) + peak(775, 336, 74, 110, TEAL) + peak(862, 336, 78, 128, BLUE, 4) + peak(817, 342, 86, 160, TEAL, -3),
];
const PURPLE_BANDS = [[-1, 1, "#6A4596"], [-0.4, 0.6, "#9A78BD"]];

// open: which of the four islands are unlocked; heroSvg stands on island heroAt
// the boss's home, floating at 1040, 312
export const darkCity = () => [170, 145, 120, 95].map((k) => ell(1040, 235, k, k * 0.72, "#3B2459", 0.12)).join("") + island(1040, 312, 230, ["#4B2A6C", "#73509B"], ["#2A1442", "#3B2459", "#53337A"]) + pagoda(975, 308, 78, 2, "#53337A", "#2F1B4A") + pagoda(1108, 308, 78, 2, "#53337A", "#2F1B4A") + pagoda(1041, 314, 122, 3, "#6A4596", "#3B2459") + ribbon([[910, 335], [980, 350], [1050, 330], [1120, 354], [1180, 330]], 34, PURPLE_BANDS, { stroke: "#2A1442" });

export function mapScene(open, heroSvg, heroAt) {
  const [hx, hy] = ISLANDS[heroAt].hero;
  return svg(sky() + farPeaks(-820, 2000) + wavy(-900, 2100, 135, 42, 92, GOLD_BANDS, { w: 1.8 }) + mist(320, 240) + `<rect x="-900" y="690" width="3000" height="172" fill="url(#fade)"/>` +
    peak(20, 1100, 230, 660, BLUE, 12) + peak(1150, 1100, 250, 600, BLUE, -10) + peak(545, 1100, 220, 490, TEAL, 8) + peak(420, 1100, 190, 410, BLUE, -6) + peak(-260, 1100, 240, 560, TEAL) + peak(1430, 1100, 240, 520, TEAL) + mist(560, 260) +
    ribbon([[40, 700], [240, 600], [360, 500], [540, 490], [660, 570], [830, 550], [890, 430], [830, 340], [950, 285], [1080, 280]], 84, GOLD_BANDS, { taper: 0.3, wave: 0.22, stroke: "#C98639", w: 2.4 }) +
    cloud(70, 690, 0.72) +
    island4.map((draw, i) => draw() + (open[i] ? "" : ISLANDS[i].cover.map(([x, y]) => cloud(x, y, 0.78)).join(""))).join("") +
    darkCity() +
    `<rect x="-900" y="815" width="3000" height="286" fill="url(#fade)"/>` + use(heroSvg, hx, hy, 128) + cloud(1130, 600, 0.8) + cloud(610, 790, 1));
}

export function dojoScene({ lanterns = true } = {}) {
  const pillar = (x) => shape(`M${x - 28} 600 V40 H${x + 28} V600 Z`, "#B8392B", flat(`M${x + 6} 20 H${x + 40} V620 H${x + 6} Z`, "#2B1238", 0.2)) + path(`M${x - 38} 600 H${x + 38} V636 H${x - 38} Z`, "#6E5A62");
  const lantern = (x) => line(`M${x} 50 V96`, INK, 3) + oval(x, 134, 42, 38, RED) + line(`M${x - 18} 100 Q${x - 30} 134 ${x - 18} 168 M${x} 97 V171 M${x + 18} 100 Q${x + 30} 134 ${x + 18} 168`, "#8E2420", 2.4) + path(`M${x - 18} 92 H${x + 18} V102 H${x - 18} Z M${x - 18} 166 H${x + 18} V176 H${x - 18} Z`, GOLD, INK, 2.4) + line(`M${x - 6} 178 V204 M${x + 6} 178 V204`, GOLD, 3);
  return svg(sky() + farPeaks(-820, 2000) + wavy(-900, 2100, 115, 38, 82, GOLD_BANDS) + mist(360, 260) +
    flat("M-900 600 H2100 V1720 H-900 Z", "#C98F54") + Array.from({ length: 12 }, (_, i) => line(`M-900 ${612 + i * 48 + i * i * 2} H2100`, "#8A5A3A", 3, 0.6)).join("") + line("M-900 600 H2100", INK, 5) +
    [-560, 30, 1150, 1740].map(pillar).join("") +
    shape("M-900 -900 H2100 V46 H1190 Q590 84 -10 46 H-900 Z", "#2E7F86", line("M-900 36 H-10 Q590 74 1190 36 H2100", GOLD, 5)) + (lanterns ? [150, 1030].map(lantern).join("") : ""));
}

// --- explore: layers for the scrolling world, sized for the widest screen at each scroll speed
export const FAR_SIZE = [2300, 820], NEAR_SIZE = [2800, 820], GROUND_SIZE = [1600, 170];
export const farLayer = () => svg(sky(0, 2300) + farPeaks(60, 2400) + wavy(-120, 2500, 215, 45, 100, GOLD_BANDS) + wavy(-160, 2500, 405, 34, 60, PINK_BANDS, { stroke: "#D98A78" }) + mist(380, 260, 0, 2300), ...FAR_SIZE);
// the same sky for a still screen, wide enough for any phone
export const wideSky = () => svg(sky() + farPeaks(-830, 2000) + wavy(-960, 2200, 215, 45, 100, GOLD_BANDS) + wavy(-1000, 2200, 405, 34, 60, PINK_BANDS, { stroke: "#D98A78" }) + mist(380, 260) + `<rect x="-900" y="690" width="3000" height="172" fill="url(#fade)"/>`);
const spread = (n, gap, draw) => Array.from({ length: n }, (_, i) => draw(60 + i * gap, i)).join("");
export function nearLayer(type) {
  const hills = spread(7, 430, (x, i) => peak(x + 170, 780, 200 + (i % 2) * 25, 300 + ((i * 53) % 90), i % 2 ? TEAL : BLUE, i % 2 ? -8 : 8));
  const extra = {
    home: () => spread(5, 580, (x, i) => house(x + 130, 706, 250, ["#4B8E8B", "#D9803A", RED][i % 3]) + bamboo(x + 330, 720, 360 + (i % 2) * 90, i % 2 ? -18 : 22, 1.1)),
    bamboo: () => spread(12, 235, (x, i) => bamboo(x, 720, 420 + ((i * 71) % 190), i % 2 ? -26 : 32, 1.2 + (i % 3) * 0.18)),
    flower: () => spread(9, 310, (x, i) => lotus(x + 60, 700, 2.3 + (i % 3) * 0.5, i % 2 ? "#F2A09A" : "#F6C1A6")),
    cloud: () => spread(6, 470, (x, i) => peak(x, 780, 230, 520 - (i % 2) * 90, i % 2 ? BLUE : TEAL)) + spread(14, 205, (x, i) => cloud(x, 690 - (i % 3) * 95, 1.15 + (i % 2) * 0.35)),
  }[type]();
  return svg(hills + mist(520, 200, 0, 2800) + `<g opacity=".85">${extra}</g>`, ...NEAR_SIZE);
}
// a still picture of an area, for talking to its villager
export const villageScene = (type) => svg([[farLayer(), -560, 0, FAR_SIZE], [nearLayer(type), -780, 0, NEAR_SIZE], ...[-1200, 400].map((x) => [groundTile().replace('"visible"', '"hidden"'), x, 686, GROUND_SIZE])]
  .map(([s, x, y, [w, h]]) => s.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" `)).join(""));
// walking surface is 14 below the top edge; both ends match so it can repeat
export const groundTile = () => svg(shape("M-20 14 H1620 V190 H-20 Z", "#6FAF68", flat("M-20 56 Q200 40 420 60 Q700 82 980 56 Q1300 34 1620 56 V190 H-20 Z", "#A06C50") + flat("M-20 92 Q400 72 800 98 Q1200 116 1620 92 V190 H-20 Z", "#7E4F3E") + line("M-20 22 H1620", "#B9DE8E", 5) + line("M-20 56 Q200 40 420 60 Q700 82 980 56 Q1300 34 1620 56", INK, 3, 0.6), 4), ...GROUND_SIZE);
export const ledgeArt = (w) => svg(ledge(14, 20, w - 28), w, 84);
export const coinArt = () => svg(`<circle cx="22" cy="22" r="19" fill="${GOLD}" stroke="${INK}" stroke-width="3.4"/><rect x="15.5" y="15.5" width="13" height="13" rx="2" fill="#FFF6DC" stroke="${INK}" stroke-width="2.8"/>`, 44, 44);

// --- shop and belts
export const cloudArt = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-200 -130 400 190">${cloud(0, 0, 1.75)}</svg>`;
export const raysArt = () => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-380 -380 760 760" overflow="visible">${Array.from({ length: 18 }, (_, i) => `<path d="M0 0 L-34 -380 L34 -380 Z" transform="rotate(${i * 20})" fill="#FFF3C4" opacity=".5"/>`).join("")}</svg>`;
export const beltArt = (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 72">${shape("M4 14 Q60 34 116 14 L118 34 Q60 54 2 34 Z", c, line("M8 22 Q60 41 112 22", "#fff", 3, 0.4), 4) + path("M52 34 L34 62 L50 68 L62 40 Z M60 36 L70 70 L86 64 L72 32 Z", c, INK, 4) + path("M48 24 H74 V44 H48 Z", c, INK, 4)}</svg>`;
const ITEM_BOX = { bow: "-52 -90 110 180", daggers: "-66 -84 132 130", dart: "-46 -118 92 182", swords: "-64 -112 128 176", sabres: "-64 -112 128 176", fan: "-96 -104 192 124", nunchaku: "-54 -94 74 124", rod: "-82 -152 114 226", brush: "-52 -158 104 250" };
export const itemSvg = (id, weapon) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ITEM_BOX[id] || "-50 -152 100 230"}">${weapon}</svg>`;

// the kung fu training post he tries weapons on in the shop, its arms towards him
export function woodenDummy() {
  const arm = (y, tilt, w = 74) => `<g transform="rotate(${tilt} 100 ${y})">${shape(`M96 ${y - 10} H${100 - w} Q${88 - w} ${y} ${100 - w} ${y + 10} H96 Z`, "#D9A066", line(`M92 ${y + 5} H${104 - w}`, "#A86B3C", 4, 0.6))}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 330" overflow="visible">${shape("M44 304 Q44 288 62 288 H150 Q168 288 168 304 V320 H44 Z", "#7E4F3E", line("M50 312 H162", "#5D3B33", 4))}` +
    shape("M92 226 L54 250 L62 286 L80 284 L74 258 L100 244 Z", "#D9A066") + arm(112, 14) + arm(134, -8) + arm(186, 0, 66) +
    shape("M70 40 Q70 14 106 14 Q142 14 142 40 V292 H70 Z", "#C98A52", flat("M118 0 H150 V300 H118 Z", "#A86B3C", 0.45) + line("M84 100 V170 M94 200 V270 M108 150 V230 M84 220 V280", "#A86B3C", 3, 0.6) + flat("M60 34 H150 V50 H60 Z", "#D8432F") + flat("M60 160 H150 V170 H60 Z M60 206 H150 V216 H60 Z", "#E8BE4A"), 4) +
    line("M80 70 q7 -8 14 0 M106 70 q7 -8 14 0", INK, 4) + line("M92 86 q8 8 16 0", INK, 4) + ell(78, 82, 6, 4, "#E8604A", 0.5) + ell(122, 82, 6, 4, "#E8604A", 0.5) + "</svg>";
}
