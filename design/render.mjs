// Renders the character sheet: node design/render.mjs
import { createRequire } from "node:module";
import * as A from "../src/art.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const card = (svg, name, note) => `<figure>${svg}<b>${name}</b><span>${note}</span></figure>`;
const row = (title, cards) => `<h2>${title}</h2><div>${cards.join("")}</div>`;
const html = `<meta charset="utf-8"><style>
body{margin:0;padding:28px;width:1144px;font-family:ui-rounded,system-ui,sans-serif;color:#3A2430;background:radial-gradient(circle at 20% 0,#FFF3C4,#F9E39A 35%,#8FCFC6 100%)}
h1{margin:0;font-size:32px}h2{margin:22px 0 10px;font-size:20px}div{display:grid;grid-template-columns:repeat(4,1fr);gap:16px}
figure{margin:0;background:#FFFBF0;border:3px solid #3A2430;border-radius:22px;padding:10px;text-align:center}svg{width:100%;height:270px}b,span{display:block}span{font-size:13px;opacity:.7}
</style><h1>汉字功夫 · character designs v3</h1>` +
  row("A. Outfit options (pick one as the starter)", [
    card(A.hero({ outfit: "disciple", weapon: "none" }), "O1 Disciple", "shoulder guards, red hem"),
    card(A.hero({ outfit: "vest", weapon: "none" }), "O2 Fighter vest", "red vest over cream"),
    card(A.hero({ outfit: "robe", weapon: "none" }), "O3 Cloud robe", "blue robe, cloud panel"),
  ]) +
  row("A. With gear (on O1)", [
    card(A.hero({ weapon: "staff", belt: "#7ED957" }), "Staff", "bright green belt"),
    card(A.hero({ weapon: "sword", armour: true, belt: "#FF9F43" }), "Sword + armour", "orange belt"),
    card(A.hero({ weapon: "staff", armour: true, cape: true, belt: "#E8402F" }), "Fully geared", "red belt"),
  ]) +
  row("B. Monsters", [
    card(A.heiWuchang(), "B1 黑无常", "Black Guard"), card(A.baiWuchang(), "B2 白无常", "White Guard"),
    card(A.jiangshi(), "B3 僵尸", "Hopping Jiangshi"), card(A.hairGhost(), "B4 长发鬼", "Long-hair Ghost"),
    card(A.niuTou(), "B5 牛头", "Ox-Head"), card(A.maMian(), "B6 马面", "Horse-Face"),
  ]) +
  row("C. Boss", [card(A.necromancer(), "C1 Necromancer", "every second Friday")]);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: 2 });
await page.setContent(html);
await page.screenshot({ path: new URL("characters.png", import.meta.url).pathname, fullPage: true });
await browser.close();
