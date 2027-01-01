import { FRIENDS, hero } from "../../src/art/chars.js";
import { foodArt } from "../../src/art/food.js";
import { HOMES, UNDER } from "../../src/art/homes.js";
import { groundTile, wideSky } from "../../src/art/scenes.js";
import { petOf } from "../../src/art/pets.js";
import { treatArt } from "../../src/art/petwear.js";
import { livingRoom } from "../../src/art/furniture.js";
import { WORDS } from "../../src/words.js";

const $ = (s) => document.querySelector(s), P1 = new Set(WORDS.filter((w) => !w.unit.startsWith("P2")).map((w) => w.hanzi));
const zh = (t, all = true) => `<span class="zh" lang="zh-CN">${t.split("|").map((p) => { const [c, r] = p.split(" "); return !r ? `<i>${c}</i>` : all || !P1.has(c) ? `<ruby>${c}<rt>${r}</rt></ruby>` : `<ruby>${c}</ruby>`; }).join("")}</span>`;
const plain = (t) => t.split("|").map((p) => p.split(" ")[0]).join("");
const say = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain(t)); u.lang = "zh-CN"; u.rate = 0.8; speechSynthesis.speak(u); } catch { /* no voice here */ } };
const WHO = { home: ["奶 nǎi|奶 nai", "Grandma"], bamboo: ["熊 xióng|猫 māo", "Panda"], sea: ["爷 yé|爷 ye", "Grandpa"], cloud: ["白 bái|鸟 niǎo", "Crane"] };
const FOOD = { home: [() => treatArt("bun"), "包 bāo|子 zi", "a steamed bun"], bamboo: [() => foodArt("melon"), "西 xī|瓜 guā", "watermelon"], sea: [() => foodArt("fish"), "鱼 yú", "fish"], cloud: [() => foodArt("rice"), "米 mǐ|饭 fàn", "rice"] };
const WELCOME = ["欢 huān|迎 yíng|！|请 qǐng|进 jìn|！", "Welcome! Come in!"], FOUND = ["你 nǐ|找 zhǎo|到 dào|我 wǒ|了 le|！", "You found me!"], NO = ["我 wǒ|不 bú|在 zài|这 zhè|里 lǐ|。", "I am not here."], AGAIN = ["下 xià|次 cì|再 zài|来 lái|！", "Come again!"];
const ROUNDS = 3, kid = () => hero({ outfit: "wushured", belt: "#4FA57A", weapon: "none" }), pet = (m = "idle") => petOf({ id: "cat", worn: { neck: "scarf" } }).draw(m);
let step = "choose", who = "home", named, n, order, found, missed, ate;

