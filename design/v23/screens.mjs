// node design/v23/screens.mjs — the prize for all twelve zodiac seals, and a living room to fill with furniture
import { createRequire } from "node:module";
import { unlinkSync, writeFileSync } from "node:fs";
import { hero } from "../../src/art/chars.js";
import { petOf } from "../../src/art/pets.js";
import { FURNITURE, livingRoom, pieceArt } from "../../src/art/furniture.js";
import { goldCloud } from "../../src/art/prize.js";
import { INK, GOLD, RED, CREAM, path, oval } from "../../src/art/kit.js";
import { dojoScene, villageScene, raysArt, coinArt } from "../../src/art/scenes.js";
import { ZODIAC, seal } from "../../src/art/chest.js";
import { houseScene } from "../../src/art/house.js";
import { FRIENDS } from "../../src/art/chars.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t) => `<span class="zh">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const look = { belt: "#FFD23F", outfit: "blue" }, pet = petOf({ id: "cat" });
const stage = (body) => `<div class="hz stage-wrap"><div class="stage" style="left:0;top:0">${body}</div></div>`;
const scene = (art, top = "") => `<div class="scene art">${art}</div><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 820" overflow="visible" style="position:absolute;left:0;top:0;width:1180px;height:820px">${top}</svg>`;
const put = (svg, x, y, w, h) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);
const stand = (svg, x, feet, w) => put(svg, x - w / 2, feet - w * 1.19, w, w * 1.25);
const on = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;
const back = `<button class="round" style="left:20px;top:14px"><svg width="26" height="26" viewBox="0 0 26 26"><path stroke="#43262B" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round" d="M16 4L7 13L16 22"/></svg></button>`;
const sign = (x, y, z, e) => `<div class="sign now" style="left:${x}px;top:${y}px">${zh(z)}<b>${e}</b></div>`;
const btn = (x, y, z, e, c = "") => `<button class="btn ${c}" style="left:${x}px;top:${y}px">${zh(z)}<b>${e}</b></button>`;
const spot = (x, y, z, e, c = "") => `<button class="spot ${c}" style="left:${x}px;top:${y}px">${zh(z)}<b>${e}</b></button>`;
const talk = (x, y, z, e) => `<div class="talk" style="left:${x}px;top:${y}px">${zh(z)}<b>${e}</b></div>`;
const ride = (x, y, w, kid = look, pose = "idle") => put(goldCloud(), x - w * 0.72, y - w * 0.33, w * 1.44, w * 0.624) + stand(hero({ ...kid, pose }), x, y, w) ;

// the drum was not chosen, so it lives only here
const wrap = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}" overflow="visible">${body}</svg>`;
const circle = (r, size) => ZODIAC.map(([id], i) => put(seal(id), r * Math.sin((i * Math.PI) / 6) - size / 2, -r * Math.cos((i * Math.PI) / 6) - size / 2, size, size)).join("");
const drum = () => wrap("-190 -200 380 400", path("M-120 190 L-84 90 M120 190 L84 90", "none", INK, 26) + path("M-120 190 L-84 90 M120 190 L84 90", "none", "#8A5A3A", 17) + oval(0, 0, 178, 178, RED, 5) + Array.from({ length: 24 }, (_, i) => oval(167 * Math.sin((i * Math.PI) / 12), 167 * Math.cos((i * Math.PI) / 12), 5, 5, GOLD, 2)).join("") + oval(0, 0, 155, 155, "#FBE9C0", 4) + circle(116, 62) + oval(0, 0, 66, 66, CREAM, 4) + `<text y="26" text-anchor="middle" font-family="LXGW WenKai" font-weight="700" font-size="76" fill="${RED}">福</text>`);
// the prize
const seals = stage(scene(dojoScene({ lanterns: false })) + back + sign(96, 10, "印 yìn|章 zhāng", "My seals") + `<div class="case" style="left:60px;top:128px;width:1060px"><div class="seals">${ZODIAC.map(([id, z, e]) => `<div>${`<div class="art">${seal(id)}</div>`}${zh(z)}<b>${e}</b></div>`).join("")}</div><div style="display:flex;justify-content:center;align-items:center;gap:24px;margin-top:16px"><b style="font-size:24px">You found all 12!</b><button class="btn" style="position:static">${zh("打 dǎ|开 kāi|！")}<b>Open the prize</b></button></div></div>`);
const opening = (art) => stage(scene(dojoScene({ lanterns: false }), `<rect x="-900" y="-900" width="3000" height="2600" fill="#17333f" opacity=".45"/>` + put(raysArt(), -310, -500, 1800, 1800) + on(590, 356, circle(284, 104)) + art));
const cloudWin = opening(ride(590, 480, 220, look, "jump")).replace(/<\/div><\/div>$/, "") + `<div class="sign now" style="left:0;right:0;margin:0 auto;width:max-content;top:716px">${zh("金 jīn|色 sè|的 de|云 yún|！")}<b>The golden cloud is yours!</b></div></div></div>`;
const flying = stage(scene(villageScene("bamboo"), ride(470, 590, 200, look, "attack") + stand(pet.draw("happy"), 270, 690, 118)) + talk(560, 230, "飞 fēi|起 qǐ|来 lái|了 le|！", "He flies instead of walking") );
const drumRoom = stage(scene(livingRoom({ picture: "hills", sofa: "red", fish: "tank", rug: "red", lamp: "lantern", plant: "pine" }, "day", false), put(drum(), 880, 384, 270, 284) + stand(hero({ ...look, pose: "attack" }), 800, 770, 200) + stand(pet.draw("happy"), 560, 770, 118)) + back + talk(850, 292, "龙 lóng|！", "Tap an animal, hear its name"));

