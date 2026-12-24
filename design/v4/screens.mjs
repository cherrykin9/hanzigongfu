// Screen designs, iPad landscape 1180x820: node screens.mjs <folder with the fonts installed>
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import * as C from "../../src/art/chars.js";
import { INK, GOLD, CREAM, RED, path, line, flat, ell, oval, shape, both, ribbon, peak, cloud, use, GOLD_BANDS, PINK_BANDS, BLUE, TEAL, FAR, PURPLE } from "../../src/art/kit.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = process.argv[2];

const svg = (b, defs = "") => `<svg class="art" viewBox="0 0 1180 820"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4FA9A6"/><stop offset=".55" stop-color="#9BD0BF"/><stop offset="1" stop-color="#F8E6B0"/></linearGradient><linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE9C0" stop-opacity="0"/><stop offset=".55" stop-color="#FBE9C0" stop-opacity=".75"/><stop offset="1" stop-color="#FBE9C0" stop-opacity="0"/></linearGradient>${defs}</defs>${b}</svg>`;
const sky = `<rect width="1180" height="820" fill="url(#sky)"/>` + Array.from({ length: 60 }, (_, i) => ell((i * 197) % 1180, (i * 89) % 420, 1.6, 1.6, "#FFF3C4", 0.6)).join("");
const mist = (y, h) => `<rect x="0" y="${y}" width="1180" height="${h}" fill="url(#mist)"/>`;
const flow = (pts, w, o) => ribbon(pts, w, GOLD_BANDS, o);

// ruby: "竹 zhú|林 lín"
const zh = (s, cls = "") => `<span class="zh ${cls}">${s.split("|").map((p) => { const [c, r] = p.split(" "); return r ? `<ruby>${c}<rt>${r}</rt></ruby>` : c; }).join("")}</span>`;
const ui = (x, y, cls, html, style = "") => `<div class="${cls}" style="left:${x}px;top:${y}px;${style}">${html}</div>`;
const medal = (bg, d, inner) => `<svg width="${d}" height="${d}" viewBox="0 0 100 100"><circle cx="50" cy="50" r="47" fill="${bg}" stroke="${INK}" stroke-width="4"/><circle cx="50" cy="50" r="40" fill="none" stroke="${GOLD}" stroke-width="2.5"/>${inner}</svg>`;
const flame = `<svg width="30" height="34" viewBox="0 0 30 34">${path("M15 2 C18 10 27 13 26 22 C26 29 21 32 15 32 C9 32 4 28 4 22 C4 17 8 15 9 10 C12 12 13 13 13 15 C15 11 15 7 15 2 Z", RED, INK, 2.4)}${flat("M15 17 C17 21 21 22 20 26 C20 29 17 30 15 30 C12 30 10 28 10 26 C10 22 14 21 15 17 Z", "#FFD25A")}</svg>`;
const coin = `<svg width="34" height="34" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14.5" fill="${GOLD}" stroke="${INK}" stroke-width="2.4"/><rect x="12" y="12" width="10" height="10" rx="1.5" fill="${CREAM}" stroke="${INK}" stroke-width="2.2"/></svg>`;
const heart = (on) => `<svg width="38" height="34" viewBox="0 0 38 34">${path("M19 31 C4 21 3 13 5 8 C8 1 16 2 19 9 C22 2 30 1 33 8 C35 13 34 21 19 31 Z", on ? RED : "#D9CDB8", INK, 2.8)}${on ? flat("M9 9 C10 6 13 6 14 8 C12 9 10 12 10 15 C8 13 8 11 9 9 Z", "#fff", 0.7) : ""}</svg>`;
const speaker = `<svg width="30" height="28" viewBox="0 0 30 28">${path("M3 10 H9 L16 4 V24 L9 18 H3 Z", "currentColor", "currentColor", 2)}${line("M20 9 Q23 14 20 19 M24 5 Q30 14 24 23", "currentColor", 2.8)}</svg>`;
const back = `<svg width="26" height="26" viewBox="0 0 26 26">${line("M16 4 L7 13 L16 22", INK, 4.5)}</svg>`;

