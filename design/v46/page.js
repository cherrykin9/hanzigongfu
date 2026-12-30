import { hero, FRIENDS } from "../../src/art/chars.js";
import { farLayer, nearLayer, groundTile, coinArt } from "../../src/art/scenes.js";
import { atTime } from "../../src/art/time.js";
import { petOf } from "../../src/art/pets.js";
import { foodArt } from "../../src/art/food.js";
import { bush } from "../../src/art/chest.js";
import { gate, home, school, shop, market, tree, parcel, PAGES } from "./village.js";

const $ = (s) => document.querySelector(s), W = 4300, FEET = 700, NEAR = 130;
const look = { outfit: "wushured", weapon: "staff", belt: "#4FA57A" };
const zh = (t) => `<span class="zh" lang="zh-CN">${t.split("|").map((p) => { const [c, r] = p.split(" "); return r ? `<ruby>${c}<rt>${r}</rt></ruby>` : c; }).join("")}</span>`;
const plain = (t) => t.split("|").map((p) => p.split(" ")[0]).join("");
const say = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain(t)); u.lang = "zh-CN"; u.rate = 0.8; speechSynthesis.speak(u); } catch { /* no voice here */ } };

// [picture, x, width, height, where it leads]
const PLACES = [[gate, 330, 380, 330], [home, 790, 420, 330, "his house"], [school, 1760, 480, 430, "School"], [market, 2290, 460, 270], [shop, 2920, 460, 350, "the shop"], [tree, 3560, 500, 520]];
const BUSHES = [90, 560, 1120, 1460, 2030, 2620, 3240, 4130];
// says: hello, then [reply, English, answer, English], the fitting one first
const PEOPLE = {
  home: { x: 1080, zh: "奶 nǎi|奶 nai", en: "Grandma", says: ["早 zǎo|！|你 nǐ|今 jīn|天 tiān|真 zhēn|好 hǎo|看 kàn|！", "Good morning! You look so nice today!"], replies: [
    ["谢 xiè|谢 xie|奶 nǎi|奶 nai|！", "Thank you, Grandma!", "不 bú|用 yòng|谢 xiè|！|去 qù|玩 wán|吧 ba|！", "You are welcome! Go and play!"],
    ["我 wǒ|是 shì|西 xī|瓜 guā|。", "I am a watermelon.", "西 xī|瓜 guā|？|我 wǒ|要 yào|吃 chī|！", "A watermelon? I want to eat it!"]] },
  bamboo: { x: 1390, zh: "熊 xióng|猫 māo", en: "Panda", says: ["你 nǐ|喜 xǐ|欢 huān|吃 chī|什 shén|么 me|？", "What do you like to eat?"], replies: [
    ["我 wǒ|喜 xǐ|欢 huān|吃 chī|面 miàn|包 bāo|。", "I like to eat bread.", "我 wǒ|喜 xǐ|欢 huān|吃 chī|竹 zhú|子 zi|！", "I like to eat bamboo!"],
    ["我 wǒ|在 zài|学 xué|校 xiào|。", "I am at school.", "学 xué|校 xiào|？|不 bù|能 néng|吃 chī|！", "School? You can't eat that!"]] },
  market: { x: 2550, zh: "阿 ā|姨 yí", en: "Auntie", mark: "!" },
  town: { x: 3190, zh: "叔 shū|叔 shu", en: "Uncle Postman", mark: "!" },
  sea: { x: 3760, zh: "爷 yé|爷 ye", en: "Grandpa", mark: "…" },
  cloud: { x: 4020, zh: "白 bái|鸟 niǎo", en: "Crane", says: ["天 tiān|上 shàng|真 zhēn|好 hǎo|玩 wán|！", "It is so much fun up in the sky!"], replies: [
    ["我 wǒ|也 yě|想 xiǎng|飞 fēi|！", "I want to fly too!", "好 hǎo|！|我 wǒ|们 men|一 yì|起 qǐ|飞 fēi|！", "Good! Let's fly together!"],
    ["这 zhè|是 shì|我 wǒ|的 de|鞋 xié|子 zi|。", "These are my shoes.", "我 wǒ|不 bù|穿 chuān|鞋 xié|子 zi|！", "I don't wear shoes!"]] },
};
const LIST = { egg: 3, melon: 1, fish: 1 }, STALL = ["egg", "fish", "milk", "melon", "rice", "biscuit"];
const STORY = [
  ["河 hé|里 lǐ|有 yǒu|一 yì|条 tiáo|小 xiǎo|鱼 yú|。", "There was a little fish in the river."],
  ["它 tā|很 hěn|想 xiǎng|去 qù|看 kàn|大 dà|海 hǎi|。", "It wanted very much to see the sea."],
  ["它 tā|可 kě|以 yǐ|怎 zěn|么 me|去 qù|？", "How can it get there?"],
];
let x = 480, goal = null, meet = null, dir = 1, jin = 0, time = "day", carrying = false, done = {}, open = false, bag = {}, keys = 0, frame = "", petX = 380, timer;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const kid = Object.fromEntries(["idle", "walkA", "walkB"].map((p) => [p, hero({ ...look, pose: p })]));

