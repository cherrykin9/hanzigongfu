// node design/v29/screens.mjs — Story corner: one sample story, and the screens around it
import { createRequire } from "node:module";
import { unlinkSync, writeFileSync } from "node:fs";
import { hero } from "../../src/art/chars.js";
import { petOf } from "../../src/art/pets.js";
import { dojoScene, raysArt } from "../../src/art/scenes.js";
import { livingRoom } from "../../src/art/furniture.js";
import { WORDS } from "../../src/words.js";
import { cover, pagePicture, shelf } from "../../src/art/tales.js";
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
const look = { belt: "#2B2036", outfit: "blue" }, cat = petOf({ id: "cat" }), mirror = "transform:scaleX(-1)";
const title = (z, e, x = 96, y = 10) => `<div class="sign now" style="left:${x}px;top:${y}px">${zh(z)}<b>${e}</b></div>`;

// --- the story. Every character is from the P1 list, lesson 14 or earlier (checked below)
const NAME = "小 xiǎo|猫 māo|的 de|家 jiā";
const STORY = [
  ["今 jīn|天 tiān|下 xià|大 dà|雨 yǔ|， |我 wǒ|和 hé|小 xiǎo|猫 māo|在 zài|家 jiā|。 ", "It is raining hard today. Little Cat and I are at home."],
  ["门 mén|口 kǒu|有 yǒu|一 yì|把 bǎ|伞 sǎn|， |小 xiǎo|猫 māo|坐 zuò|在 zài|伞 sǎn|下 xià|。 ", "There is an umbrella at the door. Little Cat sits under it."],
  ["我 wǒ|问 wèn|： |“ |你 nǐ|在 zài|做 zuò|什 shén|么 me|？ |” |/|小 xiǎo|猫 māo|说 shuō|： |“ |这 zhè|是 shì|我 wǒ|的 de|家 jiā|！ |” ", "I ask, “What are you doing?” Little Cat says, “This is my home!”"],
  ["太 tài|阳 yáng|出 chū|来 lái|了 le|， |小 xiǎo|猫 māo|还 hái|不 bù|出 chū|来 lái|。 |/|我 wǒ|也 yě|坐 zuò|到 dào|伞 sǎn|下 xià|， |我 wǒ|们 men|都 dōu|笑 xiào|了 le|！ ", "The sun comes out, but Little Cat still won't come out. I sit under the umbrella too, and we both laugh!"],
];
const ASK = [["小 xiǎo|猫 māo|坐 zuò|在 zài|什 shén|么 me|下 xià|面 miàn|？ ", ["床 chuáng", "伞 sǎn", "车 chē|子 zi"], 1], ["小 xiǎo|猫 māo|说 shuō|了 le|什 shén|么 me|？ ", ["“ |我 wǒ|要 yào|吃 chī|鱼 yú|！ |” ", "“ |下 xià|雨 yǔ|了 le|！ |” ", "“ |这 zhè|是 shì|我 wǒ|的 de|家 jiā|！ |” "], 2]];
const lesson = (c) => { const w = WORDS.find((x) => x.hanzi === c); if (!w || w.unit.startsWith("P2")) throw new Error(`${c} is not a P1 character`); return +w.unit.match(/\d+/)[0]; };
const used = new Set([NAME, ...STORY.map((p) => p[0]), ...ASK.flatMap(([q, o]) => [q, ...o])].join("").match(/[\u4e00-\u9fff]/g));
console.log(used.size, "different characters, latest lesson", Math.max(...[...used].map(lesson)), [...used].filter((c) => lesson(c) > 12).join(""));

// big text to read: pinyin keeps its place even while it is hidden, so nothing jumps
const text = (t, { pinyin, tapped, size = 44 } = {}) => {
  // a mark stays on the line of the character it belongs to
  const line = (l) => { const units = []; let open = ""; for (const x of l.split("|").filter(Boolean)) { const [c, p] = x.split(" "); if (p) { units.push({ c, p, before: open, after: "" }); open = ""; } else if (c === "“") open = c; else units.at(-1).after += c; }
    return units.map((u) => `<span class="u">${u.before && `<s>${u.before}</s>`}<span class="c ${u.c === tapped ? "tapped" : ""}"><i style="${pinyin ? "" : "visibility:hidden"}">${u.p}</i>${u.c}</span>${u.after && `<s>${u.after}</s>`}</span>`).join(""); };
  return `<div class="tale" style="font-size:${size}px">${t.split("/").map((l) => `<p>${line(l)}</p>`).join("")}</div>`;
};

const out = { picture: "hills", sofa: "red", rug: "red", fish: "tank", plant: "pine" };
const home = stage(livingRoom(out, "day", false), at(shelf(), 58, 128, 190) + at(hero(look), 652, 554, 200) + at(cat.draw("idle"), 840, 634, 112) + back.replace("top:20px", "top:14px") + title("客 kè|厅 tīng", "Living room") +
  `<i class="bang" style="position:absolute;left:228px;top:116px">!</i><div class="talk side-talk" style="left:270px;top:226px">${zh("新 xīn|故 gù|事 shì|！")}<b>A new story!</b></div><button class="btn gold" style="right:24px;top:710px">${zh("家 jiā|具 jù")}<b>Buy furniture</b></button>`);

