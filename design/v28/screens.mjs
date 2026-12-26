// node design/v28/screens.mjs — naughty words: the tricky words he keeps missing, as creatures to catch
import { createRequire } from "node:module";
import { unlinkSync, writeFileSync, readFileSync } from "node:fs";
import { hero } from "../../src/art/chars.js";
import { petOf } from "../../src/art/pets.js";
import { villageScene, dojoScene, raysArt } from "../../src/art/scenes.js";
import { bush } from "../../src/art/chest.js";
import { imp, impBody, net, jar } from "../../src/art/imps.js";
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
const WORDS5 = [["鸟", "niǎo", 0], ["问", "wèn", 1], ["见", "jiàn", 2], ["午", "wǔ", 3], ["玉", "yù", 4]], body = (i, mood = "good") => impBody(WORDS5[i][0], { mood, hue: i });
const village = villageScene("home"), title = (z, e, x = 96, y = 10) => `<div class="sign now" style="left:${x}px;top:${y}px">${zh(z)}<b>${e}</b></div>`;
const steps = (now) => `<div class="nw-steps">${[["意 yì|思 si", "Meaning"], ["读 dú|音 yīn", "Sound"], ["写 xiě|字 zì", "Trace"]].map(([z, e], i) => `<span class="${i < now ? "done" : i === now ? "now" : ""}">${zh(z)}<b>${e}${i < now ? " ✓" : ""}</b></span>`).join("")}</div>`;

const tiles = "日月水火山石田土木花鸟鱼问见午玉牛羊马米".split("").map((c, i) => { const n = WORDS5.findIndex((w) => w[0] === c); return n >= 0 ? `<div class="nw-tile gone">${zh(c)}<small>got away!</small></div>` : `<div class="nw-tile ${i % 3 ? "" : "gold"}">${zh(c)}<small>${i % 3 ? "●●○" : "●●●"}</small></div>`; }).join("");
const words = `<div class="hz stage-wrap" style="background:#bfe0cf"><div class="stage" style="left:0;top:0">${back}<div style="left:100px;top:16px">${zh("我 wǒ|的 de|生 shēng|字 zì")}<b style="display:block">146 learned · 38 mastered</b></div>` +
  `<div class="case nw-band" style="left:40px;top:112px;width:1100px"><div class="art">${imp("鸟", { hue: 0 })}</div><div class="art">${imp("问", { hue: 1 })}</div><div class="art">${imp("见", { hue: 2 })}</div><div>${zh("快 kuài|抓 zhuā|住 zhù|它 tā|们 men|！")}<b>5 naughty words got away. Catch them!</b></div>${btn("去 qù|抓 zhuā", "Catch them")}</div><div class="nw-tiles" style="left:40px;top:336px;width:1100px">${tiles}</div></div></div>`;

const spot = (i, x, y, w, more = "") => at(imp(WORDS5[i][0], { hue: WORDS5[i][2] }), x, y, w, more);
const hunt = stage(village, spot(0, 370, 160, 170) + spot(1, 930, 170, 160, "transform:rotate(9deg)") + spot(2, 660, 420, 180) + at(bush(), 630, 570, 240) + spot(3, 300, 470, 170) + at(jar([]), 900, 500, 230) + at(hero(look), 40, 440, 250, mirror) + at(cat.draw("happy"), 500, 600, 120) + back + title("捣 dǎo|蛋 dàn|字 zì", "Naughty words") +
  `<div class="talk" style="left:350px;top:30px">${zh("你 nǐ|抓 zhuā|不 bu|到 dào|我 wǒ|！")}<b>You can't catch me!</b></div><div class="pill" style="right:20px;top:22px"><b>1 of 5 caught</b></div><div class="pill" style="left:300px;top:755px"><b>Tap one to catch it</b></div>`.replace("1 of 5", "0 of 5"));

