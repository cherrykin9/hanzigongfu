// Which friend has a story to tell today, and how far each story is. progress.told = story id -> { part: parts heard (0-3), day: of the last one, picks }.
import { livesHere } from "./village.js";

export const TOLD_JIN = 50; // once for each story, on top of the daily limit
export const ORDER = ["home", "bamboo", "sea", "cloud"], PARTS = 3; // whose story comes first
export const heard = (progress, id) => progress.told?.[id]?.part === PARTS;

// One part a day, one story at a time, from a friend who lives there: { id, part, before: what he chose last time }, or null.
export function tellOn(progress, today) {
  if (Object.values(progress.told || {}).some((t) => t.day === today)) return null;
  const here = livesHere(progress).map((v) => v.id), id = ORDER.find((k) => here.includes(k) && !heard(progress, k)), was = progress.told?.[id];
  return id ? { id, part: was?.part || 0, before: was?.picks.at(-1) || 0 } : null;
}
// Part `part` is over, and he picked `pick` in it (the last part has nothing to pick). The end of a story pays once.
export function tellPart(progress, today, id, part, pick) {
  const was = progress.told?.[id];
  if ((was?.part || 0) > part) return { paid: 0, progress };
  const paid = part + 1 === PARTS ? TOLD_JIN : 0;
  return { paid, progress: { ...progress, told: { ...progress.told, [id]: { part: part + 1, day: today, picks: [...(was?.picks || []), ...(paid ? [] : [pick])] } }, totalStars: (progress.totalStars || 0) + paid } };
}
// Two devices: whoever is further in a story counts, and the same story finished on both is paid once. `old` is the last copy both had.
export function joinTold(old, mine, theirs, out) {
  if (!mine.told || !theirs.told) return mine.told || theirs.told ? { told: mine.told || theirs.told } : {};
  const twice = old ? ORDER.filter((id) => heard(mine, id) && heard(theirs, id) && !heard(old, id)).length : 0;
  const told = { ...theirs.told, ...mine.told };
  for (const id in theirs.told) if (theirs.told[id].part > told[id].part) told[id] = theirs.told[id];
  return { told, totalStars: Math.max(0, out.totalStars - twice * TOLD_JIN) };
}
