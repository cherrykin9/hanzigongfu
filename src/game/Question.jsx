import { useEffect, useMemo, useRef, useState } from "react";
import { Zh, Speaker, Grid, Listen, Scroll, Stage, Art, Life, Plus } from "./ui.jsx";
import { hero } from "../art/chars.js";
import { STRIKE_MS, HIT_AT, attack, block } from "../art/strikes.js";
import { petOf, PET_SCALE } from "../art/pets.js";
import { makeQuestion, plain } from "./quiz.js";
import { webArt } from "../art/demons.js";
import { WORDS, sayOf } from "../words.js";
import { cheerFor } from "./petplay.js";
import { play, hush } from "./sound.js";

const RIGHT_MS = 1000, WRONG_MS = 2400, GOLD_MS = 2700; // longer after a miss so the right answer can be read, and while "You mastered it!" is up

// The block after a wrong answer: he reads the right one, a ring closes in, and a tap while it is gold saves the heart
const READ_MS = 1300, RING_MS = 1000, GUARD_MS = 550, AFTER_MS = 1300; // shortcut: always the same speed, make GUARD_MS shorter when it gets too easy
const waiting = (guard) => ["read", "ring", "gold"].includes(guard);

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
// onStruck: only where a foe hits back. It costs him a heart after a wrong answer, unless he blocks; one block saves a heart for each foe.
export function useQuestion(word, onPick, onNext, mode, onStruck) {
  const [q, setQ] = useState(() => makeQuestion(word, WORDS, mode));
  const [picked, setPicked] = useState(null);
  const [guard, setGuard] = useState(null); // "read", "ring", "gold", then "saved" or "struck"
  const timer = useRef(null), used = useRef(false), then = useRef(null);
  const wait = (ms, what) => { clearTimeout(timer.current); timer.current = setTimeout(what, ms); };
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => { if (q.mode === "sound") return hush(0); }, [q.mode]); // no music while he has to listen
  function choose(choice) {
    if (picked !== null) return;
    const right = choice === q.answer;
    setPicked(choice);
    play(right ? "right" : "wrong");
    const gold = onPick?.(right) === "gold";
    const go = () => {
      const next = onNext(right);
      if (next) { setQ(next.mode ? makeQuestion(next.word, WORDS, next.mode) : makeQuestion(next, WORDS)); setPicked(null); setGuard(null); }
    };
    if (right || !onStruck) return wait(gold ? GOLD_MS : right ? RIGHT_MS : WRONG_MS, go);
    then.current = (saved, ms) => {
      then.current = null;
      if (saved) used.current = true; else onStruck();
      setGuard(saved ? "saved" : "struck");
      play(saved ? "clang" : "hit", HIT_AT);
      wait(ms, go);
    };
    if (used.current) return then.current(false, WRONG_MS);
    setGuard("read");
    wait(READ_MS, () => { setGuard("ring"); wait(RING_MS, () => { setGuard("gold"); wait(GUARD_MS, () => then.current(false, AFTER_MS)); }); });
  }
  const block = () => (guard === "ring" || guard === "gold") && then.current?.(guard === "gold", AFTER_MS);
  useNumberKeys(q.choices, choose);
  return { q, picked, right: picked === null ? null : picked === q.answer, guard, block, canBlock: !!onStruck && !used.current, choose, change: (newMode) => setQ(makeQuestion(q.word, WORDS, newMode)) };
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

