export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

// Three choices with exactly one right answer: many characters share a pinyin or meaning, so dedupe by text.
export function makeQuestion(word, allWords, mode = Math.random() < 0.5 ? "meaning" : "pinyin") {
  const answer = word[mode];
  const others = [...new Set(allWords.map((w) => w[mode]))].filter((t) => t !== answer);
  return { word, mode, answer, choices: shuffle([answer, ...shuffle(others).slice(0, 2)]) };
}

// Learned characters, weakest first in play; a new player gets the first enabled ones.
export function wordPool(allWords, progress) {
  const on = progress.enabledUnits;
  const enabled = allWords.filter((w) => !on || on.length === 0 || on.includes(w.unit));
  const learned = enabled.filter((w) => progress.words?.[w.id]);
  return learned.length >= 9 ? learned : [...learned, ...enabled.filter((w) => !progress.words?.[w.id])].slice(0, 10);
}
