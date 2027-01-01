// The friends' homes: each has a room and four things to hide at. A thing stands on (x, y), drawn k times its size; `hit` is what he taps,
// `peek` is where the friend shows behind it, [x, y, width]. Friends keep their size (about 200 tall), so things must fit them: a chair comes to the chest.
import { CREAM, GOLD, INK, RED, cloud, ell, flat, line, oval, path, shape } from "./kit.js";
import { board, window_ } from "./house.js";
import { wideSky } from "./scenes.js";
import { atTime } from "./time.js";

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
// Book 1B, drawn but not in the game yet: move them into HOMES, with a snack each in SNACKS, once the parent has said yes.
const slab = (x, y, w, h, c) => box(x, y, w, h, c, flat(`M${x} ${y + h - 12} H${x + w} V${y + h + 4} H${x} Z`, SH, 0.16) + line(`M${x + w * 0.2} ${y + 12} h${w * 0.18} M${x + w * 0.62} ${y + h * 0.5} h${w * 0.14}`, SH, 4, 0.2), 14);
const stoneTable = () => shadow(150) + slab(-124, -112, 52, 112, "#9AA3AE") + slab(72, -112, 52, 112, "#9AA3AE") + slab(-166, -148, 332, 38, "#B4BCC4");
const openBook = () => shadow(120) + shape("M-122 -168 Q-60 -192 0 -164 Q60 -192 122 -168 V-6 Q60 -26 0 0 Q-60 -26 -122 -6 Z", "#8E2A20", "", 5) + shape("M-112 -172 Q-58 -192 0 -166 Q58 -192 112 -172 V-20 Q58 -38 0 -12 Q-58 -38 -112 -20 Z", "#FFFDF4", line("M0 -166 V-12", INK, 4) + [-132, -106, -80, -54].map((y) => line(`M-94 ${y - 6} Q-58 ${y - 18} -18 ${y} M94 ${y - 6} Q58 ${y - 18} 18 ${y}`, "#B9A98E", 5)).join(""), 4);
const poolBack = () => ell(0, -52, 140, 32, "#5B6672") + oval(0, -52, 138, 30, "#4C9DC4", 5);
const pool = () => ell(0, 4, 146, 12, SH, 0.18) + path("M-138 -52 C-138 -22 -76 -20 0 -20 C76 -20 138 -22 138 -52 V-26 C138 2 76 8 0 8 C-76 8 -138 2 -138 -26 Z", "#A9B2BC", INK, 5) + flat("M-132 -46 C-120 -26 -70 -24 0 -24 C70 -24 120 -26 132 -46 C110 -34 60 -32 0 -32 C-60 -32 -110 -34 -132 -46 Z", "#8CCBE6") + line("M-84 -16 V4 M-20 -18 V6 M50 -18 V6 M104 -20 V0", SH, 4, 0.25);
const leaf = (x, y, r, c) => at(x, y, `<g transform="rotate(${r})">${shape("M-34 0 Q-10 -26 34 0 Q-10 26 -34 0 Z", c, line("M-30 0 H30", SH, 3, 0.35), 3.4)}</g>`);
const leaves = () => shadow(130) + shape("M-128 0 C-126 -52 -84 -84 -40 -88 C0 -104 50 -100 76 -76 C112 -66 130 -34 128 0 Z", "#D98A3A", "", 4) + [[-92, -24, 20, "#E8A94C"], [-58, -62, -30, "#D8603A"], [-22, -24, 10, "#F2C14E"], [4, -78, -14, "#E8A94C"], [30, -40, 34, "#D8603A"], [60, -66, 22, "#F2C14E"], [84, -22, -18, "#E8A94C"], [-4, -52, 60, "#8FB24A"], [-106, -50, -50, "#F2C14E"]].map((l) => leaf(...l)).join("");
const ladder = () => shadow(70) + path("M-62 0 L-40 -330 M62 0 L40 -330", "none", INK, 24) + path("M-62 0 L-40 -330 M62 0 L40 -330", "none", LIGHT, 15) + [-50, -116, -182, -248, -304].map((y) => { const w = 62 + y * 0.066; return line(`M${-w} ${y} H${w}`, INK, 19) + line(`M${-w} ${y} H${w}`, WOOD, 11); }).join("");
const bigMelon = () => shadow(116) + shape("M-122 -84 C-122 -142 -66 -164 0 -164 C66 -164 122 -142 122 -84 C122 -24 66 0 0 0 C-66 0 -122 -24 -122 -84 Z", "#5FA84F", [-84, -42, 0, 42, 84].map((x) => path(`M${x * 0.5} -168 Q${x * 1.5} -84 ${x * 0.5} 4`, "none", "#2F6B3A", 13)).join("") + ell(-50, -124, 30, 13, "#fff", 0.28), 5) + path("M0 -162 q-4 -22 16 -30", "none", INK, 8);
const woodHorse = () => shadow(120) + path("M-116 -22 Q0 26 116 -22", "none", INK, 22) + path("M-116 -22 Q0 26 116 -22", "none", RED, 13) + path("M-58 -8 L-44 -70 H-22 L-34 0 Z M58 -8 L44 -70 H22 L34 0 Z", DARK, INK, 4) + path("M-84 -116 q-36 10 -28 56 q20 -8 30 -34 Z", "#8E5A2C", INK, 4)
  + shape("M-86 -124 C-60 -140 0 -128 30 -132 C40 -166 62 -196 92 -198 L124 -170 C134 -156 124 -144 110 -146 L86 -150 C84 -110 76 -66 44 -62 H-54 C-84 -66 -96 -100 -86 -124 Z", LIGHT, flat("M-96 -84 H90 V-50 H-96 Z", SH, 0.12), 5) + path("M84 -198 C50 -196 28 -168 24 -134 L40 -130 C44 -160 60 -180 86 -184 Z", "#8E5A2C", INK, 4) + path("M-44 -134 Q-10 -122 22 -134 L18 -100 H-40 Z", "#4C9DC4", INK, 4) + ell(98, -174, 5, 6, INK);
