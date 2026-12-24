// npm test
import test from "node:test";
import assert from "node:assert/strict";
import { makeQuestion, wordPool } from "./quiz.js";
import { CHAPTERS, wordsIn, areaState } from "./areas.js";
import { WORDS } from "../words.js";

test("every character gets three different choices including the answer", () => {
  for (const w of WORDS) for (const mode of ["meaning", "pinyin"]) {
    const q = makeQuestion(w, WORDS, mode);
    assert.equal(new Set(q.choices).size, 3, w.hanzi);
    assert.ok(q.choices.includes(q.answer));
    assert.ok(q.choices.every((c) => c && !/[\u4e00-\u9fff]/.test(c)), `${w.hanzi}: ${q.choices}`);
  }
});

test("listening questions never offer a character that sounds the same", () => {
  for (const w of WORDS) {
    const q = makeQuestion(w, WORDS, "sound");
    assert.equal(new Set(q.choices).size, 3, w.hanzi);
    assert.equal(WORDS.filter((x) => q.choices.includes(x.hanzi) && x.pinyin === w.pinyin && x.hanzi !== w.hanzi).length, 0, w.hanzi);
  }
});

test("near-synonyms are never offered against each other", () => {
  const w = (id, meaning) => ({ id, meaning, pinyin: id });
  const q = makeQuestion(w("a", "dad"), [w("a", "dad"), w("b", "father"), w("c", "fish"), w("d", "rain")], "meaning");
  assert.ok(!q.choices.includes("father"));
});

test("areas cover every character exactly once", () => {
  const seen = CHAPTERS.flatMap((c) => c.areas).flatMap((a) => wordsIn(WORDS, a));
  assert.equal(seen.length, WORDS.length);
  assert.equal(new Set(seen).size, WORDS.length);
});

test("monsters ask learned characters only, once there are any", () => {
  const [home, bamboo] = CHAPTERS[0].areas, here = wordsIn(WORDS, bamboo);
  const words = { [WORDS[0].id]: {}, [here[0].id]: {} };
  assert.ok(wordPool(here, WORDS, { words }).every((w) => words[w.id]));
  assert.ok(wordPool(wordsIn(WORDS, home), WORDS, { words: {} }).length > 0);
  assert.equal(areaState(WORDS, { words }, bamboo).open, true);
  assert.equal(areaState(WORDS, { words: {} }, bamboo).open, false);
});
