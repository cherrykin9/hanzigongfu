import test from "node:test";
import assert from "node:assert/strict";
import { nextScene, seeScene } from "./story.js";
import { quizWords, QUIZ, hatchPet, petGrowth, fightWord, meetWord, reviewWord, dotsOf, masteredCount, BELTS, beltOf, buy, wear, owns, payChi, chiLeft, dueWords, newWords, logAnswers, trickyWords, defaultProgress, loadSave, openedBy, SHOP, toWrite, markWritten, keepLook, wearLook, setAdmin } from "./rules.js";
import { WRITE, writeLevel } from "../write.js";
import { readFileSync } from "node:fs";
import { WORDS } from "../words.js";
import { OUTFITS, HAIRS, HEADBANDS, CAPES, ARMOURS, WEAPONS, COLOURS, SHOES, TIES } from "../art/chars.js";

const mastered = (n, extra) => ({ ...defaultProgress(), words: Object.fromEntries(WORDS.slice(0, n).map((w) => [w.id, { level: 4, dueDate: "2030-01-01" }])), ...extra });

test("belts follow mastered characters and are never taken away", () => {
  assert.equal(beltOf(mastered(4)).name, "White");
  assert.equal(beltOf(mastered(5)).name, "Yellow");
  assert.equal(beltOf(mastered(180)).name, "Brown");
  assert.equal(beltOf(mastered(364)).name, "Black");
  assert.equal(beltOf(mastered(WORDS.length)).name, "Gold");
  const slipped = beltOf(mastered(40, { belt: 4 }));
  assert.equal(slipped.name, "Orange");
  assert.deepEqual([slipped.mastered, slipped.more], [40, 40]); // light blue is at 80
  assert.equal(beltOf(mastered(WORDS.length)).more, 0);
});

test("buying needs the Jin and the belt, and charges once", () => {
  assert.equal(owns(buy(mastered(15, { totalStars: 1999 }), "weapon", "sword"), "weapon", "sword"), false);
  assert.equal(owns(buy(mastered(5, { totalStars: 9000 }), "weapon", "sword"), "weapon", "sword"), false);
  const bought = buy(mastered(15, { totalStars: 2400 }), "weapon", "sword");
  assert.equal(bought.totalStars, 400);
  assert.equal(bought.equipped.weapon, "sword");
  assert.equal(buy({ ...bought, totalStars: 5000 }, "weapon", "sword").totalStars, 5000);
  assert.equal(wear(mastered(0), "weapon", "sword").equipped.weapon, "none");
  const gold = buy(mastered(0, { totalStars: 1000 }), "colour", "gold"); // one buy, for every weapon
  assert.deepEqual([gold.totalStars, gold.equipped.colour, wear(gold, "colour", "none").equipped.colour], [200, "gold", "none"]);
  assert.equal(loadSave({ gear: 2, equipped: { weapon: "staff" } }).equipped.colour, "none");
});

test("Jin stops at 2,000 a day and starts again the next", () => {
  let { progress, paid } = payChi(defaultProgress(), "2026-12-24", 1950);
  assert.equal(paid, 1950);
  ({ progress, paid } = payChi(progress, "2026-12-24", 150));
  assert.equal(paid, 50);
  assert.equal(progress.totalStars, 2000);
  assert.equal(chiLeft(progress, "2026-12-24"), 0);
  assert.equal(chiLeft(progress, "2026-12-25"), 2000);
});

test("a hanger gives back the whole look, but only what he owns", () => {
  let p = buy(buy({ ...defaultProgress(), totalStars: 9000 }, "outfit", "ninja"), "shoes", "red");
  p = keepLook({ ...p, hero: { hairstyle: "topknot", marks: ["tooth"] } }, 1);
  const now = wear(wear({ ...p, hero: { hairstyle: "long" } }, "outfit", "blue"), "shoes", "none"), back = wearLook(now, 1);
  assert.deepEqual([back.equipped.outfit, back.equipped.shoes, back.hero.hairstyle, back.hero.marks, back.totalStars], ["ninja", "red", "topknot", ["tooth"], 2500]);
  const admin = keepLook(wear({ ...defaultProgress(), admin: true }, "outfit", "dragon"), 0);
  assert.equal(wearLook(setAdmin(admin, false), 0).equipped.outfit, "blue");
  assert.equal(new Set(SHOP.flatMap((s) => s.items.map((i) => s.slot + (i.id)))).size, SHOP.flatMap((s) => s.items).length);
});

