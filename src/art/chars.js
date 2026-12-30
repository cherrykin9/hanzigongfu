// Characters as SVG strings, 240x300, feet at y=286.
import { INK, GOLD, CREAM, RED, path, line, flat, ell, oval, shape, flip, both, ribbon } from "./kit.js";
const SH = "#2B1238";
const wrap = (b, sh = 60) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300" overflow="visible">${ell(120, 287, sh, 8, "#1B2B3A", 0.22)}${b}</svg>`;
const FACE = "M66 102 C64 66 90 50 120 50 C150 50 176 66 174 102 C173 134 148 157 120 157 C92 157 67 134 66 102 Z";
const face = (skin, shade = "#C4503A") => shape(FACE, skin, flat("M178 60 C178 120 166 150 120 162 L190 170 Z M178 60 C170 128 150 148 112 158 L180 164 Z", shade, 0.16) + ell(96, 72, 34, 16, "#fff", 0.18));
const cheeks = (c = "#EE6F5E") => both(ell(83, 134, 11, 7, c, 0.42) + line("M79 132 l-2 5 M85 132 l-2 5", c, 2, 0.7));
const eye = (iris) => ell(98, 118, 9, 12, INK) + ell(98, 122, 6.4, 7, iris) + ell(95, 113, 3.4, 4.2, "#fff") + ell(101, 124, 1.8, 2.2, "#fff", 0.9) + line("M88 110 Q97 102 108 108", INK, 3.4);
const eyes = (iris = "#8A4A2C") => eye(iris) + `<g transform="translate(44 0)">${eye(iris).replace("M88 110 Q97 102 108 108", "M88 108 Q99 102 108 110")}</g>`;
const brow = (a, c = INK) => both(flat(`M84 ${100 - a} Q98 ${93 - a / 3} 110 ${100 + a} L108 ${105 + a} Q97 ${99} 85 ${104 - a} Z`, c));
const grin = path("M106 136 Q120 143 134 135 Q133 152 120 152 Q107 152 106 136 Z", "#8E2B2B") + flat("M112 148 Q120 141 129 147 Q126 151 120 151 Q114 151 112 148 Z", "#F08A7C") + flat("M109 138 Q120 143 131 138 L130 141 Q120 145 110 141 Z", "#fff");
const worry = path("M109 146 Q120 133 131 146 Q120 141 109 146 Z", "#8E2B2B"); // for sad: true, in the story
const smile = line("M108 137 Q120 149 132 137");
const pout = line("M109 144 Q120 135 131 144");
const fangs = both(path("M108 139 L111 147 L115 142 Z", "#fff", INK, 2));
const boot = (c, trim) => shape("M86 260 L114 260 C115 270 116 278 114 286 L78 286 C64 286 64 273 75 271 C83 270 87 268 86 260 Z", c, flat("M60 281 H120 V290 H60 Z", CREAM) + flat("M80 262 H120 V268 H80 Z", trim)) + line("M66 281 H114", INK, 2);
const turn = (t, s) => (t ? `<g transform="${t}">${s}</g>` : s);
const leg = (pants, shoe) => shape("M97 228 C82 242 80 256 87 264 L113 264 C119 254 120 244 120 230 Z", pants, flat("M108 228 L124 228 L118 268 L104 268 Z", SH, 0.2)) + shoe;
const legs = (pants, b = "#3B2A3E", trim = GOLD) => both(leg(pants, boot(b, trim)));
// overlapping collar closes left-over-right (a "y" seen from the front); the reverse is for burial clothes
const collar = (c, under) => path("M100 149 L122 178 L128 170 L112 148 Z", c, INK, 2.4) + path("M128 148 L142 150 C136 172 118 188 98 196 L92 188 C110 178 122 166 128 148 Z", c, INK, 2.4) + flat("M112 149 L128 149 L121 164 Z", under);
const ROBE = "M92 151 C104 146 136 146 148 151 C158 176 162 208 172 238 Q146 250 120 246 Q94 250 68 238 C78 208 82 176 92 151 Z";
const LONG = "M92 151 C104 146 136 146 148 151 C158 180 164 222 172 262 Q146 274 120 270 Q94 274 68 262 C76 222 82 180 92 151 Z";
const robe = (d, c, inside = "") => shape(d, c, flat("M140 140 C150 190 156 220 160 280 L190 280 L180 140 Z", SH, 0.18) + line("M94 206 Q90 226 84 250 M146 206 Q150 226 154 250", SH, 3, 0.25) + inside);
const sash = (c) => shape("M83 197 Q120 212 157 197 L161 215 Q120 231 79 215 Z", c, flat("M78 211 Q120 226 162 211 L162 232 H78 Z", SH, 0.2), 3) + line("M88 204 Q120 216 152 204", "#fff", 2, 0.35);
const knot = (c) => shape("M100 216 C98 232 92 244 82 256 L98 262 C107 250 112 236 112 220 Z", c, "", 3) + shape("M108 218 C114 230 116 244 114 260 L130 256 C130 240 124 226 118 216 Z", c, flat("M118 214 L134 260 H122 Z", SH, 0.18), 3) + oval(109, 217, 9, 8, c);
const fist = (skin) => shape("M52 203 C44 207 42 219 49 225 C57 231 70 228 73 219 C75 210 70 203 62 202 Z", skin, ell(66, 224, 10, 5, "#C4503A", 0.25)) + line("M50 214 Q55 212 58 215 M52 220 Q57 218 60 221", INK, 2, 0.7);
const sleeve = (c, cuff) => shape("M98 153 C78 156 58 176 45 200 C52 211 68 215 80 210 C86 197 96 187 104 180 Z", c, flat("M40 214 C60 220 84 214 106 178 L96 176 C84 192 70 204 44 202 Z", SH, 0.16) + path("M42 197 C54 208 70 211 84 206 L80 218 L40 210 Z", cuff, INK, 2.4));
const arm = (c, cuff, skin) => fist(skin) + sleeve(c, cuff);
const elf = (skin) => both(shape("M72 106 C58 100 44 90 36 78 C40 104 52 122 72 128 Z", skin, flat("M66 110 C56 104 50 98 45 91 C50 106 58 116 68 121 Z", "#D9707A", 0.45)));
const swirl = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})">${line("M-14 6 C-20 -6 -4 -14 2 -4 C4 2 -4 4 -5 -1 M2 -4 C8 -14 22 -8 16 3 C12 8 6 4 9 0 M-16 9 H18", c, 3)}</g>`;

// transforms for [left leg, right leg, left arm, right arm]; right-hand ones are applied before mirroring
const step = ["translate(-6 -12) rotate(10 100 232)", "rotate(-6 100 232)", "rotate(-12 98 162)", "rotate(28 98 162)"];
const POSES = {
  idle: [],
  walkA: step,
  walkB: [step[1], step[0], step[3], step[2]],
  jump: ["translate(-4 -14) rotate(18 100 232)", "translate(-4 -14) rotate(18 100 232)", "rotate(86 98 162)", "rotate(86 98 162)"],
  attack: ["translate(-10 0)", "translate(-8 0)", "rotate(62 98 162)", "rotate(-10 98 162)"],
  mabu: ["", "", "rotate(20 98 162)", "rotate(-14 98 162)"],
  gongbu: ["", "", "rotate(62 98 162)", "rotate(-10 98 162)"],
  salute: [],
  pubu: ["", "", "rotate(28 98 162)", "rotate(96 98 162)"],
  xubu: ["", "", "rotate(64 98 162)", "rotate(96 98 162)"],
  xiebu: ["", "", "rotate(104 98 162)", "rotate(34 98 162)"],
  sit: ["translate(-2 -6) rotate(56 100 236)", "translate(-2 -6) rotate(56 100 236)", "rotate(-14 98 162)", "rotate(-14 98 162)"], // on the floor, in the books only
};
export const HERO_POSES = ["idle", "walkA", "walkB", "jump", "attack"]; // the ones an adventure loads

// Everything the shop sells. Ids match those already saved in players' `unlocked` lists.
export const OUTFITS = { blue: ["#2C76B8"], red: ["#C23A34", "#E8A93A"], green: ["#3A9464"], gold: ["#E3A034"], black: ["#3D3850"], panda: ["#FFFDF4", RED, "#3D3743"], star: ["#34477F", "#EDB73C"], frog: ["#7CC85A", "#F08AA6"], carrot: ["#F0883A", "#5FAE4E"], newyear: ["#D2342F", "#F6C945", "#B3261F"], wushured: ["#D42A2A", "#F6C945"], wushu: ["#FBF8F1", "#D8A53A"], wushublue: ["#2D7FD0", "#DCEBF7"], wushublack: ["#2F2B3A", "#E3B048"], tiger: ["#F2A03C"], dragon: ["#17A091", "#F6C945"], ninja: ["#34303F"], general: ["#B5302A", "#F6C945"], blossom: ["#EE8FAE", "#FFF1D6"], fairy: ["#A98FE0", "#8FD3EE"], phoenix: ["#C62F2B", "#F6C945"], rabbit: ["#FDFBF6", "#F7A8BE"] }; // robe, scarf if not red, sleeves if not like the robe
export const HAIRS = { black: ["#2B2036", "#7C6A9C"], brown: ["#7A4A2C", "#C08A5A"], blue: ["#2D6FA8", "#8CC4E8"], silver: ["#B9BDCB", "#FFFFFF"], red: ["#B8322E", "#F58E6E"], green: ["#2F8A57", "#94D8A6"], purple: ["#6B45A8", "#C3A0EC"], pink: ["#E77FA8", "#FFD3E2"], rainbow: ["url(#rainbow)", "#FFFFFF", "#7446B0"] }; // hair, shine, brows if not like the hair
const RAINBOW = `<defs><linearGradient id="rainbow" x1="0" x2="1" y1="0" y2="0.35">${["#E8433A", "#F2913A", "#FFD23F", "#4FB56A", "#3E8FD8", "#8A5CC8"].map((c, i) => `<stop offset="${i / 5}" stop-color="${c}"/>`).join("")}</linearGradient></defs>`;
export const HEADBANDS = { red: RED, white: "#F7F1E2", gold: "#EDB73C", purple: "#7E57B8", phoenix: "#E4672E", tiger: "#F2A03C", monkey: "#EDB73C", elephant: "#9DB3CC", lion: "#EDB73C", goat: "#D8432F" };
// a peacock's eye spot
const spot = (x, y, s = 1) => ell(x, y, 11 * s, 13 * s, "#F6C945") + ell(x, y + s, 8 * s, 9.5 * s, "#2FA08E") + ell(x, y + 2 * s, 5 * s, 6 * s, "#2B3F8F");
export const CAPES = { peacock: ["#1F9A84", "#F6C945", [[52, 234], [80, 240], [188, 234], [160, 240], [120, 242], [66, 204], [174, 204]].map(([x, y]) => spot(x, y)).join("")], red: ["#B8322E", "#E8BE4A"], gold: ["#E6AC38", "#FFF0B8"], dragon: ["#1F6F5C", GOLD], shell: ["#8FBF7A"], bee: ["#DDF3FA"],
  feather: ["#FFFDF6", "#39435C", line("M52 214 q9 12 18 0 M78 218 q9 12 18 0 M146 218 q9 12 18 0 M172 214 q9 12 18 0 M60 186 q9 12 18 0 M164 186 q9 12 18 0", "#B9C6DA", 3) + line("M40 246 L36 260 M62 250 L60 266 M100 256 V270 M142 256 V270 M180 250 L182 266 M202 246 L206 260", "#39435C", 11)] }; // cape, hem, pattern
// Grandma's tiger hat
const tigerHat = both(shape("M62 40 C46 34 38 14 50 4 C68 2 84 12 90 26 Z", "#F2A03C", flat("M62 32 C54 28 50 18 55 12 C66 12 74 18 78 26 Z", "#F9C9B6"))) +
  shape("M50 100 C40 46 74 6 121 6 C168 6 202 46 192 100 C172 84 148 77 121 77 C94 77 70 84 50 100 Z", "#F2A03C",
    line("M62 58 L80 62 M58 74 L74 75 M180 58 L162 62 M184 74 L168 75", "#8A4B2F", 6) + line("M52 96 Q80 72 121 72 Q162 72 190 96", "#FFF6DC", 9) + flat("M150 0 C178 30 184 70 176 104 H210 V0 Z", "#8A4B2F", 0.16)) +
  line("M107 18 H135 M110 29 H132 M107 41 H135 M121 18 V41", "#8E2420", 5) + both(oval(94, 55, 8.5, 9.5, "#fff", 2.6) + ell(95, 56, 4, 5, INK)) + shape("M113 53 Q121 49 129 53 Q127 62 121 62 Q115 62 113 53 Z", RED, "", 2.4);
// the Elephant's hat: ears out to the sides, trunk up
const elephantHat = both(shape("M60 66 C34 34 4 40 8 74 C12 106 38 116 60 98 Z", "#9DB3CC", flat("M54 72 C36 52 18 54 20 76 C23 96 40 102 54 92 Z", "#F6BFC0"))) +
  shape("M50 100 C40 46 74 6 121 6 C168 6 202 46 192 100 C172 84 148 77 121 77 C94 77 70 84 50 100 Z", "#9DB3CC", flat("M150 0 C178 30 184 70 176 104 H210 V0 Z", "#4A5F85", 0.2) + line("M52 96 Q80 72 121 72 Q162 72 190 96", "#FFF6DC", 9) + ell(94, 24, 22, 8, "#fff", 0.3)) +
  both(oval(92, 50, 7, 8, "#fff", 2.6) + ell(93, 51, 3.6, 4.6, INK)) + line("M121 62 C121 40 123 28 136 22 C146 18 150 8 142 3", INK, 19) + line("M121 62 C121 40 123 28 136 22 C146 18 150 8 142 3", "#B4C7DC", 13) + line("M116 50 H127 M117 40 H128", "#6F86A8", 2.4);
// Lion's hat: the lion-dance head, fur round the edge
const lionHat = both(shape("M66 34 C50 22 40 24 34 36 C40 52 56 58 72 54 Z", "#D8432F", flat("M62 40 C54 34 46 34 42 38 C48 46 58 48 66 46 Z", "#F9C9B6"))) +
  shape("M50 100 C40 46 74 6 121 6 C168 6 202 46 192 100 C172 84 148 77 121 77 C94 77 70 84 50 100 Z", "#D8432F", flat("M150 0 C178 30 184 70 176 104 H210 V0 Z", "#8E2420", 0.25) + line("M78 30 Q92 16 112 16 M164 30 Q150 16 130 16", GOLD, 5)) +
  [...Array(9)].map((_, i) => { const t = (i - 4) / 4; return oval(121 + t * 68, 82 + t * t * 14, 11, 10, "#FFF6DC", 2.6); }).join("") +
  both(shape("M78 52 C78 40 88 34 98 36 C108 40 110 52 104 62 C94 66 82 62 78 52 Z", "#FFF6DC", ell(95, 52, 6.5, 8, INK) + ell(93, 49, 2.2, 2.6, "#fff"), 2.6) + line("M76 38 Q90 26 106 34", GOLD, 5)) + oval(121, 62, 11, 8, GOLD, 2.6) + shape("M121 -4 C112 6 110 18 121 26 C132 18 130 6 121 -4 Z", GOLD, "", 2.6) + oval(121, 34, 5, 5, "#5DBE93", 2.4);
// Goat's hat, for the Year of the Goat: curly wool, gold horns and a red ribbon
const goatHat = both(shape("M58 62 C36 56 20 66 16 84 C34 94 54 92 68 80 Z", "#FFF6DC", flat("M56 70 C42 66 32 72 28 82 C40 86 52 84 62 78 Z", "#F5B9A6"))) +
  [[62, 78, 17], [180, 78, 17], [66, 54, 19], [176, 54, 19], [84, 32, 20], [158, 32, 20], [121, 24, 23]].map(([x, y, k]) => oval(x, y, k, k, "#FFFDF4", 2.8)).join("") +
  shape("M58 90 C54 46 82 24 121 24 C160 24 188 46 184 90 C164 78 146 74 121 74 C96 74 78 78 58 90 Z", "#FFFDF4", line("M80 62 a9 9 0 1 1 14 6 M112 48 a9 9 0 1 1 14 6 M146 62 a9 9 0 1 1 14 6", "#E3CFA6", 3.4)) +
  both(shape("M92 36 C84 8 58 -4 36 6 C16 16 18 42 38 44 C52 44 54 28 44 24 C56 18 68 28 72 46 Z", GOLD, line("M78 14 L70 26 M56 4 L56 17 M34 9 L42 19 M22 28 L34 29", "#A8641E", 3))) +
  both(shape("M121 82 C108 70 94 72 92 82 C94 92 108 94 121 84 Z", RED)) + oval(121, 83, 7, 7, GOLD, 2.6);
// Bee's wings
const wings = both(shape("M96 176 C62 140 14 136 4 166 C-2 192 40 212 92 200 Z", "#DDF3FA", line("M90 184 C62 164 34 158 16 168 M88 192 C64 186 42 186 26 190", "#8CC4DE", 3) + flat("M4 160 Q40 150 70 170 L60 150 Z", "#fff", 0.7), 3) + shape("M94 200 C62 200 34 220 38 244 C48 262 84 240 102 214 Z", "#C9EAF5", line("M90 208 C70 216 56 228 48 242", "#8CC4DE", 3), 3));
// Monkey's crown: gold, with two long pheasant feathers
const plume = both(shape("M106 60 C100 20 64 -10 4 -15 C-2 -15 -2 -10 3 -9 C50 0 78 26 84 66 Z", "#C23A34", line("M95 60 C86 24 56 -4 10 -12", "#F9B48A", 2.4) + line("M90 46 L76 52 M80 26 L66 34 M65 11 L53 20 M46 1 L38 9 M29 -7 L23 0", "#6E1F1C", 4), 2.8)); // above y = -18 the adventure picture cuts it off
const monkeyCrown = shape("M68 84 C66 66 78 60 86 66 C84 50 98 42 106 54 C108 40 116 34 121 28 C126 34 134 40 136 54 C144 42 158 50 156 66 C164 60 176 66 174 84 Q121 62 68 84 Z", GOLD, flat("M136 30 H180 V90 H140 Z", "#A8641E", 0.3) + line("M80 78 Q121 58 162 78", "#FFF0B8", 3)) + oval(121, 58, 9, 10, "#D8432F", 2.6) + ell(118, 54, 2.8, 3, "#fff", 0.8) + both(oval(88, 70, 4.5, 4.5, "#5DBE93", 2));
// the phoenix band's gold wings
export const crest = path("M0 0 C-10 -8 -26 -8 -38 -22 C-24 -22 -18 -24 -12 -20 C-18 -30 -16 -38 -10 -46 C-8 -36 -4 -32 0 -34 C4 -32 8 -36 10 -46 C16 -38 18 -30 12 -20 C18 -24 24 -22 38 -22 C26 -8 10 -8 0 0 Z", GOLD, INK, 2.8) + line("M-24 -16 Q-12 -14 0 -6 Q12 -14 24 -16", "#FFF0B8", 2.4) + oval(0, -9, 7, 7, "#D8432F", 2.6);
export const ARMOURS = { leather: ["#A5683C", "#6E4027", "#D9A066"], iron: ["#8FA3B5", "#51647A", "#D5E0E8"], gold: ["#F0C04A", "#A8641E", "#FFF0B4"] }; // plate, trim, shine

