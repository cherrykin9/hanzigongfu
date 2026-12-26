// Pictures for the story, one for each line in src/game/story.js. The words sit over the bottom 200 of the 820.
import { INK, GOLD, RED, CREAM, path, line, flat, ell, oval, shape, ribbon, cloud, use, flip } from "./kit.js";
import { villageScene, dojoScene, darkCity, house } from "./scenes.js";
import { cityScene, MIST } from "./boss.js";
import { DEMON_ART, demonAt, book as openBook } from "./demons.js";
import { petOf } from "./pets.js";
import { hero, teacher, necromancer, WEAPONS, FRIENDS } from "./chars.js";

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

// a letter from the boss: purple, wobbly, signed with the skull from his staff
const skull = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${shape("M-26 -4 C-26 -26 -14 -34 0 -34 C14 -34 26 -26 26 -4 C26 8 20 12 16 14 L15 26 Q0 32 -15 26 L-16 14 C-20 12 -26 8 -26 -4 Z", "#C9B6E6", "", 3.4, "#53337A") + ell(-10, -4, 6.5, 8, "#53337A") + ell(10, -4, 6.5, 8, "#53337A") + line("M-6 17 V26 M0 18 V28 M6 17 V26", "#53337A", 2.6)}</g>`;
const letter = (x, y, s, turn, words) => { const w = words.length * 62 + 50; return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${s})">${shape(`M${-w / 2} -62 L${w / 2 - 4} -66 L${w / 2} 56 L${w / 2 - 20} 70 L${-w / 2 + 6} 66 Z`, "#FFFDF4", flat(`M${-w / 2} 44 Q0 30 ${w / 2} 48 V80 H${-w / 2} Z`, "#EADDBE", 0.7), 4)}${[...words].map((c, i) => glyph(c, -w / 2 + 56 + i * 62, -8 + (i % 2) * 8, 54, "#53337A", [-7, 5, -4, 8][i % 4])).join("")}${skull(w / 2 - 24, 46, 0.46)}</g>`; };
const board = (x, y, words, plain) => path(`M${x - 9} ${G + 8} V${y} H${x + 9} V${G + 8} Z`, "#8A5A48") + `<g transform="translate(${x} ${y})">${shape("M-118 -58 L112 -64 L118 52 L-112 58 Z", "#D3A273", line("M-110 -30 H104 M-104 8 H110 M-108 38 H100", "#A87650", 3, 0.7), 4)}${glyph(words[0], -46, -4, 80, "#53337A", -7)}${glyph(words[1], 44, 0, 74, "#53337A", 6)}${plain ? "" : skull(92, 34, 0.42)}</g>`;
// a bamboo bridge over water; the loose plank tips
const bridge = (broken) => `<rect x="330" y="${G - 14}" width="560" height="300" fill="#3F8FA8"/>` + line("M350 660 q18 10 36 0 M480 690 q18 10 36 0 M640 662 q18 10 36 0 M790 686 q18 10 36 0", "#BFE6F2", 4) +
  Array.from({ length: 10 }, (_, i) => `<g transform="translate(${338 + i * 56} ${G - 18}) rotate(${broken && i === 5 ? 38 : 0})">${path("M0 0 H50 V24 H0 Z", i % 2 ? "#D9B26A" : "#C99C54", INK, 3.4)}</g>`).join("") + [322, 898].map((x) => path(`M${x - 11} ${G + 30} V${G - 100} H${x + 11} V${G + 30} Z`, "#5FA45A") + line(`M${x - 11} ${G - 60} H${x + 11}`, "#3E7A45", 3)).join("") + line(`M322 ${G - 88} Q610 ${G - 30} 898 ${G - 88}`, "#8A5A3A", 6);
