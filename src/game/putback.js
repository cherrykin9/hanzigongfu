// Rebuilds lost progress from what a parent remembers, on top of whatever he has done since.
import { addDays } from "../dates.js";
import { newWords } from "./rules.js";
import { STORY, sceneOpen } from "./story.js";

// a best guess: one dot each, and few enough a day that new characters are not paused
const LEVEL = 2, A_DAY = 12;

// learned: characters he had met in all; chi: added to what he has; items: ["cape:red", …]
export function putBack(progress, { learned, chi, items }, today) {
  const missing = newWords({ ...progress, enabledUnits: null }).slice(0, Math.max(0, learned - Object.keys(progress.words).length));
  const words = { ...progress.words, ...Object.fromEntries(missing.map((w, i) => [w.id, { level: LEVEL, dueDate: addDays(today, Math.floor(i / A_DAY)) }])) };
  const unlocked = { ...progress.unlocked };
  for (const [slot, id] of items.map((i) => i.split(":"))) unlocked[slot] = [...new Set([...(unlocked[slot] || []), id])];
  const next = { ...progress, words, unlocked, totalStars: (progress.totalStars || 0) + chi, putBack: today }; // putBack: offered once, or the Jin would be added again
  // scenes for the places that open now wait in the storybook instead of playing one after another
  if (next.story?.home) next.story = { ...Object.fromEntries(STORY.filter((s) => sceneOpen(s, next)).map((s) => [s.at, ""])), ...next.story };
  return next;
}
