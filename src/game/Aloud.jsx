// 读一读: he reads a sentence aloud, hears the game's voice and his own, and says himself if they are the same. Nobody marks him.
import { useEffect, useMemo, useRef, useState } from "react";
import { ALOUD, ALOUD_JIN, aloudReady, aloudRound, lineOf } from "./aloud.js";
import { useRecorder } from "./recorder.js";
import { Room } from "./ClassRoom.jsx";
import { fanfare, hush } from "./sound.js";
import { Zh, Art, Scroll, Speaker, Coin } from "./ui.jsx";
import { micArt } from "../art/gates.js";

const BOX = { left: 390, top: 130, width: 500, boxSizing: "border-box" };
const Title = ({ step }) => <><div className="sign now" style={{ left: 104, top: 54 }}><Zh t="读 dú|一 yi|读 dú" /><b>Say it aloud</b></div>{step < ALOUD && <div className="pill" style={{ right: 60, top: 62 }}><b>{step + 1} / {ALOUD}</b></div>}</>;
const Line = ({ line, all }) => <span className={"zh al-line" + (line.length > 8 ? " long" : "")} lang="zh-CN">{line.map((u, i) => (u.py ? <ruby key={i}>{u.c}{(all || !u.met) && <rt>{u.py}</rt>}</ruby> : u.c))}</span>;

