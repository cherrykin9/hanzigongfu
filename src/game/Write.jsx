// Writing one character: watch the strokes, trace them, then write from memory. Stroke checking is hanzi-writer's.
import { useEffect, useMemo, useRef, useState } from "react";
import { teacher } from "../art/chars.js";
import { dojoScene } from "../art/scenes.js";
import { INK, RED } from "../art/kit.js";
import { sayOf } from "../words.js";
import { WRITE } from "../write.js";
import { play } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Listen } from "./ui.jsx";

const SIZE = 480;
const STEPS = [["看 kàn", "Watch"], ["描 miáo", "Trace"], ["写 xiě", "On your own"]];

const books = {}; // one download per level; characters outside the writing list are in 64 small files
export const bookOf = (name) => (books[name] ||= fetch(`/strokes/${name}.json`)
  .then((r) => { if (!r.ok) throw new Error(`strokes ${r.status}`); return r.json(); })
  .catch((e) => { delete books[name]; throw e; }));
// undefined for a character we have no strokes for
export const strokesFor = (hanzi) => bookOf(["P1", "P2"].find((l) => WRITE[l].some((w) => w.hanzi === hanzi))?.toLowerCase() || `more/${hanzi.codePointAt(0) % 64}`).then((book) => book[hanzi]);
export const loadWriting = (word) => Promise.all([import("hanzi-writer"), strokesFor(word.hanzi)]).then(([lib, strokes]) => ({ HanziWriter: lib.default, strokes }));

// where a finger writes, `size` wide. Safari can leave the stage's scaling out of getScreenCTM, which would put his strokes in the wrong place
export function strokePaper(size) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.getScreenCTM = () => { const r = svg.getBoundingClientRect(); return Object.assign(svg.createSVGMatrix(), { a: r.width / size, d: r.height / size, e: r.left, f: r.top }); };
  return svg;
}

export default function Write({ word, speak, onDone, onBack, doneLabel = ["下 xià|一 yí|个 gè", "Next"] }) {
  const paper = useRef(null);
  const [kit, setKit] = useState(null);
  const [failed, setFailed] = useState(false);
  const [step, setStep] = useState(0); // 0 watch, 1 trace, 2 on his own, 3 finished
  const [after, setAfter] = useState(1); // the step that follows watching
  const [stroke, setStroke] = useState(0);
  const [misses, setMisses] = useState(0);
  const scene = useMemo(() => dojoScene({ lanterns: false }), []), master = useMemo(teacher, []);

  useEffect(() => {
    let gone = false;
    loadWriting(word).then((k) => !gone && setKit(k)).catch(() => !gone && setFailed(true));
    return () => { gone = true; };
  }, []);

  useEffect(() => {
    if (!kit) return;
    let gone = false, timer;
    const svg = strokePaper(SIZE);
    paper.current.append(svg);
    const writer = kit.HanziWriter.create(svg, word.hanzi, {
      width: SIZE, height: SIZE, padding: 0, charDataLoader: () => kit.strokes,
      showCharacter: step === 3, showOutline: step < 2, strokeColor: INK, outlineColor: "#E9E2D2", highlightColor: RED, drawingColor: INK, drawingWidth: 22,
      strokeAnimationSpeed: 0.8, delayBetweenStrokes: 350,
    });
    setStroke(0); setMisses(0);
    if (step === 0) timer = setTimeout(() => writer.animateCharacter({ onComplete: ({ canceled }) => { if (!canceled && !gone) timer = setTimeout(() => setStep(after), 700); } }), 500);
    if (step === 1 || step === 2) writer.quiz({
      leniency: 1.2, showHintAfterMisses: 3, markStrokeCorrectAfterMisses: 8, // never stuck for good
      onMistake: (d) => !gone && setMisses(d.mistakesOnStroke),
      onCorrectStroke: (d) => { if (!gone) { setStroke(d.strokeNum + 1); setMisses(0); } },
      onComplete: () => { play("right"); timer = setTimeout(() => !gone && setStep(step + 1), 900); },
    });
    return () => { gone = true; clearTimeout(timer); writer.cancelQuiz(); svg.remove(); };
  }, [kit, step]);

  const total = kit?.strokes.strokes.length;
  const say = failed ? ["没 méi|有 yǒu|网 wǎng", "Writing needs the internet."]
    : step === 0 ? ["看 kàn|我 wǒ|写 xiě", "Watch how I write it."]
    : step === 3 ? ["写 xiě|得 de|真 zhēn|好 hǎo|！", "Beautiful writing!"]
    : misses >= 3 ? ["看 kàn|红 hóng|色 sè|的 de", "Watch the red stroke."]
    : misses ? ["再 zài|试 shì|一 yí|下 xià", "Try that stroke again."]
    : step === 1 ? ["慢 màn|慢 màn|写 xiě", "Follow the red line."] : ["你 nǐ|会 huì|的 de|！", "Now you try!"];
  const guide = step === 1 && kit?.strokes.medians[stroke];
  const again = () => { setAfter(step); setStep(0); };

  return (
    <Stage art={scene}>
      <Art svg={master} style={{ left: 24, top: 380, width: 235 }} />
      <div className="talk" role="status" style={{ left: 26, top: 236 }}><Zh t={say[0]} /><b>{say[1]}</b></div>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <Scroll className="writing" style={{ left: 300, top: 66, width: 560 }}>
        <div className="steps">{STEPS.map(([zh, en], i) => <span key={en} className={i < step ? "done" : i === step ? "now" : ""}><Zh t={zh} /><b>{en}{i < step ? " ✓" : ""}</b></span>)}</div>
        <div className="sheet" ref={paper}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" /></svg>
          {guide && (
            <svg className="guide" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(0 900) scale(1 -1)">
              <polyline points={guide.join(" ")} /><circle cx={guide[0][0]} cy={guide[0][1]} r="32" />
            </g></svg>
          )}
        </div>
        <p className="count">{failed ? "The strokes could not load." : !kit ? "Getting the brush ready…" : step === 3 || step === 0 ? `${total} stroke${total === 1 ? "" : "s"}` : `Stroke ${Math.min(stroke + 1, total)} of ${total}`}</p>
      </Scroll>
      <div className="wcard" style={{ left: 900, top: 120, width: 250 }}>
        <em>{word.pinyin}</em><b>{word.meaning}</b><Listen onClick={() => speak(sayOf(word))} />
        <hr /><span className="zh" lang="zh-CN">{word.example}</span><small>{word.exampleMeaning}</small>
      </div>
      {(step === 1 || step === 2) && <button className="btn jade" style={{ left: 922, top: 640, width: 206 }} onClick={again}><Zh t="再 zài|看 kàn" /><b>Show me again</b></button>}
      {(step === 3 || failed) && <button className="btn big" style={{ left: 916, top: 620, width: 218 }} onClick={() => onDone(step === 3)}><Zh t={doneLabel[0]} /><b>{doneLabel[1]}</b></button>}
    </Stage>
  );
}
