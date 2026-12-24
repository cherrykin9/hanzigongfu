import test from "node:test";
import assert from "node:assert/strict";
import { GROUND, LEDGES, tapGoal, nextMove } from "./moves.js";

const me = { x: 600, feet: GROUND };
const foes = [{ x: 880, top: GROUND, alive: true }, { x: 1540, top: 415, alive: true }];

test("taps walk, jump, climb or chase", () => {
  assert.deepEqual(tapGoal({ x: 700, y: 690 }, me, foes), { x: 700, jump: false });
  assert.deepEqual(tapGoal({ x: 700, y: 400 }, me, foes), { x: 700, jump: true });
  assert.equal(tapGoal({ x: 1200, y: 550 }, me, foes).ledge, LEDGES[0]);
  assert.equal(tapGoal({ x: 900, y: 600 }, me, foes).foe, 0);
  assert.equal(tapGoal({ x: 900, y: 690 }, me, [{ ...foes[0], alive: false }]).foe, undefined);
  assert.deepEqual(tapGoal({ x: 1200, y: 540 }, { x: 1150, feet: 545 }, foes), { x: 1200, jump: false });
});

test("the high ledge is climbed by way of the lower one", () => {
  const goal = tapGoal({ x: 1540, y: 330 }, me, foes);
  assert.equal(goal.foe, 1);
  assert.deepEqual(nextMove(goal, me), { x: 1100, jump: false });
  assert.deepEqual(nextMove(goal, { x: 1000, feet: GROUND }), { x: 1100, jump: true });
  assert.deepEqual(nextMove(goal, { x: 1100, feet: 545 }), { x: 1390, jump: false });
  assert.deepEqual(nextMove(goal, { x: 1200, feet: 545 }), { x: 1390, jump: true });
  assert.deepEqual(nextMove(goal, { x: 1390, feet: 415 }), { x: 1540, jump: false });
});
