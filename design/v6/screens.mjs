// node design/v6/screens.mjs — two-week boss mockups (sample numbers). The map is the real one with the new parts added.
import { createRequire } from "node:module";
import { createServer } from "vite";
import { teacher, necromancer, jiangshi, niuTou, hairGhost } from "../../src/art/chars.js";
import { dojoScene, raysArt, cloudArt } from "../../src/art/scenes.js";
import { path, INK } from "../../src/art/kit.js";
import { WORDS } from "../../src/words.js";
import { cityScene, lantern, medal, mistCloud, kid, ITEM } from "./art.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url);
const zh = (t, c = "") => `<span class="zh ${c}">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const at = (x, y, w, s, c = "", more = "") => `<div class="${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${more}">${s}</div>`;
const svg = (w, h, vb, s) => `<svg width="${w}" height="${h}" viewBox="${vb}" style="display:block">${s}</svg>`;
const coin = svg(34, 34, "0 0 34 34", `<circle cx="17" cy="17" r="14.5" fill="#E8BE4A" stroke="${INK}" stroke-width="2.4"/><rect x="12" y="12" width="10" height="10" rx="1.5" fill="#FFF6DC" stroke="${INK}" stroke-width="2.2"/>`);
const heart = (on = true, s = 34) => svg(s, s * 0.9, "0 0 38 34", path("M19 31C4 21 3 13 5 8C8 1 16 2 19 9C22 2 30 1 33 8C35 13 34 21 19 31Z", on ? "#D8432F" : "#D9CDB8", INK, 2.8));
const back = `<button class="round">${svg(26, 26, "0 0 26 26", path("M16 4L7 13L16 22", "none", INK, 4.5))}</button>`;
const speaker = svg(74, 70, "0 0 30 28", `<g fill="none" stroke="#FFF6DC" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2" fill="#FFF6DC" d="M3 10H9L16 4V24L9 18H3Z"/><path stroke-width="2.8" d="M20 9Q23 14 20 19M24 5Q30 14 24 23"/></g>`);
const stage = (scene, body) => `<div class="hz stage-wrap"><div class="stage real"><div class="scene art">${scene}</div>${body}</div></div>`;
const btn = (z, e, c = "") => `<button class="btn ${c}">${zh(z)}<b>${e}</b></button>`;
const look = { belt: "#F28A2E", outfit: "blue", weapon: "sword", armour: "leather" };

// --- the boss is here
const hearts = (n) => Array(n).fill(heart()).join("");
const arrive = stage(cityScene(), `
  ${at(20, 60, 0, back)}${at(690, 150, 470, necromancer(), "art glow")}
  ${at(30, 300, 330, kid(look), "art mirrored")}
  ${at(385, 128, 400, `${zh("妖 yāo|王 wáng|来 lái|了 le|！")}<b>The boss is here!</b><p>He leaves on Sunday night</p>
    <div class="sums"><span>Your hearts</span><i>${hearts(5)}</i><span>Leather armour</span><i>${hearts(1)}</i><span class="lit">${lantern(true)}8 lanterns lit</span><i>${hearts(1)}</i></div>
    ${btn("开 kāi|始 shǐ", "Start the fight", "big")}`, "scroll arrive")}`);

// --- the fight
const life = (hp, max) => `<div class="pill hearts">${Array.from({ length: max }, (_, i) => heart(i < hp, 32)).join("")}</div>`;
const rounds = (n) => `<div class="pill rounds">${[["雾 wù", "Mist"], ["影 yǐng|子 zi", "Shadows"], ["妖 yāo|王 wáng", "Boss"]].map(([z, e], i) => `<span class="${i < n ? "done" : i === n ? "now" : ""}">${zh(z)}<b>${e}${i < n ? " ✓" : ""}</b></span>`).join("")}</div>`;
const grid = (h, s) => `<div class="tian" style="width:${s}px;height:${s}px;font-size:${s * 0.82}px"><svg viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg><span>${h}</span></div>`;
const ask = (z, e, h, opts, hear = "") => `${zh(z)}<b>${e}</b>${grid(h, 204)}<div class="hear">${hear}</div><div class="opts">${opts.map((o) => `<button class="opt">${o}</button>`).join("")}</div>`;
const fight = ({ round, hp, left, foe, q, over = "" }) => stage(cityScene(), `
  ${foe}${at(0, 318, 310, kid(look), "art mirrored")}${over}
  ${at(24, 22, 0, rounds(round))}${at(24, 206, 0, life(hp, 7))}
  ${at(906, 22, 0, `<div class="pill foe-life">${heart()}<span class="bar"><i style="width:${(left / 16) * 100}%"></i></span><b>${left}</b></div>`)}
  ${at(350, 104, 480, q, "scroll ask")}`);
