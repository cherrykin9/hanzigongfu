import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import * as C from "../../src/art/chars.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = process.argv[2]; // folder with node_modules for the fonts
const list = [["hero", "小侠", "Hero"], ["teacher", "师父", "Teacher"], ["jiangshi", "僵尸", "Jiangshi"], ["hairGhost", "长发鬼", "Long-hair Ghost"], ["heiWuchang", "黑无常", "Black Guard"], ["baiWuchang", "白无常", "White Guard"], ["niuTou", "牛头", "Ox-Head"], ["maMian", "马面", "Horse-Face"], ["necromancer", "死灵法师", "Necromancer"]];
const html = `<!doctype html><meta charset=utf-8><link rel=stylesheet href="${F}/node_modules/lxgw-wenkai-webfont/lxgwwenkai-bold.css"><link rel=stylesheet href="${F}/node_modules/@fontsource/andika/700.css"><style>body{margin:0;padding:36px 30px;width:1540px;min-height:830px;background:linear-gradient(#FBE9A6,#9ED2C6);color:#43262B;font-family:Andika,"LXGW WenKai";font-weight:700;display:grid;grid-template-columns:repeat(5,1fr);gap:30px 14px;text-align:center}svg{width:260px;height:325px;display:block;margin:0 auto 16px}b{font:700 26px "LXGW WenKai"}</style>` + list.map(([k, a, b]) => `<div>${C[k]()}<b>${a}</b><br>${b}</div>`).join("");
writeFileSync(F + "/sheet.html", html);
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.goto("file://" + F + "/sheet.html"); await p.evaluate(() => document.fonts.ready);
await p.screenshot({ path: new URL("characters.png", import.meta.url).pathname, fullPage: true }); await b.close();
