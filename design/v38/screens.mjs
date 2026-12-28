// node design/v38/screens.mjs — new layouts, two new things to play with, and a home for each demon (sample content)
import { createRequire } from "node:module";
import { tinted, ledgeLook, stalk, water, moon, mushroom, gust } from "../../src/art/stages.js";
import { hero, jiangshi, hairGhost, heiWuchang, baiWuchang, niuTou, maMian, foxSpirit, stoneLion } from "../../src/art/chars.js";
import { farLayer, nearLayer, groundTile, cloudArt, FAR_SIZE, NEAR_SIZE, GROUND_SIZE } from "../../src/art/scenes.js";
import { DEMON_ART } from "../../src/art/demons.js";
import { PATHS, groundOf } from "../../src/game/paths.js";
import { LAIRS } from "../../src/art/lairs.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href, G = 700, W = 3200;
const zh = (t) => `<span class="zh">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const pic = (svg, x, y, w, more = "") => `<img src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${more}">`;
const who = (svg, x, feet, w = 176, m = "") => pic(svg.replace("<svg ", '<svg width="480" height="600" '), x - w / 2, feet - w * 1.19, w, m);
const FOES = { home: [jiangshi, hairGhost, baiWuchang], bamboo: [jiangshi, niuTou, heiWuchang], flower: [hairGhost, foxSpirit, baiWuchang], cloud: [niuTou, maMian, stoneLion] };
const arrow = (d) => `<svg style="position:absolute;left:0;top:0" width="${W}" height="820" fill="none" stroke-linecap="round" stroke-dasharray="2 20"><path d="${d}" stroke="#43262B" stroke-width="15"/><path d="${d}" stroke="#FFF6DC" stroke-width="9"/></svg>`;
// the pictures were made from these layouts; the lists below are what is special in each
const NEW = Object.fromEntries(Object.entries(PATHS).map(([k, all]) => [k, all.slice(2).map((p) => ({ ...p, ledges: p.ledges.filter(([, , , m]) => !m?.up && !m?.lift), bounce: p.ledges.filter(([, , , m]) => m?.up && k !== "cloud").map(([x]) => [x, 250]), wind: p.ledges.filter(([, , , m]) => m?.lift || (m?.up && k === "cloud")).map(([x, top, w, m]) => [x - w / 2, x + w / 2, m.up ? 230 : top]) }))]));
function strip(type, p) {
  const tile = (svg, w, n) => Array.from({ length: n }, (_, i) => pic(svg, -60 + i * (w - 60), 0, w)).join("");
  let o = tile(tinted(farLayer(), type), FAR_SIZE[0], 2) + (type === "cloud" ? pic(moon(), 800, 40, 170) : "") + tile(tinted(nearLayer(type), type), NEAR_SIZE[0], 2);
  if (type === "flower") o += pic(water(W), 0, G + 4, W);
  if (type === "bamboo") o += p.ledges.flatMap(([x, top, w]) => [-1, 1].map((d) => pic(stalk(G - top + 100), x + d * (w / 2 - 22) - 30, top - 100, 60))).join("");
  o += groundOf(p).map(([x, , w]) => `<div style="position:absolute;left:${x - w / 2}px;top:${G - 14}px;width:${w}px;height:170px;overflow:hidden">${[0, 1600].map((l) => pic(groundTile(), l, 0, GROUND_SIZE[0])).join("")}</div>`).join("");
  if (type === "cloud") p.gaps.forEach(([a, b]) => { for (let x = a - 40, i = 0; x < b - 250; x += 230, i++) o += pic(cloudArt(), x, 610 + (i % 2) * 24, 400); });
  (p.wind || []).forEach(([a, b, top]) => { o += pic(gust(b - a, G - top + 30), a, top, b - a); });
  p.ledges.forEach(([x, top, w], i) => { const [s, lw, , above] = ledgeLook(type, w, G - top, i); o += pic(s, x - lw / 2, top - above, lw); });
  (p.bounce || []).forEach(([x]) => { o += pic(mushroom(), x - 100, G - 118, 200); });
  p.foes.forEach(([x, top], i) => { o += who(FOES[type][i](), x, top); });
  const b = p.bounce?.[0], g = p.wind?.[0], to = b && p.ledges.filter((l) => l[1] === b[1]).sort((q, r) => Math.abs(q[0] - b[0]) - Math.abs(r[0] - b[0]))[0], edge = to && to[0] - to[2] / 2 + 60;
  if (b) o += arrow(`M${b[0]} 560 Q${(b[0] + edge) / 2} ${b[1] - 200} ${edge} ${b[1] - 30}`) + who(hero({ belt: "#FFD23F", pose: "jump" }), b[0] + 40, 400, 176, "transform:scaleX(-1);");
  else if (g) o += who(hero({ belt: "#FFD23F", pose: "jump" }), (g[0] + g[1]) / 2, type === "cloud" ? 420 : g[2] + 110, 176, "transform:scaleX(-1);");
  else o += who(hero({ belt: "#FFD23F" }), 300, G, 176, "transform:scaleX(-1);");
  return `<div style="position:relative;width:${W}px;height:820px;overflow:hidden">${o}</div>`;
}
const fight = (id) => `<div class="hz stage-wrap" style="position:relative;width:1180px;height:820px;overflow:hidden">${pic(LAIRS[id](), 0, 0, 1180)}<div class="stage" style="left:0;top:0">
<div class="art" style="left:20px;top:318px;width:310px;transform:scaleX(-1)">${hero({ belt: "#FFD23F", weapon: "sabre", pose: "mabu" })}</div><div class="art" style="left:800px;top:272px;width:372px">${DEMON_ART[id]()}</div>
<div class="scroll ask" style="left:350px;top:112px;width:480px">${zh("怎 zěn|么 me|读 dú|？")}<b>How do you read it?</b><div class="tian" style="width:170px;height:170px;font-size:139px"><svg viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg><span>火</span></div><div class="opts"><button class="opt">huǒ</button><button class="opt">shuǐ</button><button class="opt">shān</button></div></div></div></div>`;
const page = (body) => `<!doctype html>${["@fontsource/andika/700.css", "lxgw-wenkai-webfont/lxgwwenkai-bold.css"].map((f) => `<link rel=stylesheet href="${F}${f}">`).join("")}<link rel=stylesheet href="${CSS}"><style>*{box-sizing:border-box}body{margin:0}</style><body>${body}`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale, path) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale }); await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); const s = (await p.screenshot({ path })).toString("base64"); await p.close(); return s; };
const sheet = (cells) => `<div style="background:#22303a;padding:30px;display:grid;grid-template-columns:repeat(2,1fr);gap:24px 28px;font:700 28px Andika;color:#fff6dc">${cells.map(([n, s]) => `<div>${n}<img style="display:block;width:100%;border-radius:20px;margin-top:8px" src="data:image/png;base64,${s}"></div>`).join("")}</div>`;
const NAMES = { home: ["Houses: the mushroom throws him onto the big roof", "Houses: up and over the long roof"], bamboo: ["Bamboo: bounce up to the high planks", "Bamboo: one long bridge"], flower: ["Water: the wind carries him over", "Water: lily pads, then the wind"], cloud: ["Clouds: the wind lifts him up high", "Clouds: up the steps and down again"] };
const DEMONS = { bull: "Bull Demon King: the fire mountain", boy: "Red Boy: the burning pine wood", spider: "Spider Demon: the web cave", gold: "Golden Horn King: the golden hall", bone: "White Bone Demon: the misty hill" };
const [st, dm] = await Promise.all([Promise.all(Object.entries(NEW).flatMap(([t, ps]) => ps.map(async (p, i) => [NAMES[t][i], await shoot(strip(t, p), W, 820, 0.5)]))), Promise.all(Object.keys(LAIRS).map(async (id) => [DEMONS[id], await shoot(fight(id), 1180, 820, 1)]))]);
await shoot(sheet(st), 2000, 1325, 1.2, new URL("1-stages.png", HERE).pathname);
await shoot(sheet(dm), 1800, 2050, 1.2, new URL("2-homes.png", HERE).pathname);
await b.close();