const listen = `<b class="small-zh">${zh("听 tīng|一 yì|听 tīng")}</b><b>Which one did you hear?</b><button class="btn jade ear">${speaker}<b>Hear it again</b></button><div class="tiles3">${["火", "水", "鱼"].map((h) => `<button class="tile3">${grid(h, 118)}</button>`).join("")}</div>`;
const mist = `<svg viewBox="0 0 380 460" overflow="visible">${mistCloud(110, 400, 1.3)}${mistCloud(290, 330, 1.25)}${mistCloud(140, 250, 1.35)}${mistCloud(270, 170, 1.05)}</svg>`;
const fights = {
  "fight-1-mist": fight({ round: 0, hp: 7, left: 16, foe: at(868, 230, 300, necromancer(), "art ghost"), over: at(822, 258, 350, mist, "art"), q: ask("这 zhè|是 shì|什 shén|么 me|？", "What does it mean?", "鱼", ["rain", "fish", "door"]) }),
  "fight-2-shadows": fight({ round: 1, hp: 6, left: 10, foe: at(960, 250, 190, niuTou(), "art shade") + at(842, 330, 200, hairGhost(), "art shade") + at(930, 388, 230, jiangshi(), "art shade front"), q: ask("怎 zěn|么 me|读 dú|？", "How do you read it?", "河", ["hé", "gē", "kě"]) }),
  "fight-3-boss": fight({ round: 2, hp: 4, left: 4, foe: at(840, 268, 330, necromancer(), "art glow"), q: listen }),
};

// --- out of hearts, and winning
const rest = stage(dojoScene({ lanterns: false }), `
  ${at(40, 268, 300, teacher(), "art")}${at(62, 146, 0, zh("休 xiū|息 xi|一 yí|下 xià|！") + "<b>Rest a little!</b>", "talk")}${at(905, 460, 220, kid({ ...look, weapon: "none" }), "art")}
  ${at(400, 150, 450, `${zh("再 zài|来 lái|！")}<b>You wore him down!</b><div class="worn"><span class="art">${necromancer()}</span><div><span class="bar big"><i style="width:31%"></i></span><b>Only 5 left to beat</b><p>He keeps this damage. You start again with all 7 hearts.</p></div></div>
    <div class="row">${btn("再 zài|打 dǎ", "Fight again")}${btn("回 huí|家 jiā", "Back to map", "jade")}</div><p class="till2">He stays until Sunday night.</p>`, "scroll result")}`);
const win = stage(dojoScene({ lanterns: false }), `
  ${at(-650, -610, 1900, raysArt(), "art")}${at(120, 520, 400, cloudArt(), "art")}${at(150, 200, 330, kid({ ...look, cape: "dragon", pose: "jump" }), "art")}
  ${at(228, 40, 160, medal(), "art")}
  ${at(545, 96, 520, `${zh("你 nǐ|赢 yíng|了 le|！")}<b>You beat the boss! Medal number 3.</b><div class="earned">${coin} +420 Chi</div><p>320 for 16 right answers, 100 for winning</p>
    <div class="gift"><span class="art">${ITEM.dragon}</span><div>${zh("龙 lóng|披 pī|风 fēng")}<b>Dragon cape</b><p>For 3 medals. Chi can't buy this one!</p></div></div>
    <div class="row">${btn("穿 chuān|上 shàng", "Wear it")}${btn("回 huí|家 jiā", "Back to map", "jade")}</div>`, "scroll result")}`);

