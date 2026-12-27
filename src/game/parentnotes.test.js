import test from "node:test";
import assert from "node:assert/strict";
import { summaryOf, tipsOf, when } from "./parentnotes.js";
import { defaultProgress } from "./rules.js";
import { LISTS } from "../lists.js";
import { schoolTest, spellingOn, LONGEST, MOST_WORDS, readyOf, nextGo, spelled } from "./spelling.js";

const D = "2027-01-05", h = (date, x = {}) => ({ date, reviewed: 10, correct: 8, learned: 2, chi: 0, ...x }), ids = (p, ...a) => tipsOf(p, D, ...a).map((t) => t.id);
const lists = [{ day: "2027-01-08", words: [["朋友", "péng you", "friend"], ["汽车", "qì chē"]] }, { day: "2027-01-22", words: [["太阳", "tài yáng"]] }];

test("the summary of the week reads right", () => {
  const p = { ...defaultProgress(), history: [h("2026-12-29"), h("2027-01-04"), h("2027-01-05", { learned: 1 })] };
  assert.equal(summaryOf(p, D), "He practised on 2 of the last 7 days, learned 3 new characters and got 80% of reviews right.");
  assert.equal(summaryOf({ ...p, history: [], hero: { girl: true } }, D), "She has not been to class in the last 7 days.");
  assert.equal(summaryOf({ ...p, spelling: { from: D, day: "2027-01-08", words: [{ zh: "朋友" }] }, spelt: { 朋友: [D, "2027-01-06"] } }, D, "Mei").split(". ")[1], "His spelling test is on Friday: 1 of 1 word is ready.");
  assert.deepEqual([D, "2027-01-06", "2027-01-11", "2027-01-12"].map((d) => when(d, D)), ["today", "tomorrow", "on Monday", "on 12 Jan"]);
});

test("ways to help: only what is needed, three at most", () => {
  assert.deepEqual(ids(defaultProgress()), []);
  const p = { ...defaultProgress(), history: [h("2026-12-20")], words: { w1: { level: 1, dueDate: "2027-02-01" } }, answers: { w1: "0100" } };
  assert.deepEqual(ids(p), ["class", "p2", "tricky"]);
  assert.deepEqual(ids({ ...p, newFrom: "P2" }), ["class", "tricky"]);
  assert.deepEqual(ids({ ...p, spelling: { from: D, day: D, words: [{ zh: "朋友" }] } }, true), ["settings", "class", "spelling"]);
});

test("school lists follow each other, a parent's own test goes first, and other players are left out", () => {
  const p = defaultProgress(), on = (day, x = {}) => spellingOn({ ...p, ...x }, day, lists);
  assert.deepEqual([on("2027-01-05").day, on("2027-01-08").day, on("2027-01-09").day, on("2027-01-23")], ["2027-01-08", "2027-01-08", "2027-01-22", null]);
  assert.equal(on("2027-01-09").from, "2027-01-09");
  assert.equal(on(D, { sibling: true }), null);
  const spelling = { from: D, day: "2027-01-12", words: [{ zh: "送", pinyin: "sòng", en: "" }] };
  assert.deepEqual([on(D, { spelling }).words[0].zh, on("2027-01-13", { spelling }).day], ["送", "2027-01-22"]);
  const once = spelled(p, D, "朋友", true).progress;
  assert.equal(readyOf(once, "朋友", schoolTest(D, lists)), 1);
  assert.deepEqual(nextGo(once, D, lists).map((w) => w.zh), ["汽车"]);
});

test("the typed school lists can be used as they are", () => {
  LISTS.forEach(({ day, words }, i) => {
    assert.match(day, /^20\d\d-\d\d-\d\d$/);
    assert.ok(!i || day > LISTS[i - 1].day, day);
    assert.ok(words.length > 0 && words.length <= MOST_WORDS, day);
    for (const [zh, pinyin] of words) assert.ok(/^\p{Script=Han}+$/u.test(zh) && [...zh].length <= LONGEST && pinyin, zh);
  });
});
