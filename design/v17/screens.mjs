// node design/v17/screens.mjs — villagers of the Book 2A places and their presents (sample content)
import { createRequire } from "node:module";
import { hero, postman, elephant, frog, peacock } from "../../src/art/chars.js";
import { mapScene, dojoScene, farLayer, nearLayer, groundTile, ledgeArt, cloudArt, raysArt, beltArt, ISLANDS, BOSS_BOX, FAR_SIZE, NEAR_SIZE, GROUND_SIZE } from "../../src/art/scenes.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t, c = "") => `<span class="zh ${c}">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const at = (x, y, w, s, c = "", more = "") => `<div class="${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${more}">${s}</div>`;
const btn = (z, e, c = "") => `<button class="btn ${c}">${zh(z)}<b>${e}</b></button>`;
const speaker = (s = 30) => `<svg width="${s}" height="${s * 0.93}" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2" fill="currentColor" d="M3 10H9L16 4V24L9 18H3Z"/><path stroke-width="2.8" d="M20 9Q23 14 20 19M24 5Q30 14 24 23"/></svg>`;
const listen = `<button class="btn small jade">${speaker()}${zh("听 tīng")}<b>Listen</b></button>`;
const coin = `<svg width="34" height="34"><circle stroke="#43262B" stroke-width="2.4" fill="#E8BE4A" cx="17" cy="17" r="14.5"/><rect stroke="#43262B" stroke-width="2.2" fill="#FFF6DC" x="12" y="12" width="10" height="10" rx="1.5"/></svg>`;
const heart = `<svg width="38" height="34"><path stroke="#43262B" stroke-width="2.8" fill="#D8432F" d="M19 31C4 21 3 13 5 8C8 1 16 2 19 9C22 2 30 1 33 8C35 13 34 21 19 31Z"/></svg>`;
const back = (x, y) => `<button class="round" style="left:${x}px;top:${y}px"><svg width="26" height="26"><path stroke="#43262B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M16 4L7 13L16 22"/></svg></button>`;
const grid = (h, s) => `<div class="tian" style="width:${s}px;height:${s}px;font-size:${s * 0.82}px"><svg viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg><span>${h}</span></div>`;
const dots = (d, n) => `<div class="dots">${Array.from({ length: n }, (_, i) => `<span class="dot ${i < d ? "on" : i === d ? "cur" : ""}"></span>`).join("")}</div>`;
const look = { belt: "#FFD23F", outfit: "blue" };
const stage = (body, tint = "") => `<div class="hz stage-wrap ${tint}"><div class="stage" style="left:0;top:0">${body}</div></div>`;
const face = (svg) => svg.replace('viewBox="0 0 240 300"', 'viewBox="22 0 196 196"').replace(' overflow="visible"', "");
const sticker = (svg, s, c = "") => `<div class="sticker ${c}" style="width:${s}px;height:${s}px">${face(svg)}</div>`;

const NEW = [[postman, "叔 shū|叔 shu", "Uncle Postman", "New Town"], [elephant, "大 dà|象 xiàng", "Elephant", "Bamboo Bridge"], [frog, "青 qīng|蛙 wā", "Frog", "Flower Pond"], [peacock, "孔 kǒng|雀 què", "Peacock", "Rainbow Mountain"]];
const GIFTS = [[{ weapon: "brush" }, "大 dà|毛 máo|笔 bǐ", "Giant brush", "from Uncle Postman"], [{ headband: "elephant" }, "大 dà|象 xiàng|帽 mào", "Elephant hat", "from Elephant"], [{ outfit: "frog" }, "青 qīng|蛙 wā|衣 yī", "Frog robe", "from Frog"], [{ cape: "peacock" }, "孔 kǒng|雀 què|披 pī|风 fēng", "Peacock cape", "from Peacock"]];

const page = (body) => `<!doctype html>${["@fontsource/andika/700.css", "lxgw-wenkai-webfont/lxgwwenkai-bold.css"].map((f) => `<link rel=stylesheet href="${F}${f}">`).join("")}<link rel=stylesheet href="${CSS}"><style>*{box-sizing:border-box}body{margin:0}
.mirrored svg{transform:scaleX(-1)}.wide .btn{width:100%}.sticker{border:6px solid #fff;border-radius:50%;background:#bfe0cf;overflow:hidden;box-shadow:0 0 0 3px var(--ink),0 5px 0 3px #43262b55;margin:0 auto;flex:none}.sticker svg{width:100%;height:100%;display:block}.sticker.mini{border-width:2px;box-shadow:0 0 0 2px var(--ink);margin:0 4px 0 0}
.place .sign{position:relative}.newest{position:absolute;left:50%;top:-20px;transform:translateX(-50%);background:#ffd23f;color:var(--ink);border:3px solid var(--ink);border-radius:12px;font:700 15px/22px Andika;padding:0 10px}.sign.now:has(.newest){padding-top:14px}
.bang{font:700 42px/54px Andika;width:54px!important;height:56px;text-align:center;border-radius:50%;background:#ffd23f;border:4px solid var(--ink);box-shadow:0 5px 0 #43262b55}
.quest-talk{padding:44px 30px 46px}.quest-talk .small{font-size:28px}.quest-talk h2{margin:4px 0}.quest-talk h2 .zh{font-size:52px}.quest-talk>b{font-size:21px;line-height:1.35;display:block}.mission{display:flex;align-items:center;gap:18px;text-align:left;border:dashed #d9b97a;border-width:3px 0;margin:18px 0;padding:14px 4px}.mission .sticker{margin:0 6px}.mission b{font-size:17px}.mission p{display:flex;align-items:center;gap:8px;margin:4px 0 0;font-size:19px}
.float{width:98px;height:98px;display:grid;place-items:center;font:700 66px/1 "LXGW WenKai";background:#fff9e8;border:4px solid var(--ink);border-radius:24px;box-shadow:0 7px 0 #c9a25e,0 0 0 7px #fff6}.glow2{background:#ffe48a;box-shadow:0 7px 0 #c9a25e,0 0 0 10px #ffd23f88}
.hunt{gap:16px;padding:10px 20px 10px 12px}.hunt .zh{font-size:24px}.hunt b{font-size:22px}.hunt em{font-style:normal;color:#b8322e;font-size:26px}
.bring{padding:44px 26px 34px}.bring>.zh{font-size:40px;display:block;margin-top:6px}.bring>b{font-size:19px}.bring .tile3::before{display:none}
.won2{margin:14px 0 14px}.result .next{border-top:3px dashed #d9b97a;padding-top:12px;margin-top:12px}.result p{margin:4px 0}.result .earned{margin:6px 0}
.friends{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.friend{text-align:center;background:#fbe9c0;border:3.5px solid var(--ink);border-radius:22px;padding:22px 8px 18px;box-shadow:0 5px 0 #c9a25e}.friend .nm{margin:14px 0 8px}.friend .zh{font-size:34px}.friend b{font-size:19px;display:block}.friend small{font-size:16px;display:block;margin-top:8px}.friend .dot{width:20px;height:20px}.friend.none{background:#e9e5d6}.friend.none .sticker svg{filter:brightness(0);opacity:.35}
.tip{font-size:19px;text-align:center;margin:22px 0 0}.tip i{display:inline-block;width:30px;border-radius:50%;background:#ffd23f;border:3px solid var(--ink);font:700 19px/24px Andika;margin:0 3px}
.gift{display:flex;align-items:center;gap:6px;text-align:left;margin-top:14px}.gift svg{width:74px;display:block}.gift b{font-size:16px!important}.gift small{margin-top:2px!important}.friend.none .gift svg{filter:brightness(0);opacity:.35}</style><body>${body}`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale, path) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  return (await p.screenshot({ path })).toString("base64");
};
const sheet = (cols, cells) => `<div style="background:#22303a;padding:30px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:26px 30px;font:700 30px Andika;color:#fff6dc">${cells}</div>`;
const tileOf = (svg, z, e, who) => `<div style="background:#9bd0bf;border-radius:22px;padding:50px 34px 24px;text-align:center;color:#43262b">${svg}<div class="hz" style="background:none;position:static;font-size:40px">${zh(z)}</div>${e}<div style="font-size:21px">${who}</div></div>`;
await shoot(sheet(4, NEW.map(([d, ...t]) => tileOf(d(), ...t)).join("")), 1700, 690, 1.4, new URL("villagers.png", HERE).pathname);
await shoot(sheet(5, [...GIFTS, [{ cape: "peacock", headband: "elephant", weapon: "brush", outfit: "frog" }, "全 quán|部 bù", "All together", "one of each kind"]].map(([wear, ...t]) => tileOf(hero({ ...look, ...wear }), ...t)).join("")), 2000, 658, 1.2, new URL("presents.png", HERE).pathname);
await b.close();