test("an old save keeps everything, with the blue robe refunded once", () => {
  const old = { words: { w1: { level: 5, dueDate: "2026-12-20" } }, totalStars: 100, streak: 3, unlocked: { outfit: ["red", "blue"], weapon: ["none", "fan"] }, equipped: { skin: "tan", outfit: "red", weapon: "fan" } };
  const p = loadSave(old);
  assert.equal(p.totalStars, 130);
  assert.deepEqual([p.streak, p.belt, p.equipped.outfit, p.equipped.weapon, p.equipped.armour], [3, null, "blue", "fan", "none"]);
  assert.ok(owns(p, "outfit", "red") && owns(p, "weapon", "fan"));
  assert.deepEqual(loadSave(JSON.parse(JSON.stringify(p))), p);
  assert.equal(old.equipped.outfit, "red");
});

test("due reviews respect the chosen lessons, oldest first", () => {
  const p = { ...defaultProgress(), words: { w1: { level: 1, dueDate: "2026-12-24" }, w2: { level: 1, dueDate: "2026-12-20" }, w3: { level: 1, dueDate: "2026-12-25" } } };
  assert.deepEqual(dueWords(p, "2026-12-24").map((w) => w.id), ["w2", "w1"]);
  assert.equal(dueWords({ ...p, enabledUnits: ["Lesson 19"] }, "2026-12-24").length, 0);
});

test("new characters come from the chosen level first, while P1 reviews carry on", () => {
  const p = { ...defaultProgress(), words: { w1: { level: 1, dueDate: "2026-12-24" } } };
  assert.deepEqual(newWords(p).slice(0, 2).map((w) => w.id), ["w2", "w3"]);
  const p2 = { ...p, newFrom: "P2" };
  assert.equal(newWords(p2)[0].id, "w365");
  assert.equal(newWords(p2).length, 745);
  assert.deepEqual(dueWords(p2, "2026-12-24").map((w) => w.id), ["w1"]);
  assert.equal(newWords({ ...p, enabledUnits: ["Lesson 1"] }).some((w) => w.unit.startsWith("P2")), false);
});

test("tricky characters use the latest answers", () => {
  let p = logAnswers(defaultProgress(), [["w1", false], ["w1", false], ["w1", true], ["w2", false]]);
  assert.deepEqual(trickyWords(p).map((t) => [t.word.id, t.missed, t.asked]), [["w1", 2, 3]]);
  p = logAnswers(p, Array(8).fill(["w1", true]));
  assert.equal(trickyWords(p).length, 0);
});

test("every item for sale has art, and locks name a real belt", () => {
  const art = { outfit: OUTFITS, hair: HAIRS, headband: HEADBANDS, cape: CAPES, armour: ARMOURS, weapon: WEAPONS, colour: COLOURS, shoes: SHOES, tie: TIES };
  for (const { slot, items } of SHOP) for (const i of items) assert.ok(i.id === "none" || art[slot][i.id], slot + i.id);
  assert.deepEqual(openedBy(3, 4).map((i) => i.id), ["iron", "spear"]);
  assert.equal(BELTS.at(-1).at, WORDS.length);
});

test("the writing list is the MOE one and every character has its strokes", () => {
  assert.equal(WRITE.P1.length, 167);
  assert.equal(WRITE.P2.length, 183);
  assert.equal(new Set([...WRITE.P1, ...WRITE.P2]).size, 350);
  for (const level of ["P1", "P2"]) {
    const strokes = JSON.parse(readFileSync(new URL(`../../public/strokes/${level.toLowerCase()}.json`, import.meta.url)));
    for (const w of WRITE[level]) { assert.equal(writeLevel(w), level); assert.ok(strokes[w.hanzi].strokes.length === strokes[w.hanzi].medians.length, w.hanzi); }
  }
});

test("class asks him to write only characters he has met: new ones first, then the longest ago", () => {
  const by = (h) => WORDS.find((w) => w.hanzi === h), ids = (list) => list.map((w) => w.hanzi).join("");
  const known = (chars, extra) => ({ ...defaultProgress(), words: Object.fromEntries([...chars].map((c) => [by(c).id, { level: 1, dueDate: "2030-01-01" }])), ...extra });
  assert.equal(ids(toWrite(defaultProgress())), "");
  assert.equal(ids(toWrite(defaultProgress(), [by("二"), by("衣")])), "二衣");
  let p = known("一二五兄");
  assert.equal(ids(toWrite(p)), "一二");
  p = markWritten(p, "2027-01-02", [by("一").id, by("二").id]);
  assert.equal(ids(toWrite(p)), "五兄");
  p = markWritten(p, "2027-01-01", [by("兄").id, by("五").id]);
  assert.equal(ids(toWrite(p)), "五兄");
  assert.equal(ids(toWrite(known("一兄", { newFrom: "P2" }))), "兄一");
  assert.equal(ids(toWrite(known("一兄", { enabledUnits: ["P2 Lesson 1"] }))), "");
});

