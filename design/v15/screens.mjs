// node design/v15/screens.mjs — a different stage in each place, and new aims (sample content)
import { createRequire } from "node:module";
import { bush } from "../../src/art/chest.js";
import { tinted, rooftop, plank, stalk, lilypad, water, puff, splash, cageBack, cageFront, moon } from "../../src/art/stages.js";
import { lantern } from "../../src/art/boss.js";
import { hero, panda, jiangshi, hairGhost, heiWuchang, baiWuchang, niuTou, maMian, foxSpirit, nian } from "../../src/art/chars.js";
import { mapScene, dojoScene, farLayer, nearLayer, groundTile, coinArt, cloudArt, raysArt, beltArt, ISLANDS, BOSS_BOX, FAR_SIZE, NEAR_SIZE, GROUND_SIZE } from "../../src/art/scenes.js";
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

const world = (type) => `<div class="art" style="left:-160px;top:0;width:${FAR_SIZE[0]}px">${farLayer()}</div><div class="art" style="left:-130px;top:0;width:${NEAR_SIZE[0]}px">${nearLayer(type)}</div><div class="art" style="left:-40px;top:692px;width:${GROUND_SIZE[0]}px">${groundTile()}</div>`;

// pictures as images, so two skies on one page keep their own colours
const pic = (svg, x, y, w, more = "") => `<img src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${more}">`;
const G = 700; // the ground
const back2 = (type, dx = 0) => pic(tinted(farLayer(), type), -120 - dx, 0, FAR_SIZE[0]) + (type === "cloud" ? pic(moon(), 880 - dx, 40, 170) : "") + pic(tinted(nearLayer(type), type), -300 - dx, 0, NEAR_SIZE[0]);
const ground = (x = -40, w = GROUND_SIZE[0]) => `<div style="position:absolute;left:${x}px;top:${G - 14}px;width:${w}px;height:170px;overflow:hidden">${pic(groundTile(), 0, 0, GROUND_SIZE[0])}${w > 1600 ? pic(groundTile(), 1600, 0, GROUND_SIZE[0]) : ""}</div>`;
const who = (svg, x, feet, w = 176, m = "") => pic(svg.replace("<svg ", '<svg width="480" height="600" '), x - w / 2, feet - w * 1.19, w, m);
const kid = (x, feet, pose = "idle", w = 176) => who(hero({ ...look, pose }), x, feet, w, "transform:scaleX(-1);");
const coins = (...at) => at.map(([x, y]) => pic(coinArt(), x - 22, y - 22, 44)).join("");
const on = (svg, x, y, w, above) => pic(svg, x - w / 2, y - above, w); // things to stand on, by their walking surface
const roofAt = (x, y, w, c) => on(rooftop(w, G - y, c), x, y + 8, w + 120, 30);
const plankAt = (x, y, w) => on(plank(w), x, y, w + 40, 30);
const padAt = (x, y, w, b) => on(lilypad(w, b), x, y, w + 28, 70);
const puffAt = (x, y, w) => on(puff(), x, y, w * 1.1, w * 0.1 + 30);
const arrow = (x, y, w, h) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="${w + 40}" height="${h + 40}" fill="none" stroke="#FFF6DC" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path stroke-dasharray="2 16" d="M20 20 L${w + 20} ${h + 20}"/><path d="${h > w ? `M8 34 L20 18 L32 34 M8 ${h + 6} L20 ${h + 22} L32 ${h + 6}` : `M34 8 L18 20 L34 32 M${w + 6} 8 L${w + 22} 20 L${w + 6} 32`}"/></svg>`;
const wide = (body) => `<div style="position:relative;width:2000px;height:820px;overflow:hidden">${body}</div>`;

const home = wide(back2("home") + ground(-40, 2100) + roofAt(590, 545, 230, "#4B8E8B") + roofAt(1010, 415, 330, "#D9803A") + roofAt(1430, 545, 230, "#D8432F") + coins([530, 495], [590, 495], [650, 495], [900, 365], [960, 365], [1390, 495], [1450, 495]) + kid(230, G) + who(jiangshi(), 1090, 415) + who(baiWuchang(), 1760, G));
const stalks = (...xs) => xs.map(([x, h]) => pic(stalk(h), x - 30, G - h + 2, 60)).join("");
const bamboo = wide(back2("bamboo") + stalks([420, 640], [650, 640], [840, 700], [1100, 700], [1290, 660], [1560, 660]) + ground(-40, 2100) + plankAt(535, 545, 270) + plankAt(970, 390, 300) + plankAt(535, 240, 270) + plankAt(1425, 240, 300) + plankAt(1425, 545, 300) + coins([480, 195], [535, 195], [590, 195], [1370, 495], [1430, 495], [1490, 495]) + kid(930, 390, "jump") + who(niuTou(), 1450, 240) + who(heiWuchang(), 1780, G));
const flower = wide(back2("flower") + pic(water(2000), 0, G + 4, 2000) + ground(-40, 380) + ground(1700, 400) + padAt(500, 690, 230) + padAt(790, 690, 210, true) + padAt(1080, 690, 230) + padAt(1080, 520, 190) + padAt(1370, 690, 210, true) + coins([645, 560], [935, 560], [1040, 470], [1100, 470], [1225, 560]) + pic(splash(), 1500, 620, 150) + kid(500, 690) + who(hairGhost(), 1080, 520) + who(maMian(), 1830, G));
const cloudy = wide(back2("cloud") + ground(-40, 360) + ground(1720, 400) + [250, 480, 710, 940, 1170, 1400].map((x, i) => pic(cloudArt(), x, 610 + (i % 2) * 24, 400)).join("") + puffAt(520, 560, 250) + puffAt(860, 400, 250) + puffAt(1190, 520, 250) + puffAt(1500, 380, 250) + arrow(400, 612, 200, 0) + arrow(1310, 420, 0, 150) + coins([460, 480], [520, 480], [1140, 440], [1200, 440]) + kid(850, 398, "jump") + who(maMian(), 1500, 380) + who(niuTou(), 1850, G));

const hud = (z, e, more = "") => `<div class="hud">${back(0, 0).replace('style="left:0px;top:0px"', "")}<div class="pill life">${heart.repeat(3)}</div></div>` + at(780, 20, 0, `<div>${zh(z)}<b>${e}</b></div>${more}`, "pill aim");
const act = (z, e) => at(1020, 636, 0, `${zh(z)}<b>${e}</b>`, "act red");
const scene = (type) => back2(type, 300) + ground(-40, 1300);
const rescue = stage(scene("bamboo") + pic(cageBack(), 560, 360, 300) + who(panda({ sad: true }), 710, 668, 190) + pic(cageFront(2), 560, 360, 300) + kid(300, G) + who(jiangshi(), 960, G, 150) + hud("救 jiù|朋 péng|友 you", "Free your friend", dots(1, 3)) + at(560, 210, 0, `${zh("救 jiù|救 jiu|我 wǒ|！")}<b>Help me!</b>`, "talk") + act("开 kāi", "Open"));
const race = stage(scene("flower") + kid(300, G, "walkA", 200) + who(foxSpirit(), 1010, G, 190) + pic(lantern(true), 1062, 520, 62) +
  at(120, 24, 940, `<div class="ttl">${zh("快 kuài|追 zhuī|！")}<b>Catch the lantern thief!</b></div><div class="track"><i style="left:46%">${face(hero(look)).replace("<svg ",`<svg style="transform:scaleX(-1)" `)}</i><i style="left:82%">${face(foxSpirit())}</i><span></span></div>`, "pill chase") +
  at(425, 192, 400, `${zh("怎 zěn|么 me|读 dú|？")}<b>How do you read it?</b>${grid("跑", 150)}<div class="opts"><button class="opt">pǎo</button><button class="opt">zǒu</button><button class="opt">tiào</button></div>`, "scroll ask small-ask"));
const big = stage(scene("cloud") + kid(250, G, "attack", 210) + who(nian(), 830, G + 10, 430) + hud("大 dà|妖 yāo|怪 guài", "One big monster!") + at(640, 130, 380, `${heart}<span class="bar"><i style="width:66%"></i></span><b>4 / 6</b>`, "pill life bigbar") + act("打 dǎ", "Attack"));
const hop = `<svg style="position:absolute;left:130px;top:330px" width="280" height="190" fill="none" stroke="#FFF6DC" stroke-width="7" stroke-linecap="round" stroke-dasharray="2 16"><path d="M14 180 Q70 10 130 180 Q190 10 262 180"/></svg>`;
const moves = stage(scene("home") + hop + who(jiangshi(), 260, 600, 170) + who(hairGhost(), 620, 520, 170) + arrow(478, 545, 250, 0) + who(baiWuchang(), 960, 650, 150) + pic(bush(), 820, 560, 280) +
  [["蹦 bèng", "It hops", 180], ["飘 piāo", "It floats", 540], ["躲 duǒ", "It hides", 890]].map(([z, e, x]) => at(x, 704, 0, `${zh(z)}<b>${e}</b>`, "sign")).join(""));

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
.gift{display:flex;align-items:center;gap:6px;text-align:left;margin-top:14px}.gift svg{width:74px;display:block}.gift b{font-size:16px!important}.gift small{margin-top:2px!important}.friend.none .gift svg{filter:brightness(0);opacity:.35}
.hud{left:20px;top:20px}.aim{gap:16px}.aim .zh{font-size:26px}.opts{display:grid;gap:10px;margin-top:12px}.opt::before{display:none!important}.ask .tian{margin:10px auto}.small-ask{padding:34px 24px 30px}.small-ask .opt{min-height:0;padding:6px}
.ttl{display:flex;gap:18px;align-items:flex-end;justify-content:center}.ttl b{font-size:21px;line-height:1.5}.chase{display:block!important;text-align:center;padding:10px 30px 20px}.track{position:relative;height:56px;margin:4px 30px 0}.track span{position:absolute;left:0;right:0;top:24px;height:12px;border:3px solid var(--ink);border-radius:9px;background:linear-gradient(90deg,var(--red) 48%,#fff 48%)}.track i{position:absolute;z-index:1;width:56px;height:56px;border:3.5px solid var(--ink);border-radius:50%;background:#bfe0cf;overflow:hidden}.track i svg{width:100%;height:100%;display:block}
.bigbar{gap:12px}.bigbar .bar{width:230px}.bigbar b{font-size:20px}</style><body>${body}`;
const b = await chromium.launch(), shots = {};
const shoot = async (html, w, h, scale, path) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  return (await p.screenshot({ path })).toString("base64");
};
const sheet = (cols, cells) => `<div style="background:#22303a;padding:30px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:26px 30px;font:700 30px Andika;color:#fff6dc">${cells}</div>`;
const tileOf = (svg, z, e, who) => `<div style="background:#9bd0bf;border-radius:22px;padding:50px 34px 24px;text-align:center;color:#43262b">${svg}<div class="hz" style="background:none;position:static;font-size:40px">${zh(z)}</div>${e}<div style="font-size:21px">${who}</div></div>`;

await Promise.all([["1 · Home: over the rooftops", home, 1], ["2 · Bamboo Forest: climb up high", bamboo, 1], ["3 · Flower Sea: hop across the lily pads", flower, 1], ["4 · Cloud Mountain: clouds that move, at night", cloudy, 1], ["1 · Rescue a friend", rescue], ["2 · Catch the lantern thief", race], ["3 · One big monster", big], ["4 · Monsters that move", moves]].map(async ([n, body, w]) => { shots[(w ? "p" : "a") + n] = await shoot(body, w ? 2000 : 1180, 820, 1); }));
const put = async (k, w, h, name) => shoot(sheet(2, Object.keys(shots).filter((n) => n[0] === k).sort().map((n) => `<div>${n.slice(1)}<img style="display:block;width:100%;border-radius:22px;margin-top:10px" src="data:image/png;base64,${shots[n]}"></div>`).join("")), w, h, 1.3, new URL(name, HERE).pathname);
await put("p", 2200, 1050, "paths.png"); await put("a", 1700, 1290, "aims.png");
await b.close();
