// Spelling practice (听写): his words for the test, hearing and writing them, and his own writing at the end. No hearts, no dots.
import { useEffect, useMemo, useRef, useState } from "react";
import { hero, teacher } from "../art/chars.js";
import { petOf } from "../art/pets.js";
import { dojoScene } from "../art/scenes.js";
import { INK, RED } from "../art/kit.js";
import { todayStr, addDays } from "../dates.js";
import { loadWriting, strokePaper } from "./Write.jsx";
import { dictate, nextGo, readyOf, spellingOn } from "./spelling.js";
import { play } from "./sound.js";
import { Zh, Art, Stage, Scroll, Back, Speaker } from "./ui.jsx";

const SIZE = 410, HELP_AFTER = 3; // misses on one stroke before it is shown
const WEEKDAYS = ["日 rì", "一 yī", "二 èr", "三 sān", "四 sì", "五 wǔ", "六 liù"];
const Lines = () => <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" /></svg>;
// a character as he wrote it
const Box = ({ paths, className = "" }) => <span className={"hand " + className}><Lines />{paths && <svg viewBox={`0 0 ${SIZE} ${SIZE}`}>{paths.map((d, i) => <path key={i} d={d} />)}</svg>}</span>;
const withPinyin = ({ zh, pinyin }) => { const said = pinyin.split(/\s+/); return said.length === [...zh].length ? [...zh].map((c, i) => `${c} ${said[i]}`).join("|") : zh; };

function testDay(day) {
  const today = todayStr(), date = new Date(day + "T00:00:00"), name = (opts) => date.toLocaleDateString("en-SG", opts);
  if (day === today) return ["今 jīn|天 tiān|听 tīng|写 xiě|！", "The test is today!"];
  return [`星 xīng|期 qī|${WEEKDAYS[date.getDay()]}|听 tīng|写 xiě`, `The test is on ${day <= addDays(today, 6) ? name({ weekday: "long" }) : name({ weekday: "short", day: "numeric", month: "short" }).replace(",", "")}!`];
}

function List({ progress, art, onStart, onBack }) {
  const test = spellingOn(progress, todayStr()), { words, day } = test, [zh, en] = testDay(day);
  return (
    <Stage art={art.scene}>
      <Art svg={art.master} style={{ left: 24, top: 380, width: 235 }} />
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <div className="sign now" style={{ left: 104, top: 54 }}><Zh t="听 tīng|写 xiě" /><b>Spelling</b></div>
      <div className="talk" style={{ left: 26, top: 232 }}><Zh t={zh} /><b>{en}</b></div>
      <div className={"case spell-list" + (words.length > 8 ? " many" : "")} style={{ left: 300, top: words.length > 8 ? 60 : 150, width: 840 }}>
        {words.map((w) => { const n = readyOf(progress, w.zh, test); return <div key={w.zh} className={["", "half", "good"][n]}><Zh t={withPinyin(w)} />{w.en && <b>{w.en}</b>}<small>{["Not yet", "Nearly", "✓ Ready"][n]}</small></div>; })}
      </div>
      <button className="btn big" style={{ left: 600, top: 672, width: 240 }} onClick={onStart}><Zh t="开 kāi|始 shǐ" /><b>Start</b></button>
    </Stage>
  );
}

