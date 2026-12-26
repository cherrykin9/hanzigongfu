import test from "node:test";
import assert from "node:assert/strict";
import { TALES } from "./tales.js";
import { WORDS } from "./words.js";

test("the books use only MOE characters, and P1 books only P1 ones", () => {
  const unit = new Map(WORDS.map((w) => [w.hanzi, w.unit]));
  for (const t of TALES) {
    const all = [t.zh, ...t.pages.map((p) => p.zh), ...t.asks.flatMap((a) => [a.zh, ...a.choices])].join("|");
    const bad = [...new Set(all.match(/[\u4e00-\u9fff]/g))].filter((c) => !unit.has(c) || (t.level === "P1" && unit.get(c).startsWith("P2")));
    assert.deepEqual(bad, [], t.en);
    for (const x of all.split("|")) assert.match(x, /^([\u4e00-\u9fff] [a-zāáǎàēéěèīíǐìōóǒòūúǔùü]+|[，。：？！“”‘’/])$/, x);
    for (const a of t.asks) assert.equal(new Set(a.choices).size, 3);
  }
});
