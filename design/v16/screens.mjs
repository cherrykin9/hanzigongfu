// node design/v16/screens.mjs — the sentence game in class (sample content)
import { createRequire } from "node:module";
import { hero, teacher } from "../../src/art/chars.js";
import { mapScene, dojoScene, farLayer, nearLayer, groundTile, coinArt, cloudArt, raysArt, beltArt, ISLANDS, BOSS_BOX, FAR_SIZE, NEAR_SIZE, GROUND_SIZE } from "../../src/art/scenes.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t, c = "") => `<span class="zh ${c}">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const at = (x, y, w, s, c = "", more = "") => `<div class="${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${more}">${s}</div>`;
const btn = (z, e, c = "") => `<button class="btn ${c}">${zh(z)}<b>${e}</b></button>`;
const speaker = (s = 30) => `<svg width="${s}" height="${s * 0.93}" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2" fill="currentColor" d="M3 10H9L16 4V24L9 18H3Z"/><path stroke-width="2.8" d="M20 9Q23 14 20 19M24 5Q30 14 24 23"/></svg>`;
const listen = `<button class="btn small jade">${speaker()}${zh("听 tīng")}<b>Listen</b></button>`;
const coin = `<svg width="34" height="34"><circle stroke="#43262B" stroke-width="2.4" fill="#E8BE4A" cx="17" cy="17" r="14.5"/><rect stroke="#43262B" stroke-width="2.2" fill="#FFF6DC" x="12" y="12" width="10" height="10" rx="1.5"/></svg>`;
const heart = `<svg width="38" height="34"><path stroke="#43262B" stroke-width="2.8" fill="#D8432F" d="M19 31C4 21 3 13 5 8C8 1 16 2 19 9C22 2 30 1 33 8C35 13 34 21 19 31Z"/></svg>`;
const back = (x, y) => `<button class="round" style="left:${x}px;top:${y}px"><svg width="26" height="26"><path stroke="#43262B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M16 4L7 13L16 22"/></svg></button>`;
const grid = (h, s) => `<div class="tian" style="width:${s}px;height:${s}px;font-size:${s * 0.82}px"><svg viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg><span>${h}</span></div>`;
const dots = (d, n) => `<div class="dots">${Array.from({ length: n }, (_, i) => `<span class="dot ${i < d ? "on" : i === d ? "cur" : ""}"></span>`).join("")}</div>`;
const look = { belt: "#FFD23F", outfit: "blue" };
const stage = (body, tint = "") => `<div class="hz stage-wrap ${tint}"><div class="stage" style="left:0;top:0">${body}</div></div>`;
const face = (svg) => svg.replace('viewBox="0 0 240 300"', 'viewBox="22 0 196 196"').replace(' overflow="visible"', "");
const sticker = (svg, s, c = "") => `<div class="sticker ${c}" style="width:${s}px;height:${s}px">${face(svg)}</div>`;

const art = (svg, x, y, w, c = "") => at(x, y, w, svg, "art " + c);
const word = (z, c = "") => `<span class="word ${c}">${z ? zh(z) : ""}</span>`;
const room = (say, en, pose, card) => stage(art(dojoScene(), 0, 0, 1180) + art(teacher(), 10, 322, 320) + art(hero({ ...look, pose }), 940, 480, 220, "mirrored") + at(60, 196, 0, `${zh(say)}<b>${en}</b>`, "talk") + at(310, 80, 600, card, "gap sentence"));
const top = (n) => dots(n, 4) + zh("排 pái|句 jù|子 zi") + "<b>Put the words in order</b>";
const hear = `<button class="btn small jade">${speaker()}${zh("听 tīng")}<b>Listen</b></button>`;

const HEN = "很 hěn", W = "外 wài|面 miàn", R = "热 rè", K = [["这 zhè", "这"], ["朵 duǒ", ""], ["花 huā", ""], ["很 hěn", ""], ["美 měi", ""]].map(([z]) => z);
const line1 = (words, n, c = () => "") => `<div class="order">${Array.from({ length: n }, (_, i) => word(words[i] || "", words[i] ? c(i) : "slot")).map((w, i) => (i === n - 1 ? `<span class="last">${w}<i class="stop">。</i></span>` : w)).join("")}</div>`;
const bank = (words) => `<div class="bank">${words.map(([z, used]) => word(z, used || "")).join("")}</div>`;
const start = room("加 jiā|油 yóu|！", "You can do it!", "idle", top(0) + `<b class="en">It is hot outside.</b>` + line1([], 3) + bank([[HEN], [W], [R]]));
const some = room("加 jiā|油 yóu|！", "You can do it!", "idle", top(1) + `<b class="en">This flower is beautiful.</b>` + line1([K[0], K[1], K[2]], 5) + bank([[K[4]], [K[0], "gone"], [K[3]], [K[2], "gone"], [K[1], "gone"]]));
const wrong = room("再 zài|想 xiǎng|想 xiang|！", "Think again!", "idle", top(1) + `<b class="en">This flower is beautiful.</b>` + line1([K[0], K[1], K[2]], 5, () => "good") + bank([[K[4], "back"], [K[0], "gone"], [K[3], "glow"], [K[2], "gone"], [K[1], "gone"]]) + `<p class="tip2">The first three are right!</p>`);
const right = room("太 tài|棒 bàng|了 le|！", "Well done!", "jump", top(2) + `<b class="en">This flower is beautiful.</b>` + line1(K, 5, () => "good") + `<div class="read">${hear}</div>`);

const page = (body) => `<!doctype html>${["@fontsource/andika/700.css", "lxgw-wenkai-webfont/lxgwwenkai-bold.css"].map((f) => `<link rel=stylesheet href="${F}${f}">`).join("")}<link rel=stylesheet href="${CSS}"><style>*{box-sizing:border-box}body{margin:0}
.mirrored svg{transform:scaleX(-1)}.wide .btn{width:100%}.sticker{border:6px solid #fff;border-radius:50%;background:#bfe0cf;overflow:hidden;box-shadow:0 0 0 3px var(--ink),0 5px 0 3px #43262b55;margin:0 auto;flex:none}.sticker svg{width:100%;height:100%;display:block}.sticker.mini{border-width:2px;box-shadow:0 0 0 2px var(--ink);margin:0 4px 0 0}
.place .sign{position:relative}.newest{position:absolute;left:50%;top:-20px;transform:translateX(-50%);background:#ffd23f;color:var(--ink);border:3px solid var(--ink);border-radius:12px;font:700 15px/22px Andika;padding:0 10px}.sign.now:has(.newest){padding-top:14px}
.bang{font:700 42px/54px Andika;width:54px!important;height:56px;text-align:center;border-radius:50%;background:#ffd23f;border:4px solid var(--ink);box-shadow:0 5px 0 #43262b55}
.quest-talk{padding:44px 30px 46px}.quest-talk .small{font-size:28px}.quest-talk h2{margin:4px 0}.quest-talk h2 .zh{font-size:52px}.quest-talk>b{font-size:21px;line-height:1.35;display:block}.mission{display:flex;align-items:center;gap:18px;text-align:left;border:dashed #d9b97a;border-width:3px 0;margin:18px 0;padding:14px 4px}.mission .sticker{margin:0 6px}.mission b{font-size:17px}.mission p{display:flex;align-items:center;gap:8px;margin:4px 0 0;font-size:19px}
.float{width:98px;height:98px;display:grid;place-items:center;font:700 66px/1 "LXGW WenKai";background:#fff9e8;border:4px solid var(--ink);border-radius:24px;box-shadow:0 7px 0 #c9a25e,0 0 0 7px #fff6}.glow2{background:#ffe48a;box-shadow:0 7px 0 #c9a25e,0 0 0 10px #ffd23f88}
.hunt{gap:16px;padding:10px 20px 10px 12px}.hunt .zh{font-size:24px}.hunt b{font-size:22px}.hunt em{font-style:normal;color:#b8322e;font-size:26px}
.bring{padding:44px 26px 34px}.bring>.zh{font-size:40px;display:block;margin-top:6px}.bring>b{font-size:19px}.bring .tile3::before{display:none}
.won2{margin:14px 0 14px}.result .next{border-top:3px dashed #d9b97a;padding-top:12px;margin-top:12px}.result p{margin:4px 0}.result .earned{margin:6px 0}
.friends{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.friend{text-align:center;background:#fbe9c0;border:3.5px solid var(--ink);border-radius:22px;padding:22px 8px 18px;box-shadow:0 5px 0 #c9a25e}.friend .nm{margin:14px 0 8px}.friend .zh{font-size:34px}.friend b{font-size:19px;display:block}.friend small{font-size:16px;display:block;margin-top:8px}.friend .dot{width:20px;height:20px}.friend.none{background:#e9e5d6}.friend.none .sticker svg{filter:brightness(0);opacity:.35}
.tip{font-size:19px;text-align:center;margin:22px 0 0}.tip i{display:inline-block;width:30px;border-radius:50%;background:#ffd23f;border:3px solid var(--ink);font:700 19px/24px Andika;margin:0 3px}
.gift{display:flex;align-items:center;gap:6px;text-align:left;margin-top:14px}.gift svg{width:74px;display:block}.gift b{font-size:16px!important}.gift small{margin-top:2px!important}.friend.none .gift svg{filter:brightness(0);opacity:.35}
.hud{left:20px;top:20px}.aim{gap:16px}.aim .zh{font-size:26px}.opts{display:grid;gap:10px;margin-top:12px}.opt::before{display:none!important}.ask .tian{margin:10px auto}.small-ask{padding:34px 24px 30px}.small-ask .opt{min-height:0;padding:6px}
.ttl{display:flex;gap:18px;align-items:flex-end;justify-content:center}.ttl b{font-size:21px;line-height:1.5}.chase{display:block!important;text-align:center;padding:10px 30px 20px}.track{position:relative;height:56px;margin:4px 30px 0}.track span{position:absolute;left:0;right:0;top:24px;height:12px;border:3px solid var(--ink);border-radius:9px;background:linear-gradient(90deg,var(--red) 48%,#fff 48%)}.track i{position:absolute;z-index:1;width:56px;height:56px;border:3.5px solid var(--ink);border-radius:50%;background:#bfe0cf;overflow:hidden}.track i svg{width:100%;height:100%;display:block}
.bigbar{gap:12px}.bigbar .bar{width:230px}.bigbar b{font-size:20px}.gap.sentence{padding:26px 24px 34px}.sentence>.zh{font-size:36px}.sentence .en{font-size:25px;margin:22px 0 0!important;color:#b8322e}
.order{display:flex;flex-wrap:wrap;justify-content:center;align-items:flex-end;gap:10px;min-height:112px;margin:18px 0 26px;padding:16px 8px 18px;border:dashed #d9b97a;border-width:3px 0}.last{position:relative;display:inline-flex}.stop{position:absolute;left:100%;bottom:6px;margin-left:4px;font:400 44px/1 "LXGW WenKai";font-style:normal}
.word{display:inline-grid;place-items:center;box-sizing:border-box;min-width:88px;height:98px;padding:4px 14px 8px;background:#fbe9c0;border:3.5px solid var(--ink);border-radius:18px;box-shadow:0 5px 0 #c9a25e}.word .zh{font-size:44px}
.word.slot{background:none;border:3px dashed #c9a25e;box-shadow:none}.word.gone{visibility:hidden}.word.good{background:#bfe5c4;box-shadow:0 5px 0 #4e9a6a}.word.glow{background:#ffd977;outline:5px solid var(--red);outline-offset:2px}.word.back{transform:rotate(-5deg)}
.bank{display:flex;flex-wrap:wrap;justify-content:center;gap:14px}.tip2{font-size:20px;margin:20px 0 0}.read{margin-top:6px}</style><body>${body}`;
const b = await chromium.launch(), shots = [];
const shoot = async (html, w, h, scale, path) => {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(html)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  const shot = (await p.screenshot({ path })).toString("base64"); await p.close(); return shot;
};
for (const [n, body] of [["1 · The English, and mixed-up words", start], ["2 · Tap them in order", some], ["3 · A miss: the right ones stay, and the next one glows", wrong], ["4 · Right! The voice reads it all", right]]) shots.push([n, await shoot(body, 1180, 820, 1.3)]);
await shoot(`<div style="background:#22303a;padding:30px;display:grid;grid-template-columns:repeat(2,1fr);gap:26px 30px;font:700 28px Andika;color:#fff6dc">${shots.map(([n, s]) => `<div>${n}<img style="display:block;width:100%;border-radius:22px;margin-top:10px" src="data:image/png;base64,${s}"></div>`).join("")}</div>`, 1700, 1290, 1.3, new URL("sentence.png", HERE).pathname);
await b.close();
