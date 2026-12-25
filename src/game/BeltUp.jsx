import { useEffect, useMemo } from "react";
import { hero, teacher } from "../art/chars.js";
import { dojoScene, cloudArt, beltArt, raysArt } from "../art/scenes.js";
import { BELTS, openedBy, masteredCount } from "./rules.js";
import { fanfare } from "./sound.js";
import { Zh, Art, Stage, Scroll } from "./ui.jsx";

export function Ladder({ belt, style }) {
  const belts = useMemo(() => BELTS.map((b) => beltArt(b.color)), []);
  return (
    <div className="ladder" style={style}>
      {BELTS.map((b, i) => <span key={b.name} className={i < belt.idx ? "" : i === belt.idx ? "new" : "todo"}><Art svg={belts[i]} /><b>{b.name}</b><small>{i < belt.idx ? "✓" : b.at}</small></span>)}
    </div>
  );
}

// from: the last belt celebrated, or null for someone who played before the ten belts
export default function BeltUp({ progress, belt, from, look, onDone, onParent }) {
  const items = from === null ? [] : openedBy(from, belt.idx);
  const art = useMemo(() => ({ room: dojoScene({ lanterns: false }), rays: raysArt(), cloud: cloudArt(), master: teacher(), kid: hero({ ...look, pose: "jump" }) }), []);
  useEffect(fanfare, []);
  const gift = useMemo(() => items[0] && hero({ ...look, [items[0].slot]: items[0].id }), []);
  return (
    <Stage art={art.room} onParent={onParent}>
      <Art svg={art.rays} style={{ left: -360, top: -610, width: 1900 }} />
      <Art svg={art.master} style={{ left: 40, top: 268, width: 300 }} />
      <div className="talk" style={{ left: 66, top: 142 }}><Zh t="你 nǐ|真 zhēn|棒 bàng|！" /><b>I am proud of you!</b></div>
      <Art svg={art.cloud} style={{ left: 390, top: 426, width: 400 }} />
      <Art svg={art.kid} style={{ left: 430, top: 116, width: 320 }} />
      <Scroll className="won" style={{ left: 812, top: 176, width: 320 }}>
        <Zh t={`${belt.zh}|带 dài|！`} className={belt.zh.includes("|") ? "long" : ""} /><b>{belt.name} belt!</b>
        <p>{masteredCount(progress)} characters mastered</p>
        {from === null && <div className="open"><b>There are new belts to earn. You keep everything you have learned!</b></div>}
        {gift && <div className="open"><Art svg={gift} /><b>New in the shop: {items.map((i) => i.en.toLowerCase()).join(", ")}</b></div>}
      </Scroll>
      <Ladder belt={belt} style={{ left: 24, top: 634, width: 910 }} />
      <button className="parents" style={{ left: 20, top: 14 }} onClick={onParent}>For parents</button>
      <button className="btn big" style={{ left: 958, top: 668 }} onClick={onDone}><Zh t="谢 xiè|谢 xie" /><b>Thank you!</b></button>
    </Stage>
  );
}