const SHIELD = `<svg viewBox="0 0 46 50"><path d="M23 3 L42 9 V25 Q42 39 23 47 Q4 39 4 25 V9 Z" fill="#E5B93C" stroke="#43262B" stroke-width="3.5" stroke-linejoin="round"/><path d="M23 10 V40 M11 22 H35" stroke="#FFF6DC" stroke-width="4" stroke-linecap="round"/></svg>`;
// The ring closing in on him and the button to block with; the shield by his hearts shows that he still has a block
export function Guard({ state: { guard, block, canBlock }, at, say }) {
  const on = guard === "ring" || guard === "gold";
  useEffect(() => {
    if (!on) return;
    const onKey = (e) => { if (e.code !== "Space" && e.code !== "Enter") return; e.preventDefault(); if (!e.repeat) block(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  return (
    <>
      {canBlock && <div className="shield" role="img" aria-label="You can block once" style={at}><Art svg={SHIELD} /></div>}
      {on && <div className={"ring " + guard} aria-hidden="true"><i style={{ animationDuration: `${RING_MS}ms` }} /></div>}
      {on && <div className="talk guard-say" role="status" style={{ top: say }}><Zh t="看 kàn|金 jīn|色 sè|！" /><b>Tap when the ring turns gold!</b></div>}
      {on && <button className={"act guard" + (guard === "gold" ? " gold" : "")} onPointerDown={block} onClick={block}><Zh t="挡 dǎng" /><b>Block</b></button>}
      {guard === "saved" && <div className="talk guard-say" role="status" style={{ top: say }}><Zh t="挡 dǎng|住 zhù|了 le|！" /><b>Blocked! You keep your heart.</b></div>}
    </>
  );
}

const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches, FRAMES = 27; // 30 pictures a second are enough
// The hero and whoever he fights (children). A right answer: his weapon's move, and the foe is knocked back, or gone after the last hit.
// A wrong one: the foe strikes, and he blocks it (saved) or is pushed back; not when calm, for a cage or a word that runs away.
export function Clash({ look, right: answer, guard, last, calm, children }) {
  const right = waiting(guard) ? null : answer, saved = guard === "saved"; // the foe holds its blow until the ring has closed
  const [at, setT] = useState(null), plays = right !== null && !(calm && !right) && !still(), t = at ?? (plays ? 0 : null);
  const p = useMemo(() => (!plays ? { hero: hero({ ...look, pose: right ? "gongbu" : "mabu" }), x: 0, foe: [0, 0, 1, 1], front: "", shake: 0 } : right ? attack(look, t, last) : block(look, t, saved)), [look, plays, right, saved, last, t]);
  useEffect(() => {
    if (!plays) return;
    let frame, start;
    const step = (now) => { start ??= now; const done = Math.min(1, (now - start) / STRIKE_MS); setT(Math.round(done * FRAMES) / FRAMES); if (done < 1) frame = requestAnimationFrame(step); };
    frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); setT(null); };
  }, [plays, right]);
  const [x, turn, bright, seen] = p.foe, moved = (dx) => `translate(${dx + p.shake}px, ${p.shake / 2}px)`;
  return (
    <>
      <div className="foes" style={{ transform: `${moved(x)} rotate(${turn}deg)`, filter: bright > 1 ? `brightness(${bright})` : undefined, opacity: seen }}>{children}</div>
      <Art svg={p.hero} className={"striker" + (plays ? " front" : "")} style={{ transform: `${moved(p.x)} scaleX(-1)` }} />
      {p.front && <Art svg={`<svg viewBox="0 0 1180 820" overflow="visible">${p.front}</svg>`} className="flying" />}
    </>
  );
}

// Hero and monster on either side of the question
export function Duel({ state, speak, look, heroHp, heroMax = 3, foe, foeHp, foeMax, still, big, pay }) {
  const { right } = state;
  return (
    <Stage tint>
      <Clash look={look} right={right} guard={state.guard} last={foeHp === 0 && !still} calm={still}><Art svg={foe} style={big ? { left: 820, top: 268, width: 350 } : { left: 870, top: 318, width: 310 }} /></Clash>
      <Cheer look={look} right={right} />
      {pay > 0 && <Plus n={pay} className="float" style={{ left: 940, top: 196 }} />}
      <Life hp={heroHp} max={heroMax} style={{ left: 62 - (heroMax - 3) * 23, top: 262 }} />
      <Life hp={foeHp} max={foeMax} style={{ left: big ? 900 : 934, top: big ? 212 : 262 }} />
      <QuestionScroll state={state} speak={speak} style={{ left: 350, top: 34, width: 480 }} />
      <Guard state={state} at={{ left: 8, top: 326 }} say={700} />
    </Stage>
  );
}
