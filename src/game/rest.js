// One set of hearts for the whole game. progress.hurt = { day, lost, words: the last four he missed }.
// A new day starts with full hearts, and sleep fills them: he dreams of what he missed, and each brings hearts back.
export const maxHearts = (look) => (look.armour === "none" ? 3 : 4); // armour gives one extra
export const hurtOn = (progress, today) => (progress.hurt?.day === today ? progress.hurt : { lost: 0, words: [] });
export const heartsLeft = (progress, max, today) => Math.max(0, max - hurtOn(progress, today).lost);
export function loseHeart(progress, id, today) {
  const { lost, words } = hurtOn(progress, today);
  return { ...progress, hurt: { day: today, lost: lost + 1, words: [...words.filter((w) => w !== id), id].slice(-4) } };
}
export const heartsAfter = (from, max, seen, dreams) => (dreams ? from + Math.ceil(((max - from) * seen) / dreams) : max);
