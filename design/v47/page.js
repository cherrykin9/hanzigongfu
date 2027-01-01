import { hero } from "../../src/art/chars.js";
import { farLayer, nearLayer, groundTile } from "../../src/art/scenes.js";
import { PETS, petOf } from "../../src/art/pets.js";
import { PET_THINGS, thingArt } from "../../src/art/petroom.js";
import { WEAR, TREATS, dress, wearArt, treatArt } from "../../src/art/petwear.js";
import { market } from "../../src/art/village.js";
import { WORDS } from "../../src/words.js";

const $ = (s) => document.querySelector(s), P1 = new Set(WORDS.filter((w) => !w.unit.startsWith("P2")).map((w) => w.hanzi));
const zh = (t, all = true) => `<span class="zh" lang="zh-CN">${t.split("|").map((p) => { const [c, r] = p.split(" "); return !r ? `<i>${c}</i>` : all || !P1.has(c) ? `<ruby>${c}<rt>${r}</rt></ruby>` : `<ruby>${c}</ruby>`; }).join("")}</span>`;
const plain = (t) => t.split("|").map((p) => p.split(" ")[0]).join("");
const say = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain(t)); u.lang = "zh-CN"; u.rate = 0.8; speechSynthesis.speak(u); } catch { /* no voice here */ } };
const coin = `<svg width="26" height="26" viewBox="0 0 34 34"><circle cx="17" cy="17" r="14.5" fill="#E8BE4A" stroke="#43262B" stroke-width="2.4"/><rect x="12" y="12" width="10" height="10" rx="1.5" fill="#FFF6DC" stroke="#43262B" stroke-width="2.2"/></svg>`;
const SAYS = { hello: ["你 nǐ|想 xiǎng|买 mǎi|什 shén|么 me|？", "What do you want to buy?"], nice: ["好 hǎo|看 kàn|吗 ma|？", "Does it look good?"], yum: ["真 zhēn|好 hǎo|吃 chī|！", "Yummy!"], thanks: ["谢 xiè|谢 xie|你 nǐ|！", "Thank you!"], no: ["不 bú|是 shì|这 zhè|个 gè|。", "Not this one."], poor: ["金 jīn|太 tài|少 shǎo|了 le|。", "Not enough Jin."] };
const TABS = { wear: ["衣 yī|服 fu", "To wear", WEAR, wearArt], treat: ["点 diǎn|心 xin", "Treats", TREATS, (t) => treatArt(t.id)], room: ["房 fáng|间 jiān", "For its room", PET_THINGS, thingArt] };
const key = (t) => (t.spot || t.slot || "treat") + ":" + t.id;
let pet = "cat", tab = "wear", worn = {}, own = new Set(), jin, said, ask, mood, wrong;

