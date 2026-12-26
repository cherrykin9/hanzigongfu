process.env.TZ = "Asia/Singapore";
import test from "node:test";
import assert from "node:assert/strict";
import { alikeOf, ALIKE } from "./alike.js";
import { DEMONS, demonOn, nextFromBook, nameOf, nameTiles, visitOn, newFight, afterAnswer, saveFight, heartsFor, roundOf } from "./boss.js";
import { defaultProgress, owns, wear, TREASURES } from "./rules.js";
import { CAPES, HEADBANDS, WEAPONS } from "../art/chars.js";
import { makeQuestion } from "./quiz.js";
import { WORDS } from "../words.js";

const saved = (n, extra) => ({ ...defaultProgress(), words: Object.fromEntries(WORDS.slice(0, n).map((w) => [w.id, { level: 2, dueDate: "2027-03-01" }])), ...extra });
const classOn = (...dates) => dates.map((date) => ({ date, reviewed: 8, correct: 8, learned: 0 }));

test("he comes every second Friday and stays until Sunday", () => {
  const on = (d, p = saved(20)) => { const v = visitOn(d, p); return [v.start, v.here, v.here ? v.daysLeft : v.daysTo]; };
  assert.deepEqual(on("2026-12-25"), ["2027-01-08", false, 14]);
  assert.deepEqual(on("2027-01-08"), ["2027-01-08", true, 3]);
  assert.deepEqual(on("2027-01-10"), ["2027-01-08", true, 1]);
  assert.deepEqual(on("2027-01-11"), ["2027-01-22", false, 11]);
  assert.deepEqual(on("2027-01-09", saved(20, { bossHistory: { "2027-01-08": true } })), ["2027-01-22", false, 13]);
});

test("each class day lights one lantern, for one visit only", () => {
  const history = [...classOn("2027-01-08", "2027-01-09", "2027-01-12", "2027-01-13"), { date: "2027-01-14", reviewed: 0, correct: 0, learned: 0, chi: 9 }];
  assert.equal(visitOn("2027-01-09", saved(20, { history })).lanterns, 2);
  assert.equal(visitOn("2027-01-15", saved(20, { history })).lanterns, 2);
  assert.equal(visitOn("2027-01-15", saved(20, { history, bossHistory: { "2027-01-08": true } })).lanterns, 3);
  assert.equal(visitOn("2026-12-26", saved(20, { history: classOn("2026-12-24") })).lanterns, 1);
  assert.deepEqual([0, 4, 5, 9, 10].map((n) => heartsFor({ armour: "none" }, n)), [5, 5, 6, 6, 7]);
  assert.equal(heartsFor({ armour: "iron" }, 10), 8);
});

test("a fight has 16 different characters in rounds of 6, 6 and 4, tricky ones included", () => {
  const f = newFight(saved(40, { answers: { [WORDS[39].id]: "00" } }), "2027-01-08");
  assert.equal(new Set(f.left.map((i) => i.id)).size, 16);
  assert.deepEqual([0, 1, 2].map((r) => f.left.filter((i) => roundOf(i) === r).length), [6, 6, 4]);
  assert.ok(f.left.some((i) => i.id === WORDS[39].id));
  assert.deepEqual(newFight(saved(3), "2027-01-08").left.map(roundOf), [0, 1, 2]);
});

test("missed characters come back, damage is kept, and Jin is paid once per character", () => {
  let p = saved(3), fight = newFight(p, "2027-01-08");
  const first = fight.left[0];
  fight.left = afterAnswer(afterAnswer(fight.left, false), true);
  assert.deepEqual(fight.left.at(-1), { ...first, again: true });
  let chi; ({ progress: p, chi } = saveFight(p, "2027-01-08", fight, [], 1));
  assert.deepEqual([chi, p.boss.left.length, p.boss.won, Object.keys(p.bossHistory).length], [20, 2, false, 0]);
  ({ progress: p, chi } = saveFight(p, "2027-01-09", { ...p.boss, left: [] }, [], 2));
  assert.deepEqual([chi, p.totalStars, p.boss.won, p.bossHistory], [140, 160, true, { "2027-01-09": true }]);
});

test("treasures come from medals, never Jin", () => {
  const medals = (n) => saved(3, { totalStars: 99999, bossHistory: Object.fromEntries(Array.from({ length: n }, (_, i) => [`d${i}`, true])) });
  assert.equal(owns(medals(2), "cape", "dragon"), false);
  assert.equal(wear(medals(3), "cape", "dragon").equipped.cape, "dragon");
  assert.equal(wear(medals(3), "weapon", "jade").equipped.weapon, "none");
  for (const t of TREASURES) assert.ok({ cape: CAPES, headband: HEADBANDS, weapon: WEAPONS }[t.slot][t.id]);
});

test("the demons take turns, each with its own kind of question", () => {
  assert.deepEqual(["2027-01-08", "2027-01-24", "2027-02-05", "2027-02-19", "2027-04-02", "2027-04-16"].map((d) => demonOn(d).id), ["king", "bull", "nian", "boy", "bone", "king"]);
  assert.deepEqual([nextFromBook("2027-01-22").day, nextFromBook("2027-04-02").day], ["2027-02-19", "2027-04-30"]);
  const start = { bull: "2027-01-22", boy: "2027-02-19", spider: "2027-03-05", gold: "2027-03-19", bone: "2027-04-02" };
  for (const d of DEMONS.filter((x) => x.mode)) assert.deepEqual([...new Set(newFight(saved(60), start[d.id]).left.map((i) => i.mode))], [d.mode]);
});

test("look-alikes are MOE characters, and a disguise always has one right answer", () => {
  const all = new Set(WORDS.map((w) => w.hanzi));
  for (const group of ALIKE) assert.ok([...group].length > 1 && [...group].every((c) => all.has(c)), group);
  const fight = newFight(saved(146), "2027-04-02").left.map((i) => WORDS.find((w) => w.id === i.id));
  assert.ok(fight.every((w) => alikeOf(w.hanzi).length), fight.map((w) => w.hanzi).join(""));
  for (const w of WORDS) {
    const { choices, answer } = makeQuestion(w, WORDS, "look"), sounds = choices.map((c) => WORDS.find((x) => x.hanzi === c).pinyin);
    assert.equal(new Set(choices).size, 3); assert.ok(choices.includes(answer)); assert.equal(sounds.filter((s) => s === w.pinyin).length, 1);
  }
});

test("only the Demon King takes the name he chose", () => {
  const p = saved(200), [a, b] = nameTiles(p);
  assert.equal(nameOf(DEMONS[0], p).en, "The Demon King");
  assert.equal(nameOf(DEMONS[0], { ...p, king: [a.id, b.id, a.id] }).zh, [a, b, a].map((w) => `${w.hanzi} ${w.pinyin}`).join("|"));
  assert.equal(nameOf(DEMONS[1], { ...p, king: [a.id] }).en, "Bull Demon King");
  assert.ok(nameTiles(saved(0)).length >= 6);
});
