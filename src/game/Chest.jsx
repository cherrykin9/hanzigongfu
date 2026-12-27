// The weekly treasure: the clue, the chest's three locks and what is inside, and the seals he has found.
import { useEffect, useMemo, useRef, useState } from "react";
import { chest as chestArt, bush, seal, ZODIAC } from "../art/chest.js";
import { villageScene, dojoScene, raysArt } from "../art/scenes.js";
import { lit } from "../art/stages.js";
import { WORDS } from "../words.js";
import { todayStr } from "../dates.js";
import { wordsIn } from "./areas.js";
import { areaOf } from "./quests.js";
import { wordPool, newDeck } from "./quiz.js";
import { goldCloud, ring } from "../art/prize.js";
import { hero } from "../art/chars.js";
import { CLUES, LOCKS, prizeWaits, sealCount } from "./hunt.js";
import { Zh, Art, Stage, Scroll, Back, Coin, Listen, MovedUp, plainZh } from "./ui.jsx";
import { useQuestion, QuestionScroll } from "./Question.jsx";
import { play, fanfare } from "./sound.js";

const WHERE = "宝 bǎo|箱 xiāng|在 zài|哪 nǎ|里 lǐ|？";

export function Clue({ at, speak, onSeals, onDone }) {
  const art = useMemo(() => ({ scene: dojoScene({ lanterns: false }), bush: bush() }), []);
  const say = () => speak(plainZh(CLUES[at]) + plainZh(WHERE));
  useEffect(say, []);
  return (
    <Stage art={art.scene}>
      <Back onClick={onDone} style={{ left: 20, top: 60 }} />
      <button className="btn jade" style={{ left: 930, top: 48 }} onClick={onSeals}><Zh t="印 yìn|章 zhāng" /><b>My seals</b></button>
      <Scroll className="clue" style={{ left: 270, top: 70, width: 620 }}>
        <b>This week's clue</b><Zh t={CLUES[at]} /><Zh t={WHERE} />
        <div className="hideout"><Art svg={art.bush} /><span aria-hidden="true">?</span></div>
        <b>Read the clue. Which place is it? Go there and look!</b>
        <div className="row"><Listen onClick={say} /><button className="btn" onClick={onDone}><Zh t="好 hǎo|！" /><b>Let's look!</b></button></div>
      </Scroll>
    </Stage>
  );
}

const Strip = ({ found }) => <div className="strip" aria-hidden="true">{ZODIAC.map(([id], i) => <Art key={id} svg={seal(id, i < found)} />)}</div>;

// onDone saves the find and gives back the Jin it paid
export function Chest({ at, progress, speak, onAnswer, onDone, onPrize, onExit }) {
  const [open, setOpen] = useState(0), [paid, setPaid] = useState(null), [up, setUp] = useState(0);
  const got = useRef(0), deck = useRef([]), area = areaOf(at);
  const pool = useMemo(() => wordPool(wordsIn(WORDS, area), WORDS, progress), []);
  const art = useMemo(() => ({ scene: lit(villageScene(area.type), area.type), rays: raysArt() }), []);
  const box = useMemo(() => chestArt({ locks: LOCKS - open, open: paid !== null }), [open, paid]);
  const had = useRef(sealCount(progress)).current;
  const nextWord = () => { if (!deck.current.length) deck.current = newDeck(pool, progress, todayStr()); return deck.current.pop(); };
  const state = useQuestion(useMemo(nextWord, []), (right) => {
    const more = onAnswer(state.q.word, right);
    if (more) setUp((n) => n + 1);
    if (right) { setOpen(++got.current); play("coin", 0.25); }
    return more;
  }, () => { if (got.current < LOCKS) return nextWord(); setPaid(onDone()); });
  const found = sealCount(progress), won = found > had && ZODIAC[found - 1];
  useEffect(() => {
    if (paid === null) return;
    fanfare();
    const t = won && setTimeout(() => speak(plainZh(won[1])), 3600); // once the fanfare has died down
    return () => clearTimeout(t);
  }, [paid]);

  if (paid === null) return (
    <Stage art={art.scene}>
      <Back onClick={onExit} style={{ left: 20, top: 20 }} />
      <div className="talk" style={{ left: 130, top: 130 }}><Zh t="三 sān|个 gè|锁 suǒ" /><b>Get 3 right to open all the locks</b></div>
      <Art svg={box} style={{ left: 92, top: 280, width: 440 }} />
      <QuestionScroll state={state} speak={speak} style={{ left: 620, top: 34, width: 480 }} />
    </Stage>
  );
  return (
    <Stage art={art.scene}>
      <Art svg={art.rays} style={{ left: -620, top: -720, width: 1900 }} />
      <Art svg={box} style={{ left: 110, top: 330, width: 440 }} />
      {won && <Art svg={seal(won[0])} style={{ left: 218, top: 100, width: 226 }} />}
      <Scroll className="result" style={{ left: 640, top: 70, width: 490 }}>
        {won ? <><Zh t={`${won[1]}|印 yìn|章 zhāng|！`} /><b>You found the {won[2]} seal!</b></> : <><Zh t="太 tài|棒 bàng|了 le|！" /><b>You opened the chest!</b></>}
        <div className="earned"><Coin /> +{paid} Jin</div>
        <MovedUp n={up} />
        <Strip found={found} />
        <b>{found} of {ZODIAC.length} seals found</b><p>A new chest hides somewhere on Monday.</p>
        <div className="row">{prizeWaits(progress) && <button className="btn" onClick={onPrize}><Zh t="打 dǎ|开 kāi|！" /><b>Open the big prize</b></button>}<button className={"btn" + (prizeWaits(progress) ? " jade" : "")} onClick={onExit}><Zh t="继 jì|续 xù" /><b>Keep going</b></button></div>
      </Scroll>
    </Stage>
  );
}

