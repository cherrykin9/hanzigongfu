// What the parent page says in words: the summary of the week, and up to three ways to help.
import { WORDS } from "../words.js";
import { addDays, daysBetween } from "../dates.js";
import { wordsFor } from "../players.js";
import { PAUSE_ABOVE, dueWords, trickyWords } from "./rules.js";
import { readyOf, spellingOn } from "./spelling.js";

const many = (n, one, more = one + "s") => `${n} ${n === 1 ? one : more}`;
const and = (list) => (list.length > 1 ? `${list.slice(0, -1).join(", ")} and ${list.at(-1)}` : list[0] || "");
const inClass = (h) => h.reviewed + h.learned > 0;
// "today", "tomorrow", "on Friday" or "on 22 Jan"
export function when(day, today) {
  const n = daysBetween(today, day), name = (opts) => new Date(day + "T00:00:00").toLocaleDateString("en-SG", opts);
  return n === 0 ? "today" : n === 1 ? "tomorrow" : `on ${n > 1 && n < 7 ? name({ weekday: "long" }) : name({ day: "numeric", month: "short" })}`;
}
export function spellingNow(progress, today) {
  const test = spellingOn(progress, today);
  return test && { ...test, shaky: test.words.filter((w) => readyOf(progress, w.zh, test) < 2), days: (progress.history || []).filter((h) => h.date >= test.from && h.spelt).length };
}

export function summaryOf(progress, today, name) {
  const { He, His } = wordsFor(progress), who = name || He;
  const week = (progress.history || []).filter((h) => h.date > addDays(today, -7) && h.date <= today), sum = (key) => week.reduce((n, h) => n + (h[key] || 0), 0);
  const days = week.filter(inClass).length, reviewed = sum("reviewed"), test = spellingNow(progress, today);
  const did = [`practised on ${days} of the last 7 days`, sum("learned") && `learned ${many(sum("learned"), "new character")}`, reviewed && `got ${Math.round((sum("correct") / reviewed) * 100)}% of reviews right`].filter(Boolean);
  return [days ? `${who} ${and(did)}.` : `${who} has not been to class in the last 7 days.`,
    test && `${His} spelling test is ${when(test.day, today)}: ${test.words.length - test.shaky.length} of ${many(test.words.length, "word is", "words are")} ready.`].filter(Boolean).join(" ");
}

// [{ id, title, text, button }], the most pressing first
export function tipsOf(progress, today, offline) {
  const { he, He, his, him } = wordsFor(progress), history = progress.history || [], test = spellingNow(progress, today), waiting = dueWords(progress, today).length;
  const last = history.filter(inClass).map((h) => h.date).sort().at(-1), away = last ? daysBetween(last, today) : 0, tricky = trickyWords(progress).slice(0, 3).map((t) => t.word);
  const year = today.slice(0, 4), newYear = today < `${year}-03-01` && (progress.newFrom || "P1") === "P1" && history.some((h) => h.date < `${year}-01-01`) && WORDS.some((w) => progress.words?.[w.id]);
  return [
    offline && { id: "settings", title: "Not saved online yet", text: `${He} can keep playing on this device. Check the internet connection.`, button: "Open Settings" },
    away > 2 && { id: "class", title: "Time for a short class", text: `The last one was ${away} days ago. Ten minutes is enough.` },
    test?.shaky.length > 0 && { id: "spelling", title: `${many(test.shaky.length, "spelling word needs", "spelling words need")} more practice`, text: `${and([...test.shaky.slice(0, 3).map((w) => w.zh), ...(test.shaky.length > 3 ? ["others"] : [])])}. ${test.day === today ? "The test is today." : "One go in the game each day will do."}`, button: "Open Spelling" },
    newYear && { id: "p2", title: `Is ${he} in Primary 2 now?`, text: "New characters still come from P1. You can switch them to P2.", button: "Switch to P2" },
    waiting > PAUSE_ABOVE && { id: "class2", title: "New characters are paused", text: `${waiting} reviews are waiting. A class or two brings ${his} new ones back.` },
    tricky.length > 0 && { id: "tricky", title: `Ask ${him} to read ${many(tricky.length, "character")}`, text: `${and(tricky.map((w) => `${w.hanzi} ${w.pinyin}`))}: missed most often lately.`, button: "Show me" },
  ].filter(Boolean).slice(0, 3);
}
