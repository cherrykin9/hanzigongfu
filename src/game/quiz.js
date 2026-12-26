import { isP2, sayOf } from "../words.js";
import { SENTENCES } from "../sentences.js";
import { alikeOf } from "./alike.js";
import { MASTERED } from "./rules.js";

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

// Wrong answers for a P1 character come from P1, so P2 is never seen early.
const peers = (word, allWords) => (isP2(word) ? allWords : allWords.filter((w) => !isP2(w)));
// Characters that can stand against a spoken one: nothing that sounds the same or is in what the voice says.
export const soundOthers = (word, allWords) => shuffle(peers(word, allWords).filter((w) => w.pinyin !== word.pinyin && !sayOf(word).includes(w.hanzi)));

// Three choices with exactly one right answer.
export function makeQuestion(word, allWords, mode = Math.random() < 0.5 ? "meaning" : "pinyin") {
  if (mode === "sound") { // hear it, pick the character
    const others = soundOthers(word, allWords).map((w) => w.hanzi);
    return { word, mode, answer: word.hanzi, choices: shuffle([word.hanzi, ...[...new Set(others)].slice(0, 2)]) };
  }
  if (mode === "look") { // read what it is, pick the character among ones that look like it
    const others = peers(word, allWords).filter((w) => w.pinyin !== word.pinyin).map((w) => w.hanzi), alike = alikeOf(word.hanzi);
    return { word, mode, answer: word.hanzi, choices: shuffle([word.hanzi, ...[...new Set([...shuffle(others.filter((c) => alike.includes(c))), ...shuffle(others)])].slice(0, 2)]) };
  }
  const means = mode === "meaning" || mode === "web"; // web: the same, with the character half covered
  const text = (w) => (means ? plain(w.meaning) : w.pinyin);
  const answer = text(word);
  const others = [...new Set(peers(word, allWords).map(text))].filter((t) => (means ? !clashes(t, answer) : t !== answer));
  return { word, mode, answer, choices: shuffle([answer, ...shuffle(others).slice(0, 2)]) };
}

// A sentence with the character missing. Other characters can fit the Chinese, so the English is shown too,
// and wrong answers never share a word with it or stand in the sentence already.
export function gapQuestion(word, allWords) {
  const used = `${word.exampleMeaning} ${plain(word.meaning)}`;
  const others = peers(word, allWords).filter((w) => !word.example.includes(w.hanzi) && !clashes(plain(w.meaning), used));
  return { answer: word.hanzi, parts: word.example.split(word.hanzi), choices: shuffle([word.hanzi, ...shuffle(others).slice(0, 2).map((w) => w.hanzi)]) };
}

// The order to ask them in, dealt from the end: characters that still need dots, or are due, first.
export function newDeck(pool, progress, today) {
  const first = (w) => { const word = progress.words?.[w.id]; return word && (word.level < MASTERED || word.dueDate <= today); };
  return [...shuffle(pool.filter((w) => !first(w))), ...shuffle(pool.filter(first))];
}

// What monsters ask in an area: characters learned there, topped up with others already learned.
// Someone who has not been to class yet gets the area's first few.
export function wordPool(areaWords, allWords, progress) {
  const known = (w) => progress.words?.[w.id];
  const here = areaWords.filter(known);
  const pool = here.length >= 6 ? here : [...here, ...shuffle(allWords.filter((w) => known(w) && !here.includes(w))).slice(0, 8 - here.length)];
  return pool.length ? pool : areaWords.slice(0, 5);
}

// 排句子: each word's sentence as its right orders, the one in words.js first.
export const ordersOf = (word) => (SENTENCES[word.id] || "").split("/").filter(Boolean).map((order) => order.split("|"));
// Sentences for one round, from the first words that have one, shortest first. Some words share a sentence.
export function sentenceRound(words, n = 4) {
  const seen = new Set();
  return words.filter((w) => SENTENCES[w.id] && !seen.has(w.example) && seen.add(w.example)).slice(0, n).sort((a, b) => ordersOf(a)[0].length - ordersOf(b)[0].length);
}
// How many words from the start are right, and the word that comes next.
export function checkOrder(orders, placed) {
  const right = (order) => { const i = order.findIndex((t, k) => t !== placed[k]); return i < 0 ? order.length : i; };
  const best = orders.reduce((a, b) => (right(b) > right(a) ? b : a));
  return { right: right(best), next: best[right(best)] };
}
