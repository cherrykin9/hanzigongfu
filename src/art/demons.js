// The demons that fell out of 西游记 (Journey to the West). They take turns in the Dark City. beaten: 0 to 1, how far he has worn them down.
import { INK, GOLD, CREAM, RED, path, line, flat, ell, oval, shape, flip, ribbon } from "./kit.js";

const SH = "#2B1238", W = 360;
const both = (s) => s + flip(s, W);
const wrap = (b, sh = 110) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 380" overflow="visible">${ell(180, 362, sh, 10, "#1B2B3A", 0.28)}${b}</svg>`;
const eyes = (x, y, iris, r = 13) => both(oval(x, y, r, r * 1.15, "#FFFDF4", 3) + ell(x + 2, y + 2, r * 0.7, r * 0.85, iris) + ell(x + 2, y + 3, r * 0.38, r * 0.5, INK) + ell(x - 2, y - 4, r * 0.28, r * 0.3, "#fff"));
// a: how angry, the drop towards the nose
const brows = (x, y, c, w = 20, a = 7) => both(path(`M${x - w} ${y - a} Q${x} ${y - a - 6} ${x + w} ${y + a} L${x + w - 3} ${y + a + 8} Q${x - 2} ${y + 1} ${x - w} ${y - a + 10} Z`, c, INK, 2.4));
const cheeks = (x, y, c = "#EE6F5E") => both(ell(x, y, 14, 8, c, 0.42));
const HEAD = "M96 128 C94 80 130 54 180 54 C230 54 266 80 264 128 C264 176 230 204 180 204 C130 204 96 176 96 128 Z";
const face = (c, inside = "") => shape(HEAD, c, flat("M236 40 C258 110 246 180 192 210 H280 V40 Z", SH, 0.13) + ell(134, 82, 24, 10, "#fff", 0.3) + inside);
const ROBE = "M130 192 C108 236 94 288 88 334 Q180 356 272 334 C266 288 252 236 230 192 Z";
const robe = (c, inside = "") => shape(ROBE, c, flat("M222 180 C246 240 252 300 250 350 H290 V180 Z", SH, 0.2) + inside);
const shoes = (c) => both(shape("M118 330 C112 346 100 352 96 362 H164 V330 Z", c, flat("M90 354 H170 V366 H90 Z", INK, 0.35)));
// an arm hanging out to the side, cuff and hand
const arm = (c, cuff, skin) => shape("M136 198 C110 206 84 236 70 270 C82 284 104 290 118 286 C128 262 142 244 150 230 Z", c, flat("M66 262 L118 280 V296 H60 Z", cuff)) + oval(84, 284, 16, 15, skin);