// The twelve seals open the golden cloud. onDone: he rides it from now on.
export function Prize({ look, speak, onDone }) {
  const [open, setOpen] = useState(false);
  const art = useMemo(() => ({ room: dojoScene({ lanterns: false }), rays: raysArt(), ring: ring(284, 104), cloud: goldCloud(), kid: hero({ ...look, weapon: "none", pose: "jump" }) }), []);
  useEffect(() => {
    const timers = [setTimeout(() => { setOpen(true); fanfare(); }, 1500), setTimeout(() => speak("金色的云！"), 5100)]; // once the fanfare has died down
    return () => timers.forEach(clearTimeout);
  }, []);
  return (
    <Stage art={art.room}>
      <div className="dim" />
      {open && <Art svg={art.rays} style={{ left: -310, top: -540, width: 1800 }} />}
      <Art svg={art.ring} className="ring-in" style={{ left: 202, top: -32, width: 776 }} />
      {open && <><div className="cloud-in" style={{ left: 432, top: 212, width: 316 }}><Art svg={art.cloud} style={{ position: "absolute", left: 0, top: 194, width: 316 }} /><Art svg={art.kid} style={{ position: "absolute", left: 48, top: 6, width: 220 }} /></div>
        <div className="row prize" style={{ left: 0, right: 0, top: 712 }}><div className="sign now" role="status"><Zh t="金 jīn|色 sè|的 de|云 yún|！" /><b>The golden cloud is yours!</b></div><button className="btn" onClick={onDone}><Zh t="飞 fēi|！" /><b>Let's fly!</b></button></div></>}
    </Stage>
  );
}

export function Seals({ progress, waiting, speak, onPrize, onRide, onBack }) {
  const room = useMemo(() => dojoScene({ lanterns: false }), []), found = sealCount(progress);
  return (
    <Stage art={room}>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="印 yìn|章 zhāng" /><b>My seals</b></div>
      <div className="case" style={{ left: 60, top: 168, width: 1060 }}>
        <div className="seals">
          {ZODIAC.map(([id, zh, en], i) => i < found
            ? <button key={id} onClick={() => speak(plainZh(zh))} aria-label={`Listen: ${en}`}><Art svg={seal(id)} /><Zh t={zh} /><b>{en}</b></button>
            : <div key={id} className="none"><Art svg={seal(id, false)} /><Zh t="？" /><b>Not yet</b></div>)}
        </div>
        {found === ZODIAC.length && <div className="row all-found">{prizeWaits(progress) ? <><b>You found all 12!</b><button className="btn" onClick={onPrize}><Zh t="打 dǎ|开 kāi|！" /><b>Open the prize</b></button></>
          : <button className="btn jade" onClick={() => onRide(!progress.cloud)}><Zh t={progress.cloud ? "走 zǒu|路 lù" : "飞 fēi"} /><b>{progress.cloud ? "Walk in adventures" : "Ride the golden cloud"}</b></button>}</div>}
        <p className="tip">{waiting ? "A chest is hiding this week. Read the clue and find it!" : "You found this week's chest. A new one hides on Monday!"}</p>
      </div>
    </Stage>
  );
}
