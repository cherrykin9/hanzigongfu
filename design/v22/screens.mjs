// node design/v22/screens.mjs — Book 2B: the villagers, their presents and the end of the story (the name 大牙 is an example)
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { hero, necromancer, auntie, mouse, bee, lion } from "../../src/art/chars.js";
import { storyPicture, friendly } from "../../src/art/story.js";
import { dojoScene } from "../../src/art/scenes.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t) => `<span class="zh">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const look = { belt: "#FFD23F", outfit: "blue" };
const ear = `<svg width="30" height="28" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2" fill="currentColor" d="M3 10H9L16 4V24L9 18H3Z"/><path stroke-width="2.8" d="M20 9Q23 14 20 19M24 5Q30 14 24 23"/></svg>`;
const stage = (body) => `<div class="hz stage-wrap"><div class="stage" style="left:0;top:0">${body}</div></div>`;
const panel = (s, i) => { const [who, line, en] = s.lines[i]; return stage(`<div class="scene art">${storyPicture(s.at, i, { ...look, pet: { id: "dragon", size: 1 } }, "大牙")}</div>
  <div class="tell">${who ? `<div class="who-says">${zh(who[0])}<b>${who[1]}</b></div>` : ""}<button class="btn small jade">${ear}</button><div class="line">${zh(line)}<b>${en}</b></div><button class="btn next">${i === s.lines.length - 1 ? zh("好 hǎo|！") : zh("下 xià|一 yí|个 gè")}<b>${i === s.lines.length - 1 ? "Let's go!" : "Next"}</b></button></div>
  <div class="dots" style="left:0;right:0;top:26px;justify-content:center">${s.lines.map((_, k) => `<span class="dot ${k < i ? "on" : k === i ? "cur" : ""}"></span>`).join("")}</div><button class="tab" style="position:absolute;left:auto;right:22px;top:20px"><b>Skip</b></button>`); };

