// The village: its buildings, each standing on y 0 around x 0.
import { INK, GOLD, RED, path, line, flat, ell, oval, shape } from "../../src/art/kit.js";
import { house, pagoda } from "../../src/art/scenes.js";
import { lantern } from "../../src/art/boss.js";
import { foodArt } from "../../src/art/food.js";
import { put } from "../../src/art/house.js";

const svg = (x, y, w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" overflow="visible">${body}</svg>`;
const text = (t, x, y, size, c = "#FFF6DC") => `<text x="${x}" y="${y}" font-size="${size}" font-family="'LXGW WenKai','Kaiti SC',KaiTi,serif" font-weight="700" fill="${c}" text-anchor="middle">${t}</text>`;
const board = (t, x, y, w, h = 48) => shape(`M${x - w / 2} ${y} H${x + w / 2} V${y + h} H${x - w / 2} Z`, "#8E2A20", line(`M${x - w / 2 + 6} ${y + 6} H${x + w / 2 - 6} V${y + h - 6} H${x - w / 2 + 6} Z`, GOLD, 2.4), 4) + text(t, x, y + h * 0.74, h * 0.7);
const lamp = (x, y, s = 1) => put(lantern(true), x - 30 * s, y, 60 * s, 78 * s);
const pot = (x, c) => shape(`M${x - 22} -34 H${x + 22} L${x + 15} 0 H${x - 15} Z`, "#C96F45", flat(`M${x + 4} -34 H${x + 22} L${x + 15} 0 H${x + 2} Z`, "#A6522F", 0.6), 3.4) + [[-16, -52], [14, -56], [0, -70]].map(([dx, y]) => line(`M${x} -34 Q${x + dx * 0.4} ${y + 12} ${x + dx} ${y}`, "#3F7F4A", 4) + oval(x + dx, y, 11, 11, c, 2.8) + ell(x + dx, y, 4, 4, "#FFE9A0")).join("");

export const gate = () => svg(-190, -330, 380, 330,
  [-128, 128].map((x) => shape(`M${x - 17} 0 V-236 H${x + 17} V0 Z`, "#C23A2B", flat(`M${x + 3} 0 V-236 H${x + 17} V0 Z`, "#8E2A20", 0.7), 4) + shape(`M${x - 27} 0 V-24 H${x + 27} V0 Z`, "#B9B0A2", "", 4)).join("")
  + shape("M-168 -204 H168 V-182 H-168 Z", "#C23A2B", "", 4) + `<g transform="translate(0 -118)">${shape("M-186 -122 C-150 -128 -120 -150 -104 -186 H104 C120 -150 150 -128 186 -122 C178 -106 160 -104 150 -106 H-150 C-160 -104 -178 -106 -186 -122 Z", "#3E8C88", [-70, -35, 0, 35, 70].map((x) => line(`M${x} -186 L${x * 1.5} -104`, "#2B6B70", 5)).join(""), 4)}</g>`
  + board("朋友村", 0, -222, 176, 62) + lamp(-78, -182, 0.9) + lamp(78, -182, 0.9));
export const home = () => svg(-210, -330, 420, 330, house(0, 0, 400, "#3F7FB0") + board("我的家", 0, -170, 132, 42) + pot(-168, "#F2A09A") + pot(168, "#FFD23F"));
export const school = () => svg(-240, -430, 480, 430, `<g transform="scale(2.1)">${pagoda(0, 0, 220, 3, "#D9803A", "#FFF0CF")}</g>` + board("学校", 0, -134, 112, 44) + shape("M-30 0 V-60 Q0 -88 30 -60 V0 Z", "#9A4B34", line("M0 -74 V0", INK, 3), 4) + lamp(-122, -78) + lamp(122, -78));
export const shop = () => svg(-230, -350, 460, 350, house(0, 0, 430, RED) + shape("M-160 -150 H160 L182 -104 H-182 Z", "#FFF6DC", [-150, -90, -30, 30, 90, 150].map((x) => flat(`M${x - 15} -150 H${x + 15} L${x * 1.14 + 17} -104 H${x * 1.14 - 17} Z`, "#E8604A")).join(""), 4) + board("商店", 0, -206, 116, 48) + lamp(-150, -104) + lamp(150, -104) + pot(-186, "#B79BE0"));
export const market = () => svg(-230, -270, 460, 270,
  [-186, 186].map((x) => shape(`M${x - 8} 0 V-210 H${x + 8} V0 Z`, "#B9793F", "", 3.6)).join("")
  + [["fish", -110], ["melon", 6], ["milk", 112]].map(([id, x]) => put(foodArt(id), x - 46, -146, 92, 79)).join("") + [["egg", -52], ["egg", -28], ["rice", 66]].map(([id, x]) => put(foodArt(id), x - 28, -120, 56, 48)).join("")
  + shape("M-206 -84 H206 V-62 H190 V0 H-190 V-62 H-206 Z", "#C98A4B", flat("M-206 -66 H206 V-58 H-206 Z", "#7A4A24", 0.4) + [-120, -40, 40, 120].map((x) => line(`M${x} -58 V0`, "#8E5A2C", 3)).join(""), 4)
  + shape("M-196 -246 H196 L224 -186 Q196 -164 168 -186 Q140 -164 112 -186 Q84 -164 56 -186 Q28 -164 0 -186 Q-28 -164 -56 -186 Q-84 -164 -112 -186 Q-140 -164 -168 -186 Q-196 -164 -224 -186 Z", "#FFF6DC", [-168, -56, 56, 168].map((x) => flat(`M${x * 0.875 - 24} -250 H${x * 0.875 + 24} L${x + 28} -160 H${x - 28} Z`, "#4FA57A")).join(""), 4)
  + board("市场", 0, -48, 96, 38));
export const tree = () => svg(-250, -520, 500, 520,
  shape("M-44 0 C-22 -60 -34 -150 -62 -240 L-22 -268 L0 -210 L30 -276 L66 -250 C36 -160 26 -70 52 0 Q0 -14 -44 0 Z", "#9A6240", flat("M10 0 C4 -90 20 -180 52 -252 L66 -250 C36 -160 26 -70 52 0 Z", "#6F4229", 0.7) + line("M-18 -40 Q-10 -110 -22 -170", "#C08A5E", 5), 4.5)
  + [[-140, -290, 104, "#4E9A5E"], [142, -300, 108, "#4E9A5E"], [-70, -390, 112, "#62B06C"], [78, -400, 116, "#62B06C"], [0, -310, 120, "#78C27C"]].map(([x, y, r, c]) => oval(x, y, r, r * 0.8, c, 4.5) + ell(x - r * 0.2, y - r * 0.26, r * 0.55, r * 0.3, "#FFF6DC", 0.16)).join("")
  + [[-160, -232], [-72, -250], [84, -250], [168, -234]].map(([x, y]) => line(`M${x} ${y} V${y + 26}`, INK, 3) + lamp(x, y + 18, 0.86)).join("")
  + shape("M-168 -52 H168 V-34 H-168 Z", "#D9B26A", "", 4) + [-138, 138].map((x) => shape(`M${x - 10} -34 H${x + 10} V0 H${x - 10} Z`, "#A87B3A", "", 4)).join("") + shape("M60 -86 L92 -96 L124 -86 V-56 L92 -64 L60 -56 Z", "#FFFDF4", line("M92 -96 V-64", INK, 3) + line("M68 -78 L86 -82 M98 -82 L116 -78", "#B79BE0", 3), 3.4));
export const parcel = () => svg(-50, -50, 100, 100, shape("M-38 -24 H38 V34 H-38 Z", "#E0A865", flat("M-9 -24 H9 V34 H-9 Z", "#D8432F") + flat("M-38 0 H38 V12 H-38 Z", "#D8432F"), 4) + path("M0 -24 C-34 -52 -30 -14 0 -24 C34 -52 30 -14 0 -24 Z", "#F0705A", INK, 4));

// Grandpa's story, part one: a small fish in a river that wants to see the sea
const fish = (x, y, s, c, dark, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">${shape("M-52 0 Q-14 -40 34 0 Q-14 40 -52 0 Z", c, flat("M-52 0 Q-14 40 34 0 Q0 12 -52 0 Z", dark, 0.6), 4) + shape("M28 0 L62 -26 Q50 0 62 26 Z", dark, "", 4) + ell(-28, -7, 6.5, 6.5, INK) + ell(-30, -9, 2.2, 2.2, "#fff") + line("M-44 7 Q-38 12 -30 9", INK, 3)}</g>`;
const reeds = (x) => [-14, 0, 14].map((d, i) => line(`M${x + d} 330 Q${x + d * 2} 270 ${x + d * 2.6} ${220 - i * 14}`, "#3F7F4A", 7)).join("");
const hills = flat("M0 150 Q90 50 190 130 Q300 30 420 120 Q500 70 560 130 V200 H0 Z", "#7FC0B0") + flat("M0 176 Q150 110 300 170 Q450 120 560 170 V220 H0 Z", "#5FA45A");
const river = flat("M0 190 H560 V400 H0 Z", "#4C9DBA") + flat("M0 262 H560 V400 H0 Z", "#2F7594") + [[60, 224], [220, 212], [380, 230], [480, 214], [140, 300], [330, 320]].map(([x, y]) => line(`M${x} ${y} q14 -10 28 0 t28 0`, "#BFE6EE", 4)).join("");
const dream = `<g transform="translate(400 92)">${ell(0, 0, 128, 76, "#fff")}${ell(-96, 74, 16, 12, "#fff")}${ell(-124, 100, 9, 7, "#fff")}${flat("M-96 6 Q-60 -14 -24 6 T48 6 T100 4 Q94 46 40 60 Q-50 66 -84 40 Z", "#3F8FC8")}${ell(54, -30, 17, 17, "#FFC94A")}${fish(-4, 28, 0.5, "#8A9FD0", "#5F75AE")}</g>`;
const paper = (body) => svg(0, 0, 560, 380, `<clipPath id="pg"><rect width="560" height="380" rx="20"/></clipPath><g clip-path="url(#pg)">${flat("M0 0 H560 V400 H0 Z", "#BFE3DC")}${body}</g>`);
export const PAGES = [
  () => paper(hills + river + reeds(60) + reeds(500) + fish(280, 278, 1.5, "#F2A03C", "#D9702E")),
  () => paper(hills + river + reeds(500) + dream + fish(180, 280, 1.5, "#F2A03C", "#D9702E", true)),
  () => paper(hills + river + reeds(60) + fish(150, 290, 1.3, "#F2A03C", "#D9702E", true) + shape("M330 226 H460 V262 H330 Z", "#D9B26A", "", 4) + text("大海", 395, 254, 28, INK) + shape("M460 214 L500 244 L460 274 Z", "#D9B26A", "", 4) + shape("M384 262 H400 V360 H384 Z", "#A87B3A", "", 4)),
];
