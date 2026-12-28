import test from "node:test";
import assert from "node:assert/strict";
import { GROUND, SPEED, GRAVITY, jumpFrom, tapGoal, nextMove, standingOn } from "./moves.js";
import { PATHS, WIDTH, END, pathOf, ledgesAt } from "./paths.js";
import { CHAPTERS } from "./areas.js";

const HOME = ledgesAt(PATHS.home[0]); // 0 ground, 1 low roof, 2 high roof, 3 low roof
const me = { x: 600, feet: GROUND };
const foes = [{ x: 880, top: GROUND, alive: true }, { x: 1540, top: 415, alive: true }];
const goal = (...a) => { const g = tapGoal(...a, HOME); return { ...g, x: HOME[g.ledge][0] + g.dx }; };

test("taps walk, jump, climb or chase", () => {
  const walk = goal({ x: 700, y: 690 }, me, foes), hop = goal({ x: 700, y: 400 }, me, foes);
  assert.deepEqual([walk.ledge, walk.x, walk.jump], [0, 700, false]);
  assert.deepEqual([hop.ledge, hop.x, hop.jump], [0, 700, true]);
  assert.equal(goal({ x: 1200, y: 550 }, me, foes).ledge, 1);
  assert.equal(goal({ x: 900, y: 600 }, me, foes).foe, 0);
  assert.equal(goal({ x: 900, y: 690 }, me, [{ ...foes[0], alive: false }]).foe, undefined);
  assert.equal(goal({ x: 1200, y: 540 }, { x: 1150, feet: 545 }, foes).jump, false);
});

test("the high ledge is climbed by way of the lower one", () => {
  const g = tapGoal({ x: 1540, y: 330 }, me, foes, HOME), move = (at) => nextMove(g, at, HOME);
  assert.equal(g.foe, 1);
  assert.deepEqual([move(me).x, move(me).jump], [1100, undefined]);
  assert.deepEqual([move({ x: 1000, feet: GROUND }).x, move({ x: 1000, feet: GROUND }).jump], [1100, true]);
  assert.equal(move({ x: 1200, feet: 545 }).jump, true);
  assert.deepEqual(move({ x: 1390, feet: 415 }), { x: 1540 });
});

test("a tap between two lily pads means the nearer one", () => {
  const pads = ledgesAt(PATHS.flower[0]);
  assert.equal(tapGoal({ x: 1010, y: 750 }, { x: 880, feet: 690 }, [], pads).ledge, standingOn({ x: 880, feet: 690 }, pads));
});

// Walks him to a spot with the same speeds as the game; returns the seconds it took, or "fell" or "stuck".
function travel(path, from, [x, top], start) {
  const DT = 1 / 60, rest = ledgesAt(path);
  const ledge = standingOn({ x, feet: top }, rest), to = { ledge, dx: x - rest[ledge][0] };
  let me = { ...from }, vy = 0, land = null;
  for (let t = 0; t < 40; t += DT) {
    const ms = start + t * 1000, now = ledgesAt(path, ms), was = ledgesAt(path, ms - DT * 1000), on = vy === 0 ? standingOn(me, was) : -1;
    if (on >= 0) {
      me = { x: me.x + now[on][0] - was[on][0], feet: now[on][1] }; // carried along
      if (on === ledge && Math.abs(me.x - now[ledge][0] - to.dx) < 12) return t;
      const move = nextMove(to, me, now, ledgesAt(path, ms + 650), rest);
      land = move.land || null;
      if (move.jump || now[on][3]) vy = -jumpFrom(now[on]);
      const dx = move.x - me.x;
      me.x += Math.sign(dx) * Math.min(Math.abs(dx), SPEED * DT);
      if (vy === 0 && standingOn(me, now) < 0) vy = 1;
    } else {
      const dx = (land ? now[land.ledge][0] + land.dx : me.x) - me.x, before = me.feet;
      me.x += Math.sign(dx) * Math.min(Math.abs(dx), SPEED * DT);
      vy += GRAVITY * DT; me.feet += vy * DT;
      const hit = vy > 0 ? now.findIndex((l, i) => before <= was[i][1] + 2 && me.feet >= l[1] && Math.abs(me.x - l[0]) < l[2] / 2 + 18) : -1;
      if (hit >= 0) { me.feet = now[hit][1]; vy = 0; }
      if (me.feet > GROUND + 60) return "fell";
    }
  }
  return "stuck";
}

const STAGES = CHAPTERS.flatMap((c) => c.areas).flatMap((area) => [0, 1, 2, 3].map((turn) => [`${area.id} ${turn}`, pathOf(area, turn)]));

test("every monster, chest and far end can be reached in every place, there and back", () => {
  for (const [name, path] of STAGES) {
    const spots = [...path.foes, path.chest, [END, GROUND]];
    for (const start of [0, 1500, 3000, 4500]) {
      for (const spot of spots) for (const [a, b] of [[[200, GROUND], spot], [spot, [200, GROUND]]]) {
        const took = travel(path, { x: a[0], feet: a[1] }, b, start);
        assert.ok(took < 30, `${name} ${a} to ${b} at ${start}: ${took}`);
      }
    }
  }
});

test("both ends have ground, and foes and the chest stand on something that keeps still", () => {
  for (const [name, path] of STAGES) {
    const rest = ledgesAt(path);
    for (const [x, top] of [...path.foes, path.chest]) {
      const at = standingOn({ x, feet: top }, rest);
      assert.ok(at >= 0 && !path.ledges[at - (rest.length - path.ledges.length)]?.[3], `${name} ${x}`);
    }
    assert.ok((path.gaps || []).every(([a, b]) => a >= 600 && b <= WIDTH - 600), name);
    assert.ok(path.foes.every((f, i) => f[0] > (path.foes[i - 1]?.[0] ?? 550)), `${name} in order, away from the start`);
  }
});
