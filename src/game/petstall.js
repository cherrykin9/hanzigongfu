// The pet stall at the market: what the pet wears (progress.pet.worn = slot -> id; owned in progress.unlocked.wear), treats, and things for its room.
import { PET_THINGS } from "../art/petroom.js";
import { TREATS, WEAR } from "../art/petwear.js";
import { buyPiece, ownsPiece } from "./room.js";

export const SHELVES = { wear: WEAR, treat: TREATS, room: PET_THINGS };
export const ownsIt = (progress, t) => (t.spot ? ownsPiece(progress, t) : !!t.slot && (!!progress.admin || (progress.unlocked?.wear || []).includes(t.id)));
// the pet as it is drawn everywhere. The admin player may have put on what was never bought.
export function petOn(progress) {
  const { pet } = progress;
  return pet?.worn ? { ...pet, worn: Object.fromEntries(WEAR.filter((w) => pet.worn[w.slot] === w.id && ownsIt(progress, w)).map((w) => [w.slot, w.id])) } : pet;
}
export const putOn = (progress, w, on = true) => (ownsIt(progress, w) ? { ...progress, pet: { ...progress.pet, worn: { ...progress.pet.worn, [w.slot]: on ? w.id : "" } } } : progress);
// A treat is eaten at once; the rest is his, and is put on or put out straight away.
export function buyForPet(progress, t) {
  const jin = progress.totalStars || 0;
  if (ownsIt(progress, t) || jin < t.cost) return progress;
  if (t.spot) return buyPiece(progress, t);
  const paid = { ...progress, totalStars: progress.admin ? jin : jin - t.cost };
  return t.slot ? putOn({ ...paid, unlocked: { ...paid.unlocked, wear: [...(paid.unlocked?.wear || []), t.id] } }, t) : paid;
}
// its name and two others from the same shelf
export function namesFor(t) {
  const list = Object.values(SHELVES).find((s) => s.includes(t)), others = list.filter((x) => x !== t), at = list.indexOf(t);
  const three = [others[at % others.length], others[(at + 2) % others.length]];
  three.splice((at * 2 + 1) % 3, 0, t); // not always in the same place
  return three;
}
