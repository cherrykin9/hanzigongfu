// node design/v24/screens.mjs <picture of the map with the new button> — spelling practice (听写): a parent sets the words, he hears them and writes them
import { createRequire } from "node:module";
import { readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { teacher, hero } from "../../src/art/chars.js";
import { petOf } from "../../src/art/pets.js";
import { dojoScene } from "../../src/art/scenes.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const INKS = Object.assign({}, ...["p1", "p2"].map((l) => JSON.parse(readFileSync(new URL(`../../public/strokes/${l}.json`, HERE)))));
const zh = (t) => `<span class="zh">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
// a character as he wrote it: its first `n` strokes, and `red` = the stroke being shown
const ink = (c, n = 99, red = -1) => `<svg viewBox="0 0 1024 1024"><g transform="translate(0 900) scale(1 -1)">${INKS[c].strokes.map((d, i) => (i < n ? `<path d="${d}" fill="#43262B"/>` : i === red ? `<path d="${d}" fill="#E8453C" opacity=".75"/>` : "")).join("")}</g></svg>`;
const grid = `<svg class="lines" viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg>`;
const box = (c, cls = "") => `<span class="box ${cls}">${grid}${c ? ink(c) : ""}</span>`;
const stage = (body) => `<div class="hz stage-wrap"><div class="stage" style="left:0;top:0"><div class="scene art">${dojoScene({ lanterns: false })}</div>${body}</div></div>`;
const at = (svg, x, y, w) => `<div class="art" style="left:${x}px;top:${y}px;width:${w}px">${svg}</div>`;
const back = `<button class="round" style="left:20px;top:60px"><svg width="26" height="26" viewBox="0 0 26 26"><path stroke="#43262B" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round" d="M16 4L7 13L16 22"/></svg></button>`;
const sign = `<div class="sign now" style="left:104px;top:54px">${zh("听 tīng|写 xiě")}<b>Spelling</b></div>`;
const btn = (style, z, e, c = "") => `<button class="btn ${c}" style="${style}">${zh(z)}<b>${e}</b></button>`;
const talk = (z, e) => `<div class="talk" style="left:26px;top:236px">${zh(z)}<b>${e}</b></div>`;
const master = at(teacher(), 24, 380, 235), pet = petOf({ id: "cat" }), look = { belt: "#FFD23F", outfit: "blue" };
const ear = `<svg width="44" height="44" viewBox="0 0 44 44"><path d="M6 16H14L25 7V37L14 28H6Z" fill="#FFF6DC"/><path d="M31 15Q36 22 31 29M36 10Q44 22 36 34" stroke="#FFF6DC" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;

const WORDS = [["朋友", "péng you", "friend"], ["汽车", "qì chē", "car"], ["杯子", "bēi zi", "cup"], ["耳朵", "ěr duo", "ear"], ["非常", "fēi cháng", "very"], ["主人", "zhǔ rén", "owner"], ["送", "sòng", "to give"], ["把", "bǎ", "to hold"]];
const ruby = ([h, p]) => zh([...h].map((c, i) => `${c} ${p.split(" ")[i]}`).join("|"));

const parent = `<div class="pd-page"><main class="pd"><header><button>‹ Back</button><h1>Parent dashboard</h1></header>
<section><h2>Spelling test</h2><p>Type the words from his school list, with a space between them. He practises them until the test.</p>
<div class="type"><span class="zh">朋友 汽车 杯子 耳朵 非常 主人 送 把</span></div>
<div class="line"><b>Test day</b><button class="pick" aria-pressed="true">Fri 15 Jan</button><button>Change</button><b style="margin-left:22px">Or take a whole lesson</b><button>P2 Lesson 3 ▾</button></div>
<div class="chips">${WORDS.map(([h, p, e]) => `<div><span class="zh">${h}</span><strong>${p}</strong><span>${e}</span></div>`).join("")}</div>
<div class="note2"><b>All 13 characters are on the school's writing list.</b> A character that isn't would be marked here, so you can check it.</div>
<div class="line end"><button>Clear</button><button class="pick" aria-pressed="true">Save the list</button></div></section>
<section><h2>How he is doing</h2><p>Practised on 2 days. Ready: 5 of 8 words. Still shaky: 耳朵, 非常, 把.</p></section></main></div>`;

const state = [2, 2, 2, 1, 0, 2, 2, 0];
const list = stage(back + sign + master + talk("星 xīng|期 qī|五 wǔ|听 tīng|写 xiě", "The test is on Friday!") + `<div class="case list" style="left:300px;top:150px;width:840px"><div class="ws">${WORDS.map((w, i) => `<div class="${["", "half", "good"][state[i]]}">${ruby(w)}<b>${w[2]}</b><small>${["Not yet", "Nearly", "✓ Ready"][state[i]]}</small></div>`).join("")}</div></div>` + btn("left:600px;top:664px;width:240px", "开 kāi|始 shǐ", "Start", "big"));
const writing = (title, slots, sheet, right, say) => stage(back + master + say + `<div class="scroll writing" style="left:300px;top:66px;width:540px;box-sizing:border-box"><div class="hear"><button class="btn jade ear">${ear}</button><div class="slots2">${slots}</div></div><div class="sheet small">${grid}${sheet}</div><p class="count">${title}</p></div>` + right);
const hear = writing("Word 4 of 8", box("耳", "done") + box("", "now"), ink("朵", 3), `<div class="wcard" style="left:900px;top:150px;width:250px"><b style="font-size:30px">ear</b><small>The word is read twice, then in a sentence.</small></div>` + btn("left:922px;top:420px;width:206px", "拼 pīn|音 yīn", "Show pinyin", "gold") + btn("left:922px;top:540px;width:206px", "我 wǒ|忘 wàng|了 le", "I forgot", "jade"), talk("听 tīng|一 yì|听 tīng|！", "Listen, then write it."));
const forgot = writing("It comes back at the end", box("耳", "done") + box("", "now"), `<div class="ghost">${ink("朵")}</div>` + ink("朵", 2, 2), `<div class="wcard" style="left:900px;top:150px;width:250px"><em>duo</em><b style="font-size:26px">ear</b><small>耳朵</small></div>`, talk("没 méi|关 guān|系 xi|！", "Trace it now, try it later."));
const done = stage(sign + at(hero({ ...look, pose: "jump" }), 30, 330, 250) + at(pet.draw("happy"), 210, 530, 130) + `<div class="scroll" style="left:390px;top:70px;width:700px;box-sizing:border-box">${`<div class="zh" style="font-size:52px">${zh("写 xiě|得 de|真 zhēn|好 hǎo|！")}</div>`}<b style="font-size:26px;display:block">7 of 8 from memory!</b><div class="mine2">${WORDS.map(([h], i) => `<div class="${i === 3 ? "again" : ""}"><div>${[...h].map((c) => box(c)).join("")}</div><small>${i === 3 ? "Got it the second time" : "✓"}</small></div>`).join("")}</div><p style="font-size:20px">His own writing, to show you. +130 Jin</p><div style="display:flex;justify-content:center"><button class="btn" style="position:static">${zh("回 huí|地 dì|图 tú")}<b>Back to map</b></button></div></div>`);

const style = `<style>*{animation:none!important;transition:none!important}body{margin:0;font-family:Andika;overflow:hidden}.stage-wrap{position:relative;width:1180px;height:820px;overflow:hidden}.stage{transform:none!important}
.pd-page{height:820px;overflow:hidden}.type{border:2px solid #2e7f5e;border-radius:12px;background:#fff;padding:12px 16px;font-size:28px;margin:14px 0}.line{display:flex;align-items:center;gap:10px}.line.end{justify-content:flex-end;margin-top:14px}.chips{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0}.chips div{background:#f7f1e2;border-radius:12px;padding:6px 14px;display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center}.chips .zh{font-size:30px;grid-row:span 2}.chips span:last-child{font-size:14px;color:#6b4f52}.note2{background:#e4f3e6;border-radius:12px;padding:10px 14px;font-size:15px}
.list{padding:26px}.ws{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}.ws>div{background:#fff;border:3.5px solid var(--ink);border-radius:18px;text-align:center;padding:12px 6px 10px}.ws>.good{background:#bfe5c4}.ws>.half{background:#ffe9a8}.ws .zh{font-size:46px}.ws b,.ws small{display:block;font-size:17px}.ws small{margin-top:6px;font-weight:700}
.lines{stroke:#e08a78;stroke-width:.8;stroke-dasharray:3 3;fill:none}.box{position:relative;display:inline-block;width:92px;height:92px;border:4px solid var(--red);background:#fff;box-sizing:border-box}.box svg{position:absolute;inset:0;width:100%;height:100%}.box.now{outline:6px solid #ffd23f}.box.done{border-color:#4e9a6a}
.hear{display:flex;justify-content:center;align-items:center;gap:28px;height:104px}.slots2{display:flex;gap:10px}.wcard{box-sizing:border-box}.ear{position:static!important;padding:0!important;width:104px;height:88px;display:grid;place-items:center}.sheet.small{width:420px;height:420px}.sheet .ghost svg{opacity:.13}
.mine2{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 8px;margin:18px 0 10px}.mine2 .box{width:62px;height:62px;border-width:3px;margin:0 1px}.mine2 small{font-size:15px;font-weight:700;color:#226a45}.mine2 .again small{color:#9a5a10;font-size:13px}.mine2 .again .box{border-color:#e0a030}</style>`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = new URL(`.tmp-${Math.random()}.html`, HERE); writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/400.css"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const png = await p.screenshot(); await p.close(); unlinkSync(file); return png; };
const sheet = async (name, shots) => { const pics = await Promise.all(shots.map(async ([t, html]) => `<div><div style="font:700 30px Andika;color:#fff6dc;margin:0 0 10px 6px">${t}</div><img style="width:100%;border-radius:20px;display:block" src="data:image/png;base64,${(Buffer.isBuffer(html) ? html : await shoot(html, 1180, 820, 1)).toString("base64")}"></div>`));
  const h = Math.ceil(shots.length / 2) * 640 + 40; writeFileSync(new URL(name, HERE), await shoot(`<div style="background:#22303a;padding:30px;height:${h}px;display:grid;grid-template-columns:1fr 1fr;gap:24px;align-content:start">${pics.join("")}</div>`, 1690, h, 1.2)); };
await Promise.all([
  sheet("1-setting-it-up.png", [["You type this week's words", parent], ["A new button appears on his map", readFileSync(process.argv[2])]]),
  sheet("2-practising.png", [["His words this week", list], ["He hears the word and writes it", hear], ["Forgot? He traces it, and it comes back later", forgot], ["The end: his own writing", done]]),
]);
await b.close();