// Weapons point straight up from a hand at 0,0.
const grip = (a, b, c = "#8E2420") => path(`M-5 ${a} H5 V${b} H-5 Z`, c, INK, 2.6);
export const WEAPONS = {
  brush: () => path("M-5 -86 H5 V62 H-5 Z", "#B8322E") + line("M-1 -74 V52", "#F08468", 2.2, 0.8) + path("M-7 56 H7 V70 H-7 Z", GOLD) + line("M0 70 Q-9 78 -3 88", RED, 4) + shape("M-15 -92 C-22 -112 -12 -130 5 -154 C8 -132 22 -112 15 -92 Z", "#FFF6DC", flat("M-26 -114 Q-12 -106 0 -114 Q12 -122 26 -112 V-160 H-26 Z", "#2B2036") + line("M-6 -118 C-6 -128 0 -136 3 -142", "#7C6A9C", 2.4)) + path("M-13 -96 H13 L9 -80 H-9 Z", GOLD),
  rod: () => `<g transform="scale(-1 1)">${line("M0 66 C0 -20 4 -90 26 -142", INK, 9) + line("M0 66 C0 -20 4 -90 26 -142", "#B98254", 5) + path("M-5 -14 H6 V22 H-5 Z", "#2E7F72", INK, 2.6) + line("M26 -142 L48 -92", INK, 2)}
    <g transform="translate(48 -94) rotate(10) scale(.95)">${shape("M0 0 C16 8 20 30 12 46 L20 62 L2 54 L-14 64 L-8 46 C-18 30 -14 8 0 0 Z", "#F08A5C", flat("M4 0 C22 10 20 40 8 50 H30 V0 Z", "#B9472E", 0.35) + line("M-8 26 q5 5 10 0 q5 5 10 0 M-7 36 q5 5 10 0 q4 4 7 0", "#B9472E", 2), 2.6)}${ell(-4, 14, 3, 3.6, INK)}</g></g>`,
  candy: () => path("M-4 -112 H4 V66 H-4 Z", "#E3B878", INK, 2.6) + [-20, -52, -84, -116].map((y) => oval(0, y, 19, 18, "#D8322F") + ell(-6, y - 7, 5, 4, "#fff", 0.85) + line(`M8 ${y + 9} Q14 ${y + 3} 14 ${y - 4}`, "#F7A08C", 3)).join("") + path("M-3 -140 L0 -150 L3 -140 V-133 H-3 Z", "#E3B878", INK, 2.4) + path("M-8 2 H8 V14 H-8 Z", GOLD, INK, 2.6),
  umbrella: () => path("M-4 -96 H4 V54 H-4 Z", "#B98254", INK, 2.6) + path("M-6 46 H6 V62 H-6 Z", GOLD, INK, 2.6) + shape("M0 -148 C38 -144 66 -120 74 -84 Q60 -94 48 -84 Q36 -94 24 -84 Q12 -94 0 -84 Q-12 -94 -24 -84 Q-36 -94 -48 -84 Q-60 -94 -74 -84 C-66 -120 -38 -144 0 -148 Z", "#E98A9C", flat("M10 -150 C40 -130 48 -100 48 -78 H80 V-150 Z", "#A83A56", 0.3) + line("M0 -146 C-14 -128 -24 -106 -24 -84 M0 -146 C14 -128 24 -106 24 -84 M0 -146 C-30 -134 -44 -108 -48 -84 M0 -146 C30 -134 44 -108 48 -84", "#A83A56", 2, 0.6) + petals(-34, -112, 7, "#FFF6F0", 0) + petals(8, -118, 8, "#FFF6F0", 0) + petals(44, -106, 6, "#FFF6F0", 0)) + path("M-4 -156 H4 V-145 H-4 Z", GOLD, INK, 2.4),
  jade: () => shape("M-9 -24 L-8 -116 L0 -134 L8 -116 L9 -24 Z", "#A9EBCB", flat("M0 -136 H12 V-20 H0 Z", "#5DBE93", 0.8)) + line("M0 -112 V-34", "#fff", 2.4, 0.9) + path("M-26 -20 C-26 -34 -10 -34 0 -26 C10 -34 26 -34 26 -20 C16 -22 8 -14 0 -14 C-8 -14 -16 -22 -26 -20 Z", GOLD) + path("M-6 -14 H6 V16 H-6 Z", "#1F6F5C") + line("M-6 -6 L6 0 M-6 4 L6 10", GOLD, 2.4) + oval(0, 21, 8, 8, "#5DBE93", 2.8) + line("M0 29 Q-8 40 -4 54 M0 29 Q5 42 7 52", "#1F6F5C", 4),
  sword: () => shape("M-8 -24 L-7 -112 L0 -128 L7 -112 L8 -24 Z", "#DCE8EE", flat("M0 -130 H12 V-20 H0 Z", "#8FA9BC", 0.7)) + line("M0 -108 V-34", "#fff", 2, 0.8) + path("M-20 -26 Q0 -34 20 -26 L17 -15 Q0 -21 -17 -15 Z", GOLD) + grip(-18, 16) + oval(0, 20, 7, 7, GOLD, 2.6) + line("M0 27 Q-8 38 -4 50 M0 27 Q4 40 6 48", RED, 4),
  staff: () => path("M-6 -118 H6 V66 H-6 Z", "#A8532E") + line("M-2 -96 V44", "#E09A62", 2.4, 0.8) + path("M-8 -126 H8 V-100 H-8 Z M-8 48 H8 V74 H-8 Z", GOLD) + line("M-8 -112 H8 M-8 61 H8", INK, 2),
  fan: () => {
    const at = (deg, rad) => { const a = ((deg - 90) * Math.PI) / 180; return `${(Math.cos(a) * rad).toFixed(1)} ${(Math.sin(a) * rad).toFixed(1)}`; };
    const spokes = [-60, -40, -20, 0, 20, 40, 60];
    return shape(`M${at(-68, 24)} L${at(-68, 92)} A92 92 0 0 1 ${at(68, 92)} L${at(68, 24)} A24 24 0 0 0 ${at(-68, 24)} Z`, "#FFF3D2", ell(0, -58, 26, 26, "#E4573F") + ell(-22, -46, 34, 9, "#FFF3D2") + path(`M${at(-68, 88)} A88 88 0 0 1 ${at(68, 88)}`, "none", RED, 9)) +
      line(spokes.map((d) => `M${at(d, 0)} L${at(d, 90)}`).join(" "), "#8A5A3A", 2.2, 0.75) + line(`M0 0 L${at(-68, 92)} M0 0 L${at(68, 92)}`, INK, 5) + line(`M0 0 L${at(-68, 90)} M0 0 L${at(68, 90)}`, "#B8683A", 2.4) + oval(0, 0, 6, 6, GOLD, 2.4);
  },
  // sabre and guandao are turned round, so the curved cutting edge faces the enemy
  sabre: () => `<g transform="scale(-1 1)">${shape("M-7 -22 C-8 -60 -12 -92 -24 -124 C6 -118 20 -86 17 -56 C16 -42 12 -32 9 -22 Z", "#DCE8EE", flat("M-24 -124 C6 -118 20 -86 17 -56 L9 -22 H3 C10 -60 4 -96 -24 -124 Z", "#8FA9BC", 0.75)) + line("M-4 -34 C-4 -66 -8 -88 -14 -106", "#fff", 2, 0.8) + oval(0, -20, 19, 6, GOLD) + grip(-15, 18, "#3A3547") + oval(0, 23, 7, 7, GOLD, 2.6) + shape("M-3 28 C-16 36 -18 52 -26 62 C-10 60 0 50 4 32 Z", RED, "", 2.4)}</g>`,
  spear: () => path("M-5 -96 H5 V70 H-5 Z", "#8A5A3A") + line("M-1 -80 V56", "#C99A68", 2.2, 0.8) + path("M-7 58 H7 V74 H-7 Z", GOLD) + shape("M-6 -98 C-20 -90 -22 -74 -16 -62 L-9 -70 L-4 -58 L1 -70 L7 -58 L11 -71 L18 -64 C22 -78 18 -92 6 -98 Z", RED, line("M-8 -92 L-12 -72 M0 -94 V-72 M8 -92 L12 -74", "#8E2420", 2.2)) + path("M-7 -106 H7 V-94 H-7 Z", GOLD) + shape("M0 -148 C9 -134 13 -122 5 -106 H-5 C-13 -122 -9 -134 0 -148 Z", "#DCE8EE", flat("M0 -150 H16 V-104 H0 Z", "#8FA9BC", 0.7)),
  hammer: () => path("M-5 -78 H5 V24 H-5 Z", "#8E2420") + path("M-7 18 H7 V32 H-7 Z", GOLD) + shape("M-27 -100 C-27 -122 -14 -130 0 -130 C14 -130 27 -122 27 -100 C27 -80 14 -70 0 -70 C-14 -70 -27 -80 -27 -100 Z", "#E0A23C", flat("M8 -132 C22 -110 18 -84 4 -66 H34 V-132 Z", "#A8641E", 0.45) + line("M-10 -132 Q-18 -100 -10 -68 M10 -132 Q18 -100 10 -68 M-30 -100 H30", "#A8641E", 3) + line("M-19 -106 Q-17 -118 -9 -122", "#FFF0B4", 4)) + path("M-11 -76 H11 V-64 H-11 Z", GOLD),
  guandao: () => `<g transform="scale(-1 1)">${path("M-5 -72 H5 V70 H-5 Z", "#2E7F72") + line("M-1 -60 V56", "#7CC0A8", 2.2, 0.8) + path("M-7 58 H7 V74 H-7 Z", GOLD) + shape("M-7 -76 C-14 -98 -14 -122 4 -150 C6 -142 10 -138 16 -136 C32 -122 32 -92 9 -76 Z", "#DCE8EE", flat("M4 -152 L16 -138 C34 -120 34 -92 9 -74 L4 -78 C22 -96 22 -122 4 -150 Z", "#8FA9BC", 0.75)) + path("M-8 -100 L-22 -108 L-15 -90 Z", "#DCE8EE", INK, 2.6) + path("M-12 -80 Q0 -88 12 -80 L9 -66 H-9 Z", GOLD) + shape("M-5 -66 C-16 -58 -14 -44 -20 -36 C-6 -38 2 -48 3 -64 Z", RED, "", 2.4)}</g>`,
  nunchaku: () => path("M-6 -62 H6 V14 H-6 Z", "#2E7F72") + path("M-7 -66 H7 V-54 H-7 Z M-7 4 H7 V16 H-7 Z", GOLD) + [[-3, -74], [-11, -82], [-21, -85], [-31, -81]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="4" fill="none" stroke="${INK}" stroke-width="3"/>`).join("") +
    `<g transform="translate(-37 -74) rotate(16)">${path("M-6 0 H6 V74 H-6 Z", "#2E7F72") + path("M-7 -2 H7 V10 H-7 Z M-7 64 H7 V76 H-7 Z", GOLD)}</g>`,
};
// One in each hand. The far hand's is drawn mirrored, like the arm.
const silk = (c, dark) => shape("M-4 24 C-20 34 -14 50 -30 62 C-24 66 -18 64 -14 60 C-16 70 -20 76 -24 82 C-6 76 8 54 5 26 Z", c, flat("M0 26 C-6 44 -10 60 -22 80 L10 70 V24 Z", dark, 0.45) + line("M-3 32 C-12 44 -12 54 -22 62", "#fff", 2, 0.5), 2.6);
WEAPONS.swords = () => silk("#3E86C6", "#1F4E86") + WEAPONS.sword().replace(/M0 27[^"]*/, "M0 27 V28");
WEAPONS.sabres = () => `<g transform="scale(-1 1)">${shape("M-10 -20 C-12 -52 -14 -84 -24 -112 C8 -112 26 -82 22 -50 C20 -38 16 -28 11 -20 Z", "#DCE8EE", flat("M-24 -112 C8 -112 26 -82 22 -50 L11 -18 H4 C14 -56 6 -90 -24 -112 Z", "#8FA9BC", 0.75)) + line("M-5 -32 C-5 -60 -8 -80 -14 -98", "#fff", 2, 0.8) + oval(0, -19, 20, 6, GOLD) + grip(-14, 18, "#3A3547") + path("M9 -14 C24 -12 24 18 6 20", "none", INK, 7.5) + path("M9 -14 C24 -12 24 18 6 20", "none", GOLD, 3.6) + oval(0, 22, 6.5, 6.5, GOLD, 2.6)}</g>` + silk(RED, "#8E2420");
// A bow (drawn back by `pull`, with an arrow of light on the string), three throwing daggers (`n` still in his hand) and a dart on a rope.
export const bowArt = (pull = 0) => { const s = 24 + pull; return line(`M22 -72 L${s} 0 L22 72`, INK, 4) + line(`M22 -72 L${s} 0 L22 72`, "#FFF6DC", 1.8) +
  (pull > 3 ? path(`M${s} -3 H-26 V-11 L-54 0 L-26 11 V3 H${s} Z`, "#FFE48A", "#fff", 3) + path(`M${s + 4} 0 l-9 -9 h14 l9 9 l-9 9 h-14 Z`, "#FFC23C", "#fff", 2) : "") +
  shape("M28 -80 C17 -78 14 -70 9 -62 C-10 -46 -16 -26 -6 -9 V9 C-16 26 -10 46 9 62 C14 70 17 78 28 80 C26 72 22 66 18 58 C8 42 0 28 6 9 V-9 C0 -28 8 -42 18 -58 C22 -66 26 -72 28 -80 Z", "#A8532E", line("M14 -62 C-4 -44 -8 -28 -2 -12 M14 62 C-4 44 -8 28 -2 12", "#E09A62", 3)) + path("M-8 -13 H8 V13 H-8 Z", GOLD, INK, 2.6) + path("M8 -66 L20 -60 M8 66 L20 60", "none", RED, 5); };
export const daggerArt = () => shape("M-9 -18 L-11 -42 L0 -74 L11 -42 L9 -18 Z", "#DCE8EE", flat("M0 -76 H14 V-14 H0 Z", "#8FA9BC", 0.7) + line("M-4 -26 L-5 -42", "#fff", 2, 0.8), 2.8) + path("M-12 -20 H12 V-12 H-12 Z", GOLD, INK, 2.4) + grip(-12, 10, "#3A3547") + shape("M-3 10 C-12 18 -6 28 -15 38 C-3 38 6 26 5 10 Z", RED, "", 2.2);
const daggers = (n = 3) => [[-34], [34], [0]].slice(3 - n).map(([d]) => `<g transform="rotate(${d})">${daggerArt()}</g>`).join("");
export const dartHead = () => path("M-6 4 H6 V-10 H-6 Z", GOLD, INK, 2.6) + shape("M-9 -10 L-12 -26 L0 -58 L12 -26 L9 -10 Z", "#DCE8EE", flat("M0 -60 H14 V-6 H0 Z", "#8FA9BC", 0.7), 2.8) + shape("M-4 2 C-20 0 -22 14 -32 16 C-22 26 -6 18 0 8 C6 18 22 26 32 16 C22 14 20 0 4 2 Z", RED, "", 2.4);
export const rope = (d) => line(d, INK, 8.5) + line(d, "#C98A4B", 4.6) + `<path d="${d}" fill="none" stroke="#F3D3A0" stroke-width="2.4" stroke-dasharray="3 6"/>`;
const coil = () => rope("M0 0 C-30 10 -30 54 -4 56 C24 56 26 10 2 2 C-20 12 -18 44 0 44 C16 42 14 12 0 0");
WEAPONS.bow = () => bowArt();
WEAPONS.daggers = daggers;
WEAPONS.dart = (out) => (out ? "" : rope("M0 0 C10 -18 -6 -30 0 -52") + `<g transform="translate(0 -52)">${dartHead()}</g>`) + coil();
export const PAIRS = ["swords", "sabres"];
// Weapon colours: main, shine, light and dark of the blade. A weapon only changes the parts named in DYES.
export const COLOURS = { red: ["#C8362F", "#F59A80", "#FFE3DA", "#E08A7C"], blue: ["#2C6FB8", "#8CC4F0", "#D5ECFF", "#6CA6DC"], green: ["#2F8A57", "#94D8A6", "#DDF7E2", "#70BE8C"], gold: ["#D9961F", "#FFE38A", "#FFF1B8", "#E8B63E"], purple: ["#7446B0", "#C3A0EC", "#EBDDFF", "#A784D8"], black: ["#3A3547", "#8E88A6", "#B9BBCB", "#5F6078"] };
const BLADE = { "#DCE8EE": 2, "#8FA9BC": 3 };
const DYES = { bow: { "#A8532E": 0, "#E09A62": 1, [RED]: 0 }, daggers: { "#3A3547": 0, [RED]: 0, ...BLADE }, dart: { "#C98A4B": 0, "#F3D3A0": 1, [RED]: 0, ...BLADE }, staff: { "#A8532E": 0, "#E09A62": 1 }, sword: { "#8E2420": 0, [RED]: 0, ...BLADE }, swords: { "#8E2420": 0, "#3E86C6": 0, ...BLADE }, sabre: { "#3A3547": 0, [RED]: 0, ...BLADE }, sabres: { "#3A3547": 0, [RED]: 0, ...BLADE }, spear: { "#8A5A3A": 0, "#C99A68": 1, [RED]: 0, ...BLADE },
  guandao: { "#2E7F72": 0, "#7CC0A8": 1, [RED]: 0, ...BLADE }, nunchaku: { "#2E7F72": 0 }, hammer: { "#8E2420": 0, "#E0A23C": 1, "#A8641E": 0 }, fan: { "#E4573F": 0, [RED]: 0 } };
export const canDye = (id) => id in DYES;
export const dyed = (id, svg, colour) => (COLOURS[colour] && DYES[id] ? svg.replace(/#[0-9A-F]{6}/gi, (c) => (c in DYES[id] ? COLOURS[colour][DYES[id][c]] : c)) : svg);
// a weapon on its own, in his colour: a pair is crossed
export function weaponArt(id, colour) {
  const one = () => dyed(id, WEAPONS[id](), colour);
  return PAIRS.includes(id) ? `<g transform="translate(0 -12) scale(.66)"><g transform="rotate(24)">${one()}</g><g transform="scale(-1 1) rotate(24)">${one()}</g></g>` : one();
}
// lean of a held weapon, in degrees, once the arm has moved: [arm turn, weapon lean]
// wushu stances: how far the body drops, and legs that stay on the ground. The far leg is drawn as a near one and mirrored.
const PANTS = "#35506E", BOOTS = "#3B2A3E", SHOE = "<!--shoe-->"; // hero() puts his shoes where SHOE stands
const bent = (x) => shape(`M112 236 C86 230 ${60 + x} 234 ${48 + x} 247 C${43 + x} 254 ${44 + x} 262 ${46 + x} 267 L${74 + x} 267 C${76 + x} 263 82 261 90 261 L122 264 L122 238 Z`, PANTS, flat(`M122 252 L84 252 C${74 + x} 252 ${66 + x} 258 ${64 + x} 270 L130 272 Z`, SH, 0.2)) + `<g transform="translate(${-38 + x} 0)">${SHOE}</g>`;
const straight = shape("M122 234 L96 232 C74 240 54 252 38 265 L66 271 C84 266 104 262 122 260 Z", PANTS, flat("M122 250 L88 252 C74 256 62 262 54 272 L122 270 Z", SH, 0.2)) + `<g transform="translate(-48 0)">${SHOE}</g>`;
const boots = (move) => `<g transform="${move}">${SHOE}</g>`;
const low = boots("translate(-68 0)") + shape("M126 244 L98 245 C72 250 44 256 20 263 L46 273 C76 273 104 271 126 269 Z", PANTS, flat("M126 258 C90 260 60 264 34 270 L46 275 L126 272 Z", SH, 0.2));
const toe = boots("translate(-26 0) rotate(-24 70 284)") + shape("M122 232 L94 232 C76 240 64 250 58 262 L84 272 C92 262 106 256 122 254 Z", PANTS, flat("M122 246 C100 250 86 258 78 270 L84 274 L122 262 Z", SH, 0.2));
// sitting on crossed legs: the back foot on its toes, the front thigh over it and over the robe
const under = boots("translate(56 2) rotate(-34 70 284)") + shape("M132 236 C164 232 190 240 190 254 C188 264 176 270 160 270 L128 270 Z", PANTS, flat("M136 258 L186 258 L170 274 H128 Z", SH, 0.2));
const over = boots("translate(-26 0)") + shape("M152 238 C120 226 70 232 52 246 C44 254 48 266 58 268 L88 268 C92 262 104 262 116 262 C134 262 154 258 160 250 C162 244 158 240 152 238 Z", PANTS, flat("M160 248 C130 254 90 250 66 266 L90 272 C96 262 130 266 160 256 Z", SH, 0.2) + line("M136 238 C112 234 84 238 68 246", "#fff", 2.4, 0.25));
const STANCES = {
  pubu: ["translate(18 24) rotate(6 120 240)", low + flip(bent(-2))],
  xubu: ["translate(8 9)", toe + flip(bent(12))],
  xiebu: ["translate(4 20)", under, over],
  mabu: ["translate(0 13)", bent(0) + flip(bent(0))],
  gongbu: ["translate(-6 11) rotate(-4 120 240)", flip(straight) + bent(-2)],
};
// both hands at the chest: the right fist against the left palm
const saluting = (c, cuff, skin) => {
  const up = shape("M98 153 C78 156 58 174 55 193 C56 209 76 214 104 206 L106 184 C96 187 88 186 92 179 Z", c, flat("M52 200 C64 214 86 214 108 204 L108 196 C88 204 70 204 54 192 Z", SH, 0.16) + path("M94 182 C99 188 99 200 95 210 L108 208 L110 180 Z", cuff, INK, 2.4));
  return up + flip(up) + shape("M126 172 C134 168 141 176 140 188 C140 200 134 208 126 207 C120 200 120 180 126 172 Z", skin) + shape("M106 182 C112 177 124 178 128 184 C132 192 130 202 124 205 C116 208 106 206 104 200 C102 194 102 186 106 182 Z", skin, line("M128 187 L119 188 M129 193 L119 194 M128 199 L119 200", INK, 2, 0.7));
};
const HOLD = { idle: [0, -30], walkA: [-12, -38], walkB: [28, -30], jump: [86, -30], attack: [62, -78], sit: [-14, -30], mabu: [20, -24], gongbu: [62, -78], salute: [0, 0], pubu: [28, -90], xubu: [64, -60], xiebu: [104, 20] };

const plate = ([c, trim, shine], kind) => {
  const rows = { leather: line("M84 168 L156 196 M156 168 L84 196", trim, 5) + [[120, 182], [98, 172], [142, 172]].map(([x, y]) => oval(x, y, 4.5, 4.5, GOLD, 2)).join(""),
    iron: [166, 178, 190].map((y, i) => line(Array.from({ length: 9 }, (_, k) => `M${78 + k * 11 - (i % 2) * 5} ${y - 6} q5.5 11 11 0`).join(" "), trim, 2.6)).join(""),
    gold: [166, 178, 190].map((y, i) => line(Array.from({ length: 9 }, (_, k) => `M${78 + k * 11 - (i % 2) * 5} ${y - 6} q5.5 11 11 0`).join(" "), "#CF8E2C", 2.2)).join("") + oval(120, 180, 15, 15, RED, 3) + swirl(121, 183, 0.62, "#FFF0B4") }[kind];
  return shape("M92 160 Q120 172 148 160 C152 174 156 188 159 201 Q120 214 81 201 C84 188 88 174 92 160 Z", c, rows + flat("M146 158 L164 158 V210 H150 Z", SH, 0.2) + line("M92 160 Q120 172 148 160", shine, 4)) +
    both(shape("M84 205 L112 212 L108 244 Q92 243 76 236 Z", c, line("M76 218 Q94 226 112 226 M74 230 Q92 238 110 238", trim, 3) + line("M84 208 L112 215", shine, 3)));
};
const pad = ([c, trim, shine], kind) => shape("M100 150 C78 148 60 164 54 184 C64 194 80 194 92 186 C98 176 102 164 100 150 Z", c, line("M66 166 C76 176 88 178 98 174 M58 178 C68 187 82 188 94 182", trim, 3) + line("M92 153 C78 154 68 162 62 172", shine, 4, 0.9) + flat("M88 190 L104 150 L110 190 Z", SH, 0.16)) + (kind === "gold" ? path("M60 172 C50 166 46 156 48 146 C56 150 66 156 72 162 Z", c, INK, 2.6) : "");

// How a player looks, apart from what the shop sells. The first of each is the hero as he always was.
export const SKINS = { light: "#FAD3AC", fair: "#FFE4C9", tan: "#E3AC7C", brown: "#B87A50" };
export const EYES = { brown: "#8A4A2C", black: "#4A3A44", blue: "#3E86C6", green: "#4E9A5B", violet: "#8A62C0" };
const part = "#15101F";
const smooth = (c, shine) => shape("M61 122 C46 88 54 28 121 20 C188 28 196 88 179 122 C177 106 173 94 167 82 C152 90 135 87 125 70 C113 87 92 92 76 81 C69 92 63 106 61 122 Z", c, line("M74 62 C84 44 100 36 118 35 M136 36 C152 40 164 50 170 64", shine, 5, 0.75) + line("M125 70 C124 54 122 40 121 28", part, 2.4, 0.5));
const plait = (c, shine) => both(shape("M58 116 C42 122 40 138 48 146 C36 153 37 170 48 176 C40 184 44 198 54 201 C66 197 70 184 62 176 C72 168 72 154 62 147 C74 138 72 122 58 116 Z", c, line("M44 144 Q54 150 64 146 M44 174 Q54 180 64 176", shine, 3)) + path("M46 197 H63 V207 H46 Z", RED, INK, 2.2) + shape("M48 207 C42 217 46 226 54 230 C62 226 66 217 61 207 Z", c, "", 2.4));
const bun = (c, shine) => both(shape("M58 46 C40 40 36 18 52 8 C70 0 90 12 88 30 C86 46 72 52 58 46 Z", c, line("M50 28 C50 18 60 12 70 14 M62 38 C58 30 64 22 72 24", shine, 4, 0.8)) + path("M64 47 Q78 46 88 34", "none", RED, 7));
// front goes over the forehead, back behind the body, top above the head (a hat hides it), side over the face
export const STYLES = {
  tousled: { zh: "短 duǎn|发 fà", en: "Short", front: (c, shine) => shape("M61 122 C48 98 48 70 62 54 C56 50 54 44 54 38 C66 42 74 40 82 34 C92 20 108 14 124 18 C134 8 150 8 162 16 C158 20 158 24 160 28 C178 36 190 52 188 66 C194 68 198 74 198 80 C190 80 187 84 187 88 C187 102 184 112 178 122 C177 108 174 96 169 86 C164 90 157 88 153 78 C147 90 136 90 131 76 C124 92 106 94 99 78 C93 90 82 92 77 82 C69 92 63 106 61 122 Z", c, line("M76 58 C88 40 108 34 124 38 M134 34 C152 34 166 44 172 58 M68 74 C70 66 74 62 78 58", shine, 5, 0.75) + line("M100 78 C98 66 102 56 108 50 M131 76 C128 64 132 56 136 50 M153 78 C154 68 152 60 148 54", "#15101F", 2.4, 0.7)) },
  spiky: { zh: "尖 jiān|尖 jiān|的 de", en: "Spiky", front: (c, shine) => shape("M61 122 C52 104 48 88 52 74 L34 70 L56 54 L44 34 L72 38 L74 12 L98 26 L116 0 L132 24 L160 8 L164 34 L194 30 L184 54 L206 68 L188 76 C191 92 186 108 178 122 C177 108 174 96 169 84 L156 92 L146 76 L132 92 L122 74 L106 92 L96 76 L82 92 L74 82 C68 94 63 106 61 122 Z", c, line("M72 58 L84 44 M100 46 L112 28 M132 44 L148 30 M160 54 L176 46", shine, 5, 0.75)) },
  curly: { zh: "卷 juǎn|发 fà", en: "Curly", front: (c, shine) => shape("M61 122 C48 116 44 104 52 96 C40 88 42 70 54 66 C48 50 60 36 74 38 C78 22 98 16 108 24 C118 10 140 12 146 24 C160 16 178 28 176 42 C192 44 198 62 188 72 C200 80 198 98 187 102 C190 112 186 120 178 122 C178 108 175 100 170 92 C160 98 150 92 150 82 C142 92 128 90 125 80 C118 92 104 90 100 80 C94 92 80 92 76 84 C68 94 63 108 61 122 Z", c, line("M66 72 a10 10 0 1 1 14 6 M90 48 a10 10 0 1 1 14 6 M126 42 a10 10 0 1 1 14 6 M158 66 a10 10 0 1 1 14 6 M112 68 a7 7 0 1 1 10 4", shine, 3.6, 0.8)) },
  neat: { zh: "分 fēn|头 tóu", en: "Side part", front: (c, shine) => shape("M61 118 C48 86 56 32 118 24 C182 22 196 80 179 118 C177 106 174 94 168 84 C138 88 104 78 88 54 C86 70 80 80 72 86 C66 96 63 106 61 118 Z", c, line("M100 46 C122 38 150 44 168 64 M68 66 C70 56 74 50 80 46", shine, 5, 0.75) + line("M88 54 C90 42 96 34 104 28", part, 2.6, 0.7)) },
  plaits: { zh: "辫 biàn|子 zi", en: "Plaits", front: smooth, side: plait },
  buns: { zh: "包 bāo|包 bāo|头 tóu", en: "Buns", front: smooth, top: bun },
  ponytail: { zh: "马 mǎ|尾 wěi", en: "Ponytail", front: smooth, back: (c, shine) => shape("M150 34 C186 14 226 40 222 92 C220 132 206 150 214 178 C188 172 176 144 180 112 C184 84 172 62 150 54 Z", c, line("M176 42 C200 50 206 84 200 116 M194 128 C192 142 196 154 202 164", shine, 5, 0.7)) + oval(163, 38, 12, 12, RED, 2.8) },
  long: { zh: "长 cháng|发 fà", en: "Long", front: smooth, back: (c, shine) => shape("M60 80 C34 120 40 178 52 216 Q86 230 120 222 Q154 230 188 216 C200 178 206 120 180 80 Z", c, line("M52 130 C48 160 54 184 60 206 M188 130 C192 160 186 184 180 206", shine, 5, 0.6)) },
};

// pinned to his or her hair, on the right as we look; a hat hides it
export const CLIPS = {
  flower: () => flower(168, 60, 9, "#F48FAF") + flower(182, 76, 5.4, "#fff"),
  butterfly: () => `<g transform="translate(168 62) rotate(18)">${both0(shape("M0 0 C6 -18 26 -20 24 -6 C23 2 10 4 0 2 Z", "#6CC4EA", ell(15, -7, 4, 3.4, "#fff"), 2.4) + shape("M0 2 C10 4 20 8 15 15 C9 20 2 12 0 4 Z", "#B79BEA", "", 2.4))}${line("M0 -6 V10", INK, 4.4)}</g>`,
  ribbon: () => `<g transform="translate(166 60) rotate(16)">${both0(shape("M0 0 C10 -16 28 -14 26 0 C28 14 10 16 0 0 Z", RED, line("M8 0 H18", "#8E2420", 2.4), 2.8))}${oval(0, 0, 6, 7, "#F08468", 2.6)}</g>`,
};
const both0 = (s) => s + `<g transform="scale(-1 1)">${s}</g>`;
const tie1 = (x, y) => oval(x, y, 9, 8, RED, 2.8);
const longHair = (c, shine) => STYLES.long.back(c, shine);
export const NEW_STYLES = {
  loops: { zh: "双 shuāng|环 huán", en: "Loops", front: smooth, top: (c, shine) => both(path("M84 34 C62 34 48 24 56 12 C66 2 92 6 90 28", "none", INK, 17) + path("M84 34 C62 34 48 24 56 12 C66 2 92 6 90 28", "none", c, 11) + line("M60 16 C66 9 76 10 82 14", shine, 3, 0.8) + tie1(86, 36)) },
  pigtails: { zh: "双 shuāng|马 mǎ|尾 wěi", en: "Pigtails", front: smooth, back: (c, shine) => both(shape("M66 44 C32 26 12 60 18 98 C20 124 32 138 26 160 C48 154 58 132 54 106 C52 84 56 72 74 62 Z", c, line("M46 50 C32 62 30 84 34 106 M44 118 C46 130 42 140 38 148", shine, 5, 0.7))), side: () => both(tie1(63, 54)) },
  halfup: { zh: "公 gōng|主 zhǔ|头 tóu", en: "Half up", front: smooth, back: longHair, top: (c, shine) => shape("M104 28 C92 18 102 4 121 4 C140 4 150 18 138 28 Z", c, line("M108 18 C110 12 116 10 122 10", shine, 4, 0.8)) + `<g transform="translate(121 30)">${both0(shape("M0 0 C10 -12 30 -12 28 0 C28 12 10 12 0 0 Z", "#F48FAF", line("M8 0 H18", "#C4587C", 2.4), 2.8))}${oval(0, 0, 6, 6, "#FFD95A", 2.6)}</g>` },
  braid: { zh: "长 cháng|辫 biàn|子 zi", en: "Side braid", front: smooth, side: (c, shine) => shape("M60 112 C44 118 42 134 52 142 C40 150 42 166 54 172 C44 180 46 196 58 200 C48 208 52 222 62 226 C76 220 78 206 68 199 C80 192 80 176 68 171 C80 162 78 146 66 141 C76 132 74 118 60 112 Z", c, line("M48 140 Q58 147 68 140 M50 170 Q60 177 70 170 M54 199 Q62 205 70 198", shine, 3)) + path("M54 224 H72 V233 H54 Z", RED, INK, 2.4) + shape("M56 233 C50 243 54 252 63 256 C72 252 76 243 70 233 Z", c, "", 2.4) + flower(54, 104, 6, "#fff") },
  topknot: { zh: "发 fà|髻 jì", en: "Topknot", front: (c, shine) => shape("M61 116 C46 84 58 24 121 20 C184 24 196 84 179 116 C178 100 172 84 160 74 C138 62 104 62 82 74 C70 84 63 100 61 116 Z", c, line("M78 60 C86 44 100 36 114 34 M128 34 C146 36 158 46 166 60", shine, 5, 0.75) + line("M96 66 L106 28 M121 62 V26 M146 66 L136 28", part, 2.2, 0.4)), top: (c, shine) => shape("M102 30 C86 18 98 2 121 2 C144 2 156 18 140 30 Z", c, line("M104 20 C104 12 112 8 121 8", shine, 4.4, 0.8)) + path("M102 25 H140 V35 H102 Z", RED, INK, 2.8) },
  bowl: { zh: "锅 guō|盖 gài|头 tóu", en: "Bowl cut", front: (c, shine) => shape("M58 116 C42 60 66 16 121 16 C176 16 198 60 182 116 L170 114 L168 90 Q121 100 74 90 L70 114 Z", c, line("M72 58 C82 40 100 32 120 32", shine, 6, 0.75) + line("M90 78 V94 M106 80 V98 M121 80 V98 M136 80 V98 M152 78 V94", part, 2.2, 0.45)) },
  bob: { zh: "短 duǎn|直 zhí|发 fà", en: "Bob", front: (c, shine) => shape("M54 150 C38 84 54 18 121 16 C188 18 204 84 188 150 C180 156 172 154 168 148 C176 124 172 104 166 88 Q121 98 76 88 C70 104 66 124 74 148 C70 154 62 156 54 150 Z", c, line("M70 60 C80 42 98 32 118 32 M60 120 Q60 134 64 144", shine, 5, 0.75) + line("M98 76 V94 M121 78 V96 M144 76 V94", part, 2.2, 0.45)) },
  undercut: { zh: "酷 kù|头 tóu", en: "Cool cut", front: (c, shine) => both(shape("M62 112 C52 84 60 54 84 44 L100 72 C78 78 68 92 66 112 Z", c, flat("M40 30 H110 V120 H40 Z", "#fff", 0.22) + line("M60 80 L78 72 M60 92 L72 86", part, 2, 0.35))) + shape("M70 74 C60 46 82 10 126 6 C160 2 190 18 196 44 C184 36 176 38 170 44 C178 52 180 62 176 74 C160 52 128 58 104 72 C92 80 78 82 70 74 Z", c, line("M84 56 C94 34 116 22 142 22 M112 56 C128 40 150 34 168 38", shine, 5, 0.75)) },
};

Object.assign(STYLES, NEW_STYLES);
export const hidesFeet = (outfit) => !!GARB[outfit]?.dress; // a long dress

// silk: the shine, the middle seam with its knot buttons, and a cloud on each side
const suit = (trim) => flat("M92 152 C86 190 80 220 72 240 L84 243 C92 214 98 184 104 152 Z", "#fff", 0.35) + flat("M138 150 C144 190 150 222 154 244 L162 242 C158 210 152 180 146 150 Z", "#fff", 0.22) + line("M120 160 V250", INK, 2.4) + [180, 192, 230].map((y) => line(`M108 ${y} H132`, INK, 6) + line(`M108 ${y} H132`, trim, 3.2) + oval(120, y, 3.6, 3.6, trim, 2)).join("") + swirl(92, 226, 0.8, trim) + swirl(150, 226, 0.8, trim);

// Shoes, drawn as the left one: the toe is at x 64 and the sole at y 286. A straw sandal shows his foot.
const low1 = (c, sole, more = "") => path("M87 256 H113 V272 H87 Z", "#FBF8F1", INK, 3) + shape("M85 267 Q100 273 115 266 C117 274 117 280 115 286 L78 286 C61 286 60 273 73 271 C80 270 83 269 85 267 Z", c, more + flat("M56 281 H120 V290 H56 Z", sole)) + line("M65 281 H115", INK, 2);
export const SHOES = {
  white: () => low1("#FBFBF8", "#D9803A", line("M88 283 L96 268 M97 283 L105 268", "#D42A2A", 4)),
  red: () => low1("#D42A2A", "#FFF6DC", line("M88 283 L96 268 M97 283 L105 268", "#fff", 4)),
  tiger: () => path("M87 256 H113 V270 H87 Z", "#FBF8F1", INK, 3) + shape("M74 266 L73 257 L82 262 Z", "#F2A03C", "", 2.4) + shape("M84 263 Q100 269 116 263 C118 274 118 280 116 287 L74 287 C54 287 54 266 70 264 C78 263 80 264 84 263 Z", "#F2A03C", line("M98 266 L95 275 M106 266 L104 275", "#8A4B2F", 4) + flat("M54 282 H120 V292 H54 Z", "#D8432F") + ell(64, 279, 8, 5, "#FFF6DC")) + ell(68, 272, 2.8, 3.4, INK) + ell(80, 272, 2.8, 3.4, INK) + ell(61, 277, 2.6, 2, INK),
  cloud: () => shape("M85 250 L115 250 C116 268 117 276 115 286 L76 286 C58 288 54 270 64 264 C66 272 72 271 77 270 C84 268 86 262 85 250 Z", "#FDFBF4", flat("M54 280 H120 V292 H54 Z", "#2C6FB8") + flat("M80 246 H120 V256 H80 Z", "#6CC4EA") + swirl(99, 270, 0.62, "#2C6FB8")) + line("M66 280 H115", INK, 2),
  sandals: (skin) => shape("M88 258 H113 C113 268 116 274 114 281 L76 281 C62 281 62 272 73 270 C82 269 88 266 88 258 Z", skin, "") + line("M74 270 L86 281 M88 267 L76 281 M89 262 Q100 268 113 262", INK, 5.4) + line("M74 270 L86 281 M88 267 L76 281 M89 262 Q100 268 113 262", "#D9A54A", 2.8) + shape("M64 279 H116 V287 H68 C63 287 62 282 64 279 Z", "#E3B65A", line("M72 279 V288 M82 279 V288 M92 279 V288 M102 279 V288 M110 279 V288", "#A8742E", 2.2), 2.6),
};
const flower = (x, y, r, c) => [0, 72, 144, 216, 288].map((d) => `<g transform="rotate(${d} ${x} ${y})">${oval(x, y - r, r * 0.72, r * 0.85, c, 1.8)}</g>`).join("") + oval(x, y, r * 0.55, r * 0.55, "#FFD95A", 1.8);
Object.assign(SHOES, {
  flower: () => low1("#EE8FAE", "#FFF6DC", "") + flower(82, 275, 4, "#fff"),
  rabbit: () => path("M87 256 H113 V270 H87 Z", "#FBF8F1", INK, 3) + shape("M80 266 C84 254 96 254 97 260 C97 266 90 268 84 270 Z", "#FDFBF6", ell(89, 262, 4, 2.4, "#F7A8BE"), 2.4) + shape("M84 265 Q100 270 116 264 C118 274 118 280 116 287 L74 287 C54 287 54 267 70 265 C78 264 80 265 84 265 Z", "#FDFBF6", flat("M54 282 H120 V292 H54 Z", "#F7A8BE")) + ell(68, 273, 2.4, 3, INK) + ell(79, 273, 2.4, 3, INK) + ell(73, 278, 2.2, 1.6, "#E4688C"),
});
// How the belt is tied; the colour is always the belt he has earned.
export const TIES = {
  long: (c) => shape("M100 216 C94 236 92 252 74 280 L94 287 C108 262 112 240 113 220 Z", c, line("M84 270 L100 277", "#fff", 3, 0.6)) + shape("M107 218 C116 236 122 254 120 284 L141 280 C142 252 132 230 119 214 Z", c, flat("M122 214 L146 286 H132 Z", SH, 0.18) + line("M119 272 L142 268", "#fff", 3, 0.6)) + oval(109, 217, 10, 9, c),
  bow: (c) => shape("M104 218 C98 230 94 240 88 250 L103 254 C108 244 111 234 112 220 Z M107 218 C114 230 116 240 116 254 L131 250 C130 236 124 226 116 216 Z", c, "") + shape("M110 217 C92 198 70 202 70 216 C70 232 94 234 110 217 Z", c, line("M80 216 Q92 212 104 217", SH, 2.4, 0.4)) + shape("M110 217 C126 198 150 200 150 215 C150 232 126 234 110 217 Z", c, line("M140 215 Q128 212 116 217", SH, 2.4, 0.4)) + oval(110, 217, 8, 9, c),
  tassel: (c) => line("M109 217 V240", INK, 6) + line("M109 217 V240", c, 3) + `<circle cx="109" cy="236" r="9" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="109" cy="236" r="9" fill="none" stroke="#7CC8A4" stroke-width="5"/>` + shape("M103 250 H115 C119 264 121 274 122 284 H96 C97 274 99 264 103 250 Z", c, line("M104 260 L101 286 M109 256 V286 M114 260 L117 286", SH, 2, 0.4)) + path("M102 246 H116 V254 H102 Z", GOLD, INK, 2.4) + oval(109, 217, 9, 8, c),
};
// Clothes that are more than a colour: behind him, on the robe, on the sleeve; trousers, and whether it hides his mouth.
const scales = (c, rows) => rows.map(([y, x1, x2]) => { let d = ""; for (let x = x1; x < x2; x += 11) d += `M${x} ${y} q5.5 9 11 0`; return line(d, c, 2.6); }).join("");
const LAME = ["#E2AE3E", "#8E5A1E", "#FFF3C4"];
// dress: a long skirt from the sash down, in its own colour
const DRESS = "M92 151 C104 146 136 146 148 151 C156 180 170 224 186 264 Q152 279 120 275 Q88 279 54 264 C70 224 84 180 92 151 Z";
const folds = (c) => line("M98 214 C92 236 84 254 76 272 M112 214 C110 238 106 258 104 276 M128 214 C130 238 134 258 136 276 M142 214 C148 236 156 254 164 272", c, 2.6, 0.6);
const below = (c) => flat("M40 210 H200 V290 H40 Z", c), hem = (c, w = 6, up = 0) => line(`M50 ${262 - up} Q88 ${276 - up} 120 ${272 - up} Q152 ${276 - up} 190 ${262 - up}`, c, w);
const plume1 = (d) => `<g transform="rotate(${d} 150 226)">${shape("M150 226 C176 214 204 214 226 226 C204 240 176 238 150 226 Z", "#F08A3C", line("M154 226 H214", "#FFE48A", 3)) + ell(212, 226, 8, 6.5, "#FFD23F") + ell(213, 226, 4, 3.6, "#2FA08E")}</g>`;
const GARB = {
  blossom: { dress: true, pants: "#FFF1F4", back: "", skirt: below("#FFDCE6") + folds("#E58AA6") + hem("#EE8FAE") + [[76, 250], [100, 258], [142, 260], [166, 248], [152, 236], [88, 234]].map(([x, y], i) => flower(x, y, 4.4, i % 2 ? "#fff" : "#F48FAF")).join(""), sleeve: flower(72, 186, 5.4, "#fff") },
  fairy: { dress: true, pants: "#EDE6FF", back: "", skirt: below("#C9B8F2") + flat("M40 236 Q120 252 200 236 V290 H40 Z", "#A9D8F2") + flat("M40 254 Q120 268 200 254 V290 H40 Z", "#DDF3FA") + folds("#7E6BC0") + [[82, 240], [160, 240], [104, 258], [140, 262], [68, 258], [174, 256]].map(([x, y]) => path(`M${x} ${y - 5} l1.6 3.4 l3.4 1.6 l-3.4 1.6 l-1.6 3.4 l-1.6 -3.4 l-3.4 -1.6 l3.4 -1.6 Z`, "#FFF6B8", "#FFF6B8", 1)).join(""), sleeve: line("M52 190 C62 200 72 204 88 204", "#DDF3FA", 5) },
  phoenix: { dress: true, pants: "#7E1F1C", back: plume1(38) + plume1(-22) + plume1(8), skirt: folds("#7E1F1C") + hem("#F6C945", 9) + [[80, 246], [104, 254], [138, 254], [162, 246]].map(([x, y]) => shape(`M${x} ${y - 14} C${x + 11} ${y - 4} ${x + 9} ${y + 8} ${x} ${y + 9} C${x - 9} ${y + 8} ${x - 11} ${y - 4} ${x} ${y - 14} Z`, "#F6C945", ell(x, y, 4, 5, "#E4672E"), 2)).join(""), sleeve: line("M58 176 q8 10 18 6 M70 166 q8 10 18 6", "#F6C945", 3.4) },
  rabbit: { pants: "#F4E9E6", back: oval(168, 236, 17, 16, "#fff") + line("M160 232 q6 -6 12 -2 M164 242 q6 2 11 -3", "#E3D3CF", 3), ears: both(shape("M84 26 C62 10 38 20 30 48 C24 70 32 86 42 86 C54 84 54 60 70 50 Z", "#FDFBF6", shape("M70 32 C54 28 42 42 40 60 C40 70 44 72 47 66 C50 54 58 46 68 42 Z", "#F7A8BE", "", 0, "none"))), skirt: ell(120, 238, 24, 34, "#FFE3EA") + line("M86 226 q4 -5 8 0 M150 226 q4 -5 8 0", "#E3D3CF", 3), sleeve: "" },
  tiger: { pants: "#DB8A2C", back: shape("M146 232 C176 250 196 244 200 222 C203 204 222 202 226 216 C230 250 196 276 146 254 Z", "#F2A03C", line("M166 236 L160 260 M184 238 L184 264 M196 228 L212 246 M199 214 L226 224", "#8A4B2F", 6)),
    skirt: ell(120, 236, 24, 34, "#FFF6DC") + line("M72 214 L92 220 M68 228 L88 233 M168 214 L148 220 M172 228 L152 233 M90 180 L104 186 M150 180 L136 186", "#8A4B2F", 6), sleeve: line("M66 176 L78 190 M78 166 L90 180 M56 188 L66 200", "#8A4B2F", 6) },
  dragon: { pants: "#0E6F66", back: shape("M150 226 L160 214 L166 230 L180 220 L182 236 L198 228 L196 242 L212 240 L204 252 Z", GOLD, "") + shape("M146 228 C176 246 200 250 226 226 C230 258 188 282 146 256 Z", "#17A091", scales("#8FE0CC", [[242, 150, 200], [252, 156, 196]])),
    skirt: flat("M100 206 H140 L146 252 H94 Z", "#F6D36A") + line("M96 222 H144 M95 230 H146 M94 238 H146", "#C98A2E", 3) + line("M100 206 L94 252 M140 206 L146 252", INK, 2.4) + scales("#8FE0CC", [[182, 84, 104], [182, 137, 156], [190, 80, 104], [190, 137, 160], [220, 70, 94], [220, 147, 172], [230, 66, 92], [230, 148, 176]]), sleeve: scales("#8FE0CC", [[168, 70, 96], [178, 60, 92], [188, 52, 84]]) },
  ninja: { pants: "#24212F", mask: true, back: "", skirt: line("M94 160 L150 200 M146 160 L90 200", "#6E6A86", 6) + flat("M100 206 H140 L146 252 H94 Z", "#24212F") + line("M100 206 L94 252 M140 206 L146 252", INK, 2.4) + `<g transform="translate(120 237)">${path("M0 -9 L3 -3 L9 0 L3 3 L0 9 L-3 3 L-9 0 L-3 -3 Z", "#C9D3DE", INK, 1.6)}</g>`, sleeve: line("M52 188 L74 204 M60 178 L84 196 M50 198 L62 208", "#6E6A86", 5) },
  general: { pants: "#6E211C", back: "", skirt: flat("M100 206 H140 L146 252 H94 Z", "#7E211C") + line("M100 206 L94 252 M140 206 L146 252", INK, 2.4) + swirl(121, 238, 0.95, "#FFE48A"), pads: LAME,
    front: both(shape("M82 204 L108 211 L104 247 Q86 246 68 238 Z", LAME[0], line("M76 217 Q92 225 108 224 M72 228 Q90 237 106 236 M90 208 L83 244 M99 211 L95 246", LAME[1], 2.6) + line("M82 207 L108 214", LAME[2], 3))) },
};
const mask = (c) => shape("M66 126 Q120 112 174 126 C172 148 146 159 120 159 C94 159 68 148 66 126 Z", c, line("M72 134 Q120 122 168 134 M86 148 Q120 138 154 148", "#fff", 2.4, 0.22)); // over nose and mouth
const dress = (svg, pants, shoe) => svg.replaceAll(SHOE, shoe).replaceAll(PANTS, pants || PANTS);

// Eyes: the shape on top of the plain ones. Lids are skin, so they need its colour.
const lids = (skin) => both(flat("M84 100 H112 V116 Q98 111 84 118 Z", skin) + line("M86 118 Q98 110 109 117", INK, 4));
const SHAPES = {
  round: (iris) => eyes(iris),
  sparkle: (iris) => both(ell(98, 118, 11, 14, INK) + ell(98, 122, 8.4, 9, iris) + ell(94, 112, 4.6, 5.4, "#fff") + ell(102, 125, 2.8, 3.2, "#fff") + ell(94, 125, 1.6, 1.8, "#fff") + line("M86 108 Q97 98 110 106", INK, 3.4)),
  sharp: (iris, skin) => eyes(iris) + both(flat("M82 98 H112 V114 L84 107 Z", skin) + line("M82 105 L110 114", INK, 5) + line("M83 106 L77 101", INK, 4)),
  sleepy: (iris, skin) => eyes(iris) + lids(skin),
};
export const EYE_SHAPES = Object.keys(SHAPES);
const BROWS = { soft: (c) => both(line("M86 101 Q97 94 109 99", c, 3.6)), thick: (c) => both(flat("M80 98 Q96 84 112 97 L111 107 Q97 96 82 106 Z", c)), calm: (c) => brow(-3, c) };
export const BROW_IDS = ["hero", ...Object.keys(BROWS)];
// Little things on his face; he can have several
export const MARKS = {
  freckles: () => both([[78, 130], [86, 127], [84, 135], [92, 132]].map(([x, y]) => ell(x, y, 1.9, 1.7, "#B5643C", 0.85)).join("")),
  dimples: () => both(line("M99 137 Q95 142 99 147", "#A8483A", 2.8, 0.9)),
  tooth: () => path("M117.5 140 H124.5 V146.5 H117.5 Z", "#6E1F22", "none", 0),
  plaster: () => `<g transform="translate(1.5 5) rotate(-24 152 134) translate(38 33.5) scale(.75)">${shape("M140 128 H164 Q168 134 164 140 H140 Q136 134 140 128 Z", "#F3C48E", flat("M147 126 H157 V142 H147 Z", "#FBE3C0"), 2.4)}${[[150, 132], [154, 132], [150, 136], [154, 136]].map(([x, y]) => ell(x, y, 0.9, 0.9, "#B5643C")).join("")}</g>`,
  star: () => star(88, 134, 0.75, "#FFD23F", 1),
};
export const FRAMES = { black: "#3D3850", red: "#D42A2A", blue: "#2C6FB8", gold: "#D9961F" };
const GLASSES = { round: "M80 119 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0", square: "M81 105 H113 Q117 105 116 110 L114 129 Q113 134 108 134 H88 Q83 134 82 129 L79 110 Q78 105 81 105 Z", star: "M98 97 L104 110 L118 112 L108 122 L111 137 L98 130 L85 137 L88 122 L78 112 L92 110 Z" };
export const GLASS_SHAPES = Object.keys(GLASSES);
const spectacles = (kind, c) => both(path(GLASSES[kind], "#FFFFFF33", c, 3.4) + line("M80 116 L68 112", c, 3.4)) + line("M116 116 Q120 112 124 116", c, 3.4);

export function hero({ belt = "#FFD23F", pose = "idle", outfit = "blue", hair: hairId = "black", headband = "red", weapon, armour, cape, sad, asleep, hairstyle = "tousled", eyeShape = "round", brows = "hero", marks = [], frame = "black", clip, shoes, tie, skin: skinId = "light", eyes: eyeId = "brown", lashes, glasses, swing, trail = "", held: moving, kick, colour } = {}) {
  const [ll, rl, la, ra] = kick !== undefined ? [`translate(${-34 * kick} ${-22 * kick}) rotate(${98 * kick} 100 232)`, ...POSES.attack.slice(1)] : swing ? ["", "", `rotate(${swing[0]} 98 162)`, swing.length > 2 ? `rotate(${swing[2]} 98 162)` : POSES[pose][3]] : POSES[pose];
  const skin = SKINS[skinId], style = STYLES[hairstyle], garb = GARB[outfit], hat = ["tiger", "elephant", "lion", "monkey", "goat"].includes(headband), [blue, scarf = RED, sleeves = blue] = OUTFITS[outfit], [hair, hairShine, browC = hairId === "silver" ? "#6F7488" : hair] = HAIRS[hairId], band = HEADBANDS[headband], metal = ARMOURS[armour];
  const REDS = [[-1, 1, scarf], [-0.1, 0.6, scarf === RED ? "#F08468" : "#F9D488"]];
  const [turned, lean] = swing || HOLD[pose];
  const held = WEAPONS[weapon] ? `<g transform="translate(58 217) rotate(${lean - turned})">${dyed(weapon, moving || WEAPONS[weapon](), colour)}</g>` : "";
  const second = PAIRS.includes(weapon) ? `<g transform="translate(58 217) rotate(${swing?.length > 2 ? swing[3] - swing[2] : -30})">${dyed(weapon, WEAPONS[weapon](), colour)}</g>` : "", silky = outfit.startsWith("wushu");
  const badge = outfit === "star" ? star(72, 188, 0.85, "#FFE48A", 0) + star(88, 170, 0.5, "#FFE48A", 0) : outfit === "carrot" ? shape("M66 176 C54 168 48 152 52 140 C64 142 70 150 74 158 C74 146 82 136 92 134 C94 148 90 164 80 176 Z", "#5FAE4E", line("M70 172 L60 150 M76 170 L84 146", "#2F7A4C", 2.4), 2.6) : outfit === "frog" ? oval(76, 164, 10, 10, "#7CC85A", 2.6) + ell(75, 163, 6.5, 6.5, "#fff") + ell(75, 164, 3.4, 4, INK) : garb?.sleeve || "";
  const shoulder = metal ? pad(metal, armour) : garb?.pads ? pad(garb.pads, "gold") : "";
  const stance = STANCES[pose];
  const body = dress((stance ? `<g transform="${stance[0]}">` : "") + (pose === "salute" && WEAPONS[weapon] ? `<g transform="translate(148 178) rotate(58)">${dyed(weapon, WEAPONS[weapon](), colour)}</g>` : "") + (pose === "salute" && second ? `<g transform="translate(92 178) rotate(-58) scale(-1 1)">${dyed(weapon, WEAPONS[weapon](), colour)}</g>` : "") +
    (cape === "bee" ? wings : cape === "shell" ? shell("#4F8656", "#8FBF7A", "#C5DE9C", 90, 80) : CAPES[cape] ? shape("M92 150 C64 176 44 220 34 262 Q56 274 78 264 Q100 278 122 266 Q146 278 166 264 Q188 272 206 260 C196 216 176 176 148 150 Z", CAPES[cape][0], line("M34 256 Q56 268 78 258 Q100 272 122 260 Q146 272 166 258 Q188 266 206 254", CAPES[cape][1], 5) + (CAPES[cape][2] || "") + line("M74 190 Q60 226 56 262 M166 190 Q180 226 184 262", SH, 3, 0.3)) : "") +
    (garb?.back || "") + (headband === "monkey" ? plume : "") + (style.back?.(hair, hairShine) || "") +
    (silky ? "" : ribbon([[140, 156], [172, 150], [190, 176], [214, 178], [236, 152]], 30, REDS, { stroke: INK, w: 2.4, taper: 0.4, wave: 0.2 }) +
    ribbon([[140, 160], [166, 172], [180, 200], [204, 206], [226, 196]], 20, REDS, { stroke: INK, w: 2.4, taper: 0.4, wave: 0.2 })) +
    (stance ? `</g>${stance[1]}<g transform="${stance[0]}">` : turn(ll, leg(PANTS, SHOE)) + flip(turn(rl, leg(PANTS, SHOE)))) +
    robe(garb?.dress ? (["pubu", "xiebu", "sit"].includes(pose) ? LONG : DRESS) : ROBE, blue, (garb?.dress ? "" : line("M66 231 Q94 243 120 239 Q146 243 174 231", silky ? scarf : GOLD, 4)) + (silky ? suit(scarf) : garb ? garb.skirt : flat("M100 206 H140 L146 252 H94 Z", CREAM) + line("M100 206 L94 252 M140 206 L146 252", INK, 2.4) + swirl(121, 238, 0.95, sleeves)) + (outfit === "star" ? [[82, 225], [160, 223], [102, 184], [139, 188]].map(([x, y]) => star(x, y, 0.75, "#FFE48A", 0)).join("") : outfit === "newyear" ? [[86, 222], [156, 222], [91, 192], [149, 192]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#F6C945" stroke-width="2.6"/>` + ell(x, y, 2.6, 2.6, "#F6C945")).join("") : outfit === "carrot" ? line("M80 222 h12 M150 228 h12 M86 236 h10 M96 186 h11 M136 190 h11", "#B9561E", 3.4) : outfit === "frog" ? [[80, 226, 6], [160, 226, 6], [90, 190, 4.5], [150, 190, 4.5], [88, 210, 3.5]].map(([x, y, k]) => ell(x, y, k, k, "#4E9A44")).join("") : "")) +
    (stance?.[2] ? `</g>${stance[2]}<g transform="${stance[0]}">` : "") + (silky ? "" : collar(CREAM, "#E4573F")) + (metal ? plate(metal, armour) : garb?.front || "") + sash(belt) + (TIES[tie] || knot)(belt) + (pose === "salute" ? saluting(sleeves, silky ? scarf : CREAM, skin) + badge + both(shoulder) : turn(la, held + arm(sleeves, silky ? scarf : CREAM, skin) + badge + shoulder) + flip(turn(ra, second + arm(sleeves, silky ? scarf : CREAM, skin) + badge + shoulder))) +
    (silky ? path("M94 147 Q120 162 146 147 L148 160 Q120 176 92 160 Z", scarf) + line("M120 158 V170", INK, 2.4) : path("M88 150 Q120 170 152 150 L154 160 Q120 182 86 160 Z", scarf) + line("M94 157 Q120 172 146 157", scarf === RED ? "#F9A98A" : "#FCE3A8", 2.4)) +
    both(oval(66, 114, 10, 12, skin)) + face(skin) +
    shape("M64 86 Q120 68 176 86 L176 101 Q120 83 64 101 Z", band, line("M64 96 Q120 78 176 96", "#fff", 2.4, 0.45), 2.6) +
    style.front(hair, hairShine) + (style.side?.(hair, hairShine) || "") + (style.top && !hat ? style.top(hair, hairShine) : "") + (hat ? "" : (garb?.ears || "") + (CLIPS[clip]?.() || "")) +
    (headband === "tiger" ? tigerHat : headband === "elephant" ? elephantHat : headband === "lion" ? lionHat : headband === "goat" ? goatHat : headband === "monkey" ? monkeyCrown : headband === "phoenix" ? `<g transform="translate(121 96)">${crest}</g>` : oval(121, 87, 7.5, 7.5, GOLD, 2.6) + ell(119, 85, 2.4, 2.4, "#fff", 0.8)) +
    (BROWS[brows]?.(browC) ?? brow(4, browC)) + (asleep ? both(line("M86 116 Q98 126 110 116", INK, 4)) : SHAPES[eyeShape](EYES[eyeId], skin)) + (lashes && !asleep ? both(line("M89 110 L80 106 M91 106 L84 99", INK, 3)) : "") + cheeks() + (garb?.mask ? mask(blue) : (asleep ? smile : sad ? worry : grin)) + marks.filter((m) => !garb?.mask || m === "freckles").map((m) => (m === "tooth" && (asleep || sad) ? "" : MARKS[m]())).join("") + (glasses ? spectacles(glasses === true ? "round" : glasses, FRAMES[frame]) : ""), silky ? blue : garb?.pants, SHOES[shoes]?.(skin) ?? boot(silky ? "#F4EFE6" : BOOTS, GOLD)).replace(/^/, hairId === "rainbow" ? RAINBOW : "");
  if (stance) return wrap(body + trail + "</g>", 92);
  return wrap(pose === "sit" ? `<g transform="translate(0 26)">${body}</g>` : body);
}

