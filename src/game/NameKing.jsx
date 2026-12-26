// He gives the Demon King a name, from characters he has learned.
import { useMemo, useState } from "react";
import { necromancer } from "../art/chars.js";
import { cityScene } from "../art/boss.js";
import { WORDS } from "../words.js";
import { nameTiles } from "./boss.js";
import { plain } from "./quiz.js";
import { play } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Speaker } from "./ui.jsx";

const PAGE = 15, MOST = 3;

export default function NameKing({ progress, speak, onName, onBack }) {
  const [ids, setIds] = useState(progress.king || []), [page, setPage] = useState(0);
  const art = useMemo(() => ({ city: cityScene(), king: necromancer() }), []), tiles = useMemo(() => nameTiles(progress), []);
  const name = ids.map((id) => WORDS.find((w) => w.id === id)), pages = Math.ceil(tiles.length / PAGE);
  const say = () => speak(name.map((w) => w.hanzi).join(""));
  function add(w) { if (ids.length === MOST) return; play("tap"); speak(w.hanzi); setIds([...ids, w.id]); }
  return (
    <Stage art={art.city}>
      <Art svg={art.king} style={{ left: 20, top: 250, width: 380 }} />
      <Back onClick={onBack} style={{ left: 20, top: 20 }} />
      <div className="talk" style={{ left: 60, top: 116 }}><Zh t="我 wǒ|叫 jiào|什 shén|么 me|？" /><b>{progress.king ? "Do I get a new name?" : "I have no name. What am I called?"}</b></div>
      <Scroll className="namer" style={{ left: 440, top: 30, width: 690 }}>
        <Zh t="给 gěi|他 tā|取 qǔ|个 ge|名 míng|字 zi" /><b>Give him a name: tap 2 or 3 characters</b>
        <div className="slots">
          {Array.from({ length: MOST }, (_, i) => (name[i] ? <button key={i} aria-label={`Take out ${name[i].hanzi}`} onClick={() => setIds(ids.filter((_, k) => k !== i))}><Zh t={`${name[i].hanzi} ${name[i].pinyin}`} /></button> : <span key={i} />))}
          <button className="btn small jade" disabled={!ids.length} onClick={say}><Speaker /><b>Hear it</b></button>
        </div>
        <div className="letters">
          {tiles.slice(page * PAGE, (page + 1) * PAGE).map((w) => <button key={w.id} className={ids.includes(w.id) ? "used" : ""} disabled={ids.length === MOST} onClick={() => add(w)}><Zh t={`${w.hanzi} ${w.pinyin}`} /><b>{plain(w.meaning).split(/[;/,]/)[0]}</b></button>)}
        </div>
        <div className="row">
          {pages > 1 && <button className="btn small gold" onClick={() => setPage((page + 1) % pages)}><b>More characters</b></button>}
          <button className="btn" disabled={ids.length < 2} onClick={() => { play("belt"); say(); onName(ids); }}><Zh t="就 jiù|叫 jiào|这 zhè|个 ge" /><b>That is his name!</b></button>
        </div>
      </Scroll>
    </Stage>
  );
}
