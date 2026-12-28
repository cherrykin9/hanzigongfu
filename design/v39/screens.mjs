// node design/v39/screens.mjs — say it aloud, the P1 gates with the certificate, and the weather (sample content)
import { createRequire } from "node:module";
import { tinted, ledgeLook, stalk, water } from "../../src/art/stages.js";
import { hero, jiangshi, hairGhost, niuTou, teacher } from "../../src/art/chars.js";
import { farLayer, nearLayer, groundTile, dojoScene, wideSky, beltArt, FAR_SIZE, NEAR_SIZE, GROUND_SIZE } from "../../src/art/scenes.js";
import { petOf } from "../../src/art/pets.js";
import { PATHS, groundOf } from "../../src/game/paths.js";
import { INK, path, shape, line, flat } from "../../src/art/kit.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href, G = 700;
const zh = (t, s = "") => `<span class="zh" style="${s}">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const pic = (svg, x, y, w, more = "") => `<img src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}" style="position:absolute;left:${x}px;top:${y}px;width:${w}px;${more}">`;
const who = (svg, x, feet, w = 176, m = "") => pic(svg.replace("<svg ", '<svg width="480" height="600" '), x - w / 2, feet - w * 1.19, w, m);
const svg = (box, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box}">${body}</svg>`;
const FLIP = "transform:scaleX(-1);", look = { belt: "#F08A3C" };
const back = `<button class="round" style="left:20px;top:60px"><svg width="26" height="26"><path d="M17 4L8 13L17 22" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const sign = (t, en) => `<div class="sign now" style="left:104px;top:54px">${zh(t)}<b>${en}</b></div>`;
const stage = (art, body) => `<div class="hz stage-wrap" style="position:relative;width:1180px;height:820px;overflow:hidden">${pic(art, 0, 0, 1180)}<div class="stage" style="left:0;top:0">${body}</div></div>`;
const mic = (s) => `<svg width="${s}" height="${s}" viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"><rect x="21" y="6" width="18" height="30" rx="9" fill="currentColor"/><path d="M12 28C12 50 48 50 48 28M30 45V55M20 55H40"/></svg>`;
const spk = `<svg width="42" height="40" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10H8L15 4V24L8 18H3Z" fill="currentColor"/><path d="M20 9C22 12 22 16 20 19M24 5C28 11 28 17 24 23"/></svg>`;
const dots = (n, of = 5) => `<div class="pill" style="left:900px;top:62px"><b>${n} / ${of}</b></div>`;
const talk = (t, en, x, y) => `<div class="talk" style="left:${x}px;top:${y}px">${zh(t)}<b>${en}</b></div>`;

// ---- 1: say it aloud
const NAME = sign("读 dú|一 yī|读 dú", "Say it aloud"), SENT = ["今|天|下|大|雨|。", "今 jīn|天 tiān|下 xià|大 dà|雨 yǔ|。"];
const teach = who(teacher(), 175, 770, 300), boy = (pose) => who(hero({ ...look, pose }), 1010, 780, 300);
const wave = (c, seed) => svg("0 0 300 60", Array.from({ length: 30 }, (_, i) => { const h = 6 + Math.abs(Math.sin(i * 0.9 + seed) * Math.cos(i * 0.31 + seed)) * 46; return line(`M${8 + i * 9.8} ${30 - h / 2}V${30 + h / 2}`, c, 5); }).join(""));
const card = (inner, h = 540) => `<div class="scroll ask" style="left:330px;top:150px;width:520px;min-height:${h}px">${inner}</div>`;
const say = [
  ["1. He reads the sentence. No pinyin, unless he asks for help.", stage(dojoScene(), back + NAME + dots(2) + teach + boy("idle") + talk("请 qǐng|你 nǐ|读 dú", "Please read it", 60, 330) +
    card(`${zh(SENT[0], "font-size:62px;display:block;margin:34px 0 26px")}<button class="btn small gold">${zh("拼 pīn|音 yīn")}<b>Show</b></button><div style="margin-top:34px"><button class="btn" style="border-radius:50%;width:150px;height:150px;padding:0">${mic(76)}</button></div><b style="display:block;margin-top:20px;font-size:20px">Tap and read aloud</b>`))],
  ["2. It listens until he taps Done", stage(dojoScene(), back + NAME + dots(2) + teach + boy("jump") +
    card(`${zh(SENT[0], "font-size:62px;display:block;margin:34px 0 36px")}<div style="position:relative;height:90px">${pic(wave("#D8432F", 1), 0, 10, 444)}</div><b style="display:block;margin:12px 0 26px;font-size:20px;color:#b8392b">Listening…</b><button class="btn big jade">${zh("好 hǎo|了 le")}<b>Done</b></button>`))],
  ["3. He hears both, then decides for himself", stage(dojoScene(), back + NAME + dots(2) + teach + boy("idle") +
    card(`${zh(SENT[1], "font-size:46px;display:block;margin:8px 0 20px")}${[["老 lǎo|师 shī", "Teacher", "#2e7f72", 4, "jade"], ["我 wǒ", "Me", "#D8432F", 1, ""]].map(([z, en, c, s, k]) => `<div style="position:relative;height:96px;margin-bottom:14px;text-align:left"><button class="btn small ${k}" style="width:190px;justify-content:center">${spk}<span>${zh(z)}<b>${en}</b></span></button>${pic(wave(c, s), 205, 24, 240)}</div>`).join("")}${zh("一 yí|样 yàng|吗 ma|？", "display:block;font-size:30px")}<b>Do they sound the same?</b><div style="display:flex;gap:16px;justify-content:center;margin-top:16px"><button class="btn small gold">${zh("再 zài|来 lái")}<b>Again</b></button><button class="btn small jade">${zh("一 yí|样 yàng")}<b>Same</b></button></div>`))],
  ["4. Five a day. His recordings are gone when he leaves", stage(dojoScene(), back + NAME + teach + boy("jump") + talk("读 dú|得 de|真 zhēn|好 hǎo|！", "You read so well!", 24, 300) +
    card(`${zh("读 dú|完 wán|了 le|！", "font-size:52px;display:block;margin:50px 0 6px")}<b style="font-size:24px">All five read aloud</b><div style="font:700 44px Andika;margin:44px 0;color:#9a6a1e">+30 Jin</div><button class="btn big">${zh("好 hǎo")}<b>Back to My words</b></button>`, 480))],
];