// --- pieces of world
const roof = (x, y, w, h, c) => { const k = w / 2; return shape(`M${x - k - 10} ${y - 10} C${x - k + 4} ${y - 2} ${x - k * 0.55} ${y - h * 0.4} ${x - k * 0.34} ${y - h} L${x + k * 0.34} ${y - h} C${x + k * 0.55} ${y - h * 0.4} ${x + k - 4} ${y - 2} ${x + k + 10} ${y - 10} C${x + k + 8} ${y + 2} ${x + k} ${y + 7} ${x + k - 10} ${y + 7} L${x - k + 10} ${y + 7} C${x - k} ${y + 7} ${x - k - 8} ${y + 2} ${x - k - 10} ${y - 10} Z`, c, [-0.4, -0.2, 0, 0.2, 0.4].map((t) => line(`M${x + t * w * 0.6} ${y - h} Q${x + t * w * 0.75} ${y - h * 0.4} ${x + t * w * 1.2} ${y + 8}`, INK, 2, 0.35)).join("")) + line(`M${x - k * 0.36} ${y - h} H${x + k * 0.36}`, GOLD, 5); };
const house = (x, y, w, c, wall = "#FFF0CF") => path(`M${x - w * 0.36} ${y} V${y - w * 0.42} H${x + w * 0.36} V${y} Z`, wall) + path(`M${x - w * 0.11} ${y} V${y - w * 0.27} Q${x} ${y - w * 0.36} ${x + w * 0.11} ${y - w * 0.27} V${y} Z`, "#9A4B34", INK, 2.4) + ell(x - w * 0.23, y - w * 0.2, w * 0.055, w * 0.055, "#F2B64C") + ell(x + w * 0.23, y - w * 0.2, w * 0.055, w * 0.055, "#F2B64C") + roof(x, y - w * 0.42, w, w * 0.34, c);
const pagoda = (x, y, w, n, c, wall) => { let o = "", yy = y; for (let i = 0; i < n; i++) { const k = w * (1 - i * 0.17); o += path(`M${x - k * 0.32} ${yy} V${yy - 40} H${x + k * 0.32} V${yy} Z`, wall) + path(`M${x - 8} ${yy - 4} V${yy - 24} Q${x} ${yy - 32} ${x + 8} ${yy - 24} V${yy - 4} Z`, "#7CF0C4", INK, 2); yy -= 40; } let o2 = ""; yy = y; for (let i = 0; i < n; i++) { yy -= 40; o2 += roof(x, yy, w * (1 - i * 0.17), 20, c); } return o + o2 + line(`M${x} ${yy - 20} V${yy - 44}`, INK, 5) + oval(x, yy - 44, 5, 5, GOLD, 2); };
const bamboo = (x, y, h, lean = 0, s = 1) => { const top = x + lean; let o = path(`M${x - 6 * s} ${y} Q${(x + top) / 2 - 7 * s} ${y - h / 2} ${top - 4 * s} ${y - h} L${top + 4 * s} ${y - h} Q${(x + top) / 2 + 6 * s} ${y - h / 2} ${x + 7 * s} ${y} Z`, "#5FA45A", INK, 2.4); for (let i = 1; i < h / (38 * s); i++) { const t = (i * 38 * s) / h, px = x + lean * t * t; o += line(`M${px - 7 * s} ${y - h * t} H${px + 7 * s}`, "#2C6650", 3 * s); } const leaf = (a, k) => { const ly = y - h * k, lx = x + lean * k * k; return `<g transform="translate(${lx} ${ly}) rotate(${a}) scale(${s})">${path("M0 0 C12 -11 34 -11 48 0 C34 7 12 8 0 0 Z", a % 2 ? "#7DBE6A" : "#4E9A5E", INK, 2)}</g>`; }; return o + [[-25, 0.98], [20, 0.97], [205, 0.98], [165, 0.95], [31, 0.75], [190, 0.72], [-12, 0.55]].map(([a, k]) => leaf(a, k)).join(""); };
const lotus = (x, y, s, c = "#F2A09A") => `<g transform="translate(${x} ${y}) scale(${s})">${[-62, 62, -34, 34, 0].map((a, i) => `<g transform="rotate(${a})">${path("M0 0 C-17 -16 -13 -38 0 -50 C13 -38 17 -16 0 0 Z", i < 2 ? "#E07F7C" : i < 4 ? c : "#FCD3C8", INK, 2.6)}</g>`).join("")}${path("M-34 2 Q0 14 34 2 Q22 -8 0 -6 Q-22 -8 -34 2 Z", "#5FA45A", INK, 2.6)}</g>`;
const island = (x, y, w, grass = ["#6FAF68", "#9CCB7C"], rock = ["#8A5A48", "#B07A58", "#D3A273"]) => rock.map((c, i) => { const k = 1 - i * 0.26; return path(`M${x - (w / 2) * k} ${y + 6} C${x - w * 0.42 * k} ${y + w * 0.2 * k} ${x - w * 0.16 * k} ${y + w * 0.22 * k} ${x - w * 0.06 * k} ${y + w * 0.4 * k} C${x + w * 0.08 * k} ${y + w * 0.28 * k} ${x + w * 0.36 * k} ${y + w * 0.26 * k} ${x + (w / 2) * k} ${y + 6} Z`, c, INK, i ? 1.6 : 3); }).join("") + oval(x, y, w / 2, w * 0.13, grass[0]) + ell(x - w * 0.03, y - w * 0.018, w * 0.42, w * 0.085, grass[1]);

