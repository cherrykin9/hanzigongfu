import { useMemo, useState } from "react";
import { hero } from "../art/chars.js";
import { mapScene, ISLANDS, BOSS_BOX } from "../art/scenes.js";
import { CHAPTERS, areaState } from "./areas.js";
import { WORDS } from "../words.js";
import { lantern, medal } from "../art/boss.js";
import { LANTERNS } from "./boss.js";
import { medalCount } from "./rules.js";
import { Zh, Art, Stage, Flame, Coin } from "./ui.jsx";

const box = ([left, top, width, height]) => ({ left, top, width, height });

// ten lanterns wind up from class to the Dark City
const SPOTS = [[905, 636], [955, 628], [1005, 634], [1055, 626], [1105, 632], [1142, 588], [1108, 560], [1060, 566], [1012, 558], [964, 566]];

// boss: { ready, note, lanterns }
export default function MapHome({ progress, belt, look, streak, boss, onClass, onArea, onBoss, onWords, onShop, onMedals, onBelts, onParent }) {
  const states = CHAPTERS.map((c) => c.areas.map((a) => areaState(WORDS, progress, a)));
  // start on the furthest page that has something open
  const [page, setPage] = useState(() => Math.max(0, states.findLastIndex((s) => s.some((a) => a.open))));
  const { areas } = CHAPTERS[page], state = states[page];
  const heroAt = Math.max(0, state.findLastIndex((a) => a.open));
  const hasOpen = state.some((a) => a.open);
  const openKey = state.map((a) => a.open).join();
  const kid = useMemo(() => hero(look), [JSON.stringify(look)]);
  const face = useMemo(() => kid.replace('viewBox="0 0 240 300"', 'viewBox="44 6 152 152"').replace('overflow="visible"', ""), [kid]);
  const art = useMemo(() => mapScene(state.map((a) => a.open), kid, heroAt), [page, openKey, kid]);

  const lights = useMemo(() => SPOTS.map((_, i) => lantern(i < boss.lanterns, i % 5 === 4)), [boss.lanterns]);
  const medalArt = useMemo(medal, []);

  return (
    <Stage art={art} onParent={onParent}>
      <button className="pill who" style={{ left: 20, top: 18 }} onClick={onBelts}>
        <Art svg={face} className="face" style={{ borderColor: belt.color }} />
        <div><Zh t={`${belt.zh}|带 dài`} /><b>{belt.name} belt</b>{belt.next && <small><span className="bar"><i style={{ width: `${(belt.mastered / belt.next.at) * 100}%`, background: belt.color }} /></span>{belt.mastered} / {belt.next.at}</small>}</div>
        <i className="ask-me" aria-hidden="true">?</i>
      </button>
      <div className="dock" style={{ right: 22, top: 22 }}>
        <button className="pill" aria-label={`${medalCount(progress)} medals`} onClick={onMedals}><Art svg={medalArt} style={{ width: 27 }} /><b>{medalCount(progress)}</b></button>
        <div className="pill" aria-label={`${streak} day streak`}><Flame /><b>{streak}</b></div>
        <div className="pill" aria-label={`${progress.totalStars || 0} Chi`}><Coin /><b>{(progress.totalStars || 0).toLocaleString("en")}</b></div>
      </div>

      <div className="pages" style={{ left: 300, top: 24 }}>
        {CHAPTERS.map((c, i) => <button key={c.en} className={"tab" + (i === page ? " on" : "")} aria-pressed={i === page} onClick={() => setPage(i)}><Zh t={c.zh} /><b>{c.en}</b></button>)}
      </div>

      {areas.map((a, i) => (
        <button key={a.id} className="place" style={box(ISLANDS[i].box)} disabled={!state[i].open} onClick={() => onArea(a)}>
          <span className={"sign" + (!state[i].open ? " locked" : i === heroAt && hasOpen ? " now" : "")}>
            <Zh t={a.zh} /><b>{a.en}</b><small>{state[i].open ? `Lessons ${a.from}–${a.to}${state[i].done ? " ✓" : ""}` : "Opens after class"}</small>
          </span>
        </button>
      ))}
      <button className="place" style={box(BOSS_BOX)} disabled={!boss.ready} onClick={onBoss}>
        <span className="sign dark"><Zh t="黑 hēi|城 chéng" /><b>Dark City</b><small>{boss.note}</small></span>
      </button>

      <div role="img" aria-label={`${boss.lanterns} of ${LANTERNS} lanterns lit`} style={{ left: 0, top: 0, pointerEvents: "none" }}>
        {SPOTS.map(([x, y], i) => <Art key={i} svg={lights[i]} style={{ position: "absolute", left: x - 20, top: y - 24, width: 40 }} />)}
      </div>

      <div className="dock" style={{ left: 315, bottom: 20 }}>
        <button className="btn jade" onClick={onWords}><Zh t="生 shēng|字 zì" /><b>My words</b></button>
        <button className="btn gold" onClick={onShop}><Zh t="商 shāng|店 diàn" /><b>Shop</b></button>
      </div>
      <button className="btn big" style={{ right: 24, bottom: 24 }} onClick={onClass}><Zh t="去 qù|上 shàng|课 kè" /><b>Go to class</b></button>
      <button className="parents" style={{ left: 20, bottom: 12 }} onClick={onParent}>For parents</button>
    </Stage>
  );
}
