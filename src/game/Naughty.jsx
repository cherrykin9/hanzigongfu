// Catching the naughty words, and the jar they go in.
import { useEffect, useMemo, useRef, useState } from "react";
import { hero } from "../art/chars.js";
import { petOf } from "../art/pets.js";
import { bush } from "../art/chest.js";
import { INK, RED } from "../art/kit.js";
import { imp, impBody, jar, net } from "../art/imps.js";
import { dojoScene, raysArt, villageScene } from "../art/scenes.js";
import { lit } from "../art/stages.js";
import { WORDS, sayOf } from "../words.js";
import { daysBetween, todayStr } from "../dates.js";
import { HUNT, inJar, naughty, starred, wantsOut } from "./naughty.js";
import { loadWriting, strokePaper } from "./Write.jsx";
import { QuestionScroll, useQuestion } from "./Question.jsx";
import { play, fanfare } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Coin } from "./ui.jsx";

const hue = (word) => WORDS.indexOf(word);
export const Imp = ({ word, mood, ...rest }) => { const art = useMemo(() => imp(word.hanzi, { mood, hue: hue(word) }), [word, mood]); return <Art svg={art} {...rest} />; };
const jarOf = (words) => jar(words.slice(0, 6).map((w) => impBody(w.hanzi, { mood: "calm", hue: hue(w) })));
const Title = ({ top = 10 }) => <div className="sign now" style={{ left: 96, top }}><Zh t="捣 dǎo|蛋 dàn|字 zì" /><b>Naughty words</b></div>;

const STEPS = [["意 yì|思 si", "Meaning"], ["读 dú|音 yīn", "Sound"], ["写 xiě|字 zì", "Trace"]];
const Steps = ({ now }) => <ol className="nw-steps">{STEPS.map(([zh, en], i) => <li key={en} className={i < now ? "done" : i === now ? "now" : ""} aria-current={i === now ? "step" : undefined}><Zh t={zh} /><b>{en}{i < now ? " ✓" : ""}</b></li>)}</ol>;

// meaning, then sound; a miss lets it slip away
function Ask({ word, look, art, speak, onAnswer, onSlip, onNet, onBack }) {
  const [step, setStep] = useState(0);
  const state = useQuestion(word, (right) => onAnswer(word, right), (right) => {
    if (!right) return onSlip();
    if (step) return onNet();
    setStep(1);
    return { word, mode: "pinyin" };
  }, "meaning");
  const { right } = state, caught = step === 1 && right !== false;
  const netted = useMemo(() => net(impBody(word.hanzi, { mood: "caught", hue: hue(word) })), []);
  const kid = useMemo(() => hero({ ...look, pose: right ? "attack" : "idle" }), [right]);
  return (
    <Stage art={art}>
      {caught ? <Art svg={netted} style={{ left: 846, top: 330, width: 330 }} /> : <Imp word={word} mood={right ? "caught" : "cheeky"} className={right === false ? "nw-off" : "nw-hop"} style={{ left: 890, top: 370, width: 210 }} />}
      <Art svg={kid} className="mirrored" style={{ left: 0, top: 318, width: 310 }} />
      <Back onClick={onBack} style={{ left: 20, top: 20 }} /><Title />
      <div className="talk" role="status" style={{ left: 990, top: 226, transform: "translateX(-50%)", width: "max-content" }}>{caught || right ? <><Zh t="糟 zāo|了 le|！" /><b>Oh no!</b></> : right === false ? <><Zh t="哈 hā|哈 hā|！" /><b>Missed me!</b></> : <><Zh t="来 lái|抓 zhuā|我 wǒ|！" /><b>Catch me!</b></>}</div>
      <QuestionScroll state={state} speak={speak} top={<Steps now={step} />} style={{ left: 318, top: 40, width: 410 }} />
    </Stage>
  );
}