// --- 1. map
const place = (x, y, z, en, note, cls = "") => ui(x, y, "sign " + cls, `${zh(z)}<b>${en}</b><i>${note}</i>`);
const mapArt = svg(sky +
  peak(120, 860, 230, 660, FAR, 10) + peak(330, 860, 210, 630, FAR, -8) + peak(610, 860, 240, 720, FAR, 8) + peak(840, 860, 220, 640, FAR) + peak(1090, 860, 260, 700, FAR, -14) +
  flow([[-60, 150], [140, 110], [330, 190], [520, 120], [700, 170], [900, 90], [1240, 150]], 90, { phase: 1, w: 1.8 }) + mist(320, 240) +
  peak(20, 860, 230, 420, BLUE, 12) + peak(1150, 880, 250, 380, BLUE, -10) + peak(545, 900, 220, 290, TEAL, 8) + peak(420, 900, 190, 210, BLUE, -6) + mist(560, 260) +
  // the cloud road
  ribbon([[40, 700], [240, 600], [360, 500], [540, 490], [660, 570], [830, 550], [890, 430], [830, 340], [950, 285], [1080, 280]], 84, GOLD_BANDS, { taper: 0.3, wave: 0.22, stroke: "#C98639", w: 2.4 }) +
  // home
  island(205, 570, 300) + house(130, 562, 104, "#4B8E8B") + house(282, 564, 100, RED) + house(207, 576, 128, "#D9803A") + cloud(70, 690, 0.72) +
  // bamboo
  island(478, 470, 250) + bamboo(395, 470, 150, -14, 0.8) + bamboo(560, 472, 165, 16, 0.85) + bamboo(432, 478, 175, 6, 0.9) + bamboo(528, 482, 135, -6, 0.8) +
  // flower sea
  island(752, 566, 260, ["#3F8FA8", "#7CC3C9"]) + lotus(675, 568, 0.8) + lotus(828, 570, 0.85, "#F6C1A6") + lotus(752, 584, 1.15) +
  // cloud mountain (misted: locked)
  `<g opacity=".93">${island(815, 330, 200)}${peak(775, 336, 74, 110, TEAL)}${peak(862, 336, 78, 128, BLUE, 4)}${peak(817, 342, 86, 160, TEAL, -3)}</g>` + cloud(752, 318, 0.75) + cloud(880, 330, 0.8) + cloud(815, 352, 0.7) +
  // dark city
  [170, 145, 120, 95].map((k) => ell(1040, 235, k, k * 0.72, "#3B2459", 0.12)).join("") + island(1040, 312, 230, ["#4B2A6C", "#73509B"], ["#2A1442", "#3B2459", "#53337A"]) + pagoda(975, 308, 78, 2, "#53337A", "#2F1B4A") + pagoda(1108, 308, 78, 2, "#53337A", "#2F1B4A") + pagoda(1041, 314, 122, 3, "#6A4596", "#3B2459") + ribbon([[910, 335], [980, 350], [1050, 330], [1120, 354], [1180, 330]], 34, [[-1, 1, "#6A4596"], [-0.4, 0.6, "#9A78BD"]], { stroke: "#2A1442" }) +
  use(C.hero(), 420, 330, 128) + cloud(1130, 600, 0.8) + cloud(610, 790, 1));