export function teacher() {
  const skin = "#F7CFA9", jade = "#3F8F7C", w = "#FBF7EC", g = "#D9D3C6";
  return wrap(
    path("M196 92 C202 160 194 230 200 284 L190 285 C184 230 190 160 184 94 C176 78 204 74 196 92 Z", "#9A6238") + ell(192, 84, 5, 5, "#C98F54") +
    legs("#6B5648") + robe(LONG, jade, line("M66 254 Q94 266 120 262 Q146 266 174 254", GOLD, 5) + swirl(98, 240, 0.9, "#9AD0BC") + swirl(146, 236, 0.9, "#9AD0BC")) + collar(w, "#E9D9A8") + sash("#8A4B2F") + knot("#8A4B2F") + both(arm(jade, w, skin)) +
    both(oval(66, 114, 10, 13, skin)) + both(shape("M70 96 C52 92 54 124 66 140 C72 130 76 112 78 98 Z", w)) + face(skin) + oval(120, 28, 15, 14, w) + path("M104 38 Q120 46 136 38 L136 46 Q120 54 104 46 Z", jade) +
    shape("M66 96 C62 60 92 40 120 40 C148 40 178 60 174 96 C164 76 146 64 120 64 C94 64 76 76 66 96 Z", w, line("M84 62 Q100 48 118 50 M130 50 Q148 52 160 66", g, 4)) +
    both(line("M89 119 Q98 109 108 119", INK, 4)) + cheeks() +
    both(shape("M112 98 C98 90 82 94 72 112 C66 122 62 132 58 138 C74 134 82 118 90 110 C98 106 106 108 112 106 Z", w, "", 2.6)) +
    shape("M84 138 C96 128 110 130 120 137 C130 130 144 128 156 138 C160 160 146 186 120 214 C94 186 80 160 84 138 Z", w, line("M104 150 Q106 176 118 200 M136 150 Q134 176 124 198 M120 152 V190", g, 3)) +
    path("M110 141 Q120 150 130 141 Q126 154 120 154 Q114 154 110 141 Z", "#8E2B2B", INK, 2.4)
  );
}

