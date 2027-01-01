// The pet that hatches from Crane's egg: 240x300, sitting, bottom at y=286. mood: "idle", "happy" or "asleep".
// Never mirror one: the 友 on its tag would read backwards. The <!--back--> marks are where its clothes go (petwear.js).
import { INK, GOLD, CREAM, RED, path, line, flat, ell, oval, shape, flip, both } from "./kit.js";
import { dress } from "./petwear.js";

const SH = "#2B1238", W = "#FFFDF4";
const HEAD = "M42 134 C40 88 76 64 120 64 C164 64 200 88 198 134 C197 178 162 198 120 198 C78 198 43 178 42 134 Z";
const BODY = "M88 182 C72 208 64 240 68 264 C72 282 92 285 120 285 C148 285 168 282 172 264 C176 240 168 208 152 182 Z";
const head = (c, inside = "") => shape(HEAD, c, flat("M150 58 C188 96 188 160 128 202 H210 V58 Z", SH, 0.09) + inside + ell(92, 84, 34, 12, "#fff", 0.22));
const body = (c, belly, inside = "") => shape(BODY, c, flat("M148 180 C162 214 164 250 150 290 H190 V180 Z", SH, 0.12) + (belly ? ell(120, 246, 32, 44, belly) : "") + inside) + "<!--body-->";
const paws = (c, toe = INK) => both(shape("M80 268 C80 256 112 256 112 270 C114 284 106 287 95 287 C84 287 78 282 80 268 Z", c, "", 3) + line("M91 279 V285 M101 279 V285", toe, 2.4, 0.75));
const eye = (iris) => ell(86, 138, 13, 16.5, INK) + ell(86, 143, 9.5, 10, iris) + ell(81, 131, 5, 6, "#fff") + ell(90, 147, 2.6, 3, "#fff", 0.9);
const eyes = (iris, mood) => (mood === "happy" ? both(line("M72 143 Q86 125 100 143", INK, 5)) : mood === "asleep" ? both(line("M72 138 Q86 152 100 138", INK, 5)) : eye(iris) + `<g transform="translate(68 0)">${eye(iris)}</g>`);
const cheeks = (c = "#EE6F5E") => both(ell(62, 163, 12, 7.5, c, 0.42));
// nose at 120,152
const mouth = (mood) => mood === "happy"
  ? path("M104 163 Q120 170 136 163 Q135 184 120 184 Q105 184 104 163 Z", "#8E2B2B") + flat("M110 178 Q120 170 130 178 Q126 183 120 183 Q114 183 110 178 Z", "#F08A7C")
  : line("M120 157 V163 M104 162 Q111 171 120 163 Q129 171 136 162");
const nose = (c) => path("M111 149 Q120 145 129 149 Q127 158 120 159 Q113 158 111 149 Z", c, INK, 2);
const whiskers = both(line("M52 150 L28 145 M52 160 L29 163", INK, 2.4, 0.6));
// the 友 from the egg, on a red cord
const tag = shape("M78 192 Q120 216 162 192 L165 203 Q120 230 75 203 Z", RED, line("M86 200 Q120 218 154 200", "#F9A98A", 2.2), 2.8) + "<!--neck-->" + oval(120, 222, 17, 17, GOLD, 2.8) + `<text x="120" y="223" font-size="23" fill="${INK}" text-anchor="middle" dominant-baseline="central" font-weight="700" font-family="'LXGW WenKai','Kaiti SC',KaiTi,sans-serif">友</text>`;
const wrap = (b, mood) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 300" overflow="visible">${ell(120, 288, mood === "happy" ? 48 : 60, 7, "#1B2B3A", 0.22)}<g${mood === "happy" ? ' transform="translate(0 -14)"' : ""}><!--back-->${b}<!--head--></g></svg>`;