const hud = ui(20, 18, "who", `<div class="face">${C.hero().replace('viewBox="0 0 240 300"', 'viewBox="44 6 152 152"').replace('overflow="visible"', "")}</div><div>${zh("黄 huáng|带 dài")}<b>Yellow belt</b><div class="bar"><u style="width:60%"></u></div></div>`) +
  ui(0, 22, "pill", `${flame}<b>4</b>`, "left:auto;right:178px") + ui(0, 22, "pill", `${coin}<b>120</b>`, "left:auto;right:22px");
const map = mapArt + hud +
  place(133, 648, "家 jiā|园 yuán", "Home", "Lessons 1–2 ✓") + place(398, 540, "竹 zhú|林 lín", "Bamboo Forest", "Lessons 3–5", "now") + place(684, 642, "花 huā|海 hǎi", "Flower Sea", "Lessons 6–8", "locked") + place(728, 392, "云 yún|山 shān", "Cloud Mountain", "Lessons 9–10", "locked") + place(966, 372, "黑 hēi|城 chéng", "Dark City", "Boss in 12 days", "dark") +
  ui(0, 0, "btn big", `${zh("去 qù|上 shàng|课 kè")}<b>Go to class</b>`, "left:auto;top:auto;right:24px;bottom:24px") +
  ui(0, 0, "dock", `<div class="btn jade">${zh("生 shēng|字 zì")}<b>My words</b></div><div class="btn gold">${zh("商 shāng|店 diàn")}<b>Shop</b></div>`, "top:auto;left:315px;bottom:20px");

// --- 2. class
const dojo = svg(sky + peak(170, 860, 260, 680, FAR, 10) + peak(480, 860, 240, 620, FAR) + peak(800, 860, 270, 660, FAR, -8) + peak(1060, 860, 250, 600, FAR) + flow([[-40, 120], [220, 80], [480, 160], [760, 70], [1240, 140]], 80, { phase: 2 }) + mist(360, 260) +
  flat("M0 600 H1180 V820 H0 Z", "#C98F54") + [0, 1, 2, 3, 4].map((i) => line(`M0 ${612 + i * 48 + i * i * 2} H1180`, "#8A5A3A", 3, 0.6)).join("") + line("M0 600 H1180", INK, 5) +
  [30, 1150].map((x) => shape(`M${x - 28} 600 V60 H${x + 28} V600 Z`, "#B8392B", flat(`M${x + 6} 40 H${x + 40} V620 H${x + 6} Z`, "#2B1238", 0.2)) + path(`M${x - 38} 600 H${x + 38} V636 H${x - 38} Z`, "#6E5A62")).join("") +
  shape("M-10 0 H1190 V46 Q590 84 -10 46 Z", "#2E7F86", line("M-10 36 Q590 74 1190 36", GOLD, 5)) + [150, 1030].map((x) => line(`M${x} 50 V96`, INK, 3) + oval(x, 134, 42, 38, RED) + both("").slice(0, 0) + line(`M${x - 18} 100 Q${x - 30} 134 ${x - 18} 168 M${x} 97 V171 M${x + 18} 100 Q${x + 30} 134 ${x + 18} 168`, "#8E2420", 2.4) + path(`M${x - 18} 92 H${x + 18} V102 H${x - 18} Z M${x - 18} 166 H${x + 18} V176 H${x - 18} Z`, GOLD, INK, 2.4) + line(`M${x - 6} 178 V204 M${x + 6} 178 V204`, GOLD, 3)).join("") +
  use(C.teacher(), 60, 322, 320) + use(C.hero(), 925, 480, 220));
const grid = (c, size) => `<div class="tian" style="width:${size}px;height:${size}px;font-size:${size * 0.82}px"><svg viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" stroke="#E08A78" stroke-width=".7" stroke-dasharray="3 3" fill="none"/></svg><span>${c}</span></div>`;
const lesson = dojo + ui(395, 118, "scroll", `<div class="steps"><s class="on"></s><s class="on"></s><s class="cur"></s><s></s><s></s></div><div class="row">${grid("鱼", 210)}<div class="say"><em>yú</em><b>fish</b><div class="btn small jade">${speaker}${zh("听 tīng")}<b>Listen</b></div></div></div><div class="ex">${zh("我 wǒ|喜 xǐ|欢 huan|吃 chī|鱼 yú|。")}<b>I like eating fish.</b></div>`, "width:490px") +
  ui(90, 196, "talk", `${zh("看 kàn|！")}<b>Look! A new word.</b>`) + ui(20, 60, "round", back) + ui(530, 682, "btn big", `${zh("我 wǒ|会 huì|了 le")}<b>Got it!</b>`);