export function jiangshi() {
  const skin = "#BFE0D3", navy = "#2D3F79";
  const out = shape("M44 160 C36 158 24 160 20 168 C16 176 20 184 28 184 L44 184 Z", skin) + line("M22 172 h10 M22 178 h10", INK, 2, 0.7) + shape("M100 154 C80 152 60 154 42 154 L40 190 C62 192 84 188 104 182 Z", navy, flat("M38 178 H108 V196 H38 Z", SH, 0.2) + path("M38 150 H52 L50 194 H36 Z", "#6FB6E0", INK, 2.4));
  return wrap(
    legs(navy, "#2B2338", "#6FB6E0") + robe(LONG, navy, line("M66 252 Q94 264 120 260 Q146 264 174 252", "#6FB6E0", 6) + line("M120 176 V272", SH, 2.4, 0.5)) +
    path("M98 184 H142 V226 H98 Z", GOLD) + path("M103 189 H137 V221 H103 Z", "#C8402F", INK, 2) + swirl(119, 206, 0.9, "#FBE9A6") +
    both(out) + line("M88 154 C92 178 108 184 120 184 C132 184 148 178 152 154", INK, 9) + `<path d="M88 154 C92 178 108 184 120 184 C132 184 148 178 152 154" fill="none" stroke="#7FD0A2" stroke-width="7" stroke-linecap="round" stroke-dasharray="0.1 9"/>` +
    elf(skin) + face(skin, "#3D7F8E") +
    shape("M62 92 C62 62 84 48 120 48 C156 48 178 62 178 92 Q120 66 62 92 Z", "#2B2338", line("M72 78 Q120 54 168 78", "#5C4E78", 4)) + shape("M88 54 C94 30 106 20 120 20 C134 20 146 30 152 54 Q120 42 88 54 Z", RED, line("M102 48 Q104 32 116 24 M138 48 Q136 32 126 24", "#8E2420", 2.4)) + oval(120, 17, 7, 7, GOLD) +
    eyes("#3E6E92") + brow(-1, "#2B2338") + cheeks() + smile + fangs +
    `<g transform="rotate(5 120 60)">${shape("M106 48 H134 V100 Q127 105 120 101 Q113 97 106 102 Z", "#FFDF6B", line("M120 54 V94 M112 62 H128 M112 74 Q120 66 128 78 M112 88 L128 84", "#C8301F", 3), 2.6)}</g>`
  );
}

