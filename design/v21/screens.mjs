// node design/v21/screens.mjs — the daily red packet, sentences for a villager, and a pet to play with
import { createRequire } from "node:module";
import { writeFileSync, unlinkSync } from "node:fs";
import { hero, FRIENDS } from "../../src/art/chars.js";
import { dojoScene, villageScene, mapScene, raysArt, ISLANDS } from "../../src/art/scenes.js";
import { petOf } from "../../src/art/pets.js";
import { ell, path, shape, line, INK } from "../../src/art/kit.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t) => `<span class="zh">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const look = { belt: "#3A9464", outfit: "blue", headband: "tiger" };
const stage = (body) => `<div class="hz stage-wrap"><div class="stage city" style="left:0;top:0">${body}</div></div>`;
const scene = (art, dim = "") => `<div class="scene art" style="${dim}">${art}</div>`;
const art = (s, l, t, w, more = "") => `<div class="art" style="left:${l}px;top:${t}px;width:${w}px;${more}">${s}</div>`;
const heart = (on, w = 32) => `<svg width="${w}" height="${w * 0.9}" viewBox="0 0 38 34"><path stroke="#43262B" stroke-width="2.8" fill="${on ? "#D8432F" : "#D9CDB8"}" d="M19 31C4 21 3 13 5 8C8 1 16 2 19 9C22 2 30 1 33 8C35 13 34 21 19 31Z"/></svg>`;
const back = `<button class="round" style="left:20px;top:20px"><svg width="26" height="26" viewBox="0 0 26 26"><path stroke="#43262B" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round" d="M16 4L7 13L16 22"/></svg></button>`;
const ear = `<svg width="30" height="28" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2" fill="currentColor" d="M3 10H9L16 4V24L9 18H3Z"/><path stroke-width="2.8" d="M20 9Q23 14 20 19M24 5Q30 14 24 23"/></svg>`;
const listen = `<div class="hear"><button class="btn small jade">${ear}${zh("听 tīng")}<b>Listen</b></button></div>`;
const coin = (w = 30) => `<svg width="${w}" height="${w}" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14.5" fill="#E9B839" stroke="#43262B" stroke-width="3"/><rect x="12.5" y="12.5" width="9" height="9" rx="1.5" fill="#FFF4D8" stroke="#43262B" stroke-width="2.2"/></svg>`;
const dim = `<div class="dim" style="inset:0"></div>`;

// --- the daily red packet
const packet = (state, w) => `<svg viewBox="-60 -80 120 160" width="${w}" overflow="visible">${state === "open"
  ? path("M-46 -34 L0 -72 L46 -34 V68 Q46 74 40 74 H-40 Q-46 74 -46 68 Z", "#A8281F", INK, 5) + `<g transform="translate(0 -44)">${[-20, 20, 0].map((x, i) => `<circle cx="${x}" cy="${i === 2 ? -8 : 0}" r="19" fill="#FFD23F" stroke="${INK}" stroke-width="4"/><rect x="${x - 6}" y="${i === 2 ? -14 : -6}" width="12" height="12" rx="2" fill="#FFF4D8" stroke="${INK}" stroke-width="3"/>`).join("")}</g>` + path("M-46 -34 Q0 6 46 -34 V68 Q46 74 40 74 H-40 Q-46 74 -46 68 Z", "#D8432F", INK, 5)
  : path("M-46 -72 H46 V68 Q46 74 40 74 H-40 Q-46 74 -46 68 V-72 Z", state === "today" ? "#D8432F" : "#C98B78", INK, 5) + path("M-46 -72 H46 V-44 Q0 -6 -46 -44 Z", state === "today" ? "#A8281F" : "#B0705E", INK, 4)}
  <circle cy="${state === "open" ? 14 : -20}" r="17" fill="#FFD23F" stroke="${INK}" stroke-width="4"/><text y="${state === "open" ? 21 : -13}" text-anchor="middle" font-size="21" font-weight="700" fill="${INK}" font-family="LXGW WenKai">金</text></svg>`;
