// node design/v7/monsters.mjs — proposed monsters for the P2 places, next to one that is already in the game
import { createRequire } from "node:module";
import { lanternGhost, foxSpirit, stoneLion, nian, jiangshi } from "../../src/art/chars.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href;
const list = [[lanternGhost, "灯笼鬼", "Lantern ghost"], [foxSpirit, "狐妖", "Fox spirit"], [stoneLion, "石狮", "Stone lion"], [nian, "年兽", "Nian"], [jiangshi, "僵尸", "In the game now"]];
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1500, height: 480 }, deviceScaleFactor: 2 });
await p.goto(F + "@fontsource/andika/package.json");
await p.setContent(`<link rel=stylesheet href="${F}@fontsource/andika/700.css"><link rel=stylesheet href="${F}lxgw-wenkai-webfont/lxgwwenkai-bold.css"><style>body{margin:0;height:480px;box-sizing:border-box;background:linear-gradient(#9bd0bf,#f8e6b0);display:flex;justify-content:space-around;padding:44px 20px 0;color:#43262b;text-align:center;font:700 20px Andika}div{width:260px}svg{width:250px;height:auto;display:block;margin:0 auto 14px}b{display:block;font:700 34px "LXGW WenKai"}div:last-child{opacity:.6}</style>${list.map(([f, z, e]) => `<div>${f()}<b>${z}</b>${e}</div>`).join("")}`);
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
await p.screenshot({ path: new URL("monsters.png", import.meta.url).pathname }); await b.close();