const BOOKS = [["cat", NAME, "New!", "new"], ["fish", "会 huì|飞 fēi|的 de|鱼 yú", "Read ★", "read"], ["bun", "谁 shéi|吃 chī|了 le|包 bāo|子 zi|？", "Read ★", "read"], ["king", "大 dà|王 wáng|学 xué|写 xiě|字 zì", "Learn 3 more characters", "shut"], ["sea", "去 qù|海 hǎi|边 biān", "Opens in P2", "shut"], ["rainbow", "彩 cǎi|虹 hóng|桥 qiáo", "Opens in P2", "shut"]];
const books = stage(livingRoom(out, "day", false), `<div class="dim" style="left:-900px;top:-900px;width:3000px;height:2600px;background:#17333f8c"></div>` + back.replace("top:20px", "top:14px") + title("故 gù|事 shì|角 jiǎo", "Story corner") +
  `<div class="case sc-books" style="left:90px;top:120px;width:1000px;box-sizing:border-box">${BOOKS.map(([id, z, note, c]) => `<div class="${c}"><div class="cov">${cover(id)}${zh(z)}</div><b>${note}</b></div>`).join("")}</div>`);

const page = (i, opt, extra = "") => stage(dojoScene({ lanterns: false }), back + `<div class="sc-open"><div class="pic">${pagePicture(i, look)}</div><div class="side-page">${text(STORY[i][0], opt)}<div class="tools">${btn("拼 pīn|音 yīn", opt.pinyin ? "Hide pinyin" : "Show pinyin", "small " + (opt.pinyin ? "gold" : "jade"))}<button class="btn small jade" style="position:static">${ear}${zh("读 dú|给 gěi|我 wǒ|听 tīng")}<b>Read to me</b></button></div></div></div><div class="pill" style="left:534px;top:22px"><b>${i + 1} of 4</b></div><button class="btn" style="right:36px;top:706px">${zh(i < 3 ? "下 xià|一 yí|页 yè" : "读 dú|完 wán|了 le")}<b>${i < 3 ? "Next page" : "I've read it"}</b></button>${i ? `<button class="btn jade" style="left:36px;top:706px">${zh("上 shàng|一 yí|页 yè")}<b>Page before</b></button>` : ""}` + extra);
const read = page(1, { tapped: "坐" }, `<div class="talk under" style="left:596px;top:322px;width:150px;text-align:center"><em style="font:700 27px Andika;font-style:normal;display:block">zuò</em><b>to sit</b></div>`);

const ask = stage(dojoScene({ lanterns: false }), back + `<div class="sc-pic">${pagePicture(0, look)}</div><div class="scroll ask" style="left:560px;top:70px;width:500px">${`<b>1 of 2</b>` + text(ASK[0][0], { size: 40 })}<div class="opts sc-opts">${ASK[0][1].map((o, i) => `<button class="opt" aria-keyshortcuts="${i + 1}">${text(o, { size: 38 })}</button>`).join("")}</div><div class="row" style="margin-top:16px;display:flex;gap:14px;justify-content:center">${btn("再 zài|看 kàn|一 yí|下 xià", "Look again", "small jade")}${btn("拼 pīn|音 yīn", "Show pinyin", "small jade")}</div></div>`);

const done = stage(dojoScene({ lanterns: false }), at(raysArt(), -330, -420, 1500, "opacity:.6") + `<div class="sc-cover">${cover("cat")}${zh(NAME)}<i>★</i></div>` + at(hero({ ...look, pose: "jump" }), 20, 420, 250, mirror) + at(cat.draw("happy"), 520, 620, 130) +
  `<div class="scroll result" style="left:650px;top:150px;width:370px">${zh("你 nǐ|会 huì|读 dú|书 shū|了 le|！")}<b>You read a whole book!</b><div class="earned">${coin} +50 bonus Jin</div><p>It is yours to read again any time.</p><div class="row">${btn("再 zài|读 dú", "Read again", "jade")}${btn("书 shū", "My books")}</div></div>`);

// the whole story on one sheet, for the parent to check
const whole = `<div class="sc-check"><h1>${zh(NAME)}<b>Little Cat's Home</b></h1>${STORY.map(([t, en], i) => `<div><div class="pic">${pagePicture(i, look)}</div>${text(t, { pinyin: true, size: 31 })}<b>${en}</b></div>`).join("")}<section>${ASK.map(([q, o, right], i) => `<div>${text(q, { pinyin: true, size: 27 })}${o.map((x, k) => `<span class="ch ${k === right ? "yes" : ""}">${text(x, { pinyin: true, size: 22 })}</span>`).join("")}</div>`).join("")}</section></div>`;

