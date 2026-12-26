import { test } from "node:test";
import assert from "node:assert/strict";
import { dreamsOf, heartsAfter } from "./rest.js";
import { atTime, timeAt } from "../art/time.js";

test("each dream is a different missed character, and the last one fills the last heart", () => {
  assert.deepEqual(dreamsOf(["a", "b", "a"]), ["a", "b"]);
  assert.equal(dreamsOf(["a", "b", "c", "d", "e"]).length, 4);
  for (const hearts of [3, 4, 5, 8]) for (const n of [1, 2, 3, 4]) {
    assert.equal(heartsAfter(hearts, 0, n), 0);
    assert.equal(heartsAfter(hearts, n, n), hearts);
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