// the living room
const few = { rug: "red", picture: "hills" }, full = { picture: "hills", sofa: "red", lamp: "lantern", fish: "tank", plant: "pine", rug: "red", table: "tea", pet: "basket" }, other = { picture: "horse", sofa: "tiger", lamp: "panda", fish: "bowl", plant: "blossom", rug: "cloud", table: "round", pet: "house" };
const room = (out, extra = "", top = "", time) => stage(scene(livingRoom(out, time), top) + back + sign(96, 10, "客 kè|厅 tīng", "Living room") + btn(980, 710, "家 jiā|具 jù", "Buy furniture", "gold") + extra);
const kid = (x, y = 780) => stand(hero({ ...look }), x, y, 200);
const has = { outfits: ["blue", "red", "panda"], bands: ["red", "tiger"], weapons: ["fan", "staff", "rod"], armour: ["leather"], medals: 2, seals: 5, friends: Object.keys(FRIENDS).map((id) => FRIENDS[id]()) };
const bedroom = stage(scene(houseScene(has, "day"), stand(hero(look), 500, 756, 210) + stand(pet.draw("idle"), 742, 738, 120)) + back + sign(96, 10, "我 wǒ|的 de|家 jiā", "My house") + spot(136, 676, "休 xiū|息 xi", "Rest", "go") + spot(690, 30, "奖 jiǎng|牌 pái", "Medals") + spot(806, 600, "武 wǔ|器 qì", "Weapons") + spot(966, 644, "衣 yī|服 fu", "Clothes") + btn(1000, 706, "客 kè|厅 tīng", "Living room", "gold"));
const coin = coinArt().replace("<svg ", '<svg width="26" height="26" ');
const shop = stage(scene(livingRoom(few), "") + `<div class="dim" style="left:-900px;top:-900px;width:3000px;height:2600px;background:#17333f8c"></div>` + back + sign(96, 10, "家 jiā|具 jù", "Furniture") + `<div class="pill" style="left:980px;top:22px">${coin}<b>2,450</b></div>
  <div class="case furn">${FURNITURE.map((f) => { const mine = few[f.spot] === f.id; return `<div class="${mine ? "got" : ""}"><div class="pic">${pieceArt(f)}</div>${zh(f.zh)}<b>${f.en}</b><b class="cost">${mine ? "✓ In my room" : coin + f.cost.toLocaleString("en")}</b></div>`; }).join("")}</div>`);
const style = `<style>*{box-sizing:border-box}body{margin:0}.stage-wrap{position:relative!important;width:1180px;height:820px;overflow:hidden}.stage{transform:none!important}
.furn{left:40px;top:112px;width:1100px;display:grid;grid-template-columns:repeat(6,1fr);gap:12px 10px;padding:18px!important}.furn>div{background:#fbe9c0;border:3px solid var(--ink);border-radius:16px;text-align:center;padding:6px 4px 8px}.furn .got{background:#bfe5c4}.furn .pic{height:88px}.furn .pic svg{height:88px;width:100%}.furn .zh{font-size:24px}.furn b{display:block;font-size:14px}.furn .cost{display:flex;justify-content:center;align-items:center;gap:5px;font-size:18px;margin-top:3px}.furn .cost svg{width:22px;height:22px}
.seals .art svg{width:100%;display:block}</style>`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = new URL(`.tmp-${Math.random()}.html`, HERE); writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const png = await p.screenshot(); await p.close(); unlinkSync(file); return png; };
const sheet = async (name, shots) => { const pics = await Promise.all(shots.map(async ([t, html]) => `<div><div style="font:700 30px Andika;color:#fff6dc;margin:0 0 10px 6px">${t}</div><img style="width:100%;border-radius:20px;display:block" src="data:image/png;base64,${(await shoot(html, 1180, 820, 1)).toString("base64")}"></div>`));
  const h = Math.ceil(shots.length / 2) * 640 + 40; writeFileSync(new URL(name, HERE), await shoot(`<div style="background:#22303a;padding:30px;height:${h}px;display:grid;grid-template-columns:1fr 1fr;gap:24px;align-content:start">${pics.join("")}</div>`, 1690, h, 1.2)); };
await Promise.all([
  sheet("1-prize.png", [["All 12 seals found", seals], ["The seals open the prize", cloudWin], ["Prize A: golden cloud, he flies in adventures", flying], ["Prize B: zodiac drum in his house", drumRoom]]),
  sheet("2-living-room.png", [["A new door in his house", bedroom], ["At first the room is empty", room({}, "", kid(700) + stand(pet.draw("idle"), 850, 780, 112))], ["He buys furniture with Jin", shop], ["Halfway there", room({ ...few, sofa: "red", plant: "blossom" }, talk(440, 322, "红 hóng|沙 shā|发 fā", "Tap a thing, hear its name"), kid(250))]]),
  sheet("3-two-styles.png", [["One way to fill it", room(full, "", kid(752, 792) + stand(pet.draw("idle"), 1024, 696, 112))], ["The other way, or mix them", room(other, "", kid(752, 792) + stand(pet.draw("idle"), 896, 770, 104))]]),
]);
await b.close();
