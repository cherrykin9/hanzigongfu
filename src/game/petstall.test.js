import test from "node:test";
import assert from "node:assert/strict";
import { PETS, petOf } from "../art/pets.js";
import { combine } from "../save.js";
import { WORDS } from "../words.js";
import { SHELVES, buyForPet, namesFor, ownsIt, petOn, putOn } from "./petstall.js";
import { defaultProgress } from "./rules.js";

const kid = (extra) => ({ ...defaultProgress(), pet: { id: "cat", from: 0, size: 0 }, totalStars: 2000, ...extra }), item = (id) => Object.values(SHELVES).flat().find((t) => t.id === id);

test("he can read every name, and the choices hold it once among three different ones", () => {
  const met = new Set(WORDS.map((w) => w.hanzi));
  for (const t of Object.values(SHELVES).flat()) {
    for (const p of t.zh.split("|")) assert.ok(/^. \S+$/.test(p) && met.has(p[0]), t.zh);
    const names = namesFor(t);
    assert.equal(new Set(names.map((n) => n.zh)).size, 3, t.id); assert.ok(names.includes(t));
  }
  assert.ok(new Set(SHELVES.wear.map((t) => namesFor(t).indexOf(t))).size > 1);
});
test("clothes are paid once, put on, and taken off; a treat is paid each time; no Jin, no sale", () => {
  const p = buyForPet(kid(), item("wushu"));
  assert.equal(p.totalStars, 500); assert.deepEqual(petOn(p).worn, { body: "wushu" });
  assert.equal(buyForPet(p, item("wushu")), p); assert.equal(buyForPet(p, item("scarf")), p); assert.equal(putOn(p, item("scarf")), p);
  assert.deepEqual(petOn(putOn(p, item("wushu"), false)).worn, {});
  assert.equal(buyForPet(buyForPet(p, item("bun")), item("bun")).totalStars, 460);
  assert.ok(ownsIt(buyForPet(kid(), SHELVES.room[0]), SHELVES.room[0]));
});
test("the admin player tries everything for nothing, and it is off again after", () => {
  const p = putOn(kid({ admin: true }), item("bag"));
  assert.deepEqual(petOn(p).worn, { back: "bag" }); assert.deepEqual(petOn({ ...p, admin: false }).worn, {}); assert.equal(buyForPet(p, item("cake")).totalStars, 2000);
});
test("every pet shows each thing, and two devices keep what both bought", () => {
  for (const { id } of PETS) for (const w of SHELVES.wear) for (const mood of ["idle", "happy", "asleep"]) assert.ok(petOf({ id, worn: { [w.slot]: w.id } }).draw(mood).length > petOf({ id }).draw(mood).length + 80, id + w.id);
  const old = kid(), both = combine(old, buyForPet(old, item("leaf")), buyForPet(old, item("scarf")));
  assert.equal(both.totalStars, 1000); assert.ok(ownsIt(both, item("leaf")) && ownsIt(both, item("scarf")));
});
