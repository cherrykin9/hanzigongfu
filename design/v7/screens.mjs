// node design/v7/screens.mjs — loading screen, writing practice and first-time hint mockups (sample content)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { hero, teacher, jiangshi } from "../../src/art/chars.js";
import { dojoScene, farLayer, nearLayer, groundTile, cloudArt, raysArt } from "../../src/art/scenes.js";
import { path, INK } from "../../src/art/kit.js";
const { chromium } = createRequire(import.meta.url)("playwright");
const F = new URL("../../node_modules/", import.meta.url).href, HERE = new URL(".", import.meta.url);
const css = readFileSync(new URL("../../src/game/game.css", HERE), "utf8");
// stroke outlines and centre lines for 年, from hanzi-writer-data
const NIAN = {"strokes": ["M 383 704 Q 387 722 447 795 Q 457 808 443 824 Q 401 861 373 859 Q 360 856 362 841 Q 371 739 255 617 Q 239 610 206 569 Q 196 553 213 557 Q 232 560 258 578 Q 328 629 374 691 L 383 704 Z", "M 540 678 Q 732 714 742 721 Q 752 730 747 739 Q 740 752 708 761 Q 681 767 571 735 Q 480 714 395 707 Q 386 706 383 704 C 359 698 359 698 374 691 Q 425 666 459 665 Q 469 666 483 668 L 540 678 Z", "M 569 502 Q 576 505 723 521 Q 735 520 744 532 Q 745 545 722 556 Q 683 580 599 554 Q 584 553 570 547 L 513 535 Q 455 525 402 520 Q 371 519 338 513 C 308 508 334 461 363 467 Q 430 480 513 494 L 569 502 Z", "M 338 513 Q 320 523 301 529 Q 288 533 278 527 Q 271 521 278 506 Q 294 481 303 453 Q 310 426 326 323 C 331 293 371 296 368 326 Q 362 386 363 467 C 363 497 363 500 338 513 Z", "M 566 300 Q 683 327 910 303 Q 935 299 941 308 Q 950 321 937 335 Q 864 401 799 379 Q 699 361 566 347 L 511 341 Q 426 337 368 326 L 326 323 Q 295 322 272 317 Q 197 307 86 306 Q 71 306 70 294 Q 69 281 88 266 Q 133 233 171 245 Q 190 252 265 263 Q 421 296 510 297 L 566 300 Z", "M 508 -43 Q 514 -71 521 -81 Q 527 -88 535 -86 Q 550 -77 559 -12 Q 569 78 567 166 Q 566 205 566 300 L 566 347 Q 566 414 569 502 L 570 547 Q 571 580 583 630 Q 587 649 571 659 Q 553 672 540 678 C 514 693 469 694 483 668 Q 483 664 499 640 Q 512 613 513 535 L 513 494 Q 512 425 511 341 L 510 297 Q 498 66 508 -43 Z"], "medians": [[[375, 845], [402, 804], [358, 712], [298, 635], [267, 604], [216, 567]], [[385, 693], [473, 691], [689, 735], [735, 733]], [[345, 510], [379, 494], [665, 542], [733, 534]], [[287, 518], [318, 492], [328, 470], [342, 358], [346, 345], [361, 332]], [[83, 293], [109, 281], [158, 275], [451, 316], [815, 347], [872, 341], [929, 318]], [[490, 668], [536, 641], [544, 630], [531, -76]]], "radStrokes": [1, 4, 5]};
const zh = (t, c = "") => `<span class="zh ${c}">${t.split("|").map((p) => { const [a, r] = p.split(" "); return r ? `<ruby>${a}<rt>${r}</rt></ruby>` : a; }).join("")}</span>`;
const at = (x, y, w, s, c = "", more = "") => `<div class="${c}" style="left:${x}px;top:${y}px;${w ? `width:${w}px;` : ""}${more}">${s}</div>`;
const btn = (z, e, c = "") => `<button class="btn ${c}">${zh(z)}<b>${e}</b></button>`;
const back = `<button class="round"><svg width="26" height="26">${path("M16 4L7 13L16 22", "none", INK, 4.5)}</svg></button>`;
const stage = (scene, body) => `<div class="hz stage-wrap"><div class="stage">${scene}${body}</div></div>`;
const look = { belt: "#FFD23F", outfit: "blue", weapon: "none", cape: "red" };

// --- loading
const load = stage(at(-420, 0, 2300, farLayer(), "art"), `
  ${at(290, 430, 600, cloudArt(), "art")}${at(40, 640, 260, cloudArt(), "art", "opacity:.8")}${at(900, 130, 240, cloudArt(), "art", "opacity:.8")}
  ${at(435, 170, 310, hero({ ...look, pose: "jump" }), "art")}
  ${at(0, 40, 1180, `${zh("汉 hàn|字 zì|功 gōng|夫 fu", "title")}`, "", "text-align:center")}
  ${at(390, 672, 400, `${zh("开 kāi|门 mén|！")}<b>Opening the gates…</b><span class="bar wide"><i style="width:62%"></i></span>`, "pill opening")}`);

