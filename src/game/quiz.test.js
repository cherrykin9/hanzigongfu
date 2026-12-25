// npm test
import test from "node:test";
import assert from "node:assert/strict";
import { makeQuestion, gapQuestion, wordPool, ordersOf, sentenceRound, checkOrder } from "./quiz.js";
import { SENTENCES, READINGS } from "../sentences.js";
import { CHAPTERS, wordsIn, areaState } from "./areas.js";
import { WORDS, isP2, sayOf } from "../words.js";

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
    assert.equal(q.choices.filter((c) => sayOf(w).includes(c)).length, 1, w.hanzi);
    assert.equal(new Set(q.choices).size, 3, w.hanzi);
    assert.equal(WORDS.filter((x) => q.choices.includes(x.hanzi) && x.pinyin === w.pinyin && x.hanzi !== w.hanzi).length, 0, w.hanzi);
  }
});

test("near-synonyms are never offered against each other", () => {
  const w = (id, meaning) => ({ id, meaning, pinyin: id, hanzi: id, unit: "Lesson 1" });
  const q = makeQuestion(w("a", "dad"), [w("a", "dad"), w("b", "father"), w("c", "fish"), w("d", "rain")], "meaning");
  assert.ok(!q.choices.includes("father"));
});

test("a P1 character is never tested against P2 ones", () => {
  const p1 = new Set(WORDS.filter((w) => !isP2(w)).map((w) => w.hanzi));
  for (const w of WORDS.filter((x) => !isP2(x))) assert.ok(makeQuestion(w, WORDS, "sound").choices.every((c) => p1.has(c)));
});

test("the list has 364 P1 and 382 P2 characters, all different, each in its own example", () => {
  assert.deepEqual([WORDS.filter(isP2).length, WORDS.length], [382, 746]);
  assert.equal(new Set(WORDS.map((w) => w.hanzi)).size, 746);
  assert.equal(new Set(WORDS.map((w) => w.id)).size, 746);
  assert.ok(WORDS.every((w) => w.example.includes(w.hanzi)));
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

test("a gap hides the character everywhere and has one right answer", () => {
  for (const w of WORDS) {
    const q = gapQuestion(w, WORDS);
    assert.equal(new Set(q.choices).size, 3, w.hanzi);
    assert.ok(q.parts.length > 1 && !q.parts.join("").includes(w.hanzi), w.hanzi);
    assert.deepEqual(q.choices.filter((c) => w.example.includes(c)), [w.hanzi]);
    if (!isP2(w)) assert.ok(q.choices.every((c) => WORDS.some((x) => x.hanzi === c && !isP2(x))), w.hanzi);
  }
});

test("sentences: cut from the real examples, every order uses the same words, every word can be read", () => {
  const han = (s) => s.replace(/[^\u4e00-\u9fff]/g, "");
  for (const id of Object.keys(SENTENCES)) {
    const word = WORDS.find((w) => w.id === id), orders = ordersOf(word);
    assert.equal(orders[0].join(""), han(word.example), id);
    assert.ok(orders[0].length >= 3 && orders[0].length <= 7, id);
    for (const order of orders) assert.deepEqual([...order].sort(), [...orders[0]].sort(), id);
    for (const t of orders[0]) assert.equal(READINGS[t]?.split(" ").length, t.length, `${id} ${t}`);
  }
});

test("sentences: a miss keeps the right start in whichever order fits best", () => {
  const orders = ordersOf(WORDS.find((w) => w.id === "w309")); // 明天我去学校 / 我明天去学校
  assert.deepEqual(checkOrder(orders, ["我", "明天", "去", "学校"]), { right: 4, next: undefined });
  assert.deepEqual(checkOrder(orders, ["我", "明天", "学校", "去"]), { right: 2, next: "去" });
  assert.deepEqual(checkOrder(orders, ["去", "我", "明天", "学校"]), { right: 0, next: "明天" });
  const round = sentenceRound(WORDS);
  assert.equal(new Set(round.map((w) => w.example)).size, 4);
});
