// 过关, the P1 check-up: the gates on the way, a question for each character, and the certificate after the last one.
import { useEffect, useMemo, useRef, useState } from "react";
import { hero, teacher } from "../art/chars.js";
import { beltArt, wideSky } from "../art/scenes.js";
import { GATE_AT, gate, gatePath } from "../art/gates.js";
import { shuffle } from "./quiz.js";
import { GATE_JIN, LESSONS, P1_COUNT, allGates, canGo, checkUp, gateOpen, gateToday, gateWords, gatesDone, lastDay, nextGate, numberOf } from "./gates.js";
import { beltOf } from "./rules.js";
import { Room } from "./ClassRoom.jsx";
import { QuestionScroll, useQuestion } from "./Question.jsx";
import { fanfare } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Coin } from "./ui.jsx";

const NUM = ["一 yī", "二 èr", "三 sān", "四 sì", "五 wǔ", "六 liù", "七 qī", "八 bā", "九 jiǔ"];
const zhNum = (n) => [n > 9 && "十 shí", n % 10 && NUM[(n % 10) - 1]].filter(Boolean).join("|"); // up to 19
const nth = (n) => `第 dì|${zhNum(n)}|关 guān`;

function Ask({ lesson, words, look, speak, onAnswer, onFinish, onBack }) {
  const [idx, setIdx] = useState(0), miss = useRef([]);
  const state = useQuestion(words[0], (right) => { if (!right) miss.current.push(words[idx].id); return onAnswer(words[idx], right); }, () => {
    if (idx + 1 === words.length) return void onFinish(miss.current);
    setIdx(idx + 1);
    return words[idx + 1];
  });
  return (
    <Room look={look} say={state.right === null ? null : state.right ? ["很 hěn|好 hǎo|！", "Very good!"] : ["再 zài|看 kàn|看 kan|。", "Look once more."]} onBack={onBack}>
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t={nth(numberOf(lesson))} /><b>Gate {numberOf(lesson)}</b></div>
      <div className="pill" style={{ right: 60, top: 62 }}><b>{idx + 1} / {words.length}</b></div>
      <QuestionScroll state={state} speak={speak} style={{ left: 410, top: 34, width: 480 }} />
    </Room>
  );
}

function Way({ progress, today, look, onGo, onCertificate, onBack }) {
  const all = allGates(progress), next = nextGate(progress), open = gateOpen(progress, today), n = next && numberOf(next);
  const art = useMemo(() => ({ sky: wideSky(), path: gatePath(), done: gate("done"), now: gate("now"), shut: gate("shut") }), []), kid = useMemo(() => hero(look), []);
  const [x, y] = GATE_AT[(n || (all ? LESSONS.length : gatesDone(progress) || 1)) - 1], say = all ? ["你 nǐ|过 guò|了 le|十 shí|九 jiǔ|关 guān|！", "You went through all 19 gates!"]
    : open ? [`今 jīn|天 tiān|${nth(n)}|！`, `Gate ${n} today!`] : gateToday(progress, today) ? ["明 míng|天 tiān|再 zài|来 lái|！", "The next gate opens tomorrow"] : ["先 xiān|去 qù|上 shàng|学 xué", "Learn more at School first"];
  return (
    <Stage art={art.sky}>
      <Art svg={art.path} style={{ left: 0, top: 0, width: 1180 }} />
      {LESSONS.map((lesson, i) => {
        const done = !!progress.gates?.[lesson], here = canGo(progress, today, lesson), [gx, gy] = GATE_AT[i];
        return <button key={lesson} className="gt-gate" disabled={!here} style={{ left: gx - 60, top: gy - 108 }} aria-label={`Gate ${i + 1}, ${done ? "done" : here ? "open today" : "shut"}`} onClick={() => onGo(lesson)}><Art svg={art[done ? "done" : lesson === open ? "now" : "shut"]} /><b>{done && "✓ "}{i + 1}</b></button>;
      })}
      <Art svg={kid} style={{ left: x + 34, top: y - 124, width: 108, pointerEvents: "none" }} />
      <Back onClick={onBack} style={{ left: 20, top: 40 }} />
      <div className="sign now" style={{ left: 104, top: 34 }}><Zh t="过 guò|关 guān" /><b>The P1 gates</b></div>
      <div className="talk gt-say" role="status"><Zh t={say[0]} /><b>{say[1]}</b></div>
      <div className="pill" style={{ right: 40, top: 42 }}><b>{gatesDone(progress)} / {LESSONS.length}</b></div>
      {all || progress.admin ? <button className="btn" style={{ left: 760, top: 690 }} onClick={onCertificate}><Zh t="看 kàn|一 yi|看 kàn" /><b>Your certificate</b></button>
        : open && <button className="btn" style={{ left: 110, top: 690 }} onClick={() => onGo(open)}><Zh t="去 qù|过 guò|关 guān" /><b>Go through gate {n}</b></button>}
    </Stage>
  );
}

