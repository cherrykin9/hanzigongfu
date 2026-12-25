// node design/v12/screens.mjs — pets to choose from, and how one would look in the game
import { createRequire } from "node:module";
import { writeFileSync, unlinkSync } from "node:fs";
import { PETS } from "../../src/art/pets.js";
import { hero, jiangshi } from "../../src/art/chars.js";
import { villageScene, dojoScene } from "../../src/art/scenes.js";
import { EGG, glow, place, stand, svg } from "../../src/art/story.js";
import { INK, shape, flat, ell, line, path, use, cloud } from "../../src/art/kit.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url), CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t) => `<span class="zh">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const look = { belt: "#86D145", outfit: "blue" };
const style = `<style>*{box-sizing:border-box}body{margin:0;background:#22303a}.f{position:relative!important;width:1180px;height:820px;overflow:hidden;border-radius:24px}.f .stage{left:0;top:0;transform:none}.svgart svg{display:block}
.pets{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}.pet{background:#fbe9c0;border:4px solid var(--ink);border-radius:26px;box-shadow:0 7px 0 #c9a25e;text-align:center;padding:14px 10px 16px}.pet .two{display:flex;justify-content:center}.pet .zh{font-size:44px}.pet b{font-size:24px}
.cap{color:#fff6dc;font:700 30px Andika;margin:0 0 14px}</style>`;
const b = await chromium.launch();
const shoot = async (name, html, w, h) => { const p = await b.newPage({ viewport: { width: w, height: h } }), file = new URL(`.tmp-${name}.html`, HERE);
  writeFileSync(file, `<meta charset="utf-8"><link rel="stylesheet" href="${F}@fontsource/andika/700.css"><link rel="stylesheet" href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel="stylesheet" href="${CSS}">${style}${html}`);
  await p.goto(file.href); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400); await p.screenshot({ path: new URL(`${name}.png`, HERE).pathname, fullPage: true }); unlinkSync(file); };
const size = (s, w) => `<div style="width:${w}px">${s}</div>`;
const pet = (id, mood) => PETS.find((p) => p.id === id).draw(mood);
const frame = (cap, art, ui = "") => `<div><p class="cap">${cap}</p><div class="hz stage-wrap f"><div class="stage"><div class="scene art">${svg(art)}</div>${ui}</div></div></div>`;
// the egg breaks: bottom half in the nest, top half flying off
const half = (x, y, s, top) => `<g transform="translate(${x} ${y}) rotate(${top ? 24 : 0}) scale(${s})"><clipPath id="h${top ? 1 : 0}"><path d="${top ? "M-120 -130 H120 V10 L52 -14 L26 12 L0 -14 L-26 12 L-52 -14 L-120 10 Z" : "M-120 130 H120 V10 L52 -14 L26 12 L0 -14 L-26 12 L-52 -14 L-120 10 Z"}"/></clipPath><g clip-path="url(#h${top ? 1 : 0})">${shape(EGG, "#FFF3D0", flat("M78 -100 V98 H-20 C40 80 62 20 40 -60 Z", "#F3D9A0", 0.8) + ell(-46, -34, 15, 15, "#7FC0B0") + ell(44, 52, 17, 17, "#7FC0B0") + ell(-34, 66, 11, 11, "#7FC0B0"), 4)}</g>${line("M-77 -4 L-52 -14 L-26 12 L0 -14 L26 12 L52 -14 L77 -4", INK, 4)}</g>`;
const star = (x, y, s) => path(`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`, "#FFF6DC", "#E8BE4A", 3);
const tell = (who, en, t, e) => `<div class="tell"><div class="who-says">${zh(who)}<b>${en}</b></div><div class="line">${zh(t)}<b>${e}</b></div><button class="btn">${zh("下 xià|一 yí|个 gè")}<b>Next</b></button></div>`;
await Promise.all([
  shoot("pets", `<div class="hz" style="background:none;position:static;padding:34px;text-align:center"><div class="pets">${PETS.map((p) => `<div class="pet"><div class="two">${size(p.draw("idle"), 230)}${size(p.draw("happy"), 230)}</div>${zh(p.zh)}<b>${p.en}</b></div>`).join("")}</div></div>`, 1620, 1000),
  shoot("in-game", `<div style="padding:30px;display:grid;grid-template-columns:1180px 1180px;gap:30px">
  ${frame("1. Book 1B opens: the egg hatches", place(villageScene("home")) + glow(620, 380, 330) + stand(hero(look), 250, 612, 300, true) + use(pet("dragon", "happy"), 480, 215, 280) + half(620, 520, 1.5, false) + half(860, 260, 1.1, true) + star(440, 250, 30) + star(760, 150, 24) + star(480, 140, 18), tell("我 wǒ", "Me", "你 nǐ|好 hǎo|，|小 xiǎo|龙 lóng|！", "Hello, little dragon!"))}
  ${frame("2. It follows him in adventures and cheers when he is right", place(villageScene("bamboo"), 20) + stand(hero({ ...look, pose: "walkA" }), 470, 700, 230, true) + stand(pet("dragon", "idle"), 270, 700, 130) + stand(jiangshi(), 940, 700, 220) , "")}
  ${frame("3. It grows as he learns more characters", dojoScene({ lanterns: false }) + [[210, 130, "小 xiǎo", "Small"], [520, 220, "大 dà", "Big"], [900, 330, "很 hěn|大 dà", "Very big"]].map(([x, w]) => stand(pet("dragon", w > 300 ? "happy" : "idle"), x, 640, w)).join(""), [[210, "小 xiǎo", "Small"], [520, "大 dà", "Big"], [900, "很 hěn|大 dà", "Very big"]].map(([x, z, e]) => `<div class="sign" style="left:${x - 80}px;top:690px;width:160px">${zh(z)}<b>${e}</b></div>`).join(""))}
  ${frame("4. All six side by side with him", place(villageScene("flower"), 40) + stand(hero(look), 590, 690, 300) + PETS.map((p, i) => stand(p.draw(i % 2 ? "happy" : "idle"), [100, 250, 390, 790, 930, 1080][i], 690, 150)).join(""))}
  </div>`, 2450, 1810),
]);
await b.close();
