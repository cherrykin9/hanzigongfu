// Pictures for the story, one for each line in src/game/story.js. The words sit over the bottom 200 of the 820.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape, ribbon, cloud, use, flip } from "./kit.js";
import { villageScene, dojoScene, darkCity, house } from "./scenes.js";
import { cityScene, MIST } from "./boss.js";
import { petOf } from "./pets.js";
import { hero, teacher, necromancer, FRIENDS } from "./chars.js";

const glyph = (c, x, y, size, fill = INK, turn = 0, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" dominant-baseline="central" font-weight="700" font-family="'LXGW WenKai','Kaiti SC',KaiTi,sans-serif" transform="rotate(${turn} ${x} ${y})" ${extra}>${c}</text>`;
export const glow = (x, y, r, c = "#FFE27A") => [1, 0.76, 0.52].map((k) => ell(x, y, r * k, r * k, c, 0.28)).join("");
// a character flying free, lit up
const spirit = (c, x, y, size = 70, turn = 0) => glow(x, y, size * 0.95) + glyph(c, x, y, size, "#8A3A1E", turn, 'stroke="#FFF6DC" stroke-width="7" paint-order="stroke" stroke-linejoin="round"');
export const stand = (svg, x, feet, w, mirror) => use(svg, x - w / 2, feet - w * 1.19, w, mirror);
export const place = (scene, up = 110, under = "#7E4F3E") => `<g transform="translate(0 ${-up})">${scene.replace("<svg ", '<svg width="1180" height="820" ')}</g>${under && `<rect x="-900" y="${800 - up}" width="3000" height="1200" fill="${under}"/>`}`;
export const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1180 820" overflow="visible">${body}</svg>`;
const G = 612; // where feet stand

const book = (x, y, s, words = "") => {
  const page = (side) => { const m = (d) => (side < 0 ? d : flip(`<g>${d}</g>`, 0)); return m(shape("M0 -78 C-40 -100 -110 -98 -150 -82 V74 C-110 58 -40 56 0 78 Z", "#FFFDF4", flat("M0 -90 C-24 -90 -34 -60 -34 90 H0 Z", "#EADDBE", 0.8), 4)); };
  return `<g transform="translate(${x} ${y}) scale(${s})">${path("M-162 -70 V92 C-110 76 -40 74 0 94 C40 74 110 76 162 92 V-70 Z", RED, INK, 4)}${page(-1)}${page(1)}${line("M0 -78 V78", INK, 3)}${[...words].map((c, i) => glyph(c, -112 + (i % 2) * 58 + (i > 3 ? 138 : 0) + (i > 3 ? 26 : 0), -36 + (Math.floor(i / 2) % 2) * 62, 46)).join("")}</g>`;
};
const sign = (x, y, words, dir = 1, lit) => `${path(`M${x - 9} ${G + 8} V${y - 60} H${x + 9} V${G + 8} Z`, "#8A5A48")}${lit ? glow(x, y, 150) : ""}<g transform="translate(${x} ${y})"><g transform="scale(${dir} 1)">${shape("M-98 -44 H72 L112 0 L72 44 H-98 Q-90 0 -98 -44 Z", "#D3A273", line("M-90 -24 H60 M-80 4 H92 M-90 28 H50", "#A87650", 3, 0.7), 4)}</g>${words ? glyph(words, -4 * dir, 2, 58) : ""}</g>`;
export const EGG = "M0 -100 C48 -100 78 -26 78 22 C78 70 44 98 0 98 C-44 98 -78 70 -78 22 C-78 -26 -48 -100 0 -100 Z";
export const egg = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${shape(EGG, "#FFF3D0", flat("M78 -100 V98 H-20 C40 80 62 20 40 -60 Z", "#F3D9A0", 0.8) + [[-46, -34, 15], [44, 52, 17], [-34, 66, 11], [30, -62, 10]].map(([a, b, r]) => ell(a, b, r, r, "#7FC0B0")).join("") + ell(-30, -58, 9, 16, "#FFFFFF", 0.9), 4)}${c ? ell(0, 14, 44, 44, "#FFE27A", 0.75) + glyph(c, 0, 14, 70, "#C2611F") : ""}</g>`;
const nest = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${shape("M-120 0 Q0 34 120 0 Q108 62 0 66 Q-108 62 -120 0 Z", "#C08A4A", line("M-110 12 Q-30 46 60 22 M-90 34 Q10 58 104 18 M-60 52 Q20 60 84 40", "#8A5A2E", 5), 4)}</g>`;
const darkMist = (list) => list.map(([x, y, s]) => cloud(x, y, s, ...MIST)).join("");
const trail = (pts, w = 60) => ribbon(pts, w, [[-1, 1, "#8467B4"], [-0.6, 0.7, "#A78BD0"], [-0.1, 0.4, "#C9B6E6"]], { stroke: "#6A4596", taper: 0.4 });
// the page he dropped: he keeps writing 找, or 我 backwards
const paper = (x, y, s, turn = 0) => {
  const cell = (i, body) => `<g transform="translate(${-104 + (i % 3) * 104} ${-54 + Math.floor(i / 3) * 108})"><path d="M-46 -46 H46 V46 H-46 Z M-46 0 H46 M0 -46 V46" fill="none" stroke="#E3B7A6" stroke-width="2.5"/>${body}</g>`;
  const ink = "#53337A";
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">${shape("M-176 -126 L170 -130 L176 96 L150 104 L138 122 L-60 126 L-84 116 L-174 124 Z", "#FFFDF4", flat("M-176 90 Q40 70 176 96 V130 H-176 Z", "#EADDBE", 0.7), 4)}${[glyph("找", 0, 0, 74, ink, -9), `<g transform="scale(-1 1)">${glyph("我", 0, 2, 72, ink, 6)}</g>`, glyph("戈", 6, 4, 62, ink, 14) + line("M-34 -20 L-14 -30", ink, 6), glyph("我", 4, 2, 48, ink, -26), glyph("找", -2, 0, 86, ink, 12) + line("M-40 -36 Q0 10 40 34 M40 -34 Q0 6 -38 38", RED, 5), glyph("？", 0, 0, 70, ink, 8)].map((b, i) => cell(i, b)).join("")}</g>`;
};

const CRACK = "M-77 -4 L-52 -14 L-26 12 L0 -14 L26 12 L52 -14 L77 -4";
const shake = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${line("M-112 -40 Q-126 0 -112 40 M-136 -26 Q-146 0 -136 26 M112 -40 Q126 0 112 40 M136 -26 Q146 0 136 26", INK, 6)}</g>`;
const cracked = (x, y, s, c, turn = 0) => `<g transform="rotate(${turn} ${x} ${y})">${egg(x, y, s, c)}<g transform="translate(${x} ${y - 34 * s}) scale(${s * 0.84} ${s})">${line(CRACK, INK, 4)}</g></g>`;
// half an eggshell: the bottom one he sits in, or the top one flying off
const half = (x, y, s, top) => `<g transform="translate(${x} ${y}) rotate(${top ? 24 : 0}) scale(${s})"><clipPath id="half${top}"><path d="${CRACK.replace("M-77 -4", "M-120 10")} L120 10 V${top ? -130 : 130} H-120 Z"/></clipPath><g clip-path="url(#half${top})">${shape(EGG, "#FFF3D0", flat("M78 -100 V98 H-20 C40 80 62 20 40 -60 Z", "#F3D9A0", 0.8) + ell(-46, -34, 15, 15, "#7FC0B0") + ell(44, 52, 17, 17, "#7FC0B0") + ell(-34, 66, 11, 11, "#7FC0B0"), 4)}</g>${line(CRACK, INK, 4)}</g>`;
const star = (x, y, s) => path(`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`, CREAM, GOLD, 3);
const pet = (look, mood) => petOf(look.pet).draw(mood);

const friend = (id) => FRIENDS[id]();
const PICTURES = {
  home: [
    () => place(villageScene("home")) + stand(FRIENDS.home({ sad: true }), 300, G, 330) + book(760, 370, 1.55),
    () => place(cityScene(), 80, "#33204F") + trail([[-120, 520], [140, 300], [400, 420], [590, 330]], 90) + trail([[1300, 540], [1060, 260], [800, 400], [600, 320]], 90) + stand(necromancer(), 590, 622, 390) +
      [["书", 90, 380, -14], ["山", 226, 250, 10], ["水", 330, 440, 16], ["花", 1086, 380, 14], ["家", 960, 240, -10], ["天", 850, 440, -14], ["人", 130, 150, 8], ["火", 1050, 120, -8]].map(([c, x, y, t]) => spirit(c, x, y, 76, t)).join(""),
    (look) => place(dojoScene({ lanterns: false }), 90, "") + stand(teacher(), 350, G, 360) + stand(hero(look), 830, G, 300),
    (look) => place(villageScene("home")) + stand(hero({ ...look, pose: "jump" }), 270, G - 20, 320, true) + spirit("字", 520, 200, 96, -8) + spirit("书", 690, 190, 74, 10) + stand(friend("home"), 1010, G, 250) + book(800, 430, 0.95, "山水人天"),
  ],
  bamboo: [
    () => place(villageScene("bamboo")) + sign(230, 330, "", -1) + sign(950, 330, "", 1) + stand(friend("bamboo"), 590, G, 360) + glyph("？", 770, 170, 100, INK, 12),
    (look) => place(villageScene("bamboo")) + sign(780, 300, "家", 1, true) + stand(hero(look), 500, G, 320, true) + stand(friend("bamboo"), 210, G, 270),
    (look) => place(villageScene("bamboo")) + `<g transform="translate(850 ${G + 4})">${house(0, 0, 440, "#4B8E8B")}</g>` + glow(850, 340, 60) + glyph("家", 850, 352, 62, INK) + stand(friend("bamboo"), 500, G, 300) + stand(hero({ ...look, pose: "jump" }), 200, G - 16, 260, true),
  ],
  sea: [
    () => place(villageScene("flower")) + darkMist([[640, 130, 1.7], [860, 210, 1.9], [1080, 120, 1.8], [480, 230, 1.2], [1010, 300, 1.2]]) + stand(friend("sea"), 280, G, 350),
    (look) => place(villageScene("flower"), 40) + darkMist([[130, 330, 2.6], [560, 390, 2.9], [1010, 330, 2.7], [330, 210, 2], [800, 200, 2.1]]) + [["鱼", 120, 270, -10], ["雨", 330, 160, 8], ["米", 520, 320, -6], ["马", 790, 150, 10], ["牙", 1000, 270, -8], ["上", 680, 330, 12]].map(([c, x, y, t]) => spirit(c, x, y, 88, t)).join("") + stand(hero({ ...look, pose: "jump" }), 340, 640, 230, true),
    (look) => place(villageScene("flower")) + trail([[-100, 90], [260, 170], [540, 90], [820, 230]], 70) + `<g transform="translate(-560 -130) scale(1.35)">${darkCity()}</g>` + [["月", 180, 140, -8], ["日", 400, 126, 8], ["口", 600, 130, -6]].map(([c, x, y, t]) => spirit(c, x, y, 56, t)).join("") + stand(friend("sea"), 250, G, 290) + stand(hero(look), 500, G, 250, true),
  ],
  cloud: [
    () => place(villageScene("cloud")) + glow(790, 440, 210) + egg(790, 440, 1.25) + nest(790, 540, 1.35) + stand(friend("cloud"), 370, G, 360),
    (look) => place(villageScene("cloud")) + glow(590, 350, 360) + stand(friend("cloud"), 190, G + 30, 380) + stand(hero(look), 1000, G + 30, 370) + egg(590, 350, 2.15, "友"),
    (look) => place(villageScene("cloud")) + glow(700, 440, 270) + stand(friend("cloud"), 270, G, 270) + stand(hero(look), 700, G, 390, true) + egg(700, 520, 0.72, "友"),
  ],
  school: [
    (look) => place(villageScene("home")) + glow(620, 420, 230) + shake(620, 440, 1.15) + cracked(620, 440, 1.25, "", 7) + nest(620, 540, 1.35) + stand(FRIENDS.home(), 300, G, 320) + stand(hero(look), 930, G, 320),
    (look) => place(villageScene("home")) + glow(690, 330, 360) + shake(690, 340, 1.9) + cracked(690, 340, 2.15, "友", -5) + stand(hero(look), 230, G + 20, 370, true),
    (look) => place(villageScene("home")) + glow(640, 380, 330) + stand(hero(look), 230, G, 310, true) + use(pet(look, "happy"), 500, 215, 280) + half(640, 520, 1.5, 0) + half(900, 260, 1.1, 1) + star(460, 250, 30) + star(790, 150, 24) + star(500, 140, 18),
    (look) => place(villageScene("home")) + glow(560, 380, 330) + stand(FRIENDS.home(), 990, G, 260) + stand(hero({ ...look, pose: "jump" }), 390, G - 16, 330, true) + stand(pet(look, "happy"), 680, G, 260),
  ],
  win: [
    (look) => place(cityScene(), 80, "#33204F") + trail([[600, 560], [760, 400], [900, 420], [1010, 260]], 110) + `<g transform="rotate(14 930 260)">${stand(necromancer({ sad: true }), 940, 440, 300)}</g>` + darkMist([[840, 470, 1.2], [1090, 440, 1.3]]) + stand(hero({ ...look, pose: "attack" }), 270, G, 340, true) + paper(600, 250, 0.52, -16),
    () => place(cityScene(), 80, "#33204F") + glow(590, 330, 470) + paper(590, 330, 1.75, -3),
    (look) => place(dojoScene({ lanterns: false }), 90, "") + stand(teacher(), 310, G, 340) + stand(hero({ ...look, sad: true }), 860, G, 330) + paper(620, 380, 0.8, 6) + glyph("？", 1010, 170, 90, INK, 12),
  ],
};
export const storyPicture = (at, i, look) => svg(PICTURES[at][i](look));
