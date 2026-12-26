// 拼字: he builds characters from two stones, makes one by changing a part, and fills the families.
import { useEffect, useMemo, useRef, useState } from "react";
import { hero } from "../art/chars.js";
import { petOf } from "../art/pets.js";
import { INK } from "../art/kit.js";
import { PART, boxOf, built, frame, partArt, stamp, stone, workshop } from "../art/workshop.js";
import { FAMILIES, SPLITS } from "../parts.js";
import { sayOf } from "../words.js";
import { bookOf } from "./Write.jsx";
import { stagePoint, useLater } from "./PetRoom.jsx";
import { ROUND, doneIn, familiesOf, gapOf, ready, tells, workRound } from "./workshop.js";
import { fanfare, play } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Listen, Coin, Dots } from "./ui.jsx";

const Title = ({ zh = "拼 pīn|字 zì", en = "Build a word" }) => <div className="sign now" style={{ left: 96, top: 10 }}><Zh t={zh} /><b>{en}</b></div>;
const first = (hanzi) => SPLITS[hanzi].first;
const Char = ({ ink, hanzi, ...how }) => <Art svg={built(ink[hanzi], first(hanzi), how)} />;
const Part = ({ ink, hanzi, k, colour, className }) => <Art className={className} svg={partArt(ink[hanzi], first(hanzi), k, colour)} />;
const Stone = ({ ink, s, bad }) => <><Art svg={stone(bad ? "#E7A79B" : undefined)} /><Part className="g" ink={ink} hanzi={s.word.hanzi} k={s.k} /></>;

const FRAME = [505, 110, 380], INSET = 34; // the frame, and how far inside it the character is drawn
function Build({ item, step, ink, art, look, pet, speak, onDone, onNext, onBack }) {
  const { word, from, need, stones } = item, { hanzi } = word, goal = SPLITS[hanzi].parts;
  const [placed, setPlaced] = useState([]), [out, setOut] = useState([]), [bad, setBad] = useState(null), [drag, setDrag] = useState(null); // placed: [stone, part it fills]
  const later = useLater(), pad = useRef(null), start = useRef(null), next = useRef(null);
  const filled = placed.map(([, k]) => k), show = [0, 1].map((k) => !need.includes(k) || filled.includes(k)), done = show[0] && show[1];
  const kid = useMemo(() => hero({ ...look, pose: done ? "jump" : "idle" }), [done]), animal = useMemo(() => pet?.draw(done ? "happy" : "idle"), [done]);
  const hint = from && !done && boxOf(ink[from.hanzi], first(from.hanzi), need[0], FRAME[2] - INSET * 2);
  // the touch or key that placed the last stone must not press Next as well, which comes up under it
  const calm = useRef(false);
  useEffect(() => { if (!done) return; const t = setTimeout(() => { calm.current = true; next.current?.focus({ preventScroll: true }); }, 500); return () => clearTimeout(t); }, [done]);
  const say = () => speak(`${sayOf(word)}，${word.example}`);

  function put(i) {
    if (done || out.includes(i) || placed.some(([n]) => n === i)) return;
    const s = stones[i], open = need.filter((k) => !filled.includes(k) && goal[k] === s.part), k = open.includes(s.k) ? s.k : open[0];
    if (k === undefined) { play("wrong"); setOut([...out, i]); setBad(i); return later(() => setBad(null), 1600); }
    setBad(null); setPlaced([...placed, [i, k]]);
    if (placed.length + 1 < need.length) return play("tap");
    play("right"); say(); onDone(word, !out.length);
  }
  const drop = (i) => (e) => {
    if (!start.current) return;
    const [x, y] = stagePoint(e, pad.current), far = Math.hypot(x - start.current[0], y - start.current[1]), [l, t, w] = FRAME;
    start.current = null; setDrag(null);
    if (far < 14 || (x > l - 40 && x < l + w + 40 && y > t - 40 && y < t + w + 40)) put(i); // a tap, or let go over the frame
  };
  const gap = gapOf(word);
  return (
    <Stage art={art}>
      <div className="wk-pad" ref={pad} />
      <Art svg={animal || ""} style={{ left: 400, top: 446, width: 112 }} />
      <Art svg={kid} style={{ left: 900, top: 440, width: 230 }} />
      <Back onClick={onBack} style={{ left: 20, top: 14 }} /><Title />
      <div className="case wk-n"><Dots done={step + done} total={ROUND} /></div>
      <Scroll className="wk-clue" style={{ left: 56, top: 136, width: 330, boxSizing: "border-box" }}>
        {from && <><Zh t="变 biàn|一 yi|变 biàn" /><b className="swap">Change one part</b></>}
        <b className="py">{word.pinyin}</b><b className="en">{word.meaning}</b>
        <p className="use" lang="zh-CN">{gap.map((t, i) => <span key={i}>{i > 0 && (done ? <mark>{hanzi}</mark> : <s aria-label="the missing character" />)}{t}</span>)}</p>
        <Listen onClick={say} />
      </Scroll>
      <div className="wk-frame" style={{ left: FRAME[0], top: FRAME[1] }}>
        <Art svg={frame(done ? "done" : "")} />
        <div className="c">{hint && <Char ink={ink} hanzi={from.hanzi} show={need[0] ? [false, true] : [true, false]} colours={["#CFC4B8", "#CFC4B8"]} />}<Char key={filled.join()} ink={ink} hanzi={hanzi} show={show} /></div>
        {hint && <div className="wk-ring" style={{ left: hint.x + INSET - 14, top: hint.y + INSET - 14, width: hint.w + 28, height: hint.h + 28 }} />}
      </div>
      {(done || bad !== null) && <div className="talk" role="status" style={{ left: 925, top: 344 }}>{done ? <><Zh t="拼 pīn|对 duì|了 le|！" /><b>You built it!</b></> : <><Zh t="再 zài|看 kàn|看 kan|！" /><b>That one falls out</b></>}</div>}
      {done ? (
        <div className="wk-sum">
          {[0, 1].map((k) => <span key={k}>{k > 0 && <i>+</i>}<Part ink={ink} hanzi={hanzi} k={k} colour={PART[k]} /><b>{tells(word, k)}</b></span>)}
          <button className="btn" ref={next} onClick={() => calm.current && onNext()}><Zh t="下 xià|一 yí|个 gè" /><b>Next</b></button>
        </div>
      ) : stones.map((s, i) => {
        const used = placed.some(([n]) => n === i), at = drag?.i === i ? { left: drag.at[0] - 73, top: drag.at[1] - 73, zIndex: 3 } : { left: 41 + i * 172, top: 636 };
        return <button key={i} className={"wk-stone" + (used ? " used" : out.includes(i) ? " bad" + (bad === i ? "" : " gone") : "")} disabled={used || out.includes(i)} aria-label={`Stone ${s.part}`} style={at}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); start.current = stagePoint(e, pad.current); }} onPointerMove={(e) => start.current && setDrag({ i, at: stagePoint(e, pad.current) })} onPointerUp={drop(i)} onPointerCancel={() => { start.current = null; setDrag(null); }}
          onClick={(e) => e.detail === 0 && put(i)}><Stone ink={ink} s={s} bad={out.includes(i)} /></button>; // detail 0: a keyboard
      })}
    </Stage>
  );
}

