// A villager asks for help, he helps, they say thank you.
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { hero, FRIENDS } from "../art/chars.js";
import { villageScene, raysArt } from "../art/scenes.js";
import { lit } from "../art/stages.js";
import { WORDS, sayOf } from "../words.js";
import { todayStr } from "../dates.js";
import { wordsIn } from "./areas.js";
import { wordPool, newDeck, sentenceRound, shuffle } from "./quiz.js";
import { questPay, FINDS, KINDS, areaOf } from "./quests.js";
import { GIFT_AT, PRESENTS, helpedCount } from "./rules.js";
import { Zh, Art, Stage, Scroll, Back, Coin, Dots, Listen, MovedUp, Sticker, plainZh } from "./ui.jsx";
import { Sentences } from "./Sentences.jsx";
import { useQuestion, QuestionScroll } from "./Question.jsx";
import { presentArt } from "./Friends.jsx";
import { play, fanfare } from "./sound.js";
import Loading from "./Loading.jsx";

const Adventure = lazy(() => import("./Adventure.jsx"));
const FindIt = lazy(() => import("./FindIt.jsx"));

function BringIt({ room, nextWord, onAnswer, speak, onWin }) {
  const got = useRef(0), [done, setDone] = useState(0);
  const state = useQuestion(useMemo(nextWord, []), (right) => {
    if (right) setDone(++got.current);
    return onAnswer(state.q.word, right);
  }, () => { if (got.current === FINDS) onWin(); else return { word: nextWord(), mode: "sound" }; }, "sound");
  useEffect(() => { speak(sayOf(state.q.word)); }, [state.q.word]);
  return room(<QuestionScroll state={state} speak={speak} style={{ left: 350, top: 34, width: 480 }} say={["请 qǐng|给 gěi|我 wǒ|……", "Listen, then bring what I ask for"]} top={<Dots done={done} total={FINDS} />} />);
}

// onDone saves the help and gives back the Jin it paid
export default function Quest({ quest: { villager, kind }, progress, look, speak, chiLeft, again, onAnswer, onEarn, onHints, onDone, onWear, onHurt, onTired, onRest, onExit }) {
  const [phase, setPhase] = useState(again ? "play" : "ask"); // ask | play | thanks; straight back in after a rest
  const [paid, setPaid] = useState(0);
  const [up, setUp] = useState(0);
  const deck = useRef([]), area = areaOf(villager.id), ask = KINDS[kind];
  const pool = useMemo(() => wordPool(wordsIn(WORDS, area), WORDS, progress), []);
  const lines = useMemo(() => sentenceRound([...newDeck(pool, progress, todayStr()).reverse(), ...shuffle(wordsIn(WORDS, area))], FINDS), []);
  const art = useMemo(() => ({ scene: lit(villageScene(area.type), area.type), friend: FRIENDS[villager.id](), rays: raysArt() }), []);
  useEffect(() => { if (!again) speak(plainZh(ask.zh)); }, []);

  const nextWord = () => { if (!deck.current.length) deck.current = newDeck(pool, progress, todayStr()); return deck.current.pop(); };
  const answer = (word, right) => { const more = onAnswer(word, right); if (more) setUp((n) => n + 1); return more; };
  const win = () => { setPaid(onDone()); setPhase("thanks"); };
  const room = (children, kid = look, behind) => (
    <Stage art={art.scene}>
      {behind}
      <Art svg={art.friend} style={{ left: 50, top: 352, width: 285 }} />
      <Art svg={hero(kid)} className="mirrored" style={{ left: 908, top: 396, width: 250 }} />
      {phase !== "thanks" && <Back onClick={onExit} style={{ left: 20, top: 20 }} />}
      {children}
    </Stage>
  );

  const times = helpedCount(progress, villager.id), more = GIFT_AT - times;

  useEffect(() => {
    if (phase !== "thanks") return;
    if (more) play("master"); else fanfare();
    const t = setTimeout(() => speak("谢谢你！"), more ? 1300 : 3600); // once the sound has died down
    return () => clearTimeout(t);
  }, [phase]);

  if (phase === "ask") return room(
    <Scroll className="plea" style={{ left: 350, top: 104, width: 510 }}>
      <Zh className="from" t={villager.zh} /><Zh t={ask.zh} /><b>{ask.en}</b>
      <div className="gift"><Sticker svg={art.friend} size={84} /><div><b>You get</b><p><Coin /> {Math.min(questPay(kind), chiLeft)} Jin{times ? "" : ` and a ${villager.en} sticker`}</p>{times > 0 && more > 0 && <small>{more} more for a present</small>}</div></div>
      <div className="row"><button className="btn big" onClick={() => setPhase("play")}><Zh t="好 hǎo|！" /><b>I will help!</b></button><Listen onClick={() => speak(plainZh(ask.zh))} /></div>
    </Scroll>);

  if (phase === "play" && kind === "bring") return <BringIt {...{ room, nextWord, speak }} onAnswer={answer} onWin={win} />;
  if (phase === "play" && kind === "order") return <Sentences words={lines} speak={speak} onRight={(word) => answer(word, true)} onComplete={win}
    frame={({ done, children }) => room(<>{done && <div className="talk" style={{ left: 60, top: 250 }}><Zh t="谢 xiè|谢 xie|你 nǐ|！" /><b>Thank you!</b></div>}<Scroll style={{ left: 346, top: 84, width: 550 }}>{children}</Scroll></>, done ? { ...look, pose: "jump" } : look)} />;
  if (phase === "play") return (
    <Suspense fallback={<Loading look={look} say={["出 chū|发 fā|！", "Off we go…"]} />}>
      {kind === "find" ? <FindIt {...{ progress, area, look, speak, nextWord, onHints, onHurt, onTired, onRest, onExit }} friend={art.friend} hints={progress.hints || []} onAnswer={answer} onWin={win} />
        : <Adventure {...{ area, progress, look, speak, chiLeft, onEarn, onHints, onHurt, onTired, onRest, onExit }} friend={art.friend} onAnswer={answer} onWin={win} />}
    </Suspense>
  );

  const present = PRESENTS.find((p) => p.friend === villager.id);
  const home = <button className={"btn" + (more ? "" : " jade")} onClick={onExit}><Zh t="回 huí|地 dì|图 tú" /><b>Back to map</b></button>;
  return room(
    <Scroll className="result" style={{ left: 350, top: more ? 80 : 60, width: 510 }}>
      <Zh t="谢 xiè|谢 xie|你 nǐ|！" /><b>Thank you for helping me!</b>
      {more ? <><div className="won-sticker"><Sticker svg={art.friend} size={170} /></div>{times === 1 && <b>New sticker: {villager.en}!</b>}</>
        : <div className="gift"><Art svg={presentArt(present, look)} /><div><Zh t={present.zh} /><b>{present.en}</b><p>A present from {villager.en}. Jin can't buy this one!</p></div></div>}
      <div className="earned"><Coin /> +{paid} Jin</div>
      <MovedUp n={up} />
      {more > 0 && <p>Help {villager.en} {more} more time{more === 1 ? "" : "s"} for a present.</p>}
      <div className="row">{!more && <button className="btn" onClick={() => { onWear(present.slot, present.id); onExit(); }}><Zh t="穿 chuān|上 shàng" /><b>Wear it</b></button>}{home}</div>
    </Scroll>, { ...look, ...(!more && { [present.slot]: present.id }), pose: "jump" }, <Art svg={art.rays} style={{ left: -360, top: -540, width: 1900 }} />);
}
