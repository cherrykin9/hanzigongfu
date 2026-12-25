// node design/v14/screens.mjs — the hidden weekly treasure chest (sample content)
import { createRequire } from "node:module";
import { chest, bush, seal, ZODIAC } from "../../src/art/chest.js";
import { hero } from "../../src/art/chars.js";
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

const world = (type) => `<div class="art" style="left:-160px;top:0;width:${FAR_SIZE[0]}px">${farLayer()}</div><div class="art" style="left:-130px;top:0;width:${NEAR_SIZE[0]}px">${nearLayer(type)}</div><div class="art" style="left:-40px;top:692px;width:${GROUND_SIZE[0]}px">${groundTile()}</div>`;
const PLACES = [["家 jiā|园 yuán", "Home", "All 29 learned ✓"], ["竹 zhú|林 lín", "Bamboo Forest", "All 55 learned ✓"], ["花 huā|海 hǎi", "Flower Sea", "All 58 learned ✓"], ["云 yún|山 shān", "Cloud Mountain", "4 of 40 learned"]];
const map = stage(`<div class="scene art">${mapScene([true, true, true, true], hero(look), 3)}</div>` +
  ISLANDS.map(({ box: [x, y, w, h] }, i) => `<div class="place" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><span class="sign ${i === 3 ? "now" : ""}">${zh(PLACES[i][0])}<b>${PLACES[i][1]}</b><small>${PLACES[i][2]}</small></span></div>`).join("") +
  `<div class="pill clue-pill" style="left:20px;top:152px"><div class="art">${chest()}</div><div>${zh("寻 xún|宝 bǎo")}<b>Treasure</b></div><i class="new">New clue!</i></div>` +
  at(918, 666, 236, btn("学 xué|校 xiào", "School", "big"), "wide"));
const strip = (won) => `<div class="strip">${ZODIAC.map(([id], i) => `<div class="art">${seal(id, i < won)}</div>`).join("")}</div>`;
const clue = stage(`<div class="scene art">${mapScene([true, true, true, true], hero(look), 3)}</div>` + back(20, 20) +
  at(300, 60, 580, `<b>This week's clue</b><h2>${zh("这 zhè|里 lǐ|有 yǒu|很 hěn|多 duō|花 huā|。")}</h2><h2>${zh("宝 bǎo|箱 xiāng|在 zài|哪 nǎ|里 lǐ|？")}</h2><div class="hidebox art">${bush()}<div class="art q">?</div></div><b>Read the clue. Which place is it? Go there and look!</b><div class="row">${listen}${btn("好 hǎo|！", "Let's look!", "")}</div>`, "scroll clue"));
const hunt = stage(world("flower") + at(150, 482, 190, hero({ ...look, pose: "idle" }), "art mirrored") +
  at(606, 520, 190, chest(), "art") + at(540, 588, 320, bush(), "art") + at(674, 446, 0, "!", "bang") +
  `<div class="hud">${back(0, 0).replace('style="left:0px;top:0px"', "")}<div class="pill life">${heart.repeat(3)}</div></div>` +
  at(950, 640, 190, btn("开 kāi", "Open", "big"), "wide") + at(330, 330, 0, `${zh("你 nǐ|找 zhǎo|到 dào|了 le|！")}<b>You found it!</b>`, "talk"));
const locks = stage(world("flower") + at(92, 280, 440, chest({ locks: 2 }), "art") + back(20, 20) +
  at(120, 120, 390, `${zh("三 sān|个 gè|锁 suǒ")}<b>Get 3 right to open all the locks</b>`, "talk wide-talk") +
  at(620, 64, 480, `${zh("怎 zěn|么 me|读 dú|？")}<b>How do you read it?</b>${grid("花", 200)}<div class="opts"><button class="opt">huā</button><button class="opt">shuǐ</button><button class="opt">cǎo</button></div>`, "scroll ask"));
const prize = stage(world("flower") + at(-20, 40, 700, raysArt(), "art") + at(110, 330, 440, chest({ open: true }), "art") + at(218, 110, 226, seal("goat"), "art") +
  at(640, 84, 480, `${zh("小 xiǎo|羊 yáng|印 yìn|章 zhāng|！")}<b>You found the Goat seal!</b><div class="earned">${coin} +200 Chi</div><p>This is extra. It does not use up today's 700.</p>${strip(8)}<b>8 of 12 seals found</b><p>A new chest hides somewhere on Monday.</p>${btn("好 hǎo|！", "Hooray!")}`, "scroll result prize"));