function guard(dark) {
  const skin = dark ? "#A9CFDA" : "#D7ECEA", c = dark ? "#332C49" : "#F6F1E4", t = dark ? "#F6F1E4" : "#332C49", hair = dark ? "#4A5C86" : "#C9CEDF", hl = dark ? "#7F93BE" : "#fff";
  return wrap(
    both(shape("M74 92 C50 130 62 176 40 214 C62 214 80 206 90 190 C98 170 100 140 98 120 Z", hair, line("M72 120 C62 150 70 176 56 204 M84 130 C78 160 82 176 72 200", hl, 3, 0.7))) +
    legs(dark ? "#4B4168" : "#CFC8BC", "#332C49", RED) + robe(LONG, c, line("M66 252 Q94 264 120 260 Q146 264 174 252", RED, 5) + swirl(96, 242, 0.85, dark ? "#7467A0" : "#C9BFA9") + swirl(146, 238, 0.85, dark ? "#7467A0" : "#C9BFA9")) + collar(t, RED) + sash(RED) + both(arm(c, t, skin)) +
    elf(skin) + face(skin, "#3D6F9E") +
    shape("M80 76 C82 26 100 -4 120 -4 C140 -4 158 26 160 76 Q120 58 80 76 Z", c, flat("M128 -10 C146 20 150 50 148 84 H170 V-10 Z", SH, 0.18)) + shape("M68 78 Q120 54 172 78 L174 94 Q120 70 66 94 Z", t, line("M72 88 Q120 65 168 88", GOLD, 2.4)) +
    oval(120, 34, 17, 17, CREAM) + `<text x="120" y="42" font-family="LXGW WenKai" font-size="23" font-weight="700" text-anchor="middle" fill="${INK}">${dark ? "黑" : "白"}</text>` +
    eyes(dark ? "#7A4FA0" : "#3E8E9A") + brow(dark ? 5 : -4, dark ? "#332C49" : "#8C93AC") + cheeks() +
    (dark ? pout : path("M106 137 Q120 146 134 137 Q132 146 127 147 V160 Q120 168 114 160 V147 Q108 145 106 137 Z", "#E8604F") + line("M120 148 V157", "#A83227", 2)) + (dark ? fangs : "")
  );
}
export const heiWuchang = () => guard(true);
export const baiWuchang = () => guard(false);

export function hairGhost() {
  const skin = "#DDEFEF", hair = "#27395E", red = "#CF3F35";
  return wrap(
    shape("M66 84 C40 128 58 176 30 226 C22 240 14 244 8 246 C30 258 56 250 68 232 C68 246 64 254 58 262 C80 260 92 244 96 226 L144 226 C148 244 160 260 182 262 C176 254 172 246 172 232 C184 250 210 258 232 246 C226 244 218 240 210 226 C182 176 200 128 174 84 Z", hair, line("M62 130 C58 170 58 200 40 236 M178 130 C182 170 182 200 200 236 M80 180 C78 210 82 226 74 250 M160 180 C162 210 158 226 166 250", "#5E7CB4", 3.4, 0.7)) +
    shape("M92 151 C104 146 136 146 148 151 C160 184 170 216 184 248 C172 246 164 250 158 262 C148 250 138 252 130 272 C120 256 108 256 100 266 C94 252 82 248 66 256 C74 216 82 184 92 151 Z", red, flat("M140 140 C148 190 160 220 160 280 L200 280 L180 140 Z", SH, 0.2) + line("M100 200 C96 222 92 236 92 254 M136 200 C142 222 140 240 136 260", SH, 3, 0.25) + swirl(118, 226, 1, GOLD)) +
    collar(GOLD, skin) + both(arm(red, GOLD, skin)) + face(skin, "#4C78A8") + eyes("#C8402F") + cheeks() + brow(-4, hair) + smile +
    shape("M60 132 C44 80 66 34 120 34 C176 34 198 82 180 134 C176 108 166 88 148 74 C146 104 124 136 84 160 C70 154 64 146 60 132 Z", hair, line("M80 66 C94 50 114 46 132 50 M142 74 C136 104 112 130 84 148 M130 72 C118 100 98 120 76 136 M160 66 C170 80 176 94 178 110", "#5E7CB4", 3.6, 0.75)) +
    path("M150 58 l9 -10 l3 12 l12 3 l-10 8 l2 12 l-10 -6 l-11 6 l3 -12 l-9 -9 Z", "#F08A7C", INK, 2.4) + ell(156, 68, 3.6, 3.6, GOLD), 46
  );
}

function beast(ox) {
  const skin = ox ? "#8CC98B" : "#E98F76", deep = ox ? "#4E9A6A" : "#B85B49", c = ox ? "#A9693A" : "#6F559E", scarf = ox ? "#2F88C4" : "#2E9A74", mane = ox ? "#2C6650" : "#5F2F2B";
  return wrap(
    (ox ? "" : shape("M140 34 C186 34 200 82 192 128 C204 134 210 146 208 158 C190 164 170 158 160 140 Z", mane, line("M160 50 C182 70 182 106 180 140", "#9A5A4C", 4, 0.8))) +
    legs("#5A4036", "#3B2A3E") + robe(ROBE, c, line("M66 231 Q94 243 120 239 Q146 243 174 231", GOLD, 4)) + sash("#4A2E2A") + oval(120, 216, 12, 11, GOLD) + swirl(119.5, 217, 0.55, INK) + both(arm(c, GOLD, skin)) +
    (ox ? both(shape("M90 66 C62 66 40 48 42 14 C56 36 74 40 100 46 Z", "#F1DDB0", flat("M36 10 L60 10 L58 44 L40 40 Z", "#B98C52", 0.7) + line("M66 42 L60 58 M76 46 L72 62", "#B98C52", 2.4))) + both(shape("M72 92 C54 82 36 84 26 94 C36 110 56 114 74 108 Z", skin, flat("M66 98 C54 92 44 92 36 96 C46 104 56 106 68 104 Z", "#D9707A", 0.5)))
        : both(shape("M76 72 C64 48 64 24 72 8 C92 18 104 36 106 56 Z", skin, flat("M82 64 C74 46 74 32 77 22 C88 32 94 44 96 58 Z", "#8E2B33", 0.45)))) +
    face(skin, deep) + `<g transform="translate(0 -13)">${eyes(ox ? "#B23A2A" : "#7A4028")}${brow(5, mane)}</g>` +
    shape("M82 142 C82 126 100 122 120 122 C140 122 158 126 158 142 C158 160 142 168 120 168 C98 168 82 160 82 142 Z", deep, ell(108, 130, 26, 7, "#fff", 0.2)) + both(`<ellipse cx="106" cy="140" rx="5" ry="7" fill="${INK}" transform="rotate(18 106 140)"/>`) + line("M106 156 Q120 163 134 156") +
    (ox ? line("M112 146 C104 174 136 174 128 146", INK, 9) + line("M112 146 C104 174 136 174 128 146", GOLD, 5) : flat("M114 52 L126 52 L123 104 Q120 110 117 104 Z", "#FFE9D6", 0.85)) +
    shape(ox ? "M84 58 C90 36 108 30 120 34 C132 30 150 36 156 58 C150 66 144 68 138 60 C136 72 126 80 120 66 C114 80 104 72 102 60 C96 68 90 66 84 58 Z" : "M88 56 C92 32 122 22 150 42 C142 46 140 52 142 64 C132 56 128 62 126 76 C118 66 114 58 108 66 C104 58 98 54 88 56 Z", mane, line("M100 50 Q112 40 128 44", "#fff", 3, 0.3)) +
    shape("M78 164 Q120 186 162 164 C158 180 138 186 128 190 L120 206 L112 190 C102 186 82 180 78 164 Z", scarf, line("M86 172 Q120 190 154 172", "#fff", 2.4, 0.5))
  );
}
export const niuTou = () => beast(true);
export const maMian = () => beast(false);

export function necromancer({ sad, glad, pupil } = {}) { // glad and pupil: the Book 2B story
  const p = "#4B2A6C", d = "#2A1442", lit = "#8D66B8", skin = "#A9BCCB", glow = "#7CF0C4";
  const V = [[-1, 1, "#53337A"], [-0.5, 0.7, "#7E5BA8"], [0, 0.4, "#B79BE0"]];
  return wrap(
    ribbon([[30, 268], [70, 292], [120, 272], [176, 296], [222, 262]], 44, V, { stroke: INK, w: 2.4 }) + ribbon([[178, 230], [204, 206], [196, 176], [222, 150]], 20, V, { stroke: INK, w: 2.2 }) +
    ell(40, 46, 44, 44, glow, 0.16) + ell(40, 46, 32, 32, glow, 0.2) +
    path("M34 74 C46 110 30 150 40 190 C46 226 34 256 38 290 L48 290 C46 256 56 226 50 190 C42 150 56 110 46 74 Z", "#7A4B32") + line("M42 100 C46 130 38 150 44 182", "#B98254", 2.4) +
    shape("M14 42 C14 20 26 10 40 10 C54 10 66 20 66 42 C66 54 60 58 56 60 L55 74 Q40 80 25 74 L24 60 C20 58 14 54 14 42 Z", "#F3E3C0", flat("M52 8 C60 30 58 60 48 82 H72 V8 Z", "#8A5A3A", 0.25)) + ell(30, 44, 7.5, 9, d) + ell(51, 44, 7.5, 9, d) + ell(30, 45, 3.4, 4, glow) + ell(51, 45, 3.4, 4, glow) + flat("M40 53 L36 60 H45 Z", d) + line("M32 65 V74 M40 66 V77 M48 65 V74", INK, 2.4) +
    shape("M90 150 C110 144 130 144 150 150 C166 186 176 232 194 272 C184 270 176 276 170 286 C160 276 148 276 140 288 C130 278 114 278 104 288 C94 276 82 276 72 286 C66 276 58 272 48 274 C66 232 76 186 90 150 Z", p, flat("M144 140 C152 200 166 240 166 300 H210 V140 Z", d, 0.55) + line("M96 196 C90 230 84 254 76 280 M122 200 V284 M146 200 C150 230 152 254 158 280", d, 3, 0.7) + line("M50 262 C80 256 100 268 122 266 C146 264 164 262 192 260", lit, 3, 0.8)) +
    both(arm(p, lit, skin)) +
    shape("M50 118 C42 64 62 22 118 12 C128 4 142 2 150 6 C146 10 146 16 150 20 C184 34 198 72 190 118 C186 150 158 172 120 172 C82 172 54 150 50 118 Z", p, flat("M150 10 C176 50 184 110 150 180 H210 V0 Z", d, 0.5) + line("M66 74 C74 46 94 32 116 28", lit, 5, 0.8)) +
    shape("M70 108 C68 70 90 50 120 50 C150 50 172 70 170 108 C168 140 146 158 120 158 C94 158 72 140 70 108 Z", skin, flat("M60 40 H180 V92 Q120 62 60 92 Z", d, 0.55) + flat("M176 60 C176 120 160 150 120 162 H190 Z", "#3A4E78", 0.25)) +
    both(ell(99, 104, 6.5, 8.5, INK) + ell(97, 101, 2.3, 2.8, "#fff")) + both(line(glad ? "M86 92 Q97 84 108 90" : sad ? "M84 98 L108 88" : "M84 88 L108 96", INK, 5)) + (glad ? cheeks() : "") +
    (glad ? path("M102 130 Q120 138 138 130 Q136 150 120 150 Q104 150 102 130 Z", "#8E2B2B") + flat("M110 146 Q120 139 130 146 Q126 149 120 149 Q114 149 110 146 Z", "#F08A7C") + flat("M108 133 Q120 138 132 133 L131 137 Q120 142 109 137 Z", "#fff") : sad ? path("M98 146 Q120 118 142 146 Q120 134 98 146 Z", "#2A1442") : shape("M82 118 Q120 134 158 118 C156 146 140 152 120 152 C100 152 84 146 82 118 Z", "#FFF6DC", line("M86 134 Q120 148 154 134 M97 118 V150 M109 122 V154 M121 124 V154 M133 122 V154 M145 118 V150", INK, 2.2))) +
    shape("M76 158 Q120 188 164 158 L172 176 Q120 212 68 176 Z", "#6A4596", line("M80 170 Q120 198 160 170", lit, 2.6)) +
    (pupil ? shape("M76 158 Q120 188 164 158 L170 176 Q120 208 70 176 Z", RED, line("M84 170 Q120 194 156 170", "#F9A98A", 3)) + shape("M110 188 L96 230 L118 222 L122 196 Z", RED, "", 2.8) + shape("M124 194 L128 224 L148 224 L132 186 Z", RED, "", 2.8) + oval(120, 192, 9, 8, RED, 2.8) +
      line("M150 168 C162 190 168 206 170 220", INK, 11) + line("M150 168 C162 190 168 206 170 220", "#B9743C", 6) + shape("M146 214 H200 V256 Q173 264 146 256 Z", "#B9743C", flat("M182 210 H206 V264 H182 Z", SH, 0.18)) + shape("M144 210 H202 V230 Q173 244 144 230 Z", "#D08C50", "", 2.8) + oval(173, 236, 5, 5, GOLD, 2.4) + `<g transform="translate(40 82)">${path("M0 0 L-16 -9 V9 Z M0 0 L16 -9 V9 Z", RED, INK, 2.6) + oval(0, 0, 5, 5, RED, 2.4)}</g>`
      : oval(120, 190, 10, 10, glow) + ell(117, 187, 3, 3, "#fff")), 74
  );
}

