// What a tap means and how he gets there. `me` is { x, feet }; y grows downwards.
export const GROUND = 700;
export const LEDGES = [[1180, 545, 230], [1520, 415, 330], [2060, 545, 230]]; // centre x, top, width
// a bit less than he can really jump: he rises 204 and lands about 240 away
const UP = 190, ACROSS = 225, OVERHEAD = 120;

const isOn = ([x, top, w], me) => Math.abs(me.feet - top) < 4 && Math.abs(me.x - x) < w / 2 + 18;

// foes: [{ x, top, alive }]
export function tapGoal(tap, me, foes) {
  const foe = foes.findIndex((f) => f.alive && Math.abs(tap.x - f.x) < 100 && tap.y > f.top - 230 && tap.y < f.top + 20);
  if (foe >= 0) return { x: foes[foe].x, foe, ledge: LEDGES.find((l) => l[1] === foes[foe].top) };
  const ledge = LEDGES.find((l) => Math.abs(tap.x - l[0]) < l[2] / 2 && tap.y > l[1] - 140 && tap.y < l[1] + 70);
  if (ledge && !isOn(ledge, me)) return { x: tap.x, ledge };
  return { x: tap.x, jump: tap.y < me.feet - OVERHEAD };
}

// Next move while standing: walk towards x, or jump to land on it. Ledges too high to reach are climbed by way of a lower one.
export function nextMove(goal, me) {
  if (!goal.ledge || isOn(goal.ledge, me)) return { x: goal.x, jump: false };
  let [x, top, w] = goal.ledge;
  if (me.feet - top > UP) [x, , w] = LEDGES.filter((l) => l[1] > top).sort((a, b) => Math.abs(a[0] - x) - Math.abs(b[0] - x))[0];
  const land = Math.min(Math.max(me.x, x - w / 2 + 35), x + w / 2 - 35);
  return { x: land, jump: Math.abs(land - me.x) < ACROSS };
}
