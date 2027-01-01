import { hero } from "../../src/art/chars.js";
import { groundTile, wideSky } from "../../src/art/scenes.js";
import { petOf } from "../../src/art/pets.js";
import { FURNITURE, PLACE, SPOTS, livingRoom } from "../../src/art/furniture.js";
import { HITS, PET_THINGS, petRoom } from "../../src/art/petroom.js";
import { WEAR, treatArt, wearArt } from "../../src/art/petwear.js";
import { home } from "../../src/art/village.js";
import { WORDS } from "../../src/words.js";

const $ = (s) => document.querySelector(s), P1 = new Set(WORDS.filter((w) => !w.unit.startsWith("P2")).map((w) => w.hanzi));
const zh = (t, all = true) => `<span class="zh" lang="zh-CN">${t.split("|").map((p) => { const [c, r] = p.split(" "); return !r ? `<i>${c}</i>` : all || !P1.has(c) ? `<ruby>${c}<rt>${r}</rt></ruby>` : `<ruby>${c}</ruby>`; }).join("")}</span>`;
const plain = (t) => t.split("|").map((p) => p.split(" ")[0]).join("");
const say = (t) => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(plain(t)); u.lang = "zh-CN"; u.rate = 0.8; speechSynthesis.speak(u); } catch { /* no voice here */ } };

const PEOPLE = {
  kid: { look: { outfit: "wushured", belt: "#4FA57A", weapon: "none" }, pet: { id: "cat", worn: { neck: "scarf" } }, room: { picture: "horse", sofa: "red", lamp: "panda", plant: "pine", rug: "red", table: "tea", pet: "basket" } },
  Mama: { look: { outfit: "green", belt: "#3E86C6", weapon: "none", hairstyle: "long", lashes: true, eyes: "brown" }, pet: { id: "rabbit", worn: { head: "flower" } },
    room: { picture: "hills", sofa: "red", lamp: "lantern", fish: "bowl", plant: "blossom", rug: "cloud", table: "round", pet: "basket", "pet-bed": "moon", "pet-window": "round", "pet-picture": "sun", "pet-climb": "tree", "pet-plant": "flowers", "pet-toy": "ball" } },
  Papa: { look: { outfit: "black", belt: "#E8BE4A", weapon: "none", hairstyle: "neat", glasses: "square" }, pet: { id: "dragon", worn: { head: "band" } },
    room: { picture: "horse", sofa: "tiger", lamp: "panda", fish: "tank", plant: "pine", rug: "red", table: "tea", pet: "house", "pet-bed": "small", "pet-window": "big", "pet-picture": "fish", "pet-climb": "rocks", "pet-plant": "grass", "pet-toy": "car" } },
};
const GIFTS = [{ id: "cake", zh: "蛋 dàn|糕 gāo", en: "Cake" }, { id: "sweet", zh: "糖 táng", en: "Sweets" }, { id: "flower", zh: "红 hóng|花 huā", en: "Red flower" }];
const giftArt = (id) => (id === "flower" ? wearArt(WEAR.find((w) => w.id === id)) : treatArt(id));
const NOTES = [["你 nǐ|的 de|家 jiā|真 zhēn|好 hǎo|看 kàn|！", "Your home looks so nice!"], ["我 wǒ|喜 xǐ|欢 huan|你 nǐ|的 de|房 fáng|间 jiān|！", "I like your room!"], ["你 nǐ|的 de|小 xiǎo|动 dòng|物 wù|真 zhēn|可 kě|爱 ài|！", "Your pet is so cute!"],
  ["我 wǒ|们 men|一 yì|起 qǐ|玩 wán|吧 ba|！", "Let's play together!"], ["我 wǒ|下 xià|次 cì|再 zài|来 lái|！", "I'll come again!"], ["我 wǒ|爱 ài|你 nǐ|！", "I love you!"]];
const WELCOME = ["欢 huān|迎 yíng|！|请 qǐng|进 jìn|！", "Welcome! Come in!"], THANKS = ["谢 xiè|谢 xie|你 nǐ|！", "Thank you!"], BYE = ["再 zài|见 jiàn|！", "Goodbye!"];

let step, who, said, gift, note, left, named;
const sign = (z, en, left = 96) => `<div class="sg" style="left:${left}px">${zh(z)}<b>${en}</b></div>`;
const btn = (go, z, en, cls = "") => `<button class="b ${cls}" data-go="${go}">${zh(z)}<b>${en}</b></button>`;
const back = (to) => `<button class="bk" data-go="${to}" aria-label="Back">‹</button>`;
const at = (svg, x, y, w, cls = "") => `<div class="at ${cls}" style="left:${x}px;top:${y}px;width:${w}px">${svg}</div>`;
const talk = (line, x, y) => `<div class="tk" style="left:${x}px;top:${y}px" role="status">${zh(line[0], false)}<b>${line[1]}</b></div>`;
const spots = (things, box) => things.map((f) => { const [x, y, w, h] = box(f.spot); return `<button class="hot" data-name="${f.spot}" aria-label="${f.en}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></button>`; }).join("");
const label = (f, box) => { const [x, y, w] = box(f.spot); return `<div class="tk nm" style="left:${x + w / 2}px;top:${Math.max(100, y - 104)}px">${zh(f.zh)}<b>${f.en}</b></div>`; };
const roomBox = (s) => { const [x, y] = SPOTS[s], [dx, dy, w, h] = PLACE[s]; return [x + dx, y + dy, w, h]; }, petBox = (s) => HITS[s];
const draw = (p, pose) => hero({ ...PEOPLE[p].look, ...(pose && { pose }) }), pet = (p, mood = "idle") => petOf(PEOPLE[p].pet).draw(mood);

