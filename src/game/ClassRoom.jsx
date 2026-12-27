import { sayOf } from "../words.js";
import { useMemo } from "react";
import { teacher, hero } from "../art/chars.js";
import { dojoScene, beltArt } from "../art/scenes.js";
import { Zh, Art, Stage, Scroll, Dots, Grid, Listen, Back, Coin, Flame, MovedUp } from "./ui.jsx";
import { useQuestion, QuestionScroll } from "./Question.jsx";

// alone: his own picture is in the panel already
export function Room({ look, pose, say, onBack, alone, children }) {
  const art = useMemo(dojoScene, []), master = useMemo(teacher, []), kid = useMemo(() => hero(pose ? { ...look, pose } : look), [look, pose]);
  return (
    <Stage art={art}>
      <Art svg={master} style={{ left: 60, top: 322, width: 320 }} />
      {!alone && <Art svg={kid} className="mirrored" style={{ left: 925, top: 480, width: 220 }} />}
      {say && <div className="talk" style={{ left: 90, top: 196 }}><Zh t={say[0]} /><b>{say[1]}</b></div>}
      {onBack && <Back onClick={onBack} style={{ left: 20, top: 60 }} />}
      {children}
    </Stage>
  );
}

export function Review({ word, quiz, look, speak, onAnswer, onNext, onBack }) {
  const state = useQuestion(word, (right) => onAnswer(word, right), onNext);
  const say = state.right === null ? quiz ? ["小 xiǎo|测 cè|验 yàn|！", `Pop quiz! ${quiz.index + 1} of ${quiz.total}`] : ["还 hái|记 jì|得 de|吗 ma|？", "Do you remember?"] : state.right ? ["很 hěn|好 hǎo|！", "Very good!"] : ["再 zài|看 kàn|看 kan|。", "Look once more."];
  return <Room look={look} say={say} onBack={onBack}><QuestionScroll state={state} speak={speak} style={{ left: 410, top: 34, width: 480 }} /></Room>;
}

export const WordScroll = ({ word, speak, children, style }) => (
  <Scroll className="lesson" style={style}>
    {children}
    <div className="row">
      <Grid hanzi={word.hanzi} size={210} />
      <div className="say"><em>{word.pinyin}</em><b className={word.meaning.length > 14 ? "long" : ""}>{word.meaning}</b><Listen onClick={() => speak(sayOf(word))} /></div>
    </div>
    <button className="ex" onClick={() => speak(word.example)} aria-label={`Listen: ${word.example}`}><span className="zh" lang="zh-CN">{word.example}</span><b>{word.exampleMeaning}</b></button>
  </Scroll>
);

export const NewWord = ({ word, index, total, look, speak, onDone, onBack }) => (
  <Room look={look} say={["看 kàn|！", "Look! A new word."]} onBack={onBack}>
    <WordScroll word={word} speak={speak} style={{ left: 395, top: 118, width: 490 }}><Dots done={index} total={total} /></WordScroll>
    <button className="btn big" style={{ left: 530, top: 682 }} onClick={onDone}><Zh t="我 wǒ|会 huì|了 le" /><b>Got it!</b></button>
  </Room>
);

export const GameRoom = ({ look, pose, say = ["加 jiā|油 yóu|！", "You can do it!"], wide, children }) => <Room look={look} pose={pose} say={say}><div className={"panel" + (wide ? " wide" : "")}>{children}</div></Room>;

export const Summary = ({ look, chi, full, streak, learned, reviewed, written, up, mastered, belt, newBelt, onHome }) => (
  <Room look={look} say={["下 xià|课 kè|了 le|！", "Class is over!"]}>
    <Scroll className="result" style={{ left: 395, top: 150, width: 490 }}>
      <Zh t="太 tài|棒 bàng|了 le|！" /><b>{learned} new · {reviewed} reviewed{written > 0 && ` · ${written} written`}</b>
      <MovedUp n={up} />
      <div className="earned"><Coin /> +{chi} Jin</div>
      {full && <b>That is all the Jin for today!</b>}
      <div className="earned"><Flame /> {streak} day{streak === 1 ? "" : "s"}</div>
      {newBelt ? <div className="mine"><Art svg={beltArt(belt.color)} /><div><Zh t="新 xīn|腰 yāo|带 dài|！" /><b>You earned a new belt!</b></div></div>
        : belt.next && <div className="mine"><Art svg={beltArt(belt.next.color)} /><div><Zh t={`${belt.next.zh}|带 dài`} /><b>{mastered > 0 && `${mastered} mastered today! `}{belt.more} more for your {belt.next.name.toLowerCase()} belt</b></div></div>}
      <button className="btn" onClick={onHome}><Zh t="去 qù|打 dǎ|妖 yāo|怪 guài" /><b>Go fight demons</b></button>
    </Scroll>
  </Room>
);