// --- writing. mode: watch the strokes, trace over them, then from memory
const N = NIAN.strokes.length;
const grid = (mode, done) => `<svg class="paper" viewBox="0 0 1024 1024">
  <g stroke="#e08a78" stroke-width="5" stroke-dasharray="20 18" fill="none"><path d="M0 0L1024 1024M1024 0L0 1024M512 0V1024M0 512H1024"/></g>
  <g transform="translate(0 900) scale(1 -1)">
    ${NIAN.strokes.map((d, i) => i < done ? `<path d="${d}" fill="${INK}"/>` : mode === "own" ? "" : `<path d="${d}" fill="${mode === "trace" && i === done ? "#F6C9A8" : "#E9E2D2"}"/>`).join("")}
    ${mode === "own" ? "" : `<polyline points="${NIAN.medians[done].map((p) => p.join()).join(" ")}" fill="none" stroke="#D8432F" stroke-width="16" stroke-linecap="round" stroke-dasharray="4 34"/><circle cx="${NIAN.medians[done][0][0]}" cy="${NIAN.medians[done][0][1]}" r="34" fill="#D8432F"/>`}
  </g></svg>`;
const steps = (n) => `<div class="steps">${[["看 kàn", "Watch"], ["描 miáo", "Trace"], ["写 xiě", "On your own"]].map(([z, e], i) => `<span class="${i < n ? "done" : i === n ? "now" : ""}">${zh(z)}<b>${e}${i < n ? " ✓" : ""}</b></span>`).join("")}</div>`;
const write = (mode, n, done, say, extra = "") => stage(at(0, 0, 0, dojoScene({ lanterns: false }), "scene art", "width:100%"), `
  ${at(20, 60, 0, back)}${at(24, 380, 235, teacher(), "art")}${at(30, 240, 0, `${zh(say[0])}<b>${say[1]}</b>`, "talk")}
  ${at(300, 66, 560, `${steps(n)}<div class="sheet">${grid(mode, done)}</div><p class="count">Stroke ${Math.min(done + 1, N)} of ${N}</p>`, "scroll writing")}
  ${at(905, 120, 240, `<em>nián</em><b>year</b><hr><span class="zh ex">新年快到了。</span><small>The new year is coming soon.</small>`, "card")}
  ${at(925, 560, 200, `${btn("再 zài|看 kàn", "Show me again", "jade")}`)}${extra}`);
const trace = write("trace", 1, 3, ["慢 màn|慢 màn|写 xiě", "Follow the red line."]);
const own = write("own", 2, 4, ["你 nǐ|会 huì|的 de|！", "Now you try!"]);

// --- first adventure: one hint at a time, gone once he has done it
const finger = `<svg width="92" height="104" viewBox="0 0 92 104">${path("M34 58V20Q34 10 43 10Q52 10 52 20V46Q66 44 78 52Q84 56 82 68L78 88Q76 98 64 98H46Q38 98 32 90L14 68Q10 60 18 58Q24 57 34 68Z", "#FFF6DC", INK, 5)}</svg>`;
const ring = `<svg width="150" height="60" viewBox="0 0 150 60"><ellipse cx="75" cy="30" rx="70" ry="25" fill="#FFD23F" opacity=".35"/><ellipse cx="75" cy="30" rx="70" ry="25" fill="none" stroke="#FFF6DC" stroke-width="7"/><ellipse cx="75" cy="30" rx="42" ry="14" fill="none" stroke="#FFF6DC" stroke-width="6"/></svg>`;
const hint = stage(at(-420, 0, 2300, farLayer(), "art") + at(-300, 0, 2800, nearLayer("bamboo"), "art") + at(-200, 650, 1600, groundTile(), "art"), `
  ${at(20, 20, 0, back)}${at(120, 440, 190, hero(look), "art mirrored")}${at(930, 440, 190, jiangshi(), "art")}
  ${at(525, 625, 0, ring)}${at(590, 645, 0, finger)}
  ${at(405, 455, 390, `${zh("点 diǎn|这 zhè|里 lǐ|！")}<b>Tap here to walk</b>`, "pill tip")}`);

const page = (body) => `<!doctype html><link rel=stylesheet href="${F}@fontsource/andika/400.css"><link rel=stylesheet href="${F}@fontsource/andika/700.css"><link rel=stylesheet href="${F}lxgw-wenkai-webfont/style.css"><style>*{box-sizing:border-box}body{margin:0}${css}
.stage{left:0;top:0}.pill,.scroll,.card{box-sizing:border-box}
.title{font-size:92px;color:#FFF6DC;-webkit-text-stroke:12px ${INK};paint-order:stroke fill}.title rt{-webkit-text-stroke:7px ${INK};paint-order:stroke fill}
.opening{display:block;text-align:center;padding:10px 26px 18px}.opening>b{font-size:20px}.bar.wide{width:100%;height:18px;margin-top:10px}.bar.wide i{background:#3f9b72}
.writing{padding:30px 30px 26px}.steps{display:flex;justify-content:center;gap:10px}.steps span:not(.zh){padding:2px 18px 6px;border-radius:14px;color:#7a666a}.steps .now{background:#ffd23f;color:${INK}!important}.steps .done{background:#bfe5c4;color:${INK}!important}.steps .zh{font-size:26px}
.sheet{width:480px;height:480px;margin:14px auto 0;border:5px solid var(--red);background:#fff}.paper{display:block;width:100%;height:100%}.count{margin:8px 0 0;font-size:18px}
.card{background:#fff9e8;border:4px solid ${INK};border-radius:24px;padding:18px;text-align:center;box-shadow:0 6px 0 #43262b55}.card em{font-style:normal;font-size:52px;color:#B8322E;line-height:1.1}.card b{font-size:24px}.card hr{height:0;overflow:hidden;border:0;border-top:3px dashed #d9b97a}.card .ex{font-size:30px;white-space:normal}.card small{display:block;font-size:15px}
.tip{display:block;text-align:center;padding:8px 20px 14px}.tip b{font-size:24px}.tip .zh{font-size:40px}
</style><body>${body}`;
const b = await chromium.launch();
await Promise.all(Object.entries({ loading: load, "write-trace": trace, "write-own": own, hint }).map(async ([n, body]) => {
  const p = await b.newPage({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 });
  await p.goto(F + "@fontsource/andika/package.json"); await p.setContent(page(body)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: new URL(n + ".png", HERE).pathname });
}));
await b.close();