const bloom = (x, y, r, c, mid = "#FFD23F") => at(x, y, Array.from({ length: 6 }, (_, i) => `<g transform="rotate(${i * 60})">${oval(0, -r * 0.62, r * 0.4, r * 0.5, c, 3.4)}</g>`).join("") + oval(0, 0, r * 0.36, r * 0.36, mid, 3.4));
const flowers = () => shadow(104) + [[-98, -226], [98, -220], [0, -132], [-52, -126], [52, -122]].map(([x, y]) => line(`M${x * 0.5} -60 Q${x} ${y * 0.6} ${x} ${y}`, INK, 12) + line(`M${x * 0.5} -60 Q${x} ${y * 0.6} ${x} ${y}`, "#5FA45A", 6)).join("") + blade(-34, -104, -1) + blade(34, -100, 1) + blade(-12, -128, -1) + bloom(-98, -226, 48, RED) + bloom(98, -220, 48, RED) + bloom(-54, -126, 32, "#FFF6DC") + bloom(54, -122, 32, "#F2B33D") + bloom(0, -122, 40, RED)
  + shape("M-92 -76 H92 L74 0 H-74 Z", "#4C9DC4", flat("M20 -80 H96 V4 H10 Z", SH, 0.14) + line("M-84 -48 H84", CREAM, 7), 5) + box(-100, -90, 200, 26, "#6DB4D6", "", 8);