function dragon(mood) {
  const g = "#62BE97", d = "#2E8068", mane = "#E4673E";
  return wrap(
    shape("M160 270 C200 276 222 246 206 216 C200 204 188 206 188 216 C192 232 180 244 158 242 Z", g, line("M172 262 q10 -4 14 -14 M190 256 q8 -6 8 -16", d, 3, 0.6)) + shape("M196 220 C186 204 192 186 206 176 C206 188 214 190 222 184 C224 200 218 216 206 224 Z", mane, line("M202 212 Q202 198 208 190", "#F9B48A", 3)) +
    both(shape("M50 118 C30 108 18 90 18 70 C28 76 34 76 38 72 C38 88 48 96 62 98 Z", mane, line("M30 84 Q38 100 54 108", "#F9B48A", 3))) +
    both(shape("M84 74 C78 54 66 44 54 40 C62 34 70 34 76 38 C74 26 78 16 86 10 C88 26 96 44 102 66 Z", GOLD, flat("M92 10 C92 40 100 56 106 70 H90 Z", "#A8641E", 0.35))) +
    body(g, "#FBF0C8", line("M92 232 H148 M90 246 H150 M92 260 H148", "#D9B870", 3)) + paws(g) + tag +
    head(g, ell(120, 172, 46, 28, "#8FD8B6") + line("M54 116 q8 7 16 0 M170 116 q8 7 16 0 M150 92 q7 6 14 0", d, 3, 0.55)) +
    shape("M98 72 C92 50 104 38 116 28 C116 42 124 46 132 34 C144 46 148 58 142 72 C132 66 126 80 120 88 C114 80 108 66 98 72 Z", mane, line("M112 66 Q110 52 116 44 M130 64 Q132 56 130 50", "#F9B48A", 3)) +
    eyes("#C2611F", mood) + cheeks() + both(ell(111, 152, 3, 4, INK)) + mouth(mood) + both(line("M66 170 C46 176 34 170 22 180", INK, 7) + line("M66 170 C46 176 34 170 22 180", GOLD, 3.6)), mood);
}
function tiger(mood) {
  const o = "#F2A03C", s = "#7A402A";
  return wrap(
    shape("M160 272 C196 278 212 252 202 224 C196 210 212 206 218 218 C234 252 208 294 160 288 Z", o, line("M182 268 L188 290 M200 252 L218 262 M202 232 L222 228", s, 6)) +
    both(shape("M56 104 C36 88 38 58 60 54 C80 50 96 62 98 78 Z", o, ell(66, 74, 15, 15, "#F9C9B6"))) +
    body(o, W, line("M66 226 H84 M64 244 H82 M156 226 H176 M158 244 H176", s, 6)) + paws(o) + tag +
    head(o, both(ell(98, 176, 32, 25, W) + ell(80, 104, 13, 8, W) + line("M38 136 L58 139 M40 156 L56 155", s, 6)) + line("M120 66 V96 M100 70 Q104 84 112 90 M140 70 Q136 84 128 90", s, 6)) +
    eyes("#8A5A1E", mood) + cheeks() + nose("#C4503A") + mouth(mood) + (mood === "happy" ? both(path("M108 166 L111 173 L115 168 Z", "#fff", INK, 1.6)) : "") + whiskers, mood);
}
function rabbit(mood) {
  const w = W, p = "#F6B9B4";
  return wrap(
    oval(172, 262, 17, 16, w) +
    shape("M74 86 C56 54 58 14 78 6 C98 2 108 40 106 76 Z", w, flat("M82 80 C70 54 70 26 80 20 C92 22 96 52 96 76 Z", p)) +
    shape("M136 76 C138 44 150 14 172 14 C188 18 206 40 208 62 C196 62 186 54 180 46 C180 62 176 76 168 88 Z", w, flat("M150 78 C150 54 158 34 172 30 C172 50 168 68 160 82 Z", p) + flat("M172 14 C188 18 206 40 208 62 C196 62 186 54 180 46 Z", "#EADDD8")) + line("M180 46 C178 38 176 32 172 28", INK, 2.6) +
    body(w, "", ell(120, 262, 30, 20, "#F3E4DC", 0.6)) + paws(w) + tag + head(w, ell(120, 200, 70, 14, "#F3D9D4", 0.5)) +
    eyes("#B5435A", mood) + cheeks("#F08A9A") + path("M112 150 Q120 146 128 150 Q126 157 120 158 Q114 157 112 150 Z", "#EE8FA0", INK, 2) + mouth(mood) + (mood === "happy" ? path("M114 165 H126 V172 H114 Z", "#fff", INK, 1.8) : ""), mood);
}
function dog(mood) {
  const c = "#DF9A52", d = "#A8622E";
  return wrap(
    shape("M160 258 C186 264 206 246 204 222 C202 204 180 202 178 218 C178 226 188 226 190 222 C192 236 178 240 162 236 Z", c, flat("M176 268 C202 258 214 226 196 208 H220 V270 Z", W, 0.9)) +
    both(shape("M50 112 C40 82 44 52 54 38 C74 46 92 58 100 74 Z", c, flat("M58 96 C52 78 54 62 58 54 C70 62 80 70 86 78 Z", "#F6C9A8"))) +
    body(c, W) + paws(W) + tag +
    head(c, both(shape("M34 158 C52 142 72 160 90 160 C104 156 112 142 120 140 V206 H40 Z", W, "", 0, "none") + ell(88, 108, 11, 7.5, W)) + flat("M116 62 H124 L122 118 H118 Z", W, 0.8)) +
    eyes("#7A4A2C", mood) + cheeks() + nose(INK) + mouth(mood) + (mood === "happy" ? shape("M112 176 H128 V190 C128 200 112 200 112 190 Z", "#F08A7C", line("M120 178 V190", "#C4503A", 2), 2.4) : ""), mood);
}
function cat(mood) {
  const o = "#EE9A45", k = "#4A3F4C";
  return wrap(
    shape("M160 274 C200 280 214 250 204 218 C200 200 216 192 222 208 C238 256 210 296 160 288 Z", W, flat("M196 224 C200 196 214 188 230 200 V236 H200 Z", k) + flat("M186 290 C204 282 212 268 212 254 L232 262 L206 298 Z", o)) +
    shape("M48 118 C40 86 44 52 52 40 C72 50 92 62 100 76 Z", o, flat("M56 98 C52 80 54 64 57 56 C70 64 80 72 86 80 Z", "#F9C9B6")) + flip(shape("M48 118 C40 86 44 52 52 40 C72 50 92 62 100 76 Z", k, flat("M56 98 C52 80 54 64 57 56 C70 64 80 72 86 80 Z", "#F9C9B6"))) +
    body(W, "", flat("M60 230 C80 222 92 244 84 262 L60 270 Z", o)) + paws(W) + tag +
    head(W, flat("M30 50 H112 C108 92 94 112 70 112 C54 112 44 126 34 138 Z", o) + flat("M134 50 H210 V146 C200 122 188 112 172 112 C148 110 136 88 134 50 Z", k)) +
    eyes("#3E8E6E", mood) + cheeks() + nose("#EE8F88") + mouth(mood) + whiskers, mood);
}
function bird(mood) {
  const r = "#E8623C", y = "#F6C552";
  const wing = shape("M80 206 C54 204 38 220 32 244 C42 246 48 244 52 240 C52 252 58 258 66 258 C78 250 88 232 90 214 Z", "#D04A2E", line("M76 216 Q58 222 48 236 M80 228 Q70 236 64 248", y, 3.4));
  return wrap(
    [[24, "#D04A2E"], [48, y], [70, "#2E8F8A"]].map(([a, c]) => `<g transform="rotate(${a} 146 258)">${shape("M136 258 C130 226 134 190 148 168 C162 190 162 228 156 258 Z", c, line("M147 252 V194", CREAM, 3) + ell(148, 190, 6, 9, CREAM))}</g>`).join("") +
    both(line("M100 278 L88 287 M100 278 V287 M100 278 L112 287", INK, 8) + line("M100 278 L88 287 M100 278 V287 M100 278 L112 287", "#F0A03C", 4)) +
    body(r, "#FBE3A6", line("M108 240 q6 7 12 0 q6 7 12 0 M102 256 q9 7 18 0 q9 7 18 0", "#E0A23C", 3)) + (mood === "happy" ? both(`<g transform="rotate(62 84 212)">${wing}</g>`) : both(wing)) + tag +
    shape("M120 76 C96 62 88 44 92 26 C102 36 108 38 110 34 C108 20 114 8 124 2 C126 16 132 30 134 34 C140 34 146 28 150 20 C158 42 146 64 120 76 Z", y, line("M120 66 Q112 46 122 22 M112 60 Q102 50 100 42 M130 60 Q142 48 144 40", "#C2611F", 3)) +
    head(r, both(ell(84, 142, 36, 34, "#FBE3A6")) + ell(120, 186, 40, 22, "#FBE3A6")) +
    eyes("#7A3A1E", mood) + cheeks() + (mood === "happy"
      ? path("M102 158 Q120 144 138 158 Q132 184 120 188 Q108 184 102 158 Z", "#8E2B2B") + path("M102 158 Q120 142 138 158 Q120 168 102 158 Z", "#F6B23C") + flat("M111 178 Q120 170 129 178 Q124 185 120 186 Q116 185 111 178 Z", "#F08A7C")
      : path("M103 157 Q120 143 137 157 Q130 172 120 177 Q110 172 103 157 Z", "#F6B23C") + line("M105 159 Q120 166 135 159", INK, 2.6)), mood);
}

// how much bigger each size is than the last one hatched
export const PET_SCALE = [1, 1.25, 1.5];
// worn: slot -> id, what it has on (petwear.js)
export const petOf = ({ id, worn }) => { const pet = PETS.find((p) => p.id === id); return worn ? { ...pet, draw: (mood) => dress(pet.draw(mood), worn) } : pet; };

export const PETS = [
  { id: "dragon", zh: "小 xiǎo|龙 lóng", en: "Little dragon", draw: dragon },
  { id: "tiger", zh: "小 xiǎo|虎 hǔ", en: "Tiger cub", draw: tiger },
  { id: "rabbit", zh: "小 xiǎo|兔 tù", en: "Rabbit", draw: rabbit },
  { id: "dog", zh: "小 xiǎo|狗 gǒu", en: "Puppy", draw: dog },
  { id: "cat", zh: "小 xiǎo|猫 māo", en: "Kitten", draw: cat },
  { id: "bird", zh: "小 xiǎo|鸟 niǎo", en: "Phoenix chick", draw: bird },
];