// --- medal shelf
const dates = ["8 Jan", "22 Jan", "5 Feb", "19 Feb"];
const special = [["dragon", "龙 lóng|披 pī|风 fēng", "Dragon cape", 3], ["phoenix", "凤 fèng|凰 huáng|头 tóu|带 dài", "Phoenix band", 6], ["jade", "玉 yù|剑 jiàn", "Jade sword", 9]];
const shelf = stage(dojoScene({ lanterns: false }), `
  ${at(20, 60, 0, back)}${at(104, 54, 0, `<span class="sign now">${zh("奖 jiǎng|牌 pái")}<b>Medals</b></span>`)}
  ${at(20, 575, 340, cloudArt(), "art")}${at(48, 296, 285, kid({ ...look, cape: "dragon" }), "art mirrored")}
  ${at(390, 54, 760, `<div class="wall">${Array.from({ length: 9 }, (_, i) => `<span class="${i < 4 ? "" : "none"}">${medal(i < 4)}<b>${dates[i] || ""}</b></span>`).join("")}</div>
    <h3>${zh("宝 bǎo|物 wù")}<b>Treasures you can only win from the boss</b></h3>
    <div class="gifts">${special.map(([id, z, e, n]) => `<div class="item ${n <= 4 ? "wear" : "locked"}"><span class="art">${ITEM[id]}</span>${zh(z)}<b>${e}</b><span class="tag">${n <= 4 ? "✓ Wearing" : `${n - 4} more medals`}</span></div>`).join("")}</div>`, "case")}`);

// --- parent dashboard card
const pd = `<main class="pd"><section><h2>Boss fight</h2><p>He comes every second Friday and stays until Sunday night.</p>
  <dl><div><dt>Next visit</dt><dd>Fri 5 to Sun 7 March</dd></div><div><dt>Lanterns lit (days in class)</dt><dd>8 of 10</dd></div><div><dt>Medals won</dt><dd>4</dd></div><div><dt>Last fight, 19 to 21 February</dt><dd>Won on the 2nd try</dd></div></dl></section></main>`;

const css = `.stage.real { transform:translate(-50%,-50%) } .stage p { font-size:17px; margin:6px 0 }
.glow svg { filter:drop-shadow(0 0 22px #7CF0C488) } .ghost { opacity:.5 } .shade svg { filter:grayscale(1) brightness(.5) sepia(1) hue-rotate(215deg) saturate(2.6) drop-shadow(0 0 7px #B79BE0) }
.arrive { padding:40px 28px 46px } .arrive > .zh { font-size:50px } .arrive > b { font-size:25px } .sums { display:grid; grid-template-columns:auto 1fr; gap:10px 16px; align-items:center; text-align:left; font-size:18px; border-top:3px dashed #D9B97A; margin:14px 0 20px; padding-top:16px } .sums i { display:flex; gap:4px } .sums .lit { display:flex; align-items:center; gap:6px } .sums .lit svg { width:30px; height:39px }
.hearts { gap:5px !important; width:158px; flex-wrap:wrap; padding:12px 14px !important } .rounds { gap:6px !important; padding:8px 12px !important } .rounds span { text-align:center; padding:3px 8px 6px; border-radius:12px; opacity:.6 } .rounds .zh { font-size:24px } .rounds b { font-size:14px } .rounds .now { background:#FFD23F; opacity:1 } .rounds .done { background:#BFE5C4; opacity:1 }
.foe-life .bar { width:120px; height:18px; margin:0 } .foe-life > b { font-size:24px }
.ask { padding-top:30px !important } .opt::before { display:none } .small-zh .zh { font-size:36px } .ear { margin:20px auto 26px; display:grid; justify-items:center; padding:20px 44px 14px !important } .ear b { margin-top:8px } .tiles3 { display:flex; justify-content:center; gap:18px } .tile3 { background:#FBE9C0; border:3.5px solid var(--ink); border-radius:20px; padding:6px 10px; box-shadow:0 5px 0 #C9A25E }
.worn, .gift { display:flex; align-items:center; gap:18px; text-align:left; border-top:3px dashed #D9B97A; border-bottom:3px dashed #D9B97A; margin:16px 0; padding:12px 0 } .worn .art { width:112px; flex:none } .worn b { font-size:21px; margin-top:8px } .bar.big { width:250px; height:20px } .till2 { margin-top:18px !important }
.gift .art { width:150px; flex:none } .gift .zh { font-size:34px } .gift b { font-size:21px }
.case { background:#FFF9E8; border:4px solid var(--ink); border-radius:26px; box-sizing:border-box; padding:20px 26px 24px; box-shadow:0 7px 0 #43262b55, inset 0 0 0 4px #FFF9E8, inset 0 0 0 6px var(--gold) } .wall { display:grid; grid-template-columns:repeat(9,1fr); gap:6px; background:#B57B48; border:4px solid var(--ink); border-radius:16px; padding:14px 12px 10px; text-align:center } .wall svg { width:100%; display:block } .wall b { font-size:14px; height:18px; color:#FFF6DC; margin-top:4px } .wall .none { opacity:.6 }
.case h3 { margin:16px 0 14px; display:flex; align-items:center; gap:16px } .case h3 b { font-size:19px } .gifts { display:grid; grid-template-columns:repeat(3,1fr); gap:18px } .gifts .art { display:grid; place-items:center; height:176px } .gifts .art svg { height:168px; width:auto } .gifts .zh { font-size:28px } .gifts b { font-size:18px } .item.locked .art { opacity:.6 }
.pd dl { margin:14px 0 0 } .pd dl div { display:flex; justify-content:space-between; gap:16px; padding:11px 0; border-top:1.5px solid #F1E9D6 } .pd dd { margin:0; font-weight:700; text-align:right }`;
const page = (body) => `<!doctype html><html lang="en"><meta charset="utf-8">${["@fontsource/andika/700.css", "@fontsource/andika/400.css", "lxgw-wenkai-webfont/lxgwwenkai-bold.css"].map((f) => `<link rel="stylesheet" href="${F}${f}">`).join("")}<link rel="stylesheet" href="${new URL("../../src/game/game.css", HERE).href}"><style>body{margin:0;background:#FBF5E6}${css}</style>${body}`;