const KING = ["大 dà|牙 yá", "Dà Yá"], ME = ["我 wǒ", "Me"], AUNTIE = ["阿 ā|姨 yí", "Auntie"], MOUSE = ["老 lǎo|鼠 shǔ", "Mouse"], BEE = ["蜜 mì|蜂 fēng", "Bee"], LION = ["狮 shī|子 zi", "Lion"], TEACHER = ["师 shī|父 fu", "Teacher"];
// teach: the characters he writes for the Demon King after the first line
const STORY = [
  { at: "market", place: "Night Market", zh: "第 dì|一 yí|个 gè|字 zì", en: "His first character", teach: [["我", "wǒ", "I, me"]], lines: [
    [AUNTIE, "他 tā|天 tiān|天 tiān|来 lái|这 zhè|里 lǐ|写 xiě|字 zì|。", "He comes here to write every day."], [ME, "你 nǐ|看 kàn|，|“|我 wǒ|”|这 zhè|样 yàng|写 xiě|！", "Look, this is how to write 我!"], [KING, "我 wǒ|会 huì|写 xiě|“|我 wǒ|”|了 le|！", "I can write 我 now!"]] },
  { at: "island", place: "Bamboo Island", zh: "他 tā|的 de|名 míng|字 zi", en: "His name", teach: [["大", "dà", "big"], ["牙", "yá", "tooth"]], lines: [
    [KING, "我 wǒ|想 xiǎng|写 xiě|我 wǒ|的 de|名 míng|字 zi|。", "I want to write my name."], [MOUSE, "这 zhè|个 ge|名 míng|字 zi|真 zhēn|好 hǎo|听 tīng|！", "What a lovely name!"], [KING, "谢 xiè|谢 xie|你 nǐ|，|我 wǒ|的 de|朋 péng|友 you|！", "Thank you, my friend!"]] },
  { at: "street", place: "Flower Street", zh: "对 duì|不 bu|起 qǐ", en: "Sorry", teach: [["对", "duì", "right; the 对 in sorry"]], lines: [
    [BEE, "花 huā|街 jiē|上 shang|有 yǒu|一 yì|封 fēng|信 xìn|！", "There is a letter on Flower Street!"], [KING, "对 duì|不 bu|起 qǐ|，|我 wǒ|以 yǐ|前 qián|很 hěn|坏 huài|。", "I am sorry. I was bad before."], [ME, "没 méi|关 guān|系 xi|，|我 wǒ|们 men|是 shì|朋 péng|友 you|！", "It's okay. We are friends!"]] },
  { at: "gold", place: "Gold Mountain", zh: "上 shàng|学 xué|了 le", en: "Off to school", teach: [["学", "xué", "to learn"]], lines: [
    [LION, "今 jīn|天 tiān|有 yǒu|新 xīn|同 tóng|学 xué|！", "We have a new classmate today!"], [TEACHER, "欢 huān|迎 yíng|你 nǐ|来 lái|学 xué|校 xiào|！", "Welcome to our school!"], [KING, "我 wǒ|是 shì|学 xué|生 sheng|了 le|！", "I am a pupil now!"], [null, "我 wǒ|们 men|都 dōu|是 shì|好 hǎo|朋 péng|友 you|。", "We are all good friends."]] },
];
const BOOKS = ["p1", "p2"].map((l) => JSON.parse(readFileSync(new URL(`../../public/strokes/${l}.json`, HERE))));
const strokes = (c, n, ink, rest, wobble = "") => { const all = (BOOKS[0][c] || BOOKS[1][c]).strokes; return `<svg viewBox="0 0 1024 1024" style="width:100%;height:100%;display:block"><path d="M0 512H1024M512 0V1024M0 0L1024 1024M1024 0L0 1024" stroke="#e3b7a6" stroke-width="6" stroke-dasharray="26 20"/><g transform="${wobble} translate(0 900) scale(1 -1)">${all.map((d, i) => (i < n ? `<path d="${d}" fill="${ink}"/>` : rest ? `<path d="${d}" fill="${i === n ? "#ffb300" : "#e5dcc8"}"/>` : "")).join("")}</g></svg>`; };
const teaching = (s, k, n) => { const [c, r, means] = s.teach[k], full = (BOOKS[0][c] || BOOKS[1][c]).strokes.length, done = n >= full;
  return stage(`<div class="scene art shade">${storyPicture(s.at, 0, look, "大牙")}</div><div class="fixer teach">${zh(done ? "他 tā|会 huì|写 xiě|了 le|！" : "你 nǐ|写 xiě|，|他 tā|学 xué")}<b>${done ? "Now he can write it!" : "You write, and he copies you"}</b>
    <div class="two"><div><div class="padd">${strokes(c, n, "#43262b", true)}</div><i>${r}</i><b>${means}</b></div><div class="kingside"><div class="his">${strokes(c, n, "#53337a", false, "rotate(-6 512 512) skewX(-5) translate(50 0)")}</div>${necromancer({ glad: true })}</div></div>
    <div class="foot"><button class="btn small jade">${ear}${zh("听 tīng")}<b>Listen</b></button>${done ? `<button class="btn">${zh("下 xià|一 yí|个 gè")}<b>Next</b></button>` : ""}</div></div><button class="tab" style="position:absolute;left:auto;right:22px;top:20px"><b>Skip</b></button>`); };
const again = stage(`<div class="scene art">${friendly(look)}</div><div class="talk" style="left:640px;top:70px">${zh("我 wǒ|们 men|一 yì|起 qǐ|练 liàn|功 gōng|吧 ba|！")}<b>Let's practise kung fu together!</b></div><div class="sign now" style="left:50px;top:40px">${zh("黑 hēi|城 chéng")}<b>Dark City, after the story</b></div><button class="btn" style="left:500px;top:680px">${zh("开 kāi|始 shǐ")}<b>Start the fight</b></button>`);
const style = `<style>*{box-sizing:border-box}body{margin:0}.stage-wrap{position:relative!important;width:1180px;height:820px;overflow:hidden}.stage{transform:none!important}
.tell{left:70px;right:70px;bottom:26px;min-height:150px;background:#fff9e8;border:4px solid var(--ink);border-radius:26px;box-shadow:0 7px 0 #43262b55;display:flex;align-items:center;gap:22px;padding:20px 26px}
.tell>*{position:static!important}.tell .line{flex:1;text-align:center}.tell .line .zh{font-size:46px}.tell .line b{font-size:22px;margin-top:4px}.tell .btn{flex:none}.tell .btn.small{padding:16px 18px}
.tell .who-says{position:absolute!important;left:30px;top:-46px;background:#fff9e8;border:4px solid var(--ink);border-radius:16px;padding:2px 16px 5px;text-align:center}.who-says .zh{font-size:22px}.who-says b{font-size:14px}
.teach .two{display:flex;justify-content:center;align-items:flex-end;gap:30px;margin:16px 0 0}.padd{width:310px;height:310px;background:#fffdf4;border:5px solid var(--ink);border-radius:18px}.teach .two i{display:block;font:700 30px Andika}.teach .kingside{display:flex;align-items:flex-end}.his{width:170px;height:170px;background:#fffdf4;border:4px solid #53337a;margin:0 -8px 150px 0}.kingside>svg{width:215px;overflow:visible}.teach{top:44px!important}
.shade{filter:brightness(.62) saturate(.8)}.fixer{left:190px;top:90px;width:800px;background:#fff9e8;border:4px solid var(--ink);border-radius:28px;padding:26px 30px 32px;text-align:center}.fixer>.zh{font-size:40px}.fixer b{display:block;font-size:20px}
.note{position:static!important;display:flex;justify-content:center;align-items:flex-end;gap:12px;background:#fffdf4;border:4px solid #53337a;border-radius:6px 14px 4px 16px;transform:rotate(-1deg);margin:22px 0 18px;padding:18px 14px 22px;box-shadow:0 7px 0 #c9b6e6}.ch{display:inline-block;width:128px;border-radius:18px;padding:4px 0 10px;border:4px dashed transparent}.ch i{display:block;font:700 24px Andika;color:#7a5a9a}.ch u{display:block;text-decoration:none;font:700 100px/1.15 "LXGW WenKai";color:#53337a;transform:rotate(var(--t))}.small .ch{width:104px}.small .ch u{font-size:82px}.dotmark{font:700 70px/1.3 "LXGW WenKai";color:#53337a}
.ch.bad{border-color:#d8432f;background:#fbe0d8}.ch.good{background:#bfe5c4;border:4px solid #4e9a6a}.ch.good u{color:#226a45;transform:none}.fixer .means{font-size:25px;color:#b8322e}.foot{position:static!important;display:flex;justify-content:center;gap:16px;margin-top:20px}.fixer *{position:static!important}.fixer .tian{position:relative!important}.fixer .tian svg{position:absolute!important}.fixer .tian span{position:relative!important}.fixer .tile3::before{display:none}</style>`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = new URL(`.tmp-${Math.random()}.html`, HERE); writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const png = await p.screenshot(); await p.close(); (await import("node:fs")).unlinkSync(file); return png; };
const b64 = async (html) => `<img style="width:100%;border-radius:20px;display:block" src="data:image/png;base64,${(await shoot(html, 1180, 820, 1)).toString("base64")}">`;
const head = (z, e, n) => `<div class="hz" style="background:none;position:static;color:#fff6dc;padding:0;text-align:left;grid-column:1/-1;display:flex;align-items:flex-end;gap:26px">${zh(z).replace('class="zh"', 'class="zh" style="font-size:56px"')}<b style="font-size:32px">${e}</b><b style="font-size:22px;opacity:.8">${n}</b></div>`;
const sheet = (cols, h, body, name, w = 830) => shoot(`<div style="background:#22303a;padding:30px;height:${h}px;display:grid;grid-template-columns:repeat(${cols},1fr);gap:24px;align-content:start">${body}</div>`, cols * w + 40, h, 1.2).then((png) => writeFileSync(new URL(name, HERE), png));