function choices(t) { // the right words and two others from the same shelf
  const list = TABS[tab][2].filter((x) => x.zh !== t.zh), n = TABS[tab][2].indexOf(t), two = [list[n % list.length], list[(n + 3) % list.length]];
  return [t, ...two].sort((a, b) => plain(a.zh).localeCompare(plain(b.zh)));
}
function show() {
  document.querySelectorAll("[data-pet]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.pet === pet));
  const trying = ask && ask.slot && !own.has(key(ask)) ? { ...worn, [ask.slot]: ask.id } : worn;
  $("#pet").innerHTML = dress(petOf({ id: pet }).draw(mood), trying); $("#pet").className = mood === "happy" ? "hop" : "";
  $("#jin").textContent = jin.toLocaleString("en");
  $("#said").innerHTML = zh(said[0], false) + `<b>${said[1]}</b>`;
  const [, , list, art] = TABS[tab];
  $("#tabs").innerHTML = Object.entries(TABS).map(([k, [z, en]]) => `<button class="tab" data-tab="${k}" aria-pressed="${k === tab}">${zh(z)}<b>${en}</b></button>`).join("");
  $("#shelf").className = "shelf " + tab; $("#shelf").hidden = !!ask;
  $("#shelf").innerHTML = list.map((t) => { const has = own.has(key(t)), on = has && (!t.slot || worn[t.slot] === t.id); return `<button class="item ${on ? "on" : ""}" data-item="${key(t)}" aria-label="${t.en}, ${has ? "yours" : t.cost + " Jin"}">${art(t)}${has ? `<span class="has">${zh(t.zh)}</span>` : `<span class="cost">${coin}${t.cost.toLocaleString("en")}</span>`}</button>`; }).join("");
  $("#ask").hidden = !ask;
  if (ask) $("#ask").innerHTML = `<div class="big">${art(ask)}<span class="cost">${coin}${ask.cost.toLocaleString("en")}</span></div><div><p>${wrong ? "Not that one. Look again!" : "Tell the stall what you want."}</p><div class="want">${zh("我 wǒ|要 yào|买 mǎi|…… ", false)}</div><div class="opts">${choices(ask).map((t) => `<button class="b pale" data-say="${key(t)}">${zh(t.zh, wrong)}</button>`).join("")}</div><button class="b back" data-back>${zh("不 bù|买 mǎi")}<b>Don't buy</b></button></div>`;
}
function start(p = pet) { pet = p; worn = {}; own = new Set(); jin = 5000; said = SAYS.hello; ask = null; mood = "idle"; wrong = false; show(); }
const speak = (s) => { said = SAYS[s]; say(said[0]); };
document.addEventListener("click", (e) => {
  const at = (s) => e.target.closest(s)?.dataset, item = at("[data-item]")?.item, word = at("[data-say]")?.say, find = (k) => TABS[tab][2].find((t) => key(t) === k);
  if (at("[data-pet]")) return start(at("[data-pet]").pet);
  if (at("[data-all]")) { WEAR.forEach((w) => own.add(key(w))); worn = { head: "band", neck: "scarf", body: "wushu", back: "bag" }; tab = "wear"; ask = null; mood = "happy"; speak("nice"); return show(); }
  if (at("[data-tab]")) { tab = at("[data-tab]").tab; ask = null; mood = "idle"; said = SAYS.hello; return show(); }
  if (at("[data-back]")) { ask = null; said = SAYS.hello; return show(); }
  if (at("[data-hear]")) return say(said[0]);
  if (item) {
    const t = find(item);
    if (own.has(item)) { if (t.slot) { worn = { ...worn, [t.slot]: worn[t.slot] === t.id ? undefined : t.id }; mood = "happy"; if (worn[t.slot]) speak("nice"); } return show(); }
    wrong = false; mood = "idle";
    if (jin < t.cost) { speak("poor"); return show(); }
    ask = t; said = t.slot ? SAYS.nice : SAYS.hello; return show();
  }
  if (word) {
    if (word !== key(ask)) { wrong = true; speak("no"); return show(); }
    jin -= ask.cost; mood = "happy";
    if (ask.slot) { own.add(word); worn = { ...worn, [ask.slot]: ask.id }; speak("nice"); } else if (ask.spot) { own.add(word); speak("thanks"); } else speak("yum");
    ask = null; show();
  }
});
$("#far").innerHTML = farLayer(); $("#near").innerHTML = nearLayer("home"); $("#ground").innerHTML = groundTile(); $("#market").innerHTML = market();
$("#pets").innerHTML = PETS.map((p) => `<button data-pet="${p.id}">${p.en}</button>`).join("") + `<span></span><button data-all>Dress it up</button>`;
const SETS = [{ head: "leaf" }, { head: "flower", neck: "scarf" }, { head: "star", body: "sweater" }, { body: "raincoat", head: "leaf" }, { head: "band", body: "wushu" }, { neck: "scarf", back: "bag" }];
$("#walk").innerHTML = [["cat", 4], ["dragon", 2], ["rabbit", 1]].map(([id, k]) => `<figure><div class="duo"><div>${dress(petOf({ id }).draw("idle"), SETS[k])}</div><div>${hero({ outfit: "wushured", weapon: "staff", belt: "#4FA57A" })}</div></div></figure>`).join("");
$("#all").innerHTML = PETS.flatMap((p) => SETS.map((s, i) => `<figure>${dress(p.draw(i % 2 ? "happy" : "idle"), s)}</figure>`)).join("");
$("#list").innerHTML = WEAR.map((w) => `<figure>${wearArt(w)}<figcaption>${zh(w.zh)}<b>${w.en}</b><span class="cost">${coin}${w.cost.toLocaleString("en")}</span></figcaption></figure>`).join("");
const fit = () => { $("#inner").style.transform = `scale(${$("#stage").clientWidth / 1180})`; };
addEventListener("resize", fit); fit(); start();
