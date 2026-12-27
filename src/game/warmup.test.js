import test from "node:test";
import assert from "node:assert/strict";
import { WUSHU, warmupDue, warmupRounds } from "./warmup.js";
import { hero } from "../art/chars.js";
import { strike } from "../art/strikes.js";

test("the warm-up comes once a day, not in the first class and not when it is off", () => {
  const p = { words: { w1: {} } }, day = "2027-01-05";
  assert.equal(warmupDue(p, day), true);
  assert.equal(warmupDue({ ...p, warmed: "2027-01-04" }, day), true);
  assert.equal(warmupDue({ ...p, warmed: day }, day), false);
  assert.equal(warmupDue({ ...p, noWarmup: true }, day), false);
  assert.equal(warmupDue({ words: {} }, day), false);
});

test("three different stances, each once among three different pictures", () => {
  for (let i = 0; i < 50; i++) {
    const rounds = warmupRounds();
    assert.equal(new Set(rounds.map((r) => r.stance.pose)).size, 3);
    for (const { stance, choices } of rounds) assert.ok(new Set(choices).size === 3 && choices.includes(stance));
  }
});

test("every stance and every moment of a strike draws cleanly", () => {
  for (const { pose } of WUSHU) assert.doesNotMatch(hero({ pose, weapon: "none" }), /undefined|NaN/);
  for (const weapon of ["staff", "sabre"]) for (let t = 0; t <= 1; t += 0.05) assert.doesNotMatch(strike({ weapon }, t), /undefined|NaN/);
});