$("#coin").innerHTML = coinArt();
$("#people").innerHTML = Object.entries(PEOPLE).map(([id, p]) => `<button class="who" data-id="${id}" style="left:${p.x - 88}px" aria-label="Talk to ${p.en}">${FRIENDS[id]()}<i class="mark"></i><span class="name">${zh(p.zh)}</span></button>`).join("");
$("#kid").innerHTML = kid.idle;
$("#pet").innerHTML = petOf({ id: "cat", size: 2 }).draw("idle");
$("#carry").innerHTML = parcel();
function paint() {
  const t = (s) => atTime(s, time);
  $("#far").innerHTML = t(farLayer());
  $("#near").innerHTML = t(nearLayer("home"));
  $("#ground").innerHTML = [0, 1, 2].map((i) => `<div style="left:${i * 1600 - 100}px">${t(groundTile())}</div>`).join("");
  $("#places").innerHTML = PLACES.map(([art, px, w, h, to], i) => `<${to ? "button" : "div"} class="spot" ${to ? `data-to="${i}" aria-label="Go to ${to}"` : ""} style="left:${px - w / 2}px;top:${FEET - h}px;width:${w}px;height:${h}px">${t(art())}</${to ? "button" : "div"}>`).join("") + BUSHES.map((b) => `<div class="spot" style="left:${b - 70}px;top:${FEET - 66}px;width:140px;height:70px">${t(bush())}</div>`).join("");
  document.querySelectorAll("[data-time]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.time === time));
}
function marks() {
  document.querySelectorAll(".who").forEach((b) => { const id = b.dataset.id, m = done[id] || (carrying && id === "town") ? "" : PEOPLE[id].mark || ""; b.querySelector(".mark").textContent = m; b.querySelector(".mark").className = "mark" + (m === "…" ? " tale" : ""); b.querySelector(".mark").hidden = !m; });
  $("#jin").textContent = jin; $("#carry").hidden = !carrying; $("#job").hidden = !carrying;
}
const pay = (n) => { jin += n; marks(); };

// ---- what is said
function panel(who, body, wide) {
  open = true; keys = 0; goal = null;
  $("#panel").className = wide ? "wide" : ""; $("#panel").hidden = $("#dim").hidden = false;
  $("#panel").innerHTML = (who ? `<div class="face">${FRIENDS[who]()}</div>` : "") + `<div class="say">${who ? `<div class="tag">${zh(PEOPLE[who].zh)} <b>${PEOPLE[who].en}</b></div>` : ""}${body}</div><button class="x" data-do="shut" aria-label="Close">×</button>`;
}
const words = ([z, en]) => `<div class="line">${zh(z)}<button class="hear" data-say="${z}" aria-label="Listen">♪</button><b>${en}</b></div>`;
const btn = (what, z, en, more = "") => `<button class="b ${more}" data-do="${what}">${zh(z)}<b>${en}</b></button>`;
const shut = () => { open = false; $("#panel").hidden = $("#dim").hidden = true; };
const bye = btn("shut", "再 zài|见 jiàn|！", "Bye!");
function talk(id) {
  const p = PEOPLE[id];
  if (carrying && id !== "town") {
    if (id === "cloud") { carrying = false; done.town = true; pay(20); return panel(id, words(["给 gěi|我 wǒ|的 de|？|谢 xiè|谢 xie|你 nǐ|！", "For me? Thank you!"]) + `<p class="won">+20 Jin</p><div class="go">${bye}</div>`); }
    return panel(id, words(["这 zhè|不 bú|是 shì|我 wǒ|的 de|。", "This is not mine."]) + `<p>Read the name again. It costs nothing to ask.</p><div class="go">${btn("shut", "好 hǎo", "OK")}</div>`);
  }
  if (carrying) return chat(id, ["快 kuài|去 qù|吧 ba|！", "Off you go!"]);
  if (id === "town") return done.town ? chat(id, ["谢 xiè|谢 xie|你 nǐ|帮 bāng|我 wǒ|！", "Thank you for helping me!"]) : panel(id, words(["请 qǐng|你 nǐ|帮 bāng|我 wǒ|，|好 hǎo|吗 ma|？", "Will you help me, please?"]) + `<div class="label"><div>${parcel()}</div><div>${zh("给 gěi|：")}<span class="zh big">白鸟</span></div></div><p>Read the name and find who it is for.</p><div class="go">${btn("carry", "好 hǎo|！", "Yes!")}${btn("shut", "等 děng|一 yí|下 xià", "Later", "pale")}</div>`);
  if (id === "market") return done.market ? chat(id, ["谢 xiè|谢 xie|你 nǐ|！", "Thank you!"]) : buy();
  if (id === "sea") return done.sea ? chat(id, ["明 míng|天 tiān|再 zài|来 lái|！", "Come again tomorrow for part two!"]) : panel(id, words(["你 nǐ|想 xiǎng|听 tīng|故 gù|事 shi|吗 ma|？", "Do you want to hear a story?"]) + `<div class="go">${btn("story0", "想 xiǎng|！", "Yes!")}${btn("shut", "等 děng|一 yí|下 xià", "Later", "pale")}</div>`);
  const order = [0, 1].sort(() => Math.random() - 0.5);
  panel(id, words(p.says) + `<p>What do you say?</p><div class="go">${order.map((i) => btn(`reply:${id}:${i}`, p.replies[i][0], "", "pale")).join("")}</div>`);
}
const chat = (id, line) => panel(id, words(line) + `<div class="go">${bye}</div>`);
function buy(note = "") {
  panel("market", `<div class="label list">${zh("三 sān|个 gè|鸡 jī|蛋 dàn|，|一 yí|个 gè|西 xī|瓜 guā|，|一 yì|条 tiáo|鱼 yú|。")}</div><p>${note || "Read the list and tap what to buy. Tap again for more."}</p>
    <div class="stall">${STALL.map((f) => `<button data-do="put:${f}" aria-label="${f}">${foodArt(f)}${bag[f] ? `<em>${bag[f]}</em>` : ""}</button>`).join("")}</div><div class="go">${btn("pay", "买 mǎi|好 hǎo|了 le", "Done")}${btn("empty", "再 zài|来 lái", "Start again", "pale")}</div>`, true);
}
function story(i) {
  const last = i === 2;
  panel(null, `<div class="page"><div class="pic">${PAGES[i]()}</div><div><div class="tag">${zh("小 xiǎo|鱼 yú|看 kàn|海 hǎi")} <b>The fish who wanted to see the sea</b></div><p>Part 1 of 3</p>${words(STORY[i])}
    <div class="go">${last ? btn("end:0", "跟 gēn|着 zhe|河 hé|水 shuǐ|走 zǒu|。", "", "pale") + btn("end:1", "坐 zuò|车 chē|去 qù|。", "", "pale") : btn(`story${i + 1}`, "下 xià|一 yí|页 yè", "Next page")}</div></div></div>`, true);
}
function act(what) {
  const [name, a, b] = what.split(":");
  if (name === "shut") shut();
  else if (name === "carry") { carrying = true; shut(); marks(); }
  else if (name === "reply") { const r = PEOPLE[a].replies[b]; panel(a, `<div class="mine">${zh(r[0])} <b>${r[1]}</b></div>` + words([r[2], r[3]]) + `<div class="go">${bye}</div>`); say(r[2]); }
  else if (name === "put") { bag[a] = (bag[a] || 0) + 1; buy(); }
  else if (name === "empty") { bag = {}; buy(); }
  else if (name === "pay") {
    if (Object.keys({ ...bag, ...LIST }).every((k) => (bag[k] || 0) === (LIST[k] || 0))) { done.market = true; bag = {}; pay(20); panel("market", words(["你 nǐ|真 zhēn|会 huì|买 mǎi|东 dōng|西 xi|！", "You are so good at shopping!"]) + `<p class="won">+20 Jin</p><div class="go">${bye}</div>`); }
    else buy("Not quite. Read the numbers again!");
  } else if (name.startsWith("story")) story(+name.at(-1));
  else if (name === "end") { done.sea = true; marks(); panel("sea", words(a === "0" ? ["对 duì|！|河 hé|水 shuǐ|会 huì|到 dào|大 dà|海 hǎi|。", "Yes! The river goes to the sea."] : ["小 xiǎo|鱼 yú|坐 zuò|车 chē|？|真 zhēn|好 hǎo|笑 xiào|！", "A fish on a bus? How funny!"]) + `<p>Part two is tomorrow. What he picks changes how the story goes.</p><div class="go">${bye}</div>`); }
}

// ---- walking
function near() { const [id, p] = Object.entries(PEOPLE).reduce((a, b) => (Math.abs(b[1].x - x) < Math.abs(a[1].x - x) ? b : a)); return Math.abs(p.x - x) < NEAR ? id : null; }
function go(to, then) { goal = Math.min(W - 80, Math.max(80, to)); meet = then || null; }
const goTo = (id) => go(PEOPLE[id].x + (x < PEOPLE[id].x ? -112 : 112), () => { dir = x < PEOPLE[id].x ? 1 : -1; talk(id); });
function door(i) { const [, px, , , to] = PLACES[i]; go(px, () => note(`Here he goes into ${to}.`)); }
function note(t) { $("#note").textContent = t; $("#note").hidden = false; clearTimeout(timer); timer = setTimeout(() => ($("#note").hidden = true), 2600); }
const cam = () => Math.min(W - 1180, Math.max(0, x - 520));
function place(now) {
  const c = cam(), moving = frame !== "idle";
  $("#world").style.transform = `translateX(${-c}px)`; $("#far").style.transform = `translateX(${-c * 0.26}px)`; $("#near").style.transform = `translateX(${-c * 0.5}px)`;
  $("#kid").style.transform = `translateX(${x - 88}px) scaleX(${dir > 0 ? -1 : 1})`;
  $("#pet").style.transform = `translate(${petX - 42}px, ${moving && !still ? -Math.abs(Math.sin(now / 90)) * 7 : 0}px)`;
  $("#carry").style.transform = `translateX(${x - 32}px)`;
  const id = open ? null : near(); $("#talk").hidden = !id;
}
let last = 0;
function tick(now) {
  const ms = Math.min(40, now - last); last = now;
  let step = 0;
  if (!open) { if (keys) { goal = meet = null; step = keys; } else if (goal !== null) step = Math.sign(goal - x); }
  const by = step * ms * 0.42;
  if (goal !== null && !keys && Math.abs(goal - x) <= Math.abs(by) + 1) { x = goal; goal = null; step = 0; const f = meet; meet = null; f?.(); }
  else x = Math.min(W - 80, Math.max(80, x + by));
  if (step) dir = step;
  const f = step ? ["walkA", "idle", "walkB", "idle"][Math.floor(now / 110) % 4] : "idle";
  if (f !== frame) { frame = f; $("#kid").innerHTML = kid[f]; }
  const want = x - dir * 118; petX += (want - petX) * Math.min(1, ms / 260);
  place(now); requestAnimationFrame(tick);
}

$("#stage").addEventListener("click", (e) => {
  const at = (s) => e.target.closest(s), hear = at("[data-say]"), does = at("[data-do]"), who = at(".who"), to = at("[data-to]");
  if (hear) return say(hear.dataset.say);
  if (does) return act(does.dataset.do);
  if (open) return;
  if (at("#talk")) return talk(near());
  if (who) return goTo(who.dataset.id);
  if (to) return door(+to.dataset.to);
  const r = $("#stage").getBoundingClientRect(); go((e.clientX - r.left) / r.width * 1180 + cam());
});
addEventListener("keydown", (e) => {
  if (e.key === "Escape") return shut();
  if (open) return;
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") { keys = e.key === "ArrowRight" ? 1 : -1; e.preventDefault(); }
  if ((e.key === " " || e.key === "Enter") && document.activeElement?.tagName !== "BUTTON" && near()) { e.preventDefault(); talk(near()); }
});
addEventListener("keyup", (e) => { if (e.key.startsWith("Arrow")) keys = 0; });
addEventListener("blur", () => (keys = 0));
document.querySelectorAll("[data-time]").forEach((b) => (b.onclick = () => { time = b.dataset.time; paint(); }));
// straight to one part: he stands beside them and the talk opens
document.querySelectorAll("[data-jump]").forEach((b) => (b.onclick = () => { const id = b.dataset.jump; carrying = false; bag = {}; delete done[id]; marks(); shut(); x = PEOPLE[id].x - 112; petX = x - 118; dir = 1; goal = null; talk(id); $("#stage").scrollIntoView({ block: "nearest" }); }));
const fit = () => { $("#inner").style.transform = `scale(${$("#stage").clientWidth / 1180})`; };
new ResizeObserver(fit).observe($("#stage"));
fit(); paint(); marks(); requestAnimationFrame(tick);