// --- monsters for the P2 places
export function lanternGhost() {
  const red = "#E2503A", skin = "#FFE3A0";
  const ribs = [[-34], [-12], [12], [34]].map(([x]) => line(`M${120 + x * 0.6} 60 Q${120 + x * 2.6} 132 ${120 + x * 0.6} 204`, "#9E2A22", 2.6, 0.6)).join("");
  return wrap(
    ell(120, 134, 112, 104, "#FFD977", 0.3) + line("M120 8 V34", INK, 4) + path("M96 12 Q120 -4 144 12", "none", INK, 5) +
    // paper tails instead of legs
    shape("M84 214 C74 240 88 252 78 276 C92 272 98 262 100 250 C106 262 104 274 112 282 C124 270 122 256 126 246 C134 258 142 266 158 268 C146 250 162 238 156 214 Z", "#F6B24A", line("M100 220 Q96 240 100 250 M126 220 Q130 236 126 246", "#B9762A", 2.6, 0.7)) +
    both(shape("M52 146 C30 146 14 158 8 176 C16 178 22 176 26 172 C26 180 30 184 36 184 C40 176 48 172 60 172 Z", "#F6B24A", flat("M10 172 Q34 168 60 164 V186 H10 Z", "#B9762A", 0.25))) +
    shape("M34 132 C34 84 70 52 120 52 C170 52 206 84 206 132 C206 180 170 212 120 212 C70 212 34 180 34 132 Z", red, ribs + flat("M168 40 C188 110 170 180 128 214 L214 214 V60 Z", SH, 0.16) + ell(82, 84, 26, 13, "#fff", 0.28)) +
    shape("M70 126 C70 98 92 86 120 86 C148 86 170 98 170 126 C170 154 148 168 120 168 C92 168 70 154 70 126 Z", skin, ell(120, 124, 34, 26, "#FFF6D2", 0.8), 2.6) +
    path("M80 34 H160 V56 H80 Z", GOLD) + path("M80 206 H160 V226 H80 Z", GOLD) + line("M92 45 H148 M92 216 H148", "#A8741F", 2.6) +
    eyes("#C8402F") + brow(-4) + cheeks() + path("M102 138 Q120 146 138 138 Q136 160 120 160 Q104 160 102 138 Z", "#8E2B2B") + path("M112 154 C112 150 128 150 128 154 V170 Q120 178 112 170 Z", "#F08A7C", INK, 2.4) + fangs, 46
  );
}

export function foxSpirit() {
  const fur = "#F39A4B", deep = "#C8622A", pale = "#FFF3DC", robeC = "#8A4FA3";
  const tail = (a, s) => `<g transform="rotate(${a} 120 236) scale(1)">${shape("M112 238 C60 232 22 196 26 142 C28 120 40 104 54 96 C50 122 62 142 80 158 C102 178 118 204 128 236 Z", fur, flat("M20 90 H70 C52 116 58 136 66 148 C48 152 34 146 22 136 Z", pale) + line("M54 160 C66 190 90 214 116 230", deep, 3, 0.6), s)}</g>`;
  return wrap(
    both(tail(-14, 3) + tail(14, 3)) + tail(44, 3) +
    legs("#5E3672", "#3B2A3E", GOLD) + robe(ROBE, robeC, line("M66 231 Q94 243 120 239 Q146 243 174 231", GOLD, 4) + swirl(92, 224, 0.7, "#C79ADB") + swirl(150, 224, 0.7, "#C79ADB")) + collar(GOLD, pale) + sash("#F2C14E") + both(arm(robeC, GOLD, fur)) +
    both(shape("M70 86 C52 60 46 30 54 6 C80 18 100 36 108 58 Z", fur, flat("M72 76 C62 56 58 38 61 22 C78 32 90 44 98 60 Z", "#8E2B33", 0.5) + flat("M44 0 H70 L62 26 L48 26 Z", INK, 0.75))) +
    face(fur, deep) + shape("M72 116 C82 112 100 122 112 128 Q120 122 128 128 C140 122 158 112 168 116 C164 142 144 156 120 156 C96 156 76 142 72 116 Z", pale, "", 0.01, pale) +
    eyes("#3E9A6A") + line("M88 110 Q80 106 76 100 M152 110 Q160 106 164 100", INK, 3.4) + cheeks() + brow(4, deep) + path("M113 131 Q120 127 127 131 Q124 138 120 138 Q116 138 113 131 Z", INK) + line("M120 138 V142 M108 141 Q114 149 120 142 Q126 149 132 141") +
    path("M120 62 C114 70 114 78 120 84 C126 78 126 70 120 62 Z", RED, INK, 2.2) + line("M62 128 L46 124 M62 136 L46 138 M178 128 L194 124 M178 136 L194 138", INK, 2.2, 0.6)
  );
}

// curly mane shared by the two lions
const curls = (list, c, hl) => list.map(([x, y, r]) => oval(x, y, r, r, c) + line(`M${x - r * 0.45} ${y + r * 0.2} C${x - r * 0.5} ${y - r * 0.6} ${x + r * 0.5} ${y - r * 0.6} ${x + r * 0.4} ${y + r * 0.1} C${x + r * 0.3} ${y + r * 0.5} ${x - r * 0.1} ${y + r * 0.4} ${x - r * 0.05} ${y}`, hl, 2.6)).join("");
const ring = (n, cx, cy, rx, ry, r) => Array.from({ length: n }, (_, i) => { const a = Math.PI * (0.86 + (1.28 * i) / (n - 1)); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a), r]; });
const paw = (c, dark) => shape("M66 246 C54 250 48 262 52 276 C54 286 64 288 80 288 L104 288 C112 288 114 276 110 266 C106 252 92 242 66 246 Z", c, flat("M46 278 H116 V292 H46 Z", dark, 0.3)) + line("M68 276 V286 M82 276 V286 M96 276 V286", INK, 2.4, 0.8);
const muzzle = (c, dark) => shape("M80 138 C80 122 98 118 120 122 C142 118 160 122 160 138 C160 158 142 166 120 166 C98 166 80 158 80 138 Z", c, ell(104, 130, 16, 6, "#fff", 0.25)) + path("M106 122 Q120 114 134 122 Q132 134 120 135 Q108 134 106 122 Z", dark, INK, 2.8) + line("M120 135 V143 M94 144 Q108 154 120 143 Q132 154 146 144");

export function stoneLion() {
  const stone = "#A9B4BD", dark = "#66747F", pale = "#D3DBE0", moss = "#7FB069";
  return wrap(
    curls(ring(11, 120, 112, 78, 74, 21), dark, pale) +
    shape("M74 168 C58 196 56 236 62 266 Q120 282 178 266 C184 236 182 196 166 168 Z", stone, flat("M146 160 C160 200 162 240 158 280 H196 V160 Z", SH, 0.16) + line("M84 190 l10 12 l-6 10 l9 12 M164 226 l-8 9 l5 10", dark, 2.6, 0.8) + flat("M56 232 Q74 226 80 240 Q88 250 74 256 L54 254 Z", moss, 0.8)) +
    both(paw(stone, dark)) + `<g transform="translate(0 4)">${oval(154, 262, 23, 23, "#D9A441")}${line("M136 252 Q154 246 172 254 M134 266 Q154 260 176 266 M150 240 Q142 262 152 284 M162 241 Q170 262 160 284", "#8A5E1C", 2.4)}</g>` +
    both(shape("M70 78 C54 66 42 68 36 80 C44 96 58 102 74 98 Z", stone, flat("M66 86 C56 78 50 78 45 82 C52 91 60 94 70 92 Z", dark, 0.6))) +
    face(stone, dark) + shape("M88 62 C92 44 108 38 120 46 C132 38 148 44 152 62 C144 74 130 72 120 64 C110 72 96 74 88 62 Z", dark, line("M100 58 Q104 50 112 54 M140 58 Q136 50 128 54", pale, 2.6)) +
    `<g transform="translate(0 -8)">${eyes("#D9932B")}${brow(6, dark)}</g>` + muzzle(pale, dark) + both(path("M99 148 L103 158 L108 151 Z", "#fff", INK, 2)) +
    shape("M76 166 Q120 190 164 166 L168 182 Q120 208 72 182 Z", RED, flat("M72 178 Q120 202 168 178 V210 H72 Z", SH, 0.2)) + oval(120, 194, 13, 13, GOLD) + line("M109 194 H131 M120 196 V206", INK, 2.6) +
    flat("M150 60 Q160 54 168 64 Q172 76 160 76 Q150 72 150 60 Z", moss, 0.8)
  );
}

export function nian() {
  const c = "#D9412F", deep = "#8E2420", mane = "#F2B53A", pale = "#FFE9B8", belly = "#F7C95C";
  return wrap(
    shape("M176 232 C214 232 230 200 216 172 C236 184 242 214 230 238 C220 258 198 268 172 262 Z", mane, line("M184 246 C208 246 222 226 222 200", "#B97516", 3, 0.7)) +
    curls(ring(13, 120, 112, 86, 80, 20), mane, "#B97516") +
    shape("M74 168 C58 196 56 236 62 266 Q120 282 178 266 C184 236 182 196 166 168 Z", c, shape("M96 180 C88 210 90 244 98 272 H142 C150 244 152 210 144 180 Z", belly, line("M92 206 H148 M91 226 H149 M93 246 H147", "#C98A24", 2.6, 0.8), 2.4) + flat("M150 160 C164 200 164 240 160 280 H196 V160 Z", SH, 0.18) + swirl(74, 218, 0.6, GOLD) + swirl(168, 218, 0.6, GOLD)) +
    both(paw(c, deep)) + both(line("M58 284 l-4 5 M70 287 l-2 4 M84 287 l0 4", CREAM, 4)) +
    both(shape("M96 60 C78 52 66 34 72 10 C84 14 88 24 92 30 C94 20 100 12 108 8 C106 28 112 42 114 56 Z", pale, line("M84 34 Q92 46 102 54", "#C98A24", 2.6))) +
    both(shape("M70 88 C52 74 40 76 32 88 C42 106 58 112 74 106 Z", c, flat("M66 96 C56 88 49 87 43 91 C50 101 60 104 70 102 Z", pale, 0.7))) +
    face(c, deep) + path("M120 58 C108 68 108 82 120 92 C132 82 132 68 120 58 Z", GOLD, INK, 2.6) +
    `<g transform="translate(0 -13)">${both(ell(98, 118, 15, 17, "#FFF6DC"))}${eyes("#2F8F5B")}</g>` + both(shape("M76 98 C82 84 98 86 112 100 C100 100 90 102 80 108 Z", mane, "", 2.6)) +
    shape("M76 140 C76 124 98 120 120 124 C142 120 164 124 164 140 C164 164 144 174 120 174 C96 174 76 164 76 140 Z", "#8E2B2B", flat("M98 164 Q120 150 142 164 V178 H98 Z", "#F08A7C")) + both(path("M88 142 L93 160 L101 143 Z", "#fff", INK, 2.2)) + line("M104 144 V150 H136 V144 M112 144 V150 M120 144 V150 M128 144 V150", "#fff", 4) +
    shape("M74 136 C78 118 100 114 120 120 C140 114 162 118 166 136 C152 146 136 142 120 140 C104 142 88 146 74 136 Z", c, ell(102, 126, 15, 5, "#fff", 0.25)) + both(ell(108, 128, 4.4, 5.4, INK)) + both(line("M80 134 C62 132 52 140 46 152", mane, 5))
    , 66);
}

// --- villagers who ask for help in the Book 1A places
const happy = both(line("M88 120 Q98 108 109 120", INK, 4));
const laugh = path("M108 139 Q120 148 132 139 Q129 152 120 152 Q111 152 108 139 Z", "#8E2B2B", INK, 2.4);

export function grandma({ sad } = {}) {
  const skin = "#F9D2AE", hair = "#D3CDD6", g = "#A79FB0", plum = "#A34A6B";
  return wrap(
    legs("#5B4A6B") + robe(LONG, plum, line("M66 254 Q94 266 120 262 Q146 266 174 254", GOLD, 5) + [[88, 232], [156, 226], [80, 250], [164, 246]].map(([x, y]) => ell(x, y, 4, 4, "#F6C1CF")).join("")) + collar(CREAM, "#F3B9A0") +
    // apron with a pocket
    shape("M94 196 Q120 206 146 196 C150 216 154 236 156 252 Q120 264 84 252 C86 236 90 216 94 196 Z", CREAM, flat("M136 190 L170 190 V262 H148 Z", SH, 0.1) + line("M86 246 Q120 258 154 246", "#E89A84", 4), 2.6) + path("M104 220 Q120 226 136 220 V238 Q120 246 104 238 Z", "#F6D9B0", INK, 2.2) + sash("#D9803A") +
    both(arm(plum, CREAM, skin)) + oval(120, 26, 24, 20, hair) + line("M104 24 Q120 12 136 24 M106 34 Q120 24 134 34", g, 3) + line("M88 22 L152 34", INK, 7) + line("M89 22 L151 34", "#E0A23C", 4) + ell(89, 22, 6, 6, RED) +
    both(oval(66, 114, 10, 13, skin)) + both(oval(64, 130, 4.5, 4.5, "#6FB79A", 2.2)) + face(skin) +
    shape("M62 108 C54 62 86 38 120 38 C154 38 186 62 178 108 C172 84 150 70 120 66 C90 70 68 84 62 108 Z", hair, line("M80 70 Q98 50 116 52 M160 70 Q142 50 124 52", g, 4)) +
    (sad ? eyes() : happy) + both(`<circle cx="98" cy="117" r="17" fill="#fff" fill-opacity=".25" stroke="#8A5A3A" stroke-width="3.2"/>`) + line("M115 116 Q120 112 125 116", "#8A5A3A", 3.2) + cheeks() + (sad ? worry : laugh)
  );
}

export function panda({ bamboo = true } = {}) {
  const w = "#FFFDF4", k = "#3D3743", soft = "#5E5668";
  const stalk = `<g transform="rotate(14 50 200)">${path("M44 116 H55 V268 H44 Z", "#6FAF5C", INK, 2.6)}${line("M43 150 H56 M43 188 H56 M43 232 H56", "#3E7A45", 3)}${shape("M52 128 C66 104 84 104 94 108 C84 122 68 132 52 132 Z", "#8CC97A", line("M54 130 Q72 120 88 110", "#3E7A45", 2), 2.4)}${shape("M46 124 C34 98 18 96 8 98 C16 114 30 128 46 130 Z", "#6FAF5C", "", 2.4)}</g>`;
  return wrap(
    both(shape("M97 226 C78 238 74 262 80 280 C90 288 110 288 118 280 C122 262 122 244 120 228 Z", k, ell(97, 276, 12, 6, soft))) +
    shape("M88 152 C104 146 136 146 152 152 C172 176 180 214 172 238 C160 256 80 256 68 238 C60 214 68 176 88 152 Z", w, flat("M146 140 C164 180 162 220 140 262 H196 V140 Z", SH, 0.12) + flat("M60 140 H180 V178 Q120 206 60 178 Z", k)) +
    (bamboo ? stalk : "") + both(shape("M98 153 C74 156 54 180 42 208 C40 224 58 232 72 224 C84 204 96 190 106 180 Z", k, line("M60 188 Q54 200 50 212", soft, 4))) +
    both(shape("M60 76 C40 66 40 34 64 32 C82 32 90 44 90 56 Z", k, ell(66, 52, 11, 11, soft))) +
    shape("M56 104 C54 64 86 46 120 46 C154 46 186 64 184 104 C183 140 154 160 120 160 C86 160 57 140 56 104 Z", w, flat("M188 60 C188 124 170 152 120 164 L200 172 Z", "#8C7CA8", 0.2)) +
    both(`<ellipse cx="94" cy="114" rx="18" ry="22" fill="${soft}" stroke="${INK}" stroke-width="2.4" transform="rotate(24 94 114)"/>`) + eyes("#8A5A3A") + cheeks() + path("M111 130 Q120 125 129 130 Q127 139 120 140 Q113 139 111 130 Z", INK, INK, 2) + line("M120 140 V145 M108 145 Q114 152 120 145 Q126 152 132 145") +
    shape("M74 160 Q120 184 166 160 C164 176 142 186 130 188 L122 212 L110 188 C98 184 76 176 74 160 Z", RED, line("M84 170 Q120 188 156 170", "#F9A98A", 2.4)), 64
  );
}

export function fisherman() {
  const skin = "#EDB98C", w = "#FBF7EC", g = "#CFC8BC", blue = "#3E7FA6", straw = "#EBC272";
  const fish = `<g transform="translate(214 150)">${shape("M0 0 C16 8 20 30 12 46 L20 62 L2 54 L-14 64 L-8 46 C-18 30 -14 8 0 0 Z", "#F08A5C", flat("M4 0 C22 10 20 40 8 50 H30 V0 Z", "#B9472E", 0.35) + line("M-8 26 q5 5 10 0 q5 5 10 0 M-7 36 q5 5 10 0 q4 4 7 0", "#B9472E", 2), 2.6)}${ell(-4, 14, 3, 3.6, INK)}</g>`;
  return wrap(
    line("M192 280 C196 190 200 96 214 10", INK, 8) + line("M192 280 C196 190 200 96 214 10", "#B98254", 4) + line("M214 10 V150", INK, 1.8) + fish +
    legs("#6B5648", "#A8743F", straw) + robe(ROBE, blue, line("M66 231 Q94 243 120 239 Q146 243 174 231", CREAM, 4) + swirl(121, 236, 0.9, "#A9D6E4")) + collar(w, skin) + sash("#D9803A") + knot("#D9803A") + both(arm(blue, w, skin)) +
    both(oval(66, 114, 10, 13, skin)) + both(shape("M72 96 C58 100 58 124 68 136 C74 126 78 112 80 98 Z", w, "", 2.6)) + face(skin) + happy + both(shape("M110 104 C98 96 86 98 78 106 C88 104 98 106 110 110 Z", w, "", 2.2)) + cheeks() +
    shape("M74 134 C90 142 104 140 120 146 C136 140 150 142 166 134 C166 158 148 180 120 184 C92 180 74 158 74 134 Z", w, line("M98 156 Q104 168 112 174 M142 156 Q136 168 128 174", g, 3)) + shape("M120 134 C108 128 92 132 82 144 C96 148 110 148 120 140 C130 148 144 148 158 144 C148 132 132 128 120 134 Z", w, "", 2.4) + path("M112 148 Q120 156 128 148 Q126 158 120 158 Q114 158 112 148 Z", "#8E2B2B", INK, 2.2) +
    shape("M26 88 C56 74 84 30 116 6 Q120 2 124 6 C156 30 184 74 214 88 C190 106 150 100 120 100 C90 100 50 106 26 88 Z", straw, flat("M126 0 C150 40 160 80 150 108 H222 V80 Z", "#A8703A", 0.28) + line("M120 6 C104 40 84 74 60 98 M120 6 C114 44 106 76 98 102 M120 6 C126 44 134 76 142 102 M120 6 C136 40 156 74 180 98", "#B98236", 2.4, 0.8) + line("M34 88 Q120 104 206 88", "#B98236", 3)), 62
  );
}