// ---- 2: the P1 gates
const gate = (state) => svg("-70 -130 140 140", shape("M-50 0V-84H-32V0Z", state ? "#C23A34" : "#A99C93") + shape("M32 0V-84H50V0Z", state ? "#C23A34" : "#A99C93") + shape("M-66 -84C-40 -92 40 -92 66 -84L56 -112C30 -118 -30 -118 -56 -112Z", state ? "#2E7F72" : "#857A78") + (state === 1 ? path("M-32 0V-84H0V0ZM0 0V-84H32V0Z", "#8E4B2C") + `<circle cx="-8" cy="-40" r="4" fill="#E8BE4A"/><circle cx="8" cy="-40" r="4" fill="#E8BE4A"/>` : state === 2 ? flat("M-32 0V-84H32V0Z", "#FFF0B4") : path("M-32 0V-84H32V0Z", "#6E6462")));
const XS = [130, 310, 490, 670, 850, 1030], AT = Array.from({ length: 19 }, (_, i) => { const r = Math.floor(i / 6), c = i % 6; return i === 18 ? [590, 745] : [r % 2 ? XS[5 - c] : XS[c], 285 + r * 150]; });
const gates = stage(wideSky(), `${pic(svg("0 0 1180 820", path("M" + AT.slice(0, 18).map((p) => p.map((v, i) => v + (i ? -6 : 0)).join(" ")).join("L") + "L1030 735L590 735", "none", "#C99A52", 22) + path("M" + AT.slice(0, 18).map((p) => p.map((v, i) => v + (i ? -6 : 0)).join(" ")).join("L") + "L1030 735L590 735", "none", "#F6DFA4", 14)), 0, 0, 1180)}${AT.map(([x, y], i) => pic(gate(i < 7 ? 2 : i === 7 ? 1 : 0), x - 58, y - 108, 116) + `<b style="position:absolute;left:${x - 40}px;top:${y + 8}px;width:80px;text-align:center;font-size:19px;color:${INK}">${i < 7 ? "✓ " : ""}${i + 1}</b>`).join("")}${back}${sign("过 guò|关 guān", "The P1 gates")}<div class="pill" style="left:960px;top:62px"><b>7 / 19</b></div>${who(hero(look), AT[7][0] + 92, AT[7][1] + 4, 108)}${who(petOf("cat")?.draw?.("idle") || teacher(), 1100, 790, 1).replace(/<img.*/, "")}<div class="talk" style="left:560px;top:96px">${zh("今 jīn|天 tiān|第 dì|八 bā|关 guān|！")}<b>Gate 8 today!</b></div>`);
const ask = stage(dojoScene(), `${back}${sign("第 dì|八 bā|关 guān", "Gate 8")}<div class="pill" style="left:930px;top:62px"><b>12 / 19</b></div>${teach}${boy("idle")}${card(`${zh("这 zhè|是 shì|什 shén|么 me|？")}<b>What does it mean?</b><div class="tian" style="width:170px;height:170px;font-size:139px"><svg viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg><span>花</span></div><div class="opts"><button class="opt">tree</button><button class="opt good">flower</button><button class="opt">grass</button></div>`)}`);
const bar = (n, of) => `<span class="track" style="flex:1;display:flex;height:12px;border-radius:6px;background:#f6c3b8;overflow:hidden"><i style="width:${(n / of) * 100}%;background:#2e7f58"></i></span>`;
const pd = `<div class="pd-page" style="width:1180px;height:820px;overflow:hidden"><main class="pd"><header><button>‹ Back</button><h1>For parents</h1></header><nav class="pd-tabs">${["This week", "Spelling", "Lessons", "Settings"].map((t) => `<button ${t === "Lessons" ? 'aria-current="page"' : ""}>${t}</button>`).join("")}</nav>
<section><h2>P1 check-up</h2><p>7 of 19 gates done. He knows 118 of the 131 characters asked so far.</p>${[["Lesson 1", 18, 18], ["Lesson 2", 19, 20], ["Lesson 3", 15, 19], ["Lesson 4", 17, 18], ["Lesson 5", 14, 19]].map(([l, n, of]) => `<div class="set"><strong style="width:90px">${l}</strong>${bar(n, of)}<span>${n} of ${of}</span></div>`).join("")}</section>
<section><h2>Shaky: 13 characters</h2><p>These come back in class until he knows them again.</p><div style="display:flex;gap:12px;margin-top:12px">${[..."朋买跑高花雨"].map((c) => `<span class="zh" style="font-size:38px;background:#FFF6DC;border:1.5px solid #CDB98C;border-radius:12px;padding:6px 12px">${c}</span>`).join("")}<b style="align-self:center">+ 7 more</b></div></section></main></div>`;
const cert = `<div style="position:relative;width:1180px;height:820px;background:#FFFBEE;overflow:hidden;color:${INK};text-align:center;font-family:Andika"><div style="position:absolute;inset:24px;border:8px solid #C23A34;border-radius:22px"></div><div style="position:absolute;inset:40px;border:3px solid #E8BE4A;border-radius:14px"></div>
<div style="position:absolute;top:78px;width:100%">${zh("文 wén|武 wǔ|小 xiǎo|侠 xiá", "font-size:40px;color:#C23A34")}</div><div style="position:absolute;top:172px;width:100%">${zh("一 yī|年 nián|级 jí|的 de|字 zì|我 wǒ|学 xué|会 huì|了 le|！", "font-size:58px")}</div>
<div style="position:absolute;top:312px;width:100%;font:700 24px Andika">This is to say that</div><div style="position:absolute;top:360px;left:340px;width:500px;border-bottom:3px dashed ${INK};font:700 46px Andika">(his name)</div><div style="position:absolute;top:452px;left:300px;width:580px;font:700 24px/1.5 Andika">went through all 19 gates and knows<br><span style="font-size:44px;color:#C23A34">351 of the 364</span><br>Primary 1 characters</div>
${who(hero({ ...look, pose: "jump" }), 180, 730, 280)}${who(teacher(), 1000, 735, 280)}<div style="position:absolute;top:672px;left:440px;width:300px;font:700 20px Andika">${pic(beltArt("#F08A3C"), 100, -34, 100)}<br>Date: 20 January 2027</div></div>`;
const gatesSheet = [["1. One gate a day, one for each P1 lesson", gates], ["2. Inside: a quick question for each character he has met", ask], ["3. For you: what is solid and what is shaky", pd], ["4. After the last gate: a certificate to print", cert]];

