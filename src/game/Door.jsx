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
          <h1 className="name"><Zh t="汉 hàn|字 zì|功 gōng|夫 fu" /></h1>
          <div className="stand"><Art svg={cloud} /><Art svg={person} /></div>
        </div>
        <Scroll>{children}</Scroll>
      </main>
    </div>
  );
}
const kid = () => hero({ ...NEW_LOOK, pose: "jump" });

export function FamilyCode({ onSubmit }) {
  const [typed, setTyped] = useState(null); // null until he says he has one
  const [made, setMade] = useState(null);
  function make() {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no ambiguous chars like 0/O, 1/I
    setMade(Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join(""));
  }
  if (made) return (
    <Door who={kid}>
      <Zh t="我 wǒ|们 men|的 de|家 jiā" /><b>Your Family Code</b>
      <div className="code" role="img" aria-label={[...made].join(" ")}>{[...made].map((c, i) => <i key={i}>{c}</i>)}</div>
      <p>Write it down. Type it on your phone later to see the same progress there.</p>
      <button className="btn big" onClick={() => onSubmit(made)}><Zh t="开 kāi|始 shǐ" /><b>Start training</b></button>
    </Door>
  );
  if (typed !== null) return (
    <Door who={kid}>
      <form onSubmit={(e) => { e.preventDefault(); if (typed.trim().length >= 4) onSubmit(typed.trim()); }}>
        <Zh t="我 wǒ|们 men|的 de|家 jiā" /><b>Type your Family Code</b>
        <input aria-label="Family Code" autoFocus autoComplete="off" autoCapitalize="characters" value={typed} maxLength={8} onChange={(e) => setTyped(e.target.value.toUpperCase())} />
        <p>It is in the parent dashboard on the first device, under Settings.</p>
        <button className="btn big" disabled={typed.trim().length < 4}><Zh t="开 kāi|始 shǐ" /><b>Continue</b></button>
        <button type="button" className="mute" onClick={() => setTyped(null)}>Back</button>
      </form>
    </Door>
  );
  return (
    <Door who={kid}>
      <Zh t="欢 huān|迎 yíng|！" /><b>Welcome!</b>
      <p>A Family Code keeps progress the same on every device.</p>
      <button className="btn big" onClick={make}><Zh t="新 xīn|的 de" /><b>Make a new code</b></button>
      <button className="btn jade" onClick={() => setTyped("")}><Zh t="我 wǒ|有 yǒu" /><b>I have a code</b></button>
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
