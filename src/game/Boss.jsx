import { useMemo, useRef, useState } from "react";
import { necromancer } from "../art/chars.js";
import { mapScene } from "../art/scenes.js";
import { Zh, Stage, Scroll, Coin } from "./ui.jsx";
import { Duel, useQuestion } from "./Question.jsx";

// Every character is asked once; the hero can be worn down to one heart but never loses.
export default function Boss({ words, look, speak, onComplete }) {
  const art = useMemo(() => mapScene([1, 1, 1, 1], "", 0), []);
  const foe = useMemo(necromancer, []);
  const at = useRef(0), answers = useRef([]);
  const [bossHp, setBossHp] = useState(words.length);
  const [heroHp, setHeroHp] = useState(3);
  const [chi, setChi] = useState(0);
  const [won, setWon] = useState(false);
  const state = useQuestion(words[0], (right) => {
    answers.current.push([words[at.current].id, right]);
    if (right) { setBossHp((v) => v - 1); setChi((c) => c + 20); } else setHeroHp((v) => Math.max(v - 1, 1));
  }, () => {
    at.current += 1;
    if (at.current < words.length) return words[at.current];
    setWon(true);
  });
  if (won) return (
    <Stage art={art} tint>
      <Scroll className="result" style={{ left: 340, top: 200, width: 500 }}>
        <Zh t="你 nǐ|赢 yíng|了 le|！" /><b>Boss defeated! You earned a medal.</b>
        <div className="earned"><Coin /> +{chi} Chi</div>
        <button className="btn" onClick={() => onComplete(chi, answers.current)}><Zh t="回 huí|家 jiā" /><b>Back to map</b></button>
      </Scroll>
    </Stage>
  );
  return <Duel state={state} speak={speak} look={look} heroHp={heroHp} foe={foe} foeHp={bossHp} foeMax={words.length} art={art} />;
}
