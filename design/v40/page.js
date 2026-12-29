import { MOVES, attack, block } from "./moves.js";
import { hero, jiangshi, WEAPONS } from "../../src/art/chars.js";
import { itemSvg, dojoScene } from "../../src/art/scenes.js";
import { use } from "../../src/art/kit.js";
const ORDER = ["staff", "sabre", "sword", "spear", "guandao", "hammer", "nunchaku", "fan", "jade", "rod", "umbrella", "brush", "candy", "none"], MS = 900, REST = 700;
const $ = (id) => document.getElementById(id), foe = jiangshi(), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let weapon = "staff", kind = "hit", slow = 1, all = false, start = 0, run = !still;
const look = () => ({ belt: "#F08A3C", weapon });
export function draw(t) {
  const p = kind === "block" ? block(look(), t) : attack(look(), t, kind === "last"), [x, turn, bright, seen] = p.foe;
  $("live").setAttribute("transform", `translate(${p.shake.toFixed(1)} ${(p.shake / 2).toFixed(1)})`);
  $("live").innerHTML = `<g transform="translate(${x.toFixed(1)} 0) rotate(${turn.toFixed(1)} 1025 690)" opacity="${seen}" style="filter:brightness(${bright})">${use(foe, 870, 318, 310)}</g>${use(p.hero, p.x, 318, 310, true)}${p.front}`;
}
function show() {
  $("name").textContent = MOVES[weapon].en;
  $("does").textContent = kind === "block" ? "The answer was wrong: he blocks and slides back" : MOVES[weapon].does + (kind === "last" ? ", and the demon is gone" : "");
  document.querySelectorAll("[data-w]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.w === weapon));
  document.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === kind));
  start = 0; run = true;
}
$("weapons").innerHTML = ORDER.map((id) => `<button data-w="${id}">${id === "none" ? '<svg viewBox="-50 -50 100 100"><path d="M-22 -8 C-26 -26 -10 -30 -6 -22 C-2 -32 10 -30 12 -20 C20 -28 30 -18 27 -6 C32 8 26 26 6 28 C-16 30 -26 14 -22 -8 Z M-20 0 H8 M-6 -22 V-4 M12 -20 V-6" fill="#FAD3AC" stroke="#43262B" stroke-width="4" stroke-linejoin="round"/></svg>' : itemSvg(id, WEAPONS[id]())}<span>${MOVES[id].en}</span></button>`).join("");
document.body.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.w) { weapon = b.dataset.w; all = false; $("all").setAttribute("aria-pressed", false); }
  if (b.dataset.k) kind = b.dataset.k;
  if (b.id === "all") { all = !all; b.setAttribute("aria-pressed", all); }
  if (b.id === "slow") { slow = slow === 1 ? 4 : 1; b.setAttribute("aria-pressed", slow > 1); }
  show();
});
$("scene").innerHTML = use(dojoScene(), 0, 0, 1180).replace('height="1475"', 'height="820"');
show(); draw(0); run = !still;
let shown = -1;
requestAnimationFrame(function step(now) {
  if (window.__hold !== undefined) { requestAnimationFrame(step); return; }
  if (run) {
    start ||= now + 250; const ms = (now - start) / slow, t = Math.round(Math.min(1, Math.max(0, ms / MS)) * 30) / 30;
    if (t !== shown) draw(shown = t);
    if (ms > MS + REST / slow) { if (still && !all) run = false; else { if (all) weapon = ORDER[(ORDER.indexOf(weapon) + 1) % ORDER.length]; show(); } }
  }
  requestAnimationFrame(step);
});
window.__draw = (w, k, t) => { window.__hold = 1; weapon = w; kind = k; show(); draw(t); };