// One go through the words. A word he needed help with comes back once, at the end.
function Dictation({ words, art, speak, onWord, onBack, onDone }) {
  const [queue, setQueue] = useState(() => words.map((w) => ({ ...w, chars: [...w.zh] })));
  const [turn, setTurn] = useState(0), [at, setAt] = useState(0); // the word, and the character in it
  const [kit, setKit] = useState(null), [failed, setFailed] = useState(false);
  const [tracing, setTracing] = useState(false), [pinyin, setPinyin] = useState(false), [stroke, setStroke] = useState(0), [misses, setMisses] = useState(0), [cheer, setCheer] = useState(null);
  const [written, setWritten] = useState([]); // of this word so far
  const paper = useRef(null), helped = useRef(false), results = useRef([]);
  const word = queue[turn], char = word.chars[at];

  useEffect(() => { words.forEach((w) => [...w.zh].forEach((hanzi) => loadWriting({ hanzi }).catch(() => {}))); }, []); // ready before he gets there
  useEffect(() => { speak(dictate(word.zh)); }, [turn]);
  useEffect(() => {
    let gone = false;
    setKit(null);
    loadWriting({ hanzi: char }).then((k) => { if (!gone) (k.strokes ? setKit(k) : setFailed(true)); }).catch(() => !gone && setFailed(true));
    return () => { gone = true; };
  }, [turn, at]);

  useEffect(() => {
    if (!kit) return;
    let gone = false, timer;
    const svg = strokePaper(SIZE), mine = [];
    paper.current.append(svg);
    const writer = kit.HanziWriter.create(svg, char, {
      width: SIZE, height: SIZE, padding: 0, charDataLoader: () => kit.strokes, showCharacter: false, showOutline: tracing,
      strokeColor: INK, outlineColor: "#E9E2D2", highlightColor: RED, drawingColor: INK, drawingWidth: 20,
    });
    setStroke(0); setMisses(0);
    writer.quiz({
      leniency: 1.2, showHintAfterMisses: HELP_AFTER, markStrokeCorrectAfterMisses: 8, // never stuck for good
      onMistake: (d) => { if (gone) return; setMisses(d.mistakesOnStroke); if (d.mistakesOnStroke >= HELP_AFTER) helped.current = true; },
      onCorrectStroke: (d) => { if (gone) return; mine.push(d.drawnPath.pathString); setStroke(d.strokeNum + 1); setMisses(0); },
      onComplete: () => { if (gone) return; play("right"); const all = [...written, mine]; setWritten(all); timer = setTimeout(() => (at + 1 < word.chars.length ? nextChar() : endWord(all)), 800); },
    });
    return () => { gone = true; clearTimeout(timer); writer.cancelQuiz(); svg.remove(); };
  }, [kit, tracing]);

  function nextChar() { setTracing(false); setAt(at + 1); }
  function endWord(paths) {
    const help = helped.current, back = help && !word.again, rest = back ? [...queue, { ...word, again: true }] : queue;
    if (!back) results.current.push({ ...word, paths, state: help ? "help" : word.again ? "second" : "memory", paid: onWord(word.zh, !help && !word.again) });
    setCheer(back ? ["等 děng|一 yì|会 huì|儿 er|再 zài|写 xiě", "We'll try it again later."] : help ? ["明 míng|天 tiān|再 zài|练 liàn", "Let's practise it again."] : ["写 xiě|得 de|真 zhēn|好 hǎo|！", "Well done!"]);
    if (turn + 1 >= rest.length) return onDone(results.current);
    helped.current = false;
    setQueue(rest); setWritten([]); setTracing(false); setPinyin(false); setAt(0); setTurn(turn + 1);
  }
  function forgot() { play("tap"); helped.current = true; setTracing(true); }
  useEffect(() => { if (stroke) setCheer(null); }, [stroke]);

  const guide = tracing && kit?.strokes.medians[stroke], total = kit?.strokes.strokes.length;
  const say = failed ? ["没 méi|有 yǒu|网 wǎng", "Writing needs the internet."]
    : cheer || (misses >= HELP_AFTER ? ["看 kàn|红 hóng|色 sè|的 de", "Watch the red stroke."]
    : misses ? ["再 zài|试 shì|一 yí|下 xià", "Try that stroke again."]
    : tracing ? ["没 méi|关 guān|系 xi|！", "Trace it now, try it later."] : ["听 tīng|一 yì|听 tīng|！", "Listen, then write it."]);
  return (
    <Stage art={art.scene}>
      <Art svg={art.master} style={{ left: 24, top: 380, width: 235 }} />
      <div className="talk" role="status" style={{ left: 26, top: 232 }}><Zh t={say[0]} /><b>{say[1]}</b></div>
      <Back onClick={onBack} style={{ left: 20, top: 60 }} />
      <Scroll className="writing spelling" style={{ left: 300, top: 50, width: 560 }}>
        <div className="heard"><button className="btn jade" aria-label="Hear the word again" onClick={() => speak(dictate(word.zh))}><Speaker /></button>
          <div>{word.chars.map((c, i) => <Box key={i} paths={written[i]} className={i < written.length ? "done" : i === at ? "now" : ""} />)}</div></div>
        <div className="sheet" ref={paper} style={{ width: SIZE, height: SIZE }}>
          <Lines />
          {guide && <svg className="guide" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(0 900) scale(1 -1)"><polyline points={guide.join(" ")} /><circle cx={guide[0][0]} cy={guide[0][1]} r="32" /></g></svg>}
        </div>
        <p className="count">{failed ? "The strokes could not load." : !kit ? "Getting the brush ready…" : tracing ? `Stroke ${Math.min(stroke + 1, total)} of ${total}` : word.again ? "Once more, from memory" : `Word ${turn + 1} of ${words.length}`}</p>
      </Scroll>
      <div className="wcard" style={{ left: 900, top: 120, width: 250 }}>
        {(pinyin || tracing) && word.pinyin && <em style={{ fontSize: 36 }}>{word.pinyin}</em>}{word.en && <b>{word.en}</b>}
        {tracing && <span className="zh" lang="zh-CN" style={{ fontSize: 44 }}>{char}</span>}
        <small>The word is read twice{dictate(word.zh).split("。").filter(Boolean).length > 2 && ", then in a sentence"}.</small>
      </div>
      {!pinyin && !tracing && word.pinyin && <button className="btn gold" style={{ left: 922, top: 470, width: 206 }} onClick={() => { play("tap"); setPinyin(true); }}><Zh t="拼 pīn|音 yīn" /><b>Show pinyin</b></button>}
      {!tracing && kit && written.length <= at && <button className="btn jade" style={{ left: 922, top: 600, width: 206 }} onClick={forgot}><Zh t="我 wǒ|忘 wàng|了 le" /><b>I forgot</b></button>}
    </Stage>
  );
}

const SAYS = { memory: "✓", second: "Got it the second time", help: "Practise it again" };
function Finished({ results, look, art, onAgain, onHome }) {
  const n = results.filter((r) => r.state === "memory").length, paid = results.reduce((sum, r) => sum + r.paid, 0), pet = look.pet && petOf(look.pet).draw("happy");
  return (
    <Stage art={art.scene}>
      <Art svg={useMemo(() => hero({ ...look, pose: "jump" }), [])} style={{ left: 40, top: 330, width: 250 }} />{pet && <Art svg={pet} style={{ left: 230, top: 540, width: 125 }} />}
      <Scroll className="spelt" style={{ left: 390, top: 50, width: 720 }}>
        <Zh t="写 xiě|得 de|真 zhēn|好 hǎo|！" /><b role="status">{n} of {results.length} from memory!</b>
        <div className="by-hand">{results.map((r) => <div key={r.zh} className={r.state} aria-label={r.zh}><div>{r.paths.map((p, i) => <Box key={i} paths={p} />)}</div><small>{SAYS[r.state]}</small></div>)}</div>
        <p>Your own writing.{paid > 0 && ` +${paid} Jin`}</p>
        <div className="row"><button className="btn jade" onClick={onAgain}><Zh t="我 wǒ|的 de|词 cí|语 yǔ" /><b>My list</b></button><button className="btn" onClick={onHome}><Zh t="回 huí|地 dì|图 tú" /><b>Back to map</b></button></div>
      </Scroll>
    </Stage>
  );
}

// onWord(zh, fromMemory) saves a finished word and gives back the Jin paid
export default function Spelling({ progress, look, speak, onWord, onExit }) {
  const [go, setGo] = useState(null), [results, setResults] = useState(null);
  const art = useMemo(() => ({ scene: dojoScene({ lanterns: false }), master: teacher() }), []);
  const over = !go && !results && !spellingOn(progress, todayStr()); // the test day ended while the list was open
  useEffect(() => { if (over) onExit(); }, [over]);
  if (over) return null;
  if (results) return <Finished {...{ results, look, art }} onAgain={() => { setResults(null); setGo(null); }} onHome={onExit} />;
  if (go) return <Dictation words={go} {...{ art, speak, onWord }} onBack={() => setGo(null)} onDone={(r) => { play("master"); setResults(r); }} />;
  return <List {...{ progress, art }} onStart={() => { play("tap"); setGo(nextGo(progress, todayStr())); }} onBack={onExit} />;
}