// ---- 3: the weather
const W = 1700, rnd = (n) => { const x = Math.sin(n * 127.1) * 43758.5; return x - Math.floor(x); };
const many = (n, draw) => svg(`0 0 ${W} 820`, Array.from({ length: n }, (_, i) => draw(rnd(i + 1) * W, rnd(i + 500) * 740, rnd(i + 900), i)).join(""));
const WEATHER = {
  rain: many(130, (x, y, k) => line(`M${x} ${y}l${-7 - k * 5} ${26 + k * 20}`, "#EAF6FF", 3.4, 0.75)) .replace("</svg>", Array.from({ length: 26 }, (_, i) => path(`M${rnd(i + 40) * W - 12} ${704 + rnd(i) * 40}q12 -9 24 0`, "none", "#EAF6FF", 3)).join("") + "</svg>"),
  leaf: many(34, (x, y, k, i) => `<g transform="translate(${x} ${y}) rotate(${k * 360}) scale(${0.8 + k * 0.5})">${shape("M0 -20C16 -8 14 12 0 22C-14 12 -16 -8 0 -20Z", ["#E07B39", "#EDB73C", "#C9502F"][i % 3], line("M0 -14V28", INK, 2), 2.6)}</g>`),
  petal: many(48, (x, y, k, i) => `<g transform="translate(${x} ${y}) rotate(${k * 360}) scale(${0.7 + k * 0.5})">${path("M0 -14C13 -10 12 8 0 14C-12 8 -13 -10 0 -14Z", ["#F7A8B8", "#FBD0D8", "#F28CA3"][i % 3], INK, 2.4)}</g>`),
};
function strip(type, p, w, word, en, foe) {
  const tile = (s, size, n) => Array.from({ length: n }, (_, i) => pic(s, -60 + i * (size - 60), 0, size)).join("");
  let o = tile(tinted(farLayer(), type), FAR_SIZE[0], 1) + tile(tinted(nearLayer(type), type), NEAR_SIZE[0], 1);
  if (w === "rain") o += `<div style="position:absolute;inset:0;background:#33506b;opacity:.36"></div>`;
  if (type === "flower") o += pic(water(W), 0, G + 4, W);
  if (type === "bamboo") o += p.ledges.flatMap(([x, top, lw]) => [-1, 1].map((d) => pic(stalk(G - top + 100), x + d * (lw / 2 - 22) - 30, top - 100, 60))).join("");
  o += groundOf(p).map(([x, , gw]) => `<div style="position:absolute;left:${x - gw / 2}px;top:${G - 14}px;width:${gw}px;height:170px;overflow:hidden">${[0, 1600].map((l) => pic(groundTile(), l, 0, GROUND_SIZE[0])).join("")}</div>`).join("");
  p.ledges.forEach(([x, top, lw], i) => { const [s, sw, , above] = ledgeLook(type, lw, G - top, i); o += pic(s, x - sw / 2, top - above, sw); });
  o += who(foe(), p.foes[0][0], p.foes[0][1]) + who(hero(look), 330, G, 176, FLIP) + pic(WEATHER[w], 0, 0, W);
  return `<div class="hz" style="position:relative;width:${W}px;height:820px;min-height:0;overflow:hidden">${o}<div class="sign" style="position:absolute;left:30px;top:30px">${zh(word)}<b>${en}</b></div></div>`;
}
const weather = [["Rain: a grey sky and splashes on the ground", strip("home", PATHS.home[0], "rain", "下 xià|雨 yǔ|了 le", "It is raining", jiangshi)], ["Wind: leaves blow past", strip("bamboo", PATHS.bamboo[0], "leaf", "树 shù|叶 yè", "Leaves", niuTou)], ["Petals: over the flower sea", strip("flower", PATHS.flower[0], "petal", "花 huā|开 kāi|了 le", "The flowers are out", hairGhost)]];

