import { test } from "node:test";
import assert from "node:assert/strict";
import { STORY, placeOf, righted } from "./story.js";
import { storyPicture } from "../art/story.js";
import { PETS } from "../art/pets.js";

test("every line of every scene has a picture and every scene has its place", () => {
  for (const s of STORY) {
    assert.ok(s.at === "win" || placeOf(s), s.at);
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
