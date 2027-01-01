// The friends' homes: each has a room and four things to hide at. A thing stands on (x, y), drawn k times its size; `hit` is what he taps,
// `peek` is where the friend shows behind it, [x, y, width]. Friends keep their size (about 200 tall), so things must fit them: a chair comes to the chest.
import { CREAM, GOLD, INK, RED, cloud, ell, flat, line, oval, path, shape } from "./kit.js";
import { board, window_ } from "./house.js";
import { wideSky } from "./scenes.js";

const WOOD = "#C98F54", DARK = "#8A5A3A", LIGHT = "#E3B06A", SH = "#2B1238";
const svg = (view, b) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" overflow="visible">${b}</svg>`;
const at = (x, y, s, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})">${s}</g>`;
const box = (x, y, w, h, c, inside = "", r = 12) => shape(`M${x + r} ${y} H${x + w - r} Q${x + w} ${y} ${x + w} ${y + r} V${y + h - r} Q${x + w} ${y + h} ${x + w - r} ${y + h} H${x + r} Q${x} ${y + h} ${x} ${y + h - r} V${y + r} Q${x} ${y} ${x + r} ${y} Z`, c, inside, 4);
// wide enough for a phone: the room goes on past the stage on both sides
const wall = (c, low, floor, plank) => `<rect x="-900" y="-900" width="3000" height="1530" fill="${c}"/>${flat("M-900 500 H2100 V626 H-900 Z", low)}${line("M-900 500 H2100", INK, 4)}${flat("M-900 626 H2100 V1700 H-900 Z", floor)}${line("M-900 626 H2100", INK, 4)}${line("M-900 690 H2100 M-900 760 H2100", plank, 4, 0.55)}`;
const shadow = (w) => ell(0, 2, w, 11, SH, 0.18);

