// Calendar days in the player's own time zone. toISOString() is UTC, which is a day out for part of the day in Singapore.
const fmt = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const parse = (s) => new Date(s + "T00:00:00");
export const todayStr = () => fmt(new Date());
export function addDays(dateStr, n) { const d = parse(dateStr); d.setDate(d.getDate() + n); return fmt(d); }
export const daysBetween = (from, to) => Math.round((parse(to) - parse(from)) / 864e5);
