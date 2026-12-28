import { useEffect, useMemo, useRef, useState } from "react";
import { Zh, Speaker, Grid, Listen, Scroll, Stage, Art, Life, Plus } from "./ui.jsx";
import { hero } from "../art/chars.js";
import { moves, strike } from "../art/strikes.js";
import { petOf, PET_SCALE } from "../art/pets.js";
import { makeQuestion, plain } from "./quiz.js";
import { webArt } from "../art/demons.js";
import { WORDS, sayOf } from "../words.js";
import { cheerFor } from "./petplay.js";
import { play, hush } from "./sound.js";

const RIGHT_MS = 1000, WRONG_MS = 2400, GOLD_MS = 2700; // longer after a miss so the right answer can be read, and while "You mastered it!" is up

// Number keys answer on a computer.
export function useNumberKeys(choices, choose) {
  useEffect(() => {
    const onKey = (e) => {
      const choice = choices[e.key - 1];
      if (choice && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) choose(choice);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
}

// Escape does what the back arrow does.
export function useEscape(leave) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && !e.repeat && leave();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
}

// The Spider Demon's web over part of the character: on one side or the other, always the same for a character
const WEB = `<svg viewBox="-60 -60 120 120">${webArt(58)}</svg>`;
const Web = ({ word }) => <div className={"webs" + (word.hanzi.charCodeAt(0) % 2 ? " other" : "")} aria-hidden="true"><Art svg={WEB} /><Art svg={WEB} /></div>;

// One question from first look to moving on. onPick fires at once (for hits) and says "gold" when that mastered the character, onNext after the pause and returns the next word.
// mode picks the kind of question; without it, meaning or reading at random.
export function useQuestion(word, onPick, onNext, mode) {
  const [q, setQ] = useState(() => makeQuestion(word, WORDS, mode));
  const [picked, setPicked] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { if (q.mode === "sound") return hush(0); }, [q.mode]); // no music while he has to listen
  function choose(choice) {
    if (picked !== null) return;
    const right = choice === q.answer;
    setPicked(choice);
    play(right ? "right" : "wrong");
    const gold = onPick?.(right) === "gold";
    timer.current = setTimeout(() => {
      const next = onNext(right);
      if (next) { setQ(next.mode ? makeQuestion(next.word, WORDS, next.mode) : makeQuestion(next, WORDS)); setPicked(null); }
    }, gold ? GOLD_MS : right ? RIGHT_MS : WRONG_MS);
  }
  useNumberKeys(q.choices, choose);
  return { q, picked, right: picked === null ? null : picked === q.answer, choose, change: (newMode) => setQ(makeQuestion(q.word, WORDS, newMode)) };
}

export function QuestionScroll({ state: { q, picked, choose, change }, speak, style, box: Box = Scroll, top, say = ["听 tīng|一 yì|听 tīng", "Which one did you hear?"] }) {
  const done = picked !== null;
  const mark = (c) => (done && c === q.answer ? " good" : done && c === picked ? " bad" : "");
  if (q.mode === "sound") return (
    <Box className="ask" style={style}>
      {top}
      <Zh t={say[0]} /><b>{say[1]}</b>
      <button className="btn jade ear" onClick={() => speak(sayOf(q.word))}><Speaker /><b>Hear it again</b></button>
      <div className="tiles3">
        {q.choices.map((c, i) => <button key={c} aria-keyshortcuts={i + 1} className={"tile3" + mark(c)} onClick={() => choose(c)}><Grid hanzi={c} size={108} /></button>)}
      </div>
      <button className="mute" disabled={done} onClick={() => change("pinyin")}>No sound? Read it instead</button>
    </Box>
  );
  if (q.mode === "look") return (
    <Box className="ask" style={style}>
      {top}
      <Zh t="哪 nǎ|个 ge|是 shì|真 zhēn|的 de|？" /><b>Which one is the real one?</b>
      <div className="what"><em>{q.word.pinyin}</em><b>{plain(q.word.meaning)}</b></div>
      <div className="tiles3">
        {q.choices.map((c, i) => <button key={c} aria-keyshortcuts={i + 1} className={"tile3" + mark(c)} onClick={() => choose(c)}><Grid hanzi={c} size={108} /></button>)}
      </div>
      <p>They look alike. Look carefully!</p>
    </Box>
  );
  const means = q.mode !== "pinyin";
  return (
    <Box className="ask" style={style}>
      {top}
      <Zh t={means ? "这 zhè|是 shì|什 shén|么 me|？" : "怎 zěn|么 me|读 dú|？"} />
      <b>{means ? "What does it mean?" : "How do you read it?"}</b>
      <Grid hanzi={q.word.hanzi} size={204}>{q.mode === "web" && !done && <Web word={q.word} />}</Grid>
      {/* sound would give a pinyin answer away */}
      <div className="hear">{means || done ? <Listen onClick={() => speak(sayOf(q.word))} /> : null}</div>
      <div className="opts">
        {q.choices.map((c, i) => (
          <button key={c} aria-keyshortcuts={i + 1} className={"opt" + mark(c) + (c.length > 26 ? " long" : "")} onClick={() => choose(c)}>
            {c}{done && c === q.answer ? " ✓" : done && c === picked ? " ✗" : ""}
          </button>
        ))}
      </div>
    </Box>
  );
}

// His pet stands by him in a fight and cheers
export function Cheer({ look, right }) {
  const n = useRef(0), [quiet, setQuiet] = useState(false);
  useEffect(() => { if (right !== null) n.current++; else { const t = setTimeout(() => setQuiet(true), 2500); return () => clearTimeout(t); } }, [right]);
  const svg = useMemo(() => look.pet && petOf(look.pet).draw(right ? "happy" : "idle"), [look.pet?.id, right]);
  if (!look.pet) return null;
  const w = 100 * PET_SCALE[look.pet.size], [zh, en] = cheerFor(right, n.current);
  return (
    <>
      <Art svg={svg} className={right ? "hop" : ""} style={{ left: 336 - w, top: 790 - w * 1.19, width: w }} />
      {(right !== null || !quiet) && <div key={String(right)} className="talk cheer" style={{ left: 262, top: 706 - w * 1.19 }}><Zh t={zh} /><b>{en}</b></div>}
    </>
  );
}

const STRIKE_MS = 750, still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// The hero in a fight: horse stance while he thinks, bow stance for a right answer. The staff spins and the sabre sweeps, in front of the question.
export function Fighter({ look, right, className = "" }) {
  const [t, setT] = useState(null), svg = useMemo(() => (t === null ? hero({ ...look, pose: right ? "gongbu" : "mabu" }) : strike(look, t)), [look, right, t]);
  useEffect(() => {
    if (!right || !moves(look.weapon) || still()) return;
    let frame, start;
    const step = (now) => { start ??= now; const at = Math.min(1, (now - start) / STRIKE_MS); setT(Math.round(at * 24) / 24); if (at < 1) frame = requestAnimationFrame(step); }; // 24 pictures are enough, and lighter than one a frame
    frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); setT(null); };
  }, [right]);
  return <Art svg={svg} className={"mirrored striker " + (right ? "front " : "") + className} />;
}
const struck = (right) => "fighter" + (right ? " lunge" : right === false ? " hurt" : "");
export const FightHero = ({ look, right }) => <Fighter look={look} right={right} className={struck(right)} />;

// Hero and monster on either side of the question
export function Duel({ state, speak, look, heroHp, heroMax = 3, foe, foeHp, foeMax, still, big, pay }) {
  const { right } = state;
  return (
    <Stage tint>
      <FightHero look={look} right={right} />
      <Art svg={foe} className={"fighter foe" + (right === false && !still ? " lunge" : right ? " hurt" : "")} style={big ? { left: 820, top: 268, width: 350 } : { left: 870 }} />
      <Cheer look={look} right={right} />
      {pay > 0 && <Plus n={pay} className="float" style={{ left: 940, top: 196 }} />}
      <Life hp={heroHp} max={heroMax} style={{ left: 62 - (heroMax - 3) * 23, top: 262 }} />
      <Life hp={foeHp} max={foeMax} style={{ left: big ? 900 : 934, top: big ? 212 : 262 }} />
      <QuestionScroll state={state} speak={speak} style={{ left: 350, top: 34, width: 480 }} />
    </Stage>
  );
}
