import { useEffect, useMemo, useRef, useState } from "react";
import { createWorld, foesIn } from "./world.js";
import { newDeck, wordPool } from "./quiz.js";
import { wordsIn } from "./areas.js";
import { nextPath } from "./paths.js";
import { AIMS, nextAim } from "./aims.js";
import { WORDS } from "../words.js";
import { todayStr } from "../dates.js";
import { FIGHT_JIN } from "./rules.js";
import { MovedUp, Zh, Art, Stage, Scroll, Life, Dots, Back, Coin, Finger, Sticker, Turn, useNoZoom } from "./ui.jsx";
import { heartsLeft, maxHearts } from "./rest.js";
import { play } from "./sound.js";
import { landsAt } from "../art/strikes.js";
import { hero } from "../art/chars.js";
import { RestButton } from "./House.jsx";
import { Sky } from "./Sky.jsx";
import Loading from "./Loading.jsx";
import { Duel, useEscape, useQuestion } from "./Question.jsx";

// First adventure: one hint at a time, each gone for good once he has done it. The world is 820 units high, so vh follows it.
const HINTS = [
  ["walk", "点 diǎn|这 zhè|里 lǐ|！", "Tap the ground to walk", { left: "65vh", bottom: "3vh" }],
  ["jump", "点 diǎn|高 gāo|一 yì|点 diǎn|！", "Tap up high to jump", { left: "50vw", top: "24vh", transform: "translateX(-50%)" }],
  ["attack", "去 qù|打 dǎ|妖 yāo|怪 guài|！", "Walk up to a demon, then tap Attack", { right: 20, bottom: "calc(196px + env(safe-area-inset-bottom))" }],
];
const HEART_CHI = FIGHT_JIN / 3; // for each heart it had

function Fight({ word, onHit, onStruck, onDone, ...duel }) {
  return <Duel state={useQuestion(word, onHit, onDone, undefined, onStruck)} {...duel} />;
}

const OFF = ["出 chū|发 fā|！", "Off we go…"];

// Each adventure has its own aim. Losing means a rest, then another go at the same one (again); quests and first adventures are always monsters.
// chest: draws the treasure chest hiding here, if there is one; it gets the way back into the adventure
export default function Adventure(props) {
  const plain = props.onWin || HINTS.some(([what]) => !props.progress.hints?.includes(what));
  const [go, setGo] = useState(() => ({ n: 0, aim: plain ? "chase" : props.again?.aim || nextAim() }));
  return <Play key={go.n} {...props} aim={go.aim} onAgain={() => setGo({ n: go.n + 1, aim: nextAim() })} />;
}

