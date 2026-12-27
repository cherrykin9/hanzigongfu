// How to play, behind the ? on the map: what he can do now, how to earn Jin, and how everything works.
import { useMemo, useState } from "react";
import { GUIDE, nowOf, waysOf } from "./guide.js";
import { picOf } from "./pics.js";
import { DAILY_CHI, chiLeft } from "./rules.js";
import { Close, Tick, ToDo } from "./Today.jsx";
import { Zh, Art, Coin, Listen, plainZh } from "./ui.jsx";

// now: what is open today, for the first two pages; boss: who is in the Dark City and when
export default function Guide({ progress, today, who, boss, speak, now, onGo, onClose }) {
  const [at, setAt] = useState("now"), page = GUIDE.find((g) => g.id === at);
  const tabs = useMemo(() => GUIDE.map((g) => picOf(g.id, who)), []);
  const { rows = [], steps = [] } = at === "now" ? { rows: nowOf(progress, today, now) } : at === "city" ? { ...page, rows: [["king", boss.who.zh, boss.note, boss.ready && "city"], ...page.rows] } : page;
  const ways = at === "jin" ? waysOf(progress, today, now) : [];
  const pics = useMemo(() => [steps, rows, ways].map((list) => list.map((x) => picOf(x.id ?? x[0], who))), [at]);
  const say = [page.zh, ...steps.map((s) => s[1]), ...rows.map((r) => r[1])].map(plainZh).join("。");
  return (
    <div className="over" role="dialog" aria-modal="true" aria-label="How to play">
      <div className="dim" />
      <div className="case guide">
        <Close onClick={onClose} />
        <nav>{GUIDE.map((g, i) => <button key={g.id} aria-current={g.id === at ? "page" : undefined} onClick={() => setAt(g.id)}><Art svg={tabs[i]} /><div><Zh t={g.zh} /><b>{g.tab}</b></div></button>)}</nav>
        <section>
          <header><div><Zh t={page.zh + (at === "now" || at === "jin" || at === "dots" ? "|？" : "")} /><b>{page.en}</b></div><Listen onClick={() => speak(say)} /></header>
          {steps.length > 0 && <ol className="steps">{steps.map(([pic, zh, en], i) => <li key={pic}><Art svg={pics[0][i]} /><Zh t={zh} /><b>{en}</b></li>)}</ol>}
          {rows.map(([pic, zh, en, go], i) => <ToDo key={en} pic={pics[1][i]} zh={zh} en={en} onGo={go && (() => onGo(go))} />)}
          {ways.length > 0 && <>
            <div className="ways">{ways.map((w, i) => <button key={w.id} className={w.done ? "done" : w.go ? "" : "later"} disabled={w.done || !w.go} onClick={() => onGo(w.go)}>{w.done && <Tick />}<Art svg={pics[2][i]} /><b>{w.en}</b><em><Coin />{w.jin}</em></button>)}</div>
            <p>Green tick: done for now. Pale: not open yet. School and adventures: {DAILY_CHI - chiLeft(progress, today)} of {DAILY_CHI.toLocaleString("en")} Jin today.</p>
          </>}
        </section>
      </div>
    </div>
  );
}
