// Quest: hear and read a word, then jump to its character among four in the level.
import { useEffect, useRef, useState } from "react";
import { useEscape } from "./Question.jsx";
import { createWorld } from "./world.js";
import { GROUND } from "./moves.js";
import { PATHS } from "./paths.js";
import { shuffle, soundOthers, plain } from "./quiz.js";
import { FINDS } from "./quests.js";
import { WORDS, sayOf } from "../words.js";
import { Zh, Stage, Scroll, Life, Dots, Back, Speaker, Turn, useNoZoom } from "./ui.jsx";
import { heartsLeft, maxHearts } from "./rest.js";
import { todayStr } from "../dates.js";
import { play } from "./sound.js";
import { RestButton } from "./House.jsx";
import Loading from "./Loading.jsx";

const SPOTS = [[740, GROUND], [1180, 545], [1520, 415], [1430, GROUND]]; // close enough to see all four from the start, so always on the first path
const RIGHT_MS = 1000, WRONG_MS = 2400;

export default function FindIt({ progress, area, look, speak, friend, nextWord, onAnswer, onHints, hints, onWin, onHurt, onTired, onRest, onExit }) {
  const HP = maxHearts(look);
  useNoZoom();
  const holder = useRef(null), world = useRef(null), round = useRef(null), timer = useRef(null), did = useRef(hints);
  const [word, setWord] = useState(null);
  const [state, setState] = useState("loading"); // loading | failed | play | lost
  const [hp, setHp] = useState(() => heartsLeft(progress, HP, todayStr()));
  const [found, setFound] = useState(0);
  const pickRef = useRef(null);
  pickRef.current = pick; // the world keeps the first render's callbacks
  useEscape(onExit);

  useEffect(() => {
    let gone = false;
    const onDid = (what) => { if (!did.current.includes(what)) onHints((did.current = [...did.current, what])); };
    createWorld(holder.current, { look, type: area.type, path: PATHS.home[0], start: 1080, friend, friendAt: 930, onAttack: () => pickRef.current(), onDid })
      .then(async (w) => { if (gone) return w.destroy(); world.current = w; await deal(); setState("play"); })
      .catch(() => setState("failed"));
    return () => { gone = true; clearTimeout(timer.current); world.current?.destroy(); world.current = null; };
  }, []);

  async function deal() {
    const next = nextWord(), others = [...new Set(soundOthers(next, WORDS).map((w) => w.hanzi))].slice(0, SPOTS.length - 1);
    const cards = shuffle([next.hanzi, ...others]);
    // the level draws on a canvas, which does not wait for a web font
    await document.fonts?.load('700 80px "LXGW WenKai"', cards.join("")).catch(() => {});
    if (!world.current) return;
    round.current = { word: next, cards };
    world.current.deal(cards, SPOTS);
    world.current.setPaused(false);
    setWord(next);
    speak(sayOf(next));
  }

  function pick() {
    const i = round.current && world.current.attack();
    if (i === null) return;
    const { word: asked, cards } = round.current, right = cards[i] === asked.hanzi;
    round.current = null;
    world.current.setPaused(true);
    world.current.mark(i, right);
    play(right ? "right" : "wrong");
    if (!right) { world.current.mark(cards.indexOf(asked.hanzi), true); onHurt(asked.id); }
    onAnswer(asked, right);
    const left = right ? hp : hp - 1, got = right ? found + 1 : found;
    setHp(left); setFound(got);
    timer.current = setTimeout(() => (got === FINDS ? onWin() : left === 0 ? lose() : deal()), right ? RIGHT_MS : WRONG_MS);
  }

  function lose() { setState("lost"); onTired(); }

  return (
    <div className="hz explore">
      <Turn />
      <div ref={holder} className="world" />
      {state === "failed" ? <p className="loading">The adventure could not load. Go back and try again.</p> : state === "loading" && <Loading look={look} say={["出 chū|发 fā|！", "Off we go…"]} />}
      {(state === "failed" || state === "loading") && <Back onClick={onExit} style={{ left: 20, top: 20 }} />}
      {state === "play" && (
        <>
          <div className="hud">
            <Back onClick={onExit} />
            <Life hp={hp} max={HP} />
            <div className="pill quest find">
              <button className="btn small jade" aria-label="Listen" onClick={() => speak(sayOf(word))}><Speaker /></button>
              <div><Zh t="找 zhǎo|一 yi|找 zhǎo" /><strong><em>{word.pinyin}</em> · {plain(word.meaning)}</strong></div>
              <Dots done={found} total={FINDS} />
            </div>
          </div>
          <button className="act red" onClick={(e) => { if (e.detail) e.currentTarget.blur(); pick(); }}><Zh t="拿 ná" /><b>Take</b></button>
        </>
      )}
      {state === "lost" && (
        <Stage tint>
          <Scroll className="result" style={{ left: 340, top: 220, width: 500 }}>
            <Zh t="没 méi|力 lì|气 qi|了 le" /><b>Good try! You are out of hearts.</b>
            <div className="row">
              <RestButton onClick={onRest} />
              <button className="btn jade" onClick={onExit}><Zh t="回 huí|地 dì|图 tú" /><b>Back to map</b></button>
            </div>
          </Scroll>
        </Stage>
      )}
    </div>
  );
}