// loses his armour
export function bullKing({ beaten: broken = 0 } = {}) {
  const fur = "#7A4B3A", dark = "#4E2C2A", pale = "#D9A58A", iron = "#D9A441", rim = "#8A5E1C", plume = [[-1, 1, "#B8322E"], [-0.4, 0.5, "#E4672E"]];
  const plate = shape("M108 208 C130 196 230 196 252 208 L262 292 Q180 318 98 292 Z", iron, Array.from({ length: 5 }, (_, r) => Array.from({ length: 10 }, (_, i) => path(`M${92 + i * 20 + (r % 2) * 10} ${222 + r * 17} q10 18 20 0`, "none", rim, 2.6)).join("")).join("") + flat("M224 190 C240 230 246 270 240 310 H270 V190 Z", SH, 0.2)) + oval(180, 240, 24, 24, "#FFE9A8") + path("M168 236 Q180 226 192 236 M170 248 Q180 254 190 248", "none", rim, 3);
  const pad = shape("M70 236 C64 204 90 190 124 194 C132 210 126 232 116 242 Q92 248 70 236 Z", iron, line("M78 226 Q98 232 120 226 M82 212 Q100 216 122 210", rim, 3)) + path("M84 200 L72 178 L98 192 Z", CREAM);
  const crack = (d) => line(d, INK, 5);
  return wrap(
    both(ribbon([[142, 208], [84, 236], [52, 300], [28, 352]], 74, [[-1, 1, "#8E2430"], [-0.5, 0.2, "#B8322E"]], { stroke: INK, w: 3, taper: 0.35, wave: 0 })) +
    // his iron staff
    `<g transform="rotate(7 318 220)">${path("M311 40 H325 V356 H311 Z", "#4A4F63")}${path("M306 34 H330 V72 H306 Z M306 318 H330 V360 H306 Z", GOLD)}${line("M306 46 H330 M306 60 H330 M306 332 H330 M306 346 H330", rim, 2.6)}</g>` +
    both(shape("M112 290 L104 350 H168 L172 296 Z", "#5A3A6E", "") + shape("M100 336 C86 342 82 356 90 364 H166 C172 352 168 340 158 336 Z", dark, "")) +
    robe("#8E2430", line("M96 316 Q180 338 264 316", GOLD, 6)) + (broken < 1 ? plate : shape("M124 200 C120 240 122 270 128 298 H232 C238 270 240 240 236 200 Z", fur, line("M150 240 Q180 256 210 240", dark, 3.4))) +
    path("M96 290 Q180 314 264 290 V308 Q180 332 96 308 Z", RED) + oval(180, 310, 17, 15, GOLD) +
    arm(fur, dark, fur) + flip(arm(fur, dark, fur), W).replace(/^/, "") + (broken < 0.7 ? pad : "") + (broken < 0.35 ? flip(pad, W) : "") +
    (broken > 0 && broken < 1 ? crack("M128 214 L142 232 L132 250 L148 272") + crack("M236 226 L222 244 L234 262") : "") +
    // horns
    both(shape("M126 82 C92 84 62 66 54 30 C50 6 62 -12 76 -22 C74 2 86 22 106 32 C124 40 142 50 148 64 Z", "#F3E3C0", flat("M40 -30 H92 L76 14 L48 18 Z", GOLD) + line("M84 38 L70 58 M104 46 L94 72 M122 54 L114 78", "#B98A3C", 3.4))) +
    both(shape("M108 112 C84 96 62 98 52 112 C64 130 86 138 106 132 Z", fur, flat("M98 114 C84 106 72 106 64 113 C74 124 88 128 102 126 Z", pale))) +
    face(fur, flat("M150 40 H210 L196 110 H164 Z", dark, 0.5)) + path("M138 60 C150 34 164 44 170 22 C178 40 184 30 192 18 C196 42 214 36 222 60 Q180 74 138 60 Z", "#E4672E") +
    eyes(140, 122, "#D8432F", 13) + brows(136, 100, dark, 26, 9) +
    shape("M106 176 C104 148 140 144 180 146 C220 144 256 148 254 176 C254 208 220 222 180 222 C140 222 106 208 106 176 Z", pale, ell(142, 160, 22, 7, "#fff", 0.35)) + both(ell(154, 170, 9, 7, dark)) + `<circle cx="180" cy="190" r="17" fill="none" stroke="${INK}" stroke-width="10"/><circle cx="180" cy="190" r="17" fill="none" stroke="${GOLD}" stroke-width="5"/>` + line("M132 198 Q150 214 168 208 M228 198 Q210 214 192 208", INK, 3.4) + both(path("M136 201 L140 186 L149 206 Z", "#fff", INK, 2.6))
  );
}

