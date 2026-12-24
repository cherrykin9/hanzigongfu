// node --test src/game/
import test from "node:test";
import assert from "node:assert/strict";
import { makeQuestion, wordPool } from "./quiz.js";

const words = [["1", "yī", "clothes"], ["2", "yī", "one"], ["3", "yú", "fish"], ["4", "yǔ", "rain"]]
  .map(([id, pinyin, meaning]) => ({ id, pinyin, meaning, unit: id === "4" ? "L2" : "L1" }));

test("one right answer, no duplicate choices", () => {
  for (let i = 0; i < 50; i++) {
    const q = makeQuestion(words[0], words, "pinyin");
    assert.equal(q.choices.length, 3);
    assert.equal(new Set(q.choices).size, 3);
    assert.ok(q.choices.includes("yī"));
  }
});

test("pool respects enabled lessons", () => {
  assert.deepEqual(wordPool(words, { words: {}, enabledUnits: ["L2"] }).map((w) => w.id), ["4"]);
  assert.equal(wordPool(words, { words: { 3: {} } })[0].id, "3");
});
