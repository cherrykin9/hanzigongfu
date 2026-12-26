import test from "node:test";
import assert from "node:assert/strict";
import { combine, createSaver } from "./save.js";
import { defaultProgress } from "./game/rules.js";

const copy = (x) => JSON.parse(JSON.stringify(x));
const w = (level, dueDate = "2027-01-05") => ({ level, dueDate });
const make = (extra) => ({ ...defaultProgress(), ...extra });

// An online store with versions, like api/progress.js, that can be offline or lose an answer.
function store() {
  const s = { data: null, v: 0, down: false, loseAnswer: false, puts: 0, active: 0, most: 0 };
  const call = async (fn) => { s.active++; s.most = Math.max(s.most, s.active); await new Promise((r) => setTimeout(r, 2)); s.active--; if (s.down) throw new Error("offline"); return fn(); };
  const now = () => ({ data: copy(s.data), etag: s.v ? `v${s.v}` : null });
  s.online = {
    get: () => call(now),
    put: (data, etag) => { const body = copy(data); return call(() => {
      if (etag !== now().etag) return { conflict: true, ...now() };
      s.data = body; s.v++; s.puts++;
      if (s.loseAnswer) { s.loseAnswer = false; throw new Error("lost"); }
      return { etag: now().etag };
    }); },
  };
  return s;
}
function device(s, record = null) {
  const d = { record: copy(record), seen: null, status: null };
  d.open = () => { d.saver?.stop(); d.saver = createSaver({ device: { read: () => copy(d.record), write: (r) => { d.record = copy(r); } }, online: s.online, onProgress: (p) => { d.seen = p; }, onStatus: (x) => { d.status = x; } }); return d.saver.sync(true); };
  d.play = (change) => { d.saver.save(change(d.saver.progress() || defaultProgress())); return d.saver.sync(); };
  return d;
}
const chi = (n) => (p) => ({ ...p, totalStars: p.totalStars + n });

test("progress that was only ever on his iPad survives, and goes online", async () => {
  const s = store(), ipad = device(s, { progress: make({ words: { w1: w(3) }, totalStars: 500 }), base: null, sent: null });
  await ipad.open();
  assert.deepEqual([s.data.totalStars, s.data.words.w1.level, ipad.status.state], [500, 3, "online"]);
  const phone = device(s); await phone.open();
  assert.equal(phone.saver.progress().totalStars, 500);
  [ipad, phone].forEach((d) => d.saver.stop());
});

test("quick saves go one at a time and the last one wins", async () => {
  const s = store(), d = device(s); await d.open();
  for (let i = 0; i < 6; i++) d.play(chi(10));
  await d.saver.sync();
  assert.deepEqual([s.data.totalStars, s.most], [60, 1]);
  d.saver.stop();
});

test("two devices that both played keep everything, and both Jin", async () => {
  const s = store(), a = device(s), b = device(s);
  await a.open(); await a.play((p) => ({ ...p, words: { w1: w(2), w2: w(2) }, totalStars: 100 })); await b.open();
  await a.play((p) => ({ ...p, words: { ...p.words, w1: w(1) }, totalStars: 150, unlocked: { weapon: ["fan"] } }));
  await b.play((p) => ({ ...p, words: { ...p.words, w3: w(1) }, totalStars: 70, bossHistory: { "2027-01-08": true }, equipped: { ...p.equipped, cape: "red" } }));
  assert.equal(s.data.totalStars, 120);
  assert.deepEqual([s.data.words.w1.level, s.data.words.w2.level, s.data.words.w3.level], [1, 2, 1]);
  await a.saver.sync(true);
  assert.deepEqual([a.seen.totalStars, a.seen.unlocked.weapon, a.seen.equipped.cape, a.seen.bossHistory], [120, ["fan"], "red", { "2027-01-08": true }]);
  [a, b].forEach((d) => d.saver.stop());
});

test("playing with no internet is kept after closing the app, and sent later", async () => {
  const s = store(), d = device(s); await d.open(); await d.play(chi(50));
  s.down = true; await d.play(chi(30));
  assert.deepEqual([d.status.state, s.data.totalStars, d.record.progress.totalStars], ["device", 50, 80]);
  await d.open(); s.down = false; await d.open();
  assert.deepEqual([s.data.totalStars, d.status.state], [80, "online"]);
  d.saver.stop();
});

test("answers in class stay on the device until class ends, or until the app is opened again", async () => {
  const s = store(), ipad = device(s); await ipad.open(); await ipad.play(chi(10));
  const puts = s.puts;
  for (let i = 0; i < 5; i++) ipad.saver.save(chi(10)(ipad.saver.progress()), false);
  assert.deepEqual([ipad.record.progress.totalStars, s.puts], [60, puts]);
  await ipad.open(); // closed without ending the class
  assert.deepEqual([s.data.totalStars, s.puts], [60, puts + 1]);
  ipad.saver.stop();
});

test("a save whose answer got lost is not counted twice", async () => {
  const s = store(), d = device(s); await d.open(); await d.play(chi(50));
  s.loseAnswer = true; await d.play(chi(30));
  assert.equal(d.status.state, "device");
  await d.play(chi(5));
  assert.equal(s.data.totalStars, 85);
  await d.open();
  assert.equal(d.saver.progress().totalStars, 85);
  d.saver.stop();
});

test("a reset holds, even when another device still has the old progress", async () => {
  const s = store(), a = device(s), b = device(s);
  await a.open(); await a.play((p) => ({ ...p, words: { w1: w(4) }, totalStars: 900 })); await b.open();
  await a.play(() => make({ resetAt: 5 })); await b.play(chi(10));
  assert.deepEqual([s.data.words, s.data.totalStars, b.seen.totalStars], [{}, 0, 0]);
  [a, b].forEach((d) => d.saver.stop());
});

test("first time together, with nothing shared to compare, the better of each is kept", () => {
  const day = (reviewed) => [{ date: "2026-12-24", reviewed, correct: 1, learned: 0, chi: 9 }];
  const mine = make({ words: { w1: w(4), w2: w(1) }, totalStars: 300, history: day(8), belt: 1, streak: 2, lastActiveDate: "2026-12-24", boss: { visit: "a", left: [1] } });
  const theirs = make({ words: { w1: w(2), w3: w(1) }, totalStars: 200, history: day(5), belt: null, streak: 9, lastActiveDate: "2026-12-20", equipped: { ...defaultProgress().equipped, hair: "blue" } });
  for (const out of [combine(null, mine, theirs), combine(null, theirs, mine)]) {
    assert.deepEqual([out.words.w1.level, Object.keys(out.words).length, out.totalStars, out.history[0].reviewed, out.belt, out.streak, out.equipped.hair, out.boss.visit], [4, 3, 300, 8, 1, 2, "blue", "a"]);
  }
});

test("characters written on two devices are all kept, with the later day", () => {
  const base = make({ written: { a: "2027-01-01" } });
  const both = combine(base, make({ written: { a: "2027-01-02", b: "2027-01-02" } }), make({ written: { a: "2027-01-03", c: "2027-01-03" } }));
  assert.deepEqual(both.written, { a: "2027-01-03", b: "2027-01-02", c: "2027-01-03" });
});
