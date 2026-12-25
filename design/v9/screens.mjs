// node design/v9/screens.mjs — villager quests (sample content)
import { createRequire } from "node:module";
import { hero, grandma, panda, fisherman, crane } from "../../src/art/chars.js";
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

// 1 map: one villager a day has a "!"
const signs = [["家 jiā|园 yuán", "Home", "All 29 words met ✓"], ["竹 zhú|林 lín", "Bamboo Forest", "18 of 55 words met"], ["花 huā|海 hǎi", "Flower Sea", "Opens in class"], ["云 yún|山 shān", "Cloud Mountain", "Opens in class"]];
const map = stage(`<div class="scene art">${mapScene([true, true, false, false], hero(look), 1)}</div>` +
  `<button class="pill who" style="left:20px;top:18px"><div class="art face" style="border-color:#FFD23F">${face(hero(look))}</div><div>${zh("黄 huáng|带 dài")}<b>Yellow belt</b><small><span class="bar"><i style="width:60%;background:#FFD23F"></i></span>9 / 15</small></div><i class="ask-me">?</i></button>` +
  `<div class="dock" style="right:22px;top:22px"><div class="pill">${sticker(grandma(), 40, "mini")}<b>2</b></div><div class="pill">${coin}<b>120</b></div></div>` +
  ISLANDS.map(({ box: [x, y, w, h] }, i) => `<div class="place" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"><span class="sign ${i > 1 ? "locked" : i ? "now" : ""}">${i === 1 ? `<i class="newest">Newest place</i>` : ""}${zh(signs[i][0])}<b>${signs[i][1]}</b><small>${signs[i][2]}</small></span></div>`).join("") +
  `<div class="place" style="left:${BOSS_BOX[0]}px;top:${BOSS_BOX[1]}px;width:${BOSS_BOX[2]}px;height:${BOSS_BOX[3]}px"><span class="sign dark">${zh("黑 hēi|城 chéng")}<b>Dark City</b><small>Boss in 14 days</small></span></div>` +
  at(62, 430, 122, grandma(), "art") + at(108, 366, 0, "!", "bang") + at(20, 262, 0, `${zh("帮 bāng|帮 bāng|我 wǒ|！")}<b>Help me!</b>`, "talk") +
  `<div class="dock" style="left:320px;bottom:18px">${btn("生 shēng|字 zì", "My words", "jade")}${btn("商 shāng|店 diàn", "Shop", "gold")}</div>` + at(918, 666, 236, btn("去 qù|上 shàng|课 kè", "Go to class", "big"), "wide"));

// the scrolling world, as one still picture
const world = (type) => `<div class="art" style="left:-160px;top:0;width:${FAR_SIZE[0]}px">${farLayer()}</div><div class="art" style="left:-130px;top:0;width:${NEAR_SIZE[0]}px">${nearLayer(type)}</div><div class="art" style="left:-40px;top:${706 - 14}px;width:${GROUND_SIZE[0]}px">${groundTile()}</div>`;
const ledge = (x, y, w) => at(x, y, w, ledgeArt(w), "art");
// 2 meeting the villager
const ask = stage(world("home") + at(70, 372, 270, grandma(), "art") + at(940, 412, 236, hero(look), "art mirrored") + back(20, 20) +
  at(372, 96, 530, `${zh("奶 nǎi|奶 nai", "small")}<h2>${zh("我 wǒ|的 de|字 zì|不 bú|见 jiàn|了 le|！")}</h2><b>The wind blew my words away!<br>Can you find 3 of them?</b><div class="mission">${sticker(grandma(), 84)}<div><b>You get</b><p>${coin} +30 Chi and a Grandma sticker</p></div></div><div class="row">${btn("好 hǎo|！", "I will help!", "big")}${listen}</div>`, "scroll quest-talk"));
// 3 find it: the quest names the word, the tiles only show characters
const tile = (x, y, h, c = "") => at(x, y, 0, h, "float " + c);
const find = stage(world("home") + ledge(330, 470, 230) + ledge(720, 380, 230) + tile(392, 372, "雨") + tile(782, 282, "鱼", "glow2") + tile(1010, 596, "牙") + tile(300, 596, "马") + at(560, 300, 235, hero({ ...look, pose: "jump" }), "art mirrored") + at(26, 508, 168, grandma(), "art") + back(20, 20) + at(96, 20, 0, heart.repeat(3), "pill") +
  at(0, 18, 0, `<button class="btn small jade" style="padding:12px 16px">${speaker()}</button><div>${zh("找 zhǎo|一 yi|找 zhǎo")}<b><em>yú</em> · fish</b></div>${dots(1, 3)}`, "pill hunt", "left:auto;right:20px;"));
// 4 bring it: listen, then choose what to bring
const bring = stage(world("bamboo") + at(66, 372, 280, panda(), "art") + at(940, 412, 236, hero(look), "art mirrored") + back(20, 20) +
  at(360, 60, 540, `${dots(1, 3)}${zh("请 qǐng|给 gěi|我 wǒ|……")}<b>Listen, then bring what I ask for</b><button class="btn jade ear">${speaker(74)}<b>Hear it again</b></button><div class="tiles3">${["伞", "书", "米"].map((h, i) => `<button class="tile3 ${i === 2 ? "good" : ""}">${grid(h, 122)}</button>`).join("")}</div><button class="mute">No sound? Read it instead</button>`, "scroll bring"));