const b = await chromium.launch();
const shot = (p, n, o) => p.screenshot({ path: new URL(n + ".png", HERE).pathname, ...o });
async function map() {
  const server = await (await createServer({ root: new URL("../../", HERE).pathname, server: { port: 5207 }, logLevel: "error" })).listen();
  const words = Object.fromEntries(WORDS.slice(0, 60).map((w, i) => [w.id, { level: i < 52 ? 4 : 2, dueDate: "2027-05-01" }]));
  const progress = { words, streak: 6, lastActiveDate: new Date().toLocaleDateString("sv", { timeZone: "Asia/Singapore" }), totalStars: 1260, history: [], bossHistory: {}, answers: {}, unlocked: { weapon: ["sword"], armour: ["leather"], cape: [] }, equipped: { weapon: "sword", armour: "leather" }, belt: 4, gear: 2 };
  const p = await b.newPage({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, timezoneId: "Asia/Singapore" });
  await p.route("**/api/progress*", (r) => r.abort());
  await p.addInitScript((pr) => { localStorage.setItem("zi-bao-family-code", '"test"'); localStorage.setItem("zi-bao-progress-local", JSON.stringify(pr)); }, progress);
  await p.goto("http://localhost:5207"); await p.getByText("Go to class").waitFor(); await p.waitForTimeout(700);
  // ten lanterns wind up from class to the Dark City
  const spots = [[905, 636], [955, 628], [1005, 634], [1055, 626], [1105, 632], [1142, 588], [1108, 560], [1060, 566], [1012, 558], [964, 566]];
  const extra = spots.map(([x, y], i) => at(x - 20, y - 24, 40, lantern(i < 6, i === 4 || i === 9), "art")).join("");
  await p.evaluate(([html, icon]) => {
    document.querySelector(".stage").insertAdjacentHTML("beforeend", html);
    document.querySelector(".sign.dark small").textContent = "Boss in 5 days";
    document.querySelector(".pill[aria-label*='Chi']").parentElement.insertAdjacentHTML("afterbegin", `<button class="pill"><span class="art" style="width:27px">${icon}</span><b>4</b></button>`);
  }, [extra, medal()]);
  await shot(p, "map"); await server.close();
}
await Promise.all([map(), ...Object.entries({ arrive, ...fights, rest, win, shelf, parents: pd }).map(async ([n, body]) => {
  const p = await b.newPage({ viewport: n === "parents" ? { width: 560, height: 330 } : { width: 1180, height: 820 }, deviceScaleFactor: 2 });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(body)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await shot(p, n, { fullPage: n === "parents" });
})]);
await b.close();