const flame = (x, y, s = 1, a = 0) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${path("M0 0 C-30 -4 -34 -34 -18 -54 C-16 -44 -10 -40 -6 -42 C-12 -62 -2 -82 14 -94 C12 -74 30 -62 32 -36 C34 -14 20 0 0 0 Z", "#F0702E", INK, 3)}${flat("M2 -4 C-14 -6 -16 -24 -8 -36 C-4 -30 2 -32 4 -38 C4 -50 8 -58 12 -62 C12 -46 22 -40 20 -24 C18 -10 12 -4 2 -4 Z", "#FFD34A")}</g>`;
// his fires go out
export function redBoy({ beaten = 0 } = {}) {
  const lit = (n) => beaten * 5 < n;
  const skin = "#FAD3AC", red = "#D8432F", deep = "#8E2430", hair = "#2B2036";
  const wheel = (x) => flame(x - 34, 352, 0.42, -40) + flame(x + 34, 352, 0.42, 40) + oval(x, 350, 25, 25, "#F0702E") + oval(x, 350, 15, 15, "#FFD34A") + line(`M${x - 14} 350 H${x + 14} M${x} 336 V364`, INK, 3);
  return wrap(
    (lit(2) ? flame(40, 350, 0.9, -26) : "") + (lit(1) ? flip(flame(40, 350, 0.9, -26), W) : "") + (lit(4) ? flame(76, 330, 1.35, -14) : "") + (lit(3) ? flip(flame(76, 330, 1.35, -14), W) : "") + (lit(5) ? flame(180, 86, 1.5) : "") +
    // spear with a flame for a tip
    `<g transform="rotate(12 300 220)">${path("M295 70 H305 V360 H295 Z", "#9A4B34")}${path("M300 14 C284 36 288 52 294 72 H306 C312 52 316 36 300 14 Z", "#DCE6EC")}${path("M282 74 Q300 84 318 74 L322 104 L311 94 L300 110 L289 94 L278 104 Z", red)}</g>` +
    both(shape("M126 286 C118 310 120 326 130 336 H168 L174 290 Z", "#FFD34A", flat("M116 324 H176 V340 H116 Z", red))) + wheel(146) + wheel(214) +
    shape("M126 200 C116 240 114 274 118 300 Q180 318 242 300 C246 274 244 240 234 200 Z", red, flat("M216 190 C230 240 230 280 226 316 H250 V190 Z", SH, 0.2) + path("M156 200 H204 L196 232 L180 246 L164 232 Z", CREAM, GOLD, 4)) + path("M116 280 Q180 298 244 280 V296 Q180 314 116 296 Z", GOLD) +
    arm(red, GOLD, skin) + flip(arm(red, GOLD, skin), W) + oval(84, 284, 16, 15, skin) +
    `<path d="M138 200 Q180 232 222 200" fill="none" stroke="${INK}" stroke-width="13"/><path d="M138 200 Q180 232 222 200" fill="none" stroke="${GOLD}" stroke-width="7"/>` +
    // two buns, tied with red
    both(shape("M74 66 C68 34 92 14 116 22 C138 28 142 56 128 72 C112 88 84 86 74 66 Z", hair, line("M88 58 C86 42 98 32 110 36", "#7C6A9C", 5)) + path("M104 84 L92 72 L108 66 L126 58 L130 74 Z", red)) +
    both(oval(98, 136, 13, 15, skin)) + face(skin) + shape("M94 128 C88 74 128 46 180 46 C232 46 272 74 266 128 C258 112 246 102 232 100 C222 108 210 108 204 98 L180 84 L156 98 C150 108 138 108 128 100 C114 102 102 112 94 128 Z", hair, line("M122 82 C134 66 150 60 168 60", "#7C6A9C", 6)) +
    flame(180, 124, 0.26) + eyes(142, 140, "#C8402F", 14) + brows(140, 118, hair, 21, 7) + cheeks(120, 164) +
    path("M150 166 Q180 180 210 166 Q206 192 180 192 Q154 192 150 166 Z", "#8E2B2B") + path("M196 171 L201 183 L207 168 Z", "#fff", INK, 2.4)
  );
}

export const webArt = (r = 100, o = 1) => { const n = 12, at = (i, k) => { const a = (Math.PI * 2 * i) / n; return `${(r * k * Math.cos(a)).toFixed(1)} ${(r * k * Math.sin(a)).toFixed(1)}`; };
  const threads = Array.from({ length: n }, (_, i) => `M0 0 L${at(i, 1)}`).join(" ") + [0.3, 0.52, 0.74, 0.95].map((k) => ` M${at(0, k)}` + Array.from({ length: n }, (_, i) => ` Q${at(i + 0.5, k * 0.84)} ${at(i + 1, k)}`).join("")).join("");
  return `<g opacity="${o}">${line(threads, "#8D7BB8", 5)}${line(threads, "#fff", 2.6)}</g>`; };
// her web fades
export function spiderDemon({ beaten = 0 } = {}) {
  const robeC = "#6B4BA0", deep = "#3B2459", skin = "#E6D3F2", hair = "#2E1D44", pink = "#E86A9A";
  const leg = (d) => line(d, INK, 15) + line(d, deep, 9) + line(d, "#9A78BD", 2.6, 0.8);
  return wrap(
    `<g transform="translate(180 150)">${webArt(196, 1 - beaten)}</g>` +
    both(leg("M130 236 C96 200 60 190 34 150 C24 170 14 190 10 214") + leg("M126 262 C84 240 40 246 18 262 C12 284 12 306 18 328") + leg("M130 290 C96 288 66 300 52 320 C48 334 46 346 48 358")) +
    // round spider behind her skirt
    shape("M92 288 C92 240 132 220 180 220 C228 220 268 240 268 288 C268 334 228 358 180 358 C132 358 92 334 92 288 Z", deep, both(ell(128, 306, 13, 17, pink, 0.9)) + path("M166 326 L194 326 L180 340 L194 354 H166 L180 340 Z", pink, "none", 0) + flat("M226 220 C250 260 246 320 210 360 H280 V220 Z", SH, 0.3)) +
    shape("M134 194 C120 226 110 262 106 292 Q144 306 180 296 Q216 306 254 292 C250 262 240 226 226 194 Z", robeC, line("M112 280 Q146 294 180 284 Q214 294 248 280", GOLD, 5) + flat("M216 190 C234 230 238 270 234 306 H262 V190 Z", SH, 0.2)) + path("M126 246 Q180 264 234 246 L237 262 Q180 280 123 262 Z", pink) +
    both(shape("M138 200 C112 206 90 226 82 250 C92 262 108 266 122 260 C130 246 142 236 150 230 Z", robeC, flat("M76 240 L124 254 V270 H76 Z", pink)) + oval(94, 258, 13, 12, skin)) + path("M150 196 L180 226 L210 196", "none", CREAM, 9) + line("M150 196 L180 226 L210 196", INK, 2) +
    // hair, buns and a spider pin
    both(shape("M104 110 C84 140 78 190 92 224 C104 230 116 222 118 210 C112 180 116 150 126 130 Z", hair, "")) + both(shape("M100 60 C84 30 108 4 134 14 C156 24 154 52 140 66 C126 76 108 74 100 60 Z", hair, line("M112 50 C110 34 122 24 134 28", "#8D66B8", 5))) +
    face(skin) + shape("M94 134 C86 74 128 44 180 44 C232 44 274 74 266 134 C254 104 224 88 180 78 C136 88 106 104 94 134 Z", hair, line("M116 90 C128 70 146 60 166 58", "#8D66B8", 6)) +
    both(line("M168 48 C156 36 150 40 144 50 M168 54 C154 50 148 56 146 66", INK, 4)) + oval(180, 52, 14, 14, pink) + both(ell(175, 50, 2.6, 3.2, INK)) +
    // four little extra eyes
    eyes(142, 140, "#B03A78", 14) + both(line("M126 130 Q142 116 160 132", INK, 5) + line("M127 131 L114 122 M132 126 L121 114", INK, 3.4)) + both(oval(150, 104, 6, 7, "#B03A78", 2.6) + ell(148, 102, 2, 2, "#fff") + oval(128, 110, 4.6, 5.4, "#B03A78", 2.6)) + cheeks(120, 166, pink) +
    path("M158 172 Q180 186 202 172 Q196 188 180 188 Q164 188 158 172 Z", "#8E2B4B", INK, 2.8) + both(path("M164 176 L168 186 L173 179 Z", "#fff", INK, 2))
  );
}

export const gourd = (s = 1) => `<g transform="scale(${s})">${path("M-6 -70 H6 L8 -88 Q0 -98 -8 -88 Z", "#8A5E1C")}${shape("M0 -72 C28 -72 36 -40 20 -20 C52 -8 58 52 30 70 Q0 82 -30 70 C-58 52 -52 -8 -20 -20 C-36 -40 -28 -72 0 -72 Z", RED, flat("M14 -80 C44 -20 40 50 8 82 H70 V-80 Z", SH, 0.2) + ell(-20, 20, 9, 22, "#fff", 0.35) + ell(-11, -46, 6, 10, "#fff", 0.4))}${path("M-22 -26 Q0 -14 22 -26 L22 -14 Q0 -2 -22 -14 Z", GOLD, INK, 3)}</g>`;
// his gourd runs out of wind
export function goldHorn({ beaten = 0 } = {}) {
  const skin = "#F0C04A", deep = "#B9791F", green = "#2F7F5F", pale = "#FFE9A8";
  const swirl = (r) => `<path d="M${-r} 0 A${r} ${r * 0.34} 0 0 1 ${r} 0 A${r * 0.8} ${r * 0.28} 0 0 1 ${-r * 0.6} 4" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
  return wrap(
    shoes("#3B2A3E") + robe(green, line("M92 318 Q180 340 268 318", GOLD, 7) + path("M150 200 H210 L218 340 H142 Z", "#24604A", "none", 0) + line("M150 200 L142 344 M210 200 L218 344", GOLD, 4)) + path("M100 268 Q180 292 260 268 L264 288 Q180 312 96 288 Z", "#5A3A6E") + oval(180, 288, 18, 16, GOLD) + line("M170 288 H190 M180 280 V296", deep, 3) +
    arm(green, GOLD, skin) + both(shape("M112 196 C92 190 74 200 70 222 C88 236 112 232 128 218 Z", GOLD, line("M80 220 Q98 224 118 210", deep, 3))) +
    // the great horn, which gave him his name
    shape("M154 66 C150 30 160 -8 188 -40 C196 -4 210 34 206 66 Z", GOLD, flat("M190 -40 C196 0 200 40 190 70 H220 V-40 Z", deep, 0.5) + line("M156 44 Q180 54 206 42 M160 20 Q180 28 202 18 M168 -4 Q182 2 196 -6", deep, 4)) +
    both(shape("M108 116 C86 90 64 90 50 98 C58 122 80 142 106 142 Z", skin, flat("M98 118 C84 104 72 102 62 105 C70 120 86 130 102 132 Z", "#E8847A", 0.7))) +
    face(skin) + shape("M94 116 C100 66 134 46 180 46 C226 46 260 66 266 116 C240 96 212 84 180 84 C148 84 120 96 94 116 Z", "#5A3A6E", line("M112 92 C132 72 154 66 180 66 C206 66 228 72 248 92", GOLD, 5)) +
    eyes(140, 130, "#3E7A5A", 14) + brows(138, 106, "#7A3B1E", 26, 8) + cheeks(116, 158, "#D8432F") + path("M166 146 Q180 136 194 146 Q198 160 180 162 Q162 160 166 146 Z", deep, INK, 2.8) +
    path("M136 170 Q180 180 224 170 Q220 198 180 198 Q140 198 136 170 Z", "#8E2B2B") + both(path("M146 172 L150 158 L160 174 Z", "#fff", INK, 2.6)) + both(line("M154 166 C134 160 120 168 108 182 C100 192 92 192 86 188", INK, 10) + line("M154 166 C134 160 120 168 108 182 C100 192 92 192 86 188", "#7A3B1E", 5)) +
    // the gourd, open and calling
    `<g transform="translate(300 266)">${gourd(0.98)}${[[0, -108, 20], [-2, -132, 32], [4, -160, 44]].slice(0, Math.ceil(3 - beaten * 3)).map(([x, y, r]) => `<g transform="translate(${x} ${y})">${swirl(r)}</g>`).join("")}</g>` + flip(shape("M136 198 C110 206 84 226 70 250 C76 268 94 276 110 272 C124 256 142 244 150 230 Z", green, flat("M60 240 L112 264 V284 H60 Z", GOLD)) + oval(78, 262, 16, 15, skin), W)
  );
}

