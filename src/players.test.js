import test from "node:test";
import assert from "node:assert/strict";
import { FIRST, codeOf, goneFrom, isFull, playersOf, setPlayer } from "./players.js";
import { combine } from "./save.js";
import { defaultProgress } from "./game/rules.js";
import { hero, STYLES, SKINS, EYES, HEADBANDS, HERO_POSES, OUTFITS, SHOES, TIES, HAIRS, EYE_SHAPES, BROW_IDS, MARKS, GLASS_SHAPES, FRAMES, CLIPS } from "./art/chars.js";

const his = { ...defaultProgress(), words: { w1: { level: 3, dueDate: "2027-01-05" } }, totalStars: 500 };
const names = (p) => playersOf(p).map((x) => x.name);

test("the first player keeps the family's own code, and a typed code (8 letters at most) never opens another's", () => {
  assert.equal(codeOf("K7P2XQ", FIRST), "K7P2XQ");
  assert.ok(codeOf("ABCD", "ab12cd").length > 8);
});

test("a game from before players has one, and adding or removing changes nothing else in it", () => {
  assert.equal(playersOf(his).length, 1);
  let p = setPlayer(setPlayer(his, FIRST, { name: "Ming" }), "a1", { name: "Mei" });
  assert.deepEqual(names(p), ["Ming", "Mei"]);
  p = setPlayer(p, "a1", { gone: true });
  assert.deepEqual([names(p), goneFrom(p).map((x) => x.name)], [["Ming"], ["Mei"]]);
  const { players, ...rest } = p;
  assert.deepEqual(rest, his);
  assert.ok(isFull(["a", "b", "c"].reduce((q, id) => setPlayer(q, id, { name: id }), his)));
});

test("players added on two devices are both kept, also when one of them was reset", () => {
  const a = setPlayer(his, "a1", { name: "Mei" }), b = setPlayer(his, "b2", { name: "Jun" });
  assert.deepEqual(names(combine(his, a, b)).slice(1).sort(), ["Jun", "Mei"]);
  const reset = { ...defaultProgress(), resetAt: 5, players: a.players };
  for (const both of [combine(his, reset, b), combine(his, b, reset)]) { assert.deepEqual(names(both).slice(1).sort(), ["Jun", "Mei"]); assert.equal(both.totalStars, 0); }
});

test("every look can be drawn", () => {
  for (const hairstyle of Object.keys(STYLES)) for (const headband of Object.keys(HEADBANDS)) for (const pose of HERO_POSES) assert.ok(!/undefined|NaN/.test(hero({ hairstyle, headband, pose, lashes: true, glasses: true })), hairstyle);
  const all = { outfit: OUTFITS, shoes: SHOES, tie: TIES, hair: HAIRS, frame: FRAMES, clip: CLIPS };
  for (const pose of [...HERO_POSES, "mabu", "pubu", "xiebu", "salute", "sit"]) {
    for (const [key, list] of Object.entries(all)) for (const id of Object.keys(list)) assert.ok(!/undefined|NaN|<!--/.test(hero({ [key]: id, pose, glasses: "star" })), key + id + pose);
  }
  for (const [key, list] of Object.entries({ eyeShape: EYE_SHAPES, brows: BROW_IDS, glasses: GLASS_SHAPES, marks: Object.keys(MARKS).map((m) => [m]) })) for (const id of list) assert.ok(!/undefined|NaN/.test(hero({ [key]: id })), key + id);
  for (const skin of Object.keys(SKINS)) for (const eyes of Object.keys(EYES)) assert.ok(!/undefined/.test(hero({ skin, eyes })));
});
