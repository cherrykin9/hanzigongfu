import { useEffect, useRef, useState } from "react";
import { WORDS } from "../words.js";
import { gapQuestion } from "./quiz.js";
import { Zh, Dots, Grid } from "./ui.jsx";

// Mini-game: the sentence is missing one character. It is read aloud once he has answered.
export default function FillGap({ words, speak, onComplete }) {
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
    speak(word.example);
    timer.current = setTimeout(() => {
      if (idx + 1 === words.length) return onComplete(right.current * 15);
      setIdx(idx + 1); setQ(gapQuestion(words[idx + 1], WORDS)); setPicked(null);
    }, c === q.answer ? 2200 : 3200); // long enough to hear the sentence
  }
  // number keys answer on a computer, as in fights
  useEffect(() => {
    const onKey = (e) => { const c = q.choices[e.key - 1]; if (c && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) choose(c); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <div className="gap">
      <Dots done={idx} total={words.length} />
      <Zh t="少 shǎo|了 le|哪 nǎ|个 ge|字 zì|？" /><b>Which character is missing?</b>
      <p className="zh line" lang="zh-CN">{q.parts.map((part, i) => <span key={i}>{i > 0 && <i className={done ? "in" : ""}>{done ? q.answer : ""}</i>}{part}</span>)}</p>
      <b className="en">{word.exampleMeaning}</b>
      <div className="tiles3">
        {q.choices.map((c, i) => <button key={c} aria-keyshortcuts={i + 1} className={"tile3" + (done && c === q.answer ? " good" : done && c === picked ? " bad" : "")} onClick={() => choose(c)}><Grid hanzi={c} size={108} /></button>)}
      </div>
    </div>
  );
}