export function crane() {
  const w = "#FFFDF6", k = "#39435C", teal = "#2E8F8A";
  return wrap(
    both(line("M104 236 V278 M104 278 L88 284 M104 278 L104 286 M104 278 L118 284", INK, 8) + line("M104 236 V278 M104 278 L88 284 M104 278 L104 286 M104 278 L118 284", "#E89A4A", 4)) +
    both(shape("M150 214 C178 214 204 226 218 250 C200 250 188 250 178 246 C182 254 180 260 176 264 C160 256 148 244 142 230 Z", k, line("M158 222 Q184 228 200 242 M152 230 Q164 244 174 254", "#7F8DB4", 3))) +
    shape("M92 150 C104 146 136 146 148 150 C174 172 184 214 166 236 C150 254 90 254 74 236 C56 214 66 172 92 150 Z", w, flat("M146 146 C170 186 164 226 134 256 H200 V146 Z", "#5A78A8", 0.18) + line("M100 214 q8 8 16 0 M124 214 q8 8 16 0 M112 230 q8 8 16 0", "#B9C6DA", 3)) +
    both(shape("M98 156 C70 160 44 178 24 208 C34 214 44 212 50 208 C48 220 52 226 58 226 C64 224 68 220 70 214 C72 222 78 224 84 220 C94 204 102 188 106 176 Z", w, flat("M16 200 L60 188 L92 212 L80 236 H16 Z", k) + line("M88 170 Q66 184 52 200 M94 182 Q82 196 74 210", "#B9C6DA", 3))) +
    face(w, "#5A78A8") + shape("M66 88 C70 58 92 46 120 46 C148 46 170 58 174 88 C158 72 142 74 120 88 C98 74 82 72 66 88 Z", RED, line("M84 66 Q100 54 118 54", "#F9A98A", 5)) + shape("M110 50 C100 36 104 22 116 12 C114 26 122 28 126 16 C134 28 134 40 130 50 Z", k, line("M118 46 Q114 34 118 26", "#7F8DB4", 2.6), 2.6) +
    eyes(teal) + cheeks() + shape("M104 132 Q120 122 136 132 C132 150 126 164 120 172 C114 164 108 150 104 132 Z", "#F2B04E", flat("M122 120 H140 V176 H120 Z", "#B9702A", 0.3) + line("M106 138 Q120 146 134 138", INK, 2.6), 2.8) +
    shape("M80 160 Q100 172 112 172 L120 180 L128 172 Q140 172 160 160 C162 176 146 188 130 190 L136 214 L118 206 L104 216 L108 190 C94 188 78 176 80 160 Z", teal, line("M88 170 Q104 180 114 180 M152 170 Q138 180 126 180", "#9AD8C8", 2.6)), 56
  );
}
// --- and in the Book 1B places
const STAR = "M0 -12 L3.4 -4 L12 -3.4 L5.4 2.4 L7.6 11 L0 6.2 L-7.6 11 L-5.4 2.4 L-12 -3.4 L-3.4 -4 Z";
const star = (x, y, s, c = "#FFD95A", w = 2.4) => `<g transform="translate(${x} ${y}) scale(${s})">${path(STAR, c, w ? INK : "none", w / s)}</g>`;
const hexes = [[120, 150], [84, 168], [156, 168], [66, 208], [174, 208], [84, 248], [156, 248]].map(([x, y]) => `M${x - 14} ${y - 8} L${x} ${y - 17} L${x + 14} ${y - 8} V${y + 8} L${x} ${y + 17} L${x - 14} ${y + 8} Z`).join(" ");
const shell = (rim, top, dark, rx = 82, ry = 76) => oval(120, 206, rx, ry, rim) + shape(`M${120 - rx + 11} 206 A${rx - 11} ${ry - 11} 0 1 1 ${120 + rx - 11} 206 A${rx - 11} ${ry - 11} 0 1 1 ${120 - rx + 11} 206 Z`, top, path(hexes, dark, INK, 2.2) + flat("M150 120 C186 160 186 250 140 290 H220 V120 Z", SH, 0.16), 2.6);
const petals = (x, y, r, c, w = 2) => [0, 72, 144, 216, 288].map((d) => `<g transform="rotate(${d} ${x} ${y})">${oval(x, y - r, r * 0.72, r * 0.85, c, w)}</g>`).join("") + oval(x, y, r * 0.55, r * 0.55, "#FFD95A", w);

export function tortoise() {
  const g = "#8FBF7A", d = "#4F8656", belly = "#F6E7B4", stone = "#9AA9A6";
  return wrap(
    shell("#6F827F", stone, "#C3CDC8") + ell(58, 158, 12, 6, "#6FAF5C") + ell(180, 252, 13, 6, "#6FAF5C") + line("M46 160 q6 -8 12 -2 M174 250 q6 -8 14 0", "#3E7A45", 2.4) +
    both(shape("M84 236 C66 244 60 264 66 282 C76 290 104 290 110 281 C114 262 110 246 104 236 Z", g, line("M76 284 V277 M87 286 V279 M98 285 V278", d, 3))) +
    shape("M90 154 C104 146 136 146 150 154 C166 178 172 214 164 238 C152 256 88 256 76 238 C68 214 74 178 90 154 Z", belly, line("M74 192 H166 M72 216 H168 M78 238 H162", "#D3B878", 3) + flat("M144 146 C160 180 160 220 138 260 H190 V146 Z", SH, 0.12)) +
    both(shape("M98 158 C74 160 54 180 44 206 C42 222 60 230 72 222 C82 204 96 192 106 182 Z", g, line("M64 186 q7 2 8 9 M54 202 q7 2 9 8", d, 3))) +
    // mallet, for his stone work
    `<g transform="translate(54 214) rotate(-16)">${path("M-5 -58 H5 V26 H-5 Z", "#B98254", INK, 2.6) + shape("M-26 -86 H26 V-54 H-26 Z", stone, flat("M8 -90 H30 V-50 H8 Z", SH, 0.18) + line("M-18 -78 H-4", "#fff", 3, 0.7))}</g>` + oval(54, 214, 12, 11, g, 2.8) +
    shape("M58 106 C56 68 86 48 120 48 C154 48 184 68 182 106 C181 142 152 160 120 160 C88 160 59 142 58 106 Z", g, flat("M182 60 C184 124 166 150 118 162 L196 172 Z", SH, 0.14) + ell(120, 148, 44, 22, "#BBDC9E") + ell(96, 66, 30, 10, "#fff", 0.25) + line("M152 66 q8 4 9 12 M140 58 q9 3 10 10 M66 96 q6 -4 10 1", d, 3)) +
    both(shape("M110 98 C99 88 84 90 74 102 C86 98 98 102 110 106 Z", "#FBF7EC", "", 2.4)) + happy + cheeks() + both(ell(113, 131, 2.4, 3, INK)) + laugh +
    shape("M80 158 Q120 182 160 158 C162 172 142 184 130 185 L138 208 L119 200 L104 210 L110 185 C96 182 78 172 80 158 Z", "#D9803A", line("M88 168 Q120 184 152 168", "#F9C79A", 2.4)), 70
  );
}

export function monkey() {
  const f = "#A9693C", d = "#7A4626", skin = "#F8D3AE", gold = "#EDB73C";
  return wrap(
    line("M164 246 C206 262 226 232 214 206 C206 188 184 194 190 210", INK, 15) + line("M164 246 C206 262 226 232 214 206 C206 188 184 194 190 210", f, 9) +
    both(shape("M97 226 C82 240 78 262 84 282 C92 289 112 289 117 281 C121 262 121 244 120 228 Z", f, ell(99, 284, 14, 7, skin))) +
    robe(ROBE, "#E4A13A", line("M66 231 Q94 243 120 239 Q146 243 174 231", "#C23A34", 5)) + shape("M102 152 C112 158 128 158 138 152 C146 170 146 188 142 202 H98 C94 188 94 170 102 152 Z", skin, "", 2.4) + sash("#C23A34") + knot("#C23A34") +
    both(shape("M98 153 C78 156 58 176 45 200 C42 218 60 226 71 218 C82 200 96 187 104 180 Z", f, line("M62 184 q6 4 8 10", d, 3) + ell(56, 212, 13, 10, skin))) +
    // a peach
    `<g transform="translate(46 206)">${shape("M0 -30 C-10 -40 -34 -34 -34 -12 C-34 8 -14 16 0 20 C14 16 30 8 30 -12 C30 -34 10 -40 0 -30 Z", "#F9B7A4", ell(-16, -4, 18, 20, "#F07F78", 0.75) + line("M0 -30 Q10 -14 2 6", "#C4503A", 2.6), 2.8) + shape("M0 -32 C6 -50 24 -52 34 -46 C28 -34 14 -28 0 -32 Z", "#6FAF5C", line("M4 -34 Q18 -40 28 -44", "#3E7A45", 2), 2.4)}</g>` + oval(50, 224, 13, 9, f, 2.6) +
    both(oval(58, 108, 21, 23, f) + ell(58, 109, 12, 14, "#F2B79A")) +
    shape("M62 102 C60 66 88 44 106 44 C108 34 116 26 124 24 C122 32 126 36 134 32 C134 38 134 42 136 45 C160 50 180 70 178 102 C177 138 150 160 120 160 C90 160 63 138 62 102 Z", f, flat("M178 60 C182 124 164 150 118 162 L196 172 Z", SH, 0.16) + ell(92, 62, 24, 9, "#fff", 0.18)) +
    shape("M120 86 C110 74 78 78 76 108 C75 124 84 128 82 138 C86 152 104 157 120 157 C136 157 154 152 158 138 C156 128 165 124 164 108 C162 78 130 74 120 86 Z", skin, ell(120, 146, 36, 18, "#FCE4CB"), 2.6) +
    brow(-3, d) + eyes("#8A4A2C") + cheeks() + both(ell(115, 131, 2, 2.6, INK)) + path("M102 138 Q120 146 138 138 Q136 156 120 156 Q104 156 102 138 Z", "#8E2B2B", INK, 2.4) + flat("M110 152 Q120 145 130 152 Q126 155 120 155 Q114 155 110 152 Z", "#F08A7C") + both(ell(66, 130, 4, 4, gold)), 62
  );
}

// Mum and Dad, in the books
export function parent(dad) {
  const skin = "#F9D0A8", hair = dad ? "#2B2A3A" : "#4A2E3A", c = dad ? "#3F6E9A" : "#D9823B";
  return wrap(
    (dad ? "" : shape("M60 90 C44 120 50 160 62 176 H178 C190 160 196 120 180 90 Z", hair)) +
    (dad ? legs("#4A4458", "#5A3A2E", GOLD) + robe(ROBE, c, line("M66 231 Q94 243 120 239 Q146 243 174 231", CREAM, 4)) : legs("#FFF3E4", "#8A4A3A", CREAM) + robe(LONG, c, line("M66 254 Q94 266 120 262 Q146 266 174 254", CREAM, 5))) +
    collar(CREAM, "#F3B9A0") + sash(dad ? "#2B3A55" : "#A8412E") + both(arm(c, CREAM, skin)) + both(oval(66, 114, 10, 12, skin)) + face(skin) +
    (dad ? STYLES.neat.front(hair, "#6A6C8E") : shape("M61 118 C50 66 84 34 120 34 C156 34 190 66 179 118 C174 100 166 86 150 74 C122 90 92 88 80 80 C70 92 64 106 61 118 Z", hair, line("M78 62 Q94 46 114 46 M130 46 Q150 50 160 64", "#8A5A6A", 5))) +
    brow(0, hair) + eyes("#6A4630") + cheeks() + (dad ? laugh + shape("M120 130 C110 124 98 128 94 138 C104 140 114 138 120 135 C126 138 136 140 146 138 C142 128 130 124 120 130 Z", hair, "", 2) : laugh)
  );
}

export function sister({ pot: carries = true } = {}) {
  const skin = "#FBD6B4", hair = "#5A3426", pink = "#E98A9C", leaf = "#5DA673";
  const plait = both(shape("M66 122 C52 128 50 142 58 150 C46 156 46 172 57 178 C48 186 52 200 62 204 C74 200 78 186 70 178 C80 170 80 156 70 150 C80 142 78 128 66 122 Z", hair, line("M54 148 Q64 154 72 150 M54 176 Q64 182 72 178", "#A8694C", 3)) + path("M54 200 H71 V210 H54 Z", RED, INK, 2.2) + shape("M56 210 C50 220 54 228 62 232 C70 228 74 220 69 210 Z", hair, "", 2.4));
  // drawn last, in front of her plait
  const pot = `<g transform="translate(186 218)">${line("M-10 -12 C-16 -30 -18 -38 -16 -46 M2 -12 V-58 M12 -12 C18 -26 24 -32 26 -38", INK, 6) + line("M-10 -12 C-16 -30 -18 -38 -16 -46 M2 -12 V-58 M12 -12 C18 -26 24 -32 26 -38", leaf, 3)}${petals(-18, -48, 9, "#F6B23C")}${petals(28, -42, 9, "#E4573F")}${petals(3, -64, 11, "#FFF6F0")}${shape("M-22 -14 H26 L20 24 H-16 Z", "#C9713F", flat("M10 -16 H30 V28 H8 Z", SH, 0.16), 2.8)}${path("M-26 -18 H30 V-6 H-26 Z", "#DD8A52", INK, 2.6)}</g>` + oval(166, 226, 11, 10, skin, 2.8);
  return wrap(
    shape("M56 108 C48 60 82 28 120 28 C158 28 192 60 184 108 C182 132 170 144 160 150 H80 C70 144 58 132 56 108 Z", hair) +
    legs("#FFF3E4", "#B8574F", CREAM) + robe(LONG, pink, line("M66 254 Q94 266 120 262 Q146 266 174 254", CREAM, 5) + [[86, 238], [158, 234], [104, 250], [142, 250]].map(([x, y]) => petals(x, y, 4.6, "#FFF6F0", 0)).join("")) + collar(CREAM, "#F6C9B8") + sash(leaf) + knot(leaf) + both(arm(pink, CREAM, skin)) +
    both(oval(66, 114, 10, 12, skin)) + face(skin) + plait +
    shape("M61 116 C52 66 84 36 120 36 C156 36 188 66 179 116 C172 104 168 92 166 80 C150 92 134 90 124 74 C112 92 90 96 76 84 C74 96 68 106 61 116 Z", hair, line("M78 62 Q94 46 114 46 M130 46 Q150 50 160 64", "#A8694C", 5)) +
    petals(166, 52, 11, "#F6A6B4") + petals(184, 68, 7, "#FFF6F0") + eyes("#6A7A3A") + cheeks() + laugh + (carries ? pot : "")
  );
}

export function deer() {
  const c = "#CF8F55", d = "#96592E", w = "#FFF6E4", night = "#34477F";
  return wrap(
    '<g transform="translate(5.4 12.9) scale(.955)">' + // antlers and all inside the picture
    both(line("M92 60 C80 40 82 20 66 4 M84 38 C70 36 58 32 50 22 M82 22 C88 14 92 10 92 0", INK, 11) + line("M92 60 C80 40 82 20 66 4 M84 38 C70 36 58 32 50 22 M82 22 C88 14 92 10 92 0", "#A8703A", 6)) +
    both(shape("M96 228 C84 242 82 258 86 270 H112 C118 256 120 244 120 230 Z", c, "") + shape("M85 268 H113 L116 286 H80 Z", "#5A3A2E", line("M98 274 V288", INK, 2.4))) +
    // night cloak with stars
    shape("M92 150 C60 172 44 214 38 254 Q60 266 80 256 Q100 268 120 258 Q140 268 160 256 Q180 266 202 254 C196 214 180 172 148 150 Z", night, line("M38 248 Q60 260 80 250 Q100 262 120 252 Q140 262 160 250 Q180 260 202 248", GOLD, 5)) +
    shape("M92 152 C104 146 136 146 148 152 C166 176 172 212 164 236 C152 252 88 252 76 236 C68 212 74 176 92 152 Z", c, ell(120, 212, 30, 42, w) + flat("M146 146 C162 180 162 220 138 256 H190 V146 Z", SH, 0.14)) +
    both(shape("M98 153 C74 156 54 182 46 210 C50 222 64 224 72 216 C84 198 98 188 106 180 Z", night, "") + star(70, 188, 0.7, "#FFE48A", 0) + shape("M47 206 C40 220 48 230 58 230 C68 230 74 222 72 214 C62 218 54 214 47 206 Z", "#5A3A2E", "", 2.6)) +
    both(shape("M68 92 C48 74 28 76 18 88 C26 106 48 116 70 112 Z", c, flat("M60 96 C48 86 36 86 28 91 C36 101 50 106 62 105 Z", "#F6C9B0"))) +
    shape("M64 102 C62 66 88 48 120 48 C152 48 178 66 176 102 C175 138 150 160 120 160 C90 160 65 138 64 102 Z", c, both(shape("M58 128 C76 116 98 126 112 138 L120 170 H58 Z", w, "", 0, "none")) + [[104, 64], [120, 58], [136, 64], [112, 76], [129, 76]].map(([x, y]) => ell(x, y, 4, 3.4, w)).join("") + flat("M178 60 C180 124 162 150 118 162 L196 172 Z", SH, 0.12)) +
    eyes("#4A62A8") + cheeks() + path("M110 130 Q120 125 130 130 Q128 140 120 141 Q112 140 110 130 Z", INK, INK, 2) + line("M120 141 V145 M108 145 Q114 152 120 145 Q126 152 132 145") + both(line("M92 82 q8 -5 14 -1", d, 3)) +
    star(66, 3, 1.05) + star(50, 20, 0.8) + star(174, 3, 1.05) + star(190, 20, 0.8) + star(92, -2, 0.7) + star(148, -2, 0.7) +
    shape("M82 156 Q120 180 158 156 L160 170 Q120 194 80 170 Z", GOLD, line("M90 166 Q120 182 150 166", "#FFF0B8", 2.4), 2.8) + star(120, 184, 1.3, "#FFF0B8", 2.6) + "</g>", 62
  );
}
// --- and in the Book 2A places
export function postman() {
  const skin = "#F0C096", hair = "#3A2A38", g = "#3E8E6A", dark = "#256049", bag = "#B9743C";
  const letter = (x, y, a, k = 1) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})">${path("M-29 -20 H29 V20 H-29 Z", "#FFFDF4", INK, 2.8) + line("M-28 -19 L0 5 L28 -19", INK, 2.4) + oval(0, 5, 6.5, 6.5, RED, 2.2)}</g>`;
  return wrap(
    legs("#46536B", "#3B2A3E", CREAM) + robe(ROBE, g, line("M66 231 Q94 243 120 239 Q146 243 174 231", GOLD, 4)) + collar(CREAM, "#F3B9A0") + sash("#8A4B2F") +
    line("M88 158 L164 214", INK, 12) + line("M88 158 L164 214", bag, 7) + both(arm(g, CREAM, skin)) +
    letter(164, 198, 14, 0.7) + letter(182, 200, -10, 0.7) + shape("M138 206 H204 L200 254 C190 260 152 260 142 254 Z", bag, flat("M180 200 H210 V262 H184 Z", SH, 0.18)) + shape("M136 202 H206 V218 Q171 240 136 218 Z", "#D08C50", "", 2.8) + oval(171, 226, 5, 5, GOLD, 2.4) +
    letter(40, 196, -14) + oval(58, 216, 12, 10, skin, 2.8) +
    both(oval(66, 114, 10, 13, skin)) + face(skin) + both(shape("M62 122 C54 104 56 86 64 76 L84 82 C80 96 74 104 70 124 Z", hair, "", 2.6)) +
    brow(0, hair) + eyes("#5A4632") + cheeks() + both(shape("M120 134 C112 128 100 130 93 140 C104 143 114 142 120 138 Z", hair, "", 2)) + path("M110 143 Q120 150 130 143 Q127 154 120 154 Q113 154 110 143 Z", "#8E2B2B", INK, 2.2) +
    shape("M52 80 C40 46 74 20 120 20 C166 20 200 46 188 80 Q120 56 52 80 Z", g, flat("M150 14 C176 36 184 60 180 84 H206 V14 Z", SH, 0.16) + line("M72 48 Q92 32 114 30", "#fff", 5, 0.35)) + shape("M54 78 Q120 54 186 78 L182 95 Q120 72 58 95 Z", dark, line("M56 84 Q120 60 184 84", GOLD, 2.6)) + shape("M70 91 Q120 72 170 91 C160 103 140 98 120 98 C100 98 80 103 70 91 Z", "#2E3444", line("M84 91 Q120 79 154 91", "#8893AC", 2.6), 2.8) +
    oval(120, 50, 15, 14, GOLD) + `<g transform="translate(120 50) scale(.3)">${path("M-29 -20 H29 V20 H-29 Z", "#FFFDF4", INK, 6) + line("M-28 -19 L0 5 L28 -19", INK, 6)}</g>`, 62
  );
}

