// node design/v11/screens.mjs — the first story scenes, as he would see them
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { STORY } from "../../src/game/story.js";
import { storyPicture } from "../../src/art/story.js";
import { dojoScene } from "../../src/art/scenes.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t) => `<span class="zh">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const look = { belt: "#FFD23F", outfit: "blue" };
const ear = `<svg width="30" height="28" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2" fill="currentColor" d="M3 10H9L16 4V24L9 18H3Z"/><path stroke-width="2.8" d="M20 9Q23 14 20 19M24 5Q30 14 24 23"/></svg>`;
const NAMES = { "奶": "Grandma", "师": "Master", "熊": "Panda", "爷": "Grandpa", "白": "Crane", "我": "Me" };
const stage = (body) => `<div class="hz stage-wrap"><div class="stage" style="left:0;top:0">${body}</div></div>`;
const panel = (s, i) => { const [who, line, en] = s.lines[i]; return stage(`<div class="scene art">${storyPicture(s.at, i, look)}</div>
  <div class="tell">${who ? `<div class="who-says">${zh(who)}<b>${NAMES[who[0]]}</b></div>` : ""}<button class="btn small jade">${ear}</button><div class="line">${zh(line)}<b>${en}</b></div><button class="btn next">${i === s.lines.length - 1 ? zh("好 hǎo|！") : zh("下 xià|一 yí|个 gè")}<b>${i === s.lines.length - 1 ? "Let's go!" : "Next"}</b></button></div>
  <div class="dots" style="left:0;right:0;top:26px;justify-content:center">${s.lines.map((_, k) => `<span class="dot ${k < i ? "on" : k === i ? "cur" : ""}"></span>`).join("")}</div><button class="tab" style="position:absolute;left:auto;right:22px;top:20px"><b>Skip</b></button>`); };
const style = `<style>*{box-sizing:border-box}body{margin:0}.stage-wrap{position:relative!important;width:1180px;height:820px;overflow:hidden}.stage{transform:none!important}
.tell{left:70px;right:70px;bottom:26px;min-height:150px;background:#fff9e8;border:4px solid var(--ink);border-radius:26px;box-shadow:0 7px 0 #43262b55;display:flex;align-items:center;gap:22px;padding:20px 26px}
.tell>*{position:static!important}.tell .line{flex:1;text-align:center}.tell .line .zh{font-size:46px}.tell .line b{font-size:22px;margin-top:4px}.tell .btn{flex:none}.tell .btn.small{padding:16px 18px}
.tell .who-says{position:absolute!important;left:30px;top:-46px;background:#fff9e8;border:4px solid var(--ink);border-radius:16px;padding:2px 16px 5px;text-align:center}.who-says .zh{font-size:22px}.who-says b{font-size:14px}</style>`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = new URL(`.tmp-${Math.random()}.html`, HERE); writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const png = await p.screenshot(); await p.close(); (await import("node:fs")).unlinkSync(file); return png; };
await Promise.all(STORY.map(async (s) => {
  const shots = []; for (let i = 0; i < s.lines.length; i++) shots.push((await shoot(panel(s, i), 1180, 820, 1)).toString("base64"));
  const rows = Math.ceil(shots.length / 2), odd = shots.length % 2;
  const note = { home: "The first time he plays", bamboo: "Bamboo Forest opens", sea: "Flower Sea opens", cloud: "Cloud Mountain opens", win: "His first win against the boss" }[s.at];
  const title = `<div class="hz" style="background:none;position:static;color:#fff6dc;padding:0;text-align:left"><h1 style="font-size:52px;margin:0">${zh(s.zh).replace('class="zh"', 'class="zh" style="font-size:60px"')}</h1><b style="font-size:32px">${s.en}</b><b style="font-size:22px;opacity:.8">${note}</b></div>`;
  const cells = shots.map((x) => `<img style="width:100%;border-radius:20px;display:block" src="data:image/png;base64,${x}">`);
  writeFileSync(new URL(`${s.at}.png`, HERE), await shoot(`<div style="background:#22303a;padding:30px;display:grid;grid-template-columns:1fr 1fr;gap:26px;align-items:center">${odd ? title : `<div style="grid-column:1/3">${title}</div>`}${cells.join("")}</div>`, 1700, odd ? 60 + rows * 0 + 2 * 560 + 26 + 4 : 60 + 2 * 560 + 26 + 200, 1));
}));
await b.close();