export function Certificate({ progress, today, name, look, onBack }) {
  const { knows } = checkUp(progress), art = useMemo(() => [hero({ ...look, pose: "jump" }), teacher(), beltArt(beltOf(progress).color)], []);
  useEffect(() => { window.scrollTo(0, 0); }, []); // in braces: newer browsers give back a promise
  return (
    <div className="hz cert-page">
      <header><Back onClick={onBack} /><button className="btn small" onClick={() => window.print()}><b>Print</b></button></header>
      <main className="cert">
        <Zh className="game" t="文 wén|武 wǔ|小 xiǎo|侠 xiá" />
        <Zh className="main" t="一 yī|年 nián|级 jí|的 de|字 zì|我 wǒ|学 xué|会 huì|了 le|！" />
        <p>This is to say that</p>
        <h1><input aria-label="Name on the certificate" placeholder="Type the name here" maxLength={24} defaultValue={name} /></h1>
        <p>went through all {LESSONS.length} gates and knows</p>
        <strong>{knows} of the {P1_COUNT}</strong>
        <p>Primary 1 characters</p>
        <Art svg={art[2]} className="belt" />
        <p className="date">{new Date((lastDay(progress) || today) + "T00:00:00").toLocaleDateString("en-SG", { day: "numeric", month: "long", year: "numeric" })}</p>
        <Art svg={art[0]} className="kid" /><Art svg={art[1]} className="master" />
      </main>
    </div>
  );
}

export default function Gates({ progress, today, name, look, speak, onAnswer, onPass, onExit }) {
  const [now, setNow] = useState(null), [end, setEnd] = useState(null); // now: { lesson, words }; end: { lesson, asked, miss, paid }
  const [cert, setCert] = useState(false);
  const go = (lesson) => setNow({ lesson, words: shuffle(gateWords(progress, lesson)) });
  function finish(miss) {
    setEnd({ lesson: now.lesson, asked: now.words.length, miss: now.words.filter((w) => miss.includes(w.id)), paid: onPass(now.lesson, now.words.length, miss) });
    setNow(null);
    fanfare();
  }
  if (cert) return <Certificate {...{ progress, today, name, look }} onBack={() => setCert(false)} />;
  if (now) return <Ask {...now} look={look} speak={speak} onAnswer={onAnswer} onFinish={finish} onBack={() => setNow(null)} />;
  if (!end) return <Way {...{ progress, today, look }} onCertificate={() => setCert(true)} onGo={go} onBack={onExit} />;
  const n = numberOf(end.lesson), all = allGates(progress);
  return (
    <Room look={look} pose="jump" say={["真 zhēn|好 hǎo|！", "Well done!"]} onBack={() => setEnd(null)}>
      <Scroll className="result" style={{ left: 390, top: 110, width: 500, boxSizing: "border-box" }}>
        <Zh t={`${nth(n)}|过 guò|了 le|！`} /><b>You went through gate {n}!</b>
        <p>You knew {end.asked - end.miss.length} of {end.asked}.</p>
        {end.miss.length > 0 && <><div className="gt-miss" lang="zh-CN">{end.miss.slice(0, 10).map((w) => <span key={w.id} className="zh">{w.hanzi}</span>)}</div><p>{end.miss.length === 1 ? "This one comes" : "These come"} back at School soon.</p></>}
        {end.paid > 0 && <div className="earned"><Coin /> +{end.paid} bonus Jin</div>}
        <button className="btn" onClick={() => { setEnd(null); if (all) setCert(true); }}>{all ? <><Zh t="看 kàn|一 yi|看 kàn" /><b>Your certificate</b></> : <><Zh t="好 hǎo" /><b>Back to the gates</b></>}</button>
      </Scroll>
    </Room>
  );
}

// in My words, from his first P1 characters on
export function GateBand({ progress, today, onStart }) {
  const done = gatesDone(progress), open = gateOpen(progress, today);
  if (!done && !open) return null;
  return (
    <div className="case nw-band">
      <div className="who gt-who"><Art svg={gate(open ? "now" : "done")} /></div>
      <div className="say"><Zh t="过 guò|关 guān" /><b>{open ? `Gate ${numberOf(open)} is open: ${GATE_JIN} Jin` : `${done} of ${LESSONS.length} gates done`}</b></div>
      <div className="go"><button className="btn" onClick={onStart}>{open ? <><Zh t="去 qù|过 guò|关 guān" /><b>Go</b></> : <><Zh t="看 kàn|一 yi|看 kàn" /><b>Look</b></>}</button></div>
    </div>
  );
}