const page = (body) => `<!doctype html>${["@fontsource/andika/700.css", "@fontsource/andika/400.css", "lxgw-wenkai-webfont/lxgwwenkai-bold.css"].map((f) => `<link rel=stylesheet href="${F}${f}">`).join("")}<link rel=stylesheet href="${CSS}"><style>*{box-sizing:border-box}body{margin:0}</style><body>${body}`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale, file) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale }); await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300); const s = (await p.screenshot({ path: file })).toString("base64"); await p.close(); return s; };
const sheet = async (cells, w, cols, vw, vh, file) => { const shots = await Promise.all(cells.map(([, html]) => shoot(html, w, 820, 1))); await shoot(`<div style="background:#22303a;min-height:${vh}px;padding:30px;display:grid;grid-template-columns:repeat(${cols},1fr);align-content:start;gap:24px 28px;font:700 27px Andika;color:#fff6dc">${cells.map(([n], i) => `<div>${n}<img style="display:block;width:100%;border-radius:20px;margin-top:8px" src="data:image/png;base64,${shots[i]}"></div>`).join("")}</div>`, vw, vh, 1.2, new URL(file, HERE).pathname); };
await Promise.all([sheet(say, 1180, 2, 1800, 1390, "1-say.png"), sheet(gatesSheet, 1180, 2, 1800, 1390, "2-gates.png"), sheet(weather, W, 1, 1300, 2060, "3-weather.png")]);
await b.close();
