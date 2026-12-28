// What a tap means and how he gets there. `me` is { x, feet }; y grows downwards.
// A stage is a list of places to stand, [centre x, top, width], the ground included; one with a fourth number throws him up at that speed. A goal is { ledge, dx }: where on which one.
export const GROUND = 700, SPEED = 350, JUMP = 880, GRAVITY = 1900;
const UP = 190, OVERHEAD = 120; // he really rises 204

// how far along he can land on something this much higher (or lower, below 0)
const reach = (rise, jump = JUMP) => (SPEED * (jump + Math.sqrt(jump ** 2 - 2 * GRAVITY * rise))) / GRAVITY - 16;
// how high he gets from a ledge: a mushroom or a gust (a fourth number: its speed) throws him higher than a jump
export const jumpFrom = (ledge) => ledge?.[3] || JUMP;
const upFrom = (ledge) => (ledge[3] ? ledge[3] ** 2 / (2 * GRAVITY) - 14 : UP);
const within = (px, [x, , w], edge) => Math.min(Math.max(px, x - w / 2 + edge), x + w / 2 - edge);
const isOn = ([x, top, w], me) => Math.abs(me.feet - top) < 6 && Math.abs(me.x - x) < w / 2 + 18;
export const standingOn = (me, ledges) => ledges.findIndex((l) => isOn(l, me));

// where to step off a when b is right below it
const stepOff = (a, b, px) => (b[1] <= a[1] ? undefined : [-1, 1].map((s) => a[0] + s * (a[2] / 2 + 30)).filter((x) => within(x, b, 20) === x).sort((p, q) => Math.abs(p - px) - Math.abs(q - px))[0]);
const canHop = (a, b) => a !== b && a[1] - b[1] <= upFrom(a) && (stepOff(a, b, 0) !== undefined || (Math.abs(a[0] - b[0]) - (a[2] + b[2]) / 2 + 57 < reach(a[1] - b[1], jumpFrom(a)) && !(b[1] > a[1] && Math.abs(within(a[0], b, 35) - a[0]) < a[2] / 2 + 18)));

// the next ledge on the shortest way, nearest first
function nextLedge(from, to, me, ledges) {
  const steps = { [to]: 0 };
  for (const queue = [to]; queue.length; ) {
    const at = queue.shift();
    ledges.forEach((l, i) => { if (!(i in steps) && canHop(l, ledges[at])) { steps[i] = steps[at] + 1; queue.push(i); } });
  }
  return ledges.map((_, i) => i).filter((i) => steps[i] === steps[from] - 1 && canHop(ledges[from], ledges[i]))
    .sort((a, b) => Math.abs(within(me.x, ledges[a], 35) - me.x) - Math.abs(within(me.x, ledges[b], 35) - me.x))[0];
}

const nearest = (x, y, ledges) => ledges.map(([lx, top, w], i) => [Math.max(0, Math.abs(x - lx) - w / 2) + Math.abs(y - top) / 2, i]).sort((a, b) => a[0] - b[0])[0][1];
const goalAt = (ledge, x, ledges, more) => ({ ledge, dx: x - ledges[ledge][0], ...more });
// a finger held down leads him along, and down, but does not make him climb
export const steer = (finger, me, ledges) => goalAt(nearest(finger.x, Math.max(finger.y, me.feet), ledges), finger.x, ledges);

// foes: [{ x, top, alive }]
export function tapGoal(tap, me, foes, ledges) {
  const foe = foes.findIndex((f) => f.alive && Math.abs(tap.x - f.x) < 100 && tap.y > f.top - 230 && tap.y < f.top + 20);
  if (foe >= 0) return goalAt(standingOn({ x: foes[foe].x, feet: foes[foe].top }, ledges), foes[foe].x, ledges, { foe, picked: true });
  const ledge = ledges.findIndex(([x, top, w]) => top < GROUND && Math.abs(tap.x - x) < w / 2 && tap.y > top - 140 && tap.y < top + 70);
  if (ledge >= 0 && !isOn(ledges[ledge], me)) return goalAt(ledge, tap.x, ledges, { picked: true });
  const jump = tap.y < me.feet - OVERHEAD;
  return goalAt(nearest(tap.x, jump ? me.feet : tap.y, ledges), tap.x, ledges, { jump });
}

// Next move while standing: walk to x, or go for `land`, by a jump or by stepping off.
// Clouds move: ledges is where they are now, soon is where they will be when he lands, rest is their middle.
export function nextMove(goal, me, ledges, soon = ledges, rest = ledges) {
  const from = standingOn(me, ledges), x = ledges[goal.ledge][0] + goal.dx;
  if (from === goal.ledge || from < 0) return { x: within(x, ledges[goal.ledge], 10) };
  const here = ledges[from], next = nextLedge(from, goal.ledge, me, rest);
  if (next === undefined) return { x: within(x, here, 10) };
  const to = soon[next], land = (px) => ({ ledge: next, dx: px - to[0] }), off = stepOff(here, to, x);
  if (off !== undefined) return { x: here[3] ? me.x : off, land: land(off) };
  const px = within(me.x, to, 35), rise = me.feet - to[1], gap = Math.abs(here[0] - to[0]) - (here[2] + to[2]) / 2;
  // down over a small gap he just runs off: a jump could land him on something above it
  if (!here[3] && rise < 0 && gap + 10 < SPEED * Math.sqrt((-2 * rise) / GRAVITY)) return { x: px, land: land(px) };
  if (rise <= upFrom(here) && Math.abs(px - me.x) < reach(rise, jumpFrom(here))) return { x: px, land: land(px), jump: true };
  return { x: within(px, here, 10), wait: true };
}
