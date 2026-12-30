import { INK, path, line, flat, ell, shape } from "../../src/art/kit.js";
export * from "../../src/art/village.js";
const svg = (x, y, w, h, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${w} ${h}" overflow="visible">${body}</svg>`;
const text = (t, x, y, size, c) => `<text x="${x}" y="${y}" font-size="${size}" font-family="'LXGW WenKai','Kaiti SC',KaiTi,serif" font-weight="700" fill="${c}" text-anchor="middle">${t}</text>`;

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
