import { useMemo } from "react";
import { hero } from "../art/chars.js";
import { dojoScene, cloudArt } from "../art/scenes.js";
import { medal, ITEM } from "../art/boss.js";
import { FIRST, demonOn, nameOf } from "./boss.js";
import { TREASURES, medalCount, owns } from "./rules.js";
import { Zh, Art, Stage, Back, plainZh } from "./ui.jsx";

const SHOWN = 9;
const label = (date) => new Date(date + "T00:00:00").toLocaleDateString("en-SG", { day: "numeric", month: "short" });

export default function Medals({ progress, look, onWear, onBack }) {
  const art = useMemo(() => ({ room: dojoScene({ lanterns: false }), cloud: cloudArt(), won: medal(), empty: medal(false) }), []);
  const kid = useMemo(() => hero(look), [JSON.stringify(look)]);
  const count = medalCount(progress), latest = Object.keys(progress.bossHistory || {}).sort().slice(-SHOWN);
  return (
    <Stage art={art.room}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="奖 jiǎng|牌 pái" /><b>{count} medal{count === 1 ? "" : "s"}</b></div>
      <Art svg={art.cloud} style={{ left: 20, top: 575, width: 340 }} />
      <Art svg={kid} className="mirrored" style={{ left: 48, top: 296, width: 285 }} />
      <div className="case" style={{ left: 390, top: 54, width: 760 }}>
        <div className="wall">
          {Array.from({ length: SHOWN }, (_, i) => <span key={i} className={latest[i] ? "" : "none"}><Art svg={latest[i] ? art.won : art.empty} /><b>{latest[i] && label(latest[i])}</b><b>{latest[i] >= FIRST && plainZh(nameOf(demonOn(latest[i]), progress).zh)}</b></span>)}
        </div>
        <h2><Zh t="宝 bǎo|物 wù" /><b>Treasures you can only win in the Dark City</b></h2>
        <div className="gifts">
          {TREASURES.map((t) => {
            const mine = owns(progress, t.slot, t.id), on = mine && look[t.slot] === t.id, more = t.medals - count;
            return (
              <button key={t.id} className={"item" + (on ? " wear" : mine ? "" : " locked")} disabled={!mine} aria-pressed={on} onClick={() => onWear(t.slot, t.id)}>
                <Art svg={ITEM[t.id]} /><span className="name"><Zh t={t.zh} /><b>{t.en}</b></span>
                <span className="tag">{on ? "✓ Wearing" : mine ? "Put it on" : `${more} more medal${more === 1 ? "" : "s"}`}</span>
              </button>
            );
          })}
        </div>
      </div>
    </Stage>
  );
}
