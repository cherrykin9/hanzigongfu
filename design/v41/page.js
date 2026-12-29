import { attack, block } from "../../src/art/strikes.js";
import { hero, jiangshi, WEAPONS, COLOURS, dyed } from "../../src/art/chars.js";
import { itemSvg, dojoScene } from "../../src/art/scenes.js";
import { use } from "../../src/art/kit.js";
const ARMS = [["swords", "Double swords"], ["sabres", "Double sabres"], ["staff", "Staff"], ["sabre", "Sabre"], ["sword", "Sword"], ["spear", "Spear"], ["guandao", "Moon blade"], ["nunchaku", "Nunchaku"], ["hammer", "Hammer"], ["fan", "Fan"]];
const DRESS = [["blue", "Blue robe (now)"], ["wushured", "Wushu suit, red"], ["wushu", "Wushu suit, white"], ["wushublue", "Wushu suit, blue"], ["wushublack", "Wushu suit, black"]], DYE = [["", "As it is"], ["red", "Red"], ["blue", "Blue"], ["green", "Green"], ["gold", "Gold"], ["purple", "Purple"], ["black", "Black"]];
const $ = (id) => document.getElementById(id), foe = jiangshi(), still = matchMedia("(prefers-reduced-motion: reduce)").matches, MS = 900;
const pick = { weapon: "staff", outfit: "wushured", colour: "" }; let kind = "hit", slow = 1, start = 0, run = !still;
const look = () => ({ belt: "#F08A3C", ...pick });
const icon = (id) => (["swords", "sabres"].includes(id) ? `<svg viewBox="-90 -150 180 240"><g transform="rotate(24) ">${dyed(id, WEAPONS[id](), pick.colour)}</g><g transform="scale(-1 1) rotate(24)">${dyed(id, WEAPONS[id](), pick.colour)}</g></svg>` : itemSvg(id, dyed(id, WEAPONS[id](), pick.colour)));
function draw(t) {
  const rest = t === null, p = rest ? { hero: hero({ ...look(), pose: "idle" }), x: 0, foe: [0, 0, 1, 1], front: "", shake: 0 } : kind === "block" ? block(look(), t) : attack(look(), t, kind === "last"), [x, turn, bright, seen] = p.foe;
  $("live").setAttribute("transform", `translate(${p.shake.toFixed(1)} ${(p.shake / 2).toFixed(1)})`);
  $("live").innerHTML = `<g transform="translate(${x.toFixed(1)} 0) rotate(${turn.toFixed(1)} 1025 690)" opacity="${seen}" style="filter:brightness(${bright})">${use(foe, 870, 318, 310)}</g>${use(p.hero, p.x, 318, 310, true)}${p.front}`;
}
function show() {
  $("arms").innerHTML = ARMS.map(([id, en]) => `<button data-set="weapon" data-v="${id}" aria-pressed="${pick.weapon === id}">${icon(id)}<span>${en}</span></button>`).join("");
  $("dye").innerHTML = DYE.map(([id, en]) => `<button data-set="colour" data-v="${id}" aria-pressed="${pick.colour === id}"><i style="background:${id ? COLOURS[id][0] : "linear-gradient(135deg,#c8362f 0 33%,#e8be4a 0 66%,#2c6fb8 0)"}"></i>${en}</button>`).join("");
  $("dress").innerHTML = DRESS.map(([id, en]) => `<button data-set="outfit" data-v="${id}" aria-pressed="${pick.outfit === id}">${hero({ belt: "#F08A3C", weapon: "none", outfit: id })}<span>${en}</span></button>`).join("");
  document.querySelectorAll("[data-k]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.k === kind));
  start = 0; run = true;
}
document.body.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.set) pick[b.dataset.set] = b.dataset.v;
  if (b.dataset.k) kind = b.dataset.k;
  if (b.id === "slow") { slow = slow === 1 ? 4 : 1; b.setAttribute("aria-pressed", slow > 1); }
  show();
});
$("scene").innerHTML = use(dojoScene(), 0, 0, 1180).replace('height="1475"', 'height="820"');
show(); draw(null); run = !still;
let shown = null;
requestAnimationFrame(function step(now) {
  if (!window.__hold && run) {
    start ||= now + 700; const ms = (now - start) / slow, t = ms < 0 || ms > MS + 250 ? null : Math.round(Math.min(1, ms / MS) * 27) / 27;
    if (t !== shown || t === null) { if (t !== shown || ms < 0 && now + 690 < start) draw(t); shown = t; }
    if (ms > MS + 700) { if (still) run = false; start = 0; }
  }
  requestAnimationFrame(step);
});
window.__draw = (o, k, t) => { window.__hold = 1; Object.assign(pick, o); kind = k; show(); draw(t); };
