import test from "node:test";
import assert from "node:assert/strict";
import { combine } from "../save.js";
import { addDays } from "../dates.js";
import { WORDS } from "../words.js";
import { CHATS } from "./chats.js";
import { VILLAGERS } from "./quests.js";
import { defaultProgress } from "./rules.js";
import { BUILDINGS, ERRAND_JIN, GOODS, LOST, boughtAll, chatOn, errandsOn, listZh, livesHere, payErrand, streetOf, toRead } from "./village.js";

const D = "2027-01-05", knows = (n, extra) => ({ ...defaultProgress(), words: Object.fromEntries(WORDS.slice(0, n).map((w) => [w.id, { level: 1, dueDate: "2030-01-01" }])), ...extra });

test("friends move in as he learns, and everyone has a place of their own on the road", () => {
  assert.deepEqual(livesHere(knows(0)).map((v) => v.id), ["home"]);
  assert.equal(livesHere(knows(0, { admin: true })).length, VILLAGERS.length);
  for (const n of [0, 84, 364, WORDS.length]) {
    const p = knows(n), { places, people, width } = streetOf(p);
    assert.deepEqual(people.map((q) => q.id).sort(), livesHere(p).map((v) => v.id).sort());
    const spots = [...people.map((q) => [q.x - 88, q.x + 88]), ...places.map((b) => [b.x - BUILDINGS[b.id].w / 2, b.x + BUILDINGS[b.id].w / 2])].sort((a, b) => a[0] - b[0]);
    spots.forEach(([from], i) => assert.ok(from >= (i ? spots[i - 1][1] : 0)));
    assert.ok(spots.at(-1)[1] < width);
  }
});
test("the family house is there only with other players, and nothing is lost near it", () => {
  const p = knows(200), ids = (family) => streetOf(p, family).places.map((b) => b.id);
  assert.deepEqual(ids(true).filter((id) => id !== "family"), ids(false));
  assert.ok(ids(true).includes("family") && !ids(false).includes("family"));
  for (let d = 0; d < 90; d++) for (const e of errandsOn(addDays(D, d), p)) assert.notEqual(e.place, "family");
});
test("two different errands a day, asked by people who live there and never for themselves", () => {
  for (const n of [0, 60, 200, WORDS.length]) for (let d = 0, kinds = new Set(); d < 60; d++) {
    const p = knows(n), here = livesHere(p).map((v) => v.id), [a, b] = errandsOn(addDays(D, d), p);
    assert.notEqual(a.kind, b.kind);
    for (const e of [a, b]) { kinds.add(e.kind); assert.ok(here.includes(e.from) && here.includes(e.to)); assert.equal(e.kind === "deliver", e.to !== e.from); if (e.list) assert.ok(!/undefined/.test(listZh(e.list))); }
    if (d === 59) assert.equal(kinds.size, here.length > 1 ? 3 : 2);
  }
});
test("the shopping must match the list", () => {
  assert.ok(boughtAll({ egg: 3, fish: 1 }, { fish: 1, egg: 3 }));
  for (const bag of [{}, { egg: 3 }, { egg: 2, fish: 1 }, { egg: 3, fish: 1, milk: 1 }]) assert.ok(!boughtAll({ egg: 3, fish: 1 }, bag));
});
test("an errand pays once a day, on two devices too", () => {
  const base = knows(60, { totalStars: 100 }), one = payErrand(base, D, 0).progress, both = payErrand(one, D, 1).progress;
  assert.equal(both.totalStars, 100 + 2 * ERRAND_JIN);
  assert.equal(payErrand(both, D, 1).paid, 0);
  assert.equal(payErrand(both, addDays(D, 1), 1).paid, ERRAND_JIN);
  assert.equal(combine(base, one, payErrand(base, D, 0).progress).totalStars, 100 + ERRAND_JIN);
  const mixed = combine(base, one, payErrand(base, D, 1).progress);
  assert.deepEqual([mixed.totalStars, [...mixed.village.done].sort()], [100 + 2 * ERRAND_JIN, [0, 1]]);
  assert.equal(combine(one, both, one).totalStars, both.totalStars);
  assert.equal(combine(base, one, base).village.day, D);
});
test("everyone has two things to say, and the Chinese is from his lists with pinyin on each character", () => {
  const known = new Set(WORDS.map((w) => w.hanzi));
  for (const v of VILLAGERS) assert.equal(CHATS[v.id].length, 2);
  for (const c of Object.values(CHATS).flat()) { assert.equal(c.length, 10); assert.ok(c.every(Boolean)); }
  const zh = [...Object.values(CHATS).flat().flatMap((c) => c.filter((_, i) => i % 2 === 0)), ...Object.values(GOODS), ...Object.values(LOST), ...Object.values(BUILDINGS).map((b) => b.zh || "")];
  for (const p of zh.flatMap((t) => t.split("|"))) if (/[\u4e00-\u9fff]/.test(p)) { assert.match(p, /^. [a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+$/); assert.ok(known.has(p[0]) || p[0] === "妖", p); }
});
test("what they say changes, and only fits today", () => {
  const p = knows(60), seen = new Set([0, 1, 2, 3].map((n) => chatOn(D, p, "home", n, { time: "night" })[0]));
  assert.equal(seen.size, 3);
  for (let n = 0; n < 4; n++) assert.ok(!CHATS.pet.includes(chatOn(D, p, "home", n, { time: "day" })));
});
test("only characters he has not learned keep their pinyin", () => assert.equal(toRead("雨 yǔ|桥 qiáo|。", knows(10)), "雨|桥 qiáo|。"));
