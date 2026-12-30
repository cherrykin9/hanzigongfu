import test from "node:test";
import assert from "node:assert/strict";
import { combine } from "../save.js";
import { addDays } from "../dates.js";
import { PICS } from "../art/told.js";
import { STORIES } from "../told.js";
import { WORDS } from "../words.js";
import { defaultProgress } from "./rules.js";
import { TOLD_JIN, heard, tellOn, tellPart } from "./telling.js";

const D = "2027-01-05", knows = (n, extra) => ({ ...defaultProgress(), words: Object.fromEntries(WORDS.slice(0, n).map((w) => [w.id, { level: 1, dueDate: "2030-01-01" }])), ...extra });
const hear = (p, day, pick = 0) => { const t = tellOn(p, day); return tellPart(p, day, t.id, t.part, pick); };

test("one part a day, one story after the other, and each pays once at its end", () => {
  let p = knows(300), paid = 0; const order = [];
  for (let i = 0; i < 14; i++) {
    const day = addDays(D, i * (i > 4 ? 3 : 1)), t = tellOn(p, day); // missed days lose nothing
    if (!t) { order.push("-"); continue; }
    order.push(t.id + t.part);
    const got = tellPart(p, day, t.id, t.part, i % 2);
    paid += got.paid; p = got.progress;
    assert.equal(tellOn(p, day), null);
    assert.equal(tellPart(p, day, t.id, t.part, 1).progress, p, "not twice");
  }
  assert.deepEqual(order, [..."012"].map((n) => "home" + n).concat([..."012"].map((n) => "bamboo" + n), [..."012"].map((n) => "sea" + n), [..."012"].map((n) => "cloud" + n), ["-", "-"]));
  assert.equal(paid, 4 * TOLD_JIN); assert.equal(p.totalStars, (knows(300).totalStars || 0) + paid);
});
test("what he picked is there the next day, and a friend who has not moved in tells nothing", () => {
  const p = hear(knows(5), D, 1).progress;
  assert.deepEqual(tellOn(p, addDays(D, 1)), { id: "home", part: 1, before: 1 });
  const done = hear(hear(p, addDays(D, 1)).progress, addDays(D, 2)).progress;
  assert.ok(heard(done, "home")); assert.equal(tellOn(done, addDays(D, 3)), null);
});
test("two devices: the furthest part counts, and the end is paid once", () => {
  const old = hear(hear(knows(300, { totalStars: 100 }), D).progress, addDays(D, 1)).progress, end = hear(old, addDays(D, 2)).progress;
  assert.equal(combine(old, end, end).totalStars, 100 + TOLD_JIN);
  for (const both of [combine(old, end, old), combine(old, old, end)]) { assert.ok(heard(both, "home")); assert.equal(both.totalStars, 100 + TOLD_JIN); }
});
test("every line has a picture and pinyin, and every character is in his lists", () => {
  const met = new Set(WORDS.map((w) => w.hanzi));
  for (const [id, s] of Object.entries(STORIES)) {
    assert.deepEqual(s.days.map((d) => [d.open.length, d.choices.length]), [[0, 2], [2, 2], [2, 0]], id);
    for (const l of s.days.flatMap((d) => [...d.open, ...d.lines, ...d.choices])) {
      assert.ok(PICS[l.at(-1)], l.at(-1));
      for (const p of l.filter((x) => x.includes("|")).join("|").split("|")) if (/[\u4e00-\u9fff]/.test(p)) assert.ok(/^. \S+$/.test(p) && met.has(p[0]), id + " " + p);
    }
  }
});