function Round({ progress, ink, art, look, pet, speak, onAnswer, onBuilt, onRound, onFamilies, onAgain, onExit }) {
  const [round] = useState(() => workRound(progress)), [step, setStep] = useState(0), [paid, setPaid] = useState(null), fresh = useRef([]);
  const kid = useMemo(() => hero({ ...look, pose: "jump" }), []);
  const built = (word, right) => { if (!progress.built?.[word.id] && familiesOf(word).length) fresh.current.push(word); onAnswer(word, right); onBuilt(word.id); };
  const next = () => { if (step + 1 < ROUND) return setStep(step + 1); setPaid(onRound()); fanfare(); };
  if (paid === null) return <Build key={step} item={round[step]} {...{ step, ink, art, look, pet, speak }} onDone={built} onNext={next} onBack={onExit} />;
  const n = fresh.current.length;
  return (
    <Stage art={art}>
      {pet && <Art svg={pet.draw("happy")} style={{ left: 190, top: 420, width: 140 }} />}
      <Art svg={kid} style={{ left: 900, top: 440, width: 230 }} />
      <Back onClick={onExit} style={{ left: 20, top: 14 }} /><Title />
      <Scroll className="result" style={{ left: 370, top: 70, width: 460, boxSizing: "border-box" }}>
        <Zh t="真 zhēn|好 hǎo|！" /><b>{ROUND} words built!</b>
        <div className="wk-made">{round.map(({ word }) => <Char key={word.id} ink={ink} hanzi={word.hanzi} />)}</div>
        {paid > 0 ? <div className="earned"><Coin /> +{paid} bonus Jin</div> : <p>Bonus Jin again tomorrow. This one was just for fun!</p>}
        {n > 0 && <p>{n} new word{n === 1 ? "" : "s"} in your families.</p>}
        <div className="row"><button className="btn jade" onClick={onFamilies}><Zh t="一 yì|家 jiā|人 rén" /><b>Families</b></button><button className="btn" onClick={onAgain}><Zh t="再 zài|来 lái" /><b>Again</b></button></div>
      </Scroll>
    </Stage>
  );
}

