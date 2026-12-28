// What makes each kind of place its own stage: sky colours, things to stand on, and props for the new aims.
import { atTime, timeAt } from "./time.js";
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape, cloud, FAR } from "./kit.js";

const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" overflow="visible">${body}</svg>`;

// top, middle and bottom of the sky, then the three rings of the far peaks
const SKIES = {
  home: null, // the teal morning he knows
  bamboo: [["#2C6E57", "#7DBB8A", "#E9EDB4"], ["#6FB08A", "#8CC49A", "#AEDAB0"]],
  flower: [["#E98F86", "#F8C3AE", "#FFF0CC"], ["#EBA79C", "#F3BDAE", "#F9D6C4"]],
  cloud: [["#1F2A5A", "#5566A6", "#C7D3F2"], ["#5C6DAE", "#7788C2", "#9AA9D8"]],
};
// recolours any of the sky layers for a kind of place
export function tinted(art, type) {
  if (!SKIES[type]) return art;
  const [sky, far] = SKIES[type], from = ["#4FA9A6", "#9BD0BF", "#F8E6B0", ...FAR], to = [...sky, ...far];
  return from.reduce((s, c, i) => s.replaceAll(c, to[i]), art);
}

// ...and by the time of day. Every place shares one orange sunset.
export const lit = (art, type, time = timeAt()) => atTime(time === "sunset" ? art : tinted(art, type), time);

// --- to stand on; the walking surface is at y = 0
// a long low house: w across the ridge, tall from the ridge to the ground
export const rooftop = (w, tall, c) => { const k = w / 2, e = 62; return svg(`${-k - 60} -30 ${w + 120} ${tall + 30}`,
  path(`M${-k - 6} ${e} H${k + 6} V${tall} H${-k - 6} Z`, "#FFF0CF", INK, 4) + path(`M-32 ${tall} V${tall - 74} Q0 ${tall - 104} 32 ${tall - 74} V${tall} Z`, "#9A4B34", INK, 3) + [-1, 1].map((d) => oval(d * k * 0.62, e + (tall - e) * 0.5, 17, 17, "#F2B64C", 3)).join("") +
  shape(`M${-k} 0 H${k} C${k + 10} 30 ${k + 26} 46 ${k + 52} 48 C${k + 48} 64 ${k + 34} 70 ${k + 16} 68 H${-k - 16} C${-k - 34} 70 ${-k - 48} 64 ${-k - 52} 48 C${-k - 26} 46 ${-k - 10} 30 ${-k} 0 Z`, c, Array.from({ length: Math.floor(w / 34) }, (_, i) => line(`M${-k + 18 + i * 34} 0 V70`, INK, 2.4, 0.4)).join(""), 4) +
  shape(`M${-k - 12} -10 H${k + 12} V6 H${-k - 12} Z`, GOLD, "", 4)); };
export const plank = (w) => svg(`${-w / 2 - 20} -30 ${w + 40} 80`, shape(`M${-w / 2} 0 H${w / 2} V24 H${-w / 2} Z`, "#D9B26A", line(`M${-w / 2} 12 H${w / 2}`, "#A87B3A", 3) + Array.from({ length: Math.floor(w / 46) }, (_, i) => line(`M${-w / 2 + 34 + i * 46} 0 V24`, "#A87B3A", 3)).join(""), 4) + [-w / 2 + 22, w / 2 - 22].map((x) => path(`M${x - 9} -8 H${x + 9} V34 H${x - 9} Z`, "#C98A4C", INK, 3) + line(`M${x - 9} 4 H${x + 9} M${x - 9} 14 H${x + 9}`, INK, 2.4)).join(""));
export const stalk = (h) => svg(`-30 ${-h} 60 ${h}`, shape(`M-13 0 V${-h} H13 V0 Z`, "#5FA45A", flat(`M3 0 V${-h} H13 V0 Z`, "#478A4A") + Array.from({ length: Math.ceil(h / 78) }, (_, i) => line(`M-15 ${-i * 78 - 40} H15`, INK, 4)).join(""), 4));
export const lilypad = (w = 210, bloom = false) => svg(`${-w / 2 - 14} -70 ${w + 28} 120`, shape(`M${-w / 2} 4 C${-w / 2} -14 ${w / 2} -14 ${w / 2} 4 C${w / 2} 30 ${-w / 2} 30 ${-w / 2} 4 Z`, "#5FA45A", ell(0, 0, w * 0.42, 9, "#8CCB7E") + line(`M${-w * 0.34} 2 H${w * 0.34} M0 -6 V14`, "#478A4A", 3), 4) + (bloom ? `<g transform="translate(${w * 0.34} -2) scale(.8)">${[-52, 52, -26, 26, 0].map((a) => `<g transform="rotate(${a})">${path("M0 0 C-17 -16 -13 -38 0 -50 C13 -38 17 -16 0 0 Z", a ? "#F2A09A" : "#FCD3C8", INK, 3)}</g>`).join("")}</g>` : ""));
export const water = (w) => svg(`0 -10 ${w} 150`, `<path d="M0 0 H${w} V140 H0 Z" fill="#3F8FA8"/><path d="M0 34 H${w} V140 H0 Z" fill="#2F7594"/>` + Array.from({ length: Math.ceil(w / 90) }, (_, i) => line(`M${i * 90 + 6} ${i % 2 ? 22 : 54} q20 -12 40 0 M${i * 90 + 40} ${i % 2 ? 84 : 102} q16 -10 32 0`, "#9ADBE0", 4)).join("") + line(`M0 0 H${w}`, INK, 5) + line(`M0 6 H${w}`, "#BFEFF0", 5));
export const puff = () => svg("-105 -62 210 96", cloud(0, 0, 1, ["#FFFFFF", "#EAF1FF", "#CFDCF7"], INK));
export const splash = () => svg("-90 -90 180 100", [-60, -34, 0, 34, 60].map((x, i) => path(`M${x * 0.6} 0 Q${x * 0.9} ${-50 - (i % 2) * 24} ${x * 1.25} ${-34 - (i % 2) * 34} Q${x * 1.1 + 12} -14 ${x * 0.6 + 14} 0 Z`, "#9ADBE0", INK, 3)).join(""));

