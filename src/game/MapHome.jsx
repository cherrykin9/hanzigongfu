import { useMemo, useState } from "react";
import { hero } from "../art/chars.js";
import { mapScene, ISLANDS, BOSS_BOX } from "../art/scenes.js";
import { CHAPTERS, areaState } from "./areas.js";
import { WORDS } from "../words.js";
import { Zh, Art, Stage, Flame, Coin } from "./ui.jsx";

const box = ([left, top, width, height]) => ({ left, top, width, height });

// boss: { ready, note }
export default function MapHome({ progress, belt, streak, boss, onClass, onArea, onBoss, onWords, onParent }) {
  const states = CHAPTERS.map((c) => c.areas.map((a) => areaState(WORDS, progress, a)));
  // start on the furthest page that has something open
  const [page, setPage] = useState(() => Math.max(0, states.findLastIndex((s) => s.some((a) => a.open))));
  const { areas } = CHAPTERS[page], state = states[page];
  const heroAt = Math.max(0, state.findLastIndex((a) => a.open));
  const hasOpen = state.some((a) => a.open);
  const openKey = state.map((a) => a.open).join();
  const kid = useMemo(() => hero({ belt: belt.color }), [belt.color]);
  const face = useMemo(() => kid.replace('viewBox="0 0 240 300"', 'viewBox="44 6 152 152"').replace('overflow="visible"', ""), [kid]);
  const art = useMemo(() => mapScene(state.map((a) => a.open), kid, heroAt), [page, openKey, kid]);

  return (
    <Stage art={art} onParent={onParent}>
      <div className="pill who" style={{ left: 20, top: 18 }}>
        <Art svg={face} className="face" style={{ borderColor: belt.color }} />
        <div><Zh t={belt.zh} /><b>{belt.name}</b><span className="bar"><i style={{ width: `${belt.toNext * 100}%`, background: belt.color }} /></span></div>
      </div>
      <div className="pill" style={{ right: 178, top: 22 }} aria-label={`${streak} day streak`}><Flame /><b>{streak}</b></div>
      <div className="pill" style={{ right: 22, top: 22 }} aria-label={`${progress.totalStars || 0} Chi`}><Coin /><b>{progress.totalStars || 0}</b></div>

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

      <div className="dock" style={{ left: 315, bottom: 20 }}>
        <button className="btn jade" onClick={onWords}><Zh t="生 shēng|字 zì" /><b>My words</b></button>
        <button className="btn gold" disabled><Zh t="商 shāng|店 diàn" /><b>Opening soon</b></button>
      </div>
      <button className="btn big" style={{ right: 24, bottom: 24 }} onClick={onClass}><Zh t="去 qù|上 shàng|课 kè" /><b>Go to class</b></button>
      <button className="parents" style={{ left: 20, bottom: 12 }} onClick={onParent}>For parents</button>
    </Stage>
  );
}
