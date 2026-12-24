import { useEffect, useMemo, useRef, useState } from "react";
import { createWorld, FOES } from "./world.js";
import { shuffle, wordPool } from "./quiz.js";
import { wordsIn } from "./areas.js";
import { WORDS } from "../words.js";
import { Zh, Stage, Scroll, Life, Dots, Back, Coin } from "./ui.jsx";
import { Duel, useQuestion } from "./Question.jsx";

const HP = 3, MONSTER_CHI = 10;
const fullHP = () => [HP, HP, HP];

function Fight({ word, heroHp, foeHp, foe, belt, speak, onHit, onDone }) {
  const state = useQuestion(word, onHit, onDone);
  return <Duel state={state} speak={speak} belt={belt} heroHp={heroHp} foe={foe} foeHp={foeHp} foeMax={HP} />;
}

export default function Adventure({ area, progress, belt, speak, onEarn, onExit }) {
  const holder = useRef(null), world = useRef(null), deck = useRef([]), earned = useRef(0);
  const pool = useMemo(() => wordPool(wordsIn(WORDS, area), WORDS, progress), []);
  const foes = useMemo(() => FOES[area.type].map((draw) => draw()), []);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [chi, setChi] = useState(0);
  const [hp, setHp] = useState(HP);
  const [monsterHp, setMonsterHp] = useState(fullHP);
  const [fight, setFight] = useState(null); // { monster, word }
  const [end, setEnd] = useState(null); // "win" | "lose"

  const earn = (n) => { earned.current += n; setChi((c) => c + n); };
  // bank what has been earned since the last save
  const bank = () => { if (earned.current) onEarn(earned.current); earned.current = 0; };

  useEffect(() => {
    let gone = false;
    createWorld(holder.current, { belt, type: area.type, onCoin: () => earn(1) })
      .then((w) => { if (gone) return w.destroy(); world.current = w; setReady(true); })
      .catch(() => setFailed(true));
    return () => { gone = true; world.current?.destroy(); world.current = null; };
  }, []);

  function nextWord() {
    if (!deck.current.length) deck.current = shuffle(pool);
    return deck.current.pop();
  }
  function attack() {
    const monster = world.current.attack();
    if (monster === null) return;
    world.current.setPaused(true);
    setFight({ monster, word: nextWord() });
  }
  function hit(right) {
    if (right) setMonsterHp((all) => all.map((v, i) => (i === fight.monster ? v - 1 : v)));
    else setHp((v) => v - 1);
  }
  // returns the next character to ask, or nothing when this fight is over
  function next() {
    if (hp === 0) { setFight(null); setEnd("lose"); return bank(); }
    if (monsterHp[fight.monster] > 0) return nextWord();
    setFight(null);
    world.current.defeat(fight.monster);
    earn(MONSTER_CHI);
    if (monsterHp.every((v) => v === 0)) { setEnd("win"); return bank(); }
    world.current.setPaused(false);
  }
  const nextRef = useRef(next);
  nextRef.current = next; // the answer pause outlives a render

  function restart() {
    setHp(HP); setMonsterHp(fullHP()); setEnd(null);
    world.current.reset();
    world.current.setPaused(false);
  }
  const exit = () => { bank(); onExit(); };
  const beaten = monsterHp.filter((v) => v === 0).length;

  return (
    <div className="hz explore">
      <div ref={holder} className="world" />
      {!ready && <p className="loading">{failed ? "The adventure could not load. Go back and try again." : <><Zh t="出 chū|发 fā|！" /><b>Off we go…</b></>}</p>}
      {(failed || !ready) && <Back onClick={exit} style={{ left: 20, top: 20 }} />}

      {ready && !fight && !end && (
        <>
          <div className="hud">
            <Back onClick={exit} />
            <Life hp={hp} max={HP} />
            <div className="pill"><Coin /><b>{chi}</b></div>
            <div className="pill quest">
              <div><Zh t="打 dǎ|跑 pǎo|三 sān|个 ge|妖 yāo|怪 guài" /><b>Chase off 3 monsters</b></div>
              <Dots done={beaten} total={3} />
            </div>
          </div>
          <button className="act blue" onPointerDown={() => world.current.jump()} onClick={(e) => e.detail === 0 && world.current.jump()}><Zh t="跳 tiào" /><b>Jump</b></button>
          <button className="act red" onClick={attack}><Zh t="打 dǎ" /><b>Attack</b></button>
        </>
      )}

      {fight && <Fight word={fight.word} heroHp={hp} foeHp={monsterHp[fight.monster]} foe={foes[fight.monster]} belt={belt} speak={speak} onHit={hit} onDone={() => nextRef.current()} />}

      {end && (
        <Stage tint>
          <Scroll className="result" style={{ left: 340, top: 180, width: 500 }}>
            <Zh t={end === "win" ? "太 tài|棒 bàng|了 le|！" : "再 zài|来 lái|！"} />
            <b>{end === "win" ? "You chased them all away!" : "Good try! Rest, then go again."}</b>
            <div className="earned"><Coin /> +{chi} Chi</div>
            <div className="row">
              <button className="btn" onClick={restart}><Zh t="再 zài|玩 wán" /><b>Play again</b></button>
              <button className="btn jade" onClick={exit}><Zh t="回 huí|家 jiā" /><b>Back to map</b></button>
            </div>
          </Scroll>
        </Stage>
      )}
    </div>
  );
}