const card = (svg, z, e, note) => `<div style="background:#9bd0bf;border-radius:22px;padding:46px 34px 22px;text-align:center;color:#43262b;font:700 28px Andika">${svg}<div class="hz" style="background:none;position:static;font-size:40px">${zh(z)}</div>${e}<div style="font-size:20px">${note}</div></div>`;
const FRIENDS4 = [[auntie, "阿 ā|姨 yí", "Auntie", "Night Market"], [mouse, "老 lǎo|鼠 shǔ", "Mouse", "Bamboo Island"], [bee, "蜜 mì|蜂 fēng", "Bee", "Flower Street"], [lion, "狮 shī|子 zi", "Lion", "Gold Mountain"]];
const GIFTS4 = [[{ weapon: "candy" }, "糖 táng|葫 hú|芦 lu", "Giant candy stick", "from Auntie"], [{ outfit: "carrot" }, "红 hóng|萝 luó|卜 bo|衣 yī", "Carrot robe", "from Mouse"], [{ cape: "bee" }, "蜜 mì|蜂 fēng|翅 chì|膀 bǎng", "Bee wings", "from Bee"], [{ headband: "lion" }, "狮 shī|子 zi|帽 mào", "Lion hat", "from Lion"]];
await Promise.all([
  sheet(4, 1410, FRIENDS4.map(([d, ...t]) => card(d(), ...t)).join("") + GIFTS4.map(([w, ...t]) => card(hero({ ...look, ...w }), ...t)).join(""), "1-friends.png", 470),
  ...STORY.map(async (s, n) => { const shots = [panel(s, 0), teaching(s, 0, 3), ...(s.teach[1] ? [teaching(s, 1, 9)] : s.at === "market" ? [teaching(s, 0, 9)] : []), ...s.lines.slice(1).map((_, i) => panel(s, i + 1)), ...(s.at === "gold" ? [again] : [])];
    const cols = shots.length > 4 ? 3 : 2; return sheet(cols, cols === 3 ? 1330 : 1330, head(s.zh, s.en, s.place + " opens") + (await Promise.all(shots.map(b64))).join(""), `${n + 2}-${s.at}.png`); }),
]);
await b.close();
