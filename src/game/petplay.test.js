import test from "node:test";
import assert from "node:assert/strict";
import { MEALS, feed, mealOf, mealsOn, tricksOf } from "./petplay.js";
import { foodArt } from "../art/food.js";
import { PETS } from "../art/pets.js";
import { addDays } from "../dates.js";
import { WORDS } from "../words.js";
import { GIFTS, defaultProgress, giftOn, openGift } from "./rules.js";
import { combine } from "../save.js";

test("every pet asks for three different things a day, each among three drawn foods", () => {
  for (const pet of PETS) for (let d = 0; d < 30; d++) {
    const day = addDays("2026-12-20", d), meals = Array.from({ length: MEALS }, (_, n) => mealOf(pet, day, n));
    assert.equal(new Set(meals.map((m) => m.want.id)).size, MEALS);
    for (const { want, from } of meals) {
      assert.ok(from.includes(want) && new Set(from).size === 3);
      for (const f of from) { assert.doesNotMatch(foodArt(f.id), /undefined/); assert.ok(pet.id !== "rabbit" || !["fish", "meat"].includes(f.id)); }
    }
  }
});

test("meals start again each day, and tricks come from characters he has met", () => {
  const p = feed(feed(defaultProgress(), "2027-01-01"), "2027-01-01");
  assert.deepEqual([mealsOn(p, "2027-01-01"), mealsOn(p, "2027-01-02")], [2, 0]);
  const sit = WORDS.find((w) => w.hanzi === "坐").id;
  assert.deepEqual(tricksOf({ words: { [sit]: { level: 1 } } }).filter((t) => t.known).map((t) => t.en), ["sit"]);
  const can = (id) => tricksOf({ words: {}, pet: { id } }).map((t) => t.en);
  assert.deepEqual(PETS.map((x) => x.id).filter((id) => can(id).includes("fly")), ["dragon", "bird"]);
  assert.ok(PETS.every((x) => can(x.id).includes("jump")));
});

test("one red packet a day, on top of the limit; a missed day loses nothing and day 8 starts again", () => {
  let p = defaultProgress(), day = "2027-01-01";
  for (let i = 0; i < 8; i++) {
    assert.equal(giftOn(p, day), i % 7);
    p = openGift(p, day);
    assert.equal(giftOn(p, day), null);
    assert.equal(openGift(p, day), p);
    day = addDays(day, i === 3 ? 5 : 1);
  }
  assert.equal(p.totalStars, GIFTS.reduce((a, b) => a + b) + GIFTS[0]);
  assert.equal(p.chiDay, undefined);
});

test("the same packet opened on two devices pays once", () => {
  const base = openGift(defaultProgress(), "2027-01-01"), mine = openGift(base, "2027-01-02"), theirs = openGift({ ...base, totalStars: base.totalStars + 30 }, "2027-01-02");
  assert.equal(combine(base, mine, theirs).totalStars, GIFTS[0] + 30 + GIFTS[1]);
  assert.equal(combine(base, mine, base).totalStars, GIFTS[0] + GIFTS[1]);
  assert.deepEqual(combine(base, mine, theirs).gift, { day: "2027-01-02", n: 2 });
});
