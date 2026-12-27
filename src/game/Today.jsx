// Today's three things: the strip under his hearts, the card behind it, and the chest once all three are done.
import { useMemo } from "react";
import { chest as chestArt } from "../art/chest.js";
import { raysArt } from "../art/scenes.js";
import { GOALS, GOALS_JIN, allDone, listOf } from "./goals.js";
import { picOf } from "./pics.js";
import { Zh, Art, Coin, Plus } from "./ui.jsx";

const TICK = <span className="tick" role="img" aria-label="Done"><svg viewBox="0 0 30 30" aria-hidden="true"><path d="M5 16L12 23L25 7" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg></span>;
export const Tick = () => TICK;
export const Close = ({ onClick }) => <button className="round shut" aria-label="Close" autoFocus onClick={onClick}><svg width="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M5 5L21 21M21 5L5 21" stroke="#43262B" strokeWidth="4.5" strokeLinecap="round" /></svg></button>;
export const ToDo = ({ pic, zh, en, done, onGo }) => (
  <div className={"todo" + (done ? " done" : "")}>
    <Art svg={pic} /><div><Zh t={zh} /><b>{en}</b></div>
    {done ? TICK : onGo && <button className="btn" aria-label={`Go: ${en}`} onClick={onGo}><Zh t="去 qù|！" /><b>Go</b></button>}
  </div>
);

export function GoalsPill({ goals, onOpen }) {
  const list = listOf(goals), box = useMemo(() => chestArt({ locks: 0, open: allDone(goals) }), [allDone(goals)]);
  return (
    <button className="pill goals-pill" style={{ left: 102, top: 216 }} aria-label={`Three things to do today: ${list.filter((k) => goals.done[k]).length} done`} onClick={onOpen}>
      {list.map((k) => <i key={k} className={goals.done[k] ? "on" : ""} />)}<Art svg={box} />
    </button>
  );
}

export function GoalsCard({ goals, who, onGo, onClose }) {
  const all = allDone(goals), pics = useMemo(() => listOf(goals).map((k) => picOf(k, who)), [goals.third]), box = useMemo(() => chestArt({ locks: 0, open: all }), [all]);
  return (
    <div className="over" role="dialog" aria-modal="true" aria-label="Three things to do today">
      <div className="dim" />
      <div className="case goals-card">
        <Close onClick={onClose} />
        <Zh t="今 jīn|天 tiān|三 sān|件 jiàn|事 shì" /><b>Three things to do today</b>
        {listOf(goals).map((k, i) => <ToDo key={k} pic={pics[i]} zh={GOALS[k].zh} en={GOALS[k].en} done={goals.done[k]} onGo={() => onGo(k)} />)}
        <div className="chest-pay"><Art svg={box} /><b>{all ? "All done! You got" : "Do all three:"}</b><Coin /><b>{GOALS_JIN} Jin</b></div>
        <p>The third one changes every day. New ones come tomorrow.</p>
      </div>
    </div>
  );
}

const RAYS = raysArt(), OPEN = chestArt({ open: true });
export const GoalsDone = ({ onDone }) => (
  <div className="over" role="dialog" aria-modal="true" aria-label="All three done">
    <div className="dim" /><Art svg={RAYS} className="shine" />
    <div className="case goals-won">
      <Zh t="都 dōu|做 zuò|完 wán|了 le|！" /><b>All three done!</b>
      <Art svg={OPEN} /><Plus n={GOALS_JIN} />
      <p>Come back tomorrow for three new things.</p>
      <button className="btn" autoFocus onClick={onDone}><Zh t="太 tài|好 hǎo|了 le|！" /><b>Great!</b></button>
    </div>
  </div>
);