function Play({ area, weather, aim, progress, look, speak, chiLeft, onAnswer, onEarn, onHints, friend, chest, onWin, onWon, onAgain, onHurt, onTired, onRest, onExit }) {
  const HP = maxHearts(look);
  useNoZoom();
  const holder = useRef(null), world = useRef(null), deck = useRef([]), earned = useRef(0), left = useRef(chiLeft);
  const pool = useMemo(() => wordPool(wordsIn(WORDS, area), WORDS, progress), []);
  const path = useMemo(() => nextPath(area), []), foes = useMemo(() => foesIn(area, aim, path), []);
  const { hp: full, zh, en, won } = AIMS[aim];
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
  const [hp, setHp] = useState(() => heartsLeft(progress, HP, todayStr()));
  const [monsterHp, setMonsterHp] = useState(full);
  const [fight, setFight] = useState(null); // { monster, word }
  const [fell, setFell] = useState(0); // says that a fall cost a heart, for a moment
  const [near, setNear] = useState(null); // the foe in reach; the treasure chest comes after the last
  const [way, setWay] = useState(0); // where to go when no foe is on the screen
  const [end, setEnd] = useState(null); // "win" | "lose"
  const [atLocks, setAtLocks] = useState(false); // the treasure chest is open over the adventure, which waits underneath

  const earn = (most) => { const n = Math.min(most, left.current); left.current -= n; earned.current += n; setChi((c) => c + n); };
  // save the Jin since the last time
  const bank = () => { if (earned.current) onEarn(earned.current); earned.current = 0; };

  useEffect(() => {
    let gone = false;
    createWorld(holder.current, { look, type: area.type, rain: weather?.id === "rain", path, foes, relay: aim === "race", friend, chest, onNear: setNear, onWay: setWay, onCoin: () => { play("coin"); earn(1); }, onAttack: attack, onDid, onFall: () => fallRef.current() })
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
    if (monster === foes.length) { bank(); return setAtLocks(true); }
    onDid("attack");
    setFight({ monster, word: nextWord() });
  }
  const payOf = (i) => Math.min(Math.round(full[i] * HEART_CHI), left.current);
  function hit(right) {
    const more = onAnswer(fight.word, right);
    if (more) setUp((n) => n + 1);
    if (right) play("hit", landsAt(look.weapon));
    if (right) setMonsterHp((all) => all.map((v, i) => (i === fight.monster ? v - 1 : v)));
    return more;
  }
  const struck = () => { setHp((v) => v - 1); onHurt(fight.word.id); };
  const lose = () => { setEnd("lose"); bank(); onTired({ aim }); };
  // into the water or through the clouds
  function fall() {
    if (end || fight) return;
    setHp(hp - 1);
    setFell((n) => n + 1);
    onHurt();
    if (hp <= 1) { world.current.setPaused(true); lose(); }
  }
  const fallRef = useRef(fall);
  fallRef.current = fall; // the world keeps the first render's callbacks
  useEffect(() => { if (!fell) return; const t = setTimeout(() => setFell(0), 2200); return () => clearTimeout(t); }, [fell]);
  // returns the next character to ask, or nothing when this fight is over
  function next() {
    if (hp === 0) { setFight(null); return lose(); }
    if (monsterHp[fight.monster] > 0) { const word = nextWord(); setFight({ ...fight, word }); return word; }
    setFight(null);
    world.current.defeat(fight.monster);
    play("poof");
    earn(payOf(fight.monster));
    bank();
    if (monsterHp.every((v) => v === 0)) { if (onWin) return onWin(); onWon(); play("master", 0.6); return setEnd("win"); }
    world.current.setPaused(false);
  }
  const nextRef = useRef(next);
  nextRef.current = next; // the answer pause outlives a render

  const leaveChest = (opened) => { setAtLocks(false); if (opened) world.current.defeat(foes.length); world.current.setPaused(false); };
  const exit = () => { bank(); onExit(); };
  useEscape(() => atLocks || exit()); // the treasure chest has its own way back
  const hint = HINTS.find(([what]) => !hints.includes(what));
  const beaten = monsterHp.filter((v) => v === 0).length, atChest = near === foes.length, atCage = near !== null && !!foes[near]?.locked;

  return (
    <div className="hz explore">
      <div ref={holder} className="world" />
      {weather && ready && !fight && !end && !atLocks && <Sky kind={weather.id} ground={area.type !== "cloud"} />}
      {weather && ready && !fight && !end && !atLocks && <div className="pill sky-sign" role="status"><Zh t={weather.zh} /><b>{weather.en}</b></div>}
      {failed ? <p className="loading">The adventure could not load. Go back and try again.</p> : !ready && <Loading look={look} say={OFF} />}
      {(failed || !ready) && <Back onClick={exit} style={{ left: 20, top: 20 }} />}

      {ready && !fight && !end && !atLocks && (
        <>
          <div className="hud">
            <Back onClick={exit} />
            <Life hp={hp} max={HP} />
            <div className="pill"><Coin /><b>{chi}</b></div>
            <div className="pill quest">
              <div><Zh t={zh} /><b>{en}</b></div>
              {aim === "race" ? <div className="race" role="img" aria-label={`${beaten} of 3`}><i style={{ width: `${beaten * 30}%` }} /><span style={{ left: `${beaten * 30}%` }}><Sticker svg={hero(look)} size={46} /></span><span style={{ left: `${62 + beaten * 14}%` }}><Sticker svg={foes[0].art} size={46} /></span></div>
                : foes.length > 1 && <Dots done={beaten} total={foes.length} />}
            </div>
          </div>
          <button className="act red" onClick={(e) => { if (e.detail) e.currentTarget.blur(); attack(); }}><Zh t={atChest || atCage ? "开 kāi" : "打 dǎ"} /><b>{atChest || atCage ? "Open" : "Attack"}</b></button>
          {fell > 0 && <div key={fell} className="hint fell" role="status" style={HINTS[1][3]}><div className="pill"><Zh t="小 xiǎo|心 xīn|！" /><b>You fell! One heart gone.</b></div></div>}
          {atCage && <div className="hint" role="status" style={HINTS[1][3]}><div className="pill"><Zh t="救 jiù|救 jiu|我 wǒ|！" /><b>Help me! Open the cage!</b></div></div>}
          {atChest && <div className="hint" role="status" style={HINTS[1][3]}><div className="pill"><Zh t="你 nǐ|找 zhǎo|到 dào|了 le|！" /><b>You found it! Open the chest!</b></div></div>}
          {!!way && !hint && !atChest && <div className={"hint way" + (way < 0 ? " back" : "")} role="status"><div className="pill"><Zh t="这 zhè|边 biān|！" /><b>This way!</b></div><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M8 21H30V7L54 30L30 53V39H8Z" /></svg></div>}
          {hint && !atChest && <div key={hint[0]} className={"hint " + hint[0]} role="status" style={hint[3]}><div className="pill"><Zh t={hint[1]} /><b>{hint[2]}</b></div><Finger /></div>}
        </>
      )}

      {atLocks && chest(leaveChest)}
      {fight && <Fight word={fight.word} heroHp={hp} heroMax={HP} foeHp={monsterHp[fight.monster]} foeMax={full[fight.monster]} pay={monsterHp[fight.monster] === 0 && payOf(fight.monster)} foe={foes[fight.monster].locked?.(monsterHp[fight.monster]) || foes[fight.monster].art} still={!!foes[fight.monster].locked} big={!!foes[fight.monster].size} look={look} speak={speak} onHit={hit} onStruck={foes[fight.monster].locked ? undefined : struck} onDone={() => nextRef.current()} />}

      {end && (
        <Stage tint>
          {end === "win" && <Art svg={hero({ ...look, pose: "salute" })} style={{ left: 40, top: 400, width: 290 }} />}
          <Scroll className="result" style={{ left: 340, top: 180, width: 500 }}>
            <Zh t={end === "win" ? "太 tài|棒 bàng|了 le|！" : "没 méi|力 lì|气 qi|了 le"} />
            <b>{end === "win" ? won : "Good try! You are out of hearts."}</b>
            <MovedUp n={up} none="No new dots this time." />
            <div className="earned"><Coin /> +{chi} Jin</div>
            {left.current === 0 && <b>That is all the Jin for today!</b>}
            <div className="row">
              {end === "win" ? <button className="btn" onClick={onAgain}><Zh t="再 zài|玩 wán" /><b>Play again</b></button> : <RestButton onClick={onRest} />}
              <button className="btn jade" onClick={exit}><Zh t="回 huí|地 dì|图 tú" /><b>Back to map</b></button>
            </div>
          </Scroll>
        </Stage>
      )}
      <Turn />
    </div>
  );
}