const SIZE = 340;
function Trace({ word, look, art, inside, speak, onDone, onBack }) {
  const paper = useRef(null), [kit, setKit] = useState(null), [failed, setFailed] = useState(false), [stroke, setStroke] = useState(0), [finished, setFinished] = useState(false);
  const jarArt = useMemo(() => jarOf(inside), []), kid = useMemo(() => hero(look), []);
  useEffect(() => { let gone = false; loadWriting(word).then((k) => !gone && (k.strokes ? setKit(k) : setFailed(true))).catch(() => !gone && setFailed(true)); return () => { gone = true; }; }, []);
  useEffect(() => {
    if (!kit) return;
    let gone = false, timer;
    const svg = strokePaper(SIZE);
    paper.current.append(svg);
    const writer = kit.HanziWriter.create(svg, word.hanzi, { width: SIZE, height: SIZE, padding: 0, charDataLoader: () => kit.strokes, showCharacter: false, showOutline: true, strokeColor: INK, outlineColor: "#E9E2D2", highlightColor: RED, drawingColor: INK, drawingWidth: 18 });
    writer.quiz({
      leniency: 1.2, showHintAfterMisses: 3, markStrokeCorrectAfterMisses: 8, // never stuck for good
      onCorrectStroke: (d) => !gone && setStroke(d.strokeNum + 1),
      onComplete: () => { if (gone) return; setFinished(true); play("master"); speak(sayOf(word)); timer = setTimeout(onDone, 1300); },
    });
    return () => { gone = true; clearTimeout(timer); writer.cancelQuiz(); svg.remove(); };
  }, [kit]);
  const guide = !finished && kit?.strokes.medians[stroke];
  return (
    <Stage art={art}>
      <Art svg={jarArt} style={{ left: 884, top: 390, width: 260 }} />
      <Imp word={word} mood={finished ? "calm" : "caught"} className={finished ? "nw-in" : ""} style={{ left: 944, top: 240, width: 140 }} />
      <Art svg={kid} className="mirrored" style={{ left: 20, top: 390, width: 280 }} />
      <Back onClick={onBack} style={{ left: 20, top: 20 }} /><Title />
      <Scroll className="nw-trace" style={{ left: 318, top: 70, width: 440, boxSizing: "border-box" }}>
        <Steps now={finished ? 3 : 2} /><Zh t="写 xiě|好 hǎo|就 jiù|抓 zhuā|住 zhù|了 le|！" /><b>{failed ? "The strokes could not load, but you caught it!" : "Trace it to put it in the jar"}</b>
        {failed ? <button className="btn" onClick={onDone}><Zh t="好 hǎo|！" /><b>Into the jar</b></button> : (
          <div className="sheet" ref={paper}>
            <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" /></svg>
            {guide && <svg className="guide" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(0 900) scale(1 -1)"><polyline points={guide.join(" ")} /><circle cx={guide[0][0]} cy={guide[0][1]} r="36" /></g></svg>}
          </div>)}
      </Scroll>
    </Stage>
  );
}

const SPOTS = [[370, 160, 170], [930, 230, 160], [660, 420, 180], [300, 470, 170], [650, 130, 165]], BUSH = 2;

// onCaught saves a catch and gives back the Jin it paid
function Hunt({ progress, look, speak, onAnswer, onCaught, onAgain, onExit }) {
  const [words] = useState(() => naughty(progress).slice(0, HUNT)), [caught, setCaught] = useState([]), [slipped, setSlipped] = useState([]); // slipped: hiding until the others are caught
  const [word, setWord] = useState(null), [tracing, setTracing] = useState(false), [ended, setEnded] = useState(false), jin = useRef(0), tries = useRef([]);
  const art = useMemo(() => lit(villageScene("home"), "home"), []), leaves = useMemo(bush, []), kid = useMemo(() => hero(look), []), jarArt = useMemo(() => jarOf(caught), [caught]);
  const left = words.filter((w) => !caught.includes(w)), out = left.some((w) => !slipped.includes(w)) ? left.filter((w) => !slipped.includes(w)) : left;
  const back = () => { setWord(null); setTracing(false); };
  const slip = () => { tries.current.push(word); setSlipped(out.length > 1 ? [...slipped.filter((w) => !out.includes(w)), word] : []); back(); };
  const shut = () => { jin.current += onCaught(word.id); const all = [...caught, word]; setCaught(all); back(); if (all.length === words.length) { setEnded(true); fanfare(); } };
  const leave = () => (caught.length ? setEnded(true) : onExit());

  if (ended) return <Caught {...{ progress, look, caught, jin: jin.current, onAgain, onExit }} again={caught.filter((w) => tries.current.includes(w))} />;
  if (word && tracing) return <Trace {...{ word, look, art, speak }} inside={caught} onDone={shut} onBack={back} />;
  if (word) return <Ask {...{ word, look, art, speak, onAnswer }} onSlip={slip} onNet={() => setTracing(true)} onBack={back} />;
  const [tx, ty, tw] = SPOTS[words.indexOf(out[0])];
  return (
    <Stage art={art}>
      {out.map((w) => { const i = words.indexOf(w), [x, top, width] = SPOTS[i]; return <button key={w.id} className="hot nw-hop" aria-label={`Catch ${w.hanzi}`} style={{ left: x, top, width, animationDelay: `${i * -0.37}s` }} onClick={() => { play("tap"); setWord(w); }}><Imp word={w} mood="cheeky" /></button>; })}
      <Art svg={leaves} style={{ left: 630, top: 570, width: 240, pointerEvents: "none" }} />
      <Art svg={jarArt} style={{ left: 900, top: 500, width: 230 }} />
      <Art svg={kid} className="mirrored" style={{ left: 40, top: 440, width: 250 }} />
      {look.pet && <Art svg={petOf(look.pet).draw("happy")} style={{ left: 500, top: 600, width: 120 }} />}
      <Back onClick={leave} style={{ left: 20, top: 20 }} /><Title />
      <div className="talk" style={{ left: tx + tw / 2, top: ty - 122, transform: "translateX(-50%)", width: "max-content", pointerEvents: "none" }}><Zh t="你 nǐ|抓 zhuā|不 bu|到 dào|我 wǒ|！" /><b>You can't catch me!</b></div>
      <div className="pill" role="status" style={{ right: 20, top: 22 }}><b>{caught.length} of {words.length} caught</b></div>
      <div className="pill" style={{ left: 300, top: 755 }}><b>{slipped.length && left.length === out.length ? `${out.length > 1 ? "They are" : "It is"} back! Tap ${out.length > 1 ? "one " : ""}to catch it` : "Tap one to catch it"}</b></div>
    </Stage>
  );
}

const names = (words) => words.map((w) => w.hanzi).join("、");
function Caught({ progress, look, caught, jin, again, onAgain, onExit }) {
  const art = useMemo(() => ({ room: dojoScene({ lanterns: false }), rays: raysArt(), jar: jarOf(caught), kid: hero({ ...look, pose: "jump" }) }), []), out = naughty(progress);
  return (
    <Stage art={art.room}>
      <Art svg={art.rays} style={{ left: -330, top: -420, width: 1500, opacity: 0.6 }} />
      <Art svg={art.jar} style={{ left: 220, top: 150, width: 420 }} />
      <Art svg={art.kid} className="mirrored" style={{ left: 20, top: 420, width: 250 }} />
      <Scroll className="result" style={{ left: 680, top: 130, width: 460, boxSizing: "border-box" }}>
        <Zh t="抓 zhuā|住 zhù|了 le|！" /><b>You caught {caught.length} naughty word{caught.length === 1 ? "" : "s"}!</b>
        <div className="earned"><Coin /> +{jin} bonus Jin</div>
        {again.length > 0 && <p>{names(again)} slipped away, but you caught {again.length === 1 ? "it" : "them"} in the end!</p>}
        <p>{out.length ? <strong>{out.length > 3 ? `${out.length} more are` : `${names(out)} ${out.length === 1 ? "is" : "are"}`} still out there.</strong> : "In three days they will ask if you still know them."}</p>
        <div className="row">{out.length > 0 && <button className="btn" onClick={onAgain}><Zh t="再 zài|抓 zhuā" /><b>Catch more</b></button>}<button className={"btn" + (out.length ? " jade" : "")} onClick={onExit}><Zh t="回 huí|地 dì|图 tú" /><b>Back to map</b></button></div>
      </Scroll>
    </Stage>
  );
}

const SHELF = 4;
const Shelf = ({ words, mood, note }) => <div className="nw-shelf">{words.slice(0, SHELF).map((w) => <div key={w.id}><Imp word={w} mood={mood} /><b>{note(w)}</b></div>)}{words.length > SHELF && <b className="more">+{words.length - SHELF}</b>}</div>;

function Remember({ word, art, look, speak, onDone, onBack }) {
  const state = useQuestion(word, null, onDone), { right } = state;
  return (
    <Stage art={art}>
      <Art svg={useMemo(() => hero({ ...look, weapon: "none", pose: right ? "jump" : "idle" }), [right])} className="mirrored" style={{ left: 20, top: 400, width: 290 }} />
      <Imp word={word} mood={right ? "good" : right === false ? "cheeky" : "calm"} className={right === false ? "nw-off" : ""} style={{ left: 880, top: 380, width: 230 }} />
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="talk" role="status" style={{ left: 990, top: 250, transform: "translateX(-50%)", width: "max-content" }}>{right ? <><Zh t="太 tài|好 hǎo|了 le|！" /><b>You remember me!</b></> : right === false ? <><Zh t="我 wǒ|走 zǒu|了 le|！" /><b>Off I go again!</b></> : <><Zh t="你 nǐ|还 hái|记 jì|得 de|我 wǒ|吗 ma|？" /><b>Do you still remember me?</b></>}</div>
      <QuestionScroll state={state} speak={speak} style={{ left: 330, top: 100, width: 440 }} />
    </Stage>
  );
}

function Jar({ progress, look, speak, onAnswer, onAsked, onHunt, onExit }) {
  const [asking, setAsking] = useState(null), today = todayStr(), inside = inJar(progress), [first] = wantsOut(progress, today), good = starred(progress), loose = naughty(progress).length;
  const room = useMemo(() => dojoScene({ lanterns: false }), []), jarArt = useMemo(() => jarOf(inside), [progress.jar]);
  const inDays = (w) => { const n = daysBetween(today, progress.jar[w.id].due); return n < 1 ? "Today" : n === 1 ? "Tomorrow" : `In ${n} days`; };
  if (asking) return <Remember word={asking} art={room} look={look} speak={speak} onDone={(right) => { onAnswer(asking, right); onAsked(asking.id, right); setAsking(null); }} onBack={() => setAsking(null)} />;
  return (
    <Stage art={room}>
      <Back onClick={onExit} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 96, top: 54 }}><Zh t="我 wǒ|的 de|瓶 píng|子 zi" /><b>My jar</b></div>
      <Art svg={jarArt} style={{ left: 40, top: 220, width: 380 }} />
      <div className="case nw-later" style={{ left: 460, top: 60, width: 680 }}>
        {first && <><h3>Wants to come out today</h3><div className="nw-out"><Imp word={first} mood="calm" /><div><Zh t="你 nǐ|还 hái|记 jì|得 de|我 wǒ|吗 ma|？" /><p>Do you still remember me?</p></div><button className="btn" onClick={() => setAsking(first)}><Zh t="记 jì|得 de|！" /><b>Yes, I do!</b></button></div></>}
        {loose > 0 && !first && <div className="nw-out"><div><b>{loose} naughty word{loose === 1 ? " is" : "s are"} on the loose!</b></div><button className="btn" onClick={onHunt}><Zh t="去 qù|抓 zhuā" /><b>Catch {loose === 1 ? "it" : "them"}</b></button></div>}
        <h3>In the jar</h3>{inside.length ? <Shelf words={inside} mood="calm" note={inDays} /> : <p>Your jar is empty.</p>}
        <h3>They behave now{good.length ? `: ${good.length} ★` : ""}</h3>{good.length ? <Shelf words={good} mood="good" note={() => "Remembered ★"} /> : <p>Remember a word after three days and it gets a star.</p>}
      </div>
    </Stage>
  );
}

