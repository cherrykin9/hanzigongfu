// Keeps the copy on this device and the one online in step. The device copy is always written first.
import { GIFTS, GOLD_JIN, loadSave, defaultProgress } from "./game/rules.js";
import { joinGoals } from "./game/goals.js";
import { daysOf } from "./game/spelling.js";
import { joinTold } from "./game/telling.js";
import { joinVillage } from "./game/village.js";

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const keysOf = (...objects) => [...new Set(objects.flatMap((o) => Object.keys(o || {})))];

// Combines two copies of his progress. `base` is the last copy both had, so only real changes count and Jin
// earned on both devices adds up. Without it (first time together) the larger number is kept.
export function combine(base, mine, theirs) {
  // a reset beats everything from before it, on any device
  if ((mine.resetAt || 0) !== (theirs.resetAt || 0)) {
    const [last, older] = (mine.resetAt || 0) > (theirs.resetAt || 0) ? [mine, theirs] : [theirs, mine];
    return older.players ? { ...last, players: { ...older.players, ...last.players } } : last; // the other players are not part of it
  }

  const old = base && (base.resetAt || 0) === (mine.resetAt || 0) ? base : null;
  const from = old || defaultProgress(); // a side that still has the starting value has not changed it
  const total = (was, a = 0, b = 0) => (old ? Math.max(0, a + b - (was || 0)) : Math.max(a, b));
  // the side that changed; if both did, `best` decides
  const pick = (was, a, b, best = () => a) => (b === undefined || same(b, was) ? a : a === undefined || same(a, was) ? b : best(a, b));
  const each = (key, best) => Object.fromEntries(keysOf(mine[key], theirs[key]).map((k) => [k, pick(from[key]?.[k], mine[key]?.[k], theirs[key]?.[k], best)]));
  const better = (a, b) => (a.level !== b.level ? (a.level > b.level ? a : b) : a.dueDate > b.dueDate ? a : b);

  const out = Object.fromEntries(keysOf(mine, theirs).map((k) => [k, pick(from[k], mine[k], theirs[k])]));
  out.words = each("words", better);
  out.answers = each("answers");
  out.equipped = each("equipped");
  out.room = each("room");
  if (mine.looks || theirs.looks) out.looks = each("looks");
  if (mine.spelt || theirs.spelt) out.spelt = each("spelt", daysOf);
  if (mine.spellDay && theirs.spellDay && mine.spellDay.day === theirs.spellDay.day) out.spellDay = { day: mine.spellDay.day, done: [...new Set([...mine.spellDay.done, ...theirs.spellDay.done])] };
  else if (mine.spellDay && theirs.spellDay) out.spellDay = mine.spellDay.day > theirs.spellDay.day ? mine.spellDay : theirs.spellDay;
  if (mine.players || theirs.players) out.players = each("players");
  out.written = each("written", (a, b) => (a > b ? a : b));
  out.story = each("story", (a, b) => (a > b ? a : b));
  for (const k of ["left", "greeted"]) if (mine[k] || theirs[k]) out[k] = each(k, (a, b) => ((a.day || a) > (b.day || b) ? a : b)); // the later day
  out.bossHistory = { ...theirs.bossHistory, ...mine.bossHistory };
  out.chests = { ...theirs.chests, ...mine.chests };
  if (mine.newyear || theirs.newyear) out.newyear = { ...theirs.newyear, ...mine.newyear };
  if (mine.books || theirs.books) out.books = { ...theirs.books, ...mine.books };
  if (mine.gates || theirs.gates) out.gates = { ...theirs.gates, ...mine.gates };
  if (mine.built || theirs.built) out.built = { ...theirs.built, ...mine.built };
  if (mine.jar || theirs.jar) out.jar = each("jar", (a, b) => (a.on !== b.on ? (a.on > b.on ? a : b) : a.due ? b : a));
  out.helped = { ...theirs.helped, ...mine.helped };
  out.unlocked = Object.fromEntries(keysOf(mine.unlocked, theirs.unlocked).map((slot) => [slot, [...new Set([...(theirs.unlocked?.[slot] || []), ...(mine.unlocked?.[slot] || [])])]]));
  out.totalStars = total(old?.totalStars, mine.totalStars, theirs.totalStars);
  // the same day's red packet opened on both: paid once
  const [g, h] = [mine.gift, theirs.gift];
  if (g && h) {
    out.gift = g.n >= h.n ? g : h;
    if (old && g.day === h.day && old.gift?.day !== g.day) out.totalStars = Math.max(0, out.totalStars - GIFTS[(Math.min(g.n, h.n) - 1) % GIFTS.length]);
  }
  // the same character mastered on both: paid once
  if (mine.gold || theirs.gold) {
    out.gold = { ...theirs.gold, ...mine.gold };
    const twice = old ? Object.keys(mine.gold || {}).filter((id) => mine.gold[id] && theirs.gold?.[id] && old.gold?.[id] === undefined).length : 0;
    out.totalStars = Math.max(0, out.totalStars - twice * GOLD_JIN);
  }
  Object.assign(out, joinGoals(old, mine, theirs, out));
  Object.assign(out, joinVillage(old, mine, theirs, out));
  Object.assign(out, joinTold(old, mine, theirs, out));
  out.belt = mine.belt == null || theirs.belt == null ? mine.belt ?? theirs.belt : Math.max(mine.belt, theirs.belt);

  const day = (p, date) => (p?.history || []).find((h) => h.date === date);
  out.history = [...new Set([...(mine.history || []), ...(theirs.history || [])].map((h) => h.date))].sort().map((date) => {
    const was = day(old, date), a = day(mine, date), b = day(theirs, date);
    return { date, ...Object.fromEntries(["reviewed", "correct", "learned", "chi", ...(a?.spelt || b?.spelt ? ["spelt"] : [])].map((k) => [k, total(was?.[k], a?.[k], b?.[k])])) };
  }).slice(-400);
  const [a, b] = [mine.chiDay, theirs.chiDay];
  if (a && b) out.chiDay = a.date !== b.date ? (a.date > b.date ? a : b) : { date: a.date, earned: total(old?.chiDay?.date === a.date ? old.chiDay.earned : 0, a.earned, b.earned) };
  const [last, other] = (mine.lastActiveDate || "") >= (theirs.lastActiveDate || "") ? [mine, theirs] : [theirs, mine];
  out.lastActiveDate = last.lastActiveDate;
  out.streak = last.lastActiveDate === other.lastActiveDate ? Math.max(last.streak, other.streak) : last.streak;
  out.boss = pick(old?.boss, mine.boss, theirs.boss, (x, y) => (x.visit !== y.visit ? (x.visit > y.visit ? x : y) : x.left.length <= y.left.length ? x : y));
  if (!out.boss) delete out.boss;
  return out;
}

