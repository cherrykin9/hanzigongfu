import test from "node:test";
import assert from "node:assert/strict";
import { FURNITURE, SPOTS, livingRoom, pieceArt } from "../art/furniture.js";
import { buyPiece, isOut, outIn, ownsPiece, setOut } from "./room.js";
import { defaultProgress } from "./rules.js";
import { combine } from "../save.js";

const [red, tiger] = FURNITURE.filter((f) => f.spot === "sofa"), rich = { ...defaultProgress(), totalStars: 6000 };

test("a piece is paid for once, needs enough Jin, and goes into the room", () => {
  const p = buyPiece(rich, red);
  assert.deepEqual([p.totalStars, isOut(p, red)], [6000 - red.cost, true]);
  assert.equal(buyPiece(p, red), p);
  const poor = { ...rich, totalStars: red.cost - 1 };
  assert.equal(buyPiece(poor, red), poor);
  assert.equal(setOut(rich, red), rich); // not his
});

test("one piece a place: he keeps both and swaps them, or puts them away", () => {
  const both = buyPiece(buyPiece(rich, red), tiger);
  assert.deepEqual(outIn(both), [tiger]);
  assert.ok(ownsPiece(both, red));
  assert.deepEqual(outIn(setOut(both, red)), [red]);
  assert.deepEqual(outIn(setOut(both, tiger, false)), []);
});

test("furniture bought on two devices is all kept, and all paid for", () => {
  const lamp = FURNITURE.find((f) => f.spot === "lamp"), both = combine(rich, buyPiece(rich, red), buyPiece(rich, lamp));
  assert.deepEqual(outIn(both).map((f) => f.spot).sort(), ["lamp", "sofa"]);
  assert.ok(ownsPiece(both, red) && ownsPiece(both, lamp));
  assert.equal(both.totalStars, 6000 - red.cost - lamp.cost);
});

test("two pieces for each place, all drawn", () => {
  for (const spot of Object.keys(SPOTS)) assert.equal(FURNITURE.filter((f) => f.spot === spot).length, 2, spot);
  for (const f of FURNITURE) { assert.match(pieceArt(f), /^<svg/); assert.match(livingRoom({ [f.spot]: f.id }), /^<svg/); }
});
