// His living room: furniture bought with Jin. Owned pieces are in progress.unlocked.room as "sofa:red"; progress.room = spot -> the piece that is out ("" = put away).
import { FURNITURE } from "../art/furniture.js";

const key = (f) => `${f.spot}:${f.id}`;
export const ownsPiece = (progress, f) => !!progress.admin || (progress.unlocked?.room || []).includes(key(f));
export const isOut = (progress, f) => progress.room?.[f.spot] === f.id && ownsPiece(progress, f); // the admin player may have put out what was never bought
export const setOut = (progress, f, out = true) => (ownsPiece(progress, f) ? { ...progress, room: { ...progress.room, [f.spot]: out ? f.id : "" } } : progress);
// a new piece goes straight into the room
export function buyPiece(progress, f) {
  const jin = progress.totalStars || 0;
  if (ownsPiece(progress, f) || jin < f.cost) return progress;
  return setOut({ ...progress, totalStars: jin - f.cost, unlocked: { ...progress.unlocked, room: [...(progress.unlocked?.room || []), key(f)] } }, f);
}
export const outIn = (progress) => FURNITURE.filter((f) => isOut(progress, f));
