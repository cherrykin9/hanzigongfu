import test from "node:test";
import assert from "node:assert/strict";
import { HOMES } from "../art/homes.js";
import { combine } from "../save.js";
import { addDays } from "../dates.js";
import { WORDS } from "../words.js";
import { defaultProgress } from "./rules.js";
import { GIFTS, HOME_JIN, NOTES, SAY, SNACKS, callerOn, canVisit, greet, hidings, leave, offer, payHome, presentFor, yum } from "./visits.js";

const D = "2027-01-05", make = (extra) => ({ ...defaultProgress(), ...extra });

test("a friend's home opens after a day of help", () => {
  assert.ok(!canVisit(make(), "home"));
  const p = make({ helped: { [D]: "home" } });
  assert.ok(canVisit(p, "home") && !canVisit(p, "sea") && canVisit(make({ admin: true }), "sea"));
  assert.ok(!canVisit(make({ helped: { [D]: "market" } }), "market")); // no home drawn yet
});
test("three different places to hide, and what is said is from his lists", () => {
  for (const id in HOMES) { assert.equal(new Set(hidings(id)).size, 3); assert.ok(SNACKS[id]); }
  const known = new Set(WORDS.map((w) => w.hanzi));
  const all = [...Object.values(SAY), ...NOTES].map((l) => l[0]).concat(GIFTS.map((g) => g.zh), Object.keys(HOMES).flatMap((id) => [offer(id)[0], yum(id)[0]]), Object.values(HOMES).flatMap((h) => h.things.flatMap((t) => [t.zh, t.clue])));
  for (const line of all) for (const p of line.split("|")) if (/[一-鿿]/.test(p)) { assert.ok(known.has(p[0]), line); assert.match(p, /^. \S+$/, line); }
});
test("only the first visit of a day pays", () => {
  const a = payHome(make({ totalStars: 5 }), D);
  assert.deepEqual([a.paid, a.progress.totalStars], [HOME_JIN, 5 + HOME_JIN]);
  assert.equal(payHome(a.progress, D).paid, 0);
  assert.equal(payHome(a.progress, addDays(D, 1)).paid, HOME_JIN);
});
test("a friend he has helped drops by on some days, until thanked", () => {
  const days = Array.from({ length: 90 }, (_, i) => addDays(D, i)), p = make({ helped: { [D]: "home", "2027-01-04": "sea" } });
  assert.ok(days.every((d) => !callerOn(make(), d)));
  const calls = days.map((d) => callerOn(p, d)).filter(Boolean);
  assert.ok(calls.length > 15 && calls.length < 45);
  assert.deepEqual([...new Set(calls.map((c) => c.friend.id))].sort(), ["home", "sea"]);
  assert.ok(calls.every((c) => c.note !== 2)); // he has no pet
  const day = days.find((d) => callerOn(p, d));
  assert.equal(callerOn({ ...p, called: day }, day), null);
});
test("a present is seen once by the one it is for, one a day", () => {
  const mama = leave(make(), "first", D, "cake", 5), others = [{ id: "m", name: "Mama", progress: mama }], kid = make();
  assert.equal(leave(mama, "first", D, "sweet", 0), mama);
  const got = presentFor(kid, "first", others);
  assert.deepEqual([got.gift, got.note, got.from.id], ["cake", 5, "m"]);
  assert.equal(presentFor(kid, "someone", others), null);
  const seen = greet(kid, "m", got.day);
  assert.equal(presentFor(seen, "first", others), null);
  assert.ok(presentFor(seen, "first", [{ id: "m", progress: leave(mama, "first", addDays(D, 1), "sweet", 0) }]));
  assert.equal(presentFor(kid, "first", [{ id: "x", progress: null }, { id: "y", progress: make({ left: { first: { day: D, gift: "gone", note: 99 } } }) }]), null);
});
test("two devices: presents to different people are kept, and the later day counts", () => {
  const base = make({ left: { a: { day: D, gift: "cake", note: 0 } }, greeted: { a: D } }), next = addDays(D, 1);
  const both = combine(base, greet(leave(base, "b", next, "cake", 1), "a", next), greet(leave(base, "c", next, "sweet", 2), "a", addDays(D, 2)));
  assert.deepEqual(Object.keys(both.left).sort(), ["a", "b", "c"]);
  assert.equal(both.greeted.a, addDays(D, 2));
  assert.equal(combine(base, leave(base, "a", next, "cake", 1), leave(base, "a", addDays(D, 2), "sweet", 1)).left.a.day, addDays(D, 2));
});