test("story scenes: the opening first, places already open wait in the book, a new place plays once", () => {
  const met = (n) => Object.fromEntries(WORDS.filter((w) => !w.unit.startsWith("P2") && Number(w.unit.split(" ")[1]) <= n).map((w) => [w.id, { level: 1, dueDate: "2027-01-01" }]));
  let p = { ...defaultProgress(), words: met(5), bossHistory: { "2026-12-01": true } };
  const next = () => nextScene(p)?.at, see = () => { p = seeScene(p, next(), "2026-12-26"); };
  assert.equal(next(), "home"); see();
  assert.deepEqual([next(), p.story], [undefined, { home: "2026-12-26", bamboo: "" }]);
  p = { ...p, words: met(6) }; assert.equal(next(), "sea"); see();
  p = { ...p, bossHistory: { ...p.bossHistory, "2027-01-08": true } }; assert.equal(next(), "win"); see();
  assert.equal(next(), undefined);
});

test("a pet hatches small, grows with characters mastered since then, and never shrinks", () => {
  const mastered = (n) => Object.fromEntries(WORDS.slice(0, n).map((w) => [w.id, { level: 4, dueDate: "2027-01-01" }]));
  let p = hatchPet({ ...defaultProgress(), words: mastered(130) }, "dragon");
  assert.deepEqual(petGrowth(p), { size: 0, more: 60 });
  p = { ...p, words: mastered(190) }; assert.deepEqual(petGrowth(p), { size: 1, more: 90 });
  p = { ...p, pet: { ...p.pet, size: 1 }, words: mastered(120) }; assert.deepEqual(petGrowth(p), { size: 1, more: 150 });
  p = { ...p, words: mastered(280) }; assert.deepEqual(petGrowth(p), { size: 2, more: 0 });
});

test("a character is mastered after three right answers, and a missed review takes one step back", () => {
  const id = WORDS[0].id; let p = meetWord(defaultProgress(), id, "2026-12-24");
  const at = () => [p.words[id].dueDate, dotsOf(p.words[id]), masteredCount(p)];
  assert.deepEqual(at(), ["2026-12-25", 0, 0]);
  p = reviewWord(p, id, true, "2026-12-25"); assert.deepEqual(at(), ["2026-12-27", 1, 0]);
  p = reviewWord(p, id, false, "2026-12-27"); assert.deepEqual(at(), ["2026-12-28", 0, 0]);
  for (const day of ["2026-12-28", "2026-12-30", "2027-01-03"]) p = reviewWord(p, id, true, day);
  assert.deepEqual(at(), ["2027-01-10", 3, 1]);
  assert.equal(p.answers[id], "10111");
  // a class begun before the other device's progress arrived
  assert.deepEqual(meetWord(p, id, "2027-01-04"), p);
  assert.deepEqual(reviewWord(p, id, true, "2027-01-04").words, p.words);
});

test("every right answer fills a dot, even on the day he learns it", () => {
  const id = WORDS[0].id, day = "2026-12-25";
  for (const answer of [reviewWord, fightWord]) {
    let p = meetWord(defaultProgress(), id, day);
    for (const dots of [1, 2, 3, 3]) { p = answer(p, id, true, day); assert.equal(dotsOf(p.words[id]), dots); }
    assert.deepEqual(p.words[id], { level: 4, dueDate: "2027-01-01" }); // mastered: comes back in a week, more answers change nothing
    assert.deepEqual(answer({ ...p, words: { [id]: { level: 0, dueDate: "2027-01-01" } } }, id, true, day).words[id].level, 2);
    assert.deepEqual(answer(defaultProgress(), id, true, day).words, {}); // only class teaches new ones
  }
});

test("a miss in a fight or the pop quiz takes nothing away", () => {
  const id = WORDS[0].id, p = { ...defaultProgress(), words: { [id]: { level: 3, dueDate: "2026-12-25" } } };
  const missed = fightWord(p, id, false, "2026-12-25");
  assert.deepEqual([missed.words[id], missed.answers[id]], [{ level: 3, dueDate: "2026-12-26" }, "0"]);
  assert.deepEqual(fightWord(p, id, false, "2026-12-24").words, p.words);
});

test("the pop quiz asks five he has learned, P1 or P2, never this class's reviews or an unticked lesson", () => {
  const known = [...WORDS.slice(0, 4), ...WORDS.slice(-4)], p = { ...defaultProgress(), words: Object.fromEntries(known.map((w) => [w.id, { level: 1, dueDate: "2030-01-01" }])) };
  const quiz = quizWords(p, known.slice(0, 2));
  assert.equal(new Set(quiz).size, QUIZ);
  assert.ok(quiz.every((w) => known.slice(2).includes(w)) && quiz.some((w) => w.unit.startsWith("P2")) && quiz.some((w) => !w.unit.startsWith("P2")));
  assert.deepEqual(new Set(quizWords({ ...p, enabledUnits: [WORDS[0].unit] }, [])), new Set(known.slice(0, 4)));
  assert.deepEqual(quizWords(defaultProgress(), []), []);
});
