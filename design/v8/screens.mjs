// node design/v8/screens.mjs — the last old-style screens in the new look (sample content)
import { createRequire } from "node:module";
import { hero, teacher } from "../../src/art/chars.js";
import { dojoScene, farLayer, cloudArt } from "../../src/art/scenes.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url);
const CSS = new URL("../../src/game/game.css", HERE).href;
const zh = (t, c = "") => `<span class="zh ${c}">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const at = (x, y, w, s, c = "") => `<div class="${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px` : ""}">${s}</div>`;
const btn = (z, e, c = "") => `<button class="btn ${c}">${zh(z)}<b>${e}</b></button>`;
const speaker = `<svg width="74" height="70" viewBox="0 0 30 28" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="2" fill="currentColor" d="M3 10H9L16 4V24L9 18H3Z"/><path stroke-width="2.8" d="M20 9Q23 14 20 19M24 5Q30 14 24 23"/></svg>`;
const grid = (h, s) => `<div class="tian" style="width:${s}px;height:${s}px;font-size:${s * 0.82}px"><svg viewBox="0 0 100 100"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100"/></svg><span>${h}</span></div>`;
const dots = (d, n) => `<div class="dots">${Array.from({ length: n }, (_, i) => `<span class="dot ${i < d ? "on" : i === d ? "cur" : ""}"></span>`).join("")}</div>`;
const look = { belt: "#FFD23F", outfit: "blue", cape: "red" };

// --- door screens: Family Code and the parents' check. They flow, so they fit an upright phone and a sideways iPad.
const door = (who, body) => `<div class="hz door"><div class="art sky">${farLayer()}</div><div class="who2"><div class="name">${zh("汉 hàn|字 zì|功 gōng|夫 fu")}</div><div class="stand"><div class="art c">${cloudArt()}</div><div class="art k">${who}</div></div></div><div class="scroll">${body}</div></div>`;
const kid = hero({ ...look, pose: "jump" });
const welcome = door(kid, `${zh("欢 huān|迎 yíng|！")}<b>Welcome!</b><p>A Family Code keeps his progress the same on every device.</p>${btn("新 xīn|的 de", "Make a new code", "big")}${btn("我 wǒ|有 yǒu", "I have a code", "jade")}`);
const code = door(kid, `${zh("我 wǒ|们 men|的 de|家 jiā")}<b>Your Family Code</b><div class="code">${[..."K7P2XQ"].map((c) => `<i>${c}</i>`).join("")}</div><p>Write it down. Type it on your phone later to see his progress there.</p>${btn("开 kāi|始 shǐ", "Start training", "big")}`);
const enter = door(kid, `${zh("我 wǒ|们 men|的 de|家 jiā")}<b>Type your Family Code</b><input value="K7P2" ><p>It is in the parent dashboard on his iPad, under Settings.</p>${btn("开 kāi|始 shǐ", "Continue", "big")}<button class="mute">Back</button>`);
const gate = door(teacher(), `${zh("爸 bà|妈 mā|请 qǐng|进 jìn")}<b>Parents only</b><p class="sum">7 × 8 = ?</p><input value="56"><br>${btn("进 jìn|去 qù", "Enter", "big")}<button class="mute">Back to the game</button>`);

// --- mini-games, in class
const room = (body) => `<div class="hz stage-wrap"><div class="stage" style="left:0;top:0"><div class="scene art">${dojoScene()}</div>${at(60, 322, 320, teacher(), "art")}${at(925, 480, 220, hero(look), "art mirrored")}${at(90, 196, 0, `${zh("加 jiā|油 yóu|！")}<b>You can do it!</b>`, "talk")}${body}</div></div>`;
const listen = room(at(390, 80, 520, `${dots(2, 6)}${zh("听 tīng|一 yì|听 tīng")}<b>Which one did you hear?</b><button class="btn jade ear">${speaker}<b>Hear it again</b></button><div class="tiles3">${["雨", "鱼", "牙"].map((h) => `<button class="tile3">${grid(h, 108)}</button>`).join("")}</div>`, "gap"));
const fast = room(at(390, 60, 520, `${dots(3, 6)}${zh("快 kuài|！|快 kuài|！")}<b>Quick! What does it mean?</b><div class="clock"><i style="width:64%"></i></div><div class="mid">${grid("山", 190)}</div><div class="opts"><button class="opt">mountain</button><button class="opt">sheep</button><button class="opt">knife</button></div>`, "gap"));
const L = [["鱼", "done"], ["山", "sel"], ["雨", ""], ["牙", ""], ["五", ""], ["耳", "done"]], R = [["ear", "done"], ["rain", ""], ["fish", "done"], ["mountain", ""], ["tooth", ""], ["five", ""]];
const match = room(at(390, 50, 520, `${dots(2, 6)}${zh("找 zhǎo|朋 péng|友 you")}<b>Tap a character, then what it means</b><div class="pairs">${L.map(([h, s], i) => `<button class="opt ${s}"><span class="zh">${h}</span></button><button class="opt ${R[i][1]}">${R[i][0]}</button>`).join("")}</div>`, "gap"));