const style = `<style>*{animation:none!important;transition:none!important}body{margin:0;font-family:Andika;overflow:hidden}.stage-wrap{position:relative;width:1180px;height:820px;overflow:hidden}.stage{transform:none!important}

.tale p{margin:0 0 10px;display:flex;flex-wrap:wrap;row-gap:6px}.tale .u{display:inline-flex;align-items:flex-end}.tale s{text-decoration:none;font:700 1em/1.12 "LXGW WenKai";min-width:.45em}.tale .c{display:inline-flex;flex-direction:column;align-items:center;font-family:"LXGW WenKai",sans-serif;font-weight:700;line-height:1.12;min-width:1.12em;border-radius:10px}.tale i{font:700 .4em/1.3 Andika;font-style:normal}.tale .tapped{background:#ffd23f}
.sc-open{left:60px;top:84px;width:1060px;height:596px;box-sizing:border-box;display:flex;border:5px solid var(--ink);border-radius:26px;background:#fffdf4;box-shadow:0 0 0 12px #a8602f,0 0 0 16px var(--ink);overflow:hidden}.sc-open .pic{flex:none;width:530px;border-right:5px solid var(--ink)}.sc-open .pic svg{width:530px;height:586px;display:block}.sc-open .side-page{flex:1;padding:70px 30px 24px 38px;display:flex;flex-direction:column}.sc-open .tools{margin-top:auto;display:flex;gap:14px}
.sc-books{display:grid;grid-template-columns:repeat(3,1fr);gap:18px 30px;padding:26px 40px;justify-items:center}.sc-books>div{text-align:center}.sc-books>div>b{display:block;font-size:17px;margin-top:6px}.cov,.sc-cover{border:4px solid var(--ink);border-left-width:14px;border-radius:8px 16px 16px 8px;background:#fff9e8;overflow:hidden;width:200px}.cov svg,.sc-cover>svg{display:block;width:100%;height:172px;border-bottom:4px solid var(--ink)}.cov .zh{font-size:29px;padding:2px 0 6px}.sc-books .new .cov{box-shadow:0 0 0 7px #ffd23f}.sc-books .read b{color:#2f7d52}.sc-books .shut .cov{filter:grayscale(1);opacity:.5}
.sc-cover{left:256px;top:150px;width:330px;transform:rotate(-4deg);text-align:center}.sc-cover>svg{height:330px}.sc-cover .zh{font-size:46px;padding:8px 0 12px}.sc-cover i{position:absolute;right:14px;top:6px;font:700 60px/1 Andika;color:#ffd23f;-webkit-text-stroke:3px #43262b}
.sc-pic{left:70px;top:150px;width:430px;height:430px;border:5px solid var(--ink);border-radius:22px;overflow:hidden;background:#fff}.sc-pic svg{width:100%;height:100%;display:block}.ask .tale p{justify-content:center;margin:0}.sc-opts .opt{padding:0 0 6px}
.sc-check{width:1500px;padding:30px;background:#fffaeb;display:grid;grid-template-columns:repeat(4,1fr);gap:22px;box-sizing:border-box;height:1010px;align-content:start}.sc-check h1{grid-column:1/-1;margin:0;display:flex;gap:20px;align-items:end;font-size:26px}.sc-check h1 .zh{font-size:44px}.sc-check .pic svg{width:100%;border:4px solid var(--ink);border-radius:18px;display:block;margin-bottom:10px;box-sizing:border-box}.sc-check>div>b{font-size:17px;font-weight:400}.sc-check section{grid-column:1/-1;display:grid;grid-template-columns:2fr 3fr;gap:22px}.sc-check section>div{border:3px solid #eaddbe;border-radius:18px;padding:12px 18px;background:#fff}.ch{display:inline-block;border:3px solid var(--ink);border-radius:14px;padding:2px 14px;margin:0 10px 4px 0;background:#fbeac0}.ch.yes{background:#bfe5c4}.ch p,.sc-check section p{margin-bottom:4px}
.under::before,.under::after{display:none}.side-talk{text-align:center}.side-talk::before,.side-talk::after{display:none}</style>`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = new URL(`.tmp-${Math.random()}.html`, HERE); writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/400.css"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const png = await p.screenshot(); await p.close(); unlinkSync(file); return png; };
const sheet = async (name, shots) => { const pics = await Promise.all(shots.map(async ([t, html]) => `<div><div style="font:700 30px Andika;color:#fff6dc;margin:0 0 10px 6px">${t}</div><img style="width:100%;border-radius:20px;display:block" src="data:image/png;base64,${(Buffer.isBuffer(html) ? html : await shoot(html, 1180, 820, 1)).toString("base64")}"></div>`));
  const h = Math.ceil(shots.length / 2) * 640 + 40; writeFileSync(new URL(name, HERE), await shoot(`<div style="background:#22303a;padding:30px;height:${h}px;display:grid;grid-template-columns:repeat(${Math.min(2, shots.length)},1fr);gap:24px;align-content:start">${pics.join("")}</div>`, shots.length > 1 ? 1690 : 870, h, 1.2)); };
writeFileSync(new URL("1-the-story.png", HERE), await shoot(whole, 1500, 1010, 1.3));
await sheet("2-reading.png", [["1. A bookshelf in his living room", home], ["2. He picks a book", books], ["3. He reads. A tap helps with one character", read], ["4. The same page with pinyin on", page(1, { pinyin: true })], ["5. Two questions about the story", ask], ["6. The book is his", done]]);
await b.close();
