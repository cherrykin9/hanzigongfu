// The workshop (拼字): what he builds, the stones to choose from, and the families the characters belong to.
// progress.built = word id -> day first built, progress.pinDay = last day a round was paid
import { WORDS } from "../words.js";
import { FAMILIES, SPLITS } from "../parts.js";
import { shuffle } from "./quiz.js";
import { isEnabled, trickyWords } from "./rules.js";

export const ROUND = 5, STONES = 5, PIN_JIN = 30; // the Jin is on top of the daily limit, once a day
const TRICKY = 2;
// parts that look too much the same to be offered together
const ALIKE = ["土士", "夂攵又", "疋足", "己巳", "人入八", "礻衤", "大犬", "千干", "末未", "木禾", "艮良", "王玉主", "矢失", "日白目", "力刀", "舌古", "刂丩", "亠宀冖", "厂广户", "口囗"];
export const alike = (a, b) => a === b || ALIKE.some((g) => g.includes(a) && g.includes(b));
const partsOf = (w) => SPLITS[w.hanzi].parts;

export const buildable = (progress) => WORDS.filter((w) => SPLITS[w.hanzi] && progress.words?.[w.id] && isEnabled(w, progress.enabledUnits));
export const ready = (progress) => buildable(progress).length >= ROUND;

// two characters with one part the same, in the same place: [the one shown, the one to make, which part changes]
function swapOf(pool, goals) {
  for (const to of goals) for (const k of shuffle([0, 1])) {
    const from = pool.find((w) => !goals.includes(w) && SPLITS[w.hanzi].way === SPLITS[to.hanzi].way && partsOf(w)[1 - k] === partsOf(to)[1 - k] && !alike(partsOf(w)[k], partsOf(to)[k]));
    if (from) return [from, to, k];
  }
}
// stones: { part, word, k }, drawn as part k of that word. need: the parts still to come
function stonesFor(word, need, pool, not = []) {
  const goal = partsOf(word), out = need.map((k) => ({ part: goal[k], word, k }));
  const fits = (s) => !goal.some((p) => alike(p, s.part)) && !out.some((o) => alike(o.part, s.part)) && !not.some((p) => alike(p, s.part));
  const all = [pool, WORDS.filter((w) => SPLITS[w.hanzi])].flatMap((from) => shuffle(from).map((w) => { const k = need.length > 1 ? Math.floor(Math.random() * 2) : need[0]; return { part: partsOf(w)[k], word: w, k }; }));
  for (const s of all) { if (out.length === STONES) break; if (fits(s)) out.push(s); }
  return shuffle(out);
}
// four to build, and one to make by changing a part (or a fifth to build, when no two of his share one)
export function workRound(progress) {
  const pool = shuffle(buildable(progress)), missed = new Set(trickyWords(progress).map((t) => t.word)), first = pool.filter((w) => missed.has(w)).slice(0, TRICKY), rest = pool.filter((w) => !first.includes(w));
  const picked = [...first, ...rest.filter((w) => !progress.built?.[w.id]), ...rest.filter((w) => progress.built?.[w.id])], goals = picked.slice(0, ROUND), swap = swapOf(pool, [...goals].reverse());
  const build = goals.filter((w) => w !== swap?.[1]).map((word) => ({ word, need: [0, 1], stones: stonesFor(word, [0, 1], pool) }));
  if (!swap) return build;
  const [from, word, k] = swap;
  return [...build, { word, from, need: [k], stones: stonesFor(word, [k], pool, [partsOf(from)[k]]) }];
}

export const markBuilt = (progress, id, today) => (progress.built?.[id] ? progress : { ...progress, built: { ...progress.built, [id]: today } });
export const payRound = (progress, today) => (progress.pinDay === today ? { paid: 0, progress } : { paid: PIN_JIN, progress: { ...progress, pinDay: today, totalStars: (progress.totalStars || 0) + PIN_JIN } });

export const doneIn = (progress, family) => family.kids.filter((w) => progress.built?.[w.id]).length;
export const familiesOf = (word) => FAMILIES.filter((f) => f.kids.includes(word));

const plain = (p) => p.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
// what a part tells him: what it means, or how it is said, or nothing where neither helps
export function tells(word, k) {
  const part = partsOf(word)[k], own = WORDS.find((w) => w.hanzi === part), family = FAMILIES.find((f) => f.part === part);
  if (own && plain(own.pinyin) === plain(word.pinyin)) return `sounds like ${own.pinyin}`;
  return family && family.part !== "青" ? family.en : own ? own.pinyin : "";
}
// the example with the character left out
export const gapOf = (word) => word.example.split(word.hanzi);