const sisterBedBack = () => box(-170, -210, 30, 210, WOOD, "", 12) + box(-160, -112, 320, 60, CREAM, "", 14) + box(-136, -146, 96, 50, "#fff", "", 20);
const sisterBed = () => shadow(176) + box(146, -138, 26, 138, WOOD, "", 12) + shape("M-150 -84 C-140 -116 -60 -124 0 -118 C60 -124 130 -122 150 -98 V-24 H-150 Z", "#F29AB0", [[-100, -62], [-40, -84], [24, -60], [84, -86], [118, -48]].map(([x, y]) => bloom(x, y, 15, "#fff")).join("") + flat("M-156 -40 H156 V-20 H-156 Z", SH, 0.14), 5) + box(-170, -44, 340, 26, WOOD, "", 10) + path("M-160 -20 V0 H-138 V-20 Z M138 -20 V0 H160 V-20 Z", DARK, INK, 4);
const robe = (x, c, trim) => path(`M${x - 22} -222 L${x - 60} -176 L${x - 42} -156 L${x - 32} -168 V-66 H${x + 32} V-168 L${x + 42} -156 L${x + 60} -176 L${x + 22} -222 L${x} -204 Z`, c, INK, 4) + line(`M${x - 18} -220 L${x + 6} -176 V-70 M${x + 18} -220 L${x + 6} -184`, trim, 5) + line(`M${x - 31} -128 H${x + 31}`, trim, 8) + line(`M${x} -222 V-238`, INK, 4);
const clothes = () => shadow(118) + path("M-112 0 L-104 -246 H104 L112 0", "none", INK, 17) + path("M-112 0 L-104 -246 H104 L112 0", "none", LIGHT, 9) + robe(-62, "#4C9DC4", CREAM) + robe(62, "#6DAA5E", "#FFD23F") + robe(0, RED, "#FFD23F");
const sofa = () => shadow(150) + box(-140, -156, 280, 110, "#8C79C9", [-46, 46].map((x) => line(`M${x} -150 V-60`, SH, 4, 0.22)).join(""), 26) + box(-120, -76, 240, 44, "#A998DC", "", 14) + box(-158, -104, 46, 88, "#7B68BA", "", 18) + box(112, -104, 46, 88, "#7B68BA", "", 18) + path("M-136 -18 V0 H-114 V-18 Z M114 -18 V0 H136 V-18 Z", DARK, INK, 4) + bloom(-76, -98, 24, "#F2B33D", CREAM);
const moon = () => ell(0, 4, 118, 11, SH, 0.24) + ell(0, -96, 150, 138, "#FFE9A0", 0.16) + shape("M-128 -150 C-136 -60 -74 0 0 0 C74 0 136 -60 128 -150 C104 -96 56 -72 0 -72 C-56 -72 -104 -96 -128 -150 Z", "#FFD968", flat("M-140 -60 C-80 -10 80 -10 140 -60 V10 H-140 Z", "#E8A93C", 0.5) + ell(-60, -46, 12, 8, "#E8B94C") + ell(36, -36, 16, 9, "#E8B94C"), 5);
const starPath = (r, k = 0.52) => "M" + Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5, q = i % 2 ? r * k : r; return `${(Math.sin(a) * q).toFixed(1)} ${(-Math.cos(a) * q).toFixed(1)}`; }).join(" L ") + " Z";
const bigStar = () => ell(0, 2, 92, 10, SH, 0.24) + at(0, -100, ell(0, 0, 138, 130, "#FFE9A0", 0.18) + shape(starPath(124), "#FFE27A", flat("M-130 34 H130 V130 H-130 Z", "#E8A93C", 0.4) + ell(-28, -34, 16, 11, "#fff", 0.6), 6));
const hill = () => shadow(150) + shape("M-158 0 C-120 -40 -96 -150 -34 -168 C0 -178 24 -140 46 -126 C74 -112 84 -128 104 -96 C128 -58 140 -20 158 0 Z", "#6F8FD0", flat("M20 -180 C60 -100 60 -40 20 6 H170 V-180 Z", SH, 0.14) + path("M-84 -124 C-70 -156 -50 -174 -24 -174 C0 -174 18 -148 34 -134 L14 -112 L-8 -128 L-34 -104 L-56 -124 Z", "#F4F7FF", INK, 3), 5);
const tuft = (x, h, c) => path(`M${x - 17} 0 Q${x - 12} ${-h * 0.6} ${x + 6} ${-h} Q${x + 12} ${-h * 0.5} ${x + 17} 0 Z`, c, INK, 3.4);
const grassBack = () => [[-96, 96], [-60, 124], [-22, 140], [18, 132], [58, 126], [94, 92]].map(([x, h]) => tuft(x, h, "#3F8A7A")).join("");
const grass = () => shadow(130) + [[-116, 78], [-82, 108], [-48, 90], [-14, 112], [20, 92], [54, 114], [88, 92], [116, 74]].map(([x, h], i) => tuft(x, h, i % 2 ? "#5FB08A" : "#4E9C7E")).join("");
const blocks = (c) => Array.from({ length: 17 }, (_, r) => line(`M-900 ${-850 + r * 84} H2100`, c, 4, 0.6) + Array.from({ length: 22 }, (_, i) => line(`M${-880 + i * 140 + (r % 2) * 70} ${-850 + r * 84} v${r === 16 ? 6 : 84}`, c, 4, 0.6)).join("")).join("");
export const fruit = () => svg("-70 -60 140 120", path("M0 -26 Q2 -46 16 -54", "none", INK, 6) + path("M4 -36 Q26 -56 50 -42 Q30 -22 4 -36 Z", "#6DAA5E", INK, 3.4) + shape("M0 -28 C-20 -40 -52 -30 -50 6 C-48 40 -22 54 0 46 C22 54 48 40 50 6 C52 -30 20 -40 0 -28 Z", "#E8553C", flat("M12 -40 C40 0 30 40 0 54 H60 V-40 Z", SH, 0.13) + ell(-24, -8, 9, 13, "#fff", 0.5), 4.6));
export const HOMES_1B = {
  school: {
    room: (time = "day") => view(wall("#D5DADD", "#A3ADB6", "#C9B48F", "#9A835C") + blocks("#B4BDC4") + flat("M-900 500 H2100 V626 H-900 Z", "#A3ADB6") + line("M-900 500 H2100 M-900 626 H2100", INK, 4) + window_(time, [640, 246, 104]) + shelf(860, 250, ["#D8432F", "#4C9DC4", "#6DAA5E", "#E8BE4A", "#8C79C9", "#D8432F"].map((c, i) => box(880 + i * 32, 178 + (i % 3) * 8, 26, 72 - (i % 3) * 8, c, "", 4)).join(""))),
    things: [thing("gate", 196, 634, 0.95, [-116, -330, 232, 336], [-206, -222, 180], "石 shí|门 mén", "Stone door", "石 shí|门 mén|后 hòu|面 miàn", "I am behind the stone door.", slab(-112, -330, 224, 50, "#8E9BA8") + slab(-112, -284, 40, 284, "#9AA3AE") + slab(72, -284, 40, 284, "#9AA3AE") + slab(-74, -286, 148, 288, "#B9C1C8") + oval(46, -140, 12, 12, GOLD, 4) + `<text x="-8" y="-170" text-anchor="middle" font-size="62" font-family="'LXGW WenKai',KaiTi,serif" fill="#5E6872">石</text>`),
      thing("slab", 530, 690, 1, [-166, -150, 332, 150], [-76, -136, 152], "石 shí|桌 zhuō", "Stone table", "石 shí|桌 zhuō|下 xià|面 miàn", "I am under the stone table.", stoneTable()),
      thing("pool", 812, 700, 0.9, [-140, -84, 280, 92], [-84, -212, 168], "水 shuǐ|池 chí", "Pool", "水 shuǐ|池 chí|里 lǐ", "I am in the pool.", pool(), poolBack()),
      thing("bigbook", 1046, 690, 0.94, [-122, -186, 244, 186], [-88, -266, 176], "大 dà|书 shū", "Big book", "大 dà|书 shū|后 hòu|面 miàn", "I am behind the big book.", openBook())],
  },
  forest: {
    room: (time = "day") => view(wall("#E9CF9F", "#C79A5E", "#B9814A", "#7A4F2A") + Array.from({ length: 17 }, (_, i) => line(`M-900 ${-860 + i * 82} H2100`, "#CFAE76", 5, 0.8)).join("") + line("M-900 500 H2100", INK, 4) + window_(time, [600, 246, 104]) + path("M-900 40 Q-300 120 200 60 Q700 0 1180 70 Q1600 120 2100 40", "none", INK, 15) + path("M-900 40 Q-300 120 200 60 Q700 0 1180 70 Q1600 120 2100 40", "none", "#6DAA5E", 8) + [[-500, 92, 60], [-160, 84, 110], [70, 88, 80], [300, 62, 100], [450, 46, 70], [780, 42, 100], [930, 54, 70], [1120, 78, 110], [1400, 104, 80], [1750, 90, 100]].map(([x, y, r], i) => leaf(x, y + 24, r, i % 2 ? "#7DB85A" : "#4E9A52")).join("")),
    things: [thing("ladder", 170, 684, 1, [-74, -340, 148, 340], [-92, -270, 184], "梯 tī|子 zi", "Ladder", "梯 tī|子 zi|后 hòu|面 miàn", "I am behind the ladder.", ladder()),
      thing("leaves", 530, 694, 1, [-132, -104, 264, 104], [-78, -192, 156], "叶 yè|子 zi", "Leaves", "叶 yè|子 zi|下 xià|面 miàn", "I am under the leaves.", leaves()),
      thing("woodhorse", 806, 690, 0.9, [-124, -204, 254, 212], [-112, -262, 176], "木 mù|马 mǎ", "Wooden horse", "木 mù|马 mǎ|后 hòu|面 miàn", "I am behind the wooden horse.", woodHorse()),
      thing("melon", 1046, 690, 0.9, [-122, -164, 244, 164], [-88, -268, 176], "大 dà|西 xī|瓜 guā", "Big watermelon", "大 dà|西 xī|瓜 guā|后 hòu|面 miàn", "I am behind the big watermelon.", bigMelon())],
  },
  garden: {
    room: (time = "day") => view(wall("#FBE3E0", "#EFB3B4", "#D9A878", "#A8764A") + Array.from({ length: 30 }, (_, i) => bloom(-860 + i * 100, 80 + (i % 3) * 130, 15, i % 2 ? "#F6C6C8" : "#FBF0E0", "#F2D79A")).join("").replaceAll(INK, "#EDBDBB") + window_(time, [560, 246, 104]) + line("M700 92 Q880 168 1130 92", INK, 4) + [[740, 110], [815, 130], [890, 138], [965, 134], [1040, 120], [1100, 104]].map(([x, y], i) => path(`M${x - 24} ${y} H${x + 24} L${x} ${y + 44} Z`, [RED, "#FFD23F", "#4C9DC4", "#6DAA5E"][i % 4], INK, 4)).join("")),
    things: [thing("flowers", 176, 690, 0.95, [-144, -274, 288, 274], [-90, -262, 180], "红 hóng|花 huā", "Red flowers", "红 hóng|花 huā|后 hòu|面 miàn", "I am behind the red flowers.", flowers()),
      thing("quilt", 530, 696, 1, [-172, -210, 344, 210], [-142, -226, 156], "被 bèi|子 zi", "Quilt", "被 bèi|子 zi|里 lǐ", "I am in the quilt.", sisterBed(), sisterBedBack()),
      thing("clothes", 830, 690, 0.94, [-116, -254, 232, 254], [-88, -326, 176], "衣 yī|服 fu", "Clothes", "衣 yī|服 fu|后 hòu|面 miàn", "I am behind the clothes.", clothes()),
      thing("sofa", 1060, 690, 0.66, [-160, -160, 320, 160], [-88, -214, 176], "沙 shā|发 fā", "Sofa", "沙 shā|发 fā|后 hòu|面 miàn", "I am behind the sofa.", sofa())],
  },
  star: {
    room: () => atTime(wideSky(), "night").replace("</svg>", `${Array.from({ length: 26 }, (_, i) => at(-820 + i * 110, 70 + ((i * 97) % 300), flat(starPath(i % 3 ? 9 : 16), "#FFE9A0", 0.9))).join("")}${flat("M-900 640 Q-300 596 300 632 T1400 624 T2100 640 V1700 H-900 Z", "#3E4A8C")}${line("M-900 640 Q-300 596 300 632 T1400 624 T2100 640", INK, 4)}${flat("M-900 740 Q0 700 900 742 T2100 730 V1700 H-900 Z", "#34407C")}</svg>`),
    things: [thing("hill", 176, 690, 1, [-158, -174, 316, 174], [-96, -284, 176], "小 xiǎo|山 shān", "Little hill", "小 xiǎo|山 shān|后 hòu|面 miàn", "I am behind the little hill.", hill()),
      thing("grass", 540, 696, 1, [-134, -140, 268, 140], [-86, -226, 172], "青 qīng|草 cǎo", "Green grass", "青 qīng|草 cǎo|里 lǐ", "I am in the green grass.", grass(), grassBack()),
      thing("moon", 812, 690, 0.94, [-132, -154, 264, 154], [-88, -236, 176], "月 yuè|亮 liang", "Moon", "月 yuè|亮 liang|后 hòu|面 miàn", "I am behind the moon.", moon()),
      thing("star", 1052, 694, 0.86, [-122, -226, 244, 226], [-88, -292, 176], "大 dà|星 xīng|星 xing", "Big star", "大 dà|星 xīng|星 xing|后 hòu|面 miàn", "I am behind the big star.", bigStar())],
  },
};
// the friend at a thing: crouching when it is under it (the head as it is, the body pressed together)
export function hiding(friend, { peek: [x, y, w], low }) {
  const art = (view, top, h, how = "") => `<svg x="${x}" y="${top}" width="${w}" height="${h}" viewBox="${view}" overflow="hidden" preserveAspectRatio="none"${how}>${friend.replace("<svg ", '<svg width="240" height="300" ')}</svg>`;
  if (!low) return friend.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.25}" `);
  const head = (w * 164) / 240;
  return art("0 0 240 164", y, head) + art("0 164 240 136", y + head, -y - head + 6);
}