const at = (svg, x, y, w, cls = "") => `<div class="at ${cls}" style="left:${x}px;top:${y}px;width:${w}px">${svg}</div>`;
const into = (svg, [x, y, w]) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${w * 1.25}" `);
const talk = (line, x, y, all) => `<div class="tk" style="left:${x}px;top:${y}px" role="status">${zh(line[0], all)}<b>${line[1]}</b></div>`;
const btn = (go, z, en, cls = "") => `<button class="b ${cls}" data-go="${go}">${zh(z)}<b>${en}</b></button>`;
const back = (to) => `<button class="bk" data-go="${to}" aria-label="Back">‹</button>`;
function inside(hider) { // the room, with the friend at the thing where it was found
  const { room, things } = HOMES[who], f = things.find((t) => t.id === named);
  return `<div class="bg">${room()}</div><svg class="bg" viewBox="0 0 1180 820" width="1180" height="820">${things.map((t) => { const here = t === hider ? into(FRIENDS[who](), t.peek) : "", on = UNDER.includes(t.id); return `<g transform="translate(${t.x} ${t.y})">${t.back || ""}${on ? "" : here}${t.front}${on ? here : ""}</g>`; }).join("")}</svg>`
    + things.map((t) => `<button class="hot" data-thing="${t.id}" aria-label="${t.en}" style="left:${t.x + t.hit[0]}px;top:${t.y + t.hit[1]}px;width:${t.hit[2]}px;height:${t.hit[3]}px"></button>`).join("")
    + at(kid(), 268, 612, 150) + at(pet(found || step === "eat" || step === "bye" ? "happy" : "idle"), 404, 712, 84)
    + (f ? `<div class="tk nm" style="left:${Math.min(1060, Math.max(150, f.x))}px;top:${Math.max(104, f.y + f.hit[1] - 96)}px">${zh(f.zh)}<b>${f.en}</b></div>` : "");
}
const sign = () => `<div class="sg" style="left:96px">${zh(`${WHO[who][0]}|的 de|家 jiā`)}<b>${WHO[who][1]}'s home</b></div>`;
const host = () => at(FRIENDS[who](), 620, 566, 190);
const SCREENS = {
  choose: () => `<div class="bg">${wideSky()}</div><div class="gr">${groundTile()}</div><div class="ask">${zh("去 qù|谁 shuí|的 de|家 jiā|？")}<b>Whose home shall we visit?</b></div>` + Object.keys(WHO).map((id, i) => `<button class="fr" data-visit="${id}" style="left:${34 + i * 282}px"><div>${FRIENDS[id]()}</div>${zh(WHO[id][0])}<strong>${WHO[id][1]}</strong></button>`).join(""),
  hello: () => inside() + host() + (named ? "" : talk(WELCOME, 715, 440, false)) + back("choose") + sign() + `<div class="ft">${btn("hide", "来 lái|找 zhǎo|我 wǒ|吧 ba|！", "Hide and seek")}</div>`,
  hide() {
    const t = order[n];
    return inside(found && t) + back("hello") + `<div class="clue ${found ? "yes" : ""}" role="status">${zh(found ? FOUND[0] : missed ? NO[0] : t.clue, !!found || missed > 1)}<b>${found ? FOUND[1] : missed ? "Not here. Read the clue again!" : "Read where I am, then tap it."}</b>${missed && !found ? `<div class="again">${zh(t.clue, true)}</div>` : ""}<button class="hear" data-hear aria-label="Listen">♪</button><div class="dots">${Array.from({ length: ROUNDS }, (_, i) => `<i class="${i < n + !!found ? "on" : ""}"></i>`).join("")}</div></div>`
      + (found ? `<div class="ft">${btn(n + 1 < ROUNDS ? "next" : "eat", n + 1 < ROUNDS ? "再 zài|来 lái|！" : "好 hǎo|！", n + 1 < ROUNDS ? "One more!" : "Next")}</div>` : "");
  },
  eat: () => inside() + host() + talk([ate ? "真 zhēn|好 hǎo|吃 chī|！" : `请 qǐng|吃 chī|${FOOD[who][1]}|！`, ate ? "Yummy!" : `Please have ${FOOD[who][2]}!`], ate ? 344 : 715, ate ? 490 : 440, false) + `<button class="food ${ate ? "gone" : ""}" data-go="${ate ? "bye" : "yum"}" aria-label="Eat">${FOOD[who][0]()}</button>` + sign() + (ate ? `<div class="ft">${btn("bye", "谢 xiè|谢 xie|！|再 zài|见 jiàn|！", "Thank you! Goodbye!")}</div>` : ""),
  bye: () => inside() + host() + talk(AGAIN, 715, 440, false) + `<div class="jin" role="status">+30 <b>Jin</b></div><div class="ft">${btn("choose", "回 huí|去 qù", "Back to the village")}</div>` + sign(),
  home: () => `<div class="bg">${livingRoom({ picture: "horse", sofa: "red", lamp: "panda", plant: "pine", rug: "red", table: "tea", pet: "basket" }, "day", false)}</div>` + at(FRIENDS.home(), 250, 520, 210) + at(hero({ outfit: "wushured", belt: "#4FA57A", weapon: "none" }), 660, 520, 200) + at(pet("happy"), 968, 566, 112) + at(treatArt("bun"), 515, 548, 90) + talk(["你 nǐ|的 de|家 jiā|真 zhēn|好 hǎo|看 kàn|！", "Your home looks so nice!"], 360, 396, false)
    + `<div class="sg" style="left:24px">${zh("有 yǒu|客 kè|人 rén|来 lái|了 le|！")}<b>You have a visitor!</b></div><div class="ft">${btn("choose", "谢 xiè|谢 xie|你 nǐ|来 lái|我 wǒ|家 jiā|！", "Thank you for coming!")}</div>`,
};
function show() { $("#inner").innerHTML = SCREENS[step](); document.querySelectorAll("[data-step]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.step === step)); }
function seek() { const t = [...HOMES[who].things], from = Math.floor(Math.random() * 4); order = [1, 3, 2].map((k) => t[(from + k) % 4]); n = 0; found = missed = 0; step = "hide"; say(order[0].clue); }
document.addEventListener("click", (e) => {
  const d = e.target.closest("button")?.dataset; if (!d) return;
  if ("hear" in d) return say(found ? FOUND[0] : order[n].clue);
  const was = named; named = null;
  if (d.visit) { who = d.visit; step = "hello"; found = 0; say(WELCOME[0]); }
  if (d.step) { found = 0; ate = false; step = d.step; if (step === "hide") seek(); }
  if (d.thing) {
    if (step !== "hide") { named = was === d.thing ? null : d.thing; if (named) say(HOMES[who].things.find((t) => t.id === named).zh); }
    else if (!found) { if (order[n].id === d.thing) { found = 1; say(FOUND[0]); } else { missed++; say(NO[0]); } }
  }
  if (d.go === "hide") seek();
  else if (d.go === "next") { n++; found = missed = 0; say(order[n].clue); }
  else if (d.go === "yum") { ate = true; say("真|好|吃|！"); }
  else if (d.go) { step = d.go; found = 0; if (step === "eat") { ate = false; say(`请|吃|${FOOD[who][1]}`); } if (step === "bye") say(AGAIN[0]); }
  show();
});
const fit = () => { $("#inner").style.transform = `scale(${$("#stage").clientWidth / 1180})`; };
addEventListener("resize", fit); fit(); show();
window.__now = () => order?.[n]?.id;