const pool = () => oval(600, 640, 470, 70, "#3F8FA8", 4) + ell(600, 634, 430, 52, "#5FAFC4") + [[250, 640], [930, 650], [780, 612]].map(([x, y]) => oval(x, y, 58, 15, "#4FA66A", 3)).join("") + line("M430 640 q18 10 36 0 M560 664 q18 10 36 0 M690 642 q18 10 36 0", "#BFE6F2", 4);
const big = (x, feet, w) => `<svg x="${x - w / 2}" y="${feet - w * 0.62}" width="${w}" height="${w * 0.66}" viewBox="-150 -125 300 132" overflow="visible">${shape("M-140 4 C-160 -30 -138 -62 -108 -62 C-104 -96 -60 -112 -34 -92 C-14 -122 38 -120 52 -88 C86 -102 118 -76 114 -52 C146 -46 152 -14 138 4 Z", "#5DA65E", flat("M-150 6 Q-60 -36 20 -14 Q90 -40 150 6 Z", "#3E7A45", 0.45) + line("M-92 -36 q14 -14 28 0 M-30 -62 q14 -14 28 0 M44 -52 q14 -14 28 0 M8 -28 q14 -14 28 0", "#A6D79A", 4), 4)}</svg>`;
const friend = (id) => FRIENDS[id]();
const novel = (x, y, w) => openBook(glyph("西", 0, -118, 116) + glyph("游", 0, 0, 116) + glyph("记", 0, 118, 116)).replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w * 0.634}" `);
const demons = (places) => Object.values(DEMON_ART).map((draw, i) => demonAt(draw(), ...places[i])).join("");

