// The stage of each place. Every kind has four, one after the other as he plays, and P2 places use them the other way round.
import { GROUND, GRAVITY } from "./moves.js";
import { bookOf } from "./quests.js";

export const WIDTH = 3200, G = GROUND;
export const END = 2800; // ground in every stage: the big monster or the cage waits here
// ledges: [centre x, top, width, { dx, dy } if it moves that far to each side, { up } if it throws him that high (a mushroom, or a gust among
// clouds), { lift } if it is wind that holds him up]. gaps: no ground from, to. Both ends need 600 of ground.
// Foes and the chest never stand on one of those.
export const PATHS = {
  home: [
    { ledges: [[1180, 545, 230], [1520, 415, 330], [2060, 545, 230]], foes: [[880, G], [1540, 415], [2550, G]], chest: [1840, G] },
    { ledges: [[900, 545, 260], [1230, 400, 260], [1560, 545, 230], [1900, 415, 300], [2230, 545, 230]], foes: [[1230, 400], [1900, 415], [2560, G]], chest: [1730, G] },
    { ledges: [[860, 545, 240], [1230, 602, 150, { up: 420 }], [1640, 250, 460], [2150, 415, 280]], foes: [[1700, 250], [2150, 415], [2560, G]], chest: [1640, G] },
    { ledges: [[860, 560, 230], [1150, 420, 220], [1620, 290, 520], [2090, 420, 220], [2370, 560, 220]], foes: [[1150, 420], [1700, 290], [2620, G]], chest: [1620, G] },
  ],
  bamboo: [
    { ledges: [[900, 545, 270], [1330, 390, 300], [900, 240, 270], [1790, 240, 300], [1790, 545, 300], [2230, 390, 280]], foes: [[900, 240], [1790, 240], [2540, G]], chest: [1480, G] },
    { ledges: [[820, 550, 240], [1180, 405, 240], [1540, 260, 300], [1540, 550, 300], [1900, 405, 240], [2260, 550, 240]], foes: [[1180, 405], [1540, 260], [2520, G]], chest: [1880, G] },
    { ledges: [[760, 602, 150, { up: 430 }], [1120, 240, 380], [1580, 400, 280], [2040, 240, 380], [2400, 602, 150, { up: 430 }]], foes: [[1160, 240], [2040, 240], [2640, G]], chest: [1580, G] },
    { ledges: [[830, 540, 230], [1130, 390, 230], [1760, 390, 820], [2380, 540, 230]], foes: [[1500, 390], [1960, 390], [2600, G]], chest: [1760, G] },
  ],
  flower: [
    { gaps: [[700, 1440], [1840, 2500]], ledges: [[880, 690, 230], [1200, 690, 210], [1640, 540, 220], [2010, 690, 210], [2330, 690, 230]], foes: [[1200, 690], [1640, 540], [2570, G]], chest: [1640, G] },
    { gaps: [[640, 2560]], ledges: [[830, 690, 210], [1120, 560, 210], [1400, 690, 210], [1720, 690, 320], [1720, 530, 210], [2060, 690, 220], [2370, 690, 220]], foes: [[1120, 560], [1720, 530], [2600, G]], chest: [1720, 690] },
    { gaps: [[700, 1360], [1780, 2460]], ledges: [[1030, 550, 640, { lift: true }], [1950, 690, 220], [2130, 555, 200], [2310, 690, 220]], foes: [[1530, G], [2130, 555], [2620, G]], chest: [1650, G] },
    { gaps: [[640, 1420], [1840, 2520]], ledges: [[830, 690, 220], [1040, 550, 220], [1250, 690, 220], [2180, 550, 660, { lift: true }]], foes: [[1040, 550], [1640, G], [2640, G]], chest: [1520, G] },
  ],
  cloud: [
    { gaps: [[620, 2540]], ledges: [[860, 570, 250, { dx: 80 }], [1260, 440, 260], [1640, 310, 240], [1640, 570, 340], [2010, 440, 240, { dy: 50 }], [2350, 570, 230, { dx: 70 }]], foes: [[1260, 440], [1640, 310], [2610, G]], chest: [1640, 570] },
    { gaps: [[600, 2600]], ledges: [[880, 560, 260], [1200, 430, 220, { dy: 50 }], [1540, 300, 280], [1540, 570, 320], [1880, 430, 220, { dx: 70 }], [2270, 560, 340]], foes: [[880, 560], [1540, 300], [2270, 560]], chest: [1540, 570] },
    { gaps: [[620, 2560]], ledges: [[860, 570, 260], [1160, 570, 220], [1370, 570, 150, { up: 400 }], [1700, 260, 440], [2090, 420, 240], [2370, 570, 260]], foes: [[860, 570], [1740, 260], [2630, G]], chest: [2090, 420] },
    { gaps: [[600, 2580]], ledges: [[830, 540, 240], [1110, 380, 230], [1500, 240, 380], [1880, 380, 230], [2130, 530, 230, { dy: 50 }], [2400, 580, 240]], foes: [[1110, 380], [1560, 240], [2640, G]], chest: [2400, 580] },
  ],
};

const flip = ([x, ...rest]) => [WIDTH - x, ...rest];
const mirror = ({ gaps, ledges, foes, chest }) => ({ gaps: gaps?.map(([a, b]) => [WIDTH - b, WIDTH - a]).reverse(), ledges: ledges.map(flip), foes: foes.map(flip).reverse(), chest: flip(chest) });
// turn: how often he has been here
export function pathOf(area, turn = 0) {
  const book = bookOf(area.id), all = PATHS[area.type], path = all[(book + turn) % all.length];
  return book < 2 ? path : mirror(path);
}
const turns = {}; // place -> its next turn; each visit has another stage than the last
export const nextPath = (area) => pathOf(area, (turns[area.id] = (turns[area.id] ?? Math.floor(Math.random() * 4)) + 1));

// what is left of the ground between the gaps, as places to stand
export function groundOf({ gaps = [] }) {
  const edges = [0, ...gaps.flat(), WIDTH];
  return edges.flatMap((a, i) => (i % 2 ? [] : [[(a + edges[i + 1]) / 2, GROUND, edges[i + 1] - a]]));
}

// where everything he can stand on is, `ms` into the stage; a fourth number is how fast it throws him up
const AWAY = 6000;
export const ledgesAt = (path, ms = 0) => { const k = Math.sin((ms / AWAY) * 2 * Math.PI); return [...groundOf(path), ...path.ledges.map(([x, top, w, move]) => [x + (move?.dx || 0) * k, top + (move?.dy || 0) * k, w, ...(move?.up ? [Math.sqrt(2 * GRAVITY * move.up)] : [])])]; };

// a few coins over what has no foe on it
export const coinsOn = ({ ledges, foes }) => [[480, 650], [560, 650], ...ledges.filter(([x, top, w, move]) => !move?.up && !foes.some((f) => f[1] === top && Math.abs(f[0] - x) < w / 2)).slice(0, 3).flatMap(([x, top]) => [-60, 0, 60].map((d) => [x + d, top - 55]))];
