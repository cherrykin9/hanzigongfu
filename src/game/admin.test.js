import test from "node:test";
import assert from "node:assert/strict";
import { defaultProgress, owns, setAdmin, SHOP, TREASURES, PRESENTS, FESTIVE } from "./rules.js";
import { CHAPTERS, areaState } from "./areas.js";
import { WORDS } from "../words.js";
import { FURNITURE } from "../art/furniture.js";
import { isOut, ownsPiece, setOut } from "./room.js";
import { DEMONS, NIAN, demonOn, newFight, tryOut } from "./boss.js";
import { nextScene, STORY, sceneOpen } from "./story.js";

const ALL = [...SHOP.flatMap((s) => s.items.map((i) => [s.slot, i.id])), ...[...TREASURES, ...PRESENTS, ...FESTIVE].map((i) => [i.slot, i.id])];
const mine = { ...defaultProgress(), unlocked: { weapon: ["staff"] }, story: { home: "2027-01-01" } };

test("the admin has everything, and it is written down nowhere", () => {
  const on = setAdmin(mine, true);
  assert.ok(ALL.every(([slot, id]) => owns(on, slot, id)));
  assert.ok(FURNITURE.every((f) => ownsPiece(on, f)));
  assert.ok(CHAPTERS.flatMap((c) => c.areas).every((a) => areaState(WORDS, on, a).open));
  assert.ok(STORY.every((s) => sceneOpen(s, on)) && !nextScene(on, "2027-02-01")); // all in the storybook, none on the way to the map
  assert.deepEqual({ ...setAdmin(on, false), admin: undefined }, { ...mine, admin: undefined });
});

test("turned off, he keeps on only what is his", () => {
  const sofa = FURNITURE[0], on = setOut({ ...setAdmin(mine, true), equipped: { ...mine.equipped, weapon: "staff", cape: "dragon", armour: "gold" } }, sofa);
  assert.ok(isOut(on, sofa));
  const off = setAdmin(on, false);
  assert.deepEqual([off.equipped.weapon, off.equipped.cape, off.equipped.armour, isOut(off, sofa)], ["staff", "none", "none", false]);
});

test("any demon can be tried, even by someone who has learned nothing", () => {
  for (const d of [...DEMONS, NIAN]) {
    const visit = tryOut({ lanterns: 0 }, d);
    assert.equal(demonOn(visit.start).id, d.id);
    assert.equal(newFight(setAdmin(defaultProgress(), true), visit.start).total, 16);
  }
});
