// Screens before the game: Family Code and the parents' check. They flow instead of using the stage, so an upright phone works.
import { useMemo, useState } from "react";
import { hero, teacher } from "../art/chars.js";
import { farLayer, cloudArt } from "../art/scenes.js";
import { Zh, Art, Scroll } from "./ui.jsx";
import { NEW_LOOK } from "./Loading.jsx";

function Door({ who, children }) {
  const sky = useMemo(farLayer, []), cloud = useMemo(cloudArt, []), person = useMemo(who, []);
  return (
    <div className="hz door">
      <Art svg={sky} className="sky" />
      <main>
        <div className="porch">
          <h1 className="name"><Zh t="文 wén|武 wǔ|小 xiǎo|侠 xiá" /></h1>
          <div className="stand"><Art svg={cloud} /><Art svg={person} /></div>
        </div>
        <Scroll>{children}</Scroll>
      </main>
    </div>
  );
}
const kid = () => hero({ ...NEW_LOOK, pose: "jump" });

const CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars like 0/O, 1/I
// isNew: makes a code and asks where to start (onSubmit(code, "P1" or "P2")); otherwise he types the one he has
export function FamilyCode({ isNew, onSubmit, onBack }) {
  const [typed, setTyped] = useState(""), [level, setLevel] = useState("P1");
  const [made] = useState(() => Array.from({ length: 6 }, () => CHARS[Math.floor(Math.random() * CHARS.length)]).join(""));
  if (isNew) return (
    <Door who={kid}>
      <Zh t="我 wǒ|们 men|的 de|家 jiā" /><b>Your Family Code</b>
      <div className="code" role="img" aria-label={[...made].join(" ")}>{[...made].map((c, i) => <i key={i}>{c}</i>)}</div>
      <p>Write it down. Type it on your phone later to see the same progress there.</p>
      <b className="from">Start from</b>
      <div className="level" role="group" aria-label="Start from">{[["P1", "Primary 1"], ["P2", "Primary 2"]].map(([l, name]) => <button key={l} aria-pressed={level === l} onClick={() => setLevel(l)}>{name}</button>)}</div>
      <button className="btn big" onClick={() => onSubmit(made, level)}><Zh t="开 kāi|始 shǐ" /><b>Start training</b></button>
      <button className="mute" onClick={onBack}>Back</button>
    </Door>
  );
  return (
    <Door who={kid}>
      <form onSubmit={(e) => { e.preventDefault(); if (typed.trim().length >= 4) onSubmit(typed.trim()); }}>
        <Zh t="我 wǒ|们 men|的 de|家 jiā" /><b>Type your Family Code</b>
        <input aria-label="Family Code" autoFocus autoComplete="off" autoCapitalize="characters" value={typed} maxLength={8} onChange={(e) => setTyped(e.target.value.toUpperCase())} />
        <p>On the first device, tap For parents, then Settings, then Show.</p>
        <button className="btn big" disabled={typed.trim().length < 4}><Zh t="开 kāi|始 shǐ" /><b>Continue</b></button>
        <button type="button" className="mute" onClick={onBack}>Back</button>
      </form>
    </Door>
  );
}

export function ParentGate({ onBack, onSuccess }) {
  const [[a, b]] = useState(() => [0, 0].map(() => Math.floor(Math.random() * 8) + 3));
  const [typed, setTyped] = useState("");
  const [wrong, setWrong] = useState(false);
  function check(e) {
    e.preventDefault();
    if (parseInt(typed, 10) === a * b) return onSuccess();
    setWrong(true);
    setTyped("");
  }
  return (
    <Door who={teacher}>
      <form onSubmit={check}>
        <Zh t="爸 bà|妈 mā|请 qǐng|进 jìn" /><b>Parents only</b>
        <p className="sum">{a} × {b} = ?</p>
        <input aria-label={`${a} times ${b}`} autoFocus autoComplete="off" inputMode="numeric" value={typed} maxLength={3} onChange={(e) => { setTyped(e.target.value); setWrong(false); }} />
        <p role="alert">{wrong && "Not quite, try again."}</p>
        <button className="btn big"><Zh t="进 jìn|去 qù" /><b>Enter</b></button>
        <button type="button" className="mute" onClick={onBack}>Back to the game</button>
      </form>
    </Door>
  );
}