const book = stage(`<div class="scene art">${dojoScene({ lanterns: false })}</div>` + back(20, 60) + at(104, 54, 0, `${zh("寻 xún|宝 bǎo")}<b>My seals</b>`, "sign now") +
  at(60, 168, 1060, `<div class="seals">${ZODIAC.map(([id, z, e], i) => `<div class="${i < 8 ? "" : "none"}"><div class="art">${seal(id, i < 8)}</div>${i < 8 ? `${zh(z)}<b>${e}</b>` : `${zh("？")}<b>Not yet</b>`}</div>`).join("")}</div><p class="tip">One chest hides each week. Find all 12 animals!</p>`, "case"));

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
.clue-pill{padding:8px 16px 8px 10px}.clue-pill .art{width:62px}.clue-pill .zh{font-size:26px}.clue-pill .new{position:absolute;right:-26px;top:-18px;background:#ffd23f;border:3px solid var(--ink);border-radius:12px;font:700 15px/22px Andika;padding:0 9px}
.clue{padding:48px 34px 44px}.clue>b{font-size:22px}.clue h2{margin:12px 0 0}.clue h2 .zh{font-size:50px}.hidebox{position:relative;width:250px;margin:26px auto 20px}.hidebox .q{position:absolute;inset:16px 0 0;text-align:center;font:700 78px/1 Andika;color:#fff6dc;-webkit-text-stroke:3px var(--ink);paint-order:stroke}.clue .row{margin-top:20px;display:flex;gap:18px;justify-content:center;align-items:center}
.hud{left:20px;top:20px}.wide-talk{text-align:center}.opt::before{display:none!important}.opts{display:grid;gap:12px;margin-top:18px}.ask .tian{margin:14px auto}
.strip{display:grid;grid-template-columns:repeat(6,1fr);gap:8px;margin:16px 6px 10px}.prize p{margin:6px 0 10px;font-size:17px}.prize .earned{margin:12px 0 4px}.prize .btn{margin-top:4px}
.seals{display:grid;grid-template-columns:repeat(6,1fr);gap:20px 16px;text-align:center}.seals>div>.art{width:122px;margin:0 auto 6px}.seals .zh{font-size:30px}.seals .none{color:#8a7a68}</style><body>${body}`;
const b = await chromium.launch(), shots = {};
const shoot = async (html, w, h, scale, path) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  return (await p.screenshot({ path })).toString("base64");
};
const sheet = (cols, cells) => `<div style="background:#22303a;padding:30px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:26px 30px;font:700 30px Andika;color:#fff6dc">${cells}</div>`;
const tileOf = (svg, z, e, who) => `<div style="background:#9bd0bf;border-radius:22px;padding:50px 34px 24px;text-align:center;color:#43262b">${svg}<div class="hz" style="background:none;position:static;font-size:40px">${zh(z)}</div>${e}<div style="font-size:21px">${who}</div></div>`;
await Promise.all([["1 · Map: a new clue each week", map], ["2 · Read the clue to work out the place", clue], ["3 · Find the chest hiding there", hunt], ["4 · Three right answers open the locks", locks], ["5 · A zodiac seal and extra Chi", prize], ["6 · Collect all 12 animals", book]].map(async ([n, body]) => { shots[n] = await shoot(body, 1180, 820, 1.4); }));
await shoot(sheet(6, ZODIAC.map(([id, ...t]) => tileOf(seal(id), ...t, "").replace("50px 34px 24px", "26px 26px 14px")).join("")), 1700, 800, 1.2, new URL("seals.png", HERE).pathname);
await shoot(sheet(3, Object.keys(shots).sort().map((n) => `<div>${n}<img style="display:block;width:100%;border-radius:22px;margin-top:10px" src="data:image/png;base64,${shots[n]}"></div>`).join("")), 2450, 1250, 1.3, new URL("screens.png", HERE).pathname);
await b.close();
