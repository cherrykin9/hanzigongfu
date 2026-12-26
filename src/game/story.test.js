import { test } from "node:test";
import assert from "node:assert/strict";
import { STORY, placeOf, righted, nextScene, teaches, BOOK_DAY } from "./story.js";
import { readFileSync } from "node:fs";
import { NAMEABLE } from "./boss.js";
import { writeLevel } from "../write.js";
import { storyPicture } from "../art/story.js";
import { PETS } from "../art/pets.js";

test("every line of every scene has a picture and every scene has its place", () => {
  for (const s of STORY) {
    assert.ok(["win", "book"].includes(s.at) || placeOf(s), s.at);
    s.lines.forEach((_, i) => assert.match(storyPicture(s.at, i, { belt: "#fff", outfit: "blue", pet: { id: PETS[0].id } }), /^<svg/));
  }
});

test("each letter has one mistake, and the right character is among the three", () => {
  const letters = STORY.filter((s) => s.fix);
  assert.equal(letters.length, 4);
  for (const { fix } of letters) {
    const wrote = fix.text.split("|")[fix.wrong].split(" ")[0];
    assert.equal(new Set(fix.from).size, 3);
    assert.ok(fix.from.includes(fix.right) && !fix.from.includes(wrote) && fix.right !== wrote);
  }
  assert.deepEqual(letters.map((s) => righted(s.fix)), ["你们好！", "小心！", "我自己一个人。", "请，教我写字。"]);
});

test("he can teach the Demon King every character of the story, and the name he gave him", () => {
  const strokes = Object.fromEntries(["P1", "P2"].map((l) => [l, JSON.parse(readFileSync(new URL(`../../public/strokes/${l.toLowerCase()}.json`, import.meta.url)))]));
  const scenes = STORY.filter((s) => s.teach), spelt = (king) => scenes.map((s) => teaches(s, king).map((w) => w.hanzi).join(""));
  assert.deepEqual(spelt(undefined), ["我", "大王", "对", "学"]);
  assert.equal(spelt([NAMEABLE[1].id, NAMEABLE[9].id])[1], NAMEABLE[1].hanzi + NAMEABLE[9].hanzi);
  for (const w of [...scenes.flatMap((s) => teaches(s)), ...NAMEABLE]) if (writeLevel(w)) assert.ok(strokes[writeLevel(w)][w.hanzi]?.strokes.length, w.hanzi);
  for (const s of scenes.flatMap((x) => teaches(x))) assert.ok(writeLevel(s), s.hanzi);
});

test("the demons get out of the book after the Demon King's first visit, won or not", () => {
  const seen = { words: {}, story: { home: "2026-12-26" } };
  assert.equal(BOOK_DAY, "2027-01-11");
  assert.equal(nextScene(seen, "2027-01-10"), undefined);
  assert.equal(nextScene(seen, "2027-01-11").at, "book");
  assert.equal(nextScene({ ...seen, bossHistory: { "2027-01-09": true } }, "2027-01-10").at, "win");
  assert.equal(nextScene({ ...seen, bossHistory: { "2027-01-23": true }, story: { home: "x", book: "x" } }, "2027-01-24"), undefined);
});