const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
const RETRY_MS = 30000;

// device: { read(), write(record) }; online: { get(), put(progress, etag) }, both giving { data, etag, conflict }
// record: { progress, base: last copy known to be online, sent: id of the last save sent }
export function createSaver({ device, online, onProgress, onStatus }) {
  let record = device.read() || { progress: null, base: null, sent: null };
  // progress from before saves had ids still has to go online
  if (record.progress && !record.progress.saveId) record.progress = { ...record.progress, saveId: newId() };
  let etag, running = null, stopped = false, timer;
  const keep = (changes) => { record = { ...record, ...changes }; if (!stopped) device.write(record); }; // stopped: the same copy may be open again elsewhere
  const waiting = () => record.progress && record.progress.saveId !== record.base?.saveId;

  function takeIn({ data, etag: version }) {
    etag = version;
    if (!data) return keep({ base: null });
    const theirs = loadSave(data), mine = record.progress;
    // our own save, whose answer got lost on the way: nothing to combine, or its Jin would count twice.
    // shortcut: if another device saved on top of it in between, that Jin does; upgrade if it ever shows
    const base = theirs.saveId && theirs.saveId === record.sent ? theirs : record.base;
    if (!mine || mine.saveId === theirs.saveId || (base && mine.saveId === base.saveId)) keep({ progress: theirs, base: theirs });
    else {
      const { saveId, ...both } = combine(base, mine, theirs);
      keep({ progress: { ...both, saveId: newId() }, base: theirs });
    }
    if (!stopped) onProgress(record.progress);
  }

  async function run(look) {
    clearTimeout(timer);
    try {
      if (look || etag === undefined) takeIn(await online.get());
      while (waiting() && !stopped) {
        onStatus({ state: "saving" });
        const sending = record.progress;
        keep({ sent: sending.saveId });
        const answer = await online.put(sending, etag);
        if (answer.conflict) takeIn(answer);
        else { etag = answer.etag; keep({ base: sending }); }
      }
      onStatus({ state: "online", at: Date.now() });
    } catch (e) {
      etag = undefined; // the save may have arrived all the same, so look before sending again
      onStatus({ state: "device", why: e.message });
      if (!stopped) timer = setTimeout(sync, RETRY_MS);
    }
  }
  // One at a time; a save made while one is running is picked up by its loop. look: also check for newer progress online.
  function sync(look = false) {
    if (stopped) return Promise.resolve();
    running ||= run(look).finally(() => { running = null; });
    return running;
  }

  return {
    progress: () => record.progress,
    sync,
    // send: false keeps it on this device until the next save or sync
    save(progress, send = true) {
      keep({ progress: { ...progress, saveId: newId() } });
      if (send) sync();
      return record.progress;
    },
    stop() { stopped = true; clearTimeout(timer); },
  };
}
