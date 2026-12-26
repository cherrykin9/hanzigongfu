// Story corner: which books are open, and which he has read. progress.books = book id -> the day he first finished it.
import { TALES } from "../tales.js";
import { WORDS } from "../words.js";

export const BOOK_JIN = 50, NEW_ALLOWED = 3; // the Jin is on top of the daily limit; up to 3 characters may still be new to him
const plain = (s) => s.replace(/[^\u4e00-\u9fff]/g, "");
export const charsOf = (t) => [...new Set(plain([t.zh, ...t.pages.map((p) => p.zh), ...t.asks.flatMap((a) => [a.zh, ...a.choices])].join("")))];
export const wordOf = (c) => WORDS.find((w) => w.hanzi === c);
export const knows = (progress, c) => WORDS.some((w) => w.hanzi === c && progress.words?.[w.id]);
export const hasRead = (progress, t) => !!progress.books?.[t.id];
// how many more characters until it opens; a book he has read stays open
export const toLearn = (progress, t) => (hasRead(progress, t) ? 0 : Math.max(0, charsOf(t).filter((c) => !knows(progress, c)).length - NEW_ALLOWED));
export const newBook = (progress) => TALES.some((t) => !hasRead(progress, t) && !toLearn(progress, t));

export const finishBook = (progress, id, today) => (progress.books?.[id] ? { paid: 0, progress }
  : { paid: BOOK_JIN, progress: { ...progress, books: { ...progress.books, [id]: today }, totalStars: (progress.totalStars || 0) + BOOK_JIN } });