export function elephant() {
  const c = "#9DB3CC", d = "#6F86A8", pink = "#F6BFC0", vest = "#D9803A";
  const pole = (x, top, k) => path(`M${x - 6} ${top} H${x + 6} V66 H${x - 6} Z`, k, INK, 2.6) + line([0, 1, 2, 3].map((i) => `M${x - 7} ${top + 34 + i * 58} H${x + 7}`).join(" "), "#3E7A45", 3);
  return wrap(
    // bamboo for the bridge
    `<g transform="translate(196 216) rotate(5)">${pole(-12, -196, "#6FAF5C") + pole(12, -186, "#8CC97A") + pole(0, -206, "#7DBB69")}</g>` +
    both(shape("M97 226 C78 238 74 262 78 282 C88 289 112 289 118 281 C122 262 122 244 120 228 Z", c, line("M84 284 q6 -9 12 0 M97 285 q6 -9 12 0", "#FFF6E4", 5))) +
    shape("M88 152 C104 146 136 146 152 152 C172 176 178 212 170 236 C158 254 82 254 70 236 C62 212 68 176 88 152 Z", c, ell(120, 214, 32, 42, "#C9D7E6") + flat("M146 140 C164 180 162 220 140 262 H196 V140 Z", SH, 0.12)) +
    both(shape("M96 150 C82 156 72 184 66 226 Q82 238 98 236 C96 208 100 178 112 154 Z", vest, line("M69 222 Q84 232 98 230", CREAM, 3.4))) + sash("#8E2420") +
    both(shape("M98 153 C74 156 54 180 42 206 C40 224 58 232 72 224 C84 204 96 190 106 180 Z", c, line("M44 214 q5 -7 10 0 M55 219 q5 -7 10 0", "#FFF6E4", 4))) +
    `<g transform="translate(196 216) rotate(5)">${path("M-20 -6 H20 V6 H-20 Z", "#B98254", INK, 2.6)}</g>` + oval(192, 220, 15, 12, c, 2.8) +
    both(shape("M72 78 C40 38 -2 50 4 96 C8 138 46 152 74 130 Z", c, flat("M66 86 C44 60 16 66 18 96 C21 124 46 134 66 120 Z", pink))) +
    shape("M58 104 C56 64 86 44 120 44 C154 44 184 64 182 104 C181 142 152 160 120 160 C88 160 59 142 58 104 Z", c, flat("M182 60 C184 124 166 150 118 162 L196 172 Z", SH, 0.14)) +
    shape("M61 84 Q120 62 179 84 L181 100 Q120 78 59 100 Z", RED, line("M66 90 Q120 70 174 90", "#F9A98A", 2.4)) +
    eyes("#4A5F9A") + cheeks() + both(shape("M101 140 C96 148 95 156 98 162 C104 160 108 152 110 143 Z", "#FFFDF4", "", 2.4)) +
    line("M120 128 C120 156 120 172 104 180 C90 186 80 178 84 166", INK, 27) + line("M120 128 C120 156 120 172 104 180 C90 186 80 178 84 166", c, 21) + ell(120, 122, 12, 9, c) + line("M112 142 H127 M112 153 H127 M110 163 Q118 168 124 170", d, 2.6) + ell(84, 166, 6, 4, pink), 68
  );
}

export function frog() {
  const g = "#86D05A", d = "#4E9A44", belly = "#F4F7C5", blue = "#3E8FC4", pink = "#F39AB4";
  const lotus = shape("M0 6 C-22 6 -34 -4 -36 -16 C-24 -18 -14 -14 -8 -6 Z M0 6 C22 6 34 -4 36 -16 C24 -18 14 -14 8 -6 Z", pink, "", 2.4) + shape("M0 8 C-18 4 -24 -12 -20 -26 C-8 -22 0 -12 2 2 Z M0 8 C18 4 24 -12 20 -26 C8 -22 0 -12 -2 2 Z", "#F9BCCB", "", 2.4) + shape("M0 8 C-13 -2 -13 -22 0 -36 C13 -22 13 -2 0 8 Z", "#FDDCE4", "", 2.4);
  const pad = `<g transform="translate(34 200) rotate(-14)">${line("M4 8 L16 60", INK, 8) + line("M4 8 L16 60", d, 4) + shape("M0 0 L34 6 A34 32 0 1 1 24 -23 Z", "#4FA66A", line("M0 0 L-26 -14 M0 0 L-28 10 M0 0 L-10 26 M0 0 L16 24 M0 0 L-8 -28 M0 0 L12 -26", "#2F7A4C", 2.6), 2.8)}</g>`;
  return wrap(
    both(shape("M97 226 C74 236 64 258 72 270 C60 274 52 282 58 286 H112 C120 266 122 244 120 228 Z", g, line("M70 286 L76 276 M84 287 L88 277", d, 3))) +
    robe(ROBE, blue, line("M66 231 Q94 243 120 239 Q146 243 174 231", "#D6F0F6", 4) + swirl(121, 236, 0.9, "#BFE6F2")) + collar(CREAM, belly) + sash(pink) + knot(pink) + pad +
    both(shape("M52 203 C40 205 36 219 42 227 C52 232 70 230 74 219 C75 210 70 203 62 202 Z", g) + sleeve(blue, CREAM)) +
    both(oval(80, 62, 27, 27, g)) +
    shape("M44 114 C42 80 76 62 120 62 C164 62 198 80 196 114 C194 146 158 161 120 161 C82 161 46 146 44 114 Z", g, flat("M190 66 C192 130 170 152 118 163 L200 176 Z", SH, 0.12) + ell(120, 152, 62, 24, belly) + ell(84, 90, 26, 7, "#fff", 0.25) + [[62, 104, 5], [70, 94, 3.4], [178, 104, 5], [170, 94, 3.4]].map(([x, y, k]) => ell(x, y, k, k, d)).join("")) +
    both(oval(80, 60, 18, 19, "#FFFDF4", 2.6)) + [80, 160].map((x) => ell(x + (x < 120 ? 2 : -2), 62, 10.5, 13, INK) + ell(x + (x < 120 ? 2 : -2), 66, 7, 7.5, "#C98A2C") + ell(x - 2, 56, 4, 5, "#fff") + ell(x + 4, 68, 2, 2.4, "#fff", 0.9)).join("") +
    both(ell(66, 124, 12, 8, "#F0776A", 0.62) + ell(113, 104, 2.2, 3, INK)) + shape("M80 120 Q120 138 160 120 Q152 150 120 150 Q88 150 80 120 Z", "#8E2B2B", ell(120, 148, 22, 10, "#F08A7C"), 2.8) +
    `<g transform="translate(120 60)">${lotus}</g>`, 68
  );
}

export function peacock() {
  const blue = "#2F78C4", deep = "#23508F", w = "#FFFDF6";
  const fan = (angles, k, cols) => angles.map((a, i) => { const t = (a * Math.PI) / 180, len = k / Math.hypot(Math.sin(t) / 116, Math.cos(t) / 186);
    return `<g transform="translate(120 194) rotate(${a})">${shape(`M-5 0 C-9 ${-len * 0.5} -23 ${-len * 0.74} -21 ${-len * 0.87} C-19 ${-len - 3} 19 ${-len - 3} 21 ${-len * 0.87} C23 ${-len * 0.74} 9 ${-len * 0.5} 5 0 Z`, cols[i], line(`M0 0 V${-len * 0.7}`, "#fff", 2, 0.55), 2.6)}${spot(0, -len * 0.84, 0.92)}</g>`; }).join("");
  return wrap(
    fan([-88, -64, -40, -17, 17, 40, 64, 88], 1, ["#E4573F", "#F08A3C", "#F2C23E", "#8CC95A", "#4AA8D8", "#5C7FD8", "#8A66C8", "#D870A8"]) +
    both(line("M104 236 V278 M104 278 L88 284 M104 278 L104 286 M104 278 L118 284", INK, 8) + line("M104 236 V278 M104 278 L88 284 M104 278 L104 286 M104 278 L118 284", "#E89A4A", 4)) +
    shape("M92 150 C104 146 136 146 148 150 C174 172 180 212 164 236 C150 252 90 252 76 236 C60 212 66 172 92 150 Z", blue, flat("M146 146 C170 186 164 226 134 256 H200 V146 Z", SH, 0.18) + line("M100 200 q10 9 20 0 q10 9 20 0 M92 216 q9 9 18 0 q10 9 20 0 q9 9 18 0 M102 232 q9 8 18 0 q9 8 18 0", "#8CC8EE", 3)) +
    both(shape("M98 156 C72 160 50 180 38 210 C46 216 54 214 60 210 C60 220 66 224 74 220 C78 224 84 222 88 214 C98 200 104 188 108 176 Z", deep, line("M88 170 Q68 184 56 200 M96 182 Q84 196 78 210", "#7FB4EA", 3))) +
    line("M120 48 V20 M112 50 L100 26 M128 50 L140 26", INK, 4) + [[120, 16], [98, 23], [142, 23]].map(([x, y]) => oval(x, y, 7, 7, "#F6C945", 2.4) + ell(x, y, 3, 3, "#2FA08E")).join("") +
    face(blue, deep) + both(shape("M116 116 C114 96 100 90 90 93 C76 97 70 112 76 126 C82 138 98 140 108 134 C114 130 117 124 116 116 Z", w, "", 2.2)) + eyes("#2E8F8A") + cheeks() +
    shape("M106 132 Q120 124 134 132 C131 146 126 156 120 162 C114 156 109 146 106 132 Z", "#F2B04E", flat("M122 120 H140 V170 H120 Z", "#B9702A", 0.3) + line("M108 138 Q120 145 132 138", INK, 2.4), 2.6) +
    shape("M82 158 Q120 182 158 158 L160 172 Q120 196 80 172 Z", GOLD, line("M90 168 Q120 184 150 168", "#FFF0B8", 2.4), 2.8) + oval(120, 184, 9, 9, "#E4573F", 2.6) + ell(117, 181, 2.6, 2.6, "#fff", 0.8), 56
  );
}
// --- and in the Book 2B places
export function auntie() {
  const skin = "#F7CBA2", hair = "#4A2E3A", c = "#C2476E", apron = "#FFF6DC";
  return wrap(
    `<g transform="translate(38 206) rotate(-12) scale(.86)">${WEAPONS.candy()}</g>` +
    legs("#5B4A6E", "#3B2A3E", GOLD) + robe(LONG, c, line("M66 254 Q94 266 120 262 Q146 266 174 254", GOLD, 5)) + collar(apron, "#F3B9A0") +
    shape("M92 176 Q120 186 148 176 C154 204 158 230 162 252 Q120 264 78 252 C82 230 86 204 92 176 Z", apron, line("M79 248 Q120 260 161 248", "#E98A9C", 4) + `<text x="120" y="244" text-anchor="middle" font-size="26" font-weight="700" fill="#C2476E" font-family="LXGW WenKai, serif">糖</text>`) + sash("#E98A9C") +
    both(arm(c, apron, skin)) + shape("M154 212 H222 L214 236 Q188 246 162 236 Z", "#C99C54", line("M162 220 H214 M168 230 H208", "#8A5A2E", 2.6)) + [[168, 206], [188, 202], [208, 206]].map(([x, y]) => oval(x, y, 11, 10, "#FFFDF4", 2.6) + ell(x, y - 3, 3, 3, RED)).join("") + oval(184, 226, 11, 9, skin, 2.6) +
    oval(120, 24, 27, 23, hair) + line("M104 18 Q118 8 134 16", "#8A5A6A", 4) + line("M84 20 L158 32", GOLD, 6) + oval(160, 32, 6, 6, RED, 2.4) +
    both(oval(66, 114, 10, 13, skin)) + face(skin) +
    shape("M62 122 C50 66 82 36 120 36 C158 36 190 66 178 122 C172 104 168 92 158 80 C142 86 126 80 118 68 C106 84 88 90 78 90 C72 98 66 108 62 122 Z", hair, line("M76 64 Q92 46 114 46 M134 48 Q154 54 164 68", "#8A5A6A", 5)) +
    eyes("#7A4A2C") + cheeks() + smile + path("M112 141 Q120 147 128 141 Q126 151 120 151 Q114 151 112 141 Z", "#8E2B2B", INK, 2) + both(oval(64, 134, 5, 6, GOLD, 2.2))
  );
}

export function mouse() {
  const c = "#A9A3B4", d = "#7D7690", pink = "#F6BFC0", blue = "#4C8FB4";
  return wrap(
    line("M156 244 C196 262 224 240 212 212 C206 198 222 190 230 198", INK, 11) + line("M156 244 C196 262 224 240 212 212 C206 198 222 190 230 198", pink, 6) +
    both(shape("M97 226 C80 238 78 258 72 272 C62 276 60 286 72 287 H112 C120 266 122 244 120 228 Z", c, line("M74 286 l3 -8 M86 287 l3 -8", d, 3))) + robe(ROBE, blue, line("M66 231 Q94 243 120 239 Q146 243 174 231", CREAM, 4)) + collar(CREAM, "#fff") + sash("#E8A93A") +
    both(oval(62, 56, 38, 38, c) + oval(60, 58, 25, 25, pink, 2.4)) +
    shape("M62 108 C62 70 88 50 120 50 C152 50 178 70 178 108 C176 134 148 160 120 162 C92 160 64 134 62 108 Z", c, flat("M178 60 C180 124 162 150 118 162 L196 172 Z", SH, 0.13) + ell(120, 146, 38, 24, "#EFEAF2")) +
    eyes("#5A3A4A") + cheeks() + oval(120, 130, 7, 5.5, "#E4738A", 2.4) + line("M120 136 V142 M107 141 Q114 149 120 142 Q126 149 133 141") + path("M114 145 H126 V154 H114 Z M120 145 V154", "#fff", INK, 2) + line("M80 132 L52 126 M80 140 L52 144 M160 132 L188 126 M160 140 L188 144", INK, 2.2) +
    shape("M52 82 Q120 34 188 82 L212 88 Q120 54 28 88 Z", "#E3B878", line("M50 84 Q120 50 190 84", "#A87650", 2.4)) + shape("M78 66 C84 34 102 20 120 20 C138 20 156 34 162 66 Q120 48 78 66 Z", "#EBC88E", line("M96 32 L90 58 M112 24 L110 52 M130 24 L132 52 M146 34 L152 58", "#A87650", 2.4)) +
    // the carrot he pulled
    `<g transform="translate(118 214) rotate(-24)">${shape("M52 -6 C66 -34 92 -40 104 -32 C98 -18 84 -8 66 0 C84 0 102 10 106 24 C90 30 66 22 52 4 Z", "#5FAE4E", line("M56 -4 L94 -26 M58 2 L94 20", "#2F7A4C", 2.6))}${shape("M58 0 C56 30 20 38 -14 30 C-40 24 -56 8 -84 2 C-56 -8 -40 -26 -14 -32 C20 -38 56 -30 58 0 Z", "#F0883A", flat("M-84 2 Q-20 22 58 6 V40 H-84 Z", SH, 0.14) + line("M-34 -12 h14 M-14 12 h16 M10 -18 h13 M26 10 h13", "#B9561E", 3.4))}</g>` +
    both(shape("M98 153 C74 156 56 180 50 200 C56 214 72 216 84 208 C92 196 100 186 106 178 Z", blue, line("M54 200 Q66 212 82 206", CREAM, 5)) + oval(70, 212, 12, 10, c, 2.8)), 64
  );
}

export function bee() {
  const y = "#F7C93E", k = "#4A3038";
  const stripes = line("M66 178 Q120 196 174 178 M62 206 Q120 226 178 206 M68 234 Q120 252 172 234", k, 13);
  return wrap(
    wings + both(line("M104 246 V276 M104 280 H92", INK, 9)) + both(oval(97, 281, 13, 7, k, 2.6)) +
    shape("M120 148 C158 148 180 178 178 208 C176 238 150 256 120 268 C90 256 64 238 62 208 C60 178 82 148 120 148 Z", y, stripes + flat("M146 146 C176 180 170 230 120 270 H190 V146 Z", SH, 0.14)) +
    both(line("M104 52 C98 32 88 22 74 18", INK, 5) + oval(72, 17, 9, 9, k, 2.6) + ell(69, 14, 2.6, 2.6, "#fff", 0.8)) +
    shape("M58 104 C56 66 86 44 120 44 C154 44 184 66 182 104 C181 140 152 160 120 160 C88 160 59 140 58 104 Z", y, flat("M182 60 C184 124 166 150 118 162 L196 172 Z", SH, 0.12) + ell(94, 66, 28, 12, "#fff", 0.35)) +
    eyes("#6A3E2A") + cheeks() + path("M104 134 Q120 144 136 134 Q134 153 120 153 Q106 153 104 134 Z", "#8E2B2B") + ell(120, 149, 8, 4, "#F08A7C") +
    [[92, 54], [108, 46], [126, 44], [144, 50], [158, 60]].map(([x, z], i) => `<g transform="translate(${x} ${z})">${[0, 72, 144, 216, 288].map((a) => `<g transform="rotate(${a})">${oval(0, -7, 5, 6, ["#F39AB4", "#fff", "#E4573F"][i % 3], 1.8)}</g>`).join("")}${ell(0, 0, 4, 4, GOLD)}</g>`).join("") +
    // a jar of honey
    shape("M88 196 C76 208 76 236 88 246 H152 C164 236 164 208 152 196 Z", "#E8A33A", flat("M136 190 H170 V250 H136 Z", SH, 0.16) + line("M88 208 C84 218 84 228 90 236", "#FFE9A8", 5)) + `<text x="120" y="235" text-anchor="middle" font-size="36" font-weight="700" fill="#6E3A1E" font-family="LXGW WenKai, serif">蜜</text>` + shape("M84 188 H156 V200 Q146 214 138 202 Q128 212 120 202 Q108 216 100 202 Q90 208 84 200 Z", "#FFDF6B", "", 2.8) +
    both(shape("M72 178 C58 186 56 206 70 218 C78 226 92 224 92 214 C84 206 80 194 84 184 Z", y, "", 2.8)), 56
  );
}

export function lion() {
  const c = "#F2B84B", mane = "#C9682C", red = "#C23A34";
  const curls = (n, R, r, k) => [...Array(n)].map((_, i) => { const a = (i / n) * Math.PI * 2; return oval(120 + Math.cos(a) * R * 1.06, 102 + Math.sin(a) * R, r, r, k); }).join("");
  return wrap(
    line("M160 240 C204 250 214 214 204 186", INK, 13) + line("M160 240 C204 250 214 214 204 186", c, 8) + oval(203, 180, 15, 17, mane) +
    both(shape("M97 226 C78 238 76 262 74 272 C64 276 62 286 74 287 H114 C120 266 122 244 120 228 Z", c, line("M78 286 l3 -8 M90 287 l3 -8", mane, 3))) + robe(ROBE, red, line("M66 231 Q94 243 120 239 Q146 243 174 231", GOLD, 5)) + sash(GOLD) + both(shape("M52 203 C40 205 36 219 42 227 C52 232 70 230 74 219 C75 210 70 203 62 202 Z", c) + sleeve(red, GOLD)) +
    curls(13, 66, 21, mane) + ell(120, 102, 66, 62, mane) + curls(11, 54, 15, "#E08A3C") + ell(120, 102, 54, 50, "#E08A3C") +
    both(oval(76, 50, 17, 17, c) + ell(77, 52, 9, 9, "#F9C9B6")) +
    shape("M70 104 C68 72 92 54 120 54 C148 54 172 72 170 104 C169 136 146 158 120 158 C94 158 71 136 70 104 Z", c, flat("M172 60 C174 124 160 150 118 160 L186 172 Z", SH, 0.12) + ell(120, 142, 30, 20, "#FFF1CF")) +
    eyes("#8A4A2C") + cheeks() + brow(2, "#8A4B2F") + path("M110 128 Q120 123 130 128 Q127 137 120 138 Q113 137 110 128 Z", "#7A3A2C", INK, 2) + line("M120 138 V143") + path("M106 143 Q120 150 134 143 Q131 156 120 156 Q109 156 106 143 Z", "#8E2B2B", INK, 2.4) + shape("M112 62 C116 54 124 54 128 62 C126 72 114 72 112 62 Z", mane, "", 0, "none") +
    // his drum
    line("M92 164 Q120 196 150 164", "#6E1F1C", 6) + oval(120, 226, 40, 25, "#8E2420") + oval(120, 217, 40, 22, "#FFF1CF") + oval(120, 217, 12, 7, RED, 2) + [[86, 234], [104, 244], [136, 244], [154, 234]].map(([x, z]) => ell(x, z, 3.4, 3.4, GOLD)).join("") +
    both(line("M60 214 L104 206", INK, 9) + line("M60 214 L104 206", "#E3B878", 4.5) + oval(104, 206, 7, 7, RED, 2.6)), 70
  );
}
export const FRIENDS = { market: auntie, island: mouse, street: bee, gold: lion, home: grandma, bamboo: panda, sea: fisherman, cloud: crane, school: tortoise, forest: monkey, garden: sister, star: deer, town: postman, bridge: elephant, pond: frog, rainbow: peacock }; // by villager id