// --- 3. explore
const ledge = (x, y, w) => shape(`M${x} ${y} H${x + w} C${x + w + 14} ${y + 8} ${x + w} ${y + 34} ${x + w - 26} ${y + 32} C${x + w * 0.7} ${y + 62} ${x + w * 0.4} ${y + 58} ${x + w * 0.32} ${y + 36} C${x + 30} ${y + 44} ${x - 16} ${y + 24} ${x} ${y} Z`, "#A06C50", line(`M${x + 20} ${y + 28} Q${x + w / 2} ${y + 44} ${x + w - 20} ${y + 24}`, "#D3A273", 4)) + shape(`M${x - 8} ${y - 4} Q${x + w / 2} ${y - 16} ${x + w + 8} ${y - 4} C${x + w + 10} ${y + 12} ${x + w * 0.85} ${y + 8} ${x + w * 0.76} ${y + 16} C${x + w * 0.66} ${y + 8} ${x + w * 0.55} ${y + 10} ${x + w * 0.45} ${y + 18} C${x + w * 0.35} ${y + 8} ${x + w * 0.2} ${y + 12} ${x + w * 0.12} ${y + 16} C${x + 6} ${y + 10} ${x - 12} ${y + 12} ${x - 8} ${y - 4} Z`, "#6FAF68", line(`M${x + 6} ${y - 2} Q${x + w / 2} ${y - 11} ${x + w - 6} ${y - 2}`, "#B9DE8E", 4));
const forest = (extra) => svg(sky + peak(90, 860, 240, 670, FAR, 10) + peak(340, 860, 230, 570, FAR, -8) + peak(620, 860, 260, 680, FAR, 6) + peak(900, 860, 240, 590, FAR) + peak(1120, 860, 250, 690, FAR, -12) + flow([[-60, 230], [160, 170], [380, 260], [600, 180], [860, 240], [1240, 130]], 100, { phase: 0.5 }) + ribbon([[-40, 420], [200, 380], [460, 440], [760, 370], [1240, 430]], 60, PINK_BANDS, { stroke: "#D98A78" }) + mist(380, 260) +
  peak(230, 760, 200, 300, BLUE, 8) + peak(760, 760, 220, 280, TEAL, -8) + peak(1010, 760, 190, 350, BLUE) + mist(520, 200) +
  `<g opacity=".8">${bamboo(60, 720, 560, 34, 1.5) + bamboo(330, 720, 440, -20, 1.2) + bamboo(905, 720, 480, 26, 1.3) + bamboo(1140, 720, 600, -40, 1.6)}</g>` +
  shape("M-10 690 Q300 672 590 688 Q900 702 1190 682 V830 H-10 Z", "#6FAF68", flat("M-10 738 Q160 722 300 742 Q470 764 640 740 Q840 716 1190 748 V830 H-10 Z", "#A06C50") + flat("M-10 772 Q300 750 640 780 Q900 800 1190 776 V830 H-10 Z", "#7E4F3E") + line("M-10 700 Q300 682 590 698 Q900 712 1190 692", "#B9DE8E", 5) + line("M-10 738 Q160 722 300 742 Q470 764 640 740 Q840 716 1190 748", INK, 3, 0.6)) + extra);
const hearts = (n) => heart(n > 0) + heart(n > 1) + heart(n > 2);
const top = ui(20, 20, "round", back) + ui(98, 22, "pill", hearts(3), "padding:10px 16px") + ui(0, 18, "quest", `<div>${zh("打 dǎ|跑 pǎo|三 sān|个 ge|妖 yāo|怪 guài")}<b>Chase off 3 monsters</b></div><div class="ticks"><s class="on"></s><s></s><s></s></div>`, "left:auto;right:22px");
const explore = forest(ledge(520, 520, 210) + ledge(790, 400, 250) + use(C.jiangshi(), 838, 222, 150, true) + use(C.hero(), 250, 498, 170) + cloud(95, 640, 0.8) + [560, 610, 660].map((x) => `<g transform="translate(${x} 462)"><circle r="15" fill="${GOLD}" stroke="${INK}" stroke-width="3"/><rect x="-5" y="-5" width="10" height="10" fill="${CREAM}" stroke="${INK}" stroke-width="2"/></g>`).join("")) + top +
  ui(905, 640, "act blue", `${zh("跳 tiào")}<b>Jump</b>`) + ui(1030, 596, "act red", `${zh("打 dǎ")}<b>Attack</b>`);

