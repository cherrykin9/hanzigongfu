// node design/v30/screens.mjs — the pet's own room: buying things for it, tidying up and the bath
import { createRequire } from "node:module";
import { unlinkSync, writeFileSync } from "node:fs";
import { hero } from "../../src/art/chars.js";
import { petOf } from "../../src/art/pets.js";
import { dojoScene } from "../../src/art/scenes.js";
import { PET_THINGS, THING, bath, brush, inBed, petRoom, thingArt, tidyRoom } from "../../src/art/petroom.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t) => `<span class="zh">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const stage = (scene, body) => `<div class="hz stage-wrap"><div class="stage" style="left:0;top:0"><div class="scene art">${scene}</div>${body}</div></div>`;
const at = (svg, x, y, w, more = "") => `<div class="art" style="left:${x}px;top:${y}px;width:${w}px;${more}">${svg}</div>`;
const back = `<button class="round" style="left:20px;top:20px"><svg width="26" height="26" viewBox="0 0 26 26"><path stroke="#43262B" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round" d="M16 4L7 13L16 22"/></svg></button>`;
const heart = (on) => `<svg width="32" height="29" viewBox="0 0 38 34"><path stroke="#43262B" stroke-width="2.8" fill="${on ? "#D8432F" : "#D9CDB8"}" d="M19 31C4 21 3 13 5 8C8 1 16 2 19 9C22 2 30 1 33 8C35 13 34 21 19 31Z"/></svg>`;
const btn = (z, e, c = "") => `<button class="btn ${c}" style="position:static">${zh(z)}<b>${e}</b></button>`;
const ear = `<svg width="30" height="28" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2" fill="currentColor" d="M3 10H9L16 4V24L9 18H3Z"/><path stroke-width="2.8" d="M20 9Q23 14 20 19M24 5Q30 14 24 23"/></svg>`;
const listen = `<button class="btn small jade" style="position:static">${ear}${zh("听 tīng")}<b>Listen</b></button>`;
const tian = (c, size) => `<div class="tian" style="width:${size}px;height:${size}px;font-size:${size * 0.82}px"><svg viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg><span>${c}</span></div>`;
const coin = `<svg width="34" height="34" viewBox="0 0 34 34"><circle stroke="#43262B" stroke-width="2.4" fill="#E8BE4A" cx="17" cy="17" r="14.5"/><rect stroke="#43262B" stroke-width="2.2" fill="#FFF6DC" x="12" y="12" width="10" height="10" rx="1.5"/></svg>`;
const cat = petOf({ id: "cat" }), look = { belt: "#2B2036", outfit: "blue" };
const title = (z, e, x = 96, y = 10) => `<div class="sign now" style="left:${x}px;top:${y}px">${zh(z)}<b>${e}</b></div>`, home = back.replace("top:20px", "top:14px");
const NAME = "小 xiǎo|猫 māo|的 de|房 fáng|间 jiān", buttons = `<div class="pr-row"><button class="btn" style="position:static">${zh("收 shōu|拾 shi|房 fáng|间 jiān")}<b>Tidy up</b></button><button class="btn jade" style="position:static">${zh("洗 xǐ|澡 zǎo")}<b>Bath time</b></button><button class="btn gold" style="position:static">${zh("买 mǎi|东 dōng|西 xi")}<b>Buy things</b></button></div>`;
const dots = (n) => `<div class="dots">${[0, 1, 2].map((i) => `<span class="dot${i < n ? " on" : i === n ? " cur" : ""}"></span>`).join("")}</div>`;
// what the pet asks, with the word that matters in red once he has missed
const says = (z, mark = "") => zh(z).replace(/<ruby>(.)<rt>/g, (m, c) => mark.includes(c) ? m.replace("<ruby>", '<ruby class="mark">') : m);

