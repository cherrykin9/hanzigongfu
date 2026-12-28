// Rain, leaves or petals over an adventure (weather.js). A picture on top of the world, so it can't get in his way.
import { useMemo } from "react";

const uri = (w, h, body) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`)}")`;
const at = (i, k) => ((i + 1) * k) % 100; // spread out, the same each time
const RAIN = uri(400, 400, Array.from({ length: 26 }, (_, i) => `<path d="M${at(i, 75.49) * 4} ${at(i, 56.98) * 3.4 + 4}v${26 + (i % 4) * 8}" stroke="#EAF6FF" stroke-width="${2 + (i % 3) * 0.7}" stroke-linecap="round" opacity=".75"/>`).join(""));
const DROPS = uri(300, 24, [30, 120, 185, 265].map((x, i) => `<path d="M${x - 12} 20q12 -${8 + (i % 2) * 6} 24 0M${x} 12v-${6 + (i % 2) * 3}" fill="none" stroke="#EAF6FF" stroke-width="2.6" stroke-linecap="round"/>`).join(""));
const SHAPES = { leaf: ["M0 -20C16 -8 14 12 0 22C-14 12 -16 -8 0 -20Z", ["#E07B39", "#EDB73C", "#C9502F"]], petal: ["M0 -14C13 -10 12 8 0 14C-12 8 -13 -10 0 -14Z", ["#F7A8B8", "#FBD0D8", "#F28CA3"]] };

export function Sky({ kind, ground }) {
  const falling = useMemo(() => SHAPES[kind] && Array.from({ length: 18 }, (_, i) => {
    const slow = 9 + (i % 5) * 1.7;
    return { left: `${at(i, 75.49) * 1.2 - 5}%`, animationDuration: `${slow}s`, animationDelay: `-${(at(i, 56.98) / 100) * slow}s`, color: SHAPES[kind][1][i % 3] };
  }), [kind]);
  return (
    <div className="sky-over" aria-hidden="true">
      {kind === "rain" ? <><div className="rain-tilt"><i style={{ backgroundImage: RAIN }} /></div>{ground && <><i className="drops" style={{ backgroundImage: DROPS }} /><i className="drops late" style={{ backgroundImage: DROPS }} /></>}</>
        : falling.map((style, i) => <i key={i} className="falls" style={style}><svg viewBox="-24 -26 48 52" width={kind === "leaf" ? 38 : 30}><path d={SHAPES[kind][0]} fill="currentColor" stroke="#43262B" strokeWidth="2" /></svg></i>)}
    </div>
  );
}