// --- 4. question
const opt = (z, en, cls = "") => `<div class="opt ${cls}">${en}</div>`;
const battle = forest(`<rect width="1180" height="820" fill="#17333F" opacity=".34"/>` + ell(165, 704, 150, 22, "#17333F", 0.25) + use(C.hero(), 0, 318, 310) + use(C.jiangshi(), 872, 318, 310, true)) +
  ui(330, 34, "scroll", `<div class="ask">${zh("这 zhè|是 shì|什 shén|么 me|？")}<b>What does it mean?</b></div>${grid("鱼", 204)}<div class="hear btn small jade">${speaker}${zh("听 tīng")}<b>Listen</b></div><div class="opts">${opt("", "rain") + opt("", "fish", "good") + opt("", "horse")}</div>`, "width:480px") +
  ui(62, 262, "pill", hearts(3), "padding:10px 16px") + ui(934, 262, "pill", hearts(2), "padding:10px 16px") + ui(20, 20, "round", back);

const css = `*{box-sizing:border-box}body{margin:0;background:#23303A;color:${INK};font-family:Andika,"LXGW WenKai",sans-serif;font-weight:700;padding:30px;width:2450px;display:grid;grid-template-columns:1180px 1180px;gap:26px 30px}
h2{margin:0 0 10px;color:#FFF6DC;font-size:30px}.screen{position:relative;width:1180px;height:820px;overflow:hidden;border-radius:30px}.art{position:absolute;inset:0;width:1180px;height:820px}
.screen>div{position:absolute}.zh{font-family:"LXGW WenKai";font-size:30px;line-height:1.1;white-space:nowrap;display:inline-block;padding-top:.3em}rt{font:700 .5em Andika;letter-spacing:.02em;padding:0 .12em}b{display:block;font-size:16px;line-height:1.25}
.pill,.who,.quest{display:flex;align-items:center;gap:8px;background:${CREAM};border:3.5px solid ${INK};box-shadow:0 5px 0 #43262B55,inset 0 0 0 3px ${CREAM},inset 0 0 0 5px ${GOLD};border-radius:20px;padding:13px 20px 12px}.pill b{font-size:26px}
.who{padding:8px 22px 10px 10px;gap:14px}.who .zh{font-size:26px}.face{width:86px;height:86px;border-radius:50%;overflow:hidden;background:#9BD0BF;border:6px solid #FFD23F;outline:3.5px solid ${INK}}.face svg{width:100%;height:100%}.bar{width:120px;height:12px;border:2.5px solid ${INK};border-radius:9px;background:#fff;margin-top:4px;overflow:hidden}.bar u{display:block;height:100%;background:#FFD23F}
.sign{text-align:center;background:${CREAM};border:3.5px solid ${INK};border-radius:14px;padding:13px 18px 9px;box-shadow:0 5px 0 #43262B55,inset 0 0 0 3px ${CREAM},inset 0 0 0 4.5px ${GOLD}}.sign i{font-style:normal;font-size:14px;opacity:.75}.sign.now{background:${RED};color:#FFF6DC;box-shadow:0 5px 0 #43262B88,inset 0 0 0 3px ${RED},inset 0 0 0 4.5px ${GOLD}}.sign.now i,.sign.dark i{opacity:.95}.sign.locked{background:#E9E5D6;color:#5E5560}.sign.dark{background:#4B2A6C;color:#FFF6DC;box-shadow:0 5px 0 #2A144288,inset 0 0 0 3px #4B2A6C,inset 0 0 0 4.5px #B79BE0}
.btn{background:${RED};color:#FFF6DC;text-align:center;border:4px solid ${INK};border-radius:22px;padding:15px 26px 11px;box-shadow:0 7px 0 #6E1F1A,inset 0 0 0 4px ${RED},inset 0 0 0 6px ${GOLD}}.btn.big .zh{font-size:42px}.btn.big b{font-size:21px}.btn.big{padding:16px 38px 13px}.jade{background:#2E7F72;box-shadow:0 6px 0 #17493F,inset 0 0 0 4px #2E7F72,inset 0 0 0 6px ${GOLD}}.gold{background:#F0C14E;color:${INK};box-shadow:0 6px 0 #9A6A1E,inset 0 0 0 4px #F0C14E,inset 0 0 0 6px ${CREAM}}.dock{display:flex;gap:18px}
.small{display:inline-flex;align-items:center;gap:10px;padding:13px 20px 9px}.small .zh{font-size:26px}
.round{width:62px;height:62px;border-radius:50%;background:${CREAM};border:4px solid ${INK};display:grid;place-items:center;box-shadow:0 5px 0 #43262B55}
.act{border-radius:50%;border:5px solid ${INK};color:#FFF6DC;display:grid;place-content:center;text-align:center}.act .zh{font-size:40px}.act.blue{width:116px;height:116px;background:#2C76B8;box-shadow:0 7px 0 #173F66,inset 0 0 0 4px #2C76B8,inset 0 0 0 6px ${GOLD}}.act.red{width:134px;height:134px;background:${RED};box-shadow:0 7px 0 #6E1F1A,inset 0 0 0 4px ${RED},inset 0 0 0 6px ${GOLD}}
.quest{gap:18px}.quest .zh{font-size:26px}.ticks,.steps{display:flex;gap:8px}s{width:24px;height:24px;border-radius:50%;border:3px solid ${INK};background:#fff}s.on{background:#3F9B72}s.cur{background:#FFD23F}
.scroll{background:#FFF9E8;border:solid ${INK};border-width:0 4px;padding:46px 34px 42px;text-align:center}.scroll::before,.scroll::after{content:"";position:absolute;left:-26px;right:-26px;height:32px;border:4px solid ${INK};border-radius:16px;background:linear-gradient(90deg,${GOLD} 22px,${INK} 22px 26px,#B8392B 26px calc(100% - 26px),${INK} calc(100% - 26px) calc(100% - 22px),${GOLD} calc(100% - 22px))}.scroll::before{top:-12px}.scroll::after{bottom:-12px}
.tian{position:relative;margin:12px auto;border:4px solid #D8432F;background:#fff;font-family:"LXGW WenKai";display:grid;place-items:center;line-height:1}.tian svg{position:absolute;inset:0}.tian span{position:relative}
.ask .zh{font-size:34px}.ask b{font-size:19px}.opts{display:grid;gap:13px;margin-top:20px}.opt{font-size:27px;padding:11px;border-radius:18px;border:3.5px solid ${INK};background:#FBE9C0;box-shadow:0 5px 0 #C9A25E}.opt.good{background:#BFE5C4;box-shadow:0 5px 0 #4E9A6A}
.steps{justify-content:center;margin-bottom:8px}.row{display:flex;gap:26px;align-items:center;justify-content:center}.row .tian{margin:12px 0}.say em{font:700 62px/1.1 Andika;display:block;color:#B8392B}.say>b{font-size:30px;margin-bottom:14px}.ex{border-top:3px dashed #D9B97A;margin-top:14px;padding-top:12px}.ex .zh{font-size:40px}.ex b{font-size:19px;margin-top:4px}
.talk{background:#fff;border:3.5px solid ${INK};border-radius:22px;padding:8px 22px 12px;text-align:center}.talk::after{content:"";position:absolute;left:46%;bottom:-14px;width:22px;height:22px;background:#fff;border:solid ${INK};border-width:0 3.5px 3.5px 0;transform:rotate(45deg)}`;
const screens = { "1-map": ["1 · Map (home)", map], "2-class": ["2 · Class with 师父", lesson], "3-explore": ["3 · Explore", explore], "4-question": ["4 · Question", battle] };
writeFileSync(F + "/screens.html", `<!doctype html><meta charset=utf-8><link rel=stylesheet href="node_modules/lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel=stylesheet href="node_modules/@fontsource/andika/700.css"><style>${css}</style>` + Object.entries(screens).map(([k, [t, h]]) => `<section><h2>${t}</h2><div class="screen" id="s${k}">${h}</div></section>`).join(""));
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2450, height: 1000 } });
await p.goto("file://" + F + "/screens.html"); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: new URL("screens.png", import.meta.url).pathname, fullPage: true });
for (const k in screens) await p.locator(`[id="s${k}"]`).screenshot({ path: `${F}/${k}.png` });
await b.close();
