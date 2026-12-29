import { gates, brush, badge, icon, WRITE_S } from "./openings.js";
import { hero } from "../../src/art/chars.js";
const ALL = { gates: { draw: gates, zh: "开门！", en: "Opening the gates…", name: "1. The gates", ready: 1.6, stay: 1.5 }, brush: { draw: brush, zh: "准备中…", en: "Getting the ink ready…", name: "2. The brush", ready: WRITE_S, stay: 1.6 }, badge: { draw: badge, zh: "来了！", en: "Here we come…", name: "3. The crest", ready: 3.2, stay: 0.8 } };
const $ = (id) => document.getElementById(id), still = matchMedia("(prefers-reduced-motion: reduce)").matches; let now = "gates", start = 0;
const draw = (id, t, done) => { $("big").innerHTML = ALL[id].draw(t, done); };
$("picks").innerHTML = Object.entries(ALL).map(([id, a]) => `<button data-v="${id}"><svg viewBox="0 0 1180 820" aria-hidden="true">${a.draw(id === "brush" ? 9 : 1, id === "gates" ? 0.45 : 0).replace(/id="(nw\d+|disc)"/g, 'id="$1t"').replace(/url\(#(nw\d+|disc)\)/g, "url(#$1t)")}</svg><span>${a.name}</span></button>`).join("");
$("old").innerHTML = hero({ belt: "#FFD23F", outfit: "blue", cape: "red" }).replace('viewBox="0 0 240 300" overflow="visible"', 'viewBox="24 -10 192 192"'); $("new").innerHTML = icon(192); $("tiny").innerHTML = icon(192);
function pick(id) { now = id; start = 0; const a = ALL[id]; $("zh").textContent = a.zh; $("en").textContent = a.en; document.querySelectorAll("[data-v]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === id)); if (still) draw(id, 9, id === "gates" ? 1 : 0); }
document.body.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) pick(b.dataset.v || now); });
pick(now); let last = 0;
requestAnimationFrame(function step(ms) {
  if (!window.__hold && !still && ms - last > 30) { last = ms; start ||= ms; const a = ALL[now], t = (ms - start) / 1000; draw(now, t, (t - a.ready) / 0.9); $("pill").style.opacity = t > a.ready + 0.2 && now === "gates" ? 0 : 1; if (t > a.ready + 0.9 + a.stay) start = 0; }
  requestAnimationFrame(step);
});
window.__draw = (id, t, done) => { window.__hold = 1; pick(id); draw(id, t, done); };