const TABS = [["吃 chī|饭 fàn", "Eat"], ["玩 wán", "Tricks"], ["长 zhǎng|大 dà", "Size"], ["名 míng|字 zi", "Name"]];
const page = stage(dojoScene({ lanterns: false }), back.replace("top:20px", "top:60px") + title("小 xiǎo|猫 māo", "Kitten", 104, 24) + at(cat.draw("happy"), 165, 352, 250) + `<div class="talk pet-says" style="left:290px;top:236px">${zh("来 lái|我 wǒ|的 de|房 fáng|间 jiān|！")}<b>Come to my room!</b></div><button class="btn gold" style="left:176px;top:690px">${zh("它 tā|的 de|房 fáng|间 jiān")}<b>Its room</b></button>
  <div class="case pet-card" style="left:590px;top:110px;width:530px"><div class="pages">${TABS.map(([z, e], i) => `<button class="tab${i ? "" : " on"}">${zh(z)}<b>${e}</b></button>`).join("")}</div>${zh("我 wǒ|吃 chī|饱 bǎo|了 le|！")}<b>I am full! See you tomorrow.</b><div class="dots">${"<span class='dot on'></span>".repeat(3)}</div></div>`);
const start = stage(petRoom({}, { inside: { bed: inBed(cat.draw("idle"), 150, -184) } }), home + title(NAME, "Kitten's room") + buttons + at(hero(look), 520, 540, 190));
const FULL = { bed: "moon", climb: "tree", window: "big", picture: "fish", toy: "ball", plant: "grass" };
const full = stage(petRoom(FULL, { hint: false, inside: { bed: inBed(cat.draw("asleep"), 176, -238) } }), home + title(NAME, "Kitten's room") + buttons + at(hero(look), 520, 540, 190) + `<div class="talk side-talk" style="left:346px;top:352px">${zh("月 yuè|亮 liang|床 chuáng")}<b>Moon bed</b></div>`);
const other = stage(petRoom({ bed: "small", climb: "rocks", window: "round", picture: "sun", toy: "car", plant: "flowers" }, { hint: false, inside: { climb: inBed(cat.draw("happy"), 140, -322) } }), home + title(NAME, "Kitten's room") + buttons + at(hero(look), 520, 540, 190));
const shop = stage(petRoom(FULL, { hint: false }), `<div class="dim" style="left:-900px;top:-900px;width:3000px;height:2600px;background:#17333f8c"></div>` + home + title("买 mǎi|东 dōng|西 xi", "Buy things") + `<div class="pill" style="right:40px;top:24px">${coin}<b>2,350</b></div><div class="case furniture pr-shop" style="left:40px;top:108px;width:1100px">${PET_THINGS.map((f, i) => `<button class="${i === 1 ? "on" : i === 3 ? "picked" : ""}"><div class="art">${thingArt(f)}</div>${zh(f.zh)}<b>${f.en}</b><b class="cost">${i === 1 ? "✓ In the room" : `${coin}${f.cost.toLocaleString("en")}`}</b></button>`).join("")}<div class="till">${`<button class="btn">${zh("买 mǎi")}<b>Buy · 1,000 Jin</b></button><b class="note">You will have 1,350 left.</b>`}</div></div>`);

