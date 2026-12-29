import { test } from "node:test";
import assert from "node:assert/strict";
import { loseHeart, heartsLeft, heartsAfter } from "./rest.js";
import { atTime, timeAt } from "../art/time.js";

test("hearts stay lost all day, whatever he plays, and come back with sleep or a new day", () => {
  let p = {};
  for (const id of ["a", "b", "a", "c", "d", "e"]) p = loseHeart(p, id, "2027-01-08");
  assert.deepEqual(p.hurt, { day: "2027-01-08", lost: 6, words: ["a", "c", "d", "e"] });
  assert.deepEqual([heartsLeft(p, 8, "2027-01-08"), heartsLeft(p, 3, "2027-01-08"), heartsLeft(p, 3, "2027-01-09"), heartsLeft({ ...p, hurt: null }, 3, "2027-01-08")], [2, 0, 3, 3]);
  assert.equal(loseHeart(p, "a", "2027-01-09").hurt.lost, 1);
  assert.deepEqual(loseHeart(p, undefined, "2027-01-08").hurt, { ...p.hurt, lost: 7 }); // a fall
});

test("the last dream fills the last heart", () => {
  for (const [from, max] of [[0, 3], [1, 3], [2, 8]]) for (const n of [1, 2, 3, 4]) {
    assert.equal(heartsAfter(from, max, 0, n), from);
    assert.equal(heartsAfter(from, max, n, n), max);
  }
});

test("sunset is six to seven, night is seven to six", () => {
  assert.deepEqual([5, 6, 17, 18, 19, 23, 0].map(timeAt), ["night", "day", "day", "sunset", "night", "night", "night"]);
});

test("night keeps a picture's shape and only changes its colours", () => {
  const art = '<path d="M0 0" fill="#FFF0CF" stroke="#43262B"/>', dark = atTime(art, "night");
  assert.equal(atTime(art, "day"), art);
  assert.notEqual(dark, art);
  assert.equal(dark.replace(/#[0-9a-f]{6}/gi, "#"), art.replace(/#[0-9a-f]{6}/gi, "#"));
});