// things
const door = (c) => path("M-92 0 V-330 H62 V0 Z", "#5B3A2E", INK, 5) + shape("M-70 0 V-312 L92 -336 V22 Z", c, [-250, -130].map((y) => path(`M-46 ${y} L68 ${y - 14} V${y + 84} L-46 ${y + 88} Z`, "none", SH, 4, 'opacity="0.35"')).join(""), 5) + oval(72, -150, 9, 9, GOLD, 3.4);
const bun = (x, y) => at(x, y, shape("M-34 0 C-38 -26 -14 -42 0 -48 C14 -42 38 -26 34 0 Z", CREAM, flat("M8 -50 H50 V4 H14 Z", "#D9CDB8", 0.5), 3.6) + line("M0 -46 L-6 -32 M0 -46 L8 -32", "#B99F7A", 3));
const table = (top) => shadow(150) + path("M-112 -120 L-124 0 H-98 L-84 -120 Z M112 -120 L124 0 H98 L84 -120 Z", DARK, INK, 4) + top + box(-164, -146, 328, 34, WOOD, flat("M-170 -124 H170 V-108 H-170 Z", SH, 0.16), 14);
const steamer = [-34, 34, 0].map((x, i) => bun(x, i < 2 ? -164 : -192)).join("") + shape("M-84 -168 H84 L78 -146 H-78 Z", "#E3B878", line("M-82 -157 H82", "#A87436", 3), 4);
const chair = () => shadow(92) + shape("M-74 -120 V-236 Q-74 -262 -48 -262 H48 Q74 -262 74 -236 V-120 Z", RED, [-36, 0, 36].map((x) => line(`M${x} -240 V-130`, "#8E2420", 4, 0.6)).join(""), 4) + path("M-72 -92 V0 H-54 V-92 Z M72 -92 V0 H54 V-92 Z", DARK, INK, 4) + box(-88, -126, 176, 40, "#E98A7C", flat("M-90 -104 H90 V-84 H-90 Z", "#B9473C", 0.5));
const chestBack = (c) => box(-104, -196, 208, 70, c, line("M-90 -160 H90", SH, 4, 0.25));
const chestFront = (c) => shadow(112) + box(-112, -122, 224, 122, c, flat("M-120 -20 H120 V4 H-120 Z", SH, 0.16) + line("M-114 -62 H114", SH, 4, 0.25), 10) + box(-18, -96, 36, 42, GOLD, "", 6);
const stalk = (x, h, w = 20) => path(`M${x - w / 2} 0 V${-h} H${x + w / 2} V0 Z`, "#7DB85A", INK, 4) + Array.from({ length: Math.floor(h / 58) }, (_, i) => line(`M${x - w / 2} ${-50 - i * 58} H${x + w / 2}`, "#3F7F4A", 4)).join("");
const blade = (x, y, d) => path(`M${x} ${y} q${d * 34} -30 ${d * 78} -14 q${d * -30} 26 ${d * -78} 14 Z`, "#4E9A52", INK, 3.4);
const bamboo = () => shadow(96) + [[-52, 300], [-18, 380], [20, 330], [56, 270]].map(([x, h]) => stalk(x, h)).join("") + [[-52, -270, -1], [-18, -350, -1], [-18, -300, 1], [20, -310, 1], [56, -240, 1], [-52, -190, -1], [56, -170, 1], [20, -230, -1]].map((b) => blade(...b)).join("") + box(-88, -70, 176, 70, "#D9823B", flat("M20 -74 H92 V4 H16 Z", SH, 0.14));
const bambooBed = () => shadow(170) + [-150, 150].map((x) => stalk(x, 190, 24)).join("") + box(-150, -138, 300, 30, "#9CCB7A", [-90, -30, 30, 90].map((x) => line(`M${x} -140 V-106`, "#3F7F4A", 3, 0.6)).join("")) + box(-136, -168, 272, 36, "#F3E3B4", flat("M-40 -172 H140 V-130 H-40 Z", "#5FA45A")) + box(-130, -192, 84, 36, CREAM);
const stone = (c = "#8E9BA8", low = "#66747F") => shadow(126) + shape("M-124 0 C-136 -70 -96 -150 -24 -156 C60 -162 132 -96 124 0 Z", c, flat("M-130 0 C-50 -24 50 -6 130 -60 V6 H-130 Z", low, 0.7) + ell(-50, -112, 34, 14, "#fff", 0.3), 4.6);
const boat = () => ell(0, 2, 196, 12, SH, 0.18) + shape("M-206 -104 C-140 -84 140 -84 206 -104 C196 -40 160 0 116 0 H-116 C-160 0 -196 -40 -206 -104 Z", "#3F8FC8", flat("M-210 -40 H210 V6 H-210 Z", "#2B6FA6") + line("M-200 -66 C-120 -50 120 -50 200 -66", CREAM, 7), 5);
const boatBack = () => path("M-206 -104 C-140 -132 140 -132 206 -104 C140 -84 -140 -84 -206 -104 Z", "#6B4630", INK, 5);
const barrel = () => shadow(74) + shape("M-66 -150 H66 C84 -100 84 -50 66 0 H-66 C-84 -50 -84 -100 -66 -150 Z", WOOD, [-30, 0, 30].map((x) => line(`M${x} -150 Q${x * 1.3} -75 ${x} 0`, DARK, 3, 0.6)).join("") + [-118, -36].map((y) => line(`M-90 ${y} Q0 ${y + 14} 90 ${y}`, "#6E7F8E", 11)).join(""), 4.6);
const barrelBack = () => oval(0, -150, 66, 18, "#5B3A2E", 4.6);
// drawn upright, then tipped over so that its rim and the end of its handle both touch the floor
const umbrella = () => ell(-10, 2, 112, 9, SH, 0.18) + `<g transform="translate(0 -84) rotate(-40)">` + line("M0 -120 V104", INK, 13) + line("M0 -120 V104", LIGHT, 7) + line("M0 84 V106", INK, 17) + line("M0 86 V104", "#8E2420", 11)
  + shape("M-130 0 C-124 -74 -60 -118 0 -126 C60 -118 124 -74 130 0 Q98 -24 65 0 Q33 -24 0 0 Q-33 -24 -65 0 Q-98 -24 -130 0 Z", RED, flat("M0 -130 C60 -118 130 -74 134 6 H65 C62 -50 36 -96 0 -130 Z", SH, 0.13) + line("M-112 -46 Q0 -84 112 -46", CREAM, 7, 0.9) + line("M0 -126 C-36 -96 -62 -50 -65 0 M0 -126 V0 M0 -126 C36 -96 62 -50 65 0", "#8E2420", 3.6), 5) + path("M-9 -122 L-6 -142 H6 L9 -122 Z", GOLD, INK, 4) + "</g>";
