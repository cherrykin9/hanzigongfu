// node design/v5/gear.mjs — every shop item on the hero
import { createRequire } from "node:module";
import { hero, HERO_POSES } from "../../src/art/chars.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href;
const g = [
  ["Outfits", ["blue", "red", "green", "gold", "black"].map((outfit) => ["", { outfit }])],
  ["Armour", [["Leather", { armour: "leather" }], ["Iron", { armour: "iron", outfit: "red" }], ["Golden", { armour: "gold", outfit: "black" }], ["Red cape", { cape: "red" }], ["Gold cape", { cape: "gold", outfit: "green" }]]],
  ["Weapons", [["Fan", { weapon: "fan" }], ["Staff", { weapon: "staff" }], ["Sword", { weapon: "sword" }], ["Nunchaku", { weapon: "nunchaku" }], ["Sabre", { weapon: "sabre" }]]],
  ["", [["Spear", { weapon: "spear" }], ["Hammer", { weapon: "hammer" }], ["Moon blade", { weapon: "guandao" }], ["Attack", { weapon: "sabre", pose: "attack" }], ["Attack", { weapon: "spear", pose: "attack" }]]],
  ["Hair and headbands", [["", { hair: "brown", headband: "white" }], ["", { hair: "blue", headband: "gold" }], ["", { hair: "silver", headband: "purple" }], ["Everything", { hair: "black", armour: "gold", cape: "red", weapon: "sword", headband: "gold", belt: "#C8322B" }], ["Attack", { armour: "iron", outfit: "black", weapon: "staff", cape: "gold", pose: "attack", belt: "#7CCB3F" }]]],
];
const html = `<!doctype html><meta charset=utf-8><base href="${F}"><link rel=stylesheet href="@fontsource/andika/700.css"><style>body{margin:0;padding:20px 40px;width:1340px;background:linear-gradient(#FBE9A6,#9ED2C6);color:#43262B;font:700 22px Andika}h2{font-size:24px;margin:8px 0 0}div{display:flex;justify-content:space-between}figure{margin:16px 30px 6px;text-align:center}svg{width:210px;display:block}</style>` +
  g.map(([t, items]) => `<h2>${t}</h2><div>${items.map(([n, o]) => `<figure>${hero(o)}${n || Object.values(o).join(", ")}</figure>`).join("")}</div>`).join("");
const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1420, height: 900 } });
await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(html); await p.waitForTimeout(400);
await p.screenshot({ path: new URL("gear.png", import.meta.url).pathname, fullPage: true }); await b.close();
