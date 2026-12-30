import { hero, FRIENDS } from "../../src/art/chars.js";
import { farLayer, nearLayer, groundTile } from "../../src/art/scenes.js";
import { petOf } from "../../src/art/pets.js";
import { tree } from "../../src/art/village.js";
import { STORIES } from "../../src/told.js";
import { PICS, picture } from "../../src/art/told.js";

const $ = (s) => document.querySelector(s);
const WHO = { sea: ["爷 yé|爷 ye", "Grandpa"], home: ["奶 nǎi|奶 nai", "Grandma"], bamboo: ["熊 xióng|猫 māo", "Panda"], cloud: ["白 bái|鸟 niǎo", "Crane"] };
const zh = (t) => `<span class="zh" lang="zh-CN">${t.split("|").map((p) => { const [c, r] = p.split(" "); return r ? `<ruby>${c}<rt>${r}</rt></ruby>` : `<i>${c}</i>`; }).join("")}</span>`;
const plain = (t) => t.split("|").map((p) => p.split(" ")[0]).join("");
const say = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain(t)); u.lang = "zh-CN"; u.rate = 0.8; speechSynthesis.speak(u); } catch { /* no voice here */ } };
const btn = (what, z, en, more = "") => `<button class="b ${more}" data-do="${what}">${zh(z)}${en ? `<b>${en}</b>` : ""}</button>`;
let id = "sea", day = 0, line = -1, before = 0, picked = null;

const words = ([z, en]) => `<div class="line">${zh(z)}<button class="hear" data-say="${z}" aria-label="Listen">♪</button><b>${en}</b></div>`;
function show() {
  const s = STORIES[id], d = s.days[day], lines = [...(d.open.length ? [d.open[before]] : []), ...d.lines];
  document.querySelectorAll("[data-who]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.who === id));
  document.querySelectorAll("[data-day]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.day === day));
  $("#who").innerHTML = FRIENDS[id]() + `<span class="mark" ${line < 0 ? "" : "hidden"}>…</span><span class="name">${zh(WHO[id][0])}</span>`;
  $("#panel").hidden = $("#dim").hidden = false;
  if (line < 0) {
    $("#panel").innerHTML = `<div class="face">${FRIENDS[id]()}</div><div class="say"><div class="tag">${zh(WHO[id][0])} <b>${WHO[id][1]}</b></div>${words(day ? ["故 gù|事 shi|还 hái|没 méi|有 yǒu|说 shuō|完 wán|，|你 nǐ|想 xiǎng|听 tīng|吗 ma|？", "The story isn't finished. Do you want to hear more?"] : ["你 nǐ|想 xiǎng|听 tīng|故 gù|事 shi|吗 ma|？", "Do you want to hear a story?"])}<div class="go">${btn("next", "想 xiǎng|！", "Yes!")}</div></div>`;
    return;
  }
  const end = picked !== null || (day === 2 && line === lines.length - 1), asks = !end && line === lines.length - 1;
  const [z, en, pic] = picked !== null ? [d.choices[picked][2], d.choices[picked][3], d.choices[picked][4]] : lines[line];
  const go = asks ? (day + line) % 2 ? [1, 0] : [0, 1] : [];
  $("#panel").innerHTML = `<div class="page"><div class="pic">${picture(pic, before)}</div><div><div class="tag">${zh(s.zh)}</div><p>${s.en}. Part ${day + 1} of 3</p>${picked !== null ? `<div class="mine">${zh(d.choices[picked][0])}</div>` : ""}${words([z, en])}
    <div class="go">${asks ? go.map((i) => btn(`pick${i}`, d.choices[i][0], "", "pale")).join("") : !end ? btn("next", "下 xià|一 yí|页 yè", "Next page") : day < 2 ? btn("day", "明 míng|天 tiān|再 zài|来 lái|！", "Come back tomorrow! (go to the next day)") : `<p class="won">说完了！ +50 Jin</p>${btn("again", "再 zài|听 tīng|一 yí|次 cì", "Hear it again")}`}</div></div></div>`;
}
const start = (w = id) => { id = w; day = 0; line = -1; before = 0; picked = null; show(); };
document.addEventListener("click", (e) => {
  const at = (s) => e.target.closest(s), hear = at("[data-say]"), does = at("[data-do]")?.dataset.do, who = at("[data-who]"), to = at("[data-day]");
  if (hear) return say(hear.dataset.say);
  if (who) return start(who.dataset.who);
  if (to) { day = +to.dataset.day; line = -1; picked = null; return show(); }
  if (does === "next") line++;
  else if (does?.startsWith("pick")) picked = +does[4];
  else if (does === "day") { before = picked; picked = null; day++; line = -1; }
  else if (does === "again") return start();
  else return;
  show();
});
$("#far").innerHTML = farLayer(); $("#near").innerHTML = nearLayer("home"); $("#ground").innerHTML = groundTile(); $("#tree").innerHTML = tree();
$("#kid").innerHTML = hero({ outfit: "wushured", weapon: "staff", belt: "#4FA57A" }); $("#pet").innerHTML = petOf({ id: "cat" }).draw("idle");
// every picture, under its line
$("#all").innerHTML = Object.entries(STORIES).map(([k, s]) => `<h2>${zh(s.zh)} ${s.en}</h2><div class="grid">${s.days.flatMap((d) => [...d.open.map((l, i) => [l[0], l[2], i]), ...d.lines.map((l) => [l[0], l[2], 0]), ...d.choices.map((c) => [c[0], c[4], 0])]).filter((x, i, a) => a.findIndex((y) => y[1] === x[1] && (PICS[x[1]].length ? y[2] === x[2] : true)) === i).map(([z, p, b]) => `<figure>${picture(p, b)}<figcaption lang="zh-CN">${plain(z)}</figcaption></figure>`).join("")}</div>`).join("");
const fit = () => { $("#inner").style.transform = `scale(${$("#stage").clientWidth / 1180})`; };
addEventListener("resize", fit); fit(); start();
