// The weather in adventures: looks only. Each place has its own each day, and about half the time it is clear.
const RAIN = { id: "rain", zh: "下 xià|雨 yǔ|了 le", en: "It is raining" };
const LEAF = { id: "leaf", zh: "树 shù|叶 yè", en: "Leaves" };
const PETAL = { id: "petal", zh: "花 huā|开 kāi|了 le", en: "The flowers are out" };
const KINDS = { home: [RAIN, LEAF], bamboo: [RAIN, LEAF], flower: [RAIN, PETAL], cloud: [RAIN, PETAL] };
// null = clear
export function weatherOn(today, area) {
  let n = 2166136261;
  for (const c of area.id + today) n = Math.imul(n ^ c.charCodeAt(0), 16777619);
  return KINDS[area.type][((n ^ (n >>> 13)) >>> 3) % 4] || null;
}
