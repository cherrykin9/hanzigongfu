import { useEffect, useMemo, useRef, useState } from "react";
import { createWorld, foesIn } from "./world.js";
import { newDeck, wordPool } from "./quiz.js";
import { wordsIn } from "./areas.js";
import { WORDS } from "../words.js";
import { todayStr } from "../dates.js";
import { MovedUp, Zh, Stage, Scroll, Life, Dots, Back, Coin, Finger } from "./ui.jsx";
import { play } from "./sound.js";
import Loading from "./Loading.jsx";
import { Duel, useQuestion } from "./Question.jsx";

// First adventure: one hint at a time, each gone for good once he has done it. The world is 820 units high, so vh follows it.
const HINTS = [
  ["walk", "点 diǎn|这 zhè|里 lǐ|！", "Tap the ground to walk", { left: "65vh", bottom: "3vh" }],
  ["jump", "点 diǎn|高 gāo|一 yì|点 diǎn|！", "Tap up high to jump", { left: "50vw", top: "24vh", transform: "translateX(-50%)" }],
  ["attack", "去 qù|打 dǎ|妖 yāo|怪 guài|！", "Walk up to a monster, then tap Attack", { right: 20, bottom: "calc(196px + env(safe-area-inset-bottom))" }],
];
const FOE_HP = 3, MONSTER_CHI = 10;
const fullHP = () => [FOE_HP, FOE_HP, FOE_HP];

function Fight({ word, heroHp, foeHp, foe, heroMax, look, speak, onHit, onDone }) {
  const state = useQuestion(word, onHit, onDone);
  return <Duel state={state} speak={speak} look={look} heroHp={heroHp} heroMax={heroMax} foe={foe} foeHp={foeHp} foeMax={FOE_HP} />;
}

const OFF = ["出 chū|发 fā|！", "Off we go…"];

export default function Adventure({ area, progress, look, speak, chiLeft, onAnswer, onEarn, onHints, friend, chest, onChest, onWin, onExit }) {
  const HP = look.armour === "none" ? 3 : 4; // armour gives one extra heart
  const holder = useRef(null), world = useRef(null), deck = useRef([]), earned = useRef(0), left = useRef(chiLeft);
  const pool = useMemo(() => wordPool(wordsIn(WORDS, area), WORDS, progress), []);
  const foes = useMemo(() => foesIn(area), []);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const did = useRef(progress.hints || []);
  const [hints, setHints] = useState(did.current);
  const saveHints = useRef(onHints);
  saveHints.current = onHints; // the world keeps the first render's callbacks
  function onDid(what) {
    if (did.current.includes(what)) return;
    did.current = [...did.current, what];
    setHints(did.current);
    saveHints.current(did.current);
  }
  const [chi, setChi] = useState(0);
  const [up, setUp] = useState(0); // characters that filled a dot
  const [hp, setHp] = useState(HP);
  const [monsterHp, setMonsterHp] = useState(fullHP);
  const [fight, setFight] = useState(null); // { monster, word }
  const [near, setNear] = useState(false); // next to the treasure chest
  const [end, setEnd] = useState(null); // "win" | "lose"

  const earn = (most) => { const n = Math.min(most, left.current); left.current -= n; earned.current += n; setChi((c) => c + n); };
  // save the Chi since the last time
  const bank = () => { if (earned.current) onEarn(earned.current); earned.current = 0; };

  useEffect(() => {
    let gone = false;
    createWorld(holder.current, { look, type: area.type, foes, friend, chest, onNear: setNear, onCoin: () => { play("coin"); earn(1); }, onAttack: attack, onDid })
      .then((w) => { if (gone) return w.destroy(); world.current = w; setReady(true); })
      .catch(() => setFailed(true));
    return () => { gone = true; world.current?.destroy(); world.current = null; };
  }, []);

  function nextWord() {
    if (!deck.current.length) deck.current = newDeck(pool, progress, todayStr());
    return deck.current.pop();
  }
  function attack() {
    const monster = world.current.attack();
    if (monster === null) return;
    world.current.setPaused(true);
    if (monster === foes.length) { bank(); return onChest(); }
    onDid("attack");
    setFight({ monster, word: nextWord() });
  }
  function hit(right) {
    if (onAnswer(fight.word, right)) setUp((n) => n + 1);
    if (right) play("hit", 0.2);
    if (right) setMonsterHp((all) => all.map((v, i) => (i === fight.monster ? v - 1 : v)));
    else setHp((v) => v - 1);
  }
  // returns the next character to ask, or nothing when this fight is over
  function next() {
    if (hp === 0) { setFight(null); setEnd("lose"); return bank(); }
    if (monsterHp[fight.monster] > 0) { const word = nextWord(); setFight({ ...fight, word }); return word; }
    setFight(null);
    world.current.defeat(fight.monster);
    play("poof");
    earn(MONSTER_CHI);
    bank();
    if (monsterHp.every((v) => v === 0)) { if (onWin) return onWin(); play("master", 0.6); return setEnd("win"); }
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
  const hint = HINTS.find(([what]) => !hints.includes(what));
  const beaten = monsterHp.filter((v) => v === 0).length;

  return (
    <div className="hz explore">
      <div ref={holder} className="world" />
      {failed ? <p className="loading">The adventure could not load. Go back and try again.</p> : !ready && <Loading look={look} say={OFF} />}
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
          <button className="act red" onClick={(e) => { if (e.detail) e.currentTarget.blur(); attack(); }}><Zh t={near ? "开 kāi" : "打 dǎ"} /><b>{near ? "Open" : "Attack"}</b></button>
          {near && <div className="hint" role="status" style={HINTS[1][3]}><div className="pill"><Zh t="你 nǐ|找 zhǎo|到 dào|了 le|！" /><b>You found it! Open the chest!</b></div></div>}
          {hint && !near && <div key={hint[0]} className={"hint " + hint[0]} role="status" style={hint[3]}><div className="pill"><Zh t={hint[1]} /><b>{hint[2]}</b></div><Finger /></div>}
        </>
      )}

      {fight && <Fight word={fight.word} heroHp={hp} heroMax={HP} foeHp={monsterHp[fight.monster]} foe={foes[fight.monster]} look={look} speak={speak} onHit={hit} onDone={() => nextRef.current()} />}

      {end && (
        <Stage tint>
          <Scroll className="result" style={{ left: 340, top: 180, width: 500 }}>
            <Zh t={end === "win" ? "太 tài|棒 bàng|了 le|！" : "再 zài|来 lái|！"} />
            <b>{end === "win" ? "You chased them all away!" : "Good try! Rest, then go again."}</b>
            <MovedUp n={up} none="No new dots this time. Try again!" />
            <div className="earned"><Coin /> +{chi} Chi</div>
            {left.current === 0 && <b>That is all the Chi for today!</b>}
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
