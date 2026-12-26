import test from "node:test";
import assert from "node:assert/strict";
import { PETS } from "../art/pets.js";
import { PET_THINGS, PLACES, HITS, THING, bath, petRoom, thingArt, tidyRoom } from "../art/petroom.js";
import { FURNITURE } from "../art/furniture.js";
import { WORDS } from "../words.js";
import { chiLeft, defaultProgress } from "./rules.js";
import { ASKS, PARTS, THINGS, TIDY_JIN, askFor, bathRound, finishTidy, tidyRound } from "./petroom.js";

const D = "2027-01-04", all = { ...defaultProgress(), words: Object.fromEntries(WORDS.map((w) => [w.id, { level: 1, dueDate: D }])) };

test("tidying asks for three things in three places, and only one of the choices is right", () => {
  for (const p of [defaultProgress(), all]) for (let n = 0; n < 300; n++) {
    const round = tidyRound(p), goals = round.map((r) => r.place);
    assert.deepEqual([round.length, new Set(goals).size, new Set(round.map((r) => r.thing)).size], [3, 3, 3]);
    round.forEach(({ place, from }, i) => {
      assert.ok(from.includes(place) && from.length >= 2 && new Set(from).size === from.length);
      assert.ok(!from.some((q) => goals.slice(0, i).includes(q) || from.some((r) => ASKS[q].not?.includes(r))));
      if (p !== all) assert.ok("上下".includes(ASKS[place].word)); // no place word he has not learned
    });
  }
});

test("the first tidy each day pays, on top of the daily limit", () => {
  const { paid, progress: q } = finishTidy(all, D);
  assert.deepEqual([paid, q.totalStars, chiLeft(q, D)], [TIDY_JIN, TIDY_JIN, chiLeft(all, D)]);
  assert.deepEqual([finishTidy(q, D).paid, finishTidy(q, "2027-01-05").paid], [0, TIDY_JIN]);
});

test("everything it says and can have is in the MOE lists, and is drawn for every pet", () => {
  const said = [...Object.keys(THINGS).flatMap((thing) => Object.keys(ASKS).map((place) => askFor({ thing, place }))), ...Object.values(PARTS), ...PET_THINGS.map((f) => f.zh)].join("|");
  assert.deepEqual([...new Set(said.match(/[\u4e00-\u9fff]/g))].filter((c) => !WORDS.some((w) => w.hanzi === c)), []);
  assert.deepEqual([Object.keys(PLACES).sort(), Object.keys(THING).sort()], [Object.keys(ASKS).sort(), Object.keys(THINGS).sort()]);
  for (const spot of Object.keys(HITS)) assert.ok(PET_THINGS.filter((f) => f.spot === spot).length === 2 && !FURNITURE.some((f) => f.spot === spot));
  const art = [...PET_THINGS.map(thingArt), ...PET_THINGS.map((f) => petRoom({ [f.spot]: f.id })), ...Object.keys(PLACES).map((p) => tidyRoom({ [p]: "ball" }))];
  for (const p of PETS) { const parts = bathRound(p); assert.equal(parts.length, 3); art.push(bath(p.draw("idle"), { mud: parts, foam: parts[0], kind: p.id })); }
  for (const a of art) assert.ok(!/undefined|NaN/.test(a));
});