// start: "hunt" or "jar". onAsked: what he answered when a word wanted out
export default function Naughty({ start, ...props }) {
  const [at, setAt] = useState({ page: start, n: 0 }), hunt = () => setAt({ page: "hunt", n: at.n + 1 });
  return at.page === "hunt" ? <Hunt key={at.n} {...props} onAgain={hunt} /> : <Jar {...props} onHunt={hunt} />;
}

// over the list in My words, when there is something to do or to see
export function NaughtyBand({ progress, onHunt, onJar }) {
  const loose = naughty(progress), out = wantsOut(progress, todayStr()).length, kept = inJar(progress).length + starred(progress).length;
  if (!loose.length && !kept) return null;
  const show = loose.length ? loose : inJar(progress);
  return (
    <div className="case nw-band">
      <div className="who">{show.slice(0, 2).map((w) => <Imp key={w.id} word={w} mood={loose.length ? "cheeky" : "calm"} />)}</div>
      <div className="say">{loose.length ? <><Zh t="快 kuài|抓 zhuā|住 zhù|它 tā|们 men|！" /><b>{loose.length} naughty word{loose.length === 1 ? "" : "s"} got away. Catch {loose.length === 1 ? "it" : "them"} for bonus Jin!</b></> : <><Zh t="真 zhēn|棒 bàng|！" /><b>No naughty words on the loose.</b></>}</div>
      <div className="go">{kept > 0 && <button className="btn jade" onClick={onJar}>{out > 0 && <i className="bang" aria-label="A word wants to come out">!</i>}<Zh t="瓶 píng|子 zi" /><b>My jar</b></button>}
      {loose.length > 0 && <button className="btn" onClick={onHunt}><Zh t="去 qù|抓 zhuā" /><b>Catch {loose.length === 1 ? "it" : "them"}</b></button>}</div>
    </div>
  );
}