const DAYS = [50, 60, 70, 80, 90, 100, 200];
const gifts = (today, opened) => `<div class="days">${DAYS.map((n, i) => { const past = i < today, now = i === today; return `<div class="${now ? "now" : past ? "past" : ""}${i === 6 ? " last" : ""}"><b>Day ${i + 1}</b>${packet(past || (now && opened) ? "open" : now ? "today" : "shut", i === 6 ? 92 : 74)}<em>${coin(24)}${n}</em>${past || (now && opened) ? "<u>✓</u>" : ""}</div>`; }).join("")}</div>`;
const mapArt = mapScene([1, 1, 1, 0], "<svg viewBox='0 0 240 300'></svg>", 2);
const bonus = (opened) => stage(scene(mapArt) + dim + (opened ? art(raysArt(), -360, -500, 1900, "opacity:.5") : "") + `<div class="case gift-case" style="left:70px;top:${opened ? 96 : 120}px;width:1040px">${zh(opened ? "七 qī|十 shí|金 jīn|！" : "今 jīn|天 tiān|的 de|红 hóng|包 bāo")}<b>${opened ? "+70 Jin" : "Today's red packet"}</b>${gifts(2, opened)}
  <div class="rowx">${opened ? `<button class="btn">${zh("谢 xiè|谢 xie|！")}<b>Thank you!</b></button>` : `<button class="btn big">${zh("打 dǎ|开 kāi")}<b>Open it</b></button>`}</div><p>${opened ? "Come back tomorrow for 80." : "Miss a day? You carry on where you stopped."}</p></div>`);

// --- sentences for a villager
const word = (z, cls = "") => `<button class="word ${cls}">${z ? zh(z) : ""}</button>`;
const crane = FRIENDS.cloud(), wind = path("M20 60 Q120 10 200 50 T380 40 M60 110 Q160 70 250 104 T400 92", "none", "#fff", 9, 'stroke-linecap="round" opacity=".7"');
const plea = stage(scene(villageScene("cloud")) + art(crane, 50, 352, 285) + art(hero(look), 908, 396, 250, "transform:scaleX(-1)") + back + `<div class="scroll plea2" style="left:350px;top:104px;width:510px">${zh("白 bái|鸟 niǎo")}${zh("风 fēng|来 lái|了 le|，|我 wǒ|的 de|话 huà|乱 luàn|了 le|！")}<b>The wind mixed up my words! Can you put 3 sentences in order?</b><div class="prize"><div>You get</div><div>${coin()} 45 Jin</div></div><div class="rowx"><button class="btn big">${zh("好 hǎo|！")}<b>I will help!</b></button><button class="btn small jade">${ear}${zh("听 tīng")}<b>Listen</b></button></div></div>`);
const sentence = (done) => stage(scene(villageScene("cloud")) + art(crane, 20, 400, 240) + art(hero({ ...look, ...(done && { pose: "jump" }) }), 940, 430, 220, "transform:scaleX(-1)") + back +
  (done ? `<div class="talk" style="left:30px;top:270px">${zh("谢 xiè|谢 xie|你 nǐ|！")}<b>Thank you!</b></div>` : `<svg style="position:absolute;left:380px;top:560px" width="420" height="140">${wind}</svg>`) +
  `<div class="scroll gap order" style="left:262px;top:96px;width:660px"><div class="dots3">${[0, 1, 2].map((i) => `<i class="${i < (done ? 2 : 1) ? "on" : i === 1 && !done ? "now" : ""}"></i>`).join("")}</div>${zh("排 pái|句 jù|子 zi")}<b>Put the words in order</b><b class="en">The little bird flies in the sky.</b>
  <div class="made">${done ? ["小 xiǎo|鸟 niǎo", "在 zài", "天 tiān|上 shàng", "飞 fēi"].map((w) => word(w, "good")).join("") : word("小 xiǎo|鸟 niǎo") + word("在 zài") + word("", "slot") + word("", "slot")}</div>
  ${done ? `<div class="rowx">${`<button class="btn small jade">${ear}${zh("听 tīng")}<b>Listen</b></button>`}<button class="btn small">${zh("下 xià|一 yí|个 gè")}<b>Next</b></button></div>` : `<div class="bank blown">${word("飞 fēi")}${word("天 tiān|上 shàng")}</div>`}</div>`);