const PICTURES = {
  book: [
    () => place(cityScene(), 80, "#33204F") + stand(necromancer(), 250, 622, 330) + glyph("？", 420, 170, 90, "#F3E3C0", 12) + novel(480, 230, 600),
    (look) => place(dojoScene({ lanterns: false }), 60) + glow(590, 470, 300, "#7CF0C4") + novel(400, 372, 380) + demons([[30, 50, 230], [270, 84, 170], [498, 36, 185], [725, 84, 175], [915, 60, 220]]) + stand(hero({ ...look, sad: true }), 190, 622, 180, true) + stand(necromancer(), 990, 626, 190),
    (look) => place(dojoScene({ lanterns: false }), 90, "") + stand(teacher(), 220, G, 320) + novel(390, 250, 440) + demonAt(DEMON_ART.bull(), 624, 286, 150) + stand(hero({ ...look, pose: "jump" }), 1000, G - 10, 300),
  ],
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
  // Book 2A: four letters from the boss, each with one wrong character
  town: [
    (look) => place(villageScene("home")) + letter(590, 250, 1.75, -4, "你门好") + stand(FRIENDS.town(), 270, G, 340) + stand(hero(look), 930, G, 310),
    (look) => place(villageScene("home")) + glow(600, 260, 260) + letter(600, 260, 1.75, 3, "你们好") + stand(FRIENDS.town(), 280, G, 330) + stand(hero({ ...look, pose: "jump" }), 930, G - 16, 310),
    (look) => place(villageScene("home")) + stand(necromancer({ sad: true }), 775, G - 2, 300) + `<g transform="translate(960 ${G + 6})">${house(0, 0, 480, "#4B8E8B")}</g>` + stand(hero(look), 370, G, 310, true) + stand(FRIENDS.town(), 140, G, 270) + glyph("？", 510, 220, 100, INK, 10),
  ],
  bridge: [
    (look) => place(villageScene("bamboo")) + bridge(true) + board(450, 300, "水心") + stand(FRIENDS.bridge(), 180, G, 330) + stand(hero(look), 1030, G, 290) + glyph("？", 350, 170, 96, INK, 10),
    (look) => place(villageScene("bamboo")) + bridge(true) + glow(450, 300, 190) + board(450, 300, "小心") + line("M560 500 L540 470 M634 490 L634 454 M700 510 L728 484", RED, 9) + stand(FRIENDS.bridge(), 180, G, 330) + stand(hero(look), 1030, G, 290),
    (look) => place(villageScene("bamboo")) + stand(necromancer({ sad: true }), 900, G - 40, 300) + big(920, G + 14, 430) + stand(FRIENDS.bridge(), 170, G, 300) + stand(hero({ ...look, pose: "jump" }), 470, G - 16, 300, true),
  ],
  pond: [
    (look) => place(villageScene("flower")) + pool() + stand(FRIENDS.pond(), 230, G, 320) + stand(hero(look), 960, G, 300) + letter(600, 535, 1.15, -5, "我白己一个人"),
    () => place(villageScene("flower"), 110) + `<rect x="-900" y="-100" width="3000" height="1200" fill="#33204F" opacity=".34"/>` + pool() + stand(necromancer({ sad: true }), 610, G - 26, 360) + darkMist([[930, 180, 1.4], [330, 150, 1.2]]),
    (look) => place(villageScene("flower")) + pool() + stand(necromancer({ sad: true }), 960, G - 6, 310) + stand(hero(look), 380, G, 310, true) + stand(FRIENDS.pond(), 140, G, 260) + `<circle cx="650" cy="380" r="58" fill="${RED}" stroke="${INK}" stroke-width="4"/>` + line("M596 364 Q650 330 704 364 M596 396 Q650 430 704 396", CREAM, 7) + line("M560 330 Q540 350 536 380 M556 430 Q546 416 542 404", INK, 5),
  ],
  rainbow: [
    (look) => place(villageScene("cloud")) + letter(655, 215, 1.35, -3, "请教我写子") + stand(FRIENDS.rainbow(), 290, G, 370) + stand(hero(look), 950, G, 310),
    (look) => place(villageScene("cloud")) + letter(550, 200, 1.2, 3, "请教我写字") + stand(necromancer({ sad: true }), 980, G, 340) + stand(hero(look), 300, G, 310, true),
    (look) => place(villageScene("cloud")) + glow(600, 280, 240) + `<g transform="translate(600 280)">${path("M-104 -104 H104 V104 H-104 Z", "#FFFDF4", INK, 5) + line("M-104 0 H104 M0 -104 V104", "#E3B7A6", 3)}</g>` + glyph("字", 600, 282, 170, "#53337A", 0) + stand(hero({ ...look, weapon: "brush", pose: "attack" }), 300, G, 330, true) + stand(necromancer({ sad: true }), 910, G, 350),
  ],
};
// Book 2B: he teaches the Demon King to write. name: what he called him
const NIGHT = '<rect x="-900" y="-300" width="3000" height="1500" fill="#1B2350" opacity=".5"/>';
const lamp = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${ell(0, 34, 74, 70, "#FFD98A", 0.25)}${line("M0 -40 V0", INK, 3)}${oval(0, 34, 40, 35, RED)}${line("M-17 3 Q-28 34 -17 65 M0 0 V68 M17 3 Q28 34 17 65", "#8E2420", 2.6)}${path("M-17 -4 H17 V6 H-17 Z M-17 62 H17 V72 H-17 Z", GOLD, INK, 2.6)}</g>`;
const lamps = line("M-300 40 Q0 150 300 60 Q600 150 900 60 Q1180 150 1500 40", INK, 4) + [[110, 122, 0.8], [330, 96, 0.9], [600, 130, 1], [850, 98, 0.9], [1070, 128, 0.8]].map((l) => lamp(...l)).join("");
const stall = (x, w = 330) => path(`M${x + 14} 330 V${G} M${x + w - 14} 330 V${G}`, "none", INK, 16) + path(`M${x + 14} 330 V${G} M${x + w - 14} 330 V${G}`, "none", "#9A6238", 9) + path(`M${x} 500 H${x + w} V${G} H${x} Z`, "#B9743C") + line(`M${x + 10} 540 H${x + w - 10} M${x + 10} 578 H${x + w - 10}`, "#8A5A2E", 3) +
  Array.from({ length: 6 }, (_, i) => path(`M${x - 20 + (i * (w + 40)) / 6} 250 h${(w + 40) / 6} v72 q${-(w + 40) / 12} 34 ${-(w + 40) / 6} 0 Z`, i % 2 ? CREAM : RED, INK, 3.6)).join("") + [0.2, 0.42, 0.64].map((k) => `<g transform="translate(${x + w * k} 500) scale(.62)">${WEAPONS.candy()}</g>`).join("") + path(`M${x - 8} 494 H${x + w + 8} V514 H${x - 8} Z`, "#D3A273");
const desk = (x) => path(`M${x - 130} 520 H${x + 130} V540 H${x - 130} Z`, "#D3A273") + path(`M${x - 112} 540 h20 V${G + 6} h-20 Z M${x + 92} 540 h20 V${G + 6} h-20 Z`, "#9A6238");
// a sheet of squares, as in his exercise book
const sheet = (chars, x, y, k, turn = 0, ink = "#53337A") => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})">${[...chars].map((c, i) => { const a = (i - (chars.length - 1) / 2) * 150; return `<g transform="translate(${a} 0)">${path("M-75 -75 H75 V75 H-75 Z", "#FFFDF4", INK, 5) + line("M-75 0 H75 M0 -75 V75", "#E3B7A6", 3) + glyph(c, 0, 2, 122, ink, [-5, 4, -3][i % 3])}</g>`; }).join("")}</g>`;
const sea = '<rect x="-900" y="520" width="3000" height="110" fill="#3F8FA8"/>' + line("M-60 552 q18 10 36 0 M120 574 q18 10 36 0 M430 548 q18 10 36 0 M700 578 q18 10 36 0 M960 550 q18 10 36 0 M1130 580 q18 10 36 0", "#BFE6F2", 4) + shape("M-900 612 Q-100 566 240 588 Q600 560 980 588 Q1300 566 2100 612 V680 H-900 Z", "#6FAF68", line("M-900 606 Q-100 560 240 582 Q600 554 980 582 Q1300 560 2100 606", "#B9DE8E", 7));
const street = [[70, "#4B8E8B"], [1080, "#C2476E"]].map(([x, c]) => `<g transform="translate(${x} ${G + 6})">${house(0, 0, 400, c)}</g>`).join("");
const flowers = Array.from({ length: 12 }, (_, i) => `<g transform="translate(${-40 + i * 112} ${G + 18 + (i % 3) * 8})">${line("M0 0 V-24", "#4E9A44", 5)}${[0, 72, 144, 216, 288].map((a) => `<g transform="translate(0 -30) rotate(${a})">${oval(0, -9, 7, 9, ["#F39AB4", "#FFF6F0", "#F2C23E"][i % 3], 2.4)}</g>`).join("")}${ell(0, -30, 6, 6, GOLD)}</g>`).join("");
Object.assign(PICTURES, {
  market: [
    (look) => place(villageScene("home")) + NIGHT + lamps + stall(30) + stand(FRIENDS.market(), 250, G + 4, 300) + stand(necromancer({ sad: true }), 660, G - 26, 310) + desk(690) + sheet("找", 640, 486, 0.42, -8) + sheet("找", 740, 490, 0.42, 7) + stand(hero(look), 1010, G, 290) + glyph("？", 800, 210, 90, CREAM, 10),
    (look) => place(villageScene("home")) + NIGHT + lamps + glow(610, 330, 210) + sheet("我", 610, 330, 1.35, -2, "#8A3A1E") + stand(hero({ ...look, weapon: "brush", pose: "attack" }), 300, G, 330, true) + stand(necromancer({ glad: true }), 930, G, 330),
    (look) => place(villageScene("home")) + NIGHT + lamps + stand(FRIENDS.market(), 180, G, 280) + glow(620, 260, 220) + sheet("我", 620, 270, 1.35, 5) + stand(necromancer({ glad: true }), 900, G, 340) + stand(hero({ ...look, pose: "jump" }), 420, G - 16, 290, true),
  ],
  island: [
    (look) => place(villageScene("bamboo")) + sea + stand(FRIENDS.island(), 170, G, 290) + stand(necromancer({ glad: true }), 880, G, 340) + stand(hero(look), 460, G, 290, true) + glyph("？", 680, 230, 96, INK, 10),
    (look, name) => place(villageScene("bamboo")) + sea + glow(560, 250, 250) + sheet(name, 560, 250, 1.2, 3) + stand(FRIENDS.island(), 250, G, 320) + stand(necromancer({ glad: true }), 930, G, 340),
    (look, name) => place(villageScene("bamboo")) + sea + sheet(name, 610, 180, 0.8, -3) + stand(hero({ ...look, pose: "jump" }), 330, G - 16, 310, true) + stand(necromancer({ glad: true }), 640, G, 340) + stand(FRIENDS.island(), 950, G, 290) + star(800, 210, 24) + star(440, 190, 18) + star(900, 130, 16),
  ],
  street: [
    (look) => place(villageScene("flower")) + street + flowers + letter(600, 290, 1.7, -4, "　不起") + `<g transform="rotate(-4 600 290)">${path("M452 236 h94 v94 h-94 Z", "none", "#8467B4", 5, 'stroke-dasharray="12 11"')}</g>` + stand(FRIENDS.street(), 280, G, 300) + stand(hero(look), 930, G, 300),
    (look) => place(villageScene("flower")) + street + flowers + letter(600, 190, 1.4, 2, "对不起") + stand(necromancer({ sad: true }), 600, G, 330) + stand(FRIENDS.street(), 280, G, 270) + stand(hero(look), 910, G, 290),
    (look) => place(villageScene("flower")) + street + flowers + glow(620, 390, 300) + stand(necromancer({ glad: true }), 730, G, 340) + stand(hero(look), 480, G, 310, true) + stand(FRIENDS.street(), 200, G - 60, 250) + star(600, 180, 28) + star(720, 130, 18) + star(500, 150, 18),
  ],
  gold: [
    (look) => place(villageScene("cloud")) + `<g transform="translate(980 ${G + 6})">${house(0, 0, 560, RED)}</g>` + board(735, 420, "学校", true).replaceAll("#53337A", INK) + stand(FRIENDS.gold(), 200, G, 330) + stand(hero(look), 460, G, 290, true) + stand(necromancer({ glad: true }), 990, G, 310),
    () => place(dojoScene({ lanterns: true }), 90, "") + stand(teacher(), 330, G, 360) + stand(necromancer({ glad: true, pupil: true }), 820, G, 360),
    (look) => place(dojoScene({ lanterns: false }), 90, "") + glow(600, 300, 330) + sheet("学生", 600, 160, 1, -2) + stand(necromancer({ glad: true, pupil: true }), 600, G + 4, 360) + stand(hero({ ...look, pose: "jump" }), 270, G - 16, 320, true) + stand(FRIENDS.gold(), 940, G, 330) + star(400, 170, 24) + star(800, 160, 24),
    (look) => place(dojoScene({ lanterns: true }), 90, "") + [["cloud", "sea", "home", "star", "rainbow", "school", "town", "bridge"], ["bamboo", "forest", "garden", "market", "street", "island", "pond", "gold"]].flatMap((row, r) => row.map((id, i) => stand(FRIENDS[id](), 84 + i * 145, G - 225 + r * 105, 172))).join("") + stand(teacher(), 157, G + 16, 180) + (look.pet ? stand(pet(look, "happy"), 1027, G + 16, 120) : "") + stand(hero(look), 447, G + 16, 185, true) + stand(necromancer({ glad: true, pupil: true }), 737, G + 16, 185),
  ],
});
export const friendly = (look) => svg(place(cityScene(), 80, "#33204F") + stand(hero({ ...look, pose: "attack" }), 300, G, 340, true) + stand(necromancer({ glad: true, pupil: true }), 880, G, 380));
export const storyPicture = (at, i, look, name = "大王") => svg(PICTURES[at][i](look, name));
