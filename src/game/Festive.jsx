// New Year decorations over the map and in his house.
import { fu, firework, oranges, redLantern } from "../art/newyear.js";
import { jobsDone } from "./newyear.js";
import { Art } from "./ui.jsx";

const LAMP = redLantern(), FU = fu(), FRUIT = oranges(), YELLOW = firework("#FFD23F"), RED = firework("#F0705A");
const put = (svg, spots) => spots.map(([left, top, width]) => <Art key={`${left}-${top}`} svg={svg} style={{ position: "absolute", left, top, width }} />);
const Layer = ({ children }) => <div aria-hidden="true" style={{ left: 0, top: 0, pointerEvents: "none" }}>{children}</div>;

// by the islands, which are in the same places on every page; the village houses are on the first
export const MapDeco = ({ page }) => (
  <Layer>
    {put(LAMP, [[96, 640, 34], [310, 614, 34], [352, 470, 34], [592, 462, 34], [642, 640, 34], [716, 378, 32], [886, 352, 32]])}
    {page === 0 && put(FU, [[176, 510, 34], [256, 488, 30]])}{put(YELLOW, [[520, 170, 90]])}{put(RED, [[640, 120, 66]])}
  </Layer>
);
export const StreetLamps = () => <Layer>{put(LAMP, [[0, -6, 70], [150, 20, 70], [980, 20, 70], [1110, -6, 70]])}</Layer>;
// what he has put up so far
export function HouseDeco({ progress }) {
  const done = jobsDone(progress);
  return <Layer>{done.includes("lantern") && put(LAMP, [[340, 0, 62], [598, 0, 62]])}{done.includes("fu") && put(FU, [[437, 175, 70]])}{done.includes("fruit") && put(FRUIT, [[346, 500, 80]])}</Layer>;
}
