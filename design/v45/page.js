import { hero, STYLES, NEW_STYLES, SKINS, EYES, HAIRS, EYE_SHAPES, BROW_IDS, MARKS, FRAMES, GLASS_SHAPES, CLIPS } from "../../src/art/chars.js";
import { wideSky, cloudArt } from "../../src/art/scenes.js";
import { use, path, line, shape } from "../../src/art/kit.js";
const GIRLS = ["blossom", "fairy", "phoenix", "rabbit"], $ = (id) => document.getElementById(id), FACE = "44 -4 152 172", FEET = "50 236 140 58", BELT = "58 190 124 100", ALL = "20 -10 200 304";
const START = { hairstyle: "tousled", hair: "black", eyes: "brown", eyeShape: "round", brows: "hero", skin: "light", marks: [], glasses: "", frame: "black", shoes: "", tie: "", outfit: "blue", headband: "red", clip: "", lashes: false };
const GIRL = { ...START, hairstyle: "halfup", outfit: "blossom", shoes: "flower", tie: "bow", brows: "soft", lashes: true }, ORDER = ["loops", "pigtails", "halfup", "braid"];
let look = { ...START }, tab = "face", pose = "idle", hangers = [{ ...START, outfit: "wushured", shoes: "white", hairstyle: "topknot", tie: "long" }, { ...START, outfit: "ninja", shoes: "red", hairstyle: "undercut", eyeShape: "sharp" }, null];
const draw = (o, box) => hero({ belt: "#F08A3C", weapon: "none", ...o }).replace('viewBox="0 0 240 300" overflow="visible"', `viewBox="${box}"`).replaceAll("rainbow)", `r${++n})`).replace('id="rainbow"', `id="r${n}"`);
let n = 0;
const tile = (key, id, name, box, price, on = look[key] === id, extra = {}) => `<button data-k="${key}" data-v="${id}" aria-pressed="${on}">${draw({ ...look, ...extra, [key]: key === "marks" ? (id ? [id] : []) : id }, box)}<span>${name}</span>${price ? `<em>${price}</em>` : ""}</button>`;
const dots = (key, list) => `<div class="dots">${Object.entries(list).map(([id, c]) => `<button data-k="${key}" data-v="${id}" aria-label="${id}" aria-pressed="${look[key] === id}"><i style="background:${id === "rainbow" ? "linear-gradient(120deg,#e8433a,#ffd23f,#4fb56a,#3e8fd8,#8a5cc8)" : [c].flat()[0]}"></i></button>`).join("")}</div>`;
const group = (title, inner, note = "") => `<h3>${title}${note && ` <small>${note}</small>`}</h3>${inner}`, grid = (inner) => `<div class="tiles">${inner}</div>`, names = (list, words) => list.map((id, i) => [id, words[i]]);
const TABS = {
  face: ["Face", () => group("Eyes", grid(names(EYE_SHAPES, ["Round", "Sparkly", "Hero", "Sleepy"]).map(([id, w]) => tile("eyeShape", id, w, FACE)).join("")) + dots("eyes", EYES), "free")
    + group("Eyebrows", grid(names(BROW_IDS, ["Brave", "Soft", "Thick", "Calm"]).map(([id, w]) => tile("brows", id, w, FACE)).join("")), "free")
    + group("Extras", grid(names(Object.keys(MARKS), ["Freckles", "Dimples", "Lost tooth", "Plaster", "Star"]).map(([id, w]) => tile("marks", id, w, FACE, "", look.marks.includes(id))).join("")), "free, as many as you like")
    + group("Glasses", grid(tile("glasses", "", "None", FACE) + names(GLASS_SHAPES, ["Round", "Square", "Star"]).map(([id, w]) => tile("glasses", id, w, FACE)).join("")) + dots("frame", FRAMES), "free") + group("Skin", dots("skin", SKINS), "free")],
  hair: ["Hair", () => group("New styles", grid(Object.entries(NEW_STYLES).sort(([a], [b]) => (look.lashes ? 1 : -1) * (ORDER.includes(b) - ORDER.includes(a))).map(([id, s]) => tile("hairstyle", id, s.en, FACE)).join("")), "free") + group("Hair clips", grid(tile("clip", "", "None", FACE) + names(Object.keys(CLIPS), ["Flowers", "Butterfly", "Ribbon"]).map(([id, w]) => tile("clip", id, w, FACE)).join("")), "free, a hat hides it") + group("Styles in the game now", grid(Object.entries(STYLES).map(([id, s]) => tile("hairstyle", id, s.en, FACE)).join("")), "free")
    + group("New colours", grid([["red", "Red", "2,000"], ["green", "Green", "2,000"], ["purple", "Purple", "2,000"], ["pink", "Pink", "2,000"], ["rainbow", "Rainbow", "10,000"], ["black", "Black", ""]].map(([id, w, p]) => tile("hair", id, w, FACE, p)).join("")), "shop")],
  feet: ["Shoes and belt", () => group("Shoes", grid([["", "Boots", ""], ["white", "White wushu", "1,500"], ["red", "Red wushu", "1,500"], ["sandals", "Straw sandals", "1,500"], ["flower", "Flower shoes", "1,500"], ["cloud", "Cloud boots", "3,000"], ["rabbit", "Rabbit shoes", "4,000"], ["tiger", "Tiger shoes", "4,000"]].map(([id, w, p]) => tile("shoes", id, w, FEET, p, look.shoes === id, GIRLS.includes(look.outfit) ? { outfit: "red" } : {})).join("")), "shop")
    + group("How the belt is tied", grid([["", "Knot", ""], ["long", "Long ends", "1,000"], ["bow", "Bow", "1,000"], ["tassel", "Jade tassel", "2,500"]].map(([id, w, p]) => tile("tie", id, w, BELT, p)).join("")), "shop, the colour stays the belt earned in class")],
  clothes: ["Clothes", () => group("New outfits", grid([["tiger", "Tiger suit", "5,000"], ["dragon", "Dragon robe", "6,000"], ["ninja", "Ninja suit", "5,000"], ["general", "Little general", "6,000"], ["blossom", "Blossom dress", "5,000"], ["fairy", "Fairy dress", "6,000"], ["phoenix", "Phoenix dress", "6,000"], ["rabbit", "Moon rabbit", "5,000"]].sort((a, b) => (look.lashes ? 1 : 0) * (GIRLS.includes(b[0]) - GIRLS.includes(a[0]))).map(([id, w, p]) => tile("outfit", id, w, ALL, p)).join("")), "shop")
    + group("To compare", grid([["blue", "Blue robe"], ["wushured", "Red wushu suit"]].map(([id, w]) => tile("outfit", id, w, ALL)).join("")))
    + group("Hat", grid([["red", "Headband"], ["tiger", "Tiger hat"]].map(([id, w]) => tile("headband", id, w, FACE)).join("")), "a present from Grandma in the game")],
  looks: ["Saved looks", () => `<div class="hangers">${hangers.map((h, i) => `<div><svg viewBox="0 0 120 44" aria-hidden="true">${line("M60 18 C60 4 74 6 70 14", "#43262b", 5)}${shape("M60 16 L112 38 H8 Z", "#C98A4B", "")}</svg>${h ? draw(h, ALL) : `<p>Empty</p>`}<button class="big" data-wear="${i}" ${h ? "" : "disabled"}>Wear it</button><button data-keep="${i}">Save here</button></div>`).join("")}</div>`],
};
function show(top) {
  $("kid").innerHTML = use(cloudArt(), 40, 250, 260) + use(hero({ belt: "#F08A3C", ...look, weapon: "none", pose }), 50, 20, 240);
  $("tabs").innerHTML = Object.entries(TABS).map(([id, [name]]) => `<button data-tab="${id}" aria-pressed="${tab === id}">${name}</button>`).join("");
  $("panel").innerHTML = TABS[tab][1](); if (top) $("panel").scrollTop = 0;
  document.querySelectorAll("[data-pose]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pose === pose));
  document.querySelectorAll("[data-who]").forEach((b) => b.setAttribute("aria-pressed", (b.dataset.who === "girl") === look.lashes));
}
document.body.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.tab) { tab = d.tab; return show(true); }
  if (d.pose) pose = d.pose;
  if (d.k === "marks") look = { ...look, marks: look.marks.includes(d.v) ? look.marks.filter((m) => m !== d.v) : [...look.marks, d.v] };
  else if (d.k) look = { ...look, [d.k]: d.v };
  if (d.wear) look = { ...hangers[d.wear] };
  if (d.keep) hangers = hangers.map((h, i) => (i === +d.keep ? { ...look } : h));
  if (d.reset !== undefined) look = { ...(look.lashes ? GIRL : START) };
  if (d.who) look = { ...(d.who === "girl" ? GIRL : START) };
  show(); const again = d.k && document.querySelector(`[data-k="${d.k}"][data-v="${d.v}"]`); again?.focus({ preventScroll: true });
});
$("sky").innerHTML = use(wideSky(), -420, -40, 1180); show();
