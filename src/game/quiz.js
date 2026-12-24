export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// "dad" and "father", or two measure words, would both be right: treat meanings that share a key word as the same.
const SAME = { dad: "father", mum: "mother", elder: "older" };
const SKIP = new Set(["the", "and", "for", "with", "how", "out"]);
const keys = (text) => (text.toLowerCase().match(/[a-z]{3,}/g) || []).filter((w) => !SKIP.has(w)).map((w) => SAME[w] || w);
const clashes = (a, b) => a === b || keys(a).some((k) => keys(b).includes(k));

// "story (in 故事)" would print the character being asked: drop the Chinese, keep the English hint.
export const plain = (meaning) => meaning.replace(/(,? ?as |,? ?)?\bin [\u4e00-\u9fff]+(, )?/g, "").replace(/ ?\( ?\)/, "").replace(/^\((.*)\)$/, "$1");

// Three choices with exactly one right answer.
export function makeQuestion(word, allWords, mode = Math.random() < 0.5 ? "meaning" : "pinyin") {
  if (mode === "sound") { // hear it, pick the character; nothing that sounds the same
    const others = shuffle(allWords.filter((w) => w.pinyin !== word.pinyin && w.hanzi !== word.hanzi).map((w) => w.hanzi));
    return { word, mode, answer: word.hanzi, choices: shuffle([word.hanzi, ...[...new Set(others)].slice(0, 2)]) };
  }
  const text = (w) => (mode === "meaning" ? plain(w.meaning) : w.pinyin);
  const answer = text(word);
  const others = [...new Set(allWords.map(text))].filter((t) => (mode === "meaning" ? !clashes(t, answer) : t !== answer));
  return { word, mode, answer, choices: shuffle([answer, ...shuffle(others).slice(0, 2)]) };
}

// What monsters ask in an area: characters learned there, topped up with others already learned.
// Someone who has not been to class yet gets the area's first few.
export function wordPool(areaWords, allWords, progress) {
  const known = (w) => progress.words?.[w.id];
  const here = areaWords.filter(known);
  const pool = here.length >= 6 ? here : [...here, ...shuffle(allWords.filter((w) => known(w) && !here.includes(w))).slice(0, 8 - here.length)];
  return pool.length ? pool : areaWords.slice(0, 5);
}