const page = (body) => `<!doctype html>${["@fontsource/andika/400.css", "@fontsource/andika/700.css", "lxgw-wenkai-webfont/lxgwwenkai-bold.css"].map((f) => `<link rel=stylesheet href="${F}${f}">`).join("")}<link rel=stylesheet href="${CSS}"><style>*{box-sizing:border-box}body{margin:0}
.stage .scroll,.gap{box-sizing:border-box}
.door{position:fixed;inset:0;overflow:auto;display:flex;flex-wrap:wrap;align-items:center;align-content:center;justify-content:center;gap:12px 70px;padding:20px;background:#9bd0bf}
.door .sky{position:fixed;left:50%;top:0;height:100vh;width:calc(100vh*2.805);transform:translateX(-50%)}
.who2{position:relative;text-align:center}.name .zh{font-size:clamp(54px,8vw,84px);color:var(--cream);-webkit-text-stroke:11px var(--ink);paint-order:stroke fill}.name rt{-webkit-text-stroke:7px var(--ink);paint-order:stroke fill}
.stand{position:relative;width:min(300px,36vh);margin:0 auto;aspect-ratio:1/1.12}.stand .k{position:absolute;left:11%;width:78%;top:0}.stand .c{position:absolute;left:-12%;width:124%;bottom:-2%}
.door .scroll{position:relative;width:min(400px,calc(100vw - 72px));padding:34px 24px 36px}.door .scroll>.zh{font-size:40px}.door .scroll>b{font-size:23px}.door p{font-size:17px;line-height:1.45;margin:10px 0 18px;font-weight:400}.door .btn{width:100%;margin-top:4px}.door .btn+.btn{margin-top:18px}
.door input{width:100%;height:70px;margin-top:16px;border:4px solid var(--ink);border-radius:18px;background:#fff;text-align:center;font:700 34px Andika;letter-spacing:.14em;color:var(--ink);text-transform:uppercase}.door .sum{font-size:40px;font-weight:700;margin:10px 0 0}.door .sum+input{margin:8px 0 18px}
@media(max-aspect-ratio:1/1){.door{gap:18px;align-content:center}.name .zh{font-size:50px;-webkit-text-stroke-width:8px}.name rt{-webkit-text-stroke-width:5px}.stand{width:150px}.door .scroll{padding:38px 22px 42px}.door .scroll>.zh{font-size:32px}.door .scroll>b{font-size:20px}.door p{font-size:16px;margin:6px 0 12px}.door .btn .zh{font-size:28px}.door .btn b{font-size:17px}.door .btn{padding:7px 20px}.door .btn+.btn{margin-top:14px}.door input{height:60px}.door .sum{font-size:34px}.mute{margin-top:8px}}
.opt::before,.tile3::before{display:none}
.code{display:flex;gap:6px;justify-content:center;margin:16px 0 4px}.code i{font:700 32px/58px Andika;width:46px;background:#fbe9c0;border:3.5px solid var(--ink);border-radius:12px;box-shadow:0 4px 0 #c9a25e}
.gap .ear{margin:16px auto 22px}.clock{height:20px;border:3px solid var(--ink);border-radius:12px;background:#fff;overflow:hidden;margin:12px 0}.clock i{display:block;height:100%;background:#e8be4a}.mid{display:flex;justify-content:center}
.pairs{display:grid;grid-template-columns:1fr 1fr;gap:11px 22px;margin-top:16px}.pairs .opt{padding:4px;min-height:74px;font-size:22px!important}.pairs .zh{font-size:46px;padding:0}.pairs .sel{background:#ffd23f;box-shadow:0 5px 0 #9a6a1e;outline:4px solid var(--red)}.pairs .done{background:#bfe5c4;box-shadow:none;opacity:.55}
</style><body>${body}`;
const b = await chromium.launch();
await Promise.all([["phone-welcome", welcome, 1], ["phone-code", code, 1], ["phone-enter", enter, 1], ["phone-parents", gate, 1], ["ipad-welcome", welcome], ["ipad-parents", gate], ["listening", listen], ["lightning", fast], ["match", match]].map(async ([n, body, phone]) => {
  const p = await b.newPage({ viewport: phone ? { width: 390, height: 780 } : { width: 1180, height: 820 }, deviceScaleFactor: 1.5 });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(body)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: new URL(n + ".png", HERE).pathname });
}));
await b.close();
