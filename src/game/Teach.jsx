// In the Book 2B story he teaches the Demon King to write: he traces a character and the king copies each stroke. No dots or Jin.
import { useEffect, useMemo, useRef, useState } from "react";
import { necromancer } from "../art/chars.js";
import { INK, RED } from "../art/kit.js";
import { sayOf } from "../words.js";
import { writeLevel } from "../write.js";
import { loadWriting, strokePaper } from "./Write.jsx";
import { play } from "./sound.js";
import { Zh, Art, Grid, Listen } from "./ui.jsx";

const SIZE = 330;
const CROSS = "M0 512H1024M512 0V1024M0 0L1024 1024M1024 0L0 1024";

function TeachOne({ word, speak, onDone }) {
  const paper = useRef(null), known = !writeLevel(word); // no strokes for this one: he can write it already
  const [kit, setKit] = useState(null), [failed, setFailed] = useState(false), [stroke, setStroke] = useState(0), [finished, setFinished] = useState(false);
  const king = useMemo(() => necromancer({ glad: true }), []), done = finished || failed || known;

  useEffect(() => {
    let gone = false;
    speak(sayOf(word));
    if (!known) loadWriting(word).then((k) => !gone && setKit(k)).catch(() => !gone && setFailed(true));
    return () => { gone = true; };
  }, []);
  useEffect(() => {
    if (!kit) return;
    let gone = false;
    const svg = strokePaper(SIZE);
    paper.current.append(svg);
    const writer = kit.HanziWriter.create(svg, word.hanzi, {
      width: SIZE, height: SIZE, padding: 0, charDataLoader: () => kit.strokes, showCharacter: false, showOutline: true,
      strokeColor: INK, outlineColor: "#E9E2D2", highlightColor: RED, drawingColor: INK, drawingWidth: 18,
    });
    writer.quiz({
      leniency: 1.2, showHintAfterMisses: 2, markStrokeCorrectAfterMisses: 6, // never stuck for good
      onCorrectStroke: (d) => { if (!gone) { play("tap"); setStroke(d.strokeNum + 1); } },
      onComplete: () => { if (!gone) { play("right"); setFinished(true); } },
    });
    return () => { gone = true; writer.cancelQuiz(); svg.remove(); };
  }, [kit]);

  const guide = !done && kit?.strokes.medians[stroke];
  const [zh, en] = finished ? ["他 tā|会 huì|写 xiě|了 le|！", "Now he can write it!"] : failed || known ? ["他 tā|会 huì|写 xiě|这 zhè|个 ge|！", "He can write this one!"] : ["你 nǐ|写 xiě|，|他 tā|学 xué", "You write, and he copies you"];
  return (
    <div className="case teach">
      <div role="status"><Zh t={zh} /><b>{en}</b></div>
      <div className="two">
        <div>
          {failed || known ? <Grid hanzi={word.hanzi} size={SIZE} /> : (
            <div className="sheet" ref={paper}>
              <svg viewBox="0 0 1024 1024" aria-hidden="true"><path d={CROSS} /></svg>
              {guide && <svg className="guide" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(0 900) scale(1 -1)"><polyline points={guide.join(" ")} /><circle cx={guide[0][0]} cy={guide[0][1]} r="32" /></g></svg>}
            </div>
          )}
          <i>{word.pinyin}</i><b>{word.meaning}</b>
        </div>
        <div className="pupil">
          {failed || known ? <div className="his flat"><Grid hanzi={word.hanzi} size={156} /></div>
            : <svg className="his" viewBox="0 0 1024 1024" aria-hidden="true"><path d={CROSS} className="cross" /><g transform="rotate(-6 512 512) translate(50 900) skewX(5) scale(1 -1)">{kit?.strokes.strokes.slice(0, finished ? undefined : stroke).map((d, i) => <path key={i} d={d} />)}</g></svg>}
          <Art svg={king} />
        </div>
      </div>
      <div className="row"><Listen onClick={() => speak(sayOf(word))} />{done && <button className="btn" autoFocus onClick={onDone}><Zh t="下 xià|一 yí|个 gè" /><b>Next</b></button>}</div>
    </div>
  );
}

export default function Teach({ words, speak, onDone }) {
  const [at, setAt] = useState(0);
  return <TeachOne key={at} word={words[at]} speak={speak} onDone={() => (at + 1 < words.length ? setAt(at + 1) : onDone())} />;
}