const held = (id) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-60 -90 120 110">${THING[id]}</svg>`;
const tidy = (opt, lies, n, thing, z, mood = "idle", mark, note = "") => stage(tidyRoom(lies, opt), home + title("收 shōu|拾 shi|房 fáng|间 jiān", "Tidy up") + `<div class="case pr-n">${dots(n)}</div>` + at(cat.draw(mood), 40, 640, 132) + `<div class="talk side-talk pr-ask" style="left:196px;top:668px">${says(z, mark)}${note}</div><button class="btn small jade" style="left:786px;top:704px">${ear}${zh("听 tīng")}<b>Listen</b></button>` + (thing ? `<div class="pr-hand">${held(thing)}</div>` : ""));
const ask = tidy({}, { "box:in": "book" }, 1, "ball", "把 bǎ|球 qiú|放 fàng|在 zài|桌 zhuō|子 zi|下 xià|面 miàn|！");
const miss = tidy({ wrong: "table:on" }, { "box:in": "book", "table:on": "ball" }, 1, "", "再 zài|看 kàn|看 kan|，|桌 zhuō|子 zi|下 xià|面 miàn|！", "idle", "下");
const clean = stage(tidyRoom({ "box:in": "book", "table:under": "ball", "bed:under": "shoe" }, { rings: false }), at(cat.draw("happy"), 330, 560, 170) + home + `<div class="scroll result" style="left:690px;top:40px;width:370px">${zh("房 fáng|间 jiān|真 zhēn|干 gān|净 jìng|！")}<b>What a tidy room!</b><div class="earned">${coin} +30 bonus Jin</div><p>Tidy again any time, just for fun.</p><div class="row">${btn("太 tài|好 hǎo|了 le|！", "Hooray!")}</div></div>`);
const washing = stage(bath(cat.draw("happy"), { mud: ["face", "tail"], foam: "ear" }), home + title("洗 xǐ|澡 zǎo", "Bath time") + at(brush, 120, 292, 130) + `<div class="case pet-card" style="left:690px;top:170px;width:440px">${zh("请 qǐng|帮 bāng|我 wǒ|洗 xǐ")}${zh("耳 ěr|朵 duo").replace('class="zh"', 'class="zh pr-part"')}${dots(0)}${listen.replace("position:static", "position:static;margin:8px auto 0")}<p>Read what it says, then rub that part clean.</p></div>`);

const style = `<style>*{animation:none!important;transition:none!important}body{margin:0;font-family:Andika;overflow:hidden}.stage-wrap{position:relative;width:1180px;height:820px;overflow:hidden}.stage{transform:none!important}
.pr-row{right:24px;top:14px;display:flex;gap:14px}.side-talk{text-align:center}.pr-ask .zh{font-size:44px}.pr-ask .mark{color:#d8432f}.pr-n{right:24px;top:20px;padding:12px 18px}.pr-hand{left:1010px;top:664px;width:136px;height:124px;box-sizing:border-box;padding:6px;background:#fff9e8;border:4px solid var(--ink);border-radius:26px;box-shadow:0 0 0 7px #ffd23f}.pr-shop .till{grid-column:1/-1!important;display:flex;align-items:center;justify-content:center;gap:24px}.pr-shop .till .btn{width:300px}.pr-part{display:flex;justify-content:center;font-size:76px!important}
</style>`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = new URL(`.tmp-${Math.random()}.html`, HERE); writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/400.css"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const png = await p.screenshot(); await p.close(); unlinkSync(file); return png; };
const sheet = async (name, shots) => { const pics = await Promise.all(shots.map(async ([t, html]) => `<div><div style="font:700 30px Andika;color:#fff6dc;margin:0 0 10px 6px">${t}</div><img style="width:100%;border-radius:20px;display:block" src="data:image/png;base64,${(Buffer.isBuffer(html) ? html : await shoot(html, 1180, 820, 1)).toString("base64")}"></div>`));
  const h = Math.ceil(shots.length / 2) * 640 + 40; writeFileSync(new URL(name, HERE), await shoot(`<div style="background:#22303a;padding:30px;height:${h}px;display:grid;grid-template-columns:repeat(${Math.min(2, shots.length)},1fr);gap:24px;align-content:start">${pics.join("")}</div>`, shots.length > 1 ? 1690 : 870, h, 1.2)); };
await sheet("1-room.png", [["1. A new button on the pet's page", page], ["2. The room at the start", start], ["3. Filled up: it sleeps in the moon bed", full], ["4. The other six things", other], ["5. Things to buy for it", shop]]);
await sheet("2-tidy-and-bath.png", [["1. Tidy up: he reads, then drags or taps", ask], ["2. A wrong place: it shows the word to look at", miss], ["3. Three things tidied", clean], ["4. Bath time: he reads, then rubs that part", washing]]);
await b.close();
