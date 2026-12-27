// The wushu warm-up: Teacher calls a stance, he picks the picture, then does it while Teacher counts. No Jin and no dots, as the game can't see him do it.
import { useEffect, useMemo, useState } from "react";
import { hero } from "../art/chars.js";
import { Room } from "./ClassRoom.jsx";
import { Zh, Art, Listen } from "./ui.jsx";
import { useNumberKeys } from "./Question.jsx";
import { play } from "./sound.js";
import { WUSHU, warmupRounds } from "./warmup.js";

const COUNT = ["一 yī", "二 èr", "三 sān", "四 sì", "五 wǔ"], READY_MS = 2600, BEAT_MS = 1300;

export default function Warmup({ look, speak, onDone, onBack }) {
  const [rounds] = useState(warmupRounds), [n, setN] = useState(0), [picked, setPicked] = useState(null), [beat, setBeat] = useState(null); // beat: null while picking, then how far Teacher has counted
  const { stance, choices } = rounds[n], right = picked === stance;
  const pics = useMemo(() => Object.fromEntries(WUSHU.map(({ pose }) => [pose, hero({ ...look, weapon: "none", pose })])), [look]);
  const doing = beat !== null, counted = beat === COUNT.length;

  useEffect(() => { speak(stance.say); }, [n]);
  useEffect(() => {
    if (picked === null) return;
    const t = setTimeout(() => { setPicked(null); if (right) { speak("你也来！"); setBeat(0); } else speak(stance.say); }, right ? 1000 : 1200);
    return () => clearTimeout(t);
  }, [picked]);
  useEffect(() => {
    if (!doing || counted) return;
    const t = setTimeout(() => { speak(COUNT[beat][0]); setBeat(beat + 1); }, beat ? BEAT_MS : READY_MS);
    return () => clearTimeout(t);
  }, [beat]);

  function choose(choice) {
    if (picked !== null || doing) return;
    play(choice === stance ? "right" : "wrong");
    setPicked(choice);
  }
  useNumberKeys(choices, choose);
  function next() {
    if (n + 1 === rounds.length) return onDone();
    setBeat(null);
    setN(n + 1);
  }
  const say = counted ? ["很 hěn|好 hǎo|！", "Very good!"] : doing ? ["你 nǐ|也 yě|来 lái|！", "Your turn!"] : picked && !right ? ["再 zài|听 tīng|！", "Listen again!"] : [stance.zh + "|！", "Which one?"];
  return (
    <Room look={look} say={say} onBack={onBack} alone={doing}>
      <div className="panel warmup">
        {doing ? <>
          <Zh t={stance.zh} /><b>{stance.en}. {counted ? "Well done!" : "Hold it while Teacher counts!"}</b>
          <Art svg={pics[stance.pose]} className="mirrored" />
          <div className="beats" role="status" aria-label={`Teacher has counted to ${beat}`}>{COUNT.map((c, i) => <span key={c} className={i < beat ? "on" : ""}><Zh t={c} /></span>)}</div>
          <button className="btn" disabled={!counted} onClick={next}><Zh t="好 hǎo|了 le" /><b>Done</b></button>
        </> : <>
          <Zh t="热 rè|身 shēn" /><b>Warm-up: {n + 1} of {rounds.length}</b>
          <div className="moves">{choices.map((c, i) => <button key={c.pose} aria-label={`Picture ${i + 1}`} aria-keyshortcuts={i + 1} className={picked && c === stance && right ? "good" : picked === c ? "bad" : ""} onClick={() => choose(c)}><Art svg={pics[c.pose]} /></button>)}</div>
          <Listen onClick={() => speak(stance.say)} />
        </>}
        <button className="mute" onClick={onDone}>Skip the warm-up</button>
      </div>
    </Room>
  );
}