// bars that follow his voice
function Voice({ level }) {
  const bars = useRef(null);
  useEffect(() => {
    const last = Array(24).fill(0); let frame, at = 0;
    const draw = (t) => {
      if (t - at > 60) { at = t; last.shift(); last.push(level.current); [...bars.current.children].forEach((b, i) => { b.style.height = `${8 + last[i] * 72}px`; }); }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <div className="al-voice" ref={bars} aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <i key={i} />)}</div>;
}

function Sentence({ word, line, speak, onNext }) {
  const [show, setShow] = useState(false), [at, setAt] = useState("read"), [url, setUrl] = useState(null), [quiet, setQuiet] = useState(false); // at: "read" or "compare"
  const [heard, setHeard] = useState({}), [playing, setPlaying] = useState(false), sound = useRef(null);
  const mic = useRecorder((mine) => { setQuiet(!mine); if (mine) { setUrl(mine); setHeard({}); setAt("compare"); } });
  useEffect(() => { if (mic.state === "on") return hush(0); }, [mic.state]); // no music in his recording
  const release = useRef(null), hushStop = () => { release.current?.(); release.current = null; };
  const still = () => { sound.current?.pause(); sound.current = null; hushStop(); setPlaying(false); };
  useEffect(() => () => { still(); if (url) URL.revokeObjectURL(url); }, [url]);

  const teacher = () => { still(); setHeard((h) => ({ ...h, teacher: true })); speak(word.example); };
  function me() {
    still();
    window.speechSynthesis?.cancel();
    const a = (sound.current = new Audio(url));
    release.current = hush(0);
    setPlaying(true);
    setHeard((h) => ({ ...h, me: true }));
    a.onended = a.onerror = () => sound.current === a && still();
    a.play().catch(() => sound.current === a && still());
  }
  const again = () => { still(); setUrl(null); setAt("read"); };

  if (at === "compare") {
    const both = heard.teacher && (heard.me || !url);
    return (
      <Scroll className="ask aloud" style={BOX}>
        <Line line={line} all />
        <p className="mean">{word.exampleMeaning}</p>
        <div className="al-two">
          <button className="btn small jade" onClick={teacher}><Speaker /><Zh t="老 lǎo|师 shī" /><b>Teacher</b></button>
          {url && <button className={"btn small" + (playing ? " on" : "")} onClick={me}><Speaker /><Zh t="我 wǒ" /><b>Me</b></button>}
        </div>
        {url ? <><Zh t="一 yí|样 yàng|吗 ma|？" /><b>{both ? "Do they sound the same?" : "Listen to both first"}</b></> : <><Zh t="听 tīng|一 yi|听 tīng" /><b>Listen, then say it once more</b></>}
        <div className="row"><button className="btn small gold" disabled={!both} onClick={again}><Zh t="再 zài|来 lái" /><b>Again</b></button><button className="btn small jade" disabled={!both} onClick={() => { still(); onNext(); }}><Zh t={url ? "一 yí|样 yàng" : "好 hǎo|了 le"} /><b>{url ? "Same" : "Done"}</b></button></div>
      </Scroll>
    );
  }
  const on = mic.state === "on";
  return (
    <Scroll className="ask aloud" style={BOX}>
      <Line line={line} all={show} />
      {on ? <><Voice level={mic.level} /><b role="status" className="live">Listening…</b><button className="btn big jade" onClick={mic.stop}><Zh t="好 hǎo|了 le" /><b>Done</b></button></>
        : mic.state === "blocked" ? <>
          <p role="status">The microphone is off, so the game cannot play your voice back. Read it aloud anyway!</p>
          <button className="btn" onClick={() => setAt("compare")}><Zh t="读 dú|好 hǎo|了 le" /><b>I read it</b></button>
          <p>For parents: allow the microphone for this page in the browser's settings, then open the game again.</p>
        </> : <>
          <button className={"btn small " + (show ? "jade" : "gold")} aria-pressed={show} onClick={() => setShow(!show)}><Zh t="拼 pīn|音 yīn" /><b>{show ? "Hide" : "Show"}</b></button>
          <button className="btn al-mic" aria-label="Tap and read aloud" disabled={mic.state === "asking"} onClick={() => { window.speechSynthesis?.cancel(); setQuiet(false); mic.start(); }}><Art svg={micArt()} /></button>
          <b role="status">{quiet ? "I could not hear you. Try again, a bit louder!" : mic.state === "asking" ? "Tap Allow to use the microphone" : "Tap and read aloud"}</b>
        </>}
    </Scroll>
  );
}

export default function Aloud({ progress, look, speak, onDone, onExit }) {
  const [round] = useState(() => aloudRound(progress).map((word) => ({ word, line: lineOf(progress, word) }))), [step, setStep] = useState(0), [paid, setPaid] = useState(null);
  const next = () => { setStep(step + 1); if (step + 1 === ALOUD) { setPaid(onDone()); fanfare(); } };
  const over = step === ALOUD;
  const say = useMemo(() => (over ? ["读 dú|得 de|真 zhēn|好 hǎo|！", "You read so well!"] : ["请 qǐng|你 nǐ|读 dú", "Please read it"]), [over]);
  return (
    <Room look={look} pose={over ? "jump" : undefined} say={say} onBack={onExit}>
      <Title step={step} />
      {over ? (
        <Scroll className="result" style={BOX}>
          <Zh t="读 dú|完 wán|了 le|！" /><b>All five read aloud</b>
          {paid > 0 ? <div className="earned"><Coin /> +{paid} bonus Jin</div> : <p>Bonus Jin again tomorrow. This one was just for fun!</p>}
          <button className="btn" onClick={onExit}><Zh t="好 hǎo" /><b>Back to My words</b></button>
        </Scroll>
      ) : <Sentence key={step} {...round[step]} speak={speak} onNext={next} />}
    </Room>
  );
}

// in My words, once he can read enough sentences
export function AloudBand({ progress, today, onStart }) {
  if (!aloudReady(progress)) return null;
  return (
    <div className="case nw-band">
      <div className="who gt-who"><Art svg={micArt("#D8432F")} /></div>
      <div className="say"><Zh t="读 dú|一 yi|读 dú" /><b>{progress.aloudDay === today ? "Read five more, just for fun" : `Read five sentences: ${ALOUD_JIN} Jin`}</b></div>
      <div className="go"><button className="btn" onClick={onStart}><Zh t="去 qù|读 dú" /><b>Read</b></button></div>
    </div>
  );
}