const SCREENS = {
  choose: () => `<div class="bg">${wideSky()}</div><div class="gr">${groundTile()}</div>` + back("choose") + `<div class="ask">${zh("去 qù|谁 shuí|的 de|家 jiā|？")}<b>Whose house shall we visit?</b></div>`
    + ["Mama", "Papa"].map((p, i) => `<button class="hs" data-visit="${p}" style="left:${90 + i * 530}px"><div class="ho">${home()}</div><div class="hk">${draw(p)}</div><div class="hp">${pet(p)}</div><strong>${p}</strong></button>`).join(""),
  visit() {
    const { room } = PEOPLE[who], things = FURNITURE.filter((f) => room[f.spot] === f.id), f = things.find((t) => t.spot === named);
    return `<div class="bg">${livingRoom(room, "day", false)}</div>` + spots(things, roomBox) + (left ? at(giftArt(gift), 515, 548, 90, "gf") : "") + at(draw(who), 610, 500, 200) + at(pet(who, left ? "happy" : "idle"), 968, 566, 112) + at(draw("kid"), 190, 520, 210) + at(pet("kid"), 375, 652, 112)
      + (f ? label(f, roomBox) : talk(said, 590, 372)) + back("choose") + sign(`${"家 jiā"}`, `${who}'s house`)
      + `<div class="ft">${btn("petroom", "看 kàn|小 xiǎo|动 dòng|物 wù", "See the pet", "jade")}${left ? btn("bye", "再 zài|见 jiàn|！", "Goodbye") : btn("gift", "送 sòng|礼 lǐ|物 wù", "Leave a present", "gold")}</div>`;
  },
  petroom() {
    const { room } = PEOPLE[who], things = PET_THINGS.filter((t) => room[t.spot] === t.id), f = things.find((t) => t.spot === named);
    return `<div class="bg">${petRoom(room, { hint: false, inside: { bed: pet(who, "happy") } })}</div>` + spots(things, petBox) + at(draw("kid"), 520, 540, 190) + at(pet("kid", "happy"), 395, 650, 116) + (f ? label(f, petBox) : "") + back("visit") + sign("小 xiǎo|动 dòng|物 wù|的 de|房 fáng|间 jiān", `${petOf(PEOPLE[who].pet).en}'s room`);
  },
  gift: () => `<div class="bg">${livingRoom(PEOPLE[who].room, "day", false)}</div><div class="dm"></div>` + back("visit") + `<div class="cd">${gift === null
    ? `${zh("送 sòng|什 shén|么 me|？")}<p>One present a day. It costs nothing.</p><div class="gs">${GIFTS.map((g) => `<button data-gift="${g.id}">${giftArt(g.id)}${zh(g.zh, false)}</button>`).join("")}</div>`
    : `<div class="hd">${giftArt(gift)}<div>${zh("你 nǐ|想 xiǎng|说 shuō|什 shén|么 me|？")}<p>What do you want to say? Tap ♪ to hear it.</p></div></div><div class="ns">${NOTES.map(([z, en], i) => `<div><button class="nt" data-note="${i}">${zh(z, false)}</button><button class="hear" data-hear="${i}" aria-label="Listen: ${en}">♪</button></div>`).join("")}</div>`}</div>`,
  home: () => `<div class="bg">${livingRoom(PEOPLE.kid.room, "day", false)}</div>` + at(draw("kid"), 652, 554, 200) + at(pet("kid", "happy"), 968, 566, 112) + `<div class="dm"></div><div class="cd got"><div class="hd"><div class="fc">${draw("Mama")}</div><div>${zh("有 yǒu|客 kè|人 rén|来 lái|了 le|！")}<p>Mama came to visit while you were away.</p></div></div>
    <div class="lt">${giftArt("cake")}<div>${zh(NOTES[5][0], false)}<button class="hear" data-hear="5" aria-label="Listen">♪</button></div></div><div class="ft in">${btn("thanks", "谢 xiè|谢 xie|！", "Thank you!")}${btn("back", "去 qù|她 tā|的 de|家 jiā", "Visit Mama", "gold")}</div></div>`,
};
function show() { $("#inner").innerHTML = SCREENS[step](); document.querySelectorAll("[data-step]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.step === step)); }
function visit(p) { who = p; said = WELCOME; gift = null; left = false; step = "visit"; say(said[0]); }
document.addEventListener("click", (e) => {
  const d = e.target.closest("button")?.dataset; if (!d) return;
  if (d.hear) return say(NOTES[d.hear][0]);
  const was = named; named = null;
  if (d.step) { step = d.step; who ||= "Mama"; said ||= WELCOME; if (step === "gift") gift = null; }
  if (d.visit) visit(d.visit);
  if (d.name) { named = was === d.name ? null : d.name; const f = [...FURNITURE, ...PET_THINGS].find((t) => t.spot === d.name && PEOPLE[who].room[t.spot] === t.id); if (named) say(f.zh); }
  if (d.gift) gift = d.gift;
  if (d.note) { left = true; said = THANKS; step = "visit"; say(NOTES[d.note][0]); }
  if (d.go === "bye") { said = BYE; say(BYE[0]); step = "choose"; }
  else if (d.go === "back") visit("Mama");
  else if (d.go === "thanks") { say(THANKS[0]); step = "choose"; }
  else if (d.go) { step = d.go; if (step === "gift") gift = null; }
  show();
});
const fit = () => { $("#inner").style.transform = `scale(${$("#stage").clientWidth / 1180})`; };
addEventListener("resize", fit); fit(); step = "choose"; show();
