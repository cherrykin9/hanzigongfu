// Resting after a lost fight: he dreams of up to four characters he missed, and each brings hearts back.
export const dreamsOf = (words) => [...new Set(words)].slice(-4);
export const heartsAfter = (hearts, seen, dreams) => (dreams ? Math.ceil((hearts * seen) / dreams) : hearts);