// hides behind a kind girl, then an old lady, then nobody
export function whiteBone({ beaten = 0 } = {}) {
  const mask = [0, 1, null][Math.min(2, Math.floor(beaten * 3))];
  const bone = "#F7F1E2", shade = "#CFC3B0", robeC = "#E9EEF6", blue = "#6E86B8", hair = "#33293F";
  const wisp = (pts, w) => ribbon(pts, w, [[-1, 1, "#C9D6EE"], [-0.5, 0.4, "#EDF3FB"]], { stroke: INK, w: 2.8, taper: 0.45, wave: 0.2 });
  const finger = (x, y, a) => `<g transform="translate(${x} ${y}) rotate(${a})">${path("M-4 0 L-3 -20 H3 L4 0 Z", bone, INK, 2.4)}${oval(0, -22, 5, 5, bone, 2.4)}</g>`;
  const kind = (skin, h, bun) => `${bun}${shape("M-40 -4 C-42 -38 -22 -52 0 -52 C22 -52 42 -38 40 -4 C38 28 18 44 0 44 C-18 44 -38 28 -40 -4 Z", skin, "")}${shape("M-42 -2 C-46 -40 -24 -58 0 -58 C24 -58 46 -40 42 -2 C34 -22 18 -32 0 -34 C-18 -32 -34 -22 -42 -2 Z", h, "")}${line("M-24 2 Q-16 -8 -8 2 M8 2 Q16 -8 24 2", INK, 4)}${ell(-26, 14, 8, 5, "#EE6F5E", 0.5)}${ell(26, 14, 8, 5, "#EE6F5E", 0.5)}${line("M-10 20 Q0 30 10 20", INK, 3.6)}`;
  return wrap(
    both(wisp([[120, 300], [76, 330], [40, 312], [14, 340]], 34)) + shape("M92 100 C64 160 62 250 82 318 C112 330 130 316 134 296 H226 C230 316 248 330 278 318 C298 250 296 160 268 100 Z", hair, line("M94 150 C84 200 86 250 94 296 M266 150 C276 200 274 250 266 296", "#6E5C86", 5, 0.7)) +
    shape("M130 192 C112 232 100 276 92 316 C84 336 70 348 60 356 C92 366 116 350 130 356 C150 368 166 350 180 358 C196 366 214 350 230 356 C246 350 268 366 300 356 C290 348 276 336 268 316 C260 276 248 232 230 192 Z", robeC, flat("M224 180 C246 240 254 300 250 370 H310 V180 Z", blue, 0.3) + line("M140 260 C132 290 124 320 116 346 M180 270 V350 M220 260 C228 290 236 320 244 346", "#A9B9D8", 4)) +
    path("M118 244 Q180 266 242 244 L247 264 Q180 288 113 264 Z", blue) + line("M180 266 V318", blue, 9) + path("M144 192 L180 236 L216 192", "none", INK, 13) + path("M144 192 L180 236 L216 192", "none", blue, 8) +
    // ribs peeping out of the collar
    line("M168 206 Q180 212 192 206", shade, 5) +
    shape("M136 198 C108 206 82 238 66 268 C76 288 102 294 118 288 C130 264 142 246 150 230 Z", robeC, flat("M58 256 L120 282 V300 H58 Z", blue)) + [[-50, 74, 292], [-80, 70, 284], [-110, 72, 278]].map(([a, x, y]) => finger(x, y, a)).join("") +
    // skull
    shape("M96 122 C94 72 130 46 180 46 C230 46 266 72 264 122 C264 152 250 168 236 174 L230 200 Q180 214 130 200 L124 174 C110 168 96 152 96 122 Z", bone, flat("M234 36 C256 100 246 170 196 214 H280 V36 Z", "#8E7FA8", 0.25) + ell(134, 78, 24, 10, "#fff", 0.9)) +
    shape("M92 120 C84 66 128 36 180 36 C232 36 276 66 268 120 C256 92 226 76 186 70 C150 78 112 90 92 120 Z", hair, line("M118 78 C130 60 148 50 168 50", "#6E5C86", 6)) + both(path("M122 62 C104 50 98 32 104 16 C122 20 136 36 140 52 Z", blue) + oval(126, 56, 9, 9, GOLD, 2.8)) + path("M180 48 C168 34 170 18 180 4 C190 18 192 34 180 48 Z", "#7CF0C4", INK, 3) + oval(180, 48, 10, 8, GOLD, 2.8) +
    both(shape("M118 130 C116 110 134 102 150 108 C166 114 166 136 154 146 C138 154 120 148 118 130 Z", "#3B2459", "") + ell(141, 129, 11, 12, "#8FD8FF", 0.4) + ell(141, 129, 6.5, 8, "#D9F4FF")) + path("M180 144 L171 160 Q180 164 189 160 Z", "#3B2459", INK, 2) +
    line("M136 180 Q180 192 224 180", INK, 3.6) + line("M150 176 V194 M165 179 V198 M180 180 V199 M195 179 V198 M210 176 V194", INK, 3) + both(ell(122, 160, 10, 6, "#E58BA8", 0.55)) +
    // the kind face she wears, on a stick
    flip(shape("M136 198 C112 202 84 212 66 228 C66 246 80 258 98 258 C114 246 138 242 150 230 Z", robeC, flat("M50 220 L100 244 V268 H50 Z", blue)), W) + (mask === null ? "" : `<g transform="translate(312 150) rotate(10)">${path("M-4 40 H4 V104 H-4 Z", "#B9794A")}${mask ? kind("#F3C9A2", "#D9D6DF", oval(0, -58, 15, 13, "#D9D6DF")) : kind("#FAD3AC", "#2B2036", oval(-34, -44, 15, 14, "#2B2036") + oval(34, -44, 15, 14, "#2B2036"))}</g>`) + [[-20, 294, 246], [12, 304, 246], [40, 312, 250]].map(([a, x, y]) => finger(x, y, a)).join("")
  );
}

