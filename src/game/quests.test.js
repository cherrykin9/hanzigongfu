import test from "node:test";
import assert from "node:assert/strict";
import { askersOn, questOn, VILLAGERS, KINDS, areaOf } from "./quests.js";
import { newDeck } from "./quiz.js";
import { GIFT_AT, PRESENTS, defaultProgress, owns, wear } from "./rules.js";
import { combine } from "../save.js";
import { addDays } from "../dates.js";
import { WORDS } from "../words.js";
import { FRIENDS, OUTFITS, HEADBANDS, CAPES, WEAPONS } from "../art/chars.js";

const TODAY = "2027-01-05";
const knows = (ids, extra) => ({ ...defaultProgress(), words: Object.fromEntries(ids.map((id) => [id, { level: 1, dueDate: "2030-01-01" }])), ...extra });
const ids = WORDS.map((w) => w.id);

test("one villager from an open place asks each day, until helped", () => {
  assert.equal(questOn(TODAY, knows(ids.slice(0, 2))), null);
  assert.equal(questOn(TODAY, knows(ids.slice(0, 5))).villager.id, "home");
  assert.equal(questOn(TODAY, knows(ids, { helped: { [TODAY]: "home" } })), null);
  for (const [n, open] of [[29, 1], [84, 2], [142, 3], [182, 4], [224, 5], [264, 6], [324, 7], [364, 8], [365, 9], [746, 16]]) {
    const seen = new Set(), p = knows(ids.slice(0, n));
    for (let d = 0; d < 4; d++) for (const v of askersOn(addDays(TODAY, d), p)) { const q = questOn(addDays(TODAY, d), p, v.id); assert.equal(q.villager, v); seen.add(v.id + q.kind); }
    assert.equal(seen.size, open * Object.keys(KINDS).length, `${n} characters`); // everyone asks for everything
  }
});

test("a villager who has given a present rests until everyone open has", () => {
  const days = (who, from) => Object.fromEntries(Array.from({ length: GIFT_AT }, (_, i) => [addDays(from, i), who]));
  const asked = (helped, n) => new Set(Array.from({ length: 40 }, (_, d) => questOn(addDays(TODAY, d), knows(ids.slice(0, n), { helped })).villager.id));
  assert.deepEqual(asked(days("home", "2026-11-01"), 84), new Set(["bamboo"]));
  assert.deepEqual(asked({ ...days("home", "2026-11-01"), ...days("bamboo", "2026-12-01") }, 84), new Set(["home", "bamboo"]));
});

test("the earliest unfinished friend asks if he does not choose, and only who is open and unfinished can be chosen", () => {
  const four = ["2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04"], p = knows(ids.slice(0, 470), { helped: Object.fromEntries(four.map((d) => [d, "bamboo"])) });
  assert.equal(questOn(TODAY, p).villager.id, "home"); assert.equal(questOn(TODAY, p, "bamboo").villager.id, "bamboo"); assert.equal(questOn(TODAY, p, "gold").villager.id, "home");
  const done = { ...p, helped: { ...p.helped, "2026-12-05": "bamboo" } };
  assert.ok(!askersOn(TODAY, done).some((v) => v.id === "bamboo")); assert.equal(questOn(TODAY, done, "bamboo").villager.id, "home");
  let q = p; for (let d = 0; d < 16; d++) { const day = addDays(TODAY, d); q = { ...q, helped: { ...q.helped, [day]: questOn(day, q).villager.id } }; }
  assert.equal(questOn(addDays(TODAY, 16), q).villager.id, "school"); // Book 1A is finished first
});

test("a present comes after five days of help, and every one is drawn", () => {
  const helped = (n) => ({ helped: Object.fromEntries(Array.from({ length: n }, (_, i) => [addDays(TODAY, i), "home"])) });
  assert.equal(owns(knows([], helped(GIFT_AT - 1)), "headband", "tiger"), false);
  assert.equal(wear(knows([], helped(GIFT_AT)), "headband", "tiger").equipped.headband, "tiger");
  assert.equal(owns(knows([], helped(9)), "outfit", "panda"), false);
  const drawn = { outfit: OUTFITS, headband: HEADBANDS, cape: CAPES, weapon: WEAPONS };
  for (const v of VILLAGERS) assert.ok(areaOf(v.id) && FRIENDS[v.id] && PRESENTS.some((p) => p.friend === v.id && drawn[p.slot][p.id]), v.id);
});

test("help on two devices is kept, and the same day counts once", () => {
  const base = knows([]), both = combine(base, knows([], { helped: { [TODAY]: "home" } }), knows([], { helped: { [TODAY]: "home", "2027-01-04": "sea" } }));
  assert.deepEqual(both.helped, { [TODAY]: "home", "2027-01-04": "sea" });
});

test("characters that still need dots, or are due, are asked first", () => {
  const progress = knows(ids.slice(0, 8)), due = new Set([ids[2], ids[5]]);
  for (const id of ids.slice(0, 8)) progress.words[id] = { level: 4, dueDate: "2030-01-01" };
  progress.words[ids[2]].level = 3; progress.words[ids[5]].dueDate = TODAY;
  const deck = newDeck(WORDS.slice(0, 8), progress, TODAY);
  assert.deepEqual(new Set([deck.pop().id, deck.pop().id]), due);
  assert.equal(deck.length, 6);
});