// --- to be thrown or carried by
export const mushroom = () => svg("-100 -120 200 130", path("M-26 6 C-18 -22 -20 -40 -26 -58 H26 C20 -40 18 -22 26 6 Z", "#FFF1D6", INK, 4) + line("M-20 -34 Q0 -24 20 -34 M-20 -18 Q0 -8 20 -18", "#D9B98A", 4) + shape("M-90 -54 C-88 -112 88 -112 90 -54 C60 -36 -60 -36 -90 -54 Z", "#E0483A", ell(-46, -78, 16, 11, "#FFF6DC") + ell(6, -92, 18, 10, "#FFF6DC") + ell(54, -74, 14, 10, "#FFF6DC") + flat("M-90 -54 C-60 -44 60 -44 90 -54 C60 -34 -60 -34 -90 -54 Z", "#B8322E"), 4));
// a gust that lifts him: swirls that rise from the gap
export const gust = (w, h) => svg(`0 0 ${w} ${h}`, Array.from({ length: Math.max(1, Math.round(w / 150)) }, (_, i, a = Math.round(w / 150) || 1) => { const x = (w / a) * (i + 0.5); return [0, 1].map((j) => { const y = h - 20 - j * h * 0.42 - (i % 2) * 40, d = `M${x - 34} ${y} C${x + 50} ${y - 20} ${x + 44} ${y - 70} ${x + 2} ${y - 68} C${x - 30} ${y - 66} ${x - 26} ${y - 34} ${x + 2} ${y - 38}`; return line(d, "#3B6F86", 20, 0.7) + line(d, "#F4FFFB", 11); }).join(""); }).join(""));

// what a ledge looks like in each kind of place: [svg, width, height, how far the top of the picture is above where he walks]
const ROOFS = ["#4B8E8B", "#D9803A", RED];
export const ledgeLook = (type, w, tall, i, { up, lift } = {}) => (up && type !== "cloud" ? [mushroom(), 200, 130, 22] : up ? [gust(w, 380), w, 380, 330] : lift ? [gust(w, tall + 30), w, tall + 30, 0] : {
  home: () => [rooftop(w, tall, ROOFS[i % 3]), w + 120, tall + 30, 22],
  bamboo: () => [plank(w), w + 40, 80, 30],
  flower: () => [lilypad(w, i % 2 === 1), w + 28, 120, 70],
  cloud: () => [puff(), w * 1.1, (w * 1.1 * 96) / 210, w * 0.1 + 30],
}[type]());

// --- props
const inside = (art, x, y, w) => art.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.25}" `);
// a friend behind bars; `locks` still shut
export const CAGE_SIZE = [300, 360];
export const cage = (friend, locks = 3) => svg("-150 -330 300 360", inside(cageBack(), -150, -330, 300).replace('height="375"', 'height="360"') + inside(friend, -95, -248, 190) + inside(cageFront(locks), -150, -330, 300).replace('height="375"', 'height="360"'));
export const thief = (fox, lantern) => fox.replace("</svg>", lantern.replace("<svg ", '<svg x="164" y="60" width="74" height="96" ') + "</svg>");
export const cageBack = () => svg("-150 -330 300 360", shape("M-118 0 V-206 C-118 -290 118 -290 118 -206 V0 Z", "#4B2A6C", flat("M-90 0 V-196 C-90 -262 90 -262 90 -196 V0 Z", "#6A4596", 0.8), 4));
export const cageFront = (locks = 3) => svg("-150 -330 300 360", [-118, -70, -23, 23, 70, 118].map((x) => line(`M${x} 0 V${x * x > 9000 ? -206 : x * x > 2000 ? -252 : -266}`, INK, 13) + line(`M${x} 0 V${x * x > 9000 ? -206 : x * x > 2000 ? -252 : -266}`, "#C99A35", 6)).join("") + path("M-132 -204 C-126 -300 126 -300 132 -204 C60 -226 -60 -226 -132 -204 Z", GOLD, INK, 4) + oval(0, -290, 15, 15, RED, 4) + path("M-138 0 H138 V24 H-138 Z", GOLD, INK, 4) +
  [-46, 0, 46].map((x, i) => `<g transform="translate(${x} -104)">${i >= 3 - locks ? path("M-11 -8 V-22 A11 11 0 0 1 11 -22 V-8", "none", INK, 6) + path("M-19 -10 H19 V20 Q0 30 -19 20 Z", "#E4672E", INK, 4) + ell(0, 2, 5, 5, INK) + line("M0 2 V13", INK, 4) : path("M-19 -10 H19 V20 Q0 30 -19 20 Z", "#7FC0A0", INK, 4) + line("M-9 4 L-2 12 L10 -3", CREAM, 5)}</g>`).join(""));
export const moon = () => svg("-90 -90 180 180", ell(0, 0, 84, 84, "#FFF3C4", 0.25) + ell(0, 0, 62, 62, "#FFF3C4") + ell(-18, -12, 10, 8, "#F3DE9A") + ell(20, 16, 14, 11, "#F3DE9A"));
