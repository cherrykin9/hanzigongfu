// node design/v5/screens.mjs — shop, belt ceremony and parent dashboard mockups (sample numbers)
import { createRequire } from "node:module";
import { hero, teacher, WEAPONS } from "../../src/art/chars.js";
import { dojoScene } from "../../src/art/scenes.js";
import { path, shape, line, INK, GOLD, cloud } from "../../src/art/kit.js";
import { WORDS } from "../../src/words.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url);
const zh = (t, c = "") => `<span class="zh ${c}">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const at = (x, y, w, s, c = "", more = "") => `<div class="${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${more}">${s}</div>`;
const svg = (w, h, vb, s) => `<svg width="${w}" height="${h}" viewBox="${vb}" style="display:block">${s}</svg>`;
const coin = (s = 34) => svg(s, s, "0 0 34 34", `<circle cx="17" cy="17" r="14.5" fill="#E8BE4A" stroke="${INK}" stroke-width="2.4"/><rect x="12" y="12" width="10" height="10" rx="1.5" fill="#FFF6DC" stroke="${INK}" stroke-width="2.2"/>`);
const heart = svg(24, 22, "0 0 38 34", path("M19 31C4 21 3 13 5 8C8 1 16 2 19 9C22 2 30 1 33 8C35 13 34 21 19 31Z", "#D8432F", INK, 3.4));
const lock = svg(22, 24, "0 0 22 24", `<path d="M6 11V7a5 5 0 0 1 10 0v4" fill="none" stroke="${INK}" stroke-width="3"/><rect x="3" y="11" width="16" height="11" rx="3" fill="${INK}"/>`);
const back = `<button class="round">${svg(26, 26, "0 0 26 26", path("M16 4L7 13L16 22", "none", INK, 4.5))}</button>`;

const BELTS = [["White", "白 bái", "#F4F0E4", 0], ["Yellow", "黄 huáng", "#FFD23F", 5], ["Bright green", "亮 liàng|绿 lǜ", "#86D145", 15], ["Dark green", "深 shēn|绿 lǜ", "#1F7A4A", 30], ["Orange", "橙 chéng", "#F28A2E", 50], ["Light blue", "浅 qiǎn|蓝 lán", "#6CC4EA", 80], ["Dark blue", "深 shēn|蓝 lán", "#27509E", 120], ["Brown", "棕 zōng", "#8A5530", 180], ["Red", "红 hóng", "#D8322B", 260], ["Black", "黑 hēi", "#2E2A33", 364]];
const beltIcon = (c, w = 92) => svg(w, w * 0.6, "0 0 120 72", shape("M4 14 Q60 34 116 14 L118 34 Q60 54 2 34 Z", c, line("M8 22 Q60 41 112 22", "#fff", 3, 0.4), 4) + path("M52 34 L34 62 L50 68 L62 40 Z M60 36 L70 70 L86 64 L72 32 Z", c, INK, 4) + path("M48 24 H74 V44 H48 Z", c, INK, 4));

// --- shop
const TABS = [["衣 yī|服 fu", "Clothes"], ["盔 kuī|甲 jiǎ", "Armour"], ["武 wǔ|器 qì", "Weapons"], ["披 pī|风 fēng", "Capes"], ["头 tóu|带 dài", "Bands"], ["头 tóu|发 fa", "Hair"]];
const crop = (o, vb) => hero(o).replace('viewBox="0 0 240 300"', `viewBox="${vb}"`).replace('overflow="visible"', "");
const weapon = (id, vb) => svg(130, 130, vb, WEAPONS[id]());
const card = ({ art, name, en, tag, cls = "" }) => `<button class="item ${cls}"><span class="pic">${art}</span>${zh(name)}<b>${en}</b><span class="tag">${tag}</span></button>`;
const price = (n) => coin(24) + n.toLocaleString("en");
const need = (belt) => lock + belt + " belt";
const shop = ({ tab, chi, look, items, name, en, buy, note }) => `<div class="hz stage-wrap"><div class="stage real"><div class="scene art">${dojoScene({ lanterns: false })}</div>
  ${at(20, 60, 0, back)}${at(104, 54, 0, `<span class="sign now">${zh("商 shāng|店 diàn")}<b>Shop</b></span>`)}
  ${at(20, 515, 400, svg(400, 190, "-200 -130 400 190", cloud(0, 0, 1.75)))}
  ${at(66, 196, 320, hero(look), "art mirrored")}
  ${at(30, 654, 380, `<button class="btn big wide">${buy}</button><b class="note">${note}</b>`)}
  ${at(455, 54, 700, `<div class="stabs">${TABS.map(([z, e], i) => `<button class="tab ${i === tab ? "on" : ""}">${zh(z)}<b>${e}</b></button>`).join("")}</div><div class="shelf ${items.length > 6 ? "small" : ""}">${items.map(card).join("")}</div>`)}
  ${at(262, 62, 0, coin() + `<b>${chi.toLocaleString("en")}</b>`, "pill")}</div></div>`;
const base = { belt: "#F28A2E", outfit: "blue" };
const weapons = shop({ tab: 2, chi: 2400, look: { ...base, weapon: "sword", pose: "idle" }, buy: `${zh("买 mǎi")}<b>Buy the sword · 2,000 Chi</b>`, note: "Trying it on. You will have 400 left.", items: [
  { art: crop(base, "0 0 240 300"), name: "空 kōng|手 shǒu", en: "No weapon", tag: "Yours" },
  { art: weapon("fan", "-100 -110 200 140"), name: "扇 shàn|子 zi", en: "Fan", tag: "✓ Wearing", cls: "wear" },
  { art: weapon("staff", "-80 -132 160 212"), name: "长 cháng|棍 gùn", en: "Staff", tag: price(1500) },
  { art: weapon("sword", "-70 -134 140 194"), name: "宝 bǎo|剑 jiàn", en: "Sword", tag: price(2000), cls: "pick" },
  { art: weapon("nunchaku", "-80 -96 130 124"), name: "双 shuāng|节 jié|棍 gùn", en: "Nunchaku", tag: price(2500) },
  { art: weapon("sabre", "-75 -130 150 198"), name: "大 dà|刀 dāo", en: "Sabre", tag: price(3000) },
  { art: weapon("spear", "-80 -154 160 234"), name: "长 cháng|枪 qiāng", en: "Spear", tag: price(4000) },
  { art: weapon("hammer", "-70 -136 140 174"), name: "铜 tóng|锤 chuí", en: "Hammer", tag: need("Light blue"), cls: "locked" },
  { art: weapon("guandao", "-80 -156 160 236"), name: "关 guān|刀 dāo", en: "Moon blade", tag: need("Dark blue"), cls: "locked" }] });
const armour = shop({ tab: 1, chi: 2400, look: { ...base, weapon: "fan", armour: "iron" }, buy: `${zh("买 mǎi")}<b>Need 3,600 more Chi</b>`, note: "Go to class or chase monsters to earn more.", items: [
  { art: crop(base, "0 0 240 300"), name: "没 méi|有 yǒu", en: "No armour", tag: "Yours" },
  { art: crop({ ...base, armour: "leather" }, "0 0 240 300"), name: "皮 pí|甲 jiǎ", en: "Leather", tag: "✓ Wearing", cls: "wear heart" },
  { art: crop({ ...base, armour: "iron" }, "0 0 240 300"), name: "铁 tiě|甲 jiǎ", en: "Iron", tag: price(6000), cls: "pick heart" },
  { art: crop({ ...base, armour: "gold" }, "0 0 240 300"), name: "金 jīn|甲 jiǎ", en: "Golden", tag: lock + "Dark blue belt", cls: "locked heart" }] }).replaceAll(/(<button class="item [^"]*heart"><span class="pic">)/g, `$1<i class="plus">${heart}+1</i>`).replace("btn big wide", "btn big wide off");

// --- belt ceremony
const rays = svg(1900, 1900, "-380 -380 760 760", Array.from({ length: 18 }, (_, i) => `<path d="M0 0 L-34 -380 L34 -380 Z" transform="rotate(${i * 20})" fill="#FFF3C4" opacity=".5"/>`).join(""));
const ceremony = `<div class="hz stage-wrap"><div class="stage real"><div class="scene art">${dojoScene({ lanterns: false })}</div>
  ${at(-360, -610, 1900, rays)}${at(40, 268, 300, teacher(), "art")}
  ${at(66, 142, 0, zh("你 nǐ|真 zhēn|棒 bàng|！") + "<b>I am proud of you!</b>", "talk")}
  ${at(390, 426, 400, svg(400, 190, "-200 -130 400 190", cloud(0, 0, 1.75)))}
  ${at(430, 116, 320, hero({ belt: "#F28A2E", weapon: "sword", armour: "leather", pose: "jump" }).replace(/rotate\(-116\)/, "rotate(-104)"), "art")}
  ${at(812, 176, 320, `${zh("橙 chéng|带 dài|！")}<b>Orange belt!</b><p>50 characters mastered</p><div class="open">${crop({ armour: "iron" }, "0 0 240 300")}<b>Iron armour is now in the shop</b></div>`, "scroll won")}
  ${at(24, 634, 910, `<div class="ranks">${BELTS.map(([n, , c, k], i) => `<span class="${i < 4 ? "got" : i === 4 ? "new" : "todo"}">${beltIcon(c, 72)}<b>${n}</b><small>${i < 4 ? "✓" : k}</small></span>`).join("")}</div>`, "ladder")}
  ${at(958, 668, 200, `<button class="btn big">${zh("谢 xiè|谢 xie")}<b>Thank you!</b></button>`)}</div></div>`;

// --- parent dashboard
const lessonSize = Array.from({ length: 19 }, (_, i) => WORDS.filter((w) => w.unit === `Lesson ${i + 1}`).length);
const mastered = [10, 18, 14, 10, 5, 0], learned = [10, 19, 18, 18, 19, 12];
const sum = (a) => a.reduce((x, y) => x + y, 0);
const word = (h) => WORDS.find((w) => w.hanzi === h);
const lessons = lessonSize.map((n, i) => { const l = learned[i] || 0, m = mastered[i] || 0; return `<label class="les"><input type="checkbox" checked><span>Lesson ${i + 1}</span><span class="track" role="img" aria-label="${m} mastered, ${l - m} learning, ${n - l} not started">${m ? `<i class="m" style="flex:${m}"></i>` : ""}${l - m ? `<i class="l" style="flex:${l - m}"></i>` : ""}${n - l ? `<i class="n" style="flex:${n - l}"></i>` : ""}</span><span class="num">${l} of ${n}</span></label>`; });
const did = new Set([1, 2, 3, 5, 7, 8, 9, 10, 12, 14, 15, 16, 19, 21, 22, 23, 24]);
const cal = ["M", "T", "W", "T", "F", "S", "S"].map((d) => `<small>${d}</small>`).join("") + "<span></span>" + Array.from({ length: 31 }, (_, i) => i + 1).map((d) => `<span class="${did.has(d) ? "did" : d > 24 ? "future" : ""}${d === 24 ? " today" : ""}">${d}</span>`).join("");
const week = [["F", 18], ["S", 19], ["S", 20], ["M", 21], ["T", 22], ["W", 23], ["T", 24]].map(([l, d]) => `<i class="${did.has(d) ? "on" : ""}">${l}</i>`).join("");
const tile = (l, v, more) => `<div class="tile"><span>${l}</span><strong>${v}</strong>${more}</div>`;
const pd = `<main class="pd"><header><button>‹ Back</button><h1>Parent dashboard</h1><em>Sample numbers</em></header>
 <section class="tiles">${tile("Days practised, last 7 days", "5", `<div class="wk">${week}</div>`)}${tile("New characters, last 7 days", "18", `<p>${sum(learned)} learned so far</p>`)}${tile("Review accuracy, last 7 days", "84%", "<p>32 of 38 right</p>")}${tile("Reviews waiting", "12", "<p>New characters pause above 16</p>")}</section>
 <div class="two"><section><h2>Tricky characters</h2><p>Missed most often in class and fights. Good ones to practise together.</p><ul>${[["她", 4, 6], ["禾", 3, 5], ["问", 3, 6], ["河", 2, 5], ["气", 2, 6]].filter(([h]) => word(h)).map(([h, a, b]) => `<li><b class="zh">${h}</b><span><strong>${word(h).pinyin}</strong>${word(h).meaning}</span><span class="miss">Missed ${a} of ${b}</span></li>`).join("")}</ul></section>
 <section><h2>December 2026 <span class="nav"><button aria-label="Previous month">‹</button><button aria-label="Next month">›</button></span></h2><p>4-day streak. Filled days are days he went to class.</p><div class="cal">${cal}</div></section></div>
 <section><h2>Progress by lesson</h2><p>Untick a lesson to leave it out of class. Before a school test, keep only the lessons being tested.</p>
 <div class="bar2"><div class="key"><span><i class="m"></i>Mastered (${sum(mastered)})</span><span><i class="l"></i>Learning (${sum(learned) - sum(mastered)})</span><span><i class="n"></i>Not started (${WORDS.length - sum(learned)})</span></div><div><button>Tick all</button><button>Untick all</button></div></div>
 <div class="cols"><div><h3>Book 1A</h3>${lessons.slice(0, 10).join("")}</div><div><h3>Book 1B</h3>${lessons.slice(10).join("")}</div></div></section>
 <section class="belt">${beltIcon("#F28A2E", 84)}<div><h2>Orange belt</h2><p>${sum(mastered)} mastered. Light blue belt at 80.</p></div></section>
 <section><h2>Settings</h2><div class="set"><div><strong>Family Code: K7P2XQ</strong><p>Enter this code on your phone to see the same progress.</p></div><button>Change code</button></div><div class="set"><div><strong>Reset all progress</strong><p>Erases every character, belt, item and Chi. This cannot be undone.</p></div><button class="red">Reset</button></div></section></main>`;

const css = `
.real { position:absolute; left:0; top:0; transform:none } .stage-wrap { width:1180px; height:820px }
.stabs { display:flex; gap:8px } .stabs .tab { flex:1; padding:5px 4px 7px; background:#FFF6DC } .stabs .tab.on { background:#FFD23F } .stabs .tab .zh { font-size:25px } .stabs .tab b { font-size:15px }
.shelf { margin-top:14px; background:#FFF9E8; border:4px solid var(--ink); border-radius:26px; box-shadow:0 7px 0 #43262b55, inset 0 0 0 4px #FFF9E8, inset 0 0 0 6px var(--gold); padding:22px; height:600px; box-sizing:border-box; display:grid; grid-template-columns:repeat(3,1fr); gap:16px; grid-auto-rows:268px }
.item { position:relative; background:#FBE9C0; border:3.5px solid var(--ink); border-radius:20px; padding:10px 6px; box-shadow:0 5px 0 #C9A25E; text-align:center } .item .pic { height:122px; display:grid; place-items:center } .item .pic svg { height:126px; width:140px } .item .zh { font-size:27px } .item b { font-size:17px }
.tag { display:inline-flex; align-items:center; gap:6px; margin-top:7px; background:#fff; border:2.5px solid var(--ink); border-radius:14px; padding:2px 12px; font-size:17px; min-height:28px }
.item.pick { background:#FFD977; outline:5px solid var(--red); outline-offset:1px } .item.wear .tag { background:#BFE5C4 } .item.locked { background:#E9E5D6 } .item.locked .pic svg { opacity:.55 } .item.locked .tag svg { height:18px }
.shelf.small { height:640px; grid-auto-rows:187px } .small .item { display:grid; grid-template-columns:78px 1fr; grid-template-rows:auto 1fr auto; align-content:center; padding:10px 8px } .small .pic { grid-row:1/3; height:112px } .small .pic svg { width:78px; height:112px } .small .item .zh { font-size:26px } .small .item b { font-size:16px } .small .tag { grid-column:1/3; justify-self:center; font-size:16px }
.plus { position:absolute; left:10px; top:10px; display:flex; gap:3px; align-items:center; font:700 17px Andika } .item .plus svg { width:24px; height:22px; opacity:1 }
.wide { width:100%; padding:13px 20px 11px !important } .wide .zh { font-size:36px !important } .wide b { font-size:20px !important } .off { filter:saturate(.3) } .note { font-size:17px !important; text-align:center; margin-top:12px; color:var(--ink) }
.won > .zh { font-size:52px } .won > b { font-size:26px } .won p { margin:6px 0 14px; font-size:18px } .won { padding:38px 22px; box-sizing:border-box } .open { border-top:3px dashed #D9B97A; padding-top:14px; display:flex; align-items:center; gap:10px; text-align:left } .open svg { width:96px; flex:none } .open b { font-size:18px }
.ladder { background:#FFF9E8; border:4px solid var(--ink); border-radius:22px; padding:16px 12px 12px; box-sizing:border-box; box-shadow:0 6px 0 #43262b55 } .ranks { display:flex; justify-content:space-between } .ranks span { width:87px; display:grid; justify-items:center; text-align:center; border-radius:14px; padding:8px 0 6px } .ranks b { font-size:13.5px; white-space:nowrap; margin-top:6px } .ranks small { font-size:14px } .ranks .new { background:#FFD977; outline:4px solid var(--red) } .ranks .todo svg { opacity:.5 }
.pd { font:400 16px/1.45 Andika,sans-serif; color:#43262B; max-width:1040px; margin:0 auto; padding:28px 24px 48px; display:grid; gap:18px } .pd h1 { font-size:26px; margin:0 } .pd h2 { font-size:20px; margin:0 } .pd h3 { font-size:16px; margin:0 0 6px } .pd p { margin:2px 0 0; color:#6B4F52; font-size:15px } .pd section { background:#fff; border-radius:18px; padding:20px 22px; border:1.5px solid #EADDBE }
.pd header { display:flex; align-items:center; gap:18px } .pd header em { margin-left:auto; font-style:normal; font-size:14px; color:#6B4F52 } .pd button { font:700 15px Andika; color:#43262B; background:#FFF6DC; border:1.5px solid #CDB98C; border-radius:12px; padding:0 16px; min-height:44px } .pd button.red { color:#A3261B; border-color:#D9948B; background:#FDF1EE }
.pd section.tiles { display:grid; grid-template-columns:repeat(4,1fr); gap:14px; padding:0; border:0; background:none } .tile { background:#fff; border:1.5px solid #EADDBE; border-radius:18px; padding:16px 18px } .tile > span { font-size:14px; color:#6B4F52 } .tile strong { display:block; font-size:36px; line-height:1.25 }
.wk { display:flex; gap:4px } .wk i { font:700 12px/22px Andika; width:22px; height:22px; border-radius:50%; text-align:center; background:#F1E9D6; color:#6B4F52 } .wk i.on { background:#2E7F5E; color:#fff }
.two { display:grid; grid-template-columns:1.1fr 1fr; gap:18px } .pd ul { list-style:none; margin:10px 0 0; padding:0 } .pd li { display:flex; align-items:center; gap:16px; padding:7px 0; border-top:1.5px solid #F1E9D6 } .pd li .zh { font-size:38px; padding:0; width:44px } .pd li strong { margin-right:10px } .miss { margin-left:auto; white-space:nowrap; font-size:15px }
.pd h2 .nav { float:right; display:flex; gap:8px } .pd h2 .nav button { font-size:20px; width:44px; padding:0 } .cal { display:grid; grid-template-columns:repeat(7,1fr); gap:6px; margin-top:12px; text-align:center } .cal small { color:#6B4F52 } .cal span { height:36px; line-height:36px; border-radius:10px; background:#F7F1E2 } .cal span:empty, .cal .future { background:none; color:#8A7376 } .cal .did { background:#2E7F5E; color:#fff; font-weight:700 } .cal .today { outline:3px solid #E8BE4A }
.bar2 { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin:14px 0 } .bar2 button { margin-right:8px } .key { display:flex; gap:18px; flex-wrap:wrap; font-size:15px } .key i { display:inline-block; width:14px; height:14px; border-radius:4px; margin-right:7px; vertical-align:-2px } i.m { background:#2E7F5E } i.l { background:#8CC9A3 } i.n { background:#EAE3D2 }
.cols { display:grid; grid-template-columns:1fr 1fr; gap:36px } .les { display:grid; grid-template-columns:24px 76px 1fr 66px; gap:10px; align-items:center; min-height:44px; font-size:15px } .les input { width:22px; height:22px; accent-color:#2E7F5E } .track { display:flex; gap:2px; height:12px } .track i { border-radius:4px } .num { text-align:right }
.belt { display:flex; align-items:center; gap:18px } .set { display:flex; justify-content:space-between; align-items:center; gap:16px; padding:12px 0; border-top:1.5px solid #F1E9D6 } .set:first-of-type { margin-top:10px } .set button { white-space:nowrap }
@media (max-width:700px) { .pd { padding:16px 14px 32px; gap:14px } .pd section { padding:16px } .pd section.tiles { grid-template-columns:1fr 1fr; gap:10px } .two, .cols { grid-template-columns:1fr; gap:14px } .pd h1 { font-size:21px } .pd header { gap:12px } .pd header em { display:none } .wk { gap:2px } .wk i { width:18px; height:18px; font-size:10px; line-height:18px } .tile { padding:13px } .pd li { gap:10px } }`;
const page = (body, bg = "#FBF5E6") => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}@fontsource/andika/400.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${new URL("../../src/game/game.css", HERE).href}"><style>body{margin:0;background:${bg}}${css}</style>${body}`;

const b = await chromium.launch();
await Promise.all([["shop-weapons", weapons], ["shop-armour", armour], ["belt", ceremony], ["parents", pd, 1080], ["parents-phone", pd, 390]].map(async ([n, body, w = 1180]) => {
  const p = await b.newPage({ viewport: { width: w, height: 820 }, deviceScaleFactor: 2 });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(body)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  console.log(n, "overflow", await p.evaluate(() => document.documentElement.scrollWidth - innerWidth));
  await p.screenshot({ path: new URL(n + ".png", HERE).pathname, fullPage: n.startsWith("parents") });
}));
await b.close();
