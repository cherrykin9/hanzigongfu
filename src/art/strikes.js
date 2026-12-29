// How each weapon moves when he gets an answer right, what flies across to the demon, and how he blocks after a miss.
// t runs from 0 to 1 over STRIKE_MS. Looks only: no weapon hits harder. The last hit has to land before the next question.
import { hero, WEAPONS, PAIRS, bowArt, daggerArt, dartHead, dyed, rope } from "./chars.js";
import { INK, GOLD, RED, path, line, flat, ell, oval, shape } from "./kit.js";

export const STRIKE_MS = 900;

const RAD = Math.PI / 180, clamp = (x) => Math.min(1, Math.max(0, x)), ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const part = (t, a, b) => clamp((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k, f = (n) => n.toFixed(1);
const list = (n, make) => Array.from({ length: n }, (_, i) => make(i)).join("");
const g = (move, inside, o = 1) => `<g transform="${move}" opacity="${f(o * 10) / 10}">${inside}</g>`;
// keys: [t, arm, weapon, step forward, weapon slid along itself, and for a pair the other arm and weapon]
function at(keys, t) {
  const i = Math.max(1, keys.findIndex((k) => k[0] >= t)), b = keys.at(t >= 1 ? -1 : i), a = keys[keys.indexOf(b) - 1], k = ease(part(t, a[0], b[0]));
  return [1, 2, 3, 4, 5, 6].map((n) => mix(a[n] || 0, b[n] || 0, k));
}

// --- weapons with a moving part
const fan = (o) => {
  const p = (d, r) => `${f(Math.sin(d * o * RAD) * r)} ${f(-Math.cos(d * o * RAD) * r)}`;
  return shape(`M${p(-68, 24)} L${p(-68, 92)} A92 92 0 0 1 ${p(68, 92)} L${p(68, 24)} A24 24 0 0 0 ${p(-68, 24)} Z`, "#FFF3D2", (o > 0.5 ? ell(0, -58, 26 * o, 26, "#E4573F") : "") + path(`M${p(-68, 88)} A88 88 0 0 1 ${p(68, 88)}`, "none", RED, 9)) +
    line([-60, -40, -20, 0, 20, 40, 60].map((d) => `M0 0 L${p(d, 90)}`).join(" "), "#8A5A3A", 2.2, 0.75) + line(`M0 0 L${p(-68, 92)} M0 0 L${p(68, 92)}`, INK, 5) + line(`M0 0 L${p(-68, 90)} M0 0 L${p(68, 90)}`, "#B8683A", 2.4) + oval(0, 0, 6, 6, GOLD, 2.4);
};
const petal = (x, y, r, turn, c = "#F7B6C4") => g(`translate(${f(x)} ${f(y)}) rotate(${f(turn)}) scale(${r})`, path("M0 0 C-9 -6 -8 -18 0 -22 C8 -18 9 -6 0 0 Z", c, "#A83A56", 1.6));
const umbrella = (o, spin) => {
  const w = mix(13, 74, o), low = mix(-52, -84, o), ribs = [0, 1, 2, 3, 4, 5].map((i) => Math.sin(((i / 6) * 2 * Math.PI + spin) % (2 * Math.PI))), hem = [6, 5, 4, 3, 2, 1].map((i) => `Q${f((i - 3.5) * w / 3 + w / 6)} ${low - 12 * o} ${f((i - 1) * w / 3 - w)} ${low}`).join(" ");
  return path("M-4 -96 H4 V54 H-4 Z", "#B98254", INK, 2.6) + path("M-6 46 H6 V62 H-6 Z", GOLD, INK, 2.6) +
    shape(`M0 -148 C${w / 2} -144 ${w * 0.9} -120 ${w} ${low} ${hem} C${-w * 0.9} -120 ${-w / 2} -144 0 -148 Z`, "#E98A9C", flat(`M10 -150 H${w + 6} V${low + 6} H${w * 0.6} Q${w * 0.6} -120 10 -150 Z`, "#A83A56", 0.3) +
      line(ribs.map((x) => `M0 -147 Q${f(x * w * 0.6)} -130 ${f(x * w)} ${low}`).join(" "), "#A83A56", 2.4, 0.6) + (o > 0.6 ? ribs.map((x, i) => (Math.cos((i / 6) * 2 * Math.PI + spin) > 0 ? ell(x * w * 0.66, -108, 8 * Math.sqrt(1 - x * x) + 1, 8, "#FFF6F0") : "")).join("") : "")) +
    path("M-4 -156 H4 V-145 H-4 Z", GOLD, INK, 2.4);
};
const fish = (bite = 0) => shape("M0 0 C16 8 20 30 12 46 L20 62 L2 54 L-14 64 L-8 46 C-18 30 -14 8 0 0 Z", "#F08A5C", flat("M4 0 C22 10 20 40 8 50 H30 V0 Z", "#B9472E", 0.35) + line("M-8 26 q5 5 10 0 q5 5 10 0 M-7 36 q5 5 10 0 q4 4 7 0", "#B9472E", 2), 2.6) + ell(-4, 14, 3, 3.6, INK) + (bite ? path("M-6 2 L0 -9 L6 2", "#fff", INK, 2) : "");
const bareRod = () => WEAPONS.rod().split("<g transform=\"translate(48")[0].replace("M26 -142 L48 -92", "M26 -142 L26 -142") + "</g>";
const tassel = (t) => line([-2, -1, 0, 1, 2].map((i) => `M${i * 3} -96 Q${i * 6 + 9 * Math.sin(t * 40 + i)} -80 ${f(i * 8 + 13 * Math.sin(t * 40 + i + 1))} -58`).join(" "), INK, 8) + line([-2, -1, 0, 1, 2].map((i) => `M${i * 3} -96 Q${i * 6 + 9 * Math.sin(t * 40 + i)} -80 ${f(i * 8 + 13 * Math.sin(t * 40 + i + 1))} -58`).join(" "), RED, 5);
const stick = (d) => path("M-6 0 H6 V74 H-6 Z", "#2E7F72") + path("M-7 -2 H7 V10 H-7 Z M-7 64 H7 V76 H-7 Z", GOLD);
const nunchaku = (bend) => path("M-6 -62 H6 V14 H-6 Z", "#2E7F72") + path("M-7 -66 H7 V-54 H-7 Z M-7 4 H7 V16 H-7 Z", GOLD) + g(`translate(0 -66) rotate(${f(bend + 180)})`, [5, 13, 21].map((y) => `<ellipse cx="0" cy="${y}" rx="3.6" ry="5" fill="none" stroke="${INK}" stroke-width="3"/>`).join("") + g("translate(0 26)", stick()));

// --- what crosses to the demon, on the 1180 x 820 stage. k: 0 as it leaves, 1 as it lands
const FOE = [1000, 520];
const moon = (color, tilt = 0, size = 1, y = 0) => (k) => g(`translate(${f(mix(330, 950, k))} ${f(500 + y)}) rotate(${tilt}) scale(${f(size * mix(0.7, 1.2, k) * 10) / 10})`, path("M-30 -92 C40 -60 40 60 -30 92 C8 48 8 -48 -30 -92 Z", color, "#fff", 5), 0.92);
const lance = (color, y = 0) => (k) => g(`translate(${f(mix(400, 1000, k))} ${f(480 + y)})`, path("M-190 0 L20 -11 L70 0 L20 11 Z", color, "#fff", 4), 0.95);
const waves = (color) => (k) => list(4, (i) => { const x = mix(360, 1000, k) - i * 62, h = (96 - i * 20) * (0.5 + k / 2); return x < 330 ? "" : path(`M${f(x - 40)} 694 Q${f(x + 6)} ${f(690 - h)} ${f(x + 34)} ${f(676 - h)} Q${f(x + 26)} ${f(690 - h / 2)} ${f(x + 46)} 694 Z`, color, "#fff", 4, `opacity="${0.95 - i * 0.2}"`); });
const crack = (k) => { const xs = Array.from({ length: 12 }, (_, i) => [340 + i * 60, 694 + (i % 2 ? 9 : -9)]).filter(([x]) => x < mix(340, 1040, k)); return line("M" + xs.map((p) => p.join(" ")).join(" L"), INK, 12) + line("M" + xs.map((p) => p.join(" ")).join(" L"), "#FFB25C", 5) + xs.slice(-6).map(([x], i, a) => { const h = Math.sin((i + 1) / (a.length + 1) * Math.PI) * 90; return g(`translate(${x} ${f(680 - h)}) rotate(${x * 3})`, path("M-15 -8 L2 -16 L16 -3 L9 13 L-11 11 Z", "#A88F78", INK, 3)); }).join(""); };
const gust = (k) => list(5, (i) => { const x = mix(330, 940, k) - i * 26, y = 400 + i * 52; return line(`M${f(x - 170)} ${y} C${f(x - 90)} ${y - 26} ${f(x - 50)} ${y + 24} ${f(x)} ${y} c34 -20 58 6 38 26 c-16 14 -34 0 -24 -14`, "#fff", 13, 0.75) + line(`M${f(x - 170)} ${y} C${f(x - 90)} ${y - 26} ${f(x - 50)} ${y + 24} ${f(x)} ${y} c34 -20 58 6 38 26 c-16 14 -34 0 -24 -14`, "#7FC9D9", 6); });
const petals = (k) => list(16, (i) => petal(mix(330, 1010, clamp(k * 1.25 - (i % 5) * 0.05)), 500 + Math.sin(i * 2.4 + k * 5) * (40 + i * 5), 1.4 + (i % 3) * 0.3, i * 50 + k * 500, i % 3 ? "#F7B6C4" : "#fff"));
const sweets = (k) => list(5, (i) => { const x = mix(340, 1000, clamp(k * 1.2 - i * 0.05)), y = 480 + i * 14 - Math.sin(clamp(k * 1.2 - i * 0.05) * Math.PI) * (120 + i * 26); return oval(x, y, 19, 18, "#D8322F") + ell(x - 6, y - 7, 5, 4, "#fff", 0.85); });
const ring = (k) => g(`translate(${f(mix(350, 960, k))} 500)`, `<ellipse rx="26" ry="${f(mix(40, 90, k))}" fill="#FFF0B4" fill-opacity=".5" stroke="#fff" stroke-width="12"/><ellipse rx="26" ry="${f(mix(40, 90, k))}" fill="none" stroke="#F0A93C" stroke-width="6"/>`);
const whirl = (k) => g(`translate(${f(mix(350, 980, k))} 490) rotate(${f(k * 900)})`, list(3, (i) => g(`rotate(${i * 120})`, path("M0 -16 C34 -60 74 -30 66 8 C56 -20 30 -24 0 -16 Z", "#8FE0CC", "#fff", 4))));
const cross = (color) => (k) => moon(color, 34, 1.3)(k) + moon(color, -34, 1.3)(k);
const arrow = (y, size = 1) => (k) => g(`translate(${f(mix(400, 985, k))} ${f(500 + y * k)}) scale(${size})`, path("M-250 -4 L10 -6 V-20 L64 0 L10 20 V6 L-250 4 Z", "#FFE48A", "#fff", 4) + path("M-120 0 l-22 -20 h34 l22 20 l-22 20 h-34 Z", "#FFC23C", "#fff", 3), 0.95);
const thrown = (y) => (k, colour) => g(`translate(${f(mix(390, 985, k))} ${f(480 + y * k)})`, line("M-210 0 H-50 M-170 -16 H-60 M-170 16 H-60", "#E4F6FC", 7, 0.8) + g("rotate(90) scale(1.5)", dyed("daggers", daggerArt(), colour)));
const INKED = "M770 430 C850 330 950 400 1010 470 S1130 560 1150 430";
const stroke = (k) => [[74, INK, 1], [58, "#2B2036", 1], [8, "#8C7CB0", 0.7]].map(([w, c, o]) => `<path d="${INKED}" pathLength="100" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" opacity="${o}" stroke-dasharray="${f(Math.max(0.1, k * 100))} 200"/>`).join("") ;
const drops = (k) => list(9, (i) => ell(800 + i * 44, 560 + (i % 3) * 30 + k * 50, 9 - (i % 4), 12 - (i % 4), "#2B2036", 1 - k));

// [t, arm, weapon, step, slide] for each; shots: [leaves, lands, what]; hits: when the demon is struck, the last one hardest
export const MOVES = {
  staff: { keys: [[0, 20, -24, 0], [0.12, 72, -54, 20], [0.52, 118, -692, 50], [0.68, 52, -812, 130], [0.86, 52, -812, 120], [1, 62, -798, 0]], trail: [0.1, 0.76, 0.11, [[122, 60], [-70, -34]], "#FFE48A"], shots: [[0.66, 0.8, waves("#FFD65C")]], hits: [0.8], color: "#FFD65C", shake: 0.68 },
  sabre: { keys: [[0, 20, -24, 0], [0.2, 118, 16, 30], [0.4, 48, -112, 90], [0.5, 48, -118, 100], [0.68, 116, 10, 130], [0.84, 112, 0, 120], [1, 62, -78, 0]], trail: [0.22, 0.78, 0.16, [[124, 40]], "#BFE6F5"], shots: [[0.36, 0.52, moon("#BFE6F5", 24)], [0.62, 0.78, moon("#E4F6FC", -24, 1.25)]], hits: [0.52, 0.78], color: "#BFE6F5" },
  sword: { keys: [[0, 20, -24, 0], [0.24, -22, -84, -30, -10], [0.36, 76, -92, 140, 26], [0.52, 76, -92, 140, 26], [0.68, 96, -20, 120], [0.84, 96, -20, 100], [1, 62, -78, 0]], trail: [0.54, 0.78, 0.14, [[124, 40]], "#E4F0F6"], shots: [[0.32, 0.46, lance("#DCEFF8")], [0.6, 0.76, moon("#E4F0F6", -30, 0.9)]], hits: [0.46, 0.76], color: "#DCEFF8" },
  jade: { keys: null, color: "#8FE8BE" },
  spear: { keys: [[0, 20, -24, 0], [0.14, 30, -88, -20, -34], [0.24, 64, -90, 70, 30], [0.34, 44, -86, 30, -30], [0.44, 66, -92, 90, 30], [0.56, 40, -84, 30, -40], [0.68, 72, -90, 150, 44], [0.84, 72, -90, 140, 40], [1, 62, -78, 0]], shots: [[0.2, 0.32, lance("#FFD9C2", 40)], [0.4, 0.52, lance("#FFD9C2", -30)], [0.64, 0.76, lance("#FF9C7A", 6)]], hits: [0.32, 0.52, 0.76], color: "#FFB08A", draw: (t, base) => base + tassel(t) },
  guandao: { keys: [[0, 20, -24, 0], [0.34, 104, 24, -20], [0.42, 106, 28, -20], [0.68, 34, -148, 130], [0.86, 34, -150, 120], [1, 62, -78, 0]], trail: [0.42, 0.84, 0.24, [[146, 40]], "#A9EBDC"], shots: [[0.56, 0.78, moon("#A9EBDC", 8, 1.7)]], hits: [0.78], color: "#A9EBDC" },
  hammer: { keys: [[0, 20, -24, 0], [0.36, 104, 10, -10], [0.46, 106, 14, -10], [0.6, 40, -128, 110], [0.84, 40, -128, 110], [1, 62, -78, 0]], trail: [0.47, 0.68, 0.12, [[126, 70]], "#FFC46B"], shots: [[0.6, 0.78, crack]], hits: [0.78], color: "#FFB25C", shake: 0.6 },
  nunchaku: { keys: [[0, 20, -24, 0], [0.14, 66, -40, 20], [0.24, 80, 10, 30], [0.34, 58, -80, 40], [0.44, 80, 10, 50], [0.54, 70, 20, 50], [0.66, 66, -90, 130], [0.84, 66, -90, 120], [1, 62, -78, 0]], trail: [0.12, 0.72, 0.1, null, "#8FE0CC"], shots: [[0.62, 0.78, whirl]], hits: [0.78], color: "#8FE0CC", bend: (t) => (t < 0.62 ? 200 + 1240 * ease(t / 0.62) : 1440) - (t > 0.86 ? 200 * part(t, 0.86, 1) : 0), draw(t) { return nunchaku(this.bend(t)); } },
  fan: { keys: [[0, 20, -24, 0], [0.2, 4, 10, -10], [0.4, 118, 24, 0], [0.58, 60, -92, 100], [0.84, 60, -92, 100], [1, 62, -78, 0]], trail: [0.42, 0.66, 0.14, [[94, 40]], "#fff"], shots: [[0.54, 0.76, gust]], hits: [0.76], color: "#BFEAF2", draw: (t) => fan(t < 0.12 ? mix(1, 0.06, t / 0.12) : mix(0.06, 1, ease(part(t, 0.24, 0.36)))) },
  rod: { keys: [[0, 20, -24, 0], [0.24, 122, 40, -10], [0.42, 56, -72, 70], [0.6, 56, -72, 70], [0.74, 104, -14, 20], [0.86, 100, -18, 10], [1, 62, -78, 0]], shots: [], hits: [0.56], color: "#FFC59B", tug: true, draw: (t, base) => (t < 0.3 || t > 0.92 ? base : bareRod()) },
  umbrella: { keys: [[0, 20, -24, 0], [0.2, -10, -80, -20, -10], [0.36, 72, -84, 90, 20], [0.84, 72, -84, 100, 20], [1, 62, -78, 0]], shots: [[0.4, 0.76, petals]], hits: [0.62, 0.76], color: "#F7B6C4", draw: (t) => umbrella(t < 0.12 ? 1 - t / 0.12 : ease(part(t, 0.3, 0.4)), t * 22) },
  brush: { keys: [[0, 20, -24, 0], [0.18, 126, 20, 0], [0.36, 84, -100, 70], [0.5, 100, -50, 100], [0.68, 50, -112, 130], [0.84, 50, -112, 120], [1, 62, -78, 0]], trail: [0.2, 0.78, 0.18, [[146, 104]], "#4A3A66"], shots: [[0.34, 0.72, stroke]], hits: [0.72], color: "#B9A6E0", stays: true },
  candy: { keys: [[0, 20, -24, 0], [0.18, 118, 26, 0], [0.32, 58, -96, 80], [0.44, 104, 0, 60], [0.6, 52, -106, 130], [0.84, 52, -106, 120], [1, 62, -78, 0]], trail: [0.2, 0.68, 0.12, [[136, 60]], "#FFB3A6"], shots: [[0.3, 0.52, sweets], [0.58, 0.78, sweets]], hits: [0.52, 0.78], color: "#FFB3A6" },
  swords: { keys: [[0, 20, -24, 0, 0, -14, -44], [0.14, 74, -60, 20, 0, 74, -60], [0.52, 96, -700, 40, 0, 96, -700], [0.6, 118, -704, 50, 0, 118, -704], [0.74, 50, -816, 140, 0, 84, -790], [0.88, 50, -816, 130, 0, 84, -790], [1, 62, -798, 0, 0, -10, -760]], trail: [0.1, 0.82, 0.13, [[124, 44]], "#BFE1FF"], shots: [[0.62, 0.78, cross("#BFE1FF")]], hits: [0.78], color: "#BFE1FF" },
  sabres: { keys: [[0, 20, -24, 0, 0, -14, -44], [0.1, 74, -60, 20, 0, 74, -60], [0.34, 96, -420, 40, 0, 96, -420], [0.62, 118, -424, 110, 0, 118, -424], [0.75, 50, -476, 160, 0, 84, -450], [0.88, 50, -476, 150, 0, 84, -450], [1, 62, -438, 0, 0, -10, -400]], trail: [0.08, 0.84, 0.13, [[112, 36]], "#FFC2B4"], shots: [[0.66, 0.8, cross("#FFC2B4")]], hits: [0.8], color: "#FFB3A6", flip: [0.3, 0.64] },
  bow: { keys: [[0, 20, -24, 0, 0, 20], [0.12, 64, 4, 10, 0, 24], [0.26, 66, 4, 10, 0, 60], [0.32, 66, 4, 0, 0, 78], [0.42, 66, 4, 30, 0, 30], [0.48, 66, 4, 20, 0, 78], [0.56, 66, 4, 50, 0, 30], [0.64, 66, 4, 30, 0, 84], [0.72, 66, 4, 70, 0, 100], [0.88, 66, 4, 60, 0, 80], [1, 62, -20, 0, 0, 20]], shots: [[0.27, 0.4, arrow(-50, 0.8)], [0.45, 0.58, arrow(60, 0.8)], [0.65, 0.78, arrow(10, 1.25)]], hits: [0.4, 0.58, 0.78], color: "#FFE48A",
    draw: (t) => bowArt([[0.12, 0.27], [0.32, 0.45], [0.49, 0.65]].reduce((pull, [a, b]) => (t > a && t <= b ? 46 * ease(part(t, a, a + (b - a) * 0.75)) : pull), 0)) },
  daggers: { keys: [[0, 20, -24, 0], [0.12, -10, -40, -10], [0.4, 100, 0, 40], [0.46, 62, -90, 70], [0.52, 112, 0, 60], [0.58, 62, -90, 100], [0.64, 118, 6, 80], [0.72, 56, -96, 140], [0.86, 56, -96, 130], [1, 62, -78, 0]], shots: [[0.44, 0.56, thrown(-60)], [0.56, 0.67, thrown(60)], [0.69, 0.8, thrown(10)]], hits: [0.56, 0.67, 0.8], color: "#DCEFF8", twirl: [0.1, 0.38],
    draw: (t) => WEAPONS.daggers(t < 0.44 || t > 0.93 ? 3 : t < 0.56 ? 2 : t < 0.69 ? 1 : 0) },
  dart: { keys: [[0, 20, -24, 0], [0.12, 96, 0, 0], [0.5, 98, 0, 20], [0.6, 76, 0, 130], [0.76, 76, 0, 120], [0.92, 100, 0, 20], [1, 62, -20, 0]], shots: [], hits: [0.72], color: "#FFC59B", rope: [0.08, 0.52, 0.72, 0.94], draw: (t) => WEAPONS.dart(t > 0.08 && t < 0.94) },
  none: { keys: [[0, 20, -24, 0], [0.16, -30, 0, -20], [0.28, 78, 0, 90], [0.4, 78, 0, 80], [0.52, 20, 0, 60], [0.84, 20, 0, 60], [1, 62, 0, 0]], shots: [[0.26, 0.42, ring], [0.62, 0.78, ring]], hits: [0.42, 0.78], color: "#FFD65C", kick: [0.5, 0.86] },
};
Object.assign(MOVES.jade, { ...MOVES.sword, color: "#8FE8BE", trail: [0.54, 0.84, 0.24, [[128, 30]], "#8FE8BE"], shots: [[0.32, 0.46, lance("#8FE8BE")], [0.6, 0.76, moon("#8FE8BE", -30, 1.1)]] });

function point([arm, weapon], r, bend) {
  const a = arm * RAD, w = weapon * RAD, h = [98 - 40 * Math.cos(a) - 55 * Math.sin(a), 162 - 40 * Math.sin(a) + 55 * Math.cos(a)];
  if (bend === undefined) return `${f(h[0] + r * Math.sin(w))} ${f(h[1] - r * Math.cos(w))}`;
  const b = (weapon + bend) * RAD; // round the chain to the second stick
  return `${f(h[0] + 66 * Math.sin(w) + r * Math.sin(b))} ${f(h[1] - 66 * Math.cos(w) - r * Math.cos(b))}`;
}
function trail(move, t) {
  if (!move.trail || t < move.trail[0] || t > move.trail[1]) return "";
  const [from, , back, blades, color] = move.trail, N = 14, times = Array.from({ length: N + 1 }, (_, i) => Math.max(from, t - (back * i) / N));
  const spot = (hand) => (time, r) => { const k = at(move.keys, time); return hand ? point([k[4], k[5]], r).split(" ").map((v, i) => (i ? v : f(240 - v))).join(" ") : point(k, r, blades ? undefined : move.bend(time)); };
  return (move.keys[0].length > 6 ? [false, true] : [false]).flatMap((hand) => (blades || [[100, 60]]).map(([tip, inner]) => {
    const out = times.map((s) => spot(hand)(s, tip)), inside = times.map((s, i) => spot(hand)(s, tip + (inner - tip) * (1 - i / N))).reverse();
    return flat(`M${out.join(" L")} L${inside.join(" L")} Z`, color, 0.65) + line(`M${out.slice(0, 11).join(" L")}`, "#fff", 5, 0.9);
  })).join("");
}
// where a point beside his hand is on the stage (off: across and along the weapon): the front stance leans the body
function handAt(arm, weapon, step, off = [0, 0]) {
  const [hx, hy] = point([arm, weapon], 0).split(" ").map(Number), w = weapon * RAD, tilt = -4 * RAD;
  const x = hx - off[0] * Math.cos(w) + off[1] * Math.sin(w) - 120, y = hy - off[0] * Math.sin(w) - off[1] * Math.cos(w) - 240;
  return [310 - (120 + x * Math.cos(tilt) - y * Math.sin(tilt) - 6) * 1.2917 + step, 318 + (240 + x * Math.sin(tilt) + y * Math.cos(tilt) + 11) * 1.2917];
}
// a somersault (tucked, forwards) or a twirl on the spot; his shadow stays on the ground
function acrobat(svg, move, t) {
  const over = move.flip && part(t, ...move.flip), round = move.twirl && part(t, ...move.twirl);
  const how = over > 0 && over < 1 ? `translate(0 ${f(-96 * Math.sin(over * Math.PI))}) rotate(${f(-360 * ease(over))} 120 190)` : round > 0 && round < 1 ? `translate(120 0) scale(${Math.cos(round * 4 * Math.PI).toFixed(2)} 1) translate(-120 0)` : "";
  return how ? svg.replace(/^(<svg[^>]*><ellipse[^>]*>)(.*)<\/svg>$/s, `$1<g transform="${how}">$2</g></svg>`) : svg;
}
// the dart goes round over his head, flies out and comes back to his hand
function ropeDart([swing, out, hit, home], [x, y], t, colour) {
  if (t <= swing || t >= home) return "";
  const head = (x1, y1, turn, size = 1.25) => g(`translate(${f(x1)} ${f(y1)}) rotate(${f(turn)}) scale(${size})`, dyed("dart", dartHead(), colour)), cord = (d) => dyed("dart", rope(d), colour);
  if (t < out) {
    const spot = (time) => { const a = ease(part(time, swing, out)) * 4.5 * Math.PI + Math.PI, r = 40 + 130 * part(time, swing, 0.2); return [x - 50 + Math.cos(a) * r, y - 158 + Math.sin(a) * r * 0.26, a]; };
    const [dx, dy, a] = spot(t), ghost = Array.from({ length: 13 }, (_, i) => spot(Math.max(swing, t - i * 0.011)).slice(0, 2).map(f).join(" "));
    return line("M" + ghost.join(" L"), "#fff", 13, 0.55) + cord(`M${f(x)} ${f(y)} Q${f((x + dx) / 2)} ${f((y + dy) / 2 - 16)} ${f(dx)} ${f(dy)}`) + head(dx, dy, 90 + Math.atan2(Math.sin(a) * 0.26, Math.cos(a)) / RAD, 1);
  }
  const k = t < hit ? part(t, out, hit) ** 1.4 : 1 - ease(part(t, hit + 0.05, home)), dx = mix(x + 30, 950, k), dy = mix(y, 500, k), sag = t < hit ? 0 : 90 * (1 - k);
  return (t < hit ? line(`M${f(dx - 170 * k)} ${f(dy)} H${f(dx)}`, "#fff", 22, 0.5) : "") + cord(`M${f(x)} ${f(y)} Q${f((x + dx) / 2)} ${f((y + dy) / 2 + sag)} ${f(dx)} ${f(dy)}`) + head(dx, dy, 90, 1.7);
}
const spiky = (r, n = 9) => "M" + Array.from({ length: n * 2 }, (_, i) => { const a = (i * Math.PI) / n - 0.2, q = i % 2 ? r * 0.5 : r * (i % 4 ? 1 : 0.8); return `${f(Math.cos(a) * q)} ${f(Math.sin(a) * q)}`; }).join(" L") + " Z";
const star = "M0 -15 L4 -5 L15 -4 L7 4 L10 15 L0 9 L-10 15 L-7 4 L-15 -4 L-4 -5 Z";
function flash(q, color, big, [x, y] = FOE) { // q: 0 as it lands, 1 when it is gone
  if (q <= 0 || q >= 1) return "";
  const r = big ? 150 : 88;
  return g(`translate(${x} ${y})`, (q < 0.6 ? g(`scale(${f(mix(5, 11, ease(q * 3))) / 10})`, path(spiky(r), color, INK, 5) + path(spiky(r * 0.6), "#fff", "none", 0), 1 - q) : "") + `<circle r="${f(r * mix(0.6, 1.7, q))}" fill="none" stroke="#fff" stroke-width="${f(14 * (1 - q))}"/>` +
    list(big ? 10 : 6, (i) => { const a = i * (big ? 0.63 : 1.05) + 0.3, d = r * mix(0.5, 1.7, ease(q)); return g(`translate(${f(Math.cos(a) * d)} ${f(Math.sin(a) * d)}) rotate(${f(q * 200)})`, path(star, "#FFD23F", INK, 2.6), 1 - q * q); }));
}
const smoke = (q) => { const puffs = Array.from({ length: 9 }, (_, i) => [FOE[0] + 20 + Math.cos(i * 0.7) * (46 + 80 * ease(q)), FOE[1] + 30 + Math.sin(i * 0.7) * (46 + 80 * ease(q)), 74 * (1 - q * 0.6)]);
  return g("", puffs.map(([x, y, r]) => ell(x, y, r + 4, r + 4, INK)).join("") + (q < 0.5 ? ell(FOE[0] + 20, FOE[1] + 30, 90, 90, "#E9DDF6") : "") + puffs.map(([x, y, r], i) => ell(x, y, r, r, i % 2 ? "#FFF6DC" : "#E9DDF6")).join("") + puffs.map(([x, y, r], i) => ell(x - r * 0.2, y - r * 0.25, r * 0.5, r * 0.4, "#fff", 0.7)).join(""), 1 - part(q, 0.5, 1)); };

// the weapon as it is at this moment: slid along itself, open or bent
const drawn = (id, t, slide = 0) => { const base = WEAPONS[id]?.(); return base && g(`translate(0 ${f(-slide)})`, MOVES[id].draw ? MOVES[id].draw(t, base) : base); };
// when the last hit lands, in seconds, for the sound
export const landsAt = (weapon = "none") => (MOVES[weapon].hits.at(-1) * STRIKE_MS) / 1000;

// one picture: { hero, x: his step forward, foe: [x, turn, bright, seen], front: what is drawn over both, shake }
export function attack(look, t, last) {
  const { weapon: id = "none" } = look, move = MOVES[id], [arm, weapon, x, slide, ...other] = at(move.keys, t), kicking = move.kick && t > move.kick[0] && t < move.kick[1], end = move.hits.at(-1);
  const body = acrobat(kicking ? hero({ ...look, pose: "attack", kick: Math.sin(part(t, ...move.kick) * Math.PI) ** 0.5 }) : hero({ ...look, pose: t < 0.2 || (move.flip && t < move.flip[1]) ? "mabu" : "gongbu", swing: move.keys[0].length > 5 ? [arm, weapon, ...other] : [arm, weapon], trail: trail(move, t), held: drawn(id, t, slide) }), move, t);
  let foeX = 0, turn = 0, bright = 1, front = "", seen = 1;
  for (const [a, b, draw] of move.shots) if (t > a && t <= (move.stays ? 0.94 : b)) front += draw(part(t, a, b), look.colour);
  if (move.rope) front += ropeDart(move.rope, handAt(arm, weapon, x), t, look.colour);
  if (move.stays && t > end) front += drops(part(t, end, 0.95));
  move.hits.forEach((h) => {
    const big = h === end, q = part(t, h, Math.min(1, h + (big ? 0.22 : 0.14))), kick = Math.sin(q * Math.PI);
    if (t >= h && q < 1) { foeX += kick * (big ? 74 : 30); turn += kick * (big ? 12 : 5); if (q < 0.4) bright = 1.7; }
    if (t >= h) front += flash(q, move.color, big && last);
  });
  if (move.tug && t > 0.38 && t < 0.92) { // the fish flies out on its line, bites and pulls
    const k = part(t, 0.38, 0.56), pull = ease(part(t, 0.62, 0.74)) * (1 - ease(part(t, 0.84, 0.92))), a = handAt(arm, weapon, x, [26, 142]), b = [mix(a[0], 985 - 120 * pull, k), mix(a[1], 500, k) - Math.sin(k * Math.PI) * 130];
    foeX -= 120 * pull; turn -= 10 * pull;
    front += line(`M${a.map(f).join(" ")} Q${f((a[0] + b[0]) / 2)} ${f(Math.min(a[1], b[1]) - 60 + 80 * pull * 0.5)} ${b.map(f).join(" ")}`, INK, 4) + g(`translate(${b.map(f).join(" ")}) rotate(${f(-70 * k + Math.sin(t * 60) * 12)}) scale(1.5)`, fish(1));
  }
  if (last && t > end) { const q = part(t, end, 1); foeX = 90 * q; turn = 40 * q; seen = 1 - part(q, 0.25, 0.7); front += smoke(q); }
  const shaking = move.shake && t > move.shake && t < move.shake + 0.16 ? 8 : last && t > end && t < end + 0.14 ? 10 : 0;
  return { hero: body, x, foe: [foeX, turn, bright, seen], front, shake: shaking ? shaking * Math.sin(t * 120) : 0 };
}
export const HIT_AT = 0.36 * STRIKE_MS / 1000; // when the foe's claws reach him, in seconds
// saved: he meets them with his weapon and throws the foe back; else they push him back
export function block(look, t, saved) {
  const { weapon: id = "none" } = look, lift = saved ? ease(part(t, 0, 0.22)) : 0, hit = 0.36, away = t > hit ? Math.sin(ease(part(t, hit, 1)) * Math.PI) ** 0.7 : 0, back = away * (saved ? 0.4 : 1.8), open = id === "umbrella", held = open ? -72 : id === "fan" ? -40 : id === "rod" ? -6 : 0, down = ease(part(t, 0.84, 1));
  const arm = mix(mix(20, 86, lift), 20, down) - 14 * back, lean = mix(mix(-24, held, lift), -24, down) + 10 * back;
  const body = hero({ ...look, pose: "mabu", swing: PAIRS.includes(id) ? [arm, lean - 14, arm - 20, lean - 34] : [arm, lean] }), rush = Math.sin(part(t, 0.12, 0.62) * Math.PI);
  const claw = t > 0.2 && t < hit ? ((k) => g(`translate(${f(mix(900, 330, k))} 480)`, list(3, (i) => path(`M${40 + i * 26} ${-70 + i * 12} C${-20 + i * 24} -30 ${-20 + i * 24} 30 ${40 + i * 26} ${70 - i * 12} C${10 + i * 24} 30 ${10 + i * 24} -30 ${40 + i * 26} ${-70 + i * 12} Z`, "#8A62C0", "#F0E2FF", 4))))(part(t, 0.2, hit)) : "";
  return { hero: body, x: -34 * back, foe: [-90 * rush + (saved ? 110 * away : 0), -8 * rush + (saved ? 14 * away : 0), 1, 1], front: claw + flash(part(t, hit, hit + 0.26), saved ? "#FFE27A" : "#E3D0FF", false, [(open ? 385 : 292) - 34 * back, 470]), shake: t > hit && t < hit + 0.12 ? 7 * Math.sin(t * 120) : 0 };
}
