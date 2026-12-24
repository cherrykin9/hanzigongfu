import { useEffect, useRef, useState } from "react";
import { Zh, Grid, Listen, Scroll, Stage, Art, Life, Back } from "./ui.jsx";
import { hero } from "../art/chars.js";
import { makeQuestion } from "./quiz.js";
import { WORDS } from "../words.js";

const RIGHT_MS = 1000, WRONG_MS = 2400; // longer after a miss so the right answer can be read

// One question from first look to moving on. onPick fires at once (for hits), onNext after the pause.
export function useQuestion(word, onPick, onNext) {
  const [q, setQ] = useState(() => makeQuestion(word, WORDS));
  const [picked, setPicked] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  function choose(choice) {
    if (picked !== null) return;
    const right = choice === q.answer;
    setPicked(choice);
    onPick?.(right);
    timer.current = setTimeout(() => {
      const next = onNext(right);
      if (next) { setQ(makeQuestion(next, WORDS)); setPicked(null); }
    }, right ? RIGHT_MS : WRONG_MS);
  }
  // number keys answer on a computer
  useEffect(() => {
    const onKey = (e) => {
      const choice = q.choices[e.key - 1];
      if (choice && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) choose(choice);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return { q, picked, right: picked === null ? null : picked === q.answer, choose };
}

export function QuestionScroll({ state: { q, picked, choose }, speak, style }) {
  const done = picked !== null;
  return (
    <Scroll className="ask" style={style}>
      <Zh t={q.mode === "meaning" ? "这 zhè|是 shì|什 shén|么 me|？" : "怎 zěn|么 me|读 dú|？"} />
      <b>{q.mode === "meaning" ? "What does it mean?" : "How do you read it?"}</b>
      <Grid hanzi={q.word.hanzi} size={204} />
      {/* sound would give a pinyin answer away */}
      <div className="hear">{q.mode === "meaning" || done ? <Listen onClick={() => speak(q.word.hanzi)} /> : null}</div>
      <div className="opts">
        {q.choices.map((c, i) => (
          <button key={c} aria-keyshortcuts={i + 1} className={"opt" + (done && c === q.answer ? " good" : done && c === picked ? " bad" : "") + (c.length > 26 ? " long" : "")} onClick={() => choose(c)}>
            {c}{done && c === q.answer ? " ✓" : done && c === picked ? " ✗" : ""}
          </button>
        ))}
      </div>
    </Scroll>
  );
}

// Hero and monster on either side of the question
export function Duel({ state, speak, look, heroHp, heroMax = 3, foe, foeHp, foeMax, art, onBack }) {
  const { right } = state;
  return (
    <Stage art={art} tint>
      <Art svg={hero({ ...look, pose: right ? "attack" : "idle" })} className={"fighter mirrored" + (right ? " lunge" : right === false ? " hurt" : "")} style={{ left: 0 }} />
      <Art svg={foe} className={"fighter foe" + (right === false ? " lunge" : right ? " hurt" : "")} style={{ left: 870 }} />
      <Life hp={heroHp} max={heroMax} style={{ left: 62 - (heroMax - 3) * 23, top: 262 }} />
      <Life hp={foeHp} max={foeMax} style={{ left: 934, top: foeMax > 4 ? 226 : 262 }} />
      <QuestionScroll state={state} speak={speak} style={{ left: 350, top: 34, width: 480 }} />
      {onBack && <Back onClick={onBack} style={{ left: 20, top: 20 }} />}
    </Stage>
  );
}
