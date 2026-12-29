// More than one player under one Family Code. The first player's save stays at the code itself; each other one has its own,
// at a longer code no one can type. The list of names is in the first player's progress: players = id -> { name, gone }.
export const FIRST = "first", MOST = 4;
export const codeOf = (family, id) => (id === FIRST ? family : `${family}-${id}`);
const entries = (first) => Object.entries({ [FIRST]: {}, ...first?.players }).map(([id, p]) => ({ id, ...p }));
export const playersOf = (first) => entries(first).filter((p) => !p.gone);
export const goneFrom = (first) => entries(first).filter((p) => p.gone);
export const isFull = (first) => playersOf(first).length >= MOST;
export const newId = () => Math.random().toString(36).slice(2, 8).padEnd(6, "0");
export const setPlayer = (first, id, changes) => ({ ...first, players: { ...first.players, [id]: { ...first.players?.[id], ...changes } } });
export const cleanName = (typed) => typed.trim().replace(/\s+/g, " ").slice(0, 12);

// a hero nobody has changed yet
export const PLAIN = { girl: false, hairstyle: "tousled", eyes: "brown", eyeShape: "round", brows: "hero", marks: [], skin: "light", glasses: false, frame: "black", clip: "" };
// the hero as this player has made it, for hero() in art/chars.js
export const lookOf = (progress) => ({ ...progress.equipped, ...progress.hero, lashes: !!progress.hero?.girl });
// for the parent dashboard
export const wordsFor = (progress) => (progress.hero?.girl ? { he: "she", He: "She", his: "her", His: "Her", him: "her" } : { he: "he", He: "He", his: "his", His: "His", him: "him" });