function Families({ progress, ink, art, speak, onBuild, onBack }) {
  const [open, setOpen] = useState(null);
  if (open) {
    const [lead] = open.kids, at = (w) => SPLITS[w.hanzi].parts.indexOf(open.part), colours = (w) => (at(w) ? [INK, PART[0]] : [PART[0], INK]), have = (w) => progress.built?.[w.id];
    return (
      <Stage art={art}>
        <Back onClick={() => setOpen(null)} style={{ left: 20, top: 14 }} /><Title zh="一 yì|家 jiā|人 rén" en="Families" />
        <div className="case wk-one">
          <div className="lead"><Part ink={ink} hanzi={lead.hanzi} k={at(lead)} colour={PART[0]} /><Zh t={open.zh} /><b>{open.en}</b><p>{open.hint}</p></div>
          <div className="kids">{[...open.kids].sort((a, b) => !!have(b) - !!have(a) || !!progress.words?.[b.id] - !!progress.words?.[a.id]).map((w) => have(w)
            ? <button key={w.id} aria-label={`${w.hanzi}, ${w.meaning}`} onClick={() => speak(sayOf(w))}><Char ink={ink} hanzi={w.hanzi} colours={colours(w)} /><b className="p">{w.pinyin}</b><b>{w.meaning}</b></button>
            : <div key={w.id} className="todo"><Char ink={ink} hanzi={w.hanzi} show={[at(w) === 0, at(w) === 1]} colours={["#B8ABA0", "#B8ABA0"]} /><b className="p">?</b><b>{progress.words?.[w.id] ? "Build it" : "Not learned yet"}</b></div>)}</div>
        </div>
      </Stage>
    );
  }
  return (
    <Stage art={art}>
      <Back onClick={onBack} style={{ left: 20, top: 14 }} /><Title zh="一 yì|家 jiā|人 rén" en="Families" />
      {ready(progress) && <button className="btn wk-go" onClick={onBuild}><Zh t="去 qù|拼 pīn" /><b>Build</b></button>}
      <div className="case wk-fams">{FAMILIES.map((f) => {
        const n = doneIn(progress, f), of = f.kids.length, [lead] = f.kids, k = SPLITS[lead.hanzi].parts.indexOf(f.part);
        return <button key={f.part} className={n === of ? "full" : n ? "" : "none"} onClick={() => { play("tap"); setOpen(f); }}><Part ink={ink} hanzi={lead.hanzi} k={k} colour={n ? PART[0] : "#A99C90"} /><b>{f.en}</b><span className="bar"><i style={{ width: `${(n / of) * 100}%` }} /></span><b className="n">{n} of {of}</b>{n === of && <Art className="st" svg={stamp("满")} />}</button>;
      })}</div>
    </Stage>
  );
}

// start: "build" or "families"
export default function Workshop({ start, look, ...props }) {
  const [at, setAt] = useState({ page: start, n: 0 }), [ink, setInk] = useState(null), [failed, setFailed] = useState(false), art = useMemo(workshop, []), pet = look.pet && petOf(look.pet);
  useEffect(() => { let gone = false; Promise.all(["p1", "p2", "parts"].map(bookOf)).then((b) => !gone && setInk(Object.assign({}, ...b))).catch(() => !gone && setFailed(true)); return () => { gone = true; }; }, []);
  const go = (page) => setAt({ page, n: at.n + 1 });
  if (!ink) return <Stage art={art}><Back onClick={props.onExit} style={{ left: 20, top: 14 }} /><Title />{failed && <Scroll className="result" style={{ left: 380, top: 200, width: 420, boxSizing: "border-box" }}><Zh t="没 méi|有 yǒu|网 wǎng" /><b>The stones need the internet.</b></Scroll>}</Stage>;
  return at.page === "build" ? <Round key={at.n} {...{ ink, art, look, pet }} {...props} onAgain={() => go("build")} onFamilies={() => go("families")} /> : <Families {...{ ink, art }} {...props} onBuild={() => go("build")} onBack={props.onExit} />;
}

// over the list in My words, once he can fill a round
export function WorkshopBand({ progress, onBuild, onFamilies }) {
  if (!ready(progress)) return null;
  return (
    <div className="case nw-band">
      <div className="who wk-who">{["日", "月"].map((c) => <div key={c}><Art svg={stone()} /><span className="zh" lang="zh-CN">{c}</span></div>)}</div>
      <div className="say"><Zh t="拼 pīn|字 zì" /><b>Build words from stones</b></div>
      <div className="go"><button className="btn" onClick={onBuild}><Zh t="去 qù|拼 pīn" /><b>Build</b></button>{Object.keys(progress.built || {}).length > 0 && <button className="btn jade" onClick={onFamilies}><Zh t="一 yì|家 jiā|人 rén" /><b>Families</b></button>}</div>
    </div>
  );
}