const ask = stage(village, at(net(impBody("鸟", { mood: "caught", hue: 0 })), 846, 330, 330) + at(hero({ ...look, pose: "attack" }), 0, 318, 310, mirror) + back + title("捣 dǎo|蛋 dàn|字 zì", "Naughty words") +
  `<div class="scroll ask" style="left:318px;top:70px;width:410px">${steps(1)}${zh("怎 zěn|么 me|读 dú|？")}<b>How do you read it?</b>${tian("鸟", 190)}<div class="opts" style="margin-top:18px">${["niǎo", "mǎ", "yú"].map((t, i) => `<button aria-keyshortcuts="${i + 1}" class="opt">${t}</button>`).join("")}</div></div><div class="talk" style="left:900px;top:226px">${zh("糟 zāo|了 le|！")}<b>Oh no!</b></div>`);

const strokes = JSON.parse(readFileSync(new URL("../../public/strokes/p2.json", import.meta.url)))["鸟"];
const paper = `<div class="nw-paper"><svg viewBox="0 0 1024 1024"><path d="M512 0V1024M0 512H1024M0 0L1024 1024M1024 0L0 1024" stroke="#e08a78" stroke-width="5" stroke-dasharray="24 20"/><g transform="translate(0 900) scale(1 -1)">${strokes.strokes.map((d, i) => `<path d="${d}" fill="${i < 2 ? "#43262B" : "#E9E2D2"}"/>`).join("")}<polyline points="${strokes.medians[2].join(" ")}" fill="none" stroke="#D8432F" stroke-width="26" stroke-dasharray="4 50" stroke-linecap="round"/><circle cx="${strokes.medians[2][0][0]}" cy="${strokes.medians[2][0][1]}" r="36" fill="#D8432F"/></g></svg></div>`;
const trace = stage(village, at(jar([]), 884, 390, 260) + at(imp("鸟", { mood: "caught", hue: 0 }), 940, 240, 140, "transform:rotate(8deg)") + at(hero(look), 20, 390, 280, mirror) + back + title("捣 dǎo|蛋 dàn|字 zì", "Naughty words") +
  `<div class="scroll ask" style="left:318px;top:70px;width:440px">${steps(2)}${zh("写 xiě|好 hǎo|就 jiù|抓 zhuā|住 zhù|了 le|！")}<b>Trace it to put it in the jar</b>${paper}</div>`);

const done = stage(dojoScene({ lanterns: false }), at(raysArt(), -330, -420, 1500, "opacity:.6") + at(jar([0, 1, 2, 3].map((i) => body(i, "calm"))), 220, 150, 420) + at(hero({ ...look, pose: "jump" }), 20, 420, 250, mirror) +
  `<div class="scroll result" style="left:680px;top:130px;width:390px">${zh("抓 zhuā|住 zhù|了 le|！")}<b>You caught 4 naughty words!</b><div class="earned">${coin} +40 Jin</div><p>午 slipped away once, so you caught it on the second try.</p><p><b>玉 is still out there.</b></p><div class="row">${btn("再 zài|抓 zhuā", "Catch 玉")}${btn("回 huí|地 dì|图 tú", "Back to map", "jade")}</div></div>`);

const shelf = (list) => `<div class="nw-shelf">${list.map(([i, note, mood]) => `<div><div class="art">${imp(WORDS5[i][0], { mood, hue: i })}</div><b>${note}</b></div>`).join("")}</div>`;
const later = stage(dojoScene({ lanterns: false }), back.replace("top:20px", "top:60px") + title("我 wǒ|的 de|瓶 píng|子 zi", "My jar", 96, 54) + at(jar([2, 3].map((i) => body(i, "calm"))), 40, 220, 380) +
  `<div class="case nw-later" style="left:460px;top:60px;width:680px"><b>Wants to come out today</b><div class="nw-out"><div class="art">${imp("鸟", { mood: "calm", hue: 0 })}</div><div>${zh("你 nǐ|还 hái|记 jì|得 de|我 wǒ|吗 ma|？")}<p>Do you still remember me?</p></div>${btn("记 jì|得 de|！", "Yes, I do!")}</div><b>Still in the jar</b>${shelf([[2, "Tomorrow", "calm"], [3, "In 3 days", "calm"]])}<b>They behave now</b>${shelf([[1, "Remembered ★", "good"], [4, "Remembered ★", "good"]])}</div>`);

