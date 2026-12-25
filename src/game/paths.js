// The stage of each place. Every kind has two, and P2 places use them the other way round, so no two places are the same.
import { GROUND } from "./moves.js";
import { bookOf } from "./quests.js";

export const WIDTH = 3200, G = GROUND;
export const END = 2800; // ground in every stage: the big monster or the cage waits here
// ledges: [centre x, top, width, { dx, dy } if it moves that far to each side]. gaps: no ground from, to. Both ends need 600 of ground.
// Foes and the chest never stand on a ledge that moves.
export const PATHS = {
  home: [
    { ledges: [[1180, 545, 230], [1520, 415, 330], [2060, 545, 230]], foes: [[880, G], [1540, 415], [2550, G]], chest: [1840, G] },
    { ledges: [[900, 545, 260], [1230, 400, 260], [1560, 545, 230], [1900, 415, 300], [2230, 545, 230]], foes: [[1230, 400], [1900, 415], [2560, G]], chest: [1730, G] },
  ],
  bamboo: [
    { ledges: [[900, 545, 270], [1330, 390, 300], [900, 240, 270], [1790, 240, 300], [1790, 545, 300], [2230, 390, 280]], foes: [[900, 240], [1790, 240], [2540, G]], chest: [1480, G] },
    { ledges: [[820, 550, 240], [1180, 405, 240], [1540, 260, 300], [1540, 550, 300], [1900, 405, 240], [2260, 550, 240]], foes: [[1180, 405], [1540, 260], [2520, G]], chest: [1880, G] },
  ],
  flower: [
    { gaps: [[700, 1440], [1840, 2500]], ledges: [[880, 690, 230], [1200, 690, 210], [1640, 540, 220], [2010, 690, 210], [2330, 690, 230]], foes: [[1200, 690], [1640, 540], [2570, G]], chest: [1640, G] },
    { gaps: [[640, 2560]], ledges: [[830, 690, 210], [1120, 560, 210], [1400, 690, 210], [1720, 690, 320], [1720, 530, 210], [2060, 690, 220], [2370, 690, 220]], foes: [[1120, 560], [1720, 530], [2600, G]], chest: [1720, 690] },
  ],
  cloud: [
    { gaps: [[620, 2540]], ledges: [[860, 570, 250, { dx: 80 }], [1260, 440, 260], [1640, 310, 240], [1640, 570, 340], [2010, 440, 240, { dy: 50 }], [2350, 570, 230, { dx: 70 }]], foes: [[1260, 440], [1640, 310], [2610, G]], chest: [1640, 570] },
    { gaps: [[600, 2600]], ledges: [[880, 560, 260], [1200, 430, 220, { dy: 50 }], [1540, 300, 280], [1540, 570, 320], [1880, 430, 220, { dx: 70 }], [2270, 560, 340]], foes: [[880, 560], [1540, 300], [2270, 560]], chest: [1540, 570] },
  ],
};

const flip = ([x, ...rest]) => [WIDTH - x, ...rest];
const mirror = ({ gaps, ledges, foes, chest }) => ({ gaps: gaps?.map(([a, b]) => [WIDTH - b, WIDTH - a]).reverse(), ledges: ledges.map(flip), foes: foes.map(flip).reverse(), chest: flip(chest) });
export function pathOf(area) {
  const book = bookOf(area.id), path = PATHS[area.type][book % 2];
  return book < 2 ? path : mirror(path);
}

// what is left of the ground between the gaps, as places to stand
export function groundOf({ gaps = [] }) {
  const edges = [0, ...gaps.flat(), WIDTH];
  return edges.flatMap((a, i) => (i % 2 ? [] : [[(a + edges[i + 1]) / 2, GROUND, edges[i + 1] - a]]));
}

// where everything he can stand on is, `ms` into the stage
const AWAY = 6000;
export const ledgesAt = (path, ms = 0) => { const k = Math.sin((ms / AWAY) * 2 * Math.PI); return [...groundOf(path), ...path.ledges.map(([x, top, w, move]) => [x + (move?.dx || 0) * k, top + (move?.dy || 0) * k, w])]; };

// a few coins over what has no foe on it
export const coinsOn = ({ ledges, foes }) => [[480, 650], [560, 650], ...ledges.filter(([x, top, w]) => !foes.some((f) => f[1] === top && Math.abs(f[0] - x) < w / 2)).slice(0, 3).flatMap(([x, top]) => [-60, 0, 60].map((d) => [x + d, top - 55]))];