// one of them inside another drawing, x y the top left
export const demonAt = (svg, x, y, w) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.055}" `);

// 西游记 lying open; left and right are svg centred on each page, 0 0
export const book = (left = "", right = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 820 520" overflow="visible">${ell(410, 505, 380, 16, "#1B2B3A", 0.3)}${path("M14 40 H806 V500 H14 Z", "#8E2430", INK, 5)}${path("M30 28 H790 V484 H30 Z", "#E9D6A8", INK, 4)}${path("M34 24 C150 2 300 2 410 34 V484 C300 452 150 452 34 474 Z", "#FFF6DC", INK, 4)}${path("M786 24 C670 2 520 2 410 34 V484 C520 452 670 452 786 474 Z", "#FFF6DC", INK, 4)}${flat("M410 34 C380 24 360 20 340 18 V460 C364 464 388 474 410 484 Z M410 34 C440 24 460 20 480 18 V460 C456 464 432 474 410 484 Z", "#C98A24", 0.16)}${line("M56 46 C150 28 290 28 388 54 V452 C290 428 150 428 56 446 Z M764 46 C670 28 530 28 432 54 V452 C530 428 670 428 764 446 Z", "#D9B25E", 3)}<g transform="translate(222 236)">${left}</g><g transform="translate(598 236)">${right}</g></svg>`;

export const DEMON_ART = { bull: bullKing, boy: redBoy, spider: spiderDemon, gold: goldHorn, bone: whiteBone };