// 5 thank you
const thanks = stage(world("bamboo") + `<div class="art" style="left:-200px;top:-370px;width:1580px">${raysArt()}</div>` + at(60, 352, 300, panda(), "art") + at(900, 400, 250, hero({ ...look, pose: "jump" }), "art mirrored") +
  at(372, 96, 500, `${zh("谢 xiè|谢 xie|你 nǐ|！")}<b>Thank you! That is everything I need.</b><div class="won2">${sticker(panda(), 178)}</div><b>New sticker: 熊猫 Panda</b><div class="earned">${coin} +30 Chi</div><p>2 characters moved up!</p><p class="next">Help Panda 4 more times for a present.</p>${btn("回 huí|家 jiā", "Back to map")}`, "scroll result"));
// 6 sticker book
const card = (draw, z, e, n, place) => `<div class="friend ${n ? "" : "none"}">${sticker(draw(), 176)}<div class="nm">${n ? `${zh(z)}<b>${e}</b>` : `${zh("？")}<b>${place}</b>`}</div>${n ? `<div class="dots">${Array.from({ length: 5 }, (_, i) => `<span class="dot ${i < n ? "on" : ""}"></span>`).join("")}</div><small>${n >= 5 ? "Present opened!" : `${5 - n} more for a present`}</small>` : `<small>Not met yet</small>`}</div>`;
const book = stage(`<div class="scene art">${dojoScene({ lanterns: false })}</div>` + back(20, 60) + at(104, 54, 0, `${zh("朋 péng|友 you")}<b>My friends</b>`, "sign now") +
  at(60, 176, 1060, `<div class="friends">${card(grandma, "奶 nǎi|奶 nai", "Grandma", 3, "Home")}${card(panda, "熊 xióng|猫 māo", "Panda", 1, "Bamboo Forest")}${card(fisherman, "爷 yé|爷 ye", "Grandpa", 0, "Flower Sea")}${card(crane, "白 bái|鸟 niǎo", "Crane", 0, "Cloud Mountain")}</div><p class="tip">One friend needs help each day. Look for the <i>!</i> on the map.</p>`, "case"));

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
</style><body>${body}`;
const b = await chromium.launch(), shots = {};
const shoot = async (html, w, h, scale, path) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  return (await p.screenshot({ path })).toString("base64");
};
await Promise.all([["1 · Map: someone needs help", map], ["2 · Meet the villager", ask], ["3 · Find it: jump to the right character", find], ["4 · Bring it: listen and choose", bring], ["5 · Thank you", thanks], ["6 · My friends (sticker book)", book]].map(async ([n, body]) => { shots[n] = await shoot(body, 1180, 820, 1.5); }));
const sheet = (cols, cells) => `<div style="background:#22303a;padding:30px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:26px 30px;font:700 30px Andika;color:#fff6dc">${cells}</div>`;
await shoot(sheet(2, Object.keys(shots).sort().map((n) => `<div>${n}<img style="display:block;width:100%;border-radius:22px;margin-top:10px" src="data:image/png;base64,${shots[n]}"></div>`).join("")), 2450, 2720, 1, new URL("screens.png", HERE).pathname);
await shoot(sheet(4, [[grandma, "奶 nǎi|奶 nai", "Grandma", "Home"], [panda, "熊 xióng|猫 māo", "Panda", "Bamboo Forest"], [fisherman, "爷 yé|爷 ye", "Grandpa", "Flower Sea"], [crane, "白 bái|鸟 niǎo", "Crane", "Cloud Mountain"]].map(([d, z, e, where]) => `<div style="background:#9bd0bf;border-radius:22px;padding:24px 34px;text-align:center;color:#43262b">${d()}<div class="hz" style="background:none;position:static;font-size:44px">${zh(z)}</div>${e}<div style="font-size:21px">${where}</div></div>`).join("")), 1700, 672, 1.4, new URL("villagers.png", HERE).pathname);
// the presents, one from each villager
await shoot(sheet(5, [[{ headband: "tiger" }, "虎 hǔ|头 tóu|帽 mào", "Tiger hat", "from Grandma"], [{ outfit: "panda" }, "熊 xióng|猫 māo|衣 yī", "Panda robe", "from Panda"], [{ weapon: "rod" }, "鱼 yú|竿 gān", "Fishing rod", "from Grandpa"], [{ cape: "feather" }, "羽 yǔ|毛 máo|披 pī|风 fēng", "Feather cape", "from Crane"], [{ headband: "tiger", outfit: "panda", weapon: "rod", cape: "feather" }, "全 quán|部 bù", "All together", "one of each kind"]].map(([wear, z, e, who]) => `<div style="background:#9bd0bf;border-radius:22px;padding:24px 30px;text-align:center;color:#43262b">${hero({ ...look, ...wear })}<div class="hz" style="background:none;position:static;font-size:40px">${zh(z)}</div>${e}<div style="font-size:21px">${who}</div></div>`).join("")), 2000, 660, 1.2, new URL("presents.png", HERE).pathname);
await b.close();
