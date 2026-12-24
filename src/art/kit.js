// Drawing kit: ink line, clipped shading, flowing ribbons, contour peaks.
export const INK = "#43262B", GOLD = "#E8BE4A", CREAM = "#FFF6DC", RED = "#D8432F";
let uid = 0;
export const path = (d, fill = "none", stroke = INK, w = 3, extra = "") => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
export const line = (d, c = INK, w = 3, o = 1) => path(d, "none", c, w, `opacity="${o}"`);
export const flat = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
export const ell = (x, y, rx, ry, c, o = 1) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
export const oval = (x, y, rx, ry, c, w = 3) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${INK}" stroke-width="${w}"/>`;
// a filled shape whose details are clipped to it, then inked on top
export const shape = (d, fill, inside = "", w = 3, stroke = INK) => {
  const id = "c" + ++uid;
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${flat(d, fill)}<g clip-path="url(#${id})">${inside}</g>${path(d, "none", stroke, w)}`;
};
export const flip = (s, width = 240) => `<g transform="matrix(-1 0 0 1 ${width} 0)">${s}</g>`;
export const both = (s) => s + flip(s);

const sample = (pts, n = 90) => {
  const out = [], P = [pts[0], ...pts, pts.at(-1)];
  for (let s = 0; s < pts.length - 1; s++) for (let j = 0; j < n / (pts.length - 1); j++) {
    const t = j / (n / (pts.length - 1)), [a, b, c, d] = P.slice(s, s + 4);
    out.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3)));
  }
  return [...out, pts.at(-1)];
};
// flowing ribbon with parallel contour bands: bands = [[from, to, colour], ...] across -1..1
export function ribbon(pts, width, bands, { stroke = "#D79A4A", w = 2, taper = 0.55, wave = 0.3, phase = 0 } = {}) {
  const c = sample(pts), n = c.length;
  const edge = c.map(([x, y], i) => {
    const [x0, y0] = c[Math.max(i - 1, 0)], [x1, y1] = c[Math.min(i + 1, n - 1)], l = Math.hypot(x1 - x0, y1 - y0) || 1, t = i / (n - 1);
    const h = (width / 2) * Math.sin(Math.PI * Math.min(Math.max(t, 0.002), 0.998)) ** taper * (1 + wave * Math.sin(t * 9 + phase));
    return [x, y, (-(y1 - y0) / l) * h, ((x1 - x0) / l) * h];
  });
  const at = (k) => edge.map(([x, y, a, b]) => `${(x + a * k).toFixed(1)} ${(y + b * k).toFixed(1)}`);
  return bands.map(([a, b, col]) => path(`M${at(a).join("L")}L${at(b).reverse().join("L")}Z`, col, stroke, w)).join("");
}
export const GOLD_BANDS = [[-1, 1, "#EFCB62"], [-0.62, 0.86, "#FBE9A6"], [-0.2, 0.62, "#FFF7D9"], [0.12, 0.42, "#F6D980"]];
export const PINK_BANDS = [[-1, 1, "#F0AE9C"], [-0.6, 0.8, "#F8CDBB"], [-0.1, 0.5, "#FDE7DA"]];

// peak with nested contour arches
export function peak(x, base, w, h, cols, lean = 0, stroke = "#F1DFA6") {
  return cols.map((c, i) => {
    const k = 1 - i * (0.86 / cols.length), half = (w / 2) * k, top = base - h + i * h * 0.085, m = x + lean * (1 - i * 0.12);
    return path(`M${x - half} ${base} C${x - half} ${base - h * 0.5 * k} ${m - half * 0.62} ${top} ${m} ${top} C${m + half * 0.62} ${top} ${x + half} ${base - h * 0.5 * k} ${x + half} ${base}Z`, c, stroke, 2);
  }).join("");
}
export const BLUE = ["#1F5E86", "#2F7D9A", "#4C9DA6", "#7FC0B0", "#B9DEBF"], TEAL = ["#2E7F86", "#4A9C97", "#74B7A4", "#A6D3B4"],
  FAR = ["#8CC7C0", "#A3D3C7", "#BDE0CE"], PURPLE = ["#3B2459", "#53337A", "#73509B", "#9A78BD"];

// auspicious cloud: overlapping bumps with contour rings, flat base
export function cloud(x, y, s = 1, cols = ["#FFF8E3", "#FBE3B0", "#F3C98B"], stroke = "#D79A4A") {
  const id = "c" + ++uid;
  const bumps = [[-62, 0, 26], [62, 2, 24], [-28, -16, 34], [30, -12, 32], [0, -4, 28]];
  const rings = bumps.map(([cx, cy, r]) => [1, 0.68, 0.36].map((k, i) => `<circle cx="${cx}" cy="${cy}" r="${r * k}" fill="${cols[i]}" stroke="${stroke}" stroke-width="2"/>`).join("")).join("");
  return `<g transform="translate(${x} ${y}) scale(${s})"><clipPath id="${id}"><rect x="-100" y="-70" width="200" height="82" rx="10"/></clipPath><g clip-path="url(#${id})">${rings}</g>${line("M-92 12 H92 M-60 20 H34 M54 20 H78", stroke, 3)}</g>`;
}
export const use = (svg, x, y, w, mirror = false) => {
  const h = w * 1.25, inner = svg.replace("<svg ", `<svg x="0" y="0" width="${w}" height="${h}" `);
  return `<g transform="translate(${mirror ? x + w : x} ${y})${mirror ? " scale(-1 1)" : ""}">${inner}</g>`;
};
