// The games at the end of class: Listening, Lightning, Match and Fill the gap. onComplete gets the Chi earned.
import { useEffect, useRef, useState } from "react";
import { WORDS, sayOf } from "../words.js";
import { gapQuestion, makeQuestion, plain, shuffle } from "./quiz.js";
import { play } from "./sound.js";
import { Zh, Dots, Grid } from "./ui.jsx";
import { useQuestion, useNumberKeys, QuestionScroll } from "./Question.jsx";

const Card = ({ children, className = "" }) => <div className={"gap " + className}>{children}</div>;
const mark = (done, c, picked, answer) => (!done ? "" : c === answer ? " good" : c === picked ? " bad" : "");

export function Listening({ words, speak, onComplete }) {
  const [idx, setIdx] = useState(0);
  const right = useRef(0);
  const state = useQuestion(words[0], (ok) => { if (ok) right.current += 1; }, () => {
    if (idx + 1 === words.length) return void onComplete(right.current * 15);
    setIdx(idx + 1);
    return { word: words[idx + 1], mode: state.q.mode }; // stays on reading after "No sound?"
  }, "sound");
  useEffect(() => {
    if (state.q.mode !== "sound") return;
    const t = setTimeout(() => speak(sayOf(words[idx])), 400);
    return () => clearTimeout(t);
  }, [idx]);
  return <QuestionScroll state={state} speak={speak} box={Card} top={<Dots done={idx} total={words.length} />} />;
}

const LIMIT = 6000;
export function Lightning({ words, speak, onComplete }) {
  const [idx, setIdx] = useState(0);
  const [q, setQ] = useState(() => makeQuestion(words[0], WORDS, "meaning"));
  const [picked, setPicked] = useState(null); // "" = out of time
  const [left, setLeft] = useState(LIMIT);
  const chi = useRef(0);
  const word = words[idx], done = picked !== null;

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => {
        if (idx + 1 === words.length) return onComplete(chi.current);
        setIdx(idx + 1); setQ(makeQuestion(words[idx + 1], WORDS, "meaning")); setPicked(null); setLeft(LIMIT);
      }, picked === q.answer ? 700 : 1500); // a miss needs longer to read
      return () => clearTimeout(t);
    }
    const start = Date.now();
    const t = setInterval(() => {
      const rest = Math.max(0, LIMIT - (Date.now() - start));
      setLeft(rest);
      if (!rest) { play("wrong"); setPicked(""); }
    }, 50);
    return () => clearInterval(t);
  }, [idx, done]);

  function choose(c) {
    if (done) return;
    play(c === q.answer ? "right" : "wrong");
    if (c === q.answer) chi.current += 10 + Math.round((left / LIMIT) * 15);
    setPicked(c);
  }
  useNumberKeys(q.choices, choose);
  return (
    <Card>
      <Dots done={idx} total={words.length} />
      <Zh t="快 kuài|！|快 kuài|！" /><b>Quick! What does it mean?</b>
      <div className="clock" role="img" aria-label="Time left"><i className={left < LIMIT * 0.3 ? "low" : ""} style={{ width: `${(left / LIMIT) * 100}%` }} /></div>
      <button className="mid" aria-label={`Listen: ${word.hanzi}`} onClick={() => speak(sayOf(word))}><Grid hanzi={word.hanzi} size={176} /><em>{word.pinyin}</em></button>
      <div className="opts">
        {q.choices.map((c, i) => <button key={c} aria-keyshortcuts={i + 1} className={"opt" + mark(done, c, picked, q.answer) + (c.length > 26 ? " long" : "")} onClick={() => choose(c)}>{c}</button>)}
      </div>
    </Card>
  );
}

export function Match({ words: all, onComplete }) {
  const [byMeaning] = useState(() => Math.random() < 0.5);
  const label = (w) => (byMeaning ? plain(w.meaning) : w.pinyin);
  const [words] = useState(() => all.filter((w, i) => all.findIndex((x) => label(x) === label(w)) === i)); // 他 and 她 are both tā
  const [left] = useState(() => shuffle(words));
  const [right] = useState(() => shuffle(words));
  const [chosen, setChosen] = useState(null); // id of the character tapped
  const [matched, setMatched] = useState([]);
  const [wrong, setWrong] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  function pair(id) {
    if (!chosen) return;
    setChosen(null);
    clearTimeout(timer.current);
    play(id === chosen ? "right" : "wrong");
    if (id !== chosen) {
      setWrong(id);
      timer.current = setTimeout(() => setWrong(null), 600);
      return;
    }
    const now = [...matched, id];
    setMatched(now); setWrong(null);
    if (now.length === words.length) timer.current = setTimeout(() => onComplete(25), 700);
  }
  const tile = (w, onClick, extra, label) => <button key={w.id} disabled={matched.includes(w.id)} className={"opt " + (matched.includes(w.id) ? "paired" : extra)} onClick={onClick}>{label}</button>;
  return (
    <Card>
      <Dots done={matched.length} total={words.length} />
      <Zh t="找 zhǎo|朋 péng|友 you" /><b>Tap a character, then {byMeaning ? "what it means" : "how to read it"}</b>
      <div className="pairs">
        <div>{left.map((w) => tile(w, () => { play("tap"); setChosen(w.id); }, chosen === w.id ? "sel" : "", <span className="zh" lang="zh-CN">{w.hanzi}</span>))}</div>
        <div>{right.map((w) => tile(w, () => pair(w.id), wrong === w.id ? "bad" : "", label(w)))}</div>
      </div>
    </Card>
  );
}

// The sentence is missing one character. It is read aloud once he has answered.
export function FillGap({ words, speak, onComplete }) {
  const [idx, setIdx] = useState(0);
  const [q, setQ] = useState(() => gapQuestion(words[0], WORDS));
  const [picked, setPicked] = useState(null);
  const right = useRef(0), timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const word = words[idx], done = picked !== null;

  function choose(c) {
    if (done) return;
    setPicked(c);
    if (c === q.answer) right.current += 1;
    play(c === q.answer ? "right" : "wrong");
    setTimeout(() => speak(word.example), 450); // after the chime
    timer.current = setTimeout(() => {
      if (idx + 1 === words.length) return onComplete(right.current * 15);
      setIdx(idx + 1); setQ(gapQuestion(words[idx + 1], WORDS)); setPicked(null);
    }, c === q.answer ? 2600 : 3600); // long enough to hear the sentence
  }
  useNumberKeys(q.choices, choose);
  return (
    <Card>
      <Dots done={idx} total={words.length} />
      <Zh t="少 shǎo|了 le|哪 nǎ|个 ge|字 zì|？" /><b>Which character is missing?</b>
      <p className="zh line" lang="zh-CN">{q.parts.map((part, i) => <span key={i}>{i > 0 && <i className={done ? "in" : ""}>{done ? q.answer : ""}</i>}{part}</span>)}</p>
      <b className="en">{word.exampleMeaning}</b>
      <div className="tiles3">
        {q.choices.map((c, i) => <button key={c} aria-keyshortcuts={i + 1} className={"tile3" + mark(done, c, picked, q.answer)} onClick={() => choose(c)}><Grid hanzi={c} size={108} /></button>)}
      </div>
    </Card>
  );
}