// --- the pet
const dragon = petOf({ id: "dragon" }).draw;
const FOOD = {
  fish: shape("M-52 0 Q-14 -40 34 0 Q-14 40 -52 0 Z", "#6FB6D8", "", 4) + shape("M30 0 L62 -26 V26 Z", "#4C93B8", "", 4) + ell(-30, -6, 5, 5, INK) + line("M-8 -18 Q2 0 -8 18", INK, 3),
  egg: shape("M0 -44 C28 -44 40 14 34 26 C26 46 -26 46 -34 26 C-40 14 -28 -44 0 -44 Z", "#FFF4DE", "", 4) + ell(-12, -14, 7, 11, "#fff"),
  melon: shape("M-56 -18 A56 56 0 0 0 56 -18 Z", "#3F9A5C", "", 4) + shape("M-43 -18 A43 43 0 0 0 43 -18 Z", "#E8574A", "", 3) + [[-20, -4], [0, 6], [20, -4]].map(([x, y]) => ell(x, y, 3.4, 5.5, INK)).join(""),
};
const food = (f, w) => `<svg viewBox="-70 -60 140 120" width="${w}" overflow="visible">${FOOD[f]}</svg>`;
const heartsUp = [[330, 270, 40], [400, 220, 30], [262, 230, 28]].map(([x, y, w]) => `<div style="position:absolute;left:${x}px;top:${y}px">${heart(1, w)}</div>`).join("");
const petRoom = (body) => stage(scene(dojoScene({ lanterns: false })) + back + `<div class="sign now" style="left:104px;top:14px">${zh("花 huā|花 hua")}<b>Huāhua · my little dragon</b></div>` + body);
const tabs = (on) => `<div class="ptabs">${[["吃 chī", "Eat"], ["玩 wán", "Tricks"], ["名 míng|字 zi", "Name"], ["长 zhǎng|大 dà", "Growing"]].map(([z, e], i) => `<button class="tab ${i === on ? "on" : ""}">${zh(z)}<b>${e}</b></button>`).join("")}</div>`;
const eat = petRoom(art(dragon("idle"), 150, 300, 330) + `<div class="talk" style="left:170px;top:150px">${zh("我 wǒ|想 xiǎng|吃 chī|鱼 yú|！")}<b class="hide">?</b></div>` + `<div class="case petcase" style="left:570px;top:110px;width:560px">${tabs(0)}${zh("它 tā|想 xiǎng|吃 chī|什 shén|么 me|？")}<b>What does it want to eat?</b><div class="foods">${["egg", "fish", "melon"].map((f) => `<button>${food(f, 132)}</button>`).join("")}</div><button class="btn small jade" style="margin:0 auto;display:flex">${ear}${zh("听 tīng")}<b>Hear it</b></button><p>Read what it says, then tap the food. Three meals a day.</p></div>`);
const fed = petRoom(art(dragon("happy"), 150, 290, 330) + heartsUp + `<div style="position:absolute;left:440px;top:560px">${food("fish", 120)}</div><div class="talk" style="left:90px;top:130px">${zh("好 hǎo|吃 chī|！")}<b>Yummy!</b></div>` + `<div class="case petcase" style="left:570px;top:110px;width:560px">${tabs(0)}${zh("鱼 yú")}<b>fish</b><div class="foods one">${`<button class="good">${food("fish", 150)}</button>`}</div><div class="meals">${[1, 1, 0].map((n) => `<i class="${n ? "on" : ""}"></i>`).join("")}</div><p>One more meal today.</p><button class="btn" style="margin:0 auto">${zh("再 zài|来 lái|！")}<b>Again!</b></button></div>`);
const TRICKS = [["坐 zuò", "sit", 1], ["笑 xiào", "laugh", 1], ["跑 pǎo", "run", 1], ["飞 fēi", "fly", 1], ["唱 chàng", "sing", 1], ["叫 jiào", "call", 0], ["跳 tiào", "jump", 0], ["睡 shuì", "sleep", 0], ["爬 pá", "climb", 0]];
const note = (x, y, s) => `<svg style="position:absolute;left:${x}px;top:${y}px" width="${s}" height="${s * 1.2}" viewBox="0 0 50 60"><path d="M18 46V10L42 4V40" fill="none" stroke="${INK}" stroke-width="6"/><ellipse cx="12" cy="47" rx="10" ry="8" fill="${INK}"/><ellipse cx="36" cy="41" rx="10" ry="8" fill="${INK}"/></svg>`;
const tricks = petRoom(art(dragon("happy"), 150, 290, 330) + note(440, 250, 56) + note(500, 190, 42) + note(120, 230, 46) + `<div class="talk" style="left:180px;top:140px">${zh("啦 lā|啦 la|啦 la|！")}<b>La la la!</b></div>` + `<div class="case petcase" style="left:570px;top:110px;width:560px">${tabs(1)}<b>Tap a word and it does it</b><div class="tricks">${TRICKS.map(([z, e, ok], i) => `<button class="${i === 4 ? "used" : ok ? "" : "shut"}">${zh(ok ? z : "？")}<b>${ok ? e : "Learn " + z.split(" ")[0]}</b></button>`).join("")}</div><p>Learn the character, and it learns the trick.</p></div>`);
const pmap = (() => { const [x, y] = ISLANDS[2].hero; return stage(scene(mapArt) + art(hero(look), x, y, 128) + art(dragon("happy"), x + 104, y + 62, 82) + `<div class="talk bigt" style="left:${x + 40}px;top:${y - 82}px">${zh("你 nǐ|好 hǎo|！|我 wǒ|想 xiǎng|吃 chī|蛋 dàn|。")}<b>Tap it to feed it</b></div>` + `<div class="zoom"></div>`); })();
const style = `<style>*{box-sizing:border-box}body{margin:0}.stage-wrap{position:relative!important;width:1180px;height:820px;overflow:hidden}.stage{transform:none!important}.stage>.case,.stage>.scroll,.stage>.sign,.stage>.talk{position:absolute}
.rowx{display:flex;justify-content:center;align-items:center;gap:18px;margin-top:16px}.rowx .btn,.petcase .btn{position:static!important}
.gift-case{text-align:center;padding:26px 26px 22px}.gift-case>.zh{font-size:44px}.gift-case>b{display:block;font-size:26px}.gift-case p{font-size:18px;margin:14px 0 0}.days{display:flex;justify-content:center;gap:12px;margin:20px 0 6px;align-items:stretch}.days>div{position:relative;width:126px;padding:10px 4px 12px;border:3.5px solid var(--ink);border-radius:20px;background:#fbe9c0}.days .last{width:154px;background:#ffe08a}.days .now{background:#fff;outline:6px solid #ffb300;transform:translateY(-8px)}.days .past{opacity:.72}.days b{display:block;font-size:17px;margin-bottom:8px}.days em{display:flex;justify-content:center;align-items:center;gap:6px;font:700 24px Andika;margin-top:6px}.days u{position:absolute;right:-9px;top:-13px;width:34px;height:34px;border-radius:50%;background:#3a9464;color:#fff;border:3px solid var(--ink);text-decoration:none;font:700 20px/28px Andika}
.plea2{text-align:center;padding:34px 30px 38px}.plea2 .zh{font-size:36px;display:block}.plea2 .zh:first-child{font-size:25px}.plea2>b{display:block;font-size:20px;margin-top:6px}.prize{border:dashed #d9b97a;border-width:3px 0;margin:18px 0;padding:14px;font:700 21px Andika;display:flex;justify-content:center;gap:16px;align-items:center}.prize svg{vertical-align:middle}.prize b{font-size:24px}
.order{text-align:center;padding:28px 24px 34px}.order>b{display:block}.dots3{display:flex;justify-content:center;gap:8px;margin-bottom:8px}.dots3 i,.meals i{width:22px;height:22px;border-radius:50%;border:3px solid var(--ink);background:#fff}.dots3 .on,.meals .on{background:#3a9464}.dots3 .now{background:#ffd23f}.blown .word:nth-child(1){transform:rotate(-9deg)}.blown .word:nth-child(2){transform:rotate(7deg)}.word{font:inherit;color:inherit}
.talk{font-size:18px}.talk .zh{font-size:32px}.talk .hide{display:none}.petcase{text-align:center;padding:20px 24px 24px}.petcase>.zh{font-size:36px}.petcase>b{display:block;font-size:21px}.petcase p{font-size:17px;margin:16px 0 0}.petcase>.btn{display:block;width:max-content}.ptabs{display:flex;justify-content:center;gap:10px;margin-bottom:20px}.ptabs .tab{position:static!important;padding:4px 14px 8px}.ptabs .zh{font-size:22px}.ptabs b{display:block;font-size:15px}
.foods{display:flex;justify-content:center;gap:16px;margin:22px 0}.foods button{width:158px;height:158px;border:4px solid var(--ink);border-radius:22px;background:#fbe9c0;display:grid;place-items:center;box-shadow:0 5px 0 #c9a25e;padding:0}.foods .good{background:#bfe5c4;width:200px;height:190px}.meals{display:flex;justify-content:center;gap:10px}.meals+p{margin:8px 0 18px}
.tricks{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:16px}.tricks button{height:112px;border:3.5px solid var(--ink);border-radius:18px;background:#fbe9c0;box-shadow:0 4px 0 #c9a25e;padding:4px;color:inherit}.tricks .zh{font-size:40px}.tricks b{display:block;font:700 16px Andika}.tricks .used{background:#bfe5c4}.tricks .shut{opacity:.55;background:#d9cdb8}</style>`;
const b = await chromium.launch();
const shoot = async (html, w, h, scale) => { const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  const file = new URL(`.tmp-${Math.random()}.html`, HERE); writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); const png = await p.screenshot(); await p.close(); unlinkSync(file); return png; };
const sheet = async (name, title, list) => {
  const cells = await Promise.all(list.map(async ([html, cap]) => `<figure><img src="data:image/png;base64,${(await shoot(html, 1180, 820, 1)).toString("base64")}"><figcaption>${cap}</figcaption></figure>`));
  const rows = Math.ceil(list.length / 2);
  writeFileSync(new URL(name, HERE), await shoot(`<style>body{background:#f3e6c8;padding:34px;font-family:Andika;color:#43262b}h1{font:700 34px Andika;margin:0 0 22px}main{display:grid;grid-template-columns:1fr 1fr;gap:26px}figure{margin:0}img{width:100%;display:block;border-radius:18px}figcaption{font:700 21px Andika;margin-top:10px}</style><h1>${title}</h1><main>${cells.join("")}</main>`, 1500, 34 * 2 + 70 + rows * 540, 1.4));
};
await Promise.all([
  sheet("1-daily.png", "A red packet every day", [[bonus(false), "The first time he opens the game each day"], [bonus(true), "He taps it and gets his Jin"]]),
  sheet("2-sentences.png", "Sentences for the villagers", [[plea, "A new kind of request"], [sentence(false), "Three sentences to put in order"], [sentence(true), "The villager says each one aloud"]]),
  sheet("3-pet.png", "More to do with the pet", [[pmap, "On the map it says what it would like"], [eat, "Eat: read what it wants, tap the food"], [fed, "It eats, and says thank you"], [tricks, "Tricks: tap a character, it does it"]]),
]);
await b.close();