const style = `<style>*{animation:none!important;transition:none!important}body{margin:0;font-family:Andika;overflow:hidden}.stage-wrap{position:relative;width:1180px;height:820px;overflow:hidden}.stage{transform:none!important}
.nw-steps{display:flex;gap:6px;justify-content:center;margin-bottom:12px}.nw-steps>span{flex:1;padding:4px 6px 6px;border-radius:14px;background:#efe3c4;color:#7a666a}.nw-steps .zh{font-size:22px}.nw-steps b{display:block;font-size:14px}.nw-steps .now{background:#ffd23f;color:inherit}.nw-steps .done{background:#bfe5c4;color:inherit}
.nw-band{display:flex;align-items:center;gap:14px}.nw-band .art svg{width:122px;height:150px;display:block}.nw-band>div:not(.art){flex:1;text-align:center}.nw-band .zh{font-size:42px}.nw-band .btn .zh{font-size:28px}.nw-band b{font-size:20px}
.nw-tiles{display:grid;grid-template-columns:repeat(10,1fr);gap:12px}.nw-tile{background:#fff9e8;border:3.5px solid var(--ink);border-radius:18px;text-align:center;padding:8px 0}.nw-tile .zh{font-size:50px;display:block}.nw-tile small{font-size:15px;color:#3a9464;font-weight:700}.nw-tile.gold{background:#ffe08a}.nw-tile.gone{background:none;border-style:dashed;opacity:.65}.nw-tile.gone small{color:#b8322e}
.nw-paper{width:340px;height:340px;margin:12px auto 0;border:4px solid var(--red);background:#fff}.nw-paper svg{width:100%;height:100%}
.nw-later>b{display:block;font-size:20px}.nw-out{display:flex;align-items:center;gap:16px;background:#fff;border:3.5px solid var(--ink);border-radius:20px;margin:8px 0 14px;padding:6px 18px}.nw-out .art svg{width:112px;height:136px;display:block}.nw-out>div:not(.art){flex:1}.nw-out .zh{font-size:34px}.nw-out .btn .zh{font-size:26px}.nw-out p{margin:2px 0;font-size:17px}
.nw-shelf{display:flex;gap:18px;margin:6px 0 12px;border-bottom:8px solid #a8602f;padding-bottom:4px}.nw-shelf>div{width:130px;text-align:center}.nw-shelf .art svg{width:110px;height:132px}.nw-shelf b{font-size:15px}</style>`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = new URL(`.tmp-${Math.random()}.html`, HERE); writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/400.css"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const png = await p.screenshot(); await p.close(); unlinkSync(file); return png; };
const sheet = async (name, shots) => { const pics = await Promise.all(shots.map(async ([t, html]) => `<div><div style="font:700 30px Andika;color:#fff6dc;margin:0 0 10px 6px">${t}</div><img style="width:100%;border-radius:20px;display:block" src="data:image/png;base64,${(Buffer.isBuffer(html) ? html : await shoot(html, 1180, 820, 1)).toString("base64")}"></div>`));
  const h = Math.ceil(shots.length / 2) * 640 + 40; writeFileSync(new URL(name, HERE), await shoot(`<div style="background:#22303a;padding:30px;height:${h}px;display:grid;grid-template-columns:repeat(${Math.min(2, shots.length)},1fr);gap:24px;align-content:start">${pics.join("")}</div>`, shots.length > 1 ? 1690 : 870, h, 1.2)); };
await sheet("1-catch.png", [["1. My words tells him some got away", words], ["2. They dance about. He picks one", hunt], ["3. Meaning first, then sound: it is in the net", ask], ["4. He traces it to shut it in the jar", trace]]);
await sheet("2-jar.png", [["5. What he caught", done], ["6. Days later: does he still know it?", later]]);
await b.close();