const puff = () => cloud(0, -24, 1.9, ["#FFFFFF", "#EAF1FF", "#CFDCF7"], INK).replace(/<path d="M-92 12[^>]*>/, ""); // without the lines below it
const pine = () => shadow(70) + path("M-20 0 C-10 -90 -34 -150 -8 -230 L16 -230 C4 -150 30 -90 24 0 Z", DARK, INK, 4.6) + [[-52, -186, 100, 62], [56, -208, 104, 64], [0, -262, 104, 74]].map(([x, y, rx, ry]) => shape(`M${x - rx} ${y} A${rx} ${ry} 0 0 1 ${x + rx} ${y} Q${x} ${y + 26} ${x - rx} ${y} Z`, "#4F9A5B", ell(x - 20, y - 18, 36, 9, "#8CC98A", 0.8), 4.6)).join("");
const nestBack = () => path("M-130 -76 C-90 -104 90 -104 130 -76 C90 -56 -90 -56 -130 -76 Z", "#6B4630", INK, 4.6);
const nest = () => shadow(120) + shape("M-134 -78 C-70 -58 70 -58 134 -78 C126 -24 84 0 0 0 C-84 0 -126 -24 -134 -78 Z", "#B98254", line("M-126 -56 C-60 -30 60 -34 124 -58 M-110 -30 C-40 -8 50 -14 112 -36 M-90 -60 L-40 -10 M-30 -62 L40 -6 M40 -60 L-10 -4 M100 -60 L60 -10", "#7A4F2A", 4), 4.6);

const shelf = (x, y, things) => things + board(x, y, 250, 20, WOOD);
const bowl = (x, y, c) => at(x, y, path("M-32 -30 H32 Q28 0 12 0 H-12 Q-28 0 -32 -30 Z", c, INK, 3.6) + line("M-27 -18 H27", "#fff", 3.4, 0.7));
const jar = (x, y, c) => at(x, y, box(-24, -58, 48, 58, c) + box(-18, -72, 36, 18, LIGHT, "", 5));
const fishUp = (x, y, c) => at(x, y, line("M0 -60 V-38", INK, 3) + shape("M0 -40 C24 -22 24 14 0 34 C-24 14 -24 -22 0 -40 Z", c, flat("M0 -44 H30 V40 H0 Z", SH, 0.14), 4) + path("M0 30 L-20 54 H20 Z", c, INK, 4) + ell(-7, -18, 3.6, 3.6, INK));

// name: to hear when he taps it. clue: where the friend says it is
const thing = (id, x, y, k, hit, peek, zh, en, clue, where, front, back = "") => ({ id, x, y, hit: hit.map((n) => n * k), peek, zh, en, clue: `我 wǒ|在 zài|${clue}|。`, where, front: at(0, 0, front, k), back: at(0, 0, back, k), low: clue.includes("下") });
const DOOR = (x, c) => thing("door", x, 626, 0.9, [-96, -336, 192, 350], [-150, -222, 180], "门 mén", "Door", "门 mén|后 hòu|面 miàn", "I am behind the door.", door(c));
const view = (body) => svg("0 0 1180 820", body);
export const HOMES = {
  home: {
    room: (time = "day") => view(wall("#F6DDB0", "#D98F6A", "#C98F54", "#8A5A3A") + window_(time, [560, 250, 100]) + shelf(770, 250, bowl(820, 250, "#4C9DC4") + bowl(900, 250, RED) + jar(976, 250, "#7DB8A4")) + fishUp(1086, 220, "#E98A7C")),
    things: [DOOR(190, "#B8503C"), thing("table", 530, 690, 1, [-170, -190, 340, 190], [-76, -136, 152], "圆 yuán|桌 zhuō", "Round table", "桌 zhuō|子 zi|下 xià|面 miàn", "I am under the table.", table(at(0, -146, at(0, 146, steamer), 0.62))),
      thing("chair", 800, 680, 0.66, [-90, -262, 180, 262], [-88, -280, 176], "椅 yǐ|子 zi", "Chair", "椅 yǐ|子 zi|后 hòu|面 miàn", "I am behind the chair.", chair()),
      thing("box", 1030, 690, 0.8, [-114, -198, 228, 198], [-84, -216, 168], "木 mù|箱 xiāng|子 zi", "Wooden box", "木 mù|箱 xiāng|子 zi|里 lǐ", "I am in the wooden box.", chestFront("#B97A45"), chestBack("#D99A5C"))],
  },
  bamboo: {
    room: (time = "day") => view(wall("#DDEBC0", "#A9CF8A", "#D9B26A", "#A87B3A") + Array.from({ length: 38 }, (_, i) => line(`M${-880 + i * 78} -900 V500`, "#BFD79C", 5, 0.8)).join("") + window_(time, [800, 246, 104]) + board(430, 170, 190, 130, "#7DB85A") + `<rect x="446" y="186" width="158" height="98" fill="${CREAM}" stroke="${INK}" stroke-width="3"/>` + at(525, 284, [-30, 0, 30].map((x, i) => stalk(x, 66 + i * 8, 9)).join("") + blade(0, -60, -1) + blade(30, -70, 1), 0.95)),
    things: [thing("bamboo", 170, 680, 0.95, [-110, -380, 220, 380], [-92, -266, 184], "竹 zhú|子 zi", "Bamboo", "竹 zhú|子 zi|后 hòu|面 miàn", "I am behind the bamboo.", bamboo()),
      thing("bed", 530, 690, 1, [-166, -200, 332, 200], [-76, -136, 152], "竹 zhú|床 chuáng", "Bamboo bed", "竹 zhú|床 chuáng|下 xià|面 miàn", "I am under the bamboo bed.", bambooBed()),
      thing("stone", 812, 684, 0.84, [-126, -158, 252, 158], [-88, -244, 176], "大 dà|石 shí|头 tou", "Big stone", "大 dà|石 shí|头 tou|后 hòu|面 miàn", "I am behind the big stone.", stone()),
      thing("box", 1040, 690, 0.8, [-114, -198, 228, 198], [-84, -216, 168], "绿 lǜ|箱 xiāng|子 zi", "Green box", "绿 lǜ|箱 xiāng|子 zi|里 lǐ", "I am in the green box.", chestFront("#6DAA5E"), chestBack("#8CC98A"))],
  },
  sea: {
    room: (time = "day") => view(wall("#BFE0E6", "#6FB0C4", "#D9B98A", "#A8845A") + Array.from({ length: 12 }, (_, i) => line(`M-900 ${-300 + i * 68} H2100`, "#A3CDD6", 4, 0.8)).join("") + window_(time, [520, 244, 104]) + line("M760 150 H1120", INK, 7) + line("M760 150 H1120", LIGHT, 3) + [800, 890, 980, 1070].map((x, i) => fishUp(x, 212, ["#F2A63B", "#E98A7C", "#7DB8D4", "#F2A63B"][i])).join("")),
    things: [DOOR(170, "#3F7FB0"), thing("boat", 520, 700, 0.9, [-208, -130, 416, 130], [-88, -222, 176], "小 xiǎo|船 chuán", "Little boat", "小 xiǎo|船 chuán|里 lǐ", "I am in the little boat.", boat(), boatBack()),
      thing("barrel", 806, 676, 0.84, [-80, -170, 160, 170], [-78, -234, 156], "木 mù|桶 tǒng", "Barrel", "木 mù|桶 tǒng|里 lǐ", "I am in the barrel.", barrel(), barrelBack()),
      thing("umbrella", 1040, 690, 0.94, [-130, -200, 250, 200], [-122, -274, 176], "红 hóng|伞 sǎn", "Red umbrella", "红 hóng|伞 sǎn|后 hòu|面 miàn", "I am behind the red umbrella.", umbrella())],
  },
  cloud: {
    room: () => wideSky().replace("</svg>", `${ell(960, 190, 74, 74, "#FFF3C4", 0.35)}${ell(960, 190, 56, 56, "#FFF3C4")}${Array.from({ length: 14 }, (_, i) => cloud(-800 + i * 210, 650 + (i % 2) * 14, 1.9, ["#FFFFFF", "#F1F5FF", "#DCE6FA"], "#B5C3E0")).join("")}${flat("M-900 660 H2100 V1700 H-900 Z", "#F4F7FF")}${Array.from({ length: 10 }, (_, i) => line(`M${-700 + i * 260} ${726 + (i % 3) * 30} h90 q24 -2 20 -20`, "#C3D0EA", 5)).join("")}</svg>`),
    things: [thing("pine", 180, 694, 1, [-150, -345, 310, 345], [-106, -228, 176], "大 dà|树 shù", "Big tree", "大 dà|树 shù|后 hòu|面 miàn", "I am behind the big tree.", pine()),
      thing("nest", 540, 700, 1, [-134, -104, 268, 104], [-84, -206, 168], "鸟 niǎo|窝 wō", "Nest", "鸟 niǎo|窝 wō|里 lǐ", "I am in the nest.", nest(), nestBack()),
      thing("puff", 800, 700, 0.84, [-170, -130, 340, 130], [-84, -214, 172], "白 bái|云 yún", "White cloud", "白 bái|云 yún|后 hòu|面 miàn", "I am behind the white cloud.", puff()),
      thing("stone", 1050, 690, 0.84, [-126, -158, 252, 158], [-88, -244, 176], "大 dà|石 shí|头 tou", "Big stone", "大 dà|石 shí|头 tou|后 hòu|面 miàn", "I am behind the big stone.", stone("#B7A6D6", "#8F7DB5"))],
  },
};
// the friend at a thing: crouching when it is under it (the head as it is, the body pressed together)
export function hiding(friend, { peek: [x, y, w], low }) {
  const art = (view, top, h, how = "") => `<svg x="${x}" y="${top}" width="${w}" height="${h}" viewBox="${view}" overflow="hidden" preserveAspectRatio="none"${how}>${friend.replace("<svg ", '<svg width="240" height="300" ')}</svg>`;
  if (!low) return friend.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.25}" `);
  const head = (w * 164) / 240;
  return art("0 0 240 164", y, head) + art("0 164 240 136", y + head, -y - head + 6);
}
